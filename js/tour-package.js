/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Minimal Visual Tour Package Page Logic (v4)
   Interactive OpenStreetMap / Leaflet Route Map for all 46 tour packages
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

  // Visual Photo Strip (handles string paths & { src, alt } objects)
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

  // Compact Visual Journey Plan Cards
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

  // Key Highlights
  const highlightsEl = document.getElementById('pkg-highlights');
  if (highlightsEl) {
    highlightsEl.innerHTML = (pkg.highlights || []).map((h) => `<li>${cleanAmp(h)}</li>`).join('');
  }

  // Sri Lanka Destination GPS Coordinates
  const COORDS = {
    'colombo': [6.9271, 79.8612],
    'negombo': [7.2008, 79.8737],
    'katunayake': [7.1808, 79.8841],
    'sigiriya': [7.9570, 80.7603],
    'habarana': [8.0362, 80.7460],
    'dambulla': [7.8742, 80.6511],
    'anuradhapura': [8.3114, 80.4037],
    'polonnaruwa': [7.9403, 81.0188],
    'minneriya': [8.0329, 80.8315],
    'kandy': [7.2906, 80.6337],
    'peradeniya': [7.2696, 80.5938],
    'ramboda': [7.0558, 80.7031],
    'nuwara-eliya': [6.9497, 80.7891],
    'nuwara eliya': [6.9497, 80.7891],
    'seetha-eliya': [6.9333, 80.8108],
    'ella': [6.8667, 81.0466],
    'haputale': [6.7681, 80.9510],
    'pinnawala': [7.3005, 80.3863],
    'galle': [6.0329, 80.2168],
    'bentota': [6.4213, 79.9958],
    'beruwala': [6.4737, 79.9844],
    'hikkaduwa': [6.1395, 80.1063],
    'unawatuna': [6.0174, 80.2493],
    'weligama': [5.9750, 80.4297],
    'mirissa': [5.9483, 80.4716],
    'matara': [5.9549, 80.5550],
    'tangalle': [6.0243, 80.7911],
    'hambantota': [6.1429, 81.1212],
    'yala': [6.3725, 81.5185],
    'udawalawe': [6.4744, 80.8987],
    'bundala': [6.1973, 81.2099],
    'kataragama': [6.4135, 81.3324],
    'wilpattu': [8.4596, 80.0329],
    'trincomalee': [8.5874, 81.2152],
    'nilaveli': [8.6952, 81.1904],
    'pasikudah': [7.9301, 81.5613],
    'kalkudah': [7.9167, 81.5667],
    'batticaloa': [7.7310, 81.6747],
    'arugam-bay': [6.8404, 81.8368],
    'arugam bay': [6.8404, 81.8368],
    'jaffna': [9.6615, 80.0255],
    'mannar': [8.9810, 79.9044],
    'kalpitiya': [8.2368, 79.7660],
    'puttalam': [8.0362, 79.8283],
    'chilaw': [7.5758, 79.7953],
    'munneswaram': [7.5789, 79.8165],
    'kitulgala': [6.9906, 80.4178],
    'horton-plains': [6.8096, 80.8020],
    'horton plains': [6.8096, 80.8020],
    'knuckles-range': [7.4600, 80.7800],
    'knuckles': [7.4600, 80.7800],
    'adams-peak': [6.8096, 80.4994],
    'sinharaja': [6.4050, 80.4550],
    'ratnapura': [6.7056, 80.3847]
  };

  function getCoord(stop) {
    const name = (typeof stop === 'string' ? stop : (stop.name || '')).toLowerCase().trim();
    const id = (typeof stop === 'object' && stop.destId ? stop.destId : '').toLowerCase().trim();
    if (id && COORDS[id]) return COORDS[id];
    if (COORDS[name]) return COORDS[name];
    const key = Object.keys(COORDS).find((k) => name.includes(k));
    return key ? COORDS[key] : null;
  }

  // Interactive Route Stop Pills (click flies to pin on map)
  const stopsEl = document.getElementById('pkg-stops');
  const routeStops = pkg.routeStops || [];
  if (stopsEl) {
    stopsEl.innerHTML = routeStops.map((s, idx) => `
      <button type="button" class="pkg-stop-link" data-stop-idx="${idx}" style="cursor:pointer;">
        <span class="pkg-stop-dot">${idx + 1}</span>
        <span>${cleanAmp(typeof s === 'string' ? s : s.name)}</span>
      </button>
    `).join('');
  }

  // Initialize Leaflet Street Map (OpenStreetMap)
  function initRouteMap() {
    const mapEl = document.getElementById('pkg-route-map');
    if (!mapEl || typeof L === 'undefined') return;

    const points = [];
    const markers = [];

    const map = L.map(mapEl, {
      scrollWheelZoom: false,
      zoomControl: true
    }).setView([7.8731, 80.7718], 7);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles &copy; Esri &mdash; Sri Lanka Street Map'
    }).addTo(map);

    routeStops.forEach((s, idx) => {
      const coord = getCoord(s);
      if (!coord) return;
      const name = cleanAmp(typeof s === 'string' ? s : s.name);
      points.push(coord);

      const icon = L.divIcon({
        className: 'pkg-map-pin-wrap',
        html: `<div class="pkg-map-pin">${idx + 1}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -16]
      });

      const marker = L.marker(coord, { icon })
        .addTo(map)
        .bindPopup(`<strong>${idx + 1}. ${name}</strong><br><a href="destinations.html">Explore destination &rarr;</a>`);

      markers[idx] = marker;
    });

    if (points.length >= 2) {
      // Initial soft fallback line while real road route loads
      const fallbackLine = L.polyline(points, {
        color: '#C89B3C',
        weight: 3,
        opacity: 0.45,
        dashArray: '6, 8'
      }).addTo(map);
      map.fitBounds(points, { padding: [46, 46], maxZoom: 12 });

      // Fetch real Sri Lankan driving road route via OSRM (free, keyless)
      const coordStr = points.map(([lat, lng]) => `${lng},${lat}`).join(';');
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`;
      fetch(osrmUrl)
        .then((res) => res.ok ? res.json() : Promise.reject(new Error('OSRM failed')))
        .then((data) => {
          const route = data && data.routes && data.routes[0];
          if (!route || !route.geometry || !route.geometry.coordinates) return;
          const latLngs = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
          map.removeLayer(fallbackLine);

          // Crisp Deep Emerald casing + glowing Gold road path
          L.polyline(latLngs, {
            color: '#0F2C23',
            weight: 7,
            opacity: 0.85,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(map);
          const goldRoute = L.polyline(latLngs, {
            color: '#E5B94E',
            weight: 4,
            opacity: 1,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(map);

          map.fitBounds(goldRoute.getBounds(), { padding: [46, 46], maxZoom: 12 });

          const km = Math.round(route.distance / 1000);
          const hrs = (route.duration / 3600).toFixed(1);
          const noteEl = document.querySelector('.pkg-map-note');
          if (noteEl) {
            noteEl.textContent = `Real driving route: ~${km} km • ~${hrs} hrs total across ${points.length} stops — tap any numbered pin to explore.`;
          }
        })
        .catch(() => {});
    } else if (points.length === 1) {
      map.setView(points[0], 12);
      if (markers[0]) markers[0].openPopup();
    }

    if (stopsEl) {
      stopsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-stop-idx]');
        if (!btn) return;
        const idx = Number(btn.getAttribute('data-stop-idx'));
        const marker = markers[idx];
        if (marker) {
          mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          window.setTimeout(() => {
            map.flyTo(marker.getLatLng(), 11, { duration: 0.7 });
            marker.openPopup();
          }, 220);
        }
      });
    }
  }

  // Wait for deferred Leaflet script if needed
  if (typeof L !== 'undefined') {
    initRouteMap();
  } else {
    window.addEventListener('load', initRouteMap);
  }

  // Comfort Tier Selector + Live Indicative Estimate + Auto-Preselected Inquiry Links
  const tierKeyMap = {
    'Chauffeur-Only': 'chauffeur-only',
    '3-Star Comfort': '3-star',
    '4-Star Boutique': '4-star',
    '5-Star Luxury': '5-star'
  };
  let selectedTierName = '4-Star Boutique';
  const tierWrap = document.getElementById('pkg-tiers');
  const priceBox = document.getElementById('pkg-tier-price');
  const quoteBtn = document.getElementById('pkg-quote-btn');
  const waBtn = document.getElementById('pkg-wa-btn');
  const mobileBtn = document.getElementById('pkg-mobile-btn');

  function updateInquiryLinks() {
    const firstStop = routeStops.length ? cleanAmp(typeof routeStops[0] === 'string' ? routeStops[0] : routeStops[0].name) : '';
    const tourLabel = `${cleanAmp(pkg.title)} (${selectedTierName})`;
    const q = new URLSearchParams({ tour: tourLabel });
    if (firstStop) q.set('dest', firstStop);
    const url = `index.html?${q.toString()}#book-now`;
    if (quoteBtn) quoteBtn.href = url;
    if (waBtn) waBtn.href = url;
    if (mobileBtn) mobileBtn.href = url;
  }

  function updatePrice(tierName) {
    selectedTierName = tierName || '4-Star Boutique';
    updateInquiryLinks();
    if (!priceBox) return;
    const key = tierKeyMap[selectedTierName] || '4-star';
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

  // Related Tours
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
