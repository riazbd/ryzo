export type HabitType = 'good' | 'bad';
export type HabitFrequency = 'daily' | 'weekly';

export interface HabitStats {
  currentStreak: number;
  bestStreak: number;
  totalCompletions: number;
  completionRate30d: number;
  lastCompletedDate: string | null;
  // bad habits only
  daysClean: number;
  cleanSince: string | null;
  totalRelapses: number;
  totalUrgeEvents: number;
}

export interface Habit {
  id: string;
  uid: string;
  type: HabitType;
  name: string;
  description: string;
  categoryId: string;
  color: string;
  icon: string;
  frequency: HabitFrequency;
  targetDaysPerWeek: number;
  reminderTime: string | null;
  reminderDays: number[];
  order: number;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
  stats: HabitStats;
}

export type CreateHabitInput = Omit<Habit, 'id' | 'uid' | 'createdAt' | 'updatedAt' | 'stats' | 'archivedAt'>;

export interface Completion {
  id: string;
  habitId: string;
  date: string;
  completedAt: string;
  note: string | null;
  mood: 1 | 2 | 3 | 4 | 5 | null;
}

export interface UrgeEvent {
  id: string;
  habitId: string;
  loggedAt: string;
  intensity: 1 | 2 | 3 | 4 | 5;
  trigger: string | null;
  resisted: boolean;
}

export interface Relapse {
  id: string;
  habitId: string;
  occurredAt: string;
  note: string | null;
  previousDaysClean: number;
}

export interface HeatmapDay {
  date: string;
  count: number;
}
