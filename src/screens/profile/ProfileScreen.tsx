import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../types/navigation';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../stores/authStore';
import { COLORS } from '../../lib/constants';

type Nav = NativeStackNavigationProp<ProfileStackParamList, 'ProfileHome'>;

function SettingsRow({ icon, label, onPress, danger }: { icon: string; label: string; onPress: () => void; danger?: boolean }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
      <Ionicons name={icon as any} size={20} color={danger ? COLORS.rose : COLORS.textSecondary} />
      <Text style={[styles.rowLabel, danger && { color: COLORS.rose }]}>{label}</Text>
      <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const { userProfile, signOut } = useAuthStore();

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: signOut },
    ]);
  };

  const initials = userProfile?.displayName
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
      <Text style={styles.name}>{userProfile?.displayName ?? 'User'}</Text>
      <Text style={styles.email}>{userProfile?.email}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Settings</Text>
        <View style={styles.group}>
          <SettingsRow icon="notifications-outline" label="Notifications" onPress={() => navigation.navigate('NotificationSettings')} />
          <SettingsRow icon="color-palette-outline" label="Appearance" onPress={() => navigation.navigate('Appearance')} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.group}>
          <SettingsRow icon="log-out-outline" label="Sign Out" onPress={handleSignOut} danger />
        </View>
      </View>

      <Text style={styles.version}>Ryzo v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 20, alignItems: 'center', gap: 0 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: '700' },
  name: { color: COLORS.textPrimary, fontSize: 22, fontWeight: '700' },
  email: { color: COLORS.textSecondary, fontSize: 14, marginBottom: 32 },
  section: { width: '100%', gap: 8, marginBottom: 24 },
  sectionTitle: { color: COLORS.textMuted, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.8 },
  group: { backgroundColor: COLORS.card, borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: COLORS.muted, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.muted },
  rowLabel: { flex: 1, color: COLORS.textPrimary, fontSize: 15 },
  version: { color: COLORS.textMuted, fontSize: 12, marginTop: 8 },
});
