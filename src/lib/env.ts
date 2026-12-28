/**
 * The only reader of process.env. Netlify sets URL to the site's main address
 * on every build, so nothing has to be configured there.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'http://localhost:47091').replace(/\/$/, '');

export const absolute = (path: string): string => new URL(path, siteUrl).toString();
