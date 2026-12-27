# Ceylon Voyage Sri Lanka — Home Page UI/UX & Component Design Specification

**Prepared by:** UI/UX Designer  
**Date:** December 21, 2026  
**Project Folder:** `H:\web developments\travel agent`  
**Target Implementation:** `index.html`, `css/homepage-v2.css` (plus token consolidation in `css/styles.css` & `css/editorial.css`), `js/site-config.js`, `js/main.js`  
**Source Inputs:** `docs/travel-web-research-report.md`, `docs/homepage-copy-deck.md`, `index.html`, `css/styles.css`, `css/editorial.css`, `assets/`  
**Audience:** Frontend Dev, QA Tester, SEO Specialist, CEO  

---

## 0. Architectural Decisions & Owner Guardrails

1. **Zero Bright Cyan (`#1AAAE8`, `#0088C7`, `#006699`):** Completely retired from the upgraded Home Page, scroll progress bar, inline SVGs, form focus states, and trust icons. Replaced by Ceylon Gold (`#C89B3C` / `#8F6A1B`), Spiced Terracotta (`#B85D3B`), and Muted Coastal Teal (`#1E5F63`).
2. **Quiet-Luxury Editorial Craft (60 / 25 / 10 / 5 Balance):** 60% Warm Ivory/Parchment surfaces, 25% Deep Ceylon Emerald structural anchors, 10% Ceylon Gold accents/CTAs, 5% Terracotta & Coastal Teal micro-accents.
3. **Sub-Page Safety:** `destinations.html` and `things-to-do.html` share `css/styles.css` and `css/editorial.css`. All legacy CSS custom properties (`--color-*`, `--ed-*`) must be preserved as aliases pointing to the new `--cv-*` tokens so sub-pages never regress.
4. **Centralized Editable Contact & Credentials (`SITE_CONFIG`):** Because the owner will provide final WhatsApp, Phone, Email, Office Address, and SLTDA details later, **never render ugly bracketed strings** (`[+94 XX XXX XXXX]`, `[info@...]`) or dead `href` links in the UI. Use a single centralized config object that automatically toggles between **"Coming Soon / Online Desk Active"** refined states and live `tel:` / `mailto:` / `wa.me` links the moment values are entered.

---

## 1. Unified Design Token System (`:root`) & CSS Architecture

### 1.1 Canonical `:root` Token Block

Define once at the top of `css/tokens.css` (or top of `css/styles.css` before legacy aliases):

```css
:root {
  /* === Brand & Surface Palette (60 / 25 / 10 / 5 Balance) === */
  --cv-emerald: #0F2C23;             /* Primary brand, scrolled header, dark bands, H1–H3 on light */
  --cv-emerald-mid: #173E32;         /* Elevated dark surfaces, dropdowns, SVG map fill, dark btn hover */
  --cv-emerald-deep: #091D17;        /* Text on gold buttons, deep scrims, footer floor */

  --cv-ivory: #FAF8F5;               /* Base light canvas (60%) */
  --cv-parchment: #F3EFE6;           /* Alternating light band surface */
  --cv-parchment-deep: #EFE9DD;      /* Heritage Ramayana showcase band */
  --cv-white: #FFFFFF;               /* Elevated cards, modals, drawers, inputs */

  --cv-gold: #C89B3C;                /* Primary CTA fills, active borders, hairline ornaments */
  --cv-gold-bright: #DCB45A;         /* Primary CTA hover, gold text/accents on dark Emerald */
  --cv-gold-deep: #8F6A1B;           /* AA-compliant gold eyebrows, italic H2 accents & links on light */
  --cv-gold-tint: rgba(200, 155, 60, 0.12);

  --cv-terracotta: #B85D3B;          /* <5% accent: BESTSELLER tags, active map pulse, peak alerts */
  --cv-terracotta-tint: rgba(184, 93, 59, 0.11);
  --cv-coastal-teal: #1E5F63;        /* <5% accent: ocean map tint, monsoon ideal badge, coastal accents */
  --cv-coastal-tint: rgba(30, 95, 99, 0.10);
  --cv-whatsapp: #1E8E4A;            /* Refined WhatsApp action green (harmonizes with Emerald) */
  --cv-whatsapp-hover: #18753C;

  /* === Ink & Semantic Neutrals === */
  --cv-ink: #1B262C;                 /* Primary body copy on light (14.6:1 on Ivory) */
  --cv-ink-muted: #526068;           /* Supporting copy, metadata, captions (6.1:1 on Ivory) */
  --cv-ink-inverse: #FAF8F5;         /* Primary text on Emerald */
  --cv-ink-inverse-muted: rgba(250, 248, 245, 0.78);

  --cv-rule: rgba(15, 44, 35, 0.13);
  --cv-rule-strong: rgba(15, 44, 35, 0.24);
  --cv-rule-gold: rgba(200, 155, 60, 0.42);
  --cv-rule-inverse: rgba(250, 248, 245, 0.16);

  --cv-error: #B42318;               /* Form validation error (light bg) */
  --cv-error-inverse: #FDA29B;       /* Form validation error (dark bg) */

  /* === Typography === */
  --cv-font-serif: 'Playfair Display', Georgia, 'Times New Roman', serif;
  --cv-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

  --cv-text-hero: clamp(2.45rem, 5.2vw, 4.25rem);      /* 39px → 68px, lh 1.08, ls -0.025em */
  --cv-text-h2: clamp(1.85rem, 3.4vw, 2.85rem);        /* 30px → 45.6px, lh 1.15, ls -0.02em */
  --cv-text-h3: clamp(1.22rem, 1.8vw, 1.55rem);        /* 19.5px → 24.8px, lh 1.24 */
  --cv-text-lead: clamp(1rem, 1.15vw, 1.08rem);        /* 16px → 17.3px, lh 1.72 */
  --cv-text-body: 1rem;                                /* 16px, lh 1.70 */
  --cv-text-sm: 0.875rem;                              /* 14px, lh 1.55 */
  --cv-text-xs: 0.75rem;                               /* 12px, lh 1.4 */
  --cv-text-eyebrow: 0.71875rem;                       /* 11.5px, fw 700, ls 0.18em, uppercase */

  /* === Spacing & Layout === */
  --cv-space-1: 0.25rem;   /* 4px */
  --cv-space-2: 0.5rem;    /* 8px */
  --cv-space-3: 0.75rem;   /* 12px */
  --cv-space-4: 1rem;      /* 16px */
  --cv-space-5: 1.25rem;   /* 20px */
  --cv-space-6: 1.5rem;    /* 24px */
  --cv-space-8: 2rem;      /* 32px */
  --cv-space-10: 2.5rem;   /* 40px */
  --cv-space-12: 3rem;     /* 48px */
  --cv-space-16: 4rem;     /* 64px */
  --cv-container: 1220px;
  --cv-pad-x: clamp(1rem, 3.8vw, 2rem);
  --cv-section-y: clamp(3.75rem, 6.5vw, 5.75rem);

  /* === Architectural Radii (Strict Geometry) === */
  --cv-radius-tag: 2px;      /* Badges, eyebrows, tags, payment badges */
  --cv-radius-control: 3px;  /* Buttons, form inputs, selects, tabs */
  --cv-radius-frame: 4px;    /* Cards, photos, modals, drawers, fleet panels */
  --cv-radius-card: 6px;     /* Featured wizard container & dark booking card */
  --cv-radius-pill: 999px;   /* Filter pills, circular carousel arrows, wishlist count badge ONLY */

  /* === Elevation & Motion === */
  --cv-shadow-card: 0 10px 28px rgba(9, 29, 23, 0.07);
  --cv-shadow-float: 0 20px 48px rgba(9, 29, 23, 0.18);
  --cv-shadow-dark: 0 24px 60px rgba(9, 29, 23, 0.28);
  --cv-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --cv-t-fast: 180ms var(--cv-ease);
  --cv-t-base: 320ms var(--cv-ease);
  --cv-t-media: 600ms var(--cv-ease);

  /* === Z-Index Scale === */
  --cv-z-base: 1;
  --cv-z-sticky-bar: 900;     /* Mobile bottom bar & desktop WhatsApp FAB */
  --cv-z-header: 1000;        /* Fixed site header */
  --cv-z-megamenu: 1020;      /* Header Tours mega-menu & currency popover */
  --cv-z-progress: 1100;      /* Top 3px scroll progress bar */
  --cv-z-drawer: 1200;        /* Mobile nav drawer & Wishlist slide-over drawer */
  --cv-z-modal: 1300;         /* Tour Detail / Journal modal */
  --cv-z-skip: 2000;          /* Skip link */
}
```

**Typography & Number Rules:**
- Apply `font-variant-numeric: tabular-nums;` on `.cv-price`, `.cv-stat-num`, `.faq-num`, `.wizard-step__num`, `.wishlist-badge`, and all currency/day counters.
- Headline italic emphasis (`h1 em`, `h2 em`): `font-family: var(--cv-font-serif); font-style: italic; font-weight: 500; color: var(--cv-gold-deep);` on Ivory/Parchment surfaces, and `color: var(--cv-gold-bright);` on Deep Emerald / Hero photo overlays.
- Reading measure: `max-width: 62ch;` on section leads, FAQs, and editorial paragraphs.

