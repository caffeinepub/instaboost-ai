// =============================================
// InstaBoost AI - Content Data Maps
// =============================================

export type Niche =
  | "Fashion"
  | "Jewelry"
  | "Travel"
  | "Food"
  | "Beauty"
  | "Fitness"
  | "Business"
  | "Photography"
  | "Home Decor"
  | "Pets"
  | "Tech"
  | "Health & Wellness"
  | "Skincare"
  | "Lifestyle"
  | "Art & Design"
  | "Wedding & Events"
  | "Finance"
  | "Music"
  | "Education"
  | "Coaching";

export const ALL_NICHES = [
  "Fashion",
  "Jewelry",
  "Travel",
  "Food",
  "Beauty",
  "Fitness",
  "Business",
  "Photography",
  "Home Decor",
  "Pets",
  "Tech",
  "Health & Wellness",
  "Skincare",
  "Lifestyle",
  "Art & Design",
  "Wedding & Events",
  "Finance",
  "Music",
  "Education",
  "Coaching",
];

export function detectNicheFromContext(context: string): string {
  const c = context.toLowerCase();
  if (
    /bracelet|ring|necklace|earring|jewel|gold|silver|diamond|gemstone/.test(c)
  )
    return "Jewelry";
  if (/recipe|cook|food|meal|dish|restaurant|eat|bake|chef/.test(c))
    return "Food";
  if (/travel|trip|vacation|adventure|journey|destination|explore/.test(c))
    return "Travel";
  if (/workout|gym|fitness|exercise|train|yoga|pilates/.test(c))
    return "Fitness";
  if (/business|entrepreneur|startup|brand|company|marketing|revenue/.test(c))
    return "Business";
  if (/makeup|beauty|lipstick/.test(c)) return "Beauty";
  if (/outfit|fashion|style|clothes|wardrobe|dress|shirt|ootd/.test(c))
    return "Fashion";
  if (/photo|shoot|photograph|camera|portrait|landscape/.test(c))
    return "Photography";
  if (/home|decor|interior|furniture|room|house|apartment/.test(c))
    return "Home Decor";
  if (/pet|dog|cat|puppy|kitten|animal/.test(c)) return "Pets";
  if (/tech|software|app|code|gadget|device|digital/.test(c)) return "Tech";
  if (/wedding|bride|groom|ceremony|engagement|anniversary/.test(c))
    return "Wedding & Events";
  if (/music|song|artist|album|concert|beat|melody/.test(c)) return "Music";
  if (/finance|invest|money|saving|budget|stock|crypto/.test(c))
    return "Finance";
  if (/coach|mentor|course|training|mindset|motivat/.test(c)) return "Coaching";
  if (/education|learn|teach|school|study|tutorial/.test(c)) return "Education";
  if (/skin|acne|moistur|serum|routine|face|sunscreen|glow/.test(c))
    return "Skincare";
  if (/lifestyle|life|daily|routine|morning|evening/.test(c))
    return "Lifestyle";
  if (/art|design|paint|illustrat|creative|draw/.test(c)) return "Art & Design";
  if (/health|wellness|mental|meditat|nutrition|diet/.test(c))
    return "Health & Wellness";
  return "";
}

// --- CAPTIONS ---
const captionMap: Record<string, string[]> = {
  Product_Luxury_Fashion: [
    "Dressed in silence, speaking in style ✨",
    "Your wardrobe, elevated. Less is always more. 🖤",
    "Luxury isn't a price tag. It's a feeling. And this? Pure feeling.",
  ],
  Product_Luxury_Jewelry: [
    "Elegance that speaks without words ✨",
    "Wear your story. Every piece, a chapter. 💎",
    "Crafted for those who understand that true luxury is timeless.",
  ],
  Product_Aesthetic_Beauty: [
    "Glow different. 🌸",
    "Your skin, but better. Always. ✨",
    "Beauty is a ritual, not a routine. Make it yours.",
  ],
  Product_Professional_Business: [
    "Invest in what moves you forward. 📈",
    "Results speak louder than promises. Here's ours.",
    "Built for those who don't settle. Quality you can feel.",
  ],
  Lifestyle_Emotional_Travel: [
    "Collect moments, not things 🌊",
    "The world is too beautiful to stay in one place. 🗺️",
    "Every journey changes you. This one changed everything.",
  ],
  Lifestyle_Funny_Food: [
    "I followed my heart and it led me to tacos 🌮",
    "Sorry, I'm in a relationship... with food 😂",
    "Calories don't count when you're this happy. Science. 🍕",
  ],
  Reel_Curiosity_Fashion: [
    "Wait until you see the last look... 👀",
    "This styling trick will change your whole wardrobe. For real.",
    "I was today years old when I discovered this combo. 😱",
  ],
  Reel_Funny_Food: [
    'POV: You said "just one bite" 😅',
    "Chef's kiss moment incoming... 😘",
    "This recipe has no right being this good 🤤",
  ],
  Quote_Minimal_Fitness: [
    "Progress. Not perfection. 💪",
    "Your only competition is yesterday's you.",
    "Strong body. Stronger mind.",
  ],
  Quote_Luxury_Business: [
    "Success is a mindset before it's a reality.",
    "Build something you're proud of. The rest follows.",
    "Dream big. Execute bigger. 🔥",
  ],
  Story_Aesthetic_Beauty: [
    "Morning rituals that actually work ✨",
    "Your skincare routine is self-care. Treat it that way. 🌿",
    "Glowing from the inside out — here's how.",
  ],
  Story_Emotional_Travel: [
    "Not all those who wander are lost. Some are just finding themselves 🌍",
    "A story I'll tell forever. 🌅",
    "Some places you visit. Others, you belong to.",
  ],
};

