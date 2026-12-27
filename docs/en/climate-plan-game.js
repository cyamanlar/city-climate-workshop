// © 2026 cyamanlar, MIT
// İlçeler: ad, tehlikeye göre [tehlike, maruziyet, duyarlılık, uyum kapasitesi]
// Districts: name, then [hazard, exposure, sensitivity, adaptive capacity] for each hazard
const DS = {
  liman: ['Harbour', { heat: [.7, .9, .8, .2], rain: [.8, .4, .4, .6], dry: [.5, .1, .2, .6] }],
  merkez: ['Centre', { heat: [.6, .9, .4, .8], rain: [.7, .9, .7, .2], dry: [.6, .1, .3, .7] }],
  yayla: ['Highland', { heat: [.2, .2, .6, .4], rain: [.9, .2, .5, .5], dry: [.6, .4, .5, .5] }],
  ova: ['Plain', { heat: [.9, .3, .5, .5], rain: [.3, .4, .4, .4], dry: [.7, .9, .9, .3] }],
};
const HZ = {
  heat: ['Heatwave', 'liman', 'Plain is hotter. But many people live in Harbour, many of them are older and there is little shade.'],
  rain: ['Heavy rain', 'merkez', 'Highland gets the most rain. But Centre has many homes, concrete ground and too few drains.'],
  dry: ['Drought', 'ova', 'This time Plain also has the highest hazard. It has many fields, crops that need water and old irrigation too. The district with the highest hazard is sometimes at most risk and sometimes not.'],
};
const PARTS = ['Hazard', 'Exposure', 'Sensitivity', 'Adaptive capacity'];
const CLS = [['very low', '#D9F190'], ['low', '#FBEA6D'], ['medium', '#FFCD8E'], ['high', '#FE936C'], ['very high', '#FF4200']];
const f1 = (x, d = 1) => x.toLocaleString(LANG == 'tr' ? 'tr-TR' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const norm = o => { const v = Object.values(o), a = Math.min(...v), b = Math.max(...v); return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, b > a ? (x - a) / (b - a) : 0])) };
// Risk = tehlike + maruziyet × etkilenebilirlik (YİDEP Tamamlayıcı Doküman 1) / hazard + exposure × vulnerability
const risk = h => {
  const e = norm(Object.fromEntries(Object.keys(DS).map(k => [k, DS[k][1][h][2] - DS[k][1][h][3]])));
  return norm(Object.fromEntries(Object.keys(DS).map(k => [k, DS[k][1][h][0] + DS[k][1][h][1] * e[k]])));
};
const cls = r => Math.min(4, Math.max(0, Math.ceil(Math.round(r * 100) / 20) - 1));

