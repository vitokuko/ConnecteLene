import type { ReactNode } from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/** En-tête et pied de page du site public. `next` : page demandée, gardée par les liens d'accès (INV-3). */
export function PublicChrome({ children, next }: { children: ReactNode; next?: string }) {
  return (
    <>
      <SiteHeader next={next} />
      <main id="contenu" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
