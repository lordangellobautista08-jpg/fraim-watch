// src/components/media/StatBox.js
// The dashboard boxes. Two variants:
//
//   variant="stat"  The collection box: small label, big number, caption, progress bar
//       <StatBox label="YOUR COLLECTION" value="42%" caption="25 / 60 watched" progress={42} />
//
//   variant="path"  A tappable pathway box: gold title, caption, progress bar.
//                   active={true} gives it the accent border (pathway is switched on).
//       <StatBox variant="path" title="Road to Endgame" caption="8 / 22 watched"
//                done={8} total={22} active={on} onPress={toggle} />

import { Pressable, View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, textStyles, radii } from '../../theme';
import ProgressBar from '../ui/ProgressBar';

export default function StatBox({
  variant = 'stat',
  label,
  value,
  title,
  caption,
  progress,
  done,
  total,
  active = false,
  onPress,
  style,
}) {
  const { colors, accent } = useTheme();
  const isPath = variant === 'path';

  const borderColor = isPath ? (active ? accent.main : colors.goldLine) : colors.line;
  // The active ring is drawn with a thicker border; padding shrinks by the same
  // amount so the box content never jumps.
  const borderWidth = isPath && active ? 2 : 1;
  const padding = isPath && active ? 15 : 16;

  const body = (
    <>
      {isPath ? (
        <Text style={[textStyles.h2, { color: colors.gold, fontSize: 15, marginBottom: 4 }]}>
          {title}
        </Text>
      ) : (
        <>
          {label ? (
            <Text style={[textStyles.muted, { color: colors.muted }]}>{label}</Text>
          ) : null}
          {value !== undefined ? (
            <Text style={[textStyles.stat, { color: colors.text }]}>{value}</Text>
          ) : null}
        </>
      )}

      {caption ? (
        <Text style={[textStyles.muted, { color: colors.muted }]}>{caption}</Text>
      ) : null}

      <ProgressBar value={progress} done={done} total={total} style={styles.bar} />
    </>
  );

  const box = (pressed) => (
    <LinearGradient
      colors={[colors.surfaceRaised, colors.surfaceDeep]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.box,
        { borderColor, borderWidth, padding },
        pressed && styles.pressed,
        style,
      ]}
    >
      {body}
    </LinearGradient>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ selected: active }}
        accessibilityLabel={title || label}
      >
        {({ pressed }) => box(pressed)}
      </Pressable>
    );
  }

  return <View>{box(false)}</View>;
}

const styles = StyleSheet.create({
  box: { borderRadius: radii.box },
  bar: { marginTop: 10 },
  pressed: { opacity: 0.85 },
});