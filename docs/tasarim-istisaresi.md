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
| 3 | İlerleme ve köy metası | **Bitti:** 3.1 (×3) ve 3.2 uygulandı; 3.3 veriye bağlı, 3.4 bekletiliyor |
| 4 | Ekonomi ve para kazanma | **Bitti:** 4.1, 4.2, 4.3, 4.7-4.9 uygulandı; ödeme altyapısı yayın kararlarıyla; hedef pazar ve yaş cevap bekliyor |
| 5 | Geri dönme, canlı içerik, çevrimiçi | 5.3 uygulandı; 5.1 ve yayın kararları (5.2, 5.5) cevap bekliyor |
| 6 | Sunum: görsel, ses, arayüz, performans | **Bitti:** 6.1a, 6.2, 6.3, 6.4 uygulandı; 6.1b iptal (müzik üretimi bitti, 2026-12-06) |
| 7 | Kapsam kilidi ve GDD v1.0 | **Bitti:** GDD v1.0 yazıldı (`GDD.md`), 7.1 özellik kilidi kabul edildi, 7.2 Firebase Analytics bağlandı; GDD bölüm 14 cevap bekliyor |
| 8 | Görsel istişaresi | 8.1-8.5 kabul edildi; 8.5 uygulandı, 8.1-8.4 görsel oturumunda (`docs/gorsel-istek-asama8.md`) |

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

## Aşama 3 — İlerleme ve köy metası

**Bakılanlar.**
- Kar tanesinin bütün kaynakları ve harcandığı yerler (`js/config.js`, `js/main.js`).
- 1000 levellik ilerleme simülasyonu: `node tools/ilerleme-sim.mjs`.
  - Üç tempo denendi: günde 8, 15 ve 30 level; 3 yıldız oranı %60, %80 ve %90.
  - Etkin oyuncunun her gün görev, sandık, sipariş ve festival ödüllerini aldığı varsayıldı.
  - Coin ile kar tanesi takası hesaba katılmadı. Katılırsa köy daha erken biter.
- Yapı etkilerinin çekirdek döngüye dokunan kısmı: hamle limiti, ücretsiz "+5 hamle" ve ücretsiz ipucu.

**Bulgular**

1. **Kar tanesinin harcandığı tek yer yapı yükseltmesi.**
   - 16 yapının hepsini Lv5'e çıkarmak toplam 752 kar tanesi tutuyor.
   - Oyuncu 1000 levelde yaklaşık 2950 kar tanesi kazanıyor. Bunların 2200'ü harcanacak yer olmadan birikiyor.

2. **Köy yaklaşık 255. levelde bitiyor; oyuncunun temposu sonucu değiştirmiyor.**

   | Tempo | Köy Lv5 | Köy Lv8 | Köy Lv12 (son seviye) | Bütün yapılar Lv5 |
   |---|---|---|---|---|
   | Günde 8 level, %60 üç yıldız | 24. level | 64. level | 146. level | 254. level (32. gün) |
   | Günde 15 level, %80 üç yıldız | 25. level | 65. level | 150. level | 257. level (18. gün) |
   | Günde 30 level, %90 üç yıldız | 26. level | 66. level | 150. level | 260. level (9. gün) |

   - Kar tanesinin çoğu levellerden geliyor, gün başı ödüller küçük bir pay. Bu yüzden köy günlere değil levellere bağlı ilerliyor.
   - Levellerin dörtte üçünde (yaklaşık 255-1000) oyunun ikinci ayağı olan köy ilerlemesi yok.

3. **Köy bitince kar tanesi anlamsız bir ödüle dönüşüyor.**
   - Level sonu ekranı, yıldız sandığı, görev sandığı ve festival ödülleri kar tanesi vermeye devam ediyor.
   - Balık pazarı coin karşılığı kar tanesi satmaya devam ediyor.
   - Hata yok: köye çağıran düğme ve noktalar doğru biçimde susuyor. Ama oyuncuya "ödül" diye işe yaramayan bir şey gösteriliyor.

4. **İki yapı tek kaybetme koşulunu (hamle limiti) yumuşatıyor.** Bu bilinçli bir "köy seni güçlendirir" tasarımı. Sorun olup olmadığı veri olmadan bilinemez.
   - **Kardan adam:** Zor ve çok zor levellerde limit bugün en kısa çözümün 3-6 hamle üstünde. Kardan adam Lv5 bu payı 7-10 hamleye çıkarıyor. Günde 15 level senaryosunda Lv5'e 150. levelde ulaşılıyor.
   - **Deniz feneri:** Lv5'te günde 5 ücretsiz "+5 hamle" veriyor. Günde 15 level senaryosunda 221. levelde ulaşılıyor.
   - **Sonuç:** Orta oyundan sonra zor levellerde kaybetmek nadirleşebilir. Bu, ödüllü "+5 hamle" reklamına olan ihtiyacı da azaltır (Aşama 4).
   - **Ölçmenin yolu:** `level_fail` olayı zaten kaydediliyor.

5. **Coin veren yapı etkileri ayrıca var:**
   - iglo +%50, balık iskelesi, balık pazarı, köy seviyesi başına +%3 (Lv12'de +%36).

   Coin'in fazla olup olmadığı Aşama 4'ün (ekonomi) konusu; burada değişiklik önermiyorum.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 3.1 | **Köyün bitişini ileri al:** Yapıların yalnızca 4. ve 5. seviye maliyetlerini yükselt. 1-3. seviyeler ve köy Lv8'e kadarki tempo aynen kalır. Çarpan ve bitiş leveli için aşağıdaki tabloya bak. | **P1** | Levellerin dörtte üçünde metanın olmaması uzun vadeli elde tutmayı doğrudan etkiler (filtre 1, 2). Yeni sistem, görsel ya da para birimi yok; yalnızca config (filtre 3, 7). Sorun ölçülmüş (filtre 4). **Maliyet:** maliyet dizileri, simülasyon, denge günlüğü, kısa test. **Risk:** Geç yükseltmeler seyrekleşir. ×3'te tek yükseltme 10-20 level sürer. Yayında oyuncu olmadığı için kayıt göçü yok. |
| 3.2 | **Köy tamamlanınca kar tanesini coin'e çevir:** Bütün yapılar Lv5 olunca kazanılan her kar tanesi sabit bir coin karşılığına dönüşsün. Balık pazarındaki takas kapansın. Köy ekranında "Köy tamamlandı" yazsın. | 3.1 kabul edilirse **P2**, edilmezse **P1** | İşe yaramayan ödülü dürüst hâle getirir (filtre 1, 6). Yeni para birimi ya da yeni sistem yok (filtre 3, 8). **Maliyet:** küçük (bir koşul, bir yazı, takasın kapanması). 3.1 kabul edilirse bu durum yalnızca ~575. levelden sonra oluşur. |
| 3.3 | Kardan adam ve deniz feneri etkilerini kısmak | **Bekletilen (P2)** | Sorun henüz ölçülmedi. Önce oyun testinde ya da soft launch'ta `level_fail` oranına bakılmalı; Aşama 4'te reklam dengesiyle birlikte ele alınacak. |
| 3.4 | Yeni bölge ya da yeni yapılarla köyü büyütmek | **P3** | Köy sonunu uzatır ama ücretli görsel, yeni denge ve yeni etkiler ister (filtre 7, 8). 3.1 aynı sorunu bedavaya çözüyor. 1000 sonrası içerikle (K1) birlikte düşünülmeli. |
| 3.5 | Kar tanesi gelirini azaltmak (3 yıldız kar tanesini kaldırmak vb.) | **Red** | 3 yıldızın tek somut ödülü kaybolur; erken tempo da yavaşlar. 3.1 erken tempoya dokunmadan aynı sonucu veriyor. |

**3.1 için seçenekler.**
- Tablodaki değerler günde 15 level, %80 üç yıldız senaryosundan.
- Komut: `node tools/ilerleme-sim.mjs --carpan X`.

| 4-5. seviye maliyet çarpanı | Köy Lv12 | Bütün yapılar Lv5 | En pahalı tek yükseltme |
|---|---|---|---|
| ×1 (bugün) | 150. level | 257. level | 21 kar tanesi (~7 level) |
| ×2 | 196. level | 420. level | 42 (~14 level) |
| **×3 (önerim)** | 245. level | **578. level** | 63 (~21 level) |
| ×4 | 289. level | 741. level | 84 (~28 level) |

- Bütün seçeneklerde köy Lv5 ~25. levelde, köy Lv8 ~65. levelde kalıyor. İlk saat değişmiyor.
- **Neden ×3'ü öneriyorum:**
  - ×4'te tek yükseltme 28 level beklemek demek. Bu, ödül aralığı için fazla uzun.
  - ×3'te köy, içeriğin yaklaşık %60'ına yayılıyor.
  - Kalan kısım soft launch verisiyle (K1, 3.4) ele alınabilir.

**Kararlar**
- **3.1 kabul edildi (2026-12-06), ×3 uygulandı.**
  - Yapıların 4. ve 5. seviye maliyetleri 3 ile çarpıldı.
  - Köy artık ~578. levelde tamamlanıyor; köy Lv5 ve Lv8 temposu aynı kaldı.
  - Ayrıntı: `docs/denge/denge-rehberi.md` bölüm 10.

- **3.2 kabul edildi (2026-12-06) ve uygulandı.**
  - Bütün yapılar Lv5 olunca kazanılan her kar tanesi 10 coin olarak gelir (`FLAKE_COIN`, `js/config.js`). Bu, level sonu, sandıklar, görevler, siparişler, günlük ödül, tüccar paketi ve evcil dost hediyesi için geçerli.
  - Son yükseltmede elde kalan kar tanesi de coin'e döner.
  - Balık pazarı takası ve tüccarın kar tanesi satışı köy tamamlanınca kalkar.
  - Köy kartında ve ana sayfada "Köy tamamlandı" yazar.
  - **Ek düzeltme 1:** Köy Lv12'ye ulaşıldığında kart "Köy tamamen kuruldu" diyordu, oysa yapıların seviyeleri henüz bitmemişti (3.1'den sonra ~245. ile ~578. level arası). Artık kalan yapı seviyesi sayısını gösteriyor.
  - **Ek düzeltme 2:** Günlük "yapı kur ya da geliştir" görevi yalnızca o gün kar tanesi bir yükseltmeye yetiyorsa çıkıyor. 3.1'den sonra geç oyunda bir yükseltme ~20 level sürüyor; köy bitince de hiç yükseltme kalmıyor.