---

### 1.2 CSS Layering & Consolidation Strategy (Zero `!important` Wars, Sub-Pages Safe)

`destinations.html` and `things-to-do.html` load `styles.css` → `destinations.css` / `experiences.css` → `editorial.css`. To avoid breaking sub-pages while eliminating `!important` wars on the upgraded Home Page:

1. **Declare Cascade Layers in `css/styles.css` (Line 1):**
   ```css
   @layer tokens, base, legacy, editorial, homepage;
   ```
2. **Legacy Token Aliasing (Inside `@layer tokens`):** Keep all existing `--color-*` and `--ed-*` variable names mapped to `--cv-*` so `destinations.css`, `experiences.css`, and `cms-editor.css` stay intact:
   ```css
   :root {
     --color-black: var(--cv-emerald);
     --color-black-elevated: var(--cv-emerald-mid);
     --color-gold: var(--cv-gold);
     --color-gold-bright: var(--cv-gold-bright);
     --color-gold-deep: var(--cv-gold-deep);
     --color-ivory: var(--cv-ivory);
     --color-text: var(--cv-ink);
     --color-text-muted: var(--cv-ink-muted);
     --color-ocean: var(--cv-coastal-teal);
     --color-ocean-bright: var(--cv-gold); /* Retires #1AAAE8 globally */
     --color-ocean-deep: var(--cv-emerald-mid);
     --ed-emerald: var(--cv-emerald);
     --ed-parchment: var(--cv-parchment);
     --ed-ivory: var(--cv-ivory);
     --ed-gold: var(--cv-gold);
     --ed-gold-deep: var(--cv-gold-deep);
   }
   ```
3. **New Homepage Stylesheet (`css/homepage-v2.css`):** Load *after* `editorial.css` on `index.html` inside `@layer homepage { ... }`. Because `@layer homepage` outranks `@layer legacy` and `@layer editorial`, **zero `!important` declarations** are needed for new components (Mega-Menu, Wishlist Drawer, Wizard, Tour Finder, SVG Map, Monsoon Strip, Fleet Tabs, Guide Cards, Reviews, At-a-Glance, Sticky Mobile Bar).
4. **Remove Legacy `!important` Gradually:** In `editorial.css`, wrap existing overrides in `@layer editorial` (still wins over `@layer legacy` on `destinations.html` and `things-to-do.html` without needing `!important`).

---

### 1.3 Cyan Retirement Checklist (Exact File & Line Audit)

Frontend Dev must replace these exact legacy `#1AAAE8` / `#0088C7` / `#006699` instances:

| File | Line(s) | Current Legacy Value | Replacement Token / Value |
| :--- | :---: | :--- | :--- |
| `css/styles.css` | `36` | `--color-ocean-bright: #1AAAE8;` | Map to `var(--cv-gold)` (`#C89B3C`) or remove |
| `css/styles.css` | `130` | `.scroll-progress` cyan→gold gradient | `linear-gradient(90deg, var(--cv-gold-deep) 0%, var(--cv-gold) 55%, var(--cv-gold-bright) 100%)` |
| `css/styles.css` | `504, 1063` | Cyan→gold accent gradients | `linear-gradient(90deg, var(--cv-gold) 0%, var(--cv-gold-bright) 100%)` |
| `css/styles.css` | `1022, 3132` | `color: var(--color-ocean-bright);` | `var(--cv-gold-deep)` on light / `var(--cv-gold-bright)` on dark |
| `css/styles.css` | `3087, 3100` | Input focus & `.booking-status--success` cyan border | Focus: `var(--cv-gold)`; Success: `rgba(30, 95, 99, 0.22)` bg + `var(--cv-gold-bright)` border |
| `index.html` | `1137–1139` | Contact paper-plane SVG (`#0088C7`, `#1AAAE8`, `#006699`) | Dashed trail: `#8F6A1B` (`0.45`); Plane wing 1: `#C89B3C`; Plane fold: `#0F2C23` |
| `index.html` | `1151–1152` | `#goldFlourish` SVG gradient stops (`#1AAAE8`, `#0088C7`) | `#8F6A1B` → `#C89B3C` → `#DCB45A` |
| `index.html` | `1217, 1221, 1225` | Contact `.trust-strip` SVG `stroke="#0088C7"` | `stroke="#8F6A1B"` (Ceylon Dark Gold) |

---

### 1.4 Centralized `SITE_CONFIG` Hook & Refined Placeholder Slots

Create `js/site-config.js` (loaded before `js/main.js`) so the owner or Frontend Dev fills real credentials in **one single file** later — updating Header, Trust Strip, Wizard, Contact Cards, Booking Card, Sticky Mobile Bar, and Footer automatically:

```js
window.SITE_CONFIG = {
  brandName: "Ceylon Voyage Sri Lanka",
  contact: {
    phoneDisplay: "",          // e.g. "+94 77 123 4567" (empty = shows graceful placeholder slot)
    phoneHref: "",             // e.g. "+94771234567"
    whatsappNumber: "",        // digits only, e.g. "94771234567" (replaces legacy 821065858512!)
    whatsappDisplay: "",       // e.g. "+94 77 123 4567"
    email: "",                 // e.g. "hello@ceylonvoyage.com"
    address: "",               // e.g. "Colombo 03, Sri Lanka"
    responseSlaText: "Colombo Desk · Mon–Sun (UTC+5:30)"
  },
  credentials: {
    sltdaNumber: "",           // e.g. "SLTDA/SQA/TA/00000" (empty = "Licensed Local Operator")
    googleRating: "",          // e.g. "4.9" (empty = hides numeric claim, shows "Guest-Reviewed Private Tours")
    googleCount: "",           // e.g. "120"
    googleUrl: "",
    tripadvisorRating: "",     // e.g. "5.0"
    tripadvisorCount: "",
    tripadvisorUrl: ""
  },
  currency: {
    default: "USD",
    rates: { USD: 1, EUR: 0.92, GBP: 0.79, AUD: 1.54 },
    symbols: { USD: "$", EUR: "€", GBP: "£", AUD: "A$" }
  }
};
```

**Refined Visual Treatment When Fields Are Empty (No Raw `[Brackets]`, Zero Dead Links):**
- **Contact Cards (`#contact`) & Footer:**
  - When `whatsappNumber` is empty: Label reads `WhatsApp Direct`, Value reads `Direct Line Opening Soon` (styled in muted italic `--cv-ink-muted` with a subtle `2px` hairline pill `Use Online Planner`), and clicking the card smoothly scrolls to `#trip-planner` / `#book-now` with a non-intrusive toast: *"Our direct WhatsApp desk number is being finalized — submit your itinerary below for a fast reply."*
  - When `email` is empty: Value reads `Online Inquiry Desk Active` → smoothly scrolls to `#book-now` (never a broken `mailto:` to a fake address).
  - When `phoneDisplay` is empty: Value reads `Sri Lanka Desk · Callback Available` → scrolls to `#book-now`.
  - When `address` is empty: Value reads `Colombo, Sri Lanka` (clean city-level location, no raw brackets).
- **WhatsApp Buttons (Wizard Step 4, Booking Card, Sticky Mobile Bar, Desktop FAB):**
  - If `SITE_CONFIG.contact.whatsappNumber` is set: Opens `https://wa.me/${num}?text=${encodeURIComponent(summary)}` in a new tab.
  - If empty: Button stays clean, styled, and clickable; tapping copies the formatted trip summary to clipboard (with fallback) + opens `#book-now` pre-filled with the exact summary and displays an inline emerald confirmation banner (`Your trip plan is ready below — direct WhatsApp link activates once number is connected`).
- **SLTDA & Ratings Slots (Trust Strip, Reviews Header, Footer):**
  - When `sltdaNumber` is empty: Trust item shows `Licensed Local Operator` / `Private Sri Lanka Specialists` (reserving a `data-config="sltda"` slot that swaps to `SLTDA Registered · No. ...` once populated).
  - When `googleRating` / `tripadvisorRating` are empty: Render clean editorial trust chips (`Google Reviews · Link Pending` hidden or replaced by `Verified Guest Stories · Private Chauffeur-Guided`) so unverified star counts are never misrepresented as live verified scores until real links are inserted.

---

## 2. Page Rhythm & 11-Section Blueprint (Exact Order)

### 2.1 Section Sequence, Anchors, Surface Rhythm & Responsive Grids

All 11 sections follow the exact sequence approved in `docs/homepage-copy-deck.md`. Every anchor is verified against Header, Mega-Menu, and Footer links (zero dead `#` links).

