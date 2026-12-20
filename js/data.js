/* كل محتوى Konum هون. */
/* ضع رقم الOfis هون قبل ما تعرض Konum: tel بصيغة +90...، phone للعرض، wa بلا + ولا مسافات */
window.BS = { tel: '+902124881899', phone: '0212 488 18 99', wa: '', place: 'Başakşehir, İstanbul', maps: 'Toprak Gayrimenkul Başakşehir İstanbul' };

/* ex:1 يعني عقار Örnek ilan، بيتبدّل ببيانات الOfis الحقيقية. كل Fotoğraflar توضيحية (img/x) */
window.PROJECTS = [
  {
    id: 'basaksehir-3-1', ex: 1, status: 'sale', statusTxt: 'Satılık',
    name: 'Site içinde 3+1 daire', area: 'Başakşehir, İstanbul',
    line: 'Bahçeli, otoparklı ve 7/24 güvenlikli bir sitede geniş aile dairesi.',
    cover: 'img/x/l1.webp', coverM: 'img/x/l1-m.webp', priceTxt: 'Fiyat talep üzerine',
    key: [['3+1', 'Oda sayısı'], ['145 m²', 'Alan'], ['6. kat', 'Kat'], ['Hazır', 'Oturum']],
    about: ['Sakin bir sitede üç oda bir salon, okullara, çarşılara ve ulaşıma yakın.', 'Geniş ve rahat bir yaşam arayan aileler için uygun, tapusu devre hazır.'],
    nums: [['145', 'm² alan'], ['3+1', 'oda + salon'], ['2', 'banyo'], ['6', 'Kat']],
    gallery: [0, 1, 2, 3, 4, 5].map(i => ({ s: `img/x/l1g${i}.webp`, t: ['Sitenin dışı', 'Oturma odası', 'Akşam site', 'Yatak odası', 'Gece manzara', 'Giriş ve bahçe'][i], v: 1, ph: 1 })),
    amenImg: { s: 'img/x/l1g1.webp', t: 'Oturma odası', ph: 1 }, amenImg2: { s: 'img/x/l1g0.webp', t: 'Bahçe', ph: 1 },
    amen: [['tree', 'Site içinde bahçe'], ['car', 'Kapalı otopark'], ['people', '7/24 güvenlik'], ['kid', 'Çocuk oyun alanı'], ['gym', 'Spor salonu'], ['pool', 'Havuz']],
    near: ['Başakşehir metrosu', 'Başakşehir Şehir Hastanesi', 'Başakşehir Millet Bahçesi', 'Okullar', 'Çarşılar ve AVM’ler'], map: 'Başakşehir, İstanbul',
    fit: ['Aile yaşamı', 'Yatırım']
  },
  {
    id: 'kayasehir-2-1', ex: 1, status: 'sale', statusTxt: 'Satılık',
    name: 'Metroya yakın 2+1 daire', area: 'Kayaşehir, Başakşehir',
    line: 'Metro istasyonuna birkaç dakika mesafede kullanışlı 2+1 daire.',
    cover: 'img/x/l2.webp', coverM: 'img/x/l2-m.webp', priceTxt: 'Fiyat talep üzerine',
    key: [['2+1', 'Oda sayısı'], ['98 m²', 'Alan'], ['3. kat', 'Kat'], ['Hazır', 'Oturum']],
    about: ['Kayaşehir’de iki oda bir salon, metroya ve günlük hizmetlere yakın.', 'Kira talebinin yüksek olduğu bir bölgede oturmak ya da kiraya vermek için uygun.'],
    nums: [['98', 'm² alan'], ['2+1', 'oda + salon'], ['1', 'banyo'], ['3', 'Kat']],
    gallery: [0, 1, 2, 3, 4, 5].map(i => ({ s: `img/x/l2g${i}.webp`, t: ['Bina cephesi', 'Salon', 'Gün batımında mahalle', 'Mutfak', 'Gece mahalle', 'Cadde'][i], v: 1, ph: 1 })),
    amenImg: { s: 'img/x/l2g1.webp', t: 'Salon', ph: 1 }, amenImg2: { s: 'img/x/l2g2.webp', t: 'Mahalle', ph: 1 },
    amen: [['car', 'Otopark'], ['shop', 'Yakında çarşı'], ['walk', 'Metroya yakın'], ['kid', 'Çocuk oyun alanı']],
    near: ['Kayaşehir metrosu', 'Okullar', 'Çarşılar', 'Parklar'], map: 'Kayaşehir, Başakşehir, İstanbul',
    fit: ['Oturum', 'Yatırım ve kiraya verme']
  },
  {
    id: 'basaksehir-1-1-rent', ex: 1, status: 'rent', statusTxt: 'Kiralık',
    name: 'Eşyalı 1+1 daire', area: 'Başakşehir, İstanbul',
    line: 'Taşınmaya hazır eşyalı daire, öğrenciler ve çalışanlar için uygun.',
    cover: 'img/x/l3.webp', coverM: 'img/x/l3-m.webp', priceTxt: 'Kira talep üzerine',
    key: [['1+1', 'Oda sayısı'], ['60 m²', 'Alan'], ['Eşyalı', 'Eşya'], ['Hemen', 'Oturum']],
    about: ['Bir oda bir salon, tam eşyalı ve taşınmaya hazır.', 'Ulaşıma ve üniversitelere yakın, kira sözleşmesi baştan net.'],
    nums: [['60', 'm² alan'], ['1+1', 'oda + salon'], ['1', 'banyo'], ['2', 'Kat']],
    gallery: [0, 1, 2, 3, 4, 5].map(i => ({ s: `img/x/l3g${i}.webp`, t: ['Bina', 'Oturma odası', 'Mahalle', 'Yatak odası', 'Gece mahalle', 'Giriş'][i], v: 1, ph: 1 })),
    amenImg: { s: 'img/x/l3g1.webp', t: 'Oturma odası', ph: 1 }, amenImg2: { s: 'img/x/l3g3.webp', t: 'Yatak odası', ph: 1 },
    amen: [['home', 'Tam eşyalı'], ['walk', 'Ulaşıma yakın'], ['shop', 'Yakında çarşı'], ['car', 'Otopark']],
    near: ['Başakşehir metrosu', 'Üniversiteler', 'Çarşılar'], map: 'Başakşehir, İstanbul',
    fit: ['Öğrenciler', 'Çalışanlar']
  },
  {
    id: 'basaksehir-shop-rent', ex: 1, status: 'rent', statusTxt: 'Kiralık',
    name: 'Ana cadde üzerinde dükkân', area: 'Başakşehir, İstanbul',
    line: 'Hareketli bir caddede cam cepheli, ofis ya da mağaza için uygun.',
    cover: 'img/x/l4.webp', coverM: 'img/x/l4-m.webp', priceTxt: 'Kira talep üzerine',
    key: [['Dükkân', 'Tip'], ['80 m²', 'Alan'], ['Zemin', 'Kat'], ['Hemen', 'Teslim']],
    about: ['Gün boyu yaya trafiği olan ana caddeye cepheli dükkân.', 'Ofis, mağaza ya da küçük bir muayenehane için uygun ve teslime hazır.'],
    nums: [['80', 'm² alan'], ['1', 'ana cephe'], ['1', 'banyo'], ['0', 'Kat']],
    gallery: [0, 1, 2, 3, 4, 5].map(i => ({ s: `img/x/l4g${i}.webp`, t: ['Cadde', 'İç mekân', 'Gün batımında cadde', 'İç mekân', 'Gece cephe', 'Bölge'][i], v: 1, ph: 1 })),
    amenImg: { s: 'img/x/l4g1.webp', t: 'İç mekân', ph: 1 }, amenImg2: { s: 'img/x/l4g4.webp', t: 'Gece cephe', ph: 1 },
    amen: [['shop', 'Cadde cepheli'], ['walk', 'Yoğun yaya trafiği'], ['car', 'Yakında otopark']],
    near: ['Ana cadde', 'Yakında AVM’ler', 'Ulaşım'], map: 'Başakşehir, İstanbul',
    fit: ['Mağaza', 'Ofis', 'Muayenehane']
  }
];
window.HERO = { A: 44, B: 36, C: 34 };

