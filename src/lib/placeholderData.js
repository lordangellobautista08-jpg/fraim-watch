// src/lib/placeholderData.js
// All sample data used by the Phase 1 placeholder screens in one place.
// In Phase 3 this gets replaced by real data from Supabase, so nothing here
// is imported by the reusable components, only by the screens.
//
// Fields on each title mirror the real "movies" table the website uses:
//   id, title, release_year, kind, studio, phase, timeline_order, watched
// Extra placeholder-only fields:
//   forYou    true = shows only under the "For You" tab
//   pathway   which pathway the title belongs to (for the poster tint demo)
//   viewing   'recommended' | 'optional' (how the pathway treats it)

export const PLACEHOLDER_USER = {
  name: 'Marvel Fan',
  email: 'fan@example.com',
};

export const PLACEHOLDER_MOVIES = [
  { id: 1, title: 'Iron Man', release_year: 2008, kind: 'movie', studio: 'Marvel Studios', phase: 'Phase One', timeline_order: 2, watched: true, pathway: 'road-to-endgame', viewing: 'recommended' },
  { id: 2, title: 'The Incredible Hulk', release_year: 2008, kind: 'movie', studio: 'Marvel Studios', phase: 'Phase One', timeline_order: 3, watched: true, pathway: 'road-to-endgame', viewing: 'optional' },
  { id: 3, title: 'Iron Man 2', release_year: 2010, kind: 'movie', studio: 'Marvel Studios', phase: 'Phase One', timeline_order: 4, watched: false, pathway: 'road-to-endgame', viewing: 'recommended' },
  { id: 4, title: 'Captain America: The First Avenger', release_year: 2011, kind: 'movie', studio: 'Marvel Studios', phase: 'Phase One', timeline_order: 1, watched: true, pathway: 'road-to-endgame', viewing: 'recommended' },
  { id: 5, title: 'The Avengers', release_year: 2012, kind: 'movie', studio: 'Marvel Studios', phase: 'Phase One', timeline_order: 6, watched: true, pathway: 'road-to-endgame', viewing: 'recommended' },
  { id: 6, title: 'Guardians of the Galaxy', release_year: 2014, kind: 'movie', studio: 'Marvel Studios', phase: 'Phase Two', timeline_order: 9, watched: false, pathway: null, viewing: null },
  { id: 7, title: 'Avengers: Endgame', release_year: 2019, kind: 'movie', studio: 'Marvel Studios', phase: 'Phase Three', timeline_order: 20, watched: false, pathway: 'road-to-endgame', viewing: 'recommended' },
  { id: 8, title: 'WandaVision', release_year: 2021, kind: 'series', studio: 'Marvel Studios', phase: 'Phase Four', timeline_order: 25, watched: false, pathway: 'road-to-doomsday', viewing: 'recommended' },
  { id: 9, title: 'Loki', release_year: 2021, kind: 'series', studio: 'Marvel Studios', phase: 'Phase Four', timeline_order: 26, watched: false, pathway: 'road-to-doomsday', viewing: 'optional' },
  { id: 10, title: "Agents of S.H.I.E.L.D.", release_year: 2013, kind: 'series', studio: 'Marvel Television', phase: null, timeline_order: null, watched: false, pathway: null, viewing: null },
  { id: 11, title: 'X-Men: Days of Future Past', release_year: 2014, kind: 'movie', studio: '20th Century Fox', phase: null, timeline_order: null, watched: false, pathway: null, viewing: null },
  { id: 12, title: 'Spider-Man: Into the Spider-Verse', release_year: 2018, kind: 'movie', studio: 'Sony Pictures', phase: null, timeline_order: null, watched: false, pathway: 'road-to-doomsday', viewing: 'optional' },
  // "For You" exclusives (hidden from All / Movies / Series, like the website)
  { id: 13, title: 'Attack on Titan', release_year: 2013, kind: 'series', studio: 'Wit Studio', phase: null, timeline_order: null, watched: false, forYou: true, pathway: null, viewing: null },
  { id: 14, title: 'Death Note', release_year: 2006, kind: 'series', studio: 'Madhouse', phase: null, timeline_order: null, watched: false, forYou: true, pathway: null, viewing: null },
];

