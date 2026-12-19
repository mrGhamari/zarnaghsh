import type { MetadataRoute } from 'next';
import { guides } from '@/lib/guides';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl('/'),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      images: [absoluteUrl('/og.png')],
    },
    ...guides.map((g) => ({
      url: absoluteUrl(`/${g.slug}/`),
      lastModified: new Date(g.updated),
      changeFrequency: 'monthly' as const,
      priority: g.kind === 'service' ? 0.9 : 0.7,
    })),
  ];
}
