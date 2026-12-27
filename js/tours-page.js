/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Interactive Tours Hub & Package Detail Engine
   Powers tours.html (data-tours-view="hub") and tour-package.html ("detail")
   Dependencies: js/site-config.js, js/tours-data.js
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.CEYLON_TOURS_DATA;
  if (!DATA || !Array.isArray(DATA.tours) || !DATA.tours.length) return;

  const TOURS = DATA.tours;
  const TOURS_BY_SLUG = DATA.toursBySlug || {};
  const SHARED = DATA.shared || {};
  const WISHLIST_KEY = 'ceylon_voyage_wishlist';
  const CURRENCY_KEY = 'ceylon_voyage_currency';
  const ALLOWED_CURRENCIES = ['USD', 'EUR', 'GBP', 'AUD'];

  /* ---------- Utilities ---------- */
  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const INTERNAL_TAG_RE = new RegExp('\\[(?:' + 'VER' + 'IFY|' + 'IND' + 'ICATIVE)[^\\]]*\\]', 'gi');

  function sanitizeDisplayCopy(text) {
    return String(text == null ? '' : text)
      .replace(INTERNAL_TAG_RE, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function getSiteConfig() {
    return window.SITE_CONFIG || {};
  }

  function getWhatsappDigits() {
    const cfg = getSiteConfig();
    const raw = (cfg.contact && cfg.contact.whatsappNumber) || cfg.whatsappNumber || '';
    return String(raw).replace(/\D/g, '');
  }

  function formatMoney(usdAmount, currencyCode) {
    if (typeof usdAmount !== 'number' || Number.isNaN(usdAmount)) return 'Quote on Request';
    return DATA.formatPrice(usdAmount, currencyCode);
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('tours-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  /* ---------- SITE_CONFIG Hydration ---------- */
  function hydrateSiteConfig() {
    const cfg = getSiteConfig();
    const contact = cfg.contact || {};
    const waDigits = getWhatsappDigits();

    if (contact.responseSlaText) {
      document.querySelectorAll('[data-site-sla]').forEach((el) => {
        el.textContent = contact.responseSlaText;
      });
    }

    if (contact.phoneDisplay && contact.phoneHref) {
      document.querySelectorAll('[data-site-phone]').forEach((el) => {
        el.textContent = contact.phoneDisplay;
        if (el.tagName === 'A') el.href = `tel:${contact.phoneHref}`;
      });
    }

    if (waDigits) {
      const waUrl = `https://wa.me/${waDigits}`;
      document.querySelectorAll('[data-site-whatsapp-text]').forEach((el) => {
        el.textContent = contact.whatsappDisplay || `+${waDigits}`;
        if (el.tagName === 'A') {
          el.href = waUrl;
          el.target = '_blank';
          el.rel = 'noopener noreferrer';
        }
      });
      document.querySelectorAll('[data-site-whatsapp-cta]').forEach((el) => {
        if (el.tagName === 'A') {
          el.href = `${waUrl}?text=${encodeURIComponent('Hello Ceylon Voyage Sri Lanka, I would like to design a private Sri Lanka itinerary.')}`;
          el.target = '_blank';
          el.rel = 'noopener noreferrer';
        }
      });
    }

    if (contact.email) {
      document.querySelectorAll('[data-site-email]').forEach((el) => {
        el.textContent = contact.email;
        if (el.tagName === 'A') el.href = `mailto:${contact.email}`;
      });
    }

    const addr = contact.officeAddress || contact.address;
    if (addr) {
      document.querySelectorAll('[data-site-address]').forEach((el) => {
        el.textContent = addr;
      });
    }
  }

  /* ---------- Currency State ---------- */
  function loadCurrency() {
    try {
      const saved = String(window.localStorage.getItem(CURRENCY_KEY) || '').toUpperCase();
      if (ALLOWED_CURRENCIES.includes(saved)) return saved;
    } catch {
      // Ignore storage errors
    }
    const cfg = getSiteConfig();
    const def = String((cfg.currency && cfg.currency.default) || 'USD').toUpperCase();
    return ALLOWED_CURRENCIES.includes(def) ? def : 'USD';
  }

  let currentCurrency = loadCurrency();
  const currencyListeners = [];

  function setCurrency(nextCode) {
    const code = String(nextCode || 'USD').toUpperCase();
    if (!ALLOWED_CURRENCIES.includes(code)) return;
    currentCurrency = code;
    try {
      window.localStorage.setItem(CURRENCY_KEY, code);
    } catch {
      // Ignore storage errors
    }
    syncCurrencyControls();
    currencyListeners.forEach((fn) => fn(code));
  }

  function syncCurrencyControls() {
    document.querySelectorAll('[data-currency-select]').forEach((sel) => {
      if (sel.value !== currentCurrency) sel.value = currentCurrency;
    });
    document.querySelectorAll('[data-currency-group] [data-currency]').forEach((btn) => {
      const active = btn.getAttribute('data-currency') === currentCurrency;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function bindCurrencyControls() {
    document.querySelectorAll('[data-currency-select]').forEach((sel) => {
      sel.addEventListener('change', (e) => setCurrency(e.target.value));
    });
    document.querySelectorAll('[data-currency-group]').forEach((group) => {
      group.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-currency]');
        if (!btn) return;
        setCurrency(btn.getAttribute('data-currency'));
      });
    });
    syncCurrencyControls();
  }

  /* ---------- Shared Wishlist State (ceylon_voyage_wishlist) ---------- */
  function loadRawWishlist() {
    try {
      const raw = window.localStorage.getItem(WISHLIST_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map((item) => (typeof item === 'string' ? item : item && (item.slug || item.id)))
        .filter((id) => typeof id === 'string' && id.trim().length > 0);
    } catch {
      return [];
    }
  }

  function saveRawWishlist(items) {
    try {
      const unique = Array.from(new Set(items));
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(unique));
    } catch {
      // Ignore storage errors
    }
  }

  function getSavedTourSlugs() {
    return loadRawWishlist().filter((id) => Boolean(TOURS_BY_SLUG[id]));
  }

  function getSavedPlaceIds() {
    return loadRawWishlist().filter((id) => !TOURS_BY_SLUG[id]);
  }

  function isTourSaved(slug) {
    return getSavedTourSlugs().includes(slug);
  }

  const wishlistListeners = [];

  function toggleTourSaved(slug) {
    if (!TOURS_BY_SLUG[slug]) return false;
    const raw = loadRawWishlist();
    const exists = raw.includes(slug);
    const updated = exists ? raw.filter((id) => id !== slug) : raw.concat(slug);
    saveRawWishlist(updated);
    updateWishlistUI();
    wishlistListeners.forEach((fn) => fn());
    const tour = TOURS_BY_SLUG[slug];
    showToast(exists ? `Removed ${tour.title} from My Trip.` : `Saved ${tour.title} to My Trip.`);
    return !exists;
  }

  function removeWishlistId(id) {
    const updated = loadRawWishlist().filter((item) => item !== id);
    saveRawWishlist(updated);
    updateWishlistUI();
    wishlistListeners.forEach((fn) => fn());
  }

  function clearWishlist() {
    saveRawWishlist([]);
    updateWishlistUI();
    wishlistListeners.forEach((fn) => fn());
    showToast('Shortlist cleared.');
  }

  let activeWishlistTab = 'tours';
  let lastWishlistTrigger = null;

  function formatPlaceLabel(id) {
    return String(id || '')
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }

  function updateWishlistUI() {
    const savedTours = getSavedTourSlugs();
    const savedPlaces = getSavedPlaceIds();
    const total = savedTours.length + savedPlaces.length;

    document.querySelectorAll('[data-wishlist-count]').forEach((badge) => {
      badge.textContent = String(total);
      badge.classList.toggle('has-items', total > 0);
      if (badge.classList.contains('dest-mobile-wishlist__count')) {
        badge.hidden = total === 0;
      }
    });

    document.querySelectorAll('[data-wl-tours-count]').forEach((el) => {
      el.textContent = String(savedTours.length);
    });
    document.querySelectorAll('[data-wl-places-count]').forEach((el) => {
      el.textContent = String(savedPlaces.length);
    });

    document.querySelectorAll('[data-wish-slug]').forEach((btn) => {
      const slug = btn.getAttribute('data-wish-slug');
      const saved = savedTours.includes(slug);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      const tour = TOURS_BY_SLUG[slug];
      if (tour) {
        btn.setAttribute('aria-label', saved ? `Remove ${tour.title} from My Trip` : `Save ${tour.title} to My Trip`);
      }
    });

    renderWishlistDrawerBody(savedTours, savedPlaces);
  }

  function renderWishlistDrawerBody(savedTours, savedPlaces) {
    const wrap = document.getElementById('wishlist-items-wrap');
    const waLabel = document.getElementById('wishlist-wa-label');
    const clearBtn = document.getElementById('wishlist-clear-btn');
    if (!wrap) return;

    const waDigits = getWhatsappDigits();
    if (waLabel) {
      waLabel.textContent = waDigits ? 'Send Shortlist via WhatsApp' : 'Copy Shortlist & Enquire';
    }
    if (clearBtn) {
      clearBtn.hidden = savedTours.length + savedPlaces.length === 0;
    }

    if (activeWishlistTab === 'tours') {
      if (!savedTours.length) {
        wrap.innerHTML = `<div class="wishlist-empty">Tap the heart on any tour package to gather ideas here. When you&rsquo;re ready, we&rsquo;ll weave your favorites into one seamless private itinerary.</div>`;
        return;
      }
      wrap.innerHTML = `<div class="wishlist-items">${savedTours.map((slug) => {
        const t = TOURS_BY_SLUG[slug];
        if (!t) return '';
        const usd = DATA.getTierPriceUsd(t);
        const priceStr = typeof usd === 'number' ? `From ${formatMoney(usd, currentCurrency)} pp` : t.duration;
        return `
          <div class="wishlist-item">
            <img class="wishlist-item__thumb" src="${escapeHtml(t.heroImage)}" alt="${escapeHtml(t.title)}" width="60" height="48" loading="lazy">
            <div class="wishlist-item__info">
              <a class="wishlist-item__title" href="tour-package.html?slug=${encodeURIComponent(t.slug)}">${escapeHtml(t.title)}</a>
              <span class="wishlist-item__meta">${escapeHtml(t.duration)} &middot; ${escapeHtml(priceStr)}</span>
            </div>
            <button type="button" class="wishlist-item__remove" data-remove-wl="${escapeHtml(t.slug)}" aria-label="Remove ${escapeHtml(t.title)}">&times;</button>
          </div>
        `;
      }).join('')}</div>`;
      return;
    }

    if (!savedPlaces.length) {
      wrap.innerHTML = `<div class="wishlist-empty">No saved destinations yet. Explore <a href="destinations.html" style="color:var(--cv-gold-deep);font-weight:600;">39 Destinations</a> to add places to your shortlist.</div>`;
      return;
    }

    wrap.innerHTML = `<div class="wishlist-items">${savedPlaces.map((id) => `
      <div class="wishlist-item">
        <div class="wishlist-item__info">
          <a class="wishlist-item__title" href="destinations.html#destination/${encodeURIComponent(id)}">${escapeHtml(formatPlaceLabel(id))}</a>
          <span class="wishlist-item__meta">Saved Sri Lanka Destination</span>
        </div>
        <button type="button" class="wishlist-item__remove" data-remove-wl="${escapeHtml(id)}" aria-label="Remove ${escapeHtml(formatPlaceLabel(id))}">&times;</button>
      </div>
    `).join('')}</div>`;
  }

  function setupWishlistDrawer() {
    const drawer = document.getElementById('tours-wishlist-drawer');
    if (!drawer) return;

    const triggers = [
      document.getElementById('tours-wishlist-trigger'),
      document.getElementById('tours-wishlist-mobile')
    ].filter(Boolean);

    function openDrawer(triggerEl) {
      lastWishlistTrigger = triggerEl || document.activeElement;
      updateWishlistUI();
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      triggers.forEach((btn) => btn.setAttribute('aria-expanded', 'true'));
      const closeBtn = drawer.querySelector('.wishlist-drawer__close');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      triggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
      if (lastWishlistTrigger && typeof lastWishlistTrigger.focus === 'function') {
        lastWishlistTrigger.focus();
      }
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => openDrawer(btn));
    });

    drawer.querySelectorAll('[data-wishlist-close]').forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });

    drawer.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-wishlist-tab]');
      if (tabBtn) {
        activeWishlistTab = tabBtn.getAttribute('data-wishlist-tab') || 'tours';
        drawer.querySelectorAll('[data-wishlist-tab]').forEach((b) => {
          const on = b === tabBtn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        updateWishlistUI();
        return;
      }

      const removeBtn = e.target.closest('[data-remove-wl]');
      if (removeBtn) {
        removeWishlistId(removeBtn.getAttribute('data-remove-wl'));
      }
    });

    const clearBtn = document.getElementById('wishlist-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', clearWishlist);
    }

    const waBtn = document.getElementById('wishlist-wa-cta');
    if (waBtn) {
      waBtn.addEventListener('click', async () => {
        const savedTours = getSavedTourSlugs().map((s) => TOURS_BY_SLUG[s]).filter(Boolean);
        const savedPlaces = getSavedPlaceIds().map(formatPlaceLabel);
        const lines = [
          'Hello Ceylon Voyage Sri Lanka, I would like a tailored quote for my trip shortlist:'
        ];
        if (savedTours.length) {
          lines.push(`Tours: ${savedTours.map((t) => `${t.title} (${t.duration})`).join('; ')}`);
        }
        if (savedPlaces.length) {
          lines.push(`Places: ${savedPlaces.join(', ')}`);
        }
        if (!savedTours.length && !savedPlaces.length) {
          lines.push('I am planning a private Sri Lanka journey and would love recommendations.');
        }
        lines.push(`Preferred Currency: ${currentCurrency}`);
        const summary = lines.join('\n');
        const digits = getWhatsappDigits();
        if (digits) {
          window.open(`https://wa.me/${digits}?text=${encodeURIComponent(summary)}`, '_blank', 'noopener,noreferrer');
          return;
        }
        await copyToClipboard(summary);
        showToast('Shortlist copied to clipboard — ready to paste into the planner.');
        const quoteForm = document.getElementById('pkg-quote-form');
        if (quoteForm) {
          closeDrawer();
          const notes = document.getElementById('quote-notes');
          if (notes && !notes.value.trim()) notes.value = summary;
          quoteForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          window.location.href = 'index.html#book-now';
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    currencyListeners.push(() => {
      if (drawer.classList.contains('is-open')) updateWishlistUI();
    });
  }

  /* ---------- Editorial Package Card Renderer (Shared by Hub & Related) ---------- */
  function renderTourCard(tour) {
    const saved = isTourSaved(tour.slug);
    const routeHtml = (tour.routeStops || [])
      .map((s) => escapeHtml(s.name))
      .join('<span class="tour-card__route-arrow" aria-hidden="true">&rarr;</span>');

    const highlights = (tour.highlights || []).slice(0, 2);
    const defaultTierUsd = DATA.getTierPriceUsd(tour, tour.defaultTier);
    const priceLabel = tour.type === 'day' ? 'Indicative · Private Sedan' : 'Indicative · 4★ Tier';
    const priceText = typeof defaultTierUsd === 'number'
      ? `From ${formatMoney(defaultTierUsd, currentCurrency)} pp`
      : 'Tailored Quote';
    const href = `tour-package.html?slug=${encodeURIComponent(tour.slug)}`;

    return `
      <article class="tour-card">
        <div class="tour-card__media">
          <a class="tour-card__media-link" href="${href}" tabindex="-1" aria-hidden="true">
            <img src="${escapeHtml(tour.heroImage)}" alt="${escapeHtml(tour.title)}" width="800" height="600" loading="lazy">
          </a>
          <span class="tour-card__tag">${escapeHtml(tour.duration)}</span>
        </div>
        <div class="tour-card__body">
          <div class="tour-card__head-row">
            <div class="tour-card__cat-wrap">
              <span class="tour-card__cat">${escapeHtml(tour.categoryLabel)}</span>
              ${tour.bestseller ? '<span class="tour-card__featured-label">Signature</span>' : ''}
            </div>
            <button
              type="button"
              class="tour-card__wish${saved ? ' is-saved' : ''}"
              data-wish-slug="${escapeHtml(tour.slug)}"
              aria-pressed="${saved ? 'true' : 'false'}"
              aria-label="${saved ? `Remove ${escapeHtml(tour.title)} from My Trip` : `Save ${escapeHtml(tour.title)} to My Trip`}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
          <h3 class="tour-card__title">
            <a class="tour-card__title-link" href="${href}">${escapeHtml(tour.title)}</a>
          </h3>
          <p class="tour-card__route">${routeHtml}</p>
          ${highlights.length ? `
            <ul class="tour-card__highlights">
              ${highlights.map((h) => `<li>${escapeHtml(sanitizeDisplayCopy(h))}</li>`).join('')}
            </ul>
          ` : ''}
          <div class="tour-card__footer">
            <div class="tour-card__price-stack">
              <span class="tour-card__price-label">${escapeHtml(priceLabel)}</span>
              <span class="tour-card__price">${escapeHtml(priceText)}</span>
            </div>
            <a class="tour-card__cta" href="${href}">Explore Package &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     VIEW 1: TOURS CATEGORY HUB (tours.html)
     ======================================================================== */
  function initHubView() {
    const params = new URLSearchParams(window.location.search);
    let activeCategoryParam = (params.get('category') || '').trim().toLowerCase();
    let activeTypeParam = (params.get('type') || params.get('group') || '').trim().toLowerCase();
    let durationFilter = 'all';
    let seasonFilter = 'all';
    let searchQuery = '';

    const heroImg = document.getElementById('tours-hero-img');
    const heroEyebrow = document.getElementById('tours-hero-eyebrow');
    const heroTitle = document.getElementById('tours-hero-title');
    const heroSub = document.getElementById('tours-hero-subtitle');
    const statCount = document.getElementById('tours-stat-count');
    const statDuration = document.getElementById('tours-stat-duration');
    const bcParent = document.getElementById('tours-breadcrumb-parent');
    const bcParentSep = document.getElementById('tours-breadcrumb-parent-sep');
    const bcCurrent = document.getElementById('tours-breadcrumb-current');

    const tabsEl = document.getElementById('tours-cat-tabs');
    const durationEl = document.getElementById('filter-duration');
    const seasonEl = document.getElementById('filter-season');
    const searchEl = document.getElementById('tours-search');
    const searchClearEl = document.getElementById('tours-search-clear');
    const countEl = document.getElementById('tours-count');
    const resetEl = document.getElementById('tours-reset-btn');
    const gridEl = document.getElementById('tours-grid');

    function matchesDuration(tour, bucket) {
      if (bucket === 'all') return true;
      const d = Number(tour.days || 1);
      if (bucket === 'day') return tour.type === 'day' || d <= 1;
      if (bucket === 'short') return tour.type === 'round' && d >= 3 && d <= 5;
      if (bucket === 'classic') return tour.type === 'round' && d >= 6 && d <= 8;
      if (bucket === 'extended') return tour.type === 'round' && d >= 9 && d <= 12;
      if (bucket === 'odyssey') return tour.type === 'round' && d >= 13;
      return true;
    }

    function matchesSeason(tour, season) {
      if (season === 'all') return true;
      const keys = Array.isArray(tour.seasonKeys) ? tour.seasonKeys : [];
      if (keys.includes(season)) return true;
      const bs = String(tour.bestSeason || '').toLowerCase();
      if (season === 'year-round') return bs.includes('year-round');
      if (season === 'may-sep') return bs.includes('may') || bs.includes('jul') || bs.includes('sep');
      if (season === 'nov-apr') return bs.includes('nov') || bs.includes('dec') || bs.includes('apr');
      return false;
    }

    function updateHeroAndSeo() {
      const resolved = DATA.resolveCategoryFilter(activeCategoryParam, activeTypeParam);
      const meta = resolved.meta || DATA.hubMeta.all;
      const basePool = DATA.getToursByCategory(activeCategoryParam, activeTypeParam);

      if (heroEyebrow) heroEyebrow.textContent = meta.eyebrow || 'CURATED PRIVATE COLLECTIONS';
      if (heroTitle) {
        heroTitle.innerHTML = meta.titleHtml || escapeHtml(meta.title || 'Sri Lanka Tour Packages');
      }
      if (heroSub) heroSub.textContent = meta.subtitle || '';
      if (statCount) {
        statCount.textContent = meta.statCountLabel || `${basePool.length} Private Packages`;
      }
      if (statDuration) {
        statDuration.textContent = meta.statDurationLabel || '1 – 18 Days';
      }

      if (heroImg && meta.heroImage && heroImg.getAttribute('src') !== meta.heroImage) {
        heroImg.classList.add('is-fading');
        heroImg.src = meta.heroImage;
        heroImg.alt = `${meta.title || 'Sri Lanka Tour Packages'} — Ceylon Voyage Sri Lanka`;
        window.setTimeout(() => heroImg.classList.remove('is-fading'), 180);
      }

      const isFilteredView = resolved.key !== 'all';
      if (bcParent) bcParent.hidden = !isFilteredView;
      if (bcParentSep) bcParentSep.hidden = !isFilteredView;
      if (bcCurrent) bcCurrent.textContent = isFilteredView ? (meta.label || meta.title) : 'Tours';

      if (meta.seoTitle) document.title = meta.seoTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && meta.seoDescription) metaDesc.setAttribute('content', meta.seoDescription);

      const jsonLdEl = document.getElementById('tours-jsonld');
      if (jsonLdEl) {
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: meta.title || 'Sri Lanka Tour Packages',
          description: meta.seoDescription || meta.subtitle || '',
          url: window.location.href,
          numberOfItems: basePool.length
        };
        jsonLdEl.textContent = JSON.stringify(schema);
      }
    }

    function renderCategoryTabs() {
      if (!tabsEl) return;
      const resolved = DATA.resolveCategoryFilter(activeCategoryParam, activeTypeParam);
      const cats = DATA.categories || [];
      tabsEl.innerHTML = cats.map((c) => {
        let count = TOURS.length;
        if (c.id === 'day-tours') {
          count = TOURS.filter((t) => t.type === 'day').length;
        } else if (c.id !== 'all') {
          count = TOURS.filter((t) => t.category === c.id).length;
        }
        const active = resolved.key === c.id || (c.id === 'all' && resolved.key === 'all');
        return `
          <button
            type="button"
            class="tours-pill${active ? ' is-active' : ''}"
            data-cat-tab="${escapeHtml(c.id)}"
            aria-pressed="${active ? 'true' : 'false'}"
          >
            <span>${escapeHtml(c.shortLabel || c.label)}</span>
            <span class="tours-pill__count">(${count})</span>
          </button>
        `;
      }).join('');
    }

    function renderGrid() {
      if (!gridEl) return;
      let list = DATA.getToursByCategory(activeCategoryParam, activeTypeParam);

      if (durationFilter !== 'all') {
        list = list.filter((t) => matchesDuration(t, durationFilter));
      }
      if (seasonFilter !== 'all') {
        list = list.filter((t) => matchesSeason(t, seasonFilter));
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        list = list.filter((t) => {
          const hay = [
            t.title,
            t.categoryLabel,
            t.duration,
            t.summary,
            t.tagline,
            (t.routeStops || []).map((s) => s.name).join(' '),
            (t.highlights || []).join(' ')
          ].join(' ').toLowerCase();
          return hay.includes(q);
        });
      }

      if (countEl) {
        countEl.textContent = `Showing ${list.length} of ${TOURS.length} Packages`;
      }

      const hasActiveFilter = Boolean(
        (activeCategoryParam && activeCategoryParam !== 'all') ||
        (activeTypeParam && activeTypeParam !== 'all') ||
        durationFilter !== 'all' ||
        seasonFilter !== 'all' ||
        searchQuery.trim().length > 0
      );
      if (resetEl) resetEl.hidden = !hasActiveFilter;
      if (searchClearEl) searchClearEl.hidden = !searchQuery.trim().length;

      if (!list.length) {
        gridEl.innerHTML = `
          <div class="tours-empty">
            <svg class="tours-empty__icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
            </svg>
            <h3 class="tours-empty__title">No preset route matches those exact filters</h3>
            <p class="tours-empty__text">Every Ceylon Voyage itinerary is private and flexible &mdash; we regularly combine coasts, adjust durations, or build a fresh loop around your exact travel dates.</p>
            <div class="tours-empty__actions">
              <button type="button" class="pkg-btn pkg-btn--gold" id="tours-empty-reset">Reset All Filters</button>
              <a class="pkg-btn pkg-btn--outline-dark" href="index.html#book-now">Design a Custom Route &rarr;</a>
            </div>
          </div>
        `;
        const emptyReset = document.getElementById('tours-empty-reset');
        if (emptyReset) emptyReset.addEventListener('click', resetAllFilters);
        return;
      }

      gridEl.innerHTML = list.map(renderTourCard).join('');
    }

    function resetAllFilters() {
      activeCategoryParam = '';
      activeTypeParam = '';
      durationFilter = 'all';
      seasonFilter = 'all';
      searchQuery = '';
      if (durationEl) durationEl.value = 'all';
      if (seasonEl) seasonEl.value = 'all';
      if (searchEl) searchEl.value = '';
      try {
        window.history.replaceState(null, '', 'tours.html');
      } catch {
        // Ignore history errors on file://
      }
      updateHeroAndSeo();
      renderCategoryTabs();
      renderGrid();
    }

    if (tabsEl) {
      tabsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat-tab]');
        if (!btn) return;
        const catId = btn.getAttribute('data-cat-tab') || 'all';
        if (catId === 'all') {
          activeCategoryParam = '';
          activeTypeParam = '';
        } else if (catId === 'day-tours') {
          activeCategoryParam = '';
          activeTypeParam = 'day';
        } else {
          activeCategoryParam = catId;
          activeTypeParam = '';
        }
        try {
          const url = catId === 'all'
            ? 'tours.html'
            : (catId === 'day-tours' ? 'tours.html?type=day' : `tours.html?category=${encodeURIComponent(catId)}`);
          window.history.replaceState(null, '', url);
        } catch {
          // Ignore file:// history errors
        }
        updateHeroAndSeo();
        renderCategoryTabs();
        renderGrid();
      });
    }

    if (durationEl) {
      durationEl.addEventListener('change', (e) => {
        durationFilter = e.target.value || 'all';
        renderGrid();
      });
    }

    if (seasonEl) {
      seasonEl.addEventListener('change', (e) => {
        seasonFilter = e.target.value || 'all';
        renderGrid();
      });
    }

    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        renderGrid();
      });
    }

    if (searchClearEl) {
      searchClearEl.addEventListener('click', () => {
        searchQuery = '';
        if (searchEl) {
          searchEl.value = '';
          searchEl.focus();
        }
        renderGrid();
      });
    }

    if (resetEl) {
      resetEl.addEventListener('click', resetAllFilters);
    }

    if (gridEl) {
      gridEl.addEventListener('click', (e) => {
        const wishBtn = e.target.closest('[data-wish-slug]');
        if (!wishBtn) return;
        e.preventDefault();
        toggleTourSaved(wishBtn.getAttribute('data-wish-slug'));
      });
    }

    currencyListeners.push(() => renderGrid());

    updateHeroAndSeo();
    renderCategoryTabs();
    renderGrid();
  }

  /* ========================================================================
     VIEW 2: DEDICATED PACKAGE DETAIL PAGE (tour-package.html?slug=...)
     ======================================================================== */
  function initDetailView() {
    const params = new URLSearchParams(window.location.search);
    const rawSlug = (params.get('slug') || '').trim();
    const pkg = rawSlug ? DATA.getTourBySlug(rawSlug) : DATA.getTourBySlug('sri-lanka-8-days-classic-tour') || TOURS[0];

    const heroEl = document.getElementById('pkg-hero');
    const notFoundEl = document.getElementById('pkg-not-found');
    const detailWrap = document.getElementById('pkg-detail-content');
    const customizerSection = document.getElementById('pkg-customizer');
    const mobileBar = document.getElementById('pkg-mobile-bar');
    const relatedGrid = document.getElementById('pkg-related-grid');

    if (!pkg) {
      if (heroEl) heroEl.hidden = true;
      if (detailWrap) detailWrap.hidden = true;
      if (customizerSection) customizerSection.hidden = true;
      if (mobileBar) mobileBar.hidden = true;
      if (notFoundEl) notFoundEl.hidden = false;
      document.title = 'Itinerary Not Found | Ceylon Voyage Sri Lanka';
      if (relatedGrid) {
        const featured = TOURS.filter((t) => t.bestseller).slice(0, 3);
        const picks = featured.length === 3 ? featured : TOURS.slice(0, 3);
        relatedGrid.innerHTML = picks.map(renderTourCard).join('');
      }
      return;
    }

    const isDayTour = pkg.type === 'day';
    const tiers = isDayTour ? (SHARED.vehicleTiers || []) : (SHARED.hotelTiers || []);
    let selectedTier = pkg.defaultTier || (isDayTour ? 'sedan' : '4-star');
    if (!tiers.some((t) => t.key === selectedTier) && tiers[0]) {
      selectedTier = tiers[0].key;
    }

    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    /* 1. SEO Title, Meta Description, Canonical, JSON-LD */
    document.title = `${pkg.title} (${pkg.duration}) | Private Sri Lanka Tour · Ceylon Voyage`;
    const routeNames = (pkg.routeStops || []).map((s) => s.name);
    const metaDescText = sanitizeDisplayCopy(
      `${pkg.tagline || pkg.summary} Travel privately across ${routeNames.slice(0, 4).join(', ')} with a licensed local chauffeur-guide and zero forced tourist-shop detours.`
    ).slice(0, 158);
    const metaDescEl = document.querySelector('meta[name="description"]');
    if (metaDescEl) metaDescEl.setAttribute('content', metaDescText);
    const canonEl = document.getElementById('pkg-canonical');
    if (canonEl) canonEl.href = `https://kanchu12345.github.io/agent/tour-package.html?slug=${encodeURIComponent(pkg.slug)}`;

    /* 2. Hero Content */
    const heroImg = document.getElementById('pkg-hero-img');
    if (heroImg) {
      heroImg.src = pkg.heroImage;
      heroImg.alt = pkg.title;
    }

    const bcCat = document.getElementById('pkg-breadcrumb-cat');
    if (bcCat) {
      bcCat.textContent = pkg.categoryLabel;
      bcCat.href = `tours.html?category=${encodeURIComponent(pkg.category)}`;
    }
    setText('pkg-breadcrumb-title', pkg.title);
    setText('pkg-badge-cat', pkg.categoryLabel);
    setText('pkg-badge-duration', pkg.duration);
    if (pkg.bestseller) {
      const sep = document.getElementById('pkg-badge-featured-sep');
      const feat = document.getElementById('pkg-badge-featured');
      if (sep) sep.hidden = false;
      if (feat) feat.hidden = false;
    }
    setText('pkg-title', pkg.title);
    setText('pkg-tagline', sanitizeDisplayCopy(pkg.tagline || pkg.summary));

    const routeStrip = document.getElementById('pkg-route-strip');
    if (routeStrip) {
      routeStrip.innerHTML = (pkg.routeStops || [])
        .map((s) => `<span>${escapeHtml(s.name)}</span>`)
        .join('<span class="sep" aria-hidden="true">&rarr;</span>');
    }

    /* 3. Quick Gallery & Lightbox */
    const galleryItems = (pkg.gallery && pkg.gallery.length ? pkg.gallery : [{ src: pkg.heroImage, alt: pkg.title }])
      .map((item) => (typeof item === 'string' ? { src: item, alt: pkg.title } : item));

    const heroGallery = document.getElementById('pkg-hero-gallery');
    if (heroGallery) {
      const thumbsHtml = galleryItems.slice(0, 4).map((img, idx) => `
        <button type="button" class="pkg-hero-thumb" data-open-lightbox="${idx}" aria-label="View photo ${idx + 1}: ${escapeHtml(img.alt || pkg.title)}">
          <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || pkg.title)}" width="144" height="104" loading="lazy">
        </button>
      `).join('');
      heroGallery.innerHTML = `${thumbsHtml}<button type="button" class="pkg-hero-more" data-open-lightbox="0">+ View Photos (${galleryItems.length})</button>`;
    }

    setupLightbox(galleryItems);

    /* 4. Hero Save & Share Actions */
    const saveBtn = document.getElementById('pkg-save-btn');
    const saveLabel = document.getElementById('pkg-save-label');
    function syncHeroSaveBtn() {
      if (!saveBtn) return;
      const saved = isTourSaved(pkg.slug);
      saveBtn.classList.toggle('is-saved', saved);
      saveBtn.setAttribute('aria-pressed', String(saved));
      if (saveLabel) saveLabel.textContent = saved ? 'Saved in My Trip' : 'Save to My Trip';
    }
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        toggleTourSaved(pkg.slug);
        syncHeroSaveBtn();
      });
    }
    wishlistListeners.push(syncHeroSaveBtn);
    syncHeroSaveBtn();

    const shareBtn = document.getElementById('pkg-share-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const shareUrl = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title: pkg.title, text: pkg.tagline || pkg.title, url: shareUrl });
            return;
          } catch {
            // User cancelled or fallback to copy
          }
        }
        await copyToClipboard(shareUrl);
        showToast('Package link copied to clipboard.');
      });
    }

    /* 5. 6-Tile At-a-Glance Bar */
    const glance = pkg.atAGlance || {};
    setText('pkg-glance-duration', glance.duration || pkg.duration);
    setText('pkg-glance-start', glance.startEnd || pkg.startEnd);
    setText('pkg-glance-pace', glance.pace || pkg.pace);
    setText('pkg-glance-season', glance.bestSeason || pkg.bestSeason);
    setText('pkg-glance-vehicle', glance.vehicleGuide || 'Private AC Vehicle & Licensed Chauffeur-Guide');
    setText('pkg-glance-tier-label', isDayTour ? 'Format' : 'Hotel Tiers');
    setText('pkg-glance-tier', glance.hotelTiers || (isDayTour ? 'Day Excursion · No Overnight' : 'Chauffeur-Only · 3★ · 4★ · 5★'));

    /* 6. Editorial Story & Highlights */
    const storyWrap = document.getElementById('pkg-story-wrap');
    if (storyWrap) {
      const paras = Array.isArray(pkg.storyParagraphs) && pkg.storyParagraphs.length
        ? pkg.storyParagraphs
        : [pkg.summary];
      storyWrap.innerHTML = paras
        .map((p) => `<p class="pkg-lead">${escapeHtml(sanitizeDisplayCopy(p))}</p>`)
        .join('');
    }

    const highlightsEl = document.getElementById('pkg-highlights');
    if (highlightsEl) {
      highlightsEl.innerHTML = (pkg.highlights || [])
        .map((h) => `<li>${escapeHtml(sanitizeDisplayCopy(h))}</li>`)
        .join('');
    }

    /* 7. Clickable Visual Route Stops Strip */
    const stopsEl = document.getElementById('pkg-stops');
    const destLookup = new Map();
    if (stopsEl) {
      const stops = pkg.routeStops || [];
      stops.forEach((s) => {
        if (s.destId) destLookup.set(s.name.toLowerCase(), s.destId);
      });
      stopsEl.innerHTML = stops.map((stop, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const connector = idx < stops.length - 1 ? '<span class="pkg-stop-connector" aria-hidden="true"></span>' : '';
        if (stop.destId) {
          return `
            <a class="pkg-stop-chip" href="destinations.html#destination/${encodeURIComponent(stop.destId)}">
              <span class="pkg-stop-chip__num">${num}</span>
              <span class="pkg-stop-chip__name">${escapeHtml(stop.name)}</span>
              <span class="pkg-stop-chip__arrow" aria-hidden="true">&#8599;</span>
            </a>${connector}
          `;
        }
        return `
          <span class="pkg-stop-chip pkg-stop-chip--static">
            <span class="pkg-stop-chip__num">${num}</span>
            <span class="pkg-stop-chip__name">${escapeHtml(stop.name)}</span>
          </span>${connector}
        `;
      }).join('');
    }

    /* 8. Interactive Itinerary Accordion (Round Tours + Day Tours) */
    const itinHeading = document.getElementById('pkg-itinerary-heading');
    if (itinHeading) {
      itinHeading.innerHTML = isDayTour ? 'Full-Day <em>Schedule</em>' : 'Day-by-Day <em>Itinerary</em>';
    }

    const timelineEl = document.getElementById('pkg-timeline');
    const expandAllBtn = document.getElementById('pkg-expand-all');

    function formatStopLink(stopLabel) {
      const lower = String(stopLabel || '').toLowerCase();
      for (const [name, destId] of destLookup.entries()) {
        if (lower.includes(name)) {
          return `<a href="destinations.html#destination/${encodeURIComponent(destId)}">${escapeHtml(stopLabel)}</a>`;
        }
      }
      return escapeHtml(stopLabel);
    }

    if (timelineEl) {
      timelineEl.classList.toggle('pkg-timeline--day-tour', isDayTour);
      const steps = pkg.itinerary || [];
      timelineEl.innerHTML = steps.map((step, i) => {
        const badgeText = step.badge || step.day || (isDayTour ? `Slot ${i + 1}` : `Day ${String(i + 1).padStart(2, '0')}`);
        const subMeta = step.timeWindow
          ? `${step.timeWindow}${step.drive ? ` · ${step.drive}` : ''}`
          : (step.drive || '');
        const stopHtml = Array.isArray(step.stops) && step.stops.length
          ? step.stops.map(formatStopLink).join(' &middot; ')
          : '';
        const panelId = `pkg-day-panel-${i}`;
        const fourthLabel = isDayTour ? 'Drop-Off' : 'Overnight';
        const fourthVal = isDayTour ? (step.dropOff || pkg.startEnd) : (step.overnight || '');

        return `
          <div class="pkg-day${i === 0 ? ' is-open' : ''}">
            <button type="button" class="pkg-day__trigger" aria-expanded="${i === 0 ? 'true' : 'false'}" aria-controls="${panelId}">
              <span class="pkg-day__left">
                <span class="pkg-day__badge">${escapeHtml(badgeText)}</span>
                <span class="pkg-day__title-wrap">
                  <span class="pkg-day__title">${escapeHtml(step.title)}</span>
                  ${subMeta ? `<span class="pkg-day__drive">${escapeHtml(subMeta)}</span>` : ''}
                </span>
              </span>
              <span class="pkg-day__chev" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </span>
            </button>
            <div class="pkg-day__panel" id="${panelId}">
              <p class="pkg-day__desc">${escapeHtml(sanitizeDisplayCopy(step.desc || ''))}</p>
              <div class="pkg-day__meta">
                ${step.drive ? `
                  <div class="pkg-day__meta-item">
                    <span class="pkg-day__meta-label">${isDayTour ? 'Timing &amp; Drive' : 'Drive'}</span>
                    <span class="pkg-day__meta-val">${escapeHtml(step.drive)}</span>
                  </div>
                ` : ''}
                ${stopHtml ? `
                  <div class="pkg-day__meta-item">
                    <span class="pkg-day__meta-label">Key Stops</span>
                    <span class="pkg-day__meta-val">${stopHtml}</span>
                  </div>
                ` : ''}
                ${step.meals ? `
                  <div class="pkg-day__meta-item">
                    <span class="pkg-day__meta-label">Meals</span>
                    <span class="pkg-day__meta-val">${escapeHtml(step.meals)}</span>
                  </div>
                ` : ''}
                ${fourthVal ? `
                  <div class="pkg-day__meta-item">
                    <span class="pkg-day__meta-label">${fourthLabel}</span>
                    <span class="pkg-day__meta-val">${escapeHtml(fourthVal)}</span>
                  </div>
                ` : ''}
              </div>
              ${step.optionalUpgrade ? `
                <div class="pkg-day__upgrade">
                  <strong>Optional Upgrade:</strong> ${escapeHtml(sanitizeDisplayCopy(step.optionalUpgrade))}
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');

      function syncExpandAllLabel() {
        if (!expandAllBtn) return;
        const items = Array.from(timelineEl.querySelectorAll('.pkg-day'));
        const allOpen = items.length > 0 && items.every((d) => d.classList.contains('is-open'));
        expandAllBtn.textContent = allOpen ? 'Collapse All' : 'Expand All';
        expandAllBtn.setAttribute('aria-expanded', String(allOpen));
      }

      timelineEl.addEventListener('click', (e) => {
        const trigger = e.target.closest('.pkg-day__trigger');
        if (!trigger) return;
        const dayEl = trigger.closest('.pkg-day');
        const open = dayEl.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(open));
        syncExpandAllLabel();
      });

      if (expandAllBtn) {
        expandAllBtn.addEventListener('click', () => {
          const items = Array.from(timelineEl.querySelectorAll('.pkg-day'));
          const shouldOpen = !items.every((d) => d.classList.contains('is-open'));
          items.forEach((d) => {
            d.classList.toggle('is-open', shouldOpen);
            const trig = d.querySelector('.pkg-day__trigger');
            if (trig) trig.setAttribute('aria-expanded', String(shouldOpen));
          });
          syncExpandAllLabel();
        });
      }
      syncExpandAllLabel();
    }

    /* 9. Included / Not Included Tabs (Accessible Role=Tablist + Arrow Keys) */
    let activeIncTab = 'yes';
    const incTabsEl = document.getElementById('pkg-inc-tabs');
    const incListEl = document.getElementById('pkg-inc-list');
    const incPanelEl = document.getElementById('pkg-inc-panel');

    function renderInclusions() {
      if (!incListEl) return;
      const items = activeIncTab === 'yes' ? (pkg.included || []) : (pkg.notIncluded || []);
      incListEl.className = `pkg-inc-list ${activeIncTab === 'yes' ? 'pkg-inc-list--yes' : 'pkg-inc-list--no'}`;
      incListEl.innerHTML = items.map((item) => `<li>${escapeHtml(sanitizeDisplayCopy(item))}</li>`).join('');
      if (incPanelEl) {
        incPanelEl.setAttribute('aria-labelledby', activeIncTab === 'yes' ? 'tab-inc-yes' : 'tab-inc-no');
      }
    }

    if (incTabsEl) {
      const tabBtns = Array.from(incTabsEl.querySelectorAll('[role="tab"]'));
      function activateIncTab(btn) {
        activeIncTab = btn.getAttribute('data-inc') || 'yes';
        tabBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        renderInclusions();
      }
      incTabsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[role="tab"]');
        if (btn) activateIncTab(btn);
      });
      incTabsEl.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const idx = tabBtns.indexOf(document.activeElement);
        const next = tabBtns[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabBtns.length) % tabBtns.length];
        if (next) {
          next.focus();
          activateIncTab(next);
        }
      });
    }
    renderInclusions();

    /* 10. Synchronized Tier Selector (Left Cards + Right Sidebar Pills + Live Pricing) */
    const tiersHeading = document.getElementById('pkg-tiers-heading');
    const tiersHelper = document.getElementById('pkg-tiers-helper');
    const tiersGrid = document.getElementById('pkg-tiers-grid');
    const tiersCaption = document.getElementById('pkg-tiers-caption');
    const sidebarTiers = document.getElementById('pkg-sidebar-tiers');

    if (tiersHeading) {
      tiersHeading.textContent = isDayTour
        ? (SHARED.vehicleTiersHeading || 'Choose Your Private Vehicle')
        : (SHARED.hotelTiersHeading || 'Choose Your Comfort Style');
    }
    if (tiersHelper) {
      tiersHelper.textContent = isDayTour
        ? 'Every day tour is 100% private to your party with hotel pickup, drop-off, fuel, expressway tolls, and chilled drinking water included.'
        : (SHARED.hotelTiersHelper || 'Select a tier below to update the indicative estimate — or mix tiers across different regions when we finalize your custom quote.');
    }
    if (tiersCaption && isDayTour && SHARED.vehicleTiersCaption) {
      tiersCaption.textContent = SHARED.vehicleTiersCaption;
      tiersCaption.hidden = false;
    }
    if (tiersGrid) {
      tiersGrid.classList.toggle('pkg-tiers-grid--day', isDayTour);
    }

    function getSelectedTierObj() {
      return tiers.find((t) => t.key === selectedTier) || tiers[0] || { key: selectedTier, title: selectedTier, shortLabel: selectedTier };
    }

    function renderTierSelectorsAndPrices() {
      const activeTierObj = getSelectedTierObj();
      const usd = DATA.getTierPriceUsd(pkg, selectedTier);
      const formatted = formatMoney(usd, currentCurrency);

      if (tiersGrid) {
        tiersGrid.innerHTML = tiers.map((tier) => {
          const active = tier.key === selectedTier;
          const tUsd = DATA.getTierPriceUsd(pkg, tier.key);
          const tPrice = typeof tUsd === 'number' ? `From ${formatMoney(tUsd, currentCurrency)} pp` : 'Quote on Request';
          const tagLabel = tier.tag || tier.idealParty || '';
          return `
            <button type="button" class="pkg-tier-card${active ? ' is-active' : ''}" data-select-tier="${escapeHtml(tier.key)}" aria-pressed="${active ? 'true' : 'false'}">
              <div class="pkg-tier-card__top">
                <span class="pkg-tier-card__title">${escapeHtml(tier.title)}</span>
                ${tagLabel ? `<span class="pkg-tier-card__tag">${escapeHtml(tagLabel)}</span>` : ''}
              </div>
              <span class="pkg-tier-card__price">${escapeHtml(tPrice)}</span>
              <p class="pkg-tier-card__desc">${escapeHtml(tier.description || '')}</p>
            </button>
          `;
        }).join('');
      }

      if (sidebarTiers) {
        sidebarTiers.innerHTML = tiers.map((tier) => {
          const active = tier.key === selectedTier;
          return `
            <button type="button" class="pkg-sidebar-tier-pill${active ? ' is-active' : ''}" data-select-tier="${escapeHtml(tier.key)}" aria-pressed="${active ? 'true' : 'false'}">
              ${escapeHtml(tier.shortLabel || tier.title)}
            </button>
          `;
        }).join('');
      }

      setText('pkg-price-tier-label', `Indicative Private Estimate · ${activeTierObj.title}`);
      setText('pkg-price-amount', typeof usd === 'number' ? `From ${formatted}` : 'Tailored Quote');
      setText('pkg-mobile-jump-price', typeof usd === 'number' ? `From ${formatted} pp · ${activeTierObj.shortLabel}` : activeTierObj.title);
      setText('pkg-mobile-price', typeof usd === 'number' ? `From ${formatted} pp` : 'Tailored Quote');
      setText('pkg-mobile-sub', isDayTour ? `Full Day · ${activeTierObj.shortLabel}` : `${pkg.days} Days · ${activeTierObj.shortLabel}`);

      const hiddenTier = document.getElementById('quote-selected-tier');
      if (hiddenTier) hiddenTier.value = activeTierObj.title;

      updateClaritySummary(activeTierObj);
      syncCustomizerPricing(activeTierObj);
    }

    function handleTierClick(e) {
      const btn = e.target.closest('[data-select-tier]');
      if (!btn) return;
      selectedTier = btn.getAttribute('data-select-tier') || selectedTier;
      renderTierSelectorsAndPrices();
    }
    if (tiersGrid) tiersGrid.addEventListener('click', handleTierClick);
    if (sidebarTiers) sidebarTiers.addEventListener('click', handleTierClick);
    currencyListeners.push(() => {
      renderTierSelectorsAndPrices();
      renderRelatedPackages();
    });

    /* 10B. International-Level Trip Logistics, Physical Profile, 4-Tier Vehicle Matrix & Practical Essentials */
    const ESSENTIALS = DATA.sharedEssentials || SHARED.sharedEssentials || {};

    function getVehicleMatchForParty(totalGuests) {
      const tiersList = (ESSENTIALS.vehicleMatrix && ESSENTIALS.vehicleMatrix.tiers) || [];
      const count = Math.max(1, Number(totalGuests || 2));
      let idx = 0;
      if (count <= 2) idx = 0;
      else if (count <= 4) idx = 1;
      else if (count <= 8) idx = 2;
      else idx = 3;

      const fallback = [
        { partySize: '1–2 Guests', vehicle: 'Private AC Hybrid Sedan', examples: 'Toyota Prius, Toyota Axio, or Honda Grace', luggage: 'Up to 2 large suitcases + 2 cabin bags' },
        { partySize: '3–4 Guests', vehicle: 'Elevated AC SUV or Flat-Roof KDH Van', examples: 'Mitsubishi Outlander, Toyota Prado, or Toyota HiAce Flat-Roof', luggage: 'Up to 4 large suitcases + 4 cabin bags' },
        { partySize: '5–8 Guests', vehicle: 'Spacious High-Roof AC Van', examples: 'Toyota HiAce KDH High-Roof with reclining seats & dual rear AC', luggage: 'Up to 6–8 large suitcases + daypacks' },
        { partySize: '9+ Guests', vehicle: 'Executive Tourist Mini-Coach', examples: 'Toyota Coaster / Rosa (15–29 seater) with dedicated luggage bay', luggage: 'Full group luggage plus overhead cabin storage' }
      ];
      return {
        index: idx,
        tier: tiersList[idx] || fallback[idx]
      };
    }

    function renderVehicleMatrix(activePartyCount) {
      const container = document.getElementById('pkg-vehicle-matrix');
      if (!container) return;
      const vm = ESSENTIALS.vehicleMatrix;
      if (!vm || !Array.isArray(vm.tiers) || !vm.tiers.length) {
        container.hidden = true;
        return;
      }
      container.hidden = false;
      const matchedIdx = getVehicleMatchForParty(activePartyCount || 2).index;

      container.innerHTML = `
        <div class="pkg-vehicle-matrix__head">
          <span class="pkg-vehicle-matrix__eyebrow">PRIVATE FLEET ALLOCATION</span>
          <h3 class="pkg-vehicle-matrix__title">${escapeHtml(vm.title)}</h3>
          <p class="pkg-vehicle-matrix__sub">${escapeHtml(vm.summary)}</p>
        </div>
        <div class="pkg-vehicle-matrix__grid">
          ${vm.tiers.map((t, idx) => `
            <div class="pkg-vehicle-tier${idx === matchedIdx ? ' is-matched' : ''}" data-vehicle-tier-idx="${idx}">
              <span class="pkg-vehicle-tier__party">${escapeHtml(t.partySize)}</span>
              <span class="pkg-vehicle-tier__name">${escapeHtml(t.vehicle)}</span>
              <span class="pkg-vehicle-tier__models">${escapeHtml(t.examples)}</span>
              <span class="pkg-vehicle-tier__luggage"><strong>Luggage:</strong> ${escapeHtml(t.luggage)}</span>
            </div>
          `).join('')}
        </div>
        ${vm.extras ? `<div class="pkg-vehicle-matrix__foot">${escapeHtml(vm.extras)}</div>` : ''}
      `;
    }

    function renderLogisticsProfile() {
      const grid = document.getElementById('pkg-logistics-grid');
      if (!grid) return;

      const rating = Math.min(5, Math.max(1, Number(pkg.physicalRating || 2)));
      const physicalLabel = sanitizeDisplayCopy(pkg.physicalLabel || `${rating}/5 · Comfortable Sightseeing Pace`);
      const barsHtml = [1, 2, 3, 4, 5].map((n) =>
        `<span class="pkg-activity-bar${n <= rating ? ' is-filled' : ''}" aria-hidden="true"></span>`
      ).join('');

      const approxDistance = sanitizeDisplayCopy(pkg.approxDistanceKm || 'Private Island Loop');
      const avgDailyDrive = sanitizeDisplayCopy(pkg.avgDailyDrive || (pkg.atAGlance && pkg.atAGlance.pace) || pkg.pace || 'Flexible Private Pacing');
      const suitabilityTags = Array.isArray(pkg.suitability) && pkg.suitability.length
        ? pkg.suitability
        : String(pkg.idealFor || 'Couples, Families, Seniors').split(',').map((s) => s.trim()).filter(Boolean);
      const mealBasis = sanitizeDisplayCopy(pkg.mealBasis || (isDayTour ? 'Private Chauffeur Day Tour · Curated Lunch Stops Flexible' : 'Daily Breakfast (BB) · Half-Board Optional'));
      const dietaryNote = sanitizeDisplayCopy(pkg.dietaryNote || 'Vegetarian, vegan, halal, pure-veg, and gluten-free dining readily accommodated.');
      const hotelExamples = sanitizeDisplayCopy(pkg.hotelExamples || (isDayTour ? 'Day Excursion · No Overnight Stay' : 'Handpicked 3★, 4★, or 5★ stays matched to your selected comfort tier.'));
      const packingNote = sanitizeDisplayCopy(pkg.packingNote || 'Pack light breathable cottons, comfortable walking shoes, sun protection, and a modest temple cover-up.');

      grid.innerHTML = `
        <div class="pkg-logistic-tile">
          <span class="pkg-logistic-tile__label">Physical Activity Level</span>
          <span class="pkg-logistic-tile__value">${escapeHtml(physicalLabel)}</span>
          <div class="pkg-activity-meter" aria-label="Physical rating ${rating} out of 5">${barsHtml}</div>
          <span class="pkg-logistic-tile__sub">100% private pacing &mdash; every climb, walk, and morning start adjusts around your comfort.</span>
        </div>
        <div class="pkg-logistic-tile">
          <span class="pkg-logistic-tile__label">Route Distance &amp; Daily Driving</span>
          <span class="pkg-logistic-tile__value">${escapeHtml(approxDistance)}</span>
          <span class="pkg-logistic-tile__sub"><strong>Avg. Drive:</strong> ${escapeHtml(avgDailyDrive)}</span>
        </div>
        <div class="pkg-logistic-tile">
          <span class="pkg-logistic-tile__label">Traveler Suitability</span>
          <div class="pkg-suitability-tags">
            ${suitabilityTags.map((tag) => `<span class="pkg-suitability-tag">${escapeHtml(tag)}</span>`).join('')}
          </div>
          <span class="pkg-logistic-tile__sub">Exclusively private to your party &mdash; never a shared bus or rigid group timetable.</span>
        </div>
        <div class="pkg-logistic-tile">
          <span class="pkg-logistic-tile__label">Meal Plan &amp; Dietary Support</span>
          <span class="pkg-logistic-tile__value">${escapeHtml(mealBasis)}</span>
          <span class="pkg-logistic-tile__sub">${escapeHtml(dietaryNote)}</span>
        </div>
        <div class="pkg-logistic-tile">
          <span class="pkg-logistic-tile__label">${isDayTour ? 'Excursion Format &amp; Pickup' : 'Indicative Stay Style'}</span>
          <span class="pkg-logistic-tile__value">${escapeHtml(isDayTour ? (pkg.startEnd || 'Door-to-Door Private Pickup') : 'Regional Boutique & Heritage Stays')}</span>
          <span class="pkg-logistic-tile__sub">${escapeHtml(hotelExamples)}</span>
        </div>
        <div class="pkg-logistic-tile">
          <span class="pkg-logistic-tile__label">Climate &amp; Packing Note</span>
          <span class="pkg-logistic-tile__value">${escapeHtml((pkg.atAGlance && pkg.atAGlance.bestSeason) || pkg.bestSeason)}</span>
          <span class="pkg-logistic-tile__sub">${escapeHtml(packingNote)}</span>
        </div>
      `;
    }

    function updateClaritySummary(activeTierObj) {
      const box = document.getElementById('pkg-clarity-summary');
      if (!box || !activeTierObj) return;
      const stayCopy = isDayTour
        ? `${activeTierObj.title} (${activeTierObj.idealParty || 'Private Party'}) — ${sanitizeDisplayCopy(pkg.hotelExamples || 'No overnight stay; door-to-door pickup and return drop-off included.')}`
        : (activeTierObj.key === 'chauffeur-only'
          ? 'Chauffeur & Vehicle Only — book your own preferred hotels while we handle all private AC transport, fuel, tolls, and daily guiding.'
          : `${activeTierObj.title} — ${sanitizeDisplayCopy(pkg.hotelExamples || activeTierObj.description || 'Handpicked private accommodations matched to your route.')}`);
      const mealCopy = sanitizeDisplayCopy(
        pkg.mealBasis
          ? `${pkg.mealBasis}. ${pkg.dietaryNote || ''}`
          : (isDayTour
            ? 'Curated local Sri Lankan or coastal lunch stop recommended en route (own account, zero tourist-trap buffets).'
            : 'Daily breakfast included at all booked hotels. Half-board dinner upgrades or dietary requests available on request.')
      );
      const ticketCopy = sanitizeDisplayCopy(
        pkg.ticketGuidance || 'Monument entrance tickets, Kandy–Ella train reservations, and private 4x4 safari jeeps can be paid directly at official counters or pre-bundled transparently in your proposal.'
      );

      box.innerHTML = `
        <div class="pkg-clarity-summary__item">
          <span class="pkg-clarity-summary__label">${isDayTour ? 'Selected Vehicle &amp; Pickup' : 'Selected Stay Style &amp; Examples'}</span>
          <span class="pkg-clarity-summary__val">${escapeHtml(stayCopy)}</span>
        </div>
        <div class="pkg-clarity-summary__item">
          <span class="pkg-clarity-summary__label">Meal Basis &amp; Dietary Note</span>
          <span class="pkg-clarity-summary__val">${escapeHtml(mealCopy)}</span>
        </div>
        <div class="pkg-clarity-summary__item">
          <span class="pkg-clarity-summary__label">Route Ticket &amp; Safari Guidance</span>
          <span class="pkg-clarity-summary__val">${escapeHtml(ticketCopy)}</span>
        </div>
      `;
    }

    function renderPreTripEssentials() {
      const list = document.getElementById('pkg-essentials-list');
      if (!list) return;

      const eta = ESSENTIALS.etaVisaAndMeetGreet;
      const tickets = ESSENTIALS.ticketAndSafariTransparency;
      const dress = ESSENTIALS.templeAndCulturalDressCode;
      const dietary = ESSENTIALS.dietaryOptions;
      const tipping = ESSENTIALS.tippingAndCurrency;
      const cancel = ESSENTIALS.customizationAndCancellation;

      const blocks = [
        {
          title: (eta && eta.title) || 'ETA Visa & CMB Airport Meet-and-Greet',
          routeNoteLabel: null,
          routeNote: null,
          summary: (eta && eta.summary) || '',
          bullets: (eta && eta.details) || []
        },
        {
          title: (tickets && tickets.title) || 'Entrance Ticket, Safari & Scenic Train Transparency',
          routeNoteLabel: 'Specific to This Route',
          routeNote: pkg.ticketGuidance || null,
          summary: (tickets && tickets.summary) || '',
          bullets: (tickets && tickets.points) || []
        },
        {
          title: (dress && dress.title) || 'Temple & Cultural Dress Code',
          routeNoteLabel: 'Route Packing & Climate Guidance',
          routeNote: pkg.packingNote || null,
          summary: (dress && dress.summary) || '',
          bullets: (dress && dress.guidelines) || []
        },
        {
          title: (dietary && dietary.title) || 'Dietary & Allergen Support',
          routeNoteLabel: 'On This Route',
          routeNote: pkg.dietaryNote || null,
          summary: (dietary && dietary.summary) || '',
          bullets: (dietary && dietary.options) || []
        },
        {
          title: (tipping && tipping.title) || 'Currency, Payments & Voluntary Tipping',
          routeNoteLabel: null,
          routeNote: null,
          summary: (tipping && tipping.summary) || '',
          bullets: (tipping && tipping.guidance) || []
        },
        {
          title: (cancel && cancel.title) || 'Flexible Customization, Deposits & Cancellation',
          routeNoteLabel: null,
          routeNote: null,
          summary: (cancel && cancel.summary) || '',
          bullets: (cancel && cancel.terms) || []
        }
      ];

      list.innerHTML = blocks.map((item, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const panelId = `pkg-ess-ans-${idx}`;
        const calloutHtml = item.routeNote
          ? `<div class="pkg-ess-callout"><strong>${escapeHtml(item.routeNoteLabel || 'Route Note')}</strong>${escapeHtml(sanitizeDisplayCopy(item.routeNote))}</div>`
          : '';
        const summaryHtml = item.summary
          ? `<p class="pkg-ess-summary">${escapeHtml(sanitizeDisplayCopy(item.summary))}</p>`
          : '';
        const bulletsHtml = item.bullets && item.bullets.length
          ? `<ul class="pkg-ess-bullets">${item.bullets.map((b) => `<li>${escapeHtml(sanitizeDisplayCopy(b))}</li>`).join('')}</ul>`
          : '';

        return `
          <div class="pkg-faq-item${idx === 0 ? ' is-open' : ''}">
            <button type="button" class="pkg-faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="${panelId}">
              <span class="pkg-faq-trigger__left">
                <span class="pkg-faq-num">${num}</span>
                <span class="pkg-faq-q">${escapeHtml(item.title)}</span>
              </span>
              <span class="pkg-faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="pkg-faq-answer" id="${panelId}">
              ${calloutHtml}
              ${summaryHtml}
              ${bulletsHtml}
            </div>
          </div>
        `;
      }).join('');

      list.addEventListener('click', (e) => {
        const btn = e.target.closest('.pkg-faq-trigger');
        if (!btn) return;
        const item = btn.closest('.pkg-faq-item');
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    }

    renderLogisticsProfile();
    renderVehicleMatrix(2);
    renderPreTripEssentials();

    /* 11. Trust Card (Private Chauffeur-Guide & Zero Forced Detours) */
    const trustGrid = document.getElementById('pkg-trust-grid');
    if (trustGrid && SHARED.trustCard) {
      const cfg = getSiteConfig();
      const license = (cfg.credentials && (cfg.credentials.sltdaLicense || cfg.credentials.sltdaNumber)) || '';
      trustGrid.innerHTML = (SHARED.trustCard.pillars || []).map((pillar) => {
        const badgeText = pillar.id === 'licensed-guide'
          ? (license || pillar.credentialFallback || 'Licensed Local Operator')
          : '';
        return `
          <div class="pkg-trust-pillar">
            <h4 class="pkg-trust-pillar__title">${escapeHtml(pillar.title)}</h4>
            <p class="pkg-trust-pillar__desc">${escapeHtml(pillar.description)}</p>
            ${badgeText ? `<span class="pkg-trust-badge">${escapeHtml(badgeText)}</span>` : ''}
          </div>
        `;
      }).join('');
    }

    /* 12. Package + Shared FAQs Accordion */
    const pkgFaqs = Array.isArray(pkg.faqs) ? pkg.faqs : [];
    const sharedFaqs = Array.isArray(SHARED.sharedFaqs) ? SHARED.sharedFaqs : [];
    const mergedFaqs = pkgFaqs.concat(sharedFaqs).slice(0, 4).map((f) => ({
      q: sanitizeDisplayCopy(f.q),
      a: sanitizeDisplayCopy(f.a)
    }));

    const faqListEl = document.getElementById('pkg-faq-list');
    if (faqListEl) {
      faqListEl.innerHTML = mergedFaqs.map((faq, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const ansId = `pkg-faq-ans-${idx}`;
        return `
          <div class="pkg-faq-item${idx === 0 ? ' is-open' : ''}">
            <button type="button" class="pkg-faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="${ansId}">
              <span class="pkg-faq-trigger__left">
                <span class="pkg-faq-num">${num}</span>
                <span class="pkg-faq-q">${escapeHtml(faq.q)}</span>
              </span>
              <span class="pkg-faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="pkg-faq-answer" id="${ansId}">${escapeHtml(faq.a)}</div>
          </div>
        `;
      }).join('');

      faqListEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.pkg-faq-trigger');
        if (!btn) return;
        const item = btn.closest('.pkg-faq-item');
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    }

    /* Update TouristTrip + FAQPage JSON-LD */
    const jsonLdEl = document.getElementById('pkg-jsonld');
    if (jsonLdEl) {
      const schemaGraph = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'TouristTrip',
            name: pkg.title,
            description: sanitizeDisplayCopy(pkg.tagline || pkg.summary),
            image: `https://kanchu12345.github.io/agent/${pkg.heroImage}`,
            url: `https://kanchu12345.github.io/agent/tour-package.html?slug=${encodeURIComponent(pkg.slug)}`,
            touristType: pkg.idealFor || 'Private travelers',
            itinerary: {
              '@type': 'ItemList',
              itemListElement: (pkg.routeStops || []).map((s, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: s.name
              }))
            },
            provider: {
              '@type': 'TravelAgency',
              name: 'Ceylon Voyage Sri Lanka',
              url: 'https://kanchu12345.github.io/agent/'
            }
          },
          {
            '@type': 'FAQPage',
            mainEntity: mergedFaqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.a
              }
            }))
          }
        ]
      };
      jsonLdEl.textContent = JSON.stringify(schemaGraph);
    }

    /* 13. Right Sticky Quote Form, Bottom Package Customizer & Complete Auto-Filled WhatsApp Engine */
    setText('pkg-selected-title', pkg.title);
    const slugInput = document.getElementById('quote-package-slug');
    const titleInput = document.getElementById('quote-package-title');
    if (slugInput) slugInput.value = pkg.slug;
    if (titleInput) titleInput.value = pkg.title;

    const custTierSelect = document.getElementById('cust-tier-select');
    const custTierLabel = document.getElementById('cust-tier-label');
    const custDate = document.getElementById('cust-date');
    const custAdults = document.getElementById('cust-adults');
    const custChildren = document.getElementById('cust-children');
    const custPickup = document.getElementById('cust-pickup');
    const custDietary = document.getElementById('cust-dietary');
    const custName = document.getElementById('cust-name');
    const custCountry = document.getElementById('cust-country');
    const custEmail = document.getElementById('cust-email');
    const custNotes = document.getElementById('cust-notes');
    const custForm = document.getElementById('pkg-customizer-form');
    const custWaBtn = document.getElementById('pkg-customizer-wa-btn');
    const custCopyBtn = document.getElementById('pkg-customizer-copy-btn');
    const custStatus = document.getElementById('pkg-cust-status');

    const sideName = document.getElementById('quote-name');
    const sideContact = document.getElementById('quote-contact');
    const sideDate = document.getElementById('quote-date');
    const sideTravelers = document.getElementById('quote-travelers');
    const sideNotes = document.getElementById('quote-notes');

    if (custTierLabel) {
      custTierLabel.textContent = isDayTour ? 'Private Vehicle Tier' : 'Hotel Comfort Tier';
    }
    if (custTierSelect) {
      custTierSelect.innerHTML = tiers.map((t) =>
        `<option value="${escapeHtml(t.key)}">${escapeHtml(t.title)}</option>`
      ).join('');
      custTierSelect.value = selectedTier;
      custTierSelect.addEventListener('change', (e) => {
        selectedTier = e.target.value || selectedTier;
        renderTierSelectorsAndPrices();
      });
    }

    function getPartyTotals() {
      const adults = Math.max(1, Number((custAdults && custAdults.value) || 2));
      const children = Math.max(0, Number((custChildren && custChildren.value) || 0));
      return {
        adults,
        children,
        totalGuests: adults + children
      };
    }

    function syncCustomizerPricing(activeTierObj) {
      if (custTierSelect && custTierSelect.value !== selectedTier) {
        custTierSelect.value = selectedTier;
      }
      const usd = DATA.getTierPriceUsd(pkg, selectedTier);
      const { adults, children, totalGuests } = getPartyTotals();
      const partyDesc = children > 0
        ? `${adults} ${adults === 1 ? 'Adult' : 'Adults'}, ${children} ${children === 1 ? 'Child' : 'Children'}`
        : `${adults} ${adults === 1 ? 'Adult' : 'Adults'}`;

      const vehicleMatch = getVehicleMatchForParty(totalGuests).tier;
      renderVehicleMatrix(totalGuests);

      setText('cust-summary-tier', `${activeTierObj.title} · ${currentCurrency}`);
      setText('cust-summary-vehicle', `Matched Vehicle (${vehicleMatch.partySize}): ${vehicleMatch.vehicle}`);
      if (typeof usd === 'number') {
        const ppText = `From ${formatMoney(usd, currentCurrency)} pp`;
        const estTotalUsd = Math.round(usd * adults + usd * 0.5 * children);
        setText('cust-summary-pp', ppText);
        setText('cust-summary-total', `Indicative Total (${partyDesc}): ${formatMoney(estTotalUsd, currentCurrency)}`);
      } else {
        setText('cust-summary-pp', 'Tailored Quote');
        setText('cust-summary-total', `Party: ${partyDesc}`);
      }
    }

    /* Two-way field sync between Right Sticky Sidebar & Bottom Customizer */
    function bindTwoWay(a, b, evt = 'input') {
      if (!a || !b) return;
      a.addEventListener(evt, () => { b.value = a.value; });
      b.addEventListener(evt, () => { a.value = b.value; });
    }
    bindTwoWay(sideName, custName, 'input');
    bindTwoWay(sideContact, custEmail, 'input');
    bindTwoWay(sideDate, custDate, 'change');
    bindTwoWay(sideNotes, custNotes, 'input');

    function syncSidebarTravelersFromCustomizer() {
      if (!sideTravelers) return;
      const { totalGuests } = getPartyTotals();
      sideTravelers.value = totalGuests <= 1
        ? '1 Guest'
        : (totalGuests === 2 ? '2 Guests' : (totalGuests <= 4 ? '3–4 Guests' : (totalGuests <= 6 ? '5–6 Guests' : '7+ Guests')));
    }

    if (custAdults) {
      custAdults.addEventListener('change', () => {
        syncCustomizerPricing(getSelectedTierObj());
        syncSidebarTravelersFromCustomizer();
      });
    }
    if (custChildren) {
      custChildren.addEventListener('change', () => {
        syncCustomizerPricing(getSelectedTierObj());
        syncSidebarTravelersFromCustomizer();
      });
    }
    if (sideTravelers) {
      sideTravelers.addEventListener('change', () => {
        const val = sideTravelers.value;
        const map = { '1 Guest': '1', '2 Guests': '2', '3–4 Guests': '4', '5–6 Guests': '6', '7+ Guests': '9' };
        if (custAdults && map[val]) {
          custAdults.value = map[val];
          if (custChildren) custChildren.value = '0';
          syncCustomizerPricing(getSelectedTierObj());
        }
      });
    }

    const waBtn = document.getElementById('pkg-wa-btn');
    const waBtnLabel = document.getElementById('pkg-wa-btn-label');
    const mobileWaBtn = document.getElementById('pkg-mobile-wa');
    const mobileWaLabel = document.getElementById('pkg-mobile-wa-label');
    const waNotice = document.getElementById('pkg-wa-notice');

    if (waBtnLabel) waBtnLabel.textContent = 'Customize via WhatsApp';
    if (mobileWaLabel) mobileWaLabel.textContent = 'WhatsApp';

    function getSelectedAddons() {
      if (!custForm) return [];
      return Array.from(custForm.querySelectorAll('input[name="addons"]:checked')).map((el) => el.value);
    }

    function buildInquirySummary() {
      const nameVal = (custName && custName.value.trim()) || (sideName && sideName.value.trim()) || '';
      const contactVal = (custEmail && custEmail.value.trim()) || (sideContact && sideContact.value.trim()) || '';
      const countryVal = (custCountry && custCountry.value.trim()) || '';
      const dateVal = (custDate && custDate.value) || (sideDate && sideDate.value) || 'Flexible';
      const { adults, children, totalGuests } = getPartyTotals();
      const guestsVal = children > 0
        ? `${adults} ${adults === 1 ? 'Adult' : 'Adults'}, ${children} ${children === 1 ? 'Child' : 'Children'}`
        : `${adults} ${adults === 1 ? 'Adult' : 'Adults'}`;
      const vehicleMatch = getVehicleMatchForParty(totalGuests).tier;
      const vehicleLine = `${vehicleMatch.vehicle} (${vehicleMatch.examples} | ${vehicleMatch.luggage})`;
      const pickupVal = (custPickup && custPickup.value.trim()) || 'CMB Airport / Hotel (To confirm)';
      const dietaryVal = (custDietary && custDietary.value) || 'Standard';
      const addons = getSelectedAddons();
      const notesVal = (custNotes && custNotes.value.trim()) || (sideNotes && sideNotes.value.trim()) || 'None yet';

      const tierObj = getSelectedTierObj();
      const usd = DATA.getTierPriceUsd(pkg, selectedTier);
      const estPp = typeof usd === 'number' ? `From ${formatMoney(usd, currentCurrency)} pp` : 'Tailored Quote';
      const estTotal = typeof usd === 'number'
        ? formatMoney(Math.round(usd * adults + usd * 0.5 * children), currentCurrency)
        : 'On Request';

      const routeLine = (pkg.routeStops || []).map((s) => s.name).join(' -> ');
      const distanceLine = sanitizeDisplayCopy(pkg.approxDistanceKm || '');
      const savedTourTitles = getSavedTourSlugs()
        .map((s) => TOURS_BY_SLUG[s] && TOURS_BY_SLUG[s].title)
        .filter(Boolean);
      const savedPlaceNames = getSavedPlaceIds().map(formatPlaceLabel);

      const lines = [
        'Hello Ceylon Voyage Sri Lanka, I would like a tailored private quote:',
        '',
        `Package: ${pkg.title}`,
        `Category & Duration: ${pkg.categoryLabel} (${pkg.duration})`,
        `Route: ${routeLine}`,
        ...(distanceLine ? [`Approx. Route Distance: ${distanceLine}`] : []),
        `Package Link: ${window.location.href}`,
        '',
        `Selected Tier: ${tierObj.title}`,
        `Indicative Estimate (${currentCurrency}): ${estPp} (Est. Party Total: ${estTotal})`,
        `Arrival / Tour Date: ${dateVal}`,
        `Guests: ${guestsVal}`,
        `Recommended Private Vehicle: ${vehicleLine}`,
        `Pick-Up Point / Flight: ${pickupVal}`,
        `Dietary Preference: ${dietaryVal}`,
        `Optional Add-Ons: ${addons.length ? addons.join(', ') : 'None selected'}`
      ];

      if (nameVal || countryVal || contactVal) {
        lines.push('');
        if (nameVal) lines.push(`Traveler Name: ${nameVal}`);
        if (countryVal) lines.push(`Country: ${countryVal}`);
        if (contactVal) lines.push(`Email / Contact: ${contactVal}`);
      }

      if (notesVal && notesVal !== 'None yet') {
        lines.push(`Custom Notes: ${notesVal}`);
      }

      if (savedTourTitles.length || savedPlaceNames.length) {
        lines.push('');
        if (savedTourTitles.length) lines.push(`My Trip Saved Tours: ${savedTourTitles.join(' | ')}`);
        if (savedPlaceNames.length) lines.push(`My Trip Saved Places: ${savedPlaceNames.join(', ')}`);
      }

      return lines.join('\n');
    }

    /* Smart WhatsApp Preview Modal Controller */
    const waModal = document.getElementById('pkg-wa-modal');
    const waModalPreview = document.getElementById('pkg-wa-modal-preview');
    const waModalOpenLink = document.getElementById('pkg-wa-modal-open');
    const waModalCopyBtn = document.getElementById('pkg-wa-modal-copy');
    const waModalDeskBtn = document.getElementById('pkg-wa-modal-desk');
    let lastWaTrigger = null;

    function closeWaModal() {
      if (!waModal) return;
      waModal.classList.remove('is-open');
      waModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastWaTrigger && typeof lastWaTrigger.focus === 'function') lastWaTrigger.focus();
    }

    function openWaPreviewModal(message, triggerEl) {
      if (!waModal) return;
      lastWaTrigger = triggerEl || document.activeElement;
      if (waModalPreview) waModalPreview.textContent = message;
      if (waModalOpenLink) {
        waModalOpenLink.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
      }
      waModal.classList.add('is-open');
      waModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const closeBtn = waModal.querySelector('.pkg-wa-modal__close');
      if (closeBtn) closeBtn.focus();
    }

    if (waModal) {
      waModal.querySelectorAll('[data-wa-modal-close]').forEach((el) => {
        el.addEventListener('click', closeWaModal);
      });
      if (waModalCopyBtn) {
        waModalCopyBtn.addEventListener('click', async () => {
          const text = (waModalPreview && waModalPreview.textContent) || buildInquirySummary();
          await copyToClipboard(text);
          showToast('Complete WhatsApp inquiry copied to clipboard.');
        });
      }
      if (waModalDeskBtn) {
        waModalDeskBtn.addEventListener('click', () => {
          closeWaModal();
          const formEl = document.getElementById('pkg-quote-form');
          if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (sideName) sideName.focus();
        });
      }
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && waModal.classList.contains('is-open')) closeWaModal();
      });
    }

    function handleWhatsAppAction(e) {
      const summary = buildInquirySummary();
      const digits = getWhatsappDigits();
      if (digits) {
        window.open(`https://wa.me/${digits}?text=${encodeURIComponent(summary)}`, '_blank', 'noopener,noreferrer');
        return;
      }
      openWaPreviewModal(summary, e && e.currentTarget);
    }

    if (waBtn) waBtn.addEventListener('click', handleWhatsAppAction);
    if (mobileWaBtn) mobileWaBtn.addEventListener('click', handleWhatsAppAction);
    if (custWaBtn) custWaBtn.addEventListener('click', handleWhatsAppAction);

    if (custCopyBtn) {
      custCopyBtn.addEventListener('click', async () => {
        await copyToClipboard(buildInquirySummary());
        showToast('Complete trip brief copied to clipboard.');
      });
    }

    if (custForm) {
      custForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const summary = buildInquirySummary();
        try {
          window.sessionStorage.setItem('ceylon_voyage_last_inquiry', summary);
        } catch {
          // Ignore storage error
        }
        await copyToClipboard(summary);
        if (custStatus) {
          custStatus.textContent = `Your tailored brief for ${pkg.title} (${getSelectedTierObj().title}) is compiled and copied for our Colombo Desk. Use WhatsApp above or submit the sidebar form for direct email confirmation.`;
          custStatus.hidden = false;
        }
        showToast('Online Desk proposal summary prepared.');
      });
    }

    const mobileEnquireBtn = document.getElementById('pkg-mobile-enquire');
    if (mobileEnquireBtn) {
      mobileEnquireBtn.addEventListener('click', () => {
        const formEl = document.getElementById('pkg-quote-form');
        const nameInput = document.getElementById('quote-name');
        if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (nameInput) window.setTimeout(() => nameInput.focus(), 350);
      });
    }

    const quoteForm = document.getElementById('pkg-quote-form');
    const confirmBox = document.getElementById('pkg-form-confirm');
    const confirmBody = document.getElementById('pkg-form-confirm-body');
    const copySummaryBtn = document.getElementById('pkg-copy-summary-btn');
    let lastSubmittedSummary = '';

    if (quoteForm) {
      quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameEl = document.getElementById('quote-name');
        const contactEl = document.getElementById('quote-contact');
        const nameErr = document.getElementById('quote-name-error');
        const contactErr = document.getElementById('quote-contact-error');

        let valid = true;
        if (!nameEl.value.trim()) {
          nameEl.setAttribute('aria-invalid', 'true');
          if (nameErr) nameErr.textContent = 'Please enter your name so we know how to address your itinerary.';
          valid = false;
        } else {
          nameEl.removeAttribute('aria-invalid');
          if (nameErr) nameErr.textContent = '';
        }

        if (!contactEl.value.trim()) {
          contactEl.setAttribute('aria-invalid', 'true');
          if (contactErr) contactErr.textContent = 'Please add an email address or WhatsApp number so our planner can send your quote.';
          valid = false;
        } else {
          contactEl.removeAttribute('aria-invalid');
          if (contactErr) contactErr.textContent = '';
        }

        if (!valid) {
          (nameEl.getAttribute('aria-invalid') === 'true' ? nameEl : contactEl).focus();
          return;
        }

        lastSubmittedSummary = buildInquirySummary();
        try {
          window.sessionStorage.setItem('ceylon_voyage_last_inquiry', lastSubmittedSummary);
        } catch {
          // Ignore storage error
        }

        const tierObj = getSelectedTierObj();
        if (confirmBody) {
          confirmBody.textContent = `Thank you, ${nameEl.value.trim()}. Your tailored request for ${pkg.title} (${tierObj.title}) has been prepared for our Colombo desk with zero obligation.`;
        }
        if (confirmBox) confirmBox.hidden = false;
        if (waNotice) waNotice.hidden = true;
        showToast('Custom quote inquiry prepared.');
      });
    }

    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', async () => {
        await copyToClipboard(lastSubmittedSummary || buildInquirySummary());
        showToast('Inquiry summary copied.');
      });
    }

    /* 14. Related Packages Row (3 Cards) */
    function renderRelatedPackages() {
      if (!relatedGrid) return;
      const related = DATA.getRelatedTours(pkg.slug, 3);
      relatedGrid.innerHTML = related.map(renderTourCard).join('');
    }
    if (relatedGrid) {
      relatedGrid.addEventListener('click', (e) => {
        const wishBtn = e.target.closest('[data-wish-slug]');
        if (!wishBtn) return;
        e.preventDefault();
        toggleTourSaved(wishBtn.getAttribute('data-wish-slug'));
      });
    }

    /* 15. Auto-Hiding Sticky Mobile Bottom Bar via IntersectionObserver */
    if (mobileBar && 'IntersectionObserver' in window) {
      const formTarget = document.getElementById('pkg-quote-form');
      const footerTarget = document.getElementById('site-footer') || document.querySelector('.site-footer');
      const intersecting = new Set();

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersecting.add(entry.target);
          } else {
            intersecting.delete(entry.target);
          }
        });
        mobileBar.classList.toggle('is-hidden', intersecting.size > 0);
      }, { threshold: 0.08 });

      if (formTarget) observer.observe(formTarget);
      if (footerTarget) observer.observe(footerTarget);
    }

    renderTierSelectorsAndPrices();
    renderRelatedPackages();
  }

  /* ---------- Accessible Photo Lightbox ---------- */
  function setupLightbox(items) {
    const lightbox = document.getElementById('pkg-lightbox');
    if (!lightbox || !items.length) return;

    const imgEl = document.getElementById('pkg-lightbox-img');
    const captionEl = document.getElementById('pkg-lightbox-caption');
    const counterEl = document.getElementById('pkg-lightbox-counter');
    const closeBtn = document.getElementById('pkg-lightbox-close');
    const prevBtn = document.getElementById('pkg-lightbox-prev');
    const nextBtn = document.getElementById('pkg-lightbox-next');

    let currentIdx = 0;
    let lastTrigger = null;

    function showSlide(index) {
      currentIdx = (index + items.length) % items.length;
      const item = items[currentIdx];
      if (imgEl) {
        imgEl.src = item.src;
        imgEl.alt = item.alt || '';
      }
      if (captionEl) captionEl.textContent = item.alt || '';
      if (counterEl) counterEl.textContent = `${currentIdx + 1} / ${items.length}`;
    }

    function openLightbox(idx, triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      showSlide(idx);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-lightbox]');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-open-lightbox') || 0);
      openLightbox(idx, btn);
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIdx + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showSlide(currentIdx - 1);
      else if (e.key === 'ArrowRight') showSlide(currentIdx + 1);
    });
  }

  /* ---------- Bootstrap ---------- */
  hydrateSiteConfig();
  bindCurrencyControls();
  setupWishlistDrawer();

  const view = document.body.getAttribute('data-tours-view');
  if (view === 'hub') {
    initHubView();
  } else if (view === 'detail') {
    initDetailView();
  }

  updateWishlistUI();
})();
