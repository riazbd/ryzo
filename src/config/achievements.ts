import { AchievementDefinition, AchievementContext } from '../types/achievement';
import { differenceInCalendarDays, parseISO } from 'date-fns';

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  {
    id: 'first_completion',
    title: 'First Step',
    description: 'Complete any habit for the first time.',
    icon: 'footsteps',
    color: '#22c55e',
    rarity: 'common',
    check: (ctx: AchievementContext) => ctx.completions.length >= 1,
  },
  {
    id: 'streak_3',
    title: 'On a Roll',
    description: 'Achieve a 3-day streak on any habit.',
    icon: 'flame',
    color: '#f59e0b',
    rarity: 'common',
    check: (ctx: AchievementContext) =>
      ctx.habits.some(h => h.stats.currentStreak >= 3),
  },
  {
    id: 'streak_7',
    title: 'Week Warrior',
    description: 'Achieve a 7-day streak on any habit.',
    icon: 'flame',
    color: '#f59e0b',
    rarity: 'rare',
    check: (ctx: AchievementContext) =>
      ctx.habits.some(h => h.stats.currentStreak >= 7),
  },
  {
    id: 'streak_30',
    title: 'Monthly Master',
    description: 'Achieve a 30-day streak on any habit.',
    icon: 'flame',
    color: '#f97316',
    rarity: 'epic',
    check: (ctx: AchievementContext) =>
      ctx.habits.some(h => h.stats.currentStreak >= 30),
  },
  {
    id: 'streak_100',
    title: 'Century Club',
    description: 'Achieve a 100-day streak on any habit.',
    icon: 'trophy',
    color: '#a78bfa',
    rarity: 'legendary',
    check: (ctx: AchievementContext) =>
      ctx.habits.some(h => h.stats.currentStreak >= 100),
  },
  {
    id: 'streak_365',
    title: 'Legendary',
    description: 'Achieve a 365-day streak on any habit.',
    icon: 'trophy',
    color: '#fbbf24',
    rarity: 'legendary',
    check: (ctx: AchievementContext) =>
      ctx.habits.some(h => h.stats.currentStreak >= 365),
  },
  {
    id: 'bad_habit_1d',
    title: 'First Day',
    description: 'Go 1 day clean from a bad habit.',
    icon: 'shield-checkmark',
    color: '#22c55e',
    rarity: 'common',
    check: (ctx: AchievementContext) =>
      ctx.habits.filter(h => h.type === 'bad').some(h => h.stats.daysClean >= 1),
  },
  {
    id: 'bad_habit_7d',
    title: 'One Week Free',
    description: 'Go 7 days clean from a bad habit.',
    icon: 'shield-checkmark',
    color: '#22c55e',
    rarity: 'rare',
    check: (ctx: AchievementContext) =>
      ctx.habits.filter(h => h.type === 'bad').some(h => h.stats.daysClean >= 7),
  },
  {
    id: 'bad_habit_30d',
    title: 'Month Strong',
    description: 'Go 30 days clean from a bad habit.',
    icon: 'shield-checkmark',
    color: '#10b981',
    rarity: 'epic',
    check: (ctx: AchievementContext) =>
      ctx.habits.filter(h => h.type === 'bad').some(h => h.stats.daysClean >= 30),
  },
  {
    id: 'urge_resisted_10',
    title: 'Willpower',
    description: 'Resist 10 urges total.',
    icon: 'hand-left',
    color: '#6366f1',
    rarity: 'rare',
    check: (ctx: AchievementContext) =>
      ctx.urgeEvents.filter(u => u.resisted).length >= 10,
  },
  {
    id: 'all_today',
    title: 'Perfect Day',
    description: 'Complete all due habits in a single day.',
    icon: 'checkmark-circle',
    color: '#22c55e',
    rarity: 'rare',
    check: (ctx: AchievementContext) => {
      const todayCompletions = ctx.completions.filter(c => c.date === ctx.today);
      const dueToday = ctx.habits.filter(h => h.type === 'good' && !h.archivedAt);
      return dueToday.length > 0 && dueToday.every(h =>
        todayCompletions.some(c => c.habitId === h.id),
      );
    },
  },
  {
    id: '5_habits',
    title: 'Committed',
    description: 'Create 5 habits.',
    icon: 'list',
    color: '#38bdf8',
    rarity: 'common',
    check: (ctx: AchievementContext) =>
      ctx.habits.filter(h => !h.archivedAt).length >= 5,
  },
  {
    id: 'early_bird',
    title: 'Early Bird',
    description: 'Complete a habit before 8am.',
    icon: 'sunny',
    color: '#fbbf24',
    rarity: 'rare',
    check: (ctx: AchievementContext) =>
      ctx.completions.some(c => {
        const hour = parseISO(c.completedAt).getHours();
        return hour < 8;
      }),
  },
];
