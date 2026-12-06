# Pofi: Buz Köyü — Tasarım istişaresi kaydı

Başlangıç: 29 Kasım 2026. İstişare aşamalarla yürür; her aşamada bir sorun derinlemesine incelenir. Bu belge dört şeyi ayrı tutar:
- alınan kararlar
- reddedilenler
- bekletilenler
- cevap bekleyen sorular

Doğrulanmamış hiçbir fikir karar gibi yazılmaz. Durum belgesi: `docs/tasarim-durumu.md`. Denge kaydı: `docs/denge/denge-rehberi.md`.

**Öncelik sınıfları**
- **P0:** Kritik, mutlaka yapılmalı.
- **P1:** Yüksek değerli, öncelikli.
- **P2:** İsteğe bağlı, uygun zamanda yapılır.
- **P3:** Şimdilik ertelenir.
- **Red:** Tasarıma uymuyor ya da gereksiz.

**Karar filtresi (her öneri için):**
1. Hangi sorunu çözüyor?
2. Oyuncuya anlamlı ve farklı bir deneyim veriyor mu?
3. Mevcut sistemlerle etkileşimi ne?
4. Temel oynanışı güçlendiriyor mu?
5. Motivasyonu ya da geri dönmeyi artırıyor mu?
6. Öğrenme yükü ya da arayüz bedeli var mı?
7. Maliyeti değerine değiyor mu?
8. Dengeyi, bütünlüğü ya da performansı bozar mı?
9. Hedef kitleye ve vizyona uyuyor mu?

## Aşamalar

| Aşama | Konu | Durum |
|---|---|---|
| 0 | Bağlam ve hedefler | **Açık:** soruların cevabı bekleniyor |
| 1 | Temel oynanış | 1.2 karar verildi ve uygulandı; 1.1 (oyun testi) cevap bekliyor |
| 2 | Öğrenme eğrisi ve ilk saat | 2.1 ve 2.2 karar verildi ve uygulandı; 2.3-2.5 oyun testine bağlı |
| 3 | İlerleme ve köy metası | sırada |
| 4 | Ekonomi ve para kazanma | sırada; Aşama 0 cevaplarına bağlı (hedef, pazar) |
| 5 | Geri dönme, canlı içerik, çevrimiçi | sırada; Aşama 0 cevaplarına bağlı (yaş, platform) |
| 6 | Sunum: görsel, ses, arayüz, performans | sırada |
| 7 | Kapsam kilidi ve GDD v1.0 | en son |

---

## Aşama 0 — Bağlam ve hedefler

**Koddan doğrulanan bağlam**
- Tek parmakla kaydırma bulmacası.
- 1000 level, 21 mekanik.
- Köy metası (kar tanesi ile yapı, coin ile görünüm).
- Ara reklamsız, yalnızca ödüllü reklam.
- Web prototipi; üretim için Unity kararı var (2026-11-03); sunucu yok.

