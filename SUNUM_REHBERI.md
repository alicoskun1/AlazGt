# ALAZ GT — 4+1 Dakikalık Jüri Sunumu & Teslim Rehberi

> **Yarışma:** AWS Fırat CTRL + ALT + TASARIM Front-End Hackathon (13 Aralık 2026)  
> **Süre Formatı:** 4 Dakika Canlı Sunum + 1 Dakika Soru-Cevap  
> **Proje:** **ALAZ GT** — Yeni Nesil Elektrikli Grand Tourer Deneyim Platformu

---

## 1. 4 Dakikalık Canlı Demo Akış Kartı (Adım Adım Ne Tıklayacaksın?)

### 0:00 – 0:40 · Açılış & Sinematik İlk İzlenim *(Sayfanın En Üstü — `#hero`)*
- **Ne Göster:** Sayfayı en üstten aç, aktif karbon arka kanadı açılan özel ALAZ GT videosu oynarken **Blur-Reveal** başlığı ve alt performans şeridini (`2.6 sn`, `780 HP`, `620 km`, `0.19 Cd`) göster.
- **Ne Söyle:**
  > *"Merhaba değerli jüri üyeleri. Bugün sizlere sıfırdan tasarladığım **ALAZ GT — Yeni Nesil Elektrikli Grand Tourer** ön uç deneyimini sunuyorum. Amacımız sıradan bir otomobil tanıtım broşürü yapmak değil; kullanıcının aracı hissedebildiği, dokunabildiği ve kendi yapılandırmasını anında oluşturabildiği gerçek bir dijital showroom kurmaktı. Açılışta önce WebP poster görünür; 2,2 MB'lık `faststart` H.264 videosu ilk içerik çiziminden sonra ve tarayıcı boşta kalınca oynar. Hareket azaltma veya veri tasarrufu tercihlerinde otomatik indirmez; ekrandan çıkınca duraklar."*

### 0:40 – 1:25 · 4 Modlu 3D Yörünge Galerisi *(Aşağı Kaydır — `#galeri`)*
- **Ne Göster:** Sağ üstten **`Tilt` → `3D Ring` → `Flat` → `Galeri`** sekmelerine tıkla, sahneyi fareyle sürükle ve sağ alttaki **Kontroller** panelini açıp kart boyutunu/yarıçapını canlı oynat. Özel imlecin **`SÜRÜKLE`** yazdığına dikkat çek.
- **Ne Söyle:**
  > *"Şartnamedeki **'amaçlı animasyon'** kriterini merkeze aldık. Burada gördüğünüz 4 modlu (`Flat`, `Tilt`, `3D Ring`, `Galeri`) etkileşimli yörünge galerisi için Three.js veya Svelte gibi ağır bir bağımlılık kullanmadık; HTML elemanları, CSS 3D dönüşümleri ve JavaScript yörünge matematiğiyle kurduk. Galeri görünürken fare, dokunmatik ekran ve Kontroller paneliyle kullanılabiliyor; ekran dışındayken gereksiz animasyon döngüsü duruyor."*

### 1:25 – 2:35 · İmza Modül: Fotogerçekçi Canlı Konfigüratör & Garaj *(Aşağı Kaydır — `#konfigurator`)*
- **Ne Göster (Jüriyi Kazanacağın An!):**
  1. Dış boyayı **Volkan Bakır → Derin Safir → Buzul Titanyum** yap *(gerçek 4K stüdyo fotoğrafının akıcı geçişini görsünler)*.
  2. Fotoğraf üzerindeki **`+` mühendislik noktalarından (Hotspots)** ikisine tıkla (*Matris LED Far* ve *Türbin Jant*) — fotoğrafın altında cam bilgi kartının aracı kapatmadan açıldığını göster.
  3. **Sürüş Modunu** `Konfor` → `Pist (780 HP)` yap — alttaki 4 telemetri kartının renkli nabızla anlık güncellendiğini ve **Gece Stüdyosu** butonunu göster.
  4. **Arka 3/4** ve **OLED Kokpit** kamera açılarına bas.
  5. **"Yapılandırmamı Garaja Kaydet"** butonuna bas ve sayfanın yenilenmesine rağmen `localStorage` ile korunduğunu söyle.
