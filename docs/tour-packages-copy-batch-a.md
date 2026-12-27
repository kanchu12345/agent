# Ceylon Voyage Sri Lanka — Tour Packages Copy Deck · Batch A (30 Packages)

**Prepared by:** Copywriter  
**Date:** December 22, 2026  
**Project Folder:** `H:\web developments\travel agent`  
**Upstream Specs Referenced:** `docs/tour-packages-ui-spec.md` & `docs/homepage-copy-deck.md`  
**Scope:** 30 Canonical Packages — Colombo Day Tours (4), Kandy Day Tours (5), Honeymoon Tours (2), Budget Tours (6), Ramayana & Cultural Tours (6), East Coast Tours (4), Beach & Wildlife Tours (3)  
**Audience:** Frontend Dev (`js/tours-data.js`), SEO Specialist, QA Tester, CEO  

---

## 0. Editorial Standards, `SITE_CONFIG` Rules & Category Hub Copy

### Brand Voice & Compliance Guardrails
- **Tone:** Quiet-luxury Sri Lankan insider hospitality — warm, grounded, unhurried, and geographically honest. Zero loud sales clichés or excessive exclamation marks.
- **Ethical Framing:**
  - **Pinnawala:** Respectful riverbank observation of elephants from designated viewing areas; zero promotion of elephant riding, chaining, or invasive handling.
  - **Wildlife Safaris:** Ethical viewing distances inside national parks; private 4×4 jeeps paced for photography and quiet observation, never chasing animals.
  - **Ramayana & Sacred Temples:** Reverent tone honoring living Hindu and Buddhist worship; clear dress-code and footwear etiquette; flexible vegetarian/Satvik dining support.
  - **Zero Forced Detours:** Every itinerary honors the Ceylon Voyage promise — zero unrequested spice-garden, gem-showroom, or commission-shop detours.
- **`SITE_CONFIG` Contact Hygiene:** Zero hardcoded phone numbers or raw bracketed country-code placeholders anywhere in copy. All WhatsApp/phone references route dynamically through `window.SITE_CONFIG.contact`.
- **Pricing Tagging:** Every USD figure is tagged `[INDICATIVE PLACEHOLDER — VERIFY]` and structured per `docs/tour-packages-ui-spec.md` (`chauffeur-only`, `3-star`, `4-star`, `5-star` per person based on 2 guests sharing for Round Tours; `sedan`, `suv-van`, `mini-coach` per person indicative for Day Tours).

### Category Hub Hero Copy (Batch A Categories for `tours.html?category=...`)

| Category Key | Eyebrow | Playfair H1 | 2-Line Editorial Subtitle |
| :--- | :--- | :--- | :--- |
| `day-tours` (`type=day`) | `SINGLE-DAY PRIVATE EXCURSIONS` | `Sri Lanka *Day Tours*` | `Step beyond your hotel for an unhurried private day among fifth-century rock fortresses, highland tea valleys, Dutch ramparts, or wild elephant lakes — with door-to-door AC transport and zero forced stops.` |
| `colombo-day` | `PRIVATE EXCURSIONS FROM COLOMBO` | `Colombo *Day Tours*` | `From coastal capital architecture and UNESCO Galle Fort to dawn leopard tracks in Yala and ancient Sigiriya, explore Sri Lanka's icons comfortably in a single privately chauffeured day.` |
| `kandy-day` | `PRIVATE EXCURSIONS FROM KANDY` | `Kandy *Day Tours*` | `Use Sri Lanka's sacred hill capital as your base for cool Nuwara Eliya tea estates, gentle Maha Oya riverbank elephant viewing, Sigiriya Lion Rock, or Minneriya jeep safaris.` |
| `honeymoon` | `BOUTIQUE ROMANCE FOR TWO` | `Sri Lanka *Honeymoon Tours*` | `Misty tea-planter bungalows, private sunrise hikes, starlit safari lodges, and quiet Indian Ocean coves — unhurried private itineraries crafted exclusively for two.` |
| `budget` | `SMART VALUE · 100% PRIVATE` | `Sri Lanka *Budget Value Tours*` | `Experience Sri Lanka's signature fortresses, royal cities, misty hills, and southern shores at thoughtful value — always in your own private air-conditioned vehicle with a licensed local host.` |
| `ramayana` | `SACRED HERITAGE & PILGRIMAGE` | `Ramayana Trail *Tour Packages*` | `Follow the ancient shrines, clifftop kovils, and misty highland sanctuaries woven into Sri Lanka's living Ramayana heritage — thoughtfully paced for temple pooja timings, elders, and families.` |
| `cultural` | `ANCIENT KINGDOMS & UNESCO SITES` | `Cultural & Heritage *Tours*` | `Walk through twenty-five centuries of royal stupas, gilded cave sanctuaries, medieval garden cities, and living Kandyan artistry with an insightful Sri Lankan storyteller at your side.` |
| `east-coast` | `MAY – SEPTEMBER SUNSHINE SEASON` | `Sri Lanka *East Coast Tours*` | `When western coasts meet monsoon breezes, Sri Lanka's eastern arc opens with glassy turquoise lagoons, Pigeon Island coral reefs, Pasikudah shallows, and Arugam Bay's celebrated point breaks.` |
| `beach` | `GOLDEN SHORES & INDIAN OCEAN` | `Sri Lanka *Beach Escape Tours*` | `Slow down beside palm-fringed southern bays, coral reefs, heritage Galle Fort ramparts, and seasonal whale-watching waters — privately transferred at your own coastal rhythm.` |
| `wildlife` | `PRIVATE 4×4 SAFARIS & BIODIVERSITY` | `Sri Lanka *Wildlife & Safari Tours*` | `From Wilpattu's forested lakes and Minneriya's wild elephant herds to Sinharaja's endemic rainforest and Yala's leopard trails, discover one of Asia's richest natural islands with patient local trackers.` |

---

## Section A — Colombo Day Tours (`colombo-day` · `type: "day"` · 4 Packages)

---

### 1. Colombo City Day Tour
- **Slug:** `colombo-city-day-tour`
- **Display Title:** `Colombo City Day Tour`
- **Category:** `colombo-day` (`Colombo Day Tours`) · **Type:** `day`
- **Badge:** `PRIVATE DAY TOUR` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Colombo` (`colombo`)
- **Tagline:** `Discover Sri Lanka's coastal capital where serene Buddhist shrines, Geoffrey Bawa's tropical modernism, colonial courtyards, and Indian Ocean sunsets unfold at an unhurried pace.`

#### Story
Colombo is far more than an airport gateway — it is a layered maritime city where Dutch-era hospital courtyards, bustling Pettah spice alleys, white-washed independence arcades, and serene lakeside temples sit minutes apart. Traveling in your own air-conditioned vehicle with a licensed local host lets you slip past the traffic and step directly into the neighborhoods that give the capital its quiet warmth.

Whether you have a full day before heading inland or a relaxed final afternoon before your flight, this private tour balances heritage landmarks with authentic flavors — from warm Ceylon coffee inside a restored colonial courtyard to sunset light spilling across Galle Face Green. Every stop is paced to your curiosity, with zero rushed group schedules or commission shops.

#### At a Glance
- **Duration:** `Full Day (8–10 hrs)`
- **Start / End:** `Colombo Hotel, Colombo Port, or CMB Airport`
- **Driving Pace:** `Easy · Urban Private AC Drives (15–30 min hops)`
- **Best Months:** `Year-Round (Driest Dec – Apr)` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `First-time visitors, stopover travelers, architecture & food lovers`

#### Highlights
- Explore lakeside Gangaramaya Temple and the tranquil Seema Malaka pavilion designed by Geoffrey Bawa.
- Stroll through historic Fort, the restored Old Dutch Hospital courtyard, and Pettah's atmospheric Red Mosque exterior.
- Pause at Independence Memorial Hall, Viharamahadevi Park, and Colombo National Museum (optional interior visit).
- Sip freshly brewed single-origin Ceylon tea or enjoy a curated Sri Lankan rice-and-curry or coastal seafood lunch.
- Close the afternoon along Galle Face Green as ocean breezes rise and street kites lift against the sunset.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`08:30 – 11:30` · Historic Fort, Pettah & Heritage Architecture)**
  - **Drive:** `~25 mins city transfer`
  - **Stops:** `Colombo Fort · Old Dutch Hospital · Jami Ul-Alfar (Red Mosque) exterior · Independence Square`
  - **Meals:** `Morning king coconut or Ceylon coffee stop (own account)`
  - **Drop-Off:** `Continuing in Colombo`
  - **Schedule Story:** Begin with a smooth hotel pickup while morning air is still cool. Pass the lighthouse clock tower and colonial-era facades of Colombo Fort before stepping into Pettah's vibrant market lanes to admire the red-and-white striped Jami Ul-Alfar Mosque, then retreat into the quiet stone colonnades of Independence Memorial Hall.
  - **Local Insider Note / Optional Upgrade:** Ask your host to reserve a guided architectural visit to Geoffrey Bawa's Number 11 residence (advance booking required).
- **Midday (`11:30 – 14:30` · Sacred Shrines & Curated Colombo Lunch)**
  - **Drive:** `~20 mins city transfer`
  - **Stops:** `Gangaramaya Temple · Seema Malaka (Beira Lake) · Curated Local Lunch`
  - **Meals:** `Curated Colombo lunch stop (own account)`
  - **Drop-Off:** `Continuing in Colombo`
  - **Schedule Story:** Visit Gangaramaya Temple, an eclectic repository of Sri Lankan, Thai, and Indian Buddhist art, followed by its peaceful wooden meditation pavilion floating on Beira Lake. Break for an unhurried lunch at a trusted local favorite — from traditional clay-pot rice and curry to contemporary coastal dining inside the Old Dutch Hospital.
- **Afternoon (`14:30 – 17:00` · Cinnamon Gardens, Museum & Artisanal Craft)**
  - **Drive:** `~20 mins city transfer`
  - **Stops:** `Cinnamon Gardens · Colombo National Museum (optional) · Local Design & Tea Boutiques`
  - **Meals:** `Optional afternoon Ceylon tea tasting (own account)`
  - **Drop-Off:** `Continuing in Colombo`
  - **Schedule Story:** Glide along the tree-lined avenues of Cinnamon Gardens past the grand white colonial facade of the National Museum. Spend the warm hours either touring royal Kandyan regalia inside the museum or browsing Sri Lanka's genuinely curated independent design studios and ethical handloom galleries — strictly by choice.
- **Evening (`17:00 – 18:30` · Indian Ocean Sunset at Galle Face Green)**
  - **Drive:** `~20–30 mins return transfer`
  - **Stops:** `Galle Face Green Promenade · Colombo Hotel / CMB Drop-Off`
  - **Meals:** `Optional isso wade (prawn fritter) tasting on the promenade`
  - **Drop-Off:** `Colombo Hotel, Cruise Pier, or CMB Airport`
  - **Schedule Story:** Join local families on the oceanfront lawn of Galle Face Green as the sun drops into the Indian Ocean behind the heritage Galle Face Hotel. Conclude with a calm private transfer back to your hotel, cruise terminal, or onward to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle dedicated solely to your party (sedan, SUV/van, or mini-coach).
- Licensed English-speaking Sri Lankan chauffeur-guide for the full day.
- Colombo hotel, cruise port, or CMB Airport pickup and drop-off (fuel & parking included).
- Chilled bottled drinking water in the vehicle throughout the day.
- Flexible urban routing with our Zero Forced Tourist-Shop Detours Guarantee.

#### What's Not Included
- Entrance fees to optional interior venues (Gangaramaya Temple, National Museum, Lotus Tower, or Number 11).
- Lunch, tea tastings, and personal beverages.
- Personal shopping and optional gratuities for your chauffeur-guide.
- International flights, visa (ETA), and personal travel insurance.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax):** `From $70 pp` (`$140 / vehicle` · `[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax):** `From $55 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax):** `From $42 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: Can this tour begin directly from Bandaranaike International Airport (CMB) or Colombo Cruise Port?**
   **A:** Yes. We track your flight or cruise arrival time, store your luggage safely inside your private vehicle, and drop you at your Colombo hotel or back at the airport/port with generous buffer time.
2. **Q: What should we wear for Gangaramaya Temple and religious stops?**
   **A:** Light, breathable clothing that covers shoulders and knees is required inside temple grounds, and footwear and hats are removed at the entrance. Your chauffeur always carries spare sarongs if needed.

---

### 2. Colombo to Yala Day Tour
- **Slug:** `colombo-to-yala-day-tour`
- **Display Title:** `Colombo to Yala Day Tour`
- **Category:** `colombo-day` (`Colombo Day Tours`) · **Type:** `day`
- **Badge:** `WILDLIFE SAFARI` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Colombo` (`colombo`), `Yala` (`yala`)
- **Tagline:** `Travel smoothly down Sri Lanka's Southern Expressway for a private 4×4 jeep safari into Yala's dry-zone wilderness, home to elusive leopards, wild elephants, and coastal lagoons.`

#### Story
Thanks to Sri Lanka's modern Southern Expressway, a remarkable single-day wildlife expedition from Colombo to Yala National Park is comfortably within reach for travelers on a tight schedule. Leaving the capital before sunrise in a private air-conditioned vehicle lets you rest along the highway and arrive at Tissamaharama refreshed for your dedicated 4×4 safari transfer.

Inside Yala's golden scrubland, granite outcrops, and shimmering coastal lagoons, your experienced safari tracker navigates quieter park trails in search of Sri Lankan leopards, sloth bears, spotted deer, mugger crocodiles, and painted storks. After your afternoon game drive, unwind in your private car for the direct expressway return to Colombo.

#### At a Glance
- **Duration:** `Full Day (14–16 hrs)`
- **Start / End:** `Colombo / Negombo Hotel Pickup & Return`
- **Driving Pace:** `Active Day Trip · ~4–4.5 hrs each way via Southern Expressway`
- **Best Months:** `February – July (Peak) · Nov – Aug Open` *(Note: Block 1 typically observes a brief conservation closure in Sep–Oct; Block 5 or Udawalawe offered seamlessly)* · **seasonKeys:** `["nov-apr", "may-sep"]`
- **Ideal For:** `Wildlife enthusiasts & business/stopover travelers based in Colombo`

#### Highlights
- Smooth early-morning expressway journey in a private AC vehicle with complimentary highway tolls.
- Dedicated private 4×4 safari jeep and experienced local wildlife tracker inside Yala National Park.
- Prime opportunity to observe Sri Lankan leopards, wild Asian elephants, sloth bears, and rich birdlife.
- Scenic coastal-scrubland landscapes spanning rocky monoliths, freshwater tanks, and windswept dunes.
- Thoughtfully timed southern lunch stop by Tissamaharama Lake before returning comfortably to Colombo.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`05:00 – 09:30` · Pre-Dawn Colombo Departure via Southern Expressway)**
  - **Drive:** `~4–4.5 hrs · ~270 km via Southern Expressway`
  - **Stops:** `Colombo Hotel Pickup · Southern Expressway Rest Stop (coffee & breakfast)`
  - **Meals:** `Packed hotel breakfast or expressway café stop (own account)`
  - **Drop-Off:** `Transferring to Yala Gateway (Tissamaharama)`
  - **Schedule Story:** Depart Colombo early to glide effortlessly down the Southern Expressway while the island wakes. Stretch your legs at a clean highway rest pavilion for warm Ceylon tea or fresh hopper breakfast before arriving in verdant Tissamaharama, the peaceful lakeside gateway to Yala.
- **Midday (`09:30 – 13:30` · Tissamaharama Rest & Curated Southern Lunch)**
  - **Drive:** `~30 mins to park gateway`
  - **Stops:** `Tissamaharama Lake · Local Southern Lunch · Jeep Briefing`
  - **Meals:** `Curated Sri Lankan lunch near Tissamaharama (own account)`
  - **Drop-Off:** `Continuing to Yala Park Gate`
  - **Schedule Story:** Arrive ahead of the afternoon game-drive window, enjoy views of ancient Tissa Wewa reservoir framed by white stupas, and sit down to a fresh rice-and-curry lunch. Meet your dedicated safari driver-tracker, review ethical wildlife viewing guidelines, and transfer into an open-sided private 4×4 jeep.
  - **Local Insider Note / Optional Upgrade:** Prefer a dawn safari? Ask us to depart Colombo at `02:00 AM` (or upgrade to a 1-night tented camp stay) to enter Yala right at the `06:00 AM` gate opening.
- **Afternoon (`13:30 – 17:45` · Private 4×4 Afternoon Game Drive in Yala)**
  - **Drive:** `~4 hrs inside Yala National Park`
  - **Stops:** `Yala National Park (Block 1 or quieter Block 5)`
  - **Meals:** `Chilled water & light snacks in jeep`
  - **Drop-Off:** `Return to Tissamaharama transfer point`
  - **Schedule Story:** Enter Yala as the afternoon shadows lengthen and wildlife moves toward watering holes. Your private tracker reads fresh pugmarks and alarm calls along forest corridors, balancing iconic leopard boulders with quiet stretches of lagoon birdlife and grazing elephant families — never crowding other jeeps.
- **Evening (`17:45 – 22:00` · Direct Private Expressway Return to Colombo)**
  - **Drive:** `~4–4.5 hrs via Southern Expressway`
  - **Stops:** `Expressway Dinner/Coffee Pause · Colombo Hotel Drop-Off`
  - **Meals:** `Optional expressway stop (own account)`
  - **Drop-Off:** `Colombo Hotel`
  - **Schedule Story:** Rejoin your air-conditioned private vehicle at dusk, recline your seat, and unwind during the smooth expressway return north. Arrive back at your Colombo hotel in the evening with memory cards full of wild Sri Lanka.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur for the full day.
- All fuel, parking charges, and Southern Expressway tolls both ways.
- Dedicated private 4×4 safari jeep with experienced local tracker (never shared with strangers).
- Chilled bottled drinking water in both the private car and safari jeep.
- Full ethical safari routing with zero forced tourist-shop stops.

#### What's Not Included
- Yala National Park official government entrance ticket & conservation fees *(itemized cleanly or pre-bundled on request)*.
- Breakfast, lunch, dinner, and personal beverages.
- Binoculars or telephoto camera rental (available on request).
- Voluntary gratuities for your chauffeur and safari tracker.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax + Private Jeep):** `From $155 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax + Private Jeep):** `From $120 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax + 2 Private Jeeps):** `From $105 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: Why is the pickup time so early, and is an afternoon safari better than a morning safari on a day trip?**
   **A:** Leaving Colombo around `05:00 AM` lets you travel comfortably without an exhausting `02:00 AM` wake-up and still catch Yala's golden-hour afternoon game drive (`14:00–17:45`), when leopards and elephants emerge to drink. If you specifically want the `06:00 AM` gate opening, we can either schedule a `02:00 AM` pickup or add a relaxed overnight stay near Yala.
2. **Q: What happens if we travel in September or October when Yala Block 1 closes for conservation?**
   **A:** Yala Block 1 typically closes for roughly 4–6 weeks during September–October to protect wildlife during peak dry season. During those dates we seamlessly route you into Yala Block 5 (equally wild and quieter) or nearby Udawalawe National Park, famous for guaranteed wild elephant herds.

---

### 3. Colombo to Dambulla and Sigiriya Day Tour with Village Safari
- **Slug:** `colombo-to-dambulla-and-sigiriya-day-tour-with-village-safari`
- **Display Title:** `Colombo to Dambulla and Sigiriya Day Tour with Village Safari`
- **Category:** `colombo-day` (`Colombo Day Tours`) · **Type:** `day`
- **Badge:** `BESTSELLER` · **Bestseller:** `true`
- **Route Stops (`destId`):** `Colombo` (`colombo`), `Dambulla` (`dambulla`), `Sigiriya` (`sigiriya`)
- **Tagline:** `Experience two UNESCO World Heritage icons — fifth-century Sigiriya Lion Rock and Dambulla's gilded cave temples — paired with an authentic Habarana village lake lunch.`

#### Story
If you have only one day to witness Sri Lanka's ancient heartland from Colombo, this thoughtfully timed route weaves together the island's grandest architectural wonder and its most serene rural rhythm. Departing early puts you in the Cultural Triangle before the midday heat peaks, allowing you to ascend King Kashyapa's sky citadel of Sigiriya past mirror walls, painted frescoes, and terraced water gardens.

At midday, step off the highway into a quiet Habarana village for a gentle catamaran crossing over a lotus-studded lake and a warm clay-pot lunch cooked over a wood fire by local hosts. On the return sweep south, pause inside Dambulla's cliffside caves — home to over 150 Buddha statues and centuries-old ceiling murals — before your private drive home to Colombo.

#### At a Glance
- **Duration:** `Full Day (13–15 hrs)`
- **Start / End:** `Colombo or Negombo Hotel Pickup & Return`
- **Driving Pace:** `Active UNESCO Day · ~3.5–4 hrs each way`
- **Best Months:** `Year-Round (Driest Jan – Sep)` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `History lovers, culture seekers & short-stay travelers`

#### Highlights
- Ascend UNESCO-listed Sigiriya Lion Rock Fortress past fifth-century water gardens, frescoes, and the Lion's Paw terrace.
- Glide across a quiet Habarana lake by traditional wooden catamaran surrounded by birdlife and lotus pads.
- Savor a home-cooked village rice-and-curry lunch prepared in clay pots over an open hearth.
- Explore the five illuminated sanctuaries of UNESCO Dambulla Royal Cave Temple overlooking the dry-zone plains.
- Travel door-to-door in a private AC vehicle with expressway routing and zero commission-shop stops.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`05:30 – 10:30` · Early Colombo Departure & Sigiriya Lion Rock Ascent)**
  - **Drive:** `~3.5–4 hrs · ~170 km via Central Expressway section & Kurunegala`
  - **Stops:** `Colombo/Negombo Pickup · Sigiriya Lion Rock Fortress`
  - **Meals:** `Packed hotel breakfast or highway king-coconut pause`
  - **Drop-Off:** `Continuing in Sigiriya / Habarana`
  - **Schedule Story:** Leave Colombo early as golden light sweeps across coconut plantations and paddy fields toward the Cultural Triangle. Arrive at Sigiriya in time to walk the symmetrical royal water gardens, climb past the sheltered rock frescoes and polished Mirror Wall, and take in 360-degree jungle panoramas from the summit palace ruins.
  - **Local Insider Note / Optional Upgrade:** Prefer a less crowded rock climb with a direct view *of* Sigiriya? Ask your host to swap or add neighboring Pidurangala Rock.
- **Midday (`11:30 – 14:00` · Authentic Habarana Village Safari & Clay-Pot Lunch)**
  - **Drive:** `~20 mins local countryside transfer`
  - **Stops:** `Habarana Lotus Lake Catamaran · Village Homestead Kitchen`
  - **Meals:** `Traditional village wood-fired rice-and-curry lunch (included or pre-bundled on request)`
  - **Drop-Off:** `Continuing toward Dambulla`
  - **Schedule Story:** Slow the pace down with a peaceful local village experience (skipping any animal-cart rides you prefer to avoid in favor of a scenic tuk-tuk or gentle walk). Drift across a calm reservoir by paddled catamaran and sit beneath a thatched veranda for fresh jackfruit curry, lake fish or vegetarian dishes, and crisp papadam cooked by village families.
- **Afternoon (`14:15 – 16:00` · Dambulla Golden Rock Cave Temple)**
  - **Drive:** `~25 mins · 19 km`
  - **Stops:** `Dambulla Royal Cave Temple (UNESCO)`
  - **Meals:** `Fresh tropical fruit or Ceylon tea stop (own account)`
  - **Drop-Off:** `Departing for Colombo`
  - **Schedule Story:** Climb the broad stone steps up Dambulla's dark granite massif to enter five cool, candle-scented cave shrines dating back to the 1st century BCE. Admire more than 2,100 square meters of intricate ceiling paintings and serene reclining Buddha statues looking out over the plains.
- **Evening (`16:00 – 19:45` · Relaxed Private Return to Colombo)**
  - **Drive:** `~3.5–4 hrs return`
  - **Stops:** `Scenic Rest Pause · Colombo or Negombo Hotel Drop-Off`
  - **Meals:** `Optional tea/snack stop en route (own account)`
  - **Drop-Off:** `Colombo or Negombo Hotel`
  - **Schedule Story:** Settle back into cool AC comfort as sunset settles over the western lowlands. Arrive back at your Colombo or Negombo hotel in time for a relaxed dinner.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.
- All fuel, parking, and expressway toll fees from Colombo/Negombo and back.
- Coordinated Habarana village catamaran and homestead visit logistics.
- Daily chilled bottled water in the vehicle.
- Zero forced spice-garden or woodcarving-showroom stops.

#### What's Not Included
- Official UNESCO entrance tickets for Sigiriya Rock Fortress and Dambulla Cave Temple *(itemized transparently or pre-bundled on request)*.
- Village lunch fee (if not pre-bundled), snacks, and personal beverages.
- Optional certified site guide inside Sigiriya Rock Fortress (arranged ethically at the gate if desired).
- Voluntary gratuities and personal travel insurance.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax):** `From $125 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax):** `From $90 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax):** `From $72 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: How strenuous is the climb up Sigiriya Lion Rock, and is there a gentler alternative?**
   **A:** Sigiriya involves roughly 1,200 well-maintained stone and metal steps with frequent shady landings, taking 45–60 minutes at a steady pace. Travelers who prefer not to climb to the summit can comfortably enjoy the royal water gardens and boulder gardens below, or view the rock dramatically across the moat.
2. **Q: Does the village safari use bullock carts?**
   **A:** We default to a gentle village walk or local tuk-tuk ride alongside the wooden catamaran lake crossing, ensuring an authentic, respectful rural experience aligned with ethical animal-welfare preferences.

---

### 4. Colombo to Galle Day Tour
- **Slug:** `colombo-to-galle-day-tour`
- **Display Title:** `Colombo to Galle Day Tour`
- **Category:** `colombo-day` (`Colombo Day Tours`) · **Type:** `day`
- **Badge:** `BESTSELLER` · **Bestseller:** `true`
- **Route Stops (`destId`):** `Colombo` (`colombo`), `Bentota` (`bentota`), `Galle` (`galle`)
- **Tagline:** `Glide south along mangrove lagoons and golden beaches to wander the 17th-century coral-stone ramparts, quiet courtyard cafés, and lighthouse bastions of UNESCO Galle Fort.`

#### Story
Few day journeys in Asia feel as effortless as heading south from Colombo to Galle. Within ninety minutes you leave city streets behind for the tranquil mangrove channels of the Bentota and Madu rivers, watching kingfishers dart between cinnamon islets and coastal fishermen cast their nets along calm estuaries.

By midday you step inside Galle Dutch Fort — a living UNESCO-listed walled town of Dutch colonial gables, quiet verandas, independent boutiques, and sweeping Indian Ocean battlements. Walk the sea-wall from the white lighthouse to Flag Rock as afternoon light warms the coral stone, then cruise directly back up the Southern Expressway in under two hours.

#### At a Glance
- **Duration:** `Full Day (10–12 hrs)`
- **Start / End:** `Colombo or Negombo Hotel Pickup & Return`
- **Driving Pace:** `Relaxed Coastal Day · ~2 hrs southbound / ~1.75 hrs expressway return`
- **Best Months:** `November – April (Peak Sunshine) · Year-Round Cultural Walk` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `Couples, families, photography & heritage lovers`

#### Highlights
- Glide through tranquil mangrove tunnels on a private boat safari along the Bentota or Madu River estuary.
- Visit an ethical coastal sea-turtle conservation hatchery near Kosgoda to learn about nesting protection.
- Explore the cobbled lanes, Dutch Reformed Church, Maritime Museum, and whitewashed Lighthouse of UNESCO Galle Fort.
- Enjoy a slow seaside lunch at a restored heritage courtyard café inside the fort walls.
- Return smoothly via the Southern Expressway without battling coastal evening traffic.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`08:00 – 11:30` · Southward Coastal Drive & Bentota Mangrove River Safari)**
  - **Drive:** `~1.5 hrs · ~75 km to Bentota / Balapitiya`
  - **Stops:** `Colombo Hotel Pickup · Bentota / Madu River Private Boat Safari · Kosgoda Turtle Conservation Visit`
  - **Meals:** `Fresh king coconut stop along the coast (own account)`
  - **Drop-Off:** `Continuing south to Galle`
  - **Schedule Story:** Depart Colombo after breakfast and take the coastal road into Bentota's palm-lined shores. Board a private riverboat to drift silently beneath arched mangrove canopies, spotting water monitors, white-bellied sea eagles, and small cinnamon-peeling islets. Pause briefly at a reputable Kosgoda hatchery focused on rescuing coastal eggs.
- **Midday (`11:30 – 14:30` · Arrival at UNESCO Galle Fort & Courtyard Lunch)**
  - **Drive:** `~1 hr · ~55 km coastal drive`
  - **Stops:** `Galle Dutch Fort (UNESCO) · Pedlar Street · Restored Heritage Café Lunch`
  - **Meals:** `Curated lunch inside Galle Fort (own account)`
  - **Drop-Off:** `Continuing inside Galle Fort`
  - **Schedule Story:** Enter through the massive stone archways of Galle Fort as ocean air cools the cobbled streets. Wander Pedlar Street and Church Street at leisure, then settle into a shady colonial veranda for fresh southern seafood, aromatic Jaffna crab curry, or artisanal gelato.
- **Afternoon (`14:30 – 17:15` · Rampart Walk, Lighthouse & Optional Moonstone / Tea Stop)**
  - **Drive:** `Walking exploration inside Galle Fort`
  - **Stops:** `Galle Lighthouse · Dutch Reformed Church · Flag Rock Bastion · Maritime Museum`
  - **Meals:** `Afternoon iced Ceylon tea overlooking the sea (own account)`
  - **Drop-Off:** `Departing Galle via Southern Expressway`
  - **Schedule Story:** Follow the sweeping grass-topped ramparts from Utrecht Bastion and the iconic white Galle Lighthouse around to Flag Rock, where cliff divers and local families gather as the late-afternoon light turns gold. Browse independent bookshops, antique prints, or handwoven textiles without any sales pressure.
  - **Local Insider Note / Optional Upgrade:** Ask your host to pause briefly at Unawatuna or Jungle Beach for a coastal viewpoint, or arrange a private 90-minute historian-led architectural walk inside the fort.
- **Evening (`17:15 – 19:30` · Express Return to Colombo)**
  - **Drive:** `~1.75–2 hrs · ~125 km via Southern Expressway`
  - **Stops:** `Direct Expressway Transfer · Colombo Hotel Drop-Off`
  - **Meals:** `At leisure in Colombo`
  - **Drop-Off:** `Colombo Hotel`
  - **Schedule Story:** Join the Southern Expressway just outside Galle for a smooth, direct twilight drive back to your Colombo hotel, arriving comfortably in time for evening plans.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.
- All fuel, parking charges, and Southern Expressway tolls.
- Coordinated stop sequencing along Bentota, Kosgoda, and Galle Fort.
- Chilled bottled water throughout the day.
- Zero forced gem-showroom or tourist-buffet detours.

#### What's Not Included
- Private Bentota/Madu riverboat charter fee and turtle hatchery donation *(itemized transparently or pre-bundled on request)*.
- Optional museum entry tickets inside Galle Fort.
- Lunch, refreshments, and personal shopping.
- Voluntary gratuities and travel insurance.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax):** `From $95 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax):** `From $70 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax):** `From $55 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: Are we forced to stop at mask factories, gem mines, or spice gardens on the way to Galle?**
   **A:** Never. The coastal corridor is notorious for unrequested commission stops, which is why Ceylon Voyage guarantees zero forced detours. Every stop — whether a mangrove boat ride or a cinnamon estate — happens only if you ask for it.
