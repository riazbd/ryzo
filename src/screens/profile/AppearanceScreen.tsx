import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../lib/constants';
import { useUIStore } from '../../stores/uiStore';

const THEMES = [
  { id: 'dark', label: 'Dark', emoji: '🌙' },
  { id: 'light', label: 'Light', emoji: '☀️' },
  { id: 'system', label: 'System', emoji: '📱' },
] as const;

export default function AppearanceScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { theme, setTheme } = useUIStore();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <Text style={styles.title}>Appearance</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionLabel}>Theme</Text>
        <View style={styles.group}>
          {THEMES.map(t => (
            <TouchableOpacity key={t.id} style={styles.row} onPress={() => setTheme(t.id)}>
              <Text style={styles.rowEmoji}>{t.emoji}</Text>
              <Text style={styles.rowLabel}>{t.label}</Text>
              {theme === t.id && <Ionicons name="checkmark" size={18} color={COLORS.primary} />}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14 },
  title: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '600' },
  content: { padding: 20, gap: 10 },
  sectionLabel: { color: COLORS.textMuted, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.8 },
  group: { backgroundColor: COLORS.card, borderRadius: 14, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: COLORS.muted },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.muted },
  rowEmoji: { fontSize: 20 },
  rowLabel: { flex: 1, color: COLORS.textPrimary, fontSize: 15 },
});
