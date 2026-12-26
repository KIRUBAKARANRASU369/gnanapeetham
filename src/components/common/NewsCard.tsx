'use client';

import React from 'react';
import { Calendar, ArrowRight, Pin } from 'lucide-react';
import type { NewsItem } from '@/types';
import type { ImageConfig, WebsiteNewsItem } from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';

export type NewsCardItem =
  | (Omit<NewsItem, 'imageUrl'> & { imageUrl?: ImageConfig | string })
  | WebsiteNewsItem
  | NewsItem;

interface NewsCardProps<T extends NewsCardItem> {
  item: T;
  onSelect?: (item: T) => void;
}

export function NewsCard<T extends NewsCardItem>({
  item,
  onSelect,
}: NewsCardProps<T>): React.ReactElement {
  return (
    <article className="card-academic-hover flex flex-col justify-between p-6">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="badge-navy">{item.category}</span>
          <div className="flex items-center gap-2 text-xs text-charcoal-400">
            {item.isPinned && (
              <span className="inline-flex items-center gap-1 font-semibold text-gold-700">
                <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                Pinned
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {formatDate(item.publishedAt)}
            </span>
          </div>
        </div>
        <h3 className="font-serif text-xl font-semibold leading-snug text-navy">
          {item.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">{item.summary}</p>
      </div>
      {onSelect && (
        <div className="mt-5 border-t border-navy/10 pt-4">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:text-gold-700"
          >
            Read Full Notice
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </article>
  );
}
