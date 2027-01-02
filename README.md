# M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vizyon, M15) Haritası

**Türkçe** | [English](README.en.md) | [İstasyon Yapıları (14 / 14)](istasyonyapilari/istasyon-yapilari-tr.md)

## DURUM: İSTASYON YAPILARI, 3D HARİTA VE ÇIKIŞ TABELALARI TAMAMLANDI (3/3 · 14/14)

![M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vizyon) 14 istasyonlu hat şeması](assets/hat-semasi-tr.svg)

İstanbul M2 şube hattının (Sanayi Mahallesi - Seyrantepe) Çırçır'a uzatılmasına yönelik İBB projesini ve Çırçır'dan Kirazlı'ya uzanan kişisel vizyon etabını OpenStreetMap üzerinde gösteren etkileşimli web haritası.

Harita, Metro İstanbul'un hat renklerini ve araç içi hat şeması düzenini temel alır. Gerçek istasyon koordinatları, OpenStreetMap raylı sistem geometrileri ve Copernicus / EU-DEM zemin yükseklikleriyle hazırlanmıştır.

## Neden?

Açıklayayım birkaç sebeple;

**1) GOP:** Gaziosmanpaşa Meydan, 400 binden fazla insanın yaşadığı Gaziosmanpaşa ilçesi için paha biçilemez bir merkez, ayrıca gayet büyük bir İETT peronu. Bu yüzden, buraya sağlanacak herhangi bir raylı sistem (hele M2 gibi bir metro hattına bağlantı sağlayan) bu kişilerin ulaşım sorununu büyük oranda çözecektir.

**2) Vadistanbul:** (Her ne kadar yanlış yapılmış olsa da) Vadistanbul hem ofislerin hem de konutların hallice bulunduğu bir yer. Çift yönlü insan trafiği fazla olduğundan bu bölgenin kırık dökük 2013 Temsalar ve F3 hattıyla yetinmesi imkansız. (ve bunu görüyoruz) Bu yüzden hem [İBB'nin projesi olan İTÜ-Kağıthane Metro hattının](https://www.metro.istanbul/Hatlarimiz/ProjeHalindekiHatlar?projeInsaat=1&q=18) hem de bu projenin eklenmesiyle bu bölgenin ulaşım problemlerini büyük oranda rahatlacaktır.

**3) Bu hattın geçtiği yerlerin nüfus yoğunluğu:** Bu vizyondaki bazı istasyonların bulundukları mahallelerin nüfus yoğunluklarını tablolaştıracak olursam;

| İstasyon | Hizmet edilen mahalleler | Sırasıyla km² yoğunlukları (yaklaşık) |
|---|---|---|
| Sular İdaresi-Osmanpaşa | Kağıthane ilçesi: Merkez ve Nurtepe | 15630*, 33951 |
| Gaziosmanpaşa | Gaziosmanpaşa ilçesi: Merkez, Sarıgöl, Şemsipaşa, Yenidoğan / Eyüpsultan ilçesi: Rami Yeni | 35625, 41569, 69425, 23796, 28999 |
| Esenler Belediye | Esenler ilçesi: Birlik, Atışalanı, Tuna, Turgut Reis | 42128, 53027, 42803, 71128 (😮) |
| Bağcılar Çiftlik | Bağcılar ilçesi: Kemalpaşa, Fevzi Çakmak, Sancaktepe, Yavuz Selim, Fatih | 54725, 44604, 47804, 41932, 59628 |

_* Kağıthane Merkez Mahallesinin sınırı nedense yaklaşık 2-3km² kadar hiç nüfusu olmayan bir parça barındırır. Yaşanılan alanın nüfus yoğunluğu 30000'e daha yakındır._
_Kaynak: Endeksa_

Bu tablodan anlaşılabileceği gibi, nüfus yoğunluğu böyle astronomik olan yerlerin herhangi bir raylı sistemden mahrum bırakılması kentsel suça çok yakın bir olgudur.

## Hat yapısı