---

## Aşama 4 — Ekonomi ve para kazanma

**Bakılanlar.**
- Bütün coin kaynakları ve harcama yerleri (`js/config.js`).
- 1000 levellik coin akışı simülasyonu: `node tools/ekonomi-sim.mjs`. Yapı seviyeleri `tools/ilerleme-sim.mjs`'ten gelir.
  - Varsayım: günde 15 level, %80 üç yıldız. Etkin oyuncu her gün görev, günlük görev, günlük bulmaca, günlük ödül, sipariş ve etkinlik yolunu alıyor.
  - Kakao: oyuncu günde iki kez stanta uğruyor; tarifler açılır açılmaz alınıyor.
  - İki senaryo var:
    - **Reklamsız:** hiç ödüllü reklam izlenmiyor.
    - **Reklamlı:** level sonu çarpanı, kakao x2, günlük ödül x2, köy seviyesi x2 ve mağazadaki ücretsiz coin reklamları izleniyor.
  - Hesaba katılmayanlar: arkadaş köyü hediyesi, başarımlar, albüm ve tüccar. Bunlarla gerçek gelir biraz daha yüksek.
- Ödüllü reklam yerleri ve mağazadaki satın alma yer tutucuları.

**Bulgular**

1. **Coin gelirinin %70'i kakao standından geliyor, oyundan değil.**
   - Kakao oyuncunun oynamasına değil geçen saate bağlı.
   - Tam gelişmiş stant günde **11.520 coin** satıyor; reklamla 23.040.
   - Aynı oyuncu günde 15 levelden yaklaşık 1.500 coin kazanıyor.

   | 1000 levelde gelirin kaynağı (reklamsız) | Pay |
   |---|---|
   | Kakao | %70 |
   | Level sonu ödülü | %12 |
   | Günlük ödüller (görev, bulmaca, takvim, etkinlik) | %11 |
   | Yıldız sandığı, siparişler, köy seviyesi, usta kaleleri | %7 |

2. **Bütün tek seferlik coin harcamaları iki haftada bitiyor.**
   - Arazi, proje, köylü, tarif, iç mekân, stil, renk, kıyafet, evcil dost ve süslerin toplamı **~124.000 coin**.
   - Reklamsız oyuncu bu gelire **225. levelde (15. gün)** ulaşıyor, reklamlı oyuncu **135. levelde (9. gün)**.
   - Kakao hiç olmasaydı bile 494. levelde (33. gün) ulaşırdı. Yani coin yapısal olarak bol; kakao bunu 2-4 kat hızlandırıyor.
   - Karşılaştırma: köy (kar tanesi) artık ~578. levelde, yani ~39. günde bitiyor.

3. **Coin anlamını yitirince oyunun tek geliri de zayıflıyor.**
   - Oyun yalnızca ödüllü reklamdan para kazanıyor. 8 reklam yerinin 5'i coin veriyor: level sonu çarpanı, kakao x2, günlük ödül x2, köy seviyesi x2 ve ücretsiz coin.
   - İki hafta sonra elinde her şeyi alacak coin olan oyuncu bu reklamları izlemek için bir sebep bulmaz.
   - Görevlerin, sandıkların ve level sonu ödülünün coin kısmı da aynı anda değersizleşir.
   - **Mağazadaki "Başlangıç paketi" ($1.99):** içindeki 1000 coin, geç oyundaki kakaonun 2 saatlik satışı ediyor.
   - **İpucu fiyatı:** gün içinde her alımda iki katına çıkıyor, ama günde 11.000 coin kazanan oyuncuya bu sınır koymuyor.

4. **İpucu arzı cömert; talebi ise bilinmiyor.**
   - Tek bir ödüllü reklam 10 ipucu veriyor.
   - Fener dizisi ve saat kulesi günde 6'ya kadar ücretsiz ipucu veriyor.
   - Görev sandığı günde 2, takvim haftada 6 ipucu daha veriyor.
   - Oyuncunun levelde kaç ipucu kullandığı analitiğe yazılmıyor. `level_complete` ve `level_fail` olaylarında bu bilgi yok.
   - Bu yüzden ipucunun fazla mı az mı olduğu ölçülemiyor. Aynı eksiklik 3.3'ün (hamle limiti yumuşaması) ölçülmesini de zorlaştırıyor.

5. **İş modeli henüz belirsiz.**
   - Gerçek para ile satın alma yok; mağazada iki yer tutucu var: VIP $3.99 ("reklamsız ödüller") ve Başlangıç paketi $1.99.
   - Bu aşamanın asıl kararları iş modeline bağlı. Aşama 0'daki pazar ve hedef soruları burada belirleyici oluyor.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 4.1 | **Kakao üretimini ¼'üne indir:** Kakao standının saatlik üretimi `[4, 8, 12, 16, 20]` yerine `[1, 2, 3, 4, 5]` olsun. Fiyat, tarifler ve stant sınırı aynı kalır. | **P1** | Coin'i oyuna geri bağlar. Tek seferlik harcamaların bitişini 15. günden 24. güne iter. Reklamların ve ödüllerin değerini korur (filtre 1, 2, 6). Yeni sistem yok, yalnızca config (filtre 3, 7). **Risk:** Siparişler ve festival kakao fincanı kullanıyor. Hesapta en küçük sipariş (4 fincan) Lv1 stantla hâlâ karşılanıyor; festivalde coin bağışı seçeneği duruyor. Uygulamada denenir. |
