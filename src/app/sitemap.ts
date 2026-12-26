
import type { MetadataRoute } from 'next';
import { getVisibleMenus } from '@/lib/content';
import { getSiteBaseUrl } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteBaseUrl().toString().replace(/\/$/, '');
  const visibleMenus = getVisibleMenus();

  return visibleMenus.map((item) => ({
    url: `${baseUrl}${item.path === '/' ? '' : item.path}`,
    lastModified: new Date(),
    changeFrequency:
      item.key === 'home' || item.key === 'news-events'
        ? 'weekly'
        : 'monthly',
    priority: item.key === 'home' ? 1.0 : 0.8,
  }));
}
