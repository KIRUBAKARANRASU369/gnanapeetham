'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getStickyScrollTarget, shouldKeepStickyOnRoute } from '@/lib/stickyHeader';

gsap.registerPlugin(ScrollTrigger);

export const SmoothScrollAndSectionAnimations: React.FC = () => {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const isRouteChange =
      prevPathnameRef.current !== null && prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    // On route change (unless jumping to a hash anchor):
    // If navigating while scrolled down, land cleanly right below the sticky header
    // so the sticky header stays pinned without flashing the top utility bar.
    if (isRouteChange && !window.location.hash) {
      const targetY = shouldKeepStickyOnRoute() ? getStickyScrollTarget() : 0;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { immediate: true });
      } else {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      }
    }

    const rafId = requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
};
