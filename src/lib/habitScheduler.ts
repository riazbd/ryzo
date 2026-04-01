import { Habit } from '../types/habit';
import { format, parseISO, getDay } from 'date-fns';

/**
 * Returns habits that are due today.
 * Daily habits are always due.
 * Weekly habits are due if today is in their reminderDays (or any day if reminderDays is empty).
 */
export function getDueToday(habits: Habit[], today: string = format(new Date(), 'yyyy-MM-dd')): Habit[] {
  const dayOfWeek = getDay(parseISO(today)); // 0 = Sunday
  return habits.filter(h => {
    if (h.archivedAt) return false;
    if (h.type === 'bad') return true; // bad habits always shown
    if (h.frequency === 'daily') return true;
    if (h.frequency === 'weekly') {
      if (h.reminderDays.length === 0) return true;
      return h.reminderDays.includes(dayOfWeek);
    }
    return true;
  });
}
