'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import type { HomeMenuConfig, ImageConfig } from '@/types/websiteContent';
import { DynamicImage } from '@/components/common/DynamicImage';
import { getImageSrc } from '@/utils/media';

interface HeroBannerProps {
  config: HomeMenuConfig['hero'];
  schoolName: string;
  logoUrl?: ImageConfig;
  academicYear?: string;
}

const SLIDE_INTERVAL_MS = 5500;

export const HeroBanner: React.FC<HeroBannerProps> = ({ config, schoolName }) => {
  const prefersReducedMotion = useReducedMotion();
  const slides = useMemo<ImageConfig[]>(() => {
    const list =
      config.slides && config.slides.length > 0
        ? config.slides
        : [config.imageUrl].filter(Boolean);
    return list;
  }, [config.slides, config.imageUrl]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (currentIndex >= slides.length) {
      setCurrentIndex(0);
    }
  }, [slides.length, currentIndex]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [slides.length, isPaused, prefersReducedMotion, goNext]);

  const activeSlide = slides[currentIndex] ?? config.imageUrl;
  const activeKey = `${getImageSrc(activeSlide)}-${currentIndex}`;
  const defaultAlt = `${schoolName} Campus view ${currentIndex + 1}`;
  const showPrimary = config.primaryCta?.isVisible !== false;
  const showSecondary = config.secondaryCta?.isVisible !== false;
  const primaryLabel = config.primaryCta?.label ?? config.primaryCtaLabel;
  const primaryPath = config.primaryCta?.path ?? config.primaryCtaPath;
  const secondaryLabel = config.secondaryCta?.label ?? config.secondaryCtaLabel;
  const secondaryPath = config.secondaryCta?.path ?? config.secondaryCtaPath;

  return (
    <section
      className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-black py-12 text-white sm:min-h-[460px] md:h-[573px] md:py-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Floating / Crossfading Background Slides */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeKey}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    opacity: { duration: 1.0, ease: 'easeInOut' },
                    scale: { duration: 6.0, ease: 'easeOut' },
                  }
            }
            className="absolute inset-0 h-full w-full"
          >
            <DynamicImage
              image={activeSlide}
              fallbackAlt={defaultAlt}
              loading="eager"
              sizes="100vw"
              containerClassName="h-full w-full"
              imgClassName="h-full w-full object-cover object-center"
              placeholderClassName="bg-black text-[#ffdead]/70"
            />
          </motion.div>
        </AnimatePresence>
        {/* Black overlay behind text across the image for clear contrast */}
        <div
          className="pointer-events-none absolute inset-0 bg-black/50"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content — aligned with container-academic like PageBanner */}
      <div className="container-academic relative z-10 w-full">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.55, ease: 'easeOut' }
          }
          className="max-w-2xl lg:max-w-3xl"
        >
          {config.badgeVisible !== false && config.badgeText && (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ffdead]/50 bg-black/45 px-3.5 py-1 font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ffdead] shadow-sm backdrop-blur-sm sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.18em]">
              {config.badgeText}
            </span>
          )}

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.9),0_1px_4px_rgba(0,0,0,0.95)] sm:mt-5 sm:text-4xl md:text-5xl lg:text-6xl">
            {config.heading}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#faf1e3] [text-shadow:0_2px_10px_rgba(0,0,0,0.9),0_1px_3px_rgba(0,0,0,0.95)] sm:mt-5 sm:text-lg">
            {config.subheading}
          </p>

          {(showPrimary || showSecondary) && (
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              {showPrimary && (
                <Link
                  href={primaryPath}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/60 bg-black/35 px-5 py-2.5 font-heading text-xs font-semibold tracking-wide text-white shadow-md backdrop-blur-sm transition-all duration-200 hover:border-[#faf1e3] hover:bg-[#faf1e3] hover:text-[#2C1B10] sm:px-6 sm:py-3 sm:text-sm"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {primaryLabel}
                </Link>
              )}
              {showSecondary && (
                <Link
                  href={secondaryPath}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/60 bg-black/35 px-5 py-2.5 font-heading text-xs font-semibold tracking-wide text-white shadow-md backdrop-blur-sm transition-all duration-200 hover:border-[#faf1e3] hover:bg-[#faf1e3] hover:text-[#2C1B10] sm:px-6 sm:py-3 sm:text-sm"
                >
                  {secondaryLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Manual Navigation Controls */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous background slide"
            className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#9E3D0B]/90 text-white shadow-md backdrop-blur-sm transition hover:bg-[#7d2f07] sm:flex lg:left-5"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next background slide"
            className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#9E3D0B]/90 text-white shadow-md backdrop-blur-sm transition hover:bg-[#7d2f07] sm:flex lg:right-5"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur-sm sm:bottom-4"
            role="tablist"
            aria-label="Hero background slides"
          >
            {slides.map((_, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'w-7 bg-[#ffdead]' : 'w-2 bg-white/50 hover:bg-white/85'
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};
