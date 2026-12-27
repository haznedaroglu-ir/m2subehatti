# İstasyon Yapıları ve Tasarım Gerekçeleri (Etap 1/3)

**Türkçe** | [English](istasyon-yapilari-en.md) | [Ana README](../README.md)

Bu klasör, M2 Sanayi Mahallesi - Çırçır (+ Kirazlı Vizyon) koridorundaki ilk etap yapı kesitlerini ve bu kesitlerin neden bu şekilde kurgulandığını belgeler.

## Neden ilk etapta bu 6 istasyon?

Etap 1/3 yalnızca **mevcut çalışan istasyonları** (`Sanayi Mahallesi`, `Seyrantepe`) ve **mevcut raylı sistemlerle aktarma düğümlerini** (`Alibeyköy Cep Otogarı`, `Çırçır`, `Bosna Çukurçeşme`, `Kirazlı`) kapsar. Yeni planlanan ara istasyonlar (`Atlas Üniversitesi-Vadi`, `Hamidiye`, `Sular İdaresi-Osmanpaşa`, `Vialand`, `Gaziosmanpaşa`, `15 Temmuz Mahallesi - Adapark`, `Esenler Belediye`, `Bağcılar Çiftlik`) mevcut bir raylı yapıya bağlanmadığından Etap 2/3 ve 3/3'e bırakılmıştır.

Bu sıralamanın pratik nedeni açıktır: koridorun düşey profilini ve istasyon kutularının sınır koşullarını önce halihazırda yer altında veya hemzeminde duran yapılar belirler. Mevcut M2, M3, M1B, M7, T4, T5 ve F3 yapıları sabitlendiğinde, yeni M2 peronlarının hangi kotta ve hangi aktarma katıyla çalışacağı netleşir.

## Çizim kuralları ve veri şeffaflığı

- **Kesintisiz çizgiler** mevcut ve işletmedeki yapıları, **kesikli yeşil çizgiler** ise İBB proje veya kişisel vizyon kapsamındaki yeni M2 yapılarını gösterir.
- **Doğrulanmış derinlikler** doğrudan yazılır: `M7 Çırçır (29 m)`, `M3 Kirazlı (22 m)`, `T4 Bosna Çukurçeşme (0 m)`, `T5 Alibeyköy Cep Otogarı (0 m)`.
- **Resmi metrajı kamuya yayımlanmamış mevcut derinlikler** tahmin olduğu belli edilecek şekilde `~` işareti ve doğrulanmış kat koduyla verilir: `Sanayi M2 (B3 · ~28 m)`, `Seyrantepe M2 (B3 · ~27 m)`, `Kirazlı M1B (B3 · ~28 m)`. Resmi İBB/Metro İstanbul kesin proje kesitleri kamuya açık olmadığından bu üç istasyonda kesin metre uydurulmamıştır.
- Tüm kesitler web uygulamasındaki `Yapı` sekmesinde kullanılan SVG dosyalarının bağımsız kopyalarıdır.

| İstasyon | Mevcut Hat | Yeni M2 Etabı | Doğrulanmış / Proje Derinliği | Dosya |
|---|---|---|---|---|
| 01. Sanayi Mahallesi | M2 (Ana Hat + Şube) | Mevcut | `B3 · ~28 m` (M2 aralığı 15-45 m) | [`sanayi.svg`](sanayi.svg) |
| 02. Seyrantepe | M2 + F3 | Mevcut | `B3 · ~27 m` (M2) · `B5` O-2 altgeçidi | [`seyrantepe.svg`](seyrantepe.svg) |
| 06. Alibeyköy Cep Otogarı | T5 | İBB Proje | `T5: 0 m` · `M2: -29 m` (`-14 m` ray) | [`alibeykoy-otogar.svg`](alibeykoy-otogar.svg) |
| 07. Çırçır | M7 | İBB Proje | `M7: 29 m` (B4) · `M2: -62 m` (`+22 m` ray) | [`circir.svg`](circir.svg) |
| 10. Bosna Çukurçeşme | T4 | Vizyon | `T4: 0 m` · `M2: -43 m` (`+72 m` ray) | [`bosna-cukurcesme.svg`](bosna-cukurcesme.svg) |
| 14. Kirazlı | M3 + M1B | Vizyon | `M3: 22 m` · `M1B: B3 ~28 m` · `M2: -27 m` | [`kirazli.svg`](kirazli.svg) |

---

## 1. Sanayi Mahallesi

![Sanayi Mahallesi M2 istasyon yapı kesiti](sanayi.svg)

