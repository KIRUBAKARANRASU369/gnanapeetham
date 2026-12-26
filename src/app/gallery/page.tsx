import React from 'react';
import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { GalleryClient } from '@/components/pages/GalleryClient';
import { getGalleryData, getWebsiteContent } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata('gallery');
}

export default function GalleryPage() {
  const websiteContent = getWebsiteContent();
  const galleryMenu = websiteContent.menu.gallery;
  const banner = galleryMenu.banner;
  const { albums, photos, videos } = getGalleryData(websiteContent);

  return (
    <PublicPageGuard menuKey="gallery" pageTitle={galleryMenu.title}>
      <div>
        {banner.isVisible !== false && (
          <PageBanner
            eyebrow={banner.eyebrow}
            title={banner.title}
            subtitle={banner.subtitle}
            breadcrumbCurrent={galleryMenu.title}
          />
        )}

        <GalleryClient
          galleryMenu={galleryMenu}
          albums={albums}
          photos={photos}
          videos={videos}
        />
      </div>
    </PublicPageGuard>
  );
}
