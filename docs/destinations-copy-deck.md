# Ceylon Voyage Sri Lanka — Destinations Page (`destinations.html`) Complete Copy Deck

**Prepared by:** Copywriter  
**Date:** December 22, 2026  
**Project Folder:** `H:\web developments\travel agent`  
**Reference Inputs:** `docs/destinations-research.md`, `docs/homepage-copy-deck.md`, `js/destinations.js`, `js/site-config.js`, `destinations.html`  
**Audience:** Frontend Dev, UI/UX Designer, SEO Specialist, Image Editor, CEO  

---

## Brand Voice, Accuracy & Implementation Guardrails
- **Voice:** Quiet-luxury Sri Lankan local insider hospitality (matching `docs/homepage-copy-deck.md`) — warm, unhurried, sensory, and deeply knowledgeable.
- **Language Discipline:** Favor grounded specifics (*"fifth-century rock citadel"*, *"dusk temple drumming"*, *"reef-sheltered turquoise shallows"*, *"single-origin Ceylon tea"*). Avoid loud brochure clichés (*"paradise on earth"*, *"bucket-list"*, *"breathtaking gem"*, *"unforgettable once-in-a-lifetime"*, exclamation marks).
- **Headline Styling:** Words wrapped in `*italics*` inside H1/H2 headlines mark the Playfair Display italic accent phrase (`<em>...</em>`, styled in `--cv-gold-deep` on light surfaces or `--cv-gold-bright` on dark surfaces).
- **Factual Corrections Applied Throughout:**
  1. **Destination Count:** Updated everywhere from `23 destinations` → **`39 destinations`** across **`9 provinces`**.
  2. **UNESCO World Heritage Accuracy:** Sri Lanka has **8 official UNESCO World Heritage Sites** (6 Cultural + 2 Natural). Because the *Central Highlands of Sri Lanka* natural site encompasses three catalog locations (*Adam's Peak / Peak Wilderness*, *Horton Plains*, and *Knuckles Mountain Range*), **`10` of the 39 catalog entries** carry UNESCO World Heritage status (`adams-peak`, `anuradhapura`, `dambulla`, `galle`, `horton-plains`, `kandy`, `knuckles-range`, `polonnaruwa`, `sigiriya`, `sinharaja`). Frontend Dev must flip `unesco: false` → `unesco: true` on **`dambulla`**, **`horton-plains`**, **`kandy`**, and **`sigiriya`**.
  3. **JSON-LD Alignment:** Removed the unlinked "Mirissa" catalog claim from `CollectionPage` JSON-LD and aligned it to live catalog destinations (while naturally referencing Mirissa beside Weligama/Matara and Udawalawe beside Yala/Hambantota in pairing copy).
- **Contact & Editable Slot Policy:** Never render raw bracketed placeholders (`[+94 XX XXX XXXX]`, `[info@ceylonvoyage.com]`) in HTML. Bind all contact links, WhatsApp URLs, and credentials dynamically via `window.SITE_CONFIG` (`js/site-config.js`), falling back cleanly to `SITE_CONFIG.contact.responseSlaText` (`Colombo Desk · Mon–Sun (UTC+5:30)`) when empty. Any unverified operational claim is tagged `[VERIFY / REAL INPUT NEEDED]`.
- **Ethical Wildlife Framing:** Pinnawala is framed strictly as calm, observation-only riverbank viewing (zero elephant riding), with transparent guidance toward wild sanctuaries (Minneriya, Udawalawe, Wilpattu, Yala) for safari-focused travelers.

---

## 1. Corrected SEO Metadata, Open Graph, Twitter & JSON-LD

### HTML `<head>` Meta Copy
- **`<title>` (59 chars):**  
  `39 Sri Lanka Destinations & Travel Guide | Ceylon Voyage`
- **`<meta name="description">` (158 chars):**  
  `Explore 39 curated Sri Lanka destinations across 9 provinces — 8 UNESCO World Heritage Sites, tea hills, safari parks, and sunlit coasts, guided privately.`
- **`og:title`:**  
  `39 Sri Lanka Destinations | Ceylon Voyage Sri Lanka`
- **`og:description`:**  
  `From fifth-century rock citadels and misty tea estates to leopard trails and calm turquoise bays — explore 39 destinations across all 9 provinces of Sri Lanka.`
- **`twitter:title`:**  
  `39 Sri Lanka Destinations | Ceylon Voyage Sri Lanka`
- **`twitter:description`:**  
  `Explore 39 Sri Lanka destinations across 9 provinces — 8 UNESCO sites, misty highlands, wildlife parks, and dual-monsoon beaches.`

### Corrected `CollectionPage` JSON-LD Copy
```json
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "39 Sri Lanka Destinations | Ceylon Voyage Sri Lanka",
  "url": "https://kanchu12345.github.io/agent/destinations.html",
  "description": "A curated private-travel guide to 39 destinations across Sri Lanka's 9 provinces and 8 UNESCO World Heritage Sites — including Sigiriya, Kandy, Ella, Galle Fort, Nuwara Eliya, Trincomalee, Yala, and Wilpattu.",
  "numberOfItems": 39,
  "creator": {
    "@type": "Organization",
    "name": "Infinite Web Design",
    "url": "https://infiniteweb.dev/"
  }
}
```

---

## 2. Hero Section & Corrected Stats Strip

### Breadcrumb
`Home` / `Destinations`

### Hero Text Block
- **Eyebrow:** `39 CURATED DESTINATIONS · 9 PROVINCES`
- **H1:** `One Island, Many Worlds — *39 Places Worth Knowing*`
- **Subtitle:** `Few islands hold fifth-century rock citadels, misty Ceylon tea hills, wild leopard plains, and reef-sheltered bays within a single morning’s drive. Browse Sri Lanka at your own pace, then let our local planners weave your favorites into one seamless private route.`

### Corrected 3-Stat Frosted Pill
| Stat Value | Stat Label | Optional Tooltip / Aria Clarification |
| :---: | :--- | :--- |
| **`39`** | `Curated Destinations` | `39 iconic and off-the-beaten-path places across Sri Lanka` |
| **`8`** | `UNESCO Sites` | `8 official UNESCO World Heritage Sites spanning 10 places in this guide` |
| **`9`** | `Provinces` | `Every province of Sri Lanka, routed around dual-monsoon sunshine` |

### Optional Hero Anchor Micro-Bar
`How the Island Fits Together` · `Explore All 39 Places` · `Classic Route Pairings` · `Season Guide` · `Planning FAQs`

---

## 3. 6-Region Orientation Strip ("How Sri Lanka Fits Together")

- **Section Eyebrow:** `GEOGRAPHY AT A GLANCE`
- **Section H2:** `How Sri Lanka *Fits Together*`
- **Poetic Intro:** `Sri Lanka reads best in quiet chapters rather than rushed checklists. Start with the six natural touring regions below to see which corners align with your travel month and rhythm.`

### The 6 Touring Regions

| # | Region Title | Season Badge | Crisp 2-Line Description | Key Places Included | Action Label |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Colombo, Negombo & West Coast** | `Nov – Apr · Year-Round Gateway` | Soft landings minutes from Bandaranaike Airport — pair Negombo’s calm lagoon mornings with Colombo’s tropical-modernist heritage and golden resort bays. | `Katunayake · Negombo · Colombo · Beruwala · Bentota` | `Explore Region →` |
| **2** | **The Cultural Triangle** | `Year-Round · Driest Jan – Sep` | Sri Lanka’s ancient dry-zone heartland, where fifth-century rock palaces, gilded cave shrines, and monumental brick stupas meet wild elephant reservoirs. | `Sigiriya · Dambulla · Anuradhapura · Polonnaruwa · Minneriya` | `Explore Region →` |
| **3** | **Kandy & The Hill Country** | `Dec – Apr & Jul – Aug` | Emerald tea slopes, cool mountain mornings, royal lake temples, and cloud-forest escarpments linked by Asia’s most scenic highland railway. | `Kandy · Nuwara Eliya · Ella · Horton Plains · Knuckles · Adam's Peak · Kitulgala · Pinnawala` | `Explore Region →` |
| **4** | **The Deep South & Southwest Coast** | `Nov – Apr` | Seventeenth-century Dutch fort ramparts, reef-sheltered swimming coves, mellow surf bays, and coastal scrubland famed for wild leopards and flamingos. | `Hikkaduwa · Galle · Unawatuna · Weligama · Matara · Hambantota · Yala · Bundala` | `Explore Region →` |
| **5** | **The Sunlit East Coast** | `May – Sep` | When western waves rise in summer, Sri Lanka’s eastern arc turns glass-calm — offering powdery coral islands, shallow lagoons, and right-hand surf breaks. | `Trincomalee · Nilaveli · Pasikudah · Kalkudah · Batticaloa · Arugam Bay` | `Explore Region →` |
| **6** | **The Wild North & Rainforest Interior** | `Off-the-Beaten-Path` | For travelers seeking quiet roads: Jaffna’s palmyra islands and Kovils, Mannar’s ancient baobabs, uncrowded Wilpattu lakes, and primary Sinharaja rainforest. | `Jaffna · Mannar · Wilpattu · Kalpitiya · Puttalam · Ratnapura · Sinharaja` | `Explore Region →` |

---

## 4. Filter Bar, Search, Card Utility & Empty-State UI Copy

### Catalog Section Header
- **Eyebrow:** `COMPLETE ISLAND DIRECTORY`
- **H2:** `Find Your Corners *of Sri Lanka*`
- **Lead:** `Filter by landscape, travel season, or UNESCO heritage status — then save your favorites to My Trip so our Colombo planners can shape them into a logical driving loop.`

### Category Filter Pills *(Matches `js/destinations.js` Category Keys)*
- `All Destinations` (`39`) — `data-dest-filter="all"`
- `Culture & Heritage` (`11`) — `data-dest-filter="culture"`
- `Hill Country` (`3`) — `data-dest-filter="hills"`
- `Beaches & Coast` (`17`) — `data-dest-filter="beaches"`
- `Wildlife & Nature` (`8`) — `data-dest-filter="wildlife"`

> **UI/Frontend Tagging Note:** Preserve the primary `category` keys above for zero-regression compatibility, and optionally surface secondary tags so travelers browsing *Culture* also spot `Galle` and `Colombo`, and travelers browsing *Hill Country* also spot `Adam's Peak` and `Horton Plains`.

### Season Filter Pills
- `Any Month` *(default active)*
- `Nov – Apr (South & West)`
- `May – Sep (East & North)`
- `Year-Round`

### UNESCO Heritage Toggle Pill
- **Label:** `UNESCO World Heritage` (`10`)
- **Tooltip / Helper Note:** `Highlights all 10 destinations spanning Sri Lanka’s 8 official UNESCO World Heritage Sites.`

### Search Input Copy
- **Placeholder:** `Search by place, province, or mood (e.g., leopard, tea, surf, fort)...`
- **Accessible Label (`aria-label`):** `Search 39 Sri Lanka destinations`
- **Clear Search Button (`aria-label`):** `Clear destination search`

### Live Result Counter
- **Default:** `Showing 39 of 39 Destinations`
- **Filtered:** `Showing [X] of 39 Destinations`
- **Single Result:** `Showing 1 of 39 Destinations`

### Card & Modal Utility Labels
- **UNESCO Badge Text:** `UNESCO Heritage`
- **Wishlist Button (Default):** `Add to My Trip` *(Icon tooltip: `Save [Destination] to My Trip`)*
- **Wishlist Button (Active):** `Saved in My Trip ✓` *(Icon tooltip: `Remove [Destination] from My Trip`)*
- **Card Meta Row Labels:** `Drive from CMB` · `Best Months` · `Ideal Stay`
- **Card Pairing Micro-Line Prefix:** `Pairs well with:`
- **Card Action Link:** `Explore Destination →`
- **Modal Section Headings:** `Highlights` · `Local Insider Tip` · `Pairs Well With`
- **Modal Primary CTA:** `Add to My Trip` *(toggles to `Saved in My Trip ✓`)*
- **Modal Secondary CTA:** `Include in Custom Route` *(links to `index.html#trip-planner?dest=[id]` or `index.html#book-now?dest=[id]`)*
- **Modal WhatsApp Quick-Link Label:** `Ask About [Destination] on WhatsApp` *(uses `SITE_CONFIG.contact.whatsappNumber`; hides or routes cleanly to `#book-now` if unconfigured)*
- **Pre-Filled WhatsApp Message Template:**  
  `Hello Ceylon Voyage Sri Lanka, I would love to include [Destination Name] in a private Sri Lanka itinerary. Could you suggest the best route and season around it?`

### Empty-State UI Copy *(When Search + Filters Return 0 Results)*
- **Headline:** `No destinations match that exact combination.`
- **Body:** `Try clearing a season or category filter, or search by a broader region — and if you have a specific town or sanctuary in mind, our local team can still build it into your private route.`
- **Primary Button:** `Reset All Filters`
- **Secondary Link:** `Ask Our Planners Directly →`

---

## 5. Complete Copy Matrix for All 39 Destinations (`adams-peak` → `yala`)

> **Frontend Mapping Reference:** Every heading below uses the exact `id` from `js/destinations.js` in strict alphabetical order (`#01` through `#39`). Items marked **`★ UNESCO FIX`** currently have `unesco: false` in `js/destinations.js` and must be updated to `unesco: true`.

---

### 01. `adams-peak` — Adam's Peak *(Sri Pada)*
- **Category:** `culture` (`Culture & Heritage`) · *Secondary tag:* `Hill Country`
- **Region / Province:** `Hill Country · Sabaragamuwa / Central Border`
- **CMB Driving Time:** `4 – 4.5 hrs` *(to Nallathanniya base via Hatton)*
- **Best Months:** `Dec – May` *(Official lit pilgrimage season)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `UNESCO World Heritage` *(Central Highlands of Sri Lanka, 2010)*
- **Card Tagline (15 words):** `Ascend five thousand lantern-lit steps through cloud forest to greet dawn above Sri Lanka’s peaks.`
- **Modal Overview:** `Revered by Buddhists, Hindus, Christians, and Muslims alike, Sri Pada rises 2,243 metres above the misty slopes of Peak Wilderness Sanctuary. During the pilgrimage season, a ribbon of warm light winds up the mountainside overnight as travelers and locals climb quietly toward the sacred summit shrine. When first light breaks, the peak casts a crisp triangular shadow across the clouds below.`
- **Top 3 Authentic Highlights:**
  - Lantern-lit pre-dawn ascent of 5,500 stone steps to the 2,243m sacred summit shrine
  - Rare triangular summit shadow cast across low-lying valleys at sunrise
  - Views across Peak Wilderness cloud forest and the emerald Hatton tea valleys below
- **Insider Local Tip:** `Begin climbing from Nallathanniya around 2:00 AM on a weekday with a warm fleece, avoiding full-moon Poya nights when local pilgrimage trails are busiest.`
- **Pairs Well With:** `Kitulgala · Nuwara Eliya · Hatton · Ratnapura`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 02. `anuradhapura` — Anuradhapura
- **Category:** `culture` (`Culture & Heritage`)
- **Region / Province:** `Cultural Triangle · North Central Province`
- **CMB Driving Time:** `3.5 – 4 hrs`
- **Best Months:** `Jan – Sep` *(Driest May–Sep & Jan–Mar)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `UNESCO World Heritage` *(Sacred City of Anuradhapura, 1982)*
- **Card Tagline (14 words):** `Walk beneath colossal brick stupas and sacred fig boughs where Sri Lankan civilization began.`
- **Modal Overview:** `For over a millennium, Anuradhapura stood as Sri Lanka’s first royal capital and one of the great hydraulic cities of the ancient world. Today its whitewashed domes, carved moonstones, and lotus-filled stone reservoirs remain a living spiritual centre where pilgrims lay jasmine beneath the 2,300-year-old Jaya Sri Maha Bodhi tree. Exploring the leafy monastic ruins by morning bicycle or private car reveals the quiet grandeur of early island history.`
- **Top 3 Authentic Highlights:**
  - Jaya Sri Maha Bodhi — the world’s oldest historically documented planted tree (288 BCE)
  - Monumental brick stupas of Ruwanwelisaya, Jetavanaramaya, and Abhayagiri Monastery
  - Sunset climb up nearby Mihintale, celebrated as the birthplace of Sri Lankan Buddhism
- **Insider Local Tip:** `Carry clean socks alongside modest temple attire — ancient granite courtyards around the stupas absorb fierce midday heat after 10:00 AM.`
- **Pairs Well With:** `Wilpattu National Park · Sigiriya · Polonnaruwa · Mannar`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 03. `arugam-bay` — Arugam Bay
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `East Coast · Eastern Province`
- **CMB Driving Time:** `6.5 – 7.5 hrs` *(via E01 & Wellawaya)*
- **Best Months:** `May – Sep` *(Dry east season & prime surf)*
- **Ideal Stay:** `2–4 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Long right-hand Indian Ocean swells, mangrove lagoons, and barefoot east-coast mornings warmed by summer sun.`
- **Modal Overview:** `When southwestern shores turn breezy between May and September, Arugam Bay wakes into Sri Lanka’s most relaxed coastal outpost. Beyond its internationally prized right-hand point breaks, the bay opens onto quiet wildlife country — where dawn paddleboats glide through Pottuvil Lagoon past wild elephants and open-bill storks. Unhurried beach cafés and palm-shaded cabanas invite you to slow down for several sunlit days.`
- **Top 3 Authentic Highlights:**
  - Main Point, Whiskey Point, and Peanut Farm right-hand surf breaks for every skill level
  - Quiet dawn boat safari along Pottuvil Lagoon for wild elephants and mangrove birdlife
  - Half-day wildlife excursions into neighboring Kumana National Park’s bird-rich wetlands
- **Insider Local Tip:** `Even if you do not surf, schedule a 6:00 AM Pottuvil Lagoon canoe ride followed by a visit to Kudumbigala’s rocky forest monastery for sweeping coastal views.`
- **Pairs Well With:** `Ella · Yala National Park · Pasikudah`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 04. `batticaloa` — Batticaloa
- **Category:** `beaches` (`Beaches & Coast`) · *Secondary tag:* `Culture & Heritage`
- **Region / Province:** `East Coast · Eastern Province`
- **CMB Driving Time:** `6.5 – 7 hrs`
- **Best Months:** `May – Sep`
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (14 words):** `Lagoon islands linked by old bridges, Dutch ramparts, handloom ateliers, and quiet eastern beaches.`
- **Modal Overview:** `Spread across low-lying islands threaded together by scenic causeways, Batticaloa moves to a gentle, deeply authentic eastern Sri Lankan rhythm. Mornings begin along the deserted sweep of Kallady Beach before wandering the 17th-century Dutch Fort beside shimmering lagoon waters famed in local folklore for "singing fish." Its rich Tamil culinary heritage and handloom weaving workshops reward curious travelers stepping off the standard tourist loop.`
- **Top 3 Authentic Highlights:**
  - 17th-century Batticaloa Dutch Fort overlooking the tranquil lagoon and fishing boats
  - Sunrise walks on Kallady Beach and folklore of the musical "singing fish" near Kallady Bridge
  - Authentic eastern Tamil seafood curries, traditional handloom ateliers, and quiet lagoon causeways
- **Insider Local Tip:** `Pause at a traditional Kattankudy or Batticaloa handloom studio en route north to Pasikudah — the region’s cotton sarongs and table linens are woven by hand.`
- **Pairs Well With:** `Pasikudah · Kalkudah · Polonnaruwa`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 05. `bentota` — Bentota
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `Southwest Coast · Southern Province`
- **CMB Driving Time:** `1.5 – 2 hrs` *(via E01 Expressway)*
- **Best Months:** `Nov – Apr`
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Wide golden sands, calm mangrove rivers, and Geoffrey Bawa’s poetic tropical-modernist gardens near the sea.`
- **Modal Overview:** `Just ninety minutes down the Southern Expressway from Colombo Airport, Bentota offers an effortless transition between resort serenity and Sri Lankan design heritage. Broad, uncrowded beaches curve beside a glassy river lined with tangled mangroves, kingfishers, and water monitors. Inland, the tranquil estate gardens crafted by Sri Lanka’s celebrated architect Geoffrey Bawa and his brother Bevis turn a coastal stay into a quietly cultured retreat.`
- **Top 3 Authentic Highlights:**
  - Private guided visits to Geoffrey Bawa’s Lunuganga Country Estate and Bevis Bawa’s Brief Garden
  - Early-morning boat safari winding through Bentota River’s quiet mangrove tunnels
  - Broad golden shoreline ideal for calm winter swimming, paddling, and unhurried resort stays
- **Insider Local Tip:** `Reserve a garden tour and lunch on the terrace at Lunuganga Estate in advance — late afternoon light across Dedduwa Lake is extraordinary.`
- **Pairs Well With:** `Galle · Beruwala · Colombo`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 06. `beruwala` — Beruwala
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `Southwest Coast · Western Province`
- **CMB Driving Time:** `1.5 – 2 hrs` *(via E01 Expressway)*
- **Best Months:** `Nov – Apr`
- **Ideal Stay:** `1–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (14 words):** `Reef-sheltered Golden Mile waters, heritage Ayurveda sanctuaries, and Sri Lanka’s earliest Arab coastal history.`
- **Modal Overview:** `Set just north of Bentota, Beruwala pairs calm, reef-protected swimming coves with over a millennium of Indian Ocean maritime heritage. Its clifftop Masjid-ul-Abrar marks Sri Lanka’s oldest recorded Muslim settlement, while nearby Barberyn Island’s colonial lighthouse keeps watch across fishing catamarans. Today, Beruwala is especially prized by travelers seeking authentic physician-led Ayurveda wellness stays beside warm winter seas.`
- **Top 3 Authentic Highlights:**
  - Golden Mile reef-sheltered shoreline and authentic multi-day Ayurveda wellness retreats
  - Clifftop Masjid-ul-Abrar mosque, tracing Arab spice-trading roots back to the 10th century
  - Short boat crossing to Barberyn (Beruwala) Island Lighthouse and local gem-trading heritage
- **Insider Local Tip:** `Book a morning crossing to Barberyn Island before midday breezes pick up, then return for a slow beachfront lunch overlooking the protected reef.`
- **Pairs Well With:** `Bentota · Colombo · Hikkaduwa`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 07. `bundala` — Bundala National Park
- **Category:** `wildlife` (`Wildlife & Nature`)
- **Region / Province:** `Deep South · Southern Province`
- **CMB Driving Time:** `4.5 – 5 hrs` *(via E01 Expressway)*
- **Best Months:** `Sep – Mar` *(Peak migratory birds & flamingos)*
- **Ideal Stay:** `Half Day / 1 Night`
- **UNESCO Badge:** `None` *(Note: Officially a Ramsar Wetland & UNESCO Man and the Biosphere Reserve — distinct from Sri Lanka’s 8 UNESCO World Heritage Sites)*
- **Card Tagline (15 words):** `Quiet coastal lagoons, salt dunes, and flocks of migratory flamingos far from crowded safari tracks.`
- **Modal Overview:** `While nearby Yala draws crowds in pursuit of leopards, Bundala’s Ramsar-protected coastal wetlands offer an intimate, unhurried wilderness experience. Four shallow brackish lagoons weave between golden ocean dunes and dry scrub, welcoming over 190 resident and migratory bird species — including vibrant flocks of greater flamingos each winter. Along peaceful sandy tracks, private 4×4 jeeps regularly pass marsh crocodiles, wild elephants, and spotted deer with scarcely another vehicle in sight.`
- **Top 3 Authentic Highlights:**
  - Ramsar coastal wetland hosting 190+ bird species, including winter flocks of greater flamingos
  - Quiet, uncrowded 4×4 jeep tracks winding past salt pans, coastal dunes, and basking mugger crocodiles
  - Secluded shoreline serving as a nesting ground for all five visiting marine turtle species
- **Insider Local Tip:** `Bundala stays open when Yala Block 1 observes its annual September–October conservation rest, making it an ideal autumn safari pairing from the Deep South.`
- **Pairs Well With:** `Yala National Park · Hambantota · Ella`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 08. `colombo` — Colombo
- **Category:** `beaches` (`Beaches & Coast`) · *Secondary tag:* `City & Culture`
- **Region / Province:** `West Gateway · Western Province`
- **CMB Driving Time:** `45 – 60 mins` *(via E03 Expressway)*
- **Best Months:** `Year-Round` *(Driest Dec – Mar)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Colonial verandas, Geoffrey Bawa residences, spiced street flavors, and contemporary dining beside the Indian Ocean.`
- **Modal Overview:** `Far more than an airport transit stop, Colombo rewards a thoughtful twenty-four or forty-eight hours with an engaging blend of old-world Ceylon elegance and modern creative energy. Stroll past arched colonnades in Colombo Fort, step inside Geoffrey Bawa’s atmospheric Number 11 townhouse, and watch kites rise above Galle Face Green at sunset. From aromatic Pettah spice lanes to acclaimed contemporary Sri Lankan kitchens, the capital sets a vibrant tone for your journey.`
- **Top 3 Authentic Highlights:**
  - Geoffrey Bawa’s Number 11 residence, Gangaramaya Temple, and serene Seema Malaka lake pavilion
  - Guided Pettah spice-market walks, historic Dutch Hospital courtyard, and Galle Face sunset snacks
  - Contemporary Sri Lankan fine dining, single-origin Ceylon tea lounges, and indie design boutiques
- **Insider Local Tip:** `Save Colombo for your final night before flying home — you can shop calmly at curated local design boutiques like Barefoot or Paradise Road without carrying gifts across the island.`
- **Pairs Well With:** `Negombo · Bentota · Galle`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 09. `dambulla` — Dambulla *(★ UNESCO FIX: update `unesco: true`)*
- **Category:** `culture` (`Culture & Heritage`)
- **Region / Province:** `Cultural Triangle · Central Province`
- **CMB Driving Time:** `3 – 3.5 hrs`
- **Best Months:** `Year-Round` *(Driest Jan – Sep)*
- **Ideal Stay:** `1–2 Nights` *(or Half Day en route to Sigiriya/Kandy)*
- **UNESCO Badge:** `UNESCO World Heritage` *(Rangiri Dambulla Cave Temple, 1991 — ★ FIX from `false`)*
- **Card Tagline (15 words):** `Five candle-soft granite caves preserving two millennia of gilded Buddha statues and Kandyan rock murals.`
- **Modal Overview:** `Rising above the dry-zone plains of the Cultural Triangle, Dambulla’s Royal Cave Temple is the largest and best-preserved cave monastery complex in Sri Lanka. A gentle granite ascent leads into five cool sanctuary chambers adorned with 153 Buddha images and 2,100 square metres of richly pigmented murals painted across natural stone ceilings. Beyond the shrines, the bustling Dambulla wholesale produce market offers a vivid glimpse into everyday agricultural life.`
- **Top 3 Authentic Highlights:**
  - Five rock-cut sanctuary caves housing 153 Buddha statues and 2,100 m² of historic murals
  - Wide granite summit panoramas looking out toward Sigiriya across the northern plains
  - Vibrant morning walks through the Dambulla Dedicated Economic Centre, Sri Lanka’s largest produce market
- **Insider Local Tip:** `Climb Dambulla in late afternoon light around 4:00 PM — the stone path is cooler underfoot, tour buses have thinned, and golden light spills across the valley.`
- **Pairs Well With:** `Sigiriya · Minneriya National Park · Kandy`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 10. `ella` — Ella
- **Category:** `hills` (`Hill Country`)
- **Region / Province:** `Hill Country · Uva Province`
- **CMB Driving Time:** `5.5 – 6.5 hrs` *(or Scenic Train from Kandy / Nanu Oya)*
- **Best Months:** `Jan – Apr & Jul – Aug` *(Cool, clear mornings)*
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (14 words):** `Misty emerald valleys, a historic stone railway viaduct, and unhurried ridge walks above clouds.`
- **Modal Overview:** `Perched high where Sri Lanka’s central highlands drop abruptly toward the southern plains, Ella is the island’s favorite mountain sanctuary for slow mornings and easy ridge walks. Watch the iconic blue highland train glide across the colonial Nine Arch Bridge framed by jungle canopy, climb Little Adam’s Peak at first light, and linger over freshly brewed Uva tea looking out through Ella Gap. Despite its charm, a short drive into surrounding tea estates quickly restores total quiet.`
- **Top 3 Authentic Highlights:**
  - Historic Nine Arch Bridge stone viaduct framed by dense jungle and passing blue highland trains
  - Gentle sunrise ascent of Little Adam’s Peak and deeper ridge trek up Ella Rock
  - Artisanal Halpewatte tea factory tastings, Ravana Falls, and panoramic hillside café culture
- **Insider Local Tip:** `Ask your chauffeur-guide to drop you at Nanu Oya Station for the 3-hour scenic train leg into Ella while your luggage travels smoothly ahead by private car.`
- **Pairs Well With:** `Nuwara Eliya · Horton Plains · Yala National Park`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 11. `galle` — Galle
- **Category:** `beaches` (`Beaches & Coast`) · *Secondary tag:* `Culture & Heritage`
- **Region / Province:** `South Coast · Southern Province`
- **CMB Driving Time:** `2 – 2.5 hrs` *(via E01 Expressway)*
- **Best Months:** `Nov – Apr`
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `UNESCO World Heritage` *(Old Town of Galle and its Fortifications, 1988)*
- **Card Tagline (15 words):** `Coral-stone Dutch ramparts, shuttered courtyard mansions, and golden sunset strolls beside the Indian Ocean lighthouse.`
- **Modal Overview:** `Built first by the Portuguese and fortified in coral and granite by the Dutch in the 17th century, Galle Fort is Sri Lanka’s most atmospheric living heritage town. Inside its sea-battered walls, narrow cobbled lanes reveal arched verandas, independent jewelers, contemporary bookshops, and serene boutique mansions tucked behind tall wooden doors. At dusk, locals and travelers gather along Flag Rock and the white Galle Lighthouse as ocean waves crash against the bastions below.`
- **Top 3 Authentic Highlights:**
  - Sunset walk along the UNESCO-listed Dutch Fort ramparts from Flag Rock to Galle Lighthouse
  - Cobblestone Pedlar and Church Streets lined with heritage courtyard villas, galleries, and craft boutiques
  - 1755 Dutch Reformed Church, Maritime Archaeology Museum, and acclaimed candlelit fort dining
- **Insider Local Tip:** `Stay at least one night inside the fort walls so you can wander the cobbled lanes at 7:30 AM before day-trippers arrive and shop shutters lift.`
- **Pairs Well With:** `Unawatuna · Bentota · Weligama`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 12. `hambantota` — Hambantota
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `Deep South · Southern Province`
- **CMB Driving Time:** `3.5 – 4 hrs` *(via E01 Expressway)*
- **Best Months:** `Nov – Apr` *(Dry zone; warm year-round)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Sunlit salt lagoons, sweeping southern dunes, and a seamless expressway gateway to Sri Lanka’s safaris.`
- **Modal Overview:** `Set along Sri Lanka’s arid, breeze-swept deep south, Hambantota offers wide horizons where shimmering salt pans meet open Indian Ocean swells. Linked directly to Colombo Airport by the Southern Expressway, it serves as a calm, well-positioned coastal base for travelers combining oceanfront resort relaxation or golf with wildlife drives. Within easy reach lie the flamingo wetlands of Bundala, the leopard tracks of Yala, and the open elephant plains of Udawalawe.`
- **Top 3 Authentic Highlights:**
  - Geometric Maha Lewaya salt pans, historic 1803 Martello Tower, and coastal championship golf
  - Direct expressway access linking Bundala, Yala, and Udawalawe national parks in one base
  - Quiet side excursions to Mirijjawila Dry Zone Botanic Gardens and Madunagala natural hot springs
- **Insider Local Tip:** `Pause along the Maha Lewaya salt pans near sunset — mirrored pink water and grazing shorebirds make one of the south’s quietest photographic stops.`
- **Pairs Well With:** `Bundala National Park · Yala National Park · Matara · Udawalawe (nearby)`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 13. `hikkaduwa` — Hikkaduwa
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `South Coast · Southern Province`
- **CMB Driving Time:** `2 – 2.25 hrs` *(via E01 Expressway)*
- **Best Months:** `Nov – Apr`
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (14 words):** `Shallow coral gardens, wild sea turtles gliding close to shore, and mellow reef swells.`
- **Modal Overview:** `One of Sri Lanka’s original coastal surf towns, Hikkaduwa blends easy oceanfront energy with rich nearshore marine life. On calm winter mornings, wild green sea turtles cruise effortlessly into the shallows at Turtle Beach, while reef breaks further down the bay draw beginner and intermediate surfers. Just inland, quiet lagoon excursions and Ambalangoda’s traditional devil-mask carving workshops add a memorable layer of southern folk craft.`
- **Top 3 Authentic Highlights:**
  - Respectful shoreline encounters watching wild green sea turtles graze in shallow winter water
  - Hikkaduwa Marine National Park coral sanctuary and accessible reef surf breaks
  - Nearby Seenigama Devale island shrine and traditional Ambalangoda hand-carved wooden mask studios
- **Insider Local Tip:** `Visit Turtle Beach early around 7:30 AM and always observe sea turtles calmly without touching or hand-feeding them — mornings offer the clearest water.`
- **Pairs Well With:** `Galle · Bentota · Unawatuna`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 14. `horton-plains` — Horton Plains *(★ UNESCO FIX: update `unesco: true`)*
- **Category:** `wildlife` (`Wildlife & Nature`) · *Secondary tag:* `Hill Country`
- **Region / Province:** `Hill Country · Central Province`
- **CMB Driving Time:** `5.5 – 6 hrs` *(Best visited from Nuwara Eliya or Ella)*
- **Best Months:** `Jan – Apr & Jul – Aug` *(Clear dawn visibility)*
- **Ideal Stay:** `Half Day / 1 Day`
- **UNESCO Badge:** `UNESCO World Heritage` *(Central Highlands of Sri Lanka, 2010 — ★ FIX from `false`)*
- **Card Tagline (15 words):** `A high-altitude cloud-forest plateau ending suddenly at World’s End — an 880-metre sheer mountain escarpment.`
- **Modal Overview:** `Standing more than 2,100 metres above sea level, Horton Plains feels altogether unlike tropical lowland Sri Lanka — a crisp, windswept plateau of montane tussock grass, mossy dwarf trees, and glacial-clear streams. A gentle 9.5-kilometre circular footpath leads past grazing endemic sambar deer to World’s End, where the highland shelf drops sheerly toward tea estates and distant southern plains far below. The return loop winds past the 20-metre cascade of Baker’s Falls beneath singing highland birds.`
- **Top 3 Authentic Highlights:**
  - Scenic 9.5 km circular plateau trail to World’s End, a sheer 880m cliff escarpment
  - Cascading 20m Baker’s Falls tucked inside mossy UNESCO cloud forest and montane grasslands
  - Dawn sightings of endemic Sri Lankan sambar deer, purple-faced langurs, and highland whistling thrushes
- **Insider Local Tip:** `Enter the park gate by 6:30 AM with a picnic breakfast from your hotel — mist usually rises over the World’s End precipice between 9:30 and 10:00 AM.`
- **Pairs Well With:** `Nuwara Eliya · Ella · Adam's Peak`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 15. `jaffna` — Jaffna and Northern Sri Lanka
- **Category:** `culture` (`Culture & Heritage`)
- **Region / Province:** `The Wild North · Northern Province`
- **CMB Driving Time:** `7 – 8.5 hrs` *(or domestic flight / Scenic Yal Devi train)*
- **Best Months:** `Jan – Sep` *(Driest Feb – Sep; Nallur Festival in Aug)*
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Ochre Dravidian kovils, palmyra-lined island causeways, coral forts, and Sri Lanka’s boldest northern Tamil kitchens.`
- **Modal Overview:** `At the northernmost tip of the island, Jaffna reveals a distinct, sun-drenched cultural world shaped by centuries of Tamil heritage, palmyra groves, and shallow turquoise straits. Listen to temple bells echo across Nallur Kandaswamy Kovil at dusk, walk the star-shaped limestone bastions of Jaffna Fort, and cross by ferry to remote Delft Island where wild ponies roam coral-stone lanes. In the evening, gather around fiery Jaffna crab curry, fragrant kool seafood broth, and sweet palmyra jaggery.`
- **Top 3 Authentic Highlights:**
  - Golden gopuram and atmospheric dusk pooja rituals at Nallur Kandaswamy Kovil and Jaffna Dutch Fort
  - Causeway and ferry voyage to windswept Delft Island (wild ponies, ancient baobab, coral walls) or Nainativu
  - Celebrated northern Tamil gastronomy: signature Jaffna crab curry, odiyal kool, and palmyra delicacies
- **Insider Local Tip:** `Break the scenic journey north with an overnight stay in Anuradhapura or Wilpattu — or pair Jaffna effortlessly with Trincomalee across the sunlit summer months.`
- **Pairs Well With:** `Mannar · Anuradhapura · Trincomalee`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 16. `kalkudah` — Kalkudah
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `East Coast · Eastern Province`
- **CMB Driving Time:** `6 – 6.5 hrs`
- **Best Months:** `May – Sep`
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (14 words):** `A whisper-quiet sweep of pale-gold east-coast sand shaded by palms, miles from resort crowds.`
- **Modal Overview:** `Curving gently just south of better-known Pasikudah Bay, Kalkudah is the east coast at its most unhurried and restorative. Broad, pale-gold sands stretch for kilometres beside warm, translucent water where fishing boats slip out at sunrise and boutique beachfront hideaways sit quietly beneath coconut canopies. It is an effortless sanctuary for couples and slow travelers wanting pure Indian Ocean calm within easy day-trip distance of ancient Polonnaruwa.`
- **Top 3 Authentic Highlights:**
  - Miles of uncrowded pale-gold shoreline fringed by quiet coconut groves and boutique villas
  - Warm, clear morning ocean swims and peaceful country-lane cycling between fishing villages
  - Easy 90-minute cultural half-day excursions to UNESCO Polonnaruwa or Batticaloa Lagoon
- **Insider Local Tip:** `Choose Kalkudah if you crave barefoot privacy and low-key luxury villas; stroll or cycle 10 minutes north whenever you want Pasikudah’s waist-deep lagoon calm.`
- **Pairs Well With:** `Pasikudah · Batticaloa · Polonnaruwa`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 17. `kalpitiya` — Kalpitiya
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `Northwest Coast · North Western Province`
- **CMB Driving Time:** `3 – 3.5 hrs`
- **Best Months:** `May – Oct` *(Kitesurf winds)* · `Nov – Apr` *(Calm dolphin & reef seas)*
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Wind-swept kitesurfing lagoons, offshore pods of spinner dolphins, and untouched sandbar islands along northwestern shores.`
- **Modal Overview:** `Jutting narrowly between the Indian Ocean and a vast sheltered lagoon, the Kalpitiya Peninsula feels wonderfully raw and untamed. From May through October, steady thermal winds turn Kalpitiya and Kappalady Lagoons into one of Asia’s premier flat-water kitesurfing arenas, while calm November-to-April mornings bring offshore boat excursions among hundreds of leaping spinner dolphins. Intimate eco-lodges tucked among sandy dunes pair seamlessly with nearby Wilpattu leopard safaris.`
- **Top 3 Authentic Highlights:**
  - World-class flat-water kitesurfing across Kalpitiya and Kappalady Lagoons (May–Oct & Dec–Feb)
  - Dawn boat expeditions spotting large pods of wild spinner dolphins and seasonal sperm whales
  - Snorkeling at Bar Reef Marine Sanctuary and visiting the 17th-century Kalpitiya Dutch Fort
- **Insider Local Tip:** `Pair two sunlit nights in Kalpitiya with two nights at Wilpattu National Park — the drive between lagoon dunes and leopard forest takes barely ninety minutes.`
- **Pairs Well With:** `Wilpattu National Park · Puttalam · Negombo`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 18. `kandy` — Kandy *(★ UNESCO FIX: update `unesco: true`)*
- **Category:** `culture` (`Culture & Heritage`)
- **Region / Province:** `Hill Capital · Central Province`
- **CMB Driving Time:** `3 – 3.5 hrs`
- **Best Months:** `Dec – Apr & Jul – Aug` *(Esala Perahera pageant in Jul/Aug)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `UNESCO World Heritage` *(Sacred City of Kandy, 1988 — ★ FIX from `false`)*
- **Card Tagline (15 words):** `Sri Lanka’s last royal hill capital, wrapped around a misty lake and dusk temple drums.`
- **Modal Overview:** `Cradled in a lush amphitheatre of forested hills, Kandy was the final stronghold of Sri Lanka’s Sinhalese kings and remains the living heart of island art, music, and devotion. At dusk, rhythmic Thevava drumming and lotus incense fill the lakeside Temple of the Sacred Tooth Relic as white-clad worshippers gather quietly in the courtyard. Beyond the historic centre, Peradeniya’s royal palm avenues and tranquil Udawattakele forest trails invite an unhurried pace before ascending into tea country.`
- **Top 3 Authentic Highlights:**
  - Temple of the Sacred Tooth Relic (*Sri Dalada Maligawa*) during atmospheric dusk *Thevava* drumming
  - Peradeniya Royal Botanical Gardens — 147 acres of royal palms, orchids, and giant Javan fig trees
  - Morning walk through Udawattakele Forest Sanctuary, Kandy Lake circuit, and traditional Kandyan dance
- **Insider Local Tip:** `Time your Temple of the Sacred Tooth Relic visit for the 6:30 PM evening ceremony, then dine at a quiet hillside heritage bungalow overlooking the lit valley.`
- **Pairs Well With:** `Pinnawala · Knuckles Mountain Range · Nuwara Eliya · Dambulla`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 19. `katunayake` — Katunayake
- **Category:** `culture` (`Culture & Heritage`) · *Secondary tag:* `Airport Gateway`
- **Region / Province:** `West Gateway · Western Province`
- **CMB Driving Time:** `0 – 15 mins` *(Home to Bandaranaike International Airport, CMB)*
- **Best Months:** `Year-Round`
- **Ideal Stay:** `Transit / 1 Night`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Sri Lanka’s seamless international welcome — private airport pickups minutes from Negombo Lagoon and expressways.`
- **Modal Overview:** `Home to Bandaranaike International Airport (CMB), Katunayake is where almost every private Sri Lanka journey quietly begins and concludes. Stepping out of arrivals to find your dedicated chauffeur-guide waiting with chilled water and a cool AC vehicle removes all long-haul travel friction. With immediate access to the E03 Airport Expressway and Negombo’s breezy oceanfront just twenty minutes away, you can rest easily on arrival night or head straight inland.`
- **Top 3 Authentic Highlights:**
  - Direct, flight-tracked chauffeur meet-and-greet right outside Bandaranaike International Airport (CMB)
  - Fast 20-minute transfer to Negombo Lagoon resorts or 45-minute expressway run into Colombo
  - Stress-free launchpad for private airport transfers heading directly to Sigiriya, Kandy, or Galle
- **Insider Local Tip:** `If your international flight touches down after 8:00 PM, unwind for one calm night near Katunayake or Negombo Lagoon before starting your scenic inland drive rested at sunrise.`
- **Pairs Well With:** `Negombo · Colombo · Sigiriya · Galle`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 20. `kitulgala` — Kitulgala
- **Category:** `wildlife` (`Wildlife & Nature`)
- **Region / Province:** `Rainforest Foothills · Sabaragamuwa Province`
- **CMB Driving Time:** `2 – 2.5 hrs`
- **Best Months:** `Jan – Apr & Jul – Aug` *(Rafting runs year-round; clearest Jan–Apr)*
- **Ideal Stay:** `1–2 Nights` *(or Active En-Route Stop)*
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Emerald rainforest gorges, lively Kelani River rapids, endemic birding trails, and classic cinema heritage.`
- **Modal Overview:** `Tucked along a forested bend of the Kelani River between Colombo and the tea highlands, Kitulgala is Sri Lanka’s spirited outdoor playground. Mornings bring exhilaration on Grade 2–3 white-water rapids or natural rock-pool canyoning beneath mossy waterfalls, while quiet afternoons across the river in Makandawa Forest Reserve reward birdwatchers with chestnut-backed owlets and hanging parrots. Cinephiles still trace the quiet riverbanks where David Lean filmed *The Bridge on the River Kwai* in 1957.`
- **Top 3 Authentic Highlights:**
  - Guided Grade 2–3 white-water rafting and waterfall canyoning along the forested Kelani River
  - Dawn birding walks in Makandawa Forest Reserve and treks to prehistoric Belilena Cave
  - Historic riverbank filming location of the 1957 Oscar-winning classic *The Bridge on the River Kwai*
- **Insider Local Tip:** `Kitulgala makes a rewarding active half-day break on the scenic drive from Colombo or Bentota up to Hatton and Nuwara Eliya — pack quick-dry swimwear in your daypack.`
- **Pairs Well With:** `Adam's Peak · Nuwara Eliya · Kandy`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 21. `knuckles-range` — Knuckles Mountain Range
- **Category:** `hills` (`Hill Country`) · *Secondary tag:* `Wildlife & Nature`
- **Region / Province:** `Hill Country · Central Province`
- **CMB Driving Time:** `4 – 4.5 hrs` *(~1.5 hrs northeast of Kandy)*
- **Best Months:** `Jan – Apr & Jul – Sep`
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `UNESCO World Heritage` *(Central Highlands of Sri Lanka, 2010)*
- **Card Tagline (15 words):** `Cloud-wrapped wilderness ridges, terraced highland villages, and rare montane trails quietly rising above Kandy.`
- **Modal Overview:** `Named Dumbara Kanduvetiya — the "mist-laden mountains" — the Knuckles Range unfolds just ninety minutes northeast of Kandy yet feels worlds removed from modern bustle. Thirty-four rugged peaks shelter five distinct climatic zones, protecting endemic dwarf lizards, highland orchids, and crystal-clear forest cascades. Walking with a local naturalist past terraced rice paddies toward remote villages like Meemure or Pitawala Pathana’s cliff edge offers Sri Lanka’s purest mountain solitude.`
- **Top 3 Authentic Highlights:**
  - Naturalist-guided ridge treks to Mini World’s End, Pitawala Pathana grasslands, and Sera Ella Falls
  - Remote Kandyan terraced rice-paddy villages such as Meemure and Bambarella with local home-cooked lunches
  - Extraordinary UNESCO biodiversity — endemic lizards, rare montane birds, and quiet cloud-forest streams
- **Insider Local Tip:** `Wear comfortable trail shoes with ankle socks (leech socks are provided by your local guide in damper months) and opt for an eco-lodge on the range’s edge for unhurried dawn views.`
- **Pairs Well With:** `Kandy · Sigiriya · Dambulla`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 22. `mannar` — Mannar
- **Category:** `culture` (`Culture & Heritage`) · *Secondary tag:* `Wildlife & Nature`
- **Region / Province:** `The Wild North · Northern Province`
- **CMB Driving Time:** `5 – 6 hrs`
- **Best Months:** `Jan – Mar & Jul – Sep` *(Migratory bird peak Nov – Mar)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Centuries-old Arab baobab trees, wind-sculpted ocean sandbars, and flamingo wetlands linked by a northern causeway.`
- **Modal Overview:** `Joined to Sri Lanka’s northwest mainland by a narrow road across shimmering shallows, Mannar Island holds an evocative, windswept beauty unlike anywhere else on the island. Ancient baobab trees planted centuries ago by Arab traders stand beside quiet fishing lanes, wild donkeys roam freely near the 16th-century fort, and the sandbars of Adam’s Bridge stretch like stepping-stones toward India. Between November and March, Vankalai Sanctuary comes alive with thousands of migratory shorebirds and flamingos.`
- **Top 3 Authentic Highlights:**
  - 700-year-old Pallimunai Baobab Tree and atmospheric 16th-century Portuguese-Dutch Mannar Fort
  - Wind-sculpted sandbars of Talaimannar Pier and Adam’s Bridge Marine National Park
  - Winter birdwatching across Vankalai Sanctuary and Urumalai lagoons teeming with flamingos and wild donkeys
- **Insider Local Tip:** `Time your drive out to Talaimannar Pier for late afternoon — the low golden sun over the Palk Strait sandbars feels wonderfully remote and cinematic.`
- **Pairs Well With:** `Wilpattu National Park · Jaffna · Anuradhapura`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 23. `matara` — Matara
- **Category:** `beaches` (`Beaches & Coast`) · *Secondary tag:* `Culture & Heritage`
- **Region / Province:** `South Coast · Southern Province`
- **CMB Driving Time:** `2.5 – 3 hrs` *(via E01 Expressway)*
- **Best Months:** `Nov – Apr`
- **Ideal Stay:** `Half Day / 1 Night`
- **UNESCO Badge:** `None`
- **Card Tagline (14 words):** `Star-shaped Dutch ramparts, Sri Lanka’s southernmost lighthouse, reef-sheltered snorkeling, and spirited southern kitchens.`
- **Modal Overview:** `Rooted in the ancient southern kingdom of Ruhuna and shaped later by Dutch coastal engineers, Matara brings lively local character to the southern shore. Explore the unique six-pointed Star Fort built in 1763, cross the breezy footbridge to Paravi Duwa island shrine, and stand beneath the tall white tower of Dondra Head Lighthouse at Sri Lanka’s southernmost point. Just west of town, Polhena’s reef-calm bay offers gentle snorkeling beside sea turtles, with Mirissa’s whale-watching harbor only twenty minutes away.`
- **Top 3 Authentic Highlights:**
  - Unique 1763 six-pointed Dutch Star Fort and the ocean-footbridge shrine of Paravi Duwa Temple
  - Dondra Head Lighthouse (1889) — Sri Lanka’s tallest lighthouse guarding the island’s southern tip
  - Calm reef-protected snorkeling at Polhena Beach and authentic southern *ambul thiyal* (sour fish curry)
- **Insider Local Tip:** `Pair a morning visit to Dondra Head Lighthouse and Star Fort with a slow beachfront afternoon in neighboring Weligama or Mirissa.`
- **Pairs Well With:** `Weligama · Galle · Hambantota · Mirissa (15 mins west)`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 24. `minneriya` — Minneriya National Park and Wildlife
- **Category:** `wildlife` (`Wildlife & Nature`)
- **Region / Province:** `Cultural Triangle · North Central Province`
- **CMB Driving Time:** `3.5 – 4 hrs`
- **Best Months:** `May – Oct` *(Peak "Elephant Gathering" Jul – Oct)*
- **Ideal Stay:** `Half Day / 1 Day`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Witness hundreds of wild Asian elephants gather peacefully along an ancient third-century royal reservoir.`
- **Modal Overview:** `Built by King Mahasen in the third century, the vast Minneriya Tank recedes gently each dry season to reveal fresh green grassland along its water’s edge. Between May and October, that fertile shoreline hosts "The Gathering" — the largest seasonal congregation of wild Asian elephants on earth, with herds of 150 to 300 elephants socializing, bathing, and grazing in golden afternoon light. Set just thirty minutes from Sigiriya, Minneriya blends effortlessly into any Cultural Triangle stay.`
- **Top 3 Authentic Highlights:**
  - "The Gathering" — up to 200–300 wild Asian elephants congregating along Minneriya Tank’s grassy shore
  - Private afternoon 4×4 jeep safaris timed for calm golden-hour herd sightings and spotted deer
  - Abundant wetland birdlife — painted storks, spot-billed pelicans, and white-bellied sea eagles
- **Insider Local Tip:** `Wild herds shift naturally between Minneriya, Kaudulla, and Hurulu Eco Park depending on water levels — our trackers confirm which park holds the largest herds that exact morning.`
- **Pairs Well With:** `Sigiriya · Polonnaruwa · Dambulla`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 25. `negombo` — Negombo
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `West Gateway · Western Province`
- **CMB Driving Time:** `20 – 30 mins`
- **Best Months:** `Nov – Apr` *(Year-round arrival & departure hub)*
- **Ideal Stay:** `1 Night` *(Arrival or Departure)*
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Breezy lagoon sunsets, traditional outrigger sails, and relaxed coastal stays twenty minutes from the airport.`
- **Modal Overview:** `Just twenty minutes north of Bandaranaike International Airport, Negombo offers the kindest possible welcome after an overnight flight. Wake gently to watch hand-hewn *oruwa* outrigger catamarans glide back toward shore, wander the colorful dawn *Lellama* fish market, or drift by boat through the tranquil mangrove channels of Muthurajawela Wetlands and the 17th-century Dutch Canal. Its boutique lagoon lodges and beachfront retreats let you decompress before heading inland to the Cultural Triangle.`
- **Top 3 Authentic Highlights:**
  - Lively dawn *Lellama* fish market and traditional outrigger catamarans (*oruwa*) along the shore
  - Quiet morning boat cruise through Muthurajawela Wetlands and the historic 17th-century Dutch Canal
  - Relaxed oceanfront and lagoon-side stays just 20 minutes from CMB Airport for effortless arrival recovery
- **Insider Local Tip:** `Skip rushing into Colombo traffic on arrival day — spend your first night beside Negombo Lagoon, enjoy fresh lagoon prawns, and depart refreshed toward Sigiriya at 8:00 AM.`
- **Pairs Well With:** `Katunayake · Colombo · Kalpitiya · Sigiriya`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 26. `nilaveli` — Nilaveli
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `East Coast · Eastern Province`
- **CMB Driving Time:** `5.5 – 6 hrs`
- **Best Months:** `May – Sep`
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Powdery pale-gold sands and clear turquoise shallows looking straight across to Pigeon Island’s coral reefs.`
- **Modal Overview:** `Stretching peacefully north of Trincomalee, Nilaveli is one of Sri Lanka’s most serene summer shorelines. From May through September, the Indian Ocean settles into translucent turquoise calm, inviting early-morning swims and barefoot walks along kilometres of uncrowded sand. Just ten minutes offshore by boat, Pigeon Island Marine National Park protects vibrant coral gardens where hawksbill turtles and shy blacktip reef sharks glide through sunlit water.`
- **Top 3 Authentic Highlights:**
  - Ten-minute boat crossing to Pigeon Island Marine National Park for live-coral reef snorkeling
  - Wide, powdery pale-gold shoreline with calm shallow waters ideal for sunrise walks and swimming
  - Relaxed side excursions to the seven Kanniya geothermal hot wells and secluded Red Rock cove
- **Insider Local Tip:** `Take the first boat out to Pigeon Island at 8:30 AM for glass-clear reef visibility and fewer swimmers — bring reef-safe sunscreen and water shoes for coral stretches.`
- **Pairs Well With:** `Trincomalee · Sigiriya · Polonnaruwa`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 27. `nuwara-eliya` — Nuwara Eliya
- **Category:** `hills` (`Hill Country`)
- **Region / Province:** `Hill Country · Central Province`
- **CMB Driving Time:** `5 – 5.5 hrs`
- **Best Months:** `Jan – Apr & Jul – Aug` *(Cool 12–22°C year-round)*
- **Ideal Stay:** `2 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Crisp mountain air, heritage tea-planter bungalows, manicured emerald estates, and timeless single-origin Ceylon tea tastings.`
- **Modal Overview:** `Sitting nearly 1,900 metres above sea level amid rolling carpets of manicured tea bushes, Nuwara Eliya preserves the unhurried charm of a classic highland retreat. Fireplaces flicker inside century-old colonial planter bungalows, afternoon rain clears to reveal glistening waterfalls, and working estates like Pedro and Damro invite you from plucked green leaf to fragrant golden cup. Just outside town, Nanu Oya Station serves as the picturesque boarding point for the celebrated highland train to Ella.`
- **Top 3 Authentic Highlights:**
  - Working high-grown Ceylon tea estates (Pedro, Damro/Labookellie) with private leaf-to-cup tastings
  - Heritage colonial planter bungalows, classic High Tea at Grand Hotel, Victoria Park, and Gregory Lake
  - Scenic Nanu Oya Station departure for the iconic blue highland train journey into Ella
- **Insider Local Tip:** `Pack a light wool sweater or scarf for evenings — temperatures routinely dip to 12°C after sunset, making fireside tea-bungalow dinners a highland pleasure.`
- **Pairs Well With:** `Horton Plains · Ella · Kandy · Kitulgala`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 28. `pasikudah` — Pasikudah
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `East Coast · Eastern Province`
- **CMB Driving Time:** `6 – 6.5 hrs`
- **Best Months:** `May – Sep`
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `One of the world’s longest shallow reef-protected bays — waist-deep, glass-calm turquoise water every summer morning.`
- **Modal Overview:** `Protected by an outer coral reef that softens the Indian Ocean into a gentle turquoise pool, Pasikudah Bay lets swimmers wade out hundreds of metres through warm, waist-deep water. Between May and September, it stands unmatched for young families, honeymooners, and anyone seeking refined beachfront tranquility without rough surf. Better still, medieval Polonnaruwa lies only ninety minutes inland, making a blend of UNESCO heritage and summer beach rest remarkably easy.`
- **Top 3 Authentic Highlights:**
  - Glass-calm, shallow reef-protected turquoise bay ideal for unhurried swimming and young families
  - Refined beachfront boutique resorts lined beneath quiet eastern sunrise skies
  - Effortless 90-minute cultural excursion to UNESCO-listed medieval Polonnaruwa
- **Insider Local Tip:** `Wake once at 5:45 AM to watch the sun rise straight out of the Bay of Bengal while the lagoon surface mirrors the sky like glass.`
- **Pairs Well With:** `Kalkudah · Batticaloa · Polonnaruwa · Sigiriya`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 29. `pinnawala` — Pinnawala
- **Category:** `wildlife` (`Wildlife & Nature`)
- **Region / Province:** `Colombo–Kandy Corridor · Sabaragamuwa Province`
- **CMB Driving Time:** `2 – 2.5 hrs`
- **Best Months:** `Year-Round` *(Driest Dec – Apr)*
- **Ideal Stay:** `Half Day Stop` *(en route between Colombo/Negombo and Kandy)*
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Quiet riverbank observation of Asian elephant herds bathing along the boulder-strewn Maha Oya en route to Kandy.`
- **Modal Overview:** `Set amid lush coconut hills along the scenic corridor between Colombo and Kandy, Pinnawala is best experienced quietly from the shady riverbanks of the Maha Oya as elephant herds walk down twice daily to bathe and cool off. At Ceylon Voyage, every Pinnawala visit is strictly observation-only — we never support elephant riding or intrusive contact. For travelers prioritizing purely wild, free-roaming herds in natural habitat, we gladly route you instead to Minneriya, Udawalawe, or Wilpattu.`
- **Top 3 Authentic Highlights:**
  - Calm, observation-only riverbank viewing of Asian elephant herds bathing in the Maha Oya River (no riding)
  - Local eco-paper workshops crafting artisanal notebooks and stationery from recycled elephant-dung fiber
  - Verdant Kegalle countryside break dividing the drive between Colombo Airport and Kandy
- **Insider Local Tip:** `If you prefer seeing wild elephants roaming freely in open national parks, let your planner swap Pinnawala for an afternoon jeep safari in Minneriya or Udawalawe.`
- **Pairs Well With:** `Kandy · Colombo · Negombo`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 30. `polonnaruwa` — Polonnaruwa
- **Category:** `culture` (`Culture & Heritage`)
- **Region / Province:** `Cultural Triangle · North Central Province`
- **CMB Driving Time:** `4.5 – 5 hrs`
- **Best Months:** `May – Sep & Jan – Mar` *(Dry zone; year-round cultural stop)*
- **Ideal Stay:** `1 Night` *(or Full Day from Sigiriya)*
- **UNESCO Badge:** `UNESCO World Heritage` *(Ancient City of Polonnaruwa, 1982)*
- **Card Tagline (15 words):** `Cycle leafy avenues between 12th-century palace ruins, stone lotus baths, and Gal Vihara’s serene granite Buddhas.`
- **Modal Overview:** `Sri Lanka’s thriving 11th- and 12th-century medieval capital offers a compact, beautifully preserved archaeological park shaded by flowering trees and bordered by the vast Parakrama Samudra reservoir. Its crowning masterpiece is Gal Vihara, where four sublime Buddha sculptures emerge with quiet grace from a single seamless granite cliff face. Exploring the Quadrangle, Vatadage, and royal bathing pools by bicycle in the cool morning light is one of the Cultural Triangle’s most rewarding days.`
- **Top 3 Authentic Highlights:**
  - Gal Vihara — four serene 12th-century Buddha sculptures carved from a single sheer granite rock face
  - Shaded cycling loop connecting the Sacred Quadrangle, circular Vatadage, and King Parakramabahu’s Palace
  - Golden-hour views across the vast 12th-century Parakrama Samudra ("Sea of Parakrama") reservoir
- **Insider Local Tip:** `Explore the archaeological park by bicycle with a licensed site guide between 7:30 and 11:00 AM, then pair the afternoon with an elephant safari in nearby Minneriya.`
- **Pairs Well With:** `Sigiriya · Minneriya National Park · Pasikudah · Kalkudah`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 31. `puttalam` — Puttalam
- **Category:** `culture` (`Culture & Heritage`) · *Secondary tag:* `Coast & Nature`
- **Region / Province:** `Northwest Coast · North Western Province`
- **CMB Driving Time:** `2.5 – 3 hrs`
- **Best Months:** `May – Oct & Jan – Mar`
- **Ideal Stay:** `Half Day / 1 Night` *(Transit Base)*
- **UNESCO Badge:** `None`
- **Card Tagline (14 words):** `Rose-tinted coastal salt pans, wide lagoon horizons, and the historic crossroads linking Kalpitiya and Wilpattu.`
- **Modal Overview:** `Stretching beside one of Sri Lanka’s largest coastal lagoons, Puttalam blends centuries-old solar salt harvesting with maritime legends tracing back to Prince Vijaya’s ancient landing at Tambapanni. Late-afternoon light turns the geometric salt flats pale rose and white as lagoon fishing skiffs return to quiet jetties. For private travelers exploring the untamed northwest, Puttalam is the natural bridge between Kalpitiya’s kitesurfing sandbars and Wilpattu’s wild forest gates.`
- **Top 3 Authentic Highlights:**
  - Expansive Puttalam Lagoon and traditional coastal salt pans glowing softly in late-afternoon light
  - Historic maritime heritage tied to Sri Lanka’s earliest Tambapanni coastal chronicles
  - Practical northwest crossroads seamlessly linking Kalpitiya Peninsula with Wilpattu National Park
- **Insider Local Tip:** `Ask your chauffeur-guide to pause beside the Palavi salt pans in late afternoon while transferring between Negombo, Kalpitiya, and Wilpattu.`
- **Pairs Well With:** `Kalpitiya · Wilpattu National Park · Negombo`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 32. `ratnapura` — Ratnapura
- **Category:** `culture` (`Culture & Heritage`)
- **Region / Province:** `Gem & Rainforest Valley · Sabaragamuwa Province`
- **CMB Driving Time:** `2.5 – 3 hrs`
- **Best Months:** `Dec – Apr` *(Wet-zone valley; heaviest rains May–Oct)*
- **Ideal Stay:** `1 Day / 1 Night`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Sri Lanka’s storied City of Gems — artisanal sapphire valleys, historic shrines, and lush rainforest gateways.`
- **Modal Overview:** `Nestled in a misty, emerald river basin ringed by forested hills, Ratnapura has supplied the world with prized cornflower-blue Ceylon sapphires, rubies, and cat’s-eyes for over two millennia. Visit traditional small-scale gem pits and quiet lapidary workshops strictly on your own terms — with zero sales pressure — alongside the revered Maha Saman Devalaya shrine and the National Museum’s prehistoric exhibits. Just beyond the valley lie the cascades of Bopath Ella and the primary canopy of Sinharaja.`
- **Top 3 Authentic Highlights:**
  - Educational visits to traditional small-scale gem pits and ethical Ceylon sapphire lapidary workshops
  - Historic Maha Saman Devalaya temple complex and the Ratnapura National Museum’s gemology & fossil galleries
  - Scenic inland gateway to leaf-shaped Bopath Ella Falls, Sinharaja Rainforest, and the southern Adam’s Peak trail
- **Insider Local Tip:** `True to Ceylon Voyage’s zero-pressure policy, we only arrange educational gem-pit or museum visits on request — never commission-driven showrooms.`
- **Pairs Well With:** `Sinharaja Forest Reserve · Adam's Peak · Udawalawe (nearby)`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 33. `sigiriya` — Sigiriya *(★ UNESCO FIX: update `unesco: true`)*
- **Category:** `culture` (`Culture & Heritage`)
- **Region / Province:** `Cultural Triangle · Central Province`
- **CMB Driving Time:** `3.5 – 4 hrs`
- **Best Months:** `Year-Round` *(Driest Jan – Sep; climb early)*
- **Ideal Stay:** `2 Nights` *(Ideal Cultural Triangle base)*
- **UNESCO Badge:** `UNESCO World Heritage` *(Ancient City of Sigiriya, 1982 — ★ FIX from `false`)*
- **Card Tagline (15 words):** `A fifth-century sky citadel rising two hundred metres above hydraulic royal gardens and emerald jungle.`
- **Modal Overview:** `Rising sheer and dramatic from the central forest plains, King Kashyapa’s fifth-century Lion Rock fortress is Sri Lanka’s most iconic architectural triumph. Before you climb past delicate celestial frescoes, the polished Mirror Wall, and monumental carved lion paws to the palace ruins at the summit, wander the symmetrical water gardens whose ancient fountains still flow after monsoon rains. Basing yourself in Sigiriya for two nights also opens effortless access to Pidurangala Rock, Polonnaruwa, and Minneriya’s wild elephants.`
- **Top 3 Authentic Highlights:**
  - 5th-century Lion Rock sky citadel (200m) with royal hydraulic water gardens, frescoes, and Mirror Wall
  - Tranquil dawn climb up neighboring Pidurangala Rock framing the iconic silhouette of Sigiriya
  - Authentic village cycling, quiet lake crossing, and wood-fired Sri Lankan rice-and-curry lunch
- **Insider Local Tip:** `Climb Sigiriya at opening time (around 6:45–7:00 AM) for cool breezes and quiet steps, then hike neighboring Pidurangala at sunset for the classic silhouette view.`
- **Pairs Well With:** `Dambulla · Minneriya National Park · Polonnaruwa`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 34. `sinharaja` — Sinharaja Forest Reserve
- **Category:** `wildlife` (`Wildlife & Nature`)
- **Region / Province:** `Rainforest Interior · Sabaragamuwa / Southern Border`
- **CMB Driving Time:** `3.5 – 4 hrs` *(via Kudawa or Deniyaya)*
- **Best Months:** `Jan – Apr & Aug – Sep` *(Brief afternoon showers keep it lush year-round)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `UNESCO World Heritage` *(Sinharaja Forest Reserve, 1988)*
- **Card Tagline (14 words):** `Sri Lanka’s last primary lowland rainforest — towering canopies alive with rare endemic bird flocks.`
- **Modal Overview:** `Step beneath Sinharaja’s cathedral-like dipterocarp canopy and the island slows to the rhythm of cicadas, clear mountain streams, and rustling purple-faced leaf monkeys. As Sri Lanka’s last viable expanse of ancient primary rainforest, this UNESCO Biosphere Reserve shelters over ninety-five percent of the island’s endemic bird species — famously traveling together in vibrant mixed-species feeding flocks. Guided on foot by a skilled local naturalist, Sinharaja pairs deeply with a South Coast or Galle stay.`
- **Top 3 Authentic Highlights:**
  - Naturalist-led forest walks spotting mixed-species bird flocks, including the vivid Sri Lanka Blue Magpie
  - Towering primary dipterocarp canopies, endemic purple-faced langurs, and hidden jungle waterfalls
  - Intimate tea-edge rainforest eco-lodges accessed via peaceful Kudawa or Deniyaya trails
- **Insider Local Tip:** `Plan your guided walk for 6:30 AM when endemic bird flocks are most active and afternoon rainforest showers have not yet rolled across the canopy.`
- **Pairs Well With:** `Galle · Bentota · Ratnapura · Yala National Park`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 35. `trincomalee` — Trincomalee
- **Category:** `beaches` (`Beaches & Coast`) · *Secondary tag:* `Culture & Heritage`
- **Region / Province:** `East Coast · Eastern Province`
- **CMB Driving Time:** `5.5 – 6 hrs`
- **Best Months:** `May – Sep` *(Whale season Mar – Aug)*
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `A deep natural harbour crowned by clifftop shrines, grazing deer, reef islands, and summer whales.`
- **Modal Overview:** `Anchored by one of the world’s finest natural deep-water harbours, Trincomalee blends living Hindu coastal heritage with sun-drenched eastern bays. Above Fort Frederick — where wild spotted deer graze peacefully beneath banyan trees — the vibrant Thirukoneswaram Kovil crowns sheer Swami Rock high over turquoise ocean swells. Between May and September, offshore waters welcome migrating blue and sperm whales while relaxed Uppuveli and nearby Nilaveli offer golden summer swimming.`
- **Top 3 Authentic Highlights:**
  - Clifftop Thirukoneswaram Kovil perched on Swami Rock above historic Fort Frederick and its spotted deer
  - Seasonal offshore boat excursions spotting blue and sperm whales (March–August)
  - Laid-back Uppuveli beachfront dining, maritime history, and easy access to Nilaveli and Pigeon Island
- **Insider Local Tip:** `Visit Thirukoneswaram Kovil in late afternoon for cool sea breezes and temple chants, then dine barefoot along Uppuveli’s quiet sandy stretch.`
- **Pairs Well With:** `Nilaveli · Sigiriya · Anuradhapura · Jaffna`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 36. `unawatuna` — Unawatuna
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `South Coast · Southern Province`
- **CMB Driving Time:** `2 – 2.5 hrs` *(via E01; 15 mins from Galle Fort)*
- **Best Months:** `Nov – Apr`
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (14 words):** `A reef-sheltered turquoise horseshoe bay tucked beneath leafy Rumassala hills, minutes from Galle Fort.`
- **Modal Overview:** `Curving gently beneath the forested headland of Rumassala just fifteen minutes south of Galle Fort, Unawatuna balances easy beach pleasure with effortless heritage access. An offshore reef keeps the crescent bay sheltered and inviting for winter swimming, paddleboarding, and shipwreck scuba diving, while short jungle paths climb past the white Japanese Peace Pagoda down to tucked-away Jungle Beach. By evening, warm lanterns glow along quiet beachfront restaurants serving fresh line-caught seafood.`
- **Top 3 Authentic Highlights:**
  - Reef-sheltered turquoise horseshoe bay ideal for safe swimming, paddleboarding, and reef diving
  - Leafy Rumassala Hill footpath leading to hidden Jungle Beach cove and the white Japanese Peace Pagoda
  - Fifteen-minute private transfer to Galle Dutch Fort for sunset rampart walks and boutique shopping
- **Insider Local Tip:** `Head to the Japanese Peace Pagoda just before sunset for sweeping views back across Galle Harbour, then finish with dinner in quiet nearby Dalawella or Thalpe.`
- **Pairs Well With:** `Galle · Weligama · Hikkaduwa`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 37. `weligama` — Weligama
- **Category:** `beaches` (`Beaches & Coast`)
- **Region / Province:** `South Coast · Southern Province`
- **CMB Driving Time:** `2.5 – 3 hrs` *(via E01 Expressway)*
- **Best Months:** `Nov – Apr`
- **Ideal Stay:** `2–3 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Gentle sandy surf swells, private Taprobane Island offshore, artisan cafés, and classic southern coastal charm.`
- **Modal Overview:** `Named "Sandy Village," Weligama sweeps around a wide, forgiving southern bay famed as Sri Lanka’s friendliest wave for first-time and improver surfers. Just offshore stands iconic Taprobane Island — an octagonal neo-Palladian villa perched on its own palm-shaded islet — while the surrounding town pairs historic stilt-fishing and delicate pillow-lace traditions with stylish coffee roasters and boutique villas. Mirissa’s seasonal blue-whale harbor lies barely ten minutes east.`
- **Top 3 Authentic Highlights:**
  - Long, mellow sandy beach break — Sri Lanka’s premier bay for beginner and improver surf lessons
  - Views of private Taprobane Island offshore, traditional stilt-fishing coast, and artisan lace craft
  - Vibrant specialty coffee culture and 10-minute access to Mirissa’s seasonal blue-whale boat departures
- **Insider Local Tip:** `Schedule beginner surf sessions between 7:00 and 9:30 AM before onshore breezes build, leaving afternoons free for nearby Mirissa coves or Galle Fort.`
- **Pairs Well With:** `Galle · Unawatuna · Matara · Mirissa (10 mins east)`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 38. `wilpattu` — Wilpattu National Park
- **Category:** `wildlife` (`Wildlife & Nature`)
- **Region / Province:** `Northwest Wild · North Western / North Central Border`
- **CMB Driving Time:** `3.5 – 4 hrs` *(to Hunuwilagama main gate)*
- **Best Months:** `Feb – Oct` *(Peak leopard & sloth bear sightings May – Sep)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Sri Lanka’s largest, quietest wilderness — shaded forest trails opening onto sand-rimmed lakes and elusive leopards.`
- **Modal Overview:** `Covering more than 1,300 square kilometres of untamed monsoon forest, Wilpattu is Sri Lanka’s oldest and largest national park — yet sees a fraction of the jeep traffic found in the south. Its defining feature is its network of nearly sixty natural sand-rimmed lakes (*willus*), where spotted deer, mugger crocodiles, and elusive Sri Lankan leopards emerge quietly from dense canopy to drink. Staying at an atmospheric tented safari camp near the border pairs effortlessly with Anuradhapura or Kalpitiya.`
- **Top 3 Authentic Highlights:**
  - Serene natural sand-rimmed rainwater lakes (*willus*) framed by shaded, untouched dry-zone woodland
  - Uncrowded private 4×4 jeep safaris with strong Sri Lankan leopard and sloth bear sightings
  - Intimate glamping safari camps just 45 minutes from UNESCO Anuradhapura’s sacred ruins
- **Insider Local Tip:** `Book a full-day or consecutive dawn-and-dusk private safari with a senior naturalist — Wilpattu’s vast quiet tracks reward patience far more than quick two-hour loops.`
- **Pairs Well With:** `Anuradhapura · Kalpitiya · Mannar`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

### 39. `yala` — Yala National Park
- **Category:** `wildlife` (`Wildlife & Nature`)
- **Region / Province:** `Wildlife South-East · Southern / Uva Border`
- **CMB Driving Time:** `4.5 – 5.5 hrs` *(via E01 to Tissamaharama)*
- **Best Months:** `Feb – Jul` *(Block 1 typically closes Sep–Oct for conservation; Block 5 & Bundala remain open)*
- **Ideal Stay:** `1–2 Nights`
- **UNESCO Badge:** `None`
- **Card Tagline (15 words):** `Granite outcrops, coastal dunes, and dry-zone bushland holding one of earth’s highest wild leopard densities.`
- **Modal Overview:** `Where dry monsoon scrubland tumbles straight onto wind-swept Indian Ocean dunes, Yala National Park delivers Sri Lanka’s most dramatic wildlife theatre. Private dawn 4×4 game drives wind past weathered granite boulders, brackish lagoons, and gnarled palu trees in search of the island’s apex predator — the Sri Lankan leopard — alongside wild elephants, shaggy sloth bears, mugger crocodiles, and vibrant painted storks. Stylish tented safari lodges bordering the park turn dusk into lantern-lit jungle quiet.`
- **Top 3 Authentic Highlights:**
  - Among the highest wild leopard densities on earth across coastal forest, granite outcrops, and lagoons
  - Private dawn and late-afternoon 4×4 safaris spotting Asian elephants, sloth bears, and rich birdlife
  - Atmospheric tented safari lodges and serene wild beaches where jungle tracks meet the Indian Ocean
- **Insider Local Tip:** `Ask us to enter via the quieter Katagamuwa or Galge (Block 5) gates during peak winter months — or swap seamlessly to nearby Udawalawe and Bundala during Yala Block 1’s September–October rest.`
- **Pairs Well With:** `Ella · Bundala National Park · Weligama · Galle · Udawalawe (nearby)`
- **Modal CTAs:** `Add to My Trip` | `Include in Custom Route`

---

## 6. Classic Route Pairings & Dual-Monsoon Quick Reference

### A. Classic Route Pairings ("How Destinations Connect Naturally")
- **Section Eyebrow:** `PROVEN PRIVATE LOOPS`
- **Section H2:** `Classic Sri Lanka *Route Pairings*`
- **Lead:** `Not sure how to stitch your favorite places together without spending every afternoon in the car? These four logical island loops follow smooth roads and seasonal sunshine — every stop can be tailored around your pace.`

#### Route Pairing 1 — The First-Timer’s Classic Loop
- **Badge:** `10 DAYS · NOV – APR (BEST ALL-ROUND)`
- **Route Flow:** `Negombo → Sigiriya & Dambulla → Kandy → Nuwara Eliya → Ella → Yala → Galle`
- **Copy:** `Sri Lanka’s quintessential journey in one graceful clockwise arc — ancient rock fortresses, royal lake temples, misty tea estates, the Kandy–Ella train, dawn leopard tracking, and sunset ramparts in Galle Fort.`
- **Pace Note:** `Avg. drive: 2.5–3.5 hrs on travel days · Private AC vehicle`
- **CTA:** `Explore 10-Day Classic Route →` *(links to `index.html#tours`)*

#### Route Pairing 2 — Sunlit East Coast & Ancient Kingdoms
- **Badge:** `9 DAYS · MAY – SEP (SUMMER SUNSHINE)`
- **Route Flow:** `Sigiriya → Minneriya → Polonnaruwa → Trincomalee / Nilaveli or Pasikudah → Kandy`
- **Copy:** `Built specifically for Northern Hemisphere summer holidays — combine UNESCO ruins and Minneriya’s wild Elephant Gathering with glass-calm coral waters along Sri Lanka’s dry, sunlit eastern bays.`
- **Pace Note:** `Dry skies & calm seas May–Sep · Optional Arugam Bay surf extension`
- **CTA:** `Explore East Coast Routes →` *(links to `index.html#tours`)*

#### Route Pairing 3 — Wild Sri Lanka & Cloud-Forest Trail
- **Badge:** `8 DAYS · FEB – SEP (NATURE & SAFARI)`
- **Route Flow:** `Wilpattu → Minneriya → Knuckles Range → Sinharaja Rainforest → Yala or Bundala`
- **Copy:** `Designed for wildlife lovers and photographers seeking quieter tracks — pair Wilpattu’s sand-rimmed leopard lakes and misty UNESCO cloud forests with primary lowland rainforest and coastal wetlands.`
- **Pace Note:** `Private 4×4 jeeps & local naturalists · Zero rushed checklists`
- **CTA:** `Explore Wildlife Routes →` *(links to `index.html#tours`)*

#### Route Pairing 4 — Slow South Coast & Heritage (or The Uncharted North)
- **Badge:** `7 DAYS · NOV – APR (COAST & CULTURE)`
- **Route Flow:** `Bentota → Galle Fort → Unawatuna → Weligama → Sinharaja or Yala`
- **Copy:** `Minimal driving, maximum atmosphere — move effortlessly from Geoffrey Bawa’s coastal gardens and Galle’s Dutch ramparts to reef-sheltered coves, mellow surf breaks, and a choice of rainforest or safari.`
- **Northern Alternative Micro-Note:** *Returning to Sri Lanka? Ask about our 9-day Uncharted North Odyssey linking `Kalpitiya → Wilpattu → Mannar → Jaffna → Trincomalee`.*
- **CTA:** `Tailor This Route →` *(links to `index.html#trip-planner`)*

---

### B. Dual-Monsoon Quick Reference ("Best Time by Region")
- **Section Eyebrow:** `365-DAY SUNSHINE CALENDAR`
- **Section H2:** `Dual-Monsoon *Quick Reference*`
- **Lead:** `Two alternating monsoons mean Sri Lanka always has a sunny coast. Match your travel window to the dry half of the island below.`
- **Reassurance Callout:** `Traveling across two seasons? Our Colombo planners time every drive so you greet dry mornings in the hills and calm seas on the right coast.`

| Travel Window | Sunniest Regions | Highlight Destinations | Seasonal Insider Note |
| :--- | :--- | :--- | :--- |
| **Nov – Apr** *(Southwest Dry Season)* | `South & West Coasts · Hill Country · Cultural Triangle` | `Galle · Bentota · Unawatuna · Weligama · Nuwara Eliya · Ella · Adam's Peak · Sinharaja · Yala` | Calm winter swimming seas across the south and west, clear highland dawn trails, and seasonal blue-whale sightings near Mirissa/Weligama. |
| **May – Sep** *(East & North Dry Season)* | `East Coast · Cultural Triangle · Wild North` | `Trincomalee · Nilaveli · Pasikudah · Kalkudah · Batticaloa · Arugam Bay · Jaffna · Minneriya · Wilpattu · Kalpitiya` | Glass-calm eastern bays, Pigeon Island snorkeling, prime Arugam Bay surf, Kalpitiya kitesurf winds, and Minneriya’s Elephant Gathering. |
| **Jul – Aug** *(Highland & Festival Peak)* | `East Coast · Cultural Triangle · Kandy & Ella` | `Kandy · Ella · Sigiriya · Polonnaruwa · Minneriya · Trincomalee · Pasikudah` | Crisp summer mornings in the tea hills, peak wild elephant congregations, and Kandy’s iconic Esala Perahera pageant (July/August). |
| **Oct** *(Lush Shoulder Season)* | `Cultural Triangle · Flexible Hills · Quiet Boutiques` | `Sigiriya · Dambulla · Polonnaruwa · Kandy · Bundala · Udawalawe` | Inter-monsoon afternoon showers turn waterfalls and rice terraces vivid green — enjoy uncrowded temples and boutique-stay value with flexible morning starts. |

---

## 7. Six Destinations-Specific FAQs & Tailor-Made CTA Banner

### A. 6 Destinations-Specific FAQs (Accordion Copy)
- **Section Eyebrow:** `ROUTE & DESTINATION QUESTIONS`
- **Section H2:** `Planning Your *Sri Lanka Stops*`
- **Side Link:** `Need personal advice on your dates? Ask our planners →`

**01. How many destinations can we comfortably visit in 7, 10, or 14 days?**  
Less rushing makes Sri Lanka far more memorable. In **7 days**, choose **3 to 4 main bases** (for example, Sigiriya, Kandy, Ella, and Galle). In **10 days**, **5 to 6 stops** lets you blend heritage, tea country, one wildlife park, and 2–3 beach nights without living out of your suitcase. With **14 days**, you can add slower two- or three-night pauses — or venture north toward Wilpattu, Mannar, or the sunlit East Coast.

**02. How long are the drives between Sri Lanka’s major regions?**  
Distances look compact on a map, yet mountain bends and rural roads average **35–45 km/h** while expressways (Colombo Airport to Galle, Bentota, or Hambantota) move quickly. Expect roughly **3.5–4 hours** from CMB Airport to Sigiriya, **2.5–3 hours** from Sigiriya to Kandy, **2–2.5 hours** from CMB to Galle, and **5.5–6.5 hours** to the East Coast. We design routes so most travel days stay within a relaxed **2.5 to 4 hours**, broken up by scenic tea or waterfall stops.

**03. Should we choose the South Coast or the East Coast for our travel month?**  
Let the monsoons decide — it is the single smartest decision in Sri Lanka planning. From **November through April**, head to the **South & West Coasts** (Bentota, Galle, Unawatuna, Weligama, and nearby Mirissa) for calm, swimmable turquoise seas. From **May through September**, choose the **East Coast** (Trincomalee, Nilaveli, Pasikudah, Kalkudah, or Arugam Bay), when eastern waters are crystal-clear and flat while southern waves grow rough.

**04. Yala, Wilpattu, Minneriya, or Bundala — which national park suits us best?**  
Each park delivers a distinct wildlife mood. Choose **Yala** for high leopard density and dramatic coastal scrubland (note that Block 1 typically rests in September/October, when Block 5, Bundala, and nearby Udawalawe remain open). Choose **Wilpattu** for uncrowded forest tracks, natural *willu* lakes, leopards, and sloth bears. Choose **Minneriya** (May–October) for "The Gathering" of 200+ wild Asian elephants beside an ancient reservoir. Choose **Bundala** (September–March) for peaceful Ramsar lagoons, flamingos, and coastal birdlife.

**05. Are off-the-beaten-path places like Jaffna, Mannar, or the Knuckles Range easy to visit privately?**  
Yes — having a dedicated private AC vehicle and experienced local chauffeur-guide makes Sri Lanka’s quieter corners genuinely effortless. Knuckles sits just ninety minutes northeast of Kandy for guided ridge treks, while Wilpattu, Mannar, and Jaffna connect naturally along smooth northern roads or via scenic rail/domestic flight links. We arrange vetted local boutique lodges, naturalist trackers, and island ferries in advance so remote stops feel just as seamless as classic ones.

**06. Can we combine the Cultural Triangle, the Kandy–Ella train, and beaches in one loop?**  
Absolutely — it is our most requested first-time route. Start in **Sigiriya and Dambulla** for ancient UNESCO heritage, move south through **Kandy** into **Nuwara Eliya**, board the scenic highland train from Nanu Oya into **Ella** (while your chauffeur drives your luggage directly to Ella Station), and finish with a safari and sunlit days on whichever coast matches your travel month.

---

### B. Tailor-Made CTA Banner Copy
- **Eyebrow:** `CAN’T NARROW DOWN YOUR LIST?`
- **H2:** `Pick Three Favorite Places — *We’ll Stitch the Rest Together*`
- **Body Copy:** `Share the destinations that caught your eye, your travel month, and your preferred pace. Our Colombo planners will reply with a logical, private day-by-day route matched to seasonal sunshine — with your own licensed chauffeur-guide, transparent pricing, zero forced shop detours, and no deposit required to plan.`
- **Primary CTA Button:** `Design My Custom Route →` *(links to `index.html#trip-planner`)*
- **Secondary CTA Button:** `Message Our Colombo Desk` *(dynamically wired to `SITE_CONFIG.contact.whatsappNumber` when populated; falls back gracefully to `index.html#book-now` if empty)*
- **Risk-Reversal Microcopy (below buttons):**
  - *Dynamic default (always safe live):* `100% private AC vehicle · Zero forced shop detours · No deposit to plan ·` `{SITE_CONFIG.contact.responseSlaText}`
  - *Optional SLA enhancement once confirmed:* `Free custom itinerary within 2 hours` `[VERIFY / REAL INPUT NEEDED — confirm 2-hour SLA with business owner before activating]`

---

## 8. Shared Shell Alignment & Handoff Checklist

### Header, Mobile Drawer & Footer Alignment (`destinations.html`)
- Replace the legacy 10-link header and hardcoded `[+94 XX XXX XXXX]` / `[info@ceylonvoyage.com]` placeholders in `destinations.html` with the upgraded quiet-luxury 6-link header (`Destinations`, `Things to Do`, `Tours ▾`, `Tailor-Made`, `Best Time`, `About`), `USD ▾` switcher, `My Trip` shortlist drawer, `Plan Your Trip` CTA, and `SITE_CONFIG`-bound contact slots defined in `docs/homepage-copy-deck.md`.
- Load `js/site-config.js` before `js/main.js` and `js/destinations.js` so all contact links, WhatsApp pre-fills, and credentials resolve cleanly from one source of truth.

### Cross-Team Action & Verification Checklist

| # | Item | Owner | Status / Tag |
| :---: | :--- | :--- | :--- |
| **1** | Flip `unesco: false` → `unesco: true` on `dambulla`, `horton-plains`, `kandy`, `sigiriya` in `js/destinations.js` (giving 10 UNESCO catalog entries spanning 8 official UNESCO World Heritage Sites). | Frontend Dev | **Required Fix** |
| **2** | Update `<title>`, `<meta name="description">`, OG/Twitter tags, and `CollectionPage` JSON-LD from `23` → `39` destinations and align JSON-LD place names. | Frontend Dev / SEO | **Required Fix** |
| **3** | Replace all legacy bracketed placeholders (`[+94 XX XXX XXXX]`, `[info@ceylonvoyage.com]`, `[Your Street Address...]`) with `SITE_CONFIG` bindings. | Frontend Dev | **Required Fix** |
| **4** | Source dedicated photos for the 14 destinations missing unique SLTDA images (`nilaveli` through `yala` — currently reusing mismatched photos such as `dest-kandy.webp` for `ratnapura` and `dest-yala.webp` for `pinnawala`/`wilpattu`). | Image Editor | **Flagged Visual Gap** |
| **5** | Confirm real contact phone/WhatsApp, email, office address, SLTDA license number in `js/site-config.js`, and verify whether a "<2 hours" custom-route response SLA can be guaranteed live. | Business Owner | `[VERIFY / REAL INPUT NEEDED]` |
