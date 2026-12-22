/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Things to Do (Experiences) Catalog & Modal
   ========================================================================== */

(() => {
  'use strict';

  const EXPERIENCES = [
    {
      id: 'windsurfing',
      destination: 'Bentota',
      province: 'Southern Province',
      title: 'Windsurfing',
      type: 'Water Sports',
      tagline: 'Open sea, or a calm river to learn on',
      cardDesc: 'Skim the waves off the open coast, or find your feet first on the calm water of the Bentota River. Come between November and April.',
      fullDesc: 'Skim the warm Indian Ocean swell off Bentota’s golden beach, or build confidence first on the sheltered waters of the Bentota River with certified local water-sports instructors.',
      duration: '2–3 hours',
      bestTime: 'Nov – Apr',
      image: 'assets/images/service-beach.webp',
      highlights: ['Beginner-friendly calm river launch', 'Open-ocean trade-wind sessions for experienced riders', 'Equipment & private instructor arranged on request']
    },
    {
      id: 'dambulla-cave-temple',
      destination: 'Dambulla',
      province: 'Central Province',
      title: 'Dambulla Cave Temple Complex',
      type: 'Culture & Heritage',
      tagline: 'Step Inside Caves Adorned with Centuries of Art and Devotion',
      cardDesc: '',
      fullDesc: 'Ascend a granite ridge to explore five sacred rock sanctuaries housing over 150 Buddha statues and vibrant hand-painted ceiling murals dating back more than two millennia.',
      duration: 'Half day',
      bestTime: 'Year-round',
      image: 'assets/images/exp-culture.webp',
      highlights: ['Five richly painted ancient rock caves', 'Over 150 historic Buddha & royal statues', 'Sweeping views over the Cultural Triangle plains']
    },
    {
      id: 'nine-arches-bridge',
      destination: 'Ella',
      province: 'Uva Province',
      title: 'Nine Arches Bridge',
      type: 'Nature',
      tagline: "Experience the Magic of Ella's Iconic Railway Bridge",
      cardDesc: '',
      fullDesc: 'Walk through emerald tea bushes to witness the blue highland train curve gracefully across Ella’s stone-and-brick colonial viaduct surrounded by misty jungle hills.',
      duration: 'Half – full day',
      bestTime: 'January to March',
      image: 'assets/images/hero-ella.webp',
      highlights: ['Golden-hour viewpoints above the stone arches', 'Timed arrival for the iconic highland train crossing', 'Easy walk from Ella town through lush tea slopes']
    },
    {
      id: 'galle-fort',
      destination: 'Galle',
      province: 'Southern Province',
      title: 'Galle Fort',
      type: 'Beaches',
      tagline: 'Cobblestone Streets, Ocean Breezes, and Stories Around Every Corner',
      cardDesc: '',
      fullDesc: 'Stroll the 17th-century UNESCO fortified sea walls at sunset, exploring Dutch-colonial courtyards, boutique galleries, spice merchants, and the gleaming white Galle Lighthouse.',
      duration: 'Half – full day',
      bestTime: 'December to April',
      image: 'assets/images/dest-galle.webp',
      highlights: ['Sunset walk along Flag Rock & Utrecht Bastion', 'Guided heritage walk through cobblestone lanes', 'Oceanfront cafes, artisan boutiques & museums']
    },
    {
      id: 'worlds-end-cliff',
      destination: 'Horton Plains',
      province: 'Central Province',
      title: "World's End Cliff",
      type: 'Nature',
      tagline: 'Stand at the Edge of an Extraordinary View',
      cardDesc: '',
      fullDesc: 'Set out at dawn across Sri Lanka’s highest misty plateau to reach the dramatic 880-metre sheer escarpment of World’s End before the morning valley clouds roll in, returning via Baker’s Falls.',
      duration: 'Full Day',
      bestTime: 'January to March',
      image: 'assets/images/service-adventure.webp',
      highlights: ['Early-morning hike for clear valley vistas', '880m sheer cliff drop at World’s End', 'Scenic loop past Baker’s Falls & sambar deer']
    },
    {
      id: 'temple-of-the-tooth',
      destination: 'Kandy',
      province: 'Central Province',
      title: 'Temple of the Tooth Relic',
      type: 'Culture & Heritage',
      tagline: "Experience the Sacred Heart of Sri Lanka's Spiritual Heritage",
      cardDesc: '',
      fullDesc: 'Visit Sri Dalada Maligawa beside serene Kandy Lake during a traditional drumming ceremony (Thevava), soaking in fragrant lotus offerings, golden canopies, and centuries of royal devotion.',
      duration: 'Half – full day',
      bestTime: 'May – August',
      image: 'assets/images/dest-kandy.webp',
      highlights: ['Evening or morning ceremonial drumming (Thevava)', 'Golden-roofed royal palace & shrine complex', 'Lakeside stroll & Kandyan cultural dance nearby']
    },
    {
      id: 'pedro-tea-estate',
      destination: 'Nuwara Eliya',
      province: 'Central Province',
      title: 'Pedro Tea Estate',
      type: 'Nature',
      tagline: 'Journey Through the Heart of Ceylon Tea Country',
      cardDesc: '',
      fullDesc: 'Tour a historic 19th-century highland tea factory surrounded by rolling emerald slopes, trace every step from fresh leaf to fragrant cup, and savour single-estate Ceylon tea overlooking the hills.',
      duration: 'Full Day',
      bestTime: 'February to April',
      image: 'assets/images/dest-nuwara-eliya.webp',
      highlights: ['Guided heritage tea-factory processing tour', 'Freshly brewed high-grown Ceylon tea tasting', 'Panoramic trails across emerald tea plantations']
    },
    {
      id: 'quadrangle-polonnaruwa',
      destination: 'Polonnaruwa',
      province: 'North Central Province',
      title: 'Quadrangle (Vatadage & Thuparama)',
      type: 'Culture & Heritage',
      tagline: 'An Open-Air Gallery of Royal and Religious Wonders',
      cardDesc: '',
      fullDesc: 'Explore the sacred heart of medieval Polonnaruwa, where the circular Vatadage, intricately carved guardstones, and ancient brick shrines stand remarkably preserved beneath shady trees.',
      duration: 'Half – full day',
      bestTime: 'May to September',
      image: 'assets/images/exp-culture.webp',
      highlights: ['Circular Polonnaruwa Vatadage relic house', 'Finely carved moonstones & guardstones', 'Optional cycling tour across the ancient city']
    },
    {
      id: 'sigiriya-rock-fortress',
      destination: 'Sigiriya',
      province: 'Central Province',
      title: 'Sigiriya Rock Fortress',
      type: 'Culture & Heritage',
      tagline: 'Rise Above History at the Lion Rock',
      cardDesc: '',
      fullDesc: 'Climb past ancient symmetrical water gardens, colourful rock frescoes, and the monumental Lion Paws terrace to reach King Kashyapa’s 5th-century sky palace with 360-degree jungle views.',
      duration: 'Half day',
      bestTime: 'January to April',
      image: 'assets/images/hero-sigiriya.webp',
      highlights: ['Early-morning climb avoiding midday heat', 'Ancient water gardens, frescoes & Mirror Wall', 'Panoramic summit ruins 200m above the jungle']
    },
    {
      id: 'natural-villus-wilpattu',
      destination: 'Wilpattu National Park',
      province: 'North Western Province',
      title: 'Natural Villus (Lakes)',
      type: 'Wildlife',
      tagline: 'Where Tranquil Waters Bring the Wilderness to Life',
      cardDesc: '',
      fullDesc: 'Embark on a private 4x4 safari through Sri Lanka’s largest national park, tracking elusive Sri Lankan leopards, sloth bears, spotted deer, and vibrant birdlife around tranquil sand-rimmed natural lakes.',
      duration: 'Half – full day',
      bestTime: 'May to early September',
      image: 'assets/images/dest-yala.webp',
      highlights: ['Private 4x4 safari with experienced tracker', 'Iconic sand-rimmed natural willu lakes', 'Prime habitat for leopards, sloth bears and elephants']
    },
    /* --- Official Sri Lanka Travel (srilanka.travel/what-to-do) Experiences --- */
    {
      id: 'sun-and-beach',
      official: true,
      destination: 'South and East Coast',
      province: 'Coastal Sri Lanka',
      title: 'Sun and Beach',
      type: 'Beaches',
      tagline: 'Pristine coastlines, golden sands and turquoise waters',
      cardDesc: 'Follow the calm season from Bentota, Mirissa, and Unawatuna to Nilaveli, Pasikudah, and Arugam Bay.',
      fullDesc: 'With two alternating monsoon seasons, Sri Lanka offers calm swimming beaches and warm Indian Ocean swells somewhere along its coast every month of the year.',
      duration: '2–5 days',
      bestTime: 'Year-round',
      image: 'assets/images/hero-beach.webp',
      highlights: ['South coast bays (Nov – Apr): Mirissa, Galle, Bentota', 'East coast coves (May – Sep): Trincomalee, Pasikudah', 'Boutique beachfront villas and sunset dining']
    },
    {
      id: 'sri-lankan-heritage',
      official: true,
      destination: 'Cultural Triangle',
      province: 'Central and North Central',
      title: 'Sri Lankan Heritage',
      type: 'Culture and Heritage',
      tagline: 'Ancient cities, majestic forts and rich history',
      cardDesc: 'Walk through 2,500 years of stupas, royal gardens, rock caves, and colonial sea ramparts.',
      fullDesc: 'Connect UNESCO ancient capitals like Anuradhapura, Polonnaruwa, and Sigiriya with Kandy’s royal shrines and Dutch-era Galle Fort in one seamless cultural journey.',
      duration: '3–5 days',
      bestTime: 'Year-round',
      image: 'assets/images/exp-culture.webp',
      highlights: ['Ancient kingdoms of Anuradhapura and Polonnaruwa', 'Sigiriya Lion Rock and Dambulla Cave Temple', 'Guided heritage walks in Kandy and Galle Fort']
    },
    {
      id: 'adventure-and-sports',
      official: true,
      destination: 'Highlands and Coast',
      province: 'Island-Wide',
      title: 'Adventure and Sports',
      type: 'Adventure',
      tagline: 'Thrilling experiences from white-water rafting to hiking',
      cardDesc: 'Trek Knuckles mountain ridges, surf east and south coast waves, or raft Kelani River rapids.',
      fullDesc: 'Swap quiet sightseeing for active days out — from dawn climbs up Adam’s Peak and Horton Plains to kitesurfing in Kalpitiya and white-water rafting in Kitulgala.',
      duration: 'Half – full day',
      bestTime: 'Jan – Apr / May – Sep',
      image: 'assets/images/service-adventure.webp',
      highlights: ['Knuckles Range, Ella Rock and Adam’s Peak treks', 'Kelani River rafting and canyoning in Kitulgala', 'Surfing, kitesurfing and reef snorkeling']
    },
    {
      id: 'scenic-railways',
      official: true,
      destination: 'Kandy to Ella',
      province: 'Central and Uva Highlands',
      title: 'Scenic Railways',
      type: 'Nature',
      tagline: 'Misty mountain tunnels, stone viaducts and emerald tea slopes',
      cardDesc: 'Ride one of the world’s most memorable highland train journeys past waterfalls and cloud forests.',
      fullDesc: 'Step aboard the highland railway from Kandy through Nanu Oya and Haputale to Ella, crossing the Nine Arch Bridge while your private driver meets you with your luggage at the station.',
      duration: '3–7 hours',
      bestTime: 'January to April',
      image: 'assets/images/hero-ella.webp',
      highlights: ['Reserved scenic train seats arranged in advance', 'Private driver handles luggage between stations', 'Iconic viaducts, tea valleys and misty mountain gaps']
    },
    {
      id: 'river-adventures',
      official: true,
      destination: 'Kitulgala and Bentota',
      province: 'Wet Zone and South Coast',
      title: 'River Adventures',
      type: 'Water Sports',
      tagline: 'Rainforest white-water rapids and tranquil mangrove safaris',
      cardDesc: 'Choose adrenaline on the Kelani River or a serene morning boat glide along Bentota and Madu rivers.',
      fullDesc: 'Explore Sri Lanka’s waterways — from Grade 2–3 rafting through Kitulgala’s lush rainforest gorge to peaceful mangrove estuary cruises spotting kingfishers and monitor lizards.',
      duration: '2–4 hours',
      bestTime: 'November to April',
      image: 'assets/images/service-beach.webp',
      highlights: ['Guided Kelani River white-water rafting', 'Calm Madu and Bentota River mangrove cruises', 'All safety equipment and local guides included']
    },
    {
      id: 'pilgrimage',
      official: true,
      destination: 'Sacred Trails',
      province: 'Island-Wide',
      title: 'Pilgrimage',
      type: 'Culture and Heritage',
      tagline: 'Sacred sites and spiritual journeys across living traditions',
      cardDesc: 'Experience Buddhist temples, Hindu kovils, mosques, churches, and the revered Ramayana trail.',
      fullDesc: 'Travel respectfully among Sri Lanka’s living places of worship — from the Sacred Tooth Relic in Kandy and Jaya Sri Maha Bodhi in Anuradhapura to Nallur Kovil and Adam’s Peak.',
      duration: '1–11 days',
      bestTime: 'Year-round',
      image: 'assets/images/dest-kandy.webp',
      highlights: ['Temple of the Tooth and Anuradhapura sacred tree', 'Respectful Ramayana heritage itineraries', 'Guidance on temple etiquette and ceremony timings']
    },
    {
      id: 'ayurveda',
      official: true,
      destination: 'Beruwala and Central Hills',
      province: 'Island-Wide',
      title: 'Ayurveda',
      type: 'Wellness',
      tagline: 'Ancient healing for body and mind',
      cardDesc: 'Unwind with authentic herbal therapies, doctor-guided retreats, and restorative natural oils.',
      fullDesc: 'Rooted in millennia of island tradition, Sri Lankan Ayurveda pairs personal consultations with herbal steam baths, warm oil massages, and balanced tropical cuisine in peaceful retreats.',
      duration: 'Half day – 7 days',
      bestTime: 'Year-round',
      image: 'assets/images/service-hotels.webp',
      highlights: ['Authentic herbal therapies and oil treatments', 'Certified Ayurveda retreat recommendations', 'Peaceful coastal and highland sanctuary stays']
    },
    {
      id: 'spa-and-wellness',
      official: true,
      destination: 'Coastal and Hill Retreats',
      province: 'Island-Wide',
      title: 'Spa and Wellness',
      type: 'Wellness',
      tagline: 'Rejuvenate at tranquil boutique wellness sanctuaries',
      cardDesc: 'Balance active island touring with sunrise yoga, sound healing, and serene spa afternoons.',
      fullDesc: 'Pause between heritage climbs and safaris with curated yoga pavilions, mineral hydrotherapy, and quiet garden spas tucked along the southern coast and misty central hills.',
      duration: '2 hours – full day',
      bestTime: 'Year-round',
      image: 'assets/images/dest-nuwara-eliya.webp',
      highlights: ['Boutique resort spas and private yoga sessions', 'Restorative recovery after hiking or safaris', 'Calm garden and oceanfront settings']
    },
    {
      id: 'eco-tourism',
      official: true,
      destination: 'Sinharaja and Knuckles',
      province: 'Protected Reserves',
      title: 'Eco Tourism',
      type: 'Nature',
      tagline: 'Sustainable travel through primary rainforests and lagoons',
      cardDesc: 'Walk with local naturalists in UNESCO biosphere reserves, bird sanctuaries, and village farms.',
      fullDesc: 'Experience Sri Lanka responsibly — supporting community-led village walks, conservation-minded eco-lodges, and guided wildlife outings that protect fragile island ecosystems.',
      duration: 'Half day – 2 days',
      bestTime: 'January to April',
      image: 'assets/images/dest-yala.webp',
      highlights: ['Sinharaja Rainforest and Knuckles eco-treks', 'Community-led village and organic farm visits', 'Responsible low-impact wildlife tracking']
    },
    {
      id: 'shopping',
      official: true,
      destination: 'Colombo, Kandy and Galle',
      province: 'Urban and Heritage Centres',
      title: 'Shopping',
      type: 'Culture and Heritage',
      tagline: 'Vibrant markets, contemporary boutiques and local treasures',
      cardDesc: 'Browse handloom textiles, design-led boutiques in Galle Fort, and bustling spice bazaars.',
      fullDesc: 'From Colombo’s contemporary fashion houses and Odel/Barefoot galleries to Kandy’s lively central market and Galle Fort’s independent ateliers, bring home authentic island craftsmanship.',
      duration: '2–4 hours',
      bestTime: 'Year-round',
      image: 'assets/images/service-transfers.webp',
      highlights: ['Curated stops with zero pressure commissions', 'Handloom textiles, art and Ceylon tea boutiques', 'Historic Pettah and Kandy market walks']
    },
    {
      id: 'night-life',
      official: true,
      destination: 'Colombo and South Coast',
      province: 'Western and Southern Coast',
      title: 'Night Life',
      type: 'Culture and Heritage',
      tagline: 'Festivals, live music and vibrant oceanfront evenings',
      cardDesc: 'Enjoy Colombo rooftop lounges, sunset beach bars in Mirissa and Hiriketiya, and cultural shows.',
      fullDesc: 'Unwind after sunset with ocean-breeze cocktails along the southern bays, live acoustic music in Weligama and Arugam Bay, or skyline lounges and fine dining in Colombo.',
      duration: 'Evening',
      bestTime: 'Year-round',
      image: 'assets/images/dest-mirissa.webp',
      highlights: ['Colombo rooftop bars and harbourfront dining', 'Laid-back beach sunsets in Mirissa and Hiriketiya', 'Traditional Kandyan cultural evening performances']
    },
    {
      id: 'buy-gemstone',
      official: true,
      destination: 'Ratnapura and Galle',
      province: 'Sabaragamuwa and South',
      title: 'Ceylon Gemstones',
      type: 'Culture and Heritage',
      tagline: 'Island of gems — blue sapphires and fine lapidary craft',
      cardDesc: 'Learn how authentic Ceylon sapphires are mined, cut, and certified with trusted local experts.',
      fullDesc: 'Discover Sri Lanka’s centuries-old gem heritage in Ratnapura’s river valleys and certified Galle boutiques, observing traditional cutting workshops and official gemological grading.',
      duration: '1–3 hours',
      bestTime: 'Year-round',
      image: 'assets/images/dest-galle.webp',
      highlights: ['Authentic Ceylon sapphire heritage tours', 'Traditional gem-cutting demonstrations', 'Guidance on certified, reputable gem dealers']
    },
    {
      id: 'dining',
      official: true,
      destination: 'Island-Wide',
      province: 'Culinary Sri Lanka',
      title: 'Dining and Local Cuisine',
      type: 'Culture and Heritage',
      tagline: 'Flavours of authentic Sri Lankan home cooking and coastal fare',
      cardDesc: 'Savour wood-fired curries, crispy hoppers, fresh lagoon crab, and fragrant spice-laden feasts.',
      fullDesc: 'Taste the island region by region — from Jaffna crab curry and Kandy rice-and-curry spreads to southern coastal seafood grills and hands-on village cooking classes.',
      duration: '1–3 hours',
      bestTime: 'Year-round',
      image: 'assets/images/exp-food.webp',
      highlights: ['Private home-hosted rice and curry experiences', 'Hoppers, kottu roti and coastal seafood dining', 'Optional hands-on spice and cooking workshops']
    },
    {
      id: 'tourist-shops',
      official: true,
      destination: 'Kandy, Galle and Colombo',
      province: 'Craft Centres',
      title: 'Tourist Shops and Crafts',
      type: 'Culture and Heritage',
      tagline: 'Curated souvenirs, batik, masks and handmade local crafts',
      cardDesc: 'Find hand-painted Ambalangoda masks, vibrant batik silks, brassware, and single-origin teas.',
      fullDesc: 'Visit authentic artisan studios crafting traditional wooden Raksha masks, hand-dyed batik fabrics, lacquered woodware, and finely packaged Ceylon teas direct from highland estates.',
      duration: '1–2 hours',
      bestTime: 'Year-round',
      image: 'assets/images/raksha-mask-gold.webp',
      highlights: ['Traditional Ambalangoda mask-carving workshops', 'Hand-painted batik and woven dumbara textiles', 'Direct-from-estate Ceylon tea tins and spices']
    },
    {
      id: 'spice-gardens',
      official: true,
      destination: 'Matale and Southern Coast',
      province: 'Central and Southern Sri Lanka',
      title: 'Spice Gardens',
      type: 'Wellness',
      tagline: 'Fragrant trails through cinnamon, cardamom and nutmeg',
      cardDesc: 'Walk shaded gardens learning how Ceylon’s famed spices are grown, harvested, and used.',
      fullDesc: 'Stroll beneath towering pepper vines, true Ceylon cinnamon trees, cloves, and vanilla orchids with knowledgeable growers sharing traditional culinary and herbal uses.',
      duration: '1–2 hours',
      bestTime: 'Year-round',
      image: 'assets/images/service-private-tours.webp',
      highlights: ['True Ceylon cinnamon peeling demonstrations', 'Guided walk among cardamom, clove and nutmeg', 'Relaxed stop along the Kandy–Sigiriya route']
    }
  ];

  const container = document.getElementById('exp-groups-container');
  const modal = document.getElementById('exp-modal');
  const modalClose = document.getElementById('exp-modal-close');
  const modalImg = document.getElementById('exp-modal-img');
  const modalMetaEyebrow = document.getElementById('exp-modal-eyebrow');
  const modalTitle = document.getElementById('exp-modal-title');
  const modalTagline = document.getElementById('exp-modal-tagline');
  const modalDesc = document.getElementById('exp-modal-desc');
  const modalDuration = document.getElementById('exp-modal-duration');
  const modalBestTime = document.getElementById('exp-modal-besttime');
  const modalHighlights = document.getElementById('exp-modal-highlights');
  const modalPlanLink = document.getElementById('exp-modal-plan');

  function renderGroups() {
    if (!container) return;
    const destExps = EXPERIENCES.filter((exp) => !exp.official);
    const officialExps = EXPERIENCES.filter((exp) => exp.official);

    const destHtml = destExps.map((exp) => `
      <div class="exp-group" id="${exp.id}">
        <div class="exp-group__header">
          <div>
            <div class="exp-group__province">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>${exp.province}</span>
            </div>
            <h2 class="exp-group__title">Things to do in ${exp.destination}</h2>
          </div>
          <a class="exp-group__guide" href="destinations.html">
            <span>${exp.destination} Travel Guide</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div class="exp-group__grid">
          <article class="exp-photo-card" data-exp-id="${exp.id}" tabindex="0" role="button" aria-label="View details for ${exp.title}">
            <img class="exp-photo-card__img" src="${exp.image}" alt="${exp.title} in ${exp.destination}, Sri Lanka" width="640" height="780" loading="lazy">
            <div class="exp-photo-card__scrim" aria-hidden="true"></div>

            <div class="exp-photo-card__top">
              <span class="exp-type-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                <span>${exp.type}</span>
              </span>
            </div>

            <div class="exp-photo-card__bottom">
              <h3 class="exp-photo-card__title">${exp.title}</h3>
              <p class="exp-photo-card__tagline">${exp.tagline}</p>
              ${exp.cardDesc ? `<p class="exp-photo-card__desc">${exp.cardDesc}</p>` : ''}
              <dl class="exp-photo-card__meta">
                <div>
                  <dt>Duration</dt>
                  <dd>${exp.duration}</dd>
                </div>
                <div>
                  <dt>Best Time</dt>
                  <dd>${exp.bestTime}</dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
      </div>
    `).join('');

    const officialHtml = `
      <div class="exp-group" id="official-experiences">
        <div class="exp-group__header">
          <div>
            <div class="exp-group__province">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
              <span>Official Sri Lanka Experiences</span>
            </div>
            <h2 class="exp-group__title">Every Way to Experience Sri Lanka</h2>
          </div>
          <a class="exp-group__guide" href="index.html#book-now">
            <span>Build a Custom Route</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div class="exp-group__grid">
          ${officialExps.map((exp) => `
            <article class="exp-photo-card" id="${exp.id}" data-exp-id="${exp.id}" tabindex="0" role="button" aria-label="View details for ${exp.title}">
              <img class="exp-photo-card__img" src="${exp.image}" alt="${exp.title} in Sri Lanka" width="640" height="780" loading="lazy">
              <div class="exp-photo-card__scrim" aria-hidden="true"></div>

              <div class="exp-photo-card__top">
                <span class="exp-type-pill">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                  <span>${exp.type}</span>
                </span>
              </div>

              <div class="exp-photo-card__bottom">
                <h3 class="exp-photo-card__title">${exp.title}</h3>
                <p class="exp-photo-card__tagline">${exp.tagline}</p>
                ${exp.cardDesc ? `<p class="exp-photo-card__desc">${exp.cardDesc}</p>` : ''}
                <dl class="exp-photo-card__meta">
                  <div>
                    <dt>Duration</dt>
                    <dd>${exp.duration}</dd>
                  </div>
                  <div>
                    <dt>Best Time</dt>
                    <dd>${exp.bestTime}</dd>
                  </div>
                </dl>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;

    container.innerHTML = destHtml + officialHtml;
  }

  function openModal(id) {
    const exp = EXPERIENCES.find((e) => e.id === id);
    if (!exp || !modal) return;
    if (modalImg) {
      modalImg.src = exp.image;
      modalImg.alt = `${exp.title} — ${exp.destination}`;
    }
    if (modalMetaEyebrow) modalMetaEyebrow.textContent = `${exp.destination} • ${exp.province} • ${exp.type}`;
    if (modalTitle) modalTitle.textContent = exp.title;
    if (modalTagline) modalTagline.textContent = exp.tagline;
    if (modalDesc) modalDesc.textContent = exp.fullDesc;
    if (modalDuration) modalDuration.textContent = exp.duration;
    if (modalBestTime) modalBestTime.textContent = exp.bestTime;
    if (modalHighlights) {
      modalHighlights.innerHTML = exp.highlights.map((h) => `<li>${h}</li>`).join('');
    }
    if (modalPlanLink) {
      modalPlanLink.href = 'index.html#book-now';
      modalPlanLink.textContent = `Include ${exp.destination} in My Route`;
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  if (container) {
    container.addEventListener('click', (e) => {
      const card = e.target.closest('.exp-photo-card');
      if (card) openModal(card.getAttribute('data-exp-id'));
    });
    container.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.exp-photo-card');
        if (card) {
          e.preventDefault();
          openModal(card.getAttribute('data-exp-id'));
        }
      }
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  renderGroups();
})();
