import React from 'react';
import type { ImageConfig } from '@/types/websiteContent';
import { cn } from '@/utils/cn';
import { DynamicImage } from './DynamicImage';

interface ContentCardProps {
  title: string;
  subtitle?: string;
  description?: string;
  icon?: React.ReactNode;
  imageUrl?: ImageConfig | string | null;
  imageAlt?: string;
  badge?: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  title,
  subtitle,
  description,
  icon,
  imageUrl,
  imageAlt,
  badge,
  footer,
  children,
  className,
}) => {
  const hasImage = Boolean(typeof imageUrl === 'string' ? imageUrl.trim() : imageUrl);

  return (
    <article className={cn('card-academic-hover flex flex-col overflow-hidden', className)}>
      {hasImage && (
        <DynamicImage
          image={imageUrl}
          fallbackAlt={imageAlt || title}
          containerClassName="h-52 w-full bg-navy/5"
          imgClassName="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        >
          {badge && (
            <span className="badge-gold absolute left-4 top-4 z-10 shadow-sm backdrop-blur-sm">
              {badge}
            </span>
          )}
        </DynamicImage>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          {icon && (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy">
              {icon}
            </div>
          )}
          {!hasImage && badge && <span className="badge-gold">{badge}</span>}
        </div>
        {subtitle && (
          <p className="mb-1 font-heading text-xs font-semibold uppercase tracking-wider text-gold-700">
            {subtitle}
          </p>
        )}
        <h3 className="font-serif text-xl font-semibold text-navy">{title}</h3>
        {description && (
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-500">
            {description}
          </p>
        )}
        {children && <div className="mt-4">{children}</div>}
        {footer && <div className="mt-5 border-t border-navy/10 pt-4">{footer}</div>}
      </div>
    </article>
  );
};
