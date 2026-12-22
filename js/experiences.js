/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — What To Do (srilanka.travel style, no sub-links)
   ========================================================================== */

(() => {
  'use strict';

  const CATEGORY_LABELS = {
    all: 'All Experiences',
    nature: 'Nature & Wildlife',
    culture: 'Culture',
    beaches: 'Beaches',
    adventure: 'Adventure',
    wellness: 'Wellness'
  };

  const ITEMS = [
    /* Top Experiences (3 Signature Cards) */
    {
      id: 'sun-and-beach',
      section: 'experience',
      isSignature: true,
      isPopular: true,
      tag: 'Nature',
      title: 'Sun & Beach',
      description: 'Pristine coastlines, golden sands and turquoise waters.',
      categories: ['beaches'],
      duration: '1–5 Days',
      bestTime: 'Year-round (coast dependent)',
      image: 'assets/images/what-to-do/sun-and-beach.webp',
      highlights: ['South coast bays from Bentota to Mirissa', 'East coast calm waters at Pasikudah & Nilaveli', 'Whale watching, surfing & sunset cruises']
    },
    {
      id: 'sri-lankan-heritage',
      section: 'experience',
      isSignature: true,
      tag: 'Culture',
      title: 'Sri Lankan Heritage',
      description: 'Ancient cities, majestic forts and rich history.',
      categories: ['culture'],
      duration: '2–4 Days',
      bestTime: 'January to April',
      image: 'assets/images/what-to-do/sri-lankan-heritage.webp',
      highlights: ['UNESCO ancient capitals: Anuradhapura & Polonnaruwa', 'Sigiriya Lion Rock & Dambulla Cave Temple', 'Dutch-colonial Galle Fort ramparts']
    },
    {
      id: 'adventure-and-sports',
      section: 'experience',
      isSignature: true,
      tag: 'Adventure',
      title: 'Adventure & Sports',
      description: 'Thrilling experiences from white water rafting to hiking.',
      categories: ['adventure'],
      duration: '1–3 Days',
      bestTime: 'December to April',
      image: 'assets/images/what-to-do/adventure-and-sports.webp',
      highlights: ['White-water rafting in Kitulgala', 'Misty ridge hikes across Ella & Knuckles Range', 'Kitesurfing in Kalpitiya & surfing in Arugam Bay']
    },

    /* Activities (12 Experiences) */
    {
      id: 'things-to-see',
      section: 'experience',
      title: 'Things to See',
      description: 'Iconic landmarks and hidden gems.',
      categories: ['nature', 'culture', 'adventure'],
      duration: 'Half Day – Full Day',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/things-to-see.webp',
      highlights: ['Scenic hill-country train routes', 'Waterfalls, viewpoints & historic temples', 'Tailored private stops at your own pace']
    },
    {
      id: 'pilgrimage',
      section: 'experience',
      title: 'Pilgrimage',
      description: 'Sacred sites and spiritual journeys.',
      categories: ['culture'],
      duration: '1–3 Days',
      bestTime: 'December to May',
      image: 'assets/images/what-to-do/pilgrimage.webp',
      highlights: ['Temple of the Sacred Tooth Relic in Kandy', "Sunrise climb to Adam's Peak (Sri Pada)", 'Sacred shrines of Anuradhapura & Kataragama']
    },
    {
      id: 'ayurveda',
      section: 'experience',
      title: 'Ayurveda',
      description: 'Ancient healing for body and mind.',
      categories: ['wellness'],
      duration: '1–7 Days',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/ayurveda.webp',
      highlights: ['Traditional herbal therapies & doctor consultations', 'Tailored Panchakarma wellness retreats', 'Calm coastal and hillside sanctuary settings']
    },
    {
      id: 'spa-and-wellness',
      section: 'experience',
      title: 'Spa & Wellness',
      description: 'Rejuvenate at world-class wellness centres.',
      categories: ['wellness'],
      duration: '2 Hours – 3 Days',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/spa-and-wellness.webp',
      highlights: ['Boutique oceanfront & tea-estate spas', 'Yoga, meditation & sound healing sessions', 'Restorative Ceylon herbal oil rituals']
    },
    {
      id: 'eco-tourism',
      section: 'experience',
      title: 'Eco Tourism',
      description: 'Sustainable travel in paradise.',
      categories: ['nature', 'adventure'],
      duration: '1–3 Days',
      bestTime: 'December to April',
      image: 'assets/images/what-to-do/eco-tourism.webp',
      highlights: ['Rainforest walks in Sinharaja & Knuckles', 'Responsible wildlife safaris with local trackers', 'Community-led village & lagoon excursions']
    },
    {
      id: 'shopping',
      section: 'experience',
      title: 'Shopping',
      description: 'Markets, malls and local treasures.',
      categories: ['culture'],
      duration: 'Half Day',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/shopping.webp',
      highlights: ['Ceylon tea, spices & handloom textiles', 'Boutique shopping in Colombo & Galle Fort', 'Vibrant local markets & artisan studios']
    },
    {
      id: 'night-life',
      section: 'experience',
      title: 'Night Life',
      description: 'Festivals, fire and vibrant evenings.',
      categories: ['culture', 'beaches'],
      duration: 'Evening',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/night-life.webp',
      highlights: ['Sunset beach lounges along the south coast', 'Colombo rooftop dining & live music', 'Seasonal cultural processions & fire dances']
    },
    {
      id: 'buy-gemstone',
      section: 'experience',
      title: 'Buy Gemstone',
      description: 'Island of gems — sapphires and more.',
      categories: ['culture'],
      duration: '2–4 Hours',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/buy-gemstone.webp',
      highlights: ['Certified blue sapphires & Ratnapura gem heritage', 'Guided mine & lapidary workshop visits', 'Trusted jewellers with official certification']
    },
    {
      id: 'dining',
      section: 'experience',
      title: 'Dining',
      description: 'Flavours of authentic Sri Lankan cuisine.',
      categories: ['culture', 'beaches'],
      duration: '2–3 Hours',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/dining.webp',
      highlights: ['Traditional rice & curry spreads cooked fresh', 'Coastal seafood grills & Negombo lagoon crab', 'Private home-hosted cooking experiences']
    },
    {
      id: 'tourist-shops',
      section: 'experience',
      title: 'Tourist Shops',
      description: 'Curated souvenirs, batik and local crafts.',
      categories: ['culture'],
      duration: '1–2 Hours',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/tourist-shops.webp',
      highlights: ['Hand-painted batik silk & cotton wear', 'Carved wooden masks & brassware keepsakes', 'Small-batch artisanal Ceylon gifts']
    },
    {
      id: 'spice-gardens',
      section: 'experience',
      title: 'Spice Gardens',
      description: 'Fragrant trails through cinnamon and cardamom.',
      categories: ['nature', 'wellness'],
      duration: '1–2 Hours',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/spice-gardens.webp',
      highlights: ['True Ceylon cinnamon, cloves & vanilla vines', 'Guided walks showing culinary & herbal uses', 'Freshly blended curry powders & essential oils']
    },
    {
      id: 'eating-places',
      section: 'experience',
      title: 'Eating Places',
      description: 'Tourist friendly local eateries.',
      categories: ['culture', 'beaches'],
      duration: '1–2 Hours',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/eating-places.webp',
      highlights: ['Fresh hoppers, kottu & tropical fruit stalls', 'Clean, hand-picked highway & village cafés', 'Scenic hill-country tea room stops']
    },

    /* Suggested Itineraries (7 Items) */
    {
      id: 'suggested-itineraries',
      section: 'itinerary',
      title: 'Suggested Itineraries',
      description: 'Expertly crafted tour routes to explore the best of Sri Lanka.',
      categories: ['nature', 'culture', 'beaches', 'adventure', 'wellness'],
      duration: 'Custom Length',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/suggested-itineraries.webp',
      highlights: ['Flexible private routes tailored to your pace', 'Dedicated licensed chauffeur-guide throughout', 'Hand-picked stays from boutique to luxury']
    },
    {
      id: 'untamed-sri-lanka',
      section: 'itinerary',
      title: 'Untamed Sri Lanka',
      description: 'Kandy · Horton Plains · Sinharaja · Yala · Udawalawe',
      categories: ['nature', 'adventure'],
      days: '7–9 days',
      duration: '7–9 Days',
      bestTime: 'December to April',
      image: 'assets/images/what-to-do/untamed-sri-lanka.webp',
      highlights: ['Misty highland walks at Horton Plains', 'Primary rainforest birding in Sinharaja', 'Leopard & elephant safaris in Yala and Udawalawe']
    },
    {
      id: 'heritage-sri-lanka',
      section: 'itinerary',
      title: 'Heritage Sri Lanka',
      description: 'Sigiriya · Anuradhapura · Polonnaruwa · Kudumbigala',
      categories: ['culture'],
      days: '8 days',
      duration: '8 Days',
      bestTime: 'January to April',
      image: 'assets/images/what-to-do/heritage-sri-lanka.webp',
      highlights: ['Sunrise climb of Sigiriya Lion Rock', 'Ancient royal cities of Anuradhapura & Polonnaruwa', 'Quiet forest monastery retreat at Kudumbigala']
    },
    {
      id: 'pristine-sri-lanka',
      section: 'itinerary',
      title: 'Pristine Sri Lanka',
      description: 'Negombo · Kalpitiya · Hikkaduwa · Mirissa',
      categories: ['beaches', 'adventure'],
      days: '8 days',
      duration: '8 Days',
      bestTime: 'November to April',
      image: 'assets/images/what-to-do/pristine-sri-lanka.webp',
      highlights: ['Golden lagoon sunsets in Negombo', 'Dolphin watching & sandbars in Kalpitiya', 'Coral reefs and whale watching along the south coast']
    },
    {
      id: 'rejuvenating-sri-lanka',
      section: 'itinerary',
      title: 'Rejuvenating Sri Lanka',
      description: 'Beruwala · Kandy · Dambulla · Sigiriya',
      categories: ['wellness'],
      duration: '6–8 Days',
      bestTime: 'Year-round',
      image: 'assets/images/what-to-do/rejuvenating-sri-lanka.webp',
      highlights: ['Coastal Ayurveda wellness stays in Beruwala', 'Serene cultural temples in Kandy & Dambulla', 'Unrushed pacing surrounded by tropical nature']
    },
    {
      id: 'romantic-sri-lanka',
      section: 'itinerary',
      title: 'Romantic Sri Lanka',
      description: "Kitulgala · Adam's Peak · Haputale · Horton Plains",
      categories: ['nature', 'adventure'],
      duration: '6–8 Days',
      bestTime: 'December to May',
      image: 'assets/images/what-to-do/romantic-sri-lanka.webp',
      highlights: ['Riverside boutique escapes in Kitulgala', "Private sunrise viewpoints across Adam's Peak & Haputale", 'Intimate hillside stays above the clouds']
    },
    {
      id: 'northern-sri-lanka',
      section: 'itinerary',
      title: 'Northern Sri Lanka',
      description: 'Kalpitiya · Wilpattu · Anuradhapura · Jaffna',
      categories: ['culture', 'beaches'],
      duration: '7–9 Days',
      bestTime: 'February to September',
      image: 'assets/images/what-to-do/northern-sri-lanka.webp',
      highlights: ['Wilderness jeep safari in Wilpattu National Park', 'Ancient Buddhist heritage of Anuradhapura', 'Vibrant northern temples, islands & Jaffna cuisine']
    }
  ];

  const app = document.getElementById('wtd-app');
  const modal = document.getElementById('exp-modal');
  const modalClose = document.getElementById('exp-modal-close');
  const modalImg = document.getElementById('exp-modal-img');
  const modalEyebrow = document.getElementById('exp-modal-eyebrow');
  const modalTitle = document.getElementById('exp-modal-title');
  const modalTagline = document.getElementById('exp-modal-tagline');
  const modalDesc = document.getElementById('exp-modal-desc');
  const modalDuration = document.getElementById('exp-modal-duration');
  const modalBestTime = document.getElementById('exp-modal-besttime');
  const modalHighlights = document.getElementById('exp-modal-highlights');
  const modalPlan = document.getElementById('exp-modal-plan');

  let activeTab = 'experience';
  let activeCategory = 'all';

  function formatCats(cats) {
    return cats.map((c) => CATEGORY_LABELS[c] || c).join(' · ');
  }

  function render() {
    if (!app) return;

    const topItems = ITEMS.filter((i) => i.section === 'experience' && i.isSignature);
    const pool = ITEMS.filter((i) =>
      activeTab === 'experience'
        ? i.section === 'experience' && !i.isSignature
        : i.section === 'itinerary'
    );
    const filtered = activeCategory === 'all'
      ? pool
      : pool.filter((i) => i.categories.includes(activeCategory));

    const sectionEyebrow = activeTab === 'experience' ? 'More to discover' : 'Plan your journey';
    const sectionTitle = activeTab === 'experience' ? 'Every kind of journey' : 'Suggested Itineraries';
    const countText = activeTab === 'experience'
      ? `${filtered.length} ${filtered.length === 1 ? 'experience' : 'experiences'}`
      : `${filtered.length} ${filtered.length === 1 ? 'itinerary' : 'itineraries'}`;

    app.innerHTML = `
      <div class="wtd-section-head">
        <div>
          <span class="wtd-eyebrow">Top experiences</span>
          <h2 class="wtd-heading">What everyone comes to Sri Lanka for</h2>
        </div>
        <span class="wtd-count">3 signature experiences</span>
      </div>

      <div class="wtd-top-grid">
        ${topItems.map((item) => `
          <article class="wtd-sig-card" data-wtd-id="${item.id}" tabindex="0" role="button" aria-label="Explore ${item.title}">
            <img src="${item.image}" alt="${item.title}" width="1000" height="750" loading="lazy">
            <div class="wtd-sig-card__scrim" aria-hidden="true"></div>
            <div class="wtd-sig-card__badges">
              ${item.isPopular ? '<span class="wtd-badge wtd-badge--popular">&#9733; Most popular</span>' : ''}
              ${item.tag ? `<span class="wtd-badge">${item.tag}</span>` : ''}
            </div>
            <div class="wtd-sig-card__body">
              <h3 class="wtd-sig-card__title">${item.title}</h3>
              <p class="wtd-sig-card__desc">${item.description}</p>
            </div>
          </article>
        `).join('')}
      </div>

      <div class="wtd-controls">
        <div class="wtd-controls__row">
          <div class="wtd-tabs" role="tablist" aria-label="Browse by">
            <button type="button" class="wtd-tab${activeTab === 'experience' ? ' is-active' : ''}" data-wtd-tab="experience" role="tab" aria-selected="${activeTab === 'experience'}">Activities</button>
            <button type="button" class="wtd-tab${activeTab === 'itinerary' ? ' is-active' : ''}" data-wtd-tab="itinerary" role="tab" aria-selected="${activeTab === 'itinerary'}">Itineraries</button>
          </div>
          <span class="wtd-count" aria-live="polite">${countText}</span>
        </div>

        <div class="wtd-filters" role="group" aria-label="Filter experiences">
          ${Object.entries(CATEGORY_LABELS).map(([key, label]) => `
            <button type="button" class="wtd-filter-btn${activeCategory === key ? ' is-active' : ''}" data-wtd-cat="${key}" aria-pressed="${activeCategory === key}">${label}</button>
          `).join('')}
        </div>
      </div>

      <div class="wtd-section-head">
        <div>
          <span class="wtd-eyebrow">${sectionEyebrow}</span>
          <h2 class="wtd-heading">${sectionTitle}</h2>
        </div>
      </div>

      <div class="wtd-grid">
        ${filtered.length ? filtered.map((item) => `
          <article class="wtd-card" data-wtd-id="${item.id}" tabindex="0" role="button" aria-label="Explore ${item.title}">
            <div class="wtd-card__media">
              <img src="${item.image}" alt="${item.title}" width="1000" height="750" loading="lazy">
              ${item.days ? `<span class="wtd-card__days">${item.days}</span>` : ''}
            </div>
            <div class="wtd-card__body">
              <span class="wtd-card__cats">${formatCats(item.categories)}</span>
              <h3 class="wtd-card__title">${item.title}</h3>
              <p class="wtd-card__desc">${item.description}</p>
              <span class="wtd-card__cta">View details <span aria-hidden="true">&rarr;</span></span>
            </div>
          </article>
        `).join('') : '<div class="wtd-empty">No items match this filter yet. Choose another theme to explore more of Sri Lanka.</div>'}
      </div>
    `;
  }

  function openModal(id) {
    const item = ITEMS.find((i) => i.id === id);
    if (!item || !modal) return;
    if (modalImg) {
      modalImg.src = item.image;
      modalImg.alt = item.title;
    }
    if (modalEyebrow) modalEyebrow.textContent = formatCats(item.categories);
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalTagline) modalTagline.textContent = item.section === 'itinerary' ? 'Suggested Route' : 'Curated Experience';
    if (modalDesc) modalDesc.textContent = item.description;
    if (modalDuration) modalDuration.textContent = item.duration || 'Flexible';
    if (modalBestTime) modalBestTime.textContent = item.bestTime || 'Year-round';
    if (modalHighlights) {
      modalHighlights.innerHTML = (item.highlights || []).map((h) => `<li>${h}</li>`).join('');
    }
    if (modalPlan) {
      modalPlan.href = 'index.html#book-now';
      modalPlan.textContent = `Plan ${item.title}`;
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

  if (app) {
    app.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-wtd-tab]');
      if (tabBtn) {
        activeTab = tabBtn.getAttribute('data-wtd-tab') || 'experience';
        render();
        return;
      }
      const catBtn = e.target.closest('[data-wtd-cat]');
      if (catBtn) {
        activeCategory = catBtn.getAttribute('data-wtd-cat') || 'all';
        render();
        return;
      }
      const card = e.target.closest('[data-wtd-id]');
      if (card) {
        openModal(card.getAttribute('data-wtd-id'));
      }
    });

    app.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-wtd-id]');
        if (card) {
          e.preventDefault();
          openModal(card.getAttribute('data-wtd-id'));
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

  render();
})();
