# Ceylon Voyage Sri Lanka — Tour Packages Copy Deck · Batch B (`tours.html` Category Hub + Shared Package UI + 16 Sightseeing Round Tours)

**Prepared by:** Copywriter  
**Date:** December 22, 2026  
**Project Folder:** `H:\web developments\travel agent`  
**Upstream References:** `docs/tour-packages-ui-spec.md` (canonical slugs, verified `destId` tokens, `js/tours-data.js` schema) & `docs/homepage-copy-deck.md` (quiet-luxury Sri Lankan insider voice)  
**Target Implementation:** `tours.html`, `tour-package.html`, `js/tours-data.js`, `js/tours.js`, `js/tour-package.js`  
**Audience:** Frontend Dev, SEO Specialist, QA Tester, UI/UX Designer, CEO  

---

## Brand Voice & Production Guardrails
- **Tone:** Quiet-luxury Sri Lankan insider hospitality — warm, unhurried, grounded in real local geography, temple etiquette, wildlife windows, and coastal seasonality. Zero loud sales clichés, zero exclamation-mark spam, zero fabricated reviews or unverified promises.
- **Italic Display Rule:** Words wrapped in `*italics*` inside H1/H2 headlines mark the Playfair Display italic accent word (`<em>...</em>`, styled in `--cv-gold-deep` on light surfaces or `--cv-gold-bright` on dark surfaces).
- **Placeholder & Pricing Tagging:** Every indicative USD rate and unconfirmed deposit/cancellation policy is explicitly tagged `[INDICATIVE PLACEHOLDER — VERIFY]` or `[VERIFY / REAL INPUT NEEDED]` so Frontend Dev and the business owner can audit before live launch.
- **Zero Raw Contact Brackets:** All WhatsApp, phone, and license UI strings hydrate dynamically from `window.SITE_CONFIG` with refined Online Desk fallbacks — never displaying raw bracket placeholders.

---

# PART 1: `tours.html` Category Hub & Shared `tour-package.html` UI Copy

## 1.1 SEO `<title>` & `<meta description>` Templates

### A. `tours.html` (Default & Dynamic Category Overrides)
- **Default (`All 46 Packages`):**
  - `<title>`: `Private Sri Lanka Tour Packages & Day Tours | Ceylon Voyage`
  - `<meta description>`: `Explore 46 private chauffeur-guided Sri Lanka tour packages — from Colombo and Kandy day excursions to cultural, wildlife, East Coast, Ramayana, and multi-day island circuits. Zero forced shop stops.`
- **Dynamic Category Pattern (`?category=<key>` or `?type=day|round`):**
  - `<title>`: `{Category Display Title} — Private Chauffeur-Guided Sri Lanka | Ceylon Voyage`
  - `<meta description>`: `{Category 1-sentence editorial hook} 100% private AC vehicle, licensed local chauffeur-guide, flexible daily pacing, and transparent quotes from Colombo.`
- **Category-Specific `<title>` Examples:**
  - `type=day`: `Private Sri Lanka Day Tours from Colombo & Kandy | Ceylon Voyage`
  - `type=round`: `Private Sri Lanka Round Tours (3 to 18 Days) | Ceylon Voyage`
  - `sightseeing`: `Sri Lanka Sightseeing Round Tours (3–18 Days) | Ceylon Voyage`
  - `ramayana`: `Sri Lanka Ramayana Trail Tour Packages (5–11 Days) | Ceylon Voyage`
  - `east-coast`: `Sri Lanka East Coast Tour Packages — May to Sep Sunshine | Ceylon Voyage`

### B. `tour-package.html?slug=<slug>` (Dynamic Package Detail Template)
- **`<title>` Template:** `{package.title} ({package.duration}) | Private Sri Lanka Tour · Ceylon Voyage`
  - *Example:* `Sri Lanka 8 Days Classic Tour (8 Days / 7 Nights) | Private Sri Lanka Tour · Ceylon Voyage`
- **`<meta description>` Template:** `{package.tagline} Travel privately across {Top 4 Route Stops} with an SLTDA-licensed chauffeur-guide, flexible daily pacing, and zero forced tourist-shop detours.` *(Trim gracefully to ~155 characters in `js/tour-package.js`.)*
- **JSON-LD (`TouristTrip` + `FAQPage`) Copy Guidance:** Populate `description` with `package.tagline`, `itinerary` with `package.routeStops` names, and `mainEntity` with the 4 rendered FAQ Q&As.

---

## 1.2 Dynamic Hero Copy (`tours.html` — All Views & 10 Canonical Categories)

> **Shared Breadcrumb Prefix:** `Home / Tours` *(when filtered: `Home / Tours / {Active Label}`)*  
> **Shared Stat Chip #3 (All Views):** `100% Private AC Vehicle · Zero Forced Stops`

| Filter Key / Query | Eyebrow | Playfair H1 (`*italic*` accent) | 2-Line Editorial Subtitle | Hero Stat Chips (1 & 2) |
| :--- | :--- | :--- | :--- | :--- |
| **`all`** *(All 46 Tours)* | `CURATED PRIVATE COLLECTIONS` | `Sri Lanka *Tour Packages*` | `Forty-six private chauffeur-guided journeys across Sri Lanka — from single-day heritage escapes to eighteen-day island odysseys, each tailored around your dates and travel pace.` | `46 Private Packages` · `1 – 18 Days` |
| **`type=day`** *(All Day Tours · 9)* | `SINGLE-DAY PRIVATE EXCURSIONS` | `Sri Lanka *Day Tours*` | `Already based in Colombo or Kandy? Discover fifth-century rock fortresses, highland tea valleys, wild elephant reserves, and colonial ramparts in one seamless door-to-door day.` | `9 Private Excursions` · `Full Day · 7–16 hrs` |
| **`type=round`** *(All Round Tours · 37)* | `TAILOR-MADE ISLAND CIRCUITS` | `Sri Lanka *Round Tours*` | `Multi-day private loops connecting UNESCO kingdoms, misty Ceylon tea hills, coastal national parks, and sunlit Indian Ocean bays — never rushed, never a shared bus.` | `37 Round Tours` · `3 – 18 Days` |
| **`colombo-day`** *(4)* | `DEPARTING COLOMBO & NEGOMBO` | `Colombo *Day Tours*` | `Step straight from your Colombo hotel into the island’s best stories — colonial avenues, Galle Dutch Fort, fifth-century Sigiriya with a village lunch, or dawn leopard country in Yala.` | `4 Day Excursions` · `8 – 16 hrs Door-to-Door` |
| **`kandy-day`** *(5)* | `DEPARTING ROYAL KANDY` | `Kandy *Day Tours*` | `Use Sri Lanka’s sacred hill capital as your quiet base for private excursions into misty Nuwara Eliya tea country, Sigiriya Lion Rock, Minneriya elephant gatherings, and Pinnawala.` | `5 Day Excursions` · `7 – 12 hrs Door-to-Door` |
| **`honeymoon`** *(2)* | `INTIMATE JOURNEYS FOR TWO` | `Honeymoon *Tour Packages*` | `Tea-planter bungalows, unhurried sunrise viewpoints, private coastal coves, and thoughtful space to breathe — romantic Sri Lanka routes shaped purely around the two of you.` | `2 Honeymoon Routes` · `7 & 12 Days` |
| **`budget`** *(6)* | `SMART-VALUE PRIVATE TRAVEL` | `Budget Value *Tours*` | `Thoughtfully paced routes that preserve full private AC comfort and a dedicated local chauffeur-guide while keeping daily driving distances and boutique guesthouse stays smartly priced.` | `6 Smart-Value Routes` · `3 – 6 Days` |
| **`ramayana`** *(4)* | `SACRED HERITAGE & PILGRIMAGE` | `Ramayana Trail *Tours*` | `Journey with quiet reverence across Sri Lanka’s revered coastal kovils, misty highland Ashok Vatika shrines, and ancient temples — paced comfortably for families and elders.` | `4 Pilgrimage Circuits` · `5 – 11 Days` |
| **`cultural`** *(2)* | `ANCIENT KINGDOMS & UNESCO SITES` | `Cultural & Heritage *Tours*` | `Walk two millennia of island civilization through Anuradhapura’s monumental stupas, Sigiriya’s sky palace, Polonnaruwa’s stone carvings, Dambulla’s cave murals, and sacred Kandy.` | `2 Heritage Circuits` · `5 & 12 Days` |
| **`east-coast`** *(4)* | `MAY TO SEPTEMBER SUNSHINE` | `East Coast *Tours*` | `When western coasts catch monsoon breezes, Sri Lanka’s eastern arc glows with glassy turquoise bays in Trincomalee and Pasikudah and mellow point-break surf in Arugam Bay.` | `4 East Coast Routes` · `8 – 14 Days` |
| **`beach`** *(2)* | `PALM-FRINGED INDIAN OCEAN BAYS` | `Beach Escape *Tours*` | `Golden coves, calm reef lagoons, whale-watching horizons, and sunset walks along Dutch colonial ramparts — unhurried coastal circuits across Sri Lanka’s sunlit southern and western shores.` | `2 Coastal Escapes` · `8 & 10 Days` |
| **`wildlife`** *(1)* | `TRACKS, FORESTS & WETLANDS` | `Wildlife & Safari *Tours*` | `An immersive naturalist’s circuit spanning Wilpattu, Minneriya, Knuckles cloud forest, Horton Plains, Yala, Bundala wetlands, and Sinharaja rainforest in private 4×4 comfort.` | `1 Expedition Route` · `15 Days / 14 Nights` |
| **`sightseeing`** *(16)* | `COMPLETE ISLAND DISCOVERY` | `Sightseeing *Round Tours*` | `Sixteen distinct private circuits from three-day southern escapes to an eighteen-day north-to-south odyssey — each crafted with its own geographic rhythm, coast, and depth.` | `16 Sightseeing Circuits` · `3 – 18 Days` |

> **Legacy Alias Hero Copy (for backward compatibility in `js/tours.js`):**
> - `?category=cultural-ramayana` *(6 packages)*: Eyebrow `SACRED & ANCIENT SRI LANKA` · H1 `Cultural & *Ramayana Tours*` · Subtitle `Explore Sri Lanka’s UNESCO royal capitals alongside revered Ramayana pilgrimage shrines on privately chauffeured, respectfully paced routes.`
> - `?category=beach-wildlife` *(3 packages)*: Eyebrow `SAFARI TRACKS & GOLDEN BAYS` · H1 `Beach & *Wildlife Tours*` · Subtitle `Pair Sri Lanka’s premier national parks and rainforest reserves with calm turquoise lagoons, southern surf bays, and colonial fort sunsets.`

---

## 1.3 Filter Control Dock, Empty State, Custom Banner & `My Trip` Drawer (`tours.html`)

### A. Filter Control Dock Labels
- **Row 1 — Category Tabs (`role="tablist"` or filter group):**
  `All (46)` · `Day Tours (9)` · `Colombo Day (4)` · `Kandy Day (5)` · `Honeymoon (2)` · `Budget (6)` · `Ramayana (4)` · `Cultural (2)` · `East Coast (4)` · `Beach (2)` · `Wildlife (1)` · `Sightseeing (16)`
- **Row 2 — Refinement Controls:**
  - **Duration Label (`aria-label` / `<label>`):** `Duration`
    - Options: `Any Duration` · `Day Tour (1 Day)` · `Short Break (3–5 Days)` · `Classic Week (6–8 Days)` · `Extended Circuit (9–12 Days)` · `Grand Odyssey (13–18 Days)`
  - **Best Season Label:** `Best Season`
    - Options: `All Seasons` · `Nov – Apr (South & West)` · `May – Sep (East Coast & Gathering)` · `Year-Round Routes`
  - **Search Input Label (`sr-only`):** `Search tour packages`
    - Placeholder: `Search Sigiriya, Ramayana, surf, 8 days...`
    - Clear Button `aria-label`: `Clear tour search`
  - **Currency Switcher Label:** `Display Currency` · Options: `USD` | `EUR` | `GBP` | `AUD`
    - Helper Note (subtle footnote or tooltip): `Display estimate only. Final quotes are itemized clearly in USD or your preferred currency.`
  - **Live Results Counter (`aria-live="polite"`):** `Showing {N} of 46 Packages`
  - **Reset Button:** `Reset filters`

### B. Package Card Microcopy (`.tour-card`)
- **Indicative Price Micro-Label (Round Tours):** `Indicative · 4★ Tier` → `From {symbol}{amount} pp`
- **Indicative Price Micro-Label (Day Tours):** `Indicative · Private Sedan` → `From {symbol}{amount} pp`
- **Card Primary Action:** `Explore Package →`
- **Wishlist Heart `aria-label`:** `Save {package.title} to My Trip` / `Remove {package.title} from My Trip`
- **Grid Footer Note:** `*Indicative private tour estimates per person based on two adults sharing. Every route can be adjusted by hotel tier, vehicle-only option, or extra nights.` `[INDICATIVE PLACEHOLDER — VERIFY]`

### C. Empty-State UI (0 Packages Matched)
- **Playfair H3:** `No preset route matches those exact filters`
- **Body Copy:** `Every Ceylon Voyage itinerary is private and flexible — we regularly combine coasts, adjust durations, or build a fresh loop around your exact travel dates.`
- **Primary Button (Gold):** `Reset All Filters`
- **Secondary Button (Emerald Outline):** `Design a Custom Route →` *(links to `index.html#trip-planner`)*

### D. Tailor-Made Custom Route Banner (Bottom Band of `tours.html`)
- **Eyebrow:** `BESPOKE ROUTE DESIGN`
- **Playfair H2:** `Want to Blend Two Routes — *or Start From Scratch?*`
- **Body Copy:** `Add two nights in Galle to a highland rail trip, flip a winter itinerary to the East Coast for July, or travel chauffeur-only with hotels you have already booked. Share your dates and our Colombo planners will draft a custom day-by-day route with zero obligation.`
- **Primary CTA (Gold):** `Build My Custom Itinerary →` *(links to `index.html#trip-planner`)*
- **Secondary CTA (Light Outline):** `Ask Our Colombo Desk` *(smooth-links or opens WhatsApp/contact cleanly via `SITE_CONFIG`)*

### E. Slide-Over `My Trip` Wishlist Drawer Copy
- **Header Trigger Button:** `My Trip` *(with numeric pill when `count > 0`)*
- **Drawer Eyebrow:** `PERSONAL SHORTLIST`
- **Drawer Title:** `Your Sri Lanka *Trip Shortlist*`
- **Secondary Tabs (when both stores exist):** `Saved Tours ({N})` · `Saved Places ({M})`
- **Empty State Copy:** `Tap the heart on any tour package or destination to gather ideas here. When you’re ready, we’ll weave your favorites into one seamless private itinerary.`
- **Primary Drawer CTA (Gold):** `Request Quote for My Shortlist`
- **Secondary Drawer CTA (WhatsApp Green / Fallback):** `Send Shortlist via WhatsApp` *(if `SITE_CONFIG.contact.whatsappNumber` is blank: `Copy Shortlist & Open Inquiry Form`)*
- **Clear Link:** `Clear shortlist`

---

## 1.4 Shared `tour-package.html` UI Blocks

