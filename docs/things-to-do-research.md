# Ceylon Voyage Sri Lanka — Things to Do Page & 22-Experience Sublinks Research Report + Fact Matrix

**Prepared by:** Web Researcher  
**Date:** December 22, 2026  
**Project Folder:** `H:\web developments\travel agent`  
**Target Files Audited:** `things-to-do.html`, `js/experiences.js`, `css/experiences.css`, `js/destinations.js`, `js/site-config.js`, `docs/homepage-copy-deck.md`  
**Primary Audience:** Copywriter (upstream content brief), UI/UX Designer, Frontend Dev, SEO Specialist, CEO  
**Status:** Research & Fact Matrix Complete (no code files modified)

---

## Executive Summary

`things-to-do.html` currently uses a visual shell and 22-item taxonomy mirrored from official Sri Lanka Tourism (`srilanka.travel`), with all 22 cards stored in `js/experiences.js` and opened via a minimal quick-view modal (`#exp-modal`). While all 22 image assets exist locally (`assets/images/what-to-do/*.webp`), the page suffers from **severe SEO/metadata count mismatches (10 vs. 22)**, **ultra-thin 4–9 word card descriptions**, **no shareable sublinks or deep editorial detail views**, **several inaccurate monsoon/seasonal windows**, and **overlapping commercial categories** (such as *Shopping* / *Tourist Shops* / *Buy Gemstone* and *Dining* / *Eating Places*) that risk feeling generic or tourist-trap-adjacent unless reframed through Ceylon Voyage’s quiet-luxury, zero-commission-detour brand voice.

This report delivers:
1. A line-accurate **audit of `things-to-do.html` and `js/experiences.js`**.
2. **Global & Sri Lanka benchmark takeaways** (`srilanka.travel`, Red Dot Tours, Abercrombie & Kent / Scott Dunn, Intrepid Travel / GetYourGuide).
3. A complete **Page & Rich Sublink Architecture Blueprint** (`#experience/<id>` deep-link detail view or dedicated sub-view).
4. A **verified, fact-checked 22-Experience Matrix** covering every item in `js/experiences.js`, mapped directly to existing destination IDs in `js/destinations.js`.
5. **Copywriter Handoff Notes** covering SEO keywords, category differentiation, ethical trust hooks, and brand voice guardrails.

---

## 1. Current `things-to-do.html` & `js/experiences.js` Audit

### 1.1 Inventory Summary (22 Items Confirmed)
- **Hero Stats Pill (`things-to-do.html` lines 318–331):** `22 Experiences · 2 Collections · 5 Themes`
- **Collections (`section` field in `js/experiences.js`):**
  1. **Top Experiences (`section: 'experience'`, `isSignature: true`) — 3 items:** `sun-and-beach`, `sri-lankan-heritage`, `adventure-and-sports`
  2. **Activities (`section: 'experience'`, `!isSignature`) — 12 items:** `things-to-see`, `pilgrimage`, `ayurveda`, `spa-and-wellness`, `eco-tourism`, `shopping`, `night-life`, `buy-gemstone`, `dining`, `tourist-shops`, `spice-gardens`, `eating-places`
  3. **Suggested Itineraries (`section: 'itinerary'`) — 7 items:** `suggested-itineraries`, `untamed-sri-lanka`, `heritage-sri-lanka`, `pristine-sri-lanka`, `rejuvenating-sri-lanka`, `romantic-sri-lanka`, `northern-sri-lanka`
- **5 Filter Themes (`CATEGORY_LABELS`):** `nature` (*Nature & Wildlife*), `culture` (*Culture*), `beaches` (*Beaches*), `adventure` (*Adventure*), `wellness` (*Wellness*), plus `all` (*All Experiences*).
- **Local Assets Check:** All 22 matching `.webp` images exist in `assets/images/what-to-do/` (56 KB – 642 KB).

### 1.2 Critical Metadata, Content & UX Gaps Found

| Audit Area | Current State in `things-to-do.html` / `js/experiences.js` | Impact & Required Fix |
| :--- | :--- | :--- |
| **Meta & JSON-LD Count Mismatch (10 vs. 22)** | `<meta name="description">`, `twitter:description`, and `CollectionPage` JSON-LD (lines 7–31) all still say **"10 signature experiences across 10 destinations"** (naming Bentota, Dambulla, Ella, Galle, Horton Plains, Kandy, Nuwara Eliya, Polonnaruwa, Sigiriya, Wilpattu), contradicting the hero's **22 Experiences**. | Hurts SEO accuracy and rich-snippet trust. Update meta tags & JSON-LD to reflect 22 curated experiences/itineraries island-wide and add `ItemList` + `FAQPage` schema. |
| **Zero Sublinks / Deep-Linkable Detail Views** | `js/experiences.js` line 2 explicitly notes `(srilanka.travel style, no sub-links)`. Clicking any card opens `#exp-modal` with no URL hash/route update (`#experience/<id>`), no shareable link, and no crawlable HTML detail content. | Users cannot share or bookmark an experience, and search engines only see an empty `<div id="wtd-app"></div>`. Implement hash-routable/expandable rich sublink views (`#experience/<id>`) or static sub-views with full editorial depth. |
| **Ultra-Thin Copy & Redundant Modal Text** | Card descriptions are 4–9 words (e.g., `"Iconic landmarks and hidden gems."`, `"Tourist friendly local eateries."`, `"Markets, malls and local treasures."`). Opening `#exp-modal` repeats the exact same sentence verbatim, uses a generic hardcoded tagline (`"Curated Experience"` or `"Suggested Route"`), and shows only 3 brief bullets. | Zero storytelling, zero conversion persuasion, and weak semantic SEO. Every item needs an evocative 80–120 word editorial overview, top locations, seasonal nuance, pace/suitability, insider tip, private inclusions, and paired destinations. |
| **Seasonal / Monsoon Inaccuracies** | • `adventure-and-sports` lists `December to April` (omits May–Oct Arugam Bay surf, May–Oct Kalpitiya kitesurfing, May–Dec Kitulgala peak rafting).<br>• `sri-lankan-heritage` & `heritage-sri-lanka` list `January to April` (omits May–Sep peak dry Cultural Triangle & Kudumbigala season).<br>• `eco-tourism` lists `December to April` (omits Jul–Oct Minneriya Elephant Gathering & May–Sep Knuckles/East Coast).<br>• `rejuvenating-sri-lanka` says `Year-round` without explaining southwest monsoon Ayurveda vs. sunny beach timing in Beruwala. | Misleads international travelers booking summer (May–Sep) holidays. Replace flat ranges with accurate dual-monsoon guidance. |
| **Missing Card Metadata Consistency** | Only 3 of 7 itineraries have a `days` badge (`untamed-sri-lanka`, `heritage-sri-lanka`, `pristine-sri-lanka`); `rejuvenating-sri-lanka`, `romantic-sri-lanka`, `northern-sri-lanka`, and `suggested-itineraries` lack `days` badges on cards. | Visual inconsistency in the Itineraries grid. Populate `days` badges cleanly across all 7 itinerary cards. |
| **Overlapping `srilanka.travel` Categories** | Three retail items (`shopping`, `tourist-shops`, `buy-gemstone`), two food items (`dining`, `eating-places`), two wellness items (`ayurveda`, `spa-and-wellness`), and a meta-card (`suggested-itineraries`) inside the Itineraries tab. | Without clear editorial positioning, sublinks will sound repetitive or tourist-trappy. Copywriter must give each item a sharp, distinct niche (see Section 5.3). |
| **Weak Conversion & Navigation Parity** | • Modal CTA (`#exp-modal-plan`) links blindly to `index.html#book-now` without pre-selecting the experience (`?experience=<id>`).<br>• Header still uses the old bloated multi-level dropdown nav instead of the streamlined 6-link nav in `homepage-copy-deck.md`.<br>• Mobile drawer & footer still display raw bracketed placeholders (`[+94 XX XXX XXXX]`, `[info@ceylonvoyage.com]`, `[Your Street Address, City, Sri Lanka]`) and `things-to-do.html` does **not** load `js/site-config.js`. | Breaks brand consistency and creates dead-end booking friction. Align nav/footer with `SITE_CONFIG`, pre-fill trip planner/WhatsApp with the viewed experience, and add cross-links to `destinations.html`. |
| **Cross-Link Inventory Gap (`destinations.js`)** | `js/destinations.js` contains **38 destinations**, but several major hubs referenced in `experiences.js` (`Mirissa`, `Udawalawe`, `Haputale`, `Kudumbigala`, `Kataragama`, `Kumana`) do **not** yet have entries in `js/destinations.js`. | Copywriter & Frontend Dev must only hyperlink to verified `destinations.js` IDs (flagged in Section 4) and note missing hubs as regional mentions until added to `destinations.js`. |

---

## 2. Benchmark Research: Global & Sri Lanka Experience-Page Best Practices

*(Bounded research conducted Dec 22, 2026 across 4 leading Sri Lanka & global benchmarks.)*

| Benchmark | Core Strengths to Adopt | Weaknesses to Avoid |
| :--- | :--- | :--- |
| **`srilanka.travel` (Official Sri Lanka Tourism — What To Do)** | Strong breadth covering all island facets (Sun & Beach, Heritage, Adventure, Pilgrimage, Ayurveda, Gems, Spice Gardens, Thematic Itineraries like *Untamed*, *Heritage*, *Pristine*, *Rejuvenating*, *Romantic*, *Northern*). | Directory-style copy lacks storytelling, mixes government directory categories (*Tourist Shops*, *Eating Places*) with editorial themes, and has zero private-trip planning conversion path. |
| **Red Dot Tours (Sri Lanka Bespoke Specialist)** | High-trust insider positioning; frames experiences as named story-driven moments (e.g., *“Snack and Sip Like a Sailor”* in Colombo) paired directly with private chauffeur-guided routes, realistic drive pacing, and traveler styles (couples, families, wildlife). | Less instant visual filtering for first-time browsers comparing quick activities at a glance. |
| **Abercrombie & Kent / Scott Dunn (Global Quiet-Luxury Benchmarks)** | Treats “Things to Do” as curated pillars embedded into bespoke journeys rather than commodity tickets. Uses qualitative lifestyle filters (**Travel Style, Pacing/Group Type, Ecosystem/Region**), emphasizes private expert access (archaeologists, wildlife trackers, tea planters), and links experiences to boutique stays. | Can feel overly formal or opaque on practical durations/seasons if not paired with clear scannable metadata. |
| **Intrepid Travel & GetYourGuide (Activity & Discovery Benchmarks)** | Best-in-class scannability: clear **duration badges**, **physical pace/activity ratings**, **best-season tags**, **"Trips that include this experience"** cross-links, practical FAQs (safety, trains, dress codes), and frictionless inquiry/booking CTAs. | Transactional ticket-marketplace vibe clashes with Ceylon Voyage’s private bespoke brand if prices/star-badges overwhelm editorial calm. |

