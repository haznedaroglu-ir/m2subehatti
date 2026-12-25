export const UI_TEXT = {
  tr: {
    pageTitle: 'M2 Sanayi Mahallesi - Çırçır | Metro İstanbul Proje Haritası',
    skipToStrip: 'Hat şemasına atla',
    lineTitle: 'Sanayi Mahallesi - Çırçır',
    projectBadge: 'Proje',
    routeSummary: (count, totalKm, extKm) =>
      `${count} istasyon · ${totalKm} km toplam · ${extKm} km yeni uzatma`,
    fitRoute: 'Hattı Ortala',
    viaductFocus: 'Cendere Viyadüğü',
    loadingMap: 'Harita katmanları ve istasyon geometrisi yükleniyor...',
    tileError: 'Harita altlık karoları yüklenemedi. Farklı bir altlık deneyebilirsiniz.',
    switchLightBasemap: 'Sade Altlığa Geç',
    layersTitle: 'Altlık ve Katmanlar',
    basemapLegend: 'Harita Altlığı',
    basemapOsm: 'OSM',
    basemapLight: 'Sade',
    basemapSat: 'Uydu',
    toggleContext: 'Aktarma hatları (M2, M7, T5, F3)',
    toggleViaduct: 'Cendere viyadük ve portallar',
    toggleLabels: 'İstasyon etiketleri',
    legendM2: 'M2 Sanayi - Çırçır (Yeraltı)',
    legendViaduct: 'Cendere Metro Viyadüğü (553 m)',
    legendPortal: 'Tünel portalı',
    legendExisting: 'Mevcut raylı sistem',
    tabStation: 'İstasyon',
    tabViaduct: 'Cendere Profili',
    openInspector: 'Hat Bilgisi',
    stripDirection: 'Şube Hattı',
    langSwitch: 'EN',
    overviewIntro:
      'Haritadan veya alttaki hat şemasından bir istasyon seçerek mühendislik yapısı, gerçek mesafe ve aktarma bilgilerini inceleyin.',
    factTotal: 'Toplam şube uzunluğu',
    factExtension: 'Yeni uzatma (Seyrantepe - Çırçır)',
    factViaduct: 'Cendere metro viyadüğü',
    factStations: 'İstasyon sayısı',
    factStationsVal: '7 (2 mevcut, 5 yeni)',
    viaductBoxTitle: 'Cendere Metro Viyadüğü',
    viaductBoxDesc:
      'Seyrantepe çıkışı sonrası Cendere Vadisi ve Kağıthane Deresi üzerinden geçen bağımsız metro viyadüğü (Hasdal O-2 viyadüğünden ayrıdır). Atlas Üniversitesi-Vadi istasyonu viyadük üzerinde yer alır.',
    viaductBoxBtn: 'Viyadüğe Yakınlaş ve Profili Aç',
    stationTypeViaduct: 'Viyadük İstasyonu',
    stationTypeUnderground: 'Yeraltı İstasyonu',
    statusExisting: 'Mevcut',
    statusProject: 'Proje Uzatması',
    metricPrevDist: 'Önceki istasyondan',
    metricCumDist: 'Sanayi çıkışından',
    metricGroundElev: 'Zemin kotu (DEM)',
    metricStructure: 'Yapı tipi',
    metricStart: 'Başlangıç',
    transfersHeading: 'Aktarma Bağlantıları',
    noTransfers: 'Doğrudan raylı sistem aktarması yok',
    coordsHeading: 'İstasyon Konumu (WGS84)',
    copyCoords: 'Kopyala',
    copiedCoords: 'Kopyalandı',
    prevStation: 'Önceki',
    nextStation: 'Sonraki',
    viaductChip: 'Viyadük',
    existingChip: 'Mevcut',
    profileTitle: 'Cendere Vadisi Boykesit Profili',
    profileSubtitle: 'Seyrantepe - Atlas Üniversitesi-Vadi - Hamidiye (2,46 km)',
    profileSource:
      'Zemin yükseklikleri Open-Meteo Copernicus DEM verisinden alınmıştır. Ray kotu Cendere tabanından (~9 m) yaklaşık 27 m yüksekte viyadük ile geçişi gösterir.',
    profileGround: 'Doğal zemin kotu',
    profileTunnel: 'Tünel güzergahı',
    profileViaduct: 'Cendere metro viyadüğü',
    profileZoomBtn: 'Haritada Viyadüğü Göster',
    portalEastLabel: 'Doğu Tünel Portalı',
    portalWestLabel: 'Batı Tünel Portalı',
    viaductMapBadge: 'Cendere Metro Viyadüğü · 553 m',
    exportingPng: 'PNG harita dışa aktarılıyor...',
    exportedPng: 'PNG indirildi.',
    exportedSvg: 'Vektörel SVG harita indirildi.',
    exportPngFallback: 'PNG indirildi (altlık CORS sınırı nedeniyle vektör taban kullanıldı).',
    closePanel: 'Paneli kapat',
    expandControls: 'Katman panelini aç/kapat'
  },
  en: {
    pageTitle: 'M2 Sanayi Mahallesi - Çırçır | Metro İstanbul Project Map',
    skipToStrip: 'Skip to line strip diagram',
    lineTitle: 'Sanayi Mahallesi - Çırçır',
    projectBadge: 'Project',
    routeSummary: (count, totalKm, extKm) =>
      `${count} stations · ${totalKm} km total · ${extKm} km new extension`,
    fitRoute: 'Fit Route',
    viaductFocus: 'Cendere Viaduct',
    loadingMap: 'Loading map tiles and rail geometry...',
    tileError: 'Map tiles could not load. You can switch to the clean basemap.',
    switchLightBasemap: 'Switch to Clean Map',
    layersTitle: 'Basemap & Layers',
    basemapLegend: 'Map Basemap',
    basemapOsm: 'OSM',
    basemapLight: 'Clean',
    basemapSat: 'Satellite',
    toggleContext: 'Transfer lines (M2, M7, T5, F3)',
    toggleViaduct: 'Cendere viaduct & portals',
    toggleLabels: 'Station labels',
    legendM2: 'M2 Sanayi - Çırçır (Underground)',
    legendViaduct: 'Cendere Metro Viaduct (553 m)',
    legendPortal: 'Tunnel portal',
    legendExisting: 'Existing rail network',
    tabStation: 'Station',
    tabViaduct: 'Cendere Profile',
    openInspector: 'Line Info',
    stripDirection: 'Branch Line',
    langSwitch: 'TR',
    overviewIntro:
      'Select any station on the map or bottom line diagram to inspect structure type, measured track distances, coordinates, and rail transfers.',
    factTotal: 'Total branch length',
    factExtension: 'New extension (Seyrantepe - Çırçır)',
    factViaduct: 'Cendere metro viaduct',
    factStations: 'Station count',
    factStationsVal: '7 (2 existing, 5 new)',
    viaductBoxTitle: 'Cendere Metro Viaduct',
    viaductBoxDesc:
      'Dedicated metro viaduct crossing Cendere Valley and Kağıthane Stream west of Seyrantepe (separate from the Hasdal O-2 highway viaduct). Atlas Üniversitesi-Vadi sits directly on the viaduct deck.',
    viaductBoxBtn: 'Zoom to Viaduct & Open Profile',
    stationTypeViaduct: 'Viaduct Station',
    stationTypeUnderground: 'Underground Station',
    statusExisting: 'Existing',
    statusProject: 'Project Extension',
    metricPrevDist: 'From previous',
    metricCumDist: 'From Sanayi',
    metricGroundElev: 'Ground elev. (DEM)',
    metricStructure: 'Structure',
    metricStart: 'Origin',
    transfersHeading: 'Rail Transfers',
    noTransfers: 'No direct rail transfer',
    coordsHeading: 'Station Coordinates (WGS84)',
    copyCoords: 'Copy',
    copiedCoords: 'Copied',
    prevStation: 'Previous',
    nextStation: 'Next',
    viaductChip: 'Viaduct',
    existingChip: 'Existing',
    profileTitle: 'Cendere Valley Longitudinal Profile',
    profileSubtitle: 'Seyrantepe - Atlas Üniversitesi-Vadi - Hamidiye (2.46 km)',
    profileSource:
      'Ground elevation sampled from Open-Meteo Copernicus DEM. Track deck crosses the 9 m valley floor at ~27 m clearance on a dedicated metro viaduct.',
    profileGround: 'Natural terrain',
    profileTunnel: 'Underground tunnel',
    profileViaduct: 'Cendere metro viaduct',
    profileZoomBtn: 'Focus Viaduct on Map',
    portalEastLabel: 'East Tunnel Portal',
    portalWestLabel: 'West Tunnel Portal',
    viaductMapBadge: 'Cendere Metro Viaduct · 553 m',
    exportingPng: 'Rendering PNG map export...',
    exportedPng: 'PNG exported.',
    exportedSvg: 'Vector SVG map exported.',
    exportPngFallback: 'PNG exported (vector map fallback due to tile CORS).',
    closePanel: 'Close panel',
    expandControls: 'Toggle layer panel'
  }
};

