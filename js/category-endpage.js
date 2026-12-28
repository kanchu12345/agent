/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Category End-Page Interactive Renderer
   Covers EVERY top-bar main menu, sub-menu, and Option B category:
     Main/Sub Menus: day, colombo-day, kandy-day, round, honeymoon, budget,
                     cultural, east-coast, beach-wildlife, sightseeing, ramayana
     Option B Pills: beach, wildlife, hill-country, buddhist-heritage,
                     ayurvedic, family, adventure, golf, all
   Renders 4 polished Ceylon Voyage sections below the package grid:
     1. 2-Column Interactive Route Map + Quote + Circuit Ribbon
     2. 2-Card Seasonal Guide
     3. 6-Card Top Experiences Grid
     4. Accordion FAQs and Travel Etiquette Guide
   ========================================================================== */

(() => {
  'use strict';

  const mount = document.getElementById('cv-category-endpage');
  if (!mount) return;

  const params = new URLSearchParams(window.location.search);
  const forcedCat = (mount.getAttribute('data-endpage-category') || '').toLowerCase().trim();
  const skipMap = mount.getAttribute('data-endpage-skip-map') === '1';
  const rawCat = forcedCat || (params.get('category') || '').toLowerCase().trim();
  const rawType = (params.get('type') || '').toLowerCase().trim();
  const activeKey = rawCat || (rawType === 'day' ? 'day' : (rawType === 'round' ? 'round' : 'all'));

  const CATEGORY_CONTENT = {
    day: {
      eyebrow: 'PRIVATE SINGLE-DAY EXCURSIONS',
      quote: '“Even a single sunlit day in Sri Lanka can carry you from historic city domes to ancient cliffside fortresses and emerald tea ridges.”',
      quoteCaption: 'Ceylon Voyage Day Tours',
      title: 'Make Every Day Count Across Sri Lanka:',
      subtitle: 'Private Departures From Colombo and Kandy',
      lead: 'Short on time or staying in one hotel? Travel privately in an air-conditioned vehicle with a local chauffeur-guide who times every departure, scenic stop, and meal around your comfort.',
      circuitLabel: 'Popular Day-Trip Corridors:',
      stops: ['Colombo', 'Galle Fort', 'Kandy', 'Pinnawala', 'Sigiriya', 'Nuwara Eliya'],
      highlights: [
        'Door-to-door hotel pick-up and drop-off',
        'Dedicated private AC vehicle',
        'Flexible pacing and lunch stops',
        'Zero forced shopping detours'
      ],
      inquiryLabel: 'Day Tours',
      seasonsTitle: 'Best Conditions for Day Trips',
      seasonsSub: 'Morning Starts and Regional Timing',
      seasons: [
        {
          badge: 'Year-Round Departures',
          title: 'Early Morning Advantage',
          loc: 'Colombo · Kandy · Galle · Sigiriya',
          desc: 'Starting between 6:30 AM and 8:00 AM helps you beat city traffic, enjoy softer photography light, and explore heritage sites before midday heat.',
          perks: [
            '<strong>Prime Activities:</strong> Guided city walks, UNESCO day circuits, and coastal sunset returns.',
            '<strong>Ideal For:</strong> Business travellers, cruise guests, and short stopovers.'
          ]
        },
        {
          badge: 'Seasonal Highlights',
          title: 'Coasts and Hill Stations',
          loc: 'Southern Coast (Nov–Apr) · Central Hills (Year-Round)',
          desc: 'Pair sunny southern fort excursions during winter months with lush misty tea drives and wildlife safaris throughout the year.',
          perks: [
            '<strong>Prime Activities:</strong> Galle Fort strolls, Kandy hill-country loops, and elephant sanctuary visits.',
            '<strong>Ideal For:</strong> Families, couples, and first-time visitors.'
          ]
        }
      ],
      expTitle: 'Top Single-Day Highlights',
      experiences: [
        { title: 'Colombo Heritage and Coast', desc: 'Explore colonial landmarks, Gangaramaya Temple, shaded parks, and sunset breezes along Galle Face Green.' },
        { title: 'Sigiriya and Dambulla Loop', desc: 'Climb the dramatic 5th-century rock fortress and visit five gilded cave sanctuaries in one memorable day.' },
        { title: 'UNESCO Galle Fort Escape', desc: 'Cruise south along the expressway to wander Dutch ramparts, sea-view cafes, and artisan lanes.' },
        { title: 'Kandy Royal City Tour', desc: 'Discover the Temple of the Sacred Tooth Relic, lakeside views, and lush botanical gardens.' },
        { title: 'Nuwara Eliya Tea Hills', desc: 'Ascend cool misty mountains past waterfalls and working Ceylon tea factories.' },
        { title: 'Wildlife Safari Day Trip', desc: 'Pair scenic countryside drives with an afternoon 4x4 jeep safari into leading national parks.' }
      ],
      faqTitle: 'Day Tour FAQs and Practical Tips',
      faqs: [
        { q: 'Are day tours strictly private?', a: 'Yes. Every Ceylon Voyage day tour includes a private AC vehicle and dedicated chauffeur-guide exclusively for your group.' },
        { q: 'Can we start directly from the airport or cruise port?', a: 'Yes. We can arrange pick-up directly from Bandaranaike International Airport (CMB), Colombo hotels, or Colombo Port with advance notice.' },
        { q: 'Can we adjust the start time or skip a stop?', a: 'Completely. Your chauffeur-guide adapts the day flexibly around your pace and interests.' },
        { q: 'What should I bring on a day tour?', a: 'Comfortable walking shoes, light breathable clothing, a scarf or light cover for temples, sunscreen, and a small amount of cash for optional snacks or tips.' }
      ]
    },
    'colombo-day': {
      eyebrow: 'COLOMBO DEPARTURE DAY TOURS',
      quote: '“Start from Colombo after breakfast and stand atop historic Dutch ramparts, beside tranquil lakes, or inside ancient stone kingdoms by afternoon.”',
      quoteCaption: 'Ceylon Voyage Colombo Desk',
      title: 'Explore Beyond the Capital From Colombo:',
      subtitle: 'City Culture, Coastal Forts, Wildlife and Heritage',
      lead: 'Depart directly from your Colombo or Negombo hotel for private guided day trips along the expressway to Galle, north into the Cultural Triangle, or into vibrant colonial city neighbourhoods.',
      circuitLabel: 'Routes From Colombo:',
      stops: ['Colombo', 'Galle Fort', 'Bentota', 'Sigiriya', 'Dambulla', 'Yala'],
      highlights: [
        'Fast expressway coastal access',
        'Direct Colombo or Negombo pick-up',
        'Private AC sedan, SUV, or van',
        'Flexible evening return times'
      ],
      inquiryLabel: 'Colombo Day Tours',
      seasonsTitle: 'Planning Your Colombo Day Trip',
      seasonsSub: 'Traffic Timing and Seasonal Highlights',
      seasons: [
        {
          badge: 'Morning Start',
          title: 'Early Expressway Departures',
          loc: 'Colombo · Galle · Sigiriya · Dambulla',
          desc: 'Leaving early maximizes your sightseeing time at coastal forts, temples, and wildlife reserves with a relaxed evening drive back to the capital.',
          perks: [
            '<strong>Prime Activities:</strong> Guided Colombo city discovery, Galle Fort ramparts, and Sigiriya climbs.',
            '<strong>Ideal For:</strong> Hotel guests, business visitors, and layover travellers.'
          ]
        },
        {
          badge: 'November to April',
          title: 'West and South Coast Sunshine',
          loc: 'Colombo · Bentota · Hikkaduwa · Galle',
          desc: 'Clear dry skies and gentle ocean breezes make coastal day trips from Colombo especially crisp and photogenic.',
          perks: [
            '<strong>Prime Activities:</strong> Mangrove boat cruises, fort walks, and seaside dining.',
            '<strong>Ideal For:</strong> Couples and families wanting effortless day escapes.'
          ]
        }
      ],
      expTitle: 'Best Experiences From Colombo',
      experiences: [
        { title: 'Gangaramaya and Beira Lake', desc: 'Step inside Colombo’s most celebrated Buddhist temple and its peaceful wooden pavilion over the water.' },
        { title: 'Cinnamon Gardens Stroll', desc: 'Pass leafy avenues, historic colonial villas, and the grand white facade of the National Museum.' },
        { title: 'Old Dutch Hospital Dining', desc: 'Pause in a restored courtyard hub featuring local design boutiques and breezy afternoon refreshments.' },
        { title: 'Galle Fort Coastal Drive', desc: 'Travel south along the coast for cobblestone walks, lighthouse views, and Indian Ocean sunsets.' },
        { title: 'Dambulla and Sigiriya Day', desc: 'Venture inland to experience gilded rock caves and Sri Lanka’s iconic sky fortress in one full day.' },
        { title: 'Galle Face Green Evening', desc: 'Wrap up your return with golden sea horizons and classic Colombo coastal atmosphere.' }
      ],
      faqTitle: 'Colombo Day Tour FAQs',
      faqs: [
        { q: 'Do you pick up from Negombo or Mount Lavinia?', a: 'Yes. We provide direct pick-up and drop-off from Colombo, Mount Lavinia, and Negombo hotels.' },
        { q: 'How long is the drive from Colombo to Galle?', a: 'Via the Southern Expressway it typically takes around 2 to 2.5 hours each way depending on city traffic.' },
        { q: 'Is a Colombo city tour suitable on an arrival or departure day?', a: 'Yes. We can securely keep your luggage in the vehicle while you explore comfortably before your flight or check-in.' }
      ]
    },
    'kandy-day': {
      eyebrow: 'KANDY HILL-COUNTRY DAY TOURS',
      quote: '“From its misty lakeside sanctuary, Kandy opens smoothly toward emerald tea hills, elephant sanctuaries, and the ancient Cultural Triangle.”',
      quoteCaption: 'Ceylon Voyage Kandy Collection',
      title: 'Private Day Trips Starting From Kandy:',
      subtitle: 'Royal Shrines, Tea Estates, Elephants and Rock Fortresses',
      lead: 'Stay settled in Sri Lanka’s cultural capital and branch out each morning with a private chauffeur-guide to Nuwara Eliya, Sigiriya, Minneriya, or Pinnawala.',
      circuitLabel: 'Routes From Kandy:',
      stops: ['Kandy', 'Peradeniya', 'Pinnawala', 'Ramboda', 'Nuwara Eliya', 'Sigiriya'],
      highlights: [
        'Central location for short drives',
        'Cool highland scenery all year',
        'Private AC mountain-ready vehicles',
        'Tailored temple and photo stops'
      ],
      inquiryLabel: 'Kandy Day Tours',
      seasonsTitle: 'When to Explore Around Kandy',
      seasonsSub: 'Hill Country Climate and Elephant Gatherings',
      seasons: [
        {
          badge: 'Year-Round',
          title: 'Tea Estates and Royal Gardens',
          loc: 'Kandy · Ramboda · Nuwara Eliya · Peradeniya',
          desc: 'Pleasant mountain temperatures keep Kandy’s botanical gardens and nearby tea-covered ridges lush and inviting every month.',
          perks: [
            '<strong>Prime Activities:</strong> Tea factory tastings, waterfall viewpoints, and lakeside city walks.',
            '<strong>Ideal For:</strong> Families, nature lovers, and relaxed sightseeing.'
          ]
        },
        {
          badge: 'July to October',
          title: 'Perahera and Minneriya Season',
          loc: 'Kandy · Minneriya · Sigiriya',
          desc: 'Pair Kandy’s iconic Esala Perahera heritage season with unforgettable wild elephant gatherings north toward Minneriya.',
          perks: [
            '<strong>Prime Activities:</strong> Afternoon elephant safaris and vibrant evening cultural performances.',
            '<strong>Ideal For:</strong> Wildlife fans and culture-focused travellers.'
          ]
        }
      ],
      expTitle: 'Top Experiences Around Kandy',
      experiences: [
        { title: 'Temple of the Tooth Relic', desc: 'Experience daily rituals and tranquil golden architecture at Sri Lanka’s revered hill shrine.' },
        { title: 'Peradeniya Royal Gardens', desc: 'Stroll beneath towering palm avenues, orchid houses, and sweeping tropical lawns along the river.' },
        { title: 'Ramboda Pass and Tea Hills', desc: 'Wind up misty green valleys past dramatic waterfalls and working Ceylon tea factories.' },
        { title: 'Sigiriya From Kandy', desc: 'Drive north into the Cultural Triangle for an inspiring visit to the 5th-century rock citadel.' },
        { title: 'Minneriya Elephant Safari', desc: 'Watch wild Asian elephant herds gather peacefully beside ancient dry-zone reservoirs.' },
        { title: 'Kandyan Craft and Dance', desc: 'Meet traditional woodcarvers and enjoy vibrant evening drumming and folk dance shows.' }
      ],
      faqTitle: 'Kandy Day Tour FAQs',
      faqs: [
        { q: 'Is the drive from Kandy to Nuwara Eliya very winding?', a: 'The mountain road has gentle scenic curves, and our experienced hill-country drivers pace it smoothly with comfort stops at waterfalls and tea viewpoints.' },
        { q: 'Should I bring a light jacket for Nuwara Eliya?', a: 'Yes, the highlands are noticeably cooler than Kandy, especially around Ramboda and early mornings.' },
        { q: 'Can we visit Sigiriya and Dambulla in one day from Kandy?', a: 'Yes. It is one of the most popular full-day trips from Kandy, leaving early and returning by evening.' }
      ]
    },
    round: {
      eyebrow: 'MULTI-DAY PRIVATE ISLAND LOOPS',
      quote: '“One compact island holds ancient stone kingdoms, misty tea hills, wild leopard plains, and sunlit coral bays — all connected by warm local hospitality.”',
      quoteCaption: 'Ceylon Voyage Round Tours',
      title: 'Plan Your Private Sri Lanka Round Tour:',
      subtitle: '3 to 18-Day Bespoke Circuits at Your Own Pace',
      lead: 'Every multi-day itinerary is privately chauffeur-guided from airport arrival to departure, blending heritage, scenic hill railways, wildlife safaris, and relaxing beach nights without rushing.',
      circuitLabel: 'Classic Island Loop:',
      stops: ['Colombo', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle Fort'],
      highlights: [
        '100% private AC vehicle and guide',
        'Airport meet-and-greet included',
        'Choice of boutique or resort stays',
        'Flexible day-by-day pacing'
      ],
      inquiryLabel: 'Round Tours',
      seasonsTitle: 'When to Take a Round Tour',
      seasonsSub: 'A True Year-Round Tropical Destination',
      seasons: [
        {
          badge: 'November to April',
          title: 'Classic South, West and Hills',
          loc: 'Colombo · Sigiriya · Kandy · Ella · Galle',
          desc: 'Ideal for first-time travellers combining ancient cities, scenic mountain trains, Yala safaris, and calm southern beaches.',
          perks: [
            '<strong>Prime Activities:</strong> Heritage climbs, blue train journeys, whale watching, and fort sunsets.',
            '<strong>Ideal For:</strong> Couples, families, and classic discovery trips.'
          ]
        },
        {
          badge: 'May to September',
          title: 'East Coast and Cultural Triangle',
          loc: 'Sigiriya · Minneriya · Trincomalee · Pasikudah',
          desc: 'Flip your beach finale to the sunny East Coast and catch wild elephant gatherings and Kandy’s festival season.',
          perks: [
            '<strong>Prime Activities:</strong> Reef snorkelling, calm shallow bays, and dry-zone wildlife drives.',
            '<strong>Ideal For:</strong> Summer holidays and repeat explorers.'
          ]
        }
      ],
      expTitle: 'Signature Round-Tour Experiences',
      experiences: [
        { title: 'Sigiriya Rock Fortress', desc: 'Ascend Sri Lanka’s iconic 5th-century sky citadel rising dramatically above emerald jungle canopies.' },
        { title: 'Hill Country Train Journey', desc: 'Glide across sweeping tea hills and misty stone bridges between Kandy, Nanu Oya, and Ella.' },
        { title: 'Private Wildlife Safaris', desc: 'Spot wild elephants, crocodiles, colourful birds, and elusive leopards on dawn 4x4 game drives.' },
        { title: 'Sacred Temple Heritage', desc: 'Visit Kandy’s Temple of the Tooth, Dambulla’s cave shrines, and revered Ramayana landmarks.' },
        { title: 'Golden Beach Retreats', desc: 'Unwind beside calm turquoise shores in Mirissa, Tangalle, Bentota, or Trincomalee.' },
        { title: 'Galle Fort Sunset Walks', desc: 'Wander 400-year-old cobblestone streets, ocean ramparts, and vibrant local craft boutiques.' }
      ],
      faqTitle: 'Round Tour Planning FAQs',
      faqs: [
        { q: 'Can I customize hotel categories or travel chauffeur-only?', a: 'Yes. We can curate 3-star, 4-star, boutique heritage, or luxury stays — or provide a private vehicle and chauffeur-guide for hotels you already booked.' },
        { q: 'How many nights should I spend in Sri Lanka?', a: '7 to 10 days comfortably covers the classic heritage, tea hills, and beach highlights, while 12 to 15 days lets you slow down and add wildlife or the East Coast.' },
        { q: 'Is airport pick-up and drop-off included?', a: 'Yes. Seamless transfers from and to Bandaranaike International Airport (CMB) are included in our multi-day private tours.' }
      ]
    },
    cultural: {
      eyebrow: 'SACRED KINGDOMS AND LIVING HERITAGE CIRCUIT',
      quote: '“In Sri Lanka, history is not locked behind glass — it breathes in living stone, ancient bodhi leaves, and centuries of unbroken devotion.”',
      quoteCaption: 'Ceylon Voyage Heritage Collection',
      title: 'Discover Sri Lanka’s Timeless Cultural Routes:',
      subtitle: 'Ancient Fortresses, Cave Sanctuaries and Living Traditions',
      lead: 'Journey through the Cultural Triangle across royal capitals, monumental stupas, and UNESCO World Heritage sites. From the sacred Sri Maha Bodhi in Anuradhapura and the sky fortress of Sigiriya to Kandy’s Temple of the Sacred Tooth Relic and Dutch colonial Galle Fort, travel privately with knowledgeable local chauffeur-guides.',
      circuitLabel: 'Signature Cultural Circuit:',
      stops: ['Colombo', 'Anuradhapura', 'Sigiriya', 'Polonnaruwa', 'Dambulla', 'Kandy', 'Galle Fort'],
      highlights: [
        'Iconic UNESCO World Heritage sites',
        'Over 2,500 years of living history',
        'Guided ancient city cycling options',
        'Evening temple rituals and drumming'
      ],
      inquiryLabel: 'Cultural Tours',
      seasonsTitle: 'When to Experience Sri Lanka’s Culture',
      seasonsSub: 'Year-Round Heritage and Festival Guide',
      seasons: [
        {
          badge: 'November to April',
          title: 'Cultural Triangle Dry Season',
          loc: 'Sigiriya · Dambulla · Anuradhapura · Polonnaruwa',
          desc: 'Clear skies, pleasant morning breezes, and warm golden light make climbing Sigiriya and exploring ancient stone capitals deeply rewarding.',
          perks: [
            '<strong>Prime Activities:</strong> Sunrise ascent of Sigiriya Lion Rock, cycling royal gardens, and unhurried cave temple visits.',
            '<strong>Ideal For:</strong> Photographers, history lovers, and families who prefer cooler morning walks.'
          ]
        },
        {
          badge: 'July to August',
          title: 'Grand Festival Season (Esala Perahera)',
          loc: 'Kandy · Kataragama · Jaffna · Colombo',
          desc: 'Kandy’s famous torchlit Esala Perahera fills the hill capital with traditional drummers, Kandyan dancers, and ceremonial processions.',
          perks: [
            '<strong>Prime Activities:</strong> Evening pageant viewing in Kandy, cultural dance performances, and temple blessings.',
            '<strong>Ideal For:</strong> Travellers seeking rare pageantry and unforgettable living heritage.'
          ]
        }
      ],
      expTitle: 'Top Cultural and Heritage Experiences',
      experiences: [
        { title: 'Sigiriya Dawn Fortress Climb', desc: 'Ascend the 5th-century rock citadel early in the morning before midday warmth, taking in ancient water gardens and panoramic views.' },
        { title: 'Dambulla Golden Cave Temples', desc: 'Step inside five historic rock caves adorned with painted murals and over 150 serene Buddha sculptures.' },
        { title: 'Kandy Tooth Relic Evening Puja', desc: 'Listen to hypnotic temple drums and join evening flower offerings inside Sri Lanka’s most revered hill sanctuary.' },
        { title: 'Polonnaruwa Ruins by Bicycle', desc: 'Pedal shaded paths past royal audience halls, lotus ponds, and the sculpted granite statues of Gal Vihara.' },
        { title: 'Rural Village Lake and Lunch', desc: 'Cross a quiet lily-fringed reservoir by wooden boat and enjoy a home-cooked clay-pot rice and curry lunch.' },
        { title: 'Galle Dutch Fort Sunset Stroll', desc: 'Walk cobblestone lanes lined with colonial facades, artisan boutiques, and sea ramparts facing the lighthouse at dusk.' }
      ],
      faqTitle: 'Cultural Travel FAQs and Temple Etiquette',
      faqs: [
        { q: 'What should I wear when visiting sacred temples and shrines?', a: 'Modest clothing is appreciated. Shoulders and knees should be covered (light cotton or linen in pale shades works best). Shoes and hats are removed before entering temple grounds; carrying a pair of socks helps on sun-warmed stone walkways.' },
        { q: 'Is photography allowed inside temples and heritage sites?', a: 'Generally yes, though you should never pose with your back turned to a Buddha statue. Flash photography is prohibited near fragile ancient murals, including the Sigiriya frescoes and Dambulla cave paintings.' },
        { q: 'How challenging is the Sigiriya Rock Fortress climb?', a: 'The ascent has around 1,200 steps with sturdy handrails and shaded resting ledges near the Lion’s Paw terrace. We schedule an early morning start to keep the climb cooler and quieter, pacing it comfortably around your group.' },
        { q: 'Can cultural tours be paced gently for families or seniors?', a: 'Yes. Every Ceylon Voyage itinerary is private and flexible. We adjust walking times, choose comfortable AC vehicles, and select convenient boutique or resort stays suited to your pace.' }
      ]
    },
    ramayana: {
      eyebrow: 'SACRED RAMAYANA PILGRIMAGE CIRCUIT',
      quote: '“Follow ancient verses across misty highland valleys, cliffside shrines, and golden coasts where living legend meets warm Sri Lankan hospitality.”',
      quoteCaption: 'Ceylon Voyage Ramayana Trail',
      title: 'Walk Sri Lanka’s Sacred Ramayana Trail:',
      subtitle: 'Revered Coastal Shrines, Highland Temples and Legendary Waterfalls',
      lead: 'Explore Sri Lanka’s celebrated Ramayana landmarks privately at your own rhythm — from Munneswaram and Manavari near the west coast to Ramboda’s Sri Bhakta Hanuman Temple, Seetha Amman Temple beside Ashok Vatika, Ravana Falls in Ella, and cliffside Koneswaram in Trincomalee.',
      circuitLabel: 'Signature Ramayana Circuit:',
      stops: ['Chilaw', 'Munneswaram', 'Manavari', 'Ramboda', 'Seetha Amman', 'Ella', 'Trincomalee'],
      highlights: [
        'Private AC vehicle and dedicated guide',
        'Flexible puja and darshan timing',
        'Pure vegetarian dining options arranged',
        'Family and senior-friendly pacing'
      ],
      inquiryLabel: 'Ramayana Tours',
      seasonsTitle: 'When to Plan Your Ramayana Pilgrimage',
      seasonsSub: 'Best Travel Windows Across Coast and Highlands',
      seasons: [
        {
          badge: 'December to April',
          title: 'West Coast and Highlands Season',
          loc: 'Chilaw · Kandy · Ramboda · Nuwara Eliya · Ella',
          desc: 'Pleasant clear mornings across the western coastal shrines and cool crisp air through the central tea mountains around Seetha Amman and Ella.',
          perks: [
            '<strong>Prime Activities:</strong> Comfortable temple visits, scenic mountain drives, and clear photography at Ravana Falls.',
            '<strong>Ideal For:</strong> Family pilgrimages, senior travellers, and combining heritage with scenic hill stations.'
          ]
        },
        {
          badge: 'May to September',
          title: 'East Coast and Koneswaram Season',
          loc: 'Trincomalee · Koneswaram · Sigiriya · Dambulla',
          desc: 'Bright sunshine along the eastern shoreline makes cliffside Koneswaram Temple and Nilaveli Bay ideal extensions to your Ramayana journey.',
          perks: [
            '<strong>Prime Activities:</strong> Morning prayers overlooking the Indian Ocean and calm seaside relaxation.',
            '<strong>Ideal For:</strong> Longer 7 to 12-day circuits linking inland shrines with Trincomalee.'
          ]
        }
      ],
      expTitle: 'Key Ramayana Experiences Along the Route',
      experiences: [
        { title: 'Munneswaram and Manavari Shrines', desc: 'Begin your pilgrimage at two revered coastal temples in Chilaw traditionally linked to Lord Rama’s prayers.' },
        { title: 'Sri Bhakta Hanuman Temple, Ramboda', desc: 'Pause above rolling misty tea ridges at the serene hillside temple dedicated to Lord Hanuman.' },
        { title: 'Seetha Amman Temple and Stream', desc: 'Visit the colourful shrine nestled beside a rushing mountain brook traditionally associated with Ashok Vatika.' },
        { title: 'Hakgala Botanical Gardens', desc: 'Wander cool cedar-lined terraces and rare alpine blooms tied in legend to the gardens of Ravana.' },
        { title: 'Ravana Falls and Ella Highlands', desc: 'Take in cascading mountain waters and emerald valley views near the dramatic hill town of Ella.' },
        { title: 'Koneswaram Cliffside Temple', desc: 'Stand atop Swami Rock in Trincomalee where ancient traditions meet sweeping turquoise ocean horizons.' }
      ],
      faqTitle: 'Ramayana Pilgrimage FAQs and Practical Guide',
      faqs: [
        { q: 'Can you arrange vegetarian or Jain-friendly meals throughout the tour?', a: 'Yes. Share your dietary preferences in the inquiry form and we will coordinate pure vegetarian, vegan, or Jain-friendly meal stops with hotels and local restaurants.' },
        { q: 'Is this route suitable for elderly parents and young children?', a: 'Absolutely. Because every journey is private, we pace each day calmly with frequent comfort stops and optional assistance at temple steps.' },
        { q: 'Can we add cultural or wildlife stops like Sigiriya or Yala?', a: 'Yes. Many families blend the Ramayana Trail with Kandy’s Temple of the Tooth, Sigiriya, Nuwara Eliya tea estates, or a gentle wildlife safari.' },
        { q: 'What is the dress code for Hindu kovils and Buddhist temples?', a: 'Traditional or modest attire covering shoulders and knees is recommended. Footwear is left at designated counters outside each shrine before entering.' }
      ]
    },
    honeymoon: {
      eyebrow: 'ROMANTIC ESCAPES AND BOUTIQUE HIDEAWAYS',
      quote: '“Wake to misty tea-valley sunrises, wander lantern-lit fort streets, and linger beside private golden bays made for two.”',
      quoteCaption: 'Ceylon Voyage Honeymoon Collection',
      title: 'Craft Your Private Sri Lanka Honeymoon:',
      subtitle: 'Hillside Bungalows, Scenic Trains and Secluded Shores',
      lead: 'Slow-paced romantic itineraries balancing intimacy, boutique hideaways, candlelit coastal dinners, and unforgettable shared experiences across Kandy, Ella, Yala, and the quiet southern or eastern coasts.',
      circuitLabel: 'Signature Honeymoon Loop:',
      stops: ['Kandy', 'Hatton', 'Nuwara Eliya', 'Ella', 'Galle Fort', 'Tangalle'],
      highlights: [
        'Leisurely unhurried daily pacing',
        'Boutique villas and tea bungalows',
        'Private scenic transfers for two',
        'Optional spa and sunset surprises'
      ],
      inquiryLabel: 'Honeymoon Tours',
      seasonsTitle: 'Best Honeymoon Seasons in Sri Lanka',
      seasonsSub: 'Chasing Sunlit Beaches and Cool Misty Hills',
      seasons: [
        {
          badge: 'November to April',
          title: 'South Coast and Tea Country Romance',
          loc: 'Hatton · Ella · Galle Fort · Mirissa · Tangalle',
          desc: 'Sun-drenched crescent coves in Tangalle pair effortlessly with cool mountain bungalows and golden fort sunsets.',
          perks: [
            '<strong>Prime Activities:</strong> Private beach dinners, scenic train rides, and couples spa afternoons.',
            '<strong>Ideal For:</strong> Winter weddings and tropical honeymoon escapes.'
          ]
        },
        {
          badge: 'May to September',
          title: 'East Coast Barefoot Luxury',
          loc: 'Kandy · Sigiriya · Trincomalee · Pasikudah',
          desc: 'Calm turquoise lagoons and quiet golden shorelines offer effortless privacy during the summer honeymoon season.',
          perks: [
            '<strong>Prime Activities:</strong> Sunrise swims, reef snorkelling, and serene boutique villa stays.',
            '<strong>Ideal For:</strong> Summer honeymoons and anniversary trips.'
          ]
        }
      ],
      expTitle: 'Unforgettable Experiences for Two',
      experiences: [
        { title: 'Colonial Tea-Estate Mornings', desc: 'Sip freshly brewed Ceylon tea on a private veranda overlooking rolling mist-filled hills.' },
        { title: 'Panoramic Blue Train Ride', desc: 'Hold window seats together winding past dramatic viaducts and lush pine forests.' },
        { title: 'Galle Fort Sunset Cocktails', desc: 'Stroll quiet colonial lanes before watching the sun dip behind historic sea ramparts.' },
        { title: 'Secluded Southern Cove Stays', desc: 'Unwind at quiet oceanfront hideaways framed by swaying coconut palms and soft sand.' },
        { title: 'Private Wildlife Safari', desc: 'Share a quiet dawn jeep drive tracking elephants and leopards in serene national parks.' },
        { title: 'Ayurvedic Couples Spa Rituals', desc: 'Recharge with soothing herbal therapies and traditional wellness treatments.' }
      ],
      faqTitle: 'Honeymoon Planning FAQs',
      faqs: [
        { q: 'Can you include special honeymoon touches at hotels?', a: 'Yes. Let us know your celebration date and we gladly coordinate floral bed setups, private dining requests, or late check-outs where properties offer them.' },
        { q: 'Can we finish with a few completely free beach days?', a: 'Absolutely — we recommend ending your tour with 3 to 4 unhurried coastal nights to truly relax.' },
        { q: 'Is the vehicle private with plenty of comfort?', a: 'Yes. You travel in your own private air-conditioned vehicle with a discreet, courteous chauffeur-guide.' }
      ]
    },
    budget: {
      eyebrow: 'SMART VALUE PRIVATE TOURS',
      quote: '“Thoughtful planning lets you enjoy authentic Sri Lankan hospitality, private transport, and iconic sights comfortably within your budget.”',
      quoteCaption: 'Ceylon Voyage Value Collection',
      title: 'See Sri Lanka’s Best Without Overspending:',
      subtitle: 'Comfortable 3 to 6-Day Value Circuits',
      lead: 'Transparent, practical private itineraries combining clean well-located guesthouses or 3-star stays, reliable AC transport, and the island’s headline experiences.',
      circuitLabel: 'Classic Value Circuit:',
      stops: ['Colombo', 'Negombo', 'Kandy', 'Sigiriya', 'Nuwara Eliya', 'Bentota'],
      highlights: [
        'Private AC transport included',
        'Clean, well-reviewed comfort stays',
        'Zero hidden fees or forced stops',
        'Flexible upgrade options anytime'
      ],
      inquiryLabel: 'Budget Tours',
      seasonsTitle: 'Smart Timing for Value Travellers',
      seasonsSub: 'Shoulder Months and Flexible Routes',
      seasons: [
        {
          badge: 'May–Jun and Sep–Oct',
          title: 'Shoulder Season Value',
          loc: 'Cultural Triangle · Kandy · South Coast',
          desc: 'Shoulder periods often bring gentler hotel rates and quieter heritage sites while still delivering plenty of warm sunshine.',
          perks: [
            '<strong>Prime Activities:</strong> Sigiriya climbs, Kandy temples, and coastal walks with smaller crowds.',
            '<strong>Ideal For:</strong> Solo travellers, students, and smart family budgets.'
          ]
        },
        {
          badge: 'Year-Round',
          title: 'Compact Efficient Routing',
          loc: 'Colombo · Kandy · Sigiriya · Galle',
          desc: 'Minimizing unnecessary backtracking saves both travel hours and fuel costs while packing in Sri Lanka’s greatest hits.',
          perks: [
            '<strong>Prime Activities:</strong> Focused 3 to 6-day highlights with authentic local dining stops.',
            '<strong>Ideal For:</strong> Shorter holidays and multi-country Asia trips.'
          ]
        }
      ],
      expTitle: 'High-Value Experiences Not to Miss',
      experiences: [
        { title: 'Authentic Rice and Curry', desc: 'Enjoy generous freshly cooked local village lunches at fair neighbourhood prices.' },
        { title: 'Scenic Public Hill Train', desc: 'Pair affordable panoramic train tickets with your private chauffeur carrying luggage safely.' },
        { title: 'Sigiriya or Pidurangala Views', desc: 'Take in dramatic sunrise panoramas over Sri Lanka’s iconic jungle fortress.' },
        { title: 'Kandy Lakeside Walk', desc: 'Experience the serene heart of the hill capital right outside the Temple of the Tooth.' },
        { title: 'Galle Fort Free Rampart Walk', desc: 'Explore UNESCO colonial ramparts, lighthouse corners, and ocean sunsets at zero entry cost.' },
        { title: 'Local Tea Tasting Stops', desc: 'Visit authentic hillside tea factories and learn how Ceylon tea is crafted.' }
      ],
      faqTitle: 'Budget Tour FAQs',
      faqs: [
        { q: 'Are budget tours shared with other tourists?', a: 'No — even our value packages include private transportation exclusively for you and your travel companions.' },
        { q: 'Can I book my own hotels and only hire a driver-guide?', a: 'Yes. Ask for our chauffeur-only option when submitting your inquiry.' },
        { q: 'Are entrance tickets included or paid on site?', a: 'We clearly itemize what is included and excluded in your quote so there are zero surprises on arrival.' }
      ]
    },
    'east-coast': {
      eyebrow: 'SUNLIT EAST COAST AND HERITAGE CIRCUIT',
      quote: '“Calm turquoise waters, golden dawn horizons, and cliffside shrines define Sri Lanka’s peaceful eastern shore.”',
      quoteCaption: 'Ceylon Voyage East Coast Collection',
      title: 'Discover Sri Lanka’s Radiant East Coast:',
      subtitle: 'Trincomalee, Nilaveli, Pasikudah and Arugam Bay',
      lead: 'From May through September, Sri Lanka’s eastern coastline shines with glass-calm shallow bays, vibrant coral reefs, cliffside Koneswaram Temple, and effortless links to Sigiriya and Minneriya.',
      circuitLabel: 'Signature East Coast Circuit:',
      stops: ['Sigiriya', 'Minneriya', 'Trincomalee', 'Nilaveli', 'Pasikudah', 'Arugam Bay'],
      highlights: [
        'Dry sunny summer beach weather',
        'Calm shallow swimming bays',
        'Pigeon Island coral snorkelling',
        'Easy Cultural Triangle pairing'
      ],
      inquiryLabel: 'East Coast Tours',
      seasonsTitle: 'East Coast Sunshine Calendar',
      seasonsSub: 'Best Months for Reefs, Surfing and Calm Bays',
      seasons: [
        {
          badge: 'May to September',
          title: 'Peak East Coast Summer',
          loc: 'Trincomalee · Nilaveli · Pasikudah · Arugam Bay',
          desc: 'Long dry days and calm crystalline waters make the east coast Sri Lanka’s premier beach destination during the European and northern summer.',
          perks: [
            '<strong>Prime Activities:</strong> Reef snorkelling, morning swims, dolphin excursions, and Arugam Bay surfing.',
            '<strong>Ideal For:</strong> Families with young swimmers, divers, and summer holidaymakers.'
          ]
        },
        {
          badge: 'July to October',
          title: 'Inland Elephant Extension',
          loc: 'Minneriya · Kaudulla · Sigiriya · Dambulla',
          desc: 'Combine sunny mornings on the coast with dramatic afternoon elephant gatherings just a couple of hours inland.',
          perks: [
            '<strong>Prime Activities:</strong> Wild elephant safaris, dawn fortress climbs, and heritage stops.',
            '<strong>Ideal For:</strong> Balanced beach-and-adventure itineraries.'
          ]
        }
      ],
      expTitle: 'Top East Coast Experiences',
      experiences: [
        { title: 'Pasikudah Shallow Lagoon', desc: 'Wade out into remarkably calm, warm turquoise water ideal for relaxed swimming and families.' },
        { title: 'Pigeon Island Snorkelling', desc: 'Discover colourful reef fish and clear coral gardens just a short boat hop off Nilaveli.' },
        { title: 'Koneswaram Swami Rock', desc: 'Visit the dramatic cliffside Hindu shrine offering sweeping panoramas over Trincomalee Bay.' },
        { title: 'Arugam Bay Surf Culture', desc: 'Catch gentle morning ripples or watch seasoned surfers ride world-renowned eastern point breaks.' },
        { title: 'Sunrise Fishing Shorelines', desc: 'Wake early to pastel Indian Ocean skies and calm empty stretches of golden sand.' },
        { title: 'Cultural Triangle Link', desc: 'Pair east coast beach stays effortlessly with Sigiriya, Polonnaruwa, and Minneriya.' }
      ],
      faqTitle: 'East Coast Travel FAQs',
      faqs: [
        { q: 'Is the East Coast good for children and beginner swimmers?', a: 'Yes — Pasikudah and Nilaveli feature notably calm, shallow shorelines during the May to September dry season.' },
        { q: 'How do we break up the drive from Colombo to Trincomalee?', a: 'Most guests stop overnight in Sigiriya, Dambulla, or Habarana so the journey feels relaxed and scenic.' }
      ]
    },
    'beach-wildlife': {
      eyebrow: 'COASTLINES AND WILDLIFE CIRCUIT',
      quote: '“Track wild elephants across golden plains in the morning and dine beside calming Indian Ocean waves the very next evening.”',
      quoteCaption: 'Ceylon Voyage Beach and Wildlife',
      title: 'Combine Golden Beaches and Wild Safaris:',
      subtitle: 'Yala, Udawalawe, Mirissa and Southern Shores',
      lead: 'A thrilling yet relaxing contrast — pair private 4x4 national park drives with whale watching, turtle-friendly shorelines, and boutique coastal hideaways.',
      circuitLabel: 'Signature Coast and Safari Loop:',
      stops: ['Colombo', 'Udawalawe', 'Yala', 'Tangalle', 'Mirissa', 'Galle Fort'],
      highlights: [
        'Private 4x4 safari jeep drives',
        'Boutique coastal beach stays',
        'Whale watching in peak season',
        'Smooth south-coast connections'
      ],
      inquiryLabel: 'Beach and Wildlife Tours',
      seasonsTitle: 'Best Windows for Beach and Safari',
      seasonsSub: 'Coordinating Calm Seas and Active Wildlife',
      seasons: [
        {
          badge: 'November to April',
          title: 'South Coast and Yala Season',
          loc: 'Yala · Udawalawe · Tangalle · Mirissa · Galle',
          desc: 'Peak calm waters off Mirissa line up seamlessly with sunny dry safari mornings in southern national parks.',
          perks: [
            '<strong>Prime Activities:</strong> Whale safaris, leopard drives, and golden sunset beach walks.',
            '<strong>Ideal For:</strong> Families, photographers, and adventure-loving couples.'
          ]
        },
        {
          badge: 'May to September',
          title: 'East Coast and Minneriya Season',
          loc: 'Minneriya · Wilpattu · Trincomalee · Pasikudah',
          desc: 'Switch north-east for sunny reef bays paired with iconic wild elephant gatherings in the Cultural Triangle.',
          perks: [
            '<strong>Prime Activities:</strong> Elephant safaris, snorkelling, and calm swimming beaches.',
            '<strong>Ideal For:</strong> Summer holidays seeking both sea and safari.'
          ]
        }
      ],
      expTitle: 'Top Beach and Wildlife Highlights',
      experiences: [
        { title: 'Yala Dawn Leopard Safari', desc: 'Explore coastal scrublands and rocky outcrops at sunrise with an experienced tracker guide.' },
        { title: 'Udawalawe Elephant Herds', desc: 'Spot wild family herds roaming wide golden plains backed by distant misty hills.' },
        { title: 'Mirissa Whale Watching', desc: 'Join responsible morning excursions off Sri Lanka’s southern shelf during whale season.' },
        { title: 'Bundala Coastal Birding', desc: 'Scan serene lagoons and dunes home to migratory waterbirds and marsh wildlife.' },
        { title: 'Galle Fort Ramparts', desc: 'Transition from wild parks to colonial charm, coastal dining, and boutique stays.' },
        { title: 'Tangalle Quiet Bays', desc: 'Unwind on peaceful palm-lined crescent beaches at the relaxing close of your tour.' }
      ],
      faqTitle: 'Beach and Wildlife FAQs',
      faqs: [
        { q: 'How far is Yala from the southern beaches?', a: 'Tangalle is roughly 1.5 to 2 hours from Yala, making it effortless to shift from safari lodge to beach resort.' },
        { q: 'Are safari jeeps private for our family?', a: 'Yes, we arrange private 4x4 safari jeeps so you can enjoy calm wildlife viewing at your own pace.' }
      ]
    },
    sightseeing: {
      eyebrow: 'ICONIC SRI LANKA SIGHTSEEING CIRCUIT',
      quote: '“From soaring ancient citadels to turquoise coasts and misty hill towns, every turn reveals a completely new world.”',
      quoteCaption: 'Ceylon Voyage Sightseeing Collection',
      title: 'See Every Classic Highlight of Sri Lanka:',
      subtitle: 'Balanced 7 to 18-Day Scenic Discovery Loops',
      lead: 'Thoughtfully paced sightseeing circuits uniting the island’s essential landmarks — Sigiriya, Kandy, Nuwara Eliya, Ella, Yala, and Galle Fort — with comfortable private drives and scenic rail options.',
      circuitLabel: 'Signature Sightseeing Circuit:',
      stops: ['Colombo', 'Sigiriya', 'Dambulla', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle'],
      highlights: [
        'All iconic island landmarks covered',
        'Balanced daily driving times',
        'Scenic mountain train coordinated',
        'Private local chauffeur-guide'
      ],
      inquiryLabel: 'Sightseeing Tours',
      seasonsTitle: 'Sightseeing Across the Seasons',
      seasonsSub: 'Flexible Itineraries for Every Month',
      seasons: [
        {
          badge: 'November to April',
          title: 'West and South Classic Loop',
          loc: 'Sigiriya · Kandy · Ella · Yala · Galle',
          desc: 'Sri Lanka’s most celebrated route shines with clear highland mornings, lively wildlife parks, and calm golden southern coasts.',
          perks: [
            '<strong>Prime Activities:</strong> Heritage climbs, blue train journeys, safaris, and beach sunsets.',
            '<strong>Ideal For:</strong> First-time visitors wanting a complete introduction.'
          ]
        },
        {
          badge: 'May to September',
          title: 'Cultural Triangle and East Coast',
          loc: 'Sigiriya · Kandy · Minneriya · Trincomalee',
          desc: 'Enjoy sunny eastern bays alongside ancient capitals, misty tea estates, and seasonal elephant gatherings.',
          perks: [
            '<strong>Prime Activities:</strong> Temple rituals, cycling ancient ruins, and reef snorkelling.',
            '<strong>Ideal For:</strong> Summer holidays and unhurried grand tours.'
          ]
        }
      ],
      expTitle: 'Must-See Sightseeing Moments',
      experiences: [
        { title: 'Sigiriya Sky Fortress', desc: 'Take in sweeping emerald views from the summit of Sri Lanka’s iconic rock citadel.' },
        { title: 'Dambulla Cave Sanctuary', desc: 'Discover five historic rock caves adorned with murals and serene gilded statues.' },
        { title: 'Kandy Royal Heritage', desc: 'Walk lakeside streets and experience evening rituals at the Temple of the Tooth.' },
        { title: 'Ella Nine Arch Bridge', desc: 'Photograph Sri Lanka’s famous stone railway viaduct framed by lush jungle hills.' },
        { title: 'Yala or Udawalawe Safari', desc: 'Spend a morning or afternoon in open 4x4 jeeps discovering wild island habitats.' },
        { title: 'Galle Dutch Fort', desc: 'Stroll sea ramparts, artisan shops, and charming historic lanes along the Indian Ocean.' }
      ],
      faqTitle: 'Sightseeing Tour FAQs',
      faqs: [
        { q: 'Can we slow down or drop stops we prefer to skip?', a: 'Yes — every sightseeing route is fully customizable before confirmation.' },
        { q: 'How many hours do we drive on average each day?', a: 'Most classic sightseeing days average 2 to 4 hours of comfortable driving split with scenic viewpoints and tea or lunch breaks.' }
      ]
    },
    beach: {
      eyebrow: 'PRISTINE COASTLINES AND OCEANFRONT CIRCUIT',
      quote: '“From palm-fringed southern coves to sunrise bays on the east coast, Sri Lanka lets you chase endless summer in every season.”',
      quoteCaption: 'Ceylon Voyage Coastal Collection',
      title: 'Explore Sri Lanka’s Finest Coastal Routes:',
      subtitle: 'Golden Bays, Whale Watching, Coral Reefs and Boutique Villas',
      lead: 'Slow down beside turquoise Indian Ocean waters with private coastal transfers, oceanfront boutique stays, and curated marine adventures across Mirissa, Tangalle, Unawatuna, Galle Fort, Bentota, and Trincomalee.',
      circuitLabel: 'Signature Coastal Circuit:',
      stops: ['Negombo', 'Bentota', 'Galle Fort', 'Unawatuna', 'Mirissa', 'Tangalle', 'Colombo'],
      highlights: [
        'Private oceanfront transfers',
        'Seasonal whale and dolphin watching',
        'Snorkelling and calm lagoon cruises',
        'Handpicked boutique beach stays'
      ],
      inquiryLabel: 'Beach Tours',
      seasonsTitle: 'Two Coasts, Year-Round Sunshine',
      seasonsSub: 'Choosing the Right Shore for Your Travel Dates',
      seasons: [
        {
          badge: 'November to April',
          title: 'South and West Coast Season',
          loc: 'Bentota · Galle · Unawatuna · Mirissa · Tangalle',
          desc: 'Calm blue seas, golden sunsets, and peak conditions for whale watching off Mirissa and relaxed coastal stays.',
          perks: [
            '<strong>Prime Activities:</strong> Morning whale safaris, Galle Fort evenings, surfing lessons, and barefoot beach lunches.',
            '<strong>Ideal For:</strong> Winter sun escapes, couples, and families.'
          ]
        },
        {
          badge: 'May to September',
          title: 'East Coast Sunshine Season',
          loc: 'Trincomalee · Nilaveli · Pasikudah · Arugam Bay',
          desc: 'Glass-calm shallow waters in Pasikudah, coral snorkelling off Pigeon Island, and renowned surf breaks in Arugam Bay.',
          perks: [
            '<strong>Prime Activities:</strong> Reef snorkelling, sunrise swims, and Koneswaram Temple views.',
            '<strong>Ideal For:</strong> Summer holiday travellers seeking calm seas and wide sandy bays.'
          ]
        }
      ],
      expTitle: 'Top Coastal and Marine Experiences',
      experiences: [
        { title: 'Mirissa Blue Whale Excursion', desc: 'Head out at sunrise on responsible boat trips along the southern continental shelf during peak whale season.' },
        { title: 'Galle Fort Ramparts at Dusk', desc: 'Pair boutique shopping and seafront dining with golden sunset walks around historic stone bastions.' },
        { title: 'Madu River Mangrove Safari', desc: 'Cruise peaceful emerald channels dotted with cinnamon islands and hidden river shrines near Bentota.' },
        { title: 'Pigeon Island Reef Snorkelling', desc: 'Swim beside vibrant reef fish and clear coral gardens off the sun-warmed shores of Nilaveli.' },
        { title: 'Coastal Seafood and Curries', desc: 'Sample freshly grilled seafood curries and hoppers beside sweeping southern palm bays.' },
        { title: 'Tangalle Quiet Cove Retreats', desc: 'Unwind on uncrowded crescent beaches backed by swaying palms and tranquil boutique hideaways.' }
      ],
      faqTitle: 'Coastal Holiday FAQs and Beach Tips',
      faqs: [
        { q: 'Which coast is best when travelling in July or August?', a: 'The East Coast — especially Trincomalee, Nilaveli, Pasikudah, and Arugam Bay — enjoys dry, sunny weather and calm waters during those months.' },
        { q: 'Can I combine beaches with tea hills and wildlife?', a: 'Yes. Most guests pair 3 to 5 relaxed beach nights with Ella’s misty tea plantations, Kandy, and a safari in Yala or Udawalawe.' }
      ]
    },
    wildlife: {
      eyebrow: 'WILDLIFE SANCTUARIES AND SAFARI CIRCUIT',
      quote: '“Few islands let you watch wild elephant herds at dawn and track an elusive leopard before sunset on the very same journey.”',
      quoteCaption: 'Ceylon Voyage Wildlife Collection',
      title: 'Discover Sri Lanka’s Wild Safari Circuits:',
      subtitle: 'National Parks, Elephant Herds and Rainforest Reserves',
      lead: 'Travel privately between Sri Lanka’s premier national parks — Yala, Udawalawe, Wilpattu, Minneriya, and Sinharaja — timed carefully for golden early-morning and late-afternoon game drives.',
      circuitLabel: 'Signature Wildlife Circuit:',
      stops: ['Wilpattu', 'Minneriya', 'Udawalawe', 'Yala', 'Bundala', 'Sinharaja'],
      highlights: [
        'Private 4x4 safari jeep drives',
        'Early dawn park entry timing',
        'Experienced tracker guides',
        'Eco-lodges and nature stays'
      ],
      inquiryLabel: 'Wildlife Tours',
      seasonsTitle: 'Best Months for Sri Lanka Wildlife',
      seasonsSub: 'Seasonal Elephant Gatherings and Safari Conditions',
      seasons: [
        {
          badge: 'February to July',
          title: 'Dry Season Leopard Viewing',
          loc: 'Yala · Wilpattu · Udawalawe',
          desc: 'Receding waterholes draw leopards, sloth bears, spotted deer, and crocodiles out into open clearings for rewarding sightings.',
          perks: [
            '<strong>Prime Activities:</strong> Full-day and morning 4x4 safaris with shaded bush breakfasts.',
            '<strong>Ideal For:</strong> Wildlife photographers and dedicated nature lovers.'
          ]
        },
        {
          badge: 'July to October',
          title: 'The Great Elephant Gathering',
          loc: 'Minneriya · Kaudulla · Hurulu Eco Park',
          desc: 'Hundreds of Asian elephants congregate beside shrinking reservoirs in the Cultural Triangle during the dry months.',
          perks: [
            '<strong>Prime Activities:</strong> Afternoon elephant-watching drives framed by wide lakeside plains.',
            '<strong>Ideal For:</strong> Families and first-time safari travellers.'
          ]
        }
      ],
      expTitle: 'Top Wildlife and Nature Experiences',
      experiences: [
        { title: 'Yala Dawn Leopard Drive', desc: 'Enter coastal scrublands and rocky outcrops at first light with a seasoned tracker guide.' },
        { title: 'Udawalawe Elephant Plains', desc: 'Watch family herds roam freely across open golden grasslands against a mountain backdrop.' },
        { title: 'Minneriya Reservoir Gathering', desc: 'Witness dozens of wild elephants feeding and bathing together along scenic ancient tank shores.' },
        { title: 'Wilpattu Forest Lakes', desc: 'Explore Sri Lanka’s largest national park famed for peaceful sandy tracks and natural willus.' },
        { title: 'Sinharaja Guided Walk', desc: 'Listen for endemic birds and spot forest wildlife inside a lush UNESCO lowland rainforest.' },
        { title: 'Bundala Coastal Birding', desc: 'Scan serene lagoons and dunes home to migratory flamingos, storks, and marsh wildlife.' }
      ],
      faqTitle: 'Safari Planning FAQs and Packing Tips',
      faqs: [
        { q: 'What should I wear on a Sri Lanka safari?', a: 'Light, breathable clothing in neutral shades (olive, khaki, beige), a sun hat, sunglasses, and comfortable closed shoes for forest walks.' },
        { q: 'Are safaris private or shared?', a: 'We arrange private 4x4 safari jeeps for your group so you can spend as long as you wish watching wildlife calmly.' }
      ]
    },
    'hill-country': {
      eyebrow: 'MISTY HIGHLANDS AND CEYLON TEA CIRCUIT',
      quote: '“Cool mountain air, emerald tea terraces, and vintage blue trains winding over stone viaducts capture the quiet magic of central Sri Lanka.”',
      quoteCaption: 'Ceylon Voyage Highlands Collection',
      title: 'Journey Through Sri Lanka’s Tea Country:',
      subtitle: 'Scenic Railways, Colonial Bungalows and Cloud-Forest Trails',
      lead: 'Trade coastal warmth for crisp pine-scented highlands across Kandy, Nuwara Eliya, Nanu Oya, Haputale, and Ella — featuring panoramic train rides, working tea factories, and sunrise ridge walks.',
      circuitLabel: 'Signature Highlands Circuit:',
      stops: ['Kandy', 'Ramboda', 'Nuwara Eliya', 'Nanu Oya', 'Ella', 'Haputale'],
      highlights: [
        'Scenic mountain rail coordination',
        'Working Ceylon tea estate visits',
        'Waterfall stops and valley hikes',
        'Bungalow and boutique stays'
      ],
      inquiryLabel: 'Hill Country Tours',
      seasonsTitle: 'When to Visit the Central Highlands',
      seasonsSub: 'Cool Mountain Climates and Clear Valley Views',
      seasons: [
        {
          badge: 'December to April',
          title: 'Crisp Dry Highland Season',
          loc: 'Nuwara Eliya · Ella · Horton Plains',
          desc: 'Bright blue mornings, sweeping views from Little Adam’s Peak, and cool evenings ideal for tea-bungalow firesides.',
          perks: [
            '<strong>Prime Activities:</strong> Nine Arch Bridge sunrise walks, tea tastings, and scenic ridge hikes.',
            '<strong>Ideal For:</strong> Couples, hikers, and photography enthusiasts.'
          ]
        },
        {
          badge: 'May to September',
          title: 'Lush Misty Emerald Season',
          loc: 'Kandy · Ramboda · Hatton · Haputale',
          desc: 'Dramatic cloud banks drift across lush green hills and waterfalls run full and vibrant after gentle mountain showers.',
          perks: [
            '<strong>Prime Activities:</strong> Estate factory tours, waterfall photography, and cosy boutique retreats.',
            '<strong>Ideal For:</strong> Slow travellers who love dramatic misty scenery.'
          ]
        }
      ],
      expTitle: 'Top Hill Country Experiences',
      experiences: [
        { title: 'Kandy to Ella Scenic Train', desc: 'Wind past emerald valleys, mountain tunnels, and cliffside tea gardens on one of Asia’s most scenic rail rides.' },
        { title: 'Nine Arch Bridge Sunrise', desc: 'Arrive early to admire Ella’s iconic stone viaduct framed by jungle hills and morning mist.' },
        { title: 'Working Tea Factory Tasting', desc: 'Follow fresh green leaves from plucking baskets through rolling and drying to a fragrant freshly brewed cup.' },
        { title: 'Little Adam’s Peak Walk', desc: 'Enjoy a gentle, rewarding ridge hike opening onto sweeping views over Ella Gap.' },
        { title: 'Ramboda and Devon Waterfalls', desc: 'Pause along scenic mountain passes for wide viewpoints of cascading highland falls.' },
        { title: 'Nuwara Eliya Colonial Charm', desc: 'Stroll around Gregory Lake, manicured gardens, and historic hillside bungalows.' }
      ],
      faqTitle: 'Highlands Travel FAQs',
      faqs: [
        { q: 'How cool does it get in Nuwara Eliya and Ella?', a: 'Daytime temperatures are pleasantly mild, while evenings can drop noticeably. Pack a light jacket or sweater for early mornings.' },
        { q: 'Does our private chauffeur handle our luggage during the train ride?', a: 'Yes. Your luggage travels securely with your private chauffeur-guide to the destination station while you relax comfortably on the train.' }
      ]
    },
    'buddhist-heritage': {
      eyebrow: 'SACRED BUDDHIST PILGRIMAGE CIRCUIT',
      quote: '“Walk serene stone courtyards where ancient stupas, sacred bodhi trees, and peaceful chants have endured for over two millennia.”',
      quoteCaption: 'Ceylon Voyage Buddhist Heritage',
      title: 'Follow Sri Lanka’s Sacred Buddhist Trail:',
      subtitle: 'Anuradhapura, Mihintale, Polonnaruwa, Dambulla and Kandy',
      lead: 'Experience calm, respectful pilgrimage journeys connecting Sri Lanka’s revered monasteries, towering stupas, and cave shrines with flexible meditation and puja timing.',
      circuitLabel: 'Signature Pilgrimage Circuit:',
      stops: ['Kelaniya', 'Anuradhapura', 'Mihintale', 'Polonnaruwa', 'Dambulla', 'Kandy'],
      highlights: [
        'Respectful temple-first pacing',
        'Early morning worship timings',
        'Vegetarian dining options arranged',
        'Private serene comfort stays'
      ],
      inquiryLabel: 'Buddhist Heritage Tours',
      seasonsTitle: 'Sacred Pilgrimage Calendar',
      seasonsSub: 'Dry Months and Full-Moon Poya Observances',
      seasons: [
        {
          badge: 'December to April',
          title: 'Pleasant Heritage Season',
          loc: 'Anuradhapura · Mihintale · Polonnaruwa · Dambulla',
          desc: 'Comfortable dry mornings make unhurried walking meditations across the ancient sacred cities deeply serene.',
          perks: [
            '<strong>Prime Activities:</strong> Sunrise offerings at Sri Maha Bodhi and peaceful stupa circumambulation.',
            '<strong>Ideal For:</strong> Spiritual groups, seniors, and cultural scholars.'
          ]
        },
        {
          badge: 'May to August',
          title: 'Vesak, Poson and Esala Festivals',
          loc: 'Colombo · Mihintale · Anuradhapura · Kandy',
          desc: 'Witness lantern-lit Vesak streets, Poson observances on Mihintale rock, and Kandy’s iconic Esala Perahera.',
          perks: [
            '<strong>Prime Activities:</strong> Festival observances, alms-giving insights, and evening temple chants.',
            '<strong>Ideal For:</strong> Travellers seeking deep living Buddhist culture.'
          ]
        }
      ],
      expTitle: 'Revered Buddhist Experiences',
      experiences: [
        { title: 'Sri Maha Bodhi, Anuradhapura', desc: 'Sit quietly beneath one of the world’s oldest documented living trees planted in antiquity.' },
        { title: 'Mihintale Hilltop Monastery', desc: 'Ascend stone steps overlooking tranquil plains where Buddhism first arrived on the island.' },
        { title: 'Gal Vihara, Polonnaruwa', desc: 'Stand before four serene Buddha sculptures carved directly from a single granite cliff face.' },
        { title: 'Dambulla Cave Sanctuaries', desc: 'Explore five historic painted rock chambers filled with quiet candlelight and statues.' },
        { title: 'Kandy Tooth Relic Puja', desc: 'Experience daily flower offerings and rhythmic drumming inside the royal hill temple.' },
        { title: 'Kelaniya Raja Maha Vihara', desc: 'Visit the revered riverside temple near Colombo known for its serene murals and devotion.' }
      ],
      faqTitle: 'Buddhist Heritage FAQs',
      faqs: [
        { q: 'Is white attire required?', a: 'Light-coloured or white modest clothing covering shoulders and knees is warmly respected at all sacred shrines.' },
        { q: 'Can you schedule quiet time for meditation or chanting?', a: 'Yes — simply let us know and we will pace mornings generously around your spiritual practice.' }
      ]
    },
    ayurvedic: {
      eyebrow: 'AYURVEDIC WELLNESS AND HEALING CIRCUIT',
      quote: '“Restore balance beside quiet tropical gardens and ocean breezes through authentic herbal remedies, gentle yoga, and mindful rest.”',
      quoteCaption: 'Ceylon Voyage Wellness Collection',
      title: 'Rejuvenate With Authentic Sri Lanka Ayurveda:',
      subtitle: 'Herbal Retreats, Mindful Living and Calm Coastal Sanctuaries',
      lead: 'Slow right down with personalized wellness stays pairing calm Ayurvedic consultations, freshly prepared dosha-friendly meals, soothing herbal therapies, and peaceful natural surroundings.',
      circuitLabel: 'Wellness Retreat Corridors:',
      stops: ['Negombo', 'Dambulla', 'Kandy', 'Beruwala', 'Bentota', 'Tangalle'],
      highlights: [
        'Calm unhurried retreat pacing',
        'Private seamless wellness transfers',
        'Fresh herbal and vegetarian cuisine',
        'Quiet garden and coastal settings'
      ],
      inquiryLabel: 'Ayurvedic Wellness Tours',
      seasonsTitle: 'Best Windows for Wellness Retreats',
      seasonsSub: 'Restorative Climates Year-Round',
      seasons: [
        {
          badge: 'Year-Round',
          title: 'Calm Tropical Rest',
          loc: 'Dambulla · Kandy · Bentota · Beruwala',
          desc: 'Dedicated Ayurvedic sanctuaries operate peacefully throughout the year, tailoring herbal therapies to the tropical climate.',
          perks: [
            '<strong>Prime Activities:</strong> Morning yoga, herbal oil therapies, meditation walks, and balanced dining.',
            '<strong>Ideal For:</strong> Stress relief, gentle detox, and mindful solo or couples breaks.'
          ]
        },
        {
          badge: 'November to April',
          title: 'Coastal Breezes and Sunshine',
          loc: 'Bentota · Ahungalla · Tangalle',
          desc: 'Gentle dry sea breezes make seaside recovery walks and sunset meditation deeply restorative.',
          perks: [
            '<strong>Prime Activities:</strong> Beachfront breathing sessions and peaceful oceanfront rest.',
            '<strong>Ideal For:</strong> Extended 7 to 14-night restorative escapes.'
          ]
        }
      ],
      expTitle: 'Restorative Wellness Experiences',
      experiences: [
        { title: 'Personalized Herbal Plans', desc: 'Daily routines shaped calmly around your wellness goals and natural energy.' },
        { title: 'Sunrise Yoga Pavilions', desc: 'Move gently beside open tropical gardens, birdsong, and fresh morning air.' },
        { title: 'Spice Garden Discoveries', desc: 'Learn how Ceylon cinnamon, cardamom, cloves, and medicinal herbs are grown.' },
        { title: 'Mindful Tea Rituals', desc: 'Sip delicate herbal infusions and single-estate teas in quiet mountain or garden settings.' },
        { title: 'Quiet Coastal Walks', desc: 'Reset daily rhythms with gentle morning strolls along wide uncrowded shores.' },
        { title: 'Forest Sanctuary Stays', desc: 'Unplug beneath lush canopies away from busy urban streets.' }
      ],
      faqTitle: 'Ayurveda Retreat FAQs',
      faqs: [
        { q: 'Can we combine a wellness retreat with a short sightseeing loop?', a: 'Yes — many guests pair 3 to 5 days of heritage or tea hills with a full week of calm Ayurvedic rest.' },
        { q: 'Are vegetarian or plant-based meals available?', a: 'Yes, herbal and plant-forward menus are central to authentic Ayurvedic stays.' }
      ]
    },
    family: {
      eyebrow: 'MULTI-GENERATIONAL FAMILY DISCOVERY',
      quote: '“From gentle wildlife encounters to calm lagoons and scenic trains, Sri Lanka keeps grandparents, parents, and kids smiling together.”',
      quoteCaption: 'Ceylon Voyage Family Collection',
      title: 'Unforgettable Family Holidays in Sri Lanka:',
      subtitle: 'Safe, Comfort-Paced Fun for Every Generation',
      lead: 'Shorter driving hops, spacious private vans, swimming-pool hotels, and hands-on cultural and wildlife activities crafted so everyone travels happily without exhaustion.',
      circuitLabel: 'Family-Friendly Loop:',
      stops: ['Negombo', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Udawalawe', 'Bentota'],
      highlights: [
        'Spacious private AC vans',
        'Pool-friendly family hotels',
        'Shorter comfortable drive times',
        'Hands-on wildlife and craft stops'
      ],
      inquiryLabel: 'Family Tours',
      seasonsTitle: 'Best School-Holiday Seasons',
      seasonsSub: 'Matching Coasts to Family Travel Dates',
      seasons: [
        {
          badge: 'December to April',
          title: 'South and West Coast Holidays',
          loc: 'Bentota · Galle · Udawalawe · Kandy',
          desc: 'Ideal for winter and spring school breaks with gentle beaches, elephant safaris, and lively coastal towns.',
          perks: [
            '<strong>Prime Activities:</strong> Mangrove boat rides, elephant drives, and safe pool resorts.',
            '<strong>Ideal For:</strong> Families with young children and grandparents.'
          ]
        },
        {
          badge: 'July to August',
          title: 'Summer Break East Coast',
          loc: 'Trincomalee · Pasikudah · Minneriya · Sigiriya',
          desc: 'Shallow calm east coast bays and dramatic elephant gatherings create effortless summer holiday memories.',
          perks: [
            '<strong>Prime Activities:</strong> Shallow swimming, beginner snorkelling, and wild elephant sightings.',
            '<strong>Ideal For:</strong> Summer school holidays.'
          ]
        }
      ],
      expTitle: 'Kid-Approved Sri Lanka Experiences',
      experiences: [
        { title: 'Udawalawe Elephant Safaris', desc: 'Watch playful wild elephant calves and family herds across open grasslands.' },
        { title: 'Scenic Highland Train Ride', desc: 'Kids love watching bridges, tunnels, and waving villagers from open-window train seats.' },
        { title: 'Madu River Boat Cruise', desc: 'Glide past mangrove arches, fish spas, and quiet cinnamon islands near Bentota.' },
        { title: 'Rural Village Cooking', desc: 'Help prepare simple local flatbreads and enjoy fresh tropical fruits with village hosts.' },
        { title: 'Gentle Beach Swimming', desc: 'Relax beside calm family-friendly coves in Pasikudah or Bentota.' },
        { title: 'Traditional Mask Workshops', desc: 'See bright hand-carved Ambalangoda wooden masks painted by local artisans.' }
      ],
      faqTitle: 'Family Travel FAQs',
      faqs: [
        { q: 'Can you provide child seats or connecting family rooms?', a: 'Yes — please note children’s ages in your inquiry so we can coordinate suitable vehicle seating and room layouts.' },
        { q: 'Is the food suitable for young children?', a: 'Hotels and family restaurants always offer mild non-spicy rice, noodles, fresh fruit, and familiar international dishes alongside local curries.' }
      ]
    },
    adventure: {
      eyebrow: 'ACTIVE ADVENTURE AND OUTDOORS CIRCUIT',
      quote: '“Climb cloud-forest ridges at sunrise, raft emerald river rapids by noon, and paddle surf breaks by sunset.”',
      quoteCaption: 'Ceylon Voyage Adventure Collection',
      title: 'Push Your Compass Across Wild Sri Lanka:',
      subtitle: 'Hikes, River Rapids, Cycling and Surf Expeditions',
      lead: 'Action-packed private routes connecting Kitulgala rapids, Knuckles mountain trails, Horton Plains, Ella ridges, and southern or eastern surf coasts.',
      circuitLabel: 'Signature Adventure Circuit:',
      stops: ['Kitulgala', 'Kandy', 'Knuckles', 'Horton Plains', 'Ella', 'Arugam Bay'],
      highlights: [
        'Private gear-friendly transport',
        'Guided mountain and forest treks',
        'White-water rafting coordination',
        'Flexible trail difficulty levels'
      ],
      inquiryLabel: 'Adventure Tours',
      seasonsTitle: 'Best Months for Outdoor Adventures',
      seasonsSub: 'Hiking Trails, Rivers and Surf Windows',
      seasons: [
        {
          badge: 'December to April',
          title: 'Highland Trekking and South Surf',
          loc: 'Knuckles · Horton Plains · Ella · Weligama',
          desc: 'Clear dry trails across central mountains pair with fun beginner and intermediate waves along the southern coast.',
          perks: [
            '<strong>Prime Activities:</strong> Sunrise ridge treks, cycling tours, and south-coast surfing.',
            '<strong>Ideal For:</strong> Active couples, friends, and outdoor photographers.'
          ]
        },
        {
          badge: 'May to September',
          title: 'Kitulgala Rapids and East Surf',
          loc: 'Kitulgala · Arugam Bay · Sigiriya',
          desc: 'Full lively rivers in Kitulgala and iconic dry-season point breaks along Arugam Bay.',
          perks: [
            '<strong>Prime Activities:</strong> White-water rafting, canyoning, and east-coast surfing.',
            '<strong>Ideal For:</strong> Thrill seekers and summer adventure groups.'
          ]
        }
      ],
      expTitle: 'Top Adventure Experiences',
      experiences: [
        { title: 'Kitulgala White-Water Rafting', desc: 'Tackle refreshing emerald river rapids framed by lush lowland rainforest gorges.' },
        { title: 'Ella Rock and Little Adam’s Peak', desc: 'Hike scenic mountain ridges opening onto sweeping views over dramatic hill valleys.' },
        { title: 'Horton Plains Morning Trek', desc: 'Walk crisp grassy plateaus past cloud forest streams to dramatic escarpment viewpoints.' },
        { title: 'Knuckles Range Hiking', desc: 'Discover misty cloud forests, terraced villages, and hidden mountain waterfalls.' },
        { title: 'Cultural Triangle Cycling', desc: 'Pedal quiet shaded paths past reservoirs, paddy fields, and ancient ruins.' },
        { title: 'Coastal Surf Sessions', desc: 'Join friendly local surf coaches on warm sandy breaks along Weligama or Arugam Bay.' }
      ],
      faqTitle: 'Adventure Tour FAQs',
      faqs: [
        { q: 'Do we need to bring technical gear?', a: 'Just sturdy trail shoes, swimwear, and a light rain shell — local activity operators provide safety gear like helmets, life vests, and surfboards.' },
        { q: 'Can moderate hikers enjoy these itineraries?', a: 'Yes — every trek and activity is matched comfortably to your fitness level.' }
      ]
    },
    golf: {
      eyebrow: 'CHAMPIONSHIP GOLF AND HERITAGE CIRCUIT',
      quote: '“Tee off beneath towering misty cypress trees in Nuwara Eliya, beside historic lakes in Kandy, and along sunlit colonial greens in Colombo.”',
      quoteCaption: 'Ceylon Voyage Golf Collection',
      title: 'Play Sri Lanka’s Historic Championship Courses:',
      subtitle: 'Highland Fairways, Lakeside Clubs and Coastal Hospitality',
      lead: 'Seamless private golf itineraries pairing iconic Sri Lankan courses with spacious club-friendly vehicles, boutique heritage hotels, and relaxed non-golfer sightseeing options.',
      circuitLabel: 'Signature Golf Circuit:',
      stops: ['Colombo', 'Kandy', 'Digana', 'Nuwara Eliya', 'Hambantota'],
      highlights: [
        'Spacious club-ready AC vehicles',
        'Coordinated tee-time requests',
        'Boutique colonial club stays',
        'Non-golfer companion activities'
      ],
      inquiryLabel: 'Golf Tours',
      seasonsTitle: 'Best Golfing Seasons in Sri Lanka',
      seasonsSub: 'Crisp Mornings and Lush Fairways',
      seasons: [
        {
          badge: 'December to April',
          title: 'Peak Dry Golf Season',
          loc: 'Colombo · Digana · Nuwara Eliya · Hambantota',
          desc: 'Pleasant morning temperatures and bright blue skies across both mountain and southern resort courses.',
          perks: [
            '<strong>Prime Activities:</strong> Morning tee times, afternoon tea-country sightseeing, and club dinners.',
            '<strong>Ideal For:</strong> Golf groups, couples, and heritage-loving players.'
          ]
        },
        {
          badge: 'May to September',
          title: 'Cool Highland Fairways',
          loc: 'Kandy · Digana · Nuwara Eliya',
          desc: 'Crisp emerald mountain air makes hill-country rounds refreshing even during warmer coastal months.',
          perks: [
            '<strong>Prime Activities:</strong> Scenic lakeside rounds paired with cultural visits in Kandy.',
            '<strong>Ideal For:</strong> Mid-year golf escapes and club tours.'
          ]
        }
      ],
      expTitle: 'Iconic Golf and Leisure Experiences',
      experiences: [
        { title: 'Nuwara Eliya Hill Club Course', desc: 'Play classic tree-lined fairways set high in cool pine-scented mountain air.' },
        { title: 'Victoria Course, Digana', desc: 'Enjoy sweeping reservoir and mountain backdrops across a celebrated championship layout.' },
        { title: 'Royal Colombo Heritage Greens', desc: 'Start or finish your tour with a storied urban course framed by colonial charm.' },
        { title: 'Southern Resort Fairways', desc: 'Pair breezy coastal rounds near Hambantota with relaxing resort evenings and safaris.' },
        { title: 'Colonial Bungalow Evenings', desc: 'Unwind by cool highland verandas with single-estate Ceylon tea and fine dining.' },
        { title: 'Tailored Companion Tours', desc: 'Keep non-golfing partners delighted with spa visits, tea tastings, and temple tours.' }
      ],
      faqTitle: 'Golf Tour FAQs',
      faqs: [
        { q: 'Can our vehicle comfortably fit golf bags for the whole group?', a: 'Yes — simply let us know your group size and bag count so we assign a spacious SUV or high-roof van.' },
        { q: 'Can non-golfing companions join the same itinerary?', a: 'Absolutely. While players enjoy morning rounds, companions can enjoy private local sightseeing, spas, or boutique shopping.' }
      ]
    },
    all: {
      eyebrow: 'SIGNATURE ISLAND-WIDE CIRCUIT',
      quote: '“One compact island holds ancient stone kingdoms, misty tea hills, wild leopard plains, and sunlit coral bays — all connected by warm local hospitality.”',
      quoteCaption: 'Ceylon Voyage Sri Lanka',
      title: 'Plan Your Private Sri Lanka Route:',
      subtitle: 'Heritage, Highlands, Wildlife and Coasts Combined Seamlessly',
      lead: 'Whether you have 5 days or 18, every Ceylon Voyage itinerary is privately chauffeur-guided and tailored to your travel dates, preferred hotel style, and rhythm — blending Sri Lanka’s most memorable landscapes without rushing.',
      circuitLabel: 'Classic Island Loop:',
      stops: ['Colombo', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle Fort'],
      highlights: [
        '100% private AC vehicle and guide',
        'Flexible pacing around your dates',
        'Boutique, 4-star, or luxury stays',
        'Dedicated Colombo planning desk'
      ],
      inquiryLabel: 'Custom Sri Lanka Tour',
      seasonsTitle: 'When to Travel Across Sri Lanka',
      seasonsSub: 'A True Year-Round Tropical Destination',
      seasons: [
        {
          badge: 'November to April',
          title: 'South, West and Cultural Triangle',
          loc: 'Colombo · Sigiriya · Kandy · Ella · Galle',
          desc: 'Ideal for first-time visitors combining ancient heritage, scenic hill stations, Yala safaris, and calm golden southern beaches.',
          perks: [
            '<strong>Prime Activities:</strong> Sigiriya climbs, scenic rail journeys, whale watching, and coastal sunsets.',
            '<strong>Ideal For:</strong> Couples, families, and classic round-island discoveries.'
          ]
        },
        {
          badge: 'May to September',
          title: 'East Coast, Cultural Triangle and Festivals',
          loc: 'Trincomalee · Pasikudah · Minneriya · Kandy',
          desc: 'Bright sunshine along the eastern shoreline pairs seamlessly with elephant gatherings in Minneriya and Kandy’s August pageant.',
          perks: [
            '<strong>Prime Activities:</strong> Reef snorkelling, calm beach stays, elephant safaris, and cultural festivals.',
            '<strong>Ideal For:</strong> Summer holidays and travellers exploring beyond the classic loop.'
          ]
        }
      ],
      expTitle: 'Signature Experiences Across the Island',
      experiences: [
        { title: 'Sigiriya Rock Fortress', desc: 'Ascend Sri Lanka’s iconic 5th-century sky citadel rising dramatically above emerald jungle canopies.' },
        { title: 'Hill Country Train Journey', desc: 'Glide across sweeping tea hills and misty stone bridges between Kandy, Nanu Oya, and Ella.' },
        { title: 'Private Wildlife Safaris', desc: 'Spot wild elephants, crocodiles, colourful birds, and elusive leopards on dawn 4x4 game drives.' },
        { title: 'Sacred Temple Heritage', desc: 'Visit Kandy’s Temple of the Tooth, Dambulla’s cave shrines, and revered Ramayana landmarks.' },
        { title: 'Golden Beach Retreats', desc: 'Unwind beside calm turquoise shores in Mirissa, Tangalle, Bentota, or Trincomalee.' },
        { title: 'Galle Fort Sunset Walks', desc: 'Wander 400-year-old cobblestone streets, ocean ramparts, and vibrant local craft boutiques.' }
      ],
      faqTitle: 'Sri Lanka Travel Planning FAQs',
      faqs: [
        { q: 'Are all Ceylon Voyage tours private?', a: 'Yes. Every itinerary comes with your own private air-conditioned vehicle and licensed local chauffeur-guide — never shared with strangers.' },
        { q: 'Can I customize any package duration or hotel tier?', a: 'Completely. Add extra beach nights, upgrade to boutique heritage bungalows, or adjust sightseeing pace before confirming.' },
        { q: 'How do I receive a custom quote?', a: 'Select Inquire on any package or visit our custom inquiry page with your travel dates, group size, and interests. Our Colombo desk replies promptly with a tailored route plan.' },
        { q: 'Can you handle airport pickup and drop-off?', a: 'Yes. Seamless meet-and-greet transfers from Bandaranaike International Airport (CMB) are included in our multi-day private tours.' }
      ]
    }
  };

  // Fallback coordinate dictionary for every stop pill so EVERY top-bar menu plots a meaningful Leaflet route!
  const STOP_COORDS = {
    'Colombo': [6.9271, 79.8612], 'Negombo': [7.2083, 79.8358], 'Chilaw': [7.5758, 79.7953],
    'Munneswaram': [7.5769, 79.8147], 'Manavari': [7.6383, 79.8058], 'Kelaniya': [6.9553, 79.9189],
    'Kandy': [7.2906, 80.6337], 'Peradeniya': [7.2698, 80.5965], 'Pinnawala': [7.3000, 80.3878],
    'Ramboda': [7.0642, 80.6975], 'Nuwara Eliya': [6.9497, 80.7891], 'Seetha Amman': [6.9351, 80.8099],
    'Nanu Oya': [6.9347, 80.7429], 'Hatton': [6.8916, 80.5955], 'Ella': [6.8667, 81.0466],
    'Haputale': [6.7689, 80.9597], 'Horton Plains': [6.8096, 80.8020], 'Kitulgala': [6.9896, 80.4182],
    'Knuckles': [7.4667, 80.7833], 'Digana': [7.2946, 80.7405],
    'Sigiriya': [7.9570, 80.7603], 'Dambulla': [7.8731, 80.6517], 'Anuradhapura': [8.3114, 80.4037],
    'Mihintale': [8.3593, 80.5103], 'Polonnaruwa': [7.9403, 81.0188], 'Minneriya': [8.0378, 80.8962],
    'Wilpattu': [8.4525, 80.0320], 'Trincomalee': [8.5874, 81.2152], 'Nilaveli': [8.6939, 81.1912],
    'Pasikudah': [7.9297, 81.5617], 'Arugam Bay': [6.8404, 81.8368],
    'Udawalawe': [6.4388, 80.8986], 'Yala': [6.3725, 81.5185], 'Bundala': [6.1972, 81.2108],
    'Hambantota': [6.1241, 81.1185], 'Tangalle': [6.0243, 80.7941], 'Mirissa': [5.9482, 80.4578],
    'Unawatuna': [6.0104, 80.2492], 'Galle': [6.0328, 80.2168], 'Galle Fort': [6.0328, 80.2168],
    'Bentota': [6.4256, 79.9958], 'Beruwala': [6.4791, 79.9831], 'Sinharaja': [6.4024, 80.4986]
  };

  const data = CATEGORY_CONTENT[activeKey] || CATEGORY_CONTENT.all;
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const stopsHtml = data.stops.map((s, idx) =>
    `<span class="cv-stop-pill">${esc(s)}</span>${idx < data.stops.length - 1 ? '<span class="cv-stop-arrow" aria-hidden="true">&rarr;</span>' : ''}`
  ).join('');

  const highlightsHtml = data.highlights.map((h) =>
    `<div class="cv-route-highlight"><span class="cv-star" aria-hidden="true">&mdash;</span><span>${esc(h)}</span></div>`
  ).join('');

  const seasonsHtml = data.seasons.map((se) => `
    <article class="cv-season-card">
      <div class="cv-season-header">
        <span class="cv-season-badge">${esc(se.badge)}</span>
        <h3 class="cv-season-title">${esc(se.title)}</h3>
        <p class="cv-season-loc">${esc(se.loc)}</p>
      </div>
      <div class="cv-season-body">
        <p>${esc(se.desc)}</p>
        <ul class="cv-season-perks">
          ${se.perks.map((p) => `<li>${p}</li>`).join('')}
        </ul>
      </div>
    </article>
  `).join('');

  const expHtml = data.experiences.map((e, idx) => `
    <article class="cv-exp-card">
      <div class="cv-exp-icon" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</div>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.desc)}</p>
    </article>
  `).join('');

  const faqHtml = data.faqs.map((f, i) => `
    <div class="cv-faq-item${i === 0 ? ' is-open' : ''}">
      <button class="cv-faq-trigger" type="button" aria-expanded="${i === 0 ? 'true' : 'false'}">
        <span>${esc(f.q)}</span>
        <span class="cv-faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="cv-faq-panel">
        <p>${esc(f.a)}</p>
      </div>
    </div>
  `).join('');

  const inquiryHref = `inquiry.html?category=${encodeURIComponent(data.inquiryLabel)}`;

  const routeSectionHtml = skipMap
    ? `
      <section class="cv-route-section cv-route-section--compact" aria-label="Destination Highlights">
        <div class="container">
          <div class="cv-route-editorial" style="max-width:860px;margin:0 auto;text-align:center;">
            <div class="cv-route-eyebrow">${esc(data.eyebrow)}</div>
            <div class="cv-quote-card" style="text-align:left;">
              <blockquote class="cv-quote-text">${esc(data.quote)}</blockquote>
              <span class="cv-quote-caption">${esc(data.quoteCaption)}</span>
            </div>
            <div class="cv-route-highlights" style="text-align:left;max-width:680px;margin:0 auto 1.4rem;">${highlightsHtml}</div>
            <div class="cv-route-actions" style="justify-content:center;">
              <a class="cv-btn-primary" href="${inquiryHref}">Plan Your Custom Tour &rarr;</a>
              <a class="cv-btn-secondary" href="contact.html">Ask Our Colombo Desk</a>
            </div>
          </div>
        </div>
      </section>
    `
    : `
      <section class="cv-route-section" aria-label="Interactive Route Map and Highlights">
        <div class="container">
          <div class="cv-route-grid">
            <div class="cv-route-map-card">
              <div class="cv-route-map" id="cv-category-leaflet-map" role="region" aria-label="Interactive Sri Lanka Route Map">
                <div class="cv-route-map-fallback">
                  <h3>Sri Lanka Route Overview</h3>
                  <p>${esc(data.stops.join(' \u2192 '))}</p>
                </div>
              </div>
              <div class="cv-route-map-caption">
                <strong>Route Map</strong>
                <span>${data.stops.length} featured stops across Sri Lanka</span>
              </div>
            </div>

            <div class="cv-route-editorial">
              <div class="cv-route-eyebrow">${esc(data.eyebrow)}</div>
              <div class="cv-quote-card">
                <blockquote class="cv-quote-text">${esc(data.quote)}</blockquote>
                <span class="cv-quote-caption">${esc(data.quoteCaption)}</span>
              </div>
              <h2 class="cv-route-title">
                ${esc(data.title)}
                <span>${esc(data.subtitle)}</span>
              </h2>
              <p class="cv-route-lead">${esc(data.lead)}</p>
              <div class="cv-circuit-ribbon">
                <span class="cv-circuit-label">${esc(data.circuitLabel)}</span>
                <div class="cv-circuit-stops">${stopsHtml}</div>
              </div>
              <div class="cv-route-highlights">${highlightsHtml}</div>
              <div class="cv-route-actions">
                <a class="cv-btn-primary" href="${inquiryHref}">Plan Your Custom Tour &rarr;</a>
                <a class="cv-btn-secondary" href="contact.html">Ask Our Colombo Desk</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

  mount.innerHTML = `
    <div class="cv-endpage">
      ${routeSectionHtml}

      <section class="cv-seasons-section" aria-label="Best Seasons Guide">
        <div class="container">
          <div class="cv-watermark-header">
            <p class="cv-watermark-word" aria-hidden="true">seasons</p>
            <h2 class="cv-watermark-title">${esc(data.seasonsTitle)}<span>${esc(data.seasonsSub)}</span></h2>
          </div>
          <div class="cv-seasons-grid">${seasonsHtml}</div>
        </div>
      </section>

      <section class="cv-experiences-section" aria-label="Top Experiences">
        <div class="container">
          <div class="cv-watermark-header">
            <p class="cv-watermark-word" aria-hidden="true">experiences</p>
            <h2 class="cv-watermark-title">${esc(data.expTitle)}</h2>
          </div>
          <div class="cv-experiences-grid">${expHtml}</div>
        </div>
      </section>

      <section class="cv-faq-section" aria-label="Frequently Asked Questions">
        <div class="container">
          <div class="cv-faq-wrap">
            <div class="cv-watermark-header">
              <p class="cv-watermark-word" aria-hidden="true">questions</p>
              <h2 class="cv-watermark-title">${esc(data.faqTitle)}</h2>
            </div>
            <div class="cv-faq-list">${faqHtml}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  mount.querySelectorAll('.cv-faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.cv-faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  const getMapStops = () => {
    const pts = [];
    const seen = new Set();
    data.stops.forEach((name) => {
      const coords = STOP_COORDS[name];
      if (coords && !seen.has(name.toLowerCase())) {
        seen.add(name.toLowerCase());
        pts.push({ name, lat: coords[0], lng: coords[1] });
      }
    });
    if (pts.length >= 2) return pts;

    const allTours = window.CV_TOURS_INDEX || window.CV_TOURS || [];
    allTours.slice(0, 3).forEach((t) => {
      (t.routeStops || []).forEach((s) => {
        if (s && typeof s === 'object' && typeof s.lat === 'number' && typeof s.lng === 'number') {
          const k = s.name.toLowerCase();
          if (!seen.has(k)) {
            seen.add(k);
            pts.push({ name: s.name, lat: s.lat, lng: s.lng });
          }
        }
      });
    });
    return pts.slice(0, 12);
  };

  const initMap = () => {
    const mapEl = document.getElementById('cv-category-leaflet-map');
    if (!mapEl || !window.L) return;
    const pts = getMapStops();
    if (!pts.length) return;

    mapEl.innerHTML = '';
    const map = window.L.map(mapEl, { scrollWheelZoom: false });
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 14
    }).addTo(map);

    const latLngs = pts.map((p) => [p.lat, p.lng]);
    if (latLngs.length > 1) {
      window.L.polyline(latLngs, { color: '#0E7474', weight: 3, dashArray: '6 7', opacity: 0.9 }).addTo(map);
    }

    pts.forEach((p, idx) => {
      const icon = window.L.divIcon({
        className: 'cv-map-pin-wrap',
        html: `<div class="cv-map-pin">${idx + 1}</div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      });
      window.L.marker([p.lat, p.lng], { icon }).addTo(map).bindPopup(`<strong>${esc(p.name)}</strong>`);
    });

    map.fitBounds(latLngs, { padding: [36, 36], maxZoom: 10 });
  };

  if (window.L) {
    initMap();
  } else {
    window.addEventListener('load', () => {
      if (window.L) initMap();
    });
  }
})();
