'use client';

import { useEffect, useState } from 'react';
import { useEventStore } from '@/lib/stores/eventStore';
import { EventList } from '@/components/events/EventList';
import { EventFilter } from '@/components/shared/EventFilter';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function EventsPage() {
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

  const filteredEvents = getFilteredEvents().sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.startTime.localeCompare(b.startTime);
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Tüm Etkinlikler</h1>
          <p className="text-muted-foreground">
            {filteredEvents.length} etkinlik bulundu
          </p>
        </div>
        <Button asChild>
          <Link href="/etkinlikler/yeni">
            <Plus className="mr-2 h-4 w-4" />
            Yeni Etkinlik
          </Link>
        </Button>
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

        {/* Events List */}
        <div className="lg:col-span-3">
          <EventList events={filteredEvents} />
        </div>
      </div>
    </div>
  );
}
