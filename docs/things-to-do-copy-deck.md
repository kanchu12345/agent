# Ceylon Voyage Sri Lanka — Things to Do & 22-Experience Sublinks Complete Copy Deck

**Prepared by:** Copywriter  
**Date:** December 22, 2026  
**Project Folder:** `H:\web developments\travel agent`  
**Target Files Served:** `things-to-do.html`, `js/experiences.js` (read-only reference — no code modified here)  
**Upstream Inputs:** `docs/things-to-do-research.md`, `docs/homepage-copy-deck.md`, `js/experiences.js`, `js/destinations.js`, `js/site-config.js`  
**Audience:** Frontend Dev, UI/UX Designer, SEO Specialist, QA Tester, CEO  

---

## Brand Voice, Differentiation & Technical Copy Guardrails

- **Voice:** Quiet-luxury Sri Lankan insider hospitality (*Audley Travel × Red Dot Tours* sensibility) — warm, unhurried, sensory, deeply informed, and ethical. Zero loud sales clichés (*"Once in a lifetime!"*, *"Best deals!"*, exclamation-mark spam, or generic directory labels like *"Tourist friendly local eateries"*).
- **Playfair Accent Convention:** Words wrapped in `*italics*` inside H1/H2 headlines mark the Playfair Display italic gold accent (`<em>...</em>`).
- **Count & Factual Corrections Applied:** Replaces all outdated *"10 signature experiences across 10 destinations"* references with **22 Curated Experiences & Thematic Routes** across 2 Collections and 5 Themes; corrects every dual-monsoon seasonal range (Cultural Triangle dry Jan–Sep, Kitulgala rafting May–Dec, Kalpitiya kitesurf mid-May–Oct & mid-Dec–Mar, Adam's Peak strict Dec Unduvap Poya–May Vesak Poya, Minneriya Elephant Gathering Jul–Oct, Beruwala monsoon Ayurveda May–Sep).
- **Overlapping Category Differentiation:**
  - `shopping` (Contemporary design boutiques, Barefoot handlooms, Pettah markets & Lion-Logo Ceylon tea) vs. `tourist-shops` (Living artisan workshops: Ambalangoda carved masks, hand-painted wax batik, Beeralu bobbin lace, eco-paper) vs. `buy-gemstone` (Ratnapura *illam* gem-pit heritage & **NGJA-certified** Ceylon sapphires).
  - `dining` (Seated fine & ancestral Sri Lankan dining, lagoon crab, private family-hosted cooking classes) vs. `eating-places` (Everyday road-trip flavor: Galle Face *isso wade*, egg hoppers, *kottu roti*, roadside *thambili*, buffalo curd & treacle, highland tea rooms).
  - `ayurveda` (Doctor-led clinical Sri Lankan medicine, *dosha* pulse diagnosis, multi-day Panchakarma) vs. `spa-and-wellness` (Boutique tea-estate & coastal spa rituals, jet-lag recovery, sunrise yoga & sound healing).
  - `suggested-itineraries` (Custom Route Builder Guide explaining 5 / 7 / 10 / 14-day pacing & monsoon routing) leading into the 6 concrete thematic routes (`untamed-sri-lanka` through `northern-sri-lanka`).
- **Ethical Trust Pillars:** Explicit **Zero Forced Commission-Shop Detours Guarantee** across retail, gem, spice, and dining sublinks; **Ethical Wildlife & Marine Standards** (no elephant riding, respectful safari jeep spacing, accredited whale-watching boats, observation-only turtle conservation); official Sri Lankan authenticity markers (**NGJA** gem testing lab, **Ceylon Tea Lion Logo**, **Department of Ayurveda** registration).
- **`SITE_CONFIG` Contact Handling (Zero Raw Brackets):** Never render `[+94 XX XXX XXXX]`, `[info@ceylonvoyage.com]`, or `[Your Street Address]` on the live page. Wire all phone, WhatsApp, email, and desk text to `window.SITE_CONFIG` (`js/site-config.js`) with clean online-desk fallbacks (e.g., *"Speak with our Colombo Desk"* / `index.html#book-now`) when values are blank.
- **Destination Cross-Link Rule:** Every backticked ID in **"Pairs Best With"** is a **verified live ID in `js/destinations.js`** (`destinations.html#destination/<id>` or modal trigger). Major regional hubs not yet in `js/destinations.js` (`Mirissa`, `Udawalawe`, `Haputale`, `Kudumbigala`, `Kataragama`, `Kumana`) are explicitly marked *(regional mention)* so Frontend Dev never renders broken links.

---

## 1. Corrected SEO Metadata & Structured Data Copy (`things-to-do.html`)

### HTML Meta Tags
- **`<title>` (59 chars):**
  `Things to Do in Sri Lanka — 22 Private Experiences | Ceylon Voyage`
- **`<meta name="description">` (158 chars):**
  `Explore 22 curated things to do in Sri Lanka — beaches, UNESCO heritage, wildlife, Ayurveda, cuisine & 7 thematic itineraries, privately guided year-round.`
- **`og:title`:**
  `Things to Do in Sri Lanka — 22 Curated Experiences & Private Routes | Ceylon Voyage`
- **`og:description`:**
  `From sunrise over Sigiriya and ethical safaris to Ceylon tea trails, Ayurveda, and sunlit dual-coast bays — 22 Sri Lanka experiences shaped privately by local planners.`
- **`twitter:title`:**
  `Things to Do in Sri Lanka — 22 Private Experiences | Ceylon Voyage`
- **`twitter:description`:**
  `22 curated Sri Lanka activities & thematic routes with dual-monsoon seasonal guides, insider local tips, and zero forced shop detours.`

### JSON-LD Structured Data Copy Updates
1. **`CollectionPage` description (replaces legacy 10-experience text):**
   `"Explore 22 curated Sri Lanka experiences, activities, and thematic private itineraries across 5 themes — Sun & Beach, UNESCO Heritage, Adventure, Ayurveda, Culinary Craft, Wildlife, and island-wide dual-monsoon routes arranged by Ceylon Voyage Sri Lanka."`
2. **`ItemList` schema recommendation (for Frontend Dev / SEO Specialist):**
   Populate an `ItemList` inside `CollectionPage.mainEntity` containing all 22 `ListItem` entries linking to `https://kanchu12345.github.io/agent/things-to-do.html#experience/<id>` with each item's exact title and upgraded card summary below.
3. **`FAQPage` schema recommendation:**
   Mark up all 6 questions and answers from **Section 6** as `FAQPage` JSON-LD on `things-to-do.html`.

---

## 2. Hero, Stats Strip & Private-Travel Promise Strip

### Hero Text Block
- **Breadcrumb:** `Home / Things to Do` *(fixes current label `"Experiences"` for URL/nav consistency)*
- **Eyebrow:** `CURATED PRIVATE EXPERIENCES · SRI LANKA`
- **H1:** `Things to Do in *Sri Lanka*`
- **Evocative Subtitle:** `Sunlit coastal bays, fifth-century sky citadels, misty highland trails, and quiet local corners — woven into one seamless private journey by people who call this island home.`
- **Stats Pill (3 Stats — accurately synced with metadata & `js/experiences.js`):**
  - `22` — `Curated Experiences`
  - `2` — `Collections`
  - `5` — `Travel Themes`

### Editorial Intro & Private-Travel Promise Strip (Immediately Below Hero)
- **Compact Editorial Intro (2 sentences):**
  `Sri Lanka rewards travelers who move at an unhurried rhythm. Rather than rushing from bus stop to souvenir warehouse, Ceylon Voyage weaves the experiences below into a single private route — timed to the island's two alternating monsoons and hosted by your dedicated local chauffeur-guide.`
- **4 Private-Travel Promise Micro-Items:**
  1. **100% Private Pacing** — `Your own AC vehicle & flexible start times`
  2. **Zero Forced Shop Detours** — `No commission spice, gem, or souvenir stops`
  3. **Ethical Wildlife & Marine Standards** — `No elephant riding · Vetted trackers & boats`
  4. **Dual-Monsoon Local Timing** — `Routed to calm seas & clear skies year-round`

### Header, Mobile Drawer & Footer Alignment Note (`SITE_CONFIG`)
- Align the top header nav with the 6-link navigation defined in `docs/homepage-copy-deck.md` (`Destinations`, `Things to Do`, `Tours ▾`, `Tailor-Made`, `Best Time`, `About`).
- Load `js/site-config.js` on `things-to-do.html` and replace all raw `[+94 XX XXX XXXX]`, `[info@ceylonvoyage.com]`, and `[Your Street Address, City, Sri Lanka]` strings with dynamic `SITE_CONFIG` bindings.
- **Clean Fallback Labels (when `SITE_CONFIG.contact` values are not yet filled):**
  - Mobile Drawer Contact Line: `Colombo Travel Desk · Online & WhatsApp Concierge` → links to `index.html#book-now`
  - Footer Contact Column: `Request a Private Callback` (`index.html#book-now`) · `Plan a Tailor-Made Route` (`index.html#trip-planner`) · `Colombo Desk · Mon–Sun (UTC+5:30)`

---

## 3. Top 3 Signature Spotlight & Filter Bar UI Copy

### Top Experiences Spotlight Header
- **Eyebrow:** `SIGNATURE ISLAND PILLARS`
- **H2:** `Where Most *Sri Lanka Journeys* Begin`
- **Sub-Lead:** `Three timeless ways travelers fall in love with the island — each endlessly adaptable to your season and pace.`
- **Counter Label:** `3 Signature Experiences`
- **Signature Card Badge Labels:** `★ Most Popular` (on `sun-and-beach`) · `Beaches & Coast` / `Heritage & Culture` / `Active Adventure`
- **Signature Card Hover / Bottom Cue:** `Explore Full Guide →`

### Collections, Themes, Season & Search Controls
- **Collections Tab Group (`aria-label="Browse experiences by collection"`):**
  - Tab 1: `Activities` *(badge: `12`)* — **Section Eyebrow:** `CURATED ISLAND ACTIVITIES` · **Section H2:** `Every Layer of *Ceylon*`
  - Tab 2: `Suggested Itineraries` *(badge: `7`)* — **Section Eyebrow:** `THEMATIC PRIVATE ROUTES` · **Section H2:** `Signature Journeys *to Shape Your Own*`
- **5 Theme Filter Pills (`aria-label="Filter by travel theme"`):**
  - `All Experiences` (`all`)
  - `Nature & Wildlife` (`nature`)
  - `Culture` (`culture`)
  - `Beaches` (`beaches`)
  - `Adventure` (`adventure`)
  - `Wellness` (`wellness`)
- **Season Filter Pills (`aria-label="Filter by best travel season"`):**
  - `All Year` (`all`)
  - `Nov – Apr · South, West & Hills` (`nov-apr`)
  - `May – Sep · East Coast & Dry Zone` (`may-sep`)
- **Quick Search Input:**
  - **Label (sr-only):** `Search Sri Lanka experiences or locations`
  - **Placeholder:** `Search experiences, e.g. Sigiriya, Ayurveda, whales, tea, Jaffna...`
  - **Clear Button `aria-label`:** `Clear search`
- **Dynamic Results Counter Templates:**
  - `Showing [N] of 12 curated activities` / `Showing [N] of 7 thematic itineraries`
  - `Showing [N] matches for "[QUERY]"`
- **Empty State Copy (when filter/search returns 0 items):**
  - **Headline:** `No exact match in this collection`
  - **Body:** `Try switching between Activities and Suggested Itineraries, clearing a season filter, or tell our Colombo planners what you have in mind — we arrange bespoke experiences island-wide.`
  - **Primary Reset Button:** `Show All Experiences`
  - **Secondary Link:** `Ask a Local Planner →` (`index.html#book-now`)
- **Standard Card Footer Cue:** `View Full Guide →` *(opens `#experience/<id>` sublink detail view)*

---

## 4. All 22 Experiences & Full 9-Block Sublink Detail Copy (`#experience/<id>`)

> **Frontend Wiring Note:** Every experience ID below matches `js/experiences.js` 1:1. Clicking any card updates the URL hash to `things-to-do.html#experience/<id>` (shareable and deep-linkable) and renders Blocks 1–9 cleanly. For the 4 itineraries previously missing `days` badges (`suggested-itineraries`, `rejuvenating-sri-lanka`, `romantic-sri-lanka`, `northern-sri-lanka`), exact `days` badge copy is provided below for visual consistency across the grid.

---

### Collection A: Top Signature Experiences (3 Items)

---

#### 01. `sun-and-beach` — Sun & Beach
- **Sublink Hash:** `#experience/sun-and-beach`
- **Collection / Themes:** Signature Experience (`isSignature: true`, `isPopular: true`) · `beaches`

##### Card Copy
- **Card Badge(s):** `★ Most Popular` · `Beaches`
- **Duration Chip:** `2–5 Days`
- **Best Time Chip:** `Year-round (coast matched)`
- **Card Summary:** `Palm-fringed southern bays from November to April, and glassy turquoise east-coast lagoons from May to September — matched to the island's sunniest shore.`
- **Card CTA:** `Explore Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Signature Experiences / Sun & Beach`
   - **Headline:** `Sun & Beach`
   - **Sub-Tagline:** `Two alternating Indian Ocean coastlines, calm warm water twelve months a year.`
2. **Rich Editorial Overview**
   Sri Lanka's 1,340 kilometers of shoreline offer far more than a single beach season. Because two gentle monsoons alternate across the island, one coast always opens into clear blue water while the other rests — from the golden reef-sheltered crescents of Bentota, Unawatuna, and Weligama in the northern winter to the mirror-flat turquoise lagoons of Pasikudah and Nilaveli through the European summer.

   With private planning, a coastal stay becomes the natural exhale after days in the Cultural Triangle and cool tea hills. Whether you prefer barefoot boutique villas, beginner surf lessons, coral reef snorkeling, or ethical dawn excursions in search of blue whales, we match your dates to the calmest stretch of sand.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `2–5 Days` *(ideal coastal finale after highlands & heritage)*
   - **Best Months:** `Year-round (coast-dependent): South & West Coast Nov–Apr (Mirissa blue whales Nov–Apr); East Coast May–Sep (Trincomalee, Pasikudah, Arugam Bay; Trincomalee whales Mar–Aug)`
   - **Physical Pace & Ideal Travelers:** `Easy / Relaxed · Couples, Honeymooners, Families, Solo Travelers, Seniors`
   - **Private Format:** `Weather-matched private coastal routing & vetted marine operators`
4. **Top Sri Lanka Locations**
   - **Bentota & Unawatuna (Southwest):** Wide golden sands, tranquil mangrove rivers, boutique beachfront resorts, and sheltered swimming bays close to Galle Fort.
   - **Weligama & Mirissa** *(Mirissa: regional mention)* **(South):** Mellow sandy-bottom beginner surf breaks, palm-crowned headlands, and seasonal blue-whale corridors.
   - **Nilaveli & Trincomalee (Northeast):** Powdery white beaches paired with coral-reef snorkeling around Pigeon Island Marine National Park.
   - **Pasikudah & Arugam Bay (East):** Ultra-shallow, reef-protected lagoon swimming ideal for young families in Pasikudah, and world-famous right-hand surf breaks in Arugam Bay.
5. **Top Highlights / Sub-Activities**
   - Reef snorkeling among blacktip reef sharks and green sea turtles at Pigeon Island (May–Sep) or Hikkaduwa (Nov–Apr).
   - Ethical dawn marine cruises spotting blue whales and pods of spinner dolphins from accredited, low-disturbance boats.
   - Gentle longboard surf coaching in Weligama Bay or point-break sessions along Arugam Bay's sunlit eastern arc.
   - Golden-hour catamaran sails, Bentota River mangrove boat safaris, and unhurried sunset dinners along Galle Fort's ramparts.
6. **Insider Local Tip**
   Never book both coasts in the same week without checking monsoon winds: southwest swells make Mirissa and Unawatuna rough in July while Pasikudah is as flat as glass. For whale watching, always choose an accredited operator that keeps a respectful parallel distance and never races or boxes in whales.
7. **What Ceylon Voyage Arranges**
   - Monsoon-matched coast and boutique beachfront villa curation tailored to your exact travel month.
   - Private air-conditioned highway transfers connecting inland safaris or tea estates smoothly to the sea.
   - Vetted, safety-equipped ethical whale-watching, reef snorkeling, and private surf-lesson partners.
   - Seamless sunset pairings with Galle Dutch Fort, coastal cinnamon estates, or river mangrove excursions.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `bentota` · `unawatuna` · `weligama` · `nilaveli` · `pasikudah` · `arugam-bay`
   - **Regional Mention (text only):** Mirissa
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip` *(adds `sun-and-beach` to wishlist / trip shortlist)*
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=sun-and-beach`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=sun-and-beach`; pre-filled message: `"Hello Ceylon Voyage, I'd love advice on the best Sri Lanka beach coast for my travel dates (Sun & Beach)."`)*

---

#### 02. `sri-lankan-heritage` — Sri Lankan Heritage
- **Sublink Hash:** `#experience/sri-lankan-heritage`
- **Collection / Themes:** Signature Experience (`isSignature: true`) · `culture`

##### Card Copy
- **Card Badge(s):** `Culture`
- **Duration Chip:** `2–4 Days`
- **Best Time Chip:** `Jan – Sep (Dry Cultural Triangle)`
- **Card Summary:** `Over 2,500 years of living Buddhist capitals, fifth-century sky citadels, gilded cave monasteries, and coral-stone Dutch ramparts explored before the crowds arrive.`
- **Card CTA:** `Explore Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Signature Experiences / Sri Lankan Heritage`
   - **Headline:** `Sri Lankan Heritage`
   - **Sub-Tagline:** `Two and a half millennia of royal citadels, living temples, and maritime forts.`
2. **Rich Editorial Overview**
   Few islands concentrate so many UNESCO World Heritage wonders within comfortable private drives. Across Sri Lanka's Cultural Triangle, ancient hydraulic kingdoms still frame daily village life — massive brick stupas older than Rome's Colosseum, a fifth-century royal palace perched atop a sheer granite monolith at Sigiriya, and rock-cut granite Buddhas standing quietly in Polonnaruwa's forest shade.

   South and upland, history shifts into Kandy's royal lakefront rituals and Galle Fort's seventeenth-century coral-stone bastions. Exploring with a private chauffeur-guide and licensed heritage storytellers means arriving at sunrise light, moving at your own curiosity, and hearing the human stories behind every carved moonstone.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `2–4 Days` *(Cultural Triangle core, or woven across 7–10 days with Kandy & Galle)*
   - **Best Months:** `Year-round; driest January – September across the Cultural Triangle. Galle Fort is sunniest Nov–Apr; Kandy shines Dec–Apr & Jul–Aug (Esala Perahera)`
   - **Physical Pace & Ideal Travelers:** `Moderate (~1,200 steps at Sigiriya & Dambulla incline; flat cycling/driving in Polonnaruwa & Anuradhapura) · Culture Seekers, Couples, Families, Solo Travelers, Photographers`
   - **Private Format:** `Private AC vehicle, early-access timing & licensed heritage/archaeological guides`
4. **Top Sri Lanka Locations**
   - **Sigiriya & Dambulla:** Fifth-century UNESCO Lion Rock sky citadel and the first-century BCE gilded mural caves of Dambulla.
   - **Anuradhapura:** Sri Lanka's foundational sacred capital (4th century BCE), home to the revered Jaya Sri Maha Bodhi tree and towering brick dagobas.
   - **Polonnaruwa:** Twelfth-century medieval capital best explored by bicycle between the Royal Palace, Vatadage, and Gal Vihara stone sculptures.
   - **Kandy & Galle Fort:** The last Sinhalese royal hill kingdom and Asia's best-preserved Dutch maritime fortress overlooking the southern sea.
5. **Top Highlights / Sub-Activities**
   - First-light ascent of Sigiriya Lion Rock past water gardens and fresco galleries, with optional sunset views from neighboring Pidurangala Rock.
   - Shaded morning bicycle ride along Polonnaruwa's monastic avenues and ancient stone irrigation tanks.
   - Witnessing the atmospheric evening *Thevava* drum and ceremonial offering at Kandy's Temple of the Sacred Tooth Relic.
   - Golden-hour rampart walk through Galle Fort's lighthouse bastion, Dutch Reformed Church, and quiet colonial lanes.
6. **Insider Local Tip**
   Enter Sigiriya right as the gates open around 6:30–7:00 AM to climb in cool morning shade well ahead of midday tour coaches. Pack lightweight cotton socks for sun-warmed stone courtyards and a breathable shawl covering shoulders and knees for active shrines — hats and shoes come off at temple thresholds, and never pose with your back to a Buddha statue.
7. **What Ceylon Voyage Arranges**
   - Early-morning timed site starts and pre-arranged site tickets so you spend time exploring, not queuing.
   - Licensed national/site heritage guides who bring ancient Sinhalese engineering and colonial history vividly to life.
   - Pre-fitted quality bicycles in Polonnaruwa with your AC vehicle shadowing nearby for chilled water and rests.
   - Thoughtful heritage lodge selection in the Cultural Triangle to minimize daily unpacking.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `sigiriya` · `dambulla` · `anuradhapura` · `polonnaruwa` · `kandy` · `galle`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=sri-lankan-heritage`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=sri-lankan-heritage`; pre-filled message: `"Hello Ceylon Voyage, I'd like to include Sri Lankan Heritage sites in my private route."`)*

