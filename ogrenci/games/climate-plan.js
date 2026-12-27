// © 2026 cyamanlar, MIT
// İlçeler: ad, tehlikeye göre [tehlike, maruziyet, duyarlılık, uyum kapasitesi]
// Districts: name, then [hazard, exposure, sensitivity, adaptive capacity] for each hazard
const DS = {
  liman: ['⟦Liman¦Harbour⟧', { heat: [.7, .9, .8, .2], rain: [.8, .4, .4, .6], dry: [.5, .1, .2, .6] }],
  merkez: ['⟦Merkez¦Centre⟧', { heat: [.6, .9, .4, .8], rain: [.7, .9, .7, .2], dry: [.6, .1, .3, .7] }],
  yayla: ['⟦Yayla¦Highland⟧', { heat: [.2, .2, .6, .4], rain: [.9, .2, .5, .5], dry: [.8, .4, .5, .5] }],
  ova: ['⟦Ova¦Plain⟧', { heat: [.9, .3, .5, .5], rain: [.3, .4, .4, .4], dry: [.7, .9, .9, .3] }],
};
const HZ = {
  heat: ['⟦Sıcak hava dalgası¦Heatwave⟧', 'liman', '⟦Ova daha sıcak. Ama Liman’da çok insan yaşıyor, yaşlı nüfus fazla ve gölge az.¦Plain is hotter. But many people live in Harbour, many of them are older and there is little shade.⟧'],
  rain: ['⟦Aşırı yağış¦Heavy rain⟧', 'merkez', '⟦En çok yağış Yayla’ya düşüyor. Ama Merkez’de çok ev var, zemin beton ve yağmur suyu hattı yetersiz.¦Highland gets the most rain. But Centre has many homes, concrete ground and too few drains.⟧'],
  dry: ['⟦Kuraklık¦Drought⟧', 'ova', '⟦Yayla’da kuraklık tehlikesi biraz daha yüksek. Ama Ova’da tarlalar çok, ürün suya bağlı ve sulama eski.¦The drought hazard is a little higher in Highland. But Plain has many fields, crops that need water and old irrigation.⟧'],
};
const PARTS = ['⟦Tehlike¦Hazard⟧', '⟦Maruziyet¦Exposure⟧', '⟦Duyarlılık¦Sensitivity⟧', '⟦Uyum kapasitesi¦Adaptive capacity⟧'];
const CLS = [['⟦çok düşük¦very low⟧', '#D9F190'], ['⟦düşük¦low⟧', '#FBEA6D'], ['⟦orta¦medium⟧', '#FFCD8E'], ['⟦yüksek¦high⟧', '#FE936C'], ['⟦çok yüksek¦very high⟧', '#FF4200']];
const f1 = (x, d = 1) => x.toLocaleString(LANG == 'tr' ? 'tr-TR' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const norm = o => { const v = Object.values(o), a = Math.min(...v), b = Math.max(...v); return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, b > a ? (x - a) / (b - a) : 0])) };
// Risk = tehlike + maruziyet × etkilenebilirlik (YİDEP Tamamlayıcı Doküman 1) / hazard + exposure × vulnerability
const risk = h => {
  const e = norm(Object.fromEntries(Object.keys(DS).map(k => [k, DS[k][1][h][2] - DS[k][1][h][3]])));
  return norm(Object.fromEntries(Object.keys(DS).map(k => [k, DS[k][1][h][0] + DS[k][1][h][1] * e[k]])));
};
const cls = r => Math.min(4, Math.max(0, Math.ceil(Math.round(r * 100) / 20) - 1));

