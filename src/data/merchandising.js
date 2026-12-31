// Catalog merchandising data (Elias approved 2026-12-25, plan at
// goals/wine-education-lms/files/CATALOG-MERCHANDISING-PLAN.md).
// Editorial layer over the catalog: level tiers, learning paths,
// curated collections, a hand-authored Learn next map, and real add
// dates. Lives apart from catalog.js on purpose: course batch
// integrations rewrite the catalog files, and this layer must not
// collide with them. Components never read this file directly;
// service.js resolves every id against the live catalog, so a path,
// shelf, or next step that names a course which has not landed yet
// simply stays hidden until the course exists. Only finished
// courses ever render.

// ---- Level tiers ---------------------------------------------------
// One honest tier per course, assigned by what the course demands.
// Foundations teaches the language with no prior knowledge assumed;
// Core is the working professional's shelf; Advanced is
// specialization and judgment under pressure. Display prefers the
// tier over the catalog level label. Incoming courses carry their
// tier now so they light up the moment they land.
export const courseTiers = {
  // Foundations
  'structure-of-wine': 'Foundations',
  'the-grapevine': 'Foundations',
  'from-vine-to-bottle': 'Foundations',
  'oak-aging-and-the-cellar': 'Foundations',
  'sparkling-wines': 'Foundations',
  'rose-wines': 'Foundations',
  'red-wine': 'Foundations',
  'white-wine': 'Foundations',
  'orange-wine': 'Foundations',
  'natural-wine': 'Foundations',
  'pairing-principles': 'Foundations',
  'tableside-service': 'Foundations',
  'selling-on-the-floor': 'Foundations',
  'aroma-training': 'Foundations',
  // Core: every grape course
  'cabernet-sauvignon': 'Core',
  chardonnay: 'Core',
  'sauvignon-blanc': 'Core',
  riesling: 'Core',
  'pinot-noir': 'Core',
  merlot: 'Core',
  syrah: 'Core',
  sangiovese: 'Core',
  nebbiolo: 'Core',
  tempranillo: 'Core',
  grenache: 'Core',
  'chenin-blanc': 'Core',
  'pinot-grigio': 'Core',
  'cabernet-franc': 'Core',
  malbec: 'Core',
  zinfandel: 'Core',
  gamay: 'Core',
  gewurztraminer: 'Core',
  albarino: 'Core',
  // Core: every region course
  'napa-valley': 'Core',
  'sonoma-county': 'Core',
  'paso-robles': 'Core',
  burgundy: 'Core',
  bordeaux: 'Core',
  'loire-valley': 'Core',
  'willamette-valley': 'Core',
  tuscany: 'Core',
  champagne: 'Core',
  rioja: 'Core',
  'rhone-valley': 'Core',
  piedmont: 'Core',
  mosel: 'Core',
  veneto: 'Core',
  'douro-valley': 'Core',
  'barossa-valley': 'Core',
  marlborough: 'Core',
  'ribera-del-duero': 'Core',
  mendoza: 'Core',
  tokaj: 'Core',
  'gruner-veltliner': 'Core',
  stellenbosch: 'Core',
  // Core: styles, cellar, service, sales, pairing
  'fortified-wine': 'Core',
  'wine-faults': 'Core',
  'art-of-blending': 'Core',
  decanting: 'Core',
  glassware: 'Core',
  'bottle-presentation': 'Core',
  'bottle-formats': 'Core',
  'pairing-at-the-steakhouse': 'Core',
  'handling-objections': 'Core',
  'the-second-bottle': 'Core',
  'sweet-wine': 'Core',
  'selling-wine-by-budget': 'Core',
  fermentation: 'Core',
  'organic-and-biodynamic': 'Core',
  'pairing-with-italian-food': 'Core',
  'pairing-with-french-food': 'Core',
  'pairing-with-japanese-food': 'Core',
  'pairing-with-mexican-food': 'Core',
  'pairing-with-chinese-food': 'Core',
  'pairing-with-indian-food': 'Core',
  'pairing-with-seafood': 'Core',
  'pairing-with-spicy-cuisines': 'Core',
  'cheese-and-charcuterie': 'Core',
  'pairing-with-dessert': 'Core',
  // Advanced
  'blind-tasting-method': 'Advanced',
  'difficult-bottles': 'Advanced',
  'detecting-a-flawed-bottle': 'Advanced',
};