/* مراجعات حقيقية من خرائط جوجل (5 نجوم)، بAd Soyad كما يظهر هناك مختصراً. o = لغة المراجعة الأصلية. النص العربي ترجمة. */
window.REVIEWS = [
  { n: 'Mustafa G.', ago: '2 hafta önce', o: 'tr', t: 'Sıcak,candan,yardımsever ve çözüm odaklı değerli insanlar.hepinize teşekkürler' },
  { n: 'Abdullah A.', ago: '3 hafta önce', o: 'tr', t: 'İhsan bey çok teşekkürler gerçekten tam bir esnaf başarıların devamını diliyorum bütün dostlarıma tavsiye ediyorum.' },
  { n: 'Hacer S.', ago: 'bir ay önce', o: 'tr', t: 'Yakın zamanda toprak gayrimenkulden bir daire satın aldık. İhsan bey ve İzzet bey verdikler işte ve güvenden dolayı teşekkür ederiz. Gönül rahatlığıyla tavsiye edeceğimiz emlak şirketidir.' },
  { n: 'Mehmet Emirhan P.', ago: '4 ay önce', o: 'tr', t: 'Çok memnun kaldık. İhsan Toprakçı beye çok teşekkür ederim. Çok ilgili ve güleryüzlü. Herkese tavsiye ederim' },
  { n: 'Bilge K.', ago: '8 ay önce', o: 'tr', t: 'Ihsan Bey, dairemizin satış sürecinde baştan sona her detayı ile bizzat kendisi ilgilenerek süreci sorunsuz şekilde tamamladı. Süreci memnuniyet ile sonlandırdık. Gayrimenkul alım, satım ve kiralama süreçlerinde akla gelmesi gereken ilk isimlerden biri Toprak Gayrimenkul olmalıdır.' },
  { n: 'Zaid A.', ago: 'bir yıl önce', o: 'en', t: 'Toprak Gayrimenkul gerçekten iyi ve güvenilir bir firma. Müdür İhsan Bey’i 9 yıldan fazladır tanıyorum, çok nazik ve yardımsever biri.' },
  { n: 'Betül S.', ago: 'bir yıl önce', o: 'tr', t: 'İhsan Beylerle iki yıldır satamadığım ev dolayısıyla tanıştık, aynı hafta başı evimiz satıldı ve satış sürecinde gerek alıcıyla organizasyonda gerek tapu işlerinde ve finans durumunda çok rahat ve konforlu bir aile alışveriş süreciydi, iki satıra sığamaz ,kendisi nezdinde Toprak Gayrimenkul ailesine Teşekkür ederim.' },
  { n: 'Zehra O.', ago: 'bir yıl önce', o: 'tr', t: 'Toprak Gayrimenkul ev alış sürecinde tapu işlerinde beklemelerde ve malum gerginliklerde yapıcı olmaları sadece bir alış satış para olarak görmedikleri için cok teşekkür ederiz. İhsan Bey’e ayrıca Teşekkürler bizi ağırladığı için' },
  { n: 'Jaber J.', ago: '3 yıl önce', o: 'en', t: 'Harikalar ve çok mütevazılar. Sinan’a teşekkürler, sorunsuz taşınmamız için çok yardımcı oldu. Sorularınıza hemen dönüyorlar. Arkadaşlarıma kesinlikle tavsiye ederim.' }
];
