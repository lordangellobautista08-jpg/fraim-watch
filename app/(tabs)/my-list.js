
// app/(tabs)/my-list.js
// My List: where saved movies and shows, watchlists and viewing progress will
// live. In Stage 1 this is only the shell with an empty state. Saving titles
// and Continue Watching are connected in later stages.

import { Text, StyleSheet } from 'react-native';
import { Screen, EmptyState } from '../../src/components/ui';
import { useTheme, textStyles, spacing } from '../../src/theme';

export default function MyListScreen() {
  const { colors, accent } = useTheme();

  return (
    <Screen scroll>
      <Text style={[textStyles.eyebrow, { color: accent.pale }]}>My List</Text>
      <Text style={[textStyles.h1, styles.title, { color: colors.text }]}>Your saved titles</Text>

      <EmptyState
        icon="bookmark-outline"
        title="Nothing saved yet"
        message="Movies and shows you save will appear here. Saving titles arrives in a later update."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, lineHeight: 31, marginTop: 8, marginBottom: spacing.lg },
});