export function getCaptions(
  postType: string,
  mood: string,
  niche: string,
  context?: string,
): string[] {
  const key = `${postType}_${mood}_${niche}`;
  if (captionMap[key]) return captionMap[key];
  // Fallback by mood
  const moodFallbacks: Record<string, string[]> = {
    Luxury: [
      "Crafted for the few who appreciate the extraordinary. ✨",
      "Excellence is a standard, not a goal. 🖤",
      "Where quality meets intention.",
    ],
    Emotional: [
      "Some things just hit different. 💛",
      "Behind every post is a story worth telling.",
      "Feeling everything, all at once. 🌊",
    ],
    Funny: [
      "If you know, you know 😂",
      "No context needed. 😅",
      "This is your sign to laugh today. 😂",
    ],
    Aesthetic: [
      "Clean lines. Clear mind. ✨",
      "Less noise. More beauty. 🌿",
      "Curated with intention. ",
    ],
    Minimal: [
      "Simply put — this is everything.",
      "Nothing more. Nothing less. 🖤",
      "The art of simplicity.",
    ],
    Professional: [
      "Built with purpose. Delivered with precision.",
      "Excellence in every detail.",
      "Your goals, our commitment.",
    ],
  };
  if (context) {
    const desc = context.trim();
    const contextTemplates: Record<string, string[]> = {
      Luxury: [
        `Crafted to perfection — ${desc} ✨`,
        "This is what luxury looks like. 🖤",
        "Some things just speak for themselves. This is one of them.",
      ],
      Emotional: [
        `There's a story behind ${desc} 💛`,
        "Some moments you just have to share. 🌊",
        `Feeling everything about ${desc}. Every single bit.`,
      ],
      Funny: [
        `I said what I said — ${desc} 😂`,
        "No one asked but here we are 😅",
        "This is your sign to smile today. 😂",
      ],
      Aesthetic: [
        "Clean. Intentional. Beautiful. ✨",
        `Less noise. More ${desc} 🌿`,
        `Curated with intention — ${desc}`,
      ],
      Minimal: [
        `${desc}. Nothing more. Nothing less. 🖤`,
        `Simply — ${desc}`,
        `The art of ${desc}.`,
      ],
      Professional: [
        `Presenting ${desc} — built with purpose and precision.`,
        `Excellence in every detail. ${desc}.`,
        `${desc} — your goals, our commitment.`,
      ],
    };
    if (contextTemplates[mood]) return contextTemplates[mood];
  }
  return (
    moodFallbacks[mood] || [
      "Creating something beautiful every day ✨",
      "Passionate about what we do 🔥",
      "Quality you can feel, results you can see.",
    ]
  );
}

// --- HASHTAGS ---
const hashtagMap: Record<
  string,
  { trending: string[]; lowCompetition: string[]; viral: string[] }
