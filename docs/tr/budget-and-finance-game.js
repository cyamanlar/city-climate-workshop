// © 2026 cyamanlar, MIT
const R = 1000, F0 = 895, NEED = 3, NEEDR = 3;
// Yıllık taksitin anaparaya oranı: beş yıl ve yılda yüzde 30 faizle iç kredi, dış kredide ilk yıl.
// Yearly instalment as a share of the principal: five years at 30% interest at home, first year abroad.
const IC = .41, DIS = .22;
const PR = {
  led: { n: 'Belediye binalarında LED aydınlatma', c: 60, r: 20, p: 10, h: ['oz', 'kredi', 'eps'], d: 'Elektrik faturasını düşürür. Yılda 20 milyon TL tasarruf.' },
  kayip: { n: 'Su kaybını azaltma', c: 120, r: 25, p: 15, h: ['oz', 'kredi', 'dis'], d: 'Borudan sızan suyu keser. Yılda 25 milyon TL kazandırır.' },
  golge: { n: 'Gölgelik ve ağaç', c: 40, r: 0, p: 15, h: ['oz', 'hibe'], d: 'Sıcak dalgasında hayat korur. Para kazandırmaz.' },
  yagmur: { n: 'Yağmur suyu hattı ve yağmur bahçesi', c: 150, r: 0, p: 25, h: ['oz', 'kredi', 'hibe'], d: 'Ani selin zararını azaltır. Para kazandırmaz.' },
  atik: { n: 'İleri atıksu arıtma', c: 300, r: 30, p: 25, h: ['kredi', 'dis'], d: 'Denizi temizler. Tarifeyle yılda 30 milyon TL geri döner.' },
  kompost: { n: 'Kompost tesisi', c: 80, r: 8, p: 10, h: ['oz', 'kredi', 'birlik'], d: 'Organik atığı toprağa çevirir. Yılda 8 milyon TL kazandırır.' },
};
const HW = { oz: 'Kendi paran', kredi: 'İç kredi', eps: 'Enerji performans sözleşmesi', dis: 'Dış kredi', hibe: 'Hibe başvurusu', birlik: 'Birlikle ortak yap' };