- **Mevcut yapı:** Üstte aç-kapa bilet holü (`B1`) ve aktarma arakatı (`B2`), altta ise NATM tünel yöntemiyle kazılmış üç raylı peron katı (`B3`). Yenikapı - Hacıosman ana hattı 2 raylı bir ada peronunda, Seyrantepe (proje kapsamında Çırçır - Kirazlı) şube hattı ise bitişik 1 raylı kenar peronunda çalışır.
- **Neden bu şekilde modellendi:** Sanayi Mahallesi yeni bir kazı gerektirmez; şube hattı halihazırda bu perondan ayrılır. Kesitte `B2` aktarma katının öne çıkarılmasının sebebi, istasyondaki 26 yürüyen merdivenin 20'sinin (6 giriş + 20 peron) ve 4 asansörün 3'ünün doğrudan `B2` ile `B3` arasında yüksek hacimli ana hat - şube aktarması taşımasıdır.
- **Veri notu:** M2 hattının 2009 kesimindeki istasyonlar için resmi kesin derinlik metrajı yayımlanmadığından, hattın genel 15-45 m aralığı ve üç yeraltı katı (`B1-B3`) referans alınarak `~28 m` notu düşülmüştür.

## 2. Seyrantepe

![Seyrantepe M2 ve F3 istasyon yapı kesiti](seyrantepe.svg)

- **Mevcut yapı:** Seyrantepe yamacında (`+87 m`) aç-kapa `B1/B2` üst girişleri, `B3` kotunda PAKS'lı NATM ada peronu (`2 ray`), bunun iki kat altında `B4` alt arakatı ve `B5` alt bilet holü yer alır. Doğu-batı yönündeki TEM (O-2) otoyolunun diğer tarafında ise viyadük üstündeki `F3` (Vadistanbul füniküleri) ve Ali Sami Yen Stadyumu bulunur.
- **Neden bu şekilde modellendi:** Seyrantepe, standart "üstte bilet holü, altta peron" şemasına uymayan eğimli arazi istasyonudur. Maç günlerinde TEM O-2 otoyolunu yüzeyden geçmek mümkün olmadığından Stadyum ve F3 bağlantısı peronun iki kat altındaki `B5` bilet holünden açılmış, otoyolun ~7 m altından geçen yaklaşık 150 m uzunluğunda 3 yaya tüneliyle bağlanmıştır. Kesit bu ters kot ilişkisi nedeniyle 5 yeraltı katı (`B1-B5`) ve otoyol eğimiyle birlikte çizilmiştir.
- **Veri notu:** `M2` peron derinliği resmi kayıtlarda yayımlanmadığından `B3 · ~27 m` olarak işaretlenmiştir; 14 yürüyen merdiven (`7+7`), 5 asansör (`3+2`) ve O-2 altı yaya tüneli geometrisi kamuya açık teknik kaynaklara dayanır.

## 3. Alibeyköy Cep Otogarı

![Alibeyköy Cep Otogarı T5 ve planlanan M2 yapı kesiti](alibeykoy-otogar.svg)

- **Mevcut yapı + proje kararı:** Hemzemin `T5` tramvay durağı `+7 m` kotundaki Alibeyköy Deresi taşkın düzlüğünde, `+4 m` kotundaki dere yatağının hemen yanında yer alır. 2017 ÇED raporunda bu kesimin viyadük / yüzey yaklaşımıyla geçilmesi öngörülmüş olsa da bu projede M2 hattı tamamen yeraltına alınmıştır (`-29 m` derinlik, `-14 m` ray kotu, dere altında `-15 m` ve `19 m` örtü).
- **Neden yeraltına ve doğu yamacına alındı:** İki zorunlu mühendislik gerekçesi vardır:
  1. **Eğim dengelemesi:** Bir önceki `Sular İdaresi-Osmanpaşa` istasyonu `+86 m` zemin kotundadır. Aradaki `71 m` kot farkını ağır raylı sistem sınırı olan `%4,0` altında tutabilmek için Sular İdaresi `-54 m` derin şafta (`+32 m` ray), Alibeyköy ise `-29 m` derinliğe (`-14 m` ray) indirilir; böylece pik eğim `-3,15%` seviyesinde kalır ve TBM tüneli Alibeyköy Deresi'ni `19 m` örtüyle güvenle geçer.
  2. **14 Ekim 2026 taşkın dersi:** 14 Ekim 2026 sağanağında Alibeyköy Deresi taşarak `T5` hattını ve otogar düzlüğünü su altında bırakmıştır. Hattın en alçak noktası olan `-14/-15 m` kotundaki M2 tünellerine su girmemesi için istasyonun ana diyafram kutusu, tüm havalandırma bacaları, acil çıkışlar ve jeneratörler `+7 m` ovası yerine `+15 m` kotundaki doğu yamacına çekilmiştir. `T5` aktarması sel kotunun üstünden geçen `+14-15 m` pasif yaya üst geçidiyle çözülür; dere altındaki `-15 m` en alçak noktada yedek enerjili drenaj pompa haznesi ayrılır.

## 4. Çırçır

