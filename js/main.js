/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Interactive Homepage Script
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '821065858512';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  /* ------------------------------------------------------------------------
     1. Sticky Header, Scroll Progress & Active Section Tracking
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"], .mobile-nav-link[href^="#"]'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function updateHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 40);
    if (scrollProgress) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer & Multi-Dropdowns
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');
  const navDropdowns = Array.from(document.querySelectorAll('[data-nav-dropdown]'));
  const mobileDropdowns = Array.from(document.querySelectorAll('[data-mobile-dropdown]'));

  function setDrawerOpen(isOpen) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      setDrawerOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawerOpen(false)));
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1180 && mobileDrawer.classList.contains('is-open')) setDrawerOpen(false);
    });

    // Touch swipe-right to close mobile drawer
    let drawerTouchX = 0;
    mobileDrawer.addEventListener('touchstart', (e) => {
      drawerTouchX = e.changedTouches[0].clientX;
    }, { passive: true });
    mobileDrawer.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - drawerTouchX;
      if (dx > 60 && mobileDrawer.classList.contains('is-open')) setDrawerOpen(false);
    }, { passive: true });
  }

  function closeAllDesktopDropdowns(except = null) {
    navDropdowns.forEach((dd) => {
      if (dd === except) return;
      dd.classList.remove('is-open');
      const trig = dd.querySelector('.nav-dropdown__trigger');
      if (trig) trig.setAttribute('aria-expanded', 'false');
      dd.querySelectorAll('[data-nav-submenu]').forEach((sub) => {
        sub.classList.remove('is-open');
        const subTrig = sub.querySelector('.dropdown-submenu__trigger');
        if (subTrig) subTrig.setAttribute('aria-expanded', 'false');
      });
    });
  }

  navDropdowns.forEach((dd) => {
    const trigger = dd.querySelector('.nav-dropdown__trigger');
    const items = Array.from(dd.querySelectorAll('.dropdown-link'));
    const submenus = Array.from(dd.querySelectorAll('[data-nav-submenu]'));
    if (!trigger) return;

    const setOpen = (open) => {
      if (open) closeAllDesktopDropdowns(dd);
      dd.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      if (!open) {
        submenus.forEach((sub) => {
          sub.classList.remove('is-open');
          const subTrig = sub.querySelector('.dropdown-submenu__trigger');
          if (subTrig) subTrig.setAttribute('aria-expanded', 'false');
        });
      }
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!dd.classList.contains('is-open'));
    });

    submenus.forEach((sub) => {
      const subTrig = sub.querySelector('.dropdown-submenu__trigger');
      if (!subTrig) return;
      subTrig.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !sub.classList.contains('is-open');
        submenus.forEach((other) => {
          if (other !== sub) {
            other.classList.remove('is-open');
            const ot = other.querySelector('.dropdown-submenu__trigger');
            if (ot) ot.setAttribute('aria-expanded', 'false');
          }
        });
        sub.classList.toggle('is-open', willOpen);
        subTrig.setAttribute('aria-expanded', String(willOpen));
      });
    });

    dd.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
        const idx = items.indexOf(document.activeElement);
        const next = items[(idx + 1) % items.length];
        if (next) next.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const idx = items.indexOf(document.activeElement);
        const prev = items[(idx - 1 + items.length) % items.length];
        if (prev) prev.focus();
      } else if (e.key === 'Escape') {
        setOpen(false);
        trigger.focus();
      }
    });

    dd.querySelectorAll('a.dropdown-link').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  });

  document.addEventListener('click', (e) => {
    if (!navDropdowns.some((dd) => dd.contains(e.target))) {
      closeAllDesktopDropdowns();
    }
  });

  mobileDropdowns.forEach((mdd) => {
    const trigger = mdd.querySelector('.mobile-dropdown__trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !mdd.classList.contains('is-open');
      mobileDropdowns.forEach((other) => {
        if (other !== mdd) {
          other.classList.remove('is-open');
          const otherTrig = other.querySelector('.mobile-dropdown__trigger');
          if (otherTrig) otherTrig.setAttribute('aria-expanded', 'false');
        }
      });
      mdd.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.querySelectorAll('[data-mobile-subgroup]').forEach((group) => {
    const trigger = group.querySelector('.mobile-sub-group__trigger');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !group.classList.contains('is-open');
      group.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Pre-select booking tour/service when clicking Tailor-Made, Transfers, or Accommodations
  document.querySelectorAll('[data-booking-tour]').forEach((link) => {
    link.addEventListener('click', () => {
      const select = document.getElementById('booking-tour-type');
      const val = link.getAttribute('data-booking-tour');
      if (select && val) {
        select.value = val;
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Cinematic Hero Slider
     ------------------------------------------------------------------------ */
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const heroDots = Array.from(document.querySelectorAll('.hero-dot'));
  let slideIdx = 0;
  let slideTimer = null;

  function showSlide(index) {
    if (!heroSlides.length) return;
    slideIdx = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => {
      const active = i === slideIdx;
      s.classList.toggle('is-active', active);
      s.setAttribute('aria-hidden', String(!active));
    });
    heroDots.forEach((d, i) => {
      const active = i === slideIdx;
      d.classList.toggle('is-active', active);
      d.setAttribute('aria-selected', String(active));
    });
  }

  function startSlider() {
    if (prefersReducedMotion || heroSlides.length < 2) return;
    if (slideTimer) window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => showSlide(slideIdx + 1), 6500);
  }

  heroDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      startSlider();
    });
  });

  if (heroSlides.length) {
    showSlide(0);
    startSlider();

    // Touch swipe support on Hero slider
    const heroEl = document.getElementById('home');
    if (heroEl) {
      let heroTouchX = 0;
      heroEl.addEventListener('touchstart', (e) => { heroTouchX = e.changedTouches[0].clientX; }, { passive: true });
      heroEl.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - heroTouchX;
        if (Math.abs(dx) > 50) {
          showSlide(dx < 0 ? slideIdx + 1 : slideIdx - 1);
          startSlider();
        }
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     4A. Sri Lanka Round Tours Staggered Portrait Carousel (8 items)
     ------------------------------------------------------------------------ */
  const roundStaggerCards = Array.from(document.querySelectorAll('#round-stagger-carousel [data-round-group]'));
  const roundStaggerPrev = document.getElementById('round-stagger-prev');
  const roundStaggerNext = document.getElementById('round-stagger-next');
  const roundStaggerToggleAll = document.getElementById('round-stagger-toggle-all');
  let roundGroup = 0;
  let showingAllRounds = false;

  function renderRoundStaggerTours() {
    roundStaggerCards.forEach((card) => {
      const grp = Number(card.getAttribute('data-round-group'));
      const show = showingAllRounds || grp === roundGroup;
      card.classList.toggle('is-hidden-slide', !show);
      if (show) card.classList.add('is-visible');
    });
    if (roundStaggerToggleAll) {
      roundStaggerToggleAll.textContent = showingAllRounds ? 'Show 4-Card Carousel' : 'View More Tours →';
    }
  }

  if (roundStaggerPrev && roundStaggerNext) {
    roundStaggerPrev.addEventListener('click', () => { showingAllRounds = false; roundGroup = (roundGroup + 1) % 2; renderRoundStaggerTours(); });
    roundStaggerNext.addEventListener('click', () => { showingAllRounds = false; roundGroup = (roundGroup + 1) % 2; renderRoundStaggerTours(); });
  }
  if (roundStaggerToggleAll) {
    roundStaggerToggleAll.addEventListener('click', () => { showingAllRounds = !showingAllRounds; renderRoundStaggerTours(); });
  }

  /* ------------------------------------------------------------------------
     4B. Sri Lanka Day Tours Staggered Portrait Carousel (8 items)
     ------------------------------------------------------------------------ */
  const dayCards = Array.from(document.querySelectorAll('#day-tours-carousel [data-day-group]'));
  const dayPrev = document.getElementById('day-tours-prev');
  const dayNext = document.getElementById('day-tours-next');
  const dayToggleAll = document.getElementById('day-tours-toggle-all');
  let dayGroup = 0;
  let showingAllDays = false;

  function renderDayTours() {
    dayCards.forEach((card) => {
      const grp = Number(card.getAttribute('data-day-group'));
      const show = showingAllDays || grp === dayGroup;
      card.classList.toggle('is-hidden-slide', !show);
      if (show) card.classList.add('is-visible');
    });
    if (dayToggleAll) {
      dayToggleAll.textContent = showingAllDays ? 'Show 4-Card Carousel' : 'View More Tours →';
    }
  }

  if (dayPrev && dayNext) {
    dayPrev.addEventListener('click', () => { showingAllDays = false; dayGroup = (dayGroup + 1) % 2; renderDayTours(); });
    dayNext.addEventListener('click', () => { showingAllDays = false; dayGroup = (dayGroup + 1) % 2; renderDayTours(); });
  }
  if (dayToggleAll) {
    dayToggleAll.addEventListener('click', () => { showingAllDays = !showingAllDays; renderDayTours(); });
  }

  /* ------------------------------------------------------------------------
     5. Client Testimonials Responsive Slider (Mouse, Keyboard & Touch)
     ------------------------------------------------------------------------ */
  const testiSlider = document.getElementById('testimonial-slider');
  const testiCards = Array.from(document.querySelectorAll('#testimonial-track .testimonial-card'));
  const testiDots = Array.from(document.querySelectorAll('#testi-dots .testi-dot'));
  const testiPrev = document.getElementById('testi-prev');
  const testiNext = document.getElementById('testi-next');
  let testiIdx = 0;
  let testiTimer = null;

  function showTestimonial(idx) {
    if (!testiCards.length) return;
    testiIdx = (idx + testiCards.length) % testiCards.length;
    testiCards.forEach((c, i) => c.classList.toggle('is-active', i === testiIdx));
    testiDots.forEach((d, i) => {
      const active = i === testiIdx;
      d.classList.toggle('is-active', active);
      d.setAttribute('aria-selected', String(active));
    });
  }

  function startTestiAutoplay() {
    if (prefersReducedMotion || testiCards.length < 2) return;
    stopTestiAutoplay();
    testiTimer = window.setInterval(() => showTestimonial(testiIdx + 1), 7000);
  }

  function stopTestiAutoplay() {
    if (testiTimer) { window.clearInterval(testiTimer); testiTimer = null; }
  }

  if (testiPrev) testiPrev.addEventListener('click', () => { showTestimonial(testiIdx - 1); startTestiAutoplay(); });
  if (testiNext) testiNext.addEventListener('click', () => { showTestimonial(testiIdx + 1); startTestiAutoplay(); });
  testiDots.forEach((d, i) => d.addEventListener('click', () => { showTestimonial(i); startTestiAutoplay(); }));

  if (testiSlider) {
    testiSlider.addEventListener('mouseenter', stopTestiAutoplay);
    testiSlider.addEventListener('mouseleave', startTestiAutoplay);
    testiSlider.addEventListener('focusin', stopTestiAutoplay);
    testiSlider.addEventListener('focusout', startTestiAutoplay);
    testiSlider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showTestimonial(testiIdx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showTestimonial(testiIdx + 1); }
    });

    let testiTouchX = 0;
    testiSlider.addEventListener('touchstart', (e) => { testiTouchX = e.changedTouches[0].clientX; }, { passive: true });
    testiSlider.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - testiTouchX;
      if (Math.abs(dx) > 45) {
        showTestimonial(dx < 0 ? testiIdx + 1 : testiIdx - 1);
        startTestiAutoplay();
      }
    }, { passive: true });

    startTestiAutoplay();
  }

  /* ------------------------------------------------------------------------
     5B. Smooth FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const t = other.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Glass Inquiry Form Validation + WhatsApp Enquiry
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('booking-form');
  const tourTypeSelect = document.getElementById('booking-tour-type');
  const destinationSelect = document.getElementById('booking-destination');
  const travelDateInput = document.getElementById('booking-date');
  const travellersInput = document.getElementById('booking-travellers');
  const nameInput = document.getElementById('booking-name');
  const bookingStatus = document.getElementById('booking-status');

  if (travelDateInput) {
    const now = new Date();
    travelDateInput.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  function setError(el, msg) {
    if (!el) return;
    el.classList.toggle('is-invalid', Boolean(msg));
    const err = document.getElementById(`${el.id}-error`);
    if (err) err.textContent = msg || '';
  }

  function clearStatus() {
    if (!bookingStatus) return;
    bookingStatus.className = 'booking-status';
    bookingStatus.innerHTML = '';
  }

  const bookingWhatsappBtn = document.getElementById('booking-whatsapp-btn');
  const contactInput = document.getElementById('booking-contact');

  function validateAndBuildBooking() {
    clearStatus();

    const tourType = tourTypeSelect ? tourTypeSelect.value.trim() : '';
    const destination = destinationSelect ? destinationSelect.value.trim() : '';
    const dateVal = travelDateInput ? travelDateInput.value.trim() : '';
    const travellers = Number.parseInt(travellersInput ? travellersInput.value : '', 10);
    const guestName = nameInput ? nameInput.value.trim() : '';
    const guestContact = contactInput ? contactInput.value.trim() : '';

    let ok = true;
    if (!tourType) { setError(tourTypeSelect, 'Please choose a tour category or service.'); ok = false; }
    if (!destination) { setError(destinationSelect, 'Please choose a destination.'); ok = false; }
    if (!dateVal) {
      setError(travelDateInput, 'Please select your travel date.');
      ok = false;
    } else if (travelDateInput.min && dateVal < travelDateInput.min) {
      setError(travelDateInput, 'Please choose today or a future date.');
      ok = false;
    }
    if (Number.isNaN(travellers) || travellers < 1 || travellers > 30) {
      setError(travellersInput, 'Enter between 1 and 30 travellers.');
      ok = false;
    }

    if (!ok) {
      if (bookingStatus) {
        bookingStatus.className = 'booking-status booking-status--error is-visible';
        bookingStatus.textContent = 'Please complete all required journey details above.';
      }
      return null;
    }

    const lines = [
      'Hello Ceylon Voyage Sri Lanka,',
      guestName ? `My name is ${guestName}. I would like to enquire about:` : 'I would like to enquire about:',
      `• Tour / Service: ${tourType}`,
      `• Destination: ${destination}`,
      `• Preferred Travel Date: ${dateVal}`,
      `• Travellers: ${travellers}`,
      guestContact ? `• Contact: ${guestContact}` : '',
      '',
      'Please share a tailored itinerary and quote. Thank you!'
    ].filter(Boolean);

    return { tourType, destination, dateVal, travellers, waUrl: buildWhatsAppUrl(lines.join('\n')) };
  }

  if (bookingForm) {
    [tourTypeSelect, destinationSelect, travelDateInput, travellersInput].forEach((el) => {
      if (!el) return;
      el.addEventListener('change', () => { setError(el, ''); clearStatus(); });
      el.addEventListener('input', () => { setError(el, ''); clearStatus(); });
    });

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const result = validateAndBuildBooking();
      if (!result) return;

      if (bookingStatus) {
        bookingStatus.className = 'booking-status booking-status--success is-visible';
        bookingStatus.innerHTML = `
          <span>Quote request prepared for <strong>${result.tourType}</strong> (${result.destination}, ${result.travellers} travellers).</span>
          <a class="pill-btn pill-btn--gold" style="min-height: 38px; padding: 0.4rem 1rem;" href="${result.waUrl}" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
        `;
      }
    });

    if (bookingWhatsappBtn) {
      bookingWhatsappBtn.addEventListener('click', () => {
        const result = validateAndBuildBooking();
        if (!result) return;

        if (bookingStatus) {
          bookingStatus.className = 'booking-status booking-status--success is-visible';
          bookingStatus.innerHTML = `
            <span>Opening WhatsApp with your Sri Lanka itinerary details.</span>
            <a class="pill-btn pill-btn--gold" style="min-height: 38px; padding: 0.4rem 1rem;" href="${result.waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
          `;
        }
        window.open(result.waUrl, '_blank', 'noopener,noreferrer');
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Pre-fill Inquiry Form from Cards & Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-prefill-destination], [data-prefill-service]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const dest = el.getAttribute('data-prefill-destination');
      const serv = el.getAttribute('data-prefill-service');
      const target = document.getElementById('book-now');
      if (!target) return;
      e.preventDefault();
      if (dest && destinationSelect) { destinationSelect.value = dest; setError(destinationSelect, ''); }
      if (serv && tourTypeSelect) { tourTypeSelect.value = serv; setError(tourTypeSelect, ''); }
      target.querySelectorAll('.reveal, .reveal-scale').forEach((r) => r.classList.add('is-visible'));
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    });
  });

  /* ------------------------------------------------------------------------
     8. Shared Package Details & Blog Story Modal
     ------------------------------------------------------------------------ */
  const MODAL_CONTENT = {
    'rama-5': {
      title: '5 Days Ramayana Tour',
      duration: '5 Days / 4 Nights • Request a Quote',
      route: 'Munneswaram • Kandy • Ramboda Hanuman Temple • Seetha Amman Temple',
      image: 'assets/images/dest-kandy.webp',
      summary: 'A thoughtfully paced 5-day private spiritual journey connecting Sri Lanka’s most revered Ramayana shrines with comfortable chauffeur-driven transport.',
      highlights: [
        'Munneswaram and Manavari ancient Shiva temples',
        'Sri Bhakta Hanuman Temple in Ramboda and Seetha Amman Temple in Nuwara Eliya',
        'Hakgala Botanical Gardens (Ashok Vatika) and Kandy Sacred Tooth Temple'
      ]
    },
    'rama-7': {
      title: '7 Days Ramayana Tour',
      duration: '7 Days / 6 Nights • Request a Quote',
      route: 'Negombo • Trincomalee • Kandy • Nuwara Eliya • Ella • Colombo',
      image: 'assets/images/hero-ella.webp',
      summary: 'Follow the sacred Ramayana trail from the eastern coast of Trincomalee through the misty central highlands of Nuwara Eliya and Ravana Cave in Ella.',
      highlights: [
        'Thirukoneswaram Kovil overlooking Trincomalee Bay',
        'Seetha Amman Temple, Gayathri Peedam and Divurumpola in the hill country',
        'Ravana Falls, Ravana Cave and Kelaniya Raja Maha Viharaya'
      ]
    },
    'rama-8': {
      title: '8 Days Ramayana Tour',
      duration: '8 Days / 7 Nights • Request a Quote',
      route: 'Chilaw • Trincomalee • Sigiriya • Kandy • Nuwara Eliya • Ella • Kataragama',
      image: 'assets/images/hero-sigiriya.webp',
      summary: 'An immersive 8-day pilgrimage uniting major Ramayana temples, UNESCO heritage wonders, and tranquil hill-country landscapes with a dedicated private guide.',
      highlights: [
        'Munneswaram, Thirukoneswaram and Sigiriya heritage exploration',
        'Ramboda Hanuman Temple, Seetha Amman Temple and Kataragama sacred shrine',
        'Flexible private vehicle and comfortable hotel assistance throughout'
      ]
    },
    'rama-11': {
      title: '11 Days Ramayana Tour',
      duration: '11 Days / 10 Nights • Request a Quote',
      route: 'Complete Sri Lanka Ramayana Trail • East Coast • Highlands • South Coast',
      image: 'assets/images/dest-nuwara-eliya.webp',
      summary: 'Our most comprehensive Ramayana spiritual voyage covering every major sacred temple across Sri Lanka alongside serene coastal and highland relaxation.',
      highlights: [
        'Complete island-wide Ramayana heritage circuit at an unhurried pace',
        'Dedicated local chauffeur-guide with deep cultural knowledge',
        'Customizable around your preferred temple rituals and travel dates'
      ]
    },
    'day-kandy': {
      title: 'Kandy City Tour',
      duration: 'Full Day Tour • Request a Quote',
      route: 'Temple of the Tooth • Kandy Lake • Royal Botanical Gardens',
      image: 'assets/images/dest-kandy.webp',
      summary: 'Discover Sri Lanka’s royal cultural capital in a private air-conditioned vehicle with visits to sacred temples, botanical gardens, and scenic city viewpoints.',
      highlights: [
        'Temple of the Sacred Tooth Relic (Sri Dalada Maligawa)',
        'Peradeniya Royal Botanical Gardens and Kandy Lake walk',
        'Bahirawakanda viewpoint and traditional Kandyan cultural highlights'
      ]
    },
    'day-nuwara': {
      title: 'Kandy to Nuwara Eliya Day Tour',
      duration: 'Full Day Tour • Request a Quote',
      route: 'Ramboda Falls • Ceylon Tea Estate • Gregory Lake',
      image: 'assets/images/dest-nuwara-eliya.webp',
      summary: 'Journey into Sri Lanka’s cool misty hill country past emerald tea plantations, cascading waterfalls, and charming colonial gardens.',
      highlights: [
        'Ramboda Waterfall scenic stop and highland tea factory visit',
        'Taste freshly brewed single-origin Ceylon tea',
        'Gregory Lake and Nuwara Eliya colonial town landmarks'
      ]
    },
    'day-pinnawala': {
      title: 'Kandy to Pinnawala Day Tour',
      duration: 'Full Day Tour • Request a Quote',
      route: 'Pinnawala • River Bathing • Spice Garden',
      image: 'assets/images/dest-yala.webp',
      summary: 'A relaxed private day excursion from Kandy to observe Sri Lankan elephants by the riverside along with scenic countryside stops.',
      highlights: [
        'Private air-conditioned round-trip transfer from Kandy',
        'Elephant riverside viewing and countryside photography',
        'Optional herbal spice garden and cultural craft stop'
      ]
    },
    'day-sigiriya': {
      title: 'Kandy to Sigiriya Day Tour',
      duration: 'Full Day Tour • Request a Quote',
      route: 'Dambulla Cave Temple • Sigiriya Lion Rock Fortress',
      image: 'assets/images/hero-sigiriya.webp',
      summary: 'Experience two iconic UNESCO World Heritage wonders in one seamless private day trip from Kandy.',
      highlights: [
        'Climb the ancient 5th-century Sigiriya Lion Rock Fortress',
        'Explore the Royal Water Gardens and Lion’s Paw terrace',
        'Visit the golden Dambulla Royal Cave Temple en route'
      ]
    },
    'day-ella': {
      title: 'Ella Scenic Day Tour',
      duration: 'Full Day Tour • Request a Quote',
      route: 'Nine Arch Bridge • Little Adam’s Peak • Ravana Falls',
      image: 'assets/images/hero-ella.webp',
      summary: 'Take in Ella’s most iconic mountain panoramas, emerald tea slopes, and dramatic stone viaduct in comfort.',
      highlights: [
        'Nine Arch Bridge photography and scenic tea-estate walk',
        'Gentle hike to Little Adam’s Peak panoramic ridge',
        'Ravana Waterfall and Ella Gap viewpoint'
      ]
    },
    'day-galle': {
      title: 'Galle Fort Day Tour',
      duration: 'Full Day Tour • Request a Quote',
      route: 'Galle Dutch Fort • Lighthouse • Southern Coast',
      image: 'assets/images/dest-galle.webp',
      summary: 'Stroll cobblestone streets, colonial ramparts, boutique cafes, and sunset ocean views along UNESCO-listed Galle Fort.',
      highlights: [
        'Guided walk along historic Galle Dutch Fort ramparts and Lighthouse',
        'Southern coast scenic stops and sunset viewpoints',
        'Private round-trip chauffeur service'
      ]
    },
    'day-colombo': {
      title: 'Colombo City Day Tour',
      duration: 'Full Day Tour • Request a Quote',
      route: 'Galle Face Green • Gangaramaya Temple • Independence Square',
      image: 'assets/images/service-transfers.webp',
      summary: 'Explore Sri Lanka’s vibrant coastal capital blending colonial architecture, sacred temples, modern skyline, and oceanfront promenade.',
      highlights: [
        'Gangaramaya Temple, Independence Square and Pettah heritage',
        'Galle Face Green sunset oceanfront walk',
        'Flexible private chauffeur vehicle throughout the day'
      ]
    },
    'day-yala': {
      title: 'Yala Wildlife Day Tour',
      duration: 'Full Day Tour • Request a Quote',
      route: 'Yala National Park • Private 4x4 Jeep Safari',
      image: 'assets/images/service-wildlife.webp',
      summary: 'Head into Sri Lanka’s premier wildlife sanctuary on a private 4x4 safari jeep in search of leopards, elephants, and rich birdlife.',
      highlights: [
        'Private 4x4 safari jeep with experienced wildlife driver',
        'Morning or afternoon game drive in Yala National Park',
        'Door-to-door private hotel transfers'
      ]
    },
    'round-3day': {
      title: 'Southern Coast and Heritage Escape',
      duration: '3 Days / 2 Nights • Request a Quote',
      route: 'Colombo • Negombo • Galle • Mirissa • Weligama',
      image: 'assets/images/dest-galle.webp',
      summary: 'A compact private coastal escape uniting Colombo’s oceanfront character, UNESCO-listed Galle Dutch Fort, and the golden surf bays of Weligama and Mirissa.',
      highlights: [
        'Private airport pickup from Colombo or Negombo',
        'Guided sunset walk along the 17th-century Galle Fort ramparts',
        'Relaxed beach stay in Mirissa or Weligama with optional whale watching',
        'Flexible pacing for couples, solo travellers, or short stopovers'
      ]
    },
    'round-14day': {
      title: 'Grand Sri Lanka Expedition',
      duration: '14 Days / 13 Nights • Request a Quote',
      route: 'Colombo • Jaffna • Trincomalee • Sigiriya • Kandy • Ella • Yala • Galle',
      image: 'assets/images/dest-kandy.webp',
      summary: 'Our flagship two-week private circuit spanning the entire island — from northern Tamil heritage in Jaffna and eastern lagoons to misty tea ridges, wildlife parks, and southern bays.',
      highlights: [
        'Explore Jaffna’s vibrant northern culture and coastal islands',
        'Trincomalee beaches, Cultural Triangle kingdoms, and Kandy temples',
        'Scenic hill country route through Nuwara Eliya, Haputale, and Ella',
        'Private 4x4 safari in Yala and coastal finale in Galle and Mirissa'
      ]
    },
    'round-honeymoon': {
      title: 'Honeymoon and Boutique Stays',
      duration: '8 Days / 7 Nights • Request a Quote',
      route: 'Kandy • Nuwara Eliya • Haputale • Tangalle • Mirissa',
      image: 'assets/images/dest-mirissa.webp',
      summary: 'An intimate private itinerary pairing serene tea-estate bungalows, misty mountain viewpoints, secluded southern coves, and candlelit oceanfront dinners.',
      highlights: [
        'Hand-picked boutique villas and heritage hill-country bungalows',
        'Scenic private drives through Kandy, Nuwara Eliya, and Haputale',
        'Secluded beach days in Tangalle and sunset cruises in Mirissa',
        'Unrushed daily schedule tailored exclusively for two'
      ]
    },
    'round-surf-beach': {
      title: 'Surf, Beach and East Coast Discovery',
      duration: '7 Days / 6 Nights • Request a Quote',
      route: 'Weligama • Hiriketiya • Arugam Bay • Pasikudah • Trincomalee',
      image: 'assets/images/dest-trincomalee.webp',
      summary: 'Built for ocean lovers and surfers — connecting gentle beginner breaks on the south coast with Arugam Bay’s famous point breaks and the calm turquoise bays of the east.',
      highlights: [
        'Surf sessions suited for beginners or seasoned riders',
        'Golden horseshoe bay vibes in Hiriketiya and Weligama',
        'East coast turquoise waters at Pasikudah and Trincomalee',
        'Private vehicle with comfortable board-friendly luggage space'
      ]
    },
    'round-cultural': {
      title: 'Private Sri Lanka Classics',
      duration: '7 Days / 6 Nights • Request a Quote',
      route: 'Sigiriya • Dambulla • Kandy • Ella • Yala • Galle',
      image: 'assets/images/hero-sigiriya.webp',
      summary: 'Our most requested one-week private route uniting Sri Lanka’s ancient kingdoms, sacred temples, misty tea estates, wildlife safaris, and southern coast.',
      highlights: [
        'Private airport pickup and comfortable air-conditioned vehicle throughout',
        'Climb Sigiriya Lion Rock Fortress and walk the ancient water gardens',
        'Visit the Temple of the Sacred Tooth Relic in Kandy',
        'Scenic drive across Nuwara Eliya tea plantations and waterfalls',
        'Nine Arch Bridge and Little Adam’s Peak viewpoints in Ella'
      ]
    },
    'round-wildlife': {
      title: 'Yala Safari and Southern Coast Escape',
      duration: '6 Days / 5 Nights • Request a Quote',
      route: 'Ella • Yala National Park • Mirissa • Galle Fort',
      image: 'assets/images/service-wildlife.webp',
      summary: 'Thrilling 4x4 wildlife tracking in Yala National Park paired with golden southern beaches and UNESCO-listed Galle Dutch Fort.',
      highlights: [
        'Private 4x4 game drive in Yala National Park',
        'Relaxed tropical stays along Mirissa’s palm-lined bays',
        'Sunset walk along the historic Galle Fort ramparts',
        'Dedicated chauffeur-driven transfers between every destination'
      ]
    },
    'round-grand': {
      title: 'Complete Sri Lanka Island Discovery',
      duration: '10 Days / 9 Nights • Request a Quote',
      route: 'Sigiriya • Kandy • Ella • Yala • Galle • Mirissa',
      image: 'assets/images/service-private-tours.webp',
      summary: 'Our comprehensive island-wide voyage crafted for travellers seeking heritage, misty highlands, wildlife safaris, and beaches in one seamless trip.',
      highlights: [
        'Ancient Cultural Triangle wonders including Sigiriya and Kandy',
        'Emerald hill country across Nuwara Eliya and Ella',
        'Yala wildlife safari and southern Indian Ocean relaxation',
        'Fully customizable around your travel dates and hotel style'
      ]
    },
    'budget-4day': {
      title: 'Sri Lanka Essentials Express',
      duration: '4 Days / 3 Nights • Request a Quote',
      route: 'Sigiriya • Dambulla • Kandy',
      image: 'assets/images/dest-kandy.webp',
      summary: 'A smart, high-value short break covering Sri Lanka’s must-see heritage landmarks with comfortable private transport.',
      highlights: [
        'Airport pickup directly to the Cultural Triangle',
        'Sigiriya Rock Fortress and Dambulla Cave Temple visits',
        'Kandy Sacred Tooth Temple and serene lake walk'
      ]
    },
    'budget-5day': {
      title: 'Highlands and Tea Country Value Tour',
      duration: '5 Days / 4 Nights • Request a Quote',
      route: 'Kandy • Nuwara Eliya • Ella',
      image: 'assets/images/dest-nuwara-eliya.webp',
      summary: 'Cool mountain breezes, emerald Ceylon tea plantations, waterfalls, and Ella’s iconic viewpoints at great value.',
      highlights: [
        'Visit Kandy heritage sites and scenic highland waterfalls',
        'Nuwara Eliya tea estate experience',
        'Nine Arch Bridge and Little Adam’s Peak in Ella'
      ]
    },
    'budget-6day': {
      title: 'Hill Country and Southern Beach Value',
      duration: '6 Days / 5 Nights • Request a Quote',
      route: 'Kandy • Ella • Mirissa • Galle',
      image: 'assets/images/dest-mirissa.webp',
      summary: 'A balanced value tour connecting Sri Lanka’s cool central highlands with sunny southern beaches and historic Galle.',
      highlights: [
        'Misty hill-country drives from Kandy to Ella',
        'Relaxed coastal time in Mirissa',
        'Historic Galle Dutch Fort exploration before departure'
      ]
    },
    'east-trinco': {
      title: 'Trincomalee Coastal Retreat',
      duration: 'East Coast Tour • Request a Quote',
      route: 'Nilaveli Beach • Pigeon Island • Koneswaram Temple',
      image: 'assets/images/dest-trincomalee.webp',
      summary: 'Crystal-clear turquoise waters, powdery white sand beaches, coral snorkeling, and clifftop coastal heritage in Trincomalee.',
      highlights: [
        'Leisure days along calm Nilaveli and Uppuveli beaches',
        'Optional snorkeling trip to Pigeon Island Marine National Park',
        'Visit historic Thirukoneswaram Kovil overlooking the ocean'
      ]
    },
    'east-pasikudah': {
      title: 'Pasikudah Tranquil Bay Escape',
      duration: 'East Coast Tour • Request a Quote',
      route: 'Pasikudah Bay • Kalkudah Coast',
      image: 'assets/images/service-beach.webp',
      summary: 'Serene, shallow reef-protected turquoise waters ideal for families, couples, and peaceful east-coast resort relaxation.',
      highlights: [
        'Private transfer to Sri Lanka’s calmest eastern lagoon bay',
        'Optional watersports, snorkeling, and sunset beach walks',
        'Seamless combination with Polonnaruwa or Sigiriya'
      ]
    },
    'east-arugam': {
      title: 'Arugam Bay Surf and Coastal Discovery',
      duration: 'East Coast Tour • Request a Quote',
      route: 'Arugam Bay • Pottuvil Lagoon • Kumana',
      image: 'assets/images/hero-beach.webp',
      summary: 'World-famous eastern surf breaks, golden palm-fringed bays, tranquil lagoon boat rides, and nearby wilderness.',
      highlights: [
        'Relaxed coastal stay along Arugam Bay’s golden curve',
        'Optional lagoon safari and Kumana birding excursion',
        'Flexible private transfers to Ella or the south coast'
      ]
    },
    'cult-sigiriya': {
      title: 'Sigiriya Royal Citadel Tour',
      duration: 'Cultural Tour • Request a Quote',
      route: 'Sigiriya Rock Fortress • Pidurangala • Royal Gardens',
      image: 'assets/images/hero-sigiriya.webp',
      summary: 'Explore the 5th-century UNESCO sky palace of King Kashyapa surrounded by symmetrical water gardens and lush jungle.',
      highlights: [
        'Early-morning climb for cooler weather and panoramic views',
        'Ancient frescoes, Mirror Wall, and Lion’s Paw terrace',
        'Optional sunset hike to neighbouring Pidurangala Rock'
      ]
    },
    'cult-kandy': {
      title: 'Kandy Sacred Heritage Tour',
      duration: 'Cultural Tour • Request a Quote',
      route: 'Temple of the Tooth • Kandy Lake • Royal Botanical Gardens',
      image: 'assets/images/dest-kandy.webp',
      summary: 'Immerse yourself in Sri Lanka’s last royal capital, sacred Buddhist rituals, lush gardens, and Kandyan artistry.',
      highlights: [
        'Guided visit to Sri Dalada Maligawa (Temple of the Sacred Tooth Relic)',
        'Stroll through Peradeniya Royal Botanical Gardens',
        'Evening traditional Kandyan cultural performance'
      ]
    },
    'cult-anuradhapura': {
      title: 'Anuradhapura Ancient Kingdom Tour',
      duration: 'Cultural Tour • Request a Quote',
      route: 'Jaya Sri Maha Bodhi • Ruwanwelisaya • Mihintale',
      image: 'assets/images/exp-culture.webp',
      summary: 'Walk among monumental white stupas, ancient monastic complexes, and the sacred Jaya Sri Maha Bodhi tree.',
      highlights: [
        'Full private exploration of Anuradhapura’s UNESCO sacred city',
        'Ruwanwelisaya, Jetavanaramaya, and twin stone ponds',
        'Optional sunset climb at nearby Mihintale'
      ]
    },
    'cult-polonnaruwa': {
      title: 'Polonnaruwa Medieval Capital Tour',
      duration: 'Cultural Tour • Request a Quote',
      route: 'Royal Palace • Gal Vihara • Parakrama Samudra',
      image: 'assets/images/service-hotels.webp',
      summary: 'Discover remarkably preserved 12th-century stone temples, serene carved Buddha statues, and vast ancient reservoirs.',
      highlights: [
        'Explore the Royal Quadrangle and Gal Vihara granite carvings',
        'Scenic lakeside drive along Parakrama Samudra',
        'Easy pairing with a Minneriya afternoon elephant safari'
      ]
    },
    'wild-yala': {
      title: 'Yala Leopard Safari Adventure',
      duration: 'Wildlife Safari • Request a Quote',
      route: 'Yala National Park • Block 1 and Coastal Wilderness',
      image: 'assets/images/service-wildlife.webp',
      summary: 'Track Sri Lankan leopards, sloth bears, elephants, and peacocks across Yala’s dramatic dry-zone bush and lagoons.',
      highlights: [
        'Private 4x4 safari jeep with experienced wildlife driver',
        'Sunrise or late-afternoon game drive options',
        'Direct transfers from Ella, Mirissa, or Galle'
      ]
    },
    'wild-udawalawe': {
      title: 'Udawalawe Elephant Sanctuary Safari',
      duration: 'Wildlife Safari • Request a Quote',
      route: 'Udawalawe National Park • Reservoir Plains',
      image: 'assets/images/dest-yala.webp',
      summary: 'One of the finest places in Asia to observe wild Asian elephants in open grasslands and sunlit lake shores.',
      highlights: [
        'Private 4x4 jeep safari through open savanna plains',
        'Abundant sightings of elephant herds, water buffalo, and eagles',
        'Ideal en-route stop between Ella and the southern beaches'
      ]
    },
    'wild-minneriya': {
      title: 'Minneriya National Park Safari',
      duration: 'Wildlife Safari • Request a Quote',
      route: 'Minneriya Tank • Cultural Triangle Wilderness',
      image: 'assets/images/service-adventure.webp',
      summary: 'Experience remarkable seasonal elephant herds gathering along the grassy shores of the ancient Minneriya reservoir.',
      highlights: [
        'Afternoon 4x4 safari near Sigiriya and Polonnaruwa',
        'Scenic lakeside views with rich birdlife and elephant herds',
        'Effortless addition to any Cultural Triangle tour'
      ]
    },
    'blog-cultural': {
      title: 'Exploring Sri Lanka’s Cultural Triangle: Sigiriya to Kandy',
      duration: 'Travel Story • Cultural Guide',
      route: 'Sigiriya • Anuradhapura • Polonnaruwa • Kandy',
      image: 'assets/images/hero-sigiriya.webp',
      summary: 'Starting early in the morning is the secret to enjoying Sri Lanka’s ancient cities in cool comfort and golden light. Begin with a sunrise ascent of Sigiriya, dedicate unhurried afternoons to Polonnaruwa or Anuradhapura, and wind south into the lush hills of Kandy for an evening visit to the Temple of the Sacred Tooth Relic.',
      highlights: [
        'Best tip: Climb Sigiriya around 7:00 AM to beat midday warmth',
        'Wear modest attire covering shoulders and knees at sacred temples',
        'Allow 2–3 nights in the Cultural Triangle for a relaxed pace'
      ]
    },
    'blog-wildlife': {
      title: 'Choosing Between Yala, Udawalawe and Minneriya Safaris',
      duration: 'Travel Story • Wildlife Tips',
      route: 'Yala • Udawalawe • Minneriya',
      image: 'assets/images/service-wildlife.webp',
      summary: 'Each Sri Lankan national park offers its own magic. Yala is renowned for leopard sightings and dramatic coastal scrubland; Udawalawe excels for reliable year-round wild elephant herds; and Minneriya shines during the dry season when herds gather along its ancient reservoir.',
      highlights: [
        'Early-morning (6:00 AM) and late-afternoon drives offer peak wildlife activity',
        'Bring binoculars, neutral clothing, sun protection, and water',
        'A private 4x4 jeep lets you linger peacefully at wildlife sightings'
      ]
    },
    'blog-beaches': {
      title: 'East Coast vs. South Coast: When to Visit Sri Lanka’s Beaches',
      duration: 'Travel Story • Beach Seasons',
      route: 'Trincomalee • Pasikudah • Arugam Bay • Mirissa • Galle',
      image: 'assets/images/dest-trincomalee.webp',
      summary: 'Thanks to two gentle monsoon systems, Sri Lanka always has a sunny coast waiting for you. From November to April, the South and West coasts (Mirissa, Galle) enjoy calm seas. From May to September, the East Coast (Trincomalee, Pasikudah, Arugam Bay) shines with crystal-clear turquoise water and golden sunshine.',
      highlights: [
        'Nov – Apr: Ideal for Mirissa, Galle and Southern Coast relaxation',
        'May – Sep: Ideal for Trincomalee, Pasikudah and Arugam Bay surf',
        'Private transfers make combining highlands and beaches effortless'
      ]
    },
    'news-digital-innovation': {
      title: 'Empowering Sri Lanka’s Tourism Industry Through Digital Innovation',
      duration: 'Tourism News • Nov 16, 2026',
      route: 'Source: srilanka.travel/tourism-news',
      image: 'assets/images/news/news-1.webp',
      summary: 'The Sri Lanka Tourism Promotion Bureau (SLTPB) and Aleph strengthened their partnership to drive Sri Lanka’s global tourism growth through Google’s digital platforms, helping international travellers discover the island more easily.',
      highlights: [
        'Published by Sri Lanka Tourism Promotion Bureau',
        'Focused on digital innovation and international travel reach',
        'Read the full release on srilanka.travel/tourism-news'
      ]
    },
    'news-jata-tokyo': {
      title: 'Sri Lanka Showcases Diverse Experiences at JATA Tourism Expo 2026',
      duration: 'Tourism News • Oct 6, 2026',
      route: 'Tokyo, Japan • Source: srilanka.travel/tourism-news',
      image: 'assets/images/news/news-2.webp',
      summary: 'Sri Lanka Tourism showcased the island’s heritage sites, hill-country railways, wildlife parks, Ayurveda wellness, and golden beaches at JATA Tourism Expo 2026 in Tokyo.',
      highlights: [
        'Featured Sri Lanka’s cultural, nature, and coastal diversity',
        'Strengthened travel-trade ties with Japanese visitors',
        'Read the full release on srilanka.travel/tourism-news'
      ]
    },
    'news-anz-roadshow': {
      title: 'Strengthening Trade Partnerships in Australia and New Zealand',
      duration: 'Tourism News • Oct 1, 2026',
      route: 'Australia and New Zealand • Source: srilanka.travel/tourism-news',
      image: 'assets/images/news/news-3.webp',
      summary: 'Sri Lankan tourism delegates engaged over 250 Australian and New Zealand travel agents across a landmark five-city B2B roadshow showcasing private tours, coastal holidays, and cultural routes.',
      highlights: [
        'Five-city networking series across Australia and New Zealand',
        'Connected local Sri Lankan operators with 250+ travel agents',
        'Read the full release on srilanka.travel/tourism-news'
      ]
    },
    'news-sichuan': {
      title: 'Deputy Tourism Minister Joins Sichuan University 130th Anniversary',
      duration: 'Tourism News • Sep 30, 2026',
      route: 'Source: srilanka.travel/tourism-news',
      image: 'assets/images/news/news-4.webp',
      summary: 'Deputy Tourism Minister Prof. Ruwan Ranasinghe participated as a key special guest at the 130th anniversary celebrations of Sichuan University, highlighting educational and cultural tourism cooperation.',
      highlights: [
        'Official representation by Sri Lanka’s Deputy Tourism Minister',
        'Deepened tourism and cultural exchange initiatives',
        'Read the full release on srilanka.travel/tourism-news'
      ]
    },
    'news-iftm-paris': {
      title: 'Sri Lanka Showcases Its Tourism Potential at IFTM Paris 2026',
      duration: 'Tourism News • Sep 30, 2026',
      route: 'Paris, France • Source: srilanka.travel/tourism-news',
      image: 'assets/images/dest-galle.webp',
      summary: 'Sri Lanka made a strong impression at the International French Travel Market (IFTM) in Paris, presenting diverse holiday experiences alongside 36 prominent Sri Lankan tourism companies.',
      highlights: [
        '36 Sri Lankan tourism companies represented in Paris',
        'Highlighted sustainable, cultural, and boutique travel',
        'Read the full release on srilanka.travel/tourism-news'
      ]
    },
    'news-wtd-2026': {
      title: 'World Tourism Day 2026: Digital Transformation and AI in Tourism',
      duration: 'Tourism News • Sep 28, 2026',
      route: 'Colombo, Sri Lanka • Source: srilanka.travel/tourism-news',
      image: 'assets/images/dest-nuwara-eliya.webp',
      summary: 'The Sri Lanka Tourism Development Authority (SLTDA) hosted the National Celebration of World Tourism Day 2026 at the Taj Samudra, Colombo, under the theme “Digital Agenda and Artificial Intelligence to Redesign Tourism.”',
      highlights: [
        'Hosted nationally by SLTDA in Colombo',
        'Explored smart travel, AI, and digital guest experiences',
        'Read the full release on srilanka.travel/tourism-news'
      ]
    }
  };

  const modal = document.getElementById('package-modal');
  const modalClose = document.getElementById('package-modal-close');

  function openModal(id) {
    const item = MODAL_CONTENT[id];
    if (!item || !modal) return;
    document.getElementById('modal-pkg-img').src = item.image;
    document.getElementById('modal-pkg-img').alt = item.title;
    document.getElementById('modal-pkg-duration').textContent = item.duration;
    document.getElementById('modal-pkg-title').textContent = item.title;
    document.getElementById('modal-pkg-route').textContent = item.route;
    document.getElementById('modal-pkg-summary').textContent = item.summary;
    document.getElementById('modal-pkg-highlights').innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join('');
    document.getElementById('modal-pkg-enquire').href = buildWhatsAppUrl(
      `Hello Ceylon Voyage Sri Lanka, I would like to book / enquire about:\nTour: ${item.title}\nDuration: ${item.duration}\nRoute: ${item.route}`
    );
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

  document.querySelectorAll('[data-modal-id]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-modal-id')));
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closeModal();
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) setDrawerOpen(false);
      closeAllDesktopDropdowns();
    }
  });

  /* ------------------------------------------------------------------------
     9. Scroll Reveal & Dynamic Year
     ------------------------------------------------------------------------ */
  const reveals = Array.from(document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale'));
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '100px 0px 100px 0px' }
    );
    reveals.forEach((el) => revObs.observe(el));

    window.addEventListener('hashchange', () => {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
          .forEach((el) => el.classList.add('is-visible'));
      }
    });
  }

  const yr = document.getElementById('copyright-year');
  if (yr) yr.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     10. Subtle Mouse Parallax on Peacock Raksha Mask Stage (Desktop)
     ------------------------------------------------------------------------ */
  const maskStage = document.getElementById('about-mask-stage');
  const maskParallax = document.getElementById('about-mask-parallax');
  if (maskStage && maskParallax && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    maskStage.addEventListener('mousemove', (e) => {
      const rect = maskStage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
      maskParallax.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
    maskStage.addEventListener('mouseleave', () => {
      maskParallax.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  /* ------------------------------------------------------------------------
     11. Smooth Scroll-Driven Gliding Animation for Sri Lankan Blue Train
     ------------------------------------------------------------------------ */
  const trainStage = document.getElementById('round-train-stage');
  const trainImg = document.getElementById('round-train-img');
  if (trainStage && trainImg && !prefersReducedMotion) {
    let ticking = false;
    function updateTrainPosition() {
      ticking = false;
      const rect = trainStage.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const shiftPct = -2.5 + progress * 2.5; // stays anchored flush to left edge (-2.5% -> 0%)
      const scaleVal = 1 + progress * 0.035; // gentle forward zoom without pulling away from left edge
      trainImg.style.transform = `translate3d(${shiftPct.toFixed(2)}%, 0, 0) scale(${scaleVal.toFixed(3)})`;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateTrainPosition);
      }
    }, { passive: true });
    updateTrainPosition();
  }

  /* ------------------------------------------------------------------------
     12. Curated Tour Packages — Interactive Category Tabs & Nav Hash Sync
     ------------------------------------------------------------------------ */
  const tourTabs = Array.from(document.querySelectorAll('.tour-tab[data-tour-tab]'));
  const tourPanels = Array.from(document.querySelectorAll('.tour-tab-panel[data-tour-panel]'));
  const curatedTabsSection = document.getElementById('curated-tours-tabs');

  const HASH_TO_TAB = {
    '#round-tours': 'round',
    '#wildlife-tours': 'wildlife',
    '#cultural-tours': 'cultural',
    '#east-coast': 'east-coast',
    '#budget-tours': 'budget'
  };

  function activateTourTab(tabKey, scrollToSection = false) {
    if (!tourTabs.length || !tourPanels.length) return;
    tourTabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tour-tab') === tabKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    tourPanels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-tour-panel') === tabKey;
      panel.classList.toggle('is-active', isMatch);
      panel.hidden = !isMatch;
    });
    if (scrollToSection && curatedTabsSection) {
      curatedTabsSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  if (tourTabs.length && tourPanels.length) {
    tourTabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        activateTourTab(btn.getAttribute('data-tour-tab'), false);
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tourTabs[(idx + 1) % tourTabs.length];
          next.focus();
          activateTourTab(next.getAttribute('data-tour-tab'), false);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tourTabs[(idx - 1 + tourTabs.length) % tourTabs.length];
          prev.focus();
          activateTourTab(prev.getAttribute('data-tour-tab'), false);
        }
      });
    });

    // Sync header/mobile/footer links pointing to consolidated category hashes
    Object.keys(HASH_TO_TAB).forEach((hash) => {
      document.querySelectorAll(`a[href="${hash}"]`).forEach((link) => {
        link.addEventListener('click', (e) => {
          if (hash !== '#round-tours') {
            e.preventDefault();
            activateTourTab(HASH_TO_TAB[hash], true);
          } else {
            activateTourTab('round', false);
          }
        });
      });
    });

    // Activate matching tab if page loads with a category hash
    if (HASH_TO_TAB[window.location.hash]) {
      activateTourTab(HASH_TO_TAB[window.location.hash], false);
    }
  }

  /* ------------------------------------------------------------------------
     12. Package Card Multi-Image Auto-Swap Slider (supports up to 4 images)
         Add extra <img> tags inside any .card-slider container — auto-swaps!
     ------------------------------------------------------------------------ */
  const cardSliders = Array.from(document.querySelectorAll('.card-slider'));
  cardSliders.forEach((slider, sliderIdx) => {
    const imgs = Array.from(slider.querySelectorAll('img')).slice(0, 4);
    if (!imgs.length) return;
    imgs.forEach((img, i) => img.classList.toggle('is-active', i === 0));
    if (imgs.length < 2 || prefersReducedMotion) return;

    const card = slider.closest('.stagger-card') || slider;
    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'card-slider__dots';
    dotsWrap.setAttribute('aria-hidden', 'true');
    const dots = imgs.map((_, i) => {
      const dot = document.createElement('span');
      dot.className = `card-slider__dot${i === 0 ? ' is-active' : ''}`;
      dotsWrap.appendChild(dot);
      return dot;
    });
    card.appendChild(dotsWrap);

    let current = 0;
    let paused = false;
    card.addEventListener('mouseenter', () => { paused = true; });
    card.addEventListener('mouseleave', () => { paused = false; });

    const intervalMs = 3600 + (sliderIdx % 4) * 450;
    window.setInterval(() => {
      if (paused || document.hidden) return;
      imgs[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      current = (current + 1) % imgs.length;
      imgs[current].classList.add('is-active');
      dots[current].classList.add('is-active');
    }, intervalMs);
  });
})();

