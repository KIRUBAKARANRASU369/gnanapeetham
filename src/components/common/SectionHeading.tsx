import React from 'react';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className,
}) => {
  return (
    <div
      className={cn(
        'mb-10 md:mb-12',
        align === 'center' && 'mx-auto max-w-3xl text-center',
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'mb-3 inline-block font-heading text-xs font-semibold uppercase tracking-[0.2em]',
            light ? 'text-gold-200' : 'text-gold-700'
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'font-serif text-3xl font-semibold leading-tight md:text-4xl',
          light ? 'text-white' : 'text-navy'
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          'mt-4 h-0.5 w-16 bg-gold',
          align === 'center' && 'mx-auto'
        )}
        aria-hidden="true"
      />
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed md:text-lg',
            light ? 'text-ivory/85' : 'text-charcoal-500'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
