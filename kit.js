/* The shared frame of the small learning sites: front page, play page, cards, sound, saving and keys.
   A site sets SITE and brings its own game. Plain copies live in ran-je-jik, han-call-center, je-pen-ni and sang-kai-dern. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = (l) => l[rnd(0, l.length - 1)], clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const shuffle = (l) => { l = [...l]; for (let i = l.length; i > 1;) { const j = rnd(0, --i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const TOUCH = matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches;

/* ---------- save ---------- */
let save = { v: 1, done: {}, best: 0, sound: true };
try { const s = JSON.parse(localStorage.getItem(SITE.id)); if (s && typeof s === 'object') save = { ...save, ...s }; } catch {}
if (!save.done || typeof save.done !== 'object') save.done = {}; save.best = +save.best || 0;
const store = () => { try { localStorage.setItem(SITE.id, JSON.stringify(save)); } catch {} };
const isDone = (i) => save.done[i] !== undefined && save.done[i] !== null;

/* ---------- sound ---------- */
let ac;
function tone(f, at = 0, len = 0.12, type = 'triangle', vol = 0.16, to = f) {
  if (!save.sound) return; try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { return; }
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
}
const snd = { tap: () => tone(520, 0, 0.05, 'triangle', 0.08), ok: () => { tone(660); tone(880, 0.09, 0.18); }, bad: () => tone(220, 0, 0.32, 'sawtooth', 0.1, 90), cluck: () => { tone(700, 0, 0.06, 'square', 0.05, 420); tone(900, 0.08, 0.1, 'square', 0.05, 500); }, win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22)), lose: () => [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.26)) };