![Çırçır M7 ve planlanan M2 istasyon yapı kesiti](circir.svg)

- **Mevcut yapı + proje kararı:** İşletmedeki `M7` istasyonu (`2020`, `12.464 m²`), `+84 m` zemin kotunda aç-kapa `B1` bilet holü (`14` yürüyen merdiven, `9` asansör; Giriş 1-2'de `2x2`, Giriş 3'te `3` asansör çekirdeği) ve `B4` kotunda `29 m` derinlikte (İBB Açık Veri ile doğrulanmış) PAKS'lı ada peronuna sahiptir.
- **Neden 2017 ÇED'deki 42 m yerine -62 m seçildi:** Alibeyköy Cep Otogarı'nın viyadük yerine `-14 m` ray kotunda yeraltına alınmasıyla tünel, Alibeyköy Deresi'nin altından (`-15 m` ray) çıkıp Çırçır sırtına (`+84 m`) tırmanır. `%4,0` eğim sınırını aşmamak için tırmanış `+3,69%` eğimde tutulur; bu geometri M2 peronunu `+22 m` ray kotuna, yani zemin yüzeyinden `-62 m` derinliğe yerleştirir.
- **Aktarma çözümü:** M2 kavernası mevcut M7 peronunun `33 m` altında kaldığı için M7 tünel zarfıyla fiziksel çakışma oluşmaz. İki hat, `M7`'nin mevcut `B1/B2` katlarına bağlanan yüksek hızlı düşey asansör çekirdeğiyle bütünleştirilir ve Atatürk Bulvarı, İtfaiye ve Spor Salonu çıkışları ortak kullanılır.

## 5. Bosna Çukurçeşme

![Bosna Çukurçeşme T4 ve Vizyon M2 yapı kesiti](bosna-cukurcesme.svg)

- **Mevcut yapı + vizyon kararı:** Eski Edirne Asfaltı orta refüjündeki hemzemin `T4` tramvay durağı (`+115 m` zemin, `0 m` derinlik, 1 ada peronu, 2 ray) aynen korunur. Vizyon Uzatması kapsamındaki M2 istasyonu `-43 m` derinlikte (`+72 m` ray) derin tünel ve şaft istasyonu olarak konumlanır.
- **Neden -43 m derinlik ve B1 altgeçit:** Bir önceki `Gaziosmanpaşa` istasyonu, Vialand vadisinden (`+33 m`) çıkarken eğimi `+3,65%` sınırında tutabilmek için `-69 m` derin şaftta (`+50 m` ray) yer alır. Bosna Çukurçeşme'nin `+72 m` ray kotunda (`-43 m`) tutulması hem Gaziosmanpaşa'dan yumuşak bir tırmanış sağlar hem de bir sonraki `15 Temmuz Mahallesi - Adapark` (`+73 m` ray) platosuna neredeyse düz geçiş verir. Cadde ortasındaki `T4` işletmesini kesintiye uğratmamak için iki kaldırım (`Eski Edirne Asfaltı` ve `Cengiz Topel Cd.`) ile orta refüj turnikeleri yeni bir `B1` yeraltı ortak bilet holünde birleştirilir.

## 6. Kirazlı

![Kirazlı M3, M1B ve Vizyon M2 aktarma merkezi yapı kesiti](kirazli.svg)

- **Mevcut yapı + vizyon kararı:** Kirazlı, halihazırda aç-kapa yöntemle yapılmış iki katlı bir aktarma merkezidir. Kuzeyde iki gün ışığı galerisi (*galeri boşluğu*) barındıran ortak `B1` bilet holü 5 cadde girişini birbirine bağlar (`M3`: 12 YM + 3 asansör; `M1B`: 12 YM + 2 asansör). Doğrulanmış `22 m` derinlikteki `M3` ada peronu `B2` katında, `M1B` ada peronu ise bir kat altta `B3` katındadır (`~28 m`, kesin metre kamuya yayımlanmamış).
- **Neden M1B'nin altına değil B3 kotunda yanal bitişik konumlandı:** `M3` (`B2`) ve `M1B` (`B3`) halihazırda üst üste oturduğundan, M2 Vizyon hattını `M1B`'nin altına (`B4`, `-38/-40 m`) gömmek hem Bağcılar Çiftlik'ten (`+16 m` ray) gelen düz inişi bozar hem de yolculara gereksiz yere 4 katlı derin bir aktarma yüklerdi. Bunun yerine M2 Vizyon peronu (`-27 m`, `+13 m` ray, 1 ada peronu) `M1B` ile aynı `B3` kotunda **yanal bitişik** konumlandırılmıştır. Böylece `M1B` tünel zarfıyla çakışmadan mevcut ortak `B1` bilet holüne ve `B2` ücretsiz aktarma koridoruna kısa düşey çekirdeklerle bağlanır.
