import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import type { Event } from "../types";

const STORAGE_KEY = "event-timetable-events-v2";
const OLD_STORAGE_KEY = "event-timetable-events";

export interface EventsContextValue {
  events: Event[];
  addEvent: (ev: Event) => void;
  updateEvent: (id: string, ev: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  resetData: () => void;
  migrateFromOld: () => void;
  clearAll: () => void;
}

const EventsContext = createContext<EventsContextValue | undefined>(undefined);

const makeId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;

const safeJsonParse = <T,>(json: string): T | null => {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
};

const safeJsonStringify = (data: unknown): string | null => {
  try {
    return JSON.stringify(data);
  } catch {
    return null;
  }
};

const loadFromStorage = (key: string): Event[] => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? safeJsonParse<Event[]>(raw) ?? [] : [];
  } catch {
    return [];
  }
};

const saveToStorage = (key: string, data: Event[]): void => {
  try {
    const json = safeJsonStringify(data);
    if (json) localStorage.setItem(key, json);
  } catch {
    // ignore
  }
};

export const EventsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [events, setEvents] = useState<Event[]>(() =>
    loadFromStorage(STORAGE_KEY)
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEY, events);
  }, [events]);

  const addEvent = useCallback((ev: Event) => {
    setEvents((prev) => [...prev, { ...ev, id: ev.id ?? makeId() }]);
  }, []);

  const updateEvent = useCallback((id: string, ev: Partial<Event>) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...ev } : e)));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const resetData = useCallback(() => {
    setEvents([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const clearAll = useCallback(() => {
    setEvents([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    try {
      localStorage.removeItem(OLD_STORAGE_KEY);
    } catch {}
  }, []);

  const migrateFromOld = useCallback(() => {
    try {
      const raw = localStorage.getItem(OLD_STORAGE_KEY);
      if (!raw) return;

      const parsed = safeJsonParse<Event[]>(raw);
      if (!parsed) return;

      const converted = parsed.map((e) => ({
        ...e,
        id: e.id ?? makeId(),
      }));

      setEvents((prev) => [...prev, ...converted]);
      localStorage.removeItem(OLD_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo(
    () => ({
      events,
      addEvent,
      updateEvent,
      deleteEvent,
      resetData,
      migrateFromOld,
      clearAll,
    }),
    [events, addEvent, updateEvent, deleteEvent, resetData, migrateFromOld]
  );

  return (
    <EventsContext.Provider value={value}>{children}</EventsContext.Provider>
  );
};

export function useEvents(): EventsContextValue {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error("useEvents must be used within EventsProvider");
  return ctx;
}

export default EventsProvider;
