// src/store/themeStore.js
import { create } from 'zustand';

// activePathway is either null (normal red theme) or a pathway slug such as
// 'road-to-endgame'. Any component can read it or change it.
export const useThemeStore = create((set, get) => ({
  activePathway: null,

  // Set a specific pathway (or null to go back to the default)
  setPathway: (slug) => set({ activePathway: slug || null }),

  // Tap once to turn on, tap again to turn off (same as clicking the
  // pathway boxes on the website)
  togglePathway: (slug) =>
    set({ activePathway: get().activePathway === slug ? null : slug }),

  clearPathway: () => set({ activePathway: null }),
}));