# İstasyon Yapıları, Çıkışlar ve Tasarım Gerekçeleri (14 / 14 · Etap 3/3)

**Türkçe** | [English](istasyon-yapilari-en.md) | [Ana README](../README.md)

Bu klasör, M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vizyon) koridorundaki **14 istasyonun tamamı** için düşey yapı kesitlerini (6 mevcut/aktarma düğümü + 8 yeni konsept istasyon tasarımı) ve bu yapıların neden bu şekilde kurgulandığını belgeler. Tüm 14 istasyonun numaralı çıkış tabelaları [`cikistabelalari/`](../cikistabelalari/) klasöründe M2 yeşil şeritli bağımsız `.svg` dosyaları olarak yer alır; gerçek çıkış koordinatları ise [`data/exits.js`](../data/exits.js) dosyasında tanımlanarak hem 2D haritada hem **3D Harita (WebGL + Yeraltı X-Ray)** görünümünde modellenmiştir.

## Çizim kuralları ve veri şeffaflığı

- **Kesintisiz çizgiler** mevcut ve işletmedeki yapıları, **kesikli yeşil çizgiler** ise İBB proje veya kişisel vizyon kapsamındaki yeni M2 yapılarını gösterir.
- **Mevcut aktarma katı kuralı (3/3):** Mevcut metro aktarma istasyonlarında (`Sanayi Mahallesi`, `Seyrantepe`, `Çırçır`, `Kirazlı`) yeni M2 girişleri mevcut çıkışlarla ortak kurgulanır. `Çırçır`'da M2 girişi doğrudan `M7` ile aynı `B1` bilet holüne, `Kirazlı`'da ise `M3 -> M2` aktarma talebi `M1B -> M2` talebinden yüksek olacağından M2 giriş/aktarma holü doğrudan `M3` ile aynı `B2` (`22 m`) katına yerleştirilmiştir.
- **Konsept etiketleri:** Henüz mevcut bir raylı yapıya sahip olmayan 8 ara istasyon (`Atlas Üniversitesi-Vadi`, `Hamidiye`, `Sular İdaresi-Osmanpaşa`, `Vialand`, `Gaziosmanpaşa`, `15 Temmuz Mahallesi - Adapark`, `Esenler Belediye`, `Bağcılar Çiftlik`) M7/M8/M9/M11 çağdaş İstanbul metrosu dilini referans alan **kurgusal konsept mühendislik tasarımlarıdır** ve hem arayüzde hem çizimlerde `KONSEPT` etiketiyle açıkça ayrılır.
- **Doğrulanmış derinlikler** doğrudan yazılır: `M7 Çırçır (29 m)`, `M3 Kirazlı (22 m)`, `T4 Bosna Çukurçeşme (0 m)`, `T5 Alibeyköy Cep Otogarı (0 m)`.
- **Resmi metrajı kamuya yayımlanmamış mevcut derinlikler** tahmin olduğu belli edilecek şekilde `~` işareti ve doğrulanmış kat koduyla verilir: `Sanayi M2 (B3 · ~28 m)`, `Seyrantepe M2 (B3 · ~27 m)`, `Kirazlı M1B (B3 · ~28 m)`.