// ---- Learning paths --------------------------------------------------
// Ordered sequences of courses. A path is guidance, never a gate:
// every course stays open to everyone, in or out of a path. Ids for
// courses still to land are included now; resolution drops them
// until the course exists, and a path renders only once enough of
// its courses are live (see service.js).
export const learningPaths = [
  {
    id: 'foundation',
    title: 'The Foundation Path',
    promise: 'Start at zero and finish able to taste, talk about, and pair wine with confidence.',
    courseIds: [
      'structure-of-wine',
      'the-grapevine',
      'from-vine-to-bottle',
      'oak-aging-and-the-cellar',
      'chardonnay',
      'sparkling-wines',
      'pairing-principles',
    ],
  },
  {
    id: 'white-grapes',
    title: 'The White Grapes Path',
    promise: "The great white grapes, one by one, from Chardonnay's range to Chenin's age-worthy edge.",
    courseIds: [
      'chardonnay',
      'sauvignon-blanc',
      'riesling',
      'pinot-grigio',
      'chenin-blanc',
      'gewurztraminer',
      'albarino', 'gruner-veltliner',
    ],
  },
  {
    id: 'red-grapes',
    title: 'The Red Grapes Path',
    promise: "The red grapes that fill the world's lists, in the order a working palate meets them.",
    courseIds: [
      'pinot-noir',
      'gamay',
      'merlot',
      'cabernet-franc',
      'cabernet-sauvignon',
      'syrah',
      'grenache',
      'tempranillo',
      'nebbiolo',
      'sangiovese',
      'malbec',
      'zinfandel',
    ],
  },
  {
    id: 'old-world',
    title: 'The Old World Path',
    promise: "Europe's classic regions in sequence, the places every wine list is built on.",
    courseIds: [
      'bordeaux',
      'burgundy',
      'loire-valley',
      'champagne',
      'rioja',
      'ribera-del-duero',
      'rhone-valley',
      'piedmont',
      'tuscany',
      'veneto',
      'mosel',
      'douro-valley',
      'tokaj',
    ],
  },
  {
    id: 'new-world',
    title: 'The New World Path',
    promise: 'The valleys and coasts that challenged Europe, from Napa to Marlborough.',
    courseIds: [
      'napa-valley',
      'sonoma-county',
      'paso-robles',
      'willamette-valley',
      'marlborough',
      'barossa-valley',
      'mendoza',
      'stellenbosch',
    ],
  },
  {
    id: 'professional',
    title: 'The Professional Path',
    promise: 'The floor skills in shift order, from the first greeting to the second bottle.',
    courseIds: [
      'tableside-service',
      'bottle-presentation',
      'glassware',
      'decanting',
      'bottle-formats',
      'difficult-bottles',
      'selling-on-the-floor',
      'handling-objections',
      'the-second-bottle',
      'pairing-at-the-steakhouse',
    ],
  },
  {
    id: 'pairing',
    title: 'The Pairing Path',
    promise: 'From the principles of a good match to the cuisines your guests actually order.',
    courseIds: [
      'pairing-principles',
      'pairing-at-the-steakhouse',
      'pairing-with-italian-food',
      'pairing-with-french-food',
      'pairing-with-japanese-food',
      'pairing-with-mexican-food',
      'pairing-with-chinese-food',
      'pairing-with-indian-food',
      'pairing-with-seafood',
      'pairing-with-spicy-cuisines',
      'cheese-and-charcuterie',
      'pairing-with-dessert',
    ],
  },
];

// ---- Curated collections ---------------------------------------------
// Editorial shelves that cut across categories. launch: true marks
// the set the Home featured rotation draws from. minCourses is the
// smallest shelf worth showing; Sweet, Fortified, and Faulted is
// honest at two until Sweet Wine lands.
export const merchCollections = [
  {
    id: 'steakhouse-shelf',
    title: 'The Steakhouse Shelf',
    blurb: 'The pours and skills a steakhouse table runs on.',
    launch: true,
    courseIds: [
      'pairing-at-the-steakhouse',
      'cabernet-sauvignon',
      'napa-valley',
      'malbec',
      'barossa-valley',
      'decanting',
      'the-second-bottle',
    ],
  },
  {
    id: 'italy-region-by-region',
    title: 'Italy, Region by Region',
    blurb: 'Place and grape interleaved, the way an Italian list actually reads.',
    launch: true,
    courseIds: [
      'tuscany',
      'piedmont',
      'veneto',
      'sangiovese',
      'nebbiolo',
      'pinot-grigio',
    ],
  },
  {
    id: 'bordeaux-complete',
    title: 'Bordeaux, Complete',
    blurb: 'The region plus the grapes that carry it, all in one shelf.',
    launch: true,
    courseIds: [
      'bordeaux',
      'cabernet-sauvignon',
      'merlot',
      'cabernet-franc',
      'sauvignon-blanc',
    ],
  },
  {
    id: 'rhone-grape-and-place',
    title: 'The Rhône, Grape and Place',
    blurb: 'One river, two grapes, and the blends they built.',
    launch: true,
    courseIds: ['rhone-valley', 'syrah', 'grenache'],
  },
  {
    id: 'beyond-red-and-white',
    title: 'Beyond Red and White',
    blurb: 'Skin contact, low intervention, pink, and fortified. The corners of the wine world.',
    launch: true,
    courseIds: ['orange-wine', 'natural-wine', 'rose-wines', 'fortified-wine'],
  },
  {
    id: 'bottle-service-kit',
    title: 'The Bottle Service Kit',
    blurb: 'Everything that happens between the cellar and the first sip.',
    launch: true,
    courseIds: [
      'decanting',
      'glassware',
      'bottle-presentation',
      'bottle-formats',
      'difficult-bottles',
    ],
  },
  {
    id: 'sweet-fortified-faulted',
    title: 'Sweet, Fortified, and Faulted',
    blurb: 'Wines at the edges: high alcohol, deep sweetness, and the faults to watch for.',
    launch: true,
    minCourses: 2,
    courseIds: ['fortified-wine', 'wine-faults', 'sweet-wine'],
  },
  {
    id: 'pairing-by-cuisine',
    title: 'Pairing by Cuisine',
    blurb: 'Match wine to the cooking your guests love most.',
    courseIds: [
      'pairing-with-italian-food',
      'pairing-with-french-food',
      'pairing-with-japanese-food',
      'pairing-with-mexican-food',
      'pairing-with-chinese-food',
      'pairing-with-indian-food',
    ],
  },
  {
    id: 'pairing-by-plate',
    title: 'Pairing by Plate',
    blurb: 'Seafood, heat, cheese, and dessert: the plates that test a pairing.',
    courseIds: [
      'pairing-with-seafood',
      'pairing-with-spicy-cuisines',
      'pairing-with-dessert',
      'cheese-and-charcuterie',
    ],
  },
];

