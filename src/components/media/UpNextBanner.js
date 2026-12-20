// src/components/media/UpNextBanner.js
// The "UP NEXT" banner from the Home screen: a pathway-colored gradient, a
// poster image fading in from the left, and the title and subtitle on the right.
//
// The colors come from the theme: when a pathway is active the banner turns
// purple (Endgame) or green (Doomsday), otherwise it stays neutral. You can
// also pass your own `banner` colors ({ a, b, c }).
//
// Example:
//   <UpNextBanner title="Iron Man" subtitle="Road to Endgame · required · 12 required left"
//                 imageUrl={url} onPress={() => openTitle(id)} />

import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, textStyles, radii } from '../../theme';

export default function UpNextBanner({ title, subtitle, imageUrl, banner, onPress, style }) {
  const { banner: themeBanner } = useTheme();
  const b = banner || themeBanner; // { a: dark, b: mid, c: border }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Up next: ${title}`}
      style={({ pressed }) => [
        styles.wrap,
        { borderColor: b.c },
        pressed && styles.pressed,
        style,
      ]}
    >
      {/* Background gradient: solid dark on the left, brighter to the right */}
      <LinearGradient
        colors={[b.a, b.a, b.b]}
        locations={[0, 0.32, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Poster on the left (36% of the width) that fades into the background */}
      {imageUrl ? (
        <View style={styles.imgWrap} pointerEvents="none">
          <Image
            source={{ uri: imageUrl }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="top"
            transition={150}
          />
          <LinearGradient
            colors={['transparent', b.a]}
            start={{ x: 0.55, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </View>
      ) : null}

      <View style={styles.text}>
        <Text style={[textStyles.eyebrow, styles.kicker]}>UP NEXT</Text>
        <Text numberOfLines={2} style={styles.title}>
          {title}
        </Text>
        {subtitle ? (
          <Text numberOfLines={2} style={styles.sub}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 104,
    borderRadius: radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
    justifyContent: 'center',
    marginBottom: 6,
  },
  pressed: { opacity: 0.9 },
  imgWrap: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '36%',
  },
  text: {
    marginLeft: '38%',
    paddingVertical: 8,
    paddingRight: 14,
    paddingLeft: 4,
    gap: 2,
  },
  kicker: { color: '#ffffffb8', letterSpacing: 1.8 },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
    lineHeight: 20,
    letterSpacing: -0.3,
    color: '#f4f4f5',
  },
  sub: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 15,
    color: '#ffffffc8',
  },
});