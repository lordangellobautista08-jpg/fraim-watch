// src/lib/constants.js
// Shared lists copied from the website's JavaScript.

// Human-readable names for the "kind" column in the movies table
export const KIND = {
  movie: 'Movie',
  series: 'Series',
  short: 'Short',
  special: 'Special',
  assembled: 'Assembled',
};

export const PHASES = [
  'Phase One',
  'Phase Two',
  'Phase Three',
  'Phase Four',
  'Phase Five',
  'Phase Six',
];

// The order that sections appear in on the Library screen
export const ORDER = [
  ...PHASES,
  '20th Century Fox',
  'Sony Pictures',
  'Marvel Television',
  'Other studios',
];

// Studios that get their own section when a title has no MCU phase
export const STUDIO_GROUPS = ['20th Century Fox', 'Sony Pictures', 'Marvel Television'];

// The tabs along the top of the Library screen
export const LIBRARY_MODES = [
  { key: 'all', label: 'All' },
  { key: 'movies', label: 'Movies' },
  { key: 'series', label: 'Series' },
  // "For You" is added later, only for accounts that have exclusive titles
];

// Sort options on the filter panel
export const SORT_OPTIONS = [
  { key: 'r', label: 'Release order' },
  { key: 't', label: 'MCU timeline order' },
  { key: 'a', label: 'A–Z' },
];