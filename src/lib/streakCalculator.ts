import { differenceInCalendarDays, parseISO, getISOWeek, getISOWeekYear } from 'date-fns';
import { isoWeekKey } from './dateUtils';

export interface StreakResult {
  current: number;
  best: number;
}

/**
 * Calculate streak for a DAILY habit.
 * Grace rule: if today is not yet completed, yesterday still counts.
 */
export function calculateDailyStreak(sortedDates: string[], today: string): StreakResult {
  if (sortedDates.length === 0) return { current: 0, best: 0 };

  const unique = Array.from(new Set(sortedDates)).sort();
  let best = 0;
  let current = 0;
  let streak = 1;

  // Calculate best streak
  for (let i = 1; i < unique.length; i++) {
    const diff = differenceInCalendarDays(parseISO(unique[i]), parseISO(unique[i - 1]));
    if (diff === 1) {
      streak++;
    } else {
      best = Math.max(best, streak);
      streak = 1;
    }
  }
  best = Math.max(best, streak);

  // Calculate current streak (check from today backwards)
  const last = unique[unique.length - 1];
  const diffFromToday = differenceInCalendarDays(parseISO(today), parseISO(last));

  // Grace: last completion can be today or yesterday
  if (diffFromToday > 1) {
    return { current: 0, best };
  }

  current = 1;
  for (let i = unique.length - 2; i >= 0; i--) {
    const diff = differenceInCalendarDays(parseISO(unique[i + 1]), parseISO(unique[i]));
    if (diff === 1) {
      current++;
    } else {
      break;
    }
  }

  return { current, best };
}

/**
 * Calculate streak for a WEEKLY habit.
 * A streak is consecutive ISO weeks where the habit was done >= targetDaysPerWeek times.
 */
export function calculateWeeklyStreak(
  sortedDates: string[],
  today: string,
  targetDaysPerWeek: number,
): StreakResult {
  if (sortedDates.length === 0) return { current: 0, best: 0 };

  // Group by week
  const weekMap = new Map<string, number>();
  for (const d of sortedDates) {
    const key = isoWeekKey(d);
    weekMap.set(key, (weekMap.get(key) ?? 0) + 1);
  }

  const metWeeks = Array.from(weekMap.entries())
    .filter(([, count]) => count >= targetDaysPerWeek)
    .map(([week]) => week)
    .sort();

  if (metWeeks.length === 0) return { current: 0, best: 0 };

  // Helper: get sequential week number
  const weekNumber = (key: string): number => {
    const [year, w] = key.split('-W');
    return parseInt(year) * 53 + parseInt(w);
  };

  let best = 1;
  let streak = 1;
  for (let i = 1; i < metWeeks.length; i++) {
    if (weekNumber(metWeeks[i]) - weekNumber(metWeeks[i - 1]) === 1) {
      streak++;
      best = Math.max(best, streak);
    } else {
      streak = 1;
    }
  }

  // Current streak
  const todayWeek = isoWeekKey(today);
  const lastMetWeek = metWeeks[metWeeks.length - 1];
  const diff = weekNumber(todayWeek) - weekNumber(lastMetWeek);

  if (diff > 1) return { current: 0, best };

  let current = 1;
  for (let i = metWeeks.length - 2; i >= 0; i--) {
    if (weekNumber(metWeeks[i + 1]) - weekNumber(metWeeks[i]) === 1) {
      current++;
    } else {
      break;
    }
  }

  return { current, best };
}

export function getCompletionRate(completionDates: string[], windowDays: number, today: string): number {
  const start = parseISO(today);
  const inWindow = completionDates.filter(d => {
    const diff = differenceInCalendarDays(start, parseISO(d));
    return diff >= 0 && diff < windowDays;
  });
  const unique = new Set(inWindow).size;
  return Math.min(unique / windowDays, 1);
}