- **Ne Söyle:**
  > *"Projemizin kalbi olan canlı stüdyo konfigüratöründe basit 2D çizimler yerine aynı aracın 4 farklı gerçek metalik boya stüdyo render'ını ön belleğe aldık. Renk değiştirdiğinizde anında gerçek stüdyo fotoğrafı değişiyor; fotoğraf üzerindeki `+` mühendislik noktalarıyla aracın far, 800V şasi ve jant detaylarını doğrudan ürün üstünde inceleyebiliyorsunuz. Sürüş modunu Pist'e aldığımda güç, menzil ve 0–100 verisi canlı hesaplanıyor. Kaydettiğimiz yapılandırma backend olmadan tarayıcının yerel hafızasında (`localStorage`) saklanıyor ve tek tıkla geri yüklenebiliyor."*

### 2:35 – 3:30 · Paralaks Manifesto, `⌘K` Komut Paleti, Mühendislik & Çift Tema *(Hızlı Akış)*
- **Ne Göster:**
  1. **Manifesto** bölümünden yavaşça geç (3 fotoğrafın farklı hızlarda paralaks akışını görsünler).
  2. Klavyeden **`Ctrl + K`** tuşuna bas — süreç adımlarının canlı değiştiğini göster.
  3. **Mühendislik** kartlarının üstünde fareni gezdir (ışık takibi + dönen kenar huzmesi).
  4. Sağ üstteki **Güneş/Ay** ikonuna basıp **Açık Galeri ↔ Obsidyen Stüdyo** geçişini göster ve ekranın altındaki **Yüzen Cam Dock** üzerinde fareni gezdir.
- **Ne Söyle:**
  > *"Sayfanın devamında katmanlı paralaks manifesto, klavyeden `Ctrl+K` ile bile kontrol edilebilen 3 adımlı süreç sahnesi ve ışık takipli mühendislik bento kartları yer alıyor. Üstteki düğmeyle tek tıkla Açık Galeri ve Obsidyen Stüdyo temaları arasında geçiş yapabiliyoruz; her iki temada da WCAG AA kontrast standartlarını tek tek doğruladık."*

### 3:30 – 4:00 · Çoklu Ekran, Mimari Farkındalık & Güçlü Kapanış
- **Ne Göster:** İstersen `F12` → Mobil önizleme (`375px`) ile sıfır yatay taşmayı 5 saniye gösterip kapat, ardından kapanış cümlesini söyle.
- **Ne Söyle:**
  > *"Tüm projeyi harici framework ve build gerektirmeden saf HTML5, CSS ve 4 modüler JavaScript dosyasıyla kurduk. Kaynak kodu ve medya varlıklarının toplamı yaklaşık 9,25 MiB. Dinlediğiniz için çok teşekkür ederim, sorularınızı memnuniyetle yanıtlayabilirim."*

---

## 2. Üniversite Profesörlerinin Sorabileceği 10 Soru ve Hazır Cevaplar

1. **Soru: Neden React/Next.js yerine saf HTML5, CSS3 ve Vanilla JavaScript tercih ettiniz?**
   - **Cevap:** Yarışma tamamen ön uç odaklı olduğu için gereksiz paket yükü ve derleme (build) adımlarından kaçındık. Saf HTML/CSS/JS ile 5 katmanlı CSS mimarisi ve 4 modüler JS dosyası kurduk. Yerel, kısıtlanmamış tarayıcı ölçümünde DOMContentLoaded 211 ms ve `load` 331 ms görüldü; bunlar gerçek kullanıcı ağı veya donanımını temsil etmez.

