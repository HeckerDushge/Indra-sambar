import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot,
  query,
  Timestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '../lib/firebase';

export interface Schedule {
  id: string;
  grade: string;
  imageUrl: string;
  isNew: boolean;
  createdAt: number;
  isAllGrades?: boolean; // Бүх ангийн нэгдсэн хуваарь эсэх
}

export interface Club {
  id: string;
  name: string;
  type: string;
  dayOfWeek: string; // Долоо хоногийн өдөр
  schedule: string;
  teacher: string;
  cabinet: string; // Кабинет
  isNew: boolean;
  createdAt: number;
}

export interface PsychologistSlot {
  id: string;
  day: string;
  timeFrom: string; // Эхлэх цаг
  timeTo: string; // Дуусах цаг
  available: boolean;
  isNew: boolean;
  createdAt: number;
}

export interface PsychologistInfo {
  phoneNumber: string;
}

export interface MenuItem {
  id: string;
  day: string;
  mainDish: string; // Хоол
  soup: string; // Шөл
  secondDish: string; // 2р хоол
  drinks: string; // Уух зүйлс
  menuType: '1' | '2';
  gradeLevel: 'elementary' | 'high'; // Бага анги / Ахлах анги
}

export interface Rule {
  id: string;
  title: string;
  description: string;
  isNew: boolean;
  createdAt: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  imageUrl?: string;
  isNew: boolean;
  createdAt: number;
  gallery?: EventMedia[]; // Зураг, бичлэгийн цомог
}

export interface EventMedia {
  id: string;
  url: string;
  type: 'image' | 'video';
  caption?: string;
}

