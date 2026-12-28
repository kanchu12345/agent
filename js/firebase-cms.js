/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Real-Time Firebase Live Visual Editor (CMS)
   Edits EVERY text & image on the website with Firebase Firestore + Storage + Auth
   Includes Local Draft fallback + Export/Import JSON so editing always works.
   ========================================================================== */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-analytics.js';
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js';
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-storage.js';

/* --------------------------------------------------------------------------
   1. Initialize Firebase (User's Exact Project Configuration)
   -------------------------------------------------------------------------- */
const firebaseConfig = {
  apiKey: "AIzaSyBw9KrJxRd--tWQKRn-1Xj5Xs_aOh7RD_U",
  authDomain: "travel--agent.firebaseapp.com",
  projectId: "travel--agent",
  storageBucket: "travel--agent.firebasestorage.app",
  messagingSenderId: "337756297842",
  appId: "1:337756297842:web:2d8d3689b6bb9f822680eb",
  measurementId: "G-LDXN91QV6N"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

isAnalyticsSupported()
  .then((supported) => { if (supported) getAnalytics(app); })
  .catch(() => {});

const CMS_PAGE_KEY = (() => {
  const rawPath = (window.location.pathname || '/').toLowerCase();
  const fileName = rawPath.split('/').pop() || '';
  if (fileName === '' || fileName === 'index.html' || fileName === 'index') return 'homepage';
  if (fileName.includes('destinations')) return 'destinations';
  if (fileName.includes('things-to-do')) return 'things_to_do';
  if (fileName.includes('blog')) return 'blog';
  if (fileName.includes('about')) return 'about';
  if (fileName.includes('contact')) return 'contact';
  if (fileName.includes('tour-package')) {
    const params = new URLSearchParams(window.location.search || '');
    const slug = (params.get('slug') || 'default')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '_')
      .slice(0, 80);
    return `tour_package__${slug}`;
  }
  if (fileName.includes('tours')) return 'tours';
  // Safe isolated key for any future page — never overwrite 'homepage'
  const safeKey = fileName
    .replace(/\.html?$/i, '')
    .replace(/[^a-z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '') || 'unknown_page';
  return `page__${safeKey}`;
})();

const CMS_DOC_REF = doc(db, 'site_content', CMS_PAGE_KEY);
const LOCAL_STORAGE_KEY = `ceylon_voyage_cms_${CMS_PAGE_KEY}_v1`;

/* --------------------------------------------------------------------------
   2. Auto-Index Every Text & Image Element Deterministically
   -------------------------------------------------------------------------- */
const TEXT_SELECTOR = [
  'header a.nav-link',
  'header .dropdown-link',
  'header .header-book-btn span:first-child',
  'main h1', 'main h2', 'main h3',
  'main p',
  'main .eyebrow',
  'main .hero-tagline',
  'main .hero-sub',
  'main .dest-intro__eyebrow',
  'main .dest-intro__title',
  'main .dest-intro__lead',
  'main .dest-card__title',
  'main .dest-card__tagline',
  'main .dest-card__desc',
  'main .exp-group__title',
  'main .exp-photo-card__title',
  'main .exp-photo-card__tagline',
  'main .exp-photo-card__desc',
  'main .tour-card__tag',
  'main .tour-card__meta',
  'main .about-cert-card__title',
  'main .about-cert-card__sub',
  'main .about-pillar__label',
  'main .about-pillar__sub',
  'main .tailor-step span:last-child',
  'main .testimonial-author strong',
  'main .testimonial-author span',
  'main .contact-card__label',
  'main .contact-card__value',
  'main .pill-btn span:first-child',
  'main .destinations-bar__title',
  'footer .footer-heading',
  'footer .footer-summary',
  'footer .footer-bottom p'
].join(', ');

const editableTextNodes = [];
const editableImgNodes = [];
const defaultSnapshot = { texts: {}, images: {} };
let currentData = { texts: {}, images: {} };
let isEditMode = false;
let currentUser = null;
let firebaseConnected = false;
let activeImageKey = null;

function computeStableCmsKey(el, prefix, fallbackIndex) {
  const explicit = el.getAttribute('data-cms-id');
  if (explicit && explicit.trim()) {
    return `${prefix}_id_${explicit.trim().replace(/[^a-zA-Z0-9_-]/g, '_')}`;
  }
  if (el.id && el.id.trim()) {
    return `${prefix}_el_${el.id.trim().replace(/[^a-zA-Z0-9_-]/g, '_')}`;
  }
  const section = el.closest('section[id], header, footer, main');
  const scope = section
    ? (section.id ? section.id : section.tagName.toLowerCase())
    : 'doc';
  const tag = el.tagName.toLowerCase();
  const safeScope = scope.replace(/[^a-zA-Z0-9_-]/g, '_');
  const scopedSiblings = section
    ? Array.from(section.querySelectorAll(tag)).indexOf(el) + 1
    : fallbackIndex;
  return `${prefix}_${safeScope}_${tag}_${scopedSiblings}`;
}

function indexEditableElements() {
  const seenText = new Set();
  const usedTextKeys = new Set();
  let tIdx = 0;
  document.querySelectorAll(TEXT_SELECTOR).forEach((el) => {
    if (seenText.has(el)) return;
    if (el.closest('#package-modal, .cms-toolbar, .cms-modal, .mobile-drawer')) return;
    seenText.add(el);
    tIdx += 1;
    const legacyKey = `text_${tIdx}`;
    let key = computeStableCmsKey(el, 'text', tIdx);
    if (usedTextKeys.has(key)) key = `${key}_${tIdx}`;
    usedTextKeys.add(key);
    el.setAttribute('data-cms-text', key);
    el.setAttribute('data-cms-legacy-key', legacyKey);
    defaultSnapshot.texts[key] = el.innerHTML;
    editableTextNodes.push({ key, legacyKey, el });
  });

  const usedImgKeys = new Set();
  let iIdx = 0;
  document.querySelectorAll('img').forEach((img) => {
    if (img.closest('#package-modal, .cms-modal')) return;
    iIdx += 1;
    const legacyKey = `img_${iIdx}`;
    let key = computeStableCmsKey(img, 'img', iIdx);
    if (usedImgKeys.has(key)) key = `${key}_${iIdx}`;
    usedImgKeys.add(key);
    img.setAttribute('data-cms-img', key);
    img.setAttribute('data-cms-legacy-img-key', legacyKey);
    defaultSnapshot.images[key] = {
      src: img.getAttribute('src') || '',
      alt: img.getAttribute('alt') || `Image ${iIdx}`
    };
    editableImgNodes.push({ key, legacyKey, el: img });
  });
}

/* --------------------------------------------------------------------------
   3. Apply Saved Data (Firestore or LocalStorage) to DOM
   -------------------------------------------------------------------------- */
function applyDataToDOM(data) {
  if (!data) return;
  const texts = data.texts || {};
  const images = data.images || {};

  editableTextNodes.forEach(({ key, legacyKey, el }) => {
    const val = Object.prototype.hasOwnProperty.call(texts, key)
      ? texts[key]
      : (Object.prototype.hasOwnProperty.call(texts, legacyKey) ? texts[legacyKey] : undefined);
    if (typeof val === 'string' && document.activeElement !== el) {
      el.innerHTML = val;
    }
  });

  editableImgNodes.forEach(({ key, legacyKey, el }) => {
    const imgData = images[key] || images[legacyKey];
    if (imgData && imgData.src) {
      el.setAttribute('src', imgData.src);
      if (typeof imgData.alt === 'string') {
        el.setAttribute('alt', imgData.alt);
      }
    }
  });
}

function collectCurrentDOMData() {
  const texts = {};
  const images = {};

  editableTextNodes.forEach(({ key, el }) => {
    if (el.innerHTML !== defaultSnapshot.texts[key]) {
      texts[key] = el.innerHTML;
    }
  });

  editableImgNodes.forEach(({ key, el }) => {
    const src = el.getAttribute('src') || '';
    const alt = el.getAttribute('alt') || '';
    if (src !== defaultSnapshot.images[key].src || alt !== defaultSnapshot.images[key].alt) {
      images[key] = { src, alt };
    }
  });

  return { texts, images };
}

function loadLocalDraft() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveLocalDraft(data) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch {
    showToast('Browser local storage is full — save to Firebase instead.');
  }
}

