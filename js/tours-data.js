/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Complete 46-Tour Structured Catalog & Shared UI Copy
   Canonical Spec: docs/tour-packages-ui-spec.md (9 Day Tours + 37 Round Tours)
   Copy Sources: docs/tour-packages-copy-batch-a.md & tour-packages-copy-batch-b.md
   Photography: docs/tour-real-photos-map.md (46/46 Unique Real Sri Lanka Photos)
   International Enrichment: docs/international-package-enrichment.json (7 Shared + 46x10 Fields)
   Globals Exposed:
     - window.CEYLON_TOURS_DATA (complete structured namespace + helper methods)
     - window.CV_TOURS (46 canonical tour objects)
     - window.CV_TOUR_CATEGORIES (category tabs & taxonomy)
     - window.CV_TOURS_META (Category Hub hero & SEO metadata + legacy aliases)
     - window.CV_TOURS_SHARED (Hotel/Vehicle tiers, Trust Card, Shared FAQs, sharedEssentials, UI copy)
   ========================================================================== */

(() => {
  'use strict';

  const TOUR_CATEGORIES = [
  {
    "id": "all",
    "label": "All Tours",
    "shortLabel": "All",
    "type": "all"
  },
  {
    "id": "day-tours",
    "label": "Day Tours",
    "shortLabel": "Day Tours",
    "type": "day",
    "isGroup": true
  },
  {
    "id": "colombo-day",
    "label": "Colombo Day Tours",
    "shortLabel": "Colombo Day",
    "type": "day"
  },
  {
    "id": "kandy-day",
    "label": "Kandy Day Tours",
    "shortLabel": "Kandy Day",
    "type": "day"
  },
  {
    "id": "honeymoon",
    "label": "Honeymoon Tours",
    "shortLabel": "Honeymoon",
    "type": "round"
  },
  {
    "id": "budget",
    "label": "Budget Value Tours",
    "shortLabel": "Budget",
    "type": "round"
  },
  {
    "id": "ramayana",
    "label": "Ramayana Trail Tours",
    "shortLabel": "Ramayana",
    "type": "round"
  },
  {
    "id": "cultural",
    "label": "Cultural & Heritage Tours",
    "shortLabel": "Cultural",
    "type": "round"
  },
  {
    "id": "east-coast",
    "label": "East Coast Tours",
    "shortLabel": "East Coast",
    "type": "round"
  },
  {
    "id": "beach",
    "label": "Beach Escape Tours",
    "shortLabel": "Beach",
    "type": "round"
  },
  {
    "id": "wildlife",
    "label": "Wildlife & Safari Tours",
    "shortLabel": "Wildlife",
    "type": "round"
  },
  {
    "id": "sightseeing",
    "label": "Sightseeing Round Tours",
    "shortLabel": "Sightseeing",
    "type": "round"
  }
];

  const CATEGORY_ALIASES = {
  "day": {
    "type": "day",
    "hubKey": "day-tours",
    "categories": [
      "colombo-day",
      "kandy-day"
    ]
  },
  "day-tours": {
    "type": "day",
    "hubKey": "day-tours",
    "categories": [
      "colombo-day",
      "kandy-day"
    ]
  },
  "round": {
    "type": "round",
    "hubKey": "round-tours",
    "categories": [
      "honeymoon",
      "budget",
      "ramayana",
      "cultural",
      "east-coast",
      "beach",
      "wildlife",
      "sightseeing"
    ]
  },
  "round-tours": {
    "type": "round",
    "hubKey": "round-tours",
    "categories": [
      "honeymoon",
      "budget",
      "ramayana",
      "cultural",
      "east-coast",
      "beach",
      "wildlife",
      "sightseeing"
    ]
  },
  "cultural-ramayana": {
    "type": "round",
    "hubKey": "cultural-ramayana",
    "categories": [
      "ramayana",
      "cultural"
    ]
  },
  "beach-wildlife": {
    "type": "round",
    "hubKey": "beach-wildlife",
    "categories": [
      "beach",
      "wildlife"
    ]
  }
};

  const HUB_META = {
  "all": {
    "key": "all",
    "label": "All Tour Packages",
    "shortLabel": "All",
    "parentGroup": "all",
    "eyebrow": "CURATED PRIVATE COLLECTIONS",
    "title": "Sri Lanka Tour Packages",
    "titleHtml": "Sri Lanka <em>Tour Packages</em>",
    "subtitle": "Forty-six private chauffeur-guided journeys across Sri Lanka — from single-day heritage escapes to eighteen-day island odysseys, each tailored around your dates and travel pace.",
    "heroImage": "assets/images/tours/sigiriya-lion-rock.webp",
    "statCountLabel": "46 Private Packages",
    "statDurationLabel": "1 – 18 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Private Sri Lanka Tour Packages & Day Tours | Ceylon Voyage",
    "seoDescription": "Explore 46 private chauffeur-guided Sri Lanka tour packages — from Colombo and Kandy day excursions to cultural, wildlife, East Coast, Ramayana, and multi-day island circuits. Zero forced shop stops."
  },
  "day-tours": {
    "key": "day-tours",
    "label": "Sri Lanka Day Tours",
    "shortLabel": "Day Tours",
    "parentGroup": "day-tours",
    "eyebrow": "SINGLE-DAY PRIVATE EXCURSIONS",
    "title": "Sri Lanka Day Tours",
    "titleHtml": "Sri Lanka <em>Day Tours</em>",
    "subtitle": "Already based in Colombo or Kandy? Discover fifth-century rock fortresses, highland tea valleys, wild elephant reserves, and colonial ramparts in one seamless door-to-door day.",
    "heroImage": "assets/images/sltda/colombo.webp",
    "statCountLabel": "9 Private Excursions",
    "statDurationLabel": "Full Day · 7–16 hrs",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Private Sri Lanka Day Tours from Colombo & Kandy | Ceylon Voyage",
    "seoDescription": "Discover fifth-century rock fortresses, highland tea valleys, wild elephant reserves, and colonial ramparts in one private door-to-door day from Colombo or Kandy."
  },
  "round-tours": {
    "key": "round-tours",
    "label": "Sri Lanka Round Tours",
    "shortLabel": "Round Tours",
    "parentGroup": "round-tours",
    "eyebrow": "TAILOR-MADE ISLAND CIRCUITS",
    "title": "Sri Lanka Round Tours",
    "titleHtml": "Sri Lanka <em>Round Tours</em>",
    "subtitle": "Multi-day private loops connecting UNESCO kingdoms, misty Ceylon tea hills, coastal national parks, and sunlit Indian Ocean bays — never rushed, never a shared bus.",
    "heroImage": "assets/images/tours/nine-arch-bridge-train.webp",
    "statCountLabel": "37 Round Tours",
    "statDurationLabel": "3 – 18 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Private Sri Lanka Round Tours (3 to 18 Days) | Ceylon Voyage",
    "seoDescription": "Multi-day private Sri Lanka round tours connecting UNESCO kingdoms, misty Ceylon tea hills, national parks, and sunlit bays with a dedicated chauffeur-guide."
  },
  "colombo-day": {
    "key": "colombo-day",
    "label": "Colombo Day Tours",
    "shortLabel": "Colombo Day",
    "parentGroup": "day-tours",
    "eyebrow": "DEPARTING COLOMBO & NEGOMBO",
    "title": "Colombo Day Tours",
    "titleHtml": "Colombo <em>Day Tours</em>",
    "subtitle": "Step straight from your Colombo hotel into the island’s best stories — colonial avenues, Galle Dutch Fort, fifth-century Sigiriya with a village lunch, or dawn leopard country in Yala.",
    "heroImage": "assets/images/sltda/colombo.webp",
    "statCountLabel": "4 Day Excursions",
    "statDurationLabel": "8 – 16 hrs Door-to-Door",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Colombo Day Tours — Private Chauffeur-Guided Sri Lanka | Ceylon Voyage",
    "seoDescription": "Private day tours from Colombo and Negombo to Sigiriya, Dambulla, Galle Dutch Fort, Yala National Park, and Colombo city landmarks. Zero forced shop stops."
  },
  "kandy-day": {
    "key": "kandy-day",
    "label": "Kandy Day Tours",
    "shortLabel": "Kandy Day",
    "parentGroup": "day-tours",
    "eyebrow": "DEPARTING ROYAL KANDY",
    "title": "Kandy Day Tours",
    "titleHtml": "Kandy <em>Day Tours</em>",
    "subtitle": "Use Sri Lanka’s sacred hill capital as your quiet base for private excursions into misty Nuwara Eliya tea country, Sigiriya Lion Rock, Minneriya elephant gatherings, and Pinnawala.",
    "heroImage": "assets/images/tours/kandy-temple-of-tooth.webp",
    "statCountLabel": "5 Day Excursions",
    "statDurationLabel": "7 – 12 hrs Door-to-Door",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Kandy Day Tours — Private Chauffeur-Guided Sri Lanka | Ceylon Voyage",
    "seoDescription": "Private day excursions from Kandy to Nuwara Eliya tea country, Sigiriya Lion Rock, Minneriya elephant safari, Pinnawala riverbank viewing, and Kandy heritage."
  },
  "honeymoon": {
    "key": "honeymoon",
    "label": "Honeymoon Tours",
    "shortLabel": "Honeymoon",
    "parentGroup": "round-tours",
    "eyebrow": "INTIMATE JOURNEYS FOR TWO",
    "title": "Honeymoon Tour Packages",
    "titleHtml": "Honeymoon <em>Tour Packages</em>",
    "subtitle": "Tea-planter bungalows, unhurried sunrise viewpoints, private coastal coves, and thoughtful space to breathe — romantic Sri Lanka routes shaped purely around the two of you.",
    "heroImage": "assets/images/what-to-do/romantic-sri-lanka.webp",
    "statCountLabel": "2 Honeymoon Routes",
    "statDurationLabel": "7 & 12 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Honeymoon Tour Packages — Private Chauffeur-Guided | Ceylon Voyage",
    "seoDescription": "Unhurried 7-day and 12-day Sri Lanka honeymoon tours featuring tea-planter bungalows, scenic rail journeys, private safaris, and quiet Indian Ocean beaches."
  },
  "budget": {
    "key": "budget",
    "label": "Budget Value Tours",
    "shortLabel": "Budget",
    "parentGroup": "round-tours",
    "eyebrow": "SMART-VALUE PRIVATE TRAVEL",
    "title": "Budget Value Tours",
    "titleHtml": "Budget Value <em>Tours</em>",
    "subtitle": "Thoughtfully paced routes that preserve full private AC comfort and a dedicated local chauffeur-guide while keeping daily driving distances and boutique guesthouse stays smartly priced.",
    "heroImage": "assets/images/tours/nine-arch-bridge-train.webp",
    "statCountLabel": "6 Smart-Value Routes",
    "statDurationLabel": "3 – 6 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Budget Value Tours (3–6 Days) — Private AC Travel | Ceylon Voyage",
    "seoDescription": "Six smart-value 3 to 6-day Sri Lanka private tours with a dedicated AC vehicle, licensed chauffeur-guide, flexible hotels, and zero forced shop stops."
  },
  "ramayana": {
    "key": "ramayana",
    "label": "Ramayana Trail Tours",
    "shortLabel": "Ramayana",
    "parentGroup": "round-tours",
    "eyebrow": "SACRED HERITAGE & PILGRIMAGE",
    "title": "Ramayana Trail Tours",
    "titleHtml": "Ramayana Trail <em>Tours</em>",
    "subtitle": "Journey with quiet reverence across Sri Lanka’s revered coastal kovils, misty highland Ashok Vatika shrines, and ancient temples — paced comfortably for families and elders.",
    "heroImage": "assets/images/tours/seetha-amman-temple.webp",
    "statCountLabel": "4 Pilgrimage Circuits",
    "statDurationLabel": "5 – 11 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Ramayana Trail Tour Packages (5–11 Days) | Ceylon Voyage",
    "seoDescription": "Reverently paced 5 to 11-day Sri Lanka Ramayana Trail pilgrimage tours across Munneswaram, Seetha Amman, Ramboda Hanuman, Koneswaram, and sacred island shrines."
  },
  "cultural": {
    "key": "cultural",
    "label": "Cultural & Heritage Tours",
    "shortLabel": "Cultural",
    "parentGroup": "round-tours",
    "eyebrow": "ANCIENT KINGDOMS & UNESCO SITES",
    "title": "Cultural & Heritage Tours",
    "titleHtml": "Cultural &amp; Heritage <em>Tours</em>",
    "subtitle": "Walk two millennia of island civilization through Anuradhapura’s monumental stupas, Sigiriya’s sky palace, Polonnaruwa’s stone carvings, Dambulla’s cave murals, and sacred Kandy.",
    "heroImage": "assets/images/what-to-do/heritage-sri-lanka.webp",
    "statCountLabel": "2 Heritage Circuits",
    "statDurationLabel": "5 & 12 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Cultural & Heritage Tours (5 & 12 Days) | Ceylon Voyage",
    "seoDescription": "Private 5-day and 12-day UNESCO cultural circuits exploring Anuradhapura, Sigiriya, Polonnaruwa, Dambulla Cave Temple, sacred Kandy, and Galle Fort."
  },
  "east-coast": {
    "key": "east-coast",
    "label": "East Coast Tours",
    "shortLabel": "East Coast",
    "parentGroup": "round-tours",
    "eyebrow": "MAY TO SEPTEMBER SUNSHINE",
    "title": "East Coast Tours",
    "titleHtml": "East Coast <em>Tours</em>",
    "subtitle": "When western coasts catch monsoon breezes, Sri Lanka’s eastern arc glows with glassy turquoise bays in Trincomalee and Pasikudah and mellow point-break surf in Arugam Bay.",
    "heroImage": "assets/images/tours/trincomalee-nilaveli-beach.webp",
    "statCountLabel": "4 East Coast Routes",
    "statDurationLabel": "8 – 14 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka East Coast Tour Packages — May to Sep Sunshine | Ceylon Voyage",
    "seoDescription": "May to September private East Coast Sri Lanka tours pairing Sigiriya and Kandy with Trincomalee, Nilaveli, Pasikudah, Kalkudah, Batticaloa, and Arugam Bay."
  },
  "beach": {
    "key": "beach",
    "label": "Beach Escape Tours",
    "shortLabel": "Beach",
    "parentGroup": "round-tours",
    "eyebrow": "PALM-FRINGED INDIAN OCEAN BAYS",
    "title": "Beach Escape Tours",
    "titleHtml": "Beach Escape <em>Tours</em>",
    "subtitle": "Golden coves, calm reef lagoons, whale-watching horizons, and sunset walks along Dutch colonial ramparts — unhurried coastal circuits across Sri Lanka’s sunlit southern and western shores.",
    "heroImage": "assets/images/tours/unawatuna-golden-beach.webp",
    "statCountLabel": "2 Coastal Escapes",
    "statDurationLabel": "8 & 10 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Beach Escape Tours (8 & 10 Days) | Ceylon Voyage",
    "seoDescription": "Private 8-day and 10-day Sri Lanka beach tours connecting Kalpitiya, Bentota, Hikkaduwa, Galle Fort, Unawatuna, Weligama, and Mirissa at your own coastal pace."
  },
  "wildlife": {
    "key": "wildlife",
    "label": "Wildlife & Safari Tours",
    "shortLabel": "Wildlife",
    "parentGroup": "round-tours",
    "eyebrow": "TRACKS, FORESTS & WETLANDS",
    "title": "Wildlife & Safari Tours",
    "titleHtml": "Wildlife &amp; Safari <em>Tours</em>",
    "subtitle": "An immersive naturalist’s circuit spanning Wilpattu, Minneriya, Knuckles cloud forest, Horton Plains, Yala, Bundala wetlands, and Sinharaja rainforest in private 4×4 comfort.",
    "heroImage": "assets/images/tours/yala-leopard.webp",
    "statCountLabel": "1 Expedition Route",
    "statDurationLabel": "15 Days / 14 Nights",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Wildlife & Safari Tour Package (15 Days) | Ceylon Voyage",
    "seoDescription": "Private 15-day Sri Lanka wildlife expedition spanning Wilpattu, Minneriya, Knuckles Range, Horton Plains, Yala, Bundala wetlands, and Sinharaja rainforest."
  },
  "sightseeing": {
    "key": "sightseeing",
    "label": "Sightseeing Round Tours",
    "shortLabel": "Sightseeing",
    "parentGroup": "round-tours",
    "eyebrow": "COMPLETE ISLAND DISCOVERY",
    "title": "Sightseeing Round Tours",
    "titleHtml": "Sightseeing <em>Round Tours</em>",
    "subtitle": "Sixteen distinct private circuits from three-day southern escapes to an eighteen-day north-to-south odyssey — each crafted with its own geographic rhythm, coast, and depth.",
    "heroImage": "assets/images/tours/hill-country-scenic-train.webp",
    "statCountLabel": "16 Sightseeing Circuits",
    "statDurationLabel": "3 – 18 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Sightseeing Round Tours (3–18 Days) | Ceylon Voyage",
    "seoDescription": "Sixteen distinct private Sri Lanka sightseeing circuits from 3 to 18 days — tailored across UNESCO kingdoms, highland trains, safaris, surf bays, and coastal forts."
  },
  "cultural-ramayana": {
    "key": "cultural-ramayana",
    "label": "Cultural & Ramayana Tours",
    "shortLabel": "Cultural & Ramayana",
    "parentGroup": "round-tours",
    "isAlias": true,
    "includesCategories": [
      "ramayana",
      "cultural"
    ],
    "eyebrow": "SACRED & ANCIENT SRI LANKA",
    "title": "Cultural & Ramayana Tours",
    "titleHtml": "Cultural &amp; <em>Ramayana Tours</em>",
    "subtitle": "Explore Sri Lanka’s UNESCO royal capitals alongside revered Ramayana pilgrimage shrines on privately chauffeured, respectfully paced routes.",
    "heroImage": "assets/images/tours/koneswaram-temple-trincomalee.webp",
    "statCountLabel": "6 Heritage & Sacred Routes",
    "statDurationLabel": "5 – 12 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Cultural & Ramayana Tours | Ceylon Voyage",
    "seoDescription": "Explore Sri Lanka’s UNESCO royal capitals alongside revered Ramayana pilgrimage shrines on privately chauffeured, respectfully paced routes."
  },
  "beach-wildlife": {
    "key": "beach-wildlife",
    "label": "Beach & Wildlife Tours",
    "shortLabel": "Beach & Wildlife",
    "parentGroup": "round-tours",
    "isAlias": true,
    "includesCategories": [
      "beach",
      "wildlife"
    ],
    "eyebrow": "SAFARI TRACKS & GOLDEN BAYS",
    "title": "Beach & Wildlife Tours",
    "titleHtml": "Beach &amp; <em>Wildlife Tours</em>",
    "subtitle": "Pair Sri Lanka’s premier national parks and rainforest reserves with calm turquoise lagoons, southern surf bays, and colonial fort sunsets.",
    "heroImage": "assets/images/tours/mirissa-coconut-tree-hill.webp",
    "statCountLabel": "3 Coast & Safari Routes",
    "statDurationLabel": "8 – 15 Days",
    "statPromiseLabel": "100% Private AC Vehicle · Zero Forced Stops",
    "seoTitle": "Sri Lanka Beach & Wildlife Tours | Ceylon Voyage",
    "seoDescription": "Pair Sri Lanka’s premier national parks and rainforest reserves with calm turquoise lagoons, southern surf bays, and colonial fort sunsets."
  }
};

  const SHARED_UI = {
  "priceNote": "Indicative private tour estimate per person",
  "hub": {
    "breadcrumbPrefix": [
      "Home",
      "Tours"
    ],
    "sharedStatPromise": "100% Private AC Vehicle · Zero Forced Stops",
    "filters": {
      "durationLabel": "Duration",
      "durationOptions": [
        {
          "value": "all",
          "label": "Any Duration"
        },
        {
          "value": "1",
          "label": "Day Tour (1 Day)"
        },
        {
          "value": "3-5",
          "label": "Short Break (3–5 Days)"
        },
        {
          "value": "6-8",
          "label": "Classic Week (6–8 Days)"
        },
        {
          "value": "9-12",
          "label": "Extended Circuit (9–12 Days)"
        },
        {
          "value": "13-18",
          "label": "Grand Odyssey (13–18 Days)"
        }
      ],
      "seasonLabel": "Best Season",
      "seasonOptions": [
        {
          "value": "all",
          "label": "All Seasons"
        },
        {
          "value": "nov-apr",
          "label": "Nov – Apr (South & West)"
        },
        {
          "value": "may-sep",
          "label": "May – Sep (East Coast & Gathering)"
        },
        {
          "value": "year-round",
          "label": "Year-Round Routes"
        }
      ],
      "searchLabel": "Search tour packages",
      "searchPlaceholder": "Search Sigiriya, Ramayana, surf, 8 days...",
      "searchClearLabel": "Clear tour search",
      "currencyLabel": "Display Currency",
      "currencyOptions": [
        "USD",
        "EUR",
        "GBP",
        "AUD"
      ],
      "currencyHelperNote": "Display estimate only. Final quotes are itemized clearly in USD or your preferred currency.",
      "resetLabel": "Reset filters"
    },
    "card": {
      "roundPriceLabel": "Indicative · 4★ Tier",
      "dayPriceLabel": "Indicative · Private Sedan",
      "ctaLabel": "Explore Package →",
      "gridFootnote": "*Indicative private tour estimates per person based on two adults sharing. Every route can be adjusted by hotel tier, vehicle-only option, or extra nights."
    },
    "emptyState": {
      "title": "No preset route matches those exact filters",
      "body": "Every Ceylon Voyage itinerary is private and flexible — we regularly combine coasts, adjust durations, or build a fresh loop around your exact travel dates.",
      "resetCta": "Reset All Filters",
      "customCta": "Design a Custom Route →",
      "customHref": "index.html#trip-planner"
    },
    "customBanner": {
      "eyebrow": "BESPOKE ROUTE DESIGN",
      "title": "Want to Blend Two Routes — or Start From Scratch?",
      "titleHtml": "Want to Blend Two Routes — <em>or Start From Scratch?</em>",
      "body": "Add two nights in Galle to a highland rail trip, flip a winter itinerary to the East Coast for July, or travel chauffeur-only with hotels you have already booked. Share your dates and our Colombo planners will draft a custom day-by-day route with zero obligation.",
      "primaryCta": "Build My Custom Itinerary →",
      "primaryHref": "index.html#trip-planner",
      "secondaryCta": "Ask Our Colombo Desk"
    },
    "wishlistDrawer": {
      "triggerLabel": "My Trip",
      "eyebrow": "PERSONAL SHORTLIST",
      "title": "Your Sri Lanka Trip Shortlist",
      "titleHtml": "Your Sri Lanka <em>Trip Shortlist</em>",
      "tabToursLabel": "Saved Tours",
      "tabPlacesLabel": "Saved Places",
      "emptyBody": "Tap the heart on any tour package or destination to gather ideas here. When you’re ready, we’ll weave your favorites into one seamless private itinerary.",
      "primaryCta": "Request Quote for My Shortlist",
      "whatsappCta": "Send Shortlist via WhatsApp",
      "whatsappFallbackCta": "Copy Shortlist & Open Inquiry Form",
      "clearLabel": "Clear shortlist"
    }
  },
  "hotelTiers": [
    {
      "key": "3-star",
      "title": "3★ Boutique",
      "shortLabel": "3★",
      "tag": null,
      "description": "Clean, locally owned boutique guesthouses and character lodges chosen for warm Sri Lankan hospitality and daily breakfast."
    },
    {
      "key": "4-star",
      "title": "4★ Heritage",
      "shortLabel": "4★",
      "tag": "Recommended",
      "isDefault": true,
      "description": "Handpicked 4-star resorts, hill-country estates, and charming heritage stays balancing serene locations with effortless comfort."
    },
    {
      "key": "5-star",
      "title": "5★ Luxury Villa",
      "shortLabel": "5★",
      "tag": null,
      "description": "Five-star tea-planter bungalows, private-pool coastal villas, and flagship wildlife sanctuaries for unhurried island luxury."
    },
    {
      "key": "chauffeur-only",
      "title": "Chauffeur & Vehicle Only",
      "shortLabel": "Chauffeur-Only",
      "tag": "Flexible",
      "description": "Prefer to book your own hotels? Travel with our private AC vehicle, fuel, highway tolls, and dedicated licensed chauffeur-guide."
    }
  ],
  "vehicleTiers": [
    {
      "key": "sedan",
      "title": "Private Sedan",
      "shortLabel": "Sedan",
      "idealParty": "1–2 Guests",
      "tag": "Popular",
      "isDefault": true,
      "description": "Quiet, modern air-conditioned hybrid sedan (Toyota Prius / Axio or similar) — smooth and efficient for couples and solo travelers."
    },
    {
      "key": "suv-van",
      "title": "Luxury SUV / KDH Van",
      "shortLabel": "SUV / KDH Van",
      "idealParty": "3–6 Guests",
      "tag": null,
      "description": "Elevated SUV or spacious Toyota HiAce KDH High-Roof with reclining seats, dual rear air-conditioning, and generous legroom for families or small groups."
    },
    {
      "key": "mini-coach",
      "title": "Executive Mini-Coach",
      "shortLabel": "Mini-Coach",
      "idealParty": "7–12 Guests",
      "tag": null,
      "description": "Comfortable private air-conditioned tourist mini-coach with dedicated luggage space for multi-generational families and private groups."
    }
  ],
  "vehicleTiersCaption": "Every day tour is 100% private to your party with hotel pickup, drop-off, fuel, expressway tolls, and chilled drinking water included.",
  "hotelTiersHeading": "Choose Your Comfort Style",
  "hotelTiersHelper": "Select a tier below to update the indicative estimate — or mix tiers across different regions when we finalize your custom quote.",
  "vehicleTiersHeading": "Choose Your Private Vehicle",
  "trustCard": {
    "eyebrow": "THE CEYLON VOYAGE PROMISE",
    "title": "Private Chauffeur-Guide · Zero Forced Tourist-Shop Detours",
    "titleHtml": "Private Chauffeur-Guide · <em>Zero Forced Tourist-Shop Detours</em>",
    "pillars": [
      {
        "id": "zero-detours",
        "title": "Zero Commission Detours",
        "description": "We never steer guests into unrequested spice gardens, gem showrooms, or tourist-trap buffets. If you would like to browse Ceylon tea, handlooms, or crafts, we recommend vetted makers strictly at your request."
      },
      {
        "id": "licensed-guide",
        "title": "Licensed Local Chauffeur-Guide",
        "description": "One dedicated English-speaking Sri Lankan host accompanies your entire route — handling road logistics, temple etiquette, and hidden local lunch spots.",
        "credentialFallback": "Licensed Local Operator"
      },
      {
        "id": "your-pace",
        "title": "Your Pace, Every Morning",
        "description": "Start early to climb Sigiriya before the midday sun, linger over an extra pot of highland tea, or pause spontaneously for king coconut by the roadside."
      }
    ]
  },
  "sharedFaqs": [
    {
      "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
      "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
    },
    {
      "q": "How do quotes, deposits, and cancellation terms work?",
      "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
    },
    {
      "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
      "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
    },
    {
      "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
      "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
    }
  ],
  "detailUi": {
    "galleryTrigger": "+ View Photos",
    "lightboxPrev": "Previous photo",
    "lightboxNext": "Next photo",
    "lightboxClose": "Close photo gallery",
    "saveLabel": "Save to My Trip",
    "savedLabel": "Saved in My Trip",
    "shareLabel": "Share",
    "shareCopiedToast": "Package link copied to clipboard.",
    "glanceLabels": {
      "duration": "Duration",
      "startEnd": "Start & End",
      "pace": "Travel Pace",
      "bestSeason": "Best Months",
      "vehicleGuide": "Vehicle & Guide",
      "hotelTiersRound": "Hotel Tiers",
      "hotelTiersDay": "Format"
    },
    "overviewEyebrow": "THE JOURNEY",
    "overviewTitle": "About This Itinerary",
    "routeEyebrow": "ON THIS ROUTE",
    "routeTitle": "Destinations You Will Explore",
    "itineraryEyebrow": "DAY-BY-DAY FLOW",
    "itineraryTitleRound": "Day-by-Day Itinerary",
    "itineraryTitleRoundHtml": "Day-by-Day <em>Itinerary</em>",
    "itineraryTitleDay": "Full-Day Schedule",
    "itineraryTitleDayHtml": "Full-Day <em>Schedule</em>",
    "expandAll": "Expand All",
    "collapseAll": "Collapse All",
    "stepMetaLabels": {
      "drive": "Drive",
      "stops": "Key Stops",
      "meals": "Meals",
      "overnight": "Overnight",
      "dropOff": "Return Drop-Off",
      "optionalUpgrade": "Optional Upgrade"
    },
    "tabIncluded": "What’s Included",
    "tabNotIncluded": "Not Included",
    "faqEyebrow": "COMMON QUESTIONS",
    "faqTitle": "Planning This Tour",
    "faqTitleHtml": "Planning <em>This Tour</em>",
    "relatedEyebrow": "KEEP EXPLORING",
    "relatedTitle": "Similar Private Journeys",
    "relatedTitleHtml": "Similar Private <em>Journeys</em>",
    "relatedAllLink": "View All 46 Packages →",
    "unknownSlug": {
      "eyebrow": "ITINERARY NOT FOUND",
      "title": "We couldn’t find that exact route",
      "body": "The link may have moved or been typed incorrectly. Browse all 46 private day tours and multi-day circuits below, or tell our Colombo planners what you have in mind.",
      "primaryCta": "Browse All 46 Packages →",
      "primaryHref": "tours.html",
      "secondaryCta": "Design a Custom Route",
      "secondaryHref": "index.html#trip-planner"
    },
    "sidebar": {
      "eyebrow": "100% PRIVATE TOUR",
      "estimateNote": "Indicative estimate based on 2 guests sharing. Exact itemized quote confirmed cleanly by our Colombo desk.",
      "dayEstimateNote": "Indicative private day excursion estimate per person. Exact itemized quote confirmed cleanly by our Colombo desk.",
      "selectedRoutePrefix": "Selected Route:",
      "fields": {
        "nameLabel": "Full Name *",
        "namePlaceholder": "e.g., Clara & Daniel",
        "contactLabel": "Email or WhatsApp *",
        "contactPlaceholder": "name@email.com or your WhatsApp number",
        "dateLabel": "Preferred Arrival Date",
        "travelersLabel": "Travelers",
        "travelersOptions": [
          "1 Guest",
          "2 Guests",
          "3–4 Guests",
          "5–6 Guests",
          "7+ Guests"
        ],
        "notesLabel": "Custom Notes (Optional)",
        "notesPlaceholder": "e.g., Add Kandy–Ella train seats, extra Galle night, vegetarian meals, or child seat..."
      },
      "submitCta": "Request Free Custom Quote",
      "whatsappCta": "Customize via WhatsApp",
      "whatsappFallbackCta": "Copy Trip Brief & Enquire",
      "whatsappFallbackBanner": "Our direct WhatsApp line is being finalized — your selected route and tier details have been copied and pre-filled into the quote form above. Submit below and our Colombo desk will reply shortly.",
      "validationName": "Please enter your name so we know how to address your itinerary.",
      "validationContact": "Please add an email address or WhatsApp number so our planner can send your quote.",
      "confirmationTitle": "Your Custom Inquiry Is Ready",
      "confirmationCopyBtn": "Copy Summary to Clipboard",
      "confirmationCopyToast": "Inquiry summary copied.",
      "riskReversal": [
        "No deposit to plan",
        "Free itinerary revisions"
      ]
    },
    "mobileBar": {
      "whatsappLabel": "WhatsApp",
      "whatsappFallbackLabel": "Copy Brief",
      "enquireLabel": "Enquire"
    }
  },
  "sharedEssentials": {
    "etaVisaAndMeetGreet": {
      "title": "ETA Visa & CMB Airport Meet-and-Greet",
      "summary": "All foreign visitors (except Sri Lankan citizens and select diplomatic categories) require an Electronic Travel Authorization (ETA) approved online before boarding at the official government portal (eta.gov.lk).",
      "details": [
        "Fee Waiver & Standard Tariffs: Citizens of 40 eligible countries (including the UK, USA, EU nations, Australia, Canada, India, China, and Japan) qualify for a fee-free 30-day double-entry tourist ETA, though advance online application remains mandatory. Standard nationalities pay USD 50 online (SAARC nationals outside the waiver list USD 20); children under 12 are free across all nationalities.",
        "Arrival Logistics: Your licensed chauffeur-guide monitors your flight status and waits inside the Bandaranaike International Airport (CMB) arrivals paging hall holding a personalized Ceylon Voyage signboard.",
        "First-Hour Support: Complimentary assistance with local tourist SIM/eSIM counters, official bank currency exchange, and ATMs inside the arrivals terminal before departing directly to your hotel."
      ]
    },
    "vehicleMatrix": {
      "title": "Private Air-Conditioned Vehicle Size Matrix",
      "summary": "Every journey is 100% private to your party — never a shared bus or seat-in-coach transfer. Vehicles are modern, fully insured, dual-AC equipped, and stocked daily with chilled drinking water.",
      "tiers": [
        {
          "partySize": "1–2 Guests",
          "vehicle": "Private AC Hybrid Sedan",
          "examples": "Toyota Prius, Toyota Axio, or Honda Grace",
          "luggage": "Up to 2 large suitcases + 2 cabin bags"
        },
        {
          "partySize": "3–4 Guests",
          "vehicle": "Elevated AC SUV or Flat-Roof KDH Van",
          "examples": "Mitsubishi Outlander, Toyota Prado, or Toyota HiAce Flat-Roof",
          "luggage": "Up to 4 large suitcases + 4 cabin bags"
        },
        {
          "partySize": "5–8 Guests",
          "vehicle": "Spacious High-Roof AC Van",
          "examples": "Toyota HiAce KDH High-Roof with reclining seats & dual rear AC",
          "luggage": "Up to 6–8 large suitcases + daypacks"
        },
        {
          "partySize": "9+ Guests",
          "vehicle": "Executive Tourist Mini-Coach",
          "examples": "Toyota Coaster / Rosa (15–29 seater) with dedicated luggage bay",
          "luggage": "Full group luggage plus overhead cabin storage"
        }
      ],
      "extras": "Complimentary baby seats or child booster seats are provided on request when confirmed at booking."
    },
    "templeAndCulturalDressCode": {
      "title": "Temple & Cultural Dress Code",
      "summary": "Modest, respectful attire is required at all Buddhist temples, Hindu kovils, and sacred heritage zones including Kandy, Anuradhapura, Polonnaruwa, and Dambulla.",
      "guidelines": [
        "Cover shoulders and knees cleanly for all genders; a lightweight cotton shawl or wrap sarong kept in your daypack works seamlessly over warm-weather clothing.",
        "Footwear and hats must be removed before entering temple precincts. Pack a pair of dark, washable socks for walking across sun-heated stone courtyards at midday.",
        "Photography: Never pose with your back turned toward a Buddha statue (a strict cultural courtesy across Sri Lanka), and keep flash switched off inside ancient cave shrines and painted sanctuaries."
      ]
    },
    "dietaryOptions": {
      "title": "Dietary & Allergen Support",
      "summary": "Sri Lankan cuisine is naturally rice-and-coconut-milk based, making it one of Asia's easiest destinations for plant-based, religious, and allergen-conscious travelers.",
      "options": [
        "Vegetarian & Vegan: Effortless island-wide; traditional lentil dhal, jackfruit curries, hoppers, string hoppers, and tropical fruit plates are dairy-free by default.",
        "Pure Vegetarian / Jain / Sattvic: Carefully pre-arranged for Ramayana Trail and Indian guests, pairing vetted pure-veg restaurants with advance hotel kitchen briefings (no onion/garlic upon request).",
        "Halal-Friendly: Widely available in Colombo, Kandy, Galle, Trincomalee, Arugam Bay, and major resort hotels.",
        "Gluten-Free & Nut Allergies: Rice-flour staples (hoppers, pittu, rice & curry) are naturally gluten-free. Share any severe allergy (cashew, peanut, shellfish, celiac) at booking so your chauffeur-guide and hotel chefs are briefed ahead of every meal."
      ]
    },
    "tippingAndCurrency": {
      "title": "Currency, Payments & Voluntary Tipping",
      "summary": "The local currency is the Sri Lankan Rupee (LKR). Major 3-star to 5-star hotels and urban restaurants accept Visa and Mastercard, while LKR cash is handy for local cafés, tuk-tuks, temple kiosks, and rural stops.",
      "guidance": [
        "ATMs & Exchange: Reliable bank ATMs (Commercial Bank, Sampath, HNB) operate at CMB Airport and in all regional towns; exchange counters at CMB offer competitive rates.",
        "Voluntary Tipping Benchmarks: Tipping is never mandatory but warmly appreciated for attentive service. Typical international guidelines: Private chauffeur-guide USD 10–15 per day (per vehicle/party), private safari tracker USD 5–10 per game drive, certified site guide USD 5–10 per visit, hotel porters LKR 300–500 per bag, and restaurants 10% where a service charge is not already added."
      ]
    },
    "ticketAndSafariTransparency": {
      "title": "Entrance Ticket, Safari & Scenic Train Transparency",
      "summary": "Ceylon Voyage operates with complete pricing clarity — government entry tickets are never inflated, and every quote states clearly whether permits and safari jeeps are pre-bundled or paid directly at official counters.",
      "points": [
        "UNESCO Cultural Triangle (Central Cultural Fund): Indicative foreign adult tariffs are approx. USD 35 for Sigiriya Rock Fortress, USD 30 each for Anuradhapura and Polonnaruwa, USD 10 for Dambulla Cave Temple, USD 10 for Kandy Temple of the Tooth, and USD 12 for Peradeniya Gardens (payable in LKR at official daily exchange rate; SAARC passport holders and children aged 6–12 receive 50% discounts at CCF sites).",
        "National Parks & Private 4x4 Safaris: Department of Wildlife Conservation (DWC) permits for Yala, Wilpattu, Minneriya, Kaudulla, Udawalawe, and Horton Plains carry a USD 25 base adult fee plus vehicle fee, service charge, and 18% VAT (approx. USD 35–42 per adult for 2 guests sharing), separate from private 4x4 safari jeep hire (approx. USD 45–65 per half-day jeep when not already bundled).",
        "Highland Scenic Train: Sri Lanka Railways releases reserved observation/1st/2nd-class seats approximately 30 days ahead; we coordinate early bookings while your private vehicle transfers your luggage seamlessly door-to-door.",
        "Ethical Wildlife Standard: Private 4x4 safaris strictly respect park speed limits and animal spacing, and Ceylon Voyage never promotes elephant riding or intrusive wildlife handling."
      ]
    },
    "customizationAndCancellation": {
      "title": "Flexible Customization, Deposits & Cancellation",
      "summary": "Every package serves as a private starting blueprint — adjust nights, mix 3-star, 4-star, and 5-star hotel tiers by region, travel Chauffeur & Vehicle Only, or flip coasts to follow dry sunshine.",
      "terms": [
        "Zero Deposit to Plan: Free custom itinerary drafting and unlimited route revisions before you commit.",
        "Dual-Monsoon Flexibility: South & West Coasts (Bentota, Galle, Mirissa) shine Nov–Apr; East Coast bays (Trincomalee, Pasikudah, Arugam Bay) shine May–Sep. Any multi-day route can swap its beach finale to match your travel month.",
        "Written Confirmation Terms: Booking deposits, balance schedules, and free date-change or cancellation windows are confirmed transparently in writing on your itemized quote prior to payment."
      ]
    }
  }
};

  const TOURS = [
  {
    "slug": "colombo-city-day-tour",
    "title": "Colombo City Day Tour",
    "category": "colombo-day",
    "categoryLabel": "Colombo Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (8–10 hrs)",
    "badge": "PRIVATE DAY TOUR",
    "bestseller": false,
    "tagline": "Discover Sri Lanka's coastal capital where serene Buddhist shrines, Geoffrey Bawa's tropical modernism, colonial courtyards, and Indian Ocean sunsets unfold at an unhurried pace.",
    "startEnd": "Colombo Hotel, Colombo Port, or CMB Airport",
    "bestSeason": "Year-Round (Driest Dec – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Easy · Urban Private AC Drives (15–30 min hops)",
    "idealFor": "First-time visitors, stopover travelers, architecture & food lovers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 70,
      "suv-van": 55,
      "mini-coach": 42
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/sltda/colombo.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/colombo.webp",
        "alt": "Colombo coastal skyline and heritage architecture at dusk"
      },
      {
        "src": "assets/images/what-to-do/dining.webp",
        "alt": "Curated Sri Lankan culinary experience with aromatic spices"
      },
      {
        "src": "assets/images/what-to-do/sri-lankan-heritage.webp",
        "alt": "Ancient Sri Lankan architectural stone carvings and heritage shrine"
      },
      {
        "src": "assets/images/what-to-do/shopping.webp",
        "alt": "Artisanal Sri Lankan handlooms and curated craft boutique"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (8–10 hrs)",
      "startEnd": "Colombo Hotel, Colombo Port, or CMB Airport",
      "pace": "Easy · Urban Private AC Drives (15–30 min hops)",
      "bestSeason": "Year-Round (Driest Dec – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "Colombo is far more than an airport gateway — it is a layered maritime city where Dutch-era hospital courtyards, bustling Pettah spice alleys, white-washed independence arcades, and serene lakeside temples sit minutes apart. Traveling in your own air-conditioned vehicle with a licensed local host lets you slip past the traffic and step directly into the neighborhoods that give the capital its quiet warmth.\n\nWhether you have a full day before heading inland or a relaxed final afternoon before your flight, this private tour balances heritage landmarks with authentic flavors — from warm Ceylon coffee inside a restored colonial courtyard to sunset light spilling across Galle Face Green. Every stop is paced to your curiosity, with zero rushed group schedules or commission shops.",
    "storyParagraphs": [
      "Colombo is far more than an airport gateway — it is a layered maritime city where Dutch-era hospital courtyards, bustling Pettah spice alleys, white-washed independence arcades, and serene lakeside temples sit minutes apart. Traveling in your own air-conditioned vehicle with a licensed local host lets you slip past the traffic and step directly into the neighborhoods that give the capital its quiet warmth.",
      "Whether you have a full day before heading inland or a relaxed final afternoon before your flight, this private tour balances heritage landmarks with authentic flavors — from warm Ceylon coffee inside a restored colonial courtyard to sunset light spilling across Galle Face Green. Every stop is paced to your curiosity, with zero rushed group schedules or commission shops."
    ],
    "highlights": [
      "Explore lakeside Gangaramaya Temple and the tranquil Seema Malaka pavilion designed by Geoffrey Bawa.",
      "Stroll through historic Fort, the restored Old Dutch Hospital courtyard, and Pettah's atmospheric Red Mosque exterior.",
      "Pause at Independence Memorial Hall, Viharamahadevi Park, and Colombo National Museum (optional interior visit).",
      "Sip freshly brewed single-origin Ceylon tea or enjoy a curated Sri Lankan rice-and-curry or coastal seafood lunch.",
      "Close the afternoon along Galle Face Green as ocean breezes rise and street kites lift against the sunset."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "08:30 – 11:30",
        "title": "Historic Fort, Pettah & Heritage Architecture",
        "drive": "~25 mins city transfer",
        "stops": [
          "Colombo Fort",
          "Old Dutch Hospital",
          "Jami Ul-Alfar (Red Mosque) exterior",
          "Independence Square"
        ],
        "meals": "Morning king coconut or Ceylon coffee stop (own account)",
        "overnight": null,
        "dropOff": "Continuing in Colombo",
        "optionalUpgrade": "Ask your host to reserve a guided architectural visit to Geoffrey Bawa's Number 11 residence (advance booking required).",
        "desc": "Begin with a smooth hotel pickup while morning air is still cool. Pass the lighthouse clock tower and colonial-era facades of Colombo Fort before stepping into Pettah's vibrant market lanes to admire the red-and-white striped Jami Ul-Alfar Mosque, then retreat into the quiet stone colonnades of Independence Memorial Hall."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "11:30 – 14:30",
        "title": "Sacred Shrines & Curated Colombo Lunch",
        "drive": "~20 mins city transfer",
        "stops": [
          "Gangaramaya Temple",
          "Seema Malaka (Beira Lake)",
          "Curated Local Lunch"
        ],
        "meals": "Curated Colombo lunch stop (own account)",
        "overnight": null,
        "dropOff": "Continuing in Colombo",
        "optionalUpgrade": null,
        "desc": "Visit Gangaramaya Temple, an eclectic repository of Sri Lankan, Thai, and Indian Buddhist art, followed by its peaceful wooden meditation pavilion floating on Beira Lake. Break for an unhurried lunch at a trusted local favorite — from traditional clay-pot rice and curry to contemporary coastal dining inside the Old Dutch Hospital."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "14:30 – 17:00",
        "title": "Cinnamon Gardens, Museum & Artisanal Craft",
        "drive": "~20 mins city transfer",
        "stops": [
          "Cinnamon Gardens",
          "Colombo National Museum (optional)",
          "Local Design & Tea Boutiques"
        ],
        "meals": "Optional afternoon Ceylon tea tasting (own account)",
        "overnight": null,
        "dropOff": "Continuing in Colombo",
        "optionalUpgrade": null,
        "desc": "Glide along the tree-lined avenues of Cinnamon Gardens past the grand white colonial facade of the National Museum. Spend the warm hours either touring royal Kandyan regalia inside the museum or browsing Sri Lanka's genuinely curated independent design studios and ethical handloom galleries — strictly by choice."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "17:00 – 18:30",
        "title": "Indian Ocean Sunset at Galle Face Green",
        "drive": "~20–30 mins return transfer",
        "stops": [
          "Galle Face Green Promenade",
          "Colombo Hotel / CMB Drop-Off"
        ],
        "meals": "Optional isso wade (prawn fritter) tasting on the promenade",
        "overnight": null,
        "dropOff": "Colombo Hotel, Cruise Pier, or CMB Airport",
        "optionalUpgrade": null,
        "desc": "Join local families on the oceanfront lawn of Galle Face Green as the sun drops into the Indian Ocean behind the heritage Galle Face Hotel. Conclude with a calm private transfer back to your hotel, cruise terminal, or onward to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle dedicated solely to your party (sedan, SUV/van, or mini-coach).",
      "Licensed English-speaking Sri Lankan chauffeur-guide for the full day.",
      "Colombo hotel, cruise port, or CMB Airport pickup and drop-off (fuel & parking included).",
      "Chilled bottled drinking water in the vehicle throughout the day.",
      "Flexible urban routing with our Zero Forced Tourist-Shop Detours Guarantee."
    ],
    "notIncluded": [
      "Entrance fees to optional interior venues (Gangaramaya Temple, National Museum, Lotus Tower, or Number 11).",
      "Lunch, tea tastings, and personal beverages.",
      "Personal shopping and optional gratuities for your chauffeur-guide.",
      "International flights, visa (ETA), and personal travel insurance."
    ],
    "faqs": [
      {
        "q": "Can this tour begin directly from Bandaranaike International Airport (CMB) or Colombo Cruise Port?",
        "a": "Yes. We track your flight or cruise arrival time, store your luggage safely inside your private vehicle, and drop you at your Colombo hotel or back at the airport/port with generous buffer time."
      },
      {
        "q": "What should we wear for Gangaramaya Temple and religious stops?",
        "a": "Light, breathable clothing that covers shoulders and knees is required inside temple grounds, and footwear and hats are removed at the entrance. Your chauffeur always carries spare sarongs if needed."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Easy Urban Strolling",
    "approxDistanceKm": "~40 km city loop",
    "avgDailyDrive": "15–30 min urban hops (~2 hrs total driving)",
    "suitability": [
      "First-Time Visitors",
      "Cruise & Transit Stopovers",
      "Seniors & Reduced Mobility",
      "Families (All Ages)",
      "Architecture & Food Lovers"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Curated Local Lunch & Tea Stops Flexible (Own Account)",
    "dietaryNote": "Colombo offers Sri Lanka's broadest dining spectrum — effortless vegetarian, vegan, halal, gluten-free, and specialty seafood or fine-dining lunches.",
    "ticketGuidance": "No bundled tickets needed; optional interior entries paid directly at cost (Gangaramaya Temple ~USD 2, National Museum ~USD 5, Lotus Tower ~USD 20). Fort, Pettah, Independence Square, and Galle Face Green are free.",
    "packingNote": "Warm coastal humidity year-round (28–32 C). Wear breathable cotton, comfortable walking sandals, sunglasses, and carry a light scarf or shawl for Gangaramaya Temple plus a compact umbrella during May/Oct rain showers.",
    "hotelExamples": "Day Excursion · No Overnight Stay (door-to-door pickup and drop-off at your Colombo hotel, cruise port, or CMB Airport)"
  },
  {
    "slug": "colombo-to-yala-day-tour",
    "title": "Colombo to Yala Day Tour",
    "category": "colombo-day",
    "categoryLabel": "Colombo Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (14–16 hrs)",
    "badge": "WILDLIFE SAFARI",
    "bestseller": false,
    "tagline": "Travel smoothly down Sri Lanka's Southern Expressway for a private 4×4 jeep safari into Yala's dry-zone wilderness, home to elusive leopards, wild elephants, and coastal lagoons.",
    "startEnd": "Colombo / Negombo Hotel Pickup & Return",
    "bestSeason": "February – July (Peak) · Nov – Aug Open (Note: Block 1 typically observes a brief conservation closure in Sep–Oct; Block 5 or Udawalawe offered seamlessly)",
    "seasonKeys": [
      "nov-apr",
      "may-sep"
    ],
    "pace": "Active Day Trip · ~4–4.5 hrs each way via Southern Expressway",
    "idealFor": "Wildlife enthusiasts & business/stopover travelers based in Colombo",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 155,
      "suv-van": 120,
      "mini-coach": 105
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/tours/yala-leopard.webp",
    "gallery": [
      {
        "src": "assets/images/tours/yala-leopard.webp",
        "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
      },
      {
        "src": "assets/images/tours/wilpattu-national-park.webp",
        "alt": "Spotted chital deer herd grazing beside a tranquil villu lake in Wilpattu National Park"
      },
      {
        "src": "assets/images/tours/udawalawe-elephants.webp",
        "alt": "Wild Sri Lankan mother and baby elephant grazing in Udawalawe National Park"
      },
      {
        "src": "assets/images/sltda/colombo.webp",
        "alt": "Colombo coastal skyline and heritage architecture at dusk"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      },
      {
        "name": "Yala",
        "destId": "yala"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (14–16 hrs)",
      "startEnd": "Colombo / Negombo Hotel Pickup & Return",
      "pace": "Active Day Trip · ~4–4.5 hrs each way via Southern Expressway",
      "bestSeason": "February – July (Peak) · Nov – Aug Open (Note: Block 1 typically observes a brief conservation closure in Sep–Oct; Block 5 or Udawalawe offered seamlessly)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "Thanks to Sri Lanka's modern Southern Expressway, a remarkable single-day wildlife expedition from Colombo to Yala National Park is comfortably within reach for travelers on a tight schedule. Leaving the capital before sunrise in a private air-conditioned vehicle lets you rest along the highway and arrive at Tissamaharama refreshed for your dedicated 4×4 safari transfer.\n\nInside Yala's golden scrubland, granite outcrops, and shimmering coastal lagoons, your experienced safari tracker navigates quieter park trails in search of Sri Lankan leopards, sloth bears, spotted deer, mugger crocodiles, and painted storks. After your afternoon game drive, unwind in your private car for the direct expressway return to Colombo.",
    "storyParagraphs": [
      "Thanks to Sri Lanka's modern Southern Expressway, a remarkable single-day wildlife expedition from Colombo to Yala National Park is comfortably within reach for travelers on a tight schedule. Leaving the capital before sunrise in a private air-conditioned vehicle lets you rest along the highway and arrive at Tissamaharama refreshed for your dedicated 4×4 safari transfer.",
      "Inside Yala's golden scrubland, granite outcrops, and shimmering coastal lagoons, your experienced safari tracker navigates quieter park trails in search of Sri Lankan leopards, sloth bears, spotted deer, mugger crocodiles, and painted storks. After your afternoon game drive, unwind in your private car for the direct expressway return to Colombo."
    ],
    "highlights": [
      "Smooth early-morning expressway journey in a private AC vehicle with complimentary highway tolls.",
      "Dedicated private 4×4 safari jeep and experienced local wildlife tracker inside Yala National Park.",
      "Prime opportunity to observe Sri Lankan leopards, wild Asian elephants, sloth bears, and rich birdlife.",
      "Scenic coastal-scrubland landscapes spanning rocky monoliths, freshwater tanks, and windswept dunes.",
      "Thoughtfully timed southern lunch stop by Tissamaharama Lake before returning comfortably to Colombo."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "05:00 – 09:30",
        "title": "Pre-Dawn Colombo Departure via Southern Expressway",
        "drive": "~4–4.5 hrs · ~270 km via Southern Expressway",
        "stops": [
          "Colombo Hotel Pickup",
          "Southern Expressway Rest Stop (coffee & breakfast)"
        ],
        "meals": "Packed hotel breakfast or expressway café stop (own account)",
        "overnight": null,
        "dropOff": "Transferring to Yala Gateway (Tissamaharama)",
        "optionalUpgrade": null,
        "desc": "Depart Colombo early to glide effortlessly down the Southern Expressway while the island wakes. Stretch your legs at a clean highway rest pavilion for warm Ceylon tea or fresh hopper breakfast before arriving in verdant Tissamaharama, the peaceful lakeside gateway to Yala."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "09:30 – 13:30",
        "title": "Tissamaharama Rest & Curated Southern Lunch",
        "drive": "~30 mins to park gateway",
        "stops": [
          "Tissamaharama Lake",
          "Local Southern Lunch",
          "Jeep Briefing"
        ],
        "meals": "Curated Sri Lankan lunch near Tissamaharama (own account)",
        "overnight": null,
        "dropOff": "Continuing to Yala Park Gate",
        "optionalUpgrade": "Prefer a dawn safari? Ask us to depart Colombo at 02:00 AM (or upgrade to a 1-night tented camp stay) to enter Yala right at the 06:00 AM gate opening.",
        "desc": "Arrive ahead of the afternoon game-drive window, enjoy views of ancient Tissa Wewa reservoir framed by white stupas, and sit down to a fresh rice-and-curry lunch. Meet your dedicated safari driver-tracker, review ethical wildlife viewing guidelines, and transfer into an open-sided private 4×4 jeep."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "13:30 – 17:45",
        "title": "Private 4×4 Afternoon Game Drive in Yala",
        "drive": "~4 hrs inside Yala National Park",
        "stops": [
          "Yala National Park (Block 1 or quieter Block 5)"
        ],
        "meals": "Chilled water & light snacks in jeep",
        "overnight": null,
        "dropOff": "Return to Tissamaharama transfer point",
        "optionalUpgrade": null,
        "desc": "Enter Yala as the afternoon shadows lengthen and wildlife moves toward watering holes. Your private tracker reads fresh pugmarks and alarm calls along forest corridors, balancing iconic leopard boulders with quiet stretches of lagoon birdlife and grazing elephant families — never crowding other jeeps."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "17:45 – 22:00",
        "title": "Direct Private Expressway Return to Colombo",
        "drive": "~4–4.5 hrs via Southern Expressway",
        "stops": [
          "Expressway Dinner/Coffee Pause",
          "Colombo Hotel Drop-Off"
        ],
        "meals": "Optional expressway stop (own account)",
        "overnight": null,
        "dropOff": "Colombo Hotel",
        "optionalUpgrade": null,
        "desc": "Rejoin your air-conditioned private vehicle at dusk, recline your seat, and unwind during the smooth expressway return north. Arrive back at your Colombo hotel in the evening with memory cards full of wild Sri Lanka."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur for the full day.",
      "All fuel, parking charges, and Southern Expressway tolls both ways.",
      "Dedicated private 4×4 safari jeep with experienced local tracker (never shared with strangers).",
      "Chilled bottled drinking water in both the private car and safari jeep.",
      "Full ethical safari routing with zero forced tourist-shop stops."
    ],
    "notIncluded": [
      "Yala National Park official government entrance ticket & conservation fees (itemized cleanly or pre-bundled on request).",
      "Breakfast, lunch, dinner, and personal beverages.",
      "Binoculars or telephoto camera rental (available on request).",
      "Voluntary gratuities for your chauffeur and safari tracker."
    ],
    "faqs": [
      {
        "q": "Why is the pickup time so early, and is an afternoon safari better than a morning safari on a day trip?",
        "a": "Leaving Colombo around 05:00 AM lets you travel comfortably without an exhausting 02:00 AM wake-up and still catch Yala's golden-hour afternoon game drive (14:00–17:45), when leopards and elephants emerge to drink. If you specifically want the 06:00 AM gate opening, we can either schedule a 02:00 AM pickup or add a relaxed overnight stay near Yala."
      },
      {
        "q": "What happens if we travel in September or October when Yala Block 1 closes for conservation?",
        "a": "Yala Block 1 typically closes for roughly 4–6 weeks during September–October to protect wildlife during peak dry season. During those dates we seamlessly route you into Yala Block 5 (equally wild and quieter) or nearby Udawalawe National Park, famous for guaranteed wild elephant herds."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Long Seated Travel & Bumpy 4x4 Tracks",
    "approxDistanceKm": "~540 km round-trip",
    "avgDailyDrive": "4–4.5 hrs each way via Southern Expressway + ~4 hrs 4x4 safari",
    "suitability": [
      "Wildlife Enthusiasts",
      "Photographers",
      "Short-Stay & Business Travelers",
      "Adults & Older Children (6+)"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Packed Breakfast Box & Tissamaharama Lunch Stop Flexible (Own Account)",
    "dietaryNote": "Ask your Colombo hotel for a takeaway breakfast box before the pre-dawn departure; vegetarian, vegan, and halal Sri Lankan or Western lunches are easily arranged near Tissamaharama Lake.",
    "ticketGuidance": "Private 4x4 safari jeep, tracker, and all Southern Expressway tolls are included. Official Yala National Park DWC entry permit (~USD 35–42 per foreign adult including taxes/vehicle fees) is itemized at cost or pre-bundled on request. If Block 1 closes for conservation in Sep–Oct, we seamlessly route via Yala Block 5 or Udawalawe.",
    "packingNote": "Hot, dry scrubland (30–35 C) with red dust on safari tracks. Wear muted khaki/olive clothing, brimmed sunhat, sunglasses, high-SPF sunscreen, light scarf for dust, and carry binoculars and spare camera batteries.",
    "hotelExamples": "Day Excursion · No Overnight Stay (early pre-dawn pickup and late-evening return to your Colombo or Negombo hotel)"
  },
  {
    "slug": "colombo-to-dambulla-and-sigiriya-day-tour-with-village-safari",
    "title": "Colombo to Dambulla and Sigiriya Day Tour with Village Safari",
    "category": "colombo-day",
    "categoryLabel": "Colombo Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (13–15 hrs)",
    "badge": "BESTSELLER",
    "bestseller": true,
    "tagline": "Experience two UNESCO World Heritage icons — fifth-century Sigiriya Lion Rock and Dambulla's gilded cave temples — paired with an authentic Habarana village lake lunch.",
    "startEnd": "Colombo or Negombo Hotel Pickup & Return",
    "bestSeason": "Year-Round (Driest Jan – Sep)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Active UNESCO Day · ~3.5–4 hrs each way",
    "idealFor": "History lovers, culture seekers & short-stay travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 125,
      "suv-van": 90,
      "mini-coach": 72
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/tours/sigiriya-lion-rock.webp",
    "gallery": [
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/sltda/dambulla.webp",
        "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
      },
      {
        "src": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
        "alt": "Ancient stone steps, guardstones, and seated Buddha at Polonnaruwa Vatadage"
      },
      {
        "src": "assets/images/sltda/colombo.webp",
        "alt": "Colombo coastal skyline and heritage architecture at dusk"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (13–15 hrs)",
      "startEnd": "Colombo or Negombo Hotel Pickup & Return",
      "pace": "Active UNESCO Day · ~3.5–4 hrs each way",
      "bestSeason": "Year-Round (Driest Jan – Sep)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "If you have only one day to witness Sri Lanka's ancient heartland from Colombo, this thoughtfully timed route weaves together the island's grandest architectural wonder and its most serene rural rhythm. Departing early puts you in the Cultural Triangle before the midday heat peaks, allowing you to ascend King Kashyapa's sky citadel of Sigiriya past mirror walls, painted frescoes, and terraced water gardens.\n\nAt midday, step off the highway into a quiet Habarana village for a gentle catamaran crossing over a lotus-studded lake and a warm clay-pot lunch cooked over a wood fire by local hosts. On the return sweep south, pause inside Dambulla's cliffside caves — home to over 150 Buddha statues and centuries-old ceiling murals — before your private drive home to Colombo.",
    "storyParagraphs": [
      "If you have only one day to witness Sri Lanka's ancient heartland from Colombo, this thoughtfully timed route weaves together the island's grandest architectural wonder and its most serene rural rhythm. Departing early puts you in the Cultural Triangle before the midday heat peaks, allowing you to ascend King Kashyapa's sky citadel of Sigiriya past mirror walls, painted frescoes, and terraced water gardens.",
      "At midday, step off the highway into a quiet Habarana village for a gentle catamaran crossing over a lotus-studded lake and a warm clay-pot lunch cooked over a wood fire by local hosts. On the return sweep south, pause inside Dambulla's cliffside caves — home to over 150 Buddha statues and centuries-old ceiling murals — before your private drive home to Colombo."
    ],
    "highlights": [
      "Ascend UNESCO-listed Sigiriya Lion Rock Fortress past fifth-century water gardens, frescoes, and the Lion's Paw terrace.",
      "Glide across a quiet Habarana lake by traditional wooden catamaran surrounded by birdlife and lotus pads.",
      "Savor a home-cooked village rice-and-curry lunch prepared in clay pots over an open hearth.",
      "Explore the five illuminated sanctuaries of UNESCO Dambulla Royal Cave Temple overlooking the dry-zone plains.",
      "Travel door-to-door in a private AC vehicle with expressway routing and zero commission-shop stops."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "05:30 – 10:30",
        "title": "Early Colombo Departure & Sigiriya Lion Rock Ascent",
        "drive": "~3.5–4 hrs · ~170 km via Central Expressway section & Kurunegala",
        "stops": [
          "Colombo/Negombo Pickup",
          "Sigiriya Lion Rock Fortress"
        ],
        "meals": "Packed hotel breakfast or highway king-coconut pause",
        "overnight": null,
        "dropOff": "Continuing in Sigiriya / Habarana",
        "optionalUpgrade": "Prefer a less crowded rock climb with a direct view of Sigiriya? Ask your host to swap or add neighboring Pidurangala Rock.",
        "desc": "Leave Colombo early as golden light sweeps across coconut plantations and paddy fields toward the Cultural Triangle. Arrive at Sigiriya in time to walk the symmetrical royal water gardens, climb past the sheltered rock frescoes and polished Mirror Wall, and take in 360-degree jungle panoramas from the summit palace ruins."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "11:30 – 14:00",
        "title": "Authentic Habarana Village Safari & Clay-Pot Lunch",
        "drive": "~20 mins local countryside transfer",
        "stops": [
          "Habarana Lotus Lake Catamaran",
          "Village Homestead Kitchen"
        ],
        "meals": "Traditional village wood-fired rice-and-curry lunch (included or pre-bundled on request)",
        "overnight": null,
        "dropOff": "Continuing toward Dambulla",
        "optionalUpgrade": null,
        "desc": "Slow the pace down with a peaceful local village experience (skipping any animal-cart rides you prefer to avoid in favor of a scenic tuk-tuk or gentle walk). Drift across a calm reservoir by paddled catamaran and sit beneath a thatched veranda for fresh jackfruit curry, lake fish or vegetarian dishes, and crisp papadam cooked by village families."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "14:15 – 16:00",
        "title": "Dambulla Golden Rock Cave Temple",
        "drive": "~25 mins · 19 km",
        "stops": [
          "Dambulla Royal Cave Temple (UNESCO)"
        ],
        "meals": "Fresh tropical fruit or Ceylon tea stop (own account)",
        "overnight": null,
        "dropOff": "Departing for Colombo",
        "optionalUpgrade": null,
        "desc": "Climb the broad stone steps up Dambulla's dark granite massif to enter five cool, candle-scented cave shrines dating back to the 1st century BCE. Admire more than 2,100 square meters of intricate ceiling paintings and serene reclining Buddha statues looking out over the plains."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "16:00 – 19:45",
        "title": "Relaxed Private Return to Colombo",
        "drive": "~3.5–4 hrs return",
        "stops": [
          "Scenic Rest Pause",
          "Colombo or Negombo Hotel Drop-Off"
        ],
        "meals": "Optional tea/snack stop en route (own account)",
        "overnight": null,
        "dropOff": "Colombo or Negombo Hotel",
        "optionalUpgrade": null,
        "desc": "Settle back into cool AC comfort as sunset settles over the western lowlands. Arrive back at your Colombo or Negombo hotel in time for a relaxed dinner."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.",
      "All fuel, parking, and expressway toll fees from Colombo/Negombo and back.",
      "Coordinated Habarana village catamaran and homestead visit logistics.",
      "Daily chilled bottled water in the vehicle.",
      "Zero forced spice-garden or woodcarving-showroom stops."
    ],
    "notIncluded": [
      "Official UNESCO entrance tickets for Sigiriya Rock Fortress and Dambulla Cave Temple (itemized transparently or pre-bundled on request).",
      "Village lunch fee (if not pre-bundled), snacks, and personal beverages.",
      "Optional certified site guide inside Sigiriya Rock Fortress (arranged ethically at the gate if desired).",
      "Voluntary gratuities and personal travel insurance."
    ],
    "faqs": [
      {
        "q": "How strenuous is the climb up Sigiriya Lion Rock, and is there a gentler alternative?",
        "a": "Sigiriya involves roughly 1,200 well-maintained stone and metal steps with frequent shady landings, taking 45–60 minutes at a steady pace. Travelers who prefer not to climb to the summit can comfortably enjoy the royal water gardens and boulder gardens below, or view the rock dramatically across the moat."
      },
      {
        "q": "Does the village safari use bullock carts?",
        "a": "We default to a gentle village walk or local tuk-tuk ride alongside the wooden catamaran lake crossing, ensuring an authentic, respectful rural experience aligned with ethical animal-welfare preferences."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Moderate Stair Climbs & Full-Day Excursion",
    "approxDistanceKm": "~365 km round-trip",
    "avgDailyDrive": "3.5–4 hrs each way + local village transfers",
    "suitability": [
      "Culture & History Lovers",
      "Active Couples",
      "Families (8+)",
      "Short-Stay Visitors"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Traditional Habarana Village Clay-Pot Lunch Arranged (Pre-Bundled or Own Account)",
    "dietaryNote": "The Habarana village rice-and-curry lunch is naturally plant-based and dairy-free friendly; notify us ahead for strict vegan, mild spice, or allergen needs.",
    "ticketGuidance": "Official UNESCO entrance tickets are itemized at cost or pre-bundled on request: Sigiriya Rock Fortress (~USD 35 foreign adult; 50% off SAARC & children 6–12) and Dambulla Cave Temple (~USD 10). Habarana catamaran and village lunch (~USD 15–20 pp) can be bundled transparently. Optional licensed Sigiriya site guide available at the gate.",
    "packingNote": "Dry-zone heat (30–34 C) with ~1,200 steps at Sigiriya and ~360 stone steps at Dambulla. Wear grippy closed-toe trainers, breathable clothes, sunhat, and pack a light shoulder/knee wrap plus dark socks for Dambulla's temple terrace.",
    "hotelExamples": "Day Excursion · No Overnight Stay (early morning pickup and evening return to your Colombo or Negombo hotel)"
  },
  {
    "slug": "colombo-to-galle-day-tour",
    "title": "Colombo to Galle Day Tour",
    "category": "colombo-day",
    "categoryLabel": "Colombo Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (10–12 hrs)",
    "badge": "BESTSELLER",
    "bestseller": true,
    "tagline": "Glide south along mangrove lagoons and golden beaches to wander the 17th-century coral-stone ramparts, quiet courtyard cafés, and lighthouse bastions of UNESCO Galle Fort.",
    "startEnd": "Colombo or Negombo Hotel Pickup & Return",
    "bestSeason": "November – April (Peak Sunshine) · Year-Round Cultural Walk",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Relaxed Coastal Day · ~2 hrs southbound / ~1.75 hrs expressway return",
    "idealFor": "Couples, families, photography & heritage lovers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 95,
      "suv-van": 70,
      "mini-coach": 55
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
    "gallery": [
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      },
      {
        "src": "assets/images/sltda/galle.webp",
        "alt": "Cobbled heritage lanes and coastal bastions of UNESCO Galle Fort"
      },
      {
        "src": "assets/images/sltda/colombo.webp",
        "alt": "Colombo coastal skyline and heritage architecture at dusk"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (10–12 hrs)",
      "startEnd": "Colombo or Negombo Hotel Pickup & Return",
      "pace": "Relaxed Coastal Day · ~2 hrs southbound / ~1.75 hrs expressway return",
      "bestSeason": "November – April (Peak Sunshine) · Year-Round Cultural Walk",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "Few day journeys in Asia feel as effortless as heading south from Colombo to Galle. Within ninety minutes you leave city streets behind for the tranquil mangrove channels of the Bentota and Madu rivers, watching kingfishers dart between cinnamon islets and coastal fishermen cast their nets along calm estuaries.\n\nBy midday you step inside Galle Dutch Fort — a living UNESCO-listed walled town of Dutch colonial gables, quiet verandas, independent boutiques, and sweeping Indian Ocean battlements. Walk the sea-wall from the white lighthouse to Flag Rock as afternoon light warms the coral stone, then cruise directly back up the Southern Expressway in under two hours.",
    "storyParagraphs": [
      "Few day journeys in Asia feel as effortless as heading south from Colombo to Galle. Within ninety minutes you leave city streets behind for the tranquil mangrove channels of the Bentota and Madu rivers, watching kingfishers dart between cinnamon islets and coastal fishermen cast their nets along calm estuaries.",
      "By midday you step inside Galle Dutch Fort — a living UNESCO-listed walled town of Dutch colonial gables, quiet verandas, independent boutiques, and sweeping Indian Ocean battlements. Walk the sea-wall from the white lighthouse to Flag Rock as afternoon light warms the coral stone, then cruise directly back up the Southern Expressway in under two hours."
    ],
    "highlights": [
      "Glide through tranquil mangrove tunnels on a private boat safari along the Bentota or Madu River estuary.",
      "Visit an ethical coastal sea-turtle conservation hatchery near Kosgoda to learn about nesting protection.",
      "Explore the cobbled lanes, Dutch Reformed Church, Maritime Museum, and whitewashed Lighthouse of UNESCO Galle Fort.",
      "Enjoy a slow seaside lunch at a restored heritage courtyard café inside the fort walls.",
      "Return smoothly via the Southern Expressway without battling coastal evening traffic."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "08:00 – 11:30",
        "title": "Southward Coastal Drive & Bentota Mangrove River Safari",
        "drive": "~1.5 hrs · ~75 km to Bentota / Balapitiya",
        "stops": [
          "Colombo Hotel Pickup",
          "Bentota / Madu River Private Boat Safari",
          "Kosgoda Turtle Conservation Visit"
        ],
        "meals": "Fresh king coconut stop along the coast (own account)",
        "overnight": null,
        "dropOff": "Continuing south to Galle",
        "optionalUpgrade": null,
        "desc": "Depart Colombo after breakfast and take the coastal road into Bentota's palm-lined shores. Board a private riverboat to drift silently beneath arched mangrove canopies, spotting water monitors, white-bellied sea eagles, and small cinnamon-peeling islets. Pause briefly at a reputable Kosgoda hatchery focused on rescuing coastal eggs."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "11:30 – 14:30",
        "title": "Arrival at UNESCO Galle Fort & Courtyard Lunch",
        "drive": "~1 hr · ~55 km coastal drive",
        "stops": [
          "Galle Dutch Fort (UNESCO)",
          "Pedlar Street",
          "Restored Heritage Café Lunch"
        ],
        "meals": "Curated lunch inside Galle Fort (own account)",
        "overnight": null,
        "dropOff": "Continuing inside Galle Fort",
        "optionalUpgrade": null,
        "desc": "Enter through the massive stone archways of Galle Fort as ocean air cools the cobbled streets. Wander Pedlar Street and Church Street at leisure, then settle into a shady colonial veranda for fresh southern seafood, aromatic Jaffna crab curry, or artisanal gelato."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "14:30 – 17:15",
        "title": "Rampart Walk, Lighthouse & Optional Moonstone / Tea Stop",
        "drive": "Walking exploration inside Galle Fort",
        "stops": [
          "Galle Lighthouse",
          "Dutch Reformed Church",
          "Flag Rock Bastion",
          "Maritime Museum"
        ],
        "meals": "Afternoon iced Ceylon tea overlooking the sea (own account)",
        "overnight": null,
        "dropOff": "Departing Galle via Southern Expressway",
        "optionalUpgrade": "Ask your host to pause briefly at Unawatuna or Jungle Beach for a coastal viewpoint, or arrange a private 90-minute historian-led architectural walk inside the fort.",
        "desc": "Follow the sweeping grass-topped ramparts from Utrecht Bastion and the iconic white Galle Lighthouse around to Flag Rock, where cliff divers and local families gather as the late-afternoon light turns gold. Browse independent bookshops, antique prints, or handwoven textiles without any sales pressure."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "17:15 – 19:30",
        "title": "Express Return to Colombo",
        "drive": "~1.75–2 hrs · ~125 km via Southern Expressway",
        "stops": [
          "Direct Expressway Transfer",
          "Colombo Hotel Drop-Off"
        ],
        "meals": "At leisure in Colombo",
        "overnight": null,
        "dropOff": "Colombo Hotel",
        "optionalUpgrade": null,
        "desc": "Join the Southern Expressway just outside Galle for a smooth, direct twilight drive back to your Colombo hotel, arriving comfortably in time for evening plans."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.",
      "All fuel, parking charges, and Southern Expressway tolls.",
      "Coordinated stop sequencing along Bentota, Kosgoda, and Galle Fort.",
      "Chilled bottled water throughout the day.",
      "Zero forced gem-showroom or tourist-buffet detours."
    ],
    "notIncluded": [
      "Private Bentota/Madu riverboat charter fee and turtle hatchery donation (itemized transparently or pre-bundled on request).",
      "Optional museum entry tickets inside Galle Fort.",
      "Lunch, refreshments, and personal shopping.",
      "Voluntary gratuities and travel insurance."
    ],
    "faqs": [
      {
        "q": "Are we forced to stop at mask factories, gem mines, or spice gardens on the way to Galle?",
        "a": "Never. The coastal corridor is notorious for unrequested commission stops, which is why Ceylon Voyage guarantees zero forced detours. Every stop — whether a mangrove boat ride or a cinnamon estate — happens only if you ask for it."
      },
      {
        "q": "Can we stay in Galle until sunset and still return comfortably to Colombo?",
        "a": "Yes. Because the Southern Expressway entrance sits just 15 minutes from Galle Fort, watching sunset at Flag Rock (~18:00) still brings you comfortably back to your Colombo hotel by ~20:15."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Easy Coastal Strolling & Boat Ride",
    "approxDistanceKm": "~260 km round-trip",
    "avgDailyDrive": "2 hrs southbound coastal / 1.75–2 hrs expressway return",
    "suitability": [
      "Couples",
      "Families (All Ages)",
      "Seniors",
      "Heritage & Photography Lovers"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Galle Fort Courtyard Lunch Flexible (Own Account)",
    "dietaryNote": "Galle Fort boasts boutique cafés serving freshly caught seafood alongside excellent vegetarian, vegan, halal, and gluten-free Mediterranean and Sri Lankan dishes.",
    "ticketGuidance": "Southern Expressway return tolls are included. Galle Fort ramparts and lanes are free to walk; optional stops paid at cost: Madu/Bentota private mangrove boat (~USD 25–35 per boat), Kosgoda turtle hatchery (~USD 5–8 pp), and Galle Maritime Museum (~USD 3–5 pp).",
    "packingNote": "Sunny, breezy tropical coast (29–32 C). Pack sunhat, sunglasses, reef-safe sunscreen, light linen or cotton attire, and comfortable flat sandals for Galle Fort's cobbled streets and coral ramparts.",
    "hotelExamples": "Day Excursion · No Overnight Stay (door-to-door pickup and return to your Colombo or Negombo hotel)"
  },
  {
    "slug": "kandy-city-tour",
    "title": "Kandy City Tour",
    "category": "kandy-day",
    "categoryLabel": "Kandy Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (7–9 hrs)",
    "badge": "PRIVATE DAY TOUR",
    "bestseller": false,
    "tagline": "Step gently into Sri Lanka's last royal hill kingdom — sacred temple rituals, soaring royal palms at Peradeniya Gardens, misty lake strolls, and hilltop sunset panoramas.",
    "startEnd": "Kandy Hotel Pickup & Return",
    "bestSeason": "Year-Round (Driest Dec – Apr & Jul – Aug Esala Perahera)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Easy · Short Hill-Town Transfers (15–25 min hops)",
    "idealFor": "Heritage lovers, families, first-time visitors based in Kandy",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 75,
      "suv-van": 55,
      "mini-coach": 42
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/tours/kandy-temple-of-tooth.webp",
    "gallery": [
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/sltda/kandy.webp",
        "alt": "Royal hill capital of Kandy surrounded by misty central highlands"
      },
      {
        "src": "assets/images/what-to-do/heritage-sri-lanka.webp",
        "alt": "Monumental ancient Sri Lankan Buddhist stupas and royal ruins"
      },
      {
        "src": "assets/images/what-to-do/spice-gardens.webp",
        "alt": "Lush tropical spice foliage and Ceylon botanical heritage"
      }
    ],
    "routeStops": [
      {
        "name": "Kandy",
        "destId": "kandy"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (7–9 hrs)",
      "startEnd": "Kandy Hotel Pickup & Return",
      "pace": "Easy · Short Hill-Town Transfers (15–25 min hops)",
      "bestSeason": "Year-Round (Driest Dec – Apr & Jul – Aug Esala Perahera)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "Cradled in a cool emerald bowl of hills, Kandy holds onto the dignity of Sri Lanka's final independent monarchy. Around the calm mirror of Kandy Lake, temple bells, frangipani offerings, and colonial-era verandas create a rhythm distinctly calmer than the coast. Exploring the city with a local host turns a checklist of sights into a living story of Kandyan kings, sacred relics, and botanical heritage.\n\nSpend your morning wandering the vast avenues of Peradeniya Royal Botanical Gardens before the afternoon warmth builds, pause at quiet hillside viewpoints overlooking the valley, and return to the Temple of the Sacred Tooth Relic as evening drums echo across the moat. Every stop is timed around real temple rituals, with zero rushed detours.",
    "storyParagraphs": [
      "Cradled in a cool emerald bowl of hills, Kandy holds onto the dignity of Sri Lanka's final independent monarchy. Around the calm mirror of Kandy Lake, temple bells, frangipani offerings, and colonial-era verandas create a rhythm distinctly calmer than the coast. Exploring the city with a local host turns a checklist of sights into a living story of Kandyan kings, sacred relics, and botanical heritage.",
      "Spend your morning wandering the vast avenues of Peradeniya Royal Botanical Gardens before the afternoon warmth builds, pause at quiet hillside viewpoints overlooking the valley, and return to the Temple of the Sacred Tooth Relic as evening drums echo across the moat. Every stop is timed around real temple rituals, with zero rushed detours."
    ],
    "highlights": [
      "Walk through the ancient orchid houses, giant Javan fig trees, and royal palm avenues of Peradeniya Botanical Gardens.",
      "Experience the sacred precincts and gilded shrine rooms of UNESCO-listed Sri Dalada Maligawa (Temple of the Tooth Relic).",
      "Take in panoramic views over Kandy Lake and the Knuckles foothills from Arthur's Seat and Bahirawakanda.",
      "Explore Kandy's vibrant municipal produce market or the serene colonial British Garrison Cemetery.",
      "Witness an evening Kandyan traditional drumming and dance recital followed by the ceremonial Thevava temple offering."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "08:30 – 11:30",
        "title": "Peradeniya Royal Botanical Gardens",
        "drive": "~20 mins · 6 km from Kandy center",
        "stops": [
          "Royal Botanical Gardens, Peradeniya"
        ],
        "meals": "Morning tea or fresh king coconut stop (own account)",
        "overnight": null,
        "dropOff": "Continuing in Kandy",
        "optionalUpgrade": null,
        "desc": "Start in the crisp morning air inside a sweeping bend of the Mahaweli River. Wander 147 acres of historic spice groves, giant Burmese bamboo clusters, suspension footbridges, and Sri Lanka's premier orchid house while songbirds fill the canopy."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "11:30 – 14:30",
        "title": "Hilltop Views, Kandy Market & Curated Local Lunch",
        "drive": "~20 mins city loop",
        "stops": [
          "Bahirawakanda Vihara Viewpoint",
          "Kandy Central Market",
          "Hilltop Lunch"
        ],
        "meals": "Curated Kandyan lunch overlooking the hills (own account)",
        "overnight": null,
        "dropOff": "Continuing in Kandy",
        "optionalUpgrade": null,
        "desc": "Ascend to the serene white seated Buddha statue at Bahirawakanda for sweeping views over Kandy's red-tiled roofs, then stroll briefly through the lively Central Market's spice and fruit arcades. Pause for an unhurried lunch at a breezy hillside café or historic Queen's Hotel veranda."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "14:30 – 17:00",
        "title": "Kandy Lake, Udawattakele Edge & Garrison Cemetery",
        "drive": "~15 mins local transfer",
        "stops": [
          "Kandy Lake Walk",
          "Arthur's Seat Viewpoint",
          "British Garrison Cemetery or Ceylon Tea Museum (optional)"
        ],
        "meals": "Optional afternoon tea tasting at Hanthana Tea Museum (own account)",
        "overnight": null,
        "dropOff": "Continuing to Temple Precinct",
        "optionalUpgrade": "Ask your host to include a 90-minute guided forest birdwalk inside Udawattakele Royal Forest Reserve.",
        "desc": "Enjoy a gentle walk along the shaded stone wall of Kandy Lake or climb to Hanthana's restored 1925 tea factory museum to trace the story of Ceylon's highland planters. Those interested in quiet colonial history can step into the moss-lined British Garrison Cemetery tucked beneath Udawattakele sanctuary."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "17:00 – 20:00",
        "title": "Kandyan Cultural Show & Evening Temple Pooja",
        "drive": "~15 mins return to hotel",
        "stops": [
          "Kandyan Cultural Dance Performance",
          "Temple of the Sacred Tooth Relic (Evening Thevava)"
        ],
        "meals": "At leisure in Kandy",
        "overnight": null,
        "dropOff": "Kandy Hotel",
        "optionalUpgrade": null,
        "desc": "Watch traditional Kandyan dancers and rhythmic Geta Bera drummers perform regional folk traditions before stepping barefoot into the candlelit Temple of the Sacred Tooth Relic for the evocative 18:30 evening ceremony, as incense and lotus offerings fill the inner courtyard. Return smoothly to your Kandy hotel."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.",
      "Door-to-door Kandy hotel pickup and drop-off (fuel & city parking included).",
      "Timed routing aligned with Peradeniya morning cool and Temple evening ceremony.",
      "Chilled bottled water throughout the day.",
      "Zero forced gem-museum, batik-factory, or woodcarving detours."
    ],
    "notIncluded": [
      "Entrance tickets for Peradeniya Botanical Gardens, Temple of the Tooth Relic, and Kandyan Cultural Performance.",
      "Lunch, tea museum tastings, and personal refreshments.",
      "Voluntary gratuities and personal travel insurance."
    ],
    "faqs": [
      {
        "q": "Is the Temple of the Sacred Tooth Relic best visited in the morning or evening?",
        "a": "Both the 09:30 AM and 18:30 PM ceremonial Thevava offerings are deeply atmospheric, though the evening session adds soft candlelight, resonant drumming, and cooler air along Kandy Lake. We can easily flip the schedule to a morning temple visit if you prefer an earlier finish."
      },
      {
        "q": "Will we be taken to Kandy gem shops or batik factories?",
        "a": "Only if you explicitly ask. Otherwise we keep your day completely free of commercial showrooms so you enjoy Kandy's real gardens, viewpoints, and heritage."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Light Walking & Gentle Hill Steps",
    "approxDistanceKm": "~30 km hill-town loop",
    "avgDailyDrive": "15–25 min local hops (~1.5 hrs total driving)",
    "suitability": [
      "First-Time Visitors",
      "Families (All Ages)",
      "Seniors",
      "Heritage & Botanical Lovers"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Lakeside Kandy Lunch Flexible (Own Account)",
    "dietaryNote": "Kandy offers abundant Sri Lankan rice-and-curry, pure vegetarian South Indian dining, halal options, and Western-style hillside cafés.",
    "ticketGuidance": "Entrance tickets are paid directly at cost or pre-bundled on request: Temple of the Sacred Tooth Relic (~USD 10 foreign adult / ~USD 8 SAARC), Peradeniya Royal Botanical Gardens (~USD 12 adult / ~USD 6 child), and evening Kandyan dance recital (~USD 8–10 pp).",
    "packingNote": "Pleasant hill climate (22–28 C) with occasional afternoon showers. Dress modestly with shoulders and knees covered for the Temple of the Tooth, bring slip-on shoes plus socks, comfortable walking shoes for Peradeniya Gardens, and a compact umbrella.",
    "hotelExamples": "Day Excursion · No Overnight Stay (door-to-door pickup and drop-off at your Kandy hotel)"
  },
  {
    "slug": "kandy-to-nuwara-eliya",
    "title": "Kandy to Nuwara Eliya",
    "category": "kandy-day",
    "categoryLabel": "Kandy Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (10–12 hrs)",
    "badge": "TEA COUNTRY",
    "bestseller": false,
    "tagline": "Ascend winding highland roads past thundering Ramboda waterfalls to walk manicured emerald tea slopes, tour a working Ceylon tea factory, and breathe cool Nuwara Eliya mist.",
    "startEnd": "Kandy Hotel Pickup & Return",
    "bestSeason": "Year-Round (Crispest Skies Jan – Apr & Jul – Aug)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Scenic Highland Drive · ~2.5–3 hrs each way (~78 km mountain road)",
    "idealFor": "Tea lovers, landscape photographers, couples & families",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 95,
      "suv-van": 72,
      "mini-coach": 55
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/tours/nuwara-eliya-tea-estates.webp",
    "gallery": [
      {
        "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
        "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/hill-country-scenic-train.webp",
        "alt": "Iconic blue Sri Lanka Railways train gliding across a highland forest bridge"
      },
      {
        "src": "assets/images/sltda/horton-plains.webp",
        "alt": "Misty cloud-forest plateau and World's End escarpment at Horton Plains"
      }
    ],
    "routeStops": [
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (10–12 hrs)",
      "startEnd": "Kandy Hotel Pickup & Return",
      "pace": "Scenic Highland Drive · ~2.5–3 hrs each way (~78 km mountain road)",
      "bestSeason": "Year-Round (Crispest Skies Jan – Apr & Jul – Aug)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "Leaving Kandy's warm valleys behind, the mountain highway climbs steadily through terraced spice hills into Sri Lanka's celebrated high-grown tea country. Around every bend, mist drifts across velvety green plantations and cascading streams tumble down dark granite cliffs — a dramatic shift in climate and light within just two hours.\n\nYour private chauffeur-guide pauses at Ramboda Falls and an authentic working estate factory where you witness hand-plucked tea leaves wither, roll, and brew into fragrant golden liquor. In Nuwara Eliya — long nicknamed Little England for its red-brick post office, cypress hedges, and cool lakefront — linger over a proper high tea before descending back to Kandy by dusk.",
    "storyParagraphs": [
      "Leaving Kandy's warm valleys behind, the mountain highway climbs steadily through terraced spice hills into Sri Lanka's celebrated high-grown tea country. Around every bend, mist drifts across velvety green plantations and cascading streams tumble down dark granite cliffs — a dramatic shift in climate and light within just two hours.",
      "Your private chauffeur-guide pauses at Ramboda Falls and an authentic working estate factory where you witness hand-plucked tea leaves wither, roll, and brew into fragrant golden liquor. In Nuwara Eliya — long nicknamed Little England for its red-brick post office, cypress hedges, and cool lakefront — linger over a proper high tea before descending back to Kandy by dusk."
    ],
    "highlights": [
      "Pause beside the twin-tiered cascade of Ramboda Falls framed by emerald mountain ridges.",
      "Tour a working high-elevation Ceylon tea factory and sample single-origin Silver Tips, OP, and BOPF teas.",
      "Stroll past Nuwara Eliya's heritage Tudor Post Office, Victoria Park, and misty Gregory Lake promenade.",
      "Enjoy a refined colonial-veranda lunch or traditional afternoon high tea in the cool highland air.",
      "Flexible option to include the revered Ramboda Sri Bhakta Hanuman Temple or Hakgala Botanical Gardens."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "07:30 – 11:00",
        "title": "Highland Ascent, Ramboda Falls & Working Tea Estate",
        "drive": "~2.5 hrs · ~78 km scenic mountain climb",
        "stops": [
          "Kandy Pickup",
          "Ramboda Falls Viewpoint",
          "Working Ceylon Tea Factory & Tasting"
        ],
        "meals": "Freshly brewed single-origin Ceylon tea tasting",
        "overnight": null,
        "dropOff": "Continuing into Nuwara Eliya",
        "optionalUpgrade": null,
        "desc": "Climb out of Kandy as morning mist lifts off the Kotmale Valley. Stop at the dramatic overlook of 109-meter Ramboda Falls before stepping inside a working heritage tea factory to trace the journey from two leaves and a bud to your porcelain teacup."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "11:00 – 14:00",
        "title": "Colonial Nuwara Eliya & Grand Veranda Lunch",
        "drive": "~25 mins local town transfers",
        "stops": [
          "Nuwara Eliya Post Office",
          "Victoria Park",
          "Heritage Hotel Lunch or High Tea"
        ],
        "meals": "Curated highland lunch or colonial afternoon tea (own account)",
        "overnight": null,
        "dropOff": "Continuing in Nuwara Eliya",
        "optionalUpgrade": null,
        "desc": "Arrive in crisp 16–20°C mountain air at 1,868 meters above sea level. Admire the 1894 red-brick Tudor Post Office, stroll the flowerbeds of Victoria Park (a favorite for endemic highland birds), and linger over lunch or warm scones at a colonial heritage lounge."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "14:00 – 16:00",
        "title": "Gregory Lake & Seetha Eliya / Hakgala Option",
        "drive": "~20 mins local loop",
        "stops": [
          "Gregory Lake Promenade",
          "Seetha Amman Temple or Hakgala Gardens (optional)"
        ],
        "meals": "Optional warm strawberry & cream pause at a local highland farm",
        "overnight": null,
        "dropOff": "Departing for Kandy",
        "optionalUpgrade": "Ask your host to arrange a short scenic railway leg from Peradeniya to Nanu Oya on the outbound journey, with your private car waiting at the station.",
        "desc": "Walk the peaceful lakeside path at Gregory Lake or venture ten minutes further to the cedar-framed Hakgala Botanical Gardens and nearby Seetha Amman shrine. Pause at a family-run strawberry stand before beginning your scenic descent."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "16:00 – 18:45",
        "title": "Mist-Swept Descent Back to Kandy",
        "drive": "~2.5–3 hrs mountain descent",
        "stops": [
          "Tea-Valley Photo Pause",
          "Kandy Hotel Drop-Off"
        ],
        "meals": "At leisure in Kandy",
        "overnight": null,
        "dropOff": "Kandy Hotel",
        "optionalUpgrade": null,
        "desc": "Wind back down through golden late-afternoon light across terraced plantations and hillside villages, arriving smoothly at your Kandy hotel in time for dinner."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide experienced on highland roads.",
      "Door-to-door Kandy hotel pickup and return (fuel & parking included).",
      "Working tea estate and factory visit coordination.",
      "Chilled bottled water throughout the journey.",
      "Zero forced commercial detours."
    ],
    "notIncluded": [
      "Optional entrance tickets (Victoria Park, Hakgala Botanical Gardens, or Gregory Lake boat rides).",
      "Lunch, high tea, and optional tea purchases.",
      "Voluntary gratuities and personal travel insurance."
    ],
    "faqs": [
      {
        "q": "How cool does Nuwara Eliya get during the day?",
        "a": "At nearly 1,900 meters elevation, daytime temperatures sit comfortably around 16–21°C and mist or brief mountain drizzle can roll in quickly. Bring a light sweater or rain shell even if Kandy feels warm at departure."
      },
      {
        "q": "Can we ride the scenic highland train for one leg of this day tour?",
        "a": "Yes — subject to Sri Lanka Railways seat availability, we can drop you at Peradeniya or Kandy station for the morning train to Nanu Oya (~3.5 hrs) while your chauffeur meets you at Nanu Oya with the car for afternoon sightseeing and the drive back."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Easy Scenic Highland Drive",
    "approxDistanceKm": "~165 km round-trip",
    "avgDailyDrive": "2.5–3 hrs each way on winding mountain roads",
    "suitability": [
      "Couples",
      "Families (All Ages)",
      "Seniors",
      "Tea & Landscape Photographers"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Colonial Veranda Lunch or Highland Afternoon Tea Flexible (Own Account)",
    "dietaryNote": "Hill-country colonial hotels and tea lounges easily accommodate vegetarian, vegan, pure-veg Indian, and gluten-free lunch or high-tea requests.",
    "ticketGuidance": "Working tea factory tours and tastings are typically complimentary or nominal (~USD 2–5 pp); optional entries paid at cost: Victoria Park (~USD 2–3), Hakgala Botanical Gardens (~USD 12 foreign adult), and Gregory Lake promenade (~USD 2). Ramboda Falls viewpoint and Hanuman Temple are free.",
    "packingNote": "Noticeably crisp mountain air at 1,868 m elevation (12–20 C, cooler in mist). Pack a light fleece or cardigan, rain jacket or compact umbrella, comfortable walking shoes, and motion-sickness remedy if sensitive to hairpin bends.",
    "hotelExamples": "Day Excursion · No Overnight Stay (door-to-door pickup and evening return to your Kandy hotel)"
  },
  {
    "slug": "kandy-to-pinnawala",
    "title": "Kandy to Pinnawala",
    "category": "kandy-day",
    "categoryLabel": "Kandy Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (7–8 hrs)",
    "badge": "ETHICAL COUNTRYSIDE",
    "bestseller": false,
    "tagline": "A gentle countryside excursion through Kegalle's lush foothills to watch Sri Lankan elephants bathe along the broad Maha Oya river from respectful viewing banks, paired with rural heritage stops.",
    "startEnd": "Kandy Hotel Pickup & Return",
    "bestSeason": "Year-Round",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Easy · ~1.25 hrs each way (~42 km)",
    "idealFor": "Families with children, unhurried travelers, ethical wildlife observers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 80,
      "suv-van": 60,
      "mini-coach": 46
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/tours/pinnawala-elephants-river.webp",
    "gallery": [
      {
        "src": "assets/images/tours/pinnawala-elephants-river.webp",
        "alt": "Herd of Sri Lankan elephants bathing along the rocky Ma Oya riverbanks at Pinnawala"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/what-to-do/spice-gardens.webp",
        "alt": "Lush tropical spice foliage and Ceylon botanical heritage"
      },
      {
        "src": "assets/images/sltda/kandy.webp",
        "alt": "Royal hill capital of Kandy surrounded by misty central highlands"
      }
    ],
    "routeStops": [
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Pinnawala",
        "destId": "pinnawala"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (7–8 hrs)",
      "startEnd": "Kandy Hotel Pickup & Return",
      "pace": "Easy · ~1.25 hrs each way (~42 km)",
      "bestSeason": "Year-Round",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "Just over an hour west of Kandy, the winding Kadugannawa Pass opens onto terraced coconut groves, pepper vines, and the wide rocky channel of the Maha Oya river. This relaxed private day tour focuses on calm, respectful observation — watching elephants wade, splash, and cool down in the river during their morning bathing session from shaded riverside terraces, with zero riding or invasive interaction.\n\nBecause Ceylon Voyage operates strictly without forced tourist-shop detours, the rest of your day belongs genuinely to the countryside. Pair your riverfront morning with a handcrafted elephant-dung paper workshop, a quiet stroll through Ambekke Devalaya's intricate 14th-century wooden pillars, or a lakeside tea pause on your unhurried return to Kandy.",
    "storyParagraphs": [
      "Just over an hour west of Kandy, the winding Kadugannawa Pass opens onto terraced coconut groves, pepper vines, and the wide rocky channel of the Maha Oya river. This relaxed private day tour focuses on calm, respectful observation — watching elephants wade, splash, and cool down in the river during their morning bathing session from shaded riverside terraces, with zero riding or invasive interaction.",
      "Because Ceylon Voyage operates strictly without forced tourist-shop detours, the rest of your day belongs genuinely to the countryside. Pair your riverfront morning with a handcrafted elephant-dung paper workshop, a quiet stroll through Ambekke Devalaya's intricate 14th-century wooden pillars, or a lakeside tea pause on your unhurried return to Kandy."
    ],
    "highlights": [
      "Watch elephant herds bathe and socialize along the scenic Maha Oya riverbed from respectful riverside viewpoints.",
      "Travel down the dramatic Kadugannawa mountain pass past historic colonial railway ledges and misty valleys.",
      "Visit an eco-friendly handmade paper workshop crafting sustainable stationery from recycled elephant fiber.",
      "Discover the extraordinary 14th-century woodcarvings of Ambekke Devalaya and Lankatilaka Temple on the return loop.",
      "Zero forced spice-garden or commission-shop detours — optional stops happen strictly if you invite them."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "08:00 – 11:30",
        "title": "Kadugannawa Pass & Maha Oya Riverbank Observation",
        "drive": "~1.25 hrs · ~42 km",
        "stops": [
          "Kandy Pickup",
          "Kadugannawa Viewpoint",
          "Pinnawala Riverbank Observation"
        ],
        "meals": "Morning fresh king coconut stop (own account)",
        "overnight": null,
        "dropOff": "Continuing in Pinnawala",
        "optionalUpgrade": "Travelers seeking strictly wild, completely free-roaming elephant sightings can ask us to substitute this excursion with a full-day wild safari to Minneriya or Kaudulla National Park.",
        "desc": "Descend the lush Kadugannawa Pass in cool morning light to arrive at Pinnawala right before the 10:00 AM river-bathing session. Observe elephants splashing across the broad rocky shallows of the Maha Oya from tranquil riverside viewing decks — appreciating these gentle giants respectfully without riding or intrusive contact."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "11:30 – 14:00",
        "title": "Riverfront Lunch & Eco-Paper Workshop",
        "drive": "~10 mins local transfer",
        "stops": [
          "Riverfront Terrace Lunch",
          "Eco-Handmade Paper Cooperative"
        ],
        "meals": "Curated riverside Sri Lankan buffet or à la carte lunch (own account)",
        "overnight": null,
        "dropOff": "Continuing toward Kandy foothills",
        "optionalUpgrade": null,
        "desc": "Linger over a shaded riverfront lunch with views down the Maha Oya valley. Afterward, step into a small local conservation workshop to see how natural fiber is washed, boiled, and pressed into artisanal notebooks supporting local village employment."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "14:00 – 16:00",
        "title": "Ancient Three-Temple Loop — Ambekke & Lankatilaka",
        "drive": "~45 mins scenic rural backroad",
        "stops": [
          "Ambekke Devalaya (14th-century carved timber hall)",
          "Lankatilaka Vihara"
        ],
        "meals": "Optional roadside Ceylon tea pause (own account)",
        "overnight": null,
        "dropOff": "Returning to Kandy",
        "optionalUpgrade": null,
        "desc": "Instead of returning straight along the busy highway, wind along peaceful village lanes to Ambekke Devalaya, celebrated across South Asia for its exquisitely carved ironwood pillars depicting lotus petals, wrestlers, and mythical birds, followed by hilltop Lankatilaka Temple rising above emerald paddy fields."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "16:00 – 16:45",
        "title": "Unhurried Return to Kandy",
        "drive": "~35 mins · ~16 km",
        "stops": [
          "Kandy Hotel Drop-Off"
        ],
        "meals": "At leisure in Kandy",
        "overnight": null,
        "dropOff": "Kandy Hotel",
        "optionalUpgrade": null,
        "desc": "Return comfortably to your Kandy hotel in the late afternoon, leaving plenty of time to rest or enjoy a quiet sunset stroll beside Kandy Lake."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.",
      "Kandy hotel pickup and drop-off (fuel & parking included).",
      "Respectful riverbank viewing timing and scenic three-temple heritage return routing.",
      "Chilled bottled drinking water in the vehicle.",
      "Strict Zero Forced Tourist-Shop Detours Guarantee (no unrequested spice gardens or riding parks)."
    ],
    "notIncluded": [
      "Official Pinnawala facility entry ticket (if entering the grounds rather than viewing solely from the riverbank).",
      "Optional small heritage donations at Ambekke Devalaya and Lankatilaka Temple.",
      "Lunch, refreshments, and personal shopping.",
      "Voluntary gratuities and personal travel insurance."
    ],
    "faqs": [
      {
        "q": "Does Ceylon Voyage include elephant riding on this tour?",
        "a": "No. We strictly do not arrange or endorse elephant riding anywhere in Sri Lanka. This tour focuses purely on calm, respectful riverbank observation alongside local rural crafts and 14th-century Kandyan temple heritage."
      },
      {
        "q": "If we prefer seeing elephants completely wild in a national park, what do you recommend from Kandy?",
        "a": "Choose our Kandy to Minneriya Tour (kandy-to-minneriya-tour), where you explore open reservoir grasslands by private 4×4 jeep to watch free-roaming wild elephant herds."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Easy & Family-Friendly",
    "approxDistanceKm": "~105 km round-trip",
    "avgDailyDrive": "1–1.25 hrs each way via Kadugannawa Pass",
    "suitability": [
      "Families with Young Children",
      "Seniors",
      "Slow-Paced Travelers",
      "Craft & Temple Enthusiasts"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Riverside Lunch Flexible (Own Account)",
    "dietaryNote": "Riverside restaurants overlooking Maha Oya serve family-friendly Sri Lankan and Western dishes with straightforward vegetarian, mild-spice kids' meals, and halal options.",
    "ticketGuidance": "Pinnawala Elephant Orphanage official ticket is ~USD 18 foreign adult (~USD 9 child 3–12; ~USD 12 SAARC adult) paid at the gate or bundled on request; guests preferring free riverside viewing from cafés can skip interior entry. Optional Ambekke Devalaya & Lankatilaka Temple nominal fees (~USD 2–4 each).",
    "packingNote": "Warm, humid foothill climate (27–32 C). Wear light cottons, sunhat, sunglasses, comfortable sandals, and carry a light wrap for shoulders/knees if visiting Ambekke and Lankatilaka temples.",
    "hotelExamples": "Day Excursion · No Overnight Stay (door-to-door pickup and afternoon return to your Kandy hotel)"
  },
  {
    "slug": "kandy-to-sigiriya-day-tour",
    "title": "Kandy to Sigiriya Day Tour",
    "category": "kandy-day",
    "categoryLabel": "Kandy Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (10–12 hrs)",
    "badge": "UNESCO ICON",
    "bestseller": false,
    "tagline": "Journey north from Kandy into the Cultural Triangle to climb fifth-century Sigiriya Lion Rock Fortress and explore Dambulla's gilded cave temples in one seamlessly paced day.",
    "startEnd": "Kandy Hotel Pickup & Return",
    "bestSeason": "Year-Round (Driest Jan – Sep)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Balanced UNESCO Day · ~2.5 hrs each way (~90 km)",
    "idealFor": "History lovers, photographers, couples & active families",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 115,
      "suv-van": 85,
      "mini-coach": 65
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/sltda/dambulla.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/dambulla.webp",
        "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/what-to-do/spice-gardens.webp",
        "alt": "Lush tropical spice foliage and Ceylon botanical heritage"
      }
    ],
    "routeStops": [
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (10–12 hrs)",
      "startEnd": "Kandy Hotel Pickup & Return",
      "pace": "Balanced UNESCO Day · ~2.5 hrs each way (~90 km)",
      "bestSeason": "Year-Round (Driest Jan – Sep)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "The scenic Matale corridor links Kandy's royal hills directly to the dry-zone plains of Sri Lanka's ancient kingdoms — making Sigiriya and Dambulla an effortless, deeply rewarding private day excursion from Kandy. Leaving early allows you to reach the monumental monolith of Sigiriya while the morning air is still forgiving and mist clings to the surrounding forest canopy.\n\nAfter descending King Kashyapa's sky palace and enjoying a freshly cooked village lunch overlooking the dry-zone lakes, trace the road south to Dambulla's five serene cave temples, adorned with centuries-old murals and gilded statues. Your private chauffeur handles every mile smoothly, bypassing the pushy roadside spice traps the Matale highway is known for.",
    "storyParagraphs": [
      "The scenic Matale corridor links Kandy's royal hills directly to the dry-zone plains of Sri Lanka's ancient kingdoms — making Sigiriya and Dambulla an effortless, deeply rewarding private day excursion from Kandy. Leaving early allows you to reach the monumental monolith of Sigiriya while the morning air is still forgiving and mist clings to the surrounding forest canopy.",
      "After descending King Kashyapa's sky palace and enjoying a freshly cooked village lunch overlooking the dry-zone lakes, trace the road south to Dambulla's five serene cave temples, adorned with centuries-old murals and gilded statues. Your private chauffeur handles every mile smoothly, bypassing the pushy roadside spice traps the Matale highway is known for."
    ],
    "highlights": [
      "Beat the midday heat with an early morning ascent of UNESCO-listed Sigiriya Lion Rock Fortress.",
      "Admire the classical celestial frescoes, polished Mirror Wall, Lion's Paw staircase, and summit palace pools.",
      "Savor an authentic Cultural Triangle rice-and-curry lunch overlooking lotus fields near Sigiriya.",
      "Explore the five rock-cut Buddhist sanctuaries of UNESCO Dambulla Royal Cave Temple.",
      "Optional brief stop at Matale's colorful Sri Muthumariamman Hindu Temple on the scenic return to Kandy."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "06:30 – 11:30",
        "title": "Early Matale Highway Drive & Sigiriya Lion Rock Climb",
        "drive": "~2.5 hrs · ~90 km",
        "stops": [
          "Kandy Pickup",
          "Sigiriya Lion Rock Fortress (UNESCO)"
        ],
        "meals": "Packed breakfast or morning Ceylon tea pause en route",
        "overnight": null,
        "dropOff": "Continuing in Sigiriya",
        "optionalUpgrade": "Ask your host to include neighboring Pidurangala Rock (famous for its reclining brick Buddha and direct framed view of Sigiriya) or a licensed local archaeologist guide at Sigiriya's entrance.",
        "desc": "Depart Kandy early as the hill valleys open into the dry-zone plains. Arrive at Sigiriya in crisp morning light to stroll the fifth-century symmetrical water gardens, ascend past the rock-wall frescoes and Lion's Paw terrace, and stand atop the flat-topped summit surveying miles of jungle canopy."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "11:30 – 14:00",
        "title": "Local Lunch & Optional Artisanal Woodcraft / Lake View",
        "drive": "~15 mins local transfer",
        "stops": [
          "Curated Sigiriya Lakefront or Village Lunch"
        ],
        "meals": "Fresh Sri Lankan village rice-and-curry lunch (own account)",
        "overnight": null,
        "dropOff": "Continuing south to Dambulla",
        "optionalUpgrade": null,
        "desc": "Cool down after your climb with a fresh king coconut and an unhurried dry-zone lunch featuring fragrant red rice, lotus-root curry, crisp pol sambol, and homemade curd with kithul treacle."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "14:00 – 16:00",
        "title": "Dambulla Royal Cave Temple",
        "drive": "~25 mins · ~19 km",
        "stops": [
          "Dambulla Cave Temple (UNESCO)"
        ],
        "meals": "Optional tropical fruit tasting at Dambulla's outskirts (own account)",
        "overnight": null,
        "dropOff": "Departing for Kandy",
        "optionalUpgrade": null,
        "desc": "Climb the broad granite steps to Dambulla's cliffside monastery, where five sheltered caverns preserve over 150 Buddha statues and vibrant Kandyan-era ceiling murals created across twenty centuries of devotion."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "16:00 – 18:30",
        "title": "Matale Return Drive to Kandy",
        "drive": "~2–2.25 hrs · ~72 km",
        "stops": [
          "Optional Matale Sri Muthumariamman Temple photo stop",
          "Kandy Hotel Drop-Off"
        ],
        "meals": "At leisure in Kandy",
        "overnight": null,
        "dropOff": "Kandy Hotel",
        "optionalUpgrade": null,
        "desc": "Pause briefly at Matale's intricately sculpted Sri Muthumariamman Kovil (optional) before winding back up into the cool evening air of Kandy, arriving comfortably at your hotel before dinner."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.",
      "Door-to-door Kandy hotel pickup and return (fuel & parking included).",
      "Early-start scheduling to optimize Sigiriya climbing temperatures and light.",
      "Chilled bottled water throughout the day.",
      "Zero forced Matale spice-garden or commission-shop detours."
    ],
    "notIncluded": [
      "Official UNESCO entrance tickets for Sigiriya Rock Fortress and Dambulla Cave Temple (itemized transparently or pre-bundled on request).",
      "Optional certified on-site guide at Sigiriya.",
      "Lunch, refreshments, and voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "The Matale road between Kandy and Sigiriya is famous for spice-garden detours — will we be taken to one?",
        "a": "Never unless you specifically request it. We respect your time and skip every commission stop so you enjoy Sigiriya and Dambulla unhurriedly."
      },
      {
        "q": "Should we bring anything special for the Sigiriya climb and Dambulla caves?",
        "a": "Wear breathable clothing, sturdy walking shoes, sunglasses, and sunblock for Sigiriya. Bring a light scarf or shawl covering shoulders and knees — plus thin socks for hot stone steps — when entering Dambulla Cave Temple."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Moderate UNESCO Rock & Cave Climbs",
    "approxDistanceKm": "~190 km round-trip",
    "avgDailyDrive": "2.25–2.5 hrs each way",
    "suitability": [
      "History & Archaeology Lovers",
      "Active Couples",
      "Families (8+)",
      "Photographers"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Cultural Triangle Rice-and-Curry Lunch Flexible (Own Account)",
    "dietaryNote": "Sigiriya village kitchens and lakeside restaurants offer authentic clay-pot Sri Lankan curries with effortless vegetarian, vegan, and gluten-free plates.",
    "ticketGuidance": "Official UNESCO tickets are itemized at cost or pre-bundled on request: Sigiriya Rock Fortress (~USD 35 foreign adult; 50% off SAARC & children 6–12) and Dambulla Royal Cave Temple (~USD 10). Optional licensed Sigiriya fortress guide (~USD 15–20 per party) arranged transparently at the gate if requested.",
    "packingNote": "Warm dry-zone sun (30–34 C) with ~1,200 steps up Sigiriya and ~360 steps at Dambulla. Wear supportive trainers, moisture-wicking clothes, sunhat, and pack a shoulder/knee shawl and socks for Dambulla's temple terrace.",
    "hotelExamples": "Day Excursion · No Overnight Stay (early-morning pickup and evening return to your Kandy hotel)"
  },
  {
    "slug": "kandy-to-minneriya-tour",
    "title": "Kandy to Minneriya Tour",
    "category": "kandy-day",
    "categoryLabel": "Kandy Day Tours",
    "type": "day",
    "days": 1,
    "nights": 0,
    "duration": "Full Day (10–12 hrs)",
    "badge": "THE GATHERING",
    "bestseller": false,
    "tagline": "Pair gilded UNESCO cave sanctuaries in Dambulla with a private 4×4 afternoon jeep safari across Minneriya's ancient reservoir plains — home to Asia's greatest wild elephant gathering.",
    "startEnd": "Kandy Hotel Pickup & Return",
    "bestSeason": "July – October (Peak \"Gathering\") · Year-Round via Minneriya / Kaudulla / Hurulu Eco-Park Corridor",
    "seasonKeys": [
      "may-sep",
      "year-round"
    ],
    "pace": "Balanced Wildlife & Heritage Day · ~2.75 hrs each way (~105 km)",
    "idealFor": "Wildlife photographers, families & ethical elephant lovers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "sedan": 130,
      "suv-van": 98,
      "mini-coach": 80
    },
    "defaultTier": "sedan",
    "heroImage": "assets/images/sltda/minneriya.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/minneriya.webp",
        "alt": "Wild elephant herd gathering beside ancient Minneriya tank"
      },
      {
        "src": "assets/images/tours/udawalawe-elephants.webp",
        "alt": "Wild Sri Lankan mother and baby elephant grazing in Udawalawe National Park"
      },
      {
        "src": "assets/images/sltda/dambulla.webp",
        "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      }
    ],
    "routeStops": [
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Minneriya",
        "destId": "minneriya"
      }
    ],
    "atAGlance": {
      "duration": "Full Day (10–12 hrs)",
      "startEnd": "Kandy Hotel Pickup & Return",
      "pace": "Balanced Wildlife & Heritage Day · ~2.75 hrs each way (~105 km)",
      "bestSeason": "July – October (Peak \"Gathering\") · Year-Round via Minneriya / Kaudulla / Hurulu Eco-Park Corridor",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Day Excursion · No Overnight"
    },
    "summary": "Built in the third century by King Mahasena, the vast Minneriya Tank still anchors one of the natural world's most extraordinary wildlife spectacles. As dry-zone waters recede between July and October, hundreds of wild Asian elephants — matriarchs, juveniles, and playful calves — converge on the lush exposed grass flats in what naturalists call \"The Gathering.\" Even outside peak months, resident herds move gracefully across the Minneriya, Kaudulla, and Hurulu eco-corridor year-round.\n\nStarting from Kandy at a comfortable morning hour lets you visit Dambulla's cliffside cave temples first, savor a relaxed local lunch in Habarana, and then transfer into a private 4×4 safari jeep precisely when the afternoon sun softens and wild elephant families emerge from the forest edge to drink and bathe.",
    "storyParagraphs": [
      "Built in the third century by King Mahasena, the vast Minneriya Tank still anchors one of the natural world's most extraordinary wildlife spectacles. As dry-zone waters recede between July and October, hundreds of wild Asian elephants — matriarchs, juveniles, and playful calves — converge on the lush exposed grass flats in what naturalists call \"The Gathering.\" Even outside peak months, resident herds move gracefully across the Minneriya, Kaudulla, and Hurulu eco-corridor year-round.",
      "Starting from Kandy at a comfortable morning hour lets you visit Dambulla's cliffside cave temples first, savor a relaxed local lunch in Habarana, and then transfer into a private 4×4 safari jeep precisely when the afternoon sun softens and wild elephant families emerge from the forest edge to drink and bathe."
    ],
    "highlights": [
      "Witness free-roaming wild Asian elephant herds grazing and bathing along the shimmering shoreline of ancient Minneriya Tank.",
      "Smart seasonal wildlife routing: our trackers automatically select Minneriya, Kaudulla, or Hurulu Eco-Park based on live herd movement that week.",
      "Dedicated private 4×4 safari jeep with an ethical, unhurried local driver-tracker.",
      "Visit UNESCO Dambulla Royal Cave Temple en route before heading into the wildlife plains.",
      "Spot spotted deer, sambar, toque macaques, painted storks, and white-bellied sea eagles across wetland habitats."
    ],
    "itinerary": [
      {
        "badge": "Morning",
        "day": "Morning",
        "timeWindow": "08:00 – 11:30",
        "title": "Drive North from Kandy & Dambulla Cave Temple",
        "drive": "~2 hrs · ~72 km to Dambulla",
        "stops": [
          "Kandy Pickup",
          "Dambulla Royal Cave Temple (UNESCO)"
        ],
        "meals": "Morning tea or tropical fruit stop (own account)",
        "overnight": null,
        "dropOff": "Continuing toward Habarana / Minneriya",
        "optionalUpgrade": null,
        "desc": "Depart Kandy at a relaxed morning pace along the Matale valley. Arrive at Dambulla to ascend the stone terraces into its five ancient painted cave sanctuaries while the morning breeze still blows across the granite ridge."
      },
      {
        "badge": "Midday",
        "day": "Midday",
        "timeWindow": "11:30 – 14:00",
        "title": "Habarana Lunch & Live Herd Check",
        "drive": "~35 mins · ~28 km to Habarana",
        "stops": [
          "Habarana Countryside Lunch",
          "Transfer to Private 4×4 Safari Jeep"
        ],
        "meals": "Curated Habarana Sri Lankan lunch (own account)",
        "overnight": null,
        "dropOff": "Entering Minneriya / Kaudulla Park Gate",
        "optionalUpgrade": null,
        "desc": "Relax over a fragrant village lunch beneath the shade trees of Habarana while your chauffeur confirms the morning's wild herd sightings with our local park trackers — ensuring your private 4×4 enters whichever reservoir inside the Minneriya–Kaudulla corridor holds the largest natural gathering that day."
      },
      {
        "badge": "Afternoon",
        "day": "Afternoon",
        "timeWindow": "14:15 – 17:45",
        "title": "Private 4×4 Wild Elephant Safari at Minneriya",
        "drive": "~3.5 hrs inside the national park",
        "stops": [
          "Minneriya National Park (or Kaudulla / Hurulu Eco-Park depending on seasonal herd movement)"
        ],
        "meals": "Chilled water & light snacks in jeep",
        "overnight": null,
        "dropOff": "Returning to private AC vehicle at park gate",
        "optionalUpgrade": "Ask your host to arrange an early 06:30 Kandy start if you want to pair a quick Sigiriya Lion Rock climb in the morning with the Minneriya afternoon safari.",
        "desc": "Roll quietly across open scrub and lake-edge meadows in your private 4×4 jeep. Watch multi-generational elephant families stroll down to the water's edge in golden late-afternoon light while cormorants, pelicans, and eagles wheel above the ancient king-built tank."
      },
      {
        "badge": "Evening",
        "day": "Evening",
        "timeWindow": "17:45 – 20:30",
        "title": "Evening Private Return to Kandy",
        "drive": "~2.75 hrs · ~105 km",
        "stops": [
          "Direct Private Return",
          "Kandy Hotel Drop-Off"
        ],
        "meals": "Optional tea pause en route (own account)",
        "overnight": null,
        "dropOff": "Kandy Hotel",
        "optionalUpgrade": null,
        "desc": "Rejoin your air-conditioned vehicle as twilight settles over the dry zone and unwind on the smooth evening climb back to your Kandy hotel."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.",
      "Door-to-door Kandy hotel pickup and return (fuel & parking included).",
      "Dedicated private 4×4 safari jeep with local wildlife driver-tracker.",
      "Live seasonal park optimization across Minneriya, Kaudulla, and Hurulu Eco-Park.",
      "Chilled bottled water and our Zero Forced Tourist-Shop Detours Guarantee."
    ],
    "notIncluded": [
      "National Park official government entrance ticket & conservation fees (itemized cleanly or pre-bundled on request).",
      "Dambulla Cave Temple entrance ticket.",
      "Lunch, personal beverages, and voluntary gratuities for your chauffeur and safari tracker."
    ],
    "faqs": [
      {
        "q": "Are wild elephants visible at Minneriya outside the July–October \"Gathering\" months?",
        "a": "Yes. The same migratory herds roam freely between Minneriya National Park, neighboring Kaudulla National Park, and Hurulu Eco-Park throughout the year. Our local trackers check daily sightings and take you to the active reservoir with zero extra transport hassle."
      },
      {
        "q": "Why is an afternoon safari better than a morning safari at Minneriya?",
        "a": "Elephants shelter inside cool forest shade during midday and emerge in largest numbers along the open lake shoreline between 14:30 and 17:45 to graze, drink, and bathe in soft golden light."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared bus. Your dedicated English-speaking, licensed Sri Lankan chauffeur-guide handles pickup, routing, parking, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "Can we adjust pickup times, add a stop, or request entrance tickets in advance?",
        "a": "Yes — every day tour is 100% private to your party. Let us know if you would like an earlier departure to beat midday heat, a specific lunch recommendation, airport or cruise-port luggage storage, or monument and safari tickets pre-bundled cleanly into one itemized quote."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Moderate Cave Steps & Bumpy 4x4 Safari",
    "approxDistanceKm": "~215 km round-trip",
    "avgDailyDrive": "2.5–2.75 hrs each way + ~3.5 hrs 4x4 safari",
    "suitability": [
      "Wildlife Photographers",
      "Families (5+)",
      "Ethical Nature Lovers",
      "Couples"
    ],
    "mealBasis": "Private Chauffeur Day Tour · Habarana Local Lunch Flexible (Own Account)",
    "dietaryNote": "Habarana restaurants and eco-lodges readily serve vegetarian, vegan, halal, and mild family-friendly Sri Lankan or international lunches before the afternoon game drive.",
    "ticketGuidance": "Private 4x4 safari jeep and ethical local tracker are included, with automatic live routing to Minneriya, Kaudulla, or Hurulu Eco-Park depending on weekly elephant herd locations. Official DWC park permit (~USD 35–42 foreign adult) and Dambulla Cave Temple (~USD 10) are itemized at cost or pre-bundled on request.",
    "packingNote": "Dry-zone warmth (29–34 C) and breezy open-sided jeep tracks. Pack muted earth-toned clothing, dust scarf, sunglasses, sunhat, modest wrap for Dambulla Temple, and binoculars for elephant and bird viewing.",
    "hotelExamples": "Day Excursion · No Overnight Stay (door-to-door pickup and evening return to your Kandy hotel)"
  },
  {
    "slug": "07-days-honeymoon-package",
    "title": "07 Days Honeymoon Package",
    "category": "honeymoon",
    "categoryLabel": "Honeymoon Tours",
    "type": "round",
    "days": 7,
    "nights": 6,
    "duration": "7 Days / 6 Nights",
    "badge": "ROMANTIC ESCAPE",
    "bestseller": false,
    "tagline": "An unhurried week designed purely for two — misty hill-country tea bungalows, the scenic highland railway to Ella, and golden Indian Ocean sunsets along quiet Bentota shores.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "November – April (Peak South-West Coast) · East Coast Swap Available May – Sep",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Unhurried · ~2.5–3.5 hrs on transfer days",
    "idealFor": "Honeymooners, anniversary couples & boutique slow-travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 360,
      "3-star": 690,
      "4-star": 1050,
      "5-star": 1790
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/what-to-do/romantic-sri-lanka.webp",
    "gallery": [
      {
        "src": "assets/images/what-to-do/romantic-sri-lanka.webp",
        "alt": "Intimate tropical sunset view for a private Sri Lanka honeymoon"
      },
      {
        "src": "assets/images/tours/nine-arch-bridge-train.webp",
        "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
      },
      {
        "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
        "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      }
    ],
    "routeStops": [
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      }
    ],
    "atAGlance": {
      "duration": "7 Days / 6 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Unhurried · ~2.5–3.5 hrs on transfer days",
      "bestSeason": "November – April (Peak South-West Coast) · East Coast Swap Available May – Sep",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "A Sri Lankan honeymoon shines brightest when the pace stays gentle. Rather than rushing across every corner of the island in seven days, this intimate loop focuses on Sri Lanka's most romantic contrast: four cool nights wrapped in highland mist, tea gardens, and scenic railway valleys, followed by two sun-warmed coastal nights beside Bentota's golden surf and quiet river lagoons.\n\nWith your own private air-conditioned vehicle and discreet chauffeur-guide, mornings begin whenever you wish — whether over single-origin Ceylon tea on a hillside veranda, watching a highland train cross the Nine Arch Bridge, or sharing a candlelit seafood dinner by the ocean. Every stay can be tailored from charming boutique retreats to five-star colonial planter bungalows.",
    "storyParagraphs": [
      "A Sri Lankan honeymoon shines brightest when the pace stays gentle. Rather than rushing across every corner of the island in seven days, this intimate loop focuses on Sri Lanka's most romantic contrast: four cool nights wrapped in highland mist, tea gardens, and scenic railway valleys, followed by two sun-warmed coastal nights beside Bentota's golden surf and quiet river lagoons.",
      "With your own private air-conditioned vehicle and discreet chauffeur-guide, mornings begin whenever you wish — whether over single-origin Ceylon tea on a hillside veranda, watching a highland train cross the Nine Arch Bridge, or sharing a candlelit seafood dinner by the ocean. Every stay can be tailored from charming boutique retreats to five-star colonial planter bungalows."
    ],
    "highlights": [
      "Intimate hillside evenings in royal Kandy, paired with strolls through Peradeniya Royal Botanical Gardens.",
      "High-grown tea estate tastings and misty colonial ambiance in cool Nuwara Eliya.",
      "Reserved scenic highland train journey from Nanu Oya to Ella while your luggage travels seamlessly by private car.",
      "Sunrise walks to Little Adam's Peak and golden-hour views over Ella's iconic Nine Arch Bridge.",
      "Two blissful Indian Ocean nights in Bentota with a private twilight mangrove lagoon cruise and optional beachfront candlelit dinner."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Gentle Ascent to Royal Kandy",
        "drive": "CMB Airport → Kandy · ~3.5 hrs · ~115 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Scenic Kadugannawa Pass",
          "Kandy Hills"
        ],
        "meals": "Welcome Refreshments (Dinner optional / half-board upgrade)",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Private candlelit floral welcome setup arranged at your Kandy boutique hotel.",
        "desc": "Your private chauffeur greets you at Bandaranaike International Airport with chilled water and cool towels. Leave the coast smoothly behind as roads climb through emerald valleys to your hilltop sanctuary overlooking Kandy, leaving the evening free to unwind together."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Royal Botanicals, Lakeside Strolls & Evening Temple Drums",
        "drive": "Local Kandy Exploration · ~30 mins total",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Spend an unhurried morning walking hand-in-hand beneath giant bamboo groves and rare orchid pavilions at Peradeniya Gardens. Return for a relaxed afternoon by the pool before visiting the candlelit Temple of the Sacred Tooth Relic during the serene evening drumming ceremony."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Waterfalls & Misty Tea Estates to Nuwara Eliya",
        "drive": "Kandy → Nuwara Eliya · ~2.5–3 hrs · ~78 km",
        "stops": [
          "Ramboda Falls",
          "Working Ceylon Tea Factory",
          "Gregory Lake"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Private couple's afternoon high tea on the heritage lawn or a private estate tea-planter walk.",
        "desc": "Ascend into the cool heart of Ceylon tea country, pausing beside cascading Ramboda Falls and tasting freshly plucked white and black teas inside a working estate factory. Check into a characterful colonial heritage hotel or cozy tea bungalow for a fireside high tea as evening mist rolls across the hills."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "The Iconic Highland Train Journey to Ella",
        "drive": "Nanu Oya → Ella (Scenic Rail ~3 hrs; luggage transferred privately by car)",
        "stops": [
          "Nanu Oya Station",
          "Highland Cloud-Forest Railway",
          "Ella Gap"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Board Sri Lanka's celebrated highland train as it winds gently across misty ridges, viaducts, and tea-clad valleys toward Ella. Your chauffeur meets you effortlessly at Ella Station with your bags and whisks you to a boutique ridge lodge overlooking dramatic Ella Gap."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Little Adam's Peak, Nine Arch Bridge & Slow Highland Leisure",
        "drive": "Local Ella Exploration · ~20 mins total",
        "stops": [
          "Little Adam's Peak",
          "Nine Arch Bridge",
          "Ella Ridge Cafés"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Take an easy morning walk up Little Adam's Peak while soft golden light illuminates the valley floor, then watch the blue mountain train curve gracefully across the stone arches of the Nine Arch Bridge. Keep the afternoon wide open for a couple's Ayurvedic massage or quiet veranda views."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Descent to Golden Bentota Shores & Lagoon Sunset",
        "drive": "Ella → Bentota · ~4.5–5 hrs via Southern Expressway · ~245 km",
        "stops": [
          "Ravana Falls Photo Stop",
          "Bentota Beach",
          "Private Bentota River Sunset Cruise"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Private starlit beach dinner or Geoffrey Bawa's Lunuganga Estate guided garden tour.",
        "desc": "Pause briefly at Ravana Falls as you descend from the mountains onto the smooth Southern Expressway toward the Indian Ocean. Check into your beachfront sanctuary in Bentota and drift across golden-hour mangrove channels on a private riverboat just for two."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Slow Coastal Morning & Private Airport Farewell",
        "drive": "Bentota → CMB Airport · ~1.75–2 hrs via Expressway · ~110 km",
        "stops": [
          "Morning Beach Walk",
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Savor a barefoot final breakfast overlooking the waves before your chauffeur escorts you effortlessly up the expressway to Colombo Airport — or extend seamlessly by two extra nights in Galle or the Maldives."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide throughout all 7 days.",
      "6 nights hand-picked romantic boutique or heritage accommodation in your chosen hotel tier with daily breakfast.",
      "Airport meet-and-greet at CMB with flight tracking, fuel, expressway tolls, and chauffeur lodging.",
      "Reserved Kandy–Ella / Nanu Oya–Ella scenic train ticket coordination (subject to railway release schedule).",
      "Complimentary bottled water daily, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners (unless upgraded to half-board), and personal beverages.",
      "Attraction entrance fees and optional experiences (river cruise, spa rituals, candlelit beach dining).",
      "Voluntary gratuities for chauffeur-guide and hotel staff."
    ],
    "faqs": [
      {
        "q": "Can we customize this honeymoon for May to September when the southwest coast is wetter?",
        "a": "Yes — during May through September we simply swap Bentota on Days 6–7 for the sun-drenched, glassy turquoise bays of Pasikudah or Trincomalee on the East Coast (or add an extra night so the drive feels just as unhurried)."
      },
      {
        "q": "Can you arrange honeymoon room touches, flower baths, or private beachfront dinners?",
        "a": "Gladly. Let us know your honeymoon or anniversary dates and we coordinate complimentary hotel welcome amenities plus bespoke private dining, spa rituals, or Bawa estate visits directly with each property."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Unhurried Walking & Easy Highland Trails",
    "approxDistanceKm": "~640 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs on transfer days (1 scenic rail day)",
    "suitability": [
      "Honeymooners",
      "Anniversary Couples",
      "Luxury & Boutique Slow-Travelers",
      "First-Time Visitors"
    ],
    "mealBasis": "Daily Breakfast (BB) · Romantic Half-Board (HB) or Candlelit Beach Dining Optional",
    "dietaryNote": "Boutique hillside estates and Bentota coastal resorts tailor menus effortlessly for vegetarian, vegan, halal, gluten-free, and private dietary dining on advance notice.",
    "ticketGuidance": "Scenic Nanu Oya–Ella train ticket coordination is included (booked early in Sri Lanka Railways' 30-day window while luggage travels by private car). Attraction entries (~USD 10–12 each for Temple of the Tooth and Peradeniya) and optional Bentota river cruise (~USD 30/boat) or spa rituals are itemized cleanly or pre-bundled on request.",
    "packingNote": "Three microclimates: warm coastal Bentota (30 C), mild Kandy (25 C), and cool misty Nuwara Eliya/Ella evenings (13–18 C). Pack breezy resort wear, modest temple wrap, comfortable trainers for Little Adam's Peak, light sweater, and rain layer.",
    "hotelExamples": "Indicative stay style: Heritage hillside retreat in Kandy (2n), colonial tea-country bungalow or boutique hotel in Nuwara Eliya (1n), mountain-view sanctuary in Ella (1n), and quiet beachfront boutique resort in Bentota (2n)"
  },
  {
    "slug": "12-days-sri-lanka-honeymoon-tour",
    "title": "12 Days Sri Lanka Honeymoon Tour",
    "category": "honeymoon",
    "categoryLabel": "Honeymoon Tours",
    "type": "round",
    "days": 12,
    "nights": 11,
    "duration": "12 Days / 11 Nights",
    "badge": "BESTSELLER",
    "bestseller": true,
    "tagline": "The ultimate twelve-day island romance — ancient sky citadels, misty tea hills, starlit Yala safari camps, turquoise Mirissa coves, and candlelit evenings inside UNESCO Galle Fort.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "November – April (Peak South Coast & Yala) · Seamless East Coast Variation May – Sep",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Relaxed & Balanced · ~2.5–3.5 hrs on transfer days with multi-night stays",
    "idealFor": "Honeymooners seeking Sri Lanka's complete cultural, wildlife & coastal romance",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 590,
      "3-star": 1120,
      "4-star": 1690,
      "5-star": 2950
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/ceylon-tea-bungalow-villa.webp",
    "gallery": [
      {
        "src": "assets/images/tours/ceylon-tea-bungalow-villa.webp",
        "alt": "Boutique Sri Lanka hill-country tea-estate hotel nestled amidst misty emerald tea gardens"
      },
      {
        "src": "assets/images/what-to-do/romantic-sri-lanka.webp",
        "alt": "Intimate tropical sunset view for a private Sri Lanka honeymoon"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
        "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Mirissa",
        "destId": null
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "12 Days / 11 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Relaxed & Balanced · ~2.5–3.5 hrs on transfer days with multi-night stays",
      "bestSeason": "November – April (Peak South Coast & Yala) · Seamless East Coast Variation May – Sep",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Twelve days give a Sri Lanka honeymoon the rarest luxury of all: breathing room. This flagship romantic odyssey connects every celebrated mood of the island — serene arrival beside Negombo's lagoon, sunrise above fifth-century Sigiriya, sacred evenings in Kandy, colonial tea hills, the scenic highland railway into Ella, a private leopard safari in Yala, and three lingering coastal nights spanning Mirissa and historic Galle Fort.\n\nEvery transition is paced so you spend far more hours on private verandas, jungle tracks, and golden sands than on the highway. Travel discreetly in your own air-conditioned vehicle with a licensed local host who knows the quietest viewpoints, the finest boutique tea terraces, and exactly when to give you space.",
    "storyParagraphs": [
      "Twelve days give a Sri Lanka honeymoon the rarest luxury of all: breathing room. This flagship romantic odyssey connects every celebrated mood of the island — serene arrival beside Negombo's lagoon, sunrise above fifth-century Sigiriya, sacred evenings in Kandy, colonial tea hills, the scenic highland railway into Ella, a private leopard safari in Yala, and three lingering coastal nights spanning Mirissa and historic Galle Fort.",
      "Every transition is paced so you spend far more hours on private verandas, jungle tracks, and golden sands than on the highway. Travel discreetly in your own air-conditioned vehicle with a licensed local host who knows the quietest viewpoints, the finest boutique tea terraces, and exactly when to give you space."
    ],
    "highlights": [
      "First-light climb of UNESCO Sigiriya Lion Rock paired with a tranquil jungle-lodge afternoon by the pool.",
      "Sacred temple atmosphere in Kandy and cool single-origin tea tastings across Nuwara Eliya's mountain estates.",
      "Iconic scenic highland rail journey into Ella with private luggage transfer and unhurried mountain views.",
      "Dedicated private 4×4 leopard and wild-elephant safari in Yala National Park with an atmospheric safari-lodge stay.",
      "Three languid Indian Ocean nights combining Mirissa's golden palm coves with UNESCO Galle Dutch Fort's boutique ramparts."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Coastal Decompression in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beachfront Retreat"
        ],
        "meals": "Welcome Refreshments",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Touch down to a warm Sri Lankan greeting and arrive at your beachfront boutique stay in Negombo within twenty-five minutes. Shake off long-haul jet lag with an ocean-breeze swim and a quiet sunset dinner beside the waves."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Cultural Triangle Arrival & Jungle Sanctuary",
        "drive": "Negombo → Sigiriya · ~3.5 hrs · ~150 km",
        "stops": [
          "Dambulla Royal Cave Temple (UNESCO)",
          "Sigiriya Forest Lodge"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Head inland through lush coconut plantations, pausing at UNESCO Dambulla's cliffside painted cave temples before arriving at your secluded Sigiriya hideaway nestled among forest trees and lotus tanks."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Afternoon Elephant Safari",
        "drive": "Local Sigiriya & Minneriya Corridor · ~45 mins",
        "stops": [
          "Sigiriya Lion Rock Fortress",
          "Minneriya or Kaudulla Private 4×4 Safari (optional)"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Dawn hot-air balloon flight floating silently over Sigiriya's ancient lakes (Nov–Apr).",
        "desc": "Ascend fifth-century Sigiriya at first light while mist wraps the jungle below and crowds remain scarce. Spend midday swimming or unwinding with a couple's spa ritual before an optional golden-hour elephant safari across nearby Minneriya reservoir."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Journey into Royal Kandy",
        "drive": "Sigiriya → Kandy · ~2.5 hrs · ~90 km",
        "stops": [
          "Matale Foothills",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Drive smoothly south into Sri Lanka's last royal capital, bypassing roadside tourist traps in favor of an unhurried afternoon overlooking Kandy Lake. Experience the candlelit evening ceremony at the Temple of the Sacred Tooth Relic as resonant drums fill the courtyard."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Botanical Gardens & Tea-Country Climb to Nuwara Eliya",
        "drive": "Kandy → Nuwara Eliya · ~2.75 hrs · ~78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Working Ceylon Tea Estate"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Wander giant palm avenues and orchid houses at Peradeniya before climbing into cool tea-covered highlands. Stop by Ramboda Falls and sample fragrant single-origin teas at a heritage estate before settling into your Nuwara Eliya bungalow or colonial retreat."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Scenic Highland Railway to Ella",
        "drive": "Nanu Oya → Ella (Scenic Rail ~3 hrs; luggage transferred by private car)",
        "stops": [
          "Nanu Oya Station",
          "Highland Blue Train",
          "Ella Valley"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Step aboard one of the world's most poetic rail journeys, watching mist curl around pine ridges and cascading tea plantations from your window seat while your chauffeur meets you effortlessly at Ella Station."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Ella's Ridges, Nine Arch Bridge & Slow Mountain Afternoon",
        "drive": "Local Ella Touring · ~20 mins",
        "stops": [
          "Little Adam's Peak",
          "Nine Arch Bridge",
          "Secret Waterfall or Tea Terrace"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Walk gently to Little Adam's Peak in crisp morning light and linger by the stone arches of Nine Arch Bridge as the morning train passes. Spend the afternoon at total leisure on your mountain terrace overlooking Ella Gap."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Wild Descent to Yala Safari Country",
        "drive": "Ella → Yala · ~2.5–3 hrs · ~105 km",
        "stops": [
          "Ravana Falls",
          "Yala Tented Camp or Safari Lodge",
          "Evening Wilderness Quiet"
        ],
        "meals": "Breakfast",
        "overnight": "Yala",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Descend through dramatic Ella Gap onto the golden dry plains of the southeast. Check into an atmospheric jungle lodge or luxury tented camp near Yala National Park, where lantern-lit bush dinners unfold beneath clear southern stars."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Private Dawn Yala Leopard Safari & Transfer to Mirissa",
        "drive": "Yala Safari (4 hrs) + Yala → Mirissa · ~2.5 hrs · ~120 km",
        "stops": [
          "Yala National Park Dawn 4×4 Game Drive",
          "Southern Coastline",
          "Mirissa Bay"
        ],
        "meals": "Breakfast (packed safari breakfast or lodge return)",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enter Yala at dawn in your private 4×4 jeep to track leopards, sloth bears, wild elephants, and coastal birdlife before the midday heat rises. After freshening up, cruise west along the sunny coast to your palm-fringed boutique sanctuary in Mirissa."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Unhurried Indian Ocean Day in Mirissa",
        "drive": "Rest Day · Zero Long Drives",
        "stops": [
          "Mirissa Secret Beach",
          "Coconut Tree Hill",
          "Optional Ethical Whale Cruise (Nov–Apr)"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Wake to gentle waves with nothing mandatory on the schedule. Take a morning boat excursion in search of migrating blue whales (seasonal Nov–Apr), snorkel quiet reefs, or simply drift between sun loungers, turquoise surf, and a starlit beach seafood dinner."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Heritage Romance Inside UNESCO Galle Fort",
        "drive": "Mirissa → Galle · ~50 mins · ~36 km",
        "stops": [
          "Koggala Coast",
          "UNESCO Galle Dutch Fort",
          "Rampart Sunset Walk"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private farewell tasting dinner inside an atmospheric colonial mansion courtyard.",
        "desc": "A short, breezy coastal hop brings you inside 17th-century Galle Fort. Check into a restored Dutch merchant-house boutique hotel, explore quiet courtyard art galleries and bookshops, and stroll the sea-facing ramparts from the lighthouse to Flag Rock at golden hour."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Fort Morning & Smooth Expressway Departure",
        "drive": "Galle → CMB Airport · ~2.25 hrs via Southern Expressway · ~155 km",
        "stops": [
          "Leisurely Fort Coffee",
          "Private CMB Airport Transfer"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy fresh tropical fruit and Ceylon coffee in your fort courtyard before your chauffeur escorts you straight up the Southern Expressway to Colombo Airport — or onward to a seamless 90-minute Maldives extension."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 12 days.",
      "11 nights curated romantic boutique, heritage, or luxury stays in your chosen tier with daily breakfast.",
      "Airport meet-and-greet at CMB, fuel, Southern Expressway tolls, and chauffeur accommodation.",
      "Dedicated private 4×4 safari jeep with local tracker in Yala National Park + highland train coordination.",
      "Daily chilled bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners (half-board or luxury all-inclusive available on request), and personal beverages.",
      "UNESCO heritage & Yala National Park entrance tickets (itemized cleanly or pre-bundled on request).",
      "Optional experiences (hot-air ballooning, whale watching, private dinners, spa treatments) and voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Can we extend this 12-day honeymoon directly into a Maldives beach stay?",
        "a": "Yes — Colombo (CMB) connects directly to Malé in roughly 90 minutes. We coordinate your Galle expressway drop-off right to your onward Maldives flight with effortless timing."
      },
      {
        "q": "Is the pace still relaxing even though we cover 8 regions in 12 days?",
        "a": "Yes. We deliberately anchor multi-night stays in Sigiriya, Ella, and the South Coast, keeping average drives to 2.5–3.5 hours so your honeymoon never feels like a rushed bus tour."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Balanced Sightseeing, Optional Rock Climb & Safari",
    "approxDistanceKm": "~890 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs on transfer days (multiple rest & slow days)",
    "suitability": [
      "Honeymooners",
      "Romantic Slow-Travelers",
      "Couples Seeking Culture + Wildlife + Beach"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) & Private Bush/Beach Dinners Optional",
    "dietaryNote": "All regional lodges and southern boutique villas cater seamlessly to vegetarian, vegan, pescatarian, halal, and gluten-free preferences when noted at booking.",
    "ticketGuidance": "Private 4x4 Yala safari jeep with tracker and Nanu Oya–Ella scenic train coordination are included. Government entrance permits — Sigiriya (~USD 35), Temple of the Tooth (~USD 10), Yala DWC permit (~USD 35–42), and optional seasonal Mirissa whale cruise (~USD 45–65 pp) — are itemized at cost or pre-bundled on request.",
    "packingNote": "Full island elevation sweep from 33 C dry plains and coastal bays to 13 C tea hills. Pack breathable linens, neutral safari wear, warm highland fleece, grippy trainers for Sigiriya and Ella, modest temple cover-up, and reef-safe swimwear.",
    "hotelExamples": "Indicative stay style: Coastal boutique arrival hotel in Negombo (1n), serene forest lodge in Sigiriya (2n), heritage hill hotel in Kandy (1n), planter-style estate in Nuwara Eliya (1n), valley-view retreat in Ella (2n), atmospheric safari lodge near Yala (1n), beachfront boutique stay in Mirissa (2n), and restored colonial manor in Galle Fort (1n)"
  },
  {
    "slug": "sri-lanka-4-days-budget-tour",
    "title": "Sri Lanka 4 Days Budget Tour",
    "category": "budget",
    "categoryLabel": "Budget Value Tours",
    "type": "round",
    "days": 4,
    "nights": 3,
    "duration": "4 Days / 3 Nights",
    "badge": "SMART VALUE",
    "bestseller": false,
    "tagline": "Unlock Sri Lanka's UNESCO Cultural Triangle and royal hill capital in four smartly priced, privately chauffeured days — zero shared buses and zero hidden road fees.",
    "startEnd": "CMB Airport or Colombo Arrival & Departure",
    "bestSeason": "Year-Round (Driest Dec – Sep)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Active Short Break · ~2.5–3.5 hrs/day",
    "idealFor": "Short-break travelers, solo/duo explorers & value-conscious couples",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 215,
      "3-star": 365,
      "4-star": 510,
      "5-star": 840
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/kandy.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/kandy.webp",
        "alt": "Royal hill capital of Kandy surrounded by misty central highlands"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/sltda/dambulla.webp",
        "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
      },
      {
        "src": "assets/images/sltda/colombo.webp",
        "alt": "Colombo coastal skyline and heritage architecture at dusk"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      }
    ],
    "atAGlance": {
      "duration": "4 Days / 3 Nights",
      "startEnd": "CMB Airport or Colombo Arrival & Departure",
      "pace": "Active Short Break · ~2.5–3.5 hrs/day",
      "bestSeason": "Year-Round (Driest Dec – Sep)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Traveling on a sensible budget in Sri Lanka should never mean squeezing onto rushed group coaches or losing half your trip to commission shops. This streamlined four-day private circuit gives you your own air-conditioned vehicle, a licensed local chauffeur-guide, and clean, warmly run boutique guesthouses — letting you focus your time and budget on Sri Lanka's iconic heritage triangle.\n\nFrom fifth-century Sigiriya Lion Rock and Dambulla's painted cave shrines to Kandy's lakeside Temple of the Sacred Tooth Relic and a breezy Colombo finale, every mile flows cleanly in one logical loop with zero wasted backtracking.",
    "storyParagraphs": [
      "Traveling on a sensible budget in Sri Lanka should never mean squeezing onto rushed group coaches or losing half your trip to commission shops. This streamlined four-day private circuit gives you your own air-conditioned vehicle, a licensed local chauffeur-guide, and clean, warmly run boutique guesthouses — letting you focus your time and budget on Sri Lanka's iconic heritage triangle.",
      "From fifth-century Sigiriya Lion Rock and Dambulla's painted cave shrines to Kandy's lakeside Temple of the Sacred Tooth Relic and a breezy Colombo finale, every mile flows cleanly in one logical loop with zero wasted backtracking."
    ],
    "highlights": [
      "Ascend UNESCO Sigiriya Lion Rock Fortress early to beat midday sun and crowds.",
      "Explore the five cliffside sanctuaries and ancient murals of UNESCO Dambulla Cave Temple.",
      "Witness evening temple drums at Sri Dalada Maligawa (Temple of the Sacred Tooth Relic) in Kandy.",
      "Walk the palm-lined avenues of Peradeniya Royal Botanical Gardens and Kandy Lake.",
      "Finish with a curated Colombo highlights loop before your airport transfer — all in a private AC car."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport / Colombo Arrival to Sigiriya & Dambulla Caves",
        "drive": "CMB Airport / Colombo → Dambulla → Sigiriya · ~3.75 hrs · ~165 km",
        "stops": [
          "Dambulla Royal Cave Temple (UNESCO)",
          "Sigiriya Foothills"
        ],
        "meals": "At Leisure (Breakfast starts Day 02)",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Meet your private chauffeur-guide at CMB Airport or your Colombo hotel and drive northeast into the dry zone. Pause at Dambulla's gilded hilltop cave sanctuaries before checking into your clean, welcoming guesthouse near Sigiriya for a restful night."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Morning Sigiriya Lion Rock & Scenic Drive to Kandy",
        "drive": "Sigiriya → Kandy · ~2.5 hrs · ~90 km",
        "stops": [
          "Sigiriya Lion Rock Fortress",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Swap Sigiriya's entrance fee for neighboring Pidurangala Rock for dramatic summit views at a fraction of the ticket cost.",
        "desc": "Climb fifth-century Sigiriya right after breakfast to enjoy sweeping views over jungle-clad plains. After an unhurried local rice-and-curry lunch, ascend south into Kandy's cooler hills and attend the evocative evening ceremony at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Peradeniya Gardens & Return to Coastal Colombo",
        "drive": "Kandy → Colombo · ~3.5 hrs · ~115 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Bahirawakanda Viewpoint",
          "Galle Face Green Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Stroll through Peradeniya's towering royal palms and spice groves before enjoying panoramic views over Kandy. Descend smoothly toward Colombo in time for a golden-hour walk along Galle Face Green and optional street-food tasting."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Colombo City Highlights & Airport Departure",
        "drive": "Colombo → CMB Airport · ~45–60 mins via Expressway · ~35 km",
        "stops": [
          "Gangaramaya Temple",
          "Independence Square",
          "Old Dutch Hospital",
          "CMB Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Depending on your flight time, explore Gangaramaya Temple, Independence Memorial Hall, and the restored Dutch Hospital courtyard before a smooth expressway drop-off at Colombo Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 4 days.",
      "3 nights clean, well-reviewed locally owned boutique/value hotels with daily breakfast (or chauffeur-only option).",
      "Airport pickup & drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Daily bottled water in the vehicle and 24/7 local WhatsApp care.",
      "Zero forced spice-garden or commission-shop detours."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners, and personal beverages.",
      "Monument entrance tickets (kept optional so budget travelers can pick paid icons or free/low-cost viewpoints).",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Why are monument entrance tickets kept separate on budget tours?",
        "a": "Keeping attraction tickets optional gives you total control — for instance, you can choose between Sigiriya Lion Rock or budget-friendly Pidurangala Rock on the day without paying inflated bundled markups."
      },
      {
        "q": "Is this a shared group bus tour?",
        "a": "Never. Every Ceylon Voyage Budget Value Tour is 100% private — your own air-conditioned car and dedicated chauffeur-guide at transparent local rates."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Active Short Loop with Rock & Cave Climbs",
    "approxDistanceKm": "~445 km total",
    "avgDailyDrive": "2.5–3.75 hrs/day",
    "suitability": [
      "Short-Break Travelers",
      "Value-Conscious Couples",
      "Solo & Duo Explorers",
      "First-Time Visitors (8+)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Authentic Local Lunch Spots Flexible (Chauffeur-Only Option Available)",
    "dietaryNote": "Easy vegetarian, vegan, halal, and budget-friendly local rice-and-curry spots across Dambulla, Sigiriya, Kandy, and Colombo.",
    "ticketGuidance": "All private AC vehicle, fuel, tolls, and chauffeur expenses are included. Official UNESCO site tickets are itemized cleanly at cost or pre-bundled: Sigiriya (~USD 35; budget alternative Pidurangala Rock ~USD 4), Dambulla (~USD 10), Temple of the Tooth (~USD 10), and Peradeniya (~USD 12); SAARC & children 6–12 enjoy 50% CCF discounts.",
    "packingNote": "Warm cultural dry zone and mild hill evenings (22–34 C). Bring lightweight breathable clothes, sturdy walking shoes for Sigiriya and Dambulla steps, sun protection, and a modest shawl/wrap with socks for temple courtyards.",
    "hotelExamples": "Indicative stay style: Locally owned boutique guesthouse or 3-star garden lodge in Sigiriya/Habarana (1n), hillside heritage guesthouse in Kandy (1n), and clean central boutique hotel in Colombo (1n)"
  },
  {
    "slug": "5-days-budget-tour",
    "title": "5 Days Budget Tour",
    "category": "budget",
    "categoryLabel": "Budget Value Tours",
    "type": "round",
    "days": 5,
    "nights": 4,
    "duration": "5 Days / 4 Nights",
    "badge": "SMART VALUE",
    "bestseller": false,
    "tagline": "Experience Sri Lanka's classic triad — ancient Sigiriya, sacred Kandy, and cool Nuwara Eliya tea hills — in five smoothly paced, privately chauffeured days at honest local value.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "Year-Round (Driest Dec – Apr & Jul – Aug)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Balanced · ~2.5–4 hrs on transfer days",
    "idealFor": "Value-conscious couples, friends & first-time visitors on a 5-day schedule",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 255,
      "3-star": 445,
      "4-star": 640,
      "5-star": 1080
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/ella.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/ella.webp",
        "alt": "Misty highland ridge views overlooking Ella Gap and tea estates"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
        "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Colombo",
        "destId": "colombo"
      }
    ],
    "atAGlance": {
      "duration": "5 Days / 4 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Balanced · ~2.5–4 hrs on transfer days",
      "bestSeason": "Year-Round (Driest Dec – Apr & Jul – Aug)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Five days is the sweet spot for travelers wanting to see Sri Lanka shift from dry-zone rock fortresses to mist-draped highland tea estates without overspending. Starting smoothly near the airport in Negombo, this private circuit threads together Sigiriya's fifth-century sky palace, Kandy's royal temple traditions, and Nuwara Eliya's waterfalls and working tea factories before looping cleanly back to Colombo.\n\nEvery overnight stay is handpicked for genuine cleanliness, warm family hospitality, and peaceful locations — never cut-corner roadside motels — while your private air-conditioned vehicle and licensed chauffeur keep travel effortless from first mile to last.",
    "storyParagraphs": [
      "Five days is the sweet spot for travelers wanting to see Sri Lanka shift from dry-zone rock fortresses to mist-draped highland tea estates without overspending. Starting smoothly near the airport in Negombo, this private circuit threads together Sigiriya's fifth-century sky palace, Kandy's royal temple traditions, and Nuwara Eliya's waterfalls and working tea factories before looping cleanly back to Colombo.",
      "Every overnight stay is handpicked for genuine cleanliness, warm family hospitality, and peaceful locations — never cut-corner roadside motels — while your private air-conditioned vehicle and licensed chauffeur keep travel effortless from first mile to last."
    ],
    "highlights": [
      "Easy first night beside Negombo's breezy coast just 25 minutes from Colombo Airport.",
      "Sunrise ascent of Sigiriya Lion Rock (or panoramic Pidurangala Rock) plus Dambulla's gilded cave temples.",
      "Evening ceremonial drums at Kandy's UNESCO Temple of the Sacred Tooth Relic.",
      "Waterfall views at Ramboda and authentic single-origin tea tastings in cool Nuwara Eliya.",
      "Optional scenic descent via Kitulgala's emerald Kelani River valley back to Colombo."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Relaxed Evening in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Lagoon & Beach Sunset"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Arrive smoothly and check into your breezy Negombo coastal guesthouse within half an hour of clearing customs. Rest up, enjoy a fresh seafood dinner by the shore, and prepare for your inland journey."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Cultural Triangle: Dambulla Caves & Sigiriya Rock",
        "drive": "Negombo → Dambulla → Sigiriya · ~3.5 hrs · ~150 km",
        "stops": [
          "Dambulla Cave Temple (UNESCO)",
          "Sigiriya Lion Rock Fortress or Pidurangala Rock"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": "Swap late afternoon for a private Minneriya wild elephant jeep safari and climb Sigiriya early on Day 03.",
        "desc": "Depart after breakfast for the dry-zone plains. Visit Dambulla's serene cliffside caves at midday, then catch golden late-afternoon light atop Sigiriya Lion Rock (or climb neighboring Pidurangala for sweeping sunset vistas)."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Journey South to Royal Kandy",
        "drive": "Sigiriya → Kandy · ~2.5 hrs · ~90 km",
        "stops": [
          "Kandy Lake",
          "Peradeniya Royal Botanical Gardens",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Travel into the green central hills of Kandy, pausing for a peaceful walk through Peradeniya Botanical Gardens before attending the evocative evening ceremony at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Waterfalls & Ceylon Tea Country in Nuwara Eliya",
        "drive": "Kandy → Nuwara Eliya · ~2.75 hrs · ~78 km",
        "stops": [
          "Ramboda Falls",
          "Working Ceylon Tea Factory",
          "Gregory Lake & Colonial Post Office"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Wind upward through misty mountain bends past Ramboda Falls, tour a working tea estate to sip freshly brewed high-grown tea, and explore Nuwara Eliya's red-brick post office and cool lakefront promenade."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Emerald Valley Descent to Colombo & Departure",
        "drive": "Nuwara Eliya → Colombo / CMB Airport · ~4.5–5 hrs · ~175 km",
        "stops": [
          "Devon & St. Clair's Waterfalls",
          "Kitulgala Valley View",
          "Colombo Highlights / CMB Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Descend through dramatic tea gorges past twin cascades of Devon and St. Clair's Falls and the leafy Kelani River valley toward Colombo for a brief city orientation or direct airport departure."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 5 days.",
      "4 nights clean, vetted boutique/value stays with daily breakfast (or chauffeur-only option).",
      "CMB Airport transfers, fuel, parking, tolls, and chauffeur accommodation.",
      "Chilled bottled water daily, 24/7 local WhatsApp support, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners, and personal beverages.",
      "Attraction entrance fees and optional jeep safaris or rafting in Kitulgala.",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Can we swap Night 1 in Negombo to head straight to Sigiriya if our flight lands early in the morning?",
        "a": "Yes — if your flight touches down before 10:00 AM, we can head directly to Sigiriya on Day 01 and gift you an extra night in Ella or Kandy at no extra driving stress."
      },
      {
        "q": "Are local food stops budget-friendly along this route?",
        "a": "Very much so. Your chauffeur knows clean, authentic local rice-and-curry kitchens and roadside bakeries where fresh lunches cost just a few dollars — zero overpriced tourist buffets."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Active Heritage Steps & Mountain Drives",
    "approxDistanceKm": "~545 km total",
    "avgDailyDrive": "2.5–4.5 hrs on transfer days",
    "suitability": [
      "Value-Conscious Couples",
      "Friends & Small Groups",
      "First-Time Visitors (8+)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) or Chauffeur-Only Optional",
    "dietaryNote": "Traditional vegetarian, vegan, pure-veg South Indian, and halal meals are straightforward at every stop from Negombo through Nuwara Eliya.",
    "ticketGuidance": "Private AC transport, fuel, and highway tolls are included. Official entry fees paid at cost or pre-bundled: Sigiriya (~USD 35; Pidurangala alternative ~USD 4), Dambulla (~USD 10), Temple of the Tooth (~USD 10), and optional Peradeniya (~USD 12). Tea factory tours in Nuwara Eliya are typically complimentary or ~USD 2–5.",
    "packingNote": "Spans humid coast (31 C), hot dry plains (34 C), and chilly Nuwara Eliya nights (12–18 C). Pack trainers for rock climbs, modest temple attire, a warm fleece or light jacket for the highlands, and a compact rain jacket.",
    "hotelExamples": "Indicative stay style: Breezy coastal guesthouse in Negombo (1n), peaceful garden eco-lodge in Sigiriya/Habarana (1n), clean hill-view boutique stay in Kandy (1n), and cozy colonial-style inn in Nuwara Eliya (1n)"
  },
  {
    "slug": "4-days-city-budget-tour",
    "title": "4 Days City Budget Tour",
    "category": "budget",
    "categoryLabel": "Budget Value Tours",
    "type": "round",
    "days": 4,
    "nights": 3,
    "duration": "4 Days / 3 Nights",
    "badge": "CITY & HERITAGE",
    "bestseller": false,
    "tagline": "Connect Sri Lanka's four distinct urban personalities — breezy Negombo, royal Kandy, Dutch-colonial Galle Fort, and cosmopolitan Colombo — in four easy, value-packed private days.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "Year-Round (Sunniest South-West Nov – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Easy · Express-Linked Urban Hops (~1.5–3.5 hrs)",
    "idealFor": "Weekend breakers, business travelers, urban heritage & culinary explorers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 210,
      "3-star": 360,
      "4-star": 520,
      "5-star": 860
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/negombo.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/negombo.webp",
        "alt": "Traditional fishing boats resting beside calm Negombo Lagoon"
      },
      {
        "src": "assets/images/sltda/colombo.webp",
        "alt": "Colombo coastal skyline and heritage architecture at dusk"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Galle",
        "destId": "galle"
      },
      {
        "name": "Colombo",
        "destId": "colombo"
      }
    ],
    "atAGlance": {
      "duration": "4 Days / 3 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Easy · Express-Linked Urban Hops (~1.5–3.5 hrs)",
      "bestSeason": "Year-Round (Sunniest South-West Nov – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Not every traveler wants long rural drives or strenuous jungle climbs. This crisp four-day city-focused loop links Sri Lanka's four most characterful towns — Negombo's maritime fishing heritage, Kandy's sacred royal hills, Galle's walled 17th-century coastal fort, and Colombo's modern-meets-colonial waterfront — all stitched together seamlessly via Sri Lanka's modern expressways.\n\nIdeal for short business extensions, regional weekenders, or architecture and food lovers, every leg keeps driving times gentle while delivering rich street life, courtyard cafés, living temples, and private AC comfort at an accessible price.",
    "storyParagraphs": [
      "Not every traveler wants long rural drives or strenuous jungle climbs. This crisp four-day city-focused loop links Sri Lanka's four most characterful towns — Negombo's maritime fishing heritage, Kandy's sacred royal hills, Galle's walled 17th-century coastal fort, and Colombo's modern-meets-colonial waterfront — all stitched together seamlessly via Sri Lanka's modern expressways.",
      "Ideal for short business extensions, regional weekenders, or architecture and food lovers, every leg keeps driving times gentle while delivering rich street life, courtyard cafés, living temples, and private AC comfort at an accessible price."
    ],
    "highlights": [
      "Arrive effortlessly in coastal Negombo with a relaxed lagoon and Dutch canal introduction.",
      "Discover Kandy's UNESCO Temple of the Sacred Tooth Relic, Kandy Lake, and Peradeniya Botanical Gardens.",
      "Stroll the cobbled streets, lighthouse bastions, and sunset ramparts of UNESCO Galle Dutch Fort.",
      "Explore Colombo's Gangaramaya Temple, Independence Square, Old Dutch Hospital, and Galle Face Green.",
      "Smart expressway routing maximizes city exploring time while keeping private costs honest."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Arrival, Negombo Lagoon & Climb to Royal Kandy",
        "drive": "CMB Airport → Negombo → Kandy · ~3.5 hrs · ~120 km",
        "stops": [
          "Negombo Fish Market / Dutch Canal Brief Pause",
          "Scenic Climb to Kandy",
          "Evening Temple Ceremony"
        ],
        "meals": "At Leisure",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Meet your chauffeur at CMB Airport, pause briefly along Negombo's coastal lagoon for fresh coffee or morning fishing scenes, then ascend into Kandy's royal hills in time for the atmospheric evening ceremony at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Kandy Botanicals to Coastal Galle Fort",
        "drive": "Kandy → Galle · ~4.25 hrs via Expressway · ~215 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Southern Expressway Drive",
          "Galle Fort Sunset Ramparts"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy a crisp morning walk among Peradeniya's royal palms and orchid collections before sweeping south via expressway straight to the Indian Ocean. Step inside UNESCO Galle Fort by late afternoon for a golden-hour walk along the lighthouse ramparts."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Galle Fort Morning & Cosmopolitan Colombo",
        "drive": "Galle → Colombo · ~2 hrs via Southern Expressway · ~125 km",
        "stops": [
          "Galle Fort Pedlar Street & Dutch Church",
          "Colombo Independence Square",
          "Gangaramaya",
          "Galle Face Green"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": "Evening guided Colombo street-food tuk-tuk tasting or contemporary Sri Lankan dinner at a Fort heritage courtyard.",
        "desc": "Spend a leisurely morning exploring Galle's bookshops, maritime museum, and heritage courtyards before gliding up the expressway to Colombo. Tour lakeside Gangaramaya Temple and finish with oceanfront sunset vibes at Galle Face Green."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Colombo Crafts & Smooth Airport Transfer",
        "drive": "Colombo → CMB Airport · ~45 mins via Expressway · ~35 km",
        "stops": [
          "Old Dutch Hospital",
          "Cinnamon Gardens",
          "CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy a slow final morning browsing ethical local tea boutiques or independent Sri Lankan design studios before your private expressway drop-off at Colombo Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 4 days.",
      "3 nights thoughtfully chosen city boutique/value stays with daily breakfast (or chauffeur-only option).",
      "All fuel, city parking, and Southern/Airport Expressway tolls.",
      "Daily chilled bottled water and 24/7 Colombo WhatsApp concierge.",
      "Zero forced commercial showroom detours."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners, and personal beverages.",
      "Entrance tickets for Peradeniya Gardens, Temple of the Tooth, and optional museums.",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Can this itinerary run in reverse (Colombo → Galle → Kandy → Airport) to suit our flight timing?",
        "a": "Yes. All Ceylon Voyage routes are 100% private and easily reversed if you prefer starting with coastal Galle or finishing closer to the airport."
      },
      {
        "q": "Is Colombo traffic stressful on a city-focused tour?",
        "a": "Not with a local chauffeur. We time urban hops outside peak commuter hours and use expressways cleanly so your days feel smooth and unhurried."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Easy Urban & Coastal Exploration",
    "approxDistanceKm": "~530 km total (Expressway-linked)",
    "avgDailyDrive": "2–4 hrs on transfer days",
    "suitability": [
      "Weekend Breakers",
      "Business & Transit Travelers",
      "Seniors",
      "Families (All Ages)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Urban Dining Flexible (Chauffeur-Only Option Available)",
    "dietaryNote": "City hubs (Kandy, Galle, Colombo) provide the island's widest choice of vegetarian, vegan, halal, seafood, and gluten-free cafés and restaurants.",
    "ticketGuidance": "Expressway tolls and private transport are included. Galle Fort ramparts and Colombo's main colonial plazas are free; optional tickets paid at cost include Temple of the Tooth (~USD 10), Peradeniya Gardens (~USD 12), and Gangaramaya Temple (~USD 2).",
    "packingNote": "Mostly warm tropical urban and coastal climate (25–32 C). Pack airy cotton clothing, flat walking shoes for Galle Fort cobblestones, sunglasses, compact umbrella, and a light shoulder/knee wrap for Kandy's temple.",
    "hotelExamples": "Indicative stay style: Central hillside boutique hotel in Kandy (1n), charming heritage guesthouse inside or beside Galle Fort (1n), and modern city boutique stay in Colombo (1n)"
  },
  {
    "slug": "3-days-budget-tour",
    "title": "3 Days Budget Tour",
    "category": "budget",
    "categoryLabel": "Budget Value Tours",
    "type": "round",
    "days": 3,
    "nights": 2,
    "duration": "3 Days / 2 Nights",
    "badge": "SHORT ESCAPE",
    "bestseller": false,
    "tagline": "The perfect long-weekend or transit stopover — royal Kandy hills, golden Bentota river lagoons, and coastal Colombo in three effortless, privately chauffeured days.",
    "startEnd": "CMB Airport or Colombo Arrival & Departure",
    "bestSeason": "Year-Round (Peak Beach Calm Nov – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Easy Short Loop · ~2–3.5 hrs on transfer days",
    "idealFor": "Transit stopovers, regional weekend travelers & Maldives add-on guests",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 165,
      "3-star": 275,
      "4-star": 395,
      "5-star": 650
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/bentota.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/sltda/colombo.webp",
        "alt": "Colombo coastal skyline and heritage architecture at dusk"
      },
      {
        "src": "assets/images/what-to-do/things-to-see.webp",
        "alt": "Scenic panorama of Sri Lanka cultural and natural landmarks"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      }
    ],
    "atAGlance": {
      "duration": "3 Days / 2 Nights",
      "startEnd": "CMB Airport or Colombo Arrival & Departure",
      "pace": "Easy Short Loop · ~2–3.5 hrs on transfer days",
      "bestSeason": "Year-Round (Peak Beach Calm Nov – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Short on days yet eager to feel Sri Lanka's unmistakable contrast between misty royal foothills and palm-fringed Indian Ocean shores? This compact three-day private escape packs genuine atmosphere without exhausting highway marathons.\n\nClimb into Kandy for sacred temple traditions and emerald botanical walks on Day 01, glide down to Bentota's warm golden beaches and tranquil mangrove channels on Day 02, and wrap up with Colombo's oceanfront heritage before your flight home.",
    "storyParagraphs": [
      "Short on days yet eager to feel Sri Lanka's unmistakable contrast between misty royal foothills and palm-fringed Indian Ocean shores? This compact three-day private escape packs genuine atmosphere without exhausting highway marathons.",
      "Climb into Kandy for sacred temple traditions and emerald botanical walks on Day 01, glide down to Bentota's warm golden beaches and tranquil mangrove channels on Day 02, and wrap up with Colombo's oceanfront heritage before your flight home."
    ],
    "highlights": [
      "Visit UNESCO-listed Sri Dalada Maligawa (Temple of the Sacred Tooth Relic) and stroll Kandy Lake.",
      "Explore Peradeniya Royal Botanical Gardens' iconic palm avenues and tropical orchid pavilions.",
      "Unwind beside Bentota's wide golden beach and optional peaceful mangrove river safari.",
      "Discover Colombo's colonial Fort courtyards, Gangaramaya Temple, and Galle Face sunset promenade.",
      "100% private AC vehicle, transparent all-in transport pricing, and zero forced shop detours."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Colombo / Airport Arrival to Royal Kandy",
        "drive": "CMB Airport / Colombo → Kandy · ~3.5 hrs · ~115 km",
        "stops": [
          "Optional Pinnawala Riverbank Elephant Observation",
          "Kandy Lake",
          "Evening Temple Ceremony"
        ],
        "meals": "At Leisure",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Meet your private host and ascend smoothly into Kandy's lush hills (with an optional respectful riverbank stop at Pinnawala to observe elephants bathing in the Maha Oya). Check into your cozy Kandy stay and witness evening rituals at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Peradeniya Gardens to Sun-Drenched Bentota Beach",
        "drive": "Kandy → Bentota · ~3.75 hrs · ~175 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Bentota Golden Beach",
          "Optional Mangrove River Boat Safari"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Visit Geoffrey Bawa's lakeside modernist sanctuary at Lunuganga Estate nearby.",
        "desc": "Spend the cool morning walking Peradeniya's storied botanical avenues before descending to the palm-shaded coastline of Bentota. Drift along tranquil river mangroves in the late afternoon or simply unwind by the surf as sunset warms the horizon."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Coastal Morning, Colombo Highlights & Airport Departure",
        "drive": "Bentota → Colombo → CMB Airport · ~2 hrs total via Expressway · ~110 km",
        "stops": [
          "Kosgoda Sea-Turtle Conservation Visit (optional)",
          "Colombo Fort & Gangaramaya",
          "CMB Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy a relaxed seaside breakfast before gliding north to Colombo for a curated highlights sweep — Gangaramaya Temple, Independence Square, and Old Dutch Hospital — timed neatly to your flight check-in at CMB Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 3 days.",
      "2 nights clean, locally curated boutique/value stays with daily breakfast (or chauffeur-only option).",
      "Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Daily bottled water, 24/7 WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners, and personal beverages.",
      "Attraction entrance fees and optional Bentota riverboat safari.",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Is 3 days enough to feel Sri Lanka if we are stopping over on our way to the Maldives?",
        "a": "Yes — this exact loop was designed for short stopovers, giving you both Sri Lanka's sacred hill culture and its palm-lined southern coast without tiring 6-hour drives."
      },
      {
        "q": "Can we start directly from a Colombo hotel instead of the airport?",
        "a": "Absolutely — we pick up and drop off anywhere in Colombo, Negombo, or CMB Airport seamlessly."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Easy Short Culture & Beach Loop",
    "approxDistanceKm": "~430 km total",
    "avgDailyDrive": "2–3.75 hrs/day",
    "suitability": [
      "Transit & Maldives Add-On Guests",
      "Regional Weekend Travelers",
      "Couples",
      "Seniors & Families (All Ages)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Flexible Local Lunches & Dinners (Chauffeur-Only Option Available)",
    "dietaryNote": "Vegetarian, vegan, halal, and family-friendly international options are easily accommodated in Kandy, Bentota, and Colombo.",
    "ticketGuidance": "All transport, fuel, and Southern Expressway tolls are included. Optional entry fees paid at cost or bundled: Temple of the Tooth (~USD 10), Peradeniya Botanical Gardens (~USD 12), and Bentota/Madu River mangrove boat (~USD 25–35 per boat).",
    "packingNote": "Warm beach weather (30 C) paired with mild Kandy hills (24 C). Bring swimwear, reef-safe sunscreen, light summer attire, comfortable walking sandals, and modest temple cover-up for Kandy.",
    "hotelExamples": "Indicative stay style: Welcoming hillside boutique hotel in Kandy (1n) and beachfront resort or coastal guesthouse in Bentota (1n)"
  },
  {
    "slug": "5-days-south-and-city-budget-tour",
    "title": "5 Days South and City Budget Tour",
    "category": "budget",
    "categoryLabel": "Budget Value Tours",
    "type": "round",
    "days": 5,
    "nights": 4,
    "duration": "5 Days / 4 Nights",
    "badge": "COAST & CITY VALUE",
    "bestseller": false,
    "tagline": "Follow Sri Lanka's sunniest southern coastline from Bentota's quiet river estuaries and Hikkaduwa's coral reefs to UNESCO Galle Fort and Mirissa's turquoise bays — capped with vibrant Colombo.",
    "startEnd": "CMB Airport or Colombo Arrival & Departure",
    "bestSeason": "November – April (Peak Calm Seas & Whale Season)",
    "seasonKeys": [
      "nov-apr"
    ],
    "pace": "Relaxed · Short Coastal Hops (~45 mins–2 hrs)",
    "idealFor": "Beach lovers, friends, couples & families seeking easy southern sun on a smart budget",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 245,
      "3-star": 430,
      "4-star": 620,
      "5-star": 1050
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/beruwela.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/beruwela.webp",
        "alt": "Sunlit palm-lined coastal curve overlooking the golden sands of Beruwala"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      },
      {
        "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
        "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      },
      {
        "name": "Hikkaduwa",
        "destId": "hikkaduwa"
      },
      {
        "name": "Galle",
        "destId": "galle"
      },
      {
        "name": "Mirissa",
        "destId": null
      }
    ],
    "atAGlance": {
      "duration": "5 Days / 4 Nights",
      "startEnd": "CMB Airport or Colombo Arrival & Departure",
      "pace": "Relaxed · Short Coastal Hops (~45 mins–2 hrs)",
      "bestSeason": "November – April (Peak Calm Seas & Whale Season)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "For travelers who prefer golden beaches, warm coastal breezes, and colonial fort towns over winding mountain switchbacks, this five-day private southern arc delivers maximum ocean time at honest value. Every coastal hop stays short and scenic — leaving your days open for reef snorkeling, mangrove boat glides, slow café mornings inside Galle Fort, and sunset swims in Mirissa.\n\nWith expressway routing back to Colombo on Day 04, you also experience the capital's serene temples and oceanfront promenade before flying out — all in your own private air-conditioned vehicle with zero rushed group itineraries.",
    "storyParagraphs": [
      "For travelers who prefer golden beaches, warm coastal breezes, and colonial fort towns over winding mountain switchbacks, this five-day private southern arc delivers maximum ocean time at honest value. Every coastal hop stays short and scenic — leaving your days open for reef snorkeling, mangrove boat glides, slow café mornings inside Galle Fort, and sunset swims in Mirissa.",
      "With expressway routing back to Colombo on Day 04, you also experience the capital's serene temples and oceanfront promenade before flying out — all in your own private air-conditioned vehicle with zero rushed group itineraries."
    ],
    "highlights": [
      "Glide through shaded mangrove tunnels on a Bentota or Madu River estuary boat ride.",
      "Snorkel clear reef shallows beside sea turtles at Hikkaduwa Marine Sanctuary (seasonal calm waters).",
      "Walk the 17th-century coral-stone ramparts, lighthouse, and heritage lanes of UNESCO Galle Dutch Fort.",
      "Unwind beside Mirissa's golden bay with optional seasonal blue-whale watching or Weligama beginner surfing.",
      "Conclude with Colombo's architectural landmarks and Galle Face Green sunset stroll."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Coastal Relaxation in Bentota",
        "drive": "CMB Airport → Bentota · ~1.75 hrs via Expressway · ~105 km",
        "stops": [
          "Bentota Beach",
          "Optional Bentota / Madu River Mangrove Safari"
        ],
        "meals": "At Leisure",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Bypass city traffic via the expressway and reach Bentota's quiet, golden stretch of sand in under two hours. Unwind by the waves or take a peaceful late-afternoon boat cruise beneath overhanging river mangroves."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Hikkaduwa Coral Reefs & UNESCO Galle Fort",
        "drive": "Bentota → Hikkaduwa → Galle · ~1.25 hrs · ~60 km",
        "stops": [
          "Kosgoda Sea-Turtle Conservation Hatchery",
          "Hikkaduwa Coral Reefs",
          "UNESCO Galle Fort Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Follow the palm-fringed coast south, stopping at an ethical turtle conservation project and Hikkaduwa's colorful shallow reefs for a swim or glass-bottom boat look. Arrive in Galle in time to wander the historic fort ramparts at sunset."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Golden Bays & Whale Waters of Mirissa",
        "drive": "Galle → Mirissa · ~50 mins · ~36 km",
        "stops": [
          "Weligama Stilt-Fishing Coast",
          "Mirissa Beach",
          "Coconut Tree Hill Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": "Early-morning ethical whale-watching cruise from Mirissa Harbour on Day 04 (Nov–Apr).",
        "desc": "Hop smoothly down the coast to Mirissa's crescent bay. Try a gentle surf lesson in neighboring Weligama, snorkel the sheltered rock cove, or linger barefoot at a beach café watching fishermen haul in the evening catch."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Mirissa Morning & Express Return to Colombo",
        "drive": "Mirissa → Colombo · ~2.5 hrs via Southern Expressway · ~150 km",
        "stops": [
          "Morning Beach Swim (or Whale Cruise)",
          "Southern Expressway",
          "Colombo Galle Face Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy a final southern morning by the turquoise water (or join a dawn whale-watching cruise) before taking the expressway north into Colombo. Stroll Galle Face Green at twilight and enjoy the capital's vibrant coastal dining."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Colombo Heritage Sweep & Airport Transfer",
        "drive": "Colombo → CMB Airport · ~45 mins · ~35 km",
        "stops": [
          "Gangaramaya Temple",
          "Independence Square",
          "Old Dutch Hospital",
          "CMB Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Explore Colombo's quiet temples and colonial courtyards according to your flight schedule before your private expressway drop-off at Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 5 days.",
      "4 nights well-located coastal and city boutique/value stays with daily breakfast (or chauffeur-only option).",
      "Airport pickup/drop-off, fuel, parking, and all Southern Expressway tolls.",
      "Daily bottled water, 24/7 Colombo WhatsApp support, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners, and personal beverages.",
      "Optional river boat charter, whale-watching cruise, snorkeling gear, or museum tickets.",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "What if we want to visit during May to September when south-coast seas are rougher for swimming?",
        "a": "While Galle Fort and Bentota's river lagoons remain lovely year-round, swimming and whale watching peak between November and April. For May–September beach swimming, ask us to point you toward our sunlit East Coast Tour Packages."
      },
      {
        "q": "Are stilt-fishermen photos mandatory paid stops along the Weligama coast?",
        "a": "Never — we tell you honestly upfront that roadside stilt fishermen often request a small photo tip, and we only pause if you would genuinely like to stop."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Easy Coastal Hops & Optional Water Activities",
    "approxDistanceKm": "~420 km total",
    "avgDailyDrive": "1–2.5 hrs on coastal transfer days",
    "suitability": [
      "Beach & Sun Lovers",
      "Friends & Couples",
      "Families (All Ages)",
      "Winter-Sun Short Breakers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Beachfront Seafood & Café Dining Flexible",
    "dietaryNote": "Southern coast surf cafés and Colombo restaurants excel at vegan bowls, vegetarian curries, fresh grilled seafood, halal dining, and gluten-free menus.",
    "ticketGuidance": "Southern Expressway tolls and private AC transfers are included. Beaches and Galle Fort are free; optional activities paid directly at cost: Bentota river safari (~USD 25–35/boat), Hikkaduwa snorkel gear (~USD 5–10), Weligama surf lesson (~USD 25–35), and seasonal Mirissa whale cruise (~USD 45–65 pp).",
    "packingNote": "Sun-drenched coastal climate (28–32 C; calmest seas Nov–Apr). Pack reef-safe sunscreen, rash guard/swimwear, polarized sunglasses, sunhat, flip-flops plus walking sandals for Galle Fort, and a light wrap for Colombo temples.",
    "hotelExamples": "Indicative stay style: Beachfront guesthouse or 3-star resort in Bentota (1n), boutique heritage inn near Galle Fort (1n), laid-back bay hotel in Mirissa (1n), and central city stay in Colombo (1n)"
  },
  {
    "slug": "sri-lanka-6-days-budget-tour",
    "title": "Sri Lanka 6 Days Budget Tour",
    "category": "budget",
    "categoryLabel": "Budget Value Tours",
    "type": "round",
    "days": 6,
    "nights": 5,
    "duration": "6 Days / 5 Nights",
    "badge": "BESTSELLER",
    "bestseller": true,
    "tagline": "The complete Sri Lanka sampler at smart private value — ancient Sigiriya, sacred Kandy, misty Nuwara Eliya tea estates, and UNESCO Galle Fort woven into six seamless days.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "Year-Round (Peak South Coast Sun Nov – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Balanced Island Loop · ~2.5–4.5 hrs on transfer days",
    "idealFor": "First-time visitors, couples & small families wanting all four Sri Lanka landscapes at smart value",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 295,
      "3-star": 520,
      "4-star": 760,
      "5-star": 1290
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/what-to-do/suggested-itineraries.webp",
    "gallery": [
      {
        "src": "assets/images/what-to-do/suggested-itineraries.webp",
        "alt": "Tailor-made Sri Lanka road journey winding through tropical hills"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "6 Days / 5 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Balanced Island Loop · ~2.5–4.5 hrs on transfer days",
      "bestSeason": "Year-Round (Peak South Coast Sun Nov – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Our most popular value circuit proves you don't need two weeks — or a five-star budget — to experience Sri Lanka's extraordinary geographic variety. In six thoughtfully sequenced days, you climb a fifth-century sky citadel in the Cultural Triangle, feel Kandy's evening temple drums, sip fresh single-origin tea among Nuwara Eliya's waterfalls, and watch Indian Ocean waves crash against 17th-century Galle Fort.\n\nTraveling exclusively in your own private air-conditioned car with a licensed Sri Lankan chauffeur-guide removes the friction of public transfers while keeping stays clean, charming, and transparently priced with zero forced tourist-shop detours.",
    "storyParagraphs": [
      "Our most popular value circuit proves you don't need two weeks — or a five-star budget — to experience Sri Lanka's extraordinary geographic variety. In six thoughtfully sequenced days, you climb a fifth-century sky citadel in the Cultural Triangle, feel Kandy's evening temple drums, sip fresh single-origin tea among Nuwara Eliya's waterfalls, and watch Indian Ocean waves crash against 17th-century Galle Fort.",
      "Traveling exclusively in your own private air-conditioned car with a licensed Sri Lankan chauffeur-guide removes the friction of public transfers while keeping stays clean, charming, and transparently priced with zero forced tourist-shop detours."
    ],
    "highlights": [
      "Easy coastal landing in Negombo followed by UNESCO Dambulla Caves and Sigiriya Lion Rock.",
      "Sacred evening temple rituals and Peradeniya Royal Botanical Gardens in historic Kandy.",
      "Misty Ramboda Waterfall and working Ceylon tea estate tasting in highland Nuwara Eliya.",
      "Golden sunset walks along the coral-stone ramparts and lighthouse of UNESCO Galle Fort.",
      "Direct Southern Expressway finish back to Colombo Airport with zero wasted travel hours."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Negombo Coastal Evening",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beach & Lagoon"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Land to a calm private greeting and unwind within twenty-five minutes at your welcoming Negombo beachfront guesthouse — ideal for resting after your flight before heading inland."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Dambulla Cave Temple & Sigiriya Lion Rock",
        "drive": "Negombo → Dambulla → Sigiriya · ~3.5 hrs · ~150 km",
        "stops": [
          "Dambulla Royal Cave Temple (UNESCO)",
          "Sigiriya Lion Rock Fortress or Pidurangala Rock"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Journey northeast into the ancient Cultural Triangle. Explore Dambulla's gilded rock caverns before climbing fifth-century Sigiriya (or neighboring Pidurangala Rock) as soft afternoon light illuminates the jungle horizon."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Ancient Plains to Sacred Royal Kandy",
        "drive": "Sigiriya → Kandy · ~2.5 hrs · ~90 km",
        "stops": [
          "Kandy Lake",
          "Peradeniya Botanical Gardens",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Drive smoothly south into Kandy's terraced hills, pausing amid giant royal palms at Peradeniya Gardens before stepping barefoot into the Temple of the Sacred Tooth Relic for the candlelit evening ceremony."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Waterfalls & Ceylon Tea Country in Nuwara Eliya",
        "drive": "Kandy → Nuwara Eliya · ~2.75 hrs · ~78 km",
        "stops": [
          "Ramboda Falls",
          "Working Ceylon Tea Factory",
          "Gregory Lake & Heritage Post Office"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Climb through cool mist past Ramboda Falls into Sri Lanka's high-grown tea heartland. Tour a working estate factory, taste crisp single-origin Ceylon tea, and stroll Nuwara Eliya's colonial town center and lakefront."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Highlands to Indian Ocean Ramparts at Galle Fort",
        "drive": "Nuwara Eliya → Galle · ~4.75–5 hrs via Ella/Southern Expressway · ~240 km",
        "stops": [
          "Scenic Highland Descent",
          "Ravana Falls Photo Pause",
          "UNESCO Galle Dutch Fort Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Pause en route at Udawalawe National Park for a 3-hour private wild elephant 4×4 safari.",
        "desc": "Descend from misty hills onto sunny southern plains and sweep straight into UNESCO-listed Galle Dutch Fort. Arrive with time to stroll the grass-lined sea ramparts from Flag Rock to the white lighthouse as the sun dips into the Indian Ocean."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Galle Fort Morning & Express Airport Departure",
        "drive": "Galle → CMB Airport · ~2.25 hrs via Southern Expressway · ~155 km",
        "stops": [
          "Pedlar Street & Maritime Heritage Walk",
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy a slow final morning over coffee inside Galle's cobbled lanes before gliding directly up the Southern Expressway to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 6 days.",
      "5 nights vetted boutique/value stays across Negombo, Sigiriya, Kandy, Nuwara Eliya & Galle with daily breakfast (or chauffeur-only option).",
      "CMB Airport transfers, fuel, parking, all expressway tolls, and chauffeur accommodation.",
      "Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners, and personal beverages.",
      "Attraction entrance fees (itemized transparently on your quote or pre-bundled on request).",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Can we swap Night 1 in Negombo for an overnight stay in Ella so we can ride the scenic train?",
        "a": "Yes! If your flight lands in the morning, we can head straight toward Sigiriya on Day 01 and add a dedicated overnight in Ella between Nuwara Eliya and Galle so you enjoy the famous highland train leg."
      },
      {
        "q": "Are the 3★ hotels clean and safe for families and solo female travelers?",
        "a": "Yes. We personally vet every 3★ guesthouse and boutique property for spotless rooms, dependable air conditioning/hot water, warm hosts, and safe neighborhoods."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Active Four-Region Highlights Loop",
    "approxDistanceKm": "~770 km total",
    "avgDailyDrive": "2.5–4.75 hrs on transfer days",
    "suitability": [
      "First-Time Visitors",
      "Value-Conscious Couples",
      "Small Families (8+)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) or Chauffeur-Only Optional",
    "dietaryNote": "Straightforward vegetarian, vegan, halal, and mild-spice international dining across every overnight hub from Negombo to Galle.",
    "ticketGuidance": "Private vehicle, fuel, and Southern Expressway tolls are included. Official site tickets paid at cost or bundled: Sigiriya (~USD 35; Pidurangala alternative ~USD 4), Dambulla (~USD 10), Temple of the Tooth (~USD 10), and Peradeniya (~USD 12). Galle Fort and Nuwara Eliya tea viewpoints are free.",
    "packingNote": "Covers all four Sri Lankan climate zones: warm coasts (31 C), dry plains (34 C), and cool Nuwara Eliya nights (12–18 C). Pack trainers for rock stairs, warm highland sweater, light rain shell, swimwear, and temple-appropriate cover-ups.",
    "hotelExamples": "Indicative stay style: Coastal guesthouse in Negombo (1n), garden eco-lodge in Sigiriya/Habarana (1n), heritage hillside stay in Kandy (1n), highland bungalow hotel in Nuwara Eliya (1n), and boutique fort/coastal inn in Galle (1n)"
  },
  {
    "slug": "5-days-ramayana-tour",
    "title": "5 Days Ramayana Tour",
    "category": "ramayana",
    "categoryLabel": "Ramayana Trail Tours",
    "type": "round",
    "days": 5,
    "nights": 4,
    "duration": "5 Days / 4 Nights",
    "badge": "SACRED TRAIL",
    "bestseller": false,
    "tagline": "A serene five-day private pilgrimage connecting Sri Lanka's revered western and misty highland Ramayana sanctuaries — gently paced around temple pooja timings for families and elders.",
    "startEnd": "CMB Airport or Colombo Arrival & Departure",
    "bestSeason": "Year-Round (Crispest Highland Skies Dec – Apr & Jul – Aug)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Gentle & Elder-Friendly · ~2.5–3.5 hrs on transfer days",
    "idealFor": "Pilgrims, multi-generational families & elders seeking the core Ramayana circuit",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 265,
      "3-star": 465,
      "4-star": 675,
      "5-star": 1120
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/seetha-amman-temple.webp",
    "gallery": [
      {
        "src": "assets/images/tours/seetha-amman-temple.webp",
        "alt": "Seetha Amman Temple beside the mountain stream at Seetha Eliya, Nuwara Eliya"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
        "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
      },
      {
        "src": "assets/images/what-to-do/pilgrimage.webp",
        "alt": "Revered Sri Lankan temple sanctuary framed by highland mist"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      }
    ],
    "atAGlance": {
      "duration": "5 Days / 4 Nights",
      "startEnd": "CMB Airport or Colombo Arrival & Departure",
      "pace": "Gentle & Elder-Friendly · ~2.5–3.5 hrs on transfer days",
      "bestSeason": "Year-Round (Crispest Highland Skies Dec – Apr & Jul – Aug)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Across Sri Lanka's misty mountains and ancient coastal towns, living shrines preserve chapters of the Ramayana epic in daily prayer, fragrant camphor, and centuries-old oral heritage. This focused five-day private pilgrimage brings together the essential highland and western sanctuaries — from Munneswaram and Manavari along the northwest coast to Sri Bhakta Hanuman in Ramboda, Seetha Amman Temple in Nuwara Eliya, Divurumpola, and Colombo's Vibhishana shrine at Kelaniya.\n\nThoughtfully designed for multi-generational families and senior pilgrims, every day balances sacred darshan with comfortable AC highway travel, ample rest intervals, and pure vegetarian or Satvik dining arrangements whenever requested — with zero commercial detours.",
    "storyParagraphs": [
      "Across Sri Lanka's misty mountains and ancient coastal towns, living shrines preserve chapters of the Ramayana epic in daily prayer, fragrant camphor, and centuries-old oral heritage. This focused five-day private pilgrimage brings together the essential highland and western sanctuaries — from Munneswaram and Manavari along the northwest coast to Sri Bhakta Hanuman in Ramboda, Seetha Amman Temple in Nuwara Eliya, Divurumpola, and Colombo's Vibhishana shrine at Kelaniya.",
      "Thoughtfully designed for multi-generational families and senior pilgrims, every day balances sacred darshan with comfortable AC highway travel, ample rest intervals, and pure vegetarian or Satvik dining arrangements whenever requested — with zero commercial detours."
    ],
    "highlights": [
      "Offer prayers at ancient Munneswaram Temple and Manavari Temple (housing the first Ramalingam).",
      "Visit the peaceful hillside Sri Bhakta Hanuman Temple in Ramboda overlooking the Kotmale Valley.",
      "Experience darshan beside the stream at Seetha Amman Kovil and nearby Ashok Vatika (Hakgala Gardens) in Nuwara Eliya.",
      "Pause in quiet reverence at Divurumpola (the sacred Agni Pariksha site) and Ravana Falls near Ella.",
      "Conclude with Kelaniya Raja Maha Vihara (Vibhishana Shrine) and Panchamuga Anjaneyar Temple in Colombo."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome, Munneswaram & Manavari to Royal Kandy",
        "drive": "CMB Airport → Chilaw (Munneswaram/Manavari) → Kandy · ~4.25 hrs · ~170 km",
        "stops": [
          "Munneswaram Temple",
          "Manavari Temple",
          "Scenic Drive to Kandy"
        ],
        "meals": "Pure Vegetarian Meal Stops Available on Request",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Meet your courteous local chauffeur-guide at CMB Airport and travel north to Chilaw for quiet morning darshan at Munneswaram Shiva Temple and nearby Manavari Temple, venerated as the site where Lord Rama installed his first Shiva Lingam. Continue inland through green coconut valleys to rest overnight in Kandy."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Kandy Sacred Heritage & Ramboda Hanuman to Nuwara Eliya",
        "drive": "Kandy → Ramboda → Nuwara Eliya · ~3 hrs · ~80 km",
        "stops": [
          "Temple of the Sacred Tooth Relic",
          "Sri Bhakta Hanuman Temple (Ramboda)",
          "Gayatri Peedam"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Begin with a respectful morning visit to Kandy's Temple of the Sacred Tooth Relic before ascending into the cool hills of Ramboda for darshan at Sri Bhakta Hanuman Temple, managed by the Chinmaya Mission. Arrive in misty Nuwara Eliya and pause for evening prayers at Gayatri Peedam."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Seetha Amman Temple, Ashok Vatika & Divurumpola to Ella",
        "drive": "Nuwara Eliya → Hakgala → Welimada → Ella · ~2.5 hrs · ~65 km",
        "stops": [
          "Seetha Amman Kovil (Seetha Eliya)",
          "Ashok Vatika (Hakgala)",
          "Divurumpola Temple",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Gentle short walk to Ella's viewpoints or an evening Ayurvedic foot-relaxation ritual for senior guests.",
        "desc": "Spend an unhurried morning at Seetha Amman Temple beside the clear mountain stream believed to have comforted Devi Sita, followed by nearby Hakgala Botanical Gardens (traditionally linked with Ashok Vatika). Continue to tranquil Divurumpola under its sacred Bodhi tree before descending toward Ella past cascading Ravana Falls."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Ella Highlands to Colombo Sacred Shrines",
        "drive": "Ella → Colombo · ~5 hrs via Southern Expressway · ~235 km",
        "stops": [
          "Ravana Cave Exterior View",
          "Panchamuga Anjaneyar Temple (Kalubowila)",
          "Colombo"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "After a calm highland breakfast, glide south and west via expressway into Colombo. Attend evening aarti at Sri Panchamuga Anjaneyar Temple — celebrated for its five-faced Hanuman sanctum and chariot festival — before retiring comfortably in the capital."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Kelaniya Vibhishana Shrine & Airport Farewell",
        "drive": "Colombo → Kelaniya → CMB Airport · ~1.25 hrs · ~42 km",
        "stops": [
          "Kelaniya Raja Maha Vihara (Vibhishana Shrine)",
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Visit historic Kelaniya Raja Maha Vihara on the Kelani riverbank, revered for its shrine to King Vibhishana and magnificent Buddhist murals, before a smooth, timely transfer to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and respectful English-speaking chauffeur-guide familiar with temple pooja timings (Tamil/Hindi-speaking guide available on request).",
      "4 nights clean, elder-friendly 3★, 4★, or 5★ accommodations with daily breakfast (pure vegetarian breakfast noted in advance).",
      "Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur lodging.",
      "Curated pure-vegetarian / South Indian restaurant recommendations at every hub.",
      "Daily chilled bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners (pure-veg half-board available on request), and personal temple offerings/archana fees.",
      "Entrance tickets to optional non-shrine botanical or heritage sites (e.g., Hakgala Gardens, Temple of the Tooth).",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "What is the dress code for Ramayana temples in Sri Lanka?",
        "a": "Modest, respectful attire covering shoulders and legs below the knees is required at both Hindu kovils and Buddhist viharas (traditional Indian wear or light linen trousers/long skirts are ideal). Footwear and hats are removed before entering temple grounds; bring thin socks for warm stone courtyards."
      },
      {
        "q": "Can you guarantee pure vegetarian or Jain meals along the route?",
        "a": "Yes. We coordinate pure-vegetarian breakfast options with every hotel and guide you to trusted pure-vegetarian South Indian and Sri Lankan eateries across Colombo, Kandy, Nuwara Eliya, and Ella."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Elder-Friendly with Gentle Shrine Steps",
    "approxDistanceKm": "~630 km total",
    "avgDailyDrive": "2.5–4.5 hrs on transfer days (paced with regular rest stops)",
    "suitability": [
      "Ramayana Pilgrims",
      "Multi-Generational Families",
      "Senior Travelers",
      "Indian & Diaspora Groups"
    ],
    "mealBasis": "Daily Breakfast (BB · Pure Vegetarian Noted) · Pure-Veg Half-Board Optional",
    "dietaryNote": "Dedicated pure-vegetarian, South/North Indian, and Jain/Sattvic (no onion/garlic) meal planning with vetted restaurants and advance hotel kitchen briefings throughout.",
    "ticketGuidance": "Core Ramayana kovils (Munneswaram, Manavari, Ramboda Hanuman, Seetha Amman, Divurumpola, Kelaniya, Panchamuga Anjaneyar) have free entry (only voluntary archana/pooja offerings apply). Optional non-shrine tickets paid at cost: Hakgala Botanical Gardens (~USD 12 foreign adult) and Temple of the Tooth (~USD 8 SAARC / ~USD 10 foreign).",
    "packingNote": "Warm lowlands (30 C) to cool Nuwara Eliya hills (12–18 C). Pack traditional or modest temple attire (shoulders/knees covered), easy slip-on sandals plus socks for stone courtyards, a warm shawl or sweater for Ramboda/Nuwara Eliya mornings, and a compact umbrella.",
    "hotelExamples": "Indicative stay style: Clean, elder-friendly hotel with elevator/ground-floor access in Kandy (1n), cozy heated highland hotel in Nuwara Eliya (1n), serene mountain-view stay in Ella (1n), and central city hotel in Colombo (1n)"
  },
  {
    "slug": "7-days-ramayana-tour",
    "title": "7 Days Ramayana Tour",
    "category": "ramayana",
    "categoryLabel": "Ramayana Trail Tours",
    "type": "round",
    "days": 7,
    "nights": 6,
    "duration": "7 Days / 6 Nights",
    "badge": "BESTSELLER",
    "bestseller": true,
    "tagline": "An unhurried seven-day Ramayana pilgrimage adding restful coastal landing in Negombo, southern coastal shrines at Seenigama and Rumassala, and serene highland temples.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "Year-Round (Sunniest South & Hills Dec – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Unhurried & Senior-Friendly · ~2.5–3.5 hrs on transfer days",
    "idealFor": "Families, senior pilgrims & spiritual travelers wanting unhurried pooja timings",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 365,
      "3-star": 650,
      "4-star": 960,
      "5-star": 1640
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/ravana-falls-ella.webp",
    "gallery": [
      {
        "src": "assets/images/tours/ravana-falls-ella.webp",
        "alt": "Ravana Falls cascading through forested rock pools near Ella"
      },
      {
        "src": "assets/images/tours/seetha-amman-temple.webp",
        "alt": "Seetha Amman Temple beside the mountain stream at Seetha Eliya, Nuwara Eliya"
      },
      {
        "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
        "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
      },
      {
        "src": "assets/images/tours/nine-arch-bridge-train.webp",
        "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Colombo",
        "destId": "colombo"
      }
    ],
    "atAGlance": {
      "duration": "7 Days / 6 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Unhurried & Senior-Friendly · ~2.5–3.5 hrs on transfer days",
      "bestSeason": "Year-Round (Sunniest South & Hills Dec – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Adding two extra days transforms the core Ramayana pilgrimage into a deeply restorative journey. Instead of rushing straight from your flight to distant shrines, you begin with a peaceful coastal night in Negombo before visiting Munneswaram and Manavari fresh the next morning — then moving gracefully into Kandy, Ramboda, Nuwara Eliya, and Ella at a truly senior-friendly pace.\n\nThis seven-day route also extends southward to Sri Lanka's dramatic southern coastline, visiting Kataragama's revered riverside precinct (optional add-on), Rumassala's Sanjeevani hill overlooking Galle Bay, and Colombo's ancient Kelaniya and Panchamuga Anjaneyar shrines.",
    "storyParagraphs": [
      "Adding two extra days transforms the core Ramayana pilgrimage into a deeply restorative journey. Instead of rushing straight from your flight to distant shrines, you begin with a peaceful coastal night in Negombo before visiting Munneswaram and Manavari fresh the next morning — then moving gracefully into Kandy, Ramboda, Nuwara Eliya, and Ella at a truly senior-friendly pace.",
      "This seven-day route also extends southward to Sri Lanka's dramatic southern coastline, visiting Kataragama's revered riverside precinct (optional add-on), Rumassala's Sanjeevani hill overlooking Galle Bay, and Colombo's ancient Kelaniya and Panchamuga Anjaneyar shrines."
    ],
    "highlights": [
      "Restful arrival night in Negombo just 25 minutes from CMB Airport before beginning temple visits.",
      "Revered morning darshan at Munneswaram Shiva Temple and Manavari Ramalingam shrine.",
      "Two unhurried highland nights in cool Nuwara Eliya covering Ramboda Hanuman, Gayatri Peedam, Seetha Amman Kovil, and Ashok Vatika.",
      "Sacred Divurumpola, Ravana Falls, and peaceful mountain vistas in Ella.",
      "Southern coastal Ramayana legends at Rumassala (Sanjeevani Hill) and Colombo's Kelaniya & Panchamuga Anjaneyar temples."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Calm Coastal Arrival in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beachfront Check-In"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Arrive smoothly and check into your comfortable Negombo stay within half an hour. Rest after your flight and enjoy a calm evening by the Indian Ocean before beginning your pilgrimage refreshed."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Munneswaram & Manavari Temples to Royal Kandy",
        "drive": "Negombo → Chilaw → Kandy · ~4 hrs · ~165 km",
        "stops": [
          "Munneswaram Temple",
          "Manavari Temple",
          "Kandy Lake Evening"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Visit ancient Munneswaram and Manavari temples during peaceful morning pooja hours, then travel inland through lush valleys to Kandy. Attend evening ceremonies at the Temple of the Sacred Tooth Relic at your own gentle pace."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Kandy Foothills & Ramboda Hanuman to Nuwara Eliya",
        "drive": "Kandy → Ramboda → Nuwara Eliya · ~3 hrs · ~80 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens (optional)",
          "Sri Bhakta Hanuman Temple",
          "Ramboda Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Stroll Peradeniya's shaded avenues before ascending into emerald tea hills to pay respects at Ramboda's Sri Bhakta Hanuman Temple overlooking the valley. Settle into cool, misty Nuwara Eliya for two restful nights."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Seetha Amman Temple, Ashok Vatika & Gayatri Peedam",
        "drive": "Local Nuwara Eliya Shrine Circuit · ~45 mins total",
        "stops": [
          "Seetha Amman Kovil",
          "Hakgala Gardens (Ashok Vatika)",
          "Gayatri Peedam",
          "Gregory Lake"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "With no hotel checkout today, linger quietly at Seetha Amman Temple beside the mountain stream and admire Hakgala's cloud-forest gardens. Spend the afternoon at Gayatri Peedam and enjoy a peaceful lakeside walk or warm Ceylon tea."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Divurumpola & Ravana Falls to Mountain Ella",
        "drive": "Nuwara Eliya → Welimada → Ella · ~2.5 hrs · ~65 km",
        "stops": [
          "Divurumpola Sacred Site",
          "Nine Arch Bridge View",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Scenic short highland rail ride from Nanu Oya to Ella while your luggage goes privately by car.",
        "desc": "Pause in stillness at Divurumpola Temple, venerated in local tradition as the Agni Pariksha site, before arriving in breezy Ella to view the stone Nine Arch Bridge and cascading Ravana Falls."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Rumassala Sanjeevani Hill & Express Drive to Colombo",
        "drive": "Ella → Galle (Rumassala) → Colombo · ~5.5 hrs via Southern Expressway · ~295 km",
        "stops": [
          "Rumassala Hill & Japanese Peace Pagoda (Sanjeevani Legend)",
          "Galle Fort Brief Walk",
          "Colombo"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Descend to the southern coast to visit verdant Rumassala headland — associated in Sri Lankan folklore with rare medicinal herbs dropped from Hanuman's Sanjeevani peak — before cruising swiftly up the Southern Expressway to Colombo."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Kelaniya, Panchamuga Anjaneyar & Airport Farewell",
        "drive": "Colombo → Kelaniya → CMB Airport · ~1.5 hrs · ~48 km",
        "stops": [
          "Sri Panchamuga Anjaneyar Temple",
          "Kelaniya Raja Maha Vihara (Vibhishana Shrine)",
          "CMB Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Complete your spiritual circuit with morning darshan at Panchamuga Anjaneyar Temple and ancient Kelaniya Vihara before your private transfer to Colombo Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide (Tamil/Hindi-speaking guide available on request).",
      "6 nights comfortable, elder-friendly accommodations in your chosen tier with daily breakfast.",
      "CMB Airport transfers, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Pure-vegetarian / Satvik restaurant coordination across every stop.",
      "Daily bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners (pure-veg half-board upgrade available), and personal temple offerings.",
      "Optional non-shrine monument/garden entrance fees and voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Is the walk up to Ravana Cave mandatory for older family members?",
        "a": "Not at all — Ravana Cave involves steep, uneven hillside steps, so we treat it strictly as an optional climb for fit travelers while elders enjoy scenic Ravana Falls and tranquil Divurumpola with easy access."
      },
      {
        "q": "Can we include Kataragama Temple on Day 05 or 06?",
        "a": "Yes — we can easily adjust Night 5 to stay near Kataragama so your family can experience the deeply atmospheric evening pooja at Ruhunu Maha Kataragama Devalaya."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Unhurried & Senior-Friendly Shrine Pacing",
    "approxDistanceKm": "~720 km total",
    "avgDailyDrive": "2.5–4 hrs most days (1 expressway day from Ella via Galle to Colombo)",
    "suitability": [
      "Senior Pilgrims",
      "Multi-Generational Families",
      "Spiritual Travelers",
      "Indian & Diaspora Families"
    ],
    "mealBasis": "Daily Breakfast (BB · Pure Vegetarian Noted) · Pure-Veg Half-Board Optional",
    "dietaryNote": "Full pure-vegetarian, South Indian, and Jain/Sattvic dietary coordination across Negombo, Kandy, Nuwara Eliya, Ella, and Colombo with advance hotel briefings.",
    "ticketGuidance": "All primary Ramayana shrines (Munneswaram, Manavari, Ramboda Hanuman, Gayatri Peedam, Seetha Amman, Divurumpola, Rumassala, Kelaniya) welcome pilgrims free of charge (voluntary temple offerings/archana only). Optional botanical or heritage entries (Hakgala Gardens ~USD 12, Temple of the Tooth ~USD 8–10) are paid at cost.",
    "packingNote": "Comfortable pace across coast and 1,868 m tea hills. Bring modest cottons for warm coastal kovils, a warm fleece or wool shawl for two cool Nuwara Eliya nights (12–17 C), easy slip-on footwear with socks, and a folding umbrella.",
    "hotelExamples": "Indicative stay style: Restful airport-adjacent coastal hotel in Negombo (1n), accessible hillside hotel in Kandy (1n), heritage highland hotel in Nuwara Eliya (2n), scenic mountain retreat in Ella (1n), and central Colombo hotel (1n)"
  },
  {
    "slug": "8-days-ramayana-tour",
    "title": "8 Days Ramayana Tour",
    "category": "ramayana",
    "categoryLabel": "Ramayana Trail Tours",
    "type": "round",
    "days": 8,
    "nights": 7,
    "duration": "8 Days / 7 Nights",
    "badge": "EAST & HIGHLANDS",
    "bestseller": false,
    "tagline": "Pair the dramatic clifftop Thirukoneswaram Kovil and Shankari Devi Shakti Peetham in Trincomalee with Sigiriya's ancient plateau and every sacred highland Ramayana sanctuary.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "Year-Round (Sunniest Trincomalee Coast Feb – Sep)",
    "seasonKeys": [
      "may-sep",
      "year-round"
    ],
    "pace": "Balanced Pilgrimage Loop · ~3–4.5 hrs on transfer days",
    "idealFor": "Pilgrims prioritizing Thirukoneswaram Shakti Peetham alongside highland Ramayana sites",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 410,
      "3-star": 740,
      "4-star": 1090,
      "5-star": 1880
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/koneswaram-temple-trincomalee.webp",
    "gallery": [
      {
        "src": "assets/images/tours/koneswaram-temple-trincomalee.webp",
        "alt": "Thirukoneswaram Kovil perched on Swami Rock cliff overlooking Trincomalee Bay"
      },
      {
        "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
        "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
      },
      {
        "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
        "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Trincomalee",
        "destId": "trincomalee"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      }
    ],
    "atAGlance": {
      "duration": "8 Days / 7 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Balanced Pilgrimage Loop · ~3–4.5 hrs on transfer days",
      "bestSeason": "Year-Round (Sunniest Trincomalee Coast Feb – Sep)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "For pilgrims who wish to stand atop Swami Rock in Trincomalee — where dramatic cliffs plunge into the turquoise Indian Ocean beneath the gilded spires of Thirukoneswaram Kovil — this eight-day private journey weaves the sacred northeast coast seamlessly with Sri Lanka's Cultural Triangle and misty hill-country shrines.\n\nFrom Munneswaram and Manavari across to Trincomalee's Shankari Devi Shakti Peetham and Kanniya hot springs, southward via Sigiriya and royal Kandy into Ramboda, Seetha Amman Kovil, and Ella, every driving leg stays balanced while respecting temple opening times and serene prayer rhythms.",
    "storyParagraphs": [
      "For pilgrims who wish to stand atop Swami Rock in Trincomalee — where dramatic cliffs plunge into the turquoise Indian Ocean beneath the gilded spires of Thirukoneswaram Kovil — this eight-day private journey weaves the sacred northeast coast seamlessly with Sri Lanka's Cultural Triangle and misty hill-country shrines.",
      "From Munneswaram and Manavari across to Trincomalee's Shankari Devi Shakti Peetham and Kanniya hot springs, southward via Sigiriya and royal Kandy into Ramboda, Seetha Amman Kovil, and Ella, every driving leg stays balanced while respecting temple opening times and serene prayer rhythms."
    ],
    "highlights": [
      "Offer prayers at clifftop Thirukoneswaram Temple & Shankari Devi Shakti Peetham overlooking Trincomalee Bay.",
      "Visit the historic Kanniya Hot Wells and enjoy calm coastal views along Nilaveli's white sands.",
      "Combine UNESCO Sigiriya Lion Rock & Dambulla Cave Temple with sacred Matale and Kandy heritage.",
      "Experience darshan at Sri Bhakta Hanuman (Ramboda), Gayatri Peedam, Seetha Amman Kovil, and Ashok Vatika.",
      "Conclude via tranquil Divurumpola, Ella's Ravana Falls, and Colombo's Kelaniya Vibhishana shrine."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Restful Evening in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beach Check-In"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Land gently into Sri Lanka with a swift private transfer to Negombo, allowing everyone to rest comfortably ahead of the sacred northeast journey."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Munneswaram & Manavari to Sunlit Trincomalee",
        "drive": "Negombo → Chilaw → Trincomalee · ~5 hrs · ~255 km",
        "stops": [
          "Munneswaram Shiva Temple",
          "Manavari Temple",
          "Trincomalee Coastal Check-In"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Morning darshan at ancient Munneswaram and Manavari before crossing the peaceful northern plains into Trincomalee. Unwind by the eastern sea as gentle ocean breezes welcome you."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Thirukoneswaram Shakti Peetham & Kanniya Hot Wells to Sigiriya",
        "drive": "Trincomalee → Sigiriya · ~2.25 hrs · ~100 km",
        "stops": [
          "Thirukoneswaram Kovil & Shankari Devi Shakti Peetham",
          "Ravana's Cleft",
          "Kanniya Seven Hot Wells"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Begin early atop Swami Rock inside Fort Frederick to attend morning pooja at clifftop Thirukoneswaram Kovil and the adjacent Shankari Devi Shakti Peetham, accompanied by gentle spotted deer wandering the headland. After visiting the historic Kanniya Hot Wells, drive inland to tranquil Sigiriya."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Sigiriya Heritage & Royal Kandy",
        "drive": "Sigiriya → Dambulla → Kandy · ~2.75 hrs · ~95 km",
        "stops": [
          "Sigiriya Lion Rock (optional climb or moat view)",
          "Dambulla Cave Temple",
          "Kandy Temple of the Tooth"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Explore ancient Sigiriya (either climbing the fortress or admiring its dramatic silhouette from the royal water gardens) and Dambulla's gilded cave temples before ascending into Kandy for evening temple ceremonies."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Ramboda Hanuman & Tea Hills to Nuwara Eliya",
        "drive": "Kandy → Ramboda → Nuwara Eliya · ~3 hrs · ~80 km",
        "stops": [
          "Sri Bhakta Hanuman Temple (Ramboda)",
          "Ramboda Falls",
          "Gayatri Peedam"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Climb into crisp highland air for serene prayers at Ramboda's Sri Bhakta Hanuman Temple, pause beside Ramboda Falls, and settle into colonial Nuwara Eliya for evening darshan at Gayatri Peedam."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Seetha Amman Kovil, Ashok Vatika & Divurumpola to Ella",
        "drive": "Nuwara Eliya → Welimada → Ella · ~2.5 hrs · ~65 km",
        "stops": [
          "Seetha Amman Kovil",
          "Hakgala Gardens (Ashok Vatika)",
          "Divurumpola",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Spend unhurried time in prayer at Seetha Amman Temple beside the clear mountain stream and stroll nearby Hakgala Gardens. Continue via sacred Divurumpola to your hillside retreat in Ella overlooking the valley."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Ella to Colombo Shrines (Panchamuga Anjaneyar)",
        "drive": "Ella → Colombo · ~5 hrs via Southern Expressway · ~235 km",
        "stops": [
          "Scenic Highland Descent",
          "Sri Panchamuga Anjaneyar Temple",
          "Colombo"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Descend onto the Southern Expressway for a smooth drive back to Colombo, arriving in time for evening aarti at Sri Panchamuga Anjaneyar Temple and a relaxed final dinner."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Kelaniya Vibhishana Shrine & Airport Departure",
        "drive": "Colombo → Kelaniya → CMB Airport · ~1.25 hrs · ~42 km",
        "stops": [
          "Kelaniya Raja Maha Vihara (Vibhishana Shrine)",
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Offer closing prayers at Kelaniya's revered riverside sanctuary before your seamless private transfer to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide (Tamil/Hindi guide available on request).",
      "7 nights carefully selected hotels across Negombo, Trincomalee, Sigiriya, Kandy, Nuwara Eliya, Ella & Colombo with daily breakfast.",
      "CMB Airport transfers, fuel, parking, expressway tolls, and chauffeur lodging.",
      "Pure-vegetarian meal guidance at every regional stop.",
      "Daily chilled bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners (pure-veg half-board available on request), and temple archana/pooja offerings.",
      "Optional UNESCO monument tickets (Sigiriya, Dambulla, Temple of the Tooth) and voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "What are the pooja timings at Thirukoneswaram Kovil in Trincomalee?",
        "a": "Thirukoneswaram typically welcomes devotees from early morning (~06:00–13:00) and late afternoon (~16:00–20:00), with midday closure in between. We time your morning visit on Day 03 comfortably for crisp sea air and serene morning rituals."
      },
      {
        "q": "Does Trincomalee stay pleasant year-round for temple visits?",
        "a": "Yes — Thirukoneswaram Temple is open year-round. Coastal sunshine and calm blue seas peak from February through September, while brief northeast showers occur mainly in November–December."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Balanced Pilgrimage with Optional Rock Climb",
    "approxDistanceKm": "~940 km total",
    "avgDailyDrive": "2.5–4.5 hrs on transfer days",
    "suitability": [
      "Devoted Ramayana Pilgrims",
      "Families (6+)",
      "Active Seniors",
      "Heritage & Spiritual Travelers"
    ],
    "mealBasis": "Daily Breakfast (BB · Pure Vegetarian Noted) · Pure-Veg Half-Board Optional",
    "dietaryNote": "Pure vegetarian and authentic Tamil/South Indian vegetarian kitchens are abundant in Trincomalee, Kandy, Nuwara Eliya, and Colombo; Jain requests pre-arranged with hotels.",
    "ticketGuidance": "Major kovils — Munneswaram, clifftop Thirukoneswaram Shakti Peetham, Ramboda Hanuman, Seetha Amman, Divurumpola, Kelaniya — are free entry (voluntary pooja offerings only). Optional UNESCO entries paid at cost (SAARC 50% discount applies at CCF sites): Sigiriya (~USD 35 foreign / ~USD 18 SAARC) and Dambulla (~USD 10); Kanniya Hot Wells nominal entry (~USD 1).",
    "packingNote": "Hot, sunny eastern coast in Trincomalee (31–34 C) contrasting with cool Nuwara Eliya evenings (12–18 C). Pack breathable modest temple attire, sunhat, slip-on sandals with socks, trainers if climbing Sigiriya, and a warm highland layer.",
    "hotelExamples": "Indicative stay style: Coastal hotel in Negombo (1n), beachfront resort in Trincomalee/Nilaveli (1n), tranquil garden lodge in Sigiriya/Habarana (1n), hillside hotel in Kandy (1n), colonial highland stay in Nuwara Eliya (1n), valley hotel in Ella (1n), and central Colombo hotel (1n)"
  },
  {
    "slug": "11-days-ramayana-tour",
    "title": "11 Days Ramayana Tour",
    "category": "ramayana",
    "categoryLabel": "Ramayana Trail Tours",
    "type": "round",
    "days": 11,
    "nights": 10,
    "duration": "11 Days / 10 Nights",
    "badge": "COMPLETE CIRCUIT",
    "bestseller": false,
    "tagline": "The complete, unhurried island-wide Ramayana pilgrimage — from Mannar's sacred Thiruketheeswaram and Ram Setu sands to Trincomalee's Shakti Peetham, ancient Anuradhapura, and misty highland shrines.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "February – September (Driest North & East) · Year-Round Sacred Travel",
    "seasonKeys": [
      "may-sep",
      "year-round"
    ],
    "pace": "Balanced Island-Wide Pilgrimage · ~3–4 hrs on transfer days",
    "idealFor": "Devoted pilgrims, multi-generational families & spiritual groups seeking every major Sri Lankan Ramayana shrine",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 540,
      "3-star": 990,
      "4-star": 1480,
      "5-star": 2490
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/munneswaram-temple.webp",
    "gallery": [
      {
        "src": "assets/images/tours/munneswaram-temple.webp",
        "alt": "Sacred Dravidian gopuram and courtyard of Munneswaram Temple near Chilaw"
      },
      {
        "src": "assets/images/sltda/mannar.webp",
        "alt": "Windswept coastal sandbars and historic island causeway of Mannar"
      },
      {
        "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
        "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
      },
      {
        "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
        "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Mannar",
        "destId": "mannar"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Trincomalee",
        "destId": "trincomalee"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Colombo",
        "destId": "colombo"
      }
    ],
    "atAGlance": {
      "duration": "11 Days / 10 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Balanced Island-Wide Pilgrimage · ~3–4 hrs on transfer days",
      "bestSeason": "February – September (Driest North & East) · Year-Round Sacred Travel",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Designed for devotees who wish to experience Sri Lanka's fullest sacred geography without ever feeling hurried, this eleven-day private pilgrimage reaches all the way to the wind-swept northwest peninsula of Mannar — home to revered Pancha Ishwaram shrine Thiruketheeswaram and the slender sandbars of Talaimannar facing India's Rameswaram across Ram Setu (Adam's Bridge).\n\nFrom Mannar, your private journey sweeps gracefully through UNESCO sacred Anuradhapura, clifftop Thirukoneswaram in Trincomalee, royal Kandy, Ramboda Hanuman, Seetha Amman Kovil, Divurumpola, Kataragama (optional southern extension), and Colombo's Kelaniya sanctuary. Every drive is thoughtfully spaced for comfort, reflection, and authentic pure-vegetarian hospitality.",
    "storyParagraphs": [
      "Designed for devotees who wish to experience Sri Lanka's fullest sacred geography without ever feeling hurried, this eleven-day private pilgrimage reaches all the way to the wind-swept northwest peninsula of Mannar — home to revered Pancha Ishwaram shrine Thiruketheeswaram and the slender sandbars of Talaimannar facing India's Rameswaram across Ram Setu (Adam's Bridge).",
      "From Mannar, your private journey sweeps gracefully through UNESCO sacred Anuradhapura, clifftop Thirukoneswaram in Trincomalee, royal Kandy, Ramboda Hanuman, Seetha Amman Kovil, Divurumpola, Kataragama (optional southern extension), and Colombo's Kelaniya sanctuary. Every drive is thoughtfully spaced for comfort, reflection, and authentic pure-vegetarian hospitality."
    ],
    "highlights": [
      "Visit ancient Thiruketheeswaram Kovil and stand at Talaimannar Point overlooking the sand shoals of Ram Setu (Adam's Bridge).",
      "Offer quiet reverence at Munneswaram, Manavari, and the sacred Jaya Sri Maha Bodhi tree in UNESCO Anuradhapura.",
      "Attend morning pooja at clifftop Thirukoneswaram Kovil & Shankari Devi Shakti Peetham in Trincomalee.",
      "Explore Sri Bhakta Hanuman (Ramboda), Gayatri Peedam, Seetha Amman Kovil, Ashok Vatika, and Divurumpola.",
      "Close the sacred circle at Sri Panchamuga Anjaneyar Temple and Kelaniya Raja Maha Vihara in Colombo."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Calm Arrival in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Coastal Retreat"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Arrive smoothly to a warm welcome and unwind beside Negombo's lagoon before setting off northward on Sri Lanka's most complete Ramayana pilgrimage."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Munneswaram & Manavari North to Mannar Island",
        "drive": "Negombo → Chilaw → Mannar · ~5 hrs · ~275 km",
        "stops": [
          "Munneswaram Temple",
          "Manavari Ramalingam Temple",
          "Giant Baobab Tree of Mannar"
        ],
        "meals": "Breakfast",
        "overnight": "Mannar",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Offer morning prayers at Munneswaram and Manavari before journeying up the quiet northwest coast across the causeway onto serene Mannar Island, dotted with ancient baobabs and gentle sea breezes."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Thiruketheeswaram Kovil & Talaimannar (Ram Setu) to Anuradhapura",
        "drive": "Mannar → Talaimannar → Anuradhapura · ~3 hrs · ~140 km",
        "stops": [
          "Thiruketheeswaram Temple (Pancha Ishwaram)",
          "Talaimannar Pier & Adam's Bridge View",
          "Anuradhapura"
        ],
        "meals": "Breakfast",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Attend crisp morning darshan at Thiruketheeswaram — one of Sri Lanka's five ancient Ishwaram Shiva sanctuaries — then travel to the western tip of Talaimannar overlooking the shimmering sandbars of Ram Setu stretching toward Rameswaram. Continue inland to sacred Anuradhapura."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Sacred Anuradhapura to Coastal Trincomalee",
        "drive": "Anuradhapura → Trincomalee · ~2.25 hrs · ~105 km",
        "stops": [
          "Jaya Sri Maha Bodhi",
          "Ruwanwelisaya Stupa",
          "Trincomalee Bay"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Walk softly beneath the 2,300-year-old Jaya Sri Maha Bodhi tree and towering white stupas of UNESCO Anuradhapura before gliding east to the turquoise waters of Trincomalee."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Thirukoneswaram Shakti Peetham & Kanniya Hot Wells",
        "drive": "Local Trincomalee Exploration · ~40 mins total",
        "stops": [
          "Thirukoneswaram Kovil",
          "Shankari Devi Shakti Peetham",
          "Ravana's Cleft",
          "Kanniya Hot Wells",
          "Nilaveli Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "With a restful second night by the sea, immerse fully in morning pooja at clifftop Thirukoneswaram and Shankari Devi Shakti Peetham, visit the historic Kanniya Hot Wells, and enjoy an unhurried afternoon overlooking Nilaveli's white sands."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Trincomalee Inland to Sacred Kandy",
        "drive": "Trincomalee → Dambulla → Kandy · ~4.25 hrs · ~180 km",
        "stops": [
          "Dambulla Cave Temple (optional)",
          "Matale Sri Muthumariamman Kovil",
          "Kandy Lake"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Journey southwest through dry-zone plains and terraced Matale hills, pausing respectfully at Matale's intricately carved Sri Muthumariamman Temple before reaching royal Kandy in time for evening ceremonies at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Ramboda Sri Bhakta Hanuman to Misty Nuwara Eliya",
        "drive": "Kandy → Ramboda → Nuwara Eliya · ~3 hrs · ~80 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Sri Bhakta Hanuman Temple (Ramboda)",
          "Ramboda Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Ascend from Kandy's royal gardens into cool mountain tea estates for peaceful darshan at Ramboda Hanuman Temple overlooking the deep valley below, continuing into Nuwara Eliya for a serene fireside evening."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Seetha Amman Kovil, Ashok Vatika & Gayatri Peedam",
        "drive": "Local Nuwara Eliya Shrines · ~45 mins total",
        "stops": [
          "Seetha Amman Kovil",
          "Hakgala Botanical Gardens (Ashok Vatika)",
          "Gayatri Peedam",
          "Gregory Lake"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Dedicate a calm full day to Nuwara Eliya's sacred precincts — offering prayers beside Seetha Amman's mountain stream, strolling cloud-draped Hakgala Gardens, and pausing quietly at Gayatri Peedam with zero rushing."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Divurumpola & Ravana Falls to Ella",
        "drive": "Nuwara Eliya → Welimada → Ella · ~2.5 hrs · ~65 km",
        "stops": [
          "Divurumpola Temple",
          "Ravana Falls",
          "Nine Arch Bridge"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Extend southward for evening pooja at Ruhunu Maha Kataragama Devalaya (replaces Ella overnight on request).",
        "desc": "Visit serene Divurumpola before arriving in breezy Ella to admire cascading Ravana Falls and watch highland trains glide across the iconic stone viaduct of Nine Arch Bridge."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Scenic Return to Colombo & Panchamuga Anjaneyar",
        "drive": "Ella → Colombo · ~5 hrs via Southern Expressway · ~235 km",
        "stops": [
          "Smooth Expressway Transfer",
          "Sri Panchamuga Anjaneyar Temple",
          "Colombo Waterfront"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Glide comfortably back to Colombo via the Southern Expressway in time for evening darshan at Panchamuga Anjaneyar Temple and a peaceful farewell vegetarian dinner."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Kelaniya Vibhishana Shrine & Private Airport Departure",
        "drive": "Colombo → Kelaniya → CMB Airport · ~1.25 hrs · ~42 km",
        "stops": [
          "Kelaniya Raja Maha Vihara (Vibhishana Shrine)",
          "CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Offer heartfelt closing prayers at Kelaniya Raja Maha Vihara beside the Kelani River before your private chauffeur escorts you effortlessly to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide (Tamil/Hindi-speaking specialist guide available on request).",
      "10 nights thoughtfully chosen elder-friendly stays across all 8 regional hubs with daily breakfast.",
      "Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Pure-vegetarian / Satvik dining coordination and pooja-timing scheduling throughout.",
      "Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners (pure-veg half-board available on request), and personal temple offerings/archanas.",
      "Optional UNESCO heritage site tickets (Anuradhapura, Dambulla, Temple of the Tooth) and voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "What are hotel standards like in Mannar compared to Kandy or Colombo?",
        "a": "Mannar is delightfully quiet and off the mainstream tourist trail, with clean, welcoming 3★–4★ boutique guesthouses and coastal resorts rather than large international 5★ chains. We handpick the cleanest, quietest properties on Mannar Island for restful sleep."
      },
      {
        "q": "Can we travel with an elderly parent who uses a walking stick or occasional wheelchair?",
        "a": "Yes — please tell us in advance so we arrange ground-floor or lift-access hotel rooms, reserve a spacious KDH high-roof van for effortless boarding, and drop you right at the nearest accessible entrance of every shrine."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Comprehensive Island-Wide Sacred Circuit",
    "approxDistanceKm": "~1,210 km total",
    "avgDailyDrive": "2.5–4.5 hrs on transfer days (with 2-night hubs in Trincomalee & Nuwara Eliya)",
    "suitability": [
      "Devoted Ramayana Pilgrims",
      "Multi-Generational Families",
      "Spiritual Groups",
      "Active Seniors"
    ],
    "mealBasis": "Daily Breakfast (BB · Pure Vegetarian Noted) · Pure-Veg Half-Board Recommended for Mannar",
    "dietaryNote": "Pure vegetarian South Indian & Sri Lankan meals are widely available in Mannar, Anuradhapura, Trincomalee, Kandy, Nuwara Eliya, and Colombo; pre-arranged hotel pure-veg dinners recommended in quieter Mannar.",
    "ticketGuidance": "Sacred kovils — Munneswaram, Manavari, Thiruketheeswaram, Thirukoneswaram, Ramboda Hanuman, Seetha Amman, Divurumpola, Kelaniya — are free entry (voluntary offerings only). Optional UNESCO Anuradhapura Sacred City permit (~USD 30 foreign / ~USD 15 SAARC; Jaya Sri Maha Bodhi itself has nominal/free worship access) and Hakgala Gardens (~USD 12) paid at cost.",
    "packingNote": "Dry, breezy northern heat at Mannar/Talaimannar and Trincomalee (31–35 C) plus crisp mountain mornings in Nuwara Eliya (12–17 C). Pack sun protection, modest temple clothing, dark socks for sun-heated stone courtyards, light jacket for the hills, and insect repellent.",
    "hotelExamples": "Indicative stay style: Arrival hotel in Negombo (1n), clean coastal eco-lodge in Mannar (1n), serene heritage hotel in Anuradhapura (1n), beachfront resort in Trincomalee (2n), hillside hotel in Kandy (1n), colonial highland hotel in Nuwara Eliya (2n), valley lodge in Ella (1n), and central Colombo hotel (1n)"
  },
  {
    "slug": "5-days-cultural-tour",
    "title": "5 Days Cultural Tour",
    "category": "cultural",
    "categoryLabel": "Cultural & Heritage Tours",
    "type": "round",
    "days": 5,
    "nights": 4,
    "duration": "5 Days / 4 Nights",
    "badge": "UNESCO HEARTLAND",
    "bestseller": false,
    "tagline": "Journey through four UNESCO World Heritage treasures in five rich, privately guided days — Dambulla's painted caves, Sigiriya's sky palace, medieval Polonnaruwa, and royal Kandy.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "Year-Round (Driest Jan – Sep)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Balanced Cultural Immersion · ~2–3.5 hrs on transfer days",
    "idealFor": "History lovers, architecture buffs, photographers & cultural travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 260,
      "3-star": 460,
      "4-star": 690,
      "5-star": 1180
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/what-to-do/heritage-sri-lanka.webp",
    "gallery": [
      {
        "src": "assets/images/what-to-do/heritage-sri-lanka.webp",
        "alt": "Monumental ancient Sri Lankan Buddhist stupas and royal ruins"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/sltda/dambulla.webp",
        "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
      },
      {
        "src": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
        "alt": "Ancient stone steps, guardstones, and seated Buddha at Polonnaruwa Vatadage"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Polonnaruwa",
        "destId": "polonnaruwa"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      }
    ],
    "atAGlance": {
      "duration": "5 Days / 4 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Balanced Cultural Immersion · ~2–3.5 hrs on transfer days",
      "bestSeason": "Year-Round (Driest Jan – Sep)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Few regions in South Asia concentrate so much architectural genius within such gentle driving distances as Sri Lanka's Cultural Triangle. Across five absorbing days, this private heritage circuit guides you through fifth-century hydraulic water gardens at Sigiriya, gilded cliffside cave monasteries at Dambulla, the sculpted granite Buddhas and lotus baths of twelfth-century Polonnaruwa, and the living drumming ceremonies of royal Kandy.\n\nWith an insightful licensed local chauffeur-guide — and the freedom to explore ancient ruins by bicycle or private car during crisp early mornings — history feels alive, intimate, and completely free of rushed tour-bus schedules.",
    "storyParagraphs": [
      "Few regions in South Asia concentrate so much architectural genius within such gentle driving distances as Sri Lanka's Cultural Triangle. Across five absorbing days, this private heritage circuit guides you through fifth-century hydraulic water gardens at Sigiriya, gilded cliffside cave monasteries at Dambulla, the sculpted granite Buddhas and lotus baths of twelfth-century Polonnaruwa, and the living drumming ceremonies of royal Kandy.",
      "With an insightful licensed local chauffeur-guide — and the freedom to explore ancient ruins by bicycle or private car during crisp early mornings — history feels alive, intimate, and completely free of rushed tour-bus schedules."
    ],
    "highlights": [
      "Ascend UNESCO Sigiriya Lion Rock Fortress at first light before midday heat builds.",
      "Cycle or glide quietly between the Royal Palace, Quadrangle, and colossal granite Gal Vihara sculptures of UNESCO Polonnaruwa.",
      "Step inside the five candle-lit 1st-century cave sanctuaries of UNESCO Dambulla Royal Cave Temple.",
      "Witness evening ceremonial drums and lotus offerings at Kandy's UNESCO Temple of the Sacred Tooth Relic.",
      "Enjoy a tranquil village lake lunch in Habarana and walk through Peradeniya's royal botanical avenues."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Coastal Rest in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Dutch Canal & Coastal Sunset"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Touch down to a warm local welcome and decompress within twenty-five minutes at your Negombo coastal stay, glimpsing Dutch-era canals and traditional outrigger fishing sails along the lagoon."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Dambulla Royal Cave Temple to Sigiriya",
        "drive": "Negombo → Dambulla → Sigiriya · ~3.75 hrs · ~160 km",
        "stops": [
          "Dambulla Cave Temple (UNESCO)",
          "Sigiriya Forest Sanctuary"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Travel northeast into the ancient dry zone. Ascend Dambulla's dark granite ridge to admire over 150 Buddha statues and sweeping Kandyan ceiling murals across five prehistoric caves before settling into your peaceful Sigiriya lodge for two nights."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Dawn at Sigiriya Lion Rock & Medieval Polonnaruwa",
        "drive": "Sigiriya ↔ Polonnaruwa · ~1.25 hrs each way · ~55 km",
        "stops": [
          "Sigiriya Lion Rock Fortress (UNESCO)",
          "Polonnaruwa Archaeological Park (UNESCO)",
          "Gal Vihara"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": "Explore Polonnaruwa's shaded ancient avenues by bicycle with an accredited local historian guide.",
        "desc": "Climb King Kashyapa's sky citadel at sunrise while morning mist softens the jungle canopy. After a refreshing village lunch, spend the golden afternoon exploring twelfth-century Polonnaruwa's stone pavilions, circular Vatadage relic house, and the breathtakingly serene reclining Buddha carved from living granite at Gal Vihara."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Cultural Heartland to Sacred Royal Kandy",
        "drive": "Sigiriya → Kandy · ~2.5 hrs · ~90 km",
        "stops": [
          "Nalanda Gedige (optional 8th-century stone shrine)",
          "Kandy Lake",
          "Evening Temple Ceremony"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Pause briefly at little-visited Nalanda Gedige — an exquisite stone shrine marking Sri Lanka's geographic center — before ascending into royal Kandy. Enjoy a Kandyan cultural drumming performance and attend evening rituals inside the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Peradeniya Royal Botanicals & Airport Departure",
        "drive": "Kandy → CMB Airport · ~3.25 hrs · ~105 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Optional Ambekke 14th-Century Woodcarvings",
          "CMB Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Wander Peradeniya's royal palm avenues (and optionally visit Ambekke Devalaya's finely carved timber pillars) before a smooth, unhurried private transfer back to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 5 days.",
      "4 nights curated heritage/boutique hotels in your chosen tier with daily breakfast.",
      "Airport transfers, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Daily chilled bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners, and personal beverages.",
      "Official UNESCO entrance fees for Sigiriya, Polonnaruwa, Dambulla, and Temple of the Tooth (itemized cleanly or pre-bundled on request).",
      "Optional specialist site guides or bicycle hire in Polonnaruwa, plus voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Should we hire an accredited archaeologist site guide inside Sigiriya and Polonnaruwa?",
        "a": "Your licensed chauffeur-guide provides rich context across Sri Lanka, and for guests who love deep epigraphy and architectural detail, we gladly arrange vetted official site guides right at Sigiriya or Polonnaruwa."
      },
      {
        "q": "Is cycling through Polonnaruwa safe and flat?",
        "a": "Yes — Polonnaruwa's historic avenues are completely flat, shaded by giant rain trees, and mostly tranquil, making a gentle 2-hour cycle one of Sri Lanka's loveliest heritage experiences (or you can tour comfortably by your private AC car)."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Moderate UNESCO Steps & Optional Cycling",
    "approxDistanceKm": "~520 km total",
    "avgDailyDrive": "2–3.5 hrs on transfer days",
    "suitability": [
      "History & Archaeology Buffs",
      "Couples",
      "Photographers",
      "Active Families (8+)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Traditional Village Lunch & Half-Board Optional",
    "dietaryNote": "Authentic dry-zone village curries and Kandy restaurants effortlessly support vegetarian, vegan, gluten-free, and halal diners.",
    "ticketGuidance": "Official UNESCO CCF tickets are itemized at cost or pre-bundled (SAARC & children 6–12 save 50%): Sigiriya (~USD 35), Polonnaruwa (~USD 30), Dambulla (~USD 10), Temple of the Tooth (~USD 10), and Peradeniya (~USD 12). Optional Polonnaruwa bicycle hire (~USD 5–8) and licensed site guides arranged ethically on request.",
    "packingNote": "Hot, sunny Cultural Triangle plains (30–35 C) cooling slightly in Kandy (23–28 C). Bring grippy walking shoes for Sigiriya's ~1,200 steps, light breathable sunwear, brimmed hat, modest shoulder/knee cover-up, and dark socks for Polonnaruwa and Dambulla stone terraces.",
    "hotelExamples": "Indicative stay style: Coastal arrival stay in Negombo (1n), tranquil forest boutique lodge in Sigiriya/Habarana (2n), and heritage hillside hotel in Kandy (1n)"
  },
  {
    "slug": "12-days-cultural-tour",
    "title": "12 Days Cultural Tour",
    "category": "cultural",
    "categoryLabel": "Cultural & Heritage Tours",
    "type": "round",
    "days": 12,
    "nights": 11,
    "duration": "12 Days / 11 Nights",
    "badge": "GRAND HERITAGE",
    "bestseller": false,
    "tagline": "Walk twenty-five centuries of Sri Lankan civilization in twelve unhurried days — from Anuradhapura's ancient stupas and Sigiriya's sky palace to colonial tea estates and Dutch-walled Galle Fort.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "Year-Round (Peak All-Island Sunshine Dec – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Unhurried Cultural Odyssey · ~2–3.5 hrs on transfer days",
    "idealFor": "Passionate historians, architecture enthusiasts, cultural slow-travelers & photographers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 580,
      "3-star": 1080,
      "4-star": 1620,
      "5-star": 2820
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/anuradhapura.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/anuradhapura.webp",
        "alt": "Colossal whitewashed ancient stupas of UNESCO Anuradhapura"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/what-to-do/sri-lankan-heritage.webp",
        "alt": "Ancient Sri Lankan architectural stone carvings and heritage shrine"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Polonnaruwa",
        "destId": "polonnaruwa"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "12 Days / 11 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Unhurried Cultural Odyssey · ~2–3.5 hrs on transfer days",
      "bestSeason": "Year-Round (Peak All-Island Sunshine Dec – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Sri Lanka's story cannot be told in a single era. Over twelve deeply immersive days, this grand cultural odyssey traces every chapter in chronological sweep: the monumental third-century BCE monastic capitals of Anuradhapura and Mihintale, fifth-century Sigiriya's frescoed sky palace, twelfth-century Polonnaruwa's sculpted granite masterpieces, Kandy's final royal hill kingdom, the nineteenth-century Ceylon tea highlands of Nuwara Eliya, and the seventeenth-century maritime walls of UNESCO Galle Dutch Fort.\n\nWith unhurried multi-night stays, quiet village encounters, an optional wild elephant safari in Minneriya, and zero forced commercial stops, this itinerary offers the depth of a private scholarly expedition wrapped in warm Sri Lankan hospitality.",
    "storyParagraphs": [
      "Sri Lanka's story cannot be told in a single era. Over twelve deeply immersive days, this grand cultural odyssey traces every chapter in chronological sweep: the monumental third-century BCE monastic capitals of Anuradhapura and Mihintale, fifth-century Sigiriya's frescoed sky palace, twelfth-century Polonnaruwa's sculpted granite masterpieces, Kandy's final royal hill kingdom, the nineteenth-century Ceylon tea highlands of Nuwara Eliya, and the seventeenth-century maritime walls of UNESCO Galle Dutch Fort.",
      "With unhurried multi-night stays, quiet village encounters, an optional wild elephant safari in Minneriya, and zero forced commercial stops, this itinerary offers the depth of a private scholarly expedition wrapped in warm Sri Lankan hospitality."
    ],
    "highlights": [
      "Explore all six terrestrial UNESCO World Heritage cultural landmarks in one coherent chronological arc.",
      "Stand beneath the 2,300-year-old Jaya Sri Maha Bodhi in Anuradhapura and climb sunset stairs at sacred Mihintale.",
      "Ascend Sigiriya Lion Rock at sunrise, cycle medieval Polonnaruwa, and marvel at Dambulla's cliffside painted caves.",
      "Experience Kandy's Temple of the Sacred Tooth Relic, 14th-century Ambekke woodcarvings, and living Ceylon tea heritage in Nuwara Eliya.",
      "Conclude with two lingering nights inside 17th-century UNESCO Galle Fort and Colombo's architectural landmarks."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Coastal Rest in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Lagoon & Dutch Canal"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Arrive smoothly to a private greeting and settle into your beachfront boutique stay in Negombo to recharge before stepping back two millennia into Sri Lanka's ancient kingdoms."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Journey North to First Royal Capital: Anuradhapura",
        "drive": "Negombo → Anuradhapura · ~4 hrs · ~180 km",
        "stops": [
          "Yapahuwa Rock Fortress (optional 13th-century staircase stop)",
          "Mihintale Sunset Hill"
        ],
        "meals": "Breakfast",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Head north across quiet plains — pausing optionally at the dramatic carved stone stairway of Yapahuwa — before climbing the frangipani-lined steps of Mihintale at sunset, celebrated as the cradle of Sri Lankan Buddhism."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sacred City of UNESCO Anuradhapura",
        "drive": "Local Anuradhapura Exploration · ~30 mins",
        "stops": [
          "Jaya Sri Maha Bodhi",
          "Ruwanwelisaya",
          "Jetavanaramaya",
          "Abhayagiri Monastery",
          "Twin Ponds (Kuttam Pokuna)"
        ],
        "meals": "Breakfast",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Spend an unhurried full day among colossal brick stupas, moonstone carvings, ancient hospital ruins, and meditative forest monasteries with an optional local historian guide."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Ritigala Forest Monastery to Sigiriya",
        "drive": "Anuradhapura → Ritigala → Sigiriya · ~2.25 hrs · ~85 km",
        "stops": [
          "Aukana 5th-Century Standing Buddha",
          "Ritigala Forest Monastery",
          "Sigiriya Foothills"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Marvel at the perfectly proportioned 12-meter standing granite Buddha at Aukana, then walk mossy stone pathways through the serene 1st-century ascetic forest monastery of Ritigala before arriving at your Sigiriya jungle retreat."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Sunrise Sigiriya Lion Rock & Optional Minneriya Safari",
        "drive": "Local Sigiriya & Minneriya Corridor · ~45 mins",
        "stops": [
          "Sigiriya Lion Rock Fortress (UNESCO)",
          "Village Lake Lunch",
          "Optional Minneriya Wild Elephant Safari"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Ascend fifth-century Sigiriya at first light while mist wraps the jungle below, share a clay-pot rural lunch in a nearby village, and keep the afternoon open for pool rest or an ethical wild elephant safari beside ancient Minneriya Tank."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Medieval Masterpieces of UNESCO Polonnaruwa",
        "drive": "Sigiriya ↔ Polonnaruwa · ~1.25 hrs each way · ~55 km",
        "stops": [
          "Polonnaruwa Royal Palace",
          "Sacred Quadrangle",
          "Lankatilaka Image House",
          "Gal Vihara"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Dedicate a relaxed day to King Parakramabahu's medieval garden capital, touring by private car or shaded bicycle beneath rain trees to linger before the sublime sculpted granite Buddhas of Gal Vihara."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Dambulla Cave Temple South to Royal Kandy",
        "drive": "Sigiriya → Dambulla → Kandy · ~3 hrs · ~95 km",
        "stops": [
          "Dambulla Royal Cave Temple (UNESCO)",
          "Matale Aluvihare Rock Temple",
          "Kandy"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Visit Dambulla's gilded cave murals and historic Aluvihare Rock Temple — where the Pali Canon was first committed to palm-leaf manuscripts — before arriving in royal Kandy for evening ceremonies at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Kandyan Artistry, Three-Temple Loop & Peradeniya",
        "drive": "Local Kandy Heritage Loop · ~1 hr total",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ambekke Devalaya",
          "Lankatilaka & Gadaladeniya Temples"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Step beyond the standard Kandy loop into quiet rural hills to admire the masterfully carved 14th-century wooden pillars of Ambekke, hilltop Lankatilaka, and stone-built Gadaladeniya, paired with a morning stroll through Peradeniya Gardens."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Colonial Tea Heritage in Misty Nuwara Eliya",
        "drive": "Kandy → Nuwara Eliya · ~2.75 hrs · ~78 km",
        "stops": [
          "Ramboda Falls",
          "Working 19th-Century Tea Factory",
          "Colonial Nuwara Eliya Heritage Walk"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Trace Sri Lanka's 19th-century transformation from coffee to world-famous Ceylon tea as you climb into cool Nuwara Eliya, tasting single-origin harvests and enjoying fireside high tea inside a heritage planter bungalow."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Highlands Down to Maritime UNESCO Galle Fort",
        "drive": "Nuwara Eliya → Galle · ~4.75–5 hrs via Southern Expressway · ~240 km",
        "stops": [
          "Scenic Highland Descent",
          "UNESCO Galle Dutch Fort Sunset Ramparts"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Descend from misty hills to the Indian Ocean and enter the 17th-century coral-stone walls of Galle Fort. Check into a restored heritage boutique residence and walk the sea ramparts as twilight settles over the lighthouse."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Galle Fort Architecture, Maritime History & Craft",
        "drive": "Walking Day Inside Galle Fort · Optional 25-min Coastal Hop",
        "stops": [
          "Dutch Reformed Church",
          "National Maritime Museum",
          "Historical Mansion & Courtyard Walk",
          "Optional Martin Wickramasinghe Folk Museum (Koggala)"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private specialist architect/historian walk through Galle Fort's hidden Dutch courtyards.",
        "desc": "Explore Galle's layered Portuguese, Dutch, and British maritime history on foot — with an optional historian-led walk — and venture briefly to Koggala's serene folk museum celebrating southern village literature and craft."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Colombo Heritage Finale & Airport Departure",
        "drive": "Galle → Colombo → CMB Airport · ~2.5 hrs via Southern Expressway · ~160 km",
        "stops": [
          "Colombo National Museum or Geoffrey Bawa's Number 11 (optional)",
          "CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Glide north via expressway for a brief architectural or museum stop in Colombo according to your flight schedule before your effortless private transfer to Colombo Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 12 days.",
      "11 nights characterful heritage and boutique stays in your chosen tier with daily breakfast.",
      "Airport meet-and-greet, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Daily chilled bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners (half-board option available), and personal beverages.",
      "Official UNESCO entrance tickets (Anuradhapura, Sigiriya, Polonnaruwa, Dambulla, Temple of the Tooth) (itemized transparently or pre-bundled on request).",
      "Optional specialist archaeologist guides, Minneriya jeep safari, and voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "How is this 12-day cultural tour different from a standard sightseeing loop?",
        "a": "It moves chronologically through Sri Lanka's civilizations and includes rare scholarly gems most standard loops skip — including Mihintale, Aukana, Ritigala forest monastery, Aluvihare, and Kandy's 14th-century Three-Temple Loop."
      },
      {
        "q": "Can we add an extra night in Ella or a coastal beach day along this cultural route?",
        "a": "Easily — every itinerary is 100% private, so we can weave in the scenic Kandy–Ella train or a calm coastal pause in Bentota or Mirissa without losing the historical arc."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Moderate UNESCO Walking, Steps & Cycling",
    "approxDistanceKm": "~1,050 km total",
    "avgDailyDrive": "2–3.5 hrs on transfer days (unhurried 2-night heritage hubs)",
    "suitability": [
      "Passionate Historians",
      "Architecture Enthusiasts",
      "Cultural Slow-Travelers",
      "Photographers & Couples"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) & Curated Regional Lunches Optional",
    "dietaryNote": "Rich regional cuisine across ancient capitals, hill estates, and Galle Fort easily supports vegetarian, vegan, gluten-free, and halal travelers with advance notice.",
    "ticketGuidance": "Covers all six UNESCO cultural landmarks; official entrance fees itemized transparently at cost or pre-bundled (50% SAARC/child discount on CCF sites): Anuradhapura (~USD 30), Sigiriya (~USD 35), Polonnaruwa (~USD 30), Dambulla (~USD 10), Temple of the Tooth (~USD 10), Mihintale/Ritigala (~USD 3–8 each), plus optional Minneriya safari. Galle Fort ramparts are free.",
    "packingNote": "Full seasonal range from dry-zone ruins (34 C) to cool Nuwara Eliya tea hills (13–18 C) and breezy Galle Fort (30 C). Pack sturdy trainers, modest temple wear with dark socks, sunhat, light highland fleece, rain shell, and breathable resort wear.",
    "hotelExamples": "Indicative stay style: Coastal hotel in Negombo (1n), quiet heritage sanctuary in Anuradhapura (2n), jungle boutique lodge in Sigiriya/Habarana (3n), colonial-era hillside hotel in Kandy (2n), tea-planter estate in Nuwara Eliya (1n), and restored heritage boutique manor in Galle Fort (2n)"
  },
  {
    "slug": "sri-lanka-east-coast-tour-package-8-days-7-nights",
    "title": "Sri Lanka East Coast Tour Package – 8 Days (7 Nights)",
    "category": "east-coast",
    "categoryLabel": "East Coast Tours",
    "type": "round",
    "days": 8,
    "nights": 7,
    "duration": "8 Days / 7 Nights",
    "badge": "EAST COAST SEASON",
    "bestseller": false,
    "tagline": "Follow the May–September sunshine straight to Sri Lanka's glassy eastern bays — combining fifth-century Sigiriya and royal Kandy with Nilaveli's coral reefs and Pasikudah's shallow turquoise lagoon.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "May – September (Peak East Coast Dry Seas · Good Apr & Oct)",
    "seasonKeys": [
      "may-sep"
    ],
    "pace": "Relaxed Summer Loop · ~2.5–3.75 hrs on transfer days",
    "idealFor": "Summer holidaymakers, couples & families seeking guaranteed May–Sep beach sunshine",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 415,
      "3-star": 760,
      "4-star": 1180,
      "5-star": 1980
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/trincomalee-nilaveli-beach.webp",
    "gallery": [
      {
        "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
        "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
      },
      {
        "src": "assets/images/sltda/kalkudah.webp",
        "alt": "Uncrowded pale-gold sands and glassy waters of Kalkudah Bay"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Trincomalee",
        "destId": "trincomalee"
      },
      {
        "name": "Nilaveli",
        "destId": "nilaveli"
      },
      {
        "name": "Pasikudah",
        "destId": "pasikudah"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      }
    ],
    "atAGlance": {
      "duration": "8 Days / 7 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Relaxed Summer Loop · ~2.5–3.75 hrs on transfer days",
      "bestSeason": "May – September (Peak East Coast Dry Seas · Good Apr & Oct)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "While Europe enjoys summer holidays and southwest Sri Lanka receives monsoon showers, the island's sunlit East Coast opens into its most radiant season. Over eight effortlessly balanced days, this private route pairs the dry-zone grandeur of Sigiriya Lion Rock and Kandy's sacred hill capital with four slow Indian Ocean nights split between Nilaveli's powdery white sands and Pasikudah's calm, waist-deep coral bay.\n\nTravel privately in cool air-conditioned comfort with a licensed local host — enjoying reef snorkeling at Pigeon Island, clifftop views at Thirukoneswaram, optional wild elephant safaris at Minneriya, and long barefoot afternoons beside turquoise water with zero monsoon washouts.",
    "storyParagraphs": [
      "While Europe enjoys summer holidays and southwest Sri Lanka receives monsoon showers, the island's sunlit East Coast opens into its most radiant season. Over eight effortlessly balanced days, this private route pairs the dry-zone grandeur of Sigiriya Lion Rock and Kandy's sacred hill capital with four slow Indian Ocean nights split between Nilaveli's powdery white sands and Pasikudah's calm, waist-deep coral bay.",
      "Travel privately in cool air-conditioned comfort with a licensed local host — enjoying reef snorkeling at Pigeon Island, clifftop views at Thirukoneswaram, optional wild elephant safaris at Minneriya, and long barefoot afternoons beside turquoise water with zero monsoon washouts."
    ],
    "highlights": [
      "Climb UNESCO Sigiriya Lion Rock and explore ancient dry-zone villages under crisp blue eastern skies.",
      "Snorkel over vibrant reef corals and reef sharks at Pigeon Island Marine National Park off Nilaveli Beach.",
      "Visit dramatic clifftop Thirukoneswaram Kovil overlooking Trincomalee's deep natural harbor.",
      "Wade hundreds of meters into Pasikudah's calm, reef-protected turquoise lagoon — ideal for families and effortless swimming.",
      "Conclude in royal Kandy with evening temple drums at the Temple of the Sacred Tooth Relic before your airport return."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Coastal Rest in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beachfront Check-In"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Arrive smoothly to a warm local welcome and relax beside Negombo's lagoon just twenty-five minutes from the airport, shaking off flight fatigue before heading northeast."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Cultural Triangle Arrival & Sigiriya Jungle Lodge",
        "drive": "Negombo → Dambulla → Sigiriya · ~3.75 hrs · ~160 km",
        "stops": [
          "Dambulla Royal Cave Temple (UNESCO)",
          "Sigiriya Foothills"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Drive inland to the sunlit dry zone, visiting Dambulla's gilded cave temples before settling into a leafy Sigiriya sanctuary with an unhurried afternoon by the pool."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise Sigiriya Lion Rock & Coastal Drive to Nilaveli / Trincomalee",
        "drive": "Sigiriya → Trincomalee / Nilaveli · ~2.5 hrs · ~110 km",
        "stops": [
          "Sigiriya Lion Rock Fortress (UNESCO)",
          "Trincomalee Fort Frederick",
          "Nilaveli White Sand Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee / Nilaveli",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Beat the morning heat with an early ascent of fifth-century Sigiriya before gliding northeast to the glowing white shores of Nilaveli. Spend your first eastern sunset barefoot along warm, quiet sands."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Pigeon Island Coral Snorkeling & Clifftop Thirukoneswaram",
        "drive": "Local Trincomalee & Boat Transfer · ~25 mins",
        "stops": [
          "Pigeon Island Marine National Park",
          "Thirukoneswaram Kovil (Swami Rock)",
          "Nilaveli Leisure"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee / Nilaveli",
        "dropOff": null,
        "optionalUpgrade": "Early-morning seasonal dolphin & blue-whale spotting boat out of Trincomalee (peak Mar–Jul).",
        "desc": "Cross by morning boat to Pigeon Island to drift gently over turquoise coral gardens teeming with parrotfish and hawksbill turtles. Later, visit clifftop Thirukoneswaram Kovil inside Fort Frederick where tame spotted deer roam beneath panoramic harbor views."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Scenic Coastal Hop South to Pasikudah Bay",
        "drive": "Nilaveli → Pasikudah · ~2.5 hrs · ~115 km",
        "stops": [
          "East Coast Lagoon Bridge Views",
          "Pasikudah Calm Turquoise Bay"
        ],
        "meals": "Breakfast",
        "overnight": "Pasikudah",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Cruise down quiet eastern coastal roads across shimmering salt lagoons to Pasikudah — famous for one of Asia's longest stretches of calm, shallow reef-protected ocean. Slip straight into glassy blue water."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Pure Turquoise Leisure in Pasikudah (or Optional Polonnaruwa)",
        "drive": "Rest Day · Zero Mandatory Driving",
        "stops": [
          "Pasikudah Bay Swimming & Paddleboarding",
          "Optional Polonnaruwa Ruins Excursion (~1.5 hrs)"
        ],
        "meals": "Breakfast",
        "overnight": "Pasikudah",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Spend the whole day at your own coastal rhythm — floating in bath-warm shallows, enjoying a beachfront spa ritual, or asking your chauffeur for an easy half-day trip inland to medieval Polonnaruwa's ancient ruins."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Pasikudah to Royal Kandy (via Minneriya Corridor)",
        "drive": "Pasikudah → Kandy · ~4.5 hrs · ~195 km",
        "stops": [
          "Optional Minneriya Wild Elephant Safari Corridor",
          "Kandy Lake",
          "Evening Temple Ceremony"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Leave the coast after a relaxed swim and travel southwest through lush dry-zone plains into cool royal Kandy, arriving in time for the resonant evening drumming ceremony at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens & Airport Farewell",
        "drive": "Kandy → CMB Airport · ~3.25 hrs · ~105 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Private CMB Airport Transfer"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy a peaceful morning stroll beneath Peradeniya's giant bamboo and palm avenues before your chauffeur escorts you comfortably to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 8 days.",
      "7 nights hand-picked beachfront and heritage accommodations in your chosen tier with daily breakfast.",
      "Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Daily chilled bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners (half-board option available), and personal beverages.",
      "Entrance tickets (Sigiriya, Dambulla, Temple of the Tooth, Pigeon Island marine permit & boat charter).",
      "Optional whale-watching boat or Minneriya safari, plus voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Why is the East Coast better than the South Coast between May and September?",
        "a": "Sri Lanka's southwest monsoon brings choppy seas and rain to Galle and Mirissa between May and September, whereas the East Coast (Trincomalee, Nilaveli, Pasikudah) enjoys dry blue skies, minimal wind, and crystal-clear snorkeling waters."
      },
      {
        "q": "Is Pasikudah safe for young children and non-swimmers?",
        "a": "Yes — Pasikudah's outer coral reef breaks ocean swells far offshore, creating a remarkably calm, crystal-clear sandy lagoon that stays waist-deep for nearly half a kilometer."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Light Sightseeing, Optional Rock Climb & Reef Swimming",
    "approxDistanceKm": "~760 km total",
    "avgDailyDrive": "2.5–4.5 hrs on transfer days (balanced with coastal rest)",
    "suitability": [
      "May–Sep Summer Holidaymakers",
      "Couples",
      "Families (All Ages)",
      "Snorkelers & Calm-Beach Lovers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Beachfront Half-Board (HB) Recommended in Pasikudah",
    "dietaryNote": "Excellent fresh east-coast seafood alongside authentic Tamil vegetarian, vegan, halal, and family-friendly resort menus (half-board works smoothly at Pasikudah's quieter bay resorts).",
    "ticketGuidance": "Official tickets paid at cost or pre-bundled: Sigiriya (~USD 35), Dambulla (~USD 10), Temple of the Tooth (~USD 10), and Pigeon Island Marine National Park (~USD 25–35 DWC permit per adult plus ~LKR 15,000 per private motorboat shared by your party). Thirukoneswaram Kovil and Pasikudah Lagoon are free.",
    "packingNote": "Dry, radiant May–Sep east-coast sunshine (30–35 C). Pack reef-safe sunscreen, UV rash guard, snorkel mask if preferred, breathable beachwear, trainers for Sigiriya, and modest shoulder/knee cover-up for Thirukoneswaram and Kandy temples.",
    "hotelExamples": "Indicative stay style: Coastal arrival hotel in Negombo (1n), serene garden lodge in Sigiriya/Habarana (1n), beachfront resort in Nilaveli/Trincomalee (2n), calm-lagoon resort in Pasikudah (2n), and hillside heritage hotel in Kandy (1n)"
  },
  {
    "slug": "sri-lanka-east-coast-tour-package-10-days",
    "title": "Sri Lanka East Coast Tour Package – 10 Days",
    "category": "east-coast",
    "categoryLabel": "East Coast Tours",
    "type": "round",
    "days": 10,
    "nights": 9,
    "duration": "10 Days / 9 Nights",
    "badge": "BESTSELLER",
    "bestseller": true,
    "tagline": "Ten sunlit days balancing ancient UNESCO wonders and wild Minneriya elephants with five unhurried East Coast nights across Trincomalee, Pasikudah, and untouched Kalkudah Bay.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "May – September (Peak East Coast Dry Season & Elephant Gathering)",
    "seasonKeys": [
      "may-sep"
    ],
    "pace": "Unhurried · Multi-night stays with ~2.5–3.5 hr transfer hops",
    "idealFor": "Couples & families seeking a 10-day May–September summer sun, culture & wildlife holiday",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 490,
      "3-star": 920,
      "4-star": 1420,
      "5-star": 2450
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/kalkudah.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/kalkudah.webp",
        "alt": "Uncrowded pale-gold sands and glassy waters of Kalkudah Bay"
      },
      {
        "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
        "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
      },
      {
        "src": "assets/images/sltda/dambulla.webp",
        "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
      },
      {
        "src": "assets/images/tours/nine-arch-bridge-train.webp",
        "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Trincomalee",
        "destId": "trincomalee"
      },
      {
        "name": "Pasikudah",
        "destId": "pasikudah"
      },
      {
        "name": "Kalkudah",
        "destId": "kalkudah"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      }
    ],
    "atAGlance": {
      "duration": "10 Days / 9 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Unhurried · Multi-night stays with ~2.5–3.5 hr transfer hops",
      "bestSeason": "May – September (Peak East Coast Dry Season & Elephant Gathering)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Adding two generous nights to our signature East Coast circuit lets the holiday truly breathe. You begin gently in Negombo, linger two full nights in the Cultural Triangle to combine sunrise Sigiriya with Dambulla's caves and an afternoon wild elephant safari at Minneriya, and then settle into five radiant coastal nights along Sri Lanka's driest summer shoreline — from Pigeon Island reefs in Trincomalee down to the twin crescents of Pasikudah and uncrowded Kalkudah.\n\nReturning inland through royal Kandy and Peradeniya's lush botanical gardens rounds out ten seamless, privately chauffeured days crafted for European and global summer breaks.",
    "storyParagraphs": [
      "Adding two generous nights to our signature East Coast circuit lets the holiday truly breathe. You begin gently in Negombo, linger two full nights in the Cultural Triangle to combine sunrise Sigiriya with Dambulla's caves and an afternoon wild elephant safari at Minneriya, and then settle into five radiant coastal nights along Sri Lanka's driest summer shoreline — from Pigeon Island reefs in Trincomalee down to the twin crescents of Pasikudah and uncrowded Kalkudah.",
      "Returning inland through royal Kandy and Peradeniya's lush botanical gardens rounds out ten seamless, privately chauffeured days crafted for European and global summer breaks."
    ],
    "highlights": [
      "Two restful nights in the Cultural Triangle covering UNESCO Dambulla Caves, sunrise Sigiriya, and optional Minneriya \"Gathering\" safaris.",
      "Snorkeling clear coral waters at Pigeon Island and clifftop sunset views over Trincomalee Harbor.",
      "Three languid nights across Pasikudah's shallow lagoon and neighboring Kalkudah's sweeping, untouched palm beach.",
      "Easy coastal pairing with medieval Polonnaruwa's ancient ruins just inland from Pasikudah.",
      "Grand highland finish in sacred Kandy with evening temple ceremonies and Peradeniya Botanical Gardens."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Negombo Coastal Evening",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beach Retreat"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Touch down smoothly and unwind within twenty-five minutes at your Negombo coastal stay, enjoying an unhurried dinner by the sea."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Dambulla Cave Temple to Sigiriya Sanctuary",
        "drive": "Negombo → Dambulla → Sigiriya · ~3.75 hrs · ~160 km",
        "stops": [
          "Dambulla Royal Cave Temple (UNESCO)",
          "Sigiriya Forest Lodge"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Head into the dry-zone Cultural Triangle, stepping inside Dambulla's gilded 1st-century cave temples before checking into your quiet jungle retreat near Sigiriya for two nights."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise Sigiriya Lion Rock & Minneriya Elephant Safari",
        "drive": "Local Sigiriya & Minneriya Corridor · ~45 mins",
        "stops": [
          "Sigiriya Lion Rock Fortress",
          "Habarana Village Lunch",
          "Minneriya or Kaudulla 4×4 Safari"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Climb fifth-century Sigiriya in cool morning air, savor a rural wood-fired rice-and-curry lunch, and spend the golden late afternoon watching wild elephant herds gather along the grassy shores of Minneriya Tank by private 4×4 jeep."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Northeast to Sun-Drenched Trincomalee",
        "drive": "Sigiriya → Trincomalee · ~2.5 hrs · ~110 km",
        "stops": [
          "Trincomalee Natural Harbor",
          "Nilaveli / Uppuveli Beachfront"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Glide northeast to Trincomalee's sunlit coast, stepping straight onto warm powdery sand and calm Indian Ocean waters."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Pigeon Island Reefs & Swami Rock Heritage",
        "drive": "Local Trincomalee & Boat Crossing · ~25 mins",
        "stops": [
          "Pigeon Island Marine National Park",
          "Fort Frederick & Thirukoneswaram Kovil",
          "Kanniya Hot Wells (optional)"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Spend the morning snorkeling vibrant corals at Pigeon Island, then explore Fort Frederick's coastal promontory and sacred Thirukoneswaram Kovil in soft late-afternoon light."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Coastal Drive South to Pasikudah & Kalkudah Bays",
        "drive": "Trincomalee → Pasikudah / Kalkudah · ~2.5 hrs · ~115 km",
        "stops": [
          "Scenic Lagoon Bridges",
          "Pasikudah Bay",
          "Kalkudah Palm-Lined Shore"
        ],
        "meals": "Breakfast",
        "overnight": "Pasikudah / Kalkudah",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Travel down quiet eastern roads to the twin bays of Pasikudah and Kalkudah — one a crystal-clear wading lagoon, the other an expansive, wonderfully serene sweep of white sand bordered by casuarina and coconut groves."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Barefoot Coastal Leisure in Pasikudah & Kalkudah",
        "drive": "Rest Day · Zero Driving",
        "stops": [
          "Pasikudah Lagoon Swim",
          "Kalkudah Sunset Walk",
          "Optional Reef Snorkeling or Kayaking"
        ],
        "meals": "Breakfast",
        "overnight": "Pasikudah / Kalkudah",
        "dropOff": null,
        "optionalUpgrade": "Private sunrise fishing-catamaran excursion or beachfront lantern seafood dinner.",
        "desc": "Unwind completely between glassy turquoise swims, quiet shaded loungers, and golden coastal walks along near-empty Kalkudah beach."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Optional Polonnaruwa Ruins or Extra Ocean Day",
        "drive": "Optional Inland Loop · ~1.5 hrs each way (or Zero Driving)",
        "stops": [
          "Optional UNESCO Polonnaruwa Ancient City",
          "Pasikudah Afternoon Swim"
        ],
        "meals": "Breakfast",
        "overnight": "Pasikudah / Kalkudah",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Keep a second pure beach day — or head inland with your chauffeur after breakfast to cycle twelfth-century Polonnaruwa's shaded temples and carved granite Buddhas, returning comfortably for a late-afternoon ocean dip."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "East Coast Inland to Royal Kandy",
        "drive": "Pasikudah → Kandy · ~4.5 hrs · ~195 km",
        "stops": [
          "Mahaweli Foothills Scenic Drive",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Ascend gently from the sunlit eastern plains into Sri Lanka's sacred hill capital. Attend the candlelit evening drumming ceremony at the Temple of the Sacred Tooth Relic to round out your cultural journey."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens & Airport Departure",
        "drive": "Kandy → CMB Airport · ~3.25 hrs · ~105 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Walk beneath giant royal palms and orchid pavilions at Peradeniya before your smooth private transfer to Colombo Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 10 days.",
      "9 nights handpicked coastal and heritage accommodations in your chosen tier with daily breakfast.",
      "Airport pickup/drop-off, fuel, parking, tolls, and chauffeur accommodation.",
      "Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners (half-board option available), and personal beverages.",
      "Monument tickets, Pigeon Island boat/park permit, and optional Minneriya 4×4 safari (itemized cleanly or pre-bundled on request).",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "What is the difference between staying in Pasikudah versus Kalkudah?",
        "a": "They sit right beside each other separated by a rocky headland. Pasikudah offers resort beachfronts along a super-shallow, glass-calm bay, while Kalkudah features ultra-quiet boutique villas along a wilder, near-empty crescent of sand — you can easily enjoy both on this tour."
      },
      {
        "q": "Can we add Ella's scenic highlands onto this 10-day East Coast loop?",
        "a": "Yes — if you'd like to swap one beach night in Pasikudah for Ella or Nuwara Eliya, we can easily weave in highland tea country or upgrade you to our 12-day East Coast route below."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Unhurried Heritage, Optional Safari & Lagoon Leisure",
    "approxDistanceKm": "~810 km total",
    "avgDailyDrive": "2.5–3.75 hrs on transfer days (multiple zero-drive beach days)",
    "suitability": [
      "May–Sep Summer Families",
      "Couples",
      "Slow-Beach & Wildlife Travelers",
      "First-Time Summer Visitors"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) Optional at Pasikudah & Cultural Triangle Lodges",
    "dietaryNote": "Strong vegetarian, vegan, halal, and children's dining availability across Habarana lodges, Trincomalee, Pasikudah resorts, and Kandy.",
    "ticketGuidance": "Official permits itemized at cost or pre-bundled: Sigiriya (~USD 35), Dambulla (~USD 10), Temple of the Tooth (~USD 10), Pigeon Island Marine Park (~USD 25–35 permit pp + ~LKR 15,000 boat), plus optional Minneriya elephant safari (DWC permit ~USD 35–42 pp + private jeep ~USD 50–60) and optional Polonnaruwa day loop (~USD 30).",
    "packingNote": "Hot, dry eastern summer skies (30–35 C). Bring reef-safe sunblock, sunhat, lightweight modest temple clothing, trainers for Sigiriya, neutral tones if joining the Minneriya safari, and water shoes for coral reef edges at Pigeon Island.",
    "hotelExamples": "Indicative stay style: Coastal arrival hotel in Negombo (1n), forest-edge boutique lodge in Sigiriya/Habarana (2n), beachfront resort in Trincomalee/Nilaveli (2n), serene shallow-bay resort in Pasikudah/Kalkudah (3n), and heritage hill hotel in Kandy (1n)"
  },
  {
    "slug": "sri-lanka-east-coast-tour-package-12-days",
    "title": "Sri Lanka East Coast Tour Package – 12 Days",
    "category": "east-coast",
    "categoryLabel": "East Coast Tours",
    "type": "round",
    "days": 12,
    "nights": 11,
    "duration": "12 Days / 11 Nights",
    "badge": "SURF & CULTURE",
    "bestseller": false,
    "tagline": "Trace the entire sunlit length of Sri Lanka's East Coast in twelve rich days — from ancient Anuradhapura and Trincomalee's coral reefs through Batticaloa's singing lagoons to Arugam Bay's surf points and misty Ella.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "May – September (Peak East Coast Sunshine & Arugam Bay Surf Season)",
    "seasonKeys": [
      "may-sep"
    ],
    "pace": "Balanced Full-East Circuit · ~2.5–4 hrs on transfer days",
    "idealFor": "Active couples, surf & nature travelers & summer adventurers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 580,
      "3-star": 1080,
      "4-star": 1650,
      "5-star": 2790
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/arugambay.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/arugambay.webp",
        "alt": "Indian Ocean right-hand surf swells and palms at Arugam Bay"
      },
      {
        "src": "assets/images/sltda/batticaloa.webp",
        "alt": "Tranquil eastern lagoon bridges and historic Dutch fort of Batticaloa"
      },
      {
        "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
        "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
      },
      {
        "src": "assets/images/sltda/anuradhapura.webp",
        "alt": "Colossal whitewashed ancient stupas of UNESCO Anuradhapura"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Trincomalee",
        "destId": "trincomalee"
      },
      {
        "name": "Batticaloa",
        "destId": "batticaloa"
      },
      {
        "name": "Arugam Bay",
        "destId": "arugam-bay"
      },
      {
        "name": "Ella",
        "destId": "ella"
      }
    ],
    "atAGlance": {
      "duration": "12 Days / 11 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Balanced Full-East Circuit · ~2.5–4 hrs on transfer days",
      "bestSeason": "May – September (Peak East Coast Sunshine & Arugam Bay Surf Season)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "For travelers who want the complete eastern arc — where ancient dry-zone kingdoms meet white-sand snorkeling bays, serene Tamil-coastal lagoon culture in Batticaloa, and the world-renowned golden surf breaks of Arugam Bay — this twelve-day private odyssey captures Sri Lanka's wilder, sunnier summer soul.\n\nMoving steadily north-to-south down the eastern coastline keeps every transfer smooth and linear, concluding with a dramatic climb up into Ella's emerald mountain ridges and Nine Arch Bridge before gliding home via expressway.",
    "storyParagraphs": [
      "For travelers who want the complete eastern arc — where ancient dry-zone kingdoms meet white-sand snorkeling bays, serene Tamil-coastal lagoon culture in Batticaloa, and the world-renowned golden surf breaks of Arugam Bay — this twelve-day private odyssey captures Sri Lanka's wilder, sunnier summer soul.",
      "Moving steadily north-to-south down the eastern coastline keeps every transfer smooth and linear, concluding with a dramatic climb up into Ella's emerald mountain ridges and Nine Arch Bridge before gliding home via expressway."
    ],
    "highlights": [
      "Stand before the monumental ancient stupas of UNESCO Anuradhapura and climb fifth-century Sigiriya Lion Rock.",
      "Snorkel Pigeon Island coral reefs and explore clifftop Thirukoneswaram Kovil in Trincomalee.",
      "Discover peaceful Dutch-fort heritage, lighthouse views, and serene \"singing fish\" lagoon waters in authentic Batticaloa.",
      "Catch mellow point-break waves, sunrise Pottuvil Lagoon safaris, or Kumana bird & leopard drives from Arugam Bay.",
      "Climb into cool highland tea ridges in Ella for Little Adam's Peak and the Nine Arch Bridge before returning to Colombo."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Coastal Rest in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beachfront Retreat"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Arrive smoothly and unwind beside Negombo's lagoon, resting comfortably before your island-wide eastern adventure begins."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Ancient Kingdom of UNESCO Anuradhapura",
        "drive": "Negombo → Anuradhapura · ~4 hrs · ~180 km",
        "stops": [
          "Jaya Sri Maha Bodhi",
          "Ruwanwelisaya Stupa",
          "Mihintale Sunset Hill"
        ],
        "meals": "Breakfast",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Journey north into Sri Lanka's first ancient capital to walk softly beside towering third-century BCE stupas and climb serene Mihintale Hill at golden hour."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sigiriya Lion Rock & Jungle Lodge Evening",
        "drive": "Anuradhapura → Sigiriya · ~1.5 hrs · ~75 km",
        "stops": [
          "Sigiriya Lion Rock Fortress (UNESCO)",
          "Optional Minneriya Wild Elephant Safari"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Short scenic transfer south to Sigiriya. Ascend King Kashyapa's sky palace (or pair it with an afternoon elephant safari at Minneriya) before unwinding beneath dry-zone forest trees."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Northeast to Trincomalee & Nilaveli Shores",
        "drive": "Sigiriya → Trincomalee · ~2.5 hrs · ~110 km",
        "stops": [
          "Fort Frederick & Thirukoneswaram Kovil",
          "Nilaveli Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Reach the sparkling turquoise waters of Trincomalee by early afternoon. Visit Swami Rock's dramatic clifftop shrine before sinking your toes into Nilaveli's white sands."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Pigeon Island Marine Snorkeling & Beach Leisure",
        "drive": "Local Boat Crossing · ~15 mins",
        "stops": [
          "Pigeon Island Marine National Park",
          "Nilaveli Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Glide by boat to Pigeon Island to snorkel coral gardens and spot reef turtles in clear summer seas, keeping the afternoon completely free for swimming and quiet coastal dining."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Lagoon Culture & Coastal Fort in Batticaloa",
        "drive": "Trincomalee → Pasikudah Pause → Batticaloa · ~3 hrs · ~135 km",
        "stops": [
          "Pasikudah Bay Lunch Pause",
          "17th-Century Batticaloa Dutch Fort",
          "Kallady Lagoon & Lighthouse"
        ],
        "meals": "Breakfast",
        "overnight": "Batticaloa",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Follow the coast past Pasikudah down into charming, unhurried Batticaloa — an authentic lagoon town famed for its Dutch-era waterfront fort, red-and-white lighthouse, and fragrant eastern Tamil seafood curries."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Down the Wild Southeast Coast to Arugam Bay",
        "drive": "Batticaloa → Arugam Bay · ~2.75 hrs · ~115 km",
        "stops": [
          "Coastal Fishing Villages",
          "Main Point & Peanut Farm Beach",
          "Arugam Bay"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Cruise south alongside golden sandbars and rice paddies into laid-back Arugam Bay, Sri Lanka's celebrated summer surf sanctuary framed by palm groves and wild elephant wetlands."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Arugam Bay Surf, Quiet Coves & Pottuvil Lagoon",
        "drive": "Local Tuk-Tuk / Private Hops · ~20 mins",
        "stops": [
          "Beginner or Intermediate Surf Session",
          "Pottuvil Mangrove Lagoon Sunrise Safari",
          "Whiskey Point"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Paddle out at beginner-friendly Baby Point or Whiskey Point (or simply relax beneath a palm cabana), then drift through Pottuvil Lagoon in a silent wooden boat surrounded by elephants, crocodiles, and kingfishers."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Kumana National Park Safari or Barefoot Surf Leisure",
        "drive": "Optional Kumana Park Transfer · ~1 hr",
        "stops": [
          "Optional Kumana National Park 4×4 Safari (Leopards & Wetland Birds)",
          "Kudumbigala Monastery View",
          "Beach Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": "Private dawn 4×4 safari inside Kumana National Park with picnic breakfast.",
        "desc": "Keep a third coastal day purely for ocean rhythm — or venture south into quiet, crowd-free Kumana National Park to track leopards, sloth bears, and nesting waterbirds in untamed coastal jungle."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Mountain Ascent from Arugam Bay to Misty Ella",
        "drive": "Arugam Bay → Ella · ~3.25 hrs · ~135 km",
        "stops": [
          "Lahugala Elephant Corridor",
          "Ravana Falls",
          "Ella Gap Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Watch wild elephants grazing along Lahugala Tank as you leave the coast and climb steeply into cool, green mountain ridges. Arrive in Ella as refreshing highland mist replaces the ocean breeze."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Nine Arch Bridge, Little Adam's Peak & Tea Terraces",
        "drive": "Local Ella Touring · ~20 mins",
        "stops": [
          "Little Adam's Peak Sunrise",
          "Nine Arch Bridge",
          "Halpewatte Tea Estate Tasting"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Walk gently up Little Adam's Peak, admire trains curving across the stone Nine Arch Bridge, and savor high-grown Ceylon tea overlooking deep green valleys on your final mountain evening."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Express Highway Descent to CMB Airport",
        "drive": "Ella → CMB Airport · ~5 hrs via Southern Expressway · ~240 km",
        "stops": [
          "Scenic Southern Descent",
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "After a calm breakfast overlooking Ella Gap, descend comfortably onto the Southern Expressway for your smooth private drop-off at Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 12 days.",
      "11 nights curated boutique, beach, and hillside stays in your chosen tier with daily breakfast.",
      "Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur lodging.",
      "Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners (half-board option available), and personal beverages.",
      "Heritage site tickets, Pigeon Island boat/permit, surf board rental/lessons, and optional Kumana or Minneriya 4×4 safaris.",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Do you need to be a surfer to enjoy Arugam Bay?",
        "a": "Not at all! Even if you never touch a surfboard, Arugam Bay offers secluded golden coves, sunrise mangrove safaris in Pottuvil Lagoon, crowd-free leopard safaris in Kumana National Park, and relaxed bohemian beachfront cafés."
      },
      {
        "q": "Is the 12-day East Coast route suitable for families with older children or teens?",
        "a": "Yes — it is one of Sri Lanka's best summer family adventures, mixing beginner surf lessons, snorkeling, elephant safaris, and light highland walks during July and August school holidays."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Active East-Coast Heritage, Surf & Highland Hikes",
    "approxDistanceKm": "~1,100 km total",
    "avgDailyDrive": "2.5–4 hrs on transfer days (1 scenic expressway return from Ella)",
    "suitability": [
      "Active Couples",
      "Surf & Nature Travelers",
      "May–Sep Summer Adventurers",
      "Families with Teens"
    ],
    "mealBasis": "Daily Breakfast (BB) · Vibrant Surf-Town & Highland Café Dining Flexible",
    "dietaryNote": "Arugam Bay and Ella are top Sri Lankan hubs for vegan, vegetarian, smoothie-bowl, gluten-free, and halal dining; Batticaloa and Trincomalee feature authentic Tamil veg and seafood kitchens.",
    "ticketGuidance": "Official tickets paid at cost or bundled: Anuradhapura (~USD 30), Sigiriya (~USD 35), Pigeon Island (~USD 25–35 pp + boat), optional Kumana National Park safari (~USD 35–42 permit + jeep), and Pottuvil Lagoon canoe (~USD 20–30). Surfboard rentals (~USD 10–15/day) and lessons in Arugam Bay paid locally.",
    "packingNote": "Dry-zone and eastern coast sunshine (30–35 C) shifting to crisp Ella mountain evenings (16–22 C). Pack surf rash guard, reef-safe sunscreen, sturdy trainers for Sigiriya and Little Adam's Peak, light fleece for Ella, modest temple wrap, and insect repellent.",
    "hotelExamples": "Indicative stay style: Arrival hotel in Negombo (1n), heritage stay in Anuradhapura (1n), jungle boutique lodge in Sigiriya (1n), beachfront resort in Trincomalee (2n), quiet lagoon heritage inn in Batticaloa (1n), stylish surf-boutique cabanas in Arugam Bay (3n), and valley-view sanctuary in Ella (2n)"
  },
  {
    "slug": "sri-lanka-east-coast-tour-package-14-days-13-nights",
    "title": "Sri Lanka East Coast Tour Package – 14 Days (13 Nights)",
    "category": "east-coast",
    "categoryLabel": "East Coast Tours",
    "type": "round",
    "days": 14,
    "nights": 13,
    "duration": "14 Days / 13 Nights",
    "badge": "GRAND SUMMER ODYSSEY",
    "bestseller": false,
    "tagline": "Two glorious summer weeks weaving untamed Wilpattu leopard forests, ancient Anuradhapura, every jewel of the sunlit East Coast, misty Ella's highland railway, and royal Kandy.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "May – September (Peak East Coast Sunshine, Wilpattu & Minneriya Season)",
    "seasonKeys": [
      "may-sep"
    ],
    "pace": "Unhurried Grand Odyssey · ~2.5–3.75 hrs on transfer days with multi-night stays",
    "idealFor": "Summer holidaymakers, couples & families seeking Sri Lanka's ultimate two-week May–Sep grand loop",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 670,
      "3-star": 1280,
      "4-star": 1940,
      "5-star": 3350
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/wilpattu-national-park.webp",
    "gallery": [
      {
        "src": "assets/images/tours/wilpattu-national-park.webp",
        "alt": "Spotted chital deer herd grazing beside a tranquil villu lake in Wilpattu National Park"
      },
      {
        "src": "assets/images/sltda/arugambay.webp",
        "alt": "Indian Ocean right-hand surf swells and palms at Arugam Bay"
      },
      {
        "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
        "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
      },
      {
        "src": "assets/images/sltda/minneriya.webp",
        "alt": "Wild elephant herd gathering beside ancient Minneriya tank"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Wilpattu",
        "destId": "wilpattu"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Trincomalee",
        "destId": "trincomalee"
      },
      {
        "name": "Pasikudah",
        "destId": "pasikudah"
      },
      {
        "name": "Arugam Bay",
        "destId": "arugam-bay"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      }
    ],
    "atAGlance": {
      "duration": "14 Days / 13 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Unhurried Grand Odyssey · ~2.5–3.75 hrs on transfer days with multi-night stays",
      "bestSeason": "May – September (Peak East Coast Sunshine, Wilpattu & Minneriya Season)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "When you have two full weeks between May and September, Sri Lanka rewards you with an unmatched grand arc of sunshine and wilderness. Begin on the wild northwest frontier tracking leopards and sloth bears around Wilpattu's tranquil sand-rimmed lakes (villus), step back two millennia in UNESCO Anuradhapura, and then spend a radiant full week island-hopping down the dry East Coast — snorkeling Trincomalee's coral gardens, wading Pasikudah's calm lagoon, and unwinding in Arugam Bay's wild coastal bays.\n\nComplete your grand loop by climbing into cool emerald mountains in Ella, riding the legendary highland blue train north toward Kandy, and experiencing the sacred evening drums of the Temple of the Sacred Tooth Relic — all privately chauffeured at a gracious, restorative pace.",
    "storyParagraphs": [
      "When you have two full weeks between May and September, Sri Lanka rewards you with an unmatched grand arc of sunshine and wilderness. Begin on the wild northwest frontier tracking leopards and sloth bears around Wilpattu's tranquil sand-rimmed lakes (villus), step back two millennia in UNESCO Anuradhapura, and then spend a radiant full week island-hopping down the dry East Coast — snorkeling Trincomalee's coral gardens, wading Pasikudah's calm lagoon, and unwinding in Arugam Bay's wild coastal bays.",
      "Complete your grand loop by climbing into cool emerald mountains in Ella, riding the legendary highland blue train north toward Kandy, and experiencing the sacred evening drums of the Temple of the Sacred Tooth Relic — all privately chauffeured at a gracious, restorative pace."
    ],
    "highlights": [
      "Private 4×4 game drive inside crowd-free Wilpattu National Park — Sri Lanka's largest and most atmospheric leopard sanctuary.",
      "Walk among 2,300-year-old stupas and forest monasteries in UNESCO sacred Anuradhapura.",
      "Experience all three East Coast moods: Pigeon Island snorkeling (Trincomalee), shallow reef-protected swimming (Pasikudah), and golden surf & lagoon wildlife (Arugam Bay).",
      "Ascend into cool Ella for Little Adam's Peak, Nine Arch Bridge, and the celebrated highland scenic railway toward Kandy.",
      "Conclude with sacred Kandy temple rituals and Peradeniya Royal Botanical Gardens before your effortless airport drop-off."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Negombo Coastal Evening",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beachfront Check-In"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Arrive smoothly to a warm greeting and settle into your Negombo coastal retreat just minutes from the airport."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Northwest Wilderness: Arrival at Wilpattu National Park",
        "drive": "Negombo → Wilpattu · ~3.25 hrs · ~145 km",
        "stops": [
          "Northwest Coconut Coast",
          "Wilpattu Jungle Camp",
          "Optional Evening Nature Walk"
        ],
        "meals": "Breakfast",
        "overnight": "Wilpattu",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Drive north into tranquil dry-zone woodland bordering Wilpattu National Park. Check into a serene safari lodge or tented bush camp where hornbills and deer wander the quiet perimeter."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Dawn Private Wilpattu Leopard Safari & Sacred Anuradhapura",
        "drive": "Wilpattu Safari (4–5 hrs) + Wilpattu → Anuradhapura · ~1 hr · ~45 km",
        "stops": [
          "Wilpattu National Park Private 4×4 Game Drive",
          "Anuradhapura Ancient City"
        ],
        "meals": "Breakfast (packed safari breakfast)",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enter Wilpattu at first light in a private 4×4 jeep to follow quiet sandy forest tracks around natural rainwater lakes (villus), watching for elusive Sri Lankan leopards, sloth bears, and spotted deer. Afternoon short hop to peaceful Anuradhapura."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Ancient Stupas of Anuradhapura to Sunlit Trincomalee",
        "drive": "Anuradhapura → Trincomalee · ~2.25 hrs · ~105 km",
        "stops": [
          "Jaya Sri Maha Bodhi & Ruwanwelisaya",
          "Trincomalee Bay",
          "Nilaveli White Sand Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Explore Anuradhapura's sacred monuments during the gentle morning cool before gliding east onto the sparkling turquoise coast of Trincomalee and Nilaveli."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Pigeon Island Snorkeling & Clifftop Thirukoneswaram",
        "drive": "Local Trincomalee & Boat Crossing · ~25 mins",
        "stops": [
          "Pigeon Island Marine National Park",
          "Fort Frederick & Thirukoneswaram Kovil",
          "Beach Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Spend the morning drifting over clear coral reefs at Pigeon Island and the golden late afternoon admiring sweeping ocean cliffs from Swami Rock inside Fort Frederick."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Coastal Hop to Calm Pasikudah Bay",
        "drive": "Trincomalee → Pasikudah · ~2.5 hrs · ~115 km",
        "stops": [
          "Scenic Lagoon Drive",
          "Pasikudah Shallow Turquoise Bay"
        ],
        "meals": "Breakfast",
        "overnight": "Pasikudah",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Drive down the eastern shoreline to Pasikudah, checking straight into beachfront calm beside Sri Lanka's gentlest reef-protected swimming lagoon."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Pure Coastal Leisure in Pasikudah & Kalkudah",
        "drive": "Rest Day · Zero Driving",
        "stops": [
          "Pasikudah Lagoon",
          "Kalkudah Palm Beach",
          "Optional Half-Day Polonnaruwa Ruins"
        ],
        "meals": "Breakfast",
        "overnight": "Pasikudah",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy a restorative full day at your own rhythm — swimming, kayaking, spa rest, or an effortless optional visit inland to medieval Polonnaruwa."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Batticaloa Lagoons South to Arugam Bay",
        "drive": "Pasikudah → Batticaloa → Arugam Bay · ~3.25 hrs · ~145 km",
        "stops": [
          "Batticaloa Dutch Fort & Lagoon Lunch",
          "Arugam Bay Coastal Check-In"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Pause in historic Batticaloa for waterfront fort views and authentic eastern curry before arriving in relaxed Arugam Bay by mid-afternoon."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Arugam Bay Surf, Pottuvil Lagoon & Coastal Wilds",
        "drive": "Local Coastal Hops · ~25 mins",
        "stops": [
          "Pottuvil Mangrove Lagoon Sunrise Boat",
          "Baby Point / Whiskey Point Beach",
          "Sunset Café"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Glide through Pottuvil Lagoon at dawn watching wild elephants and waterbirds, then spend the afternoon surfing mellow swells or lounging in quiet coastal bays."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Kumana National Park Safari or Barefoot Surf Day",
        "drive": "Optional Kumana Transfer · ~1 hr",
        "stops": [
          "Optional Kumana Bird & Leopard Safari",
          "Peanut Farm Cove",
          "Arugam Bay Evening"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Choose between a private wildlife morning in untamed Kumana National Park or one final barefoot day soaking up Arugam Bay's sunlit Indian Ocean rhythm."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Mountain Ascent to Misty Ella",
        "drive": "Arugam Bay → Ella · ~3.25 hrs · ~135 km",
        "stops": [
          "Lahugala Elephant Corridor",
          "Ravana Falls",
          "Ella Mountain Ridge"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Climb away from the golden eastern plains into refreshing emerald cloud forests, arriving at your Ella hillside retreat overlooking dramatic valley ridges."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Ella Ridges, Nine Arch Bridge & Tea Tasting",
        "drive": "Local Ella Exploration · ~20 mins",
        "stops": [
          "Little Adam's Peak",
          "Nine Arch Bridge",
          "Single-Origin Ceylon Tea Estate"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Walk softly up Little Adam's Peak at sunrise, watch trains cross the arched viaduct of Nine Arch Bridge, and tour a working highland tea estate before relaxing on your mountain veranda."
      },
      {
        "badge": "Day 13",
        "day": "Day 13",
        "timeWindow": null,
        "title": "Iconic Highland Scenic Railway to Royal Kandy",
        "drive": "Ella → Nanu Oya / Peradeniya (Scenic Rail ~3–6 hrs; luggage goes privately by car) → Kandy",
        "stops": [
          "Scenic Highland Blue Train",
          "Ramboda Tea Hills",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Stop overnight in Nuwara Eliya on Day 13 if you have an extra day to split the rail journey.",
        "desc": "Board the celebrated highland railway through emerald tea hills and cascading waterfalls while your chauffeur transfers your bags privately and meets you seamlessly to bring you into sacred Kandy for evening temple ceremonies."
      },
      {
        "badge": "Day 14",
        "day": "Day 14",
        "timeWindow": null,
        "title": "Peradeniya Botanical Gardens & Airport Farewell",
        "drive": "Kandy → CMB Airport · ~3.25 hrs · ~105 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Stroll Peradeniya's royal palm avenues in cool morning air before a calm, timely private transfer to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 14 days.",
      "13 nights curated safari, beachfront, mountain, and heritage accommodations in your chosen tier with daily breakfast.",
      "Airport meet-and-greet, fuel, parking, tolls, and chauffeur accommodation.",
      "Dedicated private 4×4 jeep for Wilpattu morning safari + highland scenic rail seat coordination.",
      "Daily bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners (half-board option available), and personal beverages.",
      "National park entrance fees (Wilpattu, optional Kumana), UNESCO site tickets, Pigeon Island boat/permit, and surf gear.",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Why does this itinerary visit Wilpattu instead of Yala for wildlife?",
        "a": "Wilpattu lies right along the northern corridor leading into Anuradhapura and the East Coast, stays open throughout May–September without Yala's September conservation closure, and offers far quieter, crowd-free forest trails."
      },
      {
        "q": "Can we ride just the most scenic 3-hour section of the highland train (Ella to Nanu Oya) on Day 13 instead of the full 6-hour ride to Kandy?",
        "a": "Yes — that is our most popular insider trick! Riding Ella to Nanu Oya captures the most dramatic bridges and tea valleys in 3 comfortable hours, after which your private AC car whisks you smoothly into Kandy with zero fatigue."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Balanced Grand Summer Loop with Safari, Surf & Rail",
    "approxDistanceKm": "~960 km total (plus ~130 km scenic rail option)",
    "avgDailyDrive": "2.5–3.75 hrs on transfer days (multi-night beach & hill stays)",
    "suitability": [
      "May–Sep Summer Holidaymakers",
      "Couples",
      "Active Families (8+)",
      "Wildlife, Surf & Culture Seekers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board Recommended at Wilpattu & Pasikudah",
    "dietaryNote": "Full vegetarian, vegan, halal, and allergen-friendly support island-wide; remote Wilpattu bush lodges work best with pre-arranged half-board dining.",
    "ticketGuidance": "Private 4x4 Wilpattu safari jeep with tracker and Ella–Kandy scenic rail seat coordination are included. Government permits itemized at cost or pre-bundled: Wilpattu DWC permit (~USD 35–42 pp), Anuradhapura (~USD 30), Pigeon Island (~USD 25–35 pp + boat), Temple of the Tooth (~USD 10), and optional Kumana safari.",
    "packingNote": "Spans dry northern parks (34 C), sunlit eastern bays (32 C), and cool Ella/Kandy highlands (16–24 C). Pack muted safari gear, reef-safe swimwear, light sweater and rain shell for Ella, trainers for ridge walks, and modest temple attire.",
    "hotelExamples": "Indicative stay style: Coastal hotel in Negombo (1n), intimate wildlife camp near Wilpattu (1n), heritage hotel in Anuradhapura (1n), beachfront resort in Trincomalee (2n), calm-lagoon resort in Pasikudah (2n), boutique coastal cabanas in Arugam Bay (3n), hillside retreat in Ella (2n), and heritage hotel in Kandy (1n)"
  },
  {
    "slug": "sri-lanka-8-days-beach-tour-package",
    "title": "Sri Lanka 8 Days Beach Tour Package",
    "category": "beach",
    "categoryLabel": "Beach Escape Tours",
    "type": "round",
    "days": 8,
    "nights": 7,
    "duration": "8 Days / 7 Nights",
    "badge": "SOUTH COAST SUN",
    "bestseller": false,
    "tagline": "Eight golden, salt-aired days drifting down Sri Lanka's sunniest southern bays — from Bentota's quiet river estuaries and Hikkaduwa's coral turtles to UNESCO Galle Fort, Unawatuna, and Mirissa.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "November – April (Peak Calm South-West Seas & Whale Season)",
    "seasonKeys": [
      "nov-apr"
    ],
    "pace": "Ultra-Relaxed · Short Coastal Hops (~30–90 mins on transfer days)",
    "idealFor": "Winter-sun seekers, couples, families & slow coastal travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 390,
      "3-star": 760,
      "4-star": 1190,
      "5-star": 2150
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/unawatuna-golden-beach.webp",
    "gallery": [
      {
        "src": "assets/images/tours/unawatuna-golden-beach.webp",
        "alt": "Palm-fringed golden crescent bay and calm turquoise waters of Unawatuna Beach"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      },
      {
        "src": "assets/images/sltda/beruwela.webp",
        "alt": "Sunlit palm-lined coastal curve overlooking the golden sands of Beruwala"
      },
      {
        "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
        "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      },
      {
        "name": "Hikkaduwa",
        "destId": "hikkaduwa"
      },
      {
        "name": "Galle",
        "destId": "galle"
      },
      {
        "name": "Unawatuna",
        "destId": "unawatuna"
      },
      {
        "name": "Mirissa",
        "destId": null
      }
    ],
    "atAGlance": {
      "duration": "8 Days / 7 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Ultra-Relaxed · Short Coastal Hops (~30–90 mins on transfer days)",
      "bestSeason": "November – April (Peak Calm South-West Seas & Whale Season)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Sometimes the finest Sri Lanka holiday needs no long mountain drives at all — just warm Indian Ocean mornings, gentle reef snorkeling, candlelit coastal seafood, and short, scenic hops between distinct palm-fringed bays. This eight-day private beach escape strings together the southwest and south coast's most inviting stretches of sand, keeping driving legs brief so you spend maximum hours barefoot in the sunshine.\n\nFrom Bentota's glassy mangrove channels and Hikkaduwa's shallow turtle reefs to historic coral-walled Galle Fort, sheltered Unawatuna Bay, and the crescent sands of Mirissa, your private AC car and local host make every coastal move effortless — with expressway speed back to the airport on your final morning.",
    "storyParagraphs": [
      "Sometimes the finest Sri Lanka holiday needs no long mountain drives at all — just warm Indian Ocean mornings, gentle reef snorkeling, candlelit coastal seafood, and short, scenic hops between distinct palm-fringed bays. This eight-day private beach escape strings together the southwest and south coast's most inviting stretches of sand, keeping driving legs brief so you spend maximum hours barefoot in the sunshine.",
      "From Bentota's glassy mangrove channels and Hikkaduwa's shallow turtle reefs to historic coral-walled Galle Fort, sheltered Unawatuna Bay, and the crescent sands of Mirissa, your private AC car and local host make every coastal move effortless — with expressway speed back to the airport on your final morning."
    ],
    "highlights": [
      "Drift silently beneath Bentota and Madu River mangrove tunnels spotting kingfishers and water monitors.",
      "Snorkel beside green sea turtles and reef fish in Hikkaduwa's shallow marine sanctuary.",
      "Spend golden hour wandering the 17th-century Dutch ramparts, lighthouse, and quiet courtyard cafés of UNESCO Galle Fort.",
      "Swim in the sheltered turquoise horseshoe cove of Unawatuna and nearby Jungle Beach.",
      "Unwind for two full nights in Mirissa with optional seasonal blue-whale watching and beachfront sunset dining."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Breezy First Evening in Negombo",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beach Sunset"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Land smoothly to a warm local welcome and step straight onto Negombo's palm-lined beach within twenty-five minutes — resting effortlessly ahead of your southbound coastal journey."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Bentota Golden Sands & Mangrove Lagoon Safari",
        "drive": "Negombo → Bentota · ~2 hrs via Expressway · ~110 km",
        "stops": [
          "Bentota Beach",
          "Private Bentota / Madu River Mangrove Boat Cruise",
          "Optional Lunuganga Bawa Estate"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Glide smoothly south via expressway into Bentota's quiet, wide sands. Late afternoon, slip into a private wooden boat to explore tranquil river islands, cinnamon groves, and arched mangrove tunnels glowing in sunset light."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Coral Reefs & Sea Turtles at Hikkaduwa",
        "drive": "Bentota → Hikkaduwa · ~45 mins · ~36 km",
        "stops": [
          "Kosgoda Sea-Turtle Conservation Hatchery",
          "Hikkaduwa Coral Reef & Turtle Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Hikkaduwa",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Pause briefly at an ethical sea-turtle conservation hatchery in Kosgoda before arriving in vibrant Hikkaduwa. Spend the sunny afternoon snorkeling gentle shallows or sipping fresh king coconut along the sand."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Heritage UNESCO Galle Fort & Sheltered Unawatuna Bay",
        "drive": "Hikkaduwa → Galle → Unawatuna · ~40 mins · ~25 km",
        "stops": [
          "UNESCO Galle Dutch Fort",
          "Galle Lighthouse & Ramparts",
          "Unawatuna Crescent Bay"
        ],
        "meals": "Breakfast",
        "overnight": "Unawatuna / Galle",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Explore the cobbled streets, Dutch Reformed Church, and independent galleries of 17th-century Galle Fort before settling into nearby Unawatuna's sheltered turquoise horseshoe bay for two calm nights."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Unawatuna, Jungle Beach & Fort Courtyard Dining",
        "drive": "Local 10–15 min Coastal Hops",
        "stops": [
          "Unawatuna Bay Swim",
          "Rumassala Jungle Beach",
          "Galle Fort Golden-Hour Return"
        ],
        "meals": "Breakfast",
        "overnight": "Unawatuna / Galle",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Swim in calm morning water at Jungle Beach tucked beneath forested Rumassala headland, enjoy a quiet spa hour, and head back into Galle Fort at twilight for a memorable courtyard dinner."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Coastal Hop to Mirissa's Palm-Fringed Crescent",
        "drive": "Unawatuna → Mirissa · ~45 mins · ~32 km",
        "stops": [
          "Koggala & Weligama Scenic Coast",
          "Mirissa Beach",
          "Coconut Tree Hill Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "A short, breezy coastal drive brings you into Mirissa, where swaying palms curve around turquoise swells and golden cove headlands. Spend your afternoon swimming or watching sunset paint Coconut Tree Hill."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Seasonal Whale Watching & Barefoot Mirissa Leisure",
        "drive": "Rest Day · Optional Morning Harbour Transfer (10 mins)",
        "stops": [
          "Optional Ethical Blue-Whale & Dolphin Cruise (Nov–Apr)",
          "Secret Beach Cove",
          "Farewell Beachfront Seafood"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": "Private catamaran sunset sail along Weligama and Mirissa's headlands.",
        "desc": "Rise early for an optional responsible-operator boat excursion searching deep southern waters for migrating blue whales and spinner dolphins — or sleep in late and enjoy one last unhurried day beside the waves."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Smooth Southern Expressway Transfer to Airport",
        "drive": "Mirissa → CMB Airport · ~2.75 hrs via Southern Expressway · ~180 km",
        "stops": [
          "Leisurely Oceanfront Breakfast",
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Savor tropical fruit and fresh Ceylon coffee overlooking the ocean before your private chauffeur escorts you straight up the Southern Expressway to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 8 days.",
      "7 nights thoughtfully chosen beachfront and heritage boutique stays in your chosen tier with daily breakfast.",
      "Airport pickup/drop-off, fuel, parking, and all Southern Expressway tolls.",
      "Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners (half-board option available), and personal beverages.",
      "Optional Bentota riverboat charter, whale-watching cruise, snorkeling gear, or museum entry fees.",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Should we book this beach tour between May and September?",
        "a": "For May through September, southwest seas become choppy and rainy — we strongly recommend our sunlit East Coast Tour Packages (Trincomalee, Nilaveli & Pasikudah) for calm swimming during those months. Between November and April, this southern arc is pure golden perfection."
      },
      {
        "q": "Can we add a one-day wildlife safari to Yala or Udawalawe from Mirissa?",
        "a": "Easily! From Mirissa, both Udawalawe (~2 hrs) and Yala (~2.25 hrs) make wonderful private half-day or full-day wildlife excursions you can slot into Day 07."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Ultra-Relaxed Coastal Pace",
    "approxDistanceKm": "~440 km total",
    "avgDailyDrive": "30–90 mins on coastal hops (2.75 hrs expressway return)",
    "suitability": [
      "Winter-Sun Seekers (Nov–Apr)",
      "Couples",
      "Families (All Ages)",
      "Seniors & Slow Travelers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Coastal Seafood & Resort Half-Board Optional",
    "dietaryNote": "Effortless vegetarian, vegan, pescatarian, halal, and gluten-free dining across Bentota resorts, Galle Fort courtyards, Unawatuna, and Mirissa beach cafés.",
    "ticketGuidance": "All private AC coastal transfers and Southern Expressway tolls are included. Beaches and Galle Fort are free; optional activities paid directly at cost: Bentota/Madu River boat (~USD 25–35/boat), Hikkaduwa reef snorkeling (~USD 5–10), and seasonal Mirissa whale-watching cruise (~USD 45–65 pp).",
    "packingNote": "Warm, sunlit south-west coast (28–32 C; calmest swimming Nov–Apr). Pack lightweight resort attire, swimwear, reef-safe sunscreen, polarized sunglasses, wide-brim hat, flip-flops, and comfortable walking sandals for Galle Fort.",
    "hotelExamples": "Indicative stay style: Coastal hotel in Negombo (1n), palm-fringed beach resort in Bentota (1n), reef-side boutique hotel in Hikkaduwa (1n), colonial fort manor or cove resort in Galle/Unawatuna (2n), and golden-bay boutique resort in Mirissa (2n)"
  },
  {
    "slug": "sri-lanka-10-days-beach-tour-package",
    "title": "Sri Lanka 10 Days Beach Tour Package",
    "category": "beach",
    "categoryLabel": "Beach Escape Tours",
    "type": "round",
    "days": 10,
    "nights": 9,
    "duration": "10 Days / 9 Nights",
    "badge": "LAGOON TO SOUTH COAST",
    "bestseller": false,
    "tagline": "Ten sunlit coastal days pairing Kalpitiya's wild northwest dolphin pods and kite lagoons with Beruwala's golden reefs, UNESCO Galle Fort, Weligama surf bays, and Mirissa's serene coves.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "November – April (Peak Kalpitiya Dolphins & Calm Southern Seas)",
    "seasonKeys": [
      "nov-apr"
    ],
    "pace": "Relaxed Coastal Loop · 1 scenic expressway transit (~4 hrs), otherwise 30–90 min coastal hops",
    "idealFor": "Ocean lovers, snorkelers, dolphin/whale enthusiasts & winter-sun couples or families",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 495,
      "3-star": 960,
      "4-star": 1490,
      "5-star": 2690
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/mirissa-coconut-tree-hill.webp",
    "gallery": [
      {
        "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
        "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
      },
      {
        "src": "assets/images/sltda/kalpitiya.webp",
        "alt": "Sheltered northwest kitesurfing lagoon and sandy peninsula of Kalpitiya"
      },
      {
        "src": "assets/images/what-to-do/sun-and-beach.webp",
        "alt": "Golden sunrise palms silhouetted above Sri Lanka's southern Indian Ocean surf"
      },
      {
        "src": "assets/images/sltda/beruwela.webp",
        "alt": "Reef-sheltered Golden Mile waters and palms of Beruwala"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Kalpitiya",
        "destId": "kalpitiya"
      },
      {
        "name": "Beruwala",
        "destId": "beruwala"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      },
      {
        "name": "Galle",
        "destId": "galle"
      },
      {
        "name": "Weligama",
        "destId": "weligama"
      },
      {
        "name": "Mirissa",
        "destId": null
      }
    ],
    "atAGlance": {
      "duration": "10 Days / 9 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Relaxed Coastal Loop · 1 scenic expressway transit (~4 hrs), otherwise 30–90 min coastal hops",
      "bestSeason": "November – April (Peak Kalpitiya Dolphins & Calm Southern Seas)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Go beyond ordinary beach resorts with a ten-day coastal odyssey showcasing two wonderfully contrasting shorelines of Sri Lanka. Start north on the unspoiled sand-spit peninsula of Kalpitiya — famous for massive pods of acrobatic spinner dolphins, flat-water kitesurfing lagoons, and uncrowded Bar Reef snorkeling — before gliding smoothly down the western expressways to the lush, palm-fringed southern arc of Beruwala, Bentota, UNESCO Galle Fort, Weligama, and Mirissa.\n\nDesigned for ocean lovers who crave variety without hurried packing, every coastal hub grants unhurried morning light, salt-breeze verandas, and effortless private AC transfers.",
    "storyParagraphs": [
      "Go beyond ordinary beach resorts with a ten-day coastal odyssey showcasing two wonderfully contrasting shorelines of Sri Lanka. Start north on the unspoiled sand-spit peninsula of Kalpitiya — famous for massive pods of acrobatic spinner dolphins, flat-water kitesurfing lagoons, and uncrowded Bar Reef snorkeling — before gliding smoothly down the western expressways to the lush, palm-fringed southern arc of Beruwala, Bentota, UNESCO Galle Fort, Weligama, and Mirissa.",
      "Designed for ocean lovers who crave variety without hurried packing, every coastal hub grants unhurried morning light, salt-breeze verandas, and effortless private AC transfers."
    ],
    "highlights": [
      "Witness hundreds of wild spinner dolphins offshore and snorkel pristine Bar Reef from uncrowded Kalpitiya Peninsula.",
      "Enjoy flat-water kayaking or seasonal kitesurfing across serene Puttalam Lagoon.",
      "Unwind beside Beruwala's golden mile and drift through Bentota's quiet cinnamon-island mangroves.",
      "Stroll 17th-century UNESCO Galle Dutch Fort ramparts and take mellow beginner surf sessions in Weligama Bay.",
      "Cap your holiday with two languid nights in Mirissa featuring seasonal blue-whale cruises and sunset cove dining."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Negombo Coastal Rest",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Negombo Beach Retreat"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Arrive smoothly and unwind beside Negombo's oceanfront, resting well before heading north to wild Kalpitiya Peninsula."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "North to Unspoiled Kalpitiya Peninsula",
        "drive": "Negombo → Kalpitiya · ~3 hrs · ~135 km",
        "stops": [
          "Northwest Coastal Lagoons",
          "Kalpitiya Dutch Fort Exterior",
          "Sunset Sandbar"
        ],
        "meals": "Breakfast",
        "overnight": "Kalpitiya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Travel north past salt pans and coconut groves onto the slender, tranquil peninsula of Kalpitiya. Check into an eco-luxury coastal lodge nestled between lagoon and open ocean for two peaceful nights."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Kalpitiya Wild Spinner Dolphins & Bar Reef Snorkeling",
        "drive": "Morning Marine Boat Excursion · ~15 mins to jetty",
        "stops": [
          "Offshore Spinner Dolphin Watching (Nov–Apr)",
          "Bar Reef Marine Sanctuary Snorkeling",
          "Lagoon Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Kalpitiya",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Set out on crisp morning seas to watch joyful pods of spinner dolphins leaping beside the waves, followed by clear-water coral snorkeling at Bar Reef. Spend the golden afternoon kayaking the glassy lagoon or simply swinging in a beachfront hammock."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Smooth Highway Sweep South to Beruwala & Bentota",
        "drive": "Kalpitiya → Beruwala / Bentota · ~4.25 hrs via Expressway · ~235 km",
        "stops": [
          "Scenic Express Transit",
          "Beruwala Golden Beach",
          "Barberyn Lighthouse View"
        ],
        "meals": "Breakfast",
        "overnight": "Beruwala / Bentota",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Glide comfortably south down the island's expressways to the lush, calm beaches of Beruwala and Bentota, arriving in time for a warm Indian Ocean swim and sunset cocktails."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Bentota Mangroves, Bawa Gardens & Beachfront Calm",
        "drive": "Local 15–20 min Coastal Hops",
        "stops": [
          "Private Bentota River Mangrove Safari",
          "Optional Geoffrey Bawa Lunuganga Estate",
          "Beachfront Leisure"
        ],
        "meals": "Breakfast",
        "overnight": "Beruwala / Bentota",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Drift along Bentota's bird-rich mangrove estuaries in the morning cool, stroll the modernist tropical gardens of Lunuganga (optional), and spend a relaxed afternoon by the waves."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Heritage Romance Inside UNESCO Galle Fort",
        "drive": "Bentota → Galle · ~1.25 hrs · ~65 km",
        "stops": [
          "Kosgoda Sea-Turtle Hatchery",
          "UNESCO Galle Dutch Fort",
          "Flag Rock & Lighthouse Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Pause briefly at Kosgoda's sea-turtle hatchery before stepping inside 17th-century Galle Fort. Explore quiet colonial boutiques, maritime museums, and golden-hour ocean ramparts."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Weligama Bay Surf & Coastal Serenity",
        "drive": "Galle → Weligama · ~40 mins · ~28 km",
        "stops": [
          "Weligama Sandy Surf Bay",
          "Taprobane Island View",
          "Beachfront Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Weligama",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Hop smoothly to the wide, gently sloping sands of Weligama Bay — celebrated across Asia as one of the friendliest warm-water bays for first-time surfers and longboarders, with calm corners for effortless floating."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Mirissa Coves & Coconut Tree Hill",
        "drive": "Weligama → Mirissa · ~15 mins · ~7 km",
        "stops": [
          "Mirissa Main Bay",
          "Secret Beach Cove",
          "Coconut Tree Hill Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Just fifteen minutes down the coast, check into your boutique Mirissa sanctuary for your final two oceanfront nights — strolling between shaded coves and sunlit seafood cafés."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Mirissa Whale Waters or Pure Coastal Bliss",
        "drive": "Rest Day · Optional Morning Boat Transfer",
        "stops": [
          "Optional Ethical Blue-Whale Cruise (Nov–Apr)",
          "Reef Snorkeling",
          "Farewell Candlelit Seafood Dinner"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Spend your last full day entirely on your terms — searching offshore for blue whales at sunrise, enjoying an Ayurvedic massage, or savoring fresh grilled red snapper with toes in the sand."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Express Highway Departure to CMB Airport",
        "drive": "Mirissa → CMB Airport · ~2.75 hrs via Southern Expressway · ~180 km",
        "stops": [
          "Unhurried Coastal Breakfast",
          "Private CMB Airport Transfer"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Leave Mirissa refreshed and sun-kissed for a smooth, direct Southern Expressway transfer straight to your flight at Colombo Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 10 days.",
      "9 nights carefully vetted beachfront and heritage stays in your chosen tier with daily breakfast.",
      "Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and travel insurance.",
      "Lunches, dinners (half-board option available), and personal beverages.",
      "Optional marine excursions (Kalpitiya dolphin/Bar Reef boat, Bentota mangrove cruise, Mirissa whale watching, surf lessons).",
      "Voluntary gratuities."
    ],
    "faqs": [
      {
        "q": "Are dolphin and whale boat operators chosen ethically?",
        "a": "Yes — we partner exclusively with licensed marine skippers who respect whale-and-dolphin approach distances, cut engines calmly near pods, and never chase or encircle marine wildlife."
      },
      {
        "q": "Is Kalpitiya also good for kitesurfing?",
        "a": "Yes! Kalpitiya enjoys two world-class kitesurfing wind seasons: May–September (strong steady summer winds) and December–February (gentler winter thermal breezes, pairing beautifully with dolphin watching and south-coast sunshine)."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Relaxed Marine Excursions & Coastal Leisure",
    "approxDistanceKm": "~720 km total",
    "avgDailyDrive": "30–90 mins most days (1 expressway transit ~4.25 hrs Kalpitiya to Bentota)",
    "suitability": [
      "Ocean & Marine-Life Lovers",
      "Couples",
      "Families (6+)",
      "Snorkelers & Beginner Surfers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board Recommended in Kalpitiya",
    "dietaryNote": "Kalpitiya eco-resorts serve fresh catch alongside tailored vegetarian/vegan plates (half-board convenient on the quiet peninsula); Weligama, Galle, and Mirissa offer abundant vegan, halal, and gluten-free cafés.",
    "ticketGuidance": "Private AC vehicle and expressway tolls are included. Marine excursions are itemized cleanly or paid at cost: Kalpitiya spinner-dolphin & Bar Reef snorkel boat (~USD 60–90 per private boat), Bentota mangrove boat (~USD 25–35), Weligama beginner surf lesson (~USD 25–35), and seasonal Mirissa whale cruise (~USD 45–65 pp).",
    "packingNote": "Sunny coastal breezes from Kalpitiya to Mirissa (28–33 C; Nov–Apr prime sea calm). Pack UV rash guard, reef-safe sunblock, dry bag for boat outings, light windbreaker for morning dolphin boats, polarized sunglasses, and walking sandals.",
    "hotelExamples": "Indicative stay style: Arrival stay in Negombo (1n), beachfront eco-lodge on Kalpitiya Peninsula (2n), resort stay in Beruwala/Bentota (2n), heritage boutique hotel in Galle Fort (1n), surf-chic coastal hotel in Weligama (1n), and tranquil beachfront stay in Mirissa (2n)"
  },
  {
    "slug": "sri-lanka-15-days-wildlife-tour-package",
    "title": "Sri Lanka 15 Days Wildlife Tour Package",
    "category": "wildlife",
    "categoryLabel": "Wildlife & Safari Tours",
    "type": "round",
    "days": 15,
    "nights": 14,
    "duration": "15 Days / 14 Nights",
    "badge": "BESTSELLER",
    "bestseller": true,
    "tagline": "An extraordinary fifteen-day natural-history expedition spanning seven distinct Sri Lankan ecosystems — from Wilpattu and Yala leopards and Minneriya elephant herds to Knuckles cloud forests, Bundala wetlands, and UNESCO Sinharaja Rainforest.",
    "startEnd": "CMB Airport Arrival & Departure",
    "bestSeason": "Year-Round (Peak All-Island Dry Season Jan – Apr · Minneriya Gathering Jul – Oct) (Yala Block 1 Sep–Oct conservation closure seamlessly routed via Yala Block 5 / Udawalawe / Kumana)",
    "seasonKeys": [
      "nov-apr",
      "may-sep",
      "year-round"
    ],
    "pace": "Purposeful Expedition · 2-night sanctuary stays with ~2.5–4 hr inter-park hops",
    "idealFor": "Wildlife photographers, serious birdwatchers, naturalists & nature-loving families",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 780,
      "3-star": 1690,
      "4-star": 2590,
      "5-star": 4450
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/udawalawe-elephants.webp",
    "gallery": [
      {
        "src": "assets/images/tours/udawalawe-elephants.webp",
        "alt": "Wild Sri Lankan mother and baby elephant grazing in Udawalawe National Park"
      },
      {
        "src": "assets/images/tours/yala-leopard.webp",
        "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
      },
      {
        "src": "assets/images/sltda/minneriya.webp",
        "alt": "Wild elephant herd gathering beside ancient Minneriya tank"
      },
      {
        "src": "assets/images/sltda/bundala.webp",
        "alt": "Coastal wetland lagoons and migratory birds of Bundala National Park"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Wilpattu",
        "destId": "wilpattu"
      },
      {
        "name": "Minneriya",
        "destId": "minneriya"
      },
      {
        "name": "Knuckles Range",
        "destId": "knuckles-range"
      },
      {
        "name": "Horton Plains",
        "destId": "horton-plains"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Bundala",
        "destId": "bundala"
      },
      {
        "name": "Sinharaja",
        "destId": "sinharaja"
      }
    ],
    "atAGlance": {
      "duration": "15 Days / 14 Nights",
      "startEnd": "CMB Airport Arrival & Departure",
      "pace": "Purposeful Expedition · 2-night sanctuary stays with ~2.5–4 hr inter-park hops",
      "bestSeason": "Year-Round (Peak All-Island Dry Season Jan – Apr · Minneriya Gathering Jul – Oct) (Yala Block 1 Sep–Oct conservation closure seamlessly routed via Yala Block 5 / Udawalawe / Kumana)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "For an island of its intimate size, Sri Lanka ranks among the richest biodiversity hotspots on Earth — transitioning within hours from dry-zone leopard forests and ancient elephant reservoirs to misty montane cloud plains, coastal flamingo lagoons, and primary lowland rainforest alive with endemic bird flocks. This flagship fifteen-day private wildlife expedition connects all seven of the island's signature habitats in one fluid clockwise loop.\n\nRather than rushing through noisy park gates, every stop pairs private 4×4 safari jeeps and experienced local trackers or naturalist guides with tranquil eco-lodges and safari camps positioned right beside the wilderness — giving wildlife photographers, birders, and passionate nature lovers the patience that turns sightings into lifelong memories.",
    "storyParagraphs": [
      "For an island of its intimate size, Sri Lanka ranks among the richest biodiversity hotspots on Earth — transitioning within hours from dry-zone leopard forests and ancient elephant reservoirs to misty montane cloud plains, coastal flamingo lagoons, and primary lowland rainforest alive with endemic bird flocks. This flagship fifteen-day private wildlife expedition connects all seven of the island's signature habitats in one fluid clockwise loop.",
      "Rather than rushing through noisy park gates, every stop pairs private 4×4 safari jeeps and experienced local trackers or naturalist guides with tranquil eco-lodges and safari camps positioned right beside the wilderness — giving wildlife photographers, birders, and passionate nature lovers the patience that turns sightings into lifelong memories."
    ],
    "highlights": [
      "Track Sri Lankan leopards and sloth bears along tranquil forested villu lakes in crowd-free Wilpattu National Park.",
      "Witness free-roaming wild Asian elephant herds gathering along Minneriya / Kaudulla reservoir grasslands.",
      "Walk misty cloud-forest valleys in UNESCO Knuckles Conservation Forest and trek Horton Plains to World's End spotting endemic whistling thrush and sambar deer.",
      "Embark on dawn and dusk private 4×4 game drives inside iconic Yala National Park plus Ramsar-listed coastal bird wetlands at Bundala.",
      "Step beneath towering primary canopy inside UNESCO Sinharaja Rainforest with an expert naturalist spotting red-faced malkoha, blue magpie, and mixed-species feeding flocks."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Airport Welcome & Muthurajawela Wetland Fringe (Negombo)",
        "drive": "CMB Airport → Negombo · ~25 mins · ~12 km",
        "stops": [
          "CMB Airport Meet & Greet",
          "Optional Muthurajawela Marsh Sunset Birding Boat"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Meet your naturalist-savvy chauffeur-guide at CMB Airport and unwind by Negombo's lagoon. Early arrivals can take a gentle sunset boat glide through Muthurajawela wetlands to spot purple herons, brahminy kites, and crocodiles."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Northwest Wilderness Arrival at Wilpattu National Park",
        "drive": "Negombo → Wilpattu · ~3.25 hrs · ~145 km",
        "stops": [
          "Wilpattu Forest Lodge Check-In",
          "Afternoon Private 4×4 Introductory Game Drive"
        ],
        "meals": "Breakfast",
        "overnight": "Wilpattu",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Drive north to the forested perimeter of Wilpattu — Sri Lanka's oldest and largest national park. Head out on a quiet late-afternoon 4×4 drive past sandy rainwater lakes searching for leopards, spotted deer, and Malabar pied hornbills."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Full-Day Immersion Inside Wilpattu National Park",
        "drive": "Private 4×4 Safari Tracks inside Wilpattu",
        "stops": [
          "Wilpattu Deep Forest Villus",
          "Dawn & Afternoon Tracking (or Full-Day Expedition with Picnic)"
        ],
        "meals": "Breakfast (packed bush breakfast)",
        "overnight": "Wilpattu",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enter right at 06:00 AM when nocturnal tracks are fresh on the red sand. Enjoy patient, crowd-free tracking for Sri Lankan leopard, sloth bear, barking deer, and nesting waterbirds across tranquil inner villus."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Wild Elephant Corridor: Minneriya / Kaudulla National Park",
        "drive": "Wilpattu → Habarana / Minneriya · ~2.5 hrs · ~110 km",
        "stops": [
          "Habarana Eco-Lodge",
          "Afternoon Private 4×4 Elephant Safari at Minneriya (or Kaudulla / Hurulu)"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Cross the dry-zone heartland to Habarana, then transfer into a private 4×4 jeep for golden-hour viewing of wild Asian elephant herds drinking and grazing along ancient king-built reservoir shores."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Dry-Zone Birding & Sigiriya Sanctuary Morning",
        "drive": "Local Sigiriya Forest Edge · ~30 mins",
        "stops": [
          "Sigiriya Sanctuary Dawn Birdwalk (Indian Pitta, Paradise Flycatcher)",
          "Optional Sigiriya Rock or Second Park Drive"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Walk the shaded wooded perimeter around Sigiriya Sanctuary at first light with binoculars — prime habitat for Sri Lanka grey hornbill, purple-faced langur, and migratory pittas — with an optional afternoon second safari or rock ascent."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Ascent into UNESCO Knuckles Mountain Range",
        "drive": "Habarana → Knuckles Foothills · ~2.75 hrs · ~105 km",
        "stops": [
          "Matale Valley Ascent",
          "Eco-Mountain Lodge",
          "Evening Cloud-Forest Briefing"
        ],
        "meals": "Breakfast",
        "overnight": "Knuckles Range",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Leave dry-zone plains behind and climb into the rugged, mist-draped ridges of the UNESCO Knuckles Conservation Forest — a biodiversity sanctuary rich in endemic lizards, highland orchids, and crystal mountain streams."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Guided Cloud-Forest Biodiversity Trek in Knuckles",
        "drive": "Guided Foot Trails inside Knuckles Conservation Area",
        "stops": [
          "Cloud-Forest Ridge Walk",
          "Terraced Village Streams",
          "Endemic Flora & Amphibian Spotting"
        ],
        "meals": "Breakfast (picnic trail lunch optional)",
        "overnight": "Knuckles Range",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Set out with a specialist local mountain naturalist through cardamom-scented forest trails and cascading streams, searching for rare horn-nosed lizards, layard's parakeets, and sweeping misty valley panoramas."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "High-Elevation Tea Country to Horton Plains Gateway",
        "drive": "Knuckles → Nuwara Eliya / Pattipola · ~4 hrs · ~120 km",
        "stops": [
          "Highland Tea Valleys",
          "Victoria Park Endemic Birding (Kashmir Flycatcher / Pied Thrush)"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya / Horton Plains Gateway",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Wind south through central tea estates into crisp 1,900-meter mountain air near Horton Plains, pausing in Nuwara Eliya's leafy Victoria Park for effortless late-afternoon highland birding."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Dawn Montane Trek at UNESCO Horton Plains & Descent to Yala",
        "drive": "Horton Plains (9 km loop) + Nuwara Eliya → Yala · ~4 hrs · ~155 km",
        "stops": [
          "Horton Plains National Park (World's End, Baker's Falls, Sambar Deer & Highland Endemics)",
          "Yala Wilderness Camp"
        ],
        "meals": "Breakfast (packed early breakfast)",
        "overnight": "Yala",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Walk Horton Plains' rolling patana grasslands at dawn before mist closes over the sheer drop of World's End, spotting shaggy sambar deer, bear monkeys, and dull-blue flycatchers. Descend smoothly to your Yala jungle lodge by evening."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Private Dawn & Dusk 4×4 Safaris Inside Yala National Park",
        "drive": "Private 4×4 Game Drives Inside Yala (Block 1 & quieter Block 5)",
        "stops": [
          "Yala Dawn Leopard Tracking",
          "Midday Camp Siesta",
          "Golden-Hour Lagoon Drive"
        ],
        "meals": "Breakfast",
        "overnight": "Yala",
        "dropOff": null,
        "optionalUpgrade": "Full-day continuous bush expedition inside Yala with shaded picnic lunch by the Menik River.",
        "desc": "Spend a dedicated full wildlife day in Yala — entering at 06:00 AM when leopards patrol sandy tracks and returning after a quiet midday rest for an afternoon loop across coastal dunes, granite boulders, and crocodile-lined waterholes."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Ramsar Wetlands of Bundala National Park",
        "drive": "Yala ↔ Bundala · ~45 mins each way · ~35 km",
        "stops": [
          "Bundala National Park Private 4×4 Safari",
          "Coastal Lagoons & Migratory Waders",
          "Tissa Wewa Dusk"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Trade busy jeep tracks for the serene coastal lagoons of UNESCO/Ramsar-listed Bundala National Park — a paradise for painted storks, black-necked storks, spoonbills, golden jackals, estuarine crocodiles, and seasonal greater flamingos (Nov–Mar)."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Journey West to UNESCO Sinharaja Primary Rainforest",
        "drive": "Yala → Sinharaja (Deniyaya or Kudawa Gate) · ~3.5 hrs · ~150 km",
        "stops": [
          "Optional Udawalawe Elephant Transit Home Observation en route",
          "Sinharaja Rainforest Eco-Lodge"
        ],
        "meals": "Breakfast",
        "overnight": "Sinharaja",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Travel west across southern foothills (pausing respectfully at Udawalawe's ethical Elephant Transit Home viewing platform if desired) before checking into an intimate eco-lodge nestled beside the emerald canopy of UNESCO Sinharaja Rainforest."
      },
      {
        "badge": "Day 13",
        "day": "Day 13",
        "timeWindow": null,
        "title": "Deep Canopy Walk Inside UNESCO Sinharaja Rainforest",
        "drive": "Guided Rainforest Foot Expedition (5–7 hrs gentle trail pace)",
        "stops": [
          "Sinharaja Biosphere Reserve",
          "Mixed-Species Bird Flocks",
          "Giant Dipterocarp Canopy & Waterfall Stream"
        ],
        "meals": "Breakfast (packed trail lunch arranged)",
        "overnight": "Sinharaja",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Step beneath cathedral-tall rainforest trees with a seasoned Sinharaja naturalist tracker to witness Sri Lanka's famous mixed-species bird waves — searching for Sri Lanka blue magpie, red-faced malkoha, green-billed coucal, purple-faced leaf monkeys, and vivid endemic reptiles."
      },
      {
        "badge": "Day 14",
        "day": "Day 14",
        "timeWindow": null,
        "title": "Rainforest Dawn Birding & Final Evening in Negombo / Colombo",
        "drive": "Sinharaja → Colombo / Negombo · ~3.75 hrs via Southern Expressway · ~155 km",
        "stops": [
          "Morning Veranda Birding at Eco-Lodge",
          "Express Drive North",
          "Coastal Farewell Dinner"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo / Negombo",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Enjoy one last chorus of forest cicadas and barbets from your lodge veranda over hot Ceylon coffee before joining the Southern Expressway north for a restful final evening by the coast."
      },
      {
        "badge": "Day 15",
        "day": "Day 15",
        "timeWindow": null,
        "title": "Leisurely Morning & Private Airport Departure",
        "drive": "Colombo / Negombo → CMB Airport · ~30–45 mins",
        "stops": [
          "Private CMB Airport Drop-Off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": null,
        "desc": "Depart refreshed with an extraordinary catalog of Sri Lanka's wild habitats, escorted effortlessly to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private air-conditioned vehicle and wildlife-experienced licensed English-speaking chauffeur-guide for all 15 days.",
      "14 nights curated safari lodges, tented camps, cloud-forest eco-retreats, and boutique stays in your chosen tier with daily breakfast.",
      "Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.",
      "Dedicated private 4×4 safari jeeps with local trackers across Wilpattu, Minneriya, Yala, and Bundala + naturalist trekking coordination for Knuckles and Sinharaja.",
      "Daily chilled bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee."
    ],
    "notIncluded": [
      "International flights, Sri Lanka Visa (ETA), and personal travel insurance.",
      "Lunches, dinners (full-board bush dining strongly recommended & available on request at remote lodges), and personal beverages.",
      "Official Department of Wildlife Conservation national park entry permits (Wilpattu, Minneriya, Horton Plains, Yala, Bundala, Sinharaja) (itemized transparently or pre-bundled on request).",
      "Binoculars/telephoto lens rental and voluntary gratuities for chauffeur, trackers, and naturalists."
    ],
    "faqs": [
      {
        "q": "Do we need special gear for Sinharaja Rainforest and Knuckles cloud-forest walks?",
        "a": "Bring lightweight long-sleeved neutral clothing, breathable hiking shoes with good grip, a light rain poncho, and binoculars. Our Sinharaja naturalist guides provide clean cotton leech socks before entering damp forest trails — a routine, painless part of healthy rainforest ecosystems."
      },
      {
        "q": "Can we upgrade to a dedicated specialist wildlife/birding naturalist guide for the entire 15 days?",
        "a": "Yes — for keen wildlife photographers or twitchers aiming for all 34 Sri Lankan endemic birds, we can pair your private vehicle with a nationally licensed naturalist-ornithologist from Day 01 to Day 15."
      },
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      }
    ],
    "physicalRating": 4,
    "physicalLabel": "4/5 · Active Expedition with 4x4 Safaris & Rainforest Treks",
    "approxDistanceKm": "~1,020 km total (plus extensive 4x4 park tracks)",
    "avgDailyDrive": "2.5–4 hrs on inter-park days (2-night sanctuary bases)",
    "suitability": [
      "Wildlife Photographers",
      "Serious Birdwatchers",
      "Naturalists",
      "Active Nature-Loving Families (10+)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Full-Board Bush Dining Strongly Recommended at Remote Wildlife Lodges",
    "dietaryNote": "Safari camps, Knuckles eco-retreats, and Sinharaja rainforest lodges readily prepare vegetarian, vegan, gluten-free, and halal bush meals plus early dawn packed breakfasts when notified in advance.",
    "ticketGuidance": "Private 4x4 safari jeeps with local trackers (Wilpattu, Minneriya, Yala, Bundala) and naturalist trek coordination (Knuckles, Sinharaja) are included. Official DWC/Forest Department permits are itemized transparently at cost or pre-bundled: ~USD 35–42 per adult each at Wilpattu, Minneriya, Horton Plains, Yala, and Bundala, plus ~USD 12–15 + mandatory local forest guide at Sinharaja.",
    "packingNote": "All major Sri Lankan ecosystems: hot dry parks (34 C), chilly 2,100 m Horton Plains dawn (6–12 C), misty Knuckles trails, and humid Sinharaja rainforest (26 C). Pack neutral safari clothes, warm fleece/beanie, waterproof trail boots, leech socks (provided or packable), rain poncho, insect repellent, dust bag, and binoculars.",
    "hotelExamples": "Indicative stay style: Coastal hotel in Negombo (1n), tented safari camp near Wilpattu (2n), forest eco-lodge near Habarana/Minneriya (2n), mountain conservation retreat in Knuckles foothills (2n), highland lodge near Horton Plains/Nuwara Eliya (1n), bush safari lodge near Yala/Tissamaharama (3n), rainforest eco-lodge at Sinharaja edge (2n), and departure hotel in Colombo/Negombo (1n)"
  },
  {
    "slug": "08-days-sightseeing-tour-package",
    "title": "08 Days Sightseeing Tour Package",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 8,
    "nights": 7,
    "duration": "8 Days / 7 Nights",
    "badge": "CULTURE, RAIL & FORT",
    "bestseller": false,
    "tagline": "An unhurried eight-day cultural and scenic rail circuit from Sigiriya and Dambulla through Kandy, Nuwara Eliya, and Ella to sunset ramparts in Galle Fort.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Cultural & Highlands Year-Round)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Balanced · 2.5–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 365,
      "3-star": 620,
      "4-star": 865,
      "5-star": 1450
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/nine-arch-bridge-train.webp",
    "gallery": [
      {
        "src": "assets/images/tours/nine-arch-bridge-train.webp",
        "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "8 Days / 7 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Balanced · 2.5–3.5 hrs/day",
      "bestSeason": "Nov – Apr (Cultural & Highlands Year-Round)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Crafted for travelers who love ancient architecture, misty mountain rail journeys, and boutique coastal towns more than dawn safari alarms, this eight-day loop gives extra breathing room to Sri Lanka’s three most photogenic landscapes: the Cultural Triangle, Ella’s emerald ridges, and UNESCO Galle Dutch Fort.\n\nWithout a long eastern safari detour, you enjoy calmer mornings across Sigiriya and Dambulla, a full scenic train crossing from tea country into Ella, two restorative highland nights, and lingering colonial sunsets over the Indian Ocean in Galle before an easy expressway return to Colombo Airport.",
    "storyParagraphs": [
      "Crafted for travelers who love ancient architecture, misty mountain rail journeys, and boutique coastal towns more than dawn safari alarms, this eight-day loop gives extra breathing room to Sri Lanka’s three most photogenic landscapes: the Cultural Triangle, Ella’s emerald ridges, and UNESCO Galle Dutch Fort.",
      "Without a long eastern safari detour, you enjoy calmer mornings across Sigiriya and Dambulla, a full scenic train crossing from tea country into Ella, two restorative highland nights, and lingering colonial sunsets over the Indian Ocean in Galle before an easy expressway return to Colombo Airport."
    ],
    "highlights": [
      "Explore both fifth-century Sigiriya Lion Rock and the painted cave sanctuaries of Dambulla without rushing.",
      "Experience Kandy’s sacred evening temple ceremony and stroll Peradeniya’s royal botanical collections.",
      "Ride the scenic blue highland train from Nanu Oya into Ella, with two full nights to savor Nine Arch Bridge and mountain cafés.",
      "Close with two unhurried coastal nights exploring UNESCO Galle Dutch Fort’s bastions, cafés, and sheltered southern beaches."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Welcome & Negombo Lagoon Night",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Beach & Dutch Canal"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Private lagoon boat cruise past mangroves and Dutch-era canals.",
        "desc": "Arrive gently with a warm airport greeting and a short transfer to Negombo’s seafront. Rest beside the waves and adjust smoothly to Sri Lanka time before heading north the next morning."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Dambulla Cave Temple & Sigiriya",
        "drive": "~3.5 hrs · 148 km",
        "stops": [
          "Dambulla Royal Cave Temple",
          "Sigiriya Forest Landscape"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Private village cycle ride past paddy fields and lotus lakes at golden hour.",
        "desc": "Journey inland through coconut estates to climb the gentle rock slope of Dambulla Cave Temple, home to over 150 serene Buddha statues and centuries-old ceiling frescoes. Continue twenty-five minutes to your quiet Sigiriya sanctuary."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Drive to Royal Kandy",
        "drive": "~2.5 hrs · 90 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Guided traditional Kandyan craft atelier visit (strictly on request — zero commission stops).",
        "desc": "Ascend Sigiriya Lion Rock at 7:00 AM while mist still clings to the surrounding jungle canopy. After a relaxed morning checkout, drive into Kandy’s verdant foothills for an evocative evening visit to the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Peradeniya Gardens & Tea Hills of Nuwara Eliya",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Ceylon Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Curated single-estate silver-tips tea tasting with a resident tea planter.",
        "desc": "Walk beneath towering palms and orchid pavilions in Peradeniya before ascending past emerald tea slopes and silver waterfalls into Nuwara Eliya. Tour an active estate factory and enjoy cool evening air in Sri Lanka’s historic hill station."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Scenic Highland Train to Ella",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car",
        "stops": [
          "Nanu Oya Station",
          "Cloud Forest Pass",
          "Ella Village"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seats coordinated ahead of time (subject to railway release window).",
        "desc": "Step aboard the iconic highland railway as it curves around emerald ridges, pine valleys, and misty tea hamlets. Your chauffeur meets you at Ella Station and transfers you to your hillside veranda overlooking the dramatic Southern Gap."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Nine Arch Bridge, Little Adam’s Peak & Highland Leisure",
        "drive": "~20 mins · Local touring",
        "stops": [
          "Nine Arch Bridge",
          "Little Adam’s Peak",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Guided hike up Ella Rock or private highland Sri Lankan cooking session.",
        "desc": "Enjoy an unhurried full day in Ella — walk through fragrant tea paths up Little Adam’s Peak at sunrise, time your visit to see a blue train glide over the Nine Arch Bridge, and linger over freshly roasted coffee above the valley."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Ella to UNESCO Galle Dutch Fort",
        "drive": "~4 – 4.5 hrs · 205 km (via Wellawaya & Southern Expressway)",
        "stops": [
          "Ravana Falls",
          "Galle Dutch Fort Ramparts & Lighthouse"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Optional morning 3-hour detour to Udawalawe Elephant Transit Home en route south.",
        "desc": "Descend from cool highland ridges toward the sunlit south coast, reaching Galle in the afternoon. Wander quiet cobbled streets, Dutch-era courtyards, and coral sea walls as the Indian Ocean glows gold at sunset."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Morning in Galle Fort & Expressway Transfer to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km (via Southern Expressway)",
        "stops": [
          "Galle Fort Boutiques",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Extend seamlessly with 2–3 extra south-coast beach nights or a Maldives twin-centre hop.",
        "desc": "Take one final unhurried morning coffee inside Galle Fort before your chauffeur-guide transfers you smoothly up the Southern Expressway straight to Colombo Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "Airport meet & greet",
      "Scenic train booking assistance",
      "7 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "24/7 Colombo desk care",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & Sri Lanka ETA visa",
      "Lunches & dinners",
      "Entrance tickets & optional activities",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Moderate UNESCO Climbs & Highland Walks",
    "approxDistanceKm": "~760 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs on transfer days (1 scenic rail day)",
    "suitability": [
      "First-Time Visitors",
      "Couples",
      "Families (8+)",
      "Scenic Rail & Heritage Enthusiasts"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) or Chauffeur-Only Optional",
    "dietaryNote": "Smooth vegetarian, vegan, halal, and gluten-free dining across Sigiriya, Kandy, Nuwara Eliya, Ella's café scene, and Galle Fort.",
    "ticketGuidance": "Scenic Nanu Oya–Ella train booking assistance is included (luggage goes privately by car). Official UNESCO and attraction entries are itemized at cost or pre-bundled: Sigiriya (~USD 35), Dambulla (~USD 10), Temple of the Tooth (~USD 10), and Peradeniya (~USD 12). Nine Arch Bridge, Little Adam's Peak, and Galle Fort are free.",
    "packingNote": "Warm plains and coast (30–34 C) with cool evenings in Nuwara Eliya and Ella (13–19 C). Pack sturdy trainers for Sigiriya and Ella walks, light highland sweater, compact rain shell, modest temple attire with socks, and swimwear for Galle's nearby coves.",
    "hotelExamples": "Indicative stay style: Coastal hotel in Negombo (1n), tranquil garden lodge in Sigiriya (1n), heritage hill hotel in Kandy (1n), colonial highland stay in Nuwara Eliya (1n), valley-view boutique hotel in Ella (2n), and heritage manor or coastal villa near Galle Fort (1n)"
  },
  {
    "slug": "10-days-sri-lanka-tour",
    "title": "10 Days Sri Lanka Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 10,
    "nights": 9,
    "duration": "10 Days / 9 Nights",
    "badge": "MOST POPULAR",
    "bestseller": true,
    "tagline": "Our definitive ten-day Sri Lanka arc — pairing the 2,300-year-old sacred stupas of Anuradhapura with Sigiriya, Kandy, highland rail to Ella, Yala leopards, and Galle Fort.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Adaptable to East Coast Finale May – Sep)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Balanced · 2.5–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 465,
      "3-star": 790,
      "4-star": 1120,
      "5-star": 1890
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/hill-country-scenic-train.webp",
    "gallery": [
      {
        "src": "assets/images/tours/hill-country-scenic-train.webp",
        "alt": "Iconic blue Sri Lanka Railways train gliding across a highland forest bridge"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/yala-leopard.webp",
        "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
      },
      {
        "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
        "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "10 Days / 9 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Balanced · 2.5–3.5 hrs/day",
      "bestSeason": "Nov – Apr (Adaptable to East Coast Finale May – Sep)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Ten days is Sri Lanka’s sweet spot — long enough to reach the towering white stupas and sacred Bodhi tree of ancient Anuradhapura without hurrying the hill country or the southern coast. This flagship island circuit links every defining chapter of Ceylon into one seamless narrative arc.\n\nYou begin among quiet lagoon palms in Negombo, travel back two millennia in Anuradhapura and fifth-century Sigiriya, trace Kandy’s royal foothills and the blue mountain train to Ella, venture into Yala’s coastal leopard wilderness at dawn, and end with unhurried golden evenings along UNESCO Galle Dutch Fort.",
    "storyParagraphs": [
      "Ten days is Sri Lanka’s sweet spot — long enough to reach the towering white stupas and sacred Bodhi tree of ancient Anuradhapura without hurrying the hill country or the southern coast. This flagship island circuit links every defining chapter of Ceylon into one seamless narrative arc.",
      "You begin among quiet lagoon palms in Negombo, travel back two millennia in Anuradhapura and fifth-century Sigiriya, trace Kandy’s royal foothills and the blue mountain train to Ella, venture into Yala’s coastal leopard wilderness at dawn, and end with unhurried golden evenings along UNESCO Galle Dutch Fort."
    ],
    "highlights": [
      "Walk among the towering brick stupas, moonstones, and sacred Jaya Sri Maha Bodhi of ancient Anuradhapura.",
      "Climb fifth-century Sigiriya Lion Rock at cool morning light and explore royal Kandy’s sacred lakeside temple.",
      "Ride the iconic Nuwara Eliya–Ella highland train across misty valleys and walk Ella’s Nine Arch Bridge.",
      "Track wild leopards and elephants by private 4×4 safari jeep in Yala National Park at first light.",
      "Unwind with two atmospheric coastal nights inside or beside 17th-century Galle Dutch Fort."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Negombo Coastal Welcome",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Beach & Lagoon"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Quiet oceanfront boutique villa upgrade to recover smoothly from long-haul flights.",
        "desc": "Meet your chauffeur-guide at Colombo Airport and glide twenty-five minutes to Negombo’s palm-lined coast. Enjoy a restorative first sunset beside the Indian Ocean before setting out north."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to the Ancient Sacred Capital of Anuradhapura",
        "drive": "~3.5 – 4 hrs · 170 km",
        "stops": [
          "Jaya Sri Maha Bodhi",
          "Ruwanwelisaya Stupa",
          "Isurumuniya Rock Temple"
        ],
        "meals": "Breakfast",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": "Guided twilight pilgrimage walk up Mihintale — the hillside cradle of Sri Lankan Buddhism.",
        "desc": "Drive north through peaceful farming plains into Sri Lanka’s first royal capital, founded in the 4th century BCE. As afternoon light softens, wander serene monastic parks, vast white dagobas, and the 2,300-year-old sacred Bodhi tree alongside white-clad local pilgrims."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Anuradhapura to Sigiriya & Wild Elephant Plains",
        "drive": "~1.5 hrs · 75 km",
        "stops": [
          "Ancient Irrigation Tanks",
          "Sigiriya Forest Heartland"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Late-afternoon private 4×4 jeep safari in Minneriya or Kaudulla National Park.",
        "desc": "Take a relaxed morning drive south past monumental ancient reservoirs into Sigiriya. Spend the afternoon at leisure beneath forested rock cliffs — or head into Minneriya National Park to witness Sri Lanka’s celebrated wild elephant herds."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Drive to Royal Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Dambulla Cave Temple",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Private archaeology specialist to accompany your ascent of Sigiriya.",
        "desc": "Ascend fifth-century Sigiriya Lion Rock at 7:00 AM before the sun climbs high, followed by Dambulla’s gilded cave sanctuaries. Arrive in royal Kandy in time for evening ceremonial drumming inside the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens to Misty Nuwara Eliya",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Working Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Stay in a restored heritage tea-planter bungalow overlooking manicured highland slopes.",
        "desc": "Stroll Peradeniya’s century-old bamboo avenues before ascending through waterfall-laced tea country. Tour an active Ceylon tea estate and unwind in the crisp evening chill of Nuwara Eliya."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "The Celebrated Highland Train into Ella",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage travels privately by car",
        "stops": [
          "Nanu Oya Station",
          "Cloud Forest Pass",
          "Nine Arch Bridge"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seating coordinated ahead of time (subject to Sri Lanka Railways release).",
        "desc": "Board Sri Lanka’s iconic blue mountain train as it threads across emerald tea ridges, stone tunnels, and misty hill stations. Meet your chauffeur at Ella and wander down to the Nine Arch Bridge in late-afternoon glow."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Little Adam’s Peak & Scenic Descent to Yala",
        "drive": "~2.5 – 3 hrs · 98 km",
        "stops": [
          "Little Adam’s Peak",
          "Ravana Falls",
          "Yala Wilderness Border"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Private Sri Lankan highland cooking class in Ella before departing south.",
        "desc": "Watch morning clouds lift across Ella Gap from the gentle summit of Little Adam’s Peak. After lunch, descend past Ravana Falls onto the warm coastal scrub plains bordering Yala National Park."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Dawn Private 4×4 Yala Safari & Coastal Drive to Galle Fort",
        "drive": "~2.5 – 3 hrs · 150 km",
        "stops": [
          "Yala National Park",
          "Southern Coastline",
          "Galle Dutch Fort"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Seamless Udawalawe / Yala Block 5 alternative during September/October Block 1 conservation closure.",
        "desc": "Venture into Yala at sunrise by private 4×4 jeep in search of Sri Lankan leopards, sloth bears, elephants, and lagoon birdlife. Cruise west along the southern coast in the afternoon, arriving at UNESCO Galle Fort for sunset rampart walks."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Full Slow Coastal Day in Galle & Southern Bays",
        "drive": "~20 – 30 mins · Local coastal touring",
        "stops": [
          "Galle Dutch Fort Ramparts",
          "Boutiques",
          "Unawatuna / Weligama Coves"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Morning seasonal whale-watching excursion from Mirissa (Nov – Apr) or private fort walking tour.",
        "desc": "Let the pace drop completely — explore Galle’s coral-walled courtyards, independent galleries, and breezy beachfront cafés, or dip into nearby turquoise bays before a memorable farewell dinner."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Galle Morning & Expressway Return to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km",
        "stops": [
          "Galle Fort",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Seamless 90-minute Colombo-to-Maldives twin-centre beach extension coordinated on request.",
        "desc": "Enjoy one last relaxed Ceylon coffee inside the fort before your chauffeur-guide transfers you smoothly up the Southern Expressway directly to Colombo Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "Scenic train booking assistance",
      "9 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "24/7 Colombo desk support",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & Sri Lanka ETA visa",
      "Lunches & dinners",
      "Entrance tickets & Yala private 4×4 safari fees (itemized transparently or pre-bundled on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Balanced Heritage, Scenic Rail & Dawn Safari",
    "approxDistanceKm": "~920 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs on transfer days",
    "suitability": [
      "First-Time Visitors",
      "Couples",
      "Families (8+)",
      "Culture & Wildlife Explorers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) Optional (Recommended in Yala)",
    "dietaryNote": "Full vegetarian, vegan, halal, and allergen support across every hub; Yala safari lodges pack early dawn breakfast boxes for 05:30 game-drive departures.",
    "ticketGuidance": "Scenic train booking assistance is included. Official entry fees and Yala private 4x4 safari are itemized transparently at cost or pre-bundled: Anuradhapura (~USD 30), Sigiriya (~USD 35), Temple of the Tooth (~USD 10), and Yala DWC permit (~USD 35–42 pp) + private 4x4 jeep (~USD 50–65 per jeep). Galle Fort is free.",
    "packingNote": "Hot Cultural Triangle and Yala plains (30–35 C), cool tea country (13–18 C), and sunny Galle coast (30 C). Pack grippy trainers, modest temple wear with dark socks, muted safari clothing, warm highland sweater, sunhat, and light swimwear.",
    "hotelExamples": "Indicative stay style: Arrival hotel in Negombo (1n), quiet heritage stay in Anuradhapura (1n), forest lodge in Sigiriya (1n), hillside hotel in Kandy (1n), tea-country bungalow in Nuwara Eliya (1n), mountain boutique stay in Ella (1n), safari lodge near Yala (1n), and colonial boutique manor in Galle (2n)"
  },
  {
    "slug": "07-days-sightseeing-tour-package",
    "title": "07 Days Sightseeing Tour Package",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 7,
    "nights": 6,
    "duration": "7 Days / 6 Nights",
    "badge": "RELAXED CLASSIC",
    "bestseller": false,
    "tagline": "An unhurried first-timer’s week linking Sigiriya’s ancient sky citadel, royal Kandy, Nuwara Eliya’s tea hills, and calm golden sands in Bentota.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Cultural & Hills Year-Round)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Relaxed · 2.5–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 310,
      "3-star": 540,
      "4-star": 760,
      "5-star": 1280
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/what-to-do/spice-gardens.webp",
    "gallery": [
      {
        "src": "assets/images/what-to-do/spice-gardens.webp",
        "alt": "Lush tropical garden archway in Sri Lanka's central highlands"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      }
    ],
    "atAGlance": {
      "duration": "7 Days / 6 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Relaxed · 2.5–3.5 hrs/day",
      "bestSeason": "Nov – Apr (Cultural & Hills Year-Round)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Designed for travelers who want Sri Lanka’s signature contrasts without packing up every single morning, this relaxed seven-day loop deliberately skips longer eastern mountain detours in favor of two calm nights in the Cultural Triangle and generous coastal rest in Bentota. You experience fifth-century citadels, sacred hill temples, misty tea estates, and warm Indian Ocean tides at an easy, restorative tempo.\n\nEach transfer flows cleanly along well-paved highways and scenic tea passes, keeping daily driving comfortable for couples, families, and multi-generational travelers alike. From an early-morning climb up Sigiriya before the crowds to freshly steeped highland Pekoe tea in Nuwara Eliya, every chapter feels unhurried and deeply personal.",
    "storyParagraphs": [
      "Designed for travelers who want Sri Lanka’s signature contrasts without packing up every single morning, this relaxed seven-day loop deliberately skips longer eastern mountain detours in favor of two calm nights in the Cultural Triangle and generous coastal rest in Bentota. You experience fifth-century citadels, sacred hill temples, misty tea estates, and warm Indian Ocean tides at an easy, restorative tempo.",
      "Each transfer flows cleanly along well-paved highways and scenic tea passes, keeping daily driving comfortable for couples, families, and multi-generational travelers alike. From an early-morning climb up Sigiriya before the crowds to freshly steeped highland Pekoe tea in Nuwara Eliya, every chapter feels unhurried and deeply personal."
    ],
    "highlights": [
      "Unwind beside Negombo’s breezy lagoon on arrival night so you begin your inland route refreshed.",
      "Climb UNESCO-listed Sigiriya Lion Rock at cool morning light with two unhurried nights in the Cultural Triangle.",
      "Witness evening drumming rituals at Kandy’s Temple of the Sacred Tooth Relic and stroll Peradeniya’s giant bamboo avenues.",
      "Tour a working single-origin Nuwara Eliya tea estate and descend gently to calm resort sands in Bentota."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Negombo Coastal Rest",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Lagoon & Beachfront"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Private sunset catamaran sail along Negombo’s historic fishing coast.",
        "desc": "Your chauffeur-guide meets you at Bandaranaike International Airport with chilled water and a quiet transfer just twenty-five minutes to Negombo. Shake off your flight with an unhurried ocean breeze and a fresh seafood dinner overlooking the Indian Ocean."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Sigiriya Cultural Heartland",
        "drive": "~3.5 hrs · 148 km",
        "stops": [
          "Kurunegala Coconut Belt",
          "Dambulla Cave Temple"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": "Afternoon private 4×4 elephant gathering safari in Minneriya or Kaudulla National Park.",
        "desc": "Leave the coast behind and travel northeast through lush coconut groves into the ancient Cultural Triangle. Pause to explore Dambulla’s first-century gilded rock cave murals before checking into your forested Sigiriya retreat."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Rural Village Rhythm",
        "drive": "~30 mins · Local touring",
        "stops": [
          "Sigiriya Rock Fortress",
          "Quiet Lakeside Village"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya / Habarana",
        "dropOff": null,
        "optionalUpgrade": "Guided sunset walk up neighboring Pidurangala Rock for panoramic views back toward Lion Rock.",
        "desc": "Begin early at 7:00 AM to ascend fifth-century Sigiriya Rock Fortress in cool golden light, passing water gardens, mirror walls, and ancient frescoes. Spend an unhurried afternoon by your pool or cycling quiet red-earth village lanes beside lotus-filled reservoirs."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Sigiriya to Sacred Royal Kandy",
        "drive": "~2.5 hrs · 90 km",
        "stops": [
          "Matale Foothills",
          "Temple of the Sacred Tooth Relic",
          "Kandy Lake"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Private Kandyan dance showcase and hilltop sunset at Bahirawakanda.",
        "desc": "Climb steadily into the misty central foothills toward Sri Lanka’s last royal kingdom, stopping strictly where you wish — zero unsolicited spice-garden detours. In the cool of evening, experience the flickering oil lamps and traditional drumming inside the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Peradeniya Gardens & Tea Country Ascent to Nuwara Eliya",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Working Ceylon Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "High tea on the manicured veranda of a heritage colonial hill club.",
        "desc": "Wander royal palm avenues and orchid houses at Peradeniya before winding upward through emerald tea carpets and misty waterfalls. Tour a working highland tea estate to taste freshly plucked Nuwara Eliya Pekoe right at the source, arriving in cool mountain air by late afternoon."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Scenic Descent to Bentota’s Golden Shore",
        "drive": "~4.5 – 5 hrs · 210 km",
        "stops": [
          "St. Clair’s & Devon Falls Viewpoints",
          "Kitulgala River Valley",
          "Bentota Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Sunset Bentota River mangrove skiff or private Ayurvedic wellness treatment.",
        "desc": "Watch mountain tea slopes soften into rainforest valleys and rubber estates as you descend toward the southwest coast. Arrive in Bentota with plenty of afternoon sunshine left for an Indian Ocean swim and an unhurried final coastal evening."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Bentota Morning & Private Transfer to CMB Airport",
        "drive": "~1.5 – 2 hrs · 108 km (via Southern & Outer Circular Expressway)",
        "stops": [
          "Bentota Beachfront",
          "CMB Airport Departure"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Day-use room extension or Colombo boutique shopping stop before late-night flights.",
        "desc": "Savor a slow beachfront breakfast and one last walk along Bentota’s quiet sands. Your chauffeur-guide times your expressway airport transfer comfortably around your international check-in window."
      }
    ],
    "included": [
      "Private AC vehicle with fuel, tolls & parking",
      "Dedicated licensed English-speaking chauffeur-guide",
      "Airport meet & greet at CMB",
      "6 nights hotel stays in chosen tier with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "24/7 Colombo desk support",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & Sri Lanka ETA visa",
      "Lunches, dinners & beverages",
      "Entrance tickets & optional safari jeeps (itemized transparently or bundled on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Relaxed Pace with Optional Rock Climb",
    "approxDistanceKm": "~700 km total",
    "avgDailyDrive": "2.5–3.5 hrs most days (1 scenic descent ~4.5 hrs Nuwara Eliya to Bentota)",
    "suitability": [
      "Families (6+)",
      "Couples",
      "Active Seniors",
      "First-Time One-Week Visitors"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) or Chauffeur-Only Optional",
    "dietaryNote": "Easy vegetarian, vegan, halal, and mild family-friendly meals across Negombo, Sigiriya, Kandy, Nuwara Eliya, and Bentota beach resorts.",
    "ticketGuidance": "Private AC transport, fuel, and expressway tolls are included. Official site entries paid at cost or bundled: Sigiriya (~USD 35; gentler summit views or gardens walk available for non-climbers), Temple of the Tooth (~USD 10), Peradeniya Gardens (~USD 12), and optional Bentota river boat (~USD 25–35/boat).",
    "packingNote": "Balanced three-climate pack: warm coast and dry zone (30–34 C) plus chilly Nuwara Eliya nights (12–18 C). Bring trainers, light highland cardigan, modest temple wrap with socks, sunhat, and swimwear for Bentota.",
    "hotelExamples": "Indicative stay style: Lagoon-side hotel in Negombo (1n), serene garden lodge in Sigiriya/Habarana (2n), heritage hill hotel in Kandy (1n), colonial highland hotel in Nuwara Eliya (1n), and beachfront resort in Bentota (1n)"
  },
  {
    "slug": "sri-lanka-8-days-classic-tour",
    "title": "Sri Lanka 8 Days Classic Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 8,
    "nights": 7,
    "duration": "8 Days / 7 Nights",
    "badge": "BESTSELLER",
    "bestseller": true,
    "tagline": "Our signature eight-day \"Big Four\" island loop — UNESCO Sigiriya & Kandy, misty Nuwara Eliya tea estates, a private Yala leopard safari, and Galle Dutch Fort.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Yala Block 1 Peak Feb – Jul; Udawalawe Alternate in Sep/Oct)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Balanced · 2.5–4 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 390,
      "3-star": 640,
      "4-star": 890,
      "5-star": 1490
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/sigiriya-pidurangala-view.webp",
    "gallery": [
      {
        "src": "assets/images/tours/sigiriya-pidurangala-view.webp",
        "alt": "Golden-hour panorama of Sigiriya Lion Rock viewed from Pidurangala summit"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
        "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "8 Days / 7 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Balanced · 2.5–4 hrs/day",
      "bestSeason": "Nov – Apr (Yala Block 1 Peak Feb – Jul; Udawalawe Alternate in Sep/Oct)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "For first-time guests who want every signature layer of Sri Lanka inside a crisp eight-day window, our flagship Classic Tour balances heritage, highland tea, wild leopards, and southern sea ramparts into one effortless clockwise arc. Every region flows cleanly into the next without doubling back.\n\nYou climb fifth-century Sigiriya at first light, listen to ceremonial temple drums in royal Kandy, sip fresh single-estate Ceylon tea in Nuwara Eliya, track leopards and elephants by private 4×4 jeep in Yala National Park, and finish beneath amber sunsets along Galle Dutch Fort — all hosted by one dedicated chauffeur-guide with zero forced shopping detours.",
    "storyParagraphs": [
      "For first-time guests who want every signature layer of Sri Lanka inside a crisp eight-day window, our flagship Classic Tour balances heritage, highland tea, wild leopards, and southern sea ramparts into one effortless clockwise arc. Every region flows cleanly into the next without doubling back.",
      "You climb fifth-century Sigiriya at first light, listen to ceremonial temple drums in royal Kandy, sip fresh single-estate Ceylon tea in Nuwara Eliya, track leopards and elephants by private 4×4 jeep in Yala National Park, and finish beneath amber sunsets along Galle Dutch Fort — all hosted by one dedicated chauffeur-guide with zero forced shopping detours."
    ],
    "highlights": [
      "Sunrise ascent of UNESCO Sigiriya Rock Fortress paired with the gilded 1st-century cave murals of Dambulla.",
      "Evening rituals at Kandy’s Temple of the Sacred Tooth Relic and walks through Peradeniya’s royal gardens.",
      "Working Ceylon tea estate tasting in cool Nuwara Eliya followed by a scenic mountain descent toward the dry-zone coast.",
      "Dawn private 4×4 wildlife safari in Yala National Park — famed for one of the world’s highest leopard densities.",
      "Golden-hour walks along UNESCO-listed Galle Dutch Fort before a quick expressway transfer to Colombo Airport."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Welcome & Drive to Sigiriya (via Negombo)",
        "drive": "~3.5 hrs · 150 km (option to overnight in Negombo on late flights)",
        "stops": [
          "Negombo Coastal Gateway",
          "Coconut Triangle",
          "Sigiriya"
        ],
        "meals": "At Leisure",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Evening village-style Sri Lankan rice-and-curry dinner cooked over a wood-fired hearth.",
        "desc": "Your chauffeur-guide greets you at Colombo Airport and escorts you northeast past palm groves and tranquil reservoirs to your forested Sigiriya lodge. Unwind beside the pool as hornbills call across the dry-zone treetops."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Sigiriya Lion Rock & Optional Minneriya Elephant Safari",
        "drive": "~30 mins · Local touring",
        "stops": [
          "Sigiriya Rock Fortress",
          "Royal Water Gardens"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Late-afternoon private 4×4 jeep safari in Minneriya or Kaudulla National Park to see wild elephant herds.",
        "desc": "Ascend fifth-century Sigiriya Lion Rock at 7:00 AM while the air is cool and light skims across the royal terraces. Keep the afternoon relaxed — either lounging in the jungle shade or heading out for wild elephants beside an ancient reservoir."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Dambulla Cave Temple to Sacred Royal Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Dambulla Royal Cave Temple",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Front-row evening Kandyan cultural performance before entering the Tooth Relic shrine.",
        "desc": "Visit Dambulla’s five sacred painted caves before winding up into Sri Lanka’s last royal hill capital. Walk quietly around Kandy Lake and experience the atmospheric evening drumming and floral offerings at Sri Dalada Maligawa."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Peradeniya Gardens & Tea Hills of Nuwara Eliya",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Working Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Private colonial afternoon tea on the lawn of a historic Nuwara Eliya hill estate.",
        "desc": "Stroll beneath towering palms and spice groves at Peradeniya before climbing into cool, emerald tea slopes. Stop at Ramboda Falls and tour a working highland tea factory to learn how hand-plucked buds become golden Ceylon Pekoe."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Scenic Mountain Descent to Yala Wildlife Country",
        "drive": "~4.5 – 5 hrs · 175 km",
        "stops": [
          "Ella Gap Viewpoint",
          "Ravana Falls",
          "Tissamaharama / Yala Wilderness"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Upgrade to a luxury tented safari camp bordering Yala’s quiet buffer zone.",
        "desc": "Wind down from misty highland tea ridges past Ella Gap and cascading Ravana Falls into the dry coastal scrubland of southeast Sri Lanka. Check into your Yala safari lodge early for a restful night beneath clear starry skies."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Dawn Private 4×4 Yala Safari & Coastal Drive to Galle Fort",
        "drive": "~2.5 – 3 hrs · 150 km (afternoon coastal transfer via Southern Expressway)",
        "stops": [
          "Yala National Park (Dawn Jeep Safari)",
          "Southern Coastline",
          "Galle Dutch Fort"
        ],
        "meals": "Breakfast (Picnic safari breakfast box)",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Full-day photography jeep or seamless Udawalawe / Yala Block 5 routing during Yala Block 1’s brief September/October conservation closure.",
        "desc": "Set off at 5:30 AM in a dedicated private 4×4 safari jeep with an experienced local tracker in search of elusive Sri Lankan leopards, sloth bears, spotted deer, and painted storks. After lunch, cruise smoothly west to colonial Galle Fort for golden-hour sea views."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Unhurried Coastal Day in Galle & Southern Bays",
        "drive": "~20 mins · Local coastal touring",
        "stops": [
          "Galle Dutch Fort Ramparts",
          "Lighthouse",
          "Unawatuna / Thalpe Coast"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private sunset sailing charter or guided Fort architecture & heritage walk.",
        "desc": "Spend a leisurely final full day savoring Galle Fort’s quiet art studios, cinnamon-scented cafés, and nearby southern beaches. Watch fishermen cast lines along the coral sea wall as twilight settles over the lighthouse."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Galle Morning & Expressway Departure to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km",
        "stops": [
          "Galle Fort",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Colombo heritage lunch stop before evening departures.",
        "desc": "Enjoy an unhurried breakfast beside the fort walls before your chauffeur-guide glides you up the Southern Expressway directly to Colombo Airport in generous time for your flight."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Dedicated licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "7 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "24/7 Colombo WhatsApp desk",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & Sri Lanka ETA visa",
      "Lunches & dinners",
      "Monument tickets & private Yala 4×4 jeep + park permit (itemized cleanly or pre-bundled on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Classic Heritage Steps & Dawn 4x4 Safari",
    "approxDistanceKm": "~850 km total",
    "avgDailyDrive": "2.5–4.5 hrs on transfer days",
    "suitability": [
      "First-Time Visitors",
      "Couples",
      "Families (8+)",
      "Culture & Safari Seekers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) Optional at Sigiriya & Yala Lodges",
    "dietaryNote": "Vegetarian, vegan, halal, and gluten-free meals readily accommodated across every region, with early packed breakfasts for Yala's dawn game drive.",
    "ticketGuidance": "Official tickets and safari jeep are itemized cleanly at cost or pre-bundled: Sigiriya (~USD 35), Dambulla (~USD 10), Temple of the Tooth (~USD 10), Peradeniya (~USD 12), and Yala DWC permit (~USD 35–42 pp) + private 4x4 safari jeep (~USD 50–65 per jeep; Udawalawe/Block 5 seamlessly substituted during Yala Sep–Oct closure).",
    "packingNote": "Warm dry plains and coast (30–35 C) plus cool Nuwara Eliya tea hills (12–18 C). Pack trainers for Sigiriya and Dambulla, muted safari attire with dust scarf, light fleece for the hills, modest temple cover-up, and sunglasses.",
    "hotelExamples": "Indicative stay style: Jungle boutique lodge in Sigiriya (2n), hillside heritage hotel in Kandy (1n), colonial tea-country hotel in Nuwara Eliya (1n), atmospheric safari lodge in Yala/Tissamaharama (1n), and heritage fort manor or coastal villa in Galle (2n)"
  },
  {
    "slug": "7-days-holidays-to-sri-lanka-06-nights",
    "title": "7 Days Holidays to Sri Lanka (06 Nights)",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 7,
    "nights": 6,
    "duration": "7 Days / 6 Nights",
    "badge": "HIGHLAND RAIL WEEK",
    "bestseller": false,
    "tagline": "The iconic seven-day Sri Lanka loop — combining Sigiriya, sacred Kandy, the scenic highland train across Ella’s Nine Arch Bridge, and Bentota’s sunlit beach.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Highlands & Culture Year-Round)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Active-Balanced · 3–4 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 325,
      "3-star": 565,
      "4-star": 795,
      "5-star": 1340
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/what-to-do/pristine-sri-lanka.webp",
    "gallery": [
      {
        "src": "assets/images/what-to-do/pristine-sri-lanka.webp",
        "alt": "Lush untouched highland greenery and mountain valleys of Sri Lanka"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/nine-arch-bridge-train.webp",
        "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      }
    ],
    "atAGlance": {
      "duration": "7 Days / 6 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Active-Balanced · 3–4 hrs/day",
      "bestSeason": "Nov – Apr (Highlands & Culture Year-Round)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "If your seven-day wishlist centers on Sri Lanka’s celebrated hill-country railway and Ella’s misty mountain ridges, this brisk yet thoughtfully paced circuit delivers every landmark without wasting an hour on backtracking. While our relaxed seven-day option stays in Nuwara Eliya, this route threads onward by blue mountain train straight into Ella Gap.\n\nYour luggage travels seamlessly in your private car while you lean beside open carriage windows past cloud forests, tea pickers, and stone viaducts. After sunrise hikes around Little Adam’s Peak and the Nine Arch Bridge, you sweep down to the southwest coast for a warm Indian Ocean finish in Bentota before returning smoothly to Colombo Airport.",
    "storyParagraphs": [
      "If your seven-day wishlist centers on Sri Lanka’s celebrated hill-country railway and Ella’s misty mountain ridges, this brisk yet thoughtfully paced circuit delivers every landmark without wasting an hour on backtracking. While our relaxed seven-day option stays in Nuwara Eliya, this route threads onward by blue mountain train straight into Ella Gap.",
      "Your luggage travels seamlessly in your private car while you lean beside open carriage windows past cloud forests, tea pickers, and stone viaducts. After sunrise hikes around Little Adam’s Peak and the Nine Arch Bridge, you sweep down to the southwest coast for a warm Indian Ocean finish in Bentota before returning smoothly to Colombo Airport."
    ],
    "highlights": [
      "Ride the legendary Nanu Oya (Nuwara Eliya) to Ella scenic highland train while your chauffeur transports your luggage door-to-door.",
      "Walk to Ella’s nine-span colonial stone viaduct (Nine Arch Bridge) and watch mountain mist lift over Little Adam’s Peak.",
      "Climb fifth-century Sigiriya Lion Rock at first light and attend evening temple drumming in royal Kandy.",
      "Conclude with warm coastal breezes along Bentota’s calm palm-fringed shoreline."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Welcome & Direct Drive to Sigiriya",
        "drive": "~3.5 hrs · 150 km (or Negombo overnight if arriving late evening)",
        "stops": [
          "Negombo Coastal Gateway",
          "Dambulla Foothills",
          "Sigiriya"
        ],
        "meals": "At Leisure",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Stop at Kurunegala for fresh king coconut and a curated village-style clay-pot lunch.",
        "desc": "Step off your flight into the calm welcome of your chauffeur-guide and head straight into Sri Lanka’s verdant Cultural Triangle. Settle into your jungle-fringed lodge beneath towering rock outcrops for a peaceful first evening."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Sigiriya Lion Rock & Dambulla to Royal Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Dambulla Royal Cave Temple",
          "Temple of the Tooth"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Private heritage guide inside Sigiriya and Dambulla for deeper architectural context.",
        "desc": "Ascend Sigiriya Lion Rock at 7:00 AM before the midday warmth rises, then admire the serene painted Buddha caves of Dambulla. Drive into the central hills of Kandy in time for the atmospheric evening pooja at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Kandy Botanicals to Misty Nuwara Eliya",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Waterfall",
          "Tea Estate Tasting"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Evening fireside dinner inside a restored 19th-century tea-planter bungalow.",
        "desc": "Stroll beneath towering bamboo groves in Peradeniya before climbing scenic hairpin passes lined with terraced Ceylon tea. Pause beside roaring Ramboda Falls and sample fresh highland harvests before checking into cool, flower-lined Nuwara Eliya."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "The Celebrated Highland Train to Ella",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage travels privately by car",
        "stops": [
          "Nanu Oya Station",
          "Pattipola Summit",
          "Demodara",
          "Ella Gap"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "First-class observation or reserved second-class open-window seating arranged subject to railway release dates.",
        "desc": "Board Sri Lanka’s most beloved railway journey as the blue carriages wind across cloud-forest ridges, emerald tea valleys, and cascading streams. Your chauffeur meets you effortlessly on Ella’s platform and escorts you to your hillside hideaway overlooking Ella Gap."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Nine Arch Bridge, Little Adam’s Peak & Descent Toward the South",
        "drive": "~4 – 4.5 hrs · 215 km (afternoon descent via Udawalawe / Southern Expressway)",
        "stops": [
          "Little Adam’s Peak",
          "Nine Arch Bridge",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Add a 3-hour private Udawalawe elephant jeep safari en route down from the hills.",
        "desc": "Greet the highland morning with an easy ridge walk up Little Adam’s Peak and photos beside the arched stonework of Nine Arch Bridge. After lunch in Ella, glide down from the mountains past Ravana Falls onto the warm southern plains and coastal sands of Bentota."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Full Unhurried Beach Day in Bentota",
        "drive": "Local leisure only",
        "stops": [
          "Bentota Golden Beach",
          "Bentota River Mangroves"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Private Geoffrey Bawa Lunuganga garden tour or tranquil river lagoon sunset cruise.",
        "desc": "Keep the entire day wonderfully unscheduled — swim in warm swells, read beneath leaning palms, or take an unhurried boat glide through Bentota’s quiet mangrove islands before a farewell coastal dinner."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Bentota Farewell to CMB Airport",
        "drive": "~1.5 – 2 hrs · 108 km (via Expressway)",
        "stops": [
          "CMB International Airport Departure"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Colombo café and souvenir stop (curated fair-trade boutiques only — never tourist traps).",
        "desc": "Enjoy one last sunlit tropical breakfast before your chauffeur-guide drives you effortlessly up the expressway to Colombo Airport for your onward flight."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, expressway tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "Airport meet & greet",
      "Scenic train ticket booking assistance (Nanu Oya → Ella, subject to Sri Lanka Railways release)",
      "6 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "International flights & ETA visa",
      "Lunches & dinners",
      "Monument tickets & optional Udawalawe safari",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Active Week with Rock Climb, Rail & Beach",
    "approxDistanceKm": "~720 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–4.5 hrs on transfer days (1 scenic rail day)",
    "suitability": [
      "Active Couples",
      "First-Time Visitors on a 1-Week Leave",
      "Families (8+)",
      "Scenic Rail Enthusiasts"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) Optional",
    "dietaryNote": "Seamless vegetarian, vegan, halal, and international dining across Sigiriya, Kandy, Nuwara Eliya, Ella, and Bentota.",
    "ticketGuidance": "Nanu Oya–Ella scenic train coordination is included (luggage transfers privately by car). Official attraction fees paid at cost or bundled: Sigiriya (~USD 35), Temple of the Tooth (~USD 10), Peradeniya (~USD 12), and optional Bentota river cruise (~USD 25–35/boat). Nine Arch Bridge and Little Adam's Peak are free.",
    "packingNote": "Diverse microclimates in one week: 34 C Sigiriya, 13 C Nuwara Eliya/Ella evenings, and 31 C Bentota beach. Pack comfortable trainers, warm pullover, compact umbrella, modest temple cover-up, and reef-safe beachwear.",
    "hotelExamples": "Indicative stay style: Garden lodge in Sigiriya (1n), heritage hillside hotel in Kandy (1n), tea-estate hotel in Nuwara Eliya (1n), valley-view boutique stay in Ella (1n), and palm-fringed beachfront resort in Bentota (2n)"
  },
  {
    "slug": "14-days-sightseeing-tour",
    "title": "14 Days Sightseeing Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 14,
    "nights": 13,
    "duration": "14 Days / 13 Nights",
    "badge": "GRAND ISLAND CIRCUIT",
    "bestseller": true,
    "tagline": "The definitive two-week Sri Lanka grand loop — uniting twin leopard safaris in Wilpattu and Yala, both ancient capitals of Anuradhapura and Polonnaruwa, highland rail, Mirissa, and Galle.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Adaptable with East Coast Beach Finale May – Sep)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Balanced · 2.5–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 650,
      "3-star": 1120,
      "4-star": 1590,
      "5-star": 2690
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
    "gallery": [
      {
        "src": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
        "alt": "Ancient stone steps, guardstones, and seated Buddha at Polonnaruwa Vatadage"
      },
      {
        "src": "assets/images/sltda/anuradhapura.webp",
        "alt": "Colossal whitewashed ancient stupas of UNESCO Anuradhapura"
      },
      {
        "src": "assets/images/tours/yala-leopard.webp",
        "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Wilpattu",
        "destId": "wilpattu"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Polonnaruwa",
        "destId": "polonnaruwa"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Mirissa",
        "destId": null
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "14 Days / 13 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Balanced · 2.5–3.5 hrs/day",
      "bestSeason": "Nov – Apr (Adaptable with East Coast Beach Finale May – Sep)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "When you have a full fortnight to give Sri Lanka, the island reveals itself without a single compromise. Our flagship fourteen-day circuit sweeps thoughtfully from northwest to south, allowing you to compare two distinct wildlife worlds — the tranquil, forested lakes (villus) of Wilpattu National Park and the rugged coastal bushland of Yala — while walking through both great ancient kingdoms of Anuradhapura and Polonnaruwa.\n\nBetween those landmarks, the tempo stays calm and restorative: two nights in Sigiriya, cool tea hills in Nuwara Eliya, the celebrated blue mountain train into Ella, golden Indian Ocean days in Mirissa, and a timeless colonial close along UNESCO Galle Dutch Fort. It is the quintessential all-in-one private journey for guests who want to experience Sri Lanka completely.",
    "storyParagraphs": [
      "When you have a full fortnight to give Sri Lanka, the island reveals itself without a single compromise. Our flagship fourteen-day circuit sweeps thoughtfully from northwest to south, allowing you to compare two distinct wildlife worlds — the tranquil, forested lakes (villus) of Wilpattu National Park and the rugged coastal bushland of Yala — while walking through both great ancient kingdoms of Anuradhapura and Polonnaruwa.",
      "Between those landmarks, the tempo stays calm and restorative: two nights in Sigiriya, cool tea hills in Nuwara Eliya, the celebrated blue mountain train into Ella, golden Indian Ocean days in Mirissa, and a timeless colonial close along UNESCO Galle Dutch Fort. It is the quintessential all-in-one private journey for guests who want to experience Sri Lanka completely."
    ],
    "highlights": [
      "Enjoy two contrasting private 4×4 wildlife safaris: uncrowded, lake-studded Wilpattu in the northwest and dramatic coastal Yala in the southeast.",
      "Walk the entire Cultural Triangle trilogy — sacred Anuradhapura, fifth-century Sigiriya Lion Rock, and medieval Polonnaruwa’s sculpted granite Buddhas.",
      "Experience royal Kandy, misty Nuwara Eliya tea plantations, and the legendary blue highland train across Nine Arch Bridge into Ella.",
      "Unwind with two golden Indian Ocean nights in Mirissa followed by sunset rampart walks inside 17th-century Galle Dutch Fort."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Negombo Coastal Welcome",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Lagoon & Shoreline"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Quiet beachfront villa upgrade for smooth arrival recovery.",
        "desc": "Your chauffeur-guide greets you at Colombo Airport for a brief twenty-five-minute transfer to Negombo’s breezy coast, setting an unhurried tone for your fortnight across Ceylon."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Wilpattu National Park Wilderness",
        "drive": "~3.5 hrs · 150 km",
        "stops": [
          "Puttalam Coastal Lagoons",
          "Wilpattu Wilderness Border"
        ],
        "meals": "Breakfast",
        "overnight": "Wilpattu",
        "dropOff": null,
        "optionalUpgrade": "Luxury glamping safari camp tucked beneath jungle trees bordering Wilpattu.",
        "desc": "Travel north along Sri Lanka’s quiet western flank toward Wilpattu — the island’s largest and most serene national park, famed for natural sand-rimmed lakes (villus), sloth bears, and elusive forest leopards."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Dawn Private 4×4 Wilpattu Safari & Sacred Anuradhapura",
        "drive": "~1 hr · 42 km (afternoon transfer to Anuradhapura)",
        "stops": [
          "Wilpattu National Park",
          "Jaya Sri Maha Bodhi",
          "Ruwanwelisaya Stupa"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": "Full-day photography safari permit in Wilpattu for dedicated wildlife enthusiasts.",
        "desc": "Enter Wilpattu at sunrise by private 4×4 jeep along shaded jungle tracks with far fewer vehicles than southern parks. In the calm afternoon, transfer forty-five minutes east to explore Anuradhapura’s sacred white stupas and 2,300-year-old Bodhi tree."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Anuradhapura to Sigiriya Cultural Heartland",
        "drive": "~1.5 hrs · 75 km",
        "stops": [
          "Mihintale Hilltop Monastery",
          "Ancient Reservoirs",
          "Sigiriya"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Late-afternoon private 4×4 elephant gathering safari in Minneriya or Kaudulla National Park.",
        "desc": "Climb Mihintale’s quiet frangipani-lined stone stairs in the cool morning before gliding south into Sigiriya for a relaxed two-night forest stay."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Medieval Polonnaruwa",
        "drive": "~1 hr · 55 km (each way)",
        "stops": [
          "Sigiriya Rock Fortress",
          "Polonnaruwa Royal Palace & Gal Vihara"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Private shaded bicycle tour across Polonnaruwa’s medieval stone monuments.",
        "desc": "Ascend fifth-century Sigiriya Lion Rock at 7:00 AM, then spend the afternoon wandering 12th-century Polonnaruwa — marveling at serene rock-carved Buddhas and lakeside pavilions once home to medieval kings."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Dambulla Cave Temple to Sacred Royal Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Dambulla Royal Cave Temple",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Traditional Kandyan cultural drumming performance prior to evening temple ceremonies.",
        "desc": "Step inside Dambulla’s first-century painted rock caves before winding up into royal Kandy for twilight drumming and floral offerings at Sri Dalada Maligawa."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens to Misty Nuwara Eliya",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Working Ceylon Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Stay in a restored colonial tea-planter bungalow overlooking emerald highland hills.",
        "desc": "Stroll beneath towering palms and orchid houses in Peradeniya before climbing into cool highland tea country for a private single-estate factory tour and tasting."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Scenic Highland Train to Ella & Nine Arch Bridge",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car",
        "stops": [
          "Nanu Oya Station",
          "Cloud Forest Pass",
          "Nine Arch Bridge"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seating coordinated ahead of railway release.",
        "desc": "Board Sri Lanka’s celebrated blue mountain train as mist curls over emerald valleys and stone viaducts. Meet your chauffeur effortlessly at Ella Station and visit Nine Arch Bridge in warm afternoon light."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Little Adam’s Peak & Unhurried Highland Day in Ella",
        "drive": "~20 mins · Local touring",
        "stops": [
          "Little Adam’s Peak",
          "Ella Gap",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Guided Ella Rock ridge walk or private mountain clay-pot cooking lesson.",
        "desc": "Give yourself a full unhurried day in the hills — walk Little Adam’s Peak at sunrise, savor fresh wood-fired curries, and linger over panoramic mountain views from your balcony."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Scenic Descent from Ella to Yala Wilderness",
        "drive": "~2.5 – 3 hrs · 98 km",
        "stops": [
          "Ravana Falls",
          "Tissamaharama Wetlands",
          "Yala Border"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Luxury tented bush-camp upgrade overlooking Yala’s coastal scrubland.",
        "desc": "Descend past cascading Ravana Falls from cool tea country onto the sun-warmed wildlife plains of southeast Sri Lanka for a peaceful evening ahead of safari dawn."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Dawn Private 4×4 Yala Leopard Safari & Drive to Mirissa Bay",
        "drive": "~2 hrs · 115 km",
        "stops": [
          "Yala National Park",
          "Southern Headlands",
          "Mirissa Beach"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": "Seamless Udawalawe / Yala Block 5 routing during September/October Block 1 conservation closure.",
        "desc": "Set off at 5:30 AM in a private 4×4 jeep tracking Yala’s coastal leopards, wild elephants, and lagoon birdlife — comparing its dramatic rocky outcrops with Wilpattu’s quiet forest lakes. Cruise west to golden Mirissa Bay by late afternoon."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Full Sun-Warm Ocean & Whale-Bay Day in Mirissa",
        "drive": "Local coastal leisure only",
        "stops": [
          "Mirissa Crescent Bay",
          "Coconut Tree Hill",
          "Secret Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": "Ethical morning blue-whale cruise (Nov – Apr) or private sunset sailing catamaran.",
        "desc": "Trade safari dust for warm turquoise tides — swim in sheltered coves, watch coastal sunsets from palm-topped headlands, and linger barefoot over grilled reef catch beside the waves."
      },
      {
        "badge": "Day 13",
        "day": "Day 13",
        "timeWindow": null,
        "title": "Coastal Hop to UNESCO Galle Dutch Fort",
        "drive": "~1 hr · 36 km",
        "stops": [
          "Weligama Bay",
          "Galle Dutch Fort Ramparts",
          "Lighthouse"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private historian-led twilight walk through Galle Fort’s colonial mansions and courtyards.",
        "desc": "Glide forty-five minutes west along the ocean road into 17th-century Galle Dutch Fort for independent galleries, amber rampart sunsets, and a celebratory farewell dinner inside the fort walls."
      },
      {
        "badge": "Day 14",
        "day": "Day 14",
        "timeWindow": null,
        "title": "Galle Fort Morning & Expressway Departure to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km",
        "stops": [
          "Galle Fort",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Seamless 90-minute Colombo-to-Maldives twin-centre extension coordinated on request.",
        "desc": "Savor a calm final coffee inside Galle’s shaded courtyards before your chauffeur-guide transfers you effortlessly up the Southern Expressway to Colombo Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Dedicated licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "Scenic train booking assistance",
      "13 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "24/7 Colombo WhatsApp care",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & Sri Lanka ETA visa",
      "Lunches & dinners",
      "Monument tickets, Wilpattu & Yala private 4×4 jeep safaris & optional whale cruise (itemized cleanly or pre-bundled on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Complete Two-Week Heritage, Dual-Safari & Rail Loop",
    "approxDistanceKm": "~1,100 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs on transfer days (balanced with 2-night hubs)",
    "suitability": [
      "Two-Week Grand Tour Travelers",
      "Couples",
      "Families (8+)",
      "Wildlife & Culture Lovers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board Optional at Wilpattu & Yala Lodges",
    "dietaryNote": "Full vegetarian, vegan, halal, and gluten-free support across all 10 stops; wildlife lodges prepare early breakfast packs for dawn safaris in Wilpattu and Yala.",
    "ticketGuidance": "Scenic Nanu Oya–Ella train coordination is included. Official heritage tickets and both private 4x4 safaris are itemized at cost or pre-bundled: Anuradhapura (~USD 30), Sigiriya (~USD 35), Polonnaruwa (~USD 30), Temple of the Tooth (~USD 10), Wilpattu & Yala DWC permits (~USD 35–42 pp each) + private 4x4 jeeps (~USD 50–65 per drive), plus optional Mirissa whale cruise.",
    "packingNote": "Complete island sweep from 34 C dry-zone parks to 13 C hill country and 30 C southern coves. Bring trainers, muted safari clothes, warm highland layer, rain shell, modest temple attire with socks, swimwear, and binoculars.",
    "hotelExamples": "Indicative stay style: Arrival hotel in Negombo (1n), bush safari camp near Wilpattu (1n), heritage hotel in Anuradhapura (1n), forest lodge in Sigiriya (2n), hillside hotel in Kandy (1n), colonial estate in Nuwara Eliya (1n), valley-view retreat in Ella (2n), safari lodge near Yala (1n), beachfront boutique hotel in Mirissa (2n), and heritage manor in Galle Fort (1n)"
  },
  {
    "slug": "sri-lanka-3-days-south-tour",
    "title": "Sri Lanka 3 Days South Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 3,
    "nights": 2,
    "duration": "3 Days / 2 Nights",
    "badge": "SOUTH COAST MINI-BREAK",
    "bestseller": false,
    "tagline": "A sunlit three-day southern escape weaving Bentota’s quiet mangroves, 17th-century Galle Dutch Fort ramparts, and Mirissa’s golden Indian Ocean bays.",
    "startEnd": "Colombo / CMB Airport (Round Trip)",
    "bestSeason": "Nov – Apr",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Relaxed · 1.5–2.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 165,
      "3-star": 275,
      "4-star": 395,
      "5-star": 690
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/galle.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/galle.webp",
        "alt": "Cobbled heritage lanes and coastal bastions of UNESCO Galle Fort"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      },
      {
        "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
        "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
      },
      {
        "src": "assets/images/sltda/matara.webp",
        "alt": "Southern coastal ramparts and Indian Ocean views of Matara"
      }
    ],
    "routeStops": [
      {
        "name": "Colombo",
        "destId": "colombo"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      },
      {
        "name": "Galle",
        "destId": "galle"
      },
      {
        "name": "Mirissa",
        "destId": null
      }
    ],
    "atAGlance": {
      "duration": "3 Days / 2 Nights",
      "startEnd": "Colombo / CMB Airport (Round Trip)",
      "pace": "Relaxed · 1.5–2.5 hrs/day",
      "bestSeason": "Nov – Apr",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Short on time in Colombo yet eager to feel Sri Lanka’s coastal soul? This three-day private southern break glides effortlessly down the Southern Expressway into a gentler rhythm of cinnamon-scented river lagoons, coral-stone Dutch bastions, and palm-lined turquoise crescents. Every driving stretch stays under two hours, leaving long, unhurried afternoons for ocean swims and courtyard coffee.\n\nYour licensed chauffeur-guide handles every coastal transfer and quiet local stop along the way — from an early-morning mangrove boat safari in Bentota to golden-hour walks atop Galle Fort’s sea walls and optional seasonal blue-whale sightings off Mirissa. It is an ideal standalone long weekend, Colombo business extension, or soft landing before flying onward.",
    "storyParagraphs": [
      "Short on time in Colombo yet eager to feel Sri Lanka’s coastal soul? This three-day private southern break glides effortlessly down the Southern Expressway into a gentler rhythm of cinnamon-scented river lagoons, coral-stone Dutch bastions, and palm-lined turquoise crescents. Every driving stretch stays under two hours, leaving long, unhurried afternoons for ocean swims and courtyard coffee.",
      "Your licensed chauffeur-guide handles every coastal transfer and quiet local stop along the way — from an early-morning mangrove boat safari in Bentota to golden-hour walks atop Galle Fort’s sea walls and optional seasonal blue-whale sightings off Mirissa. It is an ideal standalone long weekend, Colombo business extension, or soft landing before flying onward."
    ],
    "highlights": [
      "Glide by private boat through Bentota and Madu River mangrove tunnels and quiet cinnamon islets.",
      "Stroll the UNESCO-listed coral ramparts, lighthouse, and boutique cafés of 17th-century Galle Dutch Fort at sunset.",
      "Unwind beside Mirissa’s golden crescent bay, Coconut Tree Hill, and tranquil southern swimming coves.",
      "Travel swiftly via Sri Lanka’s Southern Expressway with zero long inland transfers and zero forced shop stops."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "Colombo to Bentota Lagoons & Galle Fort Arrival",
        "drive": "~2.5 hrs · 125 km (via Southern Expressway & coastal road)",
        "stops": [
          "Bentota River Mangroves",
          "Kosgoda Coastal Stretch",
          "Galle Dutch Fort"
        ],
        "meals": "At Leisure (Curated coastal lunch stop recommended en route)",
        "overnight": "Galle / Unawatuna",
        "dropOff": null,
        "optionalUpgrade": "Private guided architectural walk inside Geoffrey Bawa’s Lunuganga Estate in Bentota.",
        "desc": "Depart Colombo after breakfast and follow the palm-lined coast south to Bentota. Board a quiet river skiff past water monitors, kingfishers, and shaded mangrove creeks before continuing to Galle in time for a golden-hour promenade along the 17th-century fort ramparts."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Mirissa Golden Bays & Southern Coastline",
        "drive": "~1 hr · 36 km (each way along coastal road)",
        "stops": [
          "Weligama Bay",
          "Coconut Tree Hill",
          "Mirissa Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa / Galle",
        "dropOff": null,
        "optionalUpgrade": "Ethical morning blue-whale & spinner-dolphin boat excursion from Mirissa Harbour (November – April) or beginner surf lesson in Weligama.",
        "desc": "Wake to sea breezes and trace the sunlit southern headland toward Mirissa. Spend a slow day swimming in clear sheltered bays, watching stilt-fishing viewpoints along the coast, and enjoying freshly grilled reef fish beside the sand as twilight settles over the Indian Ocean."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Slow Galle Morning & Private Return to Colombo / CMB Airport",
        "drive": "~2 – 2.5 hrs · 145 km (via Southern Expressway)",
        "stops": [
          "Galle Fort Boutiques & Maritime Museum",
          "Colombo / CMB Drop-off"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Curated Colombo colonial lunch or Geoffrey Bawa’s Number 11 residence visit before your evening flight.",
        "desc": "Enjoy a relaxed final morning sipping single-origin Ceylon coffee inside Galle Fort’s leafy courtyards. When you are ready, your chauffeur-guide transfers you smoothly up the Southern Expressway straight to your Colombo hotel or Bandaranaike International Airport (CMB)."
      }
    ],
    "included": [
      "Private AC vehicle with fuel, expressway tolls & parking",
      "Dedicated licensed English-speaking chauffeur-guide (including meals & stay)",
      "2 nights accommodation in your chosen tier with daily breakfast (unless Chauffeur-Only)",
      "Complimentary chilled water daily",
      "24/7 Colombo WhatsApp desk support",
      "Zero forced tourist-shop detours guarantee"
    ],
    "notIncluded": [
      "International flights & Sri Lanka ETA visa",
      "Lunches, dinners & personal beverages",
      "Boat safari, Lunuganga, or whale-watching tickets (itemized transparently or pre-arranged on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 1,
    "physicalLabel": "1/5 · Easy Short Southern Coastal Escape",
    "approxDistanceKm": "~370 km total",
    "avgDailyDrive": "1–2.5 hrs/day via Southern Expressway",
    "suitability": [
      "Short-Break & Weekend Travelers",
      "Couples",
      "Families (All Ages)",
      "Seniors & Transit Guests"
    ],
    "mealBasis": "Daily Breakfast (BB) · Beachside & Fort Café Dining Flexible",
    "dietaryNote": "Galle Fort, Unawatuna, and Mirissa provide effortless vegetarian, vegan, fresh seafood, halal, and gluten-free dining.",
    "ticketGuidance": "Southern Expressway tolls and private AC vehicle are included. Galle Fort and Mirissa beaches are free; optional excursions paid directly at cost: Bentota/Madu River mangrove boat (~USD 25–35/boat) and seasonal Mirissa whale-watching cruise (~USD 45–65 pp).",
    "packingNote": "Warm, sunny southern coastline (29–32 C; peak calm seas Nov–Apr). Pack airy linens, swimwear, reef-safe sunscreen, sunglasses, sunhat, and comfortable sandals for Galle Fort ramparts.",
    "hotelExamples": "Indicative stay style: Restored colonial fort inn or cove hotel in Galle/Unawatuna (1n) and beachfront boutique stay in Mirissa/Galle (1n)"
  },
  {
    "slug": "sri-lanka-10-days-sightseeing-tour",
    "title": "Sri Lanka 10 Days Sightseeing Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 10,
    "nights": 9,
    "duration": "10 Days / 9 Nights",
    "badge": "CLOUD FOREST & WORLD'S END",
    "bestseller": false,
    "tagline": "A nature-rich ten-day highlands and wildlife journey — trading northern ruins for a dawn UNESCO Horton Plains cloud-forest trek alongside Sigiriya, Ella, Yala, and Galle.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Clear Morning Views at World's End Jan – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Balanced · 2–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 455,
      "3-star": 780,
      "4-star": 1100,
      "5-star": 1860
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/horton-plains.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/horton-plains.webp",
        "alt": "Misty cloud-forest plateau and World's End escarpment at Horton Plains"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Horton Plains",
        "destId": "horton-plains"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "10 Days / 9 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Balanced · 2–3.5 hrs/day",
      "bestSeason": "Nov – Apr (Clear Morning Views at World's End Jan – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Whereas our other ten-day route ventures north to Anuradhapura, this ten-day edition invests those extra highland days into Sri Lanka’s most dramatic mountain plateau: UNESCO-listed Horton Plains National Park. Set 2,100 meters above sea level, its rolling montane grasslands and mossy cloud forests drop abruptly nearly 900 meters at the sheer precipice of World’s End.\n\nBy trimming longer northern transfers, you gain calmer two-night stays in Sigiriya, Nuwara Eliya, and Galle, plenty of breathing room for the scenic train into Ella, and a private dawn leopard safari in Yala — making this the premier ten-day choice for hikers, photographers, and lovers of cool mountain air.",
    "storyParagraphs": [
      "Whereas our other ten-day route ventures north to Anuradhapura, this ten-day edition invests those extra highland days into Sri Lanka’s most dramatic mountain plateau: UNESCO-listed Horton Plains National Park. Set 2,100 meters above sea level, its rolling montane grasslands and mossy cloud forests drop abruptly nearly 900 meters at the sheer precipice of World’s End.",
      "By trimming longer northern transfers, you gain calmer two-night stays in Sigiriya, Nuwara Eliya, and Galle, plenty of breathing room for the scenic train into Ella, and a private dawn leopard safari in Yala — making this the premier ten-day choice for hikers, photographers, and lovers of cool mountain air."
    ],
    "highlights": [
      "Hike the crisp 9 km circular loop across UNESCO Horton Plains National Park at dawn to World’s End escarpment and Baker’s Falls.",
      "Enjoy two restorative nights in Sigiriya to pair fifth-century Lion Rock with optional Minneriya elephant viewing.",
      "Ride the celebrated highland train from tea country into Ella with unhurried time for Little Adam’s Peak and Nine Arch Bridge.",
      "Track leopards and sloth bears by private 4×4 jeep in Yala before finishing with two coastal nights in Galle Dutch Fort."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Negombo Coastal Rest",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Lagoon & Shoreline"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Lagoon sunset boat ride past traditional outrigger fishing canoes.",
        "desc": "Arrive smoothly to your chauffeur-guide’s welcome and transfer just twenty-five minutes to Negombo’s breezy waterfront to unwind after your flight."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Dambulla Caves & Sigiriya",
        "drive": "~3.5 hrs · 148 km",
        "stops": [
          "Dambulla Royal Cave Temple",
          "Sigiriya Forested Plains"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Guided golden-hour walk up Pidurangala Rock.",
        "desc": "Travel northeast into Sri Lanka’s green Cultural Triangle, pausing to admire the tranquil painted Buddha chambers of Dambulla Cave Temple before settling into your peaceful Sigiriya lodge for two nights."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Rural Afternoon",
        "drive": "~30 mins · Local touring",
        "stops": [
          "Sigiriya Rock Fortress",
          "Ancient Water Gardens"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Afternoon private 4×4 elephant gathering safari in Minneriya or Kaudulla National Park.",
        "desc": "Ascend fifth-century Sigiriya Lion Rock at 7:00 AM while jungle birds greet the morning. Spend an unhurried afternoon swimming beneath the trees or watching wild elephant herds gather beside ancient reservoirs."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Sigiriya to Sacred Royal Kandy",
        "drive": "~2.5 hrs · 90 km",
        "stops": [
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Morning stroll through Udawatta Kele Royal Forest Sanctuary above Kandy Lake.",
        "desc": "Climb smoothly into the central hills of Sri Lanka’s last royal capital. Enjoy a quiet afternoon overlooking Kandy Lake before experiencing evening temple rituals and drumming at Sri Dalada Maligawa."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens to Nuwara Eliya Tea Hills",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Working Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Fireside dinner inside a classic highland estate bungalow.",
        "desc": "Walk beneath orchid pavilions and towering bamboo groves in Peradeniya, then wind upward past emerald tea slopes and silver waterfalls into cool Nuwara Eliya for a two-night mountain stay."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Dawn Cloud-Forest Trek in UNESCO Horton Plains (World’s End)",
        "drive": "~1 hr · 32 km (each way to park gate)",
        "stops": [
          "Horton Plains National Park",
          "Mini World’s End",
          "World’s End",
          "Baker’s Falls"
        ],
        "meals": "Breakfast (Packed mountain picnic breakfast)",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Licensed naturalist walking guide to spot endemic whistling thrushes, sambar deer, and purple-faced langurs.",
        "desc": "Depart at 5:30 AM to reach the sheer cliff edge of World’s End before highland mist rolls in around 9:30 AM. Complete the invigorating 9 km loop past mossy cloud forest, wild sambar deer, and rushing Baker’s Falls, returning to Nuwara Eliya for a warm, unhurried afternoon by the fire."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Scenic Highland Train to Ella & Nine Arch Bridge",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car",
        "stops": [
          "Nanu Oya Station",
          "Nine Arch Bridge",
          "Ella Village"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seating arranged ahead of release.",
        "desc": "Glide through emerald tea valleys aboard Sri Lanka’s celebrated blue mountain train. Meet your chauffeur on Ella’s platform and stroll through misty forest trails to Nine Arch Bridge in late-afternoon sun."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Little Adam’s Peak & Scenic Descent to Yala",
        "drive": "~2.5 – 3 hrs · 98 km",
        "stops": [
          "Little Adam’s Peak",
          "Ravana Falls",
          "Yala Wilderness"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Upgrade to a luxury tented bush camp near Yala’s coastal lagoons.",
        "desc": "Catch crisp panoramic views across Ella Gap from Little Adam’s Peak before descending past Ravana Falls onto the warm southeastern wildlife plains bordering Yala National Park."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Private 4×4 Yala Leopard Safari & Coastal Drive to Galle Fort",
        "drive": "~2.5 – 3 hrs · 150 km",
        "stops": [
          "Yala National Park",
          "Southern Coast",
          "Galle Dutch Fort"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 closure.",
        "desc": "Track Sri Lankan leopards, elephants, and vibrant coastal birdlife on a private dawn 4×4 safari in Yala. Transfer west in the afternoon to colonial Galle Fort for golden-hour sea ramparts and a celebratory final coastal dinner."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Galle Fort Morning & Expressway Transfer to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km",
        "stops": [
          "Galle Fort",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Add 1–2 extra beach nights in Galle or Mirissa before departing.",
        "desc": "Savor a calm morning walk along Galle’s coral sea walls before your chauffeur-guide glides you smoothly up the expressway to Colombo Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "Scenic train booking assistance",
      "9 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & Sri Lanka ETA visa",
      "Lunches & dinners",
      "Monument tickets, Horton Plains entry & Yala 4×4 safari permit (itemized transparently or pre-bundled on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 4,
    "physicalLabel": "4/5 · Active Hiking (Horton Plains 9 km) & UNESCO Climbs",
    "approxDistanceKm": "~890 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2–3.5 hrs on transfer days",
    "suitability": [
      "Active Couples",
      "Hiking & Nature Enthusiasts",
      "Families (10+)",
      "Photographers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Packed Dawn Breakfasts for Horton Plains & Yala",
    "dietaryNote": "Full vegetarian, vegan, halal, and allergen support; Nuwara Eliya and Yala hotels provide packed breakfasts for early 05:30 trail and safari departures.",
    "ticketGuidance": "Nanu Oya–Ella scenic train coordination is included. Official tickets & safari fees itemized at cost or pre-bundled: Sigiriya (~USD 35), Temple of the Tooth (~USD 10), Horton Plains DWC permit (~USD 35–41 pp), and Yala DWC permit (~USD 35–42 pp) + private 4x4 safari jeep (~USD 50–65). Optional Minneriya safari on Day 3.",
    "packingNote": "Wide temperature range: frosty dawn at 2,100 m Horton Plains (6–12 C) to 34 C dry plains at Sigiriya and Yala. Pack broken-in hiking shoes, warm fleece/windbreaker, rain jacket, muted safari clothing, modest temple wrap, and swimwear.",
    "hotelExamples": "Indicative stay style: Arrival stay in Negombo (1n), forest-edge boutique lodge in Sigiriya (2n), hillside hotel in Kandy (1n), highland bungalow hotel in Nuwara Eliya (2n), mountain retreat in Ella (1n), safari lodge near Yala (1n), and colonial boutique manor in Galle (1n)"
  },
  {
    "slug": "sri-lanka-12-days-sightseeing-tour",
    "title": "Sri Lanka 12 Days Sightseeing Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 12,
    "nights": 11,
    "duration": "12 Days / 11 Nights",
    "badge": "KNUCKLES WILDERNESS EDITION",
    "bestseller": false,
    "tagline": "An elevated twelve-day island circuit stepping off the main tourist trail into the UNESCO Knuckles Mountain Range — paired with Anuradhapura, Ella, Yala, Mirissa, and Galle.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr & Jul – Sep (Clear Knuckles Trails Feb – Apr & Jul – Aug)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Active-Balanced · 2.5–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 550,
      "3-star": 940,
      "4-star": 1340,
      "5-star": 2260
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/knuckles-range.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/knuckles-range.webp",
        "alt": "Cloud-wrapped peaks and forest ridges of the Knuckles Mountain Range"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/nine-arch-bridge-train.webp",
        "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
      },
      {
        "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
        "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Knuckles Range",
        "destId": "knuckles-range"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Mirissa",
        "destId": null
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "12 Days / 11 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Active-Balanced · 2.5–3.5 hrs/day",
      "bestSeason": "Nov – Apr & Jul – Sep (Clear Knuckles Trails Feb – Apr & Jul – Aug)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Between royal Kandy and the high tea estates of Nuwara Eliya rises one of Sri Lanka’s most breathtaking yet quietly visited UNESCO landscapes: the Knuckles Conservation Forest. Named for its five mist-wrapped mountain peaks resembling a clenched fist, this highland wilderness shelters terraced hill villages, crystalline streams, and rare endemic cloud-forest flora.\n\nThis twelve-day route gives discerning nature lovers and walkers an intimate two-day mountain chapter in the Knuckles Range without sacrificing any of the island’s classics — seamlessly connecting Anuradhapura, Sigiriya, the highland railway to Ella, dawn Yala leopards, and relaxed southern evenings in Mirissa and Galle.",
    "storyParagraphs": [
      "Between royal Kandy and the high tea estates of Nuwara Eliya rises one of Sri Lanka’s most breathtaking yet quietly visited UNESCO landscapes: the Knuckles Conservation Forest. Named for its five mist-wrapped mountain peaks resembling a clenched fist, this highland wilderness shelters terraced hill villages, crystalline streams, and rare endemic cloud-forest flora.",
      "This twelve-day route gives discerning nature lovers and walkers an intimate two-day mountain chapter in the Knuckles Range without sacrificing any of the island’s classics — seamlessly connecting Anuradhapura, Sigiriya, the highland railway to Ella, dawn Yala leopards, and relaxed southern evenings in Mirissa and Galle."
    ],
    "highlights": [
      "Trek misty cloud-forest ridges, terraced mountain hamlets, and hidden waterfalls inside the UNESCO Knuckles Mountain Range with a local naturalist.",
      "Walk ancient Anuradhapura’s sacred dagobas and climb fifth-century Sigiriya Lion Rock at sunrise.",
      "Experience Kandy’s Tooth Relic ceremony, high-grown Ceylon tea estates, and the scenic blue train into Ella.",
      "Pair a private dawn Yala 4×4 leopard safari with golden southern days in Mirissa and UNESCO Galle Dutch Fort."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Welcome & Negombo Coastal Rest",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Beach & Lagoon"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Quiet beachfront villa upgrade for effortless jet-lag recovery.",
        "desc": "Meet your chauffeur-guide at Colombo Airport for a brief twenty-five-minute transfer to Negombo’s breezy coast and a relaxed first evening beside the Indian Ocean."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Ancient Anuradhapura",
        "drive": "~3.5 – 4 hrs · 170 km",
        "stops": [
          "Jaya Sri Maha Bodhi",
          "Ruwanwelisaya",
          "Twin Ponds (Kuttam Pokuna)"
        ],
        "meals": "Breakfast",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": "Guided dusk walk up Mihintale’s ancient monastic rock steps.",
        "desc": "Travel north into Sri Lanka’s earliest royal capital, strolling serenely through sacred white stupas, lotus ponds, and ancient monasteries in golden afternoon light."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Anuradhapura to Sigiriya & Dry-Zone Heartland",
        "drive": "~1.5 hrs · 75 km",
        "stops": [
          "Ancient Reservoirs",
          "Sigiriya Countryside"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Late-afternoon private 4×4 elephant gathering safari in Minneriya or Kaudulla National Park.",
        "desc": "Glide ninety minutes south into forested Sigiriya. Keep the afternoon tranquil beside your pool or venture into Minneriya’s lakeside grasslands to watch wild elephant herds."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Sunrise Sigiriya Climb & Drive to Royal Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Dambulla Cave Temple",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Evening stroll around Kandy Lake followed by traditional Kandyan drumming.",
        "desc": "Ascend fifth-century Sigiriya Lion Rock at 7:00 AM, admire Dambulla’s painted rock shrines, and arrive in Kandy’s cool foothills in time for the evening pooja at Sri Dalada Maligawa."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Kandy to the UNESCO Knuckles Mountain Range",
        "drive": "~1.5 – 2 hrs · 45 km (scenic winding mountain ascent)",
        "stops": [
          "Peradeniya Gardens (Optional Morning)",
          "Knuckles Ridge Viewpoints",
          "Eco Mountain Lodge"
        ],
        "meals": "Breakfast",
        "overnight": "Knuckles Range Foothills",
        "dropOff": null,
        "optionalUpgrade": "Stay in an intimate luxury mountain camp perched above terraced paddy valleys.",
        "desc": "Leave Kandy’s lake behind and climb into quiet spice-scented valleys bordering the UNESCO Knuckles Conservation Forest. Spend the afternoon breathing cool mountain air as mist drifts across jagged five-knuckle peaks."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Full Guided Knuckles Wilderness Trek & Hidden Village Lunch",
        "drive": "Local 4×4 / trailhead transfer",
        "stops": [
          "Knuckles Cloud Forest Trails",
          "Terraced Mountain Village",
          "Natural Waterfall Pool"
        ],
        "meals": "Breakfast (Village lunch arranged easily on request)",
        "overnight": "Knuckles Range Foothills",
        "dropOff": null,
        "optionalUpgrade": "Tailor trail length from a gentle 5 km village walk to a vigorous 12 km ridge trek with a resident naturalist.",
        "desc": "Spend a deeply restorative day on foot with a local mountain guide, weaving through pygmy cloud forests, cardamom shade groves, and crystalline mountain streams before sharing warm wood-fired village curries overlooking emerald valleys."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Knuckles Range to Misty Nuwara Eliya Tea Country",
        "drive": "~3.5 hrs · 105 km",
        "stops": [
          "Victoria Reservoir Scenic Pass",
          "Ramboda Falls",
          "Working Ceylon Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Fireside afternoon tea inside a heritage colonial hill-country bungalow.",
        "desc": "Descend gently past shimmering Victoria Reservoir and climb onward into the manicured tea carpets of Nuwara Eliya, pausing at a working factory to taste freshly rolled highland harvests."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Scenic Highland Train to Ella & Nine Arch Bridge",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car",
        "stops": [
          "Nanu Oya Station",
          "Cloud Forest Pass",
          "Nine Arch Bridge"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seating arranged ahead of time (subject to railway release).",
        "desc": "Step aboard the iconic blue mountain train from Nanu Oya to Ella as tea ridges and pine ravines glide past your window. Meet your chauffeur at Ella Station for golden-hour views of the Nine Arch Bridge."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Little Adam’s Peak & Descent to Yala Wilderness",
        "drive": "~2.5 – 3 hrs · 98 km",
        "stops": [
          "Little Adam’s Peak",
          "Ravana Falls",
          "Yala / Tissamaharama"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Boutique tented safari lodge upgrade near Yala’s quiet eastern boundary.",
        "desc": "Take a breezy morning stroll up Little Adam’s Peak above Ella Gap before descending past Ravana Falls onto the wild dry-zone plains of Yala."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Private 4×4 Yala Leopard Safari & Coastal Drive to Mirissa",
        "drive": "~2 hrs · 115 km",
        "stops": [
          "Yala National Park",
          "Southern Headlands",
          "Mirissa Bay"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": "Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 conservation closure.",
        "desc": "Track leopards, sloth bears, and wild elephants at dawn in a dedicated private 4×4 jeep before gliding west along the southern coast to unwind beside Mirissa’s golden crescent bay."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Slow Mirissa Morning & Sunset Arrival in Galle Dutch Fort",
        "drive": "~1 hr · 36 km",
        "stops": [
          "Mirissa Beach",
          "Weligama Coast",
          "Galle Dutch Fort Ramparts"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Dawn ethical blue-whale watching cruise from Mirissa (Nov – Apr) before your short afternoon hop to Galle.",
        "desc": "Enjoy an unhurried coastal morning swimming in warm Indian Ocean swells before transferring forty-five minutes west to 17th-century Galle Dutch Fort for sunset bastions and a celebratory farewell dinner."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Galle Fort Morning & Expressway Departure to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km",
        "stops": [
          "Galle Fort",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Colombo boutique dining stop prior to late-evening departures.",
        "desc": "Sip one last freshly brewed Ceylon coffee inside Galle’s coral-walled alleys before your chauffeur-guide escorts you effortlessly up the Southern Expressway to Colombo Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "Scenic train booking assistance",
      "11 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & ETA visa",
      "Lunches & dinners",
      "Entrance tickets, Knuckles trekking permit/naturalist guide & Yala 4×4 jeep safari (itemized transparently or pre-bundled on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 4,
    "physicalLabel": "4/5 · Active Mountain Trekking (Knuckles) & Full Island Loop",
    "approxDistanceKm": "~1,000 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2–3.5 hrs on transfer days (with Knuckles trailhead transfers)",
    "suitability": [
      "Trekking & Cloud-Forest Lovers",
      "Active Couples",
      "Adventure Families (10+)",
      "Photographers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board Strongly Recommended at Knuckles Eco-Lodge",
    "dietaryNote": "Knuckles mountain lodges cook wholesome farm-to-table Sri Lankan vegetarian, vegan, and non-veg meals; urban and coastal hubs cover halal and gluten-free needs easily.",
    "ticketGuidance": "Scenic Nanu Oya–Ella rail coordination is included. Official tickets, trekking permit, and Yala safari are itemized transparently at cost or pre-bundled: Anuradhapura (~USD 30), Sigiriya (~USD 35), Temple of the Tooth (~USD 10), Knuckles Conservation Forest permit + local naturalist guide (~USD 25–40 pp), and Yala DWC permit (~USD 35–42 pp) + private 4x4 jeep.",
    "packingNote": "Humid cloud-forest trails in Knuckles require grippy hiking shoes, breathable quick-dry layers, rain jacket, insect repellent, and leech socks (arranged locally); pair with warm fleece for Nuwara Eliya (13 C), modest temple wear, and beachwear for Mirissa/Galle.",
    "hotelExamples": "Indicative stay style: Coastal stay in Negombo (1n), heritage hotel in Anuradhapura (1n), jungle lodge in Sigiriya (1n), hill hotel in Kandy (1n), rustic-chic eco-lodge in Knuckles foothills (2n), tea-country stay in Nuwara Eliya (1n), valley hotel in Ella (1n), safari lodge near Yala (1n), bay boutique hotel in Mirissa (1n), and colonial manor in Galle Fort (1n)"
  },
  {
    "slug": "sri-lanka-13-days-sightseeing-tour",
    "title": "Sri Lanka 13 Days Sightseeing Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 13,
    "nights": 12,
    "duration": "13 Days / 12 Nights",
    "badge": "SACRED SUMMIT & MEDIEVAL KINGDOMS",
    "bestseller": false,
    "tagline": "A deeply atmospheric thirteen-day journey pairing medieval Polonnaruwa and Sigiriya with a starlit ascent of sacred Adam’s Peak (Sri Pada), Ella, Yala, Galle, and Bentota.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Dec – May (Adam's Peak Pilgrimage Season; Hatton Tea Trails Year-Round)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Active-Balanced · 2.5–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 595,
      "3-star": 1020,
      "4-star": 1450,
      "5-star": 2450
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/adams-peak.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/adams-peak.webp",
        "alt": "Sacred dawn silhouette of Adam's Peak rising above mountain clouds"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/yala-leopard.webp",
        "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Polonnaruwa",
        "destId": "polonnaruwa"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Adam's Peak",
        "destId": "adams-peak"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Galle",
        "destId": "galle"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      }
    ],
    "atAGlance": {
      "duration": "13 Days / 12 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Active-Balanced · 2.5–3.5 hrs/day",
      "bestSeason": "Dec – May (Adam's Peak Pilgrimage Season; Hatton Tea Trails Year-Round)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Few experiences in South Asia compare to climbing Sri Pada — Adam’s Peak — beneath a ribbon of illuminated pilgrim steps at 2:30 AM, then watching the conical peak cast its triangular shadow across cloud-filled valleys as dawn breaks. This thirteen-day heritage and mountain circuit builds gracefully toward that unforgettable highland sunrise, balanced beforehand by the medieval stone carvings of Polonnaruwa and afterwards by restorative beach days along Galle and Bentota.\n\nDuring pilgrimage season (December to May), the summit path glows with gentle lanterns and warm roadside tea stalls; outside those months (June to November), our planners tailor the Hatton/Castlereagh chapter seamlessly into tranquil lakeside tea-planter bungalow walks and waterfall trails — so the route rewards travelers every month of the year.",
    "storyParagraphs": [
      "Few experiences in South Asia compare to climbing Sri Pada — Adam’s Peak — beneath a ribbon of illuminated pilgrim steps at 2:30 AM, then watching the conical peak cast its triangular shadow across cloud-filled valleys as dawn breaks. This thirteen-day heritage and mountain circuit builds gracefully toward that unforgettable highland sunrise, balanced beforehand by the medieval stone carvings of Polonnaruwa and afterwards by restorative beach days along Galle and Bentota.",
      "During pilgrimage season (December to May), the summit path glows with gentle lanterns and warm roadside tea stalls; outside those months (June to November), our planners tailor the Hatton/Castlereagh chapter seamlessly into tranquil lakeside tea-planter bungalow walks and waterfall trails — so the route rewards travelers every month of the year."
    ],
    "highlights": [
      "Cycle or glide gently through medieval Polonnaruwa’s sculpted Gal Vihara Buddhas and climb fifth-century Sigiriya Lion Rock.",
      "Ascend sacred Adam’s Peak (Sri Pada, 2,243 m) at dawn during pilgrimage season (Dec–May) — or explore Hatton’s misty Castlereagh Reservoir estates off-season.",
      "Ride the iconic highland railway across emerald valleys into Ella for Nine Arch Bridge and mountain views.",
      "Track leopards in Yala by private 4×4 jeep before closing with both colonial Galle Dutch Fort and restorative resort sands in Bentota."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Negombo Coastal Ease",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Lagoon & Shoreline"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Private sunset lagoon cruise past mangroves.",
        "desc": "Meet your chauffeur-guide at Colombo Airport and transfer twenty-five minutes to Negombo’s seafront for a calm first night beside the Indian Ocean."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Dambulla Caves & Sigiriya",
        "drive": "~3.5 hrs · 148 km",
        "stops": [
          "Dambulla Royal Cave Temple",
          "Sigiriya Forested Plains"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Golden-hour walk up neighboring Pidurangala Rock.",
        "desc": "Drive northeast into the ancient Cultural Triangle, pausing at Dambulla’s first-century painted rock caves before checking into your forested Sigiriya lodge for two nights."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Medieval Polonnaruwa",
        "drive": "~1 hr · 55 km (each way)",
        "stops": [
          "Sigiriya Rock Fortress",
          "Polonnaruwa Royal Quadrangle",
          "Gal Vihara"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Private cycling tour through Polonnaruwa’s shaded medieval avenues or afternoon Minneriya elephant safari.",
        "desc": "Ascend Sigiriya Lion Rock at 7:00 AM, then spend the soft afternoon exploring 12th-century Polonnaruwa — Sri Lanka’s remarkably preserved medieval kingdom famed for colossal granite Buddhas carved from a single living rock face."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Sigiriya to Sacred Royal Kandy",
        "drive": "~2.5 hrs · 90 km",
        "stops": [
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Private Kandyan dance showcase before entering Sri Dalada Maligawa.",
        "desc": "Climb smoothly into Sri Lanka’s last royal capital in time for a calm lakeside stroll and the evening ceremonial drumming at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens to Tea-Clad Hatton / Adam’s Peak Foothills",
        "drive": "~3 – 3.5 hrs · 95 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Castlereagh Reservoir",
          "Nallathanniya Foothills"
        ],
        "meals": "Breakfast",
        "overnight": "Adam’s Peak Foothills / Hatton",
        "dropOff": null,
        "optionalUpgrade": "Stay beside tranquil Castlereagh Reservoir in a restored colonial tea-planter bungalow.",
        "desc": "Wander Peradeniya’s giant bamboo avenues before winding through emerald tea hills into the Hatton valley at the foot of Sri Pada. Dine early and rest quietly ahead of your starlit summit climb."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Starlit Sunrise Ascent of Sacred Adam’s Peak (Sri Pada) & Rest in Nuwara Eliya",
        "drive": "~2 – 2.5 hrs · 70 km (afternoon recovery transfer to Nuwara Eliya)",
        "stops": [
          "Adam’s Peak Summit (2,243 m)",
          "Devon & St. Clair’s Falls",
          "Nuwara Eliya"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Off-season (Jun–Nov): Replace the summit climb with a serene guided kayak across Castlereagh Lake and tea-trails walk.",
        "desc": "Begin around 2:00 AM along illuminated pilgrim steps to stand at the summit shrine as the first pink light unveils central Sri Lanka’s misty ridges. Descend for a hearty breakfast and warm shower before an easy afternoon transfer to cool Nuwara Eliya."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Slow Tea-Country Morning & Scenic Train to Ella",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car",
        "stops": [
          "Working Ceylon Tea Factory",
          "Nanu Oya Station",
          "Ella Village"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seating arranged ahead of release.",
        "desc": "Rest your legs after yesterday’s climb with a leisurely Nuwara Eliya tea tasting, then let Sri Lanka’s iconic blue mountain train carry you smoothly past waterfalls and emerald valleys into Ella."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Nine Arch Bridge, Little Adam’s Peak & Highland Calm",
        "drive": "~20 mins · Local touring",
        "stops": [
          "Nine Arch Bridge",
          "Little Adam’s Peak",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Private mountain Ayurvedic foot massage or highland cooking experience.",
        "desc": "Savor an unhurried day in Ella’s crisp hills — walk gently out to Little Adam’s Peak, watch a train cross the stone spans of Nine Arch Bridge, and linger over ridge-top coffee."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Ella to Yala Wildlife Plains",
        "drive": "~2.5 – 3 hrs · 98 km",
        "stops": [
          "Ravana Falls",
          "Tissamaharama Wetlands",
          "Yala Border"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Upgrade to a luxury tented safari camp near Yala’s coastal scrubland.",
        "desc": "Descend from misty mountains onto warm dry-zone scrubland bordering Yala National Park, arriving early enough to relax by your lodge pool before safari dawn."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Private 4×4 Yala Leopard Safari & Drive to UNESCO Galle Fort",
        "drive": "~2.5 – 3 hrs · 150 km",
        "stops": [
          "Yala National Park",
          "Southern Coastline",
          "Galle Dutch Fort"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 conservation closure.",
        "desc": "Track elusive leopards, elephants, and sloth bears by private 4×4 jeep at sunrise before cruising west to colonial Galle Fort for golden-hour walks along coral sea ramparts."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Slow Galle Fort Morning & Short Hop to Bentota Beach",
        "drive": "~1 hr · 62 km",
        "stops": [
          "Galle Fort Boutiques",
          "Kosgoda Coastal Stretch",
          "Bentota Golden Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Guided walk inside Geoffrey Bawa’s Lunuganga estate overlooking Dedduwa Lake.",
        "desc": "Linger over courtyard coffee and artisan galleries in Galle Fort before gliding an hour north along the coast to Bentota’s wide sandy shoreline for two pure restorative nights."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Full Restorative Beach & Mangrove Day in Bentota",
        "drive": "Local leisure only",
        "stops": [
          "Bentota Beach",
          "Bentota River Mangroves"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Private mangrove boat safari or sunset seafood dining beside the Indian Ocean.",
        "desc": "Celebrate thirteen rich days across Sri Lanka with zero alarm clocks — swim in warm Indian Ocean waves, paddle tranquil lagoon creeks, and enjoy an unhurried farewell dinner."
      },
      {
        "badge": "Day 13",
        "day": "Day 13",
        "timeWindow": null,
        "title": "Bentota Morning & Expressway Departure to CMB Airport",
        "drive": "~1.5 – 2 hrs · 108 km",
        "stops": [
          "Bentota",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Colombo boutique dining stop for late-night flights.",
        "desc": "Enjoy one last tropical beachfront breakfast before a smooth expressway transfer straight to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "Scenic train booking assistance",
      "12 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & ETA visa",
      "Lunches & dinners",
      "Entrance tickets, Polonnaruwa bike hire & Yala private 4×4 jeep safari",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 5,
    "physicalLabel": "5/5 · Challenging Dawn Mountain Ascent (Adam's Peak ~5,500 Steps)",
    "approxDistanceKm": "~1,060 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs on transfer days (recovery afternoon post-climb)",
    "suitability": [
      "Fit Hikers & Adventurers",
      "Active Couples",
      "Mountain & Culture Enthusiasts (12+)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board Recommended at Hatton / Adam's Peak Base",
    "dietaryNote": "Energizing carbohydrate-rich vegetarian, vegan, and balanced hotel meals available across every stop; tea-trail bungalows near Hatton easily prepare pre-climb snacks and halal/gluten-free menus.",
    "ticketGuidance": "Adam's Peak (Sri Pada) pilgrimage trail has no entry fee (best climbed Dec–May; off-season guests enjoy Hatton's Castlereagh Reservoir tea trails instead). Scenic train coordination is included. Official UNESCO/wildlife permits itemized at cost or bundled: Sigiriya (~USD 35), Polonnaruwa (~USD 30), Temple of the Tooth (~USD 10), and Yala DWC permit (~USD 35–42 pp) + private 4x4 jeep.",
    "packingNote": "Pre-dawn summit temperatures at 2,243 m Adam's Peak drop to 5–10 C with brisk wind — pack thermal base layer, warm fleece/windproof shell, headlamp, supportive trail shoes, and trekking poles (optional), alongside tropical attire for Sigiriya, Yala, Galle, and Bentota.",
    "hotelExamples": "Indicative stay style: Arrival hotel in Negombo (1n), jungle boutique lodge in Sigiriya (2n), hillside hotel in Kandy (1n), lakeside tea bungalow or mountain lodge in Hatton/Nallathanniya (1n), colonial hotel in Nuwara Eliya (1n), valley retreat in Ella (2n), safari lodge near Yala (1n), heritage fort hotel in Galle (1n), and restorative beach resort in Bentota (2n)"
  },
  {
    "slug": "sri-lanka-8-days-sightseeing-tour",
    "title": "Sri Lanka 8 Days Sightseeing Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 8,
    "nights": 7,
    "duration": "8 Days / 7 Nights",
    "badge": "FAMILY & RAIL ESCAPE",
    "bestseller": false,
    "tagline": "Ancient cave temples, Sigiriya Lion Rock, the celebrated highland train into Ella, and two calm Indian Ocean resort nights on Bentota’s golden beach.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Highlands & Culture Year-Round)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Relaxed-Balanced · 2.5–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 365,
      "3-star": 615,
      "4-star": 855,
      "5-star": 1430
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/what-to-do/eco-tourism.webp",
    "gallery": [
      {
        "src": "assets/images/what-to-do/eco-tourism.webp",
        "alt": "Travelers trekking along a clear rainforest stream in Sri Lanka's emerald highlands"
      },
      {
        "src": "assets/images/sltda/dambulla.webp",
        "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/sltda/bentota.webp",
        "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Dambulla",
        "destId": "dambulla"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Bentota",
        "destId": "bentota"
      }
    ],
    "atAGlance": {
      "duration": "8 Days / 7 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Relaxed-Balanced · 2.5–3.5 hrs/day",
      "bestSeason": "Nov – Apr (Highlands & Culture Year-Round)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Built especially for families and couples who want the magic of the Nuwara Eliya–Ella highland train paired with two full, sun-warmed resort nights by the water, this eight-day itinerary trades colonial town sightseeing in Galle for Bentota’s wide sandy shoreline and tranquil river lagoons.\n\nEvery day balances rich Sri Lankan discovery with genuine downtime — morning climbs at Sigiriya and Dambulla, lakeside temple evenings in Kandy, open-window mountain rail travel into Ella, and an effortless finale beside Bentota’s palm-shaded pools just ninety minutes from Colombo Airport.",
    "storyParagraphs": [
      "Built especially for families and couples who want the magic of the Nuwara Eliya–Ella highland train paired with two full, sun-warmed resort nights by the water, this eight-day itinerary trades colonial town sightseeing in Galle for Bentota’s wide sandy shoreline and tranquil river lagoons.",
      "Every day balances rich Sri Lankan discovery with genuine downtime — morning climbs at Sigiriya and Dambulla, lakeside temple evenings in Kandy, open-window mountain rail travel into Ella, and an effortless finale beside Bentota’s palm-shaded pools just ninety minutes from Colombo Airport."
    ],
    "highlights": [
      "Explore both Dambulla’s 1st-century painted rock caves and fifth-century Sigiriya Lion Rock with calm pacing.",
      "Experience Kandy’s sacred Temple of the Tooth Relic and Peradeniya’s sprawling botanical gardens.",
      "Glide across tea valleys and viaducts aboard the Nanu Oya–Ella scenic train while your luggage rides privately by road.",
      "Unwind with two consecutive nights on Bentota’s golden beach, complete with optional river mangrove safaris."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Negombo Coastal Ease",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Beachfront"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Family-friendly beachfront room upgrade with early check-in for morning flights.",
        "desc": "Touch down at Colombo Airport to a warm welcome and a breezy twenty-five-minute transfer to Negombo. Stretch your legs along the shoreline and enjoy a quiet first evening by the Indian Ocean."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Dambulla Caves & Sigiriya Sanctuary",
        "drive": "~3.5 hrs · 148 km",
        "stops": [
          "Dambulla Royal Cave Temple",
          "Sigiriya Countryside"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Guided Sigiriya rural catamaran crossing and clay-pot village lunch.",
        "desc": "Travel northeast into the Cultural Triangle, ascending Dambulla’s gentle granite hill to step inside five luminous shrine caves before checking into your lush Sigiriya resort."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Drive to Kandy",
        "drive": "~2.5 hrs · 90 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Traditional Kandyan drumming showcase in the early evening.",
        "desc": "Climb Sigiriya Lion Rock at 7:00 AM while jungle mist lifts off the plains. Drive gently south into Kandy’s cool foothills for an evening lakeside walk and sacred ceremony at Sri Dalada Maligawa."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Botanical Gardens & Tea Hills to Nuwara Eliya",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Ceylon Tea Estate"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Visit a strawberry farm or enjoy boating on Gregory Lake with children.",
        "desc": "Walk Peradeniya’s shaded avenue of royal palms before winding up into emerald highland tea plantations. Stop at Ramboda Waterfall and tour a working factory to smell warm, freshly dried Ceylon tea leaves."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Scenic Blue Train to Ella & Nine Arch Bridge",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); private car luggage transfer",
        "stops": [
          "Nanu Oya Station",
          "Nine Arch Bridge",
          "Ella Village"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seating arranged ahead of time (subject to railway release).",
        "desc": "Board Sri Lanka’s celebrated hill-country train for three unhurried hours of cloud forest, emerald slopes, and village stations. Meet your chauffeur at Ella and visit the graceful stonework of Nine Arch Bridge in soft late-afternoon light."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Little Adam’s Peak Morning & Descent to Bentota Beach",
        "drive": "~4.5 hrs · 215 km (scenic afternoon drive via southern plains & expressway)",
        "stops": [
          "Little Adam’s Peak",
          "Ravana Falls",
          "Bentota Beachfront"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Pause at Udawalawe Elephant Transit Home for a midday feeding session en route.",
        "desc": "Take an easy, family-friendly morning ridge walk up Little Adam’s Peak overlooking Ella Gap. After lunch, descend past Ravana Falls toward the warm southwest coast, arriving at your Bentota beachfront resort by late afternoon."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Full Unhurried Resort & Lagoon Day in Bentota",
        "drive": "Local leisure only",
        "stops": [
          "Bentota Beach",
          "Bentota River Mangroves"
        ],
        "meals": "Breakfast",
        "overnight": "Bentota",
        "dropOff": null,
        "optionalUpgrade": "Private Bentota River mangrove skiff safari or visit to Geoffrey Bawa’s Brief Garden.",
        "desc": "Keep your entire penultimate day wonderfully free — swim in warm Indian Ocean waves, paddle calm river creeks beneath shaded mangroves, and linger over a barefoot farewell dinner beside the sea."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Bentota Morning & Easy Transfer to CMB Airport",
        "drive": "~1.5 – 2 hrs · 108 km (via Expressway)",
        "stops": [
          "Bentota",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Colombo lunch stop for evening flights.",
        "desc": "Enjoy one last relaxed coastal breakfast before a smooth expressway transfer straight to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private AC vehicle (child seats available on request), fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "Airport meet & greet",
      "Scenic train booking assistance",
      "7 nights hotel stays with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & ETA visa",
      "Lunches & dinners",
      "Entrance tickets, optional river skiff & Udawalawe stop",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Relaxed-Balanced Sightseeing, Rail & Beach",
    "approxDistanceKm": "~730 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs most days (1 afternoon descent ~4.5 hrs Ella to Bentota)",
    "suitability": [
      "Families (6+)",
      "Couples",
      "First-Time Visitors",
      "Relaxed Cultural & Beach Travelers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) Optional",
    "dietaryNote": "Effortless vegetarian, vegan, halal, and child-friendly dining across Negombo, Sigiriya, Kandy, Nuwara Eliya, Ella, and Bentota's beachfront resorts.",
    "ticketGuidance": "Nanu Oya–Ella scenic train booking assistance is included (luggage transfers privately by car). Official UNESCO tickets paid at cost or bundled: Dambulla (~USD 10), Sigiriya (~USD 35), Temple of the Tooth (~USD 10), and Peradeniya (~USD 12), plus optional Bentota river boat (~USD 25–35/boat).",
    "packingNote": "Warm lowlands and Bentota coast (30–34 C) balanced by cool tea-country evenings (13–19 C). Bring comfortable trainers for Sigiriya/Dambulla, warm cardigan for Nuwara Eliya/Ella, modest temple wrap with socks, and swimwear.",
    "hotelExamples": "Indicative stay style: Lagoon hotel in Negombo (1n), garden lodge in Sigiriya (1n), heritage hillside stay in Kandy (1n), colonial highland hotel in Nuwara Eliya (1n), mountain-view retreat in Ella (1n), and calm beachfront resort in Bentota (2n)"
  },
  {
    "slug": "sri-lanka-9-days-sightseeing-tour",
    "title": "Sri Lanka 9 Days Sightseeing Tour",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 9,
    "nights": 8,
    "duration": "9 Days / 8 Nights",
    "badge": "RAINFOREST & RIVER EDITION",
    "bestseller": false,
    "tagline": "An active nine-day island discovery weaving Sigiriya and Kandy through Kitulgala’s emerald rainforest gorge to Nuwara Eliya, Ella, Yala leopards, and Galle Fort.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Kitulgala & Highlands Year-Round)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Active-Balanced · 2.5–4 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 425,
      "3-star": 710,
      "4-star": 995,
      "5-star": 1660
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/kitulgala.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/kitulgala.webp",
        "alt": "White-water rafting along the forested Kelani River gorge in Kitulgala"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/nine-arch-bridge-train.webp",
        "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Kitulgala",
        "destId": "kitulgala"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "9 Days / 8 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Active-Balanced · 2.5–4 hrs/day",
      "bestSeason": "Nov – Apr (Kitulgala & Highlands Year-Round)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "What sets this nine-day route apart is a lush, misty detour few standard circuits include: the emerald wet-zone rainforest of Kitulgala along the Kelani River. Between royal Kandy and the high tea estates of Nuwara Eliya, you step into mossy jungle trails, endemic birding corridors, and exhilarating yet safe Grade II–III river rafting.\n\nFrom Kitulgala’s river lodges you climb into Ceylon tea country, ride the scenic highland train into Ella, track wild leopards in Yala National Park, and unwind beside Galle Dutch Fort’s sunset bastions. It is an ideal nine-day match for active couples, outdoor-minded travelers, and families with teens.",
    "storyParagraphs": [
      "What sets this nine-day route apart is a lush, misty detour few standard circuits include: the emerald wet-zone rainforest of Kitulgala along the Kelani River. Between royal Kandy and the high tea estates of Nuwara Eliya, you step into mossy jungle trails, endemic birding corridors, and exhilarating yet safe Grade II–III river rafting.",
      "From Kitulgala’s river lodges you climb into Ceylon tea country, ride the scenic highland train into Ella, track wild leopards in Yala National Park, and unwind beside Galle Dutch Fort’s sunset bastions. It is an ideal nine-day match for active couples, outdoor-minded travelers, and families with teens."
    ],
    "highlights": [
      "Experience Kitulgala’s Kelani River rainforest gorge — gentle white-water rafting, jungle waterfall swims, and endemic birding.",
      "Ascend fifth-century Sigiriya Lion Rock at sunrise and attend evening drumming at Kandy’s Temple of the Tooth Relic.",
      "Ride the scenic blue highland train from tea country into Ella, with time for Nine Arch Bridge and Little Adam’s Peak.",
      "Track leopards and wild elephants on a private dawn 4×4 safari in Yala before closing at UNESCO Galle Dutch Fort."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Transfer to Sigiriya (via Negombo)",
        "drive": "~3.5 hrs · 150 km (or Negombo first night on late flights)",
        "stops": [
          "Negombo Coastal Gateway",
          "Dambulla Foothills",
          "Sigiriya"
        ],
        "meals": "At Leisure",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Sunset climb up neighboring Pidurangala Rock for dramatic views across the forested plain.",
        "desc": "Arrive at Colombo Airport to your chauffeur-guide’s welcome and head northeast through coconut plantations into Sri Lanka’s ancient Cultural Triangle. Settle into your jungle lodge for an unhurried first evening."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Sigiriya Lion Rock & Drive to Sacred Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Dambulla Cave Temple",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Private heritage walk around Kandy’s colonial squares and historic market lanes.",
        "desc": "Climb Sigiriya at 7:00 AM in crisp morning light, then pause at Dambulla’s painted rock caves before ascending into Kandy. Spend the twilight hour inside the Temple of the Sacred Tooth Relic during evening ceremonies."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Peradeniya Gardens to Kitulgala’s Emerald Rainforest",
        "drive": "~2.5 hrs · 75 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Kelani River Valley",
          "Kitulgala Rainforest"
        ],
        "meals": "Breakfast",
        "overnight": "Kitulgala",
        "dropOff": null,
        "optionalUpgrade": "Guided dusk birding walk in Makandawa Forest Reserve (home to endemic chestnut-backed owlets and Sri Lanka spurfowl).",
        "desc": "Stroll Peradeniya’s royal orchid groves before winding southwest into the lush, mist-draped Kelani River gorge of Kitulgala — famous for tropical rainforest canopy and filming locations of The Bridge on the River Kwai. Check into a riverside eco-lodge lulled by rushing water."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Kelani River Adventure & Tea Ascent to Nuwara Eliya",
        "drive": "~2.5 hrs · 75 km (afternoon mountain climb)",
        "stops": [
          "Kelani River Rafting / Jungle Creek Swim",
          "Devon & St. Clair’s Falls",
          "Nuwara Eliya"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Guided rainforest canyoning & natural rock-pool slides with certified safety instructors.",
        "desc": "Spend a crisp morning paddling exhilarating yet accessible rapids down the Kelani River — or swimming in emerald jungle streams if you prefer a gentler pace. After lunch, ascend past thundering highland waterfalls into cool Nuwara Eliya tea country."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Ceylon Tea Estate & Scenic Highland Train to Ella",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car",
        "stops": [
          "Working Tea Factory",
          "Nanu Oya Station",
          "Ella Gap"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seating arranged in advance (subject to railway release).",
        "desc": "Sample freshly plucked single-origin Nuwara Eliya tea before boarding the iconic blue highland train to Ella. Lean into cool mountain breezes past tea terraces and pine cloud forest while your chauffeur meets you seamlessly at Ella Station."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Nine Arch Bridge, Little Adam’s Peak & Drive to Yala",
        "drive": "~2.5 – 3 hrs · 98 km (afternoon descent)",
        "stops": [
          "Little Adam’s Peak",
          "Nine Arch Bridge",
          "Ravana Falls",
          "Yala Wilderness"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Evening wildlife briefing at a boutique safari lodge bordering Yala.",
        "desc": "Greet the dawn with views from Little Adam’s Peak and photos beneath the graceful stone arches of Nine Arch Bridge. After a relaxed mountain lunch, descend past Ravana Falls onto the wild dry plains bordering Yala National Park."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Private 4×4 Yala Leopard Safari & Coastal Transfer to Galle",
        "drive": "~2.5 – 3 hrs · 150 km",
        "stops": [
          "Yala National Park",
          "Southern Coastal Highway",
          "Galle Dutch Fort"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Switch cleanly to Udawalawe National Park or Yala Block 5 during September/October Block 1 conservation closure.",
        "desc": "Enter Yala at first light by private 4×4 jeep with a seasoned tracker, following sandy coastal tracks in search of Sri Lankan leopards, sloth bears, and elephants. Cruise west in the afternoon to colonial Galle Fort for ocean breezes and twilight rampart strolls."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Unhurried Coastal Leisure in Galle & Southern Coves",
        "drive": "~20 mins · Local touring",
        "stops": [
          "Galle Dutch Fort",
          "Lighthouse",
          "Thalpe / Unawatuna Reef Coast"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private guided bicycle ride through verdant paddy fields just inland from Galle.",
        "desc": "After days of rainforest rivers and jungle tracks, enjoy an unhurried coastal day wandering Galle Fort’s colonial lanes, art galleries, and quiet southern swimming coves."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Galle Farewell & Expressway Return to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km",
        "stops": [
          "Galle Fort",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Colombo boutique dining stop prior to late-evening departures.",
        "desc": "Savor a calm final breakfast inside the fort before your chauffeur-guide glides you smoothly up the Southern Expressway to Colombo Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "Airport meet & greet",
      "Scenic train booking assistance",
      "8 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & ETA visa",
      "Lunches & dinners",
      "Monument tickets, Kitulgala rafting/canyoning fees & Yala 4×4 jeep permit (itemized transparently or pre-bundled on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 4,
    "physicalLabel": "4/5 · Active Adventure (Kitulgala Rafting, Climbs & Safari)",
    "approxDistanceKm": "~880 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs on transfer days",
    "suitability": [
      "Adventure Couples",
      "Active Families (10+)",
      "Friends Groups",
      "Outdoor & Wildlife Enthusiasts"
    ],
    "mealBasis": "Daily Breakfast (BB) · Riverside Eco-Lodge Half-Board Recommended in Kitulgala",
    "dietaryNote": "Kitulgala riverside camps and island-wide hubs easily prepare energizing vegetarian, vegan, halal, and gluten-free meals when noted ahead.",
    "ticketGuidance": "Scenic Nanu Oya–Ella train assistance is included. Adventure & official park fees itemized transparently at cost or pre-bundled: Kitulgala Grade 2–3 Kelani River white-water rafting with certified safety crew (~USD 25–35 pp), Sigiriya (~USD 35), Temple of the Tooth (~USD 10), and Yala DWC permit (~USD 35–42 pp) + private 4x4 jeep.",
    "packingNote": "Pack quick-dry water shoes or strapped sandals, swimwear, and a dry bag for Kitulgala rafting; grippy trainers for Sigiriya and Ella; light fleece for Nuwara Eliya (13 C); neutral safari clothes; and modest temple wear.",
    "hotelExamples": "Indicative stay style: Forest boutique lodge in Sigiriya (1n), hillside heritage hotel in Kandy (1n), riverside rainforest eco-lodge in Kitulgala (1n), colonial estate in Nuwara Eliya (1n), valley-view hotel in Ella (1n), safari lodge near Yala (1n), and colonial boutique manor in Galle (2n)"
  },
  {
    "slug": "sri-lanka-one-week-holiday-tour-package",
    "title": "Sri Lanka One Week Holiday Tour Package",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 7,
    "nights": 6,
    "duration": "7 Days / 6 Nights",
    "badge": "HERITAGE & COLONIAL COAST",
    "bestseller": false,
    "tagline": "Ancient citadels, emerald tea estates, UNESCO Galle Dutch Fort ramparts, and a curated culinary evening in vibrant Colombo — all inside one seamless week.",
    "startEnd": "CMB Airport / Colombo",
    "bestSeason": "Year-Round (South Coast Peak Nov – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Balanced · 2.5–4 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 315,
      "3-star": 555,
      "4-star": 785,
      "5-star": 1320
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/what-to-do/sun-and-beach.webp",
    "gallery": [
      {
        "src": "assets/images/what-to-do/sun-and-beach.webp",
        "alt": "Golden sunrise palms silhouetted above Sri Lanka's southern Indian Ocean surf"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/kandy-temple-of-tooth.webp",
        "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Galle",
        "destId": "galle"
      },
      {
        "name": "Colombo",
        "destId": "colombo"
      }
    ],
    "atAGlance": {
      "duration": "7 Days / 6 Nights",
      "startEnd": "CMB Airport / Colombo",
      "pace": "Balanced · 2.5–4 hrs/day",
      "bestSeason": "Year-Round (South Coast Peak Nov – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Not every traveler wants a sleepy resort finish. Tailored for culture, architecture, and food lovers, this seven-day route pairs Sri Lanka’s UNESCO Cultural Triangle and cool Nuwara Eliya tea hills with two storied coastal cities: 17th-century Galle Dutch Fort and contemporary Colombo.\n\nYou move fluidly from Sigiriya’s ancient stone gardens and Kandy’s royal lake down to Galle’s coral-walled boutiques and sunset bastions, then close your week with a final night in Colombo — exploring Geoffrey Bawa’s tropical modernism, colonial Fort verandas, and some of South Asia’s finest contemporary Sri Lankan dining just forty-five minutes from the airport.",
    "storyParagraphs": [
      "Not every traveler wants a sleepy resort finish. Tailored for culture, architecture, and food lovers, this seven-day route pairs Sri Lanka’s UNESCO Cultural Triangle and cool Nuwara Eliya tea hills with two storied coastal cities: 17th-century Galle Dutch Fort and contemporary Colombo.",
      "You move fluidly from Sigiriya’s ancient stone gardens and Kandy’s royal lake down to Galle’s coral-walled boutiques and sunset bastions, then close your week with a final night in Colombo — exploring Geoffrey Bawa’s tropical modernism, colonial Fort verandas, and some of South Asia’s finest contemporary Sri Lankan dining just forty-five minutes from the airport."
    ],
    "highlights": [
      "Climb fifth-century Sigiriya Rock Fortress at sunrise and explore Kandy’s Temple of the Sacred Tooth Relic.",
      "Experience high-elevation Nuwara Eliya tea estates and misty highland waterfalls with comfortable daily drives.",
      "Stay inside or beside UNESCO-listed Galle Dutch Fort for twilight rampart walks, artisan galleries, and courtyard cafés.",
      "Finish with a curated Colombo architecture and dining evening — making departure-day airport transfers effortless."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Welcome via Negombo to Sigiriya",
        "drive": "~3.5 hrs · 150 km",
        "stops": [
          "Negombo Coastal Gateway",
          "Dambulla Cave Temple",
          "Sigiriya"
        ],
        "meals": "At Leisure",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "First-night decompression stay in Negombo for late-night flight arrivals (adjustable cleanly).",
        "desc": "Meet your dedicated chauffeur-guide at CMB Airport and head inland through coconut country into the ancient heartland. Stop at Dambulla’s cave sanctuaries if your arrival is early, arriving at your Sigiriya sanctuary in time for sunset over the dry-zone canopy."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Sigiriya Lion Rock & Scenic Drive to Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Morning village breakfast overlooking Sigiriya’s lotus moat before heading south.",
        "desc": "Beat the sun up Sigiriya’s ancient staircases to take in sweeping views from King Kashyapa’s sky citadel. Continue south into the central hills of Kandy for a lakeside stroll and the evening ceremonial drumming at the Sacred Tooth Relic shrine."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens to Nuwara Eliya Tea Hills",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Botanical Gardens",
          "Ramboda Falls",
          "Working Tea Estate"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Private tea-planter guided estate walk and curated white-tea tasting.",
        "desc": "Begin beneath century-old tropical trees in Peradeniya before climbing into cool, emerald tea country. Pause beside misty cascades and tour a working highland estate, arriving in Nuwara Eliya with crisp afternoon air for Gregory Lake or colonial club verandas."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Highlands to Colonial Galle Dutch Fort",
        "drive": "~4.5 – 5 hrs · 225 km (scenic descent joining the Southern Expressway)",
        "stops": [
          "Highland Waterfalls",
          "Galle Dutch Fort Ramparts & Lighthouse"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private historian-led twilight walk through Galle Fort’s Dutch-era mansions and alleys.",
        "desc": "Descend from cool tea ridges through lush southern valleys straight toward the Indian Ocean. Check into your heritage Galle Fort boutique hotel in time to watch the sky turn amber above Flag Rock and Utrecht Bastion."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Slow Coastal Morning in Galle & Unawatuna Coves",
        "drive": "~20 – 30 mins · Local coastal touring",
        "stops": [
          "Galle Fort Galleries",
          "Thalpe / Unawatuna Reef Coast",
          "Cinnamon Estate"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private hands-on southern Sri Lankan rice-and-curry cooking class in a Galle spice-hill home.",
        "desc": "Savor an unhurried day exploring Galle’s quiet bookshops, handloom studios, and sheltered southern coves. Enjoy a breezy oceanfront lunch and watch local cricket games play out along the historic sea ramparts at dusk."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Southern Expressway to Contemporary Colombo",
        "drive": "~2 hrs · 125 km",
        "stops": [
          "Gangaramaya Temple",
          "Independence Square",
          "Galle Face Green"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": "Guided visit to Geoffrey Bawa’s Number 11 residence and dinner reservation at Ministry of Crab or Curry Leaf.",
        "desc": "Glide smoothly north into Sri Lanka’s coastal capital. Explore Colombo’s layered colonial quarters, serene lakeside shrines, and lively sunset promenade at Galle Face Green before a memorable final evening of island gastronomy."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Colombo Morning & Private Airport Transfer",
        "drive": "~45 mins · 35 km (via Colombo–Katunayake Expressway)",
        "stops": [
          "Colombo Boutique District",
          "CMB Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Curated morning Ceylon tea and handloom shopping stop at Barefoot or Paradise Road.",
        "desc": "Wake without rush just forty-five minutes from the airport. Enjoy a final Colombo breakfast before your chauffeur-guide escorts you smoothly to Bandaranaike International Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "6 nights hotel stays with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "24/7 Colombo desk support",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & Sri Lanka ETA visa",
      "Lunches, dinners & beverages",
      "Entrance tickets & specialty walking/cooking tours (arranged cleanly on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 2,
    "physicalLabel": "2/5 · Balanced Sightseeing & Optional Rock Climb",
    "approxDistanceKm": "~750 km total",
    "avgDailyDrive": "2.5–4.5 hrs on transfer days (effortless 45-min final airport hop)",
    "suitability": [
      "One-Week Holidaymakers",
      "Couples",
      "Families (6+)",
      "First-Time Visitors"
    ],
    "mealBasis": "Daily Breakfast (BB) · Curated Galle Fort & Colombo Dining Flexible",
    "dietaryNote": "Smooth vegetarian, vegan, halal, and allergen-friendly dining at every hub, culminating in Galle Fort and Colombo's celebrated culinary scene.",
    "ticketGuidance": "All private AC transfers and Southern/Katunayake Expressway tolls are included. Official site tickets paid at cost or bundled: Sigiriya (~USD 35), Temple of the Tooth (~USD 10), Peradeniya Gardens (~USD 12), and optional Colombo museum/temple entries (~USD 2–5). Galle Fort ramparts are free.",
    "packingNote": "Covers dry plains (34 C), crisp Nuwara Eliya hills (12–18 C), and breezy Galle/Colombo coasts (30 C). Pack trainers for Sigiriya, warm cardigan for tea country, modest temple shawl, sunhat, and smart-casual evening wear for Colombo.",
    "hotelExamples": "Indicative stay style: Garden lodge in Sigiriya (1n), heritage hillside stay in Kandy (1n), tea-country boutique hotel in Nuwara Eliya (1n), restored colonial manor in Galle Fort (2n), and boutique city hotel in Colombo (1n)"
  },
  {
    "slug": "sri-lanka-18-days-heritage-and-coastal-odyssey-17-nights",
    "title": "Sri Lanka 18 Days Heritage and Coastal Odyssey (17 Nights)",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 18,
    "nights": 17,
    "duration": "18 Days / 17 Nights",
    "badge": "NORTH-TO-SOUTH ODYSSEY",
    "bestseller": false,
    "tagline": "Our crowning eighteen-day slow-travel expedition spanning the entire island — from northern Tamil Jaffna and Trincomalee’s turquoise coast to Wilpattu, Sigiriya, tea hills, Yala, Galle, and Colombo.",
    "startEnd": "CMB Airport / Colombo",
    "bestSeason": "Feb – Sep (North & East Coast Dry & Sunlit; South Adaptable Year-Round)",
    "seasonKeys": [
      "may-sep",
      "nov-apr",
      "year-round"
    ],
    "pace": "Unhurried Slow Travel · 2.5–4 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 840,
      "3-star": 1440,
      "4-star": 2060,
      "5-star": 3480
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/sltda/jaffna.webp",
    "gallery": [
      {
        "src": "assets/images/sltda/jaffna.webp",
        "alt": "Vibrant Dravidian gopuram and northern cultural heritage of Jaffna"
      },
      {
        "src": "assets/images/sltda/anuradhapura.webp",
        "alt": "Colossal whitewashed ancient stupas of UNESCO Anuradhapura"
      },
      {
        "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
        "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Wilpattu",
        "destId": "wilpattu"
      },
      {
        "name": "Jaffna",
        "destId": "jaffna"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Trincomalee",
        "destId": "trincomalee"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Galle",
        "destId": "galle"
      },
      {
        "name": "Colombo",
        "destId": "colombo"
      }
    ],
    "atAGlance": {
      "duration": "18 Days / 17 Nights",
      "startEnd": "CMB Airport / Colombo",
      "pace": "Unhurried Slow Travel · 2.5–4 hrs/day",
      "bestSeason": "Feb – Sep (North & East Coast Dry & Sunlit; South Adaptable Year-Round)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Few travelers ever witness Sri Lanka in its true, full-island grandeur — stretching from the sun-baked palmyra groves and crimson-and-ochre Hindu kovils of the northern Jaffna Peninsula down through glassy eastern reefs, ancient Sinhalese brick kingdoms, misty hill-country tea estates, wild coastal national parks, and Dutch-era southern bastions. This eighteen-day odyssey connects every culture, climate, and coastline of Ceylon into one deeply unhurried private story.\n\nPaced intentionally for slow travelers, cultural connoisseurs, and return visitors, the route gives generous two-night anchors across Jaffna, Trincomalee, Sigiriya, Ella, and Galle — letting you taste legendary Jaffna crab curry, snorkel coral gardens off Nilaveli, ride the highland train, track leopards in both Wilpattu and Yala, and close with contemporary architecture and dining in Colombo.",
    "storyParagraphs": [
      "Few travelers ever witness Sri Lanka in its true, full-island grandeur — stretching from the sun-baked palmyra groves and crimson-and-ochre Hindu kovils of the northern Jaffna Peninsula down through glassy eastern reefs, ancient Sinhalese brick kingdoms, misty hill-country tea estates, wild coastal national parks, and Dutch-era southern bastions. This eighteen-day odyssey connects every culture, climate, and coastline of Ceylon into one deeply unhurried private story.",
      "Paced intentionally for slow travelers, cultural connoisseurs, and return visitors, the route gives generous two-night anchors across Jaffna, Trincomalee, Sigiriya, Ella, and Galle — letting you taste legendary Jaffna crab curry, snorkel coral gardens off Nilaveli, ride the highland train, track leopards in both Wilpattu and Yala, and close with contemporary architecture and dining in Colombo."
    ],
    "highlights": [
      "Immerse yourself in Sri Lanka’s distinct northern Tamil peninsula — golden Nallur Kandaswamy Kovil, Dutch Jaffna Fort, causeway islands, and authentic Jaffna crab curry.",
      "Unwind beside Trincomalee’s calm turquoise east-coast bays, clifftop Thirukoneswaram Kovil, and coral reefs around Pigeon Island.",
      "Track leopards across two contrasting national parks — serene lake-studded Wilpattu in the northwest and rugged coastal Yala in the southeast.",
      "Experience Anuradhapura, Sigiriya Lion Rock, sacred Kandy, Nuwara Eliya tea estates, and the scenic blue highland train into Ella.",
      "Conclude with colonial sunset walks inside UNESCO Galle Dutch Fort and a curated architecture and dining finale in Colombo."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Welcome & Negombo Coastal Ease",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Lagoon & Shoreline"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Quiet beachfront suite upgrade to ease smoothly into island time.",
        "desc": "Meet your dedicated senior chauffeur-guide at Colombo Airport and glide twenty-five minutes to Negombo for a gentle first ocean sunset before heading north."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Wilpattu National Park Wilderness",
        "drive": "~3.5 hrs · 150 km",
        "stops": [
          "Puttalam Lagoons",
          "Wilpattu Jungle Border"
        ],
        "meals": "Breakfast",
        "overnight": "Wilpattu",
        "dropOff": null,
        "optionalUpgrade": "Tented jungle bush-camp stay bordering Wilpattu’s western wetlands.",
        "desc": "Follow the quiet western coast north into dense forest surrounding Wilpattu National Park, settling beneath star-bright skies for an early safari wake-up."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Dawn Wilpattu 4×4 Safari & Causeway Drive North to Jaffna",
        "drive": "~4 hrs · 215 km (afternoon smooth A9 highway drive north)",
        "stops": [
          "Wilpattu National Park",
          "Elephant Pass",
          "Palmyra Groves of Jaffna"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Jaffna",
        "dropOff": null,
        "optionalUpgrade": "Evening tasting of traditional Jaffna crab curry and palmyra jaggery sweets at a curated local kitchen.",
        "desc": "Track forest leopards, sloth bears, and waterbirds across Wilpattu’s tranquil villus at dawn. After lunch, cruise smoothly north across Elephant Pass as the landscape shifts into swaying palmyra palms, whitewashed limestone walls, and the vibrant northern city of Jaffna."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Cultural & Coastal Immersion in the Jaffna Peninsula",
        "drive": "~1 – 1.5 hrs · Local peninsula touring",
        "stops": [
          "Nallur Kandaswamy Kovil",
          "Jaffna Dutch Fort",
          "Jaffna Public Library",
          "Point Pedro"
        ],
        "meals": "Breakfast",
        "overnight": "Jaffna",
        "dropOff": null,
        "optionalUpgrade": "Private ferry excursion to remote Delft Island (wild horses & coral-stone ruins) or sacred Nagadeepa Island.",
        "desc": "Spend a rich, unhurried day discovering northern Sri Lanka’s living Tamil heritage — from the towering golden gopuram of Nallur Kandaswamy Kovil and coral ramparts of Jaffna Fort to northernmost Point Pedro, cashew markets, and coastal fishing villages."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Jaffna South to Sacred Anuradhapura",
        "drive": "~3.5 hrs · 195 km",
        "stops": [
          "Jaya Sri Maha Bodhi",
          "Ruwanwelisaya Stupa",
          "Ancient Monastic Parks"
        ],
        "meals": "Breakfast",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": "Guided dusk walk up Mihintale’s hilltop sanctuary.",
        "desc": "Leave palmyra causeways behind and travel south to Sri Lanka’s first royal capital. Wander serene 2,300-year-old white stupas and sacred monastic gardens as twilight softens the ancient stone."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Anuradhapura East to Trincomalee’s Turquoise Bay",
        "drive": "~2.5 hrs · 108 km",
        "stops": [
          "Thirukoneswaram Clifftop Kovil",
          "Fort Frederick",
          "Nilaveli / Uppuveli Beach"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee / Nilaveli",
        "dropOff": null,
        "optionalUpgrade": "Oceanfront boutique villa stay directly on powdery Nilaveli sands.",
        "desc": "Cross quiet dry-zone woodland to the glittering eastern sea of Trincomalee. Visit sacred clifftop Thirukoneswaram Kovil perched high above Swami Rock (where wild spotted deer roam Fort Frederick) before checking into your breezy beachfront retreat."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Full Sun-Drenched East Coast Day in Trincomalee & Pigeon Island",
        "drive": "Local boat & coastal access only",
        "stops": [
          "Nilaveli Beach",
          "Pigeon Island Marine National Park"
        ],
        "meals": "Breakfast",
        "overnight": "Trincomalee / Nilaveli",
        "dropOff": null,
        "optionalUpgrade": "Private snorkeling boat to Pigeon Island’s shallow coral reefs (blacktip reef sharks & hawksbill turtles, peak May – Sep) or seasonal east-coast whale watching (Mar – Aug).",
        "desc": "Pause midway through your odyssey with an entire day devoted to glassy turquoise water, powdery white sand, and unhurried reef snorkeling along Sri Lanka’s sunlit eastern arc."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Trincomalee Inland to Sigiriya & Wild Elephant Plains",
        "drive": "~2.5 hrs · 100 km",
        "stops": [
          "Habarana Jungle Belt",
          "Sigiriya"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Late-afternoon private 4×4 safari in Minneriya or Kaudulla National Park — peak elephant \"Gathering\" runs July – October.",
        "desc": "Leave the east coast and drive inland into forested Sigiriya. Relax beside your tranquil pool or head out by private jeep to witness Sri Lanka’s wild Asian elephant herds beside ancient reservoirs."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Medieval Polonnaruwa",
        "drive": "~1 hr · 55 km (each way)",
        "stops": [
          "Sigiriya Rock Fortress",
          "Polonnaruwa Royal Ruins & Gal Vihara"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Guided bicycle ride through Polonnaruwa’s shaded medieval stone avenues.",
        "desc": "Ascend fifth-century Sigiriya Lion Rock at 7:00 AM, then explore medieval Polonnaruwa’s tranquil granite Buddhas and lotus baths in the golden afternoon."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Dambulla Cave Temple to Sacred Royal Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Dambulla Royal Cave Temple",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Evening Kandyan drumming showcase before entering Sri Dalada Maligawa.",
        "desc": "Admire Dambulla’s first-century painted rock caves before climbing into Kandy’s central hills for lakeside serenity and evening rituals at the Temple of the Sacred Tooth Relic."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens to Misty Nuwara Eliya Tea Hills",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Working Ceylon Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Fireside overnight inside a restored 19th-century tea-planter bungalow.",
        "desc": "Stroll Peradeniya’s giant bamboo and orchid avenues before ascending through waterfall-draped tea valleys into cool Nuwara Eliya for a private single-estate tea tasting."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Scenic Highland Train to Ella & Nine Arch Bridge",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car",
        "stops": [
          "Nanu Oya Station",
          "Cloud Forest Pass",
          "Nine Arch Bridge"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seating arranged ahead of railway release.",
        "desc": "Board Sri Lanka’s beloved highland railway across emerald tea slopes and cloud forests while your chauffeur carries your luggage smoothly to Ella Station. Visit Nine Arch Bridge as afternoon light turns amber."
      },
      {
        "badge": "Day 13",
        "day": "Day 13",
        "timeWindow": null,
        "title": "Full Restorative Highland Day in Ella",
        "drive": "~20 mins · Local touring",
        "stops": [
          "Little Adam’s Peak",
          "Ella Gap",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Private highland cooking class or optional dawn excursion to Horton Plains World’s End.",
        "desc": "Enjoy an unscheduled day in cool mountain air — catch sunrise over Ella Gap from Little Adam’s Peak, wander leafy village lanes, and unwind overlooking misty valleys."
      },
      {
        "badge": "Day 14",
        "day": "Day 14",
        "timeWindow": null,
        "title": "Ella Descent to Yala Wildlife Plains",
        "drive": "~2.5 – 3 hrs · 98 km",
        "stops": [
          "Ravana Falls",
          "Tissamaharama Wetlands",
          "Yala Wilderness"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Boutique tented bush-camp upgrade near Yala’s coastal dunes.",
        "desc": "Descend from misty hill country onto the wild southeastern plains bordering Yala National Park, arriving early for a peaceful night before safari morning."
      },
      {
        "badge": "Day 15",
        "day": "Day 15",
        "timeWindow": null,
        "title": "Dawn Private 4×4 Yala Leopard Safari & Drive to Galle Dutch Fort",
        "drive": "~2.5 – 3 hrs · 150 km",
        "stops": [
          "Yala National Park",
          "Southern Headlands",
          "Galle Dutch Fort"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 conservation closure.",
        "desc": "Track Yala’s coastal leopards, elephants, and sloth bears by private 4×4 jeep at first light, then glide west to 17th-century Galle Dutch Fort for twilight sea-wall walks."
      },
      {
        "badge": "Day 16",
        "day": "Day 16",
        "timeWindow": null,
        "title": "Full Slow Coastal Day in Galle & Southern Coves",
        "drive": "~20 – 30 mins · Local coastal touring",
        "stops": [
          "Galle Dutch Fort Ramparts",
          "Lighthouse",
          "Unawatuna / Thalpe Reef Beaches"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private architect-led Galle Fort walk or seasonal southern whale-watching cruise (Nov – Apr).",
        "desc": "Linger in Galle’s serene cobbled alleys, bookshops, and palm-shaded southern coves — absorbing the quiet coastal rhythm of Sri Lanka’s southwest shore."
      },
      {
        "badge": "Day 17",
        "day": "Day 17",
        "timeWindow": null,
        "title": "Southern Expressway to Contemporary Colombo",
        "drive": "~2 hrs · 125 km",
        "stops": [
          "Gangaramaya Temple",
          "Independence Square",
          "Galle Face Green Sunset"
        ],
        "meals": "Breakfast",
        "overnight": "Colombo",
        "dropOff": null,
        "optionalUpgrade": "Guided visit to Geoffrey Bawa’s Number 11 residence and celebratory farewell tasting menu in Colombo.",
        "desc": "Glide smoothly into Sri Lanka’s vibrant oceanfront capital to explore colonial verandas, serene urban temples, and contemporary Sri Lankan gastronomy on your closing island evening."
      },
      {
        "badge": "Day 18",
        "day": "Day 18",
        "timeWindow": null,
        "title": "Colombo Morning & Private Transfer to CMB Airport",
        "drive": "~45 mins · 35 km (via Colombo–Katunayake Expressway)",
        "stops": [
          "Colombo Boutique Quarter",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Curated morning Ceylon tea and handloom shopping stop at Barefoot or Paradise Road before departure.",
        "desc": "Wake without hurry just forty-five minutes from Bandaranaike International Airport, closing eighteen extraordinary days from northern Jaffna to southern Galle with an effortless private departure transfer."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, expressway tolls & parking",
      "Dedicated senior licensed English-speaking chauffeur-guide (accommodation & meals covered)",
      "CMB airport meet & greet",
      "Scenic train booking assistance",
      "17 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "24/7 Colombo WhatsApp desk",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & Sri Lanka ETA visa",
      "Lunches & dinners",
      "Monument tickets, Wilpattu & Yala private 4×4 jeep safaris, Pigeon Island boat permit & Delft Island ferry (itemized transparently or pre-bundled on request)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Unhurried North-to-South Odyssey with Dual Safaris & Rail",
    "approxDistanceKm": "~1,620 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–4 hrs on transfer days (generous multi-night bases)",
    "suitability": [
      "Long-Stay Cultural Explorers",
      "Slow-Travel Couples",
      "Return Visitors to Asia",
      "Active Seniors & Families (8+)"
    ],
    "mealBasis": "Daily Breakfast (BB) · Regional Culinary Discovery (Jaffna, East Coast, Highlands & Galle)",
    "dietaryNote": "Celebrates Sri Lanka's full culinary diversity — Jaffna Tamil vegetarian/seafood kitchens, east-coast halal & coastal curries, highland teas, and Colombo fine dining — with easy vegan and gluten-free adaptation.",
    "ticketGuidance": "Scenic Nanu Oya–Ella train booking assistance is included. Official heritage, marine, and dual-park permits itemized cleanly at cost or pre-bundled: Anuradhapura (~USD 30), Sigiriya (~USD 35), Polonnaruwa (~USD 30 optional), Temple of the Tooth (~USD 10), Pigeon Island (~USD 25–35 pp + boat), and Wilpattu + Yala DWC permits (~USD 35–42 pp each) + private 4x4 jeeps (~USD 50–65 per drive). Jaffna Fort and Nallur Kovil are free.",
    "packingNote": "Spans the entire island: hot, dry northern Jaffna peninsula & eastern bays (31–36 C), cool 1,868 m tea highlands (12–18 C), and southern ramparts (30 C). Pack breathable sunwear, modest Hindu/Buddhist temple attire (men remove shirts inside Nallur Kovil inner sanctum if entering), muted safari clothes, warm highland fleece, sturdy trainers, and reef-safe swimwear.",
    "hotelExamples": "Indicative stay style: Arrival hotel in Negombo (1n), safari camp near Wilpattu (1n), heritage city hotel in Jaffna (2n), quiet ancient-city stay in Anuradhapura (1n), beachfront resort in Trincomalee/Nilaveli (2n), forest lodge in Sigiriya (2n), hillside heritage hotel in Kandy (1n), tea-country bungalow in Nuwara Eliya (1n), mountain retreat in Ella (2n), safari lodge near Yala (1n), colonial manor in Galle Fort (2n), and boutique city hotel in Colombo (1n)"
  },
  {
    "slug": "sri-lanka-11-days-tour-package-10-nights",
    "title": "Sri Lanka 11 Days Tour Package (10 Nights)",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 11,
    "nights": 10,
    "duration": "11 Days / 10 Nights",
    "badge": "COMPLETE + MIRISSA WHALE BAY",
    "bestseller": false,
    "tagline": "The complete Anuradhapura-to-Yala heritage and highland circuit — elevated with two unhurried golden-bay nights in Mirissa before closing inside Galle Dutch Fort.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Nov – Apr (Mirissa Whale Season Peak Dec – Apr)",
    "seasonKeys": [
      "nov-apr",
      "year-round"
    ],
    "pace": "Balanced · 2.5–3.5 hrs/day",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 510,
      "3-star": 865,
      "4-star": 1230,
      "5-star": 2080
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/what-to-do/things-to-see.webp",
    "gallery": [
      {
        "src": "assets/images/what-to-do/things-to-see.webp",
        "alt": "Scenic panorama of Sri Lanka cultural and natural landmarks"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/nine-arch-bridge-train.webp",
        "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
      },
      {
        "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
        "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Anuradhapura",
        "destId": "anuradhapura"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Nuwara Eliya",
        "destId": "nuwara-eliya"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Mirissa",
        "destId": null
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "11 Days / 10 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Balanced · 2.5–3.5 hrs/day",
      "bestSeason": "Nov – Apr (Mirissa Whale Season Peak Dec – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Travelers who fall in love with our flagship ten-day route often ask for just one more thing: genuine, barefoot beach nights on Sri Lanka’s sunlit southern coast before heading to Galle. This eleven-day edition answers that exact wish by weaving two restorative oceanfront nights in Mirissa straight after your dawn Yala leopard safari.\n\nYou move unhurriedly through Anuradhapura’s monumental stupas, fifth-century Sigiriya, sacred Kandy, the blue mountain train into Ella, and Yala’s coastal bushland — then trade hiking shoes for warm turquoise swells, seasonal blue-whale sightings off Mirissa Headland, and a final twilight chapter inside colonial Galle Fort.",
    "storyParagraphs": [
      "Travelers who fall in love with our flagship ten-day route often ask for just one more thing: genuine, barefoot beach nights on Sri Lanka’s sunlit southern coast before heading to Galle. This eleven-day edition answers that exact wish by weaving two restorative oceanfront nights in Mirissa straight after your dawn Yala leopard safari.",
      "You move unhurriedly through Anuradhapura’s monumental stupas, fifth-century Sigiriya, sacred Kandy, the blue mountain train into Ella, and Yala’s coastal bushland — then trade hiking shoes for warm turquoise swells, seasonal blue-whale sightings off Mirissa Headland, and a final twilight chapter inside colonial Galle Fort."
    ],
    "highlights": [
      "Step back two millennia at sacred Anuradhapura and ascend UNESCO-listed Sigiriya Lion Rock at first light.",
      "Experience Kandy’s royal Tooth Relic ceremony, working Nuwara Eliya tea estates, and the scenic blue train to Ella.",
      "Track leopards and wild elephants by private 4×4 safari jeep in Yala National Park.",
      "Enjoy two full golden-bay nights in Mirissa — with optional ethical whale-watching cruises (Nov–Apr) and Secret Beach coves — before a historic Galle Fort finale."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Negombo Coastal Welcome",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Lagoon & Beach"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Private sunset lagoon sail past historic Dutch-era canals.",
        "desc": "Arrive smoothly to a chilled-water airport welcome and short coastal transfer to Negombo, giving you an easy first evening beside the sea."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Sacred Anuradhapura",
        "drive": "~3.5 – 4 hrs · 170 km",
        "stops": [
          "Jaya Sri Maha Bodhi",
          "Ruwanwelisaya",
          "Jetavanaramaya"
        ],
        "meals": "Breakfast",
        "overnight": "Anuradhapura",
        "dropOff": null,
        "optionalUpgrade": "Sunset climb up Mihintale’s ancient stone steps overlooking the dry-zone plains.",
        "desc": "Journey north into Sri Lanka’s first royal capital to explore serene white stupas, carved moonstones, and the world’s oldest historically documented living sacred tree in golden late-afternoon light."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Anuradhapura to Sigiriya & Wild Elephant Heartland",
        "drive": "~1.5 hrs · 75 km",
        "stops": [
          "Ancient Reservoirs",
          "Sigiriya Forested Landscape"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Late-afternoon private 4×4 jeep safari in Minneriya or Kaudulla National Park.",
        "desc": "Enjoy a brief, scenic morning transfer south to Sigiriya. Relax beneath jungle canopy or venture into nearby national park grasslands to watch wild Asian elephants gather at sunset."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Sunrise Sigiriya Climb & Drive to Royal Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Dambulla Cave Temple",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Private Kandyan dance showcase before evening temple rituals.",
        "desc": "Climb Sigiriya Lion Rock at 7:00 AM before the day warms, pause at Dambulla’s gilded rock caves, and climb into Kandy’s royal hills for the evocative evening pooja beside Kandy Lake."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Peradeniya Royal Gardens to Nuwara Eliya Tea Hills",
        "drive": "~2.5 – 3 hrs · 78 km",
        "stops": [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls",
          "Working Tea Factory"
        ],
        "meals": "Breakfast",
        "overnight": "Nuwara Eliya",
        "dropOff": null,
        "optionalUpgrade": "Stay in a heritage tea-planter bungalow overlooking emerald hillside slopes.",
        "desc": "Stroll Peradeniya’s giant bamboo and orchid avenues before ascending past waterfalls into cool Nuwara Eliya for a private tour and single-origin tasting at a working Ceylon tea factory."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "The Celebrated Highland Train to Ella",
        "drive": "Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car",
        "stops": [
          "Nanu Oya Station",
          "Nine Arch Bridge",
          "Ella Village"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Reserved scenic rail seats arranged ahead of time (subject to railway release).",
        "desc": "Watch misty cloud forests and terraced hills roll past open carriage windows on Sri Lanka’s most scenic rail route. Your chauffeur welcomes you at Ella Station for late-afternoon views of Nine Arch Bridge."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Little Adam’s Peak & Descent to Yala Wilderness",
        "drive": "~2.5 – 3 hrs · 98 km",
        "stops": [
          "Little Adam’s Peak",
          "Ravana Falls",
          "Yala / Tissamaharama"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Private boutique tented bush-camp upgrade bordering Yala.",
        "desc": "Greet dawn above Ella Gap from Little Adam’s Peak before descending past Ravana Falls onto the warm southeastern wildlife plains for an early night ahead of safari morning."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Dawn Private 4×4 Yala Safari & Transfer to Mirissa Bay",
        "drive": "~2 hrs · 115 km (afternoon coastal cruise)",
        "stops": [
          "Yala National Park",
          "Southern Headlands",
          "Mirissa Beach"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": "Seamless Udawalawe / Yala Block 5 routing during September/October Block 1 conservation closure.",
        "desc": "Enter Yala at 5:30 AM in a dedicated private 4×4 jeep tracking leopards, elephants, and sloth bears across dry scrubland. After lunch, follow the sunlit coastline straight to Mirissa’s golden bay."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Full Sun-Warm Beach & Optional Whale-Watching Day in Mirissa",
        "drive": "Local coastal leisure only",
        "stops": [
          "Mirissa Crescent Bay",
          "Coconut Tree Hill",
          "Secret Beach Cove"
        ],
        "meals": "Breakfast",
        "overnight": "Mirissa",
        "dropOff": null,
        "optionalUpgrade": "Ethical morning blue-whale & dolphin expedition from Mirissa Harbour (Nov – Apr) or private sunset catamaran sail.",
        "desc": "Enjoy an unhurried coastal day with zero long transfers — head offshore at dawn during whale season, snorkel over reef turtles, or linger with a book beneath leaning coconut palms."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Coastal Drive Along Weligama to UNESCO Galle Dutch Fort",
        "drive": "~1 hr · 36 km",
        "stops": [
          "Weligama Bay",
          "Galle Dutch Fort Ramparts",
          "Lighthouse"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private architect-led heritage walk through Galle Fort’s 17th-century courtyards.",
        "desc": "Take a lazy final swim in Mirissa before cruising forty-five minutes west along the ocean road to Galle. Spend your closing evening strolling coral ramparts, independent galleries, and candlelit fort restaurants."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Galle Morning & Expressway Return to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km",
        "stops": [
          "Galle Fort",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Colombo lunch stop prior to late-night departures.",
        "desc": "Enjoy one last relaxed breakfast beside Galle’s historic sea walls before your chauffeur-guide transfers you smoothly up the Southern Expressway to Colombo Airport."
      }
    ],
    "included": [
      "Private AC vehicle, fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "Scenic train booking assistance",
      "10 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & ETA visa",
      "Lunches & dinners",
      "Entrance tickets, Yala private 4×4 safari & optional Mirissa whale cruise",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Classic Heritage, Scenic Rail, Safari & Whale Coast",
    "approxDistanceKm": "~920 km total (plus ~62 km scenic rail)",
    "avgDailyDrive": "2.5–3.5 hrs on transfer days (with 2 restful Mirissa beach nights)",
    "suitability": [
      "First-Time Visitors",
      "Couples",
      "Families (8+)",
      "Culture, Wildlife & Ocean Seekers"
    ],
    "mealBasis": "Daily Breakfast (BB) · Half-Board (HB) Optional at Yala & Sigiriya",
    "dietaryNote": "Smooth vegetarian, vegan, halal, and gluten-free meals across every region, plus early packed breakfasts for Yala's dawn safari and optional Mirissa whale cruises.",
    "ticketGuidance": "Nanu Oya–Ella scenic train coordination is included. Official tickets and excursions itemized transparently at cost or pre-bundled: Anuradhapura (~USD 30), Sigiriya (~USD 35), Temple of the Tooth (~USD 10), Yala DWC permit (~USD 35–42 pp) + private 4x4 safari jeep (~USD 50–65), and optional ethical Mirissa whale-watching cruise (~USD 45–65 pp, Nov–Apr).",
    "packingNote": "Dry Cultural Triangle & Yala (30–35 C), crisp tea hills (13–18 C), and golden southern beaches (30 C). Pack grippy trainers, modest temple wear with dark socks, muted safari clothing, warm highland sweater, reef-safe sunblock, and seasickness tablets if joining a whale boat.",
    "hotelExamples": "Indicative stay style: Coastal arrival hotel in Negombo (1n), heritage stay in Anuradhapura (1n), forest lodge in Sigiriya (1n), hillside hotel in Kandy (1n), colonial highland hotel in Nuwara Eliya (1n), valley boutique stay in Ella (1n), safari lodge near Yala (1n), beachfront boutique resort in Mirissa (2n), and colonial manor in Galle Fort (1n)"
  },
  {
    "slug": "sri-lanka-13-days-surf-and-heritage-tour-package-12-nights",
    "title": "Sri Lanka 13 Days Surf and Heritage Tour Package (12 Nights)",
    "category": "sightseeing",
    "categoryLabel": "Sightseeing Round Tours",
    "type": "round",
    "days": 13,
    "nights": 12,
    "duration": "13 Days / 12 Nights",
    "badge": "SURF & HERITAGE CROSSOVER",
    "bestseller": false,
    "tagline": "Ancient rock citadels and misty tea hills flowing straight into Indian Ocean swells — linking Sigiriya, Kandy, and Ella with Arugam Bay’s point breaks, Yala wilderness, Weligama surf, and Galle Fort.",
    "startEnd": "CMB Airport / Negombo",
    "bestSeason": "Year-Round (Arugam Bay Peak May – Sep · Weligama Peak Nov – Apr)",
    "seasonKeys": [
      "may-sep",
      "nov-apr",
      "year-round"
    ],
    "pace": "Active-Relaxed · 2.5–4 hrs/day (with multi-night surf bases)",
    "idealFor": "Couples, families, and private cultural & scenic travelers",
    "priceNote": "Indicative private tour estimate per person",
    "indicativeUsd": {
      "chauffeur-only": 610,
      "3-star": 1040,
      "4-star": 1480,
      "5-star": 2490
    },
    "defaultTier": "4-star",
    "heroImage": "assets/images/tours/sri-lanka-south-coast-surf.webp",
    "gallery": [
      {
        "src": "assets/images/tours/sri-lanka-south-coast-surf.webp",
        "alt": "Surfer riding warm Indian Ocean swell off Weligama Bay on Sri Lanka's south coast"
      },
      {
        "src": "assets/images/sltda/arugambay.webp",
        "alt": "Indian Ocean right-hand surf swells and palms at Arugam Bay"
      },
      {
        "src": "assets/images/tours/sigiriya-lion-rock.webp",
        "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
      },
      {
        "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
        "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
      }
    ],
    "routeStops": [
      {
        "name": "Negombo",
        "destId": "negombo"
      },
      {
        "name": "Sigiriya",
        "destId": "sigiriya"
      },
      {
        "name": "Kandy",
        "destId": "kandy"
      },
      {
        "name": "Ella",
        "destId": "ella"
      },
      {
        "name": "Arugam Bay",
        "destId": "arugam-bay"
      },
      {
        "name": "Yala",
        "destId": "yala"
      },
      {
        "name": "Weligama",
        "destId": "weligama"
      },
      {
        "name": "Galle",
        "destId": "galle"
      }
    ],
    "atAGlance": {
      "duration": "13 Days / 12 Nights",
      "startEnd": "CMB Airport / Negombo",
      "pace": "Active-Relaxed · 2.5–4 hrs/day (with multi-night surf bases)",
      "bestSeason": "Year-Round (Arugam Bay Peak May – Sep · Weligama Peak Nov – Apr)",
      "vehicleGuide": "Private AC Vehicle & Licensed Chauffeur-Guide",
      "hotelTiers": "Chauffeur-Only · 3★ · 4★ · 5★"
    },
    "summary": "Sri Lanka is one of the rare islands on earth where you can climb a fifth-century sky citadel on Monday, ride a misty mountain train through tea clouds on Thursday, and paddle out into warm right-hand Indian Ocean point breaks by Saturday morning. Designed specifically for ocean-minded travelers, beginners, and seasoned longboarders alike, this thirteen-day route pairs the island’s cultural heartland with both of its famed surf coastlines.\n\nYour private vehicle carries boards or rental gear effortlessly (roof racks arranged on request), and our Colombo planners automatically calibrate your coastal nights to the calendar: weighting longer stays toward sunlit Arugam Bay from May to September and toward mellow Weligama and Kabalana swells from November to April — so clean waves and dry skies greet you year-round.",
    "storyParagraphs": [
      "Sri Lanka is one of the rare islands on earth where you can climb a fifth-century sky citadel on Monday, ride a misty mountain train through tea clouds on Thursday, and paddle out into warm right-hand Indian Ocean point breaks by Saturday morning. Designed specifically for ocean-minded travelers, beginners, and seasoned longboarders alike, this thirteen-day route pairs the island’s cultural heartland with both of its famed surf coastlines.",
      "Your private vehicle carries boards or rental gear effortlessly (roof racks arranged on request), and our Colombo planners automatically calibrate your coastal nights to the calendar: weighting longer stays toward sunlit Arugam Bay from May to September and toward mellow Weligama and Kabalana swells from November to April — so clean waves and dry skies greet you year-round."
    ],
    "highlights": [
      "Climb fifth-century Sigiriya Lion Rock, visit royal Kandy’s sacred temple, and walk Ella’s misty mountain ridges before hitting the ocean.",
      "Spend three laid-back coastal nights in Arugam Bay — famed for warm right-hand point breaks (Main Point, Whiskey Point, Peanut Farm) and Pottuvil Lagoon wildlife.",
      "Track wild leopards and elephants on a dawn private 4×4 safari in Yala (or nearby Kumana / Udawalawe by season).",
      "Catch forgiving sandy-bottom swells in Weligama Bay and close with colonial sunset walks inside UNESCO Galle Dutch Fort."
    ],
    "itinerary": [
      {
        "badge": "Day 01",
        "day": "Day 01",
        "timeWindow": null,
        "title": "CMB Airport Arrival & Negombo Coastal Welcome",
        "drive": "~25 mins · 12 km",
        "stops": [
          "Negombo Beach & Lagoon"
        ],
        "meals": "At Leisure",
        "overnight": "Negombo",
        "dropOff": null,
        "optionalUpgrade": "Soft roof-rack setup for personal surfboards confirmed ahead of airport pickup.",
        "desc": "Touch down at Colombo Airport to your chauffeur-guide’s welcome and a quick coastal hop to Negombo for fresh seafood and an early night beside the ocean."
      },
      {
        "badge": "Day 02",
        "day": "Day 02",
        "timeWindow": null,
        "title": "Negombo to Dambulla Caves & Sigiriya",
        "drive": "~3.5 hrs · 148 km",
        "stops": [
          "Dambulla Royal Cave Temple",
          "Sigiriya Forested Plains"
        ],
        "meals": "Breakfast",
        "overnight": "Sigiriya",
        "dropOff": null,
        "optionalUpgrade": "Golden-hour walk up neighboring Pidurangala Rock overlooking Sigiriya.",
        "desc": "Head inland through coconut country, pausing to admire Dambulla’s first-century painted rock temples before checking into your forested Sigiriya lodge."
      },
      {
        "badge": "Day 03",
        "day": "Day 03",
        "timeWindow": null,
        "title": "Sunrise at Sigiriya Lion Rock & Drive to Royal Kandy",
        "drive": "~2.5 hrs · 92 km",
        "stops": [
          "Sigiriya Rock Fortress",
          "Kandy Lake",
          "Temple of the Sacred Tooth Relic"
        ],
        "meals": "Breakfast",
        "overnight": "Kandy",
        "dropOff": null,
        "optionalUpgrade": "Private heritage stroll around Kandy Lake followed by evening drumming at Sri Dalada Maligawa.",
        "desc": "Ascend fifth-century Sigiriya Lion Rock at 7:00 AM while the morning air is crisp, then climb smoothly into Kandy’s central hills for evening temple rituals beside the lake."
      },
      {
        "badge": "Day 04",
        "day": "Day 04",
        "timeWindow": null,
        "title": "Kandy Tea Country Drive (or Scenic Rail Segment) to Ella",
        "drive": "~4.5 – 5 hrs · 138 km (or scenic train Nanu Oya → Ella while luggage rides privately)",
        "stops": [
          "Ramboda Falls",
          "Working Ceylon Tea Estate",
          "Ella Gap"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Board the scenic blue train at Nanu Oya for the dramatic final highland stretch into Ella.",
        "desc": "Wind past emerald tea slopes and silver waterfalls into Sri Lanka’s beloved mountain hamlet of Ella, arriving in cool highland air overlooking deep southern valleys."
      },
      {
        "badge": "Day 05",
        "day": "Day 05",
        "timeWindow": null,
        "title": "Nine Arch Bridge, Little Adam’s Peak & Mountain Recovery",
        "drive": "~20 mins · Local touring",
        "stops": [
          "Little Adam’s Peak",
          "Nine Arch Bridge",
          "Ravana Falls"
        ],
        "meals": "Breakfast",
        "overnight": "Ella",
        "dropOff": null,
        "optionalUpgrade": "Morning hillside yoga session or guided Ella Rock ridge trail.",
        "desc": "Stretch out with a sunrise ridge walk up Little Adam’s Peak and photos beside Nine Arch Bridge, saving plenty of afternoon ease for café verandas before heading east to the surf."
      },
      {
        "badge": "Day 06",
        "day": "Day 06",
        "timeWindow": null,
        "title": "Ella to Arugam Bay on Sri Lanka’s Sunlit East Coast",
        "drive": "~3.5 hrs · 135 km",
        "stops": [
          "Ravana Falls",
          "Lahugala Elephant Corridor",
          "Arugam Bay Main Point"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": "Private local surf-coach introduction and board quiver matching upon arrival.",
        "desc": "Descend from misty mountains past Lahugala’s quiet jungle wetlands straight to the golden sands of Arugam Bay — Sri Lanka’s laid-back east-coast surf haven. Check in and paddle out for a warm twilight session."
      },
      {
        "badge": "Day 07",
        "day": "Day 07",
        "timeWindow": null,
        "title": "Full Surf & Point-Break Day in Arugam Bay",
        "drive": "Local tuk-tuk / coastal track access to breaks",
        "stops": [
          "Main Point",
          "Baby Point",
          "Whiskey Point"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": "Private ISA-certified local surf guiding tailored to beginner longboarding or intermediate point breaks.",
        "desc": "Wake at dawn for glassy clean east-coast peelers at Main Point or mellow swells at Baby Point and Whiskey Point. Spend midday resting in hammocks beneath palms over fresh tropical smoothies before a golden-hour second paddle."
      },
      {
        "badge": "Day 08",
        "day": "Day 08",
        "timeWindow": null,
        "title": "Secret Coves, Peanut Farm & Pottuvil Lagoon Sunset",
        "drive": "~30 mins · Local coastal tracks",
        "stops": [
          "Peanut Farm / Elephant Rock",
          "Pottuvil Lagoon Mangrove Safari"
        ],
        "meals": "Breakfast",
        "overnight": "Arugam Bay",
        "dropOff": null,
        "optionalUpgrade": "Morning wildlife drive into tranquil Kumana National Park (Sri Lanka’s eastern bird and leopard sanctuary).",
        "desc": "Chase uncrowded sandy-point waves at Peanut Farm or Elephant Rock in the morning, then glide quietly by wooden canoe across Pottuvil Lagoon at dusk watching crocodiles, eagles, and wild elephants along the shore."
      },
      {
        "badge": "Day 09",
        "day": "Day 09",
        "timeWindow": null,
        "title": "Arugam Bay to Yala Wilderness",
        "drive": "~3.5 hrs · 160 km (scenic southern dry-zone drive around the park boundary)",
        "stops": [
          "Okanda Coastal Sanctuary (Optional)",
          "Tissamaharama",
          "Yala Border"
        ],
        "meals": "Breakfast",
        "overnight": "Yala / Tissamaharama",
        "dropOff": null,
        "optionalUpgrade": "Note: From Nov–Apr, flip one night cleanly from Arugam Bay to Weligama so you catch maximum prime southern swell.",
        "desc": "Leave east-coast sands behind and curve inland around Sri Lanka’s wild southeast corner to your safari lodge bordering Yala National Park."
      },
      {
        "badge": "Day 10",
        "day": "Day 10",
        "timeWindow": null,
        "title": "Dawn Private 4×4 Yala Leopard Safari & Drive to Weligama Surf Bay",
        "drive": "~2 hrs · 125 km (afternoon coastal drive)",
        "stops": [
          "Yala National Park",
          "Weligama Crescent Surf Bay"
        ],
        "meals": "Breakfast (Safari picnic box)",
        "overnight": "Weligama",
        "dropOff": null,
        "optionalUpgrade": "Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 conservation closure.",
        "desc": "Track leopards, wild elephants, and sloth bears by private 4×4 jeep at first light. After lunch, cruise west to the wide sandy horseshoe of Weligama Bay — celebrated for mellow, rolling waves ideal for every level."
      },
      {
        "badge": "Day 11",
        "day": "Day 11",
        "timeWindow": null,
        "title": "Weligama Bay & Midigama / Kabalana Reef Coast",
        "drive": "~20 mins · Local coastal hops",
        "stops": [
          "Weligama Beach Break",
          "Midigama & Kabalana Coast",
          "Taprobane Island View"
        ],
        "meals": "Breakfast",
        "overnight": "Weligama",
        "dropOff": null,
        "optionalUpgrade": "Private video-analysis surf coaching or sunset seafood barbecue on the sand.",
        "desc": "Enjoy a relaxed full surf-and-beach day along Sri Lanka’s vibrant southern stretch — cruising mellow sandy waves in Weligama or exploring nearby reef breaks in Midigama and Kabalana, followed by barefoot oceanfront cafés."
      },
      {
        "badge": "Day 12",
        "day": "Day 12",
        "timeWindow": null,
        "title": "Short Coastal Hop to UNESCO Galle Dutch Fort",
        "drive": "~45 mins · 28 km",
        "stops": [
          "Galle Dutch Fort Ramparts",
          "Lighthouse",
          "Boutique Galleries"
        ],
        "meals": "Breakfast",
        "overnight": "Galle",
        "dropOff": null,
        "optionalUpgrade": "Private guided Galle Fort architectural walk and celebratory final-night dining reservation.",
        "desc": "Squeeze in one last sunrise paddle in Weligama before transferring forty-five minutes west into 17th-century Galle Dutch Fort. Trade salt and boardwax for coral-stone bastions, artisan boutiques, and a golden-hour farewell overlooking the Indian Ocean."
      },
      {
        "badge": "Day 13",
        "day": "Day 13",
        "timeWindow": null,
        "title": "Galle Fort Morning & Expressway Departure to CMB Airport",
        "drive": "~2 – 2.5 hrs · 148 km",
        "stops": [
          "Galle Fort",
          "CMB International Airport"
        ],
        "meals": "Breakfast",
        "overnight": "Departure",
        "dropOff": null,
        "optionalUpgrade": "Day-use lounge or Colombo café stop before late-night departures.",
        "desc": "Enjoy a slow morning coffee inside Galle’s quiet alleys before your chauffeur-guide glides you smoothly up the Southern Expressway straight to Colombo Airport."
      }
    ],
    "included": [
      "Private AC vehicle (roof-rack board transport available on request), fuel, tolls & parking",
      "Licensed English-speaking chauffeur-guide",
      "CMB airport meet & greet",
      "Scenic train booking assistance (optional segment)",
      "12 nights accommodation with daily breakfast (unless Chauffeur-Only)",
      "Daily bottled water",
      "Zero forced shop detours guarantee"
    ],
    "notIncluded": [
      "Flights & ETA visa",
      "Lunches & dinners",
      "Entrance tickets, Yala 4×4 jeep safari, surf lessons & board rentals (vetted local schools recommended cleanly with zero commission markups)",
      "Travel insurance & voluntary gratuities"
    ],
    "faqs": [
      {
        "q": "Can we customize the pace, swap hotels, or add extra beach nights?",
        "a": "Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations."
      },
      {
        "q": "How do quotes, deposits, and cancellation terms work?",
        "a": "Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation."
      },
      {
        "q": "What vehicle standards and chauffeur-guide qualifications can we expect?",
        "a": "You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee."
      },
      {
        "q": "What if our travel dates fall during one of Sri Lanka’s monsoons?",
        "a": "Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly."
      }
    ],
    "physicalRating": 3,
    "physicalLabel": "3/5 · Active Surf, Heritage Climbs & Safari Circuit",
    "approxDistanceKm": "~1,110 km total (optional ~62 km scenic rail)",
    "avgDailyDrive": "2.5–4 hrs on transfer days (3-night Arugam Bay & 2-night Weligama surf bases)",
    "suitability": [
      "Surfers (Beginner to Intermediate)",
      "Active Couples",
      "Friends & Surf Groups",
      "Families with Teens"
    ],
    "mealBasis": "Daily Breakfast (BB) · Laid-Back Surf-Town Café Dining Flexible",
    "dietaryNote": "Arugam Bay, Ella, Weligama, and Galle are Sri Lanka's premier hubs for plant-based, vegan, vegetarian, high-protein, gluten-free, and halal café dining.",
    "ticketGuidance": "Optional Nanu Oya–Ella scenic rail assistance is included; surfboards travel cleanly on roof racks or inside KDH vans upon notice. Official permits itemized at cost or pre-bundled: Sigiriya (~USD 35), Temple of the Tooth (~USD 10), and Yala/Kumana DWC permit (~USD 35–42 pp) + private 4x4 safari jeep (~USD 50–65). Surfboard rentals (~USD 10–15/day) and local instructors paid directly at point breaks.",
    "packingNote": "Year-round dual-coast surf loop (Arugam Bay peaks May–Sep; Weligama peaks Nov–Apr). Pack zinc/reef-safe surf sunscreen, long-sleeve rash guard, reef booties for point breaks, trainers for Sigiriya/Ella, light fleece for highland evenings, neutral safari attire, and modest temple wrap.",
    "hotelExamples": "Indicative stay style: Arrival stay in Negombo (1n), garden lodge in Sigiriya (1n), hillside hotel in Kandy (1n), valley-view boutique stay in Ella (2n), stylish beachfront surf cabanas in Arugam Bay (3n), bush safari lodge near Yala (1n), oceanfront surf-boutique hotel in Weligama (2n), and colonial heritage inn in Galle Fort (1n)"
  }
];

  const TOURS_BY_SLUG = Object.create(null);
  for (let i = 0; i < TOURS.length; i += 1) {
    TOURS_BY_SLUG[TOURS[i].slug] = TOURS[i];
  }

  function resolveCategoryFilter(categoryParam, typeParam) {
    const rawCat = String(categoryParam || '').trim().toLowerCase();
    const rawType = String(typeParam || '').trim().toLowerCase();

    if (rawCat && rawCat !== 'all') {
      if (CATEGORY_ALIASES[rawCat]) {
        const alias = CATEGORY_ALIASES[rawCat];
        return {
          key: alias.hubKey,
          type: alias.type,
          categories: alias.categories.slice(),
          meta: HUB_META[alias.hubKey] || HUB_META.all
        };
      }
      if (HUB_META[rawCat]) {
        return {
          key: rawCat,
          type: HUB_META[rawCat].parentGroup === 'day-tours' ? 'day' : 'round',
          categories: [rawCat],
          meta: HUB_META[rawCat]
        };
      }
    }

    if (rawType && CATEGORY_ALIASES[rawType]) {
      const alias = CATEGORY_ALIASES[rawType];
      return {
        key: alias.hubKey,
        type: alias.type,
        categories: alias.categories.slice(),
        meta: HUB_META[alias.hubKey] || HUB_META.all
      };
    }

    return {
      key: 'all',
      type: 'all',
      categories: null,
      meta: HUB_META.all
    };
  }

  function getTourBySlug(slug) {
    if (!slug) return null;
    return TOURS_BY_SLUG[String(slug).trim()] || null;
  }

  function getToursByCategory(categoryParam, typeParam) {
    const resolved = resolveCategoryFilter(categoryParam, typeParam);
    if (!resolved.categories) return TOURS.slice();
    const allowed = new Set(resolved.categories);
    return TOURS.filter((tour) => allowed.has(tour.category));
  }

  function getCategoryMeta(categoryParam, typeParam) {
    return resolveCategoryFilter(categoryParam, typeParam).meta;
  }

  function getRelatedTours(slug, limit = 3) {
    const current = getTourBySlug(slug);
    if (!current) return TOURS.slice(0, limit);
    const sameCat = TOURS
      .filter((t) => t.slug !== current.slug && t.category === current.category)
      .sort((a, b) => Math.abs(a.days - current.days) - Math.abs(b.days - current.days));
    if (sameCat.length >= limit) return sameCat.slice(0, limit);

    const sameType = TOURS
      .filter((t) => t.slug !== current.slug && t.category !== current.category && t.type === current.type)
      .sort((a, b) => Math.abs(a.days - current.days) - Math.abs(b.days - current.days));
    return sameCat.concat(sameType).slice(0, limit);
  }

  function getTierPriceUsd(tour, tierKey) {
    if (!tour || !tour.indicativeUsd) return null;
    const key = tierKey || tour.defaultTier || (tour.type === 'day' ? 'sedan' : '4-star');
    if (typeof tour.indicativeUsd[key] === 'number') return tour.indicativeUsd[key];
    const fallbackKey = tour.type === 'day' ? 'sedan' : '4-star';
    return typeof tour.indicativeUsd[fallbackKey] === 'number' ? tour.indicativeUsd[fallbackKey] : null;
  }

  function formatPrice(usdAmount, currencyCode) {
    const cfg = (typeof window !== 'undefined' && window.SITE_CONFIG && window.SITE_CONFIG.currency) || {
      default: 'USD',
      rates: { USD: 1, EUR: 0.92, GBP: 0.79, AUD: 1.54 },
      symbols: { USD: '$', EUR: '€', GBP: '£', AUD: 'A$' }
    };
    const code = (currencyCode || cfg.default || 'USD').toUpperCase();
    const rate = (cfg.rates && cfg.rates[code]) || 1;
    const symbol = (cfg.symbols && cfg.symbols[code]) || '$';
    const converted = Math.round(Number(usdAmount || 0) * rate);
    return symbol + converted.toLocaleString('en-US');
  }

  const CEYLON_TOURS_DATA = {
    version: '3.0.0',
    priceNote: SHARED_UI.priceNote,
    categories: TOUR_CATEGORIES,
    categoryAliases: CATEGORY_ALIASES,
    hubMeta: HUB_META,
    shared: SHARED_UI,
    sharedEssentials: SHARED_UI.sharedEssentials,
    tours: TOURS,
    toursBySlug: TOURS_BY_SLUG,
    resolveCategoryFilter,
    getTourBySlug,
    getToursByCategory,
    getCategoryMeta,
    getRelatedTours,
    getTierPriceUsd,
    formatPrice
  };

  if (typeof window !== 'undefined') {
    window.CEYLON_TOURS_DATA = CEYLON_TOURS_DATA;
    window.CV_TOURS = TOURS;
    window.CV_TOUR_CATEGORIES = TOUR_CATEGORIES;
    window.CV_TOURS_META = HUB_META;
    window.CV_TOURS_SHARED = SHARED_UI;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CEYLON_TOURS_DATA;
  }
})();
