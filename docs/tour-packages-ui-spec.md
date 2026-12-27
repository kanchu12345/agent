# Ceylon Voyage Sri Lanka — Tour Categories Hub (`tours.html`) & Dedicated Package Detail (`tour-package.html`) UI/UX & Component Design Specification

**Prepared by:** UI/UX Designer  
**Date:** December 22, 2026  
**Project Folder:** `H:\web developments\travel agent`  
**Target Implementation:** `tours.html`, `tour-package.html`, `css/tours.css`, `js/tours-data.js`, `js/tours.js`, `js/tour-package.js`, plus header/drawer link parity updates in `index.html`, `destinations.html`, and `things-to-do.html`  
**Source Inputs Inspected:** `index.html`, `css/styles.css`, `css/destinations.css`, `css/tours.css`, `js/site-config.js`, `js/destinations.js`, `js/tours-data.js`, `tours.html`, `tour-package.html`, `docs/homepage-ui-spec.md`, and verified local assets under `assets/images/`  
**Audience:** Copywriter, Frontend Dev, QA Tester, SEO Specialist, CEO  

---

## 0. Architectural Guardrails & Audit of Existing Scaffolding

1. **100% Quiet-Luxury `--cv-*` Design System (Zero Cyan):** All legacy `#1AAAE8` / `#0088C7` / `#006699` accents are strictly prohibited on `tours.html` and `tour-package.html` (including `.scroll-progress`, nav hover underlines, focus rings, and SVG icons). Replace non-AA `--tour-gold-deep: #9f7520` in existing `css/tours.css` with unified `--cv-gold-deep: #8F6A1B` (4.95:1 on `#FAF8F5`).
2. **Preserve Exact Canonical Slugs:** All 46 desktop submenu links in `index.html` already use `tour-package.html?slug=<slug>`. Every canonical slug in Section 1 matches `index.html` character-for-character so zero URLs break.
3. **Critical Parity Fixes Discovered During Audit:**
   - **`index.html` Mobile Drawer (9 broken/placeholder links):** 1 Colombo Day Tour (`colombo-to-dambulla-and-sigiriya-day-tour-with-village-safari`), all 4 East Coast tours, and the final 4 Sightseeing tours currently point to `#day-tours` or `#round-tours` instead of `tour-package.html?slug=...`.
   - **Missing `js/site-config.js` on `tours.html` & `tour-package.html`:** Both pages must load `<script src="js/site-config.js" defer></script>` before page scripts so contact fallbacks, currency rates, and WhatsApp links resolve dynamically.
   - **Remove Raw Placeholder Brackets & Dead Footer Hash:** Existing `tours.html` and `tour-package.html` contain `[+94 XX XXX XXXX]` in `.mobile-drawer__footer` and a dead `#destinations-faq` footer link — both must be replaced per Section 4.
   - **Upgrade Repetitive Asset Assignments:** Existing `js/tours-data.js` assigns `dest-galle.webp` to 13 Sightseeing tours and `dest-yala.webp` (leopard) to Beach tours. Section 1 reassigns visually diverse, thematically accurate, 100%-verified local `.webp` assets.
   - **Fix `destinations.html` Deep-Linking:** Existing `js/tour-package.js` links every route stop to plain `destinations.html`. All verified stops must link directly to `destinations.html#destination/<id>` matching the 39 canonical IDs in `js/destinations.js`.

---

## 1. Canonical 46-Package Slug, Category & Asset Map (Single Source of Truth)

### 1.1 Category Taxonomy & URL Query Contract

To keep both fine-grained filtering (`?category=ramayana`, `?category=beach`, etc.) and backward compatibility with existing `?type=day|round` and legacy `?category=cultural-ramayana|beach-wildlife` links:

| Category Key | Display Label | Parent Group (`type`) | Count | Default Hero Image (`tours.html?category=...`) |
| :--- | :--- | :---: | :---: | :--- |
| `all` | All Tour Packages | `all` | **46** | `assets/images/hero-sigiriya.webp` |
| `colombo-day` | Colombo Day Tours | `day-tours` (`day`) | **4** | `assets/images/sltda/colombo.webp` |
| `kandy-day` | Kandy Day Tours | `day-tours` (`day`) | **5** | `assets/images/dest-kandy.webp` |
| `honeymoon` | Honeymoon Tours | `round-tours` (`round`) | **2** | `assets/images/what-to-do/romantic-sri-lanka.webp` |
| `budget` | Budget Value Tours | `round-tours` (`round`) | **6** | `assets/images/hero-ella.webp` |
| `ramayana` | Ramayana Trail Tours | `round-tours` (`round`) | **4** | `assets/images/ramayana-panorama.webp` |
| `cultural` | Cultural & Heritage Tours | `round-tours` (`round`) | **2** | `assets/images/what-to-do/heritage-sri-lanka.webp` |
| `east-coast` | East Coast Tours | `round-tours` (`round`) | **4** | `assets/images/dest-trincomalee.webp` |
| `beach` | Beach Escape Tours | `round-tours` (`round`) | **2** | `assets/images/hero-beach.webp` |
| `wildlife` | Wildlife & Safari Tours | `round-tours` (`round`) | **1** | `assets/images/dest-yala.webp` |
| `sightseeing` | Sightseeing Round Tours | `round-tours` (`round`) | **16** | `assets/images/sri-lanka-train.webp` |

**Legacy Alias Rules (Handled in `js/tours.js`):**
- `?type=day` or `?group=day-tours` → filters `colombo-day` + `kandy-day` (9 packages).
- `?type=round` or `?group=round-tours` → filters all 37 round tours.
- `?category=cultural-ramayana` → filters `ramayana` + `cultural` (6 packages).
- `?category=beach-wildlife` → filters `beach` + `wildlife` (3 packages).

---

### 1.2 Master 46-Package Table (Verified Against `index.html` & `assets/images/`)

> Every `Hero Image` and `Gallery Thumbnails` path below has been verified on disk inside `H:\web developments\travel agent\assets\images\`. Every `Route Dest IDs` token matches a live ID in `js/destinations.js` for `destinations.html#destination/<id>`.

#### A. Day Tours — Colombo Day Tours (`colombo-day` · Parent: `day-tours` · 4 Packages)

| # | Exact Title (`index.html`) | Canonical `slug` | Category | Duration / Nights | Verified `heroImage` | Verified `gallery[]` (3–4 thumbs) | Verified `destId` Route Stops |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | Colombo City Day Tour | `colombo-city-day-tour` | `colombo-day` | Full Day (8–10 hrs) | `assets/images/sltda/colombo.webp` | `sltda/colombo.webp`, `what-to-do/dining.webp`, `what-to-do/sri-lankan-heritage.webp`, `what-to-do/shopping.webp` | `colombo` |
| 2 | Colombo to Yala Day Tour | `colombo-to-yala-day-tour` | `colombo-day` | Full Day (14–16 hrs) | `assets/images/dest-yala.webp` | `dest-yala.webp`, `day-wildlife-panorama.webp`, `service-wildlife.webp`, `sltda/colombo.webp` | `colombo`, `yala` |
| 3 | Colombo to Dambulla and Sigiriya Day Tour with Village Safari | `colombo-to-dambulla-and-sigiriya-day-tour-with-village-safari` | `colombo-day` | Full Day (13–15 hrs) | `assets/images/hero-sigiriya.webp` | `hero-sigiriya.webp`, `sltda/dambulla.webp`, `exp-culture.webp`, `sltda/colombo.webp` | `colombo`, `dambulla`, `sigiriya` |
| 4 | Colombo to Galle Day Tour | `colombo-to-galle-day-tour` | `colombo-day` | Full Day (10–12 hrs) | `assets/images/dest-galle.webp` | `dest-galle.webp`, `sltda/bentota.webp`, `sltda/galle.webp`, `sltda/colombo.webp` | `colombo`, `bentota`, `galle` |

#### B. Day Tours — Kandy Day Tours (`kandy-day` · Parent: `day-tours` · 5 Packages)

