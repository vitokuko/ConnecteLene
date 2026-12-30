import type { CirclesResponse } from '@connectlene/core';
import { ok, withMember } from '@/lib/server/api';
import { listCircles } from '@/lib/server/circles';

export const GET = withMember(async ({ client }) => ok<CirclesResponse>({ circles: await listCircles(client) }));
