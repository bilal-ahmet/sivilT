'use client';

import { useEffect, useState } from 'react';
import { useEventStore } from '@/lib/stores/eventStore';
import { EventCalendar } from '@/components/calendar/EventCalendar';
import { EventFilter } from '@/components/shared/EventFilter';

export default function CalendarPage() {
  const { events, loadEvents, filters, setFilters, clearFilters, getFilteredEvents } = useEventStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    loadEvents();
    setMounted(true);
  }, [loadEvents]);

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  const filteredEvents = getFilteredEvents();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Etkinlik Takvimi</h1>
        <p className="text-muted-foreground">
          Tüm sivil toplum merkezi etkinliklerini takvimlendirin
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <EventFilter
            filters={filters}
            onFilterChange={setFilters}
            onClear={clearFilters}
          />
        </div>

        {/* Calendar */}
        <div className="lg:col-span-3">
          <EventCalendar events={filteredEvents} />
        </div>
      </div>
    </div>
  );
}