2. **Soru: Animasyonlarınızın 'amaçlı' olduğunu nasıl savunursunuz?**
   - **Cevap:** Hiçbir animasyonu sırf süs olsun diye eklemedik. 3D tünel aracı farklı açılardan incelemeyi sağlıyor, konfigüratördeki sürüş modu nabzı hangi verinin değiştiğini gözle takip ettiriyor, `+` mühendislik noktaları teknik bilgiyi doğrudan parça üzerinde açıyor. Ayrıca hareket hassasiyeti olan kullanıcılar için `prefers-reduced-motion` kuralıyla tüm hareketler otomatik sakinleşiyor.

3. **Soru: 3D galeriyi hangi kütüphaneyle yaptınız?**
   - **Cevap:** Harici bir 3D kütüphanesi (Three.js vb.) kullanmadık; `js/tunnel.js` içindeki HTML kartlarını CSS 3D dönüşümleri ve JavaScript yörünge matematiğiyle konumlandırıyoruz. Sürekli dönüş yalnızca galeri görünür ve etkin olduğunda çalışıyor; galeri ekran dışındayken, sekme arka plandayken veya kullanıcı etkileşirken döngü duruyor.

4. **Soru: Kodu nasıl organize ettiniz? (Mimari Farkındalık)**
   - **Cevap:** Sorumluluk ayrımı (Separation of Concerns) prensibiyle stilleri 5 dosyaya (`tokens`, `base`, `layout`, `components`, `animations`), JavaScript mantığını ise 4 modüle (`data`, `tunnel`, `motion`, `app`) böldük. Böylece renk veya metin değiştirmek istediğimizde yalnızca ilgili tek dosyaya dokunmamız yetiyor.

5. **Soru: Backend olmadığı halde garaj verileri nasıl kaybolmuyor?**
   - **Cevap:** Tarayıcının yerleşik `localStorage` API'sini `try/catch` güvenlik kalkanıyla kullandık. Kullanıcı aracını kaydettiğinde rengi, motoru, jantı ve sürüş modu JSON olarak saklanıyor; sayfa yenilense bile tek tıkla geri yüklenebiliyor.

6. **Soru: Çoklu ekran (responsive) uyumunu nasıl sağladınız?**
   - **Cevap:** Akıcı tipografi için `clamp()`, düzenler için CSS Grid ve 1024px / 768px / 540px kırılma noktaları kullandık. Örneğin 3D tünel mobilde kart genişliğini otomatik büyütüyor, dokunmatik cihazlarda özel imleç kapanıyor ve mobil menü çekmecesi devreye giriyor; 375px telefonda bile sıfır yatay taşma var.

7. **Soru: Erişilebilirlik (Accessibility) için somut ne yaptınız?**
   - **Cevap:** Anlamsal HTML5 etiketleri (`header`, `nav`, `main`, `section`, `footer`), klavye kullanıcıları için "Ana içeriğe atla" bağlantısı, net `:focus-visible` odak halkaları, ekran okuyucular için `aria-live` ve `aria-pressed` durumları ekledik. Ayrıca açık ve koyu temada tüm metin ve hata renklerini WCAG AA 4.5:1 kontrastının üstüne çıkardık.

8. **Soru: Görsel ve video performansı nasıl optimize ettiniz?**
   - **Cevap:** `faststart` H.264 hero videosu 2,216,971 bayt; ilk karesi WebP poster olarak bağlı. Video, ilk içerik çiziminden sonra ve sayfa yükünden en az 500 ms sonra başlar; hareket azaltma/veri tasarrufu tercihlerinde otomatik indirmez ve hero görünür olmadığında duraklar. Yerel tarayıcıda video isteği `load` olayından 524 ms sonra başladı; gerçek kullanıcı LCP/INP/CLS verisi mevcut değil.

9. **Soru: Güvenlik açısından ön uçta dikkat ettiğiniz bir nokta oldu mu?**
   - **Cevap:** Evet, test sürüşü formu ve garaj kayıtlarında ekrana dinamik basılan tüm metinleri kendi yazdığımız `escapeHTML` fonksiyonundan geçirerek XSS (zararlı kod enjeksiyonu) riskini önledik.