/* Make entire homepage tour package card clickable to its dedicated page */
document.addEventListener('click', (e) => {
  const card = e.target.closest('.stagger-card');
  if (!card) return;
  if (e.target.closest('a, button')) return;
  const link = card.querySelector('a.stagger-card__link[href]');
  if (link) {
    window.location.href = link.getAttribute('href');
  }
});

/* Auto-preselect main #book-now inquiry form from ?tour=...&dest=... URL params */
(() => {
  function applyBookingPrefill(tourVal, destVal, scrollToForm) {
    const tourSelect = document.getElementById('booking-tour-type');
    const destSelect = document.getElementById('booking-destination');
    const setOrAdd = (sel, val) => {
      if (!sel || !val) return;
      const clean = String(val).trim();
      const match = Array.from(sel.options).find(
        (opt) => opt.value.toLowerCase() === clean.toLowerCase() || opt.textContent.trim().toLowerCase() === clean.toLowerCase()
      );
      if (match) {
        sel.value = match.value;
      } else {
        const opt = document.createElement('option');
        opt.value = clean;
        opt.textContent = clean;
        sel.appendChild(opt);
        sel.value = clean;
      }
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setOrAdd(tourSelect, tourVal);
    setOrAdd(destSelect, destVal);
    if (scrollToForm && (tourSelect || destSelect)) {
      const target = document.getElementById('book-now');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // On page load (coming from any tour page / destination / transfers / accommodations)
  window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const tour = params.get('tour');
    const dest = params.get('dest');
    if (tour || dest) {
      applyBookingPrefill(tour, dest, window.location.hash === '#book-now');
    }
  });

  // Same-page clicks with data-booking-tour or ?tour=
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-booking-tour], a[href*="?tour="]');
    if (!a) return;
    if (a.getAttribute('data-booking-tour') && document.getElementById('booking-tour-type')) {
      applyBookingPrefill(a.getAttribute('data-booking-tour'), a.getAttribute('data-booking-dest') || '', false);
    }
  });
})();

/* Smart active header tab highlighter for tours.html & tour-package.html */
window.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.toLowerCase();
  if (!path.includes('tours.html') && !path.includes('tour-package.html')) return;

  const params = new URLSearchParams(window.location.search);
  const cat = (params.get('category') || '').toLowerCase();
  const type = (params.get('type') || '').toLowerCase();
  const slug = (params.get('slug') || '').toLowerCase();

  let target = 'round';
  if (cat.includes('ramayana') || slug.includes('ramayana')) {
    target = 'ramayana';
  } else if (type === 'day' || cat.includes('day') || slug.includes('day-tour') || slug.startsWith('kandy-to-') || slug === 'kandy-city-tour') {
    target = 'day';
  }

  document.querySelectorAll('.nav-desktop .nav-link').forEach((el) => {
    el.classList.remove('is-active');
    const txt = el.textContent.trim().toLowerCase();
    if (target === 'ramayana' && txt.includes('ramayana')) el.classList.add('is-active');
    else if (target === 'day' && txt.includes('day tours')) el.classList.add('is-active');
    else if (target === 'round' && txt.includes('round tours')) el.classList.add('is-active');
  });
});
