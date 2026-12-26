'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { EventCard } from '@/components/common/EventCard';
import type { WebsiteEventItem } from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';

interface HomeEventsSectionClientProps {
  events: WebsiteEventItem[];
}

export const HomeEventsSectionClient: React.FC<HomeEventsSectionClientProps> = ({ events }) => {
  const [selectedEvent, setSelectedEvent] = useState<WebsiteEventItem | null>(null);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEvent]);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {events.map((evt) => (
          <EventCard key={evt.id} event={evt} onSelect={setSelectedEvent} />
        ))}
      </div>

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
