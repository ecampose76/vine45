// Real content for Pairing Principles — Wine & Food Pairing.
// Seventeen lessons: why pairing works, reading a dish, weight, the seven
// interactions, congruent vs contrasting, traps, cheese, dessert, quiz,
// selling capstone. Freeman documentary house voice, narrator B. Audio at
// public/audio/pairing-principles/pairing-principles-l<N>.mp3, quiz none.
// Narration scripts follow PAGE order (Worth Knowing after section one) —
// do not add this course to CALLOUT_AT_END_COURSES in CoursePage.jsx.

export const pairingContent = {
  "Why Pairing Works": {
    "callout": {
      "label": "Worth knowing",
      "text": "Pairing is not magic, and it is not flavour matching alone. It is structure meeting food, and each side changing how the other is perceived. Learn the interactions, and the matches explain themselves."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Structure meets the plate",
        "paragraphs": [
          "In the structure course, you learned to read a wine by sweetness, acidity, tannin, alcohol, and body. Pairing begins where that reading meets a dish. Food does not simply sit beside wine. It changes the wine in your mouth, softening some components, sharpening others, and sometimes stripping the fruit away entirely. It is the difference between hoping a bottle suits the food and knowing why it will.",
          "That is why a wine can taste generous alone and thin beside dessert, or stern alone and supple beside steak. The wine has not changed in the bottle. The conditions of tasting have changed. Pairing is the study of those conditions, and it is far more reliable than matching colours or chasing identical flavours. Once you see that, the old colour rules, white with fish and red with meat, look like rough shorthand for deeper truths."
        ]
      },
      {
        "heading": "What actually changes",
        "paragraphs": [
          "Several quiet mechanisms do the work. Fat coats the palate and softens tannin. Salt suppresses bitterness and lets fruit speak. Acid in food makes wine taste less acidic and more fruity. Sweetness and umami do the opposite, making wine seem more acidic, bitter, and hard. None of this is opinion. It is perception, and it repeats. That predictability is what makes pairing a craft rather than a lottery played nightly at the table.",
          "Aroma still matters, of course. Herbs can echo herbs, and earthy food can flatter an earthy wine. But aroma is the decoration. Structure is the architecture. When a pairing fails, it usually fails structurally first: too much tannin, too little acid, too much alcohol, or a wine simply outweighed by the dish. Get the structure right and the flavours usually follow; get it wrong and no aroma can save the glass."
        ],
        "visual": {
          "type": "compare",
          "title": "The interaction matrix",
          "columns": [
            "What it does to the wine",
            "Your response"
          ],
          "rows": [
            {
              "label": "Acid in food",
              "a": "Wine tastes softer, fruitier",
              "b": "Match or exceed the dish's acid"
            },
            {
              "label": "Fat",
              "a": "Softens tannin and acidity",
              "b": "Bring acid, bubbles, or tannin to cleanse"
            },
            {
              "label": "Salt",
              "a": "Suppresses bitterness, lifts fruit",
              "b": "Almost every wine tastes better"
            },
            {
              "label": "Sweetness",
              "a": "Wine tastes sourer, thinner, harder",
              "b": "Wine must be sweeter than the dish"
            },
            {
              "label": "Umami",
              "a": "Wine tastes bitter and astringent",
              "b": "Low tannin, ripe fruit, a touch of salt"
            },
            {
              "label": "Chilli heat",
              "a": "Alcohol burns hotter",
              "b": "Lower alcohol, some sweetness, served cool"
            }
          ],
          "caption": "Seven levers, predictable effects. Read the dish, then choose the answer."
        }
      },
      {
        "heading": "From rules to judgement",
        "paragraphs": [
          "Classic pairings survive because the chemistry works, not because tradition demands obedience. Oysters and crisp white wine. Steak and firm red. Blue cheese and sweet wine. Each is an interaction you can name, test, and then apply to dishes you have never seen before. That is the real prize: judgement that travels. Each lever in this course, acid, fat, salt, sweetness, heat, umami, and tannin, will get its own close examination.",
          "So do not memorise matches. Learn levers. Ask what the dish will do to the wine, then choose a wine that answers well. Guests do not need the mechanism, only the pleasure it produces, delivered with quiet confidence. Say: “This has the acidity to cut the richness and keep every bite tasting fresh.” That sentence is pairing, explained in the language of pleasure."
        ]
      }
    ],
    "takeaways": [
      "Pairing is structure meeting food; each side changes how the other tastes.",
      "Fat, salt, acid, sweetness, and umami alter tannin, acidity, bitterness, and fruit.",
      "Learn the interactions, and classic matches become judgement you can reuse."
    ],
    "tasteThis": "Taste a firm red alone, then with a bite of steak or aged cheese. Then taste a dry white alone and after something sweet. Notice how completely the food rewrites each wine.",
    "image": "assets/lessons/pairing-principles-l1.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l1.mp3"
  },
  "Reading a Dish": {
    "callout": {
      "label": "Worth knowing",
      "text": "Read the sauce, not just the protein. The loudest element on the plate, often a glaze, dressing, or garnish, is usually the one your wine must answer."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Seven things to spot",
        "paragraphs": [
          "Before you choose a wine, read the dish for seven things: fat, acid, salt, sweetness, heat, umami, and weight. Fat may come from butter, oil, marbling, or cheese. Acid hides in citrus, vinegar, tomato, and pickles. Salt, sweetness, and heat announce themselves, if you are listening for them. Two dishes built on the same ingredient can demand entirely different wines once those seven readings diverge.",
          "Umami is the savoury depth in mushrooms, aged cheese, cured meat, soy, and slow-cooked stocks. Weight is the overall heft of the plate, from a delicate crudo to a braised short rib. Name those seven, and you already know most of what the wine must do. The protein's name matters far less. Cheese, cured meat, and mushrooms speak umami; citrus, tomato, and pickles speak acid; butter and marbling speak fat."
        ]
      },
      {
        "heading": "The dominant element wins",
        "paragraphs": [
          "Not every element counts equally. A grilled fish is gentle until a chilli glaze arrives. A salad is light until blue cheese and candied nuts take over. Cooking changes the reading too: roasting concentrates sweetness and umami, frying adds fat, and a squeeze of lemon can reset the whole plate. A light dish with a fierce chilli glaze is still a chilli dish, whatever the menu calls it.",
          "So find the dominant element, the flavour or sensation that lingers longest. Pair to that, and let the rest follow. Sauces deserve special respect, because they coat every bite and meet the wine directly. When in doubt, ask the kitchen what the dish tastes of most. It is a professional question. The garnish matters too, because a scattering of herbs or a spoonful of salsa meets the wine in every bite."
        ],
        "visual": {
          "type": "structure",
          "title": "Reading a rich, spicy dish",
          "items": [
            {
              "label": "Fat",
              "value": 4,
              "descriptor": "Butter, oil, marbling"
            },
            {
              "label": "Acid",
              "value": 2,
              "descriptor": "A squeeze of citrus"
            },
            {
              "label": "Salt",
              "value": 3.5,
              "descriptor": "Seasoned, savoury"
            },
            {
              "label": "Sweetness",
              "value": 2.5,
              "descriptor": "Glaze or roasted edges"
            },
            {
              "label": "Heat",
              "value": 3,
              "descriptor": "Chilli warmth"
            },
            {
              "label": "Umami",
              "value": 4,
              "descriptor": "Slow-cooked depth"
            },
            {
              "label": "Weight",
              "value": 4,
              "descriptor": "Hearty, coating"
            }
          ],
          "caption": "One plate, seven readings. The highest bars tell you what the wine must answer."
        }
      },
      {
        "heading": "Reading at speed",
        "paragraphs": [
          "Service does not allow a seminar at every table, so make the reading quick and habitual. Rich or lean? Sharp or soft? Sweet, salty, hot, savoury? Heavy or light? Five seconds of honest attention will prevent most pairing mistakes, and it will make your recommendation sound considered rather than rehearsed. With practice the reading becomes instinct, the way a cook seasons without measuring.",
          "Then translate the reading into a promise the guest can test. That is the whole skill in miniature: observe accurately, then speak simply. Say: “The sauce is rich and a little spicy, so I would pour something bright with a touch of sweetness to keep it balanced.” You have read the dish, named the lever, and sold the solution in one breath."
        ]
      }
    ],
    "takeaways": [
      "Read every dish for fat, acid, salt, sweetness, heat, umami, and weight.",
      "The dominant element, often the sauce, is what the wine must answer.",
      "Cooking method changes the reading: frying adds fat, roasting deepens umami."
    ],
    "tasteThis": "Take one menu dish and write its seven readings in a line. Then change only the sauce in your mind and notice how completely the right wine changes with it.",
    "image": "assets/lessons/pairing-principles-l2.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l2.mp3"
  },
  "Weight & Intensity": {
    "callout": {
      "label": "Worth knowing",
      "text": "Match weight before you fine-tune anything else. A delicate wine beside a heavy dish disappears; a huge wine beside a delicate dish steamrolls it. Neither failure can be rescued by flavour."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The first decision",
        "paragraphs": [
          "Weight is the heft of the dish and the body of the wine, and matching them is the oldest pairing rule because it works. Light dishes want light wines. Rich, heavy dishes want wines with enough body to stand beside them. Get this right, and the finer adjustments have a chance to matter. It is also the rule guests feel immediately, even when they cannot name what went wrong.",
          "Think of it as volume in conversation. A whisper cannot hold its own against a shout, and a shout ruins a whisper. A poached fish with a powerful, oaky red is not a bold choice; it is a drowned one. Equally, a lean, delicate white beside braised short rib will taste thin and apologetic. Matching weight does not mean matching richness with richness; acidity can lighten a full wine's impression considerably."
        ]
      },
      {
        "heading": "Weight is not intensity",
        "paragraphs": [
          "Weight and flavour intensity are cousins, not twins. A dish can be light but intense, like crudo with citrus and chilli, or heavy but mild, like a creamy risotto. Wine behaves the same way: an aromatic, feather-light white can be vivid, while a full-bodied wine can taste surprisingly quiet. A whisper of flavour can still be piercing, and a heavy plate can still taste gentle and mild.",
          "So match both. Body answers weight; flavour concentration answers intensity. A delicate dish with piercing flavours needs a light wine with real aromatic presence. A heavy, mild dish needs body without aggression. Reading weight and intensity separately prevents the common error of reaching for the biggest bottle whenever food tastes strong. Intensity also decides how much aroma the wine needs, because quiet wines vanish beside vivid food."
        ],
        "visual": {
          "type": "structure",
          "title": "The weight spectrum",
          "items": [
            {
              "label": "Crudo, oysters",
              "value": 1,
              "descriptor": "Delicate; lightest wines"
            },
            {
              "label": "Grilled fish, salads",
              "value": 2,
              "descriptor": "Light wines, bright acid"
            },
            {
              "label": "Roast chicken, pasta",
              "value": 3,
              "descriptor": "Medium body travels well"
            },
            {
              "label": "Steak, rich sauces",
              "value": 4,
              "descriptor": "Fuller wines with structure"
            },
            {
              "label": "Braises, short rib",
              "value": 5,
              "descriptor": "Heaviest plates, biggest wines"
            }
          ],
          "caption": "Dish weight on one scale. Place the wine at the same height, then fine-tune."
        }
      },
      {
        "heading": "Building the match",
        "paragraphs": [
          "Sauce and cooking method move weight more than the headline ingredient. Grilled chicken is light; chicken in cream sauce is not. Raw oysters are delicate; oysters Rockefeller, rich with butter and cheese, ask for more wine. Always weigh the plate as served, not the protein as named. Ask about appetite as well as the dish, because a guest who wants lightness is telling you about weight.",
          "When the table orders across the spectrum, choose a middleweight wine with acidity, and let it travel. Get the weight right and every other decision in this course becomes easier. Say: “This sits right in the middle, fresh enough for the starters and with enough body for the mains.” Weight, matched honestly, is hospitality the guest can feel."
        ]
      }
    ],
    "takeaways": [
      "Match wine body to dish weight before adjusting anything else.",
      "Weight and intensity differ: a dish can be light yet vivid, or heavy yet mild.",
      "Weigh the plate as served; sauce and cooking move weight most."
    ],
    "tasteThis": "Taste a light, crisp wine beside a full-bodied one with a rich bite of food. Notice which wine holds its place, and which one simply disappears.",
    "image": "assets/lessons/pairing-principles-l3.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l3.mp3"
  },
  "Acid": {
    "callout": {
      "label": "Worth knowing",
      "text": "Wine should be at least as acidic as the food beside it. Acid in a dish makes wine taste softer and fruitier, so a low-acid wine beside a sharp dressing tastes flat and tired."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The palate's reset button",
        "paragraphs": [
          "Acidity in wine does what lemon does on a plate: it cuts through fat, refreshes the mouth, and makes the next bite taste like the first. Rich, fried, or creamy food coats the palate. A bright wine strips that coating away and restores appetite. Few pairing tools work so reliably. It is the same reason a squeeze of lemon wakes up grilled fish and a vinaigrette wakes up leaves.",
          "That cleansing is physical as much as flavourful. Acid makes you salivate, and saliva resets the mouth. This is why high-acid wines feel so generous across a whole meal, and why sparkling wine, with acid and bubbles together, is the great universal answer to rich and salty food. Saliva also carries flavour, so a mouth-watering wine quite literally helps the food taste more like itself."
        ]
      },
      {
        "heading": "Acid answering acid",
        "paragraphs": [
          "Here is the subtle part. Acid in food reduces the perception of acid in wine, while increasing its fruitiness. A vinaigrette, a tomato sauce, or a squeeze of citrus will soften a crisp wine beautifully, provided the wine starts with enough acidity to spare. Balance is a negotiation. A crisp wine beside a tomato sauce does not taste sharper; it tastes rounder, riper, and more generous.",
          "But if the wine is softer than the dish, the dish wins and the wine tastes flabby, dull, and oddly sweet. This is why low-acid, oaky whites collapse beside salads and ceviche. The rule is simple to state and easy to forget: the wine must be at least as acidic as the food. The same logic governs salads, ceviche, and pickled garnishes, all of which punish soft, flabby wines without mercy."
        ]
      },
      {
        "heading": "Acid, sold as freshness",
        "paragraphs": [
          "Guests rarely ask for acidity by name. They ask for something crisp, fresh, clean, or refreshing, and every one of those words is acid asking to be poured. Honour the request, then connect it to the plate: acid is the reason the rich dish will not overwhelm them. Acidity is also the component most likely to be underestimated, because guests describe its effect rather than naming it.",
          "Choose the moment when the food arrives, and make the promise testable. Freshness promised and freshness delivered is the shortest route to a second bottle. Say: “This is bright and mouth-watering, so it will cut through the richness and keep your palate fresh.” One sip proves you right, and the rest of the bottle sells itself."
        ]
      }
    ],
    "takeaways": [
      "Acid cuts fat, refreshes the palate, and restores appetite between bites.",
      "Acid in food makes wine taste softer and fruitier, never sharper.",
      "Wine must be at least as acidic as the dish, or it tastes flat."
    ],
    "tasteThis": "Taste a crisp wine alone, then after a bite of something lemony or pickled. Notice the wine soften and its fruit step forward, then try the same with a soft, low-acid wine.",
    "image": "assets/lessons/pairing-principles-l4.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l4.mp3"
  },
  "Fat": {
    "callout": {
      "label": "Worth knowing",
      "text": "Fat is wine's softener. It coats the palate, relaxes tannin, and rounds acidity, which is why rich food makes even a stern wine taste smoother and more generous."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The coating effect",
        "paragraphs": [
          "Fat from butter, oil, marbling, cheese, or frying leaves a coating on the palate, and that coating changes every sip that follows. Tannin grips less. Acidity feels gentler. Bitterness recedes. A firm young red that seemed harsh alone becomes plush beside a well-marbled steak, without the wine changing at all. A lean wine beside lean food can taste severe, because nothing softens its edges or rounds its acidity.",
          "This is also why rich food can rescue a wine that is slightly too hard, and why the same wine poured before the food arrives can seem like a mistake. Judge a food wine with food. The plate is part of the tasting, whether you planned it that way or not. This is why tasting notes written without food so often mislead the people who rely on them."
        ]
      },
      {
        "heading": "Fat demands an answer",
        "paragraphs": [
          "Softening is only half the story, because fat also accumulates. Bite after rich bite, the palate tires, flavours blur, and appetite fades. The wine must cleanse as well as soften. Acidity does that work. Bubbles do it brilliantly. Tannin does it by binding with protein and fat and clearing the mouth. Accumulated fat is why the last bites of a rich dish taste duller than the first, however good the cooking.",
          "A soft, low-acid wine beside rich food fails twice: the fat flattens it, and nothing refreshes the palate. The result tastes heavy on heavy, a meal that sits rather than sings. Rich dishes do not need rich wines. They need wines with a cleaning edge. Choose at least one cleaning tool deliberately, and the meal stays vivid from beginning to end."
        ]
      },
      {
        "heading": "Rich plate, bright glass",
        "paragraphs": [
          "So read fat as an instruction. Fried food asks for acid and bubbles. Creamy sauces ask for acidity or a little oak and body, matched carefully. Marbled meat asks for tannin, or for the bright acidity that refreshes between bites. The richer the plate, the more the wine must work. Where fat is the headline, freshness is the answer, and the contrast is what guests remember.",
          "Explain it as relief, not chemistry. Relief, offered at exactly the right moment, is one of the oldest forms of hospitality. Say: “The dish is rich, so this bright wine will cut through it and keep every bite tasting like the first.” Guests understand refreshment instantly. Fat made the problem; your wine is visibly the solution."
        ]
      }
    ],
    "takeaways": [
      "Fat coats the palate and softens tannin, acidity, and bitterness.",
      "Rich food also tires the palate, so wine must cleanse between bites.",
      "Acid, bubbles, and tannin are the three cleaning tools against fat."
    ],
    "tasteThis": "Taste a firm red alone, then after a bite of cheese or marbled meat. Then taste a soft, low-acid white with something fried, and feel how quickly both tire.",
    "image": "assets/lessons/pairing-principles-l5.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l5.mp3"
  },
  "Salt": {
    "callout": {
      "label": "Worth knowing",
      "text": "Salt is wine's quiet best friend. It suppresses bitterness, softens tannin and acidity, and makes fruit taste fuller. Almost every wine tastes better beside well-seasoned food."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The great suppressor",
        "paragraphs": [
          "Salt works on perception in a way that feels almost unfair. It reduces bitterness, which is the harsh edge in tannic reds and some whites. It softens the grip of tannin and takes the sharpness off acidity. At the same time, fruit and body seem to grow. The wine tastes rounder, riper, kinder. Salt also enhances the perception of body, so a light wine can feel more substantial beside seasoned food.",
          "This is why a pinch of salt on a grapefruit makes it taste sweeter, and why salty snacks make modest wine taste generous. Salt does not add flavour to the wine. It removes the obstacles that were hiding the flavour already there. Few ingredients do so much for so little. It is no accident that wine cultures grew up alongside cured meats, aged cheeses, and salted fish."
        ]
      },
      {
        "heading": "Salt at the table",
        "paragraphs": [
          "Salty food, from oysters and cured ham to aged cheese and soy-seasoned dishes, is some of the easiest food to pair. High-acid whites shine, because salt rounds their edges while their freshness answers the richness. Sparkling wine is superb. Even firm reds behave better, their tannin and bitterness tamed by seasoning. Oysters are the purest example: brine, mineral freshness, and a crisp wine completing each other in one mouthful.",
          "Salt also rescues difficult pairings. Umami-rich food hardens wine, but salt in the same dish pulls the other way, softening bitterness and restoring fruit. A well-seasoned mushroom dish pairs far more kindly than a bland one. When a pairing tastes harsh, check the seasoning before blaming the bottle. Under-seasoned food is therefore a pairing problem as much as a kitchen one, and it makes every wine taste harder."
        ]
      },
      {
        "heading": "Seasoning as a selling tool",
        "paragraphs": [
          "You cannot salt the guest's plate, but you can choose wines that salt will flatter, and you can time your recommendation to the food. A tannic red poured with the salty, fatty starter course will show its best face. Sequence matters, and salt is often the reason why. A wine that seems too sharp before the food arrives may be perfectly judged once the seasoning does its work.",
          "Make the connection sound like pleasure, because it is. The guest tastes harmony and credits your judgement, which is exactly as it should be. Say: “With the cured ham, this red will taste softer and fruitier, because the salt takes the edge off its tannin.” You have explained a real interaction in one sentence, and the guest will taste it happen."
        ]
      }
    ],
    "takeaways": [
      "Salt suppresses bitterness and softens tannin and acidity in wine.",
      "Fruit and body seem fuller beside salty food; almost every wine improves.",
      "Salt rescues hard pairings, especially umami dishes that would otherwise bite."
    ],
    "tasteThis": "Taste a firm, slightly bitter red alone, then after a bite of cured ham or aged cheese. Notice the bitterness retreat and the fruit step forward.",
    "image": "assets/lessons/pairing-principles-l6.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l6.mp3"
  },
  "Sweetness": {
    "callout": {
      "label": "Worth knowing",
      "text": "The wine must be sweeter than the dish. Sweet food makes wine taste more acidic, more bitter, and thinner, so a dry wine beside dessert turns sour and mean."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Sweetness raises the bar",
        "paragraphs": [
          "Sweetness in food is the most unforgiving lever in pairing. Sugar on the palate suppresses the perception of sweetness, fruit, and body in wine, while acidity, bitterness, and tannin all seem to rise. A balanced dry wine beside a sweet glaze tastes sharp, hollow, and faintly unpleasant. The same effect explains why a dry wine tastes so punishing after a bite of wedding cake. It is a small rule with large consequences for every course that carries sugar.",
          "The defence is simple: the wine must carry at least as much sweetness as the dish, and ideally a little more. Then the interaction reverses. The wine tastes fresh rather than sour, its fruit survives, and its acidity, which every sweet wine needs, keeps the pairing lively instead of cloying. Acidity is what separates a great sweet wine from a merely sugary one, and guests taste the difference instantly."
        ]
      },
      {
        "heading": "Not only dessert",
        "paragraphs": [
          "Sweetness hides in savoury food: glazes, caramelised onions, sweet chilli sauce, ripe tomato, corn, and fruit salsas. Each one quietly raises the bar for the wine. A bone-dry white that sang with the starter can turn thin beside a honey-glazed main course, and nobody blames the glaze. Caramelised edges on roasted vegetables and seared meats count too, quietly sweetening the whole plate.",
          "This is where off-dry wines earn their keep. A touch of residual sugar answers the sweetness in the dish, softens chilli heat, and rounds acidity, while the wine still tastes essentially dry beside the food. Sweetness in wine is not a flaw. Used deliberately, it is a tool. Residual sugar also softens acidity and heat, making off-dry wines the great diplomats of difficult menus."
        ]
      },
      {
        "heading": "Selling a little sugar",
        "paragraphs": [
          "Guests who say they dislike sweet wine usually dislike flabby wine. Offer balance instead of a label, and tie the sugar to the dish in front of them. A wine that tastes sweet alone may taste merely fresh beside a sweet, spicy plate. Context, again, is everything. Never apologise for the sugar; explain its job, and the guest will judge the wine by its performance.",
          "Frame it as protection for the pairing. One honest taste beside the dish settles arguments that no description ever could. Say: “The glaze is sweet, so this has just a touch of sweetness to match it, and the acidity keeps it fresh.” The guest hears thoughtfulness, tastes harmony, and quietly revises their opinion of sweet wine."
        ]
      }
    ],
    "takeaways": [
      "Sweet food makes wine taste sourer, thinner, and more bitter.",
      "The wine must be at least as sweet as the dish, ideally sweeter.",
      "Off-dry wines answer glazes, sweet sauces, and chilli heat beautifully."
    ],
    "tasteThis": "Taste a dry wine alone, then after a bite of something sweet, and watch it turn sour. Repeat with an off-dry wine and feel the fruit survive.",
    "image": "assets/lessons/pairing-principles-l7.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l7.mp3"
  },
  "Heat & Spice": {
    "callout": {
      "label": "Worth knowing",
      "text": "Alcohol fans chilli heat; sweetness calms it. With spicy food, choose lower alcohol, ripe fruit, a touch of sugar, and a cool serving temperature. Your palate will thank you."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Heat is not a flavour",
        "paragraphs": [
          "Chilli heat is not a taste like sweet or sour. Capsaicin triggers pain receptors, the same system that warns you about actual temperature, which is why spicy food feels like burning. Wine interacts with that alarm system directly, and some wines make the alarm ring far louder than others. That is why a fiery dish can make a powerful wine taste hot, bitter, and strangely thin all at once.",
          "Alcohol is the main offender. It heightens the burning sensation, and its own warmth adds to the fire. A powerful, high-alcohol red beside a fiery dish can become genuinely punishing. Tannin and bitterness also seem harsher under heat, and fruit and body retreat just when you need them most. Fruit retreats under heat as well, so a wine that seemed generous alone can taste hollow beside chilli."
        ]
      },
      {
        "heading": "What cools the fire",
        "paragraphs": [
          "Sweetness is the great coolant. Sugar calms the burn and restores fruit, which is why off-dry and medium-sweet wines are the classic answer to spicy cuisines. Lower alcohol helps twice: less fire, and usually a lighter, fresher wine. Ripe fruit flavour gives the palate something generous to hold onto. Carbonated drinks soothe some palates and sting others, so let the guest's tolerance guide the bubbles.",
          "Serve the wine cool, because temperature is part of the remedy. Bright acidity refreshes, though very sharp, dry wines can feel like they sharpen the heat. Bubbles are refreshing with gentle spice, but their prickle can add bite when the heat is fierce. Judge the level, then choose. Acidity alone is not the remedy; a bone-dry, razor-sharp wine can feel like salt in the wound."
        ]
      },
      {
        "heading": "Spice, handled with care",
        "paragraphs": [
          "Read the heat honestly before you recommend. Warm spice, the cinnamon and cumin kind, is aromatic and pairs widely. Chilli heat is the lever that bites. Ask the guest how they like it, because tolerance varies wildly, and the right wine for a mild dish can fail a fiery one. Warm spices such as cinnamon and cumin are aromatics, not heat, and they welcome a far wider range of wines.",
          "Then sell the remedy as care. Care, in this case, is not a metaphor; the guest will feel it physically. Say: “With that heat, I would pour something cool and off-dry, with ripe fruit and gentle alcohol, so it calms the spice instead of feeding it.” That is expertise a guest can feel on the first sip."
        ]
      }
    ],
    "takeaways": [
      "Chilli heat is pain, not flavour, and alcohol makes the burning worse.",
      "Sweetness, ripe fruit, lower alcohol, and cool service calm the fire.",
      "Tannin and bitterness taste harsher under heat; fruit and body retreat."
    ],
    "tasteThis": "Taste a high-alcohol dry wine after a spicy bite, then an off-dry, lower-alcohol wine served cool. The difference in burn is immediate and unforgettable.",
    "image": "assets/lessons/pairing-principles-l8.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l8.mp3"
  },
  "Umami": {
    "callout": {
      "label": "Worth knowing",
      "text": "Umami makes wine taste harder: more bitter, more astringent, more acidic, with less fruit. Mushrooms, aged cheese, soy, and cured meats are delicious, and they are quietly ruthless with tannin."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The savoury trap",
        "paragraphs": [
          "Umami is the savoury taste of glutamates, abundant in mushrooms, aged cheese, soy sauce, cured meat, shellfish, and slow-cooked stocks. It is the depth that makes food taste complete. With wine, though, umami pushes perception in a hard direction, and many classic disappointments live here. Tomatoes complicate the picture, because their acidity helps the wine while their umami pulls the other way.",
          "Sweetness, fruit, and body in the wine seem to fall away, while acidity, bitterness, astringency, and alcohol heat all rise. A firm red beside a mushroom-heavy, soy-seasoned dish can taste metallic and mean. The wine was fine. The interaction was not, and it was predictable. The effect grows with concentration, which is why stocks, reductions, and aged ingredients demand the most care."
        ]
      },
      {
        "heading": "Defusing umami",
        "paragraphs": [
          "The defences are known. Salt pulls against umami, suppressing bitterness and restoring fruit, so well-seasoned umami dishes pair far more kindly. Acidity in the food, a squeeze of lemon or a tomato's brightness, softens the wine and lifts its fruit. Ripe, generous fruit in the wine gives it something to lose. Soy sauce is the extreme case, salty and umami-rich at once, and it rewards fruit, freshness, and restraint.",
          "Above all, keep tannin low. Soft, fruity reds and bright whites survive umami; young, grippy, oaky reds suffer most. A touch of sweetness in the wine also helps, answering the hardness directly. Choose wines with fruit and freshness to spare, and umami becomes an ally instead of a trap. Sweetness in the wine need not be obvious; a ripe, generous style often carries enough to soften the edges."
        ]
      },
      {
        "heading": "Savoury, sold honestly",
        "paragraphs": [
          "Umami dishes are where confident guidance matters most, because guests often reach for the biggest red with the most savoury plate. That instinct, understandable as it is, usually produces the harshest glass of the evening. Your job is to redirect without correcting, and to make the softer choice sound like the richer one. The biggest bottle is rarely the kindest choice, and savoury food is where that lesson is learned fastest.",
          "Say: “The mushrooms are deeply savoury, so a softer, fruitier red will taste rounder with them than a big tannic one.” Then let the first bite prove it. Umami, understood, turns a trap into a demonstration of your craft. Handled well, umami dishes become the ones guests remember, and so does the person who paired them."
        ]
      }
    ],
    "takeaways": [
      "Umami makes wine taste more bitter, astringent, and acidic, with less fruit.",
      "Salt, acidity in the dish, ripe fruit, and a touch of sweetness defuse it.",
      "Keep tannin low with mushrooms, soy, aged cheese, and cured meats."
    ],
    "tasteThis": "Taste a firm red alone, then after a bite of mushroom or aged cheese. Repeat with a soft, fruity red, and notice which wine keeps its fruit.",
    "image": "assets/lessons/pairing-principles-l9.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l9.mp3"
  },
  "Tannin & Protein": {
    "callout": {
      "label": "Worth knowing",
      "text": "Protein binds tannin. That single fact explains steak and Cabernet better than a century of tradition: the meat softens the wine, and the wine cleanses the meat."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Chemistry, not tradition",
        "paragraphs": [
          "Tannin binds to protein, first to the proteins in your saliva, which is why it dries your mouth, and then, given the chance, to protein in food instead. A bite of steak offers the tannin something better to hold onto. The wine's grip relaxes, its fruit emerges, and the meat tastes richer. The same binding explains why tannin feels drying in the first place: it is reaching for protein wherever it finds it.",
          "Fat helps the same cause, coating the palate and softening astringency, and salt suppresses the bitterness that travels with tannin. A marbled, well-seasoned steak is therefore the perfect partner for a firm young red. Tradition kept this pairing because chemistry kept rewarding it. Cheese works the same way, which is why aged hard cheese can civilise a red that seemed forbidding alone."
        ]
      },
      {
        "heading": "When tannin has nothing to hold",
        "paragraphs": [
          "Remove the protein and fat, and tannin turns on the wine itself. Lean fish with a grippy red can taste metallic and bitter. Salads, spicy dishes, sweet glazes, and umami-heavy plates all make tannin seem harder. The wine has not changed. It has simply been left alone with the wrong company. Metallic flavours with fish are the warning sign that tannin has found nothing useful to hold onto.",
          "This is why the same bottle can be the best and worst choice on one menu. With the ribeye, it is generous and cleansing. With the crudo, it is harsh and drying. Pairing tannin is really pairing context, and protein is the context tannin loves most. Context also includes temperature and time, since a young wine's tannin softens as it breathes and warms slightly."
        ]
      },
      {
        "heading": "Selling structure with steak",
        "paragraphs": [
          "Guests ordering steak often want a red with presence, and they are right to. Your skill is matching the tannin to the cut: leaner meat, softer tannin; richer, fattier meat, firmer structure welcome. Explain the exchange, and the recommendation becomes a small piece of theatre at the table. Leaner cuts want softer tannin; fattier cuts welcome firmer structure, and the menu usually tells you which is coming.",
          "Say: “This has firm tannin, and the steak will soften it beautifully while the wine cuts through the richness.” Both directions of the interaction, in one sentence. When the first bite lands, the guest tastes exactly what you promised. Chemistry, translated into appetite, is the most persuasive language on the floor."
        ]
      }
    ],
    "takeaways": [
      "Protein binds tannin, softening the wine while the wine cleanses the meat.",
      "Fat and salt help too, which is why marbled, seasoned steak loves firm reds.",
      "Without protein, tannin turns harsh with fish, spice, sweetness, and umami."
    ],
    "tasteThis": "Taste a firm young red alone, then with a bite of steak. Then try it after lean fish or a sweet glaze, and feel the tannin harden.",
    "image": "assets/lessons/pairing-principles-l10.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l10.mp3"
  },
  "Alcohol & Body": {
    "callout": {
      "label": "Worth knowing",
      "text": "Alcohol brings weight, warmth, and presence. Matched to the dish, it feels generous. Poured over a delicate plate, it steamrolls everything, and no flavour can rescue the pairing."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Weight with a warmth",
        "paragraphs": [
          "Alcohol is the largest contributor to body, so stronger wines usually feel fuller, richer, and warmer. That presence is welcome beside hearty food, where a light wine would vanish. It is a liability beside delicate dishes, where the wine should season the plate, not sit on it. Body also decides how a wine behaves across courses, because a heavy wine early can flatten everything that follows. Weight is a promise the plate must be able to keep.",
          "Warmth matters as much as weight. High alcohol shows as heat at the back of the throat, especially when the wine is served too warm. A few degrees cooler, and the same wine feels composed. Temperature is your cheapest tool for managing alcohol, and it costs nothing but attention. A composed wine lets the guest taste the food; a hot, spirity one keeps interrupting the conversation."
        ]
      },
      {
        "heading": "When big wine goes wrong",
        "paragraphs": [
          "Excess alcohol distorts more than weight. It heightens chilli heat, sharpens bitterness, and can blur delicate aromas into a warm haze. Over a long meal, powerful wines also tire the palate and the guest. The bottle that thrilled at the first glass can feel like work by the last. Fatigue is cumulative, and the most generous recommendation is sometimes the lighter bottle poured with confidence.",
          "Delicate food suffers first and worst. Crudo, poached fish, and gentle vegetable dishes need wines that whisper. A ripe, powerful red or a heavy, oaky white does not pair with them; it replaces them. Restraint, in pairing, is not timidity. It is accuracy about what the plate can carry. Delicacy is not the absence of quality; some of the finest wines ever made are models of restraint."
        ]
      },
      {
        "heading": "Matching presence to the plate",
        "paragraphs": [
          "Read the dish's weight, then choose alcohol and body to match, remembering the occasion. A long lunch argues for moderation. A slow evening with braised meat can carry more. Asking about the occasion is not small talk; it is pairing information, and guests enjoy being asked. Occasion, appetite, and the hour all belong in the calculation, alongside everything on the plate.",
          "Sell presence honestly, in either direction. Presence matched to the plate feels like generosity; presence imposed on it feels like noise. Say: “This is a bigger, warmer style, made for the short rib.” Or: “This is lighter and fresher, so it will lift the fish instead of covering it.” Weight, explained as fit, never sounds like a warning."
        ]
      }
    ],
    "takeaways": [
      "Alcohol builds body and warmth; matched to the dish, it feels generous.",
      "Too much alcohol steamrolls delicate food and fans chilli heat.",
      "Cooler service tames warmth; match presence to plate and occasion."
    ],
    "tasteThis": "Taste a powerful, high-alcohol wine with a delicate bite, then a lighter wine with the same food. Notice which one lets the dish speak.",
    "image": "assets/lessons/pairing-principles-l11.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l11.mp3"
  },
  "Congruent vs Contrasting": {
    "callout": {
      "label": "Worth knowing",
      "text": "Every pairing either matches or opposes. Congruent pairings echo the dish; contrasting pairings answer it. Great servers know both moves, and know which moment calls for which."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Two ways to agree",
        "paragraphs": [
          "A congruent pairing mirrors the dish: a creamy, oaky white with a butter sauce, an earthy red with mushrooms, a citrus-bright wine with a citrus-dressed salad. Flavours reinforce each other, and the whole feels seamless, like a chord resolving. When it works, it feels inevitable. Regional pairings often work congruently, because the wine and the food grew up seasoning each other. The echo should flatter, never duplicate, because identical flavours at full volume quickly tire the palate.",
          "A contrasting pairing opposes the dish to balance it: acid against fat, sweetness against salt or heat, tannin against protein, bubbles against fried food. Nothing is echoed; everything is answered. Most of the interactions in this course are contrasts, because contrast is how structure does its work. Contrast is the logic behind most classic matches, from sparkling wine with fried food to sweet wine with blue cheese. Contrast refreshes precisely because it refuses to repeat what the dish already said."
        ]
      },
      {
        "heading": "When each one wins",
        "paragraphs": [
          "Choose congruence when the dish's character is the point and deserves amplification: delicate flavours, shared aromatics, a regional match that grew up together. Choose contrast when the dish has an excess to correct: richness to cut, heat to calm, salt to refresh, sweetness to answer. A dish already in balance needs an echo; a dish leaning hard in one direction needs an answer.",
          "The failures come from mixing the logic carelessly. A rich wine with a rich dish and no acidity is congruence without relief, and it cloys. A sharp wine against a sharp, delicate dish can turn shrill. Ask first what the plate needs: echo, or answer. Then choose with intent. Texture follows the same logic: creamy with creamy comforts, while crisp against creamy refreshes."
        ],
        "visual": {
          "type": "compare",
          "title": "Echo, or answer?",
          "columns": [
            "Congruent: match",
            "Contrasting: oppose"
          ],
          "rows": [
            {
              "label": "Butter sauce",
              "a": "Creamy, oaky white",
              "b": "Bright, acidic white"
            },
            {
              "label": "Mushrooms",
              "a": "Earthy, savoury red",
              "b": "Soft, fruity red with salt"
            },
            {
              "label": "Fried food",
              "a": "Rich, full white",
              "b": "Sparkling wine, acid and bubbles"
            },
            {
              "label": "Spicy dish",
              "a": "Aromatic, fruity white",
              "b": "Off-dry wine to calm heat"
            },
            {
              "label": "The question",
              "a": "Amplify the character?",
              "b": "Correct the excess?"
            }
          ],
          "caption": "Both moves are correct. The dish decides which one it needs."
        }
      },
      {
        "heading": "Offering the choice",
        "paragraphs": [
          "Guests often enjoy being offered both directions, because it turns ordering into participation. One wine that mirrors the dish, one that refreshes against it, each described in a sentence. Their choice teaches you their palate, and either way, the pairing feels personal rather than prescribed. Guests reveal their palates in that choice, and every later recommendation gets easier because of it.",
          "Say: “I can match the richness with a creamy white, or contrast it with something bright and crisp to cut through. Which sounds better?” Two honest options, one clear question. That is pairing as hospitality, not as examination. Participation, offered gracefully, is worth more than correctness delivered as a lecture."
        ]
      }
    ],
    "takeaways": [
      "Congruent pairings echo the dish; contrasting pairings answer its excess.",
      "Echo delicate character; contrast richness, heat, salt, and sweetness.",
      "Offer both directions and let the guest choose the experience."
    ],
    "tasteThis": "Taste a creamy dish with a creamy white, then with a bright, crisp one. Decide which you prefer, and notice how different the same plate feels.",
    "image": "assets/lessons/pairing-principles-l12.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l12.mp3"
  },
  "The Classic Traps": {
    "callout": {
      "label": "Worth knowing",
      "text": "Some ingredients break wine on contact: asparagus, artichoke, vinegar, chocolate, and eggs. None is impossible. Each simply demands a specific defence, and punishes the usual choice."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Green and difficult",
        "paragraphs": [
          "Asparagus carries green, bitter, sulphurous flavours that make many wines taste metallic or oddly sweet. The save is a dry, high-acid white with herbal character of its own, so the wine echoes the greenness instead of fighting it. Oak and tannin, by contrast, almost always lose this argument. Grilling and a squeeze of lemon soften asparagus considerably, which is why preparation matters as much as the ingredient.",
          "Artichoke is stranger still. Its cynarin makes everything tasted afterward seem sweeter, so a dry wine can taste sugary and unbalanced. A very dry, crisp white survives best, helped by lemon and salt in the dish. Keep expectations modest, choose freshness, and warn the guest with a smile. Fried artichokes with salt and lemon are far kinder than plain steamed ones, and the wine choice should follow the preparation."
        ]
      },
      {
        "heading": "Sharp, sweet, and coating",
        "paragraphs": [
          "Vinegar is acid with intent, and it flattens any wine less acidic than itself. Dressings are the usual culprit. The save is a wine of equal or greater acidity, bone-dry and unoaked, or a dish where the vinegar is softened with fat, salt, or a touch of sweetness. A creamy dressing is a different creature from a sharp vinaigrette, because fat blunts the vinegar's attack.",
          "Chocolate brings bitterness, fat, and sweetness together, and dry red wine beside it turns bitter and thin. The save is sweetness: a sweet fortified wine at least as sweet as the chocolate, with the richness to match. Eggs coat the palate and can taste sulphurous; sparkling wine's acid and bubbles are the classic rescue. Milk chocolate is sweeter and softer than dark, and it asks for correspondingly gentler sweetness in the glass."
        ],
        "visual": {
          "type": "pairing",
          "title": "The classic traps, and their saves",
          "rows": [
            {
              "dish": "Asparagus",
              "verdict": "trap",
              "why": "Green bitterness turns wine metallic. Save: dry, herbal, high-acid white."
            },
            {
              "dish": "Artichoke",
              "verdict": "trap",
              "why": "Cynarin makes wine taste sweet. Save: very dry, crisp white; lemon and salt help."
            },
            {
              "dish": "Vinaigrette",
              "verdict": "trap",
              "why": "Vinegar flattens soft wines. Save: wine at least as acidic, unoaked."
            },
            {
              "dish": "Chocolate",
              "verdict": "trap",
              "why": "Bitterness and sweetness sour dry reds. Save: sweet fortified wine."
            },
            {
              "dish": "Eggs",
              "verdict": "trap",
              "why": "Yolk coats and sulphur clashes. Save: sparkling wine, acid and bubbles."
            }
          ],
          "caption": "Every trap has a defence. Spot the ingredient before you choose the bottle."
        }
      },
      {
        "heading": "Traps, handled gracefully",
        "paragraphs": [
          "The professional move is not to fear these dishes but to read them early. Spot the trap ingredient, choose the defence, and frame it as knowledge rather than warning. Guests are delighted to learn why the obvious bottle would have failed, provided you sound pleased, not alarmed. Brunch is where eggs meet wine most often, and sparkling wine has owned that table for generations.",
          "Say: “Asparagus is famously tricky with wine, so I would pour a crisp, herbal white that echoes it instead of fighting it.” You have turned a trap into a story, and the story into trust. That is what expertise sounds like at the table. Knowledge, worn lightly, turns the hardest dishes on the menu into your best demonstrations."
        ]
      }
    ],
    "takeaways": [
      "Asparagus and artichoke punish oak and tannin; answer with dry, herbal acidity.",
      "Vinegar demands a wine at least as acidic as the dressing itself.",
      "Chocolate needs sweet wine; eggs are rescued by sparkling wine."
    ],
    "tasteThis": "Taste a dry red after a bite of chocolate, then a sweet fortified wine. Then try an oaky white with asparagus beside a crisp, herbal one.",
    "image": "assets/lessons/pairing-principles-l13.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l13.mp3"
  },
  "The Cheese Board": {
    "callout": {
      "label": "Worth knowing",
      "text": "One board holds many pairings at once: fresh, bloomy, washed, hard, and blue. The white wine usually wins, because acidity and salt are friends, and tannin rarely is."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Why white so often wins",
        "paragraphs": [
          "Cheese is fatty, salty, and rich in umami, a combination that softens acidity, suppresses bitterness, and hardens tannin. That profile flatters bright whites and sparkling wines, whose acidity cuts the fat while the salt rounds their edges. Firm reds, the instinctive choice, often taste harsher than expected. Temperature matters too, because cold cheese tastes muted and its fat feels heavier against the wine. A board is a small menu in itself, and it deserves the same careful reading.",
          "The great exception is hard, aged cheese with protein and fat enough to bind tannin, where a structured red can shine. But across a mixed board, acidity travels better than tannin. When one bottle must serve every cheese, choose freshness, moderate body, and little or no oak. That is why a single versatile white so often outperforms a grand red across a whole board."
        ]
      },
      {
        "heading": "Cheese by cheese",
        "paragraphs": [
          "Fresh goat cheese loves a crisp, herbal white; the acidity in each mirrors the other. Bloomy rinds, soft and creamy, welcome sparkling wine or a rounder white. Washed rinds are pungent and savoury, and answer to aromatic, sometimes off-dry whites that can stand up without fighting. Intensity should climb with the cheese, so the strongest flavours meet the most assertive wines last.",
          "Hard aged cheeses take fuller whites or structured reds, their salt and protein softening tannin. Blue cheese is the famous finale: salty, pungent, and intense, it meets its match in sweet wine, where sugar answers salt and acidity keeps the pairing alive. Contrast, at its most delicious. Blue cheese and sweet wine is pure contrast: salt against sugar, pungency against richness, acidity keeping both honest."
        ],
        "visual": {
          "type": "pairing",
          "title": "The cheese board, matched",
          "rows": [
            {
              "dish": "Fresh goat cheese",
              "verdict": "works",
              "why": "Crisp, herbal white; acidity mirrors acidity."
            },
            {
              "dish": "Bloomy rind",
              "verdict": "works",
              "why": "Sparkling or rounder white cuts the cream."
            },
            {
              "dish": "Washed rind",
              "verdict": "works",
              "why": "Aromatic, off-dry white stands up to pungency."
            },
            {
              "dish": "Hard aged cheese",
              "verdict": "works",
              "why": "Fuller white or structured red; salt softens tannin."
            },
            {
              "dish": "Blue cheese",
              "verdict": "works",
              "why": "Sweet wine answers salt; acidity keeps it alive."
            }
          ],
          "caption": "One board, five pairings. Freshness travels; sweetness finishes."
        }
      },
      {
        "heading": "Serving the board",
        "paragraphs": [
          "Order matters. Taste from mild to strong, and let the wine reset the palate between cheeses. Accompaniments change the reading too: honey and fruit pastes add sweetness that raises the bar for the wine, while nuts add fat and salt that soften it. Read the board as served. Bread and crackers reset the palate as well, quietly helping the wine do its work between cheeses.",
          "Guide the guest through it like a small journey. A board, guided well, becomes a tasting the guest did not know they had ordered. Say: “Start with the goat cheese and this crisp white, and save the blue for last with something sweet. The contrast is the best bite on the board.” Sequence, explained, becomes theatre."
        ]
      }
    ],
    "takeaways": [
      "Cheese is fatty, salty, and umami-rich; acidity travels better than tannin.",
      "Goat cheese loves crisp whites; blue cheese demands sweet wine.",
      "Taste mild to strong, and read accompaniments as part of the pairing."
    ],
    "tasteThis": "Build a small board of goat, bloomy, hard, and blue cheese. Taste each with a crisp white, a firm red, and a sweet wine, and map what survives.",
    "image": "assets/lessons/pairing-principles-l14.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l14.mp3"
  },
  "Dessert & Sweet Wine": {
    "callout": {
      "label": "Worth knowing",
      "text": "Dessert pairing obeys one law and one mercy. The law: the wine must be sweeter than the dish. The mercy: acidity keeps all that sweetness tasting alive."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "The sweetness ladder",
        "paragraphs": [
          "Every dessert sits somewhere on a ladder of sweetness, from barely sweet fruit to caramel, chocolate, and syrup. Your wine must stand at least one rung above the dish. Fall short, and the interaction turns the wine sour, thin, and bitter, however fine it tasted alone. Fruit desserts vary more than any other kind, because ripeness and added sugar move them up and down the ladder.",
          "Match intensity as well as sweetness. A delicate fruit dessert wants a delicate sweet wine; a dark, bitter chocolate dessert wants richness and power. Flavour can echo, apricot with apricot, or contrast, citrus brightness against cream. But sweetness first, always, because the ladder decides whether anything else matters. A wine one rung above the dish tastes balanced; a wine three rungs above can bury a delicate dessert entirely."
        ]
      },
      {
        "heading": "Acidity keeps it alive",
        "paragraphs": [
          "Sweet wine without acidity is syrup, and syrup beside dessert is exhaustion. The great sweet wines balance generous sugar with electric acidity, so each sip tastes fresh and invites another. That tension is the whole pleasure: richness and refreshment in the same glass, at the end of a meal. Chilling also sharpens the perception of acidity, which is exactly what a rich sweet wine needs at the table.",
          "Serve sweet wines well chilled, in smaller pours, and let them be the dessert's partner rather than its rival. Salt, where it appears in caramel or cheese, is a gift, suppressing bitterness and lifting fruit. Bitterness in chocolate demands the sweetest, richest wines of all. Read the dessert as carefully as any main course. Small pours respect the intensity, and they make the pairing feel like a course rather than an obligation."
        ],
        "visual": {
          "type": "structure",
          "title": "The sweetness ladder",
          "items": [
            {
              "label": "Fresh fruit dessert",
              "value": 2,
              "descriptor": "Lightly sweet; delicate wine"
            },
            {
              "label": "Fruit tart, pavlova",
              "value": 3,
              "descriptor": "Clearly sweet; off-dry to sweet"
            },
            {
              "label": "Caramel, crème brûlée",
              "value": 4,
              "descriptor": "Rich sweetness; sweet wine"
            },
            {
              "label": "Chocolate dessert",
              "value": 4.5,
              "descriptor": "Sweet and bitter; richest wines"
            },
            {
              "label": "The wine itself",
              "value": 5,
              "descriptor": "Always one rung above the dish"
            }
          ],
          "caption": "Place the dessert on the ladder, then pour from one rung higher."
        }
      },
      {
        "heading": "Selling the sweet finish",
        "paragraphs": [
          "Many guests refuse sweet wine from habit, not from taste. Offer a small pour beside the dessert and let the pairing argue for itself. Frame it as completion: the dessert tastes better, the wine tastes fresher, and the meal ends with intention rather than simply stopping. A taste offered beside the dessert costs little and persuades more than any description of the wine alone.",
          "Say: “The wine is a touch sweeter than the dessert, with bright acidity, so it will taste fresh rather than sugary.” Then watch the sceptic take a second sip. Sweet wine, paired correctly, converts more guests than any lecture ever will. The end of the meal is what guests carry home, so let it finish in harmony."
        ]
      }
    ],
    "takeaways": [
      "The wine must be sweeter than the dessert, or it turns sour and thin.",
      "Acidity keeps sweet wine fresh; without it, richness becomes syrup.",
      "Match intensity too: delicate fruit, delicate wine; chocolate, power."
    ],
    "tasteThis": "Taste a sweet wine alone, then with a dessert less sweet than the wine, then with one sweeter. The ladder explains itself in three bites.",
    "image": "assets/lessons/pairing-principles-l15.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l15.mp3"
  },
  "Series check": {
    "minutes": 4,
    "quiz": [
      {
        "q": "A guest orders a rich, fried starter. What does the wine most need?",
        "options": [
          "High tannin and heavy oak",
          "Acidity, and ideally bubbles, to cut the fat and refresh the palate",
          "As much alcohol as possible"
        ],
        "answer": 1,
        "why": "Fat coats the palate and tires it. Acidity and bubbles cleanse between bites, which is why sparkling wine loves fried food."
      },
      {
        "q": "The main course has a sweet glaze and gentle chilli heat. What should you pour?",
        "options": [
          "A bone-dry, high-alcohol red",
          "An off-dry wine with ripe fruit and moderate alcohol",
          "The most tannic wine on the list"
        ],
        "answer": 1,
        "why": "Sweet food makes dry wine taste sour, and alcohol fans chilli heat. A touch of sweetness answers both the glaze and the spice."
      },
      {
        "q": "Why does steak soften a firm young red?",
        "options": [
          "The meat is served hot",
          "Protein and fat bind with tannin, relaxing its grip",
          "Salt in the wine dissolves"
        ],
        "answer": 1,
        "why": "Tannin binds to protein in the food instead of saliva, so the wine tastes suppler while it cleanses the richness of the meat."
      },
      {
        "q": "A mushroom and soy dish makes a grippy red taste bitter. What went wrong?",
        "options": [
          "Umami hardens wine, raising bitterness and astringency while fruit retreats",
          "The wine was too cold",
          "Mushrooms remove alcohol from wine"
        ],
        "answer": 0,
        "why": "Umami is the savoury trap: it makes wine taste harder. Salt, acidity in the dish, ripe fruit, and low tannin defuse it."
      },
      {
        "q": "For dessert, what is the governing rule?",
        "options": [
          "Always pour a dry red",
          "The wine must be sweeter than the dish, with acidity to stay fresh",
          "Sweetness in wine and food must never meet"
        ],
        "answer": 1,
        "why": "Sweet food makes wine taste sourer and thinner, so the wine stands one rung above the dessert, and acidity keeps it alive."
      }
    ],
    "image": "assets/lessons/pairing-principles-l16.jpg"
  },
  "Selling the Pairing": {
    "callout": {
      "label": "Worth knowing",
      "text": "Pairing sells best as a choice, not a verdict. Read the dish, offer two honest options at two prices, one sentence each, and let the guest decide."
    },
    "minutes": 5,
    "sections": [
      {
        "heading": "Read, then narrow",
        "paragraphs": [
          "Everything in this course converges on one moment: a guest, a menu, and a decision. Read the dish for fat, acid, salt, sweetness, heat, umami, and weight. Find the dominant element. Then narrow the list to wines whose structure answers it, and stop narrowing when two good options remain. Price belongs in the choice openly, because guests relax when they can see the ladder they are climbing. Confidence is quiet here, because the narrowing has already done the persuasive work for you.",
          "Two options respect the guest. One option feels like instruction; five feel like homework. Two, at different prices, let the guest choose their own level of celebration without embarrassment. Your expertise shows in the narrowing, not in the length of the speech that follows it. Two good options also protect you, since either answer leads to a pairing you believe in."
        ]
      },
      {
        "heading": "One sentence each",
        "paragraphs": [
          "Describe each option in a single sentence: structure, flavour, and fit. Bright and crisp, citrus and herbs, made to cut the richness. Or fuller and silkier, dark fruit and cedar, built for the steak. The pattern mirrors how guests experience wine, and it makes the choice feel easy. Flavour words should be few and vivid, because a guest can hold two images and will drop the rest.",
          "Name the interaction, briefly, because a reason builds trust. Acid against fat. Sweetness against heat. Tannin softened by protein. Then stop talking. Silence after a clear recommendation is not emptiness; it is room for the guest to say yes, and to feel the choice was theirs. The reason matters, but only briefly; a lecture between the guest and their dinner helps nobody."
        ]
      },
      {
        "heading": "The choice that builds trust",
        "paragraphs": [
          "When the pairing works, the guest tastes your judgement, not just the wine. That is how regulars are made: not by the most expensive bottle, but by the recommendation that proved true at the table. Honesty compounds. So does its opposite, which is why fit always outranks margin. Trust earned at one table walks back through the door weeks later, asking for you by name.",
          "Say: “With the short rib, I would offer two: this brighter red to cut the richness, or this fuller one to match it. Which sounds like your evening?” Two options, two prices, one sentence each. That is the whole course, working exactly where it should. That, in the end, is what all seven levers were for."
        ]
      }
    ],
    "takeaways": [
      "Read the dish, narrow to two honest options, and let the guest choose.",
      "One sentence each: structure, flavour, and fit with the food.",
      "Name the interaction briefly, then stop talking and let them decide."
    ],
    "tasteThis": "Pick one dish and write two recommendations at two prices, one sentence each: structure, flavour, fit. Say them aloud until they sound like conversation.",
    "image": "assets/lessons/pairing-principles-l17.jpg",
    "audio": "audio/pairing-principles/pairing-principles-l17.mp3"
  }
};