| # | Section Name | HTML Anchor ID(s) | Surface / Background | Desktop (`1280px+`) Layout | Tablet (`768px–1279px`) | Mobile (`360px–767px`) |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Header, Mega-Menu & Wishlist Drawer** | `#site-header`, `#wishlist-drawer`, `#mobile-drawer` | Transparent over Hero → Solid `--cv-emerald` (`#0F2C23`) on scroll (`>48px`) | `78px` height · Logo left + 6 nav links center + Currency, `My Trip (n)`, `Plan Your Trip` right | `72px` height · Logo left + Currency, `My Trip (n)`, Hamburger right (`<1100px`) | `64px` height · Compact logo (`128px` wide) + Wishlist heart badge + Hamburger |
| **2** | **Hero + Quick-Planner Bar + 5-Item Trust Strip + Marquee** | `#home`, `#trust-strip` | Full-bleed Hero photo (`min-height: 92svh`, max `880px`) + Emerald scrim → `--cv-ivory` Trust Strip & Marquee | Centered/left-aligned editorial hero + bottom compact 3-field quick-planner bar (`max-width: 960px`); Trust Strip: 5 equal cols with `1px` vertical rules | Hero `min-height: 82svh`; Quick-planner 2×2 grid; Trust Strip: 3+2 wrap or horizontal scroll | Hero `min-height: 84svh`; Quick-planner stacked card (collapsible toggle or compact 3 fields + CTA); Trust Strip: horizontal snap-scroll cards (`220px` min) |
| **3** | **"How It Works" Process Strip** | `#how-it-works` | `--cv-parchment` (`#F3EFE6`) + `1px` top/bottom `--cv-rule` | 4-column horizontal timeline with `1px` gold connecting hairline between step circles `01–04` | 2×2 grid (hairline hidden, subtle card top borders) | Single-column vertical timeline with left `1px` gold connector rail |
| **4** | **4-Step Tailor-Made Trip Planner Wizard** | `#trip-planner` | `--cv-ivory` band containing an architectural `--cv-emerald` (`#0F2C23`) framed card (`border-radius: 6px`, `1px` `--cv-rule-gold`) | Centered `max-width: 1040px` dark emerald studio card · Top 4-step progress stepper · Step 1: 4+3 mood cards grid; Step 4: 2-col (`1.15fr 1fr`) preview + capture | Full container width · Mood cards 2–3 cols · Step 4 stacks cleanly | Padding `1.25rem` · Compact numbered stepper (`1/4` + label) · Mood cards 2-col compact tiles (`min-height: 92px`) · Full-width buttons |
| **5** | **Tour Finder (Round Tours) + Day Tours + Ramayana + Island Services** | `#tours` (`#round-tours` alias), `#day-tours`, `#ramayana-tours`, `#island-services` | **5A Round Tours:** `--cv-ivory` (with Sigiriya sketch + gliding steam train bottom divider)<br>**5B Day Tours:** `--cv-parchment` (with Kandy sketch + leopard/deer panorama)<br>**5C Ramayana:** `--cv-parchment-deep` (`#EFE9DD`, Ravana sketch + Ramayana panorama)<br>**5D Island Services:** `--cv-ivory` | **5A:** Sticky-feel filter bar + 3-col uniform card grid (`gap: 1.75rem`)<br>**5B:** 4-col calm `4:3` grid (no stagger offset)<br>**5C:** 4-col heritage portrait grid (`3:4`) with gold border<br>**5D:** 3-col equal architectural cards | **5A/5B/5C:** 2-col grid (`gap: 1.25rem`)<br>**5D:** 3-col compact or 2+1 | **All filter pills:** Single horizontal swipeable row with right fade mask<br>**5A/5B/5C/5D:** 1-col stacked (`gap: 1.25rem`) |
| **6** | **Interactive SVG Sri Lanka Regional Map** | `#explore-map` | `--cv-emerald` (`#0F2C23`) full-bleed dark editorial band | 2-column split (`1.05fr` custom SVG island map left · `0.95fr` elevated `--cv-ivory` / `--cv-white` region editorial card right) | 2-column (`1fr 1fr`) or stacked (`<900px`) | Stacked: Interactive SVG map (`max-width: 340px` centered) + 7 horizontal region quick-chips below map + Region info card underneath |
| **7** | **12-Month Dual-Monsoon Selector** | `#best-time` | `--cv-parchment` (`#F3EFE6`) | 12-column month strip (`Jan`–`Dec`) above a 2-column split detail card (`1.3fr` regional weather status matrix · `0.7fr` seasonal highlight + dynamic CTA) | 6×2 month grid + stacked detail card | Horizontal scrollable month pills (`scroll-snap-type: x mandatory`) + single-column detail card |
| **8** | **About + Trust Promises + Vehicle Fleet + Chauffeur-Guides** | `#about`, `#fleet`, `#guides` | `--cv-ivory` (`#FAF8F5`) | **8A About:** 2-col (`1fr 1.1fr`) preserving animated Mayura Raksha Peacock Mask left + story right<br>**8B Promises:** 3-col hairline cards<br>**8C Fleet:** 4 horizontal tabs + 2-col vehicle showcase card (`1.1fr` visual · `0.9fr` specs)<br>**8D Guides:** 3-col portrait cards | **8A:** 2-col tighter (`<900px` stacks)<br>**8B:** 3-col or 1-col<br>**8C:** 2×2 tabs + stacked showcase<br>**8D:** 2+1 or horizontal swipe | Stacked 1-col throughout; Fleet tabs as horizontal scrollable pill bar; Guides as 1-col vertical cards |
| **9** | **Traveler Reviews Carousel + Travel Journal** | `#reviews`, `#blog` | **9A Reviews:** `--cv-parchment` (`#F3EFE6`)<br>**9B Journal:** `--cv-ivory` (`#FAF8F5`) | **9A:** Rating summary bar + 3 visible review cards (or 2×2) + prev/next circular arrows<br>**9B:** Existing asymmetric `1.25fr 1fr` (1 large lead story left + 2 horizontal dispatches right) | **9A:** 2 visible review cards<br>**9B:** 1 lead + 2 stacked | **9A:** 1-card swipeable track (`scroll-snap`) + dots<br>**9B:** 1-col vertical editorial list with `1px` hairline dividers |
| **10** | **"Sri Lanka at a Glance" + 12-Question FAQ Accordion** | `#at-a-glance`, `#faq` | `--cv-parchment` (`#F3EFE6`) + `1px` top `--cv-rule` | **10A Glance:** 6-col compact spec cards (or 3×2)<br>**10B FAQ:** 2-col (`0.85fr` sticky left intro + CTA · `1.15fr` 12-item hairline accordion right) | **10A:** 3×2 grid<br>**10B:** Stacked intro + full-width accordion | **10A:** 2×3 compact tile grid (`gap: 0.75rem`)<br>**10B:** Stacked intro + full-width accordion (`48px+` row hit areas) |
| **11** | **Contact Strip + Final Inquiry Card + Sticky Mobile Bar + Footer** | `#contact`, `#book-now`, `#site-footer` | **11A Contact:** `--cv-ivory` with snorkel art left + gold paper-plane right<br>**11B Inquiry:** `--cv-ivory` wash + Dark Emerald glass card flanked by sea turtle & parrot art<br>**11C Footer:** `--cv-emerald` (`#0F2C23`) | **11A:** 4-col contact cards<br>**11B:** Centered `680px` dark emerald card with desktop wildlife flanks (`>1120px`)<br>**11C:** 4-col footer (`1.4fr 0.8fr 1fr 1.1fr`) + Route Guide input + payment badges | **11A:** 2×2 contact cards<br>**11B:** Centered card (flanks hidden `<1120px`)<br>**11C:** 2×2 footer grid | **11A:** 1-col stacked contact cards (snorkel art hidden)<br>**11B:** Full-width dark card (`1-col` form fields)<br>**11C:** 1-col footer + **`76px` bottom padding** to clear Sticky Mobile Bar |

### 2.2 Zero-Dead-Link Anchor & Filter Registry

Every legacy broken hash (`#budget-tours`, `#east-coast`, `#cultural-tours`, `#wildlife-tours`) is eliminated and replaced with working IDs or filter triggers (`data-filter-cat="..."` which scrolls smoothly to `#tours` and activates that category pill):

- `#home` → Hero
- `#how-it-works` → 4-Step Process Strip
- `#trip-planner` → 4-Step Tailor-Made Wizard
- `#tours` (plus `<span id="round-tours" class="anchor-alias"></span>`) → Filterable Tour Finder (`data-filter-cat="round|wildlife|honeymoon|east-coast|budget|ramayana"`)
- `#day-tours` → Private Day Tours
- `#ramayana-tours` → Ramayana Sacred Trail
- `#island-services` → Airport Transfers, Scenic Train, Maldives Twin-Centre
- `#explore-map` → Interactive SVG Sri Lanka Map
- `#best-time` → 12-Month Dual-Monsoon Guide
- `#about`, `#fleet`, `#guides` → About, Fleet & Chauffeur-Guides
- `#reviews` → Traveler Stories
- `#blog` → Ceylon Travel Journal
- `#at-a-glance`, `#faq` → Practical Essentials & 12 FAQs
- `#contact`, `#book-now` → Contact Strip & Final Inquiry Form
- External sub-pages: `destinations.html`, `things-to-do.html`

---

## 3. Interactive Component Specs & States

### 3.1 Streamlined Header, 2-Column `Tours ▾` Mega-Menu, Currency Switcher & `My Trip` Wishlist Drawer