// ---- Learn next ------------------------------------------------------
// Hand-authored next steps for every live course: two or three
// courses that genuinely follow, each with the honest reason. Grape
// to home region, region to its grapes, skill to the skill it sets
// up. Editorial logic, labeled as recommendations in the UI, never
// dressed up as an algorithm.
export const learnNext = {
  'structure-of-wine': [
    { id: 'blind-tasting-method', reason: 'Put the vocabulary to work and learn to name a wine blind.' },
    { id: 'the-grapevine', reason: 'See where acid, tannin, and body begin, out in the vineyard.' },
    { id: 'pairing-principles', reason: 'Turn what you taste into matches that work at the table.' },
  ],
  'cabernet-sauvignon': [
    { id: 'napa-valley', reason: "The valley that made this grape famous." },
    { id: 'bordeaux', reason: 'The French original, where Cabernet shares the blend.' },
    { id: 'merlot', reason: 'Its partner grape, softer and earlier ripening.' },
  ],
  'napa-valley': [
    { id: 'sonoma-county', reason: 'The cooler neighbor across the mountains, a study in contrast.' },
    { id: 'cabernet-sauvignon', reason: "The grape behind the valley's most famous bottles." },
    { id: 'paso-robles', reason: "California's other Cabernet country, wilder and warmer." },
  ],
  'sonoma-county': [
    { id: 'napa-valley', reason: 'Cross the Mayacamas and compare the two valleys glass by glass.' },
    { id: 'willamette-valley', reason: 'Follow cool-climate Pinot up the coast to Oregon.' },
    { id: 'pinot-noir', reason: "The grape that put Sonoma's coast on the map." },
  ],
  'the-grapevine': [
    { id: 'from-vine-to-bottle', reason: 'The fruit reaches the winery door. Here is what happens next.' },
    { id: 'oak-aging-and-the-cellar', reason: 'After fermentation, the cellar shapes what the vine started.' },
    { id: 'structure-of-wine', reason: 'Learn to taste what the vineyard built.' },
  ],
  'from-vine-to-bottle': [
    { id: 'oak-aging-and-the-cellar', reason: 'Barrels, lees, and time: the cellar choices up close.' },
    { id: 'art-of-blending', reason: 'How separate wines become one better wine.' },
    { id: 'wine-faults', reason: 'What can go wrong after all that care, and how to spot it.' },
  ],
  'sparkling-wines': [
    { id: 'champagne', reason: 'The benchmark every sparkling wine is measured against.' },
    { id: 'riesling', reason: 'Another high-acid white that rewards patience.' },
    { id: 'pairing-principles', reason: 'Bubbles are a pairing tool. Learn to aim them.' },
  ],
  'pairing-principles': [
    { id: 'pairing-at-the-steakhouse', reason: 'Put the principles to work where the steaks are.' },
    { id: 'structure-of-wine', reason: 'Sharpen the acid and tannin instincts every match runs on.' },
    { id: 'white-wine', reason: 'The white styles that carry half the pairing playbook.' },
  ],
  'tableside-service': [
    { id: 'bottle-presentation', reason: 'The bottle reaches the table. Present it like a pro.' },
    { id: 'glassware', reason: 'The glass you pour into changes what the guest tastes.' },
    { id: 'selling-on-the-floor', reason: 'Service opens the door. Selling walks through it.' },
  ],
  'selling-on-the-floor': [
    { id: 'handling-objections', reason: 'When the guest hesitates, here is how to answer.' },
    { id: 'the-second-bottle', reason: 'The sale after the sale, timed and tasteful.' },
    { id: 'pairing-at-the-steakhouse', reason: 'Recommendations land harder with a pairing behind them.' },
  ],
  chardonnay: [
    { id: 'burgundy', reason: "The grape's birthplace, from Chablis to the Côte d'Or." },
    { id: 'white-wine', reason: 'Where Chardonnay sits in the wider white wine world.' },
    { id: 'oak-aging-and-the-cellar', reason: "No grape shows the cellar's hand more clearly." },
  ],
  'paso-robles': [
    { id: 'napa-valley', reason: "California's famous valley, the natural comparison." },
    { id: 'zinfandel', reason: 'The grape Paso growers champion above all others.' },
    { id: 'rhone-valley', reason: "Paso's Rhône movement starts here, in France." },
  ],
  'oak-aging-and-the-cellar': [
    { id: 'from-vine-to-bottle', reason: 'Back up one step, to the winemaking the cellar builds on.' },
    { id: 'chardonnay', reason: "Watch oak and lees shape the world's most cellared white." },
    { id: 'art-of-blending', reason: "The other half of the winemaker's craft." },
  ],
  'rose-wines': [
    { id: 'grenache', reason: 'The grape behind the great rosés of Provence and Spain.' },
    { id: 'white-wine', reason: "Rosé's pale cousins, the white styles in full." },
    { id: 'sparkling-wines', reason: 'Pink bubbles included, the sparkling world in full.' },
  ],
  'pairing-at-the-steakhouse': [
    { id: 'pairing-principles', reason: 'The rules underneath every steakhouse match.' },
    { id: 'cabernet-sauvignon', reason: 'The steakhouse pour, understood grape first.' },
    { id: 'the-second-bottle', reason: 'A great pairing makes the second bottle an easy yes.' },
  ],
  decanting: [
    { id: 'bottle-formats', reason: 'Bigger bottles age slower and pour differently.' },
    { id: 'glassware', reason: "The decanter's partner, the right glass for the pour." },
    { id: 'bordeaux', reason: 'The aged reds that ask for a decanter most often.' },
  ],
  glassware: [
    { id: 'decanting', reason: "Shape the pour before the glass: the decanter's turn." },
    { id: 'bottle-presentation', reason: 'Glassware set, now present the bottle itself.' },
    { id: 'structure-of-wine', reason: 'Taste how much the glass changes the wine.' },
  ],
  'bottle-presentation': [
    { id: 'tableside-service', reason: 'Presentation is one beat inside the full tableside ritual.' },
    { id: 'bottle-formats', reason: 'When the bottle is a magnum, the presentation changes.' },
    { id: 'difficult-bottles', reason: 'Old corks and fragile bottles, handled without panic.' },
  ],
  'handling-objections': [
    { id: 'the-second-bottle', reason: 'Confidence with objections makes the next pour easier.' },
    { id: 'selling-on-the-floor', reason: 'The full selling conversation, start to finish.' },
    { id: 'pairing-at-the-steakhouse', reason: 'A well-aimed pairing answers most price objections.' },
  ],
  'the-second-bottle': [
    { id: 'selling-on-the-floor', reason: 'The first bottle sale, done properly, sets this one up.' },
    { id: 'handling-objections', reason: 'For when the table hesitates at the second pour.' },
    { id: 'decanting', reason: 'A decanter on the table keeps the second bottle flowing.' },
  ],
  'blind-tasting-method': [
    { id: 'structure-of-wine', reason: 'The grid starts with structure: acid, tannin, body.' },
    { id: 'burgundy', reason: 'Two grapes and many villages, the classic blind tasting puzzle.' },
    { id: 'riesling', reason: 'High acid and unmistakable aromatics, a blind tasting landmark.' },
  ],
  'sauvignon-blanc': [
    { id: 'loire-valley', reason: "Sancerre and Pouilly-Fumé, the grape's French home." },
    { id: 'marlborough', reason: 'The New Zealand style that changed what the world expects.' },
    { id: 'bordeaux', reason: "Bordeaux's white grape, in blends and on its own." },
  ],
  riesling: [
    { id: 'mosel', reason: 'The slate slopes where Riesling reaches its peak.' },
    { id: 'chenin-blanc', reason: 'Another white built on acidity, and built to age.' },
    { id: 'blind-tasting-method', reason: 'Learn to call Riesling blind, every time.' },
  ],
  'pinot-noir': [
    { id: 'burgundy', reason: "The grape's holy ground, village by village." },
    { id: 'willamette-valley', reason: "Oregon's take, Burgundy's closest New World echo." },
    { id: 'gamay', reason: "Burgundy's other red grape, lighter and earlier." },
  ],
  merlot: [
    { id: 'bordeaux', reason: "The Right Bank runs on Merlot: Pomerol and Saint-Émilion." },
    { id: 'cabernet-franc', reason: "Merlot's parent grape, and its blending partner." },
    { id: 'cabernet-sauvignon', reason: 'The other half of the Bordeaux blend.' },
  ],
  burgundy: [
    { id: 'pinot-noir', reason: "One of the region's two grapes, in depth." },
    { id: 'chardonnay', reason: 'The other grape, from Chablis to Mâcon.' },
    { id: 'loire-valley', reason: 'Stay in France and head west to the Loire.' },
  ],
  bordeaux: [
    { id: 'merlot', reason: "The Right Bank's grape, softness and plums." },
    { id: 'cabernet-franc', reason: 'The blending grape with a voice of its own.' },
    { id: 'napa-valley', reason: 'The student valley that challenged the master in 1976.' },
  ],
  'loire-valley': [
    { id: 'chenin-blanc', reason: "The Loire's great white grape, dry to sweet." },
    { id: 'sauvignon-blanc', reason: "Sancerre's grape, up close." },
    { id: 'burgundy', reason: "France's other great two-grape region." },
  ],
  'red-wine': [
    { id: 'structure-of-wine', reason: 'The framework for tasting every red you will meet.' },
    { id: 'cabernet-sauvignon', reason: 'Start the grape journeys with the king of reds.' },
    { id: 'oak-aging-and-the-cellar', reason: 'Why reds spend time in wood.' },
  ],
  'white-wine': [
    { id: 'chardonnay', reason: "The world's most famous white grape, in depth." },
    { id: 'structure-of-wine', reason: 'Acid is the story of white wine. Learn to read it.' },
    { id: 'riesling', reason: 'The aromatic end of the white spectrum.' },
  ],
  'fortified-wine': [
    { id: 'douro-valley', reason: "Port's home valley, terraces and schist." },
    { id: 'wine-faults', reason: 'Fortified wines resist faults. Learn what they resist.' },
    { id: 'blind-tasting-method', reason: 'High alcohol and sweetness leave tells in the glass.' },
  ],
  syrah: [
    { id: 'rhone-valley', reason: "The northern Rhône is Syrah's home turf." },
    { id: 'barossa-valley', reason: 'Shiraz, the same grape under its Australian name.' },
    { id: 'grenache', reason: "Syrah's partner across the southern Rhône blends." },
  ],
  'willamette-valley': [
    { id: 'pinot-noir', reason: 'The grape the whole valley is built around.' },
    { id: 'sonoma-county', reason: 'The other West Coast Pinot country, warmer and broader.' },
    { id: 'burgundy', reason: 'The original every New World Pinot chases.' },
  ],
  sangiovese: [
    { id: 'tuscany', reason: "Chianti Classico and Montalcino, the grape's home." },
    { id: 'nebbiolo', reason: "Italy's other noble red, up in Piedmont." },
    { id: 'piedmont', reason: "Sangiovese's rival region: Barolo and Barbaresco." },
  ],
  tuscany: [
    { id: 'sangiovese', reason: 'The grape behind Chianti and Brunello.' },
    { id: 'piedmont', reason: "Italy's other great red region, in the northwest." },
    { id: 'veneto', reason: 'East to Amarone country and the Valpolicella hills.' },
  ],
  'difficult-bottles': [
    { id: 'wine-faults', reason: 'When the wine itself is the problem, not the bottle.' },
    { id: 'decanting', reason: 'Old bottles and sediment call for the gentle pour.' },
    { id: 'bottle-formats', reason: 'Fragile corks grow more likely as formats grow.' },
  ],
  'bottle-formats': [
    { id: 'bottle-presentation', reason: 'A magnum changes how the bottle is shown and poured.' },
    { id: 'decanting', reason: 'Large formats and old bottles both call for care.' },
    { id: 'champagne', reason: "Magnums are Champagne's favorite format. Here is why." },
  ],
  nebbiolo: [
    { id: 'piedmont', reason: 'Barolo and Barbaresco, where Nebbiolo rules.' },
    { id: 'sangiovese', reason: "Italy's other noble red grape, in Tuscany." },
    { id: 'tempranillo', reason: 'Another noble red that rewards long aging.' },
  ],
  champagne: [
    { id: 'sparkling-wines', reason: 'Every other way the world makes bubbles.' },
    { id: 'burgundy', reason: 'Chardonnay and Pinot Noir, still this time.' },
    { id: 'chardonnay', reason: 'The grape at the heart of blanc de blancs.' },
  ],
  tempranillo: [
    { id: 'rioja', reason: "The grape's great region, oak and patience." },
    { id: 'grenache', reason: "Rioja's blending partner and Spain's workhorse." },
    { id: 'douro-valley', reason: "Across the border, Portugal's old-vine reds." },
  ],
  rioja: [
    { id: 'tempranillo', reason: "The grape behind every Rioja, in depth." },
    { id: 'grenache', reason: "Garnacha, Rioja's partner grape, stars on its own." },
    { id: 'rhone-valley', reason: 'Old World blending traditions, the French chapter.' },
  ],
  'art-of-blending': [
    { id: 'from-vine-to-bottle', reason: 'The cellar work that happens before blending.' },
    { id: 'bordeaux', reason: "The world's most famous blended wines." },
    { id: 'rhone-valley', reason: 'Châteauneuf-du-Pape blends up to thirteen varieties.' },
  ],
  'orange-wine': [
    { id: 'natural-wine', reason: "Orange wine's close cousin, low intervention in full." },
    { id: 'white-wine', reason: 'The white wine spectrum, with skin contact at one end.' },
    { id: 'rose-wines', reason: 'Between white and red sits rosé, skin contact measured in hours.' },
  ],
  'rhone-valley': [
    { id: 'syrah', reason: "The north's great grape, in depth." },
    { id: 'grenache', reason: "The south's leading grape, warmth and spice." },
    { id: 'paso-robles', reason: "California's Rhône rangers took these grapes west." },
  ],
  grenache: [
    { id: 'rhone-valley', reason: 'The southern Rhône is Grenache country.' },
    { id: 'tempranillo', reason: "Garnacha in Spain, Rioja's blending partner." },
    { id: 'rose-wines', reason: "The grape behind the world's benchmark rosés." },
  ],
  'wine-faults': [
    { id: 'difficult-bottles', reason: 'When the bottle fights back: corks, wax, and age.' },
    { id: 'natural-wine', reason: 'Low intervention raises the fault questions. Hear both sides.' },
    { id: 'fortified-wine', reason: 'Wines built to resist the faults you just learned.' },
  ],
  'natural-wine': [
    { id: 'organic-and-biodynamic', reason: 'The farming half of the story: how the fruit was raised before the cellar left it alone.' },
    { id: 'orange-wine', reason: "Skin-contact whites, natural wine's closest relative." },
    { id: 'wine-faults', reason: 'Know the line between funky and faulty.' },
  ],
  'chenin-blanc': [
    { id: 'loire-valley', reason: "Vouvray and Savennières, Chenin's home river." },
    { id: 'riesling', reason: 'Another age-worthy white built on acid.' },
    { id: 'sauvignon-blanc', reason: "The Loire's other famous white grape." },
  ],
  'pinot-grigio': [
    { id: 'veneto', reason: "Pinot Grigio's Italian heartland." },
    { id: 'riesling', reason: 'A step up in aromatics, from the same Alpine foothills.' },
    { id: 'white-wine', reason: "The wider white world beyond Italy's favorite pour." },
  ],
  piedmont: [
    { id: 'nebbiolo', reason: 'The grape of Barolo, in depth.' },
    { id: 'tuscany', reason: "Italy's other great red wine region." },
    { id: 'sangiovese', reason: "Piedmont's noble red meets Tuscany's." },
  ],
  mosel: [
    { id: 'riesling', reason: 'The grape the whole valley exists for.' },
    { id: 'loire-valley', reason: 'Another great river valley of white wine.' },
    { id: 'chenin-blanc', reason: 'High-acid whites from another cool river valley.' },
  ],
  'cabernet-franc': [
    { id: 'loire-valley', reason: "Chinon and Bourgueil, Franc's Loire home." },
    { id: 'bordeaux', reason: 'Its blending home, beside Merlot on the Right Bank.' },
    { id: 'merlot', reason: "Franc's offspring, the softer partner." },
  ],
  malbec: [
    { id: 'bordeaux', reason: "Malbec's French birthplace, where it was Côt." },
    { id: 'barossa-valley', reason: 'Old-vine reds under a hard sun, the Australian version.' },
    { id: 'zinfandel', reason: 'Another sun-loving red with an immigrant story.' },
  ],
  veneto: [
    { id: 'pinot-grigio', reason: 'The white grape Veneto pours everywhere.' },
    { id: 'tuscany', reason: "West to Italy's other famous hills." },
    { id: 'piedmont', reason: 'Across northern Italy to Barolo country.' },
  ],
  'douro-valley': [
    { id: 'fortified-wine', reason: 'Port in full, the fortified course.' },
    { id: 'tempranillo', reason: 'The same grape family across the Spanish border.' },
    { id: 'rioja', reason: "Spain's great red region, the natural next valley." },
  ],
  'barossa-valley': [
    { id: 'syrah', reason: 'Shiraz is Syrah, the grape in depth.' },
    { id: 'napa-valley', reason: 'Another warm New World valley built on bold reds.' },
    { id: 'malbec', reason: "Mendoza's story mirrors Barossa's: one grape, one place." },
  ],
  zinfandel: [
    { id: 'paso-robles', reason: "Zinfandel's modern heartland." },
    { id: 'malbec', reason: 'Another immigrant grape that found its home abroad.' },
    { id: 'barossa-valley', reason: 'Sun, old vines, and big reds, the Australian parallel.' },
  ],
  marlborough: [
    { id: 'sauvignon-blanc', reason: 'The grape that made Marlborough famous.' },
    { id: 'loire-valley', reason: 'The Old World home of Sauvignon Blanc.' },
    { id: 'riesling', reason: "Marlborough's aromatics point toward the great aromatic whites." },
  ],
  gamay: [
    { id: 'pinot-noir', reason: "Burgundy's chosen grape, the one Gamay made room for." },
    { id: 'burgundy', reason: "Beaujolais sits at Burgundy's southern door." },
    { id: 'loire-valley', reason: 'Gamay grows there too, beside the Loire reds.' },
  ],
  'ribera-del-duero': [
    { id: 'rioja', reason: 'The other great Tempranillo region, softer and oak-led.' },
    { id: 'tempranillo', reason: 'The grape behind Ribera, in depth.' },
    { id: 'douro-valley', reason: 'Another Iberian valley where one river shapes the wine.' },
  ],
  albarino: [
    { id: 'chenin-blanc', reason: 'Another white grape with a second life on lees and with age.' },
    { id: 'riesling', reason: 'The other benchmark for acidity and aroma in a white wine.' },
    { id: 'pinot-grigio', reason: 'Another white ordered by name; see how different the glasses are.' },
  ],
  mendoza: [
    { id: 'malbec', reason: 'The grape Mendoza is famous for, told from the vine up.' },
    { id: 'barossa-valley', reason: 'Another New World valley that ripens reds under a big sky.' },
    { id: 'cabernet-sauvignon', reason: 'The other red on the Mendoza labels guests ask about.' },
  ],
  gewurztraminer: [
    { id: 'riesling', reason: 'The other great aromatic white, leaner and sharper.' },
    { id: 'pinot-grigio', reason: 'The quiet counterpoint, a neutral white that teaches by contrast.' },
    { id: 'chenin-blanc', reason: 'Another white that runs from bone dry to sweet, and says so on the label.' },
  ],
  tokaj: [
    { id: 'fortified-wine', reason: 'The other great tradition of wines built to last.' },
    { id: 'mosel', reason: 'Another river valley where a noble grape walks the sweet-dry line on acid.' },
    { id: 'chenin-blanc', reason: 'The other great white that runs from bone dry to lusciously sweet.' },
  ],
  'gruner-veltliner': [
    { id: 'riesling', reason: 'The neighbor grape on the same terraces, leaner and more electric.' },
    { id: 'gewurztraminer', reason: 'The other aromatic white guests order by name, all perfume to Grüner pepper.' },
    { id: 'albarino', reason: 'Another saline, food first white from a green corner of its country.' },
  ],
  'stellenbosch': [
    { id: "cabernet-sauvignon", reason: "The grape behind the blends, in its own course." },
    { id: "bordeaux", reason: "The French original Stellenbosch measures itself against." },
    { id: "chenin-blanc", reason: "The white grape named in these vineyards, taught in full." },
  ],
  'sweet-wine': [
    { id: "fortified-wine", reason: "The other sweet shelf, where the sweetness comes from spirit." },
    { id: "riesling", reason: "The grape behind the late harvest classics." },
    { id: "chenin-blanc", reason: "The Loire grape that noble rot loves." },
  ],
  'pairing-with-italian-food': [
    { id: 'pairing-with-french-food', reason: 'The other great European table, where the sauce makes the call.' },
    { id: 'sangiovese', reason: 'The grape behind half the matches in this course, in full.' },
    { id: 'pairing-at-the-steakhouse', reason: 'The same instincts, aimed at the steakhouse menu.' },
  ],
  'pairing-with-french-food': [
    { id: 'pairing-with-italian-food', reason: 'Across the Alps, tomato and olive oil take over from butter and cream.' },
    { id: 'burgundy', reason: 'The region behind the cooked-in-wine classics, vineyard by vineyard.' },
    { id: 'bordeaux', reason: 'The home of the roast-meat table this course keeps returning to.' },
  ],
  'pairing-with-japanese-food': [
    { id: 'riesling', reason: 'The pour this course reaches for most, in full.' },
    { id: 'sparkling-wines', reason: 'Bubbles are the other great answer to salt and delicacy.' },
    { id: 'pairing-with-chinese-food', reason: 'Another umami-first table, with heat in the mix.' },
  ],
  'pairing-with-mexican-food': [
    { id: "pairing-with-indian-food", reason: "Another table where heat is one note among many, answered with acid and a little sweetness." },
    { id: "albarino", reason: "The pour the ceviche lesson reaches for, in full." },
    { id: "pairing-principles", reason: "The levers under every match in this course, taught in full." },
  ],
  'pairing-with-chinese-food': [
    { id: "pairing-with-japanese-food", reason: "The neighboring table: delicacy, salt, and the same love of Riesling." },
    { id: "riesling", reason: "The pour this course reaches for most, in full." },
    { id: "gewurztraminer", reason: "The aromatic answer to Sichuan spice, grape by grape." },
  ],
  'pairing-with-indian-food': [
    { id: "pairing-with-mexican-food", reason: "Another heat table, where lime and acid do the work sweetness does here." },
    { id: "rose-wines", reason: "The pour that splits the difference across a mixed Indian table." },
    { id: "pairing-principles", reason: "The levers under every match in this course, taught in full." },
  ],
  'pairing-with-spicy-cuisines': [
    { id: 'pairing-with-seafood', reason: 'The other ingredient-led table: delicate where this one is loud.' },
    { id: 'pairing-with-mexican-food', reason: 'One cuisine and its hot table in full, after the cross-cuisine playbook.' },
    { id: 'riesling', reason: 'The pour this course reaches for first, in full.' },
  ],
  'pairing-with-seafood': [
    { id: 'pairing-with-spicy-cuisines', reason: 'From the quietest plates to the loudest: heat gets its own playbook.' },
    { id: 'pairing-with-japanese-food', reason: 'The table that owns sushi and sashimi, paired fish by fish.' },
    { id: 'sparkling-wines', reason: 'Bubbles are the other great answer to salt and delicacy at the raw bar.' },
  ],
  'cheese-and-charcuterie': [
    { id: 'pairing-with-dessert', reason: 'The other end of the meal: the sweet course, taught plate first.' },
    { id: 'sweet-wine', reason: 'The pours the blue lesson reaches for, taught wine by wine.' },
    { id: 'sparkling-wines', reason: 'Bubbles cut every rind on the board; here is the full sparkling map.' },
  ],
  'pairing-with-dessert': [
    { id: 'sweet-wine', reason: 'The wines this course pours, taught method by method.' },
    { id: 'cheese-and-charcuterie', reason: 'Cheese as dessert lives here, on the board.' },
    { id: 'pairing-principles', reason: 'The levers under every rule in this course, in one place.' },
  ],
  'selling-wine-by-budget': [
    { id: 'selling-on-the-floor', reason: 'The full recommendation conversation this money thread runs inside.' },
    { id: 'handling-objections', reason: 'When the answer is no: the respectful recovery.' },
    { id: 'the-second-bottle', reason: 'The natural next sale once the first bottle lands well.' },
  ],
  'organic-and-biodynamic': [
    { id: 'natural-wine', reason: 'The cellar half of the low intervention story: this course raised the fruit, that one leaves it alone.' },
    { id: 'from-vine-to-bottle', reason: 'The conventional journey from vine to bottle, step by step, for contrast.' },
    { id: 'wine-faults', reason: 'Where farming and cellar problems surface in the glass, and how to call them.' },
  ],
};

