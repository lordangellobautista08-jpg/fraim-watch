
// app/(tabs)/profile.js
// Profile screen (was "Menu"). The profile card shows the signed-in user's real
// name and email, and "Sign out" works (it asks first, then the app returns to
// the sign-in screen by itself). The other rows are still placeholders that get
// connected in later phases.
// Progress and Custom Player were removed from this screen in Phase 3.

import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, SectionHeader, Chip } from '../../src/components/ui';
import { useTheme, textStyles, spacing, radii } from '../../src/theme';
import { hue } from '../../src/lib/hue';
import { initials } from '../../src/lib/format';
import { useAuthStore } from '../../src/store/authStore';

// A rounded card that holds a group of rows
function Group({ children }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.group, { backgroundColor: colors.surfacePanel, borderColor: colors.lineStrong }]}>
      {children}
    </View>
  );
}

// One tappable row: icon, title, optional subtitle and badge, chevron
function MenuRow({ icon, title, subtitle, badge, danger = false, last = false, onPress }) {
  const { colors, accent } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.row,
        !last && { borderBottomWidth: 1, borderBottomColor: colors.line },
        pressed && { backgroundColor: colors.whiteFaint },
      ]}
    >
      <View style={[styles.rowIcon, { backgroundColor: colors.surfaceCheck, borderColor: colors.line }]}>
        <Ionicons name={icon} size={18} color={danger ? accent.pale : colors.textSoft} />
      </View>
      <View style={styles.rowText}>
        <Text style={[textStyles.bodyStrong, { color: danger ? accent.pale : colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[textStyles.small, { color: colors.muted }]}>{subtitle}</Text> : null}
      </View>
      {badge ? <Chip label={badge} variant="gold" style={styles.badge} /> : null}
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { colors, accent } = useTheme();
  const signOut = useAuthStore((s) => s.signOut);
  const user = useAuthStore((s) => s.user);
  const displayName = useAuthStore((s) => s.displayName);

  const name = displayName || 'Your account';
  const email = user?.email || '';

  // Ask first, then sign out. The root layout sends the user to the sign-in
  // screen automatically once the sign-out is done.
  const confirmSignOut = () => {
    Alert.alert('Sign out?', 'You will need to sign in again to keep watching.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => {
          signOut();
        },
      },
    ]);
  };

  return (
    <Screen scroll>
      <Text style={[textStyles.eyebrow, { color: accent.pale }]}>Profile</Text>
      <Text style={[textStyles.h1, styles.title, { color: colors.text }]}>Your account</Text>

      {/* Profile card (real name and email) */}
      <Group>
        <View style={styles.profile}>
          <LinearGradient
            colors={[hue(name), '#0d0d12']}
            style={[styles.avatar, { borderColor: colors.whiteLine }]}
          >
            <Text style={[textStyles.h3, { color: '#ffffffc0' }]}>{initials(name)}</Text>
          </LinearGradient>
          <View style={styles.rowText}>
            <Text numberOfLines={1} style={[textStyles.h3, { color: colors.text }]}>
              {name}
            </Text>
            {email ? (
              <Text numberOfLines={1} style={[textStyles.small, { color: colors.muted }]}>
                {email}
              </Text>
            ) : null}
          </View>
        </View>
      </Group>

      {/* Account */}
      <SectionHeader title="Account" gold />
      <Group>
        <MenuRow icon="key-outline" title="Set / change password" subtitle="Use your email and password to sign in" />
        <MenuRow icon="log-out-outline" title="Sign out" danger last onPress={confirmSignOut} />
      </Group>

      {/* Settings */}
      <SectionHeader title="Settings" gold />
      <Group>
        <MenuRow icon="color-palette-outline" title="Appearance" subtitle="Dark cinematic theme" />
        <MenuRow icon="film-outline" title="Playback" subtitle="Player and episode options" />
        <MenuRow icon="information-circle-outline" title="About Fraim Watch" subtitle="Version 1.0.0" last />
      </Group>

      <Text style={[textStyles.small, styles.footnote, { color: colors.muted }]}>
        Placeholder screen. These items get connected in later phases.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, lineHeight: 31, marginTop: 8, marginBottom: spacing.lg },
  group: { borderWidth: 1, borderRadius: radii.box, overflow: 'hidden' },
  profile: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 14 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 14, gap: 12 },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { flex: 1 },
  badge: { alignSelf: 'center' },
  footnote: { marginTop: 22, textAlign: 'center' },
});
