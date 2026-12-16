import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Megaphone } from 'lucide-react';
import { useActiveAnnouncements, useWebsiteContent } from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import type { AnnouncementItem } from '@/types';

const renderTickerContent = (item: AnnouncementItem) => (
  <span className="inline-flex items-center gap-2 whitespace-nowrap text-xs sm:text-sm">
    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
    <span className="font-heading font-semibold text-gold-200">{item.title}</span>
    {item.description && (
      <span className="text-ivory/85">— {item.description}</span>
    )}
    {item.link && (
      <span className="inline-flex items-center gap-0.5 font-heading text-[11px] font-semibold uppercase tracking-wider text-gold underline decoration-gold/50 underline-offset-2">
        Details
        <ArrowUpRight className="h-3 w-3" />
      </span>
    )}
  </span>
);

const TickerItem: React.FC<{ item: AnnouncementItem }> = ({ item }) => {
  if (!item.link) {
    return <span className="inline-flex items-center">{renderTickerContent(item)}</span>;
  }

  const isInternal = item.link.startsWith('/');
  if (isInternal) {
    return (
      <Link
        to={item.link}
        className="inline-flex items-center rounded px-1.5 py-0.5 transition-colors hover:bg-white/10"
      >
        {renderTickerContent(item)}
      </Link>
    );
  }

  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center rounded px-1.5 py-0.5 transition-colors hover:bg-white/10"
    >
      {renderTickerContent(item)}
    </a>
  );
};

export const AnnouncementTicker: React.FC = () => {
  const { data: activeAnnouncements = [], isLoading, isError } = useActiveAnnouncements();
  const websiteContent = useWebsiteContent();
  const { isSectionVisible } = usePageVisibility();

  const tickerConfig = websiteContent.menu.home.announcements;

  // Strictly render nothing while loading, on error, hidden by visibility, or when zero active announcements exist
  if (
    isLoading ||
    isError ||
    !isSectionVisible('home', 'announcements') ||
    activeAnnouncements.length === 0
  ) {
    return null;
  }

  const durationSeconds = Math.max(22, activeAnnouncements.length * 14);

  return (
    <section
      aria-label="Latest School Announcements"
      className="w-full border-b border-gold/30 bg-navy-800 text-ivory"
    >
      <div className="container-academic flex items-center gap-3 py-2">
        <div className="inline-flex shrink-0 items-center gap-1.5 rounded bg-gold px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-navy-900 shadow-sm">
          <Megaphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{tickerConfig.badgeLabel}</span>
          <span className="sm:hidden">{tickerConfig.mobileBadgeLabel}</span>
        </div>

        <div className="group relative flex-1 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-navy-800 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-navy-800 to-transparent"
            aria-hidden="true"
          />

          <div
            className="animate-srkm-ticker flex w-max items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
            style={{ animationDuration: `${durationSeconds}s` }}
          >
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className="flex min-w-full shrink-0 items-center gap-10 pr-10"
              >
                {activeAnnouncements.map((item) => (
                  <TickerItem key={`${copyIdx}-${item.id}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