| 4.2 | **Analitiğe ipucu ve devam bilgisi ekle:** `level_complete` ve `level_fail` olaylarına kullanılan ipucu, "+5 hamle" ve geri al sayısı eklensin. | **P2** | İpucu ekonomisi (bulgu 4) ve 3.3 için soft launch'ta veri sağlar. Oyuncu hiçbir şey görmez (filtre 8). **Maliyet:** birkaç satır. |
| 4.3 | İpucu arzını kısmak (reklam başına 10 ipucu, ücretsiz günlük ipucu) | **Aşama 4b'de yeniden önerildi** | İş modeli kararıyla öne alındı: yalnızca reklam başına ipucu, aşağıda. |
| 4.4 | Gerçek para paketlerini tasarlamak (VIP, başlangıç paketi, olası ipucu paketleri) | **Aşama 4b'ye taşındı** | İş modeli seçildi; katalog 4.7-4.13'te. |
| 4.5 | Coin'i emmek için yeni harcama yerleri ya da yeni para birimi eklemek | **Red** | Sorunu kaynakta değil sonuçta çözer, yeni sistem ekler (filtre 3, 8). Yeni para birimi daha önce reddedildi. 4.1 aynı sorunu kaynakta çözüyor. |
| 4.6 | Geç oyunda coin'in yine birikmesi | **P3** | 4.1'den sonra da harcamalar ~24. günde bitiyor. Rahat (cozy) bir oyunda geç oyunda coin'in bol olması kabul edilebilir. Soft launch verisiyle yeniden bakılır. |

**4.1 için seçenekler** (reklamsız; günde 15 level, %80 üç yıldız). Komut: `node tools/ekonomi-sim.mjs --kakao X`.

| Kakao çarpanı | Geç oyunda günlük kakao | 1000 levelde kakao payı | Bütün harcamalar karşılanıyor |
|---|---|---|---|
| ×1 (bugün) | 11.520 | %70 | 225. level (15. gün) |
| ×0,5 | 5.760 | %54 | 285. level (19. gün) |
| **×0,25 (önerim)** | **2.880** | **%37** | **360. level (24. gün)** |
| ×0 (kakao coin vermese) | 0 | %0 | 494. level (33. gün) |

- ×0,25'te reklamlı oyuncu bu noktaya 204. levelde (14. gün) ulaşıyor.
- ×0'ı önermiyorum: kakao köyün canlı bir parçası, siparişlere ve festivale fincan veriyor.

**Kararlar**
- **4.1 kabul edildi (2026-12-06), ×0,25 uygulandı.**
  - Kakao standının saatlik üretimi artık `[1, 2, 3, 4, 5]`.
  - Kakaonun coin payı %70'ten %37'ye indi.
  - Tek seferlik harcamalar reklamsız oyuncuda 225. yerine 360. levelde (24. gün) karşılanıyor.
  - En küçük sipariş (4 fincan) Lv1 stantla karşılanabiliyor (stant sınırı 8).
  - Ayrıntı: `docs/denge/denge-rehberi.md` bölüm 11.
- **4.2 kabul edildi (2026-12-06) ve uygulandı.**
  - `level_complete` ve `level_fail` olayları artık şunları da yazıyor: `hints` (ipucu ve rota), `extra` ("+5 hamle", devam ya da güçlendirici), `undos` (geri al), `limit` (o anki hamle sınırı).
  - `level_fail` olayı ayrıca `moves` (yapılan hamle) yazıyor.
  - Bu sayaçlar yarıda kalan level kaydına da yazılıyor; oyuncu leveli sonra sürdürse de kaybolmuyor.

- **İş modeli seçildi (2026-12-06): ödüllü reklam ve gerçek para paketleri.** Ara reklam yine yok. Hedef pazar henüz cevaplanmadı.

### Aşama 4b — Gerçek para paketleri

**Bakılanlar.**
- Mağazadaki iki yer tutucu (`renderShop`, `js/main.js`). Gerçek ödeme altyapısı yok; düğmeler yalnızca `iap_click` olayı yazıyor.
- İpucu arzı.

**Bulgular**

1. **İpucu reklamı sınırsız ve her izlemede 10 ipucu veriyor.**
   - İpucu bitince açılan çubuktaki reklam günlük sınırsız.
   - Bu durumda satılacak bir ipucu paketinin oyuncu için değeri yok: 10 ipucu her zaman tek reklamla bedava.
   - Reklam geliri açısından da zayıf: oyuncu bir reklamla 10 levellik ipucu alıp uzun süre reklam izlemiyor.

2. **Reklamsız ipucu arzı da günde ~10.** Günde 15 level oynayan, orta oyundaki oyuncu için kaba tahmin:

   | Kaynak | Günde ipucu |
   |---|---|
   | Fener dizisi (Lv3) | 3 |
   | Görev sandığı | 2 |
   | Yıldız sandığı | ~1,7 |
   | Etkinlik yolu | ~1,4 |
   | Yan yol ödülü | ~1 |
   | Takvim | ~0,9 |

   - Geç oyunda fener Lv5 ve saat kulesiyle ~13'e çıkıyor.
   - Gerçek talebi 4.2 ile eklenen analitik gösterecek.

3. **Başlangıç paketinin ($1.99) içeriği değersiz.**
   - Paket 1000 coin, 5 ipucu ve taç veriyor.
   - Taç dükkânda 250 coin'e satılıyor ve köy Lv8 ödülü olarak zaten bedava geliyor.
   - 5 ipucu yarım reklam ediyor; 1000 coin ise kakao inmesinden sonra bile birkaç saatlik gelir.

4. **VIP ($3.99, "reklamsız ödüller") iş modeline uygun.**
   - Ara reklam olmadığı için "reklamları kaldır" satılamaz. Oyuncu bunun yerine reklam izlemeden ödülü almayı satın alıyor.
   - Reklamdan en çok ödül alan, yani oyuna en bağlı oyuncuya hitap ediyor.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 4.3 | **İpucu reklamını 10'dan 3 ipucuya indir.** Günlük ücretsiz ipucu kaynakları aynen kalsın. (Daha önce veriye bekletilmişti; iş modeli kararıyla öne alındı.) | **P1** | Paketlerin bir değeri olsun ve reklam izlenme sayısı artsın (filtre 1, 2). Günde ~10 ücretsiz ipucu değişmediği için sıradan oyuncu etkilenmez. **Maliyet:** tek sayı. **Risk:** Çok ipucu kullanan oyuncu daha sık reklam izler. 4.2 verisiyle izlenir. |
| 4.7 | **VIP — reklamsız ödüller, tek seferlik.** Bütün ödüllü reklam ödülleri reklamsız gelir. Çarpanda ibre yine döner ve durduğu yerin ödülü alınır. | **P1** | Mevcut yer tutucu; iş modeline birebir uyuyor. Yeni sistem değil, reklam akışında bir koşul. **Maliyet:** küçük (ödeme altyapısıyla birlikte). |
| 4.8 | **Başlangıç paketini yeniden kur:** 20 ipucu, 15 kar tanesi ve yalnızca bu pakette olan bir kıyafet. Tek seferlik. Mağazada yaklaşık 20. levelden sonra görünür. Süre baskısı ("48 saat kaldı!") yok. | **P1** | Bugünkü içerik değersiz (bulgu 3). İpucu ve kar tanesi oyuncunun gerçekten istediği şeyler. Özel kıyafet satın alanı görünür kılar. **Maliyet:** özel kıyafet görseli görsel oturumunda (maliyet onayıyla). Görsel gelene kadar mevcut, satılmayan bir kıyafetle de başlanabilir. **Risk:** 15 kar tanesi köyü ~5 level hızlandırır; dengeyi bozmaz. |
| 4.9 | **İpucu paketleri:** üç boy, örneğin 25 / 80 / 200 ipucu (0,99 / 2,99 / 5,99 $ basamağında). | **P2** | Yalnızca 4.3 ile anlamlı. Takılan oyuncuya doğrudan yardım; zorluğu satın aldırmaz, çünkü yıldızlar en kısa çözüme göre veriliyor. |
| 4.10 | Kar tanesi paketleri | **Bekletilen (P3)** | Köy ilerlemesini satar; 3.1'de uzattığımız metayı kısaltır. Soft launch verisinden sonra. |
| 4.11 | Etkinlik yolunda ücretli ikinci hat (sezon kartı) | **Bekletilen (P3)** | Türün en güçlü gelir aracı. Ama yeni sistem, çok görsel ve haftalık içerik ister (filtre 3, 7). Soft launch'tan sonra. |
| 4.12 | Coin paketleri | **Red** | Coin bol (bulgu 4.2). Değeri olmayan bir şey satılmış olur. |
| 4.13 | Can/enerji sistemi, süre baskılı teklifler | **Red** | Rahat (cozy) vizyona ve "baskı yok" kuralına ters. Çocuk kitlesi varsa mağaza kurallarıyla da çatışır. |

