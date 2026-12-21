// src/components/auth/AuthShell.js
// The shared layout of every authentication screen:
//   - a "poster wall" of softly tilted, dimmed color tiles at the top
//     (static decoration, no network images, no looping animation)
//   - the FRAIM / WATCH wordmark, a title and a subtitle
//   - a card that holds the form, which fades and rises in once
//   - a footer area for links
//   - keyboard handling: the content scrolls, so a field is never trapped
//     behind the keyboard
//
//   <AuthShell title="Welcome back" subtitle="..." footer={<TextLink .../>}>
//     ...form fields...
//   </AuthShell>

import { useEffect, useRef } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, textStyles, spacing, radii, motion } from '../../theme';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { hue } from '../../lib/hue';

// Decorative tiles. The text only decides each tile's color.
const TILES = [
  { key: 'a', left: '-8%', top: 56, rotate: '-10deg', seed: 'Skyline' },
  { key: 'b', left: '17%', top: 14, rotate: '6deg', seed: 'Midnight' },
  { key: 'c', left: '43%', top: 62, rotate: '-5deg', seed: 'Voyager' },
  { key: 'd', left: '69%', top: 20, rotate: '9deg', seed: 'Gridiron' },
  { key: 'e', left: '93%', top: 66, rotate: '-8deg', seed: 'Echoes' },
];

export default function AuthShell({ title, subtitle, children, footer }) {
  const { colors, accent } = useTheme();
  const reduced = useReducedMotion();

  // One gentle entrance (fade + small rise). Skipped when reduced motion is on.
  const enter = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  useEffect(() => {
    if (reduced) {
      enter.setValue(1);
      return;
    }
    Animated.timing(enter, {
      toValue: 1,
      duration: motion.duration.slow,
      easing: motion.easing.decelerate,
      useNativeDriver: true,
    }).start();
  }, [reduced, enter]);

  const translateY = enter.interpolate({ inputRange: [0, 1], outputRange: [14, 0] });

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      {/* Soft accent glow, same idea as the other screens */}
      <LinearGradient
        colors={[accent.glow, 'transparent']}
        start={{ x: 1, y: 0 }}
        end={{ x: 0.3, y: 0.6 }}
        pointerEvents="none"
        style={styles.glow}
      />

      {/* Poster wall */}
      <View style={styles.backdrop} pointerEvents="none">
        {TILES.map((tile) => (
          <LinearGradient
            key={tile.key}
            colors={[hue(tile.seed), '#0d0d12']}
            start={{ x: 0.3, y: 0 }}
            end={{ x: 0.7, y: 1 }}
            style={[
              styles.tile,
              {
                left: tile.left,
                top: tile.top,
                borderColor: colors.whiteLine,
                transform: [{ rotate: tile.rotate }],
              },
            ]}
          />
        ))}
        {/* Fades the wall into the page background */}
        <LinearGradient
          colors={['transparent', colors.bg]}
          locations={[0.2, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <SafeAreaView edges={['top', 'bottom']} style={styles.flex}>
        <KeyboardAvoidingView behavior="padding" style={styles.flex}>
          <ScrollView
            style={styles.flex}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
          >
            <Animated.View style={{ opacity: enter, transform: [{ translateY }] }}>
              <Text style={[textStyles.brand, { color: colors.text }]}>
                FRAIM <Text style={{ color: accent.main }}>/</Text> WATCH
              </Text>

              <Text style={[textStyles.h1, styles.title, { color: colors.text }]}>{title}</Text>
              {subtitle ? (
                <Text style={[textStyles.muted, styles.subtitle, { color: colors.muted }]}>
                  {subtitle}
                </Text>
              ) : null}

              <View
                style={[
                  styles.card,
                  { backgroundColor: colors.surfaceRaised, borderColor: colors.lineStrong },
                ]}
              >
                {children}
              </View>

              {footer ? <View style={styles.footer}>{footer}</View> : null}
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  glow: { position: 'absolute', top: 0, left: 0, right: 0, height: 380 },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 340,
    overflow: 'hidden',
    opacity: 0.55,
  },
  tile: {
    position: 'absolute',
    width: 112,
    height: 168,
    borderRadius: radii.card,
    borderWidth: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 140,
    paddingBottom: spacing.xxl,
  },
  title: { marginTop: 14, fontSize: 30, lineHeight: 33 },
  subtitle: { marginTop: 6, marginBottom: 18 },
  card: {
    borderWidth: 1,
    borderRadius: radii.panel,
    padding: 18,
  },
  footer: { marginTop: 14, alignItems: 'center' },
});