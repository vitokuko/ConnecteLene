import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Les adresses inconnues sont servies par app/global-not-found.tsx (la racine est [locale]).
  experimental: { globalNotFound: true },
  transpilePackages: ['@connectlene/core', '@connectlene/i18n', '@connectlene/ui-tokens'],
};

export default withNextIntl(nextConfig);
