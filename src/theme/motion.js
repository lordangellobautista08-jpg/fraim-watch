// src/theme/motion.js
// The app's shared "motion language". Every animation reads its timing from
// here, so the whole app feels consistent, and changing one number here changes
// it everywhere.
//
// Rules we follow:
//   - Subtle and quick. Nothing should make the user wait for an animation.
//   - Only animate transform (scale/move) and opacity. They are cheap and can
//     run on the native side, which saves battery.
//   - Every animation must respect the "reduced motion" setting (see
//     src/hooks/useReducedMotion.js).

import { Easing } from 'react-native';

export const motion = {
  // How long things take (milliseconds)
  duration: {
    instant: 90, // finger goes down
    fast: 140, // finger comes up, small fades
    base: 220, // content appearing
    slow: 360, // larger moves
  },

  // The "feel" of the movement
  easing: {
    standard: Easing.bezier(0.2, 0, 0, 1), // general purpose
    decelerate: Easing.bezier(0, 0, 0, 1), // things arriving / settling
    accelerate: Easing.bezier(0.3, 0, 1, 1), // things leaving
  },

  // Scale factors (1 = normal size)
  scale: {
    press: 0.97, // buttons and chips
    pressCard: 0.96, // posters and larger tiles
    focus: 1.05, // item highlighted by a keyboard / TV remote
  },

  // Opacity values
  opacity: {
    pressed: 0.85, // used instead of scaling when reduced motion is on
    disabled: 0.5,
  },
};

// Handy for later: motionMs(reduced, 220) gives 0 when reduced motion is on.
export function motionMs(reduced, ms) {
  return reduced ? 0 : ms;
}