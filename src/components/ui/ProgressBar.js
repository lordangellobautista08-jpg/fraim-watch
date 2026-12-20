// src/components/ui/ProgressBar.js
// Thin rounded bar with an accent gradient fill (the website's ".track/.fill").
//
// Two ways to use it:
//   <ProgressBar value={42} />              // 0 to 100
//   <ProgressBar done={5} total={12} />     // it works out the percent

import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme';
import { percent } from '../../lib/format';

export default function ProgressBar({ value, done, total, height = 6, style }) {
  const { colors, accent } = useTheme();

  const raw = value !== undefined ? value : percent(done || 0, total || 0);
  const pct = Math.max(0, Math.min(100, Number(raw) || 0));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: pct }}
      style={[
        styles.track,
        { height, backgroundColor: colors.track, borderRadius: height },
        style,
      ]}
    >
      <LinearGradient
        colors={[accent.main, accent.soft]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ width: `${pct}%`, height: '100%', borderRadius: height }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { overflow: 'hidden', width: '100%' },
});