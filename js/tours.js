/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Tours Hub Page Logic (tours.html)
   ========================================================================== */

(() => {
  'use strict';

  const tours = window.CV_TOURS || [];
  const categories = window.CV_TOUR_CATEGORIES || [];

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'all';
  let activeType = params.get('type') || 'all';
  let searchQuery = '';

  const pillsEl = document.getElementById('tours-pills');
  const searchEl = document.getElementById('tours-search');
  const countEl = document.getElementById('tours-count');
  const gridEl = document.getElementById('tours-grid');
  const heroTitleEl = document.getElementById('tours-hero-title');
  const heroSubEl = document.getElementById('tours-hero-subtitle');
  const breadcrumbCurrent = document.getElementById('tours-breadcrumb-current');

  function updateHero() {
    const cat = categories.find((c) => c.id === activeCategory);
    if (cat && cat.id !== 'all') {
      if (heroTitleEl) heroTitleEl.textContent = cat.label;
      if (heroSubEl) heroSubEl.textContent = `Private, chauffeur-guided ${cat.label.toLowerCase()} across Sri Lanka — open any package below to view the full day-by-day itinerary and request a custom quote.`;
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = cat.label;
    } else if (activeType === 'day') {
      if (heroTitleEl) heroTitleEl.textContent = 'Sri Lanka Day Tours';
      if (heroSubEl) heroSubEl.textContent = 'Explore ancient cities, misty tea hills, wildlife parks, and coastal forts in a single relaxed day with your private AC vehicle and local guide.';
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Day Tours';
    } else if (activeType === 'round') {
      if (heroTitleEl) heroTitleEl.textContent = 'Sri Lanka Round Tours';
      if (heroSubEl) heroSubEl.textContent = '3 to 18-day tailor-made Sri Lanka itineraries covering heritage, honeymoon escapes, East Coast beaches, wildlife safaris, and island-wide sightseeing.';
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Round Tours';
    } else {
      if (heroTitleEl) heroTitleEl.textContent = 'Sri Lanka Tour Packages';
      if (heroSubEl) heroSubEl.textContent = 'Browse all 46 private day tours and multi-day round tours. Open any package for its full itinerary, route stops, inclusions, and instant WhatsApp quote.';
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Tours';
    }
  }

  function renderPills() {
    if (!pillsEl) return;
    pillsEl.innerHTML = categories.map((c) => {
      const count = c.id === 'all' ? tours.length : tours.filter((t) => t.category === c.id).length;
      const active = activeCategory === c.id && (c.id !== 'all' || activeType === 'all');
      return `<button type="button" class="tours-pill${active ? ' is-active' : ''}" data-cat="${c.id}">${c.label} (${count})</button>`;
    }).join('');
  }

  function renderGrid() {
    if (!gridEl) return;
    let filtered = tours.slice();
    if (activeCategory !== 'all') {
      filtered = filtered.filter((t) => t.category === activeCategory);
    } else if (activeType === 'day' || activeType === 'round') {
      filtered = filtered.filter((t) => t.type === activeType);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((t) =>
        t.title.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.routeStops.some((s) => s.name.toLowerCase().includes(q))
      );
    }

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${tours.length} Packages`;
    }

    if (!filtered.length) {
      gridEl.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:3rem;background:#fff;border-radius:1rem;border:1px dashed rgba(15,44,35,0.2);">No packages match your search. Try another category or clear your search term.</div>';
      return;
    }

    gridEl.innerHTML = filtered.map((t) => {
      const routeText = t.routeStops.map((s) => s.name).join(' · ');
      return `
        <a class="tour-card" href="tour-package.html?slug=${encodeURIComponent(t.slug)}">
          <div class="tour-card__media">
            <img src="${t.heroImage}" alt="${t.title}" width="800" height="600" loading="lazy">
            <span class="tour-card__tag">${t.duration}</span>
          </div>
          <div class="tour-card__body">
            <span class="tour-card__cat">${t.categoryLabel}</span>
            <h2 class="tour-card__title">${t.title}</h2>
            <p class="tour-card__route">${routeText}</p>
            <div class="tour-card__footer">
              <span>${t.bestSeason}</span>
              <span class="tour-card__cta">View Itinerary &rarr;</span>
            </div>
          </div>
        </a>
      `;
    }).join('');
  }

  if (pillsEl) {
    pillsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-cat') || 'all';
      activeType = 'all';
      updateHero();
      renderPills();
      renderGrid();
    });
  }

  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderGrid();
    });
  }

  updateHero();
  renderPills();
  renderGrid();
})();
