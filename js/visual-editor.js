/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Visual Live Editor Controller (Phase E.3)
   Includes:
   - E.1: Auth/RBAC gate, 3-panel workspace, Desktop/Tablet/Mobile preview
   - E.2: Click-to-edit EN/SI text, images, Media Library, buttons, styles
   - E.3: Section Management, Drag-and-Drop (mouse + touch + keyboard),
          10-Category Safe Template Library, Undo/Redo, Local Draft Persistence
   ZERO production Firebase writes, ZERO public HTML modifications.
   ========================================================================== */

import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js';
import {
  getFirestore, doc, getDoc, getDocs, setDoc, addDoc,
  collection, query, orderBy, limit, serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyBw9KrJxRd--tWQKRn-1Xj5Xs_aOh7RD_U",
  authDomain: "travel--agent.firebaseapp.com",
  projectId: "travel--agent",
  storageBucket: "travel--agent.firebasestorage.app",
  messagingSenderId: "337756297842",
  appId: "1:337756297842:web:2d8d3689b6bb9f822680eb",
  measurementId: "G-LDXN91QV6N"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const PAGES = [
  { key: 'homepage', label: 'Homepage', file: 'index.html' },
  { key: 'destinations', label: 'Destinations', file: 'destinations.html' },
  { key: 'things_to_do', label: 'Things to Do', file: 'things-to-do.html' },
  { key: 'tours', label: 'Tours Directory', file: 'tours.html' },
  { key: 'tour_package', label: 'Tour Package (Sample)', file: 'tour-package.html?slug=colombo-city-day-tour' },
  { key: 'blog', label: 'Blog & News', file: 'blog.html' },
  { key: 'about', label: 'About Us', file: 'about.html' },
  { key: 'contact', label: 'Contact Us', file: 'contact.html' }
];

const VIEWPORTS = {
  desktop: { label: 'Desktop · 1366px', cls: 'is-desktop' },
  tablet: { label: 'Tablet · 768px', cls: 'is-tablet' },
  mobile: { label: 'Mobile · 390px', cls: 'is-mobile' }
};

const ALLOWED_STYLES = new Set([
  'fontSize', 'fontWeight', 'color', 'textAlign',
  'lineHeight', 'backgroundColor', 'padding', 'borderRadius',
  'objectPosition', 'objectFit'
]);

const EDITABLE_SELECTOR = 'h1, h2, h3, h4, p, span, a, button, img, section, [data-cms-id]';
const BLOCKED_ANCESTORS = 'header, nav, footer, .site-header, .site-footer, .mobile-drawer, .cms-toolbar, .cms-modal, script, style';

const TOOL_INFO = {
  elements: 'Click any heading, paragraph, label, image, or button in the preview to inspect and edit it.',
  text: 'Click a heading, paragraph, or label in the preview to edit English/Sinhala text and typography.',
  images: 'Click any image in the preview to update its URL, alt text, fit/position, or pick from Media Library.',
  buttons: 'Click any button/CTA in the preview to edit EN/SI labels, destination URL, colours, and radius.',
  backgrounds: 'Click a supported section or block to edit its background colour and padding.',
  layout: 'Use the Sections tab to reorder, hide/show, duplicate, or insert validated templates.',
  blog: 'Dedicated Blog CRUD connected to Firestore posts + blog.html is scheduled for Phase E.5.',
  seo: 'Page-level SEO editor is scheduled for Phase E.7.',
  page_settings: 'Page status and visibility settings are scheduled for Phase E.7.'
};

/* ---------------- Safe Declarative Template Library (10 Categories) ---------------- */
const TEMPLATE_CATEGORIES = [
  'All',
  'Hero Sections',
  'Image and Text Sections',
  'Full-Width Image Sections',
  'Features and Services',
  'Destination Cards',
  'Tour Package Cards',
  'Statistics Sections',
  'Testimonials Layouts',
  'Call-to-Action Sections',
  'Newsletter Sections'
];

const TEMPLATES = [
  {
    id: 'hero-emerald',
    category: 'Hero Sections',
    name: 'Emerald Editorial Hero',
    desc: 'Centered headline, subtitle, and gold CTA on deep Emerald #0F2C23.',
    thumbTheme: 'emerald',
    thumbType: 'hero',
    spec: {
      bg: '#0F2C23', color: '#FAF7F2', align: 'center', padding: '72px 24px',
      eyebrow: '[EYEBROW LABEL]',
      heading: '[Hero Headline — Edit in Inspector]',
      body: '[Add a concise introduction describing your private Sri Lanka journey.]',
      cta: '[Explore Journeys]'
    }
  },
  {
    id: 'image-text-split',
    category: 'Image and Text Sections',
    name: 'Split Story & Image',
    desc: 'Balanced two-column Ivory layout pairing editorial copy with an image slot.',
    thumbTheme: 'ivory',
    thumbType: 'split',
    spec: {
      bg: '#FAF7F2', color: '#1C2622', align: 'left', padding: '56px 24px',
      eyebrow: '[SECTION LABEL]',
      heading: '[Feature Story Heading]',
      body: '[Replace this placeholder with your authentic Sri Lanka travel narrative.]',
      cta: '[Learn More]',
      imagePlaceholder: true,
      layout: 'split'
    }
  },
  {
    id: 'full-width-banner',
    category: 'Full-Width Image Sections',
    name: 'Full-Width Scenic Banner',
    desc: 'Edge-to-edge photographic frame with caption bar below.',
    thumbTheme: 'emerald',
    thumbType: 'banner',
    spec: {
      bg: '#091d17', color: '#FAF7F2', align: 'center', padding: '40px 20px',
      eyebrow: '[DESTINATION HIGHLIGHT]',
      heading: '[Wide Scenic Caption Title]',
      body: '[Replace the banner image using the Media Library picker in the right inspector.]',
      imagePlaceholder: true,
      layout: 'banner'
    }
  },
  {
    id: 'features-trio',
    category: 'Features and Services',
    name: 'Three-Column Service Strip',
    desc: 'Clean three-card row highlighting service standards on Ivory.',
    thumbTheme: 'ivory',
    thumbType: 'cols3',
    spec: {
      bg: '#FFFFFF', color: '#1C2622', align: 'left', padding: '52px 24px',
      eyebrow: '[WHY TRAVEL WITH US]',
      heading: '[Service Highlights Heading]',
      cards: [
        { title: '[Feature 01 Title]', text: '[Replace with verified service detail.]' },
        { title: '[Feature 02 Title]', text: '[Replace with verified service detail.]' },
        { title: '[Feature 03 Title]', text: '[Replace with verified service detail.]' }
      ]
    }
  },
  {
    id: 'destination-cards-grid',
    category: 'Destination Cards',
    name: 'Destination Highlights Grid',
    desc: 'Three destination placeholder cards styled with gold accents.',
    thumbTheme: 'ivory',
    thumbType: 'cols3',
    spec: {
      bg: '#FAF7F2', color: '#0F2C23', align: 'left', padding: '52px 24px',
      eyebrow: '[ISLAND DESTINATIONS]',
      heading: '[Featured Destinations — Placeholder]',
      cards: [
        { title: '[Destination Name 1]', text: '[Region · Best season placeholder]' },
        { title: '[Destination Name 2]', text: '[Region · Best season placeholder]' },
        { title: '[Destination Name 3]', text: '[Region · Best season placeholder]' }
      ]
    }
  },
  {
    id: 'tour-package-cards',
    category: 'Tour Package Cards',
    name: 'Tour Package Preview Trio',
    desc: 'Three structured tour card placeholders ready for real links.',
    thumbTheme: 'ivory',
    thumbType: 'cols3',
    spec: {
      bg: '#F4EFE6', color: '#0F2C23', align: 'left', padding: '52px 24px',
      eyebrow: '[PRIVATE ITINERARIES]',
      heading: '[Curated Tour Packages — Placeholder]',
      cards: [
        { title: '[Package Title 1]', text: '[Duration · Route stops placeholder]' },
        { title: '[Package Title 2]', text: '[Duration · Route stops placeholder]' },
        { title: '[Package Title 3]', text: '[Duration · Route stops placeholder]' }
      ]
    }
  },
  {
    id: 'stats-band',
    category: 'Statistics Sections',
    name: 'Key Figures Band (Placeholder)',
    desc: 'Four metric placeholders on Emerald — replace with verified figures only.',
    thumbTheme: 'emerald',
    thumbType: 'cols3',
    spec: {
      bg: '#0F2C23', color: '#FAF7F2', align: 'center', padding: '48px 24px',
      eyebrow: '[VERIFIED FIGURES ONLY]',
      heading: '[Snapshot Heading]',
      cards: [
        { title: '[00+]', text: '[Metric Label 1]' },
        { title: '[00+]', text: '[Metric Label 2]' },
        { title: '[00+]', text: '[Metric Label 3]' }
      ]
    }
  },
  {
    id: 'testimonials-row',
    category: 'Testimonials Layouts',
    name: 'Guest Reviews Layout',
    desc: 'Balanced review cards using explicit placeholders (no invented quotes).',
    thumbTheme: 'ivory',
    thumbType: 'cols3',
    spec: {
      bg: '#FFFFFF', color: '#1C2622', align: 'left', padding: '52px 24px',
      eyebrow: '[GUEST PERSPECTIVES]',
      heading: '[Verified Traveller Reviews]',
      cards: [
        { title: '[Guest Name · Country]', text: '[Placeholder — Replace with a verified customer quote.]' },
        { title: '[Guest Name · Country]', text: '[Placeholder — Replace with a verified customer quote.]' },
        { title: '[Guest Name · Country]', text: '[Placeholder — Replace with a verified customer quote.]' }
      ]
    }
  },
  {
    id: 'cta-gold-emerald',
    category: 'Call-to-Action Sections',
    name: 'Tailor-Made Journey CTA',
    desc: 'High-contrast Emerald call-to-action strip with gold action button.',
    thumbTheme: 'emerald',
    thumbType: 'hero',
    spec: {
      bg: '#0F2C23', color: '#FAF7F2', align: 'center', padding: '56px 24px',
      eyebrow: '[READY TO PLAN]',
      heading: '[Start Planning Your Sri Lanka Journey]',
      body: '[Replace with your genuine invitation to contact the local planning team.]',
      cta: '[Request Custom Quote]'
    }
  },
  {
    id: 'newsletter-strip',
    category: 'Newsletter Sections',
    name: 'Seasonal Dispatch Signup',
    desc: 'Minimal Ivory signup banner (UI placeholder — connect backend before launch).',
    thumbTheme: 'ivory',
    thumbType: 'hero',
    spec: {
      bg: '#F4EFE6', color: '#0F2C23', align: 'center', padding: '48px 24px',
      eyebrow: '[SEASONAL NOTES]',
      heading: '[Subscribe for Sri Lanka Travel Updates]',
      body: '[Placeholder newsletter section — backend subscription wiring required before live use.]',
      cta: '[Notify Me]'
    }
  }
];

const $ = (id) => document.getElementById(id);

let currentUser = null;
let currentRole = null;
let isSavingDraft = false;
let saveSeq = 0;
let isDirtySinceSave = false;
let lastSavedAt = null;
let lastVersionNumber = 0;
let activePage = PAGES[0];
let activeTool = 'pages';
let activeTplCat = 'All';
let selectMode = true;
let selectedEl = null;
let selectedSectionKey = null;
let originals = new WeakMap();
let sectionCounter = 0;

/* Draft state per page (isolated in localStorage, zero production Firestore writes) */
function createEmptyDraft() {
  return {
    elements: {},     // { [data-cms-id]: { en, si, src, alt, href, styles } }
    order: [],        // Ordered list of sectionKeys
    hidden: [],       // Array of hidden sectionKeys
    removed: [],      // Array of removed draft/duplicate sectionKeys
    added: [],        // [{ key, kind: 'template'|'duplicate', templateId, sourceKey, label }]
    sectionProps: {}  // { [sectionKey]: { bg, color, padding } }
  };
}

let draft = createEmptyDraft();
let historyStack = [];
let redoStack = [];
const MAX_HISTORY = 40;

function canEdit() {
  return currentRole === 'super_admin' || currentRole === 'editor';
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return true;
  if (/^(javascript|vbscript|data):/i.test(raw)) return false;
  if (/^(https?:|mailto:|tel:)/i.test(raw)) return true;
  if (raw.startsWith('/') || raw.startsWith('#') || raw.startsWith('./') || raw.startsWith('../')) return true;
  return /^[a-zA-Z0-9._-]+(\/[a-zA-Z0-9._-]+)*(\?.*)?(#.*)?$/.test(raw);
}

function draftStorageKey() {
  return `cv_ve_e3_draft_${activePage.key}_v1`;
}

function cloneObj(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function countChanges() {
  return Object.keys(draft.elements).length
    + draft.hidden.length
    + draft.removed.length
    + draft.added.length
    + Object.keys(draft.sectionProps).length
    + (draft.order.length ? 1 : 0);
}

function updateHistoryButtons() {
  const undoBtn = $('ve-undo-btn');
  const redoBtn = $('ve-redo-btn');
  if (undoBtn) undoBtn.disabled = !canEdit() || historyStack.length === 0;
  if (redoBtn) redoBtn.disabled = !canEdit() || redoStack.length === 0;
}

function updateUnsavedBadge() {
  const n = countChanges();
  const pill = $('ve-unsaved-pill');
  if (!pill) return;
  pill.classList.toggle('hidden', n === 0);
  if (n > 0) pill.textContent = `Unsaved Draft (${n})`;
}

function pushHistory() {
  historyStack.push(cloneObj(draft));
  if (historyStack.length > MAX_HISTORY) historyStack.shift();
  redoStack = [];
  updateHistoryButtons();
}

function saveLocalDraft() {
  isDirtySinceSave = true;
  try {
    localStorage.setItem(draftStorageKey(), JSON.stringify(draft));
  } catch {
    // Storage quota full — state remains in memory
  }
  updateUnsavedBadge();
  updateHistoryButtons();
}

function loadLocalDraft() {
  try {
    const raw = localStorage.getItem(draftStorageKey());
    draft = raw ? { ...createEmptyDraft(), ...JSON.parse(raw) } : createEmptyDraft();
  } catch {
    draft = createEmptyDraft();
  }
  historyStack = [];
  redoStack = [];
  updateUnsavedBadge();
  updateHistoryButtons();
}

function performUndo() {
  if (!canEdit() || !historyStack.length) return;
  redoStack.push(cloneObj(draft));
  draft = historyStack.pop();
  saveLocalDraft();
  applyDraftToPreview();
  if (activeTool === 'sections') renderToolDrawer('sections');
}

function performRedo() {
  if (!canEdit() || !redoStack.length) return;
  historyStack.push(cloneObj(draft));
  draft = redoStack.pop();
  saveLocalDraft();
  applyDraftToPreview();
  if (activeTool === 'sections') renderToolDrawer('sections');
}

function rgbToHex(rgb) {
  const m = String(rgb || '').match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return '#0F2C23';
  return '#' + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('');
}

function getPreviewDoc() {
  try {
    return $('ve-preview-frame').contentDocument || $('ve-preview-frame').contentWindow?.document || null;
  } catch {
    return null;
  }
}

function getSectionsRoot(docRef) {
  return docRef.querySelector('main') || docRef.body;
}

/* Stable section key resolver — NEVER uses positional section_1/section_2 for originals */
function deriveStableSectionKey(el) {
  const cmsId = el.getAttribute('data-cms-id');
  if (cmsId) return `cms:${cmsId}`;
  const draftKey = el.getAttribute('data-ve-draft-key');
  if (draftKey) return draftKey;
  if (el.id) return `id:${el.id}`;
  const cls = Array.from(el.classList).filter((c) => !c.startsWith('cv-ve-')).slice(0, 2).join('.');
  const heading = (el.querySelector('h1, h2, h3')?.textContent || '').trim().slice(0, 32);
  return `unmapped:${cls || 'section'}:${heading.replace(/\s+/g, '_')}`;
}

function deriveSectionLabel(el, key) {
  const h = (el.querySelector('h1, h2, h3')?.textContent || '').trim();
  if (h) return h.slice(0, 42);
  if (el.getAttribute('aria-label')) return el.getAttribute('aria-label').slice(0, 42);
  if (el.id) return `#${el.id}`;
  return key.replace(/^(cms|id|unmapped):/, '').slice(0, 38) || 'Section';
}

/* Safe declarative DOM builder for template insertion (ZERO untrusted innerHTML) */
function buildTemplateSectionElement(docRef, template, draftKey) {
  const spec = template.spec;
  const sec = docRef.createElement('section');
  sec.setAttribute('data-ve-draft-key', draftKey);
  sec.setAttribute('data-ve-origin', 'template');
  sec.setAttribute('data-cms-id', draftKey);
  sec.style.backgroundColor = spec.bg;
  sec.style.color = spec.color;
  sec.style.padding = spec.padding;
  sec.style.textAlign = spec.align || 'left';
  sec.style.fontFamily = "'Plus Jakarta Sans', system-ui, sans-serif";
  sec.style.borderTop = '1px solid rgba(200, 155, 60, 0.25)';

  const inner = docRef.createElement('div');
  inner.style.maxWidth = '1120px';
  inner.style.margin = '0 auto';

  if (spec.eyebrow) {
    const eye = docRef.createElement('div');
    eye.textContent = spec.eyebrow;
    eye.setAttribute('data-cms-id', `${draftKey}_eyebrow`);
    eye.style.fontSize = '0.72rem';
    eye.style.fontWeight = '800';
    eye.style.letterSpacing = '0.16em';
    eye.style.color = spec.bg === '#0F2C23' || spec.bg === '#091d17' ? '#F4DC9A' : '#9f7520';
    eye.style.marginBottom = '0.5rem';
    inner.appendChild(eye);
  }

  if (spec.heading) {
    const h2 = docRef.createElement('h2');
    h2.textContent = spec.heading;
    h2.setAttribute('data-cms-id', `${draftKey}_heading`);
    h2.style.fontFamily = "'Playfair Display', Georgia, serif";
    h2.style.fontSize = 'clamp(1.6rem, 3vw, 2.3rem)';
    h2.style.margin = '0 0 0.75rem';
    h2.style.color = spec.color;
    inner.appendChild(h2);
  }

  if (spec.body) {
    const p = docRef.createElement('p');
    p.textContent = spec.body;
    p.setAttribute('data-cms-id', `${draftKey}_body`);
    p.style.maxWidth = '640px';
    p.style.margin = spec.align === 'center' ? '0 auto 1.25rem' : '0 0 1.25rem';
    p.style.lineHeight = '1.65';
    p.style.opacity = '0.88';
    inner.appendChild(p);
  }

  if (spec.imagePlaceholder) {
    const imgBox = docRef.createElement('div');
    imgBox.style.margin = '1rem auto 1.25rem';
    imgBox.style.maxWidth = spec.layout === 'banner' ? '100%' : '520px';
    const img = docRef.createElement('img');
    img.src = 'assets/images/heroes/hero-tours.webp';
    img.alt = 'Placeholder travel image — replace via Media Library';
    img.setAttribute('data-cms-id', `${draftKey}_img`);
    img.style.width = '100%';
    img.style.maxHeight = spec.layout === 'banner' ? '340px' : '260px';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '10px';
    img.style.display = 'block';
    imgBox.appendChild(img);
    inner.appendChild(imgBox);
  }

  if (Array.isArray(spec.cards)) {
    const grid = docRef.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(220px, 1fr))';
    grid.style.gap = '1rem';
    grid.style.marginTop = '1.25rem';
    spec.cards.forEach((c, idx) => {
      const card = docRef.createElement('div');
      card.style.padding = '1.15rem';
      card.style.borderRadius = '10px';
      card.style.border = spec.bg === '#0F2C23' ? '1px solid rgba(244,220,154,0.28)' : '1px solid rgba(15,44,35,0.12)';
      card.style.background = spec.bg === '#0F2C23' ? 'rgba(255,255,255,0.06)' : '#FFFFFF';
      const ch = docRef.createElement('h3');
      ch.textContent = c.title;
      ch.setAttribute('data-cms-id', `${draftKey}_c${idx + 1}_title`);
      ch.style.margin = '0 0 0.45rem';
      ch.style.fontFamily = "'Playfair Display', Georgia, serif";
      ch.style.fontSize = '1.1rem';
      const cp = docRef.createElement('p');
      cp.textContent = c.text;
      cp.setAttribute('data-cms-id', `${draftKey}_c${idx + 1}_text`);
      cp.style.margin = '0';
      cp.style.fontSize = '0.88rem';
      cp.style.lineHeight = '1.5';
      cp.style.opacity = '0.85';
      card.appendChild(ch);
      card.appendChild(cp);
      grid.appendChild(card);
    });
    inner.appendChild(grid);
  }

  if (spec.cta) {
    const btn = docRef.createElement('a');
    btn.href = 'contact.html';
    btn.textContent = spec.cta;
    btn.setAttribute('data-cms-id', `${draftKey}_cta`);
    btn.style.display = 'inline-block';
    btn.style.padding = '0.72rem 1.4rem';
    btn.style.borderRadius = '999px';
    btn.style.backgroundColor = '#C89B3C';
    btn.style.color = '#091d17';
    btn.style.fontWeight = '700';
    btn.style.fontSize = '0.86rem';
    btn.style.textDecoration = 'none';
    inner.appendChild(btn);
  }

  sec.appendChild(inner);
  return sec;
}

function getAllSections(docRef) {
  const root = getSectionsRoot(docRef);
  if (!root) return [];
  const raw = Array.from(root.children).filter((el) =>
    el.tagName.toLowerCase() === 'section' && !el.closest(BLOCKED_ANCESTORS)
  );
  return raw.map((el) => {
    const key = deriveStableSectionKey(el);
    const isDraft = el.hasAttribute('data-ve-draft-key');
    const origin = el.getAttribute('data-ve-origin') || (isDraft ? 'template' : 'original');
    return { el, key, label: deriveSectionLabel(el, key), isDraft, origin };
  });
}

function applyDraftToPreview() {
  const docRef = getPreviewDoc();
  if (!docRef) return;
  const root = getSectionsRoot(docRef);
  if (!root) return;

  // Remove previously injected draft sections before re-syncing cleanly
  root.querySelectorAll('[data-ve-draft-key]').forEach((n) => n.remove());

  // Re-insert templates & duplicates recorded in draft.added
  draft.added.forEach((item) => {
    if (draft.removed.includes(item.key)) return;
    if (item.kind === 'template') {
      const tpl = TEMPLATES.find((t) => t.id === item.templateId);
      if (tpl) root.appendChild(buildTemplateSectionElement(docRef, tpl, item.key));
    } else if (item.kind === 'duplicate') {
      const allNow = getAllSections(docRef);
      const src = allNow.find((s) => s.key === item.sourceKey);
      if (src) {
        const clone = src.el.cloneNode(true);
        clone.removeAttribute('id');
        clone.setAttribute('data-ve-draft-key', item.key);
        clone.setAttribute('data-ve-origin', 'duplicate');
        clone.setAttribute('data-cms-id', item.key);
        clone.classList.remove('cv-ve-selected', 'cv-ve-hover');
        src.el.insertAdjacentElement('afterend', clone);
      }
    }
  });

  // Apply section ordering safely
  const map = new Map();
  getAllSections(docRef).forEach((s) => map.set(s.key, s.el));
  draft.order.forEach((k) => {
    const el = map.get(k);
    if (el && el.parentElement === root) root.appendChild(el);
  });

  // Apply visibility & section style props
  getAllSections(docRef).forEach(({ el, key }) => {
    const isHidden = draft.hidden.includes(key);
    el.classList.toggle('cv-ve-hidden-sec', isHidden);
    const props = draft.sectionProps[key];
    if (props) applyStyleAllowlist(el, props);
  });

  // Apply E.2 element-level text/image/style drafts for stable data-cms-id elements
  Object.entries(draft.elements).forEach(([cmsId, patch]) => {
    const el = docRef.querySelector(`[data-cms-id="${CSS.escape(cmsId)}"]`);
    if (!el) return;
    snapshotOriginal(el);
    if (typeof patch.en === 'string' && el.tagName.toLowerCase() !== 'img') {
      el.textContent = patch.en;
    }
    if (patch.src && isSafeUrl(patch.src) && el.tagName.toLowerCase() === 'img') {
      el.setAttribute('src', patch.src);
    }
    if (typeof patch.alt === 'string' && el.tagName.toLowerCase() === 'img') {
      el.setAttribute('alt', patch.alt);
    }
    if (patch.href && isSafeUrl(patch.href) && el.tagName.toLowerCase() === 'a') {
      el.setAttribute('href', patch.href);
    }
    if (patch.styles) applyStyleAllowlist(el, patch.styles);
  });
}

function snapshotOrder(docRef) {
  return getAllSections(docRef).map((s) => s.key);
}

function moveSectionInDraft(key, targetIndex) {
  const docRef = getPreviewDoc();
  if (!docRef || !canEdit()) return;
  const order = snapshotOrder(docRef);
  const fromIdx = order.indexOf(key);
  if (fromIdx === -1) return;
  const clamped = Math.max(0, Math.min(order.length - 1, targetIndex));
  if (fromIdx === clamped) return;
  pushHistory();
  const [moved] = order.splice(fromIdx, 1);
  order.splice(clamped, 0, moved);
  draft.order = order;
  saveLocalDraft();
  applyDraftToPreview();
  renderToolDrawer('sections');
}

function toggleSectionVisibility(key) {
  if (!canEdit()) return;
  pushHistory();
  const idx = draft.hidden.indexOf(key);
  if (idx >= 0) draft.hidden.splice(idx, 1);
  else draft.hidden.push(key);
  saveLocalDraft();
  applyDraftToPreview();
  renderToolDrawer('sections');
}

function duplicateSection(key, label) {
  const docRef = getPreviewDoc();
  if (!docRef || !canEdit()) return;
  pushHistory();
  sectionCounter += 1;
  const newKey = `draft_dup_${Date.now()}_${sectionCounter}`;
  draft.added.push({ key: newKey, kind: 'duplicate', sourceKey: key, label: `${label} (Copy)` });
  const order = snapshotOrder(docRef);
  const idx = order.indexOf(key);
  order.splice(idx >= 0 ? idx + 1 : order.length, 0, newKey);
  draft.order = order;
  saveLocalDraft();
  applyDraftToPreview();
  renderToolDrawer('sections');
}

function removeDraftSection(key) {
  if (!canEdit()) return;
  if (!window.confirm('Remove this draft section from the preview? You can restore it via Undo or Restore below.')) return;
  pushHistory();
  if (!draft.removed.includes(key)) draft.removed.push(key);
  saveLocalDraft();
  applyDraftToPreview();
  renderToolDrawer('sections');
}

function restoreDraftSection(key) {
  if (!canEdit()) return;
  pushHistory();
  draft.removed = draft.removed.filter((k) => k !== key);
  draft.hidden = draft.hidden.filter((k) => k !== key);
  saveLocalDraft();
  applyDraftToPreview();
  renderToolDrawer('sections');
}

function insertTemplateToDraft(template) {
  const docRef = getPreviewDoc();
  if (!docRef || !canEdit()) return;
  pushHistory();
  sectionCounter += 1;
  const newKey = `draft_tpl_${template.id}_${Date.now()}_${sectionCounter}`;
  draft.added.push({ key: newKey, kind: 'template', templateId: template.id, label: template.name });
  const order = snapshotOrder(docRef);
  order.push(newKey);
  draft.order = order;
  saveLocalDraft();
  applyDraftToPreview();
  $('ve-tpl-modal').classList.remove('is-open');
  renderToolDrawer('sections');
  const inserted = docRef.querySelector(`[data-ve-draft-key="${CSS.escape(newKey)}"]`);
  if (inserted) {
    inserted.scrollIntoView({ behavior: 'smooth', block: 'center' });
    selectedSectionKey = newKey;
    clearSelection(docRef);
    inserted.classList.add('cv-ve-selected');
    selectedEl = inserted;
    renderInspectorFor(inserted);
  }
}

/* ---------------- Section Drag-and-Drop + Left Panel Renderer ---------------- */
let draggedKey = null;

function renderSectionsPanel(drawer) {
  const docRef = getPreviewDoc();
  if (!docRef) {
    drawer.innerHTML = '<div class="ve-warn-box">Preview is still loading. Please wait...</div>';
    return;
  }
  const sections = getAllSections(docRef);
  const removedDrafts = draft.added.filter((a) => draft.removed.includes(a.key));

  drawer.innerHTML = `
    <div class="ve-sec-header">
      <strong style="font-size:0.74rem;color:#0F2C23;">${sections.length} Sections</strong>
      ${canEdit() ? '<button class="ve-btn ve-btn--gold" type="button" id="ve-open-tpl-btn" style="height:26px;font-size:0.7rem;padding:0 0.55rem;">+ Add Section</button>' : ''}
    </div>
    <div class="ve-sec-list" id="ve-sec-list">
      ${sections.map((s, idx) => {
        const isHidden = draft.hidden.includes(s.key);
        const isSel = selectedSectionKey === s.key;
        const badgeClass = s.isDraft ? 've-sec-badge--draft' : '';
        const badgeTxt = s.origin === 'template' ? 'Draft' : (s.origin === 'duplicate' ? 'Copy' : 'Original');
        return `
          <div class="ve-sec-item${isSel ? ' is-selected' : ''}${isHidden ? ' is-hidden-sec' : ''}"
               draggable="${canEdit() ? 'true' : 'false'}"
               data-sec-key="${esc(s.key)}"
               data-sec-idx="${idx}">
            <div class="ve-sec-top">
              <span class="ve-drag-handle${canEdit() ? '' : ' is-disabled'}" title="${canEdit() ? 'Drag to reorder' : 'Read-only'}" aria-hidden="true">&#8942;&#8942;</span>
              <span class="ve-sec-title" title="${esc(s.key)}">${esc(s.label)}</span>
              <span class="ve-sec-badge ${badgeClass}">${badgeTxt}</span>
              ${isHidden ? '<span class="ve-sec-badge ve-sec-badge--hidden">Hidden</span>' : ''}
            </div>
            ${canEdit() ? `
            <div class="ve-sec-actions">
              <button class="ve-sec-act" type="button" data-act="up" ${idx === 0 ? 'disabled' : ''} title="Move Up">&uarr;</button>
              <button class="ve-sec-act" type="button" data-act="down" ${idx === sections.length - 1 ? 'disabled' : ''} title="Move Down">&darr;</button>
              <button class="ve-sec-act" type="button" data-act="toggle">${isHidden ? 'Show' : 'Hide'}</button>
              <button class="ve-sec-act" type="button" data-act="dup">Duplicate</button>
              ${s.isDraft ? '<button class="ve-sec-act ve-sec-act--danger" type="button" data-act="del">Remove</button>' : ''}
            </div>` : ''}
          </div>
        `;
      }).join('') || '<div class="ve-warn-box">No reorderable &lt;section&gt; blocks found inside &lt;main&gt;.</div>'}
    </div>
    ${removedDrafts.length && canEdit() ? `
      <div style="margin-top:0.85rem;padding-top:0.65rem;border-top:1px dashed rgba(15,44,35,0.2);">
        <div style="font-size:0.68rem;font-weight:800;color:#9f7520;margin-bottom:0.35rem;text-transform:uppercase;">Removed Draft Sections</div>
        ${removedDrafts.map((r) => `
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.74rem;padding:0.3rem 0;">
            <span>${esc(r.label)}</span>
            <button class="ve-sec-act" type="button" data-restore-sec="${esc(r.key)}">Restore</button>
          </div>`).join('')}
      </div>` : ''}
  `;

  $('ve-open-tpl-btn')?.addEventListener('click', openTemplateLibrary);

  drawer.querySelectorAll('[data-restore-sec]').forEach((b) => {
    b.addEventListener('click', () => restoreDraftSection(b.dataset.restoreSec));
  });

  const listEl = $('ve-sec-list');
  drawer.querySelectorAll('.ve-sec-item').forEach((item) => {
    const key = item.dataset.secKey;
    const idx = Number(item.dataset.secIdx);
    const secObj = sections[idx];

    item.querySelector('.ve-sec-title')?.addEventListener('click', () => {
      selectedSectionKey = key;
      clearSelection(docRef);
      if (secObj) {
        secObj.el.classList.add('cv-ve-selected');
        secObj.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        selectedEl = secObj.el;
        renderInspectorFor(secObj.el);
      }
      renderToolDrawer('sections');
    });

    item.querySelector('[data-act="up"]')?.addEventListener('click', () => moveSectionInDraft(key, idx - 1));
    item.querySelector('[data-act="down"]')?.addEventListener('click', () => moveSectionInDraft(key, idx + 1));
    item.querySelector('[data-act="toggle"]')?.addEventListener('click', () => toggleSectionVisibility(key));
    item.querySelector('[data-act="dup"]')?.addEventListener('click', () => duplicateSection(key, secObj.label));
    item.querySelector('[data-act="del"]')?.addEventListener('click', () => removeDraftSection(key));

    if (!canEdit()) return;
    item.addEventListener('dragstart', (e) => {
      draggedKey = key;
      item.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', key);
    });
    item.addEventListener('dragend', () => {
      draggedKey = null;
      item.classList.remove('is-dragging');
      listEl.querySelectorAll('.drop-before, .drop-after').forEach((n) => n.classList.remove('drop-before', 'drop-after'));
    });
    item.addEventListener('dragover', (e) => {
      if (!draggedKey || draggedKey === key) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const rect = item.getBoundingClientRect();
      const after = e.clientY > rect.top + rect.height / 2;
      item.classList.toggle('drop-before', !after);
      item.classList.toggle('drop-after', after);
      // Auto-scroll left panel when dragging near top/bottom edge
      const panel = drawer.closest('.ve-panel');
      if (panel) {
        const pr = panel.getBoundingClientRect();
        if (e.clientY < pr.top + 48) panel.scrollTop -= 10;
        else if (e.clientY > pr.bottom - 48) panel.scrollTop += 10;
      }
    });
    item.addEventListener('dragleave', () => {
      item.classList.remove('drop-before', 'drop-after');
    });
    item.addEventListener('drop', (e) => {
      e.preventDefault();
      const fromKey = draggedKey || e.dataTransfer.getData('text/plain');
      const rect = item.getBoundingClientRect();
      const after = e.clientY > rect.top + rect.height / 2;
      item.classList.remove('drop-before', 'drop-after');
      if (!fromKey || fromKey === key) return;
      const order = snapshotOrder(docRef);
      const targetIdx = order.indexOf(key);
      moveSectionInDraft(fromKey, after ? targetIdx + 1 : targetIdx);
    });
  });
}

/* ---------------- Template Library Modal ---------------- */
function openTemplateLibrary() {
  const modal = $('ve-tpl-modal');
  modal.classList.add('is-open');
  $('ve-tpl-preview-box').classList.add('hidden');
  renderTemplateLibrary();
}

function renderTemplateThumb(tpl) {
  const cls = tpl.thumbTheme === 'ivory' ? 've-tpl-thumb ve-tpl-thumb--ivory' : 've-tpl-thumb';
  if (tpl.thumbType === 'cols3') {
    return `<div class="${cls}"><div class="ve-tpl-bar" style="width:45%;margin-bottom:0.2rem;"></div><div class="ve-tpl-cols"><div class="ve-tpl-box"></div><div class="ve-tpl-box"></div><div class="ve-tpl-box"></div></div></div>`;
  }
  if (tpl.thumbType === 'split') {
    return `<div class="${cls}"><div class="ve-tpl-cols ve-tpl-cols--2"><div style="display:flex;flex-direction:column;justify-content:center;gap:0.25rem;"><div class="ve-tpl-bar"></div><div class="ve-tpl-bar ve-tpl-bar--sm"></div></div><div class="ve-tpl-box"></div></div></div>`;
  }
  if (tpl.thumbType === 'banner') {
    return `<div class="${cls}"><div class="ve-tpl-box" style="height:56px;width:100%;"></div><div class="ve-tpl-bar" style="margin:0.2rem auto 0;"></div></div>`;
  }
  return `<div class="${cls}" style="align-items:center;"><div class="ve-tpl-bar"></div><div class="ve-tpl-bar ve-tpl-bar--sm"></div><div class="ve-tpl-bar--btn"></div></div>`;
}

function renderTemplateLibrary() {
  $('ve-tpl-cats').innerHTML = TEMPLATE_CATEGORIES.map((c) => `
    <button type="button" class="ve-tpl-cat${c === activeTplCat ? ' is-active' : ''}" data-tpl-cat="${esc(c)}">${esc(c)}</button>
  `).join('');

  $('ve-tpl-cats').querySelectorAll('[data-tpl-cat]').forEach((b) => {
    b.addEventListener('click', () => {
      activeTplCat = b.dataset.tplCat;
      renderTemplateLibrary();
    });
  });

  const list = activeTplCat === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === activeTplCat);
  $('ve-tpl-grid').innerHTML = list.map((t) => `
    <div class="ve-tpl-card">
      ${renderTemplateThumb(t)}
      <div class="ve-tpl-body">
        <span class="ve-sec-badge" style="align-self:flex-start;">${esc(t.category)}</span>
        <div class="ve-tpl-name">${esc(t.name)}</div>
        <div class="ve-tpl-desc">${esc(t.desc)}</div>
        <div class="ve-tpl-btns">
          <button class="ve-sec-act" type="button" data-tpl-preview="${esc(t.id)}" style="flex:1;">Preview</button>
          <button class="ve-btn ve-btn--gold" type="button" data-tpl-add="${esc(t.id)}" style="height:23px;font-size:0.68rem;padding:0 0.55rem;flex:1.2;">Add to Draft</button>
        </div>
      </div>
    </div>
  `).join('');

  $('ve-tpl-grid').querySelectorAll('[data-tpl-preview]').forEach((b) => {
    b.addEventListener('click', () => {
      const tpl = TEMPLATES.find((x) => x.id === b.dataset.tplPreview);
      if (!tpl) return;
      const stage = $('ve-tpl-preview-stage');
      stage.innerHTML = '';
      stage.appendChild(buildTemplateSectionElement(document, tpl, `preview_${tpl.id}`));
      $('ve-tpl-preview-title').textContent = `Preview — ${tpl.name}`;
      $('ve-tpl-preview-box').classList.remove('hidden');
      $('ve-tpl-preview-box').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  $('ve-tpl-grid').querySelectorAll('[data-tpl-add]').forEach((b) => {
    b.addEventListener('click', () => {
      const tpl = TEMPLATES.find((x) => x.id === b.dataset.tplAdd);
      if (tpl) insertTemplateToDraft(tpl);
    });
  });
}

/* ---------------- E.2 Preview Helpers & Property Inspector ---------------- */
function snapshotOriginal(el) {
  if (originals.has(el)) return;
  originals.set(el, {
    text: el.textContent,
    src: el.getAttribute('src'),
    alt: el.getAttribute('alt'),
    href: el.getAttribute('href'),
    style: el.getAttribute('style') || ''
  });
}

function applyStyleAllowlist(el, styles) {
  if (!styles || typeof styles !== 'object') return;
  Object.entries(styles).forEach(([prop, val]) => {
    if (ALLOWED_STYLES.has(prop) && typeof val === 'string') el.style[prop] = val;
  });
}

function injectPreviewHelpers(docRef) {
  if (!docRef || docRef.getElementById('cv-ve-preview-style')) return;
  const style = docRef.createElement('style');
  style.id = 'cv-ve-preview-style';
  style.textContent = `
    .cv-ve-hover { outline: 2px dashed rgba(200, 155, 60, 0.9) !important; outline-offset: 2px !important; cursor: pointer !important; }
    .cv-ve-selected { outline: 2.5px solid #C89B3C !important; outline-offset: 2px !important; box-shadow: 0 0 0 4px rgba(15, 44, 35, 0.16) !important; }
    .cv-ve-hidden-sec { opacity: 0.25 !important; filter: grayscale(0.6) !important; outline: 2px dashed rgba(15, 44, 35, 0.35) !important; }
  `;
  docRef.head.appendChild(style);
}

function clearSelection(docRef) {
  if (selectedEl) {
    selectedEl.classList.remove('cv-ve-selected');
    selectedEl = null;
  }
  if (docRef) docRef.querySelectorAll('.cv-ve-hover').forEach((n) => n.classList.remove('cv-ve-hover'));
}

function classifyElement(el) {
  const tag = el.tagName.toLowerCase();
  if (tag === 'img') return 'image';
  if (tag === 'button' || (tag === 'a' && (el.classList.contains('btn') || el.classList.contains('pill-btn') || el.classList.contains('cta')))) return 'button';
  if (tag === 'section') return 'section';
  return 'text';
}

function renderDefaultInspector() {
  $('ve-prop-body').innerHTML = `
    <div class="ve-prop-card">
      <div class="ve-prop-card__label">Active Page</div>
      <div>${esc(activePage.label)} (<code>${esc(activePage.file)}</code>)</div>
    </div>
    <div class="ve-prop-card">
      <div class="ve-prop-card__label">CMS Document Key</div>
      <div><code>site_content/${esc(activePage.key)}</code></div>
    </div>
    <div class="ve-prop-card">
      <div class="ve-prop-card__label">Phase E.3 Mode</div>
      <div>${canEdit()
        ? 'Use <strong>Sections</strong> to drag-and-drop reorder, hide, duplicate, or add validated templates. Click any element in the preview to edit.'
        : '<strong>Viewer (Read-Only)</strong> — Previewing live website without editing permissions.'}</div>
    </div>
  `;
}

function recordElementDraft(cmsId, patch) {
  if (!cmsId) return;
  draft.elements[cmsId] = { ...(draft.elements[cmsId] || {}), ...patch };
  saveLocalDraft();
}

function openMediaLibraryPicker(onSelectUrl) {
  const modal = $('ve-media-modal');
  const grid = $('ve-media-grid');
  modal.classList.add('is-open');
  grid.innerHTML = '<p style="font-size:0.8rem;color:#5A6762;">Loading Firebase Media Library...</p>';
  getDocs(query(collection(db, 'media'), orderBy('createdAt', 'desc'), limit(40)))
    .then((snap) => {
      if (snap.empty) {
        grid.innerHTML = '<p style="font-size:0.8rem;color:#5A6762;">No uploaded images found in Firebase Media Library yet.</p>';
        return;
      }
      const items = [];
      snap.forEach((d) => items.push({ id: d.id, ...d.data() }));
      grid.innerHTML = items
        .filter((m) => isSafeUrl(m.url) && /^image\/(jpeg|png|webp)$/i.test(m.contentType || 'image/webp'))
        .map((m) => `
          <button type="button" class="ve-media-pick" data-pick-url="${esc(m.url)}" data-pick-alt="${esc(m.alt || m.name || '')}">
            <img src="${esc(m.url)}" alt="${esc(m.alt || m.name || '')}" loading="lazy">
            <span>${esc(m.name || m.id)}</span>
          </button>
        `).join('') || '<p style="font-size:0.8rem;color:#5A6762;">No JPEG/PNG/WebP images available.</p>';
      grid.querySelectorAll('[data-pick-url]').forEach((b) => {
        b.addEventListener('click', () => {
          onSelectUrl(b.dataset.pickUrl, b.dataset.pickAlt);
          modal.classList.remove('is-open');
        });
      });
    })
    .catch(() => {
      grid.innerHTML = '<p style="font-size:0.8rem;color:#9B2C2C;">Could not load Media Library from Firestore.</p>';
    });
}

function renderInspectorFor(el) {
  const kind = classifyElement(el);
  const stableId = el.getAttribute('data-cms-id') || '';
  const hasStableId = Boolean(stableId);
  const existing = (hasStableId && draft.elements[stableId]) || {};
  const cs = el.ownerDocument.defaultView.getComputedStyle(el);
  const secKey = kind === 'section' ? deriveStableSectionKey(el) : null;

  const idBadge = hasStableId
    ? `<code>${esc(stableId)}</code>`
    : `<span style="color:#92600A;">Unmapped (no <code>data-cms-id</code>)</span>`;

  const unmappedNotice = hasStableId || kind === 'section' ? '' : `
    <div class="ve-warn-box">
      This element has no stable <code>data-cms-id</code>. Temporary preview edits apply for this session only.
    </div>`;

  let fieldsHtml = '';
  if (kind === 'text' || kind === 'button') {
    fieldsHtml += `
      <div class="ve-field"><label for="ve-f-en">${kind === 'button' ? 'Button Label (English)' : 'English Text'}</label><textarea class="ve-textarea" id="ve-f-en">${esc(existing.en ?? el.textContent.trim())}</textarea></div>
      <div class="ve-field"><label for="ve-f-si">${kind === 'button' ? 'Button Label (Sinhala)' : 'Sinhala Text'}</label><textarea class="ve-textarea" id="ve-f-si" placeholder="Optional Sinhala version">${esc(existing.si ?? '')}</textarea></div>
    `;
  }
  if (kind === 'button') {
    fieldsHtml += `<div class="ve-field"><label for="ve-f-href">Destination URL</label><input class="ve-input" type="text" id="ve-f-href" value="${esc(el.getAttribute('href') || '')}"></div>`;
  }
  if (kind === 'image') {
    fieldsHtml += `
      <img class="ve-img-thumb" id="ve-f-img-preview" src="${esc(el.getAttribute('src') || '')}" alt="Selected preview">
      <div class="ve-field"><label for="ve-f-src">Image URL (JPEG / PNG / WebP)</label><input class="ve-input" type="text" id="ve-f-src" value="${esc(el.getAttribute('src') || '')}"></div>
      <div class="ve-field"><button class="ve-btn ve-btn--dark" type="button" id="ve-f-open-media" style="width:100%;">Choose from Media Library</button></div>
      <div class="ve-field"><label for="ve-f-alt">Alt Text (SEO)</label><input class="ve-input" type="text" id="ve-f-alt" value="${esc(el.getAttribute('alt') || '')}"></div>
      <div class="ve-row-2">
        <div class="ve-field"><label for="ve-f-fit">Display Fit</label><select class="ve-prop-select" id="ve-f-fit"><option value="cover">cover</option><option value="contain">contain</option></select></div>
        <div class="ve-field"><label for="ve-f-pos">Focal Position</label><select class="ve-prop-select" id="ve-f-pos"><option value="center center">center</option><option value="top center">top</option><option value="bottom center">bottom</option><option value="left center">left</option><option value="right center">right</option></select></div>
      </div>
    `;
  }
  if (kind === 'text') {
    fieldsHtml += `
      <div class="ve-row-2">
        <div class="ve-field"><label for="ve-f-fs">Font Size</label><input class="ve-input" id="ve-f-fs" value="${esc(cs.fontSize)}"></div>
        <div class="ve-field"><label for="ve-f-fw">Font Weight</label><input class="ve-input" id="ve-f-fw" value="${esc(cs.fontWeight)}"></div>
      </div>
      <div class="ve-row-2">
        <div class="ve-field"><label for="ve-f-lh">Line Height</label><input class="ve-input" id="ve-f-lh" value="${esc(cs.lineHeight)}"></div>
        <div class="ve-field"><label for="ve-f-ta">Alignment</label><select class="ve-prop-select" id="ve-f-ta"><option value="left">left</option><option value="center">center</option><option value="right">right</option><option value="justify">justify</option></select></div>
      </div>
      <div class="ve-field"><label for="ve-f-color">Text Color</label><input class="ve-color-input" type="color" id="ve-f-color" value="${esc(rgbToHex(cs.color))}"></div>
    `;
  }
  if (kind === 'button' || kind === 'section') {
    fieldsHtml += `
      <div class="ve-row-2">
        <div class="ve-field"><label for="ve-f-bg">Background</label><input class="ve-color-input" type="color" id="ve-f-bg" value="${esc(rgbToHex(cs.backgroundColor))}"></div>
        <div class="ve-field"><label for="ve-f-color">Text Color</label><input class="ve-color-input" type="color" id="ve-f-color" value="${esc(rgbToHex(cs.color))}"></div>
      </div>
      <div class="ve-row-2">
        <div class="ve-field"><label for="ve-f-pad">Padding</label><input class="ve-input" id="ve-f-pad" value="${esc(cs.padding)}"></div>
        <div class="ve-field"><label for="ve-f-rad">Border Radius</label><input class="ve-input" id="ve-f-rad" value="${esc(cs.borderRadius)}"></div>
      </div>
    `;
  }

  $('ve-prop-body').innerHTML = `
    <div class="ve-prop-card">
      <div class="ve-prop-card__label">Selected ${esc(kind)} (&lt;${esc(el.tagName.toLowerCase())}&gt;)</div>
      <div>${secKey ? `<code>${esc(secKey)}</code>` : idBadge}</div>
    </div>
    ${unmappedNotice}
    ${fieldsHtml}
    <div class="ve-warn-box" id="ve-err-box" style="display:none;color:#9B2C2C;background:#FDF2F2;border-color:rgba(155,44,44,0.3);"></div>
  `;

  const showErr = (msg) => {
    const box = $('ve-err-box');
    if (box) { box.textContent = msg; box.style.display = msg ? 'block' : 'none'; }
  };

  $('ve-f-en')?.addEventListener('input', (e) => {
    el.textContent = e.target.value;
    if (hasStableId) recordElementDraft(stableId, { en: e.target.value });
  });
  $('ve-f-si')?.addEventListener('input', (e) => {
    if (hasStableId) recordElementDraft(stableId, { si: e.target.value });
  });
  $('ve-f-href')?.addEventListener('input', (e) => {
    const v = e.target.value.trim();
    if (!isSafeUrl(v)) return showErr('Blocked unsafe URL scheme.');
    showErr('');
    if (el.tagName.toLowerCase() === 'a') el.setAttribute('href', v);
    if (hasStableId) recordElementDraft(stableId, { href: v });
  });
  $('ve-f-src')?.addEventListener('input', (e) => {
    const v = e.target.value.trim();
    if (!isSafeUrl(v) || /\.svg(\?|$)/i.test(v)) return showErr('Only safe JPEG/PNG/WebP URLs are permitted.');
    showErr('');
    el.setAttribute('src', v);
    if ($('ve-f-img-preview')) $('ve-f-img-preview').src = v;
    if (hasStableId) recordElementDraft(stableId, { src: v });
  });
  $('ve-f-alt')?.addEventListener('input', (e) => {
    el.setAttribute('alt', e.target.value);
    if (hasStableId) recordElementDraft(stableId, { alt: e.target.value });
  });
  $('ve-f-open-media')?.addEventListener('click', () => {
    openMediaLibraryPicker((url, alt) => {
      el.setAttribute('src', url);
      if ($('ve-f-src')) $('ve-f-src').value = url;
      if ($('ve-f-img-preview')) $('ve-f-img-preview').src = url;
      if (alt && !$('ve-f-alt').value.trim()) {
        el.setAttribute('alt', alt);
        $('ve-f-alt').value = alt;
      }
      if (hasStableId) recordElementDraft(stableId, { src: url, alt: $('ve-f-alt').value });
    });
  });

  const bindStyle = (id, prop) => {
    $(id)?.addEventListener('input', (e) => {
      applyStyleAllowlist(el, { [prop]: e.target.value });
      if (kind === 'section' && secKey) {
        draft.sectionProps[secKey] = { ...(draft.sectionProps[secKey] || {}), [prop]: e.target.value };
        saveLocalDraft();
      } else if (hasStableId) {
        recordElementDraft(stableId, { styles: { ...(draft.elements[stableId]?.styles || {}), [prop]: e.target.value } });
      }
    });
  };
  bindStyle('ve-f-fs', 'fontSize');
  bindStyle('ve-f-fw', 'fontWeight');
  bindStyle('ve-f-lh', 'lineHeight');
  bindStyle('ve-f-ta', 'textAlign');
  bindStyle('ve-f-color', 'color');
  bindStyle('ve-f-bg', 'backgroundColor');
  bindStyle('ve-f-pad', 'padding');
  bindStyle('ve-f-rad', 'borderRadius');
  bindStyle('ve-f-fit', 'objectFit');
  bindStyle('ve-f-pos', 'objectPosition');
}

function attachIframeBridge() {
  const docRef = getPreviewDoc();
  if (!docRef) {
    $('ve-preview-label').textContent = 'Preview loaded (cross-origin restriction)';
    return;
  }
  injectPreviewHelpers(docRef);
  clearSelection(docRef);
  applyDraftToPreview();
  if (activeTool === 'sections') renderToolDrawer('sections');

  if (!canEdit()) {
    $('ve-preview-label').textContent = `Previewing ${activePage.file} (Read-Only Viewer)`;
    renderDefaultInspector();
    return;
  }
  $('ve-preview-label').textContent = `Editing Preview: ${activePage.file} (Local Draft Only)`;

  docRef.addEventListener('mouseover', (e) => {
    if (!selectMode) return;
    const t = e.target.closest(EDITABLE_SELECTOR);
    if (!t || t.closest(BLOCKED_ANCESTORS)) return;
    t.classList.add('cv-ve-hover');
  });
  docRef.addEventListener('mouseout', (e) => {
    const t = e.target.closest('.cv-ve-hover');
    if (t) t.classList.remove('cv-ve-hover');
  });
  docRef.addEventListener('click', (e) => {
    if (!selectMode) return;
    const t = e.target.closest(EDITABLE_SELECTOR);
    if (!t || t.closest(BLOCKED_ANCESTORS)) return;
    e.preventDefault();
    e.stopPropagation();
    clearSelection(docRef);
    snapshotOriginal(t);
    t.classList.add('cv-ve-selected');
    selectedEl = t;
    if (t.tagName.toLowerCase() === 'section') selectedSectionKey = deriveStableSectionKey(t);
    renderInspectorFor(t);
  }, true);
}

function resetPreviewChanges() {
  draft = createEmptyDraft();
  historyStack = [];
  redoStack = [];
  try { localStorage.removeItem(draftStorageKey()); } catch {}
  updateUnsavedBadge();
  updateHistoryButtons();
  selectedSectionKey = null;
  $('ve-loading-bar').classList.remove('hidden');
  $('ve-preview-frame').src = activePage.file;
  renderDefaultInspector();
}

function loadPreviewPage(page) {
  activePage = page;
  selectedSectionKey = null;
  loadLocalDraft();
  isDirtySinceSave = false;
  $('ve-page-select').value = page.key;
  $('ve-preview-label').textContent = `Loading ${page.file}...`;
  $('ve-loading-bar').classList.remove('hidden');
  $('ve-preview-frame').src = page.file;
  renderDefaultInspector();
  if (activeTool === 'pages') renderToolDrawer('pages');
  loadFirebaseDraftForPage(page.key);
}

function setViewport(vpKey) {
  const vp = VIEWPORTS[vpKey] || VIEWPORTS.desktop;
  const wrap = $('ve-frame-wrap');
  wrap.classList.remove('is-desktop', 'is-tablet', 'is-mobile');
  wrap.classList.add(vp.cls);
  $('ve-vp-label').textContent = vp.label;
  document.querySelectorAll('[data-vp]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.vp === vpKey);
  });
}

function renderToolDrawer(tool) {
  activeTool = tool;
  document.querySelectorAll('[data-tool]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.tool === tool);
  });
  const drawer = $('ve-tool-drawer');
  if (tool === 'pages') {
    drawer.innerHTML = PAGES.map((p) => `
      <button class="ve-page-item${p.key === activePage.key ? ' is-active' : ''}" type="button" data-pick-page="${esc(p.key)}">
        <span>${esc(p.label)}</span>
        <span style="font-size:0.68rem;color:#5A6762;">&rarr;</span>
      </button>
    `).join('');
    drawer.querySelectorAll('[data-pick-page]').forEach((b) => {
      b.addEventListener('click', () => {
        const picked = PAGES.find((p) => p.key === b.dataset.pickPage);
        if (picked) loadPreviewPage(picked);
      });
    });
    return;
  }
  if (tool === 'sections') {
    return renderSectionsPanel(drawer);
  }
  if (tool === 'templates') {
    openTemplateLibrary();
    drawer.innerHTML = `<div class="ve-prop-card"><div class="ve-prop-card__label">Template Library</div><div>Browse 10 safe section categories in the modal. <button class="ve-sec-act" type="button" id="ve-reopen-tpl" style="margin-top:0.5rem;">Open Library</button></div></div>`;
    $('ve-reopen-tpl')?.addEventListener('click', openTemplateLibrary);
    return;
  }
  if (tool === 'history') {
    return renderVersionHistoryPanel(drawer);
  }
  drawer.innerHTML = `<div class="ve-prop-card"><div class="ve-prop-card__label">Tool Guide</div><div>${esc(TOOL_INFO[tool] || '')}</div></div>`;
}

/* ---------------- Phase E.4: Firebase Draft, Version History & Prepare-Only Publish ---------------- */
let toastTimer = null;
function showVeToast(msg, isError = false) {
  const el = $('ve-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle('is-error', isError);
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3600);
}

function setSaveStatus(text, mode = '') {
  const el = $('ve-save-status');
  if (!el) return;
  el.textContent = text;
  el.className = 've-save-status' + (mode ? ` is-${mode}` : '');
}

function summarizeDraft(d) {
  return {
    elements: Object.keys(d.elements || {}).length,
    added: (d.added || []).length,
    hidden: (d.hidden || []).length,
    removed: (d.removed || []).length,
    sectionProps: Object.keys(d.sectionProps || {}).length,
    reordered: Boolean(d.order && d.order.length)
  };
}

function friendlySaveErr(err) {
  const code = err && err.code ? err.code : '';
  if (code === 'permission-denied') return 'Permission denied by Firestore Rules. Verify your role in users/{uid}.';
  if (code === 'unavailable') return 'Network unavailable — draft safely kept in local recovery copy.';
  return (err && err.message) || 'Firebase save failed — local copy preserved.';
}

async function logVeActivity(action, target, detail = '') {
  if (!canEdit() || !currentUser) return;
  try {
    await addDoc(collection(db, 'activity_logs'), {
      action,
      target,
      detail,
      actorUid: currentUser.uid,
      actorEmail: currentUser.email || '',
      actorRole: currentRole,
      createdAt: serverTimestamp()
    });
  } catch {
    // Non-blocking audit log
  }
}

async function loadFirebaseDraftForPage(pageKey) {
  try {
    const snap = await getDoc(doc(db, 'pages', pageKey));
    if (snap.exists()) {
      const data = snap.data();
      lastVersionNumber = Number(data.versionNumber || 0);
      if (data.draft && typeof data.draft === 'object') {
        if (countChanges() === 0) {
          draft = { ...createEmptyDraft(), ...data.draft };
          isDirtySinceSave = false;
          updateUnsavedBadge();
          setSaveStatus(`Draft v${lastVersionNumber} loaded`, 'saved');
          applyDraftToPreview();
          if (activeTool === 'sections') renderToolDrawer('sections');
        } else {
          setSaveStatus(`Local recovery · Cloud v${lastVersionNumber}`, 'saving');
        }
      }
    } else {
      lastVersionNumber = 0;
      setSaveStatus(countChanges() > 0 ? 'Local draft (unsynced)' : 'No cloud draft');
    }
  } catch {
    setSaveStatus('Offline / local draft', 'error');
  }
}

async function saveDraftToFirebase() {
  if (!canEdit() || !currentUser) {
    showVeToast('Viewers cannot save drafts.', true);
    return;
  }
  if (isSavingDraft) return;
  isSavingDraft = true;
  const mySeq = ++saveSeq;
  const pageKey = activePage.key;
  const snapshot = cloneObj(draft);
  const saveBtn = $('ve-save-draft-btn');
  if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Saving...'; }
  setSaveStatus('Saving draft...', 'saving');
  try { localStorage.setItem(draftStorageKey(), JSON.stringify(snapshot)); } catch {}

  try {
    const nextVersion = lastVersionNumber + 1;
    // Strict draft isolation: saves ONLY to pages/{pageKey} status='draft' — NEVER modifies site_content!
    await setDoc(doc(db, 'pages', pageKey), {
      pageKey,
      status: 'draft',
      versionNumber: nextVersion,
      draft: snapshot,
      updatedAt: serverTimestamp(),
      updatedBy: currentUser.email || currentUser.uid,
      updatedByUid: currentUser.uid
    }, { merge: true });

    await addDoc(collection(db, 'versions'), {
      entityType: 'page_draft',
      entityId: pageKey,
      versionNumber: nextVersion,
      editorUid: currentUser.uid,
      editorEmail: currentUser.email || '',
      changeDescription: `Draft save (${summarizeDraft(snapshot).elements} elements, ${summarizeDraft(snapshot).added} added)`,
      snapshot,
      createdAt: serverTimestamp()
    });

    await logVeActivity('save_draft', `pages/${pageKey}`, `v${nextVersion}`);

    if (mySeq === saveSeq && activePage.key === pageKey) {
      lastVersionNumber = nextVersion;
      lastSavedAt = new Date();
      isDirtySinceSave = false;
      setSaveStatus(`Saved v${nextVersion} · ${lastSavedAt.toLocaleTimeString()}`, 'saved');
      showVeToast(`Draft v${nextVersion} saved to Firebase (not published).`);
      if (activeTool === 'history') renderToolDrawer('history');
    }
  } catch (err) {
    setSaveStatus('Save failed (local safe)', 'error');
    showVeToast(friendlySaveErr(err), true);
    await logVeActivity('save_draft_failed', `pages/${pageKey}`, err?.code || 'unknown');
  } finally {
    isSavingDraft = false;
    if (saveBtn) { saveBtn.disabled = !canEdit(); saveBtn.textContent = 'Save Draft'; }
  }
}

async function renderVersionHistoryPanel(drawer) {
  drawer.innerHTML = '<div class="ve-warn-box">Loading version history from Firestore...</div>';
  try {
    const snap = await getDocs(query(collection(db, 'versions'), orderBy('createdAt', 'desc'), limit(40)));
    const list = [];
    snap.forEach((d) => {
      const v = d.data();
      if (v.entityId === activePage.key && (v.entityType === 'page_draft' || v.entityType === 'site_content')) {
        list.push({ id: d.id, ...v });
      }
    });
    if (!list.length) {
      drawer.innerHTML = '<div class="ve-prop-card"><div class="ve-prop-card__label">Version History</div><div>No saved versions found for this page yet. Click <strong>Save Draft</strong> to create Version 1.</div></div>';
      return;
    }
    drawer.innerHTML = list.map((v) => {
      const dt = v.createdAt && typeof v.createdAt.toDate === 'function' ? v.createdAt.toDate().toLocaleString() : '—';
      const isCur = Number(v.versionNumber || 0) === lastVersionNumber && v.entityType === 'page_draft';
      return `
        <div class="ve-ver-item">
          <div class="ve-ver-head">
            <span>${esc(v.versionNumber ? `Version ${v.versionNumber}` : 'Legacy Snapshot')}</span>
            <span class="ve-sec-badge ${isCur ? 've-sec-badge--draft' : ''}">${isCur ? 'Current Draft' : esc(v.entityType)}</span>
          </div>
          <div class="ve-ver-meta">${esc(dt)}<br>${esc(v.editorEmail || v.savedBy || '—')}<br>${esc(v.changeDescription || '')}</div>
          <div class="ve-ver-actions">
            <button class="ve-sec-act" type="button" data-ver-cmp="${esc(v.id)}">Compare</button>
            ${canEdit() ? `<button class="ve-sec-act" type="button" data-ver-restore="${esc(v.id)}">Restore to Draft</button>` : ''}
          </div>
        </div>`;
    }).join('') + '<div id="ve-ver-diff"></div>';

    drawer.querySelectorAll('[data-ver-cmp]').forEach((b) => {
      b.addEventListener('click', () => {
        const picked = list.find((x) => x.id === b.dataset.verCmp);
        if (!picked) return;
        const curSum = summarizeDraft(draft);
        const oldSum = summarizeDraft(picked.snapshot || {});
        $('ve-ver-diff').innerHTML = `<div class="ve-diff-box"><strong>Comparison vs Version ${esc(picked.versionNumber || 'Legacy')}:</strong><br>Elements: ${oldSum.elements} &rarr; ${curSum.elements}<br>Added sections: ${oldSum.added} &rarr; ${curSum.added}<br>Hidden sections: ${oldSum.hidden} &rarr; ${curSum.hidden}<br>Section styles: ${oldSum.sectionProps} &rarr; ${curSum.sectionProps}</div>`;
      });
    });

    drawer.querySelectorAll('[data-ver-restore]').forEach((b) => {
      b.addEventListener('click', async () => {
        const picked = list.find((x) => x.id === b.dataset.verRestore);
        if (!picked || !window.confirm(`Restore Version ${picked.versionNumber || 'Legacy'} into your working draft? (Will NOT publish.)`)) return;
        pushHistory();
        draft = { ...createEmptyDraft(), ...(picked.snapshot || {}) };
        saveLocalDraft();
        applyDraftToPreview();
        await logVeActivity('restore_version_to_draft', `pages/${activePage.key}`, picked.id);
        showVeToast(`Restored Version ${picked.versionNumber || ''} into Draft. Click Save Draft to sync.`);
        if (activeTool === 'sections') renderToolDrawer('sections');
      });
    });
  } catch (err) {
    drawer.innerHTML = `<div class="ve-warn-box">${esc(friendlySaveErr(err))}</div>`;
  }
}

/* ---------------- Phase E.5: Environment Lock, Validation Engine & Safe Test Publishing ---------------- */
let isTestPublishing = false;

function detectEnvironment() {
  const h = (window.location.hostname || '').toLowerCase();
  if (h === '127.0.0.1' || h === 'localhost' || window.location.protocol === 'file:') return 'LOCAL';
  if (h.includes('staging') || h.includes('test')) return 'TEST';
  if (h.includes('github.io') || h.includes('ceylonvoyage')) return 'PRODUCTION';
  return 'UNKNOWN';
}

const CURRENT_ENV = detectEnvironment();
function isSafeTestEnv() {
  return CURRENT_ENV === 'LOCAL' || CURRENT_ENV === 'EMULATOR' || CURRENT_ENV === 'TEST';
}

function testPubKey(pageKey) { return `cv_ve_test_published_${pageKey}_v1`; }
function testVerKey(pageKey) { return `cv_ve_test_versions_${pageKey}_v1`; }

function loadTestPublished(pageKey) {
  try { return JSON.parse(localStorage.getItem(testPubKey(pageKey)) || 'null'); } catch { return null; }
}
function loadTestVersions(pageKey) {
  try { return JSON.parse(localStorage.getItem(testVerKey(pageKey)) || '[]'); } catch { return []; }
}

function runPrePublishValidation() {
  const issues = [];
  const docRef = getPreviewDoc();
  const add = (severity, section, desc, fix) => issues.push({ severity, section, desc, fix });

  if (!docRef) {
    add('critical', 'Preview', 'Preview document is not accessible for validation.', 'Reload the preview frame before reviewing.');
    return issues;
  }

  // Content & SEO Checks
  const title = (docRef.title || '').trim();
  const metaDesc = (docRef.querySelector('meta[name="description"]')?.getAttribute('content') || '').trim();
  const canonical = (docRef.querySelector('link[rel="canonical"]')?.getAttribute('href') || '').trim();
  const ogTitle = (docRef.querySelector('meta[property="og:title"]')?.getAttribute('content') || '').trim();
  const twCard = (docRef.querySelector('meta[name="twitter:card"]')?.getAttribute('content') || '').trim();
  const h1s = docRef.querySelectorAll('h1');

  if (!title) add('critical', 'SEO', 'Missing <title> tag.', 'Add a descriptive page title.');
  if (!metaDesc) add('warning', 'SEO', 'Missing meta description.', 'Add a 140–160 character meta description.');
  if (!canonical) add('warning', 'SEO', 'Missing canonical URL.', 'Add an HTTPS canonical link.');
  if (!ogTitle) add('warning', 'SEO', 'Missing Open Graph title.', 'Add og:title metadata.');
  if (!twCard) add('info', 'SEO', 'Missing Twitter Card tag.', 'Add twitter:card metadata.');
  if (h1s.length === 0) add('critical', 'Content', 'Missing H1 heading on page.', 'Ensure the page has exactly one visible H1.');
  if (h1s.length > 1) add('warning', 'Content', `Found ${h1s.length} H1 elements.`, 'Keep only one H1 per page.');

  // JSON-LD Syntax Check
  docRef.querySelectorAll('script[type="application/ld+json"]').forEach((sc, i) => {
    try { JSON.parse(sc.textContent || '{}'); }
    catch { add('critical', `JSON-LD #${i + 1}`, 'Invalid JSON-LD structured data syntax.', 'Fix malformed JSON in schema script.'); }
  });

  // Duplicate data-cms-id Check
  const cmsIds = new Map();
  docRef.querySelectorAll('[data-cms-id]').forEach((el) => {
    const id = el.getAttribute('data-cms-id');
    if (id) cmsIds.set(id, (cmsIds.get(id) || 0) + 1);
  });
  cmsIds.forEach((count, id) => {
    if (count > 1) add('critical', id, `Duplicate data-cms-id "${id}" (${count}x).`, 'Assign unique stable identifiers.');
  });

  // Images alt & URL checks
  docRef.querySelectorAll('main img').forEach((img) => {
    const src = (img.getAttribute('src') || '').trim();
    const alt = img.getAttribute('alt');
    if (!isSafeUrl(src)) add('critical', 'Image', `Unsafe image URL detected: ${src.slice(0, 40)}`, 'Use HTTPS or relative JPEG/PNG/WebP URL.');
    if (alt === null) add('warning', 'Image', `Image missing alt attribute (${src.slice(-30)}).`, 'Add meaningful alt text.');
  });

  // Empty buttons / unsafe links
  docRef.querySelectorAll('main a, main button').forEach((el) => {
    const href = el.getAttribute('href');
    if (href && !isSafeUrl(href)) add('critical', 'Link/CTA', `Unsafe URL scheme in link: ${href.slice(0, 40)}`, 'Use https://, tel:, mailto:, or relative URL.');
  });

  // Section Layout Checks
  const secs = getAllSections(docRef);
  const secKeys = new Map();
  secs.forEach((s) => {
    secKeys.set(s.key, (secKeys.get(s.key) || 0) + 1);
    if (draft.hidden.includes(s.key) && s.el.querySelector('h1')) {
      add('warning', s.label, 'Hero section containing H1 is hidden in draft.', 'Restore visibility before publishing.');
    }
    if (!s.el.textContent.trim() && !s.el.querySelector('img')) {
      add('warning', s.label, 'Section appears empty.', 'Add content or remove draft section.');
    }
  });
  secKeys.forEach((count, k) => {
    if (count > 1 && !k.startsWith('unmapped:')) add('critical', k, `Duplicate section key "${k}".`, 'Ensure each section has a unique stable key.');
  });

  return issues;
}

function renderTestVersionsUI() {
  const wrap = $('ve-test-versions-wrap');
  if (!wrap) return;
  const vers = loadTestVersions(activePage.key);
  if (!vers.length) {
    wrap.innerHTML = '<div style="font-size:0.74rem;color:#5A6762;">No local sandbox test-published versions yet for this page.</div>';
    return;
  }
  wrap.innerHTML = `<h4 style="margin:0 0 0.45rem;font-size:0.76rem;color:#0F2C23;">Test-Published Versions (LOCAL Sandbox)</h4>` +
    vers.slice().reverse().map((v) => `
      <div class="ve-ver-item">
        <div class="ve-ver-head"><span>Test Published v${esc(v.testVersion)}</span><span class="ve-sec-badge">${esc(v.env)}</span></div>
        <div class="ve-ver-meta">${esc(v.publishedAt)} · by ${esc(v.editorEmail || '—')} · ${esc(v.summary || '')}</div>
        ${currentRole === 'super_admin' && isSafeTestEnv() ? `<div class="ve-ver-actions"><button class="ve-sec-act" type="button" data-test-rollback="${esc(v.testVersion)}">Rollback Test Version</button></div>` : ''}
      </div>
    `).join('');

  wrap.querySelectorAll('[data-test-rollback]').forEach((b) => {
    b.addEventListener('click', () => {
      const verNum = Number(b.dataset.testRollback);
      const target = vers.find((x) => x.testVersion === verNum);
      if (!target || !window.confirm(`Rollback LOCAL test published state to v${verNum}? (Production untouched.)`)) return;
      try {
        localStorage.setItem(testPubKey(activePage.key), JSON.stringify(target));
        logVeActivity('test_rollback_completed', `test_published/${activePage.key}`, `v${verNum}`);
        showVeToast(`Rolled back LOCAL test published state to v${verNum}.`);
        openPrePublishModal();
      } catch {
        showVeToast('Rollback failed in local sandbox.', true);
      }
    });
  });
}

function executeTestPublish(issues) {
  if (isTestPublishing) return;
  if (currentRole !== 'super_admin') {
    logVeActivity('unauthorized_publish_attempt', `test_published/${activePage.key}`, currentRole || 'none');
    showVeToast('Only super_admin can run Test Publish.', true);
    return;
  }
  if (!isSafeTestEnv()) {
    logVeActivity('blocked_prod_publish_attempt', `pages/${activePage.key}`, CURRENT_ENV);
    showVeToast('Production publishing is HARD-DISABLED.', true);
    return;
  }
  const criticalCount = issues.filter((i) => i.severity === 'critical').length;
  if (criticalCount > 0) {
    showVeToast(`Cannot publish: ${criticalCount} critical validation error(s).`, true);
    return;
  }
  if (!window.confirm(`Run Test Publish for "${activePage.label}" in ${CURRENT_ENV} sandbox? (Zero writes to production site_content.)`)) return;

  isTestPublishing = true;
  const btn = $('ve-test-publish-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Publishing (Test)...'; }
  logVeActivity('test_publish_started', `test_published/${activePage.key}`);

  try {
    const vers = loadTestVersions(activePage.key);
    const nextTestVer = vers.length ? Math.max(...vers.map((v) => v.testVersion)) + 1 : 1;
    const sum = summarizeDraft(draft);
    const record = {
      testVersion: nextTestVer,
      env: CURRENT_ENV,
      pageKey: activePage.key,
      draftVersionRef: lastVersionNumber,
      editorEmail: currentUser?.email || '',
      editorUid: currentUser?.uid || '',
      publishedAt: new Date().toLocaleString(),
      summary: `${sum.elements} edits, ${sum.added} added, ${sum.hidden} hidden`,
      snapshot: cloneObj(draft)
    };
    vers.push(record);
    localStorage.setItem(testVerKey(activePage.key), JSON.stringify(vers));
    localStorage.setItem(testPubKey(activePage.key), JSON.stringify(record));
    logVeActivity('test_publish_succeeded', `test_published/${activePage.key}`, `v${nextTestVer}`);
    showVeToast(`Test Publish v${nextTestVer} succeeded in ${CURRENT_ENV} sandbox!`);
    openPrePublishModal();
  } catch (err) {
    logVeActivity('test_publish_failed', `test_published/${activePage.key}`, err?.message || 'error');
    showVeToast('Test Publish failed.', true);
  } finally {
    isTestPublishing = false;
    if (btn) btn.textContent = 'Test Publish (LOCAL Sandbox)';
  }
}

function openPrePublishModal() {
  logVeActivity('validation_started', `pages/${activePage.key}`);
  const issues = runPrePublishValidation();
  logVeActivity('validation_completed', `pages/${activePage.key}`, `${issues.length} issues`);
  const crit = issues.filter((i) => i.severity === 'critical').length;
  const warn = issues.filter((i) => i.severity === 'warning').length;
  const info = issues.filter((i) => i.severity === 'info').length;

  const curSum = summarizeDraft(draft);
  const testPub = loadTestPublished(activePage.key);
  const pubSum = testPub ? summarizeDraft(testPub.snapshot || {}) : { elements: 0, added: 0, hidden: 0, removed: 0, reordered: false };

  const issueHtml = issues.length
    ? `<div class="ve-val-list">${issues.map((i) => `
        <div class="ve-val-item ve-val-item--${i.severity}">
          <div class="ve-val-head"><span>${esc(i.severity)}</span><span>${esc(i.section)}</span></div>
          <div>${esc(i.desc)}</div>
          <div style="opacity:0.82;margin-top:0.15rem;"><strong>Suggested fix:</strong> ${esc(i.fix)}</div>
        </div>`).join('')}</div>`
    : '<div class="ve-prop-card" style="background:#ECFDF3;color:#166534;">No validation issues detected.</div>';

  $('ve-publish-body').innerHTML = `
    <div class="ve-compare-grid">
      <div class="ve-compare-col">
        <h4>Published (${testPub ? `Test v${testPub.testVersion}` : 'None in Sandbox'})</h4>
        <div>Element edits: ${pubSum.elements}<br>Inserted sections: ${pubSum.added}<br>Hidden sections: ${pubSum.hidden}<br>Reordered: ${pubSum.reordered ? 'Yes' : 'No'}</div>
      </div>
      <div class="ve-compare-col">
        <h4>Current Draft (Cloud v${lastVersionNumber})</h4>
        <div>Element edits: ${curSum.elements}<br>Inserted sections: ${curSum.added}<br>Hidden sections: ${curSum.hidden}<br>Reordered: ${curSum.reordered ? 'Yes' : 'No'}</div>
      </div>
    </div>
    <div style="margin-top:0.8rem;font-size:0.75rem;font-weight:700;color:#0F2C23;">
      Validation Results: <span style="color:#DC2626;">${crit} Critical</span> · <span style="color:#D97706;">${warn} Warning</span> · <span style="color:#0284C7;">${info} Info</span>
    </div>
    ${issueHtml}
  `;

  const testBtn = $('ve-test-publish-btn');
  if (testBtn) {
    const allowed = currentRole === 'super_admin' && isSafeTestEnv() && crit === 0;
    testBtn.disabled = !allowed;
    testBtn.onclick = () => executeTestPublish(issues);
  }

  renderTestVersionsUI();
  $('ve-publish-modal').classList.add('is-open');
  logVeActivity('open_publish_modal', `pages/${activePage.key}`, `env=${CURRENT_ENV}`);
}

function initUI(user, role) {
  currentUser = user;
  currentRole = role;
  $('ve-save-draft-btn').addEventListener('click', saveDraftToFirebase);
  $('ve-publish-btn').addEventListener('click', openPrePublishModal);
  $('ve-publish-close').addEventListener('click', () => $('ve-publish-modal').classList.remove('is-open'));
  $('ve-publish-cancel').addEventListener('click', () => $('ve-publish-modal').classList.remove('is-open'));
  $('ve-publish-modal').addEventListener('click', (e) => { if (e.target === $('ve-publish-modal')) $('ve-publish-modal').classList.remove('is-open'); });
  window.addEventListener('beforeunload', (e) => {
    if (isDirtySinceSave && canEdit()) { e.preventDefault(); e.returnValue = ''; }
  });
  $('ve-role-badge').textContent = role.replace('_', ' ');
  const envPill = $('ve-env-pill');
  if (envPill) {
    envPill.textContent = `ENV: ${CURRENT_ENV}`;
    envPill.classList.toggle('ve-env-pill--prod', !isSafeTestEnv());
  }

  if (!canEdit()) {
    selectMode = false;
    $('ve-select-mode-btn').disabled = true;
    $('ve-select-mode-btn').textContent = 'Read-Only';
    $('ve-select-mode-btn').classList.remove('is-active');
    $('ve-reset-preview-btn').disabled = true;
    $('ve-save-draft-btn').disabled = true;
  }

  $('ve-page-select').innerHTML = PAGES.map((p) => `<option value="${esc(p.key)}">${esc(p.label)}</option>`).join('');
  $('ve-page-select').addEventListener('change', (e) => {
    const picked = PAGES.find((p) => p.key === e.target.value);
    if (picked) loadPreviewPage(picked);
  });

  document.querySelectorAll('[data-vp]').forEach((b) => b.addEventListener('click', () => setViewport(b.dataset.vp)));
  document.querySelectorAll('[data-tool]').forEach((b) => b.addEventListener('click', () => renderToolDrawer(b.dataset.tool)));

  $('ve-select-mode-btn').addEventListener('click', () => {
    if (!canEdit()) return;
    selectMode = !selectMode;
    $('ve-select-mode-btn').textContent = selectMode ? 'Select: ON' : 'Select: OFF';
    $('ve-select-mode-btn').classList.toggle('is-active', selectMode);
  });

  $('ve-undo-btn').addEventListener('click', performUndo);
  $('ve-redo-btn').addEventListener('click', performRedo);
  document.addEventListener('keydown', (e) => {
    if (!canEdit() || e.target.closest('input, textarea, select')) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      e.preventDefault();
      performUndo();
    } else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) {
      e.preventDefault();
      performRedo();
    }
  });

  $('ve-reset-preview-btn').addEventListener('click', () => {
    if (window.confirm('Discard all local draft edits and section changes for this page?')) {
      resetPreviewChanges();
    }
  });

  $('ve-reload-btn').addEventListener('click', () => loadPreviewPage(activePage));
  $('ve-media-close').addEventListener('click', () => $('ve-media-modal').classList.remove('is-open'));
  $('ve-media-modal').addEventListener('click', (e) => { if (e.target === $('ve-media-modal')) $('ve-media-modal').classList.remove('is-open'); });
  $('ve-tpl-close').addEventListener('click', () => $('ve-tpl-modal').classList.remove('is-open'));
  $('ve-tpl-modal').addEventListener('click', (e) => { if (e.target === $('ve-tpl-modal')) $('ve-tpl-modal').classList.remove('is-open'); });
  $('ve-tpl-preview-close').addEventListener('click', () => $('ve-tpl-preview-box').classList.add('hidden'));

  $('ve-preview-frame').addEventListener('load', () => {
    $('ve-loading-bar').classList.add('hidden');
    attachIframeBridge();
  });

  window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin) return;
    if (event.source !== $('ve-preview-frame').contentWindow) return;
    const msg = event.data;
    if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') return;
    if (msg.type !== 'cv-ve:ping') return;
  });

  const urlPage = new URLSearchParams(window.location.search).get('page');
  const initial = PAGES.find((p) => p.key === urlPage) || PAGES[0];
  renderToolDrawer('sections');
  loadPreviewPage(initial);
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    $('ve-gate-title').textContent = 'Sign In Required';
    $('ve-gate-msg').textContent = 'Please sign in through the Admin Dashboard to open the Visual Live Editor.';
    return;
  }
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    const role = snap.exists() ? snap.data().role : null;
    if (role !== 'super_admin' && role !== 'editor' && role !== 'viewer') {
      $('ve-gate-title').textContent = 'Access Denied';
      $('ve-gate-msg').textContent = 'Your account does not have an authorized CMS role in Firestore users/{uid}.';
      return;
    }
    $('ve-gate').classList.add('hidden');
    $('ve-app').classList.remove('hidden');
    initUI(user, role);
  } catch {
    $('ve-gate-title').textContent = 'Connection Error';
    $('ve-gate-msg').textContent = 'Could not verify your role from Firestore. Check your connection and Firestore rules.';
  }
});
