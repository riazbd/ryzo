import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Switch, TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useHabitStore } from '../../stores/habitStore';
import { useAuthStore } from '../../stores/authStore';
import { COLORS } from '../../lib/constants';
import { CATEGORIES } from '../../config/categories';
import { HABIT_ICONS, HABIT_COLORS } from '../../config/icons';
import { HabitType, HabitFrequency } from '../../types/habit';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function AddHabitScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const user = useAuthStore(s => s.user);
  const addHabit = useHabitStore(s => s.addHabit);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<HabitType>('good');
  const [frequency, setFrequency] = useState<HabitFrequency>('daily');
  const [categoryId, setCategoryId] = useState('health');
  const [color, setColor] = useState<string>(COLORS.primary);
  const [icon, setIcon] = useState('heart');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Name required', 'Please enter a name for your habit.');
      return;
    }
    if (!user) return;
    setLoading(true);
    try {
      await addHabit(user.uid, {
        name: name.trim(),
        description: description.trim(),
        type,
        frequency,
        categoryId,
        color,
        icon,
        targetDaysPerWeek: frequency === 'weekly' ? 5 : 7,
        reminderTime: null,
        reminderDays: [],
        order: Date.now(),
      });
      navigation.goBack();
    } catch (err: any) {
      Alert.alert('Error', err.message ?? 'Failed to save habit.');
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
        <Text style={styles.topTitle}>New Habit</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Habit type */}
        <View style={styles.typeRow}>
          {(['good', 'bad'] as HabitType[]).map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.typeBtn, type === t && styles.typeBtnActive]}
              onPress={() => setType(t)}
            >
              <Text style={[styles.typeBtnText, type === t && styles.typeBtnTextActive]}>
                {t === 'good' ? '✅ Build Habit' : '🚫 Quit Habit'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Habit Name"
          value={name}
          onChangeText={setName}
          placeholder={type === 'good' ? 'e.g. Morning Meditation' : 'e.g. Stop Smoking'}
          autoFocus
        />

        <Input
          label="Description (optional)"
          value={description}
          onChangeText={setDescription}
          placeholder="What's your motivation?"
          multiline
          style={{ height: 72, paddingTop: 8 }}
        />

        {type === 'good' && (
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Frequency</Text>
            <View style={styles.freqRow}>
              {(['daily', 'weekly'] as HabitFrequency[]).map(f => (
                <TouchableOpacity
                  key={f}
                  style={[styles.freqBtn, frequency === f && styles.freqBtnActive]}
                  onPress={() => setFrequency(f)}
                >
                  <Text style={[styles.freqText, frequency === f && styles.freqTextActive]}>
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.chipRow}>
              {CATEGORIES.map(cat => (
                <TouchableOpacity
                  key={cat.id}
                  style={[styles.chip, categoryId === cat.id && { backgroundColor: cat.color + '33', borderColor: cat.color }]}
                  onPress={() => setCategoryId(cat.id)}
                >
                  <Text style={styles.chipText}>{cat.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Color</Text>
          <View style={styles.colorRow}>
            {HABIT_COLORS.map(c => (
              <TouchableOpacity
                key={c}
                style={[styles.colorDot, { backgroundColor: c }, color === c && styles.colorDotSelected]}
                onPress={() => setColor(c)}
              />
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

        <Button title="Save Habit" onPress={handleSave} loading={loading} style={{ marginTop: 8 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.muted },
  topTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '600' },
  content: { padding: 20, gap: 18, paddingBottom: 40 },
  typeRow: { flexDirection: 'row', gap: 10 },
  typeBtn: { flex: 1, height: 42, borderRadius: 12, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.muted },
  typeBtnActive: { backgroundColor: COLORS.primary + '22', borderColor: COLORS.primary },
  typeBtnText: { color: COLORS.textMuted, fontSize: 13, fontWeight: '500' },
  typeBtnTextActive: { color: COLORS.primary, fontWeight: '600' },
  field: { gap: 8 },
  fieldLabel: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '500' },
  freqRow: { flexDirection: 'row', gap: 10 },
  freqBtn: { flex: 1, height: 38, borderRadius: 10, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.muted },
  freqBtnActive: { backgroundColor: COLORS.primary + '22', borderColor: COLORS.primary },
  freqText: { color: COLORS.textMuted, fontSize: 13 },
  freqTextActive: { color: COLORS.primary, fontWeight: '600' },
  chipRow: { flexDirection: 'row', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.muted },
  chipText: { color: COLORS.textSecondary, fontSize: 13 },
  colorRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  colorDot: { width: 32, height: 32, borderRadius: 16 },
  colorDotSelected: { borderWidth: 3, borderColor: '#fff' },
  iconRow: { flexDirection: 'row', gap: 8 },
  iconBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.muted },
});
