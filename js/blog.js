/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Blog & Official Tourism News Catalog
   ========================================================================== */

(() => {
  'use strict';

  const ARTICLES = [
    {
      id: 'news-digital-innovation',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Nov 16, 2026',
      title: 'Empowering Sri Lanka’s Tourism Industry Through Digital Innovation',
      excerpt: 'Sri Lanka Tourism Promotion Bureau and Aleph strengthen their partnership to drive the island’s tourism growth through Google’s digital power.',
      summary: 'The Sri Lanka Tourism Promotion Bureau (SLTPB) and Aleph strengthened their partnership to drive Sri Lanka’s global tourism growth through Google’s digital platforms, helping international travellers discover the island more easily.',
      image: 'assets/images/news/news-1.webp',
      source: 'srilanka.travel/tourism-news',
      highlights: [
        'Published by Sri Lanka Tourism Promotion Bureau',
        'Focused on digital innovation and international travel reach',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'news-jata-tokyo',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Oct 6, 2026',
      title: 'Sri Lanka Showcases Diverse Experiences at JATA Tourism Expo 2026',
      excerpt: 'Sri Lanka Tourism presented the island’s heritage, misty highlands, wildlife, and beaches at JATA Tourism Expo 2026 in Tokyo.',
      summary: 'Sri Lanka Tourism showcased the island’s heritage sites, hill-country railways, wildlife parks, Ayurveda wellness, and golden beaches at JATA Tourism Expo 2026 in Tokyo.',
      image: 'assets/images/news/news-2.webp',
      source: 'Tokyo, Japan • srilanka.travel/tourism-news',
      highlights: [
        'Featured Sri Lanka’s cultural, nature, and coastal diversity',
        'Strengthened travel-trade ties with Japanese visitors',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'news-anz-roadshow',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Oct 1, 2026',
      title: 'Strengthening Trade Partnerships in Australia and New Zealand',
      excerpt: 'Sri Lankan delegates engaged over 250 Australian and New Zealand travel agents across a landmark five-city networking roadshow.',
      summary: 'Sri Lankan tourism delegates engaged over 250 Australian and New Zealand travel agents across a landmark five-city B2B roadshow showcasing private tours, coastal holidays, and cultural routes.',
      image: 'assets/images/news/news-3.webp',
      source: 'Australia and New Zealand • srilanka.travel/tourism-news',
      highlights: [
        'Five-city networking series across Australia and New Zealand',
        'Connected local Sri Lankan operators with 250+ travel agents',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'news-sichuan',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Sep 30, 2026',
      title: 'Deputy Tourism Minister Joins Sichuan University 130th Anniversary',
      excerpt: 'Prof. Ruwan Ranasinghe joined as a key special guest, deepening tourism and cultural ties between Sri Lanka and China.',
      summary: 'Deputy Tourism Minister Prof. Ruwan Ranasinghe participated as a key special guest at the 130th anniversary celebrations of Sichuan University, highlighting educational and cultural tourism cooperation.',
      image: 'assets/images/news/news-4.webp',
      source: 'srilanka.travel/tourism-news',
      highlights: [
        'Official representation by Sri Lanka’s Deputy Tourism Minister',
        'Deepened tourism and cultural exchange initiatives',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'news-iftm-paris',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Sep 30, 2026',
      title: 'Sri Lanka Showcases Its Tourism Potential at IFTM Paris 2026',
      excerpt: 'Alongside 36 leading Sri Lankan tourism companies, the island made a strong impression at the International French Travel Market in Paris.',
      summary: 'Sri Lanka made a strong impression at the International French Travel Market (IFTM) in Paris, presenting diverse holiday experiences alongside 36 prominent Sri Lankan tourism companies.',
      image: 'assets/images/news/news-5.webp',
      source: 'Paris, France • srilanka.travel/tourism-news',
      highlights: [
        '36 Sri Lankan tourism companies represented in Paris',
        'Highlighted sustainable, cultural, and boutique travel',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'news-wtd-2026',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Sep 28, 2026',
      title: 'World Tourism Day 2026: Digital Transformation and AI in Tourism',
      excerpt: 'SLTDA hosted the National Celebration of World Tourism Day 2026 in Colombo under the theme of digital innovation and smart travel.',
      summary: 'The Sri Lanka Tourism Development Authority (SLTDA) hosted the National Celebration of World Tourism Day 2026 at the Taj Samudra, Colombo, under the theme “Digital Agenda and Artificial Intelligence to Redesign Tourism.”',
      image: 'assets/images/news/news-6.webp',
      source: 'Colombo, Sri Lanka • srilanka.travel/tourism-news',
      highlights: [
        'Hosted nationally by SLTDA in Colombo',
        'Explored smart travel, AI, and digital guest experiences',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'news-rajarata-mice',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Sep 9, 2026',
      title: 'Shaping Tomorrow’s Tourism Pioneers: MICE Excellence at Rajarata University',
      excerpt: 'The Sri Lanka Convention Bureau conducted a specialized MICE training programme at Rajarata University of Sri Lanka.',
      summary: 'The Sri Lanka Convention Bureau (SLCB), in collaboration with the Department of Tourism and Hospitality of Rajarata University of Sri Lanka, successfully conducted a specialized MICE Training Programme on 19 August 2026.',
      image: 'assets/images/news/news-7.webp',
      source: 'Anuradhapura • srilanka.travel/tourism-news',
      highlights: [
        'Hosted by Sri Lanka Convention Bureau (SLCB)',
        'Focused on preparing future hospitality and MICE leaders',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'news-sabaragamuwa-mice',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Sep 4, 2026',
      title: 'Bridging Academia and Industry: MICE Workshop at Sabaragamuwa University',
      excerpt: 'SLCB partnered with Sabaragamuwa University’s Department of Tourism Management for a hands-on MICE industry workshop.',
      summary: 'On 11 August 2026, the Sri Lanka Convention Bureau (SLCB), in collaboration with the Department of Tourism Management of Sabaragamuwa University, conducted a specialized MICE Training Programme.',
      image: 'assets/images/news/news-8.webp',
      source: 'Belihuloya • srilanka.travel/tourism-news',
      highlights: [
        'Collaborative industry-academic workshop',
        'Strengthened practical tourism management skills',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'news-strategic-plan',
      category: 'news',
      categoryLabel: 'Tourism News',
      date: 'Sep 1, 2026',
      title: 'Launch of the National Tourism Strategic Planning Consultancy (2026–2031)',
      excerpt: 'Sri Lanka marked a major milestone with two nationally significant consultancy assignments supported under the World Bank GFPP.',
      summary: 'Sri Lanka marked a major milestone in its tourism development agenda with the official launch of the National Tourism Strategic Planning Consultancy (2026–2031) and Global Promotional Campaign Road Map Consultancy, supported under the World Bank’s Grant Facility for Project Preparation (GFPP).',
      image: 'assets/images/news/news-9.webp',
      source: 'Colombo, Sri Lanka • srilanka.travel/tourism-news',
      highlights: [
        'Five-year national tourism planning roadmap (2026–2031)',
        'Supported under the World Bank GFPP initiative',
        'Full official press release available on srilanka.travel/tourism-news'
      ]
    },
    {
      id: 'blog-cultural',
      category: 'guide',
      categoryLabel: 'Travel Guide',
      date: 'Cultural Guide',
      title: 'Exploring Sri Lanka’s Cultural Triangle: Sigiriya to Kandy',
      excerpt: 'How to plan sunrise climbs at Sigiriya, sacred temple visits in Kandy, and ancient heritage stops at a relaxed pace.',
      summary: 'Starting early in the morning is the secret to enjoying Sri Lanka’s ancient cities in cool comfort and golden light. Begin with a sunrise ascent of Sigiriya, dedicate unhurried afternoons to Polonnaruwa or Anuradhapura, and wind south into the lush hills of Kandy for an evening visit to the Temple of the Sacred Tooth Relic.',
      image: 'assets/images/exp-culture.webp',
      source: 'Sigiriya • Dambulla • Polonnaruwa • Kandy',
      highlights: [
        'Best tip: Climb Sigiriya around 7:00 AM to beat midday warmth',
        'Wear modest attire covering shoulders and knees at sacred temples',
        'Allow 2–3 nights in the Cultural Triangle for a relaxed pace'
      ]
    },
    {
      id: 'blog-wildlife',
      category: 'guide',
      categoryLabel: 'Travel Guide',
      date: 'Wildlife Tips',
      title: 'Choosing Between Yala, Udawalawe and Minneriya Safaris',
      excerpt: 'A practical guide to Sri Lanka’s top national parks — what wildlife you can spot and the best times of day for game drives.',
      summary: 'Each Sri Lankan national park offers its own rhythm. Yala is renowned for leopard sightings and dramatic coastal scrubland; Udawalawe excels for reliable year-round wild elephant herds; and Minneriya shines during the dry season when herds gather along its ancient reservoir.',
      image: 'assets/images/service-wildlife.webp',
      source: 'Yala • Udawalawe • Minneriya',
      highlights: [
        'Early-morning (6:00 AM) and late-afternoon drives offer peak activity',
        'Bring binoculars, neutral clothing, sun protection, and water',
        'A private 4x4 jeep lets you linger peacefully at wildlife sightings'
      ]
    },
    {
      id: 'guide-visa-eta-entry',
      category: 'guide',
      categoryLabel: 'Travel Guide',
      date: 'Planning Guide',
      title: 'Sri Lanka Tourist Visa (ETA) and Entry Checklist for Travellers',
      excerpt: 'A clear overview of tourist visa applications, passport validity rules, and arrival essentials before landing in Colombo.',
      summary: 'Before flying into Bandaranaike International Airport, international travellers should verify current ETA/visa eligibility on the official Sri Lanka Immigration portal, ensure at least six months of passport validity, and keep return flight and accommodation confirmations handy for smooth entry.',
      image: 'assets/images/tours/galle-dutch-fort-lighthouse.webp',
      source: 'Ceylon Voyage Travel Desk',
      highlights: [
        'Always verify current fee-exempt countries on the official ETA portal',
        'Carry a passport valid for at least 6 months from your arrival date',
        'Keep digital and printed copies of your itinerary and return tickets'
      ]
    },
    {
      id: 'guide-summer-sri-lanka',
      category: 'guide',
      categoryLabel: 'Travel Guide',
      date: 'Seasonal Guide',
      title: 'Is Sri Lanka Good to Visit in Summer? (May to September)',
      excerpt: 'Discover why European summer months bring calm turquoise seas on the East Coast, prime wildlife gatherings, and crisp hill-country mornings.',
      summary: 'While southwest beaches experience occasional monsoon showers from May to September, Sri Lanka’s East Coast — including Trincomalee, Pasikudah, and Arugam Bay — enjoys dry skies and glassy seas. Pair eastern beaches with the Cultural Triangle, Minneriya’s wild elephant gathering, and misty tea estates.',
      image: 'assets/images/tours/koneswaram-temple-trincomalee.webp',
      source: 'Trincomalee • Pasikudah • Cultural Triangle',
      highlights: [
        'Prime dry weather along Trincomalee, Nilaveli, Pasikudah, and Arugam Bay',
        'Ideal months for wild elephant congregations in Minneriya and Kaudulla',
        'Cool, photogenic mornings across Kandy, Nuwara Eliya, and Ella'
      ]
    },
    {
      id: 'guide-year-round-climate',
      category: 'guide',
      categoryLabel: 'Travel Guide',
      date: 'Climate Guide',
      title: 'Why Sri Lanka Works as a Year-Round Holiday Destination',
      excerpt: 'Two alternating monsoon winds mean sunshine is always waiting on one side of the island — here is how to route every month smartly.',
      summary: 'Sri Lanka’s compact geography and dual-monsoon system let private travellers enjoy sunny beaches in every season. Visit the South and West coasts between November and April, and pivot to the sunlit East and North coasts between May and September — with heritage sites accessible almost all year.',
      image: 'assets/images/tours/nuwara-eliya-tea-estates.webp',
      source: 'Island-Wide Routing Guide',
      highlights: [
        'Nov–Apr: Calm seas in Galle, Mirissa, Weligama, and Bentota',
        'May–Sep: Sunshine in Trincomalee, Pasikudah, and Arugam Bay',
        'Year-round highlight: Sigiriya, Kandy, and scenic tea-country drives'
      ]
    },
    {
      id: 'guide-10-day-itinerary',
      category: 'guide',
      categoryLabel: 'Travel Guide',
      date: 'Itinerary Blueprint',
      title: 'The Classic 10-Day Sri Lanka Route for First-Time Visitors',
      excerpt: 'Balance ancient rock fortresses, royal lake temples, misty tea trains, leopard safaris, and golden south-coast sunsets in one smooth loop.',
      summary: 'Ten days is the ideal window to experience Sri Lanka’s full diversity without rushing. Start in Negombo, explore Sigiriya and Dambulla, visit Kandy’s sacred Temple of the Tooth, ride the scenic train from Kandy or Nanu Oya to Ella, track wildlife in Yala, and unwind along Galle Fort and the South Coast.',
      image: 'assets/images/tours/nine-arch-bridge-train.webp',
      source: 'Negombo • Sigiriya • Kandy • Ella • Yala • Galle',
      highlights: [
        'Average travel-day drives stay comfortably between 2.5 and 3.5 hours',
        'Pairs UNESCO heritage, scenic highland rail, safari, and coast',
        'Every overnight stop can be tailored to 3★, 4★, or boutique luxury stays'
      ]
    },
    {
      id: 'blog-beaches',
      category: 'guide',
      categoryLabel: 'Travel Guide',
      date: 'Beach Seasons',
      title: 'East Coast vs. South Coast: When to Visit Sri Lanka’s Beaches',
      excerpt: 'Understanding Sri Lanka’s dual monsoon seasons so you always find calm turquoise waters from Trincomalee to Mirissa.',
      summary: 'Thanks to two gentle monsoon systems, Sri Lanka always has a sunny coast waiting for you. From November to April, the South and West coasts (Mirissa, Galle) enjoy calm seas. From May to September, the East Coast (Trincomalee, Pasikudah, Arugam Bay) shines with crystal-clear turquoise water and golden sunshine.',
      image: 'assets/images/dest-trincomalee.webp',
      source: 'Trincomalee • Pasikudah • Arugam Bay • Mirissa',
      highlights: [
        'Nov – Apr: Ideal for Mirissa, Galle and Southern Coast relaxation',
        'May – Sep: Ideal for Trincomalee, Pasikudah and Arugam Bay surf',
        'Private transfers make combining highlands and beaches effortless'
      ]
    }
  ];

  const grid = document.getElementById('blog-grid');
  const countLabel = document.getElementById('blog-count-label');
  const filterButtons = Array.from(document.querySelectorAll('[data-blog-filter]'));

  const modal = document.getElementById('blog-modal');
  const modalClose = document.getElementById('blog-modal-close');
  const modalImg = document.getElementById('blog-modal-img');
  const modalEyebrow = document.getElementById('blog-modal-eyebrow');
  const modalTitle = document.getElementById('blog-modal-title');
  const modalSource = document.getElementById('blog-modal-source');
  const modalSummary = document.getElementById('blog-modal-summary');
  const modalHighlights = document.getElementById('blog-modal-highlights');
  const modalExternal = document.getElementById('blog-modal-external');

  let activeFilter = 'all';

  function renderArticles(filter) {
    if (!grid) return;
    const filtered = filter === 'all'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === filter);

    if (countLabel) {
      countLabel.textContent = `SHOWING ${filtered.length} OF ${ARTICLES.length}`;
    }

    grid.innerHTML = filtered.map((a) => `
      <article class="dest-card" data-article-id="${a.id}" tabindex="0" role="button" aria-label="Read ${a.title}">
        <div class="dest-card__media">
          <img src="${a.image}" alt="${a.title}" width="640" height="480" loading="lazy">
          <div class="dest-card__scrim" aria-hidden="true"></div>
          <div class="dest-card__badges">
            <span class="dest-badge-cat">${a.date}</span>
            <span class="dest-badge-unesco">${a.categoryLabel}</span>
          </div>
        </div>
        <div class="dest-card__body">
          <h3 class="dest-card__title" style="font-size: 1.32rem;">${a.title}</h3>
          <p class="dest-card__desc">${a.excerpt}</p>
          <div class="dest-card__footer" style="margin-top: auto; border-top: 1px solid rgba(15, 44, 35, 0.1);">
            <span class="dest-card__cta">Read Article</span>
            <span class="dest-card__arrow" aria-hidden="true">&rarr;</span>
          </div>
        </div>
      </article>
    `).join('');
  }

  function openModal(id) {
    const a = ARTICLES.find((item) => item.id === id);
    if (!a || !modal) return;
    if (modalImg) { modalImg.src = a.image; modalImg.alt = a.title; }
    if (modalEyebrow) modalEyebrow.textContent = `${a.categoryLabel} • ${a.date}`;
    if (modalTitle) modalTitle.textContent = a.title;
    if (modalSource) modalSource.textContent = a.source;
    if (modalSummary) modalSummary.textContent = a.summary;
    if (modalHighlights) {
      modalHighlights.innerHTML = a.highlights.map((h) => `<li>${h}</li>`).join('');
    }
    if (modalExternal) {
      if (a.category === 'news') {
        modalExternal.style.display = '';
        modalExternal.href = 'https://www.srilanka.travel/tourism-news';
      } else {
        modalExternal.style.display = 'none';
      }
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

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-blog-filter') || 'all';
      if (next === activeFilter) return;
      activeFilter = next;
      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      renderArticles(activeFilter);
    });
  });

  if (grid) {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.dest-card');
      if (card) openModal(card.getAttribute('data-article-id'));
    });
    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.dest-card');
        if (card) {
          e.preventDefault();
          openModal(card.getAttribute('data-article-id'));
        }
      }
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeModal();
  });

  renderArticles('all');
})();