### Strategic Takeaway for Ceylon Voyage Sri Lanka
Combine **Red Dot Tours + Abercrombie & Kent editorial curation** (quiet-luxury storytelling, private chauffeur-guide authority, zero forced shop detours, bespoke route pairing) with **Intrepid / GetYourGuide practical clarity** (scannable duration, dual-monsoon seasonality, physical pace badges, insider local tips, and one-tap route inclusion).

---

## 3. Recommended Page & Sublink Content Architecture

### 3.1 Main `things-to-do.html` Page Flow
1. **Hero Banner (Upgraded):**
   - Breadcrumb: `Home / Things to Do`
   - H1: `Things to Do in *Sri Lanka*` (Playfair italic accent)
   - Subtitle: Evocative 1-line positioning emphasizing private local planning across 22 curated experiences & thematic routes.
   - Stats Pill: `22 Experiences & Routes · 2 Collections · 5 Themes` (synced accurately with updated meta description & JSON-LD).
2. **Editorial Intro & Private-Travel Promise Strip (New — Compact):**
   - 2–3 sentence editorial opener explaining how Ceylon Voyage weaves activities into a single seamless private route (not rushed group bus stops).
   - 3 micro-trust pills: **100% Private Pacing** · **Zero Forced Shop Detours** · **Ethical Wildlife & Licensed Local Guides**.
3. **Top Experiences Spotlight (3 Signature Cards):**
   - `Sun & Beach`, `Sri Lankan Heritage`, `Adventure & Sports` — upgraded with evocative 1-sentence summaries, region hints, and `"Explore Experience →"` cues.
4. **Filterable Collections & Themes Explorer (`Activities` [12] / `Itineraries` [7]):**
   - Preserve the 2 collection tabs (`Activities` | `Itineraries`) and 5 theme filter pills (`All`, `Nature & Wildlife`, `Culture`, `Beaches`, `Adventure`, `Wellness`).
   - Upgrade every card with: Category label, Days/Duration pill (consistent across all 22 items), upgraded 1–2 line editorial teaser, and `"View Full Guide →"` deep-link cue (`#experience/<id>`).
5. **Seasonal Experience Finder Strip (New — Compact Dual-Monsoon Bridge):**
   - Interactive 2-season toggle (`Nov – Apr · South, West & Highlands` vs. `May – Sep · East Coast, Cultural Triangle & The Gathering` + `Oct Shoulder`) showing which of the 22 experiences shine right now, directly addressing Sri Lanka’s #1 traveler planning anxiety.
6. **Featured Experience-to-Route Combos (New — Cross-Sell Bridge):**
   - 3 concise curated pairings bridging browsing to booking (e.g., *Heritage + Tea Country + Wildlife* → links to `index.html#round-tours` & `#trip-planner`).
7. **Things to Do Practical FAQ (New — 6 Questions + `FAQPage` Schema):**
   - *Can I combine multiple experiences into one private tour?*
   - *How do you keep wildlife safaris and elephant encounters ethical?*
   - *Will my driver take me to commission-based spice gardens or gem shops?*
   - *Which experiences work best during Sri Lanka’s monsoon months (May–September)?*
   - *Can Ceylon Voyage book the Kandy–Ella scenic train alongside these activities?*
   - *Are these experiences suitable for families with young children or older travelers?*
8. **Tailor-Made CTA Banner & Unified Footer:**
   - Aligned with `docs/homepage-copy-deck.md` and `js/site-config.js` (zero raw `[+94 XX...]` placeholders).

---

### 3.2 Rich Sublink / Detail Content Blueprint (For All 22 Experiences)

Whether rendered as a **hash-routable editorial full-drawer / detail sub-view (`things-to-do.html#experience/<id>`)** or standalone subpages, **every single one of the 22 items** should share this standardized 9-block content schema so Copywriter can write cleanly and Frontend Dev can populate `js/experiences.js` without layout drift:

| Block # | Content Slot | Copywriter Spec & Word Target |
| :--- | :--- | :--- |
| **1** | **Header & Positioning** | Breadcrumb (`Things to Do / [Collection] / [Title]`), Category pills, Experience Title, **Custom Evocative Tagline** (8–12 words, replacing `"Curated Experience"`). |
| **2** | **Editorial Overview** | **80–120 words** (2 short paragraphs) in Ceylon Voyage’s quiet-luxury voice — sensory, grounded, explaining *why* this experience feels special in Sri Lanka and how private pacing elevates it. |
| **3** | **At-a-Glance Fact Bar** | 4 structured fields: **Realistic Duration** · **Best Months (Dual-Monsoon Aware)** · **Physical Pace & Suitability** (Easy / Moderate / Active + Couples, Families, Solo, Adventure, Elders) · **Format** (e.g., *Private Chauffeur-Guided* / *Licensed Naturalist*). |
| **4** | **Top 3–4 Sri Lanka Locations** | Named places (with 1-line rationale each) where travelers actually do this experience — or for the 7 itineraries, the **Day-by-Day Route Flow** with realistic drive times. |
| **5** | **Signature Highlights / Sub-Activities** | 4–5 rich, concrete bullets (not generic 3-word labels) detailing the specific moments inside this experience. |
| **6** | **Insider Local Tip** | 1 high-trust callout box (35–55 words) with real Sri Lankan local knowledge (e.g., dawn entry timing, temple dress etiquette, NGJA gem lab verification, avoiding commission traps, whale-watching ethics). |
| **7** | **What Ceylon Voyage Arranges** | 3–4 concise private-service inclusions (private AC vehicle, licensed chauffeur-guide, timed tickets/safari jeep, zero forced shop stops, dietary/family adaptations). |
| **8** | **Best Paired Destinations** | 3–5 clickable chips cross-linking to exact verified `destinations.html` entries (using exact `id` values from `js/destinations.js`). |
| **9** | **Dual Conversion Footer** | Primary CTA: `Include [Title] in My Route →` (`index.html#book-now?experience=<id>`) · Secondary CTA: `Ask a Specialist on WhatsApp` (pre-filled with experience name). |

---

## 4. Complete Fact-Checked Matrix for ALL 22 Experiences (`js/experiences.js`)

> **Cross-Link Key:** Destination IDs shown in backticks (e.g., `` `sigiriya` ``, `` `galle` ``) are **verified live IDs in `js/destinations.js`**. Places marked `*(regional mention — no dedicated destinations.js card yet)*` should be written in text without broken ID links until added to `destinations.js`.

---

### Collection A: Top Experiences (3 Signature Cards)

#### 1. `sun-and-beach` — Sun & Beach
- **Collection / Themes:** Signature Experience (`isSignature`, `isPopular`) · `beaches`
- **Recommended Editorial Angle:** Year-round dual-coast Indian Ocean escapes — from palm-fringed southern bays to glassy eastern lagoons.
- **Top 4 Sri Lanka Locations:**
  1. **Bentota & Unawatuna** (Southwest — resort sands, river mangroves, reef-sheltered swimming)
  2. **Weligama & Mirissa** *(Mirissa: regional mention)* (South — beginner surf bays, coconut headlands, blue whale cruises)
  3. **Nilaveli & Trincomalee** (Northeast — powdery white sand, Pigeon Island coral reef snorkeling)
  4. **Pasikudah & Arugam Bay** (East — ultra-shallow calm lagoon for families; world-famous right-hand surf breaks)
- **Realistic Duration:** `2–5 Days` (ideal as a coastal finale after Cultural Triangle & Hill Country)
- **Best Months & Monsoon Guidance:** **Year-round (coast-dependent):** South & West Coasts shine **November – April** (calm seas, Mirissa whales Nov–Apr); East Coast shines **May – September** (Trincomalee, Pasikudah, Arugam Bay; blue whales off Trincomalee Mar–Aug).
- **Physical Pace & Suitability:** Easy / Relaxed · Ideal for **Couples, Families, Honeymooners, Solo Travelers, Seniors**.
- **Iconic Highlights / Sub-Activities:** Reef snorkeling at Pigeon Island & Hikkaduwa; ethical blue-whale & spinner-dolphin boat excursions; gentle beginner surf lessons in Weligama or point breaks at Arugam Bay; sunset catamaran cruises & Bentota mangrove safaris.
- **Insider Local Tip:** Never book both coasts in the same week without checking monsoon winds — southwest swells make Mirissa rough in July while Pasikudah is mirror-flat. For whale watching, choose accredited vessels that keep a respectful distance and avoid chasing whales.
- **What Ceylon Voyage Arranges:** Weather-matched coast selection, boutique beachfront stays, private coastal transfers, vetted ethical whale-watching and snorkeling operators, and seamless Galle Fort sunset pairings.
- **Best Paired Destinations (`destinations.js` IDs):** `bentota`, `unawatuna`, `weligama`, `nilaveli`, `pasikudah`, `arugam-bay` *(also mention Mirissa regionally)*

---

