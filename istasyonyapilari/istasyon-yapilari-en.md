# Station Structures, Exits, and Design Rationale (14 / 14 · Phase 3/3)

[Türkçe](istasyon-yapilari-tr.md) | **English** | [Main README](../README.en.md)

This folder documents structural cross-sections for **all 14 stations** along the M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vision) corridor (6 existing/interchange hubs + 8 fictional concept designs) and explains the engineering reasoning behind each layout. Standalone Metro İstanbul exit signage SVGs for all 14 stations live in [`cikistabelalari/`](../cikistabelalari/), and exact numbered exit coordinates in [`data/exits.js`](../data/exits.js) drive both the 2D Leaflet exit layer and geo-positioned **3D Map (WebGL + Underground X-Ray)** street headhouses and underground adits.

## Drawing conventions and data transparency

- **Solid outlines** represent existing built structures; **dashed green outlines** represent proposed İBB project or personal Vision Extension M2 structures.
- **Existing interchange floor rule (3/3):** Existing metro interchange stations (`Sanayi Mahallesi`, `Seyrantepe`, `Çırçır`, `Kirazlı`) share their existing street exits. At `Çırçır`, M2 enters directly on `M7`'s `B1` concourse floor; at `Kirazlı`, because `M1B` and `M3` run parallel and `M3 -> M2` transfer demand exceeds `M1B -> M2`, the M2 entrance and priority transfer hall sit directly on `M3`'s `B2` (`22 m`) floor.
- **Concept labeling:** The 8 intermediate stations with no existing rail structure (`Atlas Üniversitesi-Vadi`, `Hamidiye`, `Sular İdaresi-Osmanpaşa`, `Vialand`, `Gaziosmanpaşa`, `15 Temmuz Mahallesi - Adapark`, `Esenler Belediye`, `Bağcılar Çiftlik`) are **fictional conceptual engineering designs** grounded in modern Istanbul Metro (M7/M8/M9/M11) practice and explicitly marked `CONCEPT` (`KONSEPT`) across both the UI and drawings.
- **Verified depths** are stated plainly: `M7 Çırçır (29 m)`, `M3 Kirazlı (22 m)`, `T4 Bosna Çukurçeşme (0 m)`, `T5 Alibeyköy Cep Otogarı (0 m)`.
- **Unpublished existing depths** are explicitly flagged with `~` alongside their verified floor level: `Sanayi M2 (B3 · ~28 m)`, `Seyrantepe M2 (B3 · ~27 m)`, `Kirazlı M1B (B3 · ~28 m)`.

| Seq | Station | Type | Phase | Depth / Elev. | Cutaway | Exit Signage |
|---|---|---|---|---|---|---|
| 01 | Sanayi Mahallesi | Existing (M2 Mainline + Branch) | Operating | `B3 · ~28 m` | [`sanayi.svg`](sanayi.svg) | [`sanayi.svg`](../cikistabelalari/sanayi.svg) |
| 02 | Seyrantepe | Existing (M2 + F3) | Operating | `B3 · ~27 m` · `B5` O-2 underpass | [`seyrantepe.svg`](seyrantepe.svg) | [`seyrantepe.svg`](../cikistabelalari/seyrantepe.svg) |
| 03 | Atlas Üniversitesi-Vadi | Concept (O-2 straddle-bent viaduct) | İBB Project | `+18 m` (`+28 m` rail) | [`atlas-vadi.svg`](atlas-vadi.svg) | [`atlas-vadi.svg`](../cikistabelalari/atlas-vadi.svg) |
| 04 | Hamidiye | Concept (Elliptical deep shaft) | İBB Project | `-51 m` (`+58 m` rail) | [`hamidiye.svg`](hamidiye.svg) | [`hamidiye.svg`](../cikistabelalari/hamidiye.svg) |
| 05 | Sular İdaresi-Osmanpaşa | Concept (Twin 4+4 deep shafts) | İBB Project | `-54 m` (`+32 m` rail) | [`sular-idaresi.svg`](sular-idaresi.svg) | [`sular-idaresi.svg`](../cikistabelalari/sular-idaresi.svg) |
| 06 | Alibeyköy Cep Otogarı | Existing T5 + Project M2 (Diaphragm) | İBB Project | `T5: 0 m` · `M2: -29 m` | [`alibeykoy-otogar.svg`](alibeykoy-otogar.svg) | [`alibeykoy-otogar.svg`](../cikistabelalari/alibeykoy-otogar.svg) |
| 07 | Çırçır | Existing M7 + Project M2 (Shared B1) | İBB Project | `M7: 29 m` · `M2: -62 m` | [`circir.svg`](circir.svg) | [`circir.svg`](../cikistabelalari/circir.svg) |
| 08 | Vialand | Concept (Indoor mall + valley adit) | Vision | `-71 m` (valley `-19 m`) | [`vialand.svg`](vialand.svg) | [`vialand.svg`](../cikistabelalari/vialand.svg) |
| 09 | Gaziosmanpaşa | Concept (İETT hub + 5+5 towers) | Vision | `-69 m` (`+50 m` rail) | [`gaziosmanpasa.svg`](gaziosmanpasa.svg) | [`gaziosmanpasa.svg`](../cikistabelalari/gaziosmanpasa.svg) |
| 10 | Bosna Çukurçeşme | Existing T4 + Vision M2 | Vision | `T4: 0 m` · `M2: -43 m` | [`bosna-cukurcesme.svg`](bosna-cukurcesme.svg) | [`bosna-cukurcesme.svg`](../cikistabelalari/bosna-cukurcesme.svg) |
| 11 | 15 Temmuz Mahallesi - Adapark | Concept (Sunken park atrium) | Vision | `-42 m` (`+73 m` rail) | [`adapark.svg`](adapark.svg) | [`adapark.svg`](../cikistabelalari/adapark.svg) |
| 12 | Esenler Belediye | Concept (Wide 3-level cut-and-cover) | Vision | `-30 m` (`+40 m` rail) | [`esenler-belediye.svg`](esenler-belediye.svg) | [`esenler-belediye.svg`](../cikistabelalari/esenler-belediye.svg) |
| 13 | Bağcılar Çiftlik | Concept (Shallow box + flood curbs) | Vision | `-25 m` (`+16 m` rail) | [`bagcilar-ciftlik.svg`](bagcilar-ciftlik.svg) | [`bagcilar-ciftlik.svg`](../cikistabelalari/bagcilar-ciftlik.svg) |
| 14 | Kirazlı | Existing M3/M1B + Vision M2 (M3 B2) | Vision | `M3: 22 m` · `M1B: ~28 m` · `M2: -27 m` | [`kirazli.svg`](kirazli.svg) | [`kirazli.svg`](../cikistabelalari/kirazli.svg) |

