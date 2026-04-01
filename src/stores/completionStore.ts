import { create } from 'zustand';
import { Completion, HeatmapDay } from '../types/habit';
import {
  subscribeToCompletions,
  addCompletion,
  removeCompletion,
} from '../services/firebase/completionService';
import { logUrge as fbLogUrge } from '../services/firebase/urgeService';
import { logRelapse as fbLogRelapse } from '../services/firebase/relapseService';
import { updateHabitStats } from '../services/firebase/habitService';
import { calculateDailyStreak, getCompletionRate } from '../lib/streakCalculator';
import { todayString } from '../lib/dateUtils';
import { differenceInCalendarDays, parseISO } from 'date-fns';

interface CompletionState {
  completions: Completion[];
  todayCompletions: Set<string>;
  isLoading: boolean;
  _unsub: (() => void) | null;

  subscribe: (uid: string) => void;
  unsubscribe: () => void;
  markComplete: (uid: string, habitId: string, note?: string, mood?: number) => Promise<void>;
  unmarkComplete: (uid: string, habitId: string) => Promise<void>;
  logUrge: (uid: string, habitId: string, intensity: number, trigger: string | null, resisted: boolean) => Promise<void>;
  logRelapse: (uid: string, habitId: string, note: string | null, previousDaysClean: number) => Promise<void>;

  isCompletedToday: (habitId: string) => boolean;
  getCompletionsForHabit: (habitId: string) => Completion[];
  getHeatmapData: (habitId: string) => HeatmapDay[];
}

export const useCompletionStore = create<CompletionState>((set, get) => ({
  completions: [],
  todayCompletions: new Set(),
  isLoading: true,
  _unsub: null,

  subscribe: (uid) => {
    get()._unsub?.();
    const unsub = subscribeToCompletions(uid, completions => {
      const today = todayString();
      const todaySet = new Set(
        completions.filter(c => c.date === today).map(c => c.habitId),
      );
      set({ completions, todayCompletions: todaySet, isLoading: false });
    });
    set({ _unsub: unsub });
  },

  unsubscribe: () => {
    get()._unsub?.();
    set({ _unsub: null, completions: [], todayCompletions: new Set(), isLoading: true });
  },

  markComplete: async (uid, habitId, note, mood) => {
    const today = todayString();
    // Optimistic
    const tempId = `temp-${Date.now()}`;
    const tempCompletion: Completion = {
      id: tempId,
      habitId,
      date: today,
      completedAt: new Date().toISOString(),
      note: note ?? null,
      mood: (mood as Completion['mood']) ?? null,
    };
    set(s => ({
      completions: [tempCompletion, ...s.completions],
      todayCompletions: new Set([...s.todayCompletions, habitId]),
    }));
    await addCompletion(uid, habitId, today, note, mood);
    // Update habit stats
    const allForHabit = get().getCompletionsForHabit(habitId);
    const dates = allForHabit.map(c => c.date).sort();
    const { current, best } = calculateDailyStreak(dates, today);
    const rate = getCompletionRate(dates, 30, today);
    await updateHabitStats(uid, habitId, {
      currentStreak: current,
      bestStreak: best,
      totalCompletions: dates.length,
      completionRate30d: rate,
      lastCompletedDate: today,
    });
  },

  unmarkComplete: async (uid, habitId) => {
    const today = todayString();
    const completion = get().completions.find(c => c.habitId === habitId && c.date === today);
    if (!completion) return;
    set(s => {
      const updated = new Set(s.todayCompletions);
      updated.delete(habitId);
      return {
        completions: s.completions.filter(c => c.id !== completion.id),
        todayCompletions: updated,
      };
    });
    await removeCompletion(uid, completion.id);
  },

  logUrge: async (uid, habitId, intensity, trigger, resisted) => {
    await fbLogUrge(uid, habitId, intensity, trigger, resisted);
  },

  logRelapse: async (uid, habitId, note, previousDaysClean) => {
    await fbLogRelapse(uid, habitId, note, previousDaysClean);
    const now = new Date().toISOString();
    await updateHabitStats(uid, habitId, {
      daysClean: 0,
      cleanSince: now,
      totalRelapses: previousDaysClean + 1, // will be recalculated
    });
  },

  isCompletedToday: (habitId) => get().todayCompletions.has(habitId),

  getCompletionsForHabit: (habitId) =>
    get().completions.filter(c => c.habitId === habitId),

  getHeatmapData: (habitId) => {
    const completions = get().getCompletionsForHabit(habitId);
    const map = new Map<string, number>();
    for (const c of completions) {
      map.set(c.date, (map.get(c.date) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([date, count]) => ({ date, count }));
  },
}));
