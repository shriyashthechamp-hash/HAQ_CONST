import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/**
 * HAQ Centralized Haptics Utility
 *
 * Provides meaningful, restrained tactile feedback for key user moments.
 * Gracefully no-ops on unsupported platforms (e.g. web or emulators without vibration)
 * and never throws or interrupts user actions.
 */
export const HapticFeedback = {
  /** Subtle tick for tab switches, language chips, filter toggles, sheet snaps */
  selection(): void {
    if (Platform.OS === 'web') return;
    Haptics.selectionAsync().catch(() => {});
  },

  /** Crisp light impact for primary button presses & stopping recording */
  lightTap(): void {
    if (Platform.OS === 'web') return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  },

  /** Grounded medium impact for starting voice recording or confirming critical actions */
  mediumTap(): void {
    if (Platform.OS === 'web') return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
  },

  /** Positive confirmation for checklist completion, document saved, or milestone reached */
  success(): void {
    if (Platform.OS === 'web') return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  },

  /** Gentle warning for offline state or incomplete required fields */
  warning(): void {
    if (Platform.OS === 'web') return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
  },

  /** Clear error feedback for validation or recording failures */
  error(): void {
    if (Platform.OS === 'web') return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
  },
};
