/**
 * The public address, used in sharing links and the sitemap. On Vercel it is found
 * by itself; anywhere else set NEXT_PUBLIC_SITE_URL before building.
 */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = (process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:3000')).replace(/\/$/, '');
