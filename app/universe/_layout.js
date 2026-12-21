
// app/universe/_layout.js
// Groups the "universe" screens (for now only the Marvel Archive hub, its
// Library and its Characters). The root layout only lets signed-in users in.
// Moving between these screens slides, unless "reduce motion" is switched on.

import { Stack } from 'expo-router';
import { colors } from '../../src/theme';
import { useReducedMotion } from '../../src/hooks/useReducedMotion';

export default function UniverseLayout() {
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
