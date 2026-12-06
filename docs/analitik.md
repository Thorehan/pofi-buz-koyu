# Analitik: Firebase Analytics (GA4)

Karar: kullanıcı, 2026-12-06 ("Firebase kullanalım, analitiği bağla"). Tasarım istişaresi 7.2.

## Bugünkü durum

- Oyundaki bütün `track()` çağrıları `js/analytics.js` üzerinden Firebase'e gider. Oyun kodu değişmedi.
- **Henüz veri gitmiyor:** `js/config.js` içindeki `FIREBASE` değerleri boş. Boş kaldıkça olaylar yalnızca konsola yazılır.
- Firebase, açılıştan sonra boşta kalınca CDN'den yüklenir (sürüm `FIREBASE.sdk`). Çevrimdışıysa yüklenmez, oyun etkilenmez.
- Geliştirme makinesinde (localhost) veri gitmez. Test panelinde "Analitiği bu cihazda dene" açılınca olaylar DebugView'a gider.

## Kurulum (sende, yaklaşık 10 dakika)

1. [console.firebase.google.com](https://console.firebase.google.com) > **Proje ekle**. Ad önerisi: `pofi-buz-koyu`.
2. "Google Analytics'i etkinleştir" adımında **açık** bırak. Hesap olarak stüdyo hesabını seç (yoksa yeni oluştur).
   - Veri paylaşım ayarlarında Google ürünleri ve reklamla ilgili seçenekleri kapalı bırakabilirsin; oyun reklam kişiselleştirmesi kullanmıyor.
3. Proje açılınca **Proje ayarları > Genel > Uygulamalarınız > Web (</>)**. Takma ad: `Pofi web`. Hosting kutusu gerekmez.
4. Çıkan `firebaseConfig` bloğunu bana yapıştır (ya da `js/config.js` içindeki `FIREBASE` alanlarına kendin yaz).
   - Bu değerler gizli değildir; her web sitesinin kaynağında görünür. Commit'lenmesi sorun değil.
5. Google Cloud konsolunda (aynı proje) **API ve Hizmetler > Kimlik bilgileri > Browser key**: "HTTP yönlendirenleri" kısıtlamasına oyunun alan adını ekle. Böylece anahtar başka sitede kullanılamaz.

Bundan sonrasını ben yaparım: değerleri yazar, test panelinden DebugView ile olayların geldiğini doğrularım.

## Gizlilik ayarları (kodda sabit)

- Reklam depolama, reklam kişiselleştirme ve Google sinyalleri **kapalı** (`ad_storage`, `ad_user_data`, `ad_personalization`: denied).
- Sayfa görüntüleme olayı gönderilmez; yalnızca oyunun kendi olayları ve Firebase'in otomatik oturum olayları (ilk açılış, oturum başlangıcı, etkileşim süresi) gider. D1/D7 tutma bu otomatik olaylardan hesaplanır.
- **Ayarlar > Kullanım verisi paylaş** (varsayılan açık). Kapatılınca Firebase hiç yüklenmez ve toplama durur.
- Oyuncu adı, yedek kodu gibi kişisel bilgiler hiçbir olayda gönderilmez.

**Sende kalan yasal işler (P0, GDD 13.2):**
- Gizlilik politikası Firebase / Google Analytics kullanımını ve toplanan veriyi anlatmalı. Giriş ekranındaki "Gizlilik Politikası" yazısı bugün bir sayfaya bağlı değil.
- Avrupa Birliği'ne de çıkılacaksa, ilk açılışta açık onay penceresi gerekir (bugün varsayılan açık, ayardan kapatılabilir). Yalnızca Türkiye için de KVKK açısından politikada açık bilgilendirme şart.
- 13 yaş altı hedeflenirse (GDD 14.1): Google Play Aileler politikasına göre analitik kalabilir ama reklam kimliği toplanmamalı. Mağaza paketinde bu ayar kapatılır.

## Soft launch'ta bakılacak olaylar

| Soru | Olaylar |
|---|---|
| Oyuncu ilk dakikalarda kalıyor mu? | `login`, `intro_complete`, `level_start` / `level_complete` (level 1-30), otomatik `first_visit` / `session_start` |
| Hangi levelde bırakıyor? | `level_start`, `level_complete`, `level_fail`, `stuck`, `hint_nudge` (parametre: `level`, `moves`, `min`, ipucu/devam/geri al sayıları) |
| Zor leveller fazla mı zor? | `level_start` (`tier`) ile `level_fail` / `level_complete` birlikte; `booster_used`, `hint_buy` |
| Ödüllü reklam izleniyor mu? | `rv_start`, `rv_watched`, `rv_skipped`, `multiplier_result` (parametre: `placement`) |
| Satın alma | `iap_click`, `iap_start`, `iap_purchase`, `iap_cancel` (parametre: `item`, `price`) |
| Geri dönme | `daily_reward_claim`, `daily_puzzle_start` / `_complete`, `quest_claim`, `event_claim`, `away_card` |
| Köy metası ilgi görüyor mu? | `village_upgrade`, `village_level`, `decor_buy`, `wardrobe_buy`, `pet_adopt`, `order_deliver`, `festival_give` |
| Hatalar | `js_error` (kısa mesaj, ekran, level; oturumda en çok 5) |

Olayların tam listesi: kodda `track(` araması (yaklaşık 80 olay). `dev_` ile başlayan test paneli olayları gönderilmez.

Firebase konsolunda **Analytics > Events** ekranında önemli olayları (ör. `level_complete`, `iap_purchase`) "dönüşüm" olarak işaretlemek ve `level`, `tier`, `placement`, `item` parametrelerini **özel boyut** olarak eklemek gerekir; yoksa raporlarda parametreler görünmez. Bunu Firebase projesi açılınca birlikte yaparız.

## Mağaza paketi ve Unity

- Web sürümü bir sarmalayıcıyla (Capacitor vb.) mağazaya çıkarsa: yerel Firebase eklentisine geçilir (daha doğru oturum ölçümü, reklam kimliği ayarı). Değişen yalnızca `js/analytics.js` olur.
- Unity'ye taşınırsa: Firebase Unity SDK'sı kullanılır, **olay adları ve parametreler aynı kalır**; böylece web testi ile mağaza verisi karşılaştırılabilir.
- Aynı Firebase projesi ileride giriş, bulut kaydı ve uzaktan ayar (5.2) için de kullanılabilir.
