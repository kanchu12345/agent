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
      highlights: ['Private 4x4 safari with experienced tracker', 'Iconic sand-rimmed natural willu lakes', 'Prime habitat for leopards, sloth bears & elephants']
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
    container.innerHTML = EXPERIENCES.map((exp) => `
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