---

## 01. Sanayi Mahallesi

![Sanayi Mahallesi M2 station cross-section](sanayi.svg)

- **Existing structure:** Cut-and-cover `B1` ticket hall and `B2` transfer mezzanine over three-track `B3` NATM platforms (2-track mainline island + 1-track branch side).
- **Design rationale:** No new excavation is needed; the branch splits here already. The `B2` mezzanine carries 20 of the station's 26 escalators and 3 of 4 lifts to handle heavy mainline-to-branch transfers. Existing `North` (1) and `South` (2) exits are preserved.

## 02. Seyrantepe

![Seyrantepe M2 and F3 station cross-section](seyrantepe.svg)

- **Existing structure:** Upper hillside entries (`+87 m`, `B1/B2`), `B3` NATM island platform with PSDs (`~27 m`), `B4/B5` lower concourse two floors *below* the platform, and three ~150 m pedestrian tunnels ~7 m beneath TEM (O-2) linking to the elevated `F3` funicular and stadium.
- **Design rationale:** Steep topography and the TEM O-2 motorway invert the usual vertical stack; all 3 existing exits (`Polis Lojmanları`, `Seyrantepe`, `Ali Sami Yen Spor Kompleksi / F3`) remain unchanged.

## 03. Atlas Üniversitesi-Vadi (Concept)

![Atlas Üniversitesi-Vadi viaduct station concept cross-section](atlas-vadi.svg)

- **Concept architecture:** Arched glass-and-steel M2 island platform centered midway (`41.100476, 28.978987`) along a `315 m` viaduct between the east portal (`41.100605, 28.980860`) and west portal (`41.100348, 28.977115`), sandwiched between and slightly below the two flanking İstanbul Çevre Yolu (O-2) highway bridges (`+28 m` rail, `+18 m` above the `+10 m` valley floor).
- **Why designed this way:** Revised after a real-world site visit to follow directly beneath O-2 from Seyrantepe. Because central piers cannot drop into Cendere Cd., Selçuklu Cd., or Kağıthane Stream below, the viaduct uses **straddle-bent (portal pier)** columns with outer legs placed safely outside the roadways and flood channel. Exit 1 (`Atlas Üniversitesi, Kağıthane Millet Bahçesi, Akşemsettin Parkı, Anadolu Caddesi`) and Exit 2 (`İstinye Üniversitesi, Selçuklu Caddesi`) display the Metro İstanbul university graduation cap icon and connect via flood-curbed lift towers and level pedestrian walkways directly to the platform.

## 04. Hamidiye (Concept)

![Hamidiye deep shaft station concept cross-section](hamidiye.svg)