#### 2. `sri-lankan-heritage` — Sri Lankan Heritage
- **Collection / Themes:** Signature Experience (`isSignature`) · `culture`
- **Recommended Editorial Angle:** Over 2,500 years of living Buddhist kingdoms, rock-cut sky citadels, and Dutch-colonial coastal fortresses.
- **Top 4 Sri Lanka Locations:**
  1. **Sigiriya & Dambulla** (5th-century Lion Rock sky palace & 1st-century BCE gilded Royal Cave Temple — both UNESCO sites)
  2. **Anuradhapura** (Sacred ancient capital from 4th century BCE; Jaya Sri Maha Bodhi & monumental brick stupas — UNESCO)
  3. **Polonnaruwa** (11th–12th century medieval kingdom; Gal Vihara granite Buddha sculptures & bicycle-friendly ruins — UNESCO)
  4. **Kandy & Galle Fort** (Last Sinhalese royal hill capital & 17th-century coral-stone Dutch maritime fort — both UNESCO)
- **Realistic Duration:** `2–4 Days` (Cultural Triangle core) or woven across `7–10 Days` with Kandy & Galle
- **Best Months & Monsoon Guidance:** **Year-round; driest January – September** across the Cultural Triangle (note: current site incorrectly limits this to Jan–Apr). Galle Fort is sunniest **Nov – Apr**; Kandy peaks **Dec – Apr** and **Jul – Aug** (Esala Perahera).
- **Physical Pace & Suitability:** Moderate (stairs at Sigiriya ~1,200 steps & Dambulla climb; flat cycling/driving at Polonnaruwa & Anuradhapura) · Ideal for **Culture Seekers, Couples, Families, Solo Travelers, Photographers**.
- **Iconic Highlights / Sub-Activities:** Sunrise ascent of Sigiriya Lion Rock (and optional Pidurangala viewpoint); cycling shaded monastic avenues in Polonnaruwa; evening *Thevava* drumming ritual at Kandy’s Temple of the Tooth; golden-hour rampart walk in Galle Fort.
- **Insider Local Tip:** Enter Sigiriya right as gates open (~6:30–7:00 AM) to beat midday heat and tour buses. Carry lightweight socks for hot stone courtyards and a shawl covering shoulders and knees for active temples (hats and shoes must be removed; never pose with your back to a Buddha statue).
- **What Ceylon Voyage Arranges:** Early-morning timed entries, licensed archaeological/heritage site guides, pre-arranged bicycles in Polonnaruwa, respectful temple etiquette briefing, and boutique heritage lodges.
- **Best Paired Destinations (`destinations.js` IDs):** `sigiriya`, `dambulla`, `anuradhapura`, `polonnaruwa`, `kandy`, `galle`

---

#### 3. `adventure-and-sports` — Adventure & Sports
- **Collection / Themes:** Signature Experience (`isSignature`) · `adventure`
- **Recommended Editorial Angle:** Rainforest rapids, cloud-forest ridge treks, flat-water kitesurfing lagoons, and Indian Ocean surf swells.
- **Top 4 Sri Lanka Locations:**
  1. **Kitulgala** (Kelani River Grade 2–3/4 white-water rafting, canyoning, waterfall abseiling)
  2. **Ella & Knuckles Mountain Range** (Ella Rock, Little Adam’s Peak, Pekoe Trail stages, UNESCO Knuckles cloud-forest treks)
  3. **Kalpitiya** (Asia’s premier flat-water kitesurfing peninsula & Bar Reef diving/snorkeling)
  4. **Arugam Bay & Weligama** (World-class east-coast point breaks & mellow south-coast surf schools)
- **Realistic Duration:** `1–3 Days` per adventure hub (or multi-stop active itinerary)
- **Best Months & Monsoon Guidance:** **Year-round by discipline:** • **Hiking (Ella, Horton Plains, Knuckles):** Jan–Apr & Jul–Sep • **Kitulgala Rafting:** May–Dec (high-adrenaline Grade 3–4 peaks Jun–Aug; gentler family Grade 2–3 Jan–Apr) • **Kalpitiya Kitesurfing:** Mid-May–Oct (strong 20–30 kt SW wind) & Mid-Dec–Mar (lighter NE wind) • **Surfing:** Nov–Apr (South/Weligama/Hikkaduwa) & May–Sep (East/Arugam Bay).
- **Physical Pace & Suitability:** Moderate to Active · Ideal for **Adventure Travelers, Active Couples, Teen Families, Solo Explorers**.
- **Iconic Highlights / Sub-Activities:** Guided Kelani River rafting & confidence-jump canyoning; sunrise ridge hikes on Ella Rock or Knuckles Mini World’s End; multi-day kitesurf coaching in Kalpitiya Lagoon; hot-air ballooning over Dambulla/Kandalama (Nov–Apr dawn); scuba diving wrecks & coral reefs.
- **Insider Local Tip:** Always check daily upstream hydro-dam releases in Kitulgala through a certified local operator, and hire a licensed local tracker for Knuckles Range and Pekoe Trail segments where mist can roll in quickly after 11:00 AM.
- **What Ceylon Voyage Arranges:** Safety-certified adventure outfitters (ISO/SLTDA-vetted helmets, life vests, guides), private luggage-carrying vehicle support between trailheads, and flexible weather-swap backups.
- **Best Paired Destinations (`destinations.js` IDs):** `kitulgala`, `ella`, `knuckles-range`, `kalpitiya`, `arugam-bay`, `weligama`

---

### Collection B: Activities (12 Experiences)

#### 4. `things-to-see` — Things to See *(Recommended Editorial Reframe: "Iconic Sights & Scenic Drives")*
- **Collection / Themes:** Activity · `nature`, `culture`, `adventure`
- **Recommended Editorial Angle:** Sri Lanka’s postcard landmarks and quiet scenic detours — iconic hill-country trains, cascading waterfalls, and panoramic viewpoints linked at your own pace.
- **Top 4 Sri Lanka Locations:**
  1. **Kandy to Ella Highland Railway** (Nine Arch Bridge in Demodara, tea-blanketed mountain viaducts)
  2. **Horton Plains & Nuwara Eliya** (World’s End 880m sheer escarpment, Baker’s Falls, Ramboda & St. Clair’s Falls)
  3. **Sigiriya & Pidurangala** (200m volcanic rock monolith rising above emerald jungle & ancient irrigation tanks)
  4. **Galle Lighthouse & Dondra Head** (Historic coastal ramparts and Sri Lanka’s southernmost headland)
- **Realistic Duration:** `Half Day – Full Day` (or woven daily across any private round tour)
- **Best Months & Monsoon Guidance:** **Year-round** (Highland viewpoints like World’s End are clearest **Jan – Apr** before 9:30 AM mist; waterfalls are fullest after regional rains **May – Nov**).
- **Physical Pace & Suitability:** Easy to Moderate · Ideal for **All Travelers (First-Timers, Couples, Families, Photographers, Seniors)**.
- **Iconic Highlights / Sub-Activities:** Reserved scenic train ride from Nanu Oya to Ella (most picturesque 3-hour segment while your chauffeur moves luggage by car); watching the blue train cross Nine Arch Bridge; mist-free dawn visit to World’s End; hidden roadside waterfall & king-coconut stops.
- **Insider Local Tip:** Instead of riding the full 7-hour Kandy–Ella train, board at **Nanu Oya (Nuwara Eliya) to Ella** (~3 hours) — it delivers the steepest mountain loops, tunnels, and tea valleys without fatigue, and your private chauffeur meets you at Ella station with your bags.
- **What Ceylon Voyage Arranges:** Advance scenic train ticket coordination (subject to Sri Lanka Railways 30-day release window), private car luggage transfer, sunrise timing strategy, and uncrowded photo viewpoints.
- **Best Paired Destinations (`destinations.js` IDs):** `ella`, `nuwara-eliya`, `horton-plains`, `sigiriya`, `galle`, `matara`

---

#### 5. `pilgrimage` — Pilgrimage
- **Collection / Themes:** Activity · `culture`
- **Recommended Editorial Angle:** Living multi-faith devotion across Sri Lanka’s sacred Buddhist temples, ancient Hindu kovils, highland pilgrimage peaks, and revered Ramayana shrines.
- **Top 4 Sri Lanka Locations:**
  1. **Kandy (Sri Dalada Maligawa)** — Temple of the Sacred Tooth Relic & ceremonial *Thevava* drum offerings
  2. **Adam’s Peak (Sri Pada, 2,243m)** — Revered multi-faith summit footprint reached by lantern-lit steps
  3. **Anuradhapura & Mihintale** — Sacred Jaya Sri Maha Bodhi tree (planted 3rd century BCE) and cradle of Sri Lankan Buddhism
  4. **Trincomalee (Thirukoneswaram) & Jaffna (Nallur Kandaswamy)** — Dramatic clifftop & northern Dravidian Hindu kovils *(plus Kataragama & Ramayana trail shrines like Seetha Amman in Nuwara Eliya)*
- **Realistic Duration:** `1–3 Days` (focused sacred circuit) or `5–11 Days` (full Ramayana or Buddhist pilgrimage)
- **Best Months & Monsoon Guidance:** **Year-round for temples;** **Adam’s Peak official pilgrimage season is strictly December (Unduvap Poya) to May (Vesak Poya)** — peak visibility **Jan – Mar** (off-season Jun–Nov has unlit trails, closed summit shrine, and heavy monsoon storms). Kandy Esala Perahera & Nallur Festival occur **July – August**.
- **Physical Pace & Suitability:** Easy for temple circuits (wheelchair/elder-friendly pacing available); **Challenging/Active for Adam’s Peak** (~5,500 steps, 3–4 hrs up, 2–3 hrs down) · Ideal for **Spiritual Seekers, Multi-Generational Families, Cultural Travelers**.
- **Iconic Highlights / Sub-Activities:** Attending morning/evening *pooja* offerings at Kandy’s Temple of the Tooth; lantern-lit 2:00 AM ascent of Adam’s Peak for sunrise; barefoot blessings at Jaya Sri Maha Bodhi; evening fire & chariot rituals at Kataragama *(regional mention)* or Nallur Kovil; respectful Ramayana shrine visits.
- **Insider Local Tip:** Avoid **Poya (full-moon) public holidays and weekends** for Adam’s Peak if you want space on the steps — weekday climbs in Jan–Mar are peaceful and magical. Wear modest white or muted clothing covering shoulders and knees; avoid photographing monks or worshippers without permission.
- **What Ceylon Voyage Arranges:** Temple pooja timing schedules, modest attire guidance, pure vegetarian/satvik meal stops on request, comfortable elder-paced vehicle routing, and local multilingual guides.
- **Best Paired Destinations (`destinations.js` IDs):** `kandy`, `adams-peak`, `anuradhapura`, `trincomalee`, `jaffna`, `nuwara-eliya` *(also mention Kataragama regionally)*

