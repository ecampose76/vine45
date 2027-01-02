// Vine45 SEO public course pages generator.
//
// What it does: reads course metadata from app/src/data/catalog.js and
// emits one static, search-readable page per course into
// app/public/courses/<id>/index.html, one page per curriculum category
// into app/public/categories/<slug>/index.html, plus
// app/public/sitemap.xml and app/public/robots.txt. Lesson titles
// only; lesson bodies stay gated in Supabase and never appear here.
//
// WHEN A NEW COURSE IS ADDED: add it to the catalog as usual, then run
//   node seo/generate.mjs
//   node seo/check.mjs
// from ~/workspace/wine-lms/ before deploying. Its public page,
// category page, and sitemap entries appear automatically. No
// hand-made pages, ever.
//
// Optional per-course search copy lives in SEO_COPY below. A course
// without an entry still gets a solid page derived from its synopsis,
// outcomes, and modules, so dozens of future courses need no extra work.

import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { courses } from '../app/src/data/catalog.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(ROOT, '..', 'app', 'public');
const SITE = 'https://vine45.co';

// Hand-tuned search titles/descriptions for the launch catalog.
// Rules: unique per course, no em-dashes, American spelling,
// customer-first (why should a wine seller care), under ~155 chars.
const SEO_COPY = {
  'structure-of-wine': {
    title: 'The Structure of Wine: Acid, Tannin, Body Explained | Vine45',
    description:
      'Sweetness, acidity, tannin, alcohol, and body in 14 short lessons. The foundation that makes tasting notes and pairing make sense. Free for 7 days.',
    h1: 'The structure inside every glass.',
  },
  'cabernet-sauvignon': {
    title: 'Cabernet Sauvignon Course: Regions, Taste, Selling | Vine45',
    description:
      'Where Cabernet Sauvignon grows, how it changes by region, and how to sell it. 15 short narrated lessons for servers and sommeliers. Free, start to finish.',
    h1: 'Cabernet Sauvignon, region by region.',
  },
  'napa-valley': {
    title: 'Napa Valley Wine Course for Servers and Sommeliers | Vine45',
    description:
      'Learn Napa Valley district by district. 16 short lessons on the 10 core AVAs, mountain vs valley floor fruit, and selling Napa. Free for 7 days.',
    h1: 'Napa Valley, district by district.',
  },
  'sonoma-county': {
    title: 'Sonoma County Wine Course: 9 Core AVAs Explained | Vine45',
    description:
      'Fog-cooled Pinot Noir to benchland Zinfandel. 14 short lessons on the 9 core Sonoma County AVAs and how to tell which Sonoma is in the glass. Free for 7 days.',
    h1: 'Sonoma County, coast to benchland.',
  },
  'the-grapevine': {
    title: 'The Grapevine: How Vineyards Decide Wine Quality | Vine45',
    description:
      'Site, soil, seasons, and harvest. 16 short lessons on the vine itself, where wine quality is decided before the cellar ever sees a grape. Free for 7 days.',
    h1: 'Before the cellar, there is the vine.',
  },
  'from-vine-to-bottle': {
    title: 'The Winemaking Journey: From Crush to Bottle, Simply | Vine45',
    description:
      'Why your wine tastes like that. 17 short lessons on cellar choices from crush to bottle, so you can spot quality before you pay for it. Free for 7 days.',
    h1: 'The winemaking journey, crush to bottle.',
  },
  'sparkling-wines': {
    title: 'Sparkling Wines Course: Champagne to Lambrusco | Vine45',
    description:
      'Every method and every classic home of sparkling wine, from Champagne to Lambrusco, in 19 short lessons. Sell celebration any night. Free, start to finish.',
    h1: 'Sparkling wines, every method.',
  },
  'pairing-principles': {
    title: 'Wine and Food Pairing Course: Principles That Work | Vine45',
    description:
      'Acid, fat, salt, sweet, heat, and umami. 17 short lessons on the levers of wine and food pairing and how to pull them at the table. Free for 7 days.',
    h1: 'Pairing principles that work at the table.',
  },
  'tableside-service': {
    title: 'Tableside Wine Service Course for Servers | Vine45',
    description:
      'Presentation, opening, pouring, temperature, glassware, and decanting. 15 short lessons on the craft between the cellar and the guest. Free for 7 days.',
    h1: 'Tableside service, done right.',
  },
  'selling-on-the-floor': {
    title: 'Selling Wine on the Floor: A Course for Servers | Vine45',
    description:
      'Read the guest, ask the right questions, recommend with confidence, handle price. 14 short lessons that turn a list into a bottle. Free for 7 days.',
    h1: 'Turn the list into a bottle on the table.',
  },
  'chardonnay': {
    title: 'Chardonnay Course: Chablis to California | Vine45',
    description:
      'Crisp Chablis to rich California Chardonnay, and how to sell both to the same table. Short narrated lessons for servers. Free for 7 days.',
    h1: 'Chardonnay, crisp to rich.',
  },
  'bordeaux': {
    title: 'Bordeaux Wine Course for Servers | Vine45',
    description:
      'Left Bank Cabernet, Right Bank Merlot, golden Sauternes. Read any Bordeaux label by bank and village, and sell it with confidence. Free for 7 days.',
    h1: 'Bordeaux, translated.',
  },
  'paso-robles': {
    title: 'Paso Robles Wine Course for Servers | Vine45',
    description:
      'Cool western hills to warm eastern plains. Know which Paso Robles is in the glass, and sell Cabernet, Rhone blends, and Zinfandel. Free for 7 days.',
    h1: 'Paso Robles, west to east.',
  },
  'loire-valley': {
    title: 'Loire Valley Wine Course for Servers | Vine45',
    description:
      'Muscadet to Sancerre along one river. Chenin, Sauvignon, and Cabernet Franc, and how to sell the whole valley. Free for 7 days.',
    h1: 'The Loire, ocean to hills.',
  },
  'burgundy': {
    title: 'Burgundy Wine Guide: Grapes, Regions, Labels | Vine45',
    description:
      'What Burgundy wine is, which grapes it uses and how to read the label, explained simply.',
    h1: 'Burgundy, place before grape.',
  },
  'red-wine': {
    title: 'Red Wine | Vine45',
    description:
      'Learn red wine by style: light, bright, smooth, bold, tannic, and aged, matched to the cut, the fat, and the sauce. Free, start to finish.',
    h1: 'Red wine, by style.',
  },
  'white-wine': {
    title: 'White Wine Course: Styles, Service, and Selling | Vine45',
    description:
      'White wine by style: crisp, aromatic, rich, and oaked. Lees, aging, serving temperatures, and selling whites at the steakhouse. Free, start to finish.',
    h1: 'None',
  },
  'fortified-wine': {
    title: 'Fortified Wine Course for Servers | Vine45',
    description:
      'Port, Sherry, Madeira, Marsala, and vermouth. Bone dry to fully sweet, and how to sell the small pours that open and close a meal. Free for 7 days.',
    h1: 'Port, Sherry, Madeira, and more.',
  },
  'syrah': {
    title: 'Syrah | Vine45',
    description:
      'Syrah and Shiraz are one grape with two registers: pepper and olive from the Rhône, plush chocolate from Barossa. Learn to place and sell both.',
    h1: 'Syrah, pepper to plush.',
  },
  'willamette-valley': {
    title: 'Willamette Valley Wine Course for Servers | Vine45',
    description:
      'Oregon Pinot country: Dundee Hills, Eola-Amity, Yamhill-Carlton, and Chehalem Mountains, and how to sell the valley. Free for 7 days.',
    h1: 'Oregon\'s cool green Pinot valley.',
  },
  'sangiovese': {
    title: 'Sangiovese | Vine45',
    description:
      'Sangiovese wears many names: Brunello, Prugnolo Gentile, Morellino. Learn the grape behind Chianti and Brunello, and how to sell every style.',
    h1: 'Sangiovese, cherry to leather.',
  },
  'tuscany': {
    title: 'Tuscany Wine Course for Servers | Vine45',
    description:
      'Chianti Classico, Brunello, Bolgheri, and the Maremma: Tuscany\'s hills and coast, and how to sell both. Free for 7 days.',
    h1: 'Hills, coast, and the two Tuscanys.',
  },
  'difficult-bottles': {
    title: 'Difficult Bottles | Vine45',
    description:
      'Old corks, wax seals, sediment, stubborn sparkling corks and Port tongs. The service course for bottles that fight back, handled with grace.',
    h1: 'When bottles fight back.',
  },
  'bottle-formats': {
    title: 'Bottle Formats | Vine45',
    description:
      'From the 187 ml split to the 30 liter Midas: every bottle format, what it pours, how it ages, and how to sell the right size.',
    h1: 'From split to Midas.',
  },
  'nebbiolo': {
    title: 'Nebbiolo | Vine45',
    description:
      'Nebbiolo: the pale grape behind Barolo and Barbaresco. Roses and tar, fierce tannin, Langhe fog, and how to sell the king of wines.',
    h1: 'Roses, tar, and fog.',
  },
  'champagne': {
    title: 'Champagne Wine Course for Servers | Vine45',
    description:
      'Chalk, cold, and the four areas: Montagne de Reims, the Marne valley, Côte des Blancs, and Côte des Bar, plus houses, growers, and how to sell it. Free for 7 days.',
    h1: 'The cold country that taught wine to sparkle.',
  },
  'tempranillo': {
    title: 'Tempranillo | Vine45',
    description:
      'One grape, a dozen names: Tinto Fino, Cencibel, Tinta Roriz, Aragonez. Tempranillo from Rioja elegance to Ribera power, and how to sell every style.',
    h1: 'One grape, a dozen names.',
  },
  'rioja': {
    title: 'Rioja Wine Course for Servers | Vine45',
    description:
      'Three zones on one river: Rioja Alta, Alavesa, and Oriental, the blend, American oak, white Rioja, and the new wave, plus how to sell it. Free for 7 days.',
    h1: 'Spain\'s famous river of wine.',
  },
  'art-of-blending': {
    title: 'The Art of Blending | Vine45',
    description:
      'Why most great wines are blends: the jobs grapes are hired to do, Bordeaux and Rhone recipes, Champagne across years, and how to sell the blend.',
    h1: 'Built, not found.',
  },
  'orange-wine': {
    title: 'Orange Wine | Vine45',
    description:
      'White grapes fermented on their skins: Georgia\'s qvevri, the Friuli revival, the light to deep spectrum, and how to sell the fourth color of wine.',
    h1: 'The fourth color of wine.',
  },
  'rhone-valley': {
    title: 'Rhône Valley Wine Course for Servers | Vine45',
    description:
      'Syrah alone in the granite north, Grenache led blends in the sunny south: Côte-Rôtie, Hermitage, Châteauneuf-du-Pape, and how to sell them.',
    h1: 'One river, two valleys.',
  },
  'grenache': {
    title: 'Grenache | Vine45',
    description:
      'Grenache and Garnacha explained: pale color, warm red fruit, Priorat slate, Chateauneuf blends, Sardinian Cannonau, old vines, and how to sell it.',
    h1: 'Pale, and proud of it.',
  },
  'wine-faults': {
    title: 'Wine Faults | Vine45',
    description:
      'TCA, oxidation, volatile acidity, Brett, heat, light, and reduction: how to spot a faulty bottle by sight, smell, and finish, and what to do at the table.',
    h1: 'Trust your nose. Then prove it.',
  },
  'organic-and-biodynamic': {
    title: 'Organic and Biodynamic Wine | Vine45',
    description:
      'Organic and biodynamic wine: what certification requires in the vineyard, the US and EU rulebooks, the Demeter and Biodyvin seals, Steiner\'s preparations and calendar, and honest answers for the table.',
    h1: 'It starts in the soil.',
  },
  'natural-wine': {
    title: 'Natural Wine | Vine45',
    description:
      'Nothing added, nothing taken away: the working definition, Chauvet and the Gang of Four, pet-nat, the sulfur question, the great debate, and how to sell it.',
    h1: 'Wine with the safety net removed.',
  },
  'chenin-blanc': {
    title: 'Chenin Blanc | Vine45',
    description:
      'Chenin Blanc explained: the Loire\'s Vouvray, Montlouis, and Savennieres, the sec to moelleux ladder, South Africa\'s Steen and old bush vines, and why sommeliers call it their darling.',
    h1: 'One grape. Every style.',
  },
  'pinot-grigio': {
    title: 'Pinot Grigio | Vine45',
    description:
      'Pinot Grigio explained with respect: the gray mutation of Pinot Noir, Alto Adige and Friuli, the Veneto\'s people\'s pour, Alsace Pinot Gris, Oregon, ramato, and how to sell the wine that funds the list.',
    h1: 'The crowd pleaser, taken seriously.',
  },
  'piedmont': {
    title: 'Piedmont Wine Course for Servers | Vine45',
    description:
      'Barolo and Barbaresco, Barbera and Dolcetto, Arneis, Gavi, and Moscato d\'Asti: the Langhe hills, the fog, and how to sell the wines of Italy\'s northwest.',
    h1: 'One region, a whole cellar.',
  },
  'mosel': {
    title: 'Mosel Wine Course for Servers | Vine45',
    description:
      'Steep slate slopes, great villages from Bernkastel to Wehlen, the Prädikat ladder decoded, and how to sell Mosel Riesling with confidence at the table.',
    h1: 'One river, one rock, one grape.',
  },
  'cabernet-franc': {
    title: 'Cabernet Franc | Vine45',
    description:
      'Cabernet Franc explained: the parent of Cabernet Sauvignon, star of Chinon and the Loire, the perfume in Cheval Blanc, pyrazines, Virginia, and how to sell it.',
    h1: 'The father of Cabernet.',
  },
  'malbec': {
    title: 'Malbec | Vine45',
    description:
      'Malbec explained: the black wine of Cahors, the 1853 crossing to Argentina, altitude in Mendoza and Salta, inky tannins, and how to sell it at every tier.',
    h1: 'The black wine that crossed an ocean.',
  },
  'veneto': {
    title: 'Veneto Wine Course for Servers | Vine45',
    description:
      'Amarone and the Valpolicella staircase, Soave and Lugana, Prosecco hills, Bardolino and the Venetian table: Italy\'s biggest wine region, taught for the floor.',
    h1: 'One region pours it all.',
  },
  'douro-valley': {
    title: 'Douro Valley Wine Course for Servers | Vine45',
    description:
      'Schist terraces, the three zones, Pinhao\'s great quintas, and the dry reds behind Port: Portugal\'s Douro valley taught for the steakhouse floor.',
    h1: 'One river, three zones, two wines.',
  },
  'barossa-valley': {
    title: 'Barossa Valley Wine Course for Servers | Vine45',
    description: 'The oldest vines on earth: Barossa\'s two valleys, 1843 Shiraz, GSM blends, Eden Riesling, and the hundred year tawny, taught for the steakhouse floor.',
    h1: 'Two valleys, one name, vines from 1843.',
  },
  'zinfandel': {
    title: 'Zinfandel Wine Course for Servers | Vine45',
    description: 'The mystery grape solved by DNA: Zinfandel\'s Croatian roots, old vines and field blends, Dry Creek, Lodi, Paso, Primitivo, and the pink wine that saved it.',
    h1: 'The grape that hid its name for 150 years.',
  },
  'marlborough': {
    title: 'Marlborough | Vine45',
    description:
      'Marlborough explained: the Wairau, Awatere, and Southern Valleys, Sauvignon Blanc by place, Pinot Noir, methode sparkling, the label, and how to sell it.',
    h1: 'Three valleys, one famous name.',
  },
  'gamay': {
    title: 'Gamay | Vine45',
    description:
      'Gamay explained: Beaujolais Nouveau, Villages, and the ten crus, the grape beyond Beaujolais in the Loire, Switzerland, and Oregon, and how to sell it.',
    h1: 'Pinot\'s joyful child.',
  },
  'mendoza': {
    title: 'Mendoza | Vine45',
    description:
      'Mendoza explained: the Primera Zona of Luján de Cuyo and Maipú, the high Uco Valley and its districts, snowmelt irrigation, and how to read the label and sell it.',
    h1: 'A desert that drinks snowmelt.',
  },
  'gewurztraminer': {
    title: 'Gewürztraminer | Vine45',
    description:
      'Gewürztraminer explained: the pink skinned grape behind the lychee and rose perfume, Alsace dry to sweet and how to read the label, Alto Adige and the New World, and the food it loves.',
    h1: 'The grape that smells like lychee.',
  },
  'ribera-del-duero': {
    title: 'Ribera del Duero Wine Course for Servers | Vine45',
    description:
      'Tinto Fino at altitude along the Duero: the Golden Mile, Vega Sicilia and Pingus, Roble to Gran Reserva, and Ribera against Rioja, for the floor.',
    h1: 'The high plateau pours darker.',
  },
  'albarino': {
    title: 'Albariño Wine Course for Servers | Vine45',
    description:
      'The Galician white grape of the rías: granite pergolas, five subzones, lees aged styles, Alvarinho in Portugal, and the seafood sell, for the floor.',
    h1: 'The Atlantic in a glass.',
  },
  'tokaj': {
    title: 'Tokaj | Vine45',
    description:
      'Tokaj explained: Furmint and Hárslevelű, the dry Furmint turn, noble rot, Aszú and the puttonyos scale, Szamorodni, and how to read the label and sell it.',
    h1: 'The wine of kings, built on fog.',
  },
  'gruner-veltliner': {
    title: 'Grüner Veltliner | Vine45',
    description:
      'Grüner Veltliner explained: the pepper signature, the Wachau terraces, Kamptal and Kremstal, the Steinfeder, Federspiel and Smaragd label words, and how to sell it.',
    h1: 'The white that grinds its own pepper.',
  },
  'stellenbosch': {
    title: 'Stellenbosch Wine Course for Servers | Vine45',
    description:
      'Stellenbosch for the floor: the eight wards, granite and False Bay wind, Cabernet blends, Pinotage, old vines, and how to read the label and sell it.',
    h1: 'The capital of Cape wine.',
  },
  'sweet-wine': {
    title: 'Sweet Wine Course for Servers | Vine45',
    description:
      'Noble rot, late harvest, dried grapes, and Icewine: where sweetness comes from, the classic names by method, and how to sell the half bottle, for the floor.',
    h1: 'Sweetness from the grape, never the bag.',
  },
  'pairing-with-mexican-food': {
    title: 'Pairing with Mexican Food | Vine45',
    description:
      'Wine with Mexican food, dish by dish: tacos al pastor, Baja fish tacos, moles, ceviche and aguachile, birria, pozole, chiles en nogada, and the pours for a mixed table.',
    h1: 'Bright before it is hot.',
  },
  'pairing-with-chinese-food': {
    title: 'Pairing with Chinese Food | Vine45',
    description:
      'Wine with Chinese food, region by region: dim sum and sparkling wine, Sichuan mala and off dry Riesling, Peking duck, Shanghai red braising, hot pot, and the one bottle for a family style table.',
    h1: 'One cuisine, many kitchens, one right bottle.',
  },
  'pairing-with-indian-food': {
    title: 'Pairing with Indian Food | Vine45',
    description:
      'Pairing wine with Indian food: the flavor logic of spice and heat, tandoori dishes, butter chicken, biryani, dosa, the vegetarian table, and the bottles that work.',
    h1: 'Heat is only one note. Pour like it.',
  },
  'oak-aging-and-the-cellar': {
    title: 'Oak and Aging Wine Course | Vine45',
    description:
      'Vanilla or cedar, new barrel or old cask, ready tonight or built to wait. Learn what oak and time do to wine. Free for 7 days.',
    h1: 'What oak and time do to wine.',
  },
  'rose-wines': {
    title: 'Rosé Wines Course for Servers | Vine45',
    description:
      'Pale and crisp to deep and savory. Every method and classic home of rosé, and how to sell pink wine all year. Free for 7 days.',
    h1: 'Rosé, pale to deep.',
  },
  'pairing-with-italian-food': {
    title: 'Pairing with Italian Food | Vine45',
    description:
      'Pairing wine with Italian food: pasta by its sauce, tomato and pizza, risotto and polenta, grilled meats, and Italian seafood, with the regional wines that fit each plate.',
    h1: 'Italian food already knows its wine.',
  },
  'pairing-with-french-food': {
    title: 'Pairing with French Food | Vine45',
    description:
      'Pairing wine with French food explained: pair the sauce first, Burgundy\'s wine braises, Bordeaux with lamb and duck, Loire whites, Alsace, Provence rose, and the hard cases.',
    h1: 'The sauce chooses the wine, the region pours it.',
  },
  'pairing-with-japanese-food': {
    title: 'Pairing with Japanese Food | Vine45',
    description:
      'Wine with Japanese food explained: why tannin fails, the sushi fish ladder, sashimi, rolls, tempura, yakitori and sweet glazes, ramen and shabu-shabu, and how to sell the Japanese table.',
    h1: 'Light food, light hand, honest pours.',
  },
  'pairing-with-spicy-cuisines': {
    title: 'Pairing with Spicy Cuisines | Vine45',
    description:
      'Pairing wine with spicy food: capsaicin and alcohol, sugar as a tool, why tannin turns bitter, and the whites and reds that survive the heat at any level.',
    h1: 'Heat is an ingredient. Pour for it.',
  },
  'pairing-with-seafood': {
    title: 'Pairing with Seafood | Vine45',
    description:
      'Pairing wine with seafood: the iron problem, the raw bar, lean and oily fish, shellfish and butter, the red-wine exceptions, and the two pours a seafood meal needs.',
    h1: 'Seafood asks for aim, not power.',
  },
  'cheese-and-charcuterie': {
    title: 'Cheese and Charcuterie | Vine45',
    description:
      'Cheese and charcuterie pairing: the cheese families, bloomy and washed rinds, hard and aged, blue, cured meats, building the board, and the pours that travel it.',
    h1: 'The board decides the wine.',
  },
  'pairing-with-dessert': {
    title: 'Pairing with Dessert | Vine45',
    description:
      'Pairing wine with dessert: the sweeter-than rule, fruit desserts, chocolate, caramel and nuts, coffee and digestifs, the half-bottle close, and selling dessert wine.',
    h1: 'Sweeter than the plate, or not at all.',
  },
  'pairing-at-the-steakhouse': {
    title: 'Steakhouse Wine Pairing Course | Vine45',
    description:
      'Cuts, sauces, sides, raw bar, and dessert, paired course by course. The pours that carry a steakhouse table. Free for 7 days.',
    h1: 'Pair the whole steakhouse table.',
  },
  'decanting': {
    title: 'Decanting Wine Course for Servers | Vine45',
    description:
      'When to decant, when to leave a bottle alone, and how to time the pour to the meal without forcing it. Free for 7 days.',
    h1: 'Decant with a reason.',
  },
  'glassware': {
    title: 'Wine Glassware Course for Servers | Vine45',
    description:
      'Bowl, rim, stem, and foot. Which glass each wine wants, honest answers on flutes, and the care that keeps pours clean. Free for 7 days.',
    h1: 'The right glass for the wine.',
  },
  'bottle-presentation': {
    title: 'Bottle Presentation Course for Servers | Vine45',
    description:
      'Present, open, and pour with confidence. Vintage changes, closures, large formats, and the taste pour, done properly. Free for 7 days.',
    h1: 'The bottle at the table, done properly.',
  },
  'selling-wine-by-budget': {
    title: 'Selling Wine by Budget | Vine45',
    description:
      'Selling wine by budget: hearing the number, anchoring without awkward, the good-better-best ladder, by the glass as a budget tool, and the honest step-up.',
    h1: 'Every budget has a right bottle.',
  },
  'handling-objections': {
    title: 'Handling Wine Objections at the Table | Vine45',
    description:
      'Price, grape prejudice, label loyalty, and vintage fear. Handle the hard moments at the table with grace. Free for 7 days.',
    h1: 'The hard moments, handled with grace.',
  },
  'the-second-bottle': {
    title: 'The Second Bottle: Wine Sales Course | Vine45',
    description:
      'Pace the first bottle, read the signals, and protect the host. Earn round two through care, not pressure. Free for 7 days.',
    h1: 'Round two, earned not pushed.',
  },
  'blind-tasting-method': {
    title: 'Blind Tasting Method Course | Vine45',
    description:
      'Read a wine without the label. Sight, nose, structure, and deduction, plus the confidence to sell what is in the glass. Free for 7 days.',
    h1: 'Read the wine, not the label.',
  },
  'sauvignon-blanc': {
    title: 'Sauvignon Blanc Course: Sancerre to Marlborough | Vine45',
    description:
      'Crisp Sancerre to tropical Marlborough. Know which Sauvignon Blanc is in the glass and sell it with confidence. Free for 7 days.',
    h1: 'Sauvignon Blanc, crisp to tropical.',
  },
  'riesling': {
    title: 'Riesling Course: Mosel to Finger Lakes | Vine45',
    description:
      'Dry to sweet, Mosel to Clare Valley. Learn Riesling place by place and sell past the sweetness fear. Free for 7 days.',
    h1: 'Riesling, dry to sweet.',
  },
  'pinot-noir': {
    title: 'Pinot Noir Course: Burgundy to Oregon | Vine45',
    description:
      'The heartbreak grape, home by home. Burgundy, Oregon, Central Otago, and how to sell perfume over power. Free for 7 days.',
    h1: 'Pinot Noir, perfume over power.',
  },
  'merlot': {
    title: 'Merlot Course: Pomerol to Napa | Vine45',
    description:
      'Velvet from Pomerol to Napa. Know great Merlot place by place and turn the objection into the bottle. Free for 7 days.',
    h1: 'Merlot, velvet place by place.',
  },
};

