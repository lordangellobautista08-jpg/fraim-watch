
// src/components/ui/BackButton.js
// A small "< Back" button for screens that are NOT one of the four main tabs
// (Search, the Marvel Archive hub, Library, Characters, and later the title
// detail screens).
//
// - Goes back one screen. If there is nothing to go back to (for example the
//   screen was opened directly), it goes to `fallbackHref` instead.
// - Built on PressableScale, so it has the shared press feel, a haptic tick,
//   and a visible focus ring for keyboard, D-pad and (later) TV remote use.
// - The phone's hardware Back button keeps working on its own. If the screen
//   was opened with no history behind it, hardware Back also goes to
//   `fallbackHref` instead of closing the app (see useBackFallback).
//
// Example:
//   <BackButton />
//   <BackButton fallbackHref="/universe/marvel" />

import { Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme, textStyles, radii } from '../../theme';
import PressableScale from './PressableScale';
import { useBackFallback } from '../../hooks/useBackFallback';

export default function BackButton({ label = 'Back', fallbackHref = '/home', style }) {
  const router = useRouter();
  const { colors } = useTheme();

  // Hardware Back fallback (active only while this screen is focused)
  useBackFallback(fallbackHref);

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallbackHref);
    }
  };

  return (
    <PressableScale
      onPress={goBack}
      haptic="selection"
      accessibilityRole="button"
      accessibilityLabel="Go back"
      hitSlop={8}
      style={[styles.button, { backgroundColor: colors.surfaceAlt, borderColor: colors.line }, style]}
    >
      <Ionicons name="chevron-back" size={18} color={colors.text} />
      <Text style={[textStyles.small, styles.label, { color: colors.text }]}>{label}</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 8,
    paddingLeft: 10,
    paddingRight: 14,
    borderWidth: 1,
    borderRadius: radii.pill,
  },
  label: { fontFamily: 'Inter_600SemiBold' },
});
