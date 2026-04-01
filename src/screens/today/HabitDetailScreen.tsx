import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TodayStackParamList } from '../../types/navigation';
import { useHabitStore } from '../../stores/habitStore';
import { useCompletionStore } from '../../stores/completionStore';
import { COLORS } from '../../lib/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { HABIT_ICONS } from '../../config/icons';

type Props = NativeStackScreenProps<TodayStackParamList, 'HabitDetail'>;

export default function HabitDetailScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const habit = useHabitStore(s => s.getHabitById(route.params.habitId));
  const completions = useCompletionStore(s => s.getCompletionsForHabit(route.params.habitId));

  if (!habit) return null;

  const iconDef = HABIT_ICONS.find(i => i.key === habit.icon);
  const iconName = iconDef?.name ?? 'star';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="chevron-down" size={26} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Habit Details</Text>
        <View style={{ width: 26 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.iconCircle, { backgroundColor: habit.color + '22' }]}>
          <Ionicons name={iconName as any} size={36} color={habit.color} />
        </View>
        <Text style={styles.name}>{habit.name}</Text>
        {habit.description ? <Text style={styles.desc}>{habit.description}</Text> : null}

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{habit.stats.currentStreak}</Text>
            <Text style={styles.statLabel}>Current Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{habit.stats.bestStreak}</Text>
            <Text style={styles.statLabel}>Best Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{habit.stats.totalCompletions}</Text>
            <Text style={styles.statLabel}>Total Done</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{Math.round(habit.stats.completionRate30d * 100)}%</Text>
            <Text style={styles.statLabel}>30d Rate</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Completions</Text>
        {completions.slice(0, 10).map(c => (
          <View key={c.id} style={styles.completionRow}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.green} />
            <Text style={styles.completionDate}>{c.date}</Text>
            {c.note && <Text style={styles.completionNote}>{c.note}</Text>}
          </View>
        ))}
        {completions.length === 0 && (
          <Text style={styles.noData}>No completions yet. Start today!</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  headerTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '600' },
  content: { paddingHorizontal: 20, paddingBottom: 40, alignItems: 'center', gap: 12 },
  iconCircle: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  name: { color: COLORS.textPrimary, fontSize: 24, fontWeight: '700' },
  desc: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, width: '100%', marginTop: 8 },
  statCard: { flex: 1, minWidth: '45%', backgroundColor: COLORS.card, borderRadius: 14, padding: 14, alignItems: 'center', gap: 4, borderWidth: StyleSheet.hairlineWidth, borderColor: COLORS.muted },
  statNum: { color: COLORS.textPrimary, fontSize: 28, fontWeight: '800' },
  statLabel: { color: COLORS.textSecondary, fontSize: 12 },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, alignSelf: 'flex-start', marginTop: 8 },
  completionRow: { flexDirection: 'row', alignItems: 'center', gap: 8, width: '100%', paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.muted },
  completionDate: { color: COLORS.textPrimary, fontSize: 14 },
  completionNote: { color: COLORS.textMuted, fontSize: 13, flex: 1 },
  noData: { color: COLORS.textMuted, fontSize: 14 },
});