**Header Anatomy (`#site-header`):**
- **Left:** Brand logo `assets/brand/ceylon-voyage-logo.webp` (`height: 44px` desktop, `36px` mobile, `width: auto`).
- **Center (`<nav>`):** Strictly **6 links**: `Destinations` · `Things to Do` · `Tours ▾` · `Tailor-Made` · `Best Time` · `About`.
  - Font: `0.84rem`, `font-weight: 500`, `letter-spacing: 0.02em`, color `#FAF8F5`.
  - Hover/Active: `2px` bottom gold underline (`--cv-gold-bright`) animating from left (`180ms`).
- **Right Utility Group (flex, `gap: 0.65rem`):**
  1. **Currency Switcher (`#currency-switcher`):** Compact button `USD ▾` (`min-height: 38px`, `border: 1px solid rgba(250,248,245,0.24)`, `border-radius: 3px`, `font-size: 0.75rem`, `font-weight: 600`, `tabular-nums`). Opens a `168px` dropdown menu (`USD ($)`, `EUR (€)`, `GBP (£)`, `AUD (A$)`) styled on `--cv-emerald-mid` with `1px` `--cv-rule-gold` border. Selection persists in `localStorage` (`cv_currency`) and re-renders all `[data-price-usd]` elements on the page immediately.
  2. **Wishlist Trigger (`#wishlist-open-btn`):** Heart SVG + label `My Trip` (desktop) + count pill `(0)` (`background: var(--cv-gold)`, `color: var(--cv-emerald-deep)`, `border-radius: 999px`, `min-width: 20px`). When count increases, play a subtle `scale(1 → 1.2 → 1)` `220ms` pulse.
  3. **Primary CTA (`Plan Your Trip`):** Solid `--cv-gold` (`#C89B3C`) fill, `--cv-emerald-deep` (`#091D17`) text, `min-height: 40px`, `padding: 0 1.15rem`, `border-radius: 3px`, `font-size: 0.72rem`, `letter-spacing: 0.14em`, `text-transform: uppercase`, `font-weight: 700`. Hover: `#DCB45A`. Links to `#trip-planner`.

**2-Column `Tours ▾` Mega-Menu:**
- **Dimensions:** `width: min(760px, calc(100vw - 2rem))`, positioned centered under the `Tours ▾` trigger (`top: calc(100% + 10px)`), `background: var(--cv-ivory)`, `border: 1px solid var(--cv-rule-gold)`, `border-radius: 4px`, `box-shadow: var(--cv-shadow-float)`, `padding: 1.5rem`.
- **Grid:** `grid-template-columns: 1.15fr 1fr; gap: 1.75rem;`.
- **Column 1 (`Curated Private Tours`):** 7 clean rows (title `0.9rem` SemiBold `--cv-emerald` + 1-line subtitle `0.78rem` `--cv-ink-muted`), hover background `--cv-parchment` with `3px` gold left accent bar + bottom link `Browse All Tours →`. Clicking any category closes the menu, scrolls to `#tours`, and activates that category pill.
- **Column 2 (`Island Services` + Featured Card):** 4 compact service links above a `1px` `--cv-rule` divider, followed by the **Featured Tour Mini-Card** (`4:3` thumbnail `assets/images/dest-galle.webp` on left `88px` + `MOST POPULAR` terracotta micro-tag + `10-Day Complete Island Discovery` + reactive price `From $1,190 pp` + `Explore Itinerary →`).
- **Behavior:** Opens on click (and gentle hover on desktop pointer devices with `140ms` close intent delay); closes on `Escape`, outside click, or route click. On mobile (`<1100px`), renders as a clean single-level accordion inside `#mobile-drawer` (retiring the old 2-level nested submenus).

**`My Trip` Slide-Over Wishlist Drawer (`#wishlist-drawer`):**
- **Container:** Fixed right slide-over (`width: min(420px, 100vw)` desktop; `height: 88svh` bottom-sheet on `<768px` with top drag handle bar), `background: var(--cv-ivory)`, dark backdrop `rgba(9, 29, 23, 0.56)`.
- **Persistence:** Shared `localStorage` key `cv_wishlist` (array of `{ id, type: 'tour'|'region'|'destination'|'experience', title, meta, image, priceUsd }`) so items saved from `destinations.html` and `things-to-do.html` also appear seamlessly.
- **States:**
  - *Empty:* Line-art heart emblem (`--cv-gold-deep`), copy deck empty prompt, and `Browse Signature Routes →` link.
  - *Populated:* Scrollable list of compact rows (`64×48px` thumbnail, category eyebrow, title, optional price, `×` remove button `44×44px` hit target).
  - *Sticky Footer:* Summary count (`3 stops saved`) + Primary CTA `Turn Shortlist into a Custom Quote` (prefills `#trip-planner` / `#book-now` notes) + Secondary WhatsApp button `Send Shortlist via WhatsApp` (via `SITE_CONFIG` handler).

---

### 3.2 Hero + Compact 3-Field Quick-Planner Bar + 5-Item Trust Strip + Marquee

- **Hero Canvas (`#home`):** Full-bleed cross-fading slides (`hero-sigiriya.webp`, `hero-ella.webp`, `hero-beach.webp`) with dark emerald vertical scrim (`rgba(9, 29, 23, 0.72)` top → `0.42` middle → `0.82` bottom).
- **Editorial Stack:** Eyebrow (`PRIVATE CHAUFFEUR-GUIDED JOURNEYS · SRI LANKA` in `--cv-gold-bright`), H1 (`--cv-text-hero`, italic `Your Rhythm.` in `--cv-gold-bright`), Subheadline (`max-width: 58ch`), Primary CTA (`Design My Custom Trip` — solid `--cv-gold`) + Secondary CTA (`Browse Curated Routes` — translucent emerald glass `border: 1px solid rgba(250,248,245,0.42)`), and single-line risk-reversal microcopy beneath (`0.8rem`, `rgba(250,248,245,0.82)`).
- **Compact 3-Field Quick-Planner Bar:** Positioned cleanly at the lower anchor of the hero (`background: rgba(15, 44, 35, 0.88)`, `backdrop-filter: blur(10px)`, `border: 1px solid rgba(200, 155, 60, 0.38)`, `border-radius: 4px`, `padding: 0.75rem 1rem`).
  - Desktop grid: `grid-template-columns: 1fr 0.85fr 0.85fr auto; gap: 0.75rem; align-items: end;`.
  - Fields: `Travel Style` (`select`), `Duration` (`select`), `Travel Month` (`select`), + `Build My Route →` solid gold button.
  - **Interaction:** Submitting pre-populates Steps 1 & 2 of `#trip-planner`, smoothly scrolls to `#trip-planner`, and advances the user directly to Step 2 or Step 3 with their choices visibly selected!
- **5-Item Trust Strip:** Flush architectural `--cv-ivory` band immediately below the hero wave/edge (`border-bottom: 1px solid var(--cv-rule)`). 5 equal items on desktop (`grid-template-columns: repeat(5, minmax(0, 1fr))`), each with a `36×36px` hairline square icon (`border: 1px solid var(--cv-rule-gold)`, `color: var(--cv-gold-deep)`), bold `0.86rem` title, and `0.76rem` muted subtext. Items 4 (SLTDA) and 5 (Rating) read from `SITE_CONFIG.credentials`.
- **Destination Marquee:** Keep existing smooth horizontal strip styled on `--cv-emerald` with `--cv-gold-bright` dot separators (pauses on hover and stops completely under `prefers-reduced-motion`).

---

### 3.3 "How It Works" — 4-Step Horizontal Process Strip (`#how-it-works`)

- **Surface:** `--cv-parchment` (`#F3EFE6`).
- **Header:** Centered Eyebrow + H2 (`From First Idea to *Airport Welcome*`) + concise 1-line intro.
- **Timeline Layout:**
  - Desktop: `grid-template-columns: repeat(4, 1fr); gap: 2rem;` with a continuous `1px` dashed/solid `--cv-rule-gold` line connecting the four `44×44px` circular step badges (`01`–`04`, `--cv-emerald` fill, `--cv-gold-bright` Playfair numerals, `tabular-nums`).
  - Each step shows: Step circle → Title (`1.08rem` Playfair SemiBold `--cv-emerald`) → 2-line description (`0.875rem` `--cv-ink-muted`).
  - Hover on a step card: subtle top border highlight (`--cv-gold`) and circle elevation; no heavy drop shadows.

---

### 3.4 4-Step Interactive "Tailor-Made Trip Planner" Wizard (`#trip-planner`)

**Visual Container:** Architectural Dark Emerald card (`background: var(--cv-emerald)`, `border: 1px solid var(--cv-rule-gold)`, `border-radius: 6px`, `box-shadow: var(--cv-shadow-dark)`, `padding: clamp(1.5rem, 4vw, 3rem)`).

**Top Stepper Bar:**
- 4 clickable progress pills (`1. Mood` · `2. Timing` · `3. Comfort` · `4. Your Route`) separated by `1px` `--cv-rule-inverse` connectors.
- **States:**
  - *Upcoming:* `rgba(250,248,245,0.45)` text, `1px` muted ring.
  - *Active:* `--cv-gold` filled number circle (`--cv-emerald-deep` numeral), `--cv-ivory` bold label.
  - *Completed:* `--cv-gold-bright` checkmark icon, clickable to jump back and edit.

