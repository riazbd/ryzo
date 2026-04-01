import { create } from 'zustand';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../services/firebase/config';
import {
  signIn as fbSignIn,
  signUp as fbSignUp,
  signOut as fbSignOut,
  resetPassword as fbResetPassword,
  getUserProfile,
  setOnboardingComplete as fbSetOnboarding,
  updateUserProfile,
} from '../services/firebase/authService';
import { UserProfile } from '../types/user';

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthState {
  status: AuthStatus;
  user: User | null;
  userProfile: UserProfile | null;

  initialize: () => () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  setOnboardingComplete: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  status: 'loading',
  user: null,
  userProfile: null,

  initialize: () => {
    const unsub = onAuthStateChanged(auth, async user => {
      if (user) {
        const profile = await getUserProfile(user.uid);
        set({ status: 'authenticated', user, userProfile: profile });
      } else {
        set({ status: 'unauthenticated', user: null, userProfile: null });
      }
    });
    return unsub;
  },

  signIn: async (email, password) => {
    const user = await fbSignIn(email, password);
    const profile = await getUserProfile(user.uid);
    set({ status: 'authenticated', user, userProfile: profile });
  },

  signUp: async (email, password, name) => {
    const user = await fbSignUp(email, password, name);
    const profile = await getUserProfile(user.uid);
    set({ status: 'authenticated', user, userProfile: profile });
  },

  signOut: async () => {
    await fbSignOut();
    set({ status: 'unauthenticated', user: null, userProfile: null });
  },

  resetPassword: async (email) => {
    await fbResetPassword(email);
  },

  setOnboardingComplete: async () => {
    const { user, userProfile } = get();
    if (!user) return;
    await fbSetOnboarding(user.uid);
    set({ userProfile: userProfile ? { ...userProfile, onboardingComplete: true } : null });
  },

  refreshProfile: async () => {
    const { user } = get();
    if (!user) return;
    const profile = await getUserProfile(user.uid);
    set({ userProfile: profile });
  },
}));
