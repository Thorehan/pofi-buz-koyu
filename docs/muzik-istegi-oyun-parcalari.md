# Müzik isteği: iki oyun parçası (tasarım istişaresi 6.1b)

> **İPTAL (2026-12-06):** Kullanıcı bildirdi: Mustafa'nın yapay zekâ ile müzik üretimi bitti; yeni parça gelmeyecek, ses konusunda istişare de yapılmayacak.
> Oyun eldeki 6 parça ve kazanma jingle'ıyla çıkar. 61. levelden sonra `game_ramp` ve `game_glacier` sırayla çalar (6.1a). Aşağısı yalnızca kayıt için duruyor.

Kullanıcı onayı: ana sohbet, 2026-12-06 ("Hepsini uygula").
Kime: Mustafa (müzik).

## Neden

Oyun ekranında 1000 level için yalnızca iki parça var:
- `game_glacier` (2:26)
- `game_ramp` (1:29)

61. levelden sonra şimdilik bu ikisi sırayla çalıyor. Günde 15 level oynayan oyuncu yine de aynı 4 dakikayı saatlerce dinliyor.

## İstenen parçalar (öncelik sırasıyla)

Tarifler `docs/muzik-suno.html` dosyasında (yerelde adı `docs/pofi-muzik-suno.html` olabilir): başlık, stil promptu ve hariç tutulacaklar, kopyalanmaya hazır.

1. **`game_aurora` (Kuzey Işıkları Altında):** 136. level ve sonrası, bütün mekaniklerin karıştığı bölge. Süre 2:00–3:00.
2. **`game_hard` (Son Hamle):** Hamle sınırlı zor leveller. Hafif gerilimli ama sevimli. Süre 1:30–2:30.

## Teslim

- **Biçim:** WAV ya da yüksek kaliteli MP3. Dosya adında kesme işareti (') olmasın.
- **Döngü:** Başı ve sonu kesintisiz birleşmeli; parça kendi içinde döner.
- **Kodlama bizde:** -16 LUFS, AAC 112k `.m4a`. Kaynak dosyalar "Tore Oyun Pofi Sound Track" klasörüne konur (git'e girmez).

## Oyuna bağlama

Bu adımı Claude yapacak.
- **`game_aurora`:** `MUSIC.game` listesine (`js/config.js`) `{ from: 136, src: [...] }` olarak eklenir. 136+ levellerde öbür parçalarla sırayla çalar.
- **`game_hard`:** Zor levelleri seçmek için küçük bir kod değişikliği gerekir: level zorluğu (`tier`) ya da hamle sınırı varsa bu parça çalar.
