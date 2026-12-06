# Pofi: Buz Köyü — oynanış dengesi rehberi

Dengeyi artık biz yapıyoruz (2026-11-09; rehber önce Mustafa için yazılmıştı). Unity'ye geçiş, oyun dengesi bittikten sonra yapılacak; denge çalışması web sürümünde yapılır ve sonuç Unity'ye olduğu gibi taşınır. Değişikliklerin günlüğü en alttaki "Denge günlüğü" bölümündedir.

## 1. Elindeki dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `docs/denge/level-tablosu.csv` | 1000 levelin her biri için bir satır. Excel'de doğrudan açılır (Türkçe ayar, noktalı virgül). |
| `docs/denge/zorluk-egrisi.svg` | En kısa çözümün level boyunca grafiği; tarayıcıda açılır. Noktaların rengi zorluk sınıfını gösterir. Koyu çizgi 25 levellik ortalamadır. Mavi kesikli çizgiler grid büyümesini, turuncu çizgiler yeni mekaniğin geldiği leveli işaretler. |
| `tools/level-stats.mjs` | Tabloyu ve grafiği yeniden üretir (yaklaşık 15 saniye). |
| `tools/gen-levels.mjs` | 1000 leveli yeniden üretir ve her birini çözücüyle doğrular. `node tools/gen-levels.mjs 1000 --jobs 8` ile 8 işleme bölünür: yaklaşık 30 dakika (tek işlemde 85 dakika). |
| `tools/oynanis-analizi.mjs` | Leveller değişmez. En kısa çözümde kullanılmayan mekanik, kaya kullanımı, geri dönüş hamlesi ve doluluk oranını dilim dilim yazar. 2 saniye. |
| `tools/ilk-saat.html` | Tarayıcıda (yerel sunucu). Boş kayıtla yeni oyuncu gibi ilk N leveli oynar; karşısına çıkan pencereleri, bildirim noktalarını ve coin/kar tanesi/ipucu durumunu level level yazar. 40 level yaklaşık 5 dakika. Oyuncunun kaydı sonunda geri yüklenir. |
| `tools/ilerleme-sim.mjs` | Oyun değişmez, yalnızca config okunur. Kar tanesi akışını 1000 level boyunca üç oyuncu temposunda simüle eder: köy Lv5, Lv8, Lv12 ve bütün yapıların Lv5 olduğu level, harcanmadan kalan kar tanesi. `--carpan X` yapıların 4. ve 5. seviye maliyetlerini X ile çarparak dener. 1 saniyeden kısa. |
| `tools/ekonomi-sim.mjs` | Oyun değişmez. 1000 level boyunca coin gelirini kaynağa göre (level, kakao, günlük ödüller…) ve bütün tek seferlik coin harcamalarının toplamını yazar; reklamsız ve reklamlı iki senaryo. `--kakao X` kakao gelirini X ile çarparak dener. ~3 saniye. |
| `tools/zorluk-analizi.mjs` | Her level için derin zorluk ölçüsü: tuzak oranı, arama yükü, en kısa çözüm sayısı, dar geçitler. Çıktı `docs/denge/zorluk-analizi.json` (yaklaşık 1 dakika). |

### Tablonun sütunları

- **Grid / Hücre:** Tahtanın boyutu ve hücre sayısı.
- **Zorluk:** kolay, orta, zor, çok zor. Zor ve çok zor levellerde hamle sınırı vardır.
- **En kısa çözüm:** Leveli bitiren en az hamle; 3 yıldız bu sayıyla alınır.
- **Hamle sınırı:** Bu sayıdan fazla hamlede level kaybedilir. Boşsa sınır yoktur.
- **2 yıldız için en fazla hamle:** Bunu aşan oyuncu 1 yıldız alır.
- **Balık, Kaya:** Tahtadaki sayılar.
- **Tahtadaki mekanikler / Çözümde kullanılanlar:**
  - Tahtaya konan her şey çözümde kullanılmak zorunda değil.
  - İkisi arasındaki fark, "süs olarak duran" mekanikleri gösterir. Bkz. bölüm 5.
