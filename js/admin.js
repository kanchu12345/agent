/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Firebase CMS Admin Dashboard Engine (Phase D)
   Uses existing Firebase project: travel--agent
   Roles enforced server-side by firestore.rules / storage.rules
   ========================================================================== */

import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js';
import {
  getFirestore, collection, doc, getDoc, getDocs, setDoc, updateDoc,
  deleteDoc, addDoc, query, orderBy, limit, serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js';
import {
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged,
  setPersistence, browserLocalPersistence
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js';
import {
  getStorage, ref as storageRef, uploadBytes, getDownloadURL, deleteObject
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-storage.js';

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
const storage = getStorage(app);

setPersistence(auth, browserLocalPersistence).catch(() => {});

const PAGE_MAP = {
  homepage: { label: 'Homepage', file: 'index.html' },
  destinations: { label: 'Destinations', file: 'destinations.html' },
  things_to_do: { label: 'Things to Do', file: 'things-to-do.html' },
  tours: { label: 'Tours Directory', file: 'tours.html' },
  blog: { label: 'Blog & Tourism News', file: 'blog.html' },
  about: { label: 'About Us', file: 'about.html' },
  contact: { label: 'Contact Us', file: 'contact.html' }
};

const ALLOWED_IMG_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

let currentUser = null;
let currentRole = null; // 'super_admin' | 'editor' | 'viewer' | null
let activeView = 'overview';

const $ = (id) => document.getElementById(id);

function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtDate(ts) {
  if (!ts) return '—';
  try {
    const d = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
    return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString();
  } catch {
    return '—';
  }
}

function fmtBytes(n) {
  const b = Number(n || 0);
  if (!b) return '—';
  return b < 1024 * 1024 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1024 / 1024).toFixed(2)} MB`;
}

function canEdit() { return currentRole === 'super_admin' || currentRole === 'editor'; }
function isSuper() { return currentRole === 'super_admin'; }

let toastTimer = null;
function toast(msg) {
  const el = $('adm-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3600);
}

function friendlyErr(err) {
  const code = err && err.code ? err.code : '';
  if (code === 'permission-denied' || code === 'storage/unauthorized') {
    return 'Permission denied by Firebase Security Rules. Verify your role in Firestore users/{uid}.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Invalid email or password.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many failed attempts. Please wait a moment and try again.';
  }
  if (code === 'unavailable') {
    return 'Network or Firebase connection error. Check your internet connection.';
  }
  return (err && err.message) || 'An unexpected error occurred.';
}

async function logActivity(action, target, detail = '') {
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

function openModal(title, html) {
  $('adm-modal-title').textContent = title;
  $('adm-modal-body').innerHTML = html;
  $('adm-modal').classList.add('is-open');
}

function closeModal() {
  $('adm-modal').classList.remove('is-open');
  $('adm-modal-body').innerHTML = '';
}

/* ---------------- Auth Flow ---------------- */
async function resolveUserRole(user) {
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (!snap.exists()) return null;
    const role = snap.data().role;
    if (role === 'super_admin' || role === 'editor' || role === 'viewer') return role;
    return null;
  } catch {
    return null;
  }
}

function showAuthError(msg) {
  const el = $('adm-auth-alert');
  el.textContent = msg;
  el.classList.remove('hidden');
}

function updateRoleUI() {
  $('adm-user-email').textContent = currentUser ? (currentUser.email || currentUser.uid) : '—';
  $('adm-role-pill').textContent = currentRole ? currentRole.replace('_', ' ') : 'unauthorized';
  document.querySelectorAll('.adm-super-only').forEach((el) => {
    el.classList.toggle('hidden', !isSuper());
  });
}

/* ---------------- View Router ---------------- */
function setView(view) {
  activeView = view;
  document.querySelectorAll('.adm-nav__item').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.view === view);
  });
  $('adm-sidebar').classList.remove('is-open');

  if (view === 'overview') return renderOverview();
  if (view.startsWith('page:')) return renderPageEditor(view.slice(5));
  if (view === 'tour_packages') return renderTourPackages();
  if (view === 'media') return renderMediaLibrary();
  if (view === 'inquiries') return renderInquiries();
  if (view === 'users') return renderUsers();
  if (view === 'settings') return renderSettings();
}

/* ---------------- 1. Overview (Real Data Only) ---------------- */
async function renderOverview() {
  $('adm-page-title').textContent = 'Dashboard Overview';
  const content = $('adm-content');
  content.innerHTML = '<div class="adm-empty">Loading live metrics from Firebase...</div>';

  const staticToursCount = Array.isArray(window.CV_TOURS_INDEX) ? window.CV_TOURS_INDEX.length : 0;

  async function safeCount(colName, filterFn) {
    try {
      const snap = await getDocs(collection(db, colName));
      if (!filterFn) return { ok: true, count: snap.size };
      let c = 0;
      snap.forEach((d) => { if (filterFn(d.data())) c += 1; });
      return { ok: true, count: c };
    } catch {
      return { ok: false, count: null };
    }
  }

  const [siteContent, posts, media, inquiries, pendingInq, drafts, activitySnap] = await Promise.all([
    safeCount('site_content'),
    safeCount('posts'),
    safeCount('media'),
    safeCount('inquiries'),
    safeCount('inquiries', (d) => !d.status || d.status === 'pending'),
    safeCount('site_content', (d) => d.status === 'draft'),
    getDocs(query(collection(db, 'activity_logs'), orderBy('createdAt', 'desc'), limit(8))).catch(() => null)
  ]);

  const val = (r) => (r.ok ? String(r.count) : 'Not available');
  const cards = [
    { label: 'CMS Page Docs', value: val(siteContent), sub: 'site_content collection' },
    { label: 'Tour Packages', value: staticToursCount ? String(staticToursCount) : 'Not available', sub: 'Optimized static index' },
    { label: 'Blog Posts (CMS)', value: val(posts), sub: 'Firestore posts collection' },
    { label: 'Uploaded Media', value: val(media), sub: 'Firestore media metadata' },
    { label: 'Total Inquiries', value: val(inquiries), sub: 'Private admin-only records' },
    { label: 'Pending Inquiries', value: val(pendingInq), sub: 'Awaiting follow-up' },
    { label: 'Draft Pages', value: val(drafts), sub: 'Unpublished CMS docs' }
  ];

  let activityHtml = '<div class="adm-empty">No recent CMS activity logged yet.</div>';
  if (activitySnap && !activitySnap.empty) {
    const rows = [];
    activitySnap.forEach((d) => {
      const a = d.data();
      rows.push(`<tr>
        <td><span class="adm-badge adm-badge--info">${esc(a.action || 'update')}</span></td>
        <td>${esc(a.target || '—')}</td>
        <td>${esc(a.actorEmail || '—')}</td>
        <td>${esc(fmtDate(a.createdAt))}</td>
      </tr>`);
    });
    activityHtml = `<div class="adm-table-wrap"><table class="adm-table">
      <thead><tr><th>Action</th><th>Target</th><th>Actor</th><th>Time</th></tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table></div>`;
  }

  content.innerHTML = `
    ${!canEdit() ? '<div class="adm-notice">You are signed in with <strong>Viewer (read-only)</strong> permissions. Editing and publishing actions are disabled.</div>' : ''}
    <div class="adm-stats-grid">
      ${cards.map((c) => `
        <div class="adm-stat-card">
          <div class="adm-stat-card__label">${esc(c.label)}</div>
          <div class="adm-stat-card__value">${esc(c.value)}</div>
          <div class="adm-stat-card__sub">${esc(c.sub)}</div>
        </div>
      `).join('')}
    </div>
    <div class="adm-panel">
      <div class="adm-panel__head">
        <h3 class="adm-panel__title">Recent CMS Activity</h3>
        <button class="adm-btn adm-btn--sm" type="button" id="adm-refresh-ov">Refresh</button>
      </div>
      ${activityHtml}
    </div>
  `;
  $('adm-refresh-ov')?.addEventListener('click', renderOverview);
}

/* ---------------- 2. Page Content Editor (site_content/{pageKey}) ---------------- */
async function renderPageEditor(pageKey) {
  const meta = PAGE_MAP[pageKey] || { label: pageKey, file: `${pageKey}.html` };
  $('adm-page-title').textContent = `Page: ${meta.label}`;
  const content = $('adm-content');
  content.innerHTML = `<div class="adm-empty">Loading Firestore document <code>site_content/${esc(pageKey)}</code>...</div>`;

  let data = { texts: {}, images: {}, status: 'published' };
  let exists = false;
  try {
    const snap = await getDoc(doc(db, 'site_content', pageKey));
    if (snap.exists()) {
      exists = true;
      data = { texts: {}, images: {}, ...snap.data() };
    }
  } catch (err) {
    content.innerHTML = `<div class="adm-notice">${esc(friendlyErr(err))}</div>`;
    return;
  }

  const textEntries = Object.entries(data.texts || {});
  const imgEntries = Object.entries(data.images || {});
  const status = data.status || 'published';

  content.innerHTML = `
    <div class="adm-panel">
      <div class="adm-panel__head">
        <div>
          <h3 class="adm-panel__title">${esc(meta.label)} <span class="adm-badge adm-badge--${status === 'draft' ? 'draft' : 'published'}">${esc(status)}</span></h3>
          <div style="font-size:0.76rem;color:#5A6762;margin-top:0.25rem;">
            Document: <code>site_content/${esc(pageKey)}</code> ·
            Last updated: <strong>${esc(fmtDate(data.updatedAt))}</strong>
            ${data.updatedBy ? ` by <strong>${esc(data.updatedBy)}</strong>` : ''}
          </div>
        </div>
        <div class="adm-toolbar-row">
          <a class="adm-btn adm-btn--sm" href="${esc(meta.file)}" target="_blank" rel="noopener">Open Public Page</a>
          <a class="adm-btn adm-btn--sm" href="${esc(meta.file)}?edit=1" target="_blank" rel="noopener">Visual Overlay Editor</a>
        </div>
      </div>

      ${!exists ? `<div class="adm-notice">No Firestore overrides exist yet for <code>site_content/${esc(pageKey)}</code>. The public page currently shows its original HTML content. Use the Visual Overlay Editor (<code>?edit=1</code>) on the live page to create stable <code>data-cms-id</code> entries, or add a field below.</div>` : ''}

      <div id="adm-page-fields">
        <h4 style="margin:0.5rem 0;color:#0F2C23;">Text Fields (${textEntries.length})</h4>
        ${textEntries.length ? textEntries.map(([k, v]) => `
          <div class="adm-cms-field-row" data-text-row="${esc(k)}">
            <div><span class="adm-cms-key">${esc(k)}</span></div>
            <textarea class="adm-textarea" data-cms-text-val="${esc(k)}" ${canEdit() ? '' : 'readonly'}>${esc(v)}</textarea>
          </div>
        `).join('') : '<div class="adm-empty">No saved text override keys yet.</div>'}

        <h4 style="margin:1.25rem 0 0.5rem;color:#0F2C23;">Image Fields (${imgEntries.length})</h4>
        ${imgEntries.length ? imgEntries.map(([k, v]) => `
          <div class="adm-cms-field-row" data-img-row="${esc(k)}">
            <div><span class="adm-cms-key">${esc(k)}</span></div>
            <div style="display:grid;gap:0.4rem;">
              <input class="adm-input" type="url" data-cms-img-src="${esc(k)}" value="${esc(v && v.src ? v.src : '')}" placeholder="Image URL" ${canEdit() ? '' : 'readonly'}>
              <input class="adm-input" type="text" data-cms-img-alt="${esc(k)}" value="${esc(v && v.alt ? v.alt : '')}" placeholder="Alt text (SEO)" ${canEdit() ? '' : 'readonly'}>
            </div>
          </div>
        `).join('') : '<div class="adm-empty">No saved image override keys yet.</div>'}
      </div>

      ${canEdit() ? `
      <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid rgba(15,44,35,0.12);display:flex;flex-wrap:wrap;gap:0.6rem;justify-content:space-between;">
        <div class="adm-toolbar-row">
          <button class="adm-btn" type="button" id="adm-save-draft">Save Draft</button>
          <button class="adm-btn adm-btn--gold" type="button" id="adm-publish-page">Publish Changes</button>
          ${status === 'published' && exists ? '<button class="adm-btn adm-btn--danger" type="button" id="adm-unpublish-page">Unpublish</button>' : ''}
        </div>
        <button class="adm-btn adm-btn--sm" type="button" id="adm-view-versions">Version History</button>
      </div>` : ''}
    </div>
  `;

  async function savePage(nextStatus) {
    if (nextStatus === 'published' && !window.confirm(`Publish changes to "${meta.label}"? Public visitors will see this update.`)) return;
    const texts = {};
    content.querySelectorAll('[data-cms-text-val]').forEach((el) => { texts[el.dataset.cmsTextVal] = el.value; });
    const images = {};
    content.querySelectorAll('[data-cms-img-src]').forEach((el) => {
      const k = el.dataset.cmsImgSrc;
      const altEl = content.querySelector(`[data-cms-img-alt="${CSS.escape(k)}"]`);
      images[k] = { src: el.value.trim(), alt: altEl ? altEl.value.trim() : '' };
    });
    try {
      // Append version snapshot before overwriting
      if (exists) {
        await addDoc(collection(db, 'versions'), {
          entityType: 'site_content',
          entityId: pageKey,
          snapshot: data,
          savedBy: currentUser.email || currentUser.uid,
          createdAt: serverTimestamp()
        }).catch(() => {});
      }
      await setDoc(doc(db, 'site_content', pageKey), {
        texts,
        images,
        status: nextStatus,
        updatedAt: serverTimestamp(),
        updatedBy: currentUser.email || currentUser.uid
      }, { merge: true });
      await logActivity(nextStatus === 'published' ? 'publish' : 'save_draft', `site_content/${pageKey}`);
      toast(nextStatus === 'published' ? 'Published to Firebase!' : 'Draft saved to Firebase.');
      renderPageEditor(pageKey);
    } catch (err) {
      toast(friendlyErr(err));
    }
  }

  $('adm-save-draft')?.addEventListener('click', () => savePage('draft'));
  $('adm-publish-page')?.addEventListener('click', () => savePage('published'));
  $('adm-unpublish-page')?.addEventListener('click', () => {
    if (window.confirm(`Unpublish "${meta.label}" overrides and set status back to draft?`)) {
      savePage('draft');
    }
  });
  $('adm-view-versions')?.addEventListener('click', async () => {
    try {
      const vs = await getDocs(query(collection(db, 'versions'), orderBy('createdAt', 'desc'), limit(20)));
      const matches = [];
      vs.forEach((d) => { const v = d.data(); if (v.entityType === 'site_content' && v.entityId === pageKey) matches.push({ id: d.id, ...v }); });
      if (!matches.length) return openModal('Version History', '<div class="adm-empty">No previous snapshots found for this page yet.</div>');
      openModal(`Version History — ${meta.label}`, matches.map((m) => `
        <div style="padding:0.7rem 0;border-bottom:1px solid rgba(15,44,35,0.1);display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
          <div style="font-size:0.82rem;"><strong>${esc(fmtDate(m.createdAt))}</strong><br><span style="color:#5A6762;">by ${esc(m.savedBy || '—')}</span></div>
          <button class="adm-btn adm-btn--sm" type="button" data-restore-id="${esc(m.id)}">Restore</button>
        </div>`).join(''));
      $('adm-modal-body').querySelectorAll('[data-restore-id]').forEach((b) => {
        b.addEventListener('click', async () => {
          const picked = matches.find((x) => x.id === b.dataset.restoreId);
          if (!picked || !window.confirm('Restore this snapshot as a Draft?')) return;
          try {
            await setDoc(doc(db, 'site_content', pageKey), {
              texts: picked.snapshot.texts || {},
              images: picked.snapshot.images || {},
              status: 'draft',
              updatedAt: serverTimestamp(),
              updatedBy: currentUser.email || currentUser.uid
            }, { merge: true });
            await logActivity('restore_version', `site_content/${pageKey}`, picked.id);
            closeModal();
            toast('Snapshot restored as Draft.');
            renderPageEditor(pageKey);
          } catch (err) { toast(friendlyErr(err)); }
        });
      });
    } catch (err) {
      toast(friendlyErr(err));
    }
  });
}

/* ---------------- 3. Tour Packages (Reads Optimized 46-Tour Index) ---------------- */
async function renderTourPackages() {
  $('adm-page-title').textContent = 'Tour Packages (46)';
  const content = $('adm-content');
  const tours = Array.isArray(window.CV_TOURS_INDEX) ? window.CV_TOURS_INDEX : [];
  if (!tours.length) {
    content.innerHTML = '<div class="adm-empty">Optimized index <code>js/tours-index.js</code> did not load.</div>';
    return;
  }

  let overrides = {};
  try {
    const snap = await getDocs(collection(db, 'tours'));
    snap.forEach((d) => { overrides[d.id] = d.data(); });
  } catch {
    // Non-blocking
  }

  content.innerHTML = `
    <div class="adm-notice">
      Tour packages remain powered by the fast Phase C architecture (<code>js/tours-index.js</code> + 46 <code>js/tours-chunks/*.js</code>). Firestore overrides in <code>tours/{slug}</code> store CMS metadata safely without altering static slugs, prices, or itineraries.
    </div>
    <div class="adm-panel">
      <div class="adm-panel__head">
        <h3 class="adm-panel__title">All ${tours.length} Private Tour Packages</h3>
        <input class="adm-input" type="search" id="adm-tour-search" placeholder="Search by title, slug or category..." style="max-width:280px;">
      </div>
      <div class="adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>Tour Title</th><th>Category</th><th>Duration</th><th>CMS Status</th><th>Actions</th></tr></thead>
          <tbody id="adm-tours-tbody"></tbody>
        </table>
      </div>
    </div>
  `;

  function draw(q) {
    const term = (q || '').toLowerCase().trim();
    const list = tours.filter((t) => !term || `${t.title} ${t.slug} ${t.categoryLabel}`.toLowerCase().includes(term));
    $('adm-tours-tbody').innerHTML = list.map((t) => {
      const ov = overrides[t.slug];
      const st = ov && ov.status ? ov.status : 'published';
      return `<tr>
        <td><strong>${esc(t.title)}</strong><br><code style="font-size:0.72rem;color:#5A6762;">${esc(t.slug)}</code></td>
        <td>${esc(t.categoryLabel)}</td>
        <td>${esc(t.duration)}</td>
        <td><span class="adm-badge adm-badge--${st === 'draft' ? 'draft' : 'published'}">${esc(ov ? `CMS ${st}` : 'Static Live')}</span></td>
        <td>
          <a class="adm-btn adm-btn--sm" href="tour-package.html?slug=${encodeURIComponent(t.slug)}" target="_blank" rel="noopener">View</a>
          ${canEdit() ? `<button class="adm-btn adm-btn--sm adm-btn--gold" type="button" data-edit-tour="${esc(t.slug)}">SEO / Note</button>` : ''}
        </td>
      </tr>`;
    }).join('');

    $('adm-tours-tbody').querySelectorAll('[data-edit-tour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = tours.find((x) => x.slug === btn.dataset.editTour);
        const ov = overrides[t.slug] || {};
        openModal(`CMS Override — ${t.title}`, `
          <form id="adm-tour-ov-form">
            <div class="adm-field"><label class="adm-label">Slug (Protected)</label><input class="adm-input" value="${esc(t.slug)}" readonly></div>
            <div class="adm-field"><label class="adm-label">CMS Status</label>
              <select class="adm-select" id="ov-status">
                <option value="published" ${ov.status !== 'draft' ? 'selected' : ''}>published</option>
                <option value="draft" ${ov.status === 'draft' ? 'selected' : ''}>draft</option>
              </select>
            </div>
            <div class="adm-field"><label class="adm-label">Custom SEO Title (optional)</label><input class="adm-input" id="ov-seo-title" value="${esc(ov.seoTitle || '')}" placeholder="Leave blank to use default title"></div>
            <div class="adm-field"><label class="adm-label">Custom SEO Description (optional)</label><textarea class="adm-textarea" id="ov-seo-desc">${esc(ov.seoDescription || '')}</textarea></div>
            <button class="adm-btn adm-btn--gold" type="submit">Save Override</button>
          </form>
        `);
        $('adm-tour-ov-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          try {
            await setDoc(doc(db, 'tours', t.slug), {
              slug: t.slug,
              status: $('ov-status').value,
              seoTitle: $('ov-seo-title').value.trim(),
              seoDescription: $('ov-seo-desc').value.trim(),
              updatedAt: serverTimestamp(),
              updatedBy: currentUser.email || currentUser.uid
            }, { merge: true });
            await logActivity('update_tour_override', `tours/${t.slug}`);
            toast('Tour CMS override saved.');
            closeModal();
            renderTourPackages();
          } catch (err) { toast(friendlyErr(err)); }
        });
      });
    });
  }
  draw('');
  $('adm-tour-search').addEventListener('input', (e) => draw(e.target.value));
}

/* ---------------- 4. Media Library (JPEG/PNG/WebP, < 5 MB, No SVG) ---------------- */
async function renderMediaLibrary() {
  $('adm-page-title').textContent = 'Media Library';
  const content = $('adm-content');
  content.innerHTML = '<div class="adm-empty">Loading media library from Firebase...</div>';

  let items = [];
  try {
    const snap = await getDocs(query(collection(db, 'media'), orderBy('createdAt', 'desc'), limit(60)));
    snap.forEach((d) => items.push({ id: d.id, ...d.data() }));
  } catch (err) {
    content.innerHTML = `<div class="adm-notice">${esc(friendlyErr(err))}</div>`;
    return;
  }

  content.innerHTML = `
    <div class="adm-panel">
      <div class="adm-panel__head">
        <h3 class="adm-panel__title">Firebase Storage Media (${items.length})</h3>
        ${canEdit() ? `
        <div class="adm-toolbar-row">
          <input type="file" id="adm-media-input" accept="image/jpeg,image/png,image/webp" class="hidden">
          <button class="adm-btn adm-btn--gold" type="button" id="adm-upload-btn">Upload Image (JPEG / PNG / WebP · max 5 MB)</button>
        </div>` : ''}
      </div>
      <div id="adm-upload-status" class="adm-notice hidden"></div>
      ${items.length ? `<div class="adm-media-grid">
        ${items.map((m) => `
          <div class="adm-media-card">
            <img src="${esc(m.url || '')}" alt="${esc(m.alt || m.name || '')}" loading="lazy">
            <div class="adm-media-card__body">
              <div class="adm-media-card__name" title="${esc(m.name || '')}">${esc(m.name || m.id)}</div>
              <div style="color:#5A6762;">${esc(fmtBytes(m.size))} · ${esc(m.contentType || '')}</div>
              <div style="display:flex;gap:0.4rem;margin-top:0.25rem;">
                <button class="adm-btn adm-btn--sm" type="button" data-copy-url="${esc(m.url || '')}" style="flex:1;">Copy URL</button>
                ${isSuper() ? `<button class="adm-btn adm-btn--sm adm-btn--danger" type="button" data-del-media="${esc(m.id)}">Delete</button>` : ''}
              </div>
            </div>
          </div>`).join('')}
      </div>` : '<div class="adm-empty">No images uploaded through the CMS Media Library yet. Existing static images in <code>assets/</code> remain untouched.</div>'}
    </div>
  `;

  content.querySelectorAll('[data-copy-url]').forEach((b) => {
    b.addEventListener('click', () => {
      navigator.clipboard?.writeText(b.dataset.copyUrl).then(() => toast('Image URL copied!')).catch(() => toast(b.dataset.copyUrl));
    });
  });

  content.querySelectorAll('[data-del-media]').forEach((b) => {
    b.addEventListener('click', async () => {
      const m = items.find((x) => x.id === b.dataset.delMedia);
      if (!m || !window.confirm(`Delete "${m.name || m.id}" from Media Library?`)) return;
      try {
        if (m.storagePath) await deleteObject(storageRef(storage, m.storagePath)).catch(() => {});
        await deleteDoc(doc(db, 'media', m.id));
        await logActivity('delete_media', `media/${m.id}`, m.name || '');
        toast('Media item deleted.');
        renderMediaLibrary();
      } catch (err) { toast(friendlyErr(err)); }
    });
  });

  $('adm-upload-btn')?.addEventListener('click', () => $('adm-media-input').click());
  $('adm-media-input')?.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const statusEl = $('adm-upload-status');
    statusEl.classList.remove('hidden');

    if (!ALLOWED_IMG_TYPES.has(file.type)) {
      statusEl.textContent = 'Rejected: Only JPEG, PNG, and WebP images are permitted (SVG is blocked for security).';
      return;
    }
    if (file.size >= MAX_UPLOAD_BYTES) {
      statusEl.textContent = `Rejected: File size ${fmtBytes(file.size)} exceeds the 5 MB limit.`;
      return;
    }

    try {
      statusEl.textContent = `Uploading ${file.name} (${fmtBytes(file.size)})...`;
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const path = `site_media/${Date.now()}_${safeName}`;
      const ref = storageRef(storage, path);
      await uploadBytes(ref, file, { contentType: file.type });
      const url = await getDownloadURL(ref);
      await addDoc(collection(db, 'media'), {
        name: file.name,
        storagePath: path,
        url,
        contentType: file.type,
        size: file.size,
        alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
        uploadedBy: currentUser.email || currentUser.uid,
        createdAt: serverTimestamp()
      });
      await logActivity('upload_media', path, `${file.name} (${fmtBytes(file.size)})`);
      toast('Image uploaded successfully!');
      renderMediaLibrary();
    } catch (err) {
      statusEl.textContent = friendlyErr(err);
    }
  });
}

/* ---------------- 5. Inquiries ---------------- */
async function renderInquiries() {
  $('adm-page-title').textContent = 'Customer Inquiries';
  const content = $('adm-content');
  content.innerHTML = '<div class="adm-empty">Loading inquiries from Firebase...</div>';

  let list = [];
  try {
    const snap = await getDocs(query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(100)));
    snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
  } catch (err) {
    content.innerHTML = `<div class="adm-notice">${esc(friendlyErr(err))}</div>`;
    return;
  }

  content.innerHTML = `
    <div class="adm-panel">
      <div class="adm-panel__head">
        <h3 class="adm-panel__title">Inquiries (${list.length})</h3>
        <div class="adm-toolbar-row">
          <input class="adm-input" type="search" id="adm-inq-search" placeholder="Search name, email or tour..." style="max-width:220px;">
          <select class="adm-select" id="adm-inq-filter" style="max-width:150px;">
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>
      <div id="adm-inq-container"></div>
    </div>
  `;

  function draw() {
    const term = ($('adm-inq-search').value || '').toLowerCase().trim();
    const st = $('adm-inq-filter').value;
    const filtered = list.filter((i) => {
      const cur = i.status || 'pending';
      if (st !== 'all' && cur !== st) return false;
      if (term && !`${i.name || ''} ${i.email || ''} ${i.tour || ''} ${i.destination || ''}`.toLowerCase().includes(term)) return false;
      return true;
    });
    if (!filtered.length) {
      $('adm-inq-container').innerHTML = '<div class="adm-empty">No inquiries match the current filter.</div>';
      return;
    }
    $('adm-inq-container').innerHTML = `<div class="adm-table-wrap"><table class="adm-table">
      <thead><tr><th>Submitted</th><th>Traveller</th><th>Tour / Destination</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>${filtered.map((i) => {
        const cur = i.status || 'pending';
        return `<tr>
          <td>${esc(fmtDate(i.createdAt))}</td>
          <td><strong>${esc(i.name || '—')}</strong><br><span style="color:#5A6762;">${esc(i.email || i.phone || '—')}</span></td>
          <td>${esc(i.tour || '—')}<br><span style="color:#5A6762;">${esc(i.destination || '')}</span></td>
          <td><span class="adm-badge adm-badge--${esc(cur)}">${esc(cur)}</span></td>
          <td><button class="adm-btn adm-btn--sm" type="button" data-inq-view="${esc(i.id)}">View</button></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;

    $('adm-inq-container').querySelectorAll('[data-inq-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = list.find((x) => x.id === btn.dataset.inqView);
        if (!item) return;
        const cur = item.status || 'pending';
        openModal('Inquiry Details', `
          <div style="font-size:0.88rem;line-height:1.65;">
            <p><strong>Name:</strong> ${esc(item.name || '—')}<br>
            <strong>Email:</strong> ${esc(item.email || '—')}<br>
            <strong>Phone:</strong> ${esc(item.phone || '—')}<br>
            <strong>Tour:</strong> ${esc(item.tour || '—')}<br>
            <strong>Destination:</strong> ${esc(item.destination || '—')}<br>
            <strong>Travel Date:</strong> ${esc(item.travelDate || '—')}<br>
            <strong>Submitted:</strong> ${esc(fmtDate(item.createdAt))}</p>
            <p><strong>Message:</strong><br>${esc(item.message || '—')}</p>
          </div>
          ${canEdit() ? `
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:1rem;padding-top:1rem;border-top:1px solid rgba(15,44,35,0.12);">
            <select class="adm-select" id="inq-st-sel" style="max-width:160px;">
              <option value="pending" ${cur === 'pending' ? 'selected' : ''}>pending</option>
              <option value="reviewed" ${cur === 'reviewed' ? 'selected' : ''}>reviewed</option>
              <option value="resolved" ${cur === 'resolved' ? 'selected' : ''}>resolved</option>
            </select>
            <button class="adm-btn adm-btn--gold" type="button" id="inq-st-save">Update Status</button>
            ${isSuper() ? '<button class="adm-btn adm-btn--danger" type="button" id="inq-del">Delete</button>' : ''}
          </div>` : ''}
        `);
        $('inq-st-save')?.addEventListener('click', async () => {
          try {
            await updateDoc(doc(db, 'inquiries', item.id), { status: $('inq-st-sel').value });
            await logActivity('update_inquiry_status', `inquiries/${item.id}`, $('inq-st-sel').value);
            toast('Inquiry status updated.');
            closeModal();
            renderInquiries();
          } catch (err) { toast(friendlyErr(err)); }
        });
        $('inq-del')?.addEventListener('click', async () => {
          if (!window.confirm('Permanently delete this inquiry?')) return;
          try {
            await deleteDoc(doc(db, 'inquiries', item.id));
            await logActivity('delete_inquiry', `inquiries/${item.id}`);
            toast('Inquiry deleted.');
            closeModal();
            renderInquiries();
          } catch (err) { toast(friendlyErr(err)); }
        });
      });
    });
  }
  draw();
  $('adm-inq-search').addEventListener('input', draw);
  $('adm-inq-filter').addEventListener('change', draw);
}