2. **Q: Can we stay in Galle until sunset and still return comfortably to Colombo?**
   **A:** Yes. Because the Southern Expressway entrance sits just 15 minutes from Galle Fort, watching sunset at Flag Rock (`~18:00`) still brings you comfortably back to your Colombo hotel by `~20:15`.

---

## Section B — Kandy Day Tours (`kandy-day` · `type: "day"` · 5 Packages)

---

### 5. Kandy City Tour
- **Slug:** `kandy-city-tour`
- **Display Title:** `Kandy City Tour`
- **Category:** `kandy-day` (`Kandy Day Tours`) · **Type:** `day`
- **Badge:** `PRIVATE DAY TOUR` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Kandy` (`kandy`)
- **Tagline:** `Step gently into Sri Lanka's last royal hill kingdom — sacred temple rituals, soaring royal palms at Peradeniya Gardens, misty lake strolls, and hilltop sunset panoramas.`

#### Story
Cradled in a cool emerald bowl of hills, Kandy holds onto the dignity of Sri Lanka's final independent monarchy. Around the calm mirror of Kandy Lake, temple bells, frangipani offerings, and colonial-era verandas create a rhythm distinctly calmer than the coast. Exploring the city with a local host turns a checklist of sights into a living story of Kandyan kings, sacred relics, and botanical heritage.

Spend your morning wandering the vast avenues of Peradeniya Royal Botanical Gardens before the afternoon warmth builds, pause at quiet hillside viewpoints overlooking the valley, and return to the Temple of the Sacred Tooth Relic as evening drums echo across the moat. Every stop is timed around real temple rituals, with zero rushed detours.

#### At a Glance
- **Duration:** `Full Day (7–9 hrs)`
- **Start / End:** `Kandy Hotel Pickup & Return`
- **Driving Pace:** `Easy · Short Hill-Town Transfers (15–25 min hops)`
- **Best Months:** `Year-Round (Driest Dec – Apr & Jul – Aug Esala Perahera)` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `Heritage lovers, families, first-time visitors based in Kandy`

#### Highlights
- Walk through the ancient orchid houses, giant Javan fig trees, and royal palm avenues of Peradeniya Botanical Gardens.
- Experience the sacred precincts and gilded shrine rooms of UNESCO-listed Sri Dalada Maligawa (Temple of the Tooth Relic).
- Take in panoramic views over Kandy Lake and the Knuckles foothills from Arthur's Seat and Bahirawakanda.
- Explore Kandy's vibrant municipal produce market or the serene colonial British Garrison Cemetery.
- Witness an evening Kandyan traditional drumming and dance recital followed by the ceremonial Thevava temple offering.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`08:30 – 11:30` · Peradeniya Royal Botanical Gardens)**
  - **Drive:** `~20 mins · 6 km from Kandy center`
  - **Stops:** `Royal Botanical Gardens, Peradeniya`
  - **Meals:** `Morning tea or fresh king coconut stop (own account)`
  - **Drop-Off:** `Continuing in Kandy`
  - **Schedule Story:** Start in the crisp morning air inside a sweeping bend of the Mahaweli River. Wander 147 acres of historic spice groves, giant Burmese bamboo clusters, suspension footbridges, and Sri Lanka's premier orchid house while songbirds fill the canopy.
- **Midday (`11:30 – 14:30` · Hilltop Views, Kandy Market & Curated Local Lunch)**
  - **Drive:** `~20 mins city loop`
  - **Stops:** `Bahirawakanda Vihara Viewpoint · Kandy Central Market · Hilltop Lunch`
  - **Meals:** `Curated Kandyan lunch overlooking the hills (own account)`
  - **Drop-Off:** `Continuing in Kandy`
  - **Schedule Story:** Ascend to the serene white seated Buddha statue at Bahirawakanda for sweeping views over Kandy's red-tiled roofs, then stroll briefly through the lively Central Market's spice and fruit arcades. Pause for an unhurried lunch at a breezy hillside café or historic Queen's Hotel veranda.
- **Afternoon (`14:30 – 17:00` · Kandy Lake, Udawattakele Edge & Garrison Cemetery)**
  - **Drive:** `~15 mins local transfer`
  - **Stops:** `Kandy Lake Walk · Arthur's Seat Viewpoint · British Garrison Cemetery or Ceylon Tea Museum (optional)`
  - **Meals:** `Optional afternoon tea tasting at Hanthana Tea Museum (own account)`
  - **Drop-Off:** `Continuing to Temple Precinct`
  - **Schedule Story:** Enjoy a gentle walk along the shaded stone wall of Kandy Lake or climb to Hanthana's restored 1925 tea factory museum to trace the story of Ceylon's highland planters. Those interested in quiet colonial history can step into the moss-lined British Garrison Cemetery tucked beneath Udawattakele sanctuary.
  - **Local Insider Note / Optional Upgrade:** Ask your host to include a 90-minute guided forest birdwalk inside Udawattakele Royal Forest Reserve.
- **Evening (`17:00 – 20:00` · Kandyan Cultural Show & Evening Temple Pooja)**
  - **Drive:** `~15 mins return to hotel`
  - **Stops:** `Kandyan Cultural Dance Performance · Temple of the Sacred Tooth Relic (Evening Thevava)`
  - **Meals:** `At leisure in Kandy`
  - **Drop-Off:** `Kandy Hotel`
  - **Schedule Story:** Watch traditional Kandyan dancers and rhythmic Geta Bera drummers perform regional folk traditions before stepping barefoot into the candlelit Temple of the Sacred Tooth Relic for the evocative `18:30` evening ceremony, as incense and lotus offerings fill the inner courtyard. Return smoothly to your Kandy hotel.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.
- Door-to-door Kandy hotel pickup and drop-off (fuel & city parking included).
- Timed routing aligned with Peradeniya morning cool and Temple evening ceremony.
- Chilled bottled water throughout the day.
- Zero forced gem-museum, batik-factory, or woodcarving detours.

#### What's Not Included
- Entrance tickets for Peradeniya Botanical Gardens, Temple of the Tooth Relic, and Kandyan Cultural Performance.
- Lunch, tea museum tastings, and personal refreshments.
- Voluntary gratuities and personal travel insurance.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax):** `From $75 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax):** `From $55 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax):** `From $42 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: Is the Temple of the Sacred Tooth Relic best visited in the morning or evening?**
   **A:** Both the `09:30 AM` and `18:30 PM` ceremonial Thevava offerings are deeply atmospheric, though the evening session adds soft candlelight, resonant drumming, and cooler air along Kandy Lake. We can easily flip the schedule to a morning temple visit if you prefer an earlier finish.
2. **Q: Will we be taken to Kandy gem shops or batik factories?**
   **A:** Only if you explicitly ask. Otherwise we keep your day completely free of commercial showrooms so you enjoy Kandy's real gardens, viewpoints, and heritage.

---

### 6. Kandy to Nuwara Eliya
- **Slug:** `kandy-to-nuwara-eliya`
- **Display Title:** `Kandy to Nuwara Eliya`
- **Category:** `kandy-day` (`Kandy Day Tours`) · **Type:** `day`
- **Badge:** `TEA COUNTRY` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`)
- **Tagline:** `Ascend winding highland roads past thundering Ramboda waterfalls to walk manicured emerald tea slopes, tour a working Ceylon tea factory, and breathe cool Nuwara Eliya mist.`

#### Story
Leaving Kandy's warm valleys behind, the mountain highway climbs steadily through terraced spice hills into Sri Lanka's celebrated high-grown tea country. Around every bend, mist drifts across velvety green plantations and cascading streams tumble down dark granite cliffs — a dramatic shift in climate and light within just two hours.

Your private chauffeur-guide pauses at Ramboda Falls and an authentic working estate factory where you witness hand-plucked tea leaves wither, roll, and brew into fragrant golden liquor. In Nuwara Eliya — long nicknamed Little England for its red-brick post office, cypress hedges, and cool lakefront — linger over a proper high tea before descending back to Kandy by dusk.

#### At a Glance
- **Duration:** `Full Day (10–12 hrs)`
- **Start / End:** `Kandy Hotel Pickup & Return`
- **Driving Pace:** `Scenic Highland Drive · ~2.5–3 hrs each way (~78 km mountain road)`
- **Best Months:** `Year-Round (Crispest Skies Jan – Apr & Jul – Aug)` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `Tea lovers, landscape photographers, couples & families`

#### Highlights
- Pause beside the twin-tiered cascade of Ramboda Falls framed by emerald mountain ridges.
- Tour a working high-elevation Ceylon tea factory and sample single-origin Silver Tips, OP, and BOPF teas.
- Stroll past Nuwara Eliya's heritage Tudor Post Office, Victoria Park, and misty Gregory Lake promenade.
- Enjoy a refined colonial-veranda lunch or traditional afternoon high tea in the cool highland air.
- Flexible option to include the revered Ramboda Sri Bhakta Hanuman Temple or Hakgala Botanical Gardens.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`07:30 – 11:00` · Highland Ascent, Ramboda Falls & Working Tea Estate)**
  - **Drive:** `~2.5 hrs · ~78 km scenic mountain climb`
  - **Stops:** `Kandy Pickup · Ramboda Falls Viewpoint · Working Ceylon Tea Factory & Tasting`
  - **Meals:** `Freshly brewed single-origin Ceylon tea tasting`
  - **Drop-Off:** `Continuing into Nuwara Eliya`
  - **Schedule Story:** Climb out of Kandy as morning mist lifts off the Kotmale Valley. Stop at the dramatic overlook of 109-meter Ramboda Falls before stepping inside a working heritage tea factory to trace the journey from two leaves and a bud to your porcelain teacup.
- **Midday (`11:00 – 14:00` · Colonial Nuwara Eliya & Grand Veranda Lunch)**
  - **Drive:** `~25 mins local town transfers`
  - **Stops:** `Nuwara Eliya Post Office · Victoria Park · Heritage Hotel Lunch or High Tea`
  - **Meals:** `Curated highland lunch or colonial afternoon tea (own account)`
  - **Drop-Off:** `Continuing in Nuwara Eliya`
  - **Schedule Story:** Arrive in crisp 16–20°C mountain air at 1,868 meters above sea level. Admire the 1894 red-brick Tudor Post Office, stroll the flowerbeds of Victoria Park (a favorite for endemic highland birds), and linger over lunch or warm scones at a colonial heritage lounge.
- **Afternoon (`14:00 – 16:00` · Gregory Lake & Seetha Eliya / Hakgala Option)**
  - **Drive:** `~20 mins local loop`
  - **Stops:** `Gregory Lake Promenade · Seetha Amman Temple or Hakgala Gardens (optional)`
  - **Meals:** `Optional warm strawberry & cream pause at a local highland farm`
  - **Drop-Off:** `Departing for Kandy`
  - **Schedule Story:** Walk the peaceful lakeside path at Gregory Lake or venture ten minutes further to the cedar-framed Hakgala Botanical Gardens and nearby Seetha Amman shrine. Pause at a family-run strawberry stand before beginning your scenic descent.
  - **Local Insider Note / Optional Upgrade:** Ask your host to arrange a short scenic railway leg from Peradeniya to Nanu Oya on the outbound journey, with your private car waiting at the station.
- **Evening (`16:00 – 18:45` · Mist-Swept Descent Back to Kandy)**
  - **Drive:** `~2.5–3 hrs mountain descent`
  - **Stops:** `Tea-Valley Photo Pause · Kandy Hotel Drop-Off`
  - **Meals:** `At leisure in Kandy`
  - **Drop-Off:** `Kandy Hotel`
  - **Schedule Story:** Wind back down through golden late-afternoon light across terraced plantations and hillside villages, arriving smoothly at your Kandy hotel in time for dinner.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide experienced on highland roads.
- Door-to-door Kandy hotel pickup and return (fuel & parking included).
- Working tea estate and factory visit coordination.
- Chilled bottled water throughout the journey.
- Zero forced commercial detours.

#### What's Not Included
- Optional entrance tickets (Victoria Park, Hakgala Botanical Gardens, or Gregory Lake boat rides).
- Lunch, high tea, and optional tea purchases.
- Voluntary gratuities and personal travel insurance.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax):** `From $95 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax):** `From $72 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax):** `From $55 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: How cool does Nuwara Eliya get during the day?**
   **A:** At nearly 1,900 meters elevation, daytime temperatures sit comfortably around 16–21°C and mist or brief mountain drizzle can roll in quickly. Bring a light sweater or rain shell even if Kandy feels warm at departure.
2. **Q: Can we ride the scenic highland train for one leg of this day tour?**
   **A:** Yes — subject to Sri Lanka Railways seat availability, we can drop you at Peradeniya or Kandy station for the morning train to Nanu Oya (`~3.5 hrs`) while your chauffeur meets you at Nanu Oya with the car for afternoon sightseeing and the drive back.

---

### 7. Kandy to Pinnawala
- **Slug:** `kandy-to-pinnawala`
- **Display Title:** `Kandy to Pinnawala`
- **Category:** `kandy-day` (`Kandy Day Tours`) · **Type:** `day`
- **Badge:** `ETHICAL COUNTRYSIDE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Kandy` (`kandy`), `Pinnawala` (`pinnawala`)
- **Tagline:** `A gentle countryside excursion through Kegalle's lush foothills to watch Sri Lankan elephants bathe along the broad Maha Oya river from respectful viewing banks, paired with rural heritage stops.`

#### Story
Just over an hour west of Kandy, the winding Kadugannawa Pass opens onto terraced coconut groves, pepper vines, and the wide rocky channel of the Maha Oya river. This relaxed private day tour focuses on calm, respectful observation — watching elephants wade, splash, and cool down in the river during their morning bathing session from shaded riverside terraces, with zero riding or invasive interaction.

Because Ceylon Voyage operates strictly without forced tourist-shop detours, the rest of your day belongs genuinely to the countryside. Pair your riverfront morning with a handcrafted elephant-dung paper workshop, a quiet stroll through Ambekke Devalaya's intricate 14th-century wooden pillars, or a lakeside tea pause on your unhurried return to Kandy.

#### At a Glance
- **Duration:** `Full Day (7–8 hrs)`
- **Start / End:** `Kandy Hotel Pickup & Return`
- **Driving Pace:** `Easy · ~1.25 hrs each way (~42 km)`
- **Best Months:** `Year-Round` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `Families with children, unhurried travelers, ethical wildlife observers`

#### Highlights
- Watch elephant herds bathe and socialize along the scenic Maha Oya riverbed from respectful riverside viewpoints.
- Travel down the dramatic Kadugannawa mountain pass past historic colonial railway ledges and misty valleys.
- Visit an eco-friendly handmade paper workshop crafting sustainable stationery from recycled elephant fiber.
- Discover the extraordinary 14th-century woodcarvings of Ambekke Devalaya and Lankatilaka Temple on the return loop.
- Zero forced spice-garden or commission-shop detours — optional stops happen strictly if you invite them.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`08:00 – 11:30` · Kadugannawa Pass & Maha Oya Riverbank Observation)**
  - **Drive:** `~1.25 hrs · ~42 km`
  - **Stops:** `Kandy Pickup · Kadugannawa Viewpoint · Pinnawala Riverbank Observation`
  - **Meals:** `Morning fresh king coconut stop (own account)`
  - **Drop-Off:** `Continuing in Pinnawala`
  - **Schedule Story:** Descend the lush Kadugannawa Pass in cool morning light to arrive at Pinnawala right before the `10:00 AM` river-bathing session. Observe elephants splashing across the broad rocky shallows of the Maha Oya from tranquil riverside viewing decks — appreciating these gentle giants respectfully without riding or intrusive contact.
  - **Local Insider Note / Optional Upgrade:** Travelers seeking strictly wild, completely free-roaming elephant sightings can ask us to substitute this excursion with a full-day wild safari to Minneriya or Kaudulla National Park.
- **Midday (`11:30 – 14:00` · Riverfront Lunch & Eco-Paper Workshop)**
  - **Drive:** `~10 mins local transfer`
  - **Stops:** `Riverfront Terrace Lunch · Eco-Handmade Paper Cooperative`
  - **Meals:** `Curated riverside Sri Lankan buffet or à la carte lunch (own account)`
  - **Drop-Off:** `Continuing toward Kandy foothills`
  - **Schedule Story:** Linger over a shaded riverfront lunch with views down the Maha Oya valley. Afterward, step into a small local conservation workshop to see how natural fiber is washed, boiled, and pressed into artisanal notebooks supporting local village employment.
- **Afternoon (`14:00 – 16:00` · Ancient Three-Temple Loop — Ambekke & Lankatilaka)**
  - **Drive:** `~45 mins scenic rural backroad`
  - **Stops:** `Ambekke Devalaya (14th-century carved timber hall) · Lankatilaka Vihara`
  - **Meals:** `Optional roadside Ceylon tea pause (own account)`
  - **Drop-Off:** `Returning to Kandy`
  - **Schedule Story:** Instead of returning straight along the busy highway, wind along peaceful village lanes to Ambekke Devalaya, celebrated across South Asia for its exquisitely carved ironwood pillars depicting lotus petals, wrestlers, and mythical birds, followed by hilltop Lankatilaka Temple rising above emerald paddy fields.
- **Evening (`16:00 – 16:45` · Unhurried Return to Kandy)**
  - **Drive:** `~35 mins · ~16 km`
  - **Stops:** `Kandy Hotel Drop-Off`
  - **Meals:** `At leisure in Kandy`
  - **Drop-Off:** `Kandy Hotel`
  - **Schedule Story:** Return comfortably to your Kandy hotel in the late afternoon, leaving plenty of time to rest or enjoy a quiet sunset stroll beside Kandy Lake.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.
- Kandy hotel pickup and drop-off (fuel & parking included).
- Respectful riverbank viewing timing and scenic three-temple heritage return routing.
- Chilled bottled drinking water in the vehicle.
- Strict Zero Forced Tourist-Shop Detours Guarantee (no unrequested spice gardens or riding parks).

#### What's Not Included
- Official Pinnawala facility entry ticket (if entering the grounds rather than viewing solely from the riverbank).
- Optional small heritage donations at Ambekke Devalaya and Lankatilaka Temple.
- Lunch, refreshments, and personal shopping.
- Voluntary gratuities and personal travel insurance.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax):** `From $80 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax):** `From $60 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax):** `From $46 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: Does Ceylon Voyage include elephant riding on this tour?**
   **A:** No. We strictly do not arrange or endorse elephant riding anywhere in Sri Lanka. This tour focuses purely on calm, respectful riverbank observation alongside local rural crafts and 14th-century Kandyan temple heritage.
2. **Q: If we prefer seeing elephants completely wild in a national park, what do you recommend from Kandy?**
   **A:** Choose our **Kandy to Minneriya Tour** (`kandy-to-minneriya-tour`), where you explore open reservoir grasslands by private 4×4 jeep to watch free-roaming wild elephant herds.

---

### 8. Kandy to Sigiriya Day Tour
- **Slug:** `kandy-to-sigiriya-day-tour`
- **Display Title:** `Kandy to Sigiriya Day Tour`
- **Category:** `kandy-day` (`Kandy Day Tours`) · **Type:** `day`
- **Badge:** `UNESCO ICON` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Kandy` (`kandy`), `Dambulla` (`dambulla`), `Sigiriya` (`sigiriya`)
- **Tagline:** `Journey north from Kandy into the Cultural Triangle to climb fifth-century Sigiriya Lion Rock Fortress and explore Dambulla's gilded cave temples in one seamlessly paced day.`

#### Story
The scenic Matale corridor links Kandy's royal hills directly to the dry-zone plains of Sri Lanka's ancient kingdoms — making Sigiriya and Dambulla an effortless, deeply rewarding private day excursion from Kandy. Leaving early allows you to reach the monumental monolith of Sigiriya while the morning air is still forgiving and mist clings to the surrounding forest canopy.

After descending King Kashyapa's sky palace and enjoying a freshly cooked village lunch overlooking the dry-zone lakes, trace the road south to Dambulla's five serene cave temples, adorned with centuries-old murals and gilded statues. Your private chauffeur handles every mile smoothly, bypassing the pushy roadside spice traps the Matale highway is known for.

#### At a Glance
- **Duration:** `Full Day (10–12 hrs)`
- **Start / End:** `Kandy Hotel Pickup & Return`
- **Driving Pace:** `Balanced UNESCO Day · ~2.5 hrs each way (~90 km)`
- **Best Months:** `Year-Round (Driest Jan – Sep)` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `History lovers, photographers, couples & active families`

#### Highlights
- Beat the midday heat with an early morning ascent of UNESCO-listed Sigiriya Lion Rock Fortress.
- Admire the classical celestial frescoes, polished Mirror Wall, Lion's Paw staircase, and summit palace pools.
- Savor an authentic Cultural Triangle rice-and-curry lunch overlooking lotus fields near Sigiriya.
- Explore the five rock-cut Buddhist sanctuaries of UNESCO Dambulla Royal Cave Temple.
- Optional brief stop at Matale's colorful Sri Muthumariamman Hindu Temple on the scenic return to Kandy.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`06:30 – 11:30` · Early Matale Highway Drive & Sigiriya Lion Rock Climb)**
  - **Drive:** `~2.5 hrs · ~90 km`
  - **Stops:** `Kandy Pickup · Sigiriya Lion Rock Fortress (UNESCO)`
  - **Meals:** `Packed breakfast or morning Ceylon tea pause en route`
  - **Drop-Off:** `Continuing in Sigiriya`
  - **Schedule Story:** Depart Kandy early as the hill valleys open into the dry-zone plains. Arrive at Sigiriya in crisp morning light to stroll the fifth-century symmetrical water gardens, ascend past the rock-wall frescoes and Lion's Paw terrace, and stand atop the flat-topped summit surveying miles of jungle canopy.
  - **Local Insider Note / Optional Upgrade:** Ask your host to include neighboring Pidurangala Rock (famous for its reclining brick Buddha and direct framed view of Sigiriya) or a licensed local archaeologist guide at Sigiriya's entrance.
- **Midday (`11:30 – 14:00` · Local Lunch & Optional Artisanal Woodcraft / Lake View)**
  - **Drive:** `~15 mins local transfer`
  - **Stops:** `Curated Sigiriya Lakefront or Village Lunch`
  - **Meals:** `Fresh Sri Lankan village rice-and-curry lunch (own account)`
  - **Drop-Off:** `Continuing south to Dambulla`
  - **Schedule Story:** Cool down after your climb with a fresh king coconut and an unhurried dry-zone lunch featuring fragrant red rice, lotus-root curry, crisp pol sambol, and homemade curd with kithul treacle.
- **Afternoon (`14:00 – 16:00` · Dambulla Royal Cave Temple)**
  - **Drive:** `~25 mins · ~19 km`
  - **Stops:** `Dambulla Cave Temple (UNESCO)`
  - **Meals:** `Optional tropical fruit tasting at Dambulla's outskirts (own account)`
  - **Drop-Off:** `Departing for Kandy`
  - **Schedule Story:** Climb the broad granite steps to Dambulla's cliffside monastery, where five sheltered caverns preserve over 150 Buddha statues and vibrant Kandyan-era ceiling murals created across twenty centuries of devotion.
- **Evening (`16:00 – 18:30` · Matale Return Drive to Kandy)**
  - **Drive:** `~2–2.25 hrs · ~72 km`
  - **Stops:** `Optional Matale Sri Muthumariamman Temple photo stop · Kandy Hotel Drop-Off`
  - **Meals:** `At leisure in Kandy`
  - **Drop-Off:** `Kandy Hotel`
  - **Schedule Story:** Pause briefly at Matale's intricately sculpted Sri Muthumariamman Kovil (optional) before winding back up into the cool evening air of Kandy, arriving comfortably at your hotel before dinner.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.
- Door-to-door Kandy hotel pickup and return (fuel & parking included).
- Early-start scheduling to optimize Sigiriya climbing temperatures and light.
- Chilled bottled water throughout the day.
- Zero forced Matale spice-garden or commission-shop detours.

#### What's Not Included
- Official UNESCO entrance tickets for Sigiriya Rock Fortress and Dambulla Cave Temple *(itemized transparently or pre-bundled on request)*.
- Optional certified on-site guide at Sigiriya.
- Lunch, refreshments, and voluntary gratuities.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax):** `From $115 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax):** `From $85 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax):** `From $65 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: The Matale road between Kandy and Sigiriya is famous for spice-garden detours — will we be taken to one?**
   **A:** Never unless you specifically request it. We respect your time and skip every commission stop so you enjoy Sigiriya and Dambulla unhurriedly.
2. **Q: Should we bring anything special for the Sigiriya climb and Dambulla caves?**
   **A:** Wear breathable clothing, sturdy walking shoes, sunglasses, and sunblock for Sigiriya. Bring a light scarf or shawl covering shoulders and knees — plus thin socks for hot stone steps — when entering Dambulla Cave Temple.

---

### 9. Kandy to Minneriya Tour
- **Slug:** `kandy-to-minneriya-tour`
- **Display Title:** `Kandy to Minneriya Tour`
- **Category:** `kandy-day` (`Kandy Day Tours`) · **Type:** `day`
- **Badge:** `THE GATHERING` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Kandy` (`kandy`), `Dambulla` (`dambulla`), `Minneriya` (`minneriya`)
- **Tagline:** `Pair gilded UNESCO cave sanctuaries in Dambulla with a private 4×4 afternoon jeep safari across Minneriya's ancient reservoir plains — home to Asia's greatest wild elephant gathering.`

#### Story
Built in the third century by King Mahasena, the vast Minneriya Tank still anchors one of the natural world's most extraordinary wildlife spectacles. As dry-zone waters recede between July and October, hundreds of wild Asian elephants — matriarchs, juveniles, and playful calves — converge on the lush exposed grass flats in what naturalists call "The Gathering." Even outside peak months, resident herds move gracefully across the Minneriya, Kaudulla, and Hurulu eco-corridor year-round.

Starting from Kandy at a comfortable morning hour lets you visit Dambulla's cliffside cave temples first, savor a relaxed local lunch in Habarana, and then transfer into a private 4×4 safari jeep precisely when the afternoon sun softens and wild elephant families emerge from the forest edge to drink and bathe.

#### At a Glance
- **Duration:** `Full Day (10–12 hrs)`
- **Start / End:** `Kandy Hotel Pickup & Return`
- **Driving Pace:** `Balanced Wildlife & Heritage Day · ~2.75 hrs each way (~105 km)`
- **Best Months:** `July – October (Peak "Gathering") · Year-Round via Minneriya / Kaudulla / Hurulu Eco-Park Corridor` · **seasonKeys:** `["may-sep", "year-round"]`
- **Ideal For:** `Wildlife photographers, families & ethical elephant lovers`

