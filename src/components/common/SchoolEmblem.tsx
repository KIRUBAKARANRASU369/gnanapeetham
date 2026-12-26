import React from 'react';
import type { ImageConfig } from '@/types/websiteContent';
import { cn } from '@/utils/cn';
import { normalizeImageConfig } from '@/utils/media';
import { DynamicImage } from './DynamicImage';

interface SchoolEmblemProps {
  className?: string;
  onDark?: boolean;
  src?: ImageConfig | string;
  alt?: string;
  allowLink?: boolean;
}

export const SchoolEmblem: React.FC<SchoolEmblemProps> = ({
  className,
  onDark = false,
  src,
  alt,
  allowLink = true,
}) => {
  const defaultAlt = alt || 'School Emblem';
  const normalized = normalizeImageConfig(src, defaultAlt) ?? {
    src: '/school-logo.png',
    alt: defaultAlt,
    showing: true,
    isBlur: false,
    isImageTag: false,
    imageTagText: '',
    isClickable: false,
    link: '',
    imageTagPosition: 'center' as const,
  };
  const effectiveImage: ImageConfig = {
    ...normalized,
    src: normalized.src || '/school-logo.png',
    isClickable: allowLink ? normalized.isClickable : false,
  };

  return (
    <DynamicImage
      image={effectiveImage}
      fallbackAlt={defaultAlt}
      loading="eager"
      sizes="64px"
      containerClassName={cn(
        'h-12 w-12 shrink-0',
        onDark && 'rounded-full bg-white/95 p-0.5 shadow-sm ring-1 ring-gold/40',
        className
      )}
      imgClassName="object-contain"
      placeholderClassName={cn(
        onDark ? 'rounded-full bg-white/90 text-navy/40' : 'rounded-lg bg-ivory text-navy/35'
      )}
      placeholderIconClassName="h-5 w-5"
    />
  );
};
