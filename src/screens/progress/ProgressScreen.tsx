import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProgressStackParamList } from '../../types/navigation';
import { useHabitStore } from '../../stores/habitStore';
import { useCompletionStore } from '../../stores/completionStore';
import { useAchievementStore } from '../../stores/achievementStore';
import { COLORS } from '../../lib/constants';
import { ACHIEVEMENT_DEFINITIONS } from '../../config/achievements';
import ProgressRing from '../../components/ui/ProgressRing';
import { Ionicons } from '@expo/vector-icons';
import { format, subDays } from 'date-fns';
import { getCompletionRate } from '../../lib/streakCalculator';
import { todayString } from '../../lib/dateUtils';

type Nav = NativeStackNavigationProp<ProgressStackParamList, 'ProgressHome'>;

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const habits = useHabitStore(s => s.habits.filter(h => !h.archivedAt));
  const completions = useCompletionStore(s => s.completions);
  const unlocked = useAchievementStore(s => s.unlocked);
  const [period, setPeriod] = useState<7 | 30 | 365>(7);

  const today = todayString();
  const goodHabits = habits.filter(h => h.type === 'good');

  // Overall completion rate
  const allDates = completions.map(c => c.date);
  const overallRate = goodHabits.length > 0
    ? goodHabits.reduce((sum, h) => {
        const habitDates = completions.filter(c => c.habitId === h.id).map(c => c.date);
        return sum + getCompletionRate(habitDates, period, today);
      }, 0) / goodHabits.length
    : 0;

  // Weekly bar data (last 7 days)
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const date = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd');
    const count = completions.filter(c => c.date === date).length;
    return { date, count, label: format(subDays(new Date(), 6 - i), 'EEE') };
  });
  const maxCount = Math.max(...last7.map(d => d.count), 1);

  // Top streaks
  const topStreaks = [...goodHabits]
    .sort((a, b) => b.stats.currentStreak - a.stats.currentStreak)
    .slice(0, 5);

  // Recent achievements
  const recentAchievements = unlocked
    .filter(a => !a.seen)
    .slice(0, 3);
  const totalUnlocked = unlocked.length;
  const totalAchievements = ACHIEVEMENT_DEFINITIONS.length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Progress</Text>

      {/* Period selector */}
      <View style={styles.periodRow}>
        {([7, 30, 365] as const).map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.periodBtn, period === p && styles.periodBtnActive]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
              {p === 7 ? '7d' : p === 30 ? '30d' : '1y'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Completion rate */}
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>Completion Rate</Text>
            <Text style={styles.cardSub}>Last {period} days average</Text>
          </View>
          <ProgressRing
            progress={overallRate}
            size={80}
            strokeWidth={8}
            color={COLORS.primary}
            label={`${Math.round(overallRate * 100)}%`}
          />
        </View>
      </View>

      {/* Weekly bar chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Last 7 Days</Text>
        <View style={styles.barChart}>
          {last7.map((d) => (
            <View key={d.date} style={styles.barCol}>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: Math.max((d.count / maxCount) * 80, d.count > 0 ? 8 : 0),
                      backgroundColor: d.count > 0 ? COLORS.primary : COLORS.muted,
                    },
                  ]}
                />
              </View>
              <Text style={styles.barLabel}>{d.label}</Text>
              {d.count > 0 && <Text style={styles.barCount}>{d.count}</Text>}
            </View>
          ))}
        </View>
      </View>

      {/* Streaks leaderboard */}
      {topStreaks.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Top Streaks 🔥</Text>
          {topStreaks.map((h, i) => (
            <View key={h.id} style={styles.streakRow}>
              <Text style={styles.streakRank}>#{i + 1}</Text>
              <Text style={styles.streakName} numberOfLines={1}>{h.name}</Text>
              <Text style={styles.streakCount}>{h.stats.currentStreak}d</Text>
            </View>
          ))}
        </View>
      )}

      {/* Achievements preview */}
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>Achievements</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Achievements')}>
            <Text style={styles.seeAll}>See all →</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.achCount}>{totalUnlocked} / {totalAchievements} unlocked</Text>
        <View style={styles.achProgress}>
          <View style={[styles.achProgressFill, { width: `${(totalUnlocked / totalAchievements) * 100}%` as any }]} />
        </View>
        <View style={styles.achGrid}>
          {ACHIEVEMENT_DEFINITIONS.slice(0, 6).map(def => {
            const isUnlocked = unlocked.some(a => a.id === def.id);
            return (
              <View key={def.id} style={[styles.achBadge, !isUnlocked && styles.achBadgeLocked]}>
                <Ionicons name={def.icon as any} size={22} color={isUnlocked ? def.color : COLORS.textMuted} />
                <Text style={[styles.achBadgeLabel, !isUnlocked && styles.achBadgeLabelLocked]} numberOfLines={1}>{def.title}</Text>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 20, gap: 16 },
  title: { color: COLORS.textPrimary, fontSize: 28, fontWeight: '700' },
  periodRow: { flexDirection: 'row', gap: 8 },
  periodBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.muted },
  periodBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  periodText: { color: COLORS.textMuted, fontSize: 13, fontWeight: '500' },
  periodTextActive: { color: '#fff', fontWeight: '600' },
  card: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, gap: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: COLORS.muted },
  cardRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '700' },
  cardSub: { color: COLORS.textSecondary, fontSize: 13 },
  cardText: { flex: 1, gap: 4 },
  seeAll: { color: COLORS.primary, fontSize: 13 },
  barChart: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, height: 110 },
  barCol: { flex: 1, alignItems: 'center', gap: 4 },
  barWrapper: { flex: 1, justifyContent: 'flex-end', width: '100%', alignItems: 'center' },
  bar: { width: '100%', borderRadius: 4, minWidth: 8 },
  barLabel: { color: COLORS.textMuted, fontSize: 10 },
  barCount: { color: COLORS.textSecondary, fontSize: 10 },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.muted },
  streakRank: { color: COLORS.textMuted, fontSize: 12, width: 24 },
  streakName: { flex: 1, color: COLORS.textPrimary, fontSize: 14 },
  streakCount: { color: COLORS.amber, fontSize: 14, fontWeight: '700' },
  achCount: { color: COLORS.textSecondary, fontSize: 13 },
  achProgress: { height: 6, backgroundColor: COLORS.muted, borderRadius: 3, overflow: 'hidden' },
  achProgressFill: { height: '100%', backgroundColor: COLORS.violet, borderRadius: 3 },
  achGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  achBadge: { width: '30%', alignItems: 'center', gap: 4, backgroundColor: COLORS.bg, borderRadius: 12, padding: 10, borderWidth: 1, borderColor: COLORS.muted },
  achBadgeLocked: { opacity: 0.5 },
  achBadgeLabel: { color: COLORS.textSecondary, fontSize: 10, textAlign: 'center' },
  achBadgeLabelLocked: { color: COLORS.textMuted },
});
