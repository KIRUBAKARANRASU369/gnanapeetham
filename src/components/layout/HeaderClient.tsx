'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GraduationCap, Menu, Star, X } from 'lucide-react';
import { Navigation } from './Navigation';
import { SchoolEmblem } from '@/components/common/SchoolEmblem';
import { cn } from '@/utils/cn';
import {
  getUtilityBarHeight,
  setKeepStickyOnNextRoute,
  shouldKeepStickyOnRoute,
} from '@/lib/stickyHeader';
import type { NavMenuItem } from '@/lib/content';
import type { ImageConfig, VisibleCta } from '@/types/websiteContent';

interface HeaderClientProps {
  brandingVisible: boolean;
  schoolName: string;
  shortTitle: string;
  subtitle: string;
  logoUrl: ImageConfig;
  menuItems: NavMenuItem[];
  mobileCta?: VisibleCta;
  showMobileCta: boolean;
  showFloatingAdmission: boolean;
  showUtilityCta: boolean;
  admissionHref: string;
  admissionLabel: string;
}

export const HeaderClient: React.FC<HeaderClientProps> = ({
  brandingVisible,
  schoolName,
  shortTitle,
  subtitle,
  logoUrl,
  menuItems,
  mobileCta,
  showMobileCta,
  showFloatingAdmission,
  showUtilityCta,
  admissionHref,
  admissionLabel,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const keepSticky = shouldKeepStickyOnRoute();
      const utilityHeight = getUtilityBarHeight();

      if (keepSticky) {
        if (y < Math.max(4, utilityHeight - 6)) {
          setKeepStickyOnNextRoute(false);
          setScrolled(false);
        } else {
          setScrolled(true);
        }
        return;
      }

      setScrolled(y > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavBeforeNavigate = () => {
    if (scrolled || window.scrollY > 140) {
      setKeepStickyOnNextRoute(true);
      setScrolled(true);
    } else {
      setKeepStickyOnNextRoute(false);
    }
  };

  const targetHref = admissionHref.includes('#')
    ? admissionHref
    : `${admissionHref}#admission-enquiry-form`;

  return (
    <>
      <div className="flex h-20 w-full items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:h-[90px] lg:px-8 xl:grid xl:grid-cols-[1fr_auto_1fr]">
        {/* Left: School Logo + School Name at the starting left edge */}
        {brandingVisible ? (
          <Link
            href="/"
            aria-label={schoolName}
            className="flex min-w-0 shrink-0 items-center gap-3 whitespace-nowrap justify-self-start focus-visible:rounded-md sm:gap-3.5"
            onClick={() => {
              setKeepStickyOnNextRoute(false);
              setMobileOpen(false);
            }}
          >
            <SchoolEmblem
              className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
              src={logoUrl}
              alt={logoUrl?.alt || schoolName}
              allowLink={false}
            />
            <div className="min-w-0">
              <span className="block truncate font-serif text-base font-bold leading-tight text-[#2C1B10] sm:text-lg">
                {shortTitle}
              </span>
              <span className="block truncate font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9E3D0B]">
                {subtitle}
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {/* Navigation: always centered in the header */}
        <div className="hidden items-center justify-self-center xl:flex">
          <Navigation items={menuItems} onBeforeNavigate={handleNavBeforeNavigate} />
        </div>

        {/* Right: Admissions Enquiry text link at top, Royal Navy button when scrolled, plus Mobile Menu */}
        <div
          className={cn(
            'flex shrink-0 items-center justify-self-end',
            scrolled ? 'gap-2.5' : 'gap-2.5 xl:gap-0'
          )}
        >
          {!scrolled && showUtilityCta && (
            <Link
              href={admissionHref}
              onClick={handleNavBeforeNavigate}
              className="hidden whitespace-nowrap font-heading text-[11.5px] font-semibold uppercase tracking-[0.07em] text-black transition-colors hover:text-[#9E3D0B] xl:inline-flex 2xl:text-xs"
            >
              {admissionLabel}
            </Link>
          )}
          {showFloatingAdmission && (
            <div
              className={cn(
                'flex shrink-0 items-center transition-all duration-300',
                scrolled
                  ? 'max-w-[290px] py-1.5 pr-1 opacity-100'
                  : 'pointer-events-none max-w-0 overflow-hidden opacity-0'
              )}
            >
              <Link
                href={targetHref}
                aria-label="Admission Enquiry"
                title="Admission Enquiry"
                aria-hidden={!scrolled}
                tabIndex={scrolled ? 0 : -1}
                className="relative inline-flex shrink-0 items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-md border border-[#C69C52] bg-navy px-3 py-2 font-heading text-[10px] font-semibold uppercase tracking-wider text-white shadow-md transition-colors duration-200 hover:bg-navy-800 sm:gap-2 sm:px-5 sm:py-3 sm:text-xs"
              >
                {/* Champagne Gold (#C69C52) twinkling stars spread across the button interior */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <Star
                    className="absolute left-1.5 top-1 h-2 w-2 animate-srkm-star-blink fill-[#C69C52] text-[#C69C52]"
                    style={{ animationDelay: '0s' }}
                  />
                  <Star
                    className="absolute bottom-1 left-2.5 h-1.5 w-1.5 animate-srkm-star-blink fill-[#C69C52] text-[#C69C52]"
                    style={{ animationDelay: '0.3s' }}
                  />
                  <Star
                    className="absolute left-[42%] top-0.5 h-1.5 w-1.5 animate-srkm-star-blink fill-[#C69C52] text-[#C69C52]"
                    style={{ animationDelay: '0.6s' }}
                  />
                  <Star
                    className="absolute bottom-0.5 left-[62%] h-2 w-2 animate-srkm-star-blink fill-[#C69C52] text-[#C69C52]"
                    style={{ animationDelay: '0.9s' }}
                  />
                  <Star
                    className="absolute right-2 top-1 h-2 w-2 animate-srkm-star-blink fill-[#C69C52] text-[#C69C52]"
                    style={{ animationDelay: '1.15s' }}
                  />
                  <Star
                    className="absolute bottom-1 right-1.5 h-1.5 w-1.5 animate-srkm-star-blink fill-[#C69C52] text-[#C69C52]"
                    style={{ animationDelay: '1.4s' }}
                  />
                </span>
                <GraduationCap
                  className="relative z-10 h-3.5 w-3.5 shrink-0 text-[#C69C52] sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <span className="relative z-10">Admission Enquiry</span>
              </Link>
            </div>
          )}

          <div className="flex items-center xl:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#d6b685] text-[#2C1B10] hover:bg-[#f5cfa0]"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#e5c99f] bg-[#ffdead] px-4 py-4 shadow-lg xl:hidden"
        >
          <Navigation
            items={menuItems}
            mobile
            onBeforeNavigate={handleNavBeforeNavigate}
            onNavigate={() => setMobileOpen(false)}
          />
          {showMobileCta && mobileCta && (
            <div className="mt-4 flex flex-col gap-2 border-t border-[#e5d4bb] pt-4">
              <Link
                href={mobileCta.path}
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-md bg-[#9E3D0B] px-6 py-3 text-center font-heading text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#7d2f07]"
              >
                {mobileCta.label}
              </Link>
            </div>
          )}
        </div>
      )}
    </>
  );
};
