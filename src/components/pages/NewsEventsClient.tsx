'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, FileText, X } from 'lucide-react';
import { NewsCard } from '@/components/common/NewsCard';
import { EventCard } from '@/components/common/EventCard';
import { CustomDropdown, type DropdownOption } from '@/components/common/CustomDropdown';
import { SearchBar } from '@/components/common/SearchBar';
import { Pagination } from '@/components/common/Pagination';
import type {
  NewsEventsMenuConfig,
  VisibleCircularItem,
  WebsiteEventItem,
  WebsiteNewsItem,
} from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';

interface NewsEventsClientProps {
  menu: NewsEventsMenuConfig;
  newsItems: WebsiteNewsItem[];
  eventItems: WebsiteEventItem[];
  circularItems: VisibleCircularItem[];
}

const PAGE_SIZE = 6;

export const NewsEventsClient: React.FC<NewsEventsClientProps> = ({
  menu,
  newsItems,
  eventItems,
  circularItems,
}) => {
  const showNewsTab = menu.announcements.isVisible !== false;
  const showEventsTab = menu.events.isVisible !== false;
  const showCircularsTab = menu.circulars.isVisible !== false;

  const availableTabs = useMemo(
    () => [
      ...(showNewsTab ? [{ id: 'news' as const, label: menu.announcements.tabLabel }] : []),
      ...(showEventsTab ? [{ id: 'events' as const, label: menu.events.tabLabel }] : []),
      ...(showCircularsTab ? [{ id: 'circulars' as const, label: menu.circulars.tabLabel }] : []),
    ],
    [
      showNewsTab,
      showEventsTab,
      showCircularsTab,
      menu.announcements.tabLabel,
      menu.events.tabLabel,
      menu.circulars.tabLabel,
    ]
  );

  const [activeTab, setActiveTab] = useState<'news' | 'events' | 'circulars'>(
    availableTabs[0]?.id ?? 'news'
  );
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);

  const [selectedNews, setSelectedNews] = useState<WebsiteNewsItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<WebsiteEventItem | null>(null);

  useEffect(() => {
    if (!selectedNews && !selectedEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNews(null);
        setSelectedEvent(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNews, selectedEvent]);

  const effectiveTab: 'news' | 'events' | 'circulars' = availableTabs.some(
    (t) => t.id === activeTab
  )
    ? activeTab
    : availableTabs[0]?.id ?? 'news';

  const switchTab = (tab: 'news' | 'events' | 'circulars') => {
    setActiveTab(tab);
    setCategory('All');
    setPage(1);
  };

  const filteredNews = useMemo(() => {
    const q = search.trim().toLowerCase();
    return newsItems.filter((n) => {
      const catMatch = category === 'All' || n.category === category;
      const searchMatch =
        !q || n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [newsItems, category, search]);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return eventItems.filter((e) => {
      const catMatch = category === 'All' || e.category === category;
      const searchMatch =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [eventItems, category, search]);

  const filteredCirculars = useMemo(() => {
    const q = search.trim().toLowerCase();
    return circularItems.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.referenceNo.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q)
    );
  }, [circularItems, search]);

  const pagedNews = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredNews.slice(start, start + PAGE_SIZE);
  }, [filteredNews, page]);

  const pagedEvents = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredEvents.slice(start, start + PAGE_SIZE);
  }, [filteredEvents, page]);

  const newsTotalPages = Math.max(1, Math.ceil(filteredNews.length / PAGE_SIZE));
  const eventsTotalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));

  const categoryOptions: DropdownOption<string>[] =
    effectiveTab === 'news'
      ? [
          { value: 'All', label: 'All Categories' },
          { value: 'Announcement', label: 'Announcement' },
          { value: 'Notice', label: 'Notice' },
          { value: 'Academic', label: 'Academic' },
          { value: 'Campus', label: 'Campus' },
        ]
      : [
          { value: 'All', label: 'All Categories' },
          { value: 'Cultural', label: 'Cultural' },
          { value: 'Academic', label: 'Academic' },
          { value: 'Sports', label: 'Sports' },
          { value: 'Spiritual', label: 'Spiritual' },
          { value: 'Community', label: 'Community' },
        ];

  if (availableTabs.length === 0) {
    return null;
  }

  return (
    <>
      <section className="section-padding bg-ivory">
        <div className="container-academic">
          <div className="mb-8 flex flex-col gap-4 rounded-xl border border-navy/10 bg-white p-4 shadow-card md:flex-row md:items-center md:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="News and events tabs"
            >
              {availableTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={effectiveTab === tab.id}
                  onClick={() => switchTab(tab.id)}
                  className={`rounded-md px-4 py-2 font-heading text-xs font-semibold uppercase tracking-wider transition ${
                    effectiveTab === tab.id
                      ? 'bg-navy text-white'
                      : 'bg-ivory text-charcoal-500 hover:text-navy'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {effectiveTab !== 'circulars' && (
                <CustomDropdown<string>
                  variant="filter"
                  size="md"
                  searchable
                  searchPlaceholder="Search category..."
                  options={categoryOptions}
                  value={category}
                  onChange={(val) => {
                    setCategory(val || 'All');
                    setPage(1);
                  }}
                  clearable
                  clearValue="All"
                  activeFilterValues={category !== 'All'}
                  ariaLabel="Filter by category"
                  className="w-full sm:w-auto"
                />
              )}

              <SearchBar
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setPage(1);
                }}
                placeholder="Search title or keyword..."
                className="w-full sm:w-64"
              />
            </div>
          </div>

          {effectiveTab === 'news' && showNewsTab && (
            <>
              {pagedNews.length === 0 ? (
                <div className="card-academic p-10 text-center text-sm text-charcoal-400">
                  No announcements matched your search criteria.
                </div>
              ) : (
                <>
                  <div className="grid gap-6 md:grid-cols-3">
                    {pagedNews.map((item) => (
                      <NewsCard key={item.id} item={item} onSelect={setSelectedNews} />
                    ))}
                  </div>
                  <div className="mt-8">
                    <Pagination
                      currentPage={page}
                      totalPages={newsTotalPages}
                      onPageChange={setPage}
                      totalItems={filteredNews.length}
                    />
                  </div>
                </>
              )}
            </>
          )}

          {effectiveTab === 'events' && showEventsTab && (
            <>
              {pagedEvents.length === 0 ? (
                <div className="card-academic p-10 text-center text-sm text-charcoal-400">
                  No events matched your search criteria.
                </div>
              ) : (
                <>
                  <div className="grid gap-6 md:grid-cols-3">
                    {pagedEvents.map((evt) => (
                      <EventCard key={evt.id} event={evt} onSelect={setSelectedEvent} />
                    ))}
                  </div>
                  <div className="mt-8">
                    <Pagination
                      currentPage={page}
                      totalPages={eventsTotalPages}
                      onPageChange={setPage}
                      totalItems={filteredEvents.length}
                    />
                  </div>
                </>
              )}
            </>
          )}

          {effectiveTab === 'circulars' && showCircularsTab && (
            <>
              {filteredCirculars.length === 0 ? (
                <div className="card-academic p-10 text-center text-sm text-charcoal-400">
                  No circulars matched your search criteria.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredCirculars.map((cir) => (
                    <div
                      key={cir.id}
                      className="card-academic flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="badge-navy">{cir.referenceNo}</span>
                          <span className="badge-gold">Audience: {cir.audience}</span>
                          <span className="inline-flex items-center gap-1 text-xs text-charcoal-400">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {formatDate(cir.publishedAt)}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                          {cir.title}
                        </h3>
                        <p className="mt-1 text-sm text-charcoal-500">{cir.summary}</p>
                      </div>
                      {cir.documentUrl ? (
                        <a
                          href={cir.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline-navy shrink-0"
                        >
                          <FileText className="h-4 w-4 text-gold-700" aria-hidden="true" />
                          View Circular
                        </a>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-2 rounded-md border border-navy/15 bg-ivory px-4 py-2 font-heading text-xs font-semibold text-navy">
                          <FileText className="h-4 w-4 text-gold-700" aria-hidden="true" />
                          Official Circular
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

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

      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedEvent.title}
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="card-academic max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="badge-gold">{selectedEvent.category}</span>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="rounded-full p-1.5 text-charcoal-400 hover:bg-ivory hover:text-navy"
                aria-label="Close event details"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold text-navy">
              {selectedEvent.title}
            </h2>
            <p className="mt-2 text-xs font-medium text-gold-700">
              {formatDate(selectedEvent.date)} • {selectedEvent.time} • {selectedEvent.venue}
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-500">
              {selectedEvent.description}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
