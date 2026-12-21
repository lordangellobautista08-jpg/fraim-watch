
// app/search.js
// The full-screen Search route (opened from the search button on Home and
// Browse). It sits OUTSIDE the bottom tabs, so it has its own Back button.
// In Stage 1 this is only the shell; real search is connected in a later stage.

import { Text, StyleSheet } from 'react-native';
import { Screen, EmptyState, BackButton } from '../src/components/ui';
import { useTheme, textStyles, spacing } from '../src/theme';

export default function SearchScreen() {
  const { colors, accent } = useTheme();

  return (
    <Screen scroll edges={['top', 'bottom']}>
      <BackButton style={styles.back} />
      <Text style={[textStyles.eyebrow, { color: accent.pale }]}>Search</Text>
      <Text style={[textStyles.h1, styles.title, { color: colors.text }]}>Find something to watch</Text>

      <EmptyState
        icon="search-outline"
        title="Search is coming soon"
        message="You'll be able to search movies and TV shows here once the catalog is connected."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { marginTop: 4, marginBottom: 10 },
  title: { fontSize: 28, lineHeight: 31, marginTop: 8, marginBottom: spacing.lg },
});
