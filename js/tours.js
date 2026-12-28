/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Tours Hub Page Renderer (tours.html)
   Bulletproof rendering for All Tours, Day Tours, Round Tours & Ramayana Tours
   ========================================================================== */

(() => {
  'use strict';

  const tours = window.CV_TOURS || [];
  const params = new URLSearchParams(window.location.search);
  const rawCat = (params.get('category') || '').toLowerCase().trim();
  const rawType = (params.get('type') || '').toLowerCase().trim();

  const gridEl = document.getElementById('tours-grid');
  if (!gridEl) return;

  const cleanAmp = (s) => String(s || '').replace(/\s+&\s+/g, ' and ');

  const CATEGORY_ALIAS_MAP = {
    'beach-wildlife': ['beach', 'wildlife'],
    'cultural-ramayana': ['cultural', 'ramayana'],
    'day-tours': ['colombo-day', 'kandy-day'],
    'round-tours': ['honeymoon', 'budget', 'ramayana', 'cultural', 'east-coast', 'beach', 'wildlife', 'sightseeing']
  };

  let filtered = tours.slice();
  if (rawCat && rawCat !== 'all') {
    const aliasCats = CATEGORY_ALIAS_MAP[rawCat];
    filtered = filtered.filter((t) => {
      const cat = String(t.category || '').toLowerCase();
      const sl = String(t.slug || '').toLowerCase();
      if (aliasCats) return aliasCats.includes(cat);
      return cat === rawCat || cat.includes(rawCat) || sl.includes(rawCat);
    });
  } else if (rawType === 'day' || rawType === 'round') {
    filtered = filtered.filter((t) => t.type === rawType);
  }

  // Update sunlit Polaroid hero dynamically when viewing Ramayana / Day / Round
  const eyebrowEl = document.querySelector('.sl-hero__eyebrow');
  const displayEl = document.querySelector('.sl-hero__display');
  const descEl = document.querySelector('.sl-hero__desc');

  if (rawCat.includes('ramayana')) {
    document.title = 'Ramayana Trail Tours | Ceylon Voyage Sri Lanka';
    if (eyebrowEl) eyebrowEl.textContent = 'Sacred Ramayana Trail';
    if (displayEl) displayEl.innerHTML = '<span>Sacred</span><span>Ramayana</span><span>Tours</span>';
    if (descEl) descEl.textContent = 'Journey across Sri Lanka’s revered Ramayana heritage shrines — Munneswaram, Manavari, Ramboda, Seetha Amman, Ashok Vatika, and Koneswaram.';
  } else if (rawType === 'day') {
    document.title = 'Sri Lanka Day Tours | Ceylon Voyage Sri Lanka';
    if (eyebrowEl) eyebrowEl.textContent = 'Private Day Trips';
    if (displayEl) displayEl.innerHTML = '<span>Explore</span><span>Sri Lanka</span><span>Day Tours</span>';
    if (descEl) descEl.textContent = 'Unforgettable single-day private journeys from Colombo and Kandy with a dedicated AC vehicle and licensed local chauffeur-guide.';
  } else if (rawType === 'round') {
    document.title = 'Sri Lanka Round Tours | Ceylon Voyage Sri Lanka';
    if (eyebrowEl) eyebrowEl.textContent = 'Multi-Day Private Loops';
    if (displayEl) displayEl.innerHTML = '<span>Journeys</span><span>Across The</span><span>Island</span>';
    if (descEl) descEl.textContent = 'Tailor-made 3 to 18-day Sri Lanka itineraries blending heritage, misty tea hills, wildlife safaris, and golden beaches.';
  }

  // Render Left-Aligned Topic/Sub-Topic Overview + Right-Aligned Parallel Blurred Sri Lanka Scenes
  const TOPIC_VISUALS = {
    day: ['assets/images/sltda/colombo.webp', 'assets/images/tours/kandy-temple-of-tooth.webp'],
    round: ['assets/images/tours/nine-arch-bridge-train.webp', 'assets/images/tours/sigiriya-pidurangala-view.webp'],
    cultural: ['assets/images/tours-lotus/cultural/sigiriya-1.webp', 'assets/images/tours-lotus/cultural/dambulla-cave-temple-2.webp'],
    'buddhist-heritage': ['assets/images/tours-lotus/buddhist-heritage/ruwanwelisaya-2.webp', 'assets/images/tours-lotus/buddhist-heritage/temple-of-the-tooth-4.webp'],
    wildlife: ['assets/images/tours-lotus/wildlife/yala-leopard-1.webp', 'assets/images/tours-lotus/wildlife/minneriya-elephant-gathering-2.webp'],
    beach: ['assets/images/tours-lotus/beach/mirissa-1.webp', 'assets/images/tours-lotus/beach/pasikudah-5.webp'],
    'hill-country': ['assets/images/tours-lotus/hill-country/nine-arches-bridge-1.webp', 'assets/images/tours-lotus/hill-country/nuwara-eliya-tea-2.webp'],
    ayurvedic: ['assets/images/tours-lotus/ayurveda/herbal-treatment-1.webp', 'assets/images/tours-lotus/ayurveda/sri-lanka-yoga-3.webp'],
    honeymoon: ['assets/images/tours-lotus/honeymoon/seaside-villa-1.webp', 'assets/images/tours-lotus/honeymoon/mirissa-sunset-2.webp'],
    family: ['assets/images/tours-lotus/family/scenic-train-ride-2.webp', 'assets/images/tours-lotus/family/kosgoda-turtle-hatchery-1.webp'],
    adventure: ['assets/images/tours-lotus/adventure/kitulgala-rafting-1.webp', 'assets/images/tours-lotus/adventure/knuckles-trek-4.webp'],
    golf: ['assets/images/tours-lotus/golf/ceylon-championship-golf-1.webp', 'assets/images/tours-lotus/hill-country/nuwara-eliya-tea-2.webp'],
    ramayana: ['assets/images/tours-lotus/ramayana/seetha-amman-temple-1.webp', 'assets/images/tours-lotus/ramayana/ravana-falls-2.webp'],
    'east-coast': ['assets/images/tours-lotus/beach/pasikudah-5.webp', 'assets/images/tours-lotus/beach/nilaveli-6.webp'],
    all: ['assets/images/tours/nine-arch-bridge-train.webp', 'assets/images/tours/galle-dutch-fort-lighthouse.webp']
  };

  const TOPIC_LINKS = [
    { label: 'All Tours (29)', href: 'tours.html', active: !rawCat && !rawType },
    { label: 'Cultural Heritage', href: 'tours.html?category=cultural', active: rawCat === 'cultural' },
    { label: 'Buddhist Heritage', href: 'tours.html?category=buddhist-heritage', active: rawCat === 'buddhist-heritage' },
    { label: 'Wildlife Safaris', href: 'tours.html?category=wildlife', active: rawCat === 'wildlife' },
    { label: 'Pristine Beaches', href: 'tours.html?category=beach', active: rawCat === 'beach' },
    { label: 'Hill Country and Tea', href: 'tours.html?category=hill-country', active: rawCat === 'hill-country' },
    { label: 'Ayurvedic Healing', href: 'tours.html?category=ayurvedic', active: rawCat === 'ayurvedic' },
    { label: 'Honeymoon Romance', href: 'tours.html?category=honeymoon', active: rawCat === 'honeymoon' },
    { label: 'Family Discovery', href: 'tours.html?category=family', active: rawCat === 'family' },
    { label: 'Active Adventure', href: 'tours.html?category=adventure', active: rawCat === 'adventure' },
    { label: 'Championship Golf', href: 'tours.html?category=golf', active: rawCat === 'golf' },
    { label: 'Ramayana Trail', href: 'tours.html?category=ramayana', active: rawCat === 'ramayana' },
    { label: 'Custom Inquiry', href: 'inquiry.html', active: false }
  ];

  const topicEyebrowEl = document.getElementById('topic-eyebrow');
  const topicHeadingEl = document.getElementById('topic-heading');
  const topicLeadEl = document.getElementById('topic-lead');
  const topicPillsEl = document.getElementById('topic-sub-pills');
  const topicVisualEl = document.getElementById('topic-parallel-visual');

  if (topicPillsEl) {
    topicPillsEl.innerHTML = TOPIC_LINKS.map((item) =>
      `<a class="topic-sub-pill${item.active ? ' is-active' : ''}" href="${item.href}">${item.label}</a>`
    ).join('');
  }

  if (topicEyebrowEl && topicHeadingEl && topicLeadEl) {
    if (rawCat.includes('ramayana')) {
      topicEyebrowEl.textContent = 'SACRED RAMAYANA TRAIL · 4 ROUTES';
      topicHeadingEl.textContent = 'Ramayana Heritage Tours';
      topicLeadEl.textContent = 'Private chauffeur-guided journeys across Munneswaram, Manavari, Ramboda Hanuman Temple, Seetha Amman, and Koneswaram.';
    } else if (rawType === 'day' || rawCat.includes('-day')) {
      topicEyebrowEl.textContent = `PRIVATE DAY TOURS · ${filtered.length} ROUTES`;
      topicHeadingEl.textContent = rawCat === 'kandy-day' ? 'Kandy Day Tours' : (rawCat === 'colombo-day' ? 'Colombo Day Tours' : 'Sri Lanka Day Tours');
      topicLeadEl.textContent = 'Single-day private departures with licensed chauffeur-guides — explore ancient citadels, tea hills, or coastal forts at your own rhythm.';
    } else if (rawCat || rawType === 'round') {
      const activeMeta = TOPIC_LINKS.find((l) => l.active);
      topicEyebrowEl.textContent = `PRIVATE ROUND TOURS · ${filtered.length} ROUTES`;
      topicHeadingEl.textContent = activeMeta ? activeMeta.label : 'Sri Lanka Round Tours';
      topicLeadEl.textContent = 'Multi-day bespoke loops pairing UNESCO heritage, misty tea estates, wildlife safaris, and calm golden bays.';
    }
  }

  if (topicVisualEl) {
    const key = rawCat.includes('ramayana')
      ? 'ramayana'
      : (rawType === 'day' || rawCat.includes('-day'))
        ? 'day'
        : (TOPIC_VISUALS[rawCat] ? rawCat : (rawType === 'round' ? 'round' : 'all'));
    const imgs = TOPIC_VISUALS[key] || TOPIC_VISUALS.all;
    topicVisualEl.innerHTML = `
      <figure class="cv-parallax-frame" data-parallax-speed="0.06">
        <img class="cv-parallax-frame__img" src="${imgs[0]}" alt="" loading="lazy">
      </figure>
      <figure class="cv-parallax-frame cv-parallax-frame--offset" data-parallax-speed="-0.06">
        <img class="cv-parallax-frame__img" src="${imgs[1]}" alt="" loading="lazy">
      </figure>
    `;

    if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frames = Array.from(topicVisualEl.querySelectorAll('.cv-parallax-frame'));
      let ticking = false;
      const updateParallax = () => {
        ticking = false;
        const vh = window.innerHeight || 800;
        frames.forEach((f) => {
          const r = f.getBoundingClientRect();
          const sp = Number(f.getAttribute('data-parallax-speed') || '0.06');
          const shift = Math.max(-28, Math.min(28, ((r.top + r.height * 0.5) - vh * 0.5) * sp));
          f.style.setProperty('--cv-parallax-y', `${shift.toFixed(1)}px`);
        });
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      };
      updateParallax();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
    }
  }

  if (!filtered.length) {
    gridEl.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:3rem;background:#fff;border-radius:1rem;border:1px dashed rgba(15,44,35,0.2);">No packages found for this category. <a href="tours.html" style="color:#9f7520;font-weight:700;">View all 46 tours &rarr;</a></div>';
    return;
  }

  gridEl.innerHTML = filtered.map((t) => {
    const routeText = (t.routeStops || []).map((s) => cleanAmp(typeof s === 'string' ? s : s.name)).join(' · ');
    const bullets = (t.highlights || []).slice(0, 3);
    const pkgUrl = `tour-package.html?slug=${encodeURIComponent(t.slug)}`;
    const inqUrl = `inquiry.html?tour=${encodeURIComponent(cleanAmp(t.title))}`;
    return `
      <article class="tour-card">
        <a class="tour-card__media" href="${pkgUrl}" aria-label="View ${cleanAmp(t.title)}">
          <img src="${t.heroImage}" alt="${cleanAmp(t.title)}" width="800" height="600" loading="lazy">
          <span class="tour-card__tag">${cleanAmp(t.duration)}</span>
        </a>
        <div class="tour-card__body">
          <span class="tour-card__cat">${cleanAmp(t.categoryLabel)}</span>
          <h2 class="tour-card__title"><a href="${pkgUrl}" style="color:inherit;text-decoration:none;">${cleanAmp(t.title)}</a></h2>
          <p class="tour-card__route">${routeText}</p>
          ${bullets.length ? `<ul class="tour-card__bullets">${bullets.map((b) => `<li>&#10003; ${cleanAmp(b)}</li>`).join('')}</ul>` : ''}
          <div class="tour-card__perks" aria-label="Included highlights">
            <span>Private AC</span>
            <span>Chauffeur-Guide</span>
            <span>Customisable</span>
          </div>
          <div class="tour-card__footer tour-card__footer--dual">
            <a class="tour-card__cta" href="${pkgUrl}">View Full Itinerary &rarr;</a>
            <a class="tour-card__inquire" href="${inqUrl}">Inquire</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
})();