/* ---------------- 6. User Management (super_admin only) ---------------- */
async function renderUsers() {
  $('adm-page-title').textContent = 'User Management';
  const content = $('adm-content');
  if (!isSuper()) {
    content.innerHTML = '<div class="adm-notice">Access denied. User Management requires <strong>super_admin</strong> role.</div>';
    return;
  }
  try {
    const snap = await getDocs(collection(db, 'users'));
    const users = [];
    snap.forEach((d) => users.push({ id: d.id, ...d.data() }));
    content.innerHTML = `
      <div class="adm-panel">
        <div class="adm-panel__head"><h3 class="adm-panel__title">Authorized CMS Users (${users.length})</h3></div>
        <div class="adm-notice">Users must first exist in Firebase Authentication. Roles are enforced server-side in <code>firestore.rules</code>. Never store passwords in Firestore.</div>
        ${users.length ? `<div class="adm-table-wrap"><table class="adm-table">
          <thead><tr><th>UID</th><th>Email</th><th>Role</th></tr></thead>
          <tbody>${users.map((u) => `<tr><td><code>${esc(u.id)}</code></td><td>${esc(u.email || '—')}</td><td><span class="adm-badge adm-badge--published">${esc(u.role || 'none')}</span></td></tr>`).join('')}</tbody>
        </table></div>` : '<div class="adm-empty">No user role documents found in Firestore.</div>'}
      </div>`;
  } catch (err) {
    content.innerHTML = `<div class="adm-notice">${esc(friendlyErr(err))}</div>`;
  }
}