**Fiyat notu.** Fiyatlar mağazanın fiyat basamaklarıyla verilir; mağaza her ülkede yerel fiyata çevirir. Basamak seçimi hedef pazara göre yapılmalı.

**Kararlar (2026-12-06)**

- **4.3 kabul edildi ve uygulandı.** İpucu reklamı artık 3 ipucu veriyor (`ECON.hintAdAmount`). Günlük ücretsiz ipucu kaynakları aynı.
- **4.7, 4.8 ve 4.9 kabul edildi ve uygulandı.** Paket kataloğu `IAP` (`js/config.js`).
  - **VIP ($3.99, tek seferlik):** Bütün ödüllü reklam ödülleri reklamsız gelir; düğmelerdeki REKLAM etiketi kalkar.
  - **Başlangıç paketi ($1.99, tek seferlik):** 20 ipucu, 15 kar tanesi ve Kâşif beresi. Mağazada 20. levelden sonra görünür, alınınca kalkar, süre baskısı yok.
  - **İpucu paketleri:** 25 / 80 / 200 ipucu ($0.99 / $2.99 / $5.99).
- **Ödeme altyapısı yok.**
  - Satın alma `js/iap.js` üzerinden gidiyor (`ads.js` gibi). Gerçek entegrasyonda (Google Play Billing / StoreKit) yalnızca bu dosya değişecek.
  - `IAP.live` false iken mağaza "yakında" diyor.
  - Test panelinde "Test satın alma" açılınca paketler para alınmadan, bir onay penceresiyle veriliyor. Aynı yerde "Satın alımları sil" düğmesi de var.
  - Analitik olayları: `iap_click`, `iap_start`, `iap_purchase`, `iap_cancel`; VIP'le geçilen reklam için `rv_vip`.
- **Kâşif beresi:** Görsel gelene kadar kodla çizilen turuncu bir bere olarak görünüyor (tüccar şapkalarıyla aynı yöntem). Gardıropta "Paket" etiketiyle duruyor. Görseli görsel oturumunda, maliyet onayıyla yapılacak.
- Bu değişikliklerle eski "1000 coin + 5 ipucu + taç" başlangıç paketi kalktı.

**Hâlâ cevap bekleyenler**
- **Hedef pazar:** Yalnızca Türkiye mi, dünya mı? Mağaza fiyat basamakları buna göre seçilecek.
- **Hedef yaş:** 13 yaş altı hedefleniyor mu? Çocuk kitlesi reklam ve satın alma kurallarını değiştirir.

---

## Aşama 5 — Geri dönme, canlı içerik ve çevrimiçi

**Bakılanlar.**
- Günlük, haftalık ve aylık bütün sistemler (`js/config.js`, `js/main.js`).
- Etkinlik takvimi ve görsel durumu.
- Giriş, kayıt, paylaşım ve ziyaret akışı.

**Bulgular**

1. **Haftalık etkinliklerin yalnızca üçte biri hazır.**
   - Takvimde 52 hafta, 41 farklı tema var. Bunların yalnızca 13'ünün (ilk çeyrek) görseli ve kıyafet ödülü var.
   - Kalan 28 temada:
     - banner, jeton ve hatıra süsü görseli yok;
     - son ödül kıyafet yerine coin ve kar tanesi.
   - Takvim sabit bir tarihten (28 Aralık 2026) başlıyor ve yılın haftasına göre dönüyor. Oyun yılın ortasında yayına girerse ilk haftalar hep görselsiz ve kıyafetsiz etkinliklerle geçer.
   - Haftalık etkinlik, oyunun en güçlü "geri gel" sebebi.

2. **İlerleme yalnızca cihazda; satın alımlar geri yüklenemiyor.**
   - Kayıt yalnızca bu cihazda tutuluyor. Başka cihaza taşımak için elle yedek kodu kullanılıyor.
   - Google ve Apple ile giriş düğmeleri yer tutucu ("yakında").
   - Artık tek seferlik bir paket var (VIP). Mağazalar, özellikle App Store, böyle paketler için "Satın alımları geri yükle" ister. Telefonunu değiştiren oyuncu hem ilerlemesini hem VIP'ini kaybeder.

3. **İki seri, kaçırılan bir günü cezalandırıyor.**
   - **Günlük ödül takvimi:** Bir gün kaçırılınca 1. güne dönüyor; oyun bunu açıkça yazıyor ("seri baştan başlar").
   - **Günlük bulmaca serisi:** Kaçırılan bir günde sıfırlanıyor.
   - Oyunun başka yerleri bilinçli olarak cezasız: evcil dost beslenmezse yalnızca uykulu görünür; kaçırılan festival ödülleri ay sonunda kendiliğinden verilir.
   - Rahat oyunlarda "serim bozuldu" anı, oyuncunun bıraktığı tipik anlardan biridir.

4. **Günlük iş listesi uzun.** Her şeyi açmış bir oyuncunun her gün yapabileceği ayrı işler:
   - takvim ödülü
   - günlük bulmaca
   - 3 görev ve görev sandığı
   - köylü işi
   - 3 sipariş
   - kakao satışı
   - evcil dostu beslemek
   - Foki'nin işi
   - köylülerle konuşmak (6 köylüye kadar)
   - 3 köy ziyareti hediyesi
   - etkinlik levelleri

   Ayrıca haftalık gazete ile tüccar, aylık festival var.
   - Her biri isteğe bağlı ve cezasız. Ama birlikte bir "yapılacaklar listesi" yükü oluşturabilir. Aşama 2'de 11. levelde 6 bildirim noktasının aynı anda yandığını görmüştük.
   - Sorun olup olmadığı ancak oyun testinde görülür.

5. **Bildirim yok.**
   - Web sürümünde bildirim gönderilmiyor.
   - Telefon sürümünde günde en fazla bir, oyuncunun izin verdiği yerel bildirim türün olağan geri çağırma aracı. Örnekler: "Kakao standın doldu", "Günlük ödülün hazır".

6. **Sunucusuz sosyal taraf iyi çalışıyor.**
   - Köy paylaşım bağlantısı ve ziyaret hediyesi sunucu gerektirmiyor.
   - Sohbet ya da çok oyunculu mod olmadan "arkadaşımın köyü" hissini veriyor. Değişiklik önermiyorum.

7. **Takvim yıllar içinde kayıyor.**
   - 52 hafta 364 gün eder; tema haftaları her yıl bir gün geri kayar.
   - Şeker Bayramı ve Paskalya (Yumurta Avı) gibi hareketli bayramlar her yıl başka haftaya düşer, ama takvimdeki yerleri sabit.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 5.1 | **Kalan 28 etkinlik teması için görsel paketi:** banner, jeton, kıyafet ve hatıra süsü. İlk çeyrek paketi (49 parça) $0,90 tutmuştu; 28 tema için kaba tahmin ~$2. Adet ve kesin maliyet görsel oturumunda, onayınla. | **P1** (yayından önce) | Geri dönmenin bel kemiği haftalık etkinlik. Yeni sistem yok, içerik eksik (filtre 1, 2). Maliyet düşük (filtre 7). |
