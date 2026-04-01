import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../types/navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../lib/constants';
import Button from '../../components/ui/Button';
import { useAuthStore } from '../../stores/authStore';
import * as Notifications from 'expo-notifications';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingNotifications'>;

export default function OnboardingNotificationsScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const setOnboardingComplete = useAuthStore(s => s.setOnboardingComplete);

  const handleEnable = async () => {
    setLoading(true);
    try {
      if (Platform.OS !== 'web') {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Notifications disabled', 'You can enable them later in Settings.');
        }
      }
    } catch {}
    await setOnboardingComplete();
    setLoading(false);
  };

  const handleSkip = async () => {
    await setOnboardingComplete();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.step}><Text style={styles.stepText}>3 of 3</Text></View>
      <Text style={styles.bigEmoji}>🔔</Text>
      <Text style={styles.title}>Stay on track</Text>
      <Text style={styles.subtitle}>
        Enable notifications to get daily habit reminders, streak alerts, and weekly progress summaries. You're 3x more likely to succeed with reminders on.
      </Text>

      <View style={styles.features}>
        {[
          { emoji: '⏰', text: 'Custom reminders for each habit' },
          { emoji: '🔥', text: 'Streak risk alerts' },
          { emoji: '📊', text: 'Weekly progress digest' },
        ].map(f => (
          <View key={f.text} style={styles.featureRow}>
            <Text style={styles.featureEmoji}>{f.emoji}</Text>
            <Text style={styles.featureText}>{f.text}</Text>
          </View>
        ))}
      </View>

      <View style={styles.bottom}>
        <Button title="Enable Notifications 🔔" onPress={handleEnable} loading={loading} />
        <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
          <Text style={styles.skipText}>Maybe later</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  step: { marginBottom: 24 },
  stepText: { color: COLORS.textMuted, fontSize: 13 },
  bigEmoji: { fontSize: 64, marginBottom: 16 },
  title: { color: COLORS.textPrimary, fontSize: 28, fontWeight: '700', marginBottom: 10 },
  subtitle: { color: COLORS.textSecondary, fontSize: 15, lineHeight: 24, marginBottom: 28 },
  features: { flex: 1, gap: 14 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featureEmoji: { fontSize: 22 },
  featureText: { color: COLORS.textSecondary, fontSize: 15 },
  bottom: { gap: 12 },
  skipBtn: { alignItems: 'center' },
  skipText: { color: COLORS.textMuted, fontSize: 14 },
});