> = {
  Fashion: {
    trending: [
      "#fashion",
      "#style",
      "#ootd",
      "#fashionista",
      "#trending",
      "#streetstyle",
      "#fashionweek",
      "#outfitoftheday",
      "#instafashion",
    ],
    lowCompetition: [
      "#boutiquestyle",
      "#consciousfashion",
      "#slowfashion",
      "#capsulewardrobe",
      "#sustainablestyle",
      "#minimalfashion",
      "#curateddressing",
      "#wardrobeinspo",
    ],
    viral: [
      "#fashionreels",
      "#styleinspo",
      "#outfitcheck",
      "#fashiontiktok",
      "#aestheticfashion",
      "#luxuryfashion",
      "#streetwear",
      "#fitcheck",
    ],
  },
  Jewelry: {
    trending: [
      "#jewelry",
      "#jewellery",
      "#handmadejewelry",
      "#gold",
      "#silver",
      "#accessories",
      "#rings",
      "#necklace",
      "#bracelet",
    ],
    lowCompetition: [
      "#artisanjewelry",
      "#wearableart",
      "#jewelrydesigner",
      "#handcraftedjewelry",
      "#uniquejewelry",
      "#finejewelry",
      "#estatejewelry",
    ],
    viral: [
      "#jewelrylover",
      "#jewelryreels",
      "#ringtok",
      "#jewelryaddict",
      "#goldring",
      "#luxuryjewelry",
      "#jewelryofinstagram",
    ],
  },
  Travel: {
    trending: [
      "#travel",
      "#wanderlust",
      "#travelgram",
      "#explore",
      "#adventure",
      "#traveling",
      "#vacation",
      "#travelblogger",
      "#travelphotography",
    ],
    lowCompetition: [
      "#solotravel",
      "#budgettravel",
      "#travelcouple",
      "#familytravel",
      "#slowtravel",
      "#offbeattravel",
      "#hiddengems",
    ],
    viral: [
      "#travelreels",
      "#travelinspo",
      "#travelvibes",
      "#paradisefound",
      "#naturephotography",
      "#sunsetvibes",
      "#travelgoals",
    ],
  },
  Food: {
    trending: [
      "#food",
      "#foodie",
      "#foodphotography",
      "#instafood",
      "#yummy",
      "#delicious",
      "#foodblogger",
      "#recipe",
      "#cooking",
    ],
    lowCompetition: [
      "#homecooking",
      "#mealprep",
      "#plantbased",
      "#foodartist",
      "#farmtotable",
      "#foodstyling",
      "#cheflife",
    ],
    viral: [
      "#foodreels",
      "#mukbang",
      "#foodtok",
      "#satisfying",
      "#foodasmr",
      "#cookingvideo",
      "#tasty",
      "#foodofinsta",
    ],
  },
  Beauty: {
    trending: [
      "#beauty",
      "#makeup",
      "#skincare",
      "#glam",
      "#makeuplover",
      "#beautytips",
      "#glowup",
      "#skincareroutine",
      "#makeuptutorial",
    ],
    lowCompetition: [
      "#cleanbeauty",
      "#naturalmakeup",
      "#skincareobsessed",
      "#beautyrituals",
      "#glassskin",
      "#nofilterbeauty",
      "#selfcare",
    ],
    viral: [
      "#beautyreels",
      "#makeuptransformation",
      "#grwm",
      "#skincaretok",
      "#makeuphacks",
      "#glowingskin",
      "#beautytok",
    ],
  },
  Fitness: {
    trending: [
      "#fitness",
      "#gym",
      "#workout",
      "#fitlife",
      "#fit",
      "#health",
      "#motivation",
      "#bodybuilding",
      "#personaltrainer",
    ],
    lowCompetition: [
      "#homeworkout",
      "#mindfulmovement",
      "#functionalfitness",
      "#pilateslife",
      "#yogaeveryday",
      "#strengthtraining",
      "#recoverymode",
    ],
    viral: [
      "#fitnessreels",
      "#gymmotivation",
      "#workoutvideo",
      "#transformationtuesday",
      "#fitcheck",
      "#fitnessjourney",
      "#gains",
    ],
  },
  Business: {
    trending: [
      "#business",
      "#entrepreneur",
      "#success",
      "#motivation",
      "#startup",
      "#hustle",
      "#smallbusiness",
      "#marketing",
      "#mindset",
    ],
    lowCompetition: [
      "#womeninbusiness",
      "#sidehustle",
      "#passiveincome",
      "#personalbranding",
      "#contentcreator",
      "#digitalmarketing",
      "#freelancer",
    ],
    viral: [
      "#businesstips",
      "#entrepreneurlife",
      "#businessreels",
      "#growthmindset",
      "#moneymindset",
      "#buildyourbrand",
      "#onlinebusiness",
    ],
  },
  Photography: {
    trending: [
      "#photography",
      "#photographer",
      "#photooftheday",
      "#photo",
      "#photoshoot",
      "#portraitphotography",
      "#naturephotography",
      "#landscapephotography",
      "#streetphotography",
    ],
    lowCompetition: [
      "#filmphotography",
      "#analogphotography",
      "#goldenhourphotography",
      "#moodyphotography",
      "#minimalphotography",
      "#documentaryphotography",
    ],
    viral: [
      "#photographyreels",
      "#photoinspiration",
      "#cameratok",
      "#photographylovers",
      "#shotoniphone",
      "#photographytips",
      "#lightroom",
    ],
  },
  "Home Decor": {
    trending: [
      "#homedecor",
      "#interiordesign",
      "#homedesign",
      "#interior",
      "#homestyle",
      "#decorating",
      "#homeinspo",
      "#livingroom",
      "#bedroom",
    ],
    lowCompetition: [
      "#sustainabledecor",
      "#minimalhome",
      "#boholiving",
      "#vintagedecor",
      "#diyhomedecor",
      "#scandinaviandesign",
      "#cozyinterior",
    ],
    viral: [
      "#homedecorideas",
      "#roommakeover",
      "#hometour",
      "#interiordecor",
      "#decorinspo",
      "#hometiktok",
      "#interiorstyling",
    ],
  },
  Pets: {
    trending: [
      "#pets",
      "#dog",
      "#cat",
      "#puppy",
      "#kitten",
      "#dogsofinstagram",
      "#catsofinstagram",
      "#petlover",
      "#animals",
    ],
    lowCompetition: [
      "#rescuedog",
      "#adoptdontshop",
      "#petcare",
      "#dogmom",
      "#catmom",
      "#petphotography",
      "#funnyanimals",
    ],
    viral: [
      "#petreels",
      "#dogtok",
      "#cattok",
      "#petsofinstagram",
      "#cuteanimals",
      "#funnypets",
      "#doglife",
    ],
  },
  Tech: {
    trending: [
      "#tech",
      "#technology",
      "#gadgets",
      "#smartphone",
      "#innovation",
      "#coding",
      "#software",
      "#ai",
      "#programming",
    ],
    lowCompetition: [
      "#techreview",
      "#techenthusiast",
      "#buildinpublic",
      "#techstartup",
      "#softwaredevelopment",
      "#devlife",
      "#techcommunity",
    ],
    viral: [
      "#techreels",
      "#techhacks",
      "#techtips",
      "#techunboxing",
      "#gadgetreview",
      "#technologytrends",
      "#techinnovation",
    ],
  },
  "Health & Wellness": {
    trending: [
      "#health",
      "#wellness",
      "#healthy",
      "#selfcare",
      "#mentalhealth",
      "#mindfulness",
      "#healthylifestyle",
      "#wellbeing",
      "#nutrition",
    ],
    lowCompetition: [
      "#holistichealth",
      "#functionalnutrition",
      "#mindbodysoul",
      "#wellnessblogger",
      "#healthcoach",
      "#mentalwellness",
      "#healingenergy",
    ],
    viral: [
      "#wellnessreels",
      "#healthtips",
      "#selfcarereels",
      "#mentalhealthmatters",
      "#wellnessjourney",
      "#healthymindset",
      "#wellnesstok",
    ],
  },
  Skincare: {
    trending: [
      "#skincare",
      "#skincareRoutine",
      "#glowingskin",
      "#skincaretips",
      "#skintok",
      "#skincarecommunity",
      "#acne",
      "#antiaging",
      "#moisturizer",
    ],
    lowCompetition: [
      "#naturalskincare",
      "#cleanbeauty",
      "#koreanskincare",
      "#minimalskincare",
      "#skincareobsessed",
      "#skincareflatlay",
      "#skincareproducts",
    ],
    viral: [
      "#skincarereels",
      "#grwm",
      "#skincaretransformation",
      "#glasskin",
      "#skincareaddict",
      "#serumreview",
      "#skincarechecklist",
    ],
  },
  Lifestyle: {
    trending: [
      "#lifestyle",
      "#dailylife",
      "#lifeisbeautiful",
      "#morningroutine",
      "#dayinthelife",
      "#habits",
      "#mindset",
      "#productivity",
      "#livingmybestlife",
    ],
    lowCompetition: [
      "#intentionalliving",
      "#simpleliving",
      "#slowliving",
      "#mindfullifestyle",
      "#selfimprovement",
      "#positivelifestyle",
      "#balancedlife",
    ],
    viral: [
      "#lifestylereels",
      "#morningvlog",
      "#routinevideo",
      "#dayinmylife",
      "#lifehacks",
      "#lifestyleblogger",
      "#dailyroutine",
    ],
  },
  "Art & Design": {
    trending: [
      "#art",
      "#design",
      "#artwork",
      "#illustration",
      "#artist",
      "#digitalart",
      "#drawing",
      "#painting",
      "#graphicdesign",
    ],
    lowCompetition: [
      "#artprocess",
      "#sketchbook",
      "#conceptart",
      "#procreate",
      "#artjournal",
      "#abstractart",
      "#handlettering",
    ],
    viral: [
      "#artreels",
      "#arttok",
      "#speedpaint",
      "#satisfyingvideo",
      "#arttimelapse",
      "#digitalartist",
      "#designinspiration",
    ],
  },
  "Wedding & Events": {
    trending: [
      "#wedding",
      "#bride",
      "#weddingday",
      "#engaged",
      "#weddingphotography",
      "#weddingdress",
      "#bridesmaids",
      "#weddingdecor",
      "#weddingplanner",
    ],
    lowCompetition: [
      "#intimatewedding",
      "#elopement",
      "#microWedding",
      "#weddinginspo",
      "#weddingstylist",
      "#weddingphotographer",
      "#sustainablewedding",
    ],
    viral: [
      "#weddingreels",
      "#weddingmoments",
      "#bridetobe",
      "#weddingtrends",
      "#weddingtok",
      "#weddingvideo",
      "#weddingvibes",
    ],
  },
  Finance: {
    trending: [
      "#finance",
      "#money",
      "#investing",
      "#personalfinance",
      "#financialfreedom",
      "#invest",
      "#stocks",
      "#crypto",
      "#wealth",
    ],
    lowCompetition: [
      "#financialliteracy",
      "#moneymindset",
      "#budgeting",
      "#debtfree",
      "#frugalliving",
      "#savingmoney",
      "#passiveincome",
    ],
    viral: [
      "#financetok",
      "#moneytips",
      "#investingtips",
      "#financeadvice",
      "#wealthbuilding",
      "#moneyreels",
      "#financialtips",
    ],
  },
  Music: {
    trending: [
      "#music",
      "#musician",
      "#newmusic",
      "#song",
      "#artist",
      "#hiphop",
      "#rnb",
      "#indie",
      "#producer",
    ],
    lowCompetition: [
      "#independentartist",
      "#unsignedartist",
      "#musicproducer",
      "#bedroom producer",
      "#musicianlife",
      "#newartist",
      "#musiccommunity",
    ],
    viral: [
      "#musicreels",
      "#musictok",
      "#newmusicfriday",
      "#musicvideo",
      "#livemusic",
      "#songwriting",
      "#musicproduction",
    ],
  },
  Education: {
    trending: [
      "#education",
      "#learning",
      "#teaching",
      "#teacher",
      "#students",
      "#school",
      "#study",
      "#knowledge",
      "#elearning",
    ],
    lowCompetition: [
      "#edtech",
      "#onlinelearning",
      "#microlearning",
      "#selflearning",
      "#educationmatters",
      "#teachersofinstagram",
      "#studytips",
    ],
    viral: [
      "#educationreels",
      "#learnontiktok",
      "#didyouknow",
      "#learnsomethingnew",
      "#factsoflife",
      "#educationtok",
      "#studyhabits",
    ],
  },
  Coaching: {
    trending: [
      "#coaching",
      "#coach",
      "#lifeCoach",
      "#mindset",
      "#motivation",
      "#personaldevelopment",
      "#growthmindset",
      "#transformation",
      "#success",
    ],
    lowCompetition: [
      "#businesscoach",
      "#healthcoach",
      "#executivecoach",
      "#mindsetcoach",
      "#coachinglife",
      "#onlinecoach",
      "#coachingbusiness",
    ],
    viral: [
      "#coachingreels",
      "#mindsetshift",
      "#motivationreels",
      "#coachtips",
      "#transformationTuesday",
      "#lifecoaching",
      "#coachingadvice",
    ],
  },
};