| 5.2 | **Bulut kaydı, giriş ve "Satın alımları geri yükle".** Seçenekler: Google Play Games kayıtları + iCloud, ya da Firebase gibi tek bir arka uç. | **P1** (yayın kararı) | Satın alma olan bir oyunda mağaza şartı ve oyuncu güveni (filtre 1, 6). Yayın kararlarına bağlı: hangi hizmet, gizlilik metni, hesap silme. |
| 5.3 | **Serileri yumuşat:** Takvim, kaçırılan günde 1. güne dönmesin, kaldığı günden devam etsin. Günlük bulmaca serisi haftada bir kaçırılan günü affetsin. | **P2** | Oyunun "ceza yok" çizgisiyle tutarlı (filtre 9). Düşük maliyet. **Risk:** Her gün gelme isteği biraz azalabilir. Ödüller aynı kalır, yalnızca kayıp ortadan kalkar. |
| 5.4 | Günlük iş listesini sadeleştirmek | **Bekletilen (P2)** | Sorun ölçülmedi. Oyun testinde (1.1) ve 2.5 ile birlikte bakılır. |
| 5.5 | **Yerel bildirimler (telefon sürümü):** İzinle, günde en fazla 1, kapatılabilir. "Kakao doldu" ve "günlük ödül hazır". | **P1** (yayın kararı) | Türün olağan geri çağırma aracı. Az ve izinli olduğu için baskı yaratmaz. Hedef yaş cevabına bağlı: çocuk kitlesinde kurallar sıkı. |
| 5.6 | Takvimi yıllık tabloya ya da uzaktan ayara (Remote Config) taşımak | **P3** | Kayma yavaş; ilk yıl sorun değil. Uzaktan ayar zaten planlı (`config.js` başı). |
| 5.7 | Liderlik tablosu, sohbet, çok oyunculu | **Red** | Sunucu ve hile denetimi ister, rekabet baskısı rahat vizyona ters. Sohbet ve çok oyunculu mod daha önce reddedildi. |

**Kararlar**
- **5.3 kabul edildi (2026-12-06) ve uygulandı.**
  - Günlük ödül takvimi kaçırılan günde 1. güne dönmüyor, kaldığı günden devam ediyor. Pencere bunu yazıyor: "Bir gün kaçırırsan kaybolmaz, kaldığın yerden devam edersin."
  - Günlük bulmaca serisi tek bir kaçırılan günü 7 günde bir kez affediyor (`DAILY_PUZZLE.graceDays`). Affedilince oyuncuya "Dün kaçırdın ama serin korundu" bildirimi çıkıyor. Hakkın kullanıldığı gün kayıtta tutuluyor (`dailyPuzzleGrace`).

**Cevabını beklediğim kararlar**
1. 5.1: Görsel oturumundan 28 temalık paket için teklif isteyeyim mi?
2. 5.2 ve 5.5 yayın kararları: bulut kaydı için hangi yol? Bildirimler olsun mu? Bunlar hedef yaş cevabına da bağlı.

---

## Aşama 6 — Sunum: görsel, ses, arayüz, performans

**Bakılanlar.**
- Dosya boyutları ve görsel envanteri (`assets/`).
- Müzik ayarı (`MUSIC`, `js/config.js`), parça süreleri ve ses efektleri (`js/sound.js`).
- Tarayıcıda 375×812 telefon boyutunda ana sayfa, oyun, köy, mağaza ve ayarlar ekranları. Ölçülenler: dokunma alanları ve 12 pikselden küçük yazılar.
- Kare başına işlem süresi ve bellek. Masaüstü işlemcide ölçüldü. Gerçek telefon ölçümü oyun testine (1.1) kalıyor.

**Bulgular**

1. **Oyun müziği 1000 levelde iki parça.**
   - 1-60. levellerde `game_glacier` (2 dk 26 sn) çalıyor.
   - 61. levelden 1000'e kadar yalnızca `game_ramp` (1 dk 29 sn) çalıyor. Günde 15 level oynayan oyuncu aynı 89 saniyelik döngüyü saatlerce dinler.
   - Köy gündüz müziği de kısa (59 sn), ama gece müziğiyle sırayla çalıyor.
   - Müzik listesinde eksik kalanlar: `game_aurora` (136+), `game_hard`, `daily_puzzle`, 4 etkinlik teması, 2 jingle (`jingle_levelup`, `jingle_fail`) ve Funday açılış sesi.
   - Uzun oturumlu bulmaca oyunlarında tekrar eden kısa müzik, oyuncunun müziği kapatmasının en olağan sebebidir.
2. **Yazı tipleri Google'ın sunucusundan geliyor.**
   - Fredoka ve gazetedeki Playfair Display her açılışta `fonts.googleapis.com` üzerinden yükleniyor.
   - Servis çalışanı başka sitelerden gelen dosyaları önbelleğe almıyor (`sw.js`). Uçak modunda oyun sistem yazı tipiyle açılıyor ve görünüm değişiyor.
   - Her açılışta oyuncunun IP adresi Google'a gidiyor. Avrupa'da bu, Google Fonts yüzünden dava konusu olmuş bir durum. Çocuk kitlesi seçilirse kurallar daha da sıkı.
   - İki yazı tipinin lisansı (SIL OFL) oyunun içine koymaya izin veriyor.
3. **Ayarlarda oyuncuya görünen test öğeleri var.**
   - **"Yeni görseller (test)":** Kapatılırsa oyun kodla çizilen eski görsellere döner; oyuncuya bozuk görünür.
   - **"Oynanış verisi (level istatistikleri)":** Test için dosya indiriyor.
   - **"Hata kaydı":** Destek için faydalı, ama adı teknik.
4. **Dokunma alanları neredeyse yeterli.**
   - Apple 44, Google 48 birim öneriyor.
   - Oyundaki bütün düğmeler bu sınırın üstünde. Ayar anahtarları satırın tamamıyla seçilebiliyor; sorun yok.
   - Sınırın biraz altında kalanlar:
     - oyundaki geri düğmesi: 42
     - mağaza fiyat düğmeleri ve ücretsiz coin: 42 yükseklik
     - köy sekmeleri ve köy adı düzenleme: 40
     - ana sayfadaki gazete şeridi: 42
     - ayarlardaki ad kutusu: 40
   - 12 pikselden küçük yazı yalnızca iki etikette var (11 piksel "LEVEL" ve süre etiketi).
5. **Performans iyi; değişiklik gerekmiyor.**
   - Kare başına çizim süresi ortalama: ana sayfa 0,5 ms, oyun 0,6 ms, köy 0,8 ms. Köyde en kötü %5'lik dilim 1,2 ms.
   - Orta seviye bir telefon 4-6 kat yavaş olsa bile 16 ms'lik kare süresinin çok altında kalır.
   - Kod belleği 4 MB.
   - Bu ekranlar için ilk açılışta yaklaşık 5,3 MB indiriliyor: 127 dosya, 67'si görsel. Sonraki açılışlar önbellekten geliyor.
   - Toplam boyut: görseller 15 MB, müzik 8 MB. Mağaza paketi için sorun değil.
6. **Görsel eksikleri zaten listede.**
   - 28 etkinlik teması (5.1).
   - Kâşif beresi (istendi). Gelene kadar kodla çizilen yedek görünüyor.
   - Geniş köy zemini (bekletiliyor).
   - Diğer bütün şapkaların görseli var. Uygulama simgesi var (192, 512, maskable, Apple 180).
   - Mağaza sayfası için ekran görüntüleri, öne çıkan görsel (1024×500) ve tanıtım videosu henüz yok. Bunlar yayın işleri.
7. **Ses efektleri tutarlı.**
   - 25 efekt kodla üretiliyor (dosya yok, boyut sıfır). Hepsi aynı yumuşak çan ve ton ailesinden.
   - "Hareketi azalt" ayarı var ve oyuncu seçmediyse cihaz ayarına uyuyor. Konfeti ve parçacıklar bu ayara uyuyor.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 6.1 | **Oyun müziğini çoğaltmak.** (a) Hemen ve ücretsiz: 61. levelden sonra iki oyun parçası her oturumda sırayla çalsın, yalnızca `game_ramp` değil. (b) Sonra: Mustafa'dan eksik listedeki 2 oyun parçası istensin (`game_aurora`, `game_hard`); 136+ bölgelerine dağıtılsın. | **P1** (b), **P2** (a) | Oyuncunun en çok vakit geçirdiği yer level ekranı (filtre 1, 6). (a) tek satırlık ayar. Risk: glacier parçası ilk 60 levelin "tanıtım" havasını taşıyorsa erken levellere özgülüğü azalır. |
