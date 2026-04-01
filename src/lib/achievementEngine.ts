import { AchievementContext, AchievementDefinition } from '../types/achievement';
import { ACHIEVEMENT_DEFINITIONS } from '../config/achievements';

export function checkAchievements(context: AchievementContext): AchievementDefinition[] {
  return ACHIEVEMENT_DEFINITIONS.filter(def => {
    if (context.unlockedIds.includes(def.id)) return false;
    try {
      return def.check(context);
    } catch {
      return false;
    }
  });
}
