# Pofi: Buz Köyü — Oyun Tasarım Dokümanı v1.0

**Funday Morning Games** · 2D mobil bulmaca · tek parmakla kaydırma · level tabanlı · rahat (cozy) hibrit-casual

- **Sürüm:** 1.0, 6 Aralık 2026. Tasarım istişaresinin (Aşama 0-7) sonucudur.
- **Önceki sürüm:** v0.2 (git geçmişinde). `docs/tasarim-durumu.md` (10 Kasım) bu belgeyle yerini bıraktı.
- **Kaynaklar:**
  - Kararların gerekçeleri: `docs/tasarim-istisaresi.md`.
  - Bütün sayılar: `docs/denge/denge-rehberi.md` ve `js/config.js`.
  - Bu belge sayıları yalnızca özetler; çelişki olursa `js/config.js` geçerlidir.
- **Kapsam kilidi (karar 7.1, 6 Aralık 2026):** Soft launch'a kadar yeni sistem eklenmez. Yalnızca hata düzeltme, denge, içerik (görsel) ve yayın altyapısı yapılır. Müzik üretimi bitti (yeni parça gelmeyecek). Yeni fikirler istişare kaydının "Bekletilenler" bölümüne yazılır. Ayrıntı bölüm 13'te.

> **Kısa döngü:** Pofi'yi kaydır. Buzda bir şeye çarpana kadar kayar, çarptığı şey tepki verir. Bütün balıkları topla.
> **Uzun döngü:** Kazandığın kar taneleriyle Pofi'nin köyünü kur. Coin'le köyü ve Pofi'yi süsle. Köylülerle dost ol, haritanın sonundaki Kristal Zirve'ye çık.

---

## 1. Vizyon

### 1.1 Oyunun sütunları
1. **Okunur bulmaca:** Her hamlenin sonucu görülebilir ve kurallı. Şans yok, gizli kural yok. Tahtadaki her nesnenin bir görevi var (kolay ve orta levellerde süs nesne yok).
2. **Ceza yok, baskı yok:** Kaybetme yok, geri alma sınırsız, can/enerji yok, süre baskılı teklif yok. Kaçırılan gün kaybettirmez.
3. **Senin köyün:** İlerleme somut bir yere dönüşür. Kurduğun her yapı bir fayda verir, her süs sana aittir.
4. **Sıcak bir dünya:** Pofi, köylüler, kakao, gazete. Hikâye kısa ve sevimli, oyunun önüne geçmez.

### 1.2 Değişmez kurallar
- Ara reklam (interstitial) hiçbir zaman yok. Yalnızca oyuncunun seçtiği ödüllü reklam var.
- Can veya enerji sistemi, süre baskılı teklif ve "son 2 saat!" gibi baskı yok.
- Kaybetme yok, geri alma sınırsız ve ücretsiz. Geri alınan hamle hamle sayacından düşer.
- Tahtayı değiştiren güçlendiriciler (kazma, kürek, düdük) askıda: 3 yıldızı satın alınabilir yapıyorlar.
- Yeni para birimi, yapı zamanlayıcısı ve tam idle yok. Hafif idle var: kakao standı ve iskele kendiliğinden üretir.
- Kar tanesi (köy ilerlemesi) gerçek parayla satılmaz. Bu, soft launch verisine kadar bekletilen bir karar (4.10).
- Gerçek para ile alınan hiçbir şey zorluğu atlatmaz. 3 yıldız yalnızca en kısa çözümle alınır.

### 1.3 Hedef oyuncu ve pazar
**Açık karar (Aşama 0, soru 2-3; bölüm 14).**
- Bugünkü durum: oyun yalnızca Türkçe. İngilizce daha önce reddedildi; ret yeniden teyit bekliyor.
- Hedef yaş belli değil. 13 yaş altı hedeflenirse reklam, analitik, giriş ve bildirim kuralları sıkılaşır (Google Families, COPPA).