| 6.2 | **Yazı tiplerini oyunun içine almak.** Fredoka (4 kalınlık) ve Playfair Display (2 kalınlık), yalnızca Latin ve Türkçe karakterler. Toplam ~100-150 KB `woff2`. Önbellek listesine eklenir, Google bağlantısı kalkar. | **P1** (yayından önce) | Çevrimdışı açılışta görünüm bozulmasın (filtre 1). Gizlilik ve çocuk kitlesi kuralları (filtre 9). Maliyet düşük. Yazı tipi dosyalarının indirilmesi için onayın gerekiyor. |
| 6.3 | **Ayarlardaki test öğelerini ayıklamak.** "Yeni görseller (test)" ve "Oynanış verisi" gizli test paneline taşınsın. "Hata kaydı" oyuncu için "Sorun bildir" adıyla kalsın. | **P2** | Oyuncuya bozuk görünüm seçeneği sunulmasın (filtre 6). Kod değişikliği küçük; test aracı kaybolmaz. |
| 6.4 | **Dokunma alanlarını en az 44'e çıkarmak.** Yalnızca CSS'te `min-height` ve geri düğmesinin boyutu değişir. | **P3** | Fark 2-4 piksel. Küçük çocuk elleri için yararlı olabilir (hedef yaş cevabı). Yerleşimi kaydırma riski az ama ekran ekran bakılmalı. |
| 6.5 | Görsel sıkıştırma ya da kodu paketleme (build adımı) | **Red** | Ölçülen bir sorun yok (filtre 8). Projeye bir derleme adımı ekler ve "derlemesiz" yapıyı bozar. Mağaza paketi büyüklüğü sorun olursa tekrar bakılır. |
| 6.6 | Yazı boyutu ayarı, karanlık mod | **Red** | Küçük yazı neredeyse yok. Karanlık mod bütün görsellerin ikinci bir sürümünü ister; maliyet değerine değmez (filtre 7). |
| 6.7 | Geniş köy zemini görseli | **Bekletilen (P3)** | Köy bugün düzgün görünüyor. 3.4 (köyü büyütmek) ile birlikte ele alınır. |

**Değişiklik önermediklerim:** performans, ses efektleri, "hareketi azalt", ayar anahtarları, uygulama simgesi.

**Kararlar** (2026-12-06, "Hepsini uygula")
- **6.1a uygulandı.** 61. levelden sonra `game_ramp` ve `game_glacier` sırayla çalıyor (`MUSIC.game`, `js/config.js`).
- **6.1b istendi, sonra iptal edildi (2026-12-06).** Kullanıcı: Mustafa'nın yapay zekâ ile müzik üretimi bitti; yeni parça ve ses istişaresi olmayacak. Oyun eldeki 6 parça ve jingle ile çıkar. İstek dosyası kayıt için duruyor: `docs/muzik-istegi-oyun-parcalari.md`.
  - İki parça isteniyor: `game_aurora` (136+) ve `game_hard`. Tarifler `docs/muzik-suno.html` dosyasında (yerelde adı `docs/pofi-muzik-suno.html` olabilir).
  - Parçalar gelince oyuna Claude bağlar. `game_hard` için zor levelleri seçen küçük bir kod değişikliği gerekecek.
- **6.2 uygulandı.**
  - Fredoka ve Playfair Display `assets/fonts/` klasöründe: Latin ve Latin-ext dosyaları, toplam 94 KB, OFL lisans metinleriyle.
  - `index.html` içindeki Google bağlantıları kaldırıldı.
  - Dosyalar önbellek listesinde (`sw.js` `CORE_MEDIA`), çevrimdışı ilk açılışta da yükleniyor.
  - Tarayıcıda denendi: Google'a istek gitmiyor, Türkçe harfler (ğ, ş, İ, ı) Fredoka ile çiziliyor.
- **6.3 uygulandı.**
  - "Yeni görseller (test)" ve "Oynanış verisi" Ayarlar'dan gizli test paneline taşındı ("Görseller ve veri" bölümü).
  - Görselleri kapatma bilgisi artık kayıtta değil, yalnızca test cihazında tutuluyor (`devState.noArt`). Eski kayıtlarda görselleri kapatmış oyuncular görselleri geri görür.
  - "Hata kaydı"nın adı "Sorun bildir" oldu.
  - Oyuncuya bir destek adresi (e-posta) göstermek yayın kararlarına kaldı.
- **6.4 uygulandı.**
  - Düğmeler, köy sekmeleri, geri düğmesi, köy adı düzenleme, ad kutusu ve ana sayfa kartları en az 44 piksel.
  - Kısa ekranlarda (700 piksel ve altı) ana sayfa kartları yer kalsın diye eskisi gibi alçak kalıyor.
  - Telefon boyutunda (375×812) ana sayfa, oyun, köy, mağaza ve ayarlarda 44 pikselden küçük dokunma alanı kalmadı.
- **Mağaza görselleri** (ekran görüntüleri, öne çıkan görsel, video) yayın kararlarıyla birlikte Aşama 7'de.

---

## Aşama 7 — Kapsam kilidi ve GDD v1.0

**Yapılanlar.**
- `GDD.md` v0.2'den v1.0'a baştan yazıldı. Bütün aşamaların kararları tek belgede: oynanış, 21 mekanik, leveller, ilk saat, köy, ekonomi, para kazanma, geri dönme, hikâye, sunum, teknik.
- Kapsam kilidi tablosu GDD bölüm 13'te; açık kararlar bölüm 14'te.
- `docs/tasarim-durumu.md` tarihsel kayıt olarak işaretlendi.

**Bulgular**

1. **Oyun içerik olarak tamam.**
   - Eksik olan yeni özellik değil:
     - yayın altyapısı
     - oyun testi
     - içerik parçaları: 28 etkinlik teması, 2 müzik, mağaza görselleri
   - Aşama 1-6'da önerilen yeni sistemlerin hiçbiri kabul edilmedi ya da önerilmedi. Kabul edilenlerin hepsi ayar, denge ya da düzeltme.
2. **Analitik yalnızca konsola yazıyor.**
   - `track()` (`js/ads.js`) olayları `console.debug` ile yazıyor. Olaylar iyi tanımlı: Aşama 4'te ipucu, devam ve geri al sayıları eklendi.
   - Bir servise bağlanmazsa soft launch hiçbir şey ölçmez. Bekletilen kararların çoğu bu veriye bağlı: 3.3, 4.6, 4.10, 4.11.
3. **Sistem yoğunluğu hâlâ ölçülmedi.**
   - Durum belgesi (10 Kasım) oyunda yaklaşık 30 sistem olduğunu ve bunun hibrit-casual için fazla olduğunu söylemişti.
   - İlk saat ölçümü (Aşama 2) level akışında sorun göstermedi. Ama köyün alt sistemleri bot tarafından hiç denenmedi.
   - Bunu gerçek oyuncu gösterir (1.1).
4. **Kapsamı belirleyen kararlar hâlâ açık:**
   - hedef yaş ve pazar
   - platform ve motor (Unity mi, web sarmalayıcı mı)
   - çevrimiçi servis

   Bunlar yayın işlerinin sırasını ve maliyetini doğrudan değiştiriyor. Tasarımı değiştirmiyorlar.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 7.1 | **Özellik kilidi:** Bugünden soft launch'a kadar yeni sistem yok. Yalnızca hata düzeltme, denge, içerik (görsel, müzik) ve yayın altyapısı. Yeni fikirler "Bekletilenler"e yazılır, soft launch verisiyle değerlendirilir. | **P0** | Bitmiş bir oyunu yayına götürmenin en büyük riski kapsamın sürekli büyümesi (filtre 7, 8). Durum belgesinin "çok fazla sistem" uyarısıyla tutarlı. |
