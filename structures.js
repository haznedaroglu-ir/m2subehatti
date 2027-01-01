/* Station Structural Cross-Sections (14 / 14 Complete: 6 Existing/Interchange + 8 Fictional Concepts)
 * Verified existing data: Turkish Wikipedia station tables, İBB Open Data / raylisistem.github.io,
 * OSM Overpass exit nodes, and Oct 14, 2026 flood elevations from geometry.json.
 * Unpublished built depths (Sanayi M2, Seyrantepe M2, Kirazlı M1B) are explicitly marked with ~.
 * All 8 new intermediate station designs are explicitly marked as Concept (isConcept: true).
 */

export const STRUCTURE_STATION_IDS = [
  'sanayi',
  'seyrantepe',
  'atlas-vadi',
  'hamidiye',
  'sular-idaresi',
  'alibeykoy-otogar',
  'circir',
  'vialand',
  'gaziosmanpasa',
  'bosna-cukurcesme',
  'adapark',
  'esenler-belediye',
  'bagcilar-ciftlik',
  'kirazli'
];

export const STATION_STRUCTURES = {
  sanayi: {
    id: 'sanayi',
    method: {
      tr: 'Aç-Kapa (turnike/teknik) + NATM Tünel (peron)',
      en: 'Cut-and-cover (concourse) + NATM Tunnel (platforms)'
    },
    platforms: {
      tr: '1 ada peronu (M2 ana hat) + 1 kenar peronu (şube) · 3 ray',
      en: '1 island platform (M2 mainline) + 1 side platform (branch) · 3 tracks'
    },
    vertical: {
      tr: '26 yürüyen merdiven (6+20) · 4 asansör (1+3)',
      en: '26 escalators (6+20) · 4 elevators (1+3)'
    },
    depthSummary: {
      tr: 'B3 · ~28 m (kesin derinlik yayımlanmamış; M2 aralığı 15-45 m)',
      en: 'B3 · ~28 m (exact depth unpublished; M2 range 15-45 m)'
    },
    exits: {
      tr: ['Kuzey (Büyükdere Cd.)', 'Güney (Sanayi Mh. / Gece Metrosu)'],
      en: ['North (Büyükdere Cd.)', 'South (Sanayi Mh. / Night Metro)']
    },
    note: {
      tr: 'B2 aktarma katı, ana hat ada peronu ile Seyrantepe/Çırçır şube peronu arasında 20 yürüyen merdivenle yüksek kapasiteli geçiş sağlar.',
      en: 'The B2 transfer mezzanine connects the M2 mainline island platform and the branch side platform via 20 platform escalators.'
    }
  },
  seyrantepe: {
    id: 'seyrantepe',
    method: {
      tr: 'Aç-Kapa (turnike/teknik) + NATM Tünel (peron) · F3 Viyadük',
      en: 'Cut-and-cover (concourse) + NATM Tunnel (platform) · F3 Viaduct'
    },
    platforms: {
      tr: 'M2: 1 ada peronu (2 ray, PAKS) · F3: 2 kenar peronu (1 ray)',
      en: 'M2: 1 island platform (2 tracks, PSDs) · F3: 2 side platforms (1 track)'
    },
    vertical: {
      tr: 'M2: 14 yürüyen merdiven (7+7) · 5 asansör (3+2)',
      en: 'M2: 14 escalators (7+7) · 5 elevators (3+2)'
    },
    depthSummary: {
      tr: 'M2 B3 · ~27 m (yayımlanmamış) · Stadyum tüneli O-2 altında ~7 m',
      en: 'M2 B3 · ~27 m (unpublished) · Stadium tunnel ~7 m under O-2'
    },
    exits: {
      tr: ['Polis Lojmanları (Z)', 'Seyrantepe (Z)', 'Ali Sami Yen Stadyumu / F3 (B5 altgeçidi)'],
      en: ['Polis Lojmanları (Z)', 'Seyrantepe (Z)', 'Ali Sami Yen Stadium / F3 (B5 underpass)']
    },
    note: {
      tr: 'Eğimli arazi nedeniyle Stadyum ve F3 bağlantısı M2 peronunun (B3) iki kat altındaki B5 bilet holünden girer ve TEM O-2 otoyolunu 3 yaya tüneliyle (~150 m) alttan geçer.',
      en: 'Due to hillside slope, the Stadium and F3 link enters at the B5 ticket hall two levels below the B3 M2 platform, passing beneath TEM O-2 via three ~150 m pedestrian tunnels.'
    }
  },
  'alibeykoy-otogar': {
    id: 'alibeykoy-otogar',
    method: {
      tr: 'Mevcut T5: Hemzemin · Planlanan M2: Diyafram duvarlı Aç-Kapa',
      en: 'Existing T5: At-grade · Planned M2: Diaphragm-wall Cut-and-cover'
    },
    platforms: {
      tr: 'T5: 2 kenar peronu (2 ray) · M2: 1 ada peronu (2 ray, proje)',
      en: 'T5: 2 side platforms (2 tracks) · M2: 1 island platform (2 tracks, project)'
    },
    vertical: {
      tr: 'T5 hemzemin · M2 +15 m doğu yamacı şaftları + pasif üst geçit',
      en: 'T5 at-grade · M2 +15 m east-hill shafts + passive skybridge'
    },
    depthSummary: {
      tr: 'T5: 0 m (+7 m ova) · M2: -29 m (-14 m ray; dere altında -15 m)',
      en: 'T5: 0 m (+7 m flat) · M2: -29 m (-14 m rail; -15 m under stream)'
    },
    exits: {
      tr: ['T5 Otogar (Z)', 'T5 Atatürk Cd. (Z)', 'M2 Doğu Yamacı Ana Giriş (+15 m, taşkın üstü)', 'Pasif Yaya Üst Geçidi (+14-15 m -> T5)'],
      en: ['T5 Bus Terminal (Z)', 'T5 Atatürk Cd. (Z)', 'M2 East-Hill Main Entry (+15 m, flood-safe)', 'Passive Skybridge (+14-15 m -> T5)']
    },
    note: {
      tr: '14 Ekim 2026 taşkını sonrası M2 kutusu, havalandırma bacaları ve jeneratörler +15 m doğu yamacında tutulur; T5 aktarması taşkın kotunun üstünden geçen pasif üst geçitle çözülür.',
      en: 'Following the Oct 14, 2026 flood, the M2 box, vent shafts, and generators sit on the +15 m east hill, linking to T5 via an elevated passive skybridge clear of floodwater.'
    }
  },
  circir: {
    id: 'circir',
    method: {
      tr: 'Mevcut M7: Aç-Kapa + Tünel · Planlanan M2: Derin TBM Şaftı',
      en: 'Existing M7: Cut-and-cover + Tunnel · Planned M2: Deep TBM Shaft'
    },
    platforms: {
      tr: 'M7: 1 ada peronu (2 ray, PAKS) · M2: 1 ada peronu (2 ray, proje)',
      en: 'M7: 1 island platform (2 tracks, PSDs) · M2: 1 island platform (2 tracks, project)'
    },
    vertical: {
      tr: 'M7: 14 yürüyen merdiven (6+8) · 9 asansör (B1: 2x2 + 3)',
      en: 'M7: 14 escalators (6+8) · 9 elevators (B1: 2x2 + 3)'
    },
    depthSummary: {
      tr: 'M7: 29 m (doğrulanmış, B4) · M2: -62 m (proje; 2017 ÇED: 42 m)',
      en: 'M7: 29 m (verified, B4) · M2: -62 m (project; 2017 ÇED: 42 m)'
    },
    exits: {
      tr: ['1: Tevfik Aydeniz Kapalı Spor Salonu (M7 ortak B1)', '2: Alibeyköy İtfaiye Müdürlüğü', '3: Atatürk Bulvarı'],
      en: ['1: Tevfik Aydeniz Sports Hall (shared M7 B1)', '2: Alibeyköy Fire Station', '3: Atatürk Boulevard']
    },
    note: {
      tr: 'M2 girişi mevcut M7 istasyonunun aynı B1 bilet holü katına alınır ve M7 ile aynı 3 cadde çıkışını paylaşır. Mevcut M7 peronu 29 m (12.464 m²), planlanan M2 kavernası ise 33 m altta (-62 m) yer alır.',
      en: 'The M2 entrance sits on the exact same B1 concourse floor as existing M7 and shares its 3 street exits. M7 operates at 29 m (12,464 m²), with planned M2 33 m below (-62 m).'
    }
  },
  'bosna-cukurcesme': {
    id: 'bosna-cukurcesme',
    method: {
      tr: 'Mevcut T4: Hemzemin (orta refüj) · Vizyon M2: Derin Tünel + Şaft',
      en: 'Existing T4: At-grade (median) · Vision M2: Deep Tunnel + Shaft'
    },
    platforms: {
      tr: 'T4: 1 ada peronu (2 ray) · M2 Vizyon: 1 ada peronu (2 ray)',
      en: 'T4: 1 island platform (2 tracks) · M2 Vision: 1 island platform (2 tracks)'
    },
    vertical: {
      tr: 'T4 hemzemin · M2 Vizyon: B1 ortak bilet holü + yüksek hızlı asansörler',
      en: 'T4 at-grade · M2 Vision: shared B1 concourse + high-speed lifts'
    },
    depthSummary: {
      tr: 'T4: 0 m (+115 m zemin) · M2 Vizyon: -43 m (+72 m ray)',
      en: 'T4: 0 m (+115 m ground) · M2 Vision: -43 m (+72 m rail)'
    },
    exits: {
      tr: ['1: Eski Edirne Asfaltı, 1.Sk', '2: T4 (Orta refüj tramvay aktarması)', '3: Şehit Kamil Balkan'],
      en: ['1: Eski Edirne Asfaltı, 1.Sk', '2: T4 (Median tram transfer)', '3: Şehit Kamil Balkan']
    },
    note: {
      tr: 'Eski Edirne Asfaltı ortasındaki hemzemin T4 durağı korunur; -43 m kotundaki M2 Vizyon istasyonu B1 yeraltı altgeçidiyle 1, 2 (T4) ve 3 nolu çıkışlara bağlanır.',
      en: 'The at-grade T4 median stop stays intact; the -43 m M2 Vision cavern links to Exits 1, 2 (T4), and 3 via a B1 pedestrian underpass.'
    }
  },
  kirazli: {
    id: 'kirazli',
    method: {
      tr: 'Mevcut M3 & M1B: Aç-Kapa · Vizyon M2: M3 ile Aynı B2 Giriş Katı + Yanal Kaverna',
      en: 'Existing M3 & M1B: Cut-and-cover · Vision M2: Same B2 Entry Floor as M3 + Lateral Cavern'
    },
    platforms: {
      tr: 'M3 (B2, 22 m) + M2 Giriş/Aktarma (aynı B2 katı) + M1B (B3, ~28 m)',
      en: 'M3 (B2, 22 m) + M2 Entry/Transfer (same B2 floor) + M1B (B3, ~28 m)'
    },
    vertical: {
      tr: 'M3: 12 YM + 3 asansör · M1B: 12 YM + 2 asansör · M3 <-> M2 aynı kat (B2) geçişi',
      en: 'M3: 12 esc. + 3 lifts · M1B: 12 esc. + 2 lifts · Same-floor B2 M3 <-> M2 corridor'
    },
    depthSummary: {
      tr: 'M3: 22 m (B2, doğrulanmış) · M2 Giriş: B2 (M3 katı) / Peron: -27 m · M1B: B3 ~28 m',
      en: 'M3: 22 m (B2, verified) · M2 Entry: B2 (M3 floor) / Platform: -27 m · M1B: B3 ~28 m'
    },
    exits: {
      tr: ['1: Engelliler Sarayı (M1B)', '2: Kirazlı Mahallesi', '3: Ahmet Yesevi Caddesi (M3 / M2)', '4: Mevlana Caddesi, Mevlana Parkı', '5: Kazım Karabekir Mahallesi'],
      en: ['1: Engelliler Sarayı (M1B)', '2: Kirazlı Mahallesi', '3: Ahmet Yesevi Caddesi (M3 / M2)', '4: Mevlana Caddesi, Mevlana Parkı', '5: Kazım Karabekir Mahallesi']
    },
    note: {
      tr: 'M1B ve M3 paralel seyrettiği ve M3 -> M2 aktarma talebi M1B -> M2 talebinden daha yüksek olacağı için M2 girişi ve ana aktarma holü M3 ile aynı B2 katına yerleştirilir; mevcut 5 cadde çıkışı tüm hatlarca ortak kullanılır.',
      en: 'Because M1B and M3 run parallel and M3 -> M2 transfer demand outweighs M1B -> M2, the M2 entrance and primary transfer concourse sit on the same B2 floor as M3, sharing all 5 existing exits.'
    }
  },
  'atlas-vadi': {
    id: 'atlas-vadi',
    isConcept: true,
    method: {
      tr: 'Konsept: İki O-2 köprüsü arasında portal ayaklı (straddle bent) kutu kesitli viyadük + çelik/cam kanopi',
      en: 'Concept: Straddle-bent (portal pier) box-girder viaduct between O-2 bridges + steel/glass canopy'
    },
    platforms: {
      tr: '1 ada peronu (+28 m ray kotu, 2 ray, PAKS) · 315 m viyadüğün tam ortasında',
      en: '1 island platform (+28 m rail, 2 tracks, PSDs) · Centered on the 315 m viaduct'
    },
    vertical: {
      tr: 'Batı ve kuzey yamaç çıkışlarından yükseltilmiş yaya köprüleri + 6 asansör & 4 yürüyen merdiven',
      en: 'Elevated walkways from southwest & north slope towers + 6 lifts & 4 escalators'
    },
    depthSummary: {
      tr: '+18 m (+28 m ray · iki O-2 köprüsünden biraz alçakta, +9,5 m Kağıthane Deresi üstünde ~18,5 m açıklık)',
      en: '+18 m (+28 m rail · slightly below O-2 decks, ~18.5 m clearance over +9.5 m Kağıthane Stream)'
    },
    exits: {
      tr: ['1: Atlas Üniversitesi, Kağıthane Millet Bahçesi, Akşemsettin Parkı, Anadolu Caddesi', '2: İstinye Üniversitesi, Selçuklu Caddesi'],
      en: ['1: Atlas Üniversitesi, Kağıthane Millet Bahçesi, Akşemsettin Parkı, Anadolu Caddesi', '2: İstinye Üniversitesi, Selçuklu Caddesi']
    },
    note: {
      tr: 'Konsept tasarım: Hat, Seyrantepe çıkışından itibaren İstanbul Çevre Yolu (O-2) altından ilerleyip iki otoyol köprüsü arasındaki dar boşluktan yüzeye çıkar. Aktif dere ve cadde kesitine orta kolon indirilemediğinden taşıyıcı ayaklar portal (straddle bent) çerçeve şeklinde iki dış bacak ve üst başlık kirişiyle tasarlanır.',
      en: 'Conceptual design: Continuing beneath İstanbul Çevre Yolu (O-2) from Seyrantepe, the line daylights inside the corridor between the two highway bridges. Because central columns cannot land inside the roadway or stream, piers are structured as straddle bents (portal frames) with outer legs and a heavy transverse bent cap.'
    }
  },
  hamidiye: {
    id: 'hamidiye',
    isConcept: true,
    method: {
      tr: 'Konsept: Aç-Kapa B1 bilet holü + eliptik derin şaft + NATM kaverna',
      en: 'Concept: Cut-and-cover B1 concourse + elliptical deep shaft + NATM cavern'
    },
    platforms: {
      tr: '1 ada peronu (2 ray, PAKS) · NATM derin tünel kavernası',
      en: '1 island platform (2 tracks, PSDs) · NATM deep tunnel cavern'
    },
    vertical: {
      tr: '6 yüksek hızlı asansör (çift çekirdek) + acil kaçış merdivenleri (konsept)',
      en: '6 high-speed lifts (dual cores) + pressurized emergency stairs (concept)'
    },
    depthSummary: {
      tr: '-51 m (+58 m ray · +109 m Hamidiye sırtı)',
      en: '-51 m (+58 m rail · +109 m Hamidiye ridge)'
    },
    exits: {
      tr: ['Girne Cd. Ana Giriş Kanopisi (Z)', 'Hamidiye Mh. / Anadolu Cd. Girişi (Z)'],
      en: ['Girne St. Main Glass Headhouse (Z)', 'Hamidiye Mh. / Anadolu St. Entry (Z)']
    },
    note: {
      tr: 'Öneri/konsept tasarım: Cendere Viyadüğü batı tünel portalından (+38 m) sonra tırmanan hat, +109 m kotundaki Hamidiye sırtında derin şaftlı ve yüksek hızlı asansör odaklı M8/M11 tipi modern istasyonla yüzeye bağlanır.',
      en: 'Conceptual design: Climbing from the Cendere Viaduct west portal (+38 m), the line serves the +109 m Hamidiye ridge via a modern M8/M11-style elliptical shaft station with dual high-speed lift cores.'
    }
  },
  'sular-idaresi': {
    id: 'sular-idaresi',
    isConcept: true,
    method: {
      tr: 'Konsept: İki yamaç girişli Aç-Kapa B1 holü + ikiz derin şaft + NATM kaverna',
      en: 'Concept: Dual-slope cut-and-cover B1 hall + twin deep shafts + NATM cavern'
    },
    platforms: {
      tr: '1 ada peronu (2 ray, PAKS) · NATM derin kaverna',
      en: '1 island platform (2 tracks, PSDs) · Deep NATM cavern'
    },
    vertical: {
      tr: '8 yüksek hızlı asansör (4+4 çekirdek) + B1-B2 aktarma yürüyen merdivenleri (konsept)',
      en: '8 high-speed lifts (4+4 cores) + B1-B2 concourse escalators (concept)'
    },
    depthSummary: {
      tr: '-54 m (+32 m ray · +86 m zemin; Alibeyköy eğim dengeleme kotu)',
      en: '-54 m (+32 m rail · +86 m ground; grade-balanced toward Alibeyköy)'
    },
    exits: {
      tr: ['Kağıthane Merkez / Sular İdaresi Girişi (Z)', 'Nurtepe / Osmanpaşa Yamaç Girişi (Z)'],
      en: ['Kağıthane Merkez / Sular İdaresi Entry (Z)', 'Nurtepe / Osmanpaşa Hillside Entry (Z)']
    },
    note: {
      tr: 'Öneri/konsept tasarım: Alibeyköy Cep Otogarı yönündeki 71 m zemin düşüşünü -3,15% eğimde tutmak için peron -54 m kotunda konumlanır. Yüksek yoğunluklu Kağıthane Merkez ve Nurtepe akışı ikiz 4+4 yüksek hızlı asansör çekirdekleriyle dağıtılır.',
      en: 'Conceptual design: Held at -54 m depth so the 71 m terrain drop toward Alibeyköy stays at -3.15%. Heavy passenger flow from Kağıthane Merkez and Nurtepe is handled by twin 4+4 high-speed lift banks.'
    }
  },
  vialand: {
    id: 'vialand',
    isConcept: true,
    method: {
      tr: 'Konsept: İki kotlu istasyon (Üst +85 m derin şaft + Alt +33 m vadi giriş galerisi + NATM)',
      en: 'Concept: Dual-elevation hub (Upper +85 m deep shaft + Lower +33 m valley adit + NATM)'
    },
    platforms: {
      tr: '1 ada peronu (2 ray, PAKS) · +14 m ray kotunda derin NATM kaverna',
      en: '1 island platform (2 tracks, PSDs) · Deep NATM cavern at +14 m rail'
    },
    vertical: {
      tr: 'Üst şaft: 8 ekspres asansör (-71 m) · Vadi galerisi: 4 eğimli yürüyen merdiven + 2 asansör (-19 m)',
      en: 'Upper shaft: 8 express lifts (-71 m) · Valley adit: 4 inclined escalators + 2 lifts (-19 m)'
    },
    depthSummary: {
      tr: '-71 m (+85 m üst plato · +33 m vadi tabanından yalnızca -19 m örtü)',
      en: '-71 m (+85 m upper plateau · only -19 m below +33 m valley floor)'
    },
    exits: {
      tr: ['Vialand AVM / Yeşilpınar Üst Girişi (+85 m, Z+)', 'Vialand Vadisi Tabanı Alt Giriş Galerisi (+33 m, +1 m taşkın eşikli)'],
      en: ['Vialand Mall / Yeşilpınar Upper Entry (+85 m, Z+)', 'Vialand Valley Floor Lower Adit Entry (+33 m, +1 m flood curb)']
    },
    note: {
      tr: 'Öneri/konsept tasarım: Koridorun en derin istasyonu (-71 m) olmasına rağmen güneydeki Vialand Vadisi tabanından (+33 m) açılan eğimli galeri, vadi yolcularını yalnızca 19 m inişle doğrudan perona ulaştırır.',
      en: 'Conceptual design: Despite being the deepest station on the line (-71 m from the plateau), an inclined valley-floor adit at +33 m gives valley riders direct access with only a 19 m vertical drop.'
    }
  },
  gaziosmanpasa: {
    id: 'gaziosmanpasa',
    isConcept: true,
    method: {
      tr: 'Konsept: Geniş Aç-Kapa İETT aktarma holü + ikiz yüksek hızlı şaft + NATM kaverna',
      en: 'Concept: Wide cut-and-cover İETT transfer concourse + twin express shafts + NATM cavern'
    },
    platforms: {
      tr: '1 geniş ada peronu (2 ray, PAKS) · Yüksek hacimli ilçe merkezi kavernası',
      en: '1 wide island platform (2 tracks, PSDs) · High-capacity district hub cavern'
    },
    vertical: {
      tr: '10 yüksek hızlı ekspres asansör (5+5 ikiz kule) + 8 B1/B2 yürüyen merdiven (konsept)',
      en: '10 high-speed express lifts (5+5 twin towers) + 8 B1/B2 escalators (concept)'
    },
    depthSummary: {
      tr: '-69 m (+50 m ray · +119 m Gaziosmanpaşa Meydan sırtı)',
      en: '-69 m (+50 m rail · +119 m Gaziosmanpaşa Square ridge)'
    },
    exits: {
      tr: ['Gaziosmanpaşa Meydanı Ana Giriş (Z)', 'İETT Otobüs Peronları Kapalı Aktarma Kanopisi (Z)', 'Şemsipaşa / Sarıgöl Yaya Altgeçidi (B1)'],
      en: ['Gaziosmanpaşa Square Main Plaza Entry (Z)', 'İETT Bus Terminal Covered Transfer Canopy (Z)', 'Şemsipaşa / Sarıgöl Pedestrian Underpass (B1)']
    },
    note: {
      tr: 'Öneri/konsept tasarım: 400 bini aşan ilçe nüfusu ve büyük İETT peronunu karşılamak için geniş bir B1 aktarma katı ile ikiz 5+5 ekspres asansör kulesi öngörülür; -69 m kotu Vialand vadisinden +3,65% tırmanışı korur.',
      en: 'Conceptual design: Sized for a 400,000+ district and major İETT bus hub with a wide B1 transfer hall and twin 5+5 express lift banks; the -69 m depth keeps the climb out of Vialand Valley at +3.65%.'
    }
  },
  adapark: {
    id: 'adapark',
    isConcept: true,
    method: {
      tr: 'Konsept: Park yönlü batık gün ışığı avlusu (B1) + Aç-Kapa çekirdek + NATM kaverna',
      en: 'Concept: Park-facing sunken daylight court (B1) + cut-and-cover core + NATM cavern'
    },
    platforms: {
      tr: '1 ada peronu (2 ray, PAKS) · +73 m plato kotunda NATM kaverna',
      en: '1 island platform (2 tracks, PSDs) · NATM cavern at +73 m plateau'
    },
    vertical: {
      tr: '12 yürüyen merdiven (3 kademe) + 4 panoramik/hızlı asansör (konsept)',
      en: '12 escalators (3 flights) + 4 lifts (concept)'
    },
    depthSummary: {
      tr: '-42 m (+73 m ray · +115 m 15 Temmuz platosu)',
      en: '-42 m (+73 m rail · +115 m 15 Temmuz plateau)'
    },
    exits: {
      tr: ['Adapark Batık Meydan & Gün Işığı Girişi (Z/B1)', '15 Temmuz Mahallesi Cadde Girişi (Z)'],
      en: ['Adapark Sunken Plaza & Daylight Atrium (Z/B1)', '15 Temmuz Neighborhood Street Entry (Z)']
    },
    note: {
      tr: 'Öneri/konsept tasarım: Adapark tarafında doğal ışık alan batık bir avluyla B1 bilet holü ferahlatılır; -42 m derinlik Bosna Çukurçeşme (+72 m) ile neredeyse düz plato geçişi (+73 m) sağlar.',
      en: 'Conceptual design: A landscaped sunken daylight court on the Adapark side brings natural light into the B1 concourse, while -42 m depth maintains a nearly level plateau run from Bosna Çukurçeşme (+72 m to +73 m).'
    }
  },
  'esenler-belediye': {
    id: 'esenler-belediye',
    isConcept: true,
    method: {
      tr: 'Konsept: Geniş Aç-Kapa (diyafram duvarlı) 3 katlı kent meydanı istasyonu',
      en: 'Concept: Wide diaphragm-wall cut-and-cover 3-level civic hub station'
    },
    platforms: {
      tr: '1 geniş ada peronu (2 ray, PAKS) · Aç-Kapa B3 kutu kesit',
      en: '1 wide island platform (2 tracks, PSDs) · Cut-and-cover B3 box'
    },
    vertical: {
      tr: '16 yürüyen merdiven (8+8) + 4 asansör (yüksek yoğunluklu dağılım, konsept)',
      en: '16 escalators (8+8) + 4 lifts (high-density distribution, concept)'
    },
    depthSummary: {
      tr: '-30 m (+40 m ray · +70 m Esenler zemin kotu)',
      en: '-30 m (+40 m rail · +70 m Esenler ground level)'
    },
    exits: {
      tr: ['Esenler Belediyesi / Meydan Kanopisi (Z)', 'Birlik - Atışalanı Girişi (Z)', 'Turgut Reis - Tuna Yaya Altgeçidi (B1)'],
      en: ['Esenler Municipality / Civic Plaza Canopy (Z)', 'Birlik - Atışalanı Entry (Z)', 'Turgut Reis - Tuna Underpass (B1)']
    },
    note: {
      tr: 'Öneri/konsept tasarım: km² başına 71 bine yaklaşan Turgut Reis ve çevre mahalle yoğunluğunu karşılamak üzere orta derinlikte (-30 m), bol yürüyen merdivenli ve çift gün ışığı kanopili aç-kapa düzen seçilmiştir.',
      en: 'Conceptual design: Built to absorb extreme neighborhood densities (up to ~71k/km² in Turgut Reis) with a mid-depth (-30 m) cut-and-cover box, twin daylight canopies, and high-throughput escalator banks.'
    }
  },
  'bagcilar-ciftlik': {
    id: 'bagcilar-ciftlik',
    isConcept: true,
    method: {
      tr: 'Konsept: Vadi tabanı Aç-Kapa (su geçirimsiz diyafram) + yükseltilmiş taşkın eşikli girişler',
      en: 'Concept: Valley-floor watertight cut-and-cover + raised flood-curb entrances'
    },
    platforms: {
      tr: '1 ada peronu (2 ray, PAKS) · Sığ Aç-Kapa B2 peron katı',
      en: '1 island platform (2 tracks, PSDs) · Shallow cut-and-cover B2 platform'
    },
    vertical: {
      tr: '12 yürüyen merdiven (6+6) + 4 asansör · Hızlı 2 katlı erişim (konsept)',
      en: '12 escalators (6+6) + 4 lifts · Fast 2-level access (concept)'
    },
    depthSummary: {
      tr: '-25 m (+16 m ray · +41 m vadi tabanı; +0,8-1,0 m giriş eşiği)',
      en: '-25 m (+16 m rail · +41 m valley floor; +0.8-1.0 m raised entry curbs)'
    },
    exits: {
      tr: ['Çiftlik Meydanı Yükseltilmiş Girişi (+0,9 m eşik & drenaj ızgarası)', 'Kemalpaşa / Fatih Cd. Yükseltilmiş Girişi (+0,9 m eşik)', 'Sancaktepe / Yavuz Selim Altgeçidi (B1)'],
      en: ['Çiftlik Square Raised Entry (+0.9 m curb & trench drain)', 'Kemalpaşa / Fatih St. Raised Entry (+0.9 m curb)', 'Sancaktepe / Yavuz Selim Underpass (B1)']
    },
    note: {
      tr: 'Öneri/konsept tasarım: Beş yoğun mahalleye hizmet eden vadi tabanı istasyonu -25 m derinlikte sığ aç-kapa olarak çözülür; yüzey akışı riskine karşı tüm cadde girişleri +0,8-1,0 m yükseltilmiş eşik ve tam kesit drenaj ızgarasıyla korunur.',
      en: 'Conceptual design: Serving five high-density valley-floor neighborhoods, this shallow -25 m cut-and-cover station shields all street portals with +0.8-1.0 m raised flood curbs and full-width trench drains.'
    }
  }
};

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linePill(x, y, code, bg, fg = '#FFFFFF', w = 32) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="15" rx="3" fill="${bg}"/>
    <text x="${x + w / 2}" y="${y + 11}" text-anchor="middle" font-size="9.2" font-weight="700" fill="${fg}">${esc(code)}</text>
  </g>`;
}

function exitPortal(x, y, label, align = 'middle') {
  return `<g>
    <rect x="${x - 10}" y="${y - 11}" width="20" height="11" rx="2" fill="#0E1E36"/>
    <path d="M${x - 3},${y - 7} L${x},${y - 3} L${x + 3},${y - 7}" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="${x}" y="${y - 16}" text-anchor="${align}" font-size="8.8" font-weight="700" fill="#0E1E36">${esc(label)}</text>
  </g>`;
}

function levelGuide(y, code, depthText, xStart = 58, xEnd = 446) {
  const isGround = String(code).startsWith('Z');
  const codeY = isGround ? y - 4 : y + 3;
  const depthY = isGround ? y + 11 : y + 13;
  return `<g>
    <line x1="${xStart}" y1="${y}" x2="${xEnd}" y2="${y}" stroke="#CBD5E1" stroke-width="0.9" stroke-dasharray="3 3"/>
    <text x="${xStart - 6}" y="${codeY}" text-anchor="end" font-size="9.5" font-weight="700" fill="#0E1E36" font-family="IBM Plex Mono, monospace">${esc(code)}</text>
    ${depthText ? `<text x="${xStart - 6}" y="${depthY}" text-anchor="end" font-size="7.8" fill="#475569" font-family="IBM Plex Mono, monospace">${esc(depthText)}</text>` : ''}
  </g>`;
}

function shaftConnector(x, y1, y2, kind = 'esc') {
  const color = kind === 'lift' ? '#04783B' : '#334155';
  const strokeDash = kind === 'lift' ? '' : 'stroke-dasharray="2.5 2"';
  return `<g>
    <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${color}" stroke-width="${kind === 'lift' ? '2.2' : '1.5'}" ${strokeDash}/>
    <circle cx="${x}" cy="${y1}" r="2.2" fill="${color}"/>
    <circle cx="${x}" cy="${y2}" r="2.2" fill="${color}"/>
  </g>`;
}

function buildSanayiSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 300" width="460" height="300" role="img" aria-label="${tr ? 'Sanayi Mahallesi M2 istasyon yapı kesiti' : 'Sanayi Mahallesi M2 station cross-section'}">
    <rect x="0" y="0" width="460" height="62" fill="#F8FAFC"/>
    <rect x="0" y="62" width="460" height="238" fill="#EDF2F7"/>
    <line x1="0" y1="62" x2="460" y2="62" stroke="#64748B" stroke-width="2"/>

    ${levelGuide(62, 'Z', '+124m')}
    ${levelGuide(112, 'B1', '')}
    ${levelGuide(166, 'B2', '')}
    ${levelGuide(244, 'B3', '~28m')}

    ${exitPortal(150, 62, tr ? 'Kuzey Girişi' : 'North Exit')}
    ${exitPortal(340, 62, tr ? 'Güney Girişi' : 'South Exit')}

    <!-- Cut-and-cover concourse envelope -->
    <rect x="92" y="88" width="126" height="36" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.6"/>
    <text x="155" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0E1E36">${tr ? 'Kuzey Bilet Holü' : 'North Ticket Hall'}</text>
    <text x="155" y="117" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Aç-Kapa · 3 YM' : 'Cut-and-cover · 3 esc.'}</text>

    <rect x="274" y="88" width="136" height="36" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.6"/>
    <text x="342" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0E1E36">${tr ? 'Güney Bilet Holü' : 'South Ticket Hall'}</text>
    <text x="342" y="117" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Aç-Kapa · 3 YM · 1 As.' : 'Cut-and-cover · 3 esc. · 1 lift'}</text>

    ${shaftConnector(150, 62, 88, 'esc')}
    ${shaftConnector(340, 62, 88, 'esc')}

    <!-- B2 Transfer Mezzanine -->
    <rect x="92" y="146" width="318" height="38" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.6"/>
    <text x="251" y="163" text-anchor="middle" font-size="10" font-weight="700" fill="#0E1E36">${tr ? 'B2 Aktarma Katı (Ana Hat &lt;-&gt; Şube)' : 'B2 Transfer Mezzanine (Mainline &lt;-&gt; Branch)'}</text>
    <text x="251" y="176" text-anchor="middle" font-size="8.2" fill="#475569">${tr ? '20 yürüyen merdiven · 3 asansör peron bağlantısı' : '20 escalators · 3 elevators to platforms'}</text>

    ${shaftConnector(155, 124, 146, 'esc')}
    ${shaftConnector(342, 124, 146, 'esc')}

    <!-- Vertical cores from B2 to B3 -->
    ${shaftConnector(165, 184, 212, 'esc')}
    ${shaftConnector(205, 184, 212, 'lift')}
    ${shaftConnector(345, 184, 212, 'esc')}
    ${shaftConnector(375, 184, 212, 'lift')}

    <!-- B3 NATM Caverns: Mainline Island (2 tracks) + Branch Side (1 track) -->
    <rect x="86" y="212" width="186" height="62" rx="14" fill="#E8F5EE" stroke="#059A4D" stroke-width="2.2"/>
    ${linePill(98, 222, 'M2', '#04783B')}
    <text x="138" y="233" font-size="9.5" font-weight="700" fill="#0E1E36">${tr ? 'Ana Hat (NATM)' : 'Mainline (NATM)'}</text>
    <text x="179" y="250" text-anchor="middle" font-size="8.4" fill="#0E1E36">${tr ? '1 Ada Peronu · 2 Ray' : '1 Island Platform · 2 Tracks'}</text>
    <text x="179" y="263" text-anchor="middle" font-size="8" fill="#475569">Yenikapı &lt;-&gt; Hacıosman</text>

    <rect x="288" y="212" width="142" height="62" rx="14" fill="#E8F5EE" stroke="#059A4D" stroke-width="2.2"/>
    ${linePill(300, 222, 'M2', '#04783B')}
    <text x="338" y="233" font-size="9.5" font-weight="700" fill="#0E1E36">${tr ? 'Şube (NATM)' : 'Branch (NATM)'}</text>
    <text x="359" y="250" text-anchor="middle" font-size="8.4" fill="#0E1E36">${tr ? '1 Kenar · 1 Ray' : '1 Side · 1 Track'}</text>
    <text x="359" y="263" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Seyrantepe - Çırçır' : 'Seyrantepe - Çırçır'}</text>

    <text x="251" y="292" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Mevcut yapı (2009) · ~28 m tahmini derinlik (resmi metre yayımlanmamış)' : 'Existing structure (2009) · ~28 m est. depth (official meter figure unpublished)'}</text>
  </svg>`;
}

function buildSeyrantepeSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 326" width="460" height="326" role="img" aria-label="${tr ? 'Seyrantepe M2 ve F3 istasyon yapı kesiti' : 'Seyrantepe M2 and F3 station cross-section'}">
    <rect x="0" y="0" width="460" height="326" fill="#F8FAFC"/>
    <!-- Sloping terrain dropping from Seyrantepe hill (left) down to TEM O-2 & Stadium/F3 (right) -->
    <path d="M0,56 L220,56 L268,148 L460,148 L460,326 L0,326 Z" fill="#EDF2F7"/>
    <path d="M0,56 L220,56 L268,148 L460,148" fill="none" stroke="#64748B" stroke-width="2"/>

    ${levelGuide(56, 'Z', '+87m', 54, 224)}
    ${levelGuide(96, 'B1', '', 54, 232)}
    ${levelGuide(134, 'B2', '', 54, 232)}
    ${levelGuide(186, 'B3', '~27m', 54, 240)}
    ${levelGuide(238, 'B4', '', 54, 240)}
    ${levelGuide(280, 'B5', '', 54, 446)}

    ${exitPortal(104, 56, tr ? 'Polis Lojm.' : 'Polis Lojm.')}
    ${exitPortal(182, 56, 'Seyrantepe')}

    <!-- TEM O-2 Highway deck & Stadium/F3 -->
    <rect x="272" y="138" width="66" height="12" rx="2" fill="#334155"/>
    <text x="305" y="133" text-anchor="middle" font-size="8.4" font-weight="700" fill="#334155">TEM (O-2)</text>

    <!-- F3 Viaduct/Stadium Complex on right -->
    <rect x="352" y="96" width="96" height="52" rx="4" fill="#F3F1E8" stroke="#5F5A45" stroke-width="1.8"/>
    ${linePill(360, 103, 'F3', '#5F5A45', '#FFFFFF', 26)}
    <text x="392" y="114" font-size="8.8" font-weight="700" fill="#0E1E36">${tr ? 'Viyadük' : 'Viaduct'}</text>
    <text x="400" y="129" text-anchor="middle" font-size="8" fill="#0E1E36">${tr ? '2 Kenar · 1 Ray' : '2 Side · 1 Track'}</text>
    <text x="400" y="141" text-anchor="middle" font-size="7.6" fill="#475569">${tr ? 'Ali Sami Yen Stadyumu' : 'Ali Sami Yen Stadium'}</text>

    <!-- B1 Mezzanine + B2 Ticket Hall -->
    <rect x="74" y="80" width="136" height="28" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.4"/>
    <text x="142" y="98" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0E1E36">${tr ? 'B1 Arakat' : 'B1 Mezzanine'}</text>

    <rect x="74" y="118" width="136" height="28" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.4"/>
    <text x="142" y="136" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0E1E36">${tr ? 'B2 Bilet Holü (Üst)' : 'B2 Ticket Hall (Upper)'}</text>

    ${shaftConnector(104, 56, 80, 'esc')}
    ${shaftConnector(182, 56, 80, 'esc')}
    ${shaftConnector(142, 108, 118, 'esc')}
    ${shaftConnector(122, 146, 160, 'esc')}
    ${shaftConnector(162, 146, 160, 'lift')}

    <!-- B3 M2 Island Platform (NATM + PAKS) -->
    <rect x="66" y="160" width="160" height="50" rx="12" fill="#E8F5EE" stroke="#059A4D" stroke-width="2.2"/>
    ${linePill(76, 168, 'M2', '#04783B')}
    <text x="115" y="179" font-size="9.2" font-weight="700" fill="#0E1E36">${tr ? 'Ada Peronu · PAKS' : 'Island · PSDs'}</text>
    <text x="146" y="196" text-anchor="middle" font-size="8" fill="#475569">${tr ? '2 Ray · NATM · Depo bağlantısı' : '2 Tracks · NATM · Depot link'}</text>

    <!-- Lower Inverted Entry: B4 Mezzanine -> B5 Ticket Hall -> TEM O-2 Underpass -> Stadium/F3 -->
    ${shaftConnector(122, 210, 224, 'esc')}
    ${shaftConnector(162, 210, 224, 'lift')}

    <rect x="74" y="224" width="136" height="24" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.4"/>
    <text x="142" y="239" text-anchor="middle" font-size="8.6" font-weight="600" fill="#0E1E36">${tr ? 'B4 Alt Arakat' : 'B4 Lower Mezzanine'}</text>

    ${shaftConnector(142, 248, 260, 'esc')}

    <rect x="74" y="260" width="150" height="34" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.6"/>
    <text x="149" y="275" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0E1E36">${tr ? 'B5 Alt Bilet Holü' : 'B5 Lower Ticket Hall'}</text>
    <text x="149" y="287" text-anchor="middle" font-size="7.6" fill="#475569">${tr ? 'Peronun 2 kat altında' : '2 levels below platform'}</text>

    <!-- 150m Pedestrian Tunnels passing ~7m below TEM O-2 -->
    <rect x="224" y="266" width="162" height="22" rx="3" fill="#FFFBEB" stroke="#92400E" stroke-width="1.5"/>
    <text x="305" y="280" text-anchor="middle" font-size="8" font-weight="700" fill="#78350F">${tr ? '3 Yaya Tüneli (~150m · O-2 -7m)' : '3 Ped. Tunnels (~150m · -7m O-2)'}</text>

    <!-- Connector up from tunnel to Stadium / F3 -->
    <path d="M386,277 L400,277 L400,148" fill="none" stroke="#5F5A45" stroke-width="2" stroke-dasharray="3 2"/>
    <circle cx="400" cy="148" r="3" fill="#5F5A45"/>

    <text x="230" y="316" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'M2 (2010) + F3 (2017) · 14 YM · 5 asansör · M2 derinliği ~27 m (tahmini)' : 'M2 (2010) + F3 (2017) · 14 esc. · 5 lifts · M2 depth ~27 m (est.)'}</text>
  </svg>`;
}

function buildAlibeykoySvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 326" width="460" height="326" role="img" aria-label="${tr ? 'Alibeyköy Cep Otogarı T5 ve planlanan M2 taşkın korumalı kesit' : 'Alibeyköy Cep Otogarı T5 and planned flood-safe M2 cross-section'}">
    <rect x="0" y="0" width="460" height="326" fill="#F8FAFC"/>
    <!-- Terrain: Alibeyköy Stream (+4m) on left, T5/Otogar (+7m) middle-left, East Hill (+15m) on right -->
    <path d="M0,126 L56,126 L72,142 L116,142 L130,126 L262,126 L300,82 L460,82 L460,326 L0,326 Z" fill="#EDF2F7"/>
    <!-- Stream normal water -->
    <path d="M62,132 L124,132 L116,142 L72,142 Z" fill="#93C5FD"/>
    <!-- Oct 14 2026 Flood Surge Level (~+10m across flat) -->
    <rect x="56" y="110" width="218" height="16" fill="#BFDBFE" opacity="0.52"/>
    <line x1="56" y1="110" x2="274" y2="110" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="4 2.5"/>
    <text x="142" y="105" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991B1B">${tr ? '14 Ekim 2026 sel kotu (T5 / Otogar)' : 'Oct 14, 2026 flood level (T5 / Bus yard)'}</text>

    <path d="M0,126 L56,126 L72,142 L116,142 L130,126 L262,126 L300,82 L460,82" fill="none" stroke="#64748B" stroke-width="2"/>

    ${levelGuide(82, 'Z+', '+15m', 50, 446)}
    ${levelGuide(126, 'Z', '+7m', 50, 270)}
    ${levelGuide(194, 'B1', '', 50, 446)}
    ${levelGuide(268, 'B3', '-29m', 50, 446)}

    <!-- Stream label -->
    <text x="94" y="154" text-anchor="middle" font-size="8" font-weight="700" fill="#1D4ED8">${tr ? 'Alibeyköy Deresi (+4m)' : 'Alibeyköy Stream (+4m)'}</text>

    <!-- Existing T5 at-grade stop (+7m) -->
    <rect x="148" y="114" width="102" height="22" rx="3" fill="#EFEBF9" stroke="#62589C" stroke-width="1.8"/>
    ${linePill(154, 117.5, 'T5', '#62589C', '#FFFFFF', 26)}
    <text x="186" y="128" font-size="8.4" font-weight="700" fill="#0E1E36">${tr ? 'Hemzemin (0m)' : 'At-grade (0m)'}</text>
    <text x="199" y="148" text-anchor="middle" font-size="7.6" fill="#475569">${tr ? 'Otogar · Atatürk Cd. (2 kenar)' : 'Otogar · Atatürk Cd. (2 side)'}</text>

    <!-- Passive Flood-Safe Elevated Skybridge (+14-15m) -->
    <path d="M242,114 L242,78 L314,78" fill="none" stroke="#04783B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M242,114 L242,78 L314,78" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="4 3" stroke-linejoin="round"/>
    <rect x="206" y="60" width="102" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
    <text x="257" y="70" text-anchor="middle" font-size="7.8" font-weight="700" fill="#04783B">${tr ? 'Pasif Üst Geçit (+15m)' : 'Passive Skybridge (+15m)'}</text>

    <!-- East Hill Main Entry & Flood-Safe Shaft (+15m) -->
    ${exitPortal(364, 82, tr ? 'M2 Doğu Yamacı (+15m)' : 'M2 East Hill (+15m)')}
    <text x="418" y="76" text-anchor="middle" font-size="7.4" font-weight="600" fill="#04783B">${tr ? 'Baca/Jeneratör' : 'Vents/Gen.'}</text>

    <!-- Diaphragm-wall cut-and-cover M2 box (dashed project outline) -->
    <rect x="308" y="88" width="124" height="202" rx="5" fill="#F0FDF4" fill-opacity="0.72" stroke="#04783B" stroke-width="1.8" stroke-dasharray="5 3"/>

    <rect x="318" y="176" width="104" height="32" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.3" stroke-dasharray="4 2"/>
    <text x="370" y="191" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0E1E36">${tr ? 'M2 Bilet Holü' : 'M2 Ticket Hall'}</text>
    <text x="370" y="202" text-anchor="middle" font-size="7.5" fill="#475569">${tr ? 'Su geçirimsiz diyafram' : 'Watertight diaphragm'}</text>

    ${shaftConnector(364, 82, 176, 'lift')}
    ${shaftConnector(348, 208, 240, 'esc')}
    ${shaftConnector(392, 208, 240, 'lift')}

    <!-- Planned M2 Platform (-14m rail / -29m depth) -->
    <rect x="316" y="240" width="108" height="44" rx="10" fill="#E8F5EE" stroke="#04783B" stroke-width="2" stroke-dasharray="5 3"/>
    ${linePill(324, 247, 'M2', '#04783B')}
    <text x="362" y="258" font-size="8.5" font-weight="700" fill="#0E1E36">${tr ? 'Proje (-29m)' : 'Proj. (-29m)'}</text>
    <text x="370" y="274" text-anchor="middle" font-size="7.8" fill="#475569">${tr ? '-14m ray · 19m dere örtüsü' : '-14m rail · 19m cover'}</text>

    <!-- Deep TBM tube continuing under stream at -15m rail -->
    <path d="M316,266 L94,270 L54,264" fill="none" stroke="#059A4D" stroke-width="3" stroke-dasharray="5 3"/>
    <text x="180" y="286" text-anchor="middle" font-size="7.8" font-weight="600" fill="#04783B">${tr ? 'TBM Tüneli: -15m ray kotu (en alçak nokta · pompa haznesi)' : 'TBM Tunnel: -15m rail (corridor sump · pump cavern)'}</text>

    <text x="230" y="316" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Mevcut T5 (2021) + M2 Proje kutusu (2017 ÇED viyadüğü yerine yeraltı + pasif sel koruması)' : 'Existing T5 (2021) + M2 Project box (underground + passive flood shield vs 2017 ÇED viaduct)'}</text>
  </svg>`;
}

function buildCircirSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 328" width="460" height="328" role="img" aria-label="${tr ? 'Çırçır M7 ve planlanan M2 istasyon yapı kesiti' : 'Çırçır M7 and planned M2 station cross-section'}">
    <rect x="0" y="0" width="460" height="58" fill="#F8FAFC"/>
    <rect x="0" y="58" width="460" height="270" fill="#EDF2F7"/>
    <line x1="0" y1="58" x2="460" y2="58" stroke="#64748B" stroke-width="2"/>

    ${levelGuide(58, 'Z', '+84m')}
    ${levelGuide(100, 'B1', '')}
    ${levelGuide(142, 'B2/B3', '')}
    ${levelGuide(194, 'B4', '29m')}
    ${levelGuide(276, 'M2', '-62m')}

    ${exitPortal(104, 58, tr ? '1: Spor Salonu' : '1: Sports Hall')}
    ${exitPortal(228, 58, tr ? '2: İtfaiye' : '2: Fire Station')}
    ${exitPortal(360, 58, tr ? '3: Atatürk Blv.' : '3: Atatürk Blvd.')}

    <!-- Shared M7 & M2 B1 Entrance & Ticket Hall (Same Floor) -->
    <rect x="82" y="82" width="322" height="34" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.6"/>
    <text x="243" y="97" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0E1E36">${tr ? 'M7 &amp; M2 Ortak B1 Giriş ve Bilet Holü (Aynı Kat)' : 'Shared M7 &amp; M2 B1 Entry &amp; Ticket Hall (Same Floor)'}</text>
    <text x="243" y="109" text-anchor="middle" font-size="7.7" fill="#475569">${tr ? 'Aynı 3 çıkış · Giriş 1-2: 2x2 As. · Giriş 3: 3 As. · 14 YM, 9 As.' : 'Same 3 exits · Exits 1-2: 2x2 Lifts · Exit 3: 3 Lifts · 14 esc., 9 lifts'}</text>

    ${shaftConnector(104, 58, 82, 'esc')}
    ${shaftConnector(228, 58, 82, 'esc')}
    ${shaftConnector(360, 58, 82, 'esc')}

    <!-- M7 B2 & B3 Mezzanines -->
    <rect x="98" y="130" width="234" height="24" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.4"/>
    <text x="215" y="146" text-anchor="middle" font-size="8.6" font-weight="600" fill="#0E1E36">${tr ? 'M7 B2 &amp; B3 Arakatlar' : 'M7 B2 &amp; B3 Mezzanines'}</text>

    ${shaftConnector(156, 116, 130, 'esc')}
    ${shaftConnector(274, 116, 130, 'lift')}
    ${shaftConnector(156, 154, 168, 'esc')}
    ${shaftConnector(274, 154, 168, 'lift')}

    <!-- Existing M7 B4 Platform (29 m verified) -->
    <rect x="88" y="168" width="256" height="48" rx="12" fill="#FCE7F3" stroke="#C95B86" stroke-width="2.2"/>
    ${linePill(100, 176, 'M7', '#F490B3', '#0E1E36')}
    <text x="140" y="187" font-size="9.5" font-weight="700" fill="#0E1E36">${tr ? 'Mevcut Peron · 29 m (doğrulanmış)' : 'Existing Platform · 29 m (verified)'}</text>
    <text x="216" y="204" text-anchor="middle" font-size="8" fill="#475569">${tr ? '1 Ada Peronu · 2 Ray · PAKS · 12.464 m² (Tünel)' : '1 Island · 2 Tracks · PSDs · 12,464 m² (Tunnel)'}</text>

    <!-- High-Speed Transfer Core from shared B1 directly down to M2 (-62 m) -->
    <rect x="356" y="116" width="44" height="132" rx="4" fill="#F0FDF4" stroke="#04783B" stroke-width="1.6" stroke-dasharray="4 2.5"/>
    <text x="378" y="176" text-anchor="middle" font-size="8" font-weight="700" fill="#04783B">${tr ? 'M2 Şaftı' : 'M2 Shaft'}</text>
    <text x="378" y="188" text-anchor="middle" font-size="7.5" fill="#04783B">${tr ? 'B1 -&gt; M2' : 'B1 -&gt; M2'}</text>
    <text x="378" y="200" text-anchor="middle" font-size="7.5" fill="#475569">33 m</text>

    <!-- Planned M2 Cavern (-62 m / +22 m rail) -->
    <rect x="116" y="248" width="292" height="50" rx="13" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(128, 256, 'M2', '#04783B')}
    <text x="168" y="267" font-size="9.5" font-weight="700" fill="#0E1E36">${tr ? 'Planlanan M2 Kavernası · -62 m' : 'Planned M2 Cavern · -62 m'}</text>
    <text x="262" y="284" text-anchor="middle" font-size="8" fill="#475569">${tr ? '+22 m ray · M7 ile aynı B1 giriş katı (2017 ÇED: 42 m)' : '+22 m rail · Shared B1 entry floor with M7 (2017 ÇED: 42 m)'}</text>

    <text x="230" y="317" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Mevcut M7 (2020, İBB Açık Veri) + Aynı B1 giriş katından planlanan M2 aktarması' : 'Existing M7 (2020, İBB Open Data) + Planned M2 sharing the same B1 concourse'}</text>
  </svg>`;
}

function buildBosnaSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 300" width="460" height="300" role="img" aria-label="${tr ? 'Bosna Çukurçeşme T4 ve Vizyon M2 yapı kesiti' : 'Bosna Çukurçeşme T4 and Vision M2 cross-section'}">
    <rect x="0" y="0" width="460" height="72" fill="#F8FAFC"/>
    <rect x="0" y="72" width="460" height="228" fill="#EDF2F7"/>
    <line x1="0" y1="72" x2="460" y2="72" stroke="#64748B" stroke-width="2"/>

    ${levelGuide(72, 'Z', '+115m')}
    ${levelGuide(132, 'B1', '')}
    ${levelGuide(238, 'M2', '-43m')}

    ${exitPortal(106, 72, tr ? '1: Eski Edirne Asf.' : '1: Eski Edirne Asf.')}
    ${exitPortal(374, 72, tr ? '3: Şht. Kamil Balkan' : '3: Şht. Kamil Balkan')}

    <!-- Existing T4 at-grade median platform (Exit 2) -->
    <rect x="164" y="48" width="152" height="24" rx="3" fill="#FFF0E1" stroke="#D4600A" stroke-width="2"/>
    ${linePill(172, 52.5, 'T4', '#F47920', '#0E1E36', 26)}
    <text x="204" y="63" font-size="8.6" font-weight="700" fill="#0E1E36">${tr ? '2: Hemzemin (0m)' : '2: At-grade (0m)'}</text>
    <text x="240" y="41" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Orta Refüj · 1 Ada Peronu · 2 Ray' : 'Street Median · 1 Island · 2 Tracks'}</text>

    <!-- Planned B1 Transfer Underpass / Concourse -->
    <rect x="92" y="114" width="298" height="36" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.6" stroke-dasharray="5 3"/>
    <text x="241" y="130" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0E1E36">${tr ? 'B1 Ortak Bilet Holü &amp; T4 Aktarma Altgeçidi (Vizyon)' : 'B1 Shared Concourse &amp; T4 Transfer Underpass (Vision)'}</text>
    <text x="241" y="143" text-anchor="middle" font-size="7.8" fill="#475569">${tr ? 'Çıkış 1 &amp; 3 + Çıkış 2 (T4) orta refüj erişimi' : 'Exits 1 &amp; 3 + Exit 2 (T4) median access'}</text>

    ${shaftConnector(106, 72, 114, 'esc')}
    ${shaftConnector(240, 72, 114, 'esc')}
    ${shaftConnector(374, 72, 114, 'esc')}

    <!-- Vertical shaft to -43m M2 Vision cavern -->
    <rect x="208" y="150" width="66" height="60" rx="3" fill="#F0FDF4" stroke="#04783B" stroke-width="1.4" stroke-dasharray="4 2.5"/>
    <text x="241" y="177" text-anchor="middle" font-size="8" font-weight="700" fill="#04783B">${tr ? 'Asansör / YM' : 'Lifts / Esc.'}</text>
    <text x="241" y="190" text-anchor="middle" font-size="7.6" fill="#475569">-43 m</text>

    <!-- Vision M2 Cavern (-43m / +72m rail) -->
    <rect x="108" y="210" width="266" height="54" rx="13" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(120, 219, 'M2', '#04783B')}
    <text x="160" y="230" font-size="9.5" font-weight="700" fill="#0E1E36">${tr ? 'Vizyon M2 İstasyonu · -43 m' : 'Vision M2 Station · -43 m'}</text>
    <text x="241" y="248" text-anchor="middle" font-size="8" fill="#475569">${tr ? '+72 m ray · 1 Ada Peronu · 2 Ray (TBM / NATM)' : '+72 m rail · 1 Island · 2 Tracks (TBM / NATM)'}</text>

    <text x="230" y="288" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Mevcut T4 (2007, 0 m) + M2 Vizyon Uzatması yeraltı aktarma çözümü' : 'Existing T4 (2007, 0 m) + M2 Vision underground interchange design'}</text>
  </svg>`;
}

function buildKirazliSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 330" width="460" height="330" role="img" aria-label="${tr ? 'Kirazlı M3, M1B ve Vizyon M2 aktarma merkezi yapı kesiti' : 'Kirazlı M3, M1B and Vision M2 hub cross-section'}">
    <rect x="0" y="0" width="460" height="60" fill="#F8FAFC"/>
    <rect x="0" y="60" width="460" height="270" fill="#EDF2F7"/>
    <line x1="0" y1="60" x2="460" y2="60" stroke="#64748B" stroke-width="2"/>

    ${levelGuide(60, 'Z', '+40m')}
    ${levelGuide(106, 'B1', '')}
    ${levelGuide(170, 'B2', '22m')}
    ${levelGuide(252, 'B3', '~28m')}

    ${exitPortal(88, 60, tr ? '1: Engelliler S.' : '1: Engelliler S.')}
    ${exitPortal(164, 60, tr ? '2: Kirazlı Mh.' : '2: Kirazlı Mh.')}
    ${exitPortal(244, 60, tr ? '3: A. Yesevi' : '3: A. Yesevi')}
    ${exitPortal(316, 60, '4: Mevlana')}
    ${exitPortal(392, 60, tr ? '5: K. Karabekir' : '5: K. Karabekir')}

    <!-- Daylight Skylights (galeri boşluğu) -->
    <polygon points="140,60 156,60 162,84 134,84" fill="#FEF9C3" opacity="0.75"/>
    <polygon points="300,60 316,60 322,84 294,84" fill="#FEF9C3" opacity="0.75"/>

    <!-- Shared B1 Concourse with Skylights & Underpass -->
    <rect x="68" y="84" width="376" height="38" rx="4" fill="#FFFFFF" stroke="#0E1E36" stroke-width="1.6"/>
    <text x="256" y="100" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0E1E36">${tr ? 'Ortak B1 Bilet Holleri &amp; Altgeçit (2 Gün Işığı Galerisi)' : 'Shared B1 Concourse &amp; Underpass (2 Daylight Skylights)'}</text>
    <text x="256" y="113" text-anchor="middle" font-size="7.8" fill="#475569">${tr ? '5 mevcut çıkış tüm hatlara ortak · M3: 12 YM, 3 As. · M1B: 12 YM, 2 As.' : 'All 5 existing exits shared · M3: 12 esc., 3 lifts · M1B: 12 esc., 2 lifts'}</text>

    ${shaftConnector(88, 60, 84, 'esc')}
    ${shaftConnector(244, 60, 84, 'esc')}
    ${shaftConnector(392, 60, 84, 'esc')}

    <!-- B2 Level: M1B Mezzanine (left) + Existing M3 (22m, center) + Same-Floor M2 Entrance & Gate (right!) -->
    <rect x="68" y="148" width="96" height="44" rx="4" fill="#FFFFFF" stroke="#C8102E" stroke-width="1.5"/>
    <text x="116" y="166" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0E1E36">${tr ? 'M1B Arakat' : 'M1B Mezz.'}</text>
    <text x="116" y="179" text-anchor="middle" font-size="7.4" fill="#475569">${tr ? 'Ücretsiz geçiş' : 'Free transfer'}</text>

    <!-- Free transfer bridge at B2 -->
    <line x1="164" y1="170" x2="182" y2="170" stroke="#0E1E36" stroke-width="2.5"/>

    <!-- Existing M3 Platform at B2 (22 m verified) -->
    <rect x="182" y="144" width="134" height="52" rx="8" fill="#E0F4FC" stroke="#0086B3" stroke-width="2.2"/>
    ${linePill(190, 152, 'M3', '#00A9E0', '#0E1E36', 28)}
    <text x="223" y="163" font-size="8.6" font-weight="700" fill="#0E1E36">${tr ? '22 m (B2)' : '22 m (B2)'}</text>
    <text x="249" y="179" text-anchor="middle" font-size="7.7" fill="#0E1E36">${tr ? 'Aç-Kapa · 1 Ada · 2 Ray' : 'Cut-and-cover · 1 Island'}</text>
    <text x="249" y="190" text-anchor="middle" font-size="7.3" fill="#475569">${tr ? 'M2 ile aynı giriş katı' : 'Same entry floor as M2'}</text>

    <!-- Priority Same-Floor M3 <-> M2 Horizontal Transfer Corridor on B2! -->
    <line x1="316" y1="170" x2="334" y2="170" stroke="#04783B" stroke-width="4"/>

    <!-- M2 Entry & Transfer Concourse directly on M3's B2 Floor -->
    <rect x="334" y="144" width="110" height="52" rx="5" fill="#F0FDF4" stroke="#04783B" stroke-width="1.8" stroke-dasharray="4 2"/>
    <text x="389" y="162" text-anchor="middle" font-size="8.4" font-weight="700" fill="#04783B">${tr ? 'M2 Giriş Holü' : 'M2 Entry Hall'}</text>
    <text x="389" y="175" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0E1E36">${tr ? 'M3 ile Aynı B2 Katı' : 'Same B2 Floor as M3'}</text>
    <text x="389" y="187" text-anchor="middle" font-size="7.1" fill="#475569">${tr ? 'Yüksek M3 -&gt; M2 akışı' : 'High M3 -&gt; M2 flow'}</text>

    ${shaftConnector(116, 122, 148, 'esc')}
    ${shaftConnector(249, 122, 144, 'esc')}
    ${shaftConnector(389, 122, 144, 'esc')}

    <!-- B3 Level: Existing M1B Platform (left-center, ~28 m) + M2 Platform (-27 m, right) -->
    ${shaftConnector(116, 192, 224, 'esc')}
    ${shaftConnector(146, 192, 224, 'lift')}
    ${shaftConnector(374, 196, 224, 'esc')}
    ${shaftConnector(404, 196, 224, 'lift')}

    <rect x="68" y="224" width="194" height="58" rx="8" fill="#FEE2E2" stroke="#C8102E" stroke-width="2.2"/>
    ${linePill(78, 233, 'M1B', '#C8102E', '#FFFFFF', 34)}
    <text x="118" y="244" font-size="9" font-weight="700" fill="#0E1E36">${tr ? 'B3 · ~28 m (M3 altında)' : 'B3 · ~28 m (below M3)'}</text>
    <text x="165" y="261" text-anchor="middle" font-size="7.9" fill="#0E1E36">${tr ? 'Aç-Kapa · 1 Ada Peronu · 2 Ray' : 'Cut-and-cover · 1 Island · 2 Tracks'}</text>
    <text x="165" y="273" text-anchor="middle" font-size="7.4" fill="#475569">${tr ? 'Kesin metre yayımlanmamış' : 'Exact meters unpublished'}</text>

    <rect x="278" y="224" width="166" height="58" rx="10" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(288, 233, 'M2', '#04783B')}
    <text x="326" y="244" font-size="9" font-weight="700" fill="#0E1E36">${tr ? 'Vizyon · -27 m' : 'Vision · -27 m'}</text>
    <text x="361" y="261" text-anchor="middle" font-size="7.9" fill="#0E1E36">${tr ? 'B2 M3 Katından Doğrudan İniş' : 'Direct Drop from M3 B2 Floor'}</text>
    <text x="361" y="273" text-anchor="middle" font-size="7.4" fill="#475569">${tr ? '+13 m ray · 1 Ada Peronu' : '+13 m rail · 1 Island'}</text>

    <text x="230" y="316" text-anchor="middle" font-size="8" fill="#475569">${tr ? 'Mevcut M3 (22 m, B2) + M1B (B3) · M2 girişi öncelikli M3 B2 katına bağlanır' : 'Existing M3 (22 m, B2) + M1B (B3) · M2 entrance connects on priority M3 B2 floor'}</text>
  </svg>`;
}

function conceptBadge(lang, x = 374, y = 10) {
  const tr = lang === 'tr';
  return `<g>
    <rect x="${x}" y="${y}" width="74" height="16" rx="3" fill="#F0FDF4" stroke="#04783B" stroke-width="1" stroke-dasharray="3 2"/>
    <text x="${x + 37}" y="${y + 11}" text-anchor="middle" font-size="8" font-weight="700" fill="#04783B">${tr ? 'KONSEPT' : 'CONCEPT'}</text>
  </g>`;
}

function buildAtlasVadiSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 336" width="460" height="336" role="img" aria-label="${tr ? 'Atlas Üniversitesi-Vadi portal ayaklı viyadük istasyonu konsept kesiti' : 'Atlas Üniversitesi-Vadi straddle-bent viaduct station concept cross-section'}">
    <rect x="0" y="0" width="460" height="336" fill="#F8FAFC"/>
    ${conceptBadge(lang, 374, 8)}

    <!-- Valley floor, Cendere/Selçuklu roadbeds, Kağıthane Stream & slopes -->
    <path d="M0,214 L70,214 L92,238 L186,238 L200,258 L260,258 L274,238 L368,238 L390,214 L460,214 L460,336 L0,336 Z" fill="#EDF2F7"/>
    <path d="M193,246 L267,246 L260,258 L200,258 Z" fill="#93C5FD"/>
    <rect x="92" y="224" width="276" height="14" fill="#BFDBFE" opacity="0.46"/>
    <line x1="92" y1="224" x2="368" y2="224" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="4 2.5"/>
    <text x="230" y="220" text-anchor="middle" font-size="7.2" font-weight="700" fill="#991B1B">${tr ? '14 Ekim 2026 taşkın kotu (Cendere Cd.)' : 'Oct 14, 2026 flood level (Cendere St.)'}</text>
    <path d="M0,214 L70,214 L92,238 L186,238 L200,258 L260,258 L274,238 L368,238 L390,214 L460,214" fill="none" stroke="#64748B" stroke-width="2"/>

    ${levelGuide(66, 'O-2', '+36m', 46, 448)}
    ${levelGuide(122, 'M2', '+28m', 46, 448)}
    ${levelGuide(258, 'D', '+9.5m', 46, 300)}

    <!-- Flanking O-2 Highway Bridges (sitting slightly ABOVE the sandwiched M2 viaduct) -->
    <!-- South: Main O-2 Dual Viaduct -->
    <rect x="44" y="66" width="84" height="18" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="1.5"/>
    <rect x="60" y="84" width="12" height="146" fill="#94A3B8" stroke="#475569" stroke-width="1.1"/>
    <rect x="92" y="84" width="12" height="154" fill="#94A3B8" stroke="#475569" stroke-width="1.1"/>
    <text x="86" y="78" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0E1E36">${tr ? 'O-2 Ana Köprü' : 'Main O-2 Bridge'}</text>

    <!-- North: O-2 Collector / Ramp Bridge -->
    <rect x="332" y="72" width="100" height="16" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="1.5"/>
    <rect x="375" y="88" width="14" height="136" fill="#94A3B8" stroke="#475569" stroke-width="1.1"/>
    <text x="382" y="83" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0E1E36">${tr ? 'O-2 Yan Köprü' : 'O-2 Ramp Bridge'}</text>

    <!-- Straddle Bent (Portal Pier) straddling Cendere Cd. & Kağıthane Stream -->
    <!-- Outer portal legs + deep bored piles -->
    <rect x="134" y="138" width="16" height="122" rx="2" fill="#B45309" fill-opacity="0.22" stroke="#92400E" stroke-width="1.8"/>
    <rect x="310" y="138" width="16" height="122" rx="2" fill="#B45309" fill-opacity="0.22" stroke="#92400E" stroke-width="1.8"/>
    <!-- Heavy horizontal bent cap (portal crossbeam) -->
    <rect x="130" y="130" width="200" height="14" rx="2" fill="#FEF3C7" stroke="#92400E" stroke-width="2"/>
    <text x="230" y="140" text-anchor="middle" font-size="7.4" font-weight="700" fill="#78350F">${tr ? 'PORTAL AYAK BAŞLIK KİRİŞİ (STRADDLE BENT)' : 'STRADDLE BENT CAP (PORTAL PIER)'}</text>

    <!-- M2 Metro Box Girder Deck (+28 m rail, sandwiched slightly below O-2) -->
    <rect x="158" y="114" width="144" height="16" rx="2" fill="#FFFFFF" stroke="#04783B" stroke-width="2"/>
    <line x1="162" y1="122" x2="298" y2="122" stroke="#059A4D" stroke-width="3.6"/>

    <!-- Glass & Steel M2 Platform Canopy -->
    <path d="M164,114 L176,76 Q230,64 284,76 L296,114 Z" fill="#E8F5EE" fill-opacity="0.92" stroke="#04783B" stroke-width="2" stroke-dasharray="5 3"/>
    ${linePill(175, 82, 'M2', '#04783B')}
    <text x="213" y="93" font-size="8.4" font-weight="700" fill="#0E1E36">${tr ? 'Ada Peronu (+28m)' : 'Island Platform (+28m)'}</text>
    <text x="230" y="106" text-anchor="middle" font-size="7.2" fill="#475569">${tr ? '2 Ray · PAKS · 315 m viyadük ortası' : '2 Tracks · PSDs · Midpoint of 315 m span'}</text>

    <!-- Exits 1 & 2 Callouts (Atlas & İstinye Universities) -->
    <rect x="14" y="168" width="106" height="32" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.3" stroke-dasharray="4 2"/>
    <text x="67" y="181" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0E1E36">${tr ? '1: Atlas Üni. / Anadolu Cd.' : '1: Atlas Uni. / Anadolu St.'}</text>
    <text x="67" y="193" text-anchor="middle" font-size="6.9" fill="#475569">${tr ? 'Batı yaya &amp; asansör kulesi' : 'SW walkway &amp; lift core'}</text>

    <rect x="340" y="168" width="106" height="32" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.3" stroke-dasharray="4 2"/>
    <text x="393" y="181" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0E1E36">${tr ? '2: İstinye Üni. / Selçuklu' : '2: İstinye Uni. / Selçuklu'}</text>
    <text x="393" y="193" text-anchor="middle" font-size="6.9" fill="#475569">${tr ? 'Kuzey yaya &amp; asansör kulesi' : 'North walkway &amp; lift core'}</text>

    <!-- Clearance & Stream Annotations -->
    <text x="230" y="166" text-anchor="middle" font-size="7.5" font-weight="700" fill="#92400E">${tr ? 'Cadde &amp; dere üstünde orta ayaksız portal açıklık' : 'Obstacle-free portal span over street &amp; stream'}</text>
    <text x="142" y="274" text-anchor="middle" font-size="6.8" font-weight="600" fill="#78350F">${tr ? 'Fore kazık' : 'Bored piles'}</text>
    <text x="318" y="274" text-anchor="middle" font-size="6.8" font-weight="600" fill="#78350F">${tr ? 'Fore kazık' : 'Bored piles'}</text>
    <text x="230" y="294" text-anchor="middle" font-size="7.9" font-weight="700" fill="#1D4ED8">${tr ? 'Kağıthane Deresi (+9,5m) · ~18,5 m net açıklık' : 'Kağıthane Stream (+9.5m) · ~18.5 m clearance'}</text>

    <text x="230" y="324" text-anchor="middle" font-size="7.7" fill="#475569">${tr ? 'Konsept enkesit · İki O-2 köprüsü arasında 315 m portal ayaklı (straddle bent) metro viyadüğü' : 'Conceptual cross-section · 315 m straddle-bent metro viaduct between the two O-2 highway bridges'}</text>
  </svg>`;
}

function buildHamidiyeSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 318" width="460" height="318" role="img" aria-label="${tr ? 'Hamidiye derin şaft istasyonu konsept kesiti' : 'Hamidiye deep shaft station concept cross-section'}">
    <rect x="0" y="0" width="460" height="60" fill="#F8FAFC"/>
    <rect x="0" y="60" width="460" height="258" fill="#EDF2F7"/>
    <line x1="0" y1="60" x2="460" y2="60" stroke="#64748B" stroke-width="2"/>
    ${conceptBadge(lang, 374, 8)}

    ${levelGuide(60, 'Z', '+109m')}
    ${levelGuide(102, 'B1', '')}
    ${levelGuide(172, 'B2/B3', '')}
    ${levelGuide(258, 'M2', '-51m')}

    ${exitPortal(142, 60, tr ? 'Girne Cd.' : 'Girne St.')}
    ${exitPortal(302, 60, tr ? 'Hamidiye Mh.' : 'Hamidiye Mh.')}

    <!-- B1 Cut-and-Cover Ticket Hall -->
    <rect x="96" y="84" width="256" height="34" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.6" stroke-dasharray="5 3"/>
    <text x="224" y="99" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0E1E36">${tr ? 'B1 Bilet Holü (Aç-Kapa · Cam Kanopi)' : 'B1 Ticket Hall (Cut-and-cover · Glass Canopy)'}</text>
    <text x="224" y="111" text-anchor="middle" font-size="7.7" fill="#475569">${tr ? 'Girne Cd. &amp; Anadolu Cd. bağlantı holü' : 'Girne St. &amp; Anadolu St. link concourse'}</text>

    ${shaftConnector(142, 60, 84, 'esc')}
    ${shaftConnector(302, 60, 84, 'esc')}

    <!-- Elliptical Deep Shaft with Dual High-Speed Lift Cores -->
    <rect x="132" y="118" width="184" height="114" rx="12" fill="#F0FDF4" stroke="#04783B" stroke-width="1.6" stroke-dasharray="5 3"/>
    <rect x="150" y="132" width="54" height="86" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.2"/>
    <text x="177" y="170" text-anchor="middle" font-size="8" font-weight="700" fill="#04783B">${tr ? '3 Hızlı' : '3 Express'}</text>
    <text x="177" y="182" text-anchor="middle" font-size="7.6" fill="#475569">${tr ? 'Asansör' : 'Lifts'}</text>

    <rect x="244" y="132" width="54" height="86" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.2"/>
    <text x="271" y="170" text-anchor="middle" font-size="8" font-weight="700" fill="#04783B">${tr ? '3 Hızlı' : '3 Express'}</text>
    <text x="271" y="182" text-anchor="middle" font-size="7.6" fill="#475569">${tr ? 'Asansör' : 'Lifts'}</text>

    <text x="224" y="168" text-anchor="middle" font-size="7.4" font-weight="600" fill="#475569">${tr ? 'Eliptik' : 'Elliptical'}</text>
    <text x="224" y="179" text-anchor="middle" font-size="7.4" font-weight="600" fill="#475569">${tr ? 'Şaft' : 'Shaft'}</text>
    <text x="224" y="191" text-anchor="middle" font-size="7.2" fill="#475569">-51 m</text>

    <!-- Deep NATM Cavern (-51m / +58m rail) -->
    <rect x="92" y="232" width="268" height="52" rx="14" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(104, 240, 'M2', '#04783B')}
    <text x="144" y="251" font-size="9.4" font-weight="700" fill="#0E1E36">${tr ? 'NATM Ada Peronu · -51 m' : 'NATM Island Platform · -51 m'}</text>
    <text x="226" y="268" text-anchor="middle" font-size="8" fill="#475569">${tr ? '+58 m ray · 2 Ray · PAKS · Cendere tırmanış devamı' : '+58 m rail · 2 Tracks · PSDs · Post-Cendere climb'}</text>

    <text x="230" y="306" text-anchor="middle" font-size="7.9" fill="#475569">${tr ? 'Konsept tasarım (M8/M11 tipi derin şaft) · 6 ekspres asansör + acil merdiven çekirdeği' : 'Conceptual design (M8/M11-style deep shaft) · 6 express lifts + emergency stair core'}</text>
  </svg>`;
}

function buildSularIdaresiSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 318" width="460" height="318" role="img" aria-label="${tr ? 'Sular İdaresi-Osmanpaşa derin şaft istasyonu konsept kesiti' : 'Sular İdaresi-Osmanpaşa deep shaft station concept cross-section'}">
    <rect x="0" y="0" width="460" height="60" fill="#F8FAFC"/>
    <rect x="0" y="60" width="460" height="258" fill="#EDF2F7"/>
    <line x1="0" y1="60" x2="460" y2="60" stroke="#64748B" stroke-width="2"/>
    ${conceptBadge(lang, 374, 8)}

    ${levelGuide(60, 'Z', '+86m')}
    ${levelGuide(102, 'B1', '')}
    ${levelGuide(174, 'B2-B4', '')}
    ${levelGuide(258, 'M2', '-54m')}

    ${exitPortal(126, 60, tr ? 'Kağıthane Mrk.' : 'Kağıthane Ctr.')}
    ${exitPortal(316, 60, tr ? 'Nurtepe / Osmanpaşa' : 'Nurtepe / Osmanpaşa')}

    <rect x="86" y="84" width="284" height="34" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.6" stroke-dasharray="5 3"/>
    <text x="228" y="99" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0E1E36">${tr ? 'B1 Ortak Bilet Holü (Yüksek Yoğunluk Dağıtım)' : 'B1 Shared Ticket Hall (High-Density Distribution)'}</text>
    <text x="228" y="111" text-anchor="middle" font-size="7.7" fill="#475569">${tr ? 'Kağıthane Merkez (~30k/km²) &amp; Nurtepe (~34k/km²)' : 'Kağıthane Merkez (~30k/km²) &amp; Nurtepe (~34k/km²)'}</text>

    ${shaftConnector(126, 60, 84, 'esc')}
    ${shaftConnector(316, 60, 84, 'esc')}

    <!-- Twin 4+4 High-Speed Lift Shafts -->
    <rect x="116" y="118" width="90" height="114" rx="6" fill="#F0FDF4" stroke="#04783B" stroke-width="1.5" stroke-dasharray="4 2.5"/>
    <text x="161" y="170" text-anchor="middle" font-size="8.2" font-weight="700" fill="#04783B">${tr ? '4 Hızlı Asansör' : '4 Express Lifts'}</text>
    <text x="161" y="183" text-anchor="middle" font-size="7.4" fill="#475569">${tr ? 'Kuzey Çekirdek' : 'North Core'}</text>

    <rect x="250" y="118" width="90" height="114" rx="6" fill="#F0FDF4" stroke="#04783B" stroke-width="1.5" stroke-dasharray="4 2.5"/>
    <text x="295" y="170" text-anchor="middle" font-size="8.2" font-weight="700" fill="#04783B">${tr ? '4 Hızlı Asansör' : '4 Express Lifts'}</text>
    <text x="295" y="183" text-anchor="middle" font-size="7.4" fill="#475569">${tr ? 'Güney Çekirdek' : 'South Core'}</text>

    <!-- NATM Cavern (-54m / +32m rail) -->
    <rect x="86" y="232" width="286" height="52" rx="14" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(98, 240, 'M2', '#04783B')}
    <text x="138" y="251" font-size="9.4" font-weight="700" fill="#0E1E36">${tr ? 'NATM Ada Peronu · -54 m' : 'NATM Island Platform · -54 m'}</text>
    <text x="229" y="268" text-anchor="middle" font-size="8" fill="#475569">${tr ? '+32 m ray · Alibeyköy (-14 m) inişini -3,15% eğimde dengeler' : '+32 m rail · Caps drop to Alibeyköy (-14 m) at -3.15%'}</text>

    <text x="230" y="306" text-anchor="middle" font-size="7.9" fill="#475569">${tr ? 'Konsept tasarım · İkiz 4+4 ekspres asansör şaftı · Alibeyköy 71 m düşüş dengeleme kotu' : 'Conceptual design · Twin 4+4 express lift shafts · Grade-balanced for 71 m Alibeyköy drop'}</text>
  </svg>`;
}

function buildVialandSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 332" width="460" height="332" role="img" aria-label="${tr ? 'Vialand iki kotlu derin istasyon konsept kesiti' : 'Vialand dual-level deep station concept cross-section'}">
    <rect x="0" y="0" width="460" height="332" fill="#F8FAFC"/>
    ${conceptBadge(lang, 374, 8)}

    <!-- Sloping terrain: +85m Vialand plateau (left) dropping to +33m Vialand Valley floor (right) -->
    <path d="M0,62 L238,62 L296,178 L460,178 L460,332 L0,332 Z" fill="#EDF2F7"/>
    <path d="M0,62 L238,62 L296,178 L460,178" fill="none" stroke="#64748B" stroke-width="2"/>

    ${levelGuide(62, 'Z+', '+85m', 50, 242)}
    ${levelGuide(104, 'B1', '', 50, 242)}
    ${levelGuide(178, 'Z', '+33m', 50, 446)}
    ${levelGuide(268, 'M2', '-71m', 50, 446)}

    <!-- Upper plateau entry (+85m) -->
    ${exitPortal(142, 62, tr ? 'Vialand AVM / Yeşilpınar' : 'Vialand Mall / Yeşilpınar')}

    <rect x="78" y="84" width="136" height="32" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.5" stroke-dasharray="5 3"/>
    <text x="146" y="99" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0E1E36">${tr ? 'Üst B1 Bilet Holü' : 'Upper B1 Hall'}</text>
    <text x="146" y="110" text-anchor="middle" font-size="7.4" fill="#475569">${tr ? '+85 m plato girişi' : '+85 m plateau entry'}</text>
    ${shaftConnector(142, 62, 84, 'esc')}

    <!-- Deep -71m Express Lift Shaft -->
    <rect x="108" y="116" width="76" height="128" rx="6" fill="#F0FDF4" stroke="#04783B" stroke-width="1.6" stroke-dasharray="4 2.5"/>
    <text x="146" y="172" text-anchor="middle" font-size="8" font-weight="700" fill="#04783B">${tr ? '8 Ekspres' : '8 Express'}</text>
    <text x="146" y="184" text-anchor="middle" font-size="7.6" fill="#475569">${tr ? 'Asansör' : 'Lifts'}</text>
    <text x="146" y="197" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0E1E36">-71 m</text>

    <!-- Lower Valley-Floor Entrance (+33m with +1m flood curb) -->
    ${exitPortal(382, 178, tr ? 'Vialand Vadisi (+33m)' : 'Vialand Valley (+33m)')}
    <rect x="336" y="186" width="96" height="28" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.5" stroke-dasharray="4 2"/>
    <text x="384" y="199" text-anchor="middle" font-size="8" font-weight="700" fill="#0E1E36">${tr ? 'Vadi Bilet Holü' : 'Valley Ticket Hall'}</text>
    <text x="384" y="209" text-anchor="middle" font-size="7.1" fill="#475569">${tr ? '+1 m taşkın eşiği' : '+1 m flood curb'}</text>

    <!-- Inclined Escalator Adit Gallery (-19m overburden!) -->
    <path d="M352,214 L274,254 L274,274 L366,226 Z" fill="#F0FDF4" stroke="#04783B" stroke-width="1.5" stroke-dasharray="4 2"/>
    <text x="358" y="268" text-anchor="middle" font-size="7.4" font-weight="700" fill="#04783B">${tr ? 'Vadi Galerisi (-19m)' : 'Valley Adit (-19m)'}</text>

    <!-- Deepest NATM Cavern (-71m plateau / -19m valley floor / +14m rail) -->
    <rect x="78" y="244" width="212" height="50" rx="14" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(90, 252, 'M2', '#04783B')}
    <text x="130" y="263" font-size="9.2" font-weight="700" fill="#0E1E36">${tr ? 'Vizyon · -71 m (+14m)' : 'Vision · -71 m (+14m)'}</text>
    <text x="184" y="280" text-anchor="middle" font-size="7.8" fill="#475569">${tr ? '1 Ada · 2 Ray · Vadi altında 19 m örtü' : '1 Island · 2 Tracks · 19 m valley cover'}</text>

    <text x="230" y="320" text-anchor="middle" font-size="7.8" fill="#475569">${tr ? 'Konsept tasarım · Koridorun en derin kavernası (-71 m) + Vialand Vadisi tabanından doğrudan giriş' : 'Conceptual design · Deepest cavern (-71 m) + direct lower adit from Vialand Valley floor'}</text>
  </svg>`;
}

function buildGaziosmanpasaSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 326" width="460" height="326" role="img" aria-label="${tr ? 'Gaziosmanpaşa Meydanı ve İETT aktarma merkezi konsept kesiti' : 'Gaziosmanpaşa Square and İETT hub concept cross-section'}">
    <rect x="0" y="0" width="460" height="62" fill="#F8FAFC"/>
    <rect x="0" y="62" width="460" height="264" fill="#EDF2F7"/>
    <line x1="0" y1="62" x2="460" y2="62" stroke="#64748B" stroke-width="2"/>
    ${conceptBadge(lang, 374, 8)}

    ${levelGuide(62, 'Z', '+119m')}
    ${levelGuide(104, 'B1', '')}
    ${levelGuide(180, 'Şaft', '')}
    ${levelGuide(266, 'M2', '-69m')}

    ${exitPortal(108, 62, tr ? 'GOP Meydanı' : 'GOP Square')}
    <!-- Surface İETT Bus Terminal Canopy -->
    <rect x="176" y="42" width="126" height="20" rx="3" fill="#FEF3C7" stroke="#92400E" stroke-width="1.5"/>
    <text x="239" y="55" text-anchor="middle" font-size="8.2" font-weight="700" fill="#78350F">${tr ? 'İETT Otobüs Peronları' : 'İETT Bus Terminal'}</text>
    ${exitPortal(368, 62, tr ? 'Şemsipaşa / Sarıgöl' : 'Şemsipaşa / Sarıgöl')}

    <!-- Large District Hub B1 Concourse -->
    <rect x="76" y="84" width="328" height="38" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.6" stroke-dasharray="5 3"/>
    <text x="240" y="100" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0E1E36">${tr ? 'B1 İlçe Merkezi &amp; İETT Aktarma Holü' : 'B1 District Hub &amp; İETT Transfer Hall'}</text>
    <text x="240" y="113" text-anchor="middle" font-size="7.7" fill="#475569">${tr ? '400.000+ ilçe nüfusu · 8 YM dağıtım koridoru' : '400,000+ district · 8 concourse escalators'}</text>

    ${shaftConnector(108, 62, 84, 'esc')}
    ${shaftConnector(239, 62, 84, 'esc')}
    ${shaftConnector(368, 62, 84, 'esc')}

    <!-- Twin 5+5 Express Lift Towers (-69m) -->
    <rect x="112" y="122" width="102" height="118" rx="6" fill="#F0FDF4" stroke="#04783B" stroke-width="1.6" stroke-dasharray="4 2.5"/>
    <text x="163" y="176" text-anchor="middle" font-size="8.4" font-weight="700" fill="#04783B">${tr ? '5 Ekspres Asansör' : '5 Express Lifts'}</text>
    <text x="163" y="189" text-anchor="middle" font-size="7.4" fill="#475569">${tr ? 'Batı Kule (-69m)' : 'West Tower (-69m)'}</text>

    <rect x="266" y="122" width="102" height="118" rx="6" fill="#F0FDF4" stroke="#04783B" stroke-width="1.6" stroke-dasharray="4 2.5"/>
    <text x="317" y="176" text-anchor="middle" font-size="8.4" font-weight="700" fill="#04783B">${tr ? '5 Ekspres Asansör' : '5 Express Lifts'}</text>
    <text x="317" y="189" text-anchor="middle" font-size="7.4" fill="#475569">${tr ? 'Doğu Kule (-69m)' : 'East Tower (-69m)'}</text>

    <!-- Wide High-Capacity NATM Cavern (-69m / +50m rail) -->
    <rect x="82" y="240" width="316" height="52" rx="14" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(94, 248, 'M2', '#04783B')}
    <text x="134" y="259" font-size="9.4" font-weight="700" fill="#0E1E36">${tr ? 'Vizyon Geniş Ada Peronu · -69 m' : 'Vision Wide Island Platform · -69 m'}</text>
    <text x="240" y="276" text-anchor="middle" font-size="8" fill="#475569">${tr ? '+50 m ray · 2 Ray · PAKS · Vialand tırmanışı +3,65%' : '+50 m rail · 2 Tracks · PSDs · +3.65% climb from Vialand'}</text>

    <text x="230" y="314" text-anchor="middle" font-size="7.9" fill="#475569">${tr ? 'Konsept tasarım · 10 ekspres asansörlü (5+5) yüksek hacimli ilçe merkezi düğümü' : 'Conceptual design · 10 express lifts (5+5) high-capacity district transit hub'}</text>
  </svg>`;
}

function buildAdaparkSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 314" width="460" height="314" role="img" aria-label="${tr ? '15 Temmuz Mahallesi - Adapark istasyonu konsept kesiti' : '15 Temmuz Mahallesi - Adapark station concept cross-section'}">
    <rect x="0" y="0" width="460" height="60" fill="#F8FAFC"/>
    <rect x="0" y="60" width="460" height="254" fill="#EDF2F7"/>
    <line x1="0" y1="60" x2="460" y2="60" stroke="#64748B" stroke-width="2"/>
    ${conceptBadge(lang, 374, 8)}

    ${levelGuide(60, 'Z', '+115m')}
    ${levelGuide(106, 'B1', '')}
    ${levelGuide(164, 'B2/B3', '')}
    ${levelGuide(252, 'B4', '-42m')}

    <!-- Sunken Daylight Park Plaza on Adapark side -->
    <polygon points="104,60 198,60 184,88 118,88" fill="#DCFCE7" stroke="#04783B" stroke-width="1.3" stroke-dasharray="3 2"/>
    <text x="151" y="48" text-anchor="middle" font-size="8.4" font-weight="700" fill="#04783B">${tr ? 'Adapark Batık Meydan' : 'Adapark Sunken Plaza'}</text>
    <text x="151" y="76" text-anchor="middle" font-size="7.3" fill="#04783B">${tr ? 'Gün ışığı avlusu' : 'Daylight atrium'}</text>

    ${exitPortal(326, 60, tr ? '15 Temmuz Mh.' : '15 Temmuz Mh.')}

    <!-- B1 Concourse -->
    <rect x="88" y="88" width="286" height="34" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.6" stroke-dasharray="5 3"/>
    <text x="231" y="103" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0E1E36">${tr ? 'B1 Bilet Holü &amp; Gün Işığı Galerisi' : 'B1 Ticket Hall &amp; Daylight Gallery'}</text>
    <text x="231" y="115" text-anchor="middle" font-size="7.7" fill="#475569">${tr ? 'Park girişi + cadde bağlantısı' : 'Park entry + street link'}</text>
    ${shaftConnector(326, 60, 88, 'esc')}

    <!-- B2/B3 Escalator & Lift Core -->
    <rect x="116" y="144" width="230" height="34" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.3" stroke-dasharray="4 2"/>
    <text x="231" y="160" text-anchor="middle" font-size="8.6" font-weight="600" fill="#0E1E36">${tr ? 'B2/B3 Yürüyen Merdiven &amp; Asansör Arakatı' : 'B2/B3 Escalator &amp; Lift Mezzanine'}</text>
    <text x="231" y="172" text-anchor="middle" font-size="7.5" fill="#475569">${tr ? '12 yürüyen merdiven (3 kademe) · 4 asansör' : '12 escalators (3 flights) · 4 lifts'}</text>

    ${shaftConnector(164, 122, 144, 'esc')}
    ${shaftConnector(298, 122, 144, 'lift')}
    ${shaftConnector(164, 178, 224, 'esc')}
    ${shaftConnector(298, 178, 224, 'lift')}

    <!-- B4 NATM Cavern (-42m / +73m rail) -->
    <rect x="92" y="224" width="278" height="52" rx="14" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(104, 232, 'M2', '#04783B')}
    <text x="144" y="243" font-size="9.4" font-weight="700" fill="#0E1E36">${tr ? 'Vizyon NATM Peron · -42 m' : 'Vision NATM Platform · -42 m'}</text>
    <text x="231" y="260" text-anchor="middle" font-size="8" fill="#475569">${tr ? '+73 m ray (plato zirvesi) · 1 Ada · 2 Ray · PAKS' : '+73 m rail (plateau crest) · 1 Island · 2 Tracks · PSDs'}</text>

    <text x="230" y="302" text-anchor="middle" font-size="7.9" fill="#475569">${tr ? 'Konsept tasarım · Adapark gün ışığı avlusu + 3 kademeli yürüyen merdiven çekirdeği' : 'Conceptual design · Adapark daylight court + 3-flight escalator core'}</text>
  </svg>`;
}

function buildEsenlerBelediyeSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 310" width="460" height="310" role="img" aria-label="${tr ? 'Esenler Belediye aç-kapa istasyonu konsept kesiti' : 'Esenler Belediye cut-and-cover station concept cross-section'}">
    <rect x="0" y="0" width="460" height="60" fill="#F8FAFC"/>
    <rect x="0" y="60" width="460" height="250" fill="#EDF2F7"/>
    <line x1="0" y1="60" x2="460" y2="60" stroke="#64748B" stroke-width="2"/>
    ${conceptBadge(lang, 374, 8)}

    ${levelGuide(60, 'Z', '+70m')}
    ${levelGuide(102, 'B1', '')}
    ${levelGuide(164, 'B2', '')}
    ${levelGuide(244, 'B3', '-30m')}

    ${exitPortal(104, 60, tr ? 'Birlik / Atışalanı' : 'Birlik / Atışalanı')}
    ${exitPortal(226, 60, tr ? 'Esenler Bld. Meydan' : 'Esenler Civic Plaza')}
    ${exitPortal(346, 60, tr ? 'Turgut Reis' : 'Turgut Reis')}

    <!-- Twin Skylights -->
    <polygon points="154,60 172,60 178,84 148,84" fill="#FEF9C3" opacity="0.75"/>
    <polygon points="274,60 292,60 298,84 268,84" fill="#FEF9C3" opacity="0.75"/>

    <!-- Wide Diaphragm-Wall Cut-and-Cover Box -->
    <rect x="74" y="84" width="328" height="190" rx="6" fill="#F0FDF4" fill-opacity="0.55" stroke="#04783B" stroke-width="1.5" stroke-dasharray="5 3"/>

    <rect x="86" y="88" width="304" height="32" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.4" stroke-dasharray="4 2"/>
    <text x="238" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#0E1E36">${tr ? 'B1 Geniş Kent Meydanı Bilet Holü' : 'B1 Wide Civic Plaza Concourse'}</text>
    <text x="238" y="114" text-anchor="middle" font-size="7.6" fill="#475569">${tr ? '3 giriş · Çift gün ışığı kanopisi · 71k/km² Turgut Reis erişimi' : '3 exits · Twin daylight canopies · ~71k/km² Turgut Reis catchment'}</text>

    <rect x="98" y="146" width="280" height="32" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.3" stroke-dasharray="4 2"/>
    <text x="238" y="161" text-anchor="middle" font-size="8.6" font-weight="600" fill="#0E1E36">${tr ? 'B2 Dağıtım Arakatı' : 'B2 Distribution Mezzanine'}</text>
    <text x="238" y="172" text-anchor="middle" font-size="7.5" fill="#475569">${tr ? '16 yürüyen merdiven (8+8) · 4 asansör' : '16 escalators (8+8) · 4 lifts'}</text>

    ${shaftConnector(104, 60, 88, 'esc')}
    ${shaftConnector(226, 60, 88, 'esc')}
    ${shaftConnector(346, 60, 88, 'esc')}
    ${shaftConnector(154, 120, 146, 'esc')}
    ${shaftConnector(320, 120, 146, 'esc')}
    ${shaftConnector(154, 178, 214, 'esc')}
    ${shaftConnector(238, 178, 214, 'lift')}
    ${shaftConnector(320, 178, 214, 'esc')}

    <!-- B3 Cut-and-Cover Platform (-30m / +40m rail) -->
    <rect x="90" y="214" width="296" height="50" rx="10" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(102, 222, 'M2', '#04783B')}
    <text x="142" y="233" font-size="9.4" font-weight="700" fill="#0E1E36">${tr ? 'Vizyon Aç-Kapa Peron · -30 m' : 'Vision Cut-and-cover · -30 m'}</text>
    <text x="238" y="250" text-anchor="middle" font-size="8" fill="#475569">${tr ? '+40 m ray · Geniş 1 Ada Peronu · 2 Ray · PAKS' : '+40 m rail · Wide 1 Island Platform · 2 Tracks · PSDs'}</text>

    <text x="230" y="298" text-anchor="middle" font-size="7.9" fill="#475569">${tr ? 'Konsept tasarım · Yüksek yolcu yoğunluğuna göre ölçeklenmiş 3 katlı aç-kapa kutu' : 'Conceptual design · 3-level cut-and-cover box sized for ultra-dense catchment'}</text>
  </svg>`;
}

