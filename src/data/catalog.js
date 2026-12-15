// Placeholder catalog — restructured 2026-12-13 to Elias's concept
// (docs/CONCEPT.md): a nonlinear library of 9 categories; each subject is a
// series of ordered, reading-first lessons ending in a "Sell it" capstone.
// Structure only — lesson bodies are short placeholders until content
// drafting is commissioned. This file is the local stand-in for Supabase
// tables: courses / modules / lessons / quizzes. Components never import
// this file directly; they go through src/data/service.js.
//
// Exception: Cabernet Sauvignon carries REAL lesson content (commissioned
// 2026-12-13 so Elias can see an actual course). The other series stay
// placeholder until their drafting is commissioned.

import { cabernetContent } from './cabernet-content.js';
import { napaContent } from './napa-content.js';
import { vineToBottleContent } from './vine-to-bottle-content.js';
import { grapevineContent } from './grapevine-content.js';
import { sparklingContent } from './sparkling-content.js';
import { narratorForSeries } from './voices.js';

const PLACEHOLDER_BODY = [
  'This lesson is still being written. When it lands, it’ll be a short, focused read — the kind you finish with a coffee and remember at the table.',
  'Every Vine45 lesson earns its place: plain language, key takeaways, and a voice in your ear when you’d rather listen than read.',
];

// Placeholder lesson structure: real headings/labels, placeholder prose.
// Real content replaces these fields lesson by lesson when drafting is
// commissioned; the player renders whatever structure a lesson carries.
const PLACEHOLDER_SECTIONS = [
  {
    heading: 'The short version',
    paragraphs: [
      'Placeholder opening — the one idea this lesson teaches, in plain language, before any detail. Short enough to remember at the table.',
      'Placeholder depth — the why behind it, with an example a guest would actually understand.',
    ],
  },
  {
    heading: 'Why it matters at the table',
    paragraphs: [
      'Placeholder application — how this turns into a better recommendation, a better pour, or a better conversation with the guest in front of you.',
    ],
  },
];

const PLACEHOLDER_CALLOUT = {
  label: 'Worth knowing',
  text: 'Placeholder pull-quote — the one line from this lesson worth repeating to a guest.',
};

const PLACEHOLDER_TASTE_THIS =
  'Placeholder: a two-minute thing to try with a real glass will live here — pour, compare, notice.';

const PLACEHOLDER_TAKEAWAYS = [
  'Placeholder takeaway one — the headline idea.',
  'Placeholder takeaway two — what to say at the table.',
  'Placeholder takeaway three — what to watch for in the glass.',
];

function lesson(courseId, n, title, type = 'read', extra = {}) {
  return {
    id: `${courseId}-l${n}`,
    title,
    type, // 'read' | 'quiz' | 'video'
    // Placeholder durations, 4–8 min: short lessons that respect a shift.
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
// its own thumbnail — 143 distinct real photos (Pexels free license),
// sources in design/ARTWORK-SOURCES.md. Paths are derived from ids:
// series poster assets/series/<series-id>.jpg, lesson thumb
// assets/lessons/<lesson-id>.jpg. The old 8-photo rotation is retired;
// those files remain only where lesson figures reference them.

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
          return { ...quizLesson, ...thumb, ...(content[label] ?? {}) };
        }
        // Final lesson of every series is the "Sell it" capstone; a lesson
        // No video in the MVP: a legacy video field stays in the data but
        // renders as a READ lesson with audio (see DESIGN-SYSTEM.md).
        return lesson(rest.id, n, t, videos[t] ? 'video' : 'read', {
          ...(videos[t] ? { video: videos[t] } : {}),
          capstone: n === total,
          ...thumb,
          ...(content[t] ?? {}),
        });
      }),
    })),
  };
}

