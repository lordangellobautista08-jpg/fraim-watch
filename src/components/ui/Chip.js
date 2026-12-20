// src/components/ui/Chip.js
// Small rounded tag. Used for franchises, pathway names, "Appears in" lists.
//
//   variant "default" = grey outline
//   variant "gold"    = gold text and gold-tinted border (pathway chips)
//   variant "accent"  = accent-colored (highlight)
//
// If you pass onPress the chip becomes tappable, otherwise it's just a label.

import { Pressable, View, Text, StyleSheet } from 'react-native';
import { useTheme, textStyles, radii } from '../../theme';

export default function Chip({ label, variant = 'default', onPress, style }) {
  const { colors, accent } = useTheme();

  let borderColor = colors.line;
  let color = colors.textBody;
  if (variant === 'gold') {
    borderColor = colors.goldLine;
    color = colors.gold;
  } else if (variant === 'accent') {
    borderColor = accent.main;
    color = accent.pale;
  }

  const content = (
    <Text style={[textStyles.small, styles.text, { color }]} numberOfLines={1}>
      {label}
    </Text>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.base,
          { borderColor: pressed ? accent.main : borderColor },
          style,
        ]}
      >
        {content}
      </Pressable>
    );
  }

  return <View style={[styles.base, { borderColor }, style]}>{content}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  text: { fontSize: 11, lineHeight: 15 },
});