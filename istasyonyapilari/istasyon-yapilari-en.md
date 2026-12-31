# Station Structures and Design Rationale (14 / 14 · Phase 2/3)

[Türkçe](istasyon-yapilari-tr.md) | **English** | [Main README](../README.en.md)

This folder documents structural cross-sections for **all 14 stations** along the M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vision) corridor (6 existing/interchange hubs + 8 fictional concept designs) and explains the engineering reasoning behind each layout. All 14 stations are also geo-positioned and aligned to real track bearings inside the web app's interactive **3D Map (WebGL + Underground X-Ray)** view.

## Drawing conventions and data transparency

- **Solid outlines** represent existing built structures; **dashed green outlines** represent proposed İBB project or personal Vision Extension M2 structures.
- **Concept labeling:** The 8 intermediate stations with no existing rail structure (`Atlas Üniversitesi-Vadi`, `Hamidiye`, `Sular İdaresi-Osmanpaşa`, `Vialand`, `Gaziosmanpaşa`, `15 Temmuz Mahallesi - Adapark`, `Esenler Belediye`, `Bağcılar Çiftlik`) are **fictional conceptual engineering designs** grounded in modern Istanbul Metro (M7/M8/M9/M11) practice and explicitly marked `CONCEPT` (`KONSEPT`) across both the UI and drawings.
- **Verified depths** are stated plainly: `M7 Çırçır (29 m)`, `M3 Kirazlı (22 m)`, `T4 Bosna Çukurçeşme (0 m)`, `T5 Alibeyköy Cep Otogarı (0 m)`.
- **Unpublished existing depths** are explicitly flagged with `~` alongside their verified floor level: `Sanayi M2 (B3 · ~28 m)`, `Seyrantepe M2 (B3 · ~27 m)`, `Kirazlı M1B (B3 · ~28 m)`.

| Seq | Station | Type | Phase | Depth / Elev. | File |
|---|---|---|---|---|---|
| 01 | Sanayi Mahallesi | Existing (M2 Mainline + Branch) | Operating | `B3 · ~28 m` | [`sanayi.svg`](sanayi.svg) |
| 02 | Seyrantepe | Existing (M2 + F3) | Operating | `B3 · ~27 m` · `B5` O-2 underpass | [`seyrantepe.svg`](seyrantepe.svg) |
| 03 | Atlas Üniversitesi-Vadi | Concept (Clear-span viaduct) | İBB Project | `+17 m` (`+36 m` rail) | [`atlas-vadi.svg`](atlas-vadi.svg) |
| 04 | Hamidiye | Concept (Elliptical deep shaft) | İBB Project | `-51 m` (`+58 m` rail) | [`hamidiye.svg`](hamidiye.svg) |
| 05 | Sular İdaresi-Osmanpaşa | Concept (Twin 4+4 deep shafts) | İBB Project | `-54 m` (`+32 m` rail) | [`sular-idaresi.svg`](sular-idaresi.svg) |
| 06 | Alibeyköy Cep Otogarı | Existing T5 + Project M2 (Diaphragm) | İBB Project | `T5: 0 m` · `M2: -29 m` | [`alibeykoy-otogar.svg`](alibeykoy-otogar.svg) |
| 07 | Çırçır | Existing M7 + Project M2 (Deep TBM) | İBB Project | `M7: 29 m` · `M2: -62 m` | [`circir.svg`](circir.svg) |
| 08 | Vialand | Concept (Dual-level + valley adit) | Vision | `-71 m` (valley `-19 m`) | [`vialand.svg`](vialand.svg) |
| 09 | Gaziosmanpaşa | Concept (İETT hub + 5+5 towers) | Vision | `-69 m` (`+50 m` rail) | [`gaziosmanpasa.svg`](gaziosmanpasa.svg) |
| 10 | Bosna Çukurçeşme | Existing T4 + Vision M2 | Vision | `T4: 0 m` · `M2: -43 m` | [`bosna-cukurcesme.svg`](bosna-cukurcesme.svg) |
| 11 | 15 Temmuz Mahallesi - Adapark | Concept (Sunken park atrium) | Vision | `-42 m` (`+73 m` rail) | [`adapark.svg`](adapark.svg) |
| 12 | Esenler Belediye | Concept (Wide 3-level cut-and-cover) | Vision | `-30 m` (`+40 m` rail) | [`esenler-belediye.svg`](esenler-belediye.svg) |
| 13 | Bağcılar Çiftlik | Concept (Shallow box + flood curbs) | Vision | `-25 m` (`+16 m` rail) | [`bagcilar-ciftlik.svg`](bagcilar-ciftlik.svg) |
| 14 | Kirazlı | Existing M3/M1B + Vision M2 (Lateral) | Vision | `M3: 22 m` · `M1B: ~28 m` · `M2: -27 m` | [`kirazli.svg`](kirazli.svg) |

