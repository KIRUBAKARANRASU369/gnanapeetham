import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import type { HomeMenuConfig, ImageConfig } from '@/types/websiteContent';
import { DynamicImage } from '@/components/common/DynamicImage';
import { getImageSrc } from '@/utils/media';

interface HeroBannerProps {
  config: HomeMenuConfig['hero'];
  schoolName?: string;
}

const SLIDE_INTERVAL_MS = 5500;

export const HeroBanner: React.FC<HeroBannerProps> = ({ config, schoolName }) => {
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
    if (slides.length <= 1 || isPaused) return;
    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [slides.length, isPaused, goNext]);

  const activeSlide = slides[currentIndex] ?? config.imageUrl;
  const activeKey = `${getImageSrc(activeSlide)}-${currentIndex}`;
  const defaultAlt = `${schoolName || 'Ramakrishna Mission Vivekananda Jnanapeetham (CBSE)'} Campus view ${currentIndex + 1}`;
  const showPrimary = config.primaryCta?.isVisible !== false;
  const showSecondary = config.secondaryCta?.isVisible !== false;
  const primaryLabel = config.primaryCta?.label ?? config.primaryCtaLabel;
  const primaryPath = config.primaryCta?.path ?? config.primaryCtaPath;
  const secondaryLabel = config.secondaryCta?.label ?? config.secondaryCtaLabel;
  const secondaryPath = config.secondaryCta?.path ?? config.secondaryCtaPath;

  return (
    <section
      className="relative overflow-hidden bg-navy-900 text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Floating / Crossfading Background Slides */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
<<<<<<< HEAD
          <motion.div
            key={activeKey}
=======
          <motion.img
            key={`${activeImage}-${currentIndex}`}
            src={activeImage}
            alt={`Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) Campus view ${currentIndex + 1}`}
>>>>>>> origin/main
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: 'easeInOut' },
              scale: { duration: 6.2, ease: 'easeOut' },
            }}
            className="absolute inset-0 h-full w-full"
          >
            <DynamicImage
              image={activeSlide}
              fallbackAlt={defaultAlt}
              loading="eager"
              containerClassName="h-full w-full"
              imgClassName="h-full w-full object-cover object-center"
              placeholderClassName="bg-navy-900 text-gold/70"
            />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/75 to-navy-900/45" />
      </div>

      {/* Hero Foreground Content */}
      <div className="container-academic relative z-10 py-20 md:py-28 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {config.badgeVisible !== false && config.badgeText && (
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-navy-900/60 px-4 py-1.5 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold-200 backdrop-blur-sm">
              {config.badgeText}
            </span>
          )}

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {config.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/90 sm:text-lg">
            {config.subheading}
          </p>

          {(showPrimary || showSecondary) && (
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {showPrimary && (
                <Link to={primaryPath} className="btn-gold">
                  <BookOpen className="h-4 w-4" />
                  {primaryLabel}
                </Link>
              )}
              {showSecondary && (
                <Link to={secondaryPath} className="btn-outline-light">
                  {secondaryLabel}
                  <ArrowRight className="h-4 w-4" />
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
            className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy-900/55 text-white backdrop-blur-sm transition hover:border-gold hover:bg-navy-900/85 hover:text-gold sm:flex lg:left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next background slide"
            className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy-900/55 text-white backdrop-blur-sm transition hover:border-gold hover:bg-navy-900/85 hover:text-gold sm:flex lg:right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-navy-900/55 px-3.5 py-2 backdrop-blur-sm"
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
                    isActive ? 'w-7 bg-gold' : 'w-2 bg-white/50 hover:bg-white/85'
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