### 1.4 İsim ve marka
- **Ad:** Pofi ("pofuduk"tan). Mağaza aramasında eşleşmesi yoktu. "Pingu" gibi tescilli adlardan uzak duruluyor.
- **Mağaza başlığı:** `Pofi: Buz Köyü Bulmaca`. Alt başlık: "Kay, çarp, çöz, köyünü kur."
- **Yapılacak:** marka kontrolü (TÜRKPATENT, EUIPO, USPTO).

---

## 2. Temel oynanış

- **Kontrol:** Tahtanın herhangi bir yerinde dört yönden birine kaydır (masaüstünde ok tuşları). Pofi bir şeye çarpana kadar kayar.
- **Amaç:** Bütün balıkları toplamak. Pofi üzerinden geçtiği balığı alır.
- **Yıldız:**
  - En kısa çözümle 3 yıldız, birkaç fazlasıyla 2, aksi hâlde 1.
  - Geri alınan hamle sayılmaz; deneme yanılma cezalandırılmaz.
- **Hamle sınırı:** Yalnızca zor ve çok zor levellerin bir kısmında. Hamle bitince üç seçenek var: reklamla ya da coin'le +5 hamle, ya da baştan oyna.
- **"Sıkıştın! Geri al":** Pofi çıkmaza girince oyun uyarır.
- **Yardımlar:**
  - **İpucu:** Bir sonraki doğru hamleyi gösterir. Coin'le alınır; fiyatı gün içinde artar (`PRICE_RAMP`).
  - **Rota göster:** Çözümün tamamını gösterir.
  - **+5 hamle:** Yalnızca hamle sınırlı levellerde.
- **Level süresi:** 30 saniye ile 2 dakika. Çözümler çoğunlukla 5-8 hamle.
- **Grid:** 3×4'ten 8×11'e büyür (`GRID`, `js/engine.js`). Büyüme başta sık, sonra seyrek.

---

## 3. Mekanikler ve açılış takvimi

21 mekanik var. Her yeni mekanik ilk geldiğinde bir "YENİ" kartıyla anlatılır ve ilk 8 levelde tek başına gelir.

| Level | Mekanik | Kural (kısaca) |
|---|---|---|
| 1 | Buz, kaya, balık | Temel kayma |
| 4 | Kar | Üstüne gelen durur |
| 9 | Kasa | İtilir, çarpana kadar kayar |
| 17 | Su ve köprü | Pofi suya giremez; suya itilen kasa köprü olur |
| 27 | Çatlak buz | Üstünden geçilince kırılıp suya döner |
| 37 | Kol ve kapılar | Kola çarpınca bütün buz kapıları açılır ya da kapanır |
| 49 | Ok | Pofi ve kasalar okun yönüne döner |
| 61 | Rampa | Kendi yönünde girilince 2 kare uçulur; uçulan balık alınamaz |
| 76 | Buz deliği | Eş delikten aynı yönde çıkılır; kasalar da geçer |
| 91 | Eriyen kar | Bir kez durdurur, sonra buza döner |
| 106 | Fok | Her hamleden sonra bir adım yürür; Pofi'yi ve kasaları durdurur |
| 121 | Sıralı balık | Numaralı balıklar sırayla toplanır |
| 136 | — | Mekanikler karışık gelmeye başlar |
| 140 | Basınç plakası | Üstünde bir şey durdukça yeşil kapılar açık |
| 165 | Döner tabla | Üstünden geçen sağına döner |
| 195 | Kırılgan kaya | İlk çarpmada çatlar, ikincide kırılıp buza döner |
| 230 | Sarkıt | Altından geçilince arkadan düşer ve kayaya döner |
| 270 | Kartopu | İtilince kayar, durduğu yerde kar yığını olur |
| 315 | Anahtar balık | Alınınca bütün buz kilitleri açılır |
| 365 | Buz salı | Pofi'yi suyun karşı kıyısına taşır ve orada kalır |
| 430 | Rüzgâr bayrağı | Her hamleden sonra bir kare iter, sonra bayrak çeyrek tur döner |
| 500 | Pipi (ikinci penguen) | İki penguenden biri seçilip kaydırılır; birbirine fren olurlar |