---

#### 03. `adventure-and-sports` — Adventure & Sports
- **Sublink Hash:** `#experience/adventure-and-sports`
- **Collection / Themes:** Signature Experience (`isSignature: true`) · `adventure`

##### Card Copy
- **Card Badge(s):** `Adventure`
- **Duration Chip:** `1–3 Days`
- **Best Time Chip:** `Year-round (by discipline)`
- **Card Summary:** `Kelani rainforest rapids, mist-wreathed Knuckles & Ella ridge trails, flat-water Kalpitiya kitesurfing lagoons, and dual-coast Indian Ocean surf breaks.`
- **Card CTA:** `Explore Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Signature Experiences / Adventure & Sports`
   - **Headline:** `Adventure & Sports`
   - **Sub-Tagline:** `Rainforest white water, cloud-forest ridges, and trade-wind lagoons across one island.`
2. **Rich Editorial Overview**
   Sri Lanka's sudden shift from sea level to 2,500-meter mountain plateaus turns a compact island into a remarkably varied outdoor playground. Within a single week you can paddle Grade 3 rapids through lowland rainforest in Kitulgala, walk high tea ridges along the Pekoe Trail or UNESCO Knuckles Range, and chase steady trade winds across Kalpitiya's flat kitesurfing lagoons.

   The key to effortless adventure here is local safety and seasonal timing. We pair you exclusively with certified outfitters, experienced mountain trackers, and private luggage-carrying support vehicles so every active day ends at a hot shower and a calm boutique lodge.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `1–3 Days` *(per adventure hub, or linked into an active multi-stop circuit)*
   - **Best Months:** `Year-round by discipline: Hiking (Ella, Horton Plains, Knuckles) Jan–Apr & Jul–Sep · Kitulgala Rafting May–Dec (peak Grade 3–4 Jun–Aug; gentler Grade 2–3 Jan–Apr) · Kalpitiya Kitesurf Mid-May–Oct (strong SW wind) & Mid-Dec–Mar (lighter NE wind) · Surf Nov–Apr South / May–Sep East`
   - **Physical Pace & Ideal Travelers:** `Moderate to Active · Active Couples, Adventure Travelers, Teen Families, Solo Explorers`
   - **Private Format:** `Safety-vetted adventure outfitters + private luggage & vehicle support`
4. **Top Sri Lanka Locations**
   - **Kitulgala:** Kelani River white-water rafting, natural rock-slide canyoning, waterfall abseiling, and rainforest trails.
   - **Ella & Knuckles Mountain Range:** Sunrise ridge treks on Ella Rock, Little Adam's Peak, Pekoe Trail tea stages, and UNESCO Knuckles cloud-forest expeditions.
   - **Kalpitiya:** Asia's standout flat-water kitesurfing peninsula alongside Bar Reef scuba diving and snorkeling.
   - **Arugam Bay & Weligama:** Internationally celebrated east-coast point breaks (May–Sep) and gentle south-coast beginner surf bays (Nov–Apr).
5. **Top Highlights / Sub-Activities**
   - Guided Kelani River white-water rafting and canyon confidence jumps in Kitulgala's emerald gorge.
   - Dawn guided ridge walks across Ella's tea slopes or remote terraced villages inside the Knuckles Mountain Range.
   - Multi-day IKO-certified kitesurf coaching on Kalpitiya Lagoon's butter-flat shallows.
   - Sunrise hot-air balloon flights drifting silently above Dambulla and Kandalama's jungle reservoirs (Nov–Apr).
   - Guided wreck and coral-reef scuba dives off Hikkaduwa, Unawatuna, Trincomalee, or Batticaloa.
6. **Insider Local Tip**
   Always verify upstream hydro-dam water releases in Kitulgala through a certified operator rather than roadside touts, and bring a licensed local mountain tracker for Knuckles Range or Pekoe Trail routes where dense highland mist can sweep across ridges after 11:00 AM.
7. **What Ceylon Voyage Arranges**
   - Safety-certified local outfitters with inspected helmets, PFDs, harnesses, and trained river/mountain guides.
   - Private vehicle and luggage support meeting you smoothly at trailheads and river finish points.
   - Weather-smart discipline matching and flexible swap options if mountain rain rolls in.
   - Recovery-minded lodge pairings with warm showers, hearty Sri Lankan meals, or post-trek spa stops.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `kitulgala` · `ella` · `knuckles-range` · `kalpitiya` · `arugam-bay` · `weligama`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=adventure-and-sports`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=adventure-and-sports`; pre-filled message: `"Hello Ceylon Voyage, I'd like to build an active Sri Lanka adventure itinerary (Adventure & Sports)."`)*

---

### Collection B: Curated Activities (12 Items)

---

#### 04. `things-to-see` — Things to See *(Editorial Subtitle: Iconic Sights & Scenic Drives)*
- **Sublink Hash:** `#experience/things-to-see`
- **Collection / Themes:** Activity · `nature`, `culture`, `adventure`

##### Card Copy
- **Card Badge(s):** `Nature & Wildlife · Culture`
- **Duration Chip:** `Half Day – Full Day`
- **Best Time Chip:** `Year-round`
- **Card Summary:** `Sri Lanka's postcard landmarks and quiet roadside viewpoints — the misty Nanu Oya–Ella railway, Nine Arch Bridge, World's End, and thundering highland falls at your own rhythm.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Things to See`
   - **Headline:** `Things to See`
   - **Sub-Tagline:** `Iconic highland railways, sheer mountain drops, and quiet scenic detours without the rush.`
2. **Rich Editorial Overview**
   Some of Sri Lanka's finest moments happen in motion — watching blue carriages curve across the stone arches of Demodara's Nine Arch Bridge, peering down an 880-meter sheer escarpment at Horton Plains before the clouds rise, or pulling over along a winding hill pass for freshly cut king coconut beside a hidden waterfall.

   Traveling privately transforms these celebrated sights from crowded checklists into calm, photogenic memories. Your chauffeur-guide times each viewpoint for soft morning light and handles every logistical thread — including carrying your suitcases by car while you step aboard the scenic highland train.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `Half Day – Full Day` *(or woven naturally into every transit day)*
   - **Best Months:** `Year-round (Highland panoramas like World's End are clearest Jan–Apr before 9:30 AM; waterfalls run fullest May–Nov)`
   - **Physical Pace & Ideal Travelers:** `Easy to Moderate · First-Time Visitors, Couples, Families, Photographers, Seniors`
   - **Private Format:** `Private AC vehicle with flexible scenic stops + reserved highland rail coordination`
4. **Top Sri Lanka Locations**
   - **Nanu Oya to Ella Highland Railway:** The dramatic three-hour mountain-loop section curving through cloud forests, tunnels, and the Nine Arch Bridge.
   - **Horton Plains & Nuwara Eliya:** World's End cliff drop, Baker's Falls, Ramboda Falls, and emerald single-origin tea slopes.
   - **Sigiriya & Pidurangala:** Volcanic granite monolith rising 200 meters above ancient irrigation tanks and jungle canopy.
   - **Galle Lighthouse & Dondra Head:** Historic whitewashed maritime beacons framing Sri Lanka's southernmost coastline.
5. **Top Highlights / Sub-Activities**
   - Riding the most scenic three-hour segment of the highland railway from Nanu Oya to Ella with luggage delivered straight to your hotel.
   - Catching the morning train gliding across Ella's Nine Arch Bridge from a quiet hillside path above the tracks.
   - Dawn arrival at Horton Plains for crisp, mist-free views across World's End escarpment and Baker's Falls.
   - Unhurried roadside pauses at Ramboda and St. Clair's Falls, historic bridges, and panoramic tea-valley lookouts.
6. **Insider Local Tip**
   Skip the tiring seven-hour full rail journey from Kandy and board instead at **Nanu Oya (near Nuwara Eliya) to Ella** (~3 hours). You get the steepest mountain viaducts, tea-blanketed valleys, and tunnels with zero fatigue — while your chauffeur drives ahead with your suitcases and greets you right on the platform at Ella.
7. **What Ceylon Voyage Arranges**
   - Advance monitoring and reservation assistance for scenic hill-country train seats (within Sri Lanka Railways' 30-day release window).
   - Seamless door-to-door luggage transfer by private AC car on your rail day.
   - Sunrise and golden-hour timing strategy for every viewpoint, avoiding midday glare and coach traffic.
   - Unscripted local scenic stops whenever a misty valley or roadside fruit stall catches your eye.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `ella` · `nuwara-eliya` · `horton-plains` · `sigiriya` · `galle` · `matara`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=things-to-see`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=things-to-see`; pre-filled message: `"Hello Ceylon Voyage, I'd love to include Sri Lanka's iconic sights and the Nanu Oya–Ella scenic train in my trip."`)*

---

#### 05. `pilgrimage` — Pilgrimage
- **Sublink Hash:** `#experience/pilgrimage`
- **Collection / Themes:** Activity · `culture`

##### Card Copy
- **Card Badge(s):** `Culture`
- **Duration Chip:** `1–3 Days` *(or 5–11 Days full circuit)*
- **Best Time Chip:** `Year-round (Adam's Peak Dec–May)`
- **Card Summary:** `Living multi-faith devotion across Kandy's Sacred Tooth Relic, lantern-lit ascents of Adam's Peak, Anuradhapura's ancient Bodhi tree, and revered Hindu & Ramayana shrines.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Pilgrimage`
   - **Headline:** `Pilgrimage`
   - **Sub-Tagline:** `Sacred Buddhist sanctuaries, clifftop Hindu kovils, and mountain trails walked for centuries.`
2. **Rich Editorial Overview**
   Devotion in Sri Lanka is never behind velvet rope — it breathes through morning lotus offerings, rhythmic *hevisi* temple drums, coastal Hindu chariot festivals, and quiet candlelit mountain steps. Across the island, Buddhist stupas, vibrant Dravidian kovils, historic churches, and revered Ramayana shrines share the same gentle spirit of welcome.

   Whether you are planning a respectful multi-generational Ramayana circuit, attending evening *pooja* in Kandy, or ascending Adam's Peak beneath a river of lanterns, Ceylon Voyage arranges calm daily pacing, accurate ritual timings, and thoughtful cultural guidance from start to finish.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `1–3 Days` *(focused sacred circuit) or `5–11 Days` (complete Buddhist or Ramayana pilgrimage)*
   - **Best Months:** `Year-round for temples; Adam's Peak (Sri Pada) pilgrimage season is strictly December (Unduvap Poya) to May (Vesak Poya), clearest Jan–Mar (off-season Jun–Nov trails are unlit and stormy). Kandy Esala Perahera & Nallur Festival occur Jul–Aug`
   - **Physical Pace & Ideal Travelers:** `Easy & elder-friendly for temple circuits; Challenging/Active for Adam's Peak (~5,500 steps, 3–4 hrs up, 2–3 hrs down) · Spiritual Seekers, Multi-Generational Families, Cultural Travelers`
   - **Private Format:** `Respectful private chauffeur-guide, pooja-timed schedule & optional vegetarian routing`
