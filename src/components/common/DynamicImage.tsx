import React from 'react';
import { Link } from 'react-router-dom';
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
  children,
}) => {
  const cfg = normalizeImageConfig(image, fallbackAlt);
  if (!cfg) return null;

  const showActualImage = cfg.showing !== false && Boolean(cfg.src);
  const showOverlay = Boolean(cfg.isImageTag && cfg.imageTagText.trim());
  const canNavigate = Boolean(cfg.isClickable && isValidNavigableUrl(cfg.link));

  const content = (
    <div
      className={cn(
        'relative overflow-hidden',
        !canNavigate && 'cursor-default',
        containerClassName
      )}
    >
      {showActualImage ? (
        <img
          src={resolveMediaUrl(cfg.src)}
          alt={cfg.alt || fallbackAlt}
          loading={loading}
          className={cn(
            'h-full w-full object-cover',
            imgClassName,
            cfg.isBlur && 'blur-[3px] scale-[1.03]'
          )}
        />
      ) : (
        <ImagePlaceholder
          label={cfg.alt || fallbackAlt || 'Image placeholder'}
          className={placeholderClassName}
          iconClassName={placeholderIconClassName}
        />
      )}

      {showActualImage && cfg.isBlur && showOverlay && (
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-navy-900/25"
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
      to={href}
      aria-label={cfg.alt || fallbackAlt || 'Navigate'}
      className="block cursor-pointer"
    >
      {content}
    </Link>
  );
};
