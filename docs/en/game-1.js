// © 2026 cyamanlar, MIT
const D = {
  ilce: ['District municipality', '#1446A0'],
  bb: ['Metropolitan municipality', '#B71C2E'],
  su: ['Water utility (İSKİ)', '#2C7FB8'],
  merkez: ['Governor and ministries', '#44566F'],
  muhtar: ['Neighbourhood headman', '#6A8F4F'],
  birlik: ['Union of municipalities', '#10233F'],
};
const S = {
  ilce: '<path d="M24 18h72l12 18H12z" fill="#0D3176"/>',
  bb: '<path d="M60 0v16M60 2l16 5-16 5" stroke="#10233F" stroke-width="3" fill="#B71C2E"/><path d="M12 34L60 12l48 22z" fill="#8E1423"/>',
  su: '<path d="M60 4q13 17 13 25a13 13 0 01-26 0q0-8 13-25z" fill="#2C7FB8"/>',
  merkez: '<path d="M12 34L60 10l48 24z" fill="#2E3D52"/><circle cx="60" cy="26" r="5" fill="#fff"/>',
  muhtar: '<path d="M20 38L60 14l40 24z" fill="#8A4B2A"/>',
  birlik: '<circle cx="42" cy="20" r="9" fill="#1446A0"/><circle cx="60" cy="14" r="9" fill="#B71C2E"/><circle cx="78" cy="20" r="9" fill="#2C7FB8"/>',
};
const bld = k => { const c = D[k][1]; let w = ''; for (const x of [24, 82]) for (const y of [46, 68]) w += `<rect x="${x}" y="${y}" width="14" height="14" rx="2" fill="#DDEBFA"/>`; return `<svg viewBox="0 0 120 126" aria-hidden="true">${S[k]}<rect x="14" y="34" width="92" height="92" fill="${c}"/><rect x="14" y="34" width="92" height="6" fill="#0003"/>${w}<rect x="46" y="74" width="28" height="52" fill="#FFE9A8"/><g class="leaf"><rect x="46" y="74" width="28" height="52" fill="#0B1626"/><circle cx="68" cy="101" r="2.4" fill="#fff"/></g></svg>` };
const bag = '<path d="M56 100h20l4 26H52z" fill="#3B4656"/>', helmet = '<path d="M20 26q0-20 20-20t20 20z" fill="#B71C2E"/>', scarf = '<path d="M18 36Q16 8 40 8t22 28l-4 22H22zM26 34a14 15 0 0028 0q0-14-14-14t-14 14z" fill="#7A4E9E" fill-rule="evenodd"/>', tie = '<path d="M37 56h6l3 22-6 7-6-7z" fill="#B71C2E"/>', glass = '<g fill="none" stroke="#10233F" stroke-width="2"><circle cx="33" cy="34" r="6"/><circle cx="47" cy="34" r="6"/></g>';
// [kapı, kişi, istek, açıklama, dayanak, görünüş]
const Q = [
  ['ilce', 'Auntie Ayşe', 'Nobody has collected the rubbish at my door for three days.', 'The district municipality collects rubbish. The metropolitan one takes over after the transfer station.', 'Law 5216 Art. 7', { c: '#D98C2B', x: bag, hat: scarf }],
  ['bb', 'Mert, student', 'Our bus line runs too rarely in the morning. Who can add buses?', 'In metropolitan areas the metropolitan municipality plans and runs public transport.', 'Law 5216 Art. 7', { c: '#3E8E7E', h: '#6B3F1D' }],
  ['su', 'Uncle Hasan', 'There has been no tap water since this morning.', 'The network belongs to the water utility, which is tied to the metropolitan municipality but has its own budget.', 'Law 2560 Arts. 1 and 2', { c: '#8AA5C4', h: '#D5D9DE', x: glass }],
  ['su', 'Lale, café owner', 'The sewer has overflowed in our street!', 'Removing wastewater and rainwater is also the water utility’s duty.', 'Law 2560 Art. 2', { c: '#C44E6A', h: '#8A2F1D' }],
  ['merkez', 'Zeynep, parent', 'My child’s class still has no maths teacher.', 'The Ministry of National Education appoints teachers. A municipality may help with the school building but cannot appoint teachers.', 'Constitution Art. 126, Law 5393 Art. 14', { c: '#5A6FB0', hat: scarf }],
  ['merkez', 'Can', 'Someone has broken into my home!', 'Public order is the job of the police, who answer to the Ministry of Interior. Municipal officers (zabıta) do not investigate burglary.', 'Constitution Art. 126', { c: '#4B4B4B' }],
  ['ilce', 'Yusuf, barber', 'I want to open a barber shop and I need a licence.', 'A barber shop is a non-hazardous business (sıhhi işyeri). The district municipality gives the licence.', 'Law 5216 Art. 7', { c: '#fff', h: '#222', x: '<path d="M30 60h20v46H30z" fill="#B71C2E" opacity=".25"/>' }],
  ['bb', 'Elif, volunteer', 'Our fire station needs a new engine.', 'In metropolitan areas the metropolitan municipality runs the fire service.', 'Law 5216 Art. 7', { c: '#E07A2F', hat: helmet }],
  ['bb', 'Orhan, taxi driver', 'There is a huge hole in the boulevard.', 'Squares, boulevards, avenues and main roads are metropolitan. Side streets belong to the district.', 'Law 5216 Art. 7', { c: '#E9C22B', h: '#444' }],
  ['ilce', 'Derya, cyclist', 'The pavement in our side street is broken.', 'Streets that are not metropolitan main roads belong to the district municipality.', 'Law 5216 Art. 7', { c: '#6A8F4F', h: '#B8792F' }],
  ['muhtar', 'Nuri, resident', 'Our neighbourhood wants to collect its shared requests and pass them to the right institutions.', 'The headman (muhtar) identifies shared requests and gives opinions to institutions. A neighbourhood is not a legal person, so it has no budget of its own.', 'Law 5393 Art. 9', { c: '#9C6B4A', h: '#C9CCD1' }],
  ['birlik', 'A mayor', 'We want to run joint climate training and data work with neighbouring municipalities.', 'Municipalities found unions for joint work. A union gives no orders. It supports members and gives them a common voice.', 'Law 5355 Art. 3', { c: '#10233F', x: tie, h: '#59432F' }],
];
const why = {
  ilce: '“We collect rubbish and look after side streets and small business licences. This is not ours.”',
  bb: '“We look after main roads, public transport and the fire service. This is not ours.”',
  su: '“We look after water, wastewater and rainwater. This is not ours.”',
  merkez: '“We are the central administration: police, schools, civil registry. This is a local matter.”',
  muhtar: '“I speak for the neighbourhood. I have no budget or power to do this.”',
  birlik: '“We are a union of municipalities. We do not serve citizens directly.”',
};