// ---- Oyun kuralları / Game rules ----
const newS = () => ({ y: 1, cash: R - F0 + 30, rec: 0, old: 300, debts: [], yi: 0, pts: 0, trust: 70, pj: {}, mv: {}, hib: 0, over: 0 });
const stock = s => s.old + s.debts.filter(d => !d.fx).reduce((a, d) => a + d.left, 0);
const fxs = s => s.debts.filter(d => d.fx).reduce((a, d) => a + d.left, 0);
const pays = s => s.debts.reduce((a, d) => a + d.pay, 0);
// Yalnızca tamamlanan projelerin finansman yolları sayılır. / Only finished projects count.
const ways = s => [...new Set(Object.values(s.pj).filter(j => j.done).map(j => j.h))];
const ownCost = (k, h) => ({ oz: PR[k].c, kredi: 0, eps: 0, dis: 0, hibe: PR[k].c / 2 + 5, birlik: PR[k].c / 2 })[h];
function why(s, k, h) {
  if (s.pj[k]) return 'Zaten başladı';
  if (ownCost(k, h) > s.cash) return 'Kasa yetmiyor';
  if (h == 'kredi' && stock(s) + PR[k].c > R) return 'Borç stoku sınırı aşılır';
  if (h == 'dis' && s.debts.some(d => d.fx)) return 'Oyunda tek dış kredi hakkın var';
  if (h == 'hibe' && s.hib) return 'Bu yıl başvurdun';
  return '';
}
// w: oyuncu doğru gerekçeyi seçti mi? / did the player choose the right reason?
function doP(s, k, h, w = 0) {
  if (why(s, k, h)) return null;
  const p = PR[k]; let due = s.y, m = ''; s.cash -= ownCost(k, h);
  if (h == 'kredi') {
    s.yi += p.c; s.debts.push({ left: p.c, o: p.c, pay: p.c * IC });
    if (s.yi > 100) { due++; m = 'Bu yılki iç borçlanman 100 milyon TL’yi, yani gelirin yüzde 10’unu aştı. Meclis üye tam sayısının salt çoğunluğu ve bakanlık onayı gerekti. Proje bir yıl uzadı (5393 m.68).' }
    else m = 'Yıllık iç borç toplamın gelirin yüzde 10’unu aşmadığı için meclis kararı yetti (5393 m.68).';
  }
  if (h == 'dis') { due++; s.debts.push({ left: p.c, o: p.c, pay: p.c * DIS, fx: 1 }); m = 'Yatırım programı ve onaylar bir yıl aldı. Taksit düşük ama kur her yıl borcu büyütür (5393 m.68/a, 4749 sayılı Kanun).' }
  if (h == 'eps') m = 'Yatırımı şirket yapar. Tasarrufun çoğu sözleşme bitene kadar şirkete gider, sana yılda 5 milyon TL kalır.';
  if (h == 'hibe') { s.hib = k; m = `Başvurun gitti. Sonuç yıl sonunda belli olur. Oyunda kazanma şansı yüzde: ${s.mv.hazir ? 80 : 50}.` }
  if (h == 'birlik') m = 'Komşu belediyelerle maliyeti yarıya böldün (5355 sayılı Kanun).';
  if (h == 'oz') m = 'Borç yok, faiz yok. Ama kasa boşaldı.';
  s.pj[k] = { h, due, done: 0, w: w ? 1 : 0 }; return m;
}
const MV = {
  envanter: { n: 'Emlak beyanlarını güncelle', c: 15, d: 'Kaçak ve eksik beyanı bul. Yılda 25 milyon TL.', go: s => { s.rec += 25; return 'Yeni vergi koymadın, var olan vergiyi doğru topladın. Tahsilat her yıl sürer.' } },
  hazir: { n: 'Belediye birliğiyle proje hazırla', c: 5, d: 'Oyunda hibe kazanma şansı yüzde 50’den yüzde 80’e çıkar.', go: s => 'İyi yazılmış proje dosyası hibe şansını artırır. Birliklerin eğitim ve proje desteği burada işe yarar.' },
  bisiklet: { n: 'Bisiklet kiralamaya ücret tarifesi', c: 10, d: 'İsteğe bağlı hizmet. Yılda 6 milyon TL.', go: s => { s.rec += 6; return 'Bu vergi değildir. İsteyen kullanır ve ücret öder. Tarifeyi meclis belirler (2464 m.97, 5393 m.18).' } },
  satis: { n: 'Arsa sat', c: 0, d: 'Meclis kararı gerekir. Bir kez 100 milyon TL. Halkın güveni düşer.', go: s => { s.cash += 100; s.trust -= 10; return 'Meclis satışa karar verdi (5393 m.18/e). Para geldi ama tekrar gelmez. Satılan arsa geri alınamaz.' } },
  vergi: { n: 'Yerel iklim vergisi koy', c: 0, d: 'Meclisten geçir, herkes ödesin.', go: s => { s.trust -= 15; return 'Hukuka aykırı. Vergi ancak kanunla konur (Anayasa m.73). Karar uygulanamadı, para gelmedi, güven düştü. Hukuka uygunluk hedefini bu oyunda kaçırdın.' } },
};
function doM(s, k) { if (s.mv[k] || MV[k].c > s.cash) return null; s.cash -= MV[k].c; s.mv[k] = 1; return MV[k].go(s) }
function endY(s, rnd = Math.random) {
  const L = [];
  if (s.hib) {
    const k = s.hib;
    if (rnd() < (s.mv.hazir ? .8 : .5)) L.push(`Hibeyi kazandın: ${PR[k].n}.`);
    else { s.cash += PR[k].c / 2; delete s.pj[k]; L.push(`Hibe bu yıl çıkmadı: ${PR[k].n}. Ayırdığın para kasaya döndü, başvuru masrafı gitti.`) }
    s.hib = 0;
  }
  for (const k in s.pj) { const j = s.pj[k]; if (!j.done && j.due <= s.y) { j.done = 1; s.pts += PR[k].p; s.rec += j.h == 'eps' ? 5 : PR[k].r; s.trust += 4; L.push(`Tamamlandı: ${PR[k].n}. İklim puanı +${PR[k].p}.`) } }
  if (s.y == 2) { if (s.pj.golge?.done) L.push('Sıcak dalgası geldi. Gölgelik ve ağaçlar insanları korudu.'), s.trust += 5; else s.cash -= 15, s.trust -= 15, L.push('Sıcak dalgası geldi. Gölge yoktu: 15 milyon TL acil gider, güven 15 düştü.') }
  if (s.y == 3) { if (s.pj.yagmur?.done) L.push('Ani sel geldi. Yağmur suyu hattı dayandı.'), s.trust += 5; else s.cash -= 60, s.trust -= 25, L.push('Ani sel geldi. Hat hazır değildi: 60 milyon TL hasar, güven 25 düştü.') }
  const T = pays(s), up = .05 + rnd() * .4; s.old -= 60;
  if (s.debts.some(d => d.fx)) L.push(`Kur bu yıl arttı, yüzde: ${mt(up * 100)}. Dış borcun ve taksidin de o kadar büyüdü.`);
  for (const d of s.debts) { d.left -= d.o * .2; if (d.fx) { d.left *= 1 + up; d.pay *= 1 + up } }
  const net = R - F0 + s.rec - T - (s.y >= 2 ? 15 : 0);
  s.cash += net; s.yi = 0; s.net = net;
  if (s.cash < 0) { s.trust -= 10; L.push('Kasa açık verdi. Ödemeler gecikti, güven 10 düştü.') }
  s.trust = Math.max(0, Math.min(100, s.trust));
  for (const k of ['cash', 'pts']) s[k] = Math.round(s[k]);
  L.push(`Yeni yılın serbest parası, milyon TL (gelirden gider, taksit ve artan maliyet çıkınca): ${mt(net)}.`);
  s.y++; if (s.y > 4) s.over = 1; return L;
}
const win = s => ({ p: s.pts >= 80, w: ways(s).length >= NEED, g: right(s) >= NEEDR, l: !s.mv.vergi, t: s.trust >= 50, b: s.net >= 0 && s.cash >= 0 });

