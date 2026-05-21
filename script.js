"use strict";

// ─── DOM Elements ─────────────────────────────────────────────
const chat          = document.getElementById("chat");
const msgInput      = document.getElementById("msgInput");
const sendBtn       = document.getElementById("sendBtn");
const menuToggle    = document.getElementById("menuToggle");
const sidebar       = document.getElementById("sidebar");
const sideOverlay   = document.getElementById("sideOverlay");
const sideClose     = document.getElementById("sideClose");
const modeBadge     = document.getElementById("modeBadge");
const chartBars     = document.getElementById("chartBars");
const chartDays     = document.getElementById("chartDays");
const recentSection = document.getElementById("recentSection");
const recentList    = document.getElementById("recentList");

const sbWords    = document.getElementById("sbWords");
const sbStreak   = document.getElementById("sbStreak");
const sbLevel    = document.getElementById("sbLevel");
const sbCategory = document.getElementById("sbCategory");

const statToday  = document.getElementById("statToday");
const statStreak = document.getElementById("statStreak");
const statTotal  = document.getElementById("statTotal");
const statLevel  = document.getElementById("statLevel");

// ─── Word Categories ──────────────────────────────────────────
const CATEGORIES = [
  { id:"all", icon:"🌐", name:"Ընդհանուր", nameEn:"All", desc:"Բոլոր թեմաները", words:null },

 {
  id:"food", icon:"🍎", name:"Սնունդ", nameEn:"Food", desc:"Կերակուր, ըմպելիք, միրգ, բանջարեղեն",
  words:{
    easy:[
      "apple","bread","milk","water","tea","egg","rice","soup","cake","fish",
      "meat","juice","sugar","salt","butter","cheese","pizza","salad","coffee",
      "banana","orange","grape","pear","peach","plum","carrot","potato","onion","honey",
      "chicken","tomato","cookie","ice cream","sausage","lemonade","burger",
      "hot dog","corn","beans","waffle","toast","jam","jelly","pie","watermelon","strawberry","coconut",
      "mango","kiwi","cherry","apricot","cabbage","lettuce","pepper",
      "cucumber","shrimp","noodle","cupcake","lemon"
    ],

    middle:[
      "vegetable","sandwich","breakfast","dessert","restaurant","kitchen","ingredient","chocolate",
      "mushroom","avocado","noodles","yogurt","vinegar","cinnamon",
      "blueberry","raspberry","pineapple","watermelon","broccoli","spinach","mayonnaise","mustard",
      "cheesecake","croissant","lasagna","omelet","seafood","spaghetti","biscuit",
      "smoothie","hamburger","milkshake","soup","apple pie","grilled salmon","sushi","mozzarella","parmesan","espresso","cappuccino","latte","macaroni",
      "dumpling","meatball","barbecue","rosemary","parsley","mint","hazelnut","pistachio","soy sauce",
      "ketchup","pumpkin","zucchini","cauliflower","beetroot","asparagus"
    ],

    hard:[
      "cuisine","appetizer","marmalade","confectionery","pasteurization","fermentation","caramelization","seasoning",
      "nutrition","calorie","protein","carbohydrate","antioxidant","dehydration",
      "micronutrient","macronutrient","fortification","bioavailability","probiotic","antimicrobial","hydrolysis","culinary",
      "gnocchi","tempura","risotto","sourdough","crystallization",
      "decarbonation","acidification","sterilization","biodegradable","nutritional","gluten-free","sustainability",
      "metabolism","photosynthesis","flavoring","succulence"
    ]
  }
},

 {
  id:"travel", icon:"✈️", name:"Ճամփորդություն", nameEn:"Travel", desc:"Ճանապարհ, երկիր, տեղ",
  words:{
    easy:[
      "map","road","city","bus","car","train","trip","boat","plane",
      "beach","river","mountain","bridge","ticket","bag","walk","tour","camp",
      "taxi","station","route","guide","photo","stay","tourist","ride",
      "street","forest","lake","village","bicycle","subway","travel",
      "journey","tower","museum","island","country","driver","traveler","camera","tent","sunrise","sunset","waterfall","valley","cliff","desert",
      "parking","crossroad","sidewalk","highway","airplane","window","gate"
    ],

    middle:[
      "airport","passport","luggage","adventure","destination","journey","sightseeing","souvenir","guidebook","reservation",
      "accommodation","departure","arrival","currency","timezone","transfer","exploration",
      "visa","terminal","delay","transport","cruise","excursion","suitcase","compass","voyage","airline","runway",
      "captain","railway","checkpoint","travel agency","booking","passport control",
      "tourism","campfire","hiking","trekking","monument","cathedral","architecture",
      "admission","balcony","harbor","migration","safari","campsite","navigation system","railroad"
    ],

    hard:[
      "immigration","hospitality","transportation","archaeological","heritage",
      "pilgrimage","ecotourism","sustainability","jurisdiction","globalization","logistics",
      "cartography","urbanization","intercultural","transcontinental","geopolitical","aeronautics","mobility",
      "aviation","mountaineering","intercontinental","multinational","civilization",
      "airspace","expatriate","colonization","maritime","topography","altitude","longitude","latitude",
      "hemisphere","internationalization","cultural diversity","anthropology",
      "geography","environmentalist","nomadic","biodiversity",
      "interregional","microclimate","geolocation","cartographer"
    ]
  }
},

  {
    id:"home", icon:"🏠", name:"Տուն", nameEn:"Home", desc:"Կահույք, սենյակ, տեխնիկա",
    words:{
      easy:[
        "door","window","chair","table","bed","room","wall","lamp","roof",
        "key","garden","shelf","sink","sofa","clock","plate",
        "desk","drawer","mirror","carpet","closet","handle","mat"
      ],
      middle:[
        "kitchen","bedroom","bathroom","furniture","curtain","ceiling","basement","balcony","fireplace",
        "wardrobe","doorbell","staircase","entrance","corridor","appliance","mattress","pillow","blanket","decoration",
        "lighting","dishwasher","microwave","freezer","heater","interior","renovation","ventilation"
      ],
      hard:[
        "architecture","insulation","plumbing","electricity","refurbishment",
        "construction","landscaping","sustainability","automation","surveillance","chimney",
        "structural","residential"
      ]
    }
  },

  {
    id:"nature", icon:"🌿", name:"Բնություն", nameEn:"Nature", desc:"Կենդանիներ, բույսեր",
    words:{
      easy:[
        "sun","moon","star","tree","flower","bird","fish","cat","dog","rain",
        "snow","wind","cloud","grass","leaf","seed","stone","lake","sea","sky",
        "hill","valley","field","path","sand","ice","storm","fog",
      ],
      middle:[
        "forest","jungle","desert","volcano","waterfall","butterfly","elephant","dolphin","ecosystem",
        "climate","weather","thunder","lightning","rainbow","ocean","wildlife",
        "species","predator","cliff","canyon","tornado","hurricane"
      ],
      hard:[
        "biodiversity","photosynthesis","atmosphere","evaporation","precipitation","ecosystem","geology","paleontology","evolution",
        "deforestation","metamorphosis","pollination","symbiosis",
        "hydrosphere","lithosphere","anthropogenic","ecological","biogeochemical",
      ]
    }
  },

  {
    id:"tech", icon:"💻", name:"Տեխնոլոգիա", nameEn:"Technology", desc:"Համակարգիչ, ինտերնետ",
    words:{
      easy:[
        "screen","data","mouse","code","link","game","app","chip","byte","open","type","edit",
        "click","drag","zoom","print","upload","install","delete","restart"
      ],
      middle:[
        "computer","internet","hardware","keyboard","password","network","database",
        "programming","algorithm","interface","download","wireless","processor","monitor",
      ],
      hard:[
        "cybersecurity","cryptocurrency","microprocessor","nanotechnology","virtualization","authentication","encryption",
        "bandwidth","visualization","implementation","optimization","computational","semiconductor","automation","digitalization",
        "scalability","deep learning",
      ]
    }
  },

  {
    id:"body", icon:"💪", name:"Մարմին եւ Առողջություն", nameEn:"Body", desc:"Մարմնի մասեր, սպորտ",
    words:{
      easy:[
        "eye","ear","hand","leg","nose","hair",
        "skin","bone","heart","lung","tooth","neck","knee","lip","chin","thumb",
        "finger","toe","nerve","vein","elbow","wrist","ankle",
      ],
      middle:[
        "muscle","shoulder","vitamin","doctor","medicine","therapy",
        "nutrition","blood","disease","symptom","recovery","breathing","heartbeat","pressure",
        "digestion","circulation","immune system","hydration","calcium","injury","healing","treatment"
      ],
      hard:[
        "cardiovascular","metabolism","immunology","neuroscience","rehabilitation","physiology","biochemistry","pharmaceutical","vaccination",
        "orthopedics","psychology","psychiatry","dermatology","oncology","biomechanics","pharmacology","anatomy","cardiology","genetics",
      ]
    }
  },

  {
    id:"feelings", icon:"❤️", name:"Զգացմունքներ", nameEn:"Feelings", desc:"Հույզեր, բնավորություն",
    words:{
      easy:[
        "sad","angry","scared","love","hate","calm","shy",
        "brave","proud","joy","hope","fear","pain","hurt","mad",
        "tired","bored","excited","relaxed","afraid","friendly","lazy","weak",
      ],
      middle:[
        "excited","nervous","curious","grateful","lonely","confused","confident","surprised","anxious",
        "peaceful","emotional","sensitive","optimistic","generous","cheerful",
        "motivated","discouraged","hopeful","inspired","proud",
      ],
      hard:[
        "melancholy","nostalgia","vulnerability","resilience","perseverance","determination",
        "disillusionment","frustration","apprehension","contentment","serenity","gratification",
      ]
    }
  }
];