| # | Exact Title (`index.html`) | Canonical `slug` | Category | Duration / Nights | Verified `heroImage` | Verified `gallery[]` (3–4 thumbs) | Verified `destId` Route Stops |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 5 | Kandy City Tour | `kandy-city-tour` | `kandy-day` | Full Day (7–9 hrs) | `assets/images/dest-kandy.webp` | `dest-kandy.webp`, `sltda/kandy.webp`, `what-to-do/heritage-sri-lanka.webp`, `what-to-do/spice-gardens.webp` | `kandy` |
| 6 | Kandy to Nuwara Eliya | `kandy-to-nuwara-eliya` | `kandy-day` | Full Day (10–12 hrs) | `assets/images/dest-nuwara-eliya.webp` | `dest-nuwara-eliya.webp`, `dest-kandy.webp`, `sri-lanka-train.webp`, `sltda/horton-plains.webp` | `kandy`, `nuwara-eliya` |
| 7 | Kandy to Pinnawala | `kandy-to-pinnawala` | `kandy-day` | Full Day (7–8 hrs) | `assets/images/what-to-do/untamed-sri-lanka.webp` | `what-to-do/untamed-sri-lanka.webp`, `dest-kandy.webp`, `what-to-do/spice-gardens.webp`, `sltda/kandy.webp` | `kandy`, `pinnawala` |
| 8 | Kandy to Sigiriya Day Tour | `kandy-to-sigiriya-day-tour` | `kandy-day` | Full Day (10–12 hrs) | `assets/images/sltda/dambulla.webp` | `sltda/dambulla.webp`, `hero-sigiriya.webp`, `dest-kandy.webp`, `what-to-do/spice-gardens.webp` | `kandy`, `dambulla`, `sigiriya` |
| 9 | Kandy to Minneriya Tour | `kandy-to-minneriya-tour` | `kandy-day` | Full Day (10–12 hrs) | `assets/images/sltda/minneriya.webp` | `sltda/minneriya.webp`, `service-wildlife.webp`, `sltda/dambulla.webp`, `dest-kandy.webp` | `kandy`, `dambulla`, `minneriya` |

#### C. Round Tours — Honeymoon Tour Packages (`honeymoon` · Parent: `round-tours` · 2 Packages)

| # | Exact Title (`index.html`) | Canonical `slug` | Category | Duration / Nights | Verified `heroImage` | Verified `gallery[]` (3–4 thumbs) | Verified `destId` Route Stops |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 10 | 07 Days Honeymoon Package | `07-days-honeymoon-package` | `honeymoon` | 7 Days / 6 Nights | `assets/images/what-to-do/romantic-sri-lanka.webp` | `what-to-do/romantic-sri-lanka.webp`, `hero-ella.webp`, `dest-nuwara-eliya.webp`, `sltda/bentota.webp` | `kandy`, `nuwara-eliya`, `ella`, `bentota` |
| 11 | 12 Days Sri Lanka Honeymoon Tour | `12-days-sri-lanka-honeymoon-tour` | `honeymoon` | 12 Days / 11 Nights | `assets/images/service-hotels.webp` | `service-hotels.webp`, `what-to-do/romantic-sri-lanka.webp`, `hero-sigiriya.webp`, `dest-mirissa.webp` | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella`, `yala`, `mirissa`, `galle` |

#### D. Round Tours — Budget Tour Packages (`budget` · Parent: `round-tours` · 6 Packages)

| # | Exact Title (`index.html`) | Canonical `slug` | Category | Duration / Nights | Verified `heroImage` | Verified `gallery[]` (3–4 thumbs) | Verified `destId` Route Stops |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 12 | Sri Lanka 4 Days Budget Tour | `sri-lanka-4-days-budget-tour` | `budget` | 4 Days / 3 Nights | `assets/images/sltda/kandy.webp` | `sltda/kandy.webp`, `hero-sigiriya.webp`, `sltda/dambulla.webp`, `sltda/colombo.webp` | `colombo`, `dambulla`, `sigiriya`, `kandy` |
| 13 | 5 Days Budget Tour | `5-days-budget-tour` | `budget` | 5 Days / 4 Nights | `assets/images/sltda/ella.webp` | `sltda/ella.webp`, `hero-sigiriya.webp`, `dest-kandy.webp`, `dest-nuwara-eliya.webp` | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `colombo` |
| 14 | 4 Days City Budget Tour | `4-days-city-budget-tour` | `budget` | 4 Days / 3 Nights | `assets/images/sltda/negombo.webp` | `sltda/negombo.webp`, `sltda/colombo.webp`, `dest-kandy.webp`, `dest-galle.webp` | `negombo`, `kandy`, `galle`, `colombo` |
| 15 | 3 Days Budget Tour | `3-days-budget-tour` | `budget` | 3 Days / 2 Nights | `assets/images/sltda/bentota.webp` | `sltda/bentota.webp`, `dest-kandy.webp`, `sltda/colombo.webp`, `what-to-do/things-to-see.webp` | `colombo`, `kandy`, `bentota` |
| 16 | 5 Days South and City Budget Tour | `5-days-south-and-city-budget-tour` | `budget` | 5 Days / 4 Nights | `assets/images/sltda/hikkaduwa.webp` | `sltda/hikkaduwa.webp`, `sltda/bentota.webp`, `dest-galle.webp`, `dest-mirissa.webp` | `colombo`, `bentota`, `hikkaduwa`, `galle`, `mirissa` |
| 17 | Sri Lanka 6 Days Budget Tour | `sri-lanka-6-days-budget-tour` | `budget` | 6 Days / 5 Nights | `assets/images/what-to-do/suggested-itineraries.webp` | `what-to-do/suggested-itineraries.webp`, `hero-sigiriya.webp`, `dest-kandy.webp`, `dest-galle.webp` | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `galle` |

#### E. Round Tours — Cultural & Ramayana Tour Packages (`ramayana` [4] & `cultural` [2] · Parent: `round-tours` · 6 Packages)

| # | Exact Title (`index.html`) | Canonical `slug` | Category | Duration / Nights | Verified `heroImage` | Verified `gallery[]` (3–4 thumbs) | Verified `destId` Route Stops |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 18 | 5 Days Ramayana Tour | `5-days-ramayana-tour` | `ramayana` | 5 Days / 4 Nights | `assets/images/ramayana-panorama.webp` | `ramayana-panorama.webp`, `dest-kandy.webp`, `dest-nuwara-eliya.webp`, `what-to-do/pilgrimage.webp` | `colombo`, `kandy`, `nuwara-eliya`, `ella` |
| 19 | 7 Days Ramayana Tour | `7-days-ramayana-tour` | `ramayana` | 7 Days / 6 Nights | `assets/images/what-to-do/pilgrimage.webp` | `what-to-do/pilgrimage.webp`, `ramayana-panorama.webp`, `dest-nuwara-eliya.webp`, `hero-ella.webp` | `negombo`, `kandy`, `nuwara-eliya`, `ella`, `colombo` |
| 20 | 8 Days Ramayana Tour | `8-days-ramayana-tour` | `ramayana` | 8 Days / 7 Nights | `assets/images/ramayana-ravana.webp` | `ramayana-ravana.webp`, `dest-trincomalee.webp`, `dest-nuwara-eliya.webp`, `hero-sigiriya.webp` | `negombo`, `trincomalee`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella` |
| 21 | 11 Days Ramayana Tour | `11-days-ramayana-tour` | `ramayana` | 11 Days / 10 Nights | `assets/images/ramayana-hanuman.webp` | `ramayana-hanuman.webp`, `sltda/mannar.webp`, `dest-trincomalee.webp`, `dest-nuwara-eliya.webp` | `negombo`, `mannar`, `anuradhapura`, `trincomalee`, `kandy`, `nuwara-eliya`, `ella`, `colombo` |
| 22 | 5 Days Cultural Tour | `5-days-cultural-tour` | `cultural` | 5 Days / 4 Nights | `assets/images/what-to-do/heritage-sri-lanka.webp` | `what-to-do/heritage-sri-lanka.webp`, `hero-sigiriya.webp`, `sltda/dambulla.webp`, `exp-culture.webp` | `negombo`, `dambulla`, `sigiriya`, `polonnaruwa`, `kandy` |
| 23 | 12 Days Cultural Tour | `12-days-cultural-tour` | `cultural` | 12 Days / 11 Nights | `assets/images/sltda/anuradhapura.webp` | `sltda/anuradhapura.webp`, `hero-sigiriya.webp`, `what-to-do/sri-lankan-heritage.webp`, `dest-galle.webp` | `negombo`, `anuradhapura`, `sigiriya`, `polonnaruwa`, `kandy`, `nuwara-eliya`, `galle` |

#### F. Round Tours — East Coast Tour Packages (`east-coast` · Parent: `round-tours` · 4 Packages)