// Optional per-course beginner guides, rendered on the public course
// page above the course section. Hand-written, one course at a time,
// approved by Elias before it goes in. A course with no entry here
// renders exactly as before. Guide v3 follows Elias's guide page
// standard (2027-01-02): quick answer first, byline with no
// credentials, at a glance box, map, quality pyramid, and annotated
// label as real image files, taste and food, From the floor, common
// questions, course card, sources. The guide is styled in the Vine45
// brand look (dark page, cream text, burgundy accent). Same copy
// rules as SEO_COPY: no em-dashes, American spelling, general
// learners first, no credentials.
const GUIDES = {
  burgundy: {
    h1: 'Burgundy wine, explained simply',
    quickAnswer:
      'Burgundy is a wine region in eastern France. Its red wines are mostly Pinot Noir and its whites mostly Chardonnay. The labels usually name a place rather than a grape, so learning Burgundy means learning where the wine comes from.',
    ctaLabel: 'Start the free course',
    bylineName: 'Elias Campos',
    photo: '/assets/elias-campos.jpg',
    glanceHeading: 'Burgundy at a glance',
    glance: [
      ['Location', 'Eastern France, south of Paris'],
      ['Red grape', 'Pinot Noir'],
      ['White grape', 'Chardonnay'],
      ['Also grown', 'Gamay in Beaujolais, a little Aligoté'],
      ['On the label', 'A place, not a grape'],
    ],
    mapCaption: 'The six areas of Burgundy, north to south.',
    mapImage: '/assets/maps/burgundy-intro-800.jpg',
    mapAlt:
      'Map of Burgundy showing its six wine areas from Chablis in the north to Beaujolais in the south, with a locator inset of France',
    pyramidImage: '/assets/guides/burgundy-pyramid.png',
    pyramidAlt:
      'Pyramid of Burgundy quality levels: Regional at the base with about half of production, then Village, Premier Cru, and Grand Cru at the top with about 1 to 2 percent',
    labelImage: '/assets/guides/burgundy-label.png',
    labelAlt:
      'Annotated Burgundy wine label from a made-up producer, Domaine des Trois Chênes, with markers for the place, the quality level, the producer and the year',
    areasHeading: 'What are the six areas of Burgundy?',
    areas: [
      {
        lead: 'Chablis.',
        rest: ' Chardonnay on chalk in the far north, set apart from the rest. Bone dry, high acid, citrus and stone, usually untouched by new oak. The classic seafood wine.',
      },
      {
        lead: 'Côte de Nuits.',
        rest: ' The slope of the great reds, where roughly four of every five bottles are Pinot Noir. Perfumed and structured at once. Gevrey-Chambertin pours powerful, Chambolle-Musigny pours perfumed, and Vosne-Romanée is the crown.',
      },
      {
        lead: 'Côte de Beaune.',
        rest: ' The white wine half of the great slope, home to Meursault and Puligny-Montrachet, the richest and most precise Chardonnays in the world, with serious reds from Volnay and Pommard beside them.',
      },
      {
        lead: 'Côte Chalonnaise.',
        rest: ' The honest middle of Burgundy. The same grapes on similar limestone, with no Grand Cru vineyards, and prices shaped by fame rather than quality. Mercurey for reds, Montagny and Rully for whites.',
      },
      {
        lead: 'Mâconnais.',
        rest: ' Where Burgundy turns south and warms, the largest white wine district in the region. Rounder, sunnier Chardonnay, and the friendliest front door into white Burgundy. Pouilly-Fuissé is its famous name.',
      },
      {
        lead: 'Beaujolais.',
        rest: ' Granite hills and Gamay grapes at the southern end. The ten Crus, Morgon and Fleurie above all, make some of the most joyful red wine in France. On the wine map, Beaujolais belongs to Burgundy.',
      },
    ],
    levelsHeading: 'The four quality levels',
    levelsIntro:
      "Every Burgundy wine sits on one of four levels, printed on the label. The higher the level, the smaller and more specific the place the grapes came from. A climat (klee-MAH) is a named vineyard plot, defined by its slope, soil, and sun. There are more than a thousand climats in the Côte d'Or, and UNESCO put them on the World Heritage List in 2015.",
    levels: [
      { name: 'Regional', share: 'about half of production', example: 'Bourgogne Rouge', width: 100 },
      { name: 'Village', share: 'about a third', example: 'Gevrey-Chambertin, one village name', width: 78 },
      { name: 'Premier Cru', share: 'close to a tenth', example: 'Volnay Les Caillerets, village plus vineyard', width: 56 },
      { name: 'Grand Cru', share: 'about 1 to 2 percent', example: 'Chambertin, the vineyard name alone', width: 36 },
    ],
    levelsNote:
      "Premier Cru is not a separate region. It is a vineyard ranking inside a village appellation: the village's best climats, judged a step above their neighbors. And the ladder is a map, not a promise. A great producer's village wine can beat a careless Grand Cru.",
    labelHeading: 'How to read a Burgundy label',
    labelIntro:
      'Read every Burgundy label in the same order: level, village, producer. Five seconds, and you know what kind of bottle you are holding. This label is invented, but every real one is built the same way.',
    labelCallouts: [
      'The place. The biggest word on the label is where the grapes grew, here the village of Gevrey-Chambertin.',
      "The level. Premier Cru means the grapes came from one of that village's top ranked vineyards.",
      'The producer. The domaine that grew and made the wine. In Burgundy, the producer matters almost as much as the ground.',
      'The year. The vintage, the year the grapes were picked.',
    ],
    tasteHeading: 'What it tastes like, and what to eat with it',
    tasteRed: {
      heading: 'Red Burgundy',
      text: 'The palest famous red wine in the world, and pale does not mean weak. It pours translucent ruby and carries its power in perfume and length instead of color and tannin. Expect red cherry, raspberry, and rose, bright acidity as the spine, and silky tannin. With age come forest floor, truffle, and dried leaves. Serve at 61 to 64 °F, cool enough for the perfume to lift. Built for the table, its acidity keeps it fresh beside a full dinner.',
    },
    tasteWhite: {
      heading: 'White Burgundy',
      text: 'One grape, the widest range of any Chardonnay family on earth. At one end, Chablis: citrus, chalk, and salt air. At the other, Meursault: hazelnut, butter, and ripe orchard fruit over a mineral core. Serve at 50 to 55 °F, with Chablis a touch colder. On the table: oysters and shellfish with Chablis, goat cheese and grilled fish anywhere along the slope, and richer seafood or roast chicken with Pouilly-Fuissé.',
    },
    floorHeading: 'From the floor',
    floorText:
      'When a guest asks me where to start with Burgundy, I tell them to skip the famous names and buy a village wine from a place they can find on the map above. A Gevrey-Chambertin or a Meursault with a few years on it shows you the whole region for the price of one big name. Then climb the ladder only when a bottle earns it.',
    questionsHeading: 'Common questions',
    questions: [
      [
        'Is Burgundy sweet?',
        'No. Almost all Burgundy is dry. The ripe fruit flavor in the glass is fruit, not sugar.',
      ],
      [
        'Is Burgundy a grape?',
        'No, it is a place. Its reds are mostly Pinot Noir, its whites are mostly Chardonnay, and Beaujolais is Gamay.',
      ],
      [
        'Why is some Burgundy so expensive?',
        "The famous vineyards are tiny, often split into rows owned by many families, and the whole world wants them. Grand Cru wine is only about 1 to 2 percent of everything Burgundy makes.",
      ],
      [
        'What is the difference between Burgundy and Bordeaux?',
        'Burgundy is mostly one grape per wine, labeled by the place it grew. Bordeaux blends several grapes and labels the wine by its chateau, the estate that made it.',
      ],
    ],
    courseHeading: 'Want it to stick? Take the free Burgundy course.',
    courseText:
      'The course walks the region in order: how the ladder works, how monks, dukes, and merchants built it, then each area in turn, Chablis, the Côte de Nuits, the Côte de Beaune, and the south, ending with how to taste Burgundy and how to choose a bottle at any price. Every lesson has narration, and a quiz at the end checks what stuck.',
    courseMeta: '11 lessons and a quiz · 59 minutes in total · Free · No account needed to start',
    sources:
      'Sources: Burgundy wine board (vins-bourgogne.fr) · UNESCO, the Climats of Burgundy, inscribed 2015.',
  },
};


