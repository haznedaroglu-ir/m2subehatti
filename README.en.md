# M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vision, M15) Map

[Türkçe](README.md) | **English** | [Station Structures (14 / 14)](istasyonyapilari/istasyon-yapilari-en.md)

## STATUS: STATION STRUCTURES, 3D MAP & EXIT SIGNAGE COMPLETED (3/3 · 14/14)

![M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vision) 14-station linear strip diagram](assets/hat-semasi-en.svg)

Interactive web map built on OpenStreetMap showing the İBB project to extend Istanbul's M2 branch line (Sanayi Mahallesi - Seyrantepe) to Çırçır, alongside a personal Vision Extension continuing from Çırçır via Bağcılar Çiftlik to Kirazlı.

The map follows Metro İstanbul's line color palette and in-train linear strip diagram layout. It is built with real station coordinates, OpenStreetMap rail geometries, and Copernicus / EU-DEM terrain elevations.

## Why?

Let me explain with a few reasons:

**1) GOP (Gaziosmanpaşa):** Gaziosmanpaşa Square is an irreplaceable hub for the Gaziosmanpaşa district, home to over 400,000 people, and it also hosts a sizeable İETT bus terminal. Any rail connection here (especially one linking straight into a major metro line like M2) would solve a huge share of the area's daily transit problem.

**2) Vadistanbul:** (As badly planned as it was) Vadistanbul packs a substantial mix of offices and housing. Because it generates heavy two-way foot traffic, expecting the area to get by on beat-up 2013 Temsa buses and the F3 funicular alone is impossible (and we can already see it). Adding both [İBB's planned İTÜ-Kağıthane Metro line](https://www.metro.istanbul/Hatlarimiz/ProjeHalindekiHatlar?projeInsaat=1&q=18) and this corridor would take a massive load off the area's transit bottlenecks.

**3) Population density along the corridor:** Putting the neighborhood population densities around several stations in this vision into a table:

| Station | Neighborhoods served | Approx. density per km² (in order) |
|---|---|---|
| Sular İdaresi-Osmanpaşa | Kağıthane district: Merkez and Nurtepe | 15630*, 33951 |
| Gaziosmanpaşa | Gaziosmanpaşa district: Merkez, Sarıgöl, Şemsipaşa, Yenidoğan / Eyüpsultan district: Rami Yeni | 35625, 41569, 69425, 23796, 28999 |
| Esenler Belediye | Esenler district: Birlik, Atışalanı, Tuna, Turgut Reis | 42128, 53027, 42803, 71128 (😮) |
| Bağcılar Çiftlik | Bağcılar district: Kemalpaşa, Fevzi Çakmak, Sancaktepe, Yavuz Selim, Fatih | 54725, 44604, 47804, 41932, 59628 |

_* For some reason, the administrative boundary of Kağıthane Merkez includes roughly 2-3 km² of completely uninhabited land. The actual density of the inhabited part is closer to 30000._

_Source: Endeksa_

As this table makes clear, leaving areas with population densities this astronomical without any rail transit is borderline urban crime.

## Corridor structure

The full corridor is 18.84 km long with 14 stations. Its two phases are clearly separated on both the map and the elevation profile:

- Sanayi Mahallesi - Çırçır (8.12 km, solid green): The 6.66 km İBB project extension continuing from the existing 1.46 km Sanayi Mahallesi - Seyrantepe branch.
- Çırçır - Kirazlı (10.72 km, dashed green): A personal Vision Extension not part of İBB's current plans. Shown as a dashed line on the map and a dotted line on the elevation graph.

For network context, existing M1B, M2 mainline, M3, M7 (Mecidiyeköy - Mahmutbey), T4, T5, and F3 alignments are rendered from OpenStreetMap data on a toggleable layer.

## Stations and vertical elevations

