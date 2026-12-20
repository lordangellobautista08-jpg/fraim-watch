// src/theme/typography.js
// The website uses Inter. In React Native each weight is a separate font
// FAMILY NAME, so we never use fontWeight here; we pick the family instead.
// These names come from @expo-google-fonts/inter and are loaded in app/_layout.js.

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extrabold: 'Inter_800ExtraBold',
};

// Passed to useFonts() in the root layout so every weight is ready before the
// first screen shows. (Values are filled in there; this list is just the keys.)
export const fontKeys = [
  'Inter_400Regular',
  'Inter_500Medium',
  'Inter_600SemiBold',
  'Inter_700Bold',
  'Inter_800ExtraBold',
];

// Ready-made text styles, mirroring the website's classes.
// Use them like:  <Text style={textStyles.h1}>...</Text>
export const textStyles = {
  // "FRAME / MARVEL ARCHIVE" wordmark
  brand: {
    fontFamily: fonts.extrabold,
    fontSize: 13,
    letterSpacing: 2,
  },
  // Small uppercase labels like "DASHBOARD"
  eyebrow: {
    fontFamily: fonts.extrabold,
    fontSize: 10,
    letterSpacing: 1.9,
    textTransform: 'uppercase',
  },
  h1: {
    fontFamily: fonts.extrabold,
    fontSize: 30,
    lineHeight: 33,
    letterSpacing: -1.2,
  },
  h2: {
    fontFamily: fonts.bold,
    fontSize: 15,
    letterSpacing: 0.3,
  },
  h3: {
    fontFamily: fonts.bold,
    fontSize: 19,
    lineHeight: 22,
    letterSpacing: -0.5,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyStrong: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    lineHeight: 22,
  },
  muted: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  small: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  tiny: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 14,
  },
  // Card titles under posters
  cardTitle: {
    fontFamily: fonts.bold,
    fontSize: 12,
    lineHeight: 15,
    letterSpacing: -0.3,
  },
  button: {
    fontFamily: fonts.extrabold,
    fontSize: 14,
  },
  pill: {
    fontFamily: fonts.medium,
    fontSize: 12,
  },
  // Big numbers on the dashboard (e.g. "42%")
  stat: {
    fontFamily: fonts.extrabold,
    fontSize: 30,
    letterSpacing: -1.5,
  },
};