---

## 01. Sanayi Mahallesi

![Sanayi Mahallesi M2 station cross-section](sanayi.svg)

- **Existing structure:** Cut-and-cover `B1` ticket hall and `B2` transfer mezzanine over three-track `B3` NATM platforms (2-track mainline island + 1-track branch side).
- **Design rationale:** No new excavation is needed; the branch splits here already. The `B2` mezzanine carries 20 of the station's 26 escalators and 3 of 4 lifts to handle heavy mainline-to-branch transfers. Exact depth is unpublished (`~28 m`).

## 02. Seyrantepe

![Seyrantepe M2 and F3 station cross-section](seyrantepe.svg)

- **Existing structure:** Upper hillside entries (`+87 m`, `B1/B2`), `B3` NATM island platform with PSDs (`~27 m`), `B4/B5` lower concourse two floors *below* the platform, and three ~150 m pedestrian tunnels ~7 m beneath TEM (O-2) linking to the elevated `F3` funicular and stadium.
- **Design rationale:** Steep topography and the TEM O-2 motorway invert the usual vertical stack; both the 2D cutaway and 3D model show the full 5-level shaft and underpass link.

## 03. Atlas Üniversitesi-Vadi (Concept)

![Atlas Üniversitesi-Vadi viaduct station concept cross-section](atlas-vadi.svg)

- **Concept architecture:** Modern arched glass-and-steel M2 island platform canopy resting directly on the 553 m Cendere Metro Viaduct deck (`+36 m` rail, `27 m` clear above `+9 m` Kağıthane Stream).
- **Why designed this way:** Following the October 14, 2026 Cendere flood where debris piled against in-stream piers, the active channel uses a single clear-span box girder with **zero in-stream piers**; deep bored-pile piers stand strictly on the `+19 m` and `+28 m` valley shoulders. The ticket hall moves up to the `+19 m` west slope, while Cendere Street (`+11-12 m`) riders access the station via a flood-safe `~+15 m` raised concrete podium and 6 high-capacity glass lifts.

## 04. Hamidiye (Concept)

![Hamidiye deep shaft station concept cross-section](hamidiye.svg)

- **Concept architecture:** Cut-and-cover `B1` ticket hall with glass street canopies on Girne St. and Hamidiye Mh., plunging via an elliptical deep shaft (`-51 m`) with dual express lift cores (`6` lifts) into an NATM island platform (`+58 m` rail).
- **Why designed this way:** Climbing out of the Cendere Viaduct west portal (`+38 m`) under the `+109 m` Hamidiye ridge puts the platform past 50 m depth. Following modern Istanbul M8/M11 practice, express lift cores cut vertical travel time and minimize surface excavation footprint compared to multi-flight escalator cascades.

## 05. Sular İdaresi-Osmanpaşa (Concept)

![Sular İdaresi-Osmanpaşa deep shaft station concept cross-section](sular-idaresi.svg)

- **Concept architecture:** Dual-entrance `B1` concourse linking Kağıthane Merkez and Nurtepe slopes, twin `4+4` express lift shafts, and a `-54 m` NATM island cavern (`+32 m` rail).
- **Why designed this way:** Holding the platform at `-54 m` limits the `71 m` terrain drop toward Alibeyköy (`+15 m` ground) to `-3.15%`. Twin `4+4` high-speed lift cores absorb peak commuter load from Kağıthane Merkez (`~30k/km²`) and Nurtepe (`~34k/km²`).

## 06. Alibeyköy Cep Otogarı

![Alibeyköy Cep Otogarı T5 and planned M2 cross-section](alibeykoy-otogar.svg)

- **Existing T5 + project M2 decision:** At-grade `T5` (`+7 m`) remains untouched; M2 moves underground (`-29 m` / `-14 m` rail, `-15 m` under stream) inside a watertight diaphragm-wall box anchored on the `+15 m` east hillside.
- **Design rationale:** Balances the `71 m` Sular İdaresi drop within the `4.0%` grade limit while keeping floodwater out of the corridor's lowest point (`-15 m`) after the Oct 14, 2026 flood. All shafts, vents, and generators sit on the `+15 m` east slope, linking to `T5` across a passive `+14-15 m` skybridge.

## 07. Çırçır

![Çırçır M7 and planned M2 station cross-section](circir.svg)

- **Existing M7 + project M2 decision:** Verified `29 m` deep `M7` island platform (`B4`, `12,464 m²`, 14 escalators, 9 lifts in `2x2 + 3` cores) remains intact; planned `M2` sits `33 m` deeper (`-62 m`, `+22 m` rail).
- **Why -62 m instead of the 2017 ÇED's 42 m:** Climbing from `-15 m` beneath Alibeyköy Stream to the `+84 m` Çırçır ridge at `+3.69%` fixes the rail at `+22 m`, clearing the operating M7 tunnel envelope cleanly via a dedicated high-speed transfer lift shaft to `B1/B2`.

