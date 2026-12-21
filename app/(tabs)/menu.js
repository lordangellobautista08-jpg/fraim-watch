// app/(tabs)/menu.js
// Menu screen. The profile card now shows the signed-in user's real name and
// email, and "Sign out" works (it asks first, then the app returns to the
// sign-in screen by itself). The other rows are still placeholders that get
// connected in later phases.

import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, SectionHeader, ProgressBar, Chip } from '../../src/components/ui';
import { useTheme, textStyles, spacing, radii } from '../../src/theme';
import { hue } from '../../src/lib/hue';
import { initials } from '../../src/lib/format';
import { useAuthStore } from '../../src/store/authStore';
import { PHASE_PROGRESS, STUDIO_PROGRESS } from '../../src/lib/placeholderData';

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

// One progress line: name on the left, "done / total" on the right, bar below
function ProgressRow({ name, done, total, last = false }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.progRow, !last && { borderBottomWidth: 1, borderBottomColor: colors.line }]}>
      <View style={styles.progTop}>
        <Text style={[textStyles.small, { color: colors.textSoft, fontSize: 13 }]}>{name}</Text>
        <Text style={[textStyles.small, { color: colors.gold, fontFamily: 'Inter_700Bold' }]}>
          {done}/{total}
        </Text>
      </View>
      <ProgressBar done={done} total={total} height={4} style={styles.progBar} />
    </View>
  );
}

export default function MenuScreen() {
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
      <Text style={[textStyles.eyebrow, { color: accent.pale }]}>Menu</Text>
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

      {/* Progress */}
      <SectionHeader title="Progress" gold />
      <Group>
        <Text style={[textStyles.eyebrow, styles.groupLabel, { color: colors.muted }]}>MCU phases</Text>
        {PHASE_PROGRESS.map((p, i) => (
          <ProgressRow key={p.name} {...p} last={i === PHASE_PROGRESS.length - 1} />
        ))}
      </Group>
      <View style={styles.gap} />
      <Group>
        <Text style={[textStyles.eyebrow, styles.groupLabel, { color: colors.muted }]}>Studios</Text>
        {STUDIO_PROGRESS.map((s, i) => (
          <ProgressRow key={s.name} {...s} last={i === STUDIO_PROGRESS.length - 1} />
        ))}
      </Group>

      {/* Custom Player */}
      <SectionHeader title="Custom Player" gold />
      <Group>
        <MenuRow
          icon="play-circle-outline"
          title="Play by ID"
          subtitle="Play any title with an IMDb, TMDB or AniList ID"
          badge="Soon"
          last
        />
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
  groupLabel: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 4, letterSpacing: 1 },
  gap: { height: 12 },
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
  progRow: { paddingVertical: 10, paddingHorizontal: 14 },
  progTop: { flexDirection: 'row', justifyContent: 'space-between' },
  progBar: { marginTop: 6 },
  footnote: { marginTop: 22, textAlign: 'center' },
});