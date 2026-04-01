import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withSequence } from 'react-native-reanimated';
import { Habit } from '../../types/habit';
import { COLORS } from '../../lib/constants';
import { HABIT_ICONS } from '../../config/icons';

interface HabitCardProps {
  habit: Habit;
  completed: boolean;
  onComplete: () => void;
  onPress?: () => void;
}

export default function HabitCard({ habit, completed, onComplete, onPress }: HabitCardProps) {
  const scale = useSharedValue(1);

  const iconDef = HABIT_ICONS.find(i => i.key === habit.icon);
  const iconName = iconDef?.name ?? 'star';

  const handleComplete = async () => {
    if (completed) return;
    scale.value = withSequence(withSpring(0.85), withSpring(1.05), withSpring(1));
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onComplete();
  };

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={[styles.card, animStyle, completed && styles.cardCompleted]}>
      <TouchableOpacity style={styles.inner} onPress={onPress} activeOpacity={0.7}>
        <View style={[styles.iconCircle, { backgroundColor: habit.color + '22' }]}>
          <Ionicons name={iconName as any} size={20} color={habit.color} />
        </View>
        <View style={styles.content}>
          <Text style={[styles.name, completed && styles.nameCompleted]}>{habit.name}</Text>
          {habit.stats.currentStreak > 0 && (
            <View style={styles.streakRow}>
              <Text style={styles.streakFire}>🔥</Text>
              <Text style={styles.streakText}>{habit.stats.currentStreak} day streak</Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          style={[styles.checkBtn, completed && styles.checkBtnDone, { backgroundColor: completed ? COLORS.green : 'transparent', borderColor: completed ? COLORS.green : COLORS.muted }]}
          onPress={handleComplete}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          {completed && <Ionicons name="checkmark" size={18} color="#fff" />}
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.muted,
  },
  cardCompleted: { opacity: 0.75 },
  inner: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  iconCircle: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, gap: 4 },
  name: { color: COLORS.textPrimary, fontSize: 15, fontWeight: '600' },
  nameCompleted: { textDecorationLine: 'line-through', color: COLORS.textMuted },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  streakFire: { fontSize: 12 },
  streakText: { color: COLORS.amber, fontSize: 12, fontWeight: '500' },
  checkBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBtnDone: {},
});