#### Highlights
- Witness free-roaming wild Asian elephant herds grazing and bathing along the shimmering shoreline of ancient Minneriya Tank.
- Smart seasonal wildlife routing: our trackers automatically select Minneriya, Kaudulla, or Hurulu Eco-Park based on live herd movement that week.
- Dedicated private 4×4 safari jeep with an ethical, unhurried local driver-tracker.
- Visit UNESCO Dambulla Royal Cave Temple en route before heading into the wildlife plains.
- Spot spotted deer, sambar, toque macaques, painted storks, and white-bellied sea eagles across wetland habitats.

#### Full-Day Schedule (4-Slot Day Tour Timeline)
- **Morning (`08:00 – 11:30` · Drive North from Kandy & Dambulla Cave Temple)**
  - **Drive:** `~2 hrs · ~72 km to Dambulla`
  - **Stops:** `Kandy Pickup · Dambulla Royal Cave Temple (UNESCO)`
  - **Meals:** `Morning tea or tropical fruit stop (own account)`
  - **Drop-Off:** `Continuing toward Habarana / Minneriya`
  - **Schedule Story:** Depart Kandy at a relaxed morning pace along the Matale valley. Arrive at Dambulla to ascend the stone terraces into its five ancient painted cave sanctuaries while the morning breeze still blows across the granite ridge.
- **Midday (`11:30 – 14:00` · Habarana Lunch & Live Herd Check)**
  - **Drive:** `~35 mins · ~28 km to Habarana`
  - **Stops:** `Habarana Countryside Lunch · Transfer to Private 4×4 Safari Jeep`
  - **Meals:** `Curated Habarana Sri Lankan lunch (own account)`
  - **Drop-Off:** `Entering Minneriya / Kaudulla Park Gate`
  - **Schedule Story:** Relax over a fragrant village lunch beneath the shade trees of Habarana while your chauffeur confirms the morning's wild herd sightings with our local park trackers — ensuring your private 4×4 enters whichever reservoir inside the Minneriya–Kaudulla corridor holds the largest natural gathering that day.
- **Afternoon (`14:15 – 17:45` · Private 4×4 Wild Elephant Safari at Minneriya)**
  - **Drive:** `~3.5 hrs inside the national park`
  - **Stops:** `Minneriya National Park (or Kaudulla / Hurulu Eco-Park depending on seasonal herd movement)`
  - **Meals:** `Chilled water & light snacks in jeep`
  - **Drop-Off:** `Returning to private AC vehicle at park gate`
  - **Schedule Story:** Roll quietly across open scrub and lake-edge meadows in your private 4×4 jeep. Watch multi-generational elephant families stroll down to the water's edge in golden late-afternoon light while cormorants, pelicans, and eagles wheel above the ancient king-built tank.
  - **Local Insider Note / Optional Upgrade:** Ask your host to arrange an early `06:30` Kandy start if you want to pair a quick Sigiriya Lion Rock climb in the morning with the Minneriya afternoon safari.
- **Evening (`17:45 – 20:30` · Evening Private Return to Kandy)**
  - **Drive:** `~2.75 hrs · ~105 km`
  - **Stops:** `Direct Private Return · Kandy Hotel Drop-Off`
  - **Meals:** `Optional tea pause en route (own account)`
  - **Drop-Off:** `Kandy Hotel`
  - **Schedule Story:** Rejoin your air-conditioned vehicle as twilight settles over the dry zone and unwind on the smooth evening climb back to your Kandy hotel.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide.
- Door-to-door Kandy hotel pickup and return (fuel & parking included).
- Dedicated private 4×4 safari jeep with local wildlife driver-tracker.
- Live seasonal park optimization across Minneriya, Kaudulla, and Hurulu Eco-Park.
- Chilled bottled water and our Zero Forced Tourist-Shop Detours Guarantee.

#### What's Not Included
- National Park official government entrance ticket & conservation fees *(itemized cleanly or pre-bundled on request)*.
- Dambulla Cave Temple entrance ticket.
- Lunch, personal beverages, and voluntary gratuities for your chauffeur and safari tracker.

#### Indicative Pricing (USD) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Private Sedan (1–2 pax + Private Jeep):** `From $130 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Luxury SUV / KDH Van (3–6 pax + Private Jeep):** `From $98 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)
- **Mini-Coach (7–12 pax + 2 Private Jeeps):** `From $80 pp` (`[INDICATIVE PLACEHOLDER — VERIFY]`)

#### Package-Specific FAQs
1. **Q: Are wild elephants visible at Minneriya outside the July–October "Gathering" months?**
   **A:** Yes. The same migratory herds roam freely between Minneriya National Park, neighboring Kaudulla National Park, and Hurulu Eco-Park throughout the year. Our local trackers check daily sightings and take you to the active reservoir with zero extra transport hassle.
2. **Q: Why is an afternoon safari better than a morning safari at Minneriya?**
   **A:** Elephants shelter inside cool forest shade during midday and emerge in largest numbers along the open lake shoreline between `14:30` and `17:45` to graze, drink, and bathe in soft golden light.

---

## Section C — Honeymoon Tour Packages (`honeymoon` · `type: "round"` · 2 Packages)

---

### 10. 07 Days Honeymoon Package
- **Slug:** `07-days-honeymoon-package`
- **Display Title:** `07 Days Honeymoon Package`
- **Category:** `honeymoon` (`Honeymoon Tours`) · **Type:** `round`
- **Badge:** `ROMANTIC ESCAPE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Ella` (`ella`), `Bentota` (`bentota`)
- **Tagline:** `An unhurried week designed purely for two — misty hill-country tea bungalows, the scenic highland railway to Ella, and golden Indian Ocean sunsets along quiet Bentota shores.`

#### Story
A Sri Lankan honeymoon shines brightest when the pace stays gentle. Rather than rushing across every corner of the island in seven days, this intimate loop focuses on Sri Lanka's most romantic contrast: four cool nights wrapped in highland mist, tea gardens, and scenic railway valleys, followed by two sun-warmed coastal nights beside Bentota's golden surf and quiet river lagoons.

With your own private air-conditioned vehicle and discreet chauffeur-guide, mornings begin whenever you wish — whether over single-origin Ceylon tea on a hillside veranda, watching a highland train cross the Nine Arch Bridge, or sharing a candlelit seafood dinner by the ocean. Every stay can be tailored from charming boutique retreats to five-star colonial planter bungalows.

#### At a Glance
- **Duration:** `7 Days / 6 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Unhurried · ~2.5–3.5 hrs on transfer days`
- **Best Months:** `November – April (Peak South-West Coast) · East Coast Swap Available May – Sep` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `Honeymooners, anniversary couples & boutique slow-travelers`

#### Highlights
- Intimate hillside evenings in royal Kandy, paired with strolls through Peradeniya Royal Botanical Gardens.
- High-grown tea estate tastings and misty colonial ambiance in cool Nuwara Eliya.
- Reserved scenic highland train journey from Nanu Oya to Ella while your luggage travels seamlessly by private car.
- Sunrise walks to Little Adam's Peak and golden-hour views over Ella's iconic Nine Arch Bridge.
- Two blissful Indian Ocean nights in Bentota with a private twilight mangrove lagoon cruise and optional beachfront candlelit dinner.

#### Day-by-Day Itinerary (Day 01 – Day 07)
- **Day 01 — Airport Welcome & Gentle Ascent to Royal Kandy**
  - **Route & Drive:** `CMB Airport → Kandy · ~3.5 hrs · ~115 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Scenic Kadugannawa Pass · Kandy Hills`
  - **Meals:** `Welcome Refreshments (Dinner optional / half-board upgrade)`
  - **Overnight:** `Kandy`
  - **Day Story:** Your private chauffeur greets you at Bandaranaike International Airport with chilled water and cool towels. Leave the coast smoothly behind as roads climb through emerald valleys to your hilltop sanctuary overlooking Kandy, leaving the evening free to unwind together.
  - **Optional Upgrade:** Private candlelit floral welcome setup arranged at your Kandy boutique hotel.
- **Day 02 — Royal Botanicals, Lakeside Strolls & Evening Temple Drums**
  - **Route & Drive:** `Local Kandy Exploration · ~30 mins total`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Spend an unhurried morning walking hand-in-hand beneath giant bamboo groves and rare orchid pavilions at Peradeniya Gardens. Return for a relaxed afternoon by the pool before visiting the candlelit Temple of the Sacred Tooth Relic during the serene evening drumming ceremony.
- **Day 03 — Waterfalls & Misty Tea Estates to Nuwara Eliya**
  - **Route & Drive:** `Kandy → Nuwara Eliya · ~2.5–3 hrs · ~78 km`
  - **Key Stops:** `Ramboda Falls · Working Ceylon Tea Factory · Gregory Lake`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Ascend into the cool heart of Ceylon tea country, pausing beside cascading Ramboda Falls and tasting freshly plucked white and black teas inside a working estate factory. Check into a characterful colonial heritage hotel or cozy tea bungalow for a fireside high tea as evening mist rolls across the hills.
  - **Optional Upgrade:** Private couple's afternoon high tea on the heritage lawn or a private estate tea-planter walk.
- **Day 04 — The Iconic Highland Train Journey to Ella**
  - **Route & Drive:** `Nanu Oya → Ella (Scenic Rail ~3 hrs; luggage transferred privately by car)`
  - **Key Stops:** `Nanu Oya Station · Highland Cloud-Forest Railway · Ella Gap`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Board Sri Lanka's celebrated highland train as it winds gently across misty ridges, viaducts, and tea-clad valleys toward Ella. Your chauffeur meets you effortlessly at Ella Station with your bags and whisks you to a boutique ridge lodge overlooking dramatic Ella Gap.
- **Day 05 — Little Adam's Peak, Nine Arch Bridge & Slow Highland Leisure**
  - **Route & Drive:** `Local Ella Exploration · ~20 mins total`
  - **Key Stops:** `Little Adam's Peak · Nine Arch Bridge · Ella Ridge Cafés`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Take an easy morning walk up Little Adam's Peak while soft golden light illuminates the valley floor, then watch the blue mountain train curve gracefully across the stone arches of the Nine Arch Bridge. Keep the afternoon wide open for a couple's Ayurvedic massage or quiet veranda views.
- **Day 06 — Descent to Golden Bentota Shores & Lagoon Sunset**
  - **Route & Drive:** `Ella → Bentota · ~4.5–5 hrs via Southern Expressway · ~245 km`
  - **Key Stops:** `Ravana Falls Photo Stop · Bentota Beach · Private Bentota River Sunset Cruise`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Day Story:** Pause briefly at Ravana Falls as you descend from the mountains onto the smooth Southern Expressway toward the Indian Ocean. Check into your beachfront sanctuary in Bentota and drift across golden-hour mangrove channels on a private riverboat just for two.
  - **Optional Upgrade:** Private starlit beach dinner or Geoffrey Bawa's Lunuganga Estate guided garden tour.
- **Day 07 — Slow Coastal Morning & Private Airport Farewell**
  - **Route & Drive:** `Bentota → CMB Airport · ~1.75–2 hrs via Expressway · ~110 km`
  - **Key Stops:** `Morning Beach Walk · Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Savor a barefoot final breakfast overlooking the waves before your chauffeur escorts you effortlessly up the expressway to Colombo Airport — or extend seamlessly by two extra nights in Galle or the Maldives.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide throughout all 7 days.
- 6 nights hand-picked romantic boutique or heritage accommodation in your chosen hotel tier with daily breakfast.
- Airport meet-and-greet at CMB with flight tracking, fuel, expressway tolls, and chauffeur lodging.
- Reserved Kandy–Ella / Nanu Oya–Ella scenic train ticket coordination (subject to railway release schedule).
- Complimentary bottled water daily, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners (unless upgraded to half-board), and personal beverages.
- Attraction entrance fees and optional experiences (river cruise, spa rituals, candlelit beach dining).
- Voluntary gratuities for chauffeur-guide and hotel staff.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $360 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $690 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,050 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,790 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Can we customize this honeymoon for May to September when the southwest coast is wetter?**
   **A:** Yes — during May through September we simply swap Bentota on Days 6–7 for the sun-drenched, glassy turquoise bays of Pasikudah or Trincomalee on the East Coast (or add an extra night so the drive feels just as unhurried).
2. **Q: Can you arrange honeymoon room touches, flower baths, or private beachfront dinners?**
   **A:** Gladly. Let us know your honeymoon or anniversary dates and we coordinate complimentary hotel welcome amenities plus bespoke private dining, spa rituals, or Bawa estate visits directly with each property.

---

### 11. 12 Days Sri Lanka Honeymoon Tour
- **Slug:** `12-days-sri-lanka-honeymoon-tour`
- **Display Title:** `12 Days Sri Lanka Honeymoon Tour`
- **Category:** `honeymoon` (`Honeymoon Tours`) · **Type:** `round`
- **Badge:** `BESTSELLER` · **Bestseller:** `true`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Sigiriya` (`sigiriya`), `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Ella` (`ella`), `Yala` (`yala`), `Mirissa` (`mirissa`), `Galle` (`galle`)
- **Tagline:** `The ultimate twelve-day island romance — ancient sky citadels, misty tea hills, starlit Yala safari camps, turquoise Mirissa coves, and candlelit evenings inside UNESCO Galle Fort.`

#### Story
Twelve days give a Sri Lanka honeymoon the rarest luxury of all: breathing room. This flagship romantic odyssey connects every celebrated mood of the island — serene arrival beside Negombo's lagoon, sunrise above fifth-century Sigiriya, sacred evenings in Kandy, colonial tea hills, the scenic highland railway into Ella, a private leopard safari in Yala, and three lingering coastal nights spanning Mirissa and historic Galle Fort.

Every transition is paced so you spend far more hours on private verandas, jungle tracks, and golden sands than on the highway. Travel discreetly in your own air-conditioned vehicle with a licensed local host who knows the quietest viewpoints, the finest boutique tea terraces, and exactly when to give you space.

#### At a Glance
- **Duration:** `12 Days / 11 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Relaxed & Balanced · ~2.5–3.5 hrs on transfer days with multi-night stays`
- **Best Months:** `November – April (Peak South Coast & Yala) · Seamless East Coast Variation May – Sep` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `Honeymooners seeking Sri Lanka's complete cultural, wildlife & coastal romance`

#### Highlights
- First-light climb of UNESCO Sigiriya Lion Rock paired with a tranquil jungle-lodge afternoon by the pool.
- Sacred temple atmosphere in Kandy and cool single-origin tea tastings across Nuwara Eliya's mountain estates.
- Iconic scenic highland rail journey into Ella with private luggage transfer and unhurried mountain views.
- Dedicated private 4×4 leopard and wild-elephant safari in Yala National Park with an atmospheric safari-lodge stay.
- Three languid Indian Ocean nights combining Mirissa's golden palm coves with UNESCO Galle Dutch Fort's boutique ramparts.

#### Day-by-Day Itinerary (Day 01 – Day 12)
- **Day 01 — Airport Welcome & Coastal Decompression in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beachfront Retreat`
  - **Meals:** `Welcome Refreshments`
  - **Overnight:** `Negombo`
  - **Day Story:** Touch down to a warm Sri Lankan greeting and arrive at your beachfront boutique stay in Negombo within twenty-five minutes. Shake off long-haul jet lag with an ocean-breeze swim and a quiet sunset dinner beside the waves.
- **Day 02 — Cultural Triangle Arrival & Jungle Sanctuary**
  - **Route & Drive:** `Negombo → Sigiriya · ~3.5 hrs · ~150 km`
  - **Key Stops:** `Dambulla Royal Cave Temple (UNESCO) · Sigiriya Forest Lodge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Day Story:** Head inland through lush coconut plantations, pausing at UNESCO Dambulla's cliffside painted cave temples before arriving at your secluded Sigiriya hideaway nestled among forest trees and lotus tanks.
- **Day 03 — Sunrise at Sigiriya Lion Rock & Afternoon Elephant Safari**
  - **Route & Drive:** `Local Sigiriya & Minneriya Corridor · ~45 mins`
  - **Key Stops:** `Sigiriya Lion Rock Fortress · Minneriya or Kaudulla Private 4×4 Safari (optional)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya`
  - **Day Story:** Ascend fifth-century Sigiriya at first light while mist wraps the jungle below and crowds remain scarce. Spend midday swimming or unwinding with a couple's spa ritual before an optional golden-hour elephant safari across nearby Minneriya reservoir.
  - **Optional Upgrade:** Dawn hot-air balloon flight floating silently over Sigiriya's ancient lakes (Nov–Apr).
- **Day 04 — Journey into Royal Kandy**
  - **Route & Drive:** `Sigiriya → Kandy · ~2.5 hrs · ~90 km`
  - **Key Stops:** `Matale Foothills · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Drive smoothly south into Sri Lanka's last royal capital, bypassing roadside tourist traps in favor of an unhurried afternoon overlooking Kandy Lake. Experience the candlelit evening ceremony at the Temple of the Sacred Tooth Relic as resonant drums fill the courtyard.
- **Day 05 — Botanical Gardens & Tea-Country Climb to Nuwara Eliya**
  - **Route & Drive:** `Kandy → Nuwara Eliya · ~2.75 hrs · ~78 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ramboda Falls · Working Ceylon Tea Estate`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Wander giant palm avenues and orchid houses at Peradeniya before climbing into cool tea-covered highlands. Stop by Ramboda Falls and sample fragrant single-origin teas at a heritage estate before settling into your Nuwara Eliya bungalow or colonial retreat.
- **Day 06 — Scenic Highland Railway to Ella**
  - **Route & Drive:** `Nanu Oya → Ella (Scenic Rail ~3 hrs; luggage transferred by private car)`
  - **Key Stops:** `Nanu Oya Station · Highland Blue Train · Ella Valley`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Step aboard one of the world's most poetic rail journeys, watching mist curl around pine ridges and cascading tea plantations from your window seat while your chauffeur meets you effortlessly at Ella Station.
- **Day 07 — Ella's Ridges, Nine Arch Bridge & Slow Mountain Afternoon**
  - **Route & Drive:** `Local Ella Touring · ~20 mins`
  - **Key Stops:** `Little Adam's Peak · Nine Arch Bridge · Secret Waterfall or Tea Terrace`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Walk gently to Little Adam's Peak in crisp morning light and linger by the stone arches of Nine Arch Bridge as the morning train passes. Spend the afternoon at total leisure on your mountain terrace overlooking Ella Gap.
- **Day 08 — Wild Descent to Yala Safari Country**
  - **Route & Drive:** `Ella → Yala · ~2.5–3 hrs · ~105 km`
  - **Key Stops:** `Ravana Falls · Yala Tented Camp or Safari Lodge · Evening Wilderness Quiet`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala`
  - **Day Story:** Descend through dramatic Ella Gap onto the golden dry plains of the southeast. Check into an atmospheric jungle lodge or luxury tented camp near Yala National Park, where lantern-lit bush dinners unfold beneath clear southern stars.
- **Day 09 — Private Dawn Yala Leopard Safari & Transfer to Mirissa**
  - **Route & Drive:** `Yala Safari (4 hrs) + Yala → Mirissa · ~2.5 hrs · ~120 km`
  - **Key Stops:** `Yala National Park Dawn 4×4 Game Drive · Southern Coastline · Mirissa Bay`
  - **Meals:** `Breakfast (packed safari breakfast or lodge return)`
  - **Overnight:** `Mirissa`
  - **Day Story:** Enter Yala at dawn in your private 4×4 jeep to track leopards, sloth bears, wild elephants, and coastal birdlife before the midday heat rises. After freshening up, cruise west along the sunny coast to your palm-fringed boutique sanctuary in Mirissa.
- **Day 10 — Unhurried Indian Ocean Day in Mirissa**
  - **Route & Drive:** `Rest Day · Zero Long Drives`
  - **Key Stops:** `Mirissa Secret Beach · Coconut Tree Hill · Optional Ethical Whale Cruise (Nov–Apr)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa`
  - **Day Story:** Wake to gentle waves with nothing mandatory on the schedule. Take a morning boat excursion in search of migrating blue whales (seasonal Nov–Apr), snorkel quiet reefs, or simply drift between sun loungers, turquoise surf, and a starlit beach seafood dinner.
- **Day 11 — Heritage Romance Inside UNESCO Galle Fort**
  - **Route & Drive:** `Mirissa → Galle · ~50 mins · ~36 km`
  - **Key Stops:** `Koggala Coast · UNESCO Galle Dutch Fort · Rampart Sunset Walk`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Day Story:** A short, breezy coastal hop brings you inside 17th-century Galle Fort. Check into a restored Dutch merchant-house boutique hotel, explore quiet courtyard art galleries and bookshops, and stroll the sea-facing ramparts from the lighthouse to Flag Rock at golden hour.
  - **Optional Upgrade:** Private farewell tasting dinner inside an atmospheric colonial mansion courtyard.
- **Day 12 — Fort Morning & Smooth Expressway Departure**
  - **Route & Drive:** `Galle → CMB Airport · ~2.25 hrs via Southern Expressway · ~155 km`
  - **Key Stops:** `Leisurely Fort Coffee · Private CMB Airport Transfer`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Enjoy fresh tropical fruit and Ceylon coffee in your fort courtyard before your chauffeur escorts you straight up the Southern Expressway to Colombo Airport — or onward to a seamless 90-minute Maldives extension.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 12 days.
- 11 nights curated romantic boutique, heritage, or luxury stays in your chosen tier with daily breakfast.
- Airport meet-and-greet at CMB, fuel, Southern Expressway tolls, and chauffeur accommodation.
- Dedicated private 4×4 safari jeep with local tracker in Yala National Park + highland train coordination.
- Daily chilled bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners (half-board or luxury all-inclusive available on request), and personal beverages.
- UNESCO heritage & Yala National Park entrance tickets *(itemized cleanly or pre-bundled on request)*.
- Optional experiences (hot-air ballooning, whale watching, private dinners, spa treatments) and voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $590 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $1,120 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,690 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $2,950 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Can we extend this 12-day honeymoon directly into a Maldives beach stay?**
   **A:** Yes — Colombo (CMB) connects directly to Malé in roughly 90 minutes. We coordinate your Galle expressway drop-off right to your onward Maldives flight with effortless timing.
2. **Q: Is the pace still relaxing even though we cover 8 regions in 12 days?**
   **A:** Yes. We deliberately anchor multi-night stays in Sigiriya, Ella, and the South Coast, keeping average drives to 2.5–3.5 hours so your honeymoon never feels like a rushed bus tour.

---

## Section D — Budget Tour Packages (`budget` · `type: "round"` · 6 Packages)

---

### 12. Sri Lanka 4 Days Budget Tour
- **Slug:** `sri-lanka-4-days-budget-tour`
- **Display Title:** `Sri Lanka 4 Days Budget Tour`
- **Category:** `budget` (`Budget Value Tours`) · **Type:** `round`
- **Badge:** `SMART VALUE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Colombo` (`colombo`), `Dambulla` (`dambulla`), `Sigiriya` (`sigiriya`), `Kandy` (`kandy`)
- **Tagline:** `Unlock Sri Lanka's UNESCO Cultural Triangle and royal hill capital in four smartly priced, privately chauffeured days — zero shared buses and zero hidden road fees.`

#### Story
Traveling on a sensible budget in Sri Lanka should never mean squeezing onto rushed group coaches or losing half your trip to commission shops. This streamlined four-day private circuit gives you your own air-conditioned vehicle, a licensed local chauffeur-guide, and clean, warmly run boutique guesthouses — letting you focus your time and budget on Sri Lanka's iconic heritage triangle.

From fifth-century Sigiriya Lion Rock and Dambulla's painted cave shrines to Kandy's lakeside Temple of the Sacred Tooth Relic and a breezy Colombo finale, every mile flows cleanly in one logical loop with zero wasted backtracking.

#### At a Glance
- **Duration:** `4 Days / 3 Nights`
- **Start / End:** `CMB Airport or Colombo Arrival & Departure`
- **Driving Pace:** `Active Short Break · ~2.5–3.5 hrs/day`
- **Best Months:** `Year-Round (Driest Dec – Sep)` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `Short-break travelers, solo/duo explorers & value-conscious couples`

#### Highlights
- Ascend UNESCO Sigiriya Lion Rock Fortress early to beat midday sun and crowds.
- Explore the five cliffside sanctuaries and ancient murals of UNESCO Dambulla Cave Temple.
- Witness evening temple drums at Sri Dalada Maligawa (Temple of the Sacred Tooth Relic) in Kandy.
- Walk the palm-lined avenues of Peradeniya Royal Botanical Gardens and Kandy Lake.
- Finish with a curated Colombo highlights loop before your airport transfer — all in a private AC car.

#### Day-by-Day Itinerary (Day 01 – Day 04)
- **Day 01 — Airport / Colombo Arrival to Sigiriya & Dambulla Caves**
  - **Route & Drive:** `CMB Airport / Colombo → Dambulla → Sigiriya · ~3.75 hrs · ~165 km`
  - **Key Stops:** `Dambulla Royal Cave Temple (UNESCO) · Sigiriya Foothills`
  - **Meals:** `At Leisure (Breakfast starts Day 02)`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Meet your private chauffeur-guide at CMB Airport or your Colombo hotel and drive northeast into the dry zone. Pause at Dambulla's gilded hilltop cave sanctuaries before checking into your clean, welcoming guesthouse near Sigiriya for a restful night.
- **Day 02 — Morning Sigiriya Lion Rock & Scenic Drive to Kandy**
  - **Route & Drive:** `Sigiriya → Kandy · ~2.5 hrs · ~90 km`
  - **Key Stops:** `Sigiriya Lion Rock Fortress · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Climb fifth-century Sigiriya right after breakfast to enjoy sweeping views over jungle-clad plains. After an unhurried local rice-and-curry lunch, ascend south into Kandy's cooler hills and attend the evocative evening ceremony at the Temple of the Sacred Tooth Relic.
  - **Optional Upgrade:** Swap Sigiriya's entrance fee for neighboring Pidurangala Rock for dramatic summit views at a fraction of the ticket cost.
- **Day 03 — Peradeniya Gardens & Return to Coastal Colombo**
  - **Route & Drive:** `Kandy → Colombo · ~3.5 hrs · ~115 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Bahirawakanda Viewpoint · Galle Face Green Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Day Story:** Stroll through Peradeniya's towering royal palms and spice groves before enjoying panoramic views over Kandy. Descend smoothly toward Colombo in time for a golden-hour walk along Galle Face Green and optional street-food tasting.
- **Day 04 — Colombo City Highlights & Airport Departure**
  - **Route & Drive:** `Colombo → CMB Airport · ~45–60 mins via Expressway · ~35 km`
  - **Key Stops:** `Gangaramaya Temple · Independence Square · Old Dutch Hospital · CMB Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Depending on your flight time, explore Gangaramaya Temple, Independence Memorial Hall, and the restored Dutch Hospital courtyard before a smooth expressway drop-off at Colombo Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 4 days.
- 3 nights clean, well-reviewed locally owned boutique/value hotels with daily breakfast (or chauffeur-only option).
- Airport pickup & drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.
- Daily bottled water in the vehicle and 24/7 local WhatsApp care.
- Zero forced spice-garden or commission-shop detours.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners, and personal beverages.
- Monument entrance tickets *(kept optional so budget travelers can pick paid icons or free/low-cost viewpoints)*.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $215 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique (Smart Value Default):** `From $365 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage:** `From $510 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $840 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Why are monument entrance tickets kept separate on budget tours?**
   **A:** Keeping attraction tickets optional gives you total control — for instance, you can choose between Sigiriya Lion Rock or budget-friendly Pidurangala Rock on the day without paying inflated bundled markups.
2. **Q: Is this a shared group bus tour?**
   **A:** Never. Every Ceylon Voyage Budget Value Tour is 100% private — your own air-conditioned car and dedicated chauffeur-guide at transparent local rates.

---

### 13. 5 Days Budget Tour
- **Slug:** `5-days-budget-tour`
- **Display Title:** `5 Days Budget Tour`
- **Category:** `budget` (`Budget Value Tours`) · **Type:** `round`
- **Badge:** `SMART VALUE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Sigiriya` (`sigiriya`), `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Colombo` (`colombo`)
- **Tagline:** `Experience Sri Lanka's classic triad — ancient Sigiriya, sacred Kandy, and cool Nuwara Eliya tea hills — in five smoothly paced, privately chauffeured days at honest local value.`

#### Story
Five days is the sweet spot for travelers wanting to see Sri Lanka shift from dry-zone rock fortresses to mist-draped highland tea estates without overspending. Starting smoothly near the airport in Negombo, this private circuit threads together Sigiriya's fifth-century sky palace, Kandy's royal temple traditions, and Nuwara Eliya's waterfalls and working tea factories before looping cleanly back to Colombo.

Every overnight stay is handpicked for genuine cleanliness, warm family hospitality, and peaceful locations — never cut-corner roadside motels — while your private air-conditioned vehicle and licensed chauffeur keep travel effortless from first mile to last.

#### At a Glance
- **Duration:** `5 Days / 4 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Balanced · ~2.5–4 hrs on transfer days`
- **Best Months:** `Year-Round (Driest Dec – Apr & Jul – Aug)` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `Value-conscious couples, friends & first-time visitors on a 5-day schedule`

