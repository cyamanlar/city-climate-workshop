// © 2026 cyamanlar, MIT
const D = {
  ilce: ['⟦İlçe belediyesi¦District municipality⟧', '#1446A0'],
  bb: ['⟦Büyükşehir belediyesi¦Metropolitan municipality⟧', '#B71C2E'],
  su: ['⟦Su idaresi (İSKİ)¦Water utility (İSKİ)⟧', '#2C7FB8'],
  merkez: ['⟦Valilik ve bakanlıklar¦Governor and ministries⟧', '#44566F'],
  muhtar: ['⟦Mahalle muhtarı¦Neighbourhood headman⟧', '#6A8F4F'],
  birlik: ['⟦Belediye birliği¦Union of municipalities⟧', '#10233F'],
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
  ['ilce', '⟦Ayşe Teyze¦Auntie Ayşe⟧', '⟦Kapımın önündeki çöp üç gündür alınmadı.¦Nobody has collected the rubbish at my door for three days.⟧', '⟦Çöpü toplayan ilçe belediyesidir. Büyükşehir, aktarma istasyonundan sonrasını yürütür.¦The district municipality collects rubbish. The metropolitan one takes over after the transfer station.⟧', '⟦5216 m.7¦Law 5216 Art. 7⟧', { c: '#D98C2B', x: bag, hat: scarf }],
  ['bb', '⟦Mert, öğrenci¦Mert, student⟧', '⟦Bizim otobüs hattı sabahları çok seyrek. Kim artırır?¦Our bus line runs too rarely in the morning. Who can add buses?⟧', '⟦Büyükşehirlerde toplu taşımayı büyükşehir belediyesi planlar ve yürütür.¦In metropolitan areas the metropolitan municipality plans and runs public transport.⟧', '⟦5216 m.7¦Law 5216 Art. 7⟧', { c: '#3E8E7E', h: '#6B3F1D' }],
  ['su', '⟦Hasan Amca¦Uncle Hasan⟧', '⟦Musluktan sabahtan beri su akmıyor.¦There has been no tap water since this morning.⟧', '⟦Su şebekesi, büyükşehir belediyesine bağlı ama ayrı bütçeli su idaresinindir.¦The network belongs to the water utility, which is tied to the metropolitan municipality but has its own budget.⟧', '⟦2560 m.1 ve 2¦Law 2560 Arts. 1 and 2⟧', { c: '#8AA5C4', h: '#D5D9DE', x: glass }],
  ['su', '⟦Lale, kafe işletmecisi¦Lale, café owner⟧', '⟦Sokakta kanalizasyon taştı!¦The sewer has overflowed in our street!⟧', '⟦Atıksu ve yağmur suyunun uzaklaştırılması da su idaresinin görevidir.¦Removing wastewater and rainwater is also the water utility’s duty.⟧', '⟦2560 m.2¦Law 2560 Art. 2⟧', { c: '#C44E6A', h: '#8A2F1D' }],
  ['merkez', '⟦Zeynep, veli¦Zeynep, parent⟧', '⟦Çocuğumun sınıfına matematik öğretmeni atanmadı.¦My child’s class still has no maths teacher.⟧', '⟦Öğretmeni Millî Eğitim Bakanlığı atar. Belediye okul binasına destek olabilir ama öğretmen atayamaz.¦The Ministry of National Education appoints teachers. A municipality may help with the school building but cannot appoint teachers.⟧', '⟦Anayasa m.126, 5393 m.14¦Constitution Art. 126, Law 5393 Art. 14⟧', { c: '#5A6FB0', hat: scarf }],
  ['merkez', 'Can', '⟦Evime hırsız girmiş!¦Someone has broken into my home!⟧', '⟦Asayiş polisin işidir. Polis İçişleri Bakanlığı’na bağlıdır. Zabıta belediyenindir ama hırsızlık soruşturmaz.¦Public order is the job of the police, who answer to the Ministry of Interior. Municipal officers (zabıta) do not investigate burglary.⟧', '⟦Anayasa m.126¦Constitution Art. 126⟧', { c: '#4B4B4B' }],
  ['ilce', '⟦Yusuf Usta¦Yusuf, barber⟧', '⟦Berber dükkânı açacağım, ruhsat lazım.¦I want to open a barber shop and I need a licence.⟧', '⟦Berber sıhhi işyeridir. Ruhsatı ilçe belediyesi verir.¦A barber shop is a non-hazardous business (sıhhi işyeri). The district municipality gives the licence.⟧', '⟦5216 m.7¦Law 5216 Art. 7⟧', { c: '#fff', h: '#222', x: '<path d="M30 60h20v46H30z" fill="#B71C2E" opacity=".25"/>' }],
  ['bb', '⟦Elif, gönüllü¦Elif, volunteer⟧', '⟦İtfaiye istasyonumuza yeni araç gerekiyor.¦Our fire station needs a new engine.⟧', '⟦Büyükşehirlerde itfaiye hizmeti büyükşehir belediyesindedir.¦In metropolitan areas the metropolitan municipality runs the fire service.⟧', '⟦5216 m.7¦Law 5216 Art. 7⟧', { c: '#E07A2F', hat: helmet }],
  ['bb', '⟦Taksici Orhan¦Orhan, taxi driver⟧', '⟦Bulvarda kocaman bir çukur var.¦There is a huge hole in the boulevard.⟧', '⟦Meydan, bulvar, cadde ve ana yollar büyükşehrindir. Ara sokaklar ilçenindir.¦Squares, boulevards, avenues and main roads are metropolitan. Side streets belong to the district.⟧', '⟦5216 m.7¦Law 5216 Art. 7⟧', { c: '#E9C22B', h: '#444' }],
  ['ilce', '⟦Derya, bisikletli¦Derya, cyclist⟧', '⟦Bizim ara sokağın kaldırımı kırık.¦The pavement in our side street is broken.⟧', '⟦Büyükşehrin sorumluluğundaki ana yollar dışında kalan sokaklar ilçe belediyesinindir.¦Streets that are not metropolitan main roads belong to the district municipality.⟧', '⟦5216 m.7¦Law 5216 Art. 7⟧', { c: '#6A8F4F', h: '#B8792F' }],
  ['muhtar', '⟦Mahalle sakini Nuri¦Nuri, resident⟧', '⟦Mahallece ortak isteklerimizi toplayıp ilgili kurumlara iletmek istiyoruz.¦Our neighbourhood wants to collect its shared requests and pass them to the right institutions.⟧', '⟦Muhtar mahallenin ortak isteklerini belirler ve kurumlara görüş bildirir. Mahallenin tüzel kişiliği yoktur, bu yüzden kendi bütçesi de yoktur.¦The headman (muhtar) identifies shared requests and gives opinions to institutions. A neighbourhood is not a legal person, so it has no budget of its own.⟧', '⟦5393 m.9¦Law 5393 Art. 9⟧', { c: '#9C6B4A', h: '#C9CCD1' }],
  ['birlik', '⟦Belediye başkanı¦A mayor⟧', '⟦Komşu belediyelerle ortak iklim eğitimi ve veri çalışması yapmak istiyoruz.¦We want to run joint climate training and data work with neighbouring municipalities.⟧', '⟦Belediyeler ortak iş için birlik kurar. Birlik emir vermez, destek verir ve ortak ses olur.¦Municipalities found unions for joint work. A union gives no orders. It supports members and gives them a common voice.⟧', '⟦5355 m.3¦Law 5355 Art. 3⟧', { c: '#10233F', x: tie, h: '#59432F' }],
];
const why = {
  ilce: '⟦“Biz çöp toplarız, ara sokaklara ve küçük işyeri ruhsatlarına bakarız. Bu iş bizde değil.”¦“We collect rubbish and look after side streets and small business licences. This is not ours.”⟧',
  bb: '⟦“Biz ana yollara, toplu taşımaya ve itfaiyeye bakarız. Bu iş bizde değil.”¦“We look after main roads, public transport and the fire service. This is not ours.”⟧',
  su: '⟦“Biz su, atıksu ve yağmur suyuna bakarız. Bu iş bizde değil.”¦“We look after water, wastewater and rainwater. This is not ours.”⟧',
  merkez: '⟦“Biz merkezi idareyiz: polis, okul, nüfus. Bu yerel bir iş.”¦“We are the central administration: police, schools, civil registry. This is a local matter.”⟧',
  muhtar: '⟦“Ben mahallenin sözcüsüyüm. Bu işi yapacak bütçem ve yetkim yok.”¦“I speak for the neighbourhood. I have no budget or power to do this.”⟧',
  birlik: '⟦“Biz belediyelerin birliğiyiz. Vatandaşa doğrudan hizmet götürmeyiz.”¦“We are a union of municipalities. We do not serve citizens directly.”⟧',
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
  else $('#fb').innerHTML = '<h2>⟦Hangi kapı?¦Which door?⟧</h2><p class="mut">⟦Yanlış kapıya gidersen kapıdaki görevli nedenini söyler. Tekrar denersin.¦If you pick the wrong door, the person there tells you why. Then you try again.⟧</p>';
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
      $('#fb').innerHTML = `<h2 class="bad">⟦Yanlış kapı¦Wrong door⟧</h2><p>${why[k]}</p><p class="mut">⟦Bir kapı daha dene.¦Try another door.⟧</p>`;
    }
  }, calm ? 50 : 800);
}