**Step 1 — Mood Cards (Multi-Select):**
- 7 visual mood tiles (`Heritage & Culture`, `Wildlife & Safari`, `Honeymoon & Luxury`, `Beaches & Surfing`, `Hill Country & Tea`, `Ramayana Sacred Trail`, `Family Fun`).
- Desktop grid: `repeat(4, 1fr)` (4 top + 3 centered bottom via flex-wrap or 12-col CSS grid). Mobile: `repeat(2, 1fr)`.
- **Card Anatomy:** `background: var(--cv-emerald-mid)`, `border: 1px solid var(--cv-rule-inverse)`, `border-radius: 4px`, `padding: 1rem`, subtle line-icon (`22px` `--cv-gold-bright`), title (`0.95rem` SemiBold `--cv-ivory`), 1-line subtitle (`0.78rem` `--cv-ink-inverse-muted`), top-right selection checkbox indicator.
- **States:**
  - *Hover:* `border-color: rgba(200, 155, 60, 0.55)`, `translateY(-2px)`.
  - *Selected (`aria-pressed="true"`):* `border: 1.5px solid var(--cv-gold)`, `background: rgba(200, 155, 60, 0.14)`, solid gold checkmark circle top-right.
  - *Validation:* If user clicks `Next` with 0 moods selected, show polite inline hint (`Choose at least one travel mood to shape your route`).

**Step 2 — Duration, Pace & Month (With Live Dual-Monsoon Advice Badge):**
- **Duration Pills (Single-Select Radiogroup):** 4 pills (`3–5 Days`, `6–8 Days`, `9–12 Days`, `13+ Days`), `min-height: 44px`, `border-radius: 3px`. Active: `--cv-gold` fill + `--cv-emerald-deep` text.
- **Pace Pills (Single-Select Radiogroup):** `Relaxed`, `Balanced` (default pre-selected), `Explorer`.
- **Month Grid (`Jan`–`Dec` + `I’m Flexible`):** 6-col desktop / 4-col mobile compact buttons (`min-height: 44px`).
- **Live Dual-Monsoon Advice Callout (`aria-live="polite"`):**
  - Renders directly beneath the month grid in a tinted architectural strip (`border-left: 3px solid var(--cv-gold)`, `background: rgba(250, 248, 245, 0.06)`, `padding: 0.85rem 1rem`).
  - Dynamic region badge (`South & West Peak` in `--cv-coastal-teal` / `East Coast Peak` in `--cv-gold` / `Shoulder Flexibility` in `--cv-terracotta`) + exact seasonal guidance text from copy deck.

**Step 3 — Comfort Tier, Traveler Counters & Notes:**
- **4 Hotel Tier Cards (Single-Select):** 4-col desktop / 2-col tablet / 1-col mobile. Each card displays tier icon/stars, title (`Budget Boutique (3★)`, `Comfort Heritage (4★)`, `Luxury Villas & Bungalows (5★)`, `Chauffeur & Vehicle Only`), and 2-line description. Active state matches Step 1 gold border + tint.
- **Traveler Steppers:** Inline row for `Adults (12+)` (min `1`, default `2`) and `Children (Under 12)` (min `0`, default `0`) with `44×44px` `−` and `+` buttons (`tabular-nums` counter).
- **Optional Notes Input:** Full-width `textarea` (`2 rows`, `border-radius: 3px`, dark translucent background `rgba(9, 29, 23, 0.45)`, `1px` `--cv-rule-inverse`).

**Step 4 — Live Route Preview & Dual Handoff:**
- **2-Column Split (`1.15fr 0.85fr`):**
  - *Left (Ivory Summary Folio Card on dark emerald for high clarity):* `background: var(--cv-ivory)`, `color: var(--cv-ink)`, `border-radius: 4px`, `padding: 1.5rem`.
    - Header: `Recommended Route for Your [Duration] Trip`
    - Season Match Pill (`--cv-coastal-tint` bg + `--cv-coastal-teal` text)
    - Visual horizontal stop chips (`Sigiriya` → `Kandy` → `Nuwara Eliya` → `Ella` → `Yala` → `Mirissa`) connected by subtle gold arrows
    - **Currency-Reactive Indicative Estimate Box:** `From $1,190 pp` (`tabular-nums`, updates live if user toggles currency switcher) + 1-line inclusions footnote + *"Edit Choices"* link.
  - *Right (2-Field Fast Capture):* `Your Name` + `Email or WhatsApp Number` inputs + Primary WhatsApp CTA (`--cv-whatsapp`, `Send My Plan via WhatsApp`) + Secondary Email CTA (`--cv-gold`, `Email My Custom Quote`) + response SLA microcopy.
- **Navigation Footer (Steps 1–3):** `← Back` ghost button left + `Continue →` solid `--cv-gold` button right (`min-height: 46px`).

---

### 3.5 Filterable Tour Finder, Day Tours, Ramayana Trail & Upgraded Tour Detail Modal

**A. Filter Bar (`#tours`):**
- **Row 1 (Primary Category Pills):** `All Tours` (default) · `Signature Round Tours` · `Wildlife & Safari` · `Honeymoon & Luxury` · `East Coast (May–Sep)` · `Smart Value` · `Ramayana Trail`.
  - Default pill: `--cv-white` bg, `1px solid var(--cv-rule-strong)`, `--cv-emerald` text, `border-radius: 999px`, `min-height: 40px`, `padding: 0 1.05rem`.
  - Active (`aria-pressed="true"`): `--cv-emerald` bg, `--cv-gold-bright` text, `border-color: var(--cv-emerald)`.
  - Mobile (`<768px`): `display: flex; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none;` with right-edge gradient fade indicating horizontal scroll.
- **Row 2 (Compact Secondary Controls + Result Count):** Inline flex bar showing `Duration` dropdown (`Any`, `3–5 Days`, `6–8 Days`, `9–12+ Days`), `Best Season` dropdown (`All Year`, `Nov–Apr`, `May–Sep`), active currency indicator, and live result count (`Showing 10 private routes`, `aria-live="polite"`).
- **Empty Filter State:** Clean bordered parchment box (`No exact match for that combination`) with a single `Reset Filters` button + `Design a Custom Route Instead →` link to `#trip-planner`.

**B. Upgraded Tour Card Anatomy (Round Tours — 3-Col Desktop):**
- **Container:** `background: var(--cv-white)`, `border: 1px solid var(--cv-rule)`, `border-radius: 4px`, `overflow: hidden`, hover `transform: translateY(-3px)` + `box-shadow: var(--cv-shadow-card)`.
- **Media Frame (`aspect-ratio: 4 / 3`):**
  - Full-bleed photo with `transform: scale(1.04)` (`600ms`) on card hover.
  - **Top-Left Badge:** `BESTSELLER` (`background: var(--cv-terracotta)`, `#FFFFFF`, `2px` radius) or Duration badge (`background: rgba(15,44,35,0.9)`, `--cv-gold-bright` text, `1px solid rgba(200,155,60,0.5)`).
  - **Top-Right Wishlist Heart Button:** `44×44px` hit target (`36×36px` visual circle `background: rgba(15,44,35,0.68)`, `backdrop-filter: blur(4px)`). Default: white stroke heart. Saved (`aria-pressed="true"`): solid `--cv-terracotta` or `--cv-gold` filled heart.
- **Body (`padding: 1.25rem`):**
  - Mini Route String (`0.72rem`, uppercase, `letter-spacing: 0.08em`, `--cv-gold-deep`, single/two-line clamp): `Sigiriya • Kandy • Ella • Yala • Galle`
  - Title (`1.28rem`, Playfair SemiBold, `--cv-emerald`)
  - Evocative 2-line description (`0.875rem`, `--cv-ink-muted`)
  - Pace & Comfort meta chip (`0.75rem`, `--cv-parchment` bg, `--cv-ink` text, `2px` radius)
- **Footer (`border-top: 1px solid var(--cv-rule)`, `padding: 0.9rem 1.25rem`, flex space-between):**
  - Left: `From` micro-label + Currency-reactive price **`$1,190`** `/ pp` (`tabular-nums`, `1.12rem` bold `--cv-emerald`, `data-price-usd="1190"`).
  - Right: `Explore Itinerary →` text CTA (`--cv-gold-deep` bold, hover slides arrow `3px`).

**C. Visual Differentiation Across Tour Sub-Sections (Zero Repetition):**
- **Round Tours (`#tours`):** White elevated `4:3` cards on `--cv-ivory`, followed by the preserved **gliding vintage steam train** (`steam-train-wide.webp`) melting softly into the Parchment band.
- **Day Tours (`#day-tours`):** Warm `--cv-parchment` surface, Kandy sketch intro, 4-pill origin filter (`All`, `From Kandy`, `From Colombo`, `Highlands & South`), calm 4-col `4:3` photo-overlay editorial cards (no stagger drop, includes heart button + indicative `From $XX pp`), finished by the **leopard & spotted deer panorama** (`day-leopard-deer-panorama.webp`).
- **Ramayana Sacred Trail (`#ramayana-tours`):** Deep heritage `#EFE9DD` surface, Ravana sketch intro, 4-col `3:4` vertical museum-framed cards (`1px solid rgba(200,155,60,0.45)`, `2px` radius, heart button + indicative price), finished by the **Ramayana panorama** (`ramayana-panorama.webp`).
- **Island Logistics Strip (`#island-services`):** Clean 3-col `--cv-white` cards on `--cv-ivory` with `3px` top gold accent bar for Airport Transfers, Kandy–Ella Train Tickets, and Maldives Twin-Centre.