// Curriculum categories, in curriculum order. A category that appears
// in the catalog but not here still gets a page with derived copy, so
// a future category needs no generator change.
const CATEGORY_ORDER = [
  'Grape Varieties',
  'Wine Regions',
  'Winemaking',
  'Wine Styles',
  'Wine & Food Pairing',
  'Wine Service',
  'Wine Sales Techniques',
  'Wine Tasting & Evaluation',
];

// Hand-tuned search copy per category. Same rules as SEO_COPY:
// unique, no em-dashes, American spelling, professionals first.
const CATEGORY_COPY = {
  'Grape Varieties': {
    title: 'Grape Varieties Courses for Wine Professionals | Vine45',
    description:
      'How great grapes change by region, and what to say when a guest asks. Short narrated courses for servers and sommeliers. Free for 7 days.',
    h1: 'Know the grape. Sell the bottle.',
    intro:
      'A grape name on a wine list is a promise about flavor. These courses teach what each variety tastes like, where it grows best, and how place changes it, so you can answer a guest question without guessing.',
  },
  'Wine Regions': {
    title: 'Wine Regions Courses: Napa, Sonoma and Beyond | Vine45',
    description:
      'Wine regions district by district, from Napa Valley to Sonoma County. Short lessons for servers and sommeliers who sell place. Free for 7 days.',
    h1: 'Wine regions, district by district.',
    intro:
      'Guests buy places as much as flavors. These courses break each region into the districts that matter, what grows there, and the one line that helps a guest choose with confidence.',
  },
  Winemaking: {
    title: 'Winemaking Courses for People Who Sell Wine | Vine45',
    description:
      'From vine to bottle in plain language. Short narrated lessons on how wine is made, for servers, sommeliers, and curious drinkers. Free for 7 days.',
    h1: 'How wine gets made, simply.',
    intro:
      'Every flavor in the glass was a decision in a vineyard or a cellar. These courses explain those decisions in plain language, so quality stops being a mystery and starts being something you can spot and sell.',
  },
  'Wine Styles': {
    title: 'Wine Styles Courses for Servers and Sommeliers | Vine45',
    description:
      'Sparkling, still, and every style in between. Short narrated courses on how wine styles are made and when to pour them. Free for 7 days.',
    h1: 'Every style, and when to pour it.',
    intro:
      'Style is how a wine was made and how it drinks. These courses cover the methods behind each style and the occasions they fit, so celebration, dinner, and Tuesday night all get the right bottle.',
  },
  'Wine & Food Pairing': {
    title: 'Wine and Food Pairing Courses That Work | Vine45',
    description:
      'Acid, fat, salt, sweet, heat, and umami. Short pairing lessons built for the table, for servers who recommend wine with food. Free for 7 days.',
    h1: 'Pairing that works at the table.',
    intro:
      'Good pairing is not rules to memorize. It is a few levers you can pull with any menu. These courses teach the levers and how to use them while a guest is deciding.',
  },
  'Wine Service': {
    title: 'Wine Service Training for Servers | Vine45',
    description:
      'Presentation, opening, pouring, temperature, and decanting. Short wine service lessons for servers who handle the bottle. Free for 7 days.',
    h1: 'Wine service, done right.',
    intro:
      'The bottle can be perfect and still land wrong. These courses cover the craft between the cellar and the guest: temperature, glassware, opening, pouring, and decanting with calm hands.',
  },
  'Wine Sales Techniques': {
    title: 'Wine Sales Training for Servers and Staff | Vine45',
    description:
      'Read the guest, ask better questions, recommend with confidence. Short wine sales lessons for servers and retail staff. Free for 7 days.',
    h1: 'Turn the list into a bottle.',
    intro:
      'Selling wine is helping a guest choose well, fast. These courses teach how to read the table, ask the right questions, and recommend a bottle the guest is glad they ordered.',
  },
  'Wine Tasting & Evaluation': {
    title: 'Wine Tasting and Evaluation Courses | Vine45',
    description:
      'Acid, tannin, body, and balance in plain language. Short tasting lessons that make wine notes finally make sense. Free for 7 days.',
    h1: 'Taste with a system.',
    intro:
      'Tasting well is a skill, not a gift. These courses give you the structure under every glass, so your notes get sharper and your recommendations get easier to trust.',
  },
};

