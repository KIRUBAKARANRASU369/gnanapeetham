import React from 'react';
import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import { DynamicImage } from '@/components/common/DynamicImage';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { Reveal } from '@/components/common/Reveal';
import { getWebsiteContent } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';
import { renderCmsIcon } from '@/utils/iconMap';

export function generateMetadata(): Metadata {
  return buildPageMetadata('campus-life');
}

export default function CampusLifePage() {
  const websiteContent = getWebsiteContent();
  const clMenu = websiteContent.menu['campus-life'];
  const banner = clMenu.banner;
  const images = clMenu.dailyRhythm.dailyRhythmImages.filter((img) => img.isVisible !== false);
  const pillars = clMenu.activities.pillars.filter((p) => p.isVisible !== false);

  return (
    <PublicPageGuard menuKey="campus-life" pageTitle={clMenu.title}>
      <div>
        {banner.isVisible !== false && (
          <PageBanner
            eyebrow={banner.eyebrow}
            title={banner.title}
            subtitle={banner.subtitle}
            breadcrumbCurrent={clMenu.title}
          />
        )}

        {clMenu.dailyRhythm.isVisible !== false && (
          <section className="section-padding bg-white">
            <div className="container-academic grid items-center gap-12 lg:grid-cols-12">
              <Reveal className={images.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'}>
                <SectionHeading
                  eyebrow={clMenu.dailyRhythm.dailyRhythmEyebrow}
                  title={clMenu.dailyRhythm.dailyRhythmTitle}
                />
                <p className="text-base leading-relaxed text-charcoal-500">
                  {clMenu.dailyRhythm.dailyRhythmBody}
                </p>
              </Reveal>
              {images.length > 0 && (
                <div
                  className={
                    images.length === 1
                      ? 'mx-auto w-full max-w-[600px] lg:col-span-6'
                      : 'grid gap-4 sm:grid-cols-2 lg:col-span-6'
                  }
                >
                  {images.map((img, idx) => (
                    <DynamicImage
                      key={idx}
                      image={img}
                      fallbackAlt={img.alt}
                      sizes={
                        images.length === 1
                          ? '(max-width: 768px) 100vw, 600px'
                          : '(max-width: 640px) 100vw, 300px'
                      }
                      containerClassName={`w-full rounded-xl bg-navy/5 shadow-card ${
                        images.length === 1 ? 'aspect-video' : 'aspect-[3/2]'
                      }`}
                      imgClassName="h-full w-full rounded-xl object-cover"
                      loading="lazy"
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {clMenu.activities.isVisible !== false && pillars.length > 0 && (
          <section className="section-padding bg-ivory">
            <div className="container-academic">
              <SectionHeading
                eyebrow={clMenu.activities.pillarsEyebrow}
                title={clMenu.activities.pillarsTitle}
                align="center"
              />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pillars.map((item, idx) => (
                  <Reveal key={item.id} delay={(idx % 3) * 0.06}>
                    <ContentCard
                      title={item.title}
                      subtitle={item.category}
                      description={item.description}
                      icon={renderCmsIcon(item.iconKey, 'h-5 w-5')}
                      className="h-full"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </PublicPageGuard>
  );
}
