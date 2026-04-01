import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProgressStackParamList } from '../types/navigation';
import ProgressScreen from '../screens/progress/ProgressScreen';
import AchievementsScreen from '../screens/progress/AchievementsScreen';
import { COLORS } from '../lib/constants';

const Stack = createNativeStackNavigator<ProgressStackParamList>();

export default function ProgressStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.bg } }}>
      <Stack.Screen name="ProgressHome" component={ProgressScreen} />
      <Stack.Screen name="Achievements" component={AchievementsScreen} />
    </Stack.Navigator>
  );
}