- **Concept architecture:** Cut-and-cover `B1` ticket hall serving 3 exits, plunging via an elliptical deep shaft (`-51 m`) with dual express lift cores (`6` lifts) into an NATM island platform (`+58 m` rail).
- **Why designed this way:** Past 50 m depth, express lift cores cut vertical travel time and surface excavation footprint. Exits 1 (`Girne Caddesi`) and 2 (`Haliç Caddesi, Hamidiye Spor Merkezi`) serve the upper ridge while Exit 3 (`Ferman Caddesi, Hz. Ebubekir Camii`) resolves local elevation difference through a sloped pedestrian gallery.

## 05. Sular İdaresi-Osmanpaşa (Concept)

![Sular İdaresi-Osmanpaşa deep shaft station concept cross-section](sular-idaresi.svg)

- **Concept architecture:** 3-exit `B1` concourse (`1: Osmanpaşa Cd. / AKOM`, `2: Kemerburgaz Cd.`, `3: İSKİ`), twin `4+4` express lift shafts, and a `-54 m` NATM island cavern (`+32 m` rail).
- **Why designed this way:** Holding the platform at `-54 m` limits the `71 m` terrain drop toward Alibeyköy (`+15 m` ground) to `-3.15%`. Twin `4+4` high-speed lift cores absorb peak commuter load from Kağıthane Merkez (`~30k/km²`) and Nurtepe (`~34k/km²`).

## 06. Alibeyköy Cep Otogarı

![Alibeyköy Cep Otogarı T5 and planned M2 cross-section](alibeykoy-otogar.svg)

- **Existing T5 + project M2 decision:** At-grade `T5` (`+7 m`) remains untouched; M2 moves underground (`-29 m` / `-14 m` rail, `-15 m` under stream) inside a watertight diaphragm-wall box anchored on the `+15 m` east hillside.
- **Design rationale:** Keeps floodwater out of the corridor's lowest point (`-15 m`) after the Oct 14, 2026 flood. Exit 1 (`T5 / Alibeyköy Cep Otogarı`) crosses via a passive `+15 m` skybridge, while Exit 2 (`Atatürk Caddesi, East Hillside`) opens directly onto high ground.

## 07. Çırçır

![Çırçır M7 and planned M2 station cross-section](circir.svg)

- **Existing M7 + project M2 decision:** Verified `29 m` deep `M7` island platform (`B4`, `12,464 m²`) and all 3 existing exits (`1: Tevfik Aydeniz Kapalı Spor Salonu / M7`, `2: Alibeyköy İtfaiye Müdürlüğü`, `3: Atatürk Bulvarı`) remain intact. **The new M2 entrance is placed on the exact same `B1` floor as `M7`**, dropping via a high-speed transfer lift shaft to the `M2` cavern `33 m` deeper (`-62 m`, `+22 m` rail).
- **Why shared B1 and -62 m:** Climbing from `-15 m` beneath Alibeyköy Stream to the `+84 m` Çırçır ridge at `+3.69%` fixes M2 rail at `+22 m`, clearing the operating M7 tunnel envelope while avoiding redundant street headhouses.

## 08. Vialand (Concept)

![Vialand dual-level deep station concept cross-section](vialand.svg)

- **Concept architecture:** Dual-elevation hub featuring an upper `-71 m` shaft (`8` express lifts) serving Exit 1 (**direct indoor Vialand AVM entrance**), Exit 2 (`Toplu Konutlar, Manzara Sokak`), and Exit 3 (`Leyle-i Kadir Camii`) on the `+85 m` plateau, PLUS Exit 4 (`Gaziosmanpaşa Cd., Eyüpsultan Şehit Furkan Doğan AİHL, Eyüp Palas Sitesi`) entering from the `+33 m` valley floor via a **lower valley adit gallery** (`+1 m` flood curb, only `19 m` vertical drop to platform).
- **Why designed this way:** Vialand is the deepest station on the corridor (`-71 m`, `+14 m` rail) so tunnels clear the `+33 m` valley with `19 m` overburden. Exit 4 lets valley residents board directly without climbing 52 vertical meters up to the plateau.

## 09. Gaziosmanpaşa (Concept)

![Gaziosmanpaşa Square and İETT hub concept cross-section](gaziosmanpasa.svg)

- **Concept architecture:** Wide 4-exit `B1` district hub concourse (`1: Gaziosmanpaşa Meydan / Laleli Cd.`, `2: Gaziosmanpaşa Belediyesi / Kültür Merkezi / Eyüp Cd. / İETT Peronları`, `3: T.C. Gaziosmanpaşa İlçe Nüfus Müdürlüğü`, `4: Salihpaşa Cd.`), feeding twin `5+5` (`10`) express lift towers down `-69 m` to a wide NATM island platform (`+50 m` rail).
- **Why designed this way:** Sized for a `400,000+` district and major İETT feeder flows while keeping the climb out of Vialand Valley at `+3.65%`.

