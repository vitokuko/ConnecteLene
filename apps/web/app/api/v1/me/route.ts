import type { MeResponse } from '@connectlene/core';
import { ok, withMember } from '@/lib/server/api';

export const GET = withMember(async ({ member: { signupMethod: _, ...member } }) => ok<MeResponse>({ member }));
