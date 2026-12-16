import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  iconClassName?: string;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  label = 'Image placeholder',
  className,
  iconClassName,
}) => {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        'flex h-full w-full items-center justify-center bg-navy/5 text-navy/35',
        className
      )}
    >
      <ImageIcon className={cn('h-10 w-10', iconClassName)} aria-hidden="true" />
    </div>
  );
};
