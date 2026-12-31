# İstasyon Yapıları ve Tasarım Gerekçeleri (14 / 14 · Etap 2/3)

**Türkçe** | [English](istasyon-yapilari-en.md) | [Ana README](../README.md)

Bu klasör, M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vizyon) koridorundaki **14 istasyonun tamamı** için düşey yapı kesitlerini (6 mevcut/aktarma düğümü + 8 yeni konsept istasyon tasarımı) ve bu yapıların neden bu şekilde kurgulandığını belgeler. Tüm 14 istasyon ayrıca web uygulamasındaki **3D Harita (WebGL + Yeraltı X-Ray)** görünümünde gerçek koordinatlarına ve hat eksenine hizalı olarak 3 boyutlu modellenmiştir.

## Çizim kuralları ve veri şeffaflığı

- **Kesintisiz çizgiler** mevcut ve işletmedeki yapıları, **kesikli yeşil çizgiler** ise İBB proje veya kişisel vizyon kapsamındaki yeni M2 yapılarını gösterir.
- **Konsept etiketleri:** Henüz mevcut bir raylı yapıya sahip olmayan 8 ara istasyon (`Atlas Üniversitesi-Vadi`, `Hamidiye`, `Sular İdaresi-Osmanpaşa`, `Vialand`, `Gaziosmanpaşa`, `15 Temmuz Mahallesi - Adapark`, `Esenler Belediye`, `Bağcılar Çiftlik`) M7/M8/M9/M11 çağdaş İstanbul metrosu dilini referans alan **kurgusal konsept mühendislik tasarımlarıdır** ve hem arayüzde hem çizimlerde `KONSEPT` etiketiyle açıkça ayrılır.
- **Doğrulanmış derinlikler** doğrudan yazılır: `M7 Çırçır (29 m)`, `M3 Kirazlı (22 m)`, `T4 Bosna Çukurçeşme (0 m)`, `T5 Alibeyköy Cep Otogarı (0 m)`.
- **Resmi metrajı kamuya yayımlanmamış mevcut derinlikler** tahmin olduğu belli edilecek şekilde `~` işareti ve doğrulanmış kat koduyla verilir: `Sanayi M2 (B3 · ~28 m)`, `Seyrantepe M2 (B3 · ~27 m)`, `Kirazlı M1B (B3 · ~28 m)`.

| Sıra | İstasyon | Tür | Durum | Derinlik / Kot | Dosya |
|---|---|---|---|---|---|
| 01 | Sanayi Mahallesi | Mevcut (M2 Ana Hat + Şube) | İşletmede | `B3 · ~28 m` | [`sanayi.svg`](sanayi.svg) |
| 02 | Seyrantepe | Mevcut (M2 + F3) | İşletmede | `B3 · ~27 m` · `B5` O-2 altgeçidi | [`seyrantepe.svg`](seyrantepe.svg) |
| 03 | Atlas Üniversitesi-Vadi | Konsept (Tek açıklık viyadük) | İBB Proje | `+17 m` (`+36 m` ray) | [`atlas-vadi.svg`](atlas-vadi.svg) |
| 04 | Hamidiye | Konsept (Eliptik derin şaft) | İBB Proje | `-51 m` (`+58 m` ray) | [`hamidiye.svg`](hamidiye.svg) |
| 05 | Sular İdaresi-Osmanpaşa | Konsept (İkiz 4+4 derin şaft) | İBB Proje | `-54 m` (`+32 m` ray) | [`sular-idaresi.svg`](sular-idaresi.svg) |
| 06 | Alibeyköy Cep Otogarı | Mevcut T5 + Proje M2 (Diyafram) | İBB Proje | `T5: 0 m` · `M2: -29 m` | [`alibeykoy-otogar.svg`](alibeykoy-otogar.svg) |
| 07 | Çırçır | Mevcut M7 + Proje M2 (Derin TBM) | İBB Proje | `M7: 29 m` · `M2: -62 m` | [`circir.svg`](circir.svg) |
| 08 | Vialand | Konsept (İki kotlu + vadi galerisi) | Vizyon | `-71 m` (vadi tabanı `-19 m`) | [`vialand.svg`](vialand.svg) |
| 09 | Gaziosmanpaşa | Konsept (İETT hub + 5+5 kule) | Vizyon | `-69 m` (`+50 m` ray) | [`gaziosmanpasa.svg`](gaziosmanpasa.svg) |
| 10 | Bosna Çukurçeşme | Mevcut T4 + Vizyon M2 | Vizyon | `T4: 0 m` · `M2: -43 m` | [`bosna-cukurcesme.svg`](bosna-cukurcesme.svg) |
| 11 | 15 Temmuz Mahallesi - Adapark | Konsept (Batık park avlusu) | Vizyon | `-42 m` (`+73 m` ray) | [`adapark.svg`](adapark.svg) |
| 12 | Esenler Belediye | Konsept (3 katlı geniş Aç-Kapa) | Vizyon | `-30 m` (`+40 m` ray) | [`esenler-belediye.svg`](esenler-belediye.svg) |
| 13 | Bağcılar Çiftlik | Konsept (Sığ Aç-Kapa + sel eşiği) | Vizyon | `-25 m` (`+16 m` ray) | [`bagcilar-ciftlik.svg`](bagcilar-ciftlik.svg) |
| 14 | Kirazlı | Mevcut M3/M1B + Vizyon M2 (Yanal) | Vizyon | `M3: 22 m` · `M1B: ~28 m` · `M2: -27 m` | [`kirazli.svg`](kirazli.svg) |

