'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { DynamicImage } from '@/components/common/DynamicImage';
import { Reveal } from '@/components/common/Reveal';
import type { TestimonialItem } from '@/types';
import type { WebsiteTestimonialItem } from '@/types/websiteContent';
import { normalizeImageConfig } from '@/utils/media';

type TestimonialEntry = (TestimonialItem | WebsiteTestimonialItem) & {
  isVisible?: boolean;
};

interface ParentTestimonialsCarouselProps {
  testimonials: TestimonialEntry[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  emptyTitle?: string;
  emptyDescription?: string;
}

function getInitials(name: string): string {
  const parts = name
    .replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Sri|Smt\.)\s*/i, '')
    .trim()
    .split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export const ParentTestimonialsCarousel: React.FC<ParentTestimonialsCarouselProps> = ({
  testimonials,
  eyebrow = 'Community Voices',
  title = 'What Parents Say',
  subtitle = 'Trusted by parents for a caring environment and meaningful learning.',
  emptyTitle = 'Verified Parent Reflections Coming Soon',
  emptyDescription = 'Only verified testimonials submitted by enrolled families are published here.',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const publishedTestimonials = testimonials.filter(
    (t) => t.isPublished && t.isVerified && t.isVisible !== false
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = publishedTestimonials.length;

  useEffect(() => {
    if (activeIndex >= count && count > 0) {
      setActiveIndex(0);
    }
  }, [count, activeIndex]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(goNext, 6500);
    return () => window.clearInterval(timer);
  }, [count, isPaused, prefersReducedMotion, goNext]);

  return (
    <section className="section-padding bg-ivory">
      <Reveal className="container-academic">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        {count > 0 ? (
          <div
            className="relative mx-auto max-w-4xl"
            role="region"
            aria-roledescription="carousel"
            aria-label="Parent testimonials"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="overflow-hidden rounded-3xl border border-gold/30 bg-white p-7 shadow-elevated sm:p-10 md:px-14 md:py-12">
              <AnimatePresence mode="wait">
                {(() => {
                  const current = publishedTestimonials[activeIndex] ?? publishedTestimonials[0];
                  const rating = Math.min(5, Math.max(1, current.rating ?? 5));
                  const gradeLabel = current.studentGrade
                    ? `Parent of ${current.studentGrade} student`
                    : current.relation;

                  return (
                    <motion.div
                      key={current.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, x: -18 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeOut' }}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="relative mb-5">
                        {(() => {
                          const photoCfg = normalizeImageConfig(
                            current.photoUrl,
                            current.authorName
                          );
                          const showDynamicAvatar = Boolean(
                            photoCfg &&
                              (photoCfg.src ||
                                photoCfg.showing === false ||
                                (photoCfg.isImageTag && photoCfg.imageTagText.trim()))
                          );
                          return showDynamicAvatar ? (
                            <DynamicImage
                              image={current.photoUrl}
                              fallbackAlt={current.authorName}
                              sizes="96px"
                              containerClassName="h-24 w-24 rounded-full border-4 border-gold/50 shadow-md"
                              imgClassName="object-cover object-top"
                              placeholderClassName="rounded-full bg-navy/5 text-navy/40"
                              placeholderIconClassName="h-8 w-8"
                            />
                          ) : (
                            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-gold/50 bg-navy font-serif text-2xl font-bold text-gold-200 shadow-md">
                              {getInitials(current.authorName)}
                            </div>
                          );
                        })()}
                        <span
                          className="absolute -bottom-1 -right-1 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gold text-navy-900 shadow-sm"
                          aria-hidden="true"
                        >
                          <Quote className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <div
                        className="mb-4 flex items-center gap-1"
                        aria-label={`${rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((starIdx) => (
                          <Star
                            key={starIdx}
                            aria-hidden="true"
                            className={`h-4 w-4 ${
                              starIdx <= rating
                                ? 'fill-gold text-gold'
                                : 'fill-navy/10 text-navy/20'
                            }`}
                          />
                        ))}
                      </div>

                      <blockquote className="max-w-2xl font-serif text-lg italic leading-relaxed text-navy sm:text-xl">
                        “{current.content}”
                      </blockquote>

                      <div className="mt-6 border-t border-gold/25 pt-4">
                        <p className="font-serif text-lg font-semibold text-navy">
                          {current.authorName}
                        </p>
                        {gradeLabel && (
                          <p className="mt-0.5 font-heading text-xs font-semibold uppercase tracking-wider text-gold-700">
                            {gradeLabel}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-white text-navy shadow-card transition hover:border-gold hover:bg-navy hover:text-gold sm:-left-5 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-white text-navy shadow-card transition hover:border-gold hover:bg-navy hover:text-gold sm:-right-5 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}

            {count > 1 && (
              <div
                className="mt-6 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Select parent testimonial"
              >
                {publishedTestimonials.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show testimonial ${idx + 1} by ${item.authorName}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isActive ? 'w-8 bg-gold' : 'w-2.5 bg-navy/25 hover:bg-navy/50'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="card-academic mx-auto max-w-3xl border-dashed border-navy/20 bg-white p-8 text-center">
            <Quote className="mx-auto h-7 w-7 text-gold" aria-hidden="true" />
            <h3 className="mt-3 font-serif text-xl font-semibold text-navy">{emptyTitle}</h3>
            <p className="mt-2 text-sm text-charcoal-500">{emptyDescription}</p>
          </div>
        )}
      </Reveal>
    </section>
  );
};