Ayrıntılı kurallar: `js/engine.js` ve oyundaki "Nasıl oynanır" ekranı (`INTRO`, `js/config.js`).

---

## 4. Leveller ve zorluk

- **Ana yol:**
  - 1000 level (`data/levels.json`). Hepsi üreticiyle üretildi ve çözücüyle doğrulandı. 1000'den sonra leveller oyun içinde üretilir.
  - Zorluk sınıfları: kolay 428, orta 385, zor 94, çok zor 93.
- **Zorluk ritmi:** 10'lu bloklarda kolay, kolay, orta, kolay, orta, orta, ZOR, kolay, orta, ÇOK ZOR.
- **Zorluk ölçümü:** Sınıflar ölçülen bir zorluk puanına bağlı (denge rehberi bölüm 7 ve 9).
- **Tanıtım levelleri:** Bloklarının en kolayı ve tuzaksız (Karar 2.1).
- **136'dan sonra kolay ve orta levellerde süs nesne yok:** En kısa çözümde kullanılmayan mekanik temizlenir (Karar 1.2). Zor levellerde bilinçli yem kalabilir.
- **Harita:** 6 bölge. Her bölge sonunda bir hikâye kartı var.

  | Bölge | Başladığı level |
  |---|---|
  | Buzul Koyu | 1 |
  | Kar Tepeleri | 101 |
  | Kuzey Işıkları | 251 |
  | Liman Kıyısı | 451 |
  | Çam Ormanı | 651 |
  | Kristal Zirve | 851 |

- **Yan içerik:**
  - **Yan yollar:** 40 tane, her 15 levelde bir. Türleri: eve dön, kasa yerleştir, buz kır.
  - **Usta kaleleri:** 6 tane, bölge sonlarında.
  - **Günlük bulmaca:** 5. levelden sonra açılır. Herkese aynı gün aynı bulmaca.
  - **Etkinlik levelleri:** Her hafta 15 tane, tema kurallarıyla (bölüm 9).

---

## 5. İlk saat

- **Açılış sırası:** Funday Morning açılışı, giriş ("Misafir olarak oyna"), oyunun kendi açılışı, ana sayfa.
- **Günlük ödül penceresi:** 4. levelden önce kendiliğinden açılmaz (Karar 2.2). Düğmesi ana sayfada baştan durur.
- **Ölçülen tempo (ilk 40 level, `tools/ilk-saat.html`):** Yaklaşık 4 levelde bir bilgi kartı çıkıyor, bir levelde en fazla bir tane. Sırasıyla:
  - mekanik kartları
  - günlük ödül
  - ilk yapı
  - nadir balıklar (12)
  - yan yollar (16)
  - evcil dost (31)
- **Köy kancası:** "İlk yapını kur" kartı ve yapı alınabildiği sürece level sonundaki "Köye git" düğmesi.
- **Oyun testinden sonra karar verilecekler:**
  - 2.3: açılıştan sonra doğrudan level 1'e girmek
  - 2.4: leveller arası akışı kısaltmak
  - 2.5: bildirim noktalarını sadeleştirmek

---

## 6. Köy metası

### 6.1 Yapılar
- 16 yapının her biri 5 seviyeli. Her yapı 3 stil ve 8 renkten seçilebilir.
- Yapılar kar tanesiyle kurulur; stil ve renk coin'le alınır.
- Köyün tamamı 1696 kar tanesi tutar.
- 4. ve 5. seviyeler pahalı (Karar 3.1). Günde 15 level oynayan bir oyuncuda köy yaklaşık 578. levelde biter.

