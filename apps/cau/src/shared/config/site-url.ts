/** Public origin, for canonical links, hreflang and sitemap.xml. Set SITE_URL in production. */
export const siteUrl = new URL(process.env.SITE_URL ?? "http://localhost:3000");
