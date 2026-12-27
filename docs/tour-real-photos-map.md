# Ceylon Voyage Sri Lanka — 100% Real Sri Lanka Tour Photography Replacement Map

> **Audit & Asset Sourcing Report for Frontend Integration (`js/tours-data.js`)**
> **Owner Directive:** Replace all illustrated, composite, cutout, duplicate, watermarked, or AI-looking tour package visuals with **100% genuine real Sri Lanka photographs** (zero AI-generated images).
> **Status:** All **21** newly sourced real photographs are optimized as crisp 16:10 `.webp` assets (`93–214 KB`, zero watermarks) inside `assets/images/tours/` and visually verified. `js/tours-data.js` has **not** been edited yet so Frontend Dev can apply this exact map cleanly.

## 1. Executive Summary & Visual Audit Findings

- **Total Tour Packages Audited:** **46** (`js/tours-data.js`)
- **Unique Real `heroImage`s Mapped:** **46 / 46** (zero duplicates across all 46 cards)
- **Package `heroImage`s Replaced:** **26 / 46** (21 newly sourced real photos in `assets/images/tours/` + 3 previously unused verified real local photos: `sltda/beruwela.webp`, `sltda/kitulgala.webp`, `what-to-do/sun-and-beach.webp`, `what-to-do/spice-gardens.webp`)
- **Package `gallery[]` Arrays Cleaned:** **45 / 46** (zero AI renders, zero cutouts, zero watermarks, zero intra-gallery duplicates)
- **`HUB_META` Category Banner Heroes Updated:** **11 / 15**
- **New Real `.webp` Assets Saved in `assets/images/tours/`:** **21** (all visually inspected, 1280–1440px wide, 16:10 aspect ratio, **93.1 KB – 214.4 KB**)

### Rejected / Flagged Legacy Assets (Eliminated from `js/tours-data.js`)

| Legacy Path | Visual Audit Verdict |
|---|---|
| `assets/images/day-wildlife-panorama.webp` | Thin composite strip (1024x128) |
| `assets/images/dest-galle.webp` | AI-generated render |
| `assets/images/dest-kandy.webp` | AI-generated render (duplicate of exp-culture.webp) |
| `assets/images/dest-mirissa.webp` | AI-generated render |
| `assets/images/dest-nuwara-eliya.webp` | AI-generated render (duplicate of service-private-tours.webp) |
| `assets/images/dest-trincomalee.webp` | AI-generated render (duplicate of service-beach.webp) |
| `assets/images/dest-yala.webp` | AI-generated render |
| `assets/images/exp-culture.webp` | AI-generated render (duplicate of dest-kandy.webp) |
| `assets/images/exp-food.webp` | AI-generated render (duplicate of service-hotels.webp) |
| `assets/images/hero-beach.webp` | AI-generated render |
| `assets/images/hero-ella.webp` | AI-generated render |
| `assets/images/hero-sigiriya.webp` | AI-generated render (duplicated on 2 heroes + 21 galleries) |
| `assets/images/ramayana-hanuman.webp` | Illustrated cutout on white background (674x345) |
| `assets/images/ramayana-panorama.webp` | Painted illustration strip (2048x256) |
| `assets/images/ramayana-ravana.webp` | Painted illustration on white background (553x576) |
| `assets/images/service-adventure.webp` | AI-generated render |
| `assets/images/service-beach.webp` | AI-generated render (duplicate of dest-trincomalee.webp) |
| `assets/images/service-hotels.webp` | AI-generated render |
| `assets/images/service-private-tours.webp` | AI-generated render (duplicate of dest-nuwara-eliya.webp) |
| `assets/images/service-wildlife.webp` | AI-generated render |
| `assets/images/sltda/hikkaduwa.webp` | Contains photographer watermark (© stefanomolinari.com) |
| `assets/images/sri-lanka-train.webp` | Cutout graphic on white background (967x159) |
| `assets/images/steam-train-wide.webp` | Cutout graphic on black background (1744x438) |

### Additional Quality Upgrades Made
- **`assets/images/sltda/hikkaduwa.webp`:** Visual inspection spotted a bottom-right photographer watermark (`© stefanomolinari.com`) — replaced everywhere with clean, watermark-free real beach photography (`sltda/beruwela.webp` / `tours/unawatuna-golden-beach.webp`).
- **`assets/images/sltda/batticaloa.webp`:** Portrait (`1200×1515`) photo previously assigned to `sri-lanka-east-coast-tour-package-14-days-13-nights` (which visits Wilpattu, not Batticaloa) — replaced with landscape `assets/images/tours/wilpattu-national-park.webp`.
- **`7-days-ramayana-tour`:** Previously used Buddhist stupa `what-to-do/pilgrimage.webp` — upgraded to genuine **`assets/images/tours/ravana-falls-ella.webp`** so all 4 Ramayana Trail packages feature authentic Ramayana sites (Seetha Amman Temple, Ravana Falls, Koneswaram Temple, Munneswaram Temple).
- **`kandy-to-pinnawala`:** Upgraded from generic safari elephants (`what-to-do/untamed-sri-lanka.webp`) to genuine **`assets/images/tours/pinnawala-elephants-river.webp`** (elephants bathing in Ma Oya River).

## 2. `HUB_META` Category Banner Replacements (`tours.html?category=...`)

| Hub Key | Old `heroImage` | New Real `heroImage` | Action |
|---|---|---|---|
| `all` | `assets/images/hero-sigiriya.webp` | `assets/images/tours/sigiriya-lion-rock.webp` | **Replace** |
| `day-tours` | `assets/images/sltda/colombo.webp` | `assets/images/sltda/colombo.webp` | Keep (Verified Real) |
| `round-tours` | `assets/images/sri-lanka-train.webp` | `assets/images/tours/nine-arch-bridge-train.webp` | **Replace** |
| `colombo-day` | `assets/images/sltda/colombo.webp` | `assets/images/sltda/colombo.webp` | Keep (Verified Real) |
| `kandy-day` | `assets/images/dest-kandy.webp` | `assets/images/tours/kandy-temple-of-tooth.webp` | **Replace** |
| `honeymoon` | `assets/images/what-to-do/romantic-sri-lanka.webp` | `assets/images/what-to-do/romantic-sri-lanka.webp` | Keep (Verified Real) |
| `budget` | `assets/images/hero-ella.webp` | `assets/images/tours/nine-arch-bridge-train.webp` | **Replace** |
| `ramayana` | `assets/images/ramayana-panorama.webp` | `assets/images/tours/seetha-amman-temple.webp` | **Replace** |
| `cultural` | `assets/images/what-to-do/heritage-sri-lanka.webp` | `assets/images/what-to-do/heritage-sri-lanka.webp` | Keep (Verified Real) |
| `east-coast` | `assets/images/dest-trincomalee.webp` | `assets/images/tours/trincomalee-nilaveli-beach.webp` | **Replace** |
| `beach` | `assets/images/hero-beach.webp` | `assets/images/tours/unawatuna-golden-beach.webp` | **Replace** |
| `wildlife` | `assets/images/dest-yala.webp` | `assets/images/tours/yala-leopard.webp` | **Replace** |
| `sightseeing` | `assets/images/sri-lanka-train.webp` | `assets/images/tours/hill-country-scenic-train.webp` | **Replace** |
| `cultural-ramayana` | `assets/images/ramayana-panorama.webp` | `assets/images/tours/koneswaram-temple-trincomalee.webp` | **Replace** |
| `beach-wildlife` | `assets/images/hero-beach.webp` | `assets/images/tours/mirissa-coconut-tree-hill.webp` | **Replace** |

## 3. Complete 46-Package `heroImage` & `gallery` Replacement Table