export function getHashtags(
  niche: string,
  _postType: string,
  _location: string,
  context?: string,
) {
  if (context) {
    const detected = detectNicheFromContext(context);
    const resolvedNiche = detected && !hashtagMap[niche] ? detected : niche;
    const data = hashtagMap[resolvedNiche] || hashtagMap.Fashion;
    return {
      trending: data.trending,
      lowCompetition: data.lowCompetition,
      viral: data.viral,
    };
  }
  const data = hashtagMap[niche] || hashtagMap.Fashion;
  return {
    trending: data.trending,
    lowCompetition: data.lowCompetition,
    viral: data.viral,
  };
}

// --- REEL HOOKS ---
const reelHookMap: Record<string, string[]> = {
  Product_Curiosity: [
    "Wait until you see what arrived today... 👀",
    "I can't believe this is real. Watch till the end.",
    "This is the product review nobody asked for but everyone needed.",
    "The moment I saw this, I knew everything would change.",
    "You're not ready for what's in this box. 📦",
  ],
  Product_Luxury: [
    "This is what $0 feels like when you know how to style it. ✨",
    "Some things just speak for themselves. 🖤",
    "The unboxing that broke the internet. Almost.",
    "Not for everyone. But made for you.",
    "This is the standard. Everything else is noise.",
  ],
  Story_Emotional: [
    "This story changed how I see everything.",
    "I almost didn't share this. But you need to hear it. 💛",
    "Three years ago, I had nothing. Now watch this.",
    "This is the reel I wish someone made for me.",
    "I'm not crying. You're crying. 😭",
  ],
  Tutorial_Shock: [
    "I can't believe this actually works 😱",
    "Stop what you're doing. This tutorial changes EVERYTHING.",
    "Nobody tells you this hack exists. Until now.",
    "This is illegal. (It's not, but it should be for how good it is)",
    "The hack that professionals don't want you to know. 🤫",
  ],
  Tutorial_Curiosity: [
    "The step everyone skips — and why it matters.",
    "Watch carefully. Most people miss this.",
    "This 30-second trick will save you hours.",
    "I've been doing this wrong for years. Have you?",
    "The tutorial you've been waiting for. No fluff. Just results.",
  ],
  Trend_Funny: [
    "POV: You tried the trend and this happened 😅",
    "When the trend hits different at 2am 😂",
    "I said what I said. Watch me prove it. 😂",
    "Nobody expected this. Including me.",
    "This trend found me. I had no choice. 😅",
  ],
  Trend_Curiosity: [
    "Stop scrolling if you love this aesthetic.",
    "This trend is taking over. Are you part of it yet?",
    "Everyone's doing this. Here's why it works.",
    "The trend report nobody asked for — but here we are.",
    "This blew up overnight. Let me show you why.",
  ],
};

export function getReelHooks(
  reelType: string,
  tone: string,
  context?: string,
): string[] {
  const key = `${reelType}_${tone}`;
  if (reelHookMap[key]) return reelHookMap[key];
  if (context) {
    const desc = context.trim();
    return [
      `Stop scrolling if you want to see ${desc} 👀`,
      `Wait until you see what I did with ${desc}...`,
      `This changed everything for me — ${desc}`,
      "You need to see this before you scroll away. Trust me.",
      `The ${desc} content nobody else is making. Until now.`,
    ];
  }
  return [
    "Stop scrolling. This is the one. 👀",
    "You're not ready for this. Just watch.",
    "This changes everything. No exaggeration.",
    "The reel everyone's talking about. Now you'll know why.",
    "Watch to the end. Trust the process.",
  ];
}

