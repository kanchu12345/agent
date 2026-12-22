/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Things to Do & 22 Hash-Routable Experience Sublinks
   Data & UI Engine for things-to-do.html
   - 22 Curated Experiences (3 Signature + 12 Activities + 7 Suggested Itineraries)
   - Full 9-Block Editorial Sublink Drawer (#experience/<id>)
   - Dual-Monsoon Seasonal Finder, Wishlist (localStorage), FAQ Accordion & SITE_CONFIG
   ========================================================================== */

(() => {
  'use strict';

  const WISHLIST_KEY = 'ceylonVoyageWishlist';
  const BASE_TITLE = 'Things to Do in Sri Lanka — 22 Private Experiences | Ceylon Voyage';

  const CATEGORY_LABELS = {
    all: 'All Experiences',
    nature: 'Nature and Wildlife',
    culture: 'Culture',
    beaches: 'Beaches',
    adventure: 'Adventure',
    wellness: 'Wellness'
  };

  const SEASON_FILTERS = [
    { key: 'all', label: 'All Year' },
    { key: 'nov-apr', label: 'Nov – Apr · South, West and Hills' },
    { key: 'may-sep', label: 'May – Sep · East Coast and Dry Zone' }
  ];

  /* Verified destination labels matching js/destinations.js IDs 1:1 */
  const DESTINATION_NAMES = {
    'adams-peak': "Adam's Peak",
    anuradhapura: 'Anuradhapura',
    'arugam-bay': 'Arugam Bay',
    batticaloa: 'Batticaloa',
    bentota: 'Bentota',
    beruwala: 'Beruwala',
    bundala: 'Bundala',
    colombo: 'Colombo',
    dambulla: 'Dambulla',
    ella: 'Ella',
    galle: 'Galle Fort',
    hambantota: 'Hambantota',
    hikkaduwa: 'Hikkaduwa',
    'horton-plains': 'Horton Plains',
    jaffna: 'Jaffna',
    kalkudah: 'Kalkudah',
    kalpitiya: 'Kalpitiya',
    kandy: 'Kandy',
    katunayake: 'Katunayake',
    kitulgala: 'Kitulgala',
    'knuckles-range': 'Knuckles Range',
    mannar: 'Mannar',
    matara: 'Matara',
    minneriya: 'Minneriya',
    negombo: 'Negombo',
    nilaveli: 'Nilaveli',
    'nuwara-eliya': 'Nuwara Eliya',
    pasikudah: 'Pasikudah',
    pinnawala: 'Pinnawala',
    polonnaruwa: 'Polonnaruwa',
    puttalam: 'Puttalam',
    ratnapura: 'Ratnapura',
    sigiriya: 'Sigiriya',
    sinharaja: 'Sinharaja',
    trincomalee: 'Trincomalee',
    unawatuna: 'Unawatuna',
    weligama: 'Weligama',
    wilpattu: 'Wilpattu',
    yala: 'Yala'
  };

  const ITEMS = [
    /* ======================================================================
       COLLECTION A: TOP SIGNATURE EXPERIENCES (3 ITEMS)
       ====================================================================== */
    {
      id: 'sun-and-beach',
      section: 'experience',
      isSignature: true,
      isPopular: true,
      collectionLabel: 'Signature Experiences',
      tag: 'Beaches and Coast',
      title: 'Sun and Beach',
      headline: 'Sun and Beach',
      subTagline: 'Two alternating Indian Ocean coastlines, calm warm water twelve months a year.',
      description: 'Palm-fringed southern bays from November to April, and glassy turquoise east-coast lagoons from May to September — matched to the island’s sunniest shore.',
      overview: [
        "Sri Lanka's 1,340 kilometers of shoreline offer far more than a single beach season. Because two gentle monsoons alternate across the island, one coast always opens into clear blue water while the other rests — from the golden reef-sheltered crescents of Bentota, Unawatuna, and Weligama in the northern winter to the mirror-flat turquoise lagoons of Pasikudah and Nilaveli through the European summer.",
        'With private planning, a coastal stay becomes the natural exhale after days in the Cultural Triangle and cool tea hills. Whether you prefer barefoot boutique villas, beginner surf lessons, coral reef snorkeling, or ethical dawn excursions in search of blue whales, we match your dates to the calmest stretch of sand.'
      ],
      categories: ['beaches'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '2–5 Days',
      durationNote: 'Ideal coastal finale after highlands and heritage',
      bestTime: 'Year-round (coast matched)',
      bestTimeDetail: 'Year-round (coast-dependent): South and West Coast Nov–Apr (Mirissa blue whales Nov–Apr); East Coast May–Sep (Trincomalee, Pasikudah, Arugam Bay; Trincomalee whales Mar–Aug)',
      pace: 'Easy / Relaxed · Couples, Honeymooners, Families, Solo Travelers, Seniors',
      privateFormat: 'Weather-matched private coastal routing and vetted marine operators',
      image: 'assets/images/what-to-do/sun-and-beach.webp',
      locations: [
        { name: 'Bentota and Unawatuna (Southwest)', detail: 'Wide golden sands, tranquil mangrove rivers, boutique beachfront resorts, and sheltered swimming bays close to Galle Fort.' },
        { name: 'Weligama and Mirissa (South)', detail: 'Mellow sandy-bottom beginner surf breaks, palm-crowned headlands, and seasonal blue-whale corridors.' },
        { name: 'Nilaveli and Trincomalee (Northeast)', detail: 'Powdery white beaches paired with coral-reef snorkeling around Pigeon Island Marine National Park.' },
        { name: 'Pasikudah and Arugam Bay (East)', detail: 'Ultra-shallow, reef-protected lagoon swimming ideal for young families in Pasikudah, and world-famous right-hand surf breaks in Arugam Bay.' }
      ],
      highlights: [
        'Reef snorkeling among blacktip reef sharks and green sea turtles at Pigeon Island (May–Sep) or Hikkaduwa (Nov–Apr).',
        'Ethical dawn marine cruises spotting blue whales and pods of spinner dolphins from accredited, low-disturbance boats.',
        'Gentle longboard surf coaching in Weligama Bay or point-break sessions along Arugam Bay’s sunlit eastern arc.',
        'Golden-hour catamaran sails, Bentota River mangrove boat safaris, and unhurried sunset dinners along Galle Fort’s ramparts.'
      ],
      localTip: 'Never book both coasts in the same week without checking monsoon winds: southwest swells make Mirissa and Unawatuna rough in July while Pasikudah is as flat as glass. For whale watching, always choose an accredited operator that keeps a respectful parallel distance and never races or boxes in whales.',
      arranges: [
        'Monsoon-matched coast and boutique beachfront villa curation tailored to your exact travel month.',
        'Private air-conditioned highway transfers connecting inland safaris or tea estates smoothly to the sea.',
        'Vetted, safety-equipped ethical whale-watching, reef snorkeling, and private surf-lesson partners.',
        'Seamless sunset pairings with Galle Dutch Fort, coastal cinnamon estates, or river mangrove excursions.'
      ],
      pairsDestinations: ['bentota', 'unawatuna', 'weligama', 'nilaveli', 'pasikudah', 'arugam-bay'],
      regionalMentions: ['Mirissa'],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love advice on the best Sri Lanka beach coast for my travel dates (Sun and Beach).",
      relatedIds: ['pristine-sri-lanka', 'spa-and-wellness', 'night-life']
    },
    {
      id: 'sri-lankan-heritage',
      section: 'experience',
      isSignature: true,
      collectionLabel: 'Signature Experiences',
      tag: 'Heritage and Culture',
      title: 'Sri Lankan Heritage',
      headline: 'Sri Lankan Heritage',
      subTagline: 'Two and a half millennia of royal citadels, living temples, and maritime forts.',
      description: 'Over 2,500 years of living Buddhist capitals, fifth-century sky citadels, gilded cave monasteries, and coral-stone Dutch ramparts explored before the crowds arrive.',
      overview: [
        "Few islands concentrate so many UNESCO World Heritage wonders within comfortable private drives. Across Sri Lanka's Cultural Triangle, ancient hydraulic kingdoms still frame daily village life — massive brick stupas older than Rome's Colosseum, a fifth-century royal palace perched atop a sheer granite monolith at Sigiriya, and rock-cut granite Buddhas standing quietly in Polonnaruwa's forest shade.",
        "South and upland, history shifts into Kandy's royal lakefront rituals and Galle Fort's seventeenth-century coral-stone bastions. Exploring with a private chauffeur-guide and licensed heritage storytellers means arriving at sunrise light, moving at your own curiosity, and hearing the human stories behind every carved moonstone."
      ],
      categories: ['culture'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '2–4 Days',
      durationNote: 'Cultural Triangle core, or woven across 7–10 days with Kandy and Galle',
      bestTime: 'Jan – Sep (Dry Cultural Triangle)',
      bestTimeDetail: 'Year-round; driest January – September across the Cultural Triangle. Galle Fort is sunniest Nov–Apr; Kandy shines Dec–Apr and Jul–Aug (Esala Perahera)',
      pace: 'Moderate (~1,200 steps at Sigiriya and Dambulla incline; flat cycling/driving in Polonnaruwa and Anuradhapura) · Culture Seekers, Couples, Families, Solo Travelers, Photographers',
      privateFormat: 'Private AC vehicle, early-access timing and licensed heritage/archaeological guides',
      image: 'assets/images/what-to-do/sri-lankan-heritage.webp',
      locations: [
        { name: 'Sigiriya and Dambulla', detail: 'Fifth-century UNESCO Lion Rock sky citadel and the first-century BCE gilded mural caves of Dambulla.' },
        { name: 'Anuradhapura', detail: "Sri Lanka's foundational sacred capital (4th century BCE), home to the revered Jaya Sri Maha Bodhi tree and towering brick dagobas." },
        { name: 'Polonnaruwa', detail: 'Twelfth-century medieval capital best explored by bicycle between the Royal Palace, Vatadage, and Gal Vihara stone sculptures.' },
        { name: 'Kandy and Galle Fort', detail: "The last Sinhalese royal hill kingdom and Asia's best-preserved Dutch maritime fortress overlooking the southern sea." }
      ],
      highlights: [
        'First-light ascent of Sigiriya Lion Rock past water gardens and fresco galleries, with optional sunset views from neighboring Pidurangala Rock.',
        "Shaded morning bicycle ride along Polonnaruwa's monastic avenues and ancient stone irrigation tanks.",
        "Witnessing the atmospheric evening Thevava drum and ceremonial offering at Kandy's Temple of the Sacred Tooth Relic.",
        "Golden-hour rampart walk through Galle Fort's lighthouse bastion, Dutch Reformed Church, and quiet colonial lanes."
      ],
      localTip: 'Enter Sigiriya right as the gates open around 6:30–7:00 AM to climb in cool morning shade well ahead of midday tour coaches. Pack lightweight cotton socks for sun-warmed stone courtyards and a breathable shawl covering shoulders and knees for active shrines — hats and shoes come off at temple thresholds, and never pose with your back to a Buddha statue.',
      arranges: [
        'Early-morning timed site starts and pre-arranged site tickets so you spend time exploring, not queuing.',
        'Licensed national and site heritage guides who bring ancient Sinhalese engineering and colonial history vividly to life.',
        'Pre-fitted quality bicycles in Polonnaruwa with your AC vehicle shadowing nearby for chilled water and rests.',
        'Thoughtful heritage lodge selection in the Cultural Triangle to minimize daily unpacking.'
      ],
      pairsDestinations: ['sigiriya', 'dambulla', 'anuradhapura', 'polonnaruwa', 'kandy', 'galle'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like to include Sri Lankan Heritage sites in my private route.",
      relatedIds: ['heritage-sri-lanka', 'pilgrimage', 'things-to-see']
    },
    {
      id: 'adventure-and-sports',
      section: 'experience',
      isSignature: true,
      collectionLabel: 'Signature Experiences',
      tag: 'Active Adventure',
      title: 'Adventure and Sports',
      headline: 'Adventure and Sports',
      subTagline: 'Rainforest white water, cloud-forest ridges, and trade-wind lagoons across one island.',
      description: 'Kelani rainforest rapids, mist-wreathed Knuckles and Ella ridge trails, flat-water Kalpitiya kitesurfing lagoons, and dual-coast Indian Ocean surf breaks.',
      overview: [
        "Sri Lanka's sudden shift from sea level to 2,500-meter mountain plateaus turns a compact island into a remarkably varied outdoor playground. Within a single week you can paddle Grade 3 rapids through lowland rainforest in Kitulgala, walk high tea ridges along the Pekoe Trail or UNESCO Knuckles Range, and chase steady trade winds across Kalpitiya's flat kitesurfing lagoons.",
        'The key to effortless adventure here is local safety and seasonal timing. We pair you exclusively with certified outfitters, experienced mountain trackers, and private luggage-carrying support vehicles so every active day ends at a hot shower and a calm boutique lodge.'
      ],
      categories: ['adventure'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '1–3 Days',
      durationNote: 'Per adventure hub, or linked into an active multi-stop circuit',
      bestTime: 'Year-round (by discipline)',
      bestTimeDetail: 'Hiking (Ella, Horton Plains, Knuckles) Jan–Apr and Jul–Sep · Kitulgala Rafting May–Dec (peak Grade 3–4 Jun–Aug; gentler Jan–Apr) · Kalpitiya Kitesurf Mid-May–Oct and Mid-Dec–Mar · Surf Nov–Apr South / May–Sep East',
      pace: 'Moderate to Active · Active Couples, Adventure Travelers, Teen Families, Solo Explorers',
      privateFormat: 'Safety-vetted adventure outfitters + private luggage and vehicle support',
      image: 'assets/images/what-to-do/adventure-and-sports.webp',
      locations: [
        { name: 'Kitulgala', detail: 'Kelani River white-water rafting, natural rock-slide canyoning, waterfall abseiling, and rainforest trails.' },
        { name: 'Ella and Knuckles Mountain Range', detail: "Sunrise ridge treks on Ella Rock, Little Adam's Peak, Pekoe Trail tea stages, and UNESCO Knuckles cloud-forest expeditions." },
        { name: 'Kalpitiya', detail: "Asia's standout flat-water kitesurfing peninsula alongside Bar Reef scuba diving and snorkeling." },
        { name: 'Arugam Bay and Weligama', detail: 'Internationally celebrated east-coast point breaks (May–Sep) and gentle south-coast beginner surf bays (Nov–Apr).' }
      ],
      highlights: [
        "Guided Kelani River white-water rafting and canyon confidence jumps in Kitulgala's emerald gorge.",
        "Dawn guided ridge walks across Ella's tea slopes or remote terraced villages inside the Knuckles Mountain Range.",
        "Multi-day IKO-certified kitesurf coaching on Kalpitiya Lagoon's butter-flat shallows.",
        "Sunrise hot-air balloon flights drifting silently above Dambulla and Kandalama's jungle reservoirs (Nov–Apr).",
        'Guided wreck and coral-reef scuba dives off Hikkaduwa, Unawatuna, Trincomalee, or Batticaloa.'
      ],
      localTip: 'Always verify upstream hydro-dam water releases in Kitulgala through a certified operator rather than roadside touts, and bring a licensed local mountain tracker for Knuckles Range or Pekoe Trail routes where dense highland mist can sweep across ridges after 11:00 AM.',
      arranges: [
        'Safety-certified local outfitters with inspected helmets, PFDs, harnesses, and trained river and mountain guides.',
        'Private vehicle and luggage support meeting you smoothly at trailheads and river finish points.',
        'Weather-smart discipline matching and flexible swap options if mountain rain rolls in.',
        'Recovery-minded lodge pairings with warm showers, hearty Sri Lankan meals, or post-trek spa stops.'
      ],
      pairsDestinations: ['kitulgala', 'ella', 'knuckles-range', 'kalpitiya', 'arugam-bay', 'weligama'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like to build an active Sri Lanka adventure itinerary (Adventure and Sports).",
      relatedIds: ['eco-tourism', 'untamed-sri-lanka', 'romantic-sri-lanka']
    },

    /* ======================================================================
       COLLECTION B: CURATED ACTIVITIES (12 ITEMS)
       ====================================================================== */
    {
      id: 'things-to-see',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Things to See',
      headline: 'Things to See',
      subTagline: 'Iconic highland railways, sheer mountain drops, and quiet scenic detours without the rush.',
      description: "Sri Lanka's postcard landmarks and quiet roadside viewpoints — the misty Nanu Oya–Ella railway, Nine Arch Bridge, World's End, and thundering highland falls at your own rhythm.",
      overview: [
        "Some of Sri Lanka's finest moments happen in motion — watching blue carriages curve across the stone arches of Demodara's Nine Arch Bridge, peering down an 880-meter sheer escarpment at Horton Plains before the clouds rise, or pulling over along a winding hill pass for freshly cut king coconut beside a hidden waterfall.",
        'Traveling privately transforms these celebrated sights from crowded checklists into calm, photogenic memories. Your chauffeur-guide times each viewpoint for soft morning light and handles every logistical thread — including carrying your suitcases by car while you step aboard the scenic highland train.'
      ],
      categories: ['nature', 'culture', 'adventure'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: 'Half Day – Full Day',
      durationNote: 'Or woven naturally into every transit day',
      bestTime: 'Year-round',
      bestTimeDetail: "Year-round (Highland panoramas like World's End are clearest Jan–Apr before 9:30 AM; waterfalls run fullest May–Nov)",
      pace: 'Easy to Moderate · First-Time Visitors, Couples, Families, Photographers, Seniors',
      privateFormat: 'Private AC vehicle with flexible scenic stops + reserved highland rail coordination',
      image: 'assets/images/what-to-do/things-to-see.webp',
      locations: [
        { name: 'Nanu Oya to Ella Highland Railway', detail: 'The dramatic three-hour mountain-loop section curving through cloud forests, tunnels, and the Nine Arch Bridge.' },
        { name: 'Horton Plains and Nuwara Eliya', detail: "World's End cliff drop, Baker's Falls, Ramboda Falls, and emerald single-origin tea slopes." },
        { name: 'Sigiriya and Pidurangala', detail: 'Volcanic granite monolith rising 200 meters above ancient irrigation tanks and jungle canopy.' },
        { name: 'Galle Lighthouse and Dondra Head', detail: "Historic whitewashed maritime beacons framing Sri Lanka's southernmost coastline." }
      ],
      highlights: [
        'Riding the most scenic three-hour segment of the highland railway from Nanu Oya to Ella with luggage delivered straight to your hotel.',
        "Catching the morning train gliding across Ella's Nine Arch Bridge from a quiet hillside path above the tracks.",
        "Dawn arrival at Horton Plains for crisp, mist-free views across World's End escarpment and Baker's Falls.",
        "Unhurried roadside pauses at Ramboda and St. Clair's Falls, historic bridges, and panoramic tea-valley lookouts."
      ],
      localTip: 'Skip the tiring seven-hour full rail journey from Kandy and board instead at Nanu Oya (near Nuwara Eliya) to Ella (~3 hours). You get the steepest mountain viaducts, tea-blanketed valleys, and tunnels with zero fatigue — while your chauffeur drives ahead with your suitcases and greets you right on the platform at Ella.',
      arranges: [
        "Advance monitoring and reservation assistance for scenic hill-country train seats (within Sri Lanka Railways' 30-day release window).",
        'Seamless door-to-door luggage transfer by private AC car on your rail day.',
        'Sunrise and golden-hour timing strategy for every viewpoint, avoiding midday glare and coach traffic.',
        'Unscripted local scenic stops whenever a misty valley or roadside fruit stall catches your eye.'
      ],
      pairsDestinations: ['ella', 'nuwara-eliya', 'horton-plains', 'sigiriya', 'galle', 'matara'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love to include Sri Lanka's iconic sights and the Nanu Oya–Ella scenic train in my trip.",
      relatedIds: ['sri-lankan-heritage', 'suggested-itineraries', 'eating-places']
    },
    {
      id: 'pilgrimage',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Pilgrimage',
      headline: 'Pilgrimage',
      subTagline: 'Sacred Buddhist sanctuaries, clifftop Hindu kovils, and mountain trails walked for centuries.',
      description: "Living multi-faith devotion across Kandy's Sacred Tooth Relic, lantern-lit ascents of Adam's Peak, Anuradhapura's ancient Bodhi tree, and revered Hindu and Ramayana shrines.",
      overview: [
        'Devotion in Sri Lanka is never behind velvet rope — it breathes through morning lotus offerings, rhythmic hevisi temple drums, coastal Hindu chariot festivals, and quiet candlelit mountain steps. Across the island, Buddhist stupas, vibrant Dravidian kovils, historic churches, and revered Ramayana shrines share the same gentle spirit of welcome.',
        "Whether you are planning a respectful multi-generational Ramayana circuit, attending evening pooja in Kandy, or ascending Adam's Peak beneath a river of lanterns, Ceylon Voyage arranges calm daily pacing, accurate ritual timings, and thoughtful cultural guidance from start to finish."
      ],
      categories: ['culture'],
      seasons: ['all', 'nov-apr'],
      duration: '1–3 Days',
      durationNote: 'Focused sacred circuit, or 5–11 Days for a full Buddhist or Ramayana pilgrimage',
      bestTime: "Year-round (Adam's Peak Dec–May)",
      bestTimeDetail: "Year-round for temples; Adam's Peak (Sri Pada) pilgrimage season is strictly December (Unduvap Poya) to May (Vesak Poya), clearest Jan–Mar. Kandy Esala Perahera and Nallur Festival occur Jul–Aug",
      pace: "Easy and elder-friendly for temple circuits; Challenging/Active for Adam's Peak (~5,500 steps) · Spiritual Seekers, Multi-Generational Families, Cultural Travelers",
      privateFormat: 'Respectful private chauffeur-guide, pooja-timed schedule and optional vegetarian routing',
      image: 'assets/images/what-to-do/pilgrimage.webp',
      locations: [
        { name: 'Kandy (Sri Dalada Maligawa)', detail: 'The Sacred Temple of the Tooth Relic, resonating with dawn and dusk Thevava drumming ceremonies.' },
        { name: "Adam's Peak (Sri Pada, 2,243m)", detail: 'Multi-faith highland summit revered across Buddhist, Hindu, Christian, and Islamic traditions.' },
        { name: 'Anuradhapura and Mihintale', detail: 'The sacred Jaya Sri Maha Bodhi tree (planted 3rd century BCE) and the hilltop cradle of Sri Lankan Buddhism.' },
        { name: 'Trincomalee, Jaffna and Kataragama', detail: "Dramatic clifftop Thirukoneswaram Kovil, Jaffna's golden Nallur Kandaswamy Kovil, highland Seetha Amman Temple, and Kataragama's evening rituals." }
      ],
      highlights: [
        "Attending dawn or evening Thevava drum offerings at Kandy's Temple of the Sacred Tooth Relic.",
        "Lantern-lit 2:00 AM ascent of Adam's Peak (Dec–May) to watch the triangular shadow of the mountain stretch across the clouds at sunrise.",
        "Quiet barefoot meditation beside Anuradhapura's 2,300-year-old Jaya Sri Maha Bodhi tree.",
        "Respectful visits to Trincomalee's Thirukoneswaram Kovil, Nuwara Eliya's Seetha Amman shrine, and evening fire rituals at Kataragama or Nallur."
      ],
      localTip: "If climbing Adam's Peak, choose a weekday between January and March and avoid Poya (full-moon) public holidays and weekends, when thousands of local pilgrims create slow queues on the upper steps. Wear modest white or muted attire covering shoulders and knees at every temple, and ask before photographing worshippers or monks.",
      arranges: [
        'Exact daily scheduling around temple pooja and Thevava ritual hours so shrines are open and serene.',
        'Comfortable, elder-paced vehicle routing with minimal walking where needed and cool rest stops.',
        'Clean pure-vegetarian or satvik dining recommendations along your entire pilgrimage route on request.',
        'Multilingual local chauffeur-guides (English, Sinhala, Tamil, and Hindi available on request).'
      ],
      pairsDestinations: ['kandy', 'adams-peak', 'anuradhapura', 'trincomalee', 'jaffna', 'nuwara-eliya'],
      regionalMentions: ['Kataragama'],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like help planning a respectful Sri Lanka pilgrimage or Ramayana route.",
      relatedIds: ['sri-lankan-heritage', 'heritage-sri-lanka', 'northern-sri-lanka']
    },
    {
      id: 'ayurveda',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Ayurveda',
      headline: 'Ayurveda',
      subTagline: 'Physician-led Sri Lankan herbal healing, dosha balance, and unhurried restoration.',
      description: 'Authentic physician-led Sri Lankan Ayurveda and classical Panchakarma rooted in 3,000 years of herbal healing — exclusively at accredited residential sanctuaries.',
      overview: [
        'Long before wellness became a travel trend, Sri Lanka nurtured Hela Wedakama and classical Ayurveda — a complete medical tradition built on pulse diagnosis, freshly decocted forest herbs, warm medicated oils, and mindful nutrition tailored to your individual constitution (Vata, Pitta, or Kapha).',
        "True Ayurveda is unhurried and deeply personal. Rather than generic roadside massages, Ceylon Voyage connects you only with Department of Ayurveda–registered sanctuaries along Beruwala's calm coast, Kandy's medicinal hillsides, and Dambulla's quiet dry-zone jungles — whether for a restorative two-day introduction or a full seven- to fourteen-day Panchakarma retreat."
      ],
      categories: ['wellness'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '1–14 Days',
      durationNote: 'Introductory day therapy or 3–14 Days (authentic Panchakarma requires 7–14 days)',
      bestTime: 'Year-round (Monsoon ideal for detox)',
      bestTimeDetail: 'Year-round. Classical Ayurveda considers the southwest monsoon (May–Sep) optimal for deep Panchakarma detox as cooler humid air opens pores; Nov–Apr pairs treatments with sunny beach lounging',
      pace: 'Very Easy / Restorative · Solo Wellness Seekers, Couples, Burnout Recovery, Seniors',
      privateFormat: 'Vetted Department of Ayurveda–registered sanctuaries and private transfers',
      image: 'assets/images/what-to-do/ayurveda.webp',
      locations: [
        { name: 'Beruwala and Bentota', detail: "Sri Lanka's storied coastal home of accredited residential Ayurveda retreats set inside shaded palm gardens." },
        { name: 'Kandy and Central Foothills', detail: 'Cool hillside wellness sanctuaries surrounded by living medicinal plant groves and birdlife.' },
        { name: 'Dambulla and Cultural Triangle', detail: 'Secluded eco-lodge Ayurveda pavilions tucked into quiet dry-zone forests near Sigiriya.' },
        { name: 'Unawatuna and Deep South', detail: 'Intimate ocean-breeze wellness villas pairing classical therapies with gentle sunrise yoga.' }
      ],
      highlights: [
        'Private one-on-one pulse and dosha consultation with a qualified Ayurvedic physician (Vaidya).',
        'Warm medicated herbal oil Abhyanga four-hand massage and calming Shirodhara continuous oil pour.',
        'Traditional Swedana herbal steam baths, medicinal leaf poultices (Pinda Sweda), and restorative herbal infusions.',
        'Freshly cooked, dosha-balanced Ayurvedic menus paired with gentle morning yoga and pranayama breathwork.'
      ],
      localTip: 'Always distinguish registered, doctor-led Ayurveda retreats (accredited by Sri Lanka’s Department of Ayurveda) from casual roadside "Ayurveda massage" parlors or commission spice-garden rubdowns. Even if you only have two or three days, booking consecutive sessions at a vetted sanctuary yields far deeper benefits than scattered one-off treatments.',
      arranges: [
        'Curated matching with accredited coastal or hillside Ayurveda sanctuaries suited to your comfort tier and stay length.',
        'Seamless private transfers integrating a 2–5 day restorative sanctuary stay before or after your island tour.',
        "Pre-arrival coordination with the resort's Ayurvedic doctor for dietary notes or specific wellness goals.",
        'Strict zero tourist-parlor or commission spice-garden detours.'
      ],
      pairsDestinations: ['beruwala', 'bentota', 'kandy', 'dambulla', 'unawatuna'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'm interested in an authentic doctor-led Ayurveda stay in Sri Lanka.",
      relatedIds: ['rejuvenating-sri-lanka', 'spa-and-wellness', 'spice-gardens']
    },
    {
      id: 'spa-and-wellness',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Spa and Wellness',
      headline: 'Spa and Wellness',
      subTagline: 'Tea-estate sanctuaries, oceanfront yoga shalas, and unhurried botanical spa rituals.',
      description: 'Contemporary boutique spa rituals, tea-country forest sanctuaries, sunrise coastal yoga, and post-flight jet-lag recovery crafted to soften every stage of your journey.',
      overview: [
        "Distinct from multi-week clinical Ayurveda, Sri Lanka's contemporary spa and wellness scene is designed for effortless indulgence between adventures. Imagine easing off a long-haul flight in Colombo with a warm Ceylon cinnamon and sandalwood ritual, greeting dawn with private breathwork overlooking Ella's misty valleys, or unwinding in a candlelit beachfront pavilion after hiking Horton Plains.",
        "We weave these quiet restorative pauses directly into your itinerary's natural rhythm — reserving only vetted boutique hotel spas, estate wellness decks, and private villa instructors so you step back onto the road feeling completely renewed."
      ],
      categories: ['wellness'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '2 Hours – 3 Days',
      durationNote: 'Effortlessly added on arrival day, post-trek afternoons, or beach finale',
      bestTime: 'Year-round',
      bestTimeDetail: 'Year-round (Boutique estate and hotel spas operate daily; open-air coastal yoga shalas shine Nov–Apr South Coast and May–Sep East Coast)',
      pace: 'Very Easy / Restorative · Honeymooners, Couples, Luxury Travelers, Solo Travelers, Post-Trek Recovery',
      privateFormat: 'Vetted boutique spa reservations and private villa yoga/sound-healing sessions',
      image: 'assets/images/what-to-do/spa-and-wellness.webp',
      locations: [
        { name: 'Nuwara Eliya and Ella', detail: 'Misty hillside tea-estate spas, valley-view yoga decks, and antioxidant Ceylon green-tea wraps.' },
        { name: 'Galle, Unawatuna and Weligama', detail: 'Intimate oceanfront yoga shalas, sunset sound healing, and barefoot villa spa pavilions.' },
        { name: 'Bentota and Beruwala', detail: 'River-and-sea luxury resort spas blending native jasmine, lemongrass, and sandalwood botanicals with modern bodywork.' },
        { name: 'Colombo', detail: 'Refined architectural urban sanctuaries ideal for smoothing out jet lag on arrival or before a late-night flight home.' }
      ],
      highlights: [
        'Restorative 90-minute arrival massage in Colombo or Negombo to reset your clock after an overnight flight.',
        'Private sunrise yoga, meditation, or Tibetan sound-healing sessions overlooking Ella Gap or southern palm groves.',
        'Botanical Ceylon tea, roasted coffee, cinnamon, and jasmine body scrubs in quiet estate treatment suites.',
        "Couples' twilight spa rituals with warm floral baths inside boutique coastal villas."
      ],
      localTip: 'Book your first spa session on Day 1 after landing or the afternoon immediately following your Sigiriya or Horton Plains climb. Scheduling recovery on active transit days transforms a classic sightseeing loop into a genuinely luxurious holiday.',
      arranges: [
        'Priority bookings at vetted boutique hotel and tea-estate spas (never unverified roadside parlors).',
        'Private certified yoga, mindfulness, or sound-healing teachers arranged at your villa or lodge.',
        'Thoughtful daily pacing with generous unscheduled afternoons so wellness never feels squeezed between sights.',
        'Special honeymoon and anniversary touches such as sunset floral baths and private herbal tea service.'
      ],
      pairsDestinations: ['bentota', 'unawatuna', 'ella', 'nuwara-eliya', 'galle', 'colombo'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like to include boutique spa and yoga stops in my Sri Lanka itinerary.",
      relatedIds: ['ayurveda', 'rejuvenating-sri-lanka', 'sun-and-beach']
    },
    {
      id: 'eco-tourism',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Eco Tourism',
      headline: 'Eco Tourism',
      subTagline: 'Low-impact rainforest immersion, ethical wildlife tracking, and living village hospitality.',
      description: 'UNESCO virgin rainforest walks in Sinharaja, cloud-forest treks in Knuckles, ethical non-crowding wildlife safaris, and community-led lagoon and village immersions.',
      overview: [
        "Ranked among the world's richest biodiversity hotspots, Sri Lanka shelters extraordinary endemic life inside surprisingly intimate wildernesses. Within Sinharaja's UNESCO virgin rainforest, mixed-species flocks of Sri Lanka Blue Magpies and Red-faced Malkohas flash beneath towering dipterocarp canopies; further north, wild elephants gather by the hundreds along Minneriya's receding dry-season waters while elusive leopards pad quietly around Wilpattu's natural forest lakes.",
        'Ceylon Voyage treats wildlife and rural communities with deep respect. We partner exclusively with naturalist trackers, eco-certified lodges, and safari jeep drivers who hold back from crowds — and we uphold a firm no-elephant-riding, observation-only conservation code across every itinerary.'
      ],
      categories: ['nature', 'adventure'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '1–3 Days',
      durationNote: 'Per eco-region',
      bestTime: 'Year-round (Minneriya Jul–Oct)',
      bestTimeDetail: 'Sinharaja and Knuckles driest Jan–Apr and Aug–Sep · Minneriya Elephant Gathering Jul–Oct · Wilpattu Feb–Oct (peaks May–Sep) · Bundala migratory birds Sep–Mar · Yala Feb–Jul (Block 1 closes briefly Sep/Oct)',
      pace: 'Easy (private 4×4 safaris, mangrove boats) to Moderate (rainforest and Knuckles foot trails) · Nature Lovers, Birdwatchers, Wildlife Photographers, Eco-Conscious Families',
      privateFormat: 'Licensed naturalist trackers, ethical private 4×4 jeeps and direct community hosts',
      image: 'assets/images/what-to-do/eco-tourism.webp',
      locations: [
        { name: 'Sinharaja Forest Reserve', detail: "UNESCO World Heritage lowland rainforest harboring over 95% of Sri Lanka's endemic bird species." },
        { name: 'Knuckles Mountain Range', detail: 'UNESCO cloud-forest peaks, remote terraced rice hamlets, rare amphibians, and misty waterfalls.' },
        { name: 'Wilpattu, Minneriya and Bundala National Parks', detail: 'Tranquil willu lake leopard territory in Wilpattu, the dry-season Minneriya Gathering, and Ramsar wetland birding in Bundala.' },
        { name: 'Horton Plains and Bentota/Muthurajawela Mangroves', detail: 'High-altitude montane cloud plateau and lush coastal mangrove waterways.' }
      ],
      highlights: [
        "Guided dawn foot-trails through Sinharaja's primary canopy alongside a seasoned local ornithologist and tracker.",
        'Private ethical 4×4 jeep safaris in Wilpattu, Minneriya, or Yala with drivers who avoid jeep-crowding and respect wildlife distance rules.',
        'Traditional village immersion near Sigiriya: quiet lake catamaran crossing, chenna farm walk, and wood-fired clay-pot home lunch.',
        'Mangrove kayaking and observation-only sea-turtle conservation education (strictly avoiding commercial hatchling-handling tanks).'
      ],
      localTip: 'In Sinharaja Rainforest, wear lightweight long trousers and pull on leech socks (readily supplied by your local guide) alongside binoculars — endemic mixed feeding flocks sweep briskly through the mid-canopy. Everywhere on the island, decline elephant rides and "touch-the-baby-turtle" tanks in favor of wild, respectful observation.',
      arranges: [
        'Accredited local naturalists and wildlife trackers matched to birding, photography, or family curiosity.',
        'Vetted private safari jeep drivers committed to park speed limits, quiet engines, and zero animal harassment.',
        'Eco-conscious rainforest lodges and direct-to-family village partnerships where tourism revenue stays local.',
        "Ethical wildlife briefing and seasonal park selection (e.g., routing smoothly around Yala's brief Sep/Oct closure)."
      ],
      pairsDestinations: ['sinharaja', 'knuckles-range', 'wilpattu', 'minneriya', 'bundala', 'horton-plains', 'yala'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love to plan ethical wildlife safaris and rainforest walks in Sri Lanka (Eco Tourism).",
      relatedIds: ['untamed-sri-lanka', 'adventure-and-sports', 'northern-sri-lanka']
    },
    {
      id: 'shopping',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Shopping',
      headline: 'Shopping',
      subTagline: 'Contemporary Colombo design, Galle Fort ateliers, and pure Lion-Logo Ceylon tea — strictly on your terms.',
      description: 'Contemporary Sri Lankan design houses, Barefoot handloom textiles, Galle Fort linen ateliers, historic Pettah lanes, and Lion-Logo single-estate Ceylon tea — zero forced detours.',
      overview: [
        "Shopping in Sri Lanka is a delight when you know where island designers and growers truly shine. Skip the anonymous roadside souvenir warehouses and spend an unhurried afternoon discovering Colombo's celebrated Barefoot handwoven cottons, Paradise Road's tropical homeware, the Good Market's ethical local makers, or Galle Fort's independent linen, leather, and architecture bookshops.",
        'Because Ceylon Voyage upholds a strict Zero Forced Shop Detours Guarantee, we never steer you into commission showrooms. You browse only the fixed-price boutiques, vibrant markets, and estate tea shops you choose, with your chauffeur waiting calmly outside to stow every parcel safely in the car.'
      ],
      categories: ['culture'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: 'Half Day (3–4 Hours)',
      durationNote: 'Best scheduled on your final 1–2 days in Colombo or Galle Fort',
      bestTime: 'Year-round',
      bestTimeDetail: 'Year-round (Colombo and Kandy boutiques operate in any weather; Galle Fort cobblestone strolling is sunniest Nov–Apr)',
      pace: 'Easy · Design Lovers, Couples, Families, Final-Day Gift Shoppers',
      privateFormat: '100% guest-led stops · Zero commission detours · Secure private vehicle storage',
      image: 'assets/images/what-to-do/shopping.webp',
      locations: [
        { name: 'Colombo', detail: "Barefoot Gallery handlooms, Paradise Road homeware, Dutch Hospital Shopping Precinct, Good Market ethical collectives, and Pettah's atmospheric spice bazaar." },
        { name: 'Galle Fort', detail: 'Independent tropical linen boutiques, contemporary Sri Lankan art galleries, fine photography books, and artisanal ateliers along Pedlar and Church Streets.' },
        { name: 'Kandy', detail: 'The bustling Municipal Central Market for whole spices and fresh produce, plus Kandyan Arts Association heritage pieces.' },
        { name: 'Nuwara Eliya and Hatton', detail: 'Direct working tea-estate shops offering fresh, unblended Silver Tips, Golden Tips, and single-origin BOPF teas.' }
      ],
      highlights: [
        "Browsing vividly dyed handloom saris, resort wear, and woven table linens at Colombo's iconic Barefoot courtyard.",
        'Sampling rare Silver Tips white tea and single-estate black teas directly at highland factory tasting counters.',
        "Exploring Pettah's historic spice, textile, and brass lanes with a local insider who knows its tucked-away corners.",
        "Wandering Galle Fort's boutique-lined streets for handmade leather sandals, tropical art prints, and resort linen."
      ],
      localTip: 'Save major shopping for your final one or two days in Colombo or Galle Fort so you are not repacking parcels across five hotels. When buying tea, look for the official Ceylon Tea Lion Logo on the tin or pouch — it certifies 100% pure Sri Lankan origin packed right on the island.',
      arranges: [
        'Strict Zero Forced Shop Detours Guarantee — zero unrequested showroom stops, ever.',
        'Honest insider recommendations for fixed-price contemporary boutiques, ethical craft collectives, and direct estate tea shops.',
        'Dedicated private vehicle waiting nearby so you can stroll light-handed and keep purchases cool and secure.',
        'Optional guided Pettah or Kandy Central Market walk for curious travelers wanting lively local context.'
      ],
      pairsDestinations: ['colombo', 'galle', 'kandy', 'nuwara-eliya'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love to add curated Colombo or Galle Fort boutique shopping to my final travel days.",
      relatedIds: ['tourist-shops', 'buy-gemstone', 'spice-gardens']
    },
    {
      id: 'night-life',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Night Life',
      headline: 'Night Life',
      subTagline: 'Colombo oceanfront rooftops, barefoot coastal sundowners, and torchlit cultural evenings.',
      description: 'Indian Ocean rooftop cocktail lounges in Colombo, barefoot candlelit beach bars on the south and east coasts, and atmospheric Kandyan fire-and-drum recitals.',
      overview: [
        'Sri Lanka after dark moves to an easy, tropical cadence. In Colombo, stylish rooftop lounges pour botanical Ceylon arrack cocktails against sweeping Indian Ocean skylines, while heritage courtyards like the Dutch Hospital buzz with live acoustic music and late dining. Down on the coast, evenings soften into fairy-lit seafood grills in the sand, barefoot beach bars, and salt-air acoustic sets.',
        'Up in Kandy and inside Galle Fort, nightlife takes an intimate cultural turn — Kandyan fire-walking and traditional drum showcases at dusk, followed by quiet candlelit courtyard wine bars. With your private chauffeur handling safe late-evening pickups, you can linger effortlessly without negotiating late-night transport.'
      ],
      categories: ['culture', 'beaches'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: 'Evening (2–4 Hours)',
      durationNote: 'From sunset rooftops to Kandyan cultural recitals',
      bestTime: 'Year-round (Beach coast seasonal)',
      bestTimeDetail: 'Year-round in Colombo, Kandy and Galle Fort; South Coast beach lounges peak Nov–Apr; East Coast (Arugam Bay) peaks May–Sep. Note: Monthly Poya (Full Moon) days are nationwide dry days',
      pace: 'Easy / Social · Couples, Solo Travelers, Friends, Young Adults',
      privateFormat: 'Curated venue reservations + safe door-to-door private chauffeur pickup',
      image: 'assets/images/what-to-do/night-life.webp',
      locations: [
        { name: 'Colombo', detail: 'Skyline rooftop cocktail bars overlooking Galle Face, live jazz and acoustic rooms, and vibrant Dutch Hospital courtyard dining.' },
        { name: 'Unawatuna, Hikkaduwa, Weligama and Mirissa', detail: 'Candlelit beachfront seafood barbecues, sunset cocktail lounges, and mellow seasonal DJ sets.' },
        { name: 'Arugam Bay', detail: 'Relaxed east-coast surf-town evening cafés, barefoot beach bonfires, and warm Indian Ocean nights (May–Sep).' },
        { name: 'Kandy and Galle Fort', detail: "Early-evening Kandyan dance and fire-walking showcases in Kandy; refined courtyard wine bars inside Galle Fort's lantern-lit lanes." }
      ],
      highlights: [
        'Sipping small-batch Ceylon arrack or passionfruit cocktails on a Colombo ocean-view rooftop at sunset.',
        'Barefoot beachside seafood dining under warm string lights along Unawatuna, Weligama, or Mirissa.',
        'Experiencing traditional Kandyan drumming, acrobatics, and fire-walking during an early-evening cultural recital.',
        "Post-dinner strolling along Galle Fort's breezy coral-stone ramparts followed by an intimate courtyard nightcap."
      ],
      localTip: "Always check Sri Lanka's monthly Poya (Full Moon) calendar before planning a celebratory toast — alcohol sales pause nationwide on Poya days. Even without cocktails, Poya nights are uniquely atmospheric with illuminated white stupas, temple lanterns, and relaxed coastal dining.",
      arranges: [
        'Curated rooftop, wine-bar, and beachfront lounge reservations matched to your vibe (quiet romantic vs. lively acoustic).',
        'Reliable late-evening private chauffeur drop-off and pickup so you never haggle over late tuk-tuks.',
        "Good seating arranged in advance for Kandy's traditional evening cultural performance.",
        'Poya-calendar awareness built straight into your day-by-day route plan.'
      ],
      pairsDestinations: ['colombo', 'unawatuna', 'hikkaduwa', 'weligama', 'arugam-bay', 'kandy', 'galle'],
      regionalMentions: ['Mirissa'],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like evening dining, rooftop, or cultural-show recommendations for my Sri Lanka trip.",
      relatedIds: ['dining', 'sun-and-beach', 'eating-places']
    },
    {
      id: 'buy-gemstone',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Buy Gemstone',
      headline: 'Ceylon Sapphires and Gem Heritage',
      subTagline: 'Traditional Ratnapura gem pits, master stone-cutters, and independent NGJA verification — zero pressure.',
      description: 'Explore Ratnadweepa ("Island of Gems") through working Ratnapura alluvial pits, master lapidary craft, and transparent NGJA-certified Ceylon sapphires with zero sales pressure.',
      overview: [
        "Long before Marco Polo praised its jewels, Sri Lanka was known as Ratnadweepa — the Island of Gems. Beneath Ratnapura's emerald valleys lie ancient alluvial gravel beds (illam) yielding velvety cornflower-blue Ceylon sapphires, rare lotus-blush Padparadscha sapphires, luminous moonstones, spinels, and garnets, still mined using low-impact small-scale methods.",
        'For curious travelers or couples seeking a meaningful heirloom, the difference between a memorable experience and a tourist trap comes down to transparency. Ceylon Voyage arranges strictly optional, zero-commission visits to genuine working pits, master lapidaries, and reputable NGJA-licensed jewellers — with independent laboratory testing always available before you decide.'
      ],
      categories: ['culture'],
      seasons: ['all', 'nov-apr'],
      duration: '2–4 Hours',
      durationNote: 'Half Day if combining a Ratnapura gem pit, lapidary studio and NGJA lab',
      bestTime: 'Year-round (Ratnapura mines driest Jan–Apr)',
      bestTimeDetail: 'Year-round (Ratnapura outdoor alluvial gem-pit visits are driest Jan–Apr; heavy May–Sep rains can temporarily flood working pits)',
      pace: 'Easy · Engagement/Anniversary Couples, Collectors, Heritage-Curious Travelers',
      privateFormat: 'Strictly optional, zero-commission educational visit + independent NGJA lab access',
      image: 'assets/images/what-to-do/buy-gemstone.webp',
      locations: [
        { name: 'Ratnapura ("City of Gems")', detail: 'Traditional alluvial gem pits (illam gravel washing in woven goyiya baskets), International Gem Tower, and the National Gem and Jewellery Authority (NGJA) Testing Lab.' },
        { name: 'Beruwala', detail: 'Historic coastal trading quarter ("China Fort" morning gem market) famed for rough and cut sapphires and spinels.' },
        { name: 'Galle Fort', detail: 'Established heritage boutique jewellers hand-setting certified blue sapphires, Padparadscha sapphires, and local Meetiyagoda moonstones.' },
        { name: 'Colombo', detail: 'Long-standing licensed gem houses and NGJA headquarters verification services.' }
      ],
      highlights: [
        'Visiting a genuine small-scale Ratnapura gem pit to watch miners rinse sparkling gravel in hand-woven rattan baskets.',
        'Observing a master cutter hand-facet raw corundum on a traditional hanapora lapidary wheel.',
        'Learning how experts assess natural unheated Ceylon Blue, Padparadscha, and Star sapphires in natural light.',
        'Verifying any chosen gemstone independently at the government NGJA Gem Testing Laboratory with official export documentation.'
      ],
      localTip: 'Never buy high-value gemstones on a street tout’s "export discount" pitch, and always view color in natural daylight rather than harsh showroom spotlights. Insist on independent NGJA (National Gem and Jewellery Authority), GIA, or Gubelin certification confirming whether a stone is natural, unheated, or heat-treated — alongside an official export receipt.',
      arranges: [
        '100% Optional and Zero-Commission Guarantee — we never push gem visits or take hidden showroom cuts.',
        'Authentic educational access to working Ratnapura mines and master cutters rather than staged tourist showrooms.',
        'Direct private chauffeur transport to the independent NGJA Testing Lab in Ratnapura or Colombo if you choose to certify a purchase.',
        'Vetted introductions to reputable Galle Fort and Colombo heritage jewellers only upon your explicit request.'
      ],
      pairsDestinations: ['ratnapura', 'beruwala', 'galle', 'colombo'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like to arrange a zero-pressure Ratnapura gem heritage visit or NGJA-certified sapphire stop.",
      relatedIds: ['shopping', 'tourist-shops', 'sri-lankan-heritage']
    },
    {
      id: 'dining',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Dining',
      headline: 'Fine and Authentic Sri Lankan Dining',
      subTagline: 'Ancestral clay-pot curries, coastal lagoon crab, and private home-hosted Sri Lankan kitchens.',
      description: 'Ancestral clay-pot rice and curry feasts, celebrated Colombo and Galle Fort dining rooms, Negombo and Jaffna lagoon crab, and private family-hosted cooking classes.',
      overview: [
        "Sri Lankan cuisine tells the island's story in freshly scraped coconut, roasted curry leaves, wild tamarind, and single-origin cinnamon. At its best, a seated meal unfolds slowly — an heirloom midday spread of tender young jackfruit (polos), creamy lentil dhal, tempered gotukola greens, and ruby-red pol sambol simmered over wood fire, or a candlelit table in Colombo or Galle Fort serving Dutch-Burgher lamprais and sweet lagoon mud crab.",
        "Distinct from quick street snacks, our curated dining experiences connect you with Sri Lanka's finest chefs and warm village home cooks — tailoring every table cleanly to vegan, vegetarian, gluten-free, halal, or gentle-spice preferences without ever losing authentic soul."
      ],
      categories: ['culture', 'beaches'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '2–3 Hours',
      durationNote: 'Per curated meal or private market-to-table cooking class',
      bestTime: 'Year-round',
      bestTimeDetail: 'Year-round (Seated dining and home cooking run daily; peak fresh seafood aligns with calm coast seasons)',
      pace: 'Easy · Foodies, Couples, Families, Vegetarians and Vegans (rich in coconut-milk plant-based curries)',
      privateFormat: 'Curated restaurant reservations and vetted family-hosted private cooking lessons',
      image: 'assets/images/what-to-do/dining.webp',
      locations: [
        { name: 'Colombo', detail: 'Contemporary Sri Lankan fine dining, celebrated lagoon-crab institutions, heritage colonial dining rooms, and Pettah food-heritage walks.' },
        { name: 'Galle Fort and South Coast', detail: 'Atmospheric courtyard bistros serving banana-leaf Dutch-Burgher lamprais, catch-of-the-day seafood, and artisan tropical desserts.' },
        { name: 'Kandy and Ella', detail: 'Private rural home-hosted clay-pot cooking classes using market-picked heirloom vegetables, fresh coconut milk, and hand-ground spices.' },
        { name: 'Jaffna', detail: 'Distinct Northern Tamil gastronomy — thick Jaffna kool seafood broth, aromatic Jaffna crab curry, and smoky palmyra-jaggery sweets.' }
      ],
      highlights: [
        'Savoring an authentic multi-dish clay-pot Rice and Curry lunch (polos jackfruit, tempered dhal, cashew curry, crisp papadam, and pol sambol).',
        'Tasting traditional Dutch-Burgher Lamprais baked slowly inside aromatic banana leaves in Galle Fort or Colombo.',
        'Dining on freshly prepared Negombo lagoon mud crab or fiery northern Jaffna crab curry.',
        'Joining a local family in Kandy or Ella to visit a morning produce market and cook five traditional curries in earthen clay pots.'
      ],
      localTip: 'Traditional Sri Lankan rice and curry is at its absolute peak at lunchtime (12:00–2:30 PM) when every curry has just come off the clay stove; evenings are naturally reserved for crisp bowl-shaped hoppers (appa), string hoppers, and coastal seafood grills. Ask for "local spice on the side" if you want full island depth with gentle heat.',
      arranges: [
        'Advance reservations at sought-after Colombo, Galle Fort, and boutique estate dining rooms.',
        'Genuine family-hosted private cooking sessions (never mass-market coach buffet halls).',
        'Thoughtful dietary coordination across your full trip (vegan, vegetarian, gluten-free, halal, nut-free, or child-friendly).',
        'Private chauffeur drop-off and pickup for relaxed evening dinners.'
      ],
      pairsDestinations: ['colombo', 'galle', 'negombo', 'kandy', 'ella', 'jaffna'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love to include private cooking classes and fine Sri Lankan dining in my itinerary.",
      relatedIds: ['eating-places', 'spice-gardens', 'night-life']
    },
    {
      id: 'tourist-shops',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Tourist Shops',
      headline: 'Artisan Crafts, Batik and Heritage Keepsakes',
      subTagline: 'Living family craft studios and fair-trade collectives — zero highway souvenir traps.',
      description: 'Meet living Sri Lankan master artisans — Ambalangoda wooden mask carvers, hand-painted wax-batik studios, Beeralu bobbin-lace weavers, and fair-trade craft collectives.',
      overview: [
        "Skip the crowded highway souvenir emporiums and step instead into the quiet workshops where Sri Lanka's craft lineages actually live. Along the southwest coast in Ambalangoda, master carvers still chisel lightweight kaduru wood into expressive Kolam and Raksha dance masks; in Matale and Kandy's foothills, families hand-draw molten wax onto silk and cotton for true multi-dye batik; and along Weligama's verandahs, coastal women weave intricate Portuguese-era Beeralu bobbin lace by hand.",
        'Every workshop visit arranged by Ceylon Voyage is strictly educational and obligation-free — giving families and design lovers a chance to meet real makers and ensure any keepsake supports artisans directly.'
      ],
      categories: ['culture'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '1–2 Hours',
      durationNote: 'An easy 45-minute to 2-hour cultural stop en route',
      bestTime: 'Year-round',
      bestTimeDetail: 'Year-round (All workshops, museums, and craft studios are sheltered indoors)',
      pace: 'Easy · Families with Children (mask painting and batik demos), Craft Enthusiasts, Thoughtful Gift Buyers',
      privateFormat: 'Direct introductions to authentic family workshops · Zero commission or obligation to buy',
      image: 'assets/images/what-to-do/tourist-shops.webp',
      locations: [
        { name: 'Ambalangoda (near Hikkaduwa and Bentota)', detail: 'Traditional Kolam and Raksha wooden mask-carving workshops and heritage mask museums.' },
        { name: 'Kandy and Matale', detail: 'Genuine hand-drawn wax-resist batik studios, Kandyan brassware smithies, lacquerware (laksha), and handloom weaving villages.' },
        { name: 'Galle and Weligama', detail: 'Centuries-old Beeralu pillow-lace weavers and curated craft galleries within Galle Fort.' },
        { name: 'Colombo and Pinnawala', detail: 'State-backed fair-trade craft collectives (Laksala), contemporary ceramic studios, and innovative elephant-dung eco-paper workshops.' }
      ],
      highlights: [
        'Watching a master woodcarver shape and hand-paint a traditional Raksha mask from pale kaduru wood in Ambalangoda.',
        'Seeing authentic multi-bath wax-resist batik cloth drawn and dyed by hand in a quiet family workshop.',
        "Observing coastal artisans click wooden bobbins rapidly to form delicate Beeralu lace along Galle's southern coast.",
        'Discovering sustainable hand-pressed elephant-dung paper notebooks near Pinnawala and fair-trade Kandyan brassware.'
      ],
      localTip: 'Genuine hand-painted Sri Lankan batik displays the exact same rich color saturation on both the front and reverse sides of the cloth — cheap screen-printed imports look pale and faded on the back. Buying straight from family studios or fixed-price fair-trade collectives keeps craft income with the makers.',
      arranges: [
        'Zero Highway Mega-Showroom Stops — we introduce you only to vetted family studios and fair-trade collectives you express interest in.',
        'Optional short hands-on craft demonstrations (mask painting or simple batik waxing) that children genuinely love.',
        'Complete freedom to browse, learn, and walk away with zero sales pressure.',
        'Safe packing tips and cool vehicle storage for delicate wooden masks or ceramics until your flight home.'
      ],
      pairsDestinations: ['kandy', 'galle', 'hikkaduwa', 'pinnawala', 'colombo'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love to visit authentic Sri Lankan mask, batik, or lace artisan workshops without tourist traps.",
      relatedIds: ['shopping', 'buy-gemstone', 'spice-gardens']
    },
    {
      id: 'spice-gardens',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Spice Gardens',
      headline: 'Spice Gardens',
      subTagline: 'True Ceylon cinnamon, climbing pepper vines, and fragrant botanical estates — free of hard-sell pitches.',
      description: 'Walk shaded botanical estates of true Ceylon cinnamon, green cardamom, black pepper, nutmeg, and vanilla — hosted by honest growers with zero hard-sell pitches.',
      overview: [
        'For over two millennia, Arab dhows, Portuguese caravels, and Dutch merchant fleets crossed oceans for one island treasure: true Ceylon cinnamon (Cinnamomum verum). Stepping beneath the dappled shade of a genuine working spice grove reveals how everyday kitchen aromas actually grow — green cardamom pods clustering at ground level, emerald vanilla orchids climbing forest trunks, crimson mace netting nutmeg seeds, and fragrant clove buds drying in the sun.',
        "Unfortunately, many travelers dread Sri Lanka's highway \"free tour\" spice gardens due to pushy herbal-cream sales. Ceylon Voyage takes you strictly to authentic southern cinnamon estates, vetted family groves, or Kandy's royal botanical spice collection — pure botanical discovery with zero pressure."
      ],
      categories: ['nature', 'wellness'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '1–2 Hours',
      durationNote: 'A fragrant, relaxed pause between Kandy, Sigiriya, or Galle',
      bestTime: 'Year-round (Cinnamon peeling May–Aug and Nov–Jan)',
      bestTimeDetail: 'Year-round (Lush in all seasons; traditional cinnamon-bark peeling peaks May–Aug and Nov–Jan)',
      pace: 'Very Easy · Food Lovers, Families, Couples, Seniors',
      privateFormat: 'Vetted family cinnamon and spice estates only · Strict zero commission-trap guarantee',
      image: 'assets/images/what-to-do/spice-gardens.webp',
      locations: [
        { name: 'Southern Cinnamon Estates (Koggala, Bentota and Galle Hinterland)', detail: 'Genuine multi-generation family farms demonstrating delicate true Ceylon cinnamon peeling.' },
        { name: 'Matale and Kandy Foothills', detail: 'Historic wet-zone spice valleys lush with climbing black pepper, cacao pods, nutmeg, cloves, and cardamom.' },
        { name: 'Mawanella (Colombo–Kandy Route)', detail: 'Shaded foothill groves ideal for a quiet leg-stretch en route to the central hills.' },
        { name: 'Peradeniya Royal Botanical Gardens (Kandy)', detail: 'Historic Spice Garden collection inside 147 acres of royal parkland — 100% educational, zero sales desk.' }
      ],
      highlights: [
        'Watching a skilled southern cinnamon peeler strip paper-thin inner bark and roll delicate multi-layered quills by hand.',
        'Crushing fresh curry leaves, wild cardamom, cacao beans, and green peppercorns straight from the vine.',
        'Sipping freshly brewed spiced Ceylon tea infused with ginger, lemongrass, and sweet true cinnamon.',
        'Learning the culinary difference between delicate, sweet Ceylon cinnamon and pungent imported cassia.'
      ],
      localTip: 'Be wary of highway spice gardens around Matale offering "free guided tours" that end in high-pressure pitches for overpriced herbal balms. Ask instead for a working southern cinnamon estate or Peradeniya’s Botanical Spice Garden — and remember true Ceylon cinnamon rolls like a thin, fragile cigar of many layers, never a single thick hard curl.',
      arranges: [
        'Zero Commission-Trap Spice Gardens — we route strictly to honest working family estates and botanical collections.',
        'Authentic live cinnamon-peeling demonstrations along the southern coast near Galle or Bentota.',
        'Seamless inclusion on your private drive between Kandy, Dambulla, or the South Coast with no detours out of your way.',
        'Clear advice on sealing whole spices cleanly for international customs upon flying home.'
      ],
      pairsDestinations: ['kandy', 'galle', 'bentota', 'dambulla'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love to visit an authentic Ceylon cinnamon or spice estate without tourist sales pressure.",
      relatedIds: ['dining', 'ayurveda', 'tourist-shops']
    },
    {
      id: 'eating-places',
      section: 'experience',
      collectionLabel: 'Activities',
      title: 'Eating Places',
      headline: 'Local Eateries, Street Food and Tea Stops',
      subTagline: 'Roadside king coconuts, sizzling kottu roti, warm clay-oven hoppers, and misty highland tea verandas.',
      description: 'Everyday Sri Lankan road-trip flavor — crisp Galle Face isso wade, warm egg hoppers, rhythmic kottu roti, roadside king coconuts, and misty highland tea rooms.',
      overview: [
        "While fine dining reveals Sri Lanka's polish, the island's true heartbeat lives along its roadsides and breezy seafronts. Picture stopping beside a hill-country bend for freshly hacked golden king coconut (thambili), hearing the hypnotic metallic clatter of kottu roti chopped hot on an iron griddle at dusk, peeling crisp lace-edged egg hoppers off a curved pan, or spooning velvety clay-pot buffalo curd drenched in dark kithul palm treacle.",
        'Many travelers hesitate to try street food or rural bath kade rice-and-curry spots on their own. With a local Ceylon Voyage chauffeur-guide acting as your personal food scout, you pull into spotless, bustling neighborhood favorites cherished by Sri Lankan families — never empty coach buffet halls.'
      ],
      categories: ['culture', 'beaches'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      duration: '45 Mins – 2 Hours',
      durationNote: 'Organic tastings woven seamlessly into daily drives',
      bestTime: 'Year-round',
      bestTimeDetail: 'Year-round (Seasonal fruit highlights: sweet mangoes and rambutan May–Aug; king coconut, hoppers and buffalo curd year-round)',
      pace: 'Easy · Curious Foodies, Families, Budget-Savvy and Luxury Travelers Alike',
      privateFormat: 'Chauffeur-vetted spotless local eateries, tea verandas and street-snack walks',
      image: 'assets/images/what-to-do/eating-places.webp',
      locations: [
        { name: 'Colombo (Galle Face Green and Pettah)', detail: 'Sunset oceanfront isso wade (crispy spiced lentil fritters topped with prawns), sizzling kottu, and cool wood-apple juice.' },
        { name: 'Hill Country Tea Rooms (Nuwara Eliya, Ramboda and Ella)', detail: 'Mist-view estate verandas serving single-origin Ceylon tea, warm coconut pol roti with lunu miris, and highland strawberries.' },
        { name: 'Highway and Village Bath Kade (Rice and Curry Kitchens)', detail: 'Spotless, high-turnover local lunch rooms serving fresh banana-leaf rice and curry between Sigiriya, Kandy, and Yala.' },
        { name: 'Coastal Bakeries and Fruit Stalls (South and East Coasts)', detail: 'Wood-fired roast paan bread, golden thambili king coconuts, and earthen pots of southern buffalo curd with kithul treacle.' }
      ],
      highlights: [
        'Sipping chilled golden thambili (king coconut) opened fresh beside emerald rice paddies or hill passes.',
        'Watching rhythmic iron-blade kottu roti prepared to order — customizable from mild vegetarian to fiery chicken or cheese.',
        'Sampling lacy, soft-centered egg hoppers with caramelized seeni sambol as evening falls.',
        'Ending a southern drive with thick clay-pot buffalo curd poured generously with wild kithul palm treacle.'
      ],
      localTip: 'Look for busy local eateries full of Sri Lankan families around 12:30 PM — high turnover means every pot of curry is freshly cooked and safe, whereas quiet roadside "tourist buffet" halls often keep trays lukewarm for hours. Pair street tastings with sealed bottled or filtered water from your car.',
      arranges: [
        'Your chauffeur-guide serves as a trusted local food scout, recommending only clean, tried-and-tested neighborhood eateries and estate tea rooms.',
        'Complete freedom from commission tourist-buffet lunches — you choose whether today calls for a roadside pol roti or a white-tablecloth veranda.',
        'Careful spice calibration and hygiene awareness for families with young children or sensitive stomachs.',
        'Chilled bottled water stocked daily inside your private vehicle.'
      ],
      pairsDestinations: ['colombo', 'ella', 'nuwara-eliya', 'kandy', 'negombo', 'galle'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love our chauffeur-guide to include authentic local eateries, tea stops, and safe street food along our route.",
      relatedIds: ['dining', 'things-to-see', 'spice-gardens']
    },

    /* ======================================================================
       COLLECTION C: SUGGESTED ITINERARIES (7 ITEMS — ALL WITH DAYS BADGES)
       ====================================================================== */
    {
      id: 'suggested-itineraries',
      section: 'itinerary',
      collectionLabel: 'Suggested Itineraries',
      title: 'Suggested Itineraries',
      headline: 'How to Shape Your Sri Lanka Loop',
      subTagline: 'Realistic driving times, two-night rhythms, and dual-monsoon routing tailored from scratch.',
      description: 'Not sure how to stitch Sri Lanka together? Explore how we pace 5-, 7-, 10-, and 14-day private loops around real driving times and alternating coastal sunshine.',
      overview: [
        'Sri Lanka looks compact on a map, yet winding highland passes and rich regional contrasts reward thoughtful pacing over rushed mileage. Trying to squeeze ten cities into seven days leaves you watching the island through a windshield; giving each region two unhurried nights turns transit into quiet pleasure — ancient brick capitals in the north-central plains, cool tea bungalows in the clouds, wildlife tracks in the south-east, and calm ocean sands to close.',
        'Use this guide as your blueprint — or start from any of our six thematic routes below. Every Ceylon Voyage itinerary is 100% private, adaptable to 3★ boutique, 4★ heritage, 5★ luxury, or Chauffeur and Vehicle Only, and built around your exact travel month.'
      ],
      categories: ['nature', 'culture', 'beaches', 'adventure', 'wellness'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      days: '4–14+ days',
      duration: '4–18 Days',
      durationNote: 'Sweet spot for first-timers: 7–10 Days; slow discovery: 12–14+ Days',
      bestTime: 'Year-round (Dual-monsoon smart)',
      bestTimeDetail: 'Year-round — South and West Coasts shine Nov–Apr; East Coast and Cultural Triangle shine May–Sep; Oct shoulder pairs inland heritage with flexible coastal stays',
      pace: 'Fully Customizable (Relaxed / Balanced / Explorer) · Couples, Families, Solo Travelers, Honeymooners, Multi-Gen Groups',
      privateFormat: '100% private AC vehicle, licensed chauffeur-guide and free unlimited route revisions',
      image: 'assets/images/what-to-do/suggested-itineraries.webp',
      itineraryTitle: 'Core Island Loop Blueprints (Realistic Pacing)',
      itineraryFlow: [
        { day: '4–6 Days · Essentials Escape', detail: 'CMB Airport → Sigiriya and Dambulla (2 nights) → Kandy (1 night) → Nuwara Eliya or Bentota/Galle (2 nights) → CMB (Avg. drive: 2.5–3.5 hrs on transit days).' },
        { day: '7–9 Days · Classic Island Loop', detail: 'Sigiriya (2 nights) → Kandy (1–2 nights) → Nuwara Eliya / Ella via scenic train (2 nights) → Yala or Udawalawe (1 night) → Galle / South Coast (2 nights, Nov–Apr) or Trincomalee / Pasikudah (May–Sep).' },
        { day: '10–14 Days · Complete / Slow Ceylon', detail: 'Adds uncrowded Wilpattu, virgin Sinharaja Rainforest, Anuradhapura and Polonnaruwa, extended beach days, or a seamless 90-minute Maldives twin-centre extension.' },
        { day: 'Chauffeur and Vehicle Only Option', detail: 'Already booked your dream villas? Hire our private AC vehicle and licensed local host to handle every highway, train drop-off, and safari transfer seamlessly.' }
      ],
      highlights: [
        'Unhurried 2-night anchor stays in key regions so you spend less time packing and more time exploring.',
        'Seamless inclusion of the Nanu Oya–Ella scenic highland train while your chauffeur transfers your luggage ahead.',
        'Transparent itemized quotes across Budget Boutique (3★), Comfort Heritage (4★), Luxury Villas (5★), or Vehicle-Only tiers.',
        'Weather-smart coast routing that guarantees calm seas whether you visit in January or August.'
      ],
      localTip: 'Because scenic hill-country roads wind past tea terraces and villages at 35–45 km/h, aim for 2.5 to 4 hours maximum driving on transit days and resist changing hotels every single night. Anchor in 3–4 well-placed bases and let Sri Lanka breathe around you.',
      arranges: [
        'Free custom day-by-day route draft matched to your flight arrival/departure, travel month, and favorite experiences.',
        'Dedicated private AC Sedan, SUV, Toyota KDH High-Roof Van, or Mini Coach with a licensed English-speaking chauffeur-guide.',
        'Zero deposit required to design and refine your itinerary until every stop feels right.',
        '24/7 direct Colombo desk support from airport welcome through departure.'
      ],
      pairsDestinations: ['sigiriya', 'kandy', 'ella', 'yala', 'galle', 'trincomalee'],
      regionalMentions: ['Udawalawe'],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like help designing a custom private Sri Lanka itinerary around my travel dates.",
      relatedIds: ['untamed-sri-lanka', 'heritage-sri-lanka', 'pristine-sri-lanka']
    },
    {
      id: 'untamed-sri-lanka',
      section: 'itinerary',
      collectionLabel: 'Suggested Itineraries',
      title: 'Untamed Sri Lanka',
      headline: 'Untamed Sri Lanka',
      subTagline: 'Cloud forests, virgin lowland rainforest, wild elephant plains, and coastal leopard country.',
      description: "Sri Lanka's grand biodiversity circuit — cloud-forest walks across Horton Plains, UNESCO virgin rainforest birding in Sinharaja, wild Udawalawe elephants, and Yala leopard tracks.",
      overview: [
        "Designed for wildlife lovers, photographers, and nature-minded families, Untamed Sri Lanka traces four distinct ecosystems in one seamless arc. Begin in Kandy's lush botanical foothills, rise into the cool montane grasslands of Horton Plains at dawn, descend into the cathedral-like canopy of UNESCO-listed Sinharaja Rainforest, and finish on the sunlit dry-zone plains of Udawalawe and Yala National Park.",
        'Every safari and forest walk runs strictly privately with accredited naturalist trackers and ethical jeep drivers — prioritizing quiet observation, early dawn light, and uncrowded trails over hurried wildlife chases.'
      ],
      categories: ['nature', 'adventure'],
      seasons: ['nov-apr', 'may-sep'],
      days: '7–9 days',
      duration: '7–9 Days',
      durationNote: '8-day core circuit below; easily extended with a 2-night southern coast unwind',
      bestTime: 'Dec – Apr (Yala and Udawalawe also May–Jul)',
      bestTimeDetail: 'December – April (driest across Horton Plains, Sinharaja and Yala; May–Jul also strong for Yala and Udawalawe. Yala Block 1 closes briefly Sep/Oct — we substitute Block 5 or Bundala)',
      pace: 'Moderate to Active (5:30 AM safari/hike starts, 9 km Horton Plains loop, humid forest trails) · Wildlife Photographers, Nature Lovers, Eco-Explorers, Active Families (Ages 7+)',
      privateFormat: 'Private AC vehicle, private 4×4 safari jeeps and licensed Sinharaja naturalist tracker',
      image: 'assets/images/what-to-do/untamed-sri-lanka.webp',
      itineraryTitle: 'Suggested Day-by-Day Route Flow (8 Days)',
      itineraryFlow: [
        { day: 'Days 1–2 · Arrival → Kandy (~3–3.5 hrs)', detail: "Airport welcome and scenic drive into Kandy's foothills; walk Peradeniya Royal Botanical Gardens and settle into a tranquil nature lodge." },
        { day: 'Day 3 · Nuwara Eliya and Horton Plains (~2.5 hrs)', detail: "Ascend into misty tea country; early-morning 9 km trail across Horton Plains National Park to World's End escarpment and Baker's Falls, spotting sambar deer and highland endemics." },
        { day: 'Days 4–5 · Sinharaja Forest Reserve (~4.5 hrs)', detail: "Two nights beside Sri Lanka's last major virgin rainforest for a full-day naturalist-led trek spotting mixed endemic bird flocks, purple-faced langurs, and cascading forest streams." },
        { day: 'Day 6 · Udawalawe National Park (~2.5 hrs)', detail: 'Afternoon private 4×4 safari across open reservoir grasslands famed for reliable close sightings of wild Sri Lankan elephant herds, plus a visit to the ethical Elephant Transit Home viewing platform.' },
        { day: 'Days 7–8 · Yala National Park → Departure (~2 hrs; ~4.5 hrs expressway)', detail: 'Dawn and late-afternoon private 4×4 leopard, sloth-bear, and coastal birdlife drives in Yala before a smooth Southern Expressway transfer to Colombo Airport — or extend to Galle/Mirissa.' }
      ],
      highlights: [
        "Mist-free dawn hike to World's End (880m cliff drop) and Baker's Falls across Horton Plains' cloud plateau.",
        'Full-day primary rainforest birding and biodiversity walk inside UNESCO Sinharaja with a veteran local naturalist.',
        "Uncrowded wild elephant viewing across Udawalawe's open savannah.",
        'Private golden-hour 4×4 leopard and sloth-bear tracking in Yala National Park with an experienced wildlife tracker.'
      ],
      localTip: 'Pairing Udawalawe (near-guaranteed close elephant herds with relaxed jeep density) with Yala (Sri Lankan leopards, sloth bears, and coastal lagoons) delivers far deeper wildlife variety than visiting Yala alone. Pack neutral earth-toned clothing, binoculars, and lightweight leech socks for Sinharaja.',
      arranges: [
        'Private, well-maintained 4×4 safari jeeps with vetted drivers committed to respectful wildlife distances and park rules.',
        'Accredited Sinharaja rainforest naturalist tracker and pre-arranged park entry logistics.',
        'Packed breakfast boxes ready for 5:30 AM safari and Horton Plains departures.',
        'Atmospheric jungle-edge eco-lodges and safari camps selected for comfort and quiet surroundings.'
      ],
      pairsDestinations: ['kandy', 'horton-plains', 'sinharaja', 'yala', 'bundala'],
      regionalMentions: ['Udawalawe'],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like to customize the 7–9 day Untamed Sri Lanka wildlife itinerary.",
      relatedIds: ['eco-tourism', 'northern-sri-lanka', 'suggested-itineraries']
    },
    {
      id: 'heritage-sri-lanka',
      section: 'itinerary',
      collectionLabel: 'Suggested Itineraries',
      title: 'Heritage Sri Lanka',
      headline: 'Heritage Sri Lanka',
      subTagline: 'Monumental ancient kingdoms and an untouched eastern forest monastery far beyond the standard trail.',
      description: 'Walk 2,500 years of Sri Lankan royal capitals and secluded wilderness monasticism — Anuradhapura, Sigiriya, Polonnaruwa, and the remote jungle hermitage of Kudumbigala.',
      overview: [
        "Created for travelers who crave deeper historical resonance than a fleeting photo stop, Heritage Sri Lanka follows the full sweep of ancient Sinhalese civilization. Move chronologically from Anuradhapura's fourth-century BCE brick stupas and sacred Bodhi tree to Sigiriya's sky palace, Dambulla's painted sanctuary caves, and Polonnaruwa's tranquil medieval ruins.",
        'Then leave the main tourist map behind entirely, traveling east toward the secluded forest hermitage of Kudumbigala — a 246 BCE wilderness monastery dotted with over 200 Brahmi-inscribed meditation caves and a rare cylindrical stupa crowning a sweeping jungle boulder beside Kumana National Park.'
      ],
      categories: ['culture'],
      seasons: ['nov-apr', 'may-sep'],
      days: '8 days',
      duration: '8 Days',
      durationNote: 'Pairs effortlessly with an East Coast beach add-on May–Sep',
      bestTime: 'Jan – Sep (Dry Cultural and East Zone)',
      bestTimeDetail: "January – September (Both Sri Lanka's Cultural Triangle and eastern Kudumbigala enjoy crisp dry sunshine right through May–Sep as well as Jan–Apr)",
      pace: 'Moderate (Sigiriya steps, flat cycling in Polonnaruwa, natural stone steps at Kudumbigala) · History Enthusiasts, Off-the-Beaten-Path Culture Seekers, Couples, Solo Travelers',
      privateFormat: 'Private AC vehicle, licensed archaeological storytelling and seamless east-coast logistics',
      image: 'assets/images/what-to-do/heritage-sri-lanka.webp',
      itineraryTitle: 'Suggested Day-by-Day Route Flow (8 Days)',
      itineraryFlow: [
        { day: 'Days 1–2 · Arrival → Anuradhapura (~3.5–4 hrs)', detail: "Settle into Sri Lanka's ancient sacred capital; explore Jaya Sri Maha Bodhi, Ruwanwelisaya, Abhayagiri monastery, and sunset steps at Mihintale." },
        { day: 'Days 3–4 · Sigiriya and Dambulla (~1.5 hrs)', detail: 'Sunrise climb of fifth-century Sigiriya Lion Rock and its symmetrical water gardens; visit the gilded first-century BCE Royal Cave Temple of Dambulla.' },
        { day: 'Day 5 · Polonnaruwa (~1.5 hrs return from Sigiriya base)', detail: 'Guided morning bicycle circuit through the UNESCO medieval quadrangle, Royal Palace, and serene Gal Vihara granite Buddha sculptures.' },
        { day: 'Days 6–7 · East to Panama and Kudumbigala Monastery (~4.5 hrs)', detail: "Journey east to the edge of wild Kumana; morning climb through Kudumbigala's ancient cave hermitage to Balumgala summit rock with panoramic jungle and ocean horizons, plus optional Kumana birding safari." },
        { day: 'Day 8 · Coastal Extension or Return Transfer', detail: 'Continue smoothly into sunlit Arugam Bay or Pasikudah (May–Sep), or return privately via scenic highland/southern routes to Colombo Airport.' }
      ],
      highlights: [
        "Sunrise ascent of Sigiriya Lion Rock and exploring Dambulla's 150+ painted cave Buddhas in quiet morning hours.",
        "Cycling tree-lined medieval stone avenues between Polonnaruwa's Vatadage and Gal Vihara carvings.",
        "Standing beneath Anuradhapura's 2,300-year-old Jaya Sri Maha Bodhi tree at dusk as oil lamps flicker alive.",
        "Climbing Kudumbigala's ancient forest hermitage — one of Sri Lanka's rarest, most atmospheric archaeological sanctuaries."
      ],
      localTip: 'Kudumbigala is an active, tranquil forest monastery bordering wild Kumana National Park: wear sturdy grip shoes for natural rock steps, dress modestly covering shoulders and knees, carry plenty of drinking water, keep snacks sealed away from curious monkeys, and climb early before 10:30 AM.',
      arranges: [
        'Knowledgeable local heritage and archaeological guides who connect the dynasties across all four sites.',
        'Smart Cultural Triangle lodge basing (staying in one serene hotel for Sigiriya, Dambulla, and Polonnaruwa to reduce repacking).',
        'Seamless eastern logistics to Panama and Kudumbigala with optional private 4×4 safari into neighboring Kumana National Park.',
        'Easy beach add-on in Arugam Bay or Pasikudah right after Day 7 during May–September.'
      ],
      pairsDestinations: ['anuradhapura', 'sigiriya', 'dambulla', 'polonnaruwa', 'arugam-bay'],
      regionalMentions: ['Kudumbigala', 'Kumana'],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like to plan the 8-day Heritage Sri Lanka itinerary including Sigiriya and Kudumbigala.",
      relatedIds: ['sri-lankan-heritage', 'northern-sri-lanka', 'pilgrimage']
    },
    {
      id: 'pristine-sri-lanka',
      section: 'itinerary',
      collectionLabel: 'Suggested Itineraries',
      title: 'Pristine Sri Lanka',
      headline: 'Pristine Sri Lanka',
      subTagline: 'Spinner dolphins, coral sanctuaries, golden surf bays, and deep-ocean blue whales down the western arc.',
      description: "Sri Lanka's west-to-south marine and shoreline odyssey — Negombo lagoon sunsets, wild Kalpitiya spinner dolphins, Hikkaduwa coral reefs, and Mirissa blue whales.",
      overview: [
        "Created for ocean lovers, Pristine Sri Lanka traces the sunlit western and southern seaboard when Indian Ocean waters turn calm and crystalline. Ease off your flight beside Negombo's Dutch Canal, venture north to Kalpitiya's sandbars where hundreds of wild spinner dolphins leap in the dawn swell, then glide smoothly down the expressway to Hikkaduwa's coral reefs, Galle Fort's ramparts, and Mirissa's palm-framed bays.",
        "Every marine outing is booked strictly with accredited, safety-certified boat captains who respect whale distances and reef ecosystems — letting you encounter Sri Lanka's richest marine life responsibly and unhurriedly."
      ],
      categories: ['beaches', 'adventure'],
      seasons: ['nov-apr'],
      days: '8 days',
      duration: '8 Days',
      durationNote: 'West and South Coast Nov–Apr (East Coast mirror route available May–Sep)',
      bestTime: 'Nov – Apr (East Coast mirror May–Sep)',
      bestTimeDetail: 'November – April (Peak calm seas from Kalpitiya to Mirissa; Dec–Mar overlaps Kalpitiya dolphins, light-wind kitesurfing and Mirissa blue whales). Visiting May–Sep? Ask for our East Coast mirror route',
      pace: 'Easy to Moderate (morning boat excursions, snorkeling, optional gentle surfing) · Beach Lovers, Marine Wildlife Enthusiasts, Couples, Families',
      privateFormat: 'Private expressway coastal transfers, boutique seaside stays and ethical marine operators',
      image: 'assets/images/what-to-do/pristine-sri-lanka.webp',
      itineraryTitle: 'Suggested Day-by-Day Route Flow (8 Days)',
      itineraryFlow: [
        { day: 'Day 1 · Arrival → Negombo (~20–30 mins)', detail: "Effortless arrival check-in beside Negombo's golden bay; late-afternoon boat glide along the Dutch Canal and lagoon sunset dinner." },
        { day: 'Days 2–3 · Kalpitiya Peninsula (~3 hrs north)', detail: 'Early-morning offshore excursion to witness vast pods of wild spinner dolphins, snorkeling at Bar Reef, secluded sandbar picnics, or optional introductory kitesurfing.' },
        { day: 'Days 4–5 · Hikkaduwa and Galle Fort (~4.5 hrs via expressway)', detail: 'Coral-sanctuary snorkeling and wild green sea-turtle observation from respectful distance, mellow surf lessons, and a golden-hour walk through neighboring UNESCO Galle Fort.' },
        { day: 'Days 6–7 · Mirissa and Weligama (~1 hr)', detail: 'Ethical dawn blue-whale cruise off the southern continental shelf, sunset views over coconut-clad headlands, and slow barefoot beach days.' },
        { day: 'Day 8 · Departure Transfer (~2.5–3 hrs expressway)', detail: 'Unhurried oceanfront breakfast before a direct private expressway transfer to Colombo Airport.' }
      ],
      highlights: [
        'Dawn offshore marine expedition off Kalpitiya watching energetic spinner-dolphin pods and snorkeling Bar Reef.',
        'Swimming above coral gardens at Hikkaduwa and admiring wild green sea turtles responsibly without touching or feeding them.',
        'Ethical southern blue-whale watching off Mirissa aboard an accredited, well-crewed vessel.',
        "Sunset strolls along Galle Dutch Fort's coral-stone ramparts and optional beginner surf lessons in Weligama Bay."
      ],
      localTip: "Pack natural ginger or motion-sickness tablets before dawn dolphin and whale cruises, apply reef-safe mineral sunscreen before entering Bar Reef or Hikkaduwa waters, and admire Hikkaduwa's coastal sea turtles calmly from a couple of meters away without touching or crowding them.",
      arranges: [
        'Vetted, safety-equipped, and ethically run marine excursion operators across Kalpitiya and the South Coast.',
        "Comfortable private AC transfers linking northwest peninsulas and southern bays via Sri Lanka's expressway network.",
        'Hand-picked beachfront boutique hotels and villas matched to couples or families.',
        'Automatic seasonal East Coast swap option if your travel dates fall between May and September.'
      ],
      pairsDestinations: ['negombo', 'kalpitiya', 'hikkaduwa', 'galle', 'weligama'],
      regionalMentions: ['Mirissa'],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like to customize the 8-day Pristine Sri Lanka coastal and marine itinerary.",
      relatedIds: ['sun-and-beach', 'adventure-and-sports', 'suggested-itineraries']
    },
    {
      id: 'rejuvenating-sri-lanka',
      section: 'itinerary',
      collectionLabel: 'Suggested Itineraries',
      title: 'Rejuvenating Sri Lanka',
      headline: 'Rejuvenating Sri Lanka',
      subTagline: 'Coastal doctor-led Ayurveda, misty foothill calm, and ancient cave sanctuaries at a restorative pace.',
      description: "A deeply unhurried Slow Ceylon journey pairing three restorative nights of coastal Ayurveda in Beruwala with tranquil Kandy foothills and Dambulla's forested sanctuaries.",
      overview: [
        'Built for travelers who want to return home rested rather than exhausted, Rejuvenating Sri Lanka embraces a slower, deeper rhythm. Begin with three consecutive coastal nights at an accredited Beruwala Ayurveda sanctuary — allowing personalized herbal oil therapies, sunrise yoga, and warm sea air to dissolve long-haul fatigue completely.',
        "Once restored, travel gently inland on short scenic drives to Kandy's botanical hillsides and the quiet dry-zone forests of Dambulla and Sigiriya, where sacred cave murals, serene jungle spas, and unhurried mornings replace crowded tourist schedules."
      ],
      categories: ['wellness'],
      seasons: ['all', 'nov-apr', 'may-sep'],
      days: '6–8 days',
      duration: '6–8 Days',
      durationNote: '7-day core flow below; easily extended to 10–14 days for full Panchakarma',
      bestTime: 'Year-round (Monsoon Ayurveda May–Sep)',
      bestTimeDetail: 'Year-round: Nov–Apr pairs sunny Beruwala beach weather with crisp cultural mornings; May–Sep is classically favored for deep indoor monsoon Ayurveda in Beruwala followed by dry sunlit days in Kandy, Dambulla and Sigiriya',
      pace: 'Very Easy / Unhurried (short drives, 2–3 nights per base, zero rushed mornings) · Wellness Seekers, Solo Restorative Travelers, Couples, Seniors',
      privateFormat: 'Accredited Ayurveda sanctuaries, forest-view boutique lodges and gentle private pacing',
      image: 'assets/images/what-to-do/rejuvenating-sri-lanka.webp',
      itineraryTitle: 'Suggested Day-by-Day Route Flow (7 Days)',
      itineraryFlow: [
        { day: 'Days 1–3 · Arrival → Beruwala Ayurveda Sanctuary (~1.5–2 hrs)', detail: "Three consecutive restorative nights on Beruwala's Golden Mile — private dosha pulse consultation, daily warm herbal oil therapies, gentle ocean-breeze yoga, and dosha-balanced dining." },
        { day: 'Days 4–5 · Kandy Foothill Retreat (~4 hrs with tea pause)', detail: "Unhurried ascent into Kandy's misty hills; tranquil morning stroll through Peradeniya Royal Botanical Gardens, evening visit to the Temple of the Tooth, and a hillside wellness stay." },
        { day: 'Days 6–7 · Dambulla and Sigiriya Jungle Calm → Departure (~2.5 hrs inland)', detail: "Quiet morning exploration of Dambulla's gilded cave temples, optional gentle sunrise walk or lakeside forest spa afternoon near Sigiriya, and a calm private airport transfer." }
      ],
      highlights: [
        'Three uninterrupted days of physician-guided Ayurveda therapies, herbal steam baths, and mindful coastal rest in Beruwala.',
        "Unhurried twilight visits to Kandy's Sacred Tooth Relic and Dambulla's serene ancient painted caves.",
        'Staying in tranquil nature-surrounded lodges overlooking forested hills and quiet lakes rather than busy city centers.',
        'Optional easy sunrise lookout at Pidurangala or gentle sunset canoe glide across a Cultural Triangle reservoir.'
      ],
      localTip: 'Always block at least three consecutive nights at your Beruwala Ayurveda sanctuary rather than splitting wellness into one-off hotel massages — Ayurvedic physicians build herbal therapies progressively over multiple days, creating a noticeably deeper sense of calm and energy.',
      arranges: [
        'Matching with Department of Ayurveda–registered residential sanctuaries tailored to your comfort preference.',
        'Quiet, green-view heritage and forest lodges in Kandy, Dambulla, and Sigiriya.',
        'Relaxed mid-morning departure times with zero dawn alarms unless you specifically wish for sunrise.',
        'Wholesome herbal-tea and fresh vegetarian/dosha-friendly lunch stops along every transfer.'
      ],
      pairsDestinations: ['beruwala', 'kandy', 'dambulla', 'sigiriya'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd like to plan the 6–8 day Rejuvenating Sri Lanka Ayurveda and culture itinerary.",
      relatedIds: ['ayurveda', 'spa-and-wellness', 'suggested-itineraries']
    },
    {
      id: 'romantic-sri-lanka',
      section: 'itinerary',
      collectionLabel: 'Suggested Itineraries',
      title: 'Romantic Sri Lanka',
      headline: 'Romantic Sri Lanka',
      subTagline: 'Rainforest river suites, cloud-kissed tea bungalows, and shared sunrises above the highlands.',
      description: "Misty highland romance for nature-loving couples — secluded Kitulgala river hideaways, Adam's Peak or Castlereagh tea bungalows, Haputale's Lipton's Seat, and Horton Plains.",
      overview: [
        "Not every honeymoon belongs solely on a sun lounger. Romantic Sri Lanka is crafted for couples who fall in love with dramatic landscapes and quiet intimacy — waking to rainforest birdsong beside the Kelani River in Kitulgala, sipping single-estate tea on a colonial bungalow veranda above Castlereagh Reservoir, and standing hand-in-hand above a golden sea of clouds at Lipton's Seat in Haputale or Horton Plains.",
        "Whether you choose to tackle the lantern-lit sunrise climb of Adam's Peak together or trade the stairs for private lakeside picnics and candlelit highland dinners, every day balances soft adventure with secluded luxury."
      ],
      categories: ['nature', 'adventure'],
      seasons: ['nov-apr'],
      days: '6–8 days',
      duration: '6–8 Days',
      durationNote: '7-day highland romance below; pairs effortlessly with 3 nights on the South or East Coast',
      bestTime: 'Dec – May (Jun–Sep Hatton/Ella swap)',
      bestTimeDetail: "December – May (Essential for Adam's Peak official pilgrimage season Dec–May and clearest morning skies at Haputale and Horton Plains Jan–Apr. Traveling Jun–Sep? We swap Adam's Peak for Hatton Tea Trails, Ella and sunny East Coast beaches)",
      pace: "Moderate to Active (if climbing Adam's Peak's 5,500 steps; Easy–Moderate with Hatton tea bungalows and gentle Lipton's Seat/Ella walks) · Active Honeymooners, Nature-Loving Couples, Anniversary Escapes",
      privateFormat: 'Intimate riverside and tea-estate bungalows, sunrise picnics and flexible couple pacing',
      image: 'assets/images/what-to-do/romantic-sri-lanka.webp',
      itineraryTitle: 'Suggested Day-by-Day Route Flow (7 Days)',
      itineraryFlow: [
        { day: 'Days 1–2 · Arrival → Kitulgala (~3 hrs)', detail: 'Check into a secluded eco-lodge perched above the emerald Kelani River; rainforest birding, secret waterfall swims, or optional tandem rafting.' },
        { day: "Day 3 · Hatton and Adam's Peak (Sri Pada) (~2 hrs)", detail: "Settle into a romantic hillside tea bungalow overlooking Castlereagh Reservoir; optional 2:00 AM lantern-lit sunrise climb of Adam's Peak (Dec–May) — or an unhurried lakeside tea-estate picnic." },
        { day: 'Days 4–5 · Haputale and Ella (~3–3.5 hrs scenic drive)', detail: "Dawn tuk-tuk or private drive up winding tea paths to Sir Thomas Lipton's beloved Lipton's Seat viewpoint, visit historic Adisham Bungalow, ride a scenic mountain train segment, and dine by candlelight above Ella's valleys." },
        { day: 'Days 6–7 · Horton Plains and Nuwara Eliya → Onward (~2 hrs)', detail: "Crisp early walk to World's End and Baker's Falls, refined colonial high tea beside misty lawns, then private transfer to Colombo Airport — or down to a southern beach villa." }
      ],
      highlights: [
        'Waking above rainforest rapids in a private river-view pavilion in Kitulgala.',
        "Watching sunrise break across five provinces from Haputale's Lipton's Seat or the summit of Adam's Peak.",
        'Scenic highland railway segment paired with private luxury luggage delivery to your next hillside suite.',
        'Private high tea, candlelit estate dinners, and cool misty evenings beside crackling highland fireplaces.'
      ],
      localTip: "Reach Lipton's Seat (Haputale) and World's End (Horton Plains) before 8:30–9:00 AM — warm valley air lifts thick cotton clouds across the cliff faces by late morning. Pack a cozy fleece or cashmere wrap for crisp highland evenings (12–16 °C).",
      arranges: [
        'Intimate, couple-focused boutique hideaways, riverside lodges, and historic tea-planter bungalows.',
        'Curated romantic touches including sunrise breakfast hampers, private viewpoints, and candlelit dinner tables.',
        'Completely flexible "hike or linger" daily pacing — swap any strenuous climb for a spa afternoon effortlessly.',
        'Seamless South Coast, East Coast, or Maldives beach extensions at the end of your highland week.'
      ],
      pairsDestinations: ['kitulgala', 'adams-peak', 'ella', 'horton-plains', 'nuwara-eliya'],
      regionalMentions: ['Haputale'],
      whatsappPrompt: "Hello Ceylon Voyage, we'd love to plan the 6–8 day Romantic Sri Lanka highland honeymoon or couple's trip.",
      relatedIds: ['spa-and-wellness', 'things-to-see', 'sun-and-beach']
    },
    {
      id: 'northern-sri-lanka',
      section: 'itinerary',
      collectionLabel: 'Suggested Itineraries',
      title: 'Northern Sri Lanka',
      headline: 'Northern Sri Lanka',
      subTagline: 'Wild Wilpattu lakes, sacred ancient capitals, baobab islands, and the vibrant soul of Jaffna.',
      description: "Sri Lanka's uncrowded northern frontier — breezy Kalpitiya lagoons, serene leopard safaris in Wilpattu, ancient Anuradhapura, and the rich Tamil culture, islands, and crab curries of Jaffna.",
      overview: [
        "Most travelers never venture north of the Cultural Triangle — leaving Sri Lanka's sun-baked northern peninsula wonderfully authentic, hospitable, and unhurried. Northern Sri Lanka opens with Kalpitiya's quiet coastal lagoons and uncrowded 4×4 leopard safaris through the natural forest lakes (willus) of Wilpattu National Park, before crossing Anuradhapura's sacred brick monuments into a wholly distinct cultural world.",
        'In Jaffna, towering golden Dravidian kovil spires rise beside star-shaped Dutch fort walls, ferry boats cross turquoise straits to wild-pony-roamed Delft Island, and steaming bowls of Jaffna crab curry and palmyra sweets offer flavors found nowhere else on the island.'
      ],
      categories: ['culture', 'beaches'],
      seasons: ['may-sep', 'nov-apr'],
      days: '7–9 days',
      duration: '7–9 Days',
      durationNote: '8-day northern circuit below',
      bestTime: 'Feb – Sep (Dry Northern Frontier)',
      bestTimeDetail: 'February – September (Dry, sun-drenched northern skies across Wilpattu, Anuradhapura and Jaffna; Feb–Apr pairs best with Kalpitiya dolphins, May–Sep pairs Kalpitiya kitesurfing with peak dry Wilpattu and Jaffna. Avoid heavy NE rains Nov–Dec)',
      pace: 'Easy to Moderate (flat coastal plains, relaxed 4×4 safaris, morning island ferry) · Return Visitors, Cultural and Culinary Explorers, Crowd-Free Safari Seekers, Photographers',
      privateFormat: 'Long-distance comfort AC vehicle, bilingual/trilingual route knowledge and private Wilpattu 4×4 jeep',
      image: 'assets/images/what-to-do/northern-sri-lanka.webp',
      itineraryTitle: 'Suggested Day-by-Day Route Flow (8 Days)',
      itineraryFlow: [
        { day: 'Days 1–2 · Arrival → Kalpitiya (~3 hrs)', detail: 'Breezy northwestern peninsula stay with lagoon sunsets, seasonal spinner-dolphin boat excursion (Nov–Apr) or flat-water kitesurfing (May–Sep).' },
        { day: 'Days 3–4 · Wilpattu National Park (~1.5–2 hrs)', detail: "Dawn and afternoon private 4×4 safaris across Sri Lanka's largest, quietest national park — tracking leopards, sloth bears, and spotted deer beside serene natural willu lakes." },
        { day: 'Day 5 · Anuradhapura (~1 hr)', detail: "Explore the sacred ancient capital's colossal brick stupas, twin stone ponds (Kuttam Pokuna), and the revered Jaya Sri Maha Bodhi tree." },
        { day: 'Days 6–8 · Jaffna and Delft Island → Return (~3.5 hrs via A9)', detail: 'Witness evening pooja at Nallur Kandaswamy Kovil, walk star-shaped Jaffna Dutch Fort and Point Pedro, take a morning boat to Delft Island (wild ponies, coral walls, ancient baobabs), savor authentic Jaffna crab curry, then return south via Mannar or domestic air connection.' }
      ],
      highlights: [
        "Crowd-free leopard and sloth-bear tracking around Wilpattu's shimmering forest willu lakes.",
        'Experiencing the atmospheric evening pooja and vibrant golden gopuram of Nallur Kandaswamy Kovil in Jaffna.',
        'Crossing by boat to remote Delft Island to spot feral Portuguese-era ponies, coral-stone fences, and centuries-old baobab trees.',
        'Tasting unmistakable northern Tamil cuisine: aromatic Jaffna crab curry, kool seafood broth, and palmyra jaggery treats.'
      ],
      localTip: 'Visit Nallur Kandaswamy Kovil during its late-afternoon or evening pooja (men are traditionally asked to remove shirts inside the inner sanctum, and modest dress applies for all visitors), and reserve a full morning for the Delft Island ferry so you can explore its wild coral landscapes unhurriedly.',
      arranges: [
        'Spacious long-distance private AC vehicle with a chauffeur-guide well-versed in northern history, etiquette, and Tamil/Sinhala/English hospitality.',
        'Private Wilpattu 4×4 safari jeep and experienced local wildlife tracker.',
        'Smooth ferry and local transport coordination for Delft Island or Nainativu excursions.',
        'Vetted Jaffna family restaurants and boutique heritage stays (plus optional Trincomalee East Coast extension).'
      ],
      pairsDestinations: ['kalpitiya', 'wilpattu', 'anuradhapura', 'jaffna', 'mannar', 'puttalam'],
      regionalMentions: [],
      whatsappPrompt: "Hello Ceylon Voyage, I'd love to plan the 7–9 day Northern Sri Lanka itinerary covering Wilpattu, Anuradhapura, and Jaffna.",
      relatedIds: ['heritage-sri-lanka', 'eco-tourism', 'dining']
    }
  ];

  /* ========================================================================
     SITE_CONFIG Helpers (Zero Raw Brackets / Clean Online-Desk Fallback)
     ======================================================================== */
  function getSiteConfig() {
    return window.SITE_CONFIG || { contact: {}, credentials: {} };
  }

  function getWhatsAppDigits() {
    const raw = (getSiteConfig().contact && getSiteConfig().contact.whatsappNumber) || '';
    return String(raw).replace(/\D/g, '');
  }

  function buildPlannerUrl(message, fallbackHref) {
    const digits = getWhatsAppDigits();
    if (digits) {
      return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
    }
    return fallbackHref || 'index.html#book-now';
  }

  function hydrateSiteConfig() {
    const cfg = getSiteConfig();
    const contact = cfg.contact || {};
    const phoneDisplay = (contact.phoneDisplay || '').trim();
    const phoneHref = (contact.phoneHref || '').trim();
    const waDigits = getWhatsAppDigits();
    const waDisplay = (contact.whatsappDisplay || phoneDisplay || '').trim();
    const email = (contact.email || '').trim();
    const address = (contact.officeAddress || contact.address || '').trim();
    const sla = (contact.responseSlaText || 'Colombo Desk · Mon–Sun (UTC+5:30)').trim();

    document.querySelectorAll('[data-config-phone-link]').forEach((el) => {
      if (phoneDisplay && phoneHref) {
        el.href = `tel:${phoneHref}`;
        el.textContent = phoneDisplay;
      } else {
        el.href = 'index.html#book-now';
        el.textContent = el.getAttribute('data-fallback-label') || 'Request a Private Callback';
      }
    });

    document.querySelectorAll('[data-config-whatsapp-link]').forEach((el) => {
      const msg = el.getAttribute('data-whatsapp-msg') || 'Hello Ceylon Voyage, I would like help planning a private Sri Lanka journey.';
      if (waDigits) {
        el.href = `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
        if (el.hasAttribute('data-show-number') && waDisplay) {
          el.textContent = `WhatsApp · ${waDisplay}`;
        }
      } else {
        el.href = 'index.html#book-now';
        el.removeAttribute('target');
        el.removeAttribute('rel');
        if (el.hasAttribute('data-fallback-label')) {
          const span = el.querySelector('[data-btn-label]');
          if (span) span.textContent = el.getAttribute('data-fallback-label');
        }
      }
    });

    document.querySelectorAll('[data-config-email-link]').forEach((el) => {
      if (email) {
        el.href = `mailto:${email}`;
        el.textContent = email;
      } else {
        el.href = 'index.html#book-now';
        el.textContent = el.getAttribute('data-fallback-label') || 'Plan a Tailor-Made Route';
      }
    });

    document.querySelectorAll('[data-config-address]').forEach((el) => {
      el.textContent = address || sla;
    });

    document.querySelectorAll('[data-config-sla]').forEach((el) => {
      el.textContent = sla;
    });
  }

  /* ========================================================================
     Wishlist (localStorage) — Synced Across Cards, Sublink View & Drawer
     ======================================================================== */
  function readWishlist() {
    try {
      const raw = window.localStorage.getItem(WISHLIST_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeWishlist(list) {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    } catch {
      /* ignore private-mode storage errors */
    }
  }

  function isSaved(id) {
    return readWishlist().some((entry) => (typeof entry === 'string' ? entry === id : entry && entry.id === id));
  }

  function toggleWishlistItem(item) {
    const list = readWishlist();
    const idx = list.findIndex((entry) => (typeof entry === 'string' ? entry === item.id : entry && entry.id === item.id));
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push({
        id: item.id,
        type: 'experience',
        title: item.title,
        image: item.image,
        url: `things-to-do.html#experience/${item.id}`
      });
      added = true;
    }
    writeWishlist(list);
    syncWishlistUI();
    showToast(added ? `Saved "${item.title}" to My Trip` : `Removed "${item.title}" from My Trip`);
    return added;
  }

  function removeWishlistId(id) {
    const list = readWishlist().filter((entry) => (typeof entry === 'string' ? entry !== id : entry && entry.id !== id));
    writeWishlist(list);
    syncWishlistUI();
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('wtd-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function syncWishlistUI() {
    const list = readWishlist();
    const count = list.length;

    document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
      el.textContent = String(count);
    });

    document.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      const id = btn.getAttribute('data-wishlist-toggle');
      const saved = isSaved(id);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      const label = btn.querySelector('[data-wishlist-label]');
      if (label) {
        label.textContent = saved ? 'Saved in My Trip ✓' : 'Add to My Trip';
      }
      if (btn.hasAttribute('data-wishlist-icon-btn')) {
        const item = ITEMS.find((i) => i.id === id);
        btn.setAttribute('aria-label', saved ? `Remove ${item ? item.title : 'item'} from My Trip` : `Save ${item ? item.title : 'item'} to My Trip`);
      }
    });

    renderWishlistDrawer();
  }

  function renderWishlistDrawer() {
    const listEl = document.getElementById('wtd-wishlist-items');
    const actionsEl = document.getElementById('wtd-wishlist-actions');
    const waBtn = document.getElementById('wtd-wishlist-whatsapp');
    const quoteBtn = document.getElementById('wtd-wishlist-quote');
    if (!listEl) return;

    const list = readWishlist();
    if (!list.length) {
      listEl.innerHTML = `
        <div class="wtd-wishlist-empty">
          <p>Tap <strong>Add to My Trip</strong> on any activity or thematic route to collect ideas here. Our Colombo planners will weave your shortlist into one seamless private journey.</p>
        </div>
      `;
      if (actionsEl) actionsEl.hidden = true;
      return;
    }

    if (actionsEl) actionsEl.hidden = false;

    const names = [];
    listEl.innerHTML = list.map((entry) => {
      const id = typeof entry === 'string' ? entry : entry.id;
      const matched = ITEMS.find((i) => i.id === id);
      const title = (typeof entry === 'object' && entry.title) || (matched && matched.title) || id;
      const img = (typeof entry === 'object' && entry.image) || (matched && matched.image) || 'assets/images/dest-kandy.webp';
      names.push(title);
      return `
        <div class="wtd-wishlist-item">
          <img class="wtd-wishlist-item__img" src="${escapeHtml(img)}" alt="${escapeHtml(title)}" width="72" height="54" loading="lazy">
          <div class="wtd-wishlist-item__info">
            ${matched
              ? `<a class="wtd-wishlist-item__title" href="#experience/${matched.id}" data-open-experience="${matched.id}">${escapeHtml(title)}</a>`
              : `<span class="wtd-wishlist-item__title">${escapeHtml(title)}</span>`
            }
            <span class="wtd-wishlist-item__meta">${matched ? escapeHtml(matched.duration) : 'Saved Idea'}</span>
          </div>
          <button type="button" class="wtd-wishlist-item__remove" data-remove-wishlist="${escapeHtml(id)}" aria-label="Remove ${escapeHtml(title)}">&times;</button>
        </div>
      `;
    }).join('');

    const idsParam = list.map((e) => (typeof e === 'string' ? e : e.id)).join(',');
    if (quoteBtn) {
      quoteBtn.href = `index.html?experiences=${encodeURIComponent(idsParam)}#book-now`;
    }
    if (waBtn) {
      const msg = `Hello Ceylon Voyage, here is my Sri Lanka shortlist: ${names.join(', ')}. Could you help shape a private route around these?`;
      const waDigits = getWhatsAppDigits();
      if (waDigits) {
        waBtn.href = `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;
        waBtn.setAttribute('target', '_blank');
        waBtn.setAttribute('rel', 'noopener noreferrer');
        waBtn.textContent = 'Send Shortlist via WhatsApp';
      } else {
        waBtn.href = `index.html?experiences=${encodeURIComponent(idsParam)}#book-now`;
        waBtn.removeAttribute('target');
        waBtn.removeAttribute('rel');
        waBtn.textContent = 'Ask Our Colombo Desk';
      }
    }
  }

  /* ========================================================================
     HTML Escape Utility
     ======================================================================== */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCats(cats) {
    return cats.map((c) => CATEGORY_LABELS[c] || c).join(' · ');
  }

  /* ========================================================================
     DOM References and Filter State
     ======================================================================== */
  const app = document.getElementById('wtd-app');
  const sublinkModal = document.getElementById('exp-sublink-drawer');
  const sublinkPanel = document.getElementById('exp-sublink-panel');
  const sublinkContent = document.getElementById('exp-sublink-content');
  const wishlistDrawer = document.getElementById('wtd-wishlist-drawer');

  let activeTab = 'experience'; // 'all' | 'experience' | 'itinerary'
  let activeCategory = 'all';
  let activeSeason = 'all';
  let searchQuery = '';
  let activeExperienceId = null;
  let lastTriggerEl = null;

  function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();

    let pool;
    if (q) {
      // When typing a search query, search across active tab, or across all 22 if activeTab === 'all'
      pool = activeTab === 'all'
        ? ITEMS
        : activeTab === 'experience'
          ? ITEMS.filter((i) => i.section === 'experience')
          : ITEMS.filter((i) => i.section === 'itinerary');
    } else if (activeTab === 'all') {
      pool = ITEMS;
    } else if (activeTab === 'experience') {
      pool = ITEMS.filter((i) => i.section === 'experience' && !i.isSignature);
    } else {
      pool = ITEMS.filter((i) => i.section === 'itinerary');
    }

    if (activeCategory !== 'all') {
      pool = pool.filter((i) => i.categories.includes(activeCategory));
    }

    if (activeSeason !== 'all') {
      pool = pool.filter((i) => (i.seasons || ['all']).includes(activeSeason));
    }

    if (q) {
      pool = pool.filter((item) => {
        const haystack = [
          item.title,
          item.headline,
          item.subTagline,
          item.description,
          item.bestTime,
          item.duration,
          (item.categories || []).map((c) => CATEGORY_LABELS[c] || c).join(' '),
          (item.locations || []).map((l) => `${l.name} ${l.detail}`).join(' '),
          (item.itineraryFlow || []).map((s) => `${s.day} ${s.detail}`).join(' '),
          (item.highlights || []).join(' '),
          (item.pairsDestinations || []).map((d) => DESTINATION_NAMES[d] || d).join(' '),
          (item.regionalMentions || []).join(' ')
        ].join(' ').toLowerCase();
        return haystack.includes(q);
      });
    }

    return pool;
  }

  function renderAppShell() {
    if (!app) return;
    const topItems = ITEMS.filter((i) => i.section === 'experience' && i.isSignature);

    app.innerHTML = `
      <!-- Top 3 Signature Spotlight -->
      <section class="wtd-spotlight" aria-labelledby="wtd-spotlight-heading">
        <div class="wtd-section-head">
          <div>
            <span class="wtd-eyebrow">Signature Island Pillars</span>
            <h2 class="wtd-heading" id="wtd-spotlight-heading">Where Most <em>Sri Lanka Journeys</em> Begin</h2>
            <p class="wtd-sublead">Three timeless ways travelers fall in love with the island — each endlessly adaptable to your season and pace.</p>
          </div>
          <span class="wtd-count">3 Signature Experiences</span>
        </div>

        <div class="wtd-top-grid">
          ${topItems.map((item) => `
            <article class="wtd-sig-card" data-wtd-id="${item.id}">
              <img src="${item.image}" alt="${escapeHtml(item.title)} in Sri Lanka" width="1000" height="750" loading="lazy">
              <div class="wtd-sig-card__scrim" aria-hidden="true"></div>
              <div class="wtd-sig-card__badges">
                <div class="wtd-sig-card__badge-group">
                  ${item.isPopular ? '<span class="wtd-badge wtd-badge--popular">&#9733; Most Popular</span>' : ''}
                  ${item.tag ? `<span class="wtd-badge">${escapeHtml(item.tag)}</span>` : ''}
                </div>
                <button type="button" class="wtd-heart-btn" data-wishlist-toggle="${item.id}" data-wishlist-icon-btn="true" aria-pressed="false" aria-label="Save ${escapeHtml(item.title)} to My Trip" title="Save to My Trip">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </button>
              </div>
              <a class="wtd-sig-card__link" href="#experience/${item.id}" data-open-experience="${item.id}">
                <div class="wtd-sig-card__body">
                  <div class="wtd-sig-card__chips">
                    <span>${escapeHtml(item.duration)}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>${escapeHtml(item.bestTime)}</span>
                  </div>
                  <h3 class="wtd-sig-card__title">${escapeHtml(item.title)}</h3>
                  <p class="wtd-sig-card__desc">${escapeHtml(item.description)}</p>
                  <span class="wtd-sig-card__cue">Explore Full Guide <span aria-hidden="true">&rarr;</span></span>
                </div>
              </a>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- Interactive Filter Bar -->
      <section class="wtd-directory" id="experience-directory" aria-labelledby="wtd-dir-heading">
        <div class="wtd-controls">
          <div class="wtd-controls__top">
            <div class="wtd-tabs" role="tablist" aria-label="Browse experiences by collection">
              <button type="button" class="wtd-tab" data-wtd-tab="all" role="tab" aria-selected="false">
                All <span class="wtd-tab__badge">22</span>
              </button>
              <button type="button" class="wtd-tab is-active" data-wtd-tab="experience" role="tab" aria-selected="true">
                Activities <span class="wtd-tab__badge">12</span>
              </button>
              <button type="button" class="wtd-tab" data-wtd-tab="itinerary" role="tab" aria-selected="false">
                Suggested Itineraries <span class="wtd-tab__badge">7</span>
              </button>
            </div>

            <div class="wtd-search-wrap">
              <label class="wtd-sr-only" for="wtd-search-input">Search Sri Lanka experiences or locations</label>
              <svg class="wtd-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                id="wtd-search-input"
                class="wtd-search-input"
                type="search"
                placeholder="Search experiences, e.g. Sigiriya, Ayurveda, whales, tea, Jaffna..."
                autocomplete="off"
              >
              <button type="button" id="wtd-search-clear" class="wtd-search-clear" aria-label="Clear search" hidden>&times;</button>
            </div>
          </div>

          <div class="wtd-controls__filters">
            <div class="wtd-filter-group" role="group" aria-label="Filter by travel theme">
              <span class="wtd-filter-label">Theme</span>
              <div class="wtd-filters">
                ${Object.entries(CATEGORY_LABELS).map(([key, label]) => `
                  <button type="button" class="wtd-filter-btn${key === 'all' ? ' is-active' : ''}" data-wtd-cat="${key}" aria-pressed="${key === 'all'}">${escapeHtml(label)}</button>
                `).join('')}
              </div>
            </div>

            <div class="wtd-filter-group" role="group" aria-label="Filter by best travel season">
              <span class="wtd-filter-label">Season</span>
              <div class="wtd-filters">
                ${SEASON_FILTERS.map((s) => `
                  <button type="button" class="wtd-filter-btn wtd-filter-btn--season${s.key === 'all' ? ' is-active' : ''}" data-wtd-season="${s.key}" aria-pressed="${s.key === 'all'}">${escapeHtml(s.label)}</button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="wtd-section-head wtd-section-head--dir">
          <div>
            <span class="wtd-eyebrow" id="wtd-dir-eyebrow">Curated Island Activities</span>
            <h2 class="wtd-heading" id="wtd-dir-heading">Every Layer of <em>Ceylon</em></h2>
          </div>
          <span class="wtd-count" id="wtd-live-count" aria-live="polite">Showing 12 of 12 curated activities</span>
        </div>

        <div class="wtd-grid" id="wtd-grid"></div>
      </section>
    `;
  }

  function renderGrid() {
    const grid = document.getElementById('wtd-grid');
    const eyebrowEl = document.getElementById('wtd-dir-eyebrow');
    const headingEl = document.getElementById('wtd-dir-heading');
    const countEl = document.getElementById('wtd-live-count');
    const clearBtn = document.getElementById('wtd-search-clear');
    if (!grid) return;

    const filtered = getFilteredItems();
    const q = searchQuery.trim();

    if (clearBtn) clearBtn.hidden = !q;

    if (eyebrowEl && headingEl) {
      if (activeTab === 'all') {
        eyebrowEl.textContent = 'Complete Island Directory';
        headingEl.innerHTML = 'All 22 Curated <em>Experiences and Routes</em>';
      } else if (activeTab === 'experience') {
        eyebrowEl.textContent = 'Curated Island Activities';
        headingEl.innerHTML = 'Every Layer of <em>Ceylon</em>';
      } else {
        eyebrowEl.textContent = 'Thematic Private Routes';
        headingEl.innerHTML = 'Signature Journeys <em>to Shape Your Own</em>';
      }
    }

    if (countEl) {
      if (q) {
        countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'match' : 'matches'} for "${q}"`;
      } else if (activeTab === 'all') {
        countEl.textContent = `Showing ${filtered.length} of ${ITEMS.length} curated experiences`;
      } else if (activeTab === 'experience') {
        countEl.textContent = `Showing ${filtered.length} of 12 curated activities`;
      } else {
        countEl.textContent = `Showing ${filtered.length} of 7 thematic itineraries`;
      }
    }

    // Update active states on tabs, category pills, season pills
    document.querySelectorAll('[data-wtd-tab]').forEach((btn) => {
      const isCur = btn.getAttribute('data-wtd-tab') === activeTab;
      btn.classList.toggle('is-active', isCur);
      btn.setAttribute('aria-selected', String(isCur));
    });
    document.querySelectorAll('[data-wtd-cat]').forEach((btn) => {
      const isCur = btn.getAttribute('data-wtd-cat') === activeCategory;
      btn.classList.toggle('is-active', isCur);
      btn.setAttribute('aria-pressed', String(isCur));
    });
    document.querySelectorAll('[data-wtd-season]').forEach((btn) => {
      const isCur = btn.getAttribute('data-wtd-season') === activeSeason;
      btn.classList.toggle('is-active', isCur);
      btn.setAttribute('aria-pressed', String(isCur));
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="wtd-empty">
          <h3 class="wtd-empty__title">No exact match in this collection</h3>
          <p class="wtd-empty__body">Try switching between All, Activities, and Suggested Itineraries, clearing a season filter, or tell our Colombo planners what you have in mind — we arrange bespoke experiences island-wide.</p>
          <div class="wtd-empty__actions">
            <button type="button" class="wtd-btn wtd-btn--gold" data-wtd-reset>Show All Experiences</button>
            <a class="wtd-btn wtd-btn--outline" href="index.html#book-now">Ask a Local Planner &rarr;</a>
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map((item) => {
      const ctaLabel = item.section === 'itinerary'
        ? (item.id === 'suggested-itineraries' ? 'View Route Guide' : 'View Full Route')
        : 'View Full Guide';
      return `
        <article class="wtd-card" data-wtd-id="${item.id}">
          <div class="wtd-card__media">
            <a href="#experience/${item.id}" data-open-experience="${item.id}" tabindex="-1" aria-hidden="true">
              <img src="${item.image}" alt="${escapeHtml(item.title)} — Sri Lanka" width="1000" height="750" loading="lazy">
            </a>
            ${item.days ? `<span class="wtd-card__days">${escapeHtml(item.days)}</span>` : ''}
            ${item.isSignature ? '<span class="wtd-card__sig-tag">Signature Pillar</span>' : ''}
            <button type="button" class="wtd-heart-btn wtd-heart-btn--card" data-wishlist-toggle="${item.id}" data-wishlist-icon-btn="true" aria-pressed="false" aria-label="Save ${escapeHtml(item.title)} to My Trip" title="Save to My Trip">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <div class="wtd-card__body">
            <span class="wtd-card__cats">${escapeHtml(formatCats(item.categories))}</span>
            <h3 class="wtd-card__title">
              <a class="wtd-card__title-link" href="#experience/${item.id}" data-open-experience="${item.id}">${escapeHtml(item.title)}</a>
            </h3>
            <p class="wtd-card__desc">${escapeHtml(item.description)}</p>
            <div class="wtd-card__meta">
              <span class="wtd-meta-chip">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                ${escapeHtml(item.duration)}
              </span>
              <span class="wtd-meta-chip wtd-meta-chip--season">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>
                ${escapeHtml(item.bestTime)}
              </span>
            </div>
            <div class="wtd-card__footer">
              <a class="wtd-card__cta" href="#experience/${item.id}" data-open-experience="${item.id}">
                <span>${ctaLabel}</span>
                <span class="wtd-card__arrow" aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    syncWishlistUI();
  }

  /* ========================================================================
     Full 9-Block Editorial Sublink View (#experience/<id>)
     ======================================================================== */
  function renderSublinkView(item) {
    if (!sublinkContent) return;

    const idx = ITEMS.findIndex((i) => i.id === item.id);
    const prevItem = ITEMS[(idx - 1 + ITEMS.length) % ITEMS.length];
    const nextItem = ITEMS[(idx + 1) % ITEMS.length];
    const relatedItems = (item.relatedIds || [])
      .map((rid) => ITEMS.find((i) => i.id === rid))
      .filter(Boolean);

    const customizeHref = `index.html?experience=${encodeURIComponent(item.id)}#book-now`;
    const waDigits = getWhatsAppDigits();
    const askHref = buildPlannerUrl(item.whatsappPrompt || `Hello Ceylon Voyage, I'm interested in ${item.title}.`, customizeHref);
    const askExternalAttrs = waDigits ? ' target="_blank" rel="noopener noreferrer"' : '';
    const savedNow = isSaved(item.id);

    const locationsHtml = (item.locations && item.locations.length) ? `
      <div class="wtd-sub-block">
        <span class="wtd-sub-kicker">Top Sri Lanka Locations</span>
        <h3 class="wtd-sub-h3">Where to Experience It Best</h3>
        <div class="wtd-sub-loc-grid">
          ${item.locations.map((loc) => `
            <div class="wtd-sub-loc-card">
              <h4>${escapeHtml(loc.name)}</h4>
              <p>${escapeHtml(loc.detail)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const itineraryHtml = (item.itineraryFlow && item.itineraryFlow.length) ? `
      <div class="wtd-sub-block">
        <span class="wtd-sub-kicker">${item.id === 'suggested-itineraries' ? 'Pacing Blueprints' : 'Day-by-Day Route Flow'}</span>
        <h3 class="wtd-sub-h3">${escapeHtml(item.itineraryTitle || 'Suggested Itinerary Flow')}</h3>
        <ol class="wtd-timeline">
          ${item.itineraryFlow.map((step, i) => `
            <li class="wtd-timeline__item">
              <span class="wtd-timeline__dot" aria-hidden="true">${i + 1}</span>
              <div class="wtd-timeline__body">
                <strong>${escapeHtml(step.day)}</strong>
                <p>${escapeHtml(step.detail)}</p>
              </div>
            </li>
          `).join('')}
        </ol>
      </div>
    ` : '';

    const verifiedLinksHtml = (item.pairsDestinations || [])
      .filter((destId) => Boolean(DESTINATION_NAMES[destId]))
      .map((destId) => `
        <a class="wtd-dest-chip" href="destinations.html#destination/${encodeURIComponent(destId)}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${escapeHtml(DESTINATION_NAMES[destId])}</span>
          <span class="wtd-dest-chip__arrow" aria-hidden="true">&rarr;</span>
        </a>
      `).join('');

    const regionalChipsHtml = (item.regionalMentions || [])
      .map((hub) => `
        <span class="wtd-region-chip" title="Regional stop woven into this route">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/></svg>
          <span>${escapeHtml(hub)}</span>
          <small>Regional Hub</small>
        </span>
      `).join('');

    sublinkContent.innerHTML = `
      <!-- Sticky Top Utility Bar -->
      <div class="wtd-sub-topbar">
        <button type="button" class="wtd-sub-back" id="exp-sublink-back">
          <span aria-hidden="true">&larr;</span>
          <span>All Experiences</span>
        </button>
        <div class="wtd-sub-topbar__actions">
          <button type="button" class="wtd-sub-share" id="exp-sublink-copy" data-copy-link="${escapeHtml(item.id)}" aria-label="Copy shareable link to ${escapeHtml(item.title)}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            <span>Share Link</span>
          </button>
          <button type="button" class="wtd-sub-close" id="exp-sublink-close" aria-label="Close experience guide">&times;</button>
        </div>
      </div>

      <!-- BLOCK 1: Editorial Headline, Sub-Tagline and Hero Image -->
      <header class="wtd-sub-hero">
        <img class="wtd-sub-hero__img" src="${item.image}" alt="${escapeHtml(item.headline)} — Ceylon Voyage Sri Lanka" width="1200" height="720">
        <div class="wtd-sub-hero__scrim" aria-hidden="true"></div>
        <div class="wtd-sub-hero__inner">
          <div class="wtd-sub-breadcrumb">
            <span>Things to Do</span>
            <span aria-hidden="true">/</span>
            <span>${escapeHtml(item.collectionLabel)}</span>
            <span aria-hidden="true">/</span>
            <span>${escapeHtml(item.title)}</span>
          </div>
          <div class="wtd-sub-hero__badges">
            <span class="wtd-sub-badge">${escapeHtml(formatCats(item.categories))}</span>
            ${item.days ? `<span class="wtd-sub-badge wtd-sub-badge--gold">${escapeHtml(item.days)}</span>` : ''}
          </div>
          <h2 class="wtd-sub-title" id="exp-sublink-title">${escapeHtml(item.headline)}</h2>
          <p class="wtd-sub-tagline">${escapeHtml(item.subTagline)}</p>
        </div>
      </header>

      <div class="wtd-sub-body">
        <!-- BLOCK 2: Full 2-Paragraph Quiet-Luxury Overview -->
        <section class="wtd-sub-block wtd-sub-overview" aria-label="Experience overview">
          ${item.overview.map((para) => `<p>${escapeHtml(para)}</p>`).join('')}
        </section>

        <!-- BLOCK 3: At-a-Glance Metadata Strip -->
        <section class="wtd-sub-meta-grid" aria-label="Practical travel details">
          <div class="wtd-sub-meta-card">
            <span class="wtd-sub-meta-card__label">Duration / Days</span>
            <strong class="wtd-sub-meta-card__val">${escapeHtml(item.duration)}</strong>
            ${item.durationNote ? `<span class="wtd-sub-meta-card__note">${escapeHtml(item.durationNote)}</span>` : ''}
          </div>
          <div class="wtd-sub-meta-card">
            <span class="wtd-sub-meta-card__label">Best Months</span>
            <strong class="wtd-sub-meta-card__val">${escapeHtml(item.bestTime)}</strong>
            <span class="wtd-sub-meta-card__note">${escapeHtml(item.bestTimeDetail)}</span>
          </div>
          <div class="wtd-sub-meta-card">
            <span class="wtd-sub-meta-card__label">Physical Pace and Travelers</span>
            <strong class="wtd-sub-meta-card__val">${escapeHtml(item.pace.split('·')[0].trim())}</strong>
            <span class="wtd-sub-meta-card__note">${escapeHtml((item.pace.split('·')[1] || '').trim())}</span>
          </div>
          <div class="wtd-sub-meta-card">
            <span class="wtd-sub-meta-card__label">Private Format</span>
            <strong class="wtd-sub-meta-card__val">100% Private Guided</strong>
            <span class="wtd-sub-meta-card__note">${escapeHtml(item.privateFormat)}</span>
          </div>
        </section>

        <!-- Locations OR Day-by-Day Itinerary Flow -->
        ${locationsHtml}
        ${itineraryHtml}

        <!-- BLOCK 4: Top Highlights and Sub-Activities -->
        <section class="wtd-sub-block">
          <span class="wtd-sub-kicker">Signature Moments</span>
          <h3 class="wtd-sub-h3">Highlights and What You Can Do</h3>
          <ul class="wtd-sub-list">
            ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </section>

        <!-- BLOCK 5: Insider Local Tip -->
        <aside class="wtd-sub-tip" aria-label="Insider Local Tip">
          <div class="wtd-sub-tip__head">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
            <span>Insider Local Tip · Colombo Desk</span>
          </div>
          <p>${escapeHtml(item.localTip)}</p>
        </aside>

        <!-- BLOCK 6: What Ceylon Voyage Arranges -->
        <section class="wtd-sub-arranges">
          <span class="wtd-sub-kicker wtd-sub-kicker--light">Private Logistics and Ethical Guarantees</span>
          <h3 class="wtd-sub-h3 wtd-sub-h3--light">What Ceylon Voyage Arranges</h3>
          <ul class="wtd-sub-arranges__list">
            ${item.arranges.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
          </ul>
        </section>

        <!-- BLOCK 7: Pairs Best With (Verified destinations.html links + Regional Chips) -->
        <section class="wtd-sub-block">
          <span class="wtd-sub-kicker">Destination Cross-Links</span>
          <h3 class="wtd-sub-h3">Pairs Best With</h3>
          <div class="wtd-sub-chips">
            ${verifiedLinksHtml}
            ${regionalChipsHtml}
          </div>
        </section>

        <!-- BLOCK 8: Pre-Filled Action CTAs -->
        <section class="wtd-sub-cta-box" aria-label="Plan this experience">
          <div class="wtd-sub-cta-box__text">
            <span class="wtd-sub-kicker">Ready to Shape Your Route?</span>
            <h3>Weave ${escapeHtml(item.title)} into Your Private Trip</h3>
          </div>
          <div class="wtd-sub-cta-box__actions">
            <button type="button" class="wtd-btn wtd-btn--save${savedNow ? ' is-saved' : ''}" data-wishlist-toggle="${item.id}" aria-pressed="${savedNow}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span data-wishlist-label>${savedNow ? 'Saved in My Trip ✓' : 'Add to My Trip'}</span>
            </button>
            <a class="wtd-btn wtd-btn--gold" href="${customizeHref}">
              <span>Customize This Experience</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a class="wtd-btn wtd-btn--outline" href="${askHref}"${askExternalAttrs}>
              <span>Ask a Local Planner</span>
            </a>
          </div>
        </section>

        <!-- BLOCK 9: Related and Next Experience Quick Links -->
        <nav class="wtd-sub-related" aria-label="Continue exploring experiences">
          <div class="wtd-sub-related__head">
            <span class="wtd-sub-kicker">Continue Exploring</span>
            <h3 class="wtd-sub-h3">Related Sri Lanka Guides</h3>
          </div>
          <div class="wtd-sub-related__grid">
            ${relatedItems.map((rel) => `
              <a class="wtd-rel-card" href="#experience/${rel.id}" data-open-experience="${rel.id}">
                <img src="${rel.image}" alt="${escapeHtml(rel.title)}" width="320" height="220" loading="lazy">
                <div class="wtd-rel-card__body">
                  <span>${escapeHtml(rel.collectionLabel)}</span>
                  <strong>${escapeHtml(rel.title)}</strong>
                </div>
              </a>
            `).join('')}
          </div>
          <div class="wtd-sub-pager">
            <a class="wtd-sub-pager__link" href="#experience/${prevItem.id}" data-open-experience="${prevItem.id}">
              <span aria-hidden="true">&larr;</span>
              <span>Previous: <strong>${escapeHtml(prevItem.title)}</strong></span>
            </a>
            <a class="wtd-sub-pager__link wtd-sub-pager__link--next" href="#experience/${nextItem.id}" data-open-experience="${nextItem.id}">
              <span>Next: <strong>${escapeHtml(nextItem.title)}</strong></span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </nav>
      </div>
    `;
  }

  function openExperience(id, options = {}) {
    const item = ITEMS.find((i) => i.id === id);
    if (!item || !sublinkModal) return;

    if (!activeExperienceId && options.triggerEl) {
      lastTriggerEl = options.triggerEl;
    }
    activeExperienceId = item.id;
    renderSublinkView(item);

    sublinkModal.classList.add('is-open');
    sublinkModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    document.title = `${item.headline} — Things to Do in Sri Lanka | Ceylon Voyage`;

    if (sublinkPanel) sublinkPanel.scrollTop = 0;

    if (options.updateHash !== false) {
      const targetHash = `#experience/${item.id}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState({ experienceId: item.id }, '', targetHash);
        } catch {
          window.location.hash = targetHash;
        }
      }
    }

    const closeBtn = document.getElementById('exp-sublink-close');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeExperience(options = {}) {
    if (!sublinkModal || !activeExperienceId) return;
    activeExperienceId = null;
    sublinkModal.classList.remove('is-open');
    sublinkModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    document.title = BASE_TITLE;

    if (options.updateHash !== false && /^#experience\//.test(window.location.hash)) {
      try {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch {
        window.location.hash = '';
      }
    }

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus({ preventScroll: true });
    }
    lastTriggerEl = null;
  }

  function parseExperienceHash() {
    const match = window.location.hash.match(/^#experience\/([a-z0-9-]+)$/i);
    return match ? match[1].toLowerCase() : null;
  }

  function syncFromHash() {
    const hashId = parseExperienceHash();
    if (hashId && ITEMS.some((i) => i.id === hashId)) {
      openExperience(hashId, { updateHash: false });
    } else if (activeExperienceId) {
      closeExperience({ updateHash: false });
    }
  }

  /* ========================================================================
     Wishlist Slide-Over Drawer Open / Close
     ======================================================================== */
  function setWishlistDrawerOpen(isOpen) {
    if (!wishlistDrawer) return;
    wishlistDrawer.classList.toggle('is-open', isOpen);
    wishlistDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('no-scroll', isOpen || Boolean(activeExperienceId));
    if (isOpen) {
      renderWishlistDrawer();
      const closeBtn = document.getElementById('wtd-wishlist-close');
      if (closeBtn) closeBtn.focus();
    }
  }

  /* ========================================================================
     Dual-Monsoon Seasonal Finder & FAQ Accordion Interactions
     ======================================================================== */
  function initSeasonalFinder() {
    const tabs = Array.from(document.querySelectorAll('[data-season-tab]'));
    const panels = Array.from(document.querySelectorAll('[data-season-panel]'));
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-season-tab');
        tabs.forEach((t) => {
          const isCur = t === tab;
          t.classList.toggle('is-active', isCur);
          t.setAttribute('aria-selected', String(isCur));
        });
        panels.forEach((p) => {
          const match = p.getAttribute('data-season-panel') === target;
          p.hidden = !match;
          p.classList.toggle('is-active', match);
        });
      });
    });
  }

  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll('[data-faq-trigger]'));
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.wtd-faq-item');
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const willOpen = btn.getAttribute('aria-expanded') !== 'true';

        // Close siblings for tidy editorial scan
        triggers.forEach((other) => {
          if (other === btn) return;
          other.setAttribute('aria-expanded', 'false');
          const otherItem = other.closest('.wtd-faq-item');
          if (otherItem) otherItem.classList.remove('is-open');
          const otherPanel = document.getElementById(other.getAttribute('aria-controls') || '');
          if (otherPanel) otherPanel.hidden = true;
        });

        btn.setAttribute('aria-expanded', String(willOpen));
        if (item) item.classList.toggle('is-open', willOpen);
        if (panel) panel.hidden = !willOpen;
      });
    });
  }

  /* ========================================================================
     Global Delegated Event Wiring
     ======================================================================== */
  function bindEvents() {
    document.addEventListener('click', (e) => {
      // 1. Wishlist toggle on any card or inside sublink view
      const wishToggle = e.target.closest('[data-wishlist-toggle]');
      if (wishToggle) {
        e.preventDefault();
        e.stopPropagation();
        const id = wishToggle.getAttribute('data-wishlist-toggle');
        const item = ITEMS.find((i) => i.id === id);
        if (item) toggleWishlistItem(item);
        return;
      }

      // 2. Remove from wishlist drawer
      const removeBtn = e.target.closest('[data-remove-wishlist]');
      if (removeBtn) {
        e.preventDefault();
        removeWishlistId(removeBtn.getAttribute('data-remove-wishlist'));
        return;
      }

      // 3. Open wishlist drawer
      if (e.target.closest('[data-open-wishlist]')) {
        e.preventDefault();
        setWishlistDrawerOpen(true);
        return;
      }

      // 4. Close wishlist drawer
      if (e.target.closest('#wtd-wishlist-close') || e.target.closest('#wtd-wishlist-backdrop')) {
        e.preventDefault();
        setWishlistDrawerOpen(false);
        return;
      }

      // 5. Open any #experience/<id> sublink (cards, seasonal pills, combos, related links, wishlist items)
      const openLink = e.target.closest('[data-open-experience]');
      if (openLink) {
        const expId = openLink.getAttribute('data-open-experience');
        if (ITEMS.some((i) => i.id === expId)) {
          e.preventDefault();
          if (wishlistDrawer && wishlistDrawer.classList.contains('is-open')) {
            setWishlistDrawerOpen(false);
          }
          openExperience(expId, { triggerEl: openLink });
        }
        return;
      }

      // 5b. Clicking anywhere on an experience card (outside buttons/links) also opens its sublink
      const cardEl = e.target.closest('.wtd-card[data-wtd-id], .wtd-sig-card[data-wtd-id]');
      if (cardEl && !e.target.closest('button, a')) {
        const expId = cardEl.getAttribute('data-wtd-id');
        if (ITEMS.some((i) => i.id === expId)) {
          openExperience(expId, { triggerEl: cardEl.querySelector('[data-open-experience]') || cardEl });
          return;
        }
      }

      // 6. Close sublink view
      if (
        e.target.closest('#exp-sublink-close') ||
        e.target.closest('#exp-sublink-back') ||
        e.target === sublinkModal
      ) {
        e.preventDefault();
        closeExperience();
        return;
      }

      // 7. Copy shareable sublink URL
      const copyBtn = e.target.closest('#exp-sublink-copy');
      if (copyBtn) {
        const expId = copyBtn.getAttribute('data-copy-link');
        const shareUrl = `${window.location.origin}${window.location.pathname}#experience/${expId}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(
            () => showToast('Experience link copied to clipboard'),
            () => showToast('Copy the URL from your address bar to share')
          );
        } else {
          showToast('Copy the URL from your address bar to share');
        }
        return;
      }

      // 8. Directory tabs, theme pills, season pills & empty-state reset
      const tabBtn = e.target.closest('[data-wtd-tab]');
      if (tabBtn) {
        activeTab = tabBtn.getAttribute('data-wtd-tab') || 'experience';
        renderGrid();
        return;
      }

      const catBtn = e.target.closest('[data-wtd-cat]');
      if (catBtn) {
        activeCategory = catBtn.getAttribute('data-wtd-cat') || 'all';
        renderGrid();
        return;
      }

      const seasonBtn = e.target.closest('[data-wtd-season]');
      if (seasonBtn) {
        activeSeason = seasonBtn.getAttribute('data-wtd-season') || 'all';
        renderGrid();
        return;
      }

      if (e.target.closest('[data-wtd-reset]')) {
        activeTab = 'all';
        activeCategory = 'all';
        activeSeason = 'all';
        searchQuery = '';
        const input = document.getElementById('wtd-search-input');
        if (input) input.value = '';
        renderGrid();
        return;
      }

      if (e.target.closest('#wtd-search-clear')) {
        searchQuery = '';
        const input = document.getElementById('wtd-search-input');
        if (input) {
          input.value = '';
          input.focus();
        }
        renderGrid();
      }
    });

    // Instant Search Input
    const searchInput = document.getElementById('wtd-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        renderGrid();
      });
    }

    // Escape closes active modal/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (wishlistDrawer && wishlistDrawer.classList.contains('is-open')) {
        setWishlistDrawerOpen(false);
      } else if (activeExperienceId) {
        closeExperience();
      }
    });

    // Browser Back/Forward & direct hash navigation
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
  }

  /* ========================================================================
     Initialize
     ======================================================================== */
  hydrateSiteConfig();
  renderAppShell();
  renderGrid();
  initSeasonalFinder();
  initFaqAccordion();
  bindEvents();
  syncWishlistUI();
  syncFromHash();

  // Dynamic footer year
  const footerYear = document.getElementById('footer-year');
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());
})();
