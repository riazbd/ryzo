import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAchievementStore } from '../../stores/achievementStore';
import { ACHIEVEMENT_DEFINITIONS } from '../../config/achievements';
import { COLORS } from '../../lib/constants';
import { AchievementDefinition } from '../../types/achievement';

const RARITY_LABELS: Record<string, string> = {
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
};
const RARITY_COLORS: Record<string, string> = {
  common: COLORS.green,
  rare: COLORS.primary,
  epic: COLORS.violet,
  legendary: '#fbbf24',
};

export default function AchievementsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const unlocked = useAchievementStore(s => s.unlocked);
  const unlockedIds = unlocked.map(a => a.id);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <Text style={styles.title}>Achievements</Text>
        <Text style={styles.counter}>{unlockedIds.length}/{ACHIEVEMENT_DEFINITIONS.length}</Text>
      </View>
      <FlatList
        data={ACHIEVEMENT_DEFINITIONS}
        keyExtractor={a => a.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        renderItem={({ item: def }) => {
          const isUnlocked = unlockedIds.includes(def.id);
          const color = RARITY_COLORS[def.rarity];
          return (
            <View style={[styles.badge, !isUnlocked && styles.badgeLocked]}>
              <View style={[styles.badgeIcon, { backgroundColor: color + '22' }]}>
                <Ionicons name={def.icon as any} size={28} color={isUnlocked ? color : COLORS.textMuted} />
              </View>
              <Text style={[styles.badgeName, !isUnlocked && styles.lockedText]}>{def.title}</Text>
              <Text style={styles.badgeRarity}>{RARITY_LABELS[def.rarity]}</Text>
              <Text style={[styles.badgeDesc, !isUnlocked && styles.lockedText]} numberOfLines={2}>
                {def.description}
              </Text>
              {isUnlocked && <View style={[styles.unlockedDot, { backgroundColor: color }]} />}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 14 },
  title: { flex: 1, color: COLORS.textPrimary, fontSize: 22, fontWeight: '700' },
  counter: { color: COLORS.textMuted, fontSize: 14 },
  grid: { padding: 16, paddingBottom: 40 },
  row: { gap: 12, marginBottom: 12 },
  badge: { flex: 1, backgroundColor: COLORS.card, borderRadius: 16, padding: 14, alignItems: 'center', gap: 6, borderWidth: 1, borderColor: COLORS.muted, position: 'relative' },
  badgeLocked: { opacity: 0.5 },
  badgeIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  badgeName: { color: COLORS.textPrimary, fontSize: 13, fontWeight: '700', textAlign: 'center' },
  badgeRarity: { color: COLORS.textMuted, fontSize: 10, letterSpacing: 0.5, textTransform: 'uppercase' },
  badgeDesc: { color: COLORS.textSecondary, fontSize: 11, textAlign: 'center', lineHeight: 16 },
  lockedText: { color: COLORS.textMuted },
  unlockedDot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4 },
});