| # | Exact Title (`index.html`) | Canonical `slug` | Category | Duration / Nights | Verified `heroImage` | Verified `gallery[]` (3–4 thumbs) | Verified `destId` Route Stops |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 24 | Sri Lanka East Coast Tour Package – 8 Days (7 Nights) | `sri-lanka-east-coast-tour-package-8-days-7-nights` | `east-coast` | 8 Days / 7 Nights | `assets/images/dest-trincomalee.webp` | `dest-trincomalee.webp`, `sltda/kalkudah.webp`, `hero-sigiriya.webp`, `dest-kandy.webp` | `negombo`, `sigiriya`, `trincomalee`, `nilaveli`, `pasikudah`, `kandy` |
| 25 | Sri Lanka East Coast Tour Package – 10 Days | `sri-lanka-east-coast-tour-package-10-days` | `east-coast` | 10 Days / 9 Nights | `assets/images/sltda/kalkudah.webp` | `sltda/kalkudah.webp`, `dest-trincomalee.webp`, `sltda/dambulla.webp`, `hero-ella.webp` | `negombo`, `dambulla`, `sigiriya`, `trincomalee`, `pasikudah`, `kalkudah`, `kandy` |
| 26 | Sri Lanka East Coast Tour Package – 12 Days | `sri-lanka-east-coast-tour-package-12-days` | `east-coast` | 12 Days / 11 Nights | `assets/images/sltda/arugambay.webp` | `sltda/arugambay.webp`, `sltda/batticaloa.webp`, `dest-trincomalee.webp`, `sltda/anuradhapura.webp` | `negombo`, `anuradhapura`, `sigiriya`, `trincomalee`, `batticaloa`, `arugam-bay`, `ella` |
| 27 | Sri Lanka East Coast Tour Package – 14 Days (13 Nights) | `sri-lanka-east-coast-tour-package-14-days-13-nights` | `east-coast` | 14 Days / 13 Nights | `assets/images/sltda/batticaloa.webp` | `sltda/batticaloa.webp`, `sltda/arugambay.webp`, `dest-trincomalee.webp`, `sltda/minneriya.webp` | `negombo`, `wilpattu`, `anuradhapura`, `trincomalee`, `pasikudah`, `arugam-bay`, `ella`, `kandy` |

#### G. Round Tours — Other Tour Packages: Beach & Wildlife (`beach` [2] & `wildlife` [1] · Parent: `round-tours` · 3 Packages)

| # | Exact Title (`index.html`) | Canonical `slug` | Category | Duration / Nights | Verified `heroImage` | Verified `gallery[]` (3–4 thumbs) | Verified `destId` Route Stops |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 28 | Sri Lanka 8 Days Beach Tour Package | `sri-lanka-8-days-beach-tour-package` | `beach` | 8 Days / 7 Nights | `assets/images/hero-beach.webp` | `hero-beach.webp`, `sltda/bentota.webp`, `sltda/hikkaduwa.webp`, `dest-mirissa.webp` | `negombo`, `bentota`, `hikkaduwa`, `galle`, `unawatuna`, `mirissa` |
| 29 | Sri Lanka 10 Days Beach Tour Package | `sri-lanka-10-days-beach-tour-package` | `beach` | 10 Days / 9 Nights | `assets/images/dest-mirissa.webp` | `dest-mirissa.webp`, `sltda/kalpitiya.webp`, `service-beach.webp`, `sltda/beruwela.webp` | `negombo`, `kalpitiya`, `beruwala`, `bentota`, `galle`, `weligama`, `mirissa` |
| 30 | Sri Lanka 15 Days Wildlife Tour Package | `sri-lanka-15-days-wildlife-tour-package` | `wildlife` | 15 Days / 14 Nights | `assets/images/day-wildlife-panorama.webp` | `day-wildlife-panorama.webp`, `dest-yala.webp`, `sltda/minneriya.webp`, `sltda/bundala.webp` | `negombo`, `wilpattu`, `minneriya`, `knuckles-range`, `horton-plains`, `yala`, `bundala`, `sinharaja` |

#### H. Round Tours — Sightseeing Tour Packages (`sightseeing` · Parent: `round-tours` · 16 Packages)

| # | Exact Title (`index.html`) | Canonical `slug` | Category | Duration / Nights | Verified `heroImage` | Verified `gallery[]` (3–4 thumbs) | Verified `destId` Route Stops |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 31 | 08 Days Sightseeing Tour Package | `08-days-sightseeing-tour-package` | `sightseeing` | 8 Days / 7 Nights | `assets/images/hero-ella.webp` | `hero-ella.webp`, `hero-sigiriya.webp`, `dest-kandy.webp`, `dest-galle.webp` | `negombo`, `sigiriya`, `dambulla`, `kandy`, `nuwara-eliya`, `ella`, `galle` |
| 32 | 10 Days Sri Lanka Tour | `10-days-sri-lanka-tour` | `sightseeing` | 10 Days / 9 Nights | `assets/images/sri-lanka-train.webp` | `sri-lanka-train.webp`, `hero-sigiriya.webp`, `dest-yala.webp`, `dest-mirissa.webp` | `negombo`, `anuradhapura`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella`, `yala`, `galle` |
| 33 | 07 Days Sightseeing Tour Package | `07-days-sightseeing-tour-package` | `sightseeing` | 7 Days / 6 Nights | `assets/images/service-private-tours.webp` | `service-private-tours.webp`, `hero-sigiriya.webp`, `dest-kandy.webp`, `sltda/bentota.webp` | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `bentota` |
| 34 | Sri Lanka 8 Days Classic Tour | `sri-lanka-8-days-classic-tour` | `sightseeing` | 8 Days / 7 Nights | `assets/images/hero-sigiriya.webp` | `hero-sigiriya.webp`, `dest-kandy.webp`, `dest-nuwara-eliya.webp`, `dest-galle.webp` | `negombo`, `sigiriya`, `dambulla`, `kandy`, `nuwara-eliya`, `yala`, `galle` |
| 35 | 7 Days Holidays to Sri Lanka (06 Nights) | `7-days-holidays-to-sri-lanka-06-nights` | `sightseeing` | 7 Days / 6 Nights | `assets/images/what-to-do/pristine-sri-lanka.webp` | `what-to-do/pristine-sri-lanka.webp`, `dest-kandy.webp`, `hero-ella.webp`, `sltda/bentota.webp` | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella`, `bentota` |
| 36 | 14 Days Sightseeing Tour | `14-days-sightseeing-tour` | `sightseeing` | 14 Days / 13 Nights | `assets/images/steam-train-wide.webp` | `steam-train-wide.webp`, `sltda/anuradhapura.webp`, `dest-yala.webp`, `dest-galle.webp` | `negombo`, `wilpattu`, `anuradhapura`, `sigiriya`, `polonnaruwa`, `kandy`, `nuwara-eliya`, `ella`, `yala`, `mirissa`, `galle` |
| 37 | Sri Lanka 3 Days South Tour | `sri-lanka-3-days-south-tour` | `sightseeing` | 3 Days / 2 Nights | `assets/images/sltda/galle.webp` | `sltda/galle.webp`, `sltda/bentota.webp`, `dest-mirissa.webp`, `sltda/matara.webp` | `colombo`, `bentota`, `galle`, `mirissa` |
| 38 | Sri Lanka 10 Days Sightseeing Tour | `sri-lanka-10-days-sightseeing-tour` | `sightseeing` | 10 Days / 9 Nights | `assets/images/sltda/horton-plains.webp` | `sltda/horton-plains.webp`, `hero-sigiriya.webp`, `dest-kandy.webp`, `dest-galle.webp` | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `horton-plains`, `ella`, `yala`, `galle` |
| 39 | Sri Lanka 12 Days Sightseeing Tour | `sri-lanka-12-days-sightseeing-tour` | `sightseeing` | 12 Days / 11 Nights | `assets/images/sltda/knuckles-range.webp` | `sltda/knuckles-range.webp`, `hero-sigiriya.webp`, `hero-ella.webp`, `dest-mirissa.webp` | `negombo`, `anuradhapura`, `sigiriya`, `kandy`, `knuckles-range`, `nuwara-eliya`, `ella`, `yala`, `mirissa`, `galle` |
| 40 | Sri Lanka 13 Days Sightseeing Tour | `sri-lanka-13-days-sightseeing-tour` | `sightseeing` | 13 Days / 12 Nights | `assets/images/sltda/adams-peak.webp` | `sltda/adams-peak.webp`, `hero-sigiriya.webp`, `dest-yala.webp`, `sltda/bentota.webp` | `negombo`, `sigiriya`, `polonnaruwa`, `kandy`, `nuwara-eliya`, `adams-peak`, `ella`, `yala`, `galle`, `bentota` |
| 41 | Sri Lanka 8 Days Sightseeing Tour | `sri-lanka-8-days-sightseeing-tour` | `sightseeing` | 8 Days / 7 Nights | `assets/images/exp-culture.webp` | `exp-culture.webp`, `sltda/dambulla.webp`, `dest-kandy.webp`, `sltda/bentota.webp` | `negombo`, `dambulla`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella`, `bentota` |
| 42 | Sri Lanka 9 Days Sightseeing Tour | `sri-lanka-9-days-sightseeing-tour` | `sightseeing` | 9 Days / 8 Nights | `assets/images/what-to-do/eco-tourism.webp` | `what-to-do/eco-tourism.webp`, `hero-sigiriya.webp`, `sltda/kitulgala.webp`, `dest-galle.webp` | `negombo`, `sigiriya`, `kandy`, `kitulgala`, `nuwara-eliya`, `ella`, `yala`, `galle` |
| 43 | Sri Lanka One Week Holiday Tour Package | `sri-lanka-one-week-holiday-tour-package` | `sightseeing` | 7 Days / 6 Nights | `assets/images/service-beach.webp` | `service-beach.webp`, `hero-sigiriya.webp`, `dest-kandy.webp`, `dest-galle.webp` | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `galle`, `colombo` |
| 44 | Sri Lanka 18 Days Heritage and Coastal Odyssey (17 Nights) | `sri-lanka-18-days-heritage-and-coastal-odyssey-17-nights` | `sightseeing` | 18 Days / 17 Nights | `assets/images/sltda/jaffna.webp` | `sltda/jaffna.webp`, `sltda/anuradhapura.webp`, `dest-trincomalee.webp`, `dest-galle.webp` | `negombo`, `wilpattu`, `jaffna`, `anuradhapura`, `trincomalee`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella`, `yala`, `galle`, `colombo` |
| 45 | Sri Lanka 11 Days Tour Package (10 Nights) | `sri-lanka-11-days-tour-package-10-nights` | `sightseeing` | 11 Days / 10 Nights | `assets/images/what-to-do/things-to-see.webp` | `what-to-do/things-to-see.webp`, `hero-sigiriya.webp`, `hero-ella.webp`, `dest-mirissa.webp` | `negombo`, `anuradhapura`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella`, `yala`, `mirissa`, `galle` |
| 46 | Sri Lanka 13 Days Surf and Heritage Tour Package (12 Nights) | `sri-lanka-13-days-surf-and-heritage-tour-package-12-nights` | `sightseeing` | 13 Days / 12 Nights | `assets/images/service-adventure.webp` | `service-adventure.webp`, `sltda/arugambay.webp`, `hero-sigiriya.webp`, `dest-galle.webp` | `negombo`, `sigiriya`, `kandy`, `ella`, `arugam-bay`, `yala`, `weligama`, `galle` |

---

## 2. `tours.html` (Tour Categories Hub & Directory) Blueprint

### 2.1 Page Rhythm & Structural Anatomy

| Band | Section | Surface | Container Width |
| :-: | :--- | :--- | :--- |
| 1 | **Header + Currency Switcher + `My Trip` Wishlist Trigger** | Transparent over Hero → Solid `--cv-emerald` (`>40px`) | `1220px` |
| 2 | **Dynamic Category Hero** | Full-bleed photo (`min-height: clamp(360px, 48vh, 490px)`) + Deep Emerald vertical scrim (`0.52 → 0.90`) | `1220px` |
| 3 | **Overlapping Ivory Directory Sheet (`.tour-sheet`)** | `--cv-ivory` (`#FAF8F5`), `margin-top: -2.25rem`, `border-radius: 20px 20px 0 0` (desktop), `16px 16px 0 0` (mobile) | `1220px` |
| 4 | **Filter Control Dock (Category Tabs + Duration + Season + Search + Currency)** | Elevated `--cv-white`, `1px solid var(--cv-rule)`, `border-radius: 6px`, `--cv-shadow-card` | `1220px` |
| 5 | **Package Grid + Empty State** | `--cv-ivory` canvas, uniform editorial cards | `1220px` |
| 6 | **Tailor-Made Custom Route Banner** | `--cv-parchment` (`#F3EFE6`) band with `--cv-emerald` framed callout card (`1px solid var(--cv-rule-gold)`) | `1220px` |
| 7 | **Global Footer + Slide-Over `My Trip` Wishlist Drawer** | `--cv-emerald` Footer · `--cv-ivory` Slide-Over Drawer (`410px`) | `1220px` |