export const courses = [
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
      'Know Cabernet’s nine homes apart in the glass — Napa to Washington',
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
  series({
    id: 'pinot-noir',
    title: 'Pinot Noir',
    titleParts: ['Pinot', 'Noir'],
    row: 'Grape Varieties',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/burgundy.jpg',
    synopsis:
      'The diva grape, made approachable — why Pinot costs what it costs, and how to hand-sell it to a curious guest.',
    outcomes: [
      'Say why Pinot Noir is delicate, expensive, and worth it',
      'Tell Burgundy from Oregon in the glass',
      'Recommend Pinot to guests who “only drink big reds”',
    ],
    modules: [
      ['Understand it', ['Understanding Pinot Noir', 'Growing Pinot: The Diva Grape']],
      ['Where it lives', ['Pinot Noir in Burgundy', 'Pinot Noir in Oregon & New Zealand']],
      [
        'At the table',
        ['Flavor Profile & Structure', 'Pairing Pinot Noir', 'QUIZ:Series check', 'Selling Pinot Noir'],
      ],
    ],
  }),

  // ---- Wine Regions ----------------------------------------------------
  series({
    id: 'bordeaux',
    title: 'Bordeaux',
    titleParts: ['Bordeaux', 'Decoded'],
    row: 'Wine Regions',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/hero-bordeaux.jpg',
    synopsis:
      'The ranking that still runs the wine world, decoded. Walk both banks, know the great names, buy without overpaying.',
    outcomes: [
      'Walk the Left Bank like you know it',
      'Read the 1855 ranking without the headache',
      'Sell Bordeaux at every price point, not just the famous ones',
    ],
    modules: [
      ['Understand it', ['Understanding Bordeaux', 'Left Bank vs Right Bank']],
      [
        'Where it lives',
        ['Médoc & the 1855 Ranking', 'Saint-Émilion & Pomerol', 'Graves & Sauternes'],
      ],
      ['At the table', ['Taste & Structure', 'QUIZ:Series check', 'Selling Bordeaux']],
    ],
  }),
  series({
    id: 'napa-valley',
    title: 'Napa Valley',
    titleParts: ['Napa', 'Valley'],
    row: 'Wine Regions',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/napa.jpg',
    synopsis:
      'How a small valley became Cabernet’s second capital — and which bottles actually earn their price.',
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

  // ---- Winemaking ------------------------------------------------------
  series({
    id: 'the-grapevine',
    title: 'The Grapevine',
    titleParts: ['The', 'Grapevine'],
    row: 'Winemaking',
    level: 'All levels',
    tier: 'premium',
    synopsis:
      'Before the cellar, there is the vine. Site, soil, seasons, and harvest — where wine quality is actually decided.',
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
      'Follow every cellar choice from crushing to bottle ageing',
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
          'Malolactic & Lees Ageing',
          'Oak & Barrel Ageing',
          'Blending: The Winemaker\'s Signature',
          'Sweet & Fortified Wines',
          'Fining, Filtering & Bottling',
          'Closures & Bottle Ageing',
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
  series({
    id: 'oak-and-ageing',
    title: 'Oak & Ageing',
    titleParts: ['Oak &', 'Ageing'],
    row: 'Winemaking',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/barrels.jpg',
    synopsis:
      'Vanilla, toast, time, and money — what oak really does to wine, and how to explain age and price to a guest.',
    outcomes: [
      'Taste oak and name what it added',
      'Tell French oak from American in the glass',
      'Explain why aged wine costs more — in one breath',
    ],
    modules: [
      ['Understand it', ['Why Oak?', 'French vs American Oak']],
      ['How it works', ['Toast, Time & New vs Used', 'Ageing Beyond Oak', 'Spotting Over-Oaked Wine']],
      ['At the table', ['QUIZ:Series check', 'Selling Oak & Ageing']],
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
      'Champagne to Lambrusco — every method, every classic home, and how to sell celebration any night of the week.',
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
  series({
    id: 'rose-skin-contact',
    title: 'Rosé & Skin-Contact',
    titleParts: ['Rosé &', 'Skin-Contact'],
    row: 'Wine Styles',
    level: 'All levels',
    tier: 'premium',
    artwork: 'assets/tuscany.jpg',
    synopsis:
      'Pink is not a flavor. Rosé and orange wine, explained simply — and sold beyond the patio season.',
    outcomes: [
      'Explain how rosé gets its color',
      'Demystify orange wine in one sentence',
      'Sell pink and amber all year, not just summer',
    ],
    modules: [
      ['Understand it', ['Understanding Rosé', 'How Rosé Gets Its Color']],
      ['Where it lives', ['Provence & Beyond', 'Orange Wine, Explained']],
      ['At the table', ['Pairing Pink & Amber', 'QUIZ:Series check', 'Selling Rosé & Skin-Contact']],
    ],
  }),

  // ---- Wine & Food Pairing ---------------------------------------------
  series({
    id: 'pairing-principles',
    title: 'Pairing Principles',
    titleParts: ['Pairing', 'Principles'],
    row: 'Wine & Food Pairing',
    level: 'All levels',
    tier: 'premium',
    artwork: 'assets/champagne2.jpg',
    synopsis:
      'Stop memorizing matches. Learn the principles, and you’ll pair any dish with confidence — even the tricky ones.',
    outcomes: [
      'Pair by principle, not memorized rules',
      'Never fear spicy, sweet, or tricky food again',
      'Build a match for any menu in minutes',
    ],
    modules: [
      ['The principles', ['Match Weight, Mind Acid', 'Fat, Salt & Tannin']],
      ['In practice', ['Sweet & Spicy Traps', 'Classic Matches That Work', 'Pairing on a Budget']],
      ['At the table', ['QUIZ:Series check', 'Selling the Pairing']],
    ],
  }),
  series({
    id: 'steakhouse-pairings',
    title: 'Steakhouse Pairings',
    titleParts: ['Steakhouse', 'Pairings'],
    row: 'Wine & Food Pairing',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/napa.jpg',
    synopsis:
      'Ribeye, filet, tomahawk — the right bottle for every cut, and the words that get it ordered.',
    outcomes: [
      'Match the cut to the bottle, every time',
      'Offer a great alternative when Cabernet isn’t it',
      'Pair the sides and sauces, not just the steak',
    ],
    modules: [
      ['Understand it', ['Steak Cuts & Wine Weight', 'Cabernet & the Classics']],
      ['In practice', ['Beyond Cabernet: Malbec, Syrah, Rioja', 'Sides, Sauces & Starters']],
      ['At the table', ['QUIZ:Series check', 'Selling Steakhouse Pairings']],
    ],
  }),

  // ---- Wine Service ----------------------------------------------------
  series({
    id: 'tableside-service',
    title: 'Tableside Service',
    titleParts: ['Tableside', 'Service'],
    row: 'Wine Service',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/pour.jpg',
    synopsis:
      'Service guests remember — and reorder from. Present, pour, and recover from faults without missing a beat.',
    outcomes: [
      'Present and open flawlessly, every table',
      'Service that makes guests order again',
      'Recover from faults without missing a beat',
    ],
    modules: [
      ['At the table', ['Presentation & Opening', 'The Taste Pour']],
      ['In practice', ['Pouring with Confidence', 'Faults Without the Drama']],
      ['Sell it', ['QUIZ:Series check', 'Selling Through Service']],
    ],
  }),
  series({
    id: 'decanting-glassware',
    title: 'Decanting & Glassware',
    titleParts: ['Decanting &', 'Glassware'],
    row: 'Wine Service',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/decant.jpg',
    synopsis:
      'When to decant, which glass, what temperature — small rituals that make wine taste better and guests feel cared for.',
    outcomes: [
      'Decant with purpose, not theater',
      'Pick the glass that flatters the wine',
      'Turn the decant into a moment guests talk about',
    ],
    videos: {
      'Why Decant?': { title: 'The Decant, Poured', duration: '2:40', artwork: 'assets/decant.jpg' },
    },
    modules: [
      ['Understand it', ['Why Decant?', 'Young, Old & Fragile Wines']],
      ['In practice', ['Glass Shapes That Matter', 'Temperature, Nailed']],
      ['At the table', ['QUIZ:Series check', 'Selling the Decant']],
    ],
  }),

  // ---- Wine Sales Techniques -------------------------------------------
  series({
    id: 'selling-on-the-floor',
    title: 'Selling on the Floor',
    titleParts: ['Selling on', 'the Floor'],
    row: 'Wine Sales Techniques',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/pour.jpg',
    synopsis:
      'Sell the bottle, not the discount. Read the guest, recommend with confidence, earn the second bottle.',
    outcomes: [
      'Start wine conversations guests enjoy',
      'Recommend with confidence, not pressure',
      'Earn the second bottle, honestly',
    ],
    modules: [
      ['The conversation', ['The First 30 Seconds', 'Describing Without Listing']],
      ['In practice', ['Recommend, Don’t Recite', 'The Second Bottle']],
      ['Sell it', ['QUIZ:Series check', 'Selling on the Floor: Put It Together']],
    ],
  }),
  series({
    id: 'handling-price-objections',
    title: 'Handling Price Objections',
    titleParts: ['Handling Price', 'Objections'],
    row: 'Wine Sales Techniques',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/decant.jpg',
    synopsis:
      '“That’s a bit more than we wanted to spend.” Answer with grace, keep the sale, keep the guest.',
    outcomes: [
      'Hear what a price objection really means',
      'Trade guests up without pressure',
      'Protect the check and the relationship',
    ],
    modules: [
      ['Understand it', ['Why Guests Push Back', 'Anchoring the List']],
      ['In practice', ['Trading Up Without Pressure', 'When They Say “Too Expensive”']],
      ['At the table', ['QUIZ:Series check', 'Selling Value, Not Discounts']],
    ],
  }),

  // ---- Wine Tasting & Evaluation ---------------------------------------
  series({
    id: 'basics-of-wine',
    title: 'The Basics of Wine',
    titleParts: ['The Basics', 'of Wine'],
    row: 'Wine Tasting & Evaluation',
    level: 'Beginner',
    tier: 'free',
    artwork: 'assets/pour.jpg',
    synopsis:
      'Never freeze at a wine list again. Taste with confidence, read any label, and serve wine at its best — free, start to finish.',
    outcomes: [
      'Taste with confidence, not guesswork',
      'Read any label and know what you’re buying',
      'Serve wine at its best, every time',
    ],
    videos: {
      'Serving & Storing': {
        title: 'The Decant, Poured',
        duration: '2:40',
        artwork: 'assets/decant.jpg',
      },
    },
    modules: [
      [
        'What wine actually is',
        ['What Wine Actually Is', 'Red, White, Rosé, Sparkling', 'Look, Smell, Sip'],
      ],
      [
        'At the table',
        [
          'Words for What You Taste',
          'Reading a Label',
          'Serving & Storing',
          'QUIZ:Series check',
          'Your First Recommendation',
        ],
      ],
    ],
  }),
  series({
    id: 'structure-acid-tannin-body',
    title: 'Structure: Acid, Tannin, Body',
    titleParts: ['Structure:', 'Acid, Tannin, Body'],
    row: 'Wine Tasting & Evaluation',
    level: 'Beginner+',
    tier: 'premium',
    artwork: 'assets/barrels.jpg',
    synopsis:
      'Five traits explain every glass you’ll ever drink. Learn to name them, and wine stops being a mystery.',
    outcomes: [
      'Name what you’re tasting — acid, tannin, body',
      'Predict how a wine will feel before you sip',
      'Talk structure like a sommelier',
    ],
    modules: [
      ['The traits', ['Acid: The Spine', 'Tannin: The Grip', 'Body, Alcohol & Sweetness']],
      ['In the glass', ['Balance in the Glass', 'Faults & How to Spot Them']],
      ['At the table', ['QUIZ:Series check', 'Talking Structure at the Table']],
    ],
  }),

  // ---- Hospitality & Guest Experience ----------------------------------
  series({
    id: 'reading-the-guest',
    title: 'Reading the Guest',
    titleParts: ['Reading', 'the Guest'],
    row: 'Hospitality & Guest Experience',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/burgundy.jpg',
    synopsis:
      'Every table is telling you something. Learn to hear it — occasion, mood, budget — and recommend like you know them.',
    outcomes: [
      'Read a table in the first minute',
      'Spot budget signals without asking',
      'Handle the wine expert at the table with ease',
    ],
    modules: [
      ['Understand it', ['Reading the Table', 'Occasions & Moods']],
      ['In practice', ['Budget Signals', 'The Wine Expert at the Table']],
      ['At the table', ['QUIZ:Series check', 'Selling to the Guest in Front of You']],
    ],
  }),
  series({
    id: 'recovery-difficult-moments',
    title: 'Recovery & Difficult Moments',
    titleParts: ['Recovery &', 'Difficult Moments'],
    row: 'Hospitality & Guest Experience',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/decant.jpg',
    synopsis:
      'Corked bottles, cold food, hot tempers — recover with grace and turn the worst moment of the night into loyalty.',
    outcomes: [
      'Handle a corked bottle without the drama',
      'Take complaints without taking them personally',
      'Turn a bad moment into a regular',
    ],
    modules: [
      ['Understand it', ['When Things Go Wrong', 'The Corked Bottle']],
      ['In practice', ['Complaints with Grace', 'Difficult Moments, Calmly']],
      ['At the table', ['QUIZ:Series check', 'The Comeback: Turning Recovery into Loyalty']],
    ],
  }),
];

// The 9 library categories, in order (CONCEPT.md). Rows grow by adding
// series, never by restructuring.
export const rowOrder = [
  'Grape Varieties',
  'Wine Regions',
  'Winemaking',
  'Wine Styles',
  'Wine & Food Pairing',
  'Wine Service',
  'Wine Sales Techniques',
  'Wine Tasting & Evaluation',
  'Hospitality & Guest Experience',
];

// Curated on-ramp rail (not a 10th category): the free series plus the two
// most useful first steps for working professionals.
export const startHereIds = ['basics-of-wine', 'selling-on-the-floor', 'pairing-principles'];

// Trending Top 5 (placeholder ranking, across categories).
export const trendingIds = [
  'cabernet-sauvignon',
  'bordeaux',
  'sparkling-wines',
  'selling-on-the-floor',
  'pinot-noir',
];
