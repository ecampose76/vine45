// Catalog, finished courses only (Elias, 2026-12-15: no placeholders).
// Eleven series across nine categories, each with real lesson content and
// narration, ending in a "Sell it" capstone. New series are added here
// only when built. Components never import this file directly; they go
// through src/data/service.js. Local stand-in for Supabase tables:
// courses / modules / lessons / quizzes.

import { cabernetContent } from './cabernet-content.js';
import { napaContent } from './napa-content.js';
import { sonomaContent } from './sonoma-content.js';
import { vineToBottleContent } from './vine-to-bottle-content.js';
import { grapevineContent } from './grapevine-content.js';
import { sparklingContent } from './sparkling-content.js';
import { structureContent } from './structure-content.js';
import { pairingContent } from './pairing-content.js';
import { tablesideContent } from './tableside-content.js';
import { sellingContent } from './selling-content.js';
import { hospitalityGuestExperienceContent } from './hospitality-guest-experience-content.js';
import { narratorForSeries } from './voices.js';
import { lessonTags } from './tags.js';

const PLACEHOLDER_BODY = [
  'This lesson is still being written. When it lands, it’ll be a short, focused read, the kind you finish with a coffee and remember at the table.',
  'Every Vine45 lesson earns its place: plain language, key takeaways, and a voice in your ear when you’d rather listen than read.',
];

// Placeholder lesson structure: real headings/labels, placeholder prose.
// Real content replaces these fields lesson by lesson when drafting is
// commissioned; the player renders whatever structure a lesson carries.
const PLACEHOLDER_SECTIONS = [
  {
    heading: 'The short version',
    paragraphs: [
      'Placeholder opening, the one idea this lesson teaches, in plain language, before any detail. Short enough to remember at the table.',
      'Placeholder depth, the why behind it, with an example a guest would actually understand.',
    ],
  },
  {
    heading: 'Why it matters at the table',
    paragraphs: [
      'Placeholder application, how this turns into a better recommendation, a better pour, or a better conversation with the guest in front of you.',
    ],
  },
];

const PLACEHOLDER_CALLOUT = {
  label: 'Worth knowing',
  text: 'Placeholder pull-quote, the one line from this lesson worth repeating to a guest.',
};

const PLACEHOLDER_TASTE_THIS =
  'Placeholder: a two-minute thing to try with a real glass will live here, pour, compare, notice.';

const PLACEHOLDER_TAKEAWAYS = [
  'Placeholder takeaway one, the headline idea.',
  'Placeholder takeaway two, what to say at the table.',
  'Placeholder takeaway three, what to watch for in the glass.',
];

function lesson(courseId, n, title, type = 'read', extra = {}) {
  return {
    id: `${courseId}-l${n}`,
    title,
    type, // 'read' | 'quiz' | 'video'
    // Placeholder durations, 4-8 min: short lessons that respect a shift.
    minutes: type === 'quiz' ? 4 : type === 'video' ? 5 + (n % 3) : 5 + (n % 4),
    body: PLACEHOLDER_BODY,
    sections: PLACEHOLDER_SECTIONS,
    callout: PLACEHOLDER_CALLOUT,
    tasteThis: PLACEHOLDER_TASTE_THIS,
    takeaways: PLACEHOLDER_TAKEAWAYS,
    capstone: false, // series builder flags the final "Sell it" lesson
    ...extra,
  };
}

function moduleQuiz(courseId, n, label) {
  return lesson(courseId, n, label, 'quiz', {
    body: [],
    sections: [],
    callout: null,
    tasteThis: null,
    takeaways: [],
    quiz: [
      {
        q: 'Placeholder question one?',
        options: ['Option A', 'Option B', 'Option C'],
        answer: 0,
        why: 'Placeholder explanation.',
      },
      {
        q: 'Placeholder question two?',
        options: ['Option A', 'Option B', 'Option C'],
        answer: 1,
        why: 'Placeholder explanation.',
      },
      {
        q: 'Placeholder question three?',
        options: ['Option A', 'Option B', 'Option C'],
        answer: 2,
        why: 'Placeholder explanation.',
      },
    ],
  });
}