| Sıra | İstasyon | Tür | Durum | Derinlik / Kot | Yapı Kesiti | Çıkış Tabelası |
|---|---|---|---|---|---|---|
| 01 | Sanayi Mahallesi | Mevcut (M2 Ana Hat + Şube) | İşletmede | `B3 · ~28 m` | [`sanayi.svg`](sanayi.svg) | [`sanayi.svg`](../cikistabelalari/sanayi.svg) |
| 02 | Seyrantepe | Mevcut (M2 + F3) | İşletmede | `B3 · ~27 m` · `B5` O-2 altgeçidi | [`seyrantepe.svg`](seyrantepe.svg) | [`seyrantepe.svg`](../cikistabelalari/seyrantepe.svg) |
| 03 | Atlas Üniversitesi-Vadi | Konsept (O-2 arası çapraz portal viyadük) | İBB Proje | `+18 m` (`+28 m` ray) | [`atlas-vadi.svg`](atlas-vadi.svg) | [`atlas-vadi.svg`](../cikistabelalari/atlas-vadi.svg) |
| 04 | Hamidiye | Konsept (Eliptik derin şaft) | İBB Proje | `-51 m` (`+58 m` ray) | [`hamidiye.svg`](hamidiye.svg) | [`hamidiye.svg`](../cikistabelalari/hamidiye.svg) |
| 05 | Sular İdaresi-Osmanpaşa | Konsept (İkiz 4+4 derin şaft) | İBB Proje | `-54 m` (`+32 m` ray) | [`sular-idaresi.svg`](sular-idaresi.svg) | [`sular-idaresi.svg`](../cikistabelalari/sular-idaresi.svg) |
| 06 | Alibeyköy Cep Otogarı | Mevcut T5 + Proje M2 (Diyafram) | İBB Proje | `T5: 0 m` · `M2: -29 m` | [`alibeykoy-otogar.svg`](alibeykoy-otogar.svg) | [`alibeykoy-otogar.svg`](../cikistabelalari/alibeykoy-otogar.svg) |
| 07 | Çırçır | Mevcut M7 + Proje M2 (Ortak B1) | İBB Proje | `M7: 29 m` · `M2: -62 m` | [`circir.svg`](circir.svg) | [`circir.svg`](../cikistabelalari/circir.svg) |
| 08 | Vialand | Konsept (AVM içi + vadi galerisi) | Vizyon | `-71 m` (vadi tabanı `-19 m`) | [`vialand.svg`](vialand.svg) | [`vialand.svg`](../cikistabelalari/vialand.svg) |
| 09 | Gaziosmanpaşa | Konsept (İETT hub + 5+5 kule) | Vizyon | `-69 m` (`+50 m` ray) | [`gaziosmanpasa.svg`](gaziosmanpasa.svg) | [`gaziosmanpasa.svg`](../cikistabelalari/gaziosmanpasa.svg) |
| 10 | Bosna Çukurçeşme | Mevcut T4 + Vizyon M2 | Vizyon | `T4: 0 m` · `M2: -43 m` | [`bosna-cukurcesme.svg`](bosna-cukurcesme.svg) | [`bosna-cukurcesme.svg`](../cikistabelalari/bosna-cukurcesme.svg) |
| 11 | 15 Temmuz Mahallesi - Adapark | Konsept (Batık park avlusu) | Vizyon | `-42 m` (`+73 m` ray) | [`adapark.svg`](adapark.svg) | [`adapark.svg`](../cikistabelalari/adapark.svg) |
| 12 | Esenler Belediye | Konsept (3 katlı geniş Aç-Kapa) | Vizyon | `-30 m` (`+40 m` ray) | [`esenler-belediye.svg`](esenler-belediye.svg) | [`esenler-belediye.svg`](../cikistabelalari/esenler-belediye.svg) |
| 13 | Bağcılar Çiftlik | Konsept (Sığ Aç-Kapa + sel eşiği) | Vizyon | `-25 m` (`+16 m` ray) | [`bagcilar-ciftlik.svg`](bagcilar-ciftlik.svg) | [`bagcilar-ciftlik.svg`](../cikistabelalari/bagcilar-ciftlik.svg) |
| 14 | Kirazlı | Mevcut M3/M1B + Vizyon M2 (M3 B2) | Vizyon | `M3: 22 m` · `M1B: ~28 m` · `M2: -27 m` | [`kirazli.svg`](kirazli.svg) | [`kirazli.svg`](../cikistabelalari/kirazli.svg) |

---

## 01. Sanayi Mahallesi

![Sanayi Mahallesi M2 istasyon yapı kesiti](sanayi.svg)

- **Mevcut yapı:** Üstte aç-kapa bilet holü (`B1`) ve aktarma arakatı (`B2`), altta NATM tünel yöntemiyle kazılmış üç raylı peron katı (`B3`: 2 raylı ana hat ada peronu + 1 raylı şube kenar peronu).
- **Neden bu şekilde modellendi:** Şube hattı halihazırda bu perondan ayrılır. `B2` aktarma katının öne çıkarılmasının sebebi, istasyondaki 26 yürüyen merdivenin 20'sinin ve 4 asansörün 3'ünün doğrudan `B2-B3` aktarma yükünü taşımasıdır. Mevcut `Kuzey` (1) ve `Güney` (2) çıkışları korunur.

## 02. Seyrantepe

![Seyrantepe M2 ve F3 istasyon yapı kesiti](seyrantepe.svg)

- **Mevcut yapı:** `+87 m` yamaç girişleri (`B1/B2`), `B3` kotunda PAKS'lı NATM ada peronu (`~27 m`), iki kat altında `B4/B5` alt bilet holü ve TEM (O-2) otoyolunu ~7 m alttan geçen yaklaşık 150 m uzunluğunda 3 yaya tüneli ile `F3` viyadük bağlantısı.
- **Neden bu şekilde modellendi:** Eğimli arazi ve TEM O-2 engeli nedeniyle Stadyum/F3 erişimi standart şemanın aksine peronun iki kat altından (`B5`) çözülür. Mevcut 3 giriş (`Polis Lojmanları`, `Seyrantepe`, `Ali Sami Yen Spor Kompleksi / F3`) korunur.

