import type { SignupEventResponse } from '@connectlene/core';
import { fail, ok, withMember } from '@/lib/server/api';
import { recordSignup } from '@/lib/server/member';

/** E01-REQ-28 — idempotent. La méthode vient du jeton signé, jamais du corps de la requête. */
export const POST = withMember(async ({ member }) => {
  if (!member.signupMethod) return fail('unknown_provider');
  return ok<SignupEventResponse>({ recorded: await recordSignup(member.id, member.signupMethod) });
});
