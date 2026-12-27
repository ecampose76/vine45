// Lesson tags, the metadata layer (Elias, 2026-12-15).
//
// Every lesson carries tags[]: identifiers that say what the lesson is
// ABOUT, independent of which course it lives in. Future homepage rows
// are tag queries, not hand-built lists: "Wines from Alsace" = every
// lesson tagged `alsace`, wherever it lives. Search matches tags too.
//
// Two layers, merged in catalog.js (series builder):
//   base tags     derived automatically, category slug + module slug
//                 (e.g. 'wine-styles', 'the-homes'). Never hand-write
//                 these; explicit tags carry the subject itself.
//   explicit tags the topic tags below, keyed by course id, then lesson
//                 title. Region, grape, method, skill, the words a
//                 future row or a search would use.
//
// Naming rules (see design/DESIGN-SYSTEM.md "Lesson tags"):
//   lowercase kebab-case, singular concepts, no course names, 3-7 tags
//   per lesson total. Reuse an existing tag before inventing a synonym.
// EVERY new lesson must get explicit tags here when its course is built.

export const lessonTags = {
  'cabernet-sauvignon': {
    'Understanding Cabernet Sauvignon': ['cabernet-sauvignon', 'tannin'],
    'Growing Cabernet Sauvignon': ['cabernet-sauvignon', 'viticulture', 'ripening'],
    'Cabernet Sauvignon in Napa Valley': ['cabernet-sauvignon', 'napa-valley', 'regions', 'california'],
    'Cabernet Sauvignon in Bordeaux': ['cabernet-sauvignon', 'bordeaux', 'regions', 'france', 'blending'],
    'Cabernet Sauvignon in Australia': ['cabernet-sauvignon', 'australia', 'regions', 'coonawarra'],
    'Cabernet Sauvignon in Chile': ['cabernet-sauvignon', 'chile', 'regions', 'maipo'],
    'Cabernet Sauvignon in Argentina': ['cabernet-sauvignon', 'argentina', 'regions', 'mendoza'],
    'Cabernet Sauvignon in Italy': ['cabernet-sauvignon', 'italy', 'regions', 'tuscany'],
    'Cabernet Sauvignon in Spain': ['cabernet-sauvignon', 'spain', 'regions', 'tempranillo'],
    'Cabernet Sauvignon in South Africa': ['cabernet-sauvignon', 'south-africa', 'regions', 'stellenbosch'],
    'Cabernet Sauvignon in Washington': ['cabernet-sauvignon', 'washington', 'regions', 'columbia-valley'],
    'Flavor Profile & Structure': ['cabernet-sauvignon', 'structure', 'tannin', 'tasting'],
    'Food Pairings': ['cabernet-sauvignon', 'food-pairing', 'steakhouse'],
    'Series check': ['quiz', 'cabernet-sauvignon'],
    'Selling Cabernet Sauvignon': ['selling', 'capstone', 'cabernet-sauvignon'],
  },
  'napa-valley': {
    'Understanding Napa Valley': ['napa-valley', 'regions', 'california', 'cabernet-sauvignon'],
    'Valley Floor vs Mountain Fruit': ['napa-valley', 'terroir', 'mountain-fruit', 'tannin'],
    'The 1976 Judgment of Paris': ['napa-valley', 'history', 'judgment-of-paris', 'california'],
    'Los Carneros': ['napa-valley', 'regions', 'los-carneros', 'pinot-noir', 'chardonnay'],
    'Stags Leap District': ['napa-valley', 'regions', 'stags-leap', 'tannin'],
    'Yountville': ['napa-valley', 'regions', 'yountville'],
    'Oakville': ['napa-valley', 'regions', 'oakville', 'cabernet-sauvignon'],
    'Rutherford': ['napa-valley', 'regions', 'rutherford', 'cabernet-sauvignon'],
    'St. Helena': ['napa-valley', 'regions', 'st-helena'],
    'Calistoga': ['napa-valley', 'regions', 'calistoga', 'volcanic-soil'],
    'Mount Veeder': ['napa-valley', 'regions', 'mount-veeder', 'mountain-fruit'],
    'Spring Mountain District': ['napa-valley', 'regions', 'spring-mountain', 'mountain-fruit'],
    'Howell Mountain': ['napa-valley', 'regions', 'howell-mountain', 'mountain-fruit'],
    'Taste & Structure': ['napa-valley', 'structure', 'tasting', 'cabernet-sauvignon'],
    'Series check': ['quiz', 'napa-valley'],
    'Selling Napa Valley': ['selling', 'capstone', 'napa-valley'],
  },
  'sonoma-county': {
    'Understanding Sonoma County': ['sonoma-county', 'regions', 'california', 'pinot-noir'],
    'Coast vs Inland': ['sonoma-county', 'terroir', 'fog', 'climate'],
    'Los Carneros': ['sonoma-county', 'regions', 'los-carneros', 'pinot-noir', 'chardonnay'],
    'Petaluma Gap': ['sonoma-county', 'regions', 'petaluma-gap', 'pinot-noir', 'wind'],
    'Sonoma Valley': ['sonoma-county', 'regions', 'sonoma-valley', 'cabernet-sauvignon'],
    'Sonoma Coast': ['sonoma-county', 'regions', 'sonoma-coast', 'pinot-noir', 'chardonnay'],
    'West Sonoma Coast': ['sonoma-county', 'regions', 'west-sonoma-coast', 'pinot-noir'],
    'Fort Ross-Seaview': ['sonoma-county', 'regions', 'fort-ross-seaview', 'pinot-noir'],
    'Russian River Valley': ['sonoma-county', 'regions', 'russian-river-valley', 'pinot-noir', 'chardonnay'],
    'Alexander Valley': ['sonoma-county', 'regions', 'alexander-valley', 'cabernet-sauvignon'],
    'Dry Creek Valley': ['sonoma-county', 'regions', 'dry-creek-valley', 'zinfandel'],
    'Taste & Structure': ['sonoma-county', 'structure', 'tasting', 'pinot-noir'],
    'Series check': ['quiz', 'sonoma-county'],
    'Selling Sonoma County': ['selling', 'capstone', 'sonoma-county'],
  },
  'the-grapevine': {
    'Understanding the Vine': ['viticulture', 'vine'],
    'Site Selection: Climate, Aspect & Altitude': ['viticulture', 'site-selection', 'climate', 'terroir'],
    'Soils': ['viticulture', 'soil', 'terroir'],
    'Water & Irrigation': ['viticulture', 'water', 'irrigation', 'climate'],
    'Vine Anatomy & Life Cycle': ['viticulture', 'vine', 'vineyard-year'],
    'Rootstocks, Phylloxera & Planting': ['viticulture', 'rootstocks', 'phylloxera', 'planting'],
    'Training & Pruning Systems': ['viticulture', 'pruning', 'training-systems'],
    'The Vineyard Year': ['viticulture', 'vineyard-year', 'seasons'],
    'Canopy Management': ['viticulture', 'canopy', 'ripening'],
    'Pests, Disease & Vine Health': ['viticulture', 'disease', 'vine-health'],
    'Yields & Quality': ['viticulture', 'yields', 'quality'],
    'Organic, Biodynamic & Regenerative': ['viticulture', 'organic', 'biodynamic', 'sustainability'],
    'Ripening: Sugar, Acid & Phenolics': ['viticulture', 'ripening', 'acid', 'tannin'],
    'Harvest Decisions & Picking': ['viticulture', 'harvest', 'ripening'],
    'Series check': ['quiz', 'viticulture'],
    'Selling the Vineyard': ['selling', 'capstone', 'terroir', 'viticulture'],
  },
  'from-vine-to-bottle': {
    'Understanding Winemaking': ['winemaking', 'cellar'],
    'Crushing, Pressing & the Must': ['winemaking', 'pressing', 'harvest'],
    'Fermentation, Simply': ['winemaking', 'fermentation', 'yeast'],
    'Making White Wine': ['winemaking', 'white-wine', 'fermentation'],
    'Making Red Wine': ['winemaking', 'red-wine', 'extraction', 'tannin'],
    'Making Rosé': ['winemaking', 'rose', 'saignee'],
    'Carbonic & Whole-Bunch Fermentation': ['winemaking', 'carbonic-maceration', 'whole-bunch', 'beaujolais'],
    'Malolactic & Lees Aging': ['winemaking', 'malolactic', 'lees', 'texture'],
    'Oak & Barrel Aging': ['winemaking', 'oak', 'barrels', 'aging'],
    'Blending: The Winemaker\'s Signature': ['winemaking', 'blending'],
    'Sweet & Fortified Wines': ['winemaking', 'sweet-wine', 'fortified-wine', 'botrytis'],
    'Fining, Filtering & Bottling': ['winemaking', 'fining', 'filtering', 'bottling'],
    'Closures & Bottle Aging': ['winemaking', 'closures', 'cork', 'aging'],
    'Reading the Making in the Glass': ['winemaking', 'tasting', 'structure', 'oak'],
    'Wine Faults': ['faults', 'service', 'cork-taint', 'oxidation'],
    'Series check': ['quiz', 'winemaking'],
    'Selling Winemaking at the Table': ['selling', 'capstone', 'winemaking'],
  },
  'sparkling-wines': {
    'Why Wine Sparkles': ['sparkling', 'bubbles', 'carbon-dioxide'],
    'The Traditional Method': ['sparkling', 'traditional-method', 'lees', 'champagne'],
    'The Tank Method': ['sparkling', 'tank-method', 'prosecco'],
    'Ancestral & the Rest': ['sparkling', 'ancestral-method', 'pet-nat', 'carbonation'],
    'Reading the Label': ['sparkling', 'labels', 'dosage', 'sweetness'],
    'Champagne': ['sparkling', 'champagne', 'regions', 'france', 'traditional-method'],
    'Crémant': ['sparkling', 'cremant', 'regions', 'france', 'traditional-method'],
    'Cava': ['sparkling', 'cava', 'regions', 'spain', 'traditional-method'],
    'Franciacorta': ['sparkling', 'franciacorta', 'regions', 'italy', 'traditional-method'],
    'Prosecco': ['sparkling', 'prosecco', 'regions', 'italy', 'tank-method'],
    'Asti & Moscato d\'Asti': ['sparkling', 'asti', 'moscato', 'regions', 'sweet-wine'],
    'Lambrusco': ['sparkling', 'lambrusco', 'regions', 'italy', 'red-wine'],
    'English Sparkling': ['sparkling', 'english-sparkling', 'regions', 'traditional-method'],
    'Sekt': ['sparkling', 'sekt', 'regions', 'germany', 'riesling'],
    'Cap Classique': ['sparkling', 'cap-classique', 'regions', 'south-africa', 'traditional-method'],
    'California Sparkling': ['sparkling', 'california', 'regions', 'traditional-method'],
    'Serving Sparkling Right': ['sparkling', 'service', 'food-pairing', 'glassware'],
    'Series check': ['quiz', 'sparkling'],
    'Selling Sparkling': ['selling', 'capstone', 'sparkling'],
  },
  'structure-of-wine': {
    'Understanding Structure': ['structure', 'tasting', 'foundation'],
    'Sweetness': ['structure', 'sweetness', 'residual-sugar', 'tasting'],
    'Acidity': ['structure', 'acidity', 'acid', 'tasting'],
    'Tannin': ['structure', 'tannin', 'tasting'],
    'Alcohol': ['structure', 'alcohol', 'body', 'tasting'],
    'Body': ['structure', 'body', 'texture', 'tasting'],
    'Aroma & Flavor': ['aroma', 'flavor', 'tasting', 'structure'],
    'Texture & Mouthfeel': ['texture', 'mouthfeel', 'structure', 'tasting'],
    'Balance & Harmony': ['balance', 'structure', 'tasting', 'quality'],
    'Finish & Length': ['finish', 'length', 'structure', 'tasting'],
    'Intensity & Concentration': ['intensity', 'concentration', 'structure', 'tasting'],
    'Reading Structure in the Glass': ['tasting', 'structure', 'systematic-tasting', 'foundation'],
    'Series check': ['quiz', 'structure'],
    'Selling Structure': ['selling', 'capstone', 'structure', 'tasting'],
  },
  'pairing-principles': {
    'Why Pairing Works': ['food-pairing', 'structure', 'foundation'],
    'Reading a Dish': ['food-pairing', 'foundation', 'tasting'],
    'Weight & Intensity': ['food-pairing', 'body', 'intensity'],
    'Acid': ['food-pairing', 'acid', 'acidity', 'fat'],
    'Fat': ['food-pairing', 'fat', 'tannin'],
    'Salt': ['food-pairing', 'salt'],
    'Sweetness': ['food-pairing', 'sweetness', 'dessert'],
    'Heat & Spice': ['food-pairing', 'spice', 'heat', 'alcohol'],
    'Umami': ['food-pairing', 'umami'],
    'Tannin & Protein': ['food-pairing', 'tannin', 'protein', 'steakhouse'],
    'Alcohol & Body': ['food-pairing', 'alcohol', 'body'],
    'Congruent vs Contrasting': ['food-pairing', 'congruent', 'contrasting'],
    'The Classic Traps': ['food-pairing', 'traps', 'asparagus', 'artichoke'],
    'The Cheese Board': ['food-pairing', 'cheese'],
    'Dessert & Sweet Wine': ['food-pairing', 'dessert', 'sweetness', 'sweet-wine'],
    'Series check': ['quiz', 'food-pairing'],
    'Selling the Pairing': ['selling', 'capstone', 'food-pairing'],
  },
  'tableside-service': {
    'Understanding Wine Service': ['service', 'foundation', 'hospitality'],
    'Mise en Place & Station': ['service', 'mise-en-place', 'station'],
    'Presenting the Bottle': ['service', 'presentation', 'ritual'],
    'Opening Still Wine': ['service', 'opening', 'corkscrew'],
    'Opening Sparkling': ['service', 'opening', 'sparkling-wine', 'safety'],
    'The Taste & Approval Ritual': ['service', 'tasting', 'approval', 'ritual'],
    'Pouring & Portion Control': ['service', 'pouring', 'portion-control'],
    'Serving Temperatures': ['service', 'temperature'],
    'Glassware: Selection, Handling & Polishing': ['service', 'glassware'],
    'Decanting: Young, Old & Sediment': ['service', 'decanting', 'sediment'],
    'By-the-Glass Service & Preservation': ['service', 'by-the-glass', 'preservation'],
    'Handling Faults at the Table': ['service', 'faults', 'corked', 'recovery'],
    'Difficult Moments': ['service', 'recovery', 'hospitality', 'difficult-guest'],
    'Series check': ['quiz', 'service'],
    'Selling Service': ['selling', 'capstone', 'service'],
  },
  'selling-on-the-floor': {
    'Understanding Wine Sales': ['foundation', 'hospitality'],
    'Reading the Table': ['reading-the-guest', 'hospitality'],
    'The First Thirty Seconds': ['first-impressions', 'hospitality'],
    'Asking Questions That Sell': ['questions', 'discovery'],
    'The Recommendation': ['recommendation', 'two-bottle-choice'],
    'Storytelling at the Table': ['storytelling'],
    'Describing Wine Without Jargon': ['describing-wine', 'tasting'],
    'Price Anchoring & Trading Up': ['price-anchoring', 'trading-up'],
    'Handling Price Objections': ['price-objections', 'recovery'],
    'The By-the-Glass Upsell': ['by-the-glass', 'upsell'],
    'Selling the Second Bottle': ['second-bottle', 'timing'],
    'When They Say No': ['objections', 'recovery', 'hospitality'],
    'Series check': ['quiz', 'wine-sales'],
    'Selling with Integrity': ['selling', 'capstone', 'integrity', 'responsible-service'],
  },
  "chardonnay": {
   "Understanding Chardonnay": [
    "chardonnay",
    "white-wine",
    "burgundy"
   ],
   "Growing Chardonnay": [
    "chardonnay",
    "viticulture",
    "clones",
    "frost"
   ],
   "Chardonnay in Chablis": [
    "chardonnay",
    "chablis",
    "burgundy",
    "france",
    "limestone",
    "regions"
   ],
   "Chardonnay on the Côte de Beaune": [
    "chardonnay",
    "cote-de-beaune",
    "burgundy",
    "france",
    "meursault",
    "regions"
   ],
   "Chardonnay in the Mâconnais": [
    "chardonnay",
    "maconnais",
    "burgundy",
    "france",
    "pouilly-fuisse",
    "regions"
   ],
   "Chardonnay in Champagne": [
    "chardonnay",
    "champagne",
    "blanc-de-blancs",
    "sparkling",
    "france",
    "regions"
   ],
   "Chardonnay in California": [
    "chardonnay",
    "california",
    "sonoma-coast",
    "russian-river-valley",
    "napa-valley",
    "regions"
   ],
   "Chardonnay in Oregon’s Willamette Valley": [
    "chardonnay",
    "oregon",
    "willamette-valley",
    "regions"
   ],
   "Chardonnay in Australia": [
    "chardonnay",
    "australia",
    "margaret-river",
    "yarra-valley",
    "regions"
   ],
   "Chardonnay in New Zealand": [
    "chardonnay",
    "new-zealand",
    "hawkes-bay",
    "regions"
   ],
   "Chardonnay in South Africa": [
    "chardonnay",
    "south-africa",
    "walker-bay",
    "regions"
   ],
   "Chardonnay in Chile": [
    "chardonnay",
    "chile",
    "casablanca",
    "limari",
    "regions"
   ],
   "Flavor Profile & Structure": [
    "chardonnay",
    "structure",
    "tasting",
    "acid"
   ],
   "Food Pairings": [
    "chardonnay",
    "food-pairing",
    "seafood"
   ],
   "Series check": [
    "quiz",
    "chardonnay"
   ],
   "Selling Chardonnay": [
    "selling",
    "capstone",
    "chardonnay",
    "objections"
   ]
  },
  "paso-robles": {
   "Understanding Paso Robles": [
    "paso-robles",
    "regions",
    "california",
    "central-coast"
   ],
   "Coast vs Inland": [
    "paso-robles",
    "terroir",
    "templeton-gap",
    "climate",
    "fog"
   ],
   "Paderewski, Zinfandel and the Rhone Rangers": [
    "paso-robles",
    "history",
    "zinfandel",
    "rhone",
    "tablas-creek"
   ],
   "Adelaida District": [
    "paso-robles",
    "regions",
    "adelaida-district",
    "limestone",
    "cabernet-sauvignon"
   ],
   "Willow Creek District": [
    "paso-robles",
    "regions",
    "willow-creek-district",
    "rhone",
    "limestone"
   ],
   "Templeton Gap District": [
    "paso-robles",
    "regions",
    "templeton-gap",
    "zinfandel",
    "wind"
   ],
   "Paso Robles Estrella District": [
    "paso-robles",
    "regions",
    "estrella-district",
    "cabernet-sauvignon"
   ],
   "El Pomar District": [
    "paso-robles",
    "regions",
    "el-pomar-district",
    "merlot",
    "cabernet-franc"
   ],
   "Creston District": [
    "paso-robles",
    "regions",
    "creston-district",
    "cabernet-sauvignon",
    "syrah"
   ],
   "Paso Robles Highlands District": [
    "paso-robles",
    "regions",
    "highlands-district",
    "petite-sirah",
    "syrah"
   ],
   "Bordeaux and Rhone, West and East": [
    "paso-robles",
    "cabernet-sauvignon",
    "rhone",
    "blending"
   ],
   "Taste & Structure": [
    "paso-robles",
    "structure",
    "tasting",
    "syrah"
   ],
   "Series check": [
    "quiz",
    "paso-robles",
    "regions"
   ],
   "Selling Paso Robles": [
    "selling",
    "capstone",
    "paso-robles"
   ]
  },
  "oak-aging-and-the-cellar": {
   "Why Oak at All?": [
    "oak",
    "barrel-aging",
    "oxygen",
    "texture"
   ],
   "French, American, Hungarian and Slavonian Oak": [
    "oak",
    "french-oak",
    "american-oak",
    "hungarian-oak",
    "slavonian-oak"
   ],
   "Toast, Seasoning and the Cooper": [
    "oak",
    "toast",
    "cooperage",
    "barrel-aging"
   ],
   "Barrel Size, New Oak and Neutral Oak": [
    "oak",
    "barrel-aging",
    "neutral-oak",
    "large-cask"
   ],
   "Oak Alternatives, Honestly": [
    "oak",
    "oak-alternatives",
    "value-wine",
    "honest-selling"
   ],
   "Elevage: The Quiet Months": [
    "elevage",
    "cellar",
    "aging",
    "barrel-aging"
   ],
   "Racking, Topping and Lees Stirring": [
    "elevage",
    "racking",
    "lees",
    "batonnage"
   ],
   "Oxygen in Small Doses": [
    "oxygen",
    "micro-oxygenation",
    "decanting",
    "tannin"
   ],
   "Blending Decisions in the Cellar": [
    "blending",
    "elevage",
    "oak",
    "balance"
   ],
   "Fining, Filtering and Stability": [
    "fining",
    "filtering",
    "stability",
    "vegan-wine"
   ],
   "Bottling and Closure Choice": [
    "bottling",
    "closures",
    "cork",
    "screw-cap"
   ],
   "Bottle Aging and Cellaring for Service": [
    "bottle-aging",
    "cellaring",
    "storage",
    "maturity"
   ],
   "When Oak Is Too Much": [
    "oak",
    "balance",
    "selling",
    "food-pairing"
   ],
   "Series check": [
    "quiz",
    "oak",
    "cellar"
   ],
   "Selling Oak and Age": [
    "selling",
    "capstone",
    "oak",
    "aging"
   ]
  },
  "rose-wines": {
   "Direct Press Rosé": [
    "rose",
    "direct-press",
    "provence",
    "winemaking"
   ],
   "Saignée Rosé": [
    "rose",
    "saignee",
    "winemaking",
    "red-wine"
   ],
   "Short Maceration Rosé": [
    "rose",
    "maceration",
    "skin-contact",
    "winemaking"
   ],
   "Blending and the Champagne Exception": [
    "rose",
    "blending",
    "champagne",
    "sparkling"
   ],
   "The Color Spectrum of Rosé": [
    "rose",
    "color",
    "tasting",
    "structure"
   ],
   "Sweetness and White Zinfandel": [
    "rose",
    "sweetness",
    "white-zinfandel",
    "california",
    "history"
   ],
   "Provence Rosé": [
    "rose",
    "provence",
    "france",
    "regions",
    "grenache"
   ],
   "Tavel and Rhône Rosé": [
    "rose",
    "tavel",
    "rhone",
    "france",
    "regions"
   ],
   "Loire Rosé: Sancerre and Beyond": [
    "rose",
    "loire",
    "sancerre",
    "france",
    "pinot-noir"
   ],
   "Spain Rosado: Navarra and Rioja": [
    "rose",
    "rosado",
    "spain",
    "navarra",
    "rioja"
   ],
   "Italy Rosato: Cerasuolo and Chiaretto": [
    "rose",
    "rosato",
    "italy",
    "abruzzo",
    "chiaretto"
   ],
   "California and Oregon Rosé": [
    "rose",
    "california",
    "oregon",
    "pinot-noir",
    "regions"
   ],
   "Serving Rosé: Temperature and Food": [
    "rose",
    "service",
    "food-pairing",
    "temperature"
   ],
   "Rosé Taste & Structure": [
    "rose",
    "structure",
    "tasting",
    "acidity"
   ],
   "Series check": [
    "quiz",
    "rose"
   ],
   "Selling Rosé": [
    "selling",
    "capstone",
    "rose"
   ]
  },
  "pairing-at-the-steakhouse": {
   "How Steakhouse Pairing Differs": [
    "food-pairing",
    "steakhouse",
    "structure"
   ],
   "Lean Cuts: Filet First": [
    "food-pairing",
    "steakhouse",
    "tannin",
    "filet"
   ],
   "Marbled Cuts: Ribeye, Strip, Wagyu": [
    "food-pairing",
    "steakhouse",
    "fat",
    "tannin",
    "wagyu"
   ],
   "Dry-Aged Funk": [
    "food-pairing",
    "steakhouse",
    "umami",
    "dry-aged"
   ],
   "Sauces Change Everything": [
    "food-pairing",
    "steakhouse",
    "sauce",
    "acid"
   ],
   "Sides Are Not Side Notes": [
    "food-pairing",
    "steakhouse",
    "side-dish",
    "fat"
   ],
   "Seafood Starters & the Raw Bar": [
    "food-pairing",
    "seafood",
    "raw-bar",
    "acid"
   ],
   "The Sushi Crossover": [
    "food-pairing",
    "sushi",
    "umami",
    "seafood"
   ],
   "Salads & the Wedge": [
    "food-pairing",
    "steakhouse",
    "salad",
    "acid"
   ],
   "Dessert After Steak": [
    "food-pairing",
    "dessert",
    "sweetness",
    "sweet-wine"
   ],
   "When They Want White": [
    "food-pairing",
    "steakhouse",
    "white-wine",
    "acid"
   ],
   "By-the-Glass Strategy": [
    "by-the-glass",
    "steakhouse",
    "food-pairing"
   ],
   "Building a Steakhouse List": [
    "wine-list",
    "steakhouse",
    "by-the-glass"
   ],
   "Series check": [
    "quiz",
    "food-pairing",
    "steakhouse"
   ],
   "Selling Steakhouse Pairing": [
    "selling",
    "capstone",
    "food-pairing",
    "steakhouse"
   ]
  },
  "decanting": {
   "Why Decant at All": [
    "service",
    "decanting",
    "aeration",
    "sediment"
   ],
   "Which Wines Benefit, Which to Leave Alone": [
    "service",
    "decanting",
    "judgment"
   ],
   "Decanter Shapes and What They Do": [
    "service",
    "decanting",
    "decanter",
    "aeration"
   ],
   "Decanting Young Reds": [
    "service",
    "decanting",
    "aeration",
    "tannin"
   ],
   "Old Wines and Sediment Technique": [
    "service",
    "decanting",
    "sediment",
    "aging"
   ],
   "Double Decanting": [
    "service",
    "decanting",
    "aeration"
   ],
   "Decanting Whites, Rosé and Sparkling": [
    "service",
    "decanting",
    "white-wine",
    "rose-wine",
    "sparkling-wine"
   ],
   "Timing the Decant to the Meal": [
    "service",
    "decanting",
    "timing",
    "pacing"
   ],
   "Decanting at the Table, Step by Step": [
    "service",
    "decanting",
    "tableside",
    "ritual"
   ],
   "When the Guest Says No": [
    "service",
    "decanting",
    "guest-experience",
    "judgment"
   ],
   "Coravin and Aerators: An Honest Take": [
    "service",
    "coravin",
    "preservation",
    "aeration"
   ],
   "Series check": [
    "quiz",
    "service",
    "decanting"
   ],
   "Selling the Decant": [
    "selling",
    "capstone",
    "service",
    "decanting"
   ]
  },
  "glassware": {
   "Anatomy of a Wine Glass": [
    "service",
    "glassware",
    "aroma",
    "stemware"
   ],
   "Glass Shapes by Wine": [
    "service",
    "glassware",
    "aroma"
   ],
   "Bordeaux and Burgundy Bowls": [
    "service",
    "glassware",
    "bordeaux",
    "burgundy",
    "pinot-noir",
    "cabernet-sauvignon"
   ],
   "White Wine and Champagne Glasses": [
    "service",
    "glassware",
    "champagne",
    "sparkling-wine",
    "white-wine",
    "flute",
    "tulip"
   ],
   "Stemless, Tumblers and When They Work": [
    "service",
    "glassware",
    "stemless",
    "tumbler",
    "patio"
   ],
   "Varietal Glasses, An Honest Take": [
    "service",
    "glassware",
    "varietal-glasses",
    "judgment"
   ],
   "Glass Care, Polishing and Storage": [
    "service",
    "glassware",
    "polishing"
   ],
   "Building a Glassware Program": [
    "service",
    "glassware",
    "par-levels",
    "breakage",
    "cost-control"
   ],
   "The Polishing Station and Carrying Glass": [
    "service",
    "glassware",
    "polishing",
    "carrying",
    "training"
   ],
   "Chips, Lipstick and Cloudy Glass": [
    "service",
    "glassware",
    "faults",
    "recovery",
    "inspection"
   ],
   "Series check": [
    "quiz",
    "service",
    "glassware"
   ],
   "Selling Through the Glass": [
    "selling",
    "capstone",
    "service",
    "glassware"
   ]
  },
  "bottle-presentation": {
   "Presenting the Bottle with Intent": [
    "service",
    "presentation",
    "ritual"
   ],
   "Reading the Label Aloud": [
    "service",
    "presentation",
    "label",
    "pronunciation"
   ],
   "When the Vintage or Bottle Changes": [
    "service",
    "presentation",
    "vintage",
    "recovery"
   ],
   "Foils, Capsules and Screw Caps": [
    "service",
    "opening",
    "closures",
    "screw-cap"
   ],
   "Opening Still Wine Cleanly": [
    "service",
    "opening",
    "corkscrew",
    "cork"
   ],
   "Opening Sparkling Safely": [
    "service",
    "opening",
    "sparkling-wine",
    "safety"
   ],
   "Large Formats and Awkward Bottles": [
    "service",
    "presentation",
    "magnum",
    "large-format"
   ],
   "The Taste Pour and Guest Approval": [
    "service",
    "presentation",
    "taste-pour",
    "approval"
   ],
   "Cork Faults and Taint at the Table": [
    "service",
    "faults",
    "cork-taint",
    "recovery"
   ],
   "Temperature Service in Practice": [
    "service",
    "temperature"
   ],
   "Pouring Etiquette and Refills": [
    "service",
    "pouring",
    "portion-control"
   ],
   "Series check": [
    "quiz",
    "service",
    "presentation"
   ],
   "Selling the Presentation": [
    "selling",
    "capstone",
    "service",
    "presentation"
   ]
  },
  "handling-objections": {
   "The Anatomy of an Objection": [
    "objections",
    "recovery",
    "hospitality"
   ],
   "The Price Objection, Up Close": [
    "price-objections",
    "budget",
    "recovery"
   ],
   "Grape Prejudice: Chardonnay and Merlot": [
    "objections",
    "chardonnay",
    "merlot",
    "tasting"
   ],
   "Cocktails and Beer Instead": [
    "objections",
    "cocktails",
    "by-the-glass"
   ],
   "One Guest Drinks, One Does Not": [
    "responsible-service",
    "hospitality",
    "half-bottles"
   ],
   "I Do Not Like Wine": [
    "objections",
    "tasting",
    "by-the-glass"
   ],
   "Health, Sulfites and Headaches": [
    "objections",
    "responsible-service",
    "sulfites"
   ],
   "Label and Brand Loyalty": [
    "objections",
    "recommendation",
    "trust"
   ],
   "Vintage Fear": [
    "vintage",
    "objections",
    "trust"
   ],
   "Natural Wine, Both Ways": [
    "natural-wine",
    "objections",
    "tasting"
   ],
   "Recovering a Wrong Recommendation": [
    "recovery",
    "recommendation",
    "trust"
   ],
   "Series check": [
    "quiz",
    "wine-sales"
   ],
   "Selling Past the Objection": [
    "selling",
    "capstone",
    "objections",
    "integrity"
   ]
  },
  "the-second-bottle": {
   "Pacing the First Bottle": [
    "second-bottle",
    "pacing",
    "responsible-service"
   ],
   "The Upsell Without Pressure": [
    "upsell",
    "integrity",
    "trading-up"
   ],
   "Reading the Table for Round Two": [
    "second-bottle",
    "reading-the-guest",
    "timing"
   ],
   "Second Bottle Timing and Framing": [
    "second-bottle",
    "timing"
   ],
   "Food Timing and the Second Pour": [
    "second-bottle",
    "pairing",
    "timing"
   ],
   "Groups, Hosts and Who Decides": [
    "groups",
    "host",
    "second-bottle"
   ],
   "The Price Ladder, Up Down or Across": [
    "price-ladder",
    "trading-up",
    "budget"
   ],
   "Half Bottles and By-the-Glass Bridges": [
    "half-bottles",
    "by-the-glass",
    "upsell"
   ],
   "Reading When to Stop": [
    "responsible-service",
    "integrity",
    "reading-the-guest"
   ],
   "Care, Drivers and Knowing the Line": [
    "responsible-service",
    "drivers",
    "care"
   ],
   "The Check Moment": [
    "check",
    "farewell",
    "trust"
   ],
   "Series check": [
    "quiz",
    "wine-sales"
   ],
   "Selling the Second Bottle": [
    "selling",
    "capstone",
    "second-bottle",
    "integrity"
   ]
  },
  "blind-tasting-method": {
   "Why Blind Taste": [
    "blind-tasting",
    "tasting",
    "structure",
    "bias"
   ],
   "Setup and Fairness": [
    "blind-tasting",
    "tasting",
    "setup",
    "glassware"
   ],
   "Sight: Color, Rim, and Legs": [
    "blind-tasting",
    "tasting",
    "sight",
    "color",
    "age"
   ],
   "The Nose Framework": [
    "blind-tasting",
    "tasting",
    "aroma",
    "nose",
    "oak"
   ],
   "The Palate Structure Grid": [
    "blind-tasting",
    "tasting",
    "structure",
    "palate",
    "acidity",
    "tannin"
   ],
   "Deductive Logic": [
    "blind-tasting",
    "tasting",
    "deductive-tasting",
    "sommelier",
    "wset"
   ],
   "Old World vs New World Tells": [
    "blind-tasting",
    "tasting",
    "old-world",
    "new-world",
    "regions"
   ],
   "Climate Tells": [
    "blind-tasting",
    "tasting",
    "climate",
    "acidity",
    "ripening"
   ],
   "Oak and Winemaking Tells": [
    "blind-tasting",
    "tasting",
    "oak",
    "winemaking",
    "malolactic"
   ],
   "Estimating Age": [
    "blind-tasting",
    "tasting",
    "aging",
    "age",
    "tertiary"
   ],
   "Classic Confusions": [
    "blind-tasting",
    "tasting",
    "syrah",
    "malbec",
    "pinot-noir"
   ],
   "Building a Tasting Group": [
    "blind-tasting",
    "tasting",
    "practice",
    "tasting-group"
   ],
   "Exam Day and the Table": [
    "blind-tasting",
    "tasting",
    "exam",
    "service"
   ],
   "Series check": [
    "quiz",
    "blind-tasting"
   ],
   "Selling Blind Confidence": [
    "selling",
    "capstone",
    "blind-tasting",
    "tasting"
   ]
  },
  "sauvignon-blanc": {
   "Understanding Sauvignon Blanc": [
    "sauvignon-blanc",
    "white-wine",
    "loire"
   ],
   "Growing Sauvignon Blanc": [
    "sauvignon-blanc",
    "viticulture",
    "thiols",
    "pyrazines"
   ],
   "Sauvignon Blanc in Sancerre": [
    "sauvignon-blanc",
    "sancerre",
    "loire",
    "france",
    "limestone",
    "regions"
   ],
   "Sauvignon Blanc in Pouilly-Fumé": [
    "sauvignon-blanc",
    "pouilly-fume",
    "loire",
    "france",
    "flint",
    "regions"
   ],
   "Sauvignon Blanc in Bordeaux": [
    "sauvignon-blanc",
    "bordeaux",
    "pessac-leognan",
    "semillon",
    "france",
    "regions"
   ],
   "Sauvignon Blanc in Marlborough": [
    "sauvignon-blanc",
    "marlborough",
    "new-zealand",
    "regions"
   ],
   "Sauvignon Blanc in Hawke’s Bay": [
    "sauvignon-blanc",
    "hawkes-bay",
    "new-zealand",
    "oak",
    "regions"
   ],
   "Sauvignon Blanc in California": [
    "sauvignon-blanc",
    "california",
    "fume-blanc",
    "napa-valley",
    "regions"
   ],
   "Sauvignon Blanc in Chile": [
    "sauvignon-blanc",
    "chile",
    "casablanca",
    "leyda",
    "regions"
   ],
   "Sauvignon Blanc in South Africa": [
    "sauvignon-blanc",
    "south-africa",
    "constantia",
    "elgin",
    "regions"
   ],
   "Sauvignon Blanc in Australia": [
    "sauvignon-blanc",
    "australia",
    "margaret-river",
    "adelaide-hills",
    "regions"
   ],
   "Sauvignon Blanc in Austria": [
    "sauvignon-blanc",
    "austria",
    "styria",
    "regions"
   ],
   "Sauvignon Blanc in Italy": [
    "sauvignon-blanc",
    "italy",
    "alto-adige",
    "friuli",
    "regions"
   ],
   "Flavor Profile & Structure": [
    "sauvignon-blanc",
    "structure",
    "tasting",
    "acid"
   ],
   "Food Pairings": [
    "sauvignon-blanc",
    "food-pairing",
    "seafood",
    "goat-cheese"
   ],
   "Series check": [
    "quiz",
    "sauvignon-blanc"
   ],
   "Selling Sauvignon Blanc": [
    "selling",
    "capstone",
    "sauvignon-blanc",
    "objections"
   ]
  },
  "riesling": {
   "Understanding Riesling": [
    "riesling",
    "white-wine",
    "germany"
   ],
   "Growing Riesling": [
    "riesling",
    "viticulture",
    "pradikat",
    "trocken",
    "sweetness"
   ],
   "Riesling in the Mosel": [
    "riesling",
    "mosel",
    "germany",
    "slate",
    "regions"
   ],
   "Riesling in the Rheingau": [
    "riesling",
    "rheingau",
    "germany",
    "rhine",
    "regions"
   ],
   "Riesling in the Pfalz": [
    "riesling",
    "pfalz",
    "germany",
    "regions"
   ],
   "Riesling in the Nahe": [
    "riesling",
    "nahe",
    "germany",
    "volcanic",
    "regions"
   ],
   "Riesling in Rheinhessen": [
    "riesling",
    "rheinhessen",
    "germany",
    "limestone",
    "regions"
   ],
   "Riesling in Alsace": [
    "riesling",
    "alsace",
    "france",
    "grand-cru",
    "regions"
   ],
   "Riesling in Austria": [
    "riesling",
    "austria",
    "wachau",
    "kamptal",
    "regions"
   ],
   "Riesling in Clare Valley": [
    "riesling",
    "australia",
    "clare-valley",
    "eden-valley",
    "regions"
   ],
   "Riesling in the Finger Lakes": [
    "riesling",
    "finger-lakes",
    "new-york",
    "regions"
   ],
   "Riesling in Washington State": [
    "riesling",
    "washington",
    "columbia-valley",
    "regions"
   ],
   "Riesling in New Zealand": [
    "riesling",
    "new-zealand",
    "waipara",
    "central-otago",
    "regions"
   ],
   "Flavor Profile & Structure": [
    "riesling",
    "structure",
    "tasting",
    "acid"
   ],
   "Food Pairings": [
    "riesling",
    "food-pairing",
    "spicy-food"
   ],
   "Series check": [
    "quiz",
    "riesling"
   ],
   "Selling Riesling": [
    "selling",
    "capstone",
    "riesling",
    "objections"
   ]
  },
  "pinot-noir": {
   "Understanding Pinot Noir": [
    "pinot-noir",
    "red-wine",
    "burgundy"
   ],
   "Growing Pinot Noir": [
    "pinot-noir",
    "viticulture",
    "clones",
    "frost"
   ],
   "Pinot Noir on the Côte de Nuits": [
    "pinot-noir",
    "cote-de-nuits",
    "burgundy",
    "france",
    "regions"
   ],
   "Pinot Noir on the Côte de Beaune": [
    "pinot-noir",
    "cote-de-beaune",
    "burgundy",
    "france",
    "volnay",
    "regions"
   ],
   "Pinot Noir in Champagne": [
    "pinot-noir",
    "champagne",
    "blanc-de-noirs",
    "sparkling",
    "france",
    "regions"
   ],
   "Pinot Noir in Oregon’s Willamette Valley": [
    "pinot-noir",
    "oregon",
    "willamette-valley",
    "regions"
   ],
   "Pinot Noir on the Sonoma Coast and Russian River Valley": [
    "pinot-noir",
    "california",
    "sonoma-coast",
    "russian-river-valley",
    "regions"
   ],
   "Pinot Noir on California’s Central Coast": [
    "pinot-noir",
    "california",
    "sta-rita-hills",
    "santa-lucia-highlands",
    "regions"
   ],
   "Pinot Noir in Central Otago": [
    "pinot-noir",
    "new-zealand",
    "central-otago",
    "regions"
   ],
   "Pinot Noir in Martinborough": [
    "pinot-noir",
    "new-zealand",
    "martinborough",
    "regions"
   ],
   "Pinot Noir in Australia": [
    "pinot-noir",
    "australia",
    "tasmania",
    "yarra-valley",
    "regions"
   ],
   "Spätburgunder in Germany": [
    "pinot-noir",
    "spatburgunder",
    "germany",
    "ahr",
    "baden",
    "regions"
   ],
   "Pinot Noir in South Africa’s Hemel-en-Aarde": [
    "pinot-noir",
    "south-africa",
    "walker-bay",
    "hemel-en-aarde",
    "regions"
   ],
   "Flavor Profile & Structure": [
    "pinot-noir",
    "structure",
    "tasting",
    "acid"
   ],
   "Food Pairings": [
    "pinot-noir",
    "food-pairing",
    "duck"
   ],
   "Series check": [
    "quiz",
    "pinot-noir"
   ],
   "Selling Pinot Noir": [
    "selling",
    "capstone",
    "pinot-noir",
    "objections"
   ]
  },
  "merlot": {
   "Understanding Merlot": [
    "merlot",
    "red-wine",
    "bordeaux"
   ],
   "Growing Merlot": [
    "merlot",
    "viticulture",
    "coulure",
    "clay"
   ],
   "Merlot in Pomerol": [
    "merlot",
    "pomerol",
    "bordeaux",
    "france",
    "clay",
    "regions"
   ],
   "Merlot in Saint-Émilion": [
    "merlot",
    "saint-emilion",
    "bordeaux",
    "france",
    "limestone",
    "regions"
   ],
   "Merlot in the Other Right Bank": [
    "merlot",
    "fronsac",
    "lalande-de-pomerol",
    "bordeaux",
    "france",
    "regions"
   ],
   "Merlot in Napa Valley": [
    "merlot",
    "napa-valley",
    "california",
    "regions"
   ],
   "Merlot in Washington’s Columbia Valley": [
    "merlot",
    "washington",
    "columbia-valley",
    "walla-walla",
    "regions"
   ],
   "Merlot in Chile": [
    "merlot",
    "chile",
    "colchagua",
    "maipo",
    "carmenere",
    "regions"
   ],
   "Merlot in Tuscany": [
    "merlot",
    "tuscany",
    "bolgheri",
    "italy",
    "regions"
   ],
   "Merlot in Friuli": [
    "merlot",
    "friuli",
    "italy",
    "regions"
   ],
   "Merlot in South Africa": [
    "merlot",
    "south-africa",
    "stellenbosch",
    "regions"
   ],
   "Merlot in Hawke’s Bay": [
    "merlot",
    "new-zealand",
    "hawkes-bay",
    "gimblett-gravels",
    "regions"
   ],
   "Flavor Profile & Structure": [
    "merlot",
    "structure",
    "tasting",
    "tannin"
   ],
   "Food Pairings": [
    "merlot",
    "food-pairing",
    "lamb"
   ],
   "Series check": [
    "quiz",
    "merlot"
   ],
   "Selling Merlot": [
    "selling",
    "capstone",
    "merlot",
    "objections"
   ]
  },
  "burgundy": {
   "Understanding Burgundy": [
    "burgundy",
    "regions",
    "france",
    "pinot-noir",
    "chardonnay",
    "climat"
   ],
   "The Burgundy Hierarchy": [
    "burgundy",
    "appellations",
    "premier-cru",
    "grand-cru",
    "labels"
   ],
   "Monks, Dukes and Merchants": [
    "burgundy",
    "history",
    "cistercians",
    "hospices-de-beaune"
   ],
   "Chablis": [
    "burgundy",
    "chablis",
    "chardonnay",
    "kimmeridgian",
    "seafood"
   ],
   "Côte de Nuits": [
    "burgundy",
    "cote-de-nuits",
    "pinot-noir",
    "gevrey-chambertin",
    "vosne-romanee"
   ],
   "Côte de Beaune": [
    "burgundy",
    "cote-de-beaune",
    "chardonnay",
    "meursault",
    "puligny-montrachet"
   ],
   "Côte Chalonnaise": [
    "burgundy",
    "cote-chalonnaise",
    "mercurey",
    "aligote",
    "value"
   ],
   "Mâconnais": [
    "burgundy",
    "maconnais",
    "chardonnay",
    "pouilly-fuisse",
    "value"
   ],
   "Beaujolais": [
    "burgundy",
    "beaujolais",
    "gamay",
    "cru-beaujolais",
    "granite"
   ],
   "Taste & Structure": [
    "burgundy",
    "structure",
    "tasting",
    "pinot-noir",
    "chardonnay"
   ],
   "Series check": [
    "quiz",
    "burgundy",
    "regions"
   ],
   "Selling Burgundy": [
    "selling",
    "capstone",
    "burgundy",
    "objections"
   ]
  },
  "bordeaux": {
   "Understanding Bordeaux": [
    "bordeaux",
    "france",
    "gironde",
    "blends",
    "wine-regions"
   ],
   "Left Bank vs Right Bank": [
    "bordeaux",
    "left-bank",
    "right-bank",
    "cabernet-sauvignon",
    "merlot",
    "wine-regions"
   ],
   "The Classifications: 1855 and Graves": [
    "bordeaux",
    "1855-classification",
    "graves",
    "saint-emilion-classification",
    "wine-regions"
   ],
   "Margaux": [
    "bordeaux",
    "margaux",
    "medoc",
    "left-bank",
    "cabernet-sauvignon"
   ],
   "Pauillac": [
    "bordeaux",
    "pauillac",
    "medoc",
    "left-bank",
    "first-growths",
    "cabernet-sauvignon"
   ],
   "Saint-Julien": [
    "bordeaux",
    "saint-julien",
    "medoc",
    "left-bank",
    "cabernet-sauvignon"
   ],
   "Saint-Estèphe": [
    "bordeaux",
    "saint-estephe",
    "medoc",
    "left-bank",
    "cru-bourgeois"
   ],
   "Haut-Médoc": [
    "bordeaux",
    "haut-medoc",
    "medoc",
    "left-bank",
    "cru-bourgeois",
    "value"
   ],
   "Pessac-Léognan": [
    "bordeaux",
    "pessac-leognan",
    "graves",
    "haut-brion",
    "dry-white"
   ],
   "Pomerol": [
    "bordeaux",
    "pomerol",
    "right-bank",
    "merlot",
    "petrus"
   ],
   "Saint-Émilion": [
    "bordeaux",
    "saint-emilion",
    "right-bank",
    "merlot",
    "cabernet-franc"
   ],
   "Sauternes": [
    "bordeaux",
    "sauternes",
    "sweet-wine",
    "semillon",
    "noble-rot",
    "barsac"
   ],
   "Entre-Deux-Mers": [
    "bordeaux",
    "entre-deux-mers",
    "sauvignon-blanc",
    "dry-white",
    "value"
   ],
   "Taste & Structure": [
    "bordeaux",
    "tasting",
    "structure",
    "tannin",
    "decanting"
   ],
   "Series check": [
    "bordeaux",
    "quiz"
   ],
   "Selling Bordeaux": [
    "bordeaux",
    "selling",
    "tableside",
    "pairing"
   ]
  },
  "loire-valley": {
   "Understanding the Loire Valley": [
    "loire-valley",
    "regions",
    "france",
    "chenin-blanc",
    "sauvignon-blanc"
   ],
   "The River, East to West": [
    "loire-valley",
    "terroir",
    "climate",
    "river",
    "geography"
   ],
   "Muscadet and the Pays Nantais": [
    "loire-valley",
    "regions",
    "muscadet",
    "melon-de-bourgogne",
    "seafood",
    "sur-lie"
   ],
   "Anjou: Chenin in Every Mood": [
    "loire-valley",
    "regions",
    "anjou",
    "chenin-blanc",
    "savennieres",
    "sweet-wine"
   ],
   "Saumur and Saumur-Champigny": [
    "loire-valley",
    "regions",
    "saumur",
    "cabernet-franc",
    "sparkling",
    "cremant"
   ],
   "Touraine: The Garden of France": [
    "loire-valley",
    "regions",
    "touraine",
    "sauvignon-blanc",
    "gamay"
   ],
   "Vouvray": [
    "loire-valley",
    "regions",
    "vouvray",
    "chenin-blanc",
    "sweetness"
   ],
   "Chinon": [
    "loire-valley",
    "regions",
    "chinon",
    "cabernet-franc"
   ],
   "Bourgueil and Saint-Nicolas-de-Bourgueil": [
    "loire-valley",
    "regions",
    "bourgueil",
    "cabernet-franc"
   ],
   "Sancerre": [
    "loire-valley",
    "regions",
    "sancerre",
    "sauvignon-blanc",
    "soils"
   ],
   "Pouilly-Fumé": [
    "loire-valley",
    "regions",
    "pouilly-fume",
    "sauvignon-blanc",
    "silex"
   ],
   "Menetou-Salon and the Centre-Loire": [
    "loire-valley",
    "regions",
    "menetou-salon",
    "sauvignon-blanc",
    "value"
   ],
   "Taste & Structure": [
    "loire-valley",
    "structure",
    "tasting",
    "acidity"
   ],
   "Series check": [
    "quiz",
    "loire-valley",
    "regions"
   ],
   "Selling the Loire Valley": [
    "selling",
    "capstone",
    "loire-valley"
   ]
  },
  "red-wine": {
   "Understanding Red Wine": [
    "red-wine",
    "maceration",
    "skin-contact",
    "tannin",
    "winemaking",
    "structure"
   ],
   "Light and Chillable Reds": [
    "red-wine",
    "light-reds",
    "chillable",
    "gamay",
    "beaujolais",
    "serving-temperature"
   ],
   "Bright and Food-Friendly Reds": [
    "red-wine",
    "acidity",
    "barbera",
    "sangiovese",
    "pairing",
    "italy"
   ],
   "Smooth and Medium-Bodied Reds": [
    "red-wine",
    "smooth",
    "medium-bodied",
    "merlot",
    "rioja",
    "selling"
   ],
   "Bold and Full-Bodied Reds": [
    "red-wine",
    "bold",
    "full-bodied",
    "alcohol",
    "steakhouse",
    "pairing"
   ],
   "Tannic and Structured Reds": [
    "red-wine",
    "tannin",
    "structure",
    "barolo",
    "nebbiolo",
    "aging",
    "steakhouse"
   ],
   "Aged and Tertiary Reds": [
    "red-wine",
    "aging",
    "tertiary",
    "cellaring",
    "decanting",
    "selling"
   ],
   "Earthy Old World, Fruit-Driven New World": [
    "red-wine",
    "old-world",
    "new-world",
    "style",
    "tasting",
    "selling"
   ],
   "Serving Red Wine: Temperature and Decanting": [
    "red-wine",
    "service",
    "serving-temperature",
    "decanting"
   ],
   "Red Wine at the Table": [
    "red-wine",
    "pairing",
    "steakhouse",
    "food"
   ],
   "Red Wine Taste & Structure": [
    "red-wine",
    "tasting",
    "structure",
    "evaluation"
   ],
   "Series check": [
    "red-wine",
    "quiz",
    "series-check"
   ],
   "Selling Red Wine": [
    "red-wine",
    "selling",
    "steakhouse",
    "capstone"
   ]
  },
  "white-wine": {
   "Understanding White Wine": [
    "white-wine",
    "styles",
    "intro",
    "tasting"
   ],
   "How White Wine Is Made": [
    "white-wine",
    "winemaking",
    "skin-contact",
    "fermentation"
   ],
   "Crisp and Unoaked Whites": [
    "white-wine",
    "crisp",
    "unoaked",
    "acidity",
    "muscadet",
    "chablis"
   ],
   "Aromatic Whites": [
    "white-wine",
    "aromatic",
    "riesling",
    "gewurztraminer",
    "pairing"
   ],
   "Rich and Full-Bodied Whites": [
    "white-wine",
    "full-bodied",
    "rich",
    "steakhouse",
    "pairing"
   ],
   "Oaked Whites": [
    "white-wine",
    "oak",
    "chardonnay",
    "burgundy",
    "napa"
   ],
   "Lees and Texture": [
    "white-wine",
    "lees",
    "sur-lie",
    "texture",
    "muscadet"
   ],
   "Aged Whites": [
    "white-wine",
    "aging",
    "riesling",
    "burgundy",
    "cellaring"
   ],
   "White Wine and Acidity: The Food Tool": [
    "white-wine",
    "acidity",
    "food-pairing",
    "seafood"
   ],
   "Serving White Wine: Temperature and Glassware": [
    "white-wine",
    "service",
    "temperature",
    "glassware"
   ],
   "White Wine Taste & Structure": [
    "white-wine",
    "structure",
    "tasting",
    "acidity"
   ],
   "Series check": [
    "quiz",
    "white-wine"
   ],
   "Selling White Wine": [
    "selling",
    "capstone",
    "white-wine",
    "steakhouse"
   ]
  },
  "fortified-wine": {
   "What Fortification Is": [
    "fortified",
    "aguardente",
    "mutage",
    "alcohol",
    "history"
   ],
   "Sweet, Dry, and Everything Between": [
    "fortified",
    "sweetness",
    "labels",
    "sugar"
   ],
   "Port: Ruby and the Fruit-First Styles": [
    "port",
    "douro",
    "portugal",
    "ruby-port",
    "lbv"
   ],
   "Port: Tawny versus Vintage": [
    "port",
    "tawny-port",
    "vintage-port",
    "douro",
    "portugal",
    "aging"
   ],
   "Sherry: Fino and Manzanilla": [
    "sherry",
    "fino",
    "manzanilla",
    "jerez",
    "spain",
    "flor"
   ],
   "Sherry: Amontillado, Palo Cortado, and Oloroso": [
    "sherry",
    "amontillado",
    "oloroso",
    "palo-cortado",
    "jerez",
    "spain",
    "solera"
   ],
   "Madeira: The Wine Heat Cannot Kill": [
    "madeira",
    "portugal",
    "island",
    "aging",
    "sercial",
    "malmsey"
   ],
   "Marsala: Sicily's Quiet Classic": [
    "marsala",
    "sicily",
    "italy",
    "fortified"
   ],
   "Vin Doux Naturel and the Wider Family": [
    "vin-doux-naturel",
    "banyuls",
    "maury",
    "ratafia",
    "france",
    "muscat"
   ],
   "Vermouth and Aromatized Wines": [
    "vermouth",
    "aromatized",
    "aperitif",
    "cocktails",
    "italy"
   ],
   "Serving and Storing Fortified Wine": [
    "service",
    "storage",
    "temperature",
    "glassware",
    "fortified"
   ],
   "Fortified Wine at the Table": [
    "pairing",
    "cheese",
    "dessert",
    "aperitif",
    "fortified"
   ],
   "Fortified Taste & Structure": [
    "tasting",
    "structure",
    "fortified",
    "alcohol"
   ],
   "Selling Fortified Wine": [
    "selling",
    "fortified",
    "aperitif",
    "digestif",
    "steakhouse"
   ],
   "Series check": [
    "quiz",
    "fortified-wine"
   ]
  },
  "syrah": {
   "Understanding Syrah": [
    "syrah",
    "shiraz",
    "red-wine",
    "rhone",
    "dna",
    "origins"
   ],
   "The Northern Rhône": [
    "syrah",
    "northern-rhone",
    "cote-rotie",
    "hermitage",
    "cornas",
    "france",
    "regions"
   ],
   "The Southern Rhône: Syrah in the Blend": [
    "syrah",
    "southern-rhone",
    "gsm",
    "chateauneuf-du-pape",
    "gigondas",
    "blending",
    "regions"
   ],
   "Shiraz in Australia": [
    "shiraz",
    "syrah",
    "australia",
    "barossa",
    "mclaren-vale",
    "old-vines",
    "regions"
   ],
   "Syrah in America": [
    "syrah",
    "california",
    "paso-robles",
    "santa-barbara",
    "washington",
    "walla-walla",
    "regions"
   ],
   "Syrah's Other Homes": [
    "syrah",
    "south-africa",
    "swartland",
    "chile",
    "new-zealand",
    "hawkes-bay",
    "regions"
   ],
   "Taste & Structure": [
    "syrah",
    "structure",
    "tasting",
    "tannin",
    "rotundone",
    "food-pairing",
    "lamb"
   ],
   "Series check": [
    "quiz",
    "syrah"
   ],
   "Selling Syrah": [
    "selling",
    "capstone",
    "syrah",
    "shiraz",
    "steakhouse"
   ]
  },
  "willamette-valley": {
   "Understanding Willamette Valley": [
    "willamette-valley",
    "regions",
    "oregon",
    "pinot-noir",
    "ava"
   ],
   "Soils and Wind": [
    "willamette-valley",
    "terroir",
    "soils",
    "climate",
    "jory",
    "willakenzie"
   ],
   "Dundee Hills": [
    "willamette-valley",
    "regions",
    "dundee-hills",
    "pinot-noir",
    "jory"
   ],
   "Eola-Amity Hills": [
    "willamette-valley",
    "regions",
    "eola-amity-hills",
    "pinot-noir",
    "wind"
   ],
   "Yamhill-Carlton": [
    "willamette-valley",
    "regions",
    "yamhill-carlton",
    "pinot-noir",
    "marine-sedimentary"
   ],
   "Chehalem Mountains": [
    "willamette-valley",
    "regions",
    "chehalem-mountains",
    "pinot-noir",
    "soils"
   ],
   "Taste & Structure": [
    "willamette-valley",
    "structure",
    "tasting",
    "pinot-noir",
    "chardonnay"
   ],
   "Series check": [
    "quiz",
    "willamette-valley",
    "regions"
   ],
   "Selling Willamette Valley": [
    "selling",
    "capstone",
    "willamette-valley"
   ]
  },
  "sangiovese": {
   "Understanding Sangiovese": [
    "sangiovese",
    "italy",
    "origins",
    "dna",
    "red-wine",
    "names"
   ],
   "In the Vineyard": [
    "sangiovese",
    "vineyard",
    "clones",
    "yield",
    "tuscany",
    "viticulture"
   ],
   "Taste & Structure": [
    "sangiovese",
    "structure",
    "tasting",
    "acidity",
    "tannin",
    "aging"
   ],
   "In the Cellar": [
    "sangiovese",
    "blending",
    "canaiolo",
    "colorino",
    "oak",
    "cellar",
    "ricasoli"
   ],
   "Chianti and Chianti Classico": [
    "sangiovese",
    "chianti",
    "chianti-classico",
    "tuscany",
    "regions",
    "italy"
   ],
   "Brunello di Montalcino": [
    "sangiovese",
    "brunello",
    "montalcino",
    "tuscany",
    "aging",
    "regions"
   ],
   "Vino Nobile and Morellino": [
    "sangiovese",
    "vino-nobile",
    "montepulciano",
    "morellino",
    "scansano",
    "maremma",
    "regions"
   ],
   "Beyond Tuscany": [
    "sangiovese",
    "romagna",
    "umbria",
    "marche",
    "california",
    "australia",
    "regions"
   ],
   "Sangiovese at the Table": [
    "sangiovese",
    "food-pairing",
    "tomato",
    "steak",
    "italian-food",
    "service"
   ],
   "Series check": [
    "quiz",
    "sangiovese"
   ],
   "Selling Sangiovese": [
    "selling",
    "capstone",
    "sangiovese",
    "chianti",
    "brunello",
    "steakhouse"
   ]
  },
  "tuscany": {
   "Understanding Tuscany": [
    "tuscany",
    "regions",
    "italy",
    "sangiovese",
    "overview"
   ],
   "Chianti versus Chianti Classico": [
    "tuscany",
    "regions",
    "chianti",
    "chianti-classico",
    "black-rooster"
   ],
   "Inside Chianti Classico": [
    "tuscany",
    "chianti-classico",
    "terroir",
    "soils",
    "galestro",
    "alberese"
   ],
   "Montalcino": [
    "tuscany",
    "regions",
    "montalcino",
    "brunello",
    "sangiovese"
   ],
   "Montepulciano": [
    "tuscany",
    "regions",
    "montepulciano",
    "vino-nobile",
    "sangiovese"
   ],
   "Bolgheri and the Super Tuscans": [
    "tuscany",
    "bolgheri",
    "super-tuscan",
    "cabernet-sauvignon",
    "sassicaia"
   ],
   "The Maremma Coast": [
    "tuscany",
    "maremma",
    "morellino",
    "sangiovese",
    "vermentino"
   ],
   "San Gimignano and Tuscan Whites": [
    "tuscany",
    "san-gimignano",
    "vernaccia",
    "white-wine",
    "vermentino"
   ],
   "The Rest of the Map": [
    "tuscany",
    "regions",
    "carmignano",
    "cortona",
    "montecucco"
   ],
   "Series check": [
    "quiz",
    "tuscany",
    "regions"
   ],
   "Selling Tuscany": [
    "selling",
    "capstone",
    "tuscany"
   ]
  },
  "difficult-bottles": {
   "Reading the Bottle Before You Touch It": [
    "difficult-bottles",
    "wine-service",
    "ullage",
    "inspection",
    "old-wine",
    "cellar"
   ],
   "The Fragile Cork": [
    "difficult-bottles",
    "wine-service",
    "cork",
    "two-prong-opener",
    "ah-so",
    "old-wine"
   ],
   "The Broken Cork": [
    "difficult-bottles",
    "wine-service",
    "cork",
    "rescue",
    "straining",
    "decanting"
   ],
   "Wax Capsules": [
    "difficult-bottles",
    "wine-service",
    "wax",
    "capsule",
    "opening"
   ],
   "Sediment": [
    "difficult-bottles",
    "wine-service",
    "sediment",
    "decanting",
    "old-wine"
   ],
   "Stubborn Sparkling Corks": [
    "difficult-bottles",
    "wine-service",
    "sparkling",
    "champagne",
    "pressure",
    "safety"
   ],
   "Port and Old Fortified Bottles": [
    "difficult-bottles",
    "wine-service",
    "port",
    "port-tongs",
    "fortified",
    "old-wine"
   ],
   "Stuck and Damaged Closures": [
    "difficult-bottles",
    "wine-service",
    "screwcap",
    "capsule",
    "damage",
    "safety"
   ],
   "The Save in the Back": [
    "difficult-bottles",
    "wine-service",
    "service",
    "rescue",
    "back-bar",
    "decanting"
   ],
   "What to Say": [
    "difficult-bottles",
    "wine-service",
    "communication",
    "guest-language",
    "service"
   ],
   "Series check": [
    "quiz",
    "difficult-bottles"
   ],
   "Grace Under Pressure": [
    "difficult-bottles",
    "wine-service",
    "capstone",
    "service",
    "old-wine"
   ]
  },
  "bottle-formats": {
   "The Lineup": [
    "bottle-formats",
    "sizes",
    "ladder",
    "wine-service",
    "glasses",
    "formats"
   ],
   "The Small End": [
    "bottle-formats",
    "half-bottle",
    "split",
    "liter",
    "wine-service",
    "dessert-wine"
   ],
   "The Magnum": [
    "bottle-formats",
    "magnum",
    "aging",
    "wine-service",
    "champagne"
   ],
   "Double Magnum and Marie-Jeanne": [
    "bottle-formats",
    "double-magnum",
    "marie-jeanne",
    "bordeaux",
    "wine-service"
   ],
   "Jeroboam and Rehoboam": [
    "bottle-formats",
    "jeroboam",
    "rehoboam",
    "bordeaux",
    "champagne",
    "wine-service"
   ],
   "Imperial, Methuselah, Salmanazar": [
    "bottle-formats",
    "imperial",
    "methuselah",
    "salmanazar",
    "celebration",
    "wine-service"
   ],
   "Balthazar, Nebuchadnezzar, and the Giants": [
    "bottle-formats",
    "balthazar",
    "nebuchadnezzar",
    "midas",
    "giants",
    "wine-service"
   ],
   "Pouring the Big Bottles": [
    "bottle-formats",
    "pouring",
    "decanting",
    "wine-service",
    "chilling",
    "storage"
   ],
   "Series check": [
    "quiz",
    "bottle-formats"
   ],
   "Selling Bottle Formats": [
    "selling",
    "capstone",
    "bottle-formats",
    "magnum",
    "wine-service",
    "steakhouse"
   ]
  },
  "nebbiolo": {
   "Understanding Nebbiolo": [
    "nebbiolo",
    "italy",
    "piedmont",
    "origins",
    "fog",
    "red-wine"
   ],
   "In the Vineyard": [
    "nebbiolo",
    "vineyard",
    "viticulture",
    "fog",
    "slopes",
    "piedmont"
   ],
   "Taste & Structure": [
    "nebbiolo",
    "structure",
    "tasting",
    "tannin",
    "acidity",
    "roses-and-tar",
    "aging"
   ],
   "Barolo": [
    "nebbiolo",
    "barolo",
    "langhe",
    "villages",
    "regions",
    "italy"
   ],
   "Barbaresco": [
    "nebbiolo",
    "barbaresco",
    "langhe",
    "regions",
    "italy"
   ],
   "The Long Wait": [
    "nebbiolo",
    "aging",
    "barolo",
    "barrique",
    "botti",
    "cellar",
    "styles"
   ],
   "Beyond the Langhe": [
    "nebbiolo",
    "gattinara",
    "ghemme",
    "valtellina",
    "roero",
    "regions",
    "alto-piemonte"
   ],
   "Series check": [
    "quiz",
    "nebbiolo"
   ],
   "Selling Nebbiolo": [
    "selling",
    "capstone",
    "nebbiolo",
    "barolo",
    "barbaresco",
    "steakhouse"
   ]
  },
  "champagne": {
   "Understanding Champagne": [
    "champagne",
    "regions",
    "france",
    "chalk",
    "overview"
   ],
   "The Three Grapes": [
    "champagne",
    "grapes",
    "chardonnay",
    "pinot-noir",
    "meunier"
   ],
   "Montagne de Reims": [
    "champagne",
    "montagne-de-reims",
    "pinot-noir",
    "regions",
    "reims"
   ],
   "Vallée de la Marne": [
    "champagne",
    "vallee-de-la-marne",
    "meunier",
    "regions",
    "river"
   ],
   "Côte des Blancs": [
    "champagne",
    "cote-des-blancs",
    "chardonnay",
    "blanc-de-blancs",
    "chalk"
   ],
   "Côte des Bar": [
    "champagne",
    "cote-des-bar",
    "aube",
    "pinot-noir",
    "kimmeridgian"
   ],
   "Houses and Growers": [
    "champagne",
    "houses",
    "growers",
    "blending",
    "negociant"
   ],
   "Vintage and Non-Vintage": [
    "champagne",
    "vintage",
    "non-vintage",
    "house-style",
    "reserve-wines"
   ],
   "Rosé and the Sweeter Side": [
    "champagne",
    "rose",
    "dosage",
    "demi-sec",
    "sweetness"
   ],
   "Series check": [
    "quiz",
    "champagne",
    "regions"
   ],
   "Selling Champagne": [
    "selling",
    "capstone",
    "champagne"
   ]
  },
  "tempranillo": {
   "Understanding Tempranillo": [
    "tempranillo",
    "spain",
    "synonyms",
    "origins",
    "red-wine",
    "tinta-roriz"
   ],
   "In the Vineyard": [
    "tempranillo",
    "vineyard",
    "viticulture",
    "early-ripening",
    "altitude",
    "bush-vines"
   ],
   "Taste & Structure": [
    "tempranillo",
    "structure",
    "tasting",
    "tannin",
    "acidity",
    "aging"
   ],
   "In the Cellar": [
    "tempranillo",
    "cellar",
    "blending",
    "graciano",
    "american-oak",
    "french-oak"
   ],
   "Rioja Tempranillo": [
    "tempranillo",
    "rioja",
    "blending",
    "elegance",
    "regions",
    "spain"
   ],
   "Ribera del Duero and Toro": [
    "tempranillo",
    "ribera-del-duero",
    "toro",
    "tinto-fino",
    "tinta-de-toro",
    "altitude"
   ],
   "Beyond the Famous Names": [
    "tempranillo",
    "la-mancha",
    "cencibel",
    "navarra",
    "douro",
    "alentejo",
    "portugal"
   ],
   "Tempranillo at the Table": [
    "tempranillo",
    "pairing",
    "lamb",
    "manchego",
    "steakhouse",
    "food"
   ],
   "Series check": [
    "quiz",
    "tempranillo"
   ],
   "Selling Tempranillo": [
    "selling",
    "capstone",
    "tempranillo",
    "rioja",
    "ribera-del-duero",
    "steakhouse"
   ]
  },
  "rioja": {
   "Understanding Rioja": [
    "rioja",
    "regions",
    "spain",
    "ebro",
    "overview"
   ],
   "Rioja Alta": [
    "rioja",
    "rioja-alta",
    "haro",
    "tempranillo",
    "regions"
   ],
   "Rioja Alavesa": [
    "rioja",
    "rioja-alavesa",
    "laguardia",
    "limestone",
    "regions"
   ],
   "Rioja Oriental": [
    "rioja",
    "rioja-oriental",
    "garnacha",
    "navarra",
    "regions"
   ],
   "The Rioja Blend": [
    "rioja",
    "blending",
    "tempranillo",
    "graciano",
    "mazuelo"
   ],
   "Oak and Time": [
    "rioja",
    "oak",
    "aging",
    "crianza",
    "reserva"
   ],
   "White Rioja": [
    "rioja",
    "white-wine",
    "viura",
    "tempranillo-blanco"
   ],
   "Rosado and the Modern Rioja": [
    "rioja",
    "rosado",
    "modern",
    "single-vineyard"
   ],
   "The Rest of the Map": [
    "rioja",
    "villages",
    "sonsierra",
    "camino",
    "regions"
   ],
   "Series check": [
    "quiz",
    "rioja",
    "regions"
   ],
   "Selling Rioja": [
    "selling",
    "capstone",
    "rioja"
   ]
  },
  "art-of-blending": {
   "Understanding Blending": [
    "blending",
    "wine-fundamentals",
    "winemaking",
    "wine-history"
   ],
   "What Each Grape Is Hired to Do": [
    "blending",
    "grape-roles",
    "structure",
    "tannin",
    "acidity"
   ],
   "Bordeaux, the Original Blueprint": [
    "bordeaux",
    "cabernet-sauvignon",
    "merlot",
    "cabernet-franc",
    "left-bank",
    "right-bank"
   ],
   "The Rhône Recipe": [
    "rhone",
    "grenache",
    "syrah",
    "mourvedre",
    "gsm",
    "chateauneuf-du-pape"
   ],
   "Champagne and the Blend Across Years": [
    "champagne",
    "assemblage",
    "reserve-wines",
    "non-vintage",
    "blending"
   ],
   "Field Blends and Co-Fermentation": [
    "field-blend",
    "co-fermentation",
    "gemischter-satz",
    "cote-rotie",
    "old-vines"
   ],
   "Blending Lots, Not Just Grapes": [
    "lots",
    "barrels",
    "selection",
    "grand-vin",
    "winemaking"
   ],
   "Single Vineyard Versus Blend": [
    "single-vineyard",
    "terroir",
    "blending",
    "wine-labels"
   ],
   "Reading a Blend at the Table": [
    "tasting",
    "blending",
    "selling-wine",
    "tableside"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling the Blend": [
    "selling-wine",
    "blending",
    "guest-objections",
    "tableside",
    "capstone"
   ]
  },
  "orange-wine": {
   "Understanding Orange Wine": [
    "orange-wine",
    "skin-contact",
    "wine-styles",
    "amber-wine",
    "definition",
    "fourth-color"
   ],
   "Georgia and the Qvevri": [
    "orange-wine",
    "georgia",
    "qvevri",
    "kakheti",
    "amber-wine",
    "unesco",
    "origins"
   ],
   "The Modern Revival": [
    "orange-wine",
    "friuli",
    "gravner",
    "radikon",
    "ribolla-gialla",
    "revival",
    "italy"
   ],
   "How Skin Contact Changes the Glass": [
    "orange-wine",
    "skin-contact",
    "tannin",
    "structure",
    "tasting",
    "texture"
   ],
   "The Spectrum, Light to Deep": [
    "orange-wine",
    "spectrum",
    "maceration",
    "skin-contact",
    "color",
    "tasting"
   ],
   "Grapes That Love Their Skins": [
    "orange-wine",
    "ramato",
    "pinot-grigio",
    "ribolla-gialla",
    "rkatsiteli",
    "gewurztraminer",
    "grapes"
   ],
   "Orange Wine Around the World": [
    "orange-wine",
    "georgia",
    "friuli",
    "california",
    "australia",
    "regions",
    "armenia"
   ],
   "Serving and Pairing": [
    "orange-wine",
    "serving",
    "pairing",
    "temperature",
    "food",
    "glassware"
   ],
   "Series check": [
    "quiz",
    "orange-wine"
   ],
   "Selling Orange Wine": [
    "selling",
    "capstone",
    "orange-wine",
    "tableside",
    "explanation"
   ]
  },
  "rhone-valley": {
   "Understanding the Rhône": [
    "rhone",
    "syrah",
    "grenache",
    "wine-regions",
    "france"
   ],
   "The River, the Wind, and the Stones": [
    "rhone",
    "terroir",
    "mistral",
    "granite",
    "galets"
   ],
   "Côte-Rôtie and Condrieu": [
    "cote-rotie",
    "condrieu",
    "syrah",
    "viognier",
    "northern-rhone"
   ],
   "Hermitage and Crozes-Hermitage": [
    "hermitage",
    "crozes-hermitage",
    "syrah",
    "northern-rhone"
   ],
   "Cornas, Saint-Joseph, and Saint-Péray": [
    "cornas",
    "saint-joseph",
    "saint-peray",
    "syrah",
    "marsanne"
   ],
   "Châteauneuf-du-Pape": [
    "chateauneuf-du-pape",
    "grenache",
    "southern-rhone",
    "galets"
   ],
   "Gigondas and Vacqueyras": [
    "gigondas",
    "vacqueyras",
    "grenache",
    "southern-rhone"
   ],
   "Côtes du Rhône": [
    "cotes-du-rhone",
    "grenache",
    "value-wines",
    "southern-rhone"
   ],
   "Taste and Structure": [
    "tasting",
    "food-pairing",
    "syrah",
    "grenache",
    "service"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling the Rhône": [
    "selling-wine",
    "rhone",
    "food-pairing",
    "tableside",
    "capstone"
   ]
  },
  "grenache": {
   "Understanding Grenache": [
    "grenache",
    "garnacha",
    "red-wine",
    "grape-varieties",
    "origins",
    "mediterranean"
   ],
   "Garnacha, Born in Spain": [
    "garnacha",
    "grenache",
    "spain",
    "aragon",
    "priorat",
    "llicorella",
    "regions"
   ],
   "The Southern Rhône: Grenache in the Blend": [
    "grenache",
    "southern-rhone",
    "gsm",
    "chateauneuf-du-pape",
    "blending",
    "regions"
   ],
   "Cannonau and the Mediterranean": [
    "grenache",
    "cannonau",
    "sardinia",
    "italy",
    "roussillon",
    "mediterranean",
    "regions"
   ],
   "Australia's Old Vines": [
    "grenache",
    "australia",
    "barossa",
    "mclaren-vale",
    "old-vines",
    "gsm",
    "regions"
   ],
   "California and the Rhone Rangers": [
    "grenache",
    "california",
    "rhone-rangers",
    "paso-robles",
    "randall-grahm",
    "regions"
   ],
   "The Family: Blanc, Gris, and Rosé": [
    "grenache",
    "grenache-blanc",
    "grenache-gris",
    "rose",
    "tavel"
   ],
   "Taste and Structure": [
    "grenache",
    "tasting",
    "structure",
    "tannin",
    "acidity",
    "food-pairing"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Grenache": [
    "grenache",
    "selling-wine",
    "capstone",
    "tableside",
    "old-vines"
   ]
  },
  "wine-faults": {
   "Understanding Wine Faults": [
    "wine-faults",
    "recognition",
    "diagnosis",
    "flaw-vs-fault",
    "tasting",
    "winemaking"
   ],
   "Corked: TCA and the Musty Bottle": [
    "wine-faults",
    "tca",
    "cork-taint",
    "musty",
    "closures",
    "recognition"
   ],
   "Oxidation: The Tired Bottle": [
    "wine-faults",
    "oxidation",
    "acetaldehyde",
    "oxygen",
    "by-the-glass",
    "recognition"
   ],
   "Volatile Acidity: Vinegar at the Edges": [
    "wine-faults",
    "volatile-acidity",
    "acetic-acid",
    "ethyl-acetate",
    "spoilage",
    "limits"
   ],
   "Brettanomyces: Barnyard or Character?": [
    "wine-faults",
    "brettanomyces",
    "brett",
    "volatile-phenols",
    "barnyard",
    "character"
   ],
   "Heat Damage and Light Strike": [
    "wine-faults",
    "heat-damage",
    "light-strike",
    "storage",
    "cooked",
    "prevention"
   ],
   "Reduction: The Sulfur Family": [
    "wine-faults",
    "reduction",
    "hydrogen-sulfide",
    "mercaptans",
    "sulfur",
    "aeration"
   ],
   "Refermentation and Other Spoilage": [
    "wine-faults",
    "refermentation",
    "mousiness",
    "spoilage",
    "stability",
    "finish"
   ],
   "Series check": [
    "quiz",
    "wine-faults"
   ],
   "Handling a Faulty Bottle at the Table": [
    "selling",
    "capstone",
    "wine-faults",
    "tableside",
    "recovery",
    "service"
   ]
  },
  "natural-wine": {
   "Understanding Natural Wine": [
    "natural-wine",
    "definition",
    "wine-styles",
    "low-intervention",
    "zero-zero",
    "vin-methode-nature"
   ],
   "Where Natural Wine Came From": [
    "natural-wine",
    "beaujolais",
    "jules-chauvet",
    "gang-of-four",
    "lapierre",
    "paris",
    "history"
   ],
   "From Vineyard to Cellar Door": [
    "natural-wine",
    "harvest",
    "sorting",
    "vineyard",
    "hygiene",
    "low-intervention"
   ],
   "Fermentation and the Sulfur Question": [
    "natural-wine",
    "native-yeast",
    "fermentation",
    "sulfur",
    "sulfites",
    "nothing-added"
   ],
   "Pét-Nat: The Movement's Flagship": [
    "natural-wine",
    "pet-nat",
    "petillant-naturel",
    "ancestral-method",
    "sparkling",
    "limoux"
   ],
   "What Natural Wine Tastes Like": [
    "natural-wine",
    "tasting",
    "haze",
    "sediment",
    "variation",
    "flavor"
   ],
   "The Great Debate": [
    "natural-wine",
    "debate",
    "faults",
    "transparency",
    "criticism",
    "funk"
   ],
   "Buying, Storing, and Serving": [
    "natural-wine",
    "buying",
    "storage",
    "serving",
    "temperature",
    "importers"
   ],
   "Series check": [
    "quiz",
    "natural-wine"
   ],
   "Selling Natural Wine": [
    "selling",
    "capstone",
    "natural-wine",
    "tableside",
    "explanation"
   ]
  },
  "chenin-blanc": {
   "Understanding Chenin Blanc": [
    "chenin-blanc",
    "loire",
    "white-wine",
    "grape-varieties",
    "origins",
    "acidity"
   ],
   "The Loire: Chenin's Home": [
    "chenin-blanc",
    "loire",
    "vouvray",
    "savennieres",
    "anjou",
    "regions"
   ],
   "The Many Styles: Bone Dry to Luscious": [
    "chenin-blanc",
    "styles",
    "sweet-wine",
    "botrytis",
    "sparkling",
    "vouvray"
   ],
   "South Africa: The Second Home": [
    "chenin-blanc",
    "south-africa",
    "steen",
    "swartland",
    "bush-vines",
    "old-vines",
    "regions"
   ],
   "California and the Rest of the World": [
    "chenin-blanc",
    "california",
    "clarksburg",
    "old-vines",
    "regions"
   ],
   "The Acid Spine": [
    "chenin-blanc",
    "acidity",
    "structure",
    "tasting",
    "food-pairing"
   ],
   "Built to Age": [
    "chenin-blanc",
    "aging",
    "vouvray",
    "savennieres",
    "honey"
   ],
   "Taste and Structure": [
    "chenin-blanc",
    "tasting",
    "structure",
    "acidity",
    "food-pairing"
   ],
   "Series check": [
    "quiz",
    "chenin-blanc"
   ],
   "Selling Chenin Blanc": [
    "chenin-blanc",
    "selling",
    "capstone",
    "tableside",
    "sommelier"
   ]
  },
  "pinot-grigio": {
   "Understanding Pinot Grigio": [
    "pinot-grigio",
    "pinot-gris",
    "white-wine",
    "grape-varieties",
    "italy",
    "selling"
   ],
   "One Grape, Two Names": [
    "pinot-grigio",
    "pinot-gris",
    "pinot-noir",
    "mutation",
    "burgundy",
    "origins"
   ],
   "Alto Adige and Friuli: The Serious North": [
    "pinot-grigio",
    "alto-adige",
    "friuli",
    "italy",
    "regions",
    "alpine"
   ],
   "The Veneto: The People's Pour": [
    "pinot-grigio",
    "veneto",
    "delle-venezie",
    "by-the-glass",
    "italy",
    "regions"
   ],
   "Alsace: The Other Pinot Gris": [
    "pinot-gris",
    "alsace",
    "france",
    "noble-grapes",
    "regions"
   ],
   "Oregon: America's Gris": [
    "pinot-gris",
    "oregon",
    "willamette-valley",
    "regions",
    "pioneers"
   ],
   "Ramato: The Copper Wine": [
    "pinot-grigio",
    "ramato",
    "friuli",
    "skin-contact",
    "styles"
   ],
   "Taste and Structure": [
    "pinot-grigio",
    "pinot-gris",
    "tasting",
    "structure",
    "food-pairing"
   ],
   "Series check": [
    "quiz",
    "pinot-grigio"
   ],
   "Selling Pinot Grigio": [
    "pinot-grigio",
    "selling",
    "capstone",
    "tableside",
    "trade-up"
   ]
  },
  "piedmont": {
   "Understanding Piedmont": [
    "piedmont",
    "italy",
    "wine-regions",
    "langhe",
    "nebbiolo"
   ],
   "The Langhe Hills and the Fog": [
    "piedmont",
    "terroir",
    "langhe",
    "nebbiolo",
    "monferrato"
   ],
   "Barolo, the King": [
    "barolo",
    "nebbiolo",
    "piedmont",
    "italy",
    "langhe"
   ],
   "Barbaresco, the Queen": [
    "barbaresco",
    "nebbiolo",
    "piedmont",
    "italy",
    "langhe"
   ],
   "Barbera of Asti and Alba": [
    "barbera",
    "piedmont",
    "italy",
    "monferrato",
    "food-pairing"
   ],
   "Dolcetto, the Daily Glass": [
    "dolcetto",
    "piedmont",
    "italy",
    "langhe"
   ],
   "Arneis and the Roero": [
    "arneis",
    "roero",
    "piedmont",
    "italy",
    "terroir"
   ],
   "Moscato d'Asti": [
    "moscato",
    "piedmont",
    "italy",
    "tasting"
   ],
   "Gavi, the White of the South": [
    "gavi",
    "piedmont",
    "italy",
    "food-pairing"
   ],
   "Taste and Structure": [
    "tasting",
    "food-pairing",
    "piedmont",
    "nebbiolo",
    "terroir"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Piedmont": [
    "selling",
    "capstone",
    "piedmont",
    "food-pairing",
    "nebbiolo"
   ]
  },
  "mosel": {
   "Understanding the Mosel": [
    "mosel",
    "germany",
    "riesling",
    "wine-regions",
    "terroir"
   ],
   "Slate, Stone, and Impossible Slopes": [
    "mosel",
    "slate",
    "terroir",
    "steep-slopes"
   ],
   "Bernkastel and Piesport": [
    "mosel",
    "germany",
    "riesling",
    "wine-regions"
   ],
   "The Sundial Villages: Wehlen, Ürzig, Erden": [
    "mosel",
    "riesling",
    "slate",
    "wine-regions"
   ],
   "Saar and Ruwer: The Cool Tributaries": [
    "mosel",
    "saar",
    "ruwer",
    "riesling"
   ],
   "Sweetness, Decoded": [
    "mosel",
    "riesling",
    "pradikat",
    "kabinett",
    "off-dry"
   ],
   "The Balance: Acid, Sugar, and Light": [
    "mosel",
    "riesling",
    "kabinett",
    "tasting",
    "off-dry"
   ],
   "Taste and Structure": [
    "mosel",
    "tasting",
    "food-pairing",
    "riesling"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling the Mosel": [
    "mosel",
    "selling",
    "capstone",
    "food-pairing",
    "kabinett"
   ]
  },
  "cabernet-franc": {
   "Understanding Cabernet Franc": [
    "cabernet-franc",
    "cabernet-sauvignon",
    "origins",
    "dna",
    "red-wine",
    "grape-varieties"
   ],
   "The Loire: Its Solo Stage": [
    "cabernet-franc",
    "loire",
    "chinon",
    "bourgueil",
    "saumur",
    "limestone",
    "regions"
   ],
   "Saint-Émilion and Cheval Blanc": [
    "cabernet-franc",
    "saint-emilion",
    "right-bank",
    "bordeaux",
    "clay",
    "regions"
   ],
   "The Blender's Craft": [
    "cabernet-franc",
    "blending",
    "bordeaux",
    "left-bank",
    "right-bank",
    "grape-roles"
   ],
   "Virginia and the Finger Lakes": [
    "cabernet-franc",
    "virginia",
    "finger-lakes",
    "climate",
    "regions",
    "early-ripening"
   ],
   "The Green Edge: Pyrazines": [
    "cabernet-franc",
    "pyrazines",
    "aroma",
    "ripening",
    "climate"
   ],
   "Cool Elegance, Warm Plush": [
    "cabernet-franc",
    "climate",
    "styles",
    "loire",
    "virginia",
    "tasting"
   ],
   "Taste and Structure": [
    "cabernet-franc",
    "tasting",
    "structure",
    "acidity",
    "tannin",
    "food-pairing"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Cabernet Franc": [
    "cabernet-franc",
    "selling-wine",
    "capstone",
    "tableside",
    "food-pairing"
   ]
  },
  "malbec": {
   "Understanding Malbec": [
    "malbec",
    "cahors",
    "argentina",
    "origins",
    "red-wine",
    "grape-varieties"
   ],
   "Cahors: The Black Wine": [
    "malbec",
    "cahors",
    "france",
    "history",
    "limestone",
    "regions"
   ],
   "The Crossing to Argentina": [
    "malbec",
    "argentina",
    "mendoza",
    "history",
    "regions"
   ],
   "Altitude: The Flavor Engine": [
    "malbec",
    "altitude",
    "mendoza",
    "argentina",
    "climate",
    "tannin"
   ],
   "The Inky Style and Its Tannins": [
    "malbec",
    "tannin",
    "color",
    "aroma",
    "styles"
   ],
   "Salta: The Extreme Heights": [
    "malbec",
    "salta",
    "altitude",
    "argentina",
    "regions"
   ],
   "Cahors vs Mendoza: The Two Faces": [
    "malbec",
    "cahors",
    "mendoza",
    "styles",
    "tasting"
   ],
   "Taste and Structure": [
    "malbec",
    "tasting",
    "structure",
    "tannin",
    "acidity",
    "food-pairing"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Malbec": [
    "malbec",
    "selling-wine",
    "capstone",
    "tableside",
    "steakhouse",
    "value"
   ]
  },
  "veneto": {
   "Understanding Veneto": [
    "veneto",
    "italy",
    "wine-regions",
    "verona",
    "lake-garda"
   ],
   "Valpolicella, the Valley of Many Cellars": [
    "valpolicella",
    "corvina",
    "veneto",
    "italy",
    "ripasso"
   ],
   "Amarone and the Drying Loft": [
    "amarone",
    "appassimento",
    "valpolicella",
    "corvina",
    "veneto"
   ],
   "Soave, the White of the Hills": [
    "soave",
    "garganega",
    "veneto",
    "italy",
    "classico"
   ],
   "Prosecco Country": [
    "prosecco",
    "glera",
    "veneto",
    "italy",
    "sparkling"
   ],
   "Bardolino and Lake Garda": [
    "bardolino",
    "lake-garda",
    "corvina",
    "veneto",
    "rose"
   ],
   "Lugana, the Lake's White": [
    "lugana",
    "turbiana",
    "lake-garda",
    "veneto",
    "italy"
   ],
   "The Venetian Table": [
    "venice",
    "cicchetti",
    "spritz",
    "veneto",
    "aperitivo"
   ],
   "Taste and Structure": [
    "tasting",
    "structure",
    "veneto",
    "valpolicella",
    "soave"
   ],
   "Series check": [
    "quiz",
    "veneto"
   ],
   "Selling Veneto": [
    "selling",
    "capstone",
    "veneto",
    "italy"
   ]
  },
  "douro-valley": {
   "Understanding the Douro": [
    "douro",
    "portugal",
    "wine-regions",
    "port",
    "river"
   ],
   "Schist, Terraces, and Patamares": [
    "douro",
    "terroir",
    "schist",
    "terraces",
    "portugal"
   ],
   "Three Zones, Three Accents": [
    "douro",
    "portugal",
    "pinhao",
    "subzones"
   ],
   "The Grapes of the Douro": [
    "douro",
    "touriga-nacional",
    "portugal",
    "old-vines",
    "field-blend"
   ],
   "Quintas and the Harvest": [
    "douro",
    "quintas",
    "harvest",
    "portugal",
    "lagares"
   ],
   "Port in Passing": [
    "port",
    "douro",
    "fortified",
    "tawny",
    "portugal"
   ],
   "The Table Wine Turn": [
    "douro",
    "table-wine",
    "douro-boys",
    "portugal",
    "barca-velha"
   ],
   "Taste and Structure": [
    "tasting",
    "structure",
    "douro",
    "portugal"
   ],
   "Series check": [
    "quiz",
    "douro"
   ],
   "Selling the Douro": [
    "selling",
    "capstone",
    "douro",
    "portugal"
   ]
  },

  "barossa-valley": {
   "Understanding the Barossa": [
    "barossa",
    "australia",
    "wine-regions",
    "old-vines",
    "eden-valley"
   ],
   "Old Vines and the German Settlers": [
    "barossa",
    "old-vines",
    "history",
    "australia",
    "settlers"
   ],
   "The Valley Floor": [
    "barossa",
    "barossa-valley",
    "terroir",
    "australia",
    "shiraz"
   ],
   "Eden Valley, the High Country": [
    "eden-valley",
    "barossa",
    "riesling",
    "australia",
    "altitude"
   ],
   "Shiraz from the Place Side": [
    "shiraz",
    "barossa",
    "old-vines",
    "australia"
   ],
   "GSM, the Barossa Blend": [
    "gsm",
    "grenache",
    "barossa",
    "blends",
    "old-vines"
   ],
   "Cabernet and the Whites": [
    "cabernet-sauvignon",
    "semillon",
    "barossa",
    "blends",
    "australia"
   ],
   "Fortified Roots": [
    "fortified",
    "tawny",
    "barossa",
    "australia",
    "seppeltsfield"
   ],
   "Series check": [
    "quiz",
    "barossa"
   ],
   "Selling the Barossa": [
    "selling",
    "capstone",
    "barossa",
    "australia"
   ]
  },
  "zinfandel": {
   "The Identity Story": [
    "zinfandel",
    "primitivo",
    "crljenak kastelanski",
    "dna",
    "carole meredith",
    "croatia",
    "history"
   ],
   "Old Vines and Field Blends": [
    "old vines",
    "field blend",
    "petite sirah",
    "carignane",
    "geyserville",
    "seghesio"
   ],
   "Dry Creek Valley": [
    "dry creek valley",
    "sonoma",
    "old vines",
    "black pepper",
    "benchland"
   ],
   "Lodi, the Old Vine Capital": [
    "lodi",
    "old vines",
    "tokay soil",
    "mokelumne river",
    "jessie's grove"
   ],
   "Paso Robles and the Westside": [
    "paso robles",
    "dusi vineyard",
    "templeton gap",
    "limestone",
    "westside"
   ],
   "Primitivo in Puglia": [
    "primitivo",
    "puglia",
    "manduria",
    "gioia del colle",
    "italy"
   ],
   "White Zinfandel, Honestly": [
    "white zinfandel",
    "sutter home",
    "bob trinchero",
    "deaver vineyard",
    "rose"
   ],
   "Ripeness, Alcohol, and the Table": [
    "alcohol",
    "ripeness",
    "pairing",
    "barbecue",
    "thanksgiving",
    "spice"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Zinfandel": [
    "selling",
    "by the glass",
    "value",
    "storytelling"
   ]
  },
  "marlborough": {
   "Understanding Marlborough": [
    "marlborough",
    "new-zealand",
    "sauvignon-blanc",
    "regions",
    "climate",
    "soils"
   ],
   "Wairau Valley": [
    "marlborough",
    "wairau",
    "new-zealand",
    "river",
    "soils",
    "regions"
   ],
   "Awatere Valley": [
    "marlborough",
    "awatere",
    "new-zealand",
    "climate",
    "regions"
   ],
   "Southern Valleys": [
    "marlborough",
    "southern-valleys",
    "new-zealand",
    "clay",
    "pinot-noir",
    "regions"
   ],
   "The Sauvignon Style, Explained by Place": [
    "marlborough",
    "sauvignon-blanc",
    "styles",
    "thiols",
    "tasting"
   ],
   "Pinot Noir and Chardonnay": [
    "marlborough",
    "pinot-noir",
    "chardonnay",
    "pinot-gris",
    "riesling",
    "new-zealand"
   ],
   "The Sparkling Side": [
    "marlborough",
    "sparkling",
    "sparkling-wine",
    "chardonnay",
    "pinot-noir",
    "new-zealand"
   ],
   "Reading the Label": [
    "marlborough",
    "labels",
    "wine-labels",
    "appellations",
    "screwcap"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Marlborough": [
    "marlborough",
    "selling-wine",
    "capstone",
    "tableside",
    "food-pairing"
   ]
  },
  "gamay": {
   "Understanding Gamay": [
    "gamay",
    "beaujolais",
    "dna",
    "origins",
    "red-wine",
    "grape-varieties"
   ],
   "Nouveau, Villages, Crus: The Three Shelves": [
    "gamay",
    "beaujolais",
    "nouveau",
    "villages",
    "cru-beaujolais",
    "maceration"
   ],
   "The Light Crus: Perfume and Lift": [
    "gamay",
    "beaujolais",
    "cru-beaujolais",
    "fleurie",
    "chilling",
    "light-reds"
   ],
   "The Firm Crus: Structure and Patience": [
    "gamay",
    "beaujolais",
    "cru-beaujolais",
    "morgon",
    "granite",
    "age"
   ],
   "Gamay Beyond Beaujolais": [
    "gamay",
    "loire",
    "switzerland",
    "oregon",
    "willamette-valley",
    "regions"
   ],
   "Taste and Structure": [
    "gamay",
    "tasting",
    "structure",
    "acidity",
    "tannin",
    "food-pairing"
   ],
   "At the Table: Food and the Chill": [
    "gamay",
    "food-pairing",
    "serving-temperature",
    "chilling",
    "tableside"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Gamay": [
    "gamay",
    "selling-wine",
    "capstone",
    "tableside",
    "food-pairing"
   ]
  },
  "mendoza": {
   "Understanding Mendoza": [
    "mendoza",
    "argentina",
    "altitude",
    "andes",
    "wine-regions"
   ],
   "Water in the Desert": [
    "mendoza",
    "argentina",
    "irrigation",
    "rivers",
    "water"
   ],
   "Luján de Cuyo: The First Zone": [
    "mendoza",
    "lujan-de-cuyo",
    "malbec",
    "old-vines",
    "doc"
   ],
   "Maipú: The Warm Neighbor": [
    "mendoza",
    "maipu",
    "heritage",
    "value",
    "wine-regions"
   ],
   "The Uco Valley": [
    "mendoza",
    "uco-valley",
    "altitude",
    "argentina",
    "wine-regions"
   ],
   "Three Districts of the Uco": [
    "mendoza",
    "uco-valley",
    "gualtallary",
    "paraje-altamira",
    "san-pablo"
   ],
   "Malbec from the Place Side": [
    "mendoza",
    "malbec",
    "altitude",
    "terroir",
    "wine-regions"
   ],
   "Cabernet, Franc, and the Whites": [
    "mendoza",
    "cabernet-franc",
    "cabernet-sauvignon",
    "chardonnay",
    "semillon"
   ],
   "Reading the Label": [
    "mendoza",
    "label",
    "argentina",
    "aging",
    "wine-regions"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Mendoza": [
    "mendoza",
    "selling-wine",
    "capstone",
    "tableside",
    "altitude"
   ]
  },
  "gewurztraminer": {
   "Understanding Gewürztraminer": [
    "gewurztraminer",
    "traminer",
    "origins",
    "white-wine",
    "grape-varieties"
   ],
   "The Aroma Nobody Mistakes": [
    "gewurztraminer",
    "aroma",
    "lychee",
    "tasting",
    "structure"
   ],
   "Alsace: The Grape at Home": [
    "gewurztraminer",
    "alsace",
    "grand-cru",
    "france",
    "white-wine"
   ],
   "Dry or Sweet: Reading the Bottle": [
    "gewurztraminer",
    "alsace",
    "label",
    "sweetness",
    "buying"
   ],
   "Alto Adige and the Wider World": [
    "gewurztraminer",
    "alto-adige",
    "new-zealand",
    "washington",
    "regions"
   ],
   "At the Table: Spice Meets Its Match": [
    "gewurztraminer",
    "food-pairing",
    "spice",
    "asian-food",
    "tableside"
   ],
   "Serving Gewürztraminer": [
    "gewurztraminer",
    "serving-temperature",
    "glassware",
    "tableside",
    "white-wine"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Gewürztraminer": [
    "gewurztraminer",
    "selling-wine",
    "capstone",
    "tableside",
    "alsace"
   ]
  },
  "ribera-del-duero": {
   "Understanding Ribera del Duero": [
    "ribera-del-duero",
    "spain",
    "wine-regions",
    "duero",
    "altitude"
   ],
   "The River Corridor": [
    "ribera-del-duero",
    "duero",
    "golden-mile",
    "penafiel",
    "aranda"
   ],
   "Tinto Fino from the Place Side": [
    "tinto-fino",
    "tempranillo",
    "ribera-del-duero",
    "old-vines",
    "spain"
   ],
   "The Aging Words, Ribera Style": [
    "ribera-del-duero",
    "roble",
    "crianza",
    "aging",
    "labels"
   ],
   "The Famous Names": [
    "ribera-del-duero",
    "vega-sicilia",
    "pingus",
    "pesquera",
    "protos"
   ],
   "Ribera vs Rioja at the Table": [
    "ribera-del-duero",
    "rioja",
    "comparison",
    "tempranillo",
    "selling"
   ],
   "Reading the Label": [
    "ribera-del-duero",
    "labels",
    "spain",
    "back-label"
   ],
   "Series check": [
    "quiz",
    "ribera-del-duero"
   ],
   "Selling Ribera del Duero": [
    "selling",
    "capstone",
    "ribera-del-duero",
    "spain"
   ]
  },
  "albarino": {
   "Understanding Albariño": [
    "albarino",
    "galicia",
    "white-grapes",
    "rias-baixas",
    "aromatics"
   ],
   "Rías Baixas, the Atlantic Home": [
    "rias-baixas",
    "galicia",
    "albarino",
    "atlantic",
    "cooperatives"
   ],
   "Granite and Sea Air": [
    "albarino",
    "granite",
    "parral",
    "terroir",
    "rias-baixas"
   ],
   "The Five Subzones": [
    "rias-baixas",
    "subzones",
    "val-do-salnes",
    "o-rosal",
    "albarino"
   ],
   "Alvarinho Across the Border": [
    "alvarinho",
    "vinho-verde",
    "portugal",
    "moncao-e-melgaco"
   ],
   "Lees and Time": [
    "albarino",
    "lees",
    "sobre-lias",
    "aging",
    "styles"
   ],
   "Seafood and the Serve": [
    "albarino",
    "seafood",
    "pairing",
    "serving"
   ],
   "Series check": [
    "quiz",
    "albarino"
   ],
   "Selling Albariño": [
    "selling",
    "capstone",
    "albarino",
    "seafood"
   ]
  },
  "tokaj": {
   "Understanding Tokaj": [
    "tokaj",
    "hungary",
    "botrytis",
    "rivers",
    "wine-regions"
   ],
   "Furmint and Hárslevelű": [
    "tokaj",
    "furmint",
    "harslevelu",
    "hungary",
    "grapes"
   ],
   "Dry Tokaj": [
    "tokaj",
    "furmint",
    "dry-wine",
    "hungary",
    "wine-regions"
   ],
   "Noble Rot, Tokaj Style": [
    "tokaj",
    "botrytis",
    "aszu",
    "harvest",
    "cellars"
   ],
   "Aszú and the Puttonyos Scale": [
    "tokaj",
    "aszu",
    "puttonyos",
    "sweet-wine",
    "label"
   ],
   "Szamorodni and Late Harvest": [
    "tokaj",
    "szamorodni",
    "late-harvest",
    "sweet-wine",
    "hungary"
   ],
   "Reading the Label": [
    "tokaj",
    "label",
    "aszu",
    "hungary",
    "wine-regions"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Tokaj": [
    "tokaj",
    "selling-wine",
    "capstone",
    "tableside",
    "aszu"
   ]
  },
  "gruner-veltliner": {
   "Austria's Own Grape": [
    "gruner-veltliner",
    "austria",
    "grapes",
    "weinviertel"
   ],
   "The Pepper Signature": [
    "gruner-veltliner",
    "austria",
    "pepper",
    "tasting"
   ],
   "The Wachau Terraces": [
    "gruner-veltliner",
    "wachau",
    "danube",
    "terraces",
    "austria"
   ],
   "Kamptal and Kremstal": [
    "gruner-veltliner",
    "kamptal",
    "kremstal",
    "dac",
    "austria"
   ],
   "Three Words on a Wachau Label": [
    "gruner-veltliner",
    "wachau",
    "label",
    "smaragd",
    "federspiel"
   ],
   "The Vegetable Test": [
    "gruner-veltliner",
    "pairing",
    "vegetables",
    "serving",
    "austria"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Grüner Veltliner": [
    "gruner-veltliner",
    "selling-wine",
    "capstone",
    "tableside",
    "austria"
   ]
  },
  "stellenbosch": {
   "Understanding Stellenbosch": [
    "stellenbosch",
    "south-africa",
    "wine-regions",
    "coastal-region",
    "cape-town"
   ],
   "The Wards": [
    "stellenbosch",
    "wards",
    "simonsberg",
    "polkadraai-hills",
    "banghoek"
   ],
   "Cabernet and the Bordeaux Blends": [
    "stellenbosch",
    "cabernet-sauvignon",
    "bordeaux-blends",
    "kanonkop",
    "meerlust"
   ],
   "Pinotage": [
    "stellenbosch",
    "pinotage",
    "south-africa",
    "kanonkop",
    "perold"
   ],
   "The Whites": [
    "stellenbosch",
    "sauvignon-blanc",
    "chardonnay",
    "whites",
    "south-africa"
   ],
   "Old Vines and the Modern Reset": [
    "stellenbosch",
    "old-vines",
    "heritage",
    "old-vine-project"
   ],
   "Reading the Label": [
    "stellenbosch",
    "wine-of-origin",
    "label",
    "south-africa",
    "wards"
   ],
   "Series check": [
    "quiz",
    "stellenbosch"
   ],
   "Selling Stellenbosch": [
    "selling",
    "capstone",
    "stellenbosch",
    "tableside"
   ]
  },
  "sweet-wine": {
   "Understanding Sweet Wine": [
    "sweet-wine",
    "residual-sugar",
    "wine-styles",
    "sweetness",
    "moscato-d-asti"
   ],
   "Botrytis, the Noble Rot": [
    "sweet-wine",
    "botrytis",
    "noble-rot",
    "sauternes",
    "bordeaux"
   ],
   "Late Harvest": [
    "sweet-wine",
    "late-harvest",
    "spatlese",
    "auslese",
    "alsace",
    "riesling"
   ],
   "Dried Grapes": [
    "sweet-wine",
    "appassimento",
    "passito",
    "recioto",
    "vin-santo",
    "italy"
   ],
   "Icewine": [
    "sweet-wine",
    "icewine",
    "eiswein",
    "canada",
    "vqa"
   ],
   "The Classic Names": [
    "sweet-wine",
    "sauternes",
    "classics",
    "wine-styles",
    "names"
   ],
   "Balance and Acid": [
    "sweet-wine",
    "acidity",
    "balance",
    "serving",
    "temperature"
   ],
   "Series check": [
    "quiz",
    "sweet-wine"
   ],
   "Selling Sweet Wine": [
    "selling",
    "capstone",
    "sweet-wine",
    "half-bottle",
    "tableside"
   ]
  },
  "pairing-with-italian-food": {
   "The Italian Table": [
    "pairing-with-italian-food",
    "italian-food",
    "pairing",
    "olive-oil",
    "italy"
   ],
   "Pasta Is a Sauce Problem": [
    "pairing-with-italian-food",
    "pasta",
    "sauce",
    "pairing",
    "italy"
   ],
   "Tomato Changes Everything": [
    "pairing-with-italian-food",
    "tomato",
    "barbera",
    "chianti",
    "acid",
    "pairing"
   ],
   "Pizza Night": [
    "pairing-with-italian-food",
    "pizza",
    "lambrusco",
    "prosecco",
    "pairing"
   ],
   "The Rich North": [
    "pairing-with-italian-food",
    "risotto",
    "nebbiolo",
    "barolo",
    "polenta",
    "pairing"
   ],
   "From the Grill": [
    "pairing-with-italian-food",
    "grill",
    "chianti",
    "brunello",
    "osso-buco",
    "pairing"
   ],
   "Italian Seafood": [
    "pairing-with-italian-food",
    "seafood",
    "vermentino",
    "verdicchio",
    "fritto-misto",
    "pairing"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Sell the Italian Table": [
    "pairing-with-italian-food",
    "selling-wine",
    "capstone",
    "tableside",
    "italy"
   ]
  },
  "pairing-with-french-food": {
   "Sauce Is the Dish": [
    "pairing-with-french-food",
    "french-food",
    "pairing",
    "sauce"
   ],
   "Cooked in Wine": [
    "pairing-with-french-food",
    "french-food",
    "burgundy",
    "pairing",
    "braise"
   ],
   "The Bordeaux Table": [
    "pairing-with-french-food",
    "french-food",
    "bordeaux",
    "lamb",
    "duck"
   ],
   "The Loire Garden": [
    "pairing-with-french-food",
    "french-food",
    "loire",
    "goat-cheese",
    "pairing"
   ],
   "The Rich East": [
    "pairing-with-french-food",
    "french-food",
    "alsace",
    "riesling",
    "pairing"
   ],
   "The Sunny South": [
    "pairing-with-french-food",
    "french-food",
    "provence",
    "rose",
    "pairing"
   ],
   "The Hard Cases": [
    "pairing-with-french-food",
    "french-food",
    "pairing",
    "vegetables",
    "cheese"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Sell the French Table": [
    "pairing-with-french-food",
    "french-food",
    "selling-wine",
    "capstone",
    "tableside"
   ]
  },
  "pairing-with-japanese-food": {
   "Delicacy Is the Rule": [
    "pairing-with-japanese-food",
    "japanese-food",
    "pairing",
    "umami",
    "dashi"
   ],
   "Sushi, Fish by Fish": [
    "pairing-with-japanese-food",
    "sushi",
    "nigiri",
    "pairing",
    "japanese-food"
   ],
   "Sashimi, Pure and Cold": [
    "pairing-with-japanese-food",
    "sashimi",
    "pairing",
    "japanese-food"
   ],
   "The Roll Canon": [
    "pairing-with-japanese-food",
    "sushi",
    "rolls",
    "pairing",
    "japanese-food"
   ],
   "Fried and Crisp": [
    "pairing-with-japanese-food",
    "tempura",
    "katsu",
    "pairing",
    "japanese-food"
   ],
   "Off the Grill": [
    "pairing-with-japanese-food",
    "yakitori",
    "robata",
    "pairing",
    "japanese-food"
   ],
   "Noodles and Broths": [
    "pairing-with-japanese-food",
    "ramen",
    "soba",
    "shabu-shabu",
    "pairing"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Sell the Japanese Table": [
    "pairing-with-japanese-food",
    "selling-wine",
    "capstone",
    "tableside",
    "japanese-food"
   ]
  },
  "pairing-with-mexican-food": {
   "The Flavor Logic of the Mexican Table": [
    "pairing-with-mexican-food",
    "mexican-food",
    "pairing",
    "flavor-logic",
    "lime"
   ],
   "Tacos: Al Pastor and Baja Fish": [
    "pairing-with-mexican-food",
    "mexican-food",
    "tacos",
    "al-pastor",
    "fish-tacos"
   ],
   "Moles: The Deep Sauces": [
    "pairing-with-mexican-food",
    "mexican-food",
    "mole",
    "puebla",
    "oaxaca"
   ],
   "Ceviche and Aguachile": [
    "pairing-with-mexican-food",
    "mexican-food",
    "ceviche",
    "aguachile",
    "seafood"
   ],
   "The Slow Dishes: Birria, Pozole, Nogada": [
    "pairing-with-mexican-food",
    "mexican-food",
    "birria",
    "pozole",
    "chiles-en-nogada"
   ],
   "The Hard Cases": [
    "pairing-with-mexican-food",
    "mexican-food",
    "salsa",
    "queso-fundido",
    "elotes"
   ],
   "Reading the Guest's Order": [
    "pairing-with-mexican-food",
    "mexican-food",
    "pairing",
    "tableside",
    "mixed-table"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Wine with Mexican Food": [
    "pairing-with-mexican-food",
    "selling-wine",
    "capstone",
    "tableside",
    "mexican-food"
   ]
  },
  "pairing-with-chinese-food": {
   "One Cuisine, Many Kitchens": [
    "pairing-with-chinese-food",
    "chinese-food",
    "pairing",
    "regions",
    "balance"
   ],
   "Cantonese: Dim Sum and Delicate Seafood": [
    "pairing-with-chinese-food",
    "cantonese",
    "dim-sum",
    "seafood",
    "sparkling"
   ],
   "Sichuan: Mala and the Dishes That Bite Back": [
    "pairing-with-chinese-food",
    "sichuan",
    "mala",
    "chili",
    "riesling"
   ],
   "Peking Duck and the Rich Roasts": [
    "pairing-with-chinese-food",
    "peking-duck",
    "roasts",
    "pinot-noir",
    "sparkling"
   ],
   "Shanghai: Sweet, Savory, and Slow": [
    "pairing-with-chinese-food",
    "shanghai",
    "xiaolongbao",
    "red-braising",
    "riesling"
   ],
   "Hot Pot and the Shared Table": [
    "pairing-with-chinese-food",
    "hot-pot",
    "chongqing",
    "sharing",
    "riesling"
   ],
   "One Bottle, Six Dishes": [
    "pairing-with-chinese-food",
    "family-style",
    "tea",
    "baijiu",
    "tableside"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Wine with Chinese Food": [
    "pairing-with-chinese-food",
    "selling-wine",
    "capstone",
    "tableside",
    "chinese-food"
   ]
  },
  "pairing-with-indian-food": {
   "Heat Is Only One Note": [
    "pairing-with-indian-food",
    "indian-food",
    "pairing",
    "heat",
    "spice"
   ],
   "From the Tandoor": [
    "pairing-with-indian-food",
    "indian-food",
    "tandoor",
    "pairing",
    "sparkling"
   ],
   "The Creamy Tomato Curries": [
    "pairing-with-indian-food",
    "indian-food",
    "curry",
    "riesling",
    "gewurztraminer"
   ],
   "Biryani and the Rice Dishes": [
    "pairing-with-indian-food",
    "indian-food",
    "biryani",
    "pairing",
    "riesling"
   ],
   "The South: Dosa, Coconut, and Tamarind": [
    "pairing-with-indian-food",
    "indian-food",
    "dosa",
    "pairing",
    "tamarind"
   ],
   "The Vegetarian Table": [
    "pairing-with-indian-food",
    "indian-food",
    "vegetarian",
    "chaat",
    "pairing"
   ],
   "The Hard Cases": [
    "pairing-with-indian-food",
    "indian-food",
    "heat",
    "pairing",
    "tableside"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Wine with Indian Food": [
    "pairing-with-indian-food",
    "selling-wine",
    "capstone",
    "tableside",
    "indian-food"
   ]
  },
  "pairing-with-spicy-cuisines": {
   "Heat Is an Ingredient": [
    "pairing-with-spicy-cuisines",
    "spicy-food",
    "capsaicin",
    "heat",
    "pairing"
   ],
   "Capsaicin and Alcohol": [
    "pairing-with-spicy-cuisines",
    "capsaicin",
    "alcohol",
    "sparkling",
    "pairing"
   ],
   "Sugar as a Tool": [
    "pairing-with-spicy-cuisines",
    "residual-sugar",
    "riesling",
    "off-dry",
    "pairing"
   ],
   "Tannin Turns Bitter": [
    "pairing-with-spicy-cuisines",
    "tannin",
    "red-wine",
    "capsaicin",
    "pairing"
   ],
   "Whites That Work": [
    "pairing-with-spicy-cuisines",
    "white-wine",
    "riesling",
    "gewurztraminer",
    "pairing"
   ],
   "Reds That Survive": [
    "pairing-with-spicy-cuisines",
    "red-wine",
    "gamay",
    "lambrusco",
    "pairing"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling the Spicy Table": [
    "pairing-with-spicy-cuisines",
    "selling-wine",
    "capstone",
    "tableside",
    "spicy-food"
   ]
  },
  "pairing-with-seafood": {
   "Why Seafood Is Its Own Problem": [
    "pairing-with-seafood",
    "seafood",
    "fish",
    "iron",
    "pairing"
   ],
   "The Raw Bar": [
    "pairing-with-seafood",
    "oysters",
    "raw-bar",
    "muscadet",
    "chablis",
    "pairing"
   ],
   "Lean White Fish": [
    "pairing-with-seafood",
    "white-fish",
    "branzino",
    "albarino",
    "pairing"
   ],
   "Oily Fish": [
    "pairing-with-seafood",
    "salmon",
    "oily-fish",
    "rose",
    "pairing"
   ],
   "Shellfish and Butter": [
    "pairing-with-seafood",
    "shellfish",
    "shrimp",
    "butter",
    "chardonnay",
    "pairing"
   ],
   "The Red-Wine Exceptions": [
    "pairing-with-seafood",
    "tuna",
    "pinot-noir",
    "red-wine",
    "pairing"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling the Seafood Course": [
    "pairing-with-seafood",
    "selling-wine",
    "capstone",
    "tableside",
    "seafood"
   ]
  },
  "cheese-and-charcuterie": {
   "The Board, Not the Country": [
    "cheese-and-charcuterie",
    "cheese",
    "charcuterie",
    "pairing",
    "boards"
   ],
   "The Cheese Families": [
    "cheese-and-charcuterie",
    "cheese",
    "pairing",
    "goat-cheese",
    "aging"
   ],
   "Bloomy and Washed Rinds": [
    "cheese-and-charcuterie",
    "brie",
    "washed-rind",
    "sparkling-wine",
    "pairing"
   ],
   "Hard and Aged": [
    "cheese-and-charcuterie",
    "parmesan",
    "aged-cheese",
    "tannin",
    "pairing"
   ],
   "Blue Cheese": [
    "cheese-and-charcuterie",
    "blue-cheese",
    "sweet-wine",
    "salt",
    "pairing"
   ],
   "Cured Meats": [
    "cheese-and-charcuterie",
    "charcuterie",
    "prosciutto",
    "salami",
    "rose",
    "pairing"
   ],
   "Building the Board": [
    "cheese-and-charcuterie",
    "boards",
    "pairing",
    "service",
    "portions"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling the Board": [
    "cheese-and-charcuterie",
    "selling-wine",
    "capstone",
    "tableside",
    "boards"
   ]
  },
  "pairing-with-dessert": {
   "The Sweeter-Than Rule": [
    "pairing-with-dessert",
    "dessert",
    "sweet-wine",
    "pairing",
    "sweetness"
   ],
   "Fruit Desserts": [
    "pairing-with-dessert",
    "dessert",
    "fruit",
    "moscato",
    "riesling",
    "pairing"
   ],
   "Chocolate": [
    "pairing-with-dessert",
    "dessert",
    "chocolate",
    "port",
    "banyuls",
    "pairing"
   ],
   "Caramel and Nuts": [
    "pairing-with-dessert",
    "dessert",
    "caramel",
    "tawny-port",
    "madeira",
    "pairing"
   ],
   "Coffee and Digestifs": [
    "pairing-with-dessert",
    "dessert",
    "coffee",
    "digestif",
    "amaro",
    "pairing"
   ],
   "The Half-Bottle Close": [
    "pairing-with-dessert",
    "dessert",
    "half-bottle",
    "selling-wine",
    "pairing"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling Dessert Wine": [
    "pairing-with-dessert",
    "selling-wine",
    "capstone",
    "tableside",
    "dessert"
   ]
  },
  "selling-wine-by-budget": {
   "Hearing the Number": [
    "selling-wine-by-budget",
    "selling-wine",
    "budget",
    "listening",
    "tableside"
   ],
   "Anchoring Without Awkward": [
    "selling-wine-by-budget",
    "selling-wine",
    "anchoring",
    "budget",
    "wine-list"
   ],
   "The Good-Better-Best Ladder": [
    "selling-wine-by-budget",
    "selling-wine",
    "ladder",
    "recommendation",
    "budget"
   ],
   "By the Glass as a Budget Tool": [
    "selling-wine-by-budget",
    "selling-wine",
    "by-the-glass",
    "budget",
    "tableside"
   ],
   "The Step-Up That Feels Like Value": [
    "selling-wine-by-budget",
    "selling-wine",
    "step-up",
    "trust",
    "budget"
   ],
   "The Small-Budget Guest": [
    "selling-wine-by-budget",
    "selling-wine",
    "budget",
    "hospitality",
    "regulars"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Selling at Every Budget": [
    "selling-wine-by-budget",
    "selling-wine",
    "capstone",
    "tableside",
    "budget"
   ]
  },
  "organic-and-biodynamic": {
   "Farming First": [
    "organic-and-biodynamic",
    "farming",
    "vineyard",
    "organic"
   ],
   "Organic in the Vineyard": [
    "organic-and-biodynamic",
    "organic",
    "certification",
    "copper",
    "sulfur",
    "cover-crops"
   ],
   "Two Rulebooks": [
    "organic-and-biodynamic",
    "organic",
    "usda",
    "eu",
    "sulfites",
    "label"
   ],
   "Reading the Label": [
    "organic-and-biodynamic",
    "label",
    "certification",
    "demeter",
    "biodyvin",
    "ecocert"
   ],
   "Biodynamics: The Farm as an Organism": [
    "organic-and-biodynamic",
    "biodynamic",
    "steiner",
    "demeter",
    "farm"
   ],
   "The Preparations and the Calendar": [
    "organic-and-biodynamic",
    "biodynamic",
    "preparations",
    "calendar",
    "maria-thun"
   ],
   "Does It Taste Different?": [
    "organic-and-biodynamic",
    "tasting",
    "biodynamic",
    "estates"
   ],
   "Series check": [
    "quiz",
    "review"
   ],
   "Sell It at the Table": [
    "organic-and-biodynamic",
    "selling-wine",
    "capstone",
    "tableside",
    "sulfites"
   ]
  },
};
