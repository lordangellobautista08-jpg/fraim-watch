
// src/components/ui/SearchButton.js
// A round magnifying-glass button. Tapping it opens the full-screen Search
// route (/search). It sits in the header of Home and Browse.
//
// Built on PressableScale, so it has the shared press feel, a haptic tick,
// and a visible focus ring for keyboard, D-pad and (later) TV remote use.
//
// Example:
//   <SearchButton />

import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../theme';
import PressableScale from './PressableScale';

const SIZE = 40;

export default function SearchButton({ style }) {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <PressableScale
      onPress={() => router.push('/search')}
      haptic="light"
      accessibilityRole="button"
      accessibilityLabel="Search"
      hitSlop={6}
      style={[styles.button, { backgroundColor: colors.surfaceAlt, borderColor: colors.line }, style]}
    >
      <Ionicons name="search" size={18} color={colors.text} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