| # | Slug | Category | Old `heroImage` | New Real `heroImage` (Unique) | Action |
|---|---|---|---|---|---|
| 1 | `colombo-city-day-tour` | `colombo-day` | `assets/images/sltda/colombo.webp` | `assets/images/sltda/colombo.webp` | Keep (Verified Real) |
| 2 | `colombo-to-yala-day-tour` | `colombo-day` | `assets/images/dest-yala.webp` | `assets/images/tours/yala-leopard.webp` | **Replace Hero + Gallery** |
| 3 | `colombo-to-dambulla-and-sigiriya-day-tour-with-village-safari` | `colombo-day` | `assets/images/hero-sigiriya.webp` | `assets/images/tours/sigiriya-lion-rock.webp` | **Replace Hero + Gallery** |
| 4 | `colombo-to-galle-day-tour` | `colombo-day` | `assets/images/dest-galle.webp` | `assets/images/tours/galle-dutch-fort-lighthouse.webp` | **Replace Hero + Gallery** |
| 5 | `kandy-city-tour` | `kandy-day` | `assets/images/dest-kandy.webp` | `assets/images/tours/kandy-temple-of-tooth.webp` | **Replace Hero + Gallery** |
| 6 | `kandy-to-nuwara-eliya` | `kandy-day` | `assets/images/dest-nuwara-eliya.webp` | `assets/images/tours/nuwara-eliya-tea-estates.webp` | **Replace Hero + Gallery** |
| 7 | `kandy-to-pinnawala` | `kandy-day` | `assets/images/what-to-do/untamed-sri-lanka.webp` | `assets/images/tours/pinnawala-elephants-river.webp` | **Replace Hero + Gallery** |
| 8 | `kandy-to-sigiriya-day-tour` | `kandy-day` | `assets/images/sltda/dambulla.webp` | `assets/images/sltda/dambulla.webp` | Clean Gallery Only |
| 9 | `kandy-to-minneriya-tour` | `kandy-day` | `assets/images/sltda/minneriya.webp` | `assets/images/sltda/minneriya.webp` | Clean Gallery Only |
| 10 | `07-days-honeymoon-package` | `honeymoon` | `assets/images/what-to-do/romantic-sri-lanka.webp` | `assets/images/what-to-do/romantic-sri-lanka.webp` | Clean Gallery Only |
| 11 | `12-days-sri-lanka-honeymoon-tour` | `honeymoon` | `assets/images/service-hotels.webp` | `assets/images/tours/ceylon-tea-bungalow-villa.webp` | **Replace Hero + Gallery** |
| 12 | `sri-lanka-4-days-budget-tour` | `budget` | `assets/images/sltda/kandy.webp` | `assets/images/sltda/kandy.webp` | Clean Gallery Only |
| 13 | `5-days-budget-tour` | `budget` | `assets/images/sltda/ella.webp` | `assets/images/sltda/ella.webp` | Clean Gallery Only |
| 14 | `4-days-city-budget-tour` | `budget` | `assets/images/sltda/negombo.webp` | `assets/images/sltda/negombo.webp` | Clean Gallery Only |
| 15 | `3-days-budget-tour` | `budget` | `assets/images/sltda/bentota.webp` | `assets/images/sltda/bentota.webp` | Clean Gallery Only |
| 16 | `5-days-south-and-city-budget-tour` | `budget` | `assets/images/sltda/hikkaduwa.webp` | `assets/images/sltda/beruwela.webp` | **Replace Hero + Gallery** |
| 17 | `sri-lanka-6-days-budget-tour` | `budget` | `assets/images/what-to-do/suggested-itineraries.webp` | `assets/images/what-to-do/suggested-itineraries.webp` | Clean Gallery Only |
| 18 | `5-days-ramayana-tour` | `ramayana` | `assets/images/ramayana-panorama.webp` | `assets/images/tours/seetha-amman-temple.webp` | **Replace Hero + Gallery** |
| 19 | `7-days-ramayana-tour` | `ramayana` | `assets/images/what-to-do/pilgrimage.webp` | `assets/images/tours/ravana-falls-ella.webp` | **Replace Hero + Gallery** |
| 20 | `8-days-ramayana-tour` | `ramayana` | `assets/images/ramayana-ravana.webp` | `assets/images/tours/koneswaram-temple-trincomalee.webp` | **Replace Hero + Gallery** |
| 21 | `11-days-ramayana-tour` | `ramayana` | `assets/images/ramayana-hanuman.webp` | `assets/images/tours/munneswaram-temple.webp` | **Replace Hero + Gallery** |
| 22 | `5-days-cultural-tour` | `cultural` | `assets/images/what-to-do/heritage-sri-lanka.webp` | `assets/images/what-to-do/heritage-sri-lanka.webp` | Clean Gallery Only |
| 23 | `12-days-cultural-tour` | `cultural` | `assets/images/sltda/anuradhapura.webp` | `assets/images/sltda/anuradhapura.webp` | Clean Gallery Only |
| 24 | `sri-lanka-east-coast-tour-package-8-days-7-nights` | `east-coast` | `assets/images/dest-trincomalee.webp` | `assets/images/tours/trincomalee-nilaveli-beach.webp` | **Replace Hero + Gallery** |
| 25 | `sri-lanka-east-coast-tour-package-10-days` | `east-coast` | `assets/images/sltda/kalkudah.webp` | `assets/images/sltda/kalkudah.webp` | Clean Gallery Only |
| 26 | `sri-lanka-east-coast-tour-package-12-days` | `east-coast` | `assets/images/sltda/arugambay.webp` | `assets/images/sltda/arugambay.webp` | Clean Gallery Only |
| 27 | `sri-lanka-east-coast-tour-package-14-days-13-nights` | `east-coast` | `assets/images/sltda/batticaloa.webp` | `assets/images/tours/wilpattu-national-park.webp` | **Replace Hero + Gallery** |
| 28 | `sri-lanka-8-days-beach-tour-package` | `beach` | `assets/images/hero-beach.webp` | `assets/images/tours/unawatuna-golden-beach.webp` | **Replace Hero + Gallery** |
| 29 | `sri-lanka-10-days-beach-tour-package` | `beach` | `assets/images/dest-mirissa.webp` | `assets/images/tours/mirissa-coconut-tree-hill.webp` | **Replace Hero + Gallery** |
| 30 | `sri-lanka-15-days-wildlife-tour-package` | `wildlife` | `assets/images/day-wildlife-panorama.webp` | `assets/images/tours/udawalawe-elephants.webp` | **Replace Hero + Gallery** |
| 31 | `08-days-sightseeing-tour-package` | `sightseeing` | `assets/images/hero-ella.webp` | `assets/images/tours/nine-arch-bridge-train.webp` | **Replace Hero + Gallery** |
| 32 | `10-days-sri-lanka-tour` | `sightseeing` | `assets/images/sri-lanka-train.webp` | `assets/images/tours/hill-country-scenic-train.webp` | **Replace Hero + Gallery** |
| 33 | `07-days-sightseeing-tour-package` | `sightseeing` | `assets/images/service-private-tours.webp` | `assets/images/what-to-do/spice-gardens.webp` | **Replace Hero + Gallery** |
| 34 | `sri-lanka-8-days-classic-tour` | `sightseeing` | `assets/images/hero-sigiriya.webp` | `assets/images/tours/sigiriya-pidurangala-view.webp` | **Replace Hero + Gallery** |
| 35 | `7-days-holidays-to-sri-lanka-06-nights` | `sightseeing` | `assets/images/what-to-do/pristine-sri-lanka.webp` | `assets/images/what-to-do/pristine-sri-lanka.webp` | Clean Gallery Only |
| 36 | `14-days-sightseeing-tour` | `sightseeing` | `assets/images/steam-train-wide.webp` | `assets/images/tours/polonnaruwa-ancient-ruins.webp` | **Replace Hero + Gallery** |
| 37 | `sri-lanka-3-days-south-tour` | `sightseeing` | `assets/images/sltda/galle.webp` | `assets/images/sltda/galle.webp` | Clean Gallery Only |
| 38 | `sri-lanka-10-days-sightseeing-tour` | `sightseeing` | `assets/images/sltda/horton-plains.webp` | `assets/images/sltda/horton-plains.webp` | Clean Gallery Only |
| 39 | `sri-lanka-12-days-sightseeing-tour` | `sightseeing` | `assets/images/sltda/knuckles-range.webp` | `assets/images/sltda/knuckles-range.webp` | Clean Gallery Only |
| 40 | `sri-lanka-13-days-sightseeing-tour` | `sightseeing` | `assets/images/sltda/adams-peak.webp` | `assets/images/sltda/adams-peak.webp` | Clean Gallery Only |
| 41 | `sri-lanka-8-days-sightseeing-tour` | `sightseeing` | `assets/images/exp-culture.webp` | `assets/images/what-to-do/eco-tourism.webp` | **Replace Hero + Gallery** |
| 42 | `sri-lanka-9-days-sightseeing-tour` | `sightseeing` | `assets/images/what-to-do/eco-tourism.webp` | `assets/images/sltda/kitulgala.webp` | **Replace Hero + Gallery** |
| 43 | `sri-lanka-one-week-holiday-tour-package` | `sightseeing` | `assets/images/service-beach.webp` | `assets/images/what-to-do/sun-and-beach.webp` | **Replace Hero + Gallery** |
| 44 | `sri-lanka-18-days-heritage-and-coastal-odyssey-17-nights` | `sightseeing` | `assets/images/sltda/jaffna.webp` | `assets/images/sltda/jaffna.webp` | Clean Gallery Only |
| 45 | `sri-lanka-11-days-tour-package-10-nights` | `sightseeing` | `assets/images/what-to-do/things-to-see.webp` | `assets/images/what-to-do/things-to-see.webp` | Clean Gallery Only |
| 46 | `sri-lanka-13-days-surf-and-heritage-tour-package-12-nights` | `sightseeing` | `assets/images/service-adventure.webp` | `assets/images/tours/sri-lanka-south-coast-surf.webp` | **Replace Hero + Gallery** |