---

#### 6. `ayurveda` — Ayurveda
- **Collection / Themes:** Activity · `wellness`
- **Recommended Editorial Angle:** Authentic physician-led Sri Lankan Ayurveda (Hela Wedakama & classical Panchakarma) rooted in 3,000+ years of herbal medicine, dosha diagnosis, and mindful restoration.
- **Top 4 Sri Lanka Locations:**
  1. **Beruwala & Bentota** (Heritage coastal Ayurveda resorts famous for accredited 7–14 day clinical retreats)
  2. **Kandy & Central Foothills** (Tranquil hillside sanctuaries surrounded by medicinal forest gardens)
  3. **Dambulla & Cultural Triangle** (Eco-lodge Ayurveda pavilions tucked into quiet dry-zone jungles)
  4. **Unawatuna / Deep South** (Intimate boutique ocean-breeze wellness villas)
- **Realistic Duration:** `1 Day` (introductory consultation + therapy) or `3–14 Days` (authentic curative Panchakarma programs require minimum 7–14 days)
- **Best Months & Monsoon Guidance:** **Year-round.** Interestingly, classical Ayurveda considers the **monsoon months (May – September on the southwest coast)** optimal for deep detox treatments because cooler humid air opens skin pores — while **Nov – Apr** offers sunny coastal lounging between sessions.
- **Physical Pace & Suitability:** Very Easy / Restorative · Ideal for **Solo Wellness Seekers, Couples, Burnout Recovery, Seniors**.
- **Iconic Highlights / Sub-Activities:** One-on-one pulse & *dosha* (*Vata / Pitta / Kapha*) consultation with a qualified Ayurvedic physician; warm medicated herbal oil *Abhyanga* & *Shirodhara* forehead pour; herbal steam baths (*Swedana*); personalized dosha-aligned Ayurvedic meals and sunrise yoga.
- **Insider Local Tip:** Distinguish **authentic doctor-led Ayurveda retreats** (registered with Sri Lanka’s Department of Ayurveda) from casual roadside "Ayurveda massage" parlors or commission spice-garden rubdowns. Even a half-day session is far better experienced at a vetted residential sanctuary.
- **What Ceylon Voyage Arranges:** Vetted accredited Ayurveda resorts and licensed doctors, private transfers to/from serene sanctuaries, integration of 2–5 wellness days at the end of a cultural tour, and zero tourist-parlor detours.
- **Best Paired Destinations (`destinations.js` IDs):** `beruwala`, `bentota`, `kandy`, `dambulla`, `unawatuna`

---

#### 7. `spa-and-wellness` — Spa & Wellness
- **Collection / Themes:** Activity · `wellness`
- **Recommended Editorial Angle:** Contemporary boutique spa rituals, tea-country serenity, sunrise yoga, and holistic mindfulness — distinct from clinical multi-week Ayurveda.
- **Top 4 Sri Lanka Locations:**
  1. **Nuwara Eliya & Ella** (Misty hillside tea-estate spas, forest-view yoga decks, Ceylon green-tea body wraps)
  2. **Galle, Unawatuna & Weligama** (Boutique beachfront yoga shalas, sound healing, oceanfront massage pavilions)
  3. **Bentota & Beruwala** (Luxury river-and-ocean resort spas blending Ceylon cinnamon/sandalwood oils with modern therapy)
  4. **Colombo** (Refined urban sanctuaries for post-flight jet-lag recovery on arrival or departure)
- **Realistic Duration:** `2 Hours – 3 Days` (easily slotted into arrival day, mid-tour recovery, or beach finale)
- **Best Months & Monsoon Guidance:** **Year-round** (Indoor boutique spas operate daily; open-air coastal yoga shalas peak **Nov – Apr** on South Coast and **May – Sep** on East Coast).
- **Physical Pace & Suitability:** Very Easy / Restorative · Ideal for **Honeymooners, Couples, Luxury Travelers, Solo Travelers, Post-Trek Recovery**.
- **Iconic Highlights / Sub-Activities:** Post-flight jet-lag massage in Colombo or Negombo; private hilltop yoga & breathwork overlooking Ella’s valleys; botanical Ceylon tea, cinnamon & jasmine body scrubs; couples’ sunset spa rituals in boutique villas.
- **Insider Local Tip:** Schedule a 90-minute spa session on **Day 1 after your long-haul flight** or immediately following your **Sigiriya / Horton Plains hike** — it resets your body clock and turns transit days into pure luxury.
- **What Ceylon Voyage Arranges:** Reservations at vetted boutique hotel and estate spas (never sketchy roadside parlors), private yoga or sound-healing instructors at your villa, and calm pacing between sightseeing days.
- **Best Paired Destinations (`destinations.js` IDs):** `bentota`, `unawatuna`, `ella`, `nuwara-eliya`, `galle`, `colombo`

---

#### 8. `eco-tourism` — Eco Tourism
- **Collection / Themes:** Activity · `nature`, `adventure`
- **Recommended Editorial Angle:** Low-impact wilderness immersion — UNESCO primary rainforests, cloud-forest biodiversity hotspots, ethical wildlife safaris, and community-led village life.
- **Top 4 Sri Lanka Locations:**
  1. **Sinharaja Forest Reserve** (UNESCO Biosphere Reserve — Sri Lanka’s last major virgin lowland rainforest; 95%+ of endemic birds)
  2. **Knuckles Mountain Range** (UNESCO Central Highlands cloud forest, terraced remote villages, rare amphibians & waterfalls)
  3. **Wilpattu, Minneriya & Bundala National Parks** (Uncrowded natural *willu* lakes in Wilpattu, seasonal Minneriya Elephant Gathering, Ramsar wetland birding in Bundala)
  4. **Horton Plains & Bentota/Muthurajawela Mangroves** (Highland cloud-forest plateau & coastal mangrove ecosystems)
- **Realistic Duration:** `1–3 Days` per eco-region
- **Best Months & Monsoon Guidance:** **Year-round across ecosystems:** • **Sinharaja & Knuckles:** Driest **Jan – Apr** & **Aug – Sep** • **Minneriya Elephant Gathering:** **July – October** • **Wilpattu:** **Feb – Oct** (peaks May–Sep) • **Bundala Migratory Birds (Flamingos):** **Sep – Mar** • **Yala:** **Feb – Jul** (note: Block 1 typically closes briefly in Sep/Oct for conservation).
- **Physical Pace & Suitability:** Easy (4×4 safaris, mangrove boats) to Moderate (rainforest & Knuckles foot trails) · Ideal for **Nature Lovers, Birdwatchers, Wildlife Photographers, Eco-Conscious Families, Solo Travelers**.
- **Iconic Highlights / Sub-Activities:** Walking Sinharaja’s mixed-species bird flocks with a naturalist tracker; private ethical 4×4 jeep safaris avoiding jeep-crowding; traditional catamaran ride & village home-cooked lunch near Sigiriya; mangrove kayaking & turtle-conservation education (no tank-handling of hatchlings).
- **Insider Local Tip:** For Sinharaja, wear long trousers and bring **leech socks** (your guide supplies them cheaply) plus binoculars — mixed feeding flocks of Sri Lanka Blue Magpies and Red-faced Malkohas move fast through the canopy. For ethical wildlife, always say no to elephant riding and commercial turtle-touching hatcheries.
- **What Ceylon Voyage Arranges:** Certified naturalist trackers, private non-crowding safari jeep drivers who respect park speed & distance rules, eco-certified rainforest lodges, and direct-to-community village experiences.
- **Best Paired Destinations (`destinations.js` IDs):** `sinharaja`, `knuckles-range`, `wilpattu`, `minneriya`, `bundala`, `horton-plains`, `yala`

---

#### 9. `shopping` — Shopping
- **Collection / Themes:** Activity · `culture`
- **Recommended Editorial Angle:** Curated contemporary Sri Lankan design, single-origin Ceylon tea houses, ethical handloom fashion, and historic bazaar walks — completely free of tourist-commission traps.
- **Top 4 Sri Lanka Locations:**
  1. **Colombo** (Barefoot Gallery handlooms, Paradise Road homeware, Dutch Hospital Precinct, Good Market ethical local makers, Pettah spice bazaar)
  2. **Galle Fort** (Independent linen boutiques, fine tropical architecture books, contemporary art galleries, artisanal jewellers along Pedlar & Church Streets)
  3. **Kandy** (Municipal Central Market for fresh spices/produce, Kandyan Arts Association heritage crafts, local silk & batik studios)
  4. **Nuwara Eliya / Hatton** (Direct estate tea shops for unblended Silver Tips, Golden Tips & single-estate BOPF)
- **Realistic Duration:** `Half Day` (3–4 hours)
- **Best Months & Monsoon Guidance:** **Year-round** (Colombo & Kandy indoor/boutique shopping works in any weather; Galle Fort cobblestone strolling is sunniest **Nov – Apr**).
- **Physical Pace & Suitability:** Easy · Ideal for **Design Lovers, Couples, Families, Final-Day Souvenir Shoppers**.
- **Iconic Highlights / Sub-Activities:** Browsing vibrant hand-woven cotton saris & cushions at Barefoot; sampling single-estate Ceylon tea straight from highland factories; walking historic Pettah lanes with a local guide; discovering Galle Fort’s independent linen & leather ateliers.
- **Insider Local Tip:** Save major shopping for your **last 1–2 days in Colombo or Galle Fort** so you don’t haul heavy parcels across the island — and buy pure Ceylon tea marked with the official **Lion Logo** (verifying 100% Sri Lankan origin and packing).
- **What Ceylon Voyage Arranges:** Strict **Zero Forced Shop Detours Guarantee** — we only stop where *you* ask, recommend fixed-price ethical boutiques (Barefoot, Good Market, direct tea factories), and keep luggage secure in your private vehicle.
- **Best Paired Destinations (`destinations.js` IDs):** `colombo`, `galle`, `kandy`, `nuwara-eliya`

