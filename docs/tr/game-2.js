// © 2026 cyamanlar, MIT
const T = {
  bb: ['Büyükşehir', '#B71C2E', '<rect x="52" y="4" width="10" height="7" rx="2" fill="#2C7FB8"/><path d="M8 14L46 6v5L10 20z" fill="#C6D3E2"/>'],
  ilce: ['İlçe belediyesi', '#1446A0', '<path d="M6 10h40v8H6z" fill="#0D3176"/><circle cx="26" cy="24" r="5" fill="#fff" opacity=".7"/>'],
  su: ['Su idaresi', '#2C7FB8', '<path d="M26 9q8 10 8 15a8 8 0 01-16 0q0-5 8-15z" fill="#fff"/>'],
  merkez: ['Merkezi idare', '#44566F', '<rect x="50" y="4" width="7" height="7" fill="#B71C2E"/><rect x="57" y="4" width="7" height="7" fill="#2C7FB8"/><path d="M26 14l3 6 7 1-5 4 1 7-6-3-6 3 1-7-5-4 7-1z" fill="#fff"/>'],
};
const van = k => `<svg viewBox="0 0 90 50" aria-hidden="true"><path d="M4 12h44v28H4z" fill="${T[k][1]}"/><path d="M48 14h20l16 14v12H48z" fill="${T[k][1]}"/><path d="M54 18h12l10 10H54z" fill="#DDEBFA"/>${T[k][2]}<circle cx="22" cy="41" r="8" fill="#10233F"/><circle cx="68" cy="41" r="8" fill="#10233F"/><circle cx="22" cy="41" r="3" fill="#C6D3E2"/><circle cx="68" cy="41" r="3" fill="#C6D3E2"/></svg>`;
// [ekip, olay, açıklama, dayanak]
const E = [
  ['ilce', 'Mahalle parkında salıncak koptu.', 'Mahalle ölçeğindeki parklar ilçe belediyesinindir. Bölge parkları büyükşehrindir.', '5216 m.7'],
  ['ilce', 'Sokakta devrilen çöp konteyneri yolu kapattı.', 'Çöpü toplama ve aktarma istasyonuna taşıma ilçenin işidir.', '5216 m.7'],
  ['ilce', 'Yeni açılan kafe ruhsatsız çalışıyor.', 'Sıhhi işyerleri ile umuma açık yerlerin ruhsat ve denetimi ilçededir.', '5216 m.7'],
  ['bb', 'Bir apartmanda yangın çıktı.', 'Büyükşehirlerde itfaiye hizmeti büyükşehir belediyesinindir.', '5216 m.7'],
  ['bb', 'Belediye otobüsü arızalandı, yolcular bekliyor.', 'Toplu taşımayı büyükşehir yürütür ve koordine eder.', '5216 m.7'],
  ['bb', 'Aktarma istasyonunda çöp birikti, tesise gitmiyor.', 'Aktarma istasyonundan sonrası büyükşehrindir: geri kazanım ve bertaraf.', '5216 m.7'],
  ['bb', 'Taksi durağının yeri trafiği tıkıyor.', 'Durak ve güzergâh kararı büyükşehirdeki UKOME masasında alınır.', '5216 m.9'],
  ['su', 'Yağmur suyu gideri tıkandı, cadde göle döndü.', 'Yağış suyunun toplanıp uzaklaştırılması su idaresinin görevidir.', '2560 m.2'],
  ['su', 'Bir işyeri atıksuyunu şebekeye izinsiz bağladı.', 'Atıksu bağlantısını su idaresi denetler.', '2560 m.2'],
  ['merkez', 'Trafik kazası oldu, tutanak gerekiyor.', 'Trafik polisi merkezi idarededir. Belediye trafiği düzenler ama kaza tutanağı tutmaz.', '2918 m.5'],
  ['merkez', 'Orman yangını başladı.', 'Orman yangınıyla mücadelede asıl kurum Orman Genel Müdürlüğü’dür. Belediye itfaiyesi destek verir.', '6831 m.69'],
  ['merkez', 'Deprem sonrası çadır alanı koordinasyonu isteniyor.', 'İlde afet koordinasyonu valiliktedir, il AFAD müdürlüğü valiye bağlı çalışır. Belediyeler destek verir.', '7269 m.4 ve 6'],
];
const P = [[14, 42], [31, 42], [52, 40], [68, 40], [88, 50], [15, 68], [38, 66], [60, 66], [84, 70], [28, 88], [56, 88], [80, 88]];
const ON = { meclis: 'Meclis', encumen: 'Encümen', baskan: 'Başkan' };
// [doğru yanıt, soru, açıklama, dayanak, seçenekler (yoksa üç organ)]
const O = [
  ['meclis', 'İlçe, 60 milyon TL iç borç almak istiyor. Kararı kim verir?', 'Borçlanmaya meclis karar verir.', '5393 m.18'],
  ['encumen', 'Yol genişletmek için bir arsanın kamulaştırılmasına kim karar verir?', 'Kamulaştırma kararını encümen alır.', '5393 m.34'],
  ['baskan', 'Belediyeyi mahkemede kim temsil eder?', 'Belediyeyi davada ve resmi törende başkan temsil eder.', '5393 m.38'],
  ['meclis', 'Yeşil alan için imar planı değişecek. Kim kabul eder?', 'İmar planını görüşüp onaylamak meclisin görevidir.', '5393 m.18'],
  ['encumen', 'Kanunda yazılı bir idari cezayı kim verir?', 'Kanunlarda öngörülen cezaları encümen verir.', '5393 m.34'],
  ['meclis', 'Beş yıllık stratejik planı kim kabul eder?', 'Stratejik planı başkan hazırlatır, meclis kabul eder.', '5393 m.18 ve 41'],
  ['b', 'İlçe belediye başkanı, hukuka aykırı gördüğü kararı kaç gün içinde meclise geri gönderebilir?', 'İlçede süre 5 gündür. Büyükşehirde 7 gündür (5216 m.14).', '5393 m.23', { a: '3 gün', b: '5 gün', c: '30 gün' }],
  ['a', 'Meclis geri gönderilen kararda ısrar etmek istiyor. Kaç oy gerekir?', 'Üye tam sayısının salt çoğunluğu gerekir. O gün salonda olanların çoğunluğu yetmez.', '5393 m.23', { a: 'Üye tam sayısının salt çoğunluğu', b: 'Toplantıya katılanların çoğunluğu', c: 'Oybirliği' }],
  ['c', 'Kesinleşen karar valiye ya da kaymakama en geç kaç günde gönderilir?', 'En geç 7 gün içinde gönderilir. Gönderilmeyen karar yürürlüğe girmez.', '5393 m.23', { a: '2 gün', b: '3 ay', c: '7 gün' }],
  ['b', 'İlçe meclisinin imar kararını büyükşehir meclisi üç ay içinde görüşmedi. Ne olur?', 'Üç ay içinde görüşülmeyen imar kararı onaylanmış sayılır.', '5216 m.14', { a: 'Karar düşer', b: 'Onaylanmış sayılır', c: 'Vali karar verir' }],
];