| 7.2 | **Analitiği gerçek bir servise bağlamak.** `track()` tek noktadan bağlanır; oyun kodu değişmez. Servis 5.2 ile birlikte seçilir: Firebase, Unity Gaming Services ya da başka. | **P0** (soft launch öncesi) | Soft launch'ın amacı ölçmek (filtre 1). Bekletilen kararların çoğu buna bağlı. Çocuk kitlesi seçilirse veri kuralları burada uygulanır. |
| 7.3 | **Sistem azaltma adayları, oyun testine kadar bekletilsin.** Oyun testinde bunaltma görülürse önce şunlar ileri bir köy seviyesine kaydırılır ya da gizlenir: konuk Foki'nin görevleri, gazete bilmeceleri, evcil dost oyuncakları, tüccar. Silinmezler. | **Bekletilen (P2)** | Veri olmadan kesmek, çalışan bir şeyi bozabilir (ilke: "sorunu olmayanı değiştirme"). Ama aday listesi şimdiden hazır olursa test sonrası karar hızlı alınır. |
| 7.4 | Soft launch öncesi yeni özellik (sezon kartı, liderlik tablosu, yeni mekanik vb.) | **Red** | 7.1 ile çelişir. Hepsi zaten "Bekletilenler"de ya da reddedildi. |