#### Highlights
- Easy first night beside Negombo's breezy coast just 25 minutes from Colombo Airport.
- Sunrise ascent of Sigiriya Lion Rock (or panoramic Pidurangala Rock) plus Dambulla's gilded cave temples.
- Evening ceremonial drums at Kandy's UNESCO Temple of the Sacred Tooth Relic.
- Waterfall views at Ramboda and authentic single-origin tea tastings in cool Nuwara Eliya.
- Optional scenic descent via Kitulgala's emerald Kelani River valley back to Colombo.

#### Day-by-Day Itinerary (Day 01 – Day 05)
- **Day 01 — Airport Welcome & Relaxed Evening in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Lagoon & Beach Sunset`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Arrive smoothly and check into your breezy Negombo coastal guesthouse within half an hour of clearing customs. Rest up, enjoy a fresh seafood dinner by the shore, and prepare for your inland journey.
- **Day 02 — Cultural Triangle: Dambulla Caves & Sigiriya Rock**
  - **Route & Drive:** `Negombo → Dambulla → Sigiriya · ~3.5 hrs · ~150 km`
  - **Key Stops:** `Dambulla Cave Temple (UNESCO) · Sigiriya Lion Rock Fortress or Pidurangala Rock`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Depart after breakfast for the dry-zone plains. Visit Dambulla's serene cliffside caves at midday, then catch golden late-afternoon light atop Sigiriya Lion Rock (or climb neighboring Pidurangala for sweeping sunset vistas).
  - **Optional Upgrade:** Swap late afternoon for a private Minneriya wild elephant jeep safari and climb Sigiriya early on Day 03.
- **Day 03 — Journey South to Royal Kandy**
  - **Route & Drive:** `Sigiriya → Kandy · ~2.5 hrs · ~90 km`
  - **Key Stops:** `Kandy Lake · Peradeniya Royal Botanical Gardens · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Travel into the green central hills of Kandy, pausing for a peaceful walk through Peradeniya Botanical Gardens before attending the evocative evening ceremony at the Temple of the Sacred Tooth Relic.
- **Day 04 — Waterfalls & Ceylon Tea Country in Nuwara Eliya**
  - **Route & Drive:** `Kandy → Nuwara Eliya · ~2.75 hrs · ~78 km`
  - **Key Stops:** `Ramboda Falls · Working Ceylon Tea Factory · Gregory Lake & Colonial Post Office`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Wind upward through misty mountain bends past Ramboda Falls, tour a working tea estate to sip freshly brewed high-grown tea, and explore Nuwara Eliya's red-brick post office and cool lakefront promenade.
- **Day 05 — Emerald Valley Descent to Colombo & Departure**
  - **Route & Drive:** `Nuwara Eliya → Colombo / CMB Airport · ~4.5–5 hrs · ~175 km`
  - **Key Stops:** `Devon & St. Clair's Waterfalls · Kitulgala Valley View · Colombo Highlights / CMB Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Descend through dramatic tea gorges past twin cascades of Devon and St. Clair's Falls and the leafy Kelani River valley toward Colombo for a brief city orientation or direct airport departure.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 5 days.
- 4 nights clean, vetted boutique/value stays with daily breakfast (or chauffeur-only option).
- CMB Airport transfers, fuel, parking, tolls, and chauffeur accommodation.
- Chilled bottled water daily, 24/7 local WhatsApp support, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners, and personal beverages.
- Attraction entrance fees and optional jeep safaris or rafting in Kitulgala.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $255 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique (Smart Value Default):** `From $445 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage:** `From $640 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,080 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Can we swap Night 1 in Negombo to head straight to Sigiriya if our flight lands early in the morning?**
   **A:** Yes — if your flight touches down before `10:00 AM`, we can head directly to Sigiriya on Day 01 and gift you an extra night in Ella or Kandy at no extra driving stress.
2. **Q: Are local food stops budget-friendly along this route?**
   **A:** Very much so. Your chauffeur knows clean, authentic local rice-and-curry kitchens and roadside bakeries where fresh lunches cost just a few dollars — zero overpriced tourist buffets.

---

### 14. 4 Days City Budget Tour
- **Slug:** `4-days-city-budget-tour`
- **Display Title:** `4 Days City Budget Tour`
- **Category:** `budget` (`Budget Value Tours`) · **Type:** `round`
- **Badge:** `CITY & HERITAGE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Kandy` (`kandy`), `Galle` (`galle`), `Colombo` (`colombo`)
- **Tagline:** `Connect Sri Lanka's four distinct urban personalities — breezy Negombo, royal Kandy, Dutch-colonial Galle Fort, and cosmopolitan Colombo — in four easy, value-packed private days.`

#### Story
Not every traveler wants long rural drives or strenuous jungle climbs. This crisp four-day city-focused loop links Sri Lanka's four most characterful towns — Negombo's maritime fishing heritage, Kandy's sacred royal hills, Galle's walled 17th-century coastal fort, and Colombo's modern-meets-colonial waterfront — all stitched together seamlessly via Sri Lanka's modern expressways.

Ideal for short business extensions, regional weekenders, or architecture and food lovers, every leg keeps driving times gentle while delivering rich street life, courtyard cafés, living temples, and private AC comfort at an accessible price.

#### At a Glance
- **Duration:** `4 Days / 3 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Easy · Express-Linked Urban Hops (~1.5–3.5 hrs)`
- **Best Months:** `Year-Round (Sunniest South-West Nov – Apr)` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `Weekend breakers, business travelers, urban heritage & culinary explorers`

#### Highlights
- Arrive effortlessly in coastal Negombo with a relaxed lagoon and Dutch canal introduction.
- Discover Kandy's UNESCO Temple of the Sacred Tooth Relic, Kandy Lake, and Peradeniya Botanical Gardens.
- Stroll the cobbled streets, lighthouse bastions, and sunset ramparts of UNESCO Galle Dutch Fort.
- Explore Colombo's Gangaramaya Temple, Independence Square, Old Dutch Hospital, and Galle Face Green.
- Smart expressway routing maximizes city exploring time while keeping private costs honest.

#### Day-by-Day Itinerary (Day 01 – Day 04)
- **Day 01 — Airport Arrival, Negombo Lagoon & Climb to Royal Kandy**
  - **Route & Drive:** `CMB Airport → Negombo → Kandy · ~3.5 hrs · ~120 km`
  - **Key Stops:** `Negombo Fish Market / Dutch Canal Brief Pause · Scenic Climb to Kandy · Evening Temple Ceremony`
  - **Meals:** `At Leisure`
  - **Overnight:** `Kandy`
  - **Day Story:** Meet your chauffeur at CMB Airport, pause briefly along Negombo's coastal lagoon for fresh coffee or morning fishing scenes, then ascend into Kandy's royal hills in time for the atmospheric evening ceremony at the Temple of the Sacred Tooth Relic.
- **Day 02 — Kandy Botanicals to Coastal Galle Fort**
  - **Route & Drive:** `Kandy → Galle · ~4.25 hrs via Expressway · ~215 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Southern Expressway Drive · Galle Fort Sunset Ramparts`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Day Story:** Enjoy a crisp morning walk among Peradeniya's royal palms and orchid collections before sweeping south via expressway straight to the Indian Ocean. Step inside UNESCO Galle Fort by late afternoon for a golden-hour walk along the lighthouse ramparts.
- **Day 03 — Galle Fort Morning & Cosmopolitan Colombo**
  - **Route & Drive:** `Galle → Colombo · ~2 hrs via Southern Expressway · ~125 km`
  - **Key Stops:** `Galle Fort Pedlar Street & Dutch Church · Colombo Independence Square · Gangaramaya · Galle Face Green`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Day Story:** Spend a leisurely morning exploring Galle's bookshops, maritime museum, and heritage courtyards before gliding up the expressway to Colombo. Tour lakeside Gangaramaya Temple and finish with oceanfront sunset vibes at Galle Face Green.
  - **Optional Upgrade:** Evening guided Colombo street-food tuk-tuk tasting or contemporary Sri Lankan dinner at a Fort heritage courtyard.
- **Day 04 — Colombo Crafts & Smooth Airport Transfer**
  - **Route & Drive:** `Colombo → CMB Airport · ~45 mins via Expressway · ~35 km`
  - **Key Stops:** `Old Dutch Hospital · Cinnamon Gardens · CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Enjoy a slow final morning browsing ethical local tea boutiques or independent Sri Lankan design studios before your private expressway drop-off at Colombo Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 4 days.
- 3 nights thoughtfully chosen city boutique/value stays with daily breakfast (or chauffeur-only option).
- All fuel, city parking, and Southern/Airport Expressway tolls.
- Daily chilled bottled water and 24/7 Colombo WhatsApp concierge.
- Zero forced commercial showroom detours.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners, and personal beverages.
- Entrance tickets for Peradeniya Gardens, Temple of the Tooth, and optional museums.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $210 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique (Smart Value Default):** `From $360 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage:** `From $520 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $860 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Can this itinerary run in reverse (Colombo → Galle → Kandy → Airport) to suit our flight timing?**
   **A:** Yes. All Ceylon Voyage routes are 100% private and easily reversed if you prefer starting with coastal Galle or finishing closer to the airport.
2. **Q: Is Colombo traffic stressful on a city-focused tour?**
   **A:** Not with a local chauffeur. We time urban hops outside peak commuter hours and use expressways cleanly so your days feel smooth and unhurried.

---

### 15. 3 Days Budget Tour
- **Slug:** `3-days-budget-tour`
- **Display Title:** `3 Days Budget Tour`
- **Category:** `budget` (`Budget Value Tours`) · **Type:** `round`
- **Badge:** `SHORT ESCAPE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Colombo` (`colombo`), `Kandy` (`kandy`), `Bentota` (`bentota`)
- **Tagline:** `The perfect long-weekend or transit stopover — royal Kandy hills, golden Bentota river lagoons, and coastal Colombo in three effortless, privately chauffeured days.`

#### Story
Short on days yet eager to feel Sri Lanka's unmistakable contrast between misty royal foothills and palm-fringed Indian Ocean shores? This compact three-day private escape packs genuine atmosphere without exhausting highway marathons.

Climb into Kandy for sacred temple traditions and emerald botanical walks on Day 01, glide down to Bentota's warm golden beaches and tranquil mangrove channels on Day 02, and wrap up with Colombo's oceanfront heritage before your flight home.

#### At a Glance
- **Duration:** `3 Days / 2 Nights`
- **Start / End:** `CMB Airport or Colombo Arrival & Departure`
- **Driving Pace:** `Easy Short Loop · ~2–3.5 hrs on transfer days`
- **Best Months:** `Year-Round (Peak Beach Calm Nov – Apr)` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `Transit stopovers, regional weekend travelers & Maldives add-on guests`

#### Highlights
- Visit UNESCO-listed Sri Dalada Maligawa (Temple of the Sacred Tooth Relic) and stroll Kandy Lake.
- Explore Peradeniya Royal Botanical Gardens' iconic palm avenues and tropical orchid pavilions.
- Unwind beside Bentota's wide golden beach and optional peaceful mangrove river safari.
- Discover Colombo's colonial Fort courtyards, Gangaramaya Temple, and Galle Face sunset promenade.
- 100% private AC vehicle, transparent all-in transport pricing, and zero forced shop detours.

#### Day-by-Day Itinerary (Day 01 – Day 03)
- **Day 01 — Colombo / Airport Arrival to Royal Kandy**
  - **Route & Drive:** `CMB Airport / Colombo → Kandy · ~3.5 hrs · ~115 km`
  - **Key Stops:** `Optional Pinnawala Riverbank Elephant Observation · Kandy Lake · Evening Temple Ceremony`
  - **Meals:** `At Leisure`
  - **Overnight:** `Kandy`
  - **Day Story:** Meet your private host and ascend smoothly into Kandy's lush hills (with an optional respectful riverbank stop at Pinnawala to observe elephants bathing in the Maha Oya). Check into your cozy Kandy stay and witness evening rituals at the Temple of the Sacred Tooth Relic.
- **Day 02 — Peradeniya Gardens to Sun-Drenched Bentota Beach**
  - **Route & Drive:** `Kandy → Bentota · ~3.75 hrs · ~175 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Bentota Golden Beach · Optional Mangrove River Boat Safari`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Day Story:** Spend the cool morning walking Peradeniya's storied botanical avenues before descending to the palm-shaded coastline of Bentota. Drift along tranquil river mangroves in the late afternoon or simply unwind by the surf as sunset warms the horizon.
  - **Optional Upgrade:** Visit Geoffrey Bawa's lakeside modernist sanctuary at Lunuganga Estate nearby.
- **Day 03 — Coastal Morning, Colombo Highlights & Airport Departure**
  - **Route & Drive:** `Bentota → Colombo → CMB Airport · ~2 hrs total via Expressway · ~110 km`
  - **Key Stops:** `Kosgoda Sea-Turtle Conservation Visit (optional) · Colombo Fort & Gangaramaya · CMB Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Enjoy a relaxed seaside breakfast before gliding north to Colombo for a curated highlights sweep — Gangaramaya Temple, Independence Square, and Old Dutch Hospital — timed neatly to your flight check-in at CMB Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 3 days.
- 2 nights clean, locally curated boutique/value stays with daily breakfast (or chauffeur-only option).
- Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.
- Daily bottled water, 24/7 WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners, and personal beverages.
- Attraction entrance fees and optional Bentota riverboat safari.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $165 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique (Smart Value Default):** `From $275 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage:** `From $395 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $650 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Is 3 days enough to feel Sri Lanka if we are stopping over on our way to the Maldives?**
   **A:** Yes — this exact loop was designed for short stopovers, giving you both Sri Lanka's sacred hill culture and its palm-lined southern coast without tiring 6-hour drives.
2. **Q: Can we start directly from a Colombo hotel instead of the airport?**
   **A:** Absolutely — we pick up and drop off anywhere in Colombo, Negombo, or CMB Airport seamlessly.

---

### 16. 5 Days South and City Budget Tour
- **Slug:** `5-days-south-and-city-budget-tour`
- **Display Title:** `5 Days South and City Budget Tour`
- **Category:** `budget` (`Budget Value Tours`) · **Type:** `round`
- **Badge:** `COAST & CITY VALUE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Colombo` (`colombo`), `Bentota` (`bentota`), `Hikkaduwa` (`hikkaduwa`), `Galle` (`galle`), `Mirissa` (`mirissa`)
- **Tagline:** `Follow Sri Lanka's sunniest southern coastline from Bentota's quiet river estuaries and Hikkaduwa's coral reefs to UNESCO Galle Fort and Mirissa's turquoise bays — capped with vibrant Colombo.`

#### Story
For travelers who prefer golden beaches, warm coastal breezes, and colonial fort towns over winding mountain switchbacks, this five-day private southern arc delivers maximum ocean time at honest value. Every coastal hop stays short and scenic — leaving your days open for reef snorkeling, mangrove boat glides, slow café mornings inside Galle Fort, and sunset swims in Mirissa.

With expressway routing back to Colombo on Day 04, you also experience the capital's serene temples and oceanfront promenade before flying out — all in your own private air-conditioned vehicle with zero rushed group itineraries.

#### At a Glance
- **Duration:** `5 Days / 4 Nights`
- **Start / End:** `CMB Airport or Colombo Arrival & Departure`
- **Driving Pace:** `Relaxed · Short Coastal Hops (~45 mins–2 hrs)`
- **Best Months:** `November – April (Peak Calm Seas & Whale Season)` · **seasonKeys:** `["nov-apr"]`
- **Ideal For:** `Beach lovers, friends, couples & families seeking easy southern sun on a smart budget`

#### Highlights
- Glide through shaded mangrove tunnels on a Bentota or Madu River estuary boat ride.
- Snorkel clear reef shallows beside sea turtles at Hikkaduwa Marine Sanctuary (seasonal calm waters).
- Walk the 17th-century coral-stone ramparts, lighthouse, and heritage lanes of UNESCO Galle Dutch Fort.
- Unwind beside Mirissa's golden bay with optional seasonal blue-whale watching or Weligama beginner surfing.
- Conclude with Colombo's architectural landmarks and Galle Face Green sunset stroll.

#### Day-by-Day Itinerary (Day 01 – Day 05)
- **Day 01 — Airport Welcome & Coastal Relaxation in Bentota**
  - **Route & Drive:** `CMB Airport → Bentota · ~1.75 hrs via Expressway · ~105 km`
  - **Key Stops:** `Bentota Beach · Optional Bentota / Madu River Mangrove Safari`
  - **Meals:** `At Leisure`
  - **Overnight:** `Bentota`
  - **Day Story:** Bypass city traffic via the expressway and reach Bentota's quiet, golden stretch of sand in under two hours. Unwind by the waves or take a peaceful late-afternoon boat cruise beneath overhanging river mangroves.
- **Day 02 — Hikkaduwa Coral Reefs & UNESCO Galle Fort**
  - **Route & Drive:** `Bentota → Hikkaduwa → Galle · ~1.25 hrs · ~60 km`
  - **Key Stops:** `Kosgoda Sea-Turtle Conservation Hatchery · Hikkaduwa Coral Reefs · UNESCO Galle Fort Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Day Story:** Follow the palm-fringed coast south, stopping at an ethical turtle conservation project and Hikkaduwa's colorful shallow reefs for a swim or glass-bottom boat look. Arrive in Galle in time to wander the historic fort ramparts at sunset.
- **Day 03 — Golden Bays & Whale Waters of Mirissa**
  - **Route & Drive:** `Galle → Mirissa · ~50 mins · ~36 km`
  - **Key Stops:** `Weligama Stilt-Fishing Coast · Mirissa Beach · Coconut Tree Hill Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa`
  - **Day Story:** Hop smoothly down the coast to Mirissa's crescent bay. Try a gentle surf lesson in neighboring Weligama, snorkel the sheltered rock cove, or linger barefoot at a beach café watching fishermen haul in the evening catch.
  - **Optional Upgrade:** Early-morning ethical whale-watching cruise from Mirissa Harbour on Day 04 (Nov–Apr).
- **Day 04 — Mirissa Morning & Express Return to Colombo**
  - **Route & Drive:** `Mirissa → Colombo · ~2.5 hrs via Southern Expressway · ~150 km`
  - **Key Stops:** `Morning Beach Swim (or Whale Cruise) · Southern Expressway · Colombo Galle Face Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Day Story:** Enjoy a final southern morning by the turquoise water (or join a dawn whale-watching cruise) before taking the expressway north into Colombo. Stroll Galle Face Green at twilight and enjoy the capital's vibrant coastal dining.
- **Day 05 — Colombo Heritage Sweep & Airport Transfer**
  - **Route & Drive:** `Colombo → CMB Airport · ~45 mins · ~35 km`
  - **Key Stops:** `Gangaramaya Temple · Independence Square · Old Dutch Hospital · CMB Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Explore Colombo's quiet temples and colonial courtyards according to your flight schedule before your private expressway drop-off at Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 5 days.
- 4 nights well-located coastal and city boutique/value stays with daily breakfast (or chauffeur-only option).
- Airport pickup/drop-off, fuel, parking, and all Southern Expressway tolls.
- Daily bottled water, 24/7 Colombo WhatsApp support, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners, and personal beverages.
- Optional river boat charter, whale-watching cruise, snorkeling gear, or museum tickets.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $245 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique (Smart Value Default):** `From $430 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage:** `From $620 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,050 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: What if we want to visit during May to September when south-coast seas are rougher for swimming?**
   **A:** While Galle Fort and Bentota's river lagoons remain lovely year-round, swimming and whale watching peak between November and April. For May–September beach swimming, ask us to point you toward our sunlit **East Coast Tour Packages**.
2. **Q: Are stilt-fishermen photos mandatory paid stops along the Weligama coast?**
   **A:** Never — we tell you honestly upfront that roadside stilt fishermen often request a small photo tip, and we only pause if you would genuinely like to stop.

---

### 17. Sri Lanka 6 Days Budget Tour
- **Slug:** `sri-lanka-6-days-budget-tour`
- **Display Title:** `Sri Lanka 6 Days Budget Tour`
- **Category:** `budget` (`Budget Value Tours`) · **Type:** `round`
- **Badge:** `BESTSELLER` · **Bestseller:** `true`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Sigiriya` (`sigiriya`), `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Galle` (`galle`)
- **Tagline:** `The complete Sri Lanka sampler at smart private value — ancient Sigiriya, sacred Kandy, misty Nuwara Eliya tea estates, and UNESCO Galle Fort woven into six seamless days.`

#### Story
Our most popular value circuit proves you don't need two weeks — or a five-star budget — to experience Sri Lanka's extraordinary geographic variety. In six thoughtfully sequenced days, you climb a fifth-century sky citadel in the Cultural Triangle, feel Kandy's evening temple drums, sip fresh single-origin tea among Nuwara Eliya's waterfalls, and watch Indian Ocean waves crash against 17th-century Galle Fort.

Traveling exclusively in your own private air-conditioned car with a licensed Sri Lankan chauffeur-guide removes the friction of public transfers while keeping stays clean, charming, and transparently priced with zero forced tourist-shop detours.

#### At a Glance
- **Duration:** `6 Days / 5 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Balanced Island Loop · ~2.5–4.5 hrs on transfer days`
- **Best Months:** `Year-Round (Peak South Coast Sun Nov – Apr)` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `First-time visitors, couples & small families wanting all four Sri Lanka landscapes at smart value`

#### Highlights
- Easy coastal landing in Negombo followed by UNESCO Dambulla Caves and Sigiriya Lion Rock.
- Sacred evening temple rituals and Peradeniya Royal Botanical Gardens in historic Kandy.
- Misty Ramboda Waterfall and working Ceylon tea estate tasting in highland Nuwara Eliya.
- Golden sunset walks along the coral-stone ramparts and lighthouse of UNESCO Galle Fort.
- Direct Southern Expressway finish back to Colombo Airport with zero wasted travel hours.

#### Day-by-Day Itinerary (Day 01 – Day 06)
- **Day 01 — Airport Welcome & Negombo Coastal Evening**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beach & Lagoon`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Land to a calm private greeting and unwind within twenty-five minutes at your welcoming Negombo beachfront guesthouse — ideal for resting after your flight before heading inland.
- **Day 02 — Dambulla Cave Temple & Sigiriya Lion Rock**
  - **Route & Drive:** `Negombo → Dambulla → Sigiriya · ~3.5 hrs · ~150 km`
  - **Key Stops:** `Dambulla Royal Cave Temple (UNESCO) · Sigiriya Lion Rock Fortress or Pidurangala Rock`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Journey northeast into the ancient Cultural Triangle. Explore Dambulla's gilded rock caverns before climbing fifth-century Sigiriya (or neighboring Pidurangala Rock) as soft afternoon light illuminates the jungle horizon.
- **Day 03 — Ancient Plains to Sacred Royal Kandy**
  - **Route & Drive:** `Sigiriya → Kandy · ~2.5 hrs · ~90 km`
  - **Key Stops:** `Kandy Lake · Peradeniya Botanical Gardens · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Drive smoothly south into Kandy's terraced hills, pausing amid giant royal palms at Peradeniya Gardens before stepping barefoot into the Temple of the Sacred Tooth Relic for the candlelit evening ceremony.
- **Day 04 — Waterfalls & Ceylon Tea Country in Nuwara Eliya**
  - **Route & Drive:** `Kandy → Nuwara Eliya · ~2.75 hrs · ~78 km`
  - **Key Stops:** `Ramboda Falls · Working Ceylon Tea Factory · Gregory Lake & Heritage Post Office`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Climb through cool mist past Ramboda Falls into Sri Lanka's high-grown tea heartland. Tour a working estate factory, taste crisp single-origin Ceylon tea, and stroll Nuwara Eliya's colonial town center and lakefront.
- **Day 05 — Highlands to Indian Ocean Ramparts at Galle Fort**
  - **Route & Drive:** `Nuwara Eliya → Galle · ~4.75–5 hrs via Ella/Southern Expressway · ~240 km`
  - **Key Stops:** `Scenic Highland Descent · Ravana Falls Photo Pause · UNESCO Galle Dutch Fort Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Day Story:** Descend from misty hills onto sunny southern plains and sweep straight into UNESCO-listed Galle Dutch Fort. Arrive with time to stroll the grass-lined sea ramparts from Flag Rock to the white lighthouse as the sun dips into the Indian Ocean.
  - **Optional Upgrade:** Pause en route at Udawalawe National Park for a 3-hour private wild elephant 4×4 safari.
- **Day 06 — Galle Fort Morning & Express Airport Departure**
  - **Route & Drive:** `Galle → CMB Airport · ~2.25 hrs via Southern Expressway · ~155 km`
  - **Key Stops:** `Pedlar Street & Maritime Heritage Walk · Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Enjoy a slow final morning over coffee inside Galle's cobbled lanes before gliding directly up the Southern Expressway to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 6 days.
- 5 nights vetted boutique/value stays across Negombo, Sigiriya, Kandy, Nuwara Eliya & Galle with daily breakfast (or chauffeur-only option).
- CMB Airport transfers, fuel, parking, all expressway tolls, and chauffeur accommodation.
- Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners, and personal beverages.
- Attraction entrance fees *(itemized transparently on your quote or pre-bundled on request)*.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $295 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique (Smart Value Default):** `From $520 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage:** `From $760 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,290 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Can we swap Night 1 in Negombo for an overnight stay in Ella so we can ride the scenic train?**
   **A:** Yes! If your flight lands in the morning, we can head straight toward Sigiriya on Day 01 and add a dedicated overnight in Ella between Nuwara Eliya and Galle so you enjoy the famous highland train leg.
2. **Q: Are the 3★ hotels clean and safe for families and solo female travelers?**
   **A:** Yes. We personally vet every 3★ guesthouse and boutique property for spotless rooms, dependable air conditioning/hot water, warm hosts, and safe neighborhoods.

---

## Section E — Cultural & Ramayana Tour Packages (`ramayana` [4] & `cultural` [2] · `type: "round"` · 6 Packages)

---

### 18. 5 Days Ramayana Tour
- **Slug:** `5-days-ramayana-tour`
- **Display Title:** `5 Days Ramayana Tour`
- **Category:** `ramayana` (`Ramayana Trail Tours`) · **Type:** `round`
- **Badge:** `SACRED TRAIL` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Colombo` (`colombo`), `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Ella` (`ella`)
- **Tagline:** `A serene five-day private pilgrimage connecting Sri Lanka's revered western and misty highland Ramayana sanctuaries — gently paced around temple pooja timings for families and elders.`

#### Story
Across Sri Lanka's misty mountains and ancient coastal towns, living shrines preserve chapters of the Ramayana epic in daily prayer, fragrant camphor, and centuries-old oral heritage. This focused five-day private pilgrimage brings together the essential highland and western sanctuaries — from Munneswaram and Manavari along the northwest coast to Sri Bhakta Hanuman in Ramboda, Seetha Amman Temple in Nuwara Eliya, Divurumpola, and Colombo's Vibhishana shrine at Kelaniya.

Thoughtfully designed for multi-generational families and senior pilgrims, every day balances sacred darshan with comfortable AC highway travel, ample rest intervals, and pure vegetarian or Satvik dining arrangements whenever requested — with zero commercial detours.

#### At a Glance
- **Duration:** `5 Days / 4 Nights`
- **Start / End:** `CMB Airport or Colombo Arrival & Departure`
- **Driving Pace:** `Gentle & Elder-Friendly · ~2.5–3.5 hrs on transfer days`
- **Best Months:** `Year-Round (Crispest Highland Skies Dec – Apr & Jul – Aug)` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `Pilgrims, multi-generational families & elders seeking the core Ramayana circuit`

#### Highlights
- Offer prayers at ancient Munneswaram Temple and Manavari Temple (housing the first Ramalingam).
- Visit the peaceful hillside Sri Bhakta Hanuman Temple in Ramboda overlooking the Kotmale Valley.
- Experience darshan beside the stream at Seetha Amman Kovil and nearby Ashok Vatika (Hakgala Gardens) in Nuwara Eliya.
- Pause in quiet reverence at Divurumpola (the sacred Agni Pariksha site) and Ravana Falls near Ella.
- Conclude with Kelaniya Raja Maha Vihara (Vibhishana Shrine) and Panchamuga Anjaneyar Temple in Colombo.

#### Day-by-Day Itinerary (Day 01 – Day 05)
- **Day 01 — Airport Welcome, Munneswaram & Manavari to Royal Kandy**
  - **Route & Drive:** `CMB Airport → Chilaw (Munneswaram/Manavari) → Kandy · ~4.25 hrs · ~170 km`
  - **Key Stops:** `Munneswaram Temple · Manavari Temple · Scenic Drive to Kandy`
  - **Meals:** `Pure Vegetarian Meal Stops Available on Request`
  - **Overnight:** `Kandy`
  - **Day Story:** Meet your courteous local chauffeur-guide at CMB Airport and travel north to Chilaw for quiet morning darshan at Munneswaram Shiva Temple and nearby Manavari Temple, venerated as the site where Lord Rama installed his first Shiva Lingam. Continue inland through green coconut valleys to rest overnight in Kandy.
- **Day 02 — Kandy Sacred Heritage & Ramboda Hanuman to Nuwara Eliya**
  - **Route & Drive:** `Kandy → Ramboda → Nuwara Eliya · ~3 hrs · ~80 km`
  - **Key Stops:** `Temple of the Sacred Tooth Relic · Sri Bhakta Hanuman Temple (Ramboda) · Gayatri Peedam`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Begin with a respectful morning visit to Kandy's Temple of the Sacred Tooth Relic before ascending into the cool hills of Ramboda for darshan at Sri Bhakta Hanuman Temple, managed by the Chinmaya Mission. Arrive in misty Nuwara Eliya and pause for evening prayers at Gayatri Peedam.