## 03. Atlas Üniversitesi-Vadi (Konsept)

![Atlas Üniversitesi-Vadi viyadük istasyonu konsept kesiti](atlas-vadi.svg)

- **Konsept mimari:** Seyrantepe'den İstanbul Çevre Yolu (O-2) altından ilerleyen tünelin `41.100605, 28.980860` doğu portalında gün ışığına çıkıp `41.100348, 28.977115` batı portalında yeniden yeraltına girdiği `315 m` uzunluğundaki viyadük bölümünün tam ortasında (`41.100476, 28.978987`), iki O-2 otoyol köprüsü arasında ve onların hafifçe altında (`+28 m` ray, `+10 m` vadi tabanından `+18 m` yukarıda) yer alan çelik-cam kemerli M2 ada peronu.
- **Neden bu şekilde tasarlandı:** Saha incelemesi sonucunda hat O-2 otoyol koridoruna alınmıştır. Viyadük altından geçen yollar (Cendere Cd., Selçuklu Cd.) ve Kağıthane Deresi nedeniyle standart orta kolon yerleştirilemeyeceğinden, dış ayakları yolun ve dere kanalının iki yanına oturan **çapraz portal ayak (straddle bent)** taşıyıcı sistemi öngörülür. Çıkış 1 (`Atlas Üniversitesi, Kağıthane Millet Bahçesi, Akşemsettin Parkı, Anadolu Caddesi`) ve Çıkış 2 (`İstinye Üniversitesi, Selçuklu Caddesi`) üniversite kep ikonuyla işaretlenip taşkın eşikli dikey asansör kuleleri ve yatay yaya üst geçitleriyle perona bağlanır.

## 04. Hamidiye (Konsept)

![Hamidiye derin şaft istasyonu konsept kesiti](hamidiye.svg)

- **Konsept mimari:** 3 çıkışa bağlı aç-kapa `B1` bilet holü, eliptik betonarme derin şaft (`-51 m`) ve `6` yüksek hızlı ekspres asansör (çift çekirdek) ile erişilen NATM ada peronu (`+58 m` ray).
- **Neden bu şekilde tasarlandı:** 50 metreyi aşan derinlikte hızlı ekspres asansör çekirdekleri yolculuk süresini kısaltır. Çıkış 1 (`Girne Caddesi`) ve Çıkış 2 (`Haliç Caddesi, Hamidiye Spor Merkezi`) üst sırtta yer alırken Çıkış 3 (`Ferman Caddesi, Hz. Ebubekir Camii`) belirgin kot farkı nedeniyle eğimli yaya galerisiyle ana hole bağlanır.

## 05. Sular İdaresi-Osmanpaşa (Konsept)

![Sular İdaresi-Osmanpaşa derin şaft istasyonu konsept kesiti](sular-idaresi.svg)

- **Konsept mimari:** 3 girişli (`1: Osmanpaşa Cd. / AKOM`, `2: Kemerburgaz Cd.`, `3: İSKİ`) `B1` dağıtım holü, ikiz `4+4` yüksek hızlı ekspres asansör kuleleri ve `-54 m` derinlikte NATM ada peronu (`+32 m` ray).
- **Neden bu şekilde tasarlandı:** Peronun `-54 m` kotunda tutulması Alibeyköy'e inen tünelin pik eğimini `-3,15%` sınırında tutar. Kağıthane Merkez (`~30k/km²`) ve Nurtepe (`~34k/km²`) yoğunluğunu darboğazsız taşımak için tek şaft yerine ikiz `4+4` asansör çekirdeği seçilmiştir.

## 06. Alibeyköy Cep Otogarı

![Alibeyköy Cep Otogarı T5 ve planlanan M2 yapı kesiti](alibeykoy-otogar.svg)

- **Mevcut T5 + proje M2 kararı:** Hemzemin `T5` (`+7 m`) korunur; M2 kutusu 2017 ÇED viyadüğü yerine su geçirimsiz diyafram duvarla yeraltına (`-29 m` / `-14 m` ray, dere altında `-15 m`) ve `+15 m` doğu yamacına alınır.
- **Neden bu şekilde tasarlandı:** 14 Ekim 2026 taşkınında `T5` hattını basan sel suyunun hattın en alçak noktasına (`-15 m`) girmesini önlemek için Çıkış 1 (`T5 / Alibeyköy Cep Otogarı`) `+15 m` pasif yaya üst geçidiyle, Çıkış 2 (`Atatürk Caddesi, Doğu Yamacı`) taşkın kotunun üzerindeki yamaçtan sağlanır.

