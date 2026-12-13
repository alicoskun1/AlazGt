/* ==========================================================================
   ALAZ GT — Otomotiv Verileri, Konfigürasyon Seçenekleri & ⌘K Arama Kataloğu
   ========================================================================== */

window.ALAZ_DATA = {
  tunnelSlides: [
    { title: 'ALAZ GT · Volkan Bakır', tag: '01 / LANSMAN', img: 'assets/alaz/alaz_copper.webp', sub: 'Saten bakır-bronz gövde, siyah karbon tavan ve tam genişlik LED imza' },
    { title: 'Arka 3/4 & Aktif Kanat', tag: '02 / ARKA FORM', img: 'assets/alaz/alaz_rear.webp', sub: 'Geniş arka omuz çizgisi, karbon difüzör ve kırmızı lazer ışık barı' },
    { title: 'Kavisli OLED Kokpit', tag: '03 / İÇ MEKÂN', img: 'assets/alaz/alaz_cockpit.webp', sub: 'Alcantara kabin, titanyum direksiyon ve sıcak bakır ortam ışığı' },
    { title: 'Rüzgâr Tüneli · 0.19 Cd', tag: '04 / AERODİNAMİK', img: 'assets/alaz/alaz_aero.webp', sub: 'Altın hava akış çizgileriyle optimize edilmiş aktif spoyler dengesi' },
    { title: 'Derin Safir Özel Seri', tag: '05 / BOYA PALETİ', img: 'assets/alaz/alaz_sapphire.webp', sub: '5 katmanlı metalik gece mavisi ve kontrast siyah kaput' },
    { title: 'Buzul Titanyum Metalik', tag: '06 / BOYA PALETİ', img: 'assets/alaz/alaz_titanium.webp', sub: 'Sıvı metal görünümlü gümüş-titanyum yüzey işçiliği' },
    { title: 'Obsidyen Siyah Stealth', tag: '07 / BOYA PALETİ', img: 'assets/alaz/alaz_obsidian.webp', sub: 'Karanlık grafit saten kaplama ve türbin performans jantları' }
  ],

  studioAngles: {
    front: { label: 'Stüdyo Ön 3/4', dynamicPaint: true },
    rear: { label: 'Arka 3/4', img: 'assets/alaz/alaz_rear.webp', alt: 'ALAZ GT arka üç çeyrek stüdyo görünümü' },
    aero: { label: 'Rüzgâr Tüneli', img: 'assets/alaz/alaz_aero.webp', alt: 'ALAZ GT rüzgâr tüneli aerodinamik hava akışı' },
    cockpit: { label: 'OLED Kokpit', img: 'assets/alaz/alaz_cockpit.webp', alt: 'ALAZ GT kavisli OLED dijital kokpit görünümü' },
    driverPov: { label: 'Sürücü Koltuğu (POV)', img: 'assets/alaz/alaz_cockpit.webp', alt: 'ALAZ GT sürücü koltuğundan sağ koltuğa kadar 180 derece kokpit görünümü' }
  },

  paints: {
    copper: { name: 'Volkan Bakır', dot: '#C96432', img: 'assets/alaz/alaz_copper.webp' },
    obsidian: { name: 'Obsidyen Siyah', dot: '#1C1D22', img: 'assets/alaz/alaz_obsidian.webp' },
    titanium: { name: 'Buzul Titanyum', dot: '#B8C1CC', img: 'assets/alaz/alaz_titanium.webp' },
    sapphire: { name: 'Derin Safir', dot: '#1D4ED8', img: 'assets/alaz/alaz_sapphire.webp' }
  },

  driveModes: {
    comfort: { label: 'Konfor', hpMult: 0.82, rangeDelta: 35, zeroDelta: 0.4, color: 'rgba(59, 130, 246, 0.55)' },
    sport: { label: 'Spor', hpMult: 0.94, rangeDelta: 0, zeroDelta: 0.1, color: 'rgba(224, 122, 66, 0.65)' },
    track: { label: 'Pist', hpMult: 1.0, rangeDelta: -30, zeroDelta: 0, color: 'rgba(239, 68, 68, 0.72)' }
  },

  hotspots: {
    led: { k: 'AYDINLATMA · 01', title: '1.2M Piksel Matris LED Far Barı', desc: 'Karşıdan gelen araçları otomatik maskeleyen 600 metre menzilli tek parça bıçak lazer optik.' },
    hood: { k: 'ŞASİ · 02', title: 'Dövme Karbon Monokok & 800V', desc: 'Tabana entegre 800V batarya paketiyle 50/50 ağırlık dengesi ve 14 dakikada %80 hızlı şarj.' },
    wheel: { k: 'AERODİNAMİK · 03', title: 'Türbin Jant & Karbon-Seramik Fren', desc: '410 mm karbon-seramik diskler ve fren ısısını dışarı tahliye eden türbin kanalları.' }
  },

  cockpitHotspots: {
    yoke: { k: 'KOKPİT EKLENTİSİ · 01', title: 'Titanyum Yoke Direksiyon & Haptik Kontrol', desc: 'Pist modunda direksiyon oranını %35 keskinleştiren ve parmak ucu titreşimli dokunmatik mod seçiciler.' },
    oled: { k: 'KOKPİT EKLENTİSİ · 02', title: '34" Kavisli 120Hz OLED Sürücü Ekranı', desc: '800V batarya sıcaklığı, anlık G-kuvveti ve aktif arka kanat açısını gecikmesiz yansıtır.' },
    ambient: { k: 'KOKPİT EKLENTİSİ · 03', title: '256 Renkli Senkronize Ambiyans Işık Barı', desc: 'Konfor, Spor ve Pist modlarına göre kokpit boyunca Volkan Bakır’dan Elektrik Mavisi’ne geçer.' },
    console: { k: 'KOKPİT EKLENTİSİ · 04', title: 'Dövme Karbon Konsol & 22 Hoparlör Ses', desc: 'Alcantara kaplı yüzer orta konsol, kablosuz 50W şarj ve aktif yol gürültüsü engelleyen ses stüdyosu.' }
  },

  drivetrains: {
    touring: { label: 'GT Touring (620 km)', hp: 540, zeroTo100: 3.4, range: 620, priceCash: 4250000 },
    performance: { label: 'GT Apex Çift Motor', hp: 780, zeroTo100: 2.6, range: 580, priceCash: 5190000 }
  },

  wheels: {
    turbine: { label: '20" Türbin Aero', rangeDelta: 25, priceDelta: 0 },
    carbon: { label: '21" Dövme Karbon', rangeDelta: -15, priceDelta: 240000 }
  },

  processSteps: [
    {
      num: '01',
      title: 'Şasi & Komut Paletiyle Keşif',
      desc: 'İhtiyacın olan donanımı, batarya verisini veya menzil paketini ⌘K hızlı komut çubuğuyla saniyeler içinde filtrele.',
      cmdQuery: '800V Karbon',
      img: 'assets/alaz/alaz_cockpit.webp',
      imgAlt: 'ALAZ GT titanyum direksiyon ve 120 Hz kavisli OLED kokpit',
      imgCaption: 'TİTANYUM DİREKSİYON · 120 HZ KAVİSLİ OLED',
      rows: [
        { name: '800V Çift Motor Güç Ünitesi', meta: '780 HP · Aktif', selected: true },
        { name: 'Karbon-Seramik 410mm Fren Sistemi', meta: 'Pist Paketi', selected: false },
        { name: 'Aktif Arka Difüzör & Spoyler', meta: '0.19 Cd', selected: false }
      ]
    },
    {
      num: '02',
      title: 'Canlı Gövde & Kokpit Özelleştirme',
      desc: '4 metalik gövde rengi, aktif aerodinamik kanat ve 21" karbon jant kombinasyonlarını gecikmesiz önizle.',
      cmdQuery: 'Volkan Bakır',
      img: 'assets/alaz/alaz_copper.webp',
      imgAlt: 'Volkan Bakır ALAZ GT stüdyo ön görünümü',
      imgCaption: 'VOLKAN BAKIR · 5 KATMANLI METALİK BOYA',
      rows: [
        { name: 'Volkan Bakır 5-Katmanlı Metalik Boya', meta: 'Seçili', selected: true },
        { name: 'Kavisli OLED Sürücü Ekranı', meta: '120 Hz', selected: false },
        { name: 'Adaptif Lazer Matris Farlar', meta: 'Gece Modu', selected: false }
      ]
    },
    {
      num: '03',
      title: 'Garaj Kaydı & Pist Test Randevusu',
      desc: 'Yapılandırdığın aracı garajına kaydet, aylık veya peşin ödeme seçeneklerini karşılaştır ve test sürüşünü ayarla.',
      cmdQuery: 'İstanbul Park',
      img: 'assets/alaz/alaz_rear.webp',
      imgAlt: 'ALAZ GT aktif karbon arka kanat ve kırmızı lazer ışık barı',
      imgCaption: 'AKTİF ARKA KANAT · PİST DENEYİMİ',
      rows: [
        { name: 'İstanbul Park Pist Sürüşü', meta: 'Ücretsiz', selected: true },
        { name: 'Fırat Teknokent Mühendislik Turu', meta: 'Davetli', selected: false },
        { name: 'Kapıya Teslim Özel Taşıma', meta: '48 Saat', selected: false }
      ]
    }
  ],

  reviews: [
    { name: 'Kaan Demir', role: 'Otomotiv Test Editörü', quote: '2.6 saniyelik hızlanmadan daha etkileyici olan şey, 200 km/s üstünde bile kabindeki mutlak sessizlik.' },
    { name: 'Selin Aksoy', role: 'Endüstriyel Tasarımcı', quote: 'Ufuk çizgisi gibi akıcı gövde hatları ve bakır detaylar, elektrikli otomobillere nihayet ruh kazandırmış.' },
    { name: 'Emre Karaca', role: 'Pist Sürüş Eğitmeni', quote: 'Karbon-seramik fren tepkisi ve aktif hava süspansiyonu viraj çıkışlarında şaşırtıcı bir denge veriyor.' },
    { name: 'Deniz Yıldız', role: 'Teknoloji Yorumcusu', quote: '800V mimarisi sayesinde kahve molası bitmeden menzilin %80’i dolmuş oluyor.' }
  ],

  tiers: [
    {
      name: 'Core',
      desc: 'Günlük şehir ve uzun yol dengesi.',
      monthly: 68500,
      cash: 4250000,
      popular: false,
      features: ['540 HP Arka İtiş', '620 km WLTP Menzil', '20" Türbin Aero Jant', '800V Hızlı Şarj']
    },
    {
      name: 'Apex GT',
      desc: 'Çift motorlu maksimum performans ve aktif aero.',
      monthly: 84900,
      cash: 5190000,
      popular: true,
      features: ['780 HP Dört Çeker', '2.6 sn 0–100 km/s', 'Aktif Arka Kanat', 'Adaptif Lazer Farlar']
    },
    {
      name: 'Track Edition',
      desc: 'Pist odaklı karbon şasi ve özel garaj paketi.',
      monthly: 102000,
      cash: 6150000,
      popular: false,
      features: ['Karbon-Seramik Frenler', '21" Dövme Karbon Jant', 'Pist Telemetri Paketi', 'Ömür Boyu Yazılım Güncellemesi']
    }
  ],

  faqs: [
    { q: '800V mimari şarj süresini ne kadar kısaltır?', a: 'Uygun hızlı şarj istasyonlarında %10’dan %80 doluluğa yalnızca 14 dakikada ulaşır; 5 dakikalık şarj ile yaklaşık 180 km menzil kazanılır.' },
    { q: 'Konfigüratörde kaydettiğim araçlar silinir mi?', a: 'Hayır. Garajınıza kaydettiğiniz tüm konfigürasyonlar tarayıcınızın yerel belleğinde (localStorage) tutulur; sayfayı yenileseniz bile geri çağırabilirsiniz.' },
    { q: '3D perspektif tünelini nasıl kontrol edebilirim?', a: 'Tünelin üzerinde fareyle sürükleyebilir, sol/sağ ok tuşlarını kullanabilir veya alttaki Önceki / Sonraki düğmelerine tıklayabilirsiniz.' }
  ],

  trCities: [
    ['01','Adana',37.00,35.32],['02','Adıyaman',37.76,38.28],['03','Afyonkarahisar',38.76,30.54],
    ['04','Ağrı',39.72,43.05],['05','Amasya',40.65,35.83],['06','Ankara',39.93,32.86],
    ['07','Antalya',36.89,30.71],['08','Artvin',41.18,41.82],['09','Aydın',37.84,27.84],
    ['10','Balıkesir',39.65,27.88],['11','Bilecik',40.14,29.98],['12','Bingöl',38.88,40.50],
    ['13','Bitlis',38.40,42.11],['14','Bolu',40.73,31.61],['15','Burdur',37.72,30.29],
    ['16','Bursa',40.19,29.06],['17','Çanakkale',40.15,26.41],['18','Çankırı',40.60,33.62],
    ['19','Çorum',40.55,34.96],['20','Denizli',37.77,29.09],['21','Diyarbakır',37.91,40.23],
    ['22','Edirne',41.68,26.56],['23','Elazığ',38.67,39.22],['24','Erzincan',39.75,39.49],
    ['25','Erzurum',39.90,41.27],['26','Eskişehir',39.78,30.52],['27','Gaziantep',37.07,37.38],
    ['28','Giresun',40.91,38.39],['29','Gümüşhane',40.46,39.48],['30','Hakkâri',37.57,43.74],
    ['31','Hatay',36.20,36.16],['32','Isparta',37.76,30.55],['33','Mersin',36.81,34.64],
    ['34','İstanbul',41.01,28.98],['35','İzmir',38.42,27.14],['36','Kars',40.60,43.10],
    ['37','Kastamonu',41.39,33.78],['38','Kayseri',38.73,35.48],['39','Kırklareli',41.73,27.22],
    ['40','Kırşehir',39.15,34.17],['41','Kocaeli',40.77,29.92],['42','Konya',37.87,32.48],
    ['43','Kütahya',39.42,29.98],['44','Malatya',38.35,38.31],['45','Manisa',38.61,27.43],
    ['46','Kahramanmaraş',37.58,36.94],['47','Mardin',37.31,40.73],['48','Muğla',37.21,28.36],
    ['49','Muş',38.74,41.49],['50','Nevşehir',38.63,34.71],['51','Niğde',37.97,34.68],
    ['52','Ordu',40.98,37.88],['53','Rize',41.02,40.52],['54','Sakarya',40.77,30.40],
    ['55','Samsun',41.29,36.33],['56','Siirt',37.93,41.94],['57','Sinop',42.03,35.15],
    ['58','Sivas',39.75,37.01],['59','Tekirdağ',40.98,27.51],['60','Tokat',40.31,36.55],
    ['61','Trabzon',41.00,39.72],['62','Tunceli',39.11,39.55],['63','Şanlıurfa',37.16,38.79],
    ['64','Uşak',38.68,29.41],['65','Van',38.50,43.38],['66','Yozgat',39.82,34.81],
    ['67','Zonguldak',41.45,31.79],['68','Aksaray',38.37,34.03],['69','Bayburt',40.26,40.23],
    ['70','Karaman',37.18,33.22],['71','Kırıkkale',39.85,33.51],['72','Batman',37.88,41.13],
    ['73','Şırnak',37.52,42.46],['74','Bartın',41.64,32.34],['75','Ardahan',41.11,42.70],
    ['76','Iğdır',39.92,44.04],['77','Yalova',40.65,29.27],['78','Karabük',41.20,32.62],
    ['79','Kilis',36.72,37.12],['80','Osmaniye',37.07,36.25],['81','Düzce',40.84,31.16]
  ],

  trRoadKm: {
    '01-23': 485, '06-07': 482, '06-23': 748, '06-27': 678, '06-34': 452, '06-35': 588,
    '07-23': 1070, '16-34': 155, '21-23': 153, '23-27': 318, '23-34': 1185, '23-35': 1330,
    '23-44': 100, '23-61': 425, '23-63': 345, '27-34': 1142, '34-35': 480, '34-61': 1068
  }
};