## 10. Bosna Çukurçeşme

![Bosna Çukurçeşme T4 and Vision M2 cross-section](bosna-cukurcesme.svg)

- **Existing T4 + vision M2 decision:** At-grade median `T4` tram stop (`0 m`) stays active; `-43 m` (`+72 m` rail) M2 Vision cavern links via a new `B1` pedestrian underpass concourse to 3 exits: Exit 1 (`Eski Edirne Asfaltı, 1.Sk`), Exit 2 (median tram transfer displaying the official orange **`T4` logo badge**), and Exit 3 (`Şehit Kamil Balkan`).
- **Design rationale:** Smooth climb from Gaziosmanpaşa (`+50 m` rail) and nearly flat run onto the Adapark plateau (`+73 m` rail) with zero disruption to T4 surface service.

## 11. 15 Temmuz Mahallesi - Adapark (Concept)

![15 Temmuz Mahallesi - Adapark station concept cross-section](adapark.svg)

- **Concept architecture:** 4-exit concourse (`1: 15 Temmuz Mahallesi`, `2: Esenler İlçe AFAD Merkezi / Şehitler Parkı`, `3: Adapark` [signed with the **`Closed 23:00 - 09:00`** park hours notice], `4: İBB Bayrampaşa Stadyumu / Şehit Kamil Balkan Cd.`) with a landscaped sunken daylight atrium on the Adapark side, a 3-flight escalator + 4-lift `B2/B3` core, and a `B4` (`-42 m`, `+73 m` rail) NATM platform.
- **Why designed this way:** Adjacent parkland brings natural daylight into `B1`, while explicit hours signage on Exit 3 reflects Adapark's overnight gate closure.

## 12. Esenler Belediye (Concept)

![Esenler Belediye cut-and-cover station concept cross-section](esenler-belediye.svg)

- **Concept architecture:** Three-level diaphragm-wall cut-and-cover civic hub (`-30 m`, `+40 m` rail) with twin daylight canopies, 4 street exits (`1: T.C. Esenler Belediyesi / Mehmet Akif İnan Cd.`, `2: Cengiz Topel Cd. / Fidan Demircioğlu Ortaokulu`, `3: Evlendirme Dairesi / Köyiçi Cd. / Mehmet Akif Ersoy Cd.`, `4: Çinçindere Cd.`), `16` escalators (`8+8`), `4` lifts, and a wide `B3` island platform.
- **Why designed this way:** Serves one of Istanbul's densest clusters (`~71k/km²` Turgut Reis, `53k/km²` Atışalanı, `42k/km²` Birlik) using high-throughput escalator banks across a moderate-depth box.

## 13. Bağcılar Çiftlik (Concept)

![Bağcılar Çiftlik valley-floor station concept cross-section](bagcilar-ciftlik.svg)

- **Concept architecture:** Shallow 2-level watertight cut-and-cover station (`B1` concourse + `B2` `-25 m` / `+16 m` rail island platform, `12` escalators + `4` lifts) with **`+0.9 m` raised flood-curb thresholds and trench drains** at all 3 exits (`1: Mehmet Akif Blv. / Dökümcüler Millet Bahçesi / Osmangazi A.L.`, `2: Birlik Cd.`, `3: Fatih Cd. / Bağcılar GSİM`).
- **Why designed this way:** Serves five high-density valley-floor neighborhoods (`42k-60k/km²`) with fast 2-level vertical access while protecting every street entrance against valley-floor runoff.

## 14. Kirazlı

![Kirazlı M3, M1B and Vision M2 hub cross-section](kirazli.svg)

- **Existing M3/M1B + vision M2 decision:** Shared `B1` concourse and all 5 existing street exits (`1: Engelliler Sarayı / M1B`, `2: Kirazlı Mahallesi`, `3: Ahmet Yesevi Cd. / M3`, `4: Mevlana Cd. / Mevlana Parkı`, `5: Kazım Karabekir Mahallesi`) remain intact. Because `M1B` and `M3` run parallel here and **`M3 -> M2` transfer demand is higher than `M1B -> M2`, the M2 entrance and priority transfer hall are placed directly on `M3`'s `B2` (`22 m`) floor**, with the `M2` platform just below at `B3` (`-27 m`, `+13 m` rail) laterally adjacent to `M1B`.
- **Why enter on M3's B2 floor:** Riders transfer horizontally between `M3` and `M2` on `B2` without extra level changes, `M1B` riders connect cleanly across a single level, and the gentle `-0.22%` approach from Bağcılar Çiftlik is preserved.