## 07. Çırçır

![Çırçır M7 ve planlanan M2 istasyon yapı kesiti](circir.svg)

- **Mevcut M7 + proje M2 kararı:** Doğrulanmış `29 m` derinlikteki (`B4`, `12.464 m²`) `M7` ada peronu ve mevcut 3 çıkış (`1: Tevfik Aydeniz Kapalı Spor Salonu / M7`, `2: Alibeyköy İtfaiye Müdürlüğü`, `3: Atatürk Bulvarı`) aynen korunur. **Yeni M2 girişi doğrudan `M7` ile aynı `B1` bilet holü katında** konumlandırılır ve yüksek hızlı aktarma şaftıyla `33 m` aşağıdaki (`-62 m`, `+22 m` ray) `M2` kavernasına iner.
- **Neden M7 ile ortak B1 ve -62 m:** Alibeyköy Deresi altından (`-15 m` ray) `+84 m` Çırçır sırtına `+3,69%` eğimle tırmanıldığında ray kotu `+22 m`'ye ulaşır; M2 girişinin M7 ile aynı `B1` katına alınması ilave cadde kazısını önler ve tek çatı altında aktarma sağlar.

## 08. Vialand (Konsept)

![Vialand iki kotlu derin istasyon konsept kesiti](vialand.svg)

- **Konsept mimari:** İki farklı kottan çalışan istasyon: `+85 m` platosunda Çıkış 1 (**Vialand AVM içi doğrudan giriş**), Çıkış 2 (`Toplu Konutlar, Manzara Sokak`) ve Çıkış 3 (`Leyle-i Kadir Camii`) üzerinden `8` ekspres asansörlü `-71 m` üst şaft VE güneydeki `+33 m` Vialand Vadisi tabanından açılan Çıkış 4 (`Gaziosmanpaşa Cd., Eyüpsultan Şehit Furkan Doğan AİHL, Eyüp Palas Sitesi`, `+1 m` taşkın eşikli **vadi tabanı alt giriş galerisi**, `-19 m` iniş).
- **Neden bu şekilde tasarlandı:** Vialand, `+33 m` vadi tabanını `19 m` örtüyle yeraltından geçebilmek için koridorun en derin istasyonudur (`-71 m`, `+14 m` ray). Çıkış 4 sayesinde vadi tabanındaki yerleşimler tepeye tırmanmadan doğrudan peron katına ulaşır.

## 09. Gaziosmanpaşa (Konsept)

![Gaziosmanpaşa Meydanı ve İETT aktarma merkezi konsept kesiti](gaziosmanpasa.svg)

- **Konsept mimari:** 4 çıkışlı (`1: Gaziosmanpaşa Meydan / Laleli Cd.`, `2: Gaziosmanpaşa Belediyesi / Kültür Merkezi / Eyüp Cd. / İETT Peronları`, `3: T.C. Gaziosmanpaşa İlçe Nüfus Müdürlüğü`, `4: Salihpaşa Cd.`) geniş `B1` ilçe merkezi bilet holü, ikiz `5+5` (`10` adet) ekspres asansör kulesi ve `-69 m` derinlikte geniş NATM ada peronu (`+50 m` ray).
- **Neden bu şekilde tasarlandı:** 400 bini aşan ilçe nüfusu ve İETT aktarma talebi nedeniyle yüksek kapasiteli `B1` dağıtım holü ve ikiz asansör kuleleri gereklidir; `-69 m` derinlik Vialand vadisinden tırmanışı `+3,65%` eğimde tutar.

## 10. Bosna Çukurçeşme

![Bosna Çukurçeşme T4 ve Vizyon M2 yapı kesiti](bosna-cukurcesme.svg)

- **Mevcut T4 + vizyon M2 kararı:** Eski Edirne Asfaltı orta refüjündeki hemzemin `T4` durağı (`0 m`) korunur; `-43 m` (`+72 m` ray) M2 Vizyon kavernası `B1` altgeçidiyle 3 çıkışa bağlanır: Çıkış 1 (`Eski Edirne Asfaltı, 1.Sk`), Çıkış 2 (doğrudan turuncu **`T4` logosu** ile gösterilen orta refüj tramvay aktarması) ve Çıkış 3 (`Şehit Kamil Balkan`).
- **Neden bu şekilde tasarlandı:** `-43 m` derinlik hem Gaziosmanpaşa'dan (`+50 m` ray) rahat tırmanış hem de Adapark (`+73 m` ray) platosuna neredeyse düz geçiş verir; `B1` altgeçidi `T4` işletmesini kesmeden güvenli aktarma sunar.

