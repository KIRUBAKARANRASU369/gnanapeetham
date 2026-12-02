import React from 'react';
import type { SocialLinks } from '@/types';
import { cn } from '@/utils/cn';

interface SocialLinksBarProps {
  links?: SocialLinks;
  variant?: 'dark' | 'light' | 'compact';
  className?: string;
}

const DEFAULT_SOCIAL_LINKS: SocialLinks = {
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  x: 'https://x.com/',
  linkedin: 'https://www.linkedin.com/',
  youtube: 'https://www.youtube.com/',
};

interface PlatformMeta {
  key: keyof SocialLinks;
  label: string;
  icon: React.ReactNode;
}

const PLATFORMS: PlatformMeta[] = [
  {
    key: 'instagram',
    label: 'Instagram',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    key: 'facebook',
    label: 'Facebook',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    key: 'x',
    label: 'X (Twitter)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    key: 'youtube',
    label: 'YouTube',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 11 2 11s0 3.254.418 4.814a2.506 2.506 0 0 0 1.768 1.768C5.746 18 12 18 12 18s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 14.254 22 11 22 11s0-3.254-.418-4.814zM10 14.187V7.813L15.196 11 10 14.187z" />
      </svg>
    ),
  },
];

export const SocialLinksBar: React.FC<SocialLinksBarProps> = ({
  links,
  variant = 'dark',
  className,
}) => {
  const resolvedLinks = links ?? DEFAULT_SOCIAL_LINKS;
  const visiblePlatforms = PLATFORMS.filter((p) => Boolean(resolvedLinks[p.key]?.trim()));

  if (visiblePlatforms.length === 0) {
    return null;
  }

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {visiblePlatforms.map((platform) => {
        const href = resolvedLinks[platform.key]!.trim();
        return (
          <a
            key={platform.key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow us on ${platform.label}`}
            title={platform.label}
            className={cn(
              'inline-flex items-center justify-center rounded-full transition-all duration-200',
              variant === 'compact' &&
                'h-6 w-6 text-ivory/75 hover:bg-white/10 hover:text-gold',
              variant === 'dark' &&
                'h-9 w-9 border border-white/15 bg-white/5 text-ivory/85 hover:border-gold hover:bg-gold hover:text-navy-900',
              variant === 'light' &&
                'h-9 w-9 border border-navy/15 bg-ivory text-navy hover:border-gold hover:bg-gold hover:text-navy-900'
            )}
          >
            {platform.icon}
          </a>
        );
      })}
    </div>
  );
};