4. **Top Sri Lanka Locations**
   - **Kandy (Sri Dalada Maligawa):** The Sacred Temple of the Tooth Relic, resonating with dawn and dusk *Thevava* drumming ceremonies.
   - **Adam's Peak (Sri Pada, 2,243m):** Multi-faith highland summit revered across Buddhist, Hindu, Christian, and Islamic traditions.
   - **Anuradhapura & Mihintale:** The sacred Jaya Sri Maha Bodhi tree (planted 3rd century BCE) and the hilltop cradle of Sri Lankan Buddhism.
   - **Trincomalee & Jaffna (plus Kataragama):** Dramatic clifftop Thirukoneswaram Kovil, Jaffna's golden Nallur Kandaswamy Kovil, highland Seetha Amman Temple, and Kataragama's evening rituals *(Kataragama: regional mention)*.
5. **Top Highlights / Sub-Activities**
   - Attending dawn or evening *Thevava* drum offerings at Kandy's Temple of the Sacred Tooth Relic.
   - Lantern-lit 2:00 AM ascent of Adam's Peak (Dec–May) to watch the triangular shadow of the mountain stretch across the clouds at sunrise.
   - Quiet barefoot meditation beside Anuradhapura's 2,300-year-old Jaya Sri Maha Bodhi tree.
   - Respectful visits to Trincomalee's Thirukoneswaram Kovil, Nuwara Eliya's Seetha Amman shrine, and evening fire rituals at Kataragama *(regional mention)* or Nallur.
6. **Insider Local Tip**
   If climbing Adam's Peak, choose a **weekday between January and March** and avoid Poya (full-moon) public holidays and weekends, when thousands of local pilgrims create slow queues on the upper steps. Wear modest white or muted attire covering shoulders and knees at every temple, and ask before photographing worshippers or monks.
7. **What Ceylon Voyage Arranges**
   - Exact daily scheduling around temple *pooja* and *Thevava* ritual hours so shrines are open and serene.
   - Comfortable, elder-paced vehicle routing with minimal walking where needed and cool rest stops.
   - Clean pure-vegetarian or *satvik* dining recommendations along your entire pilgrimage route on request.
   - Multilingual local chauffeur-guides (English, Sinhala, Tamil, and Hindi available on request).
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `kandy` · `adams-peak` · `anuradhapura` · `trincomalee` · `jaffna` · `nuwara-eliya`
   - **Regional Mention (text only):** Kataragama
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=pilgrimage`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=pilgrimage`; pre-filled message: `"Hello Ceylon Voyage, I'd like help planning a respectful Sri Lanka pilgrimage or Ramayana route."`)*

---

#### 06. `ayurveda` — Ayurveda
- **Sublink Hash:** `#experience/ayurveda`
- **Collection / Themes:** Activity · `wellness`

##### Card Copy
- **Card Badge(s):** `Wellness`
- **Duration Chip:** `1–14 Days`
- **Best Time Chip:** `Year-round (Monsoon ideal for detox)`
- **Card Summary:** `Authentic physician-led Sri Lankan Ayurveda and classical Panchakarma rooted in 3,000 years of herbal healing — exclusively at accredited residential sanctuaries.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Ayurveda`
   - **Headline:** `Ayurveda`
   - **Sub-Tagline:** `Physician-led Sri Lankan herbal healing, dosha balance, and unhurried restoration.`
2. **Rich Editorial Overview**
   Long before wellness became a travel trend, Sri Lanka nurtured *Hela Wedakama* and classical Ayurveda — a complete medical tradition built on pulse diagnosis, freshly decocted forest herbs, warm medicated oils, and mindful nutrition tailored to your individual constitution (*Vata, Pitta,* or *Kapha*).

   True Ayurveda is unhurried and deeply personal. Rather than generic roadside massages, Ceylon Voyage connects you only with Department of Ayurveda–registered sanctuaries along Beruwala's calm coast, Kandy's medicinal hillsides, and Dambulla's quiet dry-zone jungles — whether for a restorative two-day introduction or a full seven- to fourteen-day Panchakarma retreat.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `1 Day` *(introductory doctor consultation & therapy) or `3–14 Days` (authentic Panchakarma programs require 7–14 days)*
   - **Best Months:** `Year-round. Classical Ayurveda considers the southwest monsoon (May–Sep) optimal for deep Panchakarma detox as cooler humid air opens pores; Nov–Apr pairs treatments with sunny beach lounging`
   - **Physical Pace & Ideal Travelers:** `Very Easy / Restorative · Solo Wellness Seekers, Couples, Burnout Recovery, Seniors`
   - **Private Format:** `Vetted Department of Ayurveda–registered sanctuaries & private transfers`
4. **Top Sri Lanka Locations**
   - **Beruwala & Bentota:** Sri Lanka's storied coastal home of accredited residential Ayurveda retreats set inside shaded palm gardens.
   - **Kandy & Central Foothills:** Cool hillside wellness sanctuaries surrounded by living medicinal plant groves and birdlife.
   - **Dambulla & Cultural Triangle:** Secluded eco-lodge Ayurveda pavilions tucked into quiet dry-zone forests near Sigiriya.
   - **Unawatuna & Deep South:** Intimate ocean-breeze wellness villas pairing classical therapies with gentle sunrise yoga.
5. **Top Highlights / Sub-Activities**
   - Private one-on-one pulse and *dosha* consultation with a qualified Ayurvedic physician (*Vaidya*).
   - Warm medicated herbal oil *Abhyanga* four-hand massage and calming *Shirodhara* continuous oil pour.
   - Traditional *Swedana* herbal steam baths, medicinal leaf poultices (*Pinda Sweda*), and restorative herbal infusions.
   - Freshly cooked, dosha-balanced Ayurvedic menus paired with gentle morning yoga and pranayama breathwork.
6. **Insider Local Tip**
   Always distinguish **registered, doctor-led Ayurveda retreats** (accredited by Sri Lanka's Department of Ayurveda) from casual roadside "Ayurveda massage" parlors or commission spice-garden rubdowns. Even if you only have two or three days, booking consecutive sessions at a vetted sanctuary yields far deeper benefits than scattered one-off treatments.
7. **What Ceylon Voyage Arranges**
   - Curated matching with accredited coastal or hillside Ayurveda sanctuaries suited to your comfort tier and stay length.
   - Seamless private transfers integrating a 2–5 day restorative sanctuary stay before or after your island tour.
   - Pre-arrival coordination with the resort's Ayurvedic doctor for dietary notes or specific wellness goals.
   - Strict zero tourist-parlor or commission spice-garden detours.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `beruwala` · `bentota` · `kandy` · `dambulla` · `unawatuna`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=ayurveda`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=ayurveda`; pre-filled message: `"Hello Ceylon Voyage, I'm interested in an authentic doctor-led Ayurveda stay in Sri Lanka."`)*

---

#### 07. `spa-and-wellness` — Spa & Wellness
- **Sublink Hash:** `#experience/spa-and-wellness`
- **Collection / Themes:** Activity · `wellness`

##### Card Copy
- **Card Badge(s):** `Wellness`
- **Duration Chip:** `2 Hours – 3 Days`
- **Best Time Chip:** `Year-round`
- **Card Summary:** `Contemporary boutique spa rituals, tea-country forest sanctuaries, sunrise coastal yoga, and post-flight jet-lag recovery crafted to soften every stage of your journey.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Spa & Wellness`
   - **Headline:** `Spa & Wellness`
   - **Sub-Tagline:** `Tea-estate sanctuaries, oceanfront yoga shalas, and unhurried botanical spa rituals.`
2. **Rich Editorial Overview**
   Distinct from multi-week clinical Ayurveda, Sri Lanka's contemporary spa and wellness scene is designed for effortless indulgence between adventures. Imagine easing off a long-haul flight in Colombo with a warm Ceylon cinnamon and sandalwood ritual, greeting dawn with private breathwork overlooking Ella's misty valleys, or unwinding in a candlelit beachfront pavilion after hiking Horton Plains.

   We weave these quiet restorative pauses directly into your itinerary's natural rhythm — reserving only vetted boutique hotel spas, estate wellness decks, and private villa instructors so you step back onto the road feeling completely renewed.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `2 Hours – 3 Days` *(effortlessly added on arrival day, post-trek afternoons, or beach finale)*
   - **Best Months:** `Year-round (Boutique estate & hotel spas operate daily; open-air coastal yoga shalas shine Nov–Apr South Coast & May–Sep East Coast)`
   - **Physical Pace & Ideal Travelers:** `Very Easy / Restorative · Honeymooners, Couples, Luxury Travelers, Solo Travelers, Post-Trek Recovery`
   - **Private Format:** `Vetted boutique spa reservations & private villa yoga/sound-healing sessions`
4. **Top Sri Lanka Locations**
   - **Nuwara Eliya & Ella:** Misty hillside tea-estate spas, valley-view yoga decks, and antioxidant Ceylon green-tea wraps.
   - **Galle, Unawatuna & Weligama:** Intimate oceanfront yoga shalas, sunset sound healing, and barefoot villa spa pavilions.
   - **Bentota & Beruwala:** River-and-sea luxury resort spas blending native jasmine, lemongrass, and sandalwood botanicals with modern bodywork.
   - **Colombo:** Refined architectural urban sanctuaries ideal for smoothing out jet lag on arrival or before a late-night flight home.
5. **Top Highlights / Sub-Activities**
   - Restorative 90-minute arrival massage in Colombo or Negombo to reset your clock after an overnight flight.
   - Private sunrise yoga, meditation, or Tibetan sound-healing sessions overlooking Ella Gap or southern palm groves.
   - Botanical Ceylon tea, roasted coffee, cinnamon, and jasmine body scrubs in quiet estate treatment suites.
   - Couples' twilight spa rituals with warm floral baths inside boutique coastal villas.
6. **Insider Local Tip**
   Book your first spa session on **Day 1 after landing** or the afternoon immediately following your **Sigiriya or Horton Plains climb**. Scheduling recovery on active transit days transforms a classic sightseeing loop into a genuinely luxurious holiday.
7. **What Ceylon Voyage Arranges**
   - Priority bookings at vetted boutique hotel and tea-estate spas (never unverified roadside parlors).
   - Private certified yoga, mindfulness, or sound-healing teachers arranged at your villa or lodge.
   - Thoughtful daily pacing with generous unscheduled afternoons so wellness never feels squeezed between sights.
   - Special honeymoon and anniversary touches such as sunset floral baths and private herbal tea service.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `bentota` · `unawatuna` · `ella` · `nuwara-eliya` · `galle` · `colombo`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=spa-and-wellness`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=spa-and-wellness`; pre-filled message: `"Hello Ceylon Voyage, I'd like to include boutique spa and yoga stops in my Sri Lanka itinerary."`)*

---

#### 08. `eco-tourism` — Eco Tourism
- **Sublink Hash:** `#experience/eco-tourism`
- **Collection / Themes:** Activity · `nature`, `adventure`

##### Card Copy
- **Card Badge(s):** `Nature & Wildlife · Adventure`
- **Duration Chip:** `1–3 Days`
- **Best Time Chip:** `Year-round (Minneriya Jul–Oct)`
- **Card Summary:** `UNESCO virgin rainforest walks in Sinharaja, cloud-forest treks in Knuckles, ethical non-crowding wildlife safaris, and community-led lagoon & village immersions.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Eco Tourism`
   - **Headline:** `Eco Tourism`
   - **Sub-Tagline:** `Low-impact rainforest immersion, ethical wildlife tracking, and living village hospitality.`
2. **Rich Editorial Overview**
   Ranked among the world's richest biodiversity hotspots, Sri Lanka shelters extraordinary endemic life inside surprisingly intimate wildernesses. Within Sinharaja's UNESCO virgin rainforest, mixed-species flocks of Sri Lanka Blue Magpies and Red-faced Malkohas flash beneath towering dipterocarp canopies; further north, wild elephants gather by the hundreds along Minneriya's receding dry-season waters while elusive leopards pad quietly around Wilpattu's natural forest lakes.

   Ceylon Voyage treats wildlife and rural communities with deep respect. We partner exclusively with naturalist trackers, eco-certified lodges, and safari jeep drivers who hold back from crowds — and we uphold a firm no-elephant-riding, observation-only conservation code across every itinerary.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `1–3 Days` *(per eco-region)*
   - **Best Months:** `Year-round by ecosystem: Sinharaja & Knuckles driest Jan–Apr & Aug–Sep · Minneriya Elephant Gathering Jul–Oct · Wilpattu Feb–Oct (peaks May–Sep) · Bundala migratory birds Sep–Mar · Yala Feb–Jul (Block 1 closes briefly Sep/Oct for conservation)`
   - **Physical Pace & Ideal Travelers:** `Easy (private 4×4 safaris, mangrove boats) to Moderate (rainforest & Knuckles foot trails) · Nature Lovers, Birdwatchers, Wildlife Photographers, Eco-Conscious Families, Solo Travelers`
   - **Private Format:** `Licensed naturalist trackers, ethical private 4×4 jeeps & direct community hosts`
4. **Top Sri Lanka Locations**
   - **Sinharaja Forest Reserve:** UNESCO World Heritage lowland rainforest harboring over 95% of Sri Lanka's endemic bird species.
   - **Knuckles Mountain Range:** UNESCO cloud-forest peaks, remote terraced rice hamlets, rare amphibians, and misty waterfalls.
   - **Wilpattu, Minneriya & Bundala National Parks:** Tranquil *willu* lake leopard territory in Wilpattu, the dry-season Minneriya Gathering, and Ramsar wetland birding in Bundala.
   - **Horton Plains & Bentota/Muthurajawela Mangroves:** High-altitude montane cloud plateau and lush coastal mangrove waterways.
5. **Top Highlights / Sub-Activities**
   - Guided dawn foot-trails through Sinharaja's primary canopy alongside a seasoned local ornithologist and tracker.
   - Private ethical 4×4 jeep safaris in Wilpattu, Minneriya, or Yala with drivers who avoid jeep-crowding and respect wildlife distance rules.
   - Traditional village immersion near Sigiriya: quiet lake catamaran crossing, chenna farm walk, and wood-fired clay-pot home lunch.
   - Mangrove kayaking and observation-only sea-turtle conservation education (strictly avoiding commercial hatchling-handling tanks).
6. **Insider Local Tip**
   In Sinharaja Rainforest, wear lightweight long trousers and pull on **leech socks** (readily supplied by your local guide) alongside binoculars — endemic mixed feeding flocks sweep briskly through the mid-canopy. Everywhere on the island, decline elephant rides and "touch-the-baby-turtle" tanks in favor of wild, respectful observation.
7. **What Ceylon Voyage Arranges**
   - Accredited local naturalists and wildlife trackers matched to birding, photography, or family curiosity.
   - Vetted private safari jeep drivers committed to park speed limits, quiet engines, and zero animal harassment.
   - Eco-conscious rainforest lodges and direct-to-family village partnerships where tourism revenue stays local.
   - Ethical wildlife briefing and seasonal park selection (e.g., routing smoothly around Yala's brief Sep/Oct closure).
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `sinharaja` · `knuckles-range` · `wilpattu` · `minneriya` · `bundala` · `horton-plains` · `yala`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=eco-tourism`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=eco-tourism`; pre-filled message: `"Hello Ceylon Voyage, I'd love to plan ethical wildlife safaris and rainforest walks in Sri Lanka (Eco Tourism)."`)*

