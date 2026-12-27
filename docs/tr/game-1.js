// © 2026 cyamanlar, MIT
const D = {
  ilce: ['İlçe belediyesi', '#1446A0'],
  bb: ['Büyükşehir belediyesi', '#B71C2E'],
  su: ['Su idaresi (İSKİ)', '#2C7FB8'],
  merkez: ['Valilik ve bakanlıklar', '#44566F'],
  muhtar: ['Mahalle muhtarı', '#6A8F4F'],
  birlik: ['Belediye birliği', '#10233F'],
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
  ['ilce', 'Ayşe Teyze', 'Kapımın önündeki çöp üç gündür alınmadı.', 'Çöpü toplayan ilçe belediyesidir. Büyükşehir, aktarma istasyonundan sonrasını yürütür.', '5216 m.7', { c: '#D98C2B', x: bag, hat: scarf }],
  ['bb', 'Mert, öğrenci', 'Bizim otobüs hattı sabahları çok seyrek. Kim artırır?', 'Büyükşehirlerde toplu taşımayı büyükşehir belediyesi planlar ve yürütür.', '5216 m.7', { c: '#3E8E7E', h: '#6B3F1D' }],
  ['su', 'Hasan Amca', 'Musluktan sabahtan beri su akmıyor.', 'Su şebekesi, büyükşehir belediyesine bağlı ama ayrı bütçeli su idaresinindir.', '2560 m.1 ve 2', { c: '#8AA5C4', h: '#D5D9DE', x: glass }],
  ['su', 'Lale, kafe işletmecisi', 'Sokakta kanalizasyon taştı!', 'Atıksu ve yağmur suyunun uzaklaştırılması da su idaresinin görevidir.', '2560 m.2', { c: '#C44E6A', h: '#8A2F1D' }],
  ['merkez', 'Zeynep, veli', 'Çocuğumun sınıfına matematik öğretmeni atanmadı.', 'Öğretmeni Millî Eğitim Bakanlığı atar. Belediye okul binasına destek olabilir ama öğretmen atayamaz.', 'Anayasa m.126, 5393 m.14', { c: '#5A6FB0', hat: scarf }],
  ['merkez', 'Can', 'Evime hırsız girmiş!', 'Asayiş polisin işidir. Polis İçişleri Bakanlığı’na bağlıdır. Zabıta belediyenindir ama hırsızlık soruşturmaz.', 'Anayasa m.126', { c: '#4B4B4B' }],
  ['ilce', 'Yusuf Usta', 'Berber dükkânı açacağım, ruhsat lazım.', 'Berber sıhhi işyeridir. Ruhsatı ilçe belediyesi verir.', '5216 m.7', { c: '#fff', h: '#222', x: '<path d="M30 60h20v46H30z" fill="#B71C2E" opacity=".25"/>' }],
  ['bb', 'Elif, gönüllü', 'İtfaiye istasyonumuza yeni araç gerekiyor.', 'Büyükşehirlerde itfaiye hizmeti büyükşehir belediyesindedir.', '5216 m.7', { c: '#E07A2F', hat: helmet }],
  ['bb', 'Taksici Orhan', 'Bulvarda kocaman bir çukur var.', 'Meydan, bulvar, cadde ve ana yollar büyükşehrindir. Ara sokaklar ilçenindir.', '5216 m.7', { c: '#E9C22B', h: '#444' }],
  ['ilce', 'Derya, bisikletli', 'Bizim ara sokağın kaldırımı kırık.', 'Büyükşehrin sorumluluğundaki ana yollar dışında kalan sokaklar ilçe belediyesinindir.', '5216 m.7', { c: '#6A8F4F', h: '#B8792F' }],
  ['muhtar', 'Mahalle sakini Nuri', 'Mahallece ortak isteklerimizi toplayıp ilgili kurumlara iletmek istiyoruz.', 'Muhtar mahallenin ortak isteklerini belirler ve kurumlara görüş bildirir. Mahallenin tüzel kişiliği yoktur, bu yüzden kendi bütçesi de yoktur.', '5393 m.9', { c: '#9C6B4A', h: '#C9CCD1' }],
  ['birlik', 'Belediye başkanı', 'Komşu belediyelerle ortak iklim eğitimi ve veri çalışması yapmak istiyoruz.', 'Belediyeler ortak iş için birlik kurar. Birlik emir vermez, destek verir ve ortak ses olur.', '5355 m.3', { c: '#10233F', x: tie, h: '#59432F' }],
];
const why = {
  ilce: '“Biz çöp toplarız, ara sokaklara ve küçük işyeri ruhsatlarına bakarız. Bu iş bizde değil.”',
  bb: '“Biz ana yollara, toplu taşımaya ve itfaiyeye bakarız. Bu iş bizde değil.”',
  su: '“Biz su, atıksu ve yağmur suyuna bakarız. Bu iş bizde değil.”',
  merkez: '“Biz merkezi idareyiz: polis, okul, nüfus. Bu yerel bir iş.”',
  muhtar: '“Ben mahallenin sözcüsüyüm. Bu işi yapacak bütçem ve yetkim yok.”',
  birlik: '“Biz belediyelerin birliğiyiz. Vatandaşa doğrudan hizmet götürmeyiz.”',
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
  else $('#fb').innerHTML = '<h2>Hangi kapı?</h2><p class="mut">Yanlış kapıya gidersen kapıdaki görevli nedenini söyler. Tekrar denersin.</p>';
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
      $('#fb').innerHTML = `<h2 class="bad">Yanlış kapı</h2><p>${why[k]}</p><p class="mut">Bir kapı daha dene.</p>`;
    }
  }, calm ? 50 : 800);
}

function explain() {
  const q = Q[st.o[st.i]];
  $('#fb').innerHTML = `<h2 class="good">Doğru kapı: ${D[q[0]][0]}</h2><p>${q[3]}</p><p class="cite">Dayanak: ${q[4]}</p><button id="nx">${st.i == 11 ? 'Sonucu gör' : 'Sıradaki kişi'}</button>`;
  $('#nx').onclick = () => { st.i++; st.tried = 0; st.done = 0; show(); $('.street').scrollIntoView({ block: 'nearest' }); focusOn('#bub') };
}

function end() {
  $('#n').textContent = 12; $('#sc').textContent = st.ok; $('#who').innerHTML = '';
  const t = st.ok >= 11 ? 'Sokağın rehberi sensin' : st.ok >= 8 ? 'Kapıları öğrendin' : 'Sokağı bir tur daha gez';
  $('#bub').innerHTML = `<small>Gün bitti</small>${t}. İlk denemede doğru: ${st.ok}/12.`;
  $('#fb').innerHTML = (st.miss.length ? `<h2>Bunlara tekrar bak</h2><ul>${st.miss.map(i => `<li>${Q[i][2]} <b>${D[Q[i][0]][0]}</b> (${Q[i][4]})</li>`).join('')}</ul>` : '<h2>Hiç hata yapmadın</h2>') + '<p>Akılda kalsın: önce yetkili kurumu bul, sonra projeyi yaz.</p><div class="row"><button id="ag">Yeniden oyna</button></div>';
  $('#fb .row').append(copyButton(() => `Kimin Kapısı? İlk denemede doğru: ${st.ok}/12.` + (st.miss.length ? ' Tekrar bakacağım: ' + st.miss.map(i => D[Q[i][0]][0]).filter((x, i, a) => a.indexOf(x) == i).join(', ') + '.' : '')));
  $('#ag').onclick = () => { fresh(); show(); focusOn('#bub') };
}
boot(1, start, () => ({ st }));
