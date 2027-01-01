/* Station Exit Coordinates, Destinations, Line Badges & Special Signage Notices (14 / 14)
 * Coordinates for all 9 newly designed / proposed stations are exact user-provided WGS84 points.
 * Existing metro stations (Sanayi Mahallesi, Seyrantepe, Çırçır, Kirazlı) share their existing
 * metro entrances; Alibeyköy Cep Otogarı links T5 via the flood-safe +15 m east-hill skybridge.
 */

export const STATION_EXITS = {
  sanayi: [
    {
      num: 1,
      lat: 41.09195,
      lon: 29.00695,
      places: ['Kuzey (Büyükdere Caddesi)', 'Huzur Mahallesi'],
      badges: ['M2'],
      note: null
    },
    {
      num: 2,
      lat: 41.09020,
      lon: 29.00665,
      places: ['Güney (Sanayi Mahallesi)', 'Büyükdere Caddesi'],
      badges: [],
      note: { tr: 'Gece Metrosu açık girişi', en: 'Night Metro open entrance' }
    }
  ],
  seyrantepe: [
    {
      num: 1,
      lat: 41.10110,
      lon: 28.99490,
      places: ['Polis Lojmanları', 'Seyrantepe Mahallesi'],
      badges: [],
      note: null
    },
    {
      num: 2,
      lat: 41.10185,
      lon: 28.99410,
      places: ['Seyrantepe', 'İbrahim Karaoğlanoğlu Caddesi'],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.10325,
      lon: 28.99175,
      places: ['Ali Sami Yen Spor Kompleksi'],
      badges: ['F3'],
      kind: 'b5-underpass',
      note: { tr: 'B5 altgeçit tüneli (O-2 altı)', en: 'B5 underpass tunnel (under O-2)' }
    }
  ],
  'atlas-vadi': [
    {
      num: 1,
      lat: 41.09982134211788,
      lon: 28.977433267689268,
      places: [
        'Atlas Üniversitesi',
        'Kağıthane Millet Bahçesi',
        'Akşemsettin Parkı',
        'Anadolu Caddesi'
      ],
      badges: [],
      university: true,
      kind: 'viaduct-west',
      note: { tr: 'Güneybatı yaya bağlantısı ve asansör kulesi', en: 'Southwest pedestrian link and lift core' }
    },
    {
      num: 2,
      lat: 41.10100390752376,
      lon: 28.97814440254596,
      places: [
        'İstinye Üniversitesi',
        'Selçuklu Caddesi'
      ],
      badges: [],
      university: true,
      kind: 'viaduct-north',
      note: { tr: 'Kuzey yaya bağlantısı ve asansör kulesi', en: 'North pedestrian link and lift core' }
    }
  ],
  hamidiye: [
    {
      num: 1,
      lat: 41.09392390049202,
      lon: 28.969616366822688,
      places: ['Girne Caddesi'],
      badges: [],
      note: null
    },
    {
      num: 2,
      lat: 41.094464585123426,
      lon: 28.97037293800533,
      places: ['Haliç Caddesi', 'Hamidiye Spor Merkezi'],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.09222678164599,
      lon: 28.969834009304222,
      places: ['Ferman Caddesi', 'Hz. Ebubekir Camii'],
      badges: [],
      kind: 'elevation-diff',
      note: { tr: 'Kot farkı yaya galerisi', en: 'Elevation-difference pedestrian gallery' }
    }
  ],
  'sular-idaresi': [
    {
      num: 1,
      lat: 41.08591190609297,
      lon: 28.966854188250835,
      places: ['Osmanpaşa Caddesi', 'AKOM'],
      badges: [],
      note: null
    },
    {
      num: 2,
      lat: 41.08575858412645,
      lon: 28.968396868848632,
      places: ['Sular İdaresi'],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.08581607322499,
      lon: 28.964315568317147,
      places: ['İSKİ'],
      badges: [],
      note: null
    }
  ],
  'alibeykoy-otogar': [
    {
      num: 1,
      lat: 41.08884,
      lon: 28.94520,
      places: ['Alibeyköy Cep Otogarı'],
      badges: ['T5'],
      kind: 'skybridge',
      note: { tr: '+15 m pasif yaya üst geçidi', en: '+15 m passive flood-safe skybridge' }
    },
    {
      num: 2,
      lat: 41.08862,
      lon: 28.94635,
      places: ['Atatürk Caddesi', 'Doğu Yamacı (+15 m)'],
      badges: [],
      note: { tr: 'Taşkın kotu üstü ana giriş', en: 'Flood-safe main hill entry' }
    }
  ],
  circir: [
    {
      num: 1,
      lat: 41.08045,
      lon: 28.93558,
      places: ['Tevfik Aydeniz Kapalı Spor Salonu'],
      badges: ['M7'],
      note: { tr: 'M7 ile ortak B1 bilet holü', en: 'Shared B1 concourse with M7' }
    },
    {
      num: 2,
      lat: 41.08012,
      lon: 28.93472,
      places: ['Alibeyköy İtfaiye Müdürlüğü'],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.07965,
      lon: 28.93530,
      places: ['Atatürk Bulvarı'],
      badges: [],
      note: null
    }
  ],
  vialand: [
    {
      num: 1,
      lat: 41.073430761403316,
      lon: 28.92199156773212,
      places: ['Vialand AVM'],
      badges: [],
      kind: 'indoor-avm',
      hoursNotice: {
        tr: '10:00 - 22:00 saatleri arasında açıktır',
        en: 'Open 10:00 - 22:00'
      },
      note: { tr: 'AVM içi doğrudan giriş', en: 'Direct indoor mall entrance' }
    },
    {
      num: 2,
      lat: 41.07246408640104,
      lon: 28.92068133181011,
      places: ['Toplu Konutlar', 'Manzara Sokak'],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.07183311781625,
      lon: 28.919103385792152,
      places: ['Leyle-i Kadir Camii'],
      badges: [],
      note: null
    },
    {
      num: 4,
      lat: 41.068654307100445,
      lon: 28.917419345236887,
      places: [
        'Gaziosmanpaşa Caddesi',
        'Eyüpsultan Şehit Furkan Doğan AİHL',
        'Eyüp Palas Sitesi'
      ],
      badges: [],
      kind: 'below-valley',
      note: { tr: 'Vadi tabanı alt giriş galerisi (+1 m taşkın eşiği)', en: 'Valley-floor lower adit entrance (+1 m flood curb)' }
    }
  ],
  gaziosmanpasa: [
    {
      num: 1,
      lat: 41.05847360795731,
      lon: 28.91389349480131,
      places: ['Gaziosmanpaşa Meydan', 'Laleli Caddesi'],
      badges: [],
      note: null
    },
    {
      num: 2,
      lat: 41.05774726161329,
      lon: 28.9139636883333,
      places: [
        'Gaziosmanpaşa Belediyesi',
        'Kültür Merkezi',
        'Eyüp Caddesi',
        'İETT Peronları'
      ],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.05835597945827,
      lon: 28.911565279563984,
      places: ['T.C. Gaziosmanpaşa İlçe Nüfus Müdürlüğü'],
      badges: [],
      note: null
    },
    {
      num: 4,
      lat: 41.05673489371101,
      lon: 28.91178567901232,
      places: ['Salihpaşa Caddesi'],
      badges: [],
      note: null
    }
  ],
  'bosna-cukurcesme': [
    {
      num: 1,
      lat: 41.061272040373154,
      lon: 28.90265621677792,
      places: ['Eski Edirne Asfaltı', '1.Sk'],
      badges: [],
      note: null
    },
    {
      num: 2,
      lat: 41.06180634022978,
      lon: 28.902285155374255,
      places: [],
      badges: ['T4'],
      badgeOnly: true,
      note: { tr: 'T4 orta refüj tramvay aktarması', en: 'T4 median tram transfer' }
    },
    {
      num: 3,
      lat: 41.06073979410459,
      lon: 28.90038812038387,
      places: ['Şehit Kamil Balkan'],
      badges: [],
      note: null
    }
  ],
  adapark: [
    {
      num: 1,
      lat: 41.0617143787867,
      lon: 28.883768725902346,
      places: ['15 Temmuz Mahallesi'],
      badges: [],
      note: null
    },
    {
      num: 2,
      lat: 41.0617867603545,
      lon: 28.87787753691152,
      places: ['Esenler İlçe AFAD Merkezi', 'Şehitler Parkı'],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.062910670035855,
      lon: 28.885844479445186,
      places: ['Adapark'],
      badges: [],
      hoursNotice: {
        tr: '23:00 - 09:00 saatleri arasında kapalıdır',
        en: 'Closed 23:00 - 09:00'
      },
      note: { tr: '23:00 - 09:00 saatleri arasında kapalıdır', en: 'Closed 23:00 - 09:00' }
    },
    {
      num: 4,
      lat: 41.06424126484553,
      lon: 28.887834746743994,
      places: ['İBB Bayrampaşa Stadyumu', 'Şehit Kamil Balkan Caddesi'],
      badges: [],
      note: null
    }
  ],
  'esenler-belediye': [
    {
      num: 1,
      lat: 41.05379811471129,
      lon: 28.86650747413782,
      places: ['T.C. Esenler Belediyesi', 'Mehmet Akif İnan Caddesi'],
      badges: [],
      note: null
    },
    {
      num: 2,
      lat: 41.05522367328685,
      lon: 28.86349066863772,
      places: ['Cengiz Topel Caddesi', 'Fidan Demircioğlu Ortaokulu'],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.05263265828759,
      lon: 28.86572105907688,
      places: ['Evlendirme Dairesi', 'Köyiçi Caddesi', 'Mehmet Akif Ersoy Caddesi'],
      badges: [],
      note: null
    },
    {
      num: 4,
      lat: 41.05131913271391,
      lon: 28.86497530178484,
      places: ['Çinçindere Caddesi'],
      badges: [],
      note: null
    }
  ],
  'bagcilar-ciftlik': [
    {
      num: 1,
      lat: 41.0448296061157,
      lon: 28.84885529901432,
      places: [
        'Mehmet Akif Bulvarı',
        'Dökümcüler Millet Bahçesi',
        'Osmangazi Anadolu Lisesi'
      ],
      badges: [],
      kind: 'flood-curb',
      note: { tr: '+0,9 m yükseltilmiş taşkın eşiği', en: '+0.9 m raised flood curb' }
    },
    {
      num: 2,
      lat: 41.0436540230429,
      lon: 28.849195994685125,
      places: ['Birlik Caddesi'],
      badges: [],
      kind: 'flood-curb',
      note: { tr: '+0,9 m yükseltilmiş taşkın eşiği', en: '+0.9 m raised flood curb' }
    },
    {
      num: 3,
      lat: 41.042304802597094,
      lon: 28.853307174561643,
      places: ['Fatih Caddesi', 'Bağcılar GSİM'],
      badges: [],
      kind: 'flood-curb',
      note: { tr: '+0,9 m yükseltilmiş taşkın eşiği', en: '+0.9 m raised flood curb' }
    }
  ],
  kirazli: [
    {
      num: 1,
      lat: 41.03275,
      lon: 28.84210,
      places: ['Engelliler Sarayı'],
      badges: ['M1B'],
      note: { tr: 'Gece Metrosu açık girişi', en: 'Night Metro open entrance' }
    },
    {
      num: 2,
      lat: 41.03295,
      lon: 28.84145,
      places: ['Kirazlı Mahallesi'],
      badges: [],
      note: null
    },
    {
      num: 3,
      lat: 41.03355,
      lon: 28.84270,
      places: ['Ahmet Yesevi Caddesi'],
      badges: ['M3'],
      note: { tr: 'M2 girişi M3 ile aynı B2 katında', en: 'M2 entrance on same B2 floor as M3' }
    },
    {
      num: 4,
      lat: 41.03385,
      lon: 28.84345,
      places: ['Mevlana Caddesi', 'Mevlana Parkı'],
      badges: [],
      note: { tr: 'Gece Metrosu açık girişi', en: 'Night Metro open entrance' }
    },
    {
      num: 5,
      lat: 41.03335,
      lon: 28.84390,
      places: ['Kazım Karabekir Mahallesi'],
      badges: [],
      note: null
    }
  ]
};