---

#### 09. `shopping` — Shopping
- **Sublink Hash:** `#experience/shopping`
- **Collection / Themes:** Activity · `culture`

##### Card Copy
- **Card Badge(s):** `Culture`
- **Duration Chip:** `Half Day (3–4 Hours)`
- **Best Time Chip:** `Year-round`
- **Card Summary:** `Contemporary Sri Lankan design houses, Barefoot handloom textiles, Galle Fort linen ateliers, historic Pettah lanes, and Lion-Logo single-estate Ceylon tea — zero forced detours.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Shopping`
   - **Headline:** `Shopping`
   - **Sub-Tagline:** `Contemporary Colombo design, Galle Fort ateliers, and pure Lion-Logo Ceylon tea — strictly on your terms.`
2. **Rich Editorial Overview**
   Shopping in Sri Lanka is a delight when you know where island designers and growers truly shine. Skip the anonymous roadside souvenir warehouses and spend an unhurried afternoon discovering Colombo's celebrated Barefoot handwoven cottons, Paradise Road's tropical homeware, the Good Market's ethical local makers, or Galle Fort's independent linen, leather, and architecture bookshops.

   Because Ceylon Voyage upholds a strict **Zero Forced Shop Detours Guarantee**, we never steer you into commission showrooms. You browse only the fixed-price boutiques, vibrant markets, and estate tea shops you choose, with your chauffeur waiting calmly outside to stow every parcel safely in the car.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `Half Day (3–4 Hours)`
   - **Best Months:** `Year-round (Colombo & Kandy boutiques operate in any weather; Galle Fort cobblestone strolling is sunniest Nov–Apr)`
   - **Physical Pace & Ideal Travelers:** `Easy · Design Lovers, Couples, Families, Final-Day Gift Shoppers`
   - **Private Format:** `100% guest-led stops · Zero commission detours · Secure private vehicle storage`
4. **Top Sri Lanka Locations**
   - **Colombo:** Barefoot Gallery handlooms, Paradise Road homeware, Dutch Hospital Shopping Precinct, Good Market ethical collectives, and Pettah's atmospheric spice bazaar.
   - **Galle Fort:** Independent tropical linen boutiques, contemporary Sri Lankan art galleries, fine photography books, and artisanal ateliers along Pedlar and Church Streets.
   - **Kandy:** The bustling Municipal Central Market for whole spices and fresh produce, plus Kandyan Arts Association heritage pieces.
   - **Nuwara Eliya & Hatton:** Direct working tea-estate shops offering fresh, unblended Silver Tips, Golden Tips, and single-origin BOPF teas.
5. **Top Highlights / Sub-Activities**
   - Browsing vividly dyed handloom saris, resort wear, and woven table linens at Colombo's iconic Barefoot courtyard.
   - Sampling rare Silver Tips white tea and single-estate black teas directly at highland factory tasting counters.
   - Exploring Pettah's historic spice, textile, and brass lanes with a local insider who knows its tucked-away corners.
   - Wandering Galle Fort's boutique-lined streets for handmade leather sandals, tropical art prints, and resort linen.
6. **Insider Local Tip**
   Save major shopping for your **final one or two days in Colombo or Galle Fort** so you aren't repacking parcels across five hotels. When buying tea, look for the official **Ceylon Tea Lion Logo** on the tin or pouch — it certifies 100% pure Sri Lankan origin packed right on the island.
7. **What Ceylon Voyage Arranges**
   - **Strict Zero Forced Shop Detours Guarantee** — zero unrequested showroom stops, ever.
   - Honest insider recommendations for fixed-price contemporary boutiques, ethical craft collectives, and direct estate tea shops.
   - Dedicated private vehicle waiting nearby so you can stroll light-handed and keep purchases cool and secure.
   - Optional guided Pettah or Kandy Central Market walk for curious travelers wanting lively local context.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `colombo` · `galle` · `kandy` · `nuwara-eliya`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=shopping`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=shopping`; pre-filled message: `"Hello Ceylon Voyage, I'd love to add curated Colombo or Galle Fort boutique shopping to my final travel days."`)*

---

#### 10. `night-life` — Night Life
- **Sublink Hash:** `#experience/night-life`
- **Collection / Themes:** Activity · `culture`, `beaches`

##### Card Copy
- **Card Badge(s):** `Culture · Beaches`
- **Duration Chip:** `Evening (2–4 Hours)`
- **Best Time Chip:** `Year-round (Beach coast seasonal)`
- **Card Summary:** `Indian Ocean rooftop cocktail lounges in Colombo, barefoot candlelit beach bars on the south and east coasts, and atmospheric Kandyan fire-and-drum recitals.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Night Life`
   - **Headline:** `Night Life`
   - **Sub-Tagline:** `Colombo oceanfront rooftops, barefoot coastal sundowners, and torchlit cultural evenings.`
2. **Rich Editorial Overview**
   Sri Lanka after dark moves to an easy, tropical cadence. In Colombo, stylish rooftop lounges pour botanical Ceylon arrack cocktails against sweeping Indian Ocean skylines, while heritage courtyards like the Dutch Hospital buzz with live acoustic music and late dining. Down on the coast, evenings soften into fairy-lit seafood grills in the sand, barefoot beach bars, and salt-air acoustic sets.

   Up in Kandy and inside Galle Fort, nightlife takes an intimate cultural turn — Kandyan fire-walking and traditional drum showcases at dusk, followed by quiet candlelit courtyard wine bars. With your private chauffeur handling safe late-evening pickups, you can linger effortlessly without negotiating late-night transport.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `Evening (2–4 Hours)`
   - **Best Months:** `Year-round in Colombo, Kandy & Galle Fort; South Coast beach lounges peak Nov–Apr; East Coast (Arugam Bay) peaks May–Sep. Note: Monthly Poya (Full Moon) days are nationwide dry days (no alcohol served)`
   - **Physical Pace & Ideal Travelers:** `Easy / Social · Couples, Solo Travelers, Friends, Young Adults`
   - **Private Format:** `Curated venue reservations + safe door-to-door private chauffeur pickup`
4. **Top Sri Lanka Locations**
   - **Colombo:** Skyline rooftop cocktail bars overlooking Galle Face, live jazz and acoustic rooms, and vibrant Dutch Hospital courtyard dining.
   - **Unawatuna, Hikkaduwa & Weligama** *(plus Mirissa: regional mention)*: Candlelit beachfront seafood barbecues, sunset cocktail lounges, and mellow seasonal DJ sets.
   - **Arugam Bay:** Relaxed east-coast surf-town evening cafés, barefoot beach bonfires, and warm Indian Ocean nights (May–Sep).
   - **Kandy & Galle Fort:** Early-evening Kandyan dance and fire-walking showcases in Kandy; refined courtyard wine bars inside Galle Fort's lantern-lit lanes.
5. **Top Highlights / Sub-Activities**
   - Sipping small-batch Ceylon arrack or passionfruit cocktails on a Colombo ocean-view rooftop at sunset.
   - Barefoot beachside seafood dining under warm string lights along Unawatuna, Weligama, or Mirissa *(regional mention)*.
   - Experiencing traditional Kandyan drumming, acrobatics, and fire-walking during an early-evening cultural recital.
   - Post-dinner strolling along Galle Fort's breezy coral-stone ramparts followed by an intimate courtyard nightcap.
6. **Insider Local Tip**
   Always check Sri Lanka's monthly **Poya (Full Moon) calendar** before planning a celebratory toast — alcohol sales pause nationwide on Poya days. Even without cocktails, Poya nights are uniquely atmospheric with illuminated white stupas, temple lanterns, and relaxed coastal dining.
7. **What Ceylon Voyage Arranges**
   - Curated rooftop, wine-bar, and beachfront lounge reservations matched to your vibe (quiet romantic vs. lively acoustic).
   - Reliable late-evening private chauffeur drop-off and pickup so you never haggle over late tuk-tuks.
   - Good seating arranged in advance for Kandy's traditional evening cultural performance.
   - Poya-calendar awareness built straight into your day-by-day route plan.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `colombo` · `unawatuna` · `hikkaduwa` · `weligama` · `arugam-bay` · `kandy` · `galle`
   - **Regional Mention (text only):** Mirissa
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=night-life`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=night-life`; pre-filled message: `"Hello Ceylon Voyage, I'd like evening dining, rooftop, or cultural-show recommendations for my Sri Lanka trip."`)*

---

#### 11. `buy-gemstone` — Buy Gemstone *(Editorial Subtitle: Ceylon Sapphires & Gem Heritage)*
- **Sublink Hash:** `#experience/buy-gemstone`
- **Collection / Themes:** Activity · `culture`

##### Card Copy
- **Card Badge(s):** `Culture`
- **Duration Chip:** `2–4 Hours`
- **Best Time Chip:** `Year-round (Ratnapura mines driest Jan–Apr)`
- **Card Summary:** `Explore Ratnadweepa ("Island of Gems") through working Ratnapura alluvial pits, master lapidary craft, and transparent NGJA-certified Ceylon sapphires with zero sales pressure.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Buy Gemstone`
   - **Headline:** `Ceylon Sapphires & Gem Heritage`
   - **Sub-Tagline:** `Traditional Ratnapura gem pits, master stone-cutters, and independent NGJA verification — zero pressure.`
2. **Rich Editorial Overview**
   Long before Marco Polo praised its jewels, Sri Lanka was known as *Ratnadweepa* — the Island of Gems. Beneath Ratnapura's emerald valleys lie ancient alluvial gravel beds (*illam*) yielding velvety cornflower-blue Ceylon sapphires, rare lotus-blush Padparadscha sapphires, luminous moonstones, spinels, and garnets, still mined using low-impact small-scale methods.

   For curious travelers or couples seeking a meaningful heirloom, the difference between a memorable experience and a tourist trap comes down to transparency. Ceylon Voyage arranges strictly optional, zero-commission visits to genuine working pits, master lapidaries, and reputable **NGJA-licensed** jewellers — with independent laboratory testing always available before you decide.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `2–4 Hours` *(Half Day if combining a Ratnapura gem pit, lapidary studio & NGJA lab)*
   - **Best Months:** `Year-round (Ratnapura outdoor alluvial gem-pit visits are driest Jan–Apr; heavy May–Sep rains can temporarily flood working pits)`
   - **Physical Pace & Ideal Travelers:** `Easy · Engagement/Anniversary Couples, Collectors, Heritage-Curious Travelers`
   - **Private Format:** `Strictly optional, zero-commission educational visit + independent NGJA lab access`
4. **Top Sri Lanka Locations**
   - **Ratnapura ("City of Gems"):** Traditional alluvial gem pits (*illam* gravel washing in woven *goyiya* baskets), International Gem Tower, and the **National Gem & Jewellery Authority (NGJA)** Testing Lab.
   - **Beruwala:** Historic coastal trading quarter ("China Fort" morning gem market) famed for rough and cut sapphires and spinels.
   - **Galle Fort:** Established heritage boutique jewellers hand-setting certified blue sapphires, Padparadscha sapphires, and local Meetiyagoda moonstones.
   - **Colombo:** Long-standing licensed gem houses and NGJA headquarters verification services.
5. **Top Highlights / Sub-Activities**
   - Visiting a genuine small-scale Ratnapura gem pit to watch miners rinse sparkling gravel in hand-woven rattan baskets.
   - Observing a master cutter hand-facet raw corundum on a traditional *hanapora* lapidary wheel.
   - Learning how experts assess natural unheated Ceylon Blue, Padparadscha, and Star sapphires in natural light.
   - Verifying any chosen gemstone independently at the government **NGJA Gem Testing Laboratory** with official export documentation.
6. **Insider Local Tip**
   Never buy high-value gemstones on a street tout's "export discount" pitch, and always view color in **natural daylight** rather than harsh showroom spotlights. Insist on independent **NGJA (National Gem & Jewellery Authority)**, GIA, or Gubelin certification confirming whether a stone is natural, unheated, or heat-treated — alongside an official export receipt.
7. **What Ceylon Voyage Arranges**
   - **100% Optional & Zero-Commission Guarantee** — we never push gem visits or take hidden showroom cuts.
   - Authentic educational access to working Ratnapura mines and master cutters rather than staged tourist showrooms.
   - Direct private chauffeur transport to the independent **NGJA Testing Lab** in Ratnapura or Colombo if you choose to certify a purchase.
   - Vetted introductions to reputable Galle Fort and Colombo heritage jewellers only upon your explicit request.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `ratnapura` · `beruwala` · `galle` · `colombo`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=buy-gemstone`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=buy-gemstone`; pre-filled message: `"Hello Ceylon Voyage, I'd like to arrange a zero-pressure Ratnapura gem heritage visit or NGJA-certified sapphire stop."`)*

---
#### 12. `dining` — Dining *(Editorial Subtitle: Fine & Authentic Sri Lankan Dining)*
- **Sublink Hash:** `#experience/dining`
- **Collection / Themes:** Activity · `culture`, `beaches`

##### Card Copy
- **Card Badge(s):** `Culture · Beaches`
- **Duration Chip:** `2–3 Hours`
- **Best Time Chip:** `Year-round`
- **Card Summary:** `Ancestral clay-pot rice and curry feasts, celebrated Colombo and Galle Fort dining rooms, Negombo and Jaffna lagoon crab, and private family-hosted cooking classes.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Dining`
   - **Headline:** `Fine & Authentic Sri Lankan Dining`
   - **Sub-Tagline:** `Ancestral clay-pot curries, coastal lagoon crab, and private home-hosted Sri Lankan kitchens.`
2. **Rich Editorial Overview**
   Sri Lankan cuisine tells the island's story in freshly scraped coconut, roasted curry leaves, wild tamarind, and single-origin cinnamon. At its best, a seated meal unfolds slowly — an heirloom midday spread of tender young jackfruit (*polos*), creamy lentil dhal, tempered *gotukola* greens, and ruby-red *pol sambol* simmered over wood fire, or a candlelit table in Colombo or Galle Fort serving Dutch-Burgher *lamprais* and sweet lagoon mud crab.

   Distinct from quick street snacks, our curated dining experiences connect you with Sri Lanka's finest chefs and warm village home cooks — tailoring every table cleanly to vegan, vegetarian, gluten-free, halal, or gentle-spice preferences without ever losing authentic soul.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `2–3 Hours` *(per curated meal or private market-to-table cooking class)*
   - **Best Months:** `Year-round (Seated dining & home cooking run daily; peak fresh seafood aligns with calm coast seasons)`
   - **Physical Pace & Ideal Travelers:** `Easy · Foodies, Couples, Families, Vegetarians & Vegans (Sri Lankan cuisine is naturally rich in plant-based coconut-milk curries)`
   - **Private Format:** `Curated restaurant reservations & vetted family-hosted private cooking lessons`
4. **Top Sri Lanka Locations**
   - **Colombo:** Contemporary Sri Lankan fine dining, celebrated lagoon-crab institutions, heritage colonial dining rooms, and Pettah food-heritage walks.
   - **Galle Fort & South Coast:** Atmospheric courtyard bistros serving banana-leaf Dutch-Burgher *lamprais*, catch-of-the-day seafood, and artisan tropical desserts.
   - **Kandy & Ella:** Private rural home-hosted clay-pot cooking classes using market-picked heirloom vegetables, fresh coconut milk, and hand-ground spices.
   - **Jaffna:** Distinct Northern Tamil gastronomy — thick *Jaffna kool* seafood broth, aromatic Jaffna crab curry, and smoky palmyra-jaggery sweets.
5. **Top Highlights / Sub-Activities**
   - Savoring an authentic multi-dish clay-pot *Rice & Curry* lunch (*polos* jackfruit, tempered dhal, cashew curry, crisp *papadam*, and *pol sambol*).
   - Tasting traditional Dutch-Burgher *Lamprais* baked slowly inside aromatic banana leaves in Galle Fort or Colombo.
   - Dining on freshly prepared Negombo lagoon mud crab or fiery northern Jaffna crab curry.
   - Joining a local family in Kandy or Ella to visit a morning produce market and cook five traditional curries in earthen clay pots.
