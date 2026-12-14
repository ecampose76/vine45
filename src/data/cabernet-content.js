// Real content for the Cabernet Sauvignon series — commissioned by Elias
// 2026-12-13 ("create an actual course for Cabernet Sauvignon so I can see
// how it actually looks"). WSET-structured, written for wine-selling
// professionals first, wine lovers equally welcome. Every other series in
// catalog.js remains placeholder until its drafting is commissioned.
//
// Shape per lesson: minutes, sections [{heading, paragraphs}], callout
// {label, text}, tasteThis, takeaways[3]. Quiz lesson: quiz [{q, options,
// answer, why}].

export const cabernetContent = {
  'Understanding Cabernet Sauvignon': {
    minutes: 6,
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Cabernet Sauvignon is the world’s most planted premium red grape, and the easiest great wine to explain: dark fruit, firm tannin, and a backbone that lets it age for decades. If a guest asks what it tastes like, start here — blackcurrant and black cherry, cedar and graphite as it matures, a savory edge that makes it taste grown-up rather than fruity. It is rarely soft, rarely sweet, and almost never shy. That confidence is exactly why it became the default celebration red in steakhouses from Houston to Hong Kong.',
          'It is also a grape with a good story. Cabernet Sauvignon is a natural cross of Cabernet Franc, a red grape, and Sauvignon Blanc, a white one — two varieties that grew side by side in Bordeaux, probably in the 1600s. Nobody planned it. For centuries nobody even knew: the parentage was only solved in 1997, when researchers at UC Davis matched its DNA to both parents. A white grape hiding in the family tree of the world’s most famous red is the kind of detail guests repeat to their friends.',
        ],
      },
      {
        heading: 'Why this grape runs the world',
        paragraphs: [
          'Three traits made Cabernet Sauvignon unstoppable. First, structure: thick skins give deep color and firm tannin, and naturally high acidity keeps the wine fresh — together they let good bottles improve for ten, twenty, thirty years. Second, reliability: it buds late, which dodges spring frost, and its thick skins resist rot, so growers trust it. Third, it travels. Cabernet tastes like itself in Bordeaux, Napa, Coonawarra, and Maipo, while still showing where it grew. Few grapes give you both a signature and a sense of place.',
          'That combination made it the backbone of Bordeaux’s Left Bank, the grape that put Napa on the world map, and the benchmark every other red is measured against. When a guest orders Cabernet, they are rarely experimenting — they are buying certainty. Your job is to make that certainty feel personal: this bottle, this vineyard, this reason it fits their night.',
        ],
      },
      {
        heading: 'What to expect in the glass',
        paragraphs: [
          'Young Cabernet is dark and firm: blackcurrant, black cherry, sometimes a hint of bell pepper or mint, with tannins that grip the gums like strong black tea. With age it softens and turns savory — cedar, tobacco, leather, graphite, dried herbs. Body is medium to full, alcohol moderate to high depending on where it grew, and the finish should be long. If a Cabernet tastes thin, sweet, or simple, something went wrong in the vineyard or the cellar — this grape does not do bland on purpose.',
          'One sentence carries the whole lesson to the table: “Cabernet is the structured one — dark fruit, firm tannin, built for food and for ageing.” Say that with confidence and most guests relax. They came for a wine that feels important; you just told them they picked right.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Cabernet Sauvignon’s parents are Cabernet Franc and Sauvignon Blanc — a red grape with a white parent, solved by DNA in 1997.',
    },
    tasteThis:
      'Pour any Cabernet you have access to. Smell for blackcurrant first, then take a sip and notice where the tannin lands — gums and cheeks, like strong tea. That grip is the grape’s signature; everything in this series builds on it.',
    takeaways: [
      'Cabernet = dark fruit, firm tannin, high acidity, built to age.',
      'Its parents are Cabernet Franc × Sauvignon Blanc — a story guests love.',
      'At the table: “the structured one, built for food and ageing.”',
    ],
  },

  'Growing Cabernet Sauvignon': {
    minutes: 6,
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Cabernet Sauvignon is a late ripener with thick skins and small berries. It needs a long, warm, dry growing season to ripen fully — which is why its great homes are places with reliable sun and free-draining soils: Bordeaux’s gravel banks, Napa’s valley floor and mountainsides, Coonawarra’s red earth. Give it warmth and drainage and it rewards you with concentration. Give it a cold, wet autumn and it stays green, hard, and herbal.',
          'That single fact explains most of what you taste. The difference between a plush Napa Cabernet and a restrained Bordeaux is, before anything else, a difference in how much sun the grapes saw and how long they hung on the vine.',
        ],
      },
      {
        heading: 'In the vineyard',
        paragraphs: [
          'The vine buds late, which protects it from spring frost, but it also ripens late — often the last red picked at harvest. Growers manage the canopy so sunlight reaches the bunches: too much shade and the wine tastes of bell pepper, a compound called pyrazine that fades as grapes ripen. A whisper of it reads as complexity; a shout reads as underripe. Harvest timing is a judgment call between sugar, acidity, and tannin ripeness — pick too early and the tannins taste green and bitter, too late and the wine turns jammy and flat.',
          'Soil matters mostly through water. Gravel, sand, and rocky slopes drain fast and stress the vine just enough to produce small, concentrated berries with a high skin-to-juice ratio — more color, more tannin, more flavor. Rich, fertile soil does the opposite: vigorous vines, big berries, diluted wine. In dry regions like Napa and much of Australia, irrigation is common and carefully rationed; in Bordeaux, vines traditionally rely on rainfall and deep roots.',
        ],
      },
      {
        heading: 'Why it matters at the table',
        paragraphs: [
          'You will never be asked about canopy management. But you will be asked why one Cabernet is silky and fruit-forward and another is firm and savory — and the honest answer starts in the vineyard: sun, soil, and picking decisions. Guests respect that answer because it turns price differences into something real. A mountain vineyard with rocky soil and low yields costs more to farm than a fertile valley floor, and you can taste where the money went.',
          'It also sets expectations. A Cabernet from a cooler site or cooler year will be leaner, more herbal, more food-driven. A warm-site Cabernet will be rounder and richer. Neither is better — they are different tools for different tables, and knowing which you are holding is most of the job.',
          'Yield is the quiet lever behind quality. A vine cropped hard — fewer bunches, chosen early — puts its energy into ripening what remains. A vine left to overproduce spreads itself thin. When a producer talks about low yields and hand harvesting, they are describing money spent in the vineyard so the wine in the glass tastes concentrated rather than stretched. That is a sentence a guest understands instantly: fewer grapes, more flavor in each one.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Bell pepper in Cabernet is pyrazine — it fades as grapes ripen. A whisper is complexity; a shout is underripe.',
    },
    tasteThis:
      'Next Cabernet you taste, hunt for the green note: bell pepper, mint, or eucalyptus under the dark fruit. Strong green usually means a cooler site or earlier pick; none at all usually means full ripeness in a warm place.',
    takeaways: [
      'Late-ripening, thick-skinned: Cabernet needs warmth, sun, and drainage.',
      'Gravel and rock concentrate the wine; rich soil dilutes it.',
      'Green bell-pepper notes signal cooler sites or earlier picking.',
    ],
  },

  'Cabernet Sauvignon in Napa Valley': {
    minutes: 6,
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Napa Valley is Cabernet Sauvignon’s second capital — a small valley, about 30 miles long, where the grape ripens fully almost every year. The style follows the sunshine: ripe black cherry and blackcurrant, plush texture, polished tannins, often a frame of vanilla and toast from new French oak. Napa Cabernet is generous where Bordeaux is restrained, and that generosity is why American guests reach for it first.',
          'The valley earned its reputation fast. In 1976, at a blind tasting in Paris now called the Judgment of Paris, a 1973 Stag’s Leap Wine Cellars Cabernet beat the best of Bordeaux. Napa has traded on that moment ever since — and to be fair, it has mostly backed it up.',
        ],
      },
      {
        heading: 'Valley floor vs mountain',
        paragraphs: [
          'Napa is not one place. The valley floor — Oakville, Rutherford, Stags Leap District — has deeper alluvial soils and warm afternoons softened by fog rolling in from San Pablo Bay. Wines from the floor tend to be round, ripe, and approachable young. The mountain vineyards — Howell Mountain, Spring Mountain, Mount Veeder, Diamond Mountain — sit above the fog on rocky, poor soils. Their Cabernets are firmer, darker, more structured, and slower to open; they often need years, or a long decant, to show their best.',
          'District names on the label are your shortcut. Oakville and Rutherford are the classic benchland heart of the valley — Rutherford wines are even said to carry a “dusty” tannin signature. Stags Leap District is known for a silkier texture. When a guest asks why two Napa Cabernets cost so differently, the honest answer is usually site: mountain fruit and famous benchland vineyards are scarce, yields are low, and land prices are among the highest in wine.',
        ],
      },
      {
        heading: 'Selling Napa without apologizing',
        paragraphs: [
          'Napa Cabernet’s weakness at the table is price, and the worst way to handle it is to apologize. Instead, frame what the money buys: a named vineyard, a mountain site, a wine built to age — and a style most guests already love. “This is the plush one: ripe dark fruit, smooth tannins, ready tonight” is a complete pitch. For the guest who wants structure and patience, steer mountain; for the guest who wants pleasure now, steer valley floor.',
          'Also know your alternatives cold. A guest who balks at Napa prices often lights up at a great Cabernet from Alexander Valley, Paso Robles, or Washington — same grape, friendlier number. Offering the alternative before they ask turns a price objection into trust.',
          'One more Napa truth worth carrying: the valley is small, and Cabernet plantings compete with some of the most expensive farmland on earth. That scarcity is real, and guests can feel it when you explain it plainly — this is not a commodity wine made at scale, it is a few acres of benchland that the whole world wants. Scarcity, honestly explained, sells better than prestige ever will.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Valley floor Napa is plush and ready; mountain Napa is firm and patient. Same grape, two personalities.',
    },
    tasteThis:
      'If you can, taste a valley-floor Napa Cabernet next to a mountain one (Howell Mountain or Mount Veeder on the label). Notice the tannin: floor wines coat, mountain wines grip. That difference is the lesson.',
    takeaways: [
      'Napa style: ripe, plush, polished — generosity from reliable sun.',
      'Floor = round and ready; mountain = firm, structured, age-worthy.',
      'Never apologize for Napa prices — explain site, scarcity, and style.',
    ],
  },

  'Cabernet Sauvignon in Bordeaux': {
    minutes: 6,
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Bordeaux is where Cabernet Sauvignon was born, and the Left Bank of the Gironde estuary is still its most famous address. The style is the opposite of Napa’s generosity: restraint. Blackcurrant and graphite, cedar and tobacco with age, tannins that ask for food and time. Bordeaux Cabernet is almost never alone — it is blended, usually with Merlot for softness, Cabernet Franc for perfume, and a little Petit Verdot for color and spice.',
          'The Left Bank’s secret is gravel. Ancient river deposits left deep gravel banks in the Médoc and Graves that drain fast, warm up in the sun, and reflect heat back into the vines — exactly what late-ripening Cabernet needs in a maritime climate where autumn rain is always a threat.',
        ],
      },
      {
        heading: 'Reading the map and the ranking',
        paragraphs: [
          'The great Left Bank appellations run north to south: Saint-Estèphe (firm, structured), Pauillac (powerful, long-lived), Saint-Julien (balanced, elegant), Margaux (perfumed, silky), then Graves and Pessac-Léognan south of the city (earthy, smoky). Across the river, the Right Bank — Saint-Émilion and Pomerol — is Merlot country; Cabernet plays a supporting role there. If a guest says “Bordeaux,” your first question is really: which bank, and how patient are they?',
          'Then there is the 1855 Classification, Napoleon III’s ranking of Médoc estates that still shapes prices today. Five First Growths sit at the top, and the ranking has barely changed in 170 years. You do not need to recite it — but knowing it exists explains why a Pauillac with a famous name costs what it costs, and why a well-chosen Cru Bourgeois or a lesser-known appellation can deliver the Bordeaux experience for a fraction of the price.',
        ],
      },
      {
        heading: 'Vintage and patience',
        paragraphs: [
          'Bordeaux varies by year more than Napa does. A warm, dry vintage gives ripe, generous wines; a cool, wet one gives leaner, more herbal bottles that need food and time. Young top Bordeaux can be genuinely hard work — tannins like a fist. That is not a flaw; it is a wine built for a decade from now. Your job is matching the bottle to the night: a mature or softer vintage for tonight’s dinner, a great young wine only for the guest who wants to decant, wait, and talk about it.',
          'At the table, sell the difference, not the difficulty: “Bordeaux is the savory one — cedar, graphite, blackcurrant, made for lamb and for ageing.” Guests who love it, love it for life. Guests who want fruit and softness tonight are happier with Napa — and sending them there is good service, not a lost sale.',
          'Blending is Bordeaux’s insurance policy. In a year when Cabernet struggles to ripen, Merlot — earlier, softer — carries the wine; in a great Cabernet year, it leads. That is why Bordeaux tastes consistent in character even when vintages swing: the blend absorbs the weather. It is also why two bottles from the same estate can differ in proportions year to year, a detail wine-loving guests genuinely enjoy hearing.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Left Bank gravel is the whole story: drainage and reflected heat ripening Cabernet in a rainy climate.',
    },
    tasteThis:
      'Taste any Left Bank Bordeaux beside a Napa Cabernet if you can. Look for graphite and cedar instead of vanilla and jam, and notice how much the Bordeaux wants food. That contrast is the fastest wine education there is.',
    takeaways: [
      'Left Bank = Cabernet-led blends on gravel; Right Bank = Merlot country.',
      'Bordeaux style: restraint, graphite, cedar — built for food and time.',
      'Match the bottle to the night: mature for tonight, great young wines for the patient.',
    ],
  },

  'Cabernet Sauvignon in Australia': {
    minutes: 5,
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Australia makes some of the world’s most distinctive Cabernet Sauvignon — and some of its best value. Two regions lead. Coonawarra, in South Australia, grows Cabernet on a famous strip of red terra rossa soil over limestone, and the wines are known for blackcurrant, mint, and eucalyptus in a medium-bodied, elegant frame. Margaret River, on the west coast, has a maritime climate often compared to Bordeaux’s, and produces Cabernet of real finesse — cassis, bay leaf, fine tannin.',
          'Around them sit supporting acts worth knowing: Clare Valley and the Barossa make richer, warmer styles; Yarra Valley, cooler and near Melbourne, makes Cabernet in a more restrained, Bordeaux-like register. The through-line: Australian Cabernet usually shows its place clearly, and rarely asks Napa money for the privilege.',
        ],
      },
      {
        heading: 'Terra rossa and the mint signature',
        paragraphs: [
          'Coonawarra’s terra rossa is a thin layer of iron-rich red clay over free-draining limestone — poor, well-drained soil that stresses the vine into concentration, the same logic as Bordeaux gravel by different means. The wines are medium-bodied rather than huge, with bright acidity, fine tannin, and that signature mint-eucalyptus lift. Some of that character comes from the cool climate and long ripening; some tasters credit the eucalyptus trees around the vineyards. Either way, once you have smelled it, you can pick Coonawarra out of a lineup.',
          'Margaret River tells a different story: ocean on three sides, gravelly soils, and a dry, sunny growing season with cool nights. The Cabernets are poised — dark fruit, bay leaf, graphite, tannins that feel tailored rather than muscular. If Bordeaux is the reference point, Margaret River is the Australian region that speaks its language most fluently.',
        ],
      },
      {
        heading: 'The value play at the table',
        paragraphs: [
          'Australia is your answer when a guest loves Cabernet but not the price of Napa or classified Bordeaux. The pitch writes itself: “Same grape, cooler climate, mint and blackcurrant, half the price of the Napa you were looking at — and honestly, with lamb, it might be the better bottle.” That is not a downgrade conversation; it is expertise. Guests remember the server who saved them money without costing them pleasure.',
          'It also suits guests who find Napa too ripe and Bordeaux too austere. Australian Cabernet often sits between the two — fruit you can taste, structure you can feel, freshness that keeps the second glass interesting.',
          'Australia also ages Cabernet beautifully, and the best Coonawarra and Margaret River bottles cellar for fifteen years or more, trading mint and cassis for cedar, tobacco, and leather. That gives you a second story for the guest who collects: world-class ageing potential without Bordeaux pricing. And because the wines are often screw-capped, you can promise a clean bottle — no cork taint roulette at the table.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Coonawarra’s red terra rossa over limestone gives Cabernet its mint-and-blackcurrant signature.',
    },
    tasteThis:
      'Find a Coonawarra Cabernet and smell for mint or eucalyptus over the blackcurrant. Then check the body — medium, not massive. That combination is Australia’s fingerprint.',
    takeaways: [
      'Coonawarra: terra rossa, mint, elegance. Margaret River: maritime finesse.',
      'Australian Cabernet sits between Napa ripeness and Bordeaux restraint.',
      'It is the value answer when Napa and Bordeaux prices stall a table.',
    ],
  },

  'Flavor Profile & Structure': {
    minutes: 6,
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Cabernet Sauvignon’s flavor profile runs in three layers. Primary fruit comes first: blackcurrant, black cherry, blackberry, sometimes plum. Secondary notes come from the cellar: vanilla, toast, cedar, and cocoa from oak. Tertiary notes come with age: tobacco, leather, graphite, dried herbs, forest floor. A young Napa Cabernet leads with layer one and two; a mature Bordeaux leads with layer three. Knowing which layer a guest loves tells you which bottle to reach for.',
          'Under the flavors sits structure — the architecture you feel rather than taste. Cabernet brings firm tannin, high acidity, medium-to-full body, and alcohol that runs from moderate in Bordeaux to high in warm New World regions. Structure is why Cabernet ages, why it needs food, and why it can overwhelm a delicate dish.',
        ],
      },
      {
        heading: 'Tannin, acid, and time',
        paragraphs: [
          'Tannin is the drying grip on your gums, from skins, seeds, and oak. In youth it can feel coarse; over years in bottle, tannin molecules link together, soften, and eventually fall out as sediment — which is why old Cabernet pours smoother and why decanting an aged bottle is about sediment, not air. Young Cabernet is the opposite: a decant of an hour or two genuinely helps it open, softening the edges and letting fruit show.',
          'Acidity is the freshness that keeps all that power from feeling heavy, and it is Cabernet’s gift at the table: acid cuts fat, refreshes the palate, and makes the next bite taste better. Serving temperature matters more than most people think — aim for cool room temperature, roughly 16–18°C (60–65°F). Too warm and the alcohol shouts; too cold and the tannins turn harsh and the fruit goes quiet. Ten minutes in an ice bucket rescues a warm bottle faster than any apology.',
        ],
      },
      {
        heading: 'Reading a glass like a professional',
        paragraphs: [
          'Put it together and you can read a Cabernet quickly. Deep color and ripe black fruit with vanilla: warm climate, new oak, drink now. Graphite, cedar, and dried herbs with softened tannin: age and restraint, likely Bordeaux or a cooler site. Green bell pepper up front: underripe or cool vintage. A musty, wet-cardboard smell is cork taint — a fault, not a style — and the bottle should be replaced without debate.',
          'At the table, translate structure into guest language. “Firm” becomes “structured — it’s built for the steak.” “High acid” becomes “fresh, it’ll cut through the richness.” “Needs decanting” becomes “give it twenty minutes and it really opens up.” Same facts, zero lecture.',
          'Ageing potential follows structure. The Cabernets that age longest combine ripe tannin, firm acidity, and concentrated fruit — all three, in balance. A wine that is merely tannic will dry out before it softens; a wine that is merely fruity will fade. When a guest asks whether a bottle will keep, that balance is your answer: structure plus fruit equals time. It is also why the great bottles reward the patient guest twice — once in the glass, once in the story.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Serve Cabernet at 16–18°C. Too warm, alcohol shouts; too cold, tannins turn harsh.',
    },
    tasteThis:
      'Take one Cabernet and taste it three times: straight from the bottle, after 30 minutes in a decanter, and after an hour. Track the tannin softening and fruit opening — that arc is what you are selling when you recommend a decant.',
    takeaways: [
      'Three layers: fruit, oak, age. Know which one your guest loves.',
      'Decant young Cabernet for air; decant old Cabernet for sediment.',
      'Translate structure into guest language — “built for the steak.”',
    ],
  },

  'Food Pairings': {
    minutes: 5,
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Cabernet Sauvignon was built for rich, protein-heavy food. Fat and protein soften tannin — literally, tannin binds to protein instead of your gums — so the wine that felt firm on its own turns smooth next to a ribeye or a rack of lamb. That is the whole pairing logic in one line: give tannin something to hold onto, and Cabernet rewards you.',
          'The classics earn their status. Grilled or roasted beef, lamb in almost any form, venison, duck breast, and hard aged cheeses like aged cheddar, Gruyère, or Parmigiano-Reggiano all work because they bring fat, protein, and savory depth that meet the wine at its level.',
        ],
      },
      {
        heading: 'What works, what fights',
        paragraphs: [
          'Think about the sauce as much as the protein. A red-wine reduction, mushroom sauce, or anything with herbs and char flatters Cabernet; a sweet glaze fights it, because sweetness in food makes dry wine taste bitter and thin. Umami-rich foods — mushrooms, aged cheese, cured meats — deepen the wine’s savory side. Salt is your friend: well-seasoned food softens tannin perception and lifts fruit.',
          'The traps are just as consistent. Delicate white fish disappears under Cabernet and can turn metallic against tannin. Chili heat amplifies alcohol burn and bitterness, so spicy dishes want a different bottle. Sweet desserts make Cabernet taste sour. And a very lean, plainly cooked chicken breast gives tannin nothing to bind to — the wine will feel harsher than it is. None of this is snobbery; it is chemistry your guest can taste.',
        ],
      },
      {
        heading: 'Pairing at the table',
        paragraphs: [
          'Match the bottle’s weight to the dish’s weight. A plush Napa Cabernet loves a fatty ribeye or short rib; a restrained Bordeaux shines with lamb, roast beef, or mushroom dishes where its savory side can talk. Vegetarian guests are not excluded: grilled portobello, lentil and walnut loaf, eggplant parmigiana, or aged-cheese boards give tannin the protein and fat it wants.',
          'When a guest orders Cabernet with something that will fight it, do not correct them — redirect with care. “That bottle is beautiful with the steak; with the sea bass, can I show you something that’ll make both shine?” You protected their dinner and kept their trust, which is worth more than one bottle.',
          'Cheese deserves its own word, because it is where Cabernet quietly shines at the end of a meal. Hard, aged cheeses — aged cheddar, Gruyère, Parmigiano-Reggiano, aged Gouda — bring fat, salt, and savory depth that melt tannin beautifully. Soft, bloomy cheeses like Brie and Camembert are trickier; their rinds can turn tannin bitter. If the table orders a cheese board with the last of the Cabernet, steer the selection hard and aged, and the bottle finishes like it was planned.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Fat and protein soften tannin. Give Cabernet something rich to hold onto and it turns smooth.',
    },
    tasteThis:
      'Sip a Cabernet on its own and note the grip. Then eat something fatty and salty — a bite of aged cheese or steak — and sip again. The tannin softening you feel is the entire pairing principle, live.',
    takeaways: [
      'Beef, lamb, duck, hard cheese: fat and protein tame tannin.',
      'Avoid delicate fish, chili heat, and sweet dishes with Cabernet.',
      'Redirect, never correct — protect the dinner and the trust.',
    ],
  },

  'Series check': {
    minutes: 4,
    quiz: [
      {
        q: 'A guest asks what makes Cabernet Sauvignon taste so firm. The best answer?',
        options: [
          'It is always aged in new oak barrels',
          'Thick skins give firm tannin, backed by high acidity',
          'It is blended with a tannic white grape',
        ],
        answer: 1,
        why: 'Cabernet’s thick skins and small berries deliver deep color and firm tannin, and its natural acidity keeps the wine fresh. That structure is why it ages — and why it wants food.',
      },
      {
        q: 'Cabernet Sauvignon’s parents are…',
        options: [
          'Merlot and Cabernet Franc',
          'Cabernet Franc and Sauvignon Blanc',
          'Syrah and Grenache',
        ],
        answer: 1,
        why: 'DNA work at UC Davis in 1997 showed Cabernet Sauvignon is a natural cross of red Cabernet Franc and white Sauvignon Blanc — a great story to tell at the table.',
      },
      {
        q: 'A guest wants a plush, ready-tonight Cabernet. Where do you steer them?',
        options: [
          'A young, classified Pauillac',
          'A valley-floor Napa Cabernet',
          'A cool-vintage Saint-Estèphe',
        ],
        answer: 1,
        why: 'Napa’s valley floor ripens fully and pours round and generous young. Young classified Bordeaux is built for a decade from now, not tonight.',
      },
      {
        q: 'Which pairing will make a Cabernet taste harsher than it is?',
        options: [
          'Grilled ribeye with a mushroom sauce',
          'Aged cheddar and cured meats',
          'Delicate white fish with chili heat',
        ],
        answer: 2,
        why: 'Tannin needs fat and protein to soften. Delicate fish disappears under Cabernet, and chili heat amplifies alcohol and bitterness.',
      },
      {
        q: 'A guest balks at Napa prices but loves Cabernet. Your best move?',
        options: [
          'Apologize and pour the cheapest bottle on the list',
          'Offer a Coonawarra or Margaret River Cabernet as the smart-value alternative',
          'Tell them Cabernet is expensive everywhere',
        ],
        answer: 1,
        why: 'Australian Cabernet delivers the grape’s character — blackcurrant, mint, structure — at friendlier prices. Offering the alternative before they ask turns a price objection into trust.',
      },
    ],
  },

  'Selling Cabernet Sauvignon': {
    minutes: 7,
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Nobody needs to be convinced Cabernet Sauvignon is a serious wine — the guest already believes it. Your job is narrower and more valuable: match the right Cabernet to this table, this food, and this budget, and make the choice feel easy. Read three things in the first minute: the occasion, the food, and how the guest talks about price. Celebration with steak and no price flinch? Pour the great bottle. Tuesday, two entrées, eyes on the list’s right column? Your expertise is finding the bottle that overdelivers.',
          'Lead with one sentence, not a lecture. “Cabernet is the structured one — dark fruit, firm tannin, built for the steak.” Then narrow by style: “Do you like them plush and ripe, like Napa, or savory and classic, like Bordeaux?” That single question sorts almost every table, and guests enjoy answering it because it makes them the expert on their own taste.',
        ],
      },
      {
        heading: 'Scripts that work',
        paragraphs: [
          'For the Napa lover: “This is valley-floor Oakville — ripe black cherry, smooth tannins, ready tonight. It’s the bottle people order when they want Cabernet to feel generous.” For the Bordeaux curious: “Left Bank, gravel soils — blackcurrant, cedar, graphite. It’s the savory style, made for lamb and for ageing; I’ll decant it so it opens up by the entrée.” For the value hunter: “Can I show you the smart bottle? Coonawarra, red earth over limestone — mint, blackcurrant, real structure, half the Napa price.”',
          'Notice what those scripts do: place, flavor, occasion, in one breath. No scores, no percentages, no vineyard trivia the guest did not ask for. If they lean in, go deeper — the DNA story, the 1855 ranking, terra rossa. Storytelling is a second pour, not the first.',
        ],
      },
      {
        heading: 'Price, the second bottle, and the ritual',
        paragraphs: [
          'Price objections are rarely about money alone; they are about confidence. Anchor with a range, not a single number: “Great Cabernet here runs from this Coonawarra to the mountain Napa — most tables land in the middle with the Oakville.” If they push back, trade sideways before trading down: same quality story, friendlier region. Never apologize for a price and never discount your way out — explain site, scarcity, and style, then let them choose with dignity.',
          'The second bottle is earned during the first: check in when glasses are half full, top up with intention, and name the next move before the bottle is empty — “Shall I open a second of the same, or would you like to see what the Bordeaux does with dessert cheese?” And use the ritual: presenting the bottle, the taste pour, the decant at the table. Ceremony is not theater; it is the guest feeling cared for, and cared-for guests reorder, return, and ask for you by name.',
          'Finally, know your list cold. Three Cabernets you can pitch in one breath each — the plush one, the classic one, the smart-value one — will outsell a list you have merely memorized. Taste them when you can, note the one detail that makes each itself, and keep the pitch shorter than the guest’s patience. That is the whole series in practice: understand the grape, know the places, respect the structure, and sell the right bottle to the table in front of you.',
        ],
      },
    ],
    callout: {
      label: 'Say it like this',
      text: '“Plush and ripe like Napa, or savory and classic like Bordeaux?” One question sorts almost every table.',
    },
    tasteThis:
      'Practice the one-sentence pitch out loud for three bottles on your list: one Napa, one Bordeaux, one value pick. Place, flavor, occasion — one breath each. If it takes longer, cut words until it doesn’t.',
    takeaways: [
      'Read occasion, food, and price signals — then narrow by style, not by lecture.',
      'Scripts: place, flavor, occasion, in one breath.',
      'Anchor price with a range; trade sideways before trading down.',
    ],
  },
};