const ORG = {
  mgm: 'Weather service (MGM)', bb: 'Metropolitan municipality', vali: 'Governor',
  dsi: 'State water works (DSİ)', idb: 'Presidency of Climate Change', saglik: 'Provincial health directorate',
};
// Soru: [metin, seçenekler (ilki doğru), açıklama, dayanak] / Question: [text, options (first is correct), reason, basis]
const TABLE = [
  ['mgm', 'We need temperature and rain measurements of the last 30 years.', 'The weather service takes the measurements. The risk calculation starts with this data.', 'Regulation Arts. 10 and 14'],
  ['bb', 'Someone has to write the draft together with the districts.', 'In metropolitan provinces the metropolitan municipality prepares the draft with the districts and other institutions.', 'Regulation Arts. 7 and 12'],
  ['vali', 'Two institutions are each waiting for the other. Who coordinates inside the province?', 'The governor coordinates the institutions and chairs the provincial board.', 'Regulation Art. 11'],
  ['idb', 'Who prepares the technical guide so that all provinces use the same method?', 'The Presidency of Climate Change, tied to the ministry, prepares the guide and the E-YİDEP system.', 'Regulation Art. 9'],
  ['dsi', 'The bed of the large stream through Centre will be restored. Which institution must work with the municipality?', 'The national adaptation plan names the water works (DSİ) among the responsible institutions for stream beds.', 'Adaptation plan 2026-2035, KNT4'],
  ['saglik', 'In which neighbourhood do more people fall ill on hot days? Who has this data?', 'Health institutions hold health data. They share it within the law, as summaries that identify nobody.', 'Regulation Arts. 10 and 14/2'],
];
const GOAL = [
  ['Yıldızova emits 6 million tonnes today. The estimate for 2035 is 8 million. The plan says “20% below the 2035 estimate”. How many million tonnes is that in 2035?', ['6,4', '4,8', '1,6'].map(x => LANG == 'tr' ? x : x.replace(',', '.')), '8 × 0.80 = 6.4. That is more than today’s 6. If you write the target this way, tell the public clearly.', 'Technical Guide, p. 46'],
  ['Which sentence will you write in the plan as a target?', ['Cut provincial emissions by 10% in 2035 compared with the 2025 inventory', 'Become the greenest and most eco-friendly province in the whole country', 'Strongly invite everybody to use much less energy in the coming years'], 'It says what, how much, compared with what and by when. The others cannot be measured.', 'Technical Guide, pp. 46-48'],
  ['You will add trees and shade in Harbour. Which national document do you link this work to?', ['Adaptation plan 2026-2035', 'Mitigation plan 2026-2035', 'The national budget law'], 'Shade lowers the harm of heat, so it is adaptation. Action KNT12 of the adaptation plan is about more trees and shade.', 'Adaptation plan 2026-2035, KNT12'],
  ['You will lower the heating costs and emissions of municipal buildings. Which national document do you look at?', ['Mitigation plan 2026-2035', 'Adaptation plan 2026-2035', 'Provincial disaster response plan'], 'Lowering emissions is mitigation. Buildings are a separate sector in the mitigation plan. Insulation also keeps rooms cooler in summer, so it helps adaptation too.', 'Mitigation plan 2026-2035'],
];
const BUD = 120, CAP = 3;
// Eylemler: c milyon TL, h hangi risk, p koruma puanı, m azaltım, bad kurulun geri çevirme nedeni, w [doğru ortaklık, yanlış, yanlış], y neden
// Actions: c million TL, h hazard, p protection points, m mitigation, bad reason the board rejects it, w [right partners, wrong, wrong], y reason
const ACT = {
  golge: { n: 'Shaded route in Harbour', d: 'Trees and shade between the school, the bus stop and the health centre.', c: 30, h: 'heat', p: 2, w: ['Lead: municipalities. With: forestry and urban directorates', 'Lead: forestry directorate. With: municipalities and weather service', 'Lead: municipalities. With: water works and farming directorate'], y: 'For trees and shade the national plan makes municipalities responsible and names forestry and urban institutions as partners (KNT12).' },
  serin: { n: 'Cool centre and home visits', d: 'A cool hall on hot days and visits to older people who live alone.', c: 10, h: 'heat', p: 1, w: ['Lead: district municipality. With: health and social services', 'Lead: weather service. With: district municipality and health', 'Lead: district municipality. With: water works and forestry'], y: 'The hall belongs to the municipality. Health warnings and visits need health and social services. The weather service starts the warning.' },
  klima: { n: 'A free air conditioner for every home', d: 'Give a machine to every home in Harbour.', c: 45, h: 'heat', p: 0, bad: 'Free air conditioners: if everyone gets one, electricity use rises and the machines blow hot air into the street. The board sees this as maladaptation.' },
  dere: { n: 'Open the stream bed in Centre', d: 'Uncover the stream and keep its banks green and free.', c: 40, h: 'rain', p: 2, w: ['Lead: water works and municipalities. With: water utility', 'Lead: water utility. With: forestry and health directorates', 'Lead: district municipality. With: farming directorate'], y: 'In this action the national adaptation plan makes the water works and municipalities responsible together, with water utilities as partners (KNT4).' },
  gecirgen: { n: 'Rain gardens and permeable ground', d: 'Let water sink into the ground in car parks and squares.', c: 20, h: 'rain', p: 1, w: ['Lead: municipalities. With: water utility and ministry', 'Lead: farming directorate. With: municipalities and water utility', 'Lead: municipalities. With: health directorate and AFAD'], y: 'The square belongs to the municipality and the drains to the water utility. For rain gardens the national plan makes municipalities responsible (KNT15). For stronger storm drains the ministry is responsible (KNT6).' },
  beton: { n: 'Put the stream in a concrete channel', d: 'Cover it in Centre and build a car park.', c: 35, h: 'rain', p: 0, bad: 'Concrete channel: water speeds up and can flood the area downstream. The national adaptation plan asks for covered streams to be opened (KNT4).' },
  kayip: { n: 'Cut losses in the water network', d: 'Find leaks in Plain and replace old pipes.', c: 25, h: 'dry', p: 2, w: ['Lead: water utility. With: metropolitan and district municipalities', 'Lead: state water works. With: water utility and farming directorate', 'Lead: water utility. With: forestry and health directorates'], y: 'The water utility runs the network. It plans the digging with the municipalities, or the same road is opened twice. The Long-Term Climate Strategy aims to cut municipal water losses to 25% by 2033.' },
  damla: { n: 'Drip irrigation with farmers', d: 'Irrigation with less water and training on crop choice in Plain.', c: 20, h: 'dry', p: 1, w: ['Lead: farming directorate. With: water works, farmers and municipality', 'Lead: metropolitan municipality. With: farming and health directorates', 'Lead: farming directorate. With: forestry directorate and weather service'], y: 'The farmer decides in the field. The farming directorate gives guidance, the water works manages the water and the municipality supports with rural services.' },
  kuyu: { n: 'New deep wells', d: 'Pump more groundwater in Plain.', c: 15, h: 'dry', p: 0, bad: 'Deep wells: if groundwater is used faster than it refills, the next drought is worse. The board sees this as maladaptation.' },
  bina: { n: 'Insulation in municipal buildings', d: 'Insulation and LED lighting. Costs and emissions fall.', c: 25, m: 2, w: ['Lead: building unit. With: energy and finance units', 'Lead: environment unit. With: parks unit and municipal officers', 'Lead: building unit. With: parks unit and municipal officers'], y: 'Working together is also needed inside the municipality. The technical unit plans the work and the finance unit plans the money.' },
  atik: { n: 'Collect organic waste separately', d: 'Make compost from market and park waste.', c: 15, m: 1, w: ['Lead: municipalities. With: environment and farming directorates', 'Lead: farming directorate. With: municipalities and water works', 'Lead: municipalities. With: water works and health directorate'], y: 'For this job the mitigation plan makes municipalities responsible, with the environment, farming and industry ministries as partners (A-S.2.3). Farmers will use the compost in their fields.' },
  otobus: { n: 'Electric buses', d: 'Replace old buses on three routes.', c: 45, m: 3, w: ['Lead: metropolitan municipality. With: power network company and districts', 'Lead: power network company. With: metropolitan municipality and districts', 'Lead: metropolitan municipality. With: farming directorate and water works'], y: 'The mitigation plan makes municipalities responsible for electric buses (U-S.3.4). Charging needs a power connection and stops need coordination with districts.' },
};
const BOARD = [
  ['The board has 45 members. 28 of them voted yes. Is the plan decided?', ['No, at least 30 votes are needed', 'Yes, more than half voted yes', 'Yes, the governor’s vote counts twice'], 'Two thirds of all members are needed: 45 × 2 / 3 = 30. Members who did not come are counted too.', 'Regulation Art. 10/7'],
  ['Two members are unsure: “We have the drought data but nobody asked us.” What do you do?', ['Look at it together in a working group and add it to the plan', 'Put the plan to the vote as it is without waiting for the data', 'Take their action out of the plan and simply carry on'], 'Institutions share the data that is asked for, and the board can set up working groups. With the data in, both members said yes and the vote passed 30.', 'Regulation Arts. 10/5 and 14/2'],
];
const LAST = [['It is 2032. The board asks: “Did the work in Harbour really protect older people?” Which indicator do you look at?', ['Number of older people who go to hospital on hot days', 'Total money spent on the plan in million TL', 'Number of posters printed about the project'], 'This is an outcome indicator. Money and posters show what was done, not who was protected. Also consider how hot that summer was.', 'Technical Guide, pp. 60-61']];

