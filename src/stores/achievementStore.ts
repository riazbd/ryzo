import { create } from 'zustand';
import { UnlockedAchievement, AchievementDefinition, AchievementContext } from '../types/achievement';
import {
  subscribeToAchievements,
  unlockAchievement,
  markAchievementSeen,
} from '../services/firebase/achievementService';
import { checkAchievements } from '../lib/achievementEngine';

interface AchievementState {
  unlocked: UnlockedAchievement[];
  pendingUnlocks: AchievementDefinition[];
  _unsub: (() => void) | null;

  subscribe: (uid: string) => void;
  unsubscribe: () => void;
  checkAndAward: (uid: string, context: AchievementContext) => Promise<void>;
  dismissPending: () => void;
  markSeen: (uid: string, docId: string) => Promise<void>;
}

export const useAchievementStore = create<AchievementState>((set, get) => ({
  unlocked: [],
  pendingUnlocks: [],
  _unsub: null,

  subscribe: (uid) => {
    get()._unsub?.();
    const unsub = subscribeToAchievements(uid, achievements => {
      set({ unlocked: achievements });
    });
    set({ _unsub: unsub });
  },

  unsubscribe: () => {
    get()._unsub?.();
    set({ _unsub: null, unlocked: [], pendingUnlocks: [] });
  },

  checkAndAward: async (uid, context) => {
    const unlockedIds = get().unlocked.map(a => a.id);
    const newOnes = checkAchievements({ ...context, unlockedIds });
    if (newOnes.length === 0) return;
    set(s => ({ pendingUnlocks: [...s.pendingUnlocks, ...newOnes] }));
    for (const def of newOnes) {
      await unlockAchievement(uid, def.id, null);
    }
  },

  dismissPending: () => {
    set(s => ({ pendingUnlocks: s.pendingUnlocks.slice(1) }));
  },

  markSeen: async (uid, docId) => {
    await markAchievementSeen(uid, docId);
    set(s => ({
      unlocked: s.unlocked.map(a => a.id === docId ? { ...a, seen: true } : a),
    }));
  },
}));