| Yapı | Fayda | Yapı | Fayda |
|---|---|---|---|
| İglo | level coin'i +%10-50 | Balıkçı kulübesi (köy Lv3) | levelde kar tanesi şansı |
| Balık iskelesi | balık başına coin | Deniz feneri (Lv3) | günlük ücretsiz +5 hamle |
| Kardan adam | zor levellerde +1-4 hamle | Kartopu kalesi (Lv5) | dükkân indirimi |
| Kakao standı | saatte 1-5 fincan | Gözlem noktası (Lv7) | kakao stant sınırı |
| Fener dizisi | günlük ücretsiz ipucu | Liman kafesi (Buz Limanı) | fincan fiyatı |
| Çam ağacı | günlük ödül +%25-200 | Yolcu teknesi (Buz Limanı) | kakao üretimi |
| Buz pisti | çarpanda x5 alanı | Balık pazarı (Buz Limanı) | yıldız başına coin |
| Kızak tepesi | günlük bulmaca +%25-200 | Liman çanı (Buz Limanı) | etkinlik jetonu |

### 6.2 Köy seviyesi ve bölgeler
- **Köy seviyesi:** Toplam yapı seviyesinden hesaplanır, Lv1'den Lv12'ye çıkar. Her seviye bir ödül verir ve yeni şeyler açar.
- **Bölge 1, Buzul Koyu:** Yapılar en fazla Lv3 olabilir.
- **Bölge 2, Kuzey Işıkları (köy Lv8):** Yapılar Lv5'e kadar çıkar.
- **Araziler (coin ile):**
  - Buz Limanı: 2000 coin, köy Lv5.
  - Çam Ormanı: 5000 coin, köy Lv9.
- **Köy tamamlanınca:** Bütün yapılar Lv5 olduktan sonra kazanılan her kar tanesi 10 coin olarak gelir ve balık pazarındaki takas kapanır (Karar 3.2).

### 6.3 Köy hayatı
- **Köylüler:** Bobo dahil 6 köylü; davet ücretleri 500-2500 coin. Her birinin dostluk seviyesi, 3 bölümlük hikâyesi, sohbet satırları ve günlük bir işi var.
- **Kakao standı:** Fincanlar zamanla birikir, satılınca coin olur. 4 tarif fincan fiyatını artırır.
- **Sipariş panosu (köy Lv3):** Her gün 3 sipariş: kakao, balık ya da karışık.
- **Aylık köy festivali (köy Lv4):** 3 aşama. Kaçırılan ödüller ay sonunda kendiliğinden verilir.
- **Gezgin tüccar (Kaptan Mors):** Yem, sürpriz kutu, kar tanesi ve kendine özgü kıyafet ve süsler.
- **Evcil dostlar:** Tilki, tavşan ve baykuş; yatak, tasma ve 4 oyuncak. Beslenmezse yalnızca uykulu görünür, ceza yok.
- **İglo iç mekânı, süsler ve köy projeleri:**
  - İglo iç mekânında eşya yuvaları var; her yuvanın 3 kademesi var.
  - Köyde 14 süs yeri ve 27 süs var.
  - 3 köy projesi: Sıcak kaplıca, Saat kulesi, Telesiyej (6000-16000 coin, aşama aşama).
- **Köy Gazetesi:** Haftalık; 34 bilmece ve zor level ödülü.
- **Gece ve gündüz:** Köy cihaz saatine göre yaşar. Köy Lv6'dan sonra geceleri gece müziği çalar.
- **Arkadaş köyü:** Köy bir bağlantıyla paylaşılır. Ziyaret eden oyuncu günde 3 köyden hediye alır. Sunucu gerekmez.

---

## 7. Ekonomi

| Birim | Nereden gelir | Nereye gider |
|---|---|---|
| **Kar tanesi** | level (+1, 3 yıldızda +1), yıldız sandığı, yan yol, usta kalesi, festival, sipariş bonusu, köy seviyesi ödülü, takas | yalnızca yapı kurma ve geliştirme |
| **Coin** | level ve yıldız, günlük ödül, bulmaca ve görevler, başarım, sandık, albüm, kakao, sipariş, ziyaret, gazete | ipucu, rota, +5 hamle, stil ve renk, iç mekân, süs, kıyafet ve boya, evcil dost, köylü daveti, arazi, tarif, proje, tüccar, köy adı |
| **İpucu** | başlangıç 3, günlük ödül, görev sandığı, fener dizisi, reklam (3), ipucu paketi | level içinde |
| **Etkinlik jetonu** | etkinlik haftası | etkinlik dükkânı; hafta bitince coin'e döner |
| **Balık** | iskele (hafif idle) | evcil dost yemi, siparişler |

