'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/utils/cn';
import {
  isExternalHttpUrl,
  isValidNavigableUrl,
  normalizeImageConfig,
  resolveMediaUrl,
} from '@/utils/media';
import type { ImageConfig } from '@/types/websiteContent';
import { ImagePlaceholder } from './ImagePlaceholder';
import { ImageOverlayTag } from './ImageOverlayTag';

interface DynamicImageProps {
  image?: ImageConfig | string | null;
  fallbackAlt?: string;
  containerClassName?: string;
  imgClassName?: string;
  placeholderClassName?: string;
  placeholderIconClassName?: string;
  overlayClassName?: string;
  loading?: 'lazy' | 'eager';
  sizes?: string;
  mode?: 'fill' | 'intrinsic';
  children?: React.ReactNode;
}

export const DynamicImage: React.FC<DynamicImageProps> = ({
  image,
  fallbackAlt = '',
  containerClassName,
  imgClassName,
  placeholderClassName,
  placeholderIconClassName,
  overlayClassName,
  loading = 'lazy',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  mode = 'fill',
  children,
}) => {
  const [hasLoadError, setHasLoadError] = useState(false);

  const cfg = normalizeImageConfig(image, fallbackAlt);
  if (!cfg) return null;

  const resolvedSrc = resolveMediaUrl(cfg.src);
  const showActualImage = cfg.showing !== false && Boolean(resolvedSrc) && !hasLoadError;
  const showOverlay = Boolean(cfg.isImageTag && cfg.imageTagText.trim());
  const canNavigate = Boolean(cfg.isClickable && isValidNavigableUrl(cfg.link));
  const altText = cfg.alt || fallbackAlt || 'School image';

  const content = (
    <div
      className={cn(
        'relative overflow-hidden',
        !canNavigate && 'cursor-default',
        containerClassName
      )}
    >
      {showActualImage ? (
        mode === 'intrinsic' ? (
          <Image
            src={resolvedSrc}
            alt={altText}
            width={1200}
            height={800}
            sizes={sizes}
            priority={loading === 'eager'}
            onError={() => setHasLoadError(true)}
            className={cn(
              'h-auto max-h-[70vh] w-auto max-w-full object-contain',
              imgClassName,
              cfg.isBlur && 'blur-[3px] scale-[1.03]'
            )}
          />
        ) : (
          <Image
            src={resolvedSrc}
            alt={altText}
            fill
            sizes={sizes}
            priority={loading === 'eager'}
            onError={() => setHasLoadError(true)}
            className={cn(
              'object-cover',
              imgClassName,
              cfg.isBlur && 'blur-[3px] scale-[1.03]'
            )}
          />
        )
      ) : (
        <ImagePlaceholder
          label={cfg.alt || fallbackAlt || 'Image placeholder'}
          className={placeholderClassName}
          iconClassName={placeholderIconClassName}
        />
      )}

      {showActualImage && cfg.isBlur && showOverlay && (
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-navy-900/20"
          aria-hidden="true"
        />
      )}

      {showOverlay && (
        <ImageOverlayTag
          text={cfg.imageTagText}
          position={cfg.imageTagPosition}
          className={overlayClassName}
        />
      )}

      {children}
    </div>
  );

  if (!canNavigate) {
    return content;
  }

  const href = cfg.link.trim();
  if (isExternalHttpUrl(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={cfg.alt || fallbackAlt || 'Open link'}
        className="block h-full w-full cursor-pointer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label={cfg.alt || fallbackAlt || 'Navigate'}
      className="block cursor-pointer"
    >
      {content}
    </Link>
  );
};