Koridor toplam 18,92 km uzunluğunda ve 14 istasyonludur. İki bölüm haritada ve yükseklik grafiğinde birbirinden açıkça ayrılır:

- Sanayi Mahallesi - Çırçır (8,20 km, kesintisiz yeşil): Mevcut 1,46 km Sanayi Mahallesi - Seyrantepe şubesinin devamında yer alan 6,75 km uzunluğundaki İBB proje uzatması.
- Çırçır - Kirazlı (10,72 km, kesikli yeşil): İBB'nin mevcut planlarında yer almayan, kişisel öneri niteliğindeki Vizyon Uzatması. Haritada kesikli, yükseklik grafiğinde noktalı çizgiyle gösterilir.

Mevcut ağ bağlamı için M1B, M2 ana hattı, M3, M7 (Mecidiyeköy - Mahmutbey), T4, T5 ve F3 hatları OpenStreetMap verisinden aktarılarak alt katmana eklenmiştir.

## İstasyonlar ve düşey kotlar

| Sıra | İstasyon | Etap | Yapı | Zemin kotu (DEM) | Ray kotu | Derinlik / Yükseklik | Aktarma |
|---|---|---|---|---:|---:|---:|---|
| 01 | Sanayi Mahallesi | Mevcut | Yeraltı | 124 m | +96 m | -28 m | M2 |
| 02 | Seyrantepe | Mevcut | Yeraltı | 87 m | +60 m | -27 m | F3 |
| 03 | Atlas Üniversitesi-Vadi* | İBB Proje* | Viyadük | 10 m | +28 m | +18 m | - |
| 04 | Hamidiye | İBB Proje | Yeraltı | 109 m | +58 m | -51 m | - |
| 05 | Sular İdaresi-Osmanpaşa** | İBB Proje** | Yeraltı | 86 m | +32 m | -54 m | - |
| 06 | Alibeyköy Cep Otogarı | İBB Proje | Yeraltı*** | 15 m | -14 m | -29 m | T5 |
| 07 | Çırçır | İBB Proje | Yeraltı | 84 m | +22 m | -62 m | M7 |
| 08 | Vialand | Vizyon | Yeraltı | 85 m | +14 m | -71 m | - |
| 09 | Gaziosmanpaşa | Vizyon | Yeraltı | 119 m | +50 m | -69 m | - |
| 10 | Bosna Çukurçeşme | Vizyon | Yeraltı | 115 m | +72 m | -43 m | T4 |
| 11 | 15 Temmuz Mahallesi - Adapark | Vizyon | Yeraltı | 115 m | +73 m | -42 m | - |
| 12 | Esenler Belediye | Vizyon | Yeraltı | 70 m | +40 m | -30 m | - |
| 13 | Bağcılar Çiftlik | Vizyon | Yeraltı | 41 m | +16 m | -25 m | - |
| 14 | Kirazlı | Vizyon | Yeraltı | 40 m | +13 m | -27 m | M1B, M3 |

_* Atlas Üniversitesi-Vadi istasyonu, İBB projesinde bir istasyon değildi. Çünkü proje 2017 tarihli ve Atlas Üniversitesi 2018'de kuruldu. Günümüzün arzı doğrultusunda bu projede istasyon haline getirildi. (O kısmın viyadük oluşu zaten ÇED raporunda var.) Yerinde yapılan saha incelemesi sonucunda tünel Seyrantepe'den hafif bir dönüşle doğrudan İstanbul Çevre Yolu (O-2) altından ilerler; `41.100605, 28.980860` noktasında yüzeye çıkarak iki O-2 otoyol köprüsü arasında ve onların hafifçe altında (`+28 m` ray kotu) sıkışık `315 m` uzunluğunda bir metro viyadüğüne geçer ve `41.100348, 28.977115` noktasında yeniden yeraltına iner. Peron bu iki portalın tam ortasındadır (`41.100476, 28.978987`). Alttaki yollar (Cendere Cd. / Selçuklu Cd.) ve Kağıthane Deresi nedeniyle viyadük ayakları standart orta kolon yerine **çapraz portal ayak (straddle bent)** formunda, dış ayakları yolun ve derenin iki yanına oturacak şekilde tasarlanmalıdır._