**Simülasyon sonuçları** (`tools/ekonomi-sim.mjs`, `tools/ilerleme-sim.mjs`)

Varsayım: günde 15 level, levellerin %80'i 3 yıldız.
- **Kakao:** Coin gelirindeki payı %70'ten %37'ye indi (Karar 4.1).
- **Tek seferlik coin harcamaları:** Toplam yaklaşık 124 bin coin.
  - Reklamsız oynayan oyuncu bunları yaklaşık 24. günde karşılıyor.
  - Reklamla oynayan oyuncu yaklaşık 14. günde karşılıyor.
- **Geç oyunda coin birikmesi:** Kabul edildi (4.6, P3). Soft launch verisiyle yeniden bakılır.

Ayrıntı: denge rehberi bölüm 10-11.

---

## 8. Para kazanma

**İş modeli (karar, 2026-12-06):** ödüllü reklam ve gerçek para paketleri. Ara reklam yok.

**Ödüllü reklam yerleri:**
- Level sonu çarpanı: ibre x2-x5 arasında döner, "Hayır, teşekkürler" 1,5 sn sonra çıkar.
- Reklam başına 3 ipucu.
- +5 hamle.
- Günlük ödül x2.
- Kakao satışı x2.
- Köy seviyesi ödülü x2.
- Mağazada günde 5 kez ücretsiz 50 coin.

**Gerçek para paketleri** (`IAP`, `js/config.js`):

| Paket | Fiyat | İçerik |
|---|---|---|
| VIP: reklamsız ödüller | $3.99 | Bütün ödüllü reklam ödülleri reklamsız gelir. Tek seferlik. |
| Başlangıç paketi | $1.99 | 20 ipucu, 15 kar tanesi ve yalnızca bu pakette olan Kâşif beresi. Tek seferlik, 20. levelden sonra görünür. Süre baskısı yok. |
| İpucu paketleri | $0.99 / $2.99 / $5.99 | 25 / 80 / 200 ipucu |

**Reddedilenler:** coin paketleri, can ya da enerji sistemi, süre baskılı teklifler.

**Bekletilenler (soft launch sonrası):** kar tanesi paketleri (4.10), etkinlik yolunda ücretli ikinci hat (sezon kartı, 4.11).

**Bugünkü durum:** Reklam (`js/ads.js`) ve satın alma (`js/iap.js`) simülasyon. Gerçek SDK'lar yayın altyapısıyla gelir (bölüm 13).

---

## 9. Geri dönme ve canlı içerik

- **Günlük:**
  - **Takvim ödülü (7 günlük):** Kaçırılan gün kaybettirmez; takvim kaldığı günden devam eder (Karar 5.3).
  - **Günlük bulmaca:** Seri bonusu var. 7 günde bir kaçırılan günü affeder.
  - **3 günlük görev ve görev sandığı:** 9 görev türü var.
  - **Köylü işi, siparişler, kakao, evcil dost:** Hepsi isteğe bağlı ve cezasız.
- **Haftalık:**
  - **Etkinlik:** 15 level, tema kuralı, etkinlik yolu, etkinlik dükkânı ve konuk Foki'nin görevleri.
  - **Gazete ve tüccar.**
- **Aylık:** köy festivali.
- **Etkinlik takvimi:**
  - 52 haftada 41 tema var; takvim 28 Aralık 2026'da başlar.
  - Yalnızca ilk 13 temanın görseli ve kıyafet ödülü hazır. Kalan 28 tema için görsel paketi bekleniyor (5.1).
- **Uzun vade:** yıldız sandığı (30 yıldızda bir), 21 kademeli başarım, 6 setli balık albümü ve usta rozetleri.
- **Bildirim:** Henüz yok. Telefon sürümü için önerilen: oyuncunun izniyle, günde en fazla bir yerel bildirim (5.5, yayın kararı).

