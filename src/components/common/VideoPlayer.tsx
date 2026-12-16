import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import type { GalleryVideo } from '@/types';
import type { WebsiteGalleryVideo } from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';
import {
  getImageSrc,
  isValidNavigableUrl,
  normalizeImageConfig,
  resolveMediaUrl,
} from '@/utils/media';
import { DynamicImage } from './DynamicImage';

type VideoEntry = WebsiteGalleryVideo | GalleryVideo;

interface VideoPlayerProps {
  video: VideoEntry;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ video }) => {
  const [isPlayingModal, setIsPlayingModal] = useState(false);
  const thumbCfg = normalizeImageConfig(video.thumbnailUrl, video.title);
  const thumbHandlesClick = Boolean(
    thumbCfg?.isClickable && isValidNavigableUrl(thumbCfg.link)
  );
  const posterSrc = resolveMediaUrl(getImageSrc(video.thumbnailUrl));

  const thumbnailContent = (
    <DynamicImage
      image={video.thumbnailUrl}
      fallbackAlt={video.title}
      containerClassName="h-52 w-full bg-navy-900"
      imgClassName="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
      placeholderClassName="bg-navy-900 text-gold/70"
      loading="lazy"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-900/35">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-navy/90 text-gold shadow-lg transition-transform duration-300 group-hover:scale-110">
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </span>
      </div>
      <span className="pointer-events-none absolute bottom-3 right-3 rounded bg-navy-900/85 px-2 py-0.5 font-heading text-xs font-semibold text-white">
        {video.duration}
      </span>
    </DynamicImage>
  );

  return (
    <>
      <article className="card-academic-hover overflow-hidden">
        {thumbHandlesClick ? (
          <div className="group relative block h-52 w-full overflow-hidden bg-navy-900 text-left">
            {thumbnailContent}
            <button
              type="button"
              onClick={() => setIsPlayingModal(true)}
              aria-label={`Play ${video.title}`}
              className="absolute right-3 top-3 z-20 rounded-full border border-gold bg-navy/90 px-2.5 py-1 font-heading text-[11px] font-semibold text-gold shadow hover:bg-navy"
            >
              Play
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsPlayingModal(true)}
            className="group relative block h-52 w-full overflow-hidden bg-navy-900 text-left"
          >
            {thumbnailContent}
          </button>
        )}
        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="badge-navy">{video.category}</span>
            <span className="text-xs text-charcoal-400">{formatDate(video.publishedAt)}</span>
          </div>
          <h3 className="mt-2.5 font-serif text-lg font-semibold text-navy">{video.title}</h3>
          <p className="mt-1.5 text-sm text-charcoal-500">{video.description}</p>
        </div>
      </article>

      {isPlayingModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          onClick={() => setIsPlayingModal(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-navy/10 px-5 py-3.5">
              <h3 className="font-serif text-lg font-semibold text-navy">{video.title}</h3>
              <button
                type="button"
                onClick={() => setIsPlayingModal(false)}
                aria-label="Close video player"
                className="rounded-full p-1.5 text-charcoal-500 hover:bg-navy/5 hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                src={resolveMediaUrl(video.videoUrl)}
                poster={posterSrc}
                controls
                autoPlay
                className="h-full w-full"
              >
                Your browser does not support video playback.
              </video>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
