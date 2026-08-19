# Kategori Medya Yönetimi

Bu klasöre ilgili kategoriyle alakalı fotoğraf veya videoları ekleyebilirsiniz. Sistem, geliştirme veya build sürecinde otomatik olarak bu medyaları tarayarak site içerisine dahil edecektir.

## Desteklenen Formatlar
- **Fotoğraflar:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`
- **Videolar:** `.mp4`, `.webm`

## Dosya Adlandırma Standardı
- Sadece küçük harf kullanın.
- Türkçe karakter kullanmayın (ç, ş, ğ, ü, ö, ı).
- Boşluk kullanmayın, kelimeleri tire (`-`) ile ayırın.
- Örnek: `cankaya-villa-yuzme-havuzu-01.jpeg`

## Çoklu Kategori Eklemeleri
Aynı fotoğrafın veya videonun birden fazla kategoride (örn: hem `yuzme-havuzu` hem `selale`) görünmesini isterseniz, aynı dosyayı diğer kategori klasörlerine de doğrudan kopyalayın. Sistem, dosya adından bağımsız olarak SHA-256 içeriği üzerinden dosyanın aynı olduğunu tespit edecek ve sitede sadece tek bir kopya (birleşik kategori) olarak tutacaktır.

## Ek Metadata JSON Kullanımı (İsteğe Bağlı)
Bir medyanın altına isim, açıklama ve bağlamak istediğiniz projeyi yazmak isterseniz medya ismiyle aynı bir `.json` dosyası ekleyebilirsiniz.
Örnek: `cankaya-villa-yuzme-havuzu-01.json`
```json
{
  "title": "Çankaya Villa Yüzme Havuzu",
  "alt": "Çankaya villa bahçesinde tamamlanan yüzme havuzu uygulaması",
  "description": "Havuz ve çevre düzenlemesinden saha görünümü.",
  "projectSlug": "cankaya-villa-bahcesi",
  "sortOrder": 1,
  "featured": false
}
```
*(Not: Video için json içinde ek olarak `"poster": "/images/projects/..."` yolu verebilirsiniz.)*

## Yayınlama
Değişikliklerinizi ekledikten sonra şu adımları izleyin:
1. `npm run generate:media`
2. `npm run verify:media`
3. `git add content/media data/generated public/media/generated`
4. `git commit -m "content: update Royal Peyzaj media"`
5. `git push origin main`