// ─── Rarity Config ────────────────────────────────────────────
const RARITIES = [
  { id:"common",    icon:"⚪", name:"COMMON",    nameHy:"Սովորական",  subtitle:"Ոճը հասանելի է", accentColor:"#3d6e5a", unlockAt:0,  reqText:"Հասանելի է" },
  { id:"rare",      icon:"🔵", name:"RARE",      nameHy:"Հազվագյուտ", subtitle:"Ոճը հասանելի է", accentColor:"#00c9b1", unlockAt:5,  reqText:"5 բառ սովորելուց հետո" },
  { id:"epic",      icon:"🟣", name:"EPIC",      nameHy:"Էպիկ",       subtitle:"Ոճը հասանելի է", accentColor:"#e040fb", unlockAt:15, reqText:"15 բառ սովորելուց հետո" },
  { id:"legendary", icon:"🟡", name:"LEGENDARY", nameHy:"Լեգենդար",   subtitle:"Ոճը հասանելի է", accentColor:"#d4a017", unlockAt:30, reqText:"30 բառ սովորելուց հետո" },
  { id:"aurora",    icon:"🌈", name:"AURORA",    nameHy:"Ավրորա",     subtitle:"Ոճը հասանելի է", accentColor:"#a78bfa", unlockAt:65, reqText:"65 բառ սովորելուց հետո" },
  { id:"obsidian",  icon:"⬛", name:"OBSIDIAN",  nameHy:"Օբսիդիան",   subtitle:"Ոճը հասանելի է", accentColor:"#ef4444", unlockAt:75, reqText:"75 բառ սովորելուց հետո" }
];

// ─── App State ────────────────────────────────────────────────
let learnedToday     = 0;
let learnedTotal     = 0;
let streak           = 1;
let currentRarity    = "common";
let unlockedRarities = new Set(["common"]);
let recentWords      = [];
let weekData         = [0,0,0,0,0,0,0];
let currentMode      = null;
let level            = "easy";
let currentCategory  = "all";

let fcDeck     = [];
let fcIndex    = 0;
let fcCorrect  = 0;
let fcWrong    = 0;
let fcTotal    = 0;
let fcAnswered = false;

let gramTask      = null;
let gameWord      = null;
let gameScore     = 0;
let gameLives     = 3;
let gameDirection = null;
let isLoading     = false;

const LS_KEY = "engbot_state_v2";

function saveState() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      learnedToday, learnedTotal, streak, currentRarity,
      unlockedRarities: [...unlockedRarities],
      recentWords, weekData, level, currentCategory,
      savedDate: new Date().toDateString()
    }));
  } catch(e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (s.savedDate !== today) {
      const wd = s.weekData || [0,0,0,0,0,0,0];
      wd.shift(); wd.push(0);
      s.weekData = wd; s.learnedToday = 0;
      s.streak = (s.savedDate === yesterday) ? (s.streak||1)+1 : 1;
    }
    learnedToday     = s.learnedToday    ?? 0;
    learnedTotal     = s.learnedTotal    ?? 0;
    streak           = s.streak          ?? 1;
    currentRarity    = s.currentRarity   ?? "common";
    unlockedRarities = new Set(s.unlockedRarities ?? ["common"]);
    recentWords      = s.recentWords     ?? [];
    weekData         = s.weekData        ?? [0,0,0,0,0,0,0];
    level            = s.level           ?? "easy";
    currentCategory  = s.currentCategory ?? "all";
  } catch(e) {}
}

const levelNames = { easy:"Հեշտ", middle:"Միջին", hard:"Բարդ" };