---

#### 10. `night-life` — Night Life
- **Collection / Themes:** Activity · `culture`, `beaches`
- **Recommended Editorial Angle:** Sophisticated Colombo rooftop lounges, barefoot sunset beach bars on the south & east coasts, and atmospheric evening cultural pageants.
- **Top 4 Sri Lanka Locations:**
  1. **Colombo** (Indian Ocean rooftop cocktail bars, live jazz & acoustic lounges, Dutch Hospital courtyard dining, late-night galle-face street energy)
  2. **Unawatuna, Hikkaduwa & Weligama** *(plus Mirissa: regional mention)* (Candlelit beachfront seafood grills, relaxed sunset sundowners, acoustic live bands & DJs in season)
  3. **Arugam Bay** (Laid-back east-coast barefoot beach bonfires and surf-town evening cafés May–Sep)
  4. **Kandy & Galle Fort** (Early-evening Kandyan fire-walking & drum recitals; intimate candlelit boutique courtyard wine bars inside Galle Fort)
- **Realistic Duration:** `Evening` (2–4 hours)
- **Best Months & Monsoon Guidance:** **Year-round in Colombo, Kandy & Galle Fort;** South Coast beach nightlife peaks **Nov – Apr**; East Coast (Arugam Bay) peaks **May – Sep**. *(Important legal note: **Poya full-moon days** are dry days nationwide — alcohol is not served in bars or restaurants.)*
- **Physical Pace & Suitability:** Easy / Social · Ideal for **Couples, Solo Travelers, Friends, Young Adults**.
- **Iconic Highlights / Sub-Activities:** Golden-hour arrack cocktails overlooking Colombo’s skyline and Indian Ocean; fresh catch-of-the-day beach dining under fairy lights in Mirissa/Unawatuna; traditional Kandyan dance & fire-walking cultural showcase; atmospheric post-sunset stroll along Galle Fort’s ramparts.
- **Insider Local Tip:** Check the **monthly Poya (Full Moon) calendar** before planning a celebratory night out — alcohol sales are paused island-wide on Poya days, though live music, dining, and temple illuminations make those evenings uniquely atmospheric.
- **What Ceylon Voyage Arranges:** Curated rooftop & beach-lounge reservations, safe late-evening private chauffeur pickup/drop-off (no haggling with late-night tuk-tuks), and advance seating for Kandyan cultural shows.
- **Best Paired Destinations (`destinations.js` IDs):** `colombo`, `unawatuna`, `hikkaduwa`, `weligama`, `arugam-bay`, `kandy`, `galle` *(also mention Mirissa regionally)*

---

#### 11. `buy-gemstone` — Buy Gemstone *(Recommended Editorial Reframe: "Ceylon Sapphires & Gem Heritage")*
- **Collection / Themes:** Activity · `culture`
- **Recommended Editorial Angle:** Discover *Ratnadweepa* ("Island of Gems") — ethical gem-pit heritage in Ratnapura, traditional lapidary craft, and transparent **NGJA-certified** Ceylon sapphires with zero sales pressure.
- **Top 4 Sri Lanka Locations:**
  1. **Ratnapura ("City of Gems")** — Traditional alluvial gem pits (*illam* gravel washing in woven *goyiya* baskets), Demuwawatha International Gem Tower, and **National Gem & Jewellery Authority (NGJA)** Testing Lab
  2. **Beruwala** — Historic coastal gem-trading hub ("China Fort" morning gem market) famous for sapphires & spinels
  3. **Galle Fort** — Heritage boutique jewellers hand-setting certified blue sapphires, Padparadscha sapphires, and moonstones (Meetiyagoda mines nearby)
  4. **Colombo** — Reputable established gem houses & NGJA headquarters certification services
- **Realistic Duration:** `2–4 Hours` (Half Day if combining a Ratnapura gem pit + NGJA museum/lab)
- **Best Months & Monsoon Guidance:** **Year-round** (Ratnapura outdoor gem-pit visits are driest **January – April**; heavy May–Sep rains can temporarily flood traditional pits).
- **Physical Pace & Suitability:** Easy · Ideal for **Couples (Engagement/Anniversary Buyers), Collectors, Heritage-Curious Travelers**.
- **Iconic Highlights / Sub-Activities:** Visiting a working non-tourist-trap alluvial gem mine in Ratnapura; watching master cutters hand-facet raw corundum; learning to distinguish natural unheated Ceylon Blue & rare Padparadscha sapphires; independent lab verification at the **NGJA**.
- **Insider Local Tip:** Never buy high-value gemstones on a street tout’s "export discount" pitch, and always inspect color in **natural daylight** rather than retail spotlights. Insist on independent **NGJA (National Gem & Jewellery Authority)** or GIA/Gubelin certification confirming whether a stone is natural, unheated, or heat-treated, plus official export receipts.
- **What Ceylon Voyage Arranges:** Strictly optional, **zero-commission** educational visits to authentic mines and vetted NGJA-licensed jewellers — plus chauffeur transport straight to the independent NGJA testing lab if you decide to purchase.
- **Best Paired Destinations (`destinations.js` IDs):** `ratnapura`, `beruwala`, `galle`, `colombo`

---

#### 12. `dining` — Dining *(Recommended Editorial Reframe: "Fine & Authentic Sri Lankan Dining")*
- **Collection / Themes:** Activity · `culture`, `beaches`
- **Recommended Editorial Angle:** Seated culinary storytelling — ancestral clay-pot rice & curry feasts, acclaimed Colombo & Galle Fort restaurants, coastal lagoon crab, and private home-hosted cooking classes.
- **Top 4 Sri Lanka Locations:**
  1. **Colombo** — Contemporary Sri Lankan fine dining, renowned lagoon-crab institutions, heritage colonial dining rooms, and Pettah food-heritage walks
  2. **Galle Fort & South Coast** — Boutique courtyard bistros blending Dutch-Burgher *lamprais*, fresh Indian Ocean seafood, and artisan gelato
  3. **Kandy & Ella** — Private rural home-hosted clay-pot cooking classes using freshly scraped coconut, jackfruit (*polos*), and highland greens
  4. **Jaffna** — Distinct Northern Tamil gastronomy (*Jaffna kool* seafood broth, fiery Jaffna crab curry, palmyra jaggery desserts)
- **Realistic Duration:** `2–3 Hours` (per meal or private cooking class)
- **Best Months & Monsoon Guidance:** **Year-round** (Indoor dining & private cooking studios run daily in all weather; fresh seafood season aligns with calm coast months).
- **Physical Pace & Suitability:** Easy · Ideal for **Foodies, Couples, Families, Vegetarians/Vegans** (Sri Lankan cuisine is naturally rich in plant-based coconut-milk curries!).
- **Iconic Highlights / Sub-Activities:** Multi-dish clay-pot *Rice & Curry* lunch (dhal, *polos* young jackfruit, tempered *gotukola*, *pol sambol*); traditional Dutch-Burgher banana-leaf *Lamprais*; fresh Negombo/Jaffna mud crab; hands-on market-to-table cooking lesson with a local family.
- **Insider Local Tip:** Authentic Sri Lankan rice & curry is best eaten at **lunchtime (12:00–2:30 PM)** when curries are freshly simmered; evenings are traditionally for *hoppers (appa)*, *string hoppers*, and coastal seafood grills. Ask for **"local spice on the side"** if you prefer mild heat while tasting real flavor.
- **What Ceylon Voyage Arranges:** Tables at high-demand Colombo & Galle Fort restaurants, vetted family-hosted cooking classes (never crowded tourist buffets), and full dietary accommodation (vegan, vegetarian, gluten-free, halal, kid-friendly).
- **Best Paired Destinations (`destinations.js` IDs):** `colombo`, `galle`, `negombo`, `kandy`, `ella`, `jaffna`

---

#### 13. `tourist-shops` — Tourist Shops *(Recommended Editorial Reframe: "Artisan Crafts, Batik & Heritage Keepsakes")*
- **Collection / Themes:** Activity · `culture`
- **Recommended Editorial Angle:** Reframe away from generic souvenir emporiums toward **living Sri Lankan craft studios** — Ambalangoda carved masks, hand-painted wax batik, Beeralu pillow lace, and brassware workshops where you meet the artisans directly.
- **Top 4 Sri Lanka Locations:**
  1. **Ambalangoda (near Hikkaduwa/Bentota)** — Traditional *Kolam* & *Raksha* wooden devil-mask carving museums and master carvers
  2. **Kandy & Matale** — Hand-drawn wax-resist batik ateliers, Kandyan brassware, lacquerware (*laksha*), and handloom weaving villages
  3. **Galle & Weligama** — Centuries-old *Beeralu* bobbin-lace weavers (Portuguese-era coastal craft) and Galle Fort artisan galleries
  4. **Colombo (Laksala & Craft Collectives)** — State-backed fair-trade craft emporiums alongside independent contemporary ceramic & paper makers (including Pinnawala elephant-dung eco-paper)
- **Realistic Duration:** `1–2 Hours` (easily paired as a 45-minute en-route cultural stop)
- **Best Months & Monsoon Guidance:** **Year-round** (All workshops are covered/indoor).
- **Physical Pace & Suitability:** Easy · Ideal for **Families with Kids (mask painting/batik demos), Craft Enthusiasts, Thoughtful Gift Buyers**.
- **Iconic Highlights / Sub-Activities:** Watching a master carver shape light *kaduru* wood masks in Ambalangoda; seeing multi-dye wax-batik cloth painted by hand; trying traditional *Beeralu* lace-making along the south coast; buying fair-trade handloom textiles & Ceylon eco-paper.
- **Insider Local Tip:** Genuine hand-painted batik shows the exact same rich color saturation on **both front and back** of the fabric (cheap screen-printed imports look pale on the reverse). Buying directly from family workshops or fixed-price fair-trade collectives ensures artisans keep the value.
- **What Ceylon Voyage Arranges:** Direct introductions to authentic family workshops (no highway mega-showroom kickback stops), optional short hands-on craft demos for children, and zero obligation to purchase.
- **Best Paired Destinations (`destinations.js` IDs):** `kandy`, `galle`, `hikkaduwa`, `pinnawala`, `colombo`

