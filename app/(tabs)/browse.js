
// app/(tabs)/browse.js
// Browse: the discovery hub. In Stage 1 this is only the SHELL:
//   - a header with the Search button
//   - the "Universes and Collections" area, with the Marvel Archive card
//     (the only part that works today; it opens the Marvel Archive hub)
//   - the category tiles (Movies, TV Shows, Anime, ...), shown as "Soon" until
//     the catalog is connected in later stages
// The Marvel Archive is a hub INSIDE Browse. It is not a bottom tab.

import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Screen, SectionHeader, SearchButton, Chip, PressableScale } from '../../src/components/ui';
import { useTheme, textStyles, spacing, radii } from '../../src/theme';

// Shown as "Soon" tiles. (Stage 7 replaces this with the real categories.)
const CATEGORIES = [
  { key: 'movies', label: 'Movies', icon: 'film-outline' },
  { key: 'tv', label: 'TV Shows', icon: 'tv-outline' },
  { key: 'anime', label: 'Anime', icon: 'sparkles-outline' },
  { key: 'genres', label: 'Genres', icon: 'grid-outline' },
  { key: 'trending', label: 'Trending', icon: 'trending-up-outline' },
  { key: 'popular', label: 'Popular', icon: 'flame-outline' },
  { key: 'upcoming', label: 'Upcoming', icon: 'calendar-outline' },
  { key: 'top-rated', label: 'Top Rated', icon: 'star-outline' },
];

export default function BrowseScreen() {
  const router = useRouter();
  const { colors, accent } = useTheme();

  return (
    <Screen scroll>
      {/* Header: title on the left, Search on the right */}
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Text style={[textStyles.eyebrow, { color: accent.pale }]}>Browse</Text>
          <Text style={[textStyles.h1, styles.title, { color: colors.text }]}>Find your next watch</Text>
        </View>
        <SearchButton />
      </View>

      {/* Universes and Collections */}
      <SectionHeader title="Universes and Collections" gold style={styles.section} />
      <PressableScale
        onPress={() => router.push('/universe/marvel')}
        haptic="light"
        accessibilityLabel="Marvel Archive. Pathways, library and characters."
        style={[styles.universe, { backgroundColor: colors.surfacePanel, borderColor: colors.lineStrong }]}
      >
        <View style={[styles.universeIcon, { backgroundColor: colors.surfaceCheck, borderColor: colors.line }]}>
          <Ionicons name="shield-half-outline" size={22} color={accent.soft} />
        </View>
        <View style={styles.universeText}>
          <Text style={[textStyles.bodyStrong, { color: colors.text }]}>Marvel Archive</Text>
          <Text style={[textStyles.small, { color: colors.muted }]}>
            Watch pathways, the full library and the character archive
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      </PressableScale>

      {/* Categories (not connected yet) */}
      <SectionHeader title="Categories" gold style={styles.section} />
      <View style={styles.grid}>
        {CATEGORIES.map((c) => (
          <PressableScale
            key={c.key}
            disabled
            accessibilityLabel={`${c.label}, coming soon`}
            style={[styles.tile, { backgroundColor: colors.surface, borderColor: colors.line }]}
          >
            <Ionicons name={c.icon} size={22} color={colors.textSoft} />
            <Text style={[textStyles.bodyStrong, styles.tileLabel, { color: colors.text }]}>{c.label}</Text>
            <Chip label="Soon" variant="gold" />
          </PressableScale>
        ))}
      </View>

      <Text style={[textStyles.small, styles.footnote, { color: colors.muted }]}>
        Categories connect to the movie and TV catalog in a later update.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 },
  headerText: { flex: 1 },
  title: { fontSize: 28, lineHeight: 31, marginTop: 8, marginBottom: spacing.sm },
  section: { marginTop: 20, marginBottom: 12 },
  universe: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderRadius: radii.box,
  },
  universeIcon: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  universeText: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: {
    flexGrow: 1,
    flexBasis: '45%',
    gap: 8,
    alignItems: 'flex-start',
    padding: 14,
    borderWidth: 1,
    borderRadius: radii.card,
  },
  tileLabel: { marginTop: 2 },
  footnote: { marginTop: 18, textAlign: 'center' },
});