### 2.2 Dynamic Category Hero (`?category=...` & `?type=...`)

When a visitor arrives via any header link or bookmark, the Hero dynamically updates:
- **Breadcrumb:** `Home / Tours` (or `Home / Tours / <Active Category>`). Active crumb uses `aria-current="page"`.
- **Eyebrow:** `--cv-gold-bright` uppercase (`0.72rem`, `0.18em` tracking) — e.g., `CURATED PRIVATE COLLECTIONS` (all), `SINGLE-DAY PRIVATE EXCURSIONS` (`day`), `TAILOR-MADE ISLAND CIRCUITS` (`round`), or category-specific eyebrow.
- **Playfair H1 (`clamp(2rem, 4.2vw, 3.35rem)`):** Adapts cleanly (e.g., *Sri Lanka Tour Packages*, *Colombo Day Tours*, *Ramayana Trail Tours*, *East Coast Tours*).
- **2-Line Editorial Subtitle (`max-width: 64ch`):** Category-specific summary written by Copywriter.
- **3 Compact Hero Stat Chips (inline row, `tabular-nums`):**
  1. `<N> Private Packages` (live count for active category/type)
  2. Duration span (e.g., `1–18 Days` or `Full Day · 8–15 hrs` or `5–11 Days`)
  3. `100% Private AC Vehicle · Zero Forced Stops`
- **Background Hero Photo (`#tours-hero-img`):** Cross-fades (`opacity` transition `280ms`, disabled under `prefers-reduced-motion`) to the category's verified hero image from Section 1.1.

### 2.3 Filter Control Dock & Header Utilities

**Header Additions (reusing `destinations.css` patterns — zero duplication):**
- **Currency Switcher Pill (`USD / EUR / GBP / AUD`):** Compact segmented select or popover button inside `.dest-header-actions` (also mirrored inside the filter bar on mobile so users always find it effortlessly). Persisted in `localStorage.getItem('ceylon_voyage_currency')`, reading rates/symbols from `window.SITE_CONFIG.currency`.
- **`My Trip` Wishlist Trigger (`#tours-wishlist-trigger`):** Heart icon + `My Trip` label + live numeric pill badge (`tabular-nums`, `--cv-gold` fill with `--cv-emerald-deep` text when count `> 0`). Shares a unified shortlist model (stores saved tour slugs in `ceylon_voyage_tour_wishlist` and optionally surfaces saved destinations from `ceylon_voyage_wishlist` under a secondary tab inside the drawer).

**Filter Dock Layout (2 Clean Rows inside `.tours-controls`):**
- **Row 1 — Category Filter Tabs (`.tours-cat-tabs`):**
  - Tabs: `All (46)`, `Day Tours (9)`, `Colombo Day (4)`, `Kandy Day (5)`, `Honeymoon (2)`, `Budget (6)`, `Ramayana (4)`, `Cultural (2)`, `East Coast (4)`, `Beach (2)`, `Wildlife (1)`, `Sightseeing (16)`.
  - Visual style: `border-radius: var(--cv-radius-pill)`, `min-height: 40px`, `--cv-ivory` fill + `1px solid var(--cv-rule)` → active state: `--cv-emerald` fill + `--cv-gold-bright` border + `--cv-white` text.
  - On `<768px`: Single horizontal scroll-snap track (`overflow-x: auto; scrollbar-width: none;`) with right subtle Ivory fade mask so filter pills never consume half the mobile viewport.
- **Row 2 — Refinement Controls (`.tours-refine-row`):**
  - **Duration Select (`#filter-duration`):** `Any Duration`, `Day Tour (1 Day)`, `Short Break (3–5 Days)`, `Classic Week (6–8 Days)`, `Extended Circuit (9–12 Days)`, `Grand Odyssey (13–18 Days)`.
  - **Best Season Select (`#filter-season`):** `All Seasons`, `Nov – Apr (South & West)`, `May – Sep (East Coast & Gathering)`, `Year-Round Routes`.
  - **Search Input (`#tours-search`):** Leading magnifying-glass SVG + clear `×` button (`placeholder="Search Sigiriya, Ramayana, surf, 8 days..."`).
  - **Currency Selector (`#tours-currency`):** Compact segmented toggle `USD | EUR | GBP | AUD` (`min-height: 40px`) synced with Header & `localStorage`.
  - **Results Counter + Reset Link:** `Showing 16 of 46 Packages` (`aria-live="polite"`, uppercase `0.72rem`, `tabular-nums`) + `Reset filters` text button (`--cv-gold-deep`, visible whenever any filter is active).

