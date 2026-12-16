import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { DynamicImage } from '@/components/common/DynamicImage';
import { useWebsiteContent } from '@/hooks/usePublicContent';
import { renderCmsIcon } from '@/utils/iconMap';
import type { AcademicMenuConfig } from '@/types/websiteContent';

interface AcademicProgramsSectionProps {
  config?: AcademicMenuConfig['programs'];
  ctaLabel?: string;
  ctaPath?: string;
}

export const AcademicProgramsSection: React.FC<AcademicProgramsSectionProps> = ({
  config,
  ctaLabel,
  ctaPath,
}) => {
  const websiteContent = useWebsiteContent();
  const sectionConfig = config ?? websiteContent.menu.academic.programs;
  const resolvedCtaLabel = ctaLabel ?? websiteContent.menu.home.academicPrograms.ctaLabel;
  const resolvedCtaPath = ctaPath ?? websiteContent.menu.home.academicPrograms.ctaPath;

  const programs = (sectionConfig?.items ?? []).filter((p) => p.isVisible !== false);
  const [activeTabId, setActiveTabId] = useState<string>(programs[0]?.id ?? 'early-years');

  useEffect(() => {
    if (programs.length > 0 && !programs.some((p) => p.id === activeTabId)) {
      setActiveTabId(programs[0].id);
    }
  }, [programs, activeTabId]);

  if (!sectionConfig || sectionConfig.isVisible === false || programs.length === 0) {
    return null;
  }

  const activeProgram = programs.find((p) => p.id === activeTabId) ?? programs[0];
  const visiblePhotos = (activeProgram.photos ?? []).filter(
    (photo) => (photo as { isVisible?: boolean }).isVisible !== false
  );

  return (
    <section className="section-padding bg-ivory">
      <div className="container-academic">
        <SectionHeading
          eyebrow={sectionConfig.eyebrow}
          title={sectionConfig.title}
          subtitle={sectionConfig.subtitle}
          align="center"
        />

        {/* Interactive Tab Selector */}
        <div
          role="tablist"
          aria-label="Academic program stages"
          className="mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-gold/35 bg-white p-2 shadow-card"
        >
          {programs.map((program) => {
            const isSelected = program.id === activeProgram.id;
            return (
              <button
                key={program.id}
                type="button"
                role="tab"
                id={`tab-${program.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${program.id}`}
                onClick={() => setActiveTabId(program.id)}
                className={`flex-1 rounded-xl px-4 py-3 font-heading text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? 'bg-navy text-white shadow-sm ring-2 ring-gold/60'
                    : 'bg-ivory/60 text-navy hover:bg-gold-50 hover:text-navy-900'
                }`}
              >
                {program.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Program Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProgram.id}
            role="tabpanel"
            id={`panel-${activeProgram.id}`}
            aria-labelledby={`tab-${activeProgram.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="rounded-3xl border border-gold/30 bg-white p-6 shadow-elevated sm:p-8 lg:p-10"
          >
            {(() => {
              const hasPhotos = visiblePhotos.length > 0;
              const hasSinglePhoto = visiblePhotos.length === 1;

              const headerBlock = (
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="badge-gold">{activeProgram.ageGroup}</span>
                    <span className="badge-navy">{activeProgram.nepStage}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-bold text-navy sm:text-3xl">
                    {activeProgram.stageTitle}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-charcoal-500">
                    {activeProgram.description}
                  </p>
                </div>
              );

              const featuresBlock = (
                <div>
                  <h4 className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                    Core Learning Features
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activeProgram.features.map((feat, idx) => (
                      <div
                        key={`${feat.title}-${idx}`}
                        className={`flex items-start gap-3 rounded-2xl border border-gold/25 bg-ivory/75 p-4 transition hover:border-gold/60 ${
                          idx === activeProgram.features.length - 1 &&
                          activeProgram.features.length % 2 === 1
                            ? 'sm:col-span-2'
                            : ''
                        }`}
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                          {renderCmsIcon(feat.iconKey, 'h-4 w-4')}
                        </div>
                        <div>
                          <p className="font-serif text-base font-semibold text-navy">
                            {feat.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-charcoal-500">
                            {feat.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );

              const activitiesCard = (
                <div
                  className={`rounded-2xl border border-gold/30 bg-ivory p-5 ${
                    !hasPhotos || hasSinglePhoto ? 'flex flex-1 flex-col justify-between' : ''
                  }`}
                >
                  <div>
                    <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                      Key Learning Activities
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-navy">
                      {activeProgram.activities.map((activity, idx) => (
                        <li key={`${activity}-${idx}`} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={resolvedCtaPath}
                    className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:text-gold-700"
                  >
                    {resolvedCtaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );

              if (!hasPhotos) {
                return (
                  <div className="space-y-6">
                    {headerBlock}
                    <div className="grid items-stretch gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-8">{featuresBlock}</div>
                      <div className="flex flex-col lg:col-span-4">{activitiesCard}</div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  className={`grid gap-10 lg:grid-cols-12 ${
                    hasSinglePhoto ? 'items-stretch' : 'items-start'
                  }`}
                >
                  {/* Left: Description, Age Group, Learning Features */}
                  <div className="space-y-6 lg:col-span-7">
                    {headerBlock}
                    {featuresBlock}
                  </div>

                  {/* Right: Photographs & Learning Activities */}
                  <div className="flex flex-col space-y-5 lg:col-span-5">
                    <div
                      className={`grid gap-4 ${
                        hasSinglePhoto ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-1'
                      }`}
                    >
                      {visiblePhotos.map((photo, index) => (
                        <figure
                          key={`${photo.caption}-${index}`}
                          className="group relative overflow-hidden rounded-2xl border border-gold/30 bg-ivory shadow-sm"
                        >
                          <DynamicImage
                            image={photo}
                            fallbackAlt={photo.alt || photo.caption}
                            containerClassName={`w-full ${
                              hasSinglePhoto
                                ? 'h-64 sm:h-72'
                                : index === 0
                                  ? 'h-56 sm:h-60'
                                  : 'h-44'
                            }`}
                            imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          <figcaption className="border-t border-gold/20 bg-ivory/95 px-4 py-2 font-heading text-xs font-semibold text-navy">
                            {photo.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>

                    {activitiesCard}
                  </div>
                </div>
              );
            })()}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