**D. Upgraded Tour Detail Modal (`#package-modal`):**
- **Desktop Layout:** Centered dialog (`max-width: 860px`, `max-height: 90svh`, flex column, `background: var(--cv-ivory)`, `border-radius: 4px`, `border: 1px solid var(--cv-rule-gold)`).
- **Mobile Layout (`<768px`):** Bottom-sheet (`width: 100vw`, `height: 92svh`, anchored bottom, `border-radius: 10px 10px 0 0` top edge only, top close button `44×44px`).
- **Modal Anatomy (Scrollable Body + Sticky Footer):**
  1. **Header Banner (`220px` height):** Hero photo + Emerald bottom scrim + Duration/Category badge + H3 Tour Title + Route String + Heart Save toggle + Close (`×`) button.
  2. **Key Stats Bar (4 compact cells on `--cv-parchment`):** `Duration` · `Indicative Price (tabular-nums)` · `Transport (Private AC)` · `Avg. Drive / Day`.
  3. **Primary Content Tabs (`role="tablist"`):**
     - **Tab 1: `Day-by-Day Itinerary`** — Expandable accordion (`Day 1` open by default). Each row shows Day badge (`Day 01`), Title, Drive Distance & Time chip (`~155 km · ~3.5 hrs`), description, and optional upgrade callout chip.
     - **Tab 2: `Included / Not Included`** — Clean 2-column comparison (or toggle pills on mobile): Green/Gold checkmarks (`✓`) for Included vs subtle muted dashes (`–`) for Not Included.
  4. **Sticky Bottom Quick-Quote Bar (`background: var(--cv-emerald)`, `padding: 0.9rem 1.25rem`):**
     - Left: Reactive price + microcopy (`Hold dates with no deposit · Adjust any stop`).
     - Right: `Customize on WhatsApp` (`--cv-whatsapp`) + `Request Exact Quote` (`--cv-gold`, pre-fills `#book-now` with exact tour title and closes modal).

---

### 3.6 Interactive SVG Sri Lanka Regional Map (`#explore-map`)

- **Section Band:** Deep Ceylon Emerald (`#0F2C23`) with subtle coastal bathymetry rings in `rgba(30, 95, 99, 0.22)` (`--cv-coastal-teal`).
- **Custom Inline SVG (`viewBox="0 0 420 560"`):**
  - Clean minimalist teardrop silhouette of Sri Lanka (`fill: #173E32`, `stroke: rgba(200, 155, 60, 0.55)`, `stroke-width: 1.5`) with subtle internal regional boundaries (`stroke: rgba(250, 248, 245, 0.14)`).
  - **7 Interactive Hub Pins (`<button>` overlay or accessible SVG `<g role="button" tabindex="0">`):**
    1. `Colombo & Negombo` (West coast, ~`x: 112, y: 358`)
    2. `Cultural Triangle` (North-central, ~`x: 205, y: 215`)
    3. `Kandy` (Central, ~`x: 192, y: 315`)
    4. `Hill Country (Ella / Nuwara Eliya)` (South-central highlands, ~`x: 222, y: 372`)
    5. `South Coast (Galle / Mirissa)` (South-west arc, ~`x: 175, y: 492`)
    6. `Wildlife South-East (Yala / Udawalawe)` (South-east, ~`x: 282, y: 445`)
    7. `East Coast (Trincomalee / Pasikudah / Arugam Bay)` (East arc, ~`x: 306, y: 245`)
  - **Pin Visual States:**
    - *Default:* `14px` `--cv-parchment` dot with `2px` `--cv-gold` ring + crisp pill label (`11px` SemiBold `--cv-ivory`, offset to avoid overlap).
    - *Hover / Focus:* Scales `1.2×`, fills `--cv-gold`, visible `2px` focus ring.
    - *Selected (`aria-pressed="true"`):* Solid `--cv-terracotta` (`#B85D3B`) core + soft pulsing `--cv-gold` halo ring (static ring under `prefers-reduced-motion`).
- **Editorial Region Info Panel (Right Column on Desktop; Card Below on Mobile):**
  - Default on page load: Pre-select **`Cultural Triangle`** (so the panel is immediately rich and inviting — never a dead empty void!).
  - Panel surface: `--cv-ivory`, `border-radius: 4px`, `border: 1px solid var(--cv-rule-gold)`, `padding: 1.75rem`.
  - Contents: Region thumbnail (`16:9` real asset from mapping table below), Region Eyebrow, H3 Region Name, short blurb, **2-column Meta Strip** (`Drive from CMB` + `Best Months` with icons), **Top 3 Highlights** hairline list, and Action Row: **`Add to My Trip`** (toggles to `Added to My Trip ✓` & syncs `cv_wishlist`) + **`See Tours Visiting Here →`** (filters `#tours`).
- **Mobile Ergonomics (`<768px`):** Include a horizontal scrollable row of the 7 region name chips directly under the SVG map so small-screen thumbs can switch hubs effortlessly even if they don't tap tiny pins.

---

### 3.7 12-Month Dual-Monsoon Selector (`#best-time`)

- **Month Strip (`role="tablist"`):** 12 equal buttons (`Jan`–`Dec`, `min-height: 48px`, `border-radius: 3px`) with a tiny `6px` status indicator dot beneath each month showing primary sunshine coast (`--cv-coastal-teal` for South/West Nov–Apr · `--cv-gold` for East Coast May–Sep · `--cv-terracotta` for Oct shoulder).
  - *Default Selected:* Current calendar month (or `Feb` fallback) highlighted in solid `--cv-emerald` with `--cv-gold-bright` text.
  - *Mobile:* Horizontal scrollable strip with snap alignment.
- **Region Weather Card (`role="tabpanel"`, `background: var(--cv-white)`, `border: 1px solid var(--cv-rule)`, `border-radius: 4px`, `padding: 1.75rem`):**
  - Top bar: Selected Month H3 (e.g., `August in Sri Lanka`) + Legend badges (`Dry & Ideal` in `--cv-coastal-teal` · `Good / Shoulder` in `--cv-gold-deep` · `Monsoon Coast` in muted slate `#6B7880`).
  - **4 Regional Status Rows:** *South & West Coast*, *East Coast*, *Cultural Triangle*, *Hill Country* — each displaying a crisp color-coded status pill and 1-line guidance.
  - **Seasonal Highlight Box:** Tinted `--cv-parchment` panel with calendar/star icon (e.g., *Peak "Elephant Gathering" & Esala Perahera*).
  - **Dynamic CTA Footer:** `See Best Tours for [Month] →` (scrolls to `#tours` and sets season filter to `Nov–Apr` or `May–Sep`) + `Ask a Local Planner About [Month]` (prefills `#trip-planner` with that month).

---

### 3.8 About + Trust Promises + Interactive Vehicle Fleet Tabs + Chauffeur-Guides (`#about`)

- **A. Brand Heritage Intro (`#about`):** Preserve the signature 2-column split with the animated **Mayura Raksha Peacock Mask** (`raksha-mask-gold.webp` + `raksha-mask-blink.webp`) and private travel assurance card on the left, paired with the upgraded copy on the right.
- **B. 3 Core Trust Promise Cards:** 3-col horizontal grid (`gap: 1.5rem`) on `--cv-white`, `border: 1px solid var(--cv-rule)`, `border-top: 3px solid var(--cv-gold)`, `padding: 1.5rem`:
  1. **Zero Forced Tourist-Shop Detours** *(shield-check icon in `--cv-terracotta` tint to draw immediate eye!)*
  2. **Transparent, All-Clear Pricing** *(receipt/scale icon in `--cv-gold-tint`)*
  3. **Licensed Local Chauffeur-Guides** *(compass/user icon in `--cv-coastal-tint`)*
- **C. Interactive Vehicle Fleet Showcase (`#fleet`):**
  - **4 Tabs (`role="tablist"`):** `Luxury Sedan (1–2)` · `Premium SUV (2–3)` · `KDH High-Roof Van (4–7)` · `Luxury Mini Coach (8–14)`.
  - Active tab: `--cv-emerald` background, `--cv-gold-bright` text, `border-radius: 3px`, `min-height: 44px`.
  - **Panel (`background: var(--cv-parchment)`, `border: 1px solid var(--cv-rule)`, `border-radius: 4px`, 2-col `1fr 1.1fr`):**
    - *Left Visual Frame (`aspect-ratio: 16/10`):* Styled vehicle blueprint/photo frame using `assets/images/service-transfers.webp` (for Sedan/SUV) or clean architectural vector silhouette overlay + model badge (`Toyota Prius / Axio` etc.) until owner supplies real fleet photos (clearly labeled `Representative Vehicle Category` — zero broken image boxes).
    - *Right Spec Grid:* Ideal Group chip, Luggage Capacity metric (`2 Large + 2 Cabin`), and 4 crisp icon-checked amenities (`Dual-Zone AC`, `Chilled Water`, `Phone Charging`, `Child Seat on Request`) + `Request This Vehicle →` link to `#trip-planner`.