let st, sel = -1, busy = 0, last = 0;
function start(d) {
  for (const k in T) {
    const b = el(`<button class="team" data-k="${k}" style="--c:${T[k][1]}">${van(k)}<span>${T[k][0]}</span></button>`);
    b.onclick = () => send(k); $('#teams').append(b);
  }
  $('#calmB').onclick = () => go(0); $('#liveB').onclick = () => go(1);
  if (d.st) { st = d.st; resume() }
  requestAnimationFrame(tick);
}
const save = () => ({ st: st && { ...st, on: st.on.map(({ q, p, t }) => ({ q, p, t })) } });

function go(live) {
  st = { live, ph: 1, q: shuf(E.map((_, i) => i)), pos: shuf(P), i: 0, on: [], pulse: 70, ok: 0, done: 0, miss: [], o: 0, ook: 0, omiss: [], oa: null };
  const mine = st; sel = -1; busy = 0; resume(); spawn(); focusOn('#call');
  if (live) setTimeout(() => st == mine && st.ph == 1 && spawn(), calm ? 0 : 5000);
}
function resume() {
  $('#intro').hidden = true; $('#end').hidden = true; $('#play').hidden = st.ph != 1; $('#r2').hidden = st.ph != 2;
  document.querySelectorAll('.pin,.car').forEach(x => x.remove()); st.on.forEach(mk);
  if (st.ph == 1) { hud(); $('#log').innerHTML = '<span class="mut">Ekip gönderince dayanağını burada görürsün.</span>'; if (st.on.length) pick(0); else if (st.done >= 12) shiftOver() }
  if (st.ph == 2) r2(); if (st.ph == 3) end();
}
function mk(a) {
  const p = el(`<button class="pin" aria-label="Çağrı: ${E[a.q][1]}"><b>!</b></button>`);
  p.style.left = a.p[0] + '%'; p.style.top = a.p[1] + '%'; p.onclick = () => pick(st.on.indexOf(a)); a.pin = p; $('#map').append(p);
}
function spawn() {
  if (st.i >= 12 || st.on.length >= (st.live ? 2 : 1)) return;
  const a = { q: st.q[st.i], p: st.pos[st.i], t: 1 }; st.i++; st.on.push(a); mk(a); if (sel < 0) pick(st.on.length - 1); hud();
}
function pick(i) {
  sel = i; st.on.forEach((a, j) => a.pin?.classList.toggle('sel', j == i)); const a = st.on[i];
  $('#call').innerHTML = a ? `<span class="mut">Çağrı</span><div class="cardbig" style="margin:0">“${E[a.q][1]}”</div>` : '<span class="mut">Hat sessiz. Yeni çağrı bekleniyor.</span>';
}
function hud() { $('#n').textContent = st.done; st.pulse = Math.max(0, Math.min(100, st.pulse)); $('#pb').style.width = st.pulse + '%'; $('#pt').textContent = 'Kentin nabzı ' + st.pulse }
function send(k) {
  if (busy || sel < 0 || !st.on[sel]) return;
  const a = st.on[sel], i = Object.keys(T).indexOf(k), c = el(`<div class="car">${van(k)}</div>`); busy = 1;
  c.style.left = 12 + i * 25 + '%'; c.style.top = '104%'; $('#map').append(c); c.offsetWidth; c.style.left = a.p[0] + '%'; c.style.top = a.p[1] + '%';
  setTimeout(() => {
    busy = 0; c.style.opacity = 0; setTimeout(() => c.remove(), 350); if (!st.on.includes(a)) return;
    const e = E[a.q], ok = k == e[0];
    close(a, ok, ok ? '<b class="good">Doğru ekip.</b> ' : `<b class="bad">Yanlış ekip.</b> Doğrusu: <b>${T[e[0]][0]}</b>. `);
  }, calm ? 60 : 950);
}
// Nabız sıfırlansa bile oyun sürer. En çok zorlanan öğrenci de 12 olayı görür.
// The game goes on even at pulse 0, so students who struggle most still see all 12 events.
function close(a, ok, msg) {
  const e = E[a.q]; a.pin.remove(); st.on.splice(st.on.indexOf(a), 1); st.done++; st.pulse += ok ? 6 : -12;
  if (ok) st.ok++; else st.miss.push(a.q); sel = -1; hud();
  $('#log').innerHTML = msg + e[2] + ` <span class="cite">(${e[3]})</span>` + (st.pulse <= 0 ? '<br>Nabız sıfırda ama vardiya sürüyor. Doğru ekip nabzı yükseltir.' : '');
  if (st.done >= 12) return shiftOver();
  spawn(); if (sel < 0) pick(st.on.length ? 0 : -1);
}
function shiftOver() {
  st.on = []; sel = -1;
  $('#call').innerHTML = `<div class="cardbig">Vardiya bitti. Doğru ekip: ${st.ok}/12.</div><button id="to2">İkinci tur: Kim karar verir?</button>`;
  $('#to2').onclick = () => { st.ph = 2; resume(); focusOn('#r2q') };
}
function tick(t) {
  const dt = Math.min(.1, (t - last) / 1000); last = t;
  if (st && st.ph == 1 && st.live && !document.hidden) for (const a of [...st.on]) {
    if (busy && st.on[sel] == a) continue;
    a.t -= dt / 25; a.pin?.style.setProperty('--t', Math.max(0, a.t * 100) + '%');
    if (a.t <= 0) close(a, false, `<b class="bad">Süre doldu.</b> Gitmesi gereken: <b>${T[E[a.q][0]][0]}</b>. `);
  }
  requestAnimationFrame(tick);
}
const inner = o => person(o).replace(/<\/?svg[^>]*>/g, '');
const ppl = {
  meclis: () => `<svg viewBox="0 0 170 150" aria-hidden="true"><g transform="translate(0,20) scale(.8)">${inner({ c: '#C44E6A', h: '#6B3F1D' })}</g><g transform="translate(106,20) scale(.8)">${inner({ c: '#3E8E7E' })}</g><g transform="translate(48,4) scale(.92)">${inner({ c: '#1446A0', h: '#444' })}</g><rect x="0" y="104" width="170" height="46" rx="6" fill="#8A4B2A"/></svg>`,
  encumen: () => `<svg viewBox="0 0 130 150" aria-hidden="true"><g transform="translate(-4,8) scale(.9)">${inner({ c: '#44566F', h: '#999' })}</g><g transform="translate(60,8) scale(.9)">${inner({ c: '#7A4E9E' })}</g><rect x="0" y="108" width="130" height="12" rx="4" fill="#B71C2E"/><path d="M12 120h8v30h-8zM110 120h8v30h-8z" fill="#B71C2E"/></svg>`,
  baskan: () => person({ c: '#10233F', p: '#26364F', h: '#59432F', x: '<path d="M37 56h6l3 22-6 7-6-7z" fill="#B71C2E"/><path d="M20 58l36 50 8-6-36-50z" fill="#E9C22B"/>' }),
};
function r2() {
  if (st.o >= O.length) { st.ph = 3; return resume() }
  const q = O[st.o], opts = q[4] || ON, s = $('#r2');
  s.innerHTML = `<span class="mut">İkinci tur, soru ${st.o + 1}/${O.length}. Doğru: ${st.ook}</span><div class="cardbig" id="r2q">${q[1]}</div><div class="orgs ${q[4] ? 'txt' : ''}">${Object.keys(opts).map(k => `<button class="org" data-o="${k}">${q[4] ? '' : ppl[k]()}<span>${opts[k]}</span></button>`).join('')}</div><div id="of" aria-live="polite" style="min-height:110px;margin-top:14px"></div>`;
  const ans = k => {
    s.querySelectorAll('.org').forEach(b => { b.onclick = null; if (b.dataset.o == q[0]) b.classList.add('y'); else if (b.dataset.o == k) b.classList.add('x') });
    $('#of').innerHTML = `<p>${k == q[0] ? '<b class="good">Doğru.</b>' : `<b class="bad">Olmadı.</b> Doğrusu: <b>${opts[q[0]]}</b>.`} ${q[2]} <span class="cite">(${q[3]})</span></p><button id="on">${st.o == O.length - 1 ? 'Sonucu gör' : 'Sıradaki soru'}</button>`;
    $('#on').onclick = () => { st.o++; st.oa = null; r2(); focusOn(st.ph == 2 ? '#r2q' : '#end h2') };
  };
  s.querySelectorAll('.org').forEach(b => b.onclick = () => { const k = b.dataset.o; st.oa = k; if (k == q[0]) st.ook++; else st.omiss.push(st.o); ans(k) });
  if (st.oa) ans(st.oa);
}
function end() {
  const e = $('#end'), t = st.ok + st.ook, max = 12 + O.length; e.hidden = false;
  const m = [...st.miss.map(i => `<li>${E[i][1]} <b>${T[E[i][0]][0]}</b> (${E[i][3]})</li>`), ...st.omiss.map(i => `<li>${O[i][1]} <b>${(O[i][4] || ON)[O[i][0]]}</b> (${O[i][3]})</li>`)];
  const sum = `Ekip: ${st.ok}/12. Organ, süre ve kural: ${st.ook}/${O.length}.`;
  e.innerHTML = `<h2>${t >= max * .88 ? 'Kentin en iyi operatörü' : t >= max * .66 ? 'Vardiyayı kurtardın' : 'Bir vardiya daha dene'}</h2><p>${sum} Kentin nabzı: ${st.pulse}.</p>${m.length ? `<p><b>Tekrar bakılacaklar</b></p><ul>${m.join('')}</ul>` : ''}<div class="row"><button id="a0">Sakin oyna</button><button id="a1" class="red">Canlı oyna</button></div>`;
  e.querySelector('.row').append(copyButton(() => `Çağrı Merkezi 153. ${sum}`));
  $('#a0').onclick = () => go(0); $('#a1').onclick = () => go(1);
}
boot(2, start, save);