export const BRANCH_STATIONS = [
  {
    id: 'sanayi',
    seq: '01',
    name: 'Sanayi Mahallesi',
    lat: 41.094214,
    lon: 29.005175,
    groundElevM: 124,
    structure: 'underground',
    status: 'existing',
    labelDir: 'bottom',
    district: { tr: 'Kağıthane / Sarıyer', en: 'Kağıthane / Sarıyer' },
    transfers: [
      { line: 'M2', label: { tr: 'M2 Yenikapı - Hacıosman Ana Hat', en: 'M2 Yenikapı - Hacıosman Main Line' } }
    ],
    note: {
      tr: 'M2 ana hattından Seyrantepe - Çırçır şube hattına aktarma yapılan mevcut üç peronlu istasyon.',
      en: 'Existing three-platform interchange station branching off the M2 main line toward Seyrantepe and Çırçır.'
    }
  },
  {
    id: 'seyrantepe',
    seq: '02',
    name: 'Seyrantepe',
    lat: 41.101190,
    lon: 28.995726,
    groundElevM: 87,
    structure: 'underground',
    status: 'existing',
    labelDir: 'right',
    district: { tr: 'Sarıyer · Huzur / Seyrantepe', en: 'Sarıyer · Huzur / Seyrantepe' },
    transfers: [
      { line: 'F3', label: { tr: 'F3 Seyrantepe - Vadistanbul Füniküleri', en: 'F3 Seyrantepe - Vadistanbul Funicular' } }
    ],
    note: {
      tr: 'Mevcut şube hattının son durağı ve bakım deposu bağlantısı. Yeni uzatma batı kuyruk tünelinden Cendere Vadisi yönüne devam eder.',
      en: 'Current terminus of the M2 branch and depot junction. The extension continues west from the existing tail tracks toward Cendere Valley.'
    }
  },
  {
    id: 'atlas-vadi',
    seq: '03',
    name: 'Atlas Üniversitesi-Vadi',
    lat: 41.09988522587567,
    lon: 28.97832228347902,
    groundElevM: 19,
    structure: 'viaduct',
    status: 'project',
    labelDir: 'top',
    district: { tr: 'Kağıthane · Hamidiye / Cendere Vadisi', en: 'Kağıthane · Hamidiye / Cendere Valley' },
    transfers: [],
    note: {
      tr: 'Cendere Vadisi üzerindeki yeni metro viyadüğü üzerinde konumlanan yüksek istasyon (Hasdal O-2 otoyol viyadüğünden bağımsızdır). Atlas Üniversitesi Vadi Kampüsü ve Cendere Caddesi aksına hizmet verir.',
      en: 'Elevated station built directly on the new Cendere metro viaduct (independent of the Hasdal O-2 highway viaduct), serving Atlas University Vadi Campus and the Cendere Caddesi corridor.'
    }
  },
  {
    id: 'hamidiye',
    seq: '04',
    name: 'Hamidiye',
    lat: 41.093925372361745,
    lon: 28.969569795516282,
    groundElevM: 109,
    structure: 'underground',
    status: 'project',
    labelDir: 'right',
    district: { tr: 'Kağıthane · Hamidiye Mahallesi', en: 'Kağıthane · Hamidiye' },
    transfers: [],
    note: {
      tr: 'Batı tünel portalından sonra Hamidiye sırtlarına tırmanan yeraltı istasyonu.',
      en: 'Underground station situated along the Hamidiye ridge west of the Cendere tunnel portal.'
    }
  },
  {
    id: 'sular-idaresi',
    seq: '05',
    name: 'Sular İdaresi-Osmanpaşa',
    lat: 41.08612628090329,
    lon: 28.967899650181582,
    groundElevM: 86,
    structure: 'underground',
    status: 'project',
    labelDir: 'bottom',
    district: { tr: 'Kağıthane · Merkez / Nurtepe Kuzeyi', en: 'Kağıthane · Merkez / North Nurtepe' },
    transfers: [],
    note: {
      tr: 'Hamidiye güneyinde yer alan yeraltı ara istasyonu. Hattın batıya, Alibeyköy aksına dönüş noktasını oluşturur.',
      en: 'Underground intermediate station south of Hamidiye, marking the corridor turn westward toward Alibeyköy.'
    }
  },
  {
    id: 'alibeykoy-otogar',
    seq: '06',
    name: 'Alibeyköy Cep Otogarı',
    lat: 41.08877332475123,
    lon: 28.945703092016895,
    groundElevM: 15,
    structure: 'underground',
    status: 'project',
    labelDir: 'top',
    district: { tr: 'Eyüpsultan · Alibeyköy', en: 'Eyüpsultan · Alibeyköy' },
    transfers: [
      { line: 'T5', label: { tr: 'T5 Eminönü - Alibeyköy Cep Otogarı Tramvayı', en: 'T5 Eminönü - Alibeyköy Bus Terminal Tram' } }
    ],
    note: {
      tr: 'Alibeyköy Cep Otogarı ve T5 tramvay son durağı ile entegre yeraltı aktarma istasyonu.',
      en: 'Underground interchange station integrated with the Alibeyköy Bus Terminal and the T5 tramway northern terminus.'
    }
  },
  {
    id: 'circir',
    seq: '07',
    name: 'Çırçır',
    lat: 41.08008493249673,
    lon: 28.935250412587543,
    groundElevM: 84,
    structure: 'underground',
    status: 'project',
    labelDir: 'bottom',
    district: { tr: 'Eyüpsultan · Çırçır Mahallesi', en: 'Eyüpsultan · Çırçır' },
    transfers: [
      { line: 'M7', label: { tr: 'M7 Yıldız - Mahmutbey Metro Hattı', en: 'M7 Yıldız - Mahmutbey Metro Line' } }
    ],
    note: {
      tr: 'M2 şube uzatmasının batı son durağı. M7 Yıldız - Mahmutbey metro hattı ile doğrudan yeraltı aktarması sağlar.',
      en: 'Western terminus of the M2 branch extension, providing direct underground interchange with the M7 Yıldız - Mahmutbey metro line.'
    }
  }
];

