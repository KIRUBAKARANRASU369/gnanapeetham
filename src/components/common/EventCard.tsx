'use client';

import React from 'react';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import type { EventItem } from '@/types';
import type { ImageConfig, WebsiteEventItem } from '@/types/websiteContent';
import { formatDate } from '@/utils/formatters';
import { DynamicImage } from './DynamicImage';

type EventCardItem =
  | (Omit<EventItem, 'imageUrl'> & { imageUrl?: ImageConfig | string })
  | WebsiteEventItem
  | EventItem;

interface EventCardProps<T extends EventCardItem> {
  event: T;
  onSelect?: (event: T) => void;
}

export function EventCard<T extends EventCardItem>({
  event,
  onSelect,
}: EventCardProps<T>): React.ReactElement {
  const hasImage = Boolean(
    typeof event.imageUrl === 'string' ? event.imageUrl.trim() : event.imageUrl
  );

  return (
    <article className="card-academic-hover flex flex-col overflow-hidden">
      {hasImage && (
        <DynamicImage
          image={event.imageUrl}
          fallbackAlt={event.title}
          sizes="(max-width: 768px) 100vw, 420px"
          containerClassName="aspect-[4/3] w-full bg-navy/5"
          imgClassName="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        >
          <span className="badge-gold absolute left-4 top-4 z-10 shadow-sm">
            {event.category}
          </span>
        </DynamicImage>
      )}
      <div className="flex flex-1 flex-col p-6">
        {!hasImage && <span className="badge-gold mb-3 w-fit">{event.category}</span>}
        <h3 className="font-serif text-xl font-semibold leading-snug text-navy">
          {event.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-500">
          {event.summary}
        </p>
        <div className="mt-4 space-y-1.5 border-t border-navy/10 pt-4 text-xs text-charcoal-500">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
            <span>{event.venue}</span>
          </div>
        </div>
        {onSelect && (
          <button
            type="button"
            onClick={() => onSelect(event)}
            className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:text-gold-700"
          >
            Event Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}