### 2.4 Editorial Package Card Anatomy (`.tour-card`)

Every card sits inside an `<article class="tour-card">` (do **not** wrap the entire card in an `<a>` when it contains an interactive Wishlist `<button>` — use a stretched link on the card title or explicit CTA button + clean `<button>` heart overlay with `z-index: 3` for valid HTML & accessibility!).

```
┌──────────────────────────────────────────────┐
│ [ 4:3 Image · object-fit: cover ]            │
│ ┌───────────────┐                     ┌────┐ │
│ │ 8 Days / 7 N  │  [BESTSELLER*]      │ ♡  │ │
│ └───────────────┘                     └────┘ │
├──────────────────────────────────────────────┤
│ SIGHTSEEING ROUND TOURS   (11px #8F6A1B UC)  │
│ Sri Lanka 8 Days Classic Tour  (Playfair H3) │
│ Negombo → Sigiriya → Kandy → Ella → Galle    │
│                                              │
│ ✦ Private AC vehicle & licensed chauffeur    │
│ ✦ Flexible daily pace · Zero forced stops    │
├──────────────────────────────────────────────┤
│ Indicative Private        ┌────────────────┐ │
│ From $790 pp              │ Explore →      │ │
│ (tabular-nums)            └────────────────┘ │
└──────────────────────────────────────────────┘
```

- **Media Frame (`aspect-ratio: 4 / 3`, `border-radius: 4px 4px 0 0`):**
  - Top-left overlay: **Duration Pill** (`--cv-emerald` 88% alpha, `--cv-gold-bright` text, `0.71rem` bold, `border-radius: 2px`).
  - Optional secondary tag next to duration (max 1 per card, on top ~6 signature routes): **Bestseller / Guest Favorite Tag** (`--cv-terracotta` `#B85D3B` fill, `--cv-white` text, `0.68rem` bold uppercase, `border-radius: 2px`).
  - Top-right overlay: **Wishlist Heart Button (`.tour-card__wish`)** — `40×40px` (`44×44px` tap hit area on touch) circular button, dark translucent emerald glass (`rgba(9,29,23,0.62)`), white outline heart → fills `--cv-gold` when saved, `aria-pressed="true|false"`, `aria-label="Save <Title> to My Trip"`.
- **Card Body (`padding: 1.25rem 1.35rem 1.35rem`, `flex: 1; display: flex; flex-direction: column`):**
  - **Category Eyebrow:** `0.71rem`, fw `700`, `0.14em` uppercase, `--cv-gold-deep` (`#8F6A1B`).
  - **Title (`<h3>`):** Playfair Display `1.28rem`, lh `1.24`, `--cv-emerald`, clamped gracefully to max 2–3 lines. Contains `<a class="tour-card__title-link" href="tour-package.html?slug=...">`.
  - **Route Strip:** Compact 1–2 line stop trail separated by `→` in `--cv-gold-deep` (`0.82rem`, `--cv-ink-muted`).
  - **2 Concise Highlights:** 2 single-line bullets (`0.82rem`, `--cv-ink`) prefixed with `✦` (`--cv-gold-deep`).
- **Card Footer (`border-top: 1px solid var(--cv-rule)`, `margin-top: auto`, `padding-top: 0.9rem`):**
  - Left: Two-line indicative price stack:
    - Micro-label: `Indicative · 4★ Tier` (`0.68rem`, `--cv-ink-muted`, uppercase `0.06em`)
    - Value: `From $790 pp` (`1.02rem`, fw `700`, `--cv-emerald`, `font-variant-numeric: tabular-nums`, updates live when `USD/EUR/GBP/AUD` changes; Day Tours show `From $85 pp` or `From $120 / vehicle`).
  - Right: `Explore Package →` CTA (`0.75rem`, fw `700`, uppercase `0.09em`, `--cv-gold-deep` hover `--cv-emerald` with `3px` arrow nudge).

### 2.5 Responsive Grid & Empty State (`tours.html`)

| Viewport | Card Grid Columns | Gap | Controls Layout |
| :--- | :---: | :---: | :--- |
| **Desktop (`1280px+`)** | `3` columns (`repeat(3, minmax(0, 1fr))`) | `1.75rem` | Wrapping category tabs + single horizontal refine bar (Duration + Season + Search + Currency + Count) |
| **Tablet (`768px–1279px`)** | `2` columns (`repeat(2, minmax(0, 1fr))`) | `1.35rem` | Wrapping category tabs + 2×2 refine controls grid |
| **Mobile (`360px–767px`)** | `1` column (`1fr`) | `1.15rem` | Horizontal swipeable category pills + stacked Search, 2-col Duration/Season selects, compact Currency bar |

**Empty-State UI (When 0 packages match):**
- Full-width centered architectural card (`background: var(--cv-white)`, `1px dashed var(--cv-rule-strong)`, `border-radius: 6px`, `padding: 3rem 1.5rem`).
- Compass line SVG (`--cv-gold-deep`), Playfair heading: *"No preset route matches those exact filters"*, 1-line helper explaining every itinerary can be custom-built, and 2 actions:
  1. Primary Gold button: **Reset All Filters**
  2. Secondary Emerald outline button: **Design a Custom Route →** (`index.html#trip-planner`)

---

## 3. `tour-package.html?slug=<slug>` (Dedicated Luxury Package Detail Page) Blueprint

### 3.1 Full-Bleed Cinematic Hero (`.pkg-hero`)

- **Height:** `min-height: clamp(440px, 58vh, 580px)`, background `--cv-emerald`, full-bleed `<img>` with `fetchpriority="high"` + dark Emerald gradient scrim (`rgba(9,29,23,0.45) 0% → rgba(9,29,23,0.72) 55% → rgba(9,29,23,0.94) 100%`) ensuring `> 9:1` contrast for all white/gold hero text.
- **Top Breadcrumb Trail (`aria-label="Breadcrumb"`):**
  - `Home / Tours / <Category> / <Package Title>`
  - Links: `index.html` → `tours.html` → `tours.html?category=<cat>` → current page span (`aria-current="page"`).
- **Hero Metadata Row:**
  - Category Badge (`--cv-gold` translucent tint, `--cv-gold-bright` border/text)
  - Duration Pill (`rgba(250,248,245,0.14)` glass, `--cv-white` text, e.g., `8 Days / 7 Nights` or `Full Day · 10–12 hrs`)
  - Optional Bestseller Pill (`--cv-terracotta` `#B85D3B` fill) when flagged
- **Hero Headline & Route Line:**
  - **Playfair H1 (`clamp(2.05rem, 4.4vw, 3.4rem)`, lh `1.10`, `max-width: 24ch`):** Exact package title from `index.html`.
  - **Route Line:** Inline stop sequence (`Colombo → Dambulla → Sigiriya → Kandy → Ella → Galle`) with `--cv-gold-bright` arrows.
- **Hero Action & Quick-Gallery Bar (Bottom of Hero Inner, flex space-between, stacks cleanly on mobile):**
  - **Left — Quick Gallery Strip (`.pkg-hero-gallery`):** 3–4 clickable `72×52px` (`border-radius: 3px`) thumbnails from `pkg.gallery[]` with `1.5px` white/gold border + final `+ View Photos` button opening a clean keyboard-accessible **Photo Lightbox Modal** (Prev/Next, Escape, caption, focus trap).
  - **Right — Utility Actions:**
    - `Save to My Trip` button (Heart icon + text, syncs live with `localStorage` wishlist & header badge; toggles to `Saved in My Trip` with solid gold heart).
    - `Share` button (Link/Share icon; uses `navigator.share` on supported mobile browsers or copies `window.location.href` to clipboard with an accessible live-region toast: *"Package link copied"*).

### 3.2 At-a-Glance Quick Facts Bar (`.pkg-glance`)

Sits at the top of the overlapping Ivory sheet (`.tour-sheet`). **6 crisp architectural tiles** inside a `--cv-white` hairline-framed strip (`border: 1px solid var(--cv-rule)`, `border-radius: 6px`, `--cv-shadow-card`):

