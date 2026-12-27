// Catalog, finished courses only (Elias, 2026-12-15: no placeholders).
// Series across nine categories, each ending in a "Sell it"
// capstone. New series are added here only when built. Components never
// import this file directly; they go through src/data/service.js.
// Public metadata only: lesson bodies, quizzes, and Follow along
// sentences live in Supabase behind premium RLS (authoring sources are
// kept outside the app in content/authoring/).

import { narratorForSeries } from './voices.js';
import { lessonMetadata } from './lesson-metadata.js';
import { lessonTags } from './tags.js';

function lesson(courseId, n, title, type = 'read', extra = {}) {
  const id = `${courseId}-l${n}`;
  const meta = lessonMetadata[id] ?? {};
  return {
    id,
    title,
    type, // 'read' | 'quiz' | 'video'
    minutes: meta.minutes ?? (type === 'quiz' ? 4 : 5),
    hook: meta.hook ?? null,
    image: meta.image ?? `assets/lessons/${id}.jpg`,
    ...(type === 'quiz' ? {} : { audio: meta.audio ?? `audio/${courseId}/${id}.mp3` }),
    capstone: false, // series builder flags the final "Sell it" lesson
    ...extra,
  };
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
// a title starting with "QUIZ:" becomes a quiz lesson. Every series ends
// with its "Sell it" capstone as the final lesson. This catalog is public
// metadata only; bodies and quizzes are fetched from Supabase by service.js.
function series({ modules, videos = {}, ...rest }) {
  const total = modules.reduce((sum, [, titles]) => sum + titles.length, 0);
  let n = 0;
  return {
    ...rest,
    artwork: `assets/series/${rest.id}.jpg`,
    // Title-in-art poster for cards (Elias, 2026-12-17) and for the
    // Home hero (Elias, 2026-12-19, focal-cropped in Home.jsx so
    // the title-in-art never duplicates the HTML title).
    poster: `assets/posters/${rest.id}.jpg`,
    // One narrator per series from the four-voice roster (voices.js):
    // deterministic pseudo-random rotation by series id, Elias overrides win.
    narrator: narratorForSeries(rest.id),
    modules: modules.map(([title, titles], mi) => ({
      id: `${rest.id}-m${mi + 1}`,
      title,
      lessons: titles.map((t) => {
        n += 1;
        if (t.startsWith('QUIZ:')) {
          const label = t.slice(5);
          return { ...lesson(rest.id, n, label, 'quiz'), tags: tagsFor(rest, title, label) };
        }
        // No video in the MVP: a legacy video field stays in the data but
        // renders as a READ lesson with audio (see DESIGN-SYSTEM.md).
        return lesson(rest.id, n, t, videos[t] ? 'video' : 'read', {
          ...(videos[t] ? { video: videos[t] } : {}),
          capstone: n === total,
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
      'Know the 10 core sub-AVAs apart in the glass',
      'Taste the valley, district by district',
      'Sell Napa without apologizing for the price tag',
    ],
    modules: [
      [
        'Understand it',
        ['Understanding Napa Valley', 'Valley Floor vs Mountain Fruit', 'The 1976 Judgment of Paris'],
      ],
      [
        'The districts',
        [
          'Los Carneros',
          'Stags Leap District',
          'Yountville',
          'Oakville',
          'Rutherford',
          'St. Helena',
          'Calistoga',
          'Mount Veeder',
          'Spring Mountain District',
          'Howell Mountain',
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
    title: 'The Winemaking Journey',
    titleParts: ['The Winemaking', 'Journey'],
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
      'The craft between the cellar and the guest: presenting, opening, and pouring a bottle properly, serving it at the right temperature, and recovering gracefully when a bottle goes wrong.',
    outcomes: [
      'Open still and sparkling wine cleanly, every time',
      'Pour, portion, and temperature-control like a sommelier',
      'Handle a corked bottle or a difficult moment without losing the table',
    ],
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
  // ---- Overnight 2026-12-18, built for Elias review, not deployed ----
  series({
   "id": "chardonnay",
   "title": "Chardonnay",
   "titleParts": [
    "Chardonnay"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The most traveled white grape on earth. Chablis to California, crisp to rich, and how to sell both to the same table.",
   "outcomes": [
    "Place any Chardonnay on the crisp to rich line, by region and AVA",
    "Know Chablis, the Côte de Beaune, and the Mâconnais apart in the glass",
    "Turn the I do not like Chardonnay objection into the right bottle"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Chardonnay",
      "Growing Chardonnay"
     ]
    ],
    [
     "Where it lives",
     [
      "Chardonnay in Chablis",
      "Chardonnay on the Côte de Beaune",
      "Chardonnay in the Mâconnais",
      "Chardonnay in Champagne",
      "Chardonnay in California",
      "Chardonnay in Oregon’s Willamette Valley",
      "Chardonnay in Australia",
      "Chardonnay in New Zealand",
      "Chardonnay in South Africa",
      "Chardonnay in Chile"
     ]
    ],
    [
     "At the table",
     [
      "Flavor Profile & Structure",
      "Food Pairings",
      "QUIZ:Series check",
      "Selling Chardonnay"
     ]
    ]
   ]
  }),
  series({
   "id": "paso-robles",
   "title": "Paso Robles",
   "titleParts": [
    "Paso",
    "Robles"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Cool limestone hills in the west, warm open plains in the east, and Cabernet, Rhône blends, and old vine Zinfandel along one dial. Know which Paso is in the glass.",
   "outcomes": [
    "Know the 7 core districts apart in the glass",
    "Read the west to east dial in any Paso bottle",
    "Sell Paso value and discovery beside Napa with confidence"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Paso Robles",
      "Coast vs Inland",
      "Paderewski, Zinfandel and the Rhone Rangers"
     ]
    ],
    [
     "The districts",
     [
      "Adelaida District",
      "Willow Creek District",
      "Templeton Gap District",
      "Paso Robles Estrella District",
      "El Pomar District",
      "Creston District",
      "Paso Robles Highlands District"
     ]
    ],
    [
     "At the table",
     [
      "Bordeaux and Rhone, West and East",
      "Taste & Structure",
      "QUIZ:Series check",
      "Selling Paso Robles"
     ]
    ]
   ]
  }),
  series({
   "id": "oak-aging-and-the-cellar",
   "title": "Oak, Aging and the Cellar",
   "titleParts": [
    "Oak, Aging",
    "and the Cellar"
   ],
   "row": "Winemaking",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Vanilla or cedar, new barrel or old cask, ready tonight or built to wait. Learn what oak and time do to wine, and sell both with confidence.",
   "outcomes": [
    "Tell French, American, Hungarian and Slavonian oak apart in the glass",
    "Read toast, barrel size, elevage and maturity as flavor and texture",
    "Match guests to an oak spectrum and sell age as pleasure, not mystery"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Why Oak at All?"
     ]
    ],
    [
     "The wood",
     [
      "French, American, Hungarian and Slavonian Oak",
      "Toast, Seasoning and the Cooper",
      "Barrel Size, New Oak and Neutral Oak",
      "Oak Alternatives, Honestly"
     ]
    ],
    [
     "Elevage",
     [
      "Elevage: The Quiet Months",
      "Racking, Topping and Lees Stirring",
      "Oxygen in Small Doses",
      "Blending Decisions in the Cellar"
     ]
    ],
    [
     "Finishing and time",
     [
      "Fining, Filtering and Stability",
      "Bottling and Closure Choice",
      "Bottle Aging and Cellaring for Service",
      "When Oak Is Too Much"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Oak and Age"
     ]
    ]
   ]
  }),
  series({
   "id": "rose-wines",
   "title": "Rosé Wines",
   "titleParts": [
    "Rosé",
    "Wines"
   ],
   "row": "Wine Styles",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Pale and crisp to deep and savory, every method and classic home, and how to sell pink wine with confidence all year.",
   "outcomes": [
    "Know each rosé method and what it does to the glass",
    "Tell Provence, Tavel, Sancerre, rosado, and rosato apart",
    "Sell rosé by flavor and food fit, not by season"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Direct Press Rosé",
      "Saignée Rosé",
      "Short Maceration Rosé",
      "Blending and the Champagne Exception",
      "The Color Spectrum of Rosé",
      "Sweetness and White Zinfandel"
     ]
    ],
    [
     "The homes",
     [
      "Provence Rosé",
      "Tavel and Rhône Rosé",
      "Loire Rosé: Sancerre and Beyond",
      "Spain Rosado: Navarra and Rioja",
      "Italy Rosato: Cerasuolo and Chiaretto",
      "California and Oregon Rosé"
     ]
    ],
    [
     "At the table",
     [
      "Serving Rosé: Temperature and Food",
      "Rosé Taste & Structure",
      "QUIZ:Series check",
      "Selling Rosé"
     ]
    ]
   ]
  }),
  series({
   "id": "pairing-at-the-steakhouse",
   "title": "Pairing at the Steakhouse",
   "titleParts": [
    "Pairing at",
    "the Steakhouse"
   ],
   "row": "Wine & Food Pairing",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Cuts, sauces, sides, raw bar, and dessert, paired course by course, with the pours that carry a steakhouse table from oysters to cheesecake.",
   "outcomes": [
    "Match wine to cut and marbling, from lean filet to wagyu and dry-aged funk",
    "Pair sauces, sides, salads, seafood, sushi, and dessert from one steakhouse list",
    "Plan the arc by the glass and build a list that covers every course and budget"
   ],
   "startWith": {
    "courseId": "pairing-principles",
    "title": "Pairing Principles",
    "note": "This course applies the levers from Pairing Principles, which itself rests on The Structure of Wine. Acid, fat, salt, sweetness, heat, and umami first, and every steakhouse choice here will feel obvious."
   },
   "modules": [
    [
     "Understand it",
     [
      "How Steakhouse Pairing Differs"
     ]
    ],
    [
     "The steak",
     [
      "Lean Cuts: Filet First",
      "Marbled Cuts: Ribeye, Strip, Wagyu",
      "Dry-Aged Funk"
     ]
    ],
    [
     "Around the steak",
     [
      "Sauces Change Everything",
      "Sides Are Not Side Notes"
     ]
    ],
    [
     "Beyond the steak",
     [
      "Seafood Starters & the Raw Bar",
      "The Sushi Crossover",
      "Salads & the Wedge",
      "Dessert After Steak"
     ]
    ],
    [
     "At the table",
     [
      "When They Want White",
      "By-the-Glass Strategy",
      "Building a Steakhouse List",
      "QUIZ:Series check",
      "Selling Steakhouse Pairing"
     ]
    ]
   ]
  }),
  series({
   "id": "decanting",
   "title": "Decanting",
   "titleParts": [
    "Decanting"
   ],
   "row": "Wine Service",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "When to decant and when to leave a bottle alone, which shape each wine wants, how to time the pour to the meal, and how to sell the decant without ever forcing it.",
   "outcomes": [
    "Decide sediment, air, both, or neither for any bottle, and explain why in one sentence",
    "Match decanter shape and timing to the wine, the food, and the table",
    "Decant at the table step by step, handle a guest who says no, and sell the next bottle through care"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Why Decant at All",
      "Which Wines Benefit, Which to Leave Alone",
      "Decanter Shapes and What They Do"
     ]
    ],
    [
     "The decanter at work",
     [
      "Decanting Young Reds",
      "Old Wines and Sediment Technique",
      "Double Decanting",
      "Decanting Whites, Rosé and Sparkling"
     ]
    ],
    [
     "At the table",
     [
      "Timing the Decant to the Meal",
      "Decanting at the Table, Step by Step",
      "When the Guest Says No",
      "Coravin and Aerators: An Honest Take"
     ]
    ],
    [
     "Check and sell",
     [
      "QUIZ:Series check",
      "Selling the Decant"
     ]
    ]
   ]
  }),
  series({
   "id": "glassware",
   "title": "Glassware",
   "titleParts": [
    "Glassware"
   ],
   "row": "Wine Service",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Bowl, rim, stem, and foot: which glass each wine wants, honest answers on flutes and varietal stems, and the care, program, and station craft that keep every pour clean, cool, and convincing.",
   "outcomes": [
    "Match bowl shape to structure, perfume, freshness, and bubbles, and explain why in one sentence",
    "Run the care system behind the glass: washing, polishing, storage, par levels, and fault checks",
    "Sell through the glass, from the shape change to fresh stems for the second bottle"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Anatomy of a Wine Glass",
      "Glass Shapes by Wine"
     ]
    ],
    [
     "The shapes",
     [
      "Bordeaux and Burgundy Bowls",
      "White Wine and Champagne Glasses",
      "Stemless, Tumblers and When They Work",
      "Varietal Glasses, An Honest Take"
     ]
    ],
    [
     "Care and the program",
     [
      "Glass Care, Polishing and Storage",
      "Building a Glassware Program",
      "The Polishing Station and Carrying Glass",
      "Chips, Lipstick and Cloudy Glass"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Through the Glass"
     ]
    ]
   ]
  }),
  series({
   "id": "bottle-presentation",
   "title": "Bottle Presentation",
   "titleParts": [
    "Bottle",
    "Presentation"
   ],
   "row": "Wine Service",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The bottle at the table, done properly: read the label, handle vintage changes and closures, open still and sparkling wine cleanly, manage large formats and the taste pour, and turn presentation into the reason guests order the next bottle.",
   "outcomes": [
    "Present any bottle in a fixed order and handle vintage or bottling changes with honest guidance",
    "Open foil, wax, screw cap, still, sparkling, and large-format bottles cleanly and safely",
    "Run the taste pour, faults, temperature, and refills so approval and the next bottle follow"
   ],
   "modules": [
    [
     "Present it",
     [
      "Presenting the Bottle with Intent",
      "Reading the Label Aloud",
      "When the Vintage or Bottle Changes"
     ]
    ],
    [
     "Open it",
     [
      "Foils, Capsules and Screw Caps",
      "Opening Still Wine Cleanly",
      "Opening Sparkling Safely",
      "Large Formats and Awkward Bottles"
     ]
    ],
    [
     "At the table",
     [
      "The Taste Pour and Guest Approval",
      "Cork Faults and Taint at the Table",
      "Temperature Service in Practice",
      "Pouring Etiquette and Refills",
      "QUIZ:Series check",
      "Selling the Presentation"
     ]
    ]
   ]
  }),
  series({
   "id": "handling-objections",
   "title": "Handling Objections",
   "titleParts": [
    "Handling Objections"
   ],
   "row": "Wine Sales Techniques",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "The hard moments at the table, handled with grace: price, grape prejudice, label loyalty, vintage fear, health concerns, and the guest who does not like wine at all.",
   "outcomes": [
    "Hear the real concern inside any objection and shrink the risk",
    "Answer price, prejudice, loyalty, and health concerns without arguing or embarrassing anyone",
    "Recover a wrong recommendation and sell past the objection with trust intact"
   ],
   "modules": [
    [
     "Understand it",
     [
      "The Anatomy of an Objection"
     ]
    ],
    [
     "Common objections",
     [
      "The Price Objection, Up Close",
      "Grape Prejudice: Chardonnay and Merlot",
      "Cocktails and Beer Instead",
      "One Guest Drinks, One Does Not",
      "I Do Not Like Wine",
      "Health, Sulfites and Headaches"
     ]
    ],
    [
     "Trust and taste",
     [
      "Label and Brand Loyalty",
      "Vintage Fear",
      "Natural Wine, Both Ways"
     ]
    ],
    [
     "Recovery",
     [
      "Recovering a Wrong Recommendation"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Past the Objection"
     ]
    ]
   ]
  }),
  series({
   "id": "the-second-bottle",
   "title": "The Second Bottle",
   "titleParts": [
    "The Second",
    "Bottle"
   ],
   "row": "Wine Sales Techniques",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Round two done right: pace the first bottle, read the signals, follow the food, protect the host, and know the line, so the second bottle is earned through care rather than pressure.",
   "outcomes": [
    "Pace and read the first bottle so round two is an honest decision",
    "Time, frame, and price the second bottle for groups, hosts, and the food still coming",
    "Stop at the line: drivers, care, and a check moment with no surprises"
   ],
   "modules": [
    [
     "Set the pace",
     [
      "Pacing the First Bottle",
      "The Upsell Without Pressure",
      "Reading the Table for Round Two"
     ]
    ],
    [
     "Time it right",
     [
      "Second Bottle Timing and Framing",
      "Food Timing and the Second Pour",
      "Groups, Hosts and Who Decides"
     ]
    ],
    [
     "Choose the next step",
     [
      "The Price Ladder, Up Down or Across",
      "Half Bottles and By-the-Glass Bridges"
     ]
    ],
    [
     "Know the line",
     [
      "Reading When to Stop",
      "Care, Drivers and Knowing the Line",
      "The Check Moment"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling the Second Bottle"
     ]
    ]
   ]
  }),
  series({
   "id": "blind-tasting-method",
   "title": "Blind Tasting Method",
   "titleParts": [
    "Blind Tasting",
    "Method"
   ],
   "row": "Wine Tasting & Evaluation",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Read a wine without the label: sight, nose, structure, deduction, and the confidence to sell what is actually in the glass.",
   "outcomes": [
    "Taste blind with a fixed, fair process",
    "Narrow grape, place, climate, and age from evidence",
    "Turn blind trained judgment into honest selling language"
   ],
   "startWith": {
    "courseId": "structure-of-wine",
    "title": "The Structure of Wine",
    "note": "Blind tasting builds on structure. Learn sweetness, acidity, tannin, alcohol, and body first, and every blind call that follows will rest on solid ground."
   },
   "modules": [
    [
     "Understand it",
     [
      "Why Blind Taste",
      "Setup and Fairness"
     ]
    ],
    [
     "Read the glass",
     [
      "Sight: Color, Rim, and Legs",
      "The Nose Framework",
      "The Palate Structure Grid",
      "Deductive Logic"
     ]
    ],
    [
     "Read the clues",
     [
      "Old World vs New World Tells",
      "Climate Tells",
      "Oak and Winemaking Tells",
      "Estimating Age",
      "Classic Confusions"
     ]
    ],
    [
     "Practice it",
     [
      "Building a Tasting Group",
      "Exam Day and the Table"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Blind Confidence"
     ]
    ]
   ]
  }),
  // ---- Grape varieties 2026-12-18, built for Elias review, not deployed ----
  series({
   "id": "sauvignon-blanc",
   "title": "Sauvignon Blanc",
   "titleParts": [
    "Sauvignon",
    "Blanc"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The loudest perfume in white wine. Stony Sancerre to tropical Marlborough, and how to pour the right one for every table.",
   "outcomes": [
    "Place any Sauvignon Blanc on the crisp to tropical line, by region",
    "Know Sancerre, Pouilly-Fumé, Bordeaux, and Marlborough apart in the glass",
    "Turn too grassy and too sharp into the right bottle"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Sauvignon Blanc",
      "Growing Sauvignon Blanc"
     ]
    ],
    [
     "Where it lives",
     [
      "Sauvignon Blanc in Sancerre",
      "Sauvignon Blanc in Pouilly-Fumé",
      "Sauvignon Blanc in Bordeaux",
      "Sauvignon Blanc in Marlborough",
      "Sauvignon Blanc in Hawke’s Bay",
      "Sauvignon Blanc in California",
      "Sauvignon Blanc in Chile",
      "Sauvignon Blanc in South Africa",
      "Sauvignon Blanc in Australia",
      "Sauvignon Blanc in Austria",
      "Sauvignon Blanc in Italy"
     ]
    ],
    [
     "At the table",
     [
      "Flavor Profile & Structure",
      "Food Pairings",
      "QUIZ:Series check",
      "Selling Sauvignon Blanc"
     ]
    ]
   ]
  }),
  series({
   "id": "riesling",
   "title": "Riesling",
   "titleParts": [
    "Riesling"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Dry to sweet, slate to limestone. The most misunderstood great white grape, place by place, and how to sell it past the fear of sweetness.",
   "outcomes": [
    "Read a German label and place any Riesling on the dry to sweet line",
    "Know Mosel, Rheingau, Pfalz, Nahe, Rheinhessen, Alsace, and Austria apart in the glass",
    "Turn the fear of sweetness into the right bottle for the dish"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Riesling",
      "Growing Riesling"
     ]
    ],
    [
     "Where it lives",
     [
      "Riesling in the Mosel",
      "Riesling in the Rheingau",
      "Riesling in the Pfalz",
      "Riesling in the Nahe",
      "Riesling in Rheinhessen",
      "Riesling in Alsace",
      "Riesling in Austria",
      "Riesling in Clare Valley",
      "Riesling in the Finger Lakes",
      "Riesling in Washington State",
      "Riesling in New Zealand"
     ]
    ],
    [
     "At the table",
     [
      "Flavor Profile & Structure",
      "Food Pairings",
      "QUIZ:Series check",
      "Selling Riesling"
     ]
    ]
   ]
  }),
  series({
   "id": "pinot-noir",
   "title": "Pinot Noir",
   "titleParts": [
    "Pinot",
    "Noir"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The heartbreak grape, home by home. Burgundy to Oregon to Central Otago, and how to sell perfume over power.",
   "outcomes": [
    "Place any Pinot Noir by home, from Côte de Nuits villages to Central Otago",
    "Tell earthy and elegant from ripe and fruity, and match each to the guest",
    "Answer the pale color and Burgundy price objections with the smart bottle"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Pinot Noir",
      "Growing Pinot Noir"
     ]
    ],
    [
     "Where it lives",
     [
      "Pinot Noir on the Côte de Nuits",
      "Pinot Noir on the Côte de Beaune",
      "Pinot Noir in Champagne",
      "Pinot Noir in Oregon’s Willamette Valley",
      "Pinot Noir on the Sonoma Coast and Russian River Valley",
      "Pinot Noir on California’s Central Coast",
      "Pinot Noir in Central Otago",
      "Pinot Noir in Martinborough",
      "Pinot Noir in Australia",
      "Spätburgunder in Germany",
      "Pinot Noir in South Africa’s Hemel-en-Aarde"
     ]
    ],
    [
     "At the table",
     [
      "Flavor Profile & Structure",
      "Food Pairings",
      "QUIZ:Series check",
      "Selling Pinot Noir"
     ]
    ]
   ]
  }),
  series({
   "id": "merlot",
   "title": "Merlot",
   "titleParts": [
    "Merlot"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The plush red grape the world loves, then pretends not to. Pomerol to Napa, velvet to fresh, and how to sell both to the same table.",
   "outcomes": [
    "Place any Merlot on the plush to fresh line, by region and soil",
    "Know Pomerol, Saint-Émilion, and the other Right Bank apart in the glass",
    "Turn the I do not like Merlot objection into the right bottle"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Merlot",
      "Growing Merlot"
     ]
    ],
    [
     "Where it lives",
     [
      "Merlot in Pomerol",
      "Merlot in Saint-Émilion",
      "Merlot in the Other Right Bank",
      "Merlot in Napa Valley",
      "Merlot in Washington’s Columbia Valley",
      "Merlot in Chile",
      "Merlot in Tuscany",
      "Merlot in Friuli",
      "Merlot in South Africa",
      "Merlot in Hawke’s Bay"
     ]
    ],
    [
     "At the table",
     [
      "Flavor Profile & Structure",
      "Food Pairings",
      "QUIZ:Series check",
      "Selling Merlot"
     ]
    ]
   ]
  }),
  // ---- Overnight 2026-12-20, Burgundy built for Elias review, not deployed ----
  series({
   "id": "burgundy",
   "title": "Burgundy",
   "titleParts": [
    "Burgundy"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Pinot Noir and Chardonnay on one long limestone slope, from Chablis chalk to Beaujolais granite. Learn the ladder, the villages, and how to sell both with confidence.",
   "outcomes": [
    "Read any Burgundy label in five seconds: level, village, producer",
    "Know Chablis, the Côte de Nuits, the Côte de Beaune, the Chalonnaise, the Mâconnais, and Beaujolais apart in the glass",
    "Sell Burgundy at every price, from Mâcon-Villages value to Grand Cru ceremony"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Burgundy",
      "The Burgundy Hierarchy",
      "Monks, Dukes and Merchants"
     ]
    ],
    [
     "The north and the Côte d'Or",
     [
      "Chablis",
      "Côte de Nuits",
      "Côte de Beaune"
     ]
    ],
    [
     "The south",
     [
      "Côte Chalonnaise",
      "Mâconnais",
      "Beaujolais"
     ]
    ],
    [
     "At the table",
     [
      "Taste & Structure",
      "QUIZ:Series check",
      "Selling Burgundy"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-20, built for Elias review, not deployed ----
  series({
   "id": "bordeaux",
   "title": "Bordeaux",
   "titleParts": [
    "Bordeaux"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Two banks, one river. Gravel and Cabernet on the Left, clay and Merlot on the Right, and gold from the mist in the south. Learn to translate any Bordeaux label.",
   "outcomes": [
    "Read any Bordeaux label by bank, village, vintage, and producer",
    "Tell the core appellations apart in the glass, Margaux perfume to Pauillac power",
    "Explain 1855 honestly and sell the smart bottle at every price"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Bordeaux",
      "Left Bank vs Right Bank",
      "The Classifications: 1855 and Graves"
     ]
    ],
    [
     "The Left Bank",
     [
      "Margaux",
      "Pauillac",
      "Saint-Julien",
      "Saint-Estèphe",
      "Haut-Médoc",
      "Pessac-Léognan"
     ]
    ],
    [
     "The Right Bank and beyond",
     [
      "Pomerol",
      "Saint-Émilion",
      "Sauternes",
      "Entre-Deux-Mers"
     ]
    ],
    [
     "At the table",
     [
      "Taste & Structure",
      "QUIZ:Series check",
      "Selling Bordeaux"
     ]
    ]
   ]
  }),
  // ---- Overnight 2026-12-20, Loire Valley, built for Elias review, not deployed ----
  series({
   "id": "loire-valley",
   "title": "Loire Valley",
   "titleParts": [
    "Loire",
    "Valley"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "One river from the Atlantic to Sancerre: Muscadet, Chenin in every mood, Cabernet Franc, and Sauvignon on flint. The Loire can pour a whole evening.",
   "outcomes": [
    "Place any Loire bottle on the river, west to east, by style",
    "Know Muscadet, Anjou, Saumur, Touraine, Vouvray, Chinon, Bourgueil, Sancerre, and Pouilly-Fumé apart",
    "Sell the valley's honest value, from Crémant de Loire to silex Sancerre"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding the Loire Valley",
      "The River, East to West"
     ]
    ],
    [
     "Atlantic to Touraine",
     [
      "Muscadet and the Pays Nantais",
      "Anjou: Chenin in Every Mood",
      "Saumur and Saumur-Champigny",
      "Touraine: The Garden of France"
     ]
    ],
    [
     "Chenin and Cabernet Franc country",
     [
      "Vouvray",
      "Chinon",
      "Bourgueil and Saint-Nicolas-de-Bourgueil"
     ]
    ],
    [
     "The Centre-Loire",
     [
      "Sancerre",
      "Pouilly-Fumé",
      "Menetou-Salon and the Centre-Loire"
     ]
    ],
    [
     "At the table",
     [
      "Taste & Structure",
      "QUIZ:Series check",
      "Selling the Loire Valley"
     ]
    ]
   ]
  }),
  // ---- Wine Styles 2026-12-20, built for Elias review, not deployed ----
  series({
   "id": "red-wine",
   "title": "Red Wine",
   "titleParts": [
    "Red",
    "Wine"
   ],
   "row": "Wine Styles",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Red wine by style, not by grape: light and chillable, bright, smooth, bold, tannic, and aged, and how to match each one to the plate.",
   "outcomes": [
    "Read any red wine by its style family in seconds",
    "Match style to cut, fat, and sauce at a steakhouse",
    "Serve every red at its right temperature, and decant with a reason"
   ],
   "modules": [
    [
     "How red wine works",
     [
      "Understanding Red Wine",
      "Light and Chillable Reds",
      "Bright and Food-Friendly Reds"
     ]
    ],
    [
     "The middle and the bold",
     [
      "Smooth and Medium-Bodied Reds",
      "Bold and Full-Bodied Reds",
      "Tannic and Structured Reds"
     ]
    ],
    [
     "Time and place",
     [
      "Aged and Tertiary Reds",
      "Earthy Old World, Fruit-Driven New World"
     ]
    ],
    [
     "At the table",
     [
      "Serving Red Wine: Temperature and Decanting",
      "Red Wine at the Table",
      "Red Wine Taste & Structure",
      "QUIZ:Series check",
      "Selling Red Wine"
     ]
    ]
   ]
  }),
  // ---- Wine Styles 2026-12-20, built for Elias review, not deployed ----
  series({
   "id": "white-wine",
   "title": "White Wine",
   "titleParts": [
    "White",
    "Wine"
   ],
   "row": "Wine Styles",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "White wine taught by style, not grape charts: crisp, aromatic, rich, and oaked, plus lees, aging, service, and how to sell it at the table.",
   "outcomes": [
    "Place any white wine on the style map after one sip: crisp, aromatic, rich, oaked, or aged",
    "Use acidity, temperature, and glassware as pairing and service tools",
    "Sell white wine to red-only guests by owning the starters and seafood courses"
   ],
   "modules": [
    [
     "How it is made",
     [
      "Understanding White Wine",
      "How White Wine Is Made"
     ]
    ],
    [
     "The styles",
     [
      "Crisp and Unoaked Whites",
      "Aromatic Whites",
      "Rich and Full-Bodied Whites",
      "Oaked Whites",
      "Lees and Texture",
      "Aged Whites"
     ]
    ],
    [
     "At the table",
     [
      "White Wine and Acidity: The Food Tool",
      "Serving White Wine: Temperature and Glassware",
      "White Wine Taste & Structure",
      "QUIZ:Series check",
      "Selling White Wine"
     ]
    ]
   ]
  }),
  // ---- Wine Styles 2026-12-20, built for Elias review, not deployed ----
  series({
   "id": "fortified-wine",
   "title": "Fortified Wine",
   "titleParts": [
    "Fortified",
    "Wine"
   ],
   "row": "Wine Styles",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Port, Sherry, Madeira, and their kin. Bone dry to fully sweet, and the small pours that open and close a great meal.",
   "outcomes": [
    "Explain fortification and how its timing sets sweetness",
    "Tell ruby, tawny, and vintage Port, and the Sherry family, apart",
    "Pour the right fortified wine before dinner, with cheese, and at the close"
   ],
   "modules": [
    [
     "Understand it",
     [
      "What Fortification Is",
      "Sweet, Dry, and Everything Between"
     ]
    ],
    [
     "The classics",
     [
      "Port: Ruby and the Fruit-First Styles",
      "Port: Tawny versus Vintage",
      "Sherry: Fino and Manzanilla",
      "Sherry: Amontillado, Palo Cortado, and Oloroso",
      "Madeira: The Wine Heat Cannot Kill",
      "Marsala: Sicily's Quiet Classic",
      "Vin Doux Naturel and the Wider Family",
      "Vermouth and Aromatized Wines"
     ]
    ],
    [
     "At the table",
     [
      "Serving and Storing Fortified Wine",
      "Fortified Wine at the Table",
      "Fortified Taste & Structure",
      "QUIZ:Series check",
      "Selling Fortified Wine"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-21, built for Elias review, not deployed ----
  series({
   "id": "syrah",
   "title": "Syrah",
   "titleParts": [
    "Syrah"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "One grape, two names, and a line that runs from black pepper to dark chocolate. The Rhône north and south, Barossa's ancient vines, both Californias, Washington's stones, and the southern hemisphere's cool surprises.",
   "outcomes": [
    "Read a Syrah or Shiraz label and predict the style before the cork moves",
    "Place any bottle on the pepper to plush line, by region and climate",
    "Match Syrah to the cut: pepper, fat, and smoke, steak by steak"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Syrah"
     ]
    ],
    [
     "Where it lives",
     [
      "The Northern Rhône",
      "The Southern Rhône: Syrah in the Blend",
      "Shiraz in Australia",
      "Syrah in America",
      "Syrah's Other Homes"
     ]
    ],
    [
     "At the table",
     [
      "Taste & Structure",
      "QUIZ:Series check",
      "Selling Syrah"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-21, built for Elias review, not deployed ----
  series({
   "id": "willamette-valley",
   "title": "Willamette Valley",
   "titleParts": [
    "Willamette",
    "Valley"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Oregon's cool green valley: Pinot noir on red volcanic clay, ancient seabed, and windblown silt, eleven AVAs deep, with Chardonnay on the rise.",
   "outcomes": [
    "Place the valley's four core AVAs by soil, wind, and style",
    "Read any Willamette label: the AVA, the soil under it, and the wind behind it",
    "Sell Oregon Pinot against the world with food first confidence"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Willamette Valley",
      "Soils and Wind"
     ]
    ],
    [
     "The core hills",
     [
      "Dundee Hills",
      "Eola-Amity Hills",
      "Yamhill-Carlton",
      "Chehalem Mountains"
     ]
    ],
    [
     "At the table",
     [
      "Taste & Structure",
      "QUIZ:Series check",
      "Selling Willamette Valley"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-22, built for Elias review, not deployed ----
  series({
   "id": "sangiovese",
   "title": "Sangiovese",
   "titleParts": [
    "Sangiovese"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Italy's most planted red grape, under a different name in every town that loves it. The discipline of the vineyard, the choices of the cellar, Chianti and Brunello, the noble and the coastal styles, and the plantings far beyond Tuscany.",
   "outcomes": [
    "Translate the names: Brunello, Prugnolo Gentile, and Morellino are one grape",
    "Read a Sangiovese by its acidity, tannin, and age, from weeknight to monument",
    "Match the style to the dish and the moment, tomato to bistecca to celebration"
   ],
   "modules": [
    [
     "The grape",
     [
      "Understanding Sangiovese",
      "In the Vineyard",
      "Taste & Structure",
      "In the Cellar"
     ]
    ],
    [
     "Where it lives",
     [
      "Chianti and Chianti Classico",
      "Brunello di Montalcino",
      "Vino Nobile and Morellino",
      "Beyond Tuscany"
     ]
    ],
    [
     "At the table",
     [
      "Sangiovese at the Table",
      "QUIZ:Series check",
      "Selling Sangiovese"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-22, built for Elias review, not deployed ----
  series({
   "id": "tuscany",
   "title": "Tuscany",
   "titleParts": [
    "Tuscany"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Two wine regions in one name: Sangiovese in the inland hills, Cabernet on the bright coast, and a story on every hill between Florence and the sea.",
   "outcomes": [
    "Tell Chianti from Chianti Classico at a glance, rooster first",
    "Place the classic addresses: Montalcino, Montepulciano, Bolgheri, and the Maremma",
    "Sell Tuscany by one question, hills or coast, and climb the ladder honestly"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Tuscany"
     ]
    ],
    [
     "The Sangiovese hills",
     [
      "Chianti versus Chianti Classico",
      "Inside Chianti Classico",
      "Montalcino",
      "Montepulciano"
     ]
    ],
    [
     "The coast and beyond",
     [
      "Bolgheri and the Super Tuscans",
      "The Maremma Coast",
      "San Gimignano and Tuscan Whites",
      "The Rest of the Map"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Tuscany"
     ]
    ]
   ]
  }),
  // ---- Wine Service 2026-12-22, built for Elias review, not deployed ----
  series({
   "id": "difficult-bottles",
   "title": "Difficult Bottles",
   "titleParts": [
    "Difficult",
    "Bottles"
   ],
   "row": "Wine Service",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The bottles that fight back: fragile corks, broken corks, wax seals, heavy sediment, stubborn sparkling corks, seized screwcaps, and vintage Port opened with fire. Technique, judgment, and the exact words that keep the table calm while you win.",
   "outcomes": [
    "Read any bottle in ten seconds: fill level, capsule, cork, sediment, and the plan they demand",
    "Rescue the hard openings: two-prong extractions, straining, decanting off a light, port tongs",
    "Run the save in the back and return with one calm sentence, so the table only ever meets the wine"
   ],
   "modules": [
    [
     "Reading the bottle, saving the cork",
     [
      "Reading the Bottle Before You Touch It",
      "The Fragile Cork",
      "The Broken Cork",
      "Wax Capsules"
     ]
    ],
    [
     "Sediment, pressure, and stubborn closures",
     [
      "Sediment",
      "Stubborn Sparkling Corks",
      "Port and Old Fortified Bottles",
      "Stuck and Damaged Closures"
     ]
    ],
    [
     "The save and the words",
     [
      "The Save in the Back",
      "What to Say",
      "QUIZ:Series check",
      "Grace Under Pressure"
     ]
    ]
   ]
  }),
  // ---- Wine Service 2026-12-22, built for Elias review, not deployed ----
  series({
   "id": "bottle-formats",
   "title": "Bottle Formats",
   "titleParts": [
    "Bottle Formats"
   ],
   "row": "Wine Service",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Wine comes in nineteen sizes, and every size changes the wine, the pour, and the evening. The full ladder from the 187 milliliter split to the 30 liter Midas, the naming trap in the middle of it, and the service craft of pouring the giants.",
   "outcomes": [
    "Read any format by name, liters, bottles inside, and glasses poured, and spot the Jeroboam trap",
    "Match the size to the table: halves for two, magnums for friends, giants for the room",
    "Pour, decant, chill, and store large formats with a plan instead of a struggle"
   ],
   "modules": [
    [
     "The ladder",
     [
      "The Lineup",
      "The Small End",
      "The Magnum"
     ]
    ],
    [
     "The big names",
     [
      "Double Magnum and Marie-Jeanne",
      "Jeroboam and Rehoboam",
      "Imperial, Methuselah, Salmanazar",
      "Balthazar, Nebuchadnezzar, and the Giants"
     ]
    ],
    [
     "At the table",
     [
      "Pouring the Big Bottles",
      "QUIZ:Series check",
      "Selling Bottle Formats"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-22, built for Elias review, not deployed ----
  series({
   "id": "nebbiolo",
   "title": "Nebbiolo",
   "titleParts": [
    "Nebbiolo"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Piedmont's pale, powerful grape, named for the October fog of the Langhe. Roses and tar, fierce tannin, the villages of Barolo taught as styles, Barbaresco the queen, the Barolo wars, and the mountain outposts of the north.",
   "outcomes": [
    "Read Nebbiolo by its paradox: pale color, huge structure",
    "Match the Barolo villages to the drinker, perfume to power",
    "Sell the ladder from Langhe Nebbiolo to the king, by the evening"
   ],
   "modules": [
    [
     "The grape",
     [
      "Understanding Nebbiolo",
      "In the Vineyard",
      "Taste & Structure"
     ]
    ],
    [
     "The Langhe",
     [
      "Barolo",
      "Barbaresco",
      "The Long Wait"
     ]
    ],
    [
     "Beyond and at the table",
     [
      "Beyond the Langhe",
      "QUIZ:Series check",
      "Selling Nebbiolo"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-22, built for Elias review, not deployed ----
  series({
   "id": "champagne",
   "title": "Champagne",
   "titleParts": [
    "Champagne"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The coldest famous vineyard in France: chalk, three grapes, four areas, and the houses and growers who turn marginal ripeness into the world's benchmark sparkling wine.",
   "outcomes": [
    "Read Champagne as a map: Montagne power, Marne generosity, Blancs tension, Bar warmth",
    "Explain houses versus growers, and vintage versus non-vintage, in one honest breath",
    "Sell Champagne by the moment: the gateway glass, the honest ladder, the food second sale"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Champagne",
      "The Three Grapes"
     ]
    ],
    [
     "The classic slopes",
     [
      "Montagne de Reims",
      "Vallée de la Marne",
      "Côte des Blancs"
     ]
    ],
    [
     "The south and the makers",
     [
      "Côte des Bar",
      "Houses and Growers"
     ]
    ],
    [
     "Styles and the table",
     [
      "Vintage and Non-Vintage",
      "Rosé and the Sweeter Side",
      "QUIZ:Series check",
      "Selling Champagne"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-23, built for Elias review, not deployed ----
  series({
   "id": "tempranillo",
   "title": "Tempranillo",
   "titleParts": [
    "Tempranillo"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Spain's noble red under a dozen names: Tinto Fino, Cencibel, Tinta Roriz, Aragonez. Early ripening, gentle tannin, a genius for oak and age, from Rioja's elegance to Ribera's power and Toro's muscle.",
   "outcomes": [
    "Follow one grape through all its names, from Rioja to the Douro",
    "Read Tempranillo at every age: bright cherry young, leather and tobacco old",
    "Match the style to the table: Rioja for elegance, Ribera for power, Toro for muscle"
   ],
   "modules": [
    [
     "The grape",
     [
      "Understanding Tempranillo",
      "In the Vineyard",
      "Taste & Structure",
      "In the Cellar"
     ]
    ],
    [
     "Where it lives",
     [
      "Rioja Tempranillo",
      "Ribera del Duero and Toro",
      "Beyond the Famous Names"
     ]
    ],
    [
     "At the table",
     [
      "Tempranillo at the Table",
      "QUIZ:Series check",
      "Selling Tempranillo"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-23, built for Elias review, not deployed ----
  series({
   "id": "rioja",
   "title": "Rioja",
   "titleParts": [
    "Rioja"
   ],
   "row": "Wine Regions",
   "level": "Core",
   "tier": "premium",
   "synopsis": "Rioja is Spain's most famous wine name: a sheltered valley on the Ebro river where Atlantic and Mediterranean weather divide three zones, Alta in the high west, Alavesa on the Basque north bank, and Oriental in the warm east.",
   "outcomes": [
    "Read Rioja by its three zones: Alta elegance, Alavesa freshness, Oriental warmth",
    "Explain the blend, the American oak, and the aging words the way a server uses them",
    "Sell every Rioja style at the table, from fresh white and rosado to the long-aged reds"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Rioja"
     ]
    ],
    [
     "The three zones",
     [
      "Rioja Alta",
      "Rioja Alavesa",
      "Rioja Oriental"
     ]
    ],
    [
     "Grapes, oak, and time",
     [
      "The Rioja Blend",
      "Oak and Time",
      "White Rioja"
     ]
    ],
    [
     "Old and new, and the table",
     [
      "Rosado and the Modern Rioja",
      "The Rest of the Map",
      "QUIZ:Series check",
      "Selling Rioja"
     ]
    ]
   ]
  }),
  // ---- Winemaking 2026-12-24 (Dec 25 pair), built for Elias review, not deployed ----
  series({
   "id": "art-of-blending",
   "title": "The Art of Blending",
   "titleParts": [
    "The Art of",
    "Blending"
   ],
   "row": "Winemaking",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Most of the world's great wines are blends, and this course teaches the decisions behind them: what each grape is hired to do, how Bordeaux and the Rhône cast their recipes, how Champagne blends across years, and how to sell the blend with confidence.",
   "outcomes": [
    "Name the job each grape does in a blend: structure, fruit, acidity, color, perfume",
    "Explain Bordeaux's two banks, the Rhône recipe, and Champagne's reserve wines in plain table language",
    "Read any blend in thirty seconds and answer the guest who thinks blends are lesser wines"
   ],
   "modules": [
    [
     "Why wines are blended",
     [
      "Understanding Blending",
      "What Each Grape Is Hired to Do"
     ]
    ],
    [
     "The great recipes",
     [
      "Bordeaux, the Original Blueprint",
      "The Rhône Recipe",
      "Champagne and the Blend Across Years"
     ]
    ],
    [
     "Older ways, finer cuts",
     [
      "Field Blends and Co-Fermentation",
      "Blending Lots, Not Just Grapes"
     ]
    ],
    [
     "At the table",
     [
      "Single Vineyard Versus Blend",
      "Reading a Blend at the Table",
      "QUIZ:Series check",
      "Selling the Blend"
     ]
    ]
   ]
  }),
  // ---- Wine Styles 2026-12-24 (Dec 25 pair), built for Elias review, not deployed ----
  series({
   "id": "orange-wine",
   "title": "Orange Wine",
   "titleParts": [
    "Orange Wine"
   ],
   "row": "Wine Styles",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "White grapes fermented on their skins, the way red wine is made: Georgia's buried clay qvevri, the Friuli revival, a spectrum from pale gold to deep amber, and the thirty second explanation that sells it.",
   "outcomes": [
    "Explain orange wine in thirty seconds: white grapes, red wine method, color from the skins",
    "Read the shade in the glass and know where a bottle sits, light and bright or deep and savory",
    "Serve and pair it with confidence, from cured meats to the table that cannot agree"
   ],
   "modules": [
    [
     "The style",
     [
      "Understanding Orange Wine",
      "Georgia and the Qvevri",
      "The Modern Revival"
     ]
    ],
    [
     "In the glass",
     [
      "How Skin Contact Changes the Glass",
      "The Spectrum, Light to Deep",
      "Grapes That Love Their Skins"
     ]
    ],
    [
     "Around the world and the table",
     [
      "Orange Wine Around the World",
      "Serving and Pairing",
      "QUIZ:Series check",
      "Selling Orange Wine"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-24 (Dec 24b pair), built for Elias review, not deployed ----
  series({
   "id": "rhone-valley",
   "title": "Rhône Valley",
   "titleParts": [
    "Rhône Valley"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "One river, two wine worlds: the steep granite north pouring Syrah alone from Côte-Rôtie to Cornas, and the wide sunny south pouring Grenache led blends from Châteauneuf-du-Pape to the Côtes du Rhône on your by the glass list.",
   "outcomes": [
    "Place any Rhône wine north or south and predict its character before the cork moves",
    "Walk a guest up the ladder from Côtes du Rhône to the crus, at any budget",
    "Pair the valley with the steakhouse menu: lamb for the north, the grilled middle for the south"
   ],
   "modules": [
    [
     "One river, two Rhônes",
     [
      "Understanding the Rhône",
      "The River, the Wind, and the Stones"
     ]
    ],
    [
     "The Northern Rhône",
     [
      "Côte-Rôtie and Condrieu",
      "Hermitage and Crozes-Hermitage",
      "Cornas, Saint-Joseph, and Saint-Péray"
     ]
    ],
    [
     "The Southern Rhône",
     [
      "Châteauneuf-du-Pape",
      "Gigondas and Vacqueyras",
      "Côtes du Rhône"
     ]
    ],
    [
     "At the table",
     [
      "Taste and Structure",
      "QUIZ:Series check",
      "Selling the Rhône"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-24 (Dec 24b pair), built for Elias review, not deployed ----
  series({
   "id": "grenache",
   "title": "Grenache",
   "titleParts": [
    "Grenache"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The sun loving grape behind Garnacha, Châteauneuf-du-Pape, Cannonau, and Tavel. Pale color, warm red fruit, century old vines, and a family that pours red, white, and pink.",
   "outcomes": [
    "Explain Grenache's signature in one line: pale color, ripe red fruit, soft tannin, real warmth",
    "Place the grape at home: Aragon and Priorat, the southern Rhône, Sardinia, Barossa, and the Rhone Rangers' California",
    "Answer the guest who judges by color, and climb the Grenache ladder from glass pour to Priorat"
   ],
   "modules": [
    [
     "The grape",
     [
      "Understanding Grenache"
     ]
    ],
    [
     "Where it rules",
     [
      "Garnacha, Born in Spain",
      "The Southern Rhône: Grenache in the Blend",
      "Cannonau and the Mediterranean"
     ]
    ],
    [
     "The New World",
     [
      "Australia's Old Vines",
      "California and the Rhone Rangers"
     ]
    ],
    [
     "In the glass and at the table",
     [
      "The Family: Blanc, Gris, and Rosé",
      "Taste and Structure",
      "QUIZ:Series check",
      "Selling Grenache"
     ]
    ]
   ]
  }),
  // ---- Winemaking 2026-12-24 (Dec 24a pair), built for Elias review, not deployed ----
  series({
   "id": "wine-faults",
   "title": "Wine Faults",
   "titleParts": [
    "Wine Faults"
   ],
   "row": "Winemaking",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "How to spot a faulty bottle before your guest does: cork taint, oxidation, volatile acidity, Brett, heat, light, reduction, refermentation, and the mousiness you can only catch on the finish, plus the table ritual that turns a bad bottle into great service.",
   "outcomes": [
    "Run the diagnostic order on any suspect bottle: look, smell, taste, then wait for the finish",
    "Name the major faults by their signatures, from TCA and volatile acidity to reduction and mousiness",
    "Handle a faulty bottle at the table with a clean replacement ritual and language that keeps the guest's trust"
   ],
   "modules": [
    [
     "The nose knows",
     [
      "Understanding Wine Faults",
      "Corked: TCA and the Musty Bottle",
      "Oxidation: The Tired Bottle"
     ]
    ],
    [
     "Microbes and chemistry",
     [
      "Volatile Acidity: Vinegar at the Edges",
      "Brettanomyces: Barnyard or Character?",
      "Reduction: The Sulfur Family",
      "Refermentation and Other Spoilage"
     ]
    ],
    [
     "Storage sins and the table",
     [
      "Heat Damage and Light Strike",
      "QUIZ:Series check",
      "Handling a Faulty Bottle at the Table"
     ]
    ]
   ]
  }),
  // ---- Wine Styles 2026-12-24 (Dec 24a pair), built for Elias review, not deployed ----
  series({
   "id": "natural-wine",
   "title": "Natural Wine",
   "titleParts": [
    "Natural",
    "Wine"
   ],
   "row": "Wine Styles",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Wine with the safety net removed: carefully farmed fruit, native yeast, nothing added and nothing taken away, from Chauvet and the Gang of Four in Beaujolais to pet-nat, the great debate, and the thirty second explanation that sells it.",
   "outcomes": [
    "Give the working definition in one breath: farmed fruit, native yeast, nothing added or taken away, little or no sulfur",
    "Tell the origin story with its people: Chauvet, the Gang of Four, the Paris bars, and the fairs that carried it worldwide",
    "Buy, store, serve, and sell it honestly, judging the bottle in front of you rather than the banner over it"
   ],
   "modules": [
    [
     "The idea",
     [
      "Understanding Natural Wine",
      "Where Natural Wine Came From"
     ]
    ],
    [
     "How it is made",
     [
      "From Vineyard to Cellar Door",
      "Fermentation and the Sulfur Question",
      "Pét-Nat: The Movement's Flagship"
     ]
    ],
    [
     "In the glass",
     [
      "What Natural Wine Tastes Like",
      "The Great Debate"
     ]
    ],
    [
     "At the table",
     [
      "Buying, Storing, and Serving",
      "QUIZ:Series check",
      "Selling Natural Wine"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-24 (Dec 25a pair), built for Elias review, not deployed ----
  series({
   "id": "chenin-blanc",
   "title": "Chenin Blanc",
   "titleParts": [
    "Chenin",
    "Blanc"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The Loire's thousand year white grape: sparkling, bone dry, off dry, and honeyed sweet from one vine, held upright by the highest natural acidity in the white wine world. The sommelier's darling, still priced like a secret.",
   "outcomes": [
    "Explain Chenin Blanc's signature in one line: quince and orchard fruit over a spine of acid that never leaves",
    "Walk the Loire homes: Vouvray and Montlouis across the river, Savennieres the great dry wine, the Layon valley's sweet wines",
    "Climb the sweetness ladder from sec to moelleux, pour the grape's second home in South Africa, and sell the whole meal in four styles"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Chenin Blanc"
     ]
    ],
    [
     "Where it lives",
     [
      "The Loire: Chenin's Home",
      "South Africa: The Second Home",
      "California and the Rest of the World"
     ]
    ],
    [
     "One grape, every style",
     [
      "The Many Styles: Bone Dry to Luscious",
      "The Acid Spine",
      "Built to Age"
     ]
    ],
    [
     "At the table",
     [
      "Taste and Structure",
      "QUIZ:Series check",
      "Selling Chenin Blanc"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-24 (Dec 25a pair), built for Elias review, not deployed ----
  series({
   "id": "pinot-grigio",
   "title": "Pinot Grigio",
   "titleParts": [
    "Pinot",
    "Grigio"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "America's favorite imported white, taken seriously: the gray pink mutation of Pinot Noir that pours featherlight in the Veneto, alpine and crisp in Alto Adige, copper in Friuli, golden and spiced in Alsace, and ripe in Oregon. The crowd pleaser that funds the list, and the ladder up from it.",
   "outcomes": [
    "Explain the grape in one line: Pinot Gris, the gray pink mutation of Pinot Noir, named for its skin color in every language it travels to",
    "Place the registers: Alto Adige and Friuli serious, the Veneto the people's pour, Alsace the heavyweight, Oregon the middle style",
    "Pour the house glass with pride, climb the trade up ladder rung by rung, and sell ramato, the copper wine, by sight alone"
   ],
   "modules": [
    [
     "Understand it",
     [
      "Understanding Pinot Grigio",
      "One Grape, Two Names"
     ]
    ],
    [
     "Where it lives",
     [
      "Alto Adige and Friuli: The Serious North",
      "The Veneto: The People's Pour",
      "Alsace: The Other Pinot Gris",
      "Oregon: America's Gris"
     ]
    ],
    [
     "In the glass",
     [
      "Ramato: The Copper Wine",
      "Taste and Structure"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Pinot Grigio"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-24 (Dec 25b pair), built for Elias review, not deployed ----
  series({
   "id": "piedmont",
   "title": "Piedmont",
   "titleParts": [
    "Piedmont"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Italy's northwest pours a whole cellar from one set of hills: Barolo and Barbaresco for the big night, Barbera and Dolcetto for the weeknight table, Arneis and Gavi for the whites, and Moscato d'Asti to finish. Learn the fog, the villages, and which bottle fits which table.",
   "outcomes": [
    "Place any Piedmont wine in its hills and name its grape before the cork moves",
    "Steer between Barolo's west and east, and offer Barbaresco when the table wants Nebbiolo tonight",
    "Pair the whole region with the menu: braise and truffle, fat and tomato, seafood, and the sweet finish"
   ],
   "modules": [
    [
     "The land of fog and hills",
     [
      "Understanding Piedmont",
      "The Langhe Hills and the Fog"
     ]
    ],
    [
     "The twin kings",
     [
      "Barolo, the King",
      "Barbaresco, the Queen"
     ]
    ],
    [
     "The everyday Piedmont",
     [
      "Barbera of Asti and Alba",
      "Dolcetto, the Daily Glass",
      "Arneis and the Roero",
      "Moscato d'Asti",
      "Gavi, the White of the South"
     ]
    ],
    [
     "At the table",
     [
      "Taste and Structure",
      "QUIZ:Series check",
      "Selling Piedmont"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-24 (Dec 25b pair), built for Elias review, not deployed ----
  series({
   "id": "mosel",
   "title": "Mosel",
   "titleParts": [
    "Mosel"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Riesling grown on slate walls above a winding river: the great villages from Piesport to Erden, the cool Saar and Ruwer, sweetness decoded, and the light, bright pour that handles spice, sushi, and lunch.",
   "outcomes": [
    "Place any Mosel wine in its village and predict its accent, from heartland gold to tributary steel",
    "Decode the Prädikat ladder at the table and answer the sweetness objection in one honest breath",
    "Pair and sell Mosel Riesling with spice, sushi, and rich plates, and pour it as the low alcohol lunch glass"
   ],
   "modules": [
    [
     "The river and the rock",
     [
      "Understanding the Mosel",
      "Slate, Stone, and Impossible Slopes"
     ]
    ],
    [
     "The great villages",
     [
      "Bernkastel and Piesport",
      "The Sundial Villages: Wehlen, Ürzig, Erden",
      "Saar and Ruwer: The Cool Tributaries"
     ]
    ],
    [
     "In the glass",
     [
      "Sweetness, Decoded",
      "The Balance: Acid, Sugar, and Light"
     ]
    ],
    [
     "At the table",
     [
      "Taste and Structure",
      "QUIZ:Series check",
      "Selling the Mosel"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-24 (Dec 26a pair), built for Elias review, not deployed ----
  series({
   "id": "cabernet-franc",
   "title": "Cabernet Franc",
   "titleParts": [
    "Cabernet",
    "Franc"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The father of Cabernet Sauvignon: solo star of the Loire, perfume inside Bordeaux's great blends, and the sommelier's red. Bright, herbal, earlier ripening, and the most food flexible Cabernet of all.",
   "outcomes": [
    "Tell the family story in one line: Cabernet Franc is the parent of Cabernet Sauvignon, Merlot, and Carmenere",
    "Place the grape at home: Chinon and the Loire, Cheval Blanc in Saint-Émilion, Virginia, and the Finger Lakes",
    "Judge the green edge like a professional, graphite and herbs versus raw bell pepper, and sell it as a signature"
   ],
   "modules": [
    [
     "The grape",
     [
      "Understanding Cabernet Franc"
     ]
    ],
    [
     "Where it stars",
     [
      "The Loire: Its Solo Stage",
      "Saint-Émilion and Cheval Blanc",
      "Virginia and the Finger Lakes"
     ]
    ],
    [
     "The signature",
     [
      "The Blender's Craft",
      "The Green Edge: Pyrazines",
      "Cool Elegance, Warm Plush"
     ]
    ],
    [
     "In the glass and at the table",
     [
      "Taste and Structure",
      "QUIZ:Series check",
      "Selling Cabernet Franc"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-24 (Dec 26a pair), built for Elias review, not deployed ----
  series({
   "id": "malbec",
   "title": "Malbec",
   "titleParts": [
    "Malbec"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The black wine of Cahors that crossed an ocean in 1853 and climbed the Andes: inky color, plush dark fruit, altitude for freshness, and the steakhouse's favorite red at every price.",
   "outcomes": [
    "Tell the two homelands apart in one line: Cahors pours firm and earthy, Mendoza pours plush and ripe",
    "Explain altitude as the flavor engine: thick skins, deep color, cold nights, fresh acidity",
    "Sell Malbec at every tier, the glass pour, the high altitude discovery, and the old vine rarity"
   ],
   "modules": [
    [
     "The grape",
     [
      "Understanding Malbec"
     ]
    ],
    [
     "France first",
     [
      "Cahors: The Black Wine",
      "The Crossing to Argentina"
     ]
    ],
    [
     "Argentina",
     [
      "Altitude: The Flavor Engine",
      "The Inky Style and Its Tannins",
      "Salta: The Extreme Heights"
     ]
    ],
    [
     "In the glass and at the table",
     [
      "Cahors vs Mendoza: The Two Faces",
      "Taste and Structure",
      "QUIZ:Series check",
      "Selling Malbec"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-24 (Dec 26b pair), built for Elias review, not deployed ----
  series({
   "id": "veneto",
   "title": "Veneto",
   "titleParts": [
    "Veneto"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Italy's biggest wine region pours the whole evening from one border: Prosecco from the UNESCO hills to start, Soave and Lugana for the whites, the Valpolicella staircase from lunch red to Amarone, and a Venetian table culture that invented the by the glass pour. Learn the map and one corner of Italy covers your list.",
   "outcomes": [
    "Place any Veneto wine on the map: lake, Verona hills, Prosecco hills, or lagoon",
    "Climb the Valpolicella staircase with a guest: Valpolicella, Ripasso, Amarone, one step at a time",
    "Pour the DOCG hills over the flat DOC, read Brut against Extra Dry, and close with Recioto"
   ],
   "modules": [
    [
     "One region, many valleys",
     [
      "Understanding Veneto",
      "Valpolicella, the Valley of Many Cellars",
      "Amarone and the Drying Loft"
     ]
    ],
    [
     "The white hills and the bubbles",
     [
      "Soave, the White of the Hills",
      "Prosecco Country"
     ]
    ],
    [
     "The lake and the lagoon",
     [
      "Bardolino and Lake Garda",
      "Lugana, the Lake's White",
      "The Venetian Table"
     ]
    ],
    [
     "At the table",
     [
      "Taste and Structure",
      "QUIZ:Series check",
      "Selling Veneto"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-24 (Dec 26b pair), built for Elias review, not deployed ----
  series({
   "id": "douro-valley",
   "title": "Douro Valley",
   "titleParts": [
    "Douro",
    "Valley"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "A terraced gorge in northern Portugal, fenced in 1756 and farmed by hand ever since: the schist, the three zones from gentle Régua to the fierce border country, the great quintas around Pinhão, and the dry reds that turned Port's valley into a whole cellar. The steakhouse red your guests have not discovered yet.",
   "outcomes": [
    "Walk the valley west to east: Baixo Corgo, Cima Corgo, Douro Superior, and say what changes at each bend",
    "Sell the dry reds against Napa and Bordeaux on structure, story, and price, and bridge Spanish wine lovers across the border",
    "Close the night with tawny Port by the glass, the valley's second ambassador"
   ],
   "modules": [
    [
     "The river and the rock",
     [
      "Understanding the Douro",
      "Schist, Terraces, and Patamares",
      "Three Zones, Three Accents"
     ]
    ],
    [
     "The valley at work",
     [
      "The Grapes of the Douro",
      "Quintas and the Harvest",
      "Port in Passing"
     ]
    ],
    [
     "The new Douro",
     [
      "The Table Wine Turn",
      "Taste and Structure"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling the Douro"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-25 (Dec 27b pair), built for Elias review, not deployed ----
  series({
   "id": "barossa-valley",
   "title": "Barossa Valley",
   "titleParts": [
    "Barossa",
    "Valley"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Two valleys an hour from Adelaide, settled by Silesian farm families in the 1840s and never touched by phylloxera: the warm valley floor and the high Eden country, Shiraz from vines planted in 1843, the GSM blends, and a tawny that waited a hundred years. The oldest living wine landscape on earth, taught for the steakhouse floor.",
   "outcomes": [
    "Read the two valleys apart: floor against Eden, plush against fine, and pour each where it belongs",
    "Sell old vine Shiraz, GSM, and the Cabernet Shiraz blend on age, story, and value against Napa and Bordeaux",
    "Close the evening with Eden Riesling's patience or a glass of aged Barossa tawny"
   ],
   "modules": [
    [
     "Two valleys, one name",
     [
      "Understanding the Barossa",
      "Old Vines and the German Settlers",
      "The Valley Floor",
      "Eden Valley, the High Country"
     ]
    ],
    [
     "The wines of the place",
     [
      "Shiraz from the Place Side",
      "GSM, the Barossa Blend",
      "Cabernet and the Whites",
      "Fortified Roots"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling the Barossa"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-25 (Dec 27b pair), built for Elias review, not deployed ----
  series({
   "id": "zinfandel",
   "title": "Zinfandel",
   "titleParts": [
    "Zinfandel"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The mystery grape that hid its name for a hundred fifty years: a medieval Croatian vine fingerprinted by DNA, planted across Gold Rush California, saved by a sweet pink wine, and still pouring from vineyards older than the state fair. Dry Creek, Lodi, Paso, and Puglia, plus the honest conversations about old vines and alcohol.",
   "outcomes": [
    "Tell the identity story cold: Primitivo, Crljenak Kastelanski, and the nine vines that solved the case",
    "Pour Dry Creek, Lodi, Paso, and Primitivo as four distinct styles and match each to its guest",
    "Handle the alcohol and White Zinfandel conversations honestly, and sell the grape as the list's value engine"
   ],
   "modules": [
    [
     "The mystery grape",
     [
      "The Identity Story",
      "Old Vines and Field Blends"
     ]
    ],
    [
     "Where it grows",
     [
      "Dry Creek Valley",
      "Lodi, the Old Vine Capital",
      "Paso Robles and the Westside",
      "Primitivo in Puglia"
     ]
    ],
    [
     "The honest conversations",
     [
      "White Zinfandel, Honestly",
      "Ripeness, Alcohol, and the Table"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Zinfandel"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-25 (Dec 27a pair), built for Elias review, not deployed ----
  series({
   "id": "marlborough",
   "title": "Marlborough",
   "titleParts": [
    "Marlborough"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The sunny plain at the top of New Zealand's South Island that taught the world a white wine style: three valleys pouring three accents of Sauvignon Blanc, plus a Pinot Noir, a Chardonnay, and a sparkling wine the fame has been hiding.",
   "outcomes": [
    "Explain the recipe in one line: long sunshine, cold nights, and free draining stony soils",
    "Read the map at the table: Wairau tropical, Awatere lean and herbal, Southern Valleys round and textured",
    "Sell past the famous name: the Pinot Noir bench, the two Chardonnay builds, and a methode sparkling with a Champagne family's name on it"
   ],
   "modules": [
    [
     "The place",
     [
      "Understanding Marlborough",
      "Wairau Valley",
      "Awatere Valley",
      "Southern Valleys"
     ]
    ],
    [
     "The glasses",
     [
      "The Sauvignon Style, Explained by Place",
      "Pinot Noir and Chardonnay"
     ]
    ],
    [
     "Bubbles and fine print",
     [
      "The Sparkling Side",
      "Reading the Label"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Marlborough"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-25 (Dec 27a pair), built for Elias review, not deployed ----
  series({
   "id": "gamay",
   "title": "Gamay",
   "titleParts": [
    "Gamay"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Pinot Noir's own child and the beating heart of Beaujolais: a black grape with white juice pouring the lightest red in the business, from the November party wine to crus that age like Burgundy, with a second life from the Loire to Oregon.",
   "outcomes": [
    "Tell the family story in one line: DNA proved Gamay is Pinot crossed with Gouais Blanc, Chardonnay's full sibling",
    "Work the three shelves: Nouveau for the party, Villages for the bistro, and ten crus pouring place",
    "Pour it like a professional: lightly chilled at about 55 degrees, beside almost any plate on the menu"
   ],
   "modules": [
    [
     "The grape",
     [
      "Understanding Gamay"
     ]
    ],
    [
     "Beaujolais, three shelves",
     [
      "Nouveau, Villages, Crus: The Three Shelves",
      "The Light Crus: Perfume and Lift",
      "The Firm Crus: Structure and Patience"
     ]
    ],
    [
     "The wider world",
     [
      "Gamay Beyond Beaujolais",
      "Taste and Structure"
     ]
    ],
    [
     "At the table",
     [
      "At the Table: Food and the Chill",
      "QUIZ:Series check",
      "Selling Gamay"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-26 (Dec 28a pair), built for Elias review, not deployed ----
  series({
   "id": "mendoza",
   "title": "Mendoza",
   "titleParts": [
    "Mendoza"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Argentina's high desert at the foot of the Andes, farmed on snowmelt: the historic Primera Zona of Luján de Cuyo and Maipú, the mile high Uco Valley and its limestone districts, and the words on the label that carry legal promises.",
   "outcomes": [
    "Read any Mendoza label cold: province, department, district, and the aging words the law stands behind",
    "Pour the province in contrast: Luján's ripe velvet against the Uco Valley's firm, mineral frame",
    "Sell the altitude sentence: desert sun, snowmelt water, and vineyards past 5,000 feet"
   ],
   "modules": [
    [
     "The place",
     [
      "Understanding Mendoza",
      "Water in the Desert"
     ]
    ],
    [
     "The first zone",
     [
      "Luján de Cuyo: The First Zone",
      "Maipú: The Warm Neighbor"
     ]
    ],
    [
     "The Uco Valley",
     [
      "The Uco Valley",
      "Three Districts of the Uco"
     ]
    ],
    [
     "In the glass",
     [
      "Malbec from the Place Side",
      "Cabernet, Franc, and the Whites"
     ]
    ],
    [
     "At the table",
     [
      "Reading the Label",
      "QUIZ:Series check",
      "Selling Mendoza"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-26 (Dec 28a pair), built for Elias review, not deployed ----
  series({
   "id": "gewurztraminer",
   "title": "Gewürztraminer",
   "titleParts": [
    "Gewürztraminer"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The pink grape that pours gold and smells like lychee and roses: Alsace at home, the dry to sweet puzzle and how to read it off the label, Alto Adige and the wider world, and the spice table it was born to serve.",
   "outcomes": [
    "Name the grape blind from one smell, lychee, rose, and ginger, and say why the lychee note is chemistry",
    "Read any Alsace bottle's sweetness off the label before you pour: the harvest words, the printed scale, the producer",
    "Pour it properly cold beside spice, smoke, and Munster, and sell the smell instead of the name"
   ],
   "modules": [
    [
     "The grape",
     [
      "Understanding Gewürztraminer",
      "The Aroma Nobody Mistakes"
     ]
    ],
    [
     "Alsace and the label",
     [
      "Alsace: The Grape at Home",
      "Dry or Sweet: Reading the Bottle"
     ]
    ],
    [
     "The wider world",
     [
      "Alto Adige and the Wider World"
     ]
    ],
    [
     "At the table",
     [
      "At the Table: Spice Meets Its Match",
      "Serving Gewürztraminer",
      "QUIZ:Series check",
      "Selling Gewürztraminer"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-26 (Dec 28b pair), built for Elias review, not deployed ----
  series({
   "id": "ribera-del-duero",
   "title": "Ribera del Duero",
   "titleParts": [
    "Ribera",
    "Del",
    "Duero"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Spain's high plateau red: Tinto Fino farmed at up to 3,600 feet along the Duero, where frost can strike in June and harvest nights fall thirty degrees. The river corridor from San Esteban to the Golden Mile, Vega Sicilia and Pingus, Roble to Gran Reserva, and the head to head with Rioja, taught for the steakhouse floor.",
   "outcomes": [
    "Place any Ribera on the river, east, center, or Golden Mile west, and know the shape of the wine before it pours",
    "Read the back label like the Consejo wrote it: Roble's three month floor, the Crianza to Gran Reserva ladder, and the great names that skip it",
    "Pour Ribera against Rioja with one sorting question, and sell the plateau's power beside char and fat"
   ],
   "modules": [
    [
     "The high plateau",
     [
      "Understanding Ribera del Duero",
      "The River Corridor",
      "Tinto Fino from the Place Side"
     ]
    ],
    [
     "Words and names",
     [
      "The Aging Words, Ribera Style",
      "The Famous Names",
      "Ribera vs Rioja at the Table",
      "Reading the Label"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Ribera del Duero"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-26 (Dec 28b pair), built for Elias review, not deployed ----
  series({
   "id": "albarino",
   "title": "Albariño",
   "titleParts": [
    "Albariño"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "The white grape of the Galician rías: peach, citrus, and blossom over a line of salt, grown on granite pergolas above the Atlantic inlets. Its five subzones, its lees aged second life, its Portuguese self Alvarinho across the Minho, and the seafood sell, taught for the floor.",
   "outcomes": [
    "Name the grape's signature in one breath, peach, citrus, blossom, salt, and pour it at the temperature that keeps the perfume alive",
    "Work the map a guest can use: Salnés the benchmark, O Rosal and Condado the blenders, Soutomaior the footnote, Ulla the frontier",
    "Sell the ladder from young and salty to lees aged and long kept, and cross the river to Alvarinho when the guest wants more body"
   ],
   "modules": [
    [
     "The grape and its home",
     [
      "Understanding Albariño",
      "Rías Baixas, the Atlantic Home",
      "Granite and Sea Air"
     ]
    ],
    [
     "The map and the border",
     [
      "The Five Subzones",
      "Alvarinho Across the Border"
     ]
    ],
    [
     "Styles and the table",
     [
      "Lees and Time",
      "Seafood and the Serve",
      "QUIZ:Series check",
      "Selling Albariño"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-26 (Dec 29a pair), built for Elias review, not deployed ----
  series({
   "id": "tokaj",
   "title": "Tokaj",
   "titleParts": [
    "Tokaj"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Hungary's volcanic northeast, where the Bodrog meets the Tisza: Furmint and Hárslevelű, the modern dry turn, noble rot, Aszú and the puttonyos scale as Tokaj itself uses it, and the small bottle that outlives its buyer.",
   "outcomes": [
    "Read any Tokaj label cold: style word, sweetness words, puttonyos, and what the vintage promises",
    "Pour the region in order: dry Furmint to open, Szamorodni for tradition, Aszú for the summit",
    "Sell the fog sentence: two rivers, berry by berry picking, and sweetness cut by Furmint's acid"
   ],
   "modules": [
    [
     "The place",
     [
      "Understanding Tokaj"
     ]
    ],
    [
     "The grapes and the dry turn",
     [
      "Furmint and Hárslevelű",
      "Dry Tokaj"
     ]
    ],
    [
     "The sweet system",
     [
      "Noble Rot, Tokaj Style",
      "Aszú and the Puttonyos Scale",
      "Szamorodni and Late Harvest"
     ]
    ],
    [
     "At the table",
     [
      "Reading the Label",
      "QUIZ:Series check",
      "Selling Tokaj"
     ]
    ]
   ]
  }),
  // ---- Grape Varieties 2026-12-26 (Dec 29a pair), built for Elias review, not deployed ----
  series({
   "id": "gruner-veltliner",
   "title": "Grüner Veltliner",
   "titleParts": [
    "Grüner",
    "Veltliner"
   ],
   "row": "Grape Varieties",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Austria's own grape, a third of the country's vineyard: the white pepper signature, the Wachau's terraces and its three label words, Kamptal and Kremstal, and the one white that passes the vegetable test.",
   "outcomes": [
    "Spot Grüner blind by its signature: green fruit, citrus, and white pepper from the rotundone in its skin",
    "Read the Wachau ladder cold: Steinfeder, Federspiel, and Smaragd as weights, never sweetness",
    "Sell it as the table's utility white: asparagus, spice, fried food, and four-way orders"
   ],
   "modules": [
    [
     "The grape",
     [
      "Austria's Own Grape",
      "The Pepper Signature"
     ]
    ],
    [
     "Along the Danube",
     [
      "The Wachau Terraces",
      "Kamptal and Kremstal",
      "Three Words on a Wachau Label"
     ]
    ],
    [
     "At the table",
     [
      "The Vegetable Test",
      "QUIZ:Series check",
      "Selling Grüner Veltliner"
     ]
    ]
   ]
  }),
  // ---- Wine Regions 2026-12-26 (Dec 29b pair), built for Elias review, not deployed ----
  series({
   "id": "stellenbosch",
   "title": "Stellenbosch",
   "titleParts": [
    "Stellenbosch"
   ],
   "row": "Wine Regions",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "South Africa's wine capital: a 1679 town in a bowl of granite mountains, cooled by False Bay wind. Its eight wards, its Cabernet led Bordeaux blends, the grape it invented, Pinotage, its sea side whites, its old vines, and how to read its labels and sell it, taught for the floor.",
   "outcomes": [
    "Place any Stellenbosch bottle on the map: the eight wards, mountain granite against sea air, and why Helderberg is not a ward",
    "Pour the district's ladder with confidence, from maritime Sauvignon Blanc to ward Cabernet to the Paul Sauer and Rubicon flagships",
    "Read a South African label cold: the 100 percent Wine of Origin promise, the neck seal, and the 85 percent variety and vintage rules"
   ],
   "modules": [
    [
     "The place",
     [
      "Understanding Stellenbosch",
      "The Wards"
     ]
    ],
    [
     "In the glass",
     [
      "Cabernet and the Bordeaux Blends",
      "Pinotage",
      "The Whites"
     ]
    ],
    [
     "Heritage and the table",
     [
      "Old Vines and the Modern Reset",
      "Reading the Label",
      "QUIZ:Series check",
      "Selling Stellenbosch"
     ]
    ]
   ]
  }),
  // ---- Wine Styles 2026-12-26 (Dec 29b pair), built for Elias review, not deployed ----
  series({
   "id": "sweet-wine",
   "title": "Sweet Wine",
   "titleParts": [
    "Sweet",
    "Wine"
   ],
   "row": "Wine Styles",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Where sweetness comes from: the grape and the method, never added spirit. Noble rot, late harvest, dried grapes, and frozen grapes, the classic names sorted by method, the acid that keeps it all fresh, and the half bottle sell, taught for the floor.",
   "outcomes": [
    "Explain where sweetness comes from, the grape and the method, and sort the classic names by how the water left the grape",
    "Read the label words that matter: Spatlese and Auslese grade the picking, Vendanges Tardives promises concentration, VQA guarantees the freeze",
    "Serve it right and sell it: well chilled, small pours, the half bottle as the server's friend, and acid as the answer to the too sweet objection"
   ],
   "modules": [
    [
     "Where sweetness comes from",
     [
      "Understanding Sweet Wine",
      "Botrytis, the Noble Rot",
      "Late Harvest"
     ]
    ],
    [
     "Concentration and the classics",
     [
      "Dried Grapes",
      "Icewine",
      "The Classic Names"
     ]
    ],
    [
     "At the table",
     [
      "Balance and Acid",
      "QUIZ:Series check",
      "Selling Sweet Wine"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 30a half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-italian-food",
   "title": "Pairing with Italian Food",
   "titleParts": [
    "Pairing with",
    "Italian Food"
   ],
   "row": "Wine & Food Pairing",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Italian food through its wine: the acidity and olive oil that run the table, pasta paired by its sauce, tomato and pizza, the butter and rice north, grilled meats, and coastal seafood, plate by plate.",
   "outcomes": [
    "Pair pasta by its sauce, not its shape, across tomato, cream, oil and herb, and meat families",
    "Pour for tomato and pizza with confidence: high acid reds, Lambrusco, and Prosecco",
    "Match the rich north, the grill, and Italian seafood to the regional wines that grew up beside them"
   ],
   "modules": [
    [
     "How Italian food thinks",
     [
      "The Italian Table",
      "Pasta Is a Sauce Problem",
      "Tomato Changes Everything"
     ]
    ],
    [
     "Plates that decide the wine",
     [
      "Pizza Night",
      "The Rich North",
      "From the Grill",
      "Italian Seafood"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Sell the Italian Table"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 30a half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-french-food",
   "title": "Pairing with French Food",
   "titleParts": [
    "Pairing with",
    "French Food"
   ],
   "row": "Wine & Food Pairing",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "France pairs by sauce and by hometown: the mother sauces, Burgundy's wine braises, Bordeaux's lamb and duck, the Loire's goat cheese and beurre blanc, Alsace's rich east, Provence's rose, and the hard cases that fight back.",
   "outcomes": [
    "Pair the sauce, not the protein: cream, butter, and wine sauces each name their wine family",
    "Pour the region the dish came from, from Sancerre with goat cheese to Bandol with the daube",
    "Handle the hard cases cold: asparagus, artichokes, vinaigrette, eggs, and washed rind cheese"
   ],
   "modules": [
    [
     "The French way",
     [
      "Sauce Is the Dish",
      "Cooked in Wine"
     ]
    ],
    [
     "Region by region",
     [
      "The Bordeaux Table",
      "The Loire Garden",
      "The Rich East",
      "The Sunny South"
     ]
    ],
    [
     "At the table",
     [
      "The Hard Cases",
      "QUIZ:Series check",
      "Sell the French Table"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 30a half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-japanese-food",
   "title": "Pairing with Japanese Food",
   "titleParts": [
    "Pairing with",
    "Japanese Food"
   ],
   "row": "Wine & Food Pairing",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Wine for the Japanese table, dish by dish: the delicacy rule and why tannin dies here, the sushi fish ladder from lean to toro, sashimi at its purest, the roll canon, tempura and katsu, the robata grill and its glazes, noodles and broths, and the two pour arc that sells it all.",
   "outcomes": [
    "Pour up the fish ladder: crisp dry whites for lean nigiri and sashimi, sparkling or textured whites for toro",
    "Handle the rich canon: off dry Riesling for rolls, eel sauce, katsu sauce, and tare glazed yakitori",
    "Sell the arc at a Japanese table: a dry pour for the raw course, a fruitier pour for the cooked courses"
   ],
   "modules": [
    [
     "The logic",
     [
      "Delicacy Is the Rule"
     ]
    ],
    [
     "Raw and rolled",
     [
      "Sushi, Fish by Fish",
      "Sashimi, Pure and Cold",
      "The Roll Canon"
     ]
    ],
    [
     "Cooked",
     [
      "Fried and Crisp",
      "Off the Grill",
      "Noodles and Broths"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Sell the Japanese Table"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 30b half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-mexican-food",
   "title": "Pairing with Mexican Food",
   "titleParts": [
    "Pairing with",
    "Mexican Food"
   ],
   "row": "Wine & Food Pairing",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Lime, corn, smoke and warm chile, paired dish by dish: tacos al pastor and Baja fish, the deep moles, ceviche and aguachile, birria, pozole and chiles en nogada, the hard cases, and the pours that carry a mixed Mexican table.",
   "outcomes": [
    "Read any Mexican plate by its forces: lime brightness, corn, smoke, freshness, and where the heat actually lives",
    "Pour the right wine for tacos, moles, ceviche, birria, pozole and chiles en nogada without reaching for tannin",
    "Cover a table that orders in four directions: the anchor dish, the dry rose, and the bottle and a glass play"
   ],
   "modules": [
    [
     "The cuisine",
     [
      "The Flavor Logic of the Mexican Table",
      "Tacos: Al Pastor and Baja Fish"
     ]
    ],
    [
     "The deep and the bright",
     [
      "Moles: The Deep Sauces",
      "Ceviche and Aguachile",
      "The Slow Dishes: Birria, Pozole, Nogada"
     ]
    ],
    [
     "At the table",
     [
      "The Hard Cases",
      "Reading the Guest's Order",
      "QUIZ:Series check",
      "Selling Wine with Mexican Food"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 30b half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-chinese-food",
   "title": "Pairing with Chinese Food",
   "titleParts": [
    "Pairing with",
    "Chinese Food"
   ],
   "row": "Wine & Food Pairing",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "One cuisine, many kitchens: the balance and umami logic under Chinese cooking, Cantonese dim sum, Sichuan mala, Peking duck, Shanghai red braising, hot pot, and the one bottle that serves six dishes at a family style table.",
   "outcomes": [
    "Read any Chinese order by region and pour for its weight, heat and sweetness before the food lands",
    "Pair the great dishes cold: dim sum with sparkling wine, mala with off dry Riesling, Peking duck with bubbles or Pinot Noir",
    "Solve the family style table: one diplomat bottle, poured alongside tea, that keeps six dishes and six guests happy"
   ],
   "modules": [
    [
     "First, the map",
     [
      "One Cuisine, Many Kitchens",
      "Cantonese: Dim Sum and Delicate Seafood",
      "Sichuan: Mala and the Dishes That Bite Back"
     ]
    ],
    [
     "The great dishes",
     [
      "Peking Duck and the Rich Roasts",
      "Shanghai: Sweet, Savory, and Slow",
      "Hot Pot and the Shared Table"
     ]
    ],
    [
     "At the table",
     [
      "One Bottle, Six Dishes",
      "QUIZ:Series check",
      "Selling Wine with Chinese Food"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 30b half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-indian-food",
   "title": "Pairing with Indian Food",
   "titleParts": [
    "Pairing with",
    "Indian Food"
   ],
   "row": "Wine & Food Pairing",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Indian food through a wine glass: the flavor logic of spice layering and heat, the tandoor, the creamy tomato curries, biryani, the coconut and tamarind south, the vegetarian table, and the pours that carry all of it.",
   "outcomes": [
    "Read any Indian dish by its sauce, its fat, and its heat, and name the pour before you reach the table",
    "Pair the canon dish by dish: tandoori, butter chicken, biryani, dosa, paneer, dal, and chaat",
    "Handle the hard cases, the vindaloo order and the mixed grill, with one bottle the whole table can share"
   ],
   "modules": [
    [
     "The cuisine",
     [
      "Heat Is Only One Note"
     ]
    ],
    [
     "Dish by dish",
     [
      "From the Tandoor",
      "The Creamy Tomato Curries",
      "Biryani and the Rice Dishes",
      "The South: Dosa, Coconut, and Tamarind",
      "The Vegetarian Table"
     ]
    ],
    [
     "At the table",
     [
      "The Hard Cases",
      "QUIZ:Series check",
      "Selling Wine with Indian Food"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 31a half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-spicy-cuisines",
   "title": "Pairing with Spicy Cuisines",
   "titleParts": [
    "Pairing with",
    "Spicy Cuisines"
   ],
   "row": "Wine & Food Pairing",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Heat itself, from the table: what capsaicin does to wine, why alcohol turns the burn up, sugar as the cushion, tannin as the enemy, and the whites and reds that survive, for every spicy cuisine on the menu.",
   "outcomes": [
    "Explain what capsaicin does in the mouth and why alcohol, sugar, fat, and tannin each change the burn",
    "Pour the working whites and the surviving reds for any heat level, sorted by the guest's own number",
    "Ask the heat question, run a two-pour arc, and honestly name beer when beer is the best glass"
   ],
   "modules": [
    [
     "Heat itself",
     [
      "Heat Is an Ingredient",
      "Capsaicin and Alcohol",
      "Sugar as a Tool"
     ]
    ],
    [
     "What survives the burn",
     [
      "Tannin Turns Bitter",
      "Whites That Work",
      "Reds That Survive"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling the Spicy Table"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 31a half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-seafood",
   "title": "Pairing with Seafood",
   "titleParts": [
    "Pairing with",
    "Seafood"
   ],
   "row": "Wine & Food Pairing",
   "level": "Intermediate",
   "tier": "premium",
   "synopsis": "Fish and shellfish as their own pairing subject: the iron problem, the raw bar, lean and oily fish, shellfish in butter, the red wines that break the rule, and the two-pour arc that sells the seafood course.",
   "outcomes": [
    "Explain the iron reaction that makes most red wine clash with fish, and pour around it",
    "Match the raw bar, lean fish, oily fish, and buttered shellfish to their working wines by preparation, not just species",
    "Serve the red-wine exceptions on purpose, and sell a seafood meal as a two-pour arc from raw to cooked"
   ],
   "modules": [
    [
     "The fish lens",
     [
      "Why Seafood Is Its Own Problem",
      "The Raw Bar",
      "Lean White Fish"
     ]
    ],
    [
     "Weight and richness",
     [
      "Oily Fish",
      "Shellfish and Butter",
      "The Red-Wine Exceptions"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling the Seafood Course"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 31b half), built for Elias review, not deployed ----
  series({
   "id": "cheese-and-charcuterie",
   "title": "Cheese and Charcuterie",
   "titleParts": [
    "Cheese and",
    "Charcuterie"
   ],
   "row": "Wine & Food Pairing",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "The board as a pairing subject in itself: the cheese families, bloomy and washed rinds, hard and aged, blue, cured meats, and how to build a board and pour along its path from mild to strong.",
   "outcomes": [
    "Read any board by family, milk, and age, and predict its wine before tasting it",
    "Pour for salt and fat family by family: bubbles for bloomy, tannin at the aged end, sweetness at the blue",
    "Build a board as a path and sell it as a course, starter, bridge, or finale"
   ],
   "modules": [
    [
     "The board",
     [
      "The Board, Not the Country",
      "The Cheese Families",
      "Bloomy and Washed Rinds"
     ]
    ],
    [
     "Family by family",
     [
      "Hard and Aged",
      "Blue Cheese",
      "Cured Meats"
     ]
    ],
    [
     "At the table",
     [
      "Building the Board",
      "QUIZ:Series check",
      "Selling the Board"
     ]
    ]
   ]
  }),
  // ---- Wine & Food Pairing 2026-12-26 (Dec 31b half), built for Elias review, not deployed ----
  series({
   "id": "pairing-with-dessert",
   "title": "Pairing with Dessert",
   "titleParts": [
    "Pairing with",
    "Dessert"
   ],
   "row": "Wine & Food Pairing",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Dessert taught from the plate side: the sweeter-than rule, fruit desserts, chocolate, caramel and nuts, coffee and digestifs, the half-bottle close, and how to sell the sweet course.",
   "outcomes": [
    "Apply the sweeter-than rule to any dessert and sort plates by sweetness before flavor",
    "Pour for the hard cases: citrus, dark chocolate, and coffee desserts",
    "Close the meal with the half bottle and the small, sweet, shared sell"
   ],
   "modules": [
    [
     "The sweet course",
     [
      "The Sweeter-Than Rule",
      "Fruit Desserts",
      "Chocolate"
     ]
    ],
    [
     "Plate by plate",
     [
      "Caramel and Nuts",
      "Coffee and Digestifs",
      "The Half-Bottle Close"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling Dessert Wine"
     ]
    ]
   ]
  }),
  // ---- Wine Sales Techniques 2026-12-26 (Dec 31b half), built for Elias review, not deployed ----
  series({
   "id": "selling-wine-by-budget",
   "title": "Selling Wine by Budget",
   "titleParts": [
    "Selling Wine",
    "by Budget"
   ],
   "row": "Wine Sales Techniques",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "The money conversation at the table, taught with respect: hearing the budget named, hinted, or silent, anchoring without awkward, the good-better-best ladder, by the glass as a budget tool, and the honest step-up.",
   "outcomes": [
    "Hear a budget in all three forms, named, hinted, and silent, and honor it exactly",
    "Anchor near the guest's number and offer two options described by the glass, never by the price",
    "Sell at every level with the same fluency and ceremony, including the proud low end of the list"
   ],
   "modules": [
    [
     "Hearing the budget",
     [
      "Hearing the Number",
      "Anchoring Without Awkward",
      "The Good-Better-Best Ladder"
     ]
    ],
    [
     "Tools that fit the budget",
     [
      "By the Glass as a Budget Tool",
      "The Step-Up That Feels Like Value",
      "The Small-Budget Guest"
     ]
    ],
    [
     "At the table",
     [
      "QUIZ:Series check",
      "Selling at Every Budget"
     ]
    ]
   ]
  }),
  // ---- Wine Styles 2026-12-27 (final course), built for Elias review, not deployed ----
  series({
   "id": "organic-and-biodynamic",
   "title": "Organic and Biodynamic Wine",
   "titleParts": [
    "Organic and",
    "Biodynamic Wine"
   ],
   "row": "Wine Styles",
   "level": "All levels",
   "tier": "premium",
   "synopsis": "Wine that starts in the soil: what organic certification actually requires in the vineyard, the two rulebooks behind the label and how to read its seals, Steiner's biodynamic farm with its preparations and calendar, and the honest answers for the table.",
   "outcomes": [
    "State what organic certification requires in the vineyard, and what the permitted copper and sulfur are doing there",
    "Read any label cold: the USDA tiers, the European rules, the Demeter and Biodyvin seals, and the uncertified claims",
    "Answer the taste, health, headache, and price questions honestly, in one breath each"
   ],
   "modules": [
    [
     "The farming",
     [
      "Farming First",
      "Organic in the Vineyard"
     ]
    ],
    [
     "The rules",
     [
      "Two Rulebooks",
      "Reading the Label"
     ]
    ],
    [
     "Biodynamics",
     [
      "Biodynamics: The Farm as an Organism",
      "The Preparations and the Calendar"
     ]
    ],
    [
     "At the table",
     [
      "Does It Taste Different?",
      "QUIZ:Series check",
      "Sell It at the Table"
     ]
    ]
   ]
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

// Recommended for beginners (Elias, 2026-12-22): the recommended starting order
// for a viewer beginning from zero. Fixed, not ranked by data: the
// language of tasting first, then why wine tastes the way it does
// (vine, cellar, oak), then the first grape. Replaced the Trending
// row on Home.
export const firstFiveIds = [
  'structure-of-wine',
  'the-grapevine',
  'from-vine-to-bottle',
  'oak-aging-and-the-cellar',
  'chardonnay',
];
