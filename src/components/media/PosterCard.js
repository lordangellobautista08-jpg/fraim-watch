// src/components/media/PosterCard.js
// The poster tile used in every grid. It matches the website's ".card":
//   - a dark gradient (unique color per title) shows until the image loads
//   - the title (max 2 lines) and release year sit under the poster
//   - watched titles turn grayscale with an accent border and a ✓
//   - in a pathway, "recommended" / "optional" titles get a colored tint
//   - in select mode a small circle appears (filled when picked)
//
// Size is controlled by the parent: give it a width through `style`, for example
//   <PosterCard style={{ width: 110 }} ... />
//
// Props:
//   title, year, studio, kind   text shown on the card
//   imageUrl                    poster URL (optional; the gradient shows without it)
//   watched                     true = grayscale + ✓
//   selected                    true = this is the title open in the detail view
//   selectMode, picked          bulk-selection state
//   tint                        null | 'reco' | 'opt'  (pathway coloring)
//   onPress, onLongPress        tap handlers

import { memo } from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, textStyles, radii, layout } from '../../theme';
import { hue } from '../../lib/hue';
import { KIND } from '../../lib/constants';

function PosterCard({
  title,
  year,
  studio,
  kind,
  imageUrl,
  watched = false,
  selected = false,
  selectMode = false,
  picked = false,
  tint = null,
  onPress,
  onLongPress,
  style,
}) {
  const { colors, accent } = useTheme();

  // Pathway tint only applies to titles that are not watched yet
  let tintColor = null;
  if (!watched && tint === 'reco') tintColor = accent.recoColor;
  if (!watched && tint === 'opt') tintColor = accent.optColor;
  const hasTint = !!tintColor && tintColor !== 'transparent';

  // Grayscale + darker, same idea as the website's CSS filters
  let artFilter;
  if (watched) artFilter = [{ grayscale: 1 }, { brightness: 0.65 }];
  else if (hasTint) artFilter = [{ grayscale: 0.85 }, { brightness: 0.62 }];

  // Small label at the top of the poster, e.g. "MARVEL STUDIOS · SERIES"
  const studioText = String(studio || '').toUpperCase();
  const kindText = kind && kind !== 'movie' ? ` · ${(KIND[kind] || kind).toUpperCase()}` : '';
  const label = `${studioText}${kindText}`;

  const borderColor = watched || selected || picked ? accent.main : colors.line;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={350}
      accessibilityRole="button"
      accessibilityLabel={`${title || 'Title'}${year ? `, ${year}` : ''}${watched ? ', watched' : ''}`}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.poster}>
        {/* Layer 1: artwork (gradient, decoration, image). The grayscale filter is applied here only. */}
        <View style={[StyleSheet.absoluteFill, artFilter && { filter: artFilter }]}>
          <LinearGradient
            colors={[hue(title), '#0d0d12']}
            locations={[0, 0.85]}
            start={{ x: 0.3, y: 0 }}
            end={{ x: 0.7, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.circle, { borderColor: colors.whiteLine }]} />
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              contentPosition="top"
              transition={150}
              recyclingKey={imageUrl}
            />
          ) : null}
        </View>

        {/* Layer 2: pathway color tint */}
        {hasTint ? (
          <View
            pointerEvents="none"
            style={[StyleSheet.absoluteFill, { backgroundColor: tintColor, mixBlendMode: 'color' }]}
          />
        ) : null}

        {/* Layer 3: text and markers on top */}
        {label ? (
          <Text numberOfLines={1} style={[styles.label, { color: colors.whiteLabel }]}>
            {label}
          </Text>
        ) : null}

        {watched ? <Text style={[styles.check, { color: accent.pale }]}>✓</Text> : null}

        {selectMode ? (
          <View
            style={[
              styles.circ,
              picked && { backgroundColor: accent.main, borderColor: accent.main },
            ]}
          >
            {picked ? <View style={styles.circDot} /> : null}
          </View>
        ) : null}
      </View>

      <View style={[styles.meta, { backgroundColor: colors.surface }]}>
        <Text numberOfLines={2} style={[textStyles.cardTitle, styles.title, { color: colors.text }]}>
          {title}
        </Text>
        {year ? (
          <Text style={[textStyles.tiny, { color: colors.muted }]}>{year}</Text>
        ) : null}
      </View>
    </Pressable>
  );
}

export default memo(PosterCard);

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radii.card,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  poster: {
    aspectRatio: layout.posterAspect,
    padding: 10,
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    width: '120%',
    aspectRatio: 1,
    left: '-30%',
    top: '-22%',
    borderWidth: 1,
    borderRadius: 999,
  },
  label: {
    fontFamily: 'Inter_800ExtraBold',
    fontSize: 8,
    letterSpacing: 1.2,
    maxWidth: '85%',
    textShadowColor: '#000000aa',
    textShadowRadius: 3,
    textShadowOffset: { width: 0, height: 1 },
  },
  check: {
    position: 'absolute',
    top: 4,
    right: 8,
    fontFamily: 'Inter_800ExtraBold',
    fontSize: 15,
    textShadowColor: '#000000',
    textShadowRadius: 6,
    textShadowOffset: { width: 0, height: 1 },
  },
  circ: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    backgroundColor: '#00000088',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00000099',
  },
  meta: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 2,
  },
  title: { minHeight: 30 }, // keeps rows even when a title is one line
});