// ---- Gerekçeler / Reasons ----
// Kredi, kazancı taksidin en az yarısını ödüyorsa projeye uyar.
// A domestic loan fits a project if its return pays at least half of the instalment.
const fits = (k, h) => h != 'kredi' || PR[k].r >= PR[k].c * IC / 2;
const earns = 'Projenin kazancı taksidin en az yarısını öder.', short = 'Kazanç taksidin yarısını ödemez, yük bütçeye kalır.';
// [doğru, yanlış, yanlış, yanlış]. Ekranda karışık sırada çıkar. / The first one is right. The screen shuffles them.
const reasons = (k, h) => ({
  oz: ['Kasam yetiyor, borç ve faiz yükü istemiyorum.', 'Kasadan çıkan para yıl sonunda aynen geri gelir.', 'Kendi param da borç stokuma eklenir, sınırı yaklaştırır.', 'Kendi paramı harcarsam faizini bankaya öderim.'],
  kredi: [...(fits(k, h) ? [earns, short] : [short, earns]), 'Kredi borç stokuma eklenmez, borç sınırını etkilemez.', 'Kredi geri ödenmez, gelecek yılları etkilemez.'],
  eps: ['Yatırımı şirket yapar, ben tasarruftan öderim.', 'Tasarrufun tamamı ilk yıldan başlayarak bana kalır.', 'Bu bir hibedir, şirkete hiçbir ödeme yapmam.', 'Yatırımın tamamını kasamdan peşin öderim.'],
  dis: ['Taksit düşük, ama kur yükselirse borcum da büyür.', 'Kur değişse de borcum ve taksidim hep aynı kalır.', 'Yatırım programına girmeden hemen kullanabilirim.', 'Yurt dışından gelen destektir, geri ödemesi yoktur.'],
  hibe: ['Proje para kazandırmaz, geri ödenmeyen kaynak uyar.', 'Başvurmak yeter, hibe kesin çıkar, B planı gerekmez.', 'Projenin kazancı hibenin yıllık taksidini öder.', 'Hibe de faizle geri ödenir ama krediden ucuzdur.'],
  birlik: ['Tesisi komşularla kullanır, maliyeti bölüşürüz.', 'Birlik emir verir, komşular katılmak zorundadır.', 'Birlik bütün maliyeti kendi bütçesinden karşılar.', 'Birlik bunun için komşulardan yeni vergi toplar.'],
})[h];
// Yalnızca hem gerekçesi doğru hem parası uygun projeler sayılır. / Counts projects with a right reason and a fitting source.
const right = s => Object.entries(s.pj).filter(([k, j]) => j.w && fits(k, j.h)).length;

