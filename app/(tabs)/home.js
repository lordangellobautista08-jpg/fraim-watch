
// app/(tabs)/home.js
// Home screen (still placeholder content, except the greeting). Top to bottom:
//   brand + search button -> greeting -> Continue Watching -> Up Next -> stats and pathway boxes.
// The greeting uses the signed-in user's real display name.
// Tap a pathway box to switch the whole app's accent color (purple / green).
// Tap it again to switch back to red.
// The search button in the header opens the full-screen Search route.

import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Screen, SectionHeader, SearchButton } from '../../src/components/ui';
import { PosterCard, StatBox, UpNextBanner } from '../../src/components/media';
import { useTheme, textStyles, spacing, layout, PATHWAYS } from '../../src/theme';
import { useThemeStore } from '../../src/store/themeStore';
import { useAuthStore } from '../../src/store/authStore';
import { percent } from '../../src/lib/format';
import {
  PLACEHOLDER_MOVIES,
  COLLECTION_STATS,
  PATHWAY_STATS,
  CONTINUE_WATCHING_IDS,
  UP_NEXT,
} from '../../src/lib/placeholderData';

// The website adds "I love you" for a few specific names. Same rule here:
// letters only, case ignored, and the name may be one of these words repeated.
const SPECIAL_NAME = /^(jai|jay|jaiane|jayane|jayan|jaian|yang|buyang|jajajai)+$/;

function greetingFor(displayName) {
  const name = String(displayName || '').trim();
  const hello = name ? `Welcome back, ${name}.` : 'Welcome back.';
  const special = SPECIAL_NAME.test(name.toLowerCase().replace(/[^a-z]/g, ''));
  return `${hello} Ready for your next watch?${special ? ' I love you ❤️' : ''}`;
}

export default function HomeScreen() {
  const { colors, accent, activePathway } = useTheme();
  const togglePathway = useThemeStore((s) => s.togglePathway);
  const displayName = useAuthStore((s) => s.displayName);

  const pct = percent(COLLECTION_STATS.done, COLLECTION_STATS.total);
  const next = UP_NEXT[activePathway] || UP_NEXT.default;
  const recent = CONTINUE_WATCHING_IDS.map((id) => PLACEHOLDER_MOVIES.find((m) => m.id === id)).filter(Boolean);

  return (
    <Screen scroll>
      {/* Header: branding on the left, search button on the right */}
      <View style={styles.header}>
        <Text style={[textStyles.brand, { color: colors.text }]}>
          FRAIM <Text style={{ color: accent.main }}>/</Text> WATCH
        </Text>
        <SearchButton />
      </View>

      {/* Greeting */}
      <Text style={[textStyles.eyebrow, styles.eyebrow, { color: accent.pale }]}>Dashboard</Text>
      <Text style={[textStyles.h1, styles.greeting, { color: colors.text }]}>
        {greetingFor(displayName)}
      </Text>

      {/* Continue Watching: a horizontal row that runs edge to edge */}
      <SectionHeader title="Continue Watching" style={styles.firstSection} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.bleed}
        contentContainerStyle={styles.recentRow}
      >
        {recent.map((m) => (
          <PosterCard
            key={m.id}
            style={styles.recentCard}
            title={m.title}
            year={m.kind === 'series' ? 'Episode 3' : m.release_year}
            studio={m.studio}
            kind={m.kind}
          />
        ))}
      </ScrollView>

      {/* Up Next banner (its colors follow the active pathway) */}
      <UpNextBanner title={next.title} subtitle={next.subtitle} style={styles.banner} />

      {/* Collection stats */}
      <StatBox
        label="YOUR COLLECTION"
        value={`${pct}%`}
        caption={`${COLLECTION_STATS.done} / ${COLLECTION_STATS.total} watched`}
        progress={pct}
        style={styles.stat}
      />

      {/* Pathway boxes (tap to switch the accent theme) */}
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
        Tip: tap a pathway to preview its accent color across the whole app. Tap it again to turn it off.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { marginTop: 22 },
  greeting: { fontSize: 26, lineHeight: 30, marginTop: 8, marginBottom: 6 },
  firstSection: { marginTop: 18 },
  // Cancel the screen's side padding so the horizontal row can scroll to the edges
  bleed: { marginHorizontal: -layout.screenPadding },
  recentRow: { paddingHorizontal: layout.screenPadding, gap: 10 },
  recentCard: { width: 120 },
  banner: { marginTop: spacing.lg },
  stat: { marginTop: spacing.sm },
  pathRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  pathCol: { flex: 1 },
  hint: { marginTop: 14 },
});
