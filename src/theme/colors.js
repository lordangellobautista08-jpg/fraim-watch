// src/theme/colors.js
// Every color here is taken from the :root variables and rules in the FRAME website.
// "accent" colors (red) are NOT here on purpose: they change with the active
// pathway, so they live in pathways.js.

export const colors = {
  // Backgrounds
  bg: '#09090b',
  surface: '#121216', // poster cards
  surfaceAlt: '#141418', // pills, small buttons
  surfaceRaised: '#17171d', // dashboard boxes, login card
  surfaceDeep: '#101014', // filter panel, locked blocks
  surfacePanel: '#15151a', // side panel, progress panel
  surfaceInput: '#131318', // search and select inputs
  surfaceField: '#0d0d11', // text fields
  surfaceCheck: '#1b1b21', // "Mark as watched" button

  // Lines and borders
  line: '#292930',
  lineStrong: '#383840', // panels
  lineField: '#34343c', // text field border
  lineHover: '#56515a', // pressed / hover border

  // Text
  text: '#f4f4f5',
  textSoft: '#d6d6dc',
  textBody: '#c9c9d1',
  textDim: '#b5b5be',
  muted: '#92929d',

  // Gold highlight (phase headings, pathway chips)
  gold: '#e7bd72',
  goldLine: '#4a3a2a', // gold-tinted border

  // Utility
  white: '#ffffff',
  black: '#000000',
  scrim: '#000000e6', // dark overlay behind modals (~90%)
  scrimSoft: '#000000b3', // lighter overlay (~70%)
  whiteFaint: '#ffffff0d', // very light highlight
  whiteLine: '#ffffff2a', // poster decoration lines
  whiteLabel: '#ffffffa0', // small text on posters
  track: '#303038', // progress bar background
  ratingOff: '#3a3a43', // empty star
};