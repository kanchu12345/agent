/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Minimal Visual Tour Package Page Logic
   Inspired by srilanka.travel/plan-your-trip: scannable, visual, low-text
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

  // Hero (minimal — no heavy paragraph)
  const heroImg = document.getElementById('pkg-hero-img');
  if (heroImg) {
    heroImg.src = pkg.heroImage;
    heroImg.alt = pkg.title;
  }

  const catLink = document.getElementById('pkg-breadcrumb-cat');
  if (catLink) {
    catLink.textContent = pkg.categoryLabel;
    catLink.href = `tours.html?category=${encodeURIComponent(pkg.category)}`;
  }
  setTxt('pkg-breadcrumb-title', pkg.title);
  setTxt('pkg-badge-cat', pkg.categoryLabel);
  setTxt('pkg-badge-duration', pkg.duration);
  setTxt('pkg-title', pkg.title);
  setTxt('pkg-mobile-label', `${pkg.title} · ${pkg.duration}`);

  const routeStrip = document.getElementById('pkg-route-strip');
  if (routeStrip) {
    routeStrip.innerHTML = pkg.routeStops
      .map((s) => `<span>${s.name}</span>`)
      .join('<span class="sep" aria-hidden="true">&rarr;</span>');
  }

  // 4-Tile Snapshot Bar
  setTxt('pkg-glance-duration', pkg.duration);
  setTxt('pkg-glance-start', pkg.startEnd);
  setTxt('pkg-glance-season', pkg.bestSeason);
  setTxt('pkg-glance-pace', pkg.pace);

  // Visual Photo Strip (2–4 crisp images, zero clutter)
  const galleryEl = document.getElementById('pkg-gallery');
  if (galleryEl) {
    const photos = (pkg.gallery && pkg.gallery.length ? pkg.gallery : [pkg.heroImage]).slice(0, 4);
    galleryEl.innerHTML = photos.map((src, i) => `
      <figure class="pkg-gallery__item">
        <img src="${src}" alt="${pkg.title} highlight ${i + 1}" width="800" height="600" loading="lazy">
      </figure>
    `).join('');
  }

  // Compact Visual Timeline Cards (short scannable 1-line descriptions)
  const timelineEl = document.getElementById('pkg-timeline');
  if (timelineEl) {
    timelineEl.innerHTML = pkg.itinerary.map((step) => `
      <article class="pkg-step-card">
        <div class="pkg-step-card__head">
          <span class="pkg-day__badge">${step.day}</span>
          <span class="pkg-step-card__drive">${step.drive}</span>
        </div>
        <h3 class="pkg-step-card__title">${step.title}</h3>
        <p class="pkg-step-card__desc">${step.desc.split('.')[0]}.</p>
      </article>
    `).join('');
  }

  // Highlights (concise chips/pills)
  const highlightsEl = document.getElementById('pkg-highlights');
  if (highlightsEl) {
    highlightsEl.innerHTML = pkg.highlights.map((h) => `<li>${h}</li>`).join('');
  }

  // Route Stop Pills linking to destinations.html
  const stopsEl = document.getElementById('pkg-stops');
  if (stopsEl) {
    stopsEl.innerHTML = pkg.routeStops.map((s) => `
      <a class="pkg-stop-link" href="destinations.html">
        <span>&#9679;</span>
        <span>${s.name}</span>
      </a>
    `).join('');
  }

  // Side-by-side Included / Not Included Cards (instant scan, zero clicks)
  const incYes = document.getElementById('pkg-inc-yes');
  const incNo = document.getElementById('pkg-inc-no');
  if (incYes) incYes.innerHTML = pkg.included.map((i) => `<li>${i}</li>`).join('');
  if (incNo) incNo.innerHTML = pkg.notIncluded.map((i) => `<li>${i}</li>`).join('');

  // Comfort Tier Selector
  const tierWrap = document.getElementById('pkg-tiers');
  if (tierWrap) {
    tierWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tier]');
      if (!btn) return;
      tierWrap.querySelectorAll('.pkg-tier-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
    });
  }

  // Related Tours (3-column visual grid)
  const relatedEl = document.getElementById('pkg-related-grid');
  if (relatedEl) {
    let related = tours.filter((t) => t.slug !== pkg.slug && t.category === pkg.category);
    if (related.length < 3) {
      related = related.concat(
        tours.filter((t) => t.slug !== pkg.slug && t.category !== pkg.category && t.type === pkg.type)
      );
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
            <span class="tour-card__cta">View &rarr;</span>
          </div>
        </div>
      </a>
    `).join('');
  }
})();
