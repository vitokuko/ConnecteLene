import { expect, test } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';
import { createMember, PASSWORD, PUBLISHABLE_KEY, query, signupEvents, SUPABASE_URL } from './db';

/** Client d'un membre, comme dans l'application : jeton envoyé dans `Authorization`. */
async function memberClient(options: Parameters<typeof createMember>[0]) {
  const member = await createMember(options);
  const client = createClient(SUPABASE_URL, PUBLISHABLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await client.auth.signInWithPassword({ email: member.email, password: PASSWORD });
  if (error) throw error;
  return { member, client, headers: { Authorization: `Bearer ${data.session.access_token}` } };
}

test('/api/v1 sans session ou avec un faux jeton : 401 sous l’enveloppe commune', async ({ request }) => {
  for (const headers of [{}, { Authorization: 'Bearer faux' }]) {
    for (const [method, path] of [
      ['GET', 'me'],
      ['GET', 'circles'],
      ['POST', 'onboarding'],
      ['POST', 'signup-event'],
    ] as const) {
      const response = await request.fetch(`/api/v1/${path}`, { method, headers: headers as Record<string, string> });
      expect(response.status(), `${method} ${path}`).toBe(401);
      expect(await response.json()).toEqual({ error: { code: 'unauthenticated', messageKey: 'errors.unauthenticated' } });
    }
  }
});

test('E01-REQ-28 signup-event : une ligne par membre et par méthode, idempotent', async ({ request }) => {
  for (const [provider, method] of [
    ['email', 'email'],
    ['google', 'google'],
    ['linkedin_oidc', 'linkedin'],
  ] as const) {
    const { member, headers } = await memberClient({ step: 1, provider });
    expect(await (await request.post('/api/v1/signup-event', { headers })).json()).toEqual({ recorded: true });
    expect(await (await request.post('/api/v1/signup-event', { headers })).json()).toEqual({ recorded: false });
    const events = await signupEvents(member.email);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ type: 'signup', method, invitation_id: null });
    expect(events[0]!.occurred_at).toBeInstanceOf(Date);
  }
});

test('E01-REQ-28 mesure rejouée plus tard : la date reste celle du compte', async ({ request }) => {
  const { member, headers } = await memberClient({ step: 1 });
  await query(`update public.member set created_at = '2026-01-02T03:04:05Z' where id = $1`, [member.id]);
  expect(await (await request.post('/api/v1/signup-event', { headers })).json()).toEqual({ recorded: true });
  expect((await signupEvents(member.email))[0]!.occurred_at.toISOString()).toBe('2026-01-02T03:04:05.000Z');
});

test('nom prérempli : premier nom non vide du fournisseur', async () => {
  for (const [metadata, expected] of [
    [{ full_name: '', name: ' Awa Ndiaye ' }, 'Awa Ndiaye'],
    [{ given_name: 'Awa', family_name: 'Ndiaye' }, 'Awa Ndiaye'],
    [{}, null],
  ] as [Record<string, string>, string | null][]) {
    const { id } = await createMember({ metadata });
    expect(await query('select full_name from public.member where id = $1', [id])).toEqual([{ full_name: expected }]);
  }
});

test('onboarding : validation, ordre des étapes, cercle inconnu, second envoi', async ({ request }) => {
  const { member, headers } = await memberClient({ step: 1 });
  const post = async (data: unknown) => {
    const response = await request.post('/api/v1/onboarding', { headers, data: data as object });
    return [response.status(), await response.json()] as const;
  };
  expect((await post({ step: 1, values: { fullName: 'A', profession: ' ' } }))[1]).toMatchObject({ error: { code: 'invalid_input' } });
  expect((await post({ step: 2, values: { country: 'FR', city: 'Paris' } }))[0]).toBe(409);
  expect(await post({ step: 1, values: { fullName: 'A B', profession: 'C' } })).toEqual([200, { onboardingStep: 2 }]);
  expect(await post({ step: 1, values: { fullName: 'A D', profession: 'C' } })).toEqual([200, { onboardingStep: 2 }]);
  expect(await post({ step: 2, values: { country: 'France', city: 'Paris' } })).toEqual([200, { onboardingStep: 3 }]);
  expect(await post({ step: 3, values: { lookingFor: [] } })).toEqual([200, { onboardingStep: 4 }]);
  expect((await post({ step: 4, values: { circles: [] } }))[0]).toBe(400);
  expect((await post({ step: 4, values: { circles: ['finance', 'inconnu'] } }))[1]).toMatchObject({ error: { code: 'unknown_circle' } });
  expect(await post({ step: 4, values: { circles: ['finance', 'tech'] } })).toEqual([200, { onboardingStep: null }]);
  expect(await post({ step: 4, values: { circles: ['sante'] } })).toEqual([200, { onboardingStep: null }]);

  const me = await (await request.get('/api/v1/me', { headers })).json();
  expect(me.member).toMatchObject({ id: member.id, fullName: 'A D', city: 'Paris', onboardingStep: null });
  expect([...me.member.circles].sort()).toEqual(['finance', 'tech']);
  expect(me.member).not.toHaveProperty('signupMethod');
});

test('un envoi par formulaire (autre site) est refusé', async ({ request }) => {
  const { headers } = await memberClient({ step: 1 });
  const response = await request.post('/api/v1/onboarding', { headers, form: { step: '1' } });
  expect(response.status()).toBe(400);
});

test('circles : liste bilingue de l’écran 07', async ({ request }) => {
  const { headers } = await memberClient({});
  const { circles } = await (await request.get('/api/v1/circles', { headers })).json();
  expect(circles.map((c: { name: { fr: string } }) => c.name.fr)).toEqual(['Finance', 'Tech et numérique', 'Santé', 'Entrepreneuriat']);
  expect(circles[2].name.en).toBe('Health');
});

// AD-2 — RLS : un client lit ses données, pas celles des autres, et n'écrit jamais.
test('AD-2 RLS : lecture de soi seulement, aucune écriture directe', async () => {
  const other = await createMember({ fullName: 'Autre Membre' });
  const { member, client } = await memberClient({ step: 1 });
  expect((await client.from('member').select('id')).data).toEqual([{ id: member.id }]);
  expect((await client.from('member').select('id').eq('id', other.id)).data).toEqual([]);
  const writes = await Promise.all([
    client.from('member').update({ onboarding_step: null }).eq('id', member.id),
    client.from('member').delete().eq('id', member.id),
    client.from('member_circle').insert({ member_id: member.id, circle_id: other.id }),
    client.from('circle').insert({ slug: 'pirate', name_fr: 'Pirate' }),
    client.from('product_event').insert({ type: 'signup', member_id: member.id, method: 'email' }),
    client.from('product_event').select('id'),
    client.rpc('record_signup_event', { p_member: member.id, p_method: 'email' }),
    client.rpc('save_onboarding_circles', { p_member: other.id, p_slugs: ['finance'] }),
  ]);
  for (const { error } of writes) expect(error?.code).toBe('42501');
  expect(await query('select onboarding_step from public.member where id = $1', [member.id])).toEqual([{ onboarding_step: 1 }]);

  const visitor = createClient(SUPABASE_URL, PUBLISHABLE_KEY, { auth: { persistSession: false } });
  for (const table of ['member', 'circle', 'member_circle', 'product_event']) {
    expect((await visitor.from(table).select('*')).error?.code, table).toBe('42501');
  }
});