/* --------------------------------------------------------------------------
   4. Build Floating Admin UI (Toolbar, Image Editor, All-Images, Auth Modal)
   -------------------------------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  const el = document.getElementById('cms-toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 3400);
}

function injectEditorUI() {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div class="cms-toast" id="cms-toast" role="status" aria-live="polite"></div>
    <div class="cms-img-tooltip" id="cms-img-tooltip">Click to Replace Image</div>

    <!-- Floating Admin Toolbar -->
    <div class="cms-toolbar" id="cms-toolbar" role="region" aria-label="Live Website Editor">
      <div class="cms-toolbar__left">
        <span class="cms-badge" id="cms-status-badge">
          <span class="cms-dot" id="cms-status-dot"></span>
          <span id="cms-status-text">Live Editor</span>
        </span>
        <button class="cms-btn cms-btn--ocean" id="cms-toggle-edit" type="button">Edit Mode: OFF</button>
        <button class="cms-btn" id="cms-open-images" type="button">All Images (${editableImgNodes.length})</button>
      </div>
      <div class="cms-toolbar__right">
        <button class="cms-btn cms-btn--gold" id="cms-save-btn" type="button">Save to Firebase</button>
        <button class="cms-btn" id="cms-auth-btn" type="button">Admin Login</button>
        <button class="cms-btn" id="cms-export-btn" type="button">Export JSON</button>
        <button class="cms-btn cms-btn--danger" id="cms-reset-btn" type="button">Reset</button>
        <button class="cms-btn" id="cms-close-bar" type="button" aria-label="Hide editor toolbar">&times;</button>
      </div>
    </div>

    <!-- Single Image Replacement Modal -->
    <div class="cms-modal" id="cms-img-modal" role="dialog" aria-modal="true" aria-labelledby="cms-img-modal-title">
      <div class="cms-modal__box">
        <div class="cms-modal__head">
          <h3 class="cms-modal__title" id="cms-img-modal-title">Replace Image</h3>
          <button class="cms-modal__close" id="cms-img-modal-close" type="button" aria-label="Close">&times;</button>
        </div>
        <img class="cms-preview-img" id="cms-img-preview" src="" alt="Selected image preview">

        <div class="cms-field">
          <label class="cms-label" for="cms-img-file">Upload New Image (WebP, JPEG, or PNG — max 5 MB)</label>
          <input class="cms-input" type="file" id="cms-img-file" accept="image/webp,image/jpeg,image/png">
        </div>

        <div class="cms-field">
          <label class="cms-label" for="cms-img-url">Or Paste Image URL</label>
          <input class="cms-input" type="url" id="cms-img-url" placeholder="https://...">
        </div>

        <div class="cms-field">
          <label class="cms-label" for="cms-img-alt">Image Alt Description (SEO)</label>
          <input class="cms-input" type="text" id="cms-img-alt" placeholder="Describe this image">
        </div>

        <p class="cms-note" id="cms-img-note">Uploaded images are uploaded to Firebase Storage (or automatically optimized locally if Storage is not enabled yet).</p>

        <div style="display:flex; gap:0.6rem; justify-content:flex-end; flex-wrap:wrap;">
          <button class="cms-btn" id="cms-img-restore" type="button">Restore Default</button>
          <button class="cms-btn cms-btn--gold" id="cms-img-apply" type="button">Apply Image</button>
        </div>
      </div>
    </div>

    <!-- All Images Manager Modal (for Hero slides, banners, backgrounds & cards) -->
    <div class="cms-modal" id="cms-all-images-modal" role="dialog" aria-modal="true" aria-labelledby="cms-all-img-title">
      <div class="cms-modal__box cms-modal__box--wide">
        <div class="cms-modal__head">
          <h3 class="cms-modal__title" id="cms-all-img-title">All Website Images (${editableImgNodes.length})</h3>
          <button class="cms-modal__close" id="cms-all-img-close" type="button" aria-label="Close">&times;</button>
        </div>
        <p class="cms-note">Select any image below — including Hero slides, background banners, logo, and tour cards — to replace it live.</p>
        <div class="cms-images-grid" id="cms-images-grid"></div>
      </div>
    </div>

    <!-- Firebase Admin Login Modal -->
    <div class="cms-modal" id="cms-auth-modal" role="dialog" aria-modal="true" aria-labelledby="cms-auth-title">
      <div class="cms-modal__box">
        <div class="cms-modal__head">
          <h3 class="cms-modal__title" id="cms-auth-title">Firebase Admin Sign In</h3>
          <button class="cms-modal__close" id="cms-auth-close" type="button" aria-label="Close">&times;</button>
        </div>
        <p class="cms-note">Sign in with your Firebase Authentication email &amp; password (project: <strong>travel--agent</strong>) to publish live changes for all visitors.</p>
        <form id="cms-auth-form">
          <div class="cms-field">
            <label class="cms-label" for="cms-auth-email">Admin Email</label>
            <input class="cms-input" type="email" id="cms-auth-email" required placeholder="admin@ceylonvoyage.com">
          </div>
          <div class="cms-field">
            <label class="cms-label" for="cms-auth-pass">Password</label>
            <input class="cms-input" type="password" id="cms-auth-pass" required placeholder="••••••••">
          </div>
          <div style="display:flex; gap:0.6rem; justify-content:flex-end; margin-top:1rem;">
            <button class="cms-btn cms-btn--gold" type="submit">Sign In</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(wrapper);
}

/* --------------------------------------------------------------------------
   5. Image Compression Helper (Fallback when Firebase Storage is unavailable)
   -------------------------------------------------------------------------- */
