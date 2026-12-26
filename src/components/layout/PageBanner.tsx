import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbCurrent?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumbCurrent,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#9E3D0B]/35 bg-gradient-to-br from-[#2C1B10] via-[#3B2314] to-[#23140B] py-16 text-white md:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,222,173,0.14),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="container-academic relative z-10">
        {breadcrumbCurrent && (
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-[#faf1e3]/75"
          >
            <Link href="/" className="transition-colors hover:text-[#ffdead]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#ffdead]/70" aria-hidden="true" />
            <span className="font-medium text-[#ffdead]">{breadcrumbCurrent}</span>
          </nav>
        )}
        <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#ffdead]">
          {eyebrow}
        </span>
        <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white md:text-5xl">
          {title}
        </h1>
        <div className="mt-4 h-0.5 w-16 bg-[#ffdead]" aria-hidden="true" />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#faf1e3]/90 md:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
