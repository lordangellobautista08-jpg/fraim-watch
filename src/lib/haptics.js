// src/lib/haptics.js
// Small vibration "ticks" for meaningful actions (a tap, a toggle, a success).
//
// It is deliberately forgiving:
//   - does nothing on devices that can't vibrate
//   - does nothing on Android TV
//   - never throws, so a haptic problem can never break a button
//   - can be switched off in one place (a Settings switch will use this later)
//
// Usage:
//   import { haptics } from '../lib/haptics';
//   haptics.light();      // normal button tap
//   haptics.selection();  // toggling something on/off, switching tabs
//   haptics.success();    // something completed (e.g. marked as watched)

import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

let enabled = true;

export function setHapticsEnabled(value) {
  enabled = !!value;
}

export function isHapticsEnabled() {
  return enabled;
}

function fire(action) {
  if (!enabled || Platform.isTV) return;
  try {
    Promise.resolve(action()).catch(() => {});
  } catch {
    // ignore: haptics are a nice extra, never essential
  }
}

export const haptics = {
  light: () => fire(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  medium: () => fire(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  selection: () => fire(() => Haptics.selectionAsync()),
  success: () => fire(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  warning: () => fire(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
  error: () => fire(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)),
};

// Lets a component say haptic="light" (or false for none).
export function triggerHaptic(kind) {
  if (!kind) return;
  const action = haptics[kind];
  if (action) action();
}