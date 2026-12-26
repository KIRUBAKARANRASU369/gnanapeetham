'use client';

import React, { useMemo, useState } from 'react';
import { FolderOpen, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { GalleryGrid } from '@/components/common/GalleryGrid';
import { ImageLightbox } from '@/components/common/ImageLightbox';
import { VideoPlayer } from '@/components/common/VideoPlayer';
import { DynamicImage } from '@/components/common/DynamicImage';
import type {
  GalleryMenuConfig,
  WebsiteGalleryAlbum,
  WebsiteGalleryPhoto,
  WebsiteGalleryVideo,
} from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';
import { isValidNavigableUrl, normalizeImageConfig } from '@/utils/media';

interface GalleryClientProps {
  galleryMenu: GalleryMenuConfig;
  albums: WebsiteGalleryAlbum[];
  photos: WebsiteGalleryPhoto[];
  videos: WebsiteGalleryVideo[];
}

export const GalleryClient: React.FC<GalleryClientProps> = ({
  galleryMenu,
  albums,
  photos,
  videos,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('ALL');
  const [lightboxPhoto, setLightboxPhoto] = useState<WebsiteGalleryPhoto | null>(null);

  const showAlbums = galleryMenu.albums.isVisible !== false;
  const showPhotos = galleryMenu.photos.isVisible !== false;
  const showVideos = galleryMenu.videos.isVisible !== false && videos.length > 0;

  const categories = useMemo(() => {
    const set = new Set<string>(galleryMenu.categories ?? ['All']);
    photos.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [galleryMenu.categories, photos]);

  const filteredPhotos = useMemo(() => {
    return photos.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const albMatch = selectedAlbumId === 'ALL' || p.albumId === selectedAlbumId;
      return catMatch && albMatch;
    });
  }, [photos, selectedCategory, selectedAlbumId]);

  return (
    <>
      {showAlbums && (
        <section className="section-padding bg-white pb-12">
          <div className="container-academic">
            <div className="mb-6 flex items-center gap-2 text-navy">
              <FolderOpen className="h-5 w-5 text-gold-700" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-bold">{galleryMenu.albums.title}</h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <button
                type="button"
                onClick={() => setSelectedAlbumId('ALL')}
                aria-pressed={selectedAlbumId === 'ALL'}
                className={`card-academic p-5 text-left transition ${
                  selectedAlbumId === 'ALL' ? 'border-gold ring-2 ring-gold/40' : ''
                }`}
              >
                <span className="badge-navy">{galleryMenu.albums.allCollectionsBadge}</span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-navy">
                  {galleryMenu.albums.allCollectionsTitle}
                </h3>
                <p className="mt-1 text-xs text-charcoal-500">
                  {galleryMenu.albums.allCollectionsDescription}
                </p>
              </button>

              {albums.map((album) => {
                const coverCfg = normalizeImageConfig(album.coverUrl, album.title);
                const coverClickable = Boolean(
                  coverCfg?.isClickable && isValidNavigableUrl(coverCfg.link)
                );
                const coverEl = (
                  <DynamicImage
                    image={album.coverUrl}
                    fallbackAlt={album.title}
                    sizes="96px"
                    containerClassName="h-20 w-24 shrink-0 rounded-lg"
                    imgClassName="h-20 w-24 rounded-lg object-cover"
                    loading="lazy"
                  />
                );
                const metaEl = (
                  <div>
                    <span className="font-heading text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                      {album.category} • {formatDate(album.date)}
                    </span>
                    <h3 className="mt-1 font-serif text-base font-semibold text-navy">
                      {album.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs text-charcoal-500">
                      {album.description}
                    </p>
                  </div>
                );

                if (coverClickable) {
                  return (
                    <div
                      key={album.id}
                      className={`card-academic flex items-center gap-4 p-4 text-left transition ${
                        selectedAlbumId === album.id ? 'border-gold ring-2 ring-gold/40' : ''
                      }`}
                    >
                      {coverEl}
                      <button
                        type="button"
                        onClick={() => setSelectedAlbumId(album.id)}
                        aria-pressed={selectedAlbumId === album.id}
                        className="flex-1 text-left"
                      >
                        {metaEl}
                      </button>
                    </div>
                  );
                }

                return (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => setSelectedAlbumId(album.id)}
                    aria-pressed={selectedAlbumId === album.id}
                    className={`card-academic flex items-center gap-4 p-4 text-left transition ${
                      selectedAlbumId === album.id ? 'border-gold ring-2 ring-gold/40' : ''
                    }`}
                  >
                    {coverEl}
                    {metaEl}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {showPhotos && (
        <section className="section-padding bg-ivory pt-12">
          <div className="container-academic">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-navy">
                <ImageIcon className="h-5 w-5 text-gold-700" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-bold">{galleryMenu.photos.title}</h2>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter photos by category"
              >
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={selectedCategory === cat}
                    className={`rounded-full px-4 py-1.5 font-heading text-xs font-semibold transition ${
                      selectedCategory === cat
                        ? 'bg-navy text-white'
                        : 'border border-navy/15 bg-white text-charcoal hover:border-gold'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <GalleryGrid photos={filteredPhotos} onPhotoClick={setLightboxPhoto} />
          </div>
        </section>
      )}

      {showVideos && (
        <section className="section-padding bg-white">
          <div className="container-academic">
            <div className="mb-8 flex items-center gap-2 text-navy">
              <VideoIcon className="h-5 w-5 text-gold-700" aria-hidden="true" />
              <SectionHeading
                title={galleryMenu.videos.title}
                subtitle={galleryMenu.videos.subtitle}
                className="mb-0"
              />
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {videos.map((vid) => (
                <VideoPlayer key={vid.id} video={vid} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ImageLightbox
        photo={lightboxPhoto}
        photos={filteredPhotos}
        onClose={() => setLightboxPhoto(null)}
        onSelect={setLightboxPhoto}
      />
    </>
  );
};
