
// app/universe/marvel/index.js
// The Marvel Archive hub. It is opened from Browse (it is NOT a bottom tab).
// Everything Marvel lives behind this screen:
//   - the pathway picker: tap Road to Endgame / Road to Doomsday to switch the
//     whole app's accent color (tap again to switch back)
//   - links to the Library and the Characters archive
//   - the Progress sections (MCU phases and studios) that used to be on Menu
// All numbers here are still placeholders; real data is connected in a later stage.

import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Screen, SectionHeader, ProgressBar, BackButton, PressableScale } from '../../../src/components/ui';
import { StatBox } from '../../../src/components/media';
import { useTheme, textStyles, spacing, radii, PATHWAYS } from '../../../src/theme';
import { useThemeStore } from '../../../src/store/themeStore';
import { PATHWAY_STATS, PHASE_PROGRESS, STUDIO_PROGRESS } from '../../../src/lib/placeholderData';

// A rounded card that holds a group of rows
function Group({ children }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.group, { backgroundColor: colors.surfacePanel, borderColor: colors.lineStrong }]}>
      {children}
    </View>
  );
}

// A tappable card that opens another screen
function LinkCard({ icon, title, subtitle, onPress }) {
  const { colors, accent } = useTheme();
  return (
    <PressableScale
      onPress={onPress}
      haptic="light"
      accessibilityLabel={`${title}. ${subtitle}`}
      style={[styles.link, { backgroundColor: colors.surfacePanel, borderColor: colors.lineStrong }]}
    >
      <View style={[styles.linkIcon, { backgroundColor: colors.surfaceCheck, borderColor: colors.line }]}>
        <Ionicons name={icon} size={20} color={accent.soft} />
      </View>
      <View style={styles.linkText}>
        <Text style={[textStyles.bodyStrong, { color: colors.text }]}>{title}</Text>
        <Text style={[textStyles.small, { color: colors.muted }]}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </PressableScale>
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

export default function MarvelHubScreen() {
  const router = useRouter();
  const { colors, accent, activePathway } = useTheme();
  const togglePathway = useThemeStore((s) => s.togglePathway);

  return (
    <Screen scroll edges={['top', 'bottom']}>
      <BackButton fallbackHref="/browse" style={styles.back} />

      <Text style={[textStyles.eyebrow, { color: accent.pale }]}>Universe</Text>
      <Text style={[textStyles.h1, styles.title, { color: colors.text }]}>Marvel Archive</Text>
      <Text style={[textStyles.body, { color: colors.textDim }]}>
        Watch pathways, every title in order, and the heroes and villains behind them.
      </Text>

      {/* Pathway picker (tap to switch the accent theme) */}
      <SectionHeader title="Watch pathways" gold style={styles.section} />
      <View style={styles.pathRow}>
        {PATHWAY_STATS.map((p) => (
          <View key={p.slug} style={styles.pathCol}>
            <StatBox
              variant="path"
              title={PATHWAYS[p.slug].name}
              caption={`${p.done} / ${p.total} watched`}
              done={p.done}
              total={p.total}
              active={activePathway === p.slug}
              onPress={() => togglePathway(p.slug)}
            />
          </View>
        ))}
      </View>
      <Text style={[textStyles.small, styles.hint, { color: colors.muted }]}>
        Tap a pathway to switch the app's accent color. Tap it again to switch back.
      </Text>

      {/* Explore */}
      <SectionHeader title="Explore" gold style={styles.section} />
      <View style={styles.links}>
        <LinkCard
          icon="film-outline"
          title="Library"
          subtitle="Every movie and series, with filters"
          onPress={() => router.push('/universe/marvel/library')}
        />
        <LinkCard
          icon="people-outline"
          title="Characters"
          subtitle="Heroes and villains by first appearance"
          onPress={() => router.push('/universe/marvel/characters')}
        />
      </View>

      {/* Progress */}
      <SectionHeader title="Progress" gold style={styles.section} />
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

      <Text style={[textStyles.small, styles.footnote, { color: colors.muted }]}>
        Placeholder numbers. They connect to your real watch history in a later stage.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { marginTop: 4, marginBottom: 10 },
  title: { fontSize: 28, lineHeight: 31, marginTop: 8, marginBottom: spacing.sm },
  section: { marginTop: 22, marginBottom: 12 },
  pathRow: { flexDirection: 'row', gap: 12 },
  pathCol: { flex: 1 },
  hint: { marginTop: 12 },
  links: { gap: 10 },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderRadius: radii.box,
  },
  linkIcon: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkText: { flex: 1 },
  group: { borderWidth: 1, borderRadius: radii.box, overflow: 'hidden' },
  groupLabel: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 4, letterSpacing: 1 },
  gap: { height: 12 },
  progRow: { paddingVertical: 10, paddingHorizontal: 14 },
  progTop: { flexDirection: 'row', justifyContent: 'space-between' },
  progBar: { marginTop: 6 },
  footnote: { marginTop: 22, textAlign: 'center' },
});
