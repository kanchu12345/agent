/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Seamless Header Language Translator
   Powered by free Google Translate Element (zero API key, hidden top bar)
   ========================================================================== */

(() => {
  'use strict';

  const LANGS = [
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'si', label: 'SI', name: 'සිංහල' },
    { code: 'ta', label: 'TA', name: 'தமிழ்' },
    { code: 'fr', label: 'FR', name: 'Français' },
    { code: 'de', label: 'DE', name: 'Deutsch' },
    { code: 'es', label: 'ES', name: 'Español' },
    { code: 'it', label: 'IT', name: 'Italiano' },
    { code: 'ru', label: 'RU', name: 'Русский' },
    { code: 'ar', label: 'AR', name: 'العربية' },
    { code: 'zh-CN', label: 'ZH', name: '中文' },
    { code: 'ja', label: 'JA', name: '日本語' },
    { code: 'ko', label: 'KO', name: '한국어' }
  ];

  function getSavedLang() {
    const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
    if (match && match[1]) return decodeURIComponent(match[1]);
    try {
      return localStorage.getItem('cv_lang') || 'en';
    } catch {
      return 'en';
    }
  }

  function setGoogleLang(code) {
    try { localStorage.setItem('cv_lang', code); } catch {}
    const domain = window.location.hostname;
    if (code === 'en') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      if (domain) document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain};`;
    } else {
      document.cookie = `googtrans=/en/${code}; path=/;`;
      if (domain) document.cookie = `googtrans=/en/${code}; path=/; domain=.${domain};`;
    }

    const combo = document.querySelector('select.goog-te-combo');
    if (combo) {
      combo.value = code;
      combo.dispatchEvent(new Event('change'));
    } else if (code !== 'en') {
      window.location.reload();
    } else {
      window.location.reload();
    }
  }

  function mountWidget() {
    const navList = document.querySelector('.nav-desktop .nav-list');
    if (!navList || document.getElementById('cv-lang-item')) return;

    const current = getSavedLang();
    const li = document.createElement('li');
    li.id = 'cv-lang-item';
    li.className = 'cv-lang-nav-item';

    li.innerHTML = `
      <label class="cv-lang-pill" aria-label="Translate website language">
        <svg class="cv-lang-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
        <select class="cv-lang-select" id="cv-lang-select" aria-label="Select language">
          ${LANGS.map((l) => `<option value="${l.code}"${l.code === current ? ' selected' : ''}>${l.label} — ${l.name}</option>`).join('')}
        </select>
      </label>
    `;
    navList.appendChild(li);

    // Also add compact switcher inside mobile drawer footer
    const mobileFooter = document.querySelector('.mobile-drawer__footer');
    if (mobileFooter && !document.getElementById('cv-lang-mobile')) {
      const mWrap = document.createElement('div');
      mWrap.id = 'cv-lang-mobile';
      mWrap.className = 'cv-lang-mobile-wrap';
      mWrap.innerHTML = `
        <label class="cv-lang-pill cv-lang-pill--mobile" aria-label="Translate website language">
          <svg class="cv-lang-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          <select class="cv-lang-select" id="cv-lang-select-mobile" aria-label="Select language">
            ${LANGS.map((l) => `<option value="${l.code}"${l.code === current ? ' selected' : ''}>${l.label} — ${l.name}</option>`).join('')}
          </select>
        </label>
      `;
      mobileFooter.prepend(mWrap);
      mWrap.querySelector('select').addEventListener('change', (e) => setGoogleLang(e.target.value));
    }

    li.querySelector('select').addEventListener('change', (e) => setGoogleLang(e.target.value));

    // Hidden Google Translate mount container
    const gtDiv = document.createElement('div');
    gtDiv.id = 'google_translate_element';
    gtDiv.style.display = 'none';
    document.body.appendChild(gtDiv);

    window.googleTranslateElementInit = () => {
      if (!window.google || !window.google.translate) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: LANGS.map((l) => l.code).join(','),
          autoDisplay: false
        },
        'google_translate_element'
      );
    };

    const script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.head.appendChild(script);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountWidget);
  } else {
    mountWidget();
  }
})();
