// Curated episode collections (set 2026-12-15, Elias): single lessons are
// completable anytime, discoverable on their own — not only inside their
// series. A collection is a homepage row of individual lessons ("episodes")
// that may mix lessons from different courses.
//
// TO ADD A COLLECTION (config only — no component changes):
//   1. Add an object below: { id, title, subtitle, lessons: [...] }.
//   2. Each lesson ref is "courseId/lessonId"
//      (e.g. "cabernet-sauvignon/cabernet-sauvignon-l4") or
//      "courseId:Lesson Title" (e.g. "bordeaux:Left Bank vs Right Bank").
//      Title refs survive lesson renumbering; id refs are exact.
//   3. Order in the array is the order on the homepage. Unknown refs are
//      skipped silently, so a collection can be drafted ahead of content.
// Rows render on Home after Trending, before the category library rows.
// Premium lessons keep the quiet lock and route free users to /premium.

export const collections = [
  {
    id: 'cabernet-around-the-world',
    title: 'Cabernet Around the World',
    subtitle: 'one grape, nine homes',
    lessons: [
      'cabernet-sauvignon/cabernet-sauvignon-l3', // Napa Valley
      'cabernet-sauvignon/cabernet-sauvignon-l4', // Bordeaux
      'cabernet-sauvignon/cabernet-sauvignon-l5', // Australia
      'cabernet-sauvignon/cabernet-sauvignon-l6', // Chile
      'cabernet-sauvignon/cabernet-sauvignon-l7', // Argentina
      'cabernet-sauvignon/cabernet-sauvignon-l8', // Italy
      'cabernet-sauvignon/cabernet-sauvignon-l9', // Spain
      'cabernet-sauvignon/cabernet-sauvignon-l10', // South Africa
      'cabernet-sauvignon/cabernet-sauvignon-l11', // Washington
    ],
  },
  {
    id: 'start-selling',
    title: 'Start Selling',
    subtitle: 'capstones from across the library',
    lessons: [
      'cabernet-sauvignon:Selling Cabernet Sauvignon',
      'napa-valley:Selling Napa Valley',
      'the-grapevine:Selling the Vineyard',
      'from-vine-to-bottle:Selling Winemaking at the Table',
      'sparkling-wines:Selling Sparkling',
    ],
  },
];
