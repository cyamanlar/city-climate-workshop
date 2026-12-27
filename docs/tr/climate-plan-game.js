// © 2026 cyamanlar, MIT
// İlçeler: ad, tehlikeye göre [tehlike, maruziyet, duyarlılık, uyum kapasitesi]
// Districts: name, then [hazard, exposure, sensitivity, adaptive capacity] for each hazard
const DS = {
  liman: ['Liman', { heat: [.7, .9, .8, .2], rain: [.8, .4, .4, .6], dry: [.5, .1, .2, .6] }],
  merkez: ['Merkez', { heat: [.6, .9, .4, .8], rain: [.7, .9, .7, .2], dry: [.6, .1, .3, .7] }],
  yayla: ['Yayla', { heat: [.2, .2, .6, .4], rain: [.9, .2, .5, .5], dry: [.6, .4, .5, .5] }],
  ova: ['Ova', { heat: [.9, .3, .5, .5], rain: [.3, .4, .4, .4], dry: [.7, .9, .9, .3] }],
};
const HZ = {
  heat: ['Sıcak hava dalgası', 'liman', 'Ova daha sıcak. Ama Liman’da çok insan yaşıyor, yaşlı nüfus fazla ve gölge az.'],
  rain: ['Aşırı yağış', 'merkez', 'En çok yağış Yayla’ya düşüyor. Ama Merkez’de çok ev var, zemin beton ve yağmur suyu hattı yetersiz.'],
  dry: ['Kuraklık', 'ova', 'Bu kez en yüksek tehlike de Ova’da. Üstelik tarlalar çok, ürün suya bağlı ve sulama eski. En tehlikeli ilçe bazen en riskli ilçedir, bazen değildir.'],
};
const PARTS = ['Tehlike', 'Maruziyet', 'Duyarlılık', 'Uyum kapasitesi'];
const CLS = [['çok düşük', '#D9F190'], ['düşük', '#FBEA6D'], ['orta', '#FFCD8E'], ['yüksek', '#FE936C'], ['çok yüksek', '#FF4200']];
const f1 = (x, d = 1) => x.toLocaleString(LANG == 'tr' ? 'tr-TR' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const norm = o => { const v = Object.values(o), a = Math.min(...v), b = Math.max(...v); return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, b > a ? (x - a) / (b - a) : 0])) };
// Risk = tehlike + maruziyet × etkilenebilirlik (YİDEP Tamamlayıcı Doküman 1) / hazard + exposure × vulnerability
const risk = h => {
  const e = norm(Object.fromEntries(Object.keys(DS).map(k => [k, DS[k][1][h][2] - DS[k][1][h][3]])));
  return norm(Object.fromEntries(Object.keys(DS).map(k => [k, DS[k][1][h][0] + DS[k][1][h][1] * e[k]])));
};
const cls = r => Math.min(4, Math.max(0, Math.ceil(Math.round(r * 100) / 20) - 1));

