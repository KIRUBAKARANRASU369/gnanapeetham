import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import { DynamicImage } from '@/components/common/DynamicImage';
import { usePageSeo, useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import { renderCmsIcon } from '@/utils/iconMap';

export const CampusLifePage: React.FC = () => {
  usePageSeo('campus-life');
  const websiteContent = useWebsiteContent();
  const { isSectionVisible } = usePageVisibility();

  const clMenu = websiteContent.menu['campus-life'];
  const banner = clMenu.banner;
  const images = clMenu.dailyRhythm.dailyRhythmImages.filter((img) => img.isVisible !== false);
  const pillars = clMenu.activities.pillars.filter((p) => p.isVisible !== false);

  return (
    <div>
      {isSectionVisible('campus-life', 'banner') && (
        <section className="bg-navy py-16 text-white">
          <div className="container-academic">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {banner.eyebrow}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">{banner.title}</h1>
            <p className="mt-4 max-w-2xl text-base text-ivory/85">
              {banner.subtitle}
            </p>
          </div>
        </section>
      )}

      {isSectionVisible('campus-life', 'dailyRhythm') && (
        <section className="section-padding bg-white">
          <div className="container-academic grid items-center gap-10 lg:grid-cols-12">
            <div className={images.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <SectionHeading
                eyebrow={clMenu.dailyRhythm.dailyRhythmEyebrow}
                title={clMenu.dailyRhythm.dailyRhythmTitle}
              />
              <p className="text-base leading-relaxed text-charcoal-500">
                {clMenu.dailyRhythm.dailyRhythmBody}
              </p>
            </div>
            {images.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                {images.map((img, idx) => (
                  <DynamicImage
                    key={idx}
                    image={img}
                    fallbackAlt={img.alt}
                    containerClassName="h-56 w-full rounded-xl shadow-card"
                    imgClassName="h-full w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {isSectionVisible('campus-life', 'pillars') && pillars.length > 0 && (
        <section className="section-padding bg-ivory">
          <div className="container-academic">
            <SectionHeading
              eyebrow={clMenu.activities.pillarsEyebrow}
              title={clMenu.activities.pillarsTitle}
              align="center"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pillars.map((item) => (
                <ContentCard
                  key={item.id}
                  title={item.title}
                  subtitle={item.category}
                  description={item.description}
                  icon={renderCmsIcon(item.iconKey, 'h-5 w-5')}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
