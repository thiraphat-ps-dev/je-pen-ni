/* The debt is a goose, and he grows with it. Each month: split the money that is left, press Enter, live with the result. */
const size = (n) => (n <= 0 ? 0 : (n < 30000 ? clamp(64 + Math.sqrt(n) * 0.9, 80, 214) : Math.min(330, 214 + (n - 30000) / 260)));
const jar = (n, x = 700) => { const k = Math.min(24, Math.ceil(n / 700)); return `<g transform="translate(${x} 274)">${rect(-48, -124, 96, 124, PAPER, 12, 'opacity=".6"')}${Array.from({ length: k }, (_, i) => `<ellipse cx="${-24 + (i % 4) * 16}" cy="${-13 - Math.floor(i / 4) * 18}" rx="12" ry="8" fill="${YOLK}" stroke="#b98f00" stroke-width="3"/>`).join('')}${rect(-54, -136, 108, 16, RED, 5)}</g>`; };
const debtor = (n, x = 130, m) => (n > 0 ? goose({ x, y: 288, h: size(n), mood: m || (n > 14000 ? 'scold' : 'wait'), hold: 'bill' }) : '');
const jik = (m, x = 505) => hen({ x, y: 288, h: 150, mood: m });
const pic = (n, m, s) => () => `${debtor(n, 150)}${jik(m)}${jar(s, 740)}`;
const arts = [pic(3000, 'flirt', 700), pic(9000, 'sleepy', 1400), () => `${goose({ x: 60, y: 288, h: 100, mood: 'sell' })}${goose({ x: 190, y: 288, h: 150, mood: 'wait' })}${goose({ x: 350, y: 288, h: 190, mood: 'scold' })}${jik('scared', 600)}`, () => `<g transform="rotate(-10 230 280)">${rect(170, 100, 116, 172, PAPER, 8)}${rect(170, 158, 116, 7, INK)}${rect(258, 116, 8, 28, INK)}${words('x', 206, 142, 34)}${words('x', 236, 142, 34)}</g>${jik('scared')}${jar(2800, 740)}`, () => `${rect(170, 170, 90, 100, RED, 5)}<path d="M192 172v-22a23 23 0 0 1 46 0v22" fill="none" stroke="${INK}" stroke-width="9"/>${rect(280, 200, 70, 70, PAPER, 5)}<path d="M298 202v-16a17 17 0 0 1 34 0v16" fill="none" stroke="${INK}" stroke-width="8"/>${jik('flirt')}`, () => `${rect(190, 140, 124, 132, PAPER, 8)}<circle cx="252" cy="214" r="40" fill="#7fccf3" stroke="${INK}" stroke-width="8"/>${rect(204, 152, 34, 10, RED, 3)}${jik('bath')}`, () => `${jar(8000, 260)}${jar(15000, 380)}${jik('hop', 540)}`, () => `${debtor(26000, 120, 'scold')}${jik('bold', 560)}${jar(5600, 790)}`];
const B = (n) => Math.round(n).toLocaleString('th-TH');
const SITE = {
  id: 'je-pen-ni', unit: 'ตอน', title: 'เจ๊<em>เป็นหนี้</em>', wall: '#8fd6b0', begin: 'เริ่มจากยืมพันเดียว', narrow: '80 0 680 330',
  pitch: 'หนี้ของเจ๊คือห่าน ยิ่งค้างยิ่งตัวโต ช่วยแบ่งเงินเดือนให้หน่อยว่าเดือนนี้จ่ายใครก่อน เก็บเท่าไร แล้วเหลือให้เจ๊เที่ยวไหม',
  head: 'เรื่องเงิน 8 ตอน', sub: 'ดอกเบี้ย บัตรเครดิต เงินสำรอง และการออม คิดเลขให้หมด คุณแค่ตัดสินใจ', tags: ['เป็นไท', 'พอหายใจ', 'ห่านอ้วน'],
  hero: () => `${goose({ x: 24, y: 338, h: 236, mood: 'scold', hold: 'bill' })}${hen({ x: 350, y: 338, h: 128, mood: 'bold' })}`,
  eps: YEARS.map((y, i) => ({ ...y, art: arts[i] })), after: { label: 'อยู่ให้รอด', go: () => survive() }, start: (i) => openYear(i),
  more: () => `<section class="bonus"><div class="thumb stage" style="--d:.7;--p:.5;background:#ffb27a">${sceneSVG(`${debtor(40000, 90, 'scold')}${jik('hot', 600)}`)}</div><div class="in"><h2>อยู่ให้รอด</h2><p>ทุกเดือนมีเรื่อง ของพังบ้าง คนชวนบ้าง อยู่ให้ได้นานที่สุดก่อนหนี้แตะ 30,000</p>${save.best ? `<p><b>สถิติ ${save.best} เดือน</b></p>` : ''}<button class="btn" id="sv">เริ่มเดือนแรก</button></div></section><p class="note">ตัวละครและตัวเลขรายได้แต่งขึ้น เพดานดอกเบี้ย (กู้ยืมกันเอง 15% ต่อปี บัตรเครดิต 16% บัตรกดเงินสด 25%) และยอดขั้นต่ำบัตรเครดิต 8% เป็นข้อมูลเมื่อธันวาคม 2569 เกมนี้สอนพื้นฐาน ไม่ใช่คำแนะนำการเงินเฉพาะตัว ถ้าหนี้เริ่มหนัก คุยกับเจ้าหนี้เรื่องปรับโครงสร้างหนี้ตั้งแต่เนิ่น ๆ</p>`,
  wire: () => ($('#sv').onclick = survive), key: (e) => gameKey(e),
};
function stageFor(title, wall) { openPlay(title, wall, sceneSVG('<g id="who"></g><g id="hen"></g><g id="jar"></g>'), '<div id="body"></div><div class="acts" id="acts"></div>'); }
function paint(m) { const n = owed(G.s); $('#who').innerHTML = debtor(n); $('#hen').innerHTML = jik(m || (G.s.joy < 25 ? 'hot' : n > 15000 ? 'scared' : G.s.joy > 70 ? 'hop' : 'cheeky')); $('#jar').innerHTML = jar(G.s.save, 760); wake($('#stage')); mood(clamp(n / 30000, 0, 1)); fit(); }
/* ---------- a chapter: guess first, then live it ---------- */
function openYear(i) {
  const c = YEARS[i]; stageFor(c.name, c.wall); G = { mode: 'ask', i, c, s: born(c), sel: 0 }; paint('wait'); const [q, a] = c.ask;
  $('#body').innerHTML = `<h2 class="q">${q}</h2><div class="pick">${a.map((t, k) => `<button class="btn alt" data-pick="${k}"><kbd>${k + 1}</kbd> ${t}</button>`).join('')}</div><div id="why"></div>`; $$('[data-pick]').forEach((b) => (b.onclick = () => guess(+b.dataset.pick))); $('#stA').textContent = 'เดาก่อน'; fit();
}
function guess(k) {
  if (G.told) return; G.told = true; G.since = performance.now(); const [, , r, why] = G.c.ask, ok = k === r; snd[ok ? 'ok' : 'bad'](); flash(ok ? 'cheer' : 'bad', 500); $$('[data-pick]').forEach((b, n) => { b.disabled = true; b.classList.toggle('yes', n === r); b.classList.toggle('no', n === k && !ok); });
  $('#why').innerHTML = `<p class="tip">${ok ? '' : 'ไม่ใช่ '}${why}</p><p class="goal"><b>เป้าของตอนนี้</b> ${G.c.goal}</p>`; if (G.i === 0) { let n = 500; $('#hen').innerHTML = jik('scared'); wake($('#hen')); const up = () => { if (!G.told || G.mode !== 'ask') return; n *= 1.5; $('#who').innerHTML = goose({ x: 130, y: 288, h: size(n), mood: 'scold', hold: 'bill' }); wake($('#who')); tone(160 + n / 40, 0, 0.1, 'square', 0.04); if (n < 14000) later(230, up); }; up(); }
  $('#acts').innerHTML = '<button class="btn" id="go2">เริ่มเดือนแรก <kbd>Enter</kbd></button>'; $('#go2').onclick = begin; fit();
}
function begin() { G.mode = 'plan'; G.told = false; newMonth(); }
const offer = () => (G.endless ? G.now : G.c.offers?.[G.s.m]);
function newMonth() {
  if (!G.endless && G.s.m > G.c.months) return yearEnd(); if (G.endless) deal(); say('l', ''); say('r', ''); prog(G.endless ? 0 : (G.s.m - 1) / G.c.months); const o = offer();
  if (o && !G.took) { G.mode = 'offer'; paint('wait'); stats(); $('#body').innerHTML = `<h2 class="q">${o[0]}</h2><div class="pick">${o[1].map((x, k) => `<button class="btn alt" data-pick="${k}"><kbd>${k + 1}</kbd> ${x[0]}</button>`).join('')}</div>`; $('#acts').innerHTML = `<span class="sub">ในโหลมี ${B(G.s.save)} บาท ถ้าไม่พอ ส่วนที่ขาดยืมห่าน</span>`; $$('[data-pick]').forEach((b) => (b.onclick = () => take(+b.dataset.pick))); fit(); return; }
  plan();
}
function take(k) { const o = offer()[1][k]; if (!o || G.mode !== 'offer') return; const s = copy(G.s); o[1](s); s.save = Math.max(0, s.save); s.joy = clamp(s.joy, 1, 100); G.s = s; G.took = true; snd.tap(); plan(); if (o[2]) say('r', o[2]); }
function plan() {
  G.mode = 'plan'; G.pay = {}; G.sel = 0; let left = G.c.free; for (const d of G.s.debts) { G.pay[d.id] = Math.min(left, minDue(d)); left -= G.pay[d.id]; } G.pay.fun = Math.min(left, 200); paint(); table();
}
const rows = () => [...G.s.debts.map((d) => ({ id: d.id, name: d.name, info: `ค้าง ${B(d.bal)}`, more: d.rate ? `เดือนนี้ดอก ${B(d.bal * d.rate)}` : 'ไม่มีดอกเพิ่ม', max: due(d), min: minDue(d) })), { id: 'fun', name: 'ให้เจ๊เที่ยว', info: `ความสุข ${Math.round(G.s.joy)}`, more: G.s.joy <= 28 ? 'ใกล้ทนไม่ไหวแล้ว' : 'ลดเองทุกเดือน', max: 3000, joy: 1 }];
const left = () => G.c.free - Object.values(G.pay).reduce((a, b) => a + b, 0);
const stats = () => { $('#stA').textContent = G.endless ? `เดือนที่ ${G.s.m}` : `เดือน ${Math.min(G.s.m, G.c.months)}/${G.c.months}`; $('#stB').textContent = `หนี้ ${B(owed(G.s))}`; };
function table() {
  const L = left(), after = G.s.save + L; stats();
  $('#body').innerHTML = `${G.endless ? '' : `<p class="goal"><b>เป้า</b> ${G.c.goal}</p>`}<div class="rows">${rows().map((r, k) => `<div class="row ${k === G.sel ? 'on' : ''}" data-r="${k}"><span class="nm"><b>${r.name}</b><small>${r.info} ${r.more}</small></span><button tabindex="-1" data-d="-1" aria-label="ลด">−</button><span class="amt">${B(G.pay[r.id] || 0)}</span><button tabindex="-1" data-d="1" aria-label="เพิ่ม">+</button><button tabindex="-1" class="all" data-d="9">${r.joy ? '' : 'จ่ายหมด'}</button></div>`).join('')}<div class="row jar"><span class="nm"><b>เข้าโหลเงินเก็บ</b><small>ตอนนี้มี ${B(G.s.save)} หลังเดือนนี้ ${B(after)}</small></span><span></span><span class="amt ${L < 0 ? 'neg' : ''}">${L < 0 ? '−' : '+'}${B(Math.abs(L))}</span></div></div>`;
  $('#acts').innerHTML = '<button class="btn" id="end">จบเดือน <kbd>Enter</kbd></button><span class="sub keys">ลูกศรขึ้นลงเลือกแถว ซ้ายขวาปรับเงิน</span>'; $('#end').onclick = endMonth;
  $$('.row[data-r]').forEach((el) => (el.onclick = (e) => { G.sel = +el.dataset.r; const b = e.target.closest('[data-d]'); b ? move(+b.dataset.d) : table(); })); fit();
}
function move(d) {
  const r = rows()[G.sel], cur = G.pay[r.id] || 0, room = left() + G.s.save; let v = d === 9 ? r.max : d > 0 ? Math.floor(cur / 100 + 1e-6) * 100 + (r.joy ? 100 : 200) : Math.ceil(cur / 100 - 1e-6) * 100 - (r.joy ? 100 : 200); v = clamp(v, 0, Math.min(r.max, cur + room)); if (v === cur) tone(200, 0, 0.06); else snd.tap(); G.pay[r.id] = Math.round(v); table();
}
function endMonth() {
  if (G.mode !== 'plan') return; const was = owed(G.s), { s, notes } = month(G.s, G.c, G.pay), now = owed(s); G.s = s; G.took = false; G.mode = 'note'; G.since = performance.now(); const good = now < was || (!now && !notes.some((n) => /เครียด|ยืมห่าน/.test(n)));
  snd[good ? 'ok' : 'bad'](); flash(good ? 'cheer' : 'bad', 600); paint(); stats(); say('l', now > was ? `โตขึ้น ${B(now - was)} บาท ขอบคุณที่เลี้ยงดู` : was && !now ? '' : now ? pick(['ผอมลงนะเนี่ย', 'เดือนหน้าเจอกัน', 'จ่ายเก่งจัง ไม่ดีเลย']) : '', now > was ? 'angry' : '');
  if (G.endless && now >= 30000) { later(1400, surviveEnd); }
  $('#body').innerHTML = `<div class="report"><h2 class="q">${notes[0] || (now > was ? 'ห่านโตขึ้นอีกแล้ว' : now ? 'ผ่านไปอีกเดือน' : 'เดือนนี้สงบดี')}</h2>${notes.slice(1).map((n) => `<p>${n}</p>`).join('')}<div class="nums"><div><b>${B(now)}</b>หนี้ทั้งหมด</div><div><b>${B(s.save)}</b>ในโหล</div><div><b>${B(s.interest)}</b>ดอกที่เสียไปแล้ว</div><div><b>${Math.round(s.joy)}</b>ความสุข</div></div></div>`;
  $('#acts').innerHTML = `<button class="btn" id="end">${!G.endless && s.m > G.c.months ? 'ดูผล' : 'เดือนต่อไป'} <kbd>Enter</kbd></button>`; $('#end').onclick = () => (G.endless && owed(G.s) >= 30000 ? surviveEnd() : newMonth()); fit();
}
/* the same months lived by someone who only ever pays the minimum */
function lazy(c) { let s = born(c); if (!s.debts.length) return null; for (let k = 0; k < c.months; k++) { const pay = {}; let l = c.free; for (const d of s.debts) { pay[d.id] = Math.min(l, minDue(d)); l -= pay[d.id]; } pay.fun = l; s = month(s, { ...c, events: null }, pay).s; } return s; }
function yearEnd() {
  const { s, c, i } = G, g = c.grade(s), z = lazy(c), n = owed(s); prog(1);
  const [h, p] = [n ? ['ห่านผอมจนหมวกหลวม', 'ยังเหลือค้างอีกนิดเดียว แต่เงินในโหลจ่ายได้สบาย'] : z || s.owe ? ['ห่านเก็บของกลับบ้าน', 'เขาบอกว่าบ้านนี้ไม่มีอนาคตสำหรับห่านแล้ว'] : ['ห่านมาเคาะแล้วไม่มีใครเปิด', 'เจ๊ดูเงินในโหลอยู่ เลยไม่ได้ยิน'], ['ห่านนั่งรอหน้าบ้าน', 'ยังไม่ไปไหน แต่ก็ไม่ได้เข้ามานอนบนโซฟาแล้ว'], ['ห่านย้ายเข้ามาอยู่ด้วย', 'ตอนนี้เจ๊นอนพื้น ห่านนอนเตียง และห่านกรนเสียงดัง']][g];
  finish(i, g, { h, p, wall: c.wall, art: `${debtor(n, 150)}${jik(['hop', 'cheeky', 'hot'][g])}${jar(s.save, 740)}`, nums: [[B(n), 'หนี้ที่เหลือ'], [B(s.save), 'เงินเก็บ'], [B(s.interest), 'ดอกที่เสียไป']], extra: `${z ? `<p>ถ้าจ่ายแต่ขั้นต่ำ แล้วเอาที่เหลือไปเที่ยว จะเสียดอก ${B(z.interest)} และยังค้างอยู่ ${B(owed(z))}</p>` : ''}${g ? `<p class="goal"><b>เป้า</b> ${c.goal}</p>` : ''}<p class="tip">${c.learn}</p>` });
}
/* ---------- endless ---------- */
const BREAKS = [['พัดลมคอหัก', 700], ['ยางรั่วสองเส้นพร้อมกัน', 900], ['หลังคารั่ว', 2600], ['เครื่องซักผ้าสั่นจนเดินออกไปนอกบ้าน', 3200], ['ค่าหมอ เพราะกินไข่ดาวเยอะไป', 1500], ['ซองงานแต่งสามงานในเดือนเดียว', 1800], ['ห่านกินผ้าม่าน', 1100], ['ค่าไฟหน้าร้อน', 1300]];
const LURES = [['เพื่อนชวนไปทะเล 1,500 บาท', [['ไป', buy(1500, 34), 'ได้เจอปู ปูไม่ทวงหนี้'], ['ไม่ไป', skip(10), 'เจ๊แช่เท้าในกะละมังแทน']]], ['รองเท้าลดราคา 1,200 คู่เดิมยังดีอยู่', [['ซื้อ', buy(1200, 12), 'มีรองเท้าหกคู่ ทั้งที่มีสองขา'], ['ไม่ซื้อ', skip(4), 'รอดไปหนึ่งคู่']]], ['ห่านมีโปรเพื่อนชวนเพื่อน ยืม 5,000 ได้เงิน 4,500', [['เอา', (s) => { borrow(s, 5000); s.save += 4500; }, 'อีก 500 เป็นค่าจับมือ'], ['ไม่เอา', skip(0), 'ห่านจับมือฟรี']]], ['หมูกระทะ 300 บาท', [['ไป', buy(300, 20), 'คุ้มทุกบาท'], ['ไม่ไป', skip(8), 'ได้กลิ่นจากซอยข้าง ๆ ทั้งคืน']]], ['แว่นยายหัก 800 บาท ยายเดินชนตู้เย็นแล้ว', [['ซื้อใหม่', buy(800, 12), 'ยายเห็นชัด และเริ่มวิจารณ์ผมเจ๊'], ['เดือนหน้า', (s) => { spend(s, 2000); s.joy -= 12; }, 'ยายชนตู้เย็นอีกรอบ คราวนี้ตู้เย็นแพ้ 2,000 บาท']]], ['งานเสริมล้างจานงานวัด ได้ 1,200 แต่เหนื่อย', [['ทำ', (s) => { s.save += 1200; s.joy -= 12; }, 'ได้เงิน และได้กินขนมจีนฟรี'], ['พัก', skip(-6), 'นอนทั้งวัน ดีมาก']]]];
function survive() {
  stageFor('อยู่ให้รอด', '#ffb27a'); intro('อยู่ให้รอด', '<p>เหลือใช้เดือนละ 3,500 ของพังแพงขึ้นเรื่อย ๆ หนี้แตะ 30,000 เมื่อไร ห่านย้ายเข้ามาอยู่</p>', 'เริ่มเดือนแรก', () => { const c = { free: 3500, save: 1500, debts: [['card', 6000]], events: {} }; G = { mode: 'plan', endless: true, c, s: born(c), sel: 0, i: null }; newMonth(); });
}
function deal() { const m = G.s.m; if (G.dealt === m) return; G.dealt = m; const up = 1 + m * 0.07; if (m > 1 && Math.random() < 0.62) { const [t, n] = pick(BREAKS); G.c.events = { [m]: [t, Math.round((n * up) / 100) * 100] }; } else G.c.events = {}; G.now = m > 1 && Math.random() < 0.5 ? pick(LURES.filter((x) => x !== G.now)) : null; }
function surviveEnd() { if (G.over) return; const n = G.s.m - 1, best = n > save.best; if (best) save.best = n; store(); finish(null, n >= 24 ? 0 : n >= 12 ? 1 : 2, { h: best ? 'สถิติใหม่' : 'ห่านย้ายเข้ามาแล้ว', p: 'เขาเอาหมอนมาเอง และถามว่ารหัสไวไฟอะไร', art: `${debtor(30000, 120, 'scold')}${jik('hot', 600)}`, wall: '#ffb27a', nums: [[n, 'เดือนที่อยู่รอด'], [save.best, 'สถิติสูงสุด'], [B(G.s.interest), 'ดอกที่เสียไป']], again: survive }); }
function gameKey(e) {
  const enter = /Enter$/.test(e.code), n = /^(?:Digit|Numpad)([1-3])$/.exec(e.code);
  if (G.mode === 'ask') { if (n && !G.told) { if (n[1] <= G.c.ask[1].length) guess(n[1] - 1); return true; } if (enter && G.told && !e.repeat && performance.now() - G.since > 500) begin(); return enter; }
  if (G.mode === 'offer') { if (n) take(n[1] - 1); return !!n || enter; }
  if (G.mode === 'note') { if (enter && !e.repeat && performance.now() - G.since > 350) $('#end').click(); return enter; }
  const k = rows().length; if (e.code === 'ArrowDown') G.sel = (G.sel + 1) % k; else if (e.code === 'ArrowUp') G.sel = (G.sel + k - 1) % k; else if (e.code === 'ArrowRight') { move(1); return true; } else if (e.code === 'ArrowLeft') { move(-1); return true; } else if (enter) { if (!e.repeat) endMonth(); return true; } else return false; table(); return true;
}