const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replaceAll('&', ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

function categories() {
  const names = [...new Set(courses.map((c) => c.row))];
  const ordered = [
    ...CATEGORY_ORDER.filter((n) => names.includes(n)),
    ...names.filter((n) => !CATEGORY_ORDER.includes(n)),
  ];
  return ordered.map((name) => {
    const inCategory = courses.filter((c) => c.row === name);
    const copy = CATEGORY_COPY[name] || {
      title: `${name} Courses for Wine Professionals | Vine45`,
      description: `Short narrated ${name.toLowerCase()} courses for servers, sommeliers, and wine lovers. Learn it, then sell it. Free for 7 days.`,
      h1: `${name}.`,
      intro: `Short, narrated courses on ${name.toLowerCase()}, built for people who sell wine and wine lovers who want the same clarity.`,
    };
    return { name, slug: slugify(name), courses: inCategory, ...copy };
  });
}

const categoryFor = (course) =>
  categories().find((cat) => cat.name === course.row);

const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const lessonCount = (c) => c.modules.reduce((a, m) => a + m.lessons.length, 0);

function seoFor(course) {
  const copy = SEO_COPY[course.id];
  if (copy) return copy;
  // Fallback for future courses: derive from catalog metadata.
  const n = lessonCount(course);
  const synopsis = (course.synopsis || '').replace(/\s+/g, ' ').trim();
  const ending = course.tier === 'free' ? 'Free, start to finish.' : 'Free for 7 days.';
  const description = `${synopsis} ${n} short narrated lessons for people who sell wine. ${ending}`
    .slice(0, 300);
  return {
    title: `${course.title} Course for Wine Professionals | Vine45`,
    description,
    h1: `${course.title}.`,
  };
}

// Audience line varies by category so course pages do not all carry the
// same boilerplate sentence. Professionals first in every variant.
const AUDIENCE_BY_CATEGORY = {
  'Grape Varieties':
    'Servers and sommeliers who get asked what a grape tastes like and where it grows best. Wine lovers who order by grape name will get the same clarity.',
  'Wine Regions':
    'Servers, sommeliers, and retail staff who sell place as much as flavor, and need the districts that actually matter. Wine lovers who buy by region are welcome too.',
  Winemaking:
    'People who sell wine and want to explain why a bottle tastes the way it does, in plain words a guest understands. Curious drinkers get the same cellar tour.',
  'Wine Styles':
    'Servers and bartenders deciding what to pour for a celebration, a dinner, or a quiet Tuesday. Wine lovers who want to choose a style on purpose will fit right in.',
  'Wine & Food Pairing':
    'Servers recommending wine against a real menu, where acid, fat, salt, and heat are already on the plate. Home cooks who pair at their own table are welcome too.',
  'Wine Service':
    'Servers who carry the bottle to the table and open it in front of guests. Anyone who hosts at home and wants the same calm hands will learn plenty.',
  'Wine Sales Techniques':
    'Servers, bartenders, and retail staff who turn a wine list into a bottle a guest is glad they ordered. Managers training a floor team will recognize every situation.',
  'Wine Tasting & Evaluation':
    'Servers and sommeliers who taste before service and need words for what is in the glass. Wine lovers building a tasting habit start in the same place.',
};

const audienceFor = (course) =>
  AUDIENCE_BY_CATEGORY[course.row] ||
  'People who sell wine for a living: servers, bartenders, sommeliers, and retail staff. Wine lovers who want the same clarity are welcome too.';

function faqFor(course) {
  const n = lessonCount(course);
  const lessons = course.modules.flatMap((m) => m.lessons);
  const first = lessons[0]?.title;
  const last = lessons[lessons.length - 1]?.title;
  return [
    [
      `How long does ${course.title} take?`,
      `${n} short lessons, with narration and Follow along text on the reading lessons, so you can read or listen. Take them in order, or jump to the lesson you need before your next shift. Progress is saved either way.`,
    ],
    [
      `Where does ${course.title} start and end?`,
      last?.startsWith('Selling')
        ? `It opens with ${first} and closes with ${last}, after a Series check. That closing lesson is the final selling lesson, where the course turns into words you can use at the table.`
        : `It opens with ${first} and closes with ${last}.`, 
    ],
  ];
}


// Related courses for internal linking: same category first, then the
// hand-picked cross-links below, then catalog order as a fallback so
// future courses always get three sensible links with no extra work.
const CROSS_LINKS = {
  'structure-of-wine': ['pairing-principles', 'cabernet-sauvignon', 'sparkling-wines'],
  'cabernet-sauvignon': ['napa-valley', 'structure-of-wine', 'pairing-principles'],
  'napa-valley': ['sonoma-county', 'cabernet-sauvignon', 'selling-on-the-floor'],
  'sonoma-county': ['napa-valley', 'sparkling-wines', 'structure-of-wine'],
  'the-grapevine': ['from-vine-to-bottle', 'napa-valley', 'structure-of-wine'],
  'from-vine-to-bottle': ['the-grapevine', 'sparkling-wines', 'structure-of-wine'],
  'sparkling-wines': ['tableside-service', 'pairing-principles', 'selling-on-the-floor'],
  'pairing-principles': ['structure-of-wine', 'selling-on-the-floor', 'tableside-service'],
  'tableside-service': ['selling-on-the-floor', 'sparkling-wines'],
  'selling-on-the-floor': ['tableside-service', 'pairing-principles'],
};

function relatedFor(course) {
  const byId = new Map(courses.map((c) => [c.id, c]));
  const picked = [];
  const add = (c) => {
    if (c && c.id !== course.id && !picked.includes(c) && picked.length < 3) picked.push(c);
  };
  courses.filter((c) => c.row === course.row).forEach(add);
  (CROSS_LINKS[course.id] || []).forEach((id) => add(byId.get(id)));
  courses.forEach(add);
  return picked;
}

function faqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, item], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item,
    })),
  };
}