- **Day 03 — Seetha Amman Temple, Ashok Vatika & Divurumpola to Ella**
  - **Route & Drive:** `Nuwara Eliya → Hakgala → Welimada → Ella · ~2.5 hrs · ~65 km`
  - **Key Stops:** `Seetha Amman Kovil (Seetha Eliya) · Ashok Vatika (Hakgala) · Divurumpola Temple · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Spend an unhurried morning at Seetha Amman Temple beside the clear mountain stream believed to have comforted Devi Sita, followed by nearby Hakgala Botanical Gardens (traditionally linked with Ashok Vatika). Continue to tranquil Divurumpola under its sacred Bodhi tree before descending toward Ella past cascading Ravana Falls.
  - **Optional Upgrade:** Gentle short walk to Ella's viewpoints or an evening Ayurvedic foot-relaxation ritual for senior guests.
- **Day 04 — Ella Highlands to Colombo Sacred Shrines**
  - **Route & Drive:** `Ella → Colombo · ~5 hrs via Southern Expressway · ~235 km`
  - **Key Stops:** `Ravana Cave Exterior View · Panchamuga Anjaneyar Temple (Kalubowila) · Colombo`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Day Story:** After a calm highland breakfast, glide south and west via expressway into Colombo. Attend evening aarti at Sri Panchamuga Anjaneyar Temple — celebrated for its five-faced Hanuman sanctum and chariot festival — before retiring comfortably in the capital.
- **Day 05 — Kelaniya Vibhishana Shrine & Airport Farewell**
  - **Route & Drive:** `Colombo → Kelaniya → CMB Airport · ~1.25 hrs · ~42 km`
  - **Key Stops:** `Kelaniya Raja Maha Vihara (Vibhishana Shrine) · Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Visit historic Kelaniya Raja Maha Vihara on the Kelani riverbank, revered for its shrine to King Vibhishana and magnificent Buddhist murals, before a smooth, timely transfer to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and respectful English-speaking chauffeur-guide familiar with temple pooja timings (Tamil/Hindi-speaking guide available on request).
- 4 nights clean, elder-friendly 3★, 4★, or 5★ accommodations with daily breakfast (pure vegetarian breakfast noted in advance).
- Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur lodging.
- Curated pure-vegetarian / South Indian restaurant recommendations at every hub.
- Daily chilled bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners (pure-veg half-board available on request), and personal temple offerings/archana fees.
- Entrance tickets to optional non-shrine botanical or heritage sites (e.g., Hakgala Gardens, Temple of the Tooth).
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $265 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $465 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $675 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,120 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: What is the dress code for Ramayana temples in Sri Lanka?**
   **A:** Modest, respectful attire covering shoulders and legs below the knees is required at both Hindu kovils and Buddhist viharas (traditional Indian wear or light linen trousers/long skirts are ideal). Footwear and hats are removed before entering temple grounds; bring thin socks for warm stone courtyards.
2. **Q: Can you guarantee pure vegetarian or Jain meals along the route?**
   **A:** Yes. We coordinate pure-vegetarian breakfast options with every hotel and guide you to trusted pure-vegetarian South Indian and Sri Lankan eateries across Colombo, Kandy, Nuwara Eliya, and Ella.

---

### 19. 7 Days Ramayana Tour
- **Slug:** `7-days-ramayana-tour`
- **Display Title:** `7 Days Ramayana Tour`
- **Category:** `ramayana` (`Ramayana Trail Tours`) · **Type:** `round`
- **Badge:** `BESTSELLER` · **Bestseller:** `true`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Ella` (`ella`), `Colombo` (`colombo`)
- **Tagline:** `An unhurried seven-day Ramayana pilgrimage adding restful coastal landing in Negombo, southern coastal shrines at Seenigama and Rumassala, and serene highland temples.`

#### Story
Adding two extra days transforms the core Ramayana pilgrimage into a deeply restorative journey. Instead of rushing straight from your flight to distant shrines, you begin with a peaceful coastal night in Negombo before visiting Munneswaram and Manavari fresh the next morning — then moving gracefully into Kandy, Ramboda, Nuwara Eliya, and Ella at a truly senior-friendly pace.

This seven-day route also extends southward to Sri Lanka's dramatic southern coastline, visiting Kataragama's revered riverside precinct (optional add-on), Rumassala's Sanjeevani hill overlooking Galle Bay, and Colombo's ancient Kelaniya and Panchamuga Anjaneyar shrines.

#### At a Glance
- **Duration:** `7 Days / 6 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Unhurried & Senior-Friendly · ~2.5–3.5 hrs on transfer days`
- **Best Months:** `Year-Round (Sunniest South & Hills Dec – Apr)` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `Families, senior pilgrims & spiritual travelers wanting unhurried pooja timings`

#### Highlights
- Restful arrival night in Negombo just 25 minutes from CMB Airport before beginning temple visits.
- Revered morning darshan at Munneswaram Shiva Temple and Manavari Ramalingam shrine.
- Two unhurried highland nights in cool Nuwara Eliya covering Ramboda Hanuman, Gayatri Peedam, Seetha Amman Kovil, and Ashok Vatika.
- Sacred Divurumpola, Ravana Falls, and peaceful mountain vistas in Ella.
- Southern coastal Ramayana legends at Rumassala (Sanjeevani Hill) and Colombo's Kelaniya & Panchamuga Anjaneyar temples.

#### Day-by-Day Itinerary (Day 01 – Day 07)
- **Day 01 — Airport Welcome & Calm Coastal Arrival in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beachfront Check-In`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Arrive smoothly and check into your comfortable Negombo stay within half an hour. Rest after your flight and enjoy a calm evening by the Indian Ocean before beginning your pilgrimage refreshed.
- **Day 02 — Munneswaram & Manavari Temples to Royal Kandy**
  - **Route & Drive:** `Negombo → Chilaw → Kandy · ~4 hrs · ~165 km`
  - **Key Stops:** `Munneswaram Temple · Manavari Temple · Kandy Lake Evening`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Visit ancient Munneswaram and Manavari temples during peaceful morning pooja hours, then travel inland through lush valleys to Kandy. Attend evening ceremonies at the Temple of the Sacred Tooth Relic at your own gentle pace.
- **Day 03 — Kandy Foothills & Ramboda Hanuman to Nuwara Eliya**
  - **Route & Drive:** `Kandy → Ramboda → Nuwara Eliya · ~3 hrs · ~80 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens (optional) · Sri Bhakta Hanuman Temple · Ramboda Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Stroll Peradeniya's shaded avenues before ascending into emerald tea hills to pay respects at Ramboda's Sri Bhakta Hanuman Temple overlooking the valley. Settle into cool, misty Nuwara Eliya for two restful nights.
- **Day 04 — Seetha Amman Temple, Ashok Vatika & Gayatri Peedam**
  - **Route & Drive:** `Local Nuwara Eliya Shrine Circuit · ~45 mins total`
  - **Key Stops:** `Seetha Amman Kovil · Hakgala Gardens (Ashok Vatika) · Gayatri Peedam · Gregory Lake`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** With no hotel checkout today, linger quietly at Seetha Amman Temple beside the mountain stream and admire Hakgala's cloud-forest gardens. Spend the afternoon at Gayatri Peedam and enjoy a peaceful lakeside walk or warm Ceylon tea.
- **Day 05 — Divurumpola & Ravana Falls to Mountain Ella**
  - **Route & Drive:** `Nuwara Eliya → Welimada → Ella · ~2.5 hrs · ~65 km`
  - **Key Stops:** `Divurumpola Sacred Site · Nine Arch Bridge View · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Pause in stillness at Divurumpola Temple, venerated in local tradition as the Agni Pariksha site, before arriving in breezy Ella to view the stone Nine Arch Bridge and cascading Ravana Falls.
  - **Optional Upgrade:** Scenic short highland rail ride from Nanu Oya to Ella while your luggage goes privately by car.
- **Day 06 — Rumassala Sanjeevani Hill & Express Drive to Colombo**
  - **Route & Drive:** `Ella → Galle (Rumassala) → Colombo · ~5.5 hrs via Southern Expressway · ~295 km`
  - **Key Stops:** `Rumassala Hill & Japanese Peace Pagoda (Sanjeevani Legend) · Galle Fort Brief Walk · Colombo`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Day Story:** Descend to the southern coast to visit verdant Rumassala headland — associated in Sri Lankan folklore with rare medicinal herbs dropped from Hanuman's Sanjeevani peak — before cruising swiftly up the Southern Expressway to Colombo.
- **Day 07 — Kelaniya, Panchamuga Anjaneyar & Airport Farewell**
  - **Route & Drive:** `Colombo → Kelaniya → CMB Airport · ~1.5 hrs · ~48 km`
  - **Key Stops:** `Sri Panchamuga Anjaneyar Temple · Kelaniya Raja Maha Vihara (Vibhishana Shrine) · CMB Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Complete your spiritual circuit with morning darshan at Panchamuga Anjaneyar Temple and ancient Kelaniya Vihara before your private transfer to Colombo Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide (Tamil/Hindi-speaking guide available on request).
- 6 nights comfortable, elder-friendly accommodations in your chosen tier with daily breakfast.
- CMB Airport transfers, fuel, parking, expressway tolls, and chauffeur accommodation.
- Pure-vegetarian / Satvik restaurant coordination across every stop.
- Daily bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners (pure-veg half-board upgrade available), and personal temple offerings.
- Optional non-shrine monument/garden entrance fees and voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $365 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $650 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $960 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,640 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Is the walk up to Ravana Cave mandatory for older family members?**
   **A:** Not at all — Ravana Cave involves steep, uneven hillside steps, so we treat it strictly as an optional climb for fit travelers while elders enjoy scenic Ravana Falls and tranquil Divurumpola with easy access.
2. **Q: Can we include Kataragama Temple on Day 05 or 06?**
   **A:** Yes — we can easily adjust Night 5 to stay near Kataragama so your family can experience the deeply atmospheric evening pooja at Ruhunu Maha Kataragama Devalaya.

---

### 20. 8 Days Ramayana Tour
- **Slug:** `8-days-ramayana-tour`
- **Display Title:** `8 Days Ramayana Tour`
- **Category:** `ramayana` (`Ramayana Trail Tours`) · **Type:** `round`
- **Badge:** `EAST & HIGHLANDS` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Trincomalee` (`trincomalee`), `Sigiriya` (`sigiriya`), `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Ella` (`ella`)
- **Tagline:** `Pair the dramatic clifftop Thirukoneswaram Kovil and Shankari Devi Shakti Peetham in Trincomalee with Sigiriya's ancient plateau and every sacred highland Ramayana sanctuary.`

#### Story
For pilgrims who wish to stand atop Swami Rock in Trincomalee — where dramatic cliffs plunge into the turquoise Indian Ocean beneath the gilded spires of Thirukoneswaram Kovil — this eight-day private journey weaves the sacred northeast coast seamlessly with Sri Lanka's Cultural Triangle and misty hill-country shrines.

From Munneswaram and Manavari across to Trincomalee's Shankari Devi Shakti Peetham and Kanniya hot springs, southward via Sigiriya and royal Kandy into Ramboda, Seetha Amman Kovil, and Ella, every driving leg stays balanced while respecting temple opening times and serene prayer rhythms.

#### At a Glance
- **Duration:** `8 Days / 7 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Balanced Pilgrimage Loop · ~3–4.5 hrs on transfer days`
- **Best Months:** `Year-Round (Sunniest Trincomalee Coast Feb – Sep)` · **seasonKeys:** `["may-sep", "year-round"]`
- **Ideal For:** `Pilgrims prioritizing Thirukoneswaram Shakti Peetham alongside highland Ramayana sites`

#### Highlights
- Offer prayers at clifftop Thirukoneswaram Temple & Shankari Devi Shakti Peetham overlooking Trincomalee Bay.
- Visit the historic Kanniya Hot Wells and enjoy calm coastal views along Nilaveli's white sands.
- Combine UNESCO Sigiriya Lion Rock & Dambulla Cave Temple with sacred Matale and Kandy heritage.
- Experience darshan at Sri Bhakta Hanuman (Ramboda), Gayatri Peedam, Seetha Amman Kovil, and Ashok Vatika.
- Conclude via tranquil Divurumpola, Ella's Ravana Falls, and Colombo's Kelaniya Vibhishana shrine.

#### Day-by-Day Itinerary (Day 01 – Day 08)
- **Day 01 — Airport Welcome & Restful Evening in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beach Check-In`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Land gently into Sri Lanka with a swift private transfer to Negombo, allowing everyone to rest comfortably ahead of the sacred northeast journey.
- **Day 02 — Munneswaram & Manavari to Sunlit Trincomalee**
  - **Route & Drive:** `Negombo → Chilaw → Trincomalee · ~5 hrs · ~255 km`
  - **Key Stops:** `Munneswaram Shiva Temple · Manavari Temple · Trincomalee Coastal Check-In`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** Morning darshan at ancient Munneswaram and Manavari before crossing the peaceful northern plains into Trincomalee. Unwind by the eastern sea as gentle ocean breezes welcome you.
- **Day 03 — Thirukoneswaram Shakti Peetham & Kanniya Hot Wells to Sigiriya**
  - **Route & Drive:** `Trincomalee → Sigiriya · ~2.25 hrs · ~100 km`
  - **Key Stops:** `Thirukoneswaram Kovil & Shankari Devi Shakti Peetham · Ravana's Cleft · Kanniya Seven Hot Wells`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Begin early atop Swami Rock inside Fort Frederick to attend morning pooja at clifftop Thirukoneswaram Kovil and the adjacent Shankari Devi Shakti Peetham, accompanied by gentle spotted deer wandering the headland. After visiting the historic Kanniya Hot Wells, drive inland to tranquil Sigiriya.
- **Day 04 — Sigiriya Heritage & Royal Kandy**
  - **Route & Drive:** `Sigiriya → Dambulla → Kandy · ~2.75 hrs · ~95 km`
  - **Key Stops:** `Sigiriya Lion Rock (optional climb or moat view) · Dambulla Cave Temple · Kandy Temple of the Tooth`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Explore ancient Sigiriya (either climbing the fortress or admiring its dramatic silhouette from the royal water gardens) and Dambulla's gilded cave temples before ascending into Kandy for evening temple ceremonies.
- **Day 05 — Ramboda Hanuman & Tea Hills to Nuwara Eliya**
  - **Route & Drive:** `Kandy → Ramboda → Nuwara Eliya · ~3 hrs · ~80 km`
  - **Key Stops:** `Sri Bhakta Hanuman Temple (Ramboda) · Ramboda Falls · Gayatri Peedam`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Climb into crisp highland air for serene prayers at Ramboda's Sri Bhakta Hanuman Temple, pause beside Ramboda Falls, and settle into colonial Nuwara Eliya for evening darshan at Gayatri Peedam.
- **Day 06 — Seetha Amman Kovil, Ashok Vatika & Divurumpola to Ella**
  - **Route & Drive:** `Nuwara Eliya → Welimada → Ella · ~2.5 hrs · ~65 km`
  - **Key Stops:** `Seetha Amman Kovil · Hakgala Gardens (Ashok Vatika) · Divurumpola · Ravana Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Spend unhurried time in prayer at Seetha Amman Temple beside the clear mountain stream and stroll nearby Hakgala Gardens. Continue via sacred Divurumpola to your hillside retreat in Ella overlooking the valley.
- **Day 07 — Ella to Colombo Shrines (Panchamuga Anjaneyar)**
  - **Route & Drive:** `Ella → Colombo · ~5 hrs via Southern Expressway · ~235 km`
  - **Key Stops:** `Scenic Highland Descent · Sri Panchamuga Anjaneyar Temple · Colombo`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Day Story:** Descend onto the Southern Expressway for a smooth drive back to Colombo, arriving in time for evening aarti at Sri Panchamuga Anjaneyar Temple and a relaxed final dinner.
- **Day 08 — Kelaniya Vibhishana Shrine & Airport Departure**
  - **Route & Drive:** `Colombo → Kelaniya → CMB Airport · ~1.25 hrs · ~42 km`
  - **Key Stops:** `Kelaniya Raja Maha Vihara (Vibhishana Shrine) · Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Offer closing prayers at Kelaniya's revered riverside sanctuary before your seamless private transfer to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide (Tamil/Hindi guide available on request).
- 7 nights carefully selected hotels across Negombo, Trincomalee, Sigiriya, Kandy, Nuwara Eliya, Ella & Colombo with daily breakfast.
- CMB Airport transfers, fuel, parking, expressway tolls, and chauffeur lodging.
- Pure-vegetarian meal guidance at every regional stop.
- Daily chilled bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners (pure-veg half-board available on request), and temple archana/pooja offerings.
- Optional UNESCO monument tickets (Sigiriya, Dambulla, Temple of the Tooth) and voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $410 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $740 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,090 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,880 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: What are the pooja timings at Thirukoneswaram Kovil in Trincomalee?**
   **A:** Thirukoneswaram typically welcomes devotees from early morning (`~06:00–13:00`) and late afternoon (`~16:00–20:00`), with midday closure in between. We time your morning visit on Day 03 comfortably for crisp sea air and serene morning rituals.
2. **Q: Does Trincomalee stay pleasant year-round for temple visits?**
   **A:** Yes — Thirukoneswaram Temple is open year-round. Coastal sunshine and calm blue seas peak from February through September, while brief northeast showers occur mainly in November–December.

---

### 21. 11 Days Ramayana Tour
- **Slug:** `11-days-ramayana-tour`
- **Display Title:** `11 Days Ramayana Tour`
- **Category:** `ramayana` (`Ramayana Trail Tours`) · **Type:** `round`
- **Badge:** `COMPLETE CIRCUIT` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Mannar` (`mannar`), `Anuradhapura` (`anuradhapura`), `Trincomalee` (`trincomalee`), `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Ella` (`ella`), `Colombo` (`colombo`)
- **Tagline:** `The complete, unhurried island-wide Ramayana pilgrimage — from Mannar's sacred Thiruketheeswaram and Ram Setu sands to Trincomalee's Shakti Peetham, ancient Anuradhapura, and misty highland shrines.`

#### Story
Designed for devotees who wish to experience Sri Lanka's fullest sacred geography without ever feeling hurried, this eleven-day private pilgrimage reaches all the way to the wind-swept northwest peninsula of Mannar — home to revered Pancha Ishwaram shrine Thiruketheeswaram and the slender sandbars of Talaimannar facing India's Rameswaram across Ram Setu (Adam's Bridge).

From Mannar, your private journey sweeps gracefully through UNESCO sacred Anuradhapura, clifftop Thirukoneswaram in Trincomalee, royal Kandy, Ramboda Hanuman, Seetha Amman Kovil, Divurumpola, Kataragama (optional southern extension), and Colombo's Kelaniya sanctuary. Every drive is thoughtfully spaced for comfort, reflection, and authentic pure-vegetarian hospitality.

#### At a Glance
- **Duration:** `11 Days / 10 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Balanced Island-Wide Pilgrimage · ~3–4 hrs on transfer days`
- **Best Months:** `February – September (Driest North & East) · Year-Round Sacred Travel` · **seasonKeys:** `["may-sep", "year-round"]`
- **Ideal For:** `Devoted pilgrims, multi-generational families & spiritual groups seeking every major Sri Lankan Ramayana shrine`

#### Highlights
- Visit ancient Thiruketheeswaram Kovil and stand at Talaimannar Point overlooking the sand shoals of Ram Setu (Adam's Bridge).
- Offer quiet reverence at Munneswaram, Manavari, and the sacred Jaya Sri Maha Bodhi tree in UNESCO Anuradhapura.
- Attend morning pooja at clifftop Thirukoneswaram Kovil & Shankari Devi Shakti Peetham in Trincomalee.
- Explore Sri Bhakta Hanuman (Ramboda), Gayatri Peedam, Seetha Amman Kovil, Ashok Vatika, and Divurumpola.
- Close the sacred circle at Sri Panchamuga Anjaneyar Temple and Kelaniya Raja Maha Vihara in Colombo.

#### Day-by-Day Itinerary (Day 01 – Day 11)
- **Day 01 — Airport Welcome & Calm Arrival in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Coastal Retreat`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Arrive smoothly to a warm welcome and unwind beside Negombo's lagoon before setting off northward on Sri Lanka's most complete Ramayana pilgrimage.
- **Day 02 — Munneswaram & Manavari North to Mannar Island**
  - **Route & Drive:** `Negombo → Chilaw → Mannar · ~5 hrs · ~275 km`
  - **Key Stops:** `Munneswaram Temple · Manavari Ramalingam Temple · Giant Baobab Tree of Mannar`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mannar`
  - **Day Story:** Offer morning prayers at Munneswaram and Manavari before journeying up the quiet northwest coast across the causeway onto serene Mannar Island, dotted with ancient baobabs and gentle sea breezes.
- **Day 03 — Thiruketheeswaram Kovil & Talaimannar (Ram Setu) to Anuradhapura**
  - **Route & Drive:** `Mannar → Talaimannar → Anuradhapura · ~3 hrs · ~140 km`
  - **Key Stops:** `Thiruketheeswaram Temple (Pancha Ishwaram) · Talaimannar Pier & Adam's Bridge View · Anuradhapura`
  - **Meals:** `Breakfast`
  - **Overnight:** `Anuradhapura`
  - **Day Story:** Attend crisp morning darshan at Thiruketheeswaram — one of Sri Lanka's five ancient Ishwaram Shiva sanctuaries — then travel to the western tip of Talaimannar overlooking the shimmering sandbars of Ram Setu stretching toward Rameswaram. Continue inland to sacred Anuradhapura.
- **Day 04 — Sacred Anuradhapura to Coastal Trincomalee**
  - **Route & Drive:** `Anuradhapura → Trincomalee · ~2.25 hrs · ~105 km`
  - **Key Stops:** `Jaya Sri Maha Bodhi · Ruwanwelisaya Stupa · Trincomalee Bay`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** Walk softly beneath the 2,300-year-old Jaya Sri Maha Bodhi tree and towering white stupas of UNESCO Anuradhapura before gliding east to the turquoise waters of Trincomalee.
- **Day 05 — Thirukoneswaram Shakti Peetham & Kanniya Hot Wells**
  - **Route & Drive:** `Local Trincomalee Exploration · ~40 mins total`
  - **Key Stops:** `Thirukoneswaram Kovil · Shankari Devi Shakti Peetham · Ravana's Cleft · Kanniya Hot Wells · Nilaveli Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** With a restful second night by the sea, immerse fully in morning pooja at clifftop Thirukoneswaram and Shankari Devi Shakti Peetham, visit the historic Kanniya Hot Wells, and enjoy an unhurried afternoon overlooking Nilaveli's white sands.
- **Day 06 — Trincomalee Inland to Sacred Kandy**
  - **Route & Drive:** `Trincomalee → Dambulla → Kandy · ~4.25 hrs · ~180 km`
  - **Key Stops:** `Dambulla Cave Temple (optional) · Matale Sri Muthumariamman Kovil · Kandy Lake`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Journey southwest through dry-zone plains and terraced Matale hills, pausing respectfully at Matale's intricately carved Sri Muthumariamman Temple before reaching royal Kandy in time for evening ceremonies at the Temple of the Sacred Tooth Relic.
- **Day 07 — Ramboda Sri Bhakta Hanuman to Misty Nuwara Eliya**
  - **Route & Drive:** `Kandy → Ramboda → Nuwara Eliya · ~3 hrs · ~80 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Sri Bhakta Hanuman Temple (Ramboda) · Ramboda Falls`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Ascend from Kandy's royal gardens into cool mountain tea estates for peaceful darshan at Ramboda Hanuman Temple overlooking the deep valley below, continuing into Nuwara Eliya for a serene fireside evening.
- **Day 08 — Seetha Amman Kovil, Ashok Vatika & Gayatri Peedam**
  - **Route & Drive:** `Local Nuwara Eliya Shrines · ~45 mins total`
  - **Key Stops:** `Seetha Amman Kovil · Hakgala Botanical Gardens (Ashok Vatika) · Gayatri Peedam · Gregory Lake`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Dedicate a calm full day to Nuwara Eliya's sacred precincts — offering prayers beside Seetha Amman's mountain stream, strolling cloud-draped Hakgala Gardens, and pausing quietly at Gayatri Peedam with zero rushing.
- **Day 09 — Divurumpola & Ravana Falls to Ella**
  - **Route & Drive:** `Nuwara Eliya → Welimada → Ella · ~2.5 hrs · ~65 km`
  - **Key Stops:** `Divurumpola Temple · Ravana Falls · Nine Arch Bridge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Visit serene Divurumpola before arriving in breezy Ella to admire cascading Ravana Falls and watch highland trains glide across the iconic stone viaduct of Nine Arch Bridge.
  - **Optional Upgrade:** Extend southward for evening pooja at Ruhunu Maha Kataragama Devalaya (replaces Ella overnight on request).
- **Day 10 — Scenic Return to Colombo & Panchamuga Anjaneyar**
  - **Route & Drive:** `Ella → Colombo · ~5 hrs via Southern Expressway · ~235 km`
  - **Key Stops:** `Smooth Expressway Transfer · Sri Panchamuga Anjaneyar Temple · Colombo Waterfront`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo`
  - **Day Story:** Glide comfortably back to Colombo via the Southern Expressway in time for evening darshan at Panchamuga Anjaneyar Temple and a peaceful farewell vegetarian dinner.
- **Day 11 — Kelaniya Vibhishana Shrine & Private Airport Departure**
  - **Route & Drive:** `Colombo → Kelaniya → CMB Airport · ~1.25 hrs · ~42 km`
  - **Key Stops:** `Kelaniya Raja Maha Vihara (Vibhishana Shrine) · CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Offer heartfelt closing prayers at Kelaniya Raja Maha Vihara beside the Kelani River before your private chauffeur escorts you effortlessly to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide (Tamil/Hindi-speaking specialist guide available on request).
- 10 nights thoughtfully chosen elder-friendly stays across all 8 regional hubs with daily breakfast.
- Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.
- Pure-vegetarian / Satvik dining coordination and pooja-timing scheduling throughout.
- Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners (pure-veg half-board available on request), and personal temple offerings/archanas.
- Optional UNESCO heritage site tickets (Anuradhapura, Dambulla, Temple of the Tooth) and voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $540 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $990 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,480 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $2,490 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: What are hotel standards like in Mannar compared to Kandy or Colombo?**
   **A:** Mannar is delightfully quiet and off the mainstream tourist trail, with clean, welcoming 3★–4★ boutique guesthouses and coastal resorts rather than large international 5★ chains. We handpick the cleanest, quietest properties on Mannar Island for restful sleep.
2. **Q: Can we travel with an elderly parent who uses a walking stick or occasional wheelchair?**
   **A:** Yes — please tell us in advance so we arrange ground-floor or lift-access hotel rooms, reserve a spacious KDH high-roof van for effortless boarding, and drop you right at the nearest accessible entrance of every shrine.

---

### 22. 5 Days Cultural Tour
- **Slug:** `5-days-cultural-tour`
- **Display Title:** `5 Days Cultural Tour`
- **Category:** `cultural` (`Cultural & Heritage Tours`) · **Type:** `round`
- **Badge:** `UNESCO HEARTLAND` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Dambulla` (`dambulla`), `Sigiriya` (`sigiriya`), `Polonnaruwa` (`polonnaruwa`), `Kandy` (`kandy`)
- **Tagline:** `Journey through four UNESCO World Heritage treasures in five rich, privately guided days — Dambulla's painted caves, Sigiriya's sky palace, medieval Polonnaruwa, and royal Kandy.`

#### Story
Few regions in South Asia concentrate so much architectural genius within such gentle driving distances as Sri Lanka's Cultural Triangle. Across five absorbing days, this private heritage circuit guides you through fifth-century hydraulic water gardens at Sigiriya, gilded cliffside cave monasteries at Dambulla, the sculpted granite Buddhas and lotus baths of twelfth-century Polonnaruwa, and the living drumming ceremonies of royal Kandy.

With an insightful licensed local chauffeur-guide — and the freedom to explore ancient ruins by bicycle or private car during crisp early mornings — history feels alive, intimate, and completely free of rushed tour-bus schedules.

#### At a Glance
- **Duration:** `5 Days / 4 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Balanced Cultural Immersion · ~2–3.5 hrs on transfer days`
- **Best Months:** `Year-Round (Driest Jan – Sep)` · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `History lovers, architecture buffs, photographers & cultural travelers`

#### Highlights
- Ascend UNESCO Sigiriya Lion Rock Fortress at first light before midday heat builds.
- Cycle or glide quietly between the Royal Palace, Quadrangle, and colossal granite Gal Vihara sculptures of UNESCO Polonnaruwa.
- Step inside the five candle-lit 1st-century cave sanctuaries of UNESCO Dambulla Royal Cave Temple.
- Witness evening ceremonial drums and lotus offerings at Kandy's UNESCO Temple of the Sacred Tooth Relic.
- Enjoy a tranquil village lake lunch in Habarana and walk through Peradeniya's royal botanical avenues.

#### Day-by-Day Itinerary (Day 01 – Day 05)
- **Day 01 — Airport Welcome & Coastal Rest in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Dutch Canal & Coastal Sunset`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Touch down to a warm local welcome and decompress within twenty-five minutes at your Negombo coastal stay, glimpsing Dutch-era canals and traditional outrigger fishing sails along the lagoon.
- **Day 02 — Dambulla Royal Cave Temple to Sigiriya**
  - **Route & Drive:** `Negombo → Dambulla → Sigiriya · ~3.75 hrs · ~160 km`
  - **Key Stops:** `Dambulla Cave Temple (UNESCO) · Sigiriya Forest Sanctuary`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Travel northeast into the ancient dry zone. Ascend Dambulla's dark granite ridge to admire over 150 Buddha statues and sweeping Kandyan ceiling murals across five prehistoric caves before settling into your peaceful Sigiriya lodge for two nights.