/* ---------- drawing helpers ---------- */
const rect = (x, y, w, h, f, r = 0, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const words = (t, x, y, s, f = INK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="${a}" class="w">${t}</text>`;
const hen = (o) => actor('ก', { hat: 'comb', tail: INK, cls: 'star', leg: 0.26, ...o });
const goose = (o) => actor('ห', { fill: PAPER, legs: RED, hat: 'bowler', brow: 'mad', leg: 0.26, ...o });
const sceneSVG = (art, box = '0 0 1000 330', floor = 272) => `<svg viewBox="${box}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${floor ? rect(-1500, floor, 4000, 400, INK) : ''}${art}</svg>`;

/* ---------- pages ---------- */
const home = $('#home'), play = $('#play'); let G = null, shownAt = 0;
const TAGS = SITE.tags || ['รุ่ง', 'พอไหว', 'พัง'];
const nextUndone = () => { const i = SITE.eps.findIndex((_, k) => !isDone(k)); return i; };
function onward() { const i = nextUndone(); return i < 0 ? [SITE.after.label, SITE.after.go] : [Object.keys(save.done).length ? `ต่อ${SITE.unit}ที่ ${i + 1}` : SITE.begin, () => SITE.start(i)]; }
function stop() { if (G) { clearInterval(G.timer); (G.later || []).forEach(clearTimeout); } G = null; }
/* a timer that dies with the round it belongs to */
function later(ms, f) { const g = G; if (!g) return; (g.later ??= []).push(setTimeout(() => { if (G === g) f(); }, ms)); }
function renderHome() {
  stop(); play.className = ''; play.hidden = true; play.innerHTML = ''; home.hidden = false; const n = nextUndone(), count = SITE.eps.filter((_, i) => isDone(i)).length;
  home.innerHTML = `<header class="hero stage" style="--d:.1;--p:.5;background:${SITE.wall}"><div class="hero-in"><div class="pitch"><h1>${SITE.title}</h1><p>${SITE.pitch}</p><div class="acts"><button class="btn big" id="go">${onward()[0]} <kbd>Enter</kbd></button></div></div><div class="art">${sceneSVG(SITE.hero(), '0 0 560 380', 330)}</div></div></header>
  <main><h2>${SITE.head}</h2><p class="sub">${count ? `ผ่านแล้ว ${count} จาก ${SITE.eps.length}` : SITE.sub}</p>
  <div class="eps">${SITE.eps.map((e, i) => `<button class="ep ${i === n ? 'next' : ''}" data-i="${i}"><div class="thumb stage" style="--d:.1;--p:.5;background:${e.wall}">${sceneSVG(e.art())}${isDone(i) ? `<span class="tag g${save.done[i]}">${TAGS[save.done[i]]}</span>` : `<span class="tag">${SITE.unit}ที่ ${i + 1}</span>`}</div><div class="in"><h3>${e.name}</h3><p>${e.sub}</p></div></button>`).join('')}</div>${SITE.more ? SITE.more() : ''}</main>
  <footer><p>ความคืบหน้าเก็บไว้ในเบราว์เซอร์นี้เท่านั้น</p><nav><a href="../thira-learning/${location.protocol === 'file:' ? 'index.html' : ''}">วิชาอื่นใน Thira Learning</a><a href="https://github.com/thiraphat-ps-dev/${SITE.id}">โค้ดของเว็บนี้</a></nav></footer>`;
  $('#go').onclick = () => onward()[1](); $$('.ep[data-i]').forEach((b) => (b.onclick = () => SITE.start(+b.dataset.i))); SITE.wire?.(); wake(home);
}
/* the play page: a stage on top, the game's own desk below */
function openPlay(title, wall, art, desk) {
  stop(); home.hidden = true; play.hidden = false; scrollTo(0, 0); document.activeElement?.blur();
  play.innerHTML = `<div class="top"><button class="s" id="back">กลับ</button><div class="name">${title}</div><div class="stat" id="stA"></div><div class="stat" id="stB"></div><button class="s" id="snd"></button></div><div class="stage" id="stage" style="background:${wall};--d:0;--p:.4">${art}<div class="prog"><i></i></div></div><div class="desk" id="desk">${desk}</div>`;
  $('#back').onclick = renderHome; const lab = () => ($('#snd').textContent = save.sound ? 'ปิดเสียง' : 'เปิดเสียง'); lab(); $('#snd').onclick = (e) => { save.sound = !save.sound; store(); lab(); e.target.blur(); }; fit(); wake(play);
}
/* short wide stages show the whole scene; narrow ones close in on the middle, a little to the left */
function fit() { if (SITE.ownFit) return; const s = $('#stage'), v = s && $('svg', s); if (!v) return; const wide = s.clientWidth / s.clientHeight; v.setAttribute('viewBox', wide < 1.75 ? SITE.narrow || '150 0 570 330' : wide < 2.2 ? '0 0 880 330' : '0 0 1000 330'); v.setAttribute('preserveAspectRatio', `xMidYMax ${wide > 3 || wide < 1.75 ? 'meet' : 'slice'}`); }
new ResizeObserver(() => fit()).observe(play);
const mood = (d) => $('#stage')?.style.setProperty('--d', clamp(d, 0, 1).toFixed(2));
const prog = (p) => { const i = $('.prog i'); if (i) i.style.width = p * 100 + '%'; };
function flash(cls, ms) { const s = $('#stage'); if (!s) return; s.classList.remove('bad', 'cheer'); void s.offsetWidth; s.classList.add(cls); setTimeout(() => s.classList.remove(cls), ms); }
/* a speech bubble over the stage: who is l or r */
function say(who, html, cls = '') { $(`.say.${who}`)?.remove(); if (html) $('#stage')?.insertAdjacentHTML('beforeend', `<div class="say ${who} ${cls}" role="status">${html}</div>`); }
function overlay(html) { closeOverlay(); play.insertAdjacentHTML('beforeend', `<div class="over"><div class="card" role="dialog" aria-modal="true">${html}</div></div>`); wake($('.over')); shownAt = performance.now(); }
function closeOverlay() { $('.over')?.remove(); document.activeElement?.blur(); }
function intro(h, body, label, go) { overlay(`<div class="in"><h2>${h}</h2>${body}<div class="acts"><button class="btn" data-main>${label} <kbd>Enter</kbd></button></div></div>`); $('[data-main]').onclick = () => { closeOverlay(); go(); }; }
/* the result card; g: 0 good, 1 fair, 2 bad */
function finish(i, g, { h, p, nums = [], extra = '', art = '', wall = SITE.wall, again }) {
  if (G) G.over = true; if (i !== null) { save.done[i] = isDone(i) ? Math.min(save.done[i], g) : g; store(); } snd[g < 2 ? 'win' : 'lose']();
  const n = i !== null && i + 1 < SITE.eps.length ? i + 1 : null;
  overlay(`${art ? `<div class="thumb stage" style="--d:${[0, 0.4, 0.9][g]};--p:.5;background:${wall}">${sceneSVG(art)}</div>` : ''}<div class="in"><h2>${h}</h2><p>${p}</p><div class="nums">${nums.map(([v, t]) => `<div><b>${v}</b>${t}</div>`).join('')}</div>${extra}<div class="acts">${n !== null ? `<button class="btn" id="nx" data-main="end">${SITE.unit}ต่อไป ${SITE.eps[n].name} <kbd>Enter</kbd></button>` : ''}<button class="btn ${n !== null ? 'alt' : ''}" id="again" ${n === null ? 'data-main="end"' : ''} data-key="KeyR">เล่นอีกรอบ <kbd>${n === null ? 'Enter' : 'R'}</kbd></button><button class="btn alt" id="hm">กลับหน้าแรก</button></div></div>`);
  if (n !== null) $('#nx').onclick = () => SITE.start(n); $('#again').onclick = again || (() => SITE.start(i)); $('#hm').onclick = renderHome;
}

/* ---------- keys: Enter goes on, R again, Esc home ---------- */
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const enter = /Enter$/.test(e.code), focus = document.activeElement?.closest?.('button,a,input');
  if (!home.hidden) { if (enter && !focus && !e.repeat) { e.preventDefault(); $('#go').click(); } return; }
  if (e.key === 'Escape') return renderHome();
  const o = $('.over');
  if (o) { const b = enter || e.code === 'Space' ? $('[data-main]', o) : $(`[data-key="${e.code}"]`, o); if (!b || (focus && o.contains(focus) && (enter || e.code === 'Space'))) return; e.preventDefault(); if (e.code === 'Space' && b.dataset.main === 'end') return; if (!e.repeat && performance.now() - shownAt > 500) b.click(); return; }
  if (focus && (enter || e.code === 'Space') && !focus.dataset.pass) return;
  if (G && !G.over && SITE.key?.(e)) e.preventDefault();
});
/* letters are traced from the font, so wait for it (3 s at most) */
function boot() { Promise.race([document.fonts.load('700 100px Mitr', 'กdB').catch(() => {}), new Promise((r) => setTimeout(r, 3000))]).then(renderHome); }
boot();
