// Lesson tags — the metadata layer (Elias, 2026-12-15).
//
// Every lesson carries tags[]: identifiers that say what the lesson is
// ABOUT, independent of which course it lives in. Future homepage rows
// are tag queries, not hand-built lists: "Wines from Alsace" = every
// lesson tagged `alsace`, wherever it lives. Search matches tags too.
//
// Two layers, merged in catalog.js (series builder):
//   base tags     derived automatically — category slug + module slug
//                 (e.g. 'wine-styles', 'the-homes'). Never hand-write
//                 these; explicit tags carry the subject itself.
//   explicit tags the topic tags below, keyed by course id, then lesson
//                 title. Region, grape, method, skill — the words a
//                 future row or a search would use.
//
// Naming rules (see design/DESIGN-SYSTEM.md "Lesson tags"):
//   lowercase kebab-case, singular concepts, no course names, 3–7 tags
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
    'Wild Horse Valley': ['napa-valley', 'regions', 'wild-horse-valley'],
    'Coombsville': ['napa-valley', 'regions', 'coombsville', 'volcanic-soil'],
    'Oak Knoll District': ['napa-valley', 'regions', 'oak-knoll'],
    'Stags Leap District': ['napa-valley', 'regions', 'stags-leap', 'tannin'],
    'Yountville': ['napa-valley', 'regions', 'yountville'],
    'Oakville': ['napa-valley', 'regions', 'oakville', 'cabernet-sauvignon'],
    'Rutherford': ['napa-valley', 'regions', 'rutherford', 'cabernet-sauvignon'],
    'St. Helena': ['napa-valley', 'regions', 'st-helena'],
    'Calistoga': ['napa-valley', 'regions', 'calistoga', 'volcanic-soil'],
    'Mount Veeder': ['napa-valley', 'regions', 'mount-veeder', 'mountain-fruit'],
    'Spring Mountain District': ['napa-valley', 'regions', 'spring-mountain', 'mountain-fruit'],
    'Diamond Mountain District': ['napa-valley', 'regions', 'diamond-mountain', 'mountain-fruit'],
    'Crystal Springs of Napa Valley': ['napa-valley', 'regions', 'crystal-springs', 'mountain-fruit'],
    'Howell Mountain': ['napa-valley', 'regions', 'howell-mountain', 'mountain-fruit'],
    'Atlas Peak': ['napa-valley', 'regions', 'atlas-peak', 'mountain-fruit'],
    'Chiles Valley': ['napa-valley', 'regions', 'chiles-valley'],
    'Taste & Structure': ['napa-valley', 'structure', 'tasting', 'cabernet-sauvignon'],
    'Series check': ['quiz', 'napa-valley'],
    'Selling Napa Valley': ['selling', 'capstone', 'napa-valley'],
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
    'Malolactic & Lees Ageing': ['winemaking', 'malolactic', 'lees', 'texture'],
    'Oak & Barrel Ageing': ['winemaking', 'oak', 'barrels', 'ageing'],
    'Blending: The Winemaker\'s Signature': ['winemaking', 'blending'],
    'Sweet & Fortified Wines': ['winemaking', 'sweet-wine', 'fortified-wine', 'botrytis'],
    'Fining, Filtering & Bottling': ['winemaking', 'fining', 'filtering', 'bottling'],
    'Closures & Bottle Ageing': ['winemaking', 'closures', 'cork', 'ageing'],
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
};
