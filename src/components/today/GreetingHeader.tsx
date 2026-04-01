import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { format } from 'date-fns';
import { getGreeting } from '../../lib/dateUtils';
import { COLORS } from '../../lib/constants';
import { useAuthStore } from '../../stores/authStore';

export default function GreetingHeader() {
  const profile = useAuthStore(s => s.userProfile);
  const firstName = profile?.displayName?.split(' ')[0] ?? 'there';
  const today = format(new Date(), 'EEEE, MMMM d');

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>{getGreeting()}, {firstName} 👋</Text>
      <Text style={styles.date}>{today}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 2, marginBottom: 4 },
  greeting: { color: COLORS.textPrimary, fontSize: 26, fontWeight: '700' },
  date: { color: COLORS.textSecondary, fontSize: 14 },
});
