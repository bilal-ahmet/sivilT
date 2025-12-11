import { format, parse, isAfter, isBefore, isEqual, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Event, CenterLocation, ConflictingEvent } from '@/lib/types';
import { OPERATING_HOURS } from './constants';

export const dateUtils = {
  /**
   * Format date with Turkish locale
   */
  formatDate: (date: Date | string, formatStr: string = 'PPP'): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr, { locale: tr });
  },

  /**
   * Format time to HH:mm
   */
  formatTime: (time: string): string => {
    return time;
  },

  /**
   * Parse time string to minutes since midnight
   */
  timeToMinutes: (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  },

  /**
   * Convert minutes to time string
   */
  minutesToTime: (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
  },

  /**
   * Calculate duration between two times in minutes
   */
  calculateDuration: (startTime: string, endTime: string): number => {
    const startMinutes = dateUtils.timeToMinutes(startTime);
    const endMinutes = dateUtils.timeToMinutes(endTime);
    return endMinutes - startMinutes;
  },

  /**
   * Add duration to start time
   */
  addDuration: (startTime: string, durationMinutes: number): string => {
    const startMinutes = dateUtils.timeToMinutes(startTime);
    const endMinutes = startMinutes + durationMinutes;
    return dateUtils.minutesToTime(endMinutes);
  },

  /**
   * Check if time is within operating hours
   */
  isWithinOperatingHours: (time: string): boolean => {
    const timeMinutes = dateUtils.timeToMinutes(time);
    const startMinutes = dateUtils.timeToMinutes(OPERATING_HOURS.start);
    const endMinutes = dateUtils.timeToMinutes(OPERATING_HOURS.end);
    
    return timeMinutes >= startMinutes && timeMinutes <= endMinutes;
  },

  /**
   * Check if two time ranges overlap
   */
  timesOverlap: (
    start1: string,
    end1: string,
    start2: string,
    end2: string
  ): boolean => {
    const start1Min = dateUtils.timeToMinutes(start1);
    const end1Min = dateUtils.timeToMinutes(end1);
    const start2Min = dateUtils.timeToMinutes(start2);
    const end2Min = dateUtils.timeToMinutes(end2);

    return start1Min < end2Min && end1Min > start2Min;
  },

  /**
   * Find conflicting events for a given event
   */
  findConflicts: (
    events: Event[],
    center: CenterLocation,
    date: string,
    startTime: string,
    endTime: string,
    excludeEventId?: string
  ): ConflictingEvent[] => {
    return events
      .filter(event => {
        // Exclude the event being edited
        if (excludeEventId && event.id === excludeEventId) {
          return false;
        }

        // Same center and date
        if (event.center !== center || event.date !== date) {
          return false;
        }

        // Check time overlap
        return dateUtils.timesOverlap(
          startTime,
          endTime,
          event.startTime,
          event.endTime
        );
      })
      .map(event => ({
        event,
        overlaps: true,
      }));
  },

  /**
   * Check if event is in the past
   */
  isPastEvent: (date: string, endTime: string): boolean => {
    const eventDateTime = parseISO(`${date}T${endTime}`);
    return isBefore(eventDateTime, new Date());
  },

  /**
   * Check if event is today
   */
  isToday: (date: string): boolean => {
    const eventDate = parseISO(date);
    const today = new Date();
    return (
      eventDate.getDate() === today.getDate() &&
      eventDate.getMonth() === today.getMonth() &&
      eventDate.getFullYear() === today.getFullYear()
    );
  },

  /**
   * Get current date in YYYY-MM-DD format
   */
  getCurrentDate: (): string => {
    return format(new Date(), 'yyyy-MM-dd');
  },

  /**
   * Get current time in HH:mm format
   */
  getCurrentTime: (): string => {
    return format(new Date(), 'HH:mm');
  },

  /**
   * Validate time range
   */
  isValidTimeRange: (startTime: string, endTime: string): boolean => {
    return dateUtils.timeToMinutes(endTime) > dateUtils.timeToMinutes(startTime);
  },

  /**
   * Format event date and time for display
   */
  formatEventDateTime: (date: string, startTime: string, endTime: string): string => {
    const formattedDate = dateUtils.formatDate(date, 'dd MMMM yyyy, EEEE');
    return `${formattedDate} • ${startTime} - ${endTime}`;
  },
};
