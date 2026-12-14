import React from 'react';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import type { EventItem } from '@/types';
import { formatDate } from '@/utils/formatters';

interface EventCardProps {
  event: EventItem;
  onSelect?: (event: EventItem) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onSelect }) => {
  return (
    <article className="card-academic-hover flex flex-col overflow-hidden">
      {event.imageUrl && (
        <div className="relative h-48 overflow-hidden bg-navy/5">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
          <span className="badge-gold absolute left-4 top-4 shadow-sm">{event.category}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {!event.imageUrl && <span className="badge-gold mb-3 w-fit">{event.category}</span>}
        <h3 className="font-serif text-xl font-semibold leading-snug text-navy">
          {event.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-500">
          {event.summary}
        </p>
        <div className="mt-4 space-y-1.5 border-t border-navy/10 pt-4 text-xs text-charcoal-500">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-gold-700" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold-700" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold-700" />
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
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </article>
  );
};
