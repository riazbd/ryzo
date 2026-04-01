import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../types/navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../lib/constants';
import Button from '../../components/ui/Button';
import { useHabitStore } from '../../stores/habitStore';
import { useAuthStore } from '../../stores/authStore';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingFirstHabit'>;

const SUGGESTIONS = [
  { name: 'Morning Meditation', icon: 'meditate', color: '#a78bfa', type: 'good' as const },
  { name: 'Daily Exercise', icon: 'fitness', color: '#22c55e', type: 'good' as const },
  { name: 'Read for 20 min', icon: 'book', color: '#6366f1', type: 'good' as const },
  { name: 'Drink 8 glasses of water', icon: 'water', color: '#38bdf8', type: 'good' as const },
  { name: 'No social media before noon', icon: 'phone', color: '#f59e0b', type: 'bad' as const },
  { name: 'No smoking', icon: 'smoke', color: '#f43f5e', type: 'bad' as const },
];

export default function OnboardingFirstHabitScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const user = useAuthStore(s => s.user);
  const addHabit = useHabitStore(s => s.addHabit);
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggle = (name: string) => {
    setSelected(s => s.includes(name) ? s.filter(n => n !== name) : [...s, name]);
  };

  const handleContinue = async () => {
    if (!user) return;
    if (selected.length === 0) {
      navigation.navigate('OnboardingNotifications');
      return;
    }
    setLoading(true);
    try {
      for (const name of selected) {
        const sug = SUGGESTIONS.find(s => s.name === name)!;
        await addHabit(user.uid, {
          name: sug.name,
          description: '',
          type: sug.type,
          frequency: 'daily',
          categoryId: 'health',
          color: sug.color,
          icon: sug.icon,
          targetDaysPerWeek: 7,
          reminderTime: null,
          reminderDays: [],
          order: Date.now(),
        });
      }
      navigation.navigate('OnboardingNotifications');
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.step}><Text style={styles.stepText}>2 of 3</Text></View>
      <Text style={styles.title}>Pick your first habits</Text>
      <Text style={styles.subtitle}>Select a few to start. You can add more later.</Text>

      <View style={styles.suggestions}>
        {SUGGESTIONS.map(s => {
          const isSelected = selected.includes(s.name);
          return (
            <TouchableOpacity
              key={s.name}
              style={[styles.chip, isSelected && { backgroundColor: s.color + '22', borderColor: s.color }]}
              onPress={() => toggle(s.name)}
            >
              <View style={[styles.chipDot, { backgroundColor: s.color }]} />
              <Text style={[styles.chipText, isSelected && { color: s.color }]}>{s.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.bottom}>
        <TouchableOpacity onPress={() => navigation.navigate('OnboardingNotifications')}>
          <Text style={styles.skip}>Skip for now</Text>
        </TouchableOpacity>
        <Button
          title={selected.length > 0 ? `Add ${selected.length} habit${selected.length > 1 ? 's' : ''} →` : 'Continue →'}
          onPress={handleContinue}
          loading={loading}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  step: { marginBottom: 24 },
  stepText: { color: COLORS.textMuted, fontSize: 13 },
  title: { color: COLORS.textPrimary, fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { color: COLORS.textSecondary, fontSize: 15, marginBottom: 28 },
  suggestions: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 50, backgroundColor: COLORS.card, borderWidth: 1.5, borderColor: COLORS.muted },
  chipDot: { width: 8, height: 8, borderRadius: 4 },
  chipText: { color: COLORS.textSecondary, fontSize: 14 },
  bottom: { gap: 12 },
  skip: { color: COLORS.textMuted, fontSize: 14, textAlign: 'center' },
});
