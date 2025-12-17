'use client';

import { useState, useEffect, useMemo } from 'react';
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
import { Calendar as CalendarIcon, List, ChevronLeft, ChevronRight } from 'lucide-react';

interface EventCalendarProps {
  events: Event[];
}

const MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];

export function EventCalendar({ events }: EventCalendarProps) {
  const router = useRouter();
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth()); // 0-11
  const [selectedYear] = useState(2025);
  const [selectedWeek, setSelectedWeek] = useState(0);
  
  // Calculate total weeks in the year
  const totalWeeks = useMemo(() => {
    const start = new Date(selectedYear, 0, 1);
    const end = new Date(selectedYear, 11, 31);
    const diff = end.getTime() - start.getTime();
    return Math.ceil(diff / (7 * 24 * 60 * 60 * 1000));
  }, [selectedYear]);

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
        averageRating: event.averageRating,
      },
    };
  });

  const handleEventClick = (info: any) => {
    router.push(`/etkinlikler/${info.event.id}`);
  };

  const handleDateClick = (info: any) => {
    router.push(`/etkinlikler/yeni?date=${info.dateStr}`);
  };

  // Get the date for the selected month
  const getSelectedMonthDate = () => {
    return new Date(selectedYear, selectedMonth, 1);
  };

  // Get the date for the selected week (Monday-based week)
  const getSelectedWeekDate = () => {
    // Start from January 1st
    const yearStart = new Date(selectedYear, 0, 1);
    
    // Find the first Monday of the year (or Jan 1 if it's Monday)
    const firstDayOfWeek = yearStart.getDay();
    const daysUntilMonday = firstDayOfWeek === 0 ? 1 : (8 - firstDayOfWeek) % 7;
    
    const firstMonday = new Date(selectedYear, 0, 1 + daysUntilMonday);
    
    // Add selected weeks
    const targetDate = new Date(firstMonday);
    targetDate.setDate(firstMonday.getDate() + (selectedWeek * 7));
    
    return targetDate;
  };

  // Format week range (Monday-based)
  const getWeekRange = (weekNum: number) => {
    const yearStart = new Date(selectedYear, 0, 1);
    const firstDayOfWeek = yearStart.getDay();
    const daysUntilMonday = firstDayOfWeek === 0 ? 1 : (8 - firstDayOfWeek) % 7;
    
    const firstMonday = new Date(selectedYear, 0, 1 + daysUntilMonday);
    
    const weekStart = new Date(firstMonday);
    weekStart.setDate(firstMonday.getDate() + (weekNum * 7));
    
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    return `${weekStart.getDate()} ${MONTHS[weekStart.getMonth()]} - ${weekEnd.getDate()} ${MONTHS[weekEnd.getMonth()]}`;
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

      {/* Month/Week Selector */}
      {viewType === 'grid' ? (
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Ay Seçin</h3>
            <span className="text-sm text-muted-foreground">{selectedYear}</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {MONTHS.map((month, index) => (
              <Button
                key={index}
                variant={selectedMonth === index ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedMonth(index)}
                className="w-full"
              >
                {month}
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedWeek(Math.max(0, selectedWeek - 1))}
              disabled={selectedWeek === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex-1 text-center">
              <div className="font-semibold">Hafta {selectedWeek + 1}</div>
              <div className="text-sm text-muted-foreground">{getWeekRange(selectedWeek)}</div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedWeek(Math.min(totalWeeks - 1, selectedWeek + 1))}
              disabled={selectedWeek >= totalWeeks - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* FullCalendar */}
      <div className="bg-white rounded-lg border p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
          initialView={viewType === 'grid' ? 'dayGridMonth' : 'listWeek'}
          key={`${viewType}-${selectedMonth}-${selectedWeek}`}
          initialDate={viewType === 'grid' ? getSelectedMonthDate() : getSelectedWeekDate()}
          locale={trLocale}
          events={calendarEvents}
          eventClick={handleEventClick}
          dateClick={handleDateClick}
          headerToolbar={{
            left: '',
            center: 'title',
            right: '',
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
            const rating = eventInfo.event.extendedProps.averageRating;
            return (
              <div className="p-1 overflow-hidden">
                <div className="font-medium text-xs truncate">
                  {eventInfo.event.title}
                </div>
                <div className="text-xs opacity-90 truncate">
                  {eventInfo.event.extendedProps.organizationName}
                </div>
                <div className="text-xs opacity-75 truncate">
                  {eventInfo.event.extendedProps.centerName}
                </div>
                {rating && (
                  <div className="text-xs opacity-90">
                    ⭐ {rating.toFixed(1)}
                  </div>
                )}
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
