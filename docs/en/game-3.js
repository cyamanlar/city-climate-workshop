// © 2026 cyamanlar, MIT
const R = 1000, F0 = 895, NEED = 3, NEEDR = 3;
// Yıllık taksitin anaparaya oranı: beş yıl ve yılda yüzde 30 faizle iç kredi, dış kredide ilk yıl.
// Yearly instalment as a share of the principal: five years at 30% interest at home, first year abroad.
const IC = .41, DIS = .22;
const PR = {
  led: { n: 'LED lighting in municipal buildings', c: 60, r: 20, p: 10, h: ['oz', 'kredi', 'eps'], d: 'Cuts the electricity bill. Saves 20 million TL a year.' },
  kayip: { n: 'Cutting water losses', c: 120, r: 25, p: 15, h: ['oz', 'kredi', 'dis'], d: 'Stops leaks in the pipes. Brings in 25 million TL a year.' },
  golge: { n: 'Shade and trees', c: 40, r: 0, p: 15, h: ['oz', 'hibe'], d: 'Protects lives in a heatwave. Earns no money.' },
  yagmur: { n: 'Storm drain and rain garden', c: 150, r: 0, p: 25, h: ['oz', 'kredi', 'hibe'], d: 'Reduces flash flood damage. Earns no money.' },
  atik: { n: 'Advanced wastewater treatment', c: 300, r: 30, p: 25, h: ['kredi', 'dis'], d: 'Cleans the sea. Tariffs return 30 million TL a year.' },
  kompost: { n: 'Compost plant', c: 80, r: 8, p: 10, h: ['oz', 'kredi', 'birlik'], d: 'Turns organic waste into soil. Brings in 8 million TL a year.' },
};
const HW = { oz: 'Your own money', kredi: 'Domestic loan', eps: 'Energy performance contract', dis: 'Foreign loan', hibe: 'Grant application', birlik: 'Share it through a union' };

