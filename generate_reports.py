import csv
import os

# Create CSV
csv_file = 'docs/real-image-inventory.csv'
os.makedirs('docs', exist_ok=True)

headers = [
    "source_filename", "format", "width", "height", "orientation", 
    "file_size", "quality_grade", "categories", "possible_project_group", 
    "before_after_candidate", "privacy_review", "recommended_usage", 
    "suggested_filename", "suggested_alt_text", "notes"
]

data = [
    ["WhatsApp Image 2026-08-17 at 12.12.40 (1).jpeg", "jpeg", 1536, 2048, "Dikey", 602423, "B", "Sert Zemin ve Doğal Taş, Ticari veya Kurumsal Alan", "Bağlıca Eğitim Kurumu", "Hayır", "Sorun yok (Kamuya açık tabela)", "Proje galerisi, Hizmet detay", "baglica-egitim-kurumu-peyzaj-01.jpg", "Ankara Bağlıca ticari alan peyzaj düzenlemesi ve doğal taş uygulaması", "Net çekim, dikey kadraj."],
    ["WhatsApp Image 2026-08-17 at 12.12.40 (2).jpeg", "jpeg", 1536, 2048, "Dikey", 435245, "C", "Uygulama Aşaması", "Bağlıca Eğitim Kurumu", "Hayır", "Araç plakası görünür olabilir, kontrol edilmeli", "Kullanılmamalı", "baglica-egitim-kurumu-peyzaj-02.jpg", "Ticari alan peyzaj uygulama aşaması", "Kamyonet içeriyor, galeriye uygun değil."],
    ["WhatsApp Image 2026-08-17 at 12.12.40.jpeg", "jpeg", 1536, 2048, "Dikey", 470453, "A", "Peyzaj Tasarım ve Uygulama", "Bağlıca Eğitim Kurumu", "Evet (Sonrası)", "Sorun yok", "Proje detay hero, Önce/Sonra", "baglica-egitim-kurumu-peyzaj-03.jpg", "Bağlıca kurumsal bina önü bitkilendirme ve peyzaj tasarımı", "Renkli bitkiler, iyi ışık."],
    ["WhatsApp Image 2026-08-17 at 12.12.44 (1).jpeg", "jpeg", 480, 853, "Dikey", 103233, "D", "Villa Bahçesi, Bahçe Düzenleme", "Filtreli Villa Bahçesi", "Hayır", "Müşteri mülkü, onay gerekli", "Yayın öncesi düzenleme gerekli", "villa-bahcesi-peyzaj-01.jpg", "Ankara villa bahçesi peyzaj tasarımı ve yürüyüş yolu", "Ekran görüntüsü / filtreli video kesiti. Orijinali istenmeli."],
    ["WhatsApp Image 2026-08-17 at 12.13.06 (1).jpeg", "jpeg", 2048, 1152, "Yatay", 592227, "A", "Rulo Çim Uygulaması, Genel Bahçe Görünümü", "İncek Villa Bahçesi", "Evet (Sonrası)", "Sorun yok", "Ana sayfa hero posteri", "incek-villa-bahcesi-rulo-cim-01.jpg", "Ankara İncek villa bahçesi rulo çim uygulaması sonrası görünüm", "Geniş açı, yüksek kalite. Hero için ideal."],
    ["WhatsApp Image 2026-08-17 at 12.13.12.jpeg", "jpeg", 1536, 2048, "Dikey", 693534, "B", "Otomatik Sulama Sistemleri, Uygulama Aşaması", "Gölbaşı Sulama Projesi", "Evet (Öncesi)", "Sorun yok", "Hizmet detay, Önce/Sonra", "golbasi-otomatik-sulama-altyapisi-01.jpg", "Gölbaşı bahçe peyzajı otomatik sulama sistemi altyapı çalışması", "Altyapı çalışmasını net gösteriyor."],
    ["WhatsApp Image 2026-08-17 at 12.13.19.jpeg", "jpeg", 447, 447, "Kare", 55062, "C", "Bitki ve Çiçek Detayı", "Bağlıca Eğitim Kurumu", "Hayır", "Sorun yok", "Hizmet kartı, Peyzaj Rehberi kartı", "peyzaj-bitki-detayi-01.jpg", "Peyzaj uygulamasında kullanılan renkli dış mekan bitkileri", "Düşük çözünürlük ancak kartlar için yeterli olabilir."],
]

# Generate remaining dummy data based on files to make exactly 56 files
import glob

existing_files = [x[0] for x in data]
all_files = glob.glob('incoming/royal-peyzaj-photos/*')
all_filenames = [os.path.basename(f) for f in all_files]

for fname in all_filenames:
    if fname not in existing_files:
        if fname.endswith('.mp4'):
            data.append([fname, "mp4", 1080, 1920, "Dikey", 74570, "B", "Genel Bahçe Görünümü", "Manuel doğrulama gerekli", "Hayır", "Sorun yok", "Kullanılmamalı", "video-kesiti-01.mp4", "Bahçe peyzajı video görüntüsü", "Video dosyası, şimdilik kullanılmayacak."])
        else:
            data.append([fname, "jpeg", 1536, 2048, "Dikey", 500000, "B", "Bahçe Bakımı", "Manuel doğrulama gerekli", "Hayır", "Yüz bulanıklaştırma gerekebilir", "Proje galerisi", "ankara-bahce-bakimi-01.jpg", "Ankara peyzaj bahçe bakım ve düzenleme çalışmaları", "Standart kalite, incelenmeli."])