---

## 10. Hikâye ve karakterler

- **Ana hikâye: "Pofi'nin yolu"**
  - 6 bölüm, her bölge sonunda bir kart: "Koyun ilk ışıkları", "Tepedeki fener", "Işıkların altında", "Kaptanın hatırası", "Ormanın sesi", "Zirvede".
  - Pofi koya gelir, köyü kurar ve Kristal Zirve'ye çıkar. Sonunda hazinenin köyün kendisi olduğunu anlar.
- **Karakterler:**
  - Köylüler: Bobo, Lili, Kiko, Nana, Tipi, Mavi.
  - Kaptan Mors (tüccar), Foki (etkinlik konuğu), Pipi (500. levelde gelen ikinci penguen).
- **Açık:** Hikâye bölüm kartlarına görsel ve kısa bir açılış sahnesi. Durum belgesindeki öneri K5; görsel oturumunda, maliyet onayıyla.

---

## 11. Sunum

- **Görsel:**
  - Elle seçilmiş, tutarlı bir stil (görsel oturumu, gpt-image).
  - 491 görsel dosyası, toplam 15 MB. Görseli olmayan parçalar kodla çizilen yedekle görünür.
  - Uygulama simgesi hazır.
- **Müzik:**
  - 6 parça ve kazanma jingle'ı.
  - Oyun ekranında 61. levelden sonra iki parça sırayla çalar (Karar 6.1a).
  - **Müzik üretimi bitti (6 Aralık 2026):** Yeni parça ve ses istişaresi yok. 6.1b isteği (`game_aurora`, `game_hard`) iptal edildi.
- **Ses efektleri:** 25 efekt, hepsi kodla üretiliyor (dosya yok). Hafif ortam sesi (rüzgâr çanı) var.
- **Level ekranı:** Zemin ve tahta çerçevesi bölgenin rengini alır (8.5); karolar her bölgede aynı.
- **Arayüz:**
  - Alt menü: Mağaza, Gardırop, Ana sayfa, Köy, Ayarlar.
  - Dokunma alanları en az 44 piksel (Karar 6.4).
- **Erişilebilirlik:**
  - "Hareketi azalt" ayarı var ve cihaz ayarına uyar.
  - Ses ve müzik düzeyleri ayrı ayarlanır.
  - Ekran okuyucu etiketleri var.
- **Yazı tipleri:** Fredoka ve Playfair Display, oyunun içinde (Karar 6.2).
- **Performans** (masaüstünde ölçüldü):
  - Kare başına 0,5-0,8 ms, kod belleği 4 MB.
  - Gerçek telefon ölçümü oyun testinde yapılacak.

---

## 12. Teknik

- **Bugünkü sürüm:** Web (vanilla JS, Canvas, ES modülleri, derleme adımı yok). Kurulabilir ve çevrimdışı çalışır (`sw.js`).
- **Kayıt:**
  - Cihazda tutulur (`pofi.v1`); son sağlam kaydın bir yedeği de tutulur.
  - Yarım kalan level kaldığı yerden sürer.
  - Başka cihaza taşımak için yedek kodu kullanılır.
- **Analitik:** Firebase Analytics (GA4) bağlı (7.2, `js/analytics.js`, kurulum ve olay listesi `docs/analitik.md`).
  - Olaylar `track()` ile: level_complete ve level_fail (ipucu, devam, geri al sayılarıyla), rv_*, iap_*, js_error ve diğerleri.
  - Reklam kişiselleştirme kapalı; oyuncu Ayarlar > Kullanım verisi paylaş'tan kapatabilir.
  - **Firebase projesi açılıp anahtarlar `js/config.js`'e yazılana kadar veri gitmez.**
- **Test araçları:**
  - Gizli test paneli: sürüm yazısına 7 dokunuş.
  - Duman testi: `tools/smoke.mjs`.
  - İlk saat botu: `tools/ilk-saat.html`.
  - Denge ve ekonomi simülasyonları.
