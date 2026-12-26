// Episode collections as TAG QUERIES (reworked 2026-12-15, Elias).
//
// A collection is no longer a hand-built list of lesson refs. It is a
// tag: every lesson carrying that tag, from any course, in catalog
// order. The metadata is the catalog, tag lessons well (data/tags.js)
// and rows build themselves, the way streaming platforms do it.
//
// TO ADD A FUTURE HOMEPAGE ROW (config only, no component changes):
//   { id: 'wines-from-alsace', title: 'Wines from Alsace',
//     subtitle: 'one region, every grape', tag: 'alsace' }
// It resolves the moment lessons tagged `alsace` exist, wherever they
// live. Empty collections drop out silently.
//
// Homepage renders NO collection rows for now (Elias, 2026-12-15:
// courses only). These definitions stay as the ready-made row config
// for when he wants them back; getCollections() in service.js resolves
// them, search already finds single episodes by tag.

export const collections = [
  {
    id: 'start-selling',
    title: 'Start Selling',
    subtitle: 'the selling lessons from across the library',
    tag: 'selling',
  },
  {
    id: 'traditional-method',
    title: 'The Traditional Method',
    subtitle: 'second fermentation in bottle, everywhere it lives',
    tag: 'traditional-method',
  },
];