// ---- Ekran / Screen ----
let s;
$('#lamps').innerHTML = '<path d="M326 154h12v44h-12zM346 154h4v12h-4zM362 154h12v44h-12z" fill="#FFE27A" stroke="none"/>' + [[350, 78], [322, 88], [378, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#FFE27A" stroke-width="2.5"/><path d="M${x - 3} ${y + 8}h6v4h-6z" fill="#10233F" stroke="none"/>`).join('');
let dcb;
function dlg(t, b, btn, cb, extra) {
  const d = $('#dl'); dcb = cb;
  d.innerHTML = `<h2>${t}</h2>${b}<div class="row"><button>${btn || 'Tamam'}</button></div>`;
  d.querySelector('button').onclick = () => d.close();
  if (extra) d.querySelector('.row').append(extra);
  if (!d.open) d.showModal();
}
$('#dl').addEventListener('close', () => { const f = dcb; dcb = null; f?.() });
const sub = (k, h) => ({
  oz: `Kasadan gider: ${PR[k].c}`, kredi: `5 yıl, yıllık taksit: ${mt(PR[k].c * IC)}`,
  eps: 'Kasadan 0 gider, tasarrufun azı sana kalır', dis: `Kurla artan yıllık taksit: ${mt(PR[k].c * DIS)}`,
  hibe: `Kasadan gider: ${PR[k].c / 2 + 5}. Şans, yüzde: ${s.mv.hazir ? 80 : 50}`, birlik: `Kasadan gider: ${PR[k].c / 2}`,
})[h];

// Para seçilince önce gerekçe sorulur. Vazgeçilirse hiçbir şey değişmez.
// The game asks for a reason first. Cancelling changes nothing.
function ask(k, h) {
  const R4 = reasons(k, h), back = () => focusOn('#c_' + k);
  dlg('Neden bu para?', `<p>${PR[k].n}, ${HW[h]}. Maliyet ${PR[k].c}, yıllık kazanç ${PR[k].r} milyon TL. ${sub(k, h)}.</p><div class="btns why4"></div>`, 'Vazgeç', back);
  for (const i of shuf([0, 1, 2, 3])) {
    const b = el(`<button class="alt" data-r="${i}">${R4[i]}</button>`);
    b.onclick = () => {
      const m = doP(s, k, h, i == 0); draw();
      dlg(PR[k].n, `<p><b class="${i ? 'bad' : 'good'}">${i ? 'Gerekçe doğru değil.' : 'Doğru gerekçe.'}</b> ${R4[0]}</p>${fits(k, h) ? '' : `<p><b>Dikkat:</b> ${misfit(k)}</p>`}<p>${m}</p>`, 0, back);
    };
    $('#dl .why4').append(b);
  }
  $('#dl .why4 button').focus();
}
const misfit = k => `Yıllık kazanç ${mt(PR[k].r)}, taksit ${mt(PR[k].c * IC)} milyon TL. Bu projeye daha uygun yollar: ${PR[k].h.filter(h => h != 'kredi').map(h => HW[h]).join(', ')}.` + (k == 'atik' ? ' Gerçekte bu projeye tarifeyle geri ödenen uzun vadeli kredi uyar, örneğin İLBANK kredisi. Oyundaki iç kredi beş yıllıktır.' : '');

function draw() {
  for (const k in PR) $('#s_' + k).classList.toggle('off', !s.pj[k]?.done);
  $('#s_atik0').classList.toggle('off', !!s.pj.atik?.done);
  const st = stock(s), w3 = ways(s);
  $('#hy').textContent = Math.min(s.y, 4) + '/4';
  $('#hc').textContent = mt(s.cash); $('#hc').className = s.cash < 0 ? 'bad' : ''; $('#hc2').textContent = `milyon TL. Yıllık taksit: ${mt(pays(s))}`;
  $('#hb').textContent = mt(st); $('#hbb').style.width = Math.min(100, st / 10) + '%'; $('#hbb').style.background = st > 800 ? 'var(--red)' : ''; $('#hb2').textContent = `Sınır ${mt(R)}` + (fxs(s) ? `, dış kredi ayrıca ${mt(fxs(s))}` : '');
  $('#hp').textContent = s.pts; $('#hpb').style.width = s.pts + '%'; $('#ht').textContent = 'Hedef 80. Halkın güveni ' + s.trust;
  $('#hs').textContent = `${w3.length}/${NEED}`; $('#hs2').textContent = w3.length ? w3.map(h => HW[h]).join(', ') : 'Biten projeler sayılır';
  $('#hg').textContent = `Doğru gerekçe ve uygun para: ${right(s)}/${NEEDR}`;
  $('#warn').innerHTML = s.y == 1 ? '<b>Uyarı:</b> İkinci yılın sonunda sıcak dalgası, üçüncü yılın sonunda ani sel bekleniyor.' : s.y == 2 ? '<b>Uyarı:</b> Bu yılın sonunda sıcak dalgası, üçüncü yılın sonunda ani sel bekleniyor.' : s.y == 3 ? '<b>Uyarı:</b> Bu yılın sonunda ani sel bekleniyor.' : '<b>Son yıl.</b> Bu yıl bitmeyen proje puan getirmez.';
  $('#pg').innerHTML = '';
  for (const k in PR) {
    const p = PR[k], j = s.pj[k], c = el(`<div class="card pj ${j?.done ? 'dn' : ''}" id="c_${k}"><h3>${p.n}</h3><p>${p.d}</p><span class="c">${p.c} milyon TL, ${p.p} puan</span></div>`);
    if (j) c.append(el(`<span class="${j.done ? 'good' : 'mut'}">${j.done ? 'Tamamlandı' : j.due > 4 ? 'Dört yıla yetişmiyor' : j.h == 'hibe' ? 'Hibe sonucu bekleniyor' : `Biteceği yıl: ${j.due}`} (${HW[j.h]})</span>`));
    else {
      const b = el('<div class="btns"></div>');
      for (const h of p.h) { const w = s.over ? 'Süre bitti' : why(s, k, h), x = el(`<button ${w ? 'disabled' : ''} data-p="${k}-${h}">${HW[h]}<small>${w || sub(k, h)}</small></button>`); x.onclick = () => ask(k, h); b.append(x) }
      c.append(b);
    }
    $('#pg').append(c);
  }
  $('#mg').innerHTML = '';
  for (const k in MV) {
    const m = MV[k], u = s.mv[k], w = m.c > s.cash, c = el(`<div class="card pj" id="m_${k}"><h3>${m.n}</h3><p>${m.d}</p><div class="btns"><button class="alt" data-m="${k}" ${u || w || s.over ? 'disabled' : ''}>${u ? (k == 'vergi' ? 'Hukuka aykırı bulundu' : 'Yapıldı') : w ? 'Kasa yetmiyor' : m.c ? `Yap, ${m.c} milyon TL` : 'Yap'}</button></div></div>`);
    c.querySelector('button').onclick = () => { const t = doM(s, k); draw(); dlg(m.n, `<p>${t}</p>`, 0, () => focusOn('#m_' + k)) };
    $('#mg').append(c);
  }
  $('#ey').textContent = s.over ? 'Sonucu gör' : `Yılı bitir: ${s.y}`;
}
function fin() {
  const w = win(s), n = w.p + w.w + w.g + w.l + w.t + w.b, r = (o, t) => `<li><b class="${o ? 'good' : 'bad'}">${o ? 'Oldu' : 'Olmadı'}:</b> ${t}</li>`;
  const goals = [[w.p, `İklim puanı (hedef 80): ${s.pts}`], [w.w, `Biten projelerde farklı finansman yolu (hedef 3): ${ways(s).length}`], [w.g, `Hem gerekçesi doğru hem parası uygun proje (hedef 3): ${right(s)}`], [w.l, w.l ? 'Hukuka aykırı vergi denemedin' : 'Meclis kararıyla vergi koymaya çalıştın (Anayasa m.73)'], [w.t, `Halkın güveni (hedef 50): ${s.trust}`], [w.b, `Kasa ve sonraki yılın serbest parası sıfırın altında değil: ${mt(s.cash)}, ${mt(s.net)}`]];
  const tip = !w.l ? 'İpucu: Belediye vergi koyamaz. İsteğe bağlı hizmete ücret koyabilir ve var olan vergiyi daha iyi toplayabilir.' : !w.w ? 'İpucu: Her projeye aynı parayı kullanma. Sözleşme, birlik ve hibe seçeneklerine de bak.' : !w.g ? 'İpucu: Parayı seçmeden önce yıllık kazancı ve taksidi karşılaştır. Kazanç taksidin yarısını ödemiyorsa o kredi projeye uymaz.' : !w.p ? 'İpucu: Kendini geri ödeyen projeyi borçla, para kazandırmayanı hibe ya da kendi paranla yap.' : !w.b ? 'İpucu: Taksitleri topla. Bugünün kredisi gelecek yılın gideridir.' : !w.t ? 'İpucu: Yağmur suyu hattını selden, gölgeliği sıcak dalgasından önce bitir.' : 'Yeni vergi koymadan farklı para kaynaklarını dengeledin.';
  const bad = Object.keys(s.pj).filter(k => !fits(k, s.pj[k].h)).map(k => `<li><b>${PR[k].n}, ${HW.kredi}.</b> ${misfit(k)}</li>`), off = Object.keys(s.pj).filter(k => !s.pj[k].w).map(k => `<li><b>${PR[k].n}, ${HW[s.pj[k].h]}.</b> ${reasons(k, s.pj[k].h)[0]}</li>`);
  const review = (bad.length ? `<h3>Uymayan eşleşmeler</h3><ul id="mis">${bad.join('')}</ul>` : '') + (off.length ? `<h3>Gerekçesi yanlış kalanlar ve doğrusu</h3><ul>${off.join('')}</ul>` : '');
  dlg(n == 6 ? 'Bütçe ustası' : n == 5 ? 'İyi danışman' : n >= 3 ? 'Zor bir dönem' : 'Bütçe tutmadı', `<ul>${goals.map(g => r(...g)).join('')}</ul><p>${tip}</p>${review}`, 'Yeniden oyna', () => { s = newS(); draw(); scrollTo(0, 0); focusOn('#warn') },
    copyButton(() => `Bütçe Ustası ${n}/6. ` + goals.map(g => g[1]).join('. ') + `. Yollar: ${ways(s).map(h => HW[h]).join(', ') || '0'}.`));
}
$('#ey').onclick = () => {
  if (s.over) return fin();
  const y = s.y, L = endY(s); draw();
  dlg(`Yıl sonu ${y}`, `<ul>${L.map(x => `<li>${x}</li>`).join('')}</ul>`, s.over ? 'Sonucu gör' : 'Yeni yıla geç', () => s.over ? fin() : (scrollTo(0, 0), focusOn('#warn')));
};
boot(3, d => { s = d.s || newS(); draw() }, () => ({ s }));