| Seq | Station | Phase | Structure | Ground Elev. (DEM) | Rail Elev. | Depth / Height | Transfers |
|---|---|---|---|---:|---:|---:|---|
| 01 | Sanayi Mahallesi | Existing | Underground | 124 m | +96 m | -28 m | M2 |
| 02 | Seyrantepe | Existing | Underground | 87 m | +60 m | -27 m | F3 |
| 03 | Atlas Üniversitesi-Vadi* | İBB Project* | Viaduct | 19 m | +36 m | +17 m | - |
| 04 | Hamidiye | İBB Project | Underground | 109 m | +58 m | -51 m | - |
| 05 | Sular İdaresi-Osmanpaşa** | İBB Project** | Underground | 86 m | +32 m | -54 m | - |
| 06 | Alibeyköy Cep Otogarı | İBB Project | Underground*** | 15 m | -14 m | -29 m | T5 |
| 07 | Çırçır | İBB Project | Underground | 84 m | +22 m | -62 m | M7 |
| 08 | Vialand | Vision | Underground | 85 m | +14 m | -71 m | - |
| 09 | Gaziosmanpaşa | Vision | Underground | 119 m | +50 m | -69 m | - |
| 10 | Bosna Çukurçeşme | Vision | Underground | 115 m | +72 m | -43 m | T4 |
| 11 | 15 Temmuz Mahallesi - Adapark | Vision | Underground | 115 m | +73 m | -42 m | - |
| 12 | Esenler Belediye | Vision | Underground | 70 m | +40 m | -30 m | - |
| 13 | Bağcılar Çiftlik | Vision | Underground | 41 m | +16 m | -25 m | - |
| 14 | Kirazlı | Vision | Underground | 40 m | +13 m | -27 m | M1B, M3 |

