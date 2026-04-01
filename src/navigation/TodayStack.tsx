import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TodayStackParamList } from '../types/navigation';
import TodayScreen from '../screens/today/TodayScreen';
import HabitDetailScreen from '../screens/today/HabitDetailScreen';
import { COLORS } from '../lib/constants';

const Stack = createNativeStackNavigator<TodayStackParamList>();

export default function TodayStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.bg } }}>
      <Stack.Screen name="TodayHome" component={TodayScreen} />
      <Stack.Screen name="HabitDetail" component={HabitDetailScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}
