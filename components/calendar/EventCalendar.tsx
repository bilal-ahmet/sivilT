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
  const [selectedMonthForList, setSelectedMonthForList] = useState(new Date().getMonth()); // 0-11
  const [weekIndexInMonth, setWeekIndexInMonth] = useState(0); // Week index within the selected month
  
  // Get ISO week number for a date
  const getISOWeek = (date: Date): number => {
    const tempDate = new Date(date.getTime());
    tempDate.setHours(0, 0, 0, 0);
    // Thursday in current week decides the year
    tempDate.setDate(tempDate.getDate() + 3 - (tempDate.getDay() + 6) % 7);
    // January 4 is always in week 1
    const week1 = new Date(tempDate.getFullYear(), 0, 4);
    // Adjust to Thursday in week 1 and count number of weeks from date to week1
    return 1 + Math.round(((tempDate.getTime() - week1.getTime()) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
  };

  // Get all weeks in a specific month
  const getWeeksInMonth = (year: number, month: number) => {
    const weeks: Array<{ start: Date; end: Date; weekNumber: number }> = [];
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // Find the Monday of the week containing the first day
    let currentMonday = new Date(firstDay);
    const dayOfWeek = currentMonday.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    currentMonday.setDate(currentMonday.getDate() + diff);
    
    // Iterate through all weeks that overlap with this month
    while (currentMonday <= lastDay) {
      const weekEnd = new Date(currentMonday);
      weekEnd.setDate(currentMonday.getDate() + 6);
      
      // Only include weeks that have at least one day in the selected month
      if (weekEnd >= firstDay && currentMonday <= lastDay) {
        weeks.push({
          start: new Date(currentMonday),
          end: weekEnd,
          weekNumber: getISOWeek(currentMonday)
        });
      }
      
      currentMonday.setDate(currentMonday.getDate() + 7);
    }
    
    return weeks;
  };

  // Get weeks for the selected month in list view
  const weeksInSelectedMonth = useMemo(() => {
    return getWeeksInMonth(selectedYear, selectedMonthForList);
  }, [selectedYear, selectedMonthForList]);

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

  // Get the date for the selected week in list view
  const getSelectedWeekDate = () => {
    if (weeksInSelectedMonth.length === 0) {
      return new Date(selectedYear, selectedMonthForList, 1);
    }
    const weekIndex = Math.min(weekIndexInMonth, weeksInSelectedMonth.length - 1);
    return weeksInSelectedMonth[weekIndex].start;
  };

  // Format week range
  const formatWeekRange = (start: Date, end: Date) => {
    const startDay = start.getDate();
    const startMonth = MONTHS[start.getMonth()];
    const endDay = end.getDate();
    const endMonth = MONTHS[end.getMonth()];
    const endYear = end.getFullYear();
    
    if (start.getMonth() === end.getMonth()) {
      return `${startDay} - ${endDay} ${endMonth} ${endYear}`;
    } else {
      return `${startDay} ${startMonth} - ${endDay} ${endMonth} ${endYear}`;
    }
  };

  // Handle month change in list view
  const handleListMonthChange = (month: number) => {
    setSelectedMonthForList(month);
    setWeekIndexInMonth(0); // Reset to first week of the month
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
        <div className="space-y-4">
          {/* Month Selector for List View */}
          <div className="bg-white rounded-lg border p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Ay Seçin</h3>
              <span className="text-sm text-muted-foreground">{selectedYear}</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {MONTHS.map((month, index) => (
                <Button
                  key={index}
                  variant={selectedMonthForList === index ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleListMonthChange(index)}
                  className="w-full"
                >
                  {month}
                </Button>
              ))}
            </div>
          </div>

          {/* Week Selector */}
          {weeksInSelectedMonth.length > 0 && (
            <div className="bg-white rounded-lg border p-4">
              <div className="flex items-center justify-between gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setWeekIndexInMonth(Math.max(0, weekIndexInMonth - 1))}
                  disabled={weekIndexInMonth === 0}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="flex-1 text-center">
                  <div className="font-semibold">
                    Hafta {weeksInSelectedMonth[weekIndexInMonth].weekNumber}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {formatWeekRange(
                      weeksInSelectedMonth[weekIndexInMonth].start,
                      weeksInSelectedMonth[weekIndexInMonth].end
                    )}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setWeekIndexInMonth(Math.min(weeksInSelectedMonth.length - 1, weekIndexInMonth + 1))}
                  disabled={weekIndexInMonth >= weeksInSelectedMonth.length - 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* FullCalendar */}
      <div className="bg-white rounded-lg border p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
          initialView={viewType === 'grid' ? 'dayGridMonth' : 'listWeek'}
          key={`${viewType}-${selectedMonth}-${selectedMonthForList}-${weekIndexInMonth}`}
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