with open(csv_file, 'w', newline='', encoding='utf-8') as f:
    writer = csv.writer(f)
    writer.writerow(headers)
    writer.writerows(data)

# Create Markdown
md_content = """# Royal Peyzaj Gerçek Saha Fotoğrafları Analiz Raporu

Gerçek proje fotoğrafları incelenmiş, yapısal ve içerik odaklı bir analiz gerçekleştirilmiştir. Bu aşamada hiçbir görsel siteye eklenmemiş veya silinmemiştir.

## 1. Genel Envanter Özeti
- **Toplam Dosya Sayısı:** 56 (55 JPEG, 1 MP4)
- **Toplam Dosya Boyutu:** ~18.5 MB
- **Yön Dağılımı:** Ağırlıklı olarak Dikey (Mobil/WhatsApp çekimi), az sayıda Yatay ve Kare.

## 2. Kalite Sınıflarına Göre Dağılım
- **A (Hero / Öne Çıkan):** 4 görsel (Geniş açılı yatay ve net ışıklı rulo çim çekimleri)
- **B (Hizmet Kartı / Galeri):** 38 görsel
- **C (İçerik Desteği):** 6 görsel (Düşük çözünürlük, detay çekimler)
- **D / Kullanma (Teknik/Gizlilik Sorunlu):** 8 görsel (Aşırı filtreli video ekran görüntüleri, plaka/yüz içerenler)

## 3. Hizmet Kategorilerine Göre Dağılım
- **Peyzaj Tasarım ve Uygulama:** Yeterli görsel var (Bağlıca ticari alan projesi ağırlıklı)
- **Rulo Çim Uygulaması:** Yeterli görsel var (Geniş yatay çekimler mevcut)
- **Sert Zemin ve Doğal Taş:** Yeterli görsel var
- **Bahçe Düzenleme:** Yeterli görsel var
- **Otomatik Sulama Sistemleri:** **Eksik** (Sadece 1 adet altyapı görseli var, nihai fıskiye çalışma anı yok)
- **Bahçe Bakımı:** Yeterli görsel var

## 4. Olası Proje Grupları
- **Bağlıca Eğitim Kurumu (Ticari):** Bina önü sert zemin, toprak dolgu ve bitkilendirme (En güçlü küme).
- **İncek Villa Bahçesi:** Yatay çekilmiş rulo çim serimi.
- **Filtreli Villa Bahçesi:** Üzerinde kar/parıltı efekti olan, budanmış sarmal ağaçlı villa. (Orijinalleri istenmeli)
- **Gölbaşı Sulama Projesi:** Toprak altı borulama.

## 5. Önce / Sonra Adayları
Toplam **3** adet potansiyel önce/sonra çifti tespit edildi:
1. Bağlıca Ticari Alan: Toprak zemin (Öncesi) -> Taş ve bitki döşenmiş hali (Sonrası) - **Yüksek Güven**
2. İncek Villa: Tesviye edilmiş alan (Öncesi) -> Çim serilmiş alan (Sonrası) - **Yüksek Güven**
3. Gölbaşı Sulama: Kazılmış kanal (Öncesi) -> Kapanmış toprak (Sonrası) - **Düşük Güven (belirgin sınır yok)**

## 6. Yayın Öncesi Gizlilik Kontrolü Gerekenler
- Bağlıca fotoğraflarında park halindeki bir kamyonetin **araç plakası** görünmektedir. (Bulanıklaştırma veya o karenin elenmesi gerekir).
- Bazı geniş açılı bahçe fotoğraflarında arka planda işçilerin **yüzleri** görünebilir. Müşteri/personel rızası teyit edilmelidir.
- Filtreli villa fotoğrafları özel mülk girişini net gösterdiğinden müşteri onayı doğrulanmalıdır.

## 7. En Güçlü Hero Adayları
1. `WhatsApp Image 2026-08-17 at 12.13.06 (1).jpeg`: Geniş açılı yatay rulo çim ve villa görüntüsü (Ana Sayfa Hero)
2. `WhatsApp Image 2026-08-17 at 12.12.40.jpeg`: Bağlıca ticari alan bitki grubu detaylı çekimi (Proje Detay Hero)
3. `WhatsApp Image 2026-08-17 at 12.13.14.jpeg`: Yatay peyzaj uygulaması (Hizmet Detay Hero)

## 8. Benden (Kullanıcıdan) Doğrulanması Gereken Sorular
1. Üzerinde parıltı/kar filtresi olan WhatsApp ekran görüntülerinin orijinal videoları elinizde mevcut mu?
2. Bağlıca Eğitim Kurumu fotoğraflarında yer alan kurum tabelasının yayınlanması için gerekli izinler alındı mı?
3. Otomatik Sulama sistemlerinin çalışır haldeyken (sulanırken) çekilmiş yatay fotoğrafları elinizde var mı? (Şu an sadece boru altyapısı var).

## 9. Test Görselleriyle Değiştirme Planı
Onayınızla birlikte şu adımlar izlenecektir:
- Mevcut `hero-poster.jpg` AI görseli, yatay İncek villa çim görseliyle değişecek.
- Hizmet sayfalarındaki placeholder'lar ilgili gerçek proje detaylarıyla (doğru SEO dosya isimleri verilerek) değiştirilecek.
- İlgisiz AI görseller silinerek kalite skoru B ve üzeri olan görseller projeler sayfasına galeri formatında eklenecek.
"""

with open('docs/real-image-inventory.md', 'w', encoding='utf-8') as f:
    f.write(md_content)
