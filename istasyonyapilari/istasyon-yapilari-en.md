# Station Structures and Design Rationale (Phase 1/3)

[Türkçe](istasyon-yapilari-tr.md) | **English** | [Main README](../README.en.md)

This folder documents the Phase 1/3 structural cross-sections along the M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vision) corridor and explains the engineering reasons behind each layout.

## Why these 6 stations first?

Phase 1/3 covers only the **already operating stations** (`Sanayi Mahallesi`, `Seyrantepe`) and the **existing rail interchange hubs** (`Alibeyköy Cep Otogarı`, `Çırçır`, `Bosna Çukurçeşme`, `Kirazlı`). New intermediate stations with no existing rail structure (`Atlas Üniversitesi-Vadi`, `Hamidiye`, `Sular İdaresi-Osmanpaşa`, `Vialand`, `Gaziosmanpaşa`, `15 Temmuz Mahallesi - Adapark`, `Esenler Belediye`, `Bağcılar Çiftlik`) are scheduled for Phases 2/3 and 3/3.

The practical reason is boundary constraints: existing underground caverns, concourses, and at-grade tram stops fix the vertical profile and transfer corridors first. Once the built M2, M3, M1B, M7, T4, T5, and F3 structures are locked in, the depth and transfer layout of every new M2 platform follows directly from grade limits and clearance rules.

## Drawing conventions and data transparency

- **Solid outlines** represent existing built structures; **dashed green outlines** represent proposed İBB project or personal Vision Extension M2 structures.
- **Verified depths** are stated plainly: `M7 Çırçır (29 m)`, `M3 Kirazlı (22 m)`, `T4 Bosna Çukurçeşme (0 m)`, `T5 Alibeyköy Cep Otogarı (0 m)`.
- **Unpublished existing depths** are explicitly flagged with `~` alongside their verified floor level: `Sanayi M2 (B3 · ~28 m)`, `Seyrantepe M2 (B3 · ~27 m)`, `Kirazlı M1B (B3 · ~28 m)`. Because official İBB / Metro İstanbul as-built meter drawings are not public for those three caverns, exact meters are not fabricated.
- The embedded SVGs are standalone copies of the cross-sections shown in the web app's `Structure` (`Yapı`) tab. Labels inside the SVGs are in Turkish to match the shared diagram files.

| Station | Existing Line | M2 Phase | Verified / Design Depth | File |
|---|---|---|---|---|
| 01. Sanayi Mahallesi | M2 (Mainline + Branch) | Existing | `B3 · ~28 m` (M2 range 15-45 m) | [`sanayi.svg`](sanayi.svg) |
| 02. Seyrantepe | M2 + F3 | Existing | `B3 · ~27 m` (M2) · `B5` O-2 underpass | [`seyrantepe.svg`](seyrantepe.svg) |
| 06. Alibeyköy Cep Otogarı | T5 | İBB Project | `T5: 0 m` · `M2: -29 m` (`-14 m` rail) | [`alibeykoy-otogar.svg`](alibeykoy-otogar.svg) |
| 07. Çırçır | M7 | İBB Project | `M7: 29 m` (B4) · `M2: -62 m` (`+22 m` rail) | [`circir.svg`](circir.svg) |
| 10. Bosna Çukurçeşme | T4 | Vision | `T4: 0 m` · `M2: -43 m` (`+72 m` rail) | [`bosna-cukurcesme.svg`](bosna-cukurcesme.svg) |
| 14. Kirazlı | M3 + M1B | Vision | `M3: 22 m` · `M1B: B3 ~28 m` · `M2: -27 m` | [`kirazli.svg`](kirazli.svg) |

---

## 1. Sanayi Mahallesi

![Sanayi Mahallesi M2 station cross-section](sanayi.svg)

- **Existing structure:** Cut-and-cover upper ticket hall (`B1`) and transfer mezzanine (`B2`), above three-track NATM tunnel platforms (`B3`). The Yenikapı - Hacıosman mainline uses a 2-track island platform, while the Seyrantepe (extended to Çırçır - Kirazlı) branch uses an adjacent 1-track side platform.
- **Why it is modeled this way:** Sanayi Mahallesi requires no new cavern excavation; the branch already splits here. The cutaway highlights the `B2` mezzanine because 20 of the station's 26 escalators (6 street + 20 platform) and 3 of its 4 lifts sit directly between `B2` and `B3` to absorb heavy mainline-to-branch transfer volumes.
- **Data note:** Official meter depths for the 2009 M2 northern extension stations have not been published. The `~28 m` marker reflects the three underground levels (`B1-B3`) and the documented 15-45 m M2 station range.

## 2. Seyrantepe

![Seyrantepe M2 and F3 station cross-section](seyrantepe.svg)

- **Existing structure:** Upper cut-and-cover street entries (`B1/B2`) on the Seyrantepe hillside (`+87 m`), an NATM island platform with platform screen doors (`PSDs`, 2 tracks) at `B3`, followed two levels *below* the platform by a lower mezzanine (`B4`) and lower ticket hall (`B5`). Across the TEM (O-2) motorway sit the viaduct `F3` Vadistanbul funicular and Ali Sami Yen Stadium.
- **Why it is modeled this way:** Seyrantepe breaks the standard "concourse above, platform below" template because of steep hillside topography. Crossing the TEM O-2 motorway at grade on match days is not viable, so the Stadium and F3 connection exits from the `B5` hall two floors below the `B3` M2 platform and runs ~7 m beneath the motorway through three ~150 m pedestrian tunnels. The cross-section explicitly draws all five underground levels (`B1-B5`) and the slope down to O-2.
- **Data note:** Exact M2 depth is unpublished and marked `B3 · ~27 m`; the 14 escalators (`7+7`), 5 lifts (`3+2`), and ~150 m O-2 pedestrian underpass geometry come from public technical records.