## 4. Verified Local Unused / Secondary Real Sri Lanka Photos

Visually verified real Sri Lanka photographs already in `assets/images/sltda/` and `assets/images/what-to-do/` (zero AI, zero watermarks) available for galleries and future packages:

| Local Path | Dimensions | Visually Verified Subject |
|---|---|---|
| `assets/images/sltda/bundala.webp` | 1200x759 | Flock of flamingos soaring over Bundala wetlands (real SLTDA photo — used in wildlife galleries) |
| `assets/images/sltda/hambantota.webp` | 1200x799 | Colorful Sri Lankan fishing boats along Hambantota Bay (real SLTDA photo) |
| `assets/images/sltda/kalpitiya.webp` | 1200x782 | Aerial Kalpitiya peninsula & lagoon (real SLTDA photo — used in 10-day beach gallery) |
| `assets/images/sltda/mannar.webp` | 1200x822 | Historic Mannar church sanctuary (real SLTDA photo — used in 11-day Ramayana gallery) |
| `assets/images/sltda/matara.webp` | 1200x842 | Parey Dewa island temple off Matara coast (real SLTDA photo — used in 3-day south gallery) |
| `assets/images/what-to-do/eating-places.webp` | 1000x847 | Authentic clay-pot Sri Lankan rice & curry spread (real photo) |
| `assets/images/what-to-do/northern-sri-lanka.webp` | 1000x756 | Northern Sri Lanka carved white Hindu kovil (real photo) |
| `assets/images/what-to-do/pilgrimage.webp` | 901x540 | Ruwanwelisaya stupa framed by Bodhi tree (real photo — moved out of Ramayana hero into Buddhist heritage galleries) |
| `assets/images/what-to-do/rejuvenating-sri-lanka.webp` | 1000x756 | Candlelit Sri Lankan boutique spa courtyard (real photo) |
| `assets/images/what-to-do/untamed-sri-lanka.webp` | 1000x756 | Wild elephant family crossing safari track (real photo — used in wildlife/safari galleries) |

## 5. Source & License Attribution Log (`assets/images/tours/*.webp`)

All 21 newly added real Sri Lanka photographs were sourced from Wikimedia Commons under free commercial-use licenses (CC0, CC BY, CC BY-SA), cropped cleanly to 16:10 landscape, converted to `.webp` (<220 KB), and visually verified for zero watermarks.