// Artwork (2026-12-14): every series has its own poster and every lesson
// its own thumbnail, 143 distinct real photos (Pexels free license),
// sources in design/ARTWORK-SOURCES.md. Paths are derived from ids:
// series poster assets/series/<series-id>.jpg, lesson thumb
// assets/lessons/<lesson-id>.jpg. The old 8-photo rotation is retired;
// those files remain only where lesson figures reference them.

// Tag slug: 'Wine Styles' -> 'wine-styles', 'At the table' -> 'at-the-table'.
const tagSlug = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Lesson tags (tags.js): base category + module slugs merged with the
// lesson's explicit topic tags, deduped. 3-7 per lesson by design.
function tagsFor(course, moduleTitle, title) {
  const base = [tagSlug(course.row), tagSlug(moduleTitle)];
  const explicit = lessonTags[course.id]?.[title] ?? [];
  return [...new Set([...explicit, ...base])];
}

// Compact series builder. `modules` is [[moduleTitle, [lessonTitles]], ...];
// a title starting with "QUIZ:" becomes a placeholder quiz lesson. Every
// series ends with its "Sell it" capstone as the final lesson. `content`
// optionally maps lesson titles to real fields (sections, callout,
// tasteThis, takeaways, minutes, quiz) overriding the placeholders.
function series({ modules, videos = {}, content = {}, ...rest }) {
  const total = modules.reduce((sum, [, titles]) => sum + titles.length, 0);
  let n = 0;
  return {
    ...rest,
    artwork: `assets/series/${rest.id}.jpg`,
    // One narrator per series from the four-voice roster (voices.js):
    // deterministic pseudo-random rotation by series id, Elias overrides win.
    narrator: narratorForSeries(rest.id),
    modules: modules.map(([title, titles], mi) => ({
      id: `${rest.id}-m${mi + 1}`,
      title,
      lessons: titles.map((t) => {
        n += 1;
        // Distinct thumbnail per lesson (see artwork note above).
        const thumb = { image: `assets/lessons/${rest.id}-l${n}.jpg` };
        if (t.startsWith('QUIZ:')) {
          const label = t.slice(5);
          const quizLesson = moduleQuiz(rest.id, n, label);
          return { ...quizLesson, ...thumb, ...(content[label] ?? {}), tags: tagsFor(rest, title, label) };
        }
        // Final lesson of every series is the "Sell it" capstone; a lesson
        // No video in the MVP: a legacy video field stays in the data but
        // renders as a READ lesson with audio (see DESIGN-SYSTEM.md).
        return lesson(rest.id, n, t, videos[t] ? 'video' : 'read', {
          ...(videos[t] ? { video: videos[t] } : {}),
          capstone: n === total,
          ...thumb,
          ...(content[t] ?? {}),
          tags: tagsFor(rest, title, t),
        });
      }),
    })),
  };
}

