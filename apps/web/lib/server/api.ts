import 'server-only';
import { NextResponse } from 'next/server';
import { apiError, type ApiErrorCode } from '@connectlene/core';
import { readMember, type SessionMember } from './member';
import { bearerClient, sessionClient } from './supabase';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

export function ok<T>(body: T) {
  return NextResponse.json(body, { headers: NO_STORE });
}

export function fail(code: ApiErrorCode) {
  const { status, body } = apiError(code);
  return NextResponse.json(body, { status, headers: NO_STORE });
}

type Handler = (context: { request: Request; member: SessionMember; client: ReturnType<typeof bearerClient> }) => Promise<Response>;

/** Point d'entrée de `/api/v1` : session par cookie (web) ou par jeton (app), erreurs sous une seule enveloppe. */
export function withMember(handler: Handler) {
  return async (request: Request) => {
    try {
      const token = /^Bearer (\S+)$/i.exec(request.headers.get('authorization') ?? '')?.[1];
      const client = token ? bearerClient(token) : await sessionClient();
      const member = await readMember(client, token).catch((error: unknown) => {
        // Un jeton illisible est une session absente ; une panne de la base reste une erreur 500.
        if (token && error instanceof Error && /jwt/i.test(error.message)) return null;
        throw error;
      });
      if (!member) return fail('unauthenticated');
      return await handler({ request, member, client });
    } catch (error) {
      console.error('api_error', error instanceof Error ? error.message : 'unknown');
      return fail('server_error');
    }
  };
}

/** Corps JSON, ou `undefined`. Exiger ce type bloque aussi un envoi par formulaire d'un autre site. */
export async function readJson(request: Request): Promise<unknown> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return undefined;
  return request.json().catch(() => undefined);
}