| Tile # | Icon (18px, `--cv-gold-deep`) | Label (`<dt>`, 11px UC `#8F6A1B`) | Value (`<dd>`, 14.5px SemiBold `#0F2C23`) |
| :-: | :--- | :--- | :--- |
| 1 | Calendar / Clock | **Duration** | e.g., `8 Days / 7 Nights` or `Full Day (10–12 hrs)` |
| 2 | Map Pin | **Start & End** | e.g., `CMB Airport / Colombo` or `Kandy Hotel Pickup` |
| 3 | Compass / Gauge | **Travel Pace** | e.g., `Balanced · 2.5–4 hrs/day` or `Easy · Day Trip` |
| 4 | Sun / Cloud | **Best Months** | e.g., `Nov – Apr` or `May – Sep` or `Year-Round` |
| 5 | Steering Wheel / Car | **Vehicle & Guide** | `Private AC Vehicle & Licensed Chauffeur-Guide` |
| 6 | Bed / Star | **Hotel Tiers** | `Chauffeur-Only · 3★ · 4★ · 5★` (Day tours: `Day Excursion · No Stay`) |

- **Responsive Grid:** Desktop `1024px+`: `6` columns (`repeat(6, minmax(0, 1fr))` with `1px` vertical hairline rules) · Tablet `640px–1023px`: `3×2` grid · Mobile `<640px`: `2×3` compact grid (`padding: 0.9rem`).

### 3.3 Two-Column Editorial Detail Layout (`.pkg-layout`)

- **Desktop (`>= 1024px`):** `grid-template-columns: minmax(0, 1fr) 380px; gap: 2.75rem; align-items: start;`
- **Tablet & Mobile (`< 1024px`):** Single column (`1fr`). On mobile, render an inline anchor jump pill (`Jump to Quote Form ↓`) or rely on the Sticky Mobile Bottom Bar so visitors never scroll past 14 accordion days just to inquire.

---

### 3.4 Left Column Components (Exact Vertical Order)

#### 1. Editorial Tour Story & Signature Highlights (`#pkg-overview`)
- Eyebrow: `THE JOURNEY` · Playfair H2: `About This Itinerary`
- 1–2 concise editorial paragraphs (`max-width: 64ch`, `1rem`, lh `1.74`, `--cv-ink`).
- **Signature Highlights Grid (`.pkg-highlights`):** 2-column grid (`1-col` `<640px`) of 4–6 clean `--cv-white` cards (`border: 1px solid var(--cv-rule)`, `border-radius: 4px`, `padding: 0.95rem 1.1rem`) prefixed with a `--cv-gold` diamond/check marker.

#### 2. Interactive Visual Route Stops Strip (`#pkg-route`)
- Eyebrow: `ON THIS ROUTE` · Playfair H2: `Destinations You Will Explore`
- Horizontal connected route track (wraps cleanly on desktop, horizontal scroll or wrap on mobile) showing numbered stops `01`, `02`, `03`… connected by a `1px` gold hairline (`--cv-rule-gold`).
- Each stop with a verified `destId` renders as an interactive pill/card linking directly to:
  ```html
  <a class="pkg-stop-chip" href="destinations.html#destination/sigiriya">
    <span class="pkg-stop-chip__num">02</span>
    <span class="pkg-stop-chip__name">Sigiriya</span>
    <span class="pkg-stop-chip__arrow" aria-hidden="true">↗</span>
  </a>
  ```
- Stops without a dedicated entry in the 39-destination catalog render cleanly as a non-link muted milestone badge (never a broken link).

#### 3. Interactive Day-by-Day Itinerary Accordion (`#pkg-itinerary`)
- **Section Header Row:** Playfair H2 (`Day-by-Day Itinerary` for Round Tours · `Full-Day Schedule` for Day Tours) on the left + **`Expand All` / `Collapse All`** toggle button (`min-height: 36px`, hairline `--cv-rule-strong` pill) on the right.
- **Default State:** Day 1 (or Morning for Day Tours) expanded by default (`aria-expanded="true"`); remaining days collapsed for fast scanning.

**Variant A — Multi-Day Round Tours (37 Packages):**
- **Accordion Header (`.pkg-day__trigger`):**
  - Left: `DAY 01` pill (`--cv-emerald` fill, `--cv-gold-bright` text, `tabular-nums`) + Playfair Day Title (e.g., *Airport Arrival → Sigiriya Rock Fortress*).
  - Right: Driving badge (`~3.5 hrs · 148 km`, visible inline on desktop and wrapped cleanly below title on mobile — **do not hide drive time on mobile!**) + rotating `+` / chevron SVG.
- **Expanded Panel (`.pkg-day__body`):**
  - Editorial day narrative (2–4 sentences, `0.94rem`, lh `1.72`).
  - **Structured Day Metadata Strip (4 compact icon chips on `--cv-parchment` background, `border-radius: 4px`):**
    - **Drive:** `~3.5 hrs (148 km)`
    - **Key Stops:** `Pinnawala · Dambulla Cave Temple` (clickable links to `destinations.html#destination/<id>` where applicable)
    - **Meals:** `Breakfast` (or `Breakfast & Dinner` / `At Leisure`)
    - **Overnight:** `Sigiriya / Habarana`
  - **Optional Upgrade Callout (when present):** Subtle left-bordered `--cv-gold-tint` strip (`border-left: 3px solid var(--cv-gold)`) — e.g., *Optional Upgrade: Private sunset hot-air balloon flight or Minneriya 4×4 jeep safari.*

**Variant B — Private Day Tours (9 Packages: Colombo Day 4 + Kandy Day 5):**
- Uses the exact same accessible accordion shell (with `.pkg-timeline--day-tour` modifier), replacing `DAY 01` badges with **4 crisp time-of-day milestones** accented with Coastal Teal / Ceylon Gold time chips:
  - **`Morning`** (e.g., `06:30 – 10:30` · Pickup & scenic outbound drive)
  - **`Midday`** (e.g., `10:30 – 14:00` · Signature monument / safari exploration & local lunch)
  - **`Afternoon`** (e.g., `14:00 – 17:30` · Secondary cultural stop / village experience / viewpoints)
  - **`Evening`** (e.g., `17:30 – 19:30` · Golden-hour finale & private return hotel drop-off)
- Metadata chips adapt cleanly for Day Tours: **Timing** (`~2.5 hrs drive`), **Stops**, **Meals** (`Curated Local Lunch Stop — Own Account`), and **Drop-Off** (`Colombo / Kandy Hotel`) — omitting "Overnight Stay".

#### 4. Tabbed Included / Not Included + Synchronized Hotel Comfort Tier Selector (`#pkg-clarity`)
- **Part A — Included / Not Included Tabs:**
  - Accessible `role="tablist"` with 2 buttons (`What's Included` / `Not Included`) using `--cv-emerald` active pill fill.
  - Panel displays a crisp 2-column checklist (`1-col` mobile) on `--cv-white` card:
    - Included checks in `--cv-whatsapp` (`#1E8E4A`)
    - Not Included dashes in `--cv-gold-deep` (`#8F6A1B`)
- **Part B — Hotel Comfort Tier Selector (Round Tours) / Vehicle Tier Selector (Day Tours):**
  - 4 interactive cards (`2×2` grid on tablet/mobile, `4-col` or `2×2` on desktop) synced bidirectionally with the Right Sticky Sidebar via a single `selectedTier` state:
    1. **`3★ Boutique`** — Clean locally owned boutique stays, breakfast included
    2. **`4★ Heritage`** *(Default recommended, subtle `Popular` tag)* — Characterful 4-star resorts & heritage bungalows
    3. **`5★ Luxury Villa`** — Handpicked luxury villas, tea-estate bungalows & 5-star coastal retreats
    4. **`Chauffeur-Only`** — Private AC vehicle, fuel & licensed chauffeur-guide only (book your own stays)
  - *(For the 9 Day Tours, replace Hotel Tiers cleanly with 3 Vehicle Comfort options: **Private Sedan (1–2 pax)** · **Luxury SUV / KDH Van (3–6 pax)** · **Mini-Coach (7–12 pax)**, or hide hotel stay copy so Day Tours never awkwardly mention hotel nights!)*
  - Clicking any tier card updates `aria-pressed="true"`, highlights the card border in `--cv-gold`, and immediately recalculates the indicative price in the Right Sticky Sidebar and Mobile Bottom Bar.