const GRAMMAR = {
  easy: [
    {q:"He ___ to school.", opts:["go","goes","going"], ans:1, exp:"He → goes"},
    {q:"I ___ football.", opts:["play","plays","playing"], ans:0, exp:"I → play"},
    {q:"She ___ coffee every morning.", opts:["drink","drinks","drinking"], ans:1, exp:"She → drinks"},
    {q:"We ___ in Yerevan.", opts:["live","lives","living"], ans:0, exp:"We → live"},
    {q:"They ___ TV at night.", opts:["watch","watches","watching"], ans:0, exp:"They → watch"},
    {q:"It ___ fast.", opts:["run","runs","running"], ans:1, exp:"It → runs"},
    {q:"I ___ my homework.", opts:["do","does","doing"], ans:0, exp:"I → do"},
    {q:"He ___ a car.", opts:["have","has","having"], ans:1, exp:"He → has"},
    {q:"You ___ English.", opts:["speak","speaks","speaking"], ans:0, exp:"You → speak"},
    {q:"She ___ music.", opts:["like","likes","liking"], ans:1, exp:"She → likes"},
    {q:"We ___ to school.", opts:["go","goes","going"], ans:0, exp:"We → go"},
    {q:"He ___ lunch at 1 PM.", opts:["eat","eats","eating"], ans:1, exp:"He → eats"},
    {q:"They ___ soccer.", opts:["play","plays","playing"], ans:0, exp:"They → play"},
    {q:"I ___ water.", opts:["drink","drinks","drinking"], ans:0, exp:"I → drink"},
    {q:"She ___ books.", opts:["read","reads","reading"], ans:1, exp:"She → reads"},
    {q:"He ___ very tall.", opts:["am","is","are"], ans:1, exp:"He → is"},
    {q:"I ___ happy.", opts:["am","is","are"], ans:0, exp:"I → am"},
    {q:"They ___ students.", opts:["am","is","are"], ans:2, exp:"They → are"},
    {q:"We ___ friends.", opts:["am","is","are"], ans:2, exp:"We → are"},
    {q:"She ___ my sister.", opts:["am","is","are"], ans:1, exp:"She → is"},
    {q:"I ___ a teacher.", opts:["am","is","are"], ans:0, exp:"I → am"},
    {q:"He ___ at home.", opts:["am","is","are"], ans:1, exp:"He → is"},
    {q:"They ___ busy.", opts:["am","is","are"], ans:2, exp:"They → are"},
    {q:"We ___ ready.", opts:["am","is","are"], ans:2, exp:"We → are"},
    {q:"She ___ here.", opts:["am","is","are"], ans:1, exp:"She → is"},
    {q:"I ___ not tired.", opts:["am","is","are"], ans:0, exp:"I → am"},
    {q:"He ___ not here.", opts:["am","is","are"], ans:1, exp:"He → is"},
    {q:"They ___ not late.", opts:["am","is","are"], ans:2, exp:"They → are"},
    {q:"We ___ not ready.", opts:["am","is","are"], ans:2, exp:"We → are"},
    {q:"She ___ not busy.", opts:["am","is","are"], ans:1, exp:"She → is"},
    {q:"I ___ from Armenia.", opts:["am","is","are"], ans:0, exp:"I → am"},
    {q:"He ___ from France.", opts:["am","is","are"], ans:1, exp:"He → is"},
    {q:"They ___ from Spain.", opts:["am","is","are"], ans:2, exp:"They → are"},
    {q:"We ___ from Italy.", opts:["am","is","are"], ans:2, exp:"We → are"},
    {q:"She ___ from Germany.", opts:["am","is","are"], ans:1, exp:"She → is"},
    {q:"I ___ 20 years old.", opts:["am","is","are"], ans:0, exp:"I → am"},
    {q:"He ___ 30 years old.", opts:["am","is","are"], ans:1, exp:"He → is"},
    {q:"They ___ 18 years old.", opts:["am","is","are"], ans:2, exp:"They → are"},
    {q:"We ___ 25 years old.", opts:["am","is","are"], ans:2, exp:"We → are"},
    {q:"She ___ 22 years old.", opts:["am","is","are"], ans:1, exp:"She → is"},
    {q:"I ___ ready.", opts:["am","is","are"], ans:0, exp:"I → am"},
    {q:"He ___ ready.", opts:["am","is","are"], ans:1, exp:"He → is"},
    {q:"They ___ ready.", opts:["am","is","are"], ans:2, exp:"They → are"},
    {q:"We ___ ready.", opts:["am","is","are"], ans:2, exp:"We → are"},
    {q:"She ___ ready.", opts:["am","is","are"], ans:1, exp:"She → is"},
    {q:"I ___ busy.", opts:["am","is","are"], ans:0, exp:"I → am"},
    {q:"He ___ busy.", opts:["am","is","are"], ans:1, exp:"He → is"},
    {q:"They ___ busy.", opts:["am","is","are"], ans:2, exp:"They → are"}
  ],

  middle: [
    {q:"She ___ yesterday.", opts:["go","went","gone"], ans:1, exp:"Past Simple → went"},
    {q:"I ___ my homework last night.", opts:["do","did","done"], ans:1, exp:"did → Past Simple"},
    {q:"They ___ a movie.", opts:["see","saw","seen"], ans:1, exp:"saw → Past Simple"},
    {q:"He ___ to the party.", opts:["go","went","gone"], ans:1, exp:"went → Past Simple"},
    {q:"We ___ dinner at 8.", opts:["have","had","having"], ans:1, exp:"had → Past"},
    {q:"She ___ when I called.", opts:["sleep","slept","sleeping"], ans:1, exp:"slept"},
    {q:"I ___ him yesterday.", opts:["meet","met","meeting"], ans:1, exp:"met"},
    {q:"They ___ football.", opts:["play","played","playing"], ans:1, exp:"played"},
    {q:"He ___ a book.", opts:["read","readed","reading"], ans:0, exp:"read (irregular)"},
    {q:"We ___ home late.", opts:["come","came","coming"], ans:1, exp:"came"},
    {q:"I ___ now.", opts:["eat","am eating","ate"], ans:1, exp:"Present Continuous"},
    {q:"She ___ TV.", opts:["watch","is watching","watched"], ans:1, exp:"is watching"},
    {q:"They ___ football now.", opts:["play","are playing","played"], ans:1, exp:"are playing"},
    {q:"He ___ right now.", opts:["sleep","is sleeping","slept"], ans:1, exp:"is sleeping"},
    {q:"We ___ dinner.", opts:["have","are having","had"], ans:1, exp:"are having"},
    {q:"I have ___ my homework.", opts:["do","did","done"], ans:2, exp:"done → Present Perfect"},
    {q:"She has ___ a book.", opts:["read","readed","reading"], ans:0, exp:"read"},
    {q:"They have ___ here.", opts:["be","been","being"], ans:1, exp:"been"},
    {q:"He has ___ the movie.", opts:["see","saw","seen"], ans:2, exp:"seen"},
    {q:"We have ___ dinner.", opts:["have","had","having"], ans:1, exp:"had"},
    {q:"If I ___ time, I will come.", opts:["have","had","having"], ans:0, exp:"First Conditional"},
    {q:"If she ___ early, she will catch the bus.", opts:["come","comes","came"], ans:1, exp:"comes"},
    {q:"If they ___ hard, they will pass.", opts:["study","studies","studied"], ans:0, exp:"study"},
    {q:"If he ___ fast, he will win.", opts:["run","runs","ran"], ans:1, exp:"runs"},
    {q:"If we ___ now, we will be late.", opts:["leave","leaves","left"], ans:0, exp:"leave"},
    {q:"I can ___.", opts:["swim","swims","swimming"], ans:0, exp:"modal + base"},
    {q:"She must ___.", opts:["go","goes","going"], ans:0, exp:"must + base"},
    {q:"They should ___.", opts:["study","studies","studying"], ans:0, exp:"should + base"},
    {q:"He can ___ fast.", opts:["run","runs","running"], ans:0, exp:"can + base"},
    {q:"We must ___ now.", opts:["leave","leaves","leaving"], ans:0, exp:"must + base"},
    {q:"There ___ a book on the table.", opts:["is","are","am"], ans:0, exp:"singular"},
    {q:"There ___ many books.", opts:["is","are","am"], ans:1, exp:"plural"},
    {q:"There ___ a car.", opts:["is","are","am"], ans:0, exp:"singular"},
    {q:"There ___ people here.", opts:["is","are","am"], ans:1, exp:"plural"},
    {q:"There ___ a dog.", opts:["is","are","am"], ans:0, exp:"singular"},
    {q:"They ___ not like milk.", opts:["do","does","did"], ans:0, exp:"they → do"},
    {q:"She ___ not eat meat.", opts:["do","does","did"], ans:1, exp:"she → does"},
    {q:"We ___ like pizza.", opts:["do","does","did"], ans:0, exp:"we → do"}
  ],

  hard: [
    {q:"If I ___ rich, I would travel.", opts:["am","was","were"], ans:2, exp:"Second Conditional → were"},
    {q:"If she ___ harder, she would pass.", opts:["study","studied","studies"], ans:1, exp:"studied"},
    {q:"If they ___ earlier, they would arrive on time.", opts:["leave","left","leaving"], ans:1, exp:"left"},
    {q:"If he ___ faster, he would win.", opts:["run","ran","runs"], ans:1, exp:"ran"},
    {q:"If we ___ more time, we would finish.", opts:["have","had","having"], ans:1, exp:"had"},
    {q:"I wish I ___ taller.", opts:["am","was","were"], ans:2, exp:"wish → were"},
    {q:"She wishes she ___ more money.", opts:["has","had","having"], ans:1, exp:"had"},
    {q:"They wish they ___ here.", opts:["are","were","was"], ans:1, exp:"were"},
    {q:"He wishes he ___ younger.", opts:["is","was","were"], ans:2, exp:"were"},
    {q:"We wish we ___ more time.", opts:["have","had","having"], ans:1, exp:"had"},
    {q:"The book ___ by him.", opts:["was written","wrote","writing"], ans:0, exp:"Passive"},
    {q:"The cake ___ yesterday.", opts:["was made","made","making"], ans:0, exp:"Passive"},
    {q:"The car ___ last year.", opts:["was built","built","building"], ans:0, exp:"Passive"},
    {q:"The house ___ in 1990.", opts:["was built","built","building"], ans:0, exp:"Passive"},
    {q:"The letter ___ sent.", opts:["was sent","sent","sending"], ans:0, exp:"Passive"},
    {q:"I ___ to the gym every day.", opts:["used to go","use to go","using to go"], ans:0, exp:"used to"},
    {q:"She ___ play piano.", opts:["used to","use to","using to"], ans:0, exp:"used to"},
    {q:"They ___ live here.", opts:["used to","use to","using to"], ans:0, exp:"used to"},
    {q:"He ___ smoke.", opts:["used to","use to","using to"], ans:0, exp:"used to"},
    {q:"We ___ be friends.", opts:["used to","use to","using to"], ans:0, exp:"used to"},
    {q:"I look forward to ___ you.", opts:["see","seeing","seen"], ans:1, exp:"to + gerund"},
    {q:"She enjoys ___.", opts:["read","reading","reads"], ans:1, exp:"gerund"},
    {q:"They avoid ___ late.", opts:["be","being","been"], ans:1, exp:"gerund"},
    {q:"He finished ___.", opts:["work","working","worked"], ans:1, exp:"gerund"},
    {q:"We like ___.", opts:["travel","traveling","traveled"], ans:1, exp:"gerund"},
    {q:"By the time I arrived, they ___ left.", opts:["have","had","having"], ans:1, exp:"Past Perfect"},
    {q:"She ___ finished before I came.", opts:["have","had","having"], ans:1, exp:"had"},
    {q:"They ___ eaten already.", opts:["have","had","having"], ans:1, exp:"had"},
    {q:"He ___ gone when I called.", opts:["have","had","having"], ans:1, exp:"had"},
    {q:"We ___ completed it.", opts:["have","had","having"], ans:1, exp:"had"},
    {q:"This is the ___ book.", opts:["good","better","best"], ans:2, exp:"superlative"},
    {q:"She is ___ than me.", opts:["tall","taller","tallest"], ans:1, exp:"comparative"},
    {q:"This is ___ than that.", opts:["bad","worse","worst"], ans:1, exp:"worse"},
    {q:"He is the ___.", opts:["fast","faster","fastest"], ans:2, exp:"fastest"},
    {q:"This is ___ than before.", opts:["good","better","best"], ans:1, exp:"better"}
  ]
};