const STEP = ['Risk', 'Institutions', 'Target', 'Action basket', 'Partners', 'Board', '2028-2032'];
const YR = { heat: 2029, rain: 2030, dry: 2031 };
let st;
const fresh = () => ({ s: 0, i: 0, o: null, tried: [], done: 0, ok: [0, 0, 0, 0, 0, 0, 0], n: [0, 0, 0, 0, 0, 0, 0], b: [], ret: 0, ev: 0 });
const cost = () => st.b.reduce((t, k) => t + ACT[k].c, 0);
const cover = h => Math.min(CAP, st.b.reduce((t, k) => t + (ACT[k].h == h ? ACT[k].p : 0), 0));
const mit = () => st.b.reduce((t, k) => t + (ACT[k].m || 0), 0);
const good = () => Object.keys(ACT).filter(k => st.b.includes(k));

// Aşamanın soruları tek biçimde: {q, a, y, src, html} / all questions share one shape
function list() {
  if (st.s == 0) return Object.keys(HZ).map(h => ({ h, q: `Which district is at most risk? ${HZ[h][0]}`, a: [HZ[h][1], ...Object.keys(DS).filter(k => k != HZ[h][1])].map(k => DS[k][0]), y: HZ[h][2], src: 'Supplementary Document 1', html: table(h), fix: Object.keys(DS).map(k => [HZ[h][1], ...Object.keys(DS).filter(x => x != HZ[h][1])].indexOf(k)) }));
  if (st.s == 1) return TABLE.map(t => { const a = [t[0], ...Object.keys(ORG).filter(k => k != t[0])]; return { q: t[1], a: a.map(k => ORG[k]), y: t[2], src: t[3], fix: Object.keys(ORG).map(k => a.indexOf(k)) } });
  if (st.s == 4) return good().map(k => ({ q: `${ACT[k].n}. Who should do this work, and with whom?`, a: ACT[k].w, y: ACT[k].y, src: 'Action card: lead and partner institutions' }));
  return (st.s == 2 ? GOAL : st.s == 5 ? BOARD : LAST).map(t => ({ q: t[0], a: t[1], y: t[2], src: t[3] }));
}
const table = h => `<div class="tw" tabindex="0"><table><thead><tr><th>District</th>${PARTS.map(p => `<th>${p}</th>`).join('')}</tr></thead><tbody>${Object.keys(DS).map(k => `<tr><th scope="row">${DS[k][0]}</th>${DS[k][1][h].map(x => `<td><i style="width:${x * 60}px"></i>${f1(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="cite">Tip: risk = hazard + (exposure × vulnerability). Vulnerability is sensitivity minus adaptive capacity.</p>`;

function map(col = {}, tag = {}) {
  const P = { yayla: ['M20 20H380V96Q300 120 200 100T20 118z', 200, 62], merkez: ['M20 118Q110 80 200 100V214H20z', 108, 158], ova: ['M200 100Q300 120 380 96V214H200z', 292, 158], liman: ['M20 214H380V262Q300 280 200 268T20 276z', 200, 237] };
  $('#map').innerHTML = `<svg viewBox="0 0 400 320" role="img" aria-label="Map of Yıldızova: ${Object.keys(DS).map(k => DS[k][0] + (tag[k] ? ' ' + tag[k] : '')).join(', ')}"><rect width="400" height="320" fill="#7DB6DE"/>${Object.keys(P).map(k => `<path d="${P[k][0]}" fill="${col[k] || '#E4ECF5'}" stroke="#10233F" stroke-width="2"/><text x="${P[k][1]}" y="${P[k][2]}" text-anchor="middle" font-size="19" font-weight="800" fill="#10233F">${DS[k][0]}</text>${tag[k] ? `<text x="${P[k][1]}" y="${P[k][2] + 20}" text-anchor="middle" font-size="15" font-weight="700" fill="#10233F">${tag[k]}</text>` : ''}`).join('')}<path d="M36 112Q24 160 40 214T36 274" fill="none" stroke="#1446A0" stroke-width="5"/><path d="M40 300q12-8 24 0t24 0M300 298q12-8 24 0t24 0" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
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
  c.innerHTML = `<p class="cite">${STEP[st.s]}, ${st.i + 1}/${L.length}. Right first time: ${st.ok[st.s]}</p><h2>${q.q}</h2>${q.html || ''}<div class="opts"></div><div id="fb"></div>`;
  for (const i of st.o) {
    const b = el(`<button type="button" class="alt" data-a="${i}">${q.a[i]}</button>`);
    b.onclick = () => {
      if (st.done) return;
      if (i) { if (!st.tried.includes(i)) st.tried.push(i); b.disabled = true; $('#fb').innerHTML = `<p><b class="bad">Not this one.</b> ${st.s == 0 ? 'Look at all four columns together, not only at the hazard.' : 'Think again: which option fits the data, the power or the question?'}</p>`; const n = c.querySelector('.opts button:not(:disabled)'); if (n) n.focus() }
      else { if (!st.tried.length) st.ok[st.s]++; st.done = 1; ask(); focusOn('#fb') }
    };
    if (st.tried.includes(i)) b.disabled = true;
    if (st.done) { b.disabled = true; if (!i) b.classList.add('yes') }
    c.querySelector('.opts').append(b);
  }
  if (st.done) {
    const nx = el(`<button type="button" id="nx">${st.i + 1 < L.length ? 'Next' : st.s == 6 ? 'See the result' : 'Next step' + ': ' + STEP[st.s + 1]}</button>`);
    $('#fb').innerHTML = `<p><b class="good">Right. ${q.a[0]}.</b> ${q.y}</p><p class="cite">${q.src}</p>`; $('#fb').append(nx);
    nx.onclick = () => { st.o = null; st.tried = []; st.done = 0; if (++st.i >= L.length) { st.i = 0; st.s++ } render(1) };
  }
}
function basket() {
  sumMap();
  const c = $('#card'), left = () => BUD - cost();
  c.innerHTML = `<h2>Fill the action basket</h2><p>The budget is 120 million TL. Include at least one action for each of the three risks and at least one mitigation action. Stay within the budget. Some actions look like solutions but make the risk bigger.</p><p class="stat"><span>Left <b id="left"></b> million TL</span></p><div class="acts"></div><div id="fb"></div><div class="row"><button type="button" class="red" id="go">Send the draft to the board</button></div>`;
  const up = () => { $('#left').textContent = left(); $('#left').className = left() < 0 ? 'bad' : ''; sumMap() };
  for (const k in ACT) {
    const a = ACT[k], l = el(`<label class="act"><input type="checkbox" data-k="${k}"${st.b.includes(k) ? ' checked' : ''}><span><b>${a.n}</b><small>${a.d}</small><em>${a.c} million TL. ${a.h ? HZ[a.h][0] : 'Mitigation'}</em></span></label>`);
    l.firstChild.onchange = e => { st.b = e.target.checked ? [...st.b, k] : st.b.filter(x => x != k); up() };
    c.querySelector('.acts').append(l);
  }
  up();
  $('#go').onclick = () => {
    const E = [];
    if (left() < 0) E.push(`Over budget by: ${-left()} million TL.`);
    for (const k of st.b) if (ACT[k].bad) E.push(ACT[k].bad);
    for (const h in HZ) if (!cover(h)) E.push(`${HZ[h][0]}: No working action for the district at most risk (${DS[HZ[h][1]][0]}).`);
    if (!mit()) E.push('No mitigation action. The plan must include both adaptation and mitigation (Regulation Art. 6).');
    if (E.length) { st.ret++; $('#fb').innerHTML = `<h3 class="bad">The board returned the draft for changes</h3><ul>${E.map(x => `<li>${x}</li>`).join('')}</ul><p>In real life too the board can extend the time until 31 December and ask for changes (Regulation Art. 7).</p>`; return focusOn('#fb h3') }
    st.s++; st.i = 0; st.o = null; render(1);
  };
}
const EV = {
  heat: ['Harbour has almost no shade or health team. Many older people fell ill.', 'The cool centre helped, but the streets still have no shade.', 'The shaded route was used a lot. Older people who could not leave home were not reached.', 'The warning came a day early, the cool centre opened and the streets were shaded. Very few people fell ill.'],
  rain: ['Centre was flooded.', 'The rain gardens held part of the water, but the stream overflowed.', 'The open stream carried the water. A few shops on the square were flooded.', 'Water sank into the ground and the stream did not overflow. Roads opened within an hour.'],
  dry: ['Water was cut off in Plain.', 'The fields held on, but homes had water cuts.', 'Homes had enough water. Fields with old irrigation lost part of the harvest.', 'There was enough water for homes and fields.'],
};
function events() {
  sumMap();
  const k = ['heat', 'rain', 'dry'][st.ev], c = $('#card'), last = st.ev == 3, p = last ? 0 : cover(k);
  c.innerHTML = last ? `<p class="cite">2032</p><h2>What happened to emissions?</h2><p>${mit() >= 3 ? 'Your mitigation work was strong. The fuel and power bills of the municipality fell clearly.' : (mit() < 2 ? 'Less organic waste goes to landfill, so there is less methane.' : 'Municipal buildings use less energy.') + ' For transport and industry there is more to do with ministries and companies.'}</p><p>A municipality cannot lower all emissions of the province alone. That is why the mitigation target is shared too.</p>`
    : `<p class="cite">${YR[k]}</p><h2>${HZ[k][0]}: ${DS[HZ[k][1]][0]}</h2><p><b>Protection ${p}/${CAP}.</b> ${EV[k][p]}</p><p class="cite">${p < CAP ? 'The budget cannot fully protect against every risk. Defend what you put first with a reason.' : 'You gave this risk full protection. In return, less money was left for another risk.'}</p>`;
  const b = el(`<button type="button" id="nx">${last ? 'Last question' : 'Next year'}</button>`); b.onclick = () => { st.ev++; render(1) }; c.append(b);
}
function end() {
  sumMap();
  const g = [0, 1, 2, 4, 5, 6], a = g.reduce((t, i) => t + st.ok[i], 0), n = g.reduce((t, i) => t + st.n[i], 0), low = g.reduce((x, i) => st.ok[i] / st.n[i] < st.ok[x] / st.n[x] ? i : x, 0), pr = ['heat', 'rain', 'dry'].map(h => `${HZ[h][0]} ${cover(h)}/${CAP}`), all = ['heat', 'rain', 'dry'].reduce((t, h) => t + cover(h), 0);
  const tip = { 0: 'Look at the risk tables again. The highest hazard does not always mean the highest risk.', 1: 'Which institution brings what? Read “All institutions at one table”.', 2: 'Go back to the question “compared with what?”', 4: 'For each action ask who has the power, the data and the money.', 5: 'Read the voting rule of the board again.', 6: 'Compare output, outcome and impact indicators.' };
  const R = g.map(i => `${STEP[i]}: ${st.ok[i]}/${st.n[i]}`);
  const c = $('#card');
  c.innerHTML = `<h2>The plan of Yıldızova is complete</h2><p class="stat"><span>Right first time <b id="sc">${a}/${n}</b></span><span>Protection <b>${all}/9</b></span></p><ul>${R.map(x => `<li>${x}</li>`).join('')}</ul><p>${pr.join(', ')}. Spent: ${cost()}/${BUD} million TL. Times returned by the board: ${st.ret}.</p><p><b>What next?</b> ${a == n ? 'You got everything right first time. Play with another basket and compare the two plans.' : tip[low]}</p><div class="row"><button type="button" id="ag">Play again</button></div>`;
  $('#ag').onclick = () => { st = fresh(); render(1) };
  c.querySelector('.row').append(copyButton(() => `Climate Plan Desk. Right first time: ${a}/${n}. ${R.join(', ')}. Protection: ${pr.join(', ')}. Basket: ${good().map(k => ACT[k].n).join(', ')}.`));
}
boot(4, d => { st = d.st || fresh(); render() }, () => ({ st }));