**Kararlar**
- **7.1 kabul edildi (2026-12-06): özellik kilidi.**
  - Soft launch'a kadar yeni sistem eklenmez.
  - Yapılabilecekler: hata düzeltme, denge, içerik (görsel, müzik) ve yayın altyapısı. (Müzik 2026-12-06'da kapandı.)
  - Yeni fikirler "Bekletilenler"e yazılır ve soft launch verisiyle değerlendirilir.
- **7.4 reddedildi:** 7.1 ile birlikte.
- **7.2 uygulandı (2026-12-06, "Firebase kullanalım, analitiği bağla").**
  - Çevrimiçi servis Firebase (GDD 14.3). `track()` artık `js/analytics.js` üzerinden Firebase Analytics'e gider.
  - Reklam kişiselleştirme ve Google sinyalleri kapalı. Ayarlar'a "Kullanım verisi paylaş" anahtarı eklendi (varsayılan açık).
  - Yakalanan hatalar kısa özetle `js_error` olayı olarak gider (oturumda en çok 5).
  - Firebase projesi açılıp anahtarlar `js/config.js`'e yazılana kadar veri gitmez. Kurulum adımları: `docs/analitik.md`.
- **Ses kapandı (2026-12-06):** Müzik üretimi bitti; ses konusunda yeni istişare ve içerik yok. Kilit kapsamındaki "içerik" artık yalnızca görsel.
- **Görsel istişaresi:** Görsel kararları burada, tasarım istişaresi gibi yürütülür (Aşama 8). Üretim görsel oturumunda, her işte adet, görsel sayısı ve maliyet onayıyla.

**Cevabını beklediğim kararlar**
1. Firebase projesini açıp web uygulaması yapılandırmasını vermen (`docs/analitik.md`, adım 1-4).
2. GDD bölüm 14'teki açık kararlar: hedef kitle, platform ve motor, soft launch tarihi, oyun testi.

---

## Aşama 8 — Görsel istişaresi

Başlangıç: 6 Aralık 2026. Ses kapandı (müzik üretimi bitti); kilit kapsamındaki içerik artık yalnızca görsel. Kararlar burada verilir; üretim görsel oturumunda, her iş için adet, görsel sayısı ve maliyet gösterilip onay alınarak yapılır.

**Bakılanlar.**
- Görsel envanteri: oyunun istediği her görsel kimliği `assets/art` ile karşılaştırıldı (yapılar, kıyafetler, süsler, etkinlikler, evcil dostlar, projeler, güçlendiriciler, balıklar).
- Tarayıcıda 375×812 telefon boyutunda, level 420'de, köy Lv12 bir kayıtla: açılış, ana sayfa, köy (iki panel), köy hayatı listesi, oyun ekranı, harita.
- Uygulama simgeleri (`assets/icons`) ve mağaza için gereken dosyalar.
- Arayüzdeki emoji kullanımı.

**Bulgular**

1. **Oyunun büyük kısmı görselli ve tutarlı.**
   - 491 görsel, tek bir stil (kalın lacivert kontur, pastel, yumuşak gölge). Oyun ekranı, köyün ilk paneli, gardırop, evcil dostlar ve arayüz ikonları aynı aileden.
   - Yapıların 216/240'ı, şapkaların 24/25'i, atkıların, süslerin, balıkların, projelerin ve evcil dostların hepsi görselli.
2. **Liman yapılarının Lv4-5 görseli yok.**
   - Liman kafesi, yolcu teknesi, balık pazarı ve liman çanı: 4 yapı × 3 stil × 2 seviye = 24 görsel eksik.
   - Bu seviyelerde Lv3 görseli büyütülerek çiziliyor. Tarayıcıda Lv4-5 liman yapıları sade Lv3 gibi görünüyor; ilk paneldeki yapılar ise Lv4-5'te kristal, ışık ve süs kazanıyor.
   - Bu dört yapının Lv4-5 yükseltmesi 45-63 kar tanesi; oyunun en pahalı yükseltmeleri (3.1 sonrası). En pahalı ödül görünür bir değişiklik getirmiyor.
3. **Etkinlik temalarının 28'i görselsiz (5.1, bekliyor).**
   - 41 temanın 13'ünde bayrak, jeton ve ödül görseli var. Takvim 28 Aralık 2026'da başlıyor; görselli 13 tema ilk 13 haftayı kapsıyor.
   - **29 Mart 2027 haftasından** sonra etkinlikler emoji jeton ve düz renkli bayrakla görünür. Soft launch tarihi bu tarihe ne kadar yakınsa öncelik o kadar artar.
4. **Mağaza için gereken görseller yok.**
   - Google Play: 512×512 simge (var: `maskable-512` tam kare), **1024×500 öne çıkan görsel (yok)**, en az 2 telefon ekran görüntüsü (yok).
   - App Store: **1024×1024 saydamlıksız simge (yok; elde en büyüğü 512)**, ekran görüntüleri (yok).
   - **Oyunun logosu yok.** Açılış ekranında "Pofi" yazısı Fredoka yazı tipiyle düz metin. Öne çıkan görselde ve mağaza vitrininde bir logo (ad + Pofi) beklenir.
   - Simge iyi çizilmiş ama sade: düz mavi zemin önünde bir penguen. Mağazada penguenli başka oyunların yanında Pofi'yi ayıran bir öğe (buz, bere, balık) yok. Simge, mağazada indirme oranını en çok etkileyen tek görseldir.
5. **Kâşif beresi hâlâ kodla çiziliyor (bekliyor).** Gerçek parayla satılan başlangıç paketinin içinde. Paket satışa açılmadan görseli gelmeli.
6. **Level ekranı 1000 level boyunca aynı görünüyor.**
   - Haritada 6 bölge (Buzul Koyu, Kar Tepeleri, Kuzey Işıkları…) farklı renkte; oyun ekranının zemini ve tahta çerçevesi ise her bölgede aynı açık mavi.
   - Oyuncunun en çok vakit geçirdiği ekran ilerledikçe hiç değişmiyor. Bölge renkleri kodda zaten tanımlı (`MAP_REGIONS`).
7. **Harita seyrek.** Bölge zemini düz renk geçişi, kenarlarda birkaç küçük süs. Köyün zenginliğinin yanında boş kalıyor. Ama harita ikincil bir ekran: Oyna düğmesi leveli doğrudan açıyor.
8. **Köylüler Pofi ile aynı çizim.** 6 köylü, Pofi'nin görseline farklı şapka ve atkı giydirilerek çiziliyor (Kiko daha küçük). Adları, hikâyeleri ve dostluk seviyeleri var.
9. **Emoji az ve çoğu yedek.** Köy hayatı kartları ve başarımlar ikon setini kullanıyor; emoji yalnızca görseli olmayan yerde yedek (etkinlik jetonları, sonuç ekranındaki birkaç satır). Emoji her cihazda farklı görünür, Unity'de hiç görünmez; ama bugün göze batan bir yer yok.
10. **Hikâye kartları görselsiz (K5, bekliyor).** 6 bölüm kartında küçük, kodla çizilen bir Pofi ve metin var.

**Öneriler**

| # | Öneri | Sınıf | Neden |
|---|---|---|---|
| 8.1 | **Mağaza paketi:** oyun logosu (ad + Pofi), 1024×500 öne çıkan görsel, App Store için 1024 simge. Ekran görüntüleri oyundan alınır, Türkçe başlıklar kodla eklenir (ücretsiz). Tahmini 6-8 görsel, **~$0,20**. | **P0** (yayından önce) | Bunlar olmadan mağaza sayfası açılamaz (filtre 1). Logo açılış ekranında da kullanılır. Maliyet çok düşük. |
| 8.2 | **Liman yapıları Lv4-5:** 4 yapı × 3 stil × 2 seviye = 24 görsel. **~$0,30-0,35** (ilk tahmin $0,12-0,15'ti; eski iş tanımına bakınca yapı-stil başına bir sayfa, yani 12 sayfa olduğu görüldü). İlk paneldeki Lv4-5 görselleriyle aynı yöntem (`BLD_Z2`, pofi-r4). | **P1** | En pahalı yükseltmenin görünür karşılığı yok (filtre 1, 5). Köy metası oyunun ikinci ayağı. Kod değişikliği yok, yalnızca dosya. |
| 8.3 | **Kâşif beresi** (1 görsel, **~$0,03**). | **P1** (paket satışa açılmadan önce) | Parayla satılan pakette yer tutucu çizim olmaz (filtre 9). |
| 8.4 | **28 etkinlik teması** (5.1): bayrak, jeton, ödül kıyafeti ve süs. **~$1,9-2,0.** Zamanlama soft launch tarihine bağlı: 29 Mart 2027'den önce oyunda olmalı. | **P1** | Etkinlikler haftalık geri dönme döngüsü (filtre 5). Görselsiz hafta, oyuncuya yarım iş gibi görünür. |
| 8.5 | **Level ekranında bölge rengi:** oyun ekranının zemini ve tahta çerçevesi, haritadaki bölge renklerini alsın. Yalnızca kod, ücretsiz. Karoların ve nesnelerin rengi değişmez (okunurluk). | **P2** | Uzun oyunda ilerleme hissi (filtre 5) ve görsel yorgunluğa karşı ucuz bir çözüm. Bulmacanın okunurluğunu bozmamalı; ekran ekran bakılır. Yeni sistem değil, sunum. |
| 8.6 | **Simge seçenekleri:** mevcut simgenin yanına 2 alternatif (Pofi + bere/buz/balık öğesi). Google Play'in mağaza deneyleri ile soft launch'ta ölçülür. **~$0,06.** | **P2** | Simge indirme oranını en çok etkileyen görsel (filtre 1). Ölçmeden değiştirmek yerine ölçerek seçeriz. |
| 8.7 | **Hikâye görselleri** (K5): 6 bölüm kartı + açılış sahnesi, ~10 görsel, **~$0,30**. | **P2** | Bölge geçişlerini akılda kalır kılar (filtre 5). Oyunun özü değil; soft launch'ı beklemez ama engellemez. |
| 8.8 | Harita bölge zeminleri (6 görsel, ~$0,15) | **P3** | Harita ikincil ekran (filtre 7). 8.5 ile bölge hissinin çoğu ücretsiz gelir. Soft launch verisinde harita kullanımı yüksekse tekrar bakılır. |
| 8.9 | Köylülere ayrı karakter görselleri (6 karakter, birkaç poz) | **P3** | Penguen köyünde aynı tür doğal; şapka ve atkı ayırt ediyor. Yeni pozlar köyün animasyon koduna da dokunur (filtre 7, 8). Oyun testinde köylüler karıştırılırsa tekrar bakılır. |
| 8.10 | Kalan emojileri ikon setiyle değiştirmek | **Red** (şimdilik) | Göze batan bir yer yok; yedekler zaten ikon setinde. Unity'ye taşınırsa orada yeniden ele alınır. |

**Değişiklik önermediklerim:** oyun tahtası ve nesneler, köyün ilk paneli, gardırop, evcil dostlar, arayüz ikon seti, yazı tipleri, Funday açılış ekranı.

**Toplam tahmini maliyet:** P0-P1 (8.1-8.4) ~$2,3; P2 dahil ~$2,7. Pofi görsel harcaması bugüne kadar ~$5,57. Her iş görsel oturumunda ayrı ayrı onayınla başlar.

**Kararlar** (2026-12-06, "8.1-8.5 uygula")
- **8.5 uygulandı.** Level ekranının zemini ve tahta çerçevesi bölgenin rengini alıyor (`MAP_REGIONS.game` ve `.frame`, `js/config.js`; `setGameTheme`, `js/main.js`). Karolar değişmedi. Etkinlik levelleri ve günlük bulmaca varsayılan renkte. Altı bölge tarayıcıda denendi.
- **8.1-8.4 kabul edildi, üretim görsel oturumunda.** İstek dosyası: `docs/gorsel-istek-asama8.md` (8.3 için `docs/gorsel-istek-kasif-beresi.md`). Her iş orada adet, görsel sayısı ve maliyetle ayrıca onayına sunulur.
  - Sıra: 8.3 (bere) → 8.2 (liman yapıları) → 8.1 (logo, öne çıkan görsel, 1024 simge) → 8.4 (28 tema).
  - Güncel tahminler: 8.1 ~$0,15-0,20; 8.2 ~$0,30-0,35; 8.3 ~$0,03; 8.4 ~$1,0-1,5 (ödül kıyafeti gerekmiyor). Toplam ~$1,5-2,1.
  - Mağaza ekran görüntüleri bizde, ücretsiz; 8.2 ve 8.4 oyuna girince alınır.
- **8.6 ve 8.7** (simge seçenekleri, hikâye görselleri) P2 olarak soft launch öncesi uygun zamana kaldı. **8.8, 8.9** bekletiliyor, **8.10** reddedildi.

- **Yayın tarihi (2026-12-06):** Kullanıcı: "henüz tam tarih bilmiyorum, oyun tamamen bitince yakında bile publish edebiliriz, önemli olan tamamlamak". Sabit tarih yok; oyun GDD 13.2'deki liste bitince yayınlanır. 8.4 (28 tema) ve 8.3 (bere) bu yüzden yayın öncesi zorunlu (P0) sayıldı.

**Cevabını beklediğim kararlar**
1. Mağaza görselleri yalnızca Türkçe mi olacak? (Hedef pazar cevabıyla birlikte.)
2. Platform ve motor (GDD 14.2): reklam SDK'sı, satın alma ve gerçek cihaz testi buna bağlı.

---

## Bekletilenler

- **Öneri 1.3 (500 sonrası yeni mekanik):** P3, soft launch verisinden sonra.

- **1000 sonrası içerik:** K1 (`docs/tasarim-durumu.md`) ve öneri 1.3. Soft launch verisinden sonra.
- **Geniş Buzul Koyu zemini ve köy büyüme görselleri (6.7):** P3, öneri 3.4 ile birlikte. Görsel oturumunda, maliyet onayıyla.
- **Öneri 3.3 (kardan adam / deniz feneri etkileri):** `level_fail` verisinden sonra, Aşama 4'te.
- **Öneri 3.4 (köyü yeni bölgeyle büyütmek):** K1 ile birlikte, soft launch'tan sonra.
- **Öneri 4.10 (kar tanesi paketleri) ve 4.11 (sezon kartı):** Soft launch verisinden sonra.
- **Öneri 5.4 (günlük iş listesi):** Oyun testinde (1.1), 2.5 ile birlikte.
- **Öneri 7.3 (sistem azaltma adayları):** Oyun testinden (1.1) sonra. Adaylar: Foki görevleri, gazete bilmeceleri, evcil dost oyuncakları, tüccar. Gizlenir ya da geç açılır, silinmez.
- **Öneri 8.6 (simge seçenekleri) ve 8.7 (hikâye görselleri, K5):** P2, soft launch öncesi uygun zamanda; görsel oturumunda, maliyet onayıyla.
- **Öneri 8.8 (harita bölge zeminleri):** P3, soft launch verisinde harita kullanımı yüksekse.
- **Öneri 8.9 (köylülere ayrı çizim):** P3, oyun testinde köylüler karıştırılırsa.
