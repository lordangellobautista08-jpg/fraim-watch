// src/hooks/useReducedMotion.js
// Tells components whether the user asked their phone to cut back on animation
// (Android: Settings > Accessibility > "Remove animations").
//
// Usage inside a component:
//   const reduced = useReducedMotion();
//   if (reduced) { /* skip the animation */ }
//
// There is ONE shared listener for the whole app, no matter how many
// components use this hook, which keeps things light.

import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

let current = false; // the latest known value
let started = false;
const listeners = new Set();

function apply(value, announce) {
  const next = !!value;
  const changed = next !== current;
  current = next;

  // Development-only note in the terminal (handy while testing)
  if (__DEV__ && (announce || changed)) {
    console.log('[motion] reduce motion:', next);
  }

  if (changed) {
    listeners.forEach((listener) => listener(next));
  }
}

// Starts watching once (the first time anything asks).
function start() {
  if (started) return;
  started = true;

  // Remove an older listener left over from a development Fast Refresh
  if (globalThis.__fraimWatchReduceMotionSub) {
    globalThis.__fraimWatchReduceMotionSub.remove();
  }

  AccessibilityInfo.isReduceMotionEnabled()
    .then((value) => apply(value, true))
    .catch(() => {});

  globalThis.__fraimWatchReduceMotionSub = AccessibilityInfo.addEventListener(
    'reduceMotionChanged',
    (value) => apply(value, false)
  );
}

// For code that is not a component (rare). Returns the current value.
export function getReducedMotion() {
  start();
  return current;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    start();
    return current;
  });

  useEffect(() => {
    start();
    listeners.add(setReduced);
    setReduced(current); // catch up if it changed before we subscribed
    return () => {
      listeners.delete(setReduced);
    };
  }, []);

  return reduced;
}