_* Atlas Üniversitesi-Vadi was not a station in the original 2017 İBB project because Atlas University was founded in 2018. It is included as a station here to reflect current corridor demand (the viaduct crossing itself is already in the ÇED report). To keep the viaduct clear of Yönder Okulları Vadistanbul Kampüsü school and the Namlı Vadi building on the opposite side of the stream, the alignment must pass through [Point 1](https://maps.app.goo.gl/RXC7D3EWtToAMJtW6) and [Point 2](https://maps.app.goo.gl/P5m87sc3uzuhWBxF7), with the platform centered on Point 2._

_** Sular İdaresi-Osmanpaşa is a population-density revision of the İSKİ Arıtma station from the İBB project. Çobançeşme station, which (for some reason) wasn't mentioned in the 2017 ÇED report but is mentioned everywhere else, was omitted to Sular İdaresi-Osmanpaşa for the same reason. (The only settlement near the Çobançeşme station is the gated community Yeniköy Konakları, which is really close to the Alibeyköy (M7) and A.C.O (T5, and this))_

_*** Alibeyköy Cep Otogarı was planned as a viaduct station in the 2017 ÇED report. For this corridor and vision, it is placed underground as a more feasible and flood-resilient solution._

## Grade and valley crossing solutions

The entire alignment respects the 4.0% maximum heavy-rail gradient limit. Three critical valley sections require specific vertical engineering:

Across Cendere Valley, the line exits the Seyrantepe western tail tunnel onto a dedicated 553 m metro viaduct independent of the Hasdal O-2 highway viaduct. The Cendere valley floor lies at +9 m; Atlas Üniversitesi-Vadi sits directly on the viaduct deck at +36 m rail elevation (requiring a relatively high-capacity bank of street-to-platform lifts from the valley floor).

Between Sular İdaresi-Osmanpaşa (86 m ground) and Alibeyköy Cep Otogarı (15 m ground), the 71 m terrain drop is resolved by balancing station depths. Sular İdaresi-Osmanpaşa sits in a -54 m deep shaft (+32 m rail) and Alibeyköy Cep Otogarı sits in a -29 m diaphragm-wall cut-and-cover box (-14 m rail), limiting rail drop to 46 m. The TBM tunnel peaks at -3.15%, crossing the intermediate gully (11 m) with 20 m of cover and Alibeyköy Stream (4 m) with 19 m of cover before climbing at +3.69% to Çırçır M7.

In the Vision Extension, the valley south of Vialand dips to 33 m before rising sharply to the 119 m Gaziosmanpaşa ridge. Placing Vialand in a -71 m deep shaft (+14 m rail) preserves 19 m of cover beneath the 33 m valley floor (with a dedicated entrance planned from the bottom of Vialand Valley), and keeping Gaziosmanpaşa at -69 m (+50 m rail) holds the climb to +3.65%. From the 15 Temmuz Mahallesi - Adapark plateau (+73 m rail), the line descends smoothly through Esenler Belediye (+40 m, -1.88%), valley-floor Bağcılar Çiftlik (+16 m, -1.36%), and the Kirazlı M1B/M3 interchange hub (+13 m, -0.22%) in standard underground tunnels with at least 24.9 m of overburden.

## Flood and drainage measures (post-October 14, 2026)

During the October 14, 2026 Istanbul cloudburst (reaching 264-277 kg/m² in 24 hours across northern districts), Kağıthane/Cendere Stream and Alibeyköy Stream overflowed, flooding Cendere Street and the at-grade T5 Alibeyköy tram line. The following structural measures are specified for both stream crossings and valley-floor stations:

- **Kağıthane Stream / Atlas Üniversitesi-Vadi:** The viaduct rail elevation (`+36 m`) and tunnel portals (`+36 m` / `+38 m`) sit `27 m` above the `+9 m` streambed and face no direct flooding risk. Because debris and swept vehicles accumulated against in-stream bridge piers on October 14, the active channel is crossed with a single clear-span box girder (no in-stream piers); structural piers sit exclusively on the `+19 m` / `+28 m` valley shoulders on scour-protected deep bored piles. The ticket hall, substation, and plant rooms are placed on the `+19 m` west slope or suspended beneath the viaduct deck rather than on the `+11-12 m` Cendere Street floor; valley-floor access uses a raised reinforced-concrete podium (`~+15 m`, 3 m above road grade) and pedestrian overpass.
- **Alibeyköy Stream / Alibeyköy Cep Otogarı:** The `-14 m` station rail elevation (`-15 m` beneath the stream, `19 m` cover) is the lowest point on the entire 18.84 km corridor. Keeping the line in a closed, watertight deep tunnel instead of surfacing on the `+7 m` floodplain as in the 2017 ÇED is the primary design choice that keeps M2 running during T5 flood events. The main station box, all ventilation shafts, emergency exits, and backup power rooms sit outside the `+4 m` channel and `+7 m` bus yard on the `+15 m` east hillside. Transfer to T5 and the bus terminal prioritizes a passive pedestrian skybridge at `+14-15 m` clear of floodwater; any direct entrance on the `+7 m` flat requires a threshold raised at least `1.5-2.0 m` above flood level, automatic hydraulic flood gates linked to AKOM water-level sensors, and a redundant high-capacity sump pump cavern at the `-15 m` low point. Alluvial sections use watertight diaphragm walls, hydrostatic uplift anchors, and double-gasketed TBM tunnel linings.
- **Valley-floor stations (Bağcılar Çiftlik, etc.):** Low-lying entrances exposed to surface runoff include entry thresholds raised at least `0.6-1.0 m` above street curb level with full-width trench drains.
- **Hydraulic data note:** This assessment relies on October 14, 2026 Istanbul Governorship / AKOM statements, press records, and Datagrafya's +3 m HAND flood analysis. Because İSKİ's official Q100/Q500 hydrographs and exact high-water marks at the bus terminal site are not public, final threshold elevations must be confirmed by preliminary hydraulic modeling.

## What is in the app

- OSM and Satellite (Esri World Imagery) basemap switcher with independent toggles for transfer lines, viaduct/grade callouts, station labels, and **station exits**.
- **Metro İstanbul Exit Signage (14 / 14 · M2 Green strip SVGs):** Clicking any station renders its standalone Metro İstanbul *Çıkış Tabelası* (`cikistabelalari/*.svg`) right inside the `Station` tab with an expandable lightbox and clickable numbered exit jumpers that fly directly to each exit's exact GPS pin on both 2D and 3D maps. Includes the official orange `T4` logo badge on Bosna Çukurçeşme Exit 2, the `23:00 - 09:00` closure notice on Adapark Exit 3, and indoor mall / valley-floor / elevation-difference annotations for Vialand and Hamidiye.
- One-click **3D Map (MapLibre GL JS + Three.js)** mode from the top bar: renders geo-positioned 3D surface headhouses at every exact exit coordinate, underground pedestrian adit tunnels, the 553 m Cendere Metro Viaduct, and the Alibeyköy passive skybridge alongside an **Underground X-Ray** toggle revealing subterranean shafts, multi-level concourses (with M2 entering on M3's `B2` floor at Kirazlı and sharing M7's `B1` floor at Çırçır), line-colored platform caverns, and TBM tunnels for all 14 stations.
- Bottom 14-station Metro İstanbul linear strip diagram (solid for İBB section, dashed for Vision Extension) synchronized with both 2D and 3D map focus.
- Toggleable full-width 18.84 km elevation graph from the top bar (solid İBB section, dotted Vision Extension; clicking any station focuses the map on it).
- Right inspector drawer with station detail cards (segment/cumulative distances, DEM and rail elevations, exit signage, transfers, copyable WGS84 coordinates), a `Structure` (`Yapı`) tab displaying vertical cutaway diagrams for all 14 stations (6 existing/interchange + 8 concepts) with a direct 3D jump button and expandable lightbox modal (see [station design rationale](istasyonyapilari/istasyon-yapilari-en.md)), and three zoomed longitudinal profiles (Sular - Alibeyköy, Vialand - Kirazlı, Cendere).
- Turkish / English language switcher and corridor-fitted vector SVG map export with OSM background and collision-free label placement.

## Running locally

The application is built with plain HTML, CSS, and ES Modules with no build step or package installation required. Start any static HTTP server in the repository directory:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173` in a browser.

## File structure

| File | Role |
|---|---|
| `index.html` | Page layout, top toolbar, 2D/3D map containers, layer/inspector panels, structure/signage modal, elevation dock, and bottom strip diagram |
| `styles.css` | Metro İstanbul color tokens, WCAG AA contrast rules, exit signage / 2D-3D exit pin styles, and responsive mobile layout |
| `app.js` | Leaflet 2D map & exit layer controller, 2D/3D state sync, exit signage card/lightbox, interactive elevation graph, structure tab, and zoomed profiles |
| `map3d.js` | Lazy-loaded MapLibre GL JS + Three.js 3D WebGL corridor, exact-GPS 3D exit headhouses/adits, viaduct, and underground X-ray visualizer |
| `structures.js` | Vertical structural cutaway SVG generators and specs for all 14 stations (6 existing/interchange + 8 concepts) |
| `export.js` | Corridor-fitted vector SVG map export with OSM tile backdrop and collision-free label placement |
| `data/stations.js` | 14 branch/vision stations, context transfer stations, and TR/EN interface copy |
| `data/exits.js` | Numbered WGS84 exit coordinates, destinations, line badges, and special signage notices for all 14 stations |
| `data/geometry.json` | OpenStreetMap rail geometries, curved corridor coordinates, and Copernicus / EU-DEM elevation profile |
| `istasyonyapilari/` | Standalone exported station cutaway SVGs (14 / 14) plus Turkish and English design rationale documents |
| `cikistabelalari/` | Standalone Metro İstanbul exit signage SVGs (14 / 14) styled with the M2 green header strip |

## Sources

### ÇED (EIA) process and İBB / Metro İstanbul reports

- [Ministry of Environment, Urbanization and Climate Change e-ÇED Portal](https://eced-duyuru.csb.gov.tr/eced-prod/duyurular.xhtml) (Search record: `Seyrantepe-Alibeyköy Cep Otogarı Raylı Sistem Hattı` Project Information File / ÇED process; queried via portal since no static PDF URL is published.)
- [Bloomberg HT (Nov 29, 2017): Seyrantepe-Alibeyköy Cep Otogarı Rail Line ÇED summary](https://www.bloomberght.com/istanbul-a-yeni-metro-hatti-geliyor-2074101) (6.8 km alignment, Cendere viaduct, Alibeyköy Cep Otogarı surface crossing, and Çırçır 42 m reference design depth.)
- [Yeni Şafak (Nov 29, 2017): ÇED alignment, NATO/BOTAŞ protection corridors, and Great Istanbul Tunnel reserve zone note](https://www.yenisafak.com/ekonomi/istanbula-yeni-metro-hatti-geliyor-2853528)
- [Emlakta Son Dakika (Dec 1, 2017): Seyrantepe-Alibeyköy Cep Otogarı ÇED/PTD technical summary](https://www.emlaktasondakika.com/guncel/seyrantepe-alibeykoy-cep-otogari-arasi-metro-geliyor-130316.html)
- [İBB Final Engineering Design Services Tender Record (2016/148831)](https://www.protokol.org.tr/ihaleler/2016/148831)
- [Metro İstanbul: Istanbul Rail Systems 2030 Vision Map (PDF)](https://www.metro.istanbul/Content/assets/uploaded/%C4%B0stanbul%20Rayl%C4%B1%20Sistemler%202030%20Vizyon%20Haritas%C4%B1.pdf)
- [İBB 2017 Annual Report (PDF)](https://uploads.ibb.istanbul/uploads/faaliyet_raporu_2017_e229e2ac7e.pdf) and [İBB 2024 Annual Report (PDF)](https://uploads.ibb.istanbul/uploads/2024_Faaliyet_Raporu_070c1cd7ad.pdf)

### Station structures and existing line records

- [Istanbul Rail Systems Open Data Table (raylisistem.github.io)](https://raylisistem.github.io/) (M7 Çırçır 29 m structural depth, width, and floor area records.)
- Wikipedia station and line technical tables: [M2 (Istanbul Metro)](https://tr.wikipedia.org/wiki/M2_(%C4%B0stanbul_Metrosu)), [M3 (Istanbul Metro)](https://tr.wikipedia.org/wiki/M3_(%C4%B0stanbul_Metrosu)) (Kirazlı M3 22 m depth), [M7 (Istanbul Metro)](https://tr.wikipedia.org/wiki/M7_(%C4%B0stanbul_Metrosu)) (Çırçır M7 29 m depth), and [Planned rail transit lines in Istanbul](https://tr.wikipedia.org/wiki/%C4%B0stanbul%27da_proje_a%C5%9Famas%C4%B1ndaki_rayl%C4%B1_sistem_hatlar%C4%B1)

### October 14, 2026 flood and hydraulic reports

- [Datagrafya: Water Remembered Its Forgotten Path (Oct 14, 2026 Istanbul Cloudburst)](https://datagrafya.org/calismalar/istanbul-sel-2026) (Copernicus DEM, D8 drainage network, buried streambeds, and Ayazağa/Cendere +3 m HAND flood scenario.)
- [Bianet (Oct 21, 2026): Flood risk in Istanbul is growing with the climate crisis](https://bianet.org/haber/iklim-kriziyle-birlikte-istanbul-da-sel-riski-buyuyor-324647) (İBB AKOM 277.1 kg/m² rainfall data, Governorship damage tally, and ITU Prof. Dr. Barış Önol's assessment.)
- [TRT Haber (Oct 15, 2026): Oct 14 Istanbul cloudburst and Kağıthane Stream flood report](https://www.trthaber.com/haber/turkiye/istanbulu-saganak-vurdu-yollar-gole-dondu-araclar-suya-gomuldu-960146.html)
- [Sentinel Asia (Oct 14, 2026): Flood in Istanbul, Turkey satellite monitoring record](https://sentinel-asia.org/EO/2026/article20261014TR.html)

### Map and elevation data

- Existing rail lines and station locations: [OpenStreetMap](https://www.openstreetmap.org/) contributors (Overpass API)
- Ground elevation profile: [Open-Meteo Copernicus DEM](https://open-meteo.com/en/docs/elevation-api) and [EU-DEM 25 m (OpenTopoData)](https://www.opentopodata.org/datasets/eudem/)
- Map basemaps: OpenStreetMap, Esri World Imagery

## License

This repository is licensed under the [MIT + No Capture License (MITNC-1.1)](LICENSE) (`LicenseRef-MITNC-1.1`). Third-party map data and logos remain subject to their respective licenses and terms of use.

## Contact

[Contact](mailto:ibrahimrhaznedaroglu@outlook.com.tr)
