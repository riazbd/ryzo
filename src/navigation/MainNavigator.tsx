import React, { useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList } from '../types/navigation';
import TodayStack from './TodayStack';
import HabitsStack from './HabitsStack';
import ProgressStack from './ProgressStack';
import ProfileStack from './ProfileStack';
import { COLORS } from '../lib/constants';
import { useAuthStore } from '../stores/authStore';
import { useHabitStore } from '../stores/habitStore';
import { useCompletionStore } from '../stores/completionStore';
import { useAchievementStore } from '../stores/achievementStore';
import AchievementUnlockOverlay from '../components/progress/AchievementUnlockOverlay';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainNavigator() {
  const user = useAuthStore(s => s.user);
  const subscribeHabits = useHabitStore(s => s.subscribe);
  const unsubscribeHabits = useHabitStore(s => s.unsubscribe);
  const subscribeCompletions = useCompletionStore(s => s.subscribe);
  const unsubscribeCompletions = useCompletionStore(s => s.unsubscribe);
  const subscribeAchievements = useAchievementStore(s => s.subscribe);
  const unsubscribeAchievements = useAchievementStore(s => s.unsubscribe);
  const pendingUnlocks = useAchievementStore(s => s.pendingUnlocks);

  useEffect(() => {
    if (!user) return;
    subscribeHabits(user.uid);
    subscribeCompletions(user.uid);
    subscribeAchievements(user.uid);
    return () => {
      unsubscribeHabits();
      unsubscribeCompletions();
      unsubscribeAchievements();
    };
  }, [user?.uid]);

  return (
    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textMuted,
          tabBarLabelStyle: styles.tabLabel,
          tabBarIcon: ({ focused, color, size }) => {
            const icons: Record<string, [string, string]> = {
              Today: ['today', 'today-outline'],
              Habits: ['list', 'list-outline'],
              Progress: ['bar-chart', 'bar-chart-outline'],
              Profile: ['person', 'person-outline'],
            };
            const [activeIcon, inactiveIcon] = icons[route.name] ?? ['help', 'help-outline'];
            return (
              <View style={[styles.iconContainer, route.name === 'Today' && focused && styles.centerTab]}>
                <Ionicons name={(focused ? activeIcon : inactiveIcon) as any} size={size} color={color} />
              </View>
            );
          },
        })}
      >
        <Tab.Screen name="Today" component={TodayStack} />
        <Tab.Screen name="Habits" component={HabitsStack} />
        <Tab.Screen name="Progress" component={ProgressStack} />
        <Tab.Screen name="Profile" component={ProfileStack} />
      </Tab.Navigator>
      {pendingUnlocks.length > 0 && <AchievementUnlockOverlay achievement={pendingUnlocks[0]} />}
    </>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.card,
    borderTopColor: COLORS.muted,
    borderTopWidth: StyleSheet.hairlineWidth,
    height: Platform.OS === 'ios' ? 85 : 65,
    paddingBottom: Platform.OS === 'ios' ? 25 : 8,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
    borderRadius: 12,
  },
  centerTab: {
    backgroundColor: COLORS.primary + '22',
  },
});
