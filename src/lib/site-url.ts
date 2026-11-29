// The site's absolute address: the production domain on Vercel, else the local test server.
// Used for metadataBase, the sitemap and robots.txt.
export const siteUrl = new URL(
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://127.0.0.1:3100',
);