| Optimized Local File | Dimensions | Size | License | Photographer / Creator | Wikimedia Commons Source |
|---|---|---|---|---|---|
| `assets/images/tours/ceylon-tea-bungalow-villa.webp` | 1440×900 | 95.0 KB | CC BY 2.0 | rhythmicdiaspora | [File:Heritance Tea Factory Hotel.jpg](https://commons.wikimedia.org/wiki/File:Heritance_Tea_Factory_Hotel.jpg) |
| `assets/images/tours/galle-dutch-fort-lighthouse.webp` | 1440×900 | 137.7 KB | CC BY-SA 4.0 | <a href="//commons.wikimedia.org/w/index.php?title=User:Samal_Nadeesha | [File:Lighthouse Galle, Sri Lanka.jpg](https://commons.wikimedia.org/wiki/File:Lighthouse_Galle,_Sri_Lanka.jpg) |
| `assets/images/tours/hill-country-scenic-train.webp` | 1280×800 | 208.2 KB | CC BY 2.0 | Samantha Weerasinghe from Colombo, Sri Lanka | [File:Rail Pa - 2017 (38904634074).jpg](https://commons.wikimedia.org/wiki/File:Rail_Pa_-_2017_(38904634074).jpg) |
| `assets/images/tours/kandy-temple-of-tooth.webp` | 1440×900 | 173.5 KB | CC BY-SA 4.0 | Niranjan Ramamurthy | [File:Kandy Lake and the Temple of the Sacred Tooth Relic, Kandy.jpg](https://commons.wikimedia.org/wiki/File:Kandy_Lake_and_the_Temple_of_the_Sacred_Tooth_Relic,_Kandy.jpg) |
| `assets/images/tours/koneswaram-temple-trincomalee.webp` | 1440×900 | 161.2 KB | CC BY-SA 4.0 | <a href="//commons.wikimedia.org/w/index.php?title=User:SRajivraja&act | [File:Koneswaram temple of Trincomalee 01.jpg](https://commons.wikimedia.org/wiki/File:Koneswaram_temple_of_Trincomalee_01.jpg) |
| `assets/images/tours/mirissa-coconut-tree-hill.webp` | 1440×900 | 172.9 KB | CC BY-SA 4.0 | Alexey Komarov | [File:View from Coconut Tree Hill to Mirissa in March.jpg](https://commons.wikimedia.org/wiki/File:View_from_Coconut_Tree_Hill_to_Mirissa_in_March.jpg) |
| `assets/images/tours/munneswaram-temple.webp` | 1400×875 | 210.7 KB | CC BY-SA 3.0 | Balou46 | [File:LK-munneswaram-tempel-3.jpg](https://commons.wikimedia.org/wiki/File:LK-munneswaram-tempel-3.jpg) |
| `assets/images/tours/nine-arch-bridge-train.webp` | 1320×825 | 202.4 KB | CC BY-SA 4.0 | Alexey Komarov | [File:Nine Arches Bridge, Demodara 2023-04-29-1.jpg](https://commons.wikimedia.org/wiki/File:Nine_Arches_Bridge,_Demodara_2023-04-29-1.jpg) |
| `assets/images/tours/nuwara-eliya-tea-estates.webp` | 1440×900 | 180.0 KB | CC0 | Bergentroll | [File:Tea-plantation Nuwara Eliya-2567.jpg](https://commons.wikimedia.org/wiki/File:Tea-plantation_Nuwara_Eliya-2567.jpg) |
| `assets/images/tours/pinnawala-elephants-river.webp` | 1440×900 | 211.6 KB | CC BY-SA 4.0 | Alexey Komarov | [File:Elephant Bathing at Pinnawala Elephant Orphanage, 2015-04-04-1.jpg](https://commons.wikimedia.org/wiki/File:Elephant_Bathing_at_Pinnawala_Elephant_Orphanage,_2015-04-04-1.jpg) |
| `assets/images/tours/polonnaruwa-ancient-ruins.webp` | 1440×900 | 207.6 KB | CC BY-SA 2.0 | Simon Frost | [File:Polonnaruwa Vatadage.jpg](https://commons.wikimedia.org/wiki/File:Polonnaruwa_Vatadage.jpg) |
| `assets/images/tours/ravana-falls-ella.webp` | 1440×900 | 205.9 KB | CC BY-SA 4.0 | <a href="//commons.wikimedia.org/w/index.php?title=User:Primenik&actio | [File:Ravana fall.jpg](https://commons.wikimedia.org/wiki/File:Ravana_fall.jpg) |
| `assets/images/tours/seetha-amman-temple.webp` | 1280×800 | 214.4 KB | CC BY-SA 3.0 | Buddhika Mawella | [File:Seetha Amman Temple Seetha Eliya.jpg](https://commons.wikimedia.org/wiki/File:Seetha_Amman_Temple_Seetha_Eliya.jpg) |
| `assets/images/tours/sigiriya-lion-rock.webp` | 1440×900 | 198.1 KB | CC BY-SA 3.0 | Wrobell | [File:Sigiriya (141688197).jpeg](https://commons.wikimedia.org/wiki/File:Sigiriya_(141688197).jpeg) |
| `assets/images/tours/sigiriya-pidurangala-view.webp` | 1440×900 | 137.4 KB | CC BY-SA 4.0 | C.J.Hatton | [File:Sigiriya, taken from Pidurangala Rock.jpg](https://commons.wikimedia.org/wiki/File:Sigiriya,_taken_from_Pidurangala_Rock.jpg) |
| `assets/images/tours/sri-lanka-south-coast-surf.webp` | 1440×900 | 93.1 KB | CC BY-SA 4.0 | Allen4a | [File:Феликс Пак на волнах Weligama 2020.jpg](https://commons.wikimedia.org/wiki/File:%D0%A4%D0%B5%D0%BB%D0%B8%D0%BA%D1%81_%D0%9F%D0%B0%D0%BA_%D0%BD%D0%B0_%D0%B2%D0%BE%D0%BB%D0%BD%D0%B0%D1%85_Weligama_2020.jpg) |
| `assets/images/tours/trincomalee-nilaveli-beach.webp` | 1440×900 | 193.8 KB | CC BY-SA 3.0 | Dschen Reinecke | [File:Sri Lanka-Trincomalee-Pigeon Island.JPG](https://commons.wikimedia.org/wiki/File:Sri_Lanka-Trincomalee-Pigeon_Island.JPG) |
| `assets/images/tours/udawalawe-elephants.webp` | 1440×900 | 199.5 KB | CC BY-SA 4.0 | Ganiarachchi | [File:Udawalawe national park.jpg](https://commons.wikimedia.org/wiki/File:Udawalawe_national_park.jpg) |
| `assets/images/tours/unawatuna-golden-beach.webp` | 1440×900 | 206.8 KB | CC BY-SA 4.0 | Kondephy | [File:Unawatuna Beach from above.jpg](https://commons.wikimedia.org/wiki/File:Unawatuna_Beach_from_above.jpg) |
| `assets/images/tours/wilpattu-national-park.webp` | 1440×900 | 210.3 KB | CC BY-SA 4.0 | Wenuri | [File:Big Herd of Chital Deer grazing near a villus.jpg](https://commons.wikimedia.org/wiki/File:Big_Herd_of_Chital_Deer_grazing_near_a_villus.jpg) |
| `assets/images/tours/yala-leopard.webp` | 1440×900 | 188.6 KB | CC BY-SA 4.0 | <a href="//commons.wikimedia.org/w/index.php?title=User:AdrianRanasing | [File:Srilankan leopard (panthera pardus kotiya) shot in Yala National Park.jpg](https://commons.wikimedia.org/wiki/File:Srilankan_leopard_(panthera_pardus_kotiya)_shot_in_Yala_National_Park.jpg) |

## 6. Machine-Readable Replacement Map (JSON)

Frontend Dev can parse this JSON block directly to update `HUB_META` and all 46 `TOURS` entries (`heroImage` + `gallery`) in `js/tours-data.js`:

```json
{
  "meta": {
    "generatedAt": "2026-12-22",
    "totalPackages": 46,
    "uniqueRealHeroImages": 46,
    "heroesReplaced": 26,
    "galleriesUpdated": 45,
    "hubMetaUpdated": 11,
    "newRealTourPhotosCount": 21,
    "zeroAiImages": true,
    "zeroIllustrationsOrCutouts": true,
    "zeroWatermarks": true
  },
  "hubMetaHeroReplacements": {
    "all": {
      "oldHeroImage": "assets/images/hero-sigiriya.webp",
      "newHeroImage": "assets/images/tours/sigiriya-lion-rock.webp",
      "changed": true
    },
    "day-tours": {
      "oldHeroImage": "assets/images/sltda/colombo.webp",
      "newHeroImage": "assets/images/sltda/colombo.webp",
      "changed": false
    },
    "round-tours": {
      "oldHeroImage": "assets/images/sri-lanka-train.webp",
      "newHeroImage": "assets/images/tours/nine-arch-bridge-train.webp",
      "changed": true
    },
    "colombo-day": {
      "oldHeroImage": "assets/images/sltda/colombo.webp",
      "newHeroImage": "assets/images/sltda/colombo.webp",
      "changed": false
    },
    "kandy-day": {
      "oldHeroImage": "assets/images/dest-kandy.webp",
      "newHeroImage": "assets/images/tours/kandy-temple-of-tooth.webp",
      "changed": true
    },
    "honeymoon": {
      "oldHeroImage": "assets/images/what-to-do/romantic-sri-lanka.webp",
      "newHeroImage": "assets/images/what-to-do/romantic-sri-lanka.webp",
      "changed": false
    },
    "budget": {
      "oldHeroImage": "assets/images/hero-ella.webp",
      "newHeroImage": "assets/images/tours/nine-arch-bridge-train.webp",
      "changed": true
    },
    "ramayana": {
      "oldHeroImage": "assets/images/ramayana-panorama.webp",
      "newHeroImage": "assets/images/tours/seetha-amman-temple.webp",
      "changed": true
    },
    "cultural": {
      "oldHeroImage": "assets/images/what-to-do/heritage-sri-lanka.webp",
      "newHeroImage": "assets/images/what-to-do/heritage-sri-lanka.webp",
      "changed": false
    },
    "east-coast": {
      "oldHeroImage": "assets/images/dest-trincomalee.webp",
      "newHeroImage": "assets/images/tours/trincomalee-nilaveli-beach.webp",
      "changed": true
    },
    "beach": {
      "oldHeroImage": "assets/images/hero-beach.webp",
      "newHeroImage": "assets/images/tours/unawatuna-golden-beach.webp",
      "changed": true
    },
    "wildlife": {
      "oldHeroImage": "assets/images/dest-yala.webp",
      "newHeroImage": "assets/images/tours/yala-leopard.webp",
      "changed": true
    },
    "sightseeing": {
      "oldHeroImage": "assets/images/sri-lanka-train.webp",
      "newHeroImage": "assets/images/tours/hill-country-scenic-train.webp",
      "changed": true
    },
    "cultural-ramayana": {
      "oldHeroImage": "assets/images/ramayana-panorama.webp",
      "newHeroImage": "assets/images/tours/koneswaram-temple-trincomalee.webp",
      "changed": true
    },
    "beach-wildlife": {
      "oldHeroImage": "assets/images/hero-beach.webp",
      "newHeroImage": "assets/images/tours/mirissa-coconut-tree-hill.webp",
      "changed": true
    }
  },
  "packageReplacements": [
    {
      "slug": "colombo-city-day-tour",
      "oldHeroImage": "assets/images/sltda/colombo.webp",
      "newHeroImage": "assets/images/sltda/colombo.webp",
      "heroChanged": false,
      "galleryChanged": false,
      "newGallery": [
        {
          "src": "assets/images/sltda/colombo.webp",
          "alt": "Colombo coastal skyline and heritage architecture at dusk"
        },
        {
          "src": "assets/images/what-to-do/dining.webp",
          "alt": "Curated Sri Lankan culinary experience with aromatic spices"
        },
        {
          "src": "assets/images/what-to-do/sri-lankan-heritage.webp",
          "alt": "Ancient Sri Lankan architectural stone carvings and heritage shrine"
        },
        {
          "src": "assets/images/what-to-do/shopping.webp",
          "alt": "Artisanal Sri Lankan handlooms and curated craft boutique"
        }
      ]
    },
    {
      "slug": "colombo-to-yala-day-tour",
      "oldHeroImage": "assets/images/dest-yala.webp",
      "newHeroImage": "assets/images/tours/yala-leopard.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/yala-leopard.webp",
          "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
        },
        {
          "src": "assets/images/tours/wilpattu-national-park.webp",
          "alt": "Spotted chital deer herd grazing beside a tranquil villu lake in Wilpattu National Park"
        },
        {
          "src": "assets/images/tours/udawalawe-elephants.webp",
          "alt": "Wild Sri Lankan mother and baby elephant grazing in Udawalawe National Park"
        },
        {
          "src": "assets/images/sltda/colombo.webp",
          "alt": "Colombo coastal skyline and heritage architecture at dusk"
        }
      ]
    },
    {
      "slug": "colombo-to-dambulla-and-sigiriya-day-tour-with-village-safari",
      "oldHeroImage": "assets/images/hero-sigiriya.webp",
      "newHeroImage": "assets/images/tours/sigiriya-lion-rock.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/sltda/dambulla.webp",
          "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
        },
        {
          "src": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
          "alt": "Ancient stone steps, guardstones, and seated Buddha at Polonnaruwa Vatadage"
        },
        {
          "src": "assets/images/sltda/colombo.webp",
          "alt": "Colombo coastal skyline and heritage architecture at dusk"
        }
      ]
    },
    {
      "slug": "colombo-to-galle-day-tour",
      "oldHeroImage": "assets/images/dest-galle.webp",
      "newHeroImage": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        },
        {
          "src": "assets/images/sltda/galle.webp",
          "alt": "Cobbled heritage lanes and coastal bastions of UNESCO Galle Fort"
        },
        {
          "src": "assets/images/sltda/colombo.webp",
          "alt": "Colombo coastal skyline and heritage architecture at dusk"
        }
      ]
    },
    {
      "slug": "kandy-city-tour",
      "oldHeroImage": "assets/images/dest-kandy.webp",
      "newHeroImage": "assets/images/tours/kandy-temple-of-tooth.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/sltda/kandy.webp",
          "alt": "Royal hill capital of Kandy surrounded by misty central highlands"
        },
        {
          "src": "assets/images/what-to-do/heritage-sri-lanka.webp",
          "alt": "Monumental ancient Sri Lankan Buddhist stupas and royal ruins"
        },
        {
          "src": "assets/images/what-to-do/spice-gardens.webp",
          "alt": "Lush tropical spice foliage and Ceylon botanical heritage"
        }
      ]
    },
    {
      "slug": "kandy-to-nuwara-eliya",
      "oldHeroImage": "assets/images/dest-nuwara-eliya.webp",
      "newHeroImage": "assets/images/tours/nuwara-eliya-tea-estates.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
          "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/hill-country-scenic-train.webp",
          "alt": "Iconic blue Sri Lanka Railways train gliding across a highland forest bridge"
        },
        {
          "src": "assets/images/sltda/horton-plains.webp",
          "alt": "Misty cloud-forest plateau and World's End escarpment at Horton Plains"
        }
      ]
    },
    {
      "slug": "kandy-to-pinnawala",
      "oldHeroImage": "assets/images/what-to-do/untamed-sri-lanka.webp",
      "newHeroImage": "assets/images/tours/pinnawala-elephants-river.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/pinnawala-elephants-river.webp",
          "alt": "Herd of Sri Lankan elephants bathing along the rocky Ma Oya riverbanks at Pinnawala"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/what-to-do/spice-gardens.webp",
          "alt": "Lush tropical spice foliage and Ceylon botanical heritage"
        },
        {
          "src": "assets/images/sltda/kandy.webp",
          "alt": "Royal hill capital of Kandy surrounded by misty central highlands"
        }
      ]
    },
    {
      "slug": "kandy-to-sigiriya-day-tour",
      "oldHeroImage": "assets/images/sltda/dambulla.webp",
      "newHeroImage": "assets/images/sltda/dambulla.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/dambulla.webp",
          "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/what-to-do/spice-gardens.webp",
          "alt": "Lush tropical spice foliage and Ceylon botanical heritage"
        }
      ]
    },
    {
      "slug": "kandy-to-minneriya-tour",
      "oldHeroImage": "assets/images/sltda/minneriya.webp",
      "newHeroImage": "assets/images/sltda/minneriya.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/minneriya.webp",
          "alt": "Wild elephant herd gathering beside ancient Minneriya tank"
        },
        {
          "src": "assets/images/tours/udawalawe-elephants.webp",
          "alt": "Wild Sri Lankan mother and baby elephant grazing in Udawalawe National Park"
        },
        {
          "src": "assets/images/sltda/dambulla.webp",
          "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        }
      ]
    },
    {
      "slug": "07-days-honeymoon-package",
      "oldHeroImage": "assets/images/what-to-do/romantic-sri-lanka.webp",
      "newHeroImage": "assets/images/what-to-do/romantic-sri-lanka.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/what-to-do/romantic-sri-lanka.webp",
          "alt": "Intimate tropical sunset view for a private Sri Lanka honeymoon"
        },
        {
          "src": "assets/images/tours/nine-arch-bridge-train.webp",
          "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
        },
        {
          "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
          "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        }
      ]
    },
    {
      "slug": "12-days-sri-lanka-honeymoon-tour",
      "oldHeroImage": "assets/images/service-hotels.webp",
      "newHeroImage": "assets/images/tours/ceylon-tea-bungalow-villa.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/ceylon-tea-bungalow-villa.webp",
          "alt": "Boutique Sri Lanka hill-country tea-estate hotel nestled amidst misty emerald tea gardens"
        },
        {
          "src": "assets/images/what-to-do/romantic-sri-lanka.webp",
          "alt": "Intimate tropical sunset view for a private Sri Lanka honeymoon"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
          "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
        }
      ]
    },
    {
      "slug": "sri-lanka-4-days-budget-tour",
      "oldHeroImage": "assets/images/sltda/kandy.webp",
      "newHeroImage": "assets/images/sltda/kandy.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/kandy.webp",
          "alt": "Royal hill capital of Kandy surrounded by misty central highlands"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/sltda/dambulla.webp",
          "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
        },
        {
          "src": "assets/images/sltda/colombo.webp",
          "alt": "Colombo coastal skyline and heritage architecture at dusk"
        }
      ]
    },
    {
      "slug": "5-days-budget-tour",
      "oldHeroImage": "assets/images/sltda/ella.webp",
      "newHeroImage": "assets/images/sltda/ella.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/ella.webp",
          "alt": "Misty highland ridge views overlooking Ella Gap and tea estates"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
          "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
        }
      ]
    },
    {
      "slug": "4-days-city-budget-tour",
      "oldHeroImage": "assets/images/sltda/negombo.webp",
      "newHeroImage": "assets/images/sltda/negombo.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/negombo.webp",
          "alt": "Traditional fishing boats resting beside calm Negombo Lagoon"
        },
        {
          "src": "assets/images/sltda/colombo.webp",
          "alt": "Colombo coastal skyline and heritage architecture at dusk"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "3-days-budget-tour",
      "oldHeroImage": "assets/images/sltda/bentota.webp",
      "newHeroImage": "assets/images/sltda/bentota.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/sltda/colombo.webp",
          "alt": "Colombo coastal skyline and heritage architecture at dusk"
        },
        {
          "src": "assets/images/what-to-do/things-to-see.webp",
          "alt": "Scenic panorama of Sri Lanka cultural and natural landmarks"
        }
      ]
    },
    {
      "slug": "5-days-south-and-city-budget-tour",
      "oldHeroImage": "assets/images/sltda/hikkaduwa.webp",
      "newHeroImage": "assets/images/sltda/beruwela.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/beruwela.webp",
          "alt": "Sunlit palm-lined coastal curve overlooking the golden sands of Beruwala"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        },
        {
          "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
          "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
        }
      ]
    },
    {
      "slug": "sri-lanka-6-days-budget-tour",
      "oldHeroImage": "assets/images/what-to-do/suggested-itineraries.webp",
      "newHeroImage": "assets/images/what-to-do/suggested-itineraries.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/what-to-do/suggested-itineraries.webp",
          "alt": "Tailor-made Sri Lanka road journey winding through tropical hills"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "5-days-ramayana-tour",
      "oldHeroImage": "assets/images/ramayana-panorama.webp",
      "newHeroImage": "assets/images/tours/seetha-amman-temple.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/seetha-amman-temple.webp",
          "alt": "Seetha Amman Temple beside the mountain stream at Seetha Eliya, Nuwara Eliya"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
          "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
        },
        {
          "src": "assets/images/what-to-do/pilgrimage.webp",
          "alt": "Revered Sri Lankan temple sanctuary framed by highland mist"
        }
      ]
    },
    {
      "slug": "7-days-ramayana-tour",
      "oldHeroImage": "assets/images/what-to-do/pilgrimage.webp",
      "newHeroImage": "assets/images/tours/ravana-falls-ella.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/ravana-falls-ella.webp",
          "alt": "Ravana Falls cascading through forested rock pools near Ella"
        },
        {
          "src": "assets/images/tours/seetha-amman-temple.webp",
          "alt": "Seetha Amman Temple beside the mountain stream at Seetha Eliya, Nuwara Eliya"
        },
        {
          "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
          "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
        },
        {
          "src": "assets/images/tours/nine-arch-bridge-train.webp",
          "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
        }
      ]
    },
    {
      "slug": "8-days-ramayana-tour",
      "oldHeroImage": "assets/images/ramayana-ravana.webp",
      "newHeroImage": "assets/images/tours/koneswaram-temple-trincomalee.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/koneswaram-temple-trincomalee.webp",
          "alt": "Thirukoneswaram Kovil perched on Swami Rock cliff overlooking Trincomalee Bay"
        },
        {
          "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
          "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
        },
        {
          "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
          "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        }
      ]
    },
    {
      "slug": "11-days-ramayana-tour",
      "oldHeroImage": "assets/images/ramayana-hanuman.webp",
      "newHeroImage": "assets/images/tours/munneswaram-temple.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/munneswaram-temple.webp",
          "alt": "Sacred Dravidian gopuram and courtyard of Munneswaram Temple near Chilaw"
        },
        {
          "src": "assets/images/sltda/mannar.webp",
          "alt": "Windswept coastal sandbars and historic island causeway of Mannar"
        },
        {
          "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
          "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
        },
        {
          "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
          "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
        }
      ]
    },
    {
      "slug": "5-days-cultural-tour",
      "oldHeroImage": "assets/images/what-to-do/heritage-sri-lanka.webp",
      "newHeroImage": "assets/images/what-to-do/heritage-sri-lanka.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/what-to-do/heritage-sri-lanka.webp",
          "alt": "Monumental ancient Sri Lankan Buddhist stupas and royal ruins"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/sltda/dambulla.webp",
          "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
        },
        {
          "src": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
          "alt": "Ancient stone steps, guardstones, and seated Buddha at Polonnaruwa Vatadage"
        }
      ]
    },
    {
      "slug": "12-days-cultural-tour",
      "oldHeroImage": "assets/images/sltda/anuradhapura.webp",
      "newHeroImage": "assets/images/sltda/anuradhapura.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/anuradhapura.webp",
          "alt": "Colossal whitewashed ancient stupas of UNESCO Anuradhapura"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/what-to-do/sri-lankan-heritage.webp",
          "alt": "Ancient Sri Lankan architectural stone carvings and heritage shrine"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "sri-lanka-east-coast-tour-package-8-days-7-nights",
      "oldHeroImage": "assets/images/dest-trincomalee.webp",
      "newHeroImage": "assets/images/tours/trincomalee-nilaveli-beach.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
          "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
        },
        {
          "src": "assets/images/sltda/kalkudah.webp",
          "alt": "Uncrowded pale-gold sands and glassy waters of Kalkudah Bay"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        }
      ]
    },
    {
      "slug": "sri-lanka-east-coast-tour-package-10-days",
      "oldHeroImage": "assets/images/sltda/kalkudah.webp",
      "newHeroImage": "assets/images/sltda/kalkudah.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/kalkudah.webp",
          "alt": "Uncrowded pale-gold sands and glassy waters of Kalkudah Bay"
        },
        {
          "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
          "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
        },
        {
          "src": "assets/images/sltda/dambulla.webp",
          "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
        },
        {
          "src": "assets/images/tours/nine-arch-bridge-train.webp",
          "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
        }
      ]
    },
    {
      "slug": "sri-lanka-east-coast-tour-package-12-days",
      "oldHeroImage": "assets/images/sltda/arugambay.webp",
      "newHeroImage": "assets/images/sltda/arugambay.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/arugambay.webp",
          "alt": "Indian Ocean right-hand surf swells and palms at Arugam Bay"
        },
        {
          "src": "assets/images/sltda/batticaloa.webp",
          "alt": "Tranquil eastern lagoon bridges and historic Dutch fort of Batticaloa"
        },
        {
          "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
          "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
        },
        {
          "src": "assets/images/sltda/anuradhapura.webp",
          "alt": "Colossal whitewashed ancient stupas of UNESCO Anuradhapura"
        }
      ]
    },
    {
      "slug": "sri-lanka-east-coast-tour-package-14-days-13-nights",
      "oldHeroImage": "assets/images/sltda/batticaloa.webp",
      "newHeroImage": "assets/images/tours/wilpattu-national-park.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/wilpattu-national-park.webp",
          "alt": "Spotted chital deer herd grazing beside a tranquil villu lake in Wilpattu National Park"
        },
        {
          "src": "assets/images/sltda/arugambay.webp",
          "alt": "Indian Ocean right-hand surf swells and palms at Arugam Bay"
        },
        {
          "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
          "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
        },
        {
          "src": "assets/images/sltda/minneriya.webp",
          "alt": "Wild elephant herd gathering beside ancient Minneriya tank"
        }
      ]
    },
    {
      "slug": "sri-lanka-8-days-beach-tour-package",
      "oldHeroImage": "assets/images/hero-beach.webp",
      "newHeroImage": "assets/images/tours/unawatuna-golden-beach.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/unawatuna-golden-beach.webp",
          "alt": "Palm-fringed golden crescent bay and calm turquoise waters of Unawatuna Beach"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        },
        {
          "src": "assets/images/sltda/beruwela.webp",
          "alt": "Sunlit palm-lined coastal curve overlooking the golden sands of Beruwala"
        },
        {
          "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
          "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
        }
      ]
    },
    {
      "slug": "sri-lanka-10-days-beach-tour-package",
      "oldHeroImage": "assets/images/dest-mirissa.webp",
      "newHeroImage": "assets/images/tours/mirissa-coconut-tree-hill.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
          "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
        },
        {
          "src": "assets/images/sltda/kalpitiya.webp",
          "alt": "Sheltered northwest kitesurfing lagoon and sandy peninsula of Kalpitiya"
        },
        {
          "src": "assets/images/what-to-do/sun-and-beach.webp",
          "alt": "Golden sunrise palms silhouetted above Sri Lanka's southern Indian Ocean surf"
        },
        {
          "src": "assets/images/sltda/beruwela.webp",
          "alt": "Reef-sheltered Golden Mile waters and palms of Beruwala"
        }
      ]
    },
    {
      "slug": "sri-lanka-15-days-wildlife-tour-package",
      "oldHeroImage": "assets/images/day-wildlife-panorama.webp",
      "newHeroImage": "assets/images/tours/udawalawe-elephants.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/udawalawe-elephants.webp",
          "alt": "Wild Sri Lankan mother and baby elephant grazing in Udawalawe National Park"
        },
        {
          "src": "assets/images/tours/yala-leopard.webp",
          "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
        },
        {
          "src": "assets/images/sltda/minneriya.webp",
          "alt": "Wild elephant herd gathering beside ancient Minneriya tank"
        },
        {
          "src": "assets/images/sltda/bundala.webp",
          "alt": "Coastal wetland lagoons and migratory birds of Bundala National Park"
        }
      ]
    },
    {
      "slug": "08-days-sightseeing-tour-package",
      "oldHeroImage": "assets/images/hero-ella.webp",
      "newHeroImage": "assets/images/tours/nine-arch-bridge-train.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/nine-arch-bridge-train.webp",
          "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "10-days-sri-lanka-tour",
      "oldHeroImage": "assets/images/sri-lanka-train.webp",
      "newHeroImage": "assets/images/tours/hill-country-scenic-train.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/hill-country-scenic-train.webp",
          "alt": "Iconic blue Sri Lanka Railways train gliding across a highland forest bridge"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/yala-leopard.webp",
          "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
        },
        {
          "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
          "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
        }
      ]
    },
    {
      "slug": "07-days-sightseeing-tour-package",
      "oldHeroImage": "assets/images/service-private-tours.webp",
      "newHeroImage": "assets/images/what-to-do/spice-gardens.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/what-to-do/spice-gardens.webp",
          "alt": "Lush tropical garden archway in Sri Lanka's central highlands"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        }
      ]
    },
    {
      "slug": "sri-lanka-8-days-classic-tour",
      "oldHeroImage": "assets/images/hero-sigiriya.webp",
      "newHeroImage": "assets/images/tours/sigiriya-pidurangala-view.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/sigiriya-pidurangala-view.webp",
          "alt": "Golden-hour panorama of Sigiriya Lion Rock viewed from Pidurangala summit"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/nuwara-eliya-tea-estates.webp",
          "alt": "Emerald Ceylon tea plantations rolling across the misty hills of Nuwara Eliya"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "7-days-holidays-to-sri-lanka-06-nights",
      "oldHeroImage": "assets/images/what-to-do/pristine-sri-lanka.webp",
      "newHeroImage": "assets/images/what-to-do/pristine-sri-lanka.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/what-to-do/pristine-sri-lanka.webp",
          "alt": "Lush untouched highland greenery and mountain valleys of Sri Lanka"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/nine-arch-bridge-train.webp",
          "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        }
      ]
    },
    {
      "slug": "14-days-sightseeing-tour",
      "oldHeroImage": "assets/images/steam-train-wide.webp",
      "newHeroImage": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
          "alt": "Ancient stone steps, guardstones, and seated Buddha at Polonnaruwa Vatadage"
        },
        {
          "src": "assets/images/sltda/anuradhapura.webp",
          "alt": "Colossal whitewashed ancient stupas of UNESCO Anuradhapura"
        },
        {
          "src": "assets/images/tours/yala-leopard.webp",
          "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "sri-lanka-3-days-south-tour",
      "oldHeroImage": "assets/images/sltda/galle.webp",
      "newHeroImage": "assets/images/sltda/galle.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/galle.webp",
          "alt": "Cobbled heritage lanes and coastal bastions of UNESCO Galle Fort"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        },
        {
          "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
          "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
        },
        {
          "src": "assets/images/sltda/matara.webp",
          "alt": "Southern coastal ramparts and Indian Ocean views of Matara"
        }
      ]
    },
    {
      "slug": "sri-lanka-10-days-sightseeing-tour",
      "oldHeroImage": "assets/images/sltda/horton-plains.webp",
      "newHeroImage": "assets/images/sltda/horton-plains.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/horton-plains.webp",
          "alt": "Misty cloud-forest plateau and World's End escarpment at Horton Plains"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "sri-lanka-12-days-sightseeing-tour",
      "oldHeroImage": "assets/images/sltda/knuckles-range.webp",
      "newHeroImage": "assets/images/sltda/knuckles-range.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/knuckles-range.webp",
          "alt": "Cloud-wrapped peaks and forest ridges of the Knuckles Mountain Range"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/nine-arch-bridge-train.webp",
          "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
        },
        {
          "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
          "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
        }
      ]
    },
    {
      "slug": "sri-lanka-13-days-sightseeing-tour",
      "oldHeroImage": "assets/images/sltda/adams-peak.webp",
      "newHeroImage": "assets/images/sltda/adams-peak.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/adams-peak.webp",
          "alt": "Sacred dawn silhouette of Adam's Peak rising above mountain clouds"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/yala-leopard.webp",
          "alt": "Wild Sri Lankan leopard resting in jungle foliage at Yala National Park"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        }
      ]
    },
    {
      "slug": "sri-lanka-8-days-sightseeing-tour",
      "oldHeroImage": "assets/images/exp-culture.webp",
      "newHeroImage": "assets/images/what-to-do/eco-tourism.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/what-to-do/eco-tourism.webp",
          "alt": "Travelers trekking along a clear rainforest stream in Sri Lanka's emerald highlands"
        },
        {
          "src": "assets/images/sltda/dambulla.webp",
          "alt": "Dambulla Royal Cave Temple granite sanctuary in the Cultural Triangle"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/sltda/bentota.webp",
          "alt": "Calm golden sands and palm-lined river lagoon of Bentota"
        }
      ]
    },
    {
      "slug": "sri-lanka-9-days-sightseeing-tour",
      "oldHeroImage": "assets/images/what-to-do/eco-tourism.webp",
      "newHeroImage": "assets/images/sltda/kitulgala.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/kitulgala.webp",
          "alt": "White-water rafting along the forested Kelani River gorge in Kitulgala"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/nine-arch-bridge-train.webp",
          "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "sri-lanka-one-week-holiday-tour-package",
      "oldHeroImage": "assets/images/service-beach.webp",
      "newHeroImage": "assets/images/what-to-do/sun-and-beach.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/what-to-do/sun-and-beach.webp",
          "alt": "Golden sunrise palms silhouetted above Sri Lanka's southern Indian Ocean surf"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/kandy-temple-of-tooth.webp",
          "alt": "Kandy Lake and the golden-roofed Temple of the Sacred Tooth Relic framed by green hills"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "sri-lanka-18-days-heritage-and-coastal-odyssey-17-nights",
      "oldHeroImage": "assets/images/sltda/jaffna.webp",
      "newHeroImage": "assets/images/sltda/jaffna.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/sltda/jaffna.webp",
          "alt": "Vibrant Dravidian gopuram and northern cultural heritage of Jaffna"
        },
        {
          "src": "assets/images/sltda/anuradhapura.webp",
          "alt": "Colossal whitewashed ancient stupas of UNESCO Anuradhapura"
        },
        {
          "src": "assets/images/tours/trincomalee-nilaveli-beach.webp",
          "alt": "Crystal-clear turquoise shallows and coral beach at Pigeon Island near Nilaveli, Trincomalee"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    },
    {
      "slug": "sri-lanka-11-days-tour-package-10-nights",
      "oldHeroImage": "assets/images/what-to-do/things-to-see.webp",
      "newHeroImage": "assets/images/what-to-do/things-to-see.webp",
      "heroChanged": false,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/what-to-do/things-to-see.webp",
          "alt": "Scenic panorama of Sri Lanka cultural and natural landmarks"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/nine-arch-bridge-train.webp",
          "alt": "Sri Lanka highland train crossing the misty Nine Arch Bridge in Demodara, Ella"
        },
        {
          "src": "assets/images/tours/mirissa-coconut-tree-hill.webp",
          "alt": "Palm-crowned Coconut Tree Hill overlooking the turquoise Indian Ocean at Mirissa"
        }
      ]
    },
    {
      "slug": "sri-lanka-13-days-surf-and-heritage-tour-package-12-nights",
      "oldHeroImage": "assets/images/service-adventure.webp",
      "newHeroImage": "assets/images/tours/sri-lanka-south-coast-surf.webp",
      "heroChanged": true,
      "galleryChanged": true,
      "newGallery": [
        {
          "src": "assets/images/tours/sri-lanka-south-coast-surf.webp",
          "alt": "Surfer riding warm Indian Ocean swell off Weligama Bay on Sri Lanka's south coast"
        },
        {
          "src": "assets/images/sltda/arugambay.webp",
          "alt": "Indian Ocean right-hand surf swells and palms at Arugam Bay"
        },
        {
          "src": "assets/images/tours/sigiriya-lion-rock.webp",
          "alt": "Fifth-century Sigiriya Lion Rock rising behind the symmetrical royal water gardens"
        },
        {
          "src": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
          "alt": "White colonial lighthouse and coral ramparts of UNESCO-listed Galle Dutch Fort"
        }
      ]
    }
  ],
  "attributionLog": [
    {
      "file": "assets/images/tours/koneswaram-temple-trincomalee.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 161.2,
      "quality": 82,
      "commonsTitle": "File:Koneswaram temple of Trincomalee 01.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "<a href=\"//commons.wikimedia.org/w/index.php?title=User:SRajivraja&action=edit&redlink=1\" class=\"new\" title=\"Use",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Koneswaram_temple_of_Trincomalee_01.jpg"
    },
    {
      "file": "assets/images/tours/ravana-falls-ella.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 205.9,
      "quality": 64,
      "commonsTitle": "File:Ravana fall.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "<a href=\"//commons.wikimedia.org/w/index.php?title=User:Primenik&action=edit&redlink=1\" class=\"new\" title=\"User:Primenik (page does",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ravana_fall.jpg"
    },
    {
      "file": "assets/images/tours/yala-leopard.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 188.6,
      "quality": 76,
      "commonsTitle": "File:Srilankan leopard (panthera pardus kotiya) shot in Yala National Park.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "<a href=\"//commons.wikimedia.org/w/index.php?title=User:AdrianRanasinghe&action=edit&redlink=1\" class=\"new\" titl",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Srilankan_leopard_(panthera_pardus_kotiya)_shot_in_Yala_National_Park.jpg"
    },
    {
      "file": "assets/images/tours/wilpattu-national-park.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 210.3,
      "quality": 70,
      "commonsTitle": "File:Big Herd of Chital Deer grazing near a villus.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "Wenuri",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Big_Herd_of_Chital_Deer_grazing_near_a_villus.jpg"
    },
    {
      "file": "assets/images/tours/udawalawe-elephants.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 199.5,
      "quality": 70,
      "commonsTitle": "File:Udawalawe national park.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "Ganiarachchi",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Udawalawe_national_park.jpg"
    },
    {
      "file": "assets/images/tours/munneswaram-temple.webp",
      "width": 1400,
      "height": 875,
      "sizeKB": 210.7,
      "quality": 58,
      "commonsTitle": "File:LK-munneswaram-tempel-3.jpg",
      "license": "CC BY-SA 3.0",
      "artist": "Balou46",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:LK-munneswaram-tempel-3.jpg"
    },
    {
      "file": "assets/images/tours/nuwara-eliya-tea-estates.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 180.0,
      "quality": 76,
      "commonsTitle": "File:Tea-plantation Nuwara Eliya-2567.jpg",
      "license": "CC0",
      "artist": "Bergentroll",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tea-plantation_Nuwara_Eliya-2567.jpg"
    },
    {
      "file": "assets/images/tours/seetha-amman-temple.webp",
      "width": 1280,
      "height": 800,
      "sizeKB": 214.4,
      "quality": 48,
      "commonsTitle": "File:Seetha Amman Temple Seetha Eliya.jpg",
      "license": "CC BY-SA 3.0",
      "artist": "Buddhika Mawella",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Seetha_Amman_Temple_Seetha_Eliya.jpg"
    },
    {
      "file": "assets/images/tours/sigiriya-pidurangala-view.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 137.4,
      "quality": 82,
      "commonsTitle": "File:Sigiriya, taken from Pidurangala Rock.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "C.J.Hatton",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigiriya,_taken_from_Pidurangala_Rock.jpg"
    },
    {
      "file": "assets/images/tours/sigiriya-lion-rock.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 198.1,
      "quality": 70,
      "commonsTitle": "File:Sigiriya (141688197).jpeg",
      "license": "CC BY-SA 3.0",
      "artist": "Wrobell",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigiriya_(141688197).jpeg"
    },
    {
      "file": "assets/images/tours/galle-dutch-fort-lighthouse.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 137.7,
      "quality": 82,
      "commonsTitle": "File:Lighthouse Galle, Sri Lanka.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "<a href=\"//commons.wikimedia.org/w/index.php?title=User:Samal_Nadeeshan&action=edit&redlink=1\" class=\"new\" title",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lighthouse_Galle,_Sri_Lanka.jpg"
    },
    {
      "file": "assets/images/tours/mirissa-coconut-tree-hill.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 172.9,
      "quality": 76,
      "commonsTitle": "File:View from Coconut Tree Hill to Mirissa in March.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "Alexey Komarov",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:View_from_Coconut_Tree_Hill_to_Mirissa_in_March.jpg"
    },
    {
      "file": "assets/images/tours/nine-arch-bridge-train.webp",
      "width": 1320,
      "height": 825,
      "sizeKB": 202.4,
      "quality": 52,
      "commonsTitle": "File:Nine Arches Bridge, Demodara 2023-04-29-1.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "Alexey Komarov",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nine_Arches_Bridge,_Demodara_2023-04-29-1.jpg"
    },
    {
      "file": "assets/images/tours/polonnaruwa-ancient-ruins.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 207.6,
      "quality": 52,
      "commonsTitle": "File:Polonnaruwa Vatadage.jpg",
      "license": "CC BY-SA 2.0",
      "artist": "Simon Frost",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Polonnaruwa_Vatadage.jpg"
    },
    {
      "file": "assets/images/tours/pinnawala-elephants-river.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 211.6,
      "quality": 76,
      "commonsTitle": "File:Elephant Bathing at Pinnawala Elephant Orphanage, 2015-04-04-1.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "Alexey Komarov",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Elephant_Bathing_at_Pinnawala_Elephant_Orphanage,_2015-04-04-1.jpg"
    },
    {
      "file": "assets/images/tours/ceylon-tea-bungalow-villa.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 95.0,
      "quality": 82,
      "commonsTitle": "File:Heritance Tea Factory Hotel.jpg",
      "license": "CC BY 2.0",
      "artist": "rhythmicdiaspora",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Heritance_Tea_Factory_Hotel.jpg"
    },
    {
      "file": "assets/images/tours/kandy-temple-of-tooth.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 173.5,
      "quality": 76,
      "commonsTitle": "File:Kandy Lake and the Temple of the Sacred Tooth Relic, Kandy.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "Niranjan Ramamurthy",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kandy_Lake_and_the_Temple_of_the_Sacred_Tooth_Relic,_Kandy.jpg"
    },
    {
      "file": "assets/images/tours/sri-lanka-south-coast-surf.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 93.1,
      "quality": 82,
      "commonsTitle": "File:Феликс Пак на волнах Weligama 2020.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "Allen4a",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D0%A4%D0%B5%D0%BB%D0%B8%D0%BA%D1%81_%D0%9F%D0%B0%D0%BA_%D0%BD%D0%B0_%D0%B2%D0%BE%D0%BB%D0%BD%D0%B0%D1%85_Weligama_2020.jpg"
    },
    {
      "file": "assets/images/tours/trincomalee-nilaveli-beach.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 193.8,
      "quality": 76,
      "commonsTitle": "File:Sri Lanka-Trincomalee-Pigeon Island.JPG",
      "license": "CC BY-SA 3.0",
      "artist": "Dschen Reinecke",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sri_Lanka-Trincomalee-Pigeon_Island.JPG"
    },
    {
      "file": "assets/images/tours/unawatuna-golden-beach.webp",
      "width": 1440,
      "height": 900,
      "sizeKB": 206.8,
      "quality": 70,
      "commonsTitle": "File:Unawatuna Beach from above.jpg",
      "license": "CC BY-SA 4.0",
      "artist": "Kondephy",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unawatuna_Beach_from_above.jpg"
    },
    {
      "file": "assets/images/tours/hill-country-scenic-train.webp",
      "width": 1280,
      "height": 800,
      "sizeKB": 208.2,
      "quality": 52,
      "commonsTitle": "File:Rail Pa - 2017 (38904634074).jpg",
      "license": "CC BY 2.0",
      "artist": "Samantha Weerasinghe from Colombo, Sri Lanka",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rail_Pa_-_2017_(38904634074).jpg"
    }
  ]
}
```
