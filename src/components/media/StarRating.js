// src/components/media/StarRating.js
// 5 stars with half-star support, like the website:
//   tap the LEFT half of a star  -> half star (e.g. 2.5)
//   tap the RIGHT half           -> full star (e.g. 3)
//   tap the same value again     -> clears the rating (onChange(null))
//
// Props:
//   value      0 to 5 (halves allowed). 0 or null = not rated
//   onChange   function(newValue | null). Leave out (or readOnly) for display only
//   size       star size in pixels (default 26)
//   showLabel  show the small caption under the stars (default true)
//
// Example:
//   <StarRating value={rating} onChange={(r) => saveRating(r)} />

import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, textStyles } from '../../theme';

export default function StarRating({
  value = 0,
  onChange,
  size = 26,
  readOnly = false,
  showLabel = true,
  style,
}) {
  const { colors } = useTheme();
  const rating = Number(value) || 0;
  const interactive = !readOnly && !!onChange;

  const handlePress = (index, event) => {
    if (!interactive) return;
    // Where inside the star did the finger land? Left half = half star.
    const x = event?.nativeEvent?.locationX ?? size;
    const next = index - (x < size / 2 ? 0.5 : 0);
    onChange(next === rating ? null : next);
  };

  // How much of star number `i` is filled: 0, 0.5 or 1
  const fillOf = (i) => (rating >= i ? 1 : rating >= i - 0.5 ? 0.5 : 0);

  return (
    <View style={style}>
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Pressable
            key={i}
            disabled={!interactive}
            onPress={(e) => handlePress(i, e)}
            accessibilityRole="button"
            accessibilityLabel={`Rate ${i} star${i === 1 ? '' : 's'}`}
            style={{ width: size, height: size, marginRight: 2 }}
          >
            {/* pointerEvents none = the Pressable itself receives the touch,
                so locationX is measured across the whole star */}
            <View pointerEvents="none" style={{ width: size, height: size }}>
              <Ionicons name="star" size={size} color={colors.ratingOff} />
              <View
                style={[
                  styles.fill,
                  { width: size * fillOf(i), height: size },
                ]}
              >
                <Ionicons name="star" size={size} color={colors.gold} />
              </View>
            </View>
          </Pressable>
        ))}
      </View>

      {showLabel ? (
        <Text style={[textStyles.small, styles.caption, { color: colors.muted }]}>
          {rating
            ? interactive
              ? `${rating} / 5 · tap the same star to clear`
              : `${rating} / 5`
            : interactive
              ? 'Not rated · tap a star (left half = half star)'
              : 'Not rated'}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    overflow: 'hidden', // clips the gold star to the filled fraction
  },
  caption: { marginTop: 4 },
});