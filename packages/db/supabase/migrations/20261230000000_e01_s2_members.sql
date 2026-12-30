-- E01 S2 — membres, cercles et mesure des inscriptions (AD-2, AD-3, AD-10, E01-REQ-28).
-- Seule l'API (`/api/v1`, rôle service) écrit : les clients n'ont que des droits de lecture
-- restreints par RLS (AD-2). Identifiants UUID v7 (convention de l'architecture).

-- UUID v7 : horodatage en millisecondes (48 bits) + aléa, version 7, variante RFC 9562.
create or replace function public.uuid_v7() returns uuid
language plpgsql volatile
set search_path = ''
as $$
declare
  ts bigint := (extract(epoch from clock_timestamp()) * 1000)::bigint;
  bytes bytea := extensions.gen_random_bytes(16);
begin
  bytes := set_byte(bytes, 0, ((ts >> 40) & 255)::int);
  bytes := set_byte(bytes, 1, ((ts >> 32) & 255)::int);
  bytes := set_byte(bytes, 2, ((ts >> 24) & 255)::int);
  bytes := set_byte(bytes, 3, ((ts >> 16) & 255)::int);
  bytes := set_byte(bytes, 4, ((ts >> 8) & 255)::int);
  bytes := set_byte(bytes, 5, (ts & 255)::int);
  bytes := set_byte(bytes, 6, (get_byte(bytes, 6) & 15) | 112);
  bytes := set_byte(bytes, 8, (get_byte(bytes, 8) & 63) | 128);
  return encode(bytes, 'hex')::uuid;
end;
$$;

-- Membre : une ligne par compte Supabase Auth, créée à l'inscription.
create table public.member (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text check (char_length(full_name) <= 120),
  profession text check (char_length(profession) <= 120),
  country text check (char_length(country) <= 80),
  city text check (char_length(city) <= 80),
  looking_for text[] not null default '{}',
  -- Étape d'accueil en cours (1 à 4) ; null = accueil terminé.
  onboarding_step smallint default 1 check (onboarding_step between 1 and 4),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on column public.member.onboarding_step is 'Étape d''accueil en cours (1–4), null une fois les 4 étapes passées.';

-- Cercle : par métier, jamais par ville. Contenu bilingue saisi par l'équipe (AD-5).
create table public.circle (
  id uuid primary key default public.uuid_v7(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name_fr text not null,
  name_en text,
  position smallint not null default 0,
  created_at timestamptz not null default now()
);

create table public.member_circle (
  member_id uuid not null references public.member (id) on delete cascade,
  circle_id uuid not null references public.circle (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (member_id, circle_id)
);

-- Événements produit (AD-10) : en S2, une ligne `signup` par compte créé.
create table public.product_event (
  id uuid primary key default public.uuid_v7(),
  type text not null check (type in ('signup')),
  member_id uuid references public.member (id) on delete set null,
  method text check (method in ('email', 'google', 'linkedin')),
  -- Invitation utilisée (E08) ; nulle en S2.
  invitation_id uuid,
  occurred_at timestamptz not null default now(),
  check (type <> 'signup' or method is not null)
);

-- Une seule ligne `signup` par membre : une reconnexion n'en ajoute pas (idempotence).
create unique index product_event_signup_once on public.product_event (member_id) where type = 'signup';
create index product_event_type_date on public.product_event (type, occurred_at);

-- Cercles de l'écran 07, liste à confirmer par la cliente ; E04 la reprend.
insert into public.circle (slug, name_fr, name_en, position) values
  ('finance', 'Finance', 'Finance', 1),
  ('tech', 'Tech et numérique', 'Tech and digital', 2),
  ('sante', 'Santé', 'Health', 3),
  ('entrepreneuriat', 'Entrepreneuriat', 'Entrepreneurship', 4);

-- Création du membre à l'inscription, avec le nom prérempli depuis LinkedIn ou Google.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer
set search_path = ''
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  name text := coalesce(nullif(btrim(meta ->> 'full_name'), ''), nullif(btrim(meta ->> 'name'), ''),
    nullif(btrim(concat_ws(' ', meta ->> 'given_name', meta ->> 'family_name')), ''));
begin
  insert into public.member (id, full_name) values (new.id, left(name, 120))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Mesure de l'inscription, une seule fois par membre. Renvoie vrai si la ligne est nouvelle.
create or replace function public.record_signup_event(p_member uuid, p_method text, p_invitation uuid default null)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  inserted int;
begin
  -- Date de création du compte : une mesure rejouée plus tard compte le bon jour (OKR-5).
  insert into public.product_event (type, member_id, method, invitation_id, occurred_at)
  select 'signup', id, p_method, p_invitation, created_at from public.member where id = p_member
  on conflict (member_id) where type = 'signup' do nothing;
  get diagnostics inserted = row_count;
  return inserted > 0;
end;
$$;

-- Étape 4 : remplace les cercles choisis et termine l'accueil, en une transaction.
create or replace function public.save_onboarding_circles(p_member uuid, p_slugs text[])
returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  wanted int := (select count(distinct s) from unnest(p_slugs) as s);
  found int;
begin
  select count(*) into found from public.circle where slug = any (p_slugs);
  if wanted = 0 or found <> wanted then
    raise exception 'unknown_circle' using errcode = 'P0001';
  end if;
  delete from public.member_circle where member_id = p_member;
  insert into public.member_circle (member_id, circle_id)
    select p_member, id from public.circle where slug = any (p_slugs);
  update public.member set onboarding_step = null, updated_at = now() where id = p_member;
end;
$$;

-- RLS : lecture de ses propres données seulement, aucune écriture par un client (AD-2).
alter table public.member enable row level security;
alter table public.circle enable row level security;
alter table public.member_circle enable row level security;
alter table public.product_event enable row level security;

create policy member_read_own on public.member for select to authenticated using (id = (select auth.uid()));
create policy circle_read on public.circle for select to authenticated using (true);
create policy member_circle_read_own on public.member_circle for select to authenticated using (member_id = (select auth.uid()));
-- product_event : aucune politique, donc aucun accès client ; seul le rôle service lit et écrit.

revoke insert, update, delete, truncate on public.member, public.circle, public.member_circle, public.product_event from anon, authenticated;
revoke all on public.product_event from anon, authenticated;
revoke all on public.member, public.circle, public.member_circle from anon;

-- Droits explicites : Supabase n'en donne plus d'office aux nouvelles tables (changelog 45329).
grant select on public.member, public.circle, public.member_circle to authenticated;
grant select, insert, update, delete on public.member, public.circle, public.member_circle, public.product_event to service_role;

revoke execute on function public.record_signup_event(uuid, text, uuid) from public, anon, authenticated;
revoke execute on function public.save_onboarding_circles(uuid, text[]) from public, anon, authenticated;
grant execute on function public.record_signup_event(uuid, text, uuid) to service_role;
grant execute on function public.save_onboarding_circles(uuid, text[]) to service_role;
