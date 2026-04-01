import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HabitsStackParamList } from '../../types/navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useHabitStore } from '../../stores/habitStore';
import { useAuthStore } from '../../stores/authStore';
import { COLORS } from '../../lib/constants';
import { CATEGORIES } from '../../config/categories';
import { HABIT_ICONS, HABIT_COLORS } from '../../config/icons';
import { HabitFrequency } from '../../types/habit';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

type Props = NativeStackScreenProps<HabitsStackParamList, 'EditHabit'>;

export default function EditHabitScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const user = useAuthStore(s => s.user);
  const habit = useHabitStore(s => s.getHabitById(route.params.habitId));
  const updateHabit = useHabitStore(s => s.updateHabit);

  const [name, setName] = useState(habit?.name ?? '');
  const [description, setDescription] = useState(habit?.description ?? '');
  const [frequency, setFrequency] = useState<HabitFrequency>(habit?.frequency ?? 'daily');
  const [categoryId, setCategoryId] = useState(habit?.categoryId ?? 'health');
  const [color, setColor] = useState(habit?.color ?? COLORS.primary);
  const [icon, setIcon] = useState(habit?.icon ?? 'heart');
  const [loading, setLoading] = useState(false);

  if (!habit) return null;

  const handleSave = async () => {
    if (!name.trim() || !user) return;
    setLoading(true);
    try {
      await updateHabit(user.uid, habit.id, { name: name.trim(), description, frequency, categoryId, color, icon });
      navigation.goBack();
    } catch (err: any) {
      Alert.alert('Error', err.message ?? 'Failed to update habit.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Edit Habit</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Input label="Habit Name" value={name} onChangeText={setName} />
        <Input label="Description" value={description} onChangeText={setDescription} multiline style={{ height: 72, paddingTop: 8 }} />

        {habit.type === 'good' && (
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Frequency</Text>
            <View style={styles.freqRow}>
              {(['daily', 'weekly'] as HabitFrequency[]).map(f => (
                <TouchableOpacity
                  key={f}
                  style={[styles.freqBtn, frequency === f && { backgroundColor: COLORS.primary + '22', borderColor: COLORS.primary }]}
                  onPress={() => setFrequency(f)}
                >
                  <Text style={[styles.freqText, frequency === f && { color: COLORS.primary, fontWeight: '600' }]}>
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Color</Text>
          <View style={styles.colorRow}>
            {HABIT_COLORS.map(c => (
              <TouchableOpacity key={c} style={[styles.colorDot, { backgroundColor: c }, color === c && styles.colorDotSelected]} onPress={() => setColor(c)} />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Icon</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.iconRow}>
              {HABIT_ICONS.map(ic => (
                <TouchableOpacity
                  key={ic.key}
                  style={[styles.iconBtn, icon === ic.key && { backgroundColor: color + '33', borderColor: color }]}
                  onPress={() => setIcon(ic.key)}
                >
                  <Ionicons name={ic.name as any} size={20} color={icon === ic.key ? color : COLORS.textMuted} />
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <Button title="Save Changes" onPress={handleSave} loading={loading} style={{ marginTop: 8 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.muted },
  topTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '600' },
  content: { padding: 20, gap: 18, paddingBottom: 40 },
  field: { gap: 8 },
  fieldLabel: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '500' },
  freqRow: { flexDirection: 'row', gap: 10 },
  freqBtn: { flex: 1, height: 38, borderRadius: 10, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.muted },
  freqText: { color: COLORS.textMuted, fontSize: 13 },
  colorRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  colorDot: { width: 32, height: 32, borderRadius: 16 },
  colorDotSelected: { borderWidth: 3, borderColor: '#fff' },
  iconRow: { flexDirection: 'row', gap: 8 },
  iconBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.muted },
});