function compressImageToDataUrl(file, maxWidth = 1280, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const out = canvas.toDataURL('image/webp', quality);
        resolve(out.startsWith('data:image/webp') ? out : canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* --------------------------------------------------------------------------
   6. Wire Interactive Live Editing (Every Text & Every Image)
   -------------------------------------------------------------------------- */
function setEditMode(enabled) {
  isEditMode = enabled;
  document.body.classList.toggle('cms-edit-active', enabled);

  editableTextNodes.forEach(({ el }) => {
    el.setAttribute('contenteditable', enabled ? 'true' : 'false');
    if (enabled) {
      el.setAttribute('spellcheck', 'true');
    } else {
      el.removeAttribute('spellcheck');
    }
  });

  const btn = document.getElementById('cms-toggle-edit');
  if (btn) {
    btn.textContent = enabled ? 'Edit Mode: ON' : 'Edit Mode: OFF';
    btn.classList.toggle('cms-btn--gold', enabled);
    btn.classList.toggle('cms-btn--ocean', !enabled);
  }

  if (enabled) {
    showToast('Edit Mode ON — click any text to type, or click any image to replace.');
  }
}

function openImageModal(imgKey) {
  const entry = editableImgNodes.find((n) => n.key === imgKey);
  if (!entry) return;
  activeImageKey = imgKey;

  const modal = document.getElementById('cms-img-modal');
  const preview = document.getElementById('cms-img-preview');
  const urlInput = document.getElementById('cms-img-url');
  const altInput = document.getElementById('cms-img-alt');
  const fileInput = document.getElementById('cms-img-file');

  const src = entry.el.getAttribute('src') || '';
  const alt = entry.el.getAttribute('alt') || '';

  if (preview) preview.src = src;
  if (urlInput) urlInput.value = src.startsWith('data:') ? '' : src;
  if (altInput) altInput.value = alt;
  if (fileInput) fileInput.value = '';
  if (modal) modal.classList.add('is-open');
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function populateAllImagesGrid() {
  const grid = document.getElementById('cms-images-grid');
  if (!grid) return;
  grid.innerHTML = '';

  editableImgNodes.forEach(({ key, el }) => {
    const src = el.getAttribute('src') || '';
    const alt = el.getAttribute('alt') || key;
    const card = document.createElement('div');
    card.className = 'cms-img-card';
    card.innerHTML = `
      <img src="${escapeHtmlAttr(src)}" alt="${escapeHtmlAttr(alt)}">
      <div class="cms-img-card__meta">
        <span class="cms-img-card__name" title="${escapeHtmlAttr(alt)}">${escapeHtmlAttr(alt || key)}</span>
        <button class="cms-btn cms-btn--ocean" type="button" style="min-height:30px; font-size:0.68rem;">Replace</button>
      </div>
    `;
    card.querySelector('button').addEventListener('click', () => {
      document.getElementById('cms-all-images-modal').classList.remove('is-open');
      openImageModal(key);
    });
    grid.appendChild(card);
  });
}

async function saveAllChanges() {
  const data = collectCurrentDOMData();
  currentData = data;
  saveLocalDraft(data);

  try {
    await setDoc(CMS_DOC_REF, {
      texts: data.texts,
      images: data.images,
      updatedAt: serverTimestamp(),
      updatedBy: currentUser ? currentUser.email : 'anonymous'
    });
    firebaseConnected = true;
    updateStatusBadge();
    showToast('Saved live to Firebase! All visitors see your updates immediately.');
  } catch (err) {
    console.warn('Firebase save note:', err);
    if (err && err.code === 'permission-denied') {
      showToast('Saved locally! Sign in as Admin (or update Firestore rules) to publish to Firebase.');
    } else {
      showToast('Saved locally! Enable Firestore in Firebase Console to sync live.');
    }
  }
}

function updateStatusBadge() {
  const dot = document.getElementById('cms-status-dot');
  const text = document.getElementById('cms-status-text');
  const authBtn = document.getElementById('cms-auth-btn');

  if (dot) dot.classList.toggle('cms-dot--live', firebaseConnected);
  if (text) {
    if (currentUser) {
      text.textContent = `Firebase Live (${currentUser.email.split('@')[0]})`;
    } else if (firebaseConnected) {
      text.textContent = 'Firebase Connected';
    } else {
      text.textContent = 'Local Draft Mode';
    }
  }
  if (authBtn) {
    authBtn.textContent = currentUser ? 'Sign Out' : 'Admin Login';
  }
}

function bindEditorEvents() {
  const toolbar = document.getElementById('cms-toolbar');
  const tooltip = document.getElementById('cms-img-tooltip');
  const toggleBtn = document.getElementById('cms-toggle-edit');
  const saveBtn = document.getElementById('cms-save-btn');
  const resetBtn = document.getElementById('cms-reset-btn');
  const exportBtn = document.getElementById('cms-export-btn');
  const closeBarBtn = document.getElementById('cms-close-bar');
  const openImagesBtn = document.getElementById('cms-open-images');
  const authBtn = document.getElementById('cms-auth-btn');

  // Open toolbar via Footer Admin button or Ctrl+Shift+E or ?edit=1
  const footerTrigger = document.getElementById('footer-admin-trigger');
  function openToolbar(autoEnableEdit = true) {
    if (toolbar) toolbar.classList.add('is-open');
    if (autoEnableEdit && !isEditMode) setEditMode(true);
  }

  if (footerTrigger) {
    footerTrigger.addEventListener('click', () => openToolbar(true));
  }

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') {
      e.preventDefault();
      if (toolbar && toolbar.classList.contains('is-open')) {
        setEditMode(false);
        toolbar.classList.remove('is-open');
      } else {
        openToolbar(true);
      }
    }
  });

  if (new URLSearchParams(window.location.search).get('edit') === '1' || window.location.hash === '#edit') {
    openToolbar(true);
  }

  // Prevent link navigation while editing text or clicking images in Edit Mode
  document.addEventListener('click', (e) => {
    if (!isEditMode) return;
    if (e.target.closest('.cms-toolbar, .cms-modal')) return;

    const img = e.target.closest('[data-cms-img]');
    if (img) {
      e.preventDefault();
      e.stopPropagation();
      openImageModal(img.getAttribute('data-cms-img'));
      return;
    }

    const txt = e.target.closest('[data-cms-text]');
    if (txt) {
      e.preventDefault();
      e.stopPropagation();
      txt.focus();
    }
  }, true);

  // Auto-save local draft on text edit
  document.addEventListener('input', (e) => {
    if (!isEditMode) return;
    if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-cms-text')) {
      saveLocalDraft(collectCurrentDOMData());
    }
  });

  // Hover tooltip for images in Edit Mode
  document.addEventListener('mousemove', (e) => {
    if (!isEditMode || !tooltip) return;
    const img = e.target.closest('[data-cms-img]');
    if (img && !e.target.closest('.cms-modal')) {
      tooltip.style.left = `${e.clientX}px`;
      tooltip.style.top = `${e.clientY}px`;
      tooltip.classList.add('is-visible');
    } else {
      tooltip.classList.remove('is-visible');
    }
  });

  if (toggleBtn) toggleBtn.addEventListener('click', () => setEditMode(!isEditMode));
  if (saveBtn) saveBtn.addEventListener('click', saveAllChanges);
  if (closeBarBtn) {
    closeBarBtn.addEventListener('click', () => {
      setEditMode(false);
      if (toolbar) toolbar.classList.remove('is-open');
    });
  }

  if (openImagesBtn) {
    openImagesBtn.addEventListener('click', () => {
      populateAllImagesGrid();
      document.getElementById('cms-all-images-modal').classList.add('is-open');
    });
  }

  // Export JSON backup
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(collectCurrentDOMData(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ceylon-voyage-content.json';
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('Exported content backup JSON.');
    });
  }

  // Reset all edits back to original HTML defaults
  if (resetBtn) {
    resetBtn.addEventListener('click', async () => {
      if (!window.confirm('Reset all edited texts and images back to the original defaults?')) return;
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      applyDataToDOM(defaultSnapshot);
      try {
        await setDoc(CMS_DOC_REF, { texts: {}, images: {}, updatedAt: serverTimestamp() });
      } catch {}
      showToast('All texts and images restored to defaults.');
    });
  }

  // Single Image Modal Actions
  const imgModal = document.getElementById('cms-img-modal');
  const imgClose = document.getElementById('cms-img-modal-close');
  const imgFile = document.getElementById('cms-img-file');
  const imgUrl = document.getElementById('cms-img-url');
  const imgAlt = document.getElementById('cms-img-alt');
  const imgPreview = document.getElementById('cms-img-preview');
  const imgApply = document.getElementById('cms-img-apply');
  const imgRestore = document.getElementById('cms-img-restore');

  let pendingUploadedSrc = null;

  if (imgClose) imgClose.addEventListener('click', () => imgModal.classList.remove('is-open'));
  if (imgModal) imgModal.addEventListener('click', (e) => { if (e.target === imgModal) imgModal.classList.remove('is-open'); });

  if (imgFile) {
    imgFile.addEventListener('change', async () => {
      const file = imgFile.files && imgFile.files[0];
      if (!file) return;
      showToast('Processing image...');
      try {
        // Attempt Firebase Storage upload first
        const ext = (file.name.split('.').pop() || 'webp').toLowerCase();
        const fileRef = storageRef(storage, `cms-images/${activeImageKey}_${Date.now()}.${ext}`);
        await uploadBytes(fileRef, file);
        pendingUploadedSrc = await getDownloadURL(fileRef);
        if (imgPreview) imgPreview.src = pendingUploadedSrc;
        if (imgUrl) imgUrl.value = pendingUploadedSrc;
        showToast('Uploaded to Firebase Storage! Click Apply Image.');
      } catch {
        // Fallback: compress to WebP data URL so replacement always works
        try {
          pendingUploadedSrc = await compressImageToDataUrl(file);
          if (imgPreview) imgPreview.src = pendingUploadedSrc;
          showToast('Image ready (optimized locally). Click Apply Image.');
        } catch (err) {
          showToast(err.message || 'Could not process image.');
        }
      }
    });
  }

  if (imgUrl) {
    imgUrl.addEventListener('input', () => {
      const v = imgUrl.value.trim();
      if (v) {
        pendingUploadedSrc = null;
        if (imgPreview) imgPreview.src = v;
      }
    });
  }

  if (imgApply) {
    imgApply.addEventListener('click', () => {
      const entry = editableImgNodes.find((n) => n.key === activeImageKey);
      if (!entry) return;
      const finalSrc = pendingUploadedSrc || (imgUrl ? imgUrl.value.trim() : '') || entry.el.getAttribute('src');
      const finalAlt = imgAlt ? imgAlt.value.trim() : entry.el.getAttribute('alt');
      if (finalSrc) entry.el.setAttribute('src', finalSrc);
      if (finalAlt) entry.el.setAttribute('alt', finalAlt);
      pendingUploadedSrc = null;
      saveLocalDraft(collectCurrentDOMData());
      imgModal.classList.remove('is-open');
      showToast('Image updated! Click "Save to Firebase" to publish live.');
    });
  }

  if (imgRestore) {
    imgRestore.addEventListener('click', () => {
      const entry = editableImgNodes.find((n) => n.key === activeImageKey);
      const def = defaultSnapshot.images[activeImageKey];
      if (!entry || !def) return;
      entry.el.setAttribute('src', def.src);
      entry.el.setAttribute('alt', def.alt);
      pendingUploadedSrc = null;
      saveLocalDraft(collectCurrentDOMData());
      imgModal.classList.remove('is-open');
      showToast('Restored default image.');
    });
  }

  // All Images Modal close
  const allImgModal = document.getElementById('cms-all-images-modal');
  const allImgClose = document.getElementById('cms-all-img-close');
  if (allImgClose) allImgClose.addEventListener('click', () => allImgModal.classList.remove('is-open'));
  if (allImgModal) allImgModal.addEventListener('click', (e) => { if (e.target === allImgModal) allImgModal.classList.remove('is-open'); });

  // Auth Modal
  const authModal = document.getElementById('cms-auth-modal');
  const authClose = document.getElementById('cms-auth-close');
  const authForm = document.getElementById('cms-auth-form');

  if (authBtn) {
    authBtn.addEventListener('click', async () => {
      if (currentUser) {
        await signOut(auth);
        showToast('Signed out of Firebase Admin.');
      } else if (authModal) {
        authModal.classList.add('is-open');
      }
    });
  }

  if (authClose) authClose.addEventListener('click', () => authModal.classList.remove('is-open'));
  if (authModal) authModal.addEventListener('click', (e) => { if (e.target === authModal) authModal.classList.remove('is-open'); });

  if (authForm) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('cms-auth-email').value.trim();
      const pass = document.getElementById('cms-auth-pass').value;
      try {
        await signInWithEmailAndPassword(auth, email, pass);
        authModal.classList.remove('is-open');
        showToast('Signed in! You can now publish live to Firebase.');
      } catch (err) {
        showToast(`Login failed: ${err.code || 'check email/password'}`);
      }
    });
  }
}