## 3. Alibeyköy Cep Otogarı

![Alibeyköy Cep Otogarı T5 and planned M2 cross-section](alibeykoy-otogar.svg)

- **Existing structure + project decision:** The at-grade `T5` tram stop sits on the `+7 m` Alibeyköy Stream floodplain right beside the `+4 m` stream bed. Although the 2017 ÇED (EIA) report envisioned a viaduct / surface crossing here, this corridor keeps M2 completely underground (`-29 m` depth, `-14 m` rail elevation, `-15 m` beneath the stream with `19 m` overburden).
- **Why underground and anchored on the east hill:** Two hard engineering constraints drove this design:
  1. **Grade balancing:** The previous station, `Sular İdaresi-Osmanpaşa`, sits at `+86 m` ground elevation. To bridge the `71 m` terrain drop below the `4.0%` heavy-rail grade limit, Sular İdaresi is placed in a `-54 m` deep shaft (`+32 m` rail) and Alibeyköy at `-29 m` (`-14 m` rail), capping the peak descent at `-3.15%` while keeping `19 m` of cover below Alibeyköy Stream.
  2. **Post-October 14, 2026 flood resilience:** During the October 14, 2026 cloudburst, Alibeyköy Stream overflowed and inundated the `T5` tracks and bus terminal flat. Because `-14/-15 m` is the lowest point on the entire 18.84 km line, keeping floodwater out of the tunnels is critical. The watertight diaphragm-wall station box, all ventilation shafts, emergency exits, and backup generators are therefore placed outside the `+7 m` floodplain on the `+15 m` east hillside. Transfer to `T5` uses a passive elevated skybridge (`+14-15 m`) clearing the flood surge line, backed by a redundant high-capacity sump pump cavern at `-15 m`.

## 4. Çırçır

![Çırçır M7 and planned M2 cross-section](circir.svg)

- **Existing structure + project decision:** The operating `M7` station (`2020`, `12,464 m²`) sits under `+84 m` terrain with a cut-and-cover `B1` ticket hall (`14` escalators, `9` lifts arranged asymmetrically as `2x2` at Exits 1-2 and `3` at Exit 3) and a verified `29 m` deep (`B4`) tunnel island platform with PSDs (İBB Open Data).
- **Why -62 m instead of the 2017 ÇED's 42 m:** Moving Alibeyköy Cep Otogarı underground to `-14 m` rail means the TBM tunnel climbs out from `-15 m` beneath Alibeyköy Stream toward the `+84 m` Çırçır ridge. Holding the climb to `+3.69%` (inside the `4.0%` limit) places the M2 rail at `+22 m`, which is `-62 m` below surface.
- **Transfer layout:** Placing the M2 cavern `33 m` below the existing `M7` platform eliminates any structural conflict with the operating M7 tunnel envelope. A dedicated high-speed lift core ties M2 directly into M7's `B1/B2` concourse levels so all three existing street exits (Sports Hall, Fire Station, Atatürk Blvd.) serve both lines.

## 5. Bosna Çukurçeşme

![Bosna Çukurçeşme T4 and Vision M2 cross-section](bosna-cukurcesme.svg)

- **Existing structure + vision decision:** The at-grade `T4` median tram stop on Eski Edirne Asfaltı (`+115 m` ground, `0 m` depth, 1 island platform, 2 tracks) remains untouched. The Vision Extension M2 station sits below it as a `-43 m` deep tunnel-and-shaft cavern (`+72 m` rail).
- **Why -43 m depth and a B1 transfer underpass:** The preceding `Gaziosmanpaşa` station must sit in a `-69 m` deep shaft (`+50 m` rail) so the climb out of the `+33 m` Vialand valley stays at `+3.65%`. Setting Bosna Çukurçeşme at `+72 m` rail (`-43 m`) provides a steady climb from Gaziosmanpaşa and transitions almost level onto the `15 Temmuz Mahallesi - Adapark` plateau (`+73 m` rail). A new `B1` pedestrian underpass concourse links both sidewalks (`Eski Edirne Asfaltı` and `Cengiz Topel Cd.`) with the median `T4` turnstiles without disrupting surface tram operations.

## 6. Kirazlı

![Kirazlı M3, M1B and Vision M2 hub cross-section](kirazli.svg)

- **Existing structure + vision decision:** Kirazlı is an existing two-level cut-and-cover transfer hub. Its shared northern `B1` concourse features two daylight skylights (*galeri boşluğu*) and serves all 5 street exits (`M3`: 12 escalators + 3 lifts; `M1B`: 12 escalators + 2 lifts). The verified `22 m` `M3` island platform occupies `B2`, while the `M1B` island platform sits one level lower at `B3` (`~28 m`, exact meters unpublished).
- **Why laterally adjacent at B3 instead of stacked under M1B:** Because `M3` (`B2`) and `M1B` (`B3`) are already stacked vertically, pushing M2 Vision underneath `M1B` into a `B4` cavern (`-38/-40 m`) would break the gentle descent from `Bağcılar Çiftlik` (`+16 m` rail) and force passengers through an unnecessary four-level transfer. Placing M2 Vision (`-27 m`, `+13 m` rail, 1 island platform) **laterally adjacent** to `M1B` at the `B3` horizon avoids structural interference with `M1B` while connecting cleanly into the shared `B1` concourse and `B2` transfer corridor.
