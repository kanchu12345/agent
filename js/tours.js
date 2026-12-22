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

  let filtered = tours.slice();
  if (rawCat && rawCat !== 'all') {
    filtered = filtered.filter((t) => {
      const cat = String(t.category || '').toLowerCase();
      const sl = String(t.slug || '').toLowerCase();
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

  if (!filtered.length) {
    gridEl.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:3rem;background:#fff;border-radius:1rem;border:1px dashed rgba(15,44,35,0.2);">No packages found for this category. <a href="tours.html" style="color:#9f7520;font-weight:700;">View all 46 tours &rarr;</a></div>';
    return;
  }

  gridEl.innerHTML = filtered.map((t) => {
    const routeText = (t.routeStops || []).map((s) => cleanAmp(typeof s === 'string' ? s : s.name)).join(' · ');
    return `
      <a class="tour-card" href="tour-package.html?slug=${encodeURIComponent(t.slug)}">
        <div class="tour-card__media">
          <img src="${t.heroImage}" alt="${cleanAmp(t.title)}" width="800" height="600" loading="lazy">
          <span class="tour-card__tag">${cleanAmp(t.duration)}</span>
        </div>
        <div class="tour-card__body">
          <span class="tour-card__cat">${cleanAmp(t.categoryLabel)}</span>
          <h2 class="tour-card__title">${cleanAmp(t.title)}</h2>
          <p class="tour-card__route">${routeText}</p>
          <div class="tour-card__footer">
            <span>${cleanAmp(t.bestSeason)}</span>
            <span class="tour-card__cta">View Itinerary &rarr;</span>
          </div>
        </div>
      </a>
    `;
  }).join('');
})();
