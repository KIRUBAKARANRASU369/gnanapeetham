import React, { useState } from 'react';
import { Calendar, FileText, X } from 'lucide-react';
import { NewsCard } from '@/components/common/NewsCard';
import { EventCard } from '@/components/common/EventCard';
import { CustomDropdown, type DropdownOption } from '@/components/common/CustomDropdown';
import { SearchBar } from '@/components/common/SearchBar';
import { Pagination } from '@/components/common/Pagination';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import {
  useCirculars,
  useEvents,
  useNews,
  usePageSeo,
  useWebsiteContent,
} from '@/hooks/usePublicContent';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import type { EventItem, NewsItem } from '@/types';
import type { WebsiteEventItem } from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';

type DisplayEventItem = Omit<EventItem, 'imageUrl'> & {
  imageUrl?: WebsiteEventItem['imageUrl'] | string;
};

export const NewsEventsPage: React.FC = () => {
  usePageSeo('news-events');
  const websiteContent = useWebsiteContent();
  const { isPageVisible, isSectionVisible } = usePageVisibility();
  const [activeTab, setActiveTab] = useState<'news' | 'events' | 'circulars'>('news');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);

  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<DisplayEventItem | null>(null);

  const newsEventsMenu = websiteContent.menu['news-events'];
  const eventImageMap = React.useMemo(
    () => new Map(newsEventsMenu.events.items.map((item) => [item.id, item.imageUrl])),
    [newsEventsMenu.events.items]
  );
  const banner = newsEventsMenu.banner;

  const newsPageEnabled = isPageVisible('news');
  const eventsPageEnabled = isPageVisible('events');

  const showNewsTab = newsPageEnabled && isSectionVisible('news', 'newsArchive');
  const showEventsTab = eventsPageEnabled && isSectionVisible('events', 'eventsList');
  const showCircularsTab = newsPageEnabled && isSectionVisible('news', 'circulars');
  const showBanner =
    (newsPageEnabled && isSectionVisible('news', 'banner')) ||
    (eventsPageEnabled && isSectionVisible('events', 'banner'));

  const availableTabs = [
    ...(showNewsTab ? [{ id: 'news' as const, label: newsEventsMenu.announcements.tabLabel }] : []),
    ...(showEventsTab ? [{ id: 'events' as const, label: newsEventsMenu.events.tabLabel }] : []),
    ...(showCircularsTab
      ? [{ id: 'circulars' as const, label: newsEventsMenu.circulars.tabLabel }]
      : []),
  ];

  const effectiveTab: 'news' | 'events' | 'circulars' =
    availableTabs.some((t) => t.id === activeTab)
      ? activeTab
      : availableTabs[0]?.id ?? 'news';

  const { data: newsRes, isLoading: newsLoading } = useNews({
    search,
    category: effectiveTab === 'news' ? category : 'All',
    page,
    pageSize: 6,
  });

  const { data: eventsRes, isLoading: eventsLoading } = useEvents({
    search,
    category: effectiveTab === 'events' ? category : 'All',
    page,
    pageSize: 6,
  });

  const { data: circulars = [], isLoading: circularsLoading } = useCirculars({
    search,
  });

  const switchTab = (tab: 'news' | 'events' | 'circulars') => {
    setActiveTab(tab);
    setCategory('All');
    setPage(1);
  };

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

  return (
    <div>
      {showBanner && (
        <section className="bg-navy py-16 text-white">
          <div className="container-academic">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {banner.eyebrow}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
              {banner.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-ivory/85">
              {banner.subtitle}
            </p>
          </div>
        </section>
      )}

      {availableTabs.length > 0 && (
        <section className="section-padding bg-ivory">
          <div className="container-academic">
            {/* Tabs & Search */}
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-navy/10 bg-white p-4 shadow-card md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {availableTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => switchTab(tab.id)}
                    className={`rounded-md px-4 py-2 font-heading text-xs font-semibold uppercase tracking-wider transition ${
                      effectiveTab === tab.id
                        ? 'bg-navy text-white'
                        : 'bg-ivory text-navy hover:bg-gold-50'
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

            {/* News Tab */}
            {effectiveTab === 'news' && showNewsTab && (
              <>
                {newsLoading ? (
                  <LoadingSpinner label="Loading announcements..." />
                ) : (newsRes?.items.length ?? 0) === 0 ? (
                  <div className="card-academic p-10 text-center text-sm text-charcoal-400">
                    No announcements matched your search criteria.
                  </div>
                ) : (
                  <>
                    <div className="grid gap-6 md:grid-cols-3">
                      {newsRes?.items.map((item) => (
                        <NewsCard key={item.id} item={item} onSelect={setSelectedNews} />
                      ))}
                    </div>
                    <div className="mt-8">
                      <Pagination
                        currentPage={newsRes?.page ?? 1}
                        totalPages={newsRes?.totalPages ?? 1}
                        onPageChange={setPage}
                        totalItems={newsRes?.total}
                      />
                    </div>
                  </>
                )}
              </>
            )}

            {/* Events Tab */}
            {effectiveTab === 'events' && showEventsTab && (
              <>
                {eventsLoading ? (
                  <LoadingSpinner label="Loading events..." />
                ) : (eventsRes?.items.length ?? 0) === 0 ? (
                  <div className="card-academic p-10 text-center text-sm text-charcoal-400">
                    No events matched your search criteria.
                  </div>
                ) : (
                  <>
                    <div className="grid gap-6 md:grid-cols-3">
                      {eventsRes?.items.map((evt) => {
                        const richEvent: DisplayEventItem = {
                          ...evt,
                          imageUrl: eventImageMap.get(evt.id) ?? evt.imageUrl,
                        };
                        return (
                          <EventCard
                            key={evt.id}
                            event={richEvent}
                            onSelect={setSelectedEvent}
                          />
                        );
                      })}
                    </div>
                    <div className="mt-8">
                      <Pagination
                        currentPage={eventsRes?.page ?? 1}
                        totalPages={eventsRes?.totalPages ?? 1}
                        onPageChange={setPage}
                        totalItems={eventsRes?.total}
                      />
                    </div>
                  </>
                )}
              </>
            )}

            {/* Circulars Tab */}
            {effectiveTab === 'circulars' && showCircularsTab && (
              <>
                {circularsLoading ? (
                  <LoadingSpinner label="Loading circulars..." />
                ) : circulars.length === 0 ? (
                  <div className="card-academic p-10 text-center text-sm text-charcoal-400">
                    No circulars matched your search criteria.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {circulars.map((cir) => (
                      <div
                        key={cir.id}
                        className="card-academic flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="badge-navy">{cir.referenceNo}</span>
                            <span className="badge-gold">Audience: {cir.audience}</span>
                            <span className="inline-flex items-center gap-1 text-xs text-charcoal-400">
                              <Calendar className="h-3.5 w-3.5" />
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
                            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-navy/20 bg-white px-4 py-2 font-heading text-xs font-semibold text-navy transition hover:border-gold hover:bg-gold-50"
                          >
                            <FileText className="h-4 w-4 text-gold-700" />
                            View Circular
                          </a>
                        ) : (
                          <span className="inline-flex shrink-0 items-center gap-2 rounded-md border border-navy/20 px-4 py-2 font-heading text-xs font-semibold text-navy">
                            <FileText className="h-4 w-4 text-gold-700" />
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
      )}

      {/* News Detail Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/75 p-4 backdrop-blur-sm"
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
                className="rounded-full p-1.5 text-charcoal-500 hover:bg-navy/5"
                aria-label="Close notice"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-navy">
              {selectedNews.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-500 sm:text-base">
              {selectedNews.content}
            </p>
          </div>
        </div>
      )}

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/75 p-4 backdrop-blur-sm"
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
                className="rounded-full p-1.5 text-charcoal-500 hover:bg-navy/5"
                aria-label="Close event details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-navy">
              {selectedEvent.title}
            </h2>
            <p className="mt-2 text-xs font-medium text-gold-700">
              {formatDate(selectedEvent.date)} • {selectedEvent.time} • {selectedEvent.venue}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-500 sm:text-base">
              {selectedEvent.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