6. **Insider Local Tip**
   Traditional Sri Lankan rice and curry is at its absolute peak at **lunchtime (12:00–2:30 PM)** when every curry has just come off the clay stove; evenings are naturally reserved for crisp bowl-shaped *hoppers (appa)*, *string hoppers*, and coastal seafood grills. Ask for **"local spice on the side"** if you want full island depth with gentle heat.
7. **What Ceylon Voyage Arranges**
   - Advance reservations at sought-after Colombo, Galle Fort, and boutique estate dining rooms.
   - Genuine family-hosted private cooking sessions (never mass-market coach buffet halls).
   - Thoughtful dietary coordination across your full trip (vegan, vegetarian, gluten-free, halal, nut-free, or child-friendly).
   - Private chauffeur drop-off and pickup for relaxed evening dinners.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `colombo` · `galle` · `negombo` · `kandy` · `ella` · `jaffna`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=dining`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=dining`; pre-filled message: `"Hello Ceylon Voyage, I'd love to include private cooking classes and fine Sri Lankan dining in my itinerary."`)*

---

#### 13. `tourist-shops` — Tourist Shops *(Editorial Subtitle: Artisan Crafts, Batik & Heritage Keepsakes)*
- **Sublink Hash:** `#experience/tourist-shops`
- **Collection / Themes:** Activity · `culture`

##### Card Copy
- **Card Badge(s):** `Culture`
- **Duration Chip:** `1–2 Hours`
- **Best Time Chip:** `Year-round`
- **Card Summary:** `Meet living Sri Lankan master artisans — Ambalangoda wooden mask carvers, hand-painted wax-batik studios, Beeralu bobbin-lace weavers, and fair-trade craft collectives.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Tourist Shops`
   - **Headline:** `Artisan Crafts, Batik & Heritage Keepsakes`
   - **Sub-Tagline:** `Living family craft studios and fair-trade collectives — zero highway souvenir traps.`
2. **Rich Editorial Overview**
   Skip the crowded highway souvenir emporiums and step instead into the quiet workshops where Sri Lanka's craft lineages actually live. Along the southwest coast in Ambalangoda, master carvers still chisel lightweight *kaduru* wood into expressive *Kolam* and *Raksha* dance masks; in Matale and Kandy's foothills, families hand-draw molten wax onto silk and cotton for true multi-dye batik; and along Weligama's verandahs, coastal women weave intricate Portuguese-era *Beeralu* bobbin lace by hand.

   Every workshop visit arranged by Ceylon Voyage is strictly educational and obligation-free — giving families and design lovers a chance to meet real makers and ensure any keepsake supports artisans directly.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `1–2 Hours` *(an easy 45-minute to 2-hour cultural stop en route)*
   - **Best Months:** `Year-round (All workshops, museums, and craft studios are sheltered indoors)`
   - **Physical Pace & Ideal Travelers:** `Easy · Families with Children (mask painting & batik demos), Craft Enthusiasts, Thoughtful Gift Buyers`
   - **Private Format:** `Direct introductions to authentic family workshops · Zero commission or obligation to buy`
4. **Top Sri Lanka Locations**
   - **Ambalangoda (near Hikkaduwa & Bentota):** Traditional *Kolam* and *Raksha* wooden mask-carving workshops and heritage mask museums.
   - **Kandy & Matale:** Genuine hand-drawn wax-resist batik studios, Kandyan brassware smithies, lacquerware (*laksha*), and handloom weaving villages.
   - **Galle & Weligama:** Centuries-old *Beeralu* pillow-lace weavers and curated craft galleries within Galle Fort.
   - **Colombo & Pinnawala:** State-backed fair-trade craft collectives (Laksala), contemporary ceramic studios, and innovative elephant-dung eco-paper workshops.
5. **Top Highlights / Sub-Activities**
   - Watching a master woodcarver shape and hand-paint a traditional *Raksha* mask from pale *kaduru* wood in Ambalangoda.
   - Seeing authentic multi-bath wax-resist batik cloth drawn and dyed by hand in a quiet family workshop.
   - Observing coastal artisans click wooden bobbins rapidly to form delicate *Beeralu* lace along Galle's southern coast.
   - Discovering sustainable hand-pressed elephant-dung paper notebooks near Pinnawala and fair-trade Kandyan brassware.
6. **Insider Local Tip**
   Genuine hand-painted Sri Lankan batik displays the **exact same rich color saturation on both the front and reverse sides** of the cloth — cheap screen-printed imports look pale and faded on the back. Buying straight from family studios or fixed-price fair-trade collectives keeps craft income with the makers.
7. **What Ceylon Voyage Arranges**
   - **Zero Highway Mega-Showroom Stops** — we introduce you only to vetted family studios and fair-trade collectives you express interest in.
   - Optional short hands-on craft demonstrations (mask painting or simple batik waxing) that children genuinely love.
   - Complete freedom to browse, learn, and walk away with zero sales pressure.
   - Safe packing tips and cool vehicle storage for delicate wooden masks or ceramics until your flight home.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `kandy` · `galle` · `hikkaduwa` · `pinnawala` · `colombo`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=tourist-shops`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=tourist-shops`; pre-filled message: `"Hello Ceylon Voyage, I'd love to visit authentic Sri Lankan mask, batik, or lace artisan workshops without tourist traps."`)*

---

#### 14. `spice-gardens` — Spice Gardens
- **Sublink Hash:** `#experience/spice-gardens`
- **Collection / Themes:** Activity · `nature`, `wellness`

##### Card Copy
- **Card Badge(s):** `Nature & Wildlife · Wellness`
- **Duration Chip:** `1–2 Hours`
- **Best Time Chip:** `Year-round (Cinnamon peeling May–Aug & Nov–Jan)`
- **Card Summary:** `Walk shaded botanical estates of true Ceylon cinnamon, green cardamom, black pepper, nutmeg, and vanilla — hosted by honest growers with zero hard-sell pitches.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Spice Gardens`
   - **Headline:** `Spice Gardens`
   - **Sub-Tagline:** `True Ceylon cinnamon, climbing pepper vines, and fragrant botanical estates — free of hard-sell pitches.`
2. **Rich Editorial Overview**
   For over two millennia, Arab dhows, Portuguese caravels, and Dutch merchant fleets crossed oceans for one island treasure: true Ceylon cinnamon (*Cinnamomum verum*). Stepping beneath the dappled shade of a genuine working spice grove reveals how everyday kitchen aromas actually grow — green cardamom pods clustering at ground level, emerald vanilla orchids climbing forest trunks, crimson mace netting nutmeg seeds, and fragrant clove buds drying in the sun.

   Unfortunately, many travelers dread Sri Lanka's highway "free tour" spice gardens due to pushy herbal-cream sales. Ceylon Voyage takes you strictly to authentic southern cinnamon estates, vetted family groves, or Kandy's royal botanical spice collection — pure botanical discovery with zero pressure.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `1–2 Hours` *(a fragrant, relaxed pause between Kandy, Sigiriya, or Galle)*
   - **Best Months:** `Year-round (Lush in all seasons; traditional cinnamon-bark peeling peaks May–Aug & Nov–Jan)`
   - **Physical Pace & Ideal Travelers:** `Very Easy · Food Lovers, Families, Couples, Seniors`
   - **Private Format:** `Vetted family cinnamon & spice estates only · Strict zero commission-trap guarantee`
4. **Top Sri Lanka Locations**
   - **Southern Cinnamon Estates (Koggala, Bentota & Galle Hinterland):** Genuine multi-generation family farms demonstrating delicate true Ceylon cinnamon peeling.
   - **Matale & Kandy Foothills:** Historic wet-zone spice valleys lush with climbing black pepper, cacao pods, nutmeg, cloves, and cardamom.
   - **Mawanella (Colombo–Kandy Route):** Shaded foothill groves ideal for a quiet leg-stretch en route to the central hills.
   - **Peradeniya Royal Botanical Gardens (Kandy):** Historic Spice Garden collection inside 147 acres of royal parkland — 100% educational, zero sales desk.
5. **Top Highlights / Sub-Activities**
   - Watching a skilled southern cinnamon peeler strip paper-thin inner bark and roll delicate multi-layered quills by hand.
   - Crushing fresh curry leaves, wild cardamom, cacao beans, and green peppercorns straight from the vine.
   - Sipping freshly brewed spiced Ceylon tea infused with ginger, lemongrass, and sweet true cinnamon.
   - Learning the culinary difference between delicate, sweet Ceylon cinnamon and pungent imported cassia.
6. **Insider Local Tip**
   Be wary of highway spice gardens around Matale offering "free guided tours" that end in high-pressure pitches for overpriced herbal balms. Ask instead for a **working southern cinnamon estate or Peradeniya's Botanical Spice Garden** — and remember true Ceylon cinnamon rolls like a thin, fragile cigar of many layers, never a single thick hard curl.
7. **What Ceylon Voyage Arranges**
   - **Zero Commission-Trap Spice Gardens** — we route strictly to honest working family estates and botanical collections.
   - Authentic live cinnamon-peeling demonstrations along the southern coast near Galle or Bentota.
   - Seamless inclusion on your private drive between Kandy, Dambulla, or the South Coast with no detours out of your way.
   - Clear advice on sealing whole spices cleanly for international customs upon flying home.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `kandy` · `galle` · `bentota` · `dambulla`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=spice-gardens`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=spice-gardens`; pre-filled message: `"Hello Ceylon Voyage, I'd love to visit an authentic Ceylon cinnamon or spice estate without tourist sales pressure."`)*

---

#### 15. `eating-places` — Eating Places *(Editorial Subtitle: Local Eateries, Street Food & Tea Stops)*
- **Sublink Hash:** `#experience/eating-places`
- **Collection / Themes:** Activity · `culture`, `beaches`

##### Card Copy
- **Card Badge(s):** `Culture · Beaches`
- **Duration Chip:** `45 Mins – 2 Hours`
- **Best Time Chip:** `Year-round`
- **Card Summary:** `Everyday Sri Lankan road-trip flavor — crisp Galle Face isso wade, warm egg hoppers, rhythmic kottu roti, roadside king coconuts, and misty highland tea rooms.`
- **Card CTA:** `View Full Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Activities / Eating Places`
   - **Headline:** `Local Eateries, Street Food & Tea Stops`
   - **Sub-Tagline:** `Roadside king coconuts, sizzling kottu roti, warm clay-oven hoppers, and misty highland tea verandas.`
2. **Rich Editorial Overview**
   While fine dining reveals Sri Lanka's polish, the island's true heartbeat lives along its roadsides and breezy seafronts. Picture stopping beside a hill-country bend for freshly hacked golden king coconut (*thambili*), hearing the hypnotic metallic clatter of *kottu roti* chopped hot on an iron griddle at dusk, peeling crisp lace-edged *egg hoppers* off a curved pan, or spooning velvety clay-pot buffalo curd drenched in dark *kithul* palm treacle.

   Many travelers hesitate to try street food or rural *bath kade* rice-and-curry spots on their own. With a local Ceylon Voyage chauffeur-guide acting as your personal food scout, you pull into spotless, bustling neighborhood favorites cherished by Sri Lankan families — never empty coach buffet halls.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `45 Mins – 2 Hours` *(organic tastings woven seamlessly into daily drives)*
   - **Best Months:** `Year-round (Seasonal fruit highlights: sweet mangoes & rambutan May–Aug; king coconut, hoppers & buffalo curd year-round)`
   - **Physical Pace & Ideal Travelers:** `Easy · Curious Foodies, Families, Budget-Savvy & Luxury Travelers Alike`
   - **Private Format:** `Chauffeur-vetted spotless local eateries, tea verandas & street-snack walks`
4. **Top Sri Lanka Locations**
   - **Colombo (Galle Face Green & Pettah):** Sunset oceanfront *isso wade* (crispy spiced lentil fritters topped with prawns), sizzling *kottu*, and cool wood-apple juice.
   - **Hill Country Tea Rooms (Nuwara Eliya, Ramboda & Ella):** Mist-view estate verandas serving single-origin Ceylon tea, warm coconut *pol roti* with *lunu miris*, and highland strawberries.
   - **Highway & Village *Bath Kade* (Rice & Curry Kitchens):** Spotless, high-turnover local lunch rooms serving fresh banana-leaf rice and curry between Sigiriya, Kandy, and Yala.
   - **Coastal Bakeries & Fruit Stalls (South & East Coasts):** Wood-fired *roast paan* bread, golden *thambili* king coconuts, and earthen pots of southern buffalo curd with *kithul* treacle.
5. **Top Highlights / Sub-Activities**
   - Sipping chilled golden *thambili* (king coconut) opened fresh beside emerald rice paddies or hill passes.
   - Watching rhythmic iron-blade *kottu roti* prepared to order — customizable from mild vegetarian to fiery chicken or cheese.
   - Sampling lacy, soft-centered *egg hoppers* with caramelized *seeni sambol* as evening falls.
   - Ending a southern drive with thick clay-pot buffalo curd poured generously with wild *kithul* palm treacle.
6. **Insider Local Tip**
   Look for busy local eateries full of Sri Lankan families around **12:30 PM** — high turnover means every pot of curry is freshly cooked and safe, whereas quiet roadside "tourist buffet" halls often keep trays lukewarm for hours. Pair street tastings with sealed bottled or filtered water from your car.
7. **What Ceylon Voyage Arranges**
   - Your chauffeur-guide serves as a trusted local food scout, recommending only clean, tried-and-tested neighborhood eateries and estate tea rooms.
   - Complete freedom from commission tourist-buffet lunches — you choose whether today calls for a Rs. 600 roadside *pol roti* or a white-tablecloth veranda.
   - Careful spice calibration and hygiene awareness for families with young children or sensitive stomachs.
   - Chilled bottled water stocked daily inside your private vehicle.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `colombo` · `ella` · `nuwara-eliya` · `kandy` · `negombo` · `galle`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=eating-places`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=eating-places`; pre-filled message: `"Hello Ceylon Voyage, I'd love our chauffeur-guide to include authentic local eateries, tea stops, and safe street food along our route."`)*

---

### Collection C: Suggested Itineraries (7 Items)

---

#### 16. `suggested-itineraries` — Suggested Itineraries *(Meta-Hub Subtitle: Bespoke Private Route Builder)*
- **Sublink Hash:** `#experience/suggested-itineraries`
- **Collection / Themes:** Itinerary Meta-Hub · `nature`, `culture`, `beaches`, `adventure`, `wellness`

##### Card Copy
- **Card Badge(s):** `All Themes`
- **Days / Duration Pill (NEW — fixes missing card badge):** `4–14+ days`
- **Best Time Chip:** `Year-round (Dual-monsoon smart)`
- **Card Summary:** `Not sure how to stitch Sri Lanka together? Explore how we pace 5-, 7-, 10-, and 14-day private loops around real driving times and alternating coastal sunshine.`
- **Card CTA:** `View Route Guide →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Suggested Itineraries / Bespoke Route Guide`
   - **Headline:** `How to Shape Your *Sri Lanka Loop*`
   - **Sub-Tagline:** `Realistic driving times, two-night rhythms, and dual-monsoon routing tailored from scratch.`
