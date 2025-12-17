export type OrganizationType = 
  | 'STK'
  | 'Dernek'
  | 'Vakıf'
  | 'Öğrenci Kulübü'
  | 'Meslek Odası'
  | 'Sendika';

export type CenterLocation = 
  | 'izmit-carsi'
  | 'izmit-fuar'
  | 'gebze';

export type EventStatus = 'pending' | 'confirmed' | 'cancelled';

export interface ContactPerson {
  name: string;
  phone: string;
  email: string;
}

export interface Event {
  id: string;
  title: string;
  organizationName: string;
  organizationType: OrganizationType;
  center: CenterLocation;
  date: string; // ISO format: "2025-12-11"
  startTime: string; // "08:30"
  endTime: string; // "22:00"
  duration: number; // minutes
  description?: string;
  contactPerson: ContactPerson;
  status: EventStatus;
  createdAt: string;
  updatedAt: string;
  ratings?: EventRating[];
  averageRating?: number;
}

export interface CenterInfo {
  id: CenterLocation;
  name: string;
  displayName: string;
  address: string;
  capacity: number;
  facilities: string[];
  color: string;
}

export interface FilterOptions {
  centers: CenterLocation[];
  organizationTypes: OrganizationType[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface EventFormData {
  title: string;
  organizationName: string;
  organizationType: OrganizationType;
  center: CenterLocation;
  date: string;
  startTime: string;
  endTime: string;
  description?: string;
  contactPerson: ContactPerson;
}

export interface ConflictingEvent {
  event: Event;
  overlaps: boolean;
}

export interface EventRating {
  id: string;
  eventId: string;
  rating: number; // 1-5 stars
  comment?: string;
  raterName: string;
  raterEmail: string;
  createdAt: string;
}
