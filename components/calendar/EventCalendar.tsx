'use client';

import { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import trLocale from '@fullcalendar/core/locales/tr';
import { EventInput } from '@fullcalendar/core';
import { Event } from '@/lib/types';
import { CENTERS, TR_LABELS } from '@/lib/utils/constants';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, List } from 'lucide-react';

interface EventCalendarProps {
  events: Event[];
}

export function EventCalendar({ events }: EventCalendarProps) {
  const router = useRouter();
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

  const calendarEvents: EventInput[] = events.map((event) => {
    const center = CENTERS[event.center];
    return {
      id: event.id,
      title: event.title,
      start: `${event.date}T${event.startTime}`,
      end: `${event.date}T${event.endTime}`,
      backgroundColor: center.color,
      borderColor: center.color,
      extendedProps: {
        organizationName: event.organizationName,
        center: event.center,
        centerName: center.displayName,
      },
    };
  });

  const handleEventClick = (info: any) => {
    router.push(`/etkinlikler/${info.event.id}`);
  };

  const handleDateClick = (info: any) => {
    router.push(`/etkinlikler/yeni?date=${info.dateStr}`);
  };

  return (
    <div className="space-y-4">
      {/* View Toggle */}
      <div className="flex gap-2 justify-end">
        <Button
          variant={viewType === 'grid' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewType('grid')}
        >
          <CalendarIcon className="h-4 w-4 mr-2" />
          Takvim
        </Button>
        <Button
          variant={viewType === 'list' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewType('list')}
        >
          <List className="h-4 w-4 mr-2" />
          Liste
        </Button>
      </div>

      {/* FullCalendar */}
      <div className="bg-white rounded-lg border p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
          initialView={viewType === 'grid' ? 'dayGridMonth' : 'listWeek'}
          key={viewType}
          locale={trLocale}
          events={calendarEvents}
          eventClick={handleEventClick}
          dateClick={handleDateClick}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: viewType === 'grid' ? 'dayGridMonth,timeGridWeek,timeGridDay' : 'listWeek,listMonth',
          }}
          buttonText={{
            today: TR_LABELS.calendar.today,
            month: TR_LABELS.calendar.month,
            week: TR_LABELS.calendar.week,
            day: TR_LABELS.calendar.day,
            list: TR_LABELS.calendar.list,
          }}
          height="auto"
          slotMinTime="08:00:00"
          slotMaxTime="23:00:00"
          allDaySlot={false}
          nowIndicator={true}
          eventTimeFormat={{
            hour: '2-digit',
            minute: '2-digit',
            meridiem: false,
          }}
          eventContent={(eventInfo) => {
            return (
              <div className="p-1 overflow-hidden">
                <div className="font-medium text-xs truncate">
                  {eventInfo.event.title}
                </div>
                <div className="text-xs opacity-90 truncate">
                  {eventInfo.event.extendedProps.organizationName}
                </div>
                <div className="text-xs opacity-75">
                  {eventInfo.event.extendedProps.centerName}
                </div>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
