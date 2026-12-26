'use client';

import React from 'react';
import { Expand } from 'lucide-react';
import type { GalleryPhoto } from '@/types';
import type { WebsiteGalleryPhoto } from '@/types/websiteContent';
import { isValidNavigableUrl, normalizeImageConfig } from '@/utils/media';
import { DynamicImage } from './DynamicImage';

type GalleryPhotoEntry = WebsiteGalleryPhoto | GalleryPhoto;

interface GalleryGridProps<T extends GalleryPhotoEntry> {
  photos: T[];
  onPhotoClick: (photo: T) => void;
}

export function GalleryGrid<T extends GalleryPhotoEntry>({
  photos,
  onPhotoClick,
}: GalleryGridProps<T>): React.ReactElement {
  if (photos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-navy/20 bg-white/70 p-10 text-center text-sm text-charcoal-400">
        No photographs published in this category yet.
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => {
        const cfg = normalizeImageConfig(photo.imageUrl, photo.title);
        const imageHandlesClick = Boolean(cfg?.isClickable && isValidNavigableUrl(cfg.link));

        const imageSection = (
          <DynamicImage
            image={photo.imageUrl}
            fallbackAlt={photo.title}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
            containerClassName="aspect-[4/3] w-full bg-navy/5"
            imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          >
            <div className="pointer-events-none absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/35" />
            {!imageHandlesClick && (
              <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
          </DynamicImage>
        );

        const captionSection = (
          <div className="p-4">
            <span className="font-heading text-[11px] font-semibold uppercase tracking-wider text-gold-700">
              {photo.category}
            </span>
            <h4 className="mt-1 font-serif text-lg font-semibold text-navy">{photo.title}</h4>
            <p className="mt-1 line-clamp-2 text-xs text-charcoal-500">{photo.caption}</p>
          </div>
        );

        if (imageHandlesClick) {
          return (
            <div
              key={photo.id}
              className="group card-academic-hover relative overflow-hidden text-left"
            >
              <div className="relative">
                {imageSection}
                <button
                  type="button"
                  onClick={() => onPhotoClick(photo)}
                  aria-label={`Preview ${photo.title}`}
                  className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onPhotoClick(photo)}
                className="block w-full text-left"
              >
                {captionSection}
              </button>
            </div>
          );
        }

        return (
          <button
            key={photo.id}
            type="button"
            onClick={() => onPhotoClick(photo)}
            className="group card-academic-hover relative overflow-hidden text-left"
          >
            {imageSection}
            {captionSection}
          </button>
        );
      })}
    </div>
  );
}
