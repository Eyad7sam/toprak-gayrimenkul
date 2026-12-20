/* كل محتوى Location هون. */
/* ضع رقم الOffice هون قبل ما تعرض Location: tel بصيغة +90...، phone للعرض، wa بلا + ولا مسافات */
window.BS = { tel: '+902124881899', phone: '0212 488 18 99', wa: '', place: 'Başakşehir, Istanbul', maps: 'Toprak Gayrimenkul Başakşehir İstanbul' };

/* ex:1 يعني عقار Sample listing، بيتبدّل ببيانات الOffice الحقيقية. كل Photos توضيحية (img/x) */
window.PROJECTS = [
  {
    id: 'basaksehir-3-1', ex: 1, status: 'sale', statusTxt: 'For sale',
    name: '3+1 flat in a residential complex', area: 'Başakşehir, Istanbul',
    line: 'A roomy family flat in a complex with a garden, parking and 24-hour security.',
    cover: '../img/x/l1.webp', coverM: '../img/x/l1-m.webp', priceTxt: 'Price on request',
    key: [['3+1', 'Rooms'], ['145 m²', 'Area'], ['Floor 6', 'Floor'], ['Ready', 'Move-in']],
    about: ['Three bedrooms and a living room in a quiet complex, close to schools, shops and transport.', 'Right for a family that wants space and everyday comfort, with the title deed (tapu) ready to transfer.'],
    nums: [['145', 'm² area'], ['3+1', 'rooms + living room'], ['2', 'bathroom'], ['6', 'Floor']],
    gallery: [0, 1, 2, 3, 4, 5].map(i => ({ s: `../img/x/l1g${i}.webp`, t: ['The complex from outside', 'Living room', 'The complex in the evening', 'Bedroom', 'The view at night', 'Entrance and garden'][i], v: 1, ph: 1 })),
    amenImg: { s: '../img/x/l1g1.webp', t: 'Living room', ph: 1 }, amenImg2: { s: '../img/x/l1g0.webp', t: 'Garden', ph: 1 },
    amen: [['tree', 'Garden inside the complex'], ['car', 'Covered parking'], ['people', '24-hour security'], ['kid', 'Children’s play area'], ['gym', 'Gym'], ['pool', 'Pool']],
    near: ['Başakşehir metro', 'Başakşehir City Hospital', 'Başakşehir Nation’s Garden', 'Schools', 'Shops and malls'], map: 'Başakşehir, İstanbul',
    fit: ['Family living', 'Investment']
  },
  {
    id: 'kayasehir-2-1', ex: 1, status: 'sale', statusTxt: 'For sale',
    name: '2+1 flat near the metro', area: 'Kayaşehir, Başakşehir',
    line: 'A practical two-bedroom flat, minutes from the metro station.',
    cover: '../img/x/l2.webp', coverM: '../img/x/l2-m.webp', priceTxt: 'Price on request',
    key: [['2+1', 'Rooms'], ['98 m²', 'Area'], ['Floor 3', 'Floor'], ['Ready', 'Move-in']],
    about: ['Two bedrooms and a living room in Kayaşehir, close to the metro and daily services.', 'Good to live in or to let out, in an area where rental demand is high.'],
    nums: [['98', 'm² area'], ['2+1', 'rooms + living room'], ['1', 'bathroom'], ['3', 'Floor']],
    gallery: [0, 1, 2, 3, 4, 5].map(i => ({ s: `../img/x/l2g${i}.webp`, t: ['The building', 'Living room', 'The neighbourhood at sunset', 'Kitchen', 'The neighbourhood at night', 'The street'][i], v: 1, ph: 1 })),
    amenImg: { s: '../img/x/l2g1.webp', t: 'Living room', ph: 1 }, amenImg2: { s: '../img/x/l2g2.webp', t: 'The neighbourhood', ph: 1 },
    amen: [['car', 'Parking'], ['shop', 'Shops nearby'], ['walk', 'Near the metro'], ['kid', 'Children’s play area']],
    near: ['Kayaşehir metro', 'Schools', 'Shops', 'Parks'], map: 'Kayaşehir, Başakşehir, İstanbul',
    fit: ['Move-in', 'Investment and letting']
  },
  {
    id: 'basaksehir-1-1-rent', ex: 1, status: 'rent', statusTxt: 'For rent',
    name: 'Furnished 1+1 flat', area: 'Başakşehir, Istanbul',
    line: 'A furnished flat ready to move into, right for students and working people.',
    cover: '../img/x/l3.webp', coverM: '../img/x/l3-m.webp', priceTxt: 'Rent on request',
    key: [['1+1', 'Rooms'], ['60 m²', 'Area'], ['Furnished', 'Furniture'], ['Now', 'Move-in']],
    about: ['One bedroom and a living room, fully furnished and ready to move into.', 'Close to transport and universities, with a clear rental contract from the start.'],
    nums: [['60', 'm² area'], ['1+1', 'room + living room'], ['1', 'bathroom'], ['2', 'Floor']],
    gallery: [0, 1, 2, 3, 4, 5].map(i => ({ s: `../img/x/l3g${i}.webp`, t: ['The building', 'Living room', 'The neighbourhood', 'Bedroom', 'The neighbourhood at night', 'Entrance'][i], v: 1, ph: 1 })),
    amenImg: { s: '../img/x/l3g1.webp', t: 'Living room', ph: 1 }, amenImg2: { s: '../img/x/l3g3.webp', t: 'Bedroom', ph: 1 },
    amen: [['home', 'Fully furnished'], ['walk', 'Near transport'], ['shop', 'Shops nearby'], ['car', 'Parking']],
    near: ['Başakşehir metro', 'Universities', 'Shops'], map: 'Başakşehir, İstanbul',
    fit: ['Students', 'Working people']
  },
  {
    id: 'basaksehir-shop-rent', ex: 1, status: 'rent', statusTxt: 'For rent',
    name: 'Shop on a main street', area: 'Başakşehir, Istanbul',
    line: 'A glass front on a busy street, right for an office or a store.',
    cover: '../img/x/l4.webp', coverM: '../img/x/l4-m.webp', priceTxt: 'Rent on request',
    key: [['Shop', 'Type'], ['80 m²', 'Area'], ['Ground', 'Floor'], ['Now', 'Handover']],
    about: ['A shop facing a main street with people passing all day.', 'Right for an office, a store or a small clinic, and ready to hand over.'],
    nums: [['80', 'm² area'], ['1', 'main front'], ['1', 'bathroom'], ['0', 'Floor']],
    gallery: [0, 1, 2, 3, 4, 5].map(i => ({ s: `../img/x/l4g${i}.webp`, t: ['The street', 'Inside', 'The street at sunset', 'Inside space', 'The front at night', 'The area'][i], v: 1, ph: 1 })),
    amenImg: { s: '../img/x/l4g1.webp', t: 'Inside', ph: 1 }, amenImg2: { s: '../img/x/l4g4.webp', t: 'The front at night', ph: 1 },
    amen: [['shop', 'Street front'], ['walk', 'Busy foot traffic'], ['car', 'Parking nearby']],
    near: ['Main street', 'Malls nearby', 'Transport'], map: 'Başakşehir, İstanbul',
    fit: ['Store', 'Office', 'Clinic']
  }
];
window.HERO = { A: 44, B: 36, C: 34 };

