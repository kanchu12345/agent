/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Dedicated Tour Package Page Logic
   ========================================================================== */

(() => {
  'use strict';

  const tours = window.CV_TOURS || [];
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || '';
  const pkg = tours.find((t) => t.slug === slug) || tours[0];

  if (!pkg) return;

  document.title = `${pkg.title} | Ceylon Voyage Sri Lanka`;

  const setTxt = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  const heroImg = document.getElementById('pkg-hero-img');
  if (heroImg) {
    heroImg.src = pkg.heroImage;
    heroImg.alt = pkg.title;
  }

  setTxt('pkg-breadcrumb-cat', pkg.categoryLabel);
  const catLink = document.getElementById('pkg-breadcrumb-cat');
  if (catLink) catLink.href = `tours.html?category=${encodeURIComponent(pkg.category)}`;
  setTxt('pkg-breadcrumb-title', pkg.title);

  setTxt('pkg-badge-cat', pkg.categoryLabel);
  setTxt('pkg-badge-duration', pkg.duration);
  setTxt('pkg-title', pkg.title);
  setTxt('pkg-summary', pkg.summary);
  setTxt('pkg-mobile-label', `${pkg.title} · ${pkg.duration}`);

  const routeStrip = document.getElementById('pkg-route-strip');
  if (routeStrip) {
    routeStrip.innerHTML = pkg.routeStops
      .map((s) => `<span>${s.name}</span>`)
      .join('<span class="sep" aria-hidden="true">&rarr;</span>');
  }

  setTxt('pkg-glance-duration', pkg.duration);
  setTxt('pkg-glance-start', pkg.startEnd);
  setTxt('pkg-glance-season', pkg.bestSeason);
  setTxt('pkg-glance-pace', pkg.pace);

  setTxt('pkg-overview-text', pkg.summary);

  const highlightsEl = document.getElementById('pkg-highlights');
  if (highlightsEl) {
    highlightsEl.innerHTML = pkg.highlights.map((h) => `<li>${h}</li>`).join('');
  }

  const timelineEl = document.getElementById('pkg-timeline');
  if (timelineEl) {
    timelineEl.innerHTML = pkg.itinerary.map((step, i) => `
      <div class="pkg-day${i === 0 ? ' is-open' : ''}">
        <button type="button" class="pkg-day__trigger" aria-expanded="${i === 0}">
          <span class="pkg-day__left">
            <span class="pkg-day__badge">${step.day}</span>
            <span class="pkg-day__title">${step.title}</span>
          </span>
          <span class="pkg-day__drive">${step.drive}</span>
        </button>
        <div class="pkg-day__body">${step.desc}</div>
      </div>
    `).join('');

    timelineEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.pkg-day__trigger');
      if (!btn) return;
      const item = btn.closest('.pkg-day');
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const stopsEl = document.getElementById('pkg-stops');
  if (stopsEl) {
    stopsEl.innerHTML = pkg.routeStops.map((s) => `
      <a class="pkg-stop-link" href="destinations.html">
        <span>&#9679;</span>
        <span>${s.name}</span>
      </a>
    `).join('');
  }

  /* Included / Not Included Tabs */
  let activeIncTab = 'yes';
  const incList = document.getElementById('pkg-inc-list');
  const incTabs = document.getElementById('pkg-inc-tabs');

  function renderInc() {
    if (!incList) return;
    const arr = activeIncTab === 'yes' ? pkg.included : pkg.notIncluded;
    incList.className = `pkg-inc-list ${activeIncTab === 'yes' ? 'pkg-inc-list--yes' : 'pkg-inc-list--no'}`;
    incList.innerHTML = arr.map((item) => `<li>${item}</li>`).join('');
  }

  if (incTabs) {
    incTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-inc]');
      if (!btn) return;
      activeIncTab = btn.getAttribute('data-inc') || 'yes';
      incTabs.querySelectorAll('.pkg-inc-tab').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderInc();
    });
  }
  renderInc();

  /* Hotel Comfort Tier selector -> updates quote message */
  let selectedTier = '4-Star Boutique';
  const tierWrap = document.getElementById('pkg-tiers');
  const quoteBtn = document.getElementById('pkg-quote-btn');
  const waBtn = document.getElementById('pkg-wa-btn');
  const mobileBtn = document.getElementById('pkg-mobile-btn');

  function updateQuoteLinks() {
    const href = `index.html#book-now`;
    if (quoteBtn) quoteBtn.href = href;
    if (waBtn) waBtn.href = href;
    if (mobileBtn) mobileBtn.href = href;
  }

  if (tierWrap) {
    tierWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tier]');
      if (!btn) return;
      selectedTier = btn.getAttribute('data-tier') || '4-Star Boutique';
      tierWrap.querySelectorAll('.pkg-tier-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      updateQuoteLinks();
    });
  }
  updateQuoteLinks();

  /* Related Packages (same category first, fallback same type) */
  const relatedEl = document.getElementById('pkg-related-grid');
  if (relatedEl) {
    let related = tours.filter((t) => t.slug !== pkg.slug && t.category === pkg.category);
    if (related.length < 3) {
      const extra = tours.filter((t) => t.slug !== pkg.slug && t.category !== pkg.category && t.type === pkg.type);
      related = related.concat(extra);
    }
    related = related.slice(0, 3);

    relatedEl.innerHTML = related.map((t) => `
      <a class="tour-card" href="tour-package.html?slug=${encodeURIComponent(t.slug)}">
        <div class="tour-card__media">
          <img src="${t.heroImage}" alt="${t.title}" width="800" height="600" loading="lazy">
          <span class="tour-card__tag">${t.duration}</span>
        </div>
        <div class="tour-card__body">
          <span class="tour-card__cat">${t.categoryLabel}</span>
          <h3 class="tour-card__title">${t.title}</h3>
          <p class="tour-card__route">${t.routeStops.map((s) => s.name).join(' · ')}</p>
          <div class="tour-card__footer">
            <span>${t.bestSeason}</span>
            <span class="tour-card__cta">View Itinerary &rarr;</span>
          </div>
        </div>
      </a>
    `).join('');
  }
})();
