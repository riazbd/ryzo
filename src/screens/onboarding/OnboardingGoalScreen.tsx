import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../types/navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../lib/constants';
import Button from '../../components/ui/Button';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingGoal'>;

const GOALS = [
  { id: 'build', emoji: '🌱', title: 'Build good habits', desc: 'Create positive routines that stick' },
  { id: 'quit', emoji: '💪', title: 'Quit bad habits', desc: 'Break free from things holding you back' },
  { id: 'both', emoji: '🚀', title: 'Both!', desc: 'Transform every area of my life' },
];

export default function OnboardingGoalScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState('both');

  return (
    <View style={[styles.container, { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.step}><Text style={styles.stepText}>1 of 3</Text></View>
      <Text style={styles.title}>What's your main goal?</Text>
      <Text style={styles.subtitle}>We'll tailor your experience to what matters most.</Text>

      <View style={styles.goals}>
        {GOALS.map(g => (
          <TouchableOpacity
            key={g.id}
            style={[styles.goalCard, selected === g.id && styles.goalCardSelected]}
            onPress={() => setSelected(g.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.goalEmoji}>{g.emoji}</Text>
            <View style={styles.goalText}>
              <Text style={[styles.goalTitle, selected === g.id && styles.goalTitleSelected]}>{g.title}</Text>
              <Text style={styles.goalDesc}>{g.desc}</Text>
            </View>
            {selected === g.id && (
              <View style={styles.checkCircle}>
                <Text style={styles.check}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <Button title="Continue →" onPress={() => navigation.navigate('OnboardingFirstHabit')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  step: { marginBottom: 24 },
  stepText: { color: COLORS.textMuted, fontSize: 13 },
  title: { color: COLORS.textPrimary, fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { color: COLORS.textSecondary, fontSize: 15, marginBottom: 32 },
  goals: { flex: 1, gap: 12 },
  goalCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 16, padding: 16, gap: 14, borderWidth: 2, borderColor: COLORS.muted },
  goalCardSelected: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '11' },
  goalEmoji: { fontSize: 28 },
  goalText: { flex: 1, gap: 3 },
  goalTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '600' },
  goalTitleSelected: { color: COLORS.primary },
  goalDesc: { color: COLORS.textSecondary, fontSize: 13 },
  checkCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  check: { color: '#fff', fontSize: 13, fontWeight: '700' },
});