2. **Rich Editorial Overview**
   Sri Lanka looks compact on a map, yet winding highland passes and rich regional contrasts reward thoughtful pacing over rushed mileage. Trying to squeeze ten cities into seven days leaves you watching the island through a windshield; giving each region two unhurried nights turns transit into quiet pleasure — ancient brick capitals in the north-central plains, cool tea bungalows in the clouds, wildlife tracks in the south-east, and calm ocean sands to close.

   Use this guide as your blueprint — or start from any of our six thematic routes below. Every Ceylon Voyage itinerary is 100% private, adaptable to 3★ boutique, 4★ heritage, 5★ luxury, or Chauffeur & Vehicle Only, and built around your exact travel month.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `4–18 Days` *(Sweet spot for first-timers: 7–10 Days; slow discovery: 12–14+ Days)*
   - **Best Months:** `Year-round — South & West Coasts shine Nov–Apr; East Coast & Cultural Triangle shine May–Sep; Oct shoulder pairs inland heritage with flexible coastal stays`
   - **Physical Pace & Ideal Travelers:** `Fully Customizable (Relaxed / Balanced / Explorer) · Couples, Families, Solo Travelers, Honeymooners, Multi-Gen Groups`
   - **Private Format:** `100% private AC vehicle, licensed chauffeur-guide & free unlimited route revisions`
4. **Core Island Loop Blueprints (Realistic Pacing)**
   - **4–6 Days · Essentials Escape:** CMB Airport → **Sigiriya & Dambulla** (2 nights) → **Kandy** (1 night) → **Nuwara Eliya or Bentota/Galle** (2 nights) → CMB *(Avg. drive: 2.5–3.5 hrs on transit days)*.
   - **7–9 Days · Classic Island Loop:** **Sigiriya** (2 nights) → **Kandy** (1–2 nights) → **Nuwara Eliya / Ella** via scenic train (2 nights) → **Yala or Udawalawe** *(regional mention)* (1 night) → **Galle / South Coast** (2 nights, Nov–Apr) *or* **Trincomalee / Pasikudah** (May–Sep).
   - **10–14 Days · Complete / Slow Ceylon:** Adds uncrowded **Wilpattu**, virgin **Sinharaja Rainforest**, **Anuradhapura & Polonnaruwa**, extended beach days, or a seamless 90-minute **Maldives twin-centre** extension.
   - **Chauffeur & Vehicle Only Option:** Already booked your dream villas? Hire our private AC vehicle and licensed local host to handle every highway, train drop-off, and safari transfer seamlessly.
5. **Top Highlights / Sub-Activities**
   - Unhurried 2-night anchor stays in key regions so you spend less time packing and more time exploring.
   - Seamless inclusion of the Nanu Oya–Ella scenic highland train while your chauffeur transfers your luggage ahead.
   - Transparent itemized quotes across Budget Boutique (3★), Comfort Heritage (4★), Luxury Villas (5★), or Vehicle-Only tiers.
   - Weather-smart coast routing that guarantees calm seas whether you visit in January or August.
6. **Insider Local Tip**
   Because scenic hill-country roads wind past tea terraces and villages at 35–45 km/h, aim for **2.5 to 4 hours maximum driving on transit days** and resist changing hotels every single night. Anchor in 3–4 well-placed bases and let Sri Lanka breathe around you.
7. **What Ceylon Voyage Arranges**
   - Free custom day-by-day route draft matched to your flight arrival/departure, travel month, and favorite experiences.
   - Dedicated private AC Sedan, SUV, Toyota KDH High-Roof Van, or Mini Coach with a licensed English-speaking chauffeur-guide.
   - Zero deposit required to design and refine your itinerary until every stop feels right.
   - 24/7 direct Colombo desk support from airport welcome through departure.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `sigiriya` · `kandy` · `ella` · `yala` · `galle` · `trincomalee`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#trip-planner`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=suggested-itineraries`; pre-filled message: `"Hello Ceylon Voyage, I'd like help designing a custom private Sri Lanka itinerary around my travel dates."`)*

---

#### 17. `untamed-sri-lanka` — Untamed Sri Lanka
- **Sublink Hash:** `#experience/untamed-sri-lanka`
- **Collection / Themes:** Itinerary · `nature`, `adventure`

##### Card Copy
- **Card Badge(s):** `Nature & Wildlife · Adventure`
- **Days / Duration Pill:** `7–9 days`
- **Best Time Chip:** `Dec – Apr (Yala & Udawalawe also May–Jul)`
- **Card Summary:** `Sri Lanka's grand biodiversity circuit — cloud-forest walks across Horton Plains, UNESCO virgin rainforest birding in Sinharaja, wild Udawalawe elephants, and Yala leopard tracks.`
- **Card CTA:** `View Full Route →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Suggested Itineraries / Untamed Sri Lanka`
   - **Headline:** `Untamed Sri Lanka`
   - **Sub-Tagline:** `Cloud forests, virgin lowland rainforest, wild elephant plains, and coastal leopard country.`
2. **Rich Editorial Overview**
   Designed for wildlife lovers, photographers, and nature-minded families, *Untamed Sri Lanka* traces four distinct ecosystems in one seamless arc. Begin in Kandy's lush botanical foothills, rise into the cool montane grasslands of Horton Plains at dawn, descend into the cathedral-like canopy of UNESCO-listed Sinharaja Rainforest, and finish on the sunlit dry-zone plains of Udawalawe and Yala National Park.

   Every safari and forest walk runs strictly privately with accredited naturalist trackers and ethical jeep drivers — prioritizing quiet observation, early dawn light, and uncrowded trails over hurried wildlife chases.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `7–9 Days` *(8-day core circuit below; easily extended with a 2-night southern coast unwind)*
   - **Best Months:** `December – April (driest across Horton Plains, Sinharaja & Yala; May–Jul also strong for Yala & Udawalawe with brief rainforest showers in Sinharaja. Note: Yala Block 1 typically closes briefly Sep/Oct — we substitute Yala Block 5 or Bundala)`
   - **Physical Pace & Ideal Travelers:** `Moderate to Active (5:30 AM safari/hike starts, 9 km Horton Plains loop, humid forest trails) · Wildlife Photographers, Nature Lovers, Eco-Explorers, Active Families (Ages 7+)`
   - **Private Format:** `Private AC vehicle, private 4×4 safari jeeps & licensed Sinharaja naturalist tracker`
4. **Suggested Day-by-Day Route Flow (8 Days)**
   - **Days 1–2 · Arrival → Kandy** *(~3–3.5 hrs from CMB)*: Airport welcome and scenic drive into Kandy's foothills; walk Peradeniya Royal Botanical Gardens and settle into a tranquil nature lodge.
   - **Day 3 · Nuwara Eliya & Horton Plains** *(~2.5 hrs + dawn walk)*: Ascend into misty tea country; early-morning 9 km trail across Horton Plains National Park to World's End escarpment and Baker's Falls, spotting sambar deer and highland endemics.
   - **Days 4–5 · Sinharaja Forest Reserve** *(~4.5 hrs scenic descent)*: Two nights beside Sri Lanka's last major virgin rainforest for a full-day naturalist-led trek spotting mixed endemic bird flocks, purple-faced langurs, and cascading forest streams.
   - **Day 6 · Udawalawe National Park** *(regional mention · ~2.5 hrs)*: Afternoon private 4×4 safari across open reservoir grasslands famed for reliable close sightings of wild Sri Lankan elephant herds, plus a visit to the ethical Elephant Transit Home viewing platform.
   - **Days 7–8 · Yala National Park → Departure** *(~2 hrs to Yala; ~4.5 hrs expressway to CMB)*: Dawn and late-afternoon private 4×4 leopard, sloth-bear, and coastal birdlife drives in Yala before a smooth Southern Expressway transfer to Colombo Airport — or extend to Galle/Mirissa.
5. **Top Highlights / Sub-Activities**
   - Mist-free dawn hike to World's End (880m cliff drop) and Baker's Falls across Horton Plains' cloud plateau.
   - Full-day primary rainforest birding and biodiversity walk inside UNESCO Sinharaja with a veteran local naturalist.
   - Uncrowded wild elephant viewing across Udawalawe's open savannah *(regional mention)*.
   - Private golden-hour 4×4 leopard and sloth-bear tracking in Yala National Park with an experienced wildlife tracker.
6. **Insider Local Tip**
   Pairing **Udawalawe** (near-guaranteed close elephant herds with relaxed jeep density) with **Yala** (Sri Lankan leopards, sloth bears, and coastal lagoons) delivers far deeper wildlife variety than visiting Yala alone. Pack neutral earth-toned clothing, binoculars, and lightweight leech socks for Sinharaja.
7. **What Ceylon Voyage Arranges**
   - Private, well-maintained 4×4 safari jeeps with vetted drivers committed to respectful wildlife distances and park rules.
   - Accredited Sinharaja rainforest naturalist tracker and pre-arranged park entry logistics.
   - Packed breakfast boxes ready for 5:30 AM safari and Horton Plains departures.
   - Atmospheric jungle-edge eco-lodges and safari camps selected for comfort and quiet surroundings.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `kandy` · `horton-plains` · `sinharaja` · `yala` · `bundala`
   - **Regional Mention (text only):** Udawalawe
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=untamed-sri-lanka`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=untamed-sri-lanka`; pre-filled message: `"Hello Ceylon Voyage, I'd like to customize the 7–9 day Untamed Sri Lanka wildlife itinerary."`)*

---

#### 18. `heritage-sri-lanka` — Heritage Sri Lanka
- **Sublink Hash:** `#experience/heritage-sri-lanka`
- **Collection / Themes:** Itinerary · `culture`

##### Card Copy
- **Card Badge(s):** `Culture`
- **Days / Duration Pill:** `8 days`
- **Best Time Chip:** `Jan – Sep (Dry Cultural & East Zone)`
- **Card Summary:** `Walk 2,500 years of Sri Lankan royal capitals and secluded wilderness monasticism — Anuradhapura, Sigiriya, Polonnaruwa, and the remote jungle hermitage of Kudumbigala.`
- **Card CTA:** `View Full Route →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Suggested Itineraries / Heritage Sri Lanka`
   - **Headline:** `Heritage Sri Lanka`
   - **Sub-Tagline:** `Monumental ancient kingdoms and an untouched eastern forest monastery far beyond the standard trail.`
2. **Rich Editorial Overview**
   Created for travelers who crave deeper historical resonance than a fleeting photo stop, *Heritage Sri Lanka* follows the full sweep of ancient Sinhalese civilization. Move chronologically from Anuradhapura's fourth-century BCE brick stupas and sacred Bodhi tree to Sigiriya's sky palace, Dambulla's painted sanctuary caves, and Polonnaruwa's tranquil medieval ruins.

   Then leave the main tourist map behind entirely, traveling east toward the secluded forest hermitage of **Kudumbigala** *(regional mention)* — a 246 BCE wilderness monastery dotted with over 200 Brahmi-inscribed meditation caves and a rare cylindrical stupa crowning a sweeping jungle boulder beside Kumana National Park.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `8 Days`
   - **Best Months:** `January – September (Both Sri Lanka's Cultural Triangle and eastern Kudumbigala enjoy crisp dry sunshine right through May–Sep as well as Jan–Apr)`
   - **Physical Pace & Ideal Travelers:** `Moderate (Sigiriya steps, flat cycling in Polonnaruwa, natural stone steps at Kudumbigala) · History Enthusiasts, Off-the-Beaten-Path Culture Seekers, Couples, Solo Travelers`
   - **Private Format:** `Private AC vehicle, licensed archaeological storytelling & seamless east-coast logistics`
4. **Suggested Day-by-Day Route Flow (8 Days)**
   - **Days 1–2 · Arrival → Anuradhapura** *(~3.5–4 hrs from CMB)*: Settle into Sri Lanka's ancient sacred capital; explore Jaya Sri Maha Bodhi, Ruwanwelisaya, Abhayagiri monastery, and sunset steps at Mihintale.
   - **Days 3–4 · Sigiriya & Dambulla** *(~1.5 hrs)*: Sunrise climb of fifth-century Sigiriya Lion Rock and its symmetrical water gardens; visit the gilded first-century BCE Royal Cave Temple of Dambulla.
   - **Day 5 · Polonnaruwa** *(~1.5 hrs return from Sigiriya base)*: Guided morning bicycle circuit through the UNESCO medieval quadrangle, Royal Palace, and serene Gal Vihara granite Buddha sculptures.
   - **Days 6–7 · East to Panama & Kudumbigala Monastery** *(regional mention · ~4.5 hrs scenic drive)*: Journey east to the edge of wild Kumana *(regional mention)*; morning climb through Kudumbigala's ancient cave hermitage to Balumgala summit rock with panoramic jungle and ocean horizons, plus optional Kumana birding safari.
   - **Day 8 · Coastal Extension or Return Transfer:** Continue smoothly into sunlit Arugam Bay or Pasikudah (May–Sep), or return privately via scenic highland/southern routes to Colombo Airport.
5. **Top Highlights / Sub-Activities**
   - Sunrise ascent of Sigiriya Lion Rock and exploring Dambulla's 150+ painted cave Buddhas in quiet morning hours.
   - Cycling tree-lined medieval stone avenues between Polonnaruwa's Vatadage and Gal Vihara carvings.
   - Standing beneath Anuradhapura's 2,300-year-old Jaya Sri Maha Bodhi tree at dusk as oil lamps flicker alive.
   - Climbing Kudumbigala's ancient forest hermitage *(regional mention)* — one of Sri Lanka's rarest, most atmospheric archaeological sanctuaries.
6. **Insider Local Tip**
   **Kudumbigala** is an active, tranquil forest monastery bordering wild Kumana National Park: wear sturdy grip shoes for natural rock steps, dress modestly covering shoulders and knees, carry plenty of drinking water, keep snacks sealed away from curious monkeys, and climb early before 10:30 AM.
7. **What Ceylon Voyage Arranges**
   - Knowledgeable local heritage and archaeological guides who connect the dynasties across all four sites.
   - Smart Cultural Triangle lodge basing (staying in one serene hotel for Sigiriya, Dambulla, and Polonnaruwa to reduce repacking).
   - Seamless eastern logistics to Panama and Kudumbigala with optional private 4×4 safari into neighboring Kumana National Park.
   - Easy beach add-on in Arugam Bay or Pasikudah right after Day 7 during May–September.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `anuradhapura` · `sigiriya` · `dambulla` · `polonnaruwa` · `arugam-bay`
   - **Regional Mentions (text only):** Kudumbigala, Kumana
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=heritage-sri-lanka`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=heritage-sri-lanka`; pre-filled message: `"Hello Ceylon Voyage, I'd like to plan the 8-day Heritage Sri Lanka itinerary including Sigiriya and Kudumbigala."`)*

---

#### 19. `pristine-sri-lanka` — Pristine Sri Lanka
- **Sublink Hash:** `#experience/pristine-sri-lanka`
- **Collection / Themes:** Itinerary · `beaches`, `adventure`

##### Card Copy
- **Card Badge(s):** `Beaches · Adventure`
- **Days / Duration Pill:** `8 days`
- **Best Time Chip:** `Nov – Apr (East Coast mirror May–Sep)`
- **Card Summary:** `Sri Lanka's west-to-south marine and shoreline odyssey — Negombo lagoon sunsets, wild Kalpitiya spinner dolphins, Hikkaduwa coral reefs, and Mirissa blue whales.`
- **Card CTA:** `View Full Route →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Suggested Itineraries / Pristine Sri Lanka`
   - **Headline:** `Pristine Sri Lanka`
   - **Sub-Tagline:** `Spinner dolphins, coral sanctuaries, golden surf bays, and deep-ocean blue whales down the western arc.`
2. **Rich Editorial Overview**
   Created for ocean lovers, *Pristine Sri Lanka* traces the sunlit western and southern seaboard when Indian Ocean waters turn calm and crystalline. Ease off your flight beside Negombo's Dutch Canal, venture north to Kalpitiya's sandbars where hundreds of wild spinner dolphins leap in the dawn swell, then glide smoothly down the expressway to Hikkaduwa's coral reefs, Galle Fort's ramparts, and Mirissa's palm-framed bays.

   Every marine outing is booked strictly with accredited, safety-certified boat captains who respect whale distances and reef ecosystems — letting you encounter Sri Lanka's richest marine life responsibly and unhurriedly.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `8 Days`
   - **Best Months:** `November – April (Peak calm seas from Kalpitiya to Mirissa; Dec–Mar is the exact overlap window for Kalpitiya dolphins, light-wind kitesurfing & Mirissa blue whales). Visiting May–Sep? Ask us for our sunlit East Coast mirror route (Trincomalee · Nilaveli · Pasikudah · Arugam Bay)`
   - **Physical Pace & Ideal Travelers:** `Easy to Moderate (morning boat excursions, snorkeling, optional gentle surfing) · Beach Lovers, Marine Wildlife Enthusiasts, Couples, Families`
   - **Private Format:** `Private expressway coastal transfers, boutique seaside stays & ethical marine operators`
