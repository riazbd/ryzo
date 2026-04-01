import { create } from 'zustand';
import { Habit, CreateHabitInput } from '../types/habit';
import {
  subscribeToHabits,
  addHabit as fbAdd,
  updateHabit as fbUpdate,
  deleteHabit as fbDelete,
  archiveHabit as fbArchive,
  reorderHabits as fbReorder,
} from '../services/firebase/habitService';
import { getDueToday } from '../lib/habitScheduler';
import { todayString } from '../lib/dateUtils';

interface HabitState {
  habits: Habit[];
  isLoading: boolean;
  error: string | null;
  _unsub: (() => void) | null;

  subscribe: (uid: string) => void;
  unsubscribe: () => void;
  addHabit: (uid: string, input: CreateHabitInput) => Promise<string>;
  updateHabit: (uid: string, id: string, patch: Partial<Habit>) => Promise<void>;
  deleteHabit: (uid: string, id: string) => Promise<void>;
  archiveHabit: (uid: string, id: string) => Promise<void>;
  reorderHabits: (uid: string, orderedIds: string[]) => Promise<void>;

  getGoodHabits: () => Habit[];
  getBadHabits: () => Habit[];
  getHabitById: (id: string) => Habit | undefined;
  getDueToday: () => Habit[];
}

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],
  isLoading: true,
  error: null,
  _unsub: null,

  subscribe: (uid) => {
    get()._unsub?.();
    set({ isLoading: true });
    const unsub = subscribeToHabits(uid, habits => {
      set({ habits, isLoading: false });
    });
    set({ _unsub: unsub });
  },

  unsubscribe: () => {
    get()._unsub?.();
    set({ _unsub: null, habits: [], isLoading: true });
  },

  addHabit: async (uid, input) => {
    return fbAdd(uid, input);
  },

  updateHabit: async (uid, id, patch) => {
    // Optimistic update
    set(s => ({ habits: s.habits.map(h => h.id === id ? { ...h, ...patch } : h) }));
    try {
      await fbUpdate(uid, id, patch);
    } catch (e) {
      // revert handled by onSnapshot
    }
  },

  deleteHabit: async (uid, id) => {
    set(s => ({ habits: s.habits.filter(h => h.id !== id) }));
    await fbDelete(uid, id);
  },

  archiveHabit: async (uid, id) => {
    set(s => ({
      habits: s.habits.map(h => h.id === id ? { ...h, archivedAt: new Date().toISOString() } : h),
    }));
    await fbArchive(uid, id);
  },

  reorderHabits: async (uid, orderedIds) => {
    set(s => {
      const map = new Map(s.habits.map(h => [h.id, h]));
      const reordered = orderedIds.map((id, i) => ({ ...map.get(id)!, order: i })).filter(Boolean);
      return { habits: reordered };
    });
    await fbReorder(uid, orderedIds);
  },

  getGoodHabits: () => get().habits.filter(h => h.type === 'good' && !h.archivedAt),
  getBadHabits: () => get().habits.filter(h => h.type === 'bad' && !h.archivedAt),
  getHabitById: (id) => get().habits.find(h => h.id === id),
  getDueToday: () => getDueToday(get().habits, todayString()),
}));