---

#### 14. `spice-gardens` — Spice Gardens
- **Collection / Themes:** Activity · `nature`, `wellness`
- **Recommended Editorial Angle:** Walk shaded botanical estates of true *Ceylon cinnamon*, green cardamom, black pepper, nutmeg, and vanilla — taught by passionate growers without hard-sell herbal pitches.
- **Top 4 Sri Lanka Locations:**
  1. **Southern Cinnamon Estates (Koggala / Bentota / Galle hinterland)** — Genuine family-run true Ceylon cinnamon (*Cinnamomum verum*) peeling demonstrations
  2. **Matale & Kandy Foothills** — Historic wet-zone spice valleys rich in cloves, pepper vines, cacao, nutmeg, and cardamom
  3. **Mawanella (Colombo–Kandy route)** — Lush spice groves ideal as a fragrant en-route leg-stretch
  4. **Peradeniya Royal Botanical Gardens (Kandy)** — Historic Spice Garden section inside the 147-acre royal gardens (100% educational, zero sales pitch)
- **Realistic Duration:** `1–2 Hours`
- **Best Months & Monsoon Guidance:** **Year-round** (Lush and fragrant in every season; cinnamon peeling peaks **May–Aug** and **Nov–Jan**).
- **Physical Pace & Suitability:** Very Easy · Ideal for **Food Lovers, Families, Couples, Seniors**.
- **Iconic Highlights / Sub-Activities:** Watching a skilled cinnamon peeler strip paper-thin quills of true Ceylon cinnamon; identifying raw black pepper, mace/nutmeg, vanilla orchids, and cardamom pods on the vine; tasting fresh spiced Ceylon tea; learning real culinary uses of island spices.
- **Insider Local Tip:** Many highway spice gardens near Matale offer "free tours" followed by high-pressure sales of overpriced herbal creams. Ask for an **authentic cinnamon estate in the south or a curated botanical walk** — and remember true Ceylon cinnamon rolls like a delicate multi-layered cigar, unlike hard single-curl cassia.
- **What Ceylon Voyage Arranges:** Strictly vetted, honest family-run cinnamon and spice estates (never commission-trap highway gardens), paired naturally on your drive between Kandy, Sigiriya, or Galle.
- **Best Paired Destinations (`destinations.js` IDs):** `kandy`, `galle`, `bentota`, `dambulla`

---

#### 15. `eating-places` — Eating Places *(Recommended Editorial Reframe: "Local Eateries, Street Food & Tea Stops")*
- **Collection / Themes:** Activity · `culture`, `beaches`
- **Recommended Editorial Angle:** Distinguish cleanly from fine *Dining*: this is everyday Sri Lankan road-trip flavor — crisp sunset *isso wade*, sizzling *kottu roti*, warm clay-oven *hoppers*, golden king coconuts (*thambili*), and scenic highland tea rooms.
- **Top 4 Sri Lanka Locations:**
  1. **Colombo (Galle Face Green & Pettah)** — Sunset oceanfront *isso wade* (crispy prawn-topped lentil fritters), *kottu roti*, and wood-apple juice
  2. **Hill Country Tea Rooms (Nuwara Eliya, Ramboda & Ella)** — Scenic mist-view estate cafes serving fresh single-origin tea, warm *pol roti* with *lunu miris*, and strawberry tarts
  3. **Highway & Village *Bath Kade* (Rice & Curry Spots)** — Clean, chauffeur-vetted local kitchens serving authentic banana-leaf lunches between Sigiriya, Kandy, and Yala
  4. **Coastal Bakery & Tropical Fruit Stalls (South & East Coasts)** — Roadside golden king coconuts (*thambili*), ripe buffalo curd with *kithul* treacle, and wood-fired *roast paan*
- **Realistic Duration:** `45 Mins – 2 Hours` (organic tastings woven into daily road journeys)
- **Best Months & Monsoon Guidance:** **Year-round** (Seasonal fruit peaks: mangoes & rambutan May–Aug; king coconut & curd year-round).
- **Physical Pace & Suitability:** Easy · Ideal for **Curious Foodies, Families, Budget-Savvy & Luxury Travelers Alike**.
- **Iconic Highlights / Sub-Activities:** Tasting roadside *thambili* (king coconut) chilled naturally on the stalk; watching rhythmic metal-blade *kottu roti* preparation; sampling crispy bowl-shaped *egg hoppers* at dusk; trying thick clay-pot buffalo curd drizzled with *kithul* palm treacle in the deep south.
- **Insider Local Tip:** High-turnover local eateries filled with Sri Lankan families at 12:30 PM always serve the freshest, safest food — avoid empty roadside "tourist buffet" halls where coaches stop. Always drink sealed bottled or filtered water alongside street snacks.
- **What Ceylon Voyage Arranges:** Your local chauffeur-guide acts as your personal food scout — stopping only at spotless, tried-and-tested local favorites and scenic tea rooms matched to your spice comfort and hygiene standards.
- **Best Paired Destinations (`destinations.js` IDs):** `colombo`, `ella`, `nuwara-eliya`, `kandy`, `negombo`, `galle`

---

### Collection C: Suggested Itineraries (7 Items)

#### 16. `suggested-itineraries` — Suggested Itineraries *(Meta-Hub Card: "Bespoke Private Route Builder")*
- **Collection / Themes:** Itinerary Meta-Card · `nature`, `culture`, `beaches`, `adventure`, `wellness`
- **Recommended Editorial Angle:** Instead of feeling like a duplicate card inside the Itineraries tab, position this sublink as Ceylon Voyage’s **"How to Design Your Custom Sri Lanka Loop" Guide** — explaining ideal trip lengths (5, 7, 10, 14 days), realistic drive times, and monsoon-smart routing.
- **Core Island Loops Covered:**
  1. **5–6 Days (Essentials):** Cultural Triangle + Kandy + Hill Country (or South Coast)
  2. **7–9 Days (Classic Loop):** Sigiriya → Kandy → Nuwara Eliya/Ella → Yala/Udawalawe → Galle/South Coast
  3. **10–14 Days (Complete / Slow Island):** Adds East Coast (May–Sep), Wilpattu, Sinharaja, or Maldives twin-centre
- **Realistic Duration:** `4–18 Days` (Custom Length — add `days: '4–14+ days'` badge!)
- **Best Months & Monsoon Guidance:** **Year-round** — dual-monsoon routing matches South/West Coast (**Nov–Apr**) or East Coast (**May–Sep**) with year-round Cultural Triangle & Highlands.
- **Physical Pace & Suitability:** Fully customizable (Relaxed / Balanced / Explorer) · Ideal for **Every Traveler Profile**.
- **Iconic Highlights / Sub-Activities:** 100% private AC vehicle & licensed chauffeur-guide; flexible 2-night minimums so you spend less time unpacking; reserved highland train segment; transparent 3★ / 4★ / 5★ or vehicle-only quotes.
- **Insider Local Tip:** Sri Lanka looks small on a map, but winding mountain roads average 35–45 km/h — aim for **2.5 to 4 hours max driving per transit day** and spend at least 2 nights in key hubs like Sigiriya, Ella, and the coast.
- **What Ceylon Voyage Arranges:** Free custom day-by-day draft tailored to your flight arrival/departure, hotel shortlist, and travel month — with unlimited revisions before confirming.
- **Best Paired Destinations (`destinations.js` IDs):** `sigiriya`, `kandy`, `ella`, `yala`, `galle`, `trincomalee`

---

#### 17. `untamed-sri-lanka` — Untamed Sri Lanka
- **Collection / Themes:** Itinerary · `nature`, `adventure` · Badge: `7–9 days`
- **Route in `js/experiences.js`:** `Kandy · Horton Plains · Sinharaja · Yala · Udawalawe` *(Udawalawe: regional mention — not yet in `destinations.js`)*
- **Recommended Editorial Angle:** Sri Lanka’s grand biodiversity loop — misty highland plains, UNESCO primary rainforest birding, wild elephant herds, and coastal leopard country.
- **Suggested Day-by-Day Flow (8 Days):**
  - **Days 1–2:** Arrival → **Kandy** (Peradeniya Royal Botanical Gardens & foothill rainforest gateway)
  - **Day 3:** Highland ascent to **Nuwara Eliya / Horton Plains** (early dawn 9 km loop to World’s End & Baker’s Falls; sambar deer & cloud forest)
  - **Days 4–5:** **Sinharaja Forest Reserve** (guided full-day primary rainforest trek for endemic birds, purple-faced langurs, & forest canopy)
  - **Day 6:** **Udawalawe** *(regional mention)* (open-savannah afternoon 4×4 jeep safari for guaranteed wild elephant herds & Elephant Transit Home)
  - **Days 7–8:** **Yala National Park** (dawn & dusk private 4×4 leopard & sloth-bear safaris) → Southern Expressway transfer to Colombo Airport
- **Realistic Duration:** `7–9 Days`
- **Best Months & Monsoon Guidance:** **December – April** (driest across Horton Plains, Sinharaja & Yala; **May – July** also strong for Yala/Udawalawe, with light wet-zone rain in Sinharaja; note Yala Block 1 typically closes briefly in Sep/Oct — substitute Yala Block 5 or Bundala).
- **Physical Pace & Suitability:** Moderate to Active (early 5:30 AM safari/hike starts, 9 km Horton Plains walk, humid rainforest trails) · Ideal for **Wildlife Photographers, Nature Lovers, Eco-Explorers, Active Families (Ages 7+)**.
- **Insider Local Tip:** Pair **Udawalawe** (near-guaranteed close elephant viewing with light jeep traffic) with **Yala** (leopard & sloth-bear thrills) — visiting both gives you vastly richer wildlife diversity than Yala alone.
- **What Ceylon Voyage Arranges:** Private 4×4 safari jeeps with experienced park trackers, licensed Sinharaja rainforest naturalist, packed breakfast boxes for 5:30 AM starts, and safari-border eco-lodges.
- **Best Paired Destinations (`destinations.js` IDs):** `kandy`, `horton-plains`, `sinharaja`, `yala`, `bundala` *(also mention Udawalawe regionally)*

