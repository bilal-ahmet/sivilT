import { create } from 'zustand';
import { Event, FilterOptions, CenterLocation, OrganizationType, EventRating } from '@/lib/types';
import { storage } from '@/lib/utils/storage';

interface EventStore {
  events: Event[];
  filters: FilterOptions;
  isLoading: boolean;
  
  // Actions
  loadEvents: () => void;
  addEvent: (event: Event) => void;
  updateEvent: (id: string, event: Event) => void;
  deleteEvent: (id: string) => void;
  getEventById: (id: string) => Event | undefined;
  setFilters: (filters: Partial<FilterOptions>) => void;
  clearFilters: () => void;
  getFilteredEvents: () => Event[];
  addRating: (eventId: string, rating: Omit<EventRating, 'id' | 'createdAt'>) => void;
}

const defaultFilters: FilterOptions = {
  centers: [],
  organizationTypes: [],
  dateRange: undefined,
};

export const useEventStore = create<EventStore>((set, get) => ({
  events: [],
  filters: defaultFilters,
  isLoading: false,

  loadEvents: () => {
    set({ isLoading: true });
    const events = storage.getEvents();
    set({ events, isLoading: false });
  },

  addEvent: (event: Event) => {
    storage.addEvent(event);
    set((state) => ({
      events: [...state.events, event],
    }));
  },

  updateEvent: (id: string, event: Event) => {
    storage.updateEvent(id, event);
    set((state) => ({
      events: state.events.map((e) => (e.id === id ? event : e)),
    }));
  },

  deleteEvent: (id: string) => {
    storage.deleteEvent(id);
    set((state) => ({
      events: state.events.filter((e) => e.id !== id),
    }));
  },

  getEventById: (id: string) => {
    return get().events.find((e) => e.id === id);
  },

  setFilters: (filters: Partial<FilterOptions>) => {
    set((state) => ({
      filters: { ...state.filters, ...filters },
    }));
  },

  clearFilters: () => {
    set({ filters: defaultFilters });
  },

  getFilteredEvents: () => {
    const { events, filters } = get();
    
    return events.filter((event) => {
      // Filter by center
      if (filters.centers.length > 0 && !filters.centers.includes(event.center)) {
        return false;
      }

      // Filter by organization type
      if (
        filters.organizationTypes.length > 0 &&
        !filters.organizationTypes.includes(event.organizationType)
      ) {
        return false;
      }

      // Filter by date range
      if (filters.dateRange) {
        const eventDate = new Date(event.date);
        const startDate = new Date(filters.dateRange.start);
        const endDate = new Date(filters.dateRange.end);
        
        // Set time to midnight for accurate date comparison
        eventDate.setHours(0, 0, 0, 0);
        startDate.setHours(0, 0, 0, 0);
        endDate.setHours(0, 0, 0, 0);
        
        if (eventDate < startDate || eventDate > endDate) {
          return false;
        }
      }

      return true;
    });
  },

  addRating: (eventId: string, ratingData: Omit<EventRating, 'id' | 'createdAt'>) => {
    const event = get().getEventById(eventId);
    if (!event) return;

    const newRating: EventRating = {
      ...ratingData,
      id: `rating-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };

    const ratings = [...(event.ratings || []), newRating];
    const averageRating = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;

    const updatedEvent: Event = {
      ...event,
      ratings,
      averageRating,
    };

    get().updateEvent(eventId, updatedEvent);
  },
}));