- **Day 03 — Dawn at Sigiriya Lion Rock & Medieval Polonnaruwa**
  - **Route & Drive:** `Sigiriya ↔ Polonnaruwa · ~1.25 hrs each way · ~55 km`
  - **Key Stops:** `Sigiriya Lion Rock Fortress (UNESCO) · Polonnaruwa Archaeological Park (UNESCO) · Gal Vihara`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Climb King Kashyapa's sky citadel at sunrise while morning mist softens the jungle canopy. After a refreshing village lunch, spend the golden afternoon exploring twelfth-century Polonnaruwa's stone pavilions, circular Vatadage relic house, and the breathtakingly serene reclining Buddha carved from living granite at Gal Vihara.
  - **Optional Upgrade:** Explore Polonnaruwa's shaded ancient avenues by bicycle with an accredited local historian guide.
- **Day 04 — Cultural Heartland to Sacred Royal Kandy**
  - **Route & Drive:** `Sigiriya → Kandy · ~2.5 hrs · ~90 km`
  - **Key Stops:** `Nalanda Gedige (optional 8th-century stone shrine) · Kandy Lake · Evening Temple Ceremony`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Pause briefly at little-visited Nalanda Gedige — an exquisite stone shrine marking Sri Lanka's geographic center — before ascending into royal Kandy. Enjoy a Kandyan cultural drumming performance and attend evening rituals inside the Temple of the Sacred Tooth Relic.
- **Day 05 — Peradeniya Royal Botanicals & Airport Departure**
  - **Route & Drive:** `Kandy → CMB Airport · ~3.25 hrs · ~105 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Optional Ambekke 14th-Century Woodcarvings · CMB Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Wander Peradeniya's royal palm avenues (and optionally visit Ambekke Devalaya's finely carved timber pillars) before a smooth, unhurried private transfer back to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 5 days.
- 4 nights curated heritage/boutique hotels in your chosen tier with daily breakfast.
- Airport transfers, fuel, parking, expressway tolls, and chauffeur accommodation.
- Daily chilled bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners, and personal beverages.
- Official UNESCO entrance fees for Sigiriya, Polonnaruwa, Dambulla, and Temple of the Tooth *(itemized cleanly or pre-bundled on request)*.
- Optional specialist site guides or bicycle hire in Polonnaruwa, plus voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $260 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $460 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $690 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,180 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Should we hire an accredited archaeologist site guide inside Sigiriya and Polonnaruwa?**
   **A:** Your licensed chauffeur-guide provides rich context across Sri Lanka, and for guests who love deep epigraphy and architectural detail, we gladly arrange vetted official site guides right at Sigiriya or Polonnaruwa.
2. **Q: Is cycling through Polonnaruwa safe and flat?**
   **A:** Yes — Polonnaruwa's historic avenues are completely flat, shaded by giant rain trees, and mostly tranquil, making a gentle 2-hour cycle one of Sri Lanka's loveliest heritage experiences (or you can tour comfortably by your private AC car).

---

### 23. 12 Days Cultural Tour
- **Slug:** `12-days-cultural-tour`
- **Display Title:** `12 Days Cultural Tour`
- **Category:** `cultural` (`Cultural & Heritage Tours`) · **Type:** `round`
- **Badge:** `GRAND HERITAGE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Anuradhapura` (`anuradhapura`), `Sigiriya` (`sigiriya`), `Polonnaruwa` (`polonnaruwa`), `Kandy` (`kandy`), `Nuwara Eliya` (`nuwara-eliya`), `Galle` (`galle`)
- **Tagline:** `Walk twenty-five centuries of Sri Lankan civilization in twelve unhurried days — from Anuradhapura's ancient stupas and Sigiriya's sky palace to colonial tea estates and Dutch-walled Galle Fort.`

#### Story
Sri Lanka's story cannot be told in a single era. Over twelve deeply immersive days, this grand cultural odyssey traces every chapter in chronological sweep: the monumental third-century BCE monastic capitals of Anuradhapura and Mihintale, fifth-century Sigiriya's frescoed sky palace, twelfth-century Polonnaruwa's sculpted granite masterpieces, Kandy's final royal hill kingdom, the nineteenth-century Ceylon tea highlands of Nuwara Eliya, and the seventeenth-century maritime walls of UNESCO Galle Dutch Fort.

With unhurried multi-night stays, quiet village encounters, an optional wild elephant safari in Minneriya, and zero forced commercial stops, this itinerary offers the depth of a private scholarly expedition wrapped in warm Sri Lankan hospitality.

#### At a Glance
- **Duration:** `12 Days / 11 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Unhurried Cultural Odyssey · ~2–3.5 hrs on transfer days`
- **Best Months:** `Year-Round (Peak All-Island Sunshine Dec – Apr)` · **seasonKeys:** `["nov-apr", "year-round"]`
- **Ideal For:** `Passionate historians, architecture enthusiasts, cultural slow-travelers & photographers`

#### Highlights
- Explore all six terrestrial UNESCO World Heritage cultural landmarks in one coherent chronological arc.
- Stand beneath the 2,300-year-old Jaya Sri Maha Bodhi in Anuradhapura and climb sunset stairs at sacred Mihintale.
- Ascend Sigiriya Lion Rock at sunrise, cycle medieval Polonnaruwa, and marvel at Dambulla's cliffside painted caves.
- Experience Kandy's Temple of the Sacred Tooth Relic, 14th-century Ambekke woodcarvings, and living Ceylon tea heritage in Nuwara Eliya.
- Conclude with two lingering nights inside 17th-century UNESCO Galle Fort and Colombo's architectural landmarks.

#### Day-by-Day Itinerary (Day 01 – Day 12)
- **Day 01 — Airport Welcome & Coastal Rest in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Lagoon & Dutch Canal`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Arrive smoothly to a private greeting and settle into your beachfront boutique stay in Negombo to recharge before stepping back two millennia into Sri Lanka's ancient kingdoms.
- **Day 02 — Journey North to First Royal Capital: Anuradhapura**
  - **Route & Drive:** `Negombo → Anuradhapura · ~4 hrs · ~180 km`
  - **Key Stops:** `Yapahuwa Rock Fortress (optional 13th-century staircase stop) · Mihintale Sunset Hill`
  - **Meals:** `Breakfast`
  - **Overnight:** `Anuradhapura`
  - **Day Story:** Head north across quiet plains — pausing optionally at the dramatic carved stone stairway of Yapahuwa — before climbing the frangipani-lined steps of Mihintale at sunset, celebrated as the cradle of Sri Lankan Buddhism.
- **Day 03 — Sacred City of UNESCO Anuradhapura**
  - **Route & Drive:** `Local Anuradhapura Exploration · ~30 mins`
  - **Key Stops:** `Jaya Sri Maha Bodhi · Ruwanwelisaya · Jetavanaramaya · Abhayagiri Monastery · Twin Ponds (Kuttam Pokuna)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Anuradhapura`
  - **Day Story:** Spend an unhurried full day among colossal brick stupas, moonstone carvings, ancient hospital ruins, and meditative forest monasteries with an optional local historian guide.
- **Day 04 — Ritigala Forest Monastery to Sigiriya**
  - **Route & Drive:** `Anuradhapura → Ritigala → Sigiriya · ~2.25 hrs · ~85 km`
  - **Key Stops:** `Aukana 5th-Century Standing Buddha · Ritigala Forest Monastery · Sigiriya Foothills`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Marvel at the perfectly proportioned 12-meter standing granite Buddha at Aukana, then walk mossy stone pathways through the serene 1st-century ascetic forest monastery of Ritigala before arriving at your Sigiriya jungle retreat.
- **Day 05 — Sunrise Sigiriya Lion Rock & Optional Minneriya Safari**
  - **Route & Drive:** `Local Sigiriya & Minneriya Corridor · ~45 mins`
  - **Key Stops:** `Sigiriya Lion Rock Fortress (UNESCO) · Village Lake Lunch · Optional Minneriya Wild Elephant Safari`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Ascend fifth-century Sigiriya at first light while mist wraps the jungle below, share a clay-pot rural lunch in a nearby village, and keep the afternoon open for pool rest or an ethical wild elephant safari beside ancient Minneriya Tank.
- **Day 06 — Medieval Masterpieces of UNESCO Polonnaruwa**
  - **Route & Drive:** `Sigiriya ↔ Polonnaruwa · ~1.25 hrs each way · ~55 km`
  - **Key Stops:** `Polonnaruwa Royal Palace · Sacred Quadrangle · Lankatilaka Image House · Gal Vihara`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Dedicate a relaxed day to King Parakramabahu's medieval garden capital, touring by private car or shaded bicycle beneath rain trees to linger before the sublime sculpted granite Buddhas of Gal Vihara.
- **Day 07 — Dambulla Cave Temple South to Royal Kandy**
  - **Route & Drive:** `Sigiriya → Dambulla → Kandy · ~3 hrs · ~95 km`
  - **Key Stops:** `Dambulla Royal Cave Temple (UNESCO) · Matale Aluvihare Rock Temple · Kandy`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Visit Dambulla's gilded cave murals and historic Aluvihare Rock Temple — where the Pali Canon was first committed to palm-leaf manuscripts — before arriving in royal Kandy for evening ceremonies at the Temple of the Sacred Tooth Relic.
- **Day 08 — Kandyan Artistry, Three-Temple Loop & Peradeniya**
  - **Route & Drive:** `Local Kandy Heritage Loop · ~1 hr total`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Ambekke Devalaya · Lankatilaka & Gadaladeniya Temples`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Step beyond the standard Kandy loop into quiet rural hills to admire the masterfully carved 14th-century wooden pillars of Ambekke, hilltop Lankatilaka, and stone-built Gadaladeniya, paired with a morning stroll through Peradeniya Gardens.
- **Day 09 — Colonial Tea Heritage in Misty Nuwara Eliya**
  - **Route & Drive:** `Kandy → Nuwara Eliya · ~2.75 hrs · ~78 km`
  - **Key Stops:** `Ramboda Falls · Working 19th-Century Tea Factory · Colonial Nuwara Eliya Heritage Walk`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya`
  - **Day Story:** Trace Sri Lanka's 19th-century transformation from coffee to world-famous Ceylon tea as you climb into cool Nuwara Eliya, tasting single-origin harvests and enjoying fireside high tea inside a heritage planter bungalow.
- **Day 10 — Highlands Down to Maritime UNESCO Galle Fort**
  - **Route & Drive:** `Nuwara Eliya → Galle · ~4.75–5 hrs via Southern Expressway · ~240 km`
  - **Key Stops:** `Scenic Highland Descent · UNESCO Galle Dutch Fort Sunset Ramparts`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Day Story:** Descend from misty hills to the Indian Ocean and enter the 17th-century coral-stone walls of Galle Fort. Check into a restored heritage boutique residence and walk the sea ramparts as twilight settles over the lighthouse.
- **Day 11 — Galle Fort Architecture, Maritime History & Craft**
  - **Route & Drive:** `Walking Day Inside Galle Fort · Optional 25-min Coastal Hop`
  - **Key Stops:** `Dutch Reformed Church · National Maritime Museum · Historical Mansion & Courtyard Walk · Optional Martin Wickramasinghe Folk Museum (Koggala)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Day Story:** Explore Galle's layered Portuguese, Dutch, and British maritime history on foot — with an optional historian-led walk — and venture briefly to Koggala's serene folk museum celebrating southern village literature and craft.
  - **Optional Upgrade:** Private specialist architect/historian walk through Galle Fort's hidden Dutch courtyards.
- **Day 12 — Colombo Heritage Finale & Airport Departure**
  - **Route & Drive:** `Galle → Colombo → CMB Airport · ~2.5 hrs via Southern Expressway · ~160 km`
  - **Key Stops:** `Colombo National Museum or Geoffrey Bawa's Number 11 (optional) · CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Glide north via expressway for a brief architectural or museum stop in Colombo according to your flight schedule before your effortless private transfer to Colombo Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 12 days.
- 11 nights characterful heritage and boutique stays in your chosen tier with daily breakfast.
- Airport meet-and-greet, fuel, parking, expressway tolls, and chauffeur accommodation.
- Daily chilled bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners (half-board option available), and personal beverages.
- Official UNESCO entrance tickets (Anuradhapura, Sigiriya, Polonnaruwa, Dambulla, Temple of the Tooth) *(itemized transparently or pre-bundled on request)*.
- Optional specialist archaeologist guides, Minneriya jeep safari, and voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $580 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $1,080 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,620 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $2,820 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: How is this 12-day cultural tour different from a standard sightseeing loop?**
   **A:** It moves chronologically through Sri Lanka's civilizations and includes rare scholarly gems most standard loops skip — including Mihintale, Aukana, Ritigala forest monastery, Aluvihare, and Kandy's 14th-century Three-Temple Loop.
2. **Q: Can we add an extra night in Ella or a coastal beach day along this cultural route?**
   **A:** Easily — every itinerary is 100% private, so we can weave in the scenic Kandy–Ella train or a calm coastal pause in Bentota or Mirissa without losing the historical arc.

---

## Section F — East Coast Tour Packages (`east-coast` · `type: "round"` · 4 Packages)

---

### 24. Sri Lanka East Coast Tour Package – 8 Days (7 Nights)
- **Slug:** `sri-lanka-east-coast-tour-package-8-days-7-nights`
- **Display Title:** `Sri Lanka East Coast Tour Package – 8 Days (7 Nights)`
- **Category:** `east-coast` (`East Coast Tours`) · **Type:** `round`
- **Badge:** `EAST COAST SEASON` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Sigiriya` (`sigiriya`), `Trincomalee` (`trincomalee`), `Nilaveli` (`nilaveli`), `Pasikudah` (`pasikudah`), `Kandy` (`kandy`)
- **Tagline:** `Follow the May–September sunshine straight to Sri Lanka's glassy eastern bays — combining fifth-century Sigiriya and royal Kandy with Nilaveli's coral reefs and Pasikudah's shallow turquoise lagoon.`

#### Story
While Europe enjoys summer holidays and southwest Sri Lanka receives monsoon showers, the island's sunlit East Coast opens into its most radiant season. Over eight effortlessly balanced days, this private route pairs the dry-zone grandeur of Sigiriya Lion Rock and Kandy's sacred hill capital with four slow Indian Ocean nights split between Nilaveli's powdery white sands and Pasikudah's calm, waist-deep coral bay.

Travel privately in cool air-conditioned comfort with a licensed local host — enjoying reef snorkeling at Pigeon Island, clifftop views at Thirukoneswaram, optional wild elephant safaris at Minneriya, and long barefoot afternoons beside turquoise water with zero monsoon washouts.

#### At a Glance
- **Duration:** `8 Days / 7 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Relaxed Summer Loop · ~2.5–3.75 hrs on transfer days`
- **Best Months:** `May – September (Peak East Coast Dry Seas · Good Apr & Oct)` · **seasonKeys:** `["may-sep"]`
- **Ideal For:** `Summer holidaymakers, couples & families seeking guaranteed May–Sep beach sunshine`

#### Highlights
- Climb UNESCO Sigiriya Lion Rock and explore ancient dry-zone villages under crisp blue eastern skies.
- Snorkel over vibrant reef corals and reef sharks at Pigeon Island Marine National Park off Nilaveli Beach.
- Visit dramatic clifftop Thirukoneswaram Kovil overlooking Trincomalee's deep natural harbor.
- Wade hundreds of meters into Pasikudah's calm, reef-protected turquoise lagoon — ideal for families and effortless swimming.
- Conclude in royal Kandy with evening temple drums at the Temple of the Sacred Tooth Relic before your airport return.

#### Day-by-Day Itinerary (Day 01 – Day 08)
- **Day 01 — Airport Welcome & Coastal Rest in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beachfront Check-In`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Arrive smoothly to a warm local welcome and relax beside Negombo's lagoon just twenty-five minutes from the airport, shaking off flight fatigue before heading northeast.
- **Day 02 — Cultural Triangle Arrival & Sigiriya Jungle Lodge**
  - **Route & Drive:** `Negombo → Dambulla → Sigiriya · ~3.75 hrs · ~160 km`
  - **Key Stops:** `Dambulla Royal Cave Temple (UNESCO) · Sigiriya Foothills`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Drive inland to the sunlit dry zone, visiting Dambulla's gilded cave temples before settling into a leafy Sigiriya sanctuary with an unhurried afternoon by the pool.
- **Day 03 — Sunrise Sigiriya Lion Rock & Coastal Drive to Nilaveli / Trincomalee**
  - **Route & Drive:** `Sigiriya → Trincomalee / Nilaveli · ~2.5 hrs · ~110 km`
  - **Key Stops:** `Sigiriya Lion Rock Fortress (UNESCO) · Trincomalee Fort Frederick · Nilaveli White Sand Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee / Nilaveli`
  - **Day Story:** Beat the morning heat with an early ascent of fifth-century Sigiriya before gliding northeast to the glowing white shores of Nilaveli. Spend your first eastern sunset barefoot along warm, quiet sands.
- **Day 04 — Pigeon Island Coral Snorkeling & Clifftop Thirukoneswaram**
  - **Route & Drive:** `Local Trincomalee & Boat Transfer · ~25 mins`
  - **Key Stops:** `Pigeon Island Marine National Park · Thirukoneswaram Kovil (Swami Rock) · Nilaveli Leisure`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee / Nilaveli`
  - **Day Story:** Cross by morning boat to Pigeon Island to drift gently over turquoise coral gardens teeming with parrotfish and hawksbill turtles. Later, visit clifftop Thirukoneswaram Kovil inside Fort Frederick where tame spotted deer roam beneath panoramic harbor views.
  - **Optional Upgrade:** Early-morning seasonal dolphin & blue-whale spotting boat out of Trincomalee (peak Mar–Jul).
- **Day 05 — Scenic Coastal Hop South to Pasikudah Bay**
  - **Route & Drive:** `Nilaveli → Pasikudah · ~2.5 hrs · ~115 km`
  - **Key Stops:** `East Coast Lagoon Bridge Views · Pasikudah Calm Turquoise Bay`
  - **Meals:** `Breakfast`
  - **Overnight:** `Pasikudah`
  - **Day Story:** Cruise down quiet eastern coastal roads across shimmering salt lagoons to Pasikudah — famous for one of Asia's longest stretches of calm, shallow reef-protected ocean. Slip straight into glassy blue water.
- **Day 06 — Pure Turquoise Leisure in Pasikudah (or Optional Polonnaruwa)**
  - **Route & Drive:** `Rest Day · Zero Mandatory Driving`
  - **Key Stops:** `Pasikudah Bay Swimming & Paddleboarding · Optional Polonnaruwa Ruins Excursion (~1.5 hrs)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Pasikudah`
  - **Day Story:** Spend the whole day at your own coastal rhythm — floating in bath-warm shallows, enjoying a beachfront spa ritual, or asking your chauffeur for an easy half-day trip inland to medieval Polonnaruwa's ancient ruins.
- **Day 07 — Pasikudah to Royal Kandy (via Minneriya Corridor)**
  - **Route & Drive:** `Pasikudah → Kandy · ~4.5 hrs · ~195 km`
  - **Key Stops:** `Optional Minneriya Wild Elephant Safari Corridor · Kandy Lake · Evening Temple Ceremony`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Leave the coast after a relaxed swim and travel southwest through lush dry-zone plains into cool royal Kandy, arriving in time for the resonant evening drumming ceremony at the Temple of the Sacred Tooth Relic.
- **Day 08 — Peradeniya Royal Gardens & Airport Farewell**
  - **Route & Drive:** `Kandy → CMB Airport · ~3.25 hrs · ~105 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Private CMB Airport Transfer`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Enjoy a peaceful morning stroll beneath Peradeniya's giant bamboo and palm avenues before your chauffeur escorts you comfortably to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 8 days.
- 7 nights hand-picked beachfront and heritage accommodations in your chosen tier with daily breakfast.
- Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.
- Daily chilled bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners (half-board option available), and personal beverages.
- Entrance tickets (Sigiriya, Dambulla, Temple of the Tooth, Pigeon Island marine permit & boat charter).
- Optional whale-watching boat or Minneriya safari, plus voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $415 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $760 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,180 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $1,980 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Why is the East Coast better than the South Coast between May and September?**
   **A:** Sri Lanka's southwest monsoon brings choppy seas and rain to Galle and Mirissa between May and September, whereas the East Coast (Trincomalee, Nilaveli, Pasikudah) enjoys dry blue skies, minimal wind, and crystal-clear snorkeling waters.
2. **Q: Is Pasikudah safe for young children and non-swimmers?**
   **A:** Yes — Pasikudah's outer coral reef breaks ocean swells far offshore, creating a remarkably calm, crystal-clear sandy lagoon that stays waist-deep for nearly half a kilometer.

---

### 25. Sri Lanka East Coast Tour Package – 10 Days
- **Slug:** `sri-lanka-east-coast-tour-package-10-days`
- **Display Title:** `Sri Lanka East Coast Tour Package – 10 Days`
- **Category:** `east-coast` (`East Coast Tours`) · **Type:** `round`
- **Badge:** `BESTSELLER` · **Bestseller:** `true`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Dambulla` (`dambulla`), `Sigiriya` (`sigiriya`), `Trincomalee` (`trincomalee`), `Pasikudah` (`pasikudah`), `Kalkudah` (`kalkudah`), `Kandy` (`kandy`)
- **Tagline:** `Ten sunlit days balancing ancient UNESCO wonders and wild Minneriya elephants with five unhurried East Coast nights across Trincomalee, Pasikudah, and untouched Kalkudah Bay.`

#### Story
Adding two generous nights to our signature East Coast circuit lets the holiday truly breathe. You begin gently in Negombo, linger two full nights in the Cultural Triangle to combine sunrise Sigiriya with Dambulla's caves and an afternoon wild elephant safari at Minneriya, and then settle into five radiant coastal nights along Sri Lanka's driest summer shoreline — from Pigeon Island reefs in Trincomalee down to the twin crescents of Pasikudah and uncrowded Kalkudah.

Returning inland through royal Kandy and Peradeniya's lush botanical gardens rounds out ten seamless, privately chauffeured days crafted for European and global summer breaks.

#### At a Glance
- **Duration:** `10 Days / 9 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Unhurried · Multi-night stays with ~2.5–3.5 hr transfer hops`
- **Best Months:** `May – September (Peak East Coast Dry Season & Elephant Gathering)` · **seasonKeys:** `["may-sep"]`
- **Ideal For:** `Couples & families seeking a 10-day May–September summer sun, culture & wildlife holiday`

#### Highlights
- Two restful nights in the Cultural Triangle covering UNESCO Dambulla Caves, sunrise Sigiriya, and optional Minneriya "Gathering" safaris.
- Snorkeling clear coral waters at Pigeon Island and clifftop sunset views over Trincomalee Harbor.
- Three languid nights across Pasikudah's shallow lagoon and neighboring Kalkudah's sweeping, untouched palm beach.
- Easy coastal pairing with medieval Polonnaruwa's ancient ruins just inland from Pasikudah.
- Grand highland finish in sacred Kandy with evening temple ceremonies and Peradeniya Botanical Gardens.

#### Day-by-Day Itinerary (Day 01 – Day 10)
- **Day 01 — Airport Welcome & Negombo Coastal Evening**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beach Retreat`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Touch down smoothly and unwind within twenty-five minutes at your Negombo coastal stay, enjoying an unhurried dinner by the sea.
- **Day 02 — Dambulla Cave Temple to Sigiriya Sanctuary**
  - **Route & Drive:** `Negombo → Dambulla → Sigiriya · ~3.75 hrs · ~160 km`
  - **Key Stops:** `Dambulla Royal Cave Temple (UNESCO) · Sigiriya Forest Lodge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Head into the dry-zone Cultural Triangle, stepping inside Dambulla's gilded 1st-century cave temples before checking into your quiet jungle retreat near Sigiriya for two nights.
- **Day 03 — Sunrise Sigiriya Lion Rock & Minneriya Elephant Safari**
  - **Route & Drive:** `Local Sigiriya & Minneriya Corridor · ~45 mins`
  - **Key Stops:** `Sigiriya Lion Rock Fortress · Habarana Village Lunch · Minneriya or Kaudulla 4×4 Safari`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Climb fifth-century Sigiriya in cool morning air, savor a rural wood-fired rice-and-curry lunch, and spend the golden late afternoon watching wild elephant herds gather along the grassy shores of Minneriya Tank by private 4×4 jeep.
- **Day 04 — Northeast to Sun-Drenched Trincomalee**
  - **Route & Drive:** `Sigiriya → Trincomalee · ~2.5 hrs · ~110 km`
  - **Key Stops:** `Trincomalee Natural Harbor · Nilaveli / Uppuveli Beachfront`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** Glide northeast to Trincomalee's sunlit coast, stepping straight onto warm powdery sand and calm Indian Ocean waters.
- **Day 05 — Pigeon Island Reefs & Swami Rock Heritage**
  - **Route & Drive:** `Local Trincomalee & Boat Crossing · ~25 mins`
  - **Key Stops:** `Pigeon Island Marine National Park · Fort Frederick & Thirukoneswaram Kovil · Kanniya Hot Wells (optional)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** Spend the morning snorkeling vibrant corals at Pigeon Island, then explore Fort Frederick's coastal promontory and sacred Thirukoneswaram Kovil in soft late-afternoon light.
- **Day 06 — Coastal Drive South to Pasikudah & Kalkudah Bays**
  - **Route & Drive:** `Trincomalee → Pasikudah / Kalkudah · ~2.5 hrs · ~115 km`
  - **Key Stops:** `Scenic Lagoon Bridges · Pasikudah Bay · Kalkudah Palm-Lined Shore`
  - **Meals:** `Breakfast`
  - **Overnight:** `Pasikudah / Kalkudah`
  - **Day Story:** Travel down quiet eastern roads to the twin bays of Pasikudah and Kalkudah — one a crystal-clear wading lagoon, the other an expansive, wonderfully serene sweep of white sand bordered by casuarina and coconut groves.
- **Day 07 — Barefoot Coastal Leisure in Pasikudah & Kalkudah**
  - **Route & Drive:** `Rest Day · Zero Driving`
  - **Key Stops:** `Pasikudah Lagoon Swim · Kalkudah Sunset Walk · Optional Reef Snorkeling or Kayaking`
  - **Meals:** `Breakfast`
  - **Overnight:** `Pasikudah / Kalkudah`
  - **Day Story:** Unwind completely between glassy turquoise swims, quiet shaded loungers, and golden coastal walks along near-empty Kalkudah beach.
  - **Optional Upgrade:** Private sunrise fishing-catamaran excursion or beachfront lantern seafood dinner.
- **Day 08 — Optional Polonnaruwa Ruins or Extra Ocean Day**
  - **Route & Drive:** `Optional Inland Loop · ~1.5 hrs each way (or Zero Driving)`
  - **Key Stops:** `Optional UNESCO Polonnaruwa Ancient City · Pasikudah Afternoon Swim`
  - **Meals:** `Breakfast`
  - **Overnight:** `Pasikudah / Kalkudah`
  - **Day Story:** Keep a second pure beach day — or head inland with your chauffeur after breakfast to cycle twelfth-century Polonnaruwa's shaded temples and carved granite Buddhas, returning comfortably for a late-afternoon ocean dip.
- **Day 09 — East Coast Inland to Royal Kandy**
  - **Route & Drive:** `Pasikudah → Kandy · ~4.5 hrs · ~195 km`
  - **Key Stops:** `Mahaweli Foothills Scenic Drive · Kandy Lake · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Ascend gently from the sunlit eastern plains into Sri Lanka's sacred hill capital. Attend the candlelit evening drumming ceremony at the Temple of the Sacred Tooth Relic to round out your cultural journey.
- **Day 10 — Peradeniya Royal Gardens & Airport Departure**
  - **Route & Drive:** `Kandy → CMB Airport · ~3.25 hrs · ~105 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Walk beneath giant royal palms and orchid pavilions at Peradeniya before your smooth private transfer to Colombo Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 10 days.
- 9 nights handpicked coastal and heritage accommodations in your chosen tier with daily breakfast.
- Airport pickup/drop-off, fuel, parking, tolls, and chauffeur accommodation.
- Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners (half-board option available), and personal beverages.
- Monument tickets, Pigeon Island boat/park permit, and optional Minneriya 4×4 safari *(itemized cleanly or pre-bundled on request)*.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $490 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $920 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,420 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $2,450 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: What is the difference between staying in Pasikudah versus Kalkudah?**
   **A:** They sit right beside each other separated by a rocky headland. Pasikudah offers resort beachfronts along a super-shallow, glass-calm bay, while Kalkudah features ultra-quiet boutique villas along a wilder, near-empty crescent of sand — you can easily enjoy both on this tour.
