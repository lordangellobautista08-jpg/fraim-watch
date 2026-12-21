
// app/universe/marvel/library.js
// Library screen (placeholder data, but the controls really work):
//   - top tabs: All / Movies / Series / For You
//   - search by title or year
//   - Filters panel: watched status and sort order
//   - poster grid (3 columns on a phone, more on wider screens)
// When a pathway is switched on (Marvel Archive hub), its titles get a colored tint.
// Opened from the Marvel Archive hub, so it has its own Back button.

import { useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { Screen, Field, Pill, Button, SectionHeader, EmptyState, BackButton } from '../../../src/components/ui';
import { PosterCard } from '../../../src/components/media';
import { useTheme, textStyles, spacing, radii, layout } from '../../../src/theme';
import { LIBRARY_MODES, SORT_OPTIONS } from '../../../src/lib/constants';
import { PLACEHOLDER_MOVIES } from '../../../src/lib/placeholderData';

// "For You" is an extra tab that only some accounts see on the real site
const MODES = [...LIBRARY_MODES, { key: 'foryou', label: 'For You' }];

const STATUS_OPTIONS = [
  { key: '', label: 'All' },
  { key: 'u', label: 'To watch' },
  { key: 'w', label: 'Watched' },
];

// The row of tabs with an accent underline on the active one.
// (Kept in this file for now; it can move to src/components/filters later.)
function ModeTabs({ modes, value, onChange }) {
  const { colors, accent } = useTheme();
  return (
    <View style={[styles.modes, { borderBottomColor: colors.line }]}>
      {modes.map((m) => {
        const on = m.key === value;
        return (
          <Pressable
            key={m.key}
            onPress={() => onChange(m.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={[styles.modeBtn, { borderBottomColor: on ? accent.main : 'transparent' }]}
          >
            <Text style={[textStyles.bodyStrong, { fontSize: 14, color: on ? colors.text : colors.muted }]}>
              {m.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function LibraryScreen() {
  const { colors, accent, activePathway } = useTheme();
  const { width } = useWindowDimensions();

  const [mode, setMode] = useState('all');
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('r');

  // Grid size: 3 columns on phones, more on wider screens
  const gap = 10;
  const cols = width >= 900 ? 6 : width >= 700 ? 5 : width >= 480 ? 4 : 3;
  const available = width - layout.screenPadding * 2;
  const cardWidth = Math.floor((available - gap * (cols - 1)) / cols);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = PLACEHOLDER_MOVIES.filter((m) => {
      if (mode === 'foryou') {
        if (!m.forYou) return false;
      } else {
        if (m.forYou) return false;
        if (mode === 'movies' && m.kind !== 'movie') return false;
        if (mode === 'series' && m.kind === 'movie') return false;
      }
      if (q && !(m.title.toLowerCase().includes(q) || String(m.release_year).includes(q))) return false;
      if (status === 'w' && !m.watched) return false;
      if (status === 'u' && m.watched) return false;
      return true;
    });

    const compare =
      sort === 'a'
        ? (a, b) => a.title.localeCompare(b.title)
        : sort === 't'
          ? (a, b) => (a.timeline_order ?? 999) - (b.timeline_order ?? 999) || a.release_year - b.release_year
          : (a, b) => a.release_year - b.release_year || a.id - b.id;

    return [...filtered].sort(compare);
  }, [mode, query, status, sort]);

  const activeFilters = (status ? 1 : 0) + (sort !== 'r' ? 1 : 0);
  const resetFilters = () => {
    setQuery('');
    setStatus('');
    setSort('r');
  };
  const modeLabel = MODES.find((m) => m.key === mode)?.label || 'All';

  const header = (
    <View>
      <BackButton fallbackHref="/universe/marvel" style={styles.back} />
      <Text style={[textStyles.eyebrow, { color: accent.pale }]}>Library</Text>
      <Text style={[textStyles.h1, styles.title, { color: colors.text }]}>Browse the archive</Text>

      <ModeTabs modes={MODES} value={mode} onChange={setMode} />

      <View style={styles.toolbar}>
        <View style={styles.search}>
          <Field
            value={query}
            onChangeText={setQuery}
            placeholder="Search titles or year…"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            style={styles.noMargin}
          />
        </View>
        <Pill
          label="Filters"
          count={activeFilters}
          active={showFilters || activeFilters > 0}
          onPress={() => setShowFilters((v) => !v)}
        />
      </View>

      {showFilters ? (
        <View style={[styles.panel, { backgroundColor: colors.surfaceDeep, borderColor: colors.line }]}>
          <Text style={[textStyles.eyebrow, styles.panelLabel, { color: colors.muted }]}>Status</Text>
          <View style={styles.pillRow}>
            {STATUS_OPTIONS.map((o) => (
              <Pill key={o.key || 'all'} label={o.label} active={status === o.key} onPress={() => setStatus(o.key)} />
            ))}
          </View>

          <Text style={[textStyles.eyebrow, styles.panelLabel, { color: colors.muted }]}>Sort</Text>
          <View style={styles.pillRow}>
            {SORT_OPTIONS.map((o) => (
              <Pill key={o.key} label={o.label} active={sort === o.key} onPress={() => setSort(o.key)} />
            ))}
          </View>

          <Button
            title="Reset filters"
            variant="secondary"
            fullWidth={false}
            onPress={resetFilters}
            style={styles.reset}
          />
        </View>
      ) : null}

      <SectionHeader
        title={modeLabel}
        meta={`${list.length} title${list.length === 1 ? '' : 's'}`}
        gold={mode !== 'foryou'}
        style={styles.sectionTop}
      />
    </View>
  );

  const empty = (
    <EmptyState
      icon="search-outline"
      title="No titles match"
      message="Try a different search or clear your filters."
      actionLabel="Reset filters"
      onAction={resetFilters}
    />
  );

  return (
    <Screen edges={['top', 'bottom']}>
      <FlatList
        // The key forces a clean redraw if the number of columns changes
        key={`cols-${cols}`}
        data={list}
        keyExtractor={(m) => String(m.id)}
        numColumns={cols}
        columnWrapperStyle={{ gap }}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item: m }) => (
          <PosterCard
            style={{ width: cardWidth, marginBottom: gap }}
            title={m.title}
            year={m.release_year}
            studio={m.studio}
            kind={m.kind}
            watched={m.watched}
            tint={activePathway && m.pathway === activePathway ? (m.viewing === 'optional' ? 'opt' : 'reco') : null}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { marginTop: 4, marginBottom: 10 },
  title: { fontSize: 28, lineHeight: 31, marginTop: 8, marginBottom: 6 },
  modes: { flexDirection: 'row', borderBottomWidth: 1, marginTop: spacing.md, marginBottom: spacing.md },
  modeBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderBottomWidth: 2, marginBottom: -1 },
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  search: { flex: 1 },
  noMargin: { marginBottom: 0 },
  panel: { borderWidth: 1, borderRadius: radii.lg, padding: 14, marginTop: 10 },
  panelLabel: { marginBottom: 8, marginTop: 4, letterSpacing: 1 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  reset: { marginTop: 4 },
  sectionTop: { marginTop: 20 },
  listContent: { paddingTop: spacing.md, paddingBottom: spacing.huge },
});