_** Sular İdaresi-Osmanpaşa istasyonu, ÇED raporunda bulunan "İski Arıtma" isimli istasyonunun nüfus yoğunluğuna göre revize edilmiş halidir. (Nedense) ÇED raporunda geçmeyip İBB'nin bu hatla ilgili proje sitesinde geçen Çobançeşme istasyonu aynı sebeple Sular İdaresi-Osmanpaşa istasyonuna yutulmuştur. (Çobançeşme istasyonunun yerinde tek bulunan yerleşim Yeniköy Konakları sitesidir. Alibeyköy'e halihazırda yakın.)_

_*** Alibeyköy Cep Otogarı istasyonu, ÇED raporunda Viyadük olması planlanan bir istasyon. Ama bu gösterim/vizyon için yeraltına alınmıştır. (Bir tık daha fizibil.)_

## Kot ve vadi geçiş çözümleri

Güzergah boyunca ağır raylı sistemler için %4,0 maksimum eğim sınırı korunur. Kritik üç bölgede uygulanan çözümler şunlardır:

Cendere Vadisi geçişinde tünel, Seyrantepe'den hafif bir dönüşle doğrudan İstanbul Çevre Yolu (O-2) altından `-2,54%` eğimle ilerler ve `41.100605, 28.980860` doğu portalında gün ışığına çıkar. Hat, iki O-2 otoyol köprüsü arasında ve onların biraz altında (`+28 m` ray, `+10 m` vadi tabanından `+18 m` yukarıda) uzanan `315 m` uzunluğunda **çapraz portal ayaklı (straddle bent)** metro viyadüğünden geçer; Atlas Üniversitesi-Vadi peronu iki portalın tam ortasında yer alır ve hat `41.100348, 28.977115` batı portalında yeniden yeraltına girerek `+3,09%` eğimle Hamidiye'ye (`+58 m` ray) tırmanır.

Sular İdaresi-Osmanpaşa (86 m) ile Alibeyköy Cep Otogarı (15 m) arasındaki 71 m zemin farkı, iki istasyonun derinliği dengelenerek çözülür. Sular İdaresi-Osmanpaşa -54 m derin şaft istasyonu (+32 m ray), Alibeyköy Cep Otogarı ise -29 m diyafram duvarlı aç-kapa istasyon (-14 m ray) olarak konumlanır. Böylece ray düşüşü 46 m ile sınırlanır. TBM tüneli -3,15% pik eğimle ara vadiyi (11 m) 20 m örtü altında, Alibeyköy Deresi tabanını (4 m) 19 m örtü altında geçer ve Çırçır M7 istasyonuna +3,69% eğimle tırmanır.

Vizyon Uzatmasında Vialand güneyindeki vadi tabanı 33 m kotuna iner ve hemen ardından Gaziosmanpaşa sırtı 119 m kotuna çıkar. Vialand istasyonu -71 m derin şaft (+14 m ray) olarak yerleştirilince 33 m vadi tabanı 19 m örtüyle geçilir; Gaziosmanpaşa'nın -69 m derinlikte (+50 m ray) tutulmasıyla tırmanış eğimi +3,65% seviyesinde kalır. 15 Temmuz Mahallesi - Adapark (+73 m ray) platosundan Esenler Belediye (+40 m, -1,88%), vadi tabanındaki yoğun nüfuslu Bağcılar Çiftlik (+16 m, -1,36%) ve M1B/M3 aktarma düğümü Kirazlı (+13 m, -0,22%) yönüne iniş standart yeraltı kesitiyle ve en az 24,9 m örtü altında tamamlanır. (Vialand istasyonuna o Vialand Vadisi'nin en dibinden giriş eklenecektir.)

## Taşkın ve sel önlemleri (14 Ekim 2026 sonrası)

