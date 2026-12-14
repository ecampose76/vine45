// Real content for the Cabernet Sauvignon series — commissioned by Elias
// 2026-12-13 ("create an actual course for Cabernet Sauvignon so I can see
// how it actually looks"). Voice set by Elias 2026-12-14: "Make sounds
// like Morgan Freeman" — warm, measured documentary narration that still
// teaches and still lands at the table. WSET-structured, written for
// wine-selling professionals first, wine lovers equally welcome. Every
// other series in catalog.js remains placeholder until its drafting is
// commissioned.
//
// Audio narration (voice B, see voices.js) lives at public/audio/
// cabernet-sauvignon/<lesson-id>.mp3; quiz lesson has none.
// Shape per lesson: minutes, audio, sections [{heading, paragraphs,
// visual?}], callout {label, text}, tasteThis, takeaways[3]. Quiz lesson:
// quiz [{q, options, answer, why}]. Section visuals (figure / structure /
// map / pairing / compare) are documented in components/LessonVisuals.jsx.

export const cabernetContent = {
  'Understanding Cabernet Sauvignon': {
    minutes: 6,
    audio: 'audio/cabernet-sauvignon/cabernet-sauvignon-l1.mp3',
    sections: [
      {
        heading: 'It did not ask to be famous',
        paragraphs: [
          'Cabernet Sauvignon did not ask to be famous. It simply was. It is the most planted premium red grape on earth, and perhaps the easiest great wine to explain. Dark fruit. Firm tannin. A backbone that lets it age for decades. When a guest asks what it tastes like, you can start there. Blackcurrant. Black cherry. And as it grows older, cedar. Graphite. A savory quiet that makes it taste grown, rather than merely fruity.',
          'It is rarely soft. Rarely sweet. Almost never shy. That confidence is why it became the celebration red in steakhouses from Houston to Hong Kong. People order it when the night matters. They always have.',
          'The grape has a story, too. A good one. Cabernet Sauvignon is the child of two grapes that grew side by side in Bordeaux, probably in the 1600s. One red — Cabernet Franc. One white — Sauvignon Blanc. Nobody planned it. For centuries, nobody even knew. The truth waited until 1997, when researchers at UC Davis read its DNA and found both parents. A white grape, hiding in the family tree of the world’s most famous red. Guests remember a detail like that. They repeat it to their friends.',
        ],
      },
      {
        heading: 'Why the world chose it',
        paragraphs: [
          'Three things made this grape unstoppable. The first is structure. Thick skins give deep color and firm tannin. Natural acidity keeps the wine fresh. Together, they let a good bottle improve for ten years. Twenty. Thirty. The second is reliability. It buds late, so spring frost rarely finds it. Its thick skins resist rot. Growers trust it, the way you trust a tool that has never failed you.',
          'The third is that it travels. Cabernet tastes like itself in Bordeaux. In Napa. In Coonawarra, in Maipo. And still, somehow, it shows you where it grew. Few grapes offer both a signature and a sense of place. That is a rare gift. The world noticed.',
          'So it became the backbone of Bordeaux’s Left Bank. The grape that put Napa on the map. The measure against which other reds are judged. When a guest orders Cabernet, they are rarely experimenting. They are buying certainty. Your work is to make that certainty feel personal. This bottle. This vineyard. This reason it belongs on their table, tonight.',
        ],
        visual: {
          type: 'figure',
          src: 'assets/hero-bordeaux.jpg',
          alt: 'Bordeaux vineyard',
          caption: 'Gravel underfoot, sun overhead, a long season to ripen. Cabernet asks for all three.',
        },
      },
      {
        heading: 'What you will taste',
        paragraphs: [
          'Young Cabernet is dark, and firm. Blackcurrant and black cherry. Sometimes a hint of bell pepper, or mint. The tannins grip the gums, like strong black tea. Given time, it softens. It turns savory — cedar, tobacco, leather, graphite, dried herbs. The body is medium to full. The finish should be long. If a Cabernet tastes thin, or sweet, or simple, something went wrong in the vineyard or the cellar. This grape does not do bland on purpose.',
          'One sentence can carry all of this to the table. “Cabernet is the structured one — dark fruit, firm tannin, built for food and for ageing.” Say it plainly. Say it with confidence. Most guests will relax. They came for a wine that feels important. You have just told them they chose well.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Its parents are Cabernet Franc and Sauvignon Blanc. A red grape, with a white parent. The DNA told us in 1997.',
    },
    tasteThis:
      'Pour any Cabernet you can. Smell for blackcurrant first. Then take a sip, and notice where the tannin lands — the gums, the cheeks, like strong tea. That grip is the grape’s signature. Everything in this series builds on it.',
    takeaways: [
      'Dark fruit. Firm tannin. High acidity. Built to age.',
      'Cabernet Franc and Sauvignon Blanc are its parents. A story guests keep.',
      'At the table: “the structured one, built for food and ageing.”',
    ],
  },

  'Growing Cabernet Sauvignon': {
    minutes: 6,
    audio: 'audio/cabernet-sauvignon/cabernet-sauvignon-l2.mp3',
    sections: [
      {
        heading: 'A grape that takes its time',
        paragraphs: [
          'Cabernet Sauvignon is in no hurry. It ripens late. Its skins are thick, its berries small. It asks for a long, warm, dry season, and it will not settle for less. That is why its great homes are places of reliable sun and soils that drain freely. The gravel banks of Bordeaux. The floor and the mountains of Napa. The red earth of Coonawarra.',
          'Give it warmth and drainage, and it rewards you with concentration. Give it a cold, wet autumn, and it stays green. Hard. Herbal. The grape keeps its promises only when the season keeps its own.',
          'Hold on to that one fact, and most of what you taste will make sense. The difference between a plush Napa Cabernet and a restrained Bordeaux begins, before anything else, with sun. How much of it the grapes saw. How long they were allowed to hang.',
        ],
      },
      {
        heading: 'Out in the vineyard',
        paragraphs: [
          'The vine buds late, which spares it the spring frost. But it ripens late, too — often the last red picked at harvest. Growers open the canopy so sunlight can reach the bunches. Too much shade, and the wine tastes of bell pepper. That is a compound called pyrazine, and it fades as the grapes ripen. A whisper of it is complexity. A shout is underripe.',
          'Harvest is a judgment call. Sugar. Acidity. The ripeness of the tannin itself. Pick too early, and the tannins taste green and bitter. Wait too long, and the wine turns jammy, and flat. There is a moment. The grower’s whole year comes down to recognizing it.',
          'Soil matters, mostly through water. Gravel, sand, rocky slopes — they drain fast. They stress the vine just enough to make small, concentrated berries, with a great deal of skin and very little juice. More color. More tannin. More flavor. Rich, fertile soil does the opposite. Vigorous vines. Big berries. Diluted wine. In dry places like Napa and much of Australia, irrigation is rationed with care. In Bordeaux, the vines rely on rain, and on roots that go deep to find it.',
        ],
      },
      {
        heading: 'Why it matters at the table',
        paragraphs: [
          'No guest will ask you about canopy management. But they will ask why one Cabernet is silky and full of fruit, and another is firm and savory. The honest answer begins in the vineyard. Sun. Soil. The day someone chose to pick. Guests respect that answer. It turns a price difference into something real. A mountain vineyard, rocky and low-yielding, costs more to farm than a fertile valley floor. You can taste where the money went.',
          'It sets expectations, too. A Cabernet from a cooler place, or a cooler year, will be leaner. More herbal. Made for food. A warm-site Cabernet will be rounder, richer. Neither is better. They are different tools, for different tables. Knowing which one you are holding — that is most of the job.',
          'And there is yield, the quiet lever behind quality. A vine cropped hard, with fewer bunches chosen early, puts its strength into what remains. A vine left to overproduce spreads itself thin. When a producer speaks of low yields and hand harvesting, they are describing money spent in the vineyard, so the wine tastes concentrated rather than stretched. A guest understands that in a heartbeat. Fewer grapes. More flavor in each one.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Bell pepper in Cabernet is pyrazine. It fades as the grapes ripen. A whisper is complexity. A shout is underripe.',
    },
    tasteThis:
      'In the next Cabernet you taste, look for the green note beneath the dark fruit. Bell pepper. Mint. Eucalyptus. Strong and green usually means a cooler site, or an earlier pick. None at all usually means full ripeness, in a warm place.',
    takeaways: [
      'Late to ripen, thick of skin. It needs warmth, sun, and drainage.',
      'Gravel and rock concentrate the wine. Rich soil dilutes it.',
      'Green notes tell you of cooler sites, or earlier picking.',
    ],
  },

  'Cabernet Sauvignon in Napa Valley': {
    minutes: 6,
    audio: 'audio/cabernet-sauvignon/cabernet-sauvignon-l3.mp3',
    sections: [
      {
        heading: 'The second capital',
        paragraphs: [
          'Napa Valley is Cabernet’s second capital. It is a small valley — thirty miles, give or take — where the grape ripens fully almost every year. The style follows the sunshine. Ripe black cherry and blackcurrant. A plush texture. Polished tannins. Often, a frame of vanilla and toast from new French oak.',
          'Napa is generous, where Bordeaux is restrained. That generosity is why American guests reach for it first. It meets them where they are.',
          'The valley earned its name quickly. In 1976, at a blind tasting in Paris — the Judgment of Paris, they call it now — a 1973 Cabernet from Stag’s Leap Wine Cellars beat the best of Bordeaux. Napa has traded on that moment ever since. To be fair, it has mostly backed it up.',
        ],
        visual: {
          type: 'compare',
          title: 'Napa and Bordeaux, side by side',
          columns: ['Napa', 'Bordeaux'],
          rows: [
            { label: 'Climate', a: 'Reliable sun, fully ripe', b: 'Maritime, vintage swings' },
            { label: 'Fruit', a: 'Ripe black cherry, plush', b: 'Blackcurrant, graphite, cedar' },
            { label: 'Tannin', a: 'Polished, ready young', b: 'Firm, asks for time' },
            { label: 'Blend', a: 'Usually Cabernet alone', b: 'Blended — Merlot, Cabernet Franc' },
            { label: 'Oak', a: 'Vanilla and toast, up front', b: 'Cedar and savor, quieter' },
            { label: 'At the table', a: '“The plush one”', b: '“The savory one”' },
          ],
          caption: 'Same grape. Two temperaments. Know which guest you have.',
        },
      },
      {
        heading: 'The floor, and the mountain',
        paragraphs: [
          'But Napa is not one place. The valley floor — Oakville, Rutherford, the Stags Leap District — has deeper soils, and warm afternoons softened by fog rolling in from San Pablo Bay. Wines from the floor are round. Ripe. Approachable while young.',
          'The mountain vineyards live another life. Howell Mountain. Spring Mountain. Mount Veeder. Diamond Mountain. They sit above the fog, on rocky, poor soils. Their Cabernets are firmer. Darker. More structured, and slower to open. They ask for years. Or, at the very least, a long decant.',
          'The district names on the label are your shortcut. Oakville and Rutherford are the classic heart of the valley; Rutherford’s tannins are even said to carry a dusty signature. Stags Leap is known for silk. And when a guest asks why two Napa Cabernets cost so differently, the honest answer is usually the site. Mountain fruit and famous benchland are scarce. Yields are low. The land itself is among the most expensive in all of wine.',
        ],
        visual: {
          type: 'map',
          variant: 'valley',
          title: 'Napa, floor and mountain',
          alt: 'Schematic map of Napa Valley: mountain districts on both flanks, valley-floor districts down the middle, San Pablo Bay to the south.',
          riverLabel: 'Napa River',
          bayLabel: 'San Pablo Bay',
          zones: [
            { label: 'Mountains', sub: 'firm, patient', x: 16, y: 10, anchor: 'middle' },
            { label: 'Valley floor', sub: 'round, ready', x: 50, y: 8, anchor: 'middle' },
            { label: 'Mountains', sub: 'firm, patient', x: 84, y: 10, anchor: 'middle' },
          ],
          places: [
            { label: 'Diamond Mt', x: 27, y: 26, anchor: 'end' },
            { label: 'Spring Mt', x: 25, y: 44, anchor: 'end' },
            { label: 'Mt Veeder', x: 25, y: 72, anchor: 'end' },
            { label: 'Howell Mt', x: 73, y: 32 },
            { label: 'Oakville', x: 45, y: 42 },
            { label: 'Rutherford', x: 45, y: 55 },
            { label: 'Stags Leap', x: 52, y: 68 },
          ],
          caption: 'The floor ripens round and ready. The mountains stay firm, and wait.',
        },
      },
      {
        heading: 'Selling Napa, without apology',
        paragraphs: [
          'Napa’s weakness at the table is its price. The worst way to meet that weakness is to apologize for it. Instead, say what the money buys. A named vineyard. A mountain site. A wine built to age. And a style most guests already love. “This is the plush one — ripe dark fruit, smooth tannins, ready tonight.” That is a complete pitch. For the guest who wants structure and patience, steer to the mountain. For the guest who wants pleasure now, steer to the floor.',
          'Know your alternatives, too. A guest who balks at Napa prices often lights up at a fine Cabernet from Alexander Valley, or Paso Robles, or Washington. The same grape. A friendlier number. Offer it before they have to ask, and a price objection becomes trust.',
          'One more truth worth carrying. The valley is small, and Cabernet competes there with some of the most expensive farmland on earth. The scarcity is real. Explain it plainly, and a guest can feel it. This is not a commodity wine, made at scale. It is a few acres of benchland that the whole world wants. Scarcity, honestly explained, sells better than prestige ever will.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Valley floor Napa is plush, and ready. Mountain Napa is firm, and patient. Same grape. Two personalities.',
    },
    tasteThis:
      'If you can, taste a valley-floor Napa Cabernet beside a mountain one — Howell Mountain or Mount Veeder on the label. Notice the tannin. Floor wines coat. Mountain wines grip. That difference is the lesson.',
    takeaways: [
      'Napa is ripe, plush, polished. Generosity, from reliable sun.',
      'The floor is round and ready. The mountain is firm, and built to age.',
      'Never apologize for the price. Explain the site, the scarcity, the style.',
    ],
  },

  'Cabernet Sauvignon in Bordeaux': {
    minutes: 6,
    audio: 'audio/cabernet-sauvignon/cabernet-sauvignon-l4.mp3',
    sections: [
      {
        heading: 'Where it was born',
        paragraphs: [
          'Bordeaux is where Cabernet Sauvignon was born. The Left Bank of the Gironde estuary is still its most famous address. The style is the opposite of Napa’s generosity. It is restraint. Blackcurrant and graphite. Cedar and tobacco, with age. Tannins that ask for food, and for time.',
          'And here, Cabernet is almost never alone. It is blended — with Merlot, for softness. With Cabernet Franc, for perfume. With a little Petit Verdot, for color and spice. Each grape brings what the others lack. That is the Bordeaux way. It has been for centuries.',
          'The Left Bank’s secret is gravel. Ancient rivers left deep gravel banks in the Médoc and Graves. The gravel drains fast. It warms in the sun, and reflects that heat back into the vines. Exactly what a late-ripening grape needs, in a maritime climate where autumn rain is always waiting.',
        ],
      },
      {
        heading: 'Reading the map',
        paragraphs: [
          'The great Left Bank appellations run north to south, and each has its temperament. Saint-Estèphe is firm, and structured. Pauillac is powerful, and long-lived. Saint-Julien is balanced, elegant. Margaux is perfumed, silky. South of the city lie Graves and Pessac-Léognan — earthy, a little smoky. Across the river, the Right Bank — Saint-Émilion, Pomerol — belongs to Merlot. There, Cabernet plays a supporting role.',
          'So when a guest says “Bordeaux,” your first question is really two. Which bank? And how patient are they?',
          'Then there is the Classification of 1855. Napoleon III ranked the Médoc estates, and that ranking still shapes prices today. Five First Growths sit at the top. In a hundred and seventy years, it has barely changed. You need not recite it. But knowing it exists explains why a famous Pauillac costs what it costs — and why a well-chosen Cru Bourgeois, or a lesser-known appellation, can give a guest the Bordeaux experience for a fraction of the price.',
        ],
        visual: {
          type: 'map',
          variant: 'river-banks',
          title: 'Bordeaux, bank by bank',
          alt: 'Schematic map of Bordeaux: Left Bank appellations west of the Gironde, Pomerol and Saint-Émilion on the Right Bank to the east.',
          riverLabel: 'Gironde',
          zones: [
            { label: 'Left Bank', sub: 'Cabernet country', x: 17, y: 11, anchor: 'middle' },
            { label: 'Right Bank', sub: 'Merlot country', x: 84, y: 11, anchor: 'middle' },
          ],
          places: [
            { label: 'Saint-Estèphe', x: 30, y: 27, anchor: 'end' },
            { label: 'Pauillac', x: 31, y: 41, anchor: 'end' },
            { label: 'Saint-Julien', x: 32, y: 53, anchor: 'end' },
            { label: 'Margaux', x: 33, y: 65, anchor: 'end' },
            { label: 'Pessac-Léognan', x: 36, y: 86, anchor: 'end' },
            { label: 'Pomerol', x: 74, y: 45 },
            { label: 'Saint-Émilion', x: 72, y: 59 },
            { label: 'Bordeaux', x: 45, y: 77, anchor: 'end', tone: 'yellow' },
          ],
          caption: 'West of the river, gravel and Cabernet. East of it, Merlot leads.',
        },
      },
      {
        heading: 'Vintage, and patience',
        paragraphs: [
          'Bordeaux changes with the year, more than Napa does. A warm, dry vintage gives ripe, generous wines. A cool, wet one gives leaner bottles, more herbal, needing food and time. Young, top Bordeaux can be hard work. The tannins close like a fist. That is not a flaw. It is a wine built for a decade from now.',
          'Your work is to match the bottle to the night. A mature vintage, or a softer one, for tonight’s dinner. A great young wine only for the guest who wants to decant, and wait, and talk about it. Sell the difference, not the difficulty. “Bordeaux is the savory one — cedar, graphite, blackcurrant. Made for lamb, and for ageing.” Guests who love it, love it for life. Guests who want fruit and softness tonight will be happier with Napa. Sending them there is not a lost sale. It is good service.',
          'Blending, in the end, is Bordeaux’s insurance. In a year when Cabernet struggles to ripen, Merlot — earlier, softer — carries the wine. In a great Cabernet year, Cabernet leads. The blend absorbs the weather. That is why Bordeaux keeps its character even as vintages swing, and why two bottles from the same estate may differ in proportion, year to year. Wine-loving guests enjoy hearing that. It is a small truth, honestly told.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Left Bank gravel is the whole story. Drainage, and reflected heat, ripening Cabernet under a rainy sky.',
    },
    tasteThis:
      'Taste a Left Bank Bordeaux beside a Napa Cabernet, if you can. Look for graphite and cedar where Napa gave you vanilla and jam. Notice how the Bordeaux asks for food. That contrast is the fastest wine education there is.',
    takeaways: [
      'The Left Bank blends Cabernet on gravel. The Right Bank belongs to Merlot.',
      'Bordeaux is restraint — graphite, cedar, built for food and time.',
      'Match the bottle to the night. Mature for tonight. Great and young for the patient.',
    ],
  },

  'Cabernet Sauvignon in Australia': {
    minutes: 5,
    audio: 'audio/cabernet-sauvignon/cabernet-sauvignon-l5.mp3',
    sections: [
      {
        heading: 'A different accent',
        paragraphs: [
          'Australia makes some of the world’s most distinctive Cabernet Sauvignon. And some of its best value. Two regions lead the way.',
          'Coonawarra, in South Australia, grows Cabernet on a famous strip of red terra rossa soil, laid over limestone. The wines speak of blackcurrant, mint, and eucalyptus, in a medium-bodied, elegant frame. Margaret River, on the west coast, has a maritime climate often compared to Bordeaux’s. Its Cabernet has real finesse. Cassis. Bay leaf. Fine tannin.',
          'Around them are supporting acts worth knowing. Clare Valley and the Barossa make richer, warmer styles. Yarra Valley, cooler, near Melbourne, makes Cabernet in a restrained, Bordeaux-like register. Through all of it runs one thread. Australian Cabernet shows you where it grew. And it rarely asks Napa money for the privilege.',
        ],
      },
      {
        heading: 'Red earth, and mint',
        paragraphs: [
          'Coonawarra’s terra rossa is a thin layer of iron-rich red clay over free-draining limestone. Poor soil. Well drained. It stresses the vine into concentration — the same logic as Bordeaux gravel, by different means. The wines are medium-bodied, not huge. Bright acidity. Fine tannin. And that signature lift of mint and eucalyptus. Some of it comes from the cool climate and the long ripening. Some tasters credit the eucalyptus trees around the vineyards. Either way, once you have smelled it, you can pick Coonawarra out of a lineup.',
          'Margaret River tells another story. Ocean on three sides. Gravelly soils. A dry, sunny season, with cool nights. The Cabernets are poised. Dark fruit, bay leaf, graphite. Tannins that feel tailored, rather than muscular. If Bordeaux is the reference point, Margaret River is the Australian region that speaks its language most fluently.',
        ],
      },
      {
        heading: 'The value play',
        paragraphs: [
          'Australia is your answer when a guest loves Cabernet, but not the price of Napa or classified Bordeaux. The pitch writes itself. “Same grape. Cooler climate. Mint and blackcurrant, at half the price of the Napa you were looking at. And honestly, with lamb, it might be the better bottle.” That is not a downgrade. That is expertise. Guests remember the server who saved them money without costing them pleasure.',
          'It suits another guest, too — the one who finds Napa too ripe, and Bordeaux too austere. Australian Cabernet often sits between the two. Fruit you can taste. Structure you can feel. Freshness that keeps the second glass interesting.',
          'And it ages. The best Coonawarra and Margaret River bottles cellar for fifteen years or more, trading mint and cassis for cedar, tobacco, and leather. For the guest who collects, that is a second story. World-class ageing, without Bordeaux pricing. Many of these wines are screw-capped, as well. You can promise a clean bottle. No cork taint roulette, at the table.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Coonawarra’s red terra rossa, over limestone, gives Cabernet its mint-and-blackcurrant signature.',
    },
    tasteThis:
      'Find a Coonawarra Cabernet, and smell for mint or eucalyptus above the blackcurrant. Then notice the body. Medium. Not massive. That combination is Australia’s fingerprint.',
    takeaways: [
      'Coonawarra: red earth, mint, elegance. Margaret River: maritime finesse.',
      'Australian Cabernet sits between Napa’s ripeness and Bordeaux’s restraint.',
      'It is the value answer, when Napa and Bordeaux prices stall a table.',
    ],
  },

  'Flavor Profile & Structure': {
    minutes: 6,
    audio: 'audio/cabernet-sauvignon/cabernet-sauvignon-l6.mp3',
    sections: [
      {
        heading: 'Three layers',
        paragraphs: [
          'Cabernet Sauvignon speaks in three layers. The first is fruit. Blackcurrant, black cherry, blackberry. Sometimes plum. The second comes from the cellar — vanilla, toast, cedar, cocoa, gifts of the oak. The third comes only with age. Tobacco. Leather. Graphite. Dried herbs. The forest floor.',
          'A young Napa Cabernet leads with the first two layers. A mature Bordeaux leads with the third. Learn which layer a guest loves, and you will know which bottle to reach for. It really is that simple.',
          'Beneath the flavors sits the structure — the architecture you feel, rather than taste. Firm tannin. High acidity. A medium-to-full body. Alcohol that runs from moderate in Bordeaux to high in the warm New World. Structure is why Cabernet ages. Why it needs food. And why it can overwhelm a delicate dish without meaning to.',
        ],
        visual: {
          type: 'structure',
          title: 'Cabernet, in structure',
          items: [
            { label: 'Acid', value: 4, descriptor: 'Medium-high — the freshness' },
            { label: 'Tannin', value: 4.5, descriptor: 'High — the grip' },
            { label: 'Body', value: 4.5, descriptor: 'Full' },
            { label: 'Alcohol', value: 3.5, descriptor: 'Medium-high — higher in warm places' },
          ],
          caption: 'Typical Cabernet. Warm sites push the alcohol up; cool years pull the body down.',
        },
      },
      {
        heading: 'Tannin, acid, and time',
        paragraphs: [
          'Tannin is the drying grip on your gums. It comes from the skins, the seeds, the oak. In youth, it can feel coarse. But given years in bottle, those tannin molecules link together. They soften. In time, they fall away as sediment. That is why old Cabernet pours smoother — and why decanting an aged bottle is about the sediment, not the air. Young Cabernet is the opposite. An hour or two in a decanter genuinely helps it open. The edges soften. The fruit steps forward.',
          'Acidity is the freshness that keeps all that power from feeling heavy. At the table, it is Cabernet’s gift. Acid cuts fat. It refreshes the palate. It makes the next bite taste better than the last.',
          'Temperature matters more than most people think. Aim for a cool room — roughly 16 to 18 degrees Celsius, 60 to 65 Fahrenheit. Too warm, and the alcohol shouts. Too cold, and the tannins turn harsh, and the fruit goes quiet. Ten minutes in an ice bucket will rescue a warm bottle faster than any apology.',
        ],
      },
      {
        heading: 'Reading a glass',
        paragraphs: [
          'Put it together, and you can read a Cabernet quickly. Deep color, ripe black fruit, vanilla — a warm climate, new oak. Drink it now. Graphite, cedar, dried herbs, tannin softened — age, and restraint. Likely Bordeaux, or a cooler site. Green bell pepper, up front — underripe, or a cool vintage. And a musty smell, like wet cardboard, is cork taint. A fault, not a style. The bottle should be replaced, without debate.',
          'At the table, translate structure into language a guest can hold. “Firm” becomes “structured — built for the steak.” “High acid” becomes “fresh. It will cut through the richness.” “Needs decanting” becomes “give it twenty minutes, and it really opens up.” The same facts. No lecture.',
          'Ageing potential follows structure, in the end. The Cabernets that age longest hold three things in balance. Ripe tannin. Firm acidity. Concentrated fruit. A wine that is merely tannic will dry out before it softens. A wine that is merely fruity will fade. When a guest asks whether a bottle will keep, that balance is your answer. Structure, plus fruit, equals time. And the great bottles reward the patient guest twice. Once in the glass. Once in the story.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Serve Cabernet at 16 to 18 degrees. Too warm, the alcohol shouts. Too cold, the tannins turn harsh.',
    },
    tasteThis:
      'Take one Cabernet, and taste it three times. Straight from the bottle. After thirty minutes in a decanter. After an hour. Follow the tannin as it softens, and the fruit as it opens. That arc is what you are selling, when you recommend a decant.',
    takeaways: [
      'Fruit, oak, age. Three layers. Know which one your guest loves.',
      'Decant the young for air. Decant the old for sediment.',
      'Translate structure for the guest. “Built for the steak.”',
    ],
  },

  'Food Pairings': {
    minutes: 5,
    audio: 'audio/cabernet-sauvignon/cabernet-sauvignon-l7.mp3',
    sections: [
      {
        heading: 'Built for the table',
        paragraphs: [
          'Cabernet Sauvignon was built for rich food. Food with protein. Fat and protein soften tannin — literally. The tannin binds to the protein, instead of to your gums. So the wine that felt firm on its own turns smooth beside a ribeye, or a rack of lamb.',
          'That is the whole logic of pairing, in one line. Give the tannin something to hold on to, and Cabernet will reward you.',
          'The classics have earned their place. Grilled or roasted beef. Lamb, in almost any form. Venison. Duck breast. Hard, aged cheeses — aged cheddar, Gruyère, Parmigiano-Reggiano. They all bring fat, and protein, and a savory depth that meets the wine at its level.',
        ],
      },
      {
        heading: 'What works. What fights.',
        paragraphs: [
          'Consider the sauce, as much as the protein. A red-wine reduction. A mushroom sauce. Anything with herbs, and char. These flatter Cabernet. A sweet glaze fights it — sweetness in food makes a dry wine taste bitter, and thin. Umami-rich foods deepen the wine’s savory side. Mushrooms. Aged cheese. Cured meats. And salt is your friend. Well-seasoned food softens the tannin, and lifts the fruit.',
          'The traps are just as consistent. Delicate white fish disappears beneath Cabernet, and can turn metallic against the tannin. Chili heat amplifies the alcohol, and the bitterness. Spicy dishes want a different bottle. Sweet desserts make Cabernet taste sour. And a lean, plainly cooked chicken breast gives the tannin nothing to bind to. The wine will feel harsher than it is.',
          'None of this is snobbery. It is chemistry. Chemistry your guest can taste.',
        ],
        visual: {
          type: 'pairing',
          title: 'Cabernet at the table',
          rows: [
            { dish: 'Grilled ribeye', verdict: 'works', why: 'Fat and protein soften the tannin.' },
            { dish: 'Rack of lamb', verdict: 'works', why: 'Savory depth meets the wine at its level.' },
            { dish: 'Duck breast', verdict: 'works', why: 'Rich meat, firm wine. Neither backs down.' },
            { dish: 'Aged cheddar, Gruyère', verdict: 'works', why: 'Fat and salt melt the grip.' },
            { dish: 'Delicate white fish', verdict: 'trap', why: 'Disappears beneath it; can turn metallic.' },
            { dish: 'Chili heat', verdict: 'trap', why: 'Amplifies the alcohol and the bitterness.' },
            { dish: 'Sweet glazes, desserts', verdict: 'trap', why: 'Sweetness makes a dry wine taste bitter and thin.' },
            { dish: 'Lean chicken breast', verdict: 'trap', why: 'Nothing rich for the tannin to hold on to.' },
          ],
          caption: 'Give the tannin something rich to hold on to, and Cabernet turns smooth.',
        },
      },
      {
        heading: 'Pairing, at the table',
        paragraphs: [
          'Match the weight of the bottle to the weight of the dish. A plush Napa Cabernet loves a fatty ribeye, or short rib. A restrained Bordeaux shines with lamb, with roast beef, with mushrooms — places where its savory side can speak. Vegetarian guests are not left out. Grilled portobello. A lentil and walnut loaf. Eggplant parmigiana. A board of aged cheeses. All of them give tannin the protein and fat it is looking for.',
          'When a guest orders Cabernet with something that will fight it, do not correct them. Redirect them, with care. “That bottle is beautiful with the steak. With the sea bass, may I show you something that will make both shine?” You have protected their dinner. And kept their trust. Trust is worth more than one bottle.',
          'Cheese deserves a word of its own. It is where Cabernet quietly shines, at the end of a meal. Hard, aged cheeses — cheddar, Gruyère, Parmigiano-Reggiano, aged Gouda — bring fat, and salt, and savory depth. They melt tannin beautifully. Soft, bloomy cheeses, like Brie and Camembert, are trickier. Their rinds can turn tannin bitter. If the table orders a cheese board with the last of the Cabernet, steer the selection hard, and aged. The bottle will finish as though it were planned. Because it was.',
        ],
      },
    ],
    callout: {
      label: 'Worth knowing',
      text: 'Fat and protein soften tannin. Give Cabernet something rich to hold on to, and it turns smooth.',
    },
    tasteThis:
      'Sip a Cabernet on its own, and note the grip. Then eat something fatty, and salty — a bite of aged cheese, or steak — and sip again. The softening you feel is the entire principle of pairing, happening live.',
    takeaways: [
      'Beef, lamb, duck, hard cheese. Fat and protein tame the tannin.',
      'Keep Cabernet from delicate fish, chili heat, and sweet dishes.',
      'Redirect. Never correct. Protect the dinner, and the trust.',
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
        why: 'Thick skins. Small berries. Deep color, firm tannin, and a natural acidity that keeps the wine fresh. That structure is why it ages. And why it asks for food.',
      },
      {
        q: 'Cabernet Sauvignon’s parents are…',
        options: [
          'Merlot and Cabernet Franc',
          'Cabernet Franc and Sauvignon Blanc',
          'Syrah and Grenache',
        ],
        answer: 1,
        why: 'In 1997, DNA work at UC Davis told the story. A red grape, Cabernet Franc. A white grape, Sauvignon Blanc. Their child became the most famous red on earth. It is a fine story to tell at the table.',
      },
      {
        q: 'A guest wants a plush Cabernet, ready tonight. Where do you steer them?',
        options: [
          'A young, classified Pauillac',
          'A valley-floor Napa Cabernet',
          'A cool-vintage Saint-Estèphe',
        ],
        answer: 1,
        why: 'The Napa valley floor ripens fully, and pours round and generous while young. A young classified Bordeaux is built for a decade from now. Not for tonight.',
      },
      {
        q: 'Which pairing will make a Cabernet taste harsher than it is?',
        options: [
          'Grilled ribeye with a mushroom sauce',
          'Aged cheddar and cured meats',
          'Delicate white fish with chili heat',
        ],
        answer: 2,
        why: 'Tannin needs fat and protein, to soften. Delicate fish disappears beneath Cabernet. And chili heat only amplifies the alcohol, and the bitterness.',
      },
      {
        q: 'A guest balks at Napa prices, but loves Cabernet. Your best move?',
        options: [
          'Apologize, and pour the cheapest bottle on the list',
          'Offer a Coonawarra or Margaret River Cabernet, as the smart-value alternative',
          'Tell them Cabernet is expensive everywhere',
        ],
        answer: 1,
        why: 'Australian Cabernet carries the grape’s character — blackcurrant, mint, structure — at a friendlier price. Offer the alternative before they must ask, and a price objection becomes trust.',
      },
    ],
  },

  'Selling Cabernet Sauvignon': {
    minutes: 7,
    audio: 'audio/cabernet-sauvignon/cabernet-sauvignon-l9.mp3',
    sections: [
      {
        heading: 'The guest already believes',
        paragraphs: [
          'No one needs to be convinced that Cabernet Sauvignon is a serious wine. The guest already believes it. Your work is narrower than that. And more valuable. Match the right Cabernet to this table. This food. This budget. And make the choice feel easy.',
          'Read three things in the first minute. The occasion. The food. And how the guest speaks about price. A celebration, with steak, and no flinch at the numbers? Pour the great bottle. A Tuesday, two entrées, eyes resting on the right-hand column of the list? Then your expertise is finding the bottle that overdelivers.',
          'Lead with one sentence. Not a lecture. “Cabernet is the structured one — dark fruit, firm tannin, built for the steak.” Then narrow by style. “Do you like them plush and ripe, like Napa? Or savory and classic, like Bordeaux?” That single question sorts almost every table. And guests enjoy answering it. It makes them the expert on their own taste. Which, of course, they are.',
        ],
      },
      {
        heading: 'Words that work',
        paragraphs: [
          'For the Napa lover: “This is valley-floor Oakville. Ripe black cherry, smooth tannins, ready tonight. It is the bottle people order when they want Cabernet to feel generous.”',
          'For the Bordeaux curious: “Left Bank. Gravel soils. Blackcurrant, cedar, graphite. The savory style, made for lamb and for ageing. I will decant it, so it opens up by the entrée.”',
          'For the value hunter: “May I show you the smart bottle? Coonawarra. Red earth over limestone. Mint, blackcurrant, real structure — at half the Napa price.”',
          'Notice what those words do. Place. Flavor. Occasion. All in one breath. No scores. No percentages. No vineyard trivia the guest did not ask for. If they lean in, then go deeper. The DNA story. The ranking of 1855. The red earth of terra rossa. Storytelling is a second pour. Never the first.',
        ],
      },
      {
        heading: 'Price, and the second bottle',
        paragraphs: [
          'A price objection is rarely about money alone. It is about confidence. So anchor with a range, not a single number. “Great Cabernet here runs from this Coonawarra to the mountain Napa. Most tables land in the middle, with the Oakville.” If they push back, trade sideways before you trade down. The same quality story. A friendlier region. Never apologize for a price. Never discount your way out of the conversation. Explain the site. The scarcity. The style. Then let them choose, with dignity.',
          'The second bottle is earned during the first. Check in while the glasses are half full. Top up with intention. And name the next move before the bottle is empty. “Shall I open a second of the same? Or would you like to see what the Bordeaux does, with the cheese?”',
          'Use the ritual, too. Presenting the bottle. The taste pour. The decant, at the table. Ceremony is not theater. It is the guest feeling cared for. And cared-for guests reorder. They return. They ask for you by name.',
          'In the end, know your list cold. Three Cabernets you can pitch in one breath each — the plush one, the classic one, the smart-value one — will outsell a list you have merely memorized. Taste them when you can. Note the one detail that makes each itself. Keep the pitch shorter than the guest’s patience. That is this whole series, in practice. Understand the grape. Know the places. Respect the structure. And sell the right bottle, to the table in front of you.',
        ],
      },
    ],
    callout: {
      label: 'Say it like this',
      text: '“Plush and ripe, like Napa? Or savory and classic, like Bordeaux?” One question sorts almost every table.',
    },
    tasteThis:
      'Practice the one-sentence pitch out loud, for three bottles on your list. One Napa. One Bordeaux. One value pick. Place, flavor, occasion — one breath each. If it takes longer, cut words, until it doesn’t.',
    takeaways: [
      'Read the occasion, the food, the price signals. Then narrow by style.',
      'Place. Flavor. Occasion. One breath is enough.',
      'Anchor price with a range. Trade sideways, before trading down.',
    ],
  },
};
