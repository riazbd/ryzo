import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../types/navigation';
import OnboardingGoalScreen from '../screens/onboarding/OnboardingGoalScreen';
import OnboardingFirstHabitScreen from '../screens/onboarding/OnboardingFirstHabitScreen';
import OnboardingNotificationsScreen from '../screens/onboarding/OnboardingNotificationsScreen';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OnboardingGoal" component={OnboardingGoalScreen} />
      <Stack.Screen name="OnboardingFirstHabit" component={OnboardingFirstHabitScreen} />
      <Stack.Screen name="OnboardingNotifications" component={OnboardingNotificationsScreen} />
    </Stack.Navigator>
  );
}
