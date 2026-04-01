export interface UserPreferences {
  theme: 'dark' | 'light' | 'system';
  notificationsEnabled: boolean;
  weeklyReviewDay: number;
  motivationalQuotes: boolean;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  createdAt: string;
  onboardingComplete: boolean;
  fcmToken: string | null;
  preferences: UserPreferences;
}