**Cevap bekleyen sorular** (2026-11-29'da soruldu; cevap gelene kadar hiçbirine varsayımla karar verilmez):
1. Başarının tanımı ve soft launch tarihi.
2. Hedef oyuncu: yaş (13 altı dahil mi), alışkanlık, referans oyunlar.
3. Pazar ve dil: İngilizce reddi kesin mi, "şimdilik" mi?
4. Platform: önce Android mi, iOS durumu.
5. Ekip ve haftalık zaman; Mustafa'nın müzik dahil durumu.
6. Unity kararı hâlâ geçerli mi?
7. Oyunu başkası oynadı mı, ne gözlendi?
8. Oyunda en sevdiğin ve seni rahatsız eden şey.
9. İdeal oturum: süre, level sayısı, köyde geçen süre.
10. Değişmez kurallar listesi hâlâ doğru mu?

**Önceki kararlar** (istişareden önce alınmış, geçerli sayılıyor):
- **Reklam:** Ara reklam yok, yalnızca ödüllü reklam (2026-11-02).
- **Denge:** bizde (2026-11-09). Zorluk sınıfları ölçülen zorluğa bağlandı (2026-11-10).
- **Güçlendiriciler:** Kazma, kürek ve düdük askıda (2026-11-04). Sebep: 3 yıldızı satın alınabilir yapıyorlardı.
- **İdle:** Hafif idle var, tam idle yok; yapı zamanlayıcısı ve yeni para birimi yok (2026-11-04).

**Reddedilenler** (istişareden önce):
- sohbet ve çok oyunculu mod
- kart oyunu, balık tutma mini oyunu
- gizli rozet avı, iglo müzik kutusu
- üyelik duvarı
- "beklenenden az hamle" başarımı
- sürekli gürültü ortam sesi
- İngilizce (soru 3 ile yeniden teyit bekliyor)

---

## Aşama 1 — Temel oynanış

**Ölçüm:**
- Araç: `node tools/oynanis-analizi.mjs`, 2026-12-05.
- 1000 levelin en kısa çözümü oynatıldı.
- Sınırı: Ölçüm tahtanın yapısını gösterir, oyuncunun ne hissettiğini göstermez.

| Dilim | Çözümde kullanılmayan mekaniği olan level | Ort. mekanik | Balık | Geri dönüş hamlesi |
|---|---|---|---|---|
| 1-135 | %6 | 2,0 | 2,1 | %15 |
| 136-300 | %62 | 3,3 | 2,1 | %15 |
| 301-500 | %63 | 3,5 | 2,2 | %13 |
| 501-700 | %60 | 3,7 | 2,5 | %10 |
| 701-1000 | %62 | 3,7 | 2,5 | %11 |

Kar ve su zemin sayıldığı için tabloya girmedi.

**136 sonrası sınıflara göre**

| Sınıf | Kullanılmayan mekaniği olan level | Tahtadaki mekaniklerin kullanılmayan payı |
|---|---|---|
| kolay | **%67** | **%37** |
| orta | %62 | %32 |
| zor | %44 | %26 |
| çok zor | %56 | %30 |

**Bulgular**

1. **Tahtaların çoğunda süs gibi duran mekanik var.**
   - 136'dan sonra levellerin yaklaşık %60'ında en az bir mekanik en kısa çözümde hiç kullanılmıyor.
   - Böyle mekanikler: hiç dokunulmayan bir kasa, çekilmeyen bir kol, binilmeyen bir sal…
   - En sık görülenler:

     | Mekanik | Level |
     |---|---|
     | kasa | 154 |
     | basınç plakası | 69 |
     | rampa | 66 |
     | fok | 58 |
     | sal | 54 |
     | kol | 44 |

   - **Sebep:** Üretici yalnızca o levelin "zorunlu" mekaniğinin kullanılmasını şart koşuyor (`engine.js`, `usage(...)[spec.req]`). Karışık levellerde diğer mekanikler rastgele dağılıyor.
   - **Sorun:** Oyuncu tahtadaki her nesnenin bir anlamı olduğunu varsayar. Kullanılmayan bir kol, "bunu nasıl kullanacağım?" diye boşa düşünce harcatır.
   - **Ters orantı:** Bu en çok **kolay** levellerde oluyor (%67). Oysa kolay levellerin işi temiz ve okunur olmak.
   - **Bilinçli yem ayrı bir durum:** Zor levellerde kullanılmayan nesne tasarım gereği olabilir. Bilinçli yem (red herring) zorluğun meşru bir parçasıdır.

2. **Yıldız sistemi sağlam, değişiklik önerilmiyor.**
   - 3 yıldız en kısa çözümde veriliyor.
   - Geri alınan hamle sayaçtan düşüyor, yani deneme yanılma cezalandırılmıyor.
   - Tahtayı değiştiren güçlendiriciler askıda, bu yüzden en kısa çözümün altına inilemiyor.

3. **Kaybetme yok ve geri alma sınırsız. Değişiklik önerilmiyor.**
   - Sakin bir bulmaca oyununa uygun.
   - Gerilim yıldızdan ve zor levellerdeki hamle sınırından geliyor.

4. **Çözüm uzunluğu 5-8 hamlede yoğunlaşıyor. Bilinçli, değişiklik önerilmiyor.**
   - Grid 8×11'de duruyor (telefon ekranı ölçüsü).
   - Geç oyunda zorluk uzunluktan değil, arama derinliği ve tuzaktan geliyor (denge rehberi bölüm 7).

5. **500'den sonra yeni mekanik yok.**
   - Son 500 level yalnızca karışımlardan oluşuyor.
   - Oyuncuların ne kadarının 500'e ulaşacağını bilmiyoruz.

6. **Oyun hissi ölçülemedi.** Dokunma tepkisi, animasyon, ses, "çözdüm" anının tatmini ve level süresi koddan ölçülemez. Tasarımın en büyük boşluğu, oyunu oynayan dış bir göz olmaması.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 1.1 | **Küçük oyun testi:** 5-8 kişi, ilk 30 dakika. Bilgisayar ya da telefon başında sesli düşünerek oynasınlar; nerede takıldıklarını, neyi atladıklarını not et. | **P0** | Bütün aşamaların (ilk saat, sistem yoğunluğu, ekonomi hissi, oyun hissi) cevabı burada. Maliyeti düşük: araç yok, bir öğleden sonra. **Risk:** tanıdık oyuncular nazik davranır; "ne beğendin" değil "ne yaptığını" izle. Kimin yapacağı ve kiminle yapılacağı senin kararın. |
| 1.2 | **Kullanılmayan mekaniği temizle (kolay ve orta):** Üretici, kolay ve orta levellerde en kısa çözümde kullanılmayan nesneyi buz ya da kayaya çevirsin. Ardından çözüm uzunluğu ve sınıf hedefi yeniden doğrulansın. Zor ve çok zorda yem kalsın. | **P1** | Okunurluk doğrudan temel oynanışı güçlendirir (filtre 1, 4, 6); yeni sistem eklemiyor (filtre 3, 8). **Maliyet:** üreticide küçük bir değişiklik, 136-1000'in yeniden üretimi (~85 dk), denge ölçümünün tekrarı. **Risk:** kolay ve orta levellerin zorluk puanı biraz düşebilir; sınıf hedefi yeniden kontrol edilir. İlk 135 level değişmez. |
| 1.3 | 500 sonrasına yeni mekanik eklemek | **P3** | Veri yok; çoğu oyuncu oraya ulaşmayabilir. Durum belgesindeki K1 (1000 sonrası) ile birlikte soft launch verisinden sonra düşünülür. |
| 1.4 | Yıldız, kaybetme ve geri al kurallarını değiştirmek | **Red** | Bir sorun bulunmadı; değişiklik yalnızca risk getirir. |

**Kararlar**
- **1.2 kabul edildi (2026-12-05) ve uygulandı.**
  - Kolay ve orta levellerde kullanılmayan mekanik oranı %67 / %62'den %7'ye indi.
  - Zorluk sınıfları değişmedi, ilk 135 level aynı kaldı.
  - Ayrıntı: `docs/denge/denge-rehberi.md` bölüm 8.
- **1.4 reddedildi:** yıldız, kaybetme ve geri al kuralları aynen kalıyor.

**Cevap bekleyen**
- **1.1 oyun testi:** Yapabilir miyiz, kim yapar, kiminle?

---

## Aşama 2 — Öğrenme eğrisi ve ilk saat

**Ölçüm (2026-12-06)**
- **`tools/ilk-saat.html`:** Boş kayıtla yeni bir oyuncu gibi başlar ve ilk 40 leveli en kısa çözümle oynar. Karşısına çıkan her pencereyi, ana sayfadaki bildirim noktalarını ve coin, kar tanesi ve ipucu durumunu kaydeder. Ödüllü reklam izlemez, bilgi kartlarında "Sonra" der, köye hiç gitmez.
- **`docs/denge/zorluk-analizi.json`:** 1-135 zorluk eğrisi buradan çıkarıldı.
- **Sınır:** Araç insan değil. Takılma, okuma süresi ve kafa karışıklığını yalnızca oyun testi (1.1) gösterir.

**Bulgular**

1. **İlk 40 levelde pencere yoğunluğu sorun değil.** Başta kurduğum "sistem fazlalığı" varsayımı ilk saatin level akışı için doğrulanmadı.
   - Level sonu ekranı ve haritadaki level penceresi dışında 10 bilgi kartı çıktı:
     - mekanik kartları: Kaydır, Kar, Kasa, Su, Çatlak buz, Kol
     - özellik kartları: Günlük ödül, İlk yapı, Nadir balıklar (12), Yan yollar (16), Evcil dost (31)
   - Yaklaşık 4 levelde bir kart düşüyor, bir levelde en fazla bir tane. Bu tempo iyi; değişiklik önermiyorum.

2. **Tanıtım levelleri bloklarının en kolayı değil (en önemli bulgu).**
   - Yeni mekaniğin ilk leveli oyuncuya kuralı öğretir; bloğunun en kolayı olmalı.
   - Ölçüm: 11 tanıtım levelinden 6'sı bloğundaki 8 levelin en zor yarısında.

     | Tanıtım | Mekanik | Bloktaki sıra (1 = en kolay) |
     |---|---|---|
     | 37 | Kol | **8/8** (en zor) |
     | 61 | Rampa | 7/8 |
     | 49 | Ok | 7/8 |
     | 27 | Çatlak buz | 6/8 |
     | 76 | Buz deliği | 6/8 |

   - **Oyuncuya etkisi:** Oyuncu yeni kuralı ilk kez gördüğü anda en zor bulmacayla karşılaşıyor; kural ile zorluk aynı anda geliyor.

3. **1-135 aralığında ani zorluk sıçramaları var.** Bu bölge 2026-11-09 dengesinde bilerek dışarıda bırakılmıştı.

   | Level | Sınıf | Puan | Önceki 10 levelin ortancası |
   |---|---|---|---|
   | 11 | kolay | 6,4 | 2,6 |
   | 35 | kolay | **8,0** (ilk 60'ın en zoru) | — |
   | 43 | kolay | 7,1 | — |
   | 65 | orta | — | +6,9 |
   | 102 | kolay | — | +4,7 |

   - İlk 30 levelin 9'unda tuzak (geri alma gerektiren çıkmaz) var. Geri almayı "Sıkıştın! Geri al" uyarısı öğretiyor; bu kısım çalışıyor.
   - **Not:** Oyun henüz yayında değil. 1-135'i dokunulmaz tutmanın sebebi oyuncu ilerlemesini korumaktı; ortada korunacak bir ilerleme yok.

4. **İlk hamleden önce 6 dokunuş gerekiyor:**
   1. giriş ekranında "Misafir olarak oyna"
   2. açılış ekranına dokunma
   3. günlük ödül penceresi (oyun daha hiç oynanmadan)
   4. "Oyna"
   5. "Kaydır!" kartı
   6. ardından ilk hamle

   İlk dakikanın ilk penceresi bir ödül takvimi. Oyuncu ne için ödül aldığını bilmeden takvim görüyor.

5. **Leveller arası akış her seferinde 3 dokunuş:**
   - level sonu ekranı ("Hayır, teşekkürler" ancak 1,5 sn sonra görünüyor)
   - "Devam"
   - haritadaki level penceresinde "Oyna"

   İlk 40 levelde ortalama 3,9 hamleye 3,45 oyun dışı dokunuş düşüyor: kısa levellerde menü neredeyse oyun kadar yer tutuyor. Haritadaki zıplama ilerleme hissi veriyor; bu yüzden kesin bir sorun mu, oyun testi göstermeli.

6. **Ana sayfada 11. levelde 6 bildirim noktası aynı anda yanıyor:** bulmaca, gazete, harita, görevler, mağaza, köy. Her biri ayrı ayrı anlamlı, ama birlikte anlamını yitirebilir.

7. **Köy kancası tek karta dayanmıyor.**
   - Bot köye hiç gitmedi; 40. levelde elinde 80 kar tanesi ve 1825 coin birikti.
   - "İlk yapını kur" kartı bir kez çıkıyor. Bunun yanında, yapı alınabildiği sürece her level sonu ekranında "Köye git" düğmesi duruyor. Değişiklik önermiyorum.
   - Biriken coin ve kar tanesi Aşama 4'ün (ekonomi) konusu.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 2.1 | **1-135'i yeniden dengele.** Tanıtım levelleri bloğunun en kolayı olsun (tuzaksız, düşük puan); sınıf hedefleri 1-135'e de yayılsın. Önerilen hedefler aşağıda. | **P1** | İlk saat elde tutmanın en kritik dilimi ve sorun ölçülmüş (filtre 1, 4, 6). Yeni sistem yok (filtre 3, 8). **Maliyet:** üreticide hedef tablosu, ~10 dk yeniden üretim, ölçüm ve test. **Risk:** İlk leveller değişir; yayında oyuncu olmadığı için ilerleme kaybı yok. Mekaniklerin geliş levelleri ve grid büyümesi değişmez. |
| 2.2 | **İlk açılışta günlük ödülü ertele:** Takvim 3. level bittikten sonra ilk kez çıksın. Oyuncu oyunun ne olduğunu görmeden ödül penceresi görmesin. | **P1** | Düşük maliyet (tek koşul). İlk dakikada oyuncuyu doğrudan oyuna sokar. **Risk:** yok denecek kadar az; ödül kaybolmaz, yalnızca ertelenir. |
| 2.3 | İlk açılışta ana sayfayı atlayıp açılıştan sonra doğrudan level 1'e girmek | **P2** | İlk hamleye kadar 1 dokunuş kısalır. Giriş ve açılış ekranı stüdyo kuralın olduğu için kalır. Oyun testinden sonra karar verelim. |
| 2.4 | Leveller arası akışı kısaltmak ("Devam" doğrudan sonraki levele geçsin, harita yalnızca bölge sonunda) | **P2** | Fayda olası ama harita zıplamasının ilerleme hissi kaybolabilir. Oyun testinde gözlenmeden değiştirilmemeli. |
| 2.5 | Ana sayfadaki bildirim noktalarını sadeleştirmek (aynı anda en fazla 2-3 öncelikli nokta) | **P3** | Gerçek oyuncunun noktaları önemseyip önemsemediği bilinmiyor. Oyun testinde bakılacak. |
| 2.6 | İlk saatte bilgi kartı temposunu değiştirmek | **Red** | Ölçümde sorun yok (yaklaşık 4 levelde bir kart). |

**2.1 için önerilen hedefler (1-135).**
- Puan ölçüsü bölüm 7'dekiyle aynı (`docs/denge/denge-rehberi.md`).
- t = n / 135. Hedefler 136'da bugünkü hedeflere bağlanır.

| Sınıf | Puan aralığı (1 → 135) | Tuzak oranı |
|---|---|---|
| Tanıtım leveli (4, 9, 17, 27, 37, 49, 61, 76, 91, 106, 121) | 0 ile 3,5 + 1,5t (3,5 → 5) | **%0** (tuzaksız) |
| Kolay | 0 ile 3 + 2t (3 → 5) | %0 |
| Orta | 3 + 2,5t ile 5 + 2,5t (3-5 → 5,5-7,5) | — |
| Zor | 5 + 2,5t ile 8,5 + 2,5t | %8 ile %80 |
| Çok zor | 5,5 + 3t ile 9 + 3,5t | %10 ile %85 |

**Kararlar**
- **2.1 kabul edildi (2026-12-06) ve uygulandı.**
  - Tanıtım levelleri artık bloğunun kolay yarısında; kol tanıtımı (37) 8/8'den 1/8'e indi.
  - Tuzaklı kolay level sayısı 20/70'ten 1/70'e düştü.
  - Zor ve çok zor leveller ortadan belirgin biçimde zor.
  - Uygulamada tanıtım levelinin üst sınırı önerilenden sıkı tutuldu (kolaylarla aynı).
  - Ayrıntı: `docs/denge/denge-rehberi.md` bölüm 9.
- **2.2 kabul edildi (2026-12-06) ve uygulandı.** Günlük ödül penceresi 4. levele gelmeden kendiliğinden açılmaz (`DAILY_POPUP_FROM`, `js/config.js`). Ödül düğmesi ana sayfada baştan duruyor.
- **2.6 reddedildi:** bilgi kartı temposu aynen kalıyor.

**Bekletilen:** 2.3, 2.4 ve 2.5 oyun testinden (1.1) sonra.

---

## Bekletilenler

- **Öneri 1.3 (500 sonrası yeni mekanik):** P3, soft launch verisinden sonra.

- **1000 sonrası içerik:** K1 (`docs/tasarim-durumu.md`) ve öneri 1.3. Soft launch verisinden sonra.
- **Geniş Buzul Koyu zemini ve köy büyüme görselleri:** görsel oturumunda, maliyet onayıyla. Aşama 6'da değerlendirilecek.
