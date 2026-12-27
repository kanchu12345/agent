/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — srilanka.travel-Style Scroll Reveal Engine
   Lightweight IntersectionObserver (< 1 KB), zero dependencies, 60fps
   ========================================================================== */
(() => {
  'use strict';

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const TARGETS = [
    'main > section:not(.hero-section):not(#home) > .container > *',
    'main .tour-card',
    'main .dest-card',
    'main .exp-photo-card',
    'main .stagger-card',
    'main .pkg-step-card',
    'main .pkg-highlights li',
    'main .about-story-grid > *',
    'main .ct-info-item'
  ].join(', ');

  function initReveals() {
    const els = Array.from(document.querySelectorAll(TARGETS)).filter(
      (el) => !el.classList.contains('sl-reveal') && !el.closest('.sl-hero, .hero-section')
    );
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('sl-reveal', 'sl-in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sl-in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );

    els.forEach((el) => {
      el.classList.add('sl-reveal');
      // Immediately reveal elements already above the fold
      const rect = el.getBoundingClientRect();
      if (rect.top < (window.innerHeight || 900) * 0.95) {
        el.classList.add('sl-in-view');
      } else {
        observer.observe(el);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveals);
  } else {
    initReveals();
  }
})();