- **Üretim motoru:** Unity'ye taşıma planı var (`docs/unity-tasima-plani.md`, 2026-11-03). Kararın hâlâ geçerli olup olmadığı açık (bölüm 14).

---

## 13. Kapsam kilidi

### 13.1 v1.0'ın içinde (tamam, kilitli)
Bölüm 2-11'deki her şey. Özellik kilidi 6 Aralık 2026'da kabul edildi (7.1): soft launch'a kadar yeni sistem eklenmez.

### 13.2 Yayından önce zorunlu (tamamlanma listesi)

**Karar (6 Aralık 2026):** Sabit bir tarih yok. Oyun bu liste bitince yayınlanır; bu yakın bir tarih de olabilir. Öncelik tamamlamak. Bu yüzden yayın tarihine bağlı işler (etkinlik temaları gibi) yayından önce bitmiş sayılır.


| İş | Sınıf | Kimde |
|---|---|---|
| Oyun testi: 5-8 kişi, ilk 30 dakika (1.1) | **P0** | sen + biz |
| Analitik: Firebase bağlandı (7.2). Kalan: Firebase projesini açıp anahtarları vermek, sonra DebugView ile doğrulamak (`docs/analitik.md`). | **P0** | sen (proje) + biz |
| Gerçek reklam SDK'sı ve satın alma (Google Play Billing / StoreKit) | **P0** | biz |
| Bulut kaydı, giriş ve "Satın alımları geri yükle" (5.2) | **P1** | karar sende, uygulama bizde |
| Gizlilik metni, yaş derecelendirmesi, hesap silme | **P0** | sen (yasal) + biz |
| Gerçek cihaz testi: dokunma, çentik, performans | **P0** | biz |
| 28 etkinlik temasının görsel paketi (5.1, 8.4, ~$1-1,5). Yayın tarihi belli olmadığı için yayından önce bitmeli. | **P0** | görsel istişaresi (biz), üretim görsel oturumunda, onayınla |
| Kâşif beresi görseli (8.3, ~$0.03): parayla satılan pakette | **P0** | görsel istişaresi (biz), üretim görsel oturumunda |
| Mağaza paketi (8.1): oyun logosu, öne çıkan görsel (1024×500), App Store 1024 simgesi (~$0,15-0,20); ekran görüntüleri bizde. Tanıtım videosu isteğe bağlı. | **P0** | görsel istişaresi (biz), üretim görsel oturumunda |
| Liman yapılarının Lv4-5 görselleri (8.2, 24 görsel, ~$0,30-0,35) | **P1** | görsel istişaresi (biz), üretim görsel oturumunda, onayınla |
| Destek adresi ("Sorun bildir" ekranında) | **P1** | sen |
| Marka kontrolü | **P1** | sen |
| Yerel bildirimler (5.5) | **P2** | karar sende |
| Hikâye görselleri (K5, ~$0.30) | **P2** | görsel istişaresi (biz), üretim görsel oturumunda, onayınla |

### 13.3 Soft launch verisinden sonra (bekletilenler)
- **Oyun testine bağlı:**
  - 2.3, 2.4, 2.5: ilk saat akışı.
  - 5.4: günlük iş listesi.
  - 7.3: sistem azaltma adayları.
- **Soft launch verisine bağlı:**
  - 3.3: kardan adam ve deniz feneri etkileri (`level_fail` verisiyle).
  - 4.6: geç oyunda coin birikmesi.
  - 4.10: kar tanesi paketleri.
  - 4.11: sezon kartı.
- **İçerik genişlemesi:**
  - 1.3 ve K1: 500 sonrası mekanik, 1000 sonrası bölgeler.
  - 3.4 ve 6.7: köyü yeni bölgeyle büyütmek, geniş köy zemini.
- **Takvim:** 5.6, takvimi uzaktan ayara taşımak.