---

## 01. Sanayi Mahallesi

![Sanayi Mahallesi M2 istasyon yapı kesiti](sanayi.svg)

- **Mevcut yapı:** Üstte aç-kapa bilet holü (`B1`) ve aktarma arakatı (`B2`), altta NATM tünel yöntemiyle kazılmış üç raylı peron katı (`B3`: 2 raylı ana hat ada peronu + 1 raylı şube kenar peronu).
- **Neden bu şekilde modellendi:** Şube hattı halihazırda bu perondan ayrılır. `B2` aktarma katının öne çıkarılmasının sebebi, istasyondaki 26 yürüyen merdivenin 20'sinin ve 4 asansörün 3'ünün doğrudan `B2-B3` aktarma yükünü taşımasıdır. Kesin metre yayımlanmadığından `~28 m` olarak işaretlenmiştir.

## 02. Seyrantepe

![Seyrantepe M2 ve F3 istasyon yapı kesiti](seyrantepe.svg)

- **Mevcut yapı:** `+87 m` yamaç girişleri (`B1/B2`), `B3` kotunda PAKS'lı NATM ada peronu (`~27 m`), iki kat altında `B4/B5` alt bilet holü ve TEM (O-2) otoyolunu ~7 m alttan geçen yaklaşık 150 m uzunluğunda 3 yaya tüneli ile `F3` viyadük bağlantısı.
- **Neden bu şekilde modellendi:** Eğimli arazi ve TEM O-2 engeli nedeniyle Stadyum/F3 erişimi standart şemanın aksine peronun iki kat altından (`B5`) çözülür. 3D modelde bu ters kot ve 150 m altgeçit tüneli F3 viyadüğüne kadar uzatılmıştır.

## 03. Atlas Üniversitesi-Vadi (Konsept)

![Atlas Üniversitesi-Vadi viyadük istasyonu konsept kesiti](atlas-vadi.svg)

- **Konsept mimari:** 553 m uzunluğundaki bağımsız Cendere Metro Viyadüğü tabliyesi (`+36 m` ray, `+9 m` Kağıthane Deresi üstünde `27 m` açıklık) üzerinde çelik-cam kemerli modern M2 ada peronu kanopisi.
- **Neden bu şekilde tasarlandı:** 14 Ekim 2026 Cendere taşkınında dere içi köprü ayaklarında sürüklenen araç ve rüsubat biriktiği için aktif dere kanalına tek bir ayak dahi konulmaz; derin fore kazıklı taşıyıcı ayaklar yalnızca `+19 m` ve `+28 m` yamaç omuzlarına oturur. Bilet holü `+19 m` batı yamacına alınır; Cendere Caddesi (`+11-12 m`) tabanından erişim, taşkın kotunun üzerindeki `~+15 m` betonarme podyum ve 6 yüksek kapasiteli cam asansörle sağlanır.

## 04. Hamidiye (Konsept)

![Hamidiye derin şaft istasyonu konsept kesiti](hamidiye.svg)

- **Konsept mimari:** Girne Cd. ve Hamidiye Mh. cam giriş kanopilerine bağlı aç-kapa `B1` bilet holü, eliptik betonarme derin şaft (`-51 m`) ve `6` yüksek hızlı ekspres asansör (çift çekirdek) ile erişilen NATM ada peronu (`+58 m` ray).
- **Neden bu şekilde tasarlandı:** Hat, Cendere Viyadüğü batı portalından (`+38 m`) çıktıktan sonra `+109 m` kotundaki Hamidiye sırtının altından tırmanır. 50 metreyi aşan derinliklerde yürüyen merdiven kaskadı yerine İstanbul'un yeni nesil M8/M11 derin şaftlarında olduğu gibi hızlı ekspres asansör çekirdekleri yolculuk süresini kısaltır ve yüzey kazı alanını daraltır.

## 05. Sular İdaresi-Osmanpaşa (Konsept)

