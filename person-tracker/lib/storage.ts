import { Person, TrackingEntry } from '@/types';

const PERSONS_KEY = 'person_tracker_persons';
const TRACKING_KEY = 'person_tracker_tracking';

export const storage = {
  // Person operations
  getPersons: (): Person[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(PERSONS_KEY);
    return data ? JSON.parse(data) : [];
  },

  savePerson: (person: Person): void => {
    const persons = storage.getPersons();
    const index = persons.findIndex(p => p.id === person.id);
    
    if (index >= 0) {
      persons[index] = { ...person, updatedAt: new Date().toISOString() };
    } else {
      persons.push(person);
    }
    
    localStorage.setItem(PERSONS_KEY, JSON.stringify(persons));
  },

  deletePerson: (id: string): void => {
    const persons = storage.getPersons().filter(p => p.id !== id);
    localStorage.setItem(PERSONS_KEY, JSON.stringify(persons));
    
    // Also delete tracking entries
    const tracking = storage.getTrackingEntries().filter(t => t.personId !== id);
    localStorage.setItem(TRACKING_KEY, JSON.stringify(tracking));
  },

  getPerson: (id: string): Person | undefined => {
    return storage.getPersons().find(p => p.id === id);
  },

  // Tracking operations
  getTrackingEntries: (): TrackingEntry[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(TRACKING_KEY);
    return data ? JSON.parse(data) : [];
  },

  addTrackingEntry: (entry: TrackingEntry): void => {
    const entries = storage.getTrackingEntries();
    entries.unshift(entry);
    localStorage.setItem(TRACKING_KEY, JSON.stringify(entries));
  },

  getPersonTracking: (personId: string): TrackingEntry[] => {
    return storage.getTrackingEntries()
      .filter(t => t.personId === personId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  deleteTrackingEntry: (id: string): void => {
    const entries = storage.getTrackingEntries().filter(t => t.id !== id);
    localStorage.setItem(TRACKING_KEY, JSON.stringify(entries));
  },
};
