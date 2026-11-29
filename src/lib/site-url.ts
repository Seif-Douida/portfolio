// The site's absolute address, for metadataBase, the sitemap and robots.txt: the custom domain in
// production, a preview deployment's own address, else the local test server. The domain is
// pinned here rather than read from Vercel, so the sitemap always names the main address.
export const PRODUCTION_URL = 'https://seifdouida.me';

export function resolveSiteUrl(env: { VERCEL_ENV?: string; VERCEL_URL?: string }): URL {
  if (env.VERCEL_ENV === 'production') return new URL(PRODUCTION_URL);
  if (env.VERCEL_URL) return new URL(`https://${env.VERCEL_URL}`);
  return new URL('http://127.0.0.1:3100');
}

export const siteUrl = resolveSiteUrl({
  VERCEL_ENV: process.env.VERCEL_ENV,
  VERCEL_URL: process.env.VERCEL_URL,
});
