
// app/universe/marvel/characters.js
// Characters screen (placeholder data): search box and round avatars grouped by
// the MCU phase of their first appearance, like the website.
// Photos come later; for now each avatar is a colored circle with initials.
// Opened from the Marvel Archive hub, so it has its own Back button.

import { useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Field, SectionHeader, EmptyState, BackButton } from '../../../src/components/ui';
import { useTheme, textStyles, spacing, layout } from '../../../src/theme';
import { PHASES } from '../../../src/lib/constants';
import { hue } from '../../../src/lib/hue';
import { initials } from '../../../src/lib/format';
import { PLACEHOLDER_CHARACTERS } from '../../../src/lib/placeholderData';

// One character: round avatar, name, and "played by" line
function CharacterItem({ character, width }) {
  const { colors, accent } = useTheme();
  const size = Math.min(72, width - 14);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${character.name}, played by ${character.actor}`}
      style={({ pressed }) => [{ width, alignItems: 'center', paddingVertical: 8, paddingHorizontal: 2 }, pressed && { opacity: 0.8 }]}
    >
      {({ pressed }) => (
        <>
          <LinearGradient
            colors={[hue(character.name), '#0d0d12']}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.8, y: 1 }}
            style={[
              styles.avatar,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                borderColor: pressed ? accent.main : colors.whiteLine,
              },
            ]}
          >
            <Text style={[textStyles.bodyStrong, { color: '#ffffffc0', fontSize: 18, letterSpacing: 0.8 }]}>
              {initials(character.name)}
            </Text>
          </LinearGradient>

          <Text numberOfLines={2} style={[styles.name, { color: colors.text }]}>
            {character.name}
          </Text>
          <Text numberOfLines={1} style={[styles.actor, { color: colors.muted }]}>
            {character.actor}
          </Text>
        </>
      )}
    </Pressable>
  );
}

export default function CharactersScreen() {
  const { colors, accent } = useTheme();
  const { width } = useWindowDimensions();
  const [query, setQuery] = useState('');

  // 4 across on phones, more on wider screens
  const cols = width >= 900 ? 8 : width >= 700 ? 6 : 4;
  const itemWidth = Math.floor((width - layout.screenPadding * 2) / cols);

  // Search matches name, alias or actor, then group by phase in phase order
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = PLACEHOLDER_CHARACTERS.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.alias.toLowerCase().includes(q) ||
        c.actor.toLowerCase().includes(q)
    );
    return PHASES.map((p) => ({ title: p, items: matches.filter((c) => c.phase === p) })).filter(
      (g) => g.items.length > 0
    );
  }, [query]);

  return (
    <Screen scroll edges={['top', 'bottom']}>
      <BackButton fallbackHref="/universe/marvel" style={styles.back} />
      <Text style={[textStyles.eyebrow, { color: accent.pale }]}>Characters</Text>
      <Text style={[textStyles.h1, styles.title, { color: colors.text }]}>Heroes and villains</Text>

      <Field
        value={query}
        onChangeText={setQuery}
        placeholder="Search characters…"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />

      {groups.length === 0 ? (
        <EmptyState
          icon="people-outline"
          title="No characters match"
          message="Try a different name, alias or actor."
          actionLabel="Clear search"
          onAction={() => setQuery('')}
        />
      ) : (
        groups.map((g) => (
          <View key={g.title}>
            <SectionHeader
              title={g.title}
              meta={`${g.items.length} character${g.items.length === 1 ? '' : 's'}`}
              gold
            />
            <View style={styles.grid}>
              {g.items.map((c) => (
                <CharacterItem key={c.no} character={c} width={itemWidth} />
              ))}
            </View>
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { marginTop: 4, marginBottom: 10 },
  title: { fontSize: 28, lineHeight: 31, marginTop: 8, marginBottom: spacing.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -2 },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    marginBottom: 8,
  },
  name: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 14,
    textAlign: 'center',
  },
  actor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 13,
    textAlign: 'center',
    marginTop: 2,
  },
});