const WORDS = {
  easy:  ["pen","book","cat","dog","house","apple","water","bread","milk","sun","moon","tree","flower","bird","fish","car","bus","friend","family","sister","baby","sad","red","blue","green","yellow","black","white","good","bad","cold","new","old","day","night","morning","evening","yes","no","food","star","teacher","chair","door","window","street","city","game","ball","walk","drink","read","write","open","close","fast","slow"],
  middle:["travel","garden","river","window","city","teacher","doctor","restaurant","kitchen","office","computer","internet","message","picture","movie","story","mountain","ocean","weather","season","summer","autumn","winter","party","friendship","healthy","beautiful","difficult","different","famous","popular","successful","creative","excited","nervous","amazing","wonderful","cheap","modern","improve","decide","create","develop","explain","describe","forget","continue","support","provide","include","require","achieve","believe","consider","reduce","manage","organize","compare","choose","design","control","protect","discover","explore","prepare","deliver","accept","refuse","suggest","solve","connect","separate","depend","relate","influence","measure","analyze","practice","communicate","imagine","observe","collect","respond","succeed"],
  hard:  ["consequence","environment","development","communication","knowledge","responsibility","achievement","opportunity","experience","education","technology","innovation","civilization","democracy","psychology","biology","chemistry","physics","mathematics","literature","architecture","engineering","management","leadership","motivation","inspiration","imagination","intelligence","consciousness","perception","perspective","analysis","synthesis","hypothesis","theory","research","discovery","challenge","obstacle","solution","strategy","reflection","understanding","wisdom","patience","determination","perseverance","excellence","implementation","resilience","vulnerability","complexity","authenticity","credibility","accountability","transformation","integration","collaboration","evaluation","justification","assumption","adaptation","anticipation","clarification","exaggeration","manipulation","negotiation","optimization","prioritization","specialization","standardization","synchronization","verification","visualization","generalization","categorization"]
};

const rand = arr => arr[Math.floor(Math.random() * arr.length)];

