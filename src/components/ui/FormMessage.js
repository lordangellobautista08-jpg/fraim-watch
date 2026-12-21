// src/components/ui/FormMessage.js
// An inline banner for form feedback.
//   variant="error"    red-tinted (something went wrong)
//   variant="success"  green-tinted (it worked)
//   variant="info"     neutral
// Optionally shows a small action link (for example "Resend email").
// Screen readers announce it when it appears.
//
//   <FormMessage variant="error" message={error} actionLabel="Try again" onAction={retry} />

import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, textStyles, radii } from '../../theme';
import TextLink from './TextLink';

// Fixed tones taken from the website (error) and the Doomsday pathway (success),
// so an error always looks like an error, whatever pathway accent is active.
const TONES = {
  error: { icon: 'alert-circle', bg: '#2a1014', border: '#733238', fg: '#ffb5b8' },
  success: { icon: 'checkmark-circle', bg: '#0f2a1a', border: '#1c7a45', fg: '#86efac' },
};

export default function FormMessage({
  variant = 'error',
  message,
  actionLabel,
  onAction,
  actionDisabled = false,
  style,
}) {
  const { colors } = useTheme();

  if (!message) return null;

  const tone = TONES[variant] || {
    icon: 'information-circle',
    bg: colors.surfaceDeep,
    border: colors.line,
    fg: colors.textSoft,
  };

  return (
    <View
      accessibilityRole={variant === 'error' ? 'alert' : undefined}
      accessibilityLiveRegion="polite"
      style={[styles.box, { backgroundColor: tone.bg, borderColor: tone.border }, style]}
    >
      <Ionicons name={tone.icon} size={18} color={tone.fg} style={styles.icon} />
      <View style={styles.body}>
        <Text style={[textStyles.small, styles.text, { color: tone.fg }]}>{message}</Text>
        {actionLabel && onAction ? (
          <TextLink
            label={actionLabel}
            onPress={onAction}
            disabled={actionDisabled}
            align="left"
            style={styles.action}
            textStyle={{ color: tone.fg, textDecorationLine: 'underline' }}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: radii.md,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  icon: { marginRight: 10, marginTop: 1 },
  body: { flex: 1 },
  text: { fontSize: 13, lineHeight: 18 },
  action: { paddingHorizontal: 0, paddingVertical: 4, marginTop: 2 },
});