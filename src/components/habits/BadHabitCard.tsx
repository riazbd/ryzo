import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Habit } from '../../types/habit';
import { COLORS, BAD_HABIT_MILESTONES } from '../../lib/constants';
import { HABIT_ICONS } from '../../config/icons';
import { differenceInCalendarDays, parseISO } from 'date-fns';

interface BadHabitCardProps {
  habit: Habit;
  onLogUrge: (intensity: number, trigger: string | null, resisted: boolean) => void;
  onRelapse: (note: string | null) => void;
  onPress?: () => void;
}

export default function BadHabitCard({ habit, onLogUrge, onRelapse, onPress }: BadHabitCardProps) {
  const [urgeModal, setUrgeModal] = useState(false);
  const [relapseModal, setRelapseModal] = useState(false);
  const [intensity, setIntensity] = useState(3);
  const [trigger, setTrigger] = useState('');
  const [relapseNote, setRelapseNote] = useState('');

  const daysClean = habit.stats.cleanSince
    ? differenceInCalendarDays(new Date(), parseISO(habit.stats.cleanSince))
    : habit.stats.daysClean;

  const iconDef = HABIT_ICONS.find(i => i.key === habit.icon);
  const iconName = iconDef?.name ?? 'ban';

  const nextMilestone = BAD_HABIT_MILESTONES.find(m => m > daysClean);

  const handleUrgeSubmit = () => {
    onLogUrge(intensity, trigger || null, true);
    setUrgeModal(false);
    setTrigger('');
    setIntensity(3);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleRelapseConfirm = () => {
    onRelapse(relapseNote || null);
    setRelapseModal(false);
    setRelapseNote('');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  return (
    <>
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: habit.color + '22' }]}>
            <Ionicons name={iconName as any} size={20} color={habit.color} />
          </View>
          <View style={styles.nameCol}>
            <Text style={styles.name}>{habit.name}</Text>
            {nextMilestone && (
              <Text style={styles.nextMilestone}>{nextMilestone - daysClean}d to {nextMilestone}d milestone</Text>
            )}
          </View>
        </View>

        <View style={styles.daysRow}>
          <Text style={styles.daysNum}>{daysClean}</Text>
          <Text style={styles.daysLabel}>days clean</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.actionBtn, styles.urgeBtn]} onPress={() => setUrgeModal(true)}>
            <Ionicons name="hand-left-outline" size={16} color={COLORS.amber} />
            <Text style={[styles.actionText, { color: COLORS.amber }]}>Log Urge</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.relapseBtn]} onPress={() => setRelapseModal(true)}>
            <Ionicons name="refresh-outline" size={16} color={COLORS.rose} />
            <Text style={[styles.actionText, { color: COLORS.rose }]}>Relapse</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      {/* Urge Modal */}
      <Modal visible={urgeModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>You felt an urge</Text>
            <Text style={styles.modalSubtitle}>You're doing great by logging this instead of giving in.</Text>
            <Text style={styles.modalLabel}>Intensity</Text>
            <View style={styles.intensityRow}>
              {[1, 2, 3, 4, 5].map(i => (
                <TouchableOpacity
                  key={i}
                  style={[styles.intensityBtn, intensity === i && { backgroundColor: COLORS.amber }]}
                  onPress={() => setIntensity(i)}
                >
                  <Text style={[styles.intensityText, intensity === i && { color: '#fff' }]}>{i}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.modalLabel}>What triggered it? (optional)</Text>
            <TextInput
              style={styles.textInput}
              value={trigger}
              onChangeText={setTrigger}
              placeholder="Stress, boredom, environment..."
              placeholderTextColor={COLORS.textMuted}
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setUrgeModal(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={handleUrgeSubmit}>
                <Text style={styles.confirmText}>I Resisted! 💪</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Relapse Modal */}
      <Modal visible={relapseModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>It's okay. Begin again.</Text>
            <Text style={styles.modalSubtitle}>
              Setbacks are part of the journey. Your {daysClean} days of progress matter — they're data, not failure. Let's reset with kindness and keep going.
            </Text>
            <Text style={styles.modalLabel}>Add a note (optional)</Text>
            <TextInput
              style={styles.textInput}
              value={relapseNote}
              onChangeText={setRelapseNote}
              placeholder="What happened? What will you do differently?"
              placeholderTextColor={COLORS.textMuted}
              multiline
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setRelapseModal(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.confirmBtn, { backgroundColor: COLORS.rose + '22' }]} onPress={handleRelapseConfirm}>
                <Text style={[styles.confirmText, { color: COLORS.rose }]}>Reset & Continue</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.muted,
    gap: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconCircle: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  nameCol: { flex: 1, gap: 2 },
  name: { color: COLORS.textPrimary, fontSize: 15, fontWeight: '600' },
  nextMilestone: { color: COLORS.textMuted, fontSize: 12 },
  daysRow: { alignItems: 'center' },
  daysNum: { color: COLORS.textPrimary, fontSize: 52, fontWeight: '800', lineHeight: 58 },
  daysLabel: { color: COLORS.textSecondary, fontSize: 13 },
  actions: { flexDirection: 'row', gap: 10 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 40, borderRadius: 10 },
  urgeBtn: { backgroundColor: COLORS.amber + '18' },
  relapseBtn: { backgroundColor: COLORS.rose + '18' },
  actionText: { fontSize: 13, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: '#000000aa', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: COLORS.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 12 },
  modalTitle: { color: COLORS.textPrimary, fontSize: 20, fontWeight: '700' },
  modalSubtitle: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22 },
  modalLabel: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '500' },
  intensityRow: { flexDirection: 'row', gap: 8 },
  intensityBtn: { flex: 1, height: 40, borderRadius: 10, backgroundColor: COLORS.muted, alignItems: 'center', justifyContent: 'center' },
  intensityText: { color: COLORS.textSecondary, fontWeight: '600' },
  textInput: {
    backgroundColor: COLORS.bg,
    borderRadius: 12,
    padding: 12,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.muted,
    fontSize: 14,
  },
  modalBtns: { flexDirection: 'row', gap: 10, marginTop: 4 },
  cancelBtn: { flex: 1, height: 44, borderRadius: 12, backgroundColor: COLORS.muted, alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: COLORS.textSecondary, fontWeight: '600' },
  confirmBtn: { flex: 1, height: 44, borderRadius: 12, backgroundColor: COLORS.green + '22', alignItems: 'center', justifyContent: 'center' },
  confirmText: { color: COLORS.green, fontWeight: '600' },
});