function celebrate() {
  if (typeof confetti === 'function') {
    confetti({ particleCount:140, spread:75, origin:{y:0.65}, colors:["#5b6af5","#7c3aed","#f97316","#22c55e"] });
  }
}

function setUIEnabled(enabled) {
  isLoading         = !enabled;
  msgInput.disabled = !enabled;
  sendBtn.disabled  = !enabled;
  if (enabled) msgInput.focus();
}

function openSidebar() {
  sidebar.classList.add("open");
  sideOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
  refreshStats();
}
function closeSidebar() {
  sidebar.classList.remove("open");
  sideOverlay.classList.remove("active");
  document.body.style.overflow = "";
}
function switchSidebarTab(tabId) {
  document.querySelectorAll(".stab").forEach(t => t.classList.toggle("active", t.dataset.tab === tabId));
  document.querySelectorAll(".stab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
}

function applyBg() {
  document.body.classList.remove("morning","afternoon","evening","night");
  const h = new Date().getHours();
  if (h >= 5 && h < 12) document.body.classList.add("morning");
  else if (h >= 12 && h < 17) document.body.classList.add("afternoon");
  else if (h >= 17 && h < 21) document.body.classList.add("evening");
  else document.body.classList.add("night");
}

const rarityOverlay      = document.getElementById("rarityOverlay");
const rarityIcon         = document.getElementById("rarityIcon");
const rarityTierName     = document.getElementById("rarityTierName");
const raritySubtitle     = document.getElementById("raritySubtitle");
const rarityCtaBtn       = document.getElementById("rarityCtaBtn");
const rarityCtaCloseBtn  = document.getElementById("rarityCtaCloseButton");
const raritySparkles     = document.getElementById("raritySparkles");
const rarityCards        = document.getElementById("rarityCards");
const rarityProgressInfo = document.getElementById("rarityProgressInfo");

function applyRarityTheme(id) {
  RARITIES.forEach(r => document.body.classList.remove(`rarity-${r.id}`));
  document.body.classList.add(`rarity-${id}`);
  currentRarity = id;
  renderRarityCards();
  saveState();
}

function checkRarityUnlock() {
  for (const r of RARITIES) {
    if (!unlockedRarities.has(r.id) && learnedTotal >= r.unlockAt) {
      unlockedRarities.add(r.id); saveState(); showRarityUnlock(r); return;
    }
  }
}

function showRarityUnlock(rarity) {
  celebrate();
  rarityOverlay.className = `rarity-overlay reveal-${rarity.id}`;
  rarityIcon.textContent = rarity.icon;
  rarityTierName.textContent = rarity.name;
  raritySubtitle.textContent = rarity.subtitle;
  rarityCtaBtn.textContent = "Կիրառել ոճը";
  rarityCtaCloseBtn.textContent = "Փակել";
  rarityCtaBtn.onclick = () => {
    applyRarityTheme(rarity.id);
    rarityOverlay.classList.remove("visible");
  };
  rarityCtaCloseBtn.onclick = () => rarityOverlay.classList.remove("visible");
  requestAnimationFrame(() => rarityOverlay.classList.add("visible"));
}

function renderRarityCards() {
  rarityCards.innerHTML = "";
  RARITIES.forEach(r => {
    const unlocked = unlockedRarities.has(r.id);
    const isActive = currentRarity === r.id;
    const card = document.createElement("button");
    card.className = `rarity-pick-card${unlocked?"":" locked"}${isActive?" active-theme":""}`;
    card.innerHTML = `
      <span class="rp-icon">${r.icon}</span>
      <div class="rp-info">
        <span class="rp-name rp-name-${r.id}">${r.nameHy}</span>
        <span class="rp-req">${unlocked?(isActive?"Ակտիվ ✓":"Ապակողպված"):r.reqText}</span>
      </div>
      ${isActive?`<span class="rp-active" style="color:${r.accentColor}">●</span>`:""}
      ${!unlocked?`<span class="rp-lock">🔒</span>`:""}
    `;
    if (unlocked && !isActive) {
      card.addEventListener("click", () => {
        applyRarityTheme(r.id); closeSidebar();
        setTimeout(() => addBot(`✨ Ոճը փոխվեց՝ <b>${r.nameHy}</b> ${r.icon}`), 320);
      });
    } else if (unlocked && isActive) {
      card.addEventListener("click", closeSidebar);
    }
    rarityCards.appendChild(card);
  });
  const next = RARITIES.find(r => !unlockedRarities.has(r.id));
  rarityProgressInfo.textContent = next
    ? `🔒 Հաջորդ ոճ՝ ${next.nameHy} ${next.icon} — ${next.unlockAt - learnedTotal} բառ հետո`
    : "🏆 Բոլոր ոճերն ապակողպված են!";
}

function getCategoryWords() {
  const cat = CATEGORIES.find(c => c.id === currentCategory);
  if (!cat || !cat.words) return null;
  return cat.words[level] || cat.words.easy;
}

function renderCategoryCards() {
  const container = document.getElementById("categoryCards");
  if (!container) return;
  container.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const isActive = currentCategory === cat.id;
    const wordCount = cat.words ? (cat.words[level]||cat.words.easy).length : "∞";
    const card = document.createElement("button");
    card.className = `cat-card${isActive?" active-cat":""}`;
    card.innerHTML = `
      <span class="cat-icon">${cat.icon}</span>
      <div class="cat-info"><strong>${cat.name}</strong><small>${cat.desc}</small></div>
    `;
    card.addEventListener("click", () => {
      currentCategory = cat.id; saveState(); renderCategoryCards(); updateStatus(); closeSidebar();
      setTimeout(() => addBot(`🗂️ Թեման փոխվեց՝ <b>${cat.icon} ${cat.name}</b>`), 320);
    });
    container.appendChild(card);
  });
}

function speakWord(word, btn) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = "en-US"; utter.rate = 0.85;
  if (btn) { btn.classList.add("speaking"); utter.onend = utter.onerror = () => btn.classList.remove("speaking"); }
  window.speechSynthesis.speak(utter);
}

function makeTTSButton(word) {
  const btn = document.createElement("button");
  btn.className = "tts-btn"; btn.innerHTML = "🔊 Լսել"; 
  btn.addEventListener("click", e => { e.stopPropagation(); speakWord(word, btn); });
  return btn;
}

function updateStatus() {
  const lName = levelNames[level] || level;
  const cat = CATEGORIES.find(c => c.id === currentCategory);
  sbWords.textContent = `📊 ${learnedToday} բառ`;
  sbStreak.textContent = `🔥 ${streak} օր`;
  sbLevel.textContent = `🎯 ${lName}`;
  sbCategory.textContent = `🗂️ ${cat ? cat.icon+" "+cat.name : "Ամբողջ"}`;
  weekData[6] = learnedToday;
}

function refreshStats() {
  statToday.textContent = learnedToday;
  statStreak.textContent = streak;
  statTotal.textContent = learnedTotal;
  statLevel.textContent = levelNames[level] || level;
  renderChart(); renderRecentWords(); renderRarityCards(); renderCategoryCards();
}

