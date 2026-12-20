// src/components/ui/Button.js
// Three looks, matching the website:
//   primary   = solid accent color (like ".primary" / ".play")
//   secondary = dark button with a border (like ".secondary")
//   check     = the "Mark as watched" button. Set active={true} when the
//               title is already watched and it turns accent-tinted.
//
// Example:
//   <Button title="Sign In" onPress={signIn} />
//   <Button title="Mark as watched" variant="check" active={watched} onPress={toggle} />
//   <Button title="Play" icon="play" fullWidth={false} onPress={play} />

import { Pressable, Text, ActivityIndicator, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, textStyles, radii } from '../../theme';

export default function Button({
  title,
  onPress,
  variant = 'primary',
  active = false,
  disabled = false,
  loading = false,
  fullWidth = true,
  icon,
  style,
  textStyle,
  accessibilityLabel,
}) {
  const { colors, accent } = useTheme();

  // Work out the colors for the chosen variant
  let bg = accent.main;
  let border = 'transparent';
  let labelColor = colors.white;
  let labelFont = textStyles.button;

  if (variant === 'secondary') {
    bg = colors.surfaceAlt;
    border = colors.line;
    labelColor = colors.textSoft;
  } else if (variant === 'check') {
    bg = active ? accent.glow : colors.surfaceCheck;
    border = active ? accent.main : colors.lineStrong;
    labelColor = active ? accent.pale : colors.textSoft;
    labelFont = { ...textStyles.button, fontSize: 14 };
  }

  const isOff = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isOff}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: isOff }}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: bg,
          borderColor: border,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        pressed && styles.pressed,
        isOff && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={labelColor} />
      ) : (
        <View style={styles.row}>
          {icon ? (
            <Ionicons name={icon} size={16} color={labelColor} style={styles.icon} />
          ) : null}
          <Text style={[labelFont, { color: labelColor }, textStyle]}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: radii.sm + 1, // 9, same as the website's buttons
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  icon: { marginRight: 8 },
  pressed: { opacity: 0.82 },
  disabled: { opacity: 0.5 },
});