// ---- Oyun kuralları / Game rules ----
const newS = () => ({ y: 1, cash: R - F0 + 30, rec: 0, old: 300, debts: [], yi: 0, pts: 0, trust: 70, pj: {}, mv: {}, hib: 0, over: 0 });
const stock = s => s.old + s.debts.filter(d => !d.fx).reduce((a, d) => a + d.left, 0);
const fxs = s => s.debts.filter(d => d.fx).reduce((a, d) => a + d.left, 0);
const pays = s => s.debts.reduce((a, d) => a + d.pay, 0);
// Yalnızca tamamlanan projelerin finansman yolları sayılır. / Only finished projects count.
const ways = s => [...new Set(Object.values(s.pj).filter(j => j.done).map(j => j.h))];
const ownCost = (k, h) => ({ oz: PR[k].c, kredi: 0, eps: 0, dis: 0, hibe: PR[k].c / 2 + 5, birlik: PR[k].c / 2 })[h];
function why(s, k, h) {
  if (s.pj[k]) return 'Already started';
  if (ownCost(k, h) > s.cash) return 'Not enough cash';
  if (h == 'kredi' && stock(s) + PR[k].c > R) return 'Goes above the debt limit';
  if (h == 'dis' && s.debts.some(d => d.fx)) return 'Only one foreign loan in this game';
  if (h == 'hibe' && s.hib) return 'You already applied this year';
  return '';
}
// w: oyuncu doğru gerekçeyi seçti mi? / did the player choose the right reason?
function doP(s, k, h, w = 0) {
  if (why(s, k, h)) return null;
  const p = PR[k]; let due = s.y, m = ''; s.cash -= ownCost(k, h);
  if (h == 'kredi') {
    s.yi += p.c; s.debts.push({ left: p.c, o: p.c, pay: p.c * IC });
    if (s.yi > 100) { due++; m = 'Your domestic borrowing this year went above 100 million TL, that is 10% of revenue. An absolute majority of all council members and ministry approval were required. The project takes one more year (Law 5393 Art. 68).' }
    else m = 'Your yearly domestic borrowing stayed within 10% of revenue, so a council decision was enough (Law 5393 Art. 68).';
  }
  if (h == 'dis') { due++; s.debts.push({ left: p.c, o: p.c, pay: p.c * DIS, fx: 1 }); m = 'The investment programme and approvals took a year. Instalments are low, but the exchange rate makes the debt grow every year (Law 5393 Art. 68/a, Law 4749).' }
  if (h == 'eps') m = 'The company makes the investment. Most of the saving goes to the company until the contract ends. You keep 5 million TL a year.';
  if (h == 'hibe') { s.hib = k; m = `Your application is in. You will know at the end of the year. Chance of winning in this game, in per cent: ${s.mv.hazir ? 80 : 50}.` }
  if (h == 'birlik') m = 'You split the cost in half with neighbouring municipalities (Law 5355).';
  if (h == 'oz') m = 'No debt and no interest. But your cash is gone.';
  s.pj[k] = { h, due, done: 0, w: w ? 1 : 0 }; return m;
}
const MV = {
  envanter: { n: 'Update property tax records', c: 15, d: 'Find missing and incomplete declarations. 25 million TL a year.', go: s => { s.rec += 25; return 'You did not create a tax. You collected an existing one correctly, and the income comes every year.' } },
  hazir: { n: 'Prepare a project with a municipal union', c: 5, d: 'In this game your grant chance rises from 50% to 80%.', go: s => 'A well-written project file raises the chance of a grant. Training and project support from unions helps here.' },
  bisiklet: { n: 'Charge for bicycle rental', c: 10, d: 'An optional service. 6 million TL a year.', go: s => { s.rec += 6; return 'This is not a tax. People who want the service pay for it. The council sets the tariff (Law 2464 Art. 97, Law 5393 Art. 18).' } },
  satis: { n: 'Sell land', c: 0, d: 'Needs a council decision. 100 million TL, once. Public trust falls.', go: s => { s.cash += 100; s.trust -= 10; return 'The council approved the sale (Law 5393 Art. 18/e). The money came once and will not come again. You cannot take the land back.' } },
  vergi: { n: 'Create a local climate tax', c: 0, d: 'Pass it in the council and make everyone pay.', go: s => { s.trust -= 15; return 'Unlawful. A tax can only be introduced by law (Constitution Art. 73). The decision could not be applied, no money came and trust fell. You have missed the lawfulness goal in this game.' } },
};
function doM(s, k) { if (s.mv[k] || MV[k].c > s.cash) return null; s.cash -= MV[k].c; s.mv[k] = 1; return MV[k].go(s) }
function endY(s, rnd = Math.random) {
  const L = [];
  if (s.hib) {
    const k = s.hib;
    if (rnd() < (s.mv.hazir ? .8 : .5)) L.push(`You won the grant: ${PR[k].n}.`);
    else { s.cash += PR[k].c / 2; delete s.pj[k]; L.push(`No grant this year: ${PR[k].n}. Your share went back to the cash box, the application cost is gone.`) }
    s.hib = 0;
  }
  for (const k in s.pj) { const j = s.pj[k]; if (!j.done && j.due <= s.y) { j.done = 1; s.pts += PR[k].p; s.rec += j.h == 'eps' ? 5 : PR[k].r; s.trust += 4; L.push(`Finished: ${PR[k].n}. Climate points +${PR[k].p}.`) } }
  if (s.y == 2) { if (s.pj.golge?.done) L.push('A heatwave came. Shade and trees protected people.'), s.trust += 5; else s.cash -= 15, s.trust -= 15, L.push('A heatwave came. There was no shade: 15 million TL of emergency spending, trust fell by 15.') }
  if (s.y == 3) { if (s.pj.yagmur?.done) L.push('A flash flood came. The storm drain held.'), s.trust += 5; else s.cash -= 60, s.trust -= 25, L.push('A flash flood came. The drain was not ready: 60 million TL of damage, trust fell by 25.') }
  const T = pays(s), up = .05 + rnd() * .4; s.old -= 60;
  if (s.debts.some(d => d.fx)) L.push(`The exchange rate rose this year, per cent: ${mt(up * 100)}. Your foreign debt and its instalment grew by the same rate.`);
  for (const d of s.debts) { d.left -= d.o * .2; if (d.fx) { d.left *= 1 + up; d.pay *= 1 + up } }
  const net = R - F0 + s.rec - T - (s.y >= 2 ? 15 : 0);
  s.cash += net; s.yi = 0; s.net = net;
  if (s.cash < 0) { s.trust -= 10; L.push('You ran out of cash. Payments were late, trust fell by 10.') }
  s.trust = Math.max(0, Math.min(100, s.trust));
  for (const k of ['cash', 'pts']) s[k] = Math.round(s[k]);
  L.push(`Free money for the new year, million TL (revenue minus spending, instalments and rising costs): ${mt(net)}.`);
  s.y++; if (s.y > 4) s.over = 1; return L;
}
const win = s => ({ p: s.pts >= 80, w: ways(s).length >= NEED, g: right(s) >= NEEDR, l: !s.mv.vergi, t: s.trust >= 50, b: s.net >= 0 && s.cash >= 0 });

