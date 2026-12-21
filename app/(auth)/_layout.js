// app/(auth)/_layout.js
// Groups the three signed-out screens (sign-in, sign-up, forgot-password).
// The root layout only lets signed-out users into this group.
// "anchor" makes Sign in the base screen of this group (Expo Router SDK 58).

import { Stack } from 'expo-router';
import { colors } from '../../src/theme';
import { useReducedMotion } from '../../src/hooks/useReducedMotion';

export const unstable_settings = {
  anchor: 'sign-in',
};

export default function AuthLayout() {
  const reduced = useReducedMotion();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: reduced ? 'none' : 'slide_from_right',
        contentStyle: { backgroundColor: colors.bg },
      }}
    />
  );
}