// Collection numbers are worked out from the list above (not counting For You titles)
const regular = PLACEHOLDER_MOVIES.filter((m) => !m.forYou);
export const COLLECTION_STATS = {
  done: regular.filter((m) => m.watched).length,
  total: regular.length,
};

// Pathway boxes on the Home screen (names come from the theme's PATHWAYS)
export const PATHWAY_STATS = [
  { slug: 'road-to-endgame', done: 3, total: 22 },
  { slug: 'road-to-doomsday', done: 1, total: 8 },
];

// Ids shown under "Continue Watching"
export const CONTINUE_WATCHING_IDS = [8, 5, 3];

// The "UP NEXT" banner text. It changes when a pathway is switched on.
export const UP_NEXT = {
  default: { title: 'Iron Man 2', subtitle: 'Road to Endgame · required · 18 required left' },
  'road-to-endgame': { title: 'Iron Man 2', subtitle: 'Road to Endgame · required · 18 required left' },
  'road-to-doomsday': { title: 'WandaVision', subtitle: 'Road to Doomsday · recommended' },
};

// Progress lists on the Menu screen
export const PHASE_PROGRESS = [
  { name: 'Phase One', done: 4, total: 6 },
  { name: 'Phase Two', done: 2, total: 11 },
  { name: 'Phase Three', done: 1, total: 11 },
  { name: 'Phase Four', done: 0, total: 12 },
  { name: 'Phase Five', done: 0, total: 9 },
  { name: 'Phase Six', done: 0, total: 5 },
];

export const STUDIO_PROGRESS = [
  { name: 'Marvel Studios', done: 7, total: 43 },
  { name: '20th Century Fox', done: 0, total: 12 },
  { name: 'Sony Pictures', done: 1, total: 9 },
  { name: 'Marvel Television', done: 0, total: 8 },
];

export const PLACEHOLDER_CHARACTERS = [
  { no: 1, name: 'Tony Stark', alias: 'Iron Man', actor: 'Robert Downey Jr.', phase: 'Phase One' },
  { no: 2, name: 'Steve Rogers', alias: 'Captain America', actor: 'Chris Evans', phase: 'Phase One' },
  { no: 3, name: 'Thor', alias: 'God of Thunder', actor: 'Chris Hemsworth', phase: 'Phase One' },
  { no: 4, name: 'Natasha Romanoff', alias: 'Black Widow', actor: 'Scarlett Johansson', phase: 'Phase One' },
  { no: 5, name: 'Bruce Banner', alias: 'Hulk', actor: 'Mark Ruffalo', phase: 'Phase One' },
  { no: 6, name: 'Loki', alias: 'God of Mischief', actor: 'Tom Hiddleston', phase: 'Phase One' },
  { no: 7, name: 'Peter Quill', alias: 'Star-Lord', actor: 'Chris Pratt', phase: 'Phase Two' },
  { no: 8, name: 'Wanda Maximoff', alias: 'Scarlet Witch', actor: 'Elizabeth Olsen', phase: 'Phase Two' },
  { no: 9, name: 'Stephen Strange', alias: 'Doctor Strange', actor: 'Benedict Cumberbatch', phase: 'Phase Three' },
  { no: 10, name: 'Peter Parker', alias: 'Spider-Man', actor: 'Tom Holland', phase: 'Phase Three' },
  { no: 11, name: 'Wade Wilson', alias: 'Deadpool', actor: 'Ryan Reynolds', phase: 'Phase Six' },
  { no: 12, name: 'Charles Xavier', alias: 'Professor X', actor: 'Patrick Stewart', phase: 'Phase Six' },
];