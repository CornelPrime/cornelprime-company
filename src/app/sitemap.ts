import type { MetadataRoute } from 'next';
import { services } from '@/content/services';
import { absolute } from '@/lib/env';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/services', ...services.map((s) => `/services/${s.slug}`), '/about', '/contact', '/brand', '/legal/privacy', '/legal/terms'].map((p) => ({ url: absolute(p) }));
}