let st, lock = 0;
const fresh = () => { st = { o: shuf(Q.map((_, i) => i)), i: 0, ok: 0, miss: [], tried: 0, done: 0 } };

function start(d) {
  for (const k in D) {
    const b = el(`<button class="door" data-k="${k}">${bld(k)}<span>${D[k][0]}</span></button>`);
    b.onclick = () => pick(k, b);
    $('#doors').append(b);
  }
  st = d.st; if (!st) fresh();
  show();
}

function show() {
  document.querySelectorAll('.door').forEach(b => b.className = 'door');
  if (st.i >= 12) return end();
  const q = Q[st.o[st.i]], w = $('#who');
  $('#n').textContent = st.i + 1; $('#sc').textContent = st.ok;
  w.style.transition = 'none'; w.style.transform = 'none'; w.style.opacity = 1; w.className = ''; w.innerHTML = person(q[5]); w.offsetWidth; w.style.transition = '';
  $('#bub').innerHTML = `<small>${q[1]}</small>${q[2]}`;
  if (st.done) explain();
  else $('#fb').innerHTML = '<h2>Which door?</h2><p class="mut">If you pick the wrong door, the person there tells you why. Then you try again.</p>';
}

function pick(k, b) {
  if (lock || st.done || st.i >= 12) return;
  const q = Q[st.o[st.i]], w = $('#who'), r = b.getBoundingClientRect(), a = w.getBoundingClientRect();
  lock = 1; w.classList.add('walk');
  w.style.transform = `translate(${r.left + r.width / 2 - a.left - a.width / 2}px,${r.bottom - a.bottom + 10}px) scale(.62)`;
  setTimeout(() => {
    lock = 0; w.classList.remove('walk');
    if (k == q[0]) {
      b.classList.add('open'); w.style.opacity = 0;
      if (!st.tried) st.ok++; else st.miss.push(st.o[st.i]);
      st.done = 1; $('#sc').textContent = st.ok; explain();
    } else {
      b.classList.add('no'); st.tried++; w.style.transform = 'none';
      setTimeout(() => b.classList.remove('no'), 900);
      $('#fb').innerHTML = `<h2 class="bad">Wrong door</h2><p>${why[k]}</p><p class="mut">Try another door.</p>`;
    }
  }, calm ? 50 : 800);
}

function explain() {
  const q = Q[st.o[st.i]];
  $('#fb').innerHTML = `<h2 class="good">Right door: ${D[q[0]][0]}</h2><p>${q[3]}</p><p class="cite">Legal basis: ${q[4]}</p><button id="nx">${st.i == 11 ? 'See the result' : 'Next person'}</button>`;
  $('#nx').onclick = () => { st.i++; st.tried = 0; st.done = 0; show(); $('.street').scrollIntoView({ block: 'nearest' }); focusOn('#bub') };
}

function end() {
  $('#n').textContent = 12; $('#sc').textContent = st.ok; $('#who').innerHTML = '';
  const t = st.ok >= 11 ? 'You are the guide of this street' : st.ok >= 8 ? 'You know the doors' : 'Walk the street once more';
  $('#bub').innerHTML = `<small>The day is over</small>${t}. Right first time: ${st.ok}/12.`;
  $('#fb').innerHTML = (st.miss.length ? `<h2>Look at these again</h2><ul>${st.miss.map(i => `<li>${Q[i][2]} <b>${D[Q[i][0]][0]}</b> (${Q[i][4]})</li>`).join('')}</ul>` : '<h2>No mistakes at all</h2>') + '<p>Remember: first find who has the power, then write the project.</p><div class="row"><button id="ag">Play again</button></div>';
  $('#fb .row').append(copyButton(() => `Whose Door? Right first time: ${st.ok}/12.` + (st.miss.length ? ' To review: ' + st.miss.map(i => D[Q[i][0]][0]).filter((x, i, a) => a.indexOf(x) == i).join(', ') + '.' : '')));
  $('#ag').onclick = () => { fresh(); show(); focusOn('#bub') };
}
boot(1, start, () => ({ st }));