### 13.4 Reddedilenler
- **Oyun türü ve mod:** sohbet ve çok oyunculu mod, liderlik tablosu (5.7), kart oyunu, balık tutma mini oyunu.
- **Ödül ve başarım:** gizli rozet avı, "beklenenden az hamle" başarımı.
- **Ses:** iglo müzik kutusu, sürekli gürültü ortam sesi.
- **Para kazanma:** üyelik duvarı, coin paketleri (4.12), can ya da enerji sistemi, süre baskılı teklifler (4.13).
- **Ekonomi:** yeni para birimi, yeni coin harcama yerleri (4.5), kar tanesi gelirini azaltmak (3.5).
- **Oynanış kuralları:** yıldız, kaybetme ve geri al kurallarını değiştirmek (1.4), bilgi kartı temposunu değiştirmek (2.6).
- **Teknik ve sunum:** derleme adımı ve paketleme (6.5), yazı boyutu ayarı ve karanlık mod (6.6).
- **İngilizce:** reddedildi, yeniden teyit bekliyor.

---

## 14. Açık kararlar (sende)

1. **Hedef kitle:** Yaş (13 altı dahil mi?) ve pazar (yalnızca Türkiye mi?).
2. **Platform ve motor (tamamlanmanın önündeki en büyük karar):** Önce Android mı? Unity'ye taşıma kararı geçerli mi, yoksa web sürümü bir sarmalayıcıyla mağazaya mı çıkacak? Gerçek reklam SDK'sı, satın alma ve gerçek cihaz testi bu karara bağlı.
3. ~~Çevrimiçi servis~~ **Karar (6 Aralık 2026): Firebase.** Analitik bağlandı. Giriş, bulut kaydı ve uzaktan ayar (5.2) da aynı Firebase projesiyle yapılabilir; ne zaman yapılacağı sende.
4. **Başarının tanımı.** Ölçütler için öneri aşağıda. ~~Soft launch tarihi~~ **Karar (6 Aralık 2026):** tarih yok; oyun 13.2'deki liste bitince yayınlanır.
5. **Oyun testi (1.1):** Kim yapacak, kiminle?
6. **Aşama 0'ın kalan soruları:** ekip, zaman, ideal oturum, değişmez kurallar.

**Soft launch ölçütleri (öneri; senin kararın):**
- D1 tutma: hedef %40 ve üstü.
- D7 tutma: hedef %15 ve üstü.
- İlk 30 levelde terk eğrisi.
- Zor levellerde başarısızlık oranı.
- Ödüllü reklam izleme oranı.
- VIP ve başlangıç paketi dönüşümü.

Bunlar türün kabaca bilinen düzeyleri; kesin hedef pazara ve kitleye göre konur.

---

## 15. Değişiklik geçmişi

- **v0.1-v0.2 (Kasım 2026):** Çekirdek oynanış, köy, ilk ekonomi.
- **v0.3-v0.4:** Coin harcama yerleri, yaşayan köy, 1000 level, 21 mekanik.
- **v1.0 (6 Aralık 2026), tasarım istişaresi kararları:**
  - 1.2: kolay ve orta levellerde süs mekanik temizlendi.
  - 2.1 ve 2.2: ilk 135 level yeniden dengelendi, günlük ödül penceresi ertelendi.
  - 3.1 ve 3.2: köyün sonu uzatıldı, köy bitince kar tanesi coin olarak geliyor.
  - 4.1-4.3 ve 4.7-4.9: kakao azaltıldı, analitik genişletildi, ipucu reklamı 3 ipucu, paket kataloğu kuruldu.
  - 5.3: seriler yumuşatıldı.
  - 6.1a ve 6.2-6.4: müzik sırası, yazı tipleri oyunun içinde, test öğeleri test paneline taşındı, dokunma alanları büyütüldü.
  - 6.1b iptal: müzik üretimi bitti, yeni parça gelmeyecek.
  - 7.1: özellik kilidi. 7.2: Firebase Analytics bağlandı (proje anahtarları bekleniyor).
  - Aşama 8 (görsel): 8.5 uygulandı (level ekranı bölge rengini alıyor); 8.1-8.4 görsel oturumunda (`docs/gorsel-istek-asama8.md`).
