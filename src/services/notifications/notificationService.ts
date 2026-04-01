import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Habit } from '../../types/habit';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestPermissions(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleHabitReminder(habit: Habit): Promise<string | null> {
  if (!habit.reminderTime) return null;
  try {
    const [hour, minute] = habit.reminderTime.split(':').map(Number);
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: `⏰ Time for: ${habit.name}`,
        body: habit.stats.currentStreak > 0
          ? `Keep your ${habit.stats.currentStreak}-day streak going! 🔥`
          : 'Stay consistent — every day counts!',
        data: { habitId: habit.id },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });
    return id;
  } catch {
    return null;
  }
}

export async function cancelHabitReminders(notificationIds: string[]): Promise<void> {
  for (const id of notificationIds) {
    await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
  }
}

export async function cancelAllReminders(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
