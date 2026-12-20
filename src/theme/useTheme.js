// src/theme/useTheme.js
import { useMemo } from 'react';
import { useThemeStore } from '../store/themeStore';
import { colors } from './colors';
import { getAccent, getBanner } from './pathways';

// Usage inside any component:
//   const { colors, accent, banner, activePathway } = useTheme();
//   <View style={{ backgroundColor: accent.main }} />
//
// `colors` never changes. `accent` and `banner` change when a pathway is
// switched on, which re-renders every component that uses this hook.
export function useTheme() {
  const activePathway = useThemeStore((s) => s.activePathway);

  return useMemo(
    () => ({
      colors,
      accent: getAccent(activePathway),
      banner: getBanner(activePathway),
      activePathway,
    }),
    [activePathway]
  );
}