'use client';

import React, { useState } from 'react';
import { GalleryGrid } from '@/components/common/GalleryGrid';
import { ImageLightbox } from '@/components/common/ImageLightbox';
import type { WebsiteGalleryPhoto } from '@/types/websiteContent';

interface HomeGallerySectionClientProps {
  photos: WebsiteGalleryPhoto[];
}

export const HomeGallerySectionClient: React.FC<HomeGallerySectionClientProps> = ({ photos }) => {
  const [activePhoto, setActivePhoto] = useState<WebsiteGalleryPhoto | null>(null);

  return (
    <>
      <GalleryGrid photos={photos} onPhotoClick={setActivePhoto} />
      <ImageLightbox
        photo={activePhoto}
        photos={photos}
        onClose={() => setActivePhoto(null)}
        onSelect={setActivePhoto}
      />
    </>
  );
};