// Article structured data for pages that carry a guide (see GUIDES).
// BreadcrumbList is already emitted for every course page in
// pageHtml; guide pages add this and drop the FAQPage schema.
function articleJsonLd(course, guide, description, url, poster) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.h1,
    description,
    url,
    image: poster,
    author: { '@type': 'Person', name: guide.bylineName },
    publisher: { '@type': 'Organization', name: 'Vine45', url: SITE },
    dateModified: '2027-01-02',
  };
}

// Renders the beginner guide for a course (see GUIDES) as one section
// in the Vine45 brand look (dark page, cream text, burgundy accent),
// ending in the course card. Returns an empty string for courses
// without guide data, so their pages are unchanged. The style block
// travels with the guide for the same reason: guide typography
// belongs to the guide only, and no other page should pick it up.
// ---------- Site chrome: the real header and footer ----------
// Static reproductions of the app's own components, copied from
// app/src/components/Nav.jsx and app/src/components/Footer.jsx with
// their styles from app/src/styles.css (values copied exactly, in
// source order). Public visitors are strangers, so the header is the
// signed-out topbar: wordmark, page label, desktop links, Sign in,
// Premium pill. Below 900px it collapses like the app's (Elias,
// 2027-01-02): wordmark and a hamburger button only, with the links,
// Premium and Sign in in a dropdown panel, toggled by the small
// inline script at the end of the body. No overlay variant, no
// search icon button, no avatar, no mobile tab bar: those are
// app-only states. When the app components change, re-copy from
// them; do not improvise here.
const CHROME_CSS = `
@font-face{font-family:'Inter';font-style:normal;font-weight:400 800;font-display:swap;src:url('/fonts/Inter-var.woff2') format('woff2')}
@font-face{font-family:'Inter Tight';font-style:normal;font-weight:700 900;font-display:swap;src:url('/fonts/InterTight-var.woff2') format('woff2')}
:root{--black:#000;--violet:#8b5cf6;--yellow:#f7f3c3;--periwinkle:#b9c6f5;--text:#fff;--muted:rgba(255, 255, 255, 0.72);--line:rgba(255, 255, 255, 0.14);--pad:14px;--topbar-h:56px;--content-max:1360px;--font-body:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;--font-display:'Inter Tight','Inter',system-ui,sans-serif}
.wordmark,.page-label{font-family:var(--font-display)}
.topbar{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:10px;height:var(--topbar-h);padding:0 var(--pad);background:rgba(0, 0, 0, 0.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.topbar a{color:inherit;text-decoration:none}
.topbar .wordmark{display:inline-flex;align-items:center;flex:0 0 auto;line-height:0}
.topbar .wordmark img{height:32px;width:auto;display:block}
.topbar .page-label{font-size:17px;font-weight:800;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.topbar .spacer{flex:1 1 auto;min-width:0}
.topbar .desk-links{display:none}
.topbar .nav-signin{font-size:14.5px;font-weight:600;opacity:.88;white-space:nowrap;min-height:44px;display:inline-flex;align-items:center;padding:0 2px}
.topbar .nav-premium{font-size:14px;font-weight:700;white-space:nowrap;background:#7c3aed;color:#fff;border-radius:999px;min-height:36px;display:inline-flex;align-items:center;padding:0 14px}
@media (max-width:430px){.topbar{gap:8px}.topbar.topbar .wordmark img{height:26px}.topbar .nav-signin{font-size:14px;padding:0}.topbar .nav-premium{padding:0 11px}}
@media (max-width:359px){.topbar{gap:6px}.topbar.topbar .wordmark img{height:22px}.topbar .nav-premium{padding:0 9px}}
.topbar .menu-btn{display:none}
.topbar .menu-panel{display:none}
@media (max-width:899px){.topbar .page-label,.topbar .nav-signin,.topbar .nav-premium{display:none}.topbar .menu-btn{width:44px;height:44px;border:0;background:transparent;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;color:#EEEBE3;padding:0;cursor:pointer}.topbar .menu-btn svg{width:28px;height:28px}.topbar .menu-btn .icon-close{display:none}.topbar .menu-btn[aria-expanded="true"] .icon-close{display:block}.topbar .menu-btn[aria-expanded="true"] .icon-menu{display:none}.topbar .menu-panel{position:absolute;top:100%;left:0;right:0;display:none;flex-direction:column;background:#000;border-bottom:1px solid var(--line);padding:6px var(--pad) 12px}.topbar .menu-panel.open{display:flex}.topbar .menu-panel a{min-height:48px;display:flex;align-items:center;font-size:16px;font-weight:600;color:#EEEBE3;text-decoration:none}}
.footer{padding:26px var(--pad) 10px;border-top:1px solid var(--line);margin-top:22px}
.footer .wordmark img{width:140px;height:auto;display:block}
.footer p{color:var(--muted);font-size:13.5px;line-height:1.5}
@media (min-width:700px){:root{--pad:28px}}
@media (min-width:900px){.topbar{gap:22px}.topbar .page-label{display:none}.topbar .desk-links{display:flex;gap:22px;font-size:14.5px;margin-left:12px}.topbar .desk-links a{opacity:.88;min-height:44px;display:inline-flex;align-items:center}.topbar .desk-links a.active{font-weight:700;opacity:1}}
.footer{padding:28px var(--pad) 18px}
.footer-brand p{margin:8px 0 0}
.footer-cols{display:grid;grid-template-columns:1fr 1fr;gap:22px 16px;margin-top:24px}
.footer-col{display:flex;flex-direction:column}
.footer-col-title{font-size:11.5px;letter-spacing:1.5px;font-weight:800;color:var(--periwinkle);margin:0 0 6px}
.footer-col a{color:var(--muted);font-size:14.5px;font-weight:600;min-height:44px;display:inline-flex;align-items:center}
.footer-col a:active{color:#fff}
.footer-legal{margin-top:22px;font-size:12.5px}
@media (min-width:700px){.footer-cols{grid-template-columns:repeat(4,1fr)}}
@media (min-width:1024px){:root{--pad:40px;--content-max:1360px}.footer{width:100%;max-width:var(--content-max);margin-inline:auto}.topbar{padding-inline:max(var(--pad),calc((100vw - var(--content-max)) / 2 + var(--pad)))}}
`;

