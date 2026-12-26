'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { NewsCard } from '@/components/common/NewsCard';
import type { WebsiteNewsItem } from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';

interface HomeNewsSectionClientProps {
  items: WebsiteNewsItem[];
}

export const HomeNewsSectionClient: React.FC<HomeNewsSectionClientProps> = ({ items }) => {
  const [selectedNews, setSelectedNews] = useState<WebsiteNewsItem | null>(null);

  useEffect(() => {
    if (!selectedNews) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNews(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNews]);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <NewsCard key={item.id} item={item} onSelect={setSelectedNews} />
        ))}
      </div>

      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedNews.title}
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="card-academic max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="badge-navy">{selectedNews.category}</span>
                <p className="mt-2 text-xs text-charcoal-400">
                  Published {formatDate(selectedNews.publishedAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="rounded-full p-1.5 text-charcoal-400 hover:bg-ivory hover:text-navy"
                aria-label="Close notice"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold text-navy">
              {selectedNews.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-500">
              {selectedNews.content}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