/* ---------------- 7. Settings (super_admin write only) ---------------- */
async function renderSettings() {
  $('adm-page-title').textContent = 'Global Site Settings';
  const content = $('adm-content');
  if (!isSuper()) {
    content.innerHTML = '<div class="adm-notice">Access denied. Global Settings require <strong>super_admin</strong> role.</div>';
    return;
  }
  let s = {};
  try {
    const snap = await getDoc(doc(db, 'site_settings', 'global'));
    if (snap.exists()) s = snap.data();
  } catch (err) {
    content.innerHTML = `<div class="adm-notice">${esc(friendlyErr(err))}</div>`;
    return;
  }
  content.innerHTML = `
    <div class="adm-panel">
      <div class="adm-panel__head"><h3 class="adm-panel__title">Site Settings (<code>site_settings/global</code>)</h3></div>
      <form id="adm-settings-form">
        <div class="adm-field"><label class="adm-label">Brand Name</label><input class="adm-input" id="set-brand" value="${esc(s.brandName || 'Ceylon Voyage Sri Lanka')}"></div>
        <div class="adm-field"><label class="adm-label">Contact Phone / WhatsApp</label><input class="adm-input" id="set-phone" value="${esc(s.phone || '')}" placeholder="Leave blank until real number is ready"></div>
        <div class="adm-field"><label class="adm-label">Contact Email</label><input class="adm-input" id="set-email" value="${esc(s.email || '')}" placeholder="Leave blank until real email is ready"></div>
        <div class="adm-field"><label class="adm-label">Google Analytics Measurement ID</label><input class="adm-input" id="set-ga" value="${esc(s.gaId || 'G-LDXN91QV6N')}"></div>
        <button class="adm-btn adm-btn--gold" type="submit">Save Global Settings</button>
      </form>
    </div>`;
  $('adm-settings-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'site_settings', 'global'), {
        brandName: $('set-brand').value.trim(),
        phone: $('set-phone').value.trim(),
        email: $('set-email').value.trim(),
        gaId: $('set-ga').value.trim(),
        updatedAt: serverTimestamp(),
        updatedBy: currentUser.email || currentUser.uid
      }, { merge: true });
      await logActivity('update_settings', 'site_settings/global');
      toast('Global settings saved.');
    } catch (err) { toast(friendlyErr(err)); }
  });
}

