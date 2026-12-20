// src/theme/index.js
// One place to import the whole theme from:
//   import { colors, fonts, textStyles, spacing, radii, motion, useTheme } from '../theme';

export { colors } from './colors';
export { fonts, fontKeys, textStyles } from './typography';
export {
  PATHWAYS,
  PATHWAY_SLUGS,
  DEFAULT_ACCENT,
  DEFAULT_BANNER,
  getAccent,
  getBanner,
} from './pathways';
export { useTheme } from './useTheme';
export { motion, motionMs } from './motion';

// Spacing scale (in density-independent pixels)
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  huge: 32,
};

// Corner radii, matching the website's rounded cards and pill buttons
export const radii = {
  sm: 8,
  md: 10,
  card: 12,
  lg: 14,
  box: 16,
  panel: 18,
  pill: 999,
};

// Layout numbers used by several screens
export const layout = {
  screenPadding: 16,
  tabBarHeight: 62,
  posterAspect: 2 / 3, // width / height, same as the website's aspect-ratio: 2/3
};