// --- CONTENT IDEAS ---
const contentIdeaMap: Record<string, Record<string, string[]>> = {
  Fashion: {
    Post: [
      "How to style one piece 5 different ways",
      "My wardrobe essentials for every season",
      "Capsule wardrobe challenge: 30 outfits from 10 pieces",
      "Fashion myths that are holding you back",
      "How to shop sustainably without breaking the bank",
      "Before & after: wardrobe declutter transformation",
      "Color theory for your wardrobe — what actually works",
      "The pieces every fashion lover needs right now",
    ],
    Reel: [
      "3 ways to style this outfit (30 seconds)",
      "Get ready with me: work edition",
      "Thrift store haul — what I found vs. what I kept",
      "Outfit transitions to trending audio",
      "Day to night outfit transformation",
      "What I actually wear vs. what I post",
      "Fashion fails that turned into wins",
      "Month-long outfit challenge recap",
    ],
    Story: [
      "Poll: Which outfit should I wear today?",
      "This or that: two outfit options",
      "Behind the scenes of a photoshoot",
      "Ask me anything about fashion",
      "Share your OOTD using my template",
      "Rate my outfit 1-10",
      "What's in my fashion must-haves kit",
      "Countdown to a new collection drop",
    ],
  },
  Food: {
    Post: [
      "My top 5 recipes I make every week",
      "30-minute meals that actually taste amazing",
      "Grocery haul: what I bought and what I'll make",
      "The recipe my followers always ask about",
      "Kitchen tools that changed my cooking game",
      "Budget-friendly meals for the week",
      "Seasonal ingredients to use right now",
      "My grandmother's recipe + my twist on it",
    ],
    Reel: [
      "Satisfying cooking process — no talking needed",
      "What I eat in a day (real version)",
      "Recipe in 60 seconds: [dish name]",
      "The most requested recipe — finally revealed",
      "Kitchen hack that saves me 20 minutes every day",
      "Meal prep Sunday: feed yourself for a week",
      "Restaurant remake: better & cheaper at home",
      "Food styling secrets professionals use",
    ],
    Story: [
      "What's for dinner? Let my followers decide",
      "Rating delivery orders live",
      "Kitchen Q&A: ask me anything",
      "Ingredient countdown: what can you make?",
      "Behind the scenes of this week's recipe",
      "Favorite local restaurants — swipe up",
      "Food photography setup tour",
      "Recipe step-by-step in stories",
    ],
  },
  Business: {
    Post: [
      "Behind the scenes of packaging orders",
      "Day in the life of a small business owner",
      "How I started with $0 and built this",
      "The business mistakes that taught me everything",
      "My revenue streams — complete breakdown",
      "Tools I use to run my business from a laptop",
      "The mindset shift that changed everything",
      "How to price your products (step by step)",
    ],
    Reel: [
      "Small business morning routine",
      "Order packing ASMR",
      "5 business tips in 60 seconds",
      "How I went from 0 to [X] followers in 30 days",
      "A day in my life as a business owner",
      "The process behind one product from start to finish",
      "Business lessons nobody tells you until it's too late",
      "Entrepreneur realities: the honest version",
    ],
    Story: [
      "Behind the scenes of a busy week",
      "Ask me anything about entrepreneurship",
      "New product launch countdown",
      "Celebrate a business milestone with followers",
      "What I'm working on this week",
      "Poll: what content do you want more of?",
      "Share your business journey using my template",
      "Customer spotlight: real results, real people",
    ],
  },
};

export function getContentIdeas(
  niche: string,
  contentType: string,
  context?: string,
): string[] {
  if (context) {
    const detected = detectNicheFromContext(context);
    if (detected && contentIdeaMap[detected]?.[contentType])
      return contentIdeaMap[detected][contentType];
  }
  const nicheMap = contentIdeaMap[niche];
  if (nicheMap?.[contentType]) return nicheMap[contentType];
  if (context) {
    const desc = context.trim();
    return [
      `Behind the scenes of ${desc}`,
      `How I created ${desc} — full process`,
      `Top 5 tips related to ${desc}`,
      `Common mistakes when doing ${desc}`,
      `Before and after: ${desc} transformation`,
      `Q&A about ${desc}`,
      `Tools and resources for ${desc}`,
      `My personal story with ${desc}`,
    ];
  }
  return [
    "Share your origin story — why you started",
    "Before & after transformation content",
    "Tutorial: solve a common problem in your niche",
    "A day in the life content",
    "Collaborations with others in your space",
    "Respond to your most common question",
    "Client/customer spotlight feature",
    "Your personal hot takes about your industry",
  ];
}

// --- BIOS ---
const bioMap: Record<string, Record<string, string[]>> = {
  Jewelry: {
    Aesthetic: [
      "✨ Handmade pieces that tell your story | New drops every Friday",
      "Wearable art for the intentional soul 🌿 | Designed with love",
      "💎 Curated jewelry for quiet luxury lovers | Shop link below",
    ],
    Professional: [
      "Fine jewelry crafted for lasting impressions | 10+ years of design excellence",
      "Bespoke & ready-to-wear jewelry | DM for custom pieces 💎",
      "Jeweler & designer | Creating heirlooms since 2015",
    ],
    Fun: [
      "Obsessed with sparkly things ✨ No apologies | New drops drop Fridays!",
      "Your jewelry dealer (the good kind) 💍 | DMs open!",
      "Making you shine one piece at a time 🌟 | Shop below!",
    ],
    Minimal: [
      "Jewelry. Handmade. Yours. ✨",
      "Simple pieces. Lasting impact. | Shop below",
      "Less is more. Always. 🖤 | New arrivals weekly",
    ],
  },
  Fitness: {
    Professional: [
      "Certified PT | Transforming lives one rep at a time 💪 | DM for coaching",
      "Personal Trainer & Nutritionist | Science-based results | Book a session",
      "10+ years in fitness | Helping you build strength & confidence",
    ],
    Fun: [
      "Making gains and memories 💪😂 | Coaching spots open!",
      "Your accountability partner who's also your hype person 🙌",
      "Fitness coach who actually eats carbs 🍕 | Join the team below!",
    ],
    Aesthetic: [
      "Movement as medicine 🌿 | Building strong bodies & calm minds",
      "Strength. Softness. Balance. 💪🌸 | Programs link below",
      "For the girlies who lift AND do yoga 🌊 | Coaching available",
    ],
    Minimal: [
      "Fitness coach. Real results. | Apply below",
      "Move better. Feel better. 💪 | Programs available",
      "Strength & wellness | Coaching spots open",
    ],
  },
  Business: {
    Professional: [
      "CEO & Founder | Helping entrepreneurs build profitable online businesses | Free resources ↓",
      "Business coach | $2M+ in client results | Book your strategy call",
      "Marketing strategist | Growing brands with purpose | Work with me ↓",
    ],
    Fun: [
      "Turning dreams into spreadsheets since 2018 😂 | Business tips daily!",
      "Making business less boring, one post at a time 🎉 | Resources below!",
      "Your favorite business bestie 🤝 | Free training in bio!",
    ],
    Aesthetic: [
      "Building beautiful businesses ✨ | Strategy meets creativity | Resources ↓",
      "Where ambition meets aesthetics 🖤 | CEO & Creative Director",
      "Intentional business. Intentional life. 🌿 | Coaching & courses",
    ],
    Minimal: [
      "Business coach. Real strategies. | Book below",
      "Helping founders grow. | Resources ↓",
      "Strategy. Execution. Results. | Work with me",
    ],
  },
};