- **D. Meet Your Chauffeur-Guides (`#guides`):**
  - 3-col grid (`gap: 1.5rem`). Each card (`--cv-white`, `border: 1px solid var(--cv-rule)`, `border-radius: 4px`, `padding: 1.5rem`).
  - **Refined Portrait Placeholder Spec (Until Real Team Photos Arrive):** Do **not** use generic grey avatars or stock faces. Render a `72×72px` architectural circular medallion (`background: var(--cv-emerald)`, `border: 2px solid var(--cv-gold)`, Playfair initials e.g. `RP`, `CS`, `SN` in `--cv-gold-bright`, plus a subtle geometric lotus/compass watermark) inside a `data-guide-photo` slot that cleanly swaps to `<img object-fit="cover">` once real portraits are supplied.
  - Card content: Name + Role/Badge + Experience & Languages meta row + Specialty pill + Italic first-person quote (`Playfair Display italic`, `border-left: 2px solid var(--cv-gold)`).
  - Include a subtle `data-sample-profile="true"` attribute so QA/owner can verify real team details before launch.

---

### 3.9 Traveler Reviews Carousel (`#reviews`), Travel Journal (`#blog`), At a Glance (`#at-a-glance`) & 12-Question FAQ (`#faq`)

- **A. Traveler Reviews Carousel (`#reviews`, on `--cv-parchment`):**
  - **Top Rating Summary Bar:** Horizontal card (`--cv-white`, `border: 1px solid var(--cv-rule-gold)`, `padding: 1rem 1.5rem`, flex space-between) housing Google Reviews slot, TripAdvisor slot, and SLTDA badge slot — all controlled by `SITE_CONFIG.credentials`.
  - **Review Cards (3-col desktop carousel / 1-col swipeable mobile):**
    - White card (`border: 1px solid var(--cv-rule)`, `border-radius: 4px`, `padding: 1.5rem`, flex column).
    - Header: 5 gold stars (`--cv-gold`), Traveler Type badge (`Couple`, `Family of 4`, `Honeymoon`, `Multi-Gen Family`), and country flag + name.
    - Quote Headline (`1.08rem` Playfair SemiBold `--cv-emerald`), full quote body (`0.9rem` `--cv-ink-muted`), and bottom route tag (`10-Day Complete Island Discovery` in `--cv-parchment`).
    - Controls: Circular prev/next arrows (`44×44px`, `border: 1px solid var(--cv-rule-strong)`) + subtle indicator dots.
- **B. Editorial Travel Journal (`#blog`, on `--cv-ivory`):**
  - Preserve `editorial.css` asymmetric `1.25fr 1fr` layout (1 large lead story left + 2 horizontal dispatches right).
  - Upgrade metadata: Add reading-time chip (`Cultural Guide · 4 min read`) above title, and add a secondary action inside each article modal (`Plan a Route Inspired by This Guide →` linking to `#trip-planner`).
- **C. "Sri Lanka at a Glance" 6-Card Strip (`#at-a-glance`, top of `--cv-parchment` essentials band):**
  - 6 compact architectural cards (`Currency`, `Power & Voltage`, `Time Zone`, `Visa / ETA`, `Calling & Data`, `Best Time to Visit`).
  - Card anatomy: `--cv-white`, `border: 1px solid var(--cv-rule)`, `border-radius: 4px`, `padding: 1.15rem`, `20px` `--cv-gold-deep` line icon, uppercase `10.5px` label, bold `0.98rem` `--cv-emerald` value (`tabular-nums`), and crisp 2-line helper note (`0.78rem` `--cv-ink-muted`).
- **D. 12-Question Practical FAQ Accordion (`#faq`):**
  - 2-col desktop split (`0.82fr` sticky left column `position: sticky; top: 104px;` with eyebrow, H2, concise reassurance, and `Ask a Specific Question →` gold CTA · `1.18fr` right column with 12 numbered hairline rows `01`–`12`).
  - **Accordion States:**
    - *Collapsed:* `border-bottom: 1px solid var(--cv-rule-strong)`, `padding: 1.15rem 0`, `min-height: 54px`, numeral in `--cv-gold-deep` (`tabular-nums`), question in `1.02rem` SemiBold `--cv-emerald`, `+` icon (`20px`).
    - *Expanded (`aria-expanded="true"`):* `+` smoothly rotates `45deg` into `×` (`color: var(--cv-terracotta)`), answer expands via CSS `grid-template-rows: 0fr → 1fr` (`260ms ease`) with `0.94rem` `--cv-ink-muted` body (`max-width: 60ch`).
    - Keep `01` open by default or allow single-open accordion mode to avoid excessive page height.

---

### 3.10 Contact Strip, Final Inquiry Card, Sticky Mobile Bottom Bar & Editorial Footer

- **A. Contact Strip (`#contact`):**
  - Retires all cyan SVGs (paper plane + flourish + trust icons updated to Gold/Emerald).
  - 4 contact cards (`Call Us`, `WhatsApp Direct`, `Email Us`, `Visit Our Desk`) dynamically populated via `SITE_CONFIG.contact` with zero raw brackets and `48px+` clickable areas.
- **B. Final Inquiry Card (`#book-now`):**
  - Preserve the framed Dark Emerald glass card (`booking-glass-card--framed`, `border-radius: 6px`, `border: 1px solid var(--cv-rule-gold)`) with `hero-ella.webp` backdrop and sea turtle / tropical parrot desktop flanks (`display: none` below `1120px`).
  - Upgrade fields to match copy deck (including optional `Trip Notes` textarea), replace cyan focus/success borders with `--cv-gold` / `--cv-coastal-teal`, and show clear inline error messages (`--cv-error-inverse`) + risk-reversal microcopy beneath `Get My Free Custom Itinerary` (`--cv-gold`) and `Chat with a Local Planner` (`--cv-whatsapp`).
- **C. Sticky Mobile Bottom Bar (`<768px` Only):**
  - Fixed bottom bar (`position: fixed; inset: auto 0 0 0; z-index: var(--cv-z-sticky-bar); background: var(--cv-emerald); border-top: 1px solid var(--cv-rule-gold); padding: 0.6rem 0.85rem calc(0.6rem + env(safe-area-inset-bottom));`).
  - Layout: `display: grid; grid-template-columns: 1fr 1fr; gap: 0.65rem;`.
    - Left button: `WhatsApp Chat` (`--cv-whatsapp`, `#FFFFFF`, `min-height: 46px`, `border-radius: 3px`).
    - Right button: `Plan My Trip` (`--cv-gold`, `--cv-emerald-deep`, `min-height: 46px`, `border-radius: 3px`).
  - **Visibility Logic:** Appears via `IntersectionObserver` once user scrolls past `#home` hero, and slides smoothly down (`translateY(100%)`) when `#book-now` or `#trip-planner` submit bar is in view (or when any modal/drawer is open). Hide desktop `.whatsapp-fab` below `768px` so there are zero overlapping floating elements!
- **D. Editorial Footer (`#site-footer`):**
  - Surface: `--cv-emerald` (`#0F2C23`), top border `1px solid rgba(200, 155, 60, 0.28)`.
  - 4-column desktop grid (`1.4fr 0.85fr 1fr 1.1fr`, `gap: 2.5rem`):
    1. Brand Logo + short blurb + **Free 10-Day Route Guide** inline email form (`input` + `Send Guide →` gold button + instant confirmation state) + social icon buttons.
    2. `Explore` (6 verified links).
    3. `Private Tours` (8 verified links/filter triggers — zero broken hashes).
    4. `Contact & Credentials` (populated cleanly via `SITE_CONFIG`, including SLTDA slot).
  - Bottom floor: Payment badges (`Visa`, `Mastercard`, `Bank Transfer`, `2px` radius) + copyright bar.

---

## 4. Existing Asset Mapping & Accessibility Guardrails

### 4.1 Real Asset Mapping (`H:\web developments\travel agent\assets/`)

Every existing brand asset, cultural sketch, panorama, and photograph is intentionally mapped so zero broken paths occur:

