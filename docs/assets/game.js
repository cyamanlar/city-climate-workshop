// © 2026 cyamanlar, MIT
// Oyunların ortak yardımcıları / Helpers shared by the games
const $ = s => document.querySelector(s);
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild };
let calm;   // sistem ayarı ya da panel hareketi kapatır / the system setting or the panel stops motion
const setCalm = () => { calm = matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.hasAttribute('data-still-on') };
setCalm(); document.addEventListener('a11ychange', setCalm);
const LANG = document.documentElement.lang;
const mt = x => Math.round(x).toLocaleString(LANG == 'tr' ? 'tr-TR' : 'en-US');
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
// Klavye ve ekran okuyucu yeni soruya geçsin diye odağı taşır.
// Moves focus so that keyboards and screen readers continue at the new question.
const focusOn = s => { const e = typeof s == 'string' ? $(s) : s; if (!e) return; if (!e.matches('button,a')) e.tabIndex = -1; e.focus({ preventScroll: true }) };

function person(o) {
  const { s = '#E8B98F', h = '#2A2230', c = '#1446A0', p = '#10233F', hat = '', x = '' } = o;
  return `<svg viewBox="0 0 80 150" aria-hidden="true"><ellipse cx="40" cy="146" rx="24" ry="4" fill="#0004"/><g class="legs"><rect x="27" y="100" width="11" height="42" rx="5" fill="${p}"/><rect x="42" y="100" width="11" height="42" rx="5" fill="${p}"/></g><path d="M18 74q2-20 22-20t22 20v34H18z" fill="${c}"/><rect x="11" y="66" width="11" height="36" rx="5.5" fill="${c}"/><rect x="58" y="66" width="11" height="36" rx="5.5" fill="${c}"/><circle cx="16" cy="104" r="6" fill="${s}"/><circle cx="64" cy="104" r="6" fill="${s}"/><circle cx="40" cy="32" r="20" fill="${s}"/><path d="M19 32q-2-24 21-24t21 24q-6-13-21-13t-21 13z" fill="${h}"/><circle cx="33" cy="34" r="2.6" fill="#10233F"/><circle cx="47" cy="34" r="2.6" fill="#10233F"/><path d="M34 43q6 4 12 0" fill="none" stroke="#10233F" stroke-width="2.4" stroke-linecap="round"/>${hat}${x}</svg>`;
}

// Oyun durumu yalnızca bu sekmede tutulur. Dil değişince oyun kaldığı yerden sürer.
// Game state lives in this tab only, so switching language keeps your place.
function boot(id, start, snap) {
  const key = 'ba-game-' + id;
  let d = {};
  try { d = JSON.parse(sessionStorage.getItem(key)) || {} } catch {}
  addEventListener('pagehide', () => { try { sessionStorage.setItem(key, JSON.stringify(snap())) } catch {} });
  start(d);
}
