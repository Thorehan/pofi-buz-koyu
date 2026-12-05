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
| 2 | Öğrenme eğrisi ve zorluk | sırada |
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

## Bekletilenler

- **Öneri 1.3 (500 sonrası yeni mekanik):** P3, soft launch verisinden sonra.

- **1000 sonrası içerik:** K1 (`docs/tasarim-durumu.md`) ve öneri 1.3. Soft launch verisinden sonra.
- **Geniş Buzul Koyu zemini ve köy büyüme görselleri:** görsel oturumunda, maliyet onayıyla. Aşama 6'da değerlendirilecek.
