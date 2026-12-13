// Placeholder catalog data (from content/CURRICULUM.md, 2026-12-12).
// Structure only — lesson bodies are short placeholders until content drafting
// is commissioned. This file is the local stand-in for Supabase tables:
// courses / modules / lessons / quizzes. Components never import this file
// directly; they go through src/data/service.js.

const PLACEHOLDER_BODY = [
  'This lesson is still being written. When it lands, it’ll be a short, focused read — the kind you finish with a coffee and remember at the table.',
  'Every Vine45 lesson earns its place: plain language, key takeaways, and video only where seeing it beats reading it.',
];

function lesson(courseId, n, title, type = 'read', extra = {}) {
  return {
    id: `${courseId}-l${n}`,
    title,
    type, // 'read' | 'quiz' | 'video'
    minutes: type === 'quiz' ? 4 : 6,
    body: PLACEHOLDER_BODY,
    takeaways: 'Placeholder takeaways — the three things to remember will live here.',
    ...extra,
  };
}

function moduleQuiz(courseId, n, label) {
  return lesson(courseId, n, label, 'quiz', {
    body: [],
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

export const courses = [
  {
    id: 'basics-of-wine',
    title: 'The Basics of Wine',
    titleParts: ['The Basics', 'of Wine'],
    row: 'Start Here',
    level: 'Beginner',
    tier: 'free',
    artwork: 'assets/pour.jpg',
    synopsis:
      'Never freeze at a wine list again. Taste with confidence, read any label, and serve wine at its best — free, start to finish.',
    modules: [
      {
        id: 'basics-m1',
        title: 'What Wine Actually Is',
        lessons: [
          lesson('basics-of-wine', 1, 'Grapes, Sugar, and Time'),
          lesson('basics-of-wine', 2, 'Red, White, Rosé, Sparkling'),
          moduleQuiz('basics-of-wine', 3, 'Module 1 check'),
        ],
      },
      {
        id: 'basics-m2',
        title: 'How to Taste',
        lessons: [
          lesson('basics-of-wine', 4, 'Look, Smell, Sip'),
          lesson('basics-of-wine', 5, 'The Words for What You Taste'),
          moduleQuiz('basics-of-wine', 6, 'Module 2 check'),
        ],
      },
      {
        id: 'basics-m3',
        title: 'Styles & Grapes',
        lessons: [
          lesson('basics-of-wine', 7, 'The Grapes You Will Actually Meet'),
          lesson('basics-of-wine', 8, 'Old World vs New World'),
        ],
      },
      {
        id: 'basics-m4',
        title: 'Reading a Label',
        lessons: [
          lesson('basics-of-wine', 9, 'What the Label Is Really Telling You'),
          lesson('basics-of-wine', 10, 'Appellations Without the Headache'),
        ],
      },
      {
        id: 'basics-m5',
        title: 'Serving & Storing',
        lessons: [
          lesson('basics-of-wine', 11, 'Temperature, Glassware, Decanting', 'read', {
            video: { title: 'The Decant, Poured', duration: '2:40', artwork: 'assets/decant.jpg' },
          }),
          lesson('basics-of-wine', 12, 'Storing Wine at Home'),
          moduleQuiz('basics-of-wine', 13, 'Course final'),
        ],
      },
    ],
  },
  {
    id: 'wine-traits',
    title: 'Understanding Wine Traits',
    titleParts: ['Understanding', 'Wine Traits'],
    row: 'Start Here',
    level: 'Beginner+',
    tier: 'premium',
    artwork: 'assets/decant.jpg',
    synopsis:
      'Five traits explain every glass you’ll ever drink. Learn to name them, and wine stops being a mystery.',
    modules: [
      {
        id: 'traits-m1',
        title: 'The Five Traits',
        lessons: [
          lesson('wine-traits', 1, 'Acid: The Spine'),
          lesson('wine-traits', 2, 'Tannin: The Grip'),
          lesson('wine-traits', 3, 'Body, Alcohol, Sweetness'),
          moduleQuiz('wine-traits', 4, 'Module 1 check'),
        ],
      },
      {
        id: 'traits-m2',
        title: 'Structure & Balance',
        lessons: [
          lesson('wine-traits', 5, 'How the Traits Interact'),
          lesson('wine-traits', 6, 'Wine Faults and How to Spot Them'),
          moduleQuiz('wine-traits', 7, 'Course final'),
        ],
      },
    ],
  },
  {
    id: 'grape-varieties',
    title: 'Grape Varieties',
    titleParts: ['Grape', 'Varieties'],
    row: 'Grapes',
    level: 'Beginner+',
    tier: 'premium',
    artwork: 'assets/tuscany.jpg',
    synopsis:
      'Meet the grapes behind the bottles you love — so you can order beyond your usual, on purpose.',
    modules: [
      {
        id: 'grapes-m1',
        title: 'Major Whites',
        lessons: [
          lesson('grape-varieties', 1, 'Chardonnay'),
          lesson('grape-varieties', 2, 'Sauvignon Blanc'),
          lesson('grape-varieties', 3, 'Riesling'),
          moduleQuiz('grape-varieties', 4, 'Module 1 check'),
        ],
      },
      {
        id: 'grapes-m2',
        title: 'Major Reds',
        lessons: [
          lesson('grape-varieties', 5, 'Cabernet Sauvignon', 'read', {
            video: {
              title: 'The DNA Story of Cabernet Sauvignon',
              duration: '4:00',
              artwork: 'assets/napa.jpg',
            },
          }),
          lesson('grape-varieties', 6, 'Pinot Noir'),
          lesson('grape-varieties', 7, 'Syrah / Shiraz'),
          lesson('grape-varieties', 8, 'Sangiovese'),
          moduleQuiz('grape-varieties', 9, 'Module 2 check'),
        ],
      },
      {
        id: 'grapes-m3',
        title: 'Aromatic & Blending Grapes',
        lessons: [
          lesson('grape-varieties', 10, 'Aromatic Grapes'),
          lesson('grape-varieties', 11, 'Blending Grapes'),
          moduleQuiz('grape-varieties', 12, 'Course final'),
        ],
      },
    ],
  },
  {
    id: 'winemaking-journey',
    title: 'The Winemaking Journey',
    titleParts: ['The Winemaking', 'Journey'],
    row: 'How It\u2019s Made',
    level: 'All levels',
    tier: 'premium',
    artwork: 'assets/barrels.jpg',
    synopsis:
      'Why does your wine taste like that? Follow the choices from vineyard to bottle and spot quality before you pay.',
    modules: [
      {
        id: 'making-m1',
        title: 'In the Vineyard',
        lessons: [
          lesson('winemaking-journey', 1, 'The Vineyard Year'),
          lesson('winemaking-journey', 2, 'Harvest Decisions'),
          moduleQuiz('winemaking-journey', 3, 'Module 1 check'),
        ],
      },
      {
        id: 'making-m2',
        title: 'In the Cellar',
        lessons: [
          lesson('winemaking-journey', 4, 'Fermentation'),
          lesson('winemaking-journey', 5, 'Ageing: Oak, Steel, Time'),
          lesson('winemaking-journey', 6, 'Blending and Bottling'),
          moduleQuiz('winemaking-journey', 7, 'Course final'),
        ],
      },
    ],
  },
  {
    id: 'food-wine-pairing',
    title: 'Food & Wine Pairing Essentials',
    titleParts: ['Food & Wine', 'Pairing Essentials'],
    row: 'Skills',
    level: 'All levels',
    tier: 'premium',
    artwork: 'assets/napa.jpg',
    synopsis:
      'Stop memorizing matches. Learn the principles, and you’ll pair any dish with confidence — even the tricky ones.',
    modules: [
      {
        id: 'pairing-m1',
        title: 'Pairing Principles',
        lessons: [
          lesson('food-wine-pairing', 1, 'Match Weight, Mind Acid'),
          lesson('food-wine-pairing', 2, 'The Classic Matches'),
          moduleQuiz('food-wine-pairing', 3, 'Module 1 check'),
        ],
      },
      {
        id: 'pairing-m2',
        title: 'Tricky Foods',
        lessons: [
          lesson('food-wine-pairing', 4, 'Spice, Sweetness, and Other Traps'),
          lesson('food-wine-pairing', 5, 'Pairing on a Budget'),
          moduleQuiz('food-wine-pairing', 6, 'Course final'),
        ],
      },
    ],
  },
  {
    id: 'bordeaux-left-bank',
    title: 'Bordeaux: The Left Bank',
    titleParts: ['Bordeaux:', 'The Left Bank'],
    row: 'Regions',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/hero-bordeaux.jpg',
    synopsis:
      'The ranking that still runs the wine world, decoded. Walk the Left Bank, know the great names, buy without overpaying.',
    featured: true,
    modules: [
      {
        id: 'bordeaux-m1',
        title: 'The Land & The Law',
        lessons: [
          lesson('bordeaux-left-bank', 1, 'Gravel and the Gironde'),
          lesson('bordeaux-left-bank', 2, 'The 1855 Classification'),
          lesson('bordeaux-left-bank', 3, 'Cabernet Is King', 'read', {
            body: [
              'On the Left Bank, Cabernet Sauvignon is not an ingredient — it is the architecture. Gravel soils drain fast and hold heat, ripening a grape that struggles anywhere cooler. Merlot softens, Cabernet Franc perfumes, Petit Verdot seasons. But the structure, the tannin, the decades-long ageing curve: that is Cabernet.',
              'Placeholder — the full lesson continues from here, château by château.',
            ],
            takeaways:
              'Cabernet = structure and ageing. Merlot = softness. Franc = perfume. Gravel is why it works here and not across the river.',
            video: { title: 'The Blend, Poured', duration: '2:40', artwork: 'assets/pour.jpg' },
          }),
          lesson('bordeaux-left-bank', 4, 'Pauillac vs Margaux'),
          lesson('bordeaux-left-bank', 5, 'Inside a First Growth', 'video', {
            video: {
              title: 'Inside a First Growth',
              duration: '10:00',
              artwork: 'assets/barrels.jpg',
            },
          }),
          {
            ...moduleQuiz('bordeaux-left-bank', 6, 'Module 1 final'),
            quiz: [
              {
                q: 'Why does Cabernet Sauvignon ripen well on the Left Bank?',
                options: [
                  'Clay soils hold water all summer',
                  'Gravel soils drain fast and radiate heat back to the vines',
                  'The Atlantic keeps nights warm',
                ],
                answer: 1,
                why: 'Gravel drains and stores heat — exactly what late-ripening Cabernet needs.',
              },
              {
                q: 'What did the 1855 Classification rank?',
                options: [
                  'Every vineyard in Bordeaux',
                  'The wines of the Médoc (plus one from Graves) by price and reputation',
                  'The best vintages of the century',
                ],
                answer: 1,
                why: 'It ranked Médoc estates into five growths — and has barely changed since.',
              },
              {
                q: 'In a Left Bank blend, Merlot mainly contributes…',
                options: ['Tannin and structure', 'Softness and roundness', 'Perfume'],
                answer: 1,
                why: 'Cabernet brings structure; Merlot softens; Cabernet Franc perfumes.',
              },
            ],
          },
        ],
      },
      {
        id: 'bordeaux-m2',
        title: 'The Châteaux',
        lessons: [
          lesson('bordeaux-left-bank', 7, 'Latour and Pauillac Power'),
          lesson('bordeaux-left-bank', 8, 'Lafite and the Art of Restraint'),
          lesson('bordeaux-left-bank', 9, 'Mouton and the 1973 Promotion'),
          lesson('bordeaux-left-bank', 10, 'Margaux: Perfume Over Power'),
          lesson('bordeaux-left-bank', 11, 'Buying Left Bank Without Overpaying'),
          moduleQuiz('bordeaux-left-bank', 12, 'Course final'),
        ],
      },
    ],
  },
  {
    id: 'burgundy',
    title: 'Burgundy: Village to Grand Cru',
    titleParts: ['Burgundy:', 'Village to Grand Cru'],
    row: 'Regions',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/burgundy.jpg',
    synopsis: 'One grape, a thousand vineyards, prices that make no sense — until now. Burgundy, finally clear.',
    modules: [
      {
        id: 'burgundy-m1',
        title: 'The Hierarchy',
        lessons: [
          lesson('burgundy', 1, 'Regional, Village, Premier, Grand Cru'),
          lesson('burgundy', 2, 'Climats and Terroir'),
          moduleQuiz('burgundy', 3, 'Module 1 check'),
        ],
      },
    ],
  },
  {
    id: 'tuscany',
    title: 'Tuscany: Sangiovese Country',
    titleParts: ['Tuscany:', 'Sangiovese Country'],
    row: 'Regions',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/tuscany.jpg',
    synopsis: 'Chianti, Brunello, Super Tuscans: one grape, three personalities. Know which bottle your dinner deserves.',
    modules: [
      {
        id: 'tuscany-m1',
        title: 'Sangiovese',
        lessons: [
          lesson('tuscany', 1, 'Chianti Classico'),
          lesson('tuscany', 2, 'Brunello di Montalcino'),
          moduleQuiz('tuscany', 3, 'Module 1 check'),
        ],
      },
    ],
  },
  {
    id: 'napa',
    title: 'Napa: Cabernet Country',
    titleParts: ['Napa:', 'Cabernet Country'],
    row: 'Regions',
    level: 'Intermediate',
    tier: 'premium',
    artwork: 'assets/napa.jpg',
    synopsis: 'How a small valley became Cabernet’s second capital — and which bottles actually earn their price.',
    modules: [
      {
        id: 'napa-m1',
        title: 'The Valley',
        lessons: [
          lesson('napa', 1, 'Sub-AVAs and Soils'),
          lesson('napa', 2, 'The 1976 Judgment of Paris'),
          moduleQuiz('napa', 3, 'Module 1 check'),
        ],
      },
    ],
  },
  {
    id: 'champagne',
    title: 'Champagne: The Method',
    titleParts: ['Champagne:', 'The Method'],
    row: 'Regions',
    level: 'All levels',
    tier: 'premium',
    artwork: 'assets/champagne2.jpg',
    synopsis: 'Why Champagne costs what it costs, and how to pick the bottle that’s worth it.',
    modules: [
      {
        id: 'champagne-m1',
        title: 'The Method',
        lessons: [
          lesson('champagne', 1, 'Base Wine and the Second Fermentation'),
          lesson('champagne', 2, 'Lees, Riddling, Dosage'),
          moduleQuiz('champagne', 3, 'Module 1 check'),
        ],
      },
    ],
  },
  {
    id: 'selling-wine',
    title: 'Selling Wine on the Floor',
    titleParts: ['Selling Wine', 'on the Floor'],
    row: 'For Professionals',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/pour.jpg',
    synopsis:
      'Sell the bottle, not the discount. Read the guest, recommend with confidence, earn the second bottle.',
    modules: [
      {
        id: 'selling-m1',
        title: 'The Conversation',
        lessons: [
          lesson('selling-wine', 1, 'Reading the Guest'),
          lesson('selling-wine', 2, 'Describing Without Listing'),
          lesson('selling-wine', 3, 'Price Objections'),
          lesson('selling-wine', 4, 'The Second Bottle'),
          moduleQuiz('selling-wine', 5, 'Course final'),
        ],
      },
    ],
  },
  {
    id: 'tableside-service',
    title: 'Tableside Service',
    titleParts: ['Tableside', 'Service'],
    row: 'For Professionals',
    level: 'Professional',
    tier: 'premium',
    artwork: 'assets/decant.jpg',
    synopsis: 'Service guests remember — and reorder from. Present, decant, and recover from faults without missing a beat.',
    modules: [
      {
        id: 'service-m1',
        title: 'At the Table',
        lessons: [
          lesson('tableside-service', 1, 'Presentation and Opening'),
          lesson('tableside-service', 2, 'Decanting with Purpose'),
          lesson('tableside-service', 3, 'Glassware and Fault Handling'),
          moduleQuiz('tableside-service', 4, 'Course final'),
        ],
      },
    ],
  },
];

// Home-screen row order and Trending Top 5 (placeholder ranking).
export const rowOrder = ['Start Here', 'Regions', 'Grapes', 'How It\u2019s Made', 'Skills', 'For Professionals'];
export const trendingIds = ['burgundy', 'tuscany', 'napa', 'winemaking-journey', 'champagne'];