---

#### 18. `heritage-sri-lanka` — Heritage Sri Lanka
- **Collection / Themes:** Itinerary · `culture` · Badge: `8 days`
- **Route in `js/experiences.js`:** `Sigiriya · Anuradhapura · Polonnaruwa · Kudumbigala` *(Kudumbigala: regional mention — not yet in `destinations.js`)*
- **Recommended Editorial Angle:** Trace 2,500 years of Sri Lankan royal engineering and secluded forest monasticism — from monumental northern stupas to the remote eastern jungle hermitage of Kudumbigala.
- **Suggested Day-by-Day Flow (8 Days):**
  - **Days 1–2:** CMB Airport → **Anuradhapura** (Sacred Jaya Sri Maha Bodhi, Ruwanwelisaya, Abhayagiri & Mihintale sunset)
  - **Days 3–4:** **Sigiriya & Dambulla** (Sunrise Lion Rock Fortress climb, ancient water gardens, Dambulla painted caves)
  - **Day 5:** **Polonnaruwa** (Cycling the UNESCO medieval quadrangle, Royal Palace & Gal Vihara rock-cut Buddhas)
  - **Days 6–7:** Scenic drive east via Arugam Bay/Panama to **Kudumbigala Monastery** *(regional mention — 246 BCE forest hermitage with 200+ Brahmi-inscribed monk caves & rare cylindrical stupa atop Balumgala rock; optional Kumana birding safari)*
  - **Day 8:** Return transfer (or coastal extension at Arugam Bay / Pasikudah)
- **Realistic Duration:** `8 Days`
- **Best Months & Monsoon Guidance:** **January – September** (Cultural Triangle & Eastern Kudumbigala are wonderfully dry through **May – September** as well as Jan–Apr! Note: current site only lists Jan–Apr — update to reflect dry eastern/cultural summer season).
- **Physical Pace & Suitability:** Moderate (Sigiriya stairs, Polonnaruwa cycling, uneven stone steps at Kudumbigala with minimal handrails) · Ideal for **History Buffs, Off-the-Beaten-Path Culture Seekers, Couples, Solo Travelers**.
- **Insider Local Tip:** **Kudumbigala** is an active wilderness hermitage bordering Kumana National Park — wear sturdy grip shoes, conservative temple attire, carry ample water, keep snacks zipped against curious macaques, and climb in the cool morning before 10:30 AM.
- **What Ceylon Voyage Arranges:** Expert archaeological storytelling, private Cultural Triangle base hotels (minimizing daily unpacking), seamless east-coast transfer logistics to Panama/Kudumbigala, and optional Kumana National Park add-on.
- **Best Paired Destinations (`destinations.js` IDs):** `anuradhapura`, `sigiriya`, `dambulla`, `polonnaruwa`, `arugam-bay` *(also mention Kudumbigala & Kumana regionally)*

---

#### 19. `pristine-sri-lanka` — Pristine Sri Lanka
- **Collection / Themes:** Itinerary · `beaches`, `adventure` · Badge: `8 days`
- **Route in `js/experiences.js`:** `Negombo · Kalpitiya · Hikkaduwa · Mirissa` *(Mirissa: regional mention — not yet in `destinations.js`)*
- **Recommended Editorial Angle:** Sri Lanka’s ultimate west-to-south marine & shoreline odyssey — lagoon sunsets, wild spinner-dolphin pods, Bar Reef & Hikkaduwa coral snorkeling, and southern blue whales.
- **Suggested Day-by-Day Flow (8 Days):**
  - **Day 1:** CMB Airport → **Negombo** (20-min arrival transfer, Dutch Canal & golden lagoon sunset)
  - **Days 2–3:** **Kalpitiya** (Dawn boat expedition for pods of spinner dolphins, Bar Reef snorkeling, sandbar picnics & optional kitesurfing)
  - **Days 4–5:** Southern Expressway south to **Hikkaduwa** (Coral Sanctuary reef snorkeling, wild green sea turtles near shore, beginner surf & Galle Fort side trip)
  - **Days 6–7:** **Mirissa & Weligama** *(Mirissa: regional mention)* (Ethical dawn blue-whale cruise, Coconut Tree Hill sunset, relaxed beach coves)
  - **Day 8:** Coastal expressway transfer back to CMB Airport (~2.5–3 hrs)
- **Realistic Duration:** `8 Days`
- **Best Months & Monsoon Guidance:** **November – April** (Peak calm seas on both Kalpitiya’s dolphin coast and the Hikkaduwa–Mirissa south coast; **Dec – Mar** is the exact overlap window for both Kalpitiya dolphins and light-wind kitesurfing plus Mirissa blue whales). *Tip: For May–Sep, Ceylon Voyage offers an East Coast mirror route (Trincomalee · Nilaveli · Pasikudah · Arugam Bay).*
- **Physical Pace & Suitability:** Easy to Moderate (boat rides, snorkeling, optional surfing) · Ideal for **Beach Lovers, Marine Wildlife Enthusiasts, Couples, Families**.
- **Insider Local Tip:** Take sea-sickness ginger tablets before dawn whale/dolphin boats, use **reef-safe sunscreen** at Bar Reef and Hikkaduwa, and admire Hikkaduwa’s wild sea turtles from a respectful distance without touching or feeding them.
- **What Ceylon Voyage Arranges:** Accredited, safety-equipped marine excursion operators, smooth expressway coastal transfers, boutique seaside stays, and an optional Galle Fort sunset stop between Hikkaduwa and Mirissa.
- **Best Paired Destinations (`destinations.js` IDs):** `negombo`, `kalpitiya`, `hikkaduwa`, `galle`, `weligama` *(also mention Mirissa regionally)*

---

#### 20. `rejuvenating-sri-lanka` — Rejuvenating Sri Lanka
- **Collection / Themes:** Itinerary · `wellness` · Recommended Badge: `6–8 days` *(currently missing `days` badge!)*
- **Route in `js/experiences.js`:** `Beruwala · Kandy · Dambulla · Sigiriya`
- **Recommended Editorial Angle:** A deeply unhurried "Slow Ceylon" rhythm pairing coastal doctor-led Ayurveda restoration in Beruwala with tranquil cultural sanctuaries in Kandy and the forested heartland of Dambulla & Sigiriya.
- **Suggested Day-by-Day Flow (7 Days):**
  - **Days 1–3:** CMB Airport → **Beruwala** (3 nights at an accredited coastal Ayurveda sanctuary: dosha consultation, herbal oil therapies, sunrise ocean yoga & gentle walks along the Golden Mile)
  - **Days 4–5:** **Kandy** (Scenic climb into misty foothills, quiet evening visit to the Temple of the Tooth, unhurried botanical garden stroll & hillside wellness lodge)
  - **Days 6–7:** **Dambulla & Sigiriya** (Serene painted cave shrines, optional gentle sunrise view from Pidurangala or lakeside jungle spa relaxation) → Private airport return
- **Realistic Duration:** `6–8 Days`
- **Best Months & Monsoon Guidance:** **Year-round with distinct charm:** **Nov – Apr** offers sunny beach weather in Beruwala alongside crisp cultural mornings; **May – Sep** is traditionally favored for immersive indoor monsoon Ayurveda in Beruwala paired with dry, sunlit days in Kandy, Dambulla & Sigiriya.
- **Physical Pace & Suitability:** Very Easy / Unhurried (short drives, 2–3 nights per stop, zero rushed check-ins) · Ideal for **Wellness Seekers, Solo Restorative Travelers, Couples, Seniors**.
- **Insider Local Tip:** Start or end with **at least 3 consecutive nights** at your Beruwala Ayurveda sanctuary — therapists build treatments progressively over multiple days, making a 3-night block far more restorative than scattered one-off massages.
- **What Ceylon Voyage Arranges:** Hand-picked accredited Ayurveda properties, quiet forest-view lodges in Sigiriya/Dambulla, unhurried daily departure times, and dosha-friendly herbal tea & dining stops en route.
- **Best Paired Destinations (`destinations.js` IDs):** `beruwala`, `kandy`, `dambulla`, `sigiriya`

---

#### 21. `romantic-sri-lanka` — Romantic Sri Lanka
- **Collection / Themes:** Itinerary · `nature`, `adventure` · Recommended Badge: `6–8 days` *(currently missing `days` badge!)*
- **Route in `js/experiences.js`:** `Kitulgala · Adam's Peak · Haputale · Horton Plains` *(Haputale: regional mention — not yet in `destinations.js`)*
- **Recommended Editorial Angle:** A misty highland romance for nature-loving couples — riverside rainforest hideaways, sunrise above the clouds, historic tea-planter trails in Haputale (Lipton’s Seat), and dramatic mountain plateaus.
- **Suggested Day-by-Day Flow (7 Days):**
  - **Days 1–2:** CMB Airport → **Kitulgala** (Secluded riverside eco-lodge above the Kelani River, rainforest birding & optional tandem rafting/waterfall swim)
  - **Day 3:** **Adam’s Peak (Sri Pada) / Hatton** (Romantic lakeside tea bungalow overlooking Castlereagh Reservoir; optional lantern-lit sunrise climb of Adam’s Peak Dec–May, or relaxed lakeside tea-estate picnic for couples skipping the strenuous climb)
  - **Days 4–5:** **Haputale & Ella** *(Haputale: regional mention)* (Private dawn drive to Lipton’s Seat tea viewpoint, historic Adisham Bungalow, scenic mountain railway segment & candlelit cloud-view stay)
  - **Days 6–7:** **Horton Plains & Nuwara Eliya** (Misty dawn walk to World’s End & Baker’s Falls, colonial high-tea afternoon) → Airport return or South Coast beach extension
