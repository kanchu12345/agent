/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — 39 Destinations Catalog, Filters, Wishlist & Modal
   Aligned with docs/destinations-copy-deck.md & window.SITE_CONFIG
   ========================================================================== */

(() => {
  'use strict';

  const WISHLIST_STORAGE_KEY = 'ceylon_voyage_wishlist';

  const REGION_META = {
    'west-gateway': {
      title: 'Colombo, Negombo and West Coast',
      seasonBadge: 'Nov – Apr · Year-Round Gateway'
    },
    'cultural-triangle': {
      title: 'The Cultural Triangle',
      seasonBadge: 'Year-Round · Driest Jan – Sep'
    },
    'hill-country': {
      title: 'Kandy and The Hill Country',
      seasonBadge: 'Dec – Apr and Jul – Aug'
    },
    'deep-south': {
      title: 'The Deep South and Southwest Coast',
      seasonBadge: 'Nov – Apr'
    },
    'east-coast': {
      title: 'The Sunlit East Coast',
      seasonBadge: 'May – Sep'
    },
    'wild-north': {
      title: 'The Wild North and Rainforest Interior',
      seasonBadge: 'Off-the-Beaten-Path'
    }
  };

  const DESTINATIONS = [
    {
      id: 'adams-peak',
      name: "Adam's Peak",
      subtitle: 'Sri Pada',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: ['Hill Country'],
      regionId: 'hill-country',
      regionLabel: 'Hill Country · Sabaragamuwa / Central Border',
      province: 'Sabaragamuwa Province',
      unesco: true,
      unescoSite: 'Central Highlands of Sri Lanka (2010)',
      driveFromCmb: '4 – 4.5 hrs',
      bestTime: 'Dec – May',
      seasons: ['nov-apr'],
      idealStay: '1–2 Nights',
      tagline: 'Ascend five thousand lantern-lit steps through cloud forest to greet dawn above Sri Lanka’s peaks.',
      description: 'Revered by Buddhists, Hindus, Christians, and Muslims alike, Sri Pada rises 2,243 metres above the misty slopes of Peak Wilderness Sanctuary. During the pilgrimage season, a ribbon of warm light winds up the mountainside overnight as travelers and locals climb quietly toward the sacred summit shrine. When first light breaks, the peak casts a crisp triangular shadow across the clouds below.',
      images: ['assets/images/sltda/adams-peak.webp'],
      highlights: [
        'Lantern-lit pre-dawn ascent of 5,500 stone steps to the 2,243m sacred summit shrine',
        'Rare triangular summit shadow cast across low-lying valleys at sunrise',
        'Views across Peak Wilderness cloud forest and the emerald Hatton tea valleys below'
      ],
      insiderTip: 'Begin climbing from Nallathanniya around 2:00 AM on a weekday with a warm fleece, avoiding full-moon Poya nights when local pilgrimage trails are busiest.',
      pairsWellWith: [
        { label: 'Kitulgala', id: 'kitulgala' },
        { label: 'Nuwara Eliya', id: 'nuwara-eliya' },
        { label: 'Hatton', id: null },
        { label: 'Ratnapura', id: 'ratnapura' }
      ],
      keywords: 'sri pada pilgrimage hike sunrise cloud forest mountain sacred climb'
    },
    {
      id: 'anuradhapura',
      name: 'Anuradhapura',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: [],
      regionId: 'cultural-triangle',
      regionLabel: 'Cultural Triangle · North Central Province',
      province: 'North Central Province',
      unesco: true,
      unescoSite: 'Sacred City of Anuradhapura (1982)',
      driveFromCmb: '3.5 – 4 hrs',
      bestTime: 'Jan – Sep',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Walk beneath colossal brick stupas and sacred fig boughs where Sri Lankan civilization began.',
      description: 'For over a millennium, Anuradhapura stood as Sri Lanka’s first royal capital and one of the great hydraulic cities of the ancient world. Today its whitewashed domes, carved moonstones, and lotus-filled stone reservoirs remain a living spiritual centre where pilgrims lay jasmine beneath the 2,300-year-old Jaya Sri Maha Bodhi tree. Exploring the leafy monastic ruins by morning bicycle or private car reveals the quiet grandeur of early island history.',
      images: ['assets/images/sltda/anuradhapura.webp'],
      highlights: [
        'Jaya Sri Maha Bodhi — the world’s oldest historically documented planted tree (288 BCE)',
        'Monumental brick stupas of Ruwanwelisaya, Jetavanaramaya, and Abhayagiri Monastery',
        'Sunset climb up nearby Mihintale, celebrated as the birthplace of Sri Lankan Buddhism'
      ],
      insiderTip: 'Carry clean socks alongside modest temple attire — ancient granite courtyards around the stupas absorb fierce midday heat after 10:00 AM.',
      pairsWellWith: [
        { label: 'Wilpattu National Park', id: 'wilpattu' },
        { label: 'Sigiriya', id: 'sigiriya' },
        { label: 'Polonnaruwa', id: 'polonnaruwa' },
        { label: 'Mannar', id: 'mannar' }
      ],
      keywords: 'ancient kingdom stupas ruins bodhi tree mihintale cycling temple unesco'
    },
    {
      id: 'arugam-bay',
      name: 'Arugam Bay',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'east-coast',
      regionLabel: 'East Coast · Eastern Province',
      province: 'Eastern Province',
      unesco: false,
      driveFromCmb: '6.5 – 7.5 hrs',
      bestTime: 'May – Sep',
      seasons: ['may-sep'],
      idealStay: '2–4 Nights',
      tagline: 'Long right-hand Indian Ocean swells, mangrove lagoons, and barefoot east-coast mornings warmed by summer sun.',
      description: 'When southwestern shores turn breezy between May and September, Arugam Bay wakes into Sri Lanka’s most relaxed coastal outpost. Beyond its internationally prized right-hand point breaks, the bay opens onto quiet wildlife country — where dawn paddleboats glide through Pottuvil Lagoon past wild elephants and open-bill storks. Unhurried beach cafés and palm-shaded cabanas invite you to slow down for several sunlit days.',
      images: ['assets/images/sltda/arugambay.webp'],
      highlights: [
        'Main Point, Whiskey Point, and Peanut Farm right-hand surf breaks for every skill level',
        'Quiet dawn boat safari along Pottuvil Lagoon for wild elephants and mangrove birdlife',
        'Half-day wildlife excursions into neighboring Kumana National Park’s bird-rich wetlands'
      ],
      insiderTip: 'Even if you do not surf, schedule a 6:00 AM Pottuvil Lagoon canoe ride followed by a visit to Kudumbigala’s rocky forest monastery for sweeping coastal views.',
      pairsWellWith: [
        { label: 'Ella', id: 'ella' },
        { label: 'Yala National Park', id: 'yala' },
        { label: 'Pasikudah', id: 'pasikudah' }
      ],
      keywords: 'surf waves pottuvil lagoon kumana east coast summer beach cabanas'
    },
    {
      id: 'batticaloa',
      name: 'Batticaloa',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: ['Culture and Heritage'],
      regionId: 'east-coast',
      regionLabel: 'East Coast · Eastern Province',
      province: 'Eastern Province',
      unesco: false,
      driveFromCmb: '6.5 – 7 hrs',
      bestTime: 'May – Sep',
      seasons: ['may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Lagoon islands linked by old bridges, Dutch ramparts, handloom ateliers, and quiet eastern beaches.',
      description: 'Spread across low-lying islands threaded together by scenic causeways, Batticaloa moves to a gentle, deeply authentic eastern Sri Lankan rhythm. Mornings begin along the deserted sweep of Kallady Beach before wandering the 17th-century Dutch Fort beside shimmering lagoon waters famed in local folklore for "singing fish." Its rich Tamil culinary heritage and handloom weaving workshops reward curious travelers stepping off the standard tourist loop.',
      images: ['assets/images/sltda/batticaloa.webp'],
      highlights: [
        '17th-century Batticaloa Dutch Fort overlooking the tranquil lagoon and fishing boats',
        'Sunrise walks on Kallady Beach and folklore of the musical "singing fish" near Kallady Bridge',
        'Authentic eastern Tamil seafood curries, traditional handloom ateliers, and quiet lagoon causeways'
      ],
      insiderTip: 'Pause at a traditional Kattankudy or Batticaloa handloom studio en route north to Pasikudah — the region’s cotton sarongs and table linens are woven by hand.',
      pairsWellWith: [
        { label: 'Pasikudah', id: 'pasikudah' },
        { label: 'Kalkudah', id: 'kalkudah' },
        { label: 'Polonnaruwa', id: 'polonnaruwa' }
      ],
      keywords: 'lagoon fort handloom tamil food kallady singing fish east coast'
    },
    {
      id: 'bentota',
      name: 'Bentota',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'west-gateway',
      regionLabel: 'Southwest Coast · Southern Province',
      province: 'Southern Province',
      unesco: false,
      driveFromCmb: '1.5 – 2 hrs',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr'],
      idealStay: '2–3 Nights',
      tagline: 'Wide golden sands, calm mangrove rivers, and Geoffrey Bawa’s poetic tropical-modernist gardens near the sea.',
      description: 'Just ninety minutes down the Southern Expressway from Colombo Airport, Bentota offers an effortless transition between resort serenity and Sri Lankan design heritage. Broad, uncrowded beaches curve beside a glassy river lined with tangled mangroves, kingfishers, and water monitors. Inland, the tranquil estate gardens crafted by Sri Lanka’s celebrated architect Geoffrey Bawa and his brother Bevis turn a coastal stay into a quietly cultured retreat.',
      images: ['assets/images/sltda/bentota.webp'],
      highlights: [
        'Private guided visits to Geoffrey Bawa’s Lunuganga Country Estate and Bevis Bawa’s Brief Garden',
        'Early-morning boat safari winding through Bentota River’s quiet mangrove tunnels',
        'Broad golden shoreline ideal for calm winter swimming, paddling, and unhurried resort stays'
      ],
      insiderTip: 'Reserve a garden tour and lunch on the terrace at Lunuganga Estate in advance — late afternoon light across Dedduwa Lake is extraordinary.',
      pairsWellWith: [
        { label: 'Galle', id: 'galle' },
        { label: 'Beruwala', id: 'beruwala' },
        { label: 'Colombo', id: 'colombo' }
      ],
      keywords: 'geoffrey bawa lunuganga brief garden river mangrove beach resort'
    },
    {
      id: 'beruwala',
      name: 'Beruwala',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'west-gateway',
      regionLabel: 'Southwest Coast · Western Province',
      province: 'Western Province',
      unesco: false,
      driveFromCmb: '1.5 – 2 hrs',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr'],
      idealStay: '1–3 Nights',
      tagline: 'Reef-sheltered Golden Mile waters, heritage Ayurveda sanctuaries, and Sri Lanka’s earliest Arab coastal history.',
      description: 'Set just north of Bentota, Beruwala pairs calm, reef-protected swimming coves with over a millennium of Indian Ocean maritime heritage. Its clifftop Masjid-ul-Abrar marks Sri Lanka’s oldest recorded Muslim settlement, while nearby Barberyn Island’s colonial lighthouse keeps watch across fishing catamarans. Today, Beruwala is especially prized by travelers seeking authentic physician-led Ayurveda wellness stays beside warm winter seas.',
      images: ['assets/images/sltda/beruwela.webp'],
      highlights: [
        'Golden Mile reef-sheltered shoreline and authentic multi-day Ayurveda wellness retreats',
        'Clifftop Masjid-ul-Abrar mosque, tracing Arab spice-trading roots back to the 10th century',
        'Short boat crossing to Barberyn (Beruwala) Island Lighthouse and local gem-trading heritage'
      ],
      insiderTip: 'Book a morning crossing to Barberyn Island before midday breezes pick up, then return for a slow beachfront lunch overlooking the protected reef.',
      pairsWellWith: [
        { label: 'Bentota', id: 'bentota' },
        { label: 'Colombo', id: 'colombo' },
        { label: 'Hikkaduwa', id: 'hikkaduwa' }
      ],
      keywords: 'ayurveda wellness lighthouse reef swimming masjid-ul-abrar beach'
    },
    {
      id: 'bundala',
      name: 'Bundala National Park',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      secondaryTags: [],
      regionId: 'deep-south',
      regionLabel: 'Deep South · Southern Province',
      province: 'Southern Province',
      unesco: false,
      driveFromCmb: '4.5 – 5 hrs',
      bestTime: 'Sep – Mar',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: 'Half Day / 1 Night',
      tagline: 'Quiet coastal lagoons, salt dunes, and flocks of migratory flamingos far from crowded safari tracks.',
      description: 'While nearby Yala draws crowds in pursuit of leopards, Bundala’s Ramsar-protected coastal wetlands offer an intimate, unhurried wilderness experience. Four shallow brackish lagoons weave between golden ocean dunes and dry scrub, welcoming over 190 resident and migratory bird species — including vibrant flocks of greater flamingos each winter. Along peaceful sandy tracks, private 4×4 jeeps regularly pass marsh crocodiles, wild elephants, and spotted deer with scarcely another vehicle in sight.',
      images: ['assets/images/sltda/bundala.webp'],
      highlights: [
        'Ramsar coastal wetland hosting 190+ bird species, including winter flocks of greater flamingos',
        'Quiet, uncrowded 4×4 jeep tracks winding past salt pans, coastal dunes, and basking mugger crocodiles',
        'Secluded shoreline serving as a nesting ground for all five visiting marine turtle species'
      ],
      insiderTip: 'Bundala stays open when Yala Block 1 observes its annual September–October conservation rest, making it an ideal autumn safari pairing from the Deep South.',
      pairsWellWith: [
        { label: 'Yala National Park', id: 'yala' },
        { label: 'Hambantota', id: 'hambantota' },
        { label: 'Ella', id: 'ella' }
      ],
      keywords: 'flamingos birds birdwatching ramsar wetland safari crocodiles dunes'
    },
    {
      id: 'colombo',
      name: 'Colombo',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: ['City and Culture'],
      regionId: 'west-gateway',
      regionLabel: 'West Gateway · Western Province',
      province: 'Western Province',
      unesco: false,
      driveFromCmb: '45 – 60 mins',
      bestTime: 'Year-Round',
      seasons: ['nov-apr', 'may-sep', 'year-round'],
      idealStay: '1–2 Nights',
      tagline: 'Colonial verandas, Geoffrey Bawa residences, spiced street flavors, and contemporary dining beside the Indian Ocean.',
      description: 'Far more than an airport transit stop, Colombo rewards a thoughtful twenty-four or forty-eight hours with an engaging blend of old-world Ceylon elegance and modern creative energy. Stroll past arched colonnades in Colombo Fort, step inside Geoffrey Bawa’s atmospheric Number 11 townhouse, and watch kites rise above Galle Face Green at sunset. From aromatic Pettah spice lanes to acclaimed contemporary Sri Lankan kitchens, the capital sets a vibrant tone for your journey.',
      images: ['assets/images/sltda/colombo.webp'],
      highlights: [
        'Geoffrey Bawa’s Number 11 residence, Gangaramaya Temple, and serene Seema Malaka lake pavilion',
        'Guided Pettah spice-market walks, historic Dutch Hospital courtyard, and Galle Face sunset snacks',
        'Contemporary Sri Lankan fine dining, single-origin Ceylon tea lounges, and indie design boutiques'
      ],
      insiderTip: 'Save Colombo for your final night before flying home — you can shop calmly at curated local design boutiques like Barefoot or Paradise Road without carrying gifts across the island.',
      pairsWellWith: [
        { label: 'Negombo', id: 'negombo' },
        { label: 'Bentota', id: 'bentota' },
        { label: 'Galle', id: 'galle' }
      ],
      keywords: 'capital city dining street food pettah bawa galle face shopping tea'
    },
    {
      id: 'dambulla',
      name: 'Dambulla',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: [],
      regionId: 'cultural-triangle',
      regionLabel: 'Cultural Triangle · Central Province',
      province: 'Central Province',
      unesco: true,
      unescoSite: 'Rangiri Dambulla Cave Temple (1991)',
      driveFromCmb: '3 – 3.5 hrs',
      bestTime: 'Year-Round',
      seasons: ['nov-apr', 'may-sep', 'year-round'],
      idealStay: '1–2 Nights',
      tagline: 'Five candle-soft granite caves preserving two millennia of gilded Buddha statues and Kandyan rock murals.',
      description: 'Rising above the dry-zone plains of the Cultural Triangle, Dambulla’s Royal Cave Temple is the largest and best-preserved cave monastery complex in Sri Lanka. A gentle granite ascent leads into five cool sanctuary chambers adorned with 153 Buddha images and 2,100 square metres of richly pigmented murals painted across natural stone ceilings. Beyond the shrines, the bustling Dambulla wholesale produce market offers a vivid glimpse into everyday agricultural life.',
      images: ['assets/images/sltda/dambulla.webp'],
      highlights: [
        'Five rock-cut sanctuary caves housing 153 Buddha statues and 2,100 m² of historic murals',
        'Wide granite summit panoramas looking out toward Sigiriya across the northern plains',
        'Vibrant morning walks through the Dambulla Dedicated Economic Centre, Sri Lanka’s largest produce market'
      ],
      insiderTip: 'Climb Dambulla in late afternoon light around 4:00 PM — the stone path is cooler underfoot, tour buses have thinned, and golden light spills across the valley.',
      pairsWellWith: [
        { label: 'Sigiriya', id: 'sigiriya' },
        { label: 'Minneriya National Park', id: 'minneriya' },
        { label: 'Kandy', id: 'kandy' }
      ],
      keywords: 'cave temple murals buddha unesco cultural triangle market heritage'
    },
    {
      id: 'ella',
      name: 'Ella',
      category: 'hills',
      categoryLabel: 'Hill Country',
      secondaryTags: [],
      regionId: 'hill-country',
      regionLabel: 'Hill Country · Uva Province',
      province: 'Uva Province',
      unesco: false,
      driveFromCmb: '5.5 – 6.5 hrs',
      bestTime: 'Jan – Apr and Jul – Aug',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '2–3 Nights',
      tagline: 'Misty emerald valleys, a historic stone railway viaduct, and unhurried ridge walks above clouds.',
      description: 'Perched high where Sri Lanka’s central highlands drop abruptly toward the southern plains, Ella is the island’s favorite mountain sanctuary for slow mornings and easy ridge walks. Watch the iconic blue highland train glide across the colonial Nine Arch Bridge framed by jungle canopy, climb Little Adam’s Peak at first light, and linger over freshly brewed Uva tea looking out through Ella Gap. Despite its charm, a short drive into surrounding tea estates quickly restores total quiet.',
      images: ['assets/images/sltda/ella.webp'],
      highlights: [
        'Historic Nine Arch Bridge stone viaduct framed by dense jungle and passing blue highland trains',
        'Gentle sunrise ascent of Little Adam’s Peak and deeper ridge trek up Ella Rock',
        'Artisanal Halpewatte tea factory tastings, Ravana Falls, and panoramic hillside café culture'
      ],
      insiderTip: 'Ask your chauffeur-guide to drop you at Nanu Oya Station for the 3-hour scenic train leg into Ella while your luggage travels smoothly ahead by private car.',
      pairsWellWith: [
        { label: 'Nuwara Eliya', id: 'nuwara-eliya' },
        { label: 'Horton Plains', id: 'horton-plains' },
        { label: 'Yala National Park', id: 'yala' }
      ],
      keywords: 'nine arch bridge train tea hike mountain little adams peak ravana falls'
    },
    {
      id: 'galle',
      name: 'Galle',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: ['Culture and Heritage'],
      regionId: 'deep-south',
      regionLabel: 'South Coast · Southern Province',
      province: 'Southern Province',
      unesco: true,
      unescoSite: 'Old Town of Galle and its Fortifications (1988)',
      driveFromCmb: '2 – 2.5 hrs',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr'],
      idealStay: '1–2 Nights',
      tagline: 'Coral-stone Dutch ramparts, shuttered courtyard mansions, and golden sunset strolls beside the Indian Ocean lighthouse.',
      description: 'Built first by the Portuguese and fortified in coral and granite by the Dutch in the 17th century, Galle Fort is Sri Lanka’s most atmospheric living heritage town. Inside its sea-battered walls, narrow cobbled lanes reveal arched verandas, independent jewelers, contemporary bookshops, and serene boutique mansions tucked behind tall wooden doors. At dusk, locals and travelers gather along Flag Rock and the white Galle Lighthouse as ocean waves crash against the bastions below.',
      images: ['assets/images/sltda/galle.webp'],
      highlights: [
        'Sunset walk along the UNESCO-listed Dutch Fort ramparts from Flag Rock to Galle Lighthouse',
        'Cobblestone Pedlar and Church Streets lined with heritage courtyard villas, galleries, and craft boutiques',
        '1755 Dutch Reformed Church, Maritime Archaeology Museum, and acclaimed candlelit fort dining'
      ],
      insiderTip: 'Stay at least one night inside the fort walls so you can wander the cobbled lanes at 7:30 AM before day-trippers arrive and shop shutters lift.',
      pairsWellWith: [
        { label: 'Unawatuna', id: 'unawatuna' },
        { label: 'Bentota', id: 'bentota' },
        { label: 'Weligama', id: 'weligama' }
      ],
      keywords: 'dutch fort lighthouse ramparts unesco boutique villas sunset dining heritage'
    },
    {
      id: 'hambantota',
      name: 'Hambantota',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'deep-south',
      regionLabel: 'Deep South · Southern Province',
      province: 'Southern Province',
      unesco: false,
      driveFromCmb: '3.5 – 4 hrs',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr'],
      idealStay: '1–2 Nights',
      tagline: 'Sunlit salt lagoons, sweeping southern dunes, and a seamless expressway gateway to Sri Lanka’s safaris.',
      description: 'Set along Sri Lanka’s arid, breeze-swept deep south, Hambantota offers wide horizons where shimmering salt pans meet open Indian Ocean swells. Linked directly to Colombo Airport by the Southern Expressway, it serves as a calm, well-positioned coastal base for travelers combining oceanfront resort relaxation or golf with wildlife drives. Within easy reach lie the flamingo wetlands of Bundala, the leopard tracks of Yala, and the open elephant plains of Udawalawe.',
      images: ['assets/images/sltda/hambantota.webp'],
      highlights: [
        'Geometric Maha Lewaya salt pans, historic 1803 Martello Tower, and coastal championship golf',
        'Direct expressway access linking Bundala, Yala, and Udawalawe national parks in one base',
        'Quiet side excursions to Mirijjawila Dry Zone Botanic Gardens and Madunagala natural hot springs'
      ],
      insiderTip: 'Pause along the Maha Lewaya salt pans near sunset — mirrored pink water and grazing shorebirds make one of the south’s quietest photographic stops.',
      pairsWellWith: [
        { label: 'Bundala National Park', id: 'bundala' },
        { label: 'Yala National Park', id: 'yala' },
        { label: 'Matara', id: 'matara' },
        { label: 'Udawalawe (nearby)', id: null }
      ],
      keywords: 'salt pans golf deep south expressway safari resort dunes'
    },
    {
      id: 'hikkaduwa',
      name: 'Hikkaduwa',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'deep-south',
      regionLabel: 'South Coast · Southern Province',
      province: 'Southern Province',
      unesco: false,
      driveFromCmb: '2 – 2.25 hrs',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr'],
      idealStay: '1–2 Nights',
      tagline: 'Shallow coral gardens, wild sea turtles gliding close to shore, and mellow reef swells.',
      description: 'One of Sri Lanka’s original coastal surf towns, Hikkaduwa blends easy oceanfront energy with rich nearshore marine life. On calm winter mornings, wild green sea turtles cruise effortlessly into the shallows at Turtle Beach, while reef breaks further down the bay draw beginner and intermediate surfers. Just inland, quiet lagoon excursions and Ambalangoda’s traditional devil-mask carving workshops add a memorable layer of southern folk craft.',
      images: ['assets/images/sltda/hikkaduwa.webp'],
      highlights: [
        'Respectful shoreline encounters watching wild green sea turtles graze in shallow winter water',
        'Hikkaduwa Marine National Park coral sanctuary and accessible reef surf breaks',
        'Nearby Seenigama Devale island shrine and traditional Ambalangoda hand-carved wooden mask studios'
      ],
      insiderTip: 'Visit Turtle Beach early around 7:30 AM and always observe sea turtles calmly without touching or hand-feeding them — mornings offer the clearest water.',
      pairsWellWith: [
        { label: 'Galle', id: 'galle' },
        { label: 'Bentota', id: 'bentota' },
        { label: 'Unawatuna', id: 'unawatuna' }
      ],
      keywords: 'turtles snorkeling coral reef surf ambalangoda masks south coast'
    },
    {
      id: 'horton-plains',
      name: 'Horton Plains',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      secondaryTags: ['Hill Country'],
      regionId: 'hill-country',
      regionLabel: 'Hill Country · Central Province',
      province: 'Central Province',
      unesco: true,
      unescoSite: 'Central Highlands of Sri Lanka (2010)',
      driveFromCmb: '5.5 – 6 hrs',
      bestTime: 'Jan – Apr and Jul – Aug',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: 'Half Day / 1 Day',
      tagline: 'A high-altitude cloud-forest plateau ending suddenly at World’s End — an 880-metre sheer mountain escarpment.',
      description: 'Standing more than 2,100 metres above sea level, Horton Plains feels altogether unlike tropical lowland Sri Lanka — a crisp, windswept plateau of montane tussock grass, mossy dwarf trees, and glacial-clear streams. A gentle 9.5-kilometre circular footpath leads past grazing endemic sambar deer to World’s End, where the highland shelf drops sheerly toward tea estates and distant southern plains far below. The return loop winds past the 20-metre cascade of Baker’s Falls beneath singing highland birds.',
      images: ['assets/images/sltda/horton-plains.webp'],
      highlights: [
        'Scenic 9.5 km circular plateau trail to World’s End, a sheer 880m cliff escarpment',
        'Cascading 20m Baker’s Falls tucked inside mossy UNESCO cloud forest and montane grasslands',
        'Dawn sightings of endemic Sri Lankan sambar deer, purple-faced langurs, and highland whistling thrushes'
      ],
      insiderTip: 'Enter the park gate by 6:30 AM with a picnic breakfast from your hotel — mist usually rises over the World’s End precipice between 9:30 and 10:00 AM.',
      pairsWellWith: [
        { label: 'Nuwara Eliya', id: 'nuwara-eliya' },
        { label: 'Ella', id: 'ella' },
        { label: "Adam's Peak", id: 'adams-peak' }
      ],
      keywords: 'worlds end bakers falls cloud forest trek hike sambar deer unesco'
    },
    {
      id: 'jaffna',
      name: 'Jaffna and Northern Sri Lanka',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: [],
      regionId: 'wild-north',
      regionLabel: 'The Wild North · Northern Province',
      province: 'Northern Province',
      unesco: false,
      driveFromCmb: '7 – 8.5 hrs',
      bestTime: 'Jan – Sep',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '2–3 Nights',
      tagline: 'Ochre Dravidian kovils, palmyra-lined island causeways, coral forts, and Sri Lanka’s boldest northern Tamil kitchens.',
      description: 'At the northernmost tip of the island, Jaffna reveals a distinct, sun-drenched cultural world shaped by centuries of Tamil heritage, palmyra groves, and shallow turquoise straits. Listen to temple bells echo across Nallur Kandaswamy Kovil at dusk, walk the star-shaped limestone bastions of Jaffna Fort, and cross by ferry to remote Delft Island where wild ponies roam coral-stone lanes. In the evening, gather around fiery Jaffna crab curry, fragrant kool seafood broth, and sweet palmyra jaggery.',
      images: ['assets/images/sltda/jaffna.webp'],
      highlights: [
        'Golden gopuram and atmospheric dusk pooja rituals at Nallur Kandaswamy Kovil and Jaffna Dutch Fort',
        'Causeway and ferry voyage to windswept Delft Island (wild ponies, ancient baobab, coral walls) or Nainativu',
        'Celebrated northern Tamil gastronomy: signature Jaffna crab curry, odiyal kool, and palmyra delicacies'
      ],
      insiderTip: 'Break the scenic journey north with an overnight stay in Anuradhapura or Wilpattu — or pair Jaffna effortlessly with Trincomalee across the sunlit summer months.',
      pairsWellWith: [
        { label: 'Mannar', id: 'mannar' },
        { label: 'Anuradhapura', id: 'anuradhapura' },
        { label: 'Trincomalee', id: 'trincomalee' }
      ],
      keywords: 'nallur kovil delft island tamil crab curry fort palmyra north'
    },
    {
      id: 'kalkudah',
      name: 'Kalkudah',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'east-coast',
      regionLabel: 'East Coast · Eastern Province',
      province: 'Eastern Province',
      unesco: false,
      driveFromCmb: '6 – 6.5 hrs',
      bestTime: 'May – Sep',
      seasons: ['may-sep'],
      idealStay: '2–3 Nights',
      tagline: 'A whisper-quiet sweep of pale-gold east-coast sand shaded by palms, miles from resort crowds.',
      description: 'Curving gently just south of better-known Pasikudah Bay, Kalkudah is the east coast at its most unhurried and restorative. Broad, pale-gold sands stretch for kilometres beside warm, translucent water where fishing boats slip out at sunrise and boutique beachfront hideaways sit quietly beneath coconut canopies. It is an effortless sanctuary for couples and slow travelers wanting pure Indian Ocean calm within easy day-trip distance of ancient Polonnaruwa.',
      images: ['assets/images/sltda/kalkudah.webp'],
      highlights: [
        'Miles of uncrowded pale-gold shoreline fringed by quiet coconut groves and boutique villas',
        'Warm, clear morning ocean swims and peaceful country-lane cycling between fishing villages',
        'Easy 90-minute cultural half-day excursions to UNESCO Polonnaruwa or Batticaloa Lagoon'
      ],
      insiderTip: 'Choose Kalkudah if you crave barefoot privacy and low-key luxury villas; stroll or cycle 10 minutes north whenever you want Pasikudah’s waist-deep lagoon calm.',
      pairsWellWith: [
        { label: 'Pasikudah', id: 'pasikudah' },
        { label: 'Batticaloa', id: 'batticaloa' },
        { label: 'Polonnaruwa', id: 'polonnaruwa' }
      ],
      keywords: 'quiet beach boutique villas east coast summer couples sand'
    },
    {
      id: 'kalpitiya',
      name: 'Kalpitiya',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'wild-north',
      regionLabel: 'Northwest Coast · North Western Province',
      province: 'North Western Province',
      unesco: false,
      driveFromCmb: '3 – 3.5 hrs',
      bestTime: 'May – Oct and Nov – Apr',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '2–3 Nights',
      tagline: 'Wind-swept kitesurfing lagoons, offshore pods of spinner dolphins, and untouched sandbar islands along northwestern shores.',
      description: 'Jutting narrowly between the Indian Ocean and a vast sheltered lagoon, the Kalpitiya Peninsula feels wonderfully raw and untamed. From May through October, steady thermal winds turn Kalpitiya and Kappalady Lagoons into one of Asia’s premier flat-water kitesurfing arenas, while calm November-to-April mornings bring offshore boat excursions among hundreds of leaping spinner dolphins. Intimate eco-lodges tucked among sandy dunes pair seamlessly with nearby Wilpattu leopard safaris.',
      images: ['assets/images/sltda/kalpitiya.webp'],
      highlights: [
        'World-class flat-water kitesurfing across Kalpitiya and Kappalady Lagoons (May–Oct and Dec–Feb)',
        'Dawn boat expeditions spotting large pods of wild spinner dolphins and seasonal sperm whales',
        'Snorkeling at Bar Reef Marine Sanctuary and visiting the 17th-century Kalpitiya Dutch Fort'
      ],
      insiderTip: 'Pair two sunlit nights in Kalpitiya with two nights at Wilpattu National Park — the drive between lagoon dunes and leopard forest takes barely ninety minutes.',
      pairsWellWith: [
        { label: 'Wilpattu National Park', id: 'wilpattu' },
        { label: 'Puttalam', id: 'puttalam' },
        { label: 'Negombo', id: 'negombo' }
      ],
      keywords: 'kitesurf dolphins whales bar reef lagoon sandbar eco lodge'
    },
    {
      id: 'kandy',
      name: 'Kandy',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: ['Hill Country'],
      regionId: 'hill-country',
      regionLabel: 'Hill Capital · Central Province',
      province: 'Central Province',
      unesco: true,
      unescoSite: 'Sacred City of Kandy (1988)',
      driveFromCmb: '3 – 3.5 hrs',
      bestTime: 'Dec – Apr and Jul – Aug',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Sri Lanka’s last royal hill capital, wrapped around a misty lake and dusk temple drums.',
      description: 'Cradled in a lush amphitheatre of forested hills, Kandy was the final stronghold of Sri Lanka’s Sinhalese kings and remains the living heart of island art, music, and devotion. At dusk, rhythmic Thevava drumming and lotus incense fill the lakeside Temple of the Sacred Tooth Relic as white-clad worshippers gather quietly in the courtyard. Beyond the historic centre, Peradeniya’s royal palm avenues and tranquil Udawattakele forest trails invite an unhurried pace before ascending into tea country.',
      images: ['assets/images/sltda/kandy.webp'],
      highlights: [
        'Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) during atmospheric dusk Thevava drumming',
        'Peradeniya Royal Botanical Gardens — 147 acres of royal palms, orchids, and giant Javan fig trees',
        'Morning walk through Udawattakele Forest Sanctuary, Kandy Lake circuit, and traditional Kandyan dance'
      ],
      insiderTip: 'Time your Temple of the Sacred Tooth Relic visit for the 6:30 PM evening ceremony, then dine at a quiet hillside heritage bungalow overlooking the lit valley.',
      pairsWellWith: [
        { label: 'Pinnawala', id: 'pinnawala' },
        { label: 'Knuckles Mountain Range', id: 'knuckles-range' },
        { label: 'Nuwara Eliya', id: 'nuwara-eliya' },
        { label: 'Dambulla', id: 'dambulla' }
      ],
      keywords: 'tooth relic temple lake peradeniya botanical gardens perahera unesco royal'
    },
    {
      id: 'katunayake',
      name: 'Katunayake',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: ['Airport Gateway'],
      regionId: 'west-gateway',
      regionLabel: 'West Gateway · Western Province',
      province: 'Western Province',
      unesco: false,
      driveFromCmb: '0 – 15 mins',
      bestTime: 'Year-Round',
      seasons: ['nov-apr', 'may-sep', 'year-round'],
      idealStay: 'Transit / 1 Night',
      tagline: 'Sri Lanka’s seamless international welcome — private airport pickups minutes from Negombo Lagoon and expressways.',
      description: 'Home to Bandaranaike International Airport (CMB), Katunayake is where almost every private Sri Lanka journey quietly begins and concludes. Stepping out of arrivals to find your dedicated chauffeur-guide waiting with chilled water and a cool AC vehicle removes all long-haul travel friction. With immediate access to the E03 Airport Expressway and Negombo’s breezy oceanfront just twenty minutes away, you can rest easily on arrival night or head straight inland.',
      images: ['assets/images/sltda/katunayake.webp'],
      highlights: [
        'Direct, flight-tracked chauffeur meet-and-greet right outside Bandaranaike International Airport (CMB)',
        'Fast 20-minute transfer to Negombo Lagoon resorts or 45-minute expressway run into Colombo',
        'Stress-free launchpad for private airport transfers heading directly to Sigiriya, Kandy, or Galle'
      ],
      insiderTip: 'If your international flight touches down after 8:00 PM, unwind for one calm night near Katunayake or Negombo Lagoon before starting your scenic inland drive rested at sunrise.',
      pairsWellWith: [
        { label: 'Negombo', id: 'negombo' },
        { label: 'Colombo', id: 'colombo' },
        { label: 'Sigiriya', id: 'sigiriya' },
        { label: 'Galle', id: 'galle' }
      ],
      keywords: 'airport cmb transfer pickup arrival departure gateway'
    },
    {
      id: 'kitulgala',
      name: 'Kitulgala',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      secondaryTags: [],
      regionId: 'hill-country',
      regionLabel: 'Rainforest Foothills · Sabaragamuwa Province',
      province: 'Sabaragamuwa Province',
      unesco: false,
      driveFromCmb: '2 – 2.5 hrs',
      bestTime: 'Jan – Apr and Jul – Aug',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Emerald rainforest gorges, lively Kelani River rapids, endemic birding trails, and classic cinema heritage.',
      description: 'Tucked along a forested bend of the Kelani River between Colombo and the tea highlands, Kitulgala is Sri Lanka’s spirited outdoor playground. Mornings bring exhilaration on Grade 2–3 white-water rapids or natural rock-pool canyoning beneath mossy waterfalls, while quiet afternoons across the river in Makandawa Forest Reserve reward birdwatchers with chestnut-backed owlets and hanging parrots. Cinephiles still trace the quiet riverbanks where David Lean filmed The Bridge on the River Kwai in 1957.',
      images: ['assets/images/sltda/kitulgala.webp'],
      highlights: [
        'Guided Grade 2–3 white-water rafting and waterfall canyoning along the forested Kelani River',
        'Dawn birding walks in Makandawa Forest Reserve and treks to prehistoric Belilena Cave',
        'Historic riverbank filming location of the 1957 Oscar-winning classic The Bridge on the River Kwai'
      ],
      insiderTip: 'Kitulgala makes a rewarding active half-day break on the scenic drive from Colombo or Bentota up to Hatton and Nuwara Eliya — pack quick-dry swimwear in your daypack.',
      pairsWellWith: [
        { label: "Adam's Peak", id: 'adams-peak' },
        { label: 'Nuwara Eliya', id: 'nuwara-eliya' },
        { label: 'Kandy', id: 'kandy' }
      ],
      keywords: 'rafting canyoning kelani river rainforest birding adventure kwai'
    },
    {
      id: 'knuckles-range',
      name: 'Knuckles Mountain Range',
      category: 'hills',
      categoryLabel: 'Hill Country',
      secondaryTags: ['Wildlife and Nature'],
      regionId: 'hill-country',
      regionLabel: 'Hill Country · Central Province',
      province: 'Central Province',
      unesco: true,
      unescoSite: 'Central Highlands of Sri Lanka (2010)',
      driveFromCmb: '4 – 4.5 hrs',
      bestTime: 'Jan – Apr and Jul – Sep',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Cloud-wrapped wilderness ridges, terraced highland villages, and rare montane trails quietly rising above Kandy.',
      description: 'Named Dumbara Kanduvetiya — the "mist-laden mountains" — the Knuckles Range unfolds just ninety minutes northeast of Kandy yet feels worlds removed from modern bustle. Thirty-four rugged peaks shelter five distinct climatic zones, protecting endemic dwarf lizards, highland orchids, and crystal-clear forest cascades. Walking with a local naturalist past terraced rice paddies toward remote villages like Meemure or Pitawala Pathana’s cliff edge offers Sri Lanka’s purest mountain solitude.',
      images: ['assets/images/sltda/knuckles-range.webp'],
      highlights: [
        'Naturalist-guided ridge treks to Mini World’s End, Pitawala Pathana grasslands, and Sera Ella Falls',
        'Remote Kandyan terraced rice-paddy villages such as Meemure and Bambarella with local home-cooked lunches',
        'Extraordinary UNESCO biodiversity — endemic lizards, rare montane birds, and quiet cloud-forest streams'
      ],
      insiderTip: 'Wear comfortable trail shoes with ankle socks (leech socks are provided by your local guide in damper months) and opt for an eco-lodge on the range’s edge for unhurried dawn views.',
      pairsWellWith: [
        { label: 'Kandy', id: 'kandy' },
        { label: 'Sigiriya', id: 'sigiriya' },
        { label: 'Dambulla', id: 'dambulla' }
      ],
      keywords: 'trekking hiking cloud forest meemure pitawala pathana unesco mountains'
    },
    {
      id: 'mannar',
      name: 'Mannar',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: ['Wildlife and Nature'],
      regionId: 'wild-north',
      regionLabel: 'The Wild North · Northern Province',
      province: 'Northern Province',
      unesco: false,
      driveFromCmb: '5 – 6 hrs',
      bestTime: 'Jan – Mar and Jul – Sep',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Centuries-old Arab baobab trees, wind-sculpted ocean sandbars, and flamingo wetlands linked by a northern causeway.',
      description: 'Joined to Sri Lanka’s northwest mainland by a narrow road across shimmering shallows, Mannar Island holds an evocative, windswept beauty unlike anywhere else on the island. Ancient baobab trees planted centuries ago by Arab traders stand beside quiet fishing lanes, wild donkeys roam freely near the 16th-century fort, and the sandbars of Adam’s Bridge stretch like stepping-stones toward India. Between November and March, Vankalai Sanctuary comes alive with thousands of migratory shorebirds and flamingos.',
      images: ['assets/images/sltda/mannar.webp'],
      highlights: [
        '700-year-old Pallimunai Baobab Tree and atmospheric 16th-century Portuguese-Dutch Mannar Fort',
        'Wind-sculpted sandbars of Talaimannar Pier and Adam’s Bridge Marine National Park',
        'Winter birdwatching across Vankalai Sanctuary and Urumalai lagoons teeming with flamingos and wild donkeys'
      ],
      insiderTip: 'Time your drive out to Talaimannar Pier for late afternoon — the low golden sun over the Palk Strait sandbars feels wonderfully remote and cinematic.',
      pairsWellWith: [
        { label: 'Wilpattu National Park', id: 'wilpattu' },
        { label: 'Jaffna', id: 'jaffna' },
        { label: 'Anuradhapura', id: 'anuradhapura' }
      ],
      keywords: 'baobab adams bridge flamingos birdwatching fort causeway remote north'
    },
    {
      id: 'matara',
      name: 'Matara',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: ['Culture and Heritage'],
      regionId: 'deep-south',
      regionLabel: 'South Coast · Southern Province',
      province: 'Southern Province',
      unesco: false,
      driveFromCmb: '2.5 – 3 hrs',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr'],
      idealStay: 'Half Day / 1 Night',
      tagline: 'Star-shaped Dutch ramparts, Sri Lanka’s southernmost lighthouse, reef-sheltered snorkeling, and spirited southern kitchens.',
      description: 'Rooted in the ancient southern kingdom of Ruhuna and shaped later by Dutch coastal engineers, Matara brings lively local character to the southern shore. Explore the unique six-pointed Star Fort built in 1763, cross the breezy footbridge to Paravi Duwa island shrine, and stand beneath the tall white tower of Dondra Head Lighthouse at Sri Lanka’s southernmost point. Just west of town, Polhena’s reef-calm bay offers gentle snorkeling beside sea turtles, with Mirissa’s whale-watching harbor only twenty minutes away.',
      images: ['assets/images/sltda/matara.webp'],
      highlights: [
        'Unique 1763 six-pointed Dutch Star Fort and the ocean-footbridge shrine of Paravi Duwa Temple',
        'Dondra Head Lighthouse (1889) — Sri Lanka’s tallest lighthouse guarding the island’s southern tip',
        'Calm reef-protected snorkeling at Polhena Beach and authentic southern ambul thiyal (sour fish curry)'
      ],
      insiderTip: 'Pair a morning visit to Dondra Head Lighthouse and Star Fort with a slow beachfront afternoon in neighboring Weligama or Mirissa.',
      pairsWellWith: [
        { label: 'Weligama', id: 'weligama' },
        { label: 'Galle', id: 'galle' },
        { label: 'Hambantota', id: 'hambantota' },
        { label: 'Mirissa (15 mins west)', id: null }
      ],
      keywords: 'star fort dondra lighthouse polhena turtles south coast mirissa'
    },
    {
      id: 'minneriya',
      name: 'Minneriya National Park and Wildlife',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      secondaryTags: [],
      regionId: 'cultural-triangle',
      regionLabel: 'Cultural Triangle · North Central Province',
      province: 'North Central Province',
      unesco: false,
      driveFromCmb: '3.5 – 4 hrs',
      bestTime: 'May – Oct',
      seasons: ['may-sep'],
      idealStay: 'Half Day / 1 Day',
      tagline: 'Witness hundreds of wild Asian elephants gather peacefully along an ancient third-century royal reservoir.',
      description: 'Built by King Mahasen in the third century, the vast Minneriya Tank recedes gently each dry season to reveal fresh green grassland along its water’s edge. Between May and October, that fertile shoreline hosts "The Gathering" — the largest seasonal congregation of wild Asian elephants on earth, with herds of 150 to 300 elephants socializing, bathing, and grazing in golden afternoon light. Set just thirty minutes from Sigiriya, Minneriya blends effortlessly into any Cultural Triangle stay.',
      images: ['assets/images/sltda/minneriya.webp'],
      highlights: [
        '"The Gathering" — up to 200–300 wild Asian elephants congregating along Minneriya Tank’s grassy shore',
        'Private afternoon 4×4 jeep safaris timed for calm golden-hour herd sightings and spotted deer',
        'Abundant wetland birdlife — painted storks, spot-billed pelicans, and white-bellied sea eagles'
      ],
      insiderTip: 'Wild herds shift naturally between Minneriya, Kaudulla, and Hurulu Eco Park depending on water levels — our trackers confirm which park holds the largest herds that exact morning.',
      pairsWellWith: [
        { label: 'Sigiriya', id: 'sigiriya' },
        { label: 'Polonnaruwa', id: 'polonnaruwa' },
        { label: 'Dambulla', id: 'dambulla' }
      ],
      keywords: 'elephants gathering safari jeep tank wildlife cultural triangle'
    },
    {
      id: 'negombo',
      name: 'Negombo',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'west-gateway',
      regionLabel: 'West Gateway · Western Province',
      province: 'Western Province',
      unesco: false,
      driveFromCmb: '20 – 30 mins',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr', 'year-round'],
      idealStay: '1 Night',
      tagline: 'Breezy lagoon sunsets, traditional outrigger sails, and relaxed coastal stays twenty minutes from the airport.',
      description: 'Just twenty minutes north of Bandaranaike International Airport, Negombo offers the kindest possible welcome after an overnight flight. Wake gently to watch hand-hewn oruwa outrigger catamarans glide back toward shore, wander the colorful dawn Lellama fish market, or drift by boat through the tranquil mangrove channels of Muthurajawela Wetlands and the 17th-century Dutch Canal. Its boutique lagoon lodges and beachfront retreats let you decompress before heading inland to the Cultural Triangle.',
      images: ['assets/images/sltda/negombo.webp'],
      highlights: [
        'Lively dawn Lellama fish market and traditional outrigger catamarans (oruwa) along the shore',
        'Quiet morning boat cruise through Muthurajawela Wetlands and the historic 17th-century Dutch Canal',
        'Relaxed oceanfront and lagoon-side stays just 20 minutes from CMB Airport for effortless arrival recovery'
      ],
      insiderTip: 'Skip rushing into Colombo traffic on arrival day — spend your first night beside Negombo Lagoon, enjoy fresh lagoon prawns, and depart refreshed toward Sigiriya at 8:00 AM.',
      pairsWellWith: [
        { label: 'Katunayake', id: 'katunayake' },
        { label: 'Colombo', id: 'colombo' },
        { label: 'Kalpitiya', id: 'kalpitiya' },
        { label: 'Sigiriya', id: 'sigiriya' }
      ],
      keywords: 'lagoon fish market airport arrival beach dutch canal wetlands'
    },
    {
      id: 'nilaveli',
      name: 'Nilaveli',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'east-coast',
      regionLabel: 'East Coast · Eastern Province',
      province: 'Eastern Province',
      unesco: false,
      driveFromCmb: '5.5 – 6 hrs',
      bestTime: 'May – Sep',
      seasons: ['may-sep'],
      idealStay: '2–3 Nights',
      tagline: 'Powdery pale-gold sands and clear turquoise shallows looking straight across to Pigeon Island’s coral reefs.',
      description: 'Stretching peacefully north of Trincomalee, Nilaveli is one of Sri Lanka’s most serene summer shorelines. From May through September, the Indian Ocean settles into translucent turquoise calm, inviting early-morning swims and barefoot walks along kilometres of uncrowded sand. Just ten minutes offshore by boat, Pigeon Island Marine National Park protects vibrant coral gardens where hawksbill turtles and shy blacktip reef sharks glide through sunlit water.',
      images: ['assets/images/dest-trincomalee.webp'],
      highlights: [
        'Ten-minute boat crossing to Pigeon Island Marine National Park for live-coral reef snorkeling',
        'Wide, powdery pale-gold shoreline with calm shallow waters ideal for sunrise walks and swimming',
        'Relaxed side excursions to the seven Kanniya geothermal hot wells and secluded Red Rock cove'
      ],
      insiderTip: 'Take the first boat out to Pigeon Island at 8:30 AM for glass-clear reef visibility and fewer swimmers — bring reef-safe sunscreen and water shoes for coral stretches.',
      pairsWellWith: [
        { label: 'Trincomalee', id: 'trincomalee' },
        { label: 'Sigiriya', id: 'sigiriya' },
        { label: 'Polonnaruwa', id: 'polonnaruwa' }
      ],
      keywords: 'pigeon island snorkeling coral reef sharks turtles east coast beach summer'
    },
    {
      id: 'nuwara-eliya',
      name: 'Nuwara Eliya',
      category: 'hills',
      categoryLabel: 'Hill Country',
      secondaryTags: [],
      regionId: 'hill-country',
      regionLabel: 'Hill Country · Central Province',
      province: 'Central Province',
      unesco: false,
      driveFromCmb: '5 – 5.5 hrs',
      bestTime: 'Jan – Apr and Jul – Aug',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '2 Nights',
      tagline: 'Crisp mountain air, heritage tea-planter bungalows, manicured emerald estates, and timeless single-origin Ceylon tea tastings.',
      description: 'Sitting nearly 1,900 metres above sea level amid rolling carpets of manicured tea bushes, Nuwara Eliya preserves the unhurried charm of a classic highland retreat. Fireplaces flicker inside century-old colonial planter bungalows, afternoon rain clears to reveal glistening waterfalls, and working estates like Pedro and Damro invite you from plucked green leaf to fragrant golden cup. Just outside town, Nanu Oya Station serves as the picturesque boarding point for the celebrated highland train to Ella.',
      images: ['assets/images/dest-nuwara-eliya.webp'],
      highlights: [
        'Working high-grown Ceylon tea estates (Pedro, Damro/Labookellie) with private leaf-to-cup tastings',
        'Heritage colonial planter bungalows, classic High Tea at Grand Hotel, Victoria Park, and Gregory Lake',
        'Scenic Nanu Oya Station departure for the iconic blue highland train journey into Ella'
      ],
      insiderTip: 'Pack a light wool sweater or scarf for evenings — temperatures routinely dip to 12°C after sunset, making fireside tea-bungalow dinners a highland pleasure.',
      pairsWellWith: [
        { label: 'Horton Plains', id: 'horton-plains' },
        { label: 'Ella', id: 'ella' },
        { label: 'Kandy', id: 'kandy' },
        { label: 'Kitulgala', id: 'kitulgala' }
      ],
      keywords: 'tea estate bungalow highlands train nanu oya cool climate gregory lake'
    },
    {
      id: 'pasikudah',
      name: 'Pasikudah',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'east-coast',
      regionLabel: 'East Coast · Eastern Province',
      province: 'Eastern Province',
      unesco: false,
      driveFromCmb: '6 – 6.5 hrs',
      bestTime: 'May – Sep',
      seasons: ['may-sep'],
      idealStay: '2–3 Nights',
      tagline: 'One of the world’s longest shallow reef-protected bays — waist-deep, glass-calm turquoise water every summer morning.',
      description: 'Protected by an outer coral reef that softens the Indian Ocean into a gentle turquoise pool, Pasikudah Bay lets swimmers wade out hundreds of metres through warm, waist-deep water. Between May and September, it stands unmatched for young families, honeymooners, and anyone seeking refined beachfront tranquility without rough surf. Better still, medieval Polonnaruwa lies only ninety minutes inland, making a blend of UNESCO heritage and summer beach rest remarkably easy.',
      images: ['assets/images/service-hotels.webp'],
      highlights: [
        'Glass-calm, shallow reef-protected turquoise bay ideal for unhurried swimming and young families',
        'Refined beachfront boutique resorts lined beneath quiet eastern sunrise skies',
        'Effortless 90-minute cultural excursion to UNESCO-listed medieval Polonnaruwa'
      ],
      insiderTip: 'Wake once at 5:45 AM to watch the sun rise straight out of the Bay of Bengal while the lagoon surface mirrors the sky like glass.',
      pairsWellWith: [
        { label: 'Kalkudah', id: 'kalkudah' },
        { label: 'Batticaloa', id: 'batticaloa' },
        { label: 'Polonnaruwa', id: 'polonnaruwa' },
        { label: 'Sigiriya', id: 'sigiriya' }
      ],
      keywords: 'shallow bay calm water family honeymoon east coast resort summer'
    },
    {
      id: 'pinnawala',
      name: 'Pinnawala',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      secondaryTags: [],
      regionId: 'hill-country',
      regionLabel: 'Colombo–Kandy Corridor · Sabaragamuwa Province',
      province: 'Sabaragamuwa Province',
      unesco: false,
      driveFromCmb: '2 – 2.5 hrs',
      bestTime: 'Year-Round',
      seasons: ['nov-apr', 'may-sep', 'year-round'],
      idealStay: 'Half Day Stop',
      tagline: 'Quiet riverbank observation of Asian elephant herds bathing along the boulder-strewn Maha Oya en route to Kandy.',
      description: 'Set amid lush coconut hills along the scenic corridor between Colombo and Kandy, Pinnawala is best experienced quietly from the shady riverbanks of the Maha Oya as elephant herds walk down twice daily to bathe and cool off. At Ceylon Voyage, every Pinnawala visit is strictly observation-only — we never support elephant riding or intrusive contact. For travelers prioritizing purely wild, free-roaming herds in natural habitat, we gladly route you instead to Minneriya, Udawalawe, or Wilpattu.',
      images: ['assets/images/dest-yala.webp'],
      highlights: [
        'Calm, observation-only riverbank viewing of Asian elephant herds bathing in the Maha Oya River (no riding)',
        'Local eco-paper workshops crafting artisanal notebooks and stationery from recycled elephant-dung fiber',
        'Verdant Kegalle countryside break dividing the drive between Colombo Airport and Kandy'
      ],
      insiderTip: 'If you prefer seeing wild elephants roaming freely in open national parks, let your planner swap Pinnawala for an afternoon jeep safari in Minneriya or Udawalawe.',
      pairsWellWith: [
        { label: 'Kandy', id: 'kandy' },
        { label: 'Colombo', id: 'colombo' },
        { label: 'Negombo', id: 'negombo' }
      ],
      keywords: 'elephants ethical observation river maha oya kandy stopover'
    },
    {
      id: 'polonnaruwa',
      name: 'Polonnaruwa',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: [],
      regionId: 'cultural-triangle',
      regionLabel: 'Cultural Triangle · North Central Province',
      province: 'North Central Province',
      unesco: true,
      unescoSite: 'Ancient City of Polonnaruwa (1982)',
      driveFromCmb: '4.5 – 5 hrs',
      bestTime: 'May – Sep and Jan – Mar',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1 Night',
      tagline: 'Cycle leafy avenues between 12th-century palace ruins, stone lotus baths, and Gal Vihara’s serene granite Buddhas.',
      description: 'Sri Lanka’s thriving 11th- and 12th-century medieval capital offers a compact, beautifully preserved archaeological park shaded by flowering trees and bordered by the vast Parakrama Samudra reservoir. Its crowning masterpiece is Gal Vihara, where four sublime Buddha sculptures emerge with quiet grace from a single seamless granite cliff face. Exploring the Quadrangle, Vatadage, and royal bathing pools by bicycle in the cool morning light is one of the Cultural Triangle’s most rewarding days.',
      images: ['assets/images/exp-culture.webp'],
      highlights: [
        'Gal Vihara — four serene 12th-century Buddha sculptures carved from a single sheer granite rock face',
        'Shaded cycling loop connecting the Sacred Quadrangle, circular Vatadage, and King Parakramabahu’s Palace',
        'Golden-hour views across the vast 12th-century Parakrama Samudra ("Sea of Parakrama") reservoir'
      ],
      insiderTip: 'Explore the archaeological park by bicycle with a licensed site guide between 7:30 and 11:00 AM, then pair the afternoon with an elephant safari in nearby Minneriya.',
      pairsWellWith: [
        { label: 'Sigiriya', id: 'sigiriya' },
        { label: 'Minneriya National Park', id: 'minneriya' },
        { label: 'Pasikudah', id: 'pasikudah' },
        { label: 'Kalkudah', id: 'kalkudah' }
      ],
      keywords: 'gal vihara medieval ruins cycling unesco quadrangle cultural triangle'
    },
    {
      id: 'puttalam',
      name: 'Puttalam',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: ['Coast and Nature'],
      regionId: 'wild-north',
      regionLabel: 'Northwest Coast · North Western Province',
      province: 'North Western Province',
      unesco: false,
      driveFromCmb: '2.5 – 3 hrs',
      bestTime: 'May – Oct and Jan – Mar',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: 'Half Day / 1 Night',
      tagline: 'Rose-tinted coastal salt pans, wide lagoon horizons, and the historic crossroads linking Kalpitiya and Wilpattu.',
      description: 'Stretching beside one of Sri Lanka’s largest coastal lagoons, Puttalam blends centuries-old solar salt harvesting with maritime legends tracing back to Prince Vijaya’s ancient landing at Tambapanni. Late-afternoon light turns the geometric salt flats pale rose and white as lagoon fishing skiffs return to quiet jetties. For private travelers exploring the untamed northwest, Puttalam is the natural bridge between Kalpitiya’s kitesurfing sandbars and Wilpattu’s wild forest gates.',
      images: ['assets/images/exp-culture.webp'],
      highlights: [
        'Expansive Puttalam Lagoon and traditional coastal salt pans glowing softly in late-afternoon light',
        'Historic maritime heritage tied to Sri Lanka’s earliest Tambapanni coastal chronicles',
        'Practical northwest crossroads seamlessly linking Kalpitiya Peninsula with Wilpattu National Park'
      ],
      insiderTip: 'Ask your chauffeur-guide to pause beside the Palavi salt pans in late afternoon while transferring between Negombo, Kalpitiya, and Wilpattu.',
      pairsWellWith: [
        { label: 'Kalpitiya', id: 'kalpitiya' },
        { label: 'Wilpattu National Park', id: 'wilpattu' },
        { label: 'Negombo', id: 'negombo' }
      ],
      keywords: 'salt pans lagoon northwest tambapanni crossroads'
    },
    {
      id: 'ratnapura',
      name: 'Ratnapura',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: [],
      regionId: 'wild-north',
      regionLabel: 'Gem and Rainforest Valley · Sabaragamuwa Province',
      province: 'Sabaragamuwa Province',
      unesco: false,
      driveFromCmb: '2.5 – 3 hrs',
      bestTime: 'Dec – Apr',
      seasons: ['nov-apr'],
      idealStay: '1 Day / 1 Night',
      tagline: 'Sri Lanka’s storied City of Gems — artisanal sapphire valleys, historic shrines, and lush rainforest gateways.',
      description: 'Nestled in a misty, emerald river basin ringed by forested hills, Ratnapura has supplied the world with prized cornflower-blue Ceylon sapphires, rubies, and cat’s-eyes for over two millennia. Visit traditional small-scale gem pits and quiet lapidary workshops strictly on your own terms — with zero sales pressure — alongside the revered Maha Saman Devalaya shrine and the National Museum’s prehistoric exhibits. Just beyond the valley lie the cascades of Bopath Ella and the primary canopy of Sinharaja.',
      images: ['assets/images/dest-kandy.webp'],
      highlights: [
        'Educational visits to traditional small-scale gem pits and ethical Ceylon sapphire lapidary workshops',
        'Historic Maha Saman Devalaya temple complex and the Ratnapura National Museum’s gemology and fossil galleries',
        'Scenic inland gateway to leaf-shaped Bopath Ella Falls, Sinharaja Rainforest, and the southern Adam’s Peak trail'
      ],
      insiderTip: 'True to Ceylon Voyage’s zero-pressure policy, we only arrange educational gem-pit or museum visits on request — never commission-driven showrooms.',
      pairsWellWith: [
        { label: 'Sinharaja Forest Reserve', id: 'sinharaja' },
        { label: "Adam's Peak", id: 'adams-peak' },
        { label: 'Udawalawe (nearby)', id: null }
      ],
      keywords: 'sapphire gems gemstones mining bopath ella museum rainforest'
    },
    {
      id: 'sigiriya',
      name: 'Sigiriya',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      secondaryTags: [],
      regionId: 'cultural-triangle',
      regionLabel: 'Cultural Triangle · Central Province',
      province: 'Central Province',
      unesco: true,
      unescoSite: 'Ancient City of Sigiriya (1982)',
      driveFromCmb: '3.5 – 4 hrs',
      bestTime: 'Year-Round',
      seasons: ['nov-apr', 'may-sep', 'year-round'],
      idealStay: '2 Nights',
      tagline: 'A fifth-century sky citadel rising two hundred metres above hydraulic royal gardens and emerald jungle.',
      description: 'Rising sheer and dramatic from the central forest plains, King Kashyapa’s fifth-century Lion Rock fortress is Sri Lanka’s most iconic architectural triumph. Before you climb past delicate celestial frescoes, the polished Mirror Wall, and monumental carved lion paws to the palace ruins at the summit, wander the symmetrical water gardens whose ancient fountains still flow after monsoon rains. Basing yourself in Sigiriya for two nights also opens effortless access to Pidurangala Rock, Polonnaruwa, and Minneriya’s wild elephants.',
      images: ['assets/images/hero-sigiriya.webp'],
      highlights: [
        '5th-century Lion Rock sky citadel (200m) with royal hydraulic water gardens, frescoes, and Mirror Wall',
        'Tranquil dawn climb up neighboring Pidurangala Rock framing the iconic silhouette of Sigiriya',
        'Authentic village cycling, quiet lake crossing, and wood-fired Sri Lankan rice-and-curry lunch'
      ],
      insiderTip: 'Climb Sigiriya at opening time (around 6:45–7:00 AM) for cool breezes and quiet steps, then hike neighboring Pidurangala at sunset for the classic silhouette view.',
      pairsWellWith: [
        { label: 'Dambulla', id: 'dambulla' },
        { label: 'Minneriya National Park', id: 'minneriya' },
        { label: 'Polonnaruwa', id: 'polonnaruwa' }
      ],
      keywords: 'lion rock fortress pidurangala unesco frescoes water gardens citadel'
    },
    {
      id: 'sinharaja',
      name: 'Sinharaja Forest Reserve',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      secondaryTags: [],
      regionId: 'wild-north',
      regionLabel: 'Rainforest Interior · Sabaragamuwa / Southern Border',
      province: 'Sabaragamuwa Province',
      unesco: true,
      unescoSite: 'Sinharaja Forest Reserve (1988)',
      driveFromCmb: '3.5 – 4 hrs',
      bestTime: 'Jan – Apr and Aug – Sep',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Sri Lanka’s last primary lowland rainforest — towering canopies alive with rare endemic bird flocks.',
      description: 'Step beneath Sinharaja’s cathedral-like dipterocarp canopy and the island slows to the rhythm of cicadas, clear mountain streams, and rustling purple-faced leaf monkeys. As Sri Lanka’s last viable expanse of ancient primary rainforest, this UNESCO Biosphere Reserve shelters over ninety-five percent of the island’s endemic bird species — famously traveling together in vibrant mixed-species feeding flocks. Guided on foot by a skilled local naturalist, Sinharaja pairs deeply with a South Coast or Galle stay.',
      images: ['assets/images/service-adventure.webp'],
      highlights: [
        'Naturalist-led forest walks spotting mixed-species bird flocks, including the vivid Sri Lanka Blue Magpie',
        'Towering primary dipterocarp canopies, endemic purple-faced langurs, and hidden jungle waterfalls',
        'Intimate tea-edge rainforest eco-lodges accessed via peaceful Kudawa or Deniyaya trails'
      ],
      insiderTip: 'Plan your guided walk for 6:30 AM when endemic bird flocks are most active and afternoon rainforest showers have not yet rolled across the canopy.',
      pairsWellWith: [
        { label: 'Galle', id: 'galle' },
        { label: 'Bentota', id: 'bentota' },
        { label: 'Ratnapura', id: 'ratnapura' },
        { label: 'Yala National Park', id: 'yala' }
      ],
      keywords: 'rainforest unesco endemic birds blue magpie jungle trekking eco lodge'
    },
    {
      id: 'trincomalee',
      name: 'Trincomalee',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: ['Culture and Heritage'],
      regionId: 'east-coast',
      regionLabel: 'East Coast · Eastern Province',
      province: 'Eastern Province',
      unesco: false,
      driveFromCmb: '5.5 – 6 hrs',
      bestTime: 'May – Sep',
      seasons: ['may-sep'],
      idealStay: '2–3 Nights',
      tagline: 'A deep natural harbour crowned by clifftop shrines, grazing deer, reef islands, and summer whales.',
      description: 'Anchored by one of the world’s finest natural deep-water harbours, Trincomalee blends living Hindu coastal heritage with sun-drenched eastern bays. Above Fort Frederick — where wild spotted deer graze peacefully beneath banyan trees — the vibrant Thirukoneswaram Kovil crowns sheer Swami Rock high over turquoise ocean swells. Between May and September, offshore waters welcome migrating blue and sperm whales while relaxed Uppuveli and nearby Nilaveli offer golden summer swimming.',
      images: ['assets/images/dest-trincomalee.webp'],
      highlights: [
        'Clifftop Thirukoneswaram Kovil perched on Swami Rock above historic Fort Frederick and its spotted deer',
        'Seasonal offshore boat excursions spotting blue and sperm whales (March–August)',
        'Laid-back Uppuveli beachfront dining, maritime history, and easy access to Nilaveli and Pigeon Island'
      ],
      insiderTip: 'Visit Thirukoneswaram Kovil in late afternoon for cool sea breezes and temple chants, then dine barefoot along Uppuveli’s quiet sandy stretch.',
      pairsWellWith: [
        { label: 'Nilaveli', id: 'nilaveli' },
        { label: 'Sigiriya', id: 'sigiriya' },
        { label: 'Anuradhapura', id: 'anuradhapura' },
        { label: 'Jaffna', id: 'jaffna' }
      ],
      keywords: 'koneswaram kovil fort frederick whales uppuveli harbour east coast summer'
    },
    {
      id: 'unawatuna',
      name: 'Unawatuna',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'deep-south',
      regionLabel: 'South Coast · Southern Province',
      province: 'Southern Province',
      unesco: false,
      driveFromCmb: '2 – 2.5 hrs',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr'],
      idealStay: '2–3 Nights',
      tagline: 'A reef-sheltered turquoise horseshoe bay tucked beneath leafy Rumassala hills, minutes from Galle Fort.',
      description: 'Curving gently beneath the forested headland of Rumassala just fifteen minutes south of Galle Fort, Unawatuna balances easy beach pleasure with effortless heritage access. An offshore reef keeps the crescent bay sheltered and inviting for winter swimming, paddleboarding, and shipwreck scuba diving, while short jungle paths climb past the white Japanese Peace Pagoda down to tucked-away Jungle Beach. By evening, warm lanterns glow along quiet beachfront restaurants serving fresh line-caught seafood.',
      images: ['assets/images/dest-mirissa.webp'],
      highlights: [
        'Reef-sheltered turquoise horseshoe bay ideal for safe swimming, paddleboarding, and reef diving',
        'Leafy Rumassala Hill footpath leading to hidden Jungle Beach cove and the white Japanese Peace Pagoda',
        'Fifteen-minute private transfer to Galle Dutch Fort for sunset rampart walks and boutique shopping'
      ],
      insiderTip: 'Head to the Japanese Peace Pagoda just before sunset for sweeping views back across Galle Harbour, then finish with dinner in quiet nearby Dalawella or Thalpe.',
      pairsWellWith: [
        { label: 'Galle', id: 'galle' },
        { label: 'Weligama', id: 'weligama' },
        { label: 'Hikkaduwa', id: 'hikkaduwa' }
      ],
      keywords: 'horseshoe bay jungle beach rumassala peace pagoda swimming diving south coast'
    },
    {
      id: 'weligama',
      name: 'Weligama',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      secondaryTags: [],
      regionId: 'deep-south',
      regionLabel: 'South Coast · Southern Province',
      province: 'Southern Province',
      unesco: false,
      driveFromCmb: '2.5 – 3 hrs',
      bestTime: 'Nov – Apr',
      seasons: ['nov-apr'],
      idealStay: '2–3 Nights',
      tagline: 'Gentle sandy surf swells, private Taprobane Island offshore, artisan cafés, and classic southern coastal charm.',
      description: 'Named "Sandy Village," Weligama sweeps around a wide, forgiving southern bay famed as Sri Lanka’s friendliest wave for first-time and improver surfers. Just offshore stands iconic Taprobane Island — an octagonal neo-Palladian villa perched on its own palm-shaded islet — while the surrounding town pairs historic stilt-fishing and delicate pillow-lace traditions with stylish coffee roasters and boutique villas. Mirissa’s seasonal blue-whale harbor lies barely ten minutes east.',
      images: ['assets/images/service-beach.webp'],
      highlights: [
        'Long, mellow sandy beach break — Sri Lanka’s premier bay for beginner and improver surf lessons',
        'Views of private Taprobane Island offshore, traditional stilt-fishing coast, and artisan lace craft',
        'Vibrant specialty coffee culture and 10-minute access to Mirissa’s seasonal blue-whale boat departures'
      ],
      insiderTip: 'Schedule beginner surf sessions between 7:00 and 9:30 AM before onshore breezes build, leaving afternoons free for nearby Mirissa coves or Galle Fort.',
      pairsWellWith: [
        { label: 'Galle', id: 'galle' },
        { label: 'Unawatuna', id: 'unawatuna' },
        { label: 'Matara', id: 'matara' },
        { label: 'Mirissa (10 mins east)', id: null }
      ],
      keywords: 'surf beginner taprobane island stilt fishermen mirissa whales coffee south coast'
    },
    {
      id: 'wilpattu',
      name: 'Wilpattu National Park',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      secondaryTags: [],
      regionId: 'wild-north',
      regionLabel: 'Northwest Wild · North Western / North Central Border',
      province: 'North Western Province',
      unesco: false,
      driveFromCmb: '3.5 – 4 hrs',
      bestTime: 'Feb – Oct',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Sri Lanka’s largest, quietest wilderness — shaded forest trails opening onto sand-rimmed lakes and elusive leopards.',
      description: 'Covering more than 1,300 square kilometres of untamed monsoon forest, Wilpattu is Sri Lanka’s oldest and largest national park — yet sees a fraction of the jeep traffic found in the south. Its defining feature is its network of nearly sixty natural sand-rimmed lakes (willus), where spotted deer, mugger crocodiles, and elusive Sri Lankan leopards emerge quietly from dense canopy to drink. Staying at an atmospheric tented safari camp near the border pairs effortlessly with Anuradhapura or Kalpitiya.',
      images: ['assets/images/dest-yala.webp'],
      highlights: [
        'Serene natural sand-rimmed rainwater lakes (willus) framed by shaded, untouched dry-zone woodland',
        'Uncrowded private 4×4 jeep safaris with strong Sri Lankan leopard and sloth bear sightings',
        'Intimate glamping safari camps just 45 minutes from UNESCO Anuradhapura’s sacred ruins'
      ],
      insiderTip: 'Book a full-day or consecutive dawn-and-dusk private safari with a senior naturalist — Wilpattu’s vast quiet tracks reward patience far more than quick two-hour loops.',
      pairsWellWith: [
        { label: 'Anuradhapura', id: 'anuradhapura' },
        { label: 'Kalpitiya', id: 'kalpitiya' },
        { label: 'Mannar', id: 'mannar' }
      ],
      keywords: 'leopard sloth bear willu lakes uncrowded safari glamping wilderness'
    },
    {
      id: 'yala',
      name: 'Yala National Park',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      secondaryTags: [],
      regionId: 'deep-south',
      regionLabel: 'Wildlife South-East · Southern / Uva Border',
      province: 'Southern Province',
      unesco: false,
      driveFromCmb: '4.5 – 5.5 hrs',
      bestTime: 'Feb – Jul',
      seasons: ['nov-apr', 'may-sep'],
      idealStay: '1–2 Nights',
      tagline: 'Granite outcrops, coastal dunes, and dry-zone bushland holding one of earth’s highest wild leopard densities.',
      description: 'Where dry monsoon scrubland tumbles straight onto wind-swept Indian Ocean dunes, Yala National Park delivers Sri Lanka’s most dramatic wildlife theatre. Private dawn 4×4 game drives wind past weathered granite boulders, brackish lagoons, and gnarled palu trees in search of the island’s apex predator — the Sri Lankan leopard — alongside wild elephants, shaggy sloth bears, mugger crocodiles, and vibrant painted storks. Stylish tented safari lodges bordering the park turn dusk into lantern-lit jungle quiet.',
      images: ['assets/images/service-wildlife.webp'],
      highlights: [
        'Among the highest wild leopard densities on earth across coastal forest, granite outcrops, and lagoons',
        'Private dawn and late-afternoon 4×4 safaris spotting Asian elephants, sloth bears, and rich birdlife',
        'Atmospheric tented safari lodges and serene wild beaches where jungle tracks meet the Indian Ocean'
      ],
      insiderTip: 'Ask us to enter via the quieter Katagamuwa or Galge (Block 5) gates during peak winter months — or swap seamlessly to nearby Udawalawe and Bundala during Yala Block 1’s September–October rest.',
      pairsWellWith: [
        { label: 'Ella', id: 'ella' },
        { label: 'Bundala National Park', id: 'bundala' },
        { label: 'Weligama', id: 'weligama' },
        { label: 'Galle', id: 'galle' },
        { label: 'Udawalawe (nearby)', id: null }
      ],
      keywords: 'leopard safari elephants sloth bear jeep tented camp wildlife deep south'
    }
  ];

  // Expose read-only catalog for debugging or cross-page scripts
  window.CEYLON_DESTINATIONS = DESTINATIONS;

  /* ------------------------------------------------------------------------
     Helpers: SITE_CONFIG, Escaping, Toast & Clipboard
     ------------------------------------------------------------------------ */
  function getSiteConfig() {
    return window.SITE_CONFIG || { contact: {}, credentials: {}, currency: {} };
  }

  function getWhatsAppDigits() {
    const raw = (getSiteConfig().contact && getSiteConfig().contact.whatsappNumber) || '';
    return String(raw).replace(/[^\d]/g, '');
  }

  function buildWhatsAppUrl(message) {
    const digits = getWhatsAppDigits();
    if (!digits) return '';
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('dest-toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove('is-visible');
    }, 3400);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => false);
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return Promise.resolve(true);
    } catch {
      return Promise.resolve(false);
    }
  }

  function handleWhatsAppOrDesk(message, fallbackHref = 'index.html#book-now') {
    const waUrl = buildWhatsAppUrl(message);
    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    copyToClipboard(message).then(() => {
      showToast('Trip note copied — our direct WhatsApp desk activates soon. Opening our online planner...');
      window.setTimeout(() => {
        window.location.href = fallbackHref;
      }, 950);
    });
  }

  /* ------------------------------------------------------------------------
     Hydrate SITE_CONFIG Slots (Header, Mobile Drawer, CTA, FAB, Footer)
     ------------------------------------------------------------------------ */
  function hydrateSiteConfig() {
    const cfg = getSiteConfig();
    const contact = cfg.contact || {};
    const slaText = contact.responseSlaText || 'Colombo Desk · Mon–Sun (UTC+5:30)';
    const waDigits = getWhatsAppDigits();

    document.querySelectorAll('[data-site-sla]').forEach((el) => {
      el.textContent = slaText;
    });

    document.querySelectorAll('[data-site-phone]').forEach((el) => {
      if (contact.phoneDisplay && contact.phoneHref) {
        el.textContent = contact.phoneDisplay;
        if (el.tagName === 'A') el.setAttribute('href', `tel:${contact.phoneHref}`);
      } else {
        el.textContent = 'Colombo Desk · Callback via Planner';
        if (el.tagName === 'A') el.setAttribute('href', 'index.html#book-now');
      }
    });

    document.querySelectorAll('[data-site-email]').forEach((el) => {
      if (contact.email) {
        el.textContent = contact.email;
        if (el.tagName === 'A') el.setAttribute('href', `mailto:${contact.email}`);
      } else {
        el.textContent = 'Online Inquiry Desk Active';
        if (el.tagName === 'A') el.setAttribute('href', 'index.html#book-now');
      }
    });

    document.querySelectorAll('[data-site-address]').forEach((el) => {
      el.textContent = contact.officeAddress || contact.address || 'Colombo, Sri Lanka';
    });

    document.querySelectorAll('[data-site-whatsapp-text]').forEach((el) => {
      if (waDigits && (contact.whatsappDisplay || contact.phoneDisplay)) {
        el.textContent = contact.whatsappDisplay || contact.phoneDisplay;
        if (el.tagName === 'A') {
          el.setAttribute('href', buildWhatsAppUrl('Hello Ceylon Voyage Sri Lanka, I would like help planning a private Sri Lanka itinerary.'));
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        }
      } else {
        el.textContent = 'Direct Line Opening Soon · Use Online Planner';
        if (el.tagName === 'A') el.setAttribute('href', 'index.html#book-now');
      }
    });

    document.querySelectorAll('[data-site-whatsapp-cta]').forEach((btn) => {
      if (waDigits) {
        btn.setAttribute('href', buildWhatsAppUrl('Hello Ceylon Voyage Sri Lanka, I have been exploring your 39 destinations guide and would love help crafting a private route.'));
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
      } else {
        btn.setAttribute('href', 'index.html#book-now');
      }
    });

    const footerYear = document.getElementById('footer-year');
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Wishlist (My Trip Shortlist) — localStorage Synced
     ------------------------------------------------------------------------ */
  function loadWishlist() {
    try {
      const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const validIds = new Set(DESTINATIONS.map((d) => d.id));
      const ids = parsed
        .map((item) => (typeof item === 'string' ? item : item && item.id))
        .filter((id) => typeof id === 'string' && validIds.has(id));
      return Array.from(new Set(ids));
    } catch {
      return [];
    }
  }

  let wishlist = loadWishlist();

  function saveWishlist() {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota / private-browsing errors gracefully
    }
  }

  function isSaved(id) {
    return wishlist.includes(id);
  }

  function toggleWishlist(id) {
    const dest = DESTINATIONS.find((d) => d.id === id);
    if (!dest) return;
    if (isSaved(id)) {
      wishlist = wishlist.filter((x) => x !== id);
      showToast(`Removed ${dest.name} from My Trip.`);
    } else {
      wishlist = [...wishlist, id];
      showToast(`Saved ${dest.name} to My Trip.`);
    }
    saveWishlist();
    syncWishlistUI();
  }

  function clearWishlist() {
    wishlist = [];
    saveWishlist();
    syncWishlistUI();
    showToast('Cleared your My Trip shortlist.');
  }

  /* ------------------------------------------------------------------------
     DOM Elements & Filter State
     ------------------------------------------------------------------------ */
  const grid = document.getElementById('dest-grid');
  const emptyState = document.getElementById('dest-empty');
  const countLabel = document.getElementById('dest-count-label');
  const activeRegionWrap = document.getElementById('dest-active-region');
  const activeRegionName = document.getElementById('dest-active-region-name');
  const clearRegionBtn = document.getElementById('dest-clear-region');
  const searchInput = document.getElementById('dest-search-input');
  const searchClearBtn = document.getElementById('dest-search-clear');
  const unescoToggleBtn = document.getElementById('dest-unesco-toggle');
  const resetEmptyBtn = document.getElementById('dest-reset-filters');

  const categoryButtons = Array.from(document.querySelectorAll('[data-dest-filter]'));
  const seasonButtons = Array.from(document.querySelectorAll('[data-season-filter]'));
  const regionCards = Array.from(document.querySelectorAll('[data-region-select]'));

  // Modal elements
  const modal = document.getElementById('dest-modal');
  const modalClose = document.getElementById('dest-modal-close');
  const modalImg = document.getElementById('dest-modal-img');
  const modalUnescoPill = document.getElementById('dest-modal-unesco-pill');
  const modalProvince = document.getElementById('dest-modal-province');
  const modalTitle = document.getElementById('dest-modal-title');
  const modalTagline = document.getElementById('dest-modal-tagline');
  const modalDesc = document.getElementById('dest-modal-desc');
  const modalDrive = document.getElementById('dest-modal-drive');
  const modalBestTime = document.getElementById('dest-modal-besttime');
  const modalStay = document.getElementById('dest-modal-stay');
  const modalHighlights = document.getElementById('dest-modal-highlights');
  const modalInsiderTip = document.getElementById('dest-modal-tip');
  const modalPairs = document.getElementById('dest-modal-pairs');
  const modalSaveBtn = document.getElementById('dest-modal-save');
  const modalPlanLink = document.getElementById('dest-modal-plan');
  const modalWaBtn = document.getElementById('dest-modal-wa');
  const modalShareBtn = document.getElementById('dest-modal-share');

  // Wishlist Drawer elements
  const wishlistDrawer = document.getElementById('wishlist-drawer');
  const wishlistBackdrop = document.getElementById('wishlist-drawer-backdrop');
  const wishlistClose = document.getElementById('wishlist-drawer-close');
  const wishlistOpenBtns = Array.from(document.querySelectorAll('[data-open-wishlist]'));
  const wishlistBadges = Array.from(document.querySelectorAll('[data-wishlist-count]'));
  const wishlistList = document.getElementById('wishlist-items');
  const wishlistEmpty = document.getElementById('wishlist-empty');
  const wishlistFooter = document.getElementById('wishlist-footer');
  const wishlistClearBtn = document.getElementById('wishlist-clear-btn');
  const wishlistCopyBtn = document.getElementById('wishlist-copy-btn');
  const wishlistWaBtn = document.getElementById('wishlist-wa-btn');

  const state = {
    category: 'all',
    season: 'all',
    unescoOnly: false,
    region: 'all',
    query: ''
  };

  let currentModalDestId = null;

  /* ------------------------------------------------------------------------
     Filtering Logic
     ------------------------------------------------------------------------ */
  function matchesFilter(dest) {
    if (state.category !== 'all' && dest.category !== state.category) {
      return false;
    }
    if (state.region !== 'all' && dest.regionId !== state.region) {
      return false;
    }
    if (state.unescoOnly && !dest.unesco) {
      return false;
    }
    if (state.season !== 'all') {
      const seasons = dest.seasons || [];
      if (!seasons.includes(state.season) && !seasons.includes('year-round')) {
        return false;
      }
    }
    if (state.query) {
      const q = state.query.toLowerCase();
      const haystack = [
        dest.name,
        dest.subtitle || '',
        dest.province,
        dest.regionLabel,
        dest.categoryLabel,
        (dest.secondaryTags || []).join(' '),
        dest.tagline,
        dest.description,
        dest.bestTime,
        (dest.highlights || []).join(' '),
        dest.keywords || ''
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }

  function renderCards() {
    if (!grid) return;
    const filtered = DESTINATIONS.filter(matchesFilter);

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${DESTINATIONS.length} Destinations`;
    }

    if (activeRegionWrap && activeRegionName) {
      if (state.region !== 'all' && REGION_META[state.region]) {
        activeRegionName.textContent = REGION_META[state.region].title;
        activeRegionWrap.hidden = false;
      } else {
        activeRegionWrap.hidden = true;
      }
    }

    regionCards.forEach((card) => {
      const isActive = card.getAttribute('data-region-select') === state.region;
      card.classList.toggle('is-active', isActive);
      card.setAttribute('aria-pressed', String(isActive));
    });

    if (!filtered.length) {
      grid.innerHTML = '';
      grid.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    grid.hidden = false;
    if (emptyState) emptyState.hidden = true;

    grid.innerHTML = filtered
      .map((d) => {
        const imgSrc = (d.images && d.images[0]) || 'assets/images/hero-sigiriya.webp';
        const saved = isSaved(d.id);
        const pairsText = (d.pairsWellWith || [])
          .slice(0, 3)
          .map((p) => p.label)
          .join(' · ');

        return `
          <article class="dest-card" data-dest-id="${escapeHtml(d.id)}" tabindex="0" role="button" aria-label="Explore ${escapeHtml(d.name)}">
            <div class="dest-card__media">
              <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(d.name)} — ${escapeHtml(d.tagline)}" width="900" height="675" loading="lazy">
              <div class="dest-card__scrim" aria-hidden="true"></div>
              <div class="dest-card__badges">
                <span class="dest-badge-cat">${escapeHtml(d.categoryLabel)}</span>
                ${d.unesco ? '<span class="dest-badge-unesco" title="UNESCO World Heritage Site">UNESCO Heritage</span>' : ''}
              </div>
              <button
                class="dest-save-icon${saved ? ' is-saved' : ''}"
                type="button"
                data-wishlist-toggle="${escapeHtml(d.id)}"
                aria-pressed="${saved}"
                aria-label="${saved ? `Remove ${escapeHtml(d.name)} from My Trip` : `Save ${escapeHtml(d.name)} to My Trip`}"
                title="${saved ? `Remove ${escapeHtml(d.name)} from My Trip` : `Save ${escapeHtml(d.name)} to My Trip`}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>

            <div class="dest-card__body">
              <div class="dest-card__province">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>${escapeHtml(d.regionLabel)}</span>
              </div>

              <h3 class="dest-card__title">
                ${escapeHtml(d.name)}${d.subtitle ? ` <span class="dest-card__subtitle">(${escapeHtml(d.subtitle)})</span>` : ''}
              </h3>
              <p class="dest-card__tagline">${escapeHtml(d.tagline)}</p>

              <dl class="dest-card__meta dest-card__meta--triple">
                <div class="dest-meta-item">
                  <dt>Drive from CMB</dt>
                  <dd>${escapeHtml(d.driveFromCmb)}</dd>
                </div>
                <div class="dest-meta-item">
                  <dt>Best Months</dt>
                  <dd>${escapeHtml(d.bestTime)}</dd>
                </div>
                <div class="dest-meta-item">
                  <dt>Ideal Stay</dt>
                  <dd>${escapeHtml(d.idealStay)}</dd>
                </div>
              </dl>

              ${pairsText ? `<p class="dest-card__pairs"><strong>Pairs well with:</strong> ${escapeHtml(pairsText)}</p>` : ''}

              <div class="dest-card__footer">
                <span class="dest-card__cta">Explore Destination <span aria-hidden="true">&rarr;</span></span>
                <button
                  class="dest-trip-btn${saved ? ' is-saved' : ''}"
                  type="button"
                  data-wishlist-toggle="${escapeHtml(d.id)}"
                  aria-pressed="${saved}"
                >
                  ${saved ? 'Saved in My Trip &#10003;' : 'Add to My Trip'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function syncWishlistUI() {
    wishlistBadges.forEach((badge) => {
      badge.textContent = String(wishlist.length);
      badge.classList.toggle('has-items', wishlist.length > 0);
    });

    // Update all card buttons and heart icons without re-rendering whole grid unnecessarily
    document.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      const id = btn.getAttribute('data-wishlist-toggle');
      const saved = isSaved(id);
      const dest = DESTINATIONS.find((d) => d.id === id);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      if (btn.classList.contains('dest-save-icon')) {
        const label = dest
          ? saved
            ? `Remove ${dest.name} from My Trip`
            : `Save ${dest.name} to My Trip`
          : 'Toggle My Trip';
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
        const svg = btn.querySelector('svg');
        if (svg) svg.setAttribute('fill', saved ? 'currentColor' : 'none');
      } else {
        btn.innerHTML = saved ? 'Saved in My Trip &#10003;' : 'Add to My Trip';
      }
    });

    // Update active modal save button if open
    if (currentModalDestId && modalSaveBtn) {
      const saved = isSaved(currentModalDestId);
      modalSaveBtn.classList.toggle('is-saved', saved);
      modalSaveBtn.setAttribute('aria-pressed', String(saved));
      modalSaveBtn.innerHTML = saved ? 'Saved in My Trip &#10003;' : 'Add to My Trip';
    }

    renderWishlistDrawer();
  }

  function renderWishlistDrawer() {
    if (!wishlistList || !wishlistEmpty || !wishlistFooter) return;
    const savedDests = wishlist
      .map((id) => DESTINATIONS.find((d) => d.id === id))
      .filter(Boolean);

    if (!savedDests.length) {
      wishlistList.innerHTML = '';
      wishlistEmpty.hidden = false;
      wishlistFooter.hidden = true;
      return;
    }

    wishlistEmpty.hidden = true;
    wishlistFooter.hidden = false;

    wishlistList.innerHTML = savedDests
      .map((d) => {
        const imgSrc = (d.images && d.images[0]) || 'assets/images/hero-sigiriya.webp';
        return `
          <li class="wishlist-item">
            <img class="wishlist-item__thumb" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(d.name)}" width="72" height="54" loading="lazy">
            <div class="wishlist-item__info">
              <button class="wishlist-item__title" type="button" data-open-dest="${escapeHtml(d.id)}">${escapeHtml(d.name)}</button>
              <span class="wishlist-item__meta">${escapeHtml(d.bestTime)} · ${escapeHtml(d.idealStay)}</span>
            </div>
            <button
              class="wishlist-item__remove"
              type="button"
              data-wishlist-remove="${escapeHtml(d.id)}"
              aria-label="Remove ${escapeHtml(d.name)} from My Trip"
              title="Remove"
            >&times;</button>
          </li>
        `;
      })
      .join('');
  }

  function setWishlistDrawerOpen(isOpen) {
    if (!wishlistDrawer) return;
    wishlistDrawer.classList.toggle('is-open', isOpen);
    wishlistDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('no-scroll', isOpen || (modal && modal.classList.contains('is-open')));
    if (isOpen && wishlistClose) wishlistClose.focus();
  }

  /* ------------------------------------------------------------------------
     Modal and URL Hash Deep-Linking (#destination/<id>)
     ------------------------------------------------------------------------ */
  function openDestinationModal(id, updateHash = true) {
    const dest = DESTINATIONS.find((d) => d.id === id);
    if (!dest || !modal) return;
    currentModalDestId = dest.id;

    if (modalImg) {
      modalImg.src = (dest.images && dest.images[0]) || 'assets/images/hero-sigiriya.webp';
      modalImg.alt = `${dest.name} — ${dest.tagline}`;
    }
    if (modalUnescoPill) {
      if (dest.unesco) {
        modalUnescoPill.textContent = dest.unescoSite
          ? `UNESCO World Heritage · ${dest.unescoSite}`
          : 'UNESCO World Heritage Site';
        modalUnescoPill.hidden = false;
      } else {
        modalUnescoPill.hidden = true;
      }
    }
    if (modalProvince) {
      modalProvince.textContent = dest.regionLabel;
    }
    if (modalTitle) {
      modalTitle.textContent = dest.subtitle ? `${dest.name} (${dest.subtitle})` : dest.name;
    }
    if (modalTagline) modalTagline.textContent = dest.tagline;
    if (modalDesc) modalDesc.textContent = dest.description;
    if (modalDrive) modalDrive.textContent = dest.driveFromCmb;
    if (modalBestTime) modalBestTime.textContent = dest.bestTime;
    if (modalStay) modalStay.textContent = dest.idealStay;

    if (modalHighlights) {
      modalHighlights.innerHTML = dest.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
    }
    if (modalInsiderTip) {
      modalInsiderTip.textContent = dest.insiderTip;
    }
    if (modalPairs) {
      modalPairs.innerHTML = (dest.pairsWellWith || [])
        .map((pair) => {
          if (pair.id) {
            return `<button class="dest-pair-chip dest-pair-chip--link" type="button" data-open-dest="${escapeHtml(pair.id)}">${escapeHtml(pair.label)} <span aria-hidden="true">&rarr;</span></button>`;
          }
          return `<span class="dest-pair-chip">${escapeHtml(pair.label)}</span>`;
        })
        .join('');
    }
    if (modalSaveBtn) {
      const saved = isSaved(dest.id);
      modalSaveBtn.setAttribute('data-wishlist-toggle', dest.id);
      modalSaveBtn.classList.toggle('is-saved', saved);
      modalSaveBtn.setAttribute('aria-pressed', String(saved));
      modalSaveBtn.innerHTML = saved ? 'Saved in My Trip &#10003;' : 'Add to My Trip';
    }
    if (modalPlanLink) {
      modalPlanLink.href = `index.html#book-now`;
      modalPlanLink.textContent = 'Include in Custom Route';
    }
    if (modalWaBtn) {
      modalWaBtn.textContent = `Ask About ${dest.name} on WhatsApp`;
      modalWaBtn.setAttribute('data-wa-dest', dest.id);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    const modalDialog = modal.querySelector('.modal__dialog');
    if (modalDialog) modalDialog.scrollTop = 0;

    if (updateHash) {
      const targetHash = `#destination/${dest.id}`;
      if (window.location.hash !== targetHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', targetHash);
      }
    }

    if (modalClose) modalClose.focus();
  }

  function closeDestinationModal(clearHash = true) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    currentModalDestId = null;
    if (!wishlistDrawer || !wishlistDrawer.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
    }

    if (clearHash && /^#dest(ination)?\//i.test(window.location.hash)) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }

  function parseDestinationHash() {
    const hash = window.location.hash || '';
    const match = hash.match(/^#(?:destination|dest)\/([a-z0-9-]+)$/i);
    if (!match) return null;
    const id = match[1].toLowerCase();
    return DESTINATIONS.some((d) => d.id === id) ? id : null;
  }

  function handleHashRoute() {
    const destId = parseDestinationHash();
    if (destId) {
      openDestinationModal(destId, false);
    } else if (modal && modal.classList.contains('is-open')) {
      closeDestinationModal(false);
    }
  }

  function resetAllFilters() {
    state.category = 'all';
    state.season = 'all';
    state.unescoOnly = false;
    state.region = 'all';
    state.query = '';

    categoryButtons.forEach((btn) => {
      const active = btn.getAttribute('data-dest-filter') === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    seasonButtons.forEach((btn) => {
      const active = btn.getAttribute('data-season-filter') === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (unescoToggleBtn) {
      unescoToggleBtn.classList.remove('is-active');
      unescoToggleBtn.setAttribute('aria-pressed', 'false');
    }
    if (searchInput) searchInput.value = '';
    if (searchClearBtn) searchClearBtn.hidden = true;

    renderCards();
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-dest-filter') || 'all';
      state.category = next;
      categoryButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      renderCards();
    });
  });

  seasonButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-season-filter') || 'all';
      state.season = next;
      seasonButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      renderCards();
    });
  });

  if (unescoToggleBtn) {
    unescoToggleBtn.addEventListener('click', () => {
      state.unescoOnly = !state.unescoOnly;
      unescoToggleBtn.classList.toggle('is-active', state.unescoOnly);
      unescoToggleBtn.setAttribute('aria-pressed', String(state.unescoOnly));
      renderCards();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value.trim();
      if (searchClearBtn) searchClearBtn.hidden = !state.query;
      renderCards();
    });
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchInput.value) {
        searchInput.value = '';
        state.query = '';
        if (searchClearBtn) searchClearBtn.hidden = true;
        renderCards();
      }
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      state.query = '';
      searchClearBtn.hidden = true;
      renderCards();
    });
  }

  regionCards.forEach((card) => {
    card.addEventListener('click', () => {
      const targetRegion = card.getAttribute('data-region-select') || 'all';
      state.region = state.region === targetRegion ? 'all' : targetRegion;
      renderCards();
      if (state.region !== 'all') {
        const catalog = document.getElementById('destinations-catalog');
        if (catalog) {
          catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  if (clearRegionBtn) {
    clearRegionBtn.addEventListener('click', () => {
      state.region = 'all';
      renderCards();
    });
  }

  if (resetEmptyBtn) {
    resetEmptyBtn.addEventListener('click', resetAllFilters);
  }

  if (grid) {
    grid.addEventListener('click', (e) => {
      const saveBtn = e.target.closest('[data-wishlist-toggle]');
      if (saveBtn) {
        e.stopPropagation();
        toggleWishlist(saveBtn.getAttribute('data-wishlist-toggle'));
        return;
      }
      const card = e.target.closest('.dest-card, .dest-row');
      if (card) {
        openDestinationModal(card.getAttribute('data-dest-id'));
      }
    });

    grid.addEventListener('keydown', (e) => {
      if (e.target.closest('button, a')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.dest-card, .dest-row');
        if (card) {
          e.preventDefault();
          openDestinationModal(card.getAttribute('data-dest-id'));
        }
      }
    });
  }

  // Global delegation for clickable destination chips (in Modal Pairs, Season Matrix, Wishlist Drawer)
  document.addEventListener('click', (e) => {
    const openTrigger = e.target.closest('[data-open-dest]');
    if (openTrigger) {
      const id = openTrigger.getAttribute('data-open-dest');
      if (id) {
        setWishlistDrawerOpen(false);
        openDestinationModal(id);
      }
      return;
    }

    const removeTrigger = e.target.closest('[data-wishlist-remove]');
    if (removeTrigger) {
      const id = removeTrigger.getAttribute('data-wishlist-remove');
      if (id) toggleWishlist(id);
    }
  });

  if (modalSaveBtn) {
    modalSaveBtn.addEventListener('click', () => {
      if (currentModalDestId) toggleWishlist(currentModalDestId);
    });
  }

  if (modalWaBtn) {
    modalWaBtn.addEventListener('click', () => {
      const dest = DESTINATIONS.find((d) => d.id === currentModalDestId);
      if (!dest) return;
      const msg = `Hello Ceylon Voyage Sri Lanka, I would love to include ${dest.name} in a private Sri Lanka itinerary. Could you suggest the best route and season around it?`;
      handleWhatsAppOrDesk(msg);
    });
  }

  if (modalShareBtn) {
    modalShareBtn.addEventListener('click', () => {
      if (!currentModalDestId) return;
      const shareUrl = `${window.location.origin}${window.location.pathname}#destination/${currentModalDestId}`;
      copyToClipboard(shareUrl).then(() => {
        showToast('Destination link copied to clipboard.');
      });
    });
  }

  if (modalClose) modalClose.addEventListener('click', () => closeDestinationModal(true));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDestinationModal(true);
    });
  }

  // Wishlist Drawer bindings
  wishlistOpenBtns.forEach((btn) => {
    btn.addEventListener('click', () => setWishlistDrawerOpen(true));
  });
  if (wishlistClose) wishlistClose.addEventListener('click', () => setWishlistDrawerOpen(false));
  if (wishlistBackdrop) wishlistBackdrop.addEventListener('click', () => setWishlistDrawerOpen(false));
  if (wishlistClearBtn) wishlistClearBtn.addEventListener('click', clearWishlist);

  if (wishlistCopyBtn) {
    wishlistCopyBtn.addEventListener('click', () => {
      const names = wishlist
        .map((id) => {
          const d = DESTINATIONS.find((x) => x.id === id);
          return d ? d.name : null;
        })
        .filter(Boolean);
      if (!names.length) return;
      const text = `My Sri Lanka Destination Shortlist (Ceylon Voyage):\n- ${names.join('\n- ')}`;
      copyToClipboard(text).then(() => {
        showToast('Shortlist copied — paste into our trip planner anytime.');
      });
    });
  }

  if (wishlistWaBtn) {
    wishlistWaBtn.addEventListener('click', () => {
      const names = wishlist
        .map((id) => {
          const d = DESTINATIONS.find((x) => x.id === id);
          return d ? d.name : null;
        })
        .filter(Boolean);
      if (!names.length) return;
      const msg = `Hello Ceylon Voyage Sri Lanka, here is my saved Sri Lanka destination shortlist:\n- ${names.join('\n- ')}\n\nCould you help stitch these into a private itinerary?`;
      handleWhatsAppOrDesk(msg);
    });
  }

  // CTA WhatsApp / Colombo Desk button fallback handler
  document.querySelectorAll('[data-site-whatsapp-cta]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (getWhatsAppDigits()) return; // Native wa.me link opens normally
      e.preventDefault();
      const msg = 'Hello Ceylon Voyage Sri Lanka, I explored your 39 destinations guide and would love help planning a private Sri Lanka itinerary.';
      handleWhatsAppOrDesk(msg, 'index.html#book-now');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) {
        closeDestinationModal(true);
      } else if (wishlistDrawer && wishlistDrawer.classList.contains('is-open')) {
        setWishlistDrawerOpen(false);
      }
    }
  });

  window.addEventListener('hashchange', handleHashRoute);

  /* ------------------------------------------------------------------------
     Initial Boot
     ------------------------------------------------------------------------ */
  hydrateSiteConfig();
  renderCards();
  syncWishlistUI();
  handleHashRoute();
})();
