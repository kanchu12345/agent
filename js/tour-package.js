/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Minimal Visual Tour Package Page Logic (v9)
   Plots EVERY visited landmark & destination on real Sri Lanka driving roads
   ========================================================================== */

(() => {
  'use strict';

  const tours = window.CV_TOURS || [];
  const params = new URLSearchParams(window.location.search);
  const slug = window.CV_RESOLVED_SLUG || params.get('slug') || '';
  const detail = window.CV_TOUR_DETAIL;
  const pkg = (detail && (!slug || detail.slug === slug))
    ? detail
    : (tours.find((t) => t.slug === slug) || detail || tours[0]);

  if (!pkg) return;

  const cleanAmp = (str) => String(str || '').replace(/\s+&\s+/g, ' and ');
  const SITE_BASE = 'https://kanchu12345.github.io/agent/';
  const pkgTitle = `${cleanAmp(pkg.title)} | Ceylon Voyage Sri Lanka`;
  const pkgUrl = `${SITE_BASE}tour-package.html?slug=${encodeURIComponent(pkg.slug)}`;
  const rawRoute = (pkg.routeStops || [])
    .map((s) => cleanAmp(typeof s === 'string' ? s : s.name))
    .filter(Boolean);
  const pkgDescSource = pkg.summary || pkg.tagline || pkg.description
    || `${cleanAmp(pkg.title)} (${cleanAmp(pkg.duration)}) — private chauffeur-guided Sri Lanka tour${rawRoute.length ? ' covering ' + rawRoute.slice(0, 4).join(', ') : ''}.`;
  const pkgDesc = cleanAmp(pkgDescSource).slice(0, 160);
  const rawHero = pkg.heroImage || 'assets/images/heroes/hero-tours.webp';
  const pkgImgUrl = /^https?:\/\//i.test(rawHero)
    ? rawHero
    : `${SITE_BASE}${rawHero.replace(/^\/+/, '')}`;

  document.title = pkgTitle;
  const setMeta = (selector, attr, val) => {
    const el = document.querySelector(selector);
    if (el && val) el.setAttribute(attr, val);
  };
  setMeta('meta[name="description"]', 'content', pkgDesc);
  setMeta('#pkg-canonical', 'href', pkgUrl);
  setMeta('#pkg-og-title', 'content', pkgTitle);
  setMeta('#pkg-og-description', 'content', pkgDesc);
  setMeta('#pkg-og-url', 'content', pkgUrl);
  setMeta('#pkg-og-image', 'content', pkgImgUrl);
  setMeta('#pkg-tw-title', 'content', pkgTitle);
  setMeta('#pkg-tw-description', 'content', pkgDesc);
  setMeta('#pkg-tw-image', 'content', pkgImgUrl);

  const jsonLdEl = document.getElementById('pkg-jsonld');
  if (jsonLdEl) {
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'TouristTrip',
          name: cleanAmp(pkg.title),
          description: pkgDesc,
          url: pkgUrl,
          image: pkgImgUrl,
          touristType: cleanAmp(pkg.categoryLabel || 'Private Tour'),
          provider: {
            '@type': 'TravelAgency',
            name: 'Ceylon Voyage Sri Lanka',
            url: SITE_BASE,
            logo: `${SITE_BASE}assets/brand/ceylon-voyage-logo.webp`
          },
          itinerary: rawRoute.map((stopName, i) => ({
            '@type': 'TouristAttraction',
            name: stopName,
            position: i + 1
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_BASE },
            { '@type': 'ListItem', position: 2, name: 'Tours', item: `${SITE_BASE}tours.html` },
            {
              '@type': 'ListItem',
              position: 3,
              name: cleanAmp(pkg.categoryLabel || 'Tour Package'),
              item: `${SITE_BASE}tours.html?category=${encodeURIComponent(pkg.category || 'all')}`
            },
            { '@type': 'ListItem', position: 4, name: cleanAmp(pkg.title), item: pkgUrl }
          ]
        }
      ]
    };
    jsonLdEl.textContent = JSON.stringify(schema, null, 2);
  }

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
  const startEndFallback = rawRoute.length >= 2
    ? `${rawRoute[0]} to ${rawRoute[rawRoute.length - 1]}`
    : (rawRoute[0] || 'Colombo (Flexible)');
  setTxt('pkg-glance-duration', pkg.duration);
  setTxt('pkg-glance-start', pkg.startEnd || startEndFallback);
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

  // Rich Visual Journey Timeline Cards (fixes Option B step.description & step.label!)
  const timelineEl = document.getElementById('pkg-timeline');
  if (timelineEl) {
    timelineEl.innerHTML = (pkg.itinerary || []).map((step, idx) => {
      const numStr = String(step.day || (idx + 1)).padStart(2, '0');
      const dayLabel = cleanAmp(step.label || `DAY ${numStr}`);
      const fullDesc = cleanAmp(step.description || step.desc || '');
      const stopChips = Array.isArray(step.stops) && step.stops.length
        ? `<div class="pkg-step-chips">${step.stops.slice(0, 4).map((st) => `<span>${cleanAmp(st)}</span>`).join('')}</div>`
        : '';
      const shortDrive = cleanAmp(String(step.drive || '').split('·').slice(-2).join('·').trim());
      return `
        <article class="pkg-step-card pkg-tl-card">
          <div class="pkg-tl-marker" aria-hidden="true">${numStr}</div>
          <div class="pkg-tl-body">
            <div class="pkg-step-card__head">
              <span class="pkg-tl-day">${dayLabel}</span>
              ${shortDrive ? `<span class="pkg-step-card__drive">${shortDrive}</span>` : ''}
            </div>
            <h3 class="pkg-step-card__title">${cleanAmp(step.title)}</h3>
            ${fullDesc ? `<p class="pkg-step-card__desc">${fullDesc}</p>` : ''}
            ${stopChips}
          </div>
        </article>
      `;
    }).join('');
  }

  // Key Highlights
  const highlightsEl = document.getElementById('pkg-highlights');
  if (highlightsEl) {
    highlightsEl.innerHTML = (pkg.highlights || []).map((h) => `<li>${cleanAmp(h)}</li>`).join('');
  }

  // What's Included & Not Included
  const incEl = document.getElementById('pkg-inclusions');
  if (incEl) {
    const incList = Array.isArray(pkg.included) && pkg.included.length
      ? pkg.included
      : [
          'Private air-conditioned vehicle dedicated to your party',
          'Licensed English-speaking Sri Lankan chauffeur-guide',
          'All fuel, expressway tolls, parking fees, and local taxes',
          'Chilled bottled drinking water in-vehicle daily'
        ];
    const notIncList = Array.isArray(pkg.notIncluded) && pkg.notIncluded.length
      ? pkg.notIncluded
      : [
          'International flights and Sri Lanka ETA travel authorization',
          'Personal lunches, beverages, and optional entrance permits unless stated',
          'Personal travel insurance and discretionary gratuities'
        ];
    incEl.innerHTML = `
      <article class="pkg-inc-card">
        <h3 class="pkg-inc-card__title">Included in This Package</h3>
        <ul class="pkg-inc-list">${incList.map((item) => `<li>${cleanAmp(item)}</li>`).join('')}</ul>
      </article>
      <article class="pkg-inc-card pkg-inc-card--excluded">
        <h3 class="pkg-inc-card__title">Not Included</h3>
        <ul class="pkg-inc-list">${notIncList.map((item) => `<li>${cleanAmp(item)}</li>`).join('')}</ul>
      </article>
    `;
  }

  // International Traveler Practical Essentials
  const intlEl = document.getElementById('pkg-intl-grid');
  if (intlEl) {
    const isDayTour = pkg.type === 'day';
    const cards = [
      {
        kicker: 'Physical Pace & Distance',
        title: cleanAmp(pkg.physicalLabel || 'Comfortable Private Pace'),
        text: `${pkg.approxDistanceKm ? `Route Distance: ${cleanAmp(pkg.approxDistanceKm)}. ` : ''}${pkg.avgDailyDrive ? `Daily Driving: ${cleanAmp(pkg.avgDailyDrive)}. ` : ''}Zero forced shopping stops — every pause is guided by your schedule.`
      },
      {
        kicker: 'Private Fleet & Luggage',
        title: 'Dedicated AC Vehicle by Group Size',
        text: '1–3 guests: Executive Hybrid Sedan (2 suitcases + daypacks) · 4–6 guests: Toyota KDH High-Roof Van (6 large bags) · 7–14 guests: Luxury Mini-Coach.'
      },
      {
        kicker: 'Dining & Dietary Care',
        title: cleanAmp(pkg.mealBasis || (isDayTour ? 'Flexible Local Culinary Stops' : 'Daily Breakfast & Curated Dinners')),
        text: cleanAmp(pkg.dietaryNote || 'Vegetarian, vegan, halal, Jain, and gluten-free preferences coordinated smoothly across hotels and local stops.')
      },
      {
        kicker: 'Tickets & Park Permits',
        title: 'Transparent Entry & Safari Handling',
        text: cleanAmp(pkg.ticketGuidance || 'National park entries, private 4x4 safari jeeps, and heritage site permits arranged smoothly in advance.')
      },
      {
        kicker: 'Entry Visa & Arrival',
        title: 'ETA Visa & CMB Meet-and-Greet',
        text: 'Apply online via official eta.gov.lk prior to travel. For airport pickups, your chauffeur tracks live flight arrival and waits inside the arrival foyer with a Ceylon Voyage placard.'
      },
      {
        kicker: 'What to Pack & Dress Code',
        title: 'Temple Modesty & Regional Climate',
        text: cleanAmp(pkg.packingNote || 'Breathable cotton clothing covering shoulders and knees for temples (footwear removed at entrances), comfortable walking shoes, and sunscreen.')
      }
    ];
    intlEl.innerHTML = cards.map((c) => `
      <article class="pkg-intl-card">
        <span class="pkg-intl-card__kicker">${c.kicker}</span>
        <h3 class="pkg-intl-card__title">${c.title}</h3>
        <p class="pkg-intl-card__text">${c.text}</p>
      </article>
    `).join('');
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

  // Right-Aligned Parallel Blurred Sri Lanka Visual Rail + Smooth Scroll Parallax
  const FALLBACK_REAL_IMAGES = {
    'colombo-day': [
      'assets/images/sltda/colombo.webp',
      'assets/images/tours/galle-dutch-fort-lighthouse.webp',
      'assets/images/tours/yala-leopard.webp',
      'assets/images/tours/sigiriya-lion-rock.webp'
    ],
    'kandy-day': [
      'assets/images/tours/kandy-temple-of-tooth.webp',
      'assets/images/tours/nuwara-eliya-tea-estates.webp',
      'assets/images/tours/pinnawala-elephants-river.webp',
      'assets/images/tours/sigiriya-pidurangala-view.webp'
    ],
    ramayana: [
      'assets/images/tours/seetha-amman-temple.webp',
      'assets/images/tours/ravana-falls-ella.webp',
      'assets/images/tours/koneswaram-temple-trincomalee.webp',
      'assets/images/tours/munneswaram-temple.webp'
    ],
    honeymoon: [
      'assets/images/tours/ceylon-tea-bungalow-villa.webp',
      'assets/images/tours/nine-arch-bridge-train.webp',
      'assets/images/tours/mirissa-coconut-tree-hill.webp',
      'assets/images/tours/galle-dutch-fort-lighthouse.webp'
    ],
    'east-coast': [
      'assets/images/tours/trincomalee-nilaveli-beach.webp',
      'assets/images/tours/koneswaram-temple-trincomalee.webp',
      'assets/images/sltda/arugambay.webp',
      'assets/images/tours/sigiriya-lion-rock.webp'
    ],
    wildlife: [
      'assets/images/tours/yala-leopard.webp',
      'assets/images/tours/udawalawe-elephants.webp',
      'assets/images/tours/wilpattu-national-park.webp',
      'assets/images/sltda/minneriya.webp'
    ],
    default: [
      'assets/images/tours/nine-arch-bridge-train.webp',
      'assets/images/tours/sigiriya-pidurangala-view.webp',
      'assets/images/tours/galle-dutch-fort-lighthouse.webp',
      'assets/images/tours/mirissa-coconut-tree-hill.webp'
    ]
  };

  function initParallelParallax() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frames = Array.from(document.querySelectorAll('.cv-parallax-frame'));
    if (!frames.length) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      frames.forEach((frame) => {
        const rect = frame.getBoundingClientRect();
        const speed = Number(frame.getAttribute('data-parallax-speed') || '0.08');
        const centerDelta = (rect.top + rect.height * 0.5) - vh * 0.5;
        const shift = Math.max(-36, Math.min(36, centerDelta * speed));
        frame.style.setProperty('--cv-parallax-y', `${shift.toFixed(1)}px`);
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  const railEl = document.getElementById('pkg-visual-rail');
  const isDay = pkg.type === 'day';

  function getSelectedCustomOptions() {
    const getVal = (id, def) => {
      const el = document.getElementById(id);
      return (el && el.value ? el.value.trim() : '') || def;
    };
    return {
      date: getVal('pkg-c-date', 'Flexible Dates'),
      adults: getVal('pkg-c-adults', '2'),
      children: getVal('pkg-c-children', '0'),
      tier: isDay ? 'Private Day Excursion (No Overnight)' : getVal('pkg-c-tier', 'Boutique 4-Star'),
      vehicle: getVal('pkg-c-vehicle', 'Auto-Matched Private AC Vehicle'),
      diet: getVal('pkg-c-diet', 'Standard / Flexible'),
      notes: getVal('pkg-c-notes', '')
    };
  }

  function buildWhatsAppMessage() {
    const opt = getSelectedCustomOptions();
    const stopsText = rawRoute.length ? rawRoute.join(' -> ') : 'Colombo -> Sri Lanka Highlights';
    const hlList = (pkg.highlights || []).slice(0, 4).map((h) => `• ${cleanAmp(h)}`).join('\n');
    const incShort = (pkg.included || []).slice(0, 4).map((x) => `• ${cleanAmp(x)}`).join('\n');
    return [
      `Hello Ceylon Voyage Sri Lanka,`,
      `I would like a tailored quote & availability for this private tour:`,
      ``,
      `PACKAGE: ${cleanAmp(pkg.title)}`,
      `DURATION: ${cleanAmp(pkg.duration)}`,
      `CATEGORY: ${cleanAmp(pkg.categoryLabel || pkg.category)}`,
      `ROUTE: ${stopsText}`,
      `PACKAGE LINK: ${window.location.href}`,
      ``,
      `--- MY TRIP DETAILS ---`,
      `Preferred Start Date: ${opt.date}`,
      `Travelers: ${opt.adults} Adult(s), ${opt.children} Child(ren)`,
      `Comfort / Hotel Tier: ${opt.tier}`,
      `Vehicle Preference: ${opt.vehicle}`,
      `Dietary / Meal Preference: ${opt.diet}`,
      pkg.physicalLabel ? `Pace / Logistics: ${cleanAmp(pkg.physicalLabel)}` : '',
      pkg.approxDistanceKm ? `Approx. Distance: ${cleanAmp(pkg.approxDistanceKm)}` : '',
      opt.notes ? `Special Notes / Hotel Pickup: ${opt.notes}` : '',
      ``,
      hlList ? `KEY HIGHLIGHTS:\n${hlList}` : '',
      incShort ? `\nINCLUDED:\n${incShort}` : '',
      ``,
      `Please share availability and your private tour quotation.`
    ].filter((line) => line !== '').join('\n');
  }

  function buildInquiryHref() {
    const opt = getSelectedCustomOptions();
    const qObj = new URLSearchParams({
      tour: cleanAmp(pkg.title),
      adults: opt.adults,
      children: opt.children,
      tier: opt.tier
    });
    if (rawRoute[0]) qObj.set('dest', rawRoute[0]);
    if (opt.date && opt.date !== 'Flexible Dates') qObj.set('arrival', opt.date);
    return `inquiry.html?${qObj.toString()}`;
  }

  function openWhatsAppBrief() {
    const message = buildWhatsAppMessage();
    const cfgWa = window.SITE_CONFIG && window.SITE_CONFIG.contact && window.SITE_CONFIG.contact.whatsappNumber;
    const digits = String(cfgWa || '').replace(/\D/g, '');
    const waUrl = digits.length >= 8
      ? `https://api.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(message)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;

    if (digits.length >= 8) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    const modal = document.getElementById('pkg-wa-modal');
    const preview = document.getElementById('pkg-wa-modal-preview');
    const modalOpen = document.getElementById('pkg-wa-modal-open');
    const modalDesk = document.getElementById('pkg-wa-modal-desk');
    if (preview) preview.textContent = message;
    if (modalOpen) modalOpen.href = waUrl;
    if (modalDesk) {
      modalDesk.onclick = () => {
        window.location.href = buildInquiryHref();
      };
    }
    if (digits.length < 8 && modal) {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  if (railEl) {
    const primarySrc = pkg.heroImage || 'assets/images/tours/sigiriya-lion-rock.webp';
    railEl.innerHTML = `
      <aside class="pkg-summary-card" aria-label="Tour summary and instant WhatsApp customizer">
        <div class="pkg-summary-card__media">
          <img src="${primarySrc}" alt="${cleanAmp(pkg.title)}" loading="lazy" width="640" height="400">
          <span class="pkg-summary-card__badge">${cleanAmp(pkg.categoryLabel || 'Private Tour')}</span>
        </div>
        <div class="pkg-summary-card__body">
          <h3 class="pkg-summary-card__title">${cleanAmp(pkg.title)}</h3>
          <dl class="pkg-summary-list">
            <div><dt>Duration</dt><dd>${cleanAmp(pkg.duration || 'Customizable')}</dd></div>
            <div><dt>Best Season</dt><dd>${cleanAmp(pkg.bestSeason || 'Year-Round')}</dd></div>
            <div><dt>Distance</dt><dd>${cleanAmp(pkg.approxDistanceKm || 'Tailored Private Loop')}</dd></div>
            <div><dt>Pacing</dt><dd>${cleanAmp(pkg.physicalLabel || pkg.pace || 'Comfortable')}</dd></div>
          </dl>

          <div class="pkg-customizer" aria-label="Customize tour details for WhatsApp">
            <p class="pkg-customizer__heading">Customize &amp; Auto-Fill Inquiry</p>
            <div class="pkg-customizer__fields">
              <div class="pkg-customizer__field pkg-customizer__field--full">
                <label for="pkg-c-date">Preferred Start Date</label>
                <input type="date" id="pkg-c-date">
              </div>
              <div class="pkg-customizer__field">
                <label for="pkg-c-adults">Adults</label>
                <select id="pkg-c-adults">
                  <option value="1">1 Adult</option>
                  <option value="2" selected>2 Adults</option>
                  <option value="3">3 Adults</option>
                  <option value="4">4 Adults</option>
                  <option value="6">5–6 Adults</option>
                  <option value="8">7+ Group</option>
                </select>
              </div>
              <div class="pkg-customizer__field">
                <label for="pkg-c-children">Children</label>
                <select id="pkg-c-children">
                  <option value="0" selected>0</option>
                  <option value="1">1 Child</option>
                  <option value="2">2 Children</option>
                  <option value="3">3+ Children</option>
                </select>
              </div>
              ${isDay ? '' : `
              <div class="pkg-customizer__field pkg-customizer__field--full">
                <label for="pkg-c-tier">Hotel Comfort Tier</label>
                <select id="pkg-c-tier">
                  <option value="Comfort 3-Star">Comfort 3-Star Boutique</option>
                  <option value="Boutique 4-Star" selected>Boutique 4-Star Collection</option>
                  <option value="Luxury 5-Star">Luxury 5-Star &amp; Heritage</option>
                  <option value="Ultra-Luxury Private Villas">Ultra-Luxury Villas &amp; Lodges</option>
                </select>
              </div>`}
              <div class="pkg-customizer__field">
                <label for="pkg-c-vehicle">Vehicle</label>
                <select id="pkg-c-vehicle">
                  <option value="Auto by Party Size" selected>Auto-Matched</option>
                  <option value="Executive Sedan (1-3 pax)">Executive Sedan</option>
                  <option value="Toyota KDH High-Roof Van (4-6 pax)">KDH Luxury Van</option>
                  <option value="Luxury Mini-Coach (7-14 pax)">Mini-Coach</option>
                </select>
              </div>
              <div class="pkg-customizer__field">
                <label for="pkg-c-diet">Dining / Diet</label>
                <select id="pkg-c-diet">
                  <option value="Flexible / Standard" selected>Flexible</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Vegan">Vegan</option>
                  <option value="Halal">Halal</option>
                  <option value="Jain / Pure Veg">Jain / Pure Veg</option>
                  <option value="Gluten-Free">Gluten-Free</option>
                </select>
              </div>
              <div class="pkg-customizer__field pkg-customizer__field--full">
                <label for="pkg-c-notes">Pickup Hotel / Flight / Special Notes</label>
                <input type="text" id="pkg-c-notes" placeholder="Optional flight number, hotel, or pace preference">
              </div>
            </div>
          </div>

          <button type="button" class="pkg-summary-card__wa" id="pkg-wa-send-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.94 11.94 0 0 0 5.82 1.48h.01c6.6 0 11.96-5.36 11.96-11.96a11.9 11.9 0 0 0-3.51-8.4z"/></svg>
            <span>Send Full Details on WhatsApp</span>
          </button>
          <a class="pkg-summary-card__cta" id="pkg-rail-quote-link" href="${buildInquiryHref()}">Request Custom Quote &rarr;</a>
          <p class="pkg-summary-card__note">All selected dates, party size, and route stops auto-fill into WhatsApp or our inquiry desk.</p>
        </div>
      </aside>
    `;

    const waBtn = document.getElementById('pkg-wa-send-btn');
    if (waBtn) waBtn.addEventListener('click', openWhatsAppBrief);
    ['pkg-c-date', 'pkg-c-adults', 'pkg-c-children', 'pkg-c-tier'].forEach((id) => {
      const inp = document.getElementById(id);
      if (inp) {
        inp.addEventListener('change', () => {
          const link = document.getElementById('pkg-rail-quote-link');
          if (link) link.href = buildInquiryHref();
        });
      }
    });
  }

  const waBottomBtn = document.getElementById('pkg-bottom-wa-btn');
  const waMobileBtn = document.getElementById('pkg-mobile-wa-btn');
  if (waBottomBtn) waBottomBtn.addEventListener('click', openWhatsAppBrief);
  if (waMobileBtn) waMobileBtn.addEventListener('click', openWhatsAppBrief);

  document.querySelectorAll('[data-wa-modal-close]').forEach((el) => {
    el.addEventListener('click', () => {
      const modal = document.getElementById('pkg-wa-modal');
      if (modal) {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  });

  const waCopyBtn = document.getElementById('pkg-wa-modal-copy');
  if (waCopyBtn) {
    waCopyBtn.addEventListener('click', () => {
      const preview = document.getElementById('pkg-wa-modal-preview');
      const txt = preview ? preview.textContent : buildWhatsAppMessage();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => {
          waCopyBtn.textContent = 'Copied Full Message';
          setTimeout(() => { waCopyBtn.textContent = 'Copy Full Message'; }, 2200);
        });
      }
    });
  }

  const quoteBtn = document.getElementById('pkg-quote-btn');
  const mobileBtn = document.getElementById('pkg-mobile-btn');
  const firstStop = rawRoute[0] || '';
  const q = new URLSearchParams({ tour: cleanAmp(pkg.title) });
  if (firstStop) q.set('dest', firstStop);
  const inquiryUrl = `inquiry.html?${q.toString()}`;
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

  // Mount rich 4-section Lotus-inspired category layout below the itinerary (keeping .sl-hero untouched!)
  const endpageMount = document.getElementById('cv-category-endpage');
  if (endpageMount) {
    endpageMount.setAttribute('data-endpage-category', String(pkg.category || 'all').toLowerCase());
    if (!document.querySelector('script[data-cv-endpage-loader]')) {
      const es = document.createElement('script');
      es.src = 'js/category-endpage.js?v=4';
      es.setAttribute('data-cv-endpage-loader', '1');
      document.body.appendChild(es);
    }
  }
})();
