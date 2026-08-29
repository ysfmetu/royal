# Admin Oturum Yönetimi Manuel Test Senaryoları — Royal Peyzaj

Bu kılavuz, admin giriş ve yetkilendirme sisteminin (Faz 9.2) güvenlik ve kararlılık testlerini gerçekleştirmek amacıyla hazırlanmıştır. 

> ⚠️ **Testlerden önce projenin Supabase tablosunun kurulu ve en az 1 admin kullanıcısının (UUID'sinin admin_users tablosunda) seed edilmiş olduğundan emin olun.**

---

## 1. Oturum Açılmamışken `/admin` Sayfasına Erişim
- **Adımlar**:
  1. Gizli sekme (incognito) veya oturum açılmamış bir tarayıcı penceresi açın.
  2. Doğrudan `http://localhost:3000/admin` adresine gitmeye çalışın.
- **Beklenen Davranış**:
  - Sayfa yüklenmeden anında `http://localhost:3000/admin/giris` adresine yönlendirilmelisiniz.

## 2. Geçersiz E-posta veya Parola Girişi
- **Adımlar**:
  1. `http://localhost:3000/admin/giris` sayfasına gidin.
  2. Geçersiz bir e-posta formatı yazın (örn: `invalid-email`). "Giriş Yap" butonuna basın.
  3. Geçerli formatta ancak kayıtlı olmayan bir e-posta (örn: `test@test.com`) ve kısa şifre (örn: `123`) yazıp gönderin.
  4. Kayıtlı e-postayı yazıp yanlış şifreyle gönderin.
- **Beklenen Davranış**:
  - Form anında genel hata mesajını göstermelidir: *"Giriş bilgileri geçersiz veya bu hesap yönetici yetkisine sahip değil."*
  - Hata mesajı `role="alert"` ARIA özniteliğine sahip olmalı ve ekran okuyucular tarafından okunabilmelidir.
  - Server terminalinde şifre veya hassas Supabase hata detayı basılmamalıdır.

## 3. Auth Kullanıcısı Mevcut Fakat `admin_users` Kaydı Yok
- **Adımlar**:
  1. Supabase Auth panelinden yeni bir normal kullanıcı oluşturun (fakat UUID'sini `admin_users` tablosuna eklemeyin).
  2. Bu kullanıcının email ve şifresiyle `/admin/giris` üzerinden giriş yapmayı deneyin.
- **Beklenen Davranış**:
  - Giriş işlemi arka planda geçici olarak auth oturumu oluştursa da, server action RLS kontrollü `admin_users` kaydı bulamadığı için anında `signOut` tetiklemeli ve kullanıcıyı giriş sayfasında tutmalıdır.
  - Ekranda yine aynı genel hata mesajı gösterilmelidir: *"Giriş bilgileri geçersiz veya bu hesap yönetici yetkisine sahip değil."*

## 4. Yetkili Admin ile Başarılı Giriş
- **Adımlar**:
  1. Hem Supabase Auth sisteminde olan hem de UUID'si `public.admin_users` tablosunda kayıtlı olan e-posta/şifre ile giriş yapın.
- **Beklenen Davranış**:
  - Başarılı yönlendirme gerçekleşmeli ve `http://localhost:3000/admin` adresi açılmalıdır.
  - Sayfa içerisinde "Yönetim Paneli" başlığı görünmeli ve aktif yöneticinin e-postası güvenli şekilde basılmalıdır (UUID veya tokenlar HTML kaynağında bulunmamalıdır).

## 5. Giriş Yapmış Admin `/admin/giris` Sayfasına Giderse
- **Adımlar**:
  1. 4. adımdaki gibi yetkili admin girişi yapın.
  2. Giriş yapılmış durumdayken tarayıcı adres satırına `http://localhost:3000/admin/giris` yazarak sayfayı açmaya çalışın.
- **Beklenen Davranış**:
  - Giriş sayfası yüklenmeden önce otomatik olarak `/admin` dashboard sayfasına yönlendirilirsiniz.

## 6. Çıkış Yapma (Logout)
- **Adımlar**:
  1. Admin panelinde (`/admin`) alt sol kısımda bulunan "Çıkış Yap" butonuna tıklayın.
- **Beklenen Davranış**:
  - Oturumunuz sonlandırılmalı ve anında `/admin/giris` sayfasına yönlendirilmelisiniz.

## 7. Çıkıştan Sonra Tarayıcı Geri Tuşu
- **Adımlar**:
  1. 6. adımdaki gibi çıkış yapın.
  2. Yönlendirildiğiniz `/admin/giris` sayfasındayken tarayıcının "Geri" (Back) tuşuna basın.
- **Beklenen Davranış**:
  - Korunan admin paneli (`/admin`) kesinlikle gösterilmemelidir. Tarayıcı cache'i yerine `Cache-Control: no-store` veya `force-dynamic` davranışı sayesinde tekrar `/admin/giris` sayfasına yönlendirilmelisiniz.

## 8. Oturum Cookie'si Silinirse
- **Adımlar**:
  1. Admin panelinde (`/admin`) kalın.
  2. Tarayıcı geliştirici araçlarını (F12) açıp **Application -> Cookies** sekmesinden projenize ait Supabase cookie'lerini (`sb-access-token`, `sb-refresh-token` vb.) silin.
  3. Sayfayı yenileyin veya menüde gezinmeye çalışın.
- **Beklenen Davranış**:
  - Oturumun koptuğu algılanmalı ve anında `/admin/giris` sayfasına yönlendirilmelisiniz.

## 9. Mobil Uyumluluk Testi
- **Adımlar**:
  1. Tarayıcıyı mobil boyutlara getirin veya bir mobil cihazdan giriş yapın.
  2. `/admin/giris` formunun kenar boşluklarını ve dokunma hedeflerinin büyüklüklerini inceleyin.
  3. Giriş yaptıktan sonra sol üstteki menü butonuna (hamburger menu) tıklayarak sidebar menüsünün açıldığını ve kapatılabildiğini test edin.
- **Beklenen Davranış**:
  - Tüm butonlar ve girdiler en az 44x44px boyutlarında olmalı ve mobil görünümde taşma yaşanmamalıdır.

## 10. Arama Motoru İndeksleme Engeli (`noindex`)
- **Adımlar**:
  1. Tarayıcıda `/admin` ve `/admin/giris` sayfalarının kaynak kodunu inceleyin (`Ctrl+U` veya `Cmd+Option+U`).
  2. `<head>` etiketleri altındaki `<meta name="robots" ...>` etiketini arayın.
- **Beklenen Davranış**:
  - Her iki sayfada da `<meta name="robots" content="noindex, nofollow" />` satırı yer almalıdır.
