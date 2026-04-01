export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface AchievementContext {
  habits: import('./habit').Habit[];
  completions: import('./habit').Completion[];
  urgeEvents: import('./habit').UrgeEvent[];
  relapses: import('./habit').Relapse[];
  unlockedIds: string[];
  today: string;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  rarity: AchievementRarity;
  check: (context: AchievementContext) => boolean;
}

export interface UnlockedAchievement {
  id: string;
  habitId: string | null;
  unlockedAt: string;
  seen: boolean;
}