export const courses = [
  // ---- Wine Tasting & Evaluation ---------------------------------------
  // Foundation course (Elias, 2026-12-15): structure before pairing.
  // Quiet sequencing only, recommendedBefore note, no gates. The future
  // Pairing Principles course must set startWith -> structure-of-wine
  // (see DESIGN-SYSTEM.md "Sequencing nudges").
  series({
    id: 'structure-of-wine',
    title: 'The Structure of Wine',
    titleParts: ['The Structure', 'of Wine'],
    row: 'Wine Tasting & Evaluation',
    level: 'All levels',
    tier: 'premium',
    synopsis:
      'Sweetness, acidity, tannin, alcohol, body, the architecture inside every glass, and the language that makes pairing make sense.',
    outcomes: [
      'Name and judge every structural component in the glass',
      'Taste systematically, sight to conclusion, with confidence',
      'Use structure language guests understand, and that sells',
    ],
    recommendedBefore: {
      title: 'Wine & Food Pairing',
      note: 'Pairing is structure meeting food. Learn the architecture first and every pairing rule that follows will make sense.',
    },
    content: structureContent,
    modules: [
      ['Understand it', ['Understanding Structure']],
      ['The components', ['Sweetness', 'Acidity', 'Tannin', 'Alcohol', 'Body']],
      [
        'Beyond the components',
        ['Aroma & Flavor', 'Texture & Mouthfeel', 'Balance & Harmony', 'Finish & Length', 'Intensity & Concentration'],
      ],
      ['At the table', ['Reading Structure in the Glass', 'QUIZ:Series check', 'Selling Structure']],
    ],
  }),
  // ---- Grape Varieties -------------------------------------------------
  series({
    id: 'cabernet-sauvignon',
    title: 'Cabernet Sauvignon',
    titleParts: ['Cabernet', 'Sauvignon'],
    row: 'Grape Varieties',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/hero-bordeaux.jpg',
    featured: true,
    synopsis:
      'The most famous red grape on earth. Where it grows, how it tastes, and how to sell it well.',
    outcomes: [
      'Explain Cabernet in one sentence a guest actually understands',
      'Know Cabernet’s nine homes apart in the glass, Napa to Washington',
      'Sell the bottle on value, not discount',
    ],
    videos: {
      'Understanding Cabernet Sauvignon': {
        title: 'The DNA Story of Cabernet Sauvignon',
        duration: '4:00',
        artwork: 'assets/napa.jpg',
      },
    },
    content: cabernetContent,
    modules: [
      ['Understand it', ['Understanding Cabernet Sauvignon', 'Growing Cabernet Sauvignon']],
      [
        'Where it lives',
        [
          'Cabernet Sauvignon in Napa Valley',
          'Cabernet Sauvignon in Bordeaux',
          'Cabernet Sauvignon in Australia',
          'Cabernet Sauvignon in Chile',
          'Cabernet Sauvignon in Argentina',
          'Cabernet Sauvignon in Italy',
          'Cabernet Sauvignon in Spain',
          'Cabernet Sauvignon in South Africa',
          'Cabernet Sauvignon in Washington',
        ],
      ],
      [
        'At the table',
        [
          'Flavor Profile & Structure',
          'Food Pairings',
          'QUIZ:Series check',
          'Selling Cabernet Sauvignon',
        ],
      ],
    ],
  }),
  // ---- Wine Regions ----------------------------------------------------
  series({
    id: 'napa-valley',
    title: 'Napa Valley',
    titleParts: ['Napa', 'Valley'],
    row: 'Wine Regions',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/napa.jpg',
    synopsis:
      'How a small valley became Cabernet’s second capital, and which bottles actually earn their price.',
    outcomes: [
      'Know all 17 sub-AVAs apart in the glass',
      'Taste the valley, district by district',
      'Sell Napa without apologizing for the price tag',
    ],
    content: napaContent,
    modules: [
      [
        'Understand it',
        ['Understanding Napa Valley', 'Valley Floor vs Mountain Fruit', 'The 1976 Judgment of Paris'],
      ],
      [
        'The districts',
        [
          'Los Carneros',
          'Wild Horse Valley',
          'Coombsville',
          'Oak Knoll District',
          'Stags Leap District',
          'Yountville',
          'Oakville',
          'Rutherford',
          'St. Helena',
          'Calistoga',
          'Mount Veeder',
          'Spring Mountain District',
          'Diamond Mountain District',
          'Crystal Springs of Napa Valley',
          'Howell Mountain',
          'Atlas Peak',
          'Chiles Valley',
        ],
      ],
      ['At the table', ['Taste & Structure', 'QUIZ:Series check', 'Selling Napa Valley']],
    ],
  }),
  series({
    id: 'sonoma-county',
    title: 'Sonoma County',
    titleParts: ['Sonoma', 'County'],
    row: 'Wine Regions',
    level: 'Intermediate',
    tier: 'premium',
    synopsis:
      'Nine core appellations, one county, every style from fog-cooled Pinot Noir to benchland Zinfandel. Know which Sonoma is in the glass.',
    outcomes: [
      'Know the 9 core AVAs apart in the glass',
      'Read coast versus inland in any Sonoma bottle',
      'Sell Sonoma range and value beside Napa with confidence',
    ],
    content: sonomaContent,
    modules: [
      ['Understand it', ['Understanding Sonoma County', 'Coast vs Inland']],
      [
        'The appellations',
        [
          'Los Carneros',
          'Petaluma Gap',
          'Sonoma Valley',
          'Sonoma Coast',
          'West Sonoma Coast',
          'Fort Ross-Seaview',
          'Russian River Valley',
          'Alexander Valley',
          'Dry Creek Valley',
        ],
      ],
      ['At the table', ['Taste & Structure', 'QUIZ:Series check', 'Selling Sonoma County']],
    ],
  }),

  // ---- Winemaking ------------------------------------------------------
  series({
    id: 'the-grapevine',
    title: 'The Grapevine',
    titleParts: ['The', 'Grapevine'],
    row: 'Winemaking',
    level: 'All levels',
    tier: 'premium',
    synopsis:
      'Before the cellar, there is the vine. Site, soil, seasons, and harvest, where wine quality is actually decided.',
    outcomes: [
      'Explain site, soil, and climate without the mysticism',
      'Follow the vine from dormancy to harvest',
      'Sell terroir in words a guest can taste',
    ],
    content: grapevineContent,
    modules: [
      [
        'Understand it',
        [
          'Understanding the Vine',
          'Site Selection: Climate, Aspect & Altitude',
          'Soils',
          'Water & Irrigation',
        ],
      ],
      [
        'Growing it',
        [
          'Vine Anatomy & Life Cycle',
          'Rootstocks, Phylloxera & Planting',
          'Training & Pruning Systems',
          'The Vineyard Year',
          'Canopy Management',
          'Pests, Disease & Vine Health',
          'Yields & Quality',
          'Organic, Biodynamic & Regenerative',
          'Ripening: Sugar, Acid & Phenolics',
          'Harvest Decisions & Picking',
        ],
      ],
      ['At the table', ['QUIZ:Series check', 'Selling the Vineyard']],
    ],
  }),
  series({
    id: 'from-vine-to-bottle',
    title: 'Winemaking',
    titleParts: ['Wine', 'making'],
    row: 'Winemaking',
    level: 'All levels',
    tier: 'premium',
    artwork: 'assets/tuscany.jpg',
    synopsis:
      'Why does your wine taste like that? Follow the cellar choices from crush to bottle and spot quality before you pay.',
    outcomes: [
      'Follow every cellar choice from crushing to bottle aging',
      'Read oak, lees, and extraction in the glass',
      'Turn winemaking facts into stories guests love',
    ],
    content: vineToBottleContent,
    modules: [
      ['Understand it', ['Understanding Winemaking']],
      [
        'In the cellar',
        [
          'Crushing, Pressing & the Must',
          'Fermentation, Simply',
          'Making White Wine',
          'Making Red Wine',
          'Making Rosé',
          'Carbonic & Whole-Bunch Fermentation',
          'Malolactic & Lees Aging',
          'Oak & Barrel Aging',
          'Blending: The Winemaker\'s Signature',
          'Sweet & Fortified Wines',
          'Fining, Filtering & Bottling',
          'Closures & Bottle Aging',
        ],
      ],
      [
        'At the table',
        [
          'Reading the Making in the Glass',
          'Wine Faults',
          'QUIZ:Series check',
          'Selling Winemaking at the Table',
        ],
      ],
    ],
  }),
  // ---- Wine Styles -----------------------------------------------------
  series({
    id: 'sparkling-wines',
    title: 'Sparkling Wines',
    titleParts: ['Sparkling', 'Wines'],
    row: 'Wine Styles',
    level: 'All levels',
    tier: 'premium',
    artwork: 'assets/champagne2.jpg',
    synopsis:
      'Champagne to Lambrusco, every method, every classic home, and how to sell celebration any night of the week.',
    outcomes: [
      'Know every method and what it does to the glass',
      'Tell eleven sparkling homes apart, and read any label',
      'Sell bubbles beyond birthdays and New Year’s',
    ],
    content: sparklingContent,
    modules: [
      [
        'Understand it',
        [
          'Why Wine Sparkles',
          'The Traditional Method',
          'The Tank Method',
          'Ancestral & the Rest',
          'Reading the Label',
        ],
      ],
      [
        'The homes',
        [
          'Champagne',
          'Crémant',
          'Cava',
          'Franciacorta',
          'Prosecco',
          'Asti & Moscato d\'Asti',
          'Lambrusco',
          'English Sparkling',
          'Sekt',
          'Cap Classique',
          'California Sparkling',
        ],
      ],
      ['At the table', ['Serving Sparkling Right', 'QUIZ:Series check', 'Selling Sparkling']],
    ],
  }),
  // ---- Wine & Food Pairing ---------------------------------------------
  // Pairing is applied structure (Elias, 2026-12-15): quiet startWith
  // nudge to The Structure of Wine, never a gate.
  series({
    id: 'pairing-principles',
    title: 'Pairing Principles',
    titleParts: ['Pairing', 'Principles'],
    row: 'Wine & Food Pairing',
    level: 'All levels',
    tier: 'premium',
    synopsis:
      'Why some bottles sing beside a dish and others fall flat, the levers of acid, fat, salt, sweet, heat, and umami, and how to pull them at the table.',
    outcomes: [
      'Read any dish in seconds and know what the wine must do',
      'Pull each pairing lever on purpose, acid, fat, salt, heat, umami',
      'Offer two pairings at two prices and let the guest choose',
    ],
    startWith: {
      courseId: 'structure-of-wine',
      title: 'The Structure of Wine',
      note: 'Pairing is structure meeting food. An hour with sweetness, acidity, tannin, alcohol, and body first, and every lever in this course will feel obvious.',
    },
    content: pairingContent,
    modules: [
      ['Understand it', ['Why Pairing Works', 'Reading a Dish', 'Weight & Intensity']],
      [
        'The interactions',
        ['Acid', 'Fat', 'Salt', 'Sweetness', 'Heat & Spice', 'Umami', 'Tannin & Protein', 'Alcohol & Body'],
      ],
      [
        'At the table',
        [
          'Congruent vs Contrasting',
          'The Classic Traps',
          'The Cheese Board',
          'Dessert & Sweet Wine',
          'QUIZ:Series check',
          'Selling the Pairing',
        ],
      ],
    ],
  }),
  // ---- Wine Service ----------------------------------------------------
  series({
    id: 'tableside-service',
    title: 'Tableside Service',
    titleParts: ['Tableside', 'Service'],
    row: 'Wine Service',
    level: 'All levels',
    tier: 'premium',
    synopsis:
      'The craft between the cellar and the guest, presentation, opening, pouring, temperature, glassware, decanting, and recovering gracefully when a bottle goes wrong.',
    outcomes: [
      'Open still and sparkling wine cleanly, every time',
      'Pour, portion, and temperature-control like a sommelier',
      'Handle a corked bottle or a difficult moment without losing the table',
    ],
    content: tablesideContent,
    modules: [
      ['Understand it', ['Understanding Wine Service', 'Mise en Place & Station']],
      [
        'The ritual',
        [
          'Presenting the Bottle',
          'Opening Still Wine',
          'Opening Sparkling',
          'The Taste & Approval Ritual',
          'Pouring & Portion Control',
        ],
      ],
      [
        'The details',
        [
          'Serving Temperatures',
          'Glassware: Selection, Handling & Polishing',
          'Decanting: Young, Old & Sediment',
          'By-the-Glass Service & Preservation',
        ],
      ],
      [
        'At the table',
        ['Handling Faults at the Table', 'Difficult Moments', 'QUIZ:Series check', 'Selling Service'],
      ],
    ],
  }),
  // ---- Wine Sales Techniques -------------------------------------------
  series({
    id: 'selling-on-the-floor',
    title: 'Selling on the Floor',
    titleParts: ['Selling on', 'the Floor'],
    row: 'Wine Sales Techniques',
    level: 'All levels',
    tier: 'premium',
    synopsis:
      'The conversation that turns a wine list into a bottle on the table, reading guests, asking the right questions, recommending with confidence, and handling price without apology.',
    outcomes: [
      'Read any table in seconds and open the conversation well',
      'Recommend two bottles at two prices and let the guest choose',
      'Trade up, answer objections, and sell the second bottle with integrity',
    ],
    content: sellingContent,
    modules: [
      ['Understand it', ['Understanding Wine Sales', 'Reading the Table', 'The First Thirty Seconds']],
      [
        'The conversation',
        [
          'Asking Questions That Sell',
          'The Recommendation',
          'Storytelling at the Table',
          'Describing Wine Without Jargon',
        ],
      ],
      [
        'The close',
        [
          'Price Anchoring & Trading Up',
          'Handling Price Objections',
          'The By-the-Glass Upsell',
          'Selling the Second Bottle',
          'When They Say No',
        ],
      ],
      ['At the table', ['QUIZ:Series check', 'Selling with Integrity']],
    ],
  }),
  // ---- Hospitality & Guest Experience ----------------------------------
  // Reading people and recovery; Tableside owns mechanics, Selling owns
  // the conversation and the close. Cross-tagged, not repeated.
  series({
    id: 'hospitality-guest-experience',
    title: 'Hospitality & Guest Experience',
    titleParts: ['Hospitality &', 'Guest Experience'],
    row: 'Hospitality & Guest Experience',
    level: 'All levels',
    tier: 'premium',
    synopsis:
      'Service is what you do; hospitality is how it lands. Read the occasion, the mood, and the person in front of you, and recover gracefully when the evening goes wrong.',
    outcomes: [
      'Read any table in seconds: occasion, mood, pace, who decides',
      'Handle the nervous guest, the expert, and the quiet table with ease',
      'Own a mistake before the guest has to name it, and recover the evening',
    ],
    content: hospitalityGuestExperienceContent,
    modules: [
      ['Understand it', ['Understanding Hospitality', 'Reading the Table', 'Occasions & Moods']],
      [
        'The guest in front of you',
        [
          'Budget Signals',
          'The Nervous Guest',
          'The Wine Expert at the Table',
          'The Celebration Table',
          'The Business Table',
          'Regulars & First-Timers',
          'The Quiet Table',
        ],
      ],
      [
        'When it goes wrong',
        ['When Things Go Wrong', 'Complaints with Grace', 'Difficult Moments'],
      ],
      ['At the table', ['QUIZ:Series check', 'Selling to the Guest in Front of You']],
    ],
  }),
];

// Library categories with finished courses, in order. A category appears
// here only once its first course is built.
export const rowOrder = [
  'Wine Tasting & Evaluation',
  'Grape Varieties',
  'Wine Regions',
  'Winemaking',
  'Wine Styles',
  'Wine & Food Pairing',
  'Wine Service',
  'Wine Sales Techniques',
  'Hospitality & Guest Experience',
];

// Curated on-ramp rail: the best first steps into the library.
export const startHereIds = ['structure-of-wine', 'the-grapevine', 'cabernet-sauvignon', 'sparkling-wines'];

// Trending Top 5, the full finished library, ranked.
export const trendingIds = [
  'structure-of-wine',
  'cabernet-sauvignon',
  'napa-valley',
  'sparkling-wines',
  'the-grapevine',
];