function renderChart() {
  const DAYS = ["Երկ","Երե","Չոր","Հին","Ուրբ","Շաբ","Կիր"];
  const todayIdx = new Date().getDay();
  const labels = [];
  for (let i = 6; i >= 0; i--) {
    const d = (todayIdx - i + 7) % 7;
    labels.push(DAYS[d===0?6:d-1]);
  }
  const mx = Math.max(...weekData, 1);
  chartBars.innerHTML = ""; chartDays.innerHTML = "";
  weekData.forEach((v, i) => {
    const pct = Math.max(5, Math.round(v/mx*100));
    const wrap = document.createElement("div"); wrap.className = "cbar-wrap";
    wrap.innerHTML = `<div class="cbar-num">${v||""}</div><div class="cbar${i===6?" today":""}" style="height:${pct}%"></div>`;
    chartBars.appendChild(wrap);
    const day = document.createElement("div"); day.className="cbar-day"; day.textContent=labels[i]; chartDays.appendChild(day);
  });
}

function renderRecentWords() {
  if (!recentWords.length) { recentSection.style.display="none"; return; }
  recentSection.style.display = "block";
  recentList.innerHTML = recentWords.slice(-30).reverse().map(w =>
    `<div class="recent-item"><span class="recent-en">${w.en}</span><span>→</span><span class="recent-am">${w.am}</span></div>`
  ).join("");
}

function setModeBadge(text) {
  if (!text) modeBadge.classList.add("hidden");
  else { modeBadge.textContent = text; modeBadge.classList.remove("hidden"); }
}

async function translate(text, toLang) {
  const from = toLang==="hy"?"en":"hy";
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${toLang}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.responseStatus===200 && data.responseData?.translatedText) {
      const t = data.responseData.translatedText;
      return /MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(t) ? null : t;
    }
    return null;
  } catch { return null; }
}

async function getWord() {
  const catWords = getCategoryWords();
  if (catWords) return rand(catWords);
  try {
    const res = await fetch(`https://random-word-api.vercel.app/api?words=1&t=${Date.now()}`);
    if (!res.ok) throw new Error();
    const [w] = await res.json();
    return w.toLowerCase();
  } catch {}
  return rand(WORDS[level] || WORDS.easy);
}

function scrollToBottom() { chat.scrollTo({top:chat.scrollHeight,behavior:"smooth"}); }

function addUser(text) {
  const div=document.createElement("div"); div.className="usr-msg"; div.textContent=text;
  chat.appendChild(div); scrollToBottom();
}

function showTyping() {
  const div=document.createElement("div"); div.className="typing";
  div.innerHTML=`<div class="dots"><span></span><span></span><span></span></div>`;
  chat.appendChild(div); scrollToBottom(); return div;
}

async function addBot(html, buttons=[]) {
  setUIEnabled(false);
  const typing=showTyping();
  await new Promise(r => setTimeout(r, Math.min(180+html.replace(/<[^>]+>/g,"").length*8,650)));
  chat.removeChild(typing);
  const msg=document.createElement("div"); msg.className="bot-msg"; msg.innerHTML=html; chat.appendChild(msg); scrollToBottom();
  if (buttons.length) {
    const c=document.createElement("div"); c.className="opts";
    buttons.forEach(t => {
      const b=document.createElement("button"); b.className="bot-btn"; b.textContent=t;
      b.addEventListener("click",()=>{ if(!isLoading){addUser(t);handleInput(t);} }); c.appendChild(b);
    });
    chat.appendChild(c); scrollToBottom();
  }
  setUIEnabled(true); return msg;
}

async function doVocab() {
  setModeBadge("📚 ԲԱՌԱՐԱՆ");
  const cat=CATEGORIES.find(c=>c.id===currentCategory);
  const loading=document.createElement("div"); loading.className="bot-msg";
  loading.innerHTML=`<span class="pill">ԲԱՌԱՐԱՆ</span><br>📚 Նոր բառ եմ փնտրում... ${cat?cat.icon:""}`;
  chat.appendChild(loading); scrollToBottom();

  const word=await getWord();
  const am=await translate(word,"hy");
  chat.removeChild(loading);
  if (!am) { await addBot("⚠️ Թարգմանությունը ձախողվեց։"); return; }

  setUIEnabled(false);
  const typing=showTyping();
  await new Promise(r=>setTimeout(r,400));
  chat.removeChild(typing);

  const msg=document.createElement("div"); msg.className="bot-msg";
  msg.innerHTML=`<span class="pill">ՆՈՐ ԲԱՌ</span><div class="word-card"><div class="w-en">📘 ${word.toLowerCase()}</div><div class="w-arrow">↓</div><div class="w-am">🇦🇲 ${am.toLowerCase()}</div></div>`;
  msg.querySelector(".word-card").appendChild(makeTTSButton(word));
  chat.appendChild(msg); scrollToBottom();

  const opts=document.createElement("div"); opts.className="opts";
  const nxt=document.createElement("button"); nxt.className="bot-btn"; nxt.textContent="Հաջորդ բառը";
  nxt.addEventListener("click",()=>{ if(!isLoading){addUser("Հաջորդ բառը");doVocab();} });
  opts.appendChild(nxt); chat.appendChild(opts); scrollToBottom();
  setUIEnabled(true);

  recentWords.push({en:word,am});
  if (recentWords.length>30) recentWords.shift();
  learnedToday++; learnedTotal++; weekData[6]=learnedToday;
  updateStatus(); checkRarityUnlock(); saveState();
}

// ─── FLASHCARD FIX ──────────────────────────────────────────
async function startFlashcard() {
  if (recentWords.length < 4) {
    await addBot(`⚠️ Ֆլեշ-քարտերի ռեժիմն ակտիվացնելու համար անհրաժեշտ է առնվազն 4 բառ սովորել</b>։<br> Բառերը կարող եք սովորել <<Բառարան>> ռեժիմում։`, ["📚 Բառարան"]);
    return;
  }
  currentMode = "flashcard";
  setModeBadge("🃏 ՖԼԵՇ-ՔԱՐՏ");

  fcDeck = [...recentWords].sort(() => Math.random() - 0.5);
  fcIndex = 0;
  fcCorrect = 0;
  fcWrong = 0;
  fcTotal = fcDeck.length;

  await addBot(
    `🃏 <b>Ֆլեշ-քարտերի ռեժիմ!</b><br><br>Բերված 4 տարբերակներից ընտրեք տրված բառի հայերեն թարգմանությունը</b><br><br>Ընդհանուր <b>${fcTotal} բառ</b>`,
    ["▶️ Սկսել"]
  );
}

