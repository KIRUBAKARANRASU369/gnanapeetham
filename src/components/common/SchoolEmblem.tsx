import React from 'react';
import schoolLogo from '@/assets/school-logo.png';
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
  const defaultAlt = alt || 'Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) Emblem';
  const normalized = normalizeImageConfig(src, defaultAlt) ?? {
    src: schoolLogo,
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
    src: normalized.src || schoolLogo,
    isClickable: allowLink ? normalized.isClickable : false,
  };

  return (
<<<<<<< HEAD
    <DynamicImage
      image={effectiveImage}
      fallbackAlt={defaultAlt}
      containerClassName={cn(
        'h-12 w-12 shrink-0',
=======
    <img
      src={schoolLogo}
      alt="Ramakrishna Mission Vivekananda Jnanapeetham (CBSE) Emblem"
      className={cn(
        'h-12 w-12 object-contain',
>>>>>>> origin/main
        onDark && 'rounded-full bg-white p-0.5 shadow-sm ring-1 ring-gold/40',
        className
      )}
      imgClassName="h-full w-full object-contain"
      placeholderClassName={cn(
        onDark ? 'rounded-full bg-white/90 text-navy/60' : 'rounded-lg bg-navy/5 text-navy/50'
      )}
      placeholderIconClassName="h-5 w-5"
    />
  );
};