const ORG = {
  mgm: '⟦Meteoroloji (MGM)¦Weather service (MGM)⟧', bb: '⟦Büyükşehir belediyesi¦Metropolitan municipality⟧', vali: '⟦Vali¦Governor⟧',
  dsi: '⟦Devlet Su İşleri (DSİ)¦State water works (DSİ)⟧', idb: '⟦İklim Değişikliği Başkanlığı¦Presidency of Climate Change⟧', saglik: '⟦İl sağlık müdürlüğü¦Provincial health directorate⟧',
};
// Soru: [metin, seçenekler (ilki doğru), açıklama, dayanak] / Question: [text, options (first is correct), reason, basis]
const TABLE = [
  ['mgm', '⟦Son 30 yılın sıcaklık ve yağış ölçümleri gerekiyor.¦We need temperature and rain measurements of the last 30 years.⟧', '⟦Ölçümü meteoroloji yapar. Risk hesabı bu veriyle başlar.¦The weather service takes the measurements. The risk calculation starts with this data.⟧', '⟦Yönetmelik m.10 ve 14¦Regulation Arts. 10 and 14⟧'],
  ['bb', '⟦Birinin ilçelerle birlikte taslağı yazması gerekiyor.¦Someone has to write the draft together with the districts.⟧', '⟦Büyükşehirlerde taslağı büyükşehir belediyesi, ilçeler ve öteki kurumlarla birlikte hazırlar.¦In metropolitan provinces the metropolitan municipality prepares the draft with the districts and other institutions.⟧', '⟦Yönetmelik m.7 ve 12¦Regulation Arts. 7 and 12⟧'],
  ['vali', '⟦İki kurum aynı işi birbirinden bekliyor. İl içindeki koordinasyonu kim sağlar?¦Two institutions are each waiting for the other. Who coordinates inside the province?⟧', '⟦Vali kurumlar arasında koordinasyonu sağlar ve il kuruluna başkanlık eder.¦The governor coordinates the institutions and chairs the provincial board.⟧', '⟦Yönetmelik m.11¦Regulation Art. 11⟧'],
  ['idb', '⟦Bütün illerin aynı yöntemle çalışması için teknik kılavuzu kim hazırlar?¦Who prepares the technical guide so that all provinces use the same method?⟧', '⟦Bakanlığa bağlı İklim Değişikliği Başkanlığı kılavuzu ve E-YİDEP sistemini hazırlar.¦The Presidency of Climate Change, tied to the ministry, prepares the guide and the E-YİDEP system.⟧', '⟦Yönetmelik m.9¦Regulation Art. 9⟧'],
  ['dsi', '⟦Merkez’den geçen büyük derenin yatağı iyileştirilecek. Belediyenin yanında hangi kurum olmalı?¦The bed of the large stream through Centre will be restored. Which institution must work with the municipality?⟧', '⟦Ulusal uyum planı dere yatakları için sorumlu kurumlar arasında DSİ’yi sayar.¦The national adaptation plan names the water works (DSİ) among the responsible institutions for stream beds.⟧', '⟦Uyum planı 2026-2035, KNT4¦Adaptation plan 2026-2035, KNT4⟧'],
  ['saglik', '⟦Sıcak günlerde hangi mahallede daha çok kişi hastalanıyor? Bu veri kimde?¦In which neighbourhood do more people fall ill on hot days? Who has this data?⟧', '⟦Sağlık verisi sağlık kurumlarındadır. İlgili mevzuata uygun, kişisi belli olmayan özetle paylaşılır.¦Health institutions hold health data. They share it within the law, as summaries that identify nobody.⟧', '⟦Yönetmelik m.10 ve 14/2¦Regulation Arts. 10 and 14/2⟧'],
];
const GOAL = [
  ['⟦Yıldızova bugün 6 milyon ton salıyor. 2035 tahmini 8 milyon ton. Plan “2035 tahminine göre %20 azaltım” diyor. 2035’te kaç milyon ton olur?¦Yıldızova emits 6 million tonnes today. The estimate for 2035 is 8 million. The plan says “20% below the 2035 estimate”. How many million tonnes is that in 2035?⟧', ['6,4', '4,8', '1,6'].map(x => LANG == 'tr' ? x : x.replace(',', '.')), '⟦8 × 0,80 = 6,4. Bugünkü 6’dan fazladır. Hedefi böyle yazarsan bunu halka açıkça söyle.¦8 × 0.80 = 6.4. That is more than today’s 6. If you write the target this way, tell the public clearly.⟧', '⟦Teknik Kılavuz, s.46¦Technical Guide, p. 46⟧'],
  ['⟦Hangi cümleyi plana hedef olarak yazarsın?¦Which sentence will you write in the plan as a target?⟧', ['⟦İl salımını 2035’te 2025 envanterine göre %10 azaltmak¦Cut provincial emissions by 10% in 2035 compared with the 2025 inventory⟧', '⟦Türkiye’nin en yeşil ve en çevreci ili haline gelmek¦Become the greenest and most eco-friendly province in the whole country⟧', '⟦Herkesi daha az enerji kullanmaya güçlü biçimde çağırmak¦Strongly invite everybody to use much less energy in the coming years⟧'], '⟦Ne, ne kadar, neye göre ve ne zaman belli. Ötekiler ölçülemez.¦It says what, how much, compared with what and by when. The others cannot be measured.⟧', '⟦Teknik Kılavuz, s.46-48¦Technical Guide, pp. 46-48⟧'],
  ['⟦Liman’a ağaç ve gölge yapacaksın. Bu işi hangi ulusal belgeye bağlarsın?¦You will add trees and shade in Harbour. Which national document do you link this work to?⟧', ['⟦Uyum planı 2026-2035¦Adaptation plan 2026-2035⟧', '⟦Azaltım planı 2026-2035¦Mitigation plan 2026-2035⟧', '⟦Türkiye Bütçe Kanunu¦The national budget law⟧'], '⟦Gölge sıcağın zararını azaltır, yani uyumdur. Uyum planındaki KNT12 eylemi ağaç ve gölge alanlarını artırmayı söyler.¦Shade lowers the harm of heat, so it is adaptation. Action KNT12 of the adaptation plan is about more trees and shade.⟧', '⟦Uyum planı 2026-2035, KNT12¦Adaptation plan 2026-2035, KNT12⟧'],
  ['⟦Belediye binalarının ısınma giderini ve salımını düşüreceksin. Hangi ulusal belgeye bakarsın?¦You will lower the heating costs and emissions of municipal buildings. Which national document do you look at?⟧', ['⟦Azaltım planı 2026-2035¦Mitigation plan 2026-2035⟧', '⟦Uyum planı 2026-2035¦Adaptation plan 2026-2035⟧', '⟦İl afet müdahale planı¦Provincial disaster response plan⟧'], '⟦Salımı düşürmek azaltımdır. Azaltım planında binalar ayrı bir sektördür. Yalıtım evi yazın da serin tuttuğu için uyuma da yardım eder.¦Lowering emissions is mitigation. Buildings are a separate sector in the mitigation plan. Insulation also keeps rooms cooler in summer, so it helps adaptation too.⟧', '⟦Azaltım planı 2026-2035¦Mitigation plan 2026-2035⟧'],
];
const BUD = 120, CAP = 3;
// Eylemler: c milyon TL, h hangi risk, p koruma puanı, m azaltım, bad kurulun geri çevirme nedeni, w [doğru ortaklık, yanlış, yanlış], y neden
// Actions: c million TL, h hazard, p protection points, m mitigation, bad reason the board rejects it, w [right partners, wrong, wrong], y reason
const ACT = {
  golge: { n: '⟦Liman’da gölgeli yol¦Shaded route in Harbour⟧', d: '⟦Okul, durak ve sağlık merkezi arasına ağaç ve gölgelik.¦Trees and shade between the school, the bus stop and the health centre.⟧', c: 30, h: 'heat', p: 2, w: ['⟦Belediyeler, orman ve il müdürlükleriyle¦Municipalities with forestry and provincial directorates⟧', '⟦Meteoroloji yapar, afet müdürlüğü destekler¦The weather service leads, the disaster agency helps⟧', '⟦Su işleri yapar, tarım müdürlüğü destekler¦The water works leads, the farming directorate helps⟧'], y: '⟦Ağaç ve gölge işinde ulusal plan belediyeleri sorumlu, orman ve şehircilik kurumlarını ilgili sayar (KNT12).¦For trees and shade the national plan makes municipalities responsible and names forestry and urban institutions as partners (KNT12).⟧' },
  serin: { n: '⟦Serin merkez ve ev ziyareti¦Cool centre and home visits⟧', d: '⟦Sıcak günde açık serin salon, yalnız yaşayan yaşlılara ziyaret.¦A cool hall on hot days and visits to older people who live alone.⟧', c: 10, h: 'heat', p: 1, w: ['⟦İlçe belediyesi, sağlık ve sosyal hizmetlerle¦District municipality with health and social services⟧', '⟦Orman müdürlüğü yapar, su idaresi destekler¦The forestry directorate leads, the water utility helps⟧', '⟦Meteoroloji yapar, tarım müdürlüğü destekler¦The weather service leads, the farming directorate helps⟧'], y: '⟦Salon belediyenin, sağlık uyarısı ve ziyaret listesi sağlık ve sosyal hizmet kurumlarının işidir. Uyarıyı meteoroloji başlatır.¦The hall belongs to the municipality. Health warnings and visits need health and social services. The weather service starts the warning.⟧' },
  klima: { n: '⟦Her eve ücretsiz klima¦A free air conditioner for every home⟧', d: '⟦Liman’daki bütün evlere cihaz dağıt.¦Give a machine to every home in Harbour.⟧', c: 45, h: 'heat', p: 0, bad: '⟦Ücretsiz klima: Herkese dağıtılınca elektrik tüketimi artar, cihazlar sokağa sıcak hava verir. Kurul bunu yanlış uyum saydı.¦Free air conditioners: if everyone gets one, electricity use rises and the machines blow hot air into the street. The board sees this as maladaptation.⟧' },
  dere: { n: '⟦Merkez’de dere yatağını aç¦Open the stream bed in Centre⟧', d: '⟦Kapalı dereyi aç, kıyısını yeşil ve boş bırak.¦Uncover the stream and keep its banks green and free.⟧', c: 40, h: 'rain', p: 2, w: ['⟦DSİ, belediyeler ve su idaresi birlikte¦Water works, municipalities and the water utility together⟧', '⟦Sağlık müdürlüğü yapar, meteoroloji destekler¦The health directorate leads, the weather service helps⟧', '⟦İlçe belediyesi yapar, kimseye sormaz¦The district municipality does it and asks nobody⟧'], y: '⟦Ulusal uyum planı bu eylemde DSİ ile belediyeleri birlikte sorumlu, su idarelerini ilgili sayar (KNT4).¦In this action the national adaptation plan makes the water works and municipalities responsible together, with water utilities as partners (KNT4).⟧' },
  gecirgen: { n: '⟦Yağmur bahçesi ve geçirimli zemin¦Rain gardens and permeable ground⟧', d: '⟦Otopark ve meydanlarda su toprağa insin.¦Let water sink into the ground in car parks and squares.⟧', c: 20, h: 'rain', p: 1, w: ['⟦Belediyeler ve su idaresi, bakanlık desteğiyle¦Municipalities and the water utility with ministry support⟧', '⟦Tarım müdürlüğü yapar, sağlık müdürlüğü destekler¦The farming directorate leads, the health directorate helps⟧', '⟦Dükkân sahipleri yapar, meteoroloji destekler¦Shop owners lead, the weather service helps⟧'], y: '⟦Meydan belediyenin, yağmur suyu hattı su idaresinindir. Ulusal plan bu eylemi bakanlık sorumluluğunda, belediyelerle birlikte yazar (KNT6).¦The square belongs to the municipality and the drains to the water utility. The national plan gives this action to the ministry, with municipalities as partners (KNT6).⟧' },
  beton: { n: '⟦Dereyi beton kanala al¦Put the stream in a concrete channel⟧', d: '⟦Merkez’de üstünü kapat, otopark yap.¦Cover it in Centre and build a car park.⟧', c: 35, h: 'rain', p: 0, bad: '⟦Beton kanal: Su hızlanır ve aşağı mahalleyi basabilir. Ulusal uyum planı ise kapalı derelerin açılmasını ister (KNT4).¦Concrete channel: water speeds up and can flood the area downstream. The national adaptation plan asks for covered streams to be opened (KNT4).⟧' },
  kayip: { n: '⟦Şebekede su kaybını azalt¦Cut losses in the water network⟧', d: '⟦Ova’da sızıntıyı bul, eski boruyu yenile.¦Find leaks in Plain and replace old pipes.⟧', c: 25, h: 'dry', p: 2, w: ['⟦Su idaresi, büyükşehir ve ilçeyle birlikte¦Water utility with the metropolitan and district municipality⟧', '⟦Tarım müdürlüğü yapar, çiftçi birliği destekler¦The farming directorate leads, the farmers’ association helps⟧', '⟦Orman müdürlüğü yapar, meteoroloji destekler¦The forestry directorate leads, the weather service helps⟧'], y: '⟦Şebekeyi su idaresi işletir. Kazıyı belediyelerle planlar, yoksa aynı yol iki kez açılır.¦The water utility runs the network. It plans the digging with the municipalities, or the same road is opened twice.⟧' },
  damla: { n: '⟦Çiftçiyle damla sulama¦Drip irrigation with farmers⟧', d: '⟦Ova’da daha az suyla sulama ve ürün seçimi eğitimi.¦Irrigation with less water and training on crop choice in Plain.⟧', c: 20, h: 'dry', p: 1, w: ['⟦Tarım müdürlüğü, DSİ, çiftçiler ve belediye¦Farming directorate, water works, farmers and municipality⟧', '⟦Büyükşehrin park birimi yapar, zabıta denetler¦The city parks unit leads, municipal officers inspect⟧', '⟦Afet müdürlüğü yapar, sağlık müdürlüğü destekler¦The disaster agency leads, the health directorate helps⟧'], y: '⟦Tarlada kararı çiftçi verir. Tarım müdürlüğü yol gösterir, DSİ suyu yönetir, belediye kırsal hizmetle destekler.¦The farmer decides in the field. The farming directorate gives guidance, the water works manages the water and the municipality supports with rural services.⟧' },
  kuyu: { n: '⟦Yeni derin kuyular¦New deep wells⟧', d: '⟦Ova’da yeraltından daha çok su çek.¦Pump more groundwater in Plain.⟧', c: 15, h: 'dry', p: 0, bad: '⟦Derin kuyu: Yeraltı suyu dolduğundan hızlı boşalırsa sonraki kuraklık daha ağır olur. Kurul bunu yanlış uyum saydı.¦Deep wells: if groundwater is used faster than it refills, the next drought is worse. The board sees this as maladaptation.⟧' },
  bina: { n: '⟦Belediye binalarında yalıtım¦Insulation in municipal buildings⟧', d: '⟦Yalıtım ve LED aydınlatma. Gider ve salım düşer.¦Insulation and LED lighting. Costs and emissions fall.⟧', c: 25, m: 2, w: ['⟦Belediyenin yapı, enerji ve mali birimleri birlikte¦Building, energy and finance units of the municipality together⟧', '⟦Su işleri yapar, orman müdürlüğü destekler¦The water works leads, the forestry directorate helps⟧', '⟦Belediyenin çevre birimi tek başına yapar¦The environment unit of the municipality works alone⟧'], y: '⟦Bütüncül çalışma belediyenin içinde de gerekir. Teknik birim işi, mali birim parayı planlar.¦Working together is also needed inside the municipality. The technical unit plans the work and the finance unit plans the money.⟧' },
  otobus: { n: '⟦Elektrikli otobüs¦Electric buses⟧', d: '⟦Üç hatta eski otobüsleri değiştir.¦Replace old buses on three routes.⟧', c: 45, m: 3, w: ['⟦Büyükşehir, elektrik dağıtım şirketi ve ilçeler¦Metropolitan municipality, power network company and districts⟧', '⟦İlçe belediyesi yapar, tarım müdürlüğü destekler¦A district municipality leads, the farming directorate helps⟧', '⟦Meteoroloji yapar, su idaresi destekler¦The weather service leads, the water utility helps⟧'], y: '⟦Hattı büyükşehir işletir. Şarj için elektrik bağlantısı, durak için ilçeyle uyum gerekir.¦The metropolitan municipality runs the routes. Charging needs a power connection and stops need coordination with districts.⟧' },
};
const BOARD = [
  ['⟦Kurulun 45 üyesi var. Planı karara bağlamak için 28 üye evet dedi. Karar çıktı mı?¦The board has 45 members. 28 of them voted yes. Is the plan decided?⟧', ['⟦Hayır, en az 30 oy gerekir¦No, at least 30 votes are needed⟧', '⟦Evet, yarıdan fazlası evet dedi¦Yes, more than half voted yes⟧', '⟦Evet, valinin oyu iki sayılır¦Yes, the governor’s vote counts twice⟧'], '⟦Üye tam sayısının üçte ikisi gerekir: 45 × 2 / 3 = 30. Gelmeyen üyeler de hesaba katılır.¦Two thirds of all members are needed: 45 × 2 / 3 = 30. Members who did not come are counted too.⟧', '⟦Yönetmelik m.10/7¦Regulation Art. 10/7⟧'],
  ['⟦İki üye kararsız: “Kuraklık verisi bizde ama kimse istemedi.” Ne yaparsın?¦Two members are unsure: “We have the drought data but nobody asked us.” What do you do?⟧', ['⟦Çalışma grubunda birlikte bakar, veriyi plana eklerim¦Look at it together in a working group and add it to the plan⟧', '⟦Veriyi beklemeden planı bu haliyle oylatırım¦Put the plan to the vote as it is without waiting for the data⟧', '⟦Onların eylemini plandan çıkarıp yoluma giderim¦Take their action out of the plan and simply carry on⟧'], '⟦Kurumlar istenen veriyi paylaşır ve kurul altında çalışma grubu kurulabilir. Veri gelince iki üye de evet dedi, oy 30’u geçti.¦Institutions share the data that is asked for, and the board can set up working groups. With the data in, both members said yes and the vote passed 30.⟧', '⟦Yönetmelik m.10/5 ve 14/2¦Regulation Arts. 10/5 and 14/2⟧'],
];
const LAST = [['⟦2032 geldi. Kurul soruyor: “Liman’daki iş yaşlıları gerçekten korudu mu?” Hangi göstergeye bakarsın?¦It is 2032. The board asks: “Did the work in Harbour really protect older people?” Which indicator do you look at?⟧', ['⟦Sıcak günlerde hastaneye başvuran yaşlı sayısı¦Number of older people who go to hospital on hot days⟧', '⟦Plan için harcanan toplam milyon TL¦Total money spent on the plan in million TL⟧', '⟦Projeyi anlatan afişlerin sayısı¦Number of posters printed about the project⟧'], '⟦Bu bir etki göstergesidir. Harcanan para ve afiş, ne yapıldığını gösterir ama kimin korunduğunu göstermez. O yazın ne kadar sıcak geçtiğini de hesaba kat.¦This is an impact indicator. Money and posters show what was done, not who was protected. Also consider how hot that summer was.⟧', '⟦Teknik Kılavuz, s.60-61¦Technical Guide, pp. 60-61⟧']];

