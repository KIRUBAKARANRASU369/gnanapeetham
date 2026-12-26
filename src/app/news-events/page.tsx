import React from 'react';
import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { NewsEventsClient } from '@/components/pages/NewsEventsClient';
import {
  getCircularItems,
  getEventItems,
  getNewsItems,
  getWebsiteContent,
} from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata('news-events');
}

export default function NewsEventsPage() {
  const websiteContent = getWebsiteContent();
  const menu = websiteContent.menu['news-events'];
  const banner = menu.banner;

  const newsItems = getNewsItems({ pageSize: 100 }, websiteContent).items;
  const eventItems = getEventItems({ pageSize: 100 }, websiteContent).items;
  const circularItems = getCircularItems({}, websiteContent);

  return (
    <PublicPageGuard menuKey="news-events" pageTitle={menu.title}>
      <div>
        {banner.isVisible !== false && (
          <PageBanner
            eyebrow={banner.eyebrow}
            title={banner.title}
            subtitle={banner.subtitle}
            breadcrumbCurrent={menu.title}
          />
        )}

        <NewsEventsClient
          menu={menu}
          newsItems={newsItems}
          eventItems={eventItems}
          circularItems={circularItems}
        />
      </div>
    </PublicPageGuard>
  );
}
