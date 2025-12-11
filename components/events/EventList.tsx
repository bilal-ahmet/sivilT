'use client';

import { Event } from '@/lib/types';
import { EventCard } from './EventCard';
import { TR_LABELS } from '@/lib/utils/constants';

interface EventListProps {
  events: Event[];
  emptyMessage?: string;
}

export function EventList({ events, emptyMessage }: EventListProps) {
  if (events.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          {emptyMessage || TR_LABELS.calendar.noEvents}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
