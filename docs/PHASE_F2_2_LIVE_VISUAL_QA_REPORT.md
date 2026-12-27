# CEYLON VOYAGE SRI LANKA
# PHASE F.2.2 – LIVE HOMEPAGE VISUAL QA REPORT (READ-ONLY)

**Date:** December 24, 2026  
**Tooling:** Headless **Google Chrome** via **Playwright** (`http://127.0.0.1:8080/index.html`)  
**Scope:** Live browser QA across **1440px, 1366px, 768px, 390px, and 360px**. **Zero HTML, CSS, JS, image, Firebase, tour data, or Visual Editor files modified.**

---

## 1. Live Multi-Viewport Test Matrix (Actually Executed)

| Viewport | ScrollWidth / InnerWidth | Horizontal Overflow | Console Errors | Page Errors | Centered-`<p>` Misalignment | Screenshot |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`1440×900`** | `1440 / 1440` | **PASS (No)** | **0** | **0** | **0 issues** | `docs/qa/phase_f2_2/homepage_1440px.png` |
| **`1366×768`** | `1366 / 1366` | **PASS (No)** | **0** | **0** | **0 issues** | `docs/qa/phase_f2_2/homepage_1366px.png` |
| **`768×1024`** | `768 / 768` | **PASS (No)** | **0** | **0** | **0 issues** | `docs/qa/phase_f2_2/homepage_768px.png` |
| **`390×844`** | `390 / 390` | **PASS (No)** | **0** | **0** | **0 issues** | `docs/qa/phase_f2_2/homepage_390px.png` |
| **`360×800`** | `360 / 360` | **PASS (No)** | **0** | **0** | **0 issues** | `docs/qa/phase_f2_2/homepage_360px.png` |

---

## 2. Live Computed Typography Results (`getComputedStyle` on 6 `main h2` Headings)

| Viewport | Computed `font-size` | Computed `line-height` | Computed `font-family` | F.2 Refinement Active? |
| :---: | :---: | :---: | :---: | :---: |
| **`1440×900`** | **`48px`** (`3rem`) | `54.72px` (`1.14`) | `"Playfair Display"` | **YES — PASS** |
| **`1366×768`** | **`46.44px`** | `52.95px` (`1.14`) | `"Playfair Display"` | **YES — PASS** |
| **`768×1024`** | **`35.2px`** | `41.54px` (`1.18`) | `"Playfair Display"` | **YES — PASS** |
| **`390×844`** | **`26.4px`** (`1.65rem`) | `31.15px` (`1.18`) | `"Playfair Display"` | **YES — PASS** |
| **`360×800`** | **`26.4px`** (`1.65rem`) | `31.15px` (`1.18`) | `"Playfair Display"` | **YES — PASS** |

---

## 3. Investigation of the Two Phase F.2.1 Findings

1. **Finding 1 — Missing `margin-inline: auto` on section intro paragraphs:**
   - **LIVE TEST RESULT: `0` misaligned centered paragraphs detected** across all 5 viewports (`1440px`, `1366px`, `768px`, `390px`, `360px`). None of the inspected `text-align: center` paragraphs showed left/right gap asymmetry `> 12px`.
2. **Finding 2 — `css/styles.css` `!important` declarations overriding refinement styles:**
   - **LIVE TEST RESULT: No override observed on the 6 primary `main h2` headings.** All 6 headings rendered cleanly at the exact `css/homepage-refinement.css` `clamp()` values (`48px` desktop → `35.2px` tablet → `26.4px` mobile) in `"Playfair Display"` with `1.14` / `1.18` line-height.

---

## 4. Captured Full-Page Screenshots
- [homepage_1440px.png](file:///h:/web%20developments/travel%20agent/docs/qa/phase_f2_2/homepage_1440px.png)
- [homepage_1366px.png](file:///h:/web%20developments/travel%20agent/docs/qa/phase_f2_2/homepage_1366px.png)
- [homepage_768px.png](file:///h:/web%20developments/travel%20agent/docs/qa/phase_f2_2/homepage_768px.png)
- [homepage_390px.png](file:///h:/web%20developments/travel%20agent/docs/qa/phase_f2_2/homepage_390px.png)
- [homepage_360px.png](file:///h:/web%20developments/travel%20agent/docs/qa/phase_f2_2/homepage_360px.png)

---

## 5. Limitations & Untested Items
- **Tested:** Real headless Google Chrome (`Playwright`) on `http://127.0.0.1:8080/index.html` — layout overflow, console/page errors, centered paragraph geometry, computed `h2` typography, and full-page screenshot captures.
- **Not Tested:** Physical Android/iOS touch devices, Android WebView, live YouTube iframe playback on slow 3G, and side-by-side pixel diff against pre-F.2 production CDN.

---

## 6. Preservation Verification
- Zero existing HTML, CSS, JS, image, tour chunk, Firebase, or Visual Editor files modified.
- Zero commits, pushes, or deployments performed.
