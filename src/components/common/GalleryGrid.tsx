import React from 'react';
import { Expand } from 'lucide-react';
import type { GalleryPhoto } from '@/types';

interface GalleryGridProps {
  photos: GalleryPhoto[];
  onPhotoClick: (photo: GalleryPhoto) => void;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({ photos, onPhotoClick }) => {
  if (photos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-navy/20 bg-white/70 p-10 text-center text-sm text-charcoal-400">
        No photographs published in this category yet.
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => onPhotoClick(photo)}
          className="group card-academic-hover relative overflow-hidden text-left"
        >
          <div className="relative h-64 w-full overflow-hidden bg-navy/5">
            <img
              src={photo.imageUrl}
              alt={photo.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/35" />
            <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100">
              <Expand className="h-4 w-4" />
            </span>
          </div>
          <div className="p-4">
            <span className="font-heading text-[11px] font-semibold uppercase tracking-wider text-gold-700">
              {photo.category}
            </span>
            <h4 className="mt-1 font-serif text-lg font-semibold text-navy">{photo.title}</h4>
            <p className="mt-1 line-clamp-2 text-xs text-charcoal-500">{photo.caption}</p>
          </div>
        </button>
      ))}
    </div>
  );
};