async function showNextFCCard() {
  if (currentMode !== "flashcard") return;

  if (fcIndex >= fcTotal) {
    const pct = Math.round((fcCorrect / fcTotal) * 100);
    const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪";
    const finalScore = `✅ Ճիշտ՝ <b>${fcCorrect}</b> &nbsp;❌ Սխալ՝ <b>${fcWrong}</b><br>📊 Արդյունք՝ <b>${pct}%</b>`;
    
    currentMode = null; 
    setModeBadge(null);
    await addBot(`${emoji} <b>Ֆլեշ-քարտերն ավարտվեցին!</b><br><br>${finalScore}<br><br>Ցանկանու՞մ եք կրկնել:`, ["🔁 Կրկնել", "⏹️ Ավարտել"]);
    return;
  }

  const card = fcDeck[fcIndex];
  fcAnswered = false;

  const seen = new Set([card.am.toLowerCase().trim()]);
  const distractors = [];
  const shuffled = fcDeck
    .filter((_, i) => i !== fcIndex)
    .sort(() => Math.random() - 0.5);
  for (const w of shuffled) {
    const key = w.am.toLowerCase().trim();
    if (!seen.has(key)) {
      seen.add(key);
      distractors.push(w.am);
      if (distractors.length === 3) break;
    }
  }

  const options = [card.am, ...distractors].sort(() => Math.random() - 0.5);

  // UI Construction
  const progWrap = document.createElement("div");
  progWrap.className = "fc-progress-bar";
  const progFill = document.createElement("div");
  progFill.className = "fc-progress-fill";
  progFill.style.width = `${(fcIndex / fcTotal) * 100}%`;
  progWrap.appendChild(progFill);
  chat.appendChild(progWrap);

  const counter = document.createElement("div");
  counter.className = "fc-counter";
  counter.textContent = `${fcIndex + 1} / ${fcTotal}   ✅${fcCorrect}   ❌${fcWrong}`;
  chat.appendChild(counter);

  setUIEnabled(false);
  const typing = showTyping();
  await new Promise(r => setTimeout(r, 300));
  chat.removeChild(typing);

  const cardEl = document.createElement("div");
  cardEl.className = "bot-msg fc-question-card";
  cardEl.innerHTML = `
    <span class="pill">ՖԼԵՇ-ՔԱՐՏ</span>
    <div class="fc-word-display">
      <div class="fc-word-en">${card.en}</div>
      <div class="fc-word-sub">Ո՞րն է հայերեն թարգմանությունը</div>
    </div>
  `;
  cardEl.querySelector(".fc-word-display").appendChild(makeTTSButton(card.en));
  chat.appendChild(cardEl);

  const optBox = document.createElement("div");
  optBox.className = "fc-options";

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "fc-opt-btn";
    btn.textContent = opt.toLowerCase();

    btn.addEventListener("click", async () => {
      if (fcAnswered || currentMode !== "flashcard") return;
      fcAnswered = true;

      optBox.querySelectorAll(".fc-opt-btn").forEach(b => {
        b.disabled = true;
        b.classList.add("fc-opt-disabled");
      });

      const isCorrect = opt.toLowerCase().trim() === card.am.toLowerCase().trim();

      if (isCorrect) {
        btn.classList.add("fc-opt-correct");
        fcCorrect++;
        celebrate();
        await addBot(`✅ <b>Ճիշտ է!</b>`); 
      } else {
        btn.classList.add("fc-opt-wrong");
        fcWrong++;
        await addBot(`❌ <b>Սխալ է։</b> Ճիշտը՝ <b>${card.am}</b>`);
      }

      fcIndex++;
      // Wait a tiny bit after bot message finishes before showing next card
      setTimeout(showNextFCCard, 400);
    });

    optBox.appendChild(btn);
  });

  chat.appendChild(optBox);
  scrollToBottom();
  setUIEnabled(true);
}

function doGrammar() {
  currentMode = "grammar"; 
  setModeBadge("✍️ ՔԵՐԱԿԱՆՈՒԹՅՈՒՆ");
  addBot("Քերականության ռեժիմը միացված է։ Ընտրեք ճիշտ տարբերակը։");
  setTimeout(sendNextGrammarTask, 500);
}

function sendNextGrammarTask() {
  if (currentMode !== "grammar") return;
  gramTask = rand(GRAMMAR[level] || GRAMMAR.easy);
  addBot(`<span class="pill green">ՔԵՐԱԿԱՆ.</span><br><br>✍️ <b>${gramTask.q}</b>`).then(() => {
    const box = document.createElement("div"); box.className="grammar-opts";
    gramTask.opts.forEach((opt,i) => {
      const btn = document.createElement("button"); btn.className="g-btn";
      btn.innerHTML = `<b>${i+1}.</b> ${opt}`;
      btn.addEventListener("click", e => {
        if (isLoading) return;
        answerGrammar(opt, btn, box);
      });
      box.appendChild(btn);
    });
    chat.appendChild(box); scrollToBottom();
  });
}

function answerGrammar(chosen, btn, box) {
  if (!gramTask || currentMode !== "grammar" || isLoading) return;
  const cIdx = gramTask.ans, cTxt = gramTask.opts[cIdx];
  const btns = box.querySelectorAll(".g-btn");
  btns.forEach(b => { b.disabled = true; b.classList.add("disabled"); });
  addUser(chosen);
  if (chosen === cTxt) {
    btn.classList.add("correct");
    addBot("✅ <b>Ճիշտ է!</b>");
    celebrate();
  } else {
    btn.classList.add("wrong");
    if (btns[cIdx]) btns[cIdx].classList.add("correct");
    addBot(`❌ Սխալ է։<br>Ճիշտը <b>${cIdx+1}) ${cTxt}</b><br>💡 <i>${gramTask.exp}</i>`);
  }
  gramTask = null;
  setTimeout(sendNextGrammarTask, 1400);
}

async function doTranslate(text) {
  const loading = document.createElement("div"); loading.className="bot-msg"; loading.textContent="🔄 Թարգմանում եմ...";
  chat.appendChild(loading); scrollToBottom();
  const isHy = /[\u0531-\u058A\u058F\uFB13-\uFB17]/.test(text);
  const result = await translate(text, isHy ? "en" : "hy");
  chat.removeChild(loading);
  if (result) {
    setUIEnabled(false);
    const typing = showTyping();
    await new Promise(r => setTimeout(r, 350));
    chat.removeChild(typing);
    const msg = document.createElement("div"); msg.className="bot-msg";
    msg.innerHTML = `<span class="pill">ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ</span><br>${isHy?"🇦🇲":"🇬🇧"} <b>${text}</b><br>${isHy?"🇬🇧":"🇦🇲"} <b>${result.toLowerCase()}</b>`;
    msg.appendChild(makeTTSButton(isHy ? result : text));
    chat.appendChild(msg); scrollToBottom(); setUIEnabled(true);
  } else {
    await addBot("⚠️ Թարգմանությունը ձախողվեց։ Կրկին փորձեք։");
  }
}

function startGame() {
  currentMode = "game"; gameScore = 0; gameLives = 3; gameDirection = null; setModeBadge("🎮 ԽԱՂ");
  addBot(`🎮 <b>Թարգմանության խաղ!Գրեք բերված բառերի հայերեն կամ անգլերեն թարգմանությունները</b><br><br>❤️ Դուք ունեք <b>3 կյանք</b><br><br>Ընտրեք ուղղությունը 👇`,
    ["🇬🇧 Անգլերեն → Հայերեն", "🇦🇲 Հայերեն → Անգլերեն"]
  );
}

