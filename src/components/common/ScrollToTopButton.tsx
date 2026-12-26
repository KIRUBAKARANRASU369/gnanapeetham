'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/utils/cn';

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0
      );
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
      setVisible(scrollTop > 180);
      setProgress(pct);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateScroll);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      resizeObserver?.disconnect();
    };
  }, []);

  const handleClick = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const roundedProgress = Math.round(progress);
  // Shifts the solid water body so the wave crest clears both edges cleanly:
  // 0% => 114% (wave hidden below circle), 100% => 0% (circle completely filled)
  const waterY = (1 - progress / 100) * 114;
  const arrowClipTop = Math.max(0, Math.min(100, waterY - 6));

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Scroll back to top (${roundedProgress}% scrolled)`}
      title={`Back to top (${roundedProgress}%)`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        'group fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-[#C69C52] bg-[#142B49] shadow-elevated transition-[opacity,transform,box-shadow] duration-300 hover:shadow-[0_12px_28px_-4px_rgba(20,43,73,0.45)] sm:right-6',
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      )}
    >
      {/* Rising water-fill progress layer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
      >
        <span
          className="absolute inset-0 transition-transform duration-75 ease-out will-change-transform"
          style={{ transform: `translate3d(0, ${waterY}%, 0)` }}
        >
          {/* Back wave (soft Champagne Gold) */}
          <svg
            viewBox="0 0 200 20"
            preserveAspectRatio="none"
            className="animate-srkm-wave-slow absolute left-0 h-[18%] w-[200%]"
            style={{ top: 'calc(-16% + 1px)' }}
          >
            <path
              d="M 0 10 Q 25 1, 50 10 T 100 10 T 150 10 T 200 10 L 200 20 L 0 20 Z"
              fill="#C69C52"
              fillOpacity="0.6"
            />
          </svg>

          {/* Front wave (bright high-contrast Amber Gold) */}
          <svg
            viewBox="0 0 200 20"
            preserveAspectRatio="none"
            className="animate-srkm-wave absolute left-0 h-[16%] w-[200%]"
            style={{ top: 'calc(-14% + 1px)' }}
          >
            <path
              d="M 0 10 Q 25 2, 50 10 T 100 10 T 150 10 T 200 10 L 200 20 L 0 20 Z"
              fill="#EAB84B"
            />
          </svg>

          {/* Solid liquid body below the wave crest */}
          <span className="block h-[115%] w-full bg-[#EAB84B]" />
        </span>
      </span>

      {/* White arrow visible above the waterline (on Royal Navy base) */}
      <ArrowUp
        className="relative z-10 h-5 w-5 text-white transition-transform duration-200 group-hover:-translate-y-0.5"
        strokeWidth={2.5}
        aria-hidden="true"
      />

      {/* Deep Navy arrow clipped below the waterline (high contrast on Amber Gold water) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center transition-[clip-path] duration-75 ease-out"
        style={{ clipPath: `inset(${arrowClipTop}% 0 0 0)` }}
      >
        <ArrowUp
          className="h-5 w-5 text-[#0E1F36] transition-transform duration-200 group-hover:-translate-y-0.5"
          strokeWidth={2.5}
        />
      </span>
    </button>
  );
};
