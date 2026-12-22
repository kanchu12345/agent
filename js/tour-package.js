/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Minimal Visual Tour Package Page Logic (v3)
   Handles both string and {src, alt} gallery formats + live tier pricing
   ========================================================================== */

(() => {
  'use strict';

  const tours = window.CV_TOURS || [];
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || '';
  const pkg = tours.find((t) => t.slug === slug) || tours[0];

  if (!pkg) return;

  const cleanAmp = (str) => String(str || '').replace(/\s+&\s+/g, ' and ');
  document.title = `${cleanAmp(pkg.title)} | Ceylon Voyage Sri Lanka`;

  const setTxt = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = cleanAmp(text);
  };

  // Hero
  const heroImg = document.getElementById('pkg-hero-img');
  if (heroImg) {
    heroImg.src = pkg.heroImage;
    heroImg.alt = cleanAmp(pkg.title);
  }

  const catLink = document.getElementById('pkg-breadcrumb-cat');
  if (catLink) {
    catLink.textContent = cleanAmp(pkg.categoryLabel);
    catLink.href = `tours.html?category=${encodeURIComponent(pkg.category)}`;
  }
  setTxt('pkg-breadcrumb-title', pkg.title);
  setTxt('pkg-badge-cat', pkg.categoryLabel);
  setTxt('pkg-badge-duration', pkg.duration);
  setTxt('pkg-title', pkg.title);
  setTxt('pkg-mobile-label', `${pkg.title} · ${pkg.duration}`);

  const routeStrip = document.getElementById('pkg-route-strip');
  if (routeStrip) {
    routeStrip.innerHTML = (pkg.routeStops || [])
      .map((s) => `<span>${cleanAmp(typeof s === 'string' ? s : s.name)}</span>`)
      .join('<span class="sep" aria-hidden="true">&rarr;</span>');
  }

  // 4-Tile Snapshot Bar
  setTxt('pkg-glance-duration', pkg.duration);
  setTxt('pkg-glance-start', pkg.startEnd);
  setTxt('pkg-glance-season', pkg.bestSeason);
  setTxt('pkg-glance-pace', pkg.pace);

  // Visual Photo Strip (supports BOTH string paths AND { src, alt } objects!)
  const galleryEl = document.getElementById('pkg-gallery');
  if (galleryEl) {
    const rawPhotos = (pkg.gallery && pkg.gallery.length ? pkg.gallery : [pkg.heroImage]).slice(0, 4);
    galleryEl.innerHTML = rawPhotos.map((item, i) => {
      const src = typeof item === 'string' ? item : (item && item.src) || pkg.heroImage;
      const alt = typeof item === 'string' ? `${cleanAmp(pkg.title)} highlight ${i + 1}` : cleanAmp((item && item.alt) || pkg.title);
      return `
        <figure class="pkg-gallery__item">
          <img src="${src}" alt="${alt}" width="800" height="600" loading="lazy">
        </figure>
      `;
    }).join('');
  }

  // Compact Visual Journey Plan Cards (concise + scannable stops)
  const timelineEl = document.getElementById('pkg-timeline');
  if (timelineEl) {
    timelineEl.innerHTML = (pkg.itinerary || []).map((step) => {
      const firstLine = cleanAmp(String(step.desc || '').split(/(?<=\.)\s+/)[0] || '');
      const stopChips = Array.isArray(step.stops) && step.stops.length
        ? `<div class="pkg-step-chips">${step.stops.slice(0, 3).map((st) => `<span>${cleanAmp(st)}</span>`).join('')}</div>`
        : '';
      const shortDrive = cleanAmp(String(step.drive || '').split('·').slice(-2).join('·').trim());
      return `
        <article class="pkg-step-card">
          <div class="pkg-step-card__head">
            <span class="pkg-day__badge">${cleanAmp(step.day || step.badge)}</span>
            <span class="pkg-step-card__drive">${shortDrive}</span>
          </div>
          <h3 class="pkg-step-card__title">${cleanAmp(step.title)}</h3>
          ${stopChips}
          <p class="pkg-step-card__desc">${firstLine}</p>
        </article>
      `;
    }).join('');
  }

  // Route Stop Pills
  const stopsEl = document.getElementById('pkg-stops');
  if (stopsEl) {
    stopsEl.innerHTML = (pkg.routeStops || []).map((s) => `
      <a class="pkg-stop-link" href="destinations.html">
        <span class="pkg-stop-dot">&#9679;</span>
        <span>${cleanAmp(typeof s === 'string' ? s : s.name)}</span>
      </a>
    `).join('');
  }

  // Key Highlights
  const highlightsEl = document.getElementById('pkg-highlights');
  if (highlightsEl) {
    highlightsEl.innerHTML = (pkg.highlights || []).map((h) => `<li>${cleanAmp(h)}</li>`).join('');
  }

  // Side-by-side Included / Not Included
  const incYes = document.getElementById('pkg-inc-yes');
  const incNo = document.getElementById('pkg-inc-no');
  if (incYes) incYes.innerHTML = (pkg.included || []).map((i) => `<li>${cleanAmp(i)}</li>`).join('');
  if (incNo) incNo.innerHTML = (pkg.notIncluded || []).map((i) => `<li>${cleanAmp(i)}</li>`).join('');

  // Comfort Tier Selector + Live Indicative Estimate from tours-data.js
  const tierKeyMap = {
    'Chauffeur-Only': 'chauffeur-only',
    '3-Star Comfort': '3-star',
    '4-Star Boutique': '4-star',
    '5-Star Luxury': '5-star'
  };
  const tierWrap = document.getElementById('pkg-tiers');
  const priceBox = document.getElementById('pkg-tier-price');

  function updatePrice(tierName) {
    if (!priceBox) return;
    const key = tierKeyMap[tierName] || '4-star';
    const usd = pkg.indicativeUsd && pkg.indicativeUsd[key];
    if (usd) {
      priceBox.innerHTML = `<span class="pkg-price-label">From approx.</span> <strong class="pkg-price-num">$${usd}</strong> <span class="pkg-price-unit">/ person</span>`;
      priceBox.hidden = false;
    } else {
      priceBox.hidden = true;
    }
  }

  updatePrice('4-Star Boutique');

  if (tierWrap) {
    tierWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tier]');
      if (!btn) return;
      tierWrap.querySelectorAll('.pkg-tier-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      updatePrice(btn.getAttribute('data-tier'));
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
          <img src="${t.heroImage}" alt="${cleanAmp(t.title)}" width="800" height="600" loading="lazy">
          <span class="tour-card__tag">${cleanAmp(t.duration)}</span>
        </div>
        <div class="tour-card__body">
          <span class="tour-card__cat">${cleanAmp(t.categoryLabel)}</span>
          <h3 class="tour-card__title">${cleanAmp(t.title)}</h3>
          <p class="tour-card__route">${(t.routeStops || []).map((s) => cleanAmp(typeof s === 'string' ? s : s.name)).join(' · ')}</p>
          <div class="tour-card__footer">
            <span>${cleanAmp(t.bestSeason)}</span>
            <span class="tour-card__cta">View &rarr;</span>
          </div>
        </div>
      </a>
    `).join('');
  }
})();