export function getBios(
  brandName: string,
  niche: string,
  tone: string,
  context?: string,
): string[] {
  const nicheData = bioMap[niche];
  if (nicheData?.[tone]) {
    return nicheData[tone].map((b) => b.replace("Brand", brandName));
  }
  if (context) {
    const desc = context.trim();
    return [
      `${brandName} ✨ | ${desc} | Follow for inspiration`,
      `Passionate about ${desc.toLowerCase()} | ${niche} creator | New content weekly 🔗`,
      `${brandName} | Here to inspire with ${desc.toLowerCase()} 🌟`,
    ];
  }
  return [
    `${brandName} ✨ | ${niche} lover & creator | New content weekly`,
    `Passionate about ${niche.toLowerCase()} | Sharing daily inspiration | Link below 🔗`,
    `${brandName} | Here to inspire your ${niche.toLowerCase()} journey 🌟`,
  ];
}

// --- VIRAL REEL IDEAS ---
const viralReelMap: Record<string, string[]> = {
  Fashion: [
    "POV: You let me style your entire wardrobe for a week",
    "Packaging my online orders (ASMR style)",
    "Before and after wardrobe transformation — same budget, new looks",
    "Outfit dupes for expensive designer pieces",
    "Closet declutter that went viral for a reason",
    "Thrift haul: $20 challenge that changed my life",
    "Get the look: recreate a celebrity outfit for less",
    "30-day outfit repeat challenge (zero repeats)",
    "GRWM for my biggest event of the year",
    "Fashion rules I broke (and won)",
  ],
  Food: [
    "Cooking an entire week's meals in one day (satisfying compilation)",
    "Making restaurant dishes at home — blind taste test",
    "The 3-ingredient recipe that went viral on TikTok",
    "Midnight snack tier list — rating everything in my fridge",
    "POV: I'm cooking dinner for 10 people in 30 minutes",
    "Epic food transformation: from raw ingredients to final dish",
    "Ugly vs. pretty plating — same recipe, different results",
    "The recipe my followers asked for 1000 times",
    "Food photography behind the scenes — how I make it look that good",
    "Budget challenge: feeding 4 people on $20",
  ],
  Business: [
    "A day packing and shipping 100 orders (real time)",
    "How I made my first $1,000 online — start to finish",
    "Before & after: from broke to [milestone] — my story",
    "Small business startup: $0 investment, real results",
    "Behind the scenes of launching a new product",
    "POV: Running a business from your phone",
    "My morning routine as a 6-figure entrepreneur",
    "Customer unboxing video that made me cry 😭",
    "Responding to my most common business questions",
    "Building my brand from scratch — complete story in 60 seconds",
  ],
};

export function getViralReelIdeas(niche: string, context?: string): string[] {
  if (context) {
    const detected = detectNicheFromContext(context);
    if (detected && viralReelMap[detected]) return viralReelMap[detected];
  }
  if (viralReelMap[niche]) return viralReelMap[niche];
  if (context) {
    const desc = context.trim();
    return [
      `POV: You see ${desc} for the first time 👀`,
      `Transformation: before and after ${desc}`,
      `Creating ${desc} from scratch — full process`,
      `Day in the life working on ${desc}`,
      `5 things nobody tells you about ${desc}`,
      `Behind the scenes: how ${desc} is made`,
      `My honest opinion on ${desc}`,
      `${desc} — the reel everyone needs to see`,
      `How to get started with ${desc}`,
      `Why ${desc} changed everything for me`,
    ];
  }
  return [
    "POV reels showing your behind-the-scenes process",
    "Before and after transformation content",
    "Packaging or creation process ASMR",
    "Day in the life as a [niche] creator",
    "Top 5 tips in 60 seconds",
    "Respond to a viral question in your niche",
    "Challenge or trend with your unique spin",
    "Collaboration with another creator",
    "Your most asked question — finally answered",
    "The story behind why you started",
  ];
}

// --- USERNAMES ---
export function generateUsernames(brandName: string, niche: string): string[] {
  const clean = brandName.toLowerCase().replace(/\s+/g, "");
  const nicheWord = niche.toLowerCase();
  return [
    `${clean}.${nicheWord}`,
    `the${clean}`,
    `${clean}official`,
    `${clean}studio`,
    `${clean}_co`,
    `by${clean}`,
    `${clean}.world`,
    `${clean}creates`,
    `${clean}hq`,
    `${nicheWord}by${clean}`,
  ];
}

// --- POST TIMINGS ---
const timingMap: Record<string, Array<[string, string]>> = {
  "United States": [
    ["Monday", "11:00 AM – 1:00 PM EST"],
    ["Tuesday", "11:00 AM – 2:00 PM EST"],
    ["Wednesday", "10:00 AM – 1:00 PM EST"],
    ["Thursday", "11:00 AM – 12:00 PM EST"],
    ["Friday", "10:00 AM – 12:00 PM EST"],
    ["Saturday", "9:00 AM – 11:00 AM EST"],
    ["Sunday", "10:00 AM – 2:00 PM EST"],
    ["Best Overall", "11:00 AM – 1:00 PM on Weekdays"],
    ["Peak Engagement", "7:00 PM – 9:00 PM (All days)"],
  ],
  "United Kingdom": [
    ["Monday", "11:00 AM – 1:00 PM GMT"],
    ["Tuesday", "10:00 AM – 2:00 PM GMT"],
    ["Wednesday", "11:00 AM – 12:00 PM GMT"],
    ["Thursday", "11:00 AM – 1:00 PM GMT"],
    ["Friday", "10:00 AM – 12:00 PM GMT"],
    ["Saturday", "10:00 AM – 12:00 PM GMT"],
    ["Sunday", "12:00 PM – 2:00 PM GMT"],
    ["Best Overall", "11:00 AM – 1:00 PM on Weekdays"],
    ["Peak Engagement", "7:00 PM – 9:00 PM (All days)"],
  ],
  India: [
    ["Monday", "11:00 AM – 1:00 PM IST"],
    ["Tuesday", "11:00 AM – 2:00 PM IST"],
    ["Wednesday", "10:00 AM – 12:00 PM IST"],
    ["Thursday", "12:00 PM – 2:00 PM IST"],
    ["Friday", "11:00 AM – 1:00 PM IST"],
    ["Saturday", "9:00 AM – 11:00 AM IST"],
    ["Sunday", "1:00 PM – 3:00 PM IST"],
    ["Best Overall", "11:00 AM – 1:00 PM Weekdays IST"],
    ["Peak Engagement", "7:00 PM – 10:00 PM IST"],
  ],
  Australia: [
    ["Monday", "10:00 AM – 12:00 PM AEST"],
    ["Tuesday", "11:00 AM – 1:00 PM AEST"],
    ["Wednesday", "9:00 AM – 11:00 AM AEST"],
    ["Thursday", "11:00 AM – 1:00 PM AEST"],
    ["Friday", "10:00 AM – 12:00 PM AEST"],
    ["Saturday", "9:00 AM – 11:00 AM AEST"],
    ["Sunday", "12:00 PM – 2:00 PM AEST"],
    ["Best Overall", "11:00 AM Tue/Wed/Thu"],
    ["Peak Engagement", "7:00 PM – 9:00 PM (Weekdays)"],
  ],
};

