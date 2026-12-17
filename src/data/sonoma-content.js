// Real content for the Sonoma County series, Wine Regions, commissioned
// by Elias 2026-12-16. Trimmed to the 9 core AVAs at his direction,
// each its own episode. Freeman documentary house voice. Narrator I
// (voices.js rotation); audio at
// public/audio/sonoma-county/sonoma-county-l<N>.mp3, quiz none.
// Shape mirrors napa-content.js. Worth Knowing sits after section one
// on the page and in narration scripts.

export const sonomaContent = {
  "Understanding Sonoma County": {
    "minutes": 5,
    "sections": [
      {
        "heading": "Bigger than the neighbor, quieter about it",
        "paragraphs": [
          "Sonoma County does not announce itself the way Napa does. It spreads out. From the cold Pacific shore in the west to the Mayacamas Mountains along the Napa line in the east, this is a large county with room to be many places at once. Vineyards sit beside redwood forest, dairy pasture, apple orchards, and small towns that still feel like towns. The wine is serious. The posture is not.",
          "That size is the first lesson. Sonoma is not one valley with one famous grape. It is a collection of valleys, ridges, and coastal hills, each arguing for a different wine. A guest who says they love Sonoma has told you almost nothing yet. Your job, gently, is to find out which Sonoma they mean."
        ]
      },
      {
        "heading": "Nine names that matter most",
        "paragraphs": [
          "Inside the county sit nineteen American Viticultural Areas, or AVAs, and some nest inside others, the way a neighborhood sits inside a city. This course focuses on the nine names that matter most on a wine list, from Los Carneros, shared with Napa, and Petaluma Gap, reaching into Marin, to Dry Creek Valley in the warm north. Learn these nine well and you can place almost any Sonoma bottle a guest describes. That is why a Sonoma section on a wine list should be organized by place and style, not treated as one flavor with many labels.",
          "Two forces organize it all. The Pacific Ocean cools the west and sends fog and wind inland through gaps in the hills. Distance from that ocean warms the east and north. Add mountains, rivers, and soils that change from clay to volcanic rock to sandy loam, and you understand why one county can pour delicate Pinot Noir and dense Cabernet Sauvignon without contradiction."
        ],
        "visual": {
          "type": "map",
          "src": "assets/maps/sonoma-9-avas.jpg",
          "title": "The 9 core AVAs",
          "alt": "Map of Sonoma County showing the 9 core AVAs: Los Carneros, Petaluma Gap, Sonoma Valley, Sonoma Coast, West Sonoma Coast, Fort Ross-Seaview, Russian River Valley, Alexander Valley and Dry Creek Valley, from the Pacific Ocean in the west to the Mayacamas Mountains in the east.",
          "caption": "Nine core districts, one county. The coast pours bright. The inland valleys pour ripe.",
          "credit": "Map: Esri, HERE, Garmin, © OpenStreetMap contributors"
        }
      },
      {
        "heading": "Many grapes, no single crown",
        "paragraphs": [
          "Pinot Noir and Chardonnay lead in the cool districts, and they carry much of Sonoma’s reputation. But Cabernet Sauvignon rules warmer Alexander Valley and the mountain slopes above Sonoma Valley. Zinfandel owns old vineyards in Dry Creek Valley. Syrah, Merlot, and Sauvignon Blanc all find ground that suits them. Diversity is not a slogan here. It is the planting plan.",
          "For service, that range is a gift. One county can cover a whole table, from sparkling wine to a structured red for steak. Start with curiosity, not a lecture. Try it at the table: “Sonoma runs from cold ocean ridges to warm inland valleys, so tell me what you enjoy, bright Pinot Noir or richer Cabernet, and I will point to the right corner of the county.”"
        ]
      }
    ],
    "callout": {
      "label": "Worth knowing",
      "text": "Sonoma County itself is a county name on a label, not one of the nineteen AVAs. When a bottle names a smaller AVA, the grower is claiming a more specific place and, usually, a more specific style."
    },
    "tasteThis": "Pour a coastal Pinot Noir beside an inland Cabernet Sauvignon, both from Sonoma. Do not ask which is better. Ask how far each vineyard sat from the ocean. You will taste the answer.",
    "takeaways": [
      "Sonoma is a large, diverse county, not a single valley with a single grape.",
      "Nine core AVAs run from cold Pacific ridges to warm inland valleys and mountains.",
      "Ask guests which Sonoma they love, then pour the corner that matches."
    ],
    "audio": "audio/sonoma-county/sonoma-county-l1.mp3"
  },
  "Coast vs Inland": {
    "minutes": 5,
    "sections": [
      {
        "heading": "The ocean sets the terms",
        "paragraphs": [
          "Every Sonoma wine begins with a negotiation with the Pacific. Near the coast, summer fog arrives like a regular guest, cool air slides over the ridges, and afternoons can stay in the 60s Fahrenheit, roughly 16 to 20 degrees Celsius, while inland towns bake. Grapes ripen slowly there. Sugar climbs at a walking pace. Acidity stays. Flavor arrives before softness does, which is exactly what fine Pinot Noir and Chardonnay require.",
          "Move inland, away from that cold water, and the negotiation changes. Fog burns off earlier or never arrives. Afternoons reach the 80s and 90s Fahrenheit, about 27 to 35 degrees Celsius. Cabernet Sauvignon, Zinfandel, and Merlot ripen fully, building darker fruit and rounder texture. Neither side is superior. They are simply answering different questions posed by the same ocean."
        ],
        "visual": {
          "type": "compare",
          "title": "Coast and inland, side by side",
          "columns": [
            "Coast",
            "Inland"
          ],
          "rows": [
            {
              "label": "Climate",
              "a": "Fog, wind, cool afternoons",
              "b": "Sun, warmth, earlier fog lift"
            },
            {
              "label": "Grapes",
              "a": "Pinot Noir, Chardonnay, Syrah",
              "b": "Cabernet, Zinfandel, Merlot"
            },
            {
              "label": "Fruit",
              "a": "Red, citrus, savory, lifted",
              "b": "Dark, ripe, generous"
            },
            {
              "label": "Structure",
              "a": "Bright acidity, fine tannin",
              "b": "Fuller body, softer tannin"
            },
            {
              "label": "At the table",
              "a": "“The bright, coastal one”",
              "b": "“The rich, sun-ripened one”"
            }
          ],
          "caption": "Distance from the Pacific is Sonoma’s master dial. Learn to read it."
        }
      },
      {
        "heading": "Gaps, ridges, and exceptions",
        "paragraphs": [
          "The line between coast and inland is not straight, because hills interrupt it. Wind finds gaps, like the Petaluma Gap in the south, and pours cold air deep into places that look inland on a map. Ridges rise above the fog into morning sun, yet stay cool at night. A vineyard ten miles from the ocean can be colder than one five miles away, if the wind has a road to it. Elevation adds one more turn of the dial, because a high ridge can catch sun all day and still keep the cool night air that protects acidity and aroma.",
          "Soils complicate the story further. Coastal ridges often give thin, rocky ground and small crops. Inland valleys offer deeper alluvial soils along rivers, with more vigor and generosity. Mountain sites inland can still produce firm, structured wine. Coast versus inland is a compass, not a cage. It points you in the right direction, then asks you to look at the specific place."
        ]
      },
      {
        "heading": "Using the dial at the table",
        "paragraphs": [
          "Guests rarely ask for acidity or hang time. They ask for something bright, or something rich, or a red that will not overwhelm the fish. Those requests map cleanly onto this divide. Bright and food-flexible points toward the coast. Rich and warming points inland. A guest torn between them is telling you they want balance, and the middle districts of Sonoma were practically built for that guest.",
          "Keep the language human. Geography first, benefit second, no weather report required. Then pour with confidence, because the county will back you up. Say it this way at the table: “In Sonoma, the closer the vineyard is to the ocean, the brighter and fresher the wine. Farther inland it gets richer and riper. Which direction sounds like your dinner?”"
        ]
      }
    ],
    "callout": {
      "label": "Worth knowing",
      "text": "Fog is not the enemy of ripeness. It slows sugar accumulation while flavor develops, so coastal grapes can taste fully ripe at lower alcohol. That balance is why cool Sonoma sites are prized."
    },
    "tasteThis": "Taste a West Sonoma Coast Chardonnay beside a warmer inland Chardonnay. Look for citrus and salinity in one, stone fruit and roundness in the other. Same grape, same county, different distance from cold water.",
    "takeaways": [
      "The Pacific cools western Sonoma with fog and wind, slowing ripening and preserving acidity.",
      "Inland districts run warmer and ripen Cabernet, Zinfandel, and Merlot more fully.",
      "Steer guests by mood: bright points coastal, rich points inland."
    ],
    "audio": "audio/sonoma-county/sonoma-county-l2.mp3"
  },
  "Los Carneros": {
    "minutes": 5,
    "sections": [
      {
        "heading": "A shore shared by two counties",
        "paragraphs": [
          "Los Carneros lies along the northern shore of San Pablo Bay, at the southern edge of both Sonoma and Napa. The appellation was established in 1983, and it ignores the county line completely, because the weather does. Every afternoon, cool air pushes in off the bay. Fog follows. Vineyards that looked warm at noon can feel the chill by dinner, and the grapes ripen on that daily rhythm.",
          "The land is low and rolling, more pasture than mountain. Soils are heavy clay, shallow in many places, holding winter rain and draining poorly. Roots work hard for water in summer and sit in damp ground in winter. It sounds unkind. For Pinot Noir and Chardonnay, that restraint, paired with bay wind, is precisely the kindness the wine needed. The name is Spanish for the rams once grazed on these bayshore pastures, a reminder of the ranching history beneath the vines."
        ]
      },
      {
        "heading": "Pinot, Chardonnay, and bubbles",
        "paragraphs": [
          "This is Burgundy grape country, and sparkling wine country. Chardonnay keeps citrus, green apple, and a saline edge, with acidity firm enough to carry a meal. Pinot Noir leans toward red cherry, cranberry, tea leaf, and earth rather than plush black fruit. The wines feel tailored. Nothing spills over the edges. A jacket in July, as the locals might say, and proud of it. Growers here plan around that wind the way sailors plan around a tide, because it arrives with a reliability most farming regions would envy.",
          "Sparkling producers prize Carneros for the same reason. Grapes picked for bubbles need freshness before richness, and a cold, windy shore delivers that naturally. You will also find some Merlot and Syrah in warmer pockets, but they are supporting actors. The headline has been the same for decades, and the bay renews the contract every afternoon."
        ]
      },
      {
        "heading": "Sonoma’s cool southern door",
        "paragraphs": [
          "On a list, Los Carneros answers the guest who wants California wine with restraint. It pairs beautifully with salmon, duck, mushrooms, and anything where acidity should refresh rather than decorate. For a table starting with oysters or crudo, a Carneros sparkling wine or Chardonnay sets a tone of precision before the richer bottles arrive. It is an opener that behaves like a headliner.",
          "Name the place and the wind, and the style explains itself. Guests who thought California Pinot was always ripe and soft will taste the correction, and corrections that taste this good tend to be forgiven. Say it at the table: “Los Carneros sits on San Pablo Bay, shared by Sonoma and Napa, and the afternoon wind keeps this Pinot Noir bright, earthy, and fresh rather than big.”"
        ]
      }
    ],
    "callout": {
      "label": "Worth knowing",
      "text": "Los Carneros was approved in 1983 and is defined by bay climate, not by county. A Carneros label can come from the Sonoma side or the Napa side, and the wind treats both the same."
    },
    "tasteThis": "Pour a Carneros Pinot Noir and follow the finish. Red fruit first, then earth, then freshness that lingers. That last impression is the afternoon bay wind, still doing its work in the glass.",
    "takeaways": [
      "Los Carneros, established in 1983, spans Sonoma and Napa along San Pablo Bay.",
      "Bay wind, fog, and shallow clay suit Pinot Noir, Chardonnay, and sparkling wine.",
      "Sell it as bright and earthy, California wine with restraint and food-friendly acidity."
    ],
    "audio": "audio/sonoma-county/sonoma-county-l3.mp3"
  },
  "Petaluma Gap": {
    "minutes": 5,
    "sections": [
      {
        "heading": "A doorway for the wind",
        "paragraphs": [
          "West of the town of Petaluma, the coastal hills drop low enough to leave a doorway. Through that gap, cold Pacific air rushes inland toward San Pablo Bay, following the path of least resistance, as air and water always do. The Petaluma Gap AVA, approved in 2017 across southern Sonoma and northern Marin, was drawn around that moving air. Few appellations are defined so honestly by weather.",
          "The pattern is dependable. Mornings bring fog. By early afternoon the wind rises, often strong enough to bend trees and remind vineyard workers to hold on to their hats. Temperatures fall. Ripening pauses. Grapes get extra days on the vine to build flavor without piling up sugar, and the season stretches long and cool. The town itself sits at the sheltered heart of the gap, close enough to feel every afternoon shift in the air."
        ]
      },
      {
        "heading": "Thick skins, bright wines",
        "paragraphs": [
          "Wind changes the grape itself. Berries stay smaller, skins grow thicker, and that ratio matters. More skin means more color, more tannin, and more flavor in Pinot Noir and Syrah, while the cold keeps acidity high. Chardonnay comes out taut and citrus-driven, with stone fruit held in check. These are wines with posture. They stand up straight in the glass. On the strongest afternoons the vines close down briefly to conserve water, another small hardship that slows sugar and protects the freshness in the fruit.",
          "Soils here are largely clay and loam over older marine deposits, fertile enough to need managing, in a landscape of rolling pasture and scattered oak. This was dairy and ranch country long before it was wine country, and vineyards still share the view with cattle. The rusticity is real. So is the precision in the bottle, which surprises guests expecting something simple from a young AVA."
        ]
      },
      {
        "heading": "The windy name guests remember",
        "paragraphs": [
          "Petaluma Gap gives you a story a guest can picture in one sentence, and pictured stories sell. It suits the drinker who loves Pinot Noir with energy, Syrah with a savory, peppery edge, or Chardonnay that cuts through rich food instead of joining it. Think roast chicken, grilled salmon, mushroom dishes, and anything with herbs that a softer wine might flatten.",
          "Keep the pitch to the wind and the result. Guests remember a place they can feel, and this one is still blowing through the glass. Say it at the table: “Petaluma Gap is a wind corridor from the Pacific, approved in 2017, and that daily blast keeps the Pinot Noir bright, structured, and savory.”"
        ]
      }
    ],
    "callout": {
      "label": "Worth knowing",
      "text": "Petaluma Gap was approved in 2017 and crosses Sonoma and Marin counties. Its boundary follows a wind pattern, afternoon air funneled from the Pacific to San Pablo Bay, more than any soil line."
    },
    "tasteThis": "Taste a Petaluma Gap Pinot Noir beside a warmer Russian River example. Look for firmer tannin, brighter acidity, and a savory edge. That structure is wind, translated into texture. The wind leaves fingerprints.",
    "takeaways": [
      "Petaluma Gap, approved in 2017, spans Sonoma and Marin along a Pacific wind corridor.",
      "Daily wind and fog produce small, thick-skinned grapes and a long, cool season.",
      "Pinot Noir, Chardonnay, and Syrah pour bright, structured, and savory."
    ],
    "audio": "audio/sonoma-county/sonoma-county-l4.mp3"
  },
  "Sonoma Valley": {
    "minutes": 5,
    "sections": [
      {
        "heading": "The valley of the moon",
        "paragraphs": [
          "Sonoma Valley runs north from San Pablo Bay toward Santa Rosa, held between the Mayacamas Mountains in the east and the Sonoma Mountains in the west. It is the county’s oldest AVA, established in 1981, and its history runs far deeper than the paperwork. Buena Vista winery dates to 1857. The town of Sonoma was founded before California was a state. Wine here is not a trend. It is an inheritance.",
          "The western mountains shelter the valley from the wettest coastal weather, while cool air slips in from the bay in the south. So the valley warms as you travel north. Near Carneros, mornings are cold and Pinot Noir thrives. Around Glen Ellen and Kenwood, afternoons are generous, and Cabernet Sauvignon and Zinfandel ripen with confidence. One valley, a gradual change of mood."
        ]
      },
      {
        "heading": "A valley that grows almost everything",
        "paragraphs": [
          "Sonoma Creek threads the floor, leaving alluvial soils of gravel, loam, and clay, while the slopes on both sides rise into volcanic rock. That variety explains the planting. Cabernet Sauvignon and Merlot on the warm floor and benches. Zinfandel in old vineyards with gnarled trunks. Chardonnay and Sauvignon Blanc where the air stays cooler. Syrah on hillsides. Few valleys offer a list this wide without losing quality. Old stone wineries, family vineyards, and newer estates share the same roads here, and that continuity gives the valley a settled confidence guests can feel.",
          "The style, broadly, is ripe but composed. Sonoma Valley Cabernet shows dark fruit, cedar, and firm yet approachable tannin. Zinfandel brings brambly berry and spice without the heaviness of hotter regions. Whites keep freshness because nights cool down and the bay is never entirely out of reach. It is a valley that learned balance before balance was fashionable."
        ]
      },
      {
        "heading": "History you can pour",
        "paragraphs": [
          "For guests, Sonoma Valley is the approachable classic. The names are familiar, the town is charming, and the wines rarely demand a lecture. A valley Cabernet beside grilled steak, a Zinfandel with barbecue or sausage, a Chardonnay to open the meal. Smaller hillside districts sit inside this AVA too, each a more specific claim on the label.",
          "Lead with age and range, then narrow to the bottle. History earns attention. Balance earns the second glass. This valley reliably provides both, and has for a very long time. Say it at the table: “Sonoma Valley is the county’s oldest wine valley, established as an AVA in 1981, warm enough for ripe Cabernet and still cooled by the bay at night, so it stays balanced.”"
        ]
      }
    ],
    "callout": {
      "label": "Worth knowing",
      "text": "Sonoma Valley became an AVA in 1981, the first in the county. A smaller district name on the label means a more specific hillside claim inside it."
    },
    "tasteThis": "Taste a Sonoma Valley Cabernet and look for ripeness with a spine. Dark fruit up front, then acidity and tannin holding the shape. That is warm days and bay-cooled nights, in agreement.",
    "takeaways": [
      "Sonoma Valley, established in 1981, is the county’s oldest AVA, with wine history to 1857.",
      "It warms from south to north between the Mayacamas and Sonoma Mountains.",
      "Cabernet, Zinfandel, Merlot, Chardonnay, and more pour ripe yet balanced."
    ],
    "audio": "audio/sonoma-county/sonoma-county-l5.mp3"
  },
  "Sonoma Coast": {
    "minutes": 5,
    "sections": [
      {
        "heading": "A very large name from 1987",
        "paragraphs": [
          "Sonoma Coast is the AVA that starts arguments, politely, among people who love maps. Established in 1987, it covers roughly 500,000 acres, stretching from San Pablo Bay in the south to the Mendocino County line in the north, and reaching well inland toward Napa. Only a small fraction is planted to vines. It is, by area, one of the largest appellations in California wine.",
          "The original idea was sound. Coastal influence, fog and cool air off the Pacific, defines a broad western swath of the county. But a boundary that large contains multitudes. A vineyard on a cold ridge above the ocean and a vineyard in a warmer inland pocket can both legally say Sonoma Coast. The name promises cool-climate intent. It does not guarantee a specific temperature. That breadth also means vintage weather can differ across the AVA, one more reason to taste before you generalize."
        ]
      },
      {
        "heading": "What the best bottles share",
        "paragraphs": [
          "At its best, Sonoma Coast means Pinot Noir and Chardonnay of brightness and restraint. Red fruit, citrus, floral and herbal notes, acidity that carries food, and alcohol kept in proportion. Syrah from cold sites adds pepper and olive. Soils vary enormously across the AVA, from coastal sedimentary rock to inland loam, so site and producer matter more here than in a small district. In practice, the name works best as a promise of cool-climate style, with the producer and the vineyard supplying the detail the broad boundary cannot.",
          "That is why smaller names have been carved from inside it. Fort Ross-Seaview, established in 2011, and West Sonoma Coast, approved in 2022, identify the true cold ridges near the ocean. Petaluma Gap overlaps its southern reach. Think of Sonoma Coast as the family name, and the newer AVAs as first names. Both are useful. One is simply more precise."
        ]
      },
      {
        "heading": "Reading the label like a professional",
        "paragraphs": [
          "At the table, treat Sonoma Coast as a starting point, then ask what you know about the producer and the vineyard. A coastal Pinot from a known cold site is a confident recommendation for salmon, duck, or mushrooms. A vague bottling deserves a taste before a promise. Guests respect that honesty, and it protects the pairing. Knowledge, here, is knowing the limits of a name.",
          "Explain it without disparaging the bottle in your hand. You have taught the guest something true, justified your choice, and set an expectation the wine can meet. That is the whole craft, in one sentence. Say it at the table: “Sonoma Coast is a large, cool-climate appellation from 1987, and this producer farms a cold site near the ocean, so expect bright, fresh Pinot Noir.”"
        ]
      }
    ],
    "callout": {
      "label": "Worth knowing",
      "text": "Sonoma Coast, established in 1987, spans roughly 500,000 acres from San Pablo Bay to Mendocino County. Its size is why smaller AVAs like West Sonoma Coast were later drawn inside it."
    },
    "tasteThis": "Taste two Sonoma Coast Pinot Noirs from different producers and compare ripeness. The spread between them is the lesson. A big AVA asks you to know the site, not just the name.",
    "takeaways": [
      "Sonoma Coast, established in 1987, is huge, about 500,000 acres with little planted.",
      "Its best Pinot Noir, Chardonnay, and Syrah are bright, cool-climate wines.",
      "Producer and vineyard site matter more than the broad name alone."
    ],
    "audio": "audio/sonoma-county/sonoma-county-l6.mp3"
  },
  "West Sonoma Coast": {
    "minutes": 5,
    "sections": [
      {
        "heading": "The true coast, at last named",
        "paragraphs": [
          "For years, growers on the cold ridges above the Pacific shared a label with vineyards far inland, and they knew the difference every foggy morning. In 2022, that changed. West Sonoma Coast was approved, covering about 141,846 acres along the western edge of the county, inside the older Sonoma Coast AVA. Only about 1,000 acres are planted. Redwoods, fog, and ocean do most of the occupying here.",
          "Vineyards cling to ridges and slopes a few miles from the water, often above the fog line, where mornings can be bright while the coast below disappears into white. Afternoons turn cold and windy. Ripening is slow, sometimes perilously slow, and harvest comes late. This is farming at the edge of what Pinot Noir and Chardonnay will tolerate, which is exactly why people attempt it. Roads wind through redwood forest to reach these sites, and the journey alone tells you this wine was never going to be ordinary."
        ]
      },
      {
        "heading": "Bright, savory, and unmistakably coastal",
        "paragraphs": [
          "The wines taste like the weather that made them. Pinot Noir runs to red cherry, cranberry, rose, tea, and forest floor, with fine tannin and acidity that hums. Chardonnay is citrus, green apple, chalk, and salt spray, lean and long. Alcohol stays modest because sugar never gets the chance to run. Flavor, meanwhile, arrives in full. That combination is the holy grail of cool-climate wine. Some sites sit so close to the water that growers watch the weather the way fishermen do, because one cold week can decide the character of a vintage.",
          "Soils are largely sedimentary, sandstone and shale from ancient seabeds, thin on the ridges and quick to drain. Yields are small. Costs are high. Bottles are scarce and priced accordingly, and for once the arithmetic is easy to explain. A guest is paying for a difficult hillside, a tiny crop, and a wine that could not be made anywhere warmer."
        ]
      },
      {
        "heading": "A special bottle, honestly sold",
        "paragraphs": [
          "Save West Sonoma Coast for the guest who loves Burgundy, collects Pinot Noir, or simply wants the most distinctive glass on your list. It flatters salmon, duck, mushrooms, and delicate dishes that richer reds would bury. Serve the Chardonnay with oysters or crudo and watch the room quiet down. These wines reward attention, so give them a table ready to pay it.",
          "Name the newness and the edge, plainly. Guests hear rarity with a reason. Then the wine proves it, sip by sip, like fog lifting off a ridge you can suddenly see. Say it at the table: “West Sonoma Coast was only approved in 2022, cold ridges right above the Pacific, and this Pinot Noir is bright, savory, and as coastal as California gets.”"
        ]
      }
    ],
    "callout": {
      "label": "Worth knowing",
      "text": "West Sonoma Coast, approved in 2022, covers about 141,846 acres inside Sonoma Coast, with roughly 1,000 vineyard acres. It contains Fort Ross-Seaview and names the county’s coldest ocean ridges."
    },
    "tasteThis": "Pour a West Sonoma Coast Chardonnay and look for salt and citrus before fruit. That lean, saline line is the Pacific, close enough to season the wine.",
    "takeaways": [
      "West Sonoma Coast, approved in 2022, names the cold ridges inside Sonoma Coast.",
      "About 1,000 vineyard acres near the ocean produce late-ripening, high-acid fruit.",
      "Pinot Noir and Chardonnay pour bright, savory, and unmistakably coastal."
    ],
    "audio": "audio/sonoma-county/sonoma-county-l7.mp3"
  },
  "Fort Ross-Seaview": {
    "audio": "audio/sonoma-county/sonoma-county-l8.mp3",
    "callout": {
      "label": "Worth knowing",
      "text": "The 920 foot minimum elevation is written into the AVA itself, one of the clearest examples in California of a boundary drawn around fog. Below the line, different wine. Above it, Fort Ross-Seaview."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "A ridge above the clouds",
        "paragraphs": [
          "Drive west from the Russian River, up through redwoods and pasture, and the road keeps climbing until the fog is below you. That is Fort Ross-Seaview. The vineyards sit on a coastal ridge between about 920 and 1,800 feet, a few miles from the Pacific, close enough to hear the weather coming. It feels less like wine country and more like the edge of the continent, which, in a sense, it is.",
          "The AVA was established in 2012, carved from the larger Sonoma Coast, and its boundary was drawn with unusual honesty. Only land above 920 feet qualifies. Below that line, the fog owns the morning. Above it, the vines wake up in sunshine while the coast below is still wrapped in gray. Elevation here is not a statistic. It is the whole idea."
        ]
      },
      {
        "heading": "Sunshine, wind, and thin soil",
        "paragraphs": [
          "Above the fog does not mean warm. The ridge gets long hours of light, but the ocean keeps the air cool, and the wind rarely takes a day off. Summer afternoons might reach the low 70s Fahrenheit, around 22 degrees Celsius, before the temperature falls away at night. The soils are thin and rocky, weathered from sandstone and shale, and they give the vine very little to live on. Struggle, in moderation, concentrates flavor.",
          "That combination suits two grapes above all others. Pinot Noir and Chardonnay ripen slowly here, holding their acidity while the flavors deepen. The wines tend to be vivid rather than heavy, with red fruit, citrus, sea air, and a firm line of freshness running through them. Ripeness arrives, but it arrives late, and it never quite loses its composure."
        ]
      },
      {
        "heading": "Small place, long memory",
        "paragraphs": [
          "This is remote country, and planting it took conviction. Vineyards are scattered along the ridge rather than gathered in one valley, and yields are small. When a bottle carries this name, someone farmed a hard site on purpose. That story matters at the table, because guests can taste the difference between convenience and commitment, even if they would never use those words.",
          "Pour it for the guest who thinks California Pinot is always soft and sweet. This one will correct them gently, with brightness and structure and a finish that keeps going. It loves salmon, duck, and anything kissed by smoke. Try it at the table: “This Pinot grows on a ridge above the fog, a few miles from the ocean, so it is bright and savory rather than rich. If you like your reds fresh and elegant, this is your bottle.”"
        ]
      }
    ],
    "takeaways": [
      "Established in 2012, Fort Ross-Seaview covers a coastal ridge from 920 to 1,800 feet.",
      "Vines sit above the fog in full sun, but ocean wind keeps ripening slow and cool.",
      "Pinot Noir and Chardonnay lead, pouring bright, firm, and savory rather than rich."
    ],
    "tasteThis": "Taste a Fort Ross-Seaview Pinot Noir beside one from the valley floor of the Russian River. Look for the ridge wine to feel tauter and more savory, with acidity that carries the fruit rather than simply supporting it."
  },
  "Russian River Valley": {
    "audio": "audio/sonoma-county/sonoma-county-l9.mp3",
    "callout": {
      "label": "Worth knowing",
      "text": "The AVA boundary was expanded in 2005 after years of debate, a reminder that even famous names get argued over. The fog, fortunately, never attended the hearings. It simply kept showing up."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Where the fog comes to work",
        "paragraphs": [
          "Every summer morning, the Pacific sends its fog inland, and the Russian River gives it a road to follow. The fog settles over the vineyards, cools the night air, and then, by late morning, politely withdraws. That daily rhythm is the soul of the Russian River Valley, established as an AVA in 1983 and now one of the most respected cool climate regions in America.",
          "The river itself cuts through redwoods on its way to the sea, and the vineyards spread across the hills and plains around towns like Sebastopol, Forestville, Healdsburg, and Windsor. It is a generous area, larger and more varied than many guests expect. One name covers several neighborhoods, and learning those neighborhoods is how you learn the valley."
        ]
      },
      {
        "heading": "Neighborhoods within the name",
        "paragraphs": [
          "Growers talk about places like the Middle Reach, warmer and earlier ripening along the river near Healdsburg, and the Laguna Ridge and Sebastopol Hills, cooler and later, toward the coast. The Santa Rosa Plain runs flatter and foggier. Each corner handles the fog a little differently, and the wines notice, even when the label does not say so.",
          "Soils shift with the geography. In the west, the famous Goldridge soil, a fine sandy loam from an ancient seabed, drains freely and stresses the vine just enough. Farther east, river deposits run deeper and richer. Summer days often reach the low 80s Fahrenheit, near 28 degrees Celsius, but the nights drop back into the 50s. That swing preserves the freshness these wines are known for."
        ]
      },
      {
        "heading": "Pinot and Chardonnay country",
        "paragraphs": [
          "Two grapes built this reputation. Pinot Noir here can be silky and generous, full of cherry and raspberry, yet still lifted by acidity. Chardonnay ranges from bright and citrus driven to richer and rounder, depending on the site and the hand that made it. Zinfandel, Syrah, and Sauvignon Blanc all find corners too, but Pinot and Chardonnay are the headline, and rightly so.",
          "For a guest, this is friendly wine with serious credentials. It flatters food, it does not overwhelm a table, and it rewards a second glass. When someone asks for a Pinot that feels plush but never heavy, you are already standing in the right valley. Try it at the table: “Russian River gets ocean fog every morning, so the Pinot stays silky and bright instead of heavy. If you want elegance with a little generosity, start here.”"
        ]
      }
    ],
    "takeaways": [
      "Established in 1983, the valley is shaped by Pacific fog traveling up the Russian River.",
      "Neighborhoods like Middle Reach and Sebastopol Hills ripen at different speeds.",
      "Pinot Noir and Chardonnay lead, silky and generous yet held fresh by cold nights."
    ],
    "tasteThis": "Pour a Russian River Pinot Noir next to a Burgundy at a similar price. Do not crown a winner. Notice how the California wine leads with ripe red fruit while keeping the freshness that fog and cold nights protect."
  },
  "Alexander Valley": {
    "audio": "audio/sonoma-county/sonoma-county-l10.mp3",
    "callout": {
      "label": "Worth knowing",
      "text": "The valley is named for Cyrus Alexander, a fur trapper turned rancher who arrived in the 1840s. The river benches he farmed now grow some of California's most reliable Cabernet Sauvignon."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The warm river valley",
        "paragraphs": [
          "Follow the Russian River northeast past Healdsburg and the country opens into broad benches and gentle hills. This is Alexander Valley, established in 1984 and named for Cyrus Alexander, who settled here in the 1840s. The river runs through it still, but the fog that defines the coast arrives later and leaves sooner. The valley has its own, warmer temperament.",
          "Summer days here regularly reach the upper 80s and low 90s Fahrenheit, around 31 to 33 degrees Celsius, giving grapes the heat they need to ripen fully. Yet the nights cool down, and morning fog from the river takes the edge off the heat. Warm, but not careless. That balance is why this valley became one of California's great Cabernet addresses. Oak trees dot the benches, the river bends lazily through the middle, and the whole valley feels calm and settled, like a place that has nothing left to prove."
        ]
      },
      {
        "heading": "Benches built by the river",
        "paragraphs": [
          "Over long ages the Russian River laid down deep alluvial soils along its banks, gravel and loam in generous layers. The benchlands above the river floor drain well and warm early, and vines planted there ripen evenly without struggling too hard. Hillside sites add rock and restraint. Between bench and hill, a winemaker can choose the exact weight of wine they want to make.",
          "Cabernet Sauvignon is the flagship, typically ripe and approachable, full of black cherry, cassis, and soft, polished tannins. Merlot does beautifully here as well, and Chardonnay and Sauvignon Blanc keep a freshness that surprises guests who expect only reds. A little Zinfandel and Syrah round out the picture. This is a valley that rarely makes a difficult wine."
        ]
      },
      {
        "heading": "Cabernet without the ceremony",
        "paragraphs": [
          "Alexander Valley Cabernet has long been the thinking drinker's alternative to Napa. It offers ripe fruit and real structure, pours well younger, and usually costs less than its famous neighbor over the Mayacamas. For a guest who wants Cabernet tonight, not in a decade, this valley answers without making them wait or wince at the price.",
          "It is also forgiving at the table. Steak, lamb, burgers, aged cheese, even a rich mushroom dish will all find a friend here. When a table wants one red that everyone will enjoy, this is a safe and honorable place to land. Try it at the table: “Alexander Valley is warmer river country, so the Cabernet is ripe, smooth, and ready to drink tonight. All the pleasure, none of the waiting.”"
        ]
      }
    ],
    "takeaways": [
      "Established in 1984, Alexander Valley follows the Russian River northeast of Healdsburg.",
      "Warm days, cool nights, and deep alluvial benches ripen Cabernet fully and evenly.",
      "Cabernet Sauvignon leads, ripe and approachable, with Merlot and Chardonnay close behind."
    ],
    "tasteThis": "Pour an Alexander Valley Cabernet beside a Napa Valley Cabernet. Look for the Alexander wine to feel a touch softer and more open, with ripe fruit up front and tannins that welcome food right away."
  },
  "Dry Creek Valley": {
    "audio": "audio/sonoma-county/sonoma-county-l11.mp3",
    "callout": {
      "label": "Worth knowing",
      "text": "Some Dry Creek Zinfandel vines date to the late eighteen hundreds and are still farmed today. Old vines crop lightly and ripen unevenly, which is part of why the wines taste layered rather than simple."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "A narrow valley with an old soul",
        "paragraphs": [
          "Dry Creek Valley runs northwest from Healdsburg, about sixteen miles long and barely two miles wide. The creek that names it feeds the Russian River, and the hills close in on both sides. It feels tucked away, because it is. The AVA was established in 1983, early by Sonoma standards, and the families who farmed it then mostly farm it still.",
          "The climate is warm. Summer days climb into the nineties Fahrenheit, roughly thirty-two to thirty-five Celsius, well above the fog that cools the coast. Nights, though, drop away cool, pulled down by air off the Pacific. That swing is the whole secret. Fruit ripens fully by day, then holds its freshness at night. Healdsburg sits at the mouth of the valley, close enough for lunch, far enough that the vineyards keep their quiet. Guests who have driven it remember the feeling. Use that memory if they offer it."
        ]
      },
      {
        "heading": "The benchland makes the wine",
        "paragraphs": [
          "Walk the valley and you will notice two kinds of ground. Down by the creek, the soils are deep and fertile, and the vines grow generous. Up on the benches, the old terraces above the creek, the soil turns gravelly and lean. Water drains away. Roots work harder. Crops stay small. That benchland is where Dry Creek built its name.",
          "Zinfandel is the flagship, and some of the vines are genuinely old, planted by Italian families generations ago and still producing. Benchland Zinfandel pours dark and brambly, blackberry and black pepper, with a firmness that keeps the ripeness honest. Sauvignon Blanc, Petite Sirah, and Rhone varieties like Syrah and Grenache all do well here too. This is a warm valley with range. Many vineyards are still dry farmed, relying on winter rain held in the soil, a discipline the old growers trusted and the wines still reward."
        ]
      },
      {
        "heading": "Selling the bench, not just the bottle",
        "paragraphs": [
          "Guests often know Zinfandel as something sweet or simple. Dry Creek corrects that gently. This is dry, structured, food-minded wine, closer in spirit to a serious red than to a novelty. Pour it beside grilled lamb, smoked meats, or anything with a little char and spice, and the pepper in the wine meets the pepper on the plate.",
          "Give the guest the picture in one breath, and let the benchland do the work: “Dry Creek is Sonoma's warm, tucked-away valley, and its best Zinfandel grows on gravelly benches above the creek. You get ripe blackberry fruit, but with spice and structure, so it loves grilled food. Shall I pour you a taste?”"
        ]
      }
    ],
    "takeaways": [
      "Dry Creek Valley, established in 1983, is a warm, narrow valley northwest of Healdsburg.",
      "Gravelly benchland above the creek gives Zinfandel structure, spice, and dark brambly fruit.",
      "Sell it as serious, dry, food-friendly Zinfandel, not the sweet style guests may expect."
    ],
    "tasteThis": "Taste a benchland Dry Creek Zinfandel beside a softer, valley-floor style Zinfandel. Look past the fruit to the finish. The benchland wine should hold its shape longer, with spice and a firmer close."
  },
  "Taste & Structure": {
    "audio": "audio/sonoma-county/sonoma-county-l12.mp3",
    "callout": {
      "label": "Worth knowing",
      "text": "Acidity is the thread through every Sonoma style, even the ripe ones. Cool nights across the county preserve it. When a wine tastes fresh rather than heavy, that night air is usually the reason."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "One county, four architectures",
        "paragraphs": [
          "Sonoma does not have one structure. It has several, and learning to feel the difference is the fastest way to sell the county well. Start with Pinot Noir from the Russian River Valley or the Sonoma Coast. The body is medium, the tannin gentle, the acidity bright. Red cherry, raspberry, and a forest-floor savoriness carry the wine. It refreshes even as it satisfies.",
          "Chardonnay splits by address. From cool sites near the coast, it pours lean and bright, citrus and green apple over a mineral edge, with acidity that keeps it taut. From warmer inland sites, it turns rounder, ripe stone fruit and a fuller middle. Same grape. Two temperaments. Ask the guest which one they love, and you have placed them."
        ]
      },
      {
        "heading": "Warm valleys, firmer frames",
        "paragraphs": [
          "Cross into the warm interior and the architecture changes. Dry Creek Zinfandel is full-bodied and generous, brambly blackberry fruit, black pepper spice, medium tannin, and alcohol that brings real warmth. It should never taste sweet or flabby. The best examples hold their shape to the end of the finish, and that shape is what you are selling.",
          "Alexander Valley Cabernet Sauvignon stands firmer still. Full body, ripe blackcurrant and plum, tannin that is present but supple, and acidity in the middle range. It is generally rounder and more approachable young than a mountain Cabernet, and softer in frame than Napa at its most serious. Hillside fruit from high slopes above Sonoma Valley pushes tannin and acidity higher. Place, once again, is structure. Learn those four frames and you can place almost any Sonoma bottle a guest describes, even before you see the label."
        ]
      },
      {
        "heading": "Serve each wine at its temperature",
        "paragraphs": [
          "Temperature is structure you control. Serve Pinot Noir and Chardonnay at fifty to fifty-five degrees Fahrenheit, ten to thirteen Celsius, cool enough to keep acidity bright. Serve Zinfandel and Cabernet at sixty-one to sixty-four degrees Fahrenheit, sixteen to eighteen Celsius. Too warm and the alcohol shouts, especially in Zinfandel. Too cold and tannin turns hard.",
          "Give the guest one clear line that ties the county together: “Sonoma gives us range. Bright Pinot and Chardonnay from the cool coast, generous Zinfandel from Dry Creek, firm Cabernet from Alexander Valley. Tell me whether you like your wines bright, generous, or firm, and I will pour the right corner of the county.”"
        ]
      }
    ],
    "takeaways": [
      "Coastal Pinot Noir and Chardonnay pour bright and medium-bodied, with lively acidity and gentle tannin.",
      "Dry Creek Zinfandel is full and spicy; Alexander Valley Cabernet is firmer, rounder, and supple young.",
      "Serve whites and Pinot at fifty to fifty-five degrees Fahrenheit (ten to thirteen Celsius), Zinfandel and Cabernet at sixty-one to sixty-four (sixteen to eighteen)."
    ],
    "tasteThis": "Line up four glasses: coastal Pinot Noir, cool-site Chardonnay, Dry Creek Zinfandel, and Alexander Valley Cabernet. Taste in that order and name the structure of each out loud: body, tannin, acidity. That vocabulary is your selling tool."
  },
  "Series check": {
    "minutes": 4,
    "quiz": [
      {
        "answer": 1,
        "options": [
          "Sonoma growers are required to plant both grapes",
          "The county runs from cold, foggy coast to warm inland valleys, so different grapes suit different corners",
          "Zinfandel is blended into the Pinot Noir to ripen it"
        ],
        "q": "A guest asks why Sonoma makes both bright Pinot Noir and ripe Zinfandel. The best answer?",
        "why": "Sonoma County holds many climates in one border. Fog and Pacific air cool the coast for Pinot Noir and Chardonnay, while inland valleys like Dry Creek run warm enough for ripe Zinfandel. Diversity is the county's defining trait."
      },
      {
        "answer": 2,
        "options": [
          "Dry Creek Valley",
          "Alexander Valley",
          "Russian River Valley"
        ],
        "q": "Which Sonoma district is best known for Pinot Noir and Chardonnay in cool, foggy conditions?",
        "why": "Fog rolling in from the Pacific cools the Russian River Valley, preserving acidity in Pinot Noir and Chardonnay. Dry Creek and Alexander Valley are warmer inland districts, known for Zinfandel and Cabernet Sauvignon."
      },
      {
        "answer": 0,
        "options": [
          "Alexander Valley",
          "A firm hillside Cabernet, built for aging",
          "The coolest corner of the Sonoma Coast"
        ],
        "q": "A guest wants a generous, supple Cabernet Sauvignon that drinks well young. Where do you steer them in Sonoma?",
        "why": "Alexander Valley Cabernet is full and ripe with supple tannin, approachable while young. Hillside fruit pours firmer and asks for more time, and the cold coast suits Pinot Noir, not Cabernet."
      },
      {
        "answer": 1,
        "options": [
          "It is blended with a large share of Cabernet Sauvignon by law",
          "Gravelly benchland soils above the creek keep crops small and give the wine spice and firmness",
          "The grapes are picked unripe to preserve tannin"
        ],
        "q": "What makes Dry Creek Valley Zinfandel taste structured rather than soft?",
        "why": "Dry Creek's best Zinfandel grows on lean, gravelly benches above the creek. Small crops and warm days with cool nights give dark, brambly fruit with black pepper spice and a firm finish."
      },
      {
        "answer": 2,
        "options": [
          "Tell them Sonoma Cabernet is simply cheaper Napa",
          "Apologize for the list and pour the least expensive bottle",
          "Offer an Alexander Valley or mountain Sonoma Cabernet, praising what it does well at a gentler price"
        ],
        "q": "A guest loves Napa Cabernet but finds the prices hard tonight. Your best Sonoma move?",
        "why": "Sonoma is larger and more diverse than Napa, with more land and more styles, so serious Cabernet often costs less. Praise the wine on its own terms and name the difference honestly. Never bad-mouth either bottle."
      }
    ]
  },
  "Selling Sonoma County": {
    "audio": "audio/sonoma-county/sonoma-county-l14.mp3",
    "callout": {
      "label": "Worth knowing",
      "text": "Sonoma County has roughly twice the vineyard acreage of Napa and well over a dozen AVAs. That scale is why its styles range so widely, and why value hides in plain sight on so many lists."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Sell the range, not a single flavor",
        "paragraphs": [
          "Napa sells one great idea very well. Sonoma sells range. In one county you can pour bright coastal Pinot Noir, lean Chardonnay, generous Dry Creek Zinfandel, and firm Alexander Valley Cabernet, and every one of them is the real thing. That breadth is not a weakness in your pitch. It is the pitch. Whatever the table is eating, and whatever the guest is craving, Sonoma has a corner that fits.",
          "So your first move is a question, not a recommendation. Bright or generous? Delicate or firm? White, red, or something with spice? Two kind questions place the guest in the right corner of the county, and a guest who feels placed rarely argues with the bottle that follows. That is also why Sonoma rewards the server who listens. The county is too broad for one memorized speech, and exactly right for a good conversation."
        ]
      },
      {
        "heading": "Value, stated honestly",
        "paragraphs": [
          "Sonoma is much larger than Napa, with more vineyard land and far more styles competing for attention. That means serious wine, from serious places, often reaches the table at a gentler price. Say so plainly, and say why. More land, more diversity, less of a bidding war for one famous name. Guests trust arithmetic they can follow. A guest who feels they found value will come back for the next bottle. A guest who feels managed will not.",
          "Never sell Sonoma by knocking Napa. The guest who loves Napa will not thank you for it, and the guest who does not will wonder what you say about their bottle when they leave. Praise what each place does well. Napa concentrates. Sonoma ranges. Both statements are true, and both help the guest choose."
        ]
      },
      {
        "heading": "Keep a bottle for every answer",
        "paragraphs": [
          "Build your mental shelf before service. A coastal Pinot for the guest who wants elegance. A cool-site Chardonnay for the guest who wants brightness, and a rounder one for the guest who does not. A Dry Creek Zinfandel for grilled food and bold palates. An Alexander Valley Cabernet for the steak, and a hillside Cabernet from above Sonoma Valley for the guest who wants structure and a story.",
          "Then say it simply at the table: “Sonoma is the diverse one. Cool coast for bright Pinot and Chardonnay, warm Dry Creek for spicy Zinfandel, Alexander Valley for generous Cabernet, and it usually gives us more wine for the money than Napa. Which of those sounds like your evening?” Then pour, and let the county make its case."
        ]
      }
    ],
    "takeaways": [
      "Sell Sonoma's range: bright coast, generous Dry Creek, firm Alexander Valley, one county.",
      "Explain value with honest arithmetic: more land, more styles, less bidding for one name.",
      "Never knock Napa to sell Sonoma. Napa concentrates, Sonoma ranges, and the guest chooses."
    ],
    "tasteThis": "Build a four-bottle Sonoma ladder from your own list: coastal Pinot, Dry Creek Zinfandel, Alexander Valley Cabernet, and one ridge-top red. Write one honest sentence about what each does best. Those sentences are your whole pitch."
  }
};
