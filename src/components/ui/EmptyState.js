// src/components/ui/EmptyState.js
// The dashed "nothing to show" box (the website's ".empty").
//
// Example:
//   <EmptyState icon="search-outline" title="No titles match"
//               message="Try clearing your filters."
//               actionLabel="Reset filters" onAction={reset} />

import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, textStyles, radii } from '../../theme';
import Button from './Button';

export default function EmptyState({
  icon = 'film-outline',
  title,
  message,
  actionLabel,
  onAction,
  style,
}) {
  const { colors } = useTheme();

  return (
    <View style={[styles.box, { borderColor: colors.line }, style]}>
      <Ionicons name={icon} size={28} color={colors.muted} />
      {title ? (
        <Text style={[textStyles.bodyStrong, styles.title, { color: colors.text }]}>{title}</Text>
      ) : null}
      {message ? (
        <Text style={[textStyles.muted, styles.message, { color: colors.muted }]}>{message}</Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          title={actionLabel}
          variant="secondary"
          fullWidth={false}
          onPress={onAction}
          style={styles.action}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: radii.lg,
    paddingVertical: 35,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: { marginTop: 10, textAlign: 'center' },
  message: { marginTop: 4, textAlign: 'center' },
  action: { marginTop: 16 },
});