function setGameDirection(choice) {
  gameDirection = choice.startsWith("🇬🇧") ? "en-to-hy" : "hy-to-en";
  addBot(`✅ Ուղղությունը՝ <b>${choice}</b><br>Խաղը սկսվում է...`);
  setTimeout(nextGameRound, 600);
}

async function nextGameRound() {
  if (gameLives <= 0) {
    currentMode = null; setModeBadge(null);
    addBot(`💀 <b>Խաղն ավարտվեց!</b><br>🏆 Վերջնական միավոր՝ <b>${gameScore}</b>`, ["🔁 Վերսկսել խաղը", "⏹️ Ավարտել"]);
    return;
  }
  const enWord = await getWord();
  const amTrans = await translate(enWord, "hy");
  if (!amTrans) return nextGameRound();
  gameWord = {en: enWord.toLowerCase(), am: amTrans};
  const instr = gameDirection === "en-to-hy" ? `❓ <b>${enWord}</b> — հայերեն ի՞նչ է` : `❓ <b>${amTrans}</b> — անգլերեն ի՞նչ է`;
  setUIEnabled(false);
  const typing = showTyping();
  await new Promise(r => setTimeout(r, 400));
  chat.removeChild(typing);
  const msg = document.createElement("div"); msg.className = "bot-msg";
  msg.innerHTML = `🎯 ${instr}<br><br>❤️ ${gameLives} կյանք · 🏆 ${gameScore} մ.`;
  if (gameDirection === "en-to-hy") msg.appendChild(makeTTSButton(enWord));
  chat.appendChild(msg); scrollToBottom(); setUIEnabled(true);
}

function checkGameAnswer(answer) {
  if (!gameWord || !gameDirection || isLoading) return;
  const ua = answer.trim().toLowerCase();
  const ca = gameDirection === "en-to-hy" ? gameWord.am.toLowerCase() : gameWord.en.toLowerCase();
  if (ua === ca) {
    gameScore++;
    addBot("✅ Ճիշտ է! 🎉");
    celebrate();
  } else {
    gameLives--;
    addBot(`❌ Սխալ է։<br>Ճիշտ պատասխանը՝ <b>${gameDirection === "en-to-hy" ? gameWord.am : gameWord.en}</b>`);
  }
  setTimeout(nextGameRound, 1400);
}

async function handleInput(raw) {
  if (isLoading) return;
  const text = raw.trim(); if (!text) return;

  if (text === "▶️ Սկսել") return showNextFCCard();
  if (text === "🔁 Կրկնել") {
    fcDeck = [...recentWords].sort(() => Math.random() - 0.5);
    fcIndex = 0; fcCorrect = 0; fcWrong = 0; fcTotal = fcDeck.length;
    currentMode = "flashcard"; setModeBadge("🃏 ՖԼԵՇ-ՔԱՐՏ");
    return showNextFCCard();
  }
  if (text === "⏹️ Ավարտել") {
    currentMode = null; setModeBadge(null);
    return addBot("Ռեժիմն անջատված է։");
  }
  if (text === "🔁 Վերսկսել խաղը") return startGame();

  if (currentMode === "game" && !gameDirection) {
    if (text.includes("Անգլերեն") || text.includes("Հայերեն")) return setGameDirection(text);
    return;
  }
  if (currentMode === "game" && gameDirection) return checkGameAnswer(text);

  if (/^(դադար|վերջ|stop|cancel)$/i.test(text)) {
    currentMode = null; gameDirection = null; setModeBadge(null);
    return addBot("Ռեժիմն անջատված է։");
  }

  if (/բառարան|նոր բառ|բառ/i.test(text)) { currentMode = "vocab"; return doVocab(); }
  if (/ֆլեշ|ֆլեշքարտ|flashcard/i.test(text)) return startFlashcard();
  if (/քերականություն|քերական/i.test(text)) return doGrammar();
  if (/թարգմանություն|թարգմանել/i.test(text)) {
    currentMode = "translate";
    setModeBadge("🔤 ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ");
    return addBot("🔄 Թարգմանության ռեժիմը միացված է։ Գրեք բառեր կամ նախադասություններ թարգմանելու համար👇");
  }

  if (currentMode === "translate") return doTranslate(text);

  addBot(`Ներեցեք, չհասկացա։<br><br>Բացեք <b>☰ մենյուն</b> և ընտրեք ռեժիմներից մեկը։`);
}

function send() {
  if (isLoading) return;
  const t = msgInput.value.trim(); if (!t) return;
  addUser(t); handleInput(t); msgInput.value = "";
}

sendBtn.addEventListener("click", send);
msgInput.addEventListener("keydown", e => { if (e.key === "Enter" && !isLoading) { e.preventDefault(); send(); } });
menuToggle.addEventListener("click", openSidebar);
sideClose.addEventListener("click", closeSidebar);
sideOverlay.addEventListener("click", closeSidebar);

document.querySelectorAll(".stab").forEach(tab => tab.addEventListener("click", () => switchSidebarTab(tab.dataset.tab)));

document.querySelectorAll(".mode-card").forEach(card => {
  card.addEventListener("click", () => {
    const a = card.dataset.action; closeSidebar();
    setTimeout(() => {
      if (a === "vocab") { currentMode = "vocab"; doVocab(); }
      else if (a === "flashcard") startFlashcard();
      else if (a === "grammar") doGrammar();
      else if (a === "translate") {
        currentMode = "translate";
        setModeBadge("🔤 ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ");
        addBot("🔄 Թարգմանության ռեժիմը միացված է։ Գրեք բառեր կամ նախադասություններ թարգմանելու համար👇");
      }
      else if (a === "game") startGame();
      else if (a === "stop") {
        currentMode = null; gameDirection = null; setModeBadge(null);
        addBot(" Ռեժիմն անջատված է։");
      }
    }, 320);
  });
});

document.querySelectorAll(".level-card").forEach(card => {
  card.addEventListener("click", () => {
    if (isLoading) return;
    document.querySelectorAll(".level-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    level = card.dataset.level;
    updateStatus(); renderCategoryCards(); saveState(); closeSidebar();
    setTimeout(() => addBot(`🎯 Մակարդակը փոխվեց՝ <b>${levelNames[level]}</b>`), 320);
  });
});

loadState();
document.querySelectorAll(".level-card").forEach(c => c.classList.toggle("active", c.dataset.level === level));
updateStatus();
applyBg();
applyRarityTheme(currentRarity);
renderRarityCards();
renderCategoryCards();
setInterval(applyBg, 60000);

addBot(`
  👋 <b>Ողջույն! Ես ձեր ուսուցիչն եմ։ Եկեք միասին անգլերեն սովորենք</b><br><br>
  Բացեք <b>☰ մենյուն</b> և ընտրեք ռեժիմը<br><br> `);
setUIEnabled(true);