import React from 'react';
import { cn } from '@/utils/cn';
import type { ImageTagPosition } from '@/types/websiteContent';

interface ImageOverlayTagProps {
  text: string;
  position?: ImageTagPosition;
  className?: string;
}

export const ImageOverlayTag: React.FC<ImageOverlayTagProps> = ({
  text,
  position = 'center',
  className,
}) => {
  const trimmed = text.trim();
  if (!trimmed) return null;

  const positionStyle: React.CSSProperties =
    position === 'top'
      ? { top: '12%', left: '50%', transform: 'translate(-50%, 0)' }
      : position === 'bottom'
        ? { bottom: '12%', left: '50%', transform: 'translate(-50%, 0)' }
        : { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };

  return (
    <span
      style={positionStyle}
      className={cn(
        'pointer-events-none absolute z-20 max-w-[85%] rounded-md border border-gold/50 bg-navy-900/80 px-3.5 py-1.5 text-center font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg backdrop-blur-[2px]',
        className
      )}
    >
      {trimmed}
    </span>
  );
};