- **Yeni mekanik:** O levelde tanıtım penceresiyle gelen mekanik.
- **Durum sayısı:** Oyuncunun o tahtada ulaşabileceği farklı konum sayısı (5000'de kesilir). Bulmacanın ne kadar "geniş" olduğunun kaba ölçüsüdür. Küçük sayı, az seçenek ve kolay okunan tahta demektir; 5000 ise çok geniş, keşif isteyen tahta.
- **Coin:** 3 yıldızla, köy bonusu olmadan kazanılan coin.

## 2. Nasıl denenir

- **Canlı sürüm:** https://thorehan.github.io/pofi-buz-koyu/
- **İstediğin leveli aç:** Adresin sonuna `?oyna=250` ekle (https://thorehan.github.io/pofi-buz-koyu/?oyna=250). Ana sayfadaki "Oyna" düğmesi o leveli açar. Kazanınca kayıttaki ilerleme o levelin bir sonrasına geçer.
- **Etkinlik teması:** `?etkinlik=valentine`. Tema adları `js/config.js` içindeki `EVENT_THEMES` listesinde.
- **Köyde saat:** `?saat=20` (köylülerin saat rutini için).
- Parametreler birleştirilebilir: `?oyna=140&etkinlik=lantern`.
- **Kendi bilgisayarında:** Proje klasöründe `python -m http.server 5174` çalıştır, tarayıcıda `http://localhost:5174/?oyna=…` aç.

## 3. Leveller nasıl oluşuyor

Leveller elle çizilmiyor, bir üretici kurallara göre oluşturuyor (`js/engine.js`, "level üreticisi" bölümü). Her level için sırasıyla:

1. Level numarasından grid boyutu, zorluk sınıfı, hedef hamle aralığı, mekanikler ve balık sayısı belirlenir (`levelSpec`).
2. Rastgele tahtalar denenir: önce kayalar, sonra mekanikler, Pofi ve balıklar yerleştirilir (`buildCandidate`).
3. Her aday çözücüyle çözülür. Kabul edilmesi için şunlar gerekir:
   - en kısa çözüm hedef aralıkta olmalı;
   - yeni mekanik gerçekten gerekli olmalı, yani o mekanik kaldırılınca çözüm bozulmalı ya da uzamalı.
4. Zor ve çok zor levellere hamle sınırı eklenir (`finalize`).

Aynı level numarası her zaman aynı tahtayı verir; üretim rastgele görünür ama tekrarlanabilir.

## 4. Ayar haritası: neyi nereden değiştirirsin

### `js/engine.js`

| Ayar | Nerede | Şu anki değer | Etkisi |
|---|---|---|---|
| Grid büyümesi | `GRID` | 3×4 (1) → 8×11 (800), 13 adım | Tahtanın hangi levelde büyüyeceği |
| Mekaniklerin geldiği leveller | `STAGES` | kar 4, kasa 9, su 17 … Pipi 500 | Her yeni mekaniğin başladığı level ve yanında gelen mekanikler |
| Karışık levellerin başlangıcı | `MIX_FROM` | 136 | Bu levelden sonra mekanikler karışık gelir |
| Tanıtım bloğu | `INTRO_BLOCK` | 8 | Yeni mekanik kaç level boyunca tek başına gelir (136'dan sonrası için) |
| En yeni mekaniğin sıklığı | `levelSpec` içinde "100 level, %35" | %35, 100 level | Yeni açılan mekaniğin karışık levellerde öne çıkma oranı ve süresi |
| Zorluk sırası | `PATTERN` | kolay, kolay, orta, kolay, orta, orta, zor, kolay, orta, çok zor | Her 10 levelin zorluk ritmi. İlk 10 level ve mekanik tanıtımlarının ilk 2 leveli her zaman kolaydır. |
| Hedef hamle aralığı | `levelSpec` içindeki `lo, hi` | 1–1 (L1) … 5–9 (500+) | En kısa çözümün hangi aralıkta olacağı; zorluk sınıfı bu aralığa eklenir (orta +1, zor +1/+2, çok zor +2/+2) |
| Balık sayısı | `levelSpec` içindeki `fish` | 1–3, büyük tahtada 1–4 | |
| Kaya yoğunluğu, nesne sayıları | `buildCandidate` | kaya %14–24 (küçük tahtada %8–18), nesneler alanla ölçeklenir | Tahtanın kalabalığı |
| Hamle sınırı | `finalize` | zor: en kısa + en az 3 (ya da %50); çok zor: en kısa + en az 2 (ya da %35) | Kaybetme baskısı |
| Yıldız eşikleri | `starsFor` | 3★ = en kısa; 2★ = en kısa + en az 2 (ya da %50) | Yıldız toplamanın zorluğu |

### `js/config.js`

| Ayar | Nerede | Etkisi |
|---|---|---|
| Level coin'i, yıldız coin'i, ipucu fiyatları, devam hakkı | `ECON` | Ekonominin temeli |
| Mekanik tanıtım yazıları | `INTRO` | "YENİ" penceresinde çıkan metinler |
| Yapı maliyetleri (kar tanesi) ve bonusları | `BUILDINGS` | Köyün ilerleme hızı |
| Köy seviyeleri ve ödülleri | `VILLAGE_LEVELS` | |
| Günlük ödüller | `DAILY_REWARDS` | |
| Kakao satışı | `COCOA` | Pasif gelir |
| Etkinlik jetonu, ödül yolu, dükkân | `EVENT_TOKENS`, `EVENT_TRACK`, `EVENT_SHOP` | Haftalık etkinliğin temposu |
| Yıldız sandığı (her kaç yıldızda bir, ödüller) | `STAR_CHEST` | 3 yıldız yapmanın değeri |
| Tekrar oynama ödülü (yalnız yeni yıldızlar) | `REPLAY` | Eski levellere dönme isteği; tekrar tekrar coin toplanmasını engeller |
| Başarımlar ve kademe ödülleri | `ACHIEVEMENTS`, `ACH_REWARD` | Uzun vadeli hedefler |
| Harita bölgeleri | `MAP_REGIONS` | Haritadaki bölge adları ve renkleri |

### Değişiklikten sonra

1. Leveller etkilendiyse: `node tools/gen-levels.mjs 1000 --jobs 8` (yaklaşık 30 dakika). Üretici çözülemeyen bir level üretirse hata verip durur.
2. `node tools/level-stats.mjs` ile tabloyu ve grafiği yenile.
3. Eğrinin yeni hâline bak; birkaç kritik leveli `?oyna=N` ile oyna.

**Dikkat:** Üreticideki bir değişiklik genellikle değişen noktadan sonraki bütün levellerin içeriğini değiştirir, çünkü rastgele sayı sırası kayar. Oyun yayımlanmadan önce bu sorun değil; yayından sonra mevcut levellerin değişmemesi için ayrı bir yöntem gerekir.

**Tek bir leveli elle düzeltmek:** Şu an bunun için bir yol yok; leveller yalnızca üreticiden geliyor. Gerekirse belirli levellerin elle çizilmiş hâlini koyabileceğin bir "level düzeltme" dosyası ekleyebilirim.

## 5. Veriden ilk gözlemler

Bunlar karar değil, bakılacak yerler.

| Level | Ortalama en kısa çözüm | En fazla | Zor + çok zor | Tahtada olup çözümde kullanılmayan mekanikli level |
|---|---|---|---|---|
| 1–100 | 4,7 | 7 | 13 | 18 |
| 101–200 | 5,8 | 9 | 18 | 42 |
| 201–300 | 6,7 | 9 | 18 | 65 |
| 301–400 | 6,9 | 10 | 20 | 63 |
| 401–500 | 7,1 | 13 | 18 | 65 |
| 501–600 | 7,6 | 11 | 20 | 62 |
| 601–700 | 7,5 | 11 | 20 | 65 |
| 701–800 | 7,8 | 11 | 20 | 67 |
| 801–900 | 7,8 | 11 | 20 | 65 |
| 901–1000 | 7,9 | 11 | 20 | 63 |

1. **Zorluk 500'den sonra düzleşiyor.** Ortalama en kısa çözüm 7,5–7,9 arasında kalıyor. Zorluğu bundan sonra yalnızca büyüyen grid ve karışan mekanikler taşıyor.
2. **Süs olarak duran mekanikler:** 200'den sonra her 100 levelin yaklaşık üçte ikisinde tahtada olup çözümde kullanılmayan bir mekanik var. Karışık levellerde yalnızca ilk mekaniğin gerekli olması şartı aranıyor, diğerleri tahtada kalabiliyor. Oyuncunun kafasını karıştırabilir de, tahtaya zenginlik de katabilir; bakılması gereken bir nokta.
3. **Sert düşüşler:** Çok zor bir levelden hemen sonraki kolay levelde en kısa çözüm 9–13'ten 4–5'e iniyor. Bu, 10'luk zorluk ritminin bilinçli bir "nefes alma" anı. Ama 484. level gibi 13'ten 5'e inen yerler fazla sert olabilir. Toplam 16 böyle düşüş var: 138, 188, 358, 418, 484, 574, 604, 636, 684, 728, 734, 801 …
4. **Yeni mekanik girişleri** her zaman 2 kolay levelle başlıyor; grafikte turuncu çizgilerden hemen sonra eğri kısa bir süre iniyor.

## 6. Önerini iletmek

- **Tabloda not:** Tabloya bir "not" sütunu ekleyip işaretlediğin levelleri ve beklediğin değişikliği yazabilirsin.
- **Doğrudan değişiklik:** Yukarıdaki değerleri doğrudan değiştirip levelleri yeniden üretebilirsin.
- Bunlar için kod yazmak gerekirse ya da üreticiye yeni bir kural lazımsa (örneğin "çok zor levelden sonraki level en fazla 3 hamle kısa olsun"), ne istediğini yazman yeterli.

## Yan yollar ve oynanış verisi

Yan yollar haritada her 15 levelde bir çıkan isteğe bağlı bulmacalardır; ana yolu kapatmaz. Üç hedef türü var: Eve dön, Kasayı yerleştir, Buzları kır.

- Leveller `data/goals.json` dosyasındadır, `node tools/gen-goals.mjs` ile yeniden üretilir. Adet, sıklık ve ödül `js/config.js` içindeki `SIDE_LEVELS` ve `SIDE_REWARD` değerleridir. Boyut ve en kısa çözüm bandı üretim aracının içindedir.
- Şu anki 40 bulmaca yalnızca çözülebilirlik ve en kısa çözüm bandıyla doğrulandı. Eğlence ve zorluk açısından elden geçirilmedi.
- Döner tablanın üstündeki ok artık bir sonraki hamlenin çıkışını gösteriyor. Döner tablalı levelleri biraz kolaylaştırmış olabilir.

Oynanış verisi: test oyuncusu Ayarlar > Oynanış verisi'nden CSV indirir. Level başına deneme, bitirme, hamlesi biten, yarıda bırakma, baştan alma, ipucu, rota, ek hamle, çıkmaz, süre ve en iyi hamle içerir. Usta levelleri `U1`, yan yollar `Y1` gibi yazılır. Veri cihazda durur, kendiliğinden hiçbir yere gitmez.

## Sipariş panosu ve boşta üretim

Köylüler her gün 3 sipariş verir. Siparişler, sen yokken üreten iki yapıdan karşılanır: kakao standının fincanı ve iskelenin balığı. Ayarlar `js/config.js` içindeki `ORDERS` nesnesinde.

- `coinPer`: birim başına ödenen coin (fincan 9, balık 25). Karşılaştırma için stantta fincan 5 coin'den satılır (tariflerle artar). İskele balığının başka bir coin karşılığı yok.
- `min`/`max`/`capShare`: sipariş adedi. Adet, yapının birikim sınırının `capShare` katını geçmez, böylece her sipariş bir dolumda karşılanabilir.
- `friendPts`: teslim başına dostluk puanı. `bonusFlakes`: günün üç siparişi de bitince verilen kar tanesi.
- Ölçü: bir sipariş yaklaşık bir-iki level ödülü kadar olmalı. Boşta kazanç level oynamaktan daha kârlı olmamalı, yoksa bulmaca değer kaybeder.

## Köy festivali (aylık)

Her ay bir tema gelir. Köy, stanttaki kakaoyu, iskelenin balığını ya da coin'i bağışlayarak puan toplar. Ayarlar `js/config.js` içindeki `FESTIVAL` nesnesinde.

- `points`: fincan 1, balık 4 puan. `coinPerPt`: 10 coin 1 puan; coin düğmesi bir seferde `coinStep` (200) verir.
- `stages`: 150, 400 ve 800 puan. Son aşama oyuncunun sahip olmadığı bir tüccar süsünü verir; hepsine sahipse `rareCoins` verilir.
- Siparişler için gereken kakao ve balık bağışa gitmez.
- Ölçü: festival, yapılar ve projeler bittikten sonra coin'in gideceği bir yer. Son aşama ayda birkaç gün düzenli köy ziyaretiyle bitebilmeli, tek oturumda bitmemeli.


## 7. Zorluk sınıfları gerçek zorluğa bağlandı (2026-11-09)

**Sorun (ölçüm):** 500'den sonra "kolay" ile "çok zor" leveller neredeyse aynıydı: en kısa çözüm 7,3 ile 8,7, arama yükü 75 ile 121 konum, tuzak oranı %14 ile %15. Zor levellerin arama yükü çok zordan bile yüksekti. Kolay etiketli 200 levelin 43'ü en zor %30'daydı. Zorluğu ayıran neredeyse yalnızca hamle sınırıydı. 450'den sonra en kısa çözüm 7-8'de düzleşiyordu.

**Zorluk puanı** (`difficultyOf`, `js/engine.js`): log2(arama yükü + 1) + 6 × tuzak oranı + (tek doğru yolsa 0,5).
- **Arama yükü:** En kısa çözümden daha kısa mesafedeki farklı konum sayısı; çözümü bulmadan önce düşünülebilecek konumlar.
- **Tuzak oranı:** Ulaşılabilen konumların ne kadarından artık kazanılamıyor.

**Sınıf hedefleri** (`tierTarget`): 136'dan sonra, mekanik tanıtım blokları hariç. t = (n − 136) / 864, yani 136'da 0, 1000'de 1.

| Sınıf | Puan | Tuzak oranı | Diğer |
|---|---|---|---|
| Kolay | ≤ 5 + t | | |
| Orta | 5,5 + 0,5t ile 7,5 + t | | |
| Zor | 7,5 + t ile 11 + t | %12 ile %80 | |
| Çok zor | 8,5 + 1,5t ile 12,5 + 1,5t | %15 ile %88 | en fazla 2 en kısa çözüm |

Ölçek 2026-11-09'daki 1000 levelin dağılımından alındı: kolay yaklaşık alt %30, zor üst %30, çok zor üst %15.

**Üretici:**
- Hamle bandına uyan adaylardan sınıf hedefine gireni seçer.
- 120 ölçümde giren aday yoksa hedefe en yakını alır.
- Bu yalnızca `tools/gen-levels.mjs` ile açıktır (`balance: true`). Oyun içinde üretilen günlük bulmaca ve etkinlik levelleri hız için eskisi gibi kalır.

**Hamle bantları:**
- 700'den sonra zor ve çok zor levellerde en uzun çözüm +1.
- Çok zordan hemen sonraki kolay levelde en kısa çözüm +1 (yumuşak iniş).

**Değişmeyenler:**
- İlk 135 level aynen kaldı.
- Grid büyümesi, mekaniklerin geliş levelleri, zorluk ritmi, yıldız ve hamle sınırı formülleri değişmedi.
- 1000'den sonraki leveller oyun içinde üretilir ve sınıf hedefi kullanmaz (hız için).

**Sonuç (136-1000, 586 level değişti, üretim 85 dk):**

| Sınıf | Puan eski → yeni | Arama yükü | Tuzak oranı | Tek doğru yol |
|---|---|---|---|---|
| Kolay (358) | 6,7 → 5,1 | 56 → 23 | %2 → %0 | 236 → 242 |
| Orta (338) | 7,6 → 6,9 | 87 → 69 | %4 → %0 | 199 → 224 |
| Zor (87) | 7,8 → 9,1 | 105 → 124 | %0 → %26 | 50 → 51 |
| Çok zor (82) | 7,7 → 10,0 | 99 → 122 | %7 → %44 | 54 → 68 |

Değerler ortanca.
- Kolay etiketli olup en zor %30'a düşen level: 77/358 → 6/358.
- Zor ya da çok zor olup en kolay %30'a düşen level: 36/169 → 4/169.
- Zor ve çok zor levellerin ilk hamlelerinden ortalama %9'u tuzağa götürüyor (eskiden %3). 169 zor levelin 30'unda en az bir ilk hamle tuzak.
- 100'lük dilimlerde zor + çok zor ortalaması 200'lerde 7,3, 900'lerde 10,3; kolaylar 5 civarında düz kalıyor. Ritim artık "nefes alma + tepe" testere dişi.
- Genel ortalama geç oyunda eskisinden düşük (900'ler 8,5 → 7,1): kolay ve orta leveller hafifledi. Oyun verisinde geç oyun fazla kolay görünürse ilk ayar `tierTarget` içindeki kolay ve orta üst sınırları.
- Yarım kalan level kaydına tahta imzası eklendi; yeniden üretilen levelde eski hamleler oynatılmaz, level baştan açılır.

## 8. Tahta temizliği: kolay ve orta levellerde kullanılmayan mekanik kalkar (2026-12-05)

**Sorun (ölçüm, `tools/oynanis-analizi.mjs`):** 136'dan sonra levellerin yaklaşık %60'ında, en kısa çözümde hiç kullanılmayan bir mekanik vardı: dokunulmayan kasa, çekilmeyen kol, binilmeyen sal… Bu en çok kolay levellerde görülüyordu (%67). Oyuncu tahtadaki her nesnenin bir işi olduğunu varsayar; işe yaramayan bir nesne onu boşa düşündürür. Sebep: üretici yalnızca levelin zorunlu mekaniğinin kullanılmasını şart koşuyordu. Tasarım istişaresi öneri 1.2 (`docs/tasarim-istisaresi.md`).

**Kural (`tidy`, `js/engine.js`):**
- Yalnızca 136'dan sonraki **kolay ve orta** levellerde çalışır. Zor ve çok zorda kullanılmayan nesneler bilinçli yem (red herring) olarak kalır.
- Hamle bandına giren adayda, en kısa çözümde kullanılmayan her mekanik tek tek kaldırılır: kayan nesne ve engeller kayaya, yüzey parçaları buza döner.
- Kaldırma ancak şu koşullarda kalıcı olur: en kısa çözüm uzunluğu aynı kalmalı, zorunlu mekanik hâlâ kullanılmalı ve gerekli olmalı. Değilse nesne yerinde bırakılır.
- Kar ve su zemin sayılır, temizlenmez.
- Zorluk ölçümü (bölüm 7) temizlenmiş tahtada yapılır.

**Sonuç (136-1000, 461 level değişti; 155'inde en kısa çözüm uzunluğu da değişti):**

| Sınıf | Kullanılmayan mekaniği olan level | Tahtadaki mekaniklerin kullanılmayan payı | Puan (ortanca) |
|---|---|---|---|
| Kolay (356) | %67 → **%7** | %37 → %5 | 5,08 → 5,02 |
| Orta (336) | %62 → **%7** | %32 → %4 | 6,86 → 6,81 |
| Zor | %44 (değişmedi) | %26 | 9,10 |
| Çok zor | %56 (değişmedi) | %30 | 9,99 |

- Sınıfların ayrışması değişmedi: kolay olup en zor %30'a düşen 6, zor olup en kolay %30'a düşen 4.
- 136 sonrası level başına ortalama mekanik 3,3-3,7'den 2,7-3,0'a indi.
- Kalan %7: Bu nesneler kaldırılınca en kısa çözüm değişiyor, yani duvar gibi bir işleri var.
- İlk 135 level ve zor/çok zor leveller aynen kaldı.

## 9. İlk 135 level: tanıtım dönemi dengelendi (2026-12-06)

**Sorun (ölçüm, `tools/ilk-saat.html` ve `zorluk-analizi`):**
- Mekaniğin ilk (tanıtım) leveli kuralı öğretmesi gerekirken 11 tanıtımın 6'sı bloğunun zor yarısındaydı. Kol tanıtımı (37) bloğunun en zoruydu.
- 1-135'te ani sıçramalar vardı: 11, 35 ("kolay" ama ilk 60'ın en zoru), 43, 65, 102.
- 70 kolay levelin 20'sinde tuzak vardı.
- Zor ve çok zor leveller ortalamada ortadan kolaydı.
- Tasarım istişaresi öneri 2.1 (`docs/tasarim-istisaresi.md`).

**Kural (`earlyTarget`, `js/engine.js`):** t = n / 135. 136'da bölüm 7'deki hedeflere bağlanır.

| Sınıf | Puan | Tuzak oranı |
|---|---|---|
| Tanıtım leveli ve kolay | 0 ile 3 + 2t | %0 |
| Orta | 3 + 2,5t ile 5 + 2,5t | — |
| Zor | 5 + 2,5t ile 8,5 + 2,5t | %8 ile %80 |
| Çok zor | 5,5 + 3t ile 9 + 3,5t | %10 ile %85 |

- Tanıtım leveli, istişarede önerilen 3,5 + 1,5t yerine kolaylarla aynı üst sınırı aldı (daha sıkı). Böylece bloğun zor yarısına düşemez.
- Level 1 hedef dışı (tek hamle).
- Mekaniklerin geliş levelleri, grid büyümesi ve hamle bantları değişmedi.
- Yeniden üretim: `node tools/gen-levels.mjs 1000 --only 1-135` (45 sn). 136-1000 aynen kaldı.

**Sonuç (1-135):**

| | Önce | Sonra |
|---|---|---|
| Tanıtım levelinin bloktaki sırası (1 = en kolay) | 1, 5, 2, 6, **8**, 7, 7, 6, 4, 1, 1 | 1, 1, 2, 3, **1**, 3, 2, 4, 5, 3, 1 |
| Tuzaklı tanıtım | 3/11 | 1/11 (91, eriyen kar: tek fren olduğu için tuzak mekaniğin doğasında) |
| Tuzaklı kolay | 20/70 | 1/70 (yine 91) |
| Puan ortancası kolay / orta / zor / çok zor | 4,4 / 5,1 / 4,3 / 5,7 | 3,6 / 5,3 / 7,7 / 7,8 |
| Ortalama puan 1-30 / 31-60 / 61-100 / 101-135 | 4,1 / 4,7 / 5,4 / 5,6 | 3,4 / 4,3 / 5,2 / 5,4 |

- Kalan sıçramalar artık yalnızca zor ve çok zor levellerde (20, 40, 57, 70…): planlanmış tepe noktaları. Kolay levelde sıçrama kalmadı.
- 96 (orta) tek istisna.

## 10. Köy temposu: yapıların 4-5. seviyeleri ×3 (2026-12-06)

**Sorun (ölçüm, `tools/ilerleme-sim.mjs`):**
- Kar tanesinin harcandığı tek yer yapı yükseltmesi.
- Köy her oyuncu temposunda yaklaşık 255. levelde tamamlanıyordu. Sonraki 745 levelde köy ilerlemesi yoktu ve ~2200 kar tanesi boşta birikiyordu.
- Tasarım istişaresi öneri 3.1 (`docs/tasarim-istisaresi.md`).

**Değişiklik:**
- `BUILDINGS` içinde her yapının 4. ve 5. seviye maliyeti 3 ile çarpıldı (`js/config.js`). Örnek: iglo `[1, 3, 6, 9, 12]` → `[1, 3, 6, 27, 36]`.
- 1-3. seviyeler, köy seviyesi eşikleri ve kar tanesi kaynakları aynı kaldı.
- Köyün tamamı 752 yerine 1696 kar tanesi tutuyor.

**Sonuç** (günde 15 level, %80 üç yıldız senaryosu):

| | Önce | Sonra |
|---|---|---|
| Köy Lv5 / Lv8 | 25. / 65. level | aynı |
| Köy Lv12 (son seviye) | 150. level | 245. level |
| Bütün yapılar Lv5 | 257. level | 578. level |
| En pahalı tek yükseltme | 21 kar tanesi (~7 level) | 63 kar tanesi (~21 level) |
| Kardan adam Lv5 (zor levellerde +4 hamle) | 150. level | 245. level |
| Deniz feneri Lv5 (günde 5 ücretsiz "+5 hamle") | 221. level | 458. level |

**Geri almak ya da ayarlamak için:**
- Maliyet dizilerini değiştir.
- Farklı bir çarpanın etkisini önceden görmek için: `node tools/ilerleme-sim.mjs --carpan X`. Çarpan, o anki config üzerine uygulanır.

**Köy tamamlanınca (istişare 3.2):** kazanılan her kar tanesi `FLAKE_COIN` (10) coin olarak gelir. Coin dengesine etkisi: level başına yaklaşık +20 coin (~2 kar tanesi). Pazar ve tüccar kar tanesi satmaz. "Yapı kur" günlük görevi yalnızca o gün bir yükseltmeye yetecek kar tanesi varsa çıkar.

## 11. Kakao üretimi ¼'üne indi (2026-12-06)

**Sorun (ölçüm, `tools/ekonomi-sim.mjs`):**
- Coin gelirinin %70'i kakao standından geliyordu. Tam stant günde 11.520 coin satıyordu; level geliri ise günde ~1.500 coin.
- Bütün tek seferlik coin harcamaları (~124.000) reklamsız oyuncuda 15. günde bitiyordu.
- Coin oyundan koptuğu için ödüllü reklamların ve coin ödüllerinin değeri erken düşüyordu.
- Tasarım istişaresi öneri 4.1.

**Değişiklik:**
- `BUILDINGS` içinde kakao standının `values` dizisi (saatte fincan) `[4, 8, 12, 16, 20]` → `[1, 2, 3, 4, 5]` oldu.
- Fincan fiyatı, tarifler, yolcu teknesi (+%), gözlem noktası (birikim saati) ve sipariş ödülü aynı kaldı.

**Sonuç** (reklamsız; günde 15 level, %80 üç yıldız):

| | Önce | Sonra |
|---|---|---|
| Geç oyunda günlük kakao satışı | 11.520 coin | 2.880 coin |
| 1000 levelde kakao payı | %70 | %37 |
| Bütün tek seferlik harcamalar karşılanıyor | 225. level (15. gün) | 360. level (24. gün) |
| Reklamlı oyuncuda aynı nokta | 135. level (9. gün) | 204. level (14. gün) |

**Yan etkiler:**
- Siparişler: en küçük kakao siparişi 4 fincan. Lv1 stantın sınırı 8 fincan (saatte 1 × 8 saat), yani sipariş hâlâ karşılanabiliyor.
- Festival: kakaodan gelen puan azalır. Balık ve coin bağışı aynı kaldığı için aşamalara ulaşılabiliyor.

**Geri almak ya da ayarlamak için:** `values` dizisini değiştir. Etkisini önceden görmek için: `node tools/ekonomi-sim.mjs --kakao X`. Çarpan, o anki config üzerine uygulanır.

## Denge günlüğü

- **2026-12-06:** Günlük ödül takvimi kaçırılan günde başa dönmüyor; günlük bulmaca serisi 7 günde bir kaçırılan günü affediyor (`DAILY_PUZZLE.graceDays`, istişare 5.3).
- **2026-12-06:** İpucu reklamı 10 yerine 3 ipucu veriyor (`ECON.hintAdAmount`). Gerçek para paketleri eklendi: VIP, başlangıç paketi, ipucu paketleri (`IAP`, istişare 4.7-4.9). Ödeme altyapısı henüz bağlı değil.
- **2026-12-06:** Kakao üretimi ¼'üne indi; kakao coin gelirinin %70'i yerine %37'si (bölüm 11). Level analitiğine ipucu, "+5 hamle" ve geri al sayısı eklendi (istişare 4.2).
- **2026-12-06:** Köy tamamlanınca kar tanesi 10 coin olarak gelir (`FLAKE_COIN`); takas kapanır (bölüm 10).
- **2026-12-06:** Yapıların 4-5. seviye maliyetleri ×3; köy ~257. yerine ~578. levelde tamamlanıyor, erken tempo aynı (bölüm 10).
- **2026-12-06:** 1-135 tanıtım dönemi dengelendi; tanıtım levelleri ve kolaylar tuzaksız (bölüm 9). İlk açılışta günlük ödül penceresi 4. levele ertelendi (`DAILY_POPUP_FROM`).
- **2026-12-05:** Kolay ve orta levellerde tahta temizliği; 461 level değişti (bölüm 8). Zorluk sınıfları aynı kaldı.
- **2026-11-09:** Zorluk sınıfları zorluk puanına bağlandı; 136-1000 yeniden üretildi (bölüm 7). Sonuç 2026-11-10'da ölçüldü: sınıflar ayrıştı, kolay/orta hafifledi, zor/çok zor tuzaklı ve daha derin.