### A. Hero Utility Actions, Lightbox, Related Section & Unknown-Slug Fallback
- **Quick Gallery Trigger:** `+ View Photos`
- **Lightbox Controls (`aria-label`):** `Previous photo` · `Next photo` · `Close photo gallery` · Counter: `{current} / {total}`
- **Save Button:** `Save to My Trip` *(toggled state: `Saved in My Trip`)*
- **Share Button:** `Share` · Toast (`aria-live="polite"`): `Package link copied to clipboard.`
- **At-a-Glance Bar Default Labels:** `Duration` · `Start & End` · `Travel Pace` · `Best Months` · `Vehicle & Guide` · `Hotel Tiers` *(Day Tours #6: `Format` → `Day Excursion · No Overnight`)*
- **Itinerary Accordion Controls:**
  - Section Eyebrow: `DAY-BY-DAY FLOW` · H2 (Round Tours): `Day-by-Day *Itinerary*` · H2 (Day Tours): `Full-Day *Schedule*`
  - Toggle Button: `Expand All` / `Collapse All`
  - Metadata Labels: `Drive` · `Key Stops` · `Meals` · `Overnight` · `Optional Upgrade` *(Day Tours omit `Overnight` and show `Return Drop-Off`)*
- **Included / Not Included Tab Labels:** `What’s Included` · `Not Included`
- **Related Packages Band:**
  - Eyebrow: `KEEP EXPLORING` · H2: `Similar Private *Journeys*` · Right Link: `View All 46 Packages →`
- **Unknown / Missing `?slug=` Graceful Fallback Notice:**
  - Eyebrow: `ITINERARY NOT FOUND`
  - H2: `We couldn’t find that exact route`
  - Body: `The link may have moved or been typed incorrectly. Browse all 46 private day tours and multi-day circuits below, or tell our Colombo planners what you have in mind.`
  - Primary CTA: `Browse All 46 Packages →` *(links to `tours.html`)* · Secondary CTA: `Design a Custom Route` *(links to `index.html#trip-planner`)*

---

### B. Hotel Comfort Tier Selector Cards (Round Tours — 4 Interactive Cards)
- **Section Micro-Heading:** `Choose Your Comfort Style`
- **Helper Line:** `Select a tier below to update the indicative estimate — or mix tiers across different regions when we finalize your custom quote.`

| Tier Key | Card Title | Optional Tag | Concise Card Copy |
| :--- | :--- | :---: | :--- |
| `3-star` | **3★ Boutique** | — | `Clean, locally owned boutique guesthouses and character lodges chosen for warm Sri Lankan hospitality and daily breakfast.` |
| `4-star` | **4★ Heritage** | `Recommended` | `Handpicked 4-star resorts, hill-country estates, and charming heritage stays balancing serene locations with effortless comfort.` |
| `5-star` | **5★ Luxury Villa** | — | `Five-star tea-planter bungalows, private-pool coastal villas, and flagship wildlife sanctuaries for unhurried island luxury.` |
| `chauffeur-only` | **Chauffeur & Vehicle Only** | `Flexible` | `Prefer to book your own hotels? Travel with our private AC vehicle, fuel, highway tolls, and dedicated licensed chauffeur-guide.` |

---

### C. Day Tour Vehicle Tier Selector Cards (Day Tours — 3 Interactive Cards)
- **Section Micro-Heading:** `Choose Your Private Vehicle`
- **Helper Line:** `Every day tour is 100% private to your party with hotel pickup, drop-off, fuel, expressway tolls, and chilled drinking water included.`

| Tier Key | Card Title | Ideal Party | Concise Card Copy |
| :--- | :--- | :---: | :--- |
| `sedan` | **Luxury Sedan** | `1–2 Guests` | `Quiet, modern air-conditioned hybrid sedan (Toyota Prius / Axio or similar) — smooth and efficient for couples and solo travelers.` |
| `suv` | **Premium SUV** | `2–3 Guests` | `Elevated cabin views and extra legroom for winding hill-country roads, longer coastal transfers, and added comfort.` |
| `kdh-van` | **KDH Van** | `4–7 Guests` | `Spacious Toyota HiAce KDH High-Roof with reclining seats, dual rear air-conditioning, and generous room for families or small groups.` |

*(Note for Frontend Dev: Add a quiet one-line caption beneath the 3 Day Tour cards: `Traveling with 8–14 guests? Mention your group size in the form for a private executive mini-coach.`)*

---

### D. Private Chauffeur-Guide & *Zero Forced Tourist-Shop Detours* Trust Card (`.pkg-trust-card`)
- **Eyebrow:** `THE CEYLON VOYAGE PROMISE`
- **Playfair H3:** `Private Chauffeur-Guide · *Zero Forced Tourist-Shop Detours*`
- **3 Guarantee Pillars:**
  1. **Zero Commission Detours** — `We never steer guests into unrequested spice gardens, gem showrooms, or tourist-trap buffets. If you would like to browse Ceylon tea, handlooms, or crafts, we recommend vetted makers strictly at your request.`
  2. **Licensed Local Chauffeur-Guide** — `One dedicated English-speaking Sri Lankan host accompanies your entire route — handling road logistics, temple etiquette, and hidden local lunch spots.` *(Badge hydrates `SITE_CONFIG.credentials.sltdaLicense` when set, falling back cleanly to `Licensed Local Operator`.)*
  3. **Your Pace, Every Morning** — `Start early to climb Sigiriya before the midday sun, linger over an extra pot of highland tea, or pause spontaneously for king coconut by the roadside.`

---

### E. Right Sticky Booking & Custom Quote Sidebar (`.pkg-sidebar`) + `SITE_CONFIG` Fallback Copy

- **Top Eyebrow:** `100% PRIVATE TOUR`
- **Currency Switcher:** `USD` | `EUR` | `GBP` | `AUD`
- **Price Micro-Label:** `Indicative Private Estimate · {Selected Tier}`
- **Price Value:** `From {symbol}{amount}` + `/ person` *(tagged `[INDICATIVE PLACEHOLDER — VERIFY]` in source data)*
- **Estimate Clarification Note:** `Indicative estimate based on 2 guests sharing. Exact itemized quote confirmed cleanly by our Colombo desk.`
- **Compact Tier Pill Labels (Synced with Left Column):** `Chauffeur-Only` · `3★` · `4★` · `5★` *(Day Tours: `Sedan` · `SUV` · `KDH Van`)*
- **Pre-Filled Package Chip:** `Selected Route: {package.title}`

#### Compact 5-Field Quote Form Copy (`#pkg-quote-form`)
1. **Field 1 Label:** `Full Name *` · *Placeholder:* `e.g., Clara & Daniel`
2. **Field 2 Label:** `Email or WhatsApp *` · *Placeholder:* `name@email.com or +44 7...`
3. **Field 3 Label:** `Preferred Arrival Date` · *(HTML date input)*
4. **Field 4 Label:** `Travelers` · *Options:* `1 Guest`, `2 Guests`, `3–4 Guests`, `5–6 Guests`, `7+ Guests`
5. **Field 5 Label:** `Custom Notes (Optional)` · *Placeholder:* `e.g., Add Kandy–Ella train seats, extra Galle night, vegetarian meals, or child seat...`

#### Sidebar Buttons & Live Feedback States
- **Primary Button (Ceylon Gold):** `Request Free Custom Quote`
- **Secondary Button (Refined WhatsApp Green):**
  - *When `SITE_CONFIG.contact.whatsappNumber` is populated:* `Customize via WhatsApp`
  - *When `SITE_CONFIG.contact.whatsappNumber` is blank (clean Online Desk fallback — zero raw brackets):* `Copy Trip Brief & Enquire`
- **`SITE_CONFIG` WhatsApp Fallback Banner / Toast Copy (when WhatsApp number is not yet configured):**
  > `Our direct WhatsApp line is being finalized — your selected route and tier details have been copied and pre-filled into the quote form above. Submit below and our Colombo desk will reply shortly.`
- **Pre-Filled WhatsApp / Clipboard Brief Template:**
  > `Hello Ceylon Voyage Sri Lanka, I would like a tailored quote for:`  
  > `• Package: {package.title} ({package.duration})`  
  > `• Preferred Tier: {selectedTierLabel}`  
  > `• Arrival Date: {date || 'Flexible'}`  
  > `• Travelers: {travelers}`  
  > `• Display Currency: {currency}`  
  > `• Notes: {notes || 'None yet'}`
- **Inline Validation Messages:**
  - Missing Name: `Please enter your name so we know how to address your itinerary.`
  - Missing Email/WhatsApp: `Please add an email address or WhatsApp number so our planner can send your quote.`
- **Form Submission Confirmation State:**
  - **Headline:** `Your Custom Inquiry Is Ready`
  - **Body:** `Thank you, {name}. Your tailored request for {package.title} ({selectedTierLabel}) has been logged with our Colombo desk. We will send an itemized day-by-day proposal with zero obligation.`
  - **Secondary Utility Action:** `Copy Summary to Clipboard` *(Toast: `Inquiry summary copied.`)*
- **Risk-Reversal Microcopy Footer (3 inline items):**
  `No deposit to plan` · `Free itinerary revisions` · `{SITE_CONFIG.contact.responseSlaText || 'Colombo Desk · Mon–Sun (UTC+5:30)'}`

#### Sticky Mobile Bottom Bar Copy (`<768px` only)
- **Left Stack:** `From {symbol}{amount} pp` / `{days} Days · {shortTierLabel}` *(Day Tours: `Full Day · {shortTierLabel}`)*
- **Green Button:** `WhatsApp` *(or `Copy Brief` when `whatsappNumber` is blank)*
- **Gold Button:** `Enquire`

---

### F. 4 Shared Package FAQs (`#pkg-faq`)
- **Eyebrow:** `COMMON QUESTIONS` · **Playfair H2:** `Planning *This Tour*`

1. **Q1 — Can we customize the pace, swap hotels, or add extra beach nights?**
   - **A:** Yes — every itinerary on Ceylon Voyage is 100% private and built as a starting canvas. You can slow down a multi-day loop to two or three nights per region, upgrade a single stay to a tea-country bungalow, add the Kandy–Ella scenic train, or travel on a Chauffeur & Vehicle Only basis if you prefer booking your own accommodations.

2. **Q2 — How do quotes, deposits, and cancellation terms work?**
   - **A:** Requesting a tailored itinerary and itemized quote is completely free with no deposit required to plan or revise your route. Once you approve your final hotels and dates, a booking deposit secures rooms and vehicle allocation, with clear cancellation and free date-change windows stated in writing on your confirmation. `[VERIFY / REAL INPUT NEEDED — confirm exact deposit percentage, balance due date, and free cancellation window before publishing]`

3. **Q3 — What vehicle standards and chauffeur-guide qualifications can we expect?**
   - **A:** You travel in a privately assigned, modern, air-conditioned vehicle sized comfortably for your group and luggage — never a shared coach. Every journey is hosted by an English-speaking, licensed Sri Lankan chauffeur-guide who handles highway navigation, hotel check-ins, and flexible sightseeing stops, backed by our strict zero forced tourist-shop detours guarantee.

4. **Q4 — What if our travel dates fall during one of Sri Lanka’s monsoons?**
   - **A:** Sri Lanka’s two alternating monsoons mean clear skies are always waiting on one side of the island. From November to April, South and West Coast beaches (Galle, Mirissa, Bentota) are dry and calm; from May to September, sunshine shifts cleanly to the East Coast (Trincomalee, Pasikudah, Arugam Bay) while the Cultural Triangle remains ideal almost year-round. Tell us your dates and we will adapt the coastal finale seamlessly.

---

# PART 2: All 16 Sightseeing Round Tour Packages (`category: "sightseeing"`)

## 2.1 Differentiation Matrix (All 16 Sightseeing Circuits at a Glance)

| # | Canonical `slug` | Duration | Distinct Route Focus & Ideal Traveler | Bestseller |
| :-: | :--- | :---: | :--- | :---: |
| 1 | `sri-lanka-3-days-south-tour` | 3D / 2N | **Southern Coast Mini-Break:** Bentota mangroves, Galle Dutch Fort & Mirissa bays via expressway. | — |
| 2 | `07-days-sightseeing-tour-package` | 7D / 6N | **Relaxed Classic (No Ella Rush):** Sigiriya, Kandy, Nuwara Eliya tea hills & calm Bentota beach finale. | — |
| 3 | `7-days-holidays-to-sri-lanka-06-nights` | 7D / 6N | **Highland Rail & Nine Arch Week:** Adds the Nuwara Eliya–Ella scenic train & mountain trails before Bentota. | — |
| 4 | `sri-lanka-one-week-holiday-tour-package` | 7D / 6N | **Culture, Tea, Galle Fort & Colombo Finale:** Swaps resort beach for colonial Galle ramparts & Colombo dining. | — |
| 5 | `08-days-sightseeing-tour-package` | 8D / 7N | **Culture, Highlands & Galle Fort (Zero Safari Rush):** Extra time in Dambulla, Ella & Galle without early jeep drives. | — |
| 6 | `sri-lanka-8-days-classic-tour` | 8D / 7N | **Flagship "Big Four" Circuit:** UNESCO Sigiriya/Dambulla, Kandy, Nuwara Eliya, Yala leopard safari & Galle Fort. | `true` |
| 7 | `sri-lanka-8-days-sightseeing-tour` | 8D / 7N | **Family-Friendly Rail & Bentota Lagoon Loop:** Sigiriya, Kandy, Ella train & two unhurried Bentota resort nights. | — |
| 8 | `sri-lanka-9-days-sightseeing-tour` | 9D / 8N | **Rainforest & River Edition:** Adds Kitulgala’s Kelani Gorge & rafting alongside Sigiriya, Ella, Yala & Galle. | — |
| 9 | `10-days-sri-lanka-tour` | 10D / 9N | **Flagship Royal Kingdoms, Rail & Leopard Loop:** Adds sacred Anuradhapura to Sigiriya, Kandy, Ella, Yala & Galle. | `true` |
| 10 | `sri-lanka-10-days-sightseeing-tour` | 10D / 9N | **Cloud-Forest Trails & World’s End Edition:** Trades north drive for dawn Horton Plains trek + slower highlands. | — |
| 11 | `sri-lanka-11-days-tour-package-10-nights` | 11D / 10N | **Complete Circuit + Mirissa Beach & Whale Bay:** Adds two relaxed coastal nights in Mirissa before Galle Fort. | — |
| 12 | `sri-lanka-12-days-sightseeing-tour` | 12D / 11N | **Knuckles Mountain Wilderness Edition:** Adds UNESCO Knuckles Range trekking between Kandy, tea hills, Yala & Mirissa. | — |
| 13 | `sri-lanka-13-days-sightseeing-tour` | 13D / 12N | **Sacred Summit & Medieval Kingdoms:** Adds Polonnaruwa ruins & starlit Adam’s Peak (Sri Pada) climb + Bentota rest. | — |
| 14 | `sri-lanka-13-days-surf-and-heritage-tour-package-12-nights` | 13D / 12N | **Dual-Coast Surf & Heritage Crossover:** Connects Sigiriya, Kandy & Ella to Arugam Bay point breaks, Yala & Weligama surf. | — |
| 15 | `14-days-sightseeing-tour` | 14D / 13N | **Fortnight Dual-Safari Grand Circuit:** Wilpattu AND Yala leopards, Anuradhapura & Polonnaruwa, rail, Mirissa & Galle. | `true` |
| 16 | `sri-lanka-18-days-heritage-and-coastal-odyssey-17-nights` | 18D / 17N | **Complete North-to-South Island Odyssey:** Adds northern Jaffna peninsula & Trincomalee east coast to the full island arc. | — |

---
## 2.2 Sightseeing Round Tour Packages (1 – 16)

---

### Package 01 — Sri Lanka 3 Days South Tour

- **Canonical `slug`:** `sri-lanka-3-days-south-tour`
- **Exact `title`:** `Sri Lanka 3 Days South Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 3` · `nights: 2` · `duration: "3 Days / 2 Nights"` · `bestseller: false`
- **Badge:** `SOUTH COAST MINI-BREAK · 3 Days / 2 Nights`
- **Tagline:** `A sunlit three-day southern escape weaving Bentota’s quiet mangroves, 17th-century Galle Dutch Fort ramparts, and Mirissa’s golden Indian Ocean bays.`
- **Route Stops (`routeStops`):** `Colombo (colombo)` → `Bentota (bentota)` → `Galle (galle)` → `Mirissa (mirissa)`

#### Editorial Story (`summary`)
Short on time in Colombo yet eager to feel Sri Lanka’s coastal soul? This three-day private southern break glides effortlessly down the Southern Expressway into a gentler rhythm of cinnamon-scented river lagoons, coral-stone Dutch bastions, and palm-lined turquoise crescents. Every driving stretch stays under two hours, leaving long, unhurried afternoons for ocean swims and courtyard coffee.

Your licensed chauffeur-guide handles every coastal transfer and quiet local stop along the way — from an early-morning mangrove boat safari in Bentota to golden-hour walks atop Galle Fort’s sea walls and optional seasonal blue-whale sightings off Mirissa. It is an ideal standalone long weekend, Colombo business extension, or soft landing before flying onward.

#### At-a-Glance (`atAGlance`)
- **Duration:** `3 Days / 2 Nights`
- **Start & End:** `Colombo / CMB Airport (Round Trip)`
- **Travel Pace:** `Relaxed · 1.5–2.5 hrs/day`
- **Best Months:** `Nov – Apr` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Glide by private boat through Bentota and Madu River mangrove tunnels and quiet cinnamon islets.
- Stroll the UNESCO-listed coral ramparts, lighthouse, and boutique cafés of 17th-century Galle Dutch Fort at sunset.
- Unwind beside Mirissa’s golden crescent bay, Coconut Tree Hill, and tranquil southern swimming coves.
- Travel swiftly via Sri Lanka’s Southern Expressway with zero long inland transfers and zero forced shop stops.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — Colombo to Bentota Lagoons & Galle Fort Arrival**
  - **Drive:** `~2.5 hrs · 125 km` (via Southern Expressway & coastal road)
  - **Key Stops:** `Bentota River Mangroves · Kosgoda Coastal Stretch · Galle Dutch Fort`
  - **Meals:** `At Leisure (Curated coastal lunch stop recommended en route)`
  - **Overnight:** `Galle / Unawatuna`
  - **Optional Upgrade:** `Private guided architectural walk inside Geoffrey Bawa’s Lunuganga Estate in Bentota.`
  - **Narrative:** Depart Colombo after breakfast and follow the palm-lined coast south to Bentota. Board a quiet river skiff past water monitors, kingfishers, and shaded mangrove creeks before continuing to Galle in time for a golden-hour promenade along the 17th-century fort ramparts.
- **Day 02 — Mirissa Golden Bays & Southern Coastline**
  - **Drive:** `~1 hr · 36 km` (each way along coastal road)
  - **Key Stops:** `Weligama Bay · Coconut Tree Hill · Mirissa Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa / Galle`
  - **Optional Upgrade:** `Ethical morning blue-whale & spinner-dolphin boat excursion from Mirissa Harbour (November – April) or beginner surf lesson in Weligama.`
  - **Narrative:** Wake to sea breezes and trace the sunlit southern headland toward Mirissa. Spend a slow day swimming in clear sheltered bays, watching stilt-fishing viewpoints along the coast, and enjoying freshly grilled reef fish beside the sand as twilight settles over the Indian Ocean.
- **Day 03 — Slow Galle Morning & Private Return to Colombo / CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 145 km` (via Southern Expressway)
  - **Key Stops:** `Galle Fort Boutiques & Maritime Museum · Colombo / CMB Drop-off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Curated Colombo colonial lunch or Geoffrey Bawa’s Number 11 residence visit before your evening flight.`
  - **Narrative:** Enjoy a relaxed final morning sipping single-origin Ceylon coffee inside Galle Fort’s leafy courtyards. When you are ready, your chauffeur-guide transfers you smoothly up the Southern Expressway straight to your Colombo hotel or Bandaranaike International Airport (CMB).

#### Included / Not Included
- **Included:** Private AC vehicle with fuel, expressway tolls & parking · Dedicated licensed English-speaking chauffeur-guide (including meals & stay) · 2 nights accommodation in your chosen tier with daily breakfast *(unless Chauffeur-Only)* · Complimentary chilled water daily · 24/7 Colombo WhatsApp desk support · Zero forced tourist-shop detours guarantee.
- **Not Included:** International flights & Sri Lanka ETA visa · Lunches, dinners & personal beverages · Boat safari, Lunuganga, or whale-watching tickets (itemized transparently or pre-arranged on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$165 pp` · `3-star`: `$275 pp` · `4-star`: `$395 pp` · `5-star`: `$690 pp` *(per person, 2 sharing)*

---

### Package 02 — 07 Days Sightseeing Tour Package

- **Canonical `slug`:** `07-days-sightseeing-tour-package`
- **Exact `title`:** `07 Days Sightseeing Tour Package`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 7` · `nights: 6` · `duration: "7 Days / 6 Nights"` · `bestseller: false`
- **Badge:** `RELAXED CLASSIC · 7 Days / 6 Nights`
- **Tagline:** `An unhurried first-timer’s week linking Sigiriya’s ancient sky citadel, royal Kandy, Nuwara Eliya’s tea hills, and calm golden sands in Bentota.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Bentota (bentota)`

#### Editorial Story (`summary`)
Designed for travelers who want Sri Lanka’s signature contrasts without packing up every single morning, this relaxed seven-day loop deliberately skips longer eastern mountain detours in favor of two calm nights in the Cultural Triangle and generous coastal rest in Bentota. You experience fifth-century citadels, sacred hill temples, misty tea estates, and warm Indian Ocean tides at an easy, restorative tempo.

Each transfer flows cleanly along well-paved highways and scenic tea passes, keeping daily driving comfortable for couples, families, and multi-generational travelers alike. From an early-morning climb up Sigiriya before the crowds to freshly steeped highland Pekoe tea in Nuwara Eliya, every chapter feels unhurried and deeply personal.

#### At-a-Glance (`atAGlance`)
- **Duration:** `7 Days / 6 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Relaxed · 2.5–3.5 hrs/day`
- **Best Months:** `Nov – Apr (Cultural & Hills Year-Round)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Unwind beside Negombo’s breezy lagoon on arrival night so you begin your inland route refreshed.
- Climb UNESCO-listed Sigiriya Lion Rock at cool morning light with two unhurried nights in the Cultural Triangle.
- Witness evening drumming rituals at Kandy’s Temple of the Sacred Tooth Relic and stroll Peradeniya’s giant bamboo avenues.
- Tour a working single-origin Nuwara Eliya tea estate and descend gently to calm resort sands in Bentota.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Negombo Coastal Rest**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Lagoon & Beachfront`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Private sunset catamaran sail along Negombo’s historic fishing coast.`
  - **Narrative:** Your chauffeur-guide meets you at Bandaranaike International Airport with chilled water and a quiet transfer just twenty-five minutes to Negombo. Shake off your flight with an unhurried ocean breeze and a fresh seafood dinner overlooking the Indian Ocean.
- **Day 02 — Negombo to Sigiriya Cultural Heartland**
  - **Drive:** `~3.5 hrs · 148 km`
  - **Key Stops:** `Kurunegala Coconut Belt · Dambulla Cave Temple`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Optional Upgrade:** `Afternoon private 4×4 elephant gathering safari in Minneriya or Kaudulla National Park.`
  - **Narrative:** Leave the coast behind and travel northeast through lush coconut groves into the ancient Cultural Triangle. Pause to explore Dambulla’s first-century gilded rock cave murals before checking into your forested Sigiriya retreat.
- **Day 03 — Sunrise at Sigiriya Lion Rock & Rural Village Rhythm**
  - **Drive:** `~30 mins · Local touring`
  - **Key Stops:** `Sigiriya Rock Fortress · Quiet Lakeside Village`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Optional Upgrade:** `Guided sunset walk up neighboring Pidurangala Rock for panoramic views back toward Lion Rock.`
  - **Narrative:** Begin early at 7:00 AM to ascend fifth-century Sigiriya Rock Fortress in cool golden light, passing water gardens, mirror walls, and ancient frescoes. Spend an unhurried afternoon by your pool or cycling quiet red-earth village lanes beside lotus-filled reservoirs.
- **Day 04 — Sigiriya to Sacred Royal Kandy**
  - **Drive:** `~2.5 hrs · 90 km`
  - **Key Stops:** `Matale Foothills · Temple of the Sacred Tooth Relic · Kandy Lake`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Private Kandyan dance showcase and hilltop sunset at Bahirawakanda.`
  - **Narrative:** Climb steadily into the misty central foothills toward Sri Lanka’s last royal kingdom, stopping strictly where you wish — zero unsolicited spice-garden detours. In the cool of evening, experience the flickering oil lamps and traditional drumming inside the Temple of the Sacred Tooth Relic.
- **Day 05 — Peradeniya Gardens & Tea Country Ascent to Nuwara Eliya**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Working Ceylon Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `High tea on the manicured veranda of a heritage colonial hill club.`
  - **Narrative:** Wander royal palm avenues and orchid houses at Peradeniya before winding upward through emerald tea carpets and misty waterfalls. Tour a working highland tea estate to taste freshly plucked Nuwara Eliya Pekoe right at the source, arriving in cool mountain air by late afternoon.
- **Day 06 — Scenic Descent to Bentota’s Golden Shore**
  - **Drive:** `~4.5 – 5 hrs · 210 km`
  - **Key Stops:** `St. Clair’s & Devon Falls Viewpoints · Kitulgala River Valley · Bentota Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Optional Upgrade:** `Sunset Bentota River mangrove skiff or private Ayurvedic wellness treatment.`
  - **Narrative:** Watch mountain tea slopes soften into rainforest valleys and rubber estates as you descend toward the southwest coast. Arrive in Bentota with plenty of afternoon sunshine left for an Indian Ocean swim and an unhurried final coastal evening.
- **Day 07 — Bentota Morning & Private Transfer to CMB Airport**
  - **Drive:** `~1.5 – 2 hrs · 108 km` (via Southern & Outer Circular Expressway)
  - **Key Stops:** `Bentota Beachfront · CMB Airport Departure`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Day-use room extension or Colombo boutique shopping stop before late-night flights.`
  - **Narrative:** Savor a slow beachfront breakfast and one last walk along Bentota’s quiet sands. Your chauffeur-guide times your expressway airport transfer comfortably around your international check-in window.

#### Included / Not Included
- **Included:** Private AC vehicle with fuel, tolls & parking · Dedicated licensed English-speaking chauffeur-guide · Airport meet & greet at CMB · 6 nights hotel stays in chosen tier with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · 24/7 Colombo desk support · Zero forced shop detours guarantee.
- **Not Included:** Flights & Sri Lanka ETA visa · Lunches, dinners & beverages · Entrance tickets & optional safari jeeps (itemized transparently or bundled on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$310 pp` · `3-star`: `$540 pp` · `4-star`: `$760 pp` · `5-star`: `$1,280 pp` *(per person, 2 sharing)*

---

### Package 03 — 7 Days Holidays to Sri Lanka (06 Nights)

- **Canonical `slug`:** `7-days-holidays-to-sri-lanka-06-nights`
- **Exact `title`:** `7 Days Holidays to Sri Lanka (06 Nights)`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 7` · `nights: 6` · `duration: "7 Days / 6 Nights"` · `bestseller: false`
- **Badge:** `HIGHLAND RAIL WEEK · 7 Days / 6 Nights`
- **Tagline:** `The iconic seven-day Sri Lanka loop — combining Sigiriya, sacred Kandy, the scenic highland train across Ella’s Nine Arch Bridge, and Bentota’s sunlit beach.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Bentota (bentota)`

#### Editorial Story (`summary`)
If your seven-day wishlist centers on Sri Lanka’s celebrated hill-country railway and Ella’s misty mountain ridges, this brisk yet thoughtfully paced circuit delivers every landmark without wasting an hour on backtracking. While our relaxed seven-day option stays in Nuwara Eliya, this route threads onward by blue mountain train straight into Ella Gap.

Your luggage travels seamlessly in your private car while you lean beside open carriage windows past cloud forests, tea pickers, and stone viaducts. After sunrise hikes around Little Adam’s Peak and the Nine Arch Bridge, you sweep down to the southwest coast for a warm Indian Ocean finish in Bentota before returning smoothly to Colombo Airport.

#### At-a-Glance (`atAGlance`)
- **Duration:** `7 Days / 6 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Active-Balanced · 3–4 hrs/day`
- **Best Months:** `Nov – Apr (Highlands & Culture Year-Round)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Ride the legendary Nanu Oya (Nuwara Eliya) to Ella scenic highland train while your chauffeur transports your luggage door-to-door.
- Walk to Ella’s nine-span colonial stone viaduct (Nine Arch Bridge) and watch mountain mist lift over Little Adam’s Peak.
- Climb fifth-century Sigiriya Lion Rock at first light and attend evening temple drumming in royal Kandy.
- Conclude with warm coastal breezes along Bentota’s calm palm-fringed shoreline.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Welcome & Direct Drive to Sigiriya**
  - **Drive:** `~3.5 hrs · 150 km` (or Negombo overnight if arriving late evening)
  - **Key Stops:** `Negombo Coastal Gateway · Dambulla Foothills · Sigiriya`
  - **Meals:** `At Leisure`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Stop at Kurunegala for fresh king coconut and a curated village-style clay-pot lunch.`
  - **Narrative:** Step off your flight into the calm welcome of your chauffeur-guide and head straight into Sri Lanka’s verdant Cultural Triangle. Settle into your jungle-fringed lodge beneath towering rock outcrops for a peaceful first evening.
- **Day 02 — Sigiriya Lion Rock & Dambulla to Royal Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Dambulla Royal Cave Temple · Temple of the Tooth`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Private heritage guide inside Sigiriya and Dambulla for deeper architectural context.`
  - **Narrative:** Ascend Sigiriya Lion Rock at 7:00 AM before the midday warmth rises, then admire the serene painted Buddha caves of Dambulla. Drive into the central hills of Kandy in time for the atmospheric evening pooja at the Temple of the Sacred Tooth Relic.
- **Day 03 — Kandy Botanicals to Misty Nuwara Eliya**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Waterfall · Tea Estate Tasting`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Evening fireside dinner inside a restored 19th-century tea-planter bungalow.`
  - **Narrative:** Stroll beneath towering bamboo groves in Peradeniya before climbing scenic hairpin passes lined with terraced Ceylon tea. Pause beside roaring Ramboda Falls and sample fresh highland harvests before checking into cool, flower-lined Nuwara Eliya.
- **Day 04 — The Celebrated Highland Train to Ella**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage travels privately by car`
  - **Key Stops:** `Nanu Oya Station · Pattipola Summit · Demodara · Ella Gap`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `First-class observation or reserved second-class open-window seating arranged subject to railway release dates.`
  - **Narrative:** Board Sri Lanka’s most beloved railway journey as the blue carriages wind across cloud-forest ridges, emerald tea valleys, and cascading streams. Your chauffeur meets you effortlessly on Ella’s platform and escorts you to your hillside hideaway overlooking Ella Gap.
- **Day 05 — Nine Arch Bridge, Little Adam’s Peak & Descent Toward the South**
  - **Drive:** `~4 – 4.5 hrs · 215 km` (afternoon descent via Udawalawe / Southern Expressway)
  - **Key Stops:** `Little Adam’s Peak · Nine Arch Bridge · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Optional Upgrade:** `Add a 3-hour private Udawalawe elephant jeep safari en route down from the hills.`
  - **Narrative:** Greet the highland morning with an easy ridge walk up Little Adam’s Peak and photos beside the arched stonework of Nine Arch Bridge. After lunch in Ella, glide down from the mountains past Ravana Falls onto the warm southern plains and coastal sands of Bentota.
- **Day 06 — Full Unhurried Beach Day in Bentota**
  - **Drive:** `Local leisure only`
  - **Key Stops:** `Bentota Golden Beach · Bentota River Mangroves`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Optional Upgrade:** `Private Geoffrey Bawa Lunuganga garden tour or tranquil river lagoon sunset cruise.`
  - **Narrative:** Keep the entire day wonderfully unscheduled — swim in warm swells, read beneath leaning palms, or take an unhurried boat glide through Bentota’s quiet mangrove islands before a farewell coastal dinner.
- **Day 07 — Bentota Farewell to CMB Airport**
  - **Drive:** `~1.5 – 2 hrs · 108 km` (via Expressway)
  - **Key Stops:** `CMB International Airport Departure`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Colombo café and souvenir stop (curated fair-trade boutiques only — never tourist traps).`
  - **Narrative:** Enjoy one last sunlit tropical breakfast before your chauffeur-guide drives you effortlessly up the expressway to Colombo Airport for your onward flight.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, expressway tolls & parking · Licensed English-speaking chauffeur-guide · Airport meet & greet · Scenic train ticket booking assistance (Nanu Oya → Ella, subject to Sri Lanka Railways release) · 6 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · Zero forced shop detours guarantee.
- **Not Included:** International flights & ETA visa · Lunches & dinners · Monument tickets & optional Udawalawe safari · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$325 pp` · `3-star`: `$565 pp` · `4-star`: `$795 pp` · `5-star`: `$1,340 pp` *(per person, 2 sharing)*

---

### Package 04 — Sri Lanka One Week Holiday Tour Package

- **Canonical `slug`:** `sri-lanka-one-week-holiday-tour-package`
- **Exact `title`:** `Sri Lanka One Week Holiday Tour Package`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 7` · `nights: 6` · `duration: "7 Days / 6 Nights"` · `bestseller: false`
- **Badge:** `HERITAGE & COLONIAL COAST · 7 Days / 6 Nights`
- **Tagline:** `Ancient citadels, emerald tea estates, UNESCO Galle Dutch Fort ramparts, and a curated culinary evening in vibrant Colombo — all inside one seamless week.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Galle (galle)` → `Colombo (colombo)`

#### Editorial Story (`summary`)
Not every traveler wants a sleepy resort finish. Tailored for culture, architecture, and food lovers, this seven-day route pairs Sri Lanka’s UNESCO Cultural Triangle and cool Nuwara Eliya tea hills with two storied coastal cities: 17th-century Galle Dutch Fort and contemporary Colombo.

You move fluidly from Sigiriya’s ancient stone gardens and Kandy’s royal lake down to Galle’s coral-walled boutiques and sunset bastions, then close your week with a final night in Colombo — exploring Geoffrey Bawa’s tropical modernism, colonial Fort verandas, and some of South Asia’s finest contemporary Sri Lankan dining just forty-five minutes from the airport.

#### At-a-Glance (`atAGlance`)
- **Duration:** `7 Days / 6 Nights`
- **Start & End:** `CMB Airport / Colombo`
- **Travel Pace:** `Balanced · 2.5–4 hrs/day`
- **Best Months:** `Year-Round (South Coast Peak Nov – Apr)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Climb fifth-century Sigiriya Rock Fortress at sunrise and explore Kandy’s Temple of the Sacred Tooth Relic.
- Experience high-elevation Nuwara Eliya tea estates and misty highland waterfalls with comfortable daily drives.
- Stay inside or beside UNESCO-listed Galle Dutch Fort for twilight rampart walks, artisan galleries, and courtyard cafés.
- Finish with a curated Colombo architecture and dining evening — making departure-day airport transfers effortless.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Welcome via Negombo to Sigiriya**
  - **Drive:** `~3.5 hrs · 150 km`
  - **Key Stops:** `Negombo Coastal Gateway · Dambulla Cave Temple · Sigiriya`
  - **Meals:** `At Leisure`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `First-night decompression stay in Negombo for late-night flight arrivals (adjustable cleanly).`
  - **Narrative:** Meet your dedicated chauffeur-guide at CMB Airport and head inland through coconut country into the ancient heartland. Stop at Dambulla’s cave sanctuaries if your arrival is early, arriving at your Sigiriya sanctuary in time for sunset over the dry-zone canopy.
- **Day 02 — Sigiriya Lion Rock & Scenic Drive to Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Morning village breakfast overlooking Sigiriya’s lotus moat before heading south.`
  - **Narrative:** Beat the sun up Sigiriya’s ancient staircases to take in sweeping views from King Kashyapa’s sky citadel. Continue south into the central hills of Kandy for a lakeside stroll and the evening ceremonial drumming at the Sacred Tooth Relic shrine.
- **Day 03 — Peradeniya Royal Gardens to Nuwara Eliya Tea Hills**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Botanical Gardens · Ramboda Falls · Working Tea Estate`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Private tea-planter guided estate walk and curated white-tea tasting.`
  - **Narrative:** Begin beneath century-old tropical trees in Peradeniya before climbing into cool, emerald tea country. Pause beside misty cascades and tour a working highland estate, arriving in Nuwara Eliya with crisp afternoon air for Gregory Lake or colonial club verandas.
- **Day 04 — Highlands to Colonial Galle Dutch Fort**
  - **Drive:** `~4.5 – 5 hrs · 225 km` (scenic descent joining the Southern Expressway)
  - **Key Stops:** `Highland Waterfalls · Galle Dutch Fort Ramparts & Lighthouse`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Private historian-led twilight walk through Galle Fort’s Dutch-era mansions and alleys.`
  - **Narrative:** Descend from cool tea ridges through lush southern valleys straight toward the Indian Ocean. Check into your heritage Galle Fort boutique hotel in time to watch the sky turn amber above Flag Rock and Utrecht Bastion.
- **Day 05 — Slow Coastal Morning in Galle & Unawatuna Coves**
  - **Drive:** `~20 – 30 mins · Local coastal touring`
  - **Key Stops:** `Galle Fort Galleries · Thalpe / Unawatuna Reef Coast · Cinnamon Estate`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Private hands-on southern Sri Lankan rice-and-curry cooking class in a Galle spice-hill home.`
  - **Narrative:** Savor an unhurried day exploring Galle’s quiet bookshops, handloom studios, and sheltered southern coves. Enjoy a breezy oceanfront lunch and watch local cricket games play out along the historic sea ramparts at dusk.
- **Day 06 — Southern Expressway to Contemporary Colombo**
  - **Drive:** `~2 hrs · 125 km`
  - **Key Stops:** `Gangaramaya Temple · Independence Square · Galle Face Green`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Optional Upgrade:** `Guided visit to Geoffrey Bawa’s Number 11 residence and dinner reservation at Ministry of Crab or Curry Leaf.`
  - **Narrative:** Glide smoothly north into Sri Lanka’s coastal capital. Explore Colombo’s layered colonial quarters, serene lakeside shrines, and lively sunset promenade at Galle Face Green before a memorable final evening of island gastronomy.
- **Day 07 — Colombo Morning & Private Airport Transfer**
  - **Drive:** `~45 mins · 35 km` (via Colombo–Katunayake Expressway)
  - **Key Stops:** `Colombo Boutique District · CMB Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Curated morning Ceylon tea and handloom shopping stop at Barefoot or Paradise Road.`
  - **Narrative:** Wake without rush just forty-five minutes from the airport. Enjoy a final Colombo breakfast before your chauffeur-guide escorts you smoothly to Bandaranaike International Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Licensed English-speaking chauffeur-guide · CMB airport meet & greet · 6 nights hotel stays with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · 24/7 Colombo desk support · Zero forced shop detours guarantee.
- **Not Included:** Flights & Sri Lanka ETA visa · Lunches, dinners & beverages · Entrance tickets & specialty walking/cooking tours (arranged cleanly on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$315 pp` · `3-star`: `$555 pp` · `4-star`: `$785 pp` · `5-star`: `$1,320 pp` *(per person, 2 sharing)*

---

### Package 05 — 08 Days Sightseeing Tour Package

- **Canonical `slug`:** `08-days-sightseeing-tour-package`
- **Exact `title`:** `08 Days Sightseeing Tour Package`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 8` · `nights: 7` · `duration: "8 Days / 7 Nights"` · `bestseller: false`
- **Badge:** `CULTURE, RAIL & FORT · 8 Days / 7 Nights`
- **Tagline:** `An unhurried eight-day cultural and scenic rail circuit from Sigiriya and Dambulla through Kandy, Nuwara Eliya, and Ella to sunset ramparts in Galle Fort.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Dambulla (dambulla)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Galle (galle)`

#### Editorial Story (`summary`)
Crafted for travelers who love ancient architecture, misty mountain rail journeys, and boutique coastal towns more than dawn safari alarms, this eight-day loop gives extra breathing room to Sri Lanka’s three most photogenic landscapes: the Cultural Triangle, Ella’s emerald ridges, and UNESCO Galle Dutch Fort.

Without a long eastern safari detour, you enjoy calmer mornings across Sigiriya and Dambulla, a full scenic train crossing from tea country into Ella, two restorative highland nights, and lingering colonial sunsets over the Indian Ocean in Galle before an easy expressway return to Colombo Airport.

#### At-a-Glance (`atAGlance`)
- **Duration:** `8 Days / 7 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Balanced · 2.5–3.5 hrs/day`
- **Best Months:** `Nov – Apr (Cultural & Highlands Year-Round)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Explore both fifth-century Sigiriya Lion Rock and the painted cave sanctuaries of Dambulla without rushing.
- Experience Kandy’s sacred evening temple ceremony and stroll Peradeniya’s royal botanical collections.
- Ride the scenic blue highland train from Nanu Oya into Ella, with two full nights to savor Nine Arch Bridge and mountain cafés.
- Close with two unhurried coastal nights exploring UNESCO Galle Dutch Fort’s bastions, cafés, and sheltered southern beaches.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Welcome & Negombo Lagoon Night**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Beach & Dutch Canal`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Private lagoon boat cruise past mangroves and Dutch-era canals.`
  - **Narrative:** Arrive gently with a warm airport greeting and a short transfer to Negombo’s seafront. Rest beside the waves and adjust smoothly to Sri Lanka time before heading north the next morning.
- **Day 02 — Negombo to Dambulla Cave Temple & Sigiriya**
  - **Drive:** `~3.5 hrs · 148 km`
  - **Key Stops:** `Dambulla Royal Cave Temple · Sigiriya Forest Landscape`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Private village cycle ride past paddy fields and lotus lakes at golden hour.`
  - **Narrative:** Journey inland through coconut estates to climb the gentle rock slope of Dambulla Cave Temple, home to over 150 serene Buddha statues and centuries-old ceiling frescoes. Continue twenty-five minutes to your quiet Sigiriya sanctuary.
- **Day 03 — Sunrise at Sigiriya Lion Rock & Drive to Royal Kandy**
  - **Drive:** `~2.5 hrs · 90 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Guided traditional Kandyan craft atelier visit (strictly on request — zero commission stops).`
  - **Narrative:** Ascend Sigiriya Lion Rock at 7:00 AM while mist still clings to the surrounding jungle canopy. After a relaxed morning checkout, drive into Kandy’s verdant foothills for an evocative evening visit to the Temple of the Sacred Tooth Relic.
- **Day 04 — Peradeniya Gardens & Tea Hills of Nuwara Eliya**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Ceylon Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Curated single-estate silver-tips tea tasting with a resident tea planter.`
  - **Narrative:** Walk beneath towering palms and orchid pavilions in Peradeniya before ascending past emerald tea slopes and silver waterfalls into Nuwara Eliya. Tour an active estate factory and enjoy cool evening air in Sri Lanka’s historic hill station.
- **Day 05 — Scenic Highland Train to Ella**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car`
  - **Key Stops:** `Nanu Oya Station · Cloud Forest Pass · Ella Village`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seats coordinated ahead of time (subject to railway release window).`
  - **Narrative:** Step aboard the iconic highland railway as it curves around emerald ridges, pine valleys, and misty tea hamlets. Your chauffeur meets you at Ella Station and transfers you to your hillside veranda overlooking the dramatic Southern Gap.
- **Day 06 — Nine Arch Bridge, Little Adam’s Peak & Highland Leisure**
  - **Drive:** `~20 mins · Local touring`
  - **Key Stops:** `Nine Arch Bridge · Little Adam’s Peak · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Guided hike up Ella Rock or private highland Sri Lankan cooking session.`
  - **Narrative:** Enjoy an unhurried full day in Ella — walk through fragrant tea paths up Little Adam’s Peak at sunrise, time your visit to see a blue train glide over the Nine Arch Bridge, and linger over freshly roasted coffee above the valley.
- **Day 07 — Ella to UNESCO Galle Dutch Fort**
  - **Drive:** `~4 – 4.5 hrs · 205 km` (via Wellawaya & Southern Expressway)
  - **Key Stops:** `Ravana Falls · Galle Dutch Fort Ramparts & Lighthouse`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Optional morning 3-hour detour to Udawalawe Elephant Transit Home en route south.`
  - **Narrative:** Descend from cool highland ridges toward the sunlit south coast, reaching Galle in the afternoon. Wander quiet cobbled streets, Dutch-era courtyards, and coral sea walls as the Indian Ocean glows gold at sunset.
- **Day 08 — Morning in Galle Fort & Expressway Transfer to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km` (via Southern Expressway)
  - **Key Stops:** `Galle Fort Boutiques · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Extend seamlessly with 2–3 extra south-coast beach nights or a Maldives twin-centre hop.`
  - **Narrative:** Take one final unhurried morning coffee inside Galle Fort before your chauffeur-guide transfers you smoothly up the Southern Expressway straight to Colombo Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Licensed English-speaking chauffeur-guide · Airport meet & greet · Scenic train booking assistance · 7 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · 24/7 Colombo desk care · Zero forced shop detours guarantee.
- **Not Included:** Flights & Sri Lanka ETA visa · Lunches & dinners · Entrance tickets & optional activities · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$365 pp` · `3-star`: `$620 pp` · `4-star`: `$865 pp` · `5-star`: `$1,450 pp` *(per person, 2 sharing)*

---
---

### Package 06 — Sri Lanka 8 Days Classic Tour

- **Canonical `slug`:** `sri-lanka-8-days-classic-tour`
- **Exact `title`:** `Sri Lanka 8 Days Classic Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 8` · `nights: 7` · `duration: "8 Days / 7 Nights"` · `bestseller: true`
- **Badge:** `BESTSELLER · 8 Days / 7 Nights`
- **Tagline:** `Our signature eight-day "Big Four" island loop — UNESCO Sigiriya & Kandy, misty Nuwara Eliya tea estates, a private Yala leopard safari, and Galle Dutch Fort.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Dambulla (dambulla)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Yala (yala)` → `Galle (galle)`

#### Editorial Story (`summary`)
For first-time guests who want every signature layer of Sri Lanka inside a crisp eight-day window, our flagship Classic Tour balances heritage, highland tea, wild leopards, and southern sea ramparts into one effortless clockwise arc. Every region flows cleanly into the next without doubling back.

You climb fifth-century Sigiriya at first light, listen to ceremonial temple drums in royal Kandy, sip fresh single-estate Ceylon tea in Nuwara Eliya, track leopards and elephants by private 4×4 jeep in Yala National Park, and finish beneath amber sunsets along Galle Dutch Fort — all hosted by one dedicated chauffeur-guide with zero forced shopping detours.

#### At-a-Glance (`atAGlance`)
- **Duration:** `8 Days / 7 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Balanced · 2.5–4 hrs/day`
- **Best Months:** `Nov – Apr (Yala Block 1 Peak Feb – Jul; Udawalawe Alternate in Sep/Oct)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Sunrise ascent of UNESCO Sigiriya Rock Fortress paired with the gilded 1st-century cave murals of Dambulla.
- Evening rituals at Kandy’s Temple of the Sacred Tooth Relic and walks through Peradeniya’s royal gardens.
- Working Ceylon tea estate tasting in cool Nuwara Eliya followed by a scenic mountain descent toward the dry-zone coast.
- Dawn private 4×4 wildlife safari in Yala National Park — famed for one of the world’s highest leopard densities.
- Golden-hour walks along UNESCO-listed Galle Dutch Fort before a quick expressway transfer to Colombo Airport.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Welcome & Drive to Sigiriya (via Negombo)**
  - **Drive:** `~3.5 hrs · 150 km` (option to overnight in Negombo on late flights)
  - **Key Stops:** `Negombo Coastal Gateway · Coconut Triangle · Sigiriya`
  - **Meals:** `At Leisure`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Evening village-style Sri Lankan rice-and-curry dinner cooked over a wood-fired hearth.`
  - **Narrative:** Your chauffeur-guide greets you at Colombo Airport and escorts you northeast past palm groves and tranquil reservoirs to your forested Sigiriya lodge. Unwind beside the pool as hornbills call across the dry-zone treetops.
- **Day 02 — Sigiriya Lion Rock & Optional Minneriya Elephant Safari**
  - **Drive:** `~30 mins · Local touring`
  - **Key Stops:** `Sigiriya Rock Fortress · Royal Water Gardens`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Late-afternoon private 4×4 jeep safari in Minneriya or Kaudulla National Park to see wild elephant herds.`
  - **Narrative:** Ascend fifth-century Sigiriya Lion Rock at 7:00 AM while the air is cool and light skims across the royal terraces. Keep the afternoon relaxed — either lounging in the jungle shade or heading out for wild elephants beside an ancient reservoir.
- **Day 03 — Dambulla Cave Temple to Sacred Royal Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Dambulla Royal Cave Temple · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Front-row evening Kandyan cultural performance before entering the Tooth Relic shrine.`
  - **Narrative:** Visit Dambulla’s five sacred painted caves before winding up into Sri Lanka’s last royal hill capital. Walk quietly around Kandy Lake and experience the atmospheric evening drumming and floral offerings at Sri Dalada Maligawa.
- **Day 04 — Peradeniya Gardens & Tea Hills of Nuwara Eliya**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Working Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Private colonial afternoon tea on the lawn of a historic Nuwara Eliya hill estate.`
  - **Narrative:** Stroll beneath towering palms and spice groves at Peradeniya before climbing into cool, emerald tea slopes. Stop at Ramboda Falls and tour a working highland tea factory to learn how hand-plucked buds become golden Ceylon Pekoe.
- **Day 05 — Scenic Mountain Descent to Yala Wildlife Country**
  - **Drive:** `~4.5 – 5 hrs · 175 km`
  - **Key Stops:** `Ella Gap Viewpoint · Ravana Falls · Tissamaharama / Yala Wilderness`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Upgrade to a luxury tented safari camp bordering Yala’s quiet buffer zone.`
  - **Narrative:** Wind down from misty highland tea ridges past Ella Gap and cascading Ravana Falls into the dry coastal scrubland of southeast Sri Lanka. Check into your Yala safari lodge early for a restful night beneath clear starry skies.
- **Day 06 — Dawn Private 4×4 Yala Safari & Coastal Drive to Galle Fort**
  - **Drive:** `~2.5 – 3 hrs · 150 km` (afternoon coastal transfer via Southern Expressway)
  - **Key Stops:** `Yala National Park (Dawn Jeep Safari) · Southern Coastline · Galle Dutch Fort`
  - **Meals:** `Breakfast (Picnic safari breakfast box)`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Full-day photography jeep or seamless Udawalawe / Yala Block 5 routing during Yala Block 1’s brief September/October conservation closure.`
  - **Narrative:** Set off at 5:30 AM in a dedicated private 4×4 safari jeep with an experienced local tracker in search of elusive Sri Lankan leopards, sloth bears, spotted deer, and painted storks. After lunch, cruise smoothly west to colonial Galle Fort for golden-hour sea views.
- **Day 07 — Unhurried Coastal Day in Galle & Southern Bays**
  - **Drive:** `~20 mins · Local coastal touring`
  - **Key Stops:** `Galle Dutch Fort Ramparts · Lighthouse · Unawatuna / Thalpe Coast`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Private sunset sailing charter or guided Fort architecture & heritage walk.`
  - **Narrative:** Spend a leisurely final full day savoring Galle Fort’s quiet art studios, cinnamon-scented cafés, and nearby southern beaches. Watch fishermen cast lines along the coral sea wall as twilight settles over the lighthouse.
- **Day 08 — Galle Morning & Expressway Departure to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km`
  - **Key Stops:** `Galle Fort · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Colombo heritage lunch stop before evening departures.`
  - **Narrative:** Enjoy an unhurried breakfast beside the fort walls before your chauffeur-guide glides you up the Southern Expressway directly to Colombo Airport in generous time for your flight.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Dedicated licensed English-speaking chauffeur-guide · CMB airport meet & greet · 7 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · 24/7 Colombo WhatsApp desk · Zero forced shop detours guarantee.
- **Not Included:** Flights & Sri Lanka ETA visa · Lunches & dinners · Monument tickets & private Yala 4×4 jeep + park permit (itemized cleanly or pre-bundled on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$390 pp` · `3-star`: `$640 pp` · `4-star`: `$890 pp` · `5-star`: `$1,490 pp` *(per person, 2 sharing)*

---

### Package 07 — Sri Lanka 8 Days Sightseeing Tour

- **Canonical `slug`:** `sri-lanka-8-days-sightseeing-tour`
- **Exact `title`:** `Sri Lanka 8 Days Sightseeing Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 8` · `nights: 7` · `duration: "8 Days / 7 Nights"` · `bestseller: false`
- **Badge:** `FAMILY & RAIL ESCAPE · 8 Days / 7 Nights`
- **Tagline:** `Ancient cave temples, Sigiriya Lion Rock, the celebrated highland train into Ella, and two calm Indian Ocean resort nights on Bentota’s golden beach.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Dambulla (dambulla)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Bentota (bentota)`

#### Editorial Story (`summary`)
Built especially for families and couples who want the magic of the Nuwara Eliya–Ella highland train paired with two full, sun-warmed resort nights by the water, this eight-day itinerary trades colonial town sightseeing in Galle for Bentota’s wide sandy shoreline and tranquil river lagoons.

Every day balances rich Sri Lankan discovery with genuine downtime — morning climbs at Sigiriya and Dambulla, lakeside temple evenings in Kandy, open-window mountain rail travel into Ella, and an effortless finale beside Bentota’s palm-shaded pools just ninety minutes from Colombo Airport.

#### At-a-Glance (`atAGlance`)
- **Duration:** `8 Days / 7 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Relaxed-Balanced · 2.5–3.5 hrs/day`
- **Best Months:** `Nov – Apr (Highlands & Culture Year-Round)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Explore both Dambulla’s 1st-century painted rock caves and fifth-century Sigiriya Lion Rock with calm pacing.
- Experience Kandy’s sacred Temple of the Tooth Relic and Peradeniya’s sprawling botanical gardens.
- Glide across tea valleys and viaducts aboard the Nanu Oya–Ella scenic train while your luggage rides privately by road.
- Unwind with two consecutive nights on Bentota’s golden beach, complete with optional river mangrove safaris.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Negombo Coastal Ease**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Beachfront`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Family-friendly beachfront room upgrade with early check-in for morning flights.`
  - **Narrative:** Touch down at Colombo Airport to a warm welcome and a breezy twenty-five-minute transfer to Negombo. Stretch your legs along the shoreline and enjoy a quiet first evening by the Indian Ocean.
- **Day 02 — Negombo to Dambulla Caves & Sigiriya Sanctuary**
  - **Drive:** `~3.5 hrs · 148 km`
  - **Key Stops:** `Dambulla Royal Cave Temple · Sigiriya Countryside`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Guided Sigiriya rural catamaran crossing and clay-pot village lunch.`
  - **Narrative:** Travel northeast into the Cultural Triangle, ascending Dambulla’s gentle granite hill to step inside five luminous shrine caves before checking into your lush Sigiriya resort.
- **Day 03 — Sunrise at Sigiriya Lion Rock & Drive to Kandy**
  - **Drive:** `~2.5 hrs · 90 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Traditional Kandyan drumming showcase in the early evening.`
  - **Narrative:** Climb Sigiriya Lion Rock at 7:00 AM while jungle mist lifts off the plains. Drive gently south into Kandy’s cool foothills for an evening lakeside walk and sacred ceremony at Sri Dalada Maligawa.
- **Day 04 — Botanical Gardens & Tea Hills to Nuwara Eliya**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Ceylon Tea Estate`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Visit a strawberry farm or enjoy boating on Gregory Lake with children.`
  - **Narrative:** Walk Peradeniya’s shaded avenue of royal palms before winding up into emerald highland tea plantations. Stop at Ramboda Waterfall and tour a working factory to smell warm, freshly dried Ceylon tea leaves.
- **Day 05 — Scenic Blue Train to Ella & Nine Arch Bridge**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); private car luggage transfer`
  - **Key Stops:** `Nanu Oya Station · Nine Arch Bridge · Ella Village`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seating arranged ahead of time (subject to railway release).`
  - **Narrative:** Board Sri Lanka’s celebrated hill-country train for three unhurried hours of cloud forest, emerald slopes, and village stations. Meet your chauffeur at Ella and visit the graceful stonework of Nine Arch Bridge in soft late-afternoon light.
- **Day 06 — Little Adam’s Peak Morning & Descent to Bentota Beach**
  - **Drive:** `~4.5 hrs · 215 km` (scenic afternoon drive via southern plains & expressway)
  - **Key Stops:** `Little Adam’s Peak · Ravana Falls · Bentota Beachfront`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Optional Upgrade:** `Pause at Udawalawe Elephant Transit Home for a midday feeding session en route.`
  - **Narrative:** Take an easy, family-friendly morning ridge walk up Little Adam’s Peak overlooking Ella Gap. After lunch, descend past Ravana Falls toward the warm southwest coast, arriving at your Bentota beachfront resort by late afternoon.
- **Day 07 — Full Unhurried Resort & Lagoon Day in Bentota**
  - **Drive:** `Local leisure only`
  - **Key Stops:** `Bentota Beach · Bentota River Mangroves`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Optional Upgrade:** `Private Bentota River mangrove skiff safari or visit to Geoffrey Bawa’s Brief Garden.`
  - **Narrative:** Keep your entire penultimate day wonderfully free — swim in warm Indian Ocean waves, paddle calm river creeks beneath shaded mangroves, and linger over a barefoot farewell dinner beside the sea.
- **Day 08 — Bentota Morning & Easy Transfer to CMB Airport**
  - **Drive:** `~1.5 – 2 hrs · 108 km` (via Expressway)
  - **Key Stops:** `Bentota · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Colombo lunch stop for evening flights.`
  - **Narrative:** Enjoy one last relaxed coastal breakfast before a smooth expressway transfer straight to Bandaranaike International Airport.

#### Included / Not Included
- **Included:** Private AC vehicle (child seats available on request), fuel, tolls & parking · Licensed English-speaking chauffeur-guide · Airport meet & greet · Scenic train booking assistance · 7 nights hotel stays with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · Zero forced shop detours guarantee.
- **Not Included:** Flights & ETA visa · Lunches & dinners · Entrance tickets, optional river skiff & Udawalawe stop · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$365 pp` · `3-star`: `$615 pp` · `4-star`: `$855 pp` · `5-star`: `$1,430 pp` *(per person, 2 sharing)*

---

### Package 08 — Sri Lanka 9 Days Sightseeing Tour

- **Canonical `slug`:** `sri-lanka-9-days-sightseeing-tour`
- **Exact `title`:** `Sri Lanka 9 Days Sightseeing Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 9` · `nights: 8` · `duration: "9 Days / 8 Nights"` · `bestseller: false`
- **Badge:** `RAINFOREST & RIVER EDITION · 9 Days / 8 Nights`
- **Tagline:** `An active nine-day island discovery weaving Sigiriya and Kandy through Kitulgala’s emerald rainforest gorge to Nuwara Eliya, Ella, Yala leopards, and Galle Fort.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Kitulgala (kitulgala)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Yala (yala)` → `Galle (galle)`

#### Editorial Story (`summary`)
What sets this nine-day route apart is a lush, misty detour few standard circuits include: the emerald wet-zone rainforest of Kitulgala along the Kelani River. Between royal Kandy and the high tea estates of Nuwara Eliya, you step into mossy jungle trails, endemic birding corridors, and exhilarating yet safe Grade II–III river rafting.

From Kitulgala’s river lodges you climb into Ceylon tea country, ride the scenic highland train into Ella, track wild leopards in Yala National Park, and unwind beside Galle Dutch Fort’s sunset bastions. It is an ideal nine-day match for active couples, outdoor-minded travelers, and families with teens.

#### At-a-Glance (`atAGlance`)
- **Duration:** `9 Days / 8 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Active-Balanced · 2.5–4 hrs/day`
- **Best Months:** `Nov – Apr (Kitulgala & Highlands Year-Round)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Experience Kitulgala’s Kelani River rainforest gorge — gentle white-water rafting, jungle waterfall swims, and endemic birding.
- Ascend fifth-century Sigiriya Lion Rock at sunrise and attend evening drumming at Kandy’s Temple of the Tooth Relic.
- Ride the scenic blue highland train from tea country into Ella, with time for Nine Arch Bridge and Little Adam’s Peak.
- Track leopards and wild elephants on a private dawn 4×4 safari in Yala before closing at UNESCO Galle Dutch Fort.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Transfer to Sigiriya (via Negombo)**
  - **Drive:** `~3.5 hrs · 150 km` (or Negombo first night on late flights)
  - **Key Stops:** `Negombo Coastal Gateway · Dambulla Foothills · Sigiriya`
  - **Meals:** `At Leisure`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Sunset climb up neighboring Pidurangala Rock for dramatic views across the forested plain.`
  - **Narrative:** Arrive at Colombo Airport to your chauffeur-guide’s welcome and head northeast through coconut plantations into Sri Lanka’s ancient Cultural Triangle. Settle into your jungle lodge for an unhurried first evening.
- **Day 02 — Sigiriya Lion Rock & Drive to Sacred Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Dambulla Cave Temple · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Private heritage walk around Kandy’s colonial squares and historic market lanes.`
  - **Narrative:** Climb Sigiriya at 7:00 AM in crisp morning light, then pause at Dambulla’s painted rock caves before ascending into Kandy. Spend the twilight hour inside the Temple of the Sacred Tooth Relic during evening ceremonies.
- **Day 03 — Peradeniya Gardens to Kitulgala’s Emerald Rainforest**
  - **Drive:** `~2.5 hrs · 75 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Kelani River Valley · Kitulgala Rainforest`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kitulgala`
  - **Optional Upgrade:** `Guided dusk birding walk in Makandawa Forest Reserve (home to endemic chestnut-backed owlets and Sri Lanka spurfowl).`
  - **Narrative:** Stroll Peradeniya’s royal orchid groves before winding southwest into the lush, mist-draped Kelani River gorge of Kitulgala — famous for tropical rainforest canopy and filming locations of *The Bridge on the River Kwai*. Check into a riverside eco-lodge lulled by rushing water.
- **Day 04 — Kelani River Adventure & Tea Ascent to Nuwara Eliya**
  - **Drive:** `~2.5 hrs · 75 km` (afternoon mountain climb)
  - **Key Stops:** `Kelani River Rafting / Jungle Creek Swim · Devon & St. Clair’s Falls · Nuwara Eliya`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Guided rainforest canyoning & natural rock-pool slides with certified safety instructors.`
  - **Narrative:** Spend a crisp morning paddling exhilarating yet accessible rapids down the Kelani River — or swimming in emerald jungle streams if you prefer a gentler pace. After lunch, ascend past thundering highland waterfalls into cool Nuwara Eliya tea country.
- **Day 05 — Ceylon Tea Estate & Scenic Highland Train to Ella**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car`
  - **Key Stops:** `Working Tea Factory · Nanu Oya Station · Ella Gap`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seating arranged in advance (subject to railway release).`
  - **Narrative:** Sample freshly plucked single-origin Nuwara Eliya tea before boarding the iconic blue highland train to Ella. Lean into cool mountain breezes past tea terraces and pine cloud forest while your chauffeur meets you seamlessly at Ella Station.
- **Day 06 — Nine Arch Bridge, Little Adam’s Peak & Drive to Yala**
  - **Drive:** `~2.5 – 3 hrs · 98 km` (afternoon descent)
  - **Key Stops:** `Little Adam’s Peak · Nine Arch Bridge · Ravana Falls · Yala Wilderness`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Evening wildlife briefing at a boutique safari lodge bordering Yala.`
  - **Narrative:** Greet the dawn with views from Little Adam’s Peak and photos beneath the graceful stone arches of Nine Arch Bridge. After a relaxed mountain lunch, descend past Ravana Falls onto the wild dry plains bordering Yala National Park.
- **Day 07 — Private 4×4 Yala Leopard Safari & Coastal Transfer to Galle**
  - **Drive:** `~2.5 – 3 hrs · 150 km`
  - **Key Stops:** `Yala National Park · Southern Coastal Highway · Galle Dutch Fort`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Switch cleanly to Udawalawe National Park or Yala Block 5 during September/October Block 1 conservation closure.`
  - **Narrative:** Enter Yala at first light by private 4×4 jeep with a seasoned tracker, following sandy coastal tracks in search of Sri Lankan leopards, sloth bears, and elephants. Cruise west in the afternoon to colonial Galle Fort for ocean breezes and twilight rampart strolls.
- **Day 08 — Unhurried Coastal Leisure in Galle & Southern Coves**
  - **Drive:** `~20 mins · Local touring`
  - **Key Stops:** `Galle Dutch Fort · Lighthouse · Thalpe / Unawatuna Reef Coast`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Private guided bicycle ride through verdant paddy fields just inland from Galle.`
  - **Narrative:** After days of rainforest rivers and jungle tracks, enjoy an unhurried coastal day wandering Galle Fort’s colonial lanes, art galleries, and quiet southern swimming coves.
- **Day 09 — Galle Farewell & Expressway Return to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km`
  - **Key Stops:** `Galle Fort · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Colombo boutique dining stop prior to late-evening departures.`
  - **Narrative:** Savor a calm final breakfast inside the fort before your chauffeur-guide glides you smoothly up the Southern Expressway to Colombo Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Licensed English-speaking chauffeur-guide · Airport meet & greet · Scenic train booking assistance · 8 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · Zero forced shop detours guarantee.
- **Not Included:** Flights & ETA visa · Lunches & dinners · Monument tickets, Kitulgala rafting/canyoning fees & Yala 4×4 jeep permit (itemized transparently or pre-bundled on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$425 pp` · `3-star`: `$710 pp` · `4-star`: `$995 pp` · `5-star`: `$1,660 pp` *(per person, 2 sharing)*

---

### Package 09 — 10 Days Sri Lanka Tour

- **Canonical `slug`:** `10-days-sri-lanka-tour`
- **Exact `title`:** `10 Days Sri Lanka Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 10` · `nights: 9` · `duration: "10 Days / 9 Nights"` · `bestseller: true`
- **Badge:** `MOST POPULAR · 10 Days / 9 Nights`
- **Tagline:** `Our definitive ten-day Sri Lanka arc — pairing the 2,300-year-old sacred stupas of Anuradhapura with Sigiriya, Kandy, highland rail to Ella, Yala leopards, and Galle Fort.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Anuradhapura (anuradhapura)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Yala (yala)` → `Galle (galle)`

#### Editorial Story (`summary`)
Ten days is Sri Lanka’s sweet spot — long enough to reach the towering white stupas and sacred Bodhi tree of ancient Anuradhapura without hurrying the hill country or the southern coast. This flagship island circuit links every defining chapter of Ceylon into one seamless narrative arc.

You begin among quiet lagoon palms in Negombo, travel back two millennia in Anuradhapura and fifth-century Sigiriya, trace Kandy’s royal foothills and the blue mountain train to Ella, venture into Yala’s coastal leopard wilderness at dawn, and end with unhurried golden evenings along UNESCO Galle Dutch Fort.

#### At-a-Glance (`atAGlance`)
- **Duration:** `10 Days / 9 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Balanced · 2.5–3.5 hrs/day`
- **Best Months:** `Nov – Apr (Adaptable to East Coast Finale May – Sep)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Walk among the towering brick stupas, moonstones, and sacred Jaya Sri Maha Bodhi of ancient Anuradhapura.
- Climb fifth-century Sigiriya Lion Rock at cool morning light and explore royal Kandy’s sacred lakeside temple.
- Ride the iconic Nuwara Eliya–Ella highland train across misty valleys and walk Ella’s Nine Arch Bridge.
- Track wild leopards and elephants by private 4×4 safari jeep in Yala National Park at first light.
- Unwind with two atmospheric coastal nights inside or beside 17th-century Galle Dutch Fort.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Negombo Coastal Welcome**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Beach & Lagoon`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Quiet oceanfront boutique villa upgrade to recover smoothly from long-haul flights.`
  - **Narrative:** Meet your chauffeur-guide at Colombo Airport and glide twenty-five minutes to Negombo’s palm-lined coast. Enjoy a restorative first sunset beside the Indian Ocean before setting out north.
- **Day 02 — Negombo to the Ancient Sacred Capital of Anuradhapura**
  - **Drive:** `~3.5 – 4 hrs · 170 km`
  - **Key Stops:** `Jaya Sri Maha Bodhi · Ruwanwelisaya Stupa · Isurumuniya Rock Temple`
  - **Meals:** `Breakfast`
  - **Overnight:** `Anuradhapura`
  - **Optional Upgrade:** `Guided twilight pilgrimage walk up Mihintale — the hillside cradle of Sri Lankan Buddhism.`
  - **Narrative:** Drive north through peaceful farming plains into Sri Lanka’s first royal capital, founded in the 4th century BCE. As afternoon light softens, wander serene monastic parks, vast white dagobas, and the 2,300-year-old sacred Bodhi tree alongside white-clad local pilgrims.
- **Day 03 — Anuradhapura to Sigiriya & Wild Elephant Plains**
  - **Drive:** `~1.5 hrs · 75 km`
  - **Key Stops:** `Ancient Irrigation Tanks · Sigiriya Forest Heartland`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Late-afternoon private 4×4 jeep safari in Minneriya or Kaudulla National Park.`
  - **Narrative:** Take a relaxed morning drive south past monumental ancient reservoirs into Sigiriya. Spend the afternoon at leisure beneath forested rock cliffs — or head into Minneriya National Park to witness Sri Lanka’s celebrated wild elephant herds.
- **Day 04 — Sunrise at Sigiriya Lion Rock & Drive to Royal Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Dambulla Cave Temple · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Private archaeology specialist to accompany your ascent of Sigiriya.`
  - **Narrative:** Ascend fifth-century Sigiriya Lion Rock at 7:00 AM before the sun climbs high, followed by Dambulla’s gilded cave sanctuaries. Arrive in royal Kandy in time for evening ceremonial drumming inside the Temple of the Sacred Tooth Relic.
- **Day 05 — Peradeniya Royal Gardens to Misty Nuwara Eliya**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Working Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Stay in a restored heritage tea-planter bungalow overlooking manicured highland slopes.`
  - **Narrative:** Stroll Peradeniya’s century-old bamboo avenues before ascending through waterfall-laced tea country. Tour an active Ceylon tea estate and unwind in the crisp evening chill of Nuwara Eliya.
- **Day 06 — The Celebrated Highland Train into Ella**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage travels privately by car`
  - **Key Stops:** `Nanu Oya Station · Cloud Forest Pass · Nine Arch Bridge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seating coordinated ahead of time (subject to Sri Lanka Railways release).`
  - **Narrative:** Board Sri Lanka’s iconic blue mountain train as it threads across emerald tea ridges, stone tunnels, and misty hill stations. Meet your chauffeur at Ella and wander down to the Nine Arch Bridge in late-afternoon glow.
- **Day 07 — Little Adam’s Peak & Scenic Descent to Yala**
  - **Drive:** `~2.5 – 3 hrs · 98 km`
  - **Key Stops:** `Little Adam’s Peak · Ravana Falls · Yala Wilderness Border`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Private Sri Lankan highland cooking class in Ella before departing south.`
  - **Narrative:** Watch morning clouds lift across Ella Gap from the gentle summit of Little Adam’s Peak. After lunch, descend past Ravana Falls onto the warm coastal scrub plains bordering Yala National Park.
- **Day 08 — Dawn Private 4×4 Yala Safari & Coastal Drive to Galle Fort**
  - **Drive:** `~2.5 – 3 hrs · 150 km`
  - **Key Stops:** `Yala National Park · Southern Coastline · Galle Dutch Fort`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Seamless Udawalawe / Yala Block 5 alternative during September/October Block 1 conservation closure.`
  - **Narrative:** Venture into Yala at sunrise by private 4×4 jeep in search of Sri Lankan leopards, sloth bears, elephants, and lagoon birdlife. Cruise west along the southern coast in the afternoon, arriving at UNESCO Galle Fort for sunset rampart walks.
- **Day 09 — Full Slow Coastal Day in Galle & Southern Bays**
  - **Drive:** `~20 – 30 mins · Local coastal touring`
  - **Key Stops:** `Galle Dutch Fort Ramparts · Boutiques · Unawatuna / Weligama Coves`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Morning seasonal whale-watching excursion from Mirissa (Nov – Apr) or private fort walking tour.`
  - **Narrative:** Let the pace drop completely — explore Galle’s coral-walled courtyards, independent galleries, and breezy beachfront cafés, or dip into nearby turquoise bays before a memorable farewell dinner.
- **Day 10 — Galle Morning & Expressway Return to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km`
  - **Key Stops:** `Galle Fort · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Seamless 90-minute Colombo-to-Maldives twin-centre beach extension coordinated on request.`
  - **Narrative:** Enjoy one last relaxed Ceylon coffee inside the fort before your chauffeur-guide transfers you smoothly up the Southern Expressway directly to Colombo Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Licensed English-speaking chauffeur-guide · CMB airport meet & greet · Scenic train booking assistance · 9 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · 24/7 Colombo desk support · Zero forced shop detours guarantee.
- **Not Included:** Flights & Sri Lanka ETA visa · Lunches & dinners · Entrance tickets & Yala private 4×4 safari fees (itemized transparently or pre-bundled on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$465 pp` · `3-star`: `$790 pp` · `4-star`: `$1,120 pp` · `5-star`: `$1,890 pp` *(per person, 2 sharing)*

---

### Package 10 — Sri Lanka 10 Days Sightseeing Tour

- **Canonical `slug`:** `sri-lanka-10-days-sightseeing-tour`
- **Exact `title`:** `Sri Lanka 10 Days Sightseeing Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 10` · `nights: 9` · `duration: "10 Days / 9 Nights"` · `bestseller: false`
- **Badge:** `CLOUD FOREST & WORLD'S END · 10 Days / 9 Nights`
- **Tagline:** `A nature-rich ten-day highlands and wildlife journey — trading northern ruins for a dawn UNESCO Horton Plains cloud-forest trek alongside Sigiriya, Ella, Yala, and Galle.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Horton Plains (horton-plains)` → `Ella (ella)` → `Yala (yala)` → `Galle (galle)`

#### Editorial Story (`summary`)
Whereas our other ten-day route ventures north to Anuradhapura, this ten-day edition invests those extra highland days into Sri Lanka’s most dramatic mountain plateau: UNESCO-listed Horton Plains National Park. Set 2,100 meters above sea level, its rolling montane grasslands and mossy cloud forests drop abruptly nearly 900 meters at the sheer precipice of World’s End.

By trimming longer northern transfers, you gain calmer two-night stays in Sigiriya, Nuwara Eliya, and Galle, plenty of breathing room for the scenic train into Ella, and a private dawn leopard safari in Yala — making this the premier ten-day choice for hikers, photographers, and lovers of cool mountain air.

#### At-a-Glance (`atAGlance`)
- **Duration:** `10 Days / 9 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Balanced · 2–3.5 hrs/day`
- **Best Months:** `Nov – Apr (Clear Morning Views at World's End Jan – Apr)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Hike the crisp 9 km circular loop across UNESCO Horton Plains National Park at dawn to World’s End escarpment and Baker’s Falls.
- Enjoy two restorative nights in Sigiriya to pair fifth-century Lion Rock with optional Minneriya elephant viewing.
- Ride the celebrated highland train from tea country into Ella with unhurried time for Little Adam’s Peak and Nine Arch Bridge.
- Track leopards and sloth bears by private 4×4 jeep in Yala before finishing with two coastal nights in Galle Dutch Fort.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Negombo Coastal Rest**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Lagoon & Shoreline`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Lagoon sunset boat ride past traditional outrigger fishing canoes.`
  - **Narrative:** Arrive smoothly to your chauffeur-guide’s welcome and transfer just twenty-five minutes to Negombo’s breezy waterfront to unwind after your flight.
- **Day 02 — Negombo to Dambulla Caves & Sigiriya**
  - **Drive:** `~3.5 hrs · 148 km`
  - **Key Stops:** `Dambulla Royal Cave Temple · Sigiriya Forested Plains`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Guided golden-hour walk up Pidurangala Rock.`
  - **Narrative:** Travel northeast into Sri Lanka’s green Cultural Triangle, pausing to admire the tranquil painted Buddha chambers of Dambulla Cave Temple before settling into your peaceful Sigiriya lodge for two nights.
- **Day 03 — Sunrise at Sigiriya Lion Rock & Rural Afternoon**
  - **Drive:** `~30 mins · Local touring`
  - **Key Stops:** `Sigiriya Rock Fortress · Ancient Water Gardens`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Afternoon private 4×4 elephant gathering safari in Minneriya or Kaudulla National Park.`
  - **Narrative:** Ascend fifth-century Sigiriya Lion Rock at 7:00 AM while jungle birds greet the morning. Spend an unhurried afternoon swimming beneath the trees or watching wild elephant herds gather beside ancient reservoirs.
- **Day 04 — Sigiriya to Sacred Royal Kandy**
  - **Drive:** `~2.5 hrs · 90 km`
  - **Key Stops:** `Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Morning stroll through Udawatta Kele Royal Forest Sanctuary above Kandy Lake.`
  - **Narrative:** Climb smoothly into the central hills of Sri Lanka’s last royal capital. Enjoy a quiet afternoon overlooking Kandy Lake before experiencing evening temple rituals and drumming at Sri Dalada Maligawa.
- **Day 05 — Peradeniya Royal Gardens to Nuwara Eliya Tea Hills**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Working Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Fireside dinner inside a classic highland estate bungalow.`
  - **Narrative:** Walk beneath orchid pavilions and towering bamboo groves in Peradeniya, then wind upward past emerald tea slopes and silver waterfalls into cool Nuwara Eliya for a two-night mountain stay.
- **Day 06 — Dawn Cloud-Forest Trek in UNESCO Horton Plains (World’s End)**
  - **Drive:** `~1 hr · 32 km` (each way to park gate)
  - **Key Stops:** `Horton Plains National Park · Mini World’s End · World’s End · Baker’s Falls`
  - **Meals:** `Breakfast (Packed mountain picnic breakfast)`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Licensed naturalist walking guide to spot endemic whistling thrushes, sambar deer, and purple-faced langurs.`
  - **Narrative:** Depart at 5:30 AM to reach the sheer cliff edge of World’s End before highland mist rolls in around 9:30 AM. Complete the invigorating 9 km loop past mossy cloud forest, wild sambar deer, and rushing Baker’s Falls, returning to Nuwara Eliya for a warm, unhurried afternoon by the fire.
- **Day 07 — Scenic Highland Train to Ella & Nine Arch Bridge**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car`
  - **Key Stops:** `Nanu Oya Station · Nine Arch Bridge · Ella Village`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seating arranged ahead of release.`
  - **Narrative:** Glide through emerald tea valleys aboard Sri Lanka’s celebrated blue mountain train. Meet your chauffeur on Ella’s platform and stroll through misty forest trails to Nine Arch Bridge in late-afternoon sun.
- **Day 08 — Little Adam’s Peak & Scenic Descent to Yala**
  - **Drive:** `~2.5 – 3 hrs · 98 km`
  - **Key Stops:** `Little Adam’s Peak · Ravana Falls · Yala Wilderness`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Upgrade to a luxury tented bush camp near Yala’s coastal lagoons.`
  - **Narrative:** Catch crisp panoramic views across Ella Gap from Little Adam’s Peak before descending past Ravana Falls onto the warm southeastern wildlife plains bordering Yala National Park.
- **Day 09 — Private 4×4 Yala Leopard Safari & Coastal Drive to Galle Fort**
  - **Drive:** `~2.5 – 3 hrs · 150 km`
  - **Key Stops:** `Yala National Park · Southern Coast · Galle Dutch Fort`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 closure.`
  - **Narrative:** Track Sri Lankan leopards, elephants, and vibrant coastal birdlife on a private dawn 4×4 safari in Yala. Transfer west in the afternoon to colonial Galle Fort for golden-hour sea ramparts and a celebratory final coastal dinner.
- **Day 10 — Galle Fort Morning & Expressway Transfer to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km`
  - **Key Stops:** `Galle Fort · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Add 1–2 extra beach nights in Galle or Mirissa before departing.`
  - **Narrative:** Savor a calm morning walk along Galle’s coral sea walls before your chauffeur-guide glides you smoothly up the expressway to Colombo Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Licensed English-speaking chauffeur-guide · CMB airport meet & greet · Scenic train booking assistance · 9 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · Zero forced shop detours guarantee.
- **Not Included:** Flights & Sri Lanka ETA visa · Lunches & dinners · Monument tickets, Horton Plains entry & Yala 4×4 safari permit (itemized transparently or pre-bundled on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$455 pp` · `3-star`: `$780 pp` · `4-star`: `$1,100 pp` · `5-star`: `$1,860 pp` *(per person, 2 sharing)*

---
---

### Package 11 — Sri Lanka 11 Days Tour Package (10 Nights)

- **Canonical `slug`:** `sri-lanka-11-days-tour-package-10-nights`
- **Exact `title`:** `Sri Lanka 11 Days Tour Package (10 Nights)`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 11` · `nights: 10` · `duration: "11 Days / 10 Nights"` · `bestseller: false`
- **Badge:** `COMPLETE + MIRISSA WHALE BAY · 11 Days / 10 Nights`
- **Tagline:** `The complete Anuradhapura-to-Yala heritage and highland circuit — elevated with two unhurried golden-bay nights in Mirissa before closing inside Galle Dutch Fort.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Anuradhapura (anuradhapura)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Yala (yala)` → `Mirissa (mirissa)` → `Galle (galle)`

#### Editorial Story (`summary`)
Travelers who fall in love with our flagship ten-day route often ask for just one more thing: genuine, barefoot beach nights on Sri Lanka’s sunlit southern coast before heading to Galle. This eleven-day edition answers that exact wish by weaving two restorative oceanfront nights in Mirissa straight after your dawn Yala leopard safari.

You move unhurriedly through Anuradhapura’s monumental stupas, fifth-century Sigiriya, sacred Kandy, the blue mountain train into Ella, and Yala’s coastal bushland — then trade hiking shoes for warm turquoise swells, seasonal blue-whale sightings off Mirissa Headland, and a final twilight chapter inside colonial Galle Fort.

#### At-a-Glance (`atAGlance`)
- **Duration:** `11 Days / 10 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Balanced · 2.5–3.5 hrs/day`
- **Best Months:** `Nov – Apr (Mirissa Whale Season Peak Dec – Apr)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Step back two millennia at sacred Anuradhapura and ascend UNESCO-listed Sigiriya Lion Rock at first light.
- Experience Kandy’s royal Tooth Relic ceremony, working Nuwara Eliya tea estates, and the scenic blue train to Ella.
- Track leopards and wild elephants by private 4×4 safari jeep in Yala National Park.
- Enjoy two full golden-bay nights in Mirissa — with optional ethical whale-watching cruises (Nov–Apr) and Secret Beach coves — before a historic Galle Fort finale.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Negombo Coastal Welcome**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Lagoon & Beach`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Private sunset lagoon sail past historic Dutch-era canals.`
  - **Narrative:** Arrive smoothly to a chilled-water airport welcome and short coastal transfer to Negombo, giving you an easy first evening beside the sea.
- **Day 02 — Negombo to Sacred Anuradhapura**
  - **Drive:** `~3.5 – 4 hrs · 170 km`
  - **Key Stops:** `Jaya Sri Maha Bodhi · Ruwanwelisaya · Jetavanaramaya`
  - **Meals:** `Breakfast`
  - **Overnight:** `Anuradhapura`
  - **Optional Upgrade:** `Sunset climb up Mihintale’s ancient stone steps overlooking the dry-zone plains.`
  - **Narrative:** Journey north into Sri Lanka’s first royal capital to explore serene white stupas, carved moonstones, and the world’s oldest historically documented living sacred tree in golden late-afternoon light.
- **Day 03 — Anuradhapura to Sigiriya & Wild Elephant Heartland**
  - **Drive:** `~1.5 hrs · 75 km`
  - **Key Stops:** `Ancient Reservoirs · Sigiriya Forested Landscape`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Late-afternoon private 4×4 jeep safari in Minneriya or Kaudulla National Park.`
  - **Narrative:** Enjoy a brief, scenic morning transfer south to Sigiriya. Relax beneath jungle canopy or venture into nearby national park grasslands to watch wild Asian elephants gather at sunset.
- **Day 04 — Sunrise Sigiriya Climb & Drive to Royal Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Dambulla Cave Temple · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Private Kandyan dance showcase before evening temple rituals.`
  - **Narrative:** Climb Sigiriya Lion Rock at 7:00 AM before the day warms, pause at Dambulla’s gilded rock caves, and climb into Kandy’s royal hills for the evocative evening pooja beside Kandy Lake.
- **Day 05 — Peradeniya Royal Gardens to Nuwara Eliya Tea Hills**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Working Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Stay in a heritage tea-planter bungalow overlooking emerald hillside slopes.`
  - **Narrative:** Stroll Peradeniya’s giant bamboo and orchid avenues before ascending past waterfalls into cool Nuwara Eliya for a private tour and single-origin tasting at a working Ceylon tea factory.
- **Day 06 — The Celebrated Highland Train to Ella**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car`
  - **Key Stops:** `Nanu Oya Station · Nine Arch Bridge · Ella Village`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seats arranged ahead of time (subject to railway release).`
  - **Narrative:** Watch misty cloud forests and terraced hills roll past open carriage windows on Sri Lanka’s most scenic rail route. Your chauffeur welcomes you at Ella Station for late-afternoon views of Nine Arch Bridge.
- **Day 07 — Little Adam’s Peak & Descent to Yala Wilderness**
  - **Drive:** `~2.5 – 3 hrs · 98 km`
  - **Key Stops:** `Little Adam’s Peak · Ravana Falls · Yala / Tissamaharama`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Private boutique tented bush-camp upgrade bordering Yala.`
  - **Narrative:** Greet dawn above Ella Gap from Little Adam’s Peak before descending past Ravana Falls onto the warm southeastern wildlife plains for an early night ahead of safari morning.
- **Day 08 — Dawn Private 4×4 Yala Safari & Transfer to Mirissa Bay**
  - **Drive:** `~2 hrs · 115 km` (afternoon coastal cruise)
  - **Key Stops:** `Yala National Park · Southern Headlands · Mirissa Beach`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Mirissa`
  - **Optional Upgrade:** `Seamless Udawalawe / Yala Block 5 routing during September/October Block 1 conservation closure.`
  - **Narrative:** Enter Yala at 5:30 AM in a dedicated private 4×4 jeep tracking leopards, elephants, and sloth bears across dry scrubland. After lunch, follow the sunlit coastline straight to Mirissa’s golden bay.
- **Day 09 — Full Sun-Warm Beach & Optional Whale-Watching Day in Mirissa**
  - **Drive:** `Local coastal leisure only`
  - **Key Stops:** `Mirissa Crescent Bay · Coconut Tree Hill · Secret Beach Cove`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa`
  - **Optional Upgrade:** `Ethical morning blue-whale & dolphin expedition from Mirissa Harbour (Nov – Apr) or private sunset catamaran sail.`
  - **Narrative:** Enjoy an unhurried coastal day with zero long transfers — head offshore at dawn during whale season, snorkel over reef turtles, or linger with a book beneath leaning coconut palms.
- **Day 10 — Coastal Drive Along Weligama to UNESCO Galle Dutch Fort**
  - **Drive:** `~1 hr · 36 km`
  - **Key Stops:** `Weligama Bay · Galle Dutch Fort Ramparts · Lighthouse`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Private architect-led heritage walk through Galle Fort’s 17th-century courtyards.`
  - **Narrative:** Take a lazy final swim in Mirissa before cruising forty-five minutes west along the ocean road to Galle. Spend your closing evening strolling coral ramparts, independent galleries, and candlelit fort restaurants.
- **Day 11 — Galle Morning & Expressway Return to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km`
  - **Key Stops:** `Galle Fort · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Colombo lunch stop prior to late-night departures.`
  - **Narrative:** Enjoy one last relaxed breakfast beside Galle’s historic sea walls before your chauffeur-guide transfers you smoothly up the Southern Expressway to Colombo Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Licensed English-speaking chauffeur-guide · CMB airport meet & greet · Scenic train booking assistance · 10 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · Zero forced shop detours guarantee.
- **Not Included:** Flights & ETA visa · Lunches & dinners · Entrance tickets, Yala private 4×4 safari & optional Mirissa whale cruise · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$510 pp` · `3-star`: `$865 pp` · `4-star`: `$1,230 pp` · `5-star`: `$2,080 pp` *(per person, 2 sharing)*

---

### Package 12 — Sri Lanka 12 Days Sightseeing Tour

- **Canonical `slug`:** `sri-lanka-12-days-sightseeing-tour`
- **Exact `title`:** `Sri Lanka 12 Days Sightseeing Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 12` · `nights: 11` · `duration: "12 Days / 11 Nights"` · `bestseller: false`
- **Badge:** `KNUCKLES WILDERNESS EDITION · 12 Days / 11 Nights`
- **Tagline:** `An elevated twelve-day island circuit stepping off the main tourist trail into the UNESCO Knuckles Mountain Range — paired with Anuradhapura, Ella, Yala, Mirissa, and Galle.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Anuradhapura (anuradhapura)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Knuckles Range (knuckles-range)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Yala (yala)` → `Mirissa (mirissa)` → `Galle (galle)`

#### Editorial Story (`summary`)
Between royal Kandy and the high tea estates of Nuwara Eliya rises one of Sri Lanka’s most breathtaking yet quietly visited UNESCO landscapes: the Knuckles Conservation Forest. Named for its five mist-wrapped mountain peaks resembling a clenched fist, this highland wilderness shelters terraced hill villages, crystalline streams, and rare endemic cloud-forest flora.

This twelve-day route gives discerning nature lovers and walkers an intimate two-day mountain chapter in the Knuckles Range without sacrificing any of the island’s classics — seamlessly connecting Anuradhapura, Sigiriya, the highland railway to Ella, dawn Yala leopards, and relaxed southern evenings in Mirissa and Galle.

#### At-a-Glance (`atAGlance`)
- **Duration:** `12 Days / 11 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Active-Balanced · 2.5–3.5 hrs/day`
- **Best Months:** `Nov – Apr & Jul – Sep (Clear Knuckles Trails Feb – Apr & Jul – Aug)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Trek misty cloud-forest ridges, terraced mountain hamlets, and hidden waterfalls inside the UNESCO Knuckles Mountain Range with a local naturalist.
- Walk ancient Anuradhapura’s sacred dagobas and climb fifth-century Sigiriya Lion Rock at sunrise.
- Experience Kandy’s Tooth Relic ceremony, high-grown Ceylon tea estates, and the scenic blue train into Ella.
- Pair a private dawn Yala 4×4 leopard safari with golden southern days in Mirissa and UNESCO Galle Dutch Fort.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Welcome & Negombo Coastal Rest**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Beach & Lagoon`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Quiet beachfront villa upgrade for effortless jet-lag recovery.`
  - **Narrative:** Meet your chauffeur-guide at Colombo Airport for a brief twenty-five-minute transfer to Negombo’s breezy coast and a relaxed first evening beside the Indian Ocean.
- **Day 02 — Negombo to Ancient Anuradhapura**
  - **Drive:** `~3.5 – 4 hrs · 170 km`
  - **Key Stops:** `Jaya Sri Maha Bodhi · Ruwanwelisaya · Twin Ponds (Kuttam Pokuna)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Anuradhapura`
  - **Optional Upgrade:** `Guided dusk walk up Mihintale’s ancient monastic rock steps.`
  - **Narrative:** Travel north into Sri Lanka’s earliest royal capital, strolling serenely through sacred white stupas, lotus ponds, and ancient monasteries in golden afternoon light.
- **Day 03 — Anuradhapura to Sigiriya & Dry-Zone Heartland**
  - **Drive:** `~1.5 hrs · 75 km`
  - **Key Stops:** `Ancient Reservoirs · Sigiriya Countryside`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Late-afternoon private 4×4 elephant gathering safari in Minneriya or Kaudulla National Park.`
  - **Narrative:** Glide ninety minutes south into forested Sigiriya. Keep the afternoon tranquil beside your pool or venture into Minneriya’s lakeside grasslands to watch wild elephant herds.
- **Day 04 — Sunrise Sigiriya Climb & Drive to Royal Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Dambulla Cave Temple · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Evening stroll around Kandy Lake followed by traditional Kandyan drumming.`
  - **Narrative:** Ascend fifth-century Sigiriya Lion Rock at 7:00 AM, admire Dambulla’s painted rock shrines, and arrive in Kandy’s cool foothills in time for the evening pooja at Sri Dalada Maligawa.
- **Day 05 — Kandy to the UNESCO Knuckles Mountain Range**
  - **Drive:** `~1.5 – 2 hrs · 45 km` (scenic winding mountain ascent)
  - **Key Stops:** `Peradeniya Gardens (Optional Morning) · Knuckles Ridge Viewpoints · Eco Mountain Lodge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Knuckles Range Foothills`
  - **Optional Upgrade:** `Stay in an intimate luxury mountain camp perched above terraced paddy valleys.`
  - **Narrative:** Leave Kandy’s lake behind and climb into quiet spice-scented valleys bordering the UNESCO Knuckles Conservation Forest. Spend the afternoon breathing cool mountain air as mist drifts across jagged five-knuckle peaks.
- **Day 06 — Full Guided Knuckles Wilderness Trek & Hidden Village Lunch**
  - **Drive:** `Local 4×4 / trailhead transfer`
  - **Key Stops:** `Knuckles Cloud Forest Trails · Terraced Mountain Village · Natural Waterfall Pool`
  - **Meals:** `Breakfast (Village lunch arranged easily on request)`
  - **Overnight:** `Knuckles Range Foothills`
  - **Optional Upgrade:** `Tailor trail length from a gentle 5 km village walk to a vigorous 12 km ridge trek with a resident naturalist.`
  - **Narrative:** Spend a deeply restorative day on foot with a local mountain guide, weaving through pygmy cloud forests, cardamom shade groves, and crystalline mountain streams before sharing warm wood-fired village curries overlooking emerald valleys.
- **Day 07 — Knuckles Range to Misty Nuwara Eliya Tea Country**
  - **Drive:** `~3.5 hrs · 105 km`
  - **Key Stops:** `Victoria Reservoir Scenic Pass · Ramboda Falls · Working Ceylon Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Fireside afternoon tea inside a heritage colonial hill-country bungalow.`
  - **Narrative:** Descend gently past shimmering Victoria Reservoir and climb onward into the manicured tea carpets of Nuwara Eliya, pausing at a working factory to taste freshly rolled highland harvests.
- **Day 08 — Scenic Highland Train to Ella & Nine Arch Bridge**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car`
  - **Key Stops:** `Nanu Oya Station · Cloud Forest Pass · Nine Arch Bridge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seating arranged ahead of time (subject to railway release).`
  - **Narrative:** Step aboard the iconic blue mountain train from Nanu Oya to Ella as tea ridges and pine ravines glide past your window. Meet your chauffeur at Ella Station for golden-hour views of the Nine Arch Bridge.
- **Day 09 — Little Adam’s Peak & Descent to Yala Wilderness**
  - **Drive:** `~2.5 – 3 hrs · 98 km`
  - **Key Stops:** `Little Adam’s Peak · Ravana Falls · Yala / Tissamaharama`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Boutique tented safari lodge upgrade near Yala’s quiet eastern boundary.`
  - **Narrative:** Take a breezy morning stroll up Little Adam’s Peak above Ella Gap before descending past Ravana Falls onto the wild dry-zone plains of Yala.
- **Day 10 — Private 4×4 Yala Leopard Safari & Coastal Drive to Mirissa**
  - **Drive:** `~2 hrs · 115 km`
  - **Key Stops:** `Yala National Park · Southern Headlands · Mirissa Bay`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Mirissa`
  - **Optional Upgrade:** `Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 conservation closure.`
  - **Narrative:** Track leopards, sloth bears, and wild elephants at dawn in a dedicated private 4×4 jeep before gliding west along the southern coast to unwind beside Mirissa’s golden crescent bay.
- **Day 11 — Slow Mirissa Morning & Sunset Arrival in Galle Dutch Fort**
  - **Drive:** `~1 hr · 36 km`
  - **Key Stops:** `Mirissa Beach · Weligama Coast · Galle Dutch Fort Ramparts`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Dawn ethical blue-whale watching cruise from Mirissa (Nov – Apr) before your short afternoon hop to Galle.`
  - **Narrative:** Enjoy an unhurried coastal morning swimming in warm Indian Ocean swells before transferring forty-five minutes west to 17th-century Galle Dutch Fort for sunset bastions and a celebratory farewell dinner.
- **Day 12 — Galle Fort Morning & Expressway Departure to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km`
  - **Key Stops:** `Galle Fort · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Colombo boutique dining stop prior to late-evening departures.`
  - **Narrative:** Sip one last freshly brewed Ceylon coffee inside Galle’s coral-walled alleys before your chauffeur-guide escorts you effortlessly up the Southern Expressway to Colombo Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Licensed English-speaking chauffeur-guide · CMB airport meet & greet · Scenic train booking assistance · 11 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · Zero forced shop detours guarantee.
- **Not Included:** Flights & ETA visa · Lunches & dinners · Entrance tickets, Knuckles trekking permit/naturalist guide & Yala 4×4 jeep safari (itemized transparently or pre-bundled on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$550 pp` · `3-star`: `$940 pp` · `4-star`: `$1,340 pp` · `5-star`: `$2,260 pp` *(per person, 2 sharing)*

---

### Package 13 — Sri Lanka 13 Days Sightseeing Tour

- **Canonical `slug`:** `sri-lanka-13-days-sightseeing-tour`
- **Exact `title`:** `Sri Lanka 13 Days Sightseeing Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 13` · `nights: 12` · `duration: "13 Days / 12 Nights"` · `bestseller: false`
- **Badge:** `SACRED SUMMIT & MEDIEVAL KINGDOMS · 13 Days / 12 Nights`
- **Tagline:** `A deeply atmospheric thirteen-day journey pairing medieval Polonnaruwa and Sigiriya with a starlit ascent of sacred Adam’s Peak (Sri Pada), Ella, Yala, Galle, and Bentota.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Polonnaruwa (polonnaruwa)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Adam's Peak (adams-peak)` → `Ella (ella)` → `Yala (yala)` → `Galle (galle)` → `Bentota (bentota)`

#### Editorial Story (`summary`)
Few experiences in South Asia compare to climbing Sri Pada — Adam’s Peak — beneath a ribbon of illuminated pilgrim steps at 2:30 AM, then watching the conical peak cast its triangular shadow across cloud-filled valleys as dawn breaks. This thirteen-day heritage and mountain circuit builds gracefully toward that unforgettable highland sunrise, balanced beforehand by the medieval stone carvings of Polonnaruwa and afterwards by restorative beach days along Galle and Bentota.

During pilgrimage season (December to May), the summit path glows with gentle lanterns and warm roadside tea stalls; outside those months (June to November), our planners tailor the Hatton/Castlereagh chapter seamlessly into tranquil lakeside tea-planter bungalow walks and waterfall trails — so the route rewards travelers every month of the year.

#### At-a-Glance (`atAGlance`)
- **Duration:** `13 Days / 12 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Active-Balanced · 2.5–3.5 hrs/day`
- **Best Months:** `Dec – May (Adam's Peak Pilgrimage Season; Hatton Tea Trails Year-Round)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Cycle or glide gently through medieval Polonnaruwa’s sculpted Gal Vihara Buddhas and climb fifth-century Sigiriya Lion Rock.
- Ascend sacred Adam’s Peak (Sri Pada, 2,243 m) at dawn during pilgrimage season (Dec–May) — or explore Hatton’s misty Castlereagh Reservoir estates off-season.
- Ride the iconic highland railway across emerald valleys into Ella for Nine Arch Bridge and mountain views.
- Track leopards in Yala by private 4×4 jeep before closing with both colonial Galle Dutch Fort and restorative resort sands in Bentota.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Negombo Coastal Ease**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Lagoon & Shoreline`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Private sunset lagoon cruise past mangroves.`
  - **Narrative:** Meet your chauffeur-guide at Colombo Airport and transfer twenty-five minutes to Negombo’s seafront for a calm first night beside the Indian Ocean.
- **Day 02 — Negombo to Dambulla Caves & Sigiriya**
  - **Drive:** `~3.5 hrs · 148 km`
  - **Key Stops:** `Dambulla Royal Cave Temple · Sigiriya Forested Plains`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Golden-hour walk up neighboring Pidurangala Rock.`
  - **Narrative:** Drive northeast into the ancient Cultural Triangle, pausing at Dambulla’s first-century painted rock caves before checking into your forested Sigiriya lodge for two nights.
- **Day 03 — Sunrise at Sigiriya Lion Rock & Medieval Polonnaruwa**
  - **Drive:** `~1 hr · 55 km` (each way)
  - **Key Stops:** `Sigiriya Rock Fortress · Polonnaruwa Royal Quadrangle · Gal Vihara`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Private cycling tour through Polonnaruwa’s shaded medieval avenues or afternoon Minneriya elephant safari.`
  - **Narrative:** Ascend Sigiriya Lion Rock at 7:00 AM, then spend the soft afternoon exploring 12th-century Polonnaruwa — Sri Lanka’s remarkably preserved medieval kingdom famed for colossal granite Buddhas carved from a single living rock face.
- **Day 04 — Sigiriya to Sacred Royal Kandy**
  - **Drive:** `~2.5 hrs · 90 km`
  - **Key Stops:** `Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Private Kandyan dance showcase before entering Sri Dalada Maligawa.`
  - **Narrative:** Climb smoothly into Sri Lanka’s last royal capital in time for a calm lakeside stroll and the evening ceremonial drumming at the Temple of the Sacred Tooth Relic.
- **Day 05 — Peradeniya Royal Gardens to Tea-Clad Hatton / Adam’s Peak Foothills**
  - **Drive:** `~3 – 3.5 hrs · 95 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Castlereagh Reservoir · Nallathanniya Foothills`
  - **Meals:** `Breakfast`
  - **Overnight:** `Adam’s Peak Foothills / Hatton`
  - **Optional Upgrade:** `Stay beside tranquil Castlereagh Reservoir in a restored colonial tea-planter bungalow.`
  - **Narrative:** Wander Peradeniya’s giant bamboo avenues before winding through emerald tea hills into the Hatton valley at the foot of Sri Pada. Dine early and rest quietly ahead of your starlit summit climb.
- **Day 06 — Starlit Sunrise Ascent of Sacred Adam’s Peak (Sri Pada) & Rest in Nuwara Eliya**
  - **Drive:** `~2 – 2.5 hrs · 70 km` (afternoon recovery transfer to Nuwara Eliya)
  - **Key Stops:** `Adam’s Peak Summit (2,243 m) · Devon & St. Clair’s Falls · Nuwara Eliya`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Off-season (Jun–Nov): Replace the summit climb with a serene guided kayak across Castlereagh Lake and tea-trails walk.`
  - **Narrative:** Begin around 2:00 AM along illuminated pilgrim steps to stand at the summit shrine as the first pink light unveils central Sri Lanka’s misty ridges. Descend for a hearty breakfast and warm shower before an easy afternoon transfer to cool Nuwara Eliya.
- **Day 07 — Slow Tea-Country Morning & Scenic Train to Ella**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car`
  - **Key Stops:** `Working Ceylon Tea Factory · Nanu Oya Station · Ella Village`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seating arranged ahead of release.`
  - **Narrative:** Rest your legs after yesterday’s climb with a leisurely Nuwara Eliya tea tasting, then let Sri Lanka’s iconic blue mountain train carry you smoothly past waterfalls and emerald valleys into Ella.
- **Day 08 — Nine Arch Bridge, Little Adam’s Peak & Highland Calm**
  - **Drive:** `~20 mins · Local touring`
  - **Key Stops:** `Nine Arch Bridge · Little Adam’s Peak · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Private mountain Ayurvedic foot massage or highland cooking experience.`
  - **Narrative:** Savor an unhurried day in Ella’s crisp hills — walk gently out to Little Adam’s Peak, watch a train cross the stone spans of Nine Arch Bridge, and linger over ridge-top coffee.
- **Day 09 — Ella to Yala Wildlife Plains**
  - **Drive:** `~2.5 – 3 hrs · 98 km`
  - **Key Stops:** `Ravana Falls · Tissamaharama Wetlands · Yala Border`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Upgrade to a luxury tented safari camp near Yala’s coastal scrubland.`
  - **Narrative:** Descend from misty mountains onto warm dry-zone scrubland bordering Yala National Park, arriving early enough to relax by your lodge pool before safari dawn.
- **Day 10 — Private 4×4 Yala Leopard Safari & Drive to UNESCO Galle Fort**
  - **Drive:** `~2.5 – 3 hrs · 150 km`
  - **Key Stops:** `Yala National Park · Southern Coastline · Galle Dutch Fort`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 conservation closure.`
  - **Narrative:** Track elusive leopards, elephants, and sloth bears by private 4×4 jeep at sunrise before cruising west to colonial Galle Fort for golden-hour walks along coral sea ramparts.
- **Day 11 — Slow Galle Fort Morning & Short Hop to Bentota Beach**
  - **Drive:** `~1 hr · 62 km`
  - **Key Stops:** `Galle Fort Boutiques · Kosgoda Coastal Stretch · Bentota Golden Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Optional Upgrade:** `Guided walk inside Geoffrey Bawa’s Lunuganga estate overlooking Dedduwa Lake.`
  - **Narrative:** Linger over courtyard coffee and artisan galleries in Galle Fort before gliding an hour north along the coast to Bentota’s wide sandy shoreline for two pure restorative nights.
- **Day 12 — Full Restorative Beach & Mangrove Day in Bentota**
  - **Drive:** `Local leisure only`
  - **Key Stops:** `Bentota Beach · Bentota River Mangroves`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Optional Upgrade:** `Private mangrove boat safari or sunset seafood dining beside the Indian Ocean.`
  - **Narrative:** Celebrate thirteen rich days across Sri Lanka with zero alarm clocks — swim in warm Indian Ocean waves, paddle tranquil lagoon creeks, and enjoy an unhurried farewell dinner.
- **Day 13 — Bentota Morning & Expressway Departure to CMB Airport**
  - **Drive:** `~1.5 – 2 hrs · 108 km`
  - **Key Stops:** `Bentota · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Colombo boutique dining stop for late-night flights.`
  - **Narrative:** Enjoy one last tropical beachfront breakfast before a smooth expressway transfer straight to Bandaranaike International Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Licensed English-speaking chauffeur-guide · CMB airport meet & greet · Scenic train booking assistance · 12 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · Zero forced shop detours guarantee.
- **Not Included:** Flights & ETA visa · Lunches & dinners · Entrance tickets, Polonnaruwa bike hire & Yala private 4×4 jeep safari · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$595 pp` · `3-star`: `$1,020 pp` · `4-star`: `$1,450 pp` · `5-star`: `$2,450 pp` *(per person, 2 sharing)*

---
---

### Package 14 — Sri Lanka 13 Days Surf and Heritage Tour Package (12 Nights)

- **Canonical `slug`:** `sri-lanka-13-days-surf-and-heritage-tour-package-12-nights`
- **Exact `title`:** `Sri Lanka 13 Days Surf and Heritage Tour Package (12 Nights)`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 13` · `nights: 12` · `duration: "13 Days / 12 Nights"` · `bestseller: false`
- **Badge:** `SURF & HERITAGE CROSSOVER · 13 Days / 12 Nights`
- **Tagline:** `Ancient rock citadels and misty tea hills flowing straight into Indian Ocean swells — linking Sigiriya, Kandy, and Ella with Arugam Bay’s point breaks, Yala wilderness, Weligama surf, and Galle Fort.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Ella (ella)` → `Arugam Bay (arugam-bay)` → `Yala (yala)` → `Weligama (weligama)` → `Galle (galle)`

#### Editorial Story (`summary`)
Sri Lanka is one of the rare islands on earth where you can climb a fifth-century sky citadel on Monday, ride a misty mountain train through tea clouds on Thursday, and paddle out into warm right-hand Indian Ocean point breaks by Saturday morning. Designed specifically for ocean-minded travelers, beginners, and seasoned longboarders alike, this thirteen-day route pairs the island’s cultural heartland with both of its famed surf coastlines.

Your private vehicle carries boards or rental gear effortlessly (roof racks arranged on request), and our Colombo planners automatically calibrate your coastal nights to the calendar: weighting longer stays toward sunlit Arugam Bay from May to September and toward mellow Weligama and Kabalana swells from November to April — so clean waves and dry skies greet you year-round.

#### At-a-Glance (`atAGlance`)
- **Duration:** `13 Days / 12 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Active-Relaxed · 2.5–4 hrs/day (with multi-night surf bases)`
- **Best Months:** `Year-Round (Arugam Bay Peak May – Sep · Weligama Peak Nov – Apr)` (`seasonKeys: ["may-sep", "nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle (Board Rack on Request) & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Climb fifth-century Sigiriya Lion Rock, visit royal Kandy’s sacred temple, and walk Ella’s misty mountain ridges before hitting the ocean.
- Spend three laid-back coastal nights in Arugam Bay — famed for warm right-hand point breaks (Main Point, Whiskey Point, Peanut Farm) and Pottuvil Lagoon wildlife.
- Track wild leopards and elephants on a dawn private 4×4 safari in Yala (or nearby Kumana / Udawalawe by season).
- Catch forgiving sandy-bottom swells in Weligama Bay and close with colonial sunset walks inside UNESCO Galle Dutch Fort.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Negombo Coastal Welcome**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Beach & Lagoon`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Soft roof-rack setup for personal surfboards confirmed ahead of airport pickup.`
  - **Narrative:** Touch down at Colombo Airport to your chauffeur-guide’s welcome and a quick coastal hop to Negombo for fresh seafood and an early night beside the ocean.
- **Day 02 — Negombo to Dambulla Caves & Sigiriya**
  - **Drive:** `~3.5 hrs · 148 km`
  - **Key Stops:** `Dambulla Royal Cave Temple · Sigiriya Forested Plains`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Golden-hour walk up neighboring Pidurangala Rock overlooking Sigiriya.`
  - **Narrative:** Head inland through coconut country, pausing to admire Dambulla’s first-century painted rock temples before checking into your forested Sigiriya lodge.
- **Day 03 — Sunrise at Sigiriya Lion Rock & Drive to Royal Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Sigiriya Rock Fortress · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Private heritage stroll around Kandy Lake followed by evening drumming at Sri Dalada Maligawa.`
  - **Narrative:** Ascend fifth-century Sigiriya Lion Rock at 7:00 AM while the morning air is crisp, then climb smoothly into Kandy’s central hills for evening temple rituals beside the lake.
- **Day 04 — Kandy Tea Country Drive (or Scenic Rail Segment) to Ella**
  - **Drive:** `~4.5 – 5 hrs · 138 km` (or scenic train Nanu Oya → Ella while luggage rides privately)
  - **Key Stops:** `Ramboda Falls · Working Ceylon Tea Estate · Ella Gap`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Board the scenic blue train at Nanu Oya for the dramatic final highland stretch into Ella.`
  - **Narrative:** Wind past emerald tea slopes and silver waterfalls into Sri Lanka’s beloved mountain hamlet of Ella, arriving in cool highland air overlooking deep southern valleys.
- **Day 05 — Nine Arch Bridge, Little Adam’s Peak & Mountain Recovery**
  - **Drive:** `~20 mins · Local touring`
  - **Key Stops:** `Little Adam’s Peak · Nine Arch Bridge · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Morning hillside yoga session or guided Ella Rock ridge trail.`
  - **Narrative:** Stretch out with a sunrise ridge walk up Little Adam’s Peak and photos beside Nine Arch Bridge, saving plenty of afternoon ease for café verandas before heading east to the surf.
- **Day 06 — Ella to Arugam Bay on Sri Lanka’s Sunlit East Coast**
  - **Drive:** `~3.5 hrs · 135 km`
  - **Key Stops:** `Ravana Falls · Lahugala Elephant Corridor · Arugam Bay Main Point`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Optional Upgrade:** `Private local surf-coach introduction and board quiver matching upon arrival.`
  - **Narrative:** Descend from misty mountains past Lahugala’s quiet jungle wetlands straight to the golden sands of Arugam Bay — Sri Lanka’s laid-back east-coast surf haven. Check in and paddle out for a warm twilight session.
- **Day 07 — Full Surf & Point-Break Day in Arugam Bay**
  - **Drive:** `Local tuk-tuk / coastal track access to breaks`
  - **Key Stops:** `Main Point · Baby Point · Whiskey Point`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Optional Upgrade:** `Private ISA-certified local surf guiding tailored to beginner longboarding or intermediate point breaks.`
  - **Narrative:** Wake at dawn for glassy clean east-coast peelers at Main Point or mellow swells at Baby Point and Whiskey Point. Spend midday resting in hammocks beneath palms over fresh tropical smoothies before a golden-hour second paddle.
- **Day 08 — Secret Coves, Peanut Farm & Pottuvil Lagoon Sunset**
  - **Drive:** `~30 mins · Local coastal tracks`
  - **Key Stops:** `Peanut Farm / Elephant Rock · Pottuvil Lagoon Mangrove Safari`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Optional Upgrade:** `Morning wildlife drive into tranquil Kumana National Park (Sri Lanka’s eastern bird and leopard sanctuary).`
  - **Narrative:** Chase uncrowded sandy-point waves at Peanut Farm or Elephant Rock in the morning, then glide quietly by wooden canoe across Pottuvil Lagoon at dusk watching crocodiles, eagles, and wild elephants along the shore.
- **Day 09 — Arugam Bay to Yala Wilderness**
  - **Drive:** `~3.5 hrs · 160 km` (scenic southern dry-zone drive around the park boundary)
  - **Key Stops:** `Okanda Coastal Sanctuary (Optional) · Tissamaharama · Yala Border`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Note: From Nov–Apr, flip one night cleanly from Arugam Bay to Weligama so you catch maximum prime southern swell.`
  - **Narrative:** Leave east-coast sands behind and curve inland around Sri Lanka’s wild southeast corner to your safari lodge bordering Yala National Park.
- **Day 10 — Dawn Private 4×4 Yala Leopard Safari & Drive to Weligama Surf Bay**
  - **Drive:** `~2 hrs · 125 km` (afternoon coastal drive)
  - **Key Stops:** `Yala National Park · Weligama Crescent Surf Bay`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Weligama`
  - **Optional Upgrade:** `Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 conservation closure.`
  - **Narrative:** Track leopards, wild elephants, and sloth bears by private 4×4 jeep at first light. After lunch, cruise west to the wide sandy horseshoe of Weligama Bay — celebrated for mellow, rolling waves ideal for every level.
- **Day 11 — Weligama Bay & Midigama / Kabalana Reef Coast**
  - **Drive:** `~20 mins · Local coastal hops`
  - **Key Stops:** `Weligama Beach Break · Midigama & Kabalana Coast · Taprobane Island View`
  - **Meals:** `Breakfast`
  - **Overnight:** `Weligama`
  - **Optional Upgrade:** `Private video-analysis surf coaching or sunset seafood barbecue on the sand.`
  - **Narrative:** Enjoy a relaxed full surf-and-beach day along Sri Lanka’s vibrant southern stretch — cruising mellow sandy waves in Weligama or exploring nearby reef breaks in Midigama and Kabalana, followed by barefoot oceanfront cafés.
- **Day 12 — Short Coastal Hop to UNESCO Galle Dutch Fort**
  - **Drive:** `~45 mins · 28 km`
  - **Key Stops:** `Galle Dutch Fort Ramparts · Lighthouse · Boutique Galleries`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Private guided Galle Fort architectural walk and celebratory final-night dining reservation.`
  - **Narrative:** Squeeze in one last sunrise paddle in Weligama before transferring forty-five minutes west into 17th-century Galle Dutch Fort. Trade salt and boardwax for coral-stone bastions, artisan boutiques, and a golden-hour farewell overlooking the Indian Ocean.
- **Day 13 — Galle Fort Morning & Expressway Departure to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km`
  - **Key Stops:** `Galle Fort · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Day-use lounge or Colombo café stop before late-night departures.`
  - **Narrative:** Enjoy a slow morning coffee inside Galle’s quiet alleys before your chauffeur-guide glides you smoothly up the Southern Expressway straight to Colombo Airport.

#### Included / Not Included
- **Included:** Private AC vehicle (roof-rack board transport available on request), fuel, tolls & parking · Licensed English-speaking chauffeur-guide · CMB airport meet & greet · Scenic train booking assistance (optional segment) · 12 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · Zero forced shop detours guarantee.
- **Not Included:** Flights & ETA visa · Lunches & dinners · Entrance tickets, Yala 4×4 jeep safari, surf lessons & board rentals (vetted local schools recommended cleanly with zero commission markups) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$610 pp` · `3-star`: `$1,040 pp` · `4-star`: `$1,480 pp` · `5-star`: `$2,490 pp` *(per person, 2 sharing)*

---

### Package 15 — 14 Days Sightseeing Tour

- **Canonical `slug`:** `14-days-sightseeing-tour`
- **Exact `title`:** `14 Days Sightseeing Tour`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 14` · `nights: 13` · `duration: "14 Days / 13 Nights"` · `bestseller: true`
- **Badge:** `GRAND ISLAND CIRCUIT · 14 Days / 13 Nights`
- **Tagline:** `The definitive two-week Sri Lanka grand loop — uniting twin leopard safaris in Wilpattu and Yala, both ancient capitals of Anuradhapura and Polonnaruwa, highland rail, Mirissa, and Galle.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Wilpattu (wilpattu)` → `Anuradhapura (anuradhapura)` → `Sigiriya (sigiriya)` → `Polonnaruwa (polonnaruwa)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Yala (yala)` → `Mirissa (mirissa)` → `Galle (galle)`

#### Editorial Story (`summary`)
When you have a full fortnight to give Sri Lanka, the island reveals itself without a single compromise. Our flagship fourteen-day circuit sweeps thoughtfully from northwest to south, allowing you to compare two distinct wildlife worlds — the tranquil, forested lakes (*villus*) of Wilpattu National Park and the rugged coastal bushland of Yala — while walking through both great ancient kingdoms of Anuradhapura and Polonnaruwa.

Between those landmarks, the tempo stays calm and restorative: two nights in Sigiriya, cool tea hills in Nuwara Eliya, the celebrated blue mountain train into Ella, golden Indian Ocean days in Mirissa, and a timeless colonial close along UNESCO Galle Dutch Fort. It is the quintessential all-in-one private journey for guests who want to experience Sri Lanka completely.

#### At-a-Glance (`atAGlance`)
- **Duration:** `14 Days / 13 Nights`
- **Start & End:** `CMB Airport / Negombo`
- **Travel Pace:** `Balanced · 2.5–3.5 hrs/day`
- **Best Months:** `Nov – Apr (Adaptable with East Coast Beach Finale May – Sep)` (`seasonKeys: ["nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Enjoy two contrasting private 4×4 wildlife safaris: uncrowded, lake-studded Wilpattu in the northwest and dramatic coastal Yala in the southeast.
- Walk the entire Cultural Triangle trilogy — sacred Anuradhapura, fifth-century Sigiriya Lion Rock, and medieval Polonnaruwa’s sculpted granite Buddhas.
- Experience royal Kandy, misty Nuwara Eliya tea plantations, and the legendary blue highland train across Nine Arch Bridge into Ella.
- Unwind with two golden Indian Ocean nights in Mirissa followed by sunset rampart walks inside 17th-century Galle Dutch Fort.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Arrival & Negombo Coastal Welcome**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Lagoon & Shoreline`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Quiet beachfront villa upgrade for smooth arrival recovery.`
  - **Narrative:** Your chauffeur-guide greets you at Colombo Airport for a brief twenty-five-minute transfer to Negombo’s breezy coast, setting an unhurried tone for your fortnight across Ceylon.
- **Day 02 — Negombo to Wilpattu National Park Wilderness**
  - **Drive:** `~3.5 hrs · 150 km`
  - **Key Stops:** `Puttalam Coastal Lagoons · Wilpattu Wilderness Border`
  - **Meals:** `Breakfast`
  - **Overnight:** `Wilpattu`
  - **Optional Upgrade:** `Luxury glamping safari camp tucked beneath jungle trees bordering Wilpattu.`
  - **Narrative:** Travel north along Sri Lanka’s quiet western flank toward Wilpattu — the island’s largest and most serene national park, famed for natural sand-rimmed lakes (*villus*), sloth bears, and elusive forest leopards.
- **Day 03 — Dawn Private 4×4 Wilpattu Safari & Sacred Anuradhapura**
  - **Drive:** `~1 hr · 42 km` (afternoon transfer to Anuradhapura)
  - **Key Stops:** `Wilpattu National Park · Jaya Sri Maha Bodhi · Ruwanwelisaya Stupa`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Anuradhapura`
  - **Optional Upgrade:** `Full-day photography safari permit in Wilpattu for dedicated wildlife enthusiasts.`
  - **Narrative:** Enter Wilpattu at sunrise by private 4×4 jeep along shaded jungle tracks with far fewer vehicles than southern parks. In the calm afternoon, transfer forty-five minutes east to explore Anuradhapura’s sacred white stupas and 2,300-year-old Bodhi tree.
- **Day 04 — Anuradhapura to Sigiriya Cultural Heartland**
  - **Drive:** `~1.5 hrs · 75 km`
  - **Key Stops:** `Mihintale Hilltop Monastery · Ancient Reservoirs · Sigiriya`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Late-afternoon private 4×4 elephant gathering safari in Minneriya or Kaudulla National Park.`
  - **Narrative:** Climb Mihintale’s quiet frangipani-lined stone stairs in the cool morning before gliding south into Sigiriya for a relaxed two-night forest stay.
- **Day 05 — Sunrise at Sigiriya Lion Rock & Medieval Polonnaruwa**
  - **Drive:** `~1 hr · 55 km` (each way)
  - **Key Stops:** `Sigiriya Rock Fortress · Polonnaruwa Royal Palace & Gal Vihara`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Private shaded bicycle tour across Polonnaruwa’s medieval stone monuments.`
  - **Narrative:** Ascend fifth-century Sigiriya Lion Rock at 7:00 AM, then spend the afternoon wandering 12th-century Polonnaruwa — marveling at serene rock-carved Buddhas and lakeside pavilions once home to medieval kings.
- **Day 06 — Dambulla Cave Temple to Sacred Royal Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Dambulla Royal Cave Temple · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Traditional Kandyan cultural drumming performance prior to evening temple ceremonies.`
  - **Narrative:** Step inside Dambulla’s first-century painted rock caves before winding up into royal Kandy for twilight drumming and floral offerings at Sri Dalada Maligawa.
- **Day 07 — Peradeniya Royal Gardens to Misty Nuwara Eliya**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Working Ceylon Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Stay in a restored colonial tea-planter bungalow overlooking emerald highland hills.`
  - **Narrative:** Stroll beneath towering palms and orchid houses in Peradeniya before climbing into cool highland tea country for a private single-estate factory tour and tasting.
- **Day 08 — Scenic Highland Train to Ella & Nine Arch Bridge**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car`
  - **Key Stops:** `Nanu Oya Station · Cloud Forest Pass · Nine Arch Bridge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seating coordinated ahead of railway release.`
  - **Narrative:** Board Sri Lanka’s celebrated blue mountain train as mist curls over emerald valleys and stone viaducts. Meet your chauffeur effortlessly at Ella Station and visit Nine Arch Bridge in warm afternoon light.
- **Day 09 — Little Adam’s Peak & Unhurried Highland Day in Ella**
  - **Drive:** `~20 mins · Local touring`
  - **Key Stops:** `Little Adam’s Peak · Ella Gap · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Guided Ella Rock ridge walk or private mountain clay-pot cooking lesson.`
  - **Narrative:** Give yourself a full unhurried day in the hills — walk Little Adam’s Peak at sunrise, savor fresh wood-fired curries, and linger over panoramic mountain views from your balcony.
- **Day 10 — Scenic Descent from Ella to Yala Wilderness**
  - **Drive:** `~2.5 – 3 hrs · 98 km`
  - **Key Stops:** `Ravana Falls · Tissamaharama Wetlands · Yala Border`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Luxury tented bush-camp upgrade overlooking Yala’s coastal scrubland.`
  - **Narrative:** Descend past cascading Ravana Falls from cool tea country onto the sun-warmed wildlife plains of southeast Sri Lanka for a peaceful evening ahead of safari dawn.
- **Day 11 — Dawn Private 4×4 Yala Leopard Safari & Drive to Mirissa Bay**
  - **Drive:** `~2 hrs · 115 km`
  - **Key Stops:** `Yala National Park · Southern Headlands · Mirissa Beach`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Mirissa`
  - **Optional Upgrade:** `Seamless Udawalawe / Yala Block 5 routing during September/October Block 1 conservation closure.`
  - **Narrative:** Set off at 5:30 AM in a private 4×4 jeep tracking Yala’s coastal leopards, wild elephants, and lagoon birdlife — comparing its dramatic rocky outcrops with Wilpattu’s quiet forest lakes. Cruise west to golden Mirissa Bay by late afternoon.
- **Day 12 — Full Sun-Warm Ocean & Whale-Bay Day in Mirissa**
  - **Drive:** `Local coastal leisure only`
  - **Key Stops:** `Mirissa Crescent Bay · Coconut Tree Hill · Secret Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa`
  - **Optional Upgrade:** `Ethical morning blue-whale cruise (Nov – Apr) or private sunset sailing catamaran.`
  - **Narrative:** Trade safari dust for warm turquoise tides — swim in sheltered coves, watch coastal sunsets from palm-topped headlands, and linger barefoot over grilled reef catch beside the waves.
- **Day 13 — Coastal Hop to UNESCO Galle Dutch Fort**
  - **Drive:** `~1 hr · 36 km`
  - **Key Stops:** `Weligama Bay · Galle Dutch Fort Ramparts · Lighthouse`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Private historian-led twilight walk through Galle Fort’s colonial mansions and courtyards.`
  - **Narrative:** Glide forty-five minutes west along the ocean road into 17th-century Galle Dutch Fort for independent galleries, amber rampart sunsets, and a celebratory farewell dinner inside the fort walls.
- **Day 14 — Galle Fort Morning & Expressway Departure to CMB Airport**
  - **Drive:** `~2 – 2.5 hrs · 148 km`
  - **Key Stops:** `Galle Fort · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Seamless 90-minute Colombo-to-Maldives twin-centre extension coordinated on request.`
  - **Narrative:** Savor a calm final coffee inside Galle’s shaded courtyards before your chauffeur-guide transfers you effortlessly up the Southern Expressway to Colombo Airport.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, tolls & parking · Dedicated licensed English-speaking chauffeur-guide · CMB airport meet & greet · Scenic train booking assistance · 13 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · 24/7 Colombo WhatsApp care · Zero forced shop detours guarantee.
- **Not Included:** Flights & Sri Lanka ETA visa · Lunches & dinners · Monument tickets, Wilpattu & Yala private 4×4 jeep safaris & optional whale cruise (itemized cleanly or pre-bundled on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$650 pp` · `3-star`: `$1,120 pp` · `4-star`: `$1,590 pp` · `5-star`: `$2,690 pp` *(per person, 2 sharing)*

---

### Package 16 — Sri Lanka 18 Days Heritage and Coastal Odyssey (17 Nights)

- **Canonical `slug`:** `sri-lanka-18-days-heritage-and-coastal-odyssey-17-nights`
- **Exact `title`:** `Sri Lanka 18 Days Heritage and Coastal Odyssey (17 Nights)`
- **Schema Metadata:** `category: "sightseeing"` · `categoryLabel: "Sightseeing Round Tours"` · `type: "round"` · `days: 18` · `nights: 17` · `duration: "18 Days / 17 Nights"` · `bestseller: false`
- **Badge:** `NORTH-TO-SOUTH ODYSSEY · 18 Days / 17 Nights`
- **Tagline:** `Our crowning eighteen-day slow-travel expedition spanning the entire island — from northern Tamil Jaffna and Trincomalee’s turquoise coast to Wilpattu, Sigiriya, tea hills, Yala, Galle, and Colombo.`
- **Route Stops (`routeStops`):** `Negombo (negombo)` → `Wilpattu (wilpattu)` → `Jaffna (jaffna)` → `Anuradhapura (anuradhapura)` → `Trincomalee (trincomalee)` → `Sigiriya (sigiriya)` → `Kandy (kandy)` → `Nuwara Eliya (nuwara-eliya)` → `Ella (ella)` → `Yala (yala)` → `Galle (galle)` → `Colombo (colombo)`

#### Editorial Story (`summary`)
Few travelers ever witness Sri Lanka in its true, full-island grandeur — stretching from the sun-baked palmyra groves and crimson-and-ochre Hindu kovils of the northern Jaffna Peninsula down through glassy eastern reefs, ancient Sinhalese brick kingdoms, misty hill-country tea estates, wild coastal national parks, and Dutch-era southern bastions. This eighteen-day odyssey connects every culture, climate, and coastline of Ceylon into one deeply unhurried private story.

Paced intentionally for slow travelers, cultural connoisseurs, and return visitors, the route gives generous two-night anchors across Jaffna, Trincomalee, Sigiriya, Ella, and Galle — letting you taste legendary Jaffna crab curry, snorkel coral gardens off Nilaveli, ride the highland train, track leopards in both Wilpattu and Yala, and close with contemporary architecture and dining in Colombo.

#### At-a-Glance (`atAGlance`)
- **Duration:** `18 Days / 17 Nights`
- **Start & End:** `CMB Airport / Colombo`
- **Travel Pace:** `Unhurried Slow Travel · 2.5–4 hrs/day`
- **Best Months:** `Feb – Sep (North & East Coast Dry & Sunlit; South Adaptable Year-Round)` (`seasonKeys: ["may-sep", "nov-apr", "year-round"]`)
- **Vehicle & Guide:** `Private AC Vehicle & Senior Licensed Chauffeur-Guide`
- **Hotel Tiers:** `Chauffeur-Only · 3★ · 4★ · 5★`

#### Signature Highlights (`highlights`)
- Immerse yourself in Sri Lanka’s distinct northern Tamil peninsula — golden Nallur Kandaswamy Kovil, Dutch Jaffna Fort, causeway islands, and authentic Jaffna crab curry.
- Unwind beside Trincomalee’s calm turquoise east-coast bays, clifftop Thirukoneswaram Kovil, and coral reefs around Pigeon Island.
- Track leopards across two contrasting national parks — serene lake-studded Wilpattu in the northwest and rugged coastal Yala in the southeast.
- Experience Anuradhapura, Sigiriya Lion Rock, sacred Kandy, Nuwara Eliya tea estates, and the scenic blue highland train into Ella.
- Conclude with colonial sunset walks inside UNESCO Galle Dutch Fort and a curated architecture and dining finale in Colombo.

#### Day-by-Day Itinerary (`itinerary`)
- **Day 01 — CMB Airport Welcome & Negombo Coastal Ease**
  - **Drive:** `~25 mins · 12 km`
  - **Key Stops:** `Negombo Lagoon & Shoreline`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Optional Upgrade:** `Quiet beachfront suite upgrade to ease smoothly into island time.`
  - **Narrative:** Meet your dedicated senior chauffeur-guide at Colombo Airport and glide twenty-five minutes to Negombo for a gentle first ocean sunset before heading north.
- **Day 02 — Negombo to Wilpattu National Park Wilderness**
  - **Drive:** `~3.5 hrs · 150 km`
  - **Key Stops:** `Puttalam Lagoons · Wilpattu Jungle Border`
  - **Meals:** `Breakfast`
  - **Overnight:** `Wilpattu`
  - **Optional Upgrade:** `Tented jungle bush-camp stay bordering Wilpattu’s western wetlands.`
  - **Narrative:** Follow the quiet western coast north into dense forest surrounding Wilpattu National Park, settling beneath star-bright skies for an early safari wake-up.
- **Day 03 — Dawn Wilpattu 4×4 Safari & Causeway Drive North to Jaffna**
  - **Drive:** `~4 hrs · 215 km` (afternoon smooth A9 highway drive north)
  - **Key Stops:** `Wilpattu National Park · Elephant Pass · Palmyra Groves of Jaffna`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Jaffna`
  - **Optional Upgrade:** `Evening tasting of traditional Jaffna crab curry and palmyra jaggery sweets at a curated local kitchen.`
  - **Narrative:** Track forest leopards, sloth bears, and waterbirds across Wilpattu’s tranquil *villus* at dawn. After lunch, cruise smoothly north across Elephant Pass as the landscape shifts into swaying palmyra palms, whitewashed limestone walls, and the vibrant northern city of Jaffna.
- **Day 04 — Cultural & Coastal Immersion in the Jaffna Peninsula**
  - **Drive:** `~1 – 1.5 hrs · Local peninsula touring`
  - **Key Stops:** `Nallur Kandaswamy Kovil · Jaffna Dutch Fort · Jaffna Public Library · Point Pedro`
  - **Meals:** `Breakfast`
  - **Overnight:** `Jaffna`
  - **Optional Upgrade:** `Private ferry excursion to remote Delft Island (wild horses & coral-stone ruins) or sacred Nagadeepa Island.`
  - **Narrative:** Spend a rich, unhurried day discovering northern Sri Lanka’s living Tamil heritage — from the towering golden gopuram of Nallur Kandaswamy Kovil and coral ramparts of Jaffna Fort to northernmost Point Pedro, cashew markets, and coastal fishing villages.
- **Day 05 — Jaffna South to Sacred Anuradhapura**
  - **Drive:** `~3.5 hrs · 195 km`
  - **Key Stops:** `Jaya Sri Maha Bodhi · Ruwanwelisaya Stupa · Ancient Monastic Parks`
  - **Meals:** `Breakfast`
  - **Overnight:** `Anuradhapura`
  - **Optional Upgrade:** `Guided dusk walk up Mihintale’s hilltop sanctuary.`
  - **Narrative:** Leave palmyra causeways behind and travel south to Sri Lanka’s first royal capital. Wander serene 2,300-year-old white stupas and sacred monastic gardens as twilight softens the ancient stone.
- **Day 06 — Anuradhapura East to Trincomalee’s Turquoise Bay**
  - **Drive:** `~2.5 hrs · 108 km`
  - **Key Stops:** `Thirukoneswaram Clifftop Kovil · Fort Frederick · Nilaveli / Uppuveli Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee / Nilaveli`
  - **Optional Upgrade:** `Oceanfront boutique villa stay directly on powdery Nilaveli sands.`
  - **Narrative:** Cross quiet dry-zone woodland to the glittering eastern sea of Trincomalee. Visit sacred clifftop Thirukoneswaram Kovil perched high above Swami Rock (where wild spotted deer roam Fort Frederick) before checking into your breezy beachfront retreat.
- **Day 07 — Full Sun-Drenched East Coast Day in Trincomalee & Pigeon Island**
  - **Drive:** `Local boat & coastal access only`
  - **Key Stops:** `Nilaveli Beach · Pigeon Island Marine National Park`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee / Nilaveli`
  - **Optional Upgrade:** `Private snorkeling boat to Pigeon Island’s shallow coral reefs (blacktip reef sharks & hawksbill turtles, peak May – Sep) or seasonal east-coast whale watching (Mar – Aug).`
  - **Narrative:** Pause midway through your odyssey with an entire day devoted to glassy turquoise water, powdery white sand, and unhurried reef snorkeling along Sri Lanka’s sunlit eastern arc.
- **Day 08 — Trincomalee Inland to Sigiriya & Wild Elephant Plains**
  - **Drive:** `~2.5 hrs · 100 km`
  - **Key Stops:** `Habarana Jungle Belt · Sigiriya`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Late-afternoon private 4×4 safari in Minneriya or Kaudulla National Park — peak elephant "Gathering" runs July – October.`
  - **Narrative:** Leave the east coast and drive inland into forested Sigiriya. Relax beside your tranquil pool or head out by private jeep to witness Sri Lanka’s wild Asian elephant herds beside ancient reservoirs.
- **Day 09 — Sunrise at Sigiriya Lion Rock & Medieval Polonnaruwa**
  - **Drive:** `~1 hr · 55 km` (each way)
  - **Key Stops:** `Sigiriya Rock Fortress · Polonnaruwa Royal Ruins & Gal Vihara`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Optional Upgrade:** `Guided bicycle ride through Polonnaruwa’s shaded medieval stone avenues.`
  - **Narrative:** Ascend fifth-century Sigiriya Lion Rock at 7:00 AM, then explore medieval Polonnaruwa’s tranquil granite Buddhas and lotus baths in the golden afternoon.
- **Day 10 — Dambulla Cave Temple to Sacred Royal Kandy**
  - **Drive:** `~2.5 hrs · 92 km`
  - **Key Stops:** `Dambulla Royal Cave Temple · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Optional Upgrade:** `Evening Kandyan drumming showcase before entering Sri Dalada Maligawa.`
  - **Narrative:** Admire Dambulla’s first-century painted rock caves before climbing into Kandy’s central hills for lakeside serenity and evening rituals at the Temple of the Sacred Tooth Relic.
- **Day 11 — Peradeniya Royal Gardens to Misty Nuwara Eliya Tea Hills**
  - **Drive:** `~2.5 – 3 hrs · 78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Working Ceylon Tea Factory`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Optional Upgrade:** `Fireside overnight inside a restored 19th-century tea-planter bungalow.`
  - **Narrative:** Stroll Peradeniya’s giant bamboo and orchid avenues before ascending through waterfall-draped tea valleys into cool Nuwara Eliya for a private single-estate tea tasting.
- **Day 12 — Scenic Highland Train to Ella & Nine Arch Bridge**
  - **Drive:** `Scenic Rail ~3 hrs (Nanu Oya → Ella); luggage transferred by private car`
  - **Key Stops:** `Nanu Oya Station · Cloud Forest Pass · Nine Arch Bridge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Reserved scenic rail seating arranged ahead of railway release.`
  - **Narrative:** Board Sri Lanka’s beloved highland railway across emerald tea slopes and cloud forests while your chauffeur carries your luggage smoothly to Ella Station. Visit Nine Arch Bridge as afternoon light turns amber.
- **Day 13 — Full Restorative Highland Day in Ella**
  - **Drive:** `~20 mins · Local touring`
  - **Key Stops:** `Little Adam’s Peak · Ella Gap · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Optional Upgrade:** `Private highland cooking class or optional dawn excursion to Horton Plains World’s End.`
  - **Narrative:** Enjoy an unscheduled day in cool mountain air — catch sunrise over Ella Gap from Little Adam’s Peak, wander leafy village lanes, and unwind overlooking misty valleys.
- **Day 14 — Ella Descent to Yala Wildlife Plains**
  - **Drive:** `~2.5 – 3 hrs · 98 km`
  - **Key Stops:** `Ravana Falls · Tissamaharama Wetlands · Yala Wilderness`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Optional Upgrade:** `Boutique tented bush-camp upgrade near Yala’s coastal dunes.`
  - **Narrative:** Descend from misty hill country onto the wild southeastern plains bordering Yala National Park, arriving early for a peaceful night before safari morning.
- **Day 15 — Dawn Private 4×4 Yala Leopard Safari & Drive to Galle Dutch Fort**
  - **Drive:** `~2.5 – 3 hrs · 150 km`
  - **Key Stops:** `Yala National Park · Southern Headlands · Galle Dutch Fort`
  - **Meals:** `Breakfast (Safari picnic box)`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Seamless Udawalawe / Yala Block 5 swap during September/October Block 1 conservation closure.`
  - **Narrative:** Track Yala’s coastal leopards, elephants, and sloth bears by private 4×4 jeep at first light, then glide west to 17th-century Galle Dutch Fort for twilight sea-wall walks.
- **Day 16 — Full Slow Coastal Day in Galle & Southern Coves**
  - **Drive:** `~20 – 30 mins · Local coastal touring`
  - **Key Stops:** `Galle Dutch Fort Ramparts · Lighthouse · Unawatuna / Thalpe Reef Beaches`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Optional Upgrade:** `Private architect-led Galle Fort walk or seasonal southern whale-watching cruise (Nov – Apr).`
  - **Narrative:** Linger in Galle’s serene cobbled alleys, bookshops, and palm-shaded southern coves — absorbing the quiet coastal rhythm of Sri Lanka’s southwest shore.
- **Day 17 — Southern Expressway to Contemporary Colombo**
  - **Drive:** `~2 hrs · 125 km`
  - **Key Stops:** `Gangaramaya Temple · Independence Square · Galle Face Green Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Optional Upgrade:** `Guided visit to Geoffrey Bawa’s Number 11 residence and celebratory farewell tasting menu in Colombo.`
  - **Narrative:** Glide smoothly into Sri Lanka’s vibrant oceanfront capital to explore colonial verandas, serene urban temples, and contemporary Sri Lankan gastronomy on your closing island evening.
- **Day 18 — Colombo Morning & Private Transfer to CMB Airport**
  - **Drive:** `~45 mins · 35 km` (via Colombo–Katunayake Expressway)
  - **Key Stops:** `Colombo Boutique Quarter · CMB International Airport`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Optional Upgrade:** `Curated morning Ceylon tea and handloom shopping stop at Barefoot or Paradise Road before departure.`
  - **Narrative:** Wake without hurry just forty-five minutes from Bandaranaike International Airport, closing eighteen extraordinary days from northern Jaffna to southern Galle with an effortless private departure transfer.

#### Included / Not Included
- **Included:** Private AC vehicle, fuel, expressway tolls & parking · Dedicated senior licensed English-speaking chauffeur-guide (accommodation & meals covered) · CMB airport meet & greet · Scenic train booking assistance · 17 nights accommodation with daily breakfast *(unless Chauffeur-Only)* · Daily bottled water · 24/7 Colombo WhatsApp desk · Zero forced shop detours guarantee.
- **Not Included:** Flights & Sri Lanka ETA visa · Lunches & dinners · Monument tickets, Wilpattu & Yala private 4×4 jeep safaris, Pigeon Island boat permit & Delft Island ferry (itemized transparently or pre-bundled on request) · Travel insurance & voluntary gratuities.

#### Indicative Private Price (`indicativePriceUSD`) — `[INDICATIVE PLACEHOLDER — VERIFY]`
- `chauffeur-only`: `$840 pp` · `3-star`: `$1,440 pp` · `4-star`: `$2,060 pp` · `5-star`: `$3,480 pp` *(per person, 2 sharing)*

---

## Verification & Handoff Summary (For Frontend Dev, SEO Specialist & QA Tester)
- **Canonical Slug Parity:** All 16 Sightseeing slugs match `docs/tour-packages-ui-spec.md` Section 1.2 H and `index.html` character-for-character.
- **Verified `destId` Parity:** Every `routeStops` token uses only verified IDs from `js/destinations.js` (`destinations.html#destination/<id>`).
- **Zero Raw Contact Brackets:** All WhatsApp/phone fallbacks hydrate cleanly via `window.SITE_CONFIG` with refined Online Desk copy.
- **Items Tagged for Owner Verification Prior to Launch:**
  - All `indicativePriceUSD` values across Packages 01–16 (`[INDICATIVE PLACEHOLDER — VERIFY]`).
  - Shared FAQ #2 deposit percentage, balance timeline, and cancellation policy (`[VERIFY / REAL INPUT NEEDED]`).