// ---- Gerekçeler / Reasons ----
// Kredi, kazancı taksidin en az yarısını ödüyorsa projeye uyar.
// A domestic loan fits a project if its return pays at least half of the instalment.
const fits = (k, h) => h != 'kredi' || PR[k].r >= PR[k].c * IC / 2;
const earns = 'The project’s return pays at least half of the instalment.', short = 'The return pays less than half, the budget carries the rest.';
// [doğru, yanlış, yanlış, yanlış]. Ekranda karışık sırada çıkar. / The first one is right. The screen shuffles them.
const reasons = (k, h) => ({
  oz: ['My cash is enough and I want no debt or interest.', 'Money taken from cash always comes back at year end.', 'My own money is added to the debt stock too.', 'I pay the bank interest when I spend my own money.'],
  kredi: [...(fits(k, h) ? [earns, short] : [short, earns]), 'A loan is not added to my debt stock or its limit.', 'A loan is never repaid, so it does not affect the coming years.'],
  eps: ['The company invests and I pay it from the saving.', 'I keep the whole saving from the very first year on.', 'This is a grant and I pay the company nothing.', 'I pay the whole investment from cash in advance.'],
  dis: ['Instalments are low, but my debt grows with the exchange rate.', 'My debt and instalment stay the same if the rate changes.', 'I can use it at once, without the investment programme.', 'It is support from abroad, so I will never have to pay any of it back.'],
  hibe: ['The project earns nothing, so money I do not repay fits.', 'Applying is enough, a grant is certain, no plan B needed.', 'The project’s return pays the grant’s yearly instalment.', 'A grant is repaid with interest but is cheaper than a loan.'],
  birlik: ['We share the plant and its cost with our neighbours.', 'The union gives orders and neighbours have to join.', 'The union pays the whole cost from its own budget.', 'The union collects a new tax from neighbours for this.'],
})[h];
// Yalnızca hem gerekçesi doğru hem parası uygun projeler sayılır. / Counts projects with a right reason and a fitting source.
const right = s => Object.entries(s.pj).filter(([k, j]) => j.w && fits(k, j.h)).length;

