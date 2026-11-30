import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.vercel.app';
  return ['/en', '/ar', '/en/admin', '/ar/admin'].map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
