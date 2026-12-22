/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Minimal Visual Tour Package Page Logic (v9)
   Plots EVERY visited landmark & destination on real Sri Lanka driving roads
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

  // Populate dynamic Polaroid preview cards in the hero
  const rawPol = (pkg.gallery && pkg.gallery.length ? pkg.gallery : [pkg.heroImage]);
  const getSrc = (it) => (typeof it === 'string' ? it : (it && it.src) || pkg.heroImage);
  const pImg1 = document.getElementById('pkg-pol-img-1');
  const pImg2 = document.getElementById('pkg-pol-img-2');
  const pLbl1 = document.getElementById('pkg-pol-lbl-1');
  const pLbl2 = document.getElementById('pkg-pol-lbl-2');
  if (pImg1) pImg1.src = getSrc(rawPol[0]);
  if (pImg2) pImg2.src = getSrc(rawPol[1] || rawPol[0]);
  if (pLbl1) pLbl1.textContent = (pkg.routeStops && pkg.routeStops[0]) ? cleanAmp(typeof pkg.routeStops[0] === 'string' ? pkg.routeStops[0] : pkg.routeStops[0].name) : 'Start';
  if (pLbl2) pLbl2.textContent = (pkg.routeStops && pkg.routeStops[1]) ? cleanAmp(typeof pkg.routeStops[1] === 'string' ? pkg.routeStops[1] : pkg.routeStops[1].name) : ((pkg.routeStops && pkg.routeStops[0]) ? cleanAmp(typeof pkg.routeStops[0] === 'string' ? pkg.routeStops[0] : pkg.routeStops[0].name) : 'Highlights');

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

  // Exact GPS coordinates — landmarks first (more specific), then cities/regions
  const LANDMARKS = [
    // Kandy Landmarks
    ['royal botanical gardens', [7.2696, 80.5938]],
    ['peradeniya', [7.2696, 80.5938]],
    ['bahirawakanda', [7.2916, 80.6290]],
    ['kandy central market', [7.2923, 80.6352]],
    ['kandy lake', [7.2912, 80.6425]],
    ["arthur's seat", [7.2896, 80.6406]],
    ['arthurs seat', [7.2896, 80.6406]],
    ['ceylon tea museum', [7.2697, 80.6322]],
    ['garrison cemetery', [7.2948, 80.6431]],
    ['kandyan cultural dance', [7.2918, 80.6458]],
    ['cultural dance', [7.2918, 80.6458]],
    ['tooth relic', [7.2936, 80.6413]],
    ['dalada maligawa', [7.2936, 80.6413]],
    ['temple of the sacred tooth', [7.2936, 80.6413]],
    ['udawattakele', [7.2994, 80.6412]],
    ['matale sri muthumariamman', [7.4698, 80.6226]],
    ['muthumariamman', [7.4698, 80.6226]],

    // Colombo Landmarks
    ['colombo fort', [6.9355, 79.8430]],
    ['old dutch hospital', [6.9344, 79.8439]],
    ['red mosque', [6.9389, 79.8517]],
    ['jami ul-alfar', [6.9389, 79.8517]],
    ['independence square', [6.9036, 79.8675]],
    ['gangaramaya', [6.9167, 79.8566]],
    ['seema malaka', [6.9164, 79.8543]],
    ['beira lake', [6.9164, 79.8543]],
    ['cinnamon gardens', [6.9061, 79.8647]],
    ['colombo national museum', [6.9100, 79.8609]],
    ['national museum', [6.9100, 79.8609]],
    ['galle face', [6.9235, 79.8453]],
    ['lotus tower', [6.9271, 79.8584]],
    ['kelaniya', [6.9519, 79.9182]],
    ['pettah', [6.9369, 79.8540]],
    ['mount lavinia', [6.8325, 79.8646]],

    // Ramayana Shrines & Highlands
    ['munneswaram', [7.5789, 79.8165]],
    ['manavari', [7.6380, 79.8050]],
    ['ramboda hanuman', [7.0558, 80.7031]],
    ['hanuman temple', [7.0558, 80.7031]],
    ['ramboda falls', [7.0548, 80.7010]],
    ['seetha amman', [6.9333, 80.8108]],
    ['hakgala', [6.9261, 80.8222]],
    ['ashok vatika', [6.9261, 80.8222]],
    ['gayatri peedam', [6.9685, 80.7689]],
    ['divurumpola', [6.8902, 80.8732]],
    ['ravana cave', [6.8639, 81.0507]],
    ['ravana falls', [6.8409, 81.0544]],
    ['nine arch', [6.8768, 81.0608]],
    ["little adam's peak", [6.8654, 81.0575]],
    ['ella rock', [6.8542, 81.0442]],
    ['lipton seat', [6.7745, 81.0156]],
    ['gregory lake', [6.9569, 80.7793]],
    ['pedro tea', [6.9683, 80.7905]],
    ['horton plains', [6.8096, 80.8020]],
    ["world's end", [6.7834, 80.7942]],
    ['devon falls', [6.9522, 80.6291]],
    ['st. clair', [6.9465, 80.6486]],
    ['rumassala', [6.0172, 80.2389]],
    ['kataragama', [6.4135, 81.3324]],
    ['koneswaram', [8.5825, 81.2455]],
    ['fort frederick', [8.5754, 81.2422]],
    ['pigeon island', [8.7222, 81.2039]],

    // Cultural Triangle & Major Towns
    ['sigiriya', [7.9570, 80.7603]],
    ['pidurangala', [7.9659, 80.7618]],
    ['dambulla', [7.8742, 80.6511]],
    ['habarana', [8.0362, 80.7460]],
    ['minneriya', [8.0329, 80.8315]],
    ['kaudulla', [8.1489, 80.9163]],
    ['polonnaruwa', [7.9403, 81.0188]],
    ['gal vihara', [7.9654, 81.0056]],
    ['anuradhapura', [8.3114, 80.4037]],
    ['sri maha bodhi', [8.3448, 80.3970]],
    ['ruwanwelisaya', [8.3500, 80.3964]],
    ['mihintale', [8.3510, 80.5060]],
    ['wilpattu', [8.4596, 80.0329]],
    ['jaffna', [9.6615, 80.0255]],
    ['nallur', [9.6746, 80.0294]],
    ['mannar', [8.9810, 79.9044]],
    ['kalpitiya', [8.2368, 79.7660]],
    ['puttalam', [8.0362, 79.8283]],
    ['chilaw', [7.5758, 79.7953]],
    ['negombo', [7.2008, 79.8737]],
    ['katunayake', [7.1808, 79.8841]],
    ['pinnawala', [7.3005, 80.3863]],
    ['kandy', [7.2906, 80.6337]],
    ['nuwara eliya', [6.9497, 80.7891]],
    ['ella', [6.8667, 81.0466]],
    ['haputale', [6.7681, 80.9510]],
    ['kitulgala', [6.9906, 80.4178]],
    ['knuckles', [7.4600, 80.7800]],
    ["adam's peak", [6.8096, 80.4994]],
    ['sri pada', [6.8096, 80.4994]],
    ['sinharaja', [6.4050, 80.4550]],
    ['ratnapura', [6.7056, 80.3847]],
    ['madu river', [6.2833, 80.0333]],
    ['bentota', [6.4213, 79.9958]],
    ['beruwala', [6.4737, 79.9844]],
    ['kosgoda', [6.3408, 80.0232]],
    ['hikkaduwa', [6.1395, 80.1063]],
    ['galle fort', [6.0268, 80.2170]],
    ['galle', [6.0329, 80.2168]],
    ['unawatuna', [6.0174, 80.2493]],
    ['weligama', [5.9750, 80.4297]],
    ['mirissa', [5.9483, 80.4716]],
    ['matara', [5.9549, 80.5550]],
    ['tangalle', [6.0243, 80.7911]],
    ['hambantota', [6.1429, 81.1212]],
    ['yala', [6.3725, 81.5185]],
    ['udawalawe', [6.4744, 80.8987]],
    ['bundala', [6.1973, 81.2099]],
    ['trincomalee', [8.5874, 81.2152]],
    ['nilaveli', [8.6952, 81.1904]],
    ['pasikudah', [7.9301, 81.5613]],
    ['kalkudah', [7.9167, 81.5667]],
    ['batticaloa', [7.7310, 81.6747]],
    ['arugam bay', [6.8404, 81.8368]],
    ['kumana', [6.5290, 81.6815]],
    ['colombo', [6.9271, 79.8612]]
  ];

  const SKIP_WORDS = /lunch|dinner|breakfast|drop-off|drop off|pickup|pick-up|check-in|check in|at leisure|overnight|boutiques|shopping|transfer/i;

  function findCoord(text) {
    const clean = String(text || '').toLowerCase().trim();
    if (!clean) return null;
    for (const [key, coord] of LANDMARKS) {
      if (clean.includes(key)) return coord;
    }
    return null;
  }

  // Build ordered list of ALL visited locations on this page
  function buildMapStops() {
    const collected = [];
    const seenCoords = new Set();

    const addStop = (label, coord) => {
      if (!coord) return;
      const key = `${coord[0].toFixed(4)},${coord[1].toFixed(4)}`;
      if (seenCoords.has(key)) return;
      seenCoords.add(key);
      collected.push({ name: cleanAmp(label).replace(/\s*\(optional\)/i, ''), coord });
    };

    // 1. Prefer detailed landmark stops from itinerary[] so single-city tours show every stop!
    (pkg.itinerary || []).forEach((step) => {
      (step.stops || []).forEach((raw) => {
        if (SKIP_WORDS.test(raw)) return;
        const coord = findCoord(raw);
        if (coord) addStop(raw, coord);
      });
    });

    // 2. Fallback / supplement with city-level routeStops if fewer than 2 landmark pins matched
    if (collected.length < 2) {
      (pkg.routeStops || []).forEach((s) => {
        const name = typeof s === 'string' ? s : s.name;
        const coord = findCoord((typeof s === 'object' && s.destId) ? s.destId : name) || findCoord(name);
        if (coord) addStop(name, coord);
      });
    }

    return collected;
  }

  const mapStops = buildMapStops();

  // Render clickable stop pills matching the exact numbered map pins
  const stopsEl = document.getElementById('pkg-stops');
  if (stopsEl) {
    stopsEl.innerHTML = mapStops.map((s, idx) => `
      <button type="button" class="pkg-stop-link" data-stop-idx="${idx}" style="cursor:pointer;">
        <span class="pkg-stop-dot">${idx + 1}</span>
        <span>${s.name}</span>
      </button>
    `).join('');
  }

  // Initialize Esri Street Map + OSRM real driving roads
  function initRouteMap() {
    const mapEl = document.getElementById('pkg-route-map');
    if (!mapEl || typeof L === 'undefined') return;

    const map = L.map(mapEl, {
      scrollWheelZoom: false,
      zoomControl: true
    }).setView([7.8731, 80.7718], 7);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles &copy; Esri &mdash; Sri Lanka Street Map'
    }).addTo(map);

    const points = [];
    const markers = [];

    mapStops.forEach((s, idx) => {
      points.push(s.coord);

      const icon = L.divIcon({
        className: 'pkg-map-pin-wrap',
        html: `<div class="pkg-map-pin">${idx + 1}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -16]
      });

      const marker = L.marker(s.coord, { icon })
        .addTo(map)
        .bindPopup(`<strong>${idx + 1}. ${s.name}</strong><br><a href="destinations.html">Explore destination &rarr;</a>`);

      markers[idx] = marker;
    });

    if (points.length >= 2) {
      const fallbackLine = L.polyline(points, {
        color: '#C89B3C',
        weight: 3,
        opacity: 0.45,
        dashArray: '6, 8'
      }).addTo(map);
      map.fitBounds(points, { padding: [46, 46], maxZoom: 14 });

      const coordStr = points.map(([lat, lng]) => `${lng},${lat}`).join(';');
      fetch(`https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`)
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error('OSRM failed'))))
        .then((data) => {
          const route = data && data.routes && data.routes[0];
          if (!route || !route.geometry || !route.geometry.coordinates) return;
          const latLngs = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
          map.removeLayer(fallbackLine);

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

          map.fitBounds(goldRoute.getBounds(), { padding: [46, 46], maxZoom: 14 });

          const km = Math.round(route.distance / 1000);
          const hrs = (route.duration / 3600).toFixed(1);
          const noteEl = document.querySelector('.pkg-map-note');
          if (noteEl) {
            noteEl.textContent = `Real driving route: ~${km} km • ~${hrs} hrs total across ${points.length} visited stops — tap any numbered pin to explore.`;
          }
        })
        .catch(() => {});
    } else if (points.length === 1) {
      map.setView(points[0], 13);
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
            map.flyTo(marker.getLatLng(), 13, { duration: 0.7 });
            marker.openPopup();
          }, 220);
        }
      });
    }
  }

  if (typeof L !== 'undefined') {
    initRouteMap();
  } else {
    window.addEventListener('load', initRouteMap);
  }

  // Strict per-tab cutout mapping so every tour under the same tab shares its signature visual
  const cutoutImg = document.getElementById('pkg-cutout-img');
  if (cutoutImg) {
    const cat = String(pkg.category || '').toLowerCase();
    const sl = String(pkg.slug || '').toLowerCase();
    let src = 'assets/images/cutout-raksha-dancer.png?v=1';
    let alt = 'Traditional Sri Lankan Naga Raksha dancer';

    if (cat.includes('ramayana') || sl.includes('ramayana')) {
      src = 'assets/images/ramayana-rama-ravana.png?v=1';
      alt = 'Lord Rama and King Ravana Ramayana heritage illustration';
    } else if (cat === 'kandy-day' || (cat.includes('cultural') && !sl.includes('ramayana'))) {
      src = 'assets/images/cutout-perahera-nilame.png?v=1';
      alt = 'Kandy Esala Perahera Nilame and ceremonial elephant';
    } else if (cat === 'colombo-day' || pkg.type === 'day') {
      src = 'assets/images/cutout-kandyan-drummer.png?v=1';
      alt = 'Traditional Sri Lankan Kandyan Geta Bera drummer';
    } else if (cat === 'honeymoon' || cat === 'budget') {
      src = 'assets/images/cutout-family.png?v=1';
      alt = 'Happy family enjoying a Sri Lanka holiday';
    } else if (sl.includes('wildlife') || sl.includes('safari')) {
      src = 'assets/images/wildlife-chase-live.png?v=1';
      alt = 'Sri Lanka wildlife safari illustration';
    } else if (cat === 'east-coast' || cat === 'beach-wildlife' || sl.includes('beach') || sl.includes('surf')) {
      src = 'assets/images/sidebar-diver.png?v=1';
      alt = 'Scuba diving and coastal adventure in Sri Lanka';
    } else {
      src = 'assets/images/cutout-raksha-dancer.png?v=1';
      alt = 'Traditional Sri Lankan Naga Raksha dancer';
      const img2 = document.getElementById('pkg-cutout-img-2');
      const pair = document.getElementById('pkg-cutout-pair');
      if (img2 && pair) {
        img2.src = 'assets/images/cutout-ves-dancer.png?v=1';
        img2.hidden = false;
        pair.classList.add('is-dual');
      }
    }
    cutoutImg.src = src;
    cutoutImg.alt = alt;
  }

  const quoteBtn = document.getElementById('pkg-quote-btn');
  const mobileBtn = document.getElementById('pkg-mobile-btn');
  const firstStop = (pkg.routeStops && pkg.routeStops.length)
    ? cleanAmp(typeof pkg.routeStops[0] === 'string' ? pkg.routeStops[0] : pkg.routeStops[0].name)
    : '';
  const q = new URLSearchParams({ tour: cleanAmp(pkg.title) });
  if (firstStop) q.set('dest', firstStop);
  const inquiryUrl = `index.html?${q.toString()}#book-now`;
  if (quoteBtn) quoteBtn.href = inquiryUrl;
  if (mobileBtn) mobileBtn.href = inquiryUrl;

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
