import { nextPath } from '@connectlene/core';

export { destination, withNext } from '@connectlene/core';

/** En-tête interne posé par `proxy.ts` : adresse demandée, sans préfixe de langue. */
export const PATH_HEADER = 'x-cl-path';

/** Page à retrouver (INV-3), lue et contrôlée depuis l'adresse. */
export function readNext(params: Record<string, string | string[] | undefined>): string {
  return nextPath(params.next);
}
