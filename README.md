https://alazgt-main.amplify.app


# ALAZ GT — Yeni Nesil Elektrikli Grand Tourer Mühendislik Vitrini

> **AWS Fırat CTRL + ALT + TASARIM Front-End Hackathon Projesi**  
> **Canlı Web Sitesi:** https://alicoskun1.github.io/AlazGt/

## Proje Hakkında
**ALAZ GT**, 800V batarya mimarisi, 780 HP çift motor performansı ve aktif aerodinamik sistemlerini merkezine alan, tamamen ön uç (frontend-only, sıfır kurulum) teknolojileriyle geliştirilmiş sinematik ve etkileşimli bir elektrikli Grand Tourer deneyim platformudur.

## Öne Çıkan Özellikler ve Amaçlı Animasyonlar
- **Sinematik Video Hero:** `faststart` H.264 video ve WebP poster. Video ilk sayfa yükü tamamlandıktan sonra başlar; hareket azaltma, veri tasarrufu veya 3G ve daha yavaş bağlantılarda otomatik indirilmez, ekrandan çıkınca duraklar.
- **3D Kavisli Perspektif Galerisi (`js/tunnel.js`):** Harici kütüphanesiz DOM ve CSS 3D dönüşümleri; yedi stüdyo açısı fare sürüklemesi ve ok tuşlarıyla gezilebilir. Otomatik dönüş yalnızca galeri görünür ve etkin olduğunda çalışır.
- **360° Araç Görünümü (`js/tunnel.js`):** İki Flow klibi tek bir 15 saniyelik, 960×540 H.264 turda birleştirildi. Aracı sürükleme, tekerlek veya ok tuşlarıyla çevir; 997 KB'lık video ve 19 KB WebP poster yalnızca 360° modu açıldığında yüklenir.
- **Fotogerçekçi Canlı Stüdyo Konfigüratörü & Garaj (`js/app.js`):** 4 gerçek metalik gövde boyası (*Volkan Bakır, Obsidyen Siyah, Buzul Titanyum, Derin Safir*), 4 kamera açısı, 3 sürüş modu (*Konfor / Spor / Pist*), Gece Stüdyosu ışığı, 3 tıklanabilir mühendislik noktası (hotspot), akıcı `tabular-nums` telemetri ve `localStorage` kalıcı garaj.
- **Katmanlı Paralaks Manifesto & Perde Açılışlı Mühendislik Bento (`js/motion.js`):** Farklı hızlarda süzülen stüdyo görselleri, fare takipli ışık efektli bento kartları, `⌘K` komut paleti, yüzen cam hızlı erişim dock menüsü ve bağlamsal özel imleç.
- **Erişilebilirlik & Çoklu Ekran:** Çift tema (Obsidyen Stüdyo ↔ Açık Galeri), WCAG AA kontrast uyumu, tam klavye erişimi ve `375px`–`1440px` sıfır taşmalı responsive tasarım.

## Performans Ölçümü

- Hero poster görseli ilk ekranda kalır; video ilk içerik çiziminden ve sayfa yükünden en az 500 ms sonra başlar. Video dışarıda veya sekme arka plandayken duraklatılır.
- Sürekli dönen kenar ve hotspot efektleri kaldırıldı; kenar ışığı yalnızca fareyle üzerine gelindiğinde döner. 3D galeri animasyon döngüsü galeri görünür değilken, sekme arka plandayken, kullanıcı galeriyle etkileşirken veya azaltılmış hareket tercihinde çalışmaz.
- Bağlantı 3G veya daha yavaş olarak raporlandığında hero videosu otomatik indirilmez; kullanıcı oynat düğmesiyle yine açabilir.
- 360° tur videosu ayrı bir kaynak olarak tutulur; ilk sayfa yükünde istek atılmaz, mod seçilince bir kez yüklenir ve kullanıcı yalnızca kare ararken oynatım yapılmaz.
- Canlı sayfada ilk ölçüm: DOMContentLoaded 1,241 ms, `load` 1,705 ms, FCP 1,280 ms ve 2,738,821 bayt aktarım; bunun 2,217,271 baytı hero videosuydu. Sayfada 15 çalışan CSS animasyonu ve 113/128 ms süren iki long task gözlendi.
- Düzenleme sonrası aynı tarayıcıdaki yerel önizleme (tarayıcı bağlantıyı 3G bildirdi): DOMContentLoaded 434 ms, `load` 543 ms, FCP 428 ms, 636,927 bayt aktarım; hero videosu hiç istenmedi ve 1 CSS animasyonu çalışıyordu. Video/kenar/hotspot efektleri, boya ve galeri kontrolleri tarayıcıda tekrar doğrulandı.
- Canlı sunucu ve yerel önizleme farklı kaynaklar ve önbellek koşulları kullandığından zamanlar ve toplam baytlar kontrollü kıyas değildir; ölçümler tek tarayıcı çalıştırmasından gelir. Gerçek kullanıcı LCP, INP ve CLS verisi mevcut değil.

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
