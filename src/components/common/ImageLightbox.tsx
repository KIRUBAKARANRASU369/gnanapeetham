'use client';

import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '@/types';
import type { WebsiteGalleryPhoto } from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';
import { DynamicImage } from './DynamicImage';

type LightboxPhoto = WebsiteGalleryPhoto | GalleryPhoto;

interface ImageLightboxProps<T extends LightboxPhoto> {
  photo: T | null;
  photos: T[];
  onClose: () => void;
  onSelect: (photo: T) => void;
}

export function ImageLightbox<T extends LightboxPhoto>({
  photo,
  photos,
  onClose,
  onSelect,
}: ImageLightboxProps<T>): React.ReactElement | null {
  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && photos.length > 1) {
        const idx = photos.findIndex((p) => p.id === photo.id);
        onSelect(photos[(idx + 1) % photos.length]);
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        const idx = photos.findIndex((p) => p.id === photo.id);
        onSelect(photos[(idx - 1 + photos.length) % photos.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, photos, onClose, onSelect]);

  if (!photo) return null;

  const currentIdx = photos.findIndex((p) => p.id === photo.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/80 text-white transition-colors hover:bg-gold hover:text-navy-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onSelect(photos[(currentIdx - 1 + photos.length) % photos.length])}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900/75 text-white transition-colors hover:bg-gold hover:text-navy-900"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelect(photos[(currentIdx + 1) % photos.length])}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900/75 text-white transition-colors hover:bg-gold hover:text-navy-900"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}

        <div className="bg-navy-900">
          <DynamicImage
            image={photo.imageUrl}
            fallbackAlt={photo.title}
            loading="eager"
            mode="intrinsic"
            sizes="(max-width: 1024px) 100vw, 896px"
            containerClassName="mx-auto flex min-h-[300px] max-h-[70vh] w-full items-center justify-center bg-navy-900"
            imgClassName="mx-auto max-h-[70vh] w-auto object-contain"
            placeholderClassName="h-[50vh] w-full bg-navy-900 text-gold/70"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <span className="badge-gold">{photo.category}</span>
            <h3 className="mt-2 font-serif text-xl font-semibold text-navy">{photo.title}</h3>
            <p className="mt-1 text-sm text-charcoal-500">{photo.caption}</p>
          </div>
          <span className="text-xs text-charcoal-400">{formatDate(photo.takenAt)}</span>
        </div>
      </div>
    </div>
  );
}