const headerHtml = (label) => `<header class="topbar">
<a href="${SITE}/" class="wordmark" aria-label="Vine45 home"><img src="/assets/brand/vine45-wordmark-cream.png" alt="" width="560" height="125"></a>
${label ? `<span class="page-label">${esc(label)}</span>\n` : ''}<nav class="desk-links" aria-label="Primary">
<a href="${SITE}/#/">Home</a>
<a href="${SITE}/#/courses">Courses</a>
<a href="${SITE}/#/search">Search</a>
<a href="${SITE}/#/my">My Vine45</a>
<a href="${SITE}/#/premium">Premium</a>
</nav>
<span class="spacer"></span>
<a href="${SITE}/#/signin" class="nav-signin">Sign in</a>
<a href="${SITE}/#/premium" class="nav-premium">Premium</a>
<button type="button" class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="site-menu"><svg class="icon-menu" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="icon-close" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
<nav id="site-menu" class="menu-panel" aria-label="Menu">
<a href="${SITE}/#/">Home</a>
<a href="${SITE}/#/courses">Courses</a>
<a href="${SITE}/#/search">Search</a>
<a href="${SITE}/#/my">My Vine45</a>
<a href="${SITE}/#/premium">Premium</a>
<a href="${SITE}/#/signin">Sign in</a>
</nav>
</header>`;

// Mobile menu toggle for the public pages (the app uses React state
// in Nav.jsx; here a vanilla script at the end of the body flips the
// panel's .open class and the button's aria-expanded, and a tap on
// any panel link closes it again).
const MENU_SCRIPT = `<script>
(function () {
  var btn = document.querySelector('.menu-btn');
  var panel = document.getElementById('site-menu');
  if (!btn || !panel) return;
  function close() {
    panel.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
  }
  btn.addEventListener('click', function () {
    var open = panel.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a')) close();
  });
})();
</script>`;

