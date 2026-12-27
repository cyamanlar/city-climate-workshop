// © 2026 cyamanlar, MIT
const T = {
  bb: ['Metropolitan', '#B71C2E', '<rect x="52" y="4" width="10" height="7" rx="2" fill="#2C7FB8"/><path d="M8 14L46 6v5L10 20z" fill="#C6D3E2"/>'],
  ilce: ['District', '#1446A0', '<path d="M6 10h40v8H6z" fill="#0D3176"/><circle cx="26" cy="24" r="5" fill="#fff" opacity=".7"/>'],
  su: ['Water utility', '#2C7FB8', '<path d="M26 9q8 10 8 15a8 8 0 01-16 0q0-5 8-15z" fill="#fff"/>'],
  merkez: ['Central administration', '#44566F', '<rect x="50" y="4" width="7" height="7" fill="#B71C2E"/><rect x="57" y="4" width="7" height="7" fill="#2C7FB8"/><path d="M26 14l3 6 7 1-5 4 1 7-6-3-6 3 1-7-5-4 7-1z" fill="#fff"/>'],
};
const van = k => `<svg viewBox="0 0 90 50" aria-hidden="true"><path d="M4 12h44v28H4z" fill="${T[k][1]}"/><path d="M48 14h20l16 14v12H48z" fill="${T[k][1]}"/><path d="M54 18h12l10 10H54z" fill="#DDEBFA"/>${T[k][2]}<circle cx="22" cy="41" r="8" fill="#10233F"/><circle cx="68" cy="41" r="8" fill="#10233F"/><circle cx="22" cy="41" r="3" fill="#C6D3E2"/><circle cx="68" cy="41" r="3" fill="#C6D3E2"/></svg>`;
// [ekip, olay, açıklama, dayanak]
const E = [
  ['ilce', 'A swing has broken in the neighbourhood park.', 'Neighbourhood parks belong to the district. Regional parks are metropolitan.', 'Law 5216 Art. 7'],
  ['ilce', 'An overturned rubbish container is blocking the street.', 'Collecting rubbish and taking it to the transfer station is the district’s job.', 'Law 5216 Art. 7'],
  ['ilce', 'A new café is running without a licence.', 'Licences and inspection for ordinary businesses and public venues are with the district.', 'Law 5216 Art. 7'],
  ['bb', 'A block of flats is on fire.', 'In metropolitan areas the metropolitan municipality runs the fire service.', 'Law 5216 Art. 7'],
  ['bb', 'A municipal bus has broken down and passengers are waiting.', 'The metropolitan municipality runs and coordinates public transport.', 'Law 5216 Art. 7'],
  ['bb', 'Waste is piling up at the transfer station and not reaching the plant.', 'After the transfer station it is metropolitan work: recovery and disposal.', 'Law 5216 Art. 7'],
  ['bb', 'The location of a taxi rank is blocking traffic.', 'Decisions on stops and routes are taken at UKOME, the metropolitan transport coordination centre.', 'Law 5216 Art. 9'],
  ['su', 'A storm drain is blocked and the avenue has turned into a lake.', 'Collecting and removing rainwater is the water utility’s duty.', 'Law 2560 Art. 2'],
  ['su', 'A business has connected its wastewater to the network without permission.', 'The water utility inspects wastewater connections.', 'Law 2560 Art. 2'],
  ['merkez', 'There was a traffic accident and an official report is needed.', 'Traffic police belong to the central administration. A municipality organizes traffic but does not write accident reports.', 'Law 2918 Art. 5'],
  ['merkez', 'A forest fire has started.', 'The General Directorate of Forestry leads the fight against forest fires. The municipal fire service supports it.', 'Law 6831 Art. 69'],
  ['merkez', 'After an earthquake, someone must coordinate the tent area.', 'The governor coordinates disaster work in the province, with the provincial AFAD directorate. Municipalities support them.', 'Law 7269 Arts. 4 and 6'],
];
const P = [[14, 42], [31, 42], [52, 40], [68, 40], [88, 50], [15, 68], [38, 66], [60, 66], [84, 70], [28, 88], [56, 88], [80, 88]];
const ON = { meclis: 'Council', encumen: 'Executive committee', baskan: 'Mayor' };
// [doğru yanıt, soru, açıklama, dayanak, seçenekler (yoksa üç organ)]
const O = [
  ['meclis', 'A district wants to borrow 60 million TL. Who decides?', 'The council decides on borrowing.', 'Law 5393 Art. 18'],
  ['encumen', 'Who decides to expropriate a plot to widen a road?', 'The executive committee takes expropriation decisions.', 'Law 5393 Art. 34'],
  ['baskan', 'Who represents the municipality in court?', 'The mayor represents the municipality in court and at official ceremonies.', 'Law 5393 Art. 38'],
  ['meclis', 'The zoning plan will change for a green area. Who adopts it?', 'Discussing and approving the zoning plan is the council’s duty.', 'Law 5393 Art. 18'],
  ['encumen', 'Who imposes a fine written in the law?', 'The executive committee imposes the penalties set by law.', 'Law 5393 Art. 34'],
  ['meclis', 'Who adopts the five-year strategic plan?', 'The mayor has it prepared and the council adopts it.', 'Law 5393 Arts. 18 and 41'],
  ['b', 'Within how many days can a district mayor return a decision they consider unlawful?', 'It is 5 days in a district. In a metropolitan municipality it is 7 days (Law 5216 Art. 14).', 'Law 5393 Art. 23', { a: '3 days', b: '5 days', c: '30 days' }],
  ['a', 'The council wants to insist on a returned decision. How many votes are needed?', 'An absolute majority of all members is needed. A majority of those present that day is not enough.', 'Law 5393 Art. 23', { a: 'An absolute majority of all members', b: 'A majority of those present', c: 'A unanimous vote' }],
  ['c', 'Within how many days must a final decision be sent to the governor or district governor?', 'Within 7 days at the latest. A decision that is not sent does not enter into force.', 'Law 5393 Art. 23', { a: '2 days', b: '3 months', c: '7 days' }],
  ['b', 'The metropolitan council did not discuss a district’s zoning decision within three months. What happens?', 'A zoning decision that is not discussed within three months counts as approved.', 'Law 5216 Art. 14', { a: 'It lapses', b: 'It counts as approved', c: 'The governor decides' }],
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
  if (st.ph == 1) { hud(); $('#log').innerHTML = '<span class="mut">When you send a team, the legal basis appears here.</span>'; if (st.on.length) pick(0); else if (st.done >= 12) shiftOver() }
  if (st.ph == 2) r2(); if (st.ph == 3) end();
}
function mk(a) {
  const p = el(`<button class="pin" aria-label="Call: ${E[a.q][1]}"><b>!</b></button>`);
  p.style.left = a.p[0] + '%'; p.style.top = a.p[1] + '%'; p.onclick = () => pick(st.on.indexOf(a)); a.pin = p; $('#map').append(p);
}
function spawn() {
  if (st.i >= 12 || st.on.length >= (st.live ? 2 : 1)) return;
  const a = { q: st.q[st.i], p: st.pos[st.i], t: 1 }; st.i++; st.on.push(a); mk(a); if (sel < 0) pick(st.on.length - 1); hud();
}
function pick(i) {
  sel = i; st.on.forEach((a, j) => a.pin?.classList.toggle('sel', j == i)); const a = st.on[i];
  $('#call').innerHTML = a ? `<span class="mut">Call</span><div class="cardbig" style="margin:0">“${E[a.q][1]}”</div>` : '<span class="mut">The line is quiet. Waiting for a new call.</span>';
}
function hud() { $('#n').textContent = st.done; st.pulse = Math.max(0, Math.min(100, st.pulse)); $('#pb').style.width = st.pulse + '%'; $('#pt').textContent = 'The city’s pulse ' + st.pulse }
function send(k) {
  if (busy || sel < 0 || !st.on[sel]) return;
  const a = st.on[sel], i = Object.keys(T).indexOf(k), c = el(`<div class="car">${van(k)}</div>`); busy = 1;
  c.style.left = 12 + i * 25 + '%'; c.style.top = '104%'; $('#map').append(c); c.offsetWidth; c.style.left = a.p[0] + '%'; c.style.top = a.p[1] + '%';
  setTimeout(() => {
    busy = 0; c.style.opacity = 0; setTimeout(() => c.remove(), 350); if (!st.on.includes(a)) return;
    const e = E[a.q], ok = k == e[0];
    close(a, ok, ok ? '<b class="good">Right team.</b> ' : `<b class="bad">Wrong team.</b> Correct: <b>${T[e[0]][0]}</b>. `);
  }, calm ? 60 : 950);
}
// Nabız sıfırlansa bile oyun sürer. En çok zorlanan öğrenci de 12 olayı görür.
// The game goes on even at pulse 0, so students who struggle most still see all 12 events.
function close(a, ok, msg) {
  const e = E[a.q]; a.pin.remove(); st.on.splice(st.on.indexOf(a), 1); st.done++; st.pulse += ok ? 6 : -12;
  if (ok) st.ok++; else st.miss.push(a.q); sel = -1; hud();
  $('#log').innerHTML = msg + e[2] + ` <span class="cite">(${e[3]})</span>` + (st.pulse <= 0 ? '<br>The pulse is at zero but your shift goes on. A right team raises it again.' : '');
  if (st.done >= 12) return shiftOver();
  spawn(); if (sel < 0) pick(st.on.length ? 0 : -1);
}
function shiftOver() {
  st.on = []; sel = -1;
  $('#call').innerHTML = `<div class="cardbig">Your shift is over. Right team: ${st.ok}/12.</div><button id="to2">Round two: who decides?</button>`;
  $('#to2').onclick = () => { st.ph = 2; resume(); focusOn('#r2q') };
}
function tick(t) {
  const dt = Math.min(.1, (t - last) / 1000); last = t;
  if (st && st.ph == 1 && st.live && !document.hidden) for (const a of [...st.on]) {
    if (busy && st.on[sel] == a) continue;
    a.t -= dt / 25; a.pin?.style.setProperty('--t', Math.max(0, a.t * 100) + '%');
    if (a.t <= 0) close(a, false, `<b class="bad">Time is up.</b> Should have gone: <b>${T[E[a.q][0]][0]}</b>. `);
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
  s.innerHTML = `<span class="mut">Round two, question ${st.o + 1}/${O.length}. Right: ${st.ook}</span><div class="cardbig" id="r2q">${q[1]}</div><div class="orgs ${q[4] ? 'txt' : ''}">${Object.keys(opts).map(k => `<button class="org" data-o="${k}">${q[4] ? '' : ppl[k]()}<span>${opts[k]}</span></button>`).join('')}</div><div id="of" aria-live="polite" style="min-height:110px;margin-top:14px"></div>`;
  const ans = k => {
    s.querySelectorAll('.org').forEach(b => { b.onclick = null; if (b.dataset.o == q[0]) b.classList.add('y'); else if (b.dataset.o == k) b.classList.add('x') });
    $('#of').innerHTML = `<p>${k == q[0] ? '<b class="good">Right.</b>' : `<b class="bad">Not this one.</b> Correct: <b>${opts[q[0]]}</b>.`} ${q[2]} <span class="cite">(${q[3]})</span></p><button id="on">${st.o == O.length - 1 ? 'See the result' : 'Next question'}</button>`;
    $('#on').onclick = () => { st.o++; st.oa = null; r2(); focusOn(st.ph == 2 ? '#r2q' : '#end h2') };
  };
  s.querySelectorAll('.org').forEach(b => b.onclick = () => { const k = b.dataset.o; st.oa = k; if (k == q[0]) st.ook++; else st.omiss.push(st.o); ans(k) });
  if (st.oa) ans(st.oa);
}
function end() {
  const e = $('#end'), t = st.ok + st.ook, max = 12 + O.length; e.hidden = false;
  const m = [...st.miss.map(i => `<li>${E[i][1]} <b>${T[E[i][0]][0]}</b> (${E[i][3]})</li>`), ...st.omiss.map(i => `<li>${O[i][1]} <b>${(O[i][4] || ON)[O[i][0]]}</b> (${O[i][3]})</li>`)];
  const sum = `Teams: ${st.ok}/12. Bodies, time limits and rules: ${st.ook}/${O.length}.`;
  e.innerHTML = `<h2>${t >= max * .88 ? 'The best operator in the city' : t >= max * .66 ? 'You saved the shift' : 'Try one more shift'}</h2><p>${sum} The city’s pulse: ${st.pulse}.</p>${m.length ? `<p><b>To review</b></p><ul>${m.join('')}</ul>` : ''}<div class="row"><button id="a0">Play calm</button><button id="a1" class="red">Play live</button></div>`;
  e.querySelector('.row').append(copyButton(() => `Call Centre 153. ${sum}`));
  $('#a0').onclick = () => go(0); $('#a1').onclick = () => go(1);
}
boot(2, start, save);