export function getPostTimings(country: string): Array<[string, string]> {
  return (
    timingMap[country] || [
      ["Monday", "11:00 AM – 1:00 PM (Local Time)"],
      ["Tuesday", "11:00 AM – 2:00 PM (Local Time)"],
      ["Wednesday", "10:00 AM – 1:00 PM (Local Time)"],
      ["Thursday", "11:00 AM – 12:00 PM (Local Time)"],
      ["Friday", "10:00 AM – 12:00 PM (Local Time)"],
      ["Saturday", "9:00 AM – 11:00 AM (Local Time)"],
      ["Sunday", "12:00 PM – 2:00 PM (Local Time)"],
      ["Best Overall", "11:00 AM – 1:00 PM on Weekdays"],
      ["Peak Engagement", "7:00 PM – 9:00 PM (All days)"],
    ]
  );
}

// --- ENGAGEMENT COMMENTS ---
const commentMap: Record<string, string[]> = {
  Fashion: [
    "This outfit is everything 😍",
    "Obsessed with this look! Where is this from? 🔥",
    "Love this aesthetic so much ✨",
    "You always nail every style 👏",
    "The fit is immaculate 🖤",
    "This is giving everything it needs to give 💅",
    "Can I steal your wardrobe? Asking for a friend 😂",
    "This is literally my dream outfit 😭",
    "Your style is so iconic ✨",
    "I need the full details on this look! 🙏",
  ],
  Food: [
    "This looks absolutely delicious 😍🍴",
    "I need this recipe ASAP! 🙏",
    "Making this tonight. No choice. 😤",
    "That looks so good I can almost taste it 🤤",
    "You had me at the first photo 😂",
    "Food goals. Seriously. 🔥",
    "Where can I buy this?! 👀",
    "I'm not even hungry but now I am 😅",
    "This is why I follow you ❤️",
    "Chef's kiss 😘👌",
  ],
  Business: [
    "This is so inspiring 🙌",
    "Thank you for always sharing real value 💛",
    "Needed to see this today. Thank you! 🙏",
    "This is exactly what I was looking for 🔥",
    "You're changing lives with this content ✨",
    "Saved for later! This is gold 🌟",
    "The most valuable account I follow 💪",
    "Can you do a longer post about this?",
    "This is the content I come here for every day ❤️",
    "Tag someone who needs to see this! 👇",
  ],
};

export function getEngagementComments(
  niche: string,
  context?: string,
): string[] {
  if (context) {
    const detected = detectNicheFromContext(context);
    if (detected && commentMap[detected]) return commentMap[detected];
  }
  if (commentMap[niche]) return commentMap[niche];
  if (context) {
    const desc = context.trim();
    return [
      `This is amazing — love everything about ${desc} 😍`,
      `Obsessed with ${desc} ✨`,
      "This is the content I needed today!",
      `You just inspired me to try ${desc} 💛`,
      "The quality here is unreal 🔥",
      "Saving this forever 📌",
      "This deserves way more views 👏",
      `Tagging my friend because they'll love this!`,
      "More of this please! 🙏",
      "You never miss! ❤️",
    ];
  }
  return [
    "This looks amazing 😍",
    "Love this so much! ✨",
    "Where can I buy/get this?",
    "This is exactly what I needed today 🙌",
    "Saving this for inspiration 💛",
    "The quality of this content is unreal 🔥",
    "You always deliver. Never disappoints. 👏",
    "Tagging my bestie because she needs to see this!",
    "This is why you're my favorite account ❤️",
    "More of this please! 🙏",
  ];
}

// --- STORY IDEAS ---
const storyIdeaMap: Record<string, string[]> = {
  Fashion: [
    "Poll: Which outfit should I wear to [event]?",
    "Swipe to see my top 5 wardrobe staples",
    "Rate my latest outfit 1–10 in the poll",
    "Behind the scenes: how I plan my outfits for the week",
    "This or that: two very different aesthetics",
    "Ask me anything about personal style",
    "Countdown: New drop in 24 hours 🔥",
    "Share your OOTD using my template",
    "Would you wear this? Yes/No poll",
    "My biggest style mistake (and what I learned)",
  ],
  Food: [
    "Poll: Savory or sweet today?",
    "Behind the scenes of styling this dish",
    "What's in my fridge? (Swipe to see)",
    "Ask me anything about cooking",
    "Rate this dish 1–10",
    "Ingredient of the week spotlight",
    "This or that: two recipes battle",
    "Recipe reveal countdown",
    "Quiz: How well do you know your spices?",
    "Share your kitchen setup using my template",
  ],
  Business: [
    "Poll for audience engagement: Remote work or office?",
    "Behind-the-scenes of my most productive day",
    "Ask-me-anything: business edition 💼",
    "Week in my life as a business owner",
    "Share your biggest win this week!",
    "Countdown to a major announcement",
    "Business lesson of the week (swipe through)",
    "Hot take: [controversial opinion in your niche]",
    "Quiz: What's your entrepreneur personality?",
    "Client spotlight: real results, real people",
  ],
};