## 08. Vialand (Concept)

![Vialand dual-level deep station concept cross-section](vialand.svg)

- **Concept architecture:** Dual-elevation hub featuring an upper `-71 m` shaft (`8` express lifts) on the `+85 m` Vialand Mall / Yeşilpınar plateau AND a direct **lower valley-floor adit gallery** entering from `+33 m` Vialand Valley floor (`+1 m` flood curb, only `19 m` vertical drop to platform).
- **Why designed this way:** Vialand is the deepest station on the corridor (`-71 m`, `+14 m` rail) so tunnels clear the `+33 m` valley with `19 m` overburden. Adding a valley-floor inclined adit lets valley residents board directly without climbing 52 vertical meters up to the plateau.

## 09. Gaziosmanpaşa (Concept)

![Gaziosmanpaşa Square and İETT hub concept cross-section](gaziosmanpasa.svg)

- **Concept architecture:** Wide `B1` district hub concourse tied directly into Gaziosmanpaşa Square and a covered İETT bus terminal canopy, feeding twin `5+5` (`10`) express lift towers down `-69 m` to a wide NATM island platform (`+50 m` rail).
- **Why designed this way:** Sized for a `400,000+` district (including `69k/km²` Şemsipaşa) and major İETT feeder flows while keeping the climb out of Vialand Valley at `+3.65%`.

## 10. Bosna Çukurçeşme

![Bosna Çukurçeşme T4 and Vision M2 cross-section](bosna-cukurcesme.svg)

- **Existing T4 + vision M2 decision:** At-grade median `T4` tram stop (`0 m`) stays active; `-43 m` (`+72 m` rail) M2 Vision cavern links to both sidewalks and median turnstiles via a new `B1` pedestrian underpass concourse.
- **Design rationale:** Smooth climb from Gaziosmanpaşa (`+50 m` rail) and nearly flat run onto the Adapark plateau (`+73 m` rail) with zero disruption to T4 surface service.

## 11. 15 Temmuz Mahallesi - Adapark (Concept)

![15 Temmuz Mahallesi - Adapark station concept cross-section](adapark.svg)

- **Concept architecture:** Landscaped sunken daylight atrium on the Adapark side opening directly into `B1`, paired with a 15 Temmuz street headhouse, a 3-flight escalator + 4-lift `B2/B3` mezzanine, and a `B4` (`-42 m`, `+73 m` rail) NATM platform.
- **Why designed this way:** Adjacent parkland allows natural daylight into the concourse while `-42 m` depth supports comfortable escalator circulation without requiring an express-lift-only shaft.

## 12. Esenler Belediye (Concept)

![Esenler Belediye cut-and-cover station concept cross-section](esenler-belediye.svg)

- **Concept architecture:** Three-level diaphragm-wall cut-and-cover civic hub (`-30 m`, `+40 m` rail) with twin daylight canopies, 3 street entries, `16` escalators (`8+8`), `4` lifts, and a wide `B3` island platform.
- **Why designed this way:** Serves one of Istanbul's densest clusters (`~71k/km²` Turgut Reis, `53k/km²` Atışalanı, `42k/km²` Birlik); moderate `-30 m` depth enables high-throughput escalator banks across a cut-and-cover box.

## 13. Bağcılar Çiftlik (Concept)

![Bağcılar Çiftlik valley-floor station concept cross-section](bagcilar-ciftlik.svg)

- **Concept architecture:** Shallow 2-level watertight cut-and-cover station (`B1` concourse + `B2` `-25 m` / `+16 m` rail island platform, `12` escalators + `4` lifts) with **`+0.8-1.0 m` raised flood-curb entrance plazas and full-width trench drains**.
- **Why designed this way:** Serves five high-density valley-floor neighborhoods (`42k-60k/km²`) with fast 2-level vertical access while directly addressing surface-runoff flood exposure at every street entrance.

## 14. Kirazlı

![Kirazlı M3, M1B and Vision M2 hub cross-section](kirazli.svg)

- **Existing M3/M1B + vision M2 decision:** Shared northern `B1` concourse (with two daylight skylights), verified `22 m` `M3` (`B2`), and underlying `M1B` (`B3`, `~28 m`) remain intact; `M2` Vision (`-27 m`, `+13 m` rail) sits **laterally adjacent** to `M1B` at the `B3` horizon.
- **Design rationale:** Avoids burying M2 into a deep `B4` cavern beneath `M1B`, preserving the gentle `-0.22%` descent from Bağcılar Çiftlik and short transfers via `B1/B2`.
