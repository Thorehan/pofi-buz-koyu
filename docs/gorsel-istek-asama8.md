# Görsel isteği: Aşama 8 kararları (8.1-8.4)

Kullanıcı kararı (ana sohbet, 2026-12-06): "8.1-8.5 uygula". 8.5 yalnızca koddu ve yapıldı. Aşağıdakiler görsel oturumunun işi.
**Onay kuralı geçerli:** Görsel oturumu her iş için adet, görsel sayısı ve kesin maliyet tahminini gösterip kullanıcının onayını alır. Aşağıdaki tutarlar kaba tahmindir.

Sıra önerisi: 8.3 → 8.2 → 8.1 → 8.4. 8.1'in ekran görüntüleri 8.2 ve 8.4 oyuna girdikten sonra alınır.
Çıktılar her zamanki gibi `PofiBuzKoyu/assets/...` klasörüne, ana sohbete dosya listesi ve yerleşim notuyla teslim edilir.

---

## 8.3 Kâşif beresi (önce bu)

Ayrı istek dosyası: `docs/gorsel-istek-kasif-beresi.md` (1 görsel, ~$0,03). Başlangıç paketi gerçek parayla satılacağı için bu iş paket satışa açılmadan bitmeli.

---

## 8.2 Liman yapıları Lv4-5

**Ne:** 4 yapı × 3 stil × 2 seviye = **24 görsel**, **12 istek** (her yapı-stil için bir sayfa: Lv3 yeniden çizilir ve atılır, Lv4 ve Lv5 eklenir). Tahmin **~$0,30-0,35**.

**Yöntem:** pofi-r4 ile aynı (`tools/mkjob_pofi_r4.py`).
- Referans: o yapının kendi Lv1-3 sayfası (liman yapılarının üretildiği iş).
- `scale_anchor`: Lv3 görselinin yüksekliği; `names`: `bld_<id>_s<i>_lv4`, `bld_<id>_s<i>_lv5`.
- Seviye tarifi r4'teki `LV45` ile aynı aile olsun (Lv4 belirgin büyük ve zengin, Lv5 en görkemli). Liman temasına uygun vurgu: kuzey ışığı kristalleri yerine ya da yanında fener ışıkları, bayrak dizileri, altın süsler.
- Her görselde tek ve net bir renk vurgusu kalsın (tente, gövde boyası, çan metali); oyuncu renk paleti bu bölgeyi boyar.

| Yapı (`id`) | Stil 0 | Stil 1 | Stil 2 |
|---|---|---|---|
| Liman kafesi (`cafe`) | Ahşap | Kırmızı tente | Buz camı |
| Yolcu teknesi (`ferry`) | Kırmızı | Mavi | Sarı |
| Balık pazarı (`market`) | Tenteli | Kulübe | Buz tezgâhı |
| Liman çanı (`bell`) | Bronz | Gümüş | Altın |

**Oyuna bağlama (ana sohbet):** Dosyalar `assets/art`'a konunca `js/art.js` içindeki `BLD_Z2` tablosuna 12 ölçek değeri (`cafe_s0` … `bell_s2`) eklenir. Değerler görsel oturumunun ölçek çıktısından (Lv3 yüksekliği / Lv4-5 sayfasındaki Lv3 yüksekliği) gelir; teslimde bu 12 sayı da verilsin. Değer girilmezse oyun eski Lv3 görselini kullanmaya devam eder.

---

## 8.1 Mağaza paketi

**Ne:** ~6 görsel, tahmin **~$0,15-0,20**.

