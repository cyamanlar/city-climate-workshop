// © 2026 cyamanlar, MIT
// Erişilebilirlik paneli. Ayarlar yalnızca bu tarayıcıda kalır, hiçbir yere gönderilmez.
// Accessibility panel. Settings stay in this browser and are never sent.
(() => {
const root = document.documentElement, box = document.getElementById('a11y'), btn = box.querySelector('button'), panel = document.getElementById('a11y-panel');
const both = box.hasAttribute('data-both');   // dil seçme sayfası iki dillidir / the language page is bilingual
const words = {
  en: { legend: 'Show this page my way', size: 'Text size', contrast: 'High contrast', spacing: 'More space between letters and lines', still: 'Stop animations', plain: 'Plain language', tables: 'Open the data table of every chart', reset: 'Reset' },
  tr: { legend: 'Sayfayı bana göre göster', size: 'Yazı boyutu', contrast: 'Yüksek kontrast', spacing: 'Harf ve satır arasını aç', still: 'Hareketi durdur', plain: 'Sade dil', tables: 'Her grafiğin veri tablosunu aç', reset: 'Sıfırla' }
};
const t = k => both ? `<span>${words.tr[k]} <span lang="en">/ ${words.en[k]}</span></span>` : `<span>${(words[root.lang] || words.en)[k]}</span>`;
let s = {};
try { s = JSON.parse(localStorage.getItem('a11y')) || {} } catch {}
const has = q => document.querySelector(q);
function apply(save) {
  root.style.fontSize = s.size > 100 ? s.size + '%' : '';
  root.style.setProperty('--zoom', s.size > 100 ? s.size / 100 : 1);
  root.toggleAttribute('data-size-on', s.size > 100);
  for (const k of ['contrast', 'spacing', 'still', 'plain']) root.toggleAttribute('data-' + k + '-on', !!s[k]);
  document.querySelectorAll('details[data-chart-table]').forEach(d => { d.open = !!s.tables });
  if (s.still) document.querySelectorAll('video,audio').forEach(m => m.pause());
  if (save) try { localStorage.setItem('a11y', JSON.stringify(s)) } catch {}
  document.dispatchEvent(new CustomEvent('a11ychange', { detail: { ...s } }));
}
function draw() {
  const keys = ['contrast', 'spacing', 'still', has('[data-plain]') && 'plain', has('[data-chart-table]') && 'tables'].filter(Boolean);
  panel.innerHTML = `<fieldset><legend>${t('legend')}</legend><label>${t('size')} <select>${[100, 125, 150, 200].map(v => `<option value="${v}">${v}%</option>`).join('')}</select></label>` +
    keys.map(k => `<label><input type="checkbox" data-key="${k}"> ${t(k)}</label>`).join('') + `<button type="button">${t('reset')}</button></fieldset>`;
  const sel = panel.querySelector('select'), boxes = panel.querySelectorAll('input');
  const sync = () => { sel.value = s.size || 100; boxes.forEach(b => { b.checked = !!s[b.dataset.key] }) };
  sel.onchange = () => { s.size = +sel.value; apply(1) };
  boxes.forEach(b => { b.onchange = () => { s[b.dataset.key] = b.checked; apply(1) } });
  panel.querySelector('button').onclick = () => { s = {}; apply(1); sync() };
  sync();
}
const open = on => { panel.hidden = !on; btn.setAttribute('aria-expanded', on) };
btn.onclick = () => open(panel.hidden);
box.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus() } });
box.hidden = false;
apply();   // sayfa çizilmeden önce, yanıp sönme olmasın / before the page is painted, to avoid a flash
document.addEventListener('DOMContentLoaded', () => { draw(); apply() });
})();