function buildBagcilarCiftlikSvg(lang) {
  const tr = lang === 'tr';
  return `<svg viewBox="0 0 460 300" width="460" height="300" role="img" aria-label="${tr ? 'Bağcılar Çiftlik vadi tabanı istasyonu konsept kesiti' : 'Bağcılar Çiftlik valley-floor station concept cross-section'}">
    <rect x="0" y="0" width="460" height="64" fill="#F8FAFC"/>
    <rect x="0" y="64" width="460" height="236" fill="#EDF2F7"/>
    <line x1="0" y1="64" x2="460" y2="64" stroke="#64748B" stroke-width="2"/>
    ${conceptBadge(lang, 374, 8)}

    ${levelGuide(64, 'Z', '+41m')}
    ${levelGuide(122, 'B1', '')}
    ${levelGuide(224, 'B2', '-25m')}

    <!-- Raised +0.9m Flood-Curb Entry Plazas -->
    <rect x="92" y="57" width="84" height="7" rx="1.5" fill="#0E1E36"/>
    <rect x="268" y="57" width="84" height="7" rx="1.5" fill="#0E1E36"/>
    ${exitPortal(134, 57, tr ? 'Çiftlik Meydanı' : 'Çiftlik Square')}
    ${exitPortal(310, 57, tr ? 'Kemalpaşa / Fatih' : 'Kemalpaşa / Fatih')}
    <text x="222" y="54" text-anchor="middle" font-size="7.4" font-weight="700" fill="#991B1B">${tr ? '+0,9 m sel eşiği &amp; ızgara' : '+0.9 m flood curb &amp; drain'}</text>

    <!-- Watertight Shallow Cut-and-Cover Box -->
    <rect x="78" y="88" width="318" height="176" rx="6" fill="#F0FDF4" fill-opacity="0.6" stroke="#04783B" stroke-width="1.6" stroke-dasharray="5 3"/>

    <!-- B1 Concourse -->
    <rect x="92" y="98" width="290" height="38" rx="4" fill="#FFFFFF" stroke="#04783B" stroke-width="1.5" stroke-dasharray="4 2"/>
    <text x="237" y="114" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0E1E36">${tr ? 'B1 Vadi Tabanı Bilet Holü &amp; Altgeçit' : 'B1 Valley-Floor Concourse &amp; Underpass'}</text>
    <text x="237" y="126" text-anchor="middle" font-size="7.6" fill="#475569">${tr ? '5 yoğun mahalleye hizmet (42k-60k/km²) · 12 YM, 4 As.' : 'Serves 5 dense neighborhoods (42k-60k/km²) · 12 esc., 4 lifts'}</text>

    ${shaftConnector(134, 64, 98, 'esc')}
    ${shaftConnector(310, 64, 98, 'esc')}
    ${shaftConnector(154, 136, 196, 'esc')}
    ${shaftConnector(237, 136, 196, 'lift')}
    ${shaftConnector(318, 136, 196, 'esc')}

    <!-- B2 Shallow Cut-and-Cover Platform (-25m / +16m rail) -->
    <rect x="92" y="196" width="290" height="54" rx="10" fill="#E8F5EE" stroke="#04783B" stroke-width="2.2" stroke-dasharray="5 3"/>
    ${linePill(104, 205, 'M2', '#04783B')}
    <text x="144" y="216" font-size="9.4" font-weight="700" fill="#0E1E36">${tr ? 'Vizyon Sığ Aç-Kapa · -25 m' : 'Vision Shallow Cut-and-cover · -25 m'}</text>
    <text x="237" y="233" text-anchor="middle" font-size="8" fill="#475569">${tr ? '+16 m ray · 1 Ada Peronu · 2 Ray · PAKS · Hızlı 2 katlı erişim' : '+16 m rail · 1 Island · 2 Tracks · PSDs · Fast 2-level access'}</text>

    <text x="230" y="288" text-anchor="middle" font-size="7.9" fill="#475569">${tr ? 'Konsept tasarım · Su geçirimsiz diyafram kutusu + yükseltilmiş yüzey akışı koruması' : 'Conceptual design · Watertight diaphragm box + raised surface-runoff protection'}</text>
  </svg>`;
}

export function buildStationStructureSvg(stationId, lang = 'tr') {
  switch (stationId) {
    case 'sanayi':
      return buildSanayiSvg(lang);
    case 'seyrantepe':
      return buildSeyrantepeSvg(lang);
    case 'atlas-vadi':
      return buildAtlasVadiSvg(lang);
    case 'hamidiye':
      return buildHamidiyeSvg(lang);
    case 'sular-idaresi':
      return buildSularIdaresiSvg(lang);
    case 'alibeykoy-otogar':
      return buildAlibeykoySvg(lang);
    case 'circir':
      return buildCircirSvg(lang);
    case 'vialand':
      return buildVialandSvg(lang);
    case 'gaziosmanpasa':
      return buildGaziosmanpasaSvg(lang);
    case 'bosna-cukurcesme':
      return buildBosnaSvg(lang);
    case 'adapark':
      return buildAdaparkSvg(lang);
    case 'esenler-belediye':
      return buildEsenlerBelediyeSvg(lang);
    case 'bagcilar-ciftlik':
      return buildBagcilarCiftlikSvg(lang);
    case 'kirazli':
      return buildKirazliSvg(lang);
    default:
      return '';
  }
}