2. **Q: Can we add Ella's scenic highlands onto this 10-day East Coast loop?**
   **A:** Yes — if you'd like to swap one beach night in Pasikudah for Ella or Nuwara Eliya, we can easily weave in highland tea country or upgrade you to our 12-day East Coast route below.

---

### 26. Sri Lanka East Coast Tour Package – 12 Days
- **Slug:** `sri-lanka-east-coast-tour-package-12-days`
- **Display Title:** `Sri Lanka East Coast Tour Package – 12 Days`
- **Category:** `east-coast` (`East Coast Tours`) · **Type:** `round`
- **Badge:** `SURF & CULTURE` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Anuradhapura` (`anuradhapura`), `Sigiriya` (`sigiriya`), `Trincomalee` (`trincomalee`), `Batticaloa` (`batticaloa`), `Arugam Bay` (`arugam-bay`), `Ella` (`ella`)
- **Tagline:** `Trace the entire sunlit length of Sri Lanka's East Coast in twelve rich days — from ancient Anuradhapura and Trincomalee's coral reefs through Batticaloa's singing lagoons to Arugam Bay's surf points and misty Ella.`

#### Story
For travelers who want the complete eastern arc — where ancient dry-zone kingdoms meet white-sand snorkeling bays, serene Tamil-coastal lagoon culture in Batticaloa, and the world-renowned golden surf breaks of Arugam Bay — this twelve-day private odyssey captures Sri Lanka's wilder, sunnier summer soul.

Moving steadily north-to-south down the eastern coastline keeps every transfer smooth and linear, concluding with a dramatic climb up into Ella's emerald mountain ridges and Nine Arch Bridge before gliding home via expressway.

#### At a Glance
- **Duration:** `12 Days / 11 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Balanced Full-East Circuit · ~2.5–4 hrs on transfer days`
- **Best Months:** `May – September (Peak East Coast Sunshine & Arugam Bay Surf Season)` · **seasonKeys:** `["may-sep"]`
- **Ideal For:** `Active couples, surf & nature travelers & summer adventurers`

#### Highlights
- Stand before the monumental ancient stupas of UNESCO Anuradhapura and climb fifth-century Sigiriya Lion Rock.
- Snorkel Pigeon Island coral reefs and explore clifftop Thirukoneswaram Kovil in Trincomalee.
- Discover peaceful Dutch-fort heritage, lighthouse views, and serene "singing fish" lagoon waters in authentic Batticaloa.
- Catch mellow point-break waves, sunrise Pottuvil Lagoon safaris, or Kumana bird & leopard drives from Arugam Bay.
- Climb into cool highland tea ridges in Ella for Little Adam's Peak and the Nine Arch Bridge before returning to Colombo.

#### Day-by-Day Itinerary (Day 01 – Day 12)
- **Day 01 — Airport Welcome & Coastal Rest in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beachfront Retreat`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Arrive smoothly and unwind beside Negombo's lagoon, resting comfortably before your island-wide eastern adventure begins.
- **Day 02 — Ancient Kingdom of UNESCO Anuradhapura**
  - **Route & Drive:** `Negombo → Anuradhapura · ~4 hrs · ~180 km`
  - **Key Stops:** `Jaya Sri Maha Bodhi · Ruwanwelisaya Stupa · Mihintale Sunset Hill`
  - **Meals:** `Breakfast`
  - **Overnight:** `Anuradhapura`
  - **Day Story:** Journey north into Sri Lanka's first ancient capital to walk softly beside towering third-century BCE stupas and climb serene Mihintale Hill at golden hour.
- **Day 03 — Sigiriya Lion Rock & Jungle Lodge Evening**
  - **Route & Drive:** `Anuradhapura → Sigiriya · ~1.5 hrs · ~75 km`
  - **Key Stops:** `Sigiriya Lion Rock Fortress (UNESCO) · Optional Minneriya Wild Elephant Safari`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Short scenic transfer south to Sigiriya. Ascend King Kashyapa's sky palace (or pair it with an afternoon elephant safari at Minneriya) before unwinding beneath dry-zone forest trees.
- **Day 04 — Northeast to Trincomalee & Nilaveli Shores**
  - **Route & Drive:** `Sigiriya → Trincomalee · ~2.5 hrs · ~110 km`
  - **Key Stops:** `Fort Frederick & Thirukoneswaram Kovil · Nilaveli Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** Reach the sparkling turquoise waters of Trincomalee by early afternoon. Visit Swami Rock's dramatic clifftop shrine before sinking your toes into Nilaveli's white sands.
- **Day 05 — Pigeon Island Marine Snorkeling & Beach Leisure**
  - **Route & Drive:** `Local Boat Crossing · ~15 mins`
  - **Key Stops:** `Pigeon Island Marine National Park · Nilaveli Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** Glide by boat to Pigeon Island to snorkel coral gardens and spot reef turtles in clear summer seas, keeping the afternoon completely free for swimming and quiet coastal dining.
- **Day 06 — Lagoon Culture & Coastal Fort in Batticaloa**
  - **Route & Drive:** `Trincomalee → Pasikudah Pause → Batticaloa · ~3 hrs · ~135 km`
  - **Key Stops:** `Pasikudah Bay Lunch Pause · 17th-Century Batticaloa Dutch Fort · Kallady Lagoon & Lighthouse`
  - **Meals:** `Breakfast`
  - **Overnight:** `Batticaloa`
  - **Day Story:** Follow the coast past Pasikudah down into charming, unhurried Batticaloa — an authentic lagoon town famed for its Dutch-era waterfront fort, red-and-white lighthouse, and fragrant eastern Tamil seafood curries.
- **Day 07 — Down the Wild Southeast Coast to Arugam Bay**
  - **Route & Drive:** `Batticaloa → Arugam Bay · ~2.75 hrs · ~115 km`
  - **Key Stops:** `Coastal Fishing Villages · Main Point & Peanut Farm Beach · Arugam Bay`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Day Story:** Cruise south alongside golden sandbars and rice paddies into laid-back Arugam Bay, Sri Lanka's celebrated summer surf sanctuary framed by palm groves and wild elephant wetlands.
- **Day 08 — Arugam Bay Surf, Quiet Coves & Pottuvil Lagoon**
  - **Route & Drive:** `Local Tuk-Tuk / Private Hops · ~20 mins`
  - **Key Stops:** `Beginner or Intermediate Surf Session · Pottuvil Mangrove Lagoon Sunrise Safari · Whiskey Point`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Day Story:** Paddle out at beginner-friendly Baby Point or Whiskey Point (or simply relax beneath a palm cabana), then drift through Pottuvil Lagoon in a silent wooden boat surrounded by elephants, crocodiles, and kingfishers.
- **Day 09 — Kumana National Park Safari or Barefoot Surf Leisure**
  - **Route & Drive:** `Optional Kumana Park Transfer · ~1 hr`
  - **Key Stops:** `Optional Kumana National Park 4×4 Safari (Leopards & Wetland Birds) · Kudumbigala Monastery View · Beach Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Day Story:** Keep a third coastal day purely for ocean rhythm — or venture south into quiet, crowd-free Kumana National Park to track leopards, sloth bears, and nesting waterbirds in untamed coastal jungle.
  - **Optional Upgrade:** Private dawn 4×4 safari inside Kumana National Park with picnic breakfast.
- **Day 10 — Mountain Ascent from Arugam Bay to Misty Ella**
  - **Route & Drive:** `Arugam Bay → Ella · ~3.25 hrs · ~135 km`
  - **Key Stops:** `Lahugala Elephant Corridor · Ravana Falls · Ella Gap Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Watch wild elephants grazing along Lahugala Tank as you leave the coast and climb steeply into cool, green mountain ridges. Arrive in Ella as refreshing highland mist replaces the ocean breeze.
- **Day 11 — Nine Arch Bridge, Little Adam's Peak & Tea Terraces**
  - **Route & Drive:** `Local Ella Touring · ~20 mins`
  - **Key Stops:** `Little Adam's Peak Sunrise · Nine Arch Bridge · Halpewatte Tea Estate Tasting`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Walk gently up Little Adam's Peak, admire trains curving across the stone Nine Arch Bridge, and savor high-grown Ceylon tea overlooking deep green valleys on your final mountain evening.
- **Day 12 — Express Highway Descent to CMB Airport**
  - **Route & Drive:** `Ella → CMB Airport · ~5 hrs via Southern Expressway · ~240 km`
  - **Key Stops:** `Scenic Southern Descent · Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** After a calm breakfast overlooking Ella Gap, descend comfortably onto the Southern Expressway for your smooth private drop-off at Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 12 days.
- 11 nights curated boutique, beach, and hillside stays in your chosen tier with daily breakfast.
- Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur lodging.
- Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners (half-board option available), and personal beverages.
- Heritage site tickets, Pigeon Island boat/permit, surf board rental/lessons, and optional Kumana or Minneriya 4×4 safaris.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $580 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $1,080 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,650 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $2,790 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Do you need to be a surfer to enjoy Arugam Bay?**
   **A:** Not at all! Even if you never touch a surfboard, Arugam Bay offers secluded golden coves, sunrise mangrove safaris in Pottuvil Lagoon, crowd-free leopard safaris in Kumana National Park, and relaxed bohemian beachfront cafés.
2. **Q: Is the 12-day East Coast route suitable for families with older children or teens?**
   **A:** Yes — it is one of Sri Lanka's best summer family adventures, mixing beginner surf lessons, snorkeling, elephant safaris, and light highland walks during July and August school holidays.

---

### 27. Sri Lanka East Coast Tour Package – 14 Days (13 Nights)
- **Slug:** `sri-lanka-east-coast-tour-package-14-days-13-nights`
- **Display Title:** `Sri Lanka East Coast Tour Package – 14 Days (13 Nights)`
- **Category:** `east-coast` (`East Coast Tours`) · **Type:** `round`
- **Badge:** `GRAND SUMMER ODYSSEY` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Wilpattu` (`wilpattu`), `Anuradhapura` (`anuradhapura`), `Trincomalee` (`trincomalee`), `Pasikudah` (`pasikudah`), `Arugam Bay` (`arugam-bay`), `Ella` (`ella`), `Kandy` (`kandy`)
- **Tagline:** `Two glorious summer weeks weaving untamed Wilpattu leopard forests, ancient Anuradhapura, every jewel of the sunlit East Coast, misty Ella's highland railway, and royal Kandy.`

#### Story
When you have two full weeks between May and September, Sri Lanka rewards you with an unmatched grand arc of sunshine and wilderness. Begin on the wild northwest frontier tracking leopards and sloth bears around Wilpattu's tranquil sand-rimmed lakes (*villus*), step back two millennia in UNESCO Anuradhapura, and then spend a radiant full week island-hopping down the dry East Coast — snorkeling Trincomalee's coral gardens, wading Pasikudah's calm lagoon, and unwinding in Arugam Bay's wild coastal bays.

Complete your grand loop by climbing into cool emerald mountains in Ella, riding the legendary highland blue train north toward Kandy, and experiencing the sacred evening drums of the Temple of the Sacred Tooth Relic — all privately chauffeured at a gracious, restorative pace.

#### At a Glance
- **Duration:** `14 Days / 13 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Unhurried Grand Odyssey · ~2.5–3.75 hrs on transfer days with multi-night stays`
- **Best Months:** `May – September (Peak East Coast Sunshine, Wilpattu & Minneriya Season)` · **seasonKeys:** `["may-sep"]`
- **Ideal For:** `Summer holidaymakers, couples & families seeking Sri Lanka's ultimate two-week May–Sep grand loop`

#### Highlights
- Private 4×4 game drive inside crowd-free Wilpattu National Park — Sri Lanka's largest and most atmospheric leopard sanctuary.
- Walk among 2,300-year-old stupas and forest monasteries in UNESCO sacred Anuradhapura.
- Experience all three East Coast moods: Pigeon Island snorkeling (Trincomalee), shallow reef-protected swimming (Pasikudah), and golden surf & lagoon wildlife (Arugam Bay).
- Ascend into cool Ella for Little Adam's Peak, Nine Arch Bridge, and the celebrated highland scenic railway toward Kandy.
- Conclude with sacred Kandy temple rituals and Peradeniya Royal Botanical Gardens before your effortless airport drop-off.

#### Day-by-Day Itinerary (Day 01 – Day 14)
- **Day 01 — Airport Welcome & Negombo Coastal Evening**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beachfront Check-In`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Arrive smoothly to a warm greeting and settle into your Negombo coastal retreat just minutes from the airport.
- **Day 02 — Northwest Wilderness: Arrival at Wilpattu National Park**
  - **Route & Drive:** `Negombo → Wilpattu · ~3.25 hrs · ~145 km`
  - **Key Stops:** `Northwest Coconut Coast · Wilpattu Jungle Camp · Optional Evening Nature Walk`
  - **Meals:** `Breakfast`
  - **Overnight:** `Wilpattu`
  - **Day Story:** Drive north into tranquil dry-zone woodland bordering Wilpattu National Park. Check into a serene safari lodge or tented bush camp where hornbills and deer wander the quiet perimeter.
- **Day 03 — Dawn Private Wilpattu Leopard Safari & Sacred Anuradhapura**
  - **Route & Drive:** `Wilpattu Safari (4–5 hrs) + Wilpattu → Anuradhapura · ~1 hr · ~45 km`
  - **Key Stops:** `Wilpattu National Park Private 4×4 Game Drive · Anuradhapura Ancient City`
  - **Meals:** `Breakfast (packed safari breakfast)`
  - **Overnight:** `Anuradhapura`
  - **Day Story:** Enter Wilpattu at first light in a private 4×4 jeep to follow quiet sandy forest tracks around natural rainwater lakes (*villus*), watching for elusive Sri Lankan leopards, sloth bears, and spotted deer. Afternoon short hop to peaceful Anuradhapura.
- **Day 04 — Ancient Stupas of Anuradhapura to Sunlit Trincomalee**
  - **Route & Drive:** `Anuradhapura → Trincomalee · ~2.25 hrs · ~105 km`
  - **Key Stops:** `Jaya Sri Maha Bodhi & Ruwanwelisaya · Trincomalee Bay · Nilaveli White Sand Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** Explore Anuradhapura's sacred monuments during the gentle morning cool before gliding east onto the sparkling turquoise coast of Trincomalee and Nilaveli.
- **Day 05 — Pigeon Island Snorkeling & Clifftop Thirukoneswaram**
  - **Route & Drive:** `Local Trincomalee & Boat Crossing · ~25 mins`
  - **Key Stops:** `Pigeon Island Marine National Park · Fort Frederick & Thirukoneswaram Kovil · Beach Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Trincomalee`
  - **Day Story:** Spend the morning drifting over clear coral reefs at Pigeon Island and the golden late afternoon admiring sweeping ocean cliffs from Swami Rock inside Fort Frederick.
- **Day 06 — Coastal Hop to Calm Pasikudah Bay**
  - **Route & Drive:** `Trincomalee → Pasikudah · ~2.5 hrs · ~115 km`
  - **Key Stops:** `Scenic Lagoon Drive · Pasikudah Shallow Turquoise Bay`
  - **Meals:** `Breakfast`
  - **Overnight:** `Pasikudah`
  - **Day Story:** Drive down the eastern shoreline to Pasikudah, checking straight into beachfront calm beside Sri Lanka's gentlest reef-protected swimming lagoon.
- **Day 07 — Pure Coastal Leisure in Pasikudah & Kalkudah**
  - **Route & Drive:** `Rest Day · Zero Driving`
  - **Key Stops:** `Pasikudah Lagoon · Kalkudah Palm Beach · Optional Half-Day Polonnaruwa Ruins`
  - **Meals:** `Breakfast`
  - **Overnight:** `Pasikudah`
  - **Day Story:** Enjoy a restorative full day at your own rhythm — swimming, kayaking, spa rest, or an effortless optional visit inland to medieval Polonnaruwa.
- **Day 08 — Batticaloa Lagoons South to Arugam Bay**
  - **Route & Drive:** `Pasikudah → Batticaloa → Arugam Bay · ~3.25 hrs · ~145 km`
  - **Key Stops:** `Batticaloa Dutch Fort & Lagoon Lunch · Arugam Bay Coastal Check-In`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Day Story:** Pause in historic Batticaloa for waterfront fort views and authentic eastern curry before arriving in relaxed Arugam Bay by mid-afternoon.
- **Day 09 — Arugam Bay Surf, Pottuvil Lagoon & Coastal Wilds**
  - **Route & Drive:** `Local Coastal Hops · ~25 mins`
  - **Key Stops:** `Pottuvil Mangrove Lagoon Sunrise Boat · Baby Point / Whiskey Point Beach · Sunset Café`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Day Story:** Glide through Pottuvil Lagoon at dawn watching wild elephants and waterbirds, then spend the afternoon surfing mellow swells or lounging in quiet coastal bays.
- **Day 10 — Kumana National Park Safari or Barefoot Surf Day**
  - **Route & Drive:** `Optional Kumana Transfer · ~1 hr`
  - **Key Stops:** `Optional Kumana Bird & Leopard Safari · Peanut Farm Cove · Arugam Bay Evening`
  - **Meals:** `Breakfast`
  - **Overnight:** `Arugam Bay`
  - **Day Story:** Choose between a private wildlife morning in untamed Kumana National Park or one final barefoot day soaking up Arugam Bay's sunlit Indian Ocean rhythm.
- **Day 11 — Mountain Ascent to Misty Ella**
  - **Route & Drive:** `Arugam Bay → Ella · ~3.25 hrs · ~135 km`
  - **Key Stops:** `Lahugala Elephant Corridor · Ravana Falls · Ella Mountain Ridge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Climb away from the golden eastern plains into refreshing emerald cloud forests, arriving at your Ella hillside retreat overlooking dramatic valley ridges.
- **Day 12 — Ella Ridges, Nine Arch Bridge & Tea Tasting**
  - **Route & Drive:** `Local Ella Exploration · ~20 mins`
  - **Key Stops:** `Little Adam's Peak · Nine Arch Bridge · Single-Origin Ceylon Tea Estate`
  - **Meals:** `Breakfast`
  - **Overnight:** `Ella`
  - **Day Story:** Walk softly up Little Adam's Peak at sunrise, watch trains cross the arched viaduct of Nine Arch Bridge, and tour a working highland tea estate before relaxing on your mountain veranda.
- **Day 13 — Iconic Highland Scenic Railway to Royal Kandy**
  - **Route & Drive:** `Ella → Nanu Oya / Peradeniya (Scenic Rail ~3–6 hrs; luggage goes privately by car) → Kandy`
  - **Key Stops:** `Scenic Highland Blue Train · Ramboda Tea Hills · Temple of the Sacred Tooth Relic`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kandy`
  - **Day Story:** Board the celebrated highland railway through emerald tea hills and cascading waterfalls while your chauffeur transfers your bags privately and meets you seamlessly to bring you into sacred Kandy for evening temple ceremonies.
  - **Optional Upgrade:** Stop overnight in Nuwara Eliya on Day 13 if you have an extra day to split the rail journey.
- **Day 14 — Peradeniya Botanical Gardens & Airport Farewell**
  - **Route & Drive:** `Kandy → CMB Airport · ~3.25 hrs · ~105 km`
  - **Key Stops:** `Peradeniya Royal Botanical Gardens · Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Stroll Peradeniya's royal palm avenues in cool morning air before a calm, timely private transfer to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 14 days.
- 13 nights curated safari, beachfront, mountain, and heritage accommodations in your chosen tier with daily breakfast.
- Airport meet-and-greet, fuel, parking, tolls, and chauffeur accommodation.
- Dedicated private 4×4 jeep for Wilpattu morning safari + highland scenic rail seat coordination.
- Daily bottled water, 24/7 Colombo WhatsApp care, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners (half-board option available), and personal beverages.
- National park entrance fees (Wilpattu, optional Kumana), UNESCO site tickets, Pigeon Island boat/permit, and surf gear.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $670 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $1,280 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,940 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $3,350 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Why does this itinerary visit Wilpattu instead of Yala for wildlife?**
   **A:** Wilpattu lies right along the northern corridor leading into Anuradhapura and the East Coast, stays open throughout May–September without Yala's September conservation closure, and offers far quieter, crowd-free forest trails.
2. **Q: Can we ride just the most scenic 3-hour section of the highland train (Ella to Nanu Oya) on Day 13 instead of the full 6-hour ride to Kandy?**
   **A:** Yes — that is our most popular insider trick! Riding Ella to Nanu Oya captures the most dramatic bridges and tea valleys in 3 comfortable hours, after which your private AC car whisks you smoothly into Kandy with zero fatigue.

---

## Section G — Beach & Wildlife Tour Packages (`beach` [2] & `wildlife` [1] · `type: "round"` · 3 Packages)

---

### 28. Sri Lanka 8 Days Beach Tour Package
- **Slug:** `sri-lanka-8-days-beach-tour-package`
- **Display Title:** `Sri Lanka 8 Days Beach Tour Package`
- **Category:** `beach` (`Beach Escape Tours`) · **Type:** `round`
- **Badge:** `SOUTH COAST SUN` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Bentota` (`bentota`), `Hikkaduwa` (`hikkaduwa`), `Galle` (`galle`), `Unawatuna` (`unawatuna`), `Mirissa` (`mirissa`)
- **Tagline:** `Eight golden, salt-aired days drifting down Sri Lanka's sunniest southern bays — from Bentota's quiet river estuaries and Hikkaduwa's coral turtles to UNESCO Galle Fort, Unawatuna, and Mirissa.`

#### Story
Sometimes the finest Sri Lanka holiday needs no long mountain drives at all — just warm Indian Ocean mornings, gentle reef snorkeling, candlelit coastal seafood, and short, scenic hops between distinct palm-fringed bays. This eight-day private beach escape strings together the southwest and south coast's most inviting stretches of sand, keeping driving legs brief so you spend maximum hours barefoot in the sunshine.

From Bentota's glassy mangrove channels and Hikkaduwa's shallow turtle reefs to historic coral-walled Galle Fort, sheltered Unawatuna Bay, and the crescent sands of Mirissa, your private AC car and local host make every coastal move effortless — with expressway speed back to the airport on your final morning.

#### At a Glance
- **Duration:** `8 Days / 7 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Ultra-Relaxed · Short Coastal Hops (~30–90 mins on transfer days)`
- **Best Months:** `November – April (Peak Calm South-West Seas & Whale Season)` · **seasonKeys:** `["nov-apr"]`
- **Ideal For:** `Winter-sun seekers, couples, families & slow coastal travelers`

#### Highlights
- Drift silently beneath Bentota and Madu River mangrove tunnels spotting kingfishers and water monitors.
- Snorkel beside green sea turtles and reef fish in Hikkaduwa's shallow marine sanctuary.
- Spend golden hour wandering the 17th-century Dutch ramparts, lighthouse, and quiet courtyard cafés of UNESCO Galle Fort.
- Swim in the sheltered turquoise horseshoe cove of Unawatuna and nearby Jungle Beach.
- Unwind for two full nights in Mirissa with optional seasonal blue-whale watching and beachfront sunset dining.

#### Day-by-Day Itinerary (Day 01 – Day 08)
- **Day 01 — Airport Welcome & Breezy First Evening in Negombo**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beach Sunset`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Land smoothly to a warm local welcome and step straight onto Negombo's palm-lined beach within twenty-five minutes — resting effortlessly ahead of your southbound coastal journey.
- **Day 02 — Bentota Golden Sands & Mangrove Lagoon Safari**
  - **Route & Drive:** `Negombo → Bentota · ~2 hrs via Expressway · ~110 km`
  - **Key Stops:** `Bentota Beach · Private Bentota / Madu River Mangrove Boat Cruise · Optional Lunuganga Bawa Estate`
  - **Meals:** `Breakfast`
  - **Overnight:** `Bentota`
  - **Day Story:** Glide smoothly south via expressway into Bentota's quiet, wide sands. Late afternoon, slip into a private wooden boat to explore tranquil river islands, cinnamon groves, and arched mangrove tunnels glowing in sunset light.
- **Day 03 — Coral Reefs & Sea Turtles at Hikkaduwa**
  - **Route & Drive:** `Bentota → Hikkaduwa · ~45 mins · ~36 km`
  - **Key Stops:** `Kosgoda Sea-Turtle Conservation Hatchery · Hikkaduwa Coral Reef & Turtle Beach`
  - **Meals:** `Breakfast`
  - **Overnight:** `Hikkaduwa`
  - **Day Story:** Pause briefly at an ethical sea-turtle conservation hatchery in Kosgoda before arriving in vibrant Hikkaduwa. Spend the sunny afternoon snorkeling gentle shallows or sipping fresh king coconut along the sand.
- **Day 04 — Heritage UNESCO Galle Fort & Sheltered Unawatuna Bay**
  - **Route & Drive:** `Hikkaduwa → Galle → Unawatuna · ~40 mins · ~25 km`
  - **Key Stops:** `UNESCO Galle Dutch Fort · Galle Lighthouse & Ramparts · Unawatuna Crescent Bay`
  - **Meals:** `Breakfast`
  - **Overnight:** `Unawatuna / Galle`
  - **Day Story:** Explore the cobbled streets, Dutch Reformed Church, and independent galleries of 17th-century Galle Fort before settling into nearby Unawatuna's sheltered turquoise horseshoe bay for two calm nights.
- **Day 05 — Unawatuna, Jungle Beach & Fort Courtyard Dining**
  - **Route & Drive:** `Local 10–15 min Coastal Hops`
  - **Key Stops:** `Unawatuna Bay Swim · Rumassala Jungle Beach · Galle Fort Golden-Hour Return`
  - **Meals:** `Breakfast`
  - **Overnight:** `Unawatuna / Galle`
  - **Day Story:** Swim in calm morning water at Jungle Beach tucked beneath forested Rumassala headland, enjoy a quiet spa hour, and head back into Galle Fort at twilight for a memorable courtyard dinner.
- **Day 06 — Coastal Hop to Mirissa's Palm-Fringed Crescent**
  - **Route & Drive:** `Unawatuna → Mirissa · ~45 mins · ~32 km`
  - **Key Stops:** `Koggala & Weligama Scenic Coast · Mirissa Beach · Coconut Tree Hill Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa`
  - **Day Story:** A short, breezy coastal drive brings you into Mirissa, where swaying palms curve around turquoise swells and golden cove headlands. Spend your afternoon swimming or watching sunset paint Coconut Tree Hill.
- **Day 07 — Seasonal Whale Watching & Barefoot Mirissa Leisure**
  - **Route & Drive:** `Rest Day · Optional Morning Harbour Transfer (10 mins)`
  - **Key Stops:** `Optional Ethical Blue-Whale & Dolphin Cruise (Nov–Apr) · Secret Beach Cove · Farewell Beachfront Seafood`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa`
  - **Day Story:** Rise early for an optional responsible-operator boat excursion searching deep southern waters for migrating blue whales and spinner dolphins — or sleep in late and enjoy one last unhurried day beside the waves.
  - **Optional Upgrade:** Private catamaran sunset sail along Weligama and Mirissa's headlands.
- **Day 08 — Smooth Southern Expressway Transfer to Airport**
  - **Route & Drive:** `Mirissa → CMB Airport · ~2.75 hrs via Southern Expressway · ~180 km`
  - **Key Stops:** `Leisurely Oceanfront Breakfast · Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Savor tropical fruit and fresh Ceylon coffee overlooking the ocean before your private chauffeur escorts you straight up the Southern Expressway to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 8 days.
- 7 nights thoughtfully chosen beachfront and heritage boutique stays in your chosen tier with daily breakfast.
- Airport pickup/drop-off, fuel, parking, and all Southern Expressway tolls.
- Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners (half-board option available), and personal beverages.
- Optional Bentota riverboat charter, whale-watching cruise, snorkeling gear, or museum entry fees.
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $390 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $760 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,190 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $2,150 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Should we book this beach tour between May and September?**
   **A:** For May through September, southwest seas become choppy and rainy — we strongly recommend our sunlit **East Coast Tour Packages** (Trincomalee, Nilaveli & Pasikudah) for calm swimming during those months. Between November and April, this southern arc is pure golden perfection.
2. **Q: Can we add a one-day wildlife safari to Yala or Udawalawe from Mirissa?**
   **A:** Easily! From Mirissa, both Udawalawe (~2 hrs) and Yala (~2.25 hrs) make wonderful private half-day or full-day wildlife excursions you can slot into Day 07.

---

### 29. Sri Lanka 10 Days Beach Tour Package
- **Slug:** `sri-lanka-10-days-beach-tour-package`
- **Display Title:** `Sri Lanka 10 Days Beach Tour Package`
- **Category:** `beach` (`Beach Escape Tours`) · **Type:** `round`
- **Badge:** `LAGOON TO SOUTH COAST` · **Bestseller:** `false`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Kalpitiya` (`kalpitiya`), `Beruwala` (`beruwala`), `Bentota` (`bentota`), `Galle` (`galle`), `Weligama` (`weligama`), `Mirissa` (`mirissa`)
- **Tagline:** `Ten sunlit coastal days pairing Kalpitiya's wild northwest dolphin pods and kite lagoons with Beruwala's golden reefs, UNESCO Galle Fort, Weligama surf bays, and Mirissa's serene coves.`

