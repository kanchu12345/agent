/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Destinations Catalog, Filter and Detail Modal
   ========================================================================== */

(() => {
  'use strict';

  const DESTINATIONS = [
    {
      id: 'adams-peak',
      name: "Adam's Peak",
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Sabaragamuwa Province',
      unesco: true,
      tagline: 'A Sacred Climb Above the Clouds',
      description: "Adam's Peak (Sri Pada) is a revered mountain sanctuary famed for its nighttime lantern-lit pilgrimage trail, spiritual heritage, and breathtaking sunrise views above a sea of clouds.",
      bestTime: 'December to May',
      idealStay: '1–2 Days',
      images: [
        'assets/images/service-adventure.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Lantern-lit sunrise summit climb', 'Sacred footprint shrine at 2,243m', 'Panoramic views over Peak Wilderness Sanctuary']
    },
    {
      id: 'ambuluwawa-tower',
      name: 'Ambuluwawa Tower',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Central Province',
      unesco: false,
      tagline: 'Panoramic Peaks and Cultural Harmony',
      description: 'Rising above Gampola in the central hills, Ambuluwawa is celebrated for its iconic spiral tower, sweeping 360-degree mountain vistas, and multi-religious biodiversity sanctuary.',
      bestTime: 'January to April',
      idealStay: '1 Day',
      images: [
        'assets/images/dest-nuwara-eliya.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Iconic winding white spiral tower', '360-degree misty highland views', 'Multi-faith shrines and botanical gardens']
    },
    {
      id: 'anuradhapura',
      name: 'Anuradhapura',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'North Central Province',
      unesco: true,
      tagline: "A Sacred Journey Through Sri Lanka's Ancient Kingdom",
      description: 'Step into over two millennia of island history among monumental brick stupas, ancient monastic complexes, carved moonstones, and the sacred Jaya Sri Maha Bodhi tree.',
      bestTime: 'January to March',
      idealStay: '1–2 Days',
      images: [
        'assets/images/exp-culture.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Jaya Sri Maha Bodhi sacred fig tree', 'Ruwanwelisaya and Jetavanaramaya stupas', 'Ancient stone reservoirs and royal gardens']
    },
    {
      id: 'arugam-bay',
      name: 'Arugam Bay',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Eastern Province',
      unesco: false,
      tagline: "Ride the Waves on Sri Lanka's Wild East Coast",
      description: 'A world-renowned surf bay framed by swaying palms, golden crescent beaches, tranquil lagoons, and laid-back coastal cafes on the sun-drenched eastern shore.',
      bestTime: 'May to September',
      idealStay: '2–3 Days',
      images: [
        'assets/images/service-beach.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['World-class right-hand point breaks', 'Pottuvil Lagoon mangrove boat safari', 'Kumana National Park birdlife nearby']
    },
    {
      id: 'bentota',
      name: 'Bentota',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Where Tranquil River Meets Golden Ocean',
      description: 'Sri Lanka’s premier resort coast combines wide palm-fringed sands, calm river mangrove safaris, water sports, and Geoffrey Bawa’s celebrated tropical modernist gardens.',
      bestTime: 'Nov – Apr',
      idealStay: '2–3 Days',
      images: [
        'assets/images/hero-beach.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Bentota River mangrove boat cruise', 'Brief Garden and Lunuganga Estate', 'Sea turtle conservation hatcheries']
    },
    {
      id: 'colombo',
      name: 'Colombo',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Western Province',
      unesco: false,
      tagline: 'Where Heritage, Culture, and City Life Converge',
      description: 'The vibrant oceanfront capital blends colonial-era architecture, contemporary art galleries, bustling spice markets, lakeside temples, and acclaimed Sri Lankan dining.',
      bestTime: 'Year-round',
      idealStay: '1–2 Days',
      images: [
        'assets/images/service-transfers.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Galle Face Green sunset promenade', 'Gangaramaya Temple and National Museum', 'Pettah markets and boutique dining']
    },
    {
      id: 'dambulla',
      name: 'Dambulla',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Central Province',
      unesco: false,
      tagline: "A Gateway to Sri Lanka's Ancient Wonders",
      description: 'Home to the awe-inspiring Golden Cave Temple filled with centuries-old Buddhist murals and statues, Dambulla is the ideal base for exploring the Cultural Triangle.',
      bestTime: 'Year-round',
      idealStay: '2–3 Days',
      images: [
        'assets/images/hero-sigiriya.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Five sacred painted rock cave shrines', 'Over 150 ancient Buddha statues', 'Easy access to Sigiriya and Minneriya']
    },
    {
      id: 'ella',
      name: 'Ella',
      category: 'hills',
      categoryLabel: 'Hill Country',
      province: 'Uva Province',
      unesco: false,
      tagline: 'Where Misty Mountains Meet Tea Country',
      description: 'Nestled among emerald tea estates and dramatic mountain gaps, Ella charms travellers with the iconic Nine Arch Bridge, Little Adam’s Peak, and scenic highland train journeys.',
      bestTime: 'January to March',
      idealStay: '2–3 Days',
      images: [
        'assets/images/hero-ella.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Nine Arch Bridge scenic train crossing', 'Little Adam’s Peak and Ella Rock hikes', 'Ravana Falls and artisan tea factories']
    },
    {
      id: 'galle',
      name: 'Galle',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: true,
      tagline: 'Where Colonial Charm Meets Coastal Beauty',
      description: 'Wander cobblestone lanes inside the 17th-century Dutch Fort, lined with boutique mansions, spice shops, oceanfront ramparts, and the iconic white Galle Lighthouse.',
      bestTime: 'December to April',
      idealStay: '1–2 Days',
      images: [
        'assets/images/dest-galle.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['UNESCO Dutch Fort sunset rampart walk', 'Galle Lighthouse and Maritime Museum', 'Boutique cafes, galleries and artisan shops']
    },
    {
      id: 'hikkaduwa',
      name: 'Hikkaduwa',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Where Surfing Meets Marine Wonders',
      description: 'A lively southern beach town famous for shallow coral reefs, wild green sea turtles swimming close to shore, reef surf breaks, and vibrant oceanfront sunsets.',
      bestTime: 'November to March',
      idealStay: '1–2 Days',
      images: [
        'assets/images/dest-mirissa.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Snorkeling with sea turtles and reef fish', 'Hikkaduwa Coral Sanctuary glass-bottom boats', 'Beginner and intermediate surf breaks']
    },
    {
      id: 'horton-plains',
      name: 'Horton Plains',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'Central Province',
      unesco: false,
      tagline: 'Misty Highlands and Breathtaking Mountain Views',
      description: 'A dramatic cloud-forest plateau standing over 2,000 metres high, featuring sweeping highland grasslands, Baker’s Falls, endemic sambar deer, and the sheer cliff of World’s End.',
      bestTime: 'January to March',
      idealStay: '1 Day',
      images: [
        'assets/images/service-adventure.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ["World's End 880m sheer cliff drop", "Baker's Falls scenic trail loop", 'Cloud forest and endemic highland wildlife']
    },
    {
      id: 'induruwa-beach',
      name: 'Induruwa Beach',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'A Peaceful Escape by the Sea',
      description: 'Just south of Bentota, Induruwa offers an uncrowded stretch of golden sand, gentle tropical breezes, serene beachfront villas, and unforgettable Indian Ocean sunsets.',
      bestTime: 'November to April',
      idealStay: '1–2 Days',
      images: [
        'assets/images/hero-beach.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Quiet uncrowded palm-lined shoreline', 'Boutique beachfront retreats', 'Nearby Kosgoda turtle conservation']
    },
    {
      id: 'kalpitiya',
      name: 'Kalpitiya',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'North Western Province',
      unesco: false,
      tagline: "An Adventure Playground on Sri Lanka's Northwestern Coast",
      description: 'A sun-baked coastal peninsula famed for vast flat-water kitesurfing lagoons, pods of spinner dolphins offshore, Bar Reef coral snorkeling, and untouched sandy islands.',
      bestTime: 'May to October',
      idealStay: '2–3 Days',
      images: [
        'assets/images/dest-trincomalee.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['World-class kitesurfing lagoons', 'Spinner dolphin watching expeditions', 'Bar Reef marine sanctuary snorkeling']
    },
    {
      id: 'kandy',
      name: 'Kandy',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Central Province',
      unesco: false,
      tagline: 'A Timeless Journey Through Royal Heritage',
      description: 'Sri Lanka’s last royal hill capital encircles a tranquil lake and safeguards the revered Temple of the Sacred Tooth Relic, Peradeniya Botanical Gardens, and vibrant Kandyan dance.',
      bestTime: 'May – August',
      idealStay: '2–3 Days',
      images: [
        'assets/images/dest-kandy.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Temple of the Sacred Tooth Relic', 'Royal Botanical Gardens of Peradeniya', 'Traditional Kandyan cultural performance']
    },
    {
      id: 'minneriya',
      name: 'Minneriya National Park and Wildlife',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'North Central Province',
      unesco: false,
      tagline: 'Witness the Magic of the Wild Elephant Gathering',
      description: 'During the dry season, hundreds of wild Asian elephants congregate along the lush shores of the ancient Minneriya tank in one of Asia’s greatest wildlife spectacles.',
      bestTime: 'May to October',
      idealStay: '1 Day',
      images: [
        'assets/images/service-wildlife.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Famous seasonal Wild Elephant Gathering', 'Private 4x4 jeep safari along Minneriya Tank', 'Rich flocks of pelicans, storks and eagles']
    },
    {
      id: 'mirissa',
      name: 'Mirissa',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Sun-Kissed Shores and Unforgettable Ocean Adventures',
      description: 'A postcard-perfect crescent bay celebrated for Coconut Tree Hill, blue whale watching voyages, turquoise surf coves, and candlelit seafood dinners by the waves.',
      bestTime: 'November to April',
      idealStay: '2–3 Days',
      images: [
        'assets/images/dest-mirissa.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Seasonal blue whale and dolphin cruises', 'Coconut Tree Hill and Secret Beach', 'Golden sunset beach dining']
    },
    {
      id: 'nuwara-eliya',
      name: 'Nuwara Eliya',
      category: 'hills',
      categoryLabel: 'Hill Country',
      province: 'Central Province',
      unesco: false,
      tagline: 'A Touch of English Charm in the Highlands',
      description: 'Known as "Little England", this cool-climate hill station is wrapped in manicured Ceylon tea estates, misty waterfalls, heritage colonial bungalows, and Gregory Lake.',
      bestTime: 'February to April',
      idealStay: '2–3 Days',
      images: [
        'assets/images/dest-nuwara-eliya.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Working Ceylon tea factory and tasting', 'Gregory Lake and Victoria Park gardens', 'Colonial heritage bungalows and cool mountain air']
    },
    {
      id: 'pinnawala',
      name: 'Pinnawala',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'Sabaragamuwa Province',
      unesco: false,
      tagline: 'A Heartwarming Encounter with Gentle Giants',
      description: 'Set beside the Maha Oya River on the scenic route between Colombo and Kandy, Pinnawala offers memorable views of herds of Sri Lankan elephants bathing along the rocky riverbank.',
      bestTime: 'January to April',
      idealStay: '1 Day',
      images: [
        'assets/images/dest-yala.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Riverbank elephant bathing sessions', 'Scenic stop between Colombo and Kandy', 'Artisan eco-paper and spice garden visits']
    },
    {
      id: 'polonnaruwa',
      name: 'Polonnaruwa',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'North Central Province',
      unesco: true,
      tagline: 'Explore the Grandeur of a Forgotten Kingdom',
      description: 'Sri Lanka’s medieval royal capital preserves exquisitely carved stone Buddha figures at Gal Vihara, grand palace ruins, lotus baths, and leafy cycling trails.',
      bestTime: 'May to September',
      idealStay: '1–2 Days',
      images: [
        'assets/images/exp-culture.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Gal Vihara rock-cut Buddha masterpieces', 'Royal Palace and Quadrangle stone ruins', 'Parakrama Samudra ancient reservoir']
    },
    {
      id: 'sigiriya',
      name: 'Sigiriya',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Central Province',
      unesco: false,
      tagline: 'An Ancient Wonder Carved into the Sky',
      description: 'Towering 200 metres above emerald jungle canopies, the 5th-century Lion Rock Fortress captivates visitors with landscaped water gardens, frescoes, and panoramic summit ruins.',
      bestTime: 'January to April',
      idealStay: '1–2 Days',
      images: [
        'assets/images/hero-sigiriya.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Lion Rock Fortress summit climb', 'Ancient water gardens and Mirror Wall', 'Pidurangala Rock sunrise viewpoint']
    },
    {
      id: 'tangalle',
      name: 'Tangalle',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Secluded Shores and Serene Coastal Beauty',
      description: 'Along the tranquil deep south, Tangalle boasts sweeping palm-backed bays, turquoise lagoons, luxury boutique hideaways, and protected sea turtle nesting beaches at Rekawa.',
      bestTime: 'November to April',
      idealStay: '2–3 Days',
      images: [
        'assets/images/service-hotels.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Secluded Goyambokka and Silent Beach', 'Rekawa sea turtle nesting sanctuary', 'Mulkirigala Rock Temple excursion']
    },
    {
      id: 'weligama',
      name: 'Weligama',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'A Laid-Back Surf Town with Authentic Coastal Charm',
      description: 'Framed by a gentle sandy bay ideal for beginner surfers, Weligama pairs traditional stilt-fishing heritage and Taprobane Island views with lively beach cafes.',
      bestTime: 'November to April',
      idealStay: '1–2 Days',
      images: [
        'assets/images/service-beach.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Gentle sandy beach-break surfing', 'Iconic Taprobane Island and stilt fishermen', 'Vibrant surf cafes and coastal boutiques']
    },
    {
      id: 'wilpattu',
      name: 'Wilpattu National Park',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'North Western Province',
      unesco: false,
      tagline: "Discover Sri Lanka's Wild Side",
      description: 'Sri Lanka’s largest and oldest national park is famed for its natural sand-rimmed lakes ("willus"), dense untamed woodland, elusive Sri Lankan leopards, and sloth bears.',
      bestTime: 'May to early September',
      idealStay: '1–2 Days',
      images: [
        'assets/images/dest-yala.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Elusive Sri Lankan leopards and sloth bears', 'Uncrowded natural willu lake landscapes', 'Private morning and afternoon 4x4 safaris']
    },
    {
      id: 'negombo',
      name: 'Negombo',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Western Province',
      unesco: false,
      tagline: 'Golden Lagoon Town Minutes from the Airport',
      description: 'An atmospheric coastal fishing town just north of Colombo International Airport, known for its palm-lined lagoon, Dutch-era canals, sunrise fish markets, and relaxed arrival or departure stays.',
      bestTime: 'November to April',
      idealStay: '1 Day',
      images: [
        'assets/images/hero-beach.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Muthurajawela Lagoon boat safaris', 'Historic Dutch Canal and lively morning fish market', 'Convenient 20-minute transfer from CMB airport']
    },
    {
      id: 'haputale',
      name: 'Haputale',
      category: 'hills',
      categoryLabel: 'Hill Country',
      province: 'Uva Province',
      unesco: false,
      tagline: 'Cloud-Swept Ridge Views Across Five Provinces',
      description: 'Perched along the dramatic southern edge of the central highlands, Haputale offers misty tea-estate trails, sunrise views from Lipton’s Seat, and the historic Dambatenne Tea Factory.',
      bestTime: 'January to March',
      idealStay: '1–2 Days',
      images: [
        'assets/images/dest-nuwara-eliya.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ["Sunrise hike to Lipton's Seat viewpoint", 'Historic Dambatenne Tea Factory tour', 'Quiet hill-country ridge alternative to Ella']
    },
    {
      id: 'hiriketiya',
      name: 'Hiriketiya',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Sheltered Horseshoe Surf Bay and Tropical Cafes',
      description: 'Tucked along the deep south coast near Dikwella, this lush palm-ringed horseshoe bay draws surfers, families, and creative travellers seeking warm waves and relaxed boutique stays.',
      bestTime: 'November to April',
      idealStay: '2–3 Days',
      images: [
        'assets/images/service-beach.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Consistent beginner and intermediate reef waves', 'Calm crescent swimming cove framed by jungle hills', 'Independent coffee roasters and boutique villas']
    },
    {
      id: 'yala',
      name: 'Yala National Park',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Leopard Trails Between Scrubland and Indian Ocean',
      description: 'Sri Lanka’s most celebrated wildlife sanctuary pairs dry coastal forest and golden lagoons with some of the highest wild leopard densities on earth, alongside elephants, crocodiles, and peacocks.',
      bestTime: 'February to July',
      idealStay: '1–2 Days',
      images: [
        'assets/images/service-wildlife.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Private morning and afternoon 4x4 leopard safaris', 'Scenic coastal lagoons and wild elephants', 'Tented safari lodges bordering the park']
    },
    {
      id: 'udawalawe',
      name: 'Udawalawe National Park',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'Sabaragamuwa Province',
      unesco: false,
      tagline: 'Wide Savanna Plains Alive with Wild Elephants',
      description: 'Set against dramatic mountain ridges around the vast Udawalawe Reservoir, this open grassland park offers year-round close encounters with roaming herds of wild Asian elephants and abundant birdlife.',
      bestTime: 'Year-round',
      idealStay: '1 Day',
      images: [
        'assets/images/dest-yala.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Guaranteed sightings of wild elephant herds', 'Scenic open plains ideal for wildlife photography', 'Easy transfer link between Ella and the south coast']
    },
    {
      id: 'trincomalee',
      name: 'Trincomalee',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Eastern Province',
      unesco: false,
      tagline: 'Deep Natural Harbours, Coral Islands and Cliffside Temples',
      description: 'On Sri Lanka’s sunlit northeast coast, Trincomalee pairs calm turquoise swimming beaches at Nilaveli and Uppuveli with Pigeon Island reef snorkeling and the clifftop Koneswaram Temple.',
      bestTime: 'May to September',
      idealStay: '2–3 Days',
      images: [
        'assets/images/dest-trincomalee.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Snorkeling at Pigeon Island Marine National Park', 'Seasonal blue whale watching off Trincomalee', 'Historic Koneswaram Temple above Swami Rock']
    },
    {
      id: 'pasikudah',
      name: 'Pasikudah',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Eastern Province',
      unesco: false,
      tagline: 'Glass-Calm Shallow Turquoise Waters on the East Coast',
      description: 'Renowned for one of the longest stretches of shallow reef-protected shoreline in the world, Pasikudah is ideal for relaxed family beach holidays, calm morning swims, and serene oceanfront resorts.',
      bestTime: 'May to September',
      idealStay: '2–3 Days',
      images: [
        'assets/images/service-hotels.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Shallow, calm reef-protected bay ideal for families', 'Sunrise walks along spotless white-gold sands', 'Easy side trip from Polonnaruwa and Sigiriya']
    },
    {
      id: 'jaffna',
      name: 'Jaffna and Northern Sri Lanka',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Northern Province',
      unesco: false,
      tagline: 'Vibrant Tamil Culture, Island Causeways and Coastal Heritage',
      description: 'Sri Lanka’s northern peninsula offers a wonderfully distinct cultural world — vibrant Dravidian temple architecture, historic Jaffna Fort, palmyra-lined island roads, and bold northern cuisine.',
      bestTime: 'January to September',
      idealStay: '2–3 Days',
      images: [
        'assets/images/exp-culture.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Nallur Kandaswamy Kovil and historic Jaffna Fort', 'Scenic boat excursion to Delft or Nainativu Island', 'Authentic Jaffna crab curry and palmyra treats']
    },
    {
      id: 'batticaloa',
      name: 'Batticaloa',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Eastern Province',
      unesco: false,
      tagline: 'Island City of Lagoons, Dutch Forts and Singing Fish',
      description: 'An atmospheric east-coast lagoon city linked by bridges and surrounded by palm-fringed bays, historic Dutch ramparts, serene Kallady Beach, and vibrant eastern Tamil culture.',
      bestTime: 'May to September',
      idealStay: '1–2 Days',
      images: [
        'assets/images/dest-trincomalee.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Historic Batticaloa Dutch Fort beside the lagoon', 'Sunrise walks along Kallady Beach', 'Gateway to Pasikudah and Kalkudah bays']
    },
    {
      id: 'beruwala',
      name: 'Beruwala',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Western Province',
      unesco: false,
      tagline: 'Historic Coastal Resort Town and Golden Mile Shoreline',
      description: 'Marking Sri Lanka’s earliest Muslim settlement from the 8th century, Beruwala blends golden swimming beaches, traditional gem merchants, Ayurveda retreats, and the clifftop Masjid-ul-Abrar.',
      bestTime: 'November to April',
      idealStay: '2–3 Days',
      images: [
        'assets/images/hero-beach.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Golden Mile beachfront and calm swimming waters', 'Historic Masjid-ul-Abrar mosque above the bay', 'Barberyn Lighthouse island boat trip']
    },
    {
      id: 'bundala',
      name: 'Bundala National Park',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Coastal Wetland Sanctuary for Migratory Birdlife',
      description: 'A Ramsar wetland biosphere east of Hambantota where salt lagoons, coastal dunes, and open scrub shelter thousands of migratory flamingos, wild elephants, crocodiles, and nesting sea turtles.',
      bestTime: 'September to March',
      idealStay: '1 Day',
      images: [
        'assets/images/dest-yala.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Over 190 resident and migratory bird species', 'Seasonal flocks of greater flamingos', 'Quiet 4x4 safari alternative near Yala and Hambantota']
    },
    {
      id: 'hambantota',
      name: 'Hambantota',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Sun-Baked Coastal Gateway to the Deep South',
      description: 'Set along Sri Lanka’s arid southeastern coast, Hambantota serves as a convenient hub connecting sweeping ocean bays, historic salt pans, Bundala wetlands, and Yala safaris.',
      bestTime: 'November to April',
      idealStay: '1–2 Days',
      images: [
        'assets/images/service-beach.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Dry-zone salt lagoons and oceanfront golf resorts', 'Easy access to Bundala, Yala, and Udawalawe', 'Ridiyagama Safari Park family excursion']
    },
    {
      id: 'kalkudah',
      name: 'Kalkudah',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Eastern Province',
      unesco: false,
      tagline: 'Quiet Unspoiled Sands Beside Pasikudah Bay',
      description: 'Just south of Pasikudah in Batticaloa District, Kalkudah offers a serene, uncrowded stretch of white-gold east-coast beach framed by coconut groves and crystal Indian Ocean swells.',
      bestTime: 'May to September',
      idealStay: '2–3 Days',
      images: [
        'assets/images/service-hotels.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Peaceful uncrowded east-coast shoreline', 'Warm calm mornings for swimming and paddleboarding', 'Easy day trips to Batticaloa Lagoon']
    },
    {
      id: 'katunayake',
      name: 'Katunayake',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Western Province',
      unesco: false,
      tagline: 'Sri Lanka’s International Welcome and Airport Hub',
      description: 'Located near Negombo Lagoon just north of Colombo, Katunayake is home to Bandaranaike International Airport and the starting point for private airport transfers across the entire island.',
      bestTime: 'Year-round',
      idealStay: '1 Day',
      images: [
        'assets/images/service-transfers.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Direct arrivals at Bandaranaike International Airport (CMB)', 'Quick 20-minute transfer to Negombo beaches', 'Smooth gateway to expressways heading south and inland']
    },
    {
      id: 'kitulgala',
      name: 'Kitulgala',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'Sabaragamuwa Province',
      unesco: false,
      tagline: 'Rainforest Rapids and Classic Cinema Heritage',
      description: 'Nestled along the Kelani River in Sri Lanka’s lush wet-zone rainforest, Kitulgala is celebrated for thrilling white-water rafting, canyoning, birdwatching, and its role in The Bridge on the River Kwai.',
      bestTime: 'January to April',
      idealStay: '1–2 Days',
      images: [
        'assets/images/service-adventure.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Grade 2–3 white-water rafting on the Kelani River', 'Belilena prehistoric cave and rainforest treks', 'Scenic stop between Colombo and Nuwara Eliya']
    },
    {
      id: 'knuckles-range',
      name: 'Knuckles Mountain Range',
      category: 'hills',
      categoryLabel: 'Hill Country',
      province: 'Central Province',
      unesco: true,
      tagline: 'Cloud-Draped Wilderness Peaks Above Kandy',
      description: 'Named for its fist-shaped ridge line (Dumbara Kanduvetiya), this UNESCO biodiversity hotspot northeast of Kandy rewards hikers with misty cloud forests, terraced villages, and hidden waterfalls.',
      bestTime: 'January to April',
      idealStay: '1–2 Days',
      images: [
        'assets/images/hero-ella.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Guided ridge treks to Mini World’s End and Sera Ella', 'UNESCO-listed endemic cloud-forest ecosystems', 'Remote highland village trails near Kandy']
    },
    {
      id: 'mannar',
      name: 'Mannar',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Northern Province',
      unesco: false,
      tagline: 'Ancient Baobab Island Linked by Ocean Causeway',
      description: 'Connected to the mainland by a dramatic causeway, Mannar Island offers centuries-old baobab trees, historic Portuguese-Dutch forts, remote sandbars of Adam’s Bridge, and rich coastal birdlife.',
      bestTime: 'January to March',
      idealStay: '1–2 Days',
      images: [
        'assets/images/dest-trincomalee.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Centuries-old Pallimunai baobab tree and Mannar Fort', 'Scenic sandbars of Talaimannar and Adam’s Bridge', 'Seasonal migratory birds along Vankalai Sanctuary']
    },
    {
      id: 'matara',
      name: 'Matara',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Southern Heritage Town Beside the Nilwala River',
      description: 'Rooted in ancient Ruhuna history and shaped by Dutch colonial ramparts, Matara brings together the iconic Star Fort, Dondra Head lighthouse, Polhena coral beach, and vibrant local markets.',
      bestTime: 'November to April',
      idealStay: '1 Day',
      images: [
        'assets/images/dest-galle.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['18th-century Dutch Star Fort and Paravi Duwa temple', 'Dondra Head — Sri Lanka’s southernmost lighthouse', 'Calm turtle snorkeling at Polhena Beach']
    },
    {
      id: 'nilaveli',
      name: 'Nilaveli',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Eastern Province',
      unesco: false,
      tagline: 'Soft White Sands Facing Pigeon Island Reef',
      description: 'Just north of Trincomalee on the sunlit east coast, Nilaveli is prized for its wide powdery shoreline, crystalline turquoise shallows, and boat access to Pigeon Island Marine National Park.',
      bestTime: 'May to September',
      idealStay: '2–3 Days',
      images: [
        'assets/images/dest-trincomalee.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Direct boat trips to Pigeon Island coral reef', 'Long tranquil sands ideal for sunrise walks', 'Nearby Kanniya hot springs excursion']
    },
    {
      id: 'puttalam',
      name: 'Puttalam',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'North Western Province',
      unesco: false,
      tagline: 'Historic Lagoon Coast and Traditional Salt Pans',
      description: 'Set along the dry northwestern coastal belt, Puttalam blends centuries-old salt-harvesting traditions, lagoon fishing heritage, and proximity to both Kalpitiya Peninsula and Wilpattu National Park.',
      bestTime: 'May to October',
      idealStay: '1 Day',
      images: [
        'assets/images/exp-culture.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Scenic Puttalam Lagoon and traditional salt pans', 'Convenient base between Kalpitiya and Wilpattu', 'Historic ties to early island maritime legends']
    },
    {
      id: 'ratnapura',
      name: 'Ratnapura',
      category: 'culture',
      categoryLabel: 'Culture and Heritage',
      province: 'Sabaragamuwa Province',
      unesco: false,
      tagline: 'Sri Lanka’s Fabled City of Sapphires and Gems',
      description: 'Surrounded by misty forested hills and lush river valleys, Ratnapura is world-famous for sapphire, ruby, and precious gemstone mining, museum collections, and scenic access to Adam’s Peak and Sinharaja.',
      bestTime: 'January to April',
      idealStay: '1 Day',
      images: [
        'assets/images/dest-kandy.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Traditional gem mine and cutting workshop visits', 'National Museum of Ratnapura heritage exhibits', 'Gateway to Sinharaja Rainforest and Bopath Ella Falls']
    },
    {
      id: 'sinharaja',
      name: 'Sinharaja Forest Reserve',
      category: 'wildlife',
      categoryLabel: 'Wildlife and Nature',
      province: 'Sabaragamuwa Province',
      unesco: true,
      tagline: 'Ancient Primary Rainforest Alive with Endemic Wildlife',
      description: 'Sri Lanka’s last major tract of virgin tropical rainforest — a UNESCO World Heritage Site and Biosphere Reserve — teems with rare endemic birds, towering canopies, waterfalls, and quiet forest trails.',
      bestTime: 'January to April',
      idealStay: '1–2 Days',
      images: [
        'assets/images/service-adventure.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Guided nature walks with expert local trackers', 'Over 95% of Sri Lanka’s endemic bird species', 'UNESCO Biosphere Reserve primary rainforest canopy']
    },
    {
      id: 'unawatuna',
      name: 'Unawatuna',
      category: 'beaches',
      categoryLabel: 'Beaches and Coast',
      province: 'Southern Province',
      unesco: false,
      tagline: 'Turquoise Horseshoe Bay Minutes from Galle Fort',
      description: 'Framed by leafy Rumassala Hills just south of Galle, Unawatuna is beloved for reef-sheltered swimming, Jungle Beach coves, scuba diving, beachfront seafood cafes, and the hillside Japanese Peace Pagoda.',
      bestTime: 'November to April',
      idealStay: '2–3 Days',
      images: [
        'assets/images/dest-mirissa.webp'
        // , 'assets/images/YOUR-IMAGE-2.webp'
        // , 'assets/images/YOUR-IMAGE-3.webp'
        // , 'assets/images/YOUR-IMAGE-4.webp'
      ],
      highlights: ['Protected crescent bay and Jungle Beach cove', 'Japanese Peace Pagoda sunset views over Galle', 'Reef diving, snorkeling, and relaxed coastal dining']
    }
  ];

  const grid = document.getElementById('dest-grid');
  const countLabel = document.getElementById('dest-count-label');
  const filterButtons = Array.from(document.querySelectorAll('[data-dest-filter]'));

  const modal = document.getElementById('dest-modal');
  const modalClose = document.getElementById('dest-modal-close');
  const modalImg = document.getElementById('dest-modal-img');
  const modalProvince = document.getElementById('dest-modal-province');
  const modalTitle = document.getElementById('dest-modal-title');
  const modalTagline = document.getElementById('dest-modal-tagline');
  const modalDesc = document.getElementById('dest-modal-desc');
  const modalBestTime = document.getElementById('dest-modal-besttime');
  const modalStay = document.getElementById('dest-modal-stay');
  const modalHighlights = document.getElementById('dest-modal-highlights');
  const modalPlanLink = document.getElementById('dest-modal-plan');

  let activeFilter = 'all';
  let activeSliderTimers = [];

  function clearSliderTimers() {
    activeSliderTimers.forEach((id) => window.clearInterval(id));
    activeSliderTimers = [];
  }

  function initDestSliders() {
    clearSliderTimers();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!grid || prefersReduced) return;

    const sliders = Array.from(grid.querySelectorAll('.dest-card-slider'));
    sliders.forEach((slider, idx) => {
      const imgs = Array.from(slider.querySelectorAll('img')).slice(0, 4);
      if (imgs.length < 2) return;
      const dots = Array.from(slider.parentElement.querySelectorAll('.dest-slider-dot'));
      const card = slider.closest('.dest-card');
      let current = 0;
      let paused = false;

      if (card) {
        card.addEventListener('mouseenter', () => { paused = true; });
        card.addEventListener('mouseleave', () => { paused = false; });
      }

      const timer = window.setInterval(() => {
        if (paused || document.hidden) return;
        imgs[current].classList.remove('is-active');
        if (dots[current]) dots[current].classList.remove('is-active');
        current = (current + 1) % imgs.length;
        imgs[current].classList.add('is-active');
        if (dots[current]) dots[current].classList.add('is-active');
      }, 3600 + (idx % 4) * 450);

      activeSliderTimers.push(timer);
    });
  }

  function renderCards(filter) {
    if (!grid) return;
    const filtered = filter === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === filter);

    if (countLabel) {
      countLabel.textContent = `SHOWING ${filtered.length} OF ${DESTINATIONS.length}`;
    }

    grid.innerHTML = filtered.map((d) => {
      const imgs = (d.images && d.images.length ? d.images : [d.image]).slice(0, 4);
      const dotsHtml = imgs.length > 1
        ? `<div class="dest-slider-dots" aria-hidden="true">${imgs.map((_, i) => `<span class="dest-slider-dot${i === 0 ? ' is-active' : ''}"></span>`).join('')}</div>`
        : '';
      return `
      <article class="dest-card" data-dest-id="${d.id}" tabindex="0" role="button" aria-label="Explore ${d.name}">
        <div class="dest-card__media">
          <div class="dest-card-slider">
            ${imgs.map((src, i) => `<img class="${i === 0 ? 'is-active' : ''}" src="${src}" alt="${i === 0 ? `${d.name} — ${d.tagline}` : ''}" width="640" height="480" loading="lazy">`).join('')}
          </div>
          <div class="dest-card__scrim" aria-hidden="true"></div>
          <div class="dest-card__badges">
            <span class="dest-badge-cat">${d.categoryLabel}</span>
            ${d.unesco ? '<span class="dest-badge-unesco">UNESCO</span>' : ''}
          </div>
          ${dotsHtml}
        </div>
        <div class="dest-card__body">
          <div class="dest-card__province">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${d.province}</span>
          </div>
          <h3 class="dest-card__title">${d.name}</h3>
          <p class="dest-card__tagline">${d.tagline}</p>
          <p class="dest-card__desc">${d.description}</p>
          <dl class="dest-card__meta">
            <div class="dest-meta-item">
              <dt>Best Time</dt>
              <dd>${d.bestTime}</dd>
            </div>
            <div class="dest-meta-item">
              <dt>Ideal Stay</dt>
              <dd>${d.idealStay}</dd>
            </div>
          </dl>
          <div class="dest-card__footer">
            <span class="dest-card__cta">Explore Destination</span>
            <span class="dest-card__arrow" aria-hidden="true">&rarr;</span>
          </div>
        </div>
      </article>
    `;
    }).join('');

    initDestSliders();
  }

  function openDestinationModal(id) {
    const dest = DESTINATIONS.find((d) => d.id === id);
    if (!dest || !modal) return;
    if (modalImg) {
      modalImg.src = (dest.images && dest.images[0]) || dest.image;
      modalImg.alt = `${dest.name} — ${dest.tagline}`;
    }
    if (modalProvince) {
      modalProvince.textContent = dest.unesco
        ? `${dest.province} • UNESCO Heritage`
        : `${dest.province} • ${dest.categoryLabel}`;
    }
    if (modalTitle) modalTitle.textContent = dest.name;
    if (modalTagline) modalTagline.textContent = dest.tagline;
    if (modalDesc) modalDesc.textContent = dest.description;
    if (modalBestTime) modalBestTime.textContent = dest.bestTime;
    if (modalStay) modalStay.textContent = dest.idealStay;
    if (modalHighlights) {
      modalHighlights.innerHTML = dest.highlights.map((h) => `<li>${h}</li>`).join('');
    }
    if (modalPlanLink) {
      modalPlanLink.href = `index.html#book-now`;
      modalPlanLink.textContent = `Plan a Trip to ${dest.name}`;
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (modalClose) modalClose.focus();
  }

  function closeDestinationModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-dest-filter') || 'all';
      if (next === activeFilter) return;
      activeFilter = next;
      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      renderCards(activeFilter);
    });
  });

  if (grid) {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.dest-card');
      if (card) openDestinationModal(card.getAttribute('data-dest-id'));
    });
    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.dest-card');
        if (card) {
          e.preventDefault();
          openDestinationModal(card.getAttribute('data-dest-id'));
        }
      }
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeDestinationModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDestinationModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeDestinationModal();
    }
  });

  renderCards('all');
})();
