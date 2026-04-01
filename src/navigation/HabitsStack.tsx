import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HabitsStackParamList } from '../types/navigation';
import HabitsScreen from '../screens/habits/HabitsScreen';
import AddHabitScreen from '../screens/habits/AddHabitScreen';
import EditHabitScreen from '../screens/habits/EditHabitScreen';
import { COLORS } from '../lib/constants';

const Stack = createNativeStackNavigator<HabitsStackParamList>();

export default function HabitsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.bg } }}>
      <Stack.Screen name="HabitsHome" component={HabitsScreen} />
      <Stack.Screen name="AddHabit" component={AddHabitScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="EditHabit" component={EditHabitScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}
