// src/theme/pathways.js
// Accent colors change depending on which "pathway" is active, exactly like
// the website's applyTheme(): default is Marvel red, Road to Endgame is purple,
// Road to Doomsday is green.
//
// Field meanings:
//   main / soft / pale : the three accent shades (website --red, --red2, --red3)
//   glow               : the faint tint at the top-right of the background (--glow)
//   recoColor          : tint for "recommended" posters in that pathway
//   optColor           : tint for "optional" posters in that pathway

export const DEFAULT_ACCENT = {
  main: '#e62429',
  soft: '#f06a6e',
  pale: '#f17c80',
  glow: '#2a1014',
  recoColor: 'transparent',
  optColor: 'rgba(230, 36, 41, 0.6)',
};

export const PATHWAYS = {
  'road-to-endgame': {
    name: 'Road to Endgame',
    accent: {
      main: '#8b5cf6',
      soft: '#a78bfa',
      pale: '#c4b5fd',
      glow: '#1d1233',
      recoColor: 'rgba(34, 163, 90, 0.55)',
      optColor: 'rgba(230, 36, 41, 0.6)',
    },
    // Colors for the "UP NEXT" banner gradient (left -> right) and its border
    banner: { a: '#1d1233', b: '#5b34c9', c: '#8b5cf6' },
  },
  'road-to-doomsday': {
    name: 'Road to Doomsday',
    accent: {
      main: '#22a35a',
      soft: '#4ade80',
      pale: '#86efac',
      glow: '#0f2a1a',
      recoColor: 'rgba(63, 0, 144, 0.75)',
      optColor: 'rgba(230, 36, 41, 0.6)',
    },
    banner: { a: '#0f2a1a', b: '#1c7a45', c: '#22a35a' },
  },
};

export const DEFAULT_BANNER = { a: '#1a1a20', b: '#2a2a33', c: '#4a3a2a' };

// List form, handy for rendering the two pathway boxes on the Home screen.
export const PATHWAY_SLUGS = Object.keys(PATHWAYS);

// Give it a slug (or null) and always get a valid accent back.
export function getAccent(slug) {
  return (slug && PATHWAYS[slug] && PATHWAYS[slug].accent) || DEFAULT_ACCENT;
}

export function getBanner(slug) {
  return (slug && PATHWAYS[slug] && PATHWAYS[slug].banner) || DEFAULT_BANNER;
}