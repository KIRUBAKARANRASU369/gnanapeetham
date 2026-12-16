import React from 'react';
import { Building2, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import { usePageSeo, useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';

export const FacilitiesPage: React.FC = () => {
  usePageSeo('facilities');
  const websiteContent = useWebsiteContent();
  const { isSectionVisible } = usePageVisibility();

  const facMenu = websiteContent.menu.facilities;
  const banner = facMenu.banner;
  const facilities = facMenu.facilityItems.filter(
    (f) => f.isAvailable && f.isVisible !== false
  );

  return (
    <div>
      {isSectionVisible('facilities', 'banner') && (
        <section className="bg-navy py-16 text-white">
          <div className="container-academic">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {banner.eyebrow}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
              {banner.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-ivory/85">
              {banner.subtitle}
            </p>
          </div>
        </section>
      )}

      {isSectionVisible('facilities', 'facilitiesGrid') && facilities.length > 0 && (
        <section className="section-padding bg-ivory">
          <div className="container-academic">
            <SectionHeading
              eyebrow={facMenu.facilitiesGrid.eyebrow}
              title={facMenu.facilitiesGrid.title}
              subtitle={facMenu.facilitiesGrid.subtitle}
            />

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {facilities.map((fac) => (
                <ContentCard
                  key={fac.id}
                  title={fac.title}
                  subtitle={fac.category}
                  description={fac.description}
                  imageUrl={fac.imageUrl}
                  icon={!fac.imageUrl ? <Building2 className="h-5 w-5" /> : undefined}
                >
                  <ul className="space-y-1.5 border-t border-navy/10 pt-4 text-xs text-charcoal-500">
                    {fac.specifications.map((spec, idx) => (
                      <li key={`${spec}-${idx}`} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-forest" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </ContentCard>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