const STEP = ['⟦Risk¦Risk⟧', '⟦Kurumlar¦Institutions⟧', '⟦Hedef¦Target⟧', '⟦Eylem sepeti¦Action basket⟧', '⟦Ortaklar¦Partners⟧', '⟦Kurul¦Board⟧', '2028-2032'];
const YR = { heat: 2029, rain: 2030, dry: 2031 };
let st;
const fresh = () => ({ s: 0, i: 0, o: null, tried: [], done: 0, ok: [0, 0, 0, 0, 0, 0, 0], n: [0, 0, 0, 0, 0, 0, 0], b: [], ret: 0, ev: 0 });
const cost = () => st.b.reduce((t, k) => t + ACT[k].c, 0);
const cover = h => Math.min(CAP, st.b.reduce((t, k) => t + (ACT[k].h == h ? ACT[k].p : 0), 0));
const mit = () => st.b.reduce((t, k) => t + (ACT[k].m || 0), 0);
const good = () => Object.keys(ACT).filter(k => st.b.includes(k));

// Aşamanın soruları tek biçimde: {q, a, y, src, html} / all questions share one shape
function list() {
  if (st.s == 0) return Object.keys(HZ).map(h => ({ h, q: `⟦Hangi ilçenin riski en yüksek?¦Which district is at most risk?⟧ ${HZ[h][0]}`, a: [HZ[h][1], ...Object.keys(DS).filter(k => k != HZ[h][1])].map(k => DS[k][0]), y: HZ[h][2], src: '⟦Tamamlayıcı Doküman 1¦Supplementary Document 1⟧', html: table(h), fix: Object.keys(DS).map(k => [HZ[h][1], ...Object.keys(DS).filter(x => x != HZ[h][1])].indexOf(k)) }));
  if (st.s == 1) return TABLE.map(t => { const a = [t[0], ...Object.keys(ORG).filter(k => k != t[0])]; return { q: t[1], a: a.map(k => ORG[k]), y: t[2], src: t[3], fix: Object.keys(ORG).map(k => a.indexOf(k)) } });
  if (st.s == 4) return good().map(k => ({ q: `${ACT[k].n}. ⟦Bu işi kim, kiminle yapmalı?¦Who should do this work, and with whom?⟧`, a: ACT[k].w, y: ACT[k].y, src: '⟦Eylem kartı: sorumlu ve iş birliği kurumları¦Action card: lead and partner institutions⟧' }));
  return (st.s == 2 ? GOAL : st.s == 5 ? BOARD : LAST).map(t => ({ q: t[0], a: t[1], y: t[2], src: t[3] }));
}
const table = h => `<div class="tw" tabindex="0"><table><thead><tr><th>⟦İlçe¦District⟧</th>${PARTS.map(p => `<th>${p}</th>`).join('')}</tr></thead><tbody>${Object.keys(DS).map(k => `<tr><th scope="row">${DS[k][0]}</th>${DS[k][1][h].map(x => `<td><i style="width:${x * 60}px"></i>${f1(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="cite">⟦İpucu: Risk = tehlike + (maruziyet × etkilenebilirlik). Etkilenebilirlik, duyarlılık eksi uyum kapasitesidir.¦Tip: risk = hazard + (exposure × vulnerability). Vulnerability is sensitivity minus adaptive capacity.⟧</p>`;

function map(col = {}, tag = {}) {
  const P = { yayla: ['M20 20H380V96Q300 120 200 100T20 118z', 200, 62], merkez: ['M20 118Q110 80 200 100V214H20z', 108, 158], ova: ['M200 100Q300 120 380 96V214H200z', 292, 158], liman: ['M20 214H380V262Q300 280 200 268T20 276z', 200, 237] };
  $('#map').innerHTML = `<svg viewBox="0 0 400 320" role="img" aria-label="⟦Yıldızova haritası¦Map of Yıldızova⟧: ${Object.keys(DS).map(k => DS[k][0] + (tag[k] ? ' ' + tag[k] : '')).join(', ')}"><rect width="400" height="320" fill="#7DB6DE"/>${Object.keys(P).map(k => `<path d="${P[k][0]}" fill="${col[k] || '#E4ECF5'}" stroke="#10233F" stroke-width="2"/><text x="${P[k][1]}" y="${P[k][2]}" text-anchor="middle" font-size="19" font-weight="800" fill="#10233F">${DS[k][0]}</text>${tag[k] ? `<text x="${P[k][1]}" y="${P[k][2] + 20}" text-anchor="middle" font-size="15" font-weight="700" fill="#10233F">${tag[k]}</text>` : ''}`).join('')}<path d="M36 112Q24 160 40 214T36 274" fill="none" stroke="#1446A0" stroke-width="5"/><path d="M40 300q12-8 24 0t24 0M300 298q12-8 24 0t24 0" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
}
const riskMap = h => { const r = risk(h); map(Object.fromEntries(Object.keys(r).map(k => [k, CLS[cls(r[k])][1]])), Object.fromEntries(Object.keys(r).map(k => [k, `${f1(r[k], 2)} ${CLS[cls(r[k])][0]}`]))) };
const sumMap = () => { const col = {}, tag = {}; for (const h in HZ) { const c = cover(h), d = HZ[h][1]; col[d] = ['#FF4200', '#FE936C', '#FBEA6D', '#D9F190'][c]; tag[d] = `${HZ[h][0]} ${c}/${CAP}` } map(col, tag) };

function steps() { $('#steps').innerHTML = STEP.map((t, i) => `<li${i == st.s ? ' aria-current="step"' : i < st.s ? ' class="dn"' : ''}>${t}</li>`).join('') }
function render(foc) {
  steps();
  if (st.s > 6) end();
  else if (st.s == 3) basket();
  else if (st.s == 6 && st.ev < 4) events();
  else ask();
  if (foc) { focusOn('#card h2'); $('#steps').scrollIntoView({ block: 'start' }) }
}
function ask() {
  const L = list(), q = L[st.i], c = $('#card');
  st.n[st.s] = L.length;
  if (!st.o || st.o.length != q.a.length) st.o = q.fix || shuf(q.a.map((_, i) => i));
  if (q.h) st.done ? riskMap(q.h) : map(); else if (st.s >= 4) sumMap(); else map();
  c.innerHTML = `<p class="cite">${STEP[st.s]}, ${st.i + 1}/${L.length}. ⟦İlk denemede doğru¦Right first time⟧: ${st.ok[st.s]}</p><h2>${q.q}</h2>${q.html || ''}<div class="opts"></div><div id="fb"></div>`;
  for (const i of st.o) {
    const b = el(`<button type="button" class="alt" data-a="${i}">${q.a[i]}</button>`);
    b.onclick = () => {
      if (st.done) return;
      if (i) { if (!st.tried.includes(i)) st.tried.push(i); b.disabled = true; $('#fb').innerHTML = `<p><b class="bad">⟦Olmadı.¦Not this one.⟧</b> ${st.s == 0 ? '⟦Dört sütuna birlikte bak, yalnızca tehlikeye değil.¦Look at all four columns together, not only at the hazard.⟧' : '⟦Bir daha düşün: Bu işin verisi, yetkisi ya da sorusu kime uyuyor?¦Think again: which option fits the data, the power or the question?⟧'}</p>`; const n = c.querySelector('.opts button:not(:disabled)'); if (n) n.focus() }
      else { if (!st.tried.length) st.ok[st.s]++; st.done = 1; ask(); focusOn('#fb') }
    };
    if (st.tried.includes(i)) b.disabled = true;
    if (st.done) { b.disabled = true; if (!i) b.classList.add('yes') }
    c.querySelector('.opts').append(b);
  }
  if (st.done) {
    const nx = el(`<button type="button" id="nx">${st.i + 1 < L.length ? '⟦Sonraki¦Next⟧' : st.s == 6 ? '⟦Sonucu gör¦See the result⟧' : '⟦Sonraki adım¦Next step⟧' + ': ' + STEP[st.s + 1]}</button>`);
    $('#fb').innerHTML = `<p><b class="good">⟦Doğru.¦Right.⟧ ${q.a[0]}.</b> ${q.y}</p><p class="cite">${q.src}</p>`; $('#fb').append(nx);
    nx.onclick = () => { st.o = null; st.tried = []; st.done = 0; if (++st.i >= L.length) { st.i = 0; st.s++ } render(1) };
  }
}
function basket() {
  sumMap();
  const c = $('#card'), left = () => BUD - cost();
  c.innerHTML = `<h2>⟦Eylem sepetini kur¦Fill the action basket⟧</h2><p>⟦Bütçe 120 milyon TL. Her üç riske karşı en az bir eylem ve en az bir azaltım eylemi koy. Bütçeyi aşma. Bazı eylemler çözüm gibi görünür ama riski büyütür.¦The budget is 120 million TL. Include at least one action for each of the three risks and at least one mitigation action. Stay within the budget. Some actions look like solutions but make the risk bigger.⟧</p><p class="stat"><span>⟦Kalan¦Left⟧ <b id="left"></b> ⟦milyon TL¦million TL⟧</span></p><div class="acts"></div><div id="fb"></div><div class="row"><button type="button" class="red" id="go">⟦Taslağı kurula gönder¦Send the draft to the board⟧</button></div>`;
  const up = () => { $('#left').textContent = left(); $('#left').className = left() < 0 ? 'bad' : ''; sumMap() };
  for (const k in ACT) {
    const a = ACT[k], l = el(`<label class="act"><input type="checkbox" data-k="${k}"${st.b.includes(k) ? ' checked' : ''}><span><b>${a.n}</b><small>${a.d}</small><em>${a.c} ⟦milyon TL¦million TL⟧. ${a.h ? HZ[a.h][0] : '⟦Azaltım¦Mitigation⟧'}</em></span></label>`);
    l.firstChild.onchange = e => { st.b = e.target.checked ? [...st.b, k] : st.b.filter(x => x != k); up() };
    c.querySelector('.acts').append(l);
  }
  up();
  $('#go').onclick = () => {
    const E = [];
    if (left() < 0) E.push(`⟦Bütçe aşıldı. Fazlası¦Over budget by⟧: ${-left()} ⟦milyon TL¦million TL⟧.`);
    for (const k of st.b) if (ACT[k].bad) E.push(ACT[k].bad);
    for (const h in HZ) if (!cover(h)) E.push(`${HZ[h][0]}: ⟦En riskli ilçe için işe yarayan eylem yok¦No working action for the district at most risk⟧ (${DS[HZ[h][1]][0]}).`);
    if (!mit()) E.push('⟦Azaltım eylemi yok. Plan hem uyumu hem azaltımı içermelidir (Yönetmelik m.6).¦No mitigation action. The plan must include both adaptation and mitigation (Regulation Art. 6).⟧');
    if (E.length) { st.ret++; $('#fb').innerHTML = `<h3 class="bad">⟦Kurul taslağı düzeltme için geri gönderdi¦The board returned the draft for changes⟧</h3><ul>${E.map(x => `<li>${x}</li>`).join('')}</ul><p>⟦Gerçekte de kurul süreyi 31 Aralık’a kadar uzatıp düzeltme isteyebilir (Yönetmelik m.7).¦In real life too the board can extend the time until 31 December and ask for changes (Regulation Art. 7).⟧</p>`; return focusOn('#fb h3') }
    st.s++; st.i = 0; st.o = null; render(1);
  };
}
const EV = {
  heat: ['⟦Liman’da gölge ve sağlık ekibi yok denecek kadar az. Çok sayıda yaşlı hastalandı.¦Harbour has almost no shade or health team. Many older people fell ill.⟧', '⟦Serin merkez işe yaradı ama yollar hâlâ gölgesiz.¦The cool centre helped, but the streets still have no shade.⟧', '⟦Gölgeli yol çok kullanıldı. Evden çıkamayan yaşlılara ise ulaşılamadı.¦The shaded route was used a lot. Older people who could not leave home were not reached.⟧', '⟦Uyarı bir gün önce geldi, serin merkez açıldı, yollar gölgeliydi. Hasta sayısı çok az.¦The warning came a day early, the cool centre opened and the streets were shaded. Very few people fell ill.⟧'],
  rain: ['⟦Merkez’i su bastı.¦Centre was flooded.⟧', '⟦Yağmur bahçeleri suyun bir bölümünü tuttu ama dere taştı.¦The rain gardens held part of the water, but the stream overflowed.⟧', '⟦Açılan dere suyu taşıdı. Meydanda birkaç dükkânı su bastı.¦The open stream carried the water. A few shops on the square were flooded.⟧', '⟦Su toprağa indi, dere taşmadı. Yollar bir saatte açıldı.¦Water sank into the ground and the stream did not overflow. Roads opened within an hour.⟧'],
  dry: ['⟦Ova’da su kesildi.¦Water was cut off in Plain.⟧', '⟦Tarlalar dayandı ama evlerde su kesintisi yapıldı.¦The fields held on, but homes had water cuts.⟧', '⟦Evlere su yetti. Eski usul sulanan tarlalarda ürün azaldı.¦Homes had enough water. Fields with old irrigation lost part of the harvest.⟧', '⟦Hem evlere hem tarlalara su yetti.¦There was enough water for homes and fields.⟧'],
};
function events() {
  sumMap();
  const k = ['heat', 'rain', 'dry'][st.ev], c = $('#card'), last = st.ev == 3, p = last ? 0 : cover(k);
  c.innerHTML = last ? `<p class="cite">2032</p><h2>⟦Salım ne oldu?¦What happened to emissions?⟧</h2><p>${mit() >= 3 ? '⟦Azaltım eylemlerin güçlüydü. Belediyenin yakıt ve elektrik gideri belirgin biçimde düştü.¦Your mitigation work was strong. The fuel and power bills of the municipality fell clearly.⟧' : '⟦Belediye binaları daha az enerji harcıyor. Ulaşım ve sanayi salımı için bakanlıklar ve şirketlerle daha çok iş var.¦Municipal buildings use less energy. For transport and industry there is more to do with ministries and companies.⟧'}</p><p>⟦Belediye ilin bütün salımını tek başına düşüremez. Bu yüzden azaltım hedefi de ortak hedeftir.¦A municipality cannot lower all emissions of the province alone. That is why the mitigation target is shared too.⟧</p>`
    : `<p class="cite">${YR[k]}</p><h2>${HZ[k][0]}: ${DS[HZ[k][1]][0]}</h2><p><b>⟦Koruma¦Protection⟧ ${p}/${CAP}.</b> ${EV[k][p]}</p><p class="cite">${p < CAP ? '⟦Bütçe her riske tam koruma vermeye yetmez. Neyi önce yaptığını gerekçesiyle savun.¦The budget cannot fully protect against every risk. Defend what you put first with a reason.⟧' : '⟦Bu riske tam koruma ayırdın. Karşılığında başka bir riske daha az para kaldı.¦You gave this risk full protection. In return, less money was left for another risk.⟧'}</p>`;
  const b = el(`<button type="button" id="nx">${last ? '⟦Son soru¦Last question⟧' : '⟦Sonraki yıl¦Next year⟧'}</button>`); b.onclick = () => { st.ev++; render(1) }; c.append(b);
}
function end() {
  sumMap();
  const g = [0, 1, 2, 4, 5, 6], a = g.reduce((t, i) => t + st.ok[i], 0), n = g.reduce((t, i) => t + st.n[i], 0), low = g.reduce((x, i) => st.ok[i] / st.n[i] < st.ok[x] / st.n[x] ? i : x, 0), pr = ['heat', 'rain', 'dry'].map(h => `${HZ[h][0]} ${cover(h)}/${CAP}`), all = ['heat', 'rain', 'dry'].reduce((t, h) => t + cover(h), 0);
  const tip = { 0: '⟦Risk tablolarına yeniden bak. En yüksek tehlike, en yüksek risk demek değildir.¦Look at the risk tables again. The highest hazard does not mean the highest risk.⟧', 1: '⟦Hangi kurum ne getirir? “Bir masada bütün kurumlar” bölümünü oku.¦Which institution brings what? Read “All institutions at one table”.⟧', 2: '⟦Hedefte “neye göre?” sorusuna dön.¦Go back to the question “compared with what?”⟧', 4: '⟦Her eylemde yetki, veri ve para kimde diye sor.¦For each action ask who has the power, the data and the money.⟧', 5: '⟦Kurulun oy kuralını yeniden oku.¦Read the voting rule of the board again.⟧', 6: '⟦Çıktı, sonuç ve etki göstergelerini karşılaştır.¦Compare output, outcome and impact indicators.⟧' };
  const R = g.map(i => `${STEP[i]}: ${st.ok[i]}/${st.n[i]}`);
  const c = $('#card');
  c.innerHTML = `<h2>⟦Yıldızova’nın planı tamam¦The plan of Yıldızova is complete⟧</h2><p class="stat"><span>⟦İlk denemede doğru¦Right first time⟧ <b id="sc">${a}/${n}</b></span><span>⟦Koruma¦Protection⟧ <b>${all}/9</b></span></p><ul>${R.map(x => `<li>${x}</li>`).join('')}</ul><p>${pr.join(', ')}. ⟦Harcanan¦Spent⟧: ${cost()}/${BUD} ⟦milyon TL. Kurulun geri gönderme sayısı¦million TL. Times returned by the board⟧: ${st.ret}.</p><p><b>⟦Şimdi ne yapmalı?¦What next?⟧</b> ${a == n ? '⟦Bütün soruları ilk denemede bildin. Başka bir sepetle oyna ve iki planı karşılaştır.¦You got everything right first time. Play with another basket and compare the two plans.⟧' : tip[low]}</p><div class="row"><button type="button" id="ag">⟦Yeniden oyna¦Play again⟧</button></div>`;
  $('#ag').onclick = () => { st = fresh(); render(1) };
  c.querySelector('.row').append(copyButton(() => `⟦İklim Planı Masası¦Climate Plan Desk⟧. ⟦İlk denemede doğru¦Right first time⟧: ${a}/${n}. ${R.join(', ')}. ⟦Koruma¦Protection⟧: ${pr.join(', ')}. ⟦Sepet¦Basket⟧: ${good().map(k => ACT[k].n).join(', ')}.`));
}
boot(4, d => { st = d.st || fresh(); render() }, () => ({ st }));
