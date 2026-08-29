# Faz 9.3 — Admin Galeri Yönetimi Manuel Test Senaryoları

Bu doküman, Galeri Admin arayüzünün kalitesini ve güvenliğini manuel olarak test etmek için kullanılacak adımları içerir.

## Test Senaryoları

1. **JPG yükleme:** Yeni galeri ekranından geçerli boyutlarda (örn 1MB) bir JPG seçin. Yüklemenin başarılı olduğunu, DB kaydının oluşturulduğunu ve `gallery/images/` dizininde dosya bulunduğunu onaylayın.
2. **WebP yükleme:** Bir WebP formatlı görsel seçip yükleyin. Başarıyla kaydedildiğini doğrulayın.
3. **MP4 yükleme:** MP4 uzantılı bir saha videosu (20MB altı) seçip yükleyin. Tarayıcıda bir posterin otomatik üretildiğini ve `gallery/videos/` ile `posters/` dizinlerine eklendiğini gözlemleyin.
4. **8 MB üzeri fotoğraf reddi:** 8 MB'dan büyük bir görsel seçin. İstemci tarafı doğrulamasının uyarı verdiğini gözlemleyin.
5. **20 MB üzeri video reddi:** 20 MB'dan büyük bir MP4 seçin. İstemci tarafı uyarısı alınmalıdır.
6. **Desteklenmeyen format reddi:** `*.pdf`, `*.svg` veya `*.gif` dosyası seçildiğinde "desteklenmeyen bir format" uyarısı alınmalıdır.
7. **Çoklu kategori:** Yükleme ekranında "Kategoriler" kısmından birden fazla seçim (örn. Havuz + Şelale) yapıldığını, işlemin ardından medya düzenleme ekranında her iki kategorinin de işaretli olduğunu teyit edin.
8. **Bir işlemde çoklu dosya:** 5-10 arası dosyayı aynı anda sürükleyip bırakarak toplu seçin. Yüklemenin sıralı/toplu başarıyla ilerlediğini gözlemleyin.
9. **Duplicate checksum:** Sistemde halihazırda var olan aynı dosyayı (aynı checksum) tekrar seçip yüklemeyi deneyin. Duplicate (Kopya) uyarısı vermeli ve dosya mükerrer olarak Storage'a eklenmemelidir.
10. **Taslak kaydetme:** Durumu "Taslak" (draft) olarak yükleyin. Listeleme sayfasında "TASLAK" etiketiyle görünmeli, halka açık rotalarda bulunmamalıdır.
11. **Poster olmadan video yayınlama reddi:** Tarayıcıda poster üretimi başarısız olan (ya da bilerek iptal edilen) bir videonun durumunu "Yayında" yapmak istediğinizde onay vermeyebilir. *(Mevcut yapıda "Yayında için alt metin şart" uyarısı devreye girmeli.)*
12. **Yayınlama:** Başlık, kategori, alt metin barındıran bir medyayı "Yayında" olarak güncelleyin ve public listeye girdiğini teyit edin.
13. **Metadata düzenleme:** Düzenle (`/admin/galeri/[id]`) ekranında başlığı değiştirip kaydedin. Listeye dönüşte yeni başlığı görün.
14. **Kategori değiştirme:** Düzenle ekranından kategori ekleyip çıkarın. Değişikliğin başarıyla kaydedildiğini görün.
15. **Arşivleme ve geri alma:** Düzenle ekranında "Arşivle" deyin. Liste sayfasında filtrelerden "Arşiv" seçerek bulun. Tekrar taslak yapın.
16. **Başlık doğrulamalı silme:** Sil butonuna tıklayın, başlığı yanlış yazın (Sil butonu inaktif kalır). Başlığı kopyalayıp birebir yapıştırın, "Kalıcı Olarak Sil"e basın.
17. **Storage silme hatasında DB kaydının korunması:** Storage manuel olarak RLS ile read-only yapılsaydı, silme esnasında storage silinmeyeceği için DB'den de silinemediğini hata ile görebilmelisiniz.
18. **Admin olmayan erişim:** Yeni bir incognito penceresi açıp `/admin/galeri` sayfasına gitmeyi deneyin, login ekranına atmalıdır.
19. **Oturum süresi dolması:** Token expired olduğunda veya session silindiğinde yükleme butonuna basınca yetki uyarısı (Logout işlemi) alınmalıdır.
20. **Mobil görünüm:** Listeleme ve yeni dosya yükleme ekranını dar (iPhone) boyutunda açın, grid sisteminin ve Sidebar'ın kullanılabilir olduğunu onaylayın.