10. **Soru: Geliştirme sürecinizi ve araç kullanımınızı nasıl yönettiniz?**
    - **Cevap:** Önce tasarım dilini ve kullanıcı yolculuğunu netleştirdik, ardından modüler kodlama yaptık. Her aşamadan sonra projeyi bağımsız bir denetim listesiyle (kontrast, mobil taşma, ID eşleşmesi, hızlı tıklama yarışı) test edip yakaladığımız tüm pürüzleri tek tek düzelterek bu final sürümüne ulaştık.

---

## 3. Kodun Haritası (Jüri Koda Bakmak İsterse)
- **`index.html`** → Anlamsal HTML5 sayfa yapısı, erişilebilirlik etiketleri ve 9 bölüm.
- **`css/tokens.css`** → Açık ve koyu temanın tüm renk, kontrast (`--accent-text`, `--color-error`) ve akıcı yazı ölçeği değişkenleri.
- **`css/animations.css`** → GPU dostu (`transform`, `opacity`, `clip-path`) perde açılışları, Blur-Reveal, Border-Beam ve `prefers-reduced-motion`.
- **`js/data.js`** → 7 stüdyo açısı, 4 metalik boya, sürüş modları, 3 hotspot teknik verisi, paketler ve SSS verileri.
- **`js/tunnel.js`** → Sıfır bağımlılıklı HTML kartları ve CSS 3D dönüşümleriyle kurulan, yalnızca görünürken otomatik dönen galeri.
- **`js/motion.js`** → Blur-Reveal, paralaks manifesto, özel bağlamsal imleç, spotlight kartlar, yüzen cam dock ve aktif bölüm takibi.
- **`js/app.js`** → Fotogerçekçi konfigüratör, sürüş modu telemetrisi, `localStorage` garaj, `⌘K` süreç sahnesi, fiyat geçişi ve randevu formu.

---

## 4. GitHub + AWS (BONUS PUAN!) Teslim Kontrol Listesi (Saat 15:00'ten Önce)

1. **GitHub'a Yükleme (Git kurulu değilse 2 dakikada tarayıcıdan!):**
   - `github.com`'a gir → Sağ üstten **New Repository** → İsim: `AlazGt` → **Public** seç → **Create repository**.
   - Açılan sayfada **"uploading an existing file"** linkine tıkla.
   - `C:\Users\Ali Coşkun\.gemini\antigravity\scratch\ctrl-alt-otomobil` klasörünün **içindeki** tüm dosya ve klasörleri (`index.html`, `README.md`, `SUNUM_REHBERI.md`, `css/`, `js/`, `assets/`) sürükleyip bırak → **Commit changes**.
2. **AWS Üzerinde Yayına Alma (BONUS PUAN — Mentörden Destek İste!):**
   - **En Kolay Yol (AWS Amplify):** AWS Console → **AWS Amplify** → **Create new app** → **GitHub**'ı bağla → `AlazGt` reposunu seç → Hiçbir build ayarı değiştirmeden **Save and deploy**! 1 dakikada `https://main.xxxxx.amplifyapp.com` linkin hazır!
   - **Alternatif (AWS S3 Static Website Hosting):** Yeni S3 Bucket oluştur → *Static website hosting* aç (`index.html`) → dosyaları yükle → herkese açık okuma politikası ver.
3. **`README.md` İçine Canlı Linki Yaz (Şartname Kural 06!):**
   - GitHub'da `README.md` dosyasına gir → Kalem (Edit) ikonuna bas → `BURAYA_AWS_YAYIN_LINKI_GELECEK` yerine gerçek AWS linkini yapıştır → **Commit changes**.
4. **Son 15 Dakika Kontrolü:**
   - Canlı AWS linkini aç, `F12` → **Console** sekmesinde tek bir kırmızı hata olmadığını gör.
   - Videonun oynadığını, 3D tünelin döndüğünü, konfigüratörde 4 rengin ve `+` noktalarının çalıştığını bir kez test et.
   - Hem **canlı AWS site linkini** hem **GitHub repo linkini** düzenleme ekibine teslim et!
