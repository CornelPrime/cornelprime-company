import type { MetadataRoute } from 'next';
import { api, safe, type PostSummary, type ServiceSummary } from '@/lib/api';
import { absolute } from '@/lib/env';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    '/', '/services', '/work', '/about', '/careers', '/insights', '/contact',
    '/legal/privacy', '/legal/terms',
  ].map(
    (path) => ({
      url: absolute(path),
      lastModified: new Date(),
      changeFrequency: (path === '/' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: path === '/' ? 1 : 0.7,
    }),
  );

  const { data: posts } = await safe(
    () => api.posts.list({ limit: 100 }),
    { data: [] as PostSummary[] },
  );

  const services = await safe(() => api.services.list(), [] as ServiceSummary[]);

  return [
    ...staticRoutes,
    ...services.map((s) => ({
      url: absolute(`/services/${s.slug}`),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...posts.map((p) => ({
      url: absolute(`/insights/${p.slug}`),
      lastModified: p.publishedAt ? new Date(p.publishedAt) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