// ---- Free courses row (Elias, 2026-12-31) ---------------------------
// The free set lives together in one row on Home and Courses. One slot
// is a grape variety course that rotates monthly; in the free row only,
// that course's card title reads "Grape Of The Month" instead of the
// grape's name (the poster still names the grape). To rotate: change
// courseId here and flip the two courses' tiers in catalog.js and in
// Supabase courses.tier in the same deploy.
export const grapeOfMonth = {
  courseId: 'cabernet-sauvignon',
  title: 'Grape Of The Month',
};
// The rest of the free row, in display order after the grape slot.
export const freeRowOrder = [
  'white-wine',
  'red-wine',
  'sparkling-wines',
  'burgundy',
];

// ---- Add dates -------------------------------------------------------
// Real deploy dates, so the Just added row is a dated fact and not a
// ranking. Only batches with a recorded date are listed; the row
// shows whichever listed date is newest among live courses.
export const addedOn = {
  '2026-12-24': [
    'wine-faults',
    'natural-wine',
    'rhone-valley',
    'grenache',
    'piedmont',
    'chenin-blanc',
    'mosel',
    'pinot-grigio',
    'veneto',
    'cabernet-franc',
    'douro-valley',
    'malbec',
  ],
  '2026-12-25': ['marlborough', 'gamay', 'barossa-valley', 'zinfandel'],
  '2026-12-26': ['ribera-del-duero', 'albarino', 'mendoza', 'gewurztraminer', 'tokaj', 'gruner-veltliner', 'stellenbosch', 'sweet-wine', 'pairing-with-italian-food', 'pairing-with-french-food', 'pairing-with-japanese-food', 'pairing-with-mexican-food', 'pairing-with-chinese-food', 'pairing-with-indian-food', 'pairing-with-spicy-cuisines', 'pairing-with-seafood', 'cheese-and-charcuterie', 'pairing-with-dessert', 'selling-wine-by-budget'],
  '2026-12-27': ['organic-and-biodynamic'],
};
