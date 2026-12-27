// Narrator roster, set by Elias 2026-12-14. He auditioned eleven voices
// against the Cabernet opening and kept four: "I like voices B, G, H, and I.
// Let's rotate them randomly across courses. Use B for this one."
// One narrator per series (never mixed inside a series), assigned by a
// deterministic hash of the series id so the rotation is stable across
// builds and devices, with explicit overrides where Elias has chosen.
// Speed is the synthesis speed the voice was approved at; playback speed
// in the player is separate (1x / 1.25x / 1.5x).

export const NARRATORS = {
  B: {
    key: 'B',
    voiceId: 'avocado_v2:vdc_22255',
    speed: 100,
    description: 'Very deep, avuncular, Southern American male',
  },
  G: {
    key: 'G',
    voiceId: 'avocado_v2:qvd_04873',
    speed: 100,
    description: 'Deep, soothing female',
  },
  H: {
    key: 'H',
    voiceId: 'avocado_v2:vd3_qvd_03269',
    speed: 100,
    description: 'Deep, resonant female',
  },
  I: {
    key: 'I',
    voiceId: 'avocado_v2:TruthTeller',
    speed: 92,
    description: 'Calm, wise male',
  },
};

const ROTATION = ['B', 'G', 'H', 'I'];

// Elias's explicit picks win over the rotation.
const OVERRIDES = {
  'cabernet-sauvignon': 'B',
  'sparkling-wines': 'I', // Elias approved narrator I 2026-12-15
  'pairing-principles': 'B', // Elias approved narrator B 2026-12-15 (rotation would repeat I)
  'selling-on-the-floor': 'G', // rotation repeats H after Tableside Service
  'chardonnay': 'B', // overnight 2026-12-18
  'paso-robles': 'G', // overnight 2026-12-18
  'oak-aging-and-the-cellar': 'H', // overnight 2026-12-18
  'rose-wines': 'I', // overnight 2026-12-18
  'pairing-at-the-steakhouse': 'B', // overnight 2026-12-18
  'decanting': 'G', // split 2026-12-18
  'glassware': 'G', // split 2026-12-18
  'bottle-presentation': 'I', // split 2026-12-18
  'handling-objections': 'H', // split 2026-12-18
  'the-second-bottle': 'B', // split 2026-12-18
  'blind-tasting-method': 'I', // overnight 2026-12-18
  'sauvignon-blanc': 'G', // grapes 2026-12-18
  'riesling': 'H', // grapes 2026-12-18
  'pinot-noir': 'I', // grapes 2026-12-18
  'merlot': 'B', // grapes 2026-12-18
  'loire-valley': 'H', // overnight 2026-12-20 (rotation slot for loire-valley is H)
  'burgundy': 'I', // overnight 2026-12-20, rotation hash of series id
  'bordeaux': 'I', // regions 2026-12-20, rotation hash of series id
  'red-wine': 'H', // overnight 2026-12-20, rotation slot for the id
  'white-wine': 'B', // overnight 2026-12-20, rotation slot for the id
  'fortified-wine': 'I', // overnight 2026-12-20, rotation slot for the id
  'syrah': 'G', // overnight 2026-12-21, narrator set for this course
  'willamette-valley': 'B', // overnight 2026-12-21, narrator set for this course
  'sangiovese': 'H', // overnight 2026-12-22, narrator set for this course
  'tuscany': 'I', // overnight 2026-12-22, narrator set for this course
  'difficult-bottles': 'G', // built early 2026-12-22 (Dec 30 pair), narrator set for this course
  'bottle-formats': 'B', // built early 2026-12-22 (Dec 30 pair), narrator set for this course
  'nebbiolo': 'I', // overnight 2026-12-22 (Dec 23 pair), narrator set for this course
  'champagne': 'H', // overnight 2026-12-22 (Dec 23 pair), narrator set for this course
  'tempranillo': 'B', // overnight 2026-12-23 (Dec 24 pair), narrator set for this course
  'rioja': 'G', // overnight 2026-12-23 (Dec 24 pair), narrator set for this course
  'art-of-blending': 'H', // overnight 2026-12-24 (Dec 25 pair), narrator set for this course
  'orange-wine': 'I', // overnight 2026-12-24 (Dec 25 pair), narrator set for this course
  'rhone-valley': 'I', // overnight 2026-12-24 (Dec 24b pair), narrator set for this course
  'grenache': 'H', // overnight 2026-12-24 (Dec 24b pair), narrator set for this course
  'wine-faults': 'B', // overnight 2026-12-24 (Dec 24a pair), narrator set for this course
  'natural-wine': 'G', // overnight 2026-12-24 (Dec 24a pair), narrator set for this course
  'chenin-blanc': 'G', // overnight 2026-12-24 (Dec 25a pair), narrator set for this course
  'pinot-grigio': 'B', // overnight 2026-12-24 (Dec 25a pair), narrator set for this course
  'piedmont': 'B', // overnight 2026-12-24 (Dec 25b pair), narrator set for this course
  'mosel': 'H', // overnight 2026-12-24 (Dec 25b pair), narrator set for this course
  'cabernet-franc': 'I', // overnight 2026-12-24 (Dec 26a pair), narrator set for this course
  'malbec': 'B', // overnight 2026-12-24 (Dec 26a pair), narrator set for this course
  'veneto': 'G', // overnight 2026-12-24 (Dec 26b pair), narrator set for this course
  'douro-valley': 'H', // overnight 2026-12-24 (Dec 26b pair), narrator set for this course
  'barossa-valley': 'I', // overnight 2026-12-25 (Dec 27b pair), narrator set for this course
  'zinfandel': 'B', // overnight 2026-12-25 (Dec 27b pair), narrator set for this course
  'marlborough': 'G', // overnight 2026-12-25 (Dec 27a pair), narrator set for this course
  'gamay': 'H', // overnight 2026-12-25 (Dec 27a pair), narrator set for this course
  'mendoza': 'I', // overnight 2026-12-26 (Dec 28a pair), narrator set for this course
  'gewurztraminer': 'G', // overnight 2026-12-26 (Dec 28a pair), narrator set for this course
  'ribera-del-duero': 'B', // overnight 2026-12-26 (Dec 28b pair), narrator set for this course
  'albarino': 'H', // overnight 2026-12-26 (Dec 28b pair), narrator set for this course
  'tokaj': 'H', // overnight 2026-12-26 (Dec 29a pair), narrator set for this course
  'gruner-veltliner': 'B', // overnight 2026-12-26 (Dec 29a pair), narrator set for this course
  'stellenbosch': 'G', // overnight 2026-12-26 (Dec 29b pair), narrator set for this course
  'sweet-wine': 'I', // overnight 2026-12-26 (Dec 29b pair), narrator set for this course
  'pairing-with-italian-food': 'B', // overnight 2026-12-26 (Dec 30a half), narrator set for this course
  'pairing-with-french-food': 'G', // overnight 2026-12-26 (Dec 30a half), narrator set for this course
  'pairing-with-japanese-food': 'H', // overnight 2026-12-26 (Dec 30a half), narrator set for this course
  'pairing-with-mexican-food': 'I', // overnight 2026-12-26 (Dec 30b half), narrator set for this course
  'pairing-with-chinese-food': 'B', // overnight 2026-12-26 (Dec 30b half), narrator set for this course
  'pairing-with-indian-food': 'G', // overnight 2026-12-26 (Dec 30b half), narrator set for this course
  'pairing-with-spicy-cuisines': 'H', // overnight 2026-12-26 (Dec 31a half), narrator set for this course
  'pairing-with-seafood': 'I', // overnight 2026-12-26 (Dec 31a half), narrator set for this course
  'cheese-and-charcuterie': 'B', // overnight 2026-12-26 (Dec 31b half), narrator set for this course
  'pairing-with-dessert': 'G', // overnight 2026-12-26 (Dec 31b half), narrator set for this course
  'selling-wine-by-budget': 'H', // overnight 2026-12-26 (Dec 31b half), narrator set for this course
  'organic-and-biodynamic': 'I', // overnight 2026-12-27 (final course), narrator set for this course
};

// FNV-1a hash of the series id → stable pseudo-random rotation slot.
function rotationKey(seriesId) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seriesId.length; i += 1) {
    hash ^= seriesId.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return ROTATION[(hash >>> 0) % ROTATION.length];
}

export function narratorForSeries(seriesId) {
  return NARRATORS[OVERRIDES[seriesId] ?? rotationKey(seriesId)];
}
