import React from 'react';
import type { Metadata } from 'next';
import { BookOpen, Calendar, CheckCircle2, ClipboardCheck, FileText, Lightbulb } from 'lucide-react';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContentCard } from '@/components/common/ContentCard';
import { PublicPageGuard } from '@/components/common/PublicPageGuard';
import { AcademicProgramsSection } from '@/components/home/AcademicProgramsSection';
import { Reveal } from '@/components/common/Reveal';
import { getWebsiteContent } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata('academic');
}

export default function AcademicsPage() {
  const websiteContent = getWebsiteContent();
  const acad = websiteContent.menu.academic;
  const home = websiteContent.menu.home;
  const banner = acad.banner;
  const wings = acad.wings.items.filter((w) => w.isVisible !== false);
  const documents = acad.curriculumAndExams.resources.documents.filter(
    (d) => d.isVisible !== false
  );

  const showMethodologies = acad.philosophy.methodologiesCard.isVisible !== false;
  const showExam = acad.curriculumAndExams.examSystem.isVisible !== false;
  const showCalendar = acad.curriculumAndExams.calendar.isVisible !== false;
  const showResources = acad.curriculumAndExams.resources.isVisible !== false;

  return (
    <PublicPageGuard menuKey="academic" pageTitle={acad.title}>
      <div>
        {banner.isVisible !== false && (
          <PageBanner
            eyebrow={banner.eyebrow}
            title={banner.title}
            subtitle={banner.subtitle}
            breadcrumbCurrent={acad.title}
          />
        )}

        {acad.philosophy.isVisible !== false && (
          <section className="section-padding bg-white">
            <div className="container-academic grid gap-10 lg:grid-cols-12">
              <Reveal className={showMethodologies ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <SectionHeading
                  eyebrow={acad.philosophy.philosophyEyebrow}
                  title={acad.philosophy.philosophyTitle}
                />
                <p className="text-base leading-relaxed text-charcoal-500">
                  {acad.philosophy.philosophyBody}
                </p>
                {acad.philosophy.confirmationNoticeVisible !== false && (
                  <div className="mt-6 rounded-lg border border-gold/40 bg-gold-50/60 p-5 text-sm text-navy">
                    <strong>{acad.philosophy.confirmationNoticeLabel}</strong>{' '}
                    {acad.philosophy.confirmationNotice}
                  </div>
                )}
              </Reveal>

              {showMethodologies && (
                <Reveal delay={0.08} className="card-academic bg-ivory p-7 lg:col-span-5">
                  <Lightbulb className="h-6 w-6 text-gold-700" aria-hidden="true" />
                  <h2 className="mt-3 font-serif text-2xl font-semibold text-navy">
                    {acad.philosophy.methodologiesCard.methodologiesTitle}
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-charcoal-500">
                    {acad.philosophy.methodologiesCard.methodologies.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {acad.programs.isVisible !== false && (
          <AcademicProgramsSection
            config={acad.programs}
            ctaLabel={home.admissionsEnquiry.cta.label}
            ctaPath={home.admissionsEnquiry.cta.path}
          />
        )}

        {acad.wings.isVisible !== false && wings.length > 0 && (
          <section className="section-padding bg-ivory">
            <div className="container-academic">
              <SectionHeading
                eyebrow={acad.wings.wingsEyebrow}
                title={acad.wings.wingsTitle}
                align="center"
              />
              <div className="grid gap-8 md:grid-cols-3">
                {wings.map((wing) => (
                  <ContentCard
                    key={wing.id}
                    title={wing.title}
                    subtitle={wing.subtitle}
                    description={wing.description}
                    icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
                    footer={<p className="text-xs font-medium text-gold-700">{wing.statusNote}</p>}
                  >
                    <ul className="space-y-2 text-xs text-charcoal-500">
                      {wing.highlights.map((item, idx) => (
                        <li key={`${item}-${idx}`} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </ContentCard>
                ))}
              </div>
            </div>
          </section>
        )}

        {acad.curriculumAndExams.isVisible !== false &&
          (showExam || showCalendar || showResources) && (
            <section className="section-padding bg-white">
              <div className="container-academic grid gap-8 md:grid-cols-3">
                {showExam && (
                  <div className="card-academic p-7">
                    <ClipboardCheck className="h-6 w-6 text-gold-700" aria-hidden="true" />
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                      {acad.curriculumAndExams.examSystem.examSystemTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                      {acad.curriculumAndExams.examSystem.examSystemBody}
                    </p>
                  </div>
                )}

                {showCalendar && (
                  <div className="card-academic p-7">
                    <Calendar className="h-6 w-6 text-gold-700" aria-hidden="true" />
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                      {acad.curriculumAndExams.calendar.calendarTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                      {acad.curriculumAndExams.calendar.calendarBody}
                    </p>
                  </div>
                )}

                {showResources && (
                  <div className="card-academic p-7">
                    <FileText className="h-6 w-6 text-gold-700" aria-hidden="true" />
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">
                      {acad.curriculumAndExams.resources.resourcesTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                      {acad.curriculumAndExams.resources.resourcesBody}
                    </p>
                    {documents.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-navy/10 pt-3 text-xs">
                        {documents.map((doc) => (
                          <li key={doc.id} className="font-medium text-navy">
                            {doc.fileUrl && !doc.fileUrl.startsWith('#') ? (
                              <a
                                href={doc.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-navy underline decoration-gold/60 underline-offset-2 hover:text-gold-700"
                              >
                                • {doc.title}
                              </a>
                            ) : (
                              <span>• {doc.title}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </section>
          )}
      </div>
    </PublicPageGuard>
  );
}
