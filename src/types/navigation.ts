import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Onboarding: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  ForgotPassword: { email?: string };
};

export type OnboardingStackParamList = {
  OnboardingGoal: undefined;
  OnboardingFirstHabit: undefined;
  OnboardingNotifications: undefined;
};

export type MainTabParamList = {
  Today: undefined;
  Habits: undefined;
  Progress: undefined;
  Profile: undefined;
};

export type TodayStackParamList = {
  TodayHome: undefined;
  HabitDetail: { habitId: string };
};

export type HabitsStackParamList = {
  HabitsHome: undefined;
  AddHabit: undefined;
  EditHabit: { habitId: string };
};

export type ProgressStackParamList = {
  ProgressHome: undefined;
  Achievements: undefined;
};

export type ProfileStackParamList = {
  ProfileHome: undefined;
  NotificationSettings: undefined;
  Appearance: undefined;
};

export type TodayScreenProps = NativeStackScreenProps<TodayStackParamList, 'TodayHome'>;
export type HabitDetailScreenProps = NativeStackScreenProps<TodayStackParamList, 'HabitDetail'>;
export type AddHabitScreenProps = NativeStackScreenProps<HabitsStackParamList, 'AddHabit'>;
export type EditHabitScreenProps = NativeStackScreenProps<HabitsStackParamList, 'EditHabit'>;
