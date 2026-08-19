# Faz 8.9.3 — Klasör Tabanlı Otomatik Medya Yönetimi Raporu

Kategori atamalarının "tahmin yasakları" kapsamında manuel olarak yürütülmesi ihtiyacına yönelik kalıcı ve otomatik bir çözüm geliştirilmiştir. Artık veritabanı veya karmaşık admin panellerine gerek kalmadan, geliştiricinin içerik klasörlerine sürükleyip bıraktığı fotoğraflar (ve videolar) sistem tarafından otomatik olarak yayınlanmakta ve indekslenmektedir.

## 1. Yeni Sistemin Mimarisi (Dosya Tabanlı Klasörleme)

Yeni yapı `content/media/` dizini altında organize edilmiştir:
- `yuzme-havuzu/`
- `selale/`
- `yapay-kaya/`
- `dis-cephe/`
- `kilit-tasi/`
- `bordur-tasi/`

**Desteklenen Formatlar:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.mp4`, `.webm`

Sistem her bir kategorinin altına eklenen dosyaları tarar, **SHA-256 checksum** üzerinden kopyaları tekilleştirir, public kopyalarını güvenle `public/media/generated/` içine taşır ve TS tabanlı arama ile galeri sayfalarını otomatik olarak besler.

## 2. Taşınan Başlangıç Medyası

Onaylı kaynaklardan, kategori bilgisi tartışmasız olan aşağıdaki dosyalar kaynak klasörlere taşınarak sisteme giriş yapıldı:
- `villa-bahcesi-video-01.mp4` → `yuzme-havuzu`
- `villa-bahcesi-video-02.mp4` → `yuzme-havuzu`
- `villa-bahcesi-video-03.mp4` → `yuzme-havuzu` VE `selale`
- `havuz-cevre-duzenleme-video-01.mp4` → `yuzme-havuzu`

*Toplam 4 medya kopyası oluşturuldu ancak 1 tanesi birden fazla kategoride olduğu için SHA-256 algoritması sayesinde 3 tekil medya (1 tanesi birleştirilmiş 2 kategori ile) olarak sisteme işlendi.*

Diğer klasörler (örn. `yapay-kaya`, `bordur-tasi`) içerik üretimi sonradan yapılacağı için boş bırakılmış, ve "İçerik Hazırlanıyor" ibaresiyle sisteme kaydedilmiştir.

## 3. Metadata Yan Dosyaları (`.json`)

Özel açıklama eklemek için her medyanın yanına medya ile aynı isimde `.json` eklenebilmektedir. Videolar için JSON dosyalarına "poster" ve "description" bağlamaları yapılarak aktarıldı.

Aynı medya kopyasının farklı klasörlerde bulunması ve ikisinin de farklı meta-json içermesi ihtimaline karşın build-time **"Conflicting JSON"** koruması geliştirilmiştir.

## 4. Kullanım ve Build Akışı

Sistemin otomatikleşmesini sağlayan yeni komutlar:
- `npm run generate:media`: Medyayı günceller, index ve public asset'lerini hazırlar.
- `npm run verify:media`: İndekste arta kalan çöp veri var mı (orphaned) veya boş kategori var mı diye check-up yapar.

`package.json` içerisine `predev` ve `prebuild` hook'ları eklenmiştir. Vercel üzerinde veya yerelde `npm run build` komutu verildiğinde artık önce resim ve videolar derlenecek, ardından site build'i gerçekleşecektir. 

**Medya ekleme / çıkarma adımları:**
1. Medya dosyasını ilgili kategori klasörüne atın (veya silin).
2. `npm run generate:media` ve ardından `npm run verify:media` çalıştırın.
3. Sonuçları git'e commit'leyip gönderin. (`content` ve `generated` klasörleri Git'te kalıcıdır.)

## 5. UI Geliştirmeleri

- `/projeler/kategori/[slug]` sayfası bütünüyle yeniden oluşturuldu ve `generatedMediaIndex` üzerinden veri çekmeye başladı.
- `/uygulamalar` isimli yeni bir ana galeri sayfası oluşturularak 6 kategori, foto/video sayılarıyla birlikte sunuldu.
- `app/projeler` (Ana projeler sayfası) en alt kısmına doğrudan `/uygulamalar` (Saha galerisi) yönlendirme bağlantısı eklendi.

## 6. Test Çıktıları

Otomatik CI/CD onay test komutları %100 başarıyla sonuçlandı:
| Komut | Hata Kodu (Exit Code) | Durum |
| ----- | --------------------- | ----- |
| `npm run generate:media` | `0` | Başarılı |
| `npm run verify:media` | `0` | Başarılı |
| `npm run lint` | `0` | Başarılı (Yeni uyarılar çözüldü) |
| `npm run verify:search` | `0` | Başarılı |
| `npm run verify:videos` | `0` | Başarılı |
| `npm run build` | `0` | Başarılı (35 Static Sayfa) |

Ayrıca *Ekleme/Kaldırma/Checksum Merge/JSON Conflict* senaryoları izole bir test scripti ile canlı veriler üzerinde denenmiş ve senaryoların tamamında istenilen deterministik davranış (hatalı json'da build durdurma, temizlemede orphaned dosya kaldırma vb.) yakalanarak doğrulanmıştır.
