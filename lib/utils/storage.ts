import { Event } from '@/lib/types';

const STORAGE_KEY = 'sivil-toplum-events';

export const storage = {
  getEvents: (): Event[] => {
    if (typeof window === 'undefined') return [];
    
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  saveEvents: (events: Event[]): void => {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  addEvent: (event: Event): void => {
    const events = storage.getEvents();
    events.push(event);
    storage.saveEvents(events);
  },

  updateEvent: (id: string, updatedEvent: Event): void => {
    const events = storage.getEvents();
    const index = events.findIndex(e => e.id === id);
    
    if (index !== -1) {
      events[index] = updatedEvent;
      storage.saveEvents(events);
    }
  },

  deleteEvent: (id: string): void => {
    const events = storage.getEvents();
    const filteredEvents = events.filter(e => e.id !== id);
    storage.saveEvents(filteredEvents);
  },

  getEventById: (id: string): Event | undefined => {
    const events = storage.getEvents();
    return events.find(e => e.id === id);
  },

  clearAll: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  },
};
