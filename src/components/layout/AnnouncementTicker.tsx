'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Megaphone } from 'lucide-react';
import type { AnnouncementItem } from '@/types';
import { isAnnouncementCurrentlyActive } from '@/utils/announcements';

interface AnnouncementTickerProps {
  items: AnnouncementItem[];
  badgeLabel: string;
  mobileBadgeLabel: string;
  isVisible: boolean;
}

const renderTickerContent = (item: AnnouncementItem) => (
  <span className="inline-flex items-center gap-2.5 whitespace-nowrap text-xs tracking-[0.01em] sm:text-[15px]">
    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-black" aria-hidden="true" />
    <span className="font-heading font-semibold text-black">{item.title}</span>
    {item.description && (
      <span className="text-black">— {item.description}</span>
    )}
    {item.link && (
      <span className="inline-flex items-center gap-0.5 font-heading text-xs font-semibold uppercase tracking-wider text-black underline decoration-black/60 underline-offset-2">
        Details
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
        href={item.link}
        className="inline-flex items-center rounded px-1.5 py-0.5 transition-colors hover:bg-black/5"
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
      className="inline-flex items-center rounded px-1.5 py-0.5 transition-colors hover:bg-black/5"
    >
      {renderTickerContent(item)}
    </a>
  );
};

export const AnnouncementTicker: React.FC<AnnouncementTickerProps> = ({
  items,
  badgeLabel,
  mobileBadgeLabel,
  isVisible,
}) => {
  const [activeAnnouncements, setActiveAnnouncements] = useState<AnnouncementItem[]>(items);

  useEffect(() => {
    const filterNow = () => {
      const now = new Date();
      setActiveAnnouncements(items.filter((item) => isAnnouncementCurrentlyActive(item, now)));
    };
    filterNow();
    const timer = window.setInterval(filterNow, 60_000);
    return () => window.clearInterval(timer);
  }, [items]);

  if (!isVisible || activeAnnouncements.length === 0) {
    return null;
  }

  const durationSeconds = Math.max(22, activeAnnouncements.length * 14);

  return (
    <section
      data-announcement-ticker
      aria-label="Latest School Announcements"
      className="w-full border-b border-black/10 bg-[#faf1e3f2] text-black"
    >
      <div className="flex min-h-[42px] w-full items-center gap-3 py-2 pl-4 pr-0 sm:pl-6 lg:pl-8">
        <div className="inline-flex shrink-0 items-center gap-1.5 rounded bg-[#ffc455] px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-black shadow-sm">
          <Megaphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{badgeLabel}</span>
          <span className="sm:hidden">{mobileBadgeLabel}</span>
        </div>

        <div className="group relative flex-1 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#faf1e3f2] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-3 bg-gradient-to-l from-[#faf1e3f2] to-transparent"
            aria-hidden="true"
          />

          <div
            className="animate-srkm-ticker flex w-max items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
            style={{
              animationDuration: `${durationSeconds}s`,
            }}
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