4. **Suggested Day-by-Day Route Flow (8 Days)**
   - **Day 1 · Arrival → Negombo** *(~20–30 mins from CMB)*: Effortless arrival check-in beside Negombo's golden bay; late-afternoon boat glide along the Dutch Canal and lagoon sunset dinner.
   - **Days 2–3 · Kalpitiya Peninsula** *(~3 hrs north)*: Early-morning offshore excursion to witness vast pods of wild spinner dolphins, snorkeling at Bar Reef, secluded sandbar picnics, or optional introductory kitesurfing.
   - **Days 4–5 · Hikkaduwa & Galle Fort** *(~4.5 hrs via expressway)*: Coral-sanctuary snorkeling and wild green sea-turtle observation from respectful distance, mellow surf lessons, and a golden-hour walk through neighboring UNESCO Galle Fort.
   - **Days 6–7 · Mirissa & Weligama** *(Mirissa: regional mention · ~1 hr)*: Ethical dawn blue-whale cruise off the southern continental shelf, sunset views over coconut-clad headlands, and slow barefoot beach days.
   - **Day 8 · Departure Transfer** *(~2.5–3 hrs via Southern Expressway to CMB)*: Unhurried oceanfront breakfast before a direct private expressway transfer to Colombo Airport.
5. **Top Highlights / Sub-Activities**
   - Dawn offshore marine expedition off Kalpitiya watching energetic spinner-dolphin pods and snorkeling Bar Reef.
   - Swimming above coral gardens at Hikkaduwa and admiring wild green sea turtles responsibly without touching or feeding them.
   - Ethical southern blue-whale watching off Mirissa *(regional mention)* aboard an accredited, well-crewed vessel.
   - Sunset strolls along Galle Dutch Fort's coral-stone ramparts and optional beginner surf lessons in Weligama Bay.
6. **Insider Local Tip**
   Pack natural ginger or motion-sickness tablets before dawn dolphin and whale cruises, apply **reef-safe mineral sunscreen** before entering Bar Reef or Hikkaduwa waters, and admire Hikkaduwa's coastal sea turtles calmly from a couple of meters away without touching or crowding them.
7. **What Ceylon Voyage Arranges**
   - Vetted, safety-equipped, and ethically run marine excursion operators across Kalpitiya and the South Coast.
   - Comfortable private AC transfers linking northwest peninsulas and southern bays via Sri Lanka's expressway network.
   - Hand-picked beachfront boutique hotels and villas matched to couples or families.
   - Automatic seasonal East Coast swap option if your travel dates fall between May and September.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `negombo` · `kalpitiya` · `hikkaduwa` · `galle` · `weligama`
   - **Regional Mention (text only):** Mirissa
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=pristine-sri-lanka`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=pristine-sri-lanka`; pre-filled message: `"Hello Ceylon Voyage, I'd like to customize the 8-day Pristine Sri Lanka coastal and marine itinerary."`)*

---

#### 20. `rejuvenating-sri-lanka` — Rejuvenating Sri Lanka
- **Sublink Hash:** `#experience/rejuvenating-sri-lanka`
- **Collection / Themes:** Itinerary · `wellness`

##### Card Copy
- **Card Badge(s):** `Wellness`
- **Days / Duration Pill (NEW — fixes missing card badge):** `6–8 days`
- **Best Time Chip:** `Year-round (Monsoon Ayurveda May–Sep)`
- **Card Summary:** `A deeply unhurried Slow Ceylon journey pairing three restorative nights of coastal Ayurveda in Beruwala with tranquil Kandy foothills and Dambulla's forested sanctuaries.`
- **Card CTA:** `View Full Route →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Suggested Itineraries / Rejuvenating Sri Lanka`
   - **Headline:** `Rejuvenating Sri Lanka`
   - **Sub-Tagline:** `Coastal doctor-led Ayurveda, misty foothill calm, and ancient cave sanctuaries at a restorative pace.`
2. **Rich Editorial Overview**
   Built for travelers who want to return home rested rather than exhausted, *Rejuvenating Sri Lanka* embraces a slower, deeper rhythm. Begin with three consecutive coastal nights at an accredited Beruwala Ayurveda sanctuary — allowing personalized herbal oil therapies, sunrise yoga, and warm sea air to dissolve long-haul fatigue completely.

   Once restored, travel gently inland on short scenic drives to Kandy's botanical hillsides and the quiet dry-zone forests of Dambulla and Sigiriya, where sacred cave murals, serene jungle spas, and unhurried mornings replace crowded tourist schedules.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `6–8 Days` *(7-day core flow below; easily extended to 10–14 days for full Panchakarma)*
   - **Best Months:** `Year-round with distinct seasonal charm: Nov–Apr pairs sunny Beruwala beach weather with crisp cultural mornings; May–Sep is classically favored for deep indoor monsoon Ayurveda in Beruwala followed by dry sunlit days in Kandy, Dambulla & Sigiriya`
   - **Physical Pace & Ideal Travelers:** `Very Easy / Unhurried (short drives, 2–3 nights per base, zero rushed mornings) · Wellness Seekers, Solo Restorative Travelers, Couples, Seniors`
   - **Private Format:** `Accredited Ayurveda sanctuaries, forest-view boutique lodges & gentle private pacing`
4. **Suggested Day-by-Day Route Flow (7 Days)**
   - **Days 1–3 · Arrival → Beruwala Ayurveda Sanctuary** *(~1.5–2 hrs via expressway)*: Three consecutive restorative nights on Beruwala's Golden Mile — private *dosha* pulse consultation, daily warm herbal oil therapies, gentle ocean-breeze yoga, and dosha-balanced dining.
   - **Days 4–5 · Kandy Foothill Retreat** *(~4 hrs scenic drive with tea pause)*: Unhurried ascent into Kandy's misty hills; tranquil morning stroll through Peradeniya Royal Botanical Gardens, evening visit to the Temple of the Tooth, and a hillside wellness stay.
   - **Days 6–7 · Dambulla & Sigiriya Jungle Calm → Departure** *(~2.5 hrs inland; ~3.5–4 hrs to CMB)*: Quiet morning exploration of Dambulla's gilded cave temples, optional gentle sunrise walk or lakeside forest spa afternoon near Sigiriya, and a calm private airport transfer.
5. **Top Highlights / Sub-Activities**
   - Three uninterrupted days of physician-guided Ayurveda therapies, herbal steam baths, and mindful coastal rest in Beruwala.
   - Unhurried twilight visits to Kandy's Sacred Tooth Relic and Dambulla's serene ancient painted caves.
   - Staying in tranquil nature-surrounded lodges overlooking forested hills and quiet lakes rather than busy city centers.
   - Optional easy sunrise lookout at Pidurangala or gentle sunset canoe glide across a Cultural Triangle reservoir.
6. **Insider Local Tip**
   Always block **at least three consecutive nights** at your Beruwala Ayurveda sanctuary rather than splitting wellness into one-off hotel massages — Ayurvedic physicians build herbal therapies progressively over multiple days, creating a noticeably deeper sense of calm and energy.
7. **What Ceylon Voyage Arranges**
   - Matching with Department of Ayurveda–registered residential sanctuaries tailored to your comfort preference.
   - Quiet, green-view heritage and forest lodges in Kandy, Dambulla, and Sigiriya.
   - Relaxed mid-morning departure times with zero dawn alarms unless you specifically wish for sunrise.
   - Wholesome herbal-tea and fresh vegetarian/dosha-friendly lunch stops along every transfer.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `beruwala` · `kandy` · `dambulla` · `sigiriya`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=rejuvenating-sri-lanka`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=rejuvenating-sri-lanka`; pre-filled message: `"Hello Ceylon Voyage, I'd like to plan the 6–8 day Rejuvenating Sri Lanka Ayurveda and culture itinerary."`)*

---

#### 21. `romantic-sri-lanka` — Romantic Sri Lanka
- **Sublink Hash:** `#experience/romantic-sri-lanka`
- **Collection / Themes:** Itinerary · `nature`, `adventure`

##### Card Copy
- **Card Badge(s):** `Nature & Wildlife · Adventure`
- **Days / Duration Pill (NEW — fixes missing card badge):** `6–8 days`
- **Best Time Chip:** `Dec – May (Jun–Sep Hatton/Ella swap)`
- **Card Summary:** `Misty highland romance for nature-loving couples — secluded Kitulgala river hideaways, Adam's Peak or Castlereagh tea bungalows, Haputale's Lipton's Seat, and Horton Plains.`
- **Card CTA:** `View Full Route →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Suggested Itineraries / Romantic Sri Lanka`
   - **Headline:** `Romantic Sri Lanka`
   - **Sub-Tagline:** `Rainforest river suites, cloud-kissed tea bungalows, and shared sunrises above the highlands.`
2. **Rich Editorial Overview**
   Not every honeymoon belongs solely on a sun lounger. *Romantic Sri Lanka* is crafted for couples who fall in love with dramatic landscapes and quiet intimacy — waking to rainforest birdsong beside the Kelani River in Kitulgala, sipping single-estate tea on a colonial bungalow veranda above Castlereagh Reservoir, and standing hand-in-hand above a golden sea of clouds at Lipton's Seat in Haputale *(regional mention)* or Horton Plains.

   Whether you choose to tackle the lantern-lit sunrise climb of Adam's Peak together or trade the stairs for private lakeside picnics and candlelit highland dinners, every day balances soft adventure with secluded luxury.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `6–8 Days` *(7-day highland romance below; pairs effortlessly with 3 nights on the South or East Coast)*
   - **Best Months:** `December – May (Essential for Adam's Peak official pilgrimage season Dec–May and clearest morning skies at Haputale & Horton Plains Jan–Apr. Traveling Jun–Sep? We gracefully swap Adam's Peak for Hatton Tea Trails, Ella & sunny East Coast beaches)`
   - **Physical Pace & Ideal Travelers:** `Moderate to Active (if climbing Adam's Peak's 5,500 steps; Easy–Moderate with Hatton tea bungalows & gentle Lipton's Seat/Ella walks) · Active Honeymooners, Nature-Loving Couples, Anniversary Escapes`
   - **Private Format:** `Intimate riverside & tea-estate bungalows, sunrise picnics & flexible couple pacing`
4. **Suggested Day-by-Day Route Flow (7 Days)**
   - **Days 1–2 · Arrival → Kitulgala** *(~3 hrs from CMB)*: Check into a secluded eco-lodge perched above the emerald Kelani River; rainforest birding, secret waterfall swims, or optional tandem rafting.
   - **Day 3 · Hatton & Adam's Peak (Sri Pada)** *(~2 hrs climb into tea country)*: Settle into a romantic hillside tea bungalow overlooking Castlereagh Reservoir; optional 2:00 AM lantern-lit sunrise climb of Adam's Peak (Dec–May) — or an unhurried lakeside tea-estate picnic.
   - **Days 4–5 · Haputale & Ella** *(Haputale: regional mention · ~3–3.5 hrs scenic highland drive)*: Dawn tuk-tuk or private drive up winding tea paths to Sir Thomas Lipton's beloved **Lipton's Seat** viewpoint, visit historic Adisham Bungalow, ride a scenic mountain train segment, and dine by candlelight above Ella's valleys.
   - **Days 6–7 · Horton Plains & Nuwara Eliya → Onward** *(~2 hrs to Nuwara Eliya)*: Crisp early walk to World's End and Baker's Falls, refined colonial high tea beside misty lawns, then private transfer to Colombo Airport — or down to a southern beach villa.
5. **Top Highlights / Sub-Activities**
   - Waking above rainforest rapids in a private river-view pavilion in Kitulgala.
   - Watching sunrise break across five provinces from Haputale's **Lipton's Seat** *(regional mention)* or the summit of Adam's Peak.
   - Scenic highland railway segment paired with private luxury luggage delivery to your next hillside suite.
   - Private high tea, candlelit estate dinners, and cool misty evenings beside crackling highland fireplaces.
6. **Insider Local Tip**
   Reach **Lipton's Seat (Haputale)** and **World's End (Horton Plains)** before **8:30–9:00 AM** — warm valley air lifts thick cotton clouds across the cliff faces by late morning. Pack a cozy fleece or cashmere wrap for crisp highland evenings (12–16 °C).
7. **What Ceylon Voyage Arranges**
   - Intimate, couple-focused boutique hideaways, riverside lodges, and historic tea-planter bungalows.
   - Curated romantic touches including sunrise breakfast hampers, private viewpoints, and candlelit dinner tables.
   - Completely flexible "hike or linger" daily pacing — swap any strenuous climb for a spa afternoon effortlessly.
   - Seamless South Coast, East Coast, or Maldives beach extensions at the end of your highland week.
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `kitulgala` · `adams-peak` · `ella` · `horton-plains` · `nuwara-eliya`
   - **Regional Mention (text only):** Haputale
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=romantic-sri-lanka`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=romantic-sri-lanka`; pre-filled message: `"Hello Ceylon Voyage, we'd love to plan the 6–8 day Romantic Sri Lanka highland honeymoon or couple's trip."`)*

---

#### 22. `northern-sri-lanka` — Northern Sri Lanka
- **Sublink Hash:** `#experience/northern-sri-lanka`
- **Collection / Themes:** Itinerary · `culture`, `beaches`

##### Card Copy
- **Card Badge(s):** `Culture · Beaches`
- **Days / Duration Pill (NEW — fixes missing card badge):** `7–9 days`
- **Best Time Chip:** `Feb – Sep (Dry Northern Frontier)`
- **Card Summary:** `Sri Lanka's uncrowded northern frontier — breezy Kalpitiya lagoons, serene leopard safaris in Wilpattu, ancient Anuradhapura, and the rich Tamil culture, islands, and crab curries of Jaffna.`
- **Card CTA:** `View Full Route →`

##### Full Sublink / Detail View (9 Blocks)
1. **Editorial Headline & Sub-Tagline**
   - **Breadcrumb:** `Things to Do / Suggested Itineraries / Northern Sri Lanka`
   - **Headline:** `Northern Sri Lanka`
   - **Sub-Tagline:** `Wild Wilpattu lakes, sacred ancient capitals, baobab islands, and the vibrant soul of Jaffna.`
2. **Rich Editorial Overview**
   Most travelers never venture north of the Cultural Triangle — leaving Sri Lanka's sun-baked northern peninsula wonderfully authentic, hospitable, and unhurried. *Northern Sri Lanka* opens with Kalpitiya's quiet coastal lagoons and uncrowded 4×4 leopard safaris through the natural forest lakes (*willus*) of Wilpattu National Park, before crossing Anuradhapura's sacred brick monuments into a wholly distinct cultural world.

   In Jaffna, towering golden Dravidian kovil spires rise beside star-shaped Dutch fort walls, ferry boats cross turquoise straits to wild-pony-roamed Delft Island, and steaming bowls of Jaffna crab curry and palmyra sweets offer flavors found nowhere else on the island.
3. **At-a-Glance Metadata**
   - **Duration / Days:** `7–9 Days` *(8-day northern circuit below)*
   - **Best Months:** `February – September (Dry, sun-drenched northern skies across Wilpattu, Anuradhapura & Jaffna; Feb–Apr pairs best with Kalpitiya dolphins, while May–Sep pairs Kalpitiya kitesurfing with peak dry Wilpattu & Jaffna. Avoid heavy NE monsoon rains Nov–Dec)`
   - **Physical Pace & Ideal Travelers:** `Easy to Moderate (flat coastal plains, relaxed 4×4 safaris, morning island ferry) · Return Visitors to Sri Lanka, Cultural & Culinary Explorers, Crowd-Free Safari Seekers, Photographers`
   - **Private Format:** `Long-distance comfort AC vehicle, bilingual/trilingual route knowledge & private Wilpattu 4×4 jeep`