// Same columns, titles, labels, and order as COLUMNS in Footer.jsx;
// routes are the app hash routes those links point at.
const FOOTER_COLUMNS = [
  {
    title: 'Learn',
    links: [
      ['All courses', '/courses'],
      ['Start here', '/course/structure-of-wine/detail'],
      ['Premium', '/premium'],
      ['Search', '/search'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About Vine45', '/about'],
      ['Why Vine45', '/welcome'],
    ],
  },
  {
    title: 'Account',
    links: [
      ['Sign in', '/signin'],
      ['My Vine45', '/my'],
      ['Settings', '/settings'],
    ],
  },
  {
    title: 'Help and legal',
    links: [
      ['Help & FAQ', '/help'],
      ['Terms', '/terms'],
      ['Privacy', '/privacy'],
    ],
  },
];

const footerHtml = () => `<footer class="footer">
<div class="footer-brand">
<div class="wordmark"><img src="/assets/brand/vine45-wordmark-cream.png" alt="Vine45" width="560" height="125"></div>
<p>Wine Education, Simplified.<br>Wine education for people who sell wine.</p>
</div>
<nav class="footer-cols" aria-label="Footer">
${FOOTER_COLUMNS.map(
  (col) => `<div class="footer-col">
<h2 class="footer-col-title">${esc(col.title)}</h2>
${col.links.map(([label, route]) => `<a href="${SITE}/#${route}">${esc(label)}</a>`).join('\n')}
</div>`,
).join('\n')}
</nav>
<p class="footer-legal">© ${new Date().getFullYear()} Vine45. Please drink responsibly.</p>
</footer>`;

function guideHtml(course) {
  const guide = GUIDES[course.id];
  if (!guide) return '';
  const appUrl = `${SITE}/#/course/${course.id}/detail`;

  const glanceRows = guide.glance
    .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`)
    .join('\n');

  const areas = guide.areas
    .map((a) => `<p><strong>${esc(a.lead)}</strong>${esc(a.rest)}</p>`)
    .join('\n');

  const levelLines = [...guide.levels]
    .reverse()
    .map(
      (lv) =>
        `<p class="pyr-ex"><strong>${esc(lv.name)} · ${esc(lv.share)}.</strong> On the label: ${esc(lv.example)}</p>`,
    )
    .join('\n');

  const callouts = guide.labelCallouts
    .map((c) => `<li>${esc(c)}</li>`)
    .join('\n');

  const questions = guide.questions
    .map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`)
    .join('\n');

  return `<section class="guide">
<style>
.guide{color:#EEEBE3;font-size:18px;line-height:1.62}
.guide h1{font-family:"Inter Tight",Inter,system-ui,sans-serif;font-size:clamp(32px,6vw,44px);line-height:1.08;color:#EEEBE3;margin:0 0 14px;letter-spacing:-.02em}
.guide h2{font-family:"Inter Tight",Inter,system-ui,sans-serif;font-size:26px;color:#EEEBE3;margin:36px 0 10px}
.guide h3{font-family:"Inter Tight",Inter,system-ui,sans-serif;color:#EEEBE3;margin:20px 0 6px;font-size:20px}
@media(max-width:700px){.guide h2{font-size:24px}}
.guide p{max-width:720px;margin:0 0 14px}
.guide a{color:#EEEBE3;text-decoration:underline;text-underline-offset:3px}
.g-quick{font-size:20px;line-height:1.55;font-weight:400;color:rgba(238,235,227,.75)}
.g-byline{display:flex;align-items:center;gap:14px;margin:24px 0 4px}
.g-byline img{width:56px;height:56px;border-radius:50%;object-fit:cover;display:block;border:2px solid #5B0F39}
.g-who{font-weight:700}
.g-glance{background:#000000;border:1px solid #5B0F39;border-radius:14px;padding:18px 20px;max-width:720px;margin-top:20px}
.g-glance h2{margin:0 0 10px;font-size:20px;color:#EEEBE3}
.g-glance dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 16px}
.g-glance dt{font-weight:700;color:#EEEBE3}
.g-glance dd{margin:0}
.g-map{margin:26px 0 6px}
.g-map img{width:100%;max-width:560px;height:auto;display:block;margin:0 auto;border-radius:14px}
.g-map figcaption{text-align:center;color:rgba(238,235,227,.6);font-size:15px;margin-top:8px}
.g-pyrimg{width:100%;max-width:720px;height:auto;display:block;margin:16px 0 18px}
.pyr-ex{margin:0 0 8px;font-size:16px;color:rgba(238,235,227,.7);max-width:720px}
.pyr-ex strong{color:#EEEBE3}
.g-labelwrap{display:flex;gap:26px;align-items:flex-start;flex-wrap:wrap}
.g-labelwrap img{width:100%;max-width:400px;height:auto;flex:0 0 auto;display:block}
.g-callouts{margin:6px 0 0;padding:0;max-width:420px;list-style:none;counter-reset:co}
.guide .g-callouts li{background:none;border:none;border-radius:0;padding:7px 0 7px 42px;position:relative}
.g-callouts li::before{counter-increment:co;content:counter(co);position:absolute;left:0;top:5px;width:27px;height:27px;border-radius:50%;background:#5B0F39;color:#EEEBE3;font-weight:700;font-size:15px;line-height:27px;text-align:center}
.g-cols{display:grid;grid-template-columns:1fr 1fr;gap:14px 26px;max-width:720px}
@media(max-width:700px){.g-cols{grid-template-columns:1fr}}
.g-panel{background:#000000;border:1px solid #5B0F39;border-radius:14px;padding:16px 18px}
.g-panel h3{margin-top:0}
.g-panel p{margin-bottom:0}
.g-course{background:#5B0F39;color:#EEEBE3;border:1px solid #5B0F39;border-radius:16px;padding:24px;margin-top:36px;max-width:720px}
.g-course h2{color:#EEEBE3;margin:0 0 10px}
.g-course p{color:rgba(238,235,227,.85)}
.g-meta{font-size:15px}
.g-btn{display:inline-block;background:#EEEBE3;color:#5B0F39;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:999px;margin-top:6px}
.guide a.g-btn{color:#5B0F39;text-decoration:none}
.g-sources{font-size:14px;color:rgba(238,235,227,.6);margin-top:22px}
</style>
<h1>${esc(guide.h1)}</h1>
<p class="g-quick">${esc(guide.quickAnswer)}</p>
<p><a href="${appUrl}">${esc(guide.ctaLabel)}</a></p>
<div class="g-byline"><img src="${esc(guide.photo)}" alt="${esc(guide.bylineName)}" width="56" height="56"><div class="g-who">By ${esc(guide.bylineName)}</div></div>
<div class="g-glance"><h2>${esc(guide.glanceHeading)}</h2>
<dl>
${glanceRows}
</dl></div>
<figure class="g-map">
<img src="${esc(guide.mapImage)}" alt="${esc(guide.mapAlt)}">
<figcaption>${esc(guide.mapCaption)}</figcaption>
</figure>
<h2>${esc(guide.areasHeading)}</h2>
${areas}
<h2>${esc(guide.levelsHeading)}</h2>
<p>${esc(guide.levelsIntro)}</p>
<img class="g-pyrimg" src="${esc(guide.pyramidImage)}" alt="${esc(guide.pyramidAlt)}">
${levelLines}
<p>${esc(guide.levelsNote)}</p>
<h2>${esc(guide.labelHeading)}</h2>
<p>${esc(guide.labelIntro)}</p>
<div class="g-labelwrap">
<img src="${esc(guide.labelImage)}" alt="${esc(guide.labelAlt)}">
<ol class="g-callouts">
${callouts}
</ol>
</div>
<h2>${esc(guide.tasteHeading)}</h2>
<div class="g-cols">
<div class="g-panel"><h3>${esc(guide.tasteRed.heading)}</h3>
<p>${esc(guide.tasteRed.text)}</p></div>
<div class="g-panel"><h3>${esc(guide.tasteWhite.heading)}</h3>
<p>${esc(guide.tasteWhite.text)}</p></div>
</div>
<h2>${esc(guide.floorHeading)}</h2>
<p>${esc(guide.floorText)}</p>
<h2>${esc(guide.questionsHeading)}</h2>
${questions}
<div class="g-course">
<h2>${esc(guide.courseHeading)}</h2>
<p>${esc(guide.courseText)}</p>
<p class="g-meta">${esc(guide.courseMeta)}</p>
<a class="g-btn" href="${appUrl}">${esc(guide.ctaLabel)}</a>
</div>
<p class="g-sources">${esc(guide.sources)}</p>
</section>
`;
}