export function getStoryIdeas(niche: string, context?: string): string[] {
  if (context) {
    const detected = detectNicheFromContext(context);
    if (detected && storyIdeaMap[detected]) return storyIdeaMap[detected];
  }
  if (storyIdeaMap[niche]) return storyIdeaMap[niche];
  if (context) {
    const desc = context.trim();
    return [
      `Poll: should I post more about ${desc}?`,
      `Behind the scenes of ${desc}`,
      `Swipe through my top tips for ${desc}`,
      `Q&A: ask me anything about ${desc}`,
      `Countdown to my next ${desc} post`,
      `Rate my take on ${desc} 1-10`,
      `This or that related to ${desc}`,
      `The story behind ${desc}`,
      `Day in my life featuring ${desc}`,
      `Quiz: how much do you know about ${desc}?`,
    ];
  }
  return [
    "Poll for audience engagement on a topic you care about",
    "Behind-the-scenes story of your process",
    "Ask-me-anything session",
    "This or that: two versions of something",
    "Countdown to an upcoming launch or event",
    "Share your workspace or setup",
    "Quiz your audience on something fun",
    "Milestone celebration with your community",
    "Day in the life (morning to night)",
    "Swipe-through tips or mini-tutorial",
  ];
}

// --- DM REPLIES ---
const dmReplyMap: Record<string, string[]> = {
  Inquiry: [
    "Hi there! 👋 Thanks so much for reaching out! I'd love to help. This piece is [description] and is available in [sizes/options]. You can shop it directly through the link in my bio. Let me know if you have any other questions! ✨",
    "Hey! So glad you asked 😊 This is one of my personal favorites. It's [material/detail] and it's available now — just tap the link in my bio to grab yours before it sells out! Feel free to DM me any other questions.",
    "Hello! 💛 Thank you for your message. Yes, this item is currently available! You can find all the details and purchase it through the link in my bio. I'm also happy to answer any questions you might have before you order.",
  ],
  Price: [
    "Hi! Great question 😊 This item is priced at [price]. Given the quality and craftsmanship, I believe it's genuinely great value. You can see all pricing and order directly through the link in my bio. Let me know if you need anything else!",
    "Hey there! Thanks for asking. The price is [price] — we also offer [discount/bundle/payment plan] if that helps! Everything is available through the link in my bio. Happy to answer any more questions 💛",
    "Hi! The pricing starts at [price]. We do occasionally run promotions, so I'd recommend following the page and turning on notifications so you never miss a deal! Shop through the bio link whenever you're ready ✨",
  ],
  Collaboration: [
    "Hi! Thank you so much for reaching out — it means a lot! 🙌 I love the idea of collaborating. Could you share more about your vision and what you had in mind? I'd love to explore how we can create something amazing together. Looking forward to your reply! ✨",
    "Hey! Thanks for thinking of me for a collaboration 💛 I'm always open to meaningful partnerships that align with my audience and values. Please send over your media kit or proposal, and I'll get back to you within 48 hours!",
    "Hello! I'd be happy to discuss a potential collaboration 😊 Could you tell me more about your brand, the type of content you're envisioning, and your timeline? The more details you share, the better I can assess the fit. Looking forward to chatting! 🌟",
  ],
};

export function getDMReplies(dmType: string, context?: string): string[] {
  const replies = dmReplyMap[dmType] || dmReplyMap.Inquiry;
  if (context) {
    const desc = context.trim();
    return replies.map((r) =>
      r.replace("[description]", desc).replace("[material/detail]", desc),
    );
  }
  return replies;
}

// --- CTAs ---
const ctaMap: Record<string, Record<string, string[]>> = {
  Fashion: {
    Reel: [
      "Follow for daily style inspiration 👗",
      "Save this for your next outfit planning session 📌",
      "Tag a friend who needs a wardrobe upgrade 👇",
      "Drop a 🖤 if you'd wear this outfit",
      "Shop the look — link in bio ✨",
      "Turn on notifications so you never miss a new look",
      "Share this with someone who loves fashion!",
      "Comment your favorite piece from this look 👇",
    ],
    Post: [
      "Follow for more content like this. 👗",
      "Save this post for later. 📌",
      "Tag someone who needs this in their life. 👇",
      "Shop now — link in bio ✨",
      "Drop a 💬 if you want more outfit ideas",
      "Double tap if you love this aesthetic 🖤",
      "Share this with a fashion lover!",
      "What's your style vibe? Comment below!",
    ],
    Story: [
      "Swipe up to shop 🛍️",
      "Tap the link in bio to see more!",
      "Vote for your favorite look! 👇",
      "Share this story if you love this style!",
      "DM me for styling tips ✨",
    ],
  },
  Business: {
    Reel: [
      "Follow for daily business tips that actually work 🚀",
      "Save this for when you need it most 📌",
      "Tag an entrepreneur who needs to see this 👇",
      "Drop a 🔥 if this helped you today",
      "Comment your biggest business challenge below",
      "Share this with a founder friend!",
      "Turn on notifications — I post strategies weekly",
      "Link in bio for the full breakdown ✨",
    ],
    Post: [
      "Follow for more content like this.",
      "Save this post for later.",
      "Tag someone who needs this.",
      "Link in bio for full resources 🔗",
      "Comment your thoughts below 💬",
      "Share this with your network!",
      "Double tap if this resonates with you",
      "Drop your question below — I reply to every one 👇",
    ],
    Story: [
      "Tap the link in bio to get started!",
      "DM me your biggest challenge ✉️",
      "Share this story with a fellow entrepreneur!",
      "Swipe up for more resources",
      "Vote on the poll! Your opinion matters 🙌",
    ],
  },
};

export function getCTAs(
  niche: string,
  contentType: string,
  context?: string,
): string[] {
  if (context) {
    const detected = detectNicheFromContext(context);
    if (detected && ctaMap[detected]?.[contentType])
      return ctaMap[detected][contentType];
  }
  const nicheData = ctaMap[niche];
  if (nicheData?.[contentType]) return nicheData[contentType];
  if (context) {
    const desc = context.trim();
    return [
      `Follow for more ${desc} content 🔔`,
      `Save this post about ${desc} for later 📌`,
      `Tag someone who loves ${desc}`,
      `Link in bio for more ${desc} 🔗`,
      `Share this ${desc} post with your friends!`,
      `Turn on notifications for more ${desc} updates`,
      `Drop a comment — what do you think about ${desc}? 💬`,
      `Double tap if you love ${desc} ❤️`,
    ];
  }
  return [
    "Follow for more content like this.",
    "Save this post for later. 📌",
    "Tag someone who needs this.",
    "Link in bio for more! 🔗",
    "Share this with someone who'd find it valuable!",
    "Turn on notifications so you never miss a post 🔔",
    "Drop a comment below — I read every one 💬",
    "Double tap if this resonated with you ❤️",
  ];
}
