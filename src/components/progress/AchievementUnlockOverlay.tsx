import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, Easing } from 'react-native-reanimated';
import { AchievementDefinition } from '../../types/achievement';
import { COLORS } from '../../lib/constants';
import { useAchievementStore } from '../../stores/achievementStore';

interface Props {
  achievement: AchievementDefinition;
}

export default function AchievementUnlockOverlay({ achievement }: Props) {
  const dismissPending = useAchievementStore(s => s.dismissPending);
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 12 });
    opacity.value = withTiming(1, { duration: 300 });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const rarityColor: Record<string, string> = {
    common: COLORS.green,
    rare: COLORS.primary,
    epic: COLORS.violet,
    legendary: '#fbbf24',
  };

  return (
    <Modal transparent animationType="fade">
      <View style={styles.overlay}>
        <Animated.View style={[styles.card, animStyle]}>
          <View style={[styles.iconCircle, { backgroundColor: rarityColor[achievement.rarity] + '22' }]}>
            <Ionicons name={achievement.icon as any} size={40} color={rarityColor[achievement.rarity]} />
          </View>
          <Text style={styles.badge}>{achievement.rarity.toUpperCase()}</Text>
          <Text style={styles.title}>Achievement Unlocked!</Text>
          <Text style={styles.name}>{achievement.title}</Text>
          <Text style={styles.description}>{achievement.description}</Text>
          <TouchableOpacity style={styles.btn} onPress={dismissPending}>
            <Text style={styles.btnText}>Continue 🎉</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#000000cc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    gap: 10,
    width: '100%',
    maxWidth: 340,
    borderWidth: 1,
    borderColor: COLORS.muted,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  badge: { color: COLORS.violet, fontSize: 11, fontWeight: '700', letterSpacing: 1.5 },
  title: { color: COLORS.textSecondary, fontSize: 14 },
  name: { color: COLORS.textPrimary, fontSize: 22, fontWeight: '800' },
  description: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', lineHeight: 22 },
  btn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    height: 48,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
