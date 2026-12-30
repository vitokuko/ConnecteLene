import { apiError, nextOnboardingStep, onboardingInputSchema, signupMethodFromProvider, type OnboardingStep } from '@connectlene/core';

/**
 * Faux Supabase Auth et fausse API, en mémoire, avec les mêmes contrats que les vrais :
 * les specs de `apps/web/e2e` vérifient ces contrats sur la vraie base.
 */
type Account = {
  password: string;
  provider: string;
  member: {
    id: string;
    fullName: string | null;
    profession: string | null;
    country: string | null;
    city: string | null;
    lookingFor: string[];
    circles: string[];
    onboardingStep: OnboardingStep | null;
  };
};

const accounts = new Map<string, Account>();
let current: string | null = null;
export const signups: { email: string; method: string }[] = [];
export const state = { online: true, codeSentTo: null as string | null, codeExpired: false, tokenExpired: false };
export const CODE = '123456';

export function reset() {
  accounts.clear();
  signups.length = 0;
  current = null;
  Object.assign(state, { online: true, codeSentTo: null, codeExpired: false, tokenExpired: false });
}

export function addAccount(
  email: string,
  { password = 'Baobab2026', provider = 'email', step = null, fullName = null, circles = [] }: { password?: string; provider?: string; step?: OnboardingStep | null; fullName?: string | null; circles?: string[] } = {},
) {
  accounts.set(email, {
    password,
    provider,
    member: { id: email, fullName, profession: null, country: null, city: null, lookingFor: [], circles, onboardingStep: step },
  });
}
export const openSession = (email: string) => void (current = email);
export const account = (email: string) => accounts.get(email)!;

const failure = (code: string, status: number) => ({ error: { code, status, message: code, name: 'AuthApiError' } });

export const supabase = {
  auth: {
    getSession: async () =>
      // Comme auth-js : jeton expiré et renouvellement impossible, la session gardée n'est pas rendue.
      current && state.tokenExpired && !state.online
        ? { data: { session: null }, error: { name: 'AuthRetryableFetchError', status: 0, message: 'Network request failed' } }
        : { data: { session: current ? { access_token: current } : null }, error: null },
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => undefined } } }),
    signUp: async ({ email, password }: { email: string; password: string }) => {
      if (accounts.has(email)) return failure('user_already_exists', 422);
      addAccount(email, { password, step: 1 });
      current = email;
      return { error: null };
    },
    signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
      if (accounts.get(email)?.password !== password) return failure('invalid_credentials', 400);
      current = email;
      return { error: null };
    },
    signInWithOAuth: jest.fn(async ({ provider, options }: { provider: string; options: { redirectTo: string } }) => ({
      data: { url: `http://localhost:54321/auth/v1/authorize?provider=${provider}&redirect_to=${encodeURIComponent(options.redirectTo)}` },
      error: null,
    })),
    exchangeCodeForSession: async (code: string) => {
      if (!accounts.has(code)) return failure('flow_state_not_found', 404);
      current = code; // dans ces tests, le code est l'e-mail du compte
      return { error: null };
    },
    resetPasswordForEmail: async (email: string) => {
      state.codeSentTo = email;
      return { error: null };
    },
    verifyOtp: async ({ email, token }: { email: string; token: string }) => {
      if (token !== CODE || state.codeExpired) return failure('otp_expired', 403);
      current = email;
      return { error: null };
    },
    updateUser: async ({ password }: { password: string }) => {
      account(current!).password = password;
      return { error: null };
    },
    signOut: async () => {
      current = null;
      return { error: null };
    },
  },
};

const reply = (body: unknown, status = 200) => ({ ok: status < 400, status, json: async () => body });
const refuse = (code: Parameters<typeof apiError>[0]) => {
  const { body, status } = apiError(code);
  return reply(body, status);
};

export async function fakeFetch(url: string, init: { method?: string; headers: Record<string, string>; body?: string }) {
  if (!state.online) throw new TypeError('Network request failed');
  const email = init.headers.Authorization?.replace('Bearer ', '') ?? '';
  const found = accounts.get(email);
  if (!found) return refuse('unauthenticated');
  const { member } = found;
  switch (`${init.method} ${new URL(url).pathname}`) {
    case 'GET /api/v1/me':
      return reply({ member: { ...member } });
    case 'GET /api/v1/circles':
      return reply({
        circles: ['Finance', 'Tech et numérique', 'Santé', 'Entrepreneuriat', 'Droit'].map((fr, i) => ({ slug: `c${i}`, name: { fr, en: fr } })),
      });
    case 'POST /api/v1/signup-event': {
      const recorded = !signups.some((s) => s.email === email);
      if (recorded) signups.push({ email, method: signupMethodFromProvider(found.provider)! });
      return reply({ recorded });
    }
    case 'POST /api/v1/onboarding': {
      const input = onboardingInputSchema.safeParse(JSON.parse(init.body!));
      if (!input.success) return refuse('invalid_input');
      if (member.onboardingStep !== null && input.data.step > member.onboardingStep) return refuse('onboarding_step_locked');
      Object.assign(member, input.data.values);
      if (input.data.step === member.onboardingStep) member.onboardingStep = nextOnboardingStep(input.data.step);
      return reply({ onboardingStep: member.onboardingStep });
    }
    default:
      throw new Error(`Appel inattendu : ${init.method} ${url}`);
  }
}
