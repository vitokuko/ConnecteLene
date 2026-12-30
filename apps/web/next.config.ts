import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

// Site caché des moteurs de recherche tant que `SITE_INDEXABLE=1` n'est pas posé (à faire au lancement).
const hidden = process.env.SITE_INDEXABLE !== '1';

const nextConfig: NextConfig = {
  headers: async () => (hidden ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] : []),
  reactStrictMode: true,
  poweredByHeader: false,
  // Les adresses inconnues sont servies par app/global-not-found.tsx (la racine est [locale]).
  experimental: { globalNotFound: true },
  transpilePackages: ['@connectlene/core', '@connectlene/i18n', '@connectlene/ui-tokens'],
};

export default withNextIntl(nextConfig);
