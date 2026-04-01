import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HabitsStackParamList } from '../../types/navigation';
import { useHabitStore } from '../../stores/habitStore';
import { useAuthStore } from '../../stores/authStore';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../lib/constants';
import { Habit } from '../../types/habit';
import { HABIT_ICONS } from '../../config/icons';

type Nav = NativeStackNavigationProp<HabitsStackParamList, 'HabitsHome'>;

function HabitRow({ habit, onEdit, onDelete }: { habit: Habit; onEdit: () => void; onDelete: () => void }) {
  const iconDef = HABIT_ICONS.find(i => i.key === habit.icon);
  const iconName = iconDef?.name ?? 'star';

  return (
    <View style={styles.row}>
      <View style={[styles.rowIcon, { backgroundColor: habit.color + '22' }]}>
        <Ionicons name={iconName as any} size={18} color={habit.color} />
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowName}>{habit.name}</Text>
        <Text style={styles.rowMeta}>
          {habit.type === 'good' ? `${habit.frequency} · ${habit.stats.currentStreak}🔥` : `${habit.stats.daysClean}d clean`}
        </Text>
      </View>
      <TouchableOpacity onPress={onEdit} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} style={styles.rowAction}>
        <Ionicons name="pencil-outline" size={18} color={COLORS.textMuted} />
      </TouchableOpacity>
      <TouchableOpacity onPress={onDelete} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} style={styles.rowAction}>
        <Ionicons name="trash-outline" size={18} color={COLORS.rose} />
      </TouchableOpacity>
    </View>
  );
}

export default function HabitsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const user = useAuthStore(s => s.user);
  const habits = useHabitStore(s => s.habits);
  const deleteHabit = useHabitStore(s => s.deleteHabit);
  const [tab, setTab] = useState<'good' | 'bad'>('good');

  const filtered = habits.filter(h => h.type === tab && !h.archivedAt);

  const handleDelete = (id: string, name: string) => {
    Alert.alert('Delete Habit', `Delete "${name}"? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => user && deleteHabit(user.uid, id) },
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>My Habits</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddHabit')}>
          <Ionicons name="add" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        {(['good', 'bad'] as const).map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === t && styles.tabActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t === 'good' ? '✅ Good Habits' : '🚫 Quit Tracking'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={h => h.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <HabitRow
            habit={item}
            onEdit={() => navigation.navigate('EditHabit', { habitId: item.id })}
            onDelete={() => handleDelete(item.id, item.name)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>{tab === 'good' ? '🌱' : '💪'}</Text>
            <Text style={styles.emptyTitle}>No habits yet</Text>
            <Text style={styles.emptyText}>
              {tab === 'good' ? 'Add a habit you want to build' : 'Add a habit you want to quit'}
            </Text>
            <TouchableOpacity style={styles.emptyBtn} onPress={() => navigation.navigate('AddHabit')}>
              <Text style={styles.emptyBtnText}>+ Add Habit</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: COLORS.textPrimary, fontSize: 28, fontWeight: '700' },
  addBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  tabs: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 12, backgroundColor: COLORS.card, borderRadius: 12, padding: 4 },
  tab: { flex: 1, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { color: COLORS.textMuted, fontSize: 13, fontWeight: '500' },
  tabTextActive: { color: '#fff', fontWeight: '600' },
  list: { paddingHorizontal: 20, paddingBottom: 40 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 8, gap: 10, borderWidth: StyleSheet.hairlineWidth, borderColor: COLORS.muted },
  rowIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowContent: { flex: 1, gap: 3 },
  rowName: { color: COLORS.textPrimary, fontSize: 15, fontWeight: '600' },
  rowMeta: { color: COLORS.textMuted, fontSize: 12 },
  rowAction: { padding: 4 },
  empty: { alignItems: 'center', gap: 8, paddingVertical: 60 },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '600' },
  emptyText: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center' },
  emptyBtn: { backgroundColor: COLORS.primary, borderRadius: 12, paddingHorizontal: 20, paddingVertical: 10, marginTop: 8 },
  emptyBtnText: { color: '#fff', fontWeight: '600' },
});