// ---- Ekran / Screen ----
let s;
$('#lamps').innerHTML = '<path d="M326 154h12v44h-12zM346 154h4v12h-4zM362 154h12v44h-12z" fill="#FFE27A" stroke="none"/>' + [[350, 78], [322, 88], [378, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#FFE27A" stroke-width="2.5"/><path d="M${x - 3} ${y + 8}h6v4h-6z" fill="#10233F" stroke="none"/>`).join('');
let dcb;
function dlg(t, b, btn, cb, extra) {
  const d = $('#dl'); dcb = cb;
  d.innerHTML = `<h2>${t}</h2>${b}<div class="row"><button>${btn || 'OK'}</button></div>`;
  d.querySelector('button').onclick = () => d.close();
  if (extra) d.querySelector('.row').append(extra);
  if (!d.open) d.showModal();
}
$('#dl').addEventListener('close', () => { const f = dcb; dcb = null; f?.() });
const sub = (k, h) => ({
  oz: `From cash: ${PR[k].c}`, kredi: `5 years, yearly instalment: ${mt(PR[k].c * IC)}`,
  eps: '0 from cash, you keep a small part of the saving', dis: `Yearly instalment, grows with the exchange rate: ${mt(PR[k].c * DIS)}`,
  hibe: `From cash: ${PR[k].c / 2 + 5}. Chance, per cent: ${s.mv.hazir ? 80 : 50}`, birlik: `From cash: ${PR[k].c / 2}`,
})[h];

// Para seçilince önce gerekçe sorulur. Vazgeçilirse hiçbir şey değişmez.
// The game asks for a reason first. Cancelling changes nothing.
function ask(k, h) {
  const R4 = reasons(k, h), back = () => focusOn('#c_' + k);
  dlg('Why this money?', `<p>${PR[k].n}, ${HW[h]}. Cost ${PR[k].c}, yearly return ${PR[k].r} million TL. ${sub(k, h)}.</p><div class="btns why4"></div>`, 'Cancel', back);
  for (const i of shuf([0, 1, 2, 3])) {
    const b = el(`<button class="alt" data-r="${i}">${R4[i]}</button>`);
    b.onclick = () => {
      const m = doP(s, k, h, i == 0); draw();
      dlg(PR[k].n, `<p><b class="${i ? 'bad' : 'good'}">${i ? 'That reason is not right.' : 'Right reason.'}</b> ${R4[0]}</p>${fits(k, h) ? '' : `<p><b>Note:</b> ${misfit(k)}</p>`}<p>${m}</p>`, 0, back);
    };
    $('#dl .why4').append(b);
  }
  $('#dl .why4 button').focus();
}
const misfit = k => `Yearly return ${mt(PR[k].r)}, instalment ${mt(PR[k].c * IC)} million TL. Ways that fit this project better: ${PR[k].h.filter(h => h != 'kredi').map(h => HW[h]).join(', ')}.` + (k == 'atik' ? ' In real life a long-term loan repaid through tariffs fits this project, for example from İLBANK. The domestic loan in the game runs only five years.' : '');

function draw() {
  for (const k in PR) $('#s_' + k).classList.toggle('off', !s.pj[k]?.done);
  $('#s_atik0').classList.toggle('off', !!s.pj.atik?.done);
  const st = stock(s), w3 = ways(s);
  $('#hy').textContent = Math.min(s.y, 4) + '/4';
  $('#hc').textContent = mt(s.cash); $('#hc').className = s.cash < 0 ? 'bad' : ''; $('#hc2').textContent = `million TL. Yearly instalments: ${mt(pays(s))}`;
  $('#hb').textContent = mt(st); $('#hbb').style.width = Math.min(100, st / 10) + '%'; $('#hbb').style.background = st > 800 ? 'var(--red)' : ''; $('#hb2').textContent = `Limit ${mt(R)}` + (fxs(s) ? `, plus foreign loan ${mt(fxs(s))}` : '');
  $('#hp').textContent = s.pts; $('#hpb').style.width = s.pts + '%'; $('#ht').textContent = 'Goal 80. Public trust ' + s.trust;
  $('#hs').textContent = `${w3.length}/${NEED}`; $('#hs2').textContent = w3.length ? w3.map(h => HW[h]).join(', ') : 'Finished projects count';
  $('#hg').textContent = `Right reason and fitting money: ${right(s)}/${NEEDR}`;
  $('#warn').innerHTML = s.y == 1 ? '<b>Warning:</b> A heatwave is expected at the end of year two and a flash flood at the end of year three.' : s.y == 2 ? '<b>Warning:</b> A heatwave is expected at the end of this year and a flash flood at the end of year three.' : s.y == 3 ? '<b>Warning:</b> A flash flood is expected at the end of this year.' : '<b>Last year.</b> A project that is not finished this year brings no points.';
  $('#pg').innerHTML = '';
  for (const k in PR) {
    const p = PR[k], j = s.pj[k], c = el(`<div class="card pj ${j?.done ? 'dn' : ''}" id="c_${k}"><h3>${p.n}</h3><p>${p.d}</p><span class="c">${p.c} million TL, ${p.p} points</span></div>`);
    if (j) c.append(el(`<span class="${j.done ? 'good' : 'mut'}">${j.done ? 'Finished' : j.due > 4 ? 'Will not be ready in four years' : j.h == 'hibe' ? 'Waiting for the grant result' : `Ready at the end of year: ${j.due}`} (${HW[j.h]})</span>`));
    else {
      const b = el('<div class="btns"></div>');
      for (const h of p.h) { const w = s.over ? 'Time is over' : why(s, k, h), x = el(`<button ${w ? 'disabled' : ''} data-p="${k}-${h}">${HW[h]}<small>${w || sub(k, h)}</small></button>`); x.onclick = () => ask(k, h); b.append(x) }
      c.append(b);
    }
    $('#pg').append(c);
  }
  $('#mg').innerHTML = '';
  for (const k in MV) {
    const m = MV[k], u = s.mv[k], w = m.c > s.cash, c = el(`<div class="card pj" id="m_${k}"><h3>${m.n}</h3><p>${m.d}</p><div class="btns"><button class="alt" data-m="${k}" ${u || w || s.over ? 'disabled' : ''}>${u ? (k == 'vergi' ? 'Found unlawful' : 'Done') : w ? 'Not enough cash' : m.c ? `Do it, ${m.c} million TL` : 'Do it'}</button></div></div>`);
    c.querySelector('button').onclick = () => { const t = doM(s, k); draw(); dlg(m.n, `<p>${t}</p>`, 0, () => focusOn('#m_' + k)) };
    $('#mg').append(c);
  }
  $('#ey').textContent = s.over ? 'See the result' : `End year: ${s.y}`;
}
function fin() {
  const w = win(s), n = w.p + w.w + w.g + w.l + w.t + w.b, r = (o, t) => `<li><b class="${o ? 'good' : 'bad'}">${o ? 'Done' : 'Not yet'}:</b> ${t}</li>`;
  const goals = [[w.p, `Climate points (goal 80): ${s.pts}`], [w.w, `Different ways of financing in finished projects (goal 3): ${ways(s).length}`], [w.g, `Projects with a right reason and money that fits (goal 3): ${right(s)}`], [w.l, w.l ? 'You did not try an unlawful tax' : 'You tried to create a tax by council decision (Constitution Art. 73)'], [w.t, `Public trust (goal 50): ${s.trust}`], [w.b, `Cash and next year’s free money are not below zero: ${mt(s.cash)}, ${mt(s.net)}`]];
  const tip = !w.l ? 'Tip: a municipality cannot create a tax. It can charge for an optional service and collect existing taxes better.' : !w.w ? 'Tip: do not use the same money for every project. Look at contracts, unions and grants too.' : !w.g ? 'Tip: compare the yearly return with the instalment before you choose the money. If the return does not pay half of the instalment, that loan does not fit.' : !w.p ? 'Tip: use a loan for projects that pay for themselves, and a grant or your own money for those that earn nothing.' : !w.b ? 'Tip: add up the instalments. Today’s loan is next year’s spending.' : !w.t ? 'Tip: finish the drain before the flood and the shade before the heatwave.' : 'You balanced different sources of money without a new tax.';
  const bad = Object.keys(s.pj).filter(k => !fits(k, s.pj[k].h)).map(k => `<li><b>${PR[k].n}, ${HW.kredi}.</b> ${misfit(k)}</li>`), off = Object.keys(s.pj).filter(k => !s.pj[k].w).map(k => `<li><b>${PR[k].n}, ${HW[s.pj[k].h]}.</b> ${reasons(k, s.pj[k].h)[0]}</li>`);
  const review = (bad.length ? `<h3>Pairs that do not fit</h3><ul id="mis">${bad.join('')}</ul>` : '') + (off.length ? `<h3>Wrong reasons and the right ones</h3><ul>${off.join('')}</ul>` : '');
  dlg(n == 6 ? 'Budget master' : n == 5 ? 'Good adviser' : n >= 3 ? 'A hard term' : 'The budget did not work', `<ul>${goals.map(g => r(...g)).join('')}</ul><p>${tip}</p>${review}`, 'Play again', () => { s = newS(); draw(); scrollTo(0, 0); focusOn('#warn') },
    copyButton(() => `Budget Master ${n}/6. ` + goals.map(g => g[1]).join('. ') + `. Ways: ${ways(s).map(h => HW[h]).join(', ') || '0'}.`));
}
$('#ey').onclick = () => {
  if (s.over) return fin();
  const y = s.y, L = endY(s); draw();
  dlg(`End of year ${y}`, `<ul>${L.map(x => `<li>${x}</li>`).join('')}</ul>`, s.over ? 'See the result' : 'Go to the next year', () => s.over ? fin() : (scrollTo(0, 0), focusOn('#warn')));
};
boot(3, d => { s = d.s || newS(); draw() }, () => ({ s }));