#### Story
Go beyond ordinary beach resorts with a ten-day coastal odyssey showcasing two wonderfully contrasting shorelines of Sri Lanka. Start north on the unspoiled sand-spit peninsula of Kalpitiya — famous for massive pods of acrobatic spinner dolphins, flat-water kitesurfing lagoons, and uncrowded Bar Reef snorkeling — before gliding smoothly down the western expressways to the lush, palm-fringed southern arc of Beruwala, Bentota, UNESCO Galle Fort, Weligama, and Mirissa.

Designed for ocean lovers who crave variety without hurried packing, every coastal hub grants unhurried morning light, salt-breeze verandas, and effortless private AC transfers.

#### At a Glance
- **Duration:** `10 Days / 9 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Relaxed Coastal Loop · 1 scenic expressway transit (~4 hrs), otherwise 30–90 min coastal hops`
- **Best Months:** `November – April (Peak Kalpitiya Dolphins & Calm Southern Seas)` · **seasonKeys:** `["nov-apr"]`
- **Ideal For:** `Ocean lovers, snorkelers, dolphin/whale enthusiasts & winter-sun couples or families`

#### Highlights
- Witness hundreds of wild spinner dolphins offshore and snorkel pristine Bar Reef from uncrowded Kalpitiya Peninsula.
- Enjoy flat-water kayaking or seasonal kitesurfing across serene Puttalam Lagoon.
- Unwind beside Beruwala's golden mile and drift through Bentota's quiet cinnamon-island mangroves.
- Stroll 17th-century UNESCO Galle Dutch Fort ramparts and take mellow beginner surf sessions in Weligama Bay.
- Cap your holiday with two languid nights in Mirissa featuring seasonal blue-whale cruises and sunset cove dining.

#### Day-by-Day Itinerary (Day 01 – Day 10)
- **Day 01 — Airport Welcome & Negombo Coastal Rest**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Negombo Beach Retreat`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Arrive smoothly and unwind beside Negombo's oceanfront, resting well before heading north to wild Kalpitiya Peninsula.
- **Day 02 — North to Unspoiled Kalpitiya Peninsula**
  - **Route & Drive:** `Negombo → Kalpitiya · ~3 hrs · ~135 km`
  - **Key Stops:** `Northwest Coastal Lagoons · Kalpitiya Dutch Fort Exterior · Sunset Sandbar`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kalpitiya`
  - **Day Story:** Travel north past salt pans and coconut groves onto the slender, tranquil peninsula of Kalpitiya. Check into an eco-luxury coastal lodge nestled between lagoon and open ocean for two peaceful nights.
- **Day 03 — Kalpitiya Wild Spinner Dolphins & Bar Reef Snorkeling**
  - **Route & Drive:** `Morning Marine Boat Excursion · ~15 mins to jetty`
  - **Key Stops:** `Offshore Spinner Dolphin Watching (Nov–Apr) · Bar Reef Marine Sanctuary Snorkeling · Lagoon Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Kalpitiya`
  - **Day Story:** Set out on crisp morning seas to watch joyful pods of spinner dolphins leaping beside the waves, followed by clear-water coral snorkeling at Bar Reef. Spend the golden afternoon kayaking the glassy lagoon or simply swinging in a beachfront hammock.
- **Day 04 — Smooth Highway Sweep South to Beruwala & Bentota**
  - **Route & Drive:** `Kalpitiya → Beruwala / Bentota · ~4.25 hrs via Expressway · ~235 km`
  - **Key Stops:** `Scenic Express Transit · Beruwala Golden Beach · Barberyn Lighthouse View`
  - **Meals:** `Breakfast`
  - **Overnight:** `Beruwala / Bentota`
  - **Day Story:** Glide comfortably south down the island's expressways to the lush, calm beaches of Beruwala and Bentota, arriving in time for a warm Indian Ocean swim and sunset cocktails.
- **Day 05 — Bentota Mangroves, Bawa Gardens & Beachfront Calm**
  - **Route & Drive:** `Local 15–20 min Coastal Hops`
  - **Key Stops:** `Private Bentota River Mangrove Safari · Optional Geoffrey Bawa Lunuganga Estate · Beachfront Leisure`
  - **Meals:** `Breakfast`
  - **Overnight:** `Beruwala / Bentota`
  - **Day Story:** Drift along Bentota's bird-rich mangrove estuaries in the morning cool, stroll the modernist tropical gardens of Lunuganga (optional), and spend a relaxed afternoon by the waves.
- **Day 06 — Heritage Romance Inside UNESCO Galle Fort**
  - **Route & Drive:** `Bentota → Galle · ~1.25 hrs · ~65 km`
  - **Key Stops:** `Kosgoda Sea-Turtle Hatchery · UNESCO Galle Dutch Fort · Flag Rock & Lighthouse Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Galle`
  - **Day Story:** Pause briefly at Kosgoda's sea-turtle hatchery before stepping inside 17th-century Galle Fort. Explore quiet colonial boutiques, maritime museums, and golden-hour ocean ramparts.
- **Day 07 — Weligama Bay Surf & Coastal Serenity**
  - **Route & Drive:** `Galle → Weligama · ~40 mins · ~28 km`
  - **Key Stops:** `Weligama Sandy Surf Bay · Taprobane Island View · Beachfront Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Weligama`
  - **Day Story:** Hop smoothly to the wide, gently sloping sands of Weligama Bay — celebrated across Asia as one of the friendliest warm-water bays for first-time surfers and longboarders, with calm corners for effortless floating.
- **Day 08 — Mirissa Coves & Coconut Tree Hill**
  - **Route & Drive:** `Weligama → Mirissa · ~15 mins · ~7 km`
  - **Key Stops:** `Mirissa Main Bay · Secret Beach Cove · Coconut Tree Hill Sunset`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa`
  - **Day Story:** Just fifteen minutes down the coast, check into your boutique Mirissa sanctuary for your final two oceanfront nights — strolling between shaded coves and sunlit seafood cafés.
- **Day 09 — Mirissa Whale Waters or Pure Coastal Bliss**
  - **Route & Drive:** `Rest Day · Optional Morning Boat Transfer`
  - **Key Stops:** `Optional Ethical Blue-Whale Cruise (Nov–Apr) · Reef Snorkeling · Farewell Candlelit Seafood Dinner`
  - **Meals:** `Breakfast`
  - **Overnight:** `Mirissa`
  - **Day Story:** Spend your last full day entirely on your terms — searching offshore for blue whales at sunrise, enjoying an Ayurvedic massage, or savoring fresh grilled red snapper with toes in the sand.
- **Day 10 — Express Highway Departure to CMB Airport**
  - **Route & Drive:** `Mirissa → CMB Airport · ~2.75 hrs via Southern Expressway · ~180 km`
  - **Key Stops:** `Unhurried Coastal Breakfast · Private CMB Airport Transfer`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Leave Mirissa refreshed and sun-kissed for a smooth, direct Southern Expressway transfer straight to your flight at Colombo Airport.

#### What's Included
- Private air-conditioned vehicle and licensed English-speaking chauffeur-guide for all 10 days.
- 9 nights carefully vetted beachfront and heritage stays in your chosen tier with daily breakfast.
- Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.
- Daily bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and travel insurance.
- Lunches, dinners (half-board option available), and personal beverages.
- Optional marine excursions (Kalpitiya dolphin/Bar Reef boat, Bentota mangrove cruise, Mirissa whale watching, surf lessons).
- Voluntary gratuities.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only:** `From $495 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique:** `From $960 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage (Popular):** `From $1,490 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Villa:** `From $2,690 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Are dolphin and whale boat operators chosen ethically?**
   **A:** Yes — we partner exclusively with licensed marine skippers who respect whale-and-dolphin approach distances, cut engines calmly near pods, and never chase or encircle marine wildlife.
2. **Q: Is Kalpitiya also good for kitesurfing?**
   **A:** Yes! Kalpitiya enjoys two world-class kitesurfing wind seasons: May–September (strong steady summer winds) and December–February (gentler winter thermal breezes, pairing beautifully with dolphin watching and south-coast sunshine).

---

### 30. Sri Lanka 15 Days Wildlife Tour Package
- **Slug:** `sri-lanka-15-days-wildlife-tour-package`
- **Display Title:** `Sri Lanka 15 Days Wildlife Tour Package`
- **Category:** `wildlife` (`Wildlife & Safari Tours`) · **Type:** `round`
- **Badge:** `BESTSELLER` · **Bestseller:** `true`
- **Route Stops (`destId`):** `Negombo` (`negombo`), `Wilpattu` (`wilpattu`), `Minneriya` (`minneriya`), `Knuckles Range` (`knuckles-range`), `Horton Plains` (`horton-plains`), `Yala` (`yala`), `Bundala` (`bundala`), `Sinharaja` (`sinharaja`)
- **Tagline:** `An extraordinary fifteen-day natural-history expedition spanning seven distinct Sri Lankan ecosystems — from Wilpattu and Yala leopards and Minneriya elephant herds to Knuckles cloud forests, Bundala wetlands, and UNESCO Sinharaja Rainforest.`

#### Story
For an island of its intimate size, Sri Lanka ranks among the richest biodiversity hotspots on Earth — transitioning within hours from dry-zone leopard forests and ancient elephant reservoirs to misty montane cloud plains, coastal flamingo lagoons, and primary lowland rainforest alive with endemic bird flocks. This flagship fifteen-day private wildlife expedition connects all seven of the island's signature habitats in one fluid clockwise loop.

Rather than rushing through noisy park gates, every stop pairs private 4×4 safari jeeps and experienced local trackers or naturalist guides with tranquil eco-lodges and safari camps positioned right beside the wilderness — giving wildlife photographers, birders, and passionate nature lovers the patience that turns sightings into lifelong memories.

#### At a Glance
- **Duration:** `15 Days / 14 Nights`
- **Start / End:** `CMB Airport Arrival & Departure`
- **Driving Pace:** `Purposeful Expedition · 2-night sanctuary stays with ~2.5–4 hr inter-park hops`
- **Best Months:** `Year-Round (Peak All-Island Dry Season Jan – Apr · Minneriya Gathering Jul – Oct)` *(Yala Block 1 Sep–Oct conservation closure seamlessly routed via Yala Block 5 / Udawalawe / Kumana)* · **seasonKeys:** `["nov-apr", "may-sep", "year-round"]`
- **Ideal For:** `Wildlife photographers, serious birdwatchers, naturalists & nature-loving families`

#### Highlights
- Track Sri Lankan leopards and sloth bears along tranquil forested *villu* lakes in crowd-free Wilpattu National Park.
- Witness free-roaming wild Asian elephant herds gathering along Minneriya / Kaudulla reservoir grasslands.
- Walk misty cloud-forest valleys in UNESCO Knuckles Conservation Forest and trek Horton Plains to World's End spotting endemic whistling thrush and sambar deer.
- Embark on dawn and dusk private 4×4 game drives inside iconic Yala National Park plus Ramsar-listed coastal bird wetlands at Bundala.
- Step beneath towering primary canopy inside UNESCO Sinharaja Rainforest with an expert naturalist spotting red-faced malkoha, blue magpie, and mixed-species feeding flocks.

#### Day-by-Day Itinerary (Day 01 – Day 15)
- **Day 01 — Airport Welcome & Muthurajawela Wetland Fringe (Negombo)**
  - **Route & Drive:** `CMB Airport → Negombo · ~25 mins · ~12 km`
  - **Key Stops:** `CMB Airport Meet & Greet · Optional Muthurajawela Marsh Sunset Birding Boat`
  - **Meals:** `At Leisure`
  - **Overnight:** `Negombo`
  - **Day Story:** Meet your naturalist-savvy chauffeur-guide at CMB Airport and unwind by Negombo's lagoon. Early arrivals can take a gentle sunset boat glide through Muthurajawela wetlands to spot purple herons, brahminy kites, and crocodiles.
- **Day 02 — Northwest Wilderness Arrival at Wilpattu National Park**
  - **Route & Drive:** `Negombo → Wilpattu · ~3.25 hrs · ~145 km`
  - **Key Stops:** `Wilpattu Forest Lodge Check-In · Afternoon Private 4×4 Introductory Game Drive`
  - **Meals:** `Breakfast`
  - **Overnight:** `Wilpattu`
  - **Day Story:** Drive north to the forested perimeter of Wilpattu — Sri Lanka's oldest and largest national park. Head out on a quiet late-afternoon 4×4 drive past sandy rainwater lakes searching for leopards, spotted deer, and Malabar pied hornbills.
- **Day 03 — Full-Day Immersion Inside Wilpattu National Park**
  - **Route & Drive:** `Private 4×4 Safari Tracks inside Wilpattu`
  - **Key Stops:** `Wilpattu Deep Forest Villus · Dawn & Afternoon Tracking (or Full-Day Expedition with Picnic)`
  - **Meals:** `Breakfast (packed bush breakfast)`
  - **Overnight:** `Wilpattu`
  - **Day Story:** Enter right at `06:00 AM` when nocturnal tracks are fresh on the red sand. Enjoy patient, crowd-free tracking for Sri Lankan leopard, sloth bear, barking deer, and nesting waterbirds across tranquil inner *villus*.
- **Day 04 — Wild Elephant Corridor: Minneriya / Kaudulla National Park**
  - **Route & Drive:** `Wilpattu → Habarana / Minneriya · ~2.5 hrs · ~110 km`
  - **Key Stops:** `Habarana Eco-Lodge · Afternoon Private 4×4 Elephant Safari at Minneriya (or Kaudulla / Hurulu)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Cross the dry-zone heartland to Habarana, then transfer into a private 4×4 jeep for golden-hour viewing of wild Asian elephant herds drinking and grazing along ancient king-built reservoir shores.
- **Day 05 — Dry-Zone Birding & Sigiriya Sanctuary Morning**
  - **Route & Drive:** `Local Sigiriya Forest Edge · ~30 mins`
  - **Key Stops:** `Sigiriya Sanctuary Dawn Birdwalk (Indian Pitta, Paradise Flycatcher) · Optional Sigiriya Rock or Second Park Drive`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sigiriya / Habarana`
  - **Day Story:** Walk the shaded wooded perimeter around Sigiriya Sanctuary at first light with binoculars — prime habitat for Sri Lanka grey hornbill, purple-faced langur, and migratory pittas — with an optional afternoon second safari or rock ascent.
- **Day 06 — Ascent into UNESCO Knuckles Mountain Range**
  - **Route & Drive:** `Habarana → Knuckles Foothills · ~2.75 hrs · ~105 km`
  - **Key Stops:** `Matale Valley Ascent · Eco-Mountain Lodge · Evening Cloud-Forest Briefing`
  - **Meals:** `Breakfast`
  - **Overnight:** `Knuckles Range`
  - **Day Story:** Leave dry-zone plains behind and climb into the rugged, mist-draped ridges of the UNESCO Knuckles Conservation Forest — a biodiversity sanctuary rich in endemic lizards, highland orchids, and crystal mountain streams.
- **Day 07 — Guided Cloud-Forest Biodiversity Trek in Knuckles**
  - **Route & Drive:** `Guided Foot Trails inside Knuckles Conservation Area`
  - **Key Stops:** `Cloud-Forest Ridge Walk · Terraced Village Streams · Endemic Flora & Amphibian Spotting`
  - **Meals:** `Breakfast (picnic trail lunch optional)`
  - **Overnight:** `Knuckles Range`
  - **Day Story:** Set out with a specialist local mountain naturalist through cardamom-scented forest trails and cascading streams, searching for rare horn-nosed lizards, layard's parakeets, and sweeping misty valley panoramas.
- **Day 08 — High-Elevation Tea Country to Horton Plains Gateway**
  - **Route & Drive:** `Knuckles → Nuwara Eliya / Pattipola · ~4 hrs · ~120 km`
  - **Key Stops:** `Highland Tea Valleys · Victoria Park Endemic Birding (Kashmir Flycatcher / Pied Thrush)`
  - **Meals:** `Breakfast`
  - **Overnight:** `Nuwara Eliya / Horton Plains Gateway`
  - **Day Story:** Wind south through central tea estates into crisp 1,900-meter mountain air near Horton Plains, pausing in Nuwara Eliya's leafy Victoria Park for effortless late-afternoon highland birding.
- **Day 09 — Dawn Montane Trek at UNESCO Horton Plains & Descent to Yala**
  - **Route & Drive:** `Horton Plains (9 km loop) + Nuwara Eliya → Yala · ~4 hrs · ~155 km`
  - **Key Stops:** `Horton Plains National Park (World's End, Baker's Falls, Sambar Deer & Highland Endemics) · Yala Wilderness Camp`
  - **Meals:** `Breakfast (packed early breakfast)`
  - **Overnight:** `Yala`
  - **Day Story:** Walk Horton Plains' rolling patana grasslands at dawn before mist closes over the sheer drop of World's End, spotting shaggy sambar deer, bear monkeys, and dull-blue flycatchers. Descend smoothly to your Yala jungle lodge by evening.
- **Day 10 — Private Dawn & Dusk 4×4 Safaris Inside Yala National Park**
  - **Route & Drive:** `Private 4×4 Game Drives Inside Yala (Block 1 & quieter Block 5)`
  - **Key Stops:** `Yala Dawn Leopard Tracking · Midday Camp Siesta · Golden-Hour Lagoon Drive`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala`
  - **Day Story:** Spend a dedicated full wildlife day in Yala — entering at `06:00 AM` when leopards patrol sandy tracks and returning after a quiet midday rest for an afternoon loop across coastal dunes, granite boulders, and crocodile-lined waterholes.
  - **Optional Upgrade:** Full-day continuous bush expedition inside Yala with shaded picnic lunch by the Menik River.
- **Day 11 — Ramsar Wetlands of Bundala National Park**
  - **Route & Drive:** `Yala ↔ Bundala · ~45 mins each way · ~35 km`
  - **Key Stops:** `Bundala National Park Private 4×4 Safari · Coastal Lagoons & Migratory Waders · Tissa Wewa Dusk`
  - **Meals:** `Breakfast`
  - **Overnight:** `Yala / Tissamaharama`
  - **Day Story:** Trade busy jeep tracks for the serene coastal lagoons of UNESCO/Ramsar-listed Bundala National Park — a paradise for painted storks, black-necked storks, spoonbills, golden jackals, estuarine crocodiles, and seasonal greater flamingos (Nov–Mar).
- **Day 12 — Journey West to UNESCO Sinharaja Primary Rainforest**
  - **Route & Drive:** `Yala → Sinharaja (Deniyaya or Kudawa Gate) · ~3.5 hrs · ~150 km`
  - **Key Stops:** `Optional Udawalawe Elephant Transit Home Observation en route · Sinharaja Rainforest Eco-Lodge`
  - **Meals:** `Breakfast`
  - **Overnight:** `Sinharaja`
  - **Day Story:** Travel west across southern foothills (pausing respectfully at Udawalawe's ethical Elephant Transit Home viewing platform if desired) before checking into an intimate eco-lodge nestled beside the emerald canopy of UNESCO Sinharaja Rainforest.
- **Day 13 — Deep Canopy Walk Inside UNESCO Sinharaja Rainforest**
  - **Route & Drive:** `Guided Rainforest Foot Expedition (5–7 hrs gentle trail pace)`
  - **Key Stops:** `Sinharaja Biosphere Reserve · Mixed-Species Bird Flocks · Giant Dipterocarp Canopy & Waterfall Stream`
  - **Meals:** `Breakfast (packed trail lunch arranged)`
  - **Overnight:** `Sinharaja`
  - **Day Story:** Step beneath cathedral-tall rainforest trees with a seasoned Sinharaja naturalist tracker to witness Sri Lanka's famous mixed-species bird waves — searching for Sri Lanka blue magpie, red-faced malkoha, green-billed coucal, purple-faced leaf monkeys, and vivid endemic reptiles.
- **Day 14 — Rainforest Dawn Birding & Final Evening in Negombo / Colombo**
  - **Route & Drive:** `Sinharaja → Colombo / Negombo · ~3.75 hrs via Southern Expressway · ~155 km`
  - **Key Stops:** `Morning Veranda Birding at Eco-Lodge · Express Drive North · Coastal Farewell Dinner`
  - **Meals:** `Breakfast`
  - **Overnight:** `Colombo / Negombo`
  - **Day Story:** Enjoy one last chorus of forest cicadas and barbets from your lodge veranda over hot Ceylon coffee before joining the Southern Expressway north for a restful final evening by the coast.
- **Day 15 — Leisurely Morning & Private Airport Departure**
  - **Route & Drive:** `Colombo / Negombo → CMB Airport · ~30–45 mins`
  - **Key Stops:** `Private CMB Airport Drop-Off`
  - **Meals:** `Breakfast`
  - **Overnight:** `Departure`
  - **Day Story:** Depart refreshed with an extraordinary catalog of Sri Lanka's wild habitats, escorted effortlessly to Bandaranaike International Airport.

#### What's Included
- Private air-conditioned vehicle and wildlife-experienced licensed English-speaking chauffeur-guide for all 15 days.
- 14 nights curated safari lodges, tented camps, cloud-forest eco-retreats, and boutique stays in your chosen tier with daily breakfast.
- Airport pickup/drop-off, fuel, parking, expressway tolls, and chauffeur accommodation.
- Dedicated private 4×4 safari jeeps with local trackers across Wilpattu, Minneriya, Yala, and Bundala + naturalist trekking coordination for Knuckles and Sinharaja.
- Daily chilled bottled water, 24/7 Colombo WhatsApp concierge, and Zero Forced Shop Detours Guarantee.

#### What's Not Included
- International flights, Sri Lanka Visa (ETA), and personal travel insurance.
- Lunches, dinners (full-board bush dining strongly recommended & available on request at remote lodges), and personal beverages.
- Official Department of Wildlife Conservation national park entry permits (Wilpattu, Minneriya, Horton Plains, Yala, Bundala, Sinharaja) *(itemized transparently or pre-bundled on request)*.
- Binoculars/telephoto lens rental and voluntary gratuities for chauffeur, trackers, and naturalists.

#### Indicative Pricing (USD · Per Person, 2 Sharing) `[INDICATIVE PLACEHOLDER — VERIFY]`
- **Chauffeur-Only (+ Vehicle Logistics):** `From $780 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **3★ Boutique & Eco-Lodges:** `From $1,690 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **4★ Heritage & Safari Camps (Popular):** `From $2,590 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`
- **5★ Luxury Tented Camps & Eco-Villas:** `From $4,450 pp` `[INDICATIVE PLACEHOLDER — VERIFY]`

#### Package-Specific FAQs
1. **Q: Do we need special gear for Sinharaja Rainforest and Knuckles cloud-forest walks?**
   **A:** Bring lightweight long-sleeved neutral clothing, breathable hiking shoes with good grip, a light rain poncho, and binoculars. Our Sinharaja naturalist guides provide clean cotton leech socks before entering damp forest trails — a routine, painless part of healthy rainforest ecosystems.
2. **Q: Can we upgrade to a dedicated specialist wildlife/birding naturalist guide for the entire 15 days?**
   **A:** Yes — for keen wildlife photographers or twitchers aiming for all 34 Sri Lankan endemic birds, we can pair your private vehicle with a nationally licensed naturalist-ornithologist from Day 01 to Day 15.

---

## Batch A Canonical Parity Verification Summary (30 / 30 Packages Complete)

| # | Canonical `slug` | Category Key | Type | Duration | Verified Route `destId`s |
| :-: | :--- | :---: | :---: | :--- | :--- |
| 01 | `colombo-city-day-tour` | `colombo-day` | `day` | Full Day (8–10 hrs) | `colombo` |
| 02 | `colombo-to-yala-day-tour` | `colombo-day` | `day` | Full Day (14–16 hrs) | `colombo`, `yala` |
| 03 | `colombo-to-dambulla-and-sigiriya-day-tour-with-village-safari` | `colombo-day` | `day` | Full Day (13–15 hrs) | `colombo`, `dambulla`, `sigiriya` |
| 04 | `colombo-to-galle-day-tour` | `colombo-day` | `day` | Full Day (10–12 hrs) | `colombo`, `bentota`, `galle` |
| 05 | `kandy-city-tour` | `kandy-day` | `day` | Full Day (7–9 hrs) | `kandy` |
| 06 | `kandy-to-nuwara-eliya` | `kandy-day` | `day` | Full Day (10–12 hrs) | `kandy`, `nuwara-eliya` |
| 07 | `kandy-to-pinnawala` | `kandy-day` | `day` | Full Day (7–8 hrs) | `kandy`, `pinnawala` |
| 08 | `kandy-to-sigiriya-day-tour` | `kandy-day` | `day` | Full Day (10–12 hrs) | `kandy`, `dambulla`, `sigiriya` |
| 09 | `kandy-to-minneriya-tour` | `kandy-day` | `day` | Full Day (10–12 hrs) | `kandy`, `dambulla`, `minneriya` |
| 10 | `07-days-honeymoon-package` | `honeymoon` | `round` | 7 Days / 6 Nights | `kandy`, `nuwara-eliya`, `ella`, `bentota` |
| 11 | `12-days-sri-lanka-honeymoon-tour` | `honeymoon` | `round` | 12 Days / 11 Nights | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella`, `yala`, `mirissa`, `galle` |
| 12 | `sri-lanka-4-days-budget-tour` | `budget` | `round` | 4 Days / 3 Nights | `colombo`, `dambulla`, `sigiriya`, `kandy` |
| 13 | `5-days-budget-tour` | `budget` | `round` | 5 Days / 4 Nights | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `colombo` |
| 14 | `4-days-city-budget-tour` | `budget` | `round` | 4 Days / 3 Nights | `negombo`, `kandy`, `galle`, `colombo` |
| 15 | `3-days-budget-tour` | `budget` | `round` | 3 Days / 2 Nights | `colombo`, `kandy`, `bentota` |
| 16 | `5-days-south-and-city-budget-tour` | `budget` | `round` | 5 Days / 4 Nights | `colombo`, `bentota`, `hikkaduwa`, `galle`, `mirissa` |
| 17 | `sri-lanka-6-days-budget-tour` | `budget` | `round` | 6 Days / 5 Nights | `negombo`, `sigiriya`, `kandy`, `nuwara-eliya`, `galle` |
| 18 | `5-days-ramayana-tour` | `ramayana` | `round` | 5 Days / 4 Nights | `colombo`, `kandy`, `nuwara-eliya`, `ella` |
| 19 | `7-days-ramayana-tour` | `ramayana` | `round` | 7 Days / 6 Nights | `negombo`, `kandy`, `nuwara-eliya`, `ella`, `colombo` |
| 20 | `8-days-ramayana-tour` | `ramayana` | `round` | 8 Days / 7 Nights | `negombo`, `trincomalee`, `sigiriya`, `kandy`, `nuwara-eliya`, `ella` |
| 21 | `11-days-ramayana-tour` | `ramayana` | `round` | 11 Days / 10 Nights | `negombo`, `mannar`, `anuradhapura`, `trincomalee`, `kandy`, `nuwara-eliya`, `ella`, `colombo` |
| 22 | `5-days-cultural-tour` | `cultural` | `round` | 5 Days / 4 Nights | `negombo`, `dambulla`, `sigiriya`, `polonnaruwa`, `kandy` |
| 23 | `12-days-cultural-tour` | `cultural` | `round` | 12 Days / 11 Nights | `negombo`, `anuradhapura`, `sigiriya`, `polonnaruwa`, `kandy`, `nuwara-eliya`, `galle` |
| 24 | `sri-lanka-east-coast-tour-package-8-days-7-nights` | `east-coast` | `round` | 8 Days / 7 Nights | `negombo`, `sigiriya`, `trincomalee`, `nilaveli`, `pasikudah`, `kandy` |
| 25 | `sri-lanka-east-coast-tour-package-10-days` | `east-coast` | `round` | 10 Days / 9 Nights | `negombo`, `dambulla`, `sigiriya`, `trincomalee`, `pasikudah`, `kalkudah`, `kandy` |
| 26 | `sri-lanka-east-coast-tour-package-12-days` | `east-coast` | `round` | 12 Days / 11 Nights | `negombo`, `anuradhapura`, `sigiriya`, `trincomalee`, `batticaloa`, `arugam-bay`, `ella` |
| 27 | `sri-lanka-east-coast-tour-package-14-days-13-nights` | `east-coast` | `round` | 14 Days / 13 Nights | `negombo`, `wilpattu`, `anuradhapura`, `trincomalee`, `pasikudah`, `arugam-bay`, `ella`, `kandy` |
| 28 | `sri-lanka-8-days-beach-tour-package` | `beach` | `round` | 8 Days / 7 Nights | `negombo`, `bentota`, `hikkaduwa`, `galle`, `unawatuna`, `mirissa` |
| 29 | `sri-lanka-10-days-beach-tour-package` | `beach` | `round` | 10 Days / 9 Nights | `negombo`, `kalpitiya`, `beruwala`, `bentota`, `galle`, `weligama`, `mirissa` |
| 30 | `sri-lanka-15-days-wildlife-tour-package` | `wildlife` | `round` | 15 Days / 14 Nights | `negombo`, `wilpattu`, `minneriya`, `knuckles-range`, `horton-plains`, `yala`, `bundala`, `sinharaja` |