export const CONTEXT_STATIONS = [
  // M2 Main Trunk nearby
  { name: 'Atatürk Oto Sanayi', line: 'M2', lat: 41.118050, lon: 29.024176 },
  { name: 'İTÜ-Ayazağa', line: 'M2', lat: 41.108072, lon: 29.020969 },
  { name: '4. Levent', line: 'M2', lat: 41.086111, lon: 29.007165 },
  { name: 'Levent', line: 'M2', lat: 41.076893, lon: 29.013791 },
  // F3
  { name: 'Vadistanbul', line: 'F3', lat: 41.107556, lon: 28.988431 },
  // M7 nearby
  { name: 'Çağlayan', line: 'M7', lat: 41.070707, lon: 28.980513 },
  { name: 'Kağıthane', line: 'M7', lat: 41.079654, lon: 28.973120 },
  { name: 'Nurtepe', line: 'M7', lat: 41.079859, lon: 28.963476 },
  { name: 'Alibeyköy', line: 'M7', lat: 41.079141, lon: 28.949577 },
  { name: 'Veysel Karani-Akşemsettin', line: 'M7', lat: 41.079581, lon: 28.928129 },
  { name: 'Yeşilpınar', line: 'M7', lat: 41.082290, lon: 28.918289 },
  // T5 nearby
  { name: 'Alibeyköy Metro', line: 'T5', lat: 41.078428, lon: 28.949436 },
  { name: 'Alibeyköy Merkez', line: 'T5', lat: 41.073691, lon: 28.946000 },
  { name: 'Üniversite', line: 'T5', lat: 41.069902, lon: 28.942876 }
];