/* ---------------- Boot & Event Binding ---------------- */
$('adm-nav').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-view]');
  if (btn) setView(btn.dataset.view);
});
$('adm-menu-btn').addEventListener('click', () => $('adm-sidebar').classList.toggle('is-open'));
$('adm-modal-close').addEventListener('click', closeModal);
$('adm-modal').addEventListener('click', (e) => { if (e.target === $('adm-modal')) closeModal(); });

$('adm-login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('adm-auth-alert').classList.add('hidden');
  const btn = $('adm-login-btn');
  btn.disabled = true;
  btn.textContent = 'Signing in...';
  try {
    await signInWithEmailAndPassword(auth, $('adm-email').value.trim(), $('adm-password').value);
  } catch (err) {
    showAuthError(friendlyErr(err));
  } finally {
    btn.disabled = false;
    btn.textContent = 'Sign In to Dashboard';
  }
});

$('adm-logout-btn').addEventListener('click', async () => {
  await signOut(auth);
  toast('Signed out cleanly.');
});

onAuthStateChanged(auth, async (user) => {
  currentUser = user || null;
  if (!user) {
    currentRole = null;
    $('adm-shell').classList.add('hidden');
    $('adm-auth-screen').classList.remove('hidden');
    return;
  }

  const role = await resolveUserRole(user);
  if (!role) {
    currentRole = null;
    $('adm-shell').classList.add('hidden');
    $('adm-auth-screen').classList.remove('hidden');
    showAuthError('Access denied: Your account does not have an authorized CMS role (super_admin, editor, or viewer) in Firestore users/{uid}.');
    await signOut(auth).catch(() => {});
    return;
  }

  currentRole = role;
  $('adm-auth-screen').classList.add('hidden');
  $('adm-shell').classList.remove('hidden');
  updateRoleUI();
  setView(activeView);
});
