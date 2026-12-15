// Real content for The Structure of Wine — Wine Styles.
// Fourteen lessons: components, aroma, texture, balance, finish, intensity,
// reading structure, quiz, selling capstone.
// Freeman documentary house voice. Audio at
// public/audio/structure-of-wine/structure-of-wine-l<N>.mp3, quiz none.
// Narration scripts follow PAGE order (Worth Knowing after section one) —
// do not add this course to CALLOUT_AT_END_COURSES in CoursePage.jsx.

export const structureContent = {
  "Understanding Structure": {
    "callout": {
      "label": "Worth knowing",
      "text": "Structure is what you feel, not only what you taste. Sweetness, acidity, tannin, alcohol, and body shape the frame; aroma and flavour fill it in. Learn the frame, and every wine becomes easier to describe."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The frame beneath the flavour",
        "paragraphs": [
          "Every wine has a flavour, but flavour alone does not explain why one glass feels refreshing and another feels heavy. Beneath the fruit sits structure: sweetness, acidity, tannin, alcohol, and body. These are the load-bearing parts of the wine. They decide how it moves across your palate, how long it lasts, and what food it can stand beside.",
          "Think of a building. Aroma and flavour are the rooms, the light, the furniture. Structure is the frame that holds them up. A wine can smell beautiful and still collapse if acidity is too low or alcohol runs hot. Equally, a modest wine with a sound frame can give deep pleasure. Structure is where quality begins. A house with beautiful rooms and a weak frame is still a risk; a wine is no different, however charming its first aroma may be."
        ]
      },
      {
        "heading": "Components that push and pull",
        "paragraphs": [
          "These components never act alone. Sweetness softens acidity. Acidity makes sweetness taste fresher. Tannin dries the mouth, while alcohol adds weight and warmth. Body is the overall impression of fullness those parts create together. Change one element, and the whole balance shifts, just as one instrument playing louder changes an entire piece of music. That interplay is also why a single number on a label never tells the whole story of how a wine will feel.",
          "That is why two wines with the same sugar level can taste quite different, and why a high-acid wine can carry sweetness gracefully. When you taste, do not ask only whether you like it. Ask what is doing the work. Is acidity carrying the finish? Is tannin gripping too hard? The answers turn impressions into knowledge."
        ],
        "visual": {
          "type": "structure",
          "title": "One balanced wine, read as structure",
          "items": [
            {
              "label": "Sweetness",
              "value": 1,
              "descriptor": "Dry, barely perceptible"
            },
            {
              "label": "Acidity",
              "value": 3.5,
              "descriptor": "Fresh, mouth-watering"
            },
            {
              "label": "Tannin",
              "value": 2.5,
              "descriptor": "Present, supple"
            },
            {
              "label": "Alcohol",
              "value": 3,
              "descriptor": "Moderate warmth"
            },
            {
              "label": "Body",
              "value": 3,
              "descriptor": "Medium weight"
            },
            {
              "label": "Flavour intensity",
              "value": 3.5,
              "descriptor": "Clear and sustained"
            }
          ],
          "caption": "No single component shouts. Each supports the others — that is balance."
        }
      },
      {
        "heading": "Structure is a selling language",
        "paragraphs": [
          "Guests rarely ask for structure by name. They ask for something crisp, smooth, bold, or light. Each of those words is a structural request in disguise. Crisp usually means acidity. Smooth often means soft tannin. Bold may mean body, alcohol, and concentration together. Your job is to translate their words into the right glass. Once you hear requests that way, the list stops being a catalogue of names and becomes a set of tools, each shaped for a particular job at the table.",
          "Once you can read structure, you stop guessing. You can explain why a wine suits a dish, why one bottle costs more patience than another, and why a guest who loved one wine will probably love the next. Say: “Tell me if you like it crisp or soft, light or full, and I will find your wine.”"
        ]
      }
    ],
    "takeaways": [
      "Structure is the frame: sweetness, acidity, tannin, alcohol, and body.",
      "Components interact — sweetness softens acid, acid freshens sweetness, alcohol adds weight.",
      "Guest words like crisp, smooth, and bold are structural requests to translate."
    ],
    "tasteThis": "Taste two contrasting wines, one light and crisp, one full and soft. Ignore flavour for a moment and name the structure of each: sweetness, acidity, tannin, alcohol, and body.",
    "image": "assets/lessons/structure-of-wine-l1.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l1.mp3"
  },
  "Sweetness": {
    "callout": {
      "label": "Worth knowing",
      "text": "Dry does not mean flavourless, and fruity does not mean sweet. A wine can taste of ripe peach and contain almost no sugar. Fruit is aroma; sweetness is sugar. Keep them separate."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Sugar left behind",
        "paragraphs": [
          "Sweetness in wine comes mainly from residual sugar: grape sugar that yeast did not ferment into alcohol. Fermentation may stop because the winemaker intervenes, because alcohol rises too high for the yeast, or because the grapes were so ripe that sugar remains. A few grams per litre may be barely noticeable. Dozens of grams make a dessert wine. Winemakers may also stop fermentation deliberately, chilling or filtering the wine to preserve sugar that balance requires, rather than letting yeast decide the outcome alone.",
          "As a rough guide, wines under about four grams per litre taste dry. Off-dry wines carry a little more, enough to soften the edges. Medium-sweet and sweet wines climb far higher, sometimes beyond a hundred grams in great dessert styles. Numbers help, but perception decides. What matters is how sweetness meets everything else in the glass."
        ]
      },
      {
        "heading": "Why sugar is hard to judge",
        "paragraphs": [
          "Acidity is sweetness's great disguise. A sweet wine with high acidity can taste fresh, even almost dry, because acid and sugar cancel each other's excess. Temperature matters too: cold suppresses sweetness, so a chilled wine tastes drier than the same wine warm. Alcohol and ripe fruit can also create an impression of sweetness where little sugar exists.",
          "Notice where sweetness appears. It registers quickly, often at the front of the palate, and can linger as a coating richness. Then ask whether acidity cleans it up. In a fine sweet wine, sugar gives generosity and acid gives line. Without that line, sweetness becomes syrup. With it, sweetness becomes light. Salt and spice in food change the equation again: sweetness calms chilli heat, while salty dishes can make a sweet wine taste fresher and more precise."
        ],
        "visual": {
          "type": "structure",
          "title": "The sweetness spectrum",
          "items": [
            {
              "label": "Bone-dry white",
              "value": 0.5,
              "descriptor": "Under ~4 g/L, crisp"
            },
            {
              "label": "Dry, ripe-fruited",
              "value": 1.5,
              "descriptor": "Dry, but generous fruit"
            },
            {
              "label": "Off-dry",
              "value": 2.5,
              "descriptor": "A softening touch of sugar"
            },
            {
              "label": "Medium-sweet",
              "value": 3.5,
              "descriptor": "Clearly sweet, acid-led"
            },
            {
              "label": "Dessert wine",
              "value": 5,
              "descriptor": "Rich, concentrated sugar"
            }
          ],
          "caption": "The same sugar level tastes drier when acidity is high and the wine is cold."
        }
      },
      {
        "heading": "Selling sweetness without fear",
        "paragraphs": [
          "Many guests say they do not like sweet wine when what they dislike is flabby wine. Offer them balance instead of a label. A touch of residual sugar can tame spice, soften acidity, and make a wine feel rounder and more welcoming. The question is never sweet or dry in the abstract. It is sweet in service of what? That is why sweet wines belong with more than dessert. They belong wherever heat, salt, or sharp acidity needs a gentle counterweight.",
          "Listen for clues. A guest who loves ripe fruit flavours may enjoy an off-dry wine even while asking for dry. Guide gently, and let them taste. Say: “This has just a touch of sweetness, but the acidity keeps it fresh — it will soften the spice beautifully.” That sentence has converted many sceptics."
        ]
      }
    ],
    "takeaways": [
      "Sweetness is residual sugar left after fermentation, measured in grams per litre.",
      "Acidity, cold, alcohol, and ripe fruit all change how sweet a wine seems.",
      "Fruity is aroma; sweet is sugar — never confuse the two at the table."
    ],
    "tasteThis": "Taste a dry wine beside an off-dry wine of similar style. Notice how the sugar rounds the acidity, then chill both further and see how the sweetness retreats.",
    "image": "assets/lessons/structure-of-wine-l2.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l2.mp3"
  },
  "Acidity": {
    "callout": {
      "label": "Worth knowing",
      "text": "Acidity is wine's preservative and its pulse. It keeps flavours vivid, helps wine age, and makes your mouth water. A wine without enough acidity tastes tired before its time."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The freshness you can feel",
        "paragraphs": [
          "Acidity is the quality that makes a wine taste fresh, crisp, and alive. You feel it as salivation, a tightening at the sides of the tongue, and a clean finish that invites another sip. Grapes begin with natural acids, and as they ripen, sugar rises while acidity falls. The harvest decision is, in large part, a negotiation between the two. Without acidity, flavours blur and the finish falls flat, however ripe the fruit may be; with it, even a simple wine can feel precise and complete.",
          "Climate shapes that negotiation. Cool regions and early picking preserve acidity. Warm regions and late harvesting trade it away for ripeness. Winemakers can adjust acidity in the cellar where the law allows, but the finest wines usually carry acidity that was protected in the vineyard, not rescued afterward. Freshness is easier to keep than to invent."
        ]
      },
      {
        "heading": "Not all acid is the same",
        "paragraphs": [
          "Two measurements describe acidity, and they tell different stories. Total acidity, often called TA, measures how much acid is present. pH measures how strong that acidity is in effect; lower pH means sharper, more stable wine. A wine can have generous total acidity yet a higher pH, tasting softer than the numbers first suggest. Stability matters as well: lower pH protects wine against spoilage and oxidation, helping it travel, age, and arrive in the glass still tasting like itself.",
          "The acids themselves differ. Tartaric acid is the backbone, firm and stable. Malic acid tastes green and sharp, like an unripe apple, until malolactic conversion turns it into softer lactic acid, the creamy note in many Chardonnays. Citric acid appears in small amounts. Knowing this explains why one wine feels electric and another feels round. Volatile acidity, mainly acetic acid, is different again: a trace can lift aroma, but excess smells of vinegar and marks a fault, not freshness."
        ],
        "visual": {
          "type": "structure",
          "title": "The acidity spectrum",
          "items": [
            {
              "label": "Soft, warm-climate white",
              "value": 1.5,
              "descriptor": "Round, gentle freshness"
            },
            {
              "label": "Ripe Chardonnay style",
              "value": 2.5,
              "descriptor": "Moderate, creamy edge"
            },
            {
              "label": "Sauvignon Blanc style",
              "value": 4,
              "descriptor": "Bright, mouth-watering"
            },
            {
              "label": "Riesling style",
              "value": 4.5,
              "descriptor": "Electric, palate-cleansing"
            },
            {
              "label": "Very tart, young wine",
              "value": 5,
              "descriptor": "Sharp, demanding food"
            }
          ],
          "caption": "Higher acidity means more salivation, a cleaner finish, and better ageing potential."
        }
      },
      {
        "heading": "Acid at the table",
        "paragraphs": [
          "Acidity is the hardest-working component in food pairing. It cuts through fat, refreshes the palate after rich bites, and stands up to salt and acidity in food itself. A squeeze of lemon does the same job on a plate. When a dish is rich, fried, or creamy, a high-acid wine is rarely the wrong answer. Acid also prepares the mouth for the next bite, which is why high-acid wines feel so generous across a whole meal rather than only in a single sip.",
          "Guests who ask for something crisp are asking for acidity, whether they know the word or not. Give it a flavour and a purpose. Say: “This is bright and mouth-watering, so it will cut through the richness and keep your palate fresh.” Acid, explained as refreshment, sells itself."
        ]
      }
    ],
    "takeaways": [
      "Acidity brings freshness, salivation, longevity, and food-pairing power.",
      "Total acidity measures quantity; pH measures strength — lower pH tastes sharper.",
      "Malolactic conversion turns sharp malic acid into softer lactic acid."
    ],
    "tasteThis": "Squeeze a little lemon into water and taste the salivation. Then taste a soft, low-acid wine beside a crisp, high-acid one and feel which refreshes you more.",
    "image": "assets/lessons/structure-of-wine-l3.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l3.mp3"
  },
  "Tannin": {
    "callout": {
      "label": "Worth knowing",
      "text": "Tannin is not a flavour. It is a feeling: the drying grip on your gums after a sip of young red wine. Strong black tea gives you the same sensation."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Where tannin comes from",
        "paragraphs": [
          "Tannins are phenolic compounds found in grape skins, seeds, and stems. They enter wine during maceration, when juice or fermenting wine sits with the skins. Oak barrels can add a little tannin of their own. White wines usually have almost none, because they are pressed away from their skins. Red wines are defined, in part, by how much tannin they carry.",
          "Tannin gives red wine its architecture and its ability to age. Over years in bottle, tannin molecules link together, soften, and eventually fall out as sediment. A young wine that grips fiercely may become supple and elegant with time. That transformation is one of the great arguments for patience in wine. That ageing potential is not automatic, though: tannin needs fruit concentration and acidity beside it, or time will leave only a dry skeleton where a wine once stood."
        ]
      },
      {
        "heading": "Ripe tannin, green tannin",
        "paragraphs": [
          "Quantity is only half the story. Ripe tannin feels fine-grained, even silky, like cocoa powder on the tongue. Unripe tannin feels coarse, bitter, and green, gripping the gums and drying the mouth harshly. Winemakers manage this through harvest timing, gentle extraction, and decisions about stems, seeds, and pressing. More extraction is not always more quality. Oak tannin tends to feel different again, sometimes adding a dry, woody edge that must integrate before the wine feels truly harmonious and ready to pour.",
          "Food changes tannin's behaviour completely. Protein and fat bind with tannin and soften its grip, which is why a firm young red that tastes stern alone becomes generous beside steak or aged cheese. Salt can help too. The wine has not changed. The context has. That is pairing at its most practical."
        ],
        "visual": {
          "type": "structure",
          "title": "The tannin spectrum",
          "items": [
            {
              "label": "Gamay or Pinot Noir style",
              "value": 1.5,
              "descriptor": "Soft, silky grip"
            },
            {
              "label": "Merlot style",
              "value": 2.5,
              "descriptor": "Plush, rounded tannin"
            },
            {
              "label": "Sangiovese style",
              "value": 3.5,
              "descriptor": "Firm, food-demanding"
            },
            {
              "label": "Young Cabernet style",
              "value": 4,
              "descriptor": "Structured, gripping"
            },
            {
              "label": "Nebbiolo style",
              "value": 5,
              "descriptor": "Powerful, age-worthy"
            }
          ],
          "caption": "Ripe tannin feels fine-grained; unripe tannin feels coarse and bitter at any level."
        }
      },
      {
        "heading": "Translating the grip",
        "paragraphs": [
          "Guests describe tannin without naming it. Smooth usually means low or ripe tannin. Harsh, dry, or bitter often means tannin they were not expecting. Bold may mean they want more of it. Listen carefully, because the same guest who rejects a grippy young Cabernet may love a silky Pinot Noir or a mature red whose tannins have melted.",
          "Never argue with a palate. Redirect it. Say: “If you like your reds smooth, this one has soft, ripe tannins — all the depth, none of the grip.” Or, for the guest who wants structure: “This has firm tannin that will love the steak.” Either way, tannin becomes a promise, not a warning. Decanting a young, firm red can also help, softening the impression of tannin and letting fruit emerge before the wine meets the food."
        ]
      }
    ],
    "takeaways": [
      "Tannin comes from skins, seeds, stems, and oak — it is felt, not tasted.",
      "Ripe tannin is fine-grained; unripe tannin is coarse, bitter, and green.",
      "Protein and fat soften tannin, which is why firm reds love steak and cheese."
    ],
    "tasteThis": "Brew strong black tea and taste the drying grip. Then taste a soft red beside a firm young red, first alone, then with cheese, and feel the tannin relax.",
    "image": "assets/lessons/structure-of-wine-l4.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l4.mp3"
  },
  "Alcohol": {
    "callout": {
      "label": "Worth knowing",
      "text": "Alcohol is listed on every label, and it quietly shapes body, warmth, and balance. A wine at fifteen percent is a different creature from the same grape at twelve."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Sugar, transformed",
        "paragraphs": [
          "Alcohol in wine is ethanol, created when yeast ferments grape sugar. More sugar in ripe grapes means more potential alcohol, which is why warm climates and late harvests tend to produce stronger wines. Most table wines sit between about eleven and fifteen percent. Fortified wines, strengthened with spirit, climb far higher, often near twenty percent.",
          "That number on the label is a clue, not a verdict. High alcohol does not guarantee quality, and low alcohol does not mean thin. Some of the world's most delicate, age-worthy wines are modest in alcohol. What matters is whether the alcohol is in balance with acidity, tannin, fruit, and sweetness. Integration is everything. Chaptalisation, adding sugar before fermentation where permitted, and techniques that reduce alcohol after fermentation also exist, but both are regulated and neither replaces ripe, balanced fruit."
        ]
      },
      {
        "heading": "Warmth, weight, and sweetness",
        "paragraphs": [
          "Alcohol contributes body and a sensation of warmth, sometimes heat at the back of the throat when it stands out. It can also enhance the impression of sweetness and carry aroma. Too much, and the wine feels hot, heavy, and tiring. Too little, and it may feel thin unless acidity and flavour concentration compensate. Alcohol also lifts volatility, helping aromas escape the glass, though excess can blur delicate perfume into a warm, spirity haze that hides detail.",
          "Serving temperature changes the story. Warm wine shows its alcohol more; a properly chilled glass keeps warmth in check. This is why a big red served too warm tastes soupy and spirity, while the same wine a few degrees cooler feels composed. Temperature is the cheapest tool you own for managing alcohol."
        ],
        "visual": {
          "type": "structure",
          "title": "The alcohol spectrum",
          "items": [
            {
              "label": "Moscato d'Asti style",
              "value": 1,
              "descriptor": "Around 5–6%, feather-light"
            },
            {
              "label": "Light Riesling style",
              "value": 2,
              "descriptor": "Around 8–10%, delicate"
            },
            {
              "label": "Classic table wine",
              "value": 3,
              "descriptor": "Around 12–13%, balanced"
            },
            {
              "label": "Ripe, warm-climate red",
              "value": 4,
              "descriptor": "Around 14–15%, warm and full"
            },
            {
              "label": "Fortified wine",
              "value": 5,
              "descriptor": "Around 17–20%, spirit-strengthened"
            }
          ],
          "caption": "Alcohol brings body and warmth; balance decides whether it comforts or burns."
        }
      },
      {
        "heading": "Reading the label for the guest",
        "paragraphs": [
          "Alcohol level helps you match wine to occasion. A long lunch, a delicate dish, or a guest who wants a second glass all argue for moderation. A rich, slow evening with hearty food can carry more weight. Ask about the occasion, and the alcohol level becomes part of your recommendation rather than an afterthought. Pay attention, too, to the guest's pace: a stronger wine poured generously can change an evening faster than anyone at the table intended.",
          "Speak about it in terms of feeling, not percentages. Say: “This is lighter and fresher, so it will not weigh you down over lunch.” Or: “This is a bigger, warmer style, made for the short rib.” Guests understand weight and warmth instantly.  Percentages, they merely endure. Weight and warmth, they remember."
        ]
      }
    ],
    "takeaways": [
      "Alcohol comes from fermented grape sugar; most table wines are 11–15%.",
      "Alcohol adds body, warmth, and apparent sweetness — too much tastes hot.",
      "Cooler serving temperatures keep alcohol composed; warm wine shows its heat."
    ],
    "tasteThis": "Taste a low-alcohol wine beside a high-alcohol one. Note the warmth at the back of the throat, the weight on the palate, and how each feels after several sips.",
    "image": "assets/lessons/structure-of-wine-l5.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l5.mp3"
  },
  "Body": {
    "callout": {
      "label": "Worth knowing",
      "text": "Body is the weight of wine in your mouth, like the difference between skimmed milk and cream. It is an impression built from several components, not a single ingredient."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Weight you can feel",
        "paragraphs": [
          "Body describes how full, heavy, or light a wine feels on the palate. A light-bodied wine feels delicate and fleeting, like water with flavour. A full-bodied wine coats the mouth and lingers with weight. Body is not quality. A light wine can be profound, and a heavy wine can be clumsy. It is simply a measure of presence.",
          "Several forces build that presence. Alcohol is the largest contributor, which is why stronger wines usually feel fuller. Residual sugar adds weight. Tannin, extract, and flavour concentration add substance. Glycerol, a by-product of fermentation, contributes smoothness. When guests ask for a big wine, they are usually asking for body, even if they use other words. Dry extract — the dissolved solids left if wine were evaporated — is part of that substance, a quiet measure of how much material the vineyard actually delivered."
        ]
      },
      {
        "heading": "What lightens, what fills",
        "paragraphs": [
          "Acidity lightens the impression of body, making a wine feel leaner and more refreshing. Oak ageing, lees contact, and malolactic conversion tend to fill a wine out, adding creaminess and breadth. A lean, unoaked white and a rich, barrel-aged white may come from the same grape, yet feel like different species in the glass. Carbon dioxide lightens body in sparkling wine, adding lift and prickle, while a still wine of the same alcohol can feel noticeably broader and calmer.",
          "Body also guides food pairing by weight. Delicate dishes want light wines that will not overwhelm them. Rich, heavy dishes want wines with enough body to stand beside them. Match the weight first, then fine-tune with acidity, tannin, and sweetness. It is the simplest pairing rule, and it rarely fails."
        ],
        "visual": {
          "type": "structure",
          "title": "The body spectrum",
          "items": [
            {
              "label": "Light, crisp white",
              "value": 1,
              "descriptor": "Delicate, refreshing"
            },
            {
              "label": "Unoaked medium white",
              "value": 2,
              "descriptor": "Gentle presence"
            },
            {
              "label": "Medium-bodied red",
              "value": 3,
              "descriptor": "Balanced weight"
            },
            {
              "label": "Oaked, ripe white",
              "value": 3.5,
              "descriptor": "Creamy breadth"
            },
            {
              "label": "Full, powerful red",
              "value": 5,
              "descriptor": "Coating, substantial"
            }
          ],
          "caption": "Body is weight, not quality. Light wines can be profound; heavy wines can be clumsy."
        }
      },
      {
        "heading": "Asking the right question",
        "paragraphs": [
          "Body is the easiest structural idea to sell, because guests already speak its language. Light or full? Crisp or rich? Something easy, or something with presence? Their answers place them on the spectrum before you name a single bottle. From there, your recommendation feels personal rather than rehearsed. Body also sets expectations for price and occasion: a fuller wine often signals ripeness, oak, and time, and guests sense that investment before they hear it explained.",
          "Keep the language physical and inviting. Say: “Would you like something light and refreshing, or fuller and richer with the main course?” Then honour the answer. A guest who feels heard about weight will trust you about everything else. Body, asked about well, opens the whole conversation."
        ]
      }
    ],
    "takeaways": [
      "Body is perceived weight, built mainly by alcohol, sugar, tannin, and extract.",
      "Acidity lightens body; oak, lees, and malolactic conversion fill it out.",
      "Match wine body to dish weight first, then fine-tune the pairing."
    ],
    "tasteThis": "Taste skimmed milk, whole milk, and cream in turn. Then taste a light white beside a full white and map each wine onto that same scale of weight.",
    "image": "assets/lessons/structure-of-wine-l6.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l6.mp3"
  },
  "Aroma & Flavor": {
    "callout": {
      "label": "Worth knowing",
      "text": "Most of what we call taste is actually smell. Your tongue detects sweet, sour, salty, bitter, and savoury; your nose supplies the peach, the pepper, and the forest floor."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Smell is flavour",
        "paragraphs": [
          "Hold your nose and taste a wine, and most of its character vanishes. What remains is structure: sweetness, acidity, tannin, warmth. Release your nose, and flavour floods back, carried retronasally as aromas rise from the mouth. This is why swirling and smelling matter, and why a blocked nose ruins a great bottle. Flavour is aroma, delivered from inside. Temperature governs release, too: too cold and aromas stay locked away; too warm and alcohol vapour dominates, masking the very detail you hoped to smell.",
          "Aromas fall into three families. Primary aromas come from the grape itself: fruit, flowers, herbs, and spice. Secondary aromas come from winemaking: yeast, lees, oak, and malolactic conversion bring bread, vanilla, butter, and toast. Tertiary aromas come from ageing, in barrel and bottle, as fruit evolves toward dried, savoury, and earthy notes."
        ]
      },
      {
        "heading": "Young fruit, old soul",
        "paragraphs": [
          "A young wine speaks in primary aromas: fresh berries, citrus, blossom. With time, those notes deepen and change. Red fruit becomes dried fruit and leather. White fruit becomes honey, nuts, and petrol in some great Rieslings. Neither stage is better. They are different pleasures, and guests often have a strong, unspoken preference for one or the other. Faults announce themselves here as well — musty cork taint, oxidised bruised apple, or vinegar sharpness — and a trained nose protects the guest before the first sip.",
          "Intensity matters as much as identity. Some wines whisper a single clear note; others present a chorus. When you describe aroma, choose two or three vivid images rather than a shopping list. A guest can hold lemon, white flowers, and wet stone. Twelve descriptors become noise. Precision is kindness."
        ],
        "visual": {
          "type": "compare",
          "title": "Three families of aroma",
          "columns": [
            "Source",
            "What you might smell"
          ],
          "rows": [
            {
              "label": "Primary",
              "a": "The grape itself",
              "b": "Fruit, flowers, herbs, spice"
            },
            {
              "label": "Secondary",
              "a": "Winemaking choices",
              "b": "Bread, vanilla, butter, toast"
            },
            {
              "label": "Tertiary",
              "a": "Ageing in barrel and bottle",
              "b": "Dried fruit, leather, honey, earth"
            },
            {
              "label": "At the table",
              "a": "Your translation",
              "b": "Two vivid notes, tied to the dish"
            }
          ],
          "caption": "Young wines speak in fruit; aged wines answer with savoury complexity."
        }
      },
      {
        "heading": "Painting the glass",
        "paragraphs": [
          "Aroma is where selling becomes storytelling. Structure convinces the mind, but aroma seduces the imagination. Connect the wine's scent to the dish, the season, or the guest's memory. Fresh herbs with the salad. Dark cherry and cocoa with the lamb. You are not reciting chemistry. You are helping someone taste before the glass arrives. Tie aroma to the season when you can: blossom in spring, dark fruit and spice in winter, and the recommendation feels timely rather than generic.",
          "Keep it honest and specific. Say: “This smells of black cherry and a little cedar, and it opens up beautifully with the steak.” Two notes, one promise, one dish. That is enough. The wine will do the rest, and the guest will remember that you described it truly."
        ]
      }
    ],
    "takeaways": [
      "Flavour is mostly aroma, sensed retronasally as wine warms in the mouth.",
      "Primary aromas come from grapes, secondary from winemaking, tertiary from ageing.",
      "Two or three vivid descriptors sell better than a long list."
    ],
    "tasteThis": "Taste a wine with your nose pinched, then release it. Notice how flavour appears. Then smell a young wine beside an aged one and compare fruit with savoury depth.",
    "image": "assets/lessons/structure-of-wine-l7.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l7.mp3"
  },
  "Texture & Mouthfeel": {
    "callout": {
      "label": "Worth knowing",
      "text": "Texture is how wine feels, not how it tastes: silky, creamy, grippy, prickly, oily. Guests remember texture long after they forget descriptors."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The feel of the wine",
        "paragraphs": [
          "Beyond flavour and structure lies texture, the tactile character of wine in the mouth. Tannin can feel silky or coarse. Acidity can feel sharp or rounded. Bubbles can feel fine and creamy or aggressive and coarse. Texture is where wine becomes physical, and it is often the difference between a wine guests admire and a wine they love. Viscosity matters as well: sugar and alcohol make wine move more slowly across the palate, leaving legs on the glass and a coating sensation behind.",
          "Several elements shape that feel. Lees contact, resting wine on spent yeast, adds creaminess and breadth. Glycerol contributes smoothness and a sense of roundness. Oak can polish tannin. Carbon dioxide, in sparkling wine, adds prickle and lift. Even serving temperature changes texture, firming or softening the whole impression. Skin contact in white and orange wines adds a gentle tannic texture, a reminder that mouthfeel can be built deliberately, not merely inherited from the grape."
        ]
      },
      {
        "heading": "Smooth is a texture word",
        "paragraphs": [
          "When guests ask for a smooth wine, they are almost always describing texture: soft tannin, rounded acidity, no harsh edges. When they call a wine harsh, something is gripping, burning, or biting. Learn to hear texture in their language, and you will understand requests that flavour words alone cannot explain. Astringency, bitterness, and prickle are distinct sensations, and separating them helps you fix the right problem instead of blaming the wine as a whole.",
          "Texture also decides many pairings. Creamy wines flatter creamy dishes, while crisp, prickly wines refresh after fried food. A grippy red needs protein and fat to soften it. Think of texture as the handshake between wine and food. When the handshake is right, everything else feels easier."
        ]
      },
      {
        "heading": "Selling the sensation",
        "paragraphs": [
          "Texture is easy to sell because it is easy to imagine. Silky, creamy, crisp, and velvety are words guests can feel before they taste. Use them precisely. Do not promise silk and deliver sandpaper. But when a wine truly is supple, say so, because texture is often the quality guests value most and name least. Offer texture as a choice, just as you offer body: crisp and cleansing, or creamy and enveloping, and let the guest steer the sensation.",
          "Try it in a single line. Say: “This one is silky and rounded, with soft tannins that just glide.” Or, for something sparkling: “Fine bubbles, creamy texture, and a clean, refreshing finish.” You have sold a sensation, and sensations are what guests come back for."
        ]
      }
    ],
    "takeaways": [
      "Texture is tactile: silky, creamy, grippy, prickly — felt, not tasted.",
      "Lees, glycerol, oak, and carbon dioxide all shape mouthfeel.",
      "Smooth is a texture request; honour it with soft tannin and rounded acid."
    ],
    "tasteThis": "Taste a lean, crisp white beside a lees-aged, creamy one. Ignore flavour and describe only feel: sharp or round, thin or coating, smooth or grippy.",
    "image": "assets/lessons/structure-of-wine-l8.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l8.mp3"
  },
  "Balance & Harmony": {
    "callout": {
      "label": "Worth knowing",
      "text": "Balance is not the absence of extremes. A great sweet wine and a great tannic wine are both extreme. Balance means every component is answered by another."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Nothing shouting, nothing missing",
        "paragraphs": [
          "Balance is the state where sweetness, acidity, tannin, alcohol, body, and flavour sit in proportion, so no single element dominates unpleasantly. A balanced wine may be light or powerful, dry or sweet, young or old. What defines it is harmony: each part supports the others, and the whole feels complete from first sip to finish. Harmony also has a time dimension: a wine should feel coherent from attack through mid-palate to finish, not impressive for a second and empty thereafter.",
          "Imbalance announces itself quickly. Acid without fruit tastes sour. Sugar without acid tastes flabby. Tannin without ripeness tastes bitter and hard. Alcohol without substance tastes hot. When a wine disappoints, it is usually one component shouting over the rest. Naming the culprit is the first step toward choosing better next time."
        ]
      },
      {
        "heading": "Balance at every level",
        "paragraphs": [
          "Balance is not a single recipe. A delicate wine balances small amounts of everything. A powerful wine balances large amounts: more alcohol answered by more concentration, more tannin answered by riper fruit. Judging balance means asking whether the components fit each other, not whether they match some universal formula. Scale is not the enemy of harmony. Ageing can create balance that youth lacked, as tannin softens and fruit, oak, and acidity knit together into a single, calmer impression.",
          "Food can restore balance that a wine lacks alone. Fat softens tannin. Salt tames bitterness. Acidity in a dish demands acidity in the glass. A wine that seems stern by itself may become harmonious at the table. Never judge a food wine without food, if you can help it. Context completes the picture. Serving temperature can rescue or ruin that harmony in minutes, which is why a balanced wine poured too warm can still disappoint a table."
        ],
        "visual": {
          "type": "compare",
          "title": "Balanced, or out of balance?",
          "columns": [
            "In balance",
            "Out of balance"
          ],
          "rows": [
            {
              "label": "Acidity",
              "a": "Fresh, mouth-watering",
              "b": "Sour, or flabby if missing"
            },
            {
              "label": "Sweetness",
              "a": "Answered by acidity",
              "b": "Syrupy, cloying"
            },
            {
              "label": "Tannin",
              "a": "Fine-grained, supple",
              "b": "Coarse, bitter, green"
            },
            {
              "label": "Alcohol",
              "a": "Warmth within the fruit",
              "b": "Hot, spirity, tiring"
            },
            {
              "label": "Overall",
              "a": "Nothing jars; sip invites sip",
              "b": "One element shouts"
            }
          ],
          "caption": "Balance is proportion, not moderation. Great wines can be extreme and harmonious."
        }
      },
      {
        "heading": "The promise of harmony",
        "paragraphs": [
          "Guests may not use the word balance, but they recognise it instantly. It is the wine where nothing jars, where the second sip is as inviting as the first, where the bottle empties without fatigue. Selling balance is selling ease: the confidence that this wine will please everyone at the table, all evening long. Balance is also the safest recommendation for a mixed table, where palates differ and nobody wants a wine that demands an argument.",
          "Put it simply. Say: “This is beautifully balanced — fresh but not sharp, rich but not heavy — so it will carry the whole meal.” You have promised harmony in words a guest can test. When the wine keeps that promise, your credibility grows with every glass."
        ]
      }
    ],
    "takeaways": [
      "Balance means components in proportion, at any level of power or sweetness.",
      "Imbalance is one element shouting: sour, flabby, bitter, or hot.",
      "Food can restore balance — fat softens tannin, salt tames bitterness."
    ],
    "tasteThis": "Taste a wine you find unbalanced and name the shouting component. Then taste it with food that answers that component, and notice how harmony returns.",
    "image": "assets/lessons/structure-of-wine-l9.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l9.mp3"
  },
  "Finish & Length": {
    "callout": {
      "label": "Worth knowing",
      "text": "The finish is the wine's last word. After you swallow, flavour should linger and evolve, not vanish. Length is measured in time, and in memory."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "What remains after the swallow",
        "paragraphs": [
          "The finish is everything that happens after the wine leaves your mouth: the flavours that persist, the texture that remains, and how long they last. A short finish disappears in a few seconds. A long finish unfolds, sometimes for a minute or more, changing as it goes. Length is one of the clearest signals of quality in wine. A finish can also change character as it fades, moving from fruit to spice to savoury notes, and that evolution is part of its pleasure.",
          "Notice also the character of the finish, not only its duration. A finish can be clean and refreshing, warm and generous, or bitter and drying. Acidity leaves the mouth watering and ready. Tannin leaves a grip. Sweetness leaves richness. A great finish feels like an echo of the wine at its best, fading gracefully rather than stopping abruptly."
        ]
      },
      {
        "heading": "Why length matters",
        "paragraphs": [
          "Length comes from concentration, balance, and structure working together. Flavour compounds persist because there is enough of them, carried by acidity and alcohol, framed by tannin or sugar. Dilute wines cannot fake a long finish. That is why length is so trusted: it is difficult to manufacture and easy to recognise, even for a beginner. Oak, lees, and bottle age can lengthen a finish by adding layers, but only when the underlying fruit has enough concentration to support them.",
          "Length also changes value at the table. A wine with a long finish keeps giving between bites, seasoning the meal long after each sip. Guests may not count seconds, but they notice when a wine stays with them. That lingering presence is often what they describe, later, as the best wine of the evening. A bitter or hot finish, by contrast, warns of unripe tannin or excess alcohol, however impressive the wine seemed at first sip."
        ]
      },
      {
        "heading": "Selling the last impression",
        "paragraphs": [
          "Talk about the finish as the wine's signature. Guests understand lingering flavour from food, from coffee, from chocolate. Invite them to notice it. A small instruction — wait, after you swallow — turns a sip into an experience, and experiences are what people pay for and remember. Invite comparison when two wines are open: the longer finish usually wins the table's affection, even when guests cannot say why.",
          "Say: “Take a sip, swallow, and wait — the flavour just keeps unfolding.” Then be quiet and let it happen. Few selling tools are stronger than a guest discovering length for themselves. You have not described quality. You have let them feel it."
        ]
      }
    ],
    "takeaways": [
      "The finish is flavour and texture persisting after the swallow.",
      "Length signals concentration and balance; dilute wines cannot fake it.",
      "Character matters too: clean, warm, bitter, or drying."
    ],
    "tasteThis": "Taste a simple wine beside a concentrated one. Swallow, count the seconds of flavour, and notice which finish evolves and which simply stops.",
    "image": "assets/lessons/structure-of-wine-l10.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l10.mp3"
  },
  "Intensity & Concentration": {
    "callout": {
      "label": "Worth knowing",
      "text": "Intensity is how strongly flavour presents itself. Concentration is how much flavour is packed in. They are related, but they are not the same thing."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Loudness and density",
        "paragraphs": [
          "Flavour intensity describes how pronounced a wine's aromas and flavours are, from delicate and faint to powerful and vivid. Concentration describes density: how much flavour substance the wine contains, the sense that each sip is packed rather than diluted. A wine can be intensely aromatic yet light, or quiet on the nose yet deeply concentrated on the palate. Old vines often help because they yield less and ripen more evenly, though age alone guarantees nothing without good farming and a suitable site.",
          "Concentration begins in the vineyard. Lower yields, older vines, and careful site selection tend to produce grapes with more flavour per berry. In the cellar, gentle handling preserves that density. Dilution, by contrast, comes from overcropping and excess water. You cannot concentrate in the winery what the vineyard never provided."
        ]
      },
      {
        "heading": "Power is not quality",
        "paragraphs": [
          "It is tempting to equate intensity with quality, but restraint can be its own virtue. A delicate wine with precise, clear flavours may be far finer than a loud wine with muddled ones. Ask not only how strong the flavour is, but how clear, how defined, and how long it lasts. Clarity is the companion of true concentration. Concentration also supports ageing: a dense wine has material to evolve over years, while a dilute wine simply fades and thins with time.",
          "Intensity must also match structure. Powerful flavour needs acidity, tannin, or sweetness to carry it; otherwise it overwhelms. A concentrated wine with weak structure tastes heavy and tiring. A light wine with vivid intensity can feel electric. The art lies in proportion, as it does everywhere in wine. Winemaking can protect concentration through sorting and gentle pressing, removing weak fruit before it dilutes the whole, a costly but decisive discipline."
        ]
      },
      {
        "heading": "Matching intensity to the moment",
        "paragraphs": [
          "Guests differ in the intensity they enjoy. Some want a wine that announces itself; others want something subtle that supports conversation and food. Neither is wrong. Your task is to read the table: the dishes, the occasion, the energy. Then choose a wine whose intensity fits, rather than the loudest bottle you know. Match intensity to dish intensity as well: a delicate crudo wants delicacy, a slow-cooked stew can welcome concentration without being overwhelmed.",
          "Offer the choice plainly. Say: “Would you like something delicate and precise, or bold and concentrated?” Their answer tells you more than any grape name could. Intensity, asked about well, prevents the most common disappointment in wine:  a good bottle in the wrong moment. Timing, in wine, is a flavour of its own."
        ]
      }
    ],
    "takeaways": [
      "Intensity is flavour loudness; concentration is flavour density.",
      "Concentration starts in the vineyard with yields, vines, and site.",
      "Clarity and length matter more than sheer power."
    ],
    "tasteThis": "Taste a delicate, precise wine beside a bold, concentrated one. Judge each on clarity and length, not volume, and decide which suits which dish.",
    "image": "assets/lessons/structure-of-wine-l11.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l11.mp3"
  },
  "Reading Structure in the Glass": {
    "callout": {
      "label": "Worth knowing",
      "text": "Taste in order and you will miss less: look, smell, taste, then conclude. A simple routine turns random impressions into a reliable reading of any wine."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Sight and nose first",
        "paragraphs": [
          "Begin with your eyes. Colour and depth hint at grape, age, and extraction: pale suggests delicacy or cool climates, deep colour suggests ripeness or thick skins. Clarity and viscosity offer clues too. Then smell, first without swirling, then with. Note intensity, the aroma families present, and whether the wine smells youthful, developing, or fully mature. Legs or tears on the glass hint at alcohol and sugar, though they say little about quality, and should never be oversold as a sign of greatness.",
          "The nose sets expectations the palate must confirm. Fresh primary fruit promises youth. Savoury tertiary notes promise age and complexity. If the palate then delivers something entirely different, ask why. Wine should tell one coherent story from sight to finish. Incoherence is information, and often a warning."
        ]
      },
      {
        "heading": "Palate, then conclusion",
        "paragraphs": [
          "On the palate, work through structure in a steady order. Sweetness first, then acidity, tannin, alcohol, and body. Then flavour intensity, texture, and finish. This order matters because first impressions, especially sweetness and alcohol warmth, can distort everything after them. A routine protects you from your own enthusiasm. Spit when tasting professionally, and revisit the wine after a minute: structure reveals itself more honestly when first impressions have settled.",
          "Finally, conclude. Is the wine balanced? How long is the finish? What is its quality, its readiness to drink, and its best use at the table? A conclusion is not a score. It is a judgement you can act on: pour it now, decant it, pair it with this dish, or save it for another year. Compare against a benchmark you know well, because judgement sharpens fastest when every new wine is measured against a remembered standard."
        ],
        "visual": [
          {
            "type": "structure",
            "title": "An example reading, in structure",
            "items": [
              {
                "label": "Sweetness",
                "value": 1,
                "descriptor": "Dry"
              },
              {
                "label": "Acidity",
                "value": 4,
                "descriptor": "High, mouth-watering"
              },
              {
                "label": "Tannin",
                "value": 2,
                "descriptor": "Low, silky"
              },
              {
                "label": "Alcohol",
                "value": 2.5,
                "descriptor": "Moderate"
              },
              {
                "label": "Body",
                "value": 2.5,
                "descriptor": "Medium-light"
              },
              {
                "label": "Flavour intensity",
                "value": 3.5,
                "descriptor": "Pronounced, clear"
              }
            ],
            "caption": "A dry, bright, medium-light wine: built for freshness and food."
          },
          {
            "type": "compare",
            "title": "Observation, then inference",
            "columns": [
              "What you observe",
              "What it suggests"
            ],
            "rows": [
              {
                "label": "Sight",
                "a": "Pale colour",
                "b": "Delicate grape or cool climate"
              },
              {
                "label": "Nose",
                "a": "Fresh primary fruit",
                "b": "Youth; drink soon"
              },
              {
                "label": "Nose",
                "a": "Savoury tertiary notes",
                "b": "Age and complexity"
              },
              {
                "label": "Palate",
                "a": "High acidity, long finish",
                "b": "Quality and ageing potential"
              },
              {
                "label": "Palate",
                "a": "Firm, ripe tannin",
                "b": "Structure; pair with protein"
              }
            ],
            "caption": "Every observation should lead somewhere. Reading is inference, practised."
          }
        ]
      },
      {
        "heading": "From reading to recommending",
        "paragraphs": [
          "This routine is what separates guessing from professional judgement. In under a minute, you can read a wine well enough to place it: who it suits, what it suits, and how to describe it honestly. Practise until the order becomes automatic, and unfamiliar bottles stop being intimidating. They become readable. Keep notes, however brief: a line per wine, written honestly, becomes a palate library you can draw on for years of service.",
          "Share the reading, not the routine. Say: “It is dry and bright, medium-bodied with soft tannins and a long, clean finish — perfect with what you have ordered.” Structure, flavour, finish, and fit, in one sentence.  That is the whole course, working at the table. Nothing more is needed, and nothing less will do."
        ]
      }
    ],
    "takeaways": [
      "Taste in order: sight, nose, palate, conclusion.",
      "On the palate, read sweetness, acidity, tannin, alcohol, then body.",
      "Conclude with balance, length, readiness, and best use at the table."
    ],
    "tasteThis": "Choose an unfamiliar wine and read it in order, writing one line for sight, nose, each structural component, finish, and your conclusion. Then check your judgement against the label.",
    "image": "assets/lessons/structure-of-wine-l12.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l12.mp3"
  },
  "Series check": {
    "minutes": 4,
    "quiz": [
      {
        "q": "A guest says a wine is fruity but wants something dry. What is the key distinction?",
        "options": [
          "Fruity wines are always sweet",
          "Fruit is aroma; sweetness is residual sugar, so a fruity wine can be dry",
          "Dry wines have no flavour"
        ],
        "answer": 1,
        "why": "Fruit character comes from aroma, while sweetness comes from residual sugar. A wine can smell of ripe peach and still taste dry."
      },
      {
        "q": "Which statement about acidity is correct?",
        "options": [
          "pH and total acidity measure the same thing",
          "Lower pH means weaker acidity",
          "Total acidity measures quantity; pH measures strength, and lower pH tastes sharper"
        ],
        "answer": 2,
        "why": "TA measures how much acid is present; pH measures its effective strength. Lower pH means sharper, more stable wine."
      },
      {
        "q": "A firm young red tastes harsh alone. What will most soften its tannin?",
        "options": [
          "Serving it warm",
          "Protein and fat, such as steak or aged cheese",
          "Adding ice"
        ],
        "answer": 1,
        "why": "Protein and fat bind with tannin and soften its grip, which is why structured reds pair so well with steak and cheese."
      },
      {
        "q": "What mainly builds a wine's body?",
        "options": [
          "Alcohol, sugar, tannin, and extract together",
          "Colour alone",
          "The shape of the bottle"
        ],
        "answer": 0,
        "why": "Body is perceived weight built from several components, with alcohol the largest contributor; acidity lightens the impression."
      },
      {
        "q": "A guest wants a smooth, light red with a long finish. What is the best approach?",
        "options": [
          "Pour the most tannic young red available",
          "Choose soft, ripe tannins, moderate alcohol and body, and explain the lingering finish",
          "Insist they drink white instead"
        ],
        "answer": 1,
        "why": "Smooth means soft texture, light means modest body, and length signals concentration. Translate their words into structure, then explain the fit."
      }
    ],
    "image": "assets/lessons/structure-of-wine-l13.jpg"
  },
  "Selling Structure": {
    "callout": {
      "label": "Worth knowing",
      "text": "Guests buy feelings and remember sensations. Structure gives you the words for both: crisp, silky, bold, fresh, lingering. Use them precisely and honestly."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Translate, do not lecture",
        "paragraphs": [
          "Everything in this course exists for one moment: a guest, a menu, and a decision. They will speak in feelings — something crisp, something smooth, nothing too heavy. You now know those feelings are structure. Acidity is crisp. Soft tannin is smooth. Body and alcohol are weight. Your skill is translation, delivered without a lecture. Price enters the conversation more gracefully this way, because the guest understands what the extra money buys: concentration, length, balance, or time.",
          "Ask two questions and you will rarely miss. Light or full? Crisp or soft? Add the dish they have ordered, and the field narrows to a few honest candidates. Then describe the wine you choose in structure and flavour together: how it feels, what it tastes of, and why it fits their food."
        ]
      },
      {
        "heading": "Structure builds trust",
        "paragraphs": [
          "Recommendations based on structure are testable, and that is why they build trust. When you promise bright acidity and the wine refreshes, when you promise silk and the tannins glide, the guest learns that your words predict their experience. Next time, they will ask you sooner and follow you further. Trust is the real currency of the floor. When a guest disagrees, believe them and adjust: their palate is the only one that must be pleased, and flexibility is its own form of expertise.",
          "Structure also protects guests from expensive mistakes. A powerful, tannic wine with a delicate dish, a sweet wine where dryness was wanted, a heavy wine at a light lunch — each is a structural mismatch, and each is preventable. Reading structure is hospitality in its most practical form: the right wine, for this person, tonight. By-the-glass pours are your laboratory: taste them, read their structure, and practise one honest sentence for each before service begins."
        ]
      },
      {
        "heading": "The sentence that sells",
        "paragraphs": [
          "Build your recommendation as one sentence with three parts: structure, flavour, and fit. Crisp and medium-bodied, citrus and white flowers, made for the crudo. Silky and full, dark cherry and cedar, built for the steak. The pattern works for every wine on every list, because it mirrors how guests actually experience the glass. End with the dish, always: structure explains the wine, flavour paints it, but fit with the food is what makes the recommendation feel inevitable.",
          "Say it with confidence and then stop talking. “This is bright and silky, with red cherry fruit and a long, clean finish — it will lift the whole dish.” Silence after a good recommendation is not emptiness. It is room for the guest to say yes. Structure, well spoken, sells itself."
        ]
      }
    ],
    "takeaways": [
      "Translate guest feelings into structure: crisp, smooth, light, bold.",
      "Ask light or full, crisp or soft, then match the dish.",
      "Recommend in one sentence: structure, flavour, and fit."
    ],
    "tasteThis": "Pick three wines from a list and write one selling sentence for each: structure, flavour, fit. Say them aloud until they sound like conversation, not recitation.",
    "image": "assets/lessons/structure-of-wine-l14.jpg",
    "audio": "audio/structure-of-wine/structure-of-wine-l14.mp3"
  }
};
