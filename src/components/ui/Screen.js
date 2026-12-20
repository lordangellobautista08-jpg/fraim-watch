// src/components/ui/Screen.js
// The base of every screen: dark background, the soft accent glow in the
// top-right corner (like the website), and safe-area padding so content
// doesn't slide under the phone's status bar.
//
// Props:
//   scroll         true = the content scrolls, false = fixed layout
//   padded         true = adds left/right padding (default true)
//   edges          which screen edges get safe-area padding (default: top only,
//                  because the bottom tab bar handles the bottom)
//   style          extra styles for the outer container
//   contentStyle   extra styles for the content area
//   refreshControl optional pull-to-refresh element (used on scrolling screens)

import { ScrollView, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, spacing, layout } from '../../theme';

export default function Screen({
  children,
  scroll = false,
  padded = true,
  edges = ['top'],
  style,
  contentStyle,
  refreshControl,
}) {
  const { colors, accent } = useTheme();

  const padding = padded ? { paddingHorizontal: layout.screenPadding } : null;

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }, style]}>
      {/* The faint accent-colored glow in the top-right corner */}
      <LinearGradient
        colors={[accent.glow, 'transparent']}
        start={{ x: 1, y: 0 }}
        end={{ x: 0.3, y: 0.6 }}
        style={styles.glow}
      />

      <SafeAreaView edges={edges} style={styles.flex}>
        {scroll ? (
          <ScrollView
            style={styles.flex}
            contentContainerStyle={[
              padding,
              { paddingTop: spacing.md, paddingBottom: spacing.huge + spacing.xxl },
              contentStyle,
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            refreshControl={refreshControl}
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.flex, padding, contentStyle]}>{children}</View>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 380,
  },
});