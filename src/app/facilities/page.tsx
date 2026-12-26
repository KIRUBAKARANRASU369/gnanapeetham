import React from 'react';
import type { Metadata } from 'next';
import { Building2, CheckCircle2 } from 'lucide-react';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { Reveal } from '@/components/common/Reveal';
import { getFacilities, getWebsiteContent } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata('facilities');
}

export default function FacilitiesPage() {
  const websiteContent = getWebsiteContent();
  const facMenu = websiteContent.menu.facilities;
  const banner = facMenu.banner;
  const facilities = getFacilities(false, websiteContent);

  return (
    <PublicPageGuard menuKey="facilities" pageTitle={facMenu.title}>
      <div>
        {banner.isVisible !== false && (
          <PageBanner
            eyebrow={banner.eyebrow}
            title={banner.title}
            subtitle={banner.subtitle}
            breadcrumbCurrent={facMenu.title}
          />
        )}

        {facMenu.facilitiesGrid.isVisible !== false && facilities.length > 0 && (
          <section className="section-padding bg-ivory">
            <div className="container-academic">
              <SectionHeading
                eyebrow={facMenu.facilitiesGrid.eyebrow}
                title={facMenu.facilitiesGrid.title}
                subtitle={facMenu.facilitiesGrid.subtitle}
              />

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {facilities.map((fac, idx) => (
                  <Reveal key={fac.id} delay={(idx % 3) * 0.06}>
                    <ContentCard
                      title={fac.title}
                      subtitle={fac.category}
                      description={fac.description}
                      imageUrl={fac.imageUrl}
                      icon={!fac.imageUrl ? <Building2 className="h-5 w-5" aria-hidden="true" /> : undefined}
                      className="h-full"
                    >
                      <ul className="space-y-1.5 border-t border-navy/10 pt-4 text-xs text-charcoal-500">
                        {fac.specifications.map((spec, sIdx) => (
                          <li key={`${spec}-${sIdx}`} className="flex items-center gap-2">
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-forest"
                              aria-hidden="true"
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </ContentCard>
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