| Section / Slot | Mapped Local Asset Path | Usage & Aspect Ratio |
| :--- | :--- | :--- |
| **Header / Footer / Cert Logo** | `assets/brand/ceylon-voyage-logo.webp` (`ceylon-voyage-logo.png` favicon) | Preserved brand mark |
| **Hero Slideshow (3 Slides)** | `assets/images/hero-sigiriya.webp`, `assets/images/hero-ella.webp`, `assets/images/hero-beach.webp` | Full-bleed `16:9` cover (`fetchpriority="high"` on slide 1 only) |
| **Mega-Menu Featured Card** | `assets/images/dest-galle.webp` | `4:3` thumbnail (`88×66px`) |
| **Round Tours Intro Sketch & Train** | `assets/images/sigiriya-sketch.webp`, `assets/images/steam-train-wide.webp` | Cultural accent + bottom divider transition |
| **Round Tour Cards (10 Cards)** | `round-grand`: `dest-galle.webp`<br>`round-cultural`: `hero-sigiriya.webp`<br>`round-wildlife`: `service-wildlife.webp`<br>`budget-5day`: `dest-nuwara-eliya.webp`<br>`budget-4day`: `service-private-tours.webp`<br>`budget-6day`: `dest-mirissa.webp`<br>`east-trinco`: `dest-trincomalee.webp`<br>`east-arugam`: `service-beach.webp`<br>`east-pasikudah`: `hero-beach.webp`<br>`honeymoon`: `service-hotels.webp` | Uniform `4:3` (`object-fit: cover`, `loading="lazy"`) |
| **Day Tours Sketch & Panorama** | `assets/images/kandy-sketch.webp`, `assets/images/day-leopard-deer-panorama.webp` | Preserved cultural & wildlife dividers |
| **Day Tour Cards (8 Cards)** | `day-kandy`: `dest-kandy.webp` · `day-nuwara`: `dest-nuwara-eliya.webp` · `day-pinnawala`: `dest-yala.webp` · `day-sigiriya`: `hero-sigiriya.webp` · `day-ella`: `hero-ella.webp` · `day-galle`: `dest-galle.webp` · `day-colombo`: `service-transfers.webp` · `day-yala`: `service-wildlife.webp` | Calm `4:3` grid (`loading="lazy"`) |
| **Ramayana Sketch, Cards & Panorama** | `assets/images/ravana-sketch.webp`, `assets/images/ramayana-panorama.webp`<br>Cards: `dest-kandy.webp`, `service-adventure.webp`, `hero-sigiriya.webp`, `dest-nuwara-eliya.webp` (or `ramayana-hanuman.webp` / `ramayana-ravana.webp` for modal headers) | `3:4` museum-framed cards |
| **Island Logistics Strip (3 Cards)** | Airport Transfers: `service-transfers.webp`<br>Scenic Train: `sri-lanka-train.webp` (or `hero-ella.webp`)<br>Maldives Twin-Centre: `dest-mirissa.webp` | `16:9` subtle top thumbnail strip or icon-led card |
| **Interactive SVG Map Panels (7 Hubs)** | Colombo/Negombo: `service-transfers.webp` · Cultural Triangle: `hero-sigiriya.webp` · Kandy: `dest-kandy.webp` · Hill Country: `hero-ella.webp` · South Coast: `dest-galle.webp` · Wildlife South-East: `dest-yala.webp` · East Coast: `dest-trincomalee.webp` | `16:9` editorial preview inside info panel |
| **About Section Animated Mask** | `assets/images/raksha-mask-gold.webp` + `assets/images/raksha-mask-blink.webp` | Preserved interactive Mayura Raksha Peacock Mask |
| **Travel Journal (3 Articles)** | `assets/images/exp-culture.webp`, `assets/images/service-wildlife.webp`, `assets/images/dest-trincomalee.webp` | Asymmetric `1+2` editorial grid (`4:3`) |
| **Contact & Booking Flank Art** | `assets/images/contact-snorkel.webp`, `assets/images/hero-ella.webp`, `assets/images/booking-turtles.webp`, `assets/images/booking-parrot.webp` | Preserved decorative flanks (`aria-hidden="true"`, hidden on mobile) |

**Future Photography Slots (Styled Fallbacks Ready on Day 1):**
- **Chauffeur-Guide Portraits (3):** Use the Emerald + Gold Playfair monogram medallion (`RP`, `CS`, `SN`) until Image Editor / owner supplies real guide headshots (`assets/images/guide-*.webp`).
- **Vehicle Fleet Photos (4):** Use `assets/images/service-transfers.webp` for Sedan + crisp SVG vehicle-class schematics on Parchment until real fleet photos (`assets/images/fleet-sedan.webp`, `fleet-suv.webp`, `fleet-kdh.webp`, `fleet-coach.webp`) are added.
- **Guest Review Trip Photos (Optional):** Cards are designed text-first with country flag + route badge so they look complete without guest photos, and cleanly accept an optional `48×48px` avatar thumbnail later.

---

### 4.2 WCAG AA Contrast Verification Matrix

| Foreground | Background | Ratio | Compliance & Rule |
| :--- | :--- | :---: | :--- |
| `#0F2C23` (Emerald) | `#FAF8F5` (Ivory) | **14.8 : 1** | AAA — H1–H3, nav, primary light-surface ink |
| `#1B262C` (Ink) | `#FAF8F5` (Ivory) | **14.6 : 1** | AAA — Body copy |
| `#526068` (Ink Muted) | `#FAF8F5` / `#F3EFE6` | **6.1 : 1 / 5.7 : 1** | AA+ — Descriptions, captions, metadata |
| `#8F6A1B` (Dark Gold) | `#FAF8F5` (Ivory) | **4.8 : 1** | **AA** — Mandatory for eyebrows, italic H2 accents & text CTAs on light *(NEVER use `#C89B3C` for small text on Ivory/White)* |
| `#091D17` (Emerald Deep) | `#C89B3C` (Gold CTA) | **6.9 : 1** | AA+/AAA — All primary gold CTA buttons |
| `#DCB45A` (Bright Gold) | `#0F2C23` (Emerald) | **8.4 : 1** | AAA — Eyebrows, italic hero/dark accents, badges on dark |
| `#FAF8F5` (Ivory) | `#0F2C23` (Emerald) | **14.8 : 1** | AAA — Dark bands, header, wizard, footer |
| `#FFFFFF` (White) | `#B85D3B` (Terracotta) | **4.6 : 1** | AA — `BESTSELLER` badges & active map pins |
| `#FFFFFF` (White) | `#1E8E4A` (WhatsApp) | **4.3 : 1** (large bold `>=14px` bold passes AA `3:1`; use `#16793D` if rendering `<14px` regular text for strict `5.3:1` AA) | Set WhatsApp button font `>= 0.875rem` Bold (`700`) or darken bg to `#16793D` for universal AA |
| `#1E5F63` (Coastal Teal) | `#FAF8F5` (Ivory) | **6.9 : 1** | AA+ — Monsoon "Dry & Ideal" badges & coastal text |

---

### 4.3 Keyboard, Focus, Touch & ARIA Guardrails

1. **Focus Visibility:** Global `:focus-visible { outline: 2px solid var(--cv-gold); outline-offset: 3px; }` on light surfaces and `outline-color: var(--cv-gold-bright)` on dark Emerald surfaces. Never remove outlines without an equal high-contrast replacement.
2. **Minimum Touch Target:** Every interactive control (nav links, heart icons, filter pills, map pins, month tabs, stepper `+`/`−`, FAQ buttons, modal close `×`, mobile sticky CTAs) must be at least **`44px × 44px`**.
3. **Modal & Drawer Focus Management:** Opening `#package-modal`, `#wishlist-drawer`, or `#mobile-drawer` must set `aria-hidden="false"`, lock body scroll (`body.no-scroll`), move focus to the container/close button, trap `Tab` / `Shift+Tab` inside, close on `Escape` or backdrop click, and return focus to the triggering element on close.
4. **Live Regions & Interactive Semantics:**
   - Mega-Menu & Currency Dropdown: `aria-expanded`, `aria-haspopup="true"`, `aria-controls`, ArrowDown/Up + `Escape` close.
   - Tour Filters & Mood Cards & Wishlist Hearts: `aria-pressed="true|false"` + `aria-live="polite"` result count.
   - Fleet Tabs, Monsoon Months, Modal Itinerary/Inclusions Tabs: `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`, Left/Right arrow switching.
   - Interactive Map Pins: Keyboard-focusable `<button>` or `<g role="button" tabindex="0">` with `aria-label="Explore Cultural Triangle"`, `Enter`/`Space` activation, and `aria-live="polite"` on the region info panel.

---

### 4.4 `prefers-reduced-motion` Guardrails

Include one unified reduced-motion block in `css/homepage-v2.css`:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .marquee-track,
  .hero-slide img,
  .about-mask-float,
  .about-mask-blink,
  .train-motion-track,
  .turtle-bubble,
  .map-pin--active::after {
    animation: none !important;
    transform: none !important;
  }
}
```

---

## 5. Frontend Dev Implementation Handoff Checklist

1. Create `js/site-config.js` first (wiring `SITE_CONFIG` to all WhatsApp, Phone, Email, Address, SLTDA, Rating, and Currency slots; remove hardcoded `821065858512` from `js/main.js`).
2. Add `@layer` structure and `--cv-*` tokens with legacy `--color-*` / `--ed-*` aliases; execute the Cyan Retirement Checklist (Section 1.3) and verify `destinations.html` and `things-to-do.html` render identically.
3. Build `css/homepage-v2.css` and update `index.html` strictly following the 11-section blueprint, exact IDs, and approved copy in `docs/homepage-copy-deck.md`.
4. Verify mobile (`360px`), tablet (`768px`), and desktop (`1280px+`) layouts, zero horizontal overflow, `44px` tap targets, keyboard tabbing, and `prefers-reduced-motion` before handoff to QA Tester.
