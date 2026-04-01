import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../lib/constants';

export default function NotificationSettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [habitReminders, setHabitReminders] = useState(true);
  const [streakAlerts, setStreakAlerts] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.group}>
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>Habit Reminders</Text>
              <Text style={styles.rowDesc}>Daily reminders for each habit at your set time</Text>
            </View>
            <Switch
              value={habitReminders}
              onValueChange={setHabitReminders}
              trackColor={{ false: COLORS.muted, true: COLORS.primary }}
              thumbColor="#fff"
            />
          </View>
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>Streak Alerts</Text>
              <Text style={styles.rowDesc}>Alert when a streak is at risk of breaking</Text>
            </View>
            <Switch
              value={streakAlerts}
              onValueChange={setStreakAlerts}
              trackColor={{ false: COLORS.muted, true: COLORS.primary }}
              thumbColor="#fff"
            />
          </View>
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>Weekly Summary</Text>
              <Text style={styles.rowDesc}>Your weekly progress report every Sunday</Text>
            </View>
            <Switch
              value={weeklySummary}
              onValueChange={setWeeklySummary}
              trackColor={{ false: COLORS.muted, true: COLORS.primary }}
              thumbColor="#fff"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14 },
  title: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '600' },
  content: { padding: 20, gap: 16 },
  group: { backgroundColor: COLORS.card, borderRadius: 14, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: COLORS.muted },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.muted, gap: 12 },
  rowText: { flex: 1, gap: 3 },
  rowLabel: { color: COLORS.textPrimary, fontSize: 15 },
  rowDesc: { color: COLORS.textMuted, fontSize: 12 },
});