4. **Suggested Day-by-Day Route Flow (8 Days)**
   - **Days 1–2 · Arrival → Kalpitiya** *(~3 hrs from CMB)*: Breezy northwestern peninsula stay with lagoon sunsets, seasonal spinner-dolphin boat excursion (Nov–Apr) or flat-water kitesurfing (May–Sep).
   - **Days 3–4 · Wilpattu National Park** *(~1.5–2 hrs)*: Dawn and afternoon private 4×4 safaris across Sri Lanka's largest, quietest national park — tracking leopards, sloth bears, and spotted deer beside serene natural *willu* lakes.
   - **Day 5 · Anuradhapura** *(~1 hr)*: Explore the sacred ancient capital's colossal brick stupas, twin stone ponds (*Kuttam Pokuna*), and the revered Jaya Sri Maha Bodhi tree.
   - **Days 6–8 · Jaffna & Delft Island → Return** *(~3.5 hrs north along the smooth A9 highway)*: Witness evening *pooja* at Nallur Kandaswamy Kovil, walk star-shaped Jaffna Dutch Fort and Point Pedro, take a morning boat to **Delft Island** (wild ponies, coral walls, ancient baobabs), savor authentic Jaffna crab curry and Rio ice cream, then return south via Mannar/coastal express or domestic air connection.
5. **Top Highlights / Sub-Activities**
   - Crowd-free leopard and sloth-bear tracking around Wilpattu's shimmering forest *willu* lakes.
   - Experiencing the atmospheric evening *pooja* and vibrant golden gopuram of Nallur Kandaswamy Kovil in Jaffna.
   - Crossing by boat to remote **Delft Island** to spot feral Portuguese-era ponies, coral-stone fences, and centuries-old baobab trees.
   - Tasting unmistakable northern Tamil cuisine: aromatic Jaffna crab curry, *kool* seafood broth, and palmyra jaggery treats.
6. **Insider Local Tip**
   Visit **Nallur Kandaswamy Kovil** during its late-afternoon or evening *pooja* (men are traditionally asked to remove shirts inside the inner sanctum, and modest dress applies for all visitors), and reserve a full morning for the **Delft Island** ferry so you can explore its wild coral landscapes unhurriedly.
7. **What Ceylon Voyage Arranges**
   - Spacious long-distance private AC vehicle with a chauffeur-guide well-versed in northern history, etiquette, and Tamil/Sinhala/English hospitality.
   - Private Wilpattu 4×4 safari jeep and experienced local wildlife tracker.
   - Smooth ferry and local transport coordination for Delft Island or Nainativu excursions.
   - Vetted Jaffna family restaurants and boutique heritage stays (plus optional Trincomalee East Coast extension).
8. **Pairs Best With (`destinations.html`)**
   - **Verified Destination Links:** `kalpitiya` · `wilpattu` · `anuradhapura` · `jaffna` · `mannar` · `puttalam`
9. **Sublink CTAs**
   - **Primary CTA:** `Add to My Trip`
   - **Secondary CTA:** `Customize This Experience` → `index.html#book-now?experience=northern-sri-lanka`
   - **Tertiary CTA:** `Ask a Local Planner` → *(WhatsApp via `SITE_CONFIG` or fallback `index.html#book-now?experience=northern-sri-lanka`; pre-filled message: `"Hello Ceylon Voyage, I'd love to plan the 7–9 day Northern Sri Lanka itinerary covering Wilpattu, Anuradhapura, and Jaffna."`)*

---

## 5. Dual-Monsoon Seasonal Experience Finder & Featured Route Combos

### A. Dual-Monsoon Seasonal Experience Finder Strip
- **Section Eyebrow:** `365-DAY DUAL-MONSOON PLANNER`
- **Section H2:** `What Shines *When You Travel*`
- **Section Lead:** `Two alternating monsoons mean Sri Lanka never truly closes — it simply shifts its spotlight. Choose your travel window to see which experiences are at their peak.`

#### Season Tab 1: `Nov – Apr · South, West & Highlands`
- **Season Summary:** `Dry golden skies across the southern and western beaches, calm whale-watching seas from Kalpitiya to Mirissa, mist-free highland mornings, and Adam's Peak pilgrimage season.`
- **Peak Experience Pills (clickable to `#experience/<id>`):**
  - `Sun & Beach (South & West)` → `#experience/sun-and-beach`
  - `Pristine Sri Lanka (8 Days)` → `#experience/pristine-sri-lanka`
  - `Pilgrimage (Adam's Peak Season)` → `#experience/pilgrimage`
  - `Untamed Sri Lanka (7–9 Days)` → `#experience/untamed-sri-lanka`
  - `Romantic Sri Lanka (6–8 Days)` → `#experience/romantic-sri-lanka`
  - `Sri Lankan Heritage` → `#experience/sri-lankan-heritage`
- **Season CTA:** `Plan a Nov–Apr Route →` (`index.html#trip-planner?season=nov-apr`)

#### Season Tab 2: `May – Sep · East Coast, Dry Zone & The Gathering`
- **Season Summary:** `Glassy turquoise lagoons in Trincomalee and Pasikudah, prime surf at Arugam Bay, Kalpitiya kitesurfing winds, dry Cultural Triangle & Jaffna skies, the Minneriya Elephant Gathering (Jul–Oct), and classical monsoon Ayurveda in Beruwala.`
- **Peak Experience Pills (clickable to `#experience/<id>`):**
  - `Sun & Beach (East Coast)` → `#experience/sun-and-beach`
  - `Eco Tourism (Minneriya Gathering)` → `#experience/eco-tourism`
  - `Heritage Sri Lanka (incl. Kudumbigala)` → `#experience/heritage-sri-lanka`
  - `Northern Sri Lanka (Jaffna & Wilpattu)` → `#experience/northern-sri-lanka`
  - `Adventure (Arugam Bay, Kalpitiya & Kitulgala)` → `#experience/adventure-and-sports`
  - `Ayurveda (Monsoon Detox in Beruwala)` → `#experience/ayurveda`
- **Season CTA:** `Plan a May–Sep Route →` (`index.html#trip-planner?season=may-sep`)

#### Season Tab 3: `October · Lush Inter-Monsoon Shoulder`
- **Season Summary:** `Emerald waterfalls, quiet boutique rates, and uncrowded UNESCO sites. Our Colombo planners time mornings around brief tropical afternoon showers across the Cultural Triangle, Hill Country, and sheltered coastal pockets.`
- **Peak Experience Pills (clickable to `#experience/<id>`):**
  - `Rejuvenating Sri Lanka (Ayurveda & Culture)` → `#experience/rejuvenating-sri-lanka`
  - `Dining & Private Cooking Classes` → `#experience/dining`
  - `Spa & Wellness Retreats` → `#experience/spa-and-wellness`
  - `Spice Gardens & Artisan Studios` → `#experience/spice-gardens`
  - `Things to See (Scenic Train & Waterfalls)` → `#experience/things-to-see`
- **Season CTA:** `Plan an October Route →` (`index.html#trip-planner?season=oct`)

---

### B. Featured Experience-to-Route Combos (Cross-Sell Bridge)
- **Section Eyebrow:** `CURATED COMBINATIONS`
- **Section H2:** `How Guests Weave *Experiences Together*`
- **Section Lead:** `Most Ceylon Voyage guests blend three or four themes into one fluid private loop. Use these favorite combinations as inspiration.`

1. **Combo 1 · The Classic First-Timer Arc**
   - **Tagline:** `Heritage + Scenic Rail + Wildlife + Coast`
   - **Recommended Length:** `9–10 Days`
   - **Experiences Linked:** `Sri Lankan Heritage` + `Things to See (Nanu Oya–Ella Train)` + `Eco Tourism (Yala/Minneriya)` + `Sun & Beach`
   - **Description:** `Climb Sigiriya at dawn, glide across tea valleys by train, track wild elephants and leopards in a private 4×4, and exhale beside calm Indian Ocean sands.`
   - **CTA:** `Explore 10-Day Island Discovery →` (`index.html#tours`)

2. **Combo 2 · Slow Wellness, Craft & Culinary Ceylon**
   - **Tagline:** `Ayurveda + Private Cooking + Ceylon Tea + Galle Fort`
   - **Recommended Length:** `7–8 Days`
   - **Experiences Linked:** `Ayurveda` + `Dining` + `Spice Gardens` + `Shopping`
   - **Description:** `Three restorative nights of physician-led Ayurveda in Beruwala paired with a family clay-pot cooking lesson, an authentic cinnamon estate walk, and boutique Galle Fort evenings.`
   - **CTA:** `Build This Restorative Route →` (`index.html#trip-planner`)

3. **Combo 3 · Summer Sun & Northern Discovery (May–Sep)**
   - **Tagline:** `Wilpattu Leopards + Jaffna Culture + East Coast Reefs`
   - **Recommended Length:** `9–11 Days`
   - **Experiences Linked:** `Northern Sri Lanka` + `Eco Tourism (Minneriya Gathering)` + `Sun & Beach (Nilaveli & Pasikudah)`
   - **Description:** `Chase pure northern and eastern sunshine from May to September — combining crowd-free Wilpattu safaris, Jaffna crab curry, and snorkeling at Pigeon Island.`
   - **CTA:** `Explore May–Sep East & North Routes →` (`index.html#tours`)

---

## 6. 6 Experiences-Specific FAQs & Tailor-Made Route CTA Banner

### A. Practical Things to Do FAQs (`FAQPage` JSON-LD Ready)
- **Section Eyebrow:** `EXPERIENCE PLANNING FAQS`
- **Section H2:** `Good to Know Before *You Choose*`
- **Section Lead:** `Honest local answers on combining activities, ethical wildlife standards, monsoon seasons, and how our private pacing works.`

**01. Can I combine several of these experiences into one private Sri Lanka tour?**  
Yes — that is exactly how every Ceylon Voyage journey is built. Tap **Add to My Trip** on any activities or thematic routes that speak to you, and our Colombo planners will stitch them into one logical, weather-matched private loop with comfortable 2.5 to 4-hour daily drives and zero backtracking.

**02. Will my chauffeur take us to commission-based spice gardens, gem showrooms, or souvenir shops?**  
**Never.** We uphold a strict **Zero Forced Shop Detours Guarantee**. We never receive or encourage hidden detour commissions. If you genuinely wish to visit a working southern Ceylon cinnamon estate, an Ambalangoda mask carver, Barefoot handlooms, or an **NGJA-certified** Ratnapura sapphire studio, we take you strictly on your request and with zero sales pressure.

**03. How does Ceylon Voyage ensure wildlife safaris and whale watching are genuinely ethical?**  
We do not offer elephant riding or commercial touch-tank turtle hatcheries. Our national park safaris use private, vetted 4×4 jeep drivers who maintain respectful wildlife distances, switch off engines near animals, and avoid noisy jeep-crowds. For whale and dolphin watching in Mirissa, Kalpitiya, or Trincomalee, we book only accredited, safety-equipped vessels that observe marine mammals peacefully without chasing them.

**04. Which experiences work best during Sri Lanka's monsoon months (May to September)?**  
May through September is actually peak sunshine across half the island. You can enjoy glassy turquoise beaches and reef snorkeling in Trincomalee and Pasikudah, world-class surfing in Arugam Bay, flat-water kitesurfing in Kalpitiya, dry heritage climbs across Sigiriya, Polonnaruwa, and Kudumbigala, Jaffna's northern islands, the famous **Minneriya Elephant Gathering (Jul–Oct)**, thrilling Kitulgala white-water rafting, and classical monsoon Ayurveda retreats in Beruwala.

**05. Can you arrange the Kandy-to-Ella scenic train alongside our private activities?**  
Yes. Because reserved highland rail seats sell out quickly once released (typically 30 days in advance), we monitor release windows for guests touring with us. Most travelers love riding the most dramatic three-hour **Nanu Oya (Nuwara Eliya) to Ella** stretch while their private chauffeur drives all luggage ahead and meets them effortlessly at Ella Station.

**06. Are these experiences suitable for families with young children or older travelers?**  
Absolutely. Because every tour is 100% private, we adapt pacing, start times, and activity difficulty around your group. Families with children love Pasikudah's ultra-shallow lagoon, Udawalawe's gentle wild elephant safaris, and hands-on mask painting, while older travelers appreciate unhurried temple timing, minimal-stair viewpoints, smooth KDH high-roof vans, and two- to three-night boutique bases.

---

### B. Tailor-Made Route CTA Banner Copy (Bottom of `things-to-do.html`)
- **Eyebrow:** `CAN'T CHOOSE JUST ONE?`
- **H2:** `Let Us Weave Your Favorites Into *One Effortless Route*`
- **Body Copy:** `Share the experiences that caught your eye, your travel month, and your preferred pace. Our Colombo planners will craft a private, day-by-day Sri Lanka itinerary with a licensed chauffeur-guide, hand-picked stays, and zero forced stops — completely free to sketch and refine.`
- **Primary CTA Button:** `Plan My Tailor-Made Route →` (`index.html#trip-planner`)
- **Secondary CTA Button:** `Ask a Local Planner` *(Routes via `SITE_CONFIG.contact.whatsappNumber` when set, or falls back cleanly to `index.html#book-now` with zero raw placeholder brackets)*
- **Microcopy Beneath Buttons:** `100% Private · Weather-Matched Routing · No Deposit to Plan`

---

## Frontend Dev & SEO Specialist Implementation Handoff Checklist

| # | Action Item | Target File(s) | Notes |
| :---: | :--- | :--- | :--- |
| 1 | Replace legacy *"10 signature experiences across 10 destinations"* meta/OG/Twitter/JSON-LD copy with Section 1's **22 Curated Experiences** metadata + `ItemList` & `FAQPage` schemas | `things-to-do.html` | Fixes count contradiction vs. hero's `22` |
| 2 | Load `js/site-config.js` and bind header, mobile drawer, CTAs, and footer to `SITE_CONFIG` — removing all raw `[+94 XX XXX XXXX]`, `[info@ceylonvoyage.com]`, and `[Your Street Address]` brackets | `things-to-do.html` | Use clean online-desk fallbacks when config strings are empty |
| 3 | Align top header nav to the streamlined 6-link structure from `docs/homepage-copy-deck.md` | `things-to-do.html` | Visual/nav parity across site |
| 4 | Upgrade all 22 records in `ITEMS` with card summaries, consistent `days` badges (adding missing badges to `suggested-itineraries`, `rejuvenating-sri-lanka`, `romantic-sri-lanka`, `northern-sri-lanka`), dual-monsoon `bestTime` & `seasonTags`, and full 9-block sublink content | `js/experiences.js` | Preserve exact 22 `id` strings and existing `assets/images/what-to-do/*.webp` paths 1:1 |
| 5 | Implement deep-link hash routing (`#experience/<id>`) so every card opens a shareable, bookmarkable full editorial detail view and updates `document.title` / history cleanly | `js/experiences.js`, `things-to-do.html` | Pre-fill `index.html#book-now?experience=<id>` and wishlist `Add to My Trip` |
| 6 | Wire verified `destinations.html` cross-links only for the verified IDs listed in Block 8 of each experience; render regional mentions (`Mirissa`, `Udawalawe`, `Haputale`, `Kudumbigala`, `Kataragama`, `Kumana`) as plain styled text chips until added to `js/destinations.js` | `js/experiences.js` | Zero dead/broken links |

---

*End of Things to Do & 22-Experience Sublinks Complete Copy Deck — Ready for UI/UX Designer, Frontend Dev, and SEO Specialist handoff.*