1. **Oyun logosu** (2 seçenek, 1024², saydam zemin)
   - Büyük, tombul, el çizimi "Pofi" harfleri; oyunun stilinde (lacivert #1d3557 kontur, pastel buz mavisi ve beyaz kar dolgusu, harflerin üstünde kar kapağı).
   - Pofi harflerin yanında ya da "i"nin üstünde, kırmızı bere ve atkıyla.
   - **Görselde yalnızca "Pofi" yazısı olsun.** "Buz Köyü" alt yazısı Türkçe karakter içerdiği için kodla, Fredoka yazı tipiyle eklenir.
   - Dosya: `assets/logo/pofi-logo.webp` (+ büyük PNG aslı görsel klasöründe kalır).
2. **Öne çıkan görsel** (Google Play 1024×500; 2 seçenek, 1536×1024 üretilip kırpılır)
   - Sahne: Pofi buzda kayarken (pofi_slide_side pozu gibi), arkada köy ve kuzey ışıkları. Sol %45 sade gökyüzü (logo oraya konacak).
   - Yazı yok. Logo ve alt yazı kodla bindirilir.
   - Dosya: `docs/magaza/one-cikan.png` (1024×500, saydamsız).
3. **App Store simgesi** (1 görsel, 1024², tam kare, saydamlık yok, köşe yuvarlatma yok)
   - Mevcut simgenin (`assets/icons/icon-512.png`) aynısı, 1024 boyutunda yeniden çizim. Referans olarak bu dosya gönderilir.
   - Dosya: `docs/magaza/ikon-1024.png`.

**Ana sohbetin işi (ücretsiz):** 4-6 telefon ekran görüntüsü (oyundan, 1080×1920 ve App Store 1290×2796), üstte kısa Türkçe başlıklarla; logonun açılış ekranına konması; öne çıkan görsele logonun bindirilmesi.

---

## 8.4 28 etkinlik teması

**Son tarih:** 29 Mart 2027 haftası (takvimin 14. haftası) gelmeden oyunda olmalı.

**Ne:** pofi-r10 (ilk 13 tema) ile aynı üç parça, her tema için:
- bayrak `ev_banner_<id>` (`kind: banner`, sol %60 sade)
- jeton `ev_token_<id>` (yuvarlak, tek büyük simge, 24 pikselde okunur)
- hatıra süsü `decor_ev_<id>` (köye konan küçük süs)

Toplam **84 parça**. Tahmin **~$1,0-1,5** (r10'da 13 tema, kıyafetlerle birlikte $0,90 tuttu). Ödül kıyafeti istenmiyor: yalnızca `aurora` temasının ödülü var (`starhat`, görseli mevcut).

| `id` | Tema | Bugünkü emoji (fikir için) |
|---|---|---|
| aprilfool | Şaşkın Pofi | 🤪 |
| aurora | Kuzey Işığı Haftası | ✨ |
| crystal | Kristal Mağara | 💎 |
| penguinday | Dünya Penguen Günü | 🐧 |
| gullmail | Martı Postası | ✉️ |
| mothers | Anneler Günü Kakaosu | 🌸 |
| whales | Balina Göçü | 🐋 |
| olympics | Kızak Olimpiyatı | 🏅 |
| angler | Usta Balıkçı | 🎣 |
| kites | Uçurtma Rüzgârı | 🪁 |
| ocean | Okyanus Haftası | 🌊 |
| fathers | Babalar Günü Balık Turu | 🎣 |
| midnightsun | Gece Yarısı Güneşi | ☀️ |
| skating | Buz Pateni Şampiyonası | ⛸️ |
| treasure | Hazine Sandığı | 🗝️ |
| emoji | Emoji Penguenler | 😄 |
| snowball | Kartopu Savaşı | ⚪ |
| friendship | Dostluk Haftası | 🤝 |
| compass | Pusula Avı | 🧭 |
| meteors | Yıldız Kayması | 🌠 |
| harborfair | Liman Panayırı | 🎪 |
| school | Okula Dönüş | ✏️ |
| harvest | Kakao Hasadı | ☕ |
| animals | Hayvan Dostları | 🐾 |
| ghostseal | Hayalet Fok Gecesi | 🎃 |
| feast | Kakao Sofrası ve Büyük İndirim | 🥧 |
| lanternnight | Fener Gecesi | 🏮 |
| winterfest | Kış Şenliği | 🎄 |

Tam adlar, renkler ve metinler `js/config.js` → `EVENT_THEMES` içinde (her temanın `color` değeri bayrak ve jeton kenarının rengi olsun).

**Oyuna bağlama (ana sohbet):** Görseller gelince her temaya `art: true` yazılır ve `DECOR_ITEMS` listesine `ev_<id>` süsleri eklenir (ilk 13 temadaki gibi).
