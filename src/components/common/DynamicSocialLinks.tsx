import React from 'react';
import type { SocialLinks } from '@/types';
import type {
  SocialLinkConfig,
  SocialLinksConfig,
  SocialPlatformKey,
} from '@/types/websiteContent';
import { cn } from '@/utils/cn';
import { isValidNavigableUrl } from '@/utils/media';

interface DynamicSocialLinksProps {
  links?: SocialLinksConfig | SocialLinks;
  variant?: 'dark' | 'light' | 'compact';
  className?: string;
}

interface PlatformMeta {
  key: SocialPlatformKey;
  defaultLabel: string;
  icon: React.ReactNode;
}

const PLATFORMS: PlatformMeta[] = [
  {
    key: 'facebook',
    defaultLabel: 'Facebook',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    key: 'instagram',
    defaultLabel: 'Instagram',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    key: 'youtube',
    defaultLabel: 'YouTube',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 11 2 11s0 3.254.418 4.814a2.506 2.506 0 0 0 1.768 1.768C5.746 18 12 18 12 18s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 14.254 22 11 22 11s0-3.254-.418-4.814zM10 14.187V7.813L15.196 11 10 14.187z" />
      </svg>
    ),
  },
  {
    key: 'linkedin',
    defaultLabel: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    key: 'whatsapp',
    defaultLabel: 'WhatsApp',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12.04 2a9.93 9.93 0 0 0-8.48 15.14L2 22l5-1.31A9.93 9.93 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.41 1.31-1.95 1.39-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.83 2.04.9 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.08.13.08.73-.17 1.41z" />
      </svg>
    ),
  },
  {
    key: 'x',
    defaultLabel: 'X/Twitter',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

function resolveEntry(
  raw: SocialLinksConfig | SocialLinks | undefined,
  key: SocialPlatformKey,
  defaultLabel: string
): SocialLinkConfig | null {
  if (!raw) return null;
  const value = (raw as Record<string, unknown>)[key];
  if (!value) return null;

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return null;
    return {
      isVisible: true,
      isClickable: true,
      url: trimmed,
      label: defaultLabel,
    };
  }

  const obj = value as Partial<SocialLinkConfig>;
  return {
    isVisible: obj.isVisible !== false,
    isClickable: obj.isClickable !== false,
    url: (obj.url ?? '').trim(),
    label: obj.label || defaultLabel,
  };
}

export const DynamicSocialLinks: React.FC<DynamicSocialLinksProps> = ({
  links,
  variant = 'dark',
  className,
}) => {
  const visibleItems = PLATFORMS.map((platform) => ({
    platform,
    entry: resolveEntry(links, platform.key, platform.defaultLabel),
  })).filter(
    (item): item is { platform: PlatformMeta; entry: SocialLinkConfig } =>
      Boolean(item.entry && item.entry.isVisible !== false)
  );

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {visibleItems.map(({ platform, entry }) => {
        const canClick = Boolean(entry.isClickable && isValidNavigableUrl(entry.url));

        const baseClasses = cn(
          'inline-flex items-center justify-center rounded-full transition-all duration-200',
          variant === 'compact' && 'h-6 w-6 text-black/80',
          variant === 'compact' && canClick && 'hover:bg-black/10 hover:text-black',
          variant === 'dark' && 'h-9 w-9 border border-white/15 bg-white/5 text-ivory/85',
          variant === 'dark' && canClick && 'hover:border-gold hover:bg-gold hover:text-navy-900',
          variant === 'light' && 'h-9 w-9 border border-navy/15 bg-ivory text-navy',
          variant === 'light' && canClick && 'hover:border-gold hover:bg-gold hover:text-navy-900',
          !canClick && 'cursor-default'
        );

        if (canClick) {
          return (
            <a
              key={platform.key}
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow us on ${entry.label}`}
              title={entry.label}
              className={baseClasses}
            >
              {platform.icon}
            </a>
          );
        }

        return (
          <span
            key={platform.key}
            role="img"
            aria-label={`${entry.label} (link not yet configured)`}
            title={entry.label}
            className={baseClasses}
          >
            {platform.icon}
          </span>
        );
      })}
    </div>
  );
};
