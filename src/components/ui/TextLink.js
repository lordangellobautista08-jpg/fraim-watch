// src/components/ui/TextLink.js
// A tappable line of text ("Forgot password?", "Create account").
// Built on PressableScale, so it gets the shared press feel, a haptic tick,
// and a visible focus ring for keyboard / remote control.
//
//   <TextLink label="Forgot password?" align="right" onPress={...} />

import { Text, StyleSheet } from 'react-native';
import { useTheme, textStyles, radii } from '../../theme';
import PressableScale from './PressableScale';

export default function TextLink({
  label,
  onPress,
  align = 'center', // 'left' | 'center' | 'right'
  disabled = false,
  haptic = 'selection',
  style,
  textStyle,
}) {
  const { colors, accent } = useTheme();

  const alignSelf = align === 'right' ? 'flex-end' : align === 'left' ? 'flex-start' : 'center';

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      haptic={haptic}
      accessibilityRole="link"
      accessibilityLabel={label}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      style={[styles.base, { alignSelf }, style]}
    >
      <Text
        style={[
          textStyles.bodyStrong,
          styles.text,
          { color: disabled ? colors.muted : accent.soft },
          textStyle,
        ]}
      >
        {label}
      </Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { paddingVertical: 6, paddingHorizontal: 6, borderRadius: radii.sm },
  text: { fontSize: 13 },
});