function explain() {
  const q = Q[st.o[st.i]];
  $('#fb').innerHTML = `<h2 class="good">⟦Doğru kapı¦Right door⟧: ${D[q[0]][0]}</h2><p>${q[3]}</p><p class="cite">⟦Dayanak¦Legal basis⟧: ${q[4]}</p><button id="nx">${st.i == 11 ? '⟦Sonucu gör¦See the result⟧' : '⟦Sıradaki kişi¦Next person⟧'}</button>`;
  $('#nx').onclick = () => { st.i++; st.tried = 0; st.done = 0; show(); $('.street').scrollIntoView({ block: 'nearest' }); focusOn('#bub') };
}

function end() {
  $('#n').textContent = 12; $('#sc').textContent = st.ok; $('#who').innerHTML = '';
  const t = st.ok >= 11 ? '⟦Sokağın rehberi sensin¦You are the guide of this street⟧' : st.ok >= 8 ? '⟦Kapıları öğrendin¦You know the doors⟧' : '⟦Sokağı bir tur daha gez¦Walk the street once more⟧';
  $('#bub').innerHTML = `<small>⟦Gün bitti¦The day is over⟧</small>${t}. ⟦İlk denemede doğru¦Right first time⟧: ${st.ok}/12.`;
  $('#fb').innerHTML = (st.miss.length ? `<h2>⟦Bunlara tekrar bak¦Look at these again⟧</h2><ul>${st.miss.map(i => `<li>${Q[i][2]} <b>${D[Q[i][0]][0]}</b> (${Q[i][4]})</li>`).join('')}</ul>` : '<h2>⟦Hiç hata yapmadın¦No mistakes at all⟧</h2>') + '<p>⟦Akılda kalsın: önce yetkili kurumu bul, sonra projeyi yaz.¦Remember: first find who has the power, then write the project.⟧</p><div class="row"><button id="ag">⟦Yeniden oyna¦Play again⟧</button></div>';
  $('#fb .row').append(copyButton(() => `⟦Kimin Kapısı?¦Whose Door?⟧ ⟦İlk denemede doğru¦Right first time⟧: ${st.ok}/12.` + (st.miss.length ? ' ⟦Tekrar bakacağım¦To review⟧: ' + st.miss.map(i => D[Q[i][0]][0]).filter((x, i, a) => a.indexOf(x) == i).join(', ') + '.' : '')));
  $('#ag').onclick = () => { fresh(); show(); focusOn('#bub') };
}
boot(1, start, () => ({ st }));