function pageHtml(course) {
  const seo = seoFor(course);
  const guide = GUIDES[course.id];
  const isFree = course.tier === 'free';
  const n = lessonCount(course);
  const url = `${SITE}/courses/${course.id}/`;
  const appUrl = `${SITE}/#/course/${course.id}/detail`;
  const poster = `${SITE}/assets/posters/${course.id}.jpg`;
  const outcomes = (course.outcomes || []).slice(0, 6);
  const faqs = faqFor(course);
  const cat = categoryFor(course);
  const catUrl = `${SITE}/categories/${cat.slug}/`;

  // Guide pages use a restricted palette (Elias's ruling, 2027-01-02):
  // black, cream, and burgundy only, no violet, periwinkle, or pale
  // yellow anywhere on the page. Non-guide pages keep the wider
  // design-system palette, byte for byte.
  const pal = guide
    ? {
        link: '#EEEBE3',
        h3: '#EEEBE3',
        logoB: '#EEEBE3',
        tag: '#EEEBE3',
        ctaBg: '#5B0F39',
        num: '#EEEBE3',
        noteBorder: '#5B0F39',
        noteText: '#EEEBE3',
        focus: '#EEEBE3',
        skipBg: '#EEEBE3',
      }
    : {
        link: '#b9c6f5',
        h3: '#b9c6f5',
        logoB: '#b9c6f5',
        tag: '#f7f3c3',
        ctaBg: '#8B5CF6',
        num: '#f7f3c3',
        noteBorder: '#8B5CF6',
        noteText: '#B9C6F5',
        focus: '#b9c6f5',
        skipBg: '#f7f3c3',
      };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: seo.description,
    url,
    provider: { '@type': 'Organization', name: 'Vine45', url: SITE },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: `PT${n * 5}M`,
    },
    offers: {
      '@type': 'Offer',
      category: 'Subscription',
      price: '10',
      priceCurrency: 'USD',
      url: appUrl,
    },
  };

  let lessonNumber = 0;
  const modulesHtml = course.modules
    .map((m) => {
      const items = m.lessons
        .map((l) => {
          lessonNumber += 1;
          return `<li><span>${lessonNumber}</span>${esc(l.title)}</li>`;
        })
        .join('\n');
      return `<h3>${esc(m.title)}</h3>\n<ol>\n${items}\n</ol>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(seo.title)}</title>
<meta name="description" content="${esc(seo.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Vine45">
<meta property="og:title" content="${esc(seo.title)}">
<meta property="og:description" content="${esc(seo.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${poster}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(seo.title)}">
<meta name="twitter:description" content="${esc(seo.description)}">
<meta name="twitter:image" content="${poster}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>${guide ? `
<script type="application/ld+json">${JSON.stringify(articleJsonLd(course, guide, seo.description, url, poster))}</script>` : ''}
${guide ? '' : `<script type="application/ld+json">${JSON.stringify(faqJsonLd(faqs))}</script>`}
<script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd([[ 'Home', `${SITE}/` ], [ cat.name, catUrl ], [ course.title, url ]]))}</script>
<style>${CHROME_CSS}
body{margin:0;background:#0A0A0A;color:#EEEBE3;font-family:Inter,system-ui,sans-serif;line-height:1.55}
.wrap{max-width:980px;margin:auto;padding:28px 20px 56px}
.hero{display:grid;grid-template-columns:1.35fr .65fr;gap:34px;align-items:start}
@media(max-width:700px){.hero{grid-template-columns:1fr}}
h1{font-size:clamp(42px,7vw,72px);line-height:.98;margin:10px 0 16px;letter-spacing:-.03em}
.herotitle{font-size:clamp(42px,7vw,72px);line-height:.98;margin:10px 0 16px;letter-spacing:-.03em;font-weight:700}
.lede{font-size:20px;color:rgba(238,235,227,.75);max-width:620px}
.meta{color:rgba(238,235,227,.65);margin:18px 0}
.cta{display:inline-block;background:${pal.ctaBg};color:#FFFFFF;text-decoration:none;font-weight:800;padding:14px 20px;border-radius:999px}
.small{color:rgba(238,235,227,.65);font-size:14px;margin-top:10px}
img.poster{width:100%;border-radius:18px;display:block}
section{margin-top:44px}
h2{font-size:30px;margin-bottom:12px}
h3{color:${pal.h3};margin:26px 0 10px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.card{background:#000000;border:1px solid #5B0F39;border-radius:16px;padding:18px}
ol{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px}
li{background:#000000;border:1px solid #5B0F39;border-radius:12px;padding:13px 15px}
li span{color:${pal.num};font-weight:800;margin-right:12px}
.note{background:#0A0A0A;border:1px solid ${pal.noteBorder};border-radius:16px;padding:18px;color:${pal.noteText}}
a{color:${pal.link}}
.related{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}
.related a{display:block;text-decoration:none;color:#EEEBE3}
.related img{width:100%;border-radius:14px;display:block;aspect-ratio:2/3;object-fit:cover}
.related span{display:block;margin-top:8px;font-weight:700}
.related small{color:rgba(238,235,227,.65)}
:focus-visible{outline:2px solid ${pal.focus};outline-offset:2px}
.skip{position:absolute;left:-9999px;top:12px;background:${pal.skipBg};color:#000000;padding:12px 18px;border-radius:8px;font-weight:800;z-index:10}
.skip:focus{left:12px}
@media (prefers-reduced-motion: reduce){*{transition:none!important;animation:none!important}}
.crumbs{color:rgba(238,235,227,.55);font-size:14px;margin-bottom:22px}
.crumbs a{color:${pal.link};text-decoration:underline;text-underline-offset:3px;display:inline-flex;align-items:center;min-height:44px}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${headerHtml('Course')}
<main class="wrap" id="main">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${SITE}/">Home</a> &rsaquo; <a href="${catUrl}">${esc(cat.name)}</a> &rsaquo; <span aria-current="page">${esc(course.title)}</span></nav>
${guide ? '' : `<div class="hero">
<div>
<h1>${esc(seo.h1)}</h1>
<p class="lede">${esc(course.synopsis || seo.description)}</p>
<p class="meta">${esc(course.level || 'All levels')} &middot; ${n} lessons &middot; Audio narration &middot; Follow along text</p>
${isFree
  ? `<a class="cta" href="${appUrl}">Start learning free</a>
<p class="small">This course is free, start to finish. No subscription needed.</p>`
  : `<a class="cta" href="${appUrl}">Start free for 7 days</a>
<p class="small">Then $10 a month or $100 a year. Cancel anytime.</p>`}
</div>
<img class="poster" src="/assets/posters/${course.id}.jpg" alt="${esc(course.title)} course poster">
</div>
`}${guideHtml(course)}${
  outcomes.length
    ? `<section><h2>What you will be able to do</h2><div class="grid">${outcomes
        .map((o) => `<div class="card">${esc(o)}</div>`)
        .join('')}</div></section>`
    : ''
}
<section><h2>Inside the course</h2>
${modulesHtml}
</section>
${guide ? '' : `<section><h2>Who this is for</h2>
<p>${esc(audienceFor(course))}</p></section>
<section><h2>Questions people ask</h2>
${faqs.map(([q, a]) => `<p><strong>${esc(q)}</strong><br>${esc(a)}</p>`).join('\n')}
</section>`}
${isFree
  ? `<section class="note"><strong>This course is free.</strong> Every lesson, narration included, start to finish. Premium opens the rest of the Vine45 library when you are ready. <a href="${appUrl}">Open ${esc(course.title)} in Vine45</a>.</section>`
  : `<section class="note"><strong>One subscription, every course.</strong> Premium opens the full Vine45 library, not just ${esc(course.title)}. <a href="${appUrl}">Open ${esc(course.title)} in Vine45</a>.</section>`}
<section><h2>Keep exploring</h2><div class="related">${relatedFor(course)
  .map(
    (r) =>
      `<a href="${SITE}/courses/${r.id}/"><img src="/assets/posters/${r.id}.jpg" alt="" loading="lazy"><span>${esc(r.title)}</span><small>${esc(r.row)} &middot; ${lessonCount(r)} lessons</small></a>`,
  )
  .join('')}</div></section>
</main>
${footerHtml()}
${MENU_SCRIPT}
</body>
</html>
`;
}

function categoryPageHtml(cat) {
  const url = `${SITE}/categories/${cat.slug}/`;
  const appUrl = `${SITE}/#/courses`;
  const poster = `${SITE}/assets/posters/${cat.courses[0].id}.jpg`;
  const others = categories().filter((c) => c.slug !== cat.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: `${cat.name} courses on Vine45`,
        url,
        itemListElement: cat.courses.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          url: `${SITE}/courses/${c.id}/`,
        })),
      },
      breadcrumbJsonLd([
        ['Home', `${SITE}/`],
        [cat.name, url],
      ]),
    ],
  };

  const cards = cat.courses
    .map(
      (c) => `<a class="course-card" href="${SITE}/courses/${c.id}/">
<img src="/assets/posters/${c.id}.jpg" alt="" loading="lazy">
<span class="course-title">${esc(c.title)}</span>
<small>${esc(c.level || 'All levels')} &middot; ${lessonCount(c)} lessons</small>
<span class="course-syn">${esc(c.synopsis || '')}</span>
</a>`,
    )
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(cat.title)}</title>
<meta name="description" content="${esc(cat.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Vine45">
<meta property="og:title" content="${esc(cat.title)}">
<meta property="og:description" content="${esc(cat.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${poster}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(cat.title)}">
<meta name="twitter:description" content="${esc(cat.description)}">
<meta name="twitter:image" content="${poster}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<style>${CHROME_CSS}
body{margin:0;background:#0A0A0A;color:#EEEBE3;font-family:Inter,system-ui,sans-serif;line-height:1.55}
.wrap{max-width:980px;margin:auto;padding:28px 20px 56px}
.crumbs{color:rgba(238,235,227,.55);font-size:14px;margin-bottom:22px}
.crumbs a{color:#b9c6f5;text-decoration:underline;text-underline-offset:3px;display:inline-flex;align-items:center;min-height:44px}
h1{font-size:clamp(42px,7vw,72px);line-height:.98;margin:10px 0 16px;letter-spacing:-.03em}
.lede{font-size:20px;color:rgba(238,235,227,.75);max-width:680px}
.meta{color:rgba(238,235,227,.65);margin:18px 0}
.cta{display:inline-block;background:#8B5CF6;color:#FFFFFF;text-decoration:none;font-weight:800;padding:14px 20px;border-radius:999px}
.small{color:rgba(238,235,227,.65);font-size:14px;margin-top:10px}
section{margin-top:44px}
h2{font-size:30px;margin-bottom:12px}
a{color:#b9c6f5}
.course-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px}
.course-card{display:block;text-decoration:none;color:#EEEBE3;background:#000000;border:1px solid #5B0F39;border-radius:16px;padding:14px}
.course-card img{width:100%;border-radius:12px;display:block;aspect-ratio:2/3;object-fit:cover}
.course-title{display:block;margin-top:12px;font-weight:800;font-size:18px}
.course-card small{color:rgba(238,235,227,.65)}
.course-syn{display:block;margin-top:8px;color:rgba(238,235,227,.75);font-size:15px}
.note{background:#0A0A0A;border:1px solid #8B5CF6;border-radius:16px;padding:18px;color:#B9C6F5}
.cat-links{display:flex;flex-wrap:wrap;gap:8px 18px}
.cat-links a{text-decoration:none}
:focus-visible{outline:2px solid #b9c6f5;outline-offset:2px}
.skip{position:absolute;left:-9999px;top:12px;background:#f7f3c3;color:#000000;padding:12px 18px;border-radius:8px;font-weight:800;z-index:10}
.skip:focus{left:12px}
@media (prefers-reduced-motion: reduce){*{transition:none!important;animation:none!important}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${headerHtml(cat.name)}
<main class="wrap" id="main">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${SITE}/">Home</a> &rsaquo; <span aria-current="page">${esc(cat.name)}</span></nav>
<h1>${esc(cat.h1)}</h1>
<p class="lede">${esc(cat.intro)}</p>
<p class="meta">Audio narration &middot; Follow along text &middot; A selling challenge closes every course</p>
<a class="cta" href="${appUrl}">Start free for 7 days</a>
<p class="small">Then $10 a month or $100 a year. Cancel anytime.</p>
<section><h2>${cat.courses.length === 1 ? 'The course' : 'The courses'}</h2>
<div class="course-grid">
${cards}
</div></section>
<section class="note"><strong>One subscription, every course.</strong> Premium opens the full Vine45 library, not just ${esc(cat.name)}. <a href="${appUrl}">Browse the library in Vine45</a>.</section>
<section><h2>Browse other categories</h2>
<div class="cat-links">${others
    .map((o) => `<a href="${SITE}/categories/${o.slug}/">${esc(o.name)}</a>`)
    .join('')}</div></section>
</main>
${footerHtml()}
${MENU_SCRIPT}
</body>
</html>
`;
}

async function main() {
  const coursesDir = path.join(PUBLIC_DIR, 'courses');
  const categoriesDir = path.join(PUBLIC_DIR, 'categories');
  // Clean rebuild so removed/renamed courses never leave stale pages.
  await rm(coursesDir, { recursive: true, force: true });
  await rm(categoriesDir, { recursive: true, force: true });

  for (const course of courses) {
    const dir = path.join(coursesDir, course.id);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), pageHtml(course));
  }

  const cats = categories();
  for (const cat of cats) {
    const dir = path.join(categoriesDir, cat.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), categoryPageHtml(cat));
  }

  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE}/`, priority: '1.0' },
    ...cats.map((cat) => ({ loc: `${SITE}/categories/${cat.slug}/`, priority: '0.9' })),
    ...courses.map((c) => ({ loc: `${SITE}/courses/${c.id}/`, priority: '0.8' })),
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${u.priority}</priority></url>`,
  )
  .join('\n')}
</urlset>
`;
  await writeFile(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemap);
  await writeFile(
    path.join(PUBLIC_DIR, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
  );

  console.log(
    `SEO pages: ${courses.length} course pages + ${cats.length} category pages + sitemap.xml (${urls.length} urls) + robots.txt written to app/public/`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