interface DataContextType {
  schedules: Schedule[];
  clubs: Club[];
  psychologistSlots: PsychologistSlot[];
  menuItems: MenuItem[];
  rules: Rule[];
  events: Event[];
  addSchedule: (schedule: Omit<Schedule, 'id' | 'createdAt'>) => Promise<void>;
  updateSchedule: (id: string, schedule: Partial<Schedule>) => Promise<void>;
  deleteSchedule: (id: string) => Promise<void>;
  addClub: (club: Omit<Club, 'id' | 'createdAt'>) => Promise<void>;
  updateClub: (id: string, club: Partial<Club>) => Promise<void>;
  deleteClub: (id: string) => Promise<void>;
  addPsychologistSlot: (slot: Omit<PsychologistSlot, 'id' | 'createdAt'>) => Promise<void>;
  updatePsychologistSlot: (id: string, slot: Partial<PsychologistSlot>) => Promise<void>;
  deletePsychologistSlot: (id: string) => Promise<void>;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => Promise<void>;
  updateMenuItem: (id: string, item: Partial<MenuItem>) => Promise<void>;
  deleteMenuItem: (id: string) => Promise<void>;
  addRule: (rule: Omit<Rule, 'id' | 'createdAt'>) => Promise<void>;
  updateRule: (id: string, rule: Partial<Rule>) => Promise<void>;
  deleteRule: (id: string) => Promise<void>;
  addEvent: (event: Omit<Event, 'id' | 'createdAt'>) => Promise<void>;
  updateEvent: (id: string, event: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  uploadImage: (file: File, folder: string) => Promise<string>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [psychologistSlots, setPsychologistSlots] = useState<PsychologistSlot[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [rules, setRules] = useState<Rule[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [firebaseError, setFirebaseError] = useState(false);

  // Load from localStorage as fallback
  useEffect(() => {
    const loadFromLocalStorage = () => {
      try {
        const savedSchedules = localStorage.getItem('schedules');
        const savedClubs = localStorage.getItem('clubs');
        const savedSlots = localStorage.getItem('psychologistSlots');
        const savedMenuItems = localStorage.getItem('menuItems');
        const savedRules = localStorage.getItem('rules');
        const savedEvents = localStorage.getItem('events');

        if (savedSchedules) setSchedules(JSON.parse(savedSchedules));
        if (savedClubs) setClubs(JSON.parse(savedClubs));
        if (savedSlots) setPsychologistSlots(JSON.parse(savedSlots));
        if (savedMenuItems) setMenuItems(JSON.parse(savedMenuItems));
        if (savedRules) setRules(JSON.parse(savedRules));
        if (savedEvents) setEvents(JSON.parse(savedEvents));
      } catch (error) {
        console.error('Error loading from localStorage:', error);
      }
    };

    // Load from localStorage first
    loadFromLocalStorage();
  }, []);

  // Save to localStorage as backup
  useEffect(() => {
    if (schedules.length > 0) localStorage.setItem('schedules', JSON.stringify(schedules));
  }, [schedules]);

  useEffect(() => {
    if (clubs.length > 0) localStorage.setItem('clubs', JSON.stringify(clubs));
  }, [clubs]);

  useEffect(() => {
    if (psychologistSlots.length > 0) localStorage.setItem('psychologistSlots', JSON.stringify(psychologistSlots));
  }, [psychologistSlots]);

  useEffect(() => {
    if (menuItems.length > 0) localStorage.setItem('menuItems', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    if (rules.length > 0) localStorage.setItem('rules', JSON.stringify(rules));
  }, [rules]);

  useEffect(() => {
    if (events.length > 0) localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  // Real-time listeners for all collections
  useEffect(() => {
    const unsubscribeSchedules = onSnapshot(
      collection(db, 'schedules'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Schedule[];
        setSchedules(data);
        setFirebaseError(false);
      },
      (error) => {
        // Silently fall back to localStorage
        setFirebaseError(true);
      }
    );

    const unsubscribeClubs = onSnapshot(
      collection(db, 'clubs'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Club[];
        setClubs(data);
        setFirebaseError(false);
      },
      (error) => {
        setFirebaseError(true);
      }
    );

    const unsubscribeSlots = onSnapshot(
      collection(db, 'psychologistSlots'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as PsychologistSlot[];
        setPsychologistSlots(data);
        setFirebaseError(false);
      },
      (error) => {
        setFirebaseError(true);
      }
    );

    const unsubscribeMenuItems = onSnapshot(
      collection(db, 'menuItems'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as MenuItem[];
        setMenuItems(data);
        setFirebaseError(false);
      },
      (error) => {
        setFirebaseError(true);
      }
    );

    const unsubscribeRules = onSnapshot(
      collection(db, 'rules'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Rule[];
        setRules(data);
        setFirebaseError(false);
      },
      (error) => {
        setFirebaseError(true);
      }
    );

    const unsubscribeEvents = onSnapshot(
      collection(db, 'events'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Event[];
        setEvents(data);
        setFirebaseError(false);
      },
      (error) => {
        setFirebaseError(true);
      }
    );

    // Cleanup listeners
    return () => {
      unsubscribeSchedules();
      unsubscribeClubs();
      unsubscribeSlots();
      unsubscribeMenuItems();
      unsubscribeRules();
      unsubscribeEvents();
    };
  }, []);

  // Image upload helper
  const uploadImage = async (file: File, folder: string): Promise<string> => {
    // Always use base64 for simplicity - no Firebase Storage needed
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Schedule functions
  const addSchedule = async (schedule: Omit<Schedule, 'id' | 'createdAt'>) => {
    try {
      await addDoc(collection(db, 'schedules'), {
        ...schedule,
        createdAt: Date.now(),
      });
    } catch (error) {
      // Fallback to localStorage
      const newSchedule = { ...schedule, id: Date.now().toString(), createdAt: Date.now() };
      setSchedules(prev => [...prev, newSchedule]);
    }
  };

  const updateSchedule = async (id: string, schedule: Partial<Schedule>) => {
    try {
      const docRef = doc(db, 'schedules', id);
      await updateDoc(docRef, schedule);
    } catch (error) {
      // Fallback to localStorage
      setSchedules(prev => prev.map(s => s.id === id ? { ...s, ...schedule } : s));
    }
  };

  const deleteSchedule = async (id: string) => {
    try {
      const docRef = doc(db, 'schedules', id);
      await deleteDoc(docRef);
    } catch (error) {
      // Fallback to localStorage
      setSchedules(prev => prev.filter(s => s.id !== id));
    }
  };

  // Club functions
  const addClub = async (club: Omit<Club, 'id' | 'createdAt'>) => {
    try {
      await addDoc(collection(db, 'clubs'), {
        ...club,
        createdAt: Date.now(),
      });
    } catch (error) {
      // Fallback to localStorage
      const newClub = { ...club, id: Date.now().toString(), createdAt: Date.now() };
      setClubs(prev => [...prev, newClub]);
    }
  };

  const updateClub = async (id: string, club: Partial<Club>) => {
    try {
      const docRef = doc(db, 'clubs', id);
      await updateDoc(docRef, club);
    } catch (error) {
      // Fallback to localStorage
      setClubs(prev => prev.map(c => c.id === id ? { ...c, ...club } : c));
    }
  };

  const deleteClub = async (id: string) => {
    try {
      const docRef = doc(db, 'clubs', id);
      await deleteDoc(docRef);
    } catch (error) {
      // Fallback to localStorage
      setClubs(prev => prev.filter(c => c.id !== id));
    }
  };

  // Psychologist functions
  const addPsychologistSlot = async (slot: Omit<PsychologistSlot, 'id' | 'createdAt'>) => {
    try {
      await addDoc(collection(db, 'psychologistSlots'), {
        ...slot,
        createdAt: Date.now(),
      });
    } catch (error) {
      // Fallback to localStorage
      const newSlot = { ...slot, id: Date.now().toString(), createdAt: Date.now() };
      setPsychologistSlots(prev => [...prev, newSlot]);
    }
  };

  const updatePsychologistSlot = async (id: string, slot: Partial<PsychologistSlot>) => {
    try {
      const docRef = doc(db, 'psychologistSlots', id);
      await updateDoc(docRef, slot);
    } catch (error) {
      // Fallback to localStorage
      setPsychologistSlots(prev => prev.map(s => s.id === id ? { ...s, ...slot } : s));
    }
  };

  const deletePsychologistSlot = async (id: string) => {
    try {
      const docRef = doc(db, 'psychologistSlots', id);
      await deleteDoc(docRef);
    } catch (error) {
      // Fallback to localStorage
      setPsychologistSlots(prev => prev.filter(s => s.id !== id));
    }
  };

  // Menu functions
  const addMenuItem = async (item: Omit<MenuItem, 'id'>) => {
    try {
      await addDoc(collection(db, 'menuItems'), item);
    } catch (error) {
      // Fallback to localStorage
      const newItem = { ...item, id: Date.now().toString() };
      setMenuItems(prev => [...prev, newItem]);
    }
  };

  const updateMenuItem = async (id: string, item: Partial<MenuItem>) => {
    try {
      const docRef = doc(db, 'menuItems', id);
      await updateDoc(docRef, item);
    } catch (error) {
      // Fallback to localStorage
      setMenuItems(prev => prev.map(m => m.id === id ? { ...m, ...item } : m));
    }
  };

  const deleteMenuItem = async (id: string) => {
    try {
      const docRef = doc(db, 'menuItems', id);
      await deleteDoc(docRef);
    } catch (error) {
      // Fallback to localStorage
      setMenuItems(prev => prev.filter(m => m.id !== id));
    }
  };

  // Rule functions
  const addRule = async (rule: Omit<Rule, 'id' | 'createdAt'>) => {
    try {
      await addDoc(collection(db, 'rules'), {
        ...rule,
        createdAt: Date.now(),
      });
    } catch (error) {
      // Fallback to localStorage
      const newRule = { ...rule, id: Date.now().toString(), createdAt: Date.now() };
      setRules(prev => [...prev, newRule]);
    }
  };

  const updateRule = async (id: string, rule: Partial<Rule>) => {
    try {
      const docRef = doc(db, 'rules', id);
      await updateDoc(docRef, rule);
    } catch (error) {
      // Fallback to localStorage
      setRules(prev => prev.map(r => r.id === id ? { ...r, ...rule } : r));
    }
  };

  const deleteRule = async (id: string) => {
    try {
      const docRef = doc(db, 'rules', id);
      await deleteDoc(docRef);
    } catch (error) {
      // Fallback to localStorage
      setRules(prev => prev.filter(r => r.id !== id));
    }
  };

  // Event functions
  const addEvent = async (event: Omit<Event, 'id' | 'createdAt'>) => {
    try {
      await addDoc(collection(db, 'events'), {
        ...event,
        createdAt: Date.now(),
      });
    } catch (error) {
      // Fallback to localStorage
      const newEvent = { ...event, id: Date.now().toString(), createdAt: Date.now() };
      setEvents(prev => [...prev, newEvent]);
    }
  };

  const updateEvent = async (id: string, event: Partial<Event>) => {
    try {
      const docRef = doc(db, 'events', id);
      await updateDoc(docRef, event);
    } catch (error) {
      // Fallback to localStorage
      setEvents(prev => prev.map(e => e.id === id ? { ...e, ...event } : e));
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      const docRef = doc(db, 'events', id);
      await deleteDoc(docRef);
    } catch (error) {
      // Fallback to localStorage
      setEvents(prev => prev.filter(e => e.id !== id));
    }
  };

  return (
    <DataContext.Provider
      value={{
        schedules,
        clubs,
        psychologistSlots,
        menuItems,
        rules,
        events,
        addSchedule,
        updateSchedule,
        deleteSchedule,
        addClub,
        updateClub,
        deleteClub,
        addPsychologistSlot,
        updatePsychologistSlot,
        deletePsychologistSlot,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        addRule,
        updateRule,
        deleteRule,
        addEvent,
        updateEvent,
        deleteEvent,
        uploadImage,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}