## 11. 15 Temmuz Mahallesi - Adapark (Konsept)

![15 Temmuz Mahallesi - Adapark istasyonu konsept kesiti](adapark.svg)

- **Konsept mimari:** 4 çıkışlı (`1: 15 Temmuz Mahallesi`, `2: Esenler İlçe AFAD Merkezi / Şehitler Parkı`, `3: Adapark` [tabelada **`23:00 - 09:00 saatleri arasında kapalıdır`** uyarılı park girişi], `4: İBB Bayrampaşa Stadyumu / Şehit Kamil Balkan Cd.`) batık avlulu `B1` holü, 3 kademeli yürüyen merdiven + 4 asansörlü `B2/B3` çekirdeği ve `B4` (`-42 m`, `+73 m` ray) NATM ada peronu.
- **Neden bu şekilde tasarlandı:** Park bitişiğindeki konum yeraltı bilet holüne gün ışığı kazandırır; Adapark'ın gece kapalı olması nedeniyle çıkış tabelasında açık saat kısıtı vurgulanır.

## 12. Esenler Belediye (Konsept)

![Esenler Belediye aç-kapa istasyonu konsept kesiti](esenler-belediye.svg)

- **Konsept mimari:** 4 çıkışlı (`1: T.C. Esenler Belediyesi / Mehmet Akif İnan Cd.`, `2: Cengiz Topel Cd. / Fidan Demircioğlu Ortaokulu`, `3: Evlendirme Dairesi / Köyiçi Cd. / Mehmet Akif Ersoy Cd.`, `4: Çinçindere Cd.`) geniş `B1` kent meydanı bilet holü, `16` yürüyen merdiven (`8+8`) + `4` asansörlü `B2` dağıtım arakatı ve diyafram duvarlı `B3` (`-30 m`, `+40 m` ray) aç-kapa ada peronu.
- **Neden bu şekilde tasarlandı:** Turgut Reis (`~71k/km²`), Atışalanı (`53k/km²`) ve Birlik (`42k/km²`) yoğunluklarını asansör darboğazı olmadan bol yürüyen merdivenli bir aç-kapa kutuyla taşır.

## 13. Bağcılar Çiftlik (Konsept)

![Bağcılar Çiftlik vadi tabanı istasyonu konsept kesiti](bagcilar-ciftlik.svg)

- **Konsept mimari:** Vadi tabanında (`+41 m`) su geçirimsiz diyafram duvarlı sığ aç-kapa istasyon (`B1` bilet holü + `B2` `-25 m` / `+16 m` ray ada peronu, `12` YM + `4` asansör) ve 3 çıkışın tamamında (`1: Mehmet Akif Blv. / Dökümcüler Millet Bahçesi / Osmangazi A.L.`, `2: Birlik Cd.`, `3: Fatih Cd. / Bağcılar GSİM`) **`+0,9 m` yükseltilmiş sel eşiği & drenaj ızgarası**.
- **Neden bu şekilde tasarlandı:** Beş yüksek yoğunluklu mahalleye (`42k-60k/km²`) yalnızca 2 yeraltı katıyla hızlı erişim verirken vadi tabanı yüzey akışı riskine karşı her cadde ağzını korur.

## 14. Kirazlı

![Kirazlı M3, M1B ve Vizyon M2 aktarma merkezi yapı kesiti](kirazli.svg)

- **Mevcut M3/M1B + vizyon M2 kararı:** Ortak `B1` bilet holü ve mevcut 5 çıkış (`1: Engelliler Sarayı / M1B`, `2: Kirazlı Mahallesi`, `3: Ahmet Yesevi Cd. / M3`, `4: Mevlana Cd. / Mevlana Parkı`, `5: Kazım Karabekir Mahallesi`) aynen korunur. `M1B` ve `M3` hatları bu istasyonda paralel konumlandığı ve **`M3 -> M2` aktarma talebi `M1B -> M2` talebinden belirgin biçimde yüksek olacağı için, M2 giriş ve öncelikli aktarma holü doğrudan `M3` ile aynı `B2` (`22 m`) katına** yerleştirilir; `M2` peronu hemen altta `B3` (`-27 m`, `+13 m` ray) kotunda `M1B`'ye yanal bitişik konumlanır.
- **Neden M3 B2 katından giriş:** Yolcular `M3` peronundan kat değiştirmeden yatay koridorla `M2` aktarma holüne geçer; `M1B` bağlantısı da kısa bir kat geçişiyle tamamlanır ve Bağcılar Çiftlik'ten gelen `-0,22%` düz profil bozulmaz.
