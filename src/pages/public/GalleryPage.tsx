import React, { useMemo, useState } from 'react';
import { FolderOpen, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { GalleryGrid } from '@/components/common/GalleryGrid';
import { ImageLightbox } from '@/components/common/ImageLightbox';
import { VideoPlayer } from '@/components/common/VideoPlayer';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useGallery } from '@/hooks/usePublicContent';
import type { GalleryPhoto } from '@/types';
import { formatDate } from '@/utils/formatters';

export const GalleryPage: React.FC = () => {
  const { data: gallery, isLoading } = useGallery();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('ALL');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    gallery?.photos.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [gallery]);

  const filteredPhotos = useMemo(() => {
    if (!gallery) return [];
    return gallery.photos.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const albMatch = selectedAlbumId === 'ALL' || p.albumId === selectedAlbumId;
      return catMatch && albMatch;
    });
  }, [gallery, selectedCategory, selectedAlbumId]);

  if (isLoading || !gallery) {
    return <LoadingSpinner fullPage label="Loading photo and video gallery..." />;
  }

  return (
    <div>
      <section className="bg-navy py-16 text-white">
        <div className="container-academic">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Campus Archives
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Photo & Video Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85">
            Explore campus architecture, academic laboratories, cultural celebrations, and student
            life.
          </p>
        </div>
      </section>

      {/* Event-based Albums */}
      <section className="section-padding bg-white pb-12">
        <div className="container-academic">
          <div className="mb-6 flex items-center gap-2 text-navy">
            <FolderOpen className="h-5 w-5 text-gold-700" />
            <h2 className="font-serif text-2xl font-semibold">Event & Campus Albums</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <button
              type="button"
              onClick={() => setSelectedAlbumId('ALL')}
              className={`card-academic p-5 text-left transition ${
                selectedAlbumId === 'ALL' ? 'border-gold ring-2 ring-gold/40' : ''
              }`}
            >
              <span className="badge-navy">All Collections</span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                All Campus Photographs
              </h3>
              <p className="mt-1 text-sm text-charcoal-500">
                View photographs across every published campus album.
              </p>
            </button>

            {gallery.albums.map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => setSelectedAlbumId(album.id)}
                className={`card-academic flex items-center gap-4 p-4 text-left transition ${
                  selectedAlbumId === album.id ? 'border-gold ring-2 ring-gold/40' : ''
                }`}
              >
                <img
                  src={album.coverUrl}
                  alt={album.title}
                  className="h-20 w-24 shrink-0 rounded-lg object-cover"
                />
                <div>
                  <span className="font-heading text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                    {album.category} • {formatDate(album.date)}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-navy">{album.title}</h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-charcoal-500">
                    {album.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery with Category Filters */}
      <section className="section-padding bg-ivory pt-12">
        <div className="container-academic">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-navy">
              <ImageIcon className="h-5 w-5 text-gold-700" />
              <h2 className="font-serif text-2xl font-semibold">Photographs</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 font-heading text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-navy text-white'
                      : 'border border-navy/20 bg-white text-navy hover:border-gold'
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

      {/* Video Gallery */}
      <section className="section-padding bg-white">
        <div className="container-academic">
          <div className="mb-8 flex items-center gap-2 text-navy">
            <VideoIcon className="h-5 w-5 text-gold-700" />
            <SectionHeading
              title="Video Gallery"
              subtitle="School documentaries, campus tours, and event highlights."
              className="mb-0"
            />
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {gallery.videos.map((vid) => (
              <VideoPlayer key={vid.id} video={vid} />
            ))}
          </div>
        </div>
      </section>

      <ImageLightbox
        photo={lightboxPhoto}
        photos={filteredPhotos}
        onClose={() => setLightboxPhoto(null)}
        onSelect={setLightboxPhoto}
      />
    </div>
  );
};