/* --------------------------------------------------------------------------
   7. Boot Live CMS & Real-Time Firestore Subscription
   -------------------------------------------------------------------------- */
function bootCMS() {
  indexEditableElements();
  injectEditorUI();
  bindEditorEvents();

  // Apply any local draft first for instant render
  const local = loadLocalDraft();
  if (local) {
    currentData = local;
    applyDataToDOM(local);
  }

  // Listen for Firebase Auth state
  onAuthStateChanged(auth, (user) => {
    currentUser = user || null;
    updateStatusBadge();
  });

  // Subscribe to real-time Firestore homepage document
  try {
    onSnapshot(
      CMS_DOC_REF,
      (snap) => {
        firebaseConnected = true;
        updateStatusBadge();
        if (snap.exists()) {
          const remote = snap.data();
          currentData = {
            texts: remote.texts || {},
            images: remote.images || {}
          };
          applyDataToDOM(currentData);
        }
      },
      () => {
        firebaseConnected = false;
        updateStatusBadge();
      }
    );
  } catch {
    firebaseConnected = false;
    updateStatusBadge();
  }

  // Global Single-Source-of-Truth Sync (site_settings/global -> ALL 15 pages)
  try {
    const GLOBAL_SETTINGS_REF = doc(db, 'site_settings', 'global');
    onSnapshot(
      GLOBAL_SETTINGS_REF,
      (snap) => {
        if (!snap.exists()) return;
        const g = snap.data() || {};
        if (g.brandLogo && typeof g.brandLogo === 'string') {
          document.querySelectorAll('.brand-logo-img, .footer-logo-img').forEach((img) => {
            img.src = g.brandLogo;
          });
        }
        if (g.address) {
          document.querySelectorAll('[data-site-address]').forEach((el) => {
            el.textContent = String(g.address);
          });
        }
        if (g.phone) {
          document.querySelectorAll('[data-site-phone]').forEach((el) => {
            el.textContent = String(g.phone);
            if (el.tagName === 'A') el.href = `tel:${String(g.phone).replace(/[^+\d]/g, '')}`;
          });
        }
        if (g.email) {
          document.querySelectorAll('[data-site-email]').forEach((el) => {
            el.textContent = String(g.email);
            if (el.tagName === 'A') el.href = `mailto:${String(g.email).trim()}`;
          });
        }
        window.CV_GLOBAL_SETTINGS = g;
      },
      () => { /* fail silently for offline / unconfigured doc */ }
    );
  } catch { /* ignore if blocked */ }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootCMS);
} else {
  bootCMS();
}