const ORG = {
  mgm: 'Meteoroloji (MGM)', bb: 'Büyükşehir belediyesi', vali: 'Vali',
  dsi: 'Devlet Su İşleri (DSİ)', idb: 'İklim Değişikliği Başkanlığı', saglik: 'İl sağlık müdürlüğü',
};
// Soru: [metin, seçenekler (ilki doğru), açıklama, dayanak] / Question: [text, options (first is correct), reason, basis]
const TABLE = [
  ['mgm', 'Son 30 yılın sıcaklık ve yağış ölçümleri gerekiyor.', 'Ölçümü meteoroloji yapar. Risk hesabı bu veriyle başlar.', 'Yönetmelik m.10 ve 14'],
  ['bb', 'Birinin ilçelerle birlikte taslağı yazması gerekiyor.', 'Büyükşehirlerde taslağı büyükşehir belediyesi, ilçeler ve öteki kurumlarla birlikte hazırlar.', 'Yönetmelik m.7 ve 12'],
  ['vali', 'İki kurum aynı işi birbirinden bekliyor. İl içindeki koordinasyonu kim sağlar?', 'Vali kurumlar arasında koordinasyonu sağlar ve il kuruluna başkanlık eder.', 'Yönetmelik m.11'],
  ['idb', 'Bütün illerin aynı yöntemle çalışması için teknik kılavuzu kim hazırlar?', 'Bakanlığa bağlı İklim Değişikliği Başkanlığı kılavuzu ve E-YİDEP sistemini hazırlar.', 'Yönetmelik m.9'],
  ['dsi', 'Merkez’den geçen büyük derenin yatağı iyileştirilecek. Belediyenin yanında hangi kurum olmalı?', 'Ulusal uyum planı dere yatakları için sorumlu kurumlar arasında DSİ’yi sayar.', 'Uyum planı 2026-2035, KNT4'],
  ['saglik', 'Sıcak günlerde hangi mahallede daha çok kişi hastalanıyor? Bu veri kimde?', 'Sağlık verisi sağlık kurumlarındadır. İlgili mevzuata uygun, kişisi belli olmayan özetle paylaşılır.', 'Yönetmelik m.10 ve 14/2'],
];
const GOAL = [
  ['Yıldızova bugün 6 milyon ton salıyor. 2035 tahmini 8 milyon ton. Plan “2035 tahminine göre %20 azaltım” diyor. 2035’te kaç milyon ton olur?', ['6,4', '4,8', '1,6'].map(x => LANG == 'tr' ? x : x.replace(',', '.')), '8 × 0,80 = 6,4. Bugünkü 6’dan fazladır. Hedefi böyle yazarsan bunu halka açıkça söyle.', 'Teknik Kılavuz, s.46'],
  ['Hangi cümleyi plana hedef olarak yazarsın?', ['İl salımını 2035’te 2025 envanterine göre %10 azaltmak', 'Türkiye’nin en yeşil ve en çevreci ili haline gelmek', 'Herkesi daha az enerji kullanmaya güçlü biçimde çağırmak'], 'Ne, ne kadar, neye göre ve ne zaman belli. Ötekiler ölçülemez.', 'Teknik Kılavuz, s.46-48'],
  ['Liman’a ağaç ve gölge yapacaksın. Bu işi hangi ulusal belgeye bağlarsın?', ['Uyum planı 2026-2035', 'Azaltım planı 2026-2035', 'Türkiye Bütçe Kanunu'], 'Gölge sıcağın zararını azaltır, yani uyumdur. Uyum planındaki KNT12 eylemi ağaç ve gölge alanlarını artırmayı söyler.', 'Uyum planı 2026-2035, KNT12'],
  ['Belediye binalarının ısınma giderini ve salımını düşüreceksin. Hangi ulusal belgeye bakarsın?', ['Azaltım planı 2026-2035', 'Uyum planı 2026-2035', 'İl afet müdahale planı'], 'Salımı düşürmek azaltımdır. Azaltım planında binalar ayrı bir sektördür. Yalıtım evi yazın da serin tuttuğu için uyuma da yardım eder.', 'Azaltım planı 2026-2035'],
];
const BUD = 120, CAP = 3;
// Eylemler: c milyon TL, h hangi risk, p koruma puanı, m azaltım, bad kurulun geri çevirme nedeni, w [doğru ortaklık, yanlış, yanlış], y neden
// Actions: c million TL, h hazard, p protection points, m mitigation, bad reason the board rejects it, w [right partners, wrong, wrong], y reason
const ACT = {
  golge: { n: 'Liman’da gölgeli yol', d: 'Okul, durak ve sağlık merkezi arasına ağaç ve gölgelik.', c: 30, h: 'heat', p: 2, w: ['Sorumlu: belediyeler. Birlikte: orman ve şehircilik müdürlükleri', 'Sorumlu: orman müdürlüğü. Birlikte: belediyeler ve meteoroloji', 'Sorumlu: belediyeler. Birlikte: DSİ ve tarım müdürlüğü'], y: 'Ağaç ve gölge işinde ulusal plan belediyeleri sorumlu, orman ve şehircilik kurumlarını ilgili sayar (KNT12).' },
  serin: { n: 'Serin merkez ve ev ziyareti', d: 'Sıcak günde açık serin salon, yalnız yaşayan yaşlılara ziyaret.', c: 10, h: 'heat', p: 1, w: ['Sorumlu: ilçe belediyesi. Birlikte: sağlık ve sosyal hizmetler', 'Sorumlu: meteoroloji. Birlikte: ilçe belediyesi ve sağlık', 'Sorumlu: ilçe belediyesi. Birlikte: DSİ ve orman müdürlüğü'], y: 'Salon belediyenin, sağlık uyarısı ve ziyaret listesi sağlık ve sosyal hizmet kurumlarının işidir. Uyarıyı meteoroloji başlatır.' },
  klima: { n: 'Her eve ücretsiz klima', d: 'Liman’daki bütün evlere cihaz dağıt.', c: 45, h: 'heat', p: 0, bad: 'Ücretsiz klima: Herkese dağıtılınca elektrik tüketimi artar, cihazlar sokağa sıcak hava verir. Kurul bunu yanlış uyum saydı.' },
  dere: { n: 'Merkez’de dere yatağını aç', d: 'Kapalı dereyi aç, kıyısını yeşil ve boş bırak.', c: 40, h: 'rain', p: 2, w: ['Sorumlu: DSİ ve belediyeler. Birlikte: su idaresi', 'Sorumlu: su idaresi. Birlikte: orman ve sağlık müdürlükleri', 'Sorumlu: ilçe belediyesi. Birlikte: tarım müdürlüğü'], y: 'Ulusal uyum planı bu eylemde DSİ ile belediyeleri birlikte sorumlu, su idarelerini ilgili sayar (KNT4).' },
  gecirgen: { n: 'Yağmur bahçesi ve geçirimli zemin', d: 'Otopark ve meydanlarda su toprağa insin.', c: 20, h: 'rain', p: 1, w: ['Sorumlu: belediyeler. Birlikte: su idaresi ve bakanlık', 'Sorumlu: tarım müdürlüğü. Birlikte: belediyeler ve su idaresi', 'Sorumlu: belediyeler. Birlikte: sağlık müdürlüğü ve AFAD'], y: 'Meydan belediyenin, yağmur suyu hattı su idaresinindir. Ulusal plan yağmur bahçesinde belediyeleri sorumlu sayar (KNT15). Yağmur suyu hattını güçlendirmede sorumlu bakanlıktır (KNT6).' },
  beton: { n: 'Dereyi beton kanala al', d: 'Merkez’de üstünü kapat, otopark yap.', c: 35, h: 'rain', p: 0, bad: 'Beton kanal: Su hızlanır ve aşağı mahalleyi basabilir. Ulusal uyum planı ise kapalı derelerin açılmasını ister (KNT4).' },
  kayip: { n: 'Şebekede su kaybını azalt', d: 'Ova’da sızıntıyı bul, eski boruyu yenile.', c: 25, h: 'dry', p: 2, w: ['Sorumlu: su idaresi. Birlikte: büyükşehir ve ilçe belediyeleri', 'Sorumlu: DSİ. Birlikte: su idaresi ve tarım müdürlüğü', 'Sorumlu: su idaresi. Birlikte: orman ve sağlık müdürlükleri'], y: 'Şebekeyi su idaresi işletir. Kazıyı belediyelerle planlar, yoksa aynı yol iki kez açılır. Uzun Dönemli İklim Stratejisi belediyelerde su kaybını 2033’e dek %25’e indirmeyi hedefler.' },
  damla: { n: 'Çiftçiyle damla sulama', d: 'Ova’da daha az suyla sulama ve ürün seçimi eğitimi.', c: 20, h: 'dry', p: 1, w: ['Sorumlu: tarım müdürlüğü. Birlikte: DSİ, çiftçiler ve belediye', 'Sorumlu: büyükşehir. Birlikte: tarım müdürlüğü ve sağlık müdürlüğü', 'Sorumlu: tarım müdürlüğü. Birlikte: orman müdürlüğü ve meteoroloji'], y: 'Tarlada kararı çiftçi verir. Tarım müdürlüğü yol gösterir, DSİ suyu yönetir, belediye kırsal hizmetle destekler.' },
  kuyu: { n: 'Yeni derin kuyular', d: 'Ova’da yeraltından daha çok su çek.', c: 15, h: 'dry', p: 0, bad: 'Derin kuyu: Yeraltı suyu dolduğundan hızlı boşalırsa sonraki kuraklık daha ağır olur. Kurul bunu yanlış uyum saydı.' },
  bina: { n: 'Belediye binalarında yalıtım', d: 'Yalıtım ve LED aydınlatma. Gider ve salım düşer.', c: 25, m: 2, w: ['Sorumlu: yapı birimi. Birlikte: enerji ve mali birimler', 'Sorumlu: çevre birimi. Birlikte: park birimi ve zabıta', 'Sorumlu: yapı birimi. Birlikte: park birimi ve zabıta'], y: 'Bütüncül çalışma belediyenin içinde de gerekir. Teknik birim işi, mali birim parayı planlar.' },
  atik: { n: 'Organik atığı ayrı topla', d: 'Pazar ve park atığından kompost yap.', c: 15, m: 1, w: ['Sorumlu: belediyeler. Birlikte: çevre ve tarım müdürlükleri', 'Sorumlu: tarım müdürlüğü. Birlikte: belediyeler ve DSİ', 'Sorumlu: belediyeler. Birlikte: DSİ ve sağlık müdürlüğü'], y: 'Azaltım planı bu işte belediyeleri sorumlu, çevre, tarım ve sanayi bakanlıklarını ilgili sayar (A-S.2.3). Kompostu tarlada kullanacak olan çiftçidir.' },
  otobus: { n: 'Elektrikli otobüs', d: 'Üç hatta eski otobüsleri değiştir.', c: 45, m: 3, w: ['Sorumlu: büyükşehir. Birlikte: elektrik dağıtım şirketi ve ilçeler', 'Sorumlu: elektrik dağıtım şirketi. Birlikte: büyükşehir ve ilçeler', 'Sorumlu: büyükşehir. Birlikte: tarım müdürlüğü ve DSİ'], y: 'Azaltım planı elektrikli otobüste belediyeleri sorumlu sayar (U-S.3.4). Şarj için elektrik bağlantısı, durak için ilçeyle uyum gerekir.' },
};
const BOARD = [
  ['Kurulun 45 üyesi var. Planı karara bağlamak için 28 üye evet dedi. Karar çıktı mı?', ['Hayır, en az 30 oy gerekir', 'Evet, yarıdan fazlası evet dedi', 'Evet, valinin oyu iki sayılır'], 'Üye tam sayısının üçte ikisi gerekir: 45 × 2 / 3 = 30. Gelmeyen üyeler de hesaba katılır.', 'Yönetmelik m.10/7'],
  ['İki üye kararsız: “Kuraklık verisi bizde ama kimse istemedi.” Ne yaparsın?', ['Çalışma grubunda birlikte bakar, veriyi plana eklerim', 'Veriyi beklemeden planı bu haliyle oylatırım', 'Onların eylemini plandan çıkarıp yoluma giderim'], 'Kurumlar istenen veriyi paylaşır ve kurul altında çalışma grubu kurulabilir. Veri gelince iki üye de evet dedi, oy 30’u geçti.', 'Yönetmelik m.10/5 ve 14/2'],
];
const LAST = [['2032 geldi. Kurul soruyor: “Liman’daki iş yaşlıları gerçekten korudu mu?” Hangi göstergeye bakarsın?', ['Sıcak günlerde hastaneye başvuran yaşlı sayısı', 'Plan için harcanan toplam milyon TL', 'Projeyi anlatan afişlerin sayısı'], 'Bu bir sonuç göstergesidir. Harcanan para ve afiş, ne yapıldığını gösterir ama kimin korunduğunu göstermez. O yazın ne kadar sıcak geçtiğini de hesaba kat.', 'Teknik Kılavuz, s.60-61']];

