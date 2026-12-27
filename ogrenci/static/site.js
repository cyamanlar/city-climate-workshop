// © 2026 cyamanlar, MIT
// Dil, düzey, test, slayt ve sözlük davranışları. Dış kaynak yüklemez, veri göndermez.
// Language, level, quiz, slide and glossary behaviour. Loads nothing external and sends no data.
(() => {
const H = document.documentElement, EN = H.lang == 'en', T = (tr, en) => EN ? en : tr;
const store = { get(k) { try { return JSON.parse(localStorage.getItem('ba-' + k)) } catch { return null } }, set(k, v) { try { localStorage.setItem('ba-' + k, JSON.stringify(v)) } catch {} } };
const qa = (s, r = document) => [...r.querySelectorAll(s)];

// Oyunlar da kullanır / also used by the games
window.copyButton = text => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn alt'; b.textContent = T('Sonucu kopyala', 'Copy result');
  b.onclick = async () => {
    const t = text();
    try { await navigator.clipboard.writeText(t); b.textContent = T('Kopyalandı', 'Copied') }
    catch { const a = document.createElement('textarea'); a.value = t; a.readOnly = true; a.style.cssText = 'width:100%;min-height:90px;font:inherit'; a.setAttribute('aria-label', T('Sonuç metni', 'Result text')); b.replaceWith(a); a.select() }
  };
  return b;
};

// Dil: aynı sayfanın aynı bölümüne geç / Language: go to the same section of the same page
store.set('lang', H.lang);
qa('.lang a[data-swap]').forEach(a => a.addEventListener('click', () => { store.set('lang', a.hreflang); if (location.hash) a.hash = location.hash }));

// Düzey / Level
function level(v) { v ? H.dataset.level = v : delete H.dataset.level; store.set('level', v); qa('[data-lv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lv == (v || ''))) }
qa('[data-lv]').forEach(b => b.onclick = () => level(b.dataset.lv)); level(store.get('level') || '');

const wipe = document.getElementById('wipe');
if (wipe) wipe.onclick = () => { try { Object.keys(localStorage).filter(k => k.startsWith('ba-')).forEach(k => localStorage.removeItem(k)); Object.keys(sessionStorage).filter(k => k.startsWith('ba-')).forEach(k => sessionStorage.removeItem(k)) } catch {} wipe.textContent = T('Silindi', 'Deleted'); setTimeout(() => location.reload(), 700) };

// Testler / Quizzes
const qd = document.getElementById('quizdata');
if (qd) {
  const D = JSON.parse(qd.textContent), key = 'quiz-' + D.ch, S = store.get(key) || {}, mix = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
  const count = t => S[t].a.filter(x => x === 0).length;
  const tries = () => `${T('Deneme', 'Attempt')}: ${S.n || 1}. ${T('İlk deneme', 'First attempt')}: ${S.first ?? count('post')}/${D.post.length}.`;
  const draw = t => {
    const box = document.getElementById('q-' + t), Q = D[t]; if (!box) return;
    if (!S[t]) S[t] = { a: Q.map(() => null), o: Q.map(() => mix(3)), done: 0 };
    const s = S[t], show = s.done && (t == 'post' || S.post?.done); box.innerHTML = '';
    if (s.done) {
      const h = document.createElement('div'); h.tabIndex = -1; h.className = 'res';
      let x = `<p class="score">${count(t)}/${Q.length} ${T('doğru', 'correct')}</p>`;
      if (t == 'pre') x += show ? '' : `<p>${T('Bu bir not değil. Doğru yanıtları son testi bitirince burada görürsün. Şimdi bölümü oku.', 'This is not a grade. You will see the correct answers here after the final test. Now read the chapter.')}</p>`;
      else {
        x += `<p>${count(t) >= 6 ? T('Hedefe ulaştın. Hedef 8 soruda 6 doğru.', 'You reached the goal of 6 out of 8.') : T('Hedef 8 soruda 6 doğru. Aşağıdaki nedenleri oku, ilgili bölüme dön ve yeniden dene.', 'The goal is 6 out of 8. Read the reasons below, go back to the section and try again.')}</p>`;
        x += `<p>${tries()}</p>`;
        if (S.pre?.done) { const a = Math.round(count('pre') / D.pre.length * 100), b = Math.round(count('post') / Q.length * 100), f = p => T('%' + p, p + '%'); x += `<div class="cmp"><span>${T('Ön test', 'Pre-test')}</span><i style="width:${Math.max(a, 2)}%"></i><b>${f(a)}</b><span>${T('Son test', 'Final test')}</span><i style="width:${Math.max(b, 2)}%"></i><b>${f(b)}</b></div><p class="mut">${T('İki testin soruları farklıdır. Bu karşılaştırma bir ipucudur, kesin ölçüm değildir.', 'The two tests have different questions. The comparison is a hint, not an exact measurement.')}</p>` }
      }
      h.innerHTML = x; box.append(h);
    }
    const form = document.createElement('form');
    Q.forEach((q, i) => {
      const f = document.createElement('fieldset'); f.disabled = !!s.done;
      const g = document.createElement('legend'); g.textContent = `${i + 1}. ${q[0]}`; f.append(g);
      s.o[i].forEach(k => {
        const l = document.createElement('label'), r = document.createElement('input'), p = document.createElement('span'); r.type = 'radio'; r.name = t + i; r.required = true; r.checked = s.a[i] === k;
        r.onchange = () => { s.a[i] = k; store.set(key, S) }; p.textContent = q[1 + k]; l.append(r, p);
        if (show && (k == 0 || s.a[i] === k)) { const m = document.createElement('span'); m.className = 'tag ' + (k ? 'bad' : 'good'); m.textContent = k ? T('Senin yanıtın', 'Your answer') : T('Doğru', 'Correct'); l.classList.add(k ? 'w' : 'r'); l.append(m) }
        f.append(l);
      });
      if (show) { const w = document.createElement('p'); w.className = 'why'; w.textContent = `${q[4]} (${q[5]})`; f.append(w) }
      form.append(f);
    });
    const row = document.createElement('div'); row.className = 'row'; const b = document.createElement('button'); b.className = 'btn';
    if (!s.done) { b.textContent = T('Bitir ve sonucu gör', 'Finish and see the result'); row.append(b) }
    else { b.type = 'button'; b.className = 'btn alt'; b.textContent = T('Yeniden dene', 'Try again'); b.onclick = () => { delete S[t]; store.set(key, S); draw(t); box.querySelector('input').focus() }; row.append(b); if (t == 'post') row.append(copyButton(() => `${T("Kent ve İklim Atölyesi", "City and Climate Workshop")}, ${T('Bölüm', 'Chapter')} ${D.ch}. ` + (S.pre?.done ? `${T('Ön test', 'Pre-test')}: ${count('pre')}/${D.pre.length}. ` : '') + `${T('Son test', 'Final test')}: ${count('post')}/${Q.length}. ${tries()}`)) }
    form.append(row);
    form.onsubmit = e => { e.preventDefault(); s.done = 1; if (t == 'post') { S.n = (S.n || 0) + 1; S.first ??= count('post') } store.set(key, S); draw(t); if (t == 'post' && S.pre?.done) draw('pre'); const r = box.querySelector('.res'); r.focus({ preventScroll: true }); box.scrollIntoView({ block: 'start' }) };
    box.append(form);
  };
  draw('pre'); draw('post');
}

// Slaytlar / Slides
const deck = document.getElementById('deck');
if (deck) {
  const B = qa('.slidebox', deck), out = document.getElementById('pos'), all = document.getElementById('all'), nb = document.getElementById('notes'); let i = 0;
  document.getElementById('bar').hidden = false;
  const go = (n, push = 1) => { i = Math.max(0, Math.min(B.length - 1, n)); B.forEach((b, j) => b.classList.toggle('on', j == i)); out.textContent = `${i + 1}/${B.length}`; document.getElementById('prev').disabled = i == 0; document.getElementById('next').disabled = i == B.length - 1; if (push) history.replaceState(null, '', '#' + B[i].id) };
  const find = () => B.findIndex(b => '#' + b.id == location.hash);
  const mode = one => { deck.classList.toggle('one', one); all.textContent = one ? T('Tümünü göster', 'Show all') : T('Tek tek göster', 'One at a time'); qa('.step1').forEach(x => x.hidden = !one) };
  mode(true); go(Math.max(0, find()), 0);
  document.getElementById('prev').onclick = () => go(i - 1); document.getElementById('next').onclick = () => go(i + 1); all.onclick = () => mode(!deck.classList.contains('one'));
  nb.onclick = () => { const on = nb.getAttribute('aria-pressed') != 'true'; nb.setAttribute('aria-pressed', on); qa('.sn').forEach(n => n.hidden = !on) };
  addEventListener('hashchange', () => { const n = find(); if (n >= 0) go(n, 0) });
  addEventListener('keydown', e => { if (!deck.classList.contains('one') || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key == 'ArrowRight' || e.key == 'PageDown') { go(i + 1); e.preventDefault() } if (e.key == 'ArrowLeft' || e.key == 'PageUp') { go(i - 1); e.preventDefault() } });
}

// Sözlük / Glossary
const find = document.getElementById('find');
if (find) find.oninput = () => { const l = EN ? 'en' : 'tr', v = find.value.toLocaleLowerCase(l).trim(); let n = 0; qa('.gl>div').forEach(d => { d.hidden = !d.textContent.toLocaleLowerCase(l).includes(v); n += !d.hidden }); document.getElementById('found').textContent = `${n} ${T('terim', n == 1 ? 'term' : 'terms')}` };
})();