- **Realistic Duration:** `6–8 Days`
- **Best Months & Monsoon Guidance:** **December – May** (Crucial because **Adam’s Peak** official season runs Dec–May and **Horton Plains / Haputale** skies are clearest **Jan – Apr**). *Note: For couples visiting Jun–Sep, Ceylon Voyage can swap Adam’s Peak for Hatton Tea Trails + Ella + East Coast beaches.*
- **Physical Pace & Suitability:** Moderate to Active (if climbing Adam’s Peak’s 5,500 steps; Easy-Moderate if enjoying Hatton tea bungalows & gentle Lipton’s Seat/Ella walks) · Ideal for **Active Honeymooners, Nature-Loving Couples, Anniversary Trips**.
- **Insider Local Tip:** Reach **Lipton’s Seat (Haputale)** and **World’s End (Horton Plains)** before **8:30–9:00 AM** — rolling valley clouds typically blanket the dramatic drops by late morning. Pack a warm fleece for highland nights (12–16 °C).
- **What Ceylon Voyage Arranges:** Intimate hillside bungalows & riverside hideaways, private sunrise picnic hampers, flexible "hike or unwind" pacing, scenic train seats, and optional romantic candlelit dinners.
- **Best Paired Destinations (`destinations.js` IDs):** `kitulgala`, `adams-peak`, `ella`, `horton-plains`, `nuwara-eliya` *(also mention Haputale regionally)*

---

#### 22. `northern-sri-lanka` — Northern Sri Lanka
- **Collection / Themes:** Itinerary · `culture`, `beaches` · Recommended Badge: `7–9 days` *(currently missing `days` badge!)*
- **Route in `js/experiences.js`:** `Kalpitiya · Wilpattu · Anuradhapura · Jaffna`
- **Recommended Editorial Angle:** Sri Lanka’s uncrowded northern frontier — breezy coastal lagoons, wild leopard tracking in serene Wilpattu, ancient Buddhist capitals, and the vibrant Tamil culture, islands, and legendary cuisine of Jaffna.
- **Suggested Day-by-Day Flow (8 Days):**
  - **Days 1–2:** CMB Airport → **Kalpitiya** (Quiet northwestern peninsula, flat-water lagoon sunsets, seasonal dolphin watching or kitesurfing)
  - **Days 3–4:** **Wilpattu National Park** (Uncrowded private 4×4 safaris through natural *willu* lakes for Sri Lankan leopards, sloth bears & spotted deer)
  - **Day 5:** **Anuradhapura** (Sacred ancient capital — monumental brick dagobas, twin stone ponds & Jaya Sri Maha Bodhi)
  - **Days 6–8:** **Jaffna & Northern Islands** (Nallur Kandaswamy Kovil, star-shaped Dutch Jaffna Fort, Point Pedro, ferry excursion to **Delft Island** for wild ponies & baobab trees, authentic Jaffna crab curry & palmyra sweet tastings) → Scenic return via Mannar or domestic flight/express transfer
- **Realistic Duration:** `7–9 Days`
- **Best Months & Monsoon Guidance:** **February – September** (Dry, sun-drenched northern weather across Wilpattu, Anuradhapura & Jaffna; **Feb – Apr** is ideal if adding Kalpitiya dolphin watching, while **May – Sep** pairs Kalpitiya kitesurfing with dry Wilpattu & Jaffna). *Avoid heavy NE monsoon rains in Nov–Dec.*
- **Physical Pace & Suitability:** Easy to Moderate (flat coastal plains, relaxed 4×4 safari, scenic island ferry) · Ideal for **Return Visitors to Sri Lanka, Culture & Food Explorers, Wildlife Lovers Avoiding Crowds, Photographers**.
- **Insider Local Tip:** Visit **Nallur Kandaswamy Kovil** during its late-afternoon/evening *pooja* (men are traditionally required to remove shirts inside the inner sanctum), and allow a full morning for the **Delft Island** ferry to see Dutch coral ruins, wild horses, and centuries-old baobabs.
- **What Ceylon Voyage Arranges:** Long-distance northern comfort vehicle with experienced bilingual/trilingual route knowledge, private Wilpattu 4×4 jeep & tracker, Delft/Nainativu island boat coordination, and vetted Jaffna culinary stops.
- **Best Paired Destinations (`destinations.js` IDs):** `kalpitiya`, `wilpattu`, `anuradhapura`, `jaffna`, `mannar`, `puttalam`

---

## 5. Copywriter Handoff Notes

### 5.1 Brand Voice & Guardrails (Aligned with `docs/homepage-copy-deck.md`)
- **Voice:** Quiet-luxury Sri Lankan insider hospitality (*Audley Travel × Red Dot Tours*) — warm, sensory, unhurried, and specific.
- **Avoid:** Loud generic cliches (*"Unforgettable experience of a lifetime!"*, *"Best deals!"*, excessive exclamation marks, robotic directory phrasing like *"Tourist friendly local eateries"*).
- **Headline Formatting:** Wrap one accent word/phrase in H1/H2s with `*italics*` (`<em>`) for Playfair Display gold accent styling.
- **Accuracy Guardrail:** Tag any placeholder price, rating, or unconfirmed SLA with `[VERIFY / REAL INPUT NEEDED]`. Never fabricate SLTDA numbers or guest reviews.

### 5.2 SEO Keyword Map (Target Clusters)
- **Main Page Primary Keywords:** `things to do in Sri Lanka`, `Sri Lanka experiences`, `best activities in Sri Lanka`, `private Sri Lanka tours and experiences`, `Sri Lanka travel itineraries`.
- **High-Intent Sublink Long-Tail Keywords:**
  - *Beaches & Marine:* `Sri Lanka beach season east vs south`, `ethical whale watching Mirissa Trincomalee`, `Kalpitiya kitesurfing and dolphin season`
  - *Heritage & Sacred:* `Sigiriya sunrise climb guide`, `Kudumbigala forest monastery itinerary`, `Adam's Peak pilgrimage season months`, `Sri Lanka UNESCO heritage tour`
  - *Wildlife & Eco:* `ethical wildlife safari Sri Lanka`, `Sinharaja rainforest guided walk`, `Wilpattu vs Yala leopard safari`, `Minneriya elephant gathering months`
  - *Wellness & Culinary:* `authentic Ayurveda retreat Beruwala Sri Lanka`, `Ceylon cinnamon estate tour`, `authentic Sri Lankan rice and curry cooking class`, `NGJA certified Ceylon blue sapphire Ratnapura`
  - *Thematic Routes:* `Northern Sri Lanka Jaffna Wilpattu itinerary`, `8 day Sri Lanka heritage itinerary`, `untamed Sri Lanka wildlife tour`

### 5.3 Differentiating Overlapping Categories (Critical for Sublink Copy)
Keep all 22 IDs intact (so existing images & references work seamlessly), while giving overlapping items crisp, distinct editorial identities:
- **Shopping (`shopping`) vs. Tourist Shops (`tourist-shops`) vs. Buy Gemstone (`buy-gemstone`):**
  - `shopping` = Contemporary Colombo/Galle design boutiques, Barefoot handlooms, Pettah markets & Lion-Logo Ceylon tea.
  - `tourist-shops` = Living craft workshops & artisan studios (Ambalangoda wooden masks, hand-painted wax batik, Beeralu lace, eco-paper) — zero highway souvenir traps.
  - `buy-gemstone` = Ratnapura *illam* gem-pit heritage & **NGJA-certified** Ceylon sapphire education/buying.
- **Dining (`dining`) vs. Eating Places (`eating-places`):**
  - `dining` = Seated culinary experiences, acclaimed Colombo/Galle restaurants, lagoon crab & private family-hosted cooking classes.
  - `eating-places` = Everyday road-trip flavor — Galle Face *isso wade*, fresh egg hoppers, *kottu roti*, roadside *thambili* (king coconut), curd & treacle, and misty highland tea rooms.
- **Ayurveda (`ayurveda`) vs. Spa & Wellness (`spa-and-wellness`):**
  - `ayurveda` = Classical doctor-led Sri Lankan medical wellness (*dosha* pulse diagnosis, Panchakarma, multi-day Beruwala/hillside retreats).
  - `spa-and-wellness` = Boutique hotel & tea-estate spa rituals, jet-lag massages, sunrise yoga & sound healing (2 hrs – 3 days).
- **Suggested Itineraries (`suggested-itineraries`):**
  - Frame as the **Custom Route Planning Guide** (5 / 7 / 10 / 14-day pacing & monsoon routing principles) leading into the 6 concrete thematic routes below it.

### 5.4 Experience-Specific Trust Hooks to Weave Across Sublinks
1. **Zero Forced Shop Detours Guarantee:** Explicitly spotlight on `spice-gardens`, `buy-gemstone`, `shopping`, `tourist-shops`, and `eating-places` — this is the #1 pain point international travelers read about on Sri Lanka travel forums.
2. **Ethical Wildlife & Marine Standards:** Explicitly state **no elephant riding**, respectful safari jeep distances (never crowding leopards or blocking elephant paths), accredited whale-watching boats, and observation-only sea turtle conservation on `eco-tourism`, `sun-and-beach`, `untamed-sri-lanka`, and `pristine-sri-lanka`.
3. **Licensed Local Chauffeur-Guides & Realistic Pacing:** Emphasize private AC comfort, luggage transfer during the Nanu Oya–Ella scenic train ride, and realistic 2.5–4 hour daily drive pacing rather than exhausting dawn-to-midnight checklists.
4. **NGJA & Lion-Logo Authenticity:** Cite official Sri Lankan quality markers (**NGJA** gem testing lab for sapphires; **Ceylon Tea Lion Logo** for pure tea; **Department of Ayurveda** registration for clinical retreats) to build instant international authority.

---

*End of Research Report & 22-Experience Fact Matrix — Ready for Copywriter handoff.*
