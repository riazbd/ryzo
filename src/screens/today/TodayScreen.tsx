import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TodayStackParamList } from '../../types/navigation';
import { useHabitStore } from '../../stores/habitStore';
import { useCompletionStore } from '../../stores/completionStore';
import { useAuthStore } from '../../stores/authStore';
import { useAchievementStore } from '../../stores/achievementStore';
import GreetingHeader from '../../components/today/GreetingHeader';
import MotivationalQuote from '../../components/today/MotivationalQuote';
import HabitCard from '../../components/habits/HabitCard';
import BadHabitCard from '../../components/habits/BadHabitCard';
import ProgressRing from '../../components/ui/ProgressRing';
import { COLORS } from '../../lib/constants';
import { AchievementContext } from '../../types/achievement';
import { todayString } from '../../lib/dateUtils';

type Nav = NativeStackNavigationProp<TodayStackParamList, 'TodayHome'>;

export default function TodayScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const user = useAuthStore(s => s.user);
  const getDueToday = useHabitStore(s => s.getDueToday);
  const isCompletedToday = useCompletionStore(s => s.isCompletedToday);
  const markComplete = useCompletionStore(s => s.markComplete);
  const unmarkComplete = useCompletionStore(s => s.unmarkComplete);
  const logUrge = useCompletionStore(s => s.logUrge);
  const logRelapse = useCompletionStore(s => s.logRelapse);
  const checkAndAward = useAchievementStore(s => s.checkAndAward);
  const habits = useHabitStore(s => s.habits);
  const completions = useCompletionStore(s => s.completions);
  const unlocked = useAchievementStore(s => s.unlocked);
  const urgeEventsRef = React.useRef<any[]>([]);

  const dueToday = getDueToday();
  const goodHabits = dueToday.filter(h => h.type === 'good');
  const badHabits = dueToday.filter(h => h.type === 'bad');

  const completedCount = goodHabits.filter(h => isCompletedToday(h.id)).length;
  const totalGood = goodHabits.length;
  const progress = totalGood > 0 ? completedCount / totalGood : 0;

  const handleComplete = useCallback(async (habitId: string) => {
    if (!user) return;
    await markComplete(user.uid, habitId);
    const context: AchievementContext = {
      habits,
      completions,
      urgeEvents: urgeEventsRef.current,
      relapses: [],
      unlockedIds: unlocked.map(a => a.id),
      today: todayString(),
    };
    checkAndAward(user.uid, context);
  }, [user, habits, completions, unlocked]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <GreetingHeader />

      <View style={styles.progressSection}>
        <ProgressRing
          progress={progress}
          size={130}
          strokeWidth={12}
          color={progress === 1 ? COLORS.green : COLORS.primary}
          label={`${completedCount}/${totalGood}`}
          sublabel="today"
        />
        <View style={styles.progressText}>
          <Text style={styles.progressTitle}>
            {progress === 0 ? "Let's go!" : progress < 0.5 ? 'Good start!' : progress < 1 ? 'Almost there!' : 'Perfect day! 🎉'}
          </Text>
          <Text style={styles.progressSub}>{completedCount} of {totalGood} habits done</Text>
        </View>
      </View>

      <MotivationalQuote />

      {goodHabits.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Good Habits</Text>
          {goodHabits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              completed={isCompletedToday(habit.id)}
              onComplete={() => handleComplete(habit.id)}
              onPress={() => navigation.navigate('HabitDetail', { habitId: habit.id })}
            />
          ))}
        </View>
      )}

      {badHabits.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quit Tracking</Text>
          {badHabits.map(habit => (
            <BadHabitCard
              key={habit.id}
              habit={habit}
              onLogUrge={(intensity, trigger, resisted) => {
                if (user) logUrge(user.uid, habit.id, intensity, trigger, resisted);
              }}
              onRelapse={(note) => {
                if (user) logRelapse(user.uid, habit.id, note, habit.stats.daysClean);
              }}
              onPress={() => navigation.navigate('HabitDetail', { habitId: habit.id })}
            />
          ))}
        </View>
      )}

      {dueToday.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🌱</Text>
          <Text style={styles.emptyTitle}>No habits yet</Text>
          <Text style={styles.emptyText}>Add your first habit in the Habits tab</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 20, gap: 20 },
  progressSection: { flexDirection: 'row', alignItems: 'center', gap: 20, backgroundColor: COLORS.card, borderRadius: 20, padding: 20, borderWidth: StyleSheet.hairlineWidth, borderColor: COLORS.muted },
  progressText: { flex: 1, gap: 4 },
  progressTitle: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '700' },
  progressSub: { color: COLORS.textSecondary, fontSize: 14 },
  section: { gap: 4 },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  empty: { alignItems: 'center', gap: 8, paddingVertical: 40 },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '600' },
  emptyText: { color: COLORS.textSecondary, fontSize: 14 },
});
