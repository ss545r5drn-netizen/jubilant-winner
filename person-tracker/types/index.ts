export interface Person {
  id: string;
  name: string;
  avatar?: string;
  phone?: string;
  email?: string;
  status: 'active' | 'inactive' | 'away';
  currentLocation?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TrackingEntry {
  id: string;
  personId: string;
  location: string;
  activity: string;
  timestamp: string;
  notes?: string;
}

export interface PersonWithTracking extends Person {
  trackingHistory: TrackingEntry[];
}