#### 5. Private Chauffeur-Guide & *Zero Forced Tourist-Shop Detours* Trust Card (`.pkg-trust-card`)
- Elevated `--cv-parchment` (`#F3EFE6`) architectural card (`border: 1px solid var(--cv-rule-gold)`, `border-left: 4px solid var(--cv-emerald)`, `border-radius: 6px`, `padding: 1.5rem`).
- Eyebrow: `THE CEYLON VOYAGE PROMISE`
- Playfair H3: `Private Chauffeur-Guide · Zero Forced Tourist-Shop Detours`
- 3 concise guarantee pillars (3-col desktop, 1-col mobile):
  1. **Zero Commission Detours:** Never taken to unrequested spice gardens, gem showrooms, or woodcarving shops — every stop is 100% your choice.
  2. **SLTDA-Licensed Chauffeur-Guide:** Dedicated English-speaking driver-guide for the entire trip (pulls license slot from `SITE_CONFIG.credentials.sltdaLicense` when set, otherwise `Licensed Local Operator`).
  3. **Flexible Daily Pacing:** Start earlier to beat Sigiriya heat or linger longer over tea — your private AC vehicle moves on your schedule.

#### 6. 4-Question Package FAQ Accordion (`#pkg-faq`)
- Eyebrow: `COMMON QUESTIONS` · Playfair H2: `Planning This Tour`
- 4 concise, high-intent FAQs (customizable per package category, with smart defaults for Day vs. Round Tours):
  1. *Can we customize the hotels, pace, or add extra beach nights?*
  2. *Are entrance tickets, train seats, or safari jeeps included or optional?*
  3. *What vehicle will we travel in, and is luggage space covered?*
  4. *How do quotes, deposits, and free date changes work?*
- Hairline accordion rows (`min-height: 52px`, `border-bottom: 1px solid var(--cv-rule)`), `01`–`04` `tabular-nums` prefixes in `--cv-gold-deep`.

---

### 3.5 Right Sticky Booking & Custom Quote Sidebar (`.pkg-sidebar`)

- **Behavior:** `position: sticky; top: 96px;` on desktop (`>= 1024px`), width `380px`. Framed in Deep Emerald (`--cv-emerald` `#0F2C23`) with `1px solid var(--cv-rule-gold)`, `border-radius: 6px`, `--cv-shadow-dark`, `padding: 1.5rem`.
- **Top Pricing & Currency Header:**
  - Top row: Eyebrow `100% PRIVATE TOUR` (left) + Compact **Currency Switcher** (`USD | EUR | GBP | AUD`, right, dark-surface gold active pill).
  - Price display:
    - Micro-label: `Indicative Private Estimate · <Selected Tier>`
    - Main figure: `From $790` + `/ person` (`2rem` Playfair/Sans bold, `--cv-gold-bright`, `font-variant-numeric: tabular-nums`)
    - Clarification note (`0.76rem`, `--cv-ink-inverse-muted`): *"Indicative estimate based on 2 guests sharing. Exact itemized quote confirmed within 2–4 hours."*
  - Compact **4-Tier Pill Switcher** synced live with the Left Column selector (`Chauffeur-Only`, `3★`, `4★`, `5★` — or vehicle tiers for Day Tours).
- **Compact Pre-Filled Custom Quote Form (`#pkg-quote-form`):**
  - Pre-filled read-only summary chip showing exact package title + selected tier (`<input type="hidden" name="packageSlug">` & visible badge `Tour: Sri Lanka 8 Days Classic Tour`).
  - **5 Lean Fields (Fast Conversion, Zero Bloat):**
    1. `Full Name` (required)
    2. `Email or WhatsApp` (required)
    3. 2-col row: `Preferred Arrival Date` (`type="date"`) + `Travelers` (`select`: `1`, `2`, `3–4`, `5–6`, `7+`)
    4. `Custom Notes` (`textarea`, 2 rows, optional — e.g., *"Add Ella train seats or 2 extra nights in Galle..."*)
  - **Primary CTA — Ceylon Gold Button (`.pkg-btn--gold`):**
    - Fill: `--cv-gold` (`#C89B3C`), Hover: `--cv-gold-bright` (`#DCB45A`), Text: `--cv-emerald-deep` (`#091D17`) — Contrast `7.4:1` AAA.
    - Label: **`Request Free Custom Quote`**
    - On submit: Validates inline (accessible `aria-invalid` + `#FDA29B` error text), stores/dispatches inquiry cleanly (matching `index.html` form behavior), and renders a rich inline confirmation state with the formatted summary and one-click copy.
  - **Secondary CTA — Refined WhatsApp Button (`.pkg-btn--whatsapp`):**
    - Fill: `--cv-whatsapp` (`#1E8E4A`), Hover: `--cv-whatsapp-hover` (`#17753C`), Text: `--cv-white` (`#FFFFFF`) — Contrast `4.6:1` AA.
    - Label: **`Customize via WhatsApp`** (with crisp inline WhatsApp SVG).
    - **`SITE_CONFIG` Graceful Wiring (Zero Raw `[+94]` Brackets):**
      - If `window.SITE_CONFIG.contact.whatsappNumber` has digits: Opens `https://wa.me/${num}?text=${encodeURIComponent(prefilledSummary)}` in a new tab with package title, tier, dates, travelers, and currency.
      - If `whatsappNumber` is blank: Never shows `[+94...]` or a dead link. Copies the pre-filled inquiry message to clipboard, focuses/highlights the compact form above, and displays a warm inline banner: *"Direct WhatsApp line is being finalized — your trip details are copied and ready to send via the form above."*
- **Risk-Reversal Microcopy Footer (3 compact inline items, `0.74rem`, `--cv-ink-inverse-muted`):**
  - `No deposit to plan` · `Free itinerary revisions` · `Colombo Desk · Mon–Sun (UTC+5:30)` (hydrated via `SITE_CONFIG.contact.responseSlaText`).

### 3.6 Related Packages Row (`.pkg-related`)
- Full-width `--cv-parchment` (`#F3EFE6`) band below `.tour-sheet`.
- Eyebrow: `KEEP EXPLORING` · Playfair H2: `Similar Private Journeys` + right-aligned `View All 46 Packages →` link (`tours.html`).
- **3-Card Row** reusing the exact `.tour-card` component from `tours.html` (same category first, then same parent type, prioritizing closest duration).

### 3.7 Sticky Mobile Bottom Bar (`.pkg-mobile-bar`, `<768px` only)
- Fixed bottom bar (`z-index: 900`), `--cv-emerald` background, `1px solid var(--cv-rule-gold)` top hairline, `padding: 0.65rem 1rem calc(0.65rem + env(safe-area-inset-bottom))`.
- **3-Part Layout:**
  1. Left price/duration stack: `From $790 pp` (`tabular-nums`, `--cv-gold-bright`) over `8 Days · 4★ Tier` (`0.72rem`, `--cv-ink-inverse-muted`).
  2. Refined Green **`WhatsApp`** button (`min-height: 44px`, `min-width: 44px`, icon + compact label, `--cv-whatsapp`).
  3. Ceylon Gold **`Enquire`** button (`min-height: 44px`, `--cv-gold`, `--cv-emerald-deep` text) — smooth-scrolls directly to `#pkg-quote-form` and focuses Name input.
- **Smooth Auto-Hide Rule:** Use `IntersectionObserver` observing `#pkg-quote-form` and `.site-footer` — when either enters the viewport, add `.is-hidden` (`transform: translateY(110%); opacity: 0; pointer-events: none;`) so the sticky bar never obscures form submit buttons or footer credits. Add `padding-bottom: 78px` to `.tours-page` on `<768px`.

---

## 4. CSS Architecture (`css/tours.css`), Header/Nav Wiring & Accessibility Checklist

### 4.1 CSS Cascade, Token Rules & Sub-Page Safety (`css/tours.css`)

1. **Load Order on `tours.html` & `tour-package.html`:**
   ```html
   <link rel="stylesheet" href="css/styles.css?v=71">
   <link rel="stylesheet" href="css/destinations.css?v=8">
   <link rel="stylesheet" href="css/tours.css?v=2">
   ```
   *(Loads shared Wishlist Drawer styles & `--cv-*` `:root` tokens from `destinations.css` without duplicating them.)*
2. **Scoped Page Overrides on `.tours-page` (Zero Impact on `index.html` / `destinations.html` / `things-to-do.html`):**
   ```css
   .tours-page {
     --color-ocean: var(--cv-coastal-teal);
     --color-ocean-bright: var(--cv-gold);     /* Retires legacy #1AAAE8 cyan */
     --color-ocean-deep: var(--cv-emerald);
     --color-gold-deep: var(--cv-gold-deep);   /* #8F6A1B AA-compliant */
     background: var(--cv-ivory);
     color: var(--cv-ink);
   }
   .tours-page .scroll-progress {
     background: linear-gradient(90deg, var(--cv-gold-deep) 0%, var(--cv-gold) 55%, var(--cv-gold-bright) 100%);
   }
   .tours-page .nav-link::after {
     background: linear-gradient(90deg, var(--cv-gold) 0%, var(--cv-gold-bright) 100%);
   }
   ```