const STEP = ['Risk', 'Kurumlar', 'Hedef', 'Eylem sepeti', 'Ortaklar', 'Kurul', '2028-2032'];
const YR = { heat: 2029, rain: 2030, dry: 2031 };
let st;
const fresh = () => ({ s: 0, i: 0, o: null, tried: [], done: 0, ok: [0, 0, 0, 0, 0, 0, 0], n: [0, 0, 0, 0, 0, 0, 0], b: [], ret: 0, ev: 0 });
const cost = () => st.b.reduce((t, k) => t + ACT[k].c, 0);
const cover = h => Math.min(CAP, st.b.reduce((t, k) => t + (ACT[k].h == h ? ACT[k].p : 0), 0));
const mit = () => st.b.reduce((t, k) => t + (ACT[k].m || 0), 0);
const good = () => Object.keys(ACT).filter(k => st.b.includes(k));

// Aşamanın soruları tek biçimde: {q, a, y, src, html} / all questions share one shape
function list() {
  if (st.s == 0) return Object.keys(HZ).map(h => ({ h, q: `Hangi ilçenin riski en yüksek? ${HZ[h][0]}`, a: [HZ[h][1], ...Object.keys(DS).filter(k => k != HZ[h][1])].map(k => DS[k][0]), y: HZ[h][2], src: 'Tamamlayıcı Doküman 1', html: table(h), fix: Object.keys(DS).map(k => [HZ[h][1], ...Object.keys(DS).filter(x => x != HZ[h][1])].indexOf(k)) }));
  if (st.s == 1) return TABLE.map(t => { const a = [t[0], ...Object.keys(ORG).filter(k => k != t[0])]; return { q: t[1], a: a.map(k => ORG[k]), y: t[2], src: t[3], fix: Object.keys(ORG).map(k => a.indexOf(k)) } });
  if (st.s == 4) return good().map(k => ({ q: `${ACT[k].n}. Bu işi kim, kiminle yapmalı?`, a: ACT[k].w, y: ACT[k].y, src: 'Eylem kartı: sorumlu ve iş birliği kurumları' }));
  return (st.s == 2 ? GOAL : st.s == 5 ? BOARD : LAST).map(t => ({ q: t[0], a: t[1], y: t[2], src: t[3] }));
}
const table = h => `<div class="tw" tabindex="0"><table><thead><tr><th>İlçe</th>${PARTS.map(p => `<th>${p}</th>`).join('')}</tr></thead><tbody>${Object.keys(DS).map(k => `<tr><th scope="row">${DS[k][0]}</th>${DS[k][1][h].map(x => `<td><i style="width:${x * 60}px"></i>${f1(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="cite">İpucu: Risk = tehlike + (maruziyet × etkilenebilirlik). Etkilenebilirlik, duyarlılık eksi uyum kapasitesidir.</p>`;

function map(col = {}, tag = {}) {
  const P = { yayla: ['M20 20H380V96Q300 120 200 100T20 118z', 200, 62], merkez: ['M20 118Q110 80 200 100V214H20z', 108, 158], ova: ['M200 100Q300 120 380 96V214H200z', 292, 158], liman: ['M20 214H380V262Q300 280 200 268T20 276z', 200, 237] };
  $('#map').innerHTML = `<svg viewBox="0 0 400 320" role="img" aria-label="Yıldızova haritası: ${Object.keys(DS).map(k => DS[k][0] + (tag[k] ? ' ' + tag[k] : '')).join(', ')}"><rect width="400" height="320" fill="#7DB6DE"/>${Object.keys(P).map(k => `<path d="${P[k][0]}" fill="${col[k] || '#E4ECF5'}" stroke="#10233F" stroke-width="2"/><text x="${P[k][1]}" y="${P[k][2]}" text-anchor="middle" font-size="19" font-weight="800" fill="#10233F">${DS[k][0]}</text>${tag[k] ? `<text x="${P[k][1]}" y="${P[k][2] + 20}" text-anchor="middle" font-size="15" font-weight="700" fill="#10233F">${tag[k]}</text>` : ''}`).join('')}<path d="M36 112Q24 160 40 214T36 274" fill="none" stroke="#1446A0" stroke-width="5"/><path d="M40 300q12-8 24 0t24 0M300 298q12-8 24 0t24 0" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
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
  c.innerHTML = `<p class="cite">${STEP[st.s]}, ${st.i + 1}/${L.length}. İlk denemede doğru: ${st.ok[st.s]}</p><h2>${q.q}</h2>${q.html || ''}<div class="opts"></div><div id="fb"></div>`;
  for (const i of st.o) {
    const b = el(`<button type="button" class="alt" data-a="${i}">${q.a[i]}</button>`);
    b.onclick = () => {
      if (st.done) return;
      if (i) { if (!st.tried.includes(i)) st.tried.push(i); b.disabled = true; $('#fb').innerHTML = `<p><b class="bad">Olmadı.</b> ${st.s == 0 ? 'Dört sütuna birlikte bak, yalnızca tehlikeye değil.' : 'Bir daha düşün: Bu işin verisi, yetkisi ya da sorusu kime uyuyor?'}</p>`; const n = c.querySelector('.opts button:not(:disabled)'); if (n) n.focus() }
      else { if (!st.tried.length) st.ok[st.s]++; st.done = 1; ask(); focusOn('#fb') }
    };
    if (st.tried.includes(i)) b.disabled = true;
    if (st.done) { b.disabled = true; if (!i) b.classList.add('yes') }
    c.querySelector('.opts').append(b);
  }
  if (st.done) {
    const nx = el(`<button type="button" id="nx">${st.i + 1 < L.length ? 'Sonraki' : st.s == 6 ? 'Sonucu gör' : 'Sonraki adım' + ': ' + STEP[st.s + 1]}</button>`);
    $('#fb').innerHTML = `<p><b class="good">Doğru. ${q.a[0]}.</b> ${q.y}</p><p class="cite">${q.src}</p>`; $('#fb').append(nx);
    nx.onclick = () => { st.o = null; st.tried = []; st.done = 0; if (++st.i >= L.length) { st.i = 0; st.s++ } render(1) };
  }
}
function basket() {
  sumMap();
  const c = $('#card'), left = () => BUD - cost();
  c.innerHTML = `<h2>Eylem sepetini kur</h2><p>Bütçe 120 milyon TL. Her üç riske karşı en az bir eylem ve en az bir azaltım eylemi koy. Bütçeyi aşma. Bazı eylemler çözüm gibi görünür ama riski büyütür.</p><p class="stat"><span>Kalan <b id="left"></b> milyon TL</span></p><div class="acts"></div><div id="fb"></div><div class="row"><button type="button" class="red" id="go">Taslağı kurula gönder</button></div>`;
  const up = () => { $('#left').textContent = left(); $('#left').className = left() < 0 ? 'bad' : ''; sumMap() };
  for (const k in ACT) {
    const a = ACT[k], l = el(`<label class="act"><input type="checkbox" data-k="${k}"${st.b.includes(k) ? ' checked' : ''}><span><b>${a.n}</b><small>${a.d}</small><em>${a.c} milyon TL. ${a.h ? HZ[a.h][0] : 'Azaltım'}</em></span></label>`);
    l.firstChild.onchange = e => { st.b = e.target.checked ? [...st.b, k] : st.b.filter(x => x != k); up() };
    c.querySelector('.acts').append(l);
  }
  up();
  $('#go').onclick = () => {
    const E = [];
    if (left() < 0) E.push(`Bütçe aşıldı. Fazlası: ${-left()} milyon TL.`);
    for (const k of st.b) if (ACT[k].bad) E.push(ACT[k].bad);
    for (const h in HZ) if (!cover(h)) E.push(`${HZ[h][0]}: En riskli ilçe için işe yarayan eylem yok (${DS[HZ[h][1]][0]}).`);
    if (!mit()) E.push('Azaltım eylemi yok. Plan hem uyumu hem azaltımı içermelidir (Yönetmelik m.6).');
    if (E.length) { st.ret++; $('#fb').innerHTML = `<h3 class="bad">Kurul taslağı düzeltme için geri gönderdi</h3><ul>${E.map(x => `<li>${x}</li>`).join('')}</ul><p>Gerçekte de kurul süreyi 31 Aralık’a kadar uzatıp düzeltme isteyebilir (Yönetmelik m.7).</p>`; return focusOn('#fb h3') }
    st.s++; st.i = 0; st.o = null; render(1);
  };
}
const EV = {
  heat: ['Liman’da gölge ve sağlık ekibi yok denecek kadar az. Çok sayıda yaşlı hastalandı.', 'Serin merkez işe yaradı ama yollar hâlâ gölgesiz.', 'Gölgeli yol çok kullanıldı. Evden çıkamayan yaşlılara ise ulaşılamadı.', 'Uyarı bir gün önce geldi, serin merkez açıldı, yollar gölgeliydi. Hasta sayısı çok az.'],
  rain: ['Merkez’i su bastı.', 'Yağmur bahçeleri suyun bir bölümünü tuttu ama dere taştı.', 'Açılan dere suyu taşıdı. Meydanda birkaç dükkânı su bastı.', 'Su toprağa indi, dere taşmadı. Yollar bir saatte açıldı.'],
  dry: ['Ova’da su kesildi.', 'Tarlalar dayandı ama evlerde su kesintisi yapıldı.', 'Evlere su yetti. Eski usul sulanan tarlalarda ürün azaldı.', 'Hem evlere hem tarlalara su yetti.'],
};
function events() {
  sumMap();
  const k = ['heat', 'rain', 'dry'][st.ev], c = $('#card'), last = st.ev == 3, p = last ? 0 : cover(k);
  c.innerHTML = last ? `<p class="cite">2032</p><h2>Salım ne oldu?</h2><p>${mit() >= 3 ? 'Azaltım eylemlerin güçlüydü. Belediyenin yakıt ve elektrik gideri belirgin biçimde düştü.' : (mit() < 2 ? 'Çöp sahasına daha az organik atık gidiyor, metan azaldı.' : 'Belediye binaları daha az enerji harcıyor.') + ' Ulaşım ve sanayi salımı için bakanlıklar ve şirketlerle daha çok iş var.'}</p><p>Belediye ilin bütün salımını tek başına düşüremez. Bu yüzden azaltım hedefi de ortak hedeftir.</p>`
    : `<p class="cite">${YR[k]}</p><h2>${HZ[k][0]}: ${DS[HZ[k][1]][0]}</h2><p><b>Koruma ${p}/${CAP}.</b> ${EV[k][p]}</p><p class="cite">${p < CAP ? 'Bütçe her riske tam koruma vermeye yetmez. Neyi önce yaptığını gerekçesiyle savun.' : 'Bu riske tam koruma ayırdın. Karşılığında başka bir riske daha az para kaldı.'}</p>`;
  const b = el(`<button type="button" id="nx">${last ? 'Son soru' : 'Sonraki yıl'}</button>`); b.onclick = () => { st.ev++; render(1) }; c.append(b);
}
function end() {
  sumMap();
  const g = [0, 1, 2, 4, 5, 6], a = g.reduce((t, i) => t + st.ok[i], 0), n = g.reduce((t, i) => t + st.n[i], 0), low = g.reduce((x, i) => st.ok[i] / st.n[i] < st.ok[x] / st.n[x] ? i : x, 0), pr = ['heat', 'rain', 'dry'].map(h => `${HZ[h][0]} ${cover(h)}/${CAP}`), all = ['heat', 'rain', 'dry'].reduce((t, h) => t + cover(h), 0);
  const tip = { 0: 'Risk tablolarına yeniden bak. En yüksek tehlike her zaman en yüksek risk demek değildir.', 1: 'Hangi kurum ne getirir? “Bir masada bütün kurumlar” bölümünü oku.', 2: 'Hedefte “neye göre?” sorusuna dön.', 4: 'Her eylemde yetki, veri ve para kimde diye sor.', 5: 'Kurulun oy kuralını yeniden oku.', 6: 'Çıktı, sonuç ve etki göstergelerini karşılaştır.' };
  const R = g.map(i => `${STEP[i]}: ${st.ok[i]}/${st.n[i]}`);
  const c = $('#card');
  c.innerHTML = `<h2>Yıldızova’nın planı tamam</h2><p class="stat"><span>İlk denemede doğru <b id="sc">${a}/${n}</b></span><span>Koruma <b>${all}/9</b></span></p><ul>${R.map(x => `<li>${x}</li>`).join('')}</ul><p>${pr.join(', ')}. Harcanan: ${cost()}/${BUD} milyon TL. Kurulun geri gönderme sayısı: ${st.ret}.</p><p><b>Şimdi ne yapmalı?</b> ${a == n ? 'Bütün soruları ilk denemede bildin. Başka bir sepetle oyna ve iki planı karşılaştır.' : tip[low]}</p><div class="row"><button type="button" id="ag">Yeniden oyna</button></div>`;
  $('#ag').onclick = () => { st = fresh(); render(1) };
  c.querySelector('.row').append(copyButton(() => `İklim Planı Masası. İlk denemede doğru: ${a}/${n}. ${R.join(', ')}. Koruma: ${pr.join(', ')}. Sepet: ${good().map(k => ACT[k].n).join(', ')}.`));
}
boot(4, d => { st = d.st || fresh(); render() }, () => ({ st }));