14 Ekim 2026 İstanbul sağanağında (kuzey ilçelerde 24 saatte 264-277 kg/m²'ye ulaşan yağış) Kağıthane/Cendere Deresi ve Alibeyköy Deresi taşmış; Cendere Caddesi ile hemzemin T5 Alibeyköy tramvay hattı sular altında kalmıştır. Koridorun bu iki dere geçişi ve vadi tabanı istasyonları için aşağıdaki yapısal önlemler öngörülür:

- **Kağıthane Deresi / Atlas Üniversitesi-Vadi:** İki O-2 köprüsü arasına yerleşen viyadüğün `+28 m` ray kotu, `+9,5 m` dere tabanından `18,5 m` yukarıda kaldığından doğrudan taşkın riski taşımaz. 14 Ekim'de dere içi köprü ayaklarında sürüklenen araç ve rüsubat birikmesi yaşandığından, hem Cendere/Selçuklu Caddelerini hem de aktif dere kanalını orta kolon indirmeden aşan **çapraz portal ayak (straddle bent)** taşıyıcı sistemi kullanılır; dış portal ayakları yol ve dere dışındaki güvenli bantlara oyulma korumalı derin fore kazıklarla oturtulur. Çıkış 1 (`Atlas Üniversitesi, Anadolu Cd.`) ve Çıkış 2 (`İstinye Üniversitesi, Selçuklu Cd.`) girişleri yükseltilmiş taşkın eşikli dikey asansör kuleleri ve yatay yaya üst geçitleriyle perona bağlanır.
- **Alibeyköy Deresi / Alibeyköy Cep Otogarı:** `-14 m` istasyon ray kotu (dere altında `-15 m`, `19 m` örtü) tüm 18,92 km hattın en alçak noktasıdır. Hattı 2017 ÇED yaklaşımındaki gibi `+7 m` taşkın ovasında yüzeye çıkarmak yerine kapalı ve su geçirimsiz derin tünelde tutmak, T5'in etkilendiği taşkınlarda hattı çalışır kılan temel tercihtir. Ana istasyon kutusu, tüm havalandırma bacaları, acil çıkışlar ve yedek enerji odaları `+4 m` dere yatağı ve `+7 m` otogar düzlüğünün dışında, `+15 m` doğu yamacında konumlanır. T5 ve otogar bağlantısı için öncelikli çözüm `+14-15 m` kotundan taşkın sınırının üzerinde geçen pasif yaya üst geçididir; `+7 m` düzlüğünde doğrudan giriş açılması halinde taşkın kotunun en az `1,5-2,0 m` üzerinde yükseltilmiş eşik, AKOM seviye sensörlerine bağlı otomatik hidrolik sel kapakları ve `-15 m` en alçak noktada yedek enerjili yüksek kapasiteli drenaj pompa odası gerekir. Alüvyon kesimde su geçirimsiz diyafram duvar, hidrostatik kaldırma ankrajı ve çift contalı TBM segment birleşimleri uygulanır.
- **Vadi tabanı istasyonları (Bağcılar Çiftlik vb.):** Yüzey akışına açık alçak kotlu tüm girişlerde cadde bordüründen en az `0,6-1,0 m` yükseltilmiş giriş eşiği ve kesit boyunca drenaj ızgarası bırakılır.
- **Hidrolik veri notu:** Yukarıdaki değerlendirme 14 Ekim 2026 İstanbul Valiliği/AKOM açıklamalarına, basın kayıtlarına ve Datagrafya +3 m HAND taşkın analizine dayanır; İSKİ'nin resmi Q100/Q500 hidrografları ve otogar sahasındaki kesin su kotu ölçümleri kamuya açık olmadığından nihai eşik kotları avan proje hidrolik modeliyle kesinleştirilmelidir.

## Uygulamada neler var

- OSM ve Uydu (Esri World Imagery) altlık geçişi ile aktarma hatları, viyadük/kot etiketleri, istasyon isimleri ve **istasyon çıkışları** için ayrı katman anahtarları.
- **Metro İstanbul Çıkış Tabelaları (14 / 14 · M2 Yeşil şeritli SVG):** Haritadan herhangi bir istasyona tıklandığında `İstasyon` sekmesinde ilgili istasyonun özgün çıkış tabelası (`cikistabelalari/*.svg`), büyütme penceresi ve her çıkışın gerçek GPS koordinatına odaklanan etkileşimli çıkış düğmeleri gösterilir. Atlas Üniversitesi-Vadi çıkışlarında içi boş kare çerçeveli Metro İstanbul üniversite (`assets/metro-istanbul-universite-ikonu.svg`) ve yürüyüş süresi (`assets/metro-istanbul-yuruyus-ikonu.svg`, Vadistanbul Teras Sitesi `7 dk`, Vadistanbul AVM `12 dk`) ikonları, Gaziosmanpaşa 2 no'lu çıkışta `İETT Peronları` yanında otobüs ikonu (`assets/metro-istanbul-otobus-ikonu.svg`), Bosna Çukurçeşme 2 no'lu çıkışta turuncu `T4` logosu, Adapark 3 no'lu çıkışta `23:00 - 09:00` kapalı saat uyarısı ve Vialand 1 no'lu AVM çıkışında `22:00 - 10:00` kapalı saat uyarısı yer alır.
- Üst çubuktan tek tıkla geçilebilen **3D Harita (MapLibre GL JS + Three.js)** görünümü: tüm 14 istasyonun gerçek çıkış koordinatlarına yerleştirilmiş cam giriş kanopileri, dikey asansör kuleleri ve yeraltı yaya galerileri, iki yarı saydam O-2 otoyol köprüsü arasına oturan `315 m` çapraz portal ayaklı Cendere Metro Viyadüğü, Alibeyköy pasif üst geçidi ve **Yeraltı X-Ray** modunda derin şaftlar, çok katlı holler (Kirazlı'da M2 girişi M3 `B2` katında, Çırçır'da M7 ortak `B1` katında), hat renkli peron kavernaları ve TBM tünelleri 3 boyutlu incelenir.
- Alt şeritte 14 istasyonlu Metro İstanbul hat şeması (İBB bölümü kesintisiz, Vizyon bölümü kesikli, üniversite istasyonu ikonlu) ve hem 2D hem 3D haritayla eşzamanlı odaklanma.
- Üst çubuktan açılıp kapanabilen 18,92 km tam hat yükseklik grafiği (İBB proje kısmı kesintisiz, Vizyon Uzatması noktalı; grafikteki istasyonlara tıklandığında harita o istasyona gider).
- Sağ panelde istasyon detay kartları (mesafeler, DEM ve ray kotu, çıkış tabelası, aktarmalar, kopyalanabilir WGS84 koordinatları), tüm 14 istasyonun (6 mevcut/aktarma + 8 konsept) düşey yapı kesitlerini, 3D odak düğmesini ve büyütülebilir penceresini gösteren `Yapı` sekmesi (tasarım gerekçeleri için bkz. [İstasyon Yapıları](istasyonyapilari/istasyon-yapilari-tr.md)) ve üç ayrı yakınlaştırılmış boykesit görünümü (Sular - Alibeyköy, Vialand - Kirazlı, Cendere).
- Türkçe / İngilizce dil değişimi ve koridora ölçekli OSM altlıklı, çakışmasız etiket yerleşimli vektörel SVG dışa aktarımı.

## Yerel çalıştırma

Uygulama saf HTML, CSS ve ES Modülleri ile yazılmıştır; derleme veya paket kurulumu gerektirmez. Proje klasöründe herhangi bir statik sunucu başlatmak yeterlidir:

```bash
python3 -m http.server 4173
```

Ardından tarayıcıda `http://localhost:4173` adresini açın.

## Dosya yapısı

| Dosya | Görevi |
|---|---|
| `index.html` | Sayfa iskeleti, üst araç çubuğu, 2D/3D harita katmanları, katman/detay panelleri, yapı ve tabela büyütme penceresi, yükseklik grafiği ve alt hat şeması |
| `styles.css` | Metro İstanbul renk paleti, WCAG AA kontrast ayarları, çıkış tabelası / 2D-3D çıkış işaretleri ve mobil uyumlu yerleşim |
| `app.js` | Leaflet 2D harita ve çıkış katmanı, 2D/3D eşzamanlı durumu, çıkış tabelası kartı/büyütücü, etkileşimli yükseklik grafiği, yapı sekmesi ve boykesitler |
| `map3d.js` | İhtiyaç anında yüklenen MapLibre GL JS + Three.js 3D WebGL koridor, çapraz portal ayaklı O-2 arası viyadük, gerçek çıkış koordinatlı 3D yapılar ve yeraltı X-Ray görselleştiricisi |
| `structures.js` | Tüm 14 istasyon (6 mevcut/aktarma + 8 konsept) için düşey yapı kesiti SVG üreteçleri ve teknik veriler |
| `export.js` | Koridora ölçekli OSM altlıklı ve çakışma önleyici etiket yerleşimli vektörel SVG dışa aktarımı |
| `data/stations.js` | 14 şube/vizyon istasyonu, aktarma istasyonları ve TR/EN arayüz metinleri |
| `data/exits.js` | Tüm 14 istasyonun numaralı çıkış koordinatları (WGS84), yön yer adları, hat/üniversite logoları ve özel işletme/kot notları |
| `data/geometry.json` | OpenStreetMap raylı sistem geometrileri, eğri koordinatları ve Copernicus / EU-DEM profili |
| `assets/` | Metro İstanbul logosu, üniversite kep ikonu (`metro-istanbul-universite-ikonu.svg`) ve Türkçe/İngilizce hat şeması SVG dosyaları |
| `istasyonyapilari/` | Tüm 14 istasyon için bağımsız dışa aktarılmış kesit SVG dosyaları ile Türkçe ve İngilizce tasarım gerekçesi belgeleri |
| `cikistabelalari/` | Tüm 14 istasyon için M2 yeşil şeritli Metro İstanbul standartlarında bağımsız `.svg` çıkış tabelaları |

## Kaynaklar

### ÇED süreci ve İBB / Metro İstanbul raporları

- [T.C. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı e-ÇED Duyuru Sistemi](https://eced-duyuru.csb.gov.tr/eced-prod/duyurular.xhtml) (Arama kaydı: `Seyrantepe-Alibeyköy Cep Otogarı Raylı Sistem Hattı` Proje Tanıtım Dosyası / ÇED süreci; doğrudan statik PDF bağlantısı sunmadığından portal üzerinden sorgulanır.)
- [Bloomberg HT (29 Kasım 2017): Seyrantepe-Alibeyköy Cep Otogarı Raylı Sistem Hattı ÇED özeti](https://www.bloomberght.com/istanbul-a-yeni-metro-hatti-geliyor-2074101) (6,8 km güzergah, Cendere viyadüğü, Alibeyköy Cep Otogarı yüzey geçişi ve Çırçır 42 m tasarım derinliği.)
- [Yeni Şafak (29 Kasım 2017): ÇED güzergahı, NATO/BOTAŞ koruma bantları ve Büyük İstanbul Tüneli rezerv alanı notu](https://www.yenisafak.com/ekonomi/istanbula-yeni-metro-hatti-geliyor-2853528)
- [Emlakta Son Dakika (1 Aralık 2017): Seyrantepe-Alibeyköy Cep Otogarı ÇED/PTD teknik özeti](https://www.emlaktasondakika.com/guncel/seyrantepe-alibeykoy-cep-otogari-arasi-metro-geliyor-130316.html)
- [İBB Uygulamaya Esas Kesin Proje Hizmetleri İhale Kaydı (2016/148831)](https://www.protokol.org.tr/ihaleler/2016/148831)
- [Metro İstanbul: İstanbul Raylı Sistemler 2030 Vizyon Haritası (PDF)](https://www.metro.istanbul/Content/assets/uploaded/%C4%B0stanbul%20Rayl%C4%B1%20Sistemler%202030%20Vizyon%20Haritas%C4%B1.pdf)
- [İBB 2017 Faaliyet Raporu (PDF)](https://uploads.ibb.istanbul/uploads/faaliyet_raporu_2017_e229e2ac7e.pdf) ve [İBB 2024 Faaliyet Raporu (PDF)](https://uploads.ibb.istanbul/uploads/2024_Faaliyet_Raporu_070c1cd7ad.pdf)

### İstasyon yapıları ve mevcut hat verileri

- [Raylı Sistemler Açık Veri Tablosu (raylisistem.github.io)](https://raylisistem.github.io/) (M7 Çırçır 29 m yapısal derinlik, genişlik ve alan verileri.)
- Vikipedi istasyon ve hat teknik tabloları: [M2 (İstanbul Metrosu)](https://tr.wikipedia.org/wiki/M2_(%C4%B0stanbul_Metrosu)), [M3 (İstanbul Metrosu)](https://tr.wikipedia.org/wiki/M3_(%C4%B0stanbul_Metrosu)) (Kirazlı M3 22 m derinlik), [M7 (İstanbul Metrosu)](https://tr.wikipedia.org/wiki/M7_(%C4%B0stanbul_Metrosu)) (Çırçır M7 29 m derinlik) ve [İstanbul'da proje aşamasındaki raylı sistem hatları](https://tr.wikipedia.org/wiki/%C4%B0stanbul%27da_proje_a%C5%9Famas%C4%B1ndaki_rayl%C4%B1_sistem_hatlar%C4%B1)

### 14 Ekim 2026 taşkın ve hidrolik raporları

- [Datagrafya: Su, Unutulan Yolunu Hatırladı (14 Ekim 2026 İstanbul Sağanağı)](https://datagrafya.org/calismalar/istanbul-sel-2026) (Copernicus DEM, D8 drenaj ağı, gömülü dere yatakları ve Ayazağa/Cendere +3 m HAND taşkın senaryosu.)
- [Bianet (21 Ekim 2026): İklim kriziyle birlikte İstanbul'da sel riski büyüyor](https://bianet.org/haber/iklim-kriziyle-birlikte-istanbul-da-sel-riski-buyuyor-324647) (İBB AKOM 277,1 kg/m² yağış verisi, Valilik hasar bilançosu ve İTÜ Prof. Dr. Barış Önol değerlendirmesi.)
- [TRT Haber (15 Ekim 2026): 14 Ekim İstanbul sağanağı ve Kağıthane Deresi taşkın raporu](https://www.trthaber.com/haber/turkiye/istanbulu-saganak-vurdu-yollar-gole-dondu-araclar-suya-gomuldu-960146.html)
- [Sentinel Asia (14 Ekim 2026): Flood in Istanbul, Turkey uydu izleme kaydı](https://sentinel-asia.org/EO/2026/article20261014TR.html)

### Harita ve yükseklik verileri

- Mevcut raylı sistem hatları ve istasyon konumları: [OpenStreetMap](https://www.openstreetmap.org/) katkıda bulunanları (Overpass API)
- Zemin yükseklik profili: [Open-Meteo Copernicus DEM](https://open-meteo.com/en/docs/elevation-api) ve [EU-DEM 25 m (OpenTopoData)](https://www.opentopodata.org/datasets/eudem/)
- Harita altlıkları: OpenStreetMap, Esri World Imagery

## Lisans

Bu depo [MIT + No Capture License (MITNC-1.1)](LICENSE) (`LicenseRef-MITNC-1.1`) ile lisanslanmıştır. Üçüncü taraf harita verileri ve logolar kendi lisans ve kullanım koşullarına tabidir.

## İletişim

[İletişim](mailto:ibrahimrhaznedaroglu@outlook.com.tr)