3. **Retire Non-Standard `--tour-*` Tokens:** Remove the old `:root { --tour-gold-deep: #9f7520; ... }` block in `css/tours.css` and reference `--cv-emerald`, `--cv-emerald-mid`, `--cv-emerald-deep`, `--cv-ivory`, `--cv-parchment`, `--cv-white`, `--cv-gold`, `--cv-gold-bright`, `--cv-gold-deep`, `--cv-terracotta`, `--cv-coastal-teal`, `--cv-whatsapp`, `--cv-ink`, `--cv-ink-muted`, `--cv-rule`, `--cv-rule-gold` directly.
4. **Geometry Discipline:** Use architectural radii (`2px` tags/eyebrows, `3px` inputs/controls, `4px` thumbnails/day cards, `6px` quote sidebar/filter dock, `999px` filter pills & wishlist badges). Never use loud neon glows or bounce animations.

### 4.2 Header, Submenu & Footer Wiring Checklist (All Pages)

| Location | Required Wiring Update |
| :--- | :--- |
| **`index.html` Desktop Nav (All 46 Items)** | Already wired to `tour-package.html?slug=<slug>`. Also ensure top-level `Day Tours` → `All Day Tours` points to `tours.html?type=day`, `Round Tours` → `All Round Tours` points to `tours.html?type=round`, and category triggers link cleanly (e.g., `tours.html?category=colombo-day`, `tours.html?category=honeymoon`, `tours.html?category=ramayana`, etc. on sub-header or view-all items). |
| **`index.html` Mobile Drawer (9 Broken Links to Fix)** | Update these 9 mobile links from `#day-tours` / `#round-tours` to their exact canonical slugs: `colombo-to-dambulla-and-sigiriya-day-tour-with-village-safari`, all 4 `sri-lanka-east-coast-tour-package-*` links, `sri-lanka-one-week-holiday-tour-package`, `sri-lanka-18-days-heritage-and-coastal-odyssey-17-nights`, `sri-lanka-11-days-tour-package-10-nights`, and `sri-lanka-13-days-surf-and-heritage-tour-package-12-nights`. |
| **`tours.html` & `tour-package.html` Mobile Drawer** | Mirror the full expandable Day Tours (9) & Round Tours (37) accordion from `index.html`, and replace `[+94 XX XXX XXXX]` in `.mobile-drawer__footer` with `data-site-phone` / `data-site-whatsapp-text` hydrated cleanly via `js/site-config.js`. |
| **`tours.html` & `tour-package.html` Footer** | Replace broken `#destinations-faq` link with `destinations.html#destinations-faq`, and link Footer `Tour Categories` directly to `tours.html?type=round`, `tours.html?type=day`, `tours.html?category=ramayana`, and `tours.html?category=east-coast`. |
| **Homepage Section Cards (`index.html`)** | Ensure the Tour Finder / Day Tour / Ramayana cards on `index.html` link to `tour-package.html?slug=<canonical-slug>` and category "View All" buttons link to `tours.html?category=<key>`. |

### 4.3 Data Schema Contract for Copywriter & Frontend Dev (`js/tours-data.js`)

Each of the 46 objects in `window.CV_TOURS` must expose this exact schema so `tours.js` and `tour-package.js` render with zero missing fields:

```js
{
  slug: "sri-lanka-8-days-classic-tour",
  title: "Sri Lanka 8 Days Classic Tour",
  category: "sightseeing",          // 1 of 10 canonical keys in Section 1.1
  categoryLabel: "Sightseeing Round Tours",
  type: "round",                    // "day" | "round"
  days: 8,
  nights: 7,
  duration: "8 Days / 7 Nights",
  startEnd: "CMB Airport / Colombo",
  bestSeason: "Nov – Apr",
  seasonKeys: ["nov-apr", "year-round"], // for Season filter matching
  pace: "Balanced · 2.5–4 hrs/day",
  bestseller: true,                 // optional boolean (flag top ~6 packages)
  indicativeUsd: {                  // per-person indicative estimate (2 pax)
    "chauffeur-only": 390,
    "3-star": 640,
    "4-star": 890,
    "5-star": 1490
  },
  heroImage: "assets/images/hero-sigiriya.webp",
  gallery: [
    { src: "assets/images/hero-sigiriya.webp", alt: "Sigiriya Lion Rock at sunrise" },
    { src: "assets/images/dest-kandy.webp", alt: "Kandy lakeside temple skyline" },
    { src: "assets/images/dest-nuwara-eliya.webp", alt: "Misty tea hills of Nuwara Eliya" },
    { src: "assets/images/dest-galle.webp", alt: "Historic Galle Dutch Fort ramparts" }
  ],
  routeStops: [
    { name: "Negombo", destId: "negombo" },
    { name: "Sigiriya", destId: "sigiriya" },
    { name: "Dambulla", destId: "dambulla" },
    { name: "Kandy", destId: "kandy" },
    { name: "Nuwara Eliya", destId: "nuwara-eliya" },
    { name: "Yala", destId: "yala" },
    { name: "Galle", destId: "galle" }
  ],
  summary: "1–2 paragraph editorial overview...",
  highlights: ["...", "...", "...", "..."],
  itinerary: [
    {
      badge: "Day 01",              // Round Tours: "Day 01".."Day 18" | Day Tours: "Morning","Midday","Afternoon","Evening"
      title: "CMB Airport Arrival to Sigiriya",
      drive: "~3.5 hrs · 148 km",
      stops: ["Pinnawala", "Dambulla Cave Temple"],
      meals: "Welcome Dinner",
      overnight: "Sigiriya",        // null for Day Tours
      optionalUpgrade: "Private sunset Pidurangala walk",
      desc: "Editorial description..."
    }
  ],
  included: ["...", "..."],
  notIncluded: ["...", "..."],
  faqs: [                           // 4 package-aware Q&As (falls back to category defaults if omitted)
    { q: "...", a: "..." }
  ]
}
```

### 4.4 WCAG AA Accessibility, Keyboard & Motion Checklist

- **Contrast Verification (WCAG 2.1 AA Minimum 4.5:1 normal text, 3:1 UI/large text):**
  - `#1B262C` (`--cv-ink`) on `#FAF8F5` (`--cv-ivory`): **14.6:1 (AAA)**
  - `#526068` (`--cv-ink-muted`) on `#FAF8F5` (`--cv-ivory`): **6.1:1 (AA+)**
  - `#8F6A1B` (`--cv-gold-deep`) on `#FAF8F5` (`--cv-ivory`): **4.95:1 (AA)** — mandatory for eyebrows, links, and active accents on light surfaces (never `#C89B3C` for small text on white/ivory!)
  - `#091D17` (`--cv-emerald-deep`) on `#C89B3C` (`--cv-gold`) buttons: **7.4:1 (AAA)**
  - `#FFFFFF` on `#1E8E4A` (`--cv-whatsapp`): **4.6:1 (AA)**
  - `#DCB45A` (`--cv-gold-bright`) on `#0F2C23` (`--cv-emerald`): **7.9:1 (AAA)**
- **Keyboard & ARIA Interactions:**
  - Every filter pill, wishlist heart, tier button, and accordion trigger uses native `<button type="button">` with `aria-pressed` or `aria-expanded` + `aria-controls`.
  - Included/Not Included tabs implement `role="tablist"`, `role="tab"`, `aria-selected`, and `role="tabpanel"` with Left/Right arrow navigation.
  - Lightbox Modal and `My Trip` Wishlist Drawer trap focus while open, close on `Escape` and backdrop click, lock body scroll, and restore focus to the invoking trigger on close.
  - Search/filter count (`#tours-count`) and Share/Wishlist notifications use `aria-live="polite"`.
  - All interactive mobile targets (Wishlist heart, sticky bar `WhatsApp`/`Enquire`, accordion rows, filter pills) enforce minimum `44×44px` touch hit areas.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):**
  - Disable image hover scale (`transform: none`), smooth scroll (`scroll-behavior: auto`), hero photo cross-fades, and drawer slide transitions (switch to instant opacity/visibility).
- **SEO & Dynamic Metadata (`tour-package.html`):**
  - `js/tour-package.js` updates `document.title`, `<meta name="description">`, canonical URL, and injects a dynamic `TouristTrip` + `FAQPage` JSON-LD script for the active slug.
  - Unknown or missing `?slug=` parameter: render a graceful inline notice (*"We couldn't find that exact itinerary"*) with a link back to `tours.html` or fall back cleanly to the flagship package without a broken layout.