/* مراجعات حقيقية من خرائط جوجل (5 نجوم)، بName كما يظهر هناك مختصراً. o = لغة المراجعة الأصلية. النص العربي ترجمة. */
window.REVIEWS = [
  { n: 'Mustafa G.', ago: '2 weeks ago', o: 'tr', t: 'Warm, sincere, helpful people who look for solutions. Thank you all.' },
  { n: 'Abdullah A.', ago: '3 weeks ago', o: 'tr', t: 'Many thanks, İhsan Bey, a true tradesman. I wish you continued success and recommend you to all my friends.' },
  { n: 'Hacer S.', ago: 'a month ago', o: 'tr', t: 'We recently bought a flat through Toprak Gayrimenkul. Thank you, İhsan Bey and İzzet Bey, for your work and the trust. An agency we recommend with peace of mind.' },
  { n: 'Mehmet Emirhan P.', ago: '4 months ago', o: 'tr', t: 'We were very pleased. Many thanks to İhsan Toprakçı Bey, very attentive and friendly. I recommend him to everyone.' },
  { n: 'Bilge K.', ago: '8 months ago', o: 'tr', t: 'İhsan Bey handled the sale of our flat himself, every detail from start to finish, and completed it without a problem. Toprak Gayrimenkul should be one of the first names that comes to mind for buying, selling and renting.' },
  { n: 'Zaid A.', ago: 'a year ago', o: 'en', t: 'Toprak gayrimenkul is a really good and realible firm. I have know the manager İhsan bey for more than 9 years and he is a very nice and helpful person.' },
  { n: 'Betül S.', ago: 'a year ago', o: 'tr', t: 'We met İhsan Bey over a house I had not been able to sell for two years, and it sold at the start of that same week. Working with the buyer, the title deed and the finances felt easy, like family. Thank you to the Toprak Gayrimenkul family.' },
  { n: 'Zehra O.', ago: 'a year ago', o: 'tr', t: 'Thank you to Toprak Gayrimenkul for being constructive while we bought our home, through the title deed work, the waiting and the usual stress, and for not seeing it as just a sale. Special thanks to İhsan Bey for hosting us.' },
  { n: 'Jaber J.', ago: '3 years ago', o: 'en', t: 'They are awesome and humbled, thanks for Sinan was very helpful and assist us to move smoothly. They respond to your queries immediately. I recommend my friends to deal with them for sure.' }
];
