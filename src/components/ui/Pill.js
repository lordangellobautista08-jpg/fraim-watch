// src/components/ui/Pill.js
// Rounded toggle pill, like the website's "Filters · 2" and "Select" buttons.
// Set active={true} to give it the accent border.
//
// Example:
//   <Pill label="Filters" count={2} active={true} onPress={openFilters} />

import { Pressable, Text, StyleSheet } from 'react-native';
import { useTheme, textStyles, radii } from '../../theme';

export default function Pill({ label, count, active = false, onPress, style }) {
  const { colors, accent } = useTheme();

  const text = count ? `${label} · ${count}` : label;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: colors.surfaceAlt,
          borderColor: active ? accent.main : colors.line,
        },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text
        style={[
          textStyles.pill,
          { color: active ? colors.text : colors.textSoft },
        ]}
      >
        {text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderRadius: radii.pill,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.8 },
});