![Sular İdaresi-Osmanpaşa derin şaft istasyonu konsept kesiti](sular-idaresi.svg)

- **Konsept mimari:** Kağıthane Merkez ve Nurtepe yamaçlarından iki girişli `B1` dağıtım holü, ikiz `4+4` yüksek hızlı ekspres asansör kuleleri ve `-54 m` derinlikte NATM ada peronu (`+32 m` ray).
- **Neden bu şekilde tasarlandı:** Bir sonraki `Alibeyköy Cep Otogarı` `+15 m` zemin kotundadır (`71 m` fark). Peronun `-54 m` kotunda tutulması Alibeyköy'e inen tünelin pik eğimini `-3,15%` sınırında tutar. Kağıthane Merkez (`~30k/km²`) ve Nurtepe (`~34k/km²`) yoğunluğunu darboğazsız taşımak için tek şaft yerine ikiz `4+4` asansör çekirdeği seçilmiştir.

## 06. Alibeyköy Cep Otogarı

![Alibeyköy Cep Otogarı T5 ve planlanan M2 yapı kesiti](alibeykoy-otogar.svg)

- **Mevcut T5 + proje M2 kararı:** Hemzemin `T5` (`+7 m`) korunur; M2 kutusu 2017 ÇED viyadüğü yerine su geçirimsiz diyafram duvarla yeraltına (`-29 m` / `-14 m` ray, dere altında `-15 m`) ve `+15 m` doğu yamacına alınır.
- **Neden bu şekilde tasarlandı:** Hem Sular İdaresi - Alibeyköy `71 m` düşüşünü `%4,0` eğim sınırında çözmek hem de 14 Ekim 2026 taşkınında `T5` hattını basan sel suyunun hattın en alçak noktasına (`-15 m`) girmesini önlemek için tüm girişler, bacalar ve jeneratörler `+15 m` doğu yamacında tutulur; `T5` bağlantısı `+14-15 m` pasif yaya üst geçidiyle sağlanır.

## 07. Çırçır

![Çırçır M7 ve planlanan M2 istasyon yapı kesiti](circir.svg)

- **Mevcut M7 + proje M2 kararı:** Doğrulanmış `29 m` derinlikteki (`B4`, `12.464 m²`) `M7` ada peronu ile mevcut `B1` holü (14 YM, 9 asansör: Giriş 1-2'de `2x2`, Giriş 3'te `3`) korunur; yeni `M2` kavernası `33 m` aşağıda (`-62 m`, `+22 m` ray) konumlanır.
- **Neden 2017 ÇED'deki 42 m yerine -62 m:** Alibeyköy Deresi altından (`-15 m` ray) `+84 m` Çırçır sırtına `+3,69%` eğimle tırmanıldığında ray kotu `+22 m`'ye ulaşır. Mevcut `M7` tünel zarfından `33 m` net düşey ayrım sağlanır ve yüksek hızlı aktarma şaftı doğrudan `M7` `B1/B2` katlarına bağlanır.

## 08. Vialand (Konsept)

![Vialand iki kotlu derin istasyon konsept kesiti](vialand.svg)

- **Konsept mimari:** İki farklı kottan çalışan istasyon: `+85 m` Vialand AVM / Yeşilpınar platosunda `8` ekspres asansörlü `-71 m` üst şaft VE güneydeki `+33 m` Vialand Vadisi tabanından `+1 m` taşkın eşikli doğrudan **alt vadi giriş galerisi (`-19 m` iniş)**.
- **Neden bu şekilde tasarlandı:** Vialand, `+33 m` vadi tabanını `19 m` örtüyle yeraltından geçebilmek için koridorun en derin istasyonudur (`-71 m`, `+14 m` ray). Vadi tabanındaki yoğun yerleşimlerin 71 m tepeye çıkmasına gerek kalmaması için vadi dibinden eğimli yürüyen merdiven galerisi doğrudan peron katına bağlanmıştır.

## 09. Gaziosmanpaşa (Konsept)

![Gaziosmanpaşa Meydanı ve İETT aktarma merkezi konsept kesiti](gaziosmanpasa.svg)

- **Konsept mimari:** Gaziosmanpaşa Meydanı ve büyük İETT otobüs peronlarına kapalı aktarma kanopisiyle bağlanan geniş `B1` ilçe merkezi bilet holü, ikiz `5+5` (`10` adet) ekspres asansör kulesi ve `-69 m` derinlikte geniş NATM ada peronu (`+50 m` ray).
- **Neden bu şekilde tasarlandı:** 400 bini aşan ilçe nüfusu (Şemsipaşa `69k/km²`) ve İETT aktarma talebi nedeniyle yüksek kapasiteli bir `B1` dağıtım holü ve ikiz asansör kuleleri gereklidir; `-69 m` peron derinliği Vialand vadisinden tırmanışı `+3,65%` eğimde tutar.

## 10. Bosna Çukurçeşme

![Bosna Çukurçeşme T4 ve Vizyon M2 yapı kesiti](bosna-cukurcesme.svg)

- **Mevcut T4 + vizyon M2 kararı:** Eski Edirne Asfaltı orta refüjündeki hemzemin `T4` durağı (`0 m`) korunur; `-43 m` (`+72 m` ray) M2 Vizyon kavernası yeni `B1` ortak yaya altgeçidiyle iki cadde kaldırımına ve orta refüj turnikelerine bağlanır.
- **Neden bu şekilde tasarlandı:** `-43 m` derinlik hem Gaziosmanpaşa'dan (`+50 m` ray) rahat tırmanış hem de Adapark (`+73 m` ray) platosuna neredeyse düz geçiş verir; `B1` altgeçidi `T4` işletmesini hiç kesmeden güvenli aktarma sunar.

## 11. 15 Temmuz Mahallesi - Adapark (Konsept)

![15 Temmuz Mahallesi - Adapark istasyonu konsept kesiti](adapark.svg)

- **Konsept mimari:** Adapark tarafında doğal ışık alan batık meydan avlusu (`Z/B1`), 15 Temmuz cadde girişi, 3 kademeli yürüyen merdiven + 4 asansörlü `B2/B3` çekirdeği ve `B4` (`-42 m`, `+73 m` ray) NATM ada peronu.
- **Neden bu şekilde tasarlandı:** Park bitişiğindeki konum, yeraltı bilet holüne gün ışığı ve kamusal meydan niteliği kazandırma fırsatı sunar; `-42 m` derinlik yürüyen merdiven kaskadı ile dengeli bir 4 katlı düşey erişim sağlar.

## 12. Esenler Belediye (Konsept)

![Esenler Belediye aç-kapa istasyonu konsept kesiti](esenler-belediye.svg)

- **Konsept mimari:** Çift gün ışığı kanopili 3 girişli geniş `B1` kent meydanı bilet holü, `16` yürüyen merdiven (`8+8`) + `4` asansörlü `B2` dağıtım arakatı ve diyafram duvarlı `B3` (`-30 m`, `+40 m` ray) aç-kapa geniş ada peronu.
- **Neden bu şekilde tasarlandı:** Turgut Reis (`~71k/km²`), Atışalanı (`53k/km²`) ve Birlik (`42k/km²`) gibi İstanbul'un en yüksek nüfus yoğunluklarından birine hizmet eder. `-30 m` orta derinlik, asansör darboğazı olmadan bol yürüyen merdivenli hızlı bir aç-kapa istasyona olanak tanır.

## 13. Bağcılar Çiftlik (Konsept)

![Bağcılar Çiftlik vadi tabanı istasyonu konsept kesiti](bagcilar-ciftlik.svg)

- **Konsept mimari:** Vadi tabanında (`+41 m`) su geçirimsiz diyafram duvarlı sığ aç-kapa istasyon (`B1` bilet holü + `B2` `-25 m` / `+16 m` ray ada peronu, `12` YM + `4` asansör) ve **`+0,8-1,0 m` yükseltilmiş sel eşikli & drenaj ızgaralı cadde girişleri**.
- **Neden bu şekilde tasarlandı:** Beş yüksek yoğunluklu mahalleye (`42k-60k/km²`) hizmet eden vadi tabanı konumunda yalnızca 2 yeraltı katıyla hızlı erişim sağlanır; vadi tabanı yüzey akışı riskine karşı tüm cadde girişleri yükseltilmiş taşkın eşiği ve tam kesit drenaj ızgarasıyla korunur.

## 14. Kirazlı

![Kirazlı M3, M1B ve Vizyon M2 aktarma merkezi yapı kesiti](kirazli.svg)

- **Mevcut M3/M1B + vizyon M2 kararı:** İki gün ışığı galerili (*galeri boşluğu*) ortak `B1` bilet holü, doğrulanmış `22 m` (`B2`) `M3` peronu ve altındaki `B3` (`~28 m`) `M1B` peronu korunur; `M2` Vizyon (`-27 m`, `+13 m` ray) `M1B` ile aynı `B3` kotunda **yanal bitişik** konumlanır.
- **Neden M1B'nin altına değil yanal bitişik:** `M3` ve `M1B` zaten üst üste durduğundan `M2`'yi `B4` kotuna gömmek yerine `B3`'te yanal bitişik yerleştirmek hem Bağcılar Çiftlik'ten gelen `-0,22%` düz yaklaşımı korur hem de ortak `B1/B2` koridoruna kısa aktarma mesafesi verir.
