# ALAZ GT — Yeni Nesil Elektrikli Grand Tourer Mühendislik Vitrini

> **AWS Fırat CTRL + ALT + TASARIM Front-End Hackathon Projesi**  
> **Canlı Web Sitesi:** `BURAYA_AWS_YAYIN_LINKI_GELECEK` *(AWS yayını sonrası güncellenecek)*

## Proje Hakkında
**ALAZ GT**, 800V batarya mimarisi, 780 HP çift motor performansı ve aktif aerodinamik sistemlerini merkezine alan, tamamen ön uç (frontend-only, sıfır kurulum) teknolojileriyle geliştirilmiş sinematik ve etkileşimli bir elektrikli Grand Tourer deneyim platformudur.

## Öne Çıkan Özellikler ve Amaçlı Animasyonlar
- **Sinematik Video Hero (`clip-path` Perde Açılışı):** `faststart` H.264 video ve WebP poster. Video, ilk sayfa yükü tamamlandıktan ve tarayıcı boşta kaldıktan sonra, hero görünürse başlar; hareket azaltma ve veri tasarrufu tercihlerinde otomatik indirilmez, ekrandan çıkınca duraklar.
- **3D Kavisli Perspektif Galerisi (`js/tunnel.js`):** Harici kütüphanesiz DOM ve CSS 3D dönüşümleri; yedi stüdyo açısı fare sürüklemesi ve ok tuşlarıyla gezilebilir. Otomatik dönüş yalnızca galeri görünür ve etkin olduğunda çalışır.
- **Fotogerçekçi Canlı Stüdyo Konfigüratörü & Garaj (`js/app.js`):** 4 gerçek metalik gövde boyası (*Volkan Bakır, Obsidyen Siyah, Buzul Titanyum, Derin Safir*), 4 kamera açısı, 3 sürüş modu (*Konfor / Spor / Pist*), Gece Stüdyosu ışığı, 3 tıklanabilir mühendislik noktası (hotspot), akıcı `tabular-nums` telemetri ve `localStorage` kalıcı garaj.
- **Katmanlı Paralaks Manifesto & Perde Açılışlı Mühendislik Bento (`js/motion.js`):** Farklı hızlarda süzülen stüdyo görselleri, fare takipli ışık efektli bento kartları, `⌘K` komut paleti, yüzen cam hızlı erişim dock menüsü ve bağlamsal özel imleç.
- **Erişilebilirlik & Çoklu Ekran:** Çift tema (Obsidyen Stüdyo ↔ Açık Galeri), WCAG AA kontrast uyumu, tam klavye erişimi ve `375px`–`1440px` sıfır taşmalı responsive tasarım.

## Performans Ölçümü

- Hero poster görseli ilk ekranda kalır; 2,216,971 baytlık hero videosu ilk içerik çiziminden sonra, `load` olayından en az 500 ms sonra ve tarayıcı boşta kaldığında başlar. Video dışarıda veya sekme arka plandayken duraklatılır.
- 3D galeri animasyon döngüsü galeri görünür değilken, sekme arka plandayken, kullanıcı galeriyle etkileşirken veya azaltılmış hareket tercihinde çalışmaz.
- Yerel tarayıcıdaki başlangıç ölçümü: DOMContentLoaded 386 ms, `load` 471 ms, FCP 756 ms ve video dahil 2,852,307 bayt aktarım.
- Düzenleme sonrası yerel ölçüm: DOMContentLoaded 211 ms, `load` 331 ms, FCP 368 ms; video isteği `load` olayından 524 ms sonra başladı. Video isteği öncesinde 637,542 bayt aktarılmıştı. Otomatik oynatmayı kullanan ziyaretçiler için toplam aktarım video dahil yaklaşık 2.85 MB olmaya devam eder; tasarruf tercihi veya azaltılmış hareket kullananlarda otomatik video indirmesi yapılmaz.
- Bu tek seferlik yerel ölçümler ağ kısıtlaması veya düşük donanım emülasyonu içermiyor; Google Fonts önbelleği de iki koşuda farklıydı. Bu nedenle zaman değerleri kontrollü bir önce/sonra kıyası değildir. Gerçek kullanıcı LCP, INP ve CLS verisi mevcut değil.

## Proje Dosya Yapısı
```text
ctrl-alt-otomobil/
├── index.html
├── README.md
├── SUNUM_REHBERI.md
├── assets/alaz/        # Optimize MP4 video, poster ve 7 WebP stüdyo görseli
├── css/                # tokens, base, layout, components, animations
└── js/                 # data, tunnel, motion, app
```

## Kurulum ve AWS Yayına Alma
Herhangi bir derleme (`npm install` / `build`) gerektirmez. Klasör doğrudan GitHub'a yüklenerek **AWS Amplify** veya **AWS S3 Static Website Hosting** üzerinden saniyeler içinde yayına alınabilir.
