// src/components/ui/SectionHeader.js
// A section title with a thin line under it, and an optional count on the
// right (like "3 / 12 watched").
//
//   gold   = gold title (used for MCU phases)
//   done   = adds a small "✓ completed" next to the title
//   right  = anything you want on the right side (e.g. a "Select all" Pill).
//            If both meta and right are given, meta goes first.
//
// Example:
//   <SectionHeader title="Phase One" meta="3 / 6 watched" gold />

import { View, Text, StyleSheet } from 'react-native';
import { useTheme, textStyles, spacing } from '../../theme';

export default function SectionHeader({ title, meta, gold = false, done = false, right, style }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.row, { borderBottomColor: colors.line }, style]}>
      <Text
        numberOfLines={1}
        style={[textStyles.h2, styles.title, { color: gold ? colors.gold : colors.text }]}
      >
        {title}
        {done ? (
          <Text style={[textStyles.tiny, { color: colors.muted, letterSpacing: 0.8 }]}>
            {'  ✓ completed'}
          </Text>
        ) : null}
      </Text>

      <View style={styles.rightWrap}>
        {meta ? (
          <Text style={[textStyles.tiny, styles.meta, { color: colors.muted }]}>{meta}</Text>
        ) : null}
        {right || null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 26,
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
  },
  title: { flex: 1, paddingRight: spacing.sm },
  rightWrap: { flexDirection: 'row', alignItems: 'center' },
  meta: { fontSize: 11 },
});