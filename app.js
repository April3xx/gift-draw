// The game itself: who spins, which gift they get, the wheel, the list and the theme picker.
// Each file in themes/ adds one entry to THEMES with its colours, lettering, wheel art and reveal.
{
const { S, TAU, esc, calm, width, wake, mute, snd, ease } = FX, $ = i => document.getElementById(i);
const KEY = 'gift-wheel-1', TKEY = 'gift-wheel-theme', MKEY = 'gift-wheel-mute', FKEY = 'gift-wheel-nospin', NKEY = 'gift-wheel-noself', OKEY = 'gift-wheel-order';
const get = k => { try { return localStorage.getItem(k) } catch { return null } };
const put = (k, v) => { try { localStorage.setItem(k, v) } catch {} };

// ---------- the draw
// state: names; draws = [receiver, giver][] in order; turn = receiver index; phase = ready | own | won
const fresh = n => ({ names: n, draws: [], turn: 0, phase: 'ready', rot: 0 });
let s = fresh(['คนที่ 1', 'คนที่ 2', 'คนที่ 3', 'คนที่ 4', 'คนที่ 5', 'คนที่ 6']), busy = false, arm = 0, T = THEMES[0];
// nospin: go straight to the reveal; cutSpin: ends the spin that is running now
// noself: the spinner's own name is taken off the wheel; when it is off, landing on it means going again
// chain: whoever owns the gift just drawn goes next, in place of the next name on the list
let chain = get(OKEY) === 'chain', noself = get(NKEY) !== '0', nospin = get(FKEY) === '1', cutSpin = null; const verb = () => nospin ? 'สุ่ม' : 'หมุน';
const ok = d => d && Array.isArray(d.names) && d.names.length > 1 && Array.isArray(d.draws) && d.phase;
const rnd = n => { const a = new Uint32Array(1), m = 2 ** 32 - 2 ** 32 % n; do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n };
const left = () => s.names.map((_, i) => i).filter(i => !s.draws.some(d => d[0] === i));
const pool = () => s.names.map((_, i) => i).filter(i => !s.draws.some(d => d[1] === i));
// Who got whose links people into runs: follow one forward to the person who has yet to draw, or back to the gift nobody has drawn.
// -1 when the run is already a closed circle.
const run = (i, from, to) => { for (let k = s.names.length; k--;) { const d = s.draws.find(d => d[from] === i); if (!d) return i; i = d[to] } return -1 };
const ahead = i => run(i, 0, 1), behind = i => run(i, 1, 0);
// Who goes after the draw just made
const upnext = () => { const l = left(), c = chain ? ahead(s.draws.at(-1)[1]) : -1; return c >= 0 ? c : l.find(i => i > s.turn) ?? l[0] };
// Kept off the wheel this turn: the spinner's own gift under the rule, and in a chain the gift that would close the circle before everyone has drawn
const kept = () => { const b = chain && pool().length > 1 ? behind(s.turn) : -1; return [...(noself ? [s.turn] : []), ...(b >= 0 && b !== s.turn ? [b] : [])] };
// What is on the wheel: gifts still to go, plus the one just won, less those kept off it
const shown = () => { const won = s.phase === 'won', d = s.draws.at(-1), g = won ? [...pool(), d[1]].sort((a, b) => a - b) : pool(), off = !won ? kept() : Array.isArray(s.hid) ? s.hid : s.hid ? [d[0]] : []; return g.filter(i => !off.includes(i)) };
// Pick a uniformly random full assignment with nobody getting their own, then use this person's part of it.
const pick = () => {
  const g = pool(), who = left();
  if (!noself && g.length > 1 && g.includes(s.turn) && !rnd(g.length)) return s.turn;
  // In a chain anything left on the wheel leads on to somebody, so each is equally likely
  if (chain) { const off = kept(), w = g.filter(i => i !== s.turn && !off.includes(i)); return w[rnd(w.length)] }
  for (;;) { const p = [...g]; for (let i = p.length - 1; i > 0; i--) { const j = rnd(i + 1); [p[i], p[j]] = [p[j], p[i]] } if (who.every((w, i) => w !== p[i])) return p[who.indexOf(s.turn)] }
};
const nm = i => s.names[i];
const save = () => put(KEY, JSON.stringify(s));

// ---------- the wheel
const pt = (r, a) => [r * Math.sin(a), -r * Math.cos(a)].map(v => v.toFixed(2)).join(' ');
const draw = () => {
  const g = shown(), n = g.length, st = TAU / n, w = T.wheel, k = w.cols.length, many = n > 12, z = Math.max(1, n / 28);
  $('tray').className = z > 1 ? 'tray big' : 'tray'; $('tray').style.setProperty('--z', z.toFixed(3));
  const seg = g.map((p, i) => {
    // People keep their colour while there are enough to go round; after that neighbours just have to differ
    const a = i * st - st / 2, b = a + st, f = w.cols[s.names.length <= k ? p : i === n - 1 && n % k === 1 && i ? 2 : i % k], wide = width(nm(p), T.font, T.weight, T.style);
    const face = `fill="${w.ink}" font-family="${T.font.replace(/"/g, "'")},Sarabun,sans-serif" font-weight="${T.weight}" font-style="${T.style || 'normal'}"`;
    if (many) { const size = Math.min(23, st * 86, 98 / wide); return `<path d="M0 0L${pt(170, a)}A170 170 0 0 1 ${pt(170, b)}Z" fill="${f}" stroke="${w.line}" stroke-width="${Math.min(w.lw || 2.5, 34 / n)}"/><text transform="rotate(${(i * 360 / n - 90).toFixed(3)})" x="162" y="${(size * .3).toFixed(2)}" text-anchor="end" font-size="${size.toFixed(2)}" ${face}>${esc(nm(p))}</text>` }
    const size = Math.min(w.size || 31, (n < 3 ? 210 : 2 * 122 * Math.sin(st / 2) * .84) / wide);
    return (n === 1 ? `<circle r="170" fill="${f}"/>` : `<path d="M0 0L${pt(170, a)}A170 170 0 ${st > Math.PI ? 1 : 0} 1 ${pt(170, b)}Z" fill="${f}" stroke="${w.line}" stroke-width="${w.lw || 2.5}"/>`)
      + `<g transform="rotate(${i * 360 / n})"><g transform="translate(0 ${-(w.motifR || 80)}) scale(${Math.min(.92, 6 / n * .8)})">${w.motif(p, n)}</g><text y="${-(w.nameR || 118)}" text-anchor="middle" font-size="${size.toFixed(1)}" ${face}>${esc(nm(p))}</text></g>`;
  }).join('');
  $('rot').innerHTML = `<svg viewBox="-200 -200 400 400" role="img" aria-label="วงล้อ เหลือของขวัญของ ${esc(g.map(nm).join(' '))}">${w.rim}${seg}${w.over?.(many ? 0 : n, z) || ''}</svg>`;
  $('rot').style.transform = `rotate(${s.rot}deg)`;
};
const ui = () => {
  const l = left(), got = s.draws.at(-1); let a, b, c;
  if (busy) [a, b, c] = [nm(s.turn) + ' กำลังลุ้น', cutSpin ? 'กดกลางวงล้อเพื่อข้าม' : '', cutSpin ? 'ข้าม' : '…'];
  else if (s.phase === 'own') [a, b, c] = ['ได้ของตัวเอง!', `${nm(s.turn)} ต้อง${verb()}ใหม่`, verb() + 'ใหม่'];
  else if (s.phase === 'won') [a, b, c] = [`${nm(got[0])} ได้ของ${nm(got[1])}`, l.length ? chain ? `ส่งมือถือให้${nm(upnext())}จับต่อได้เลย` : 'ส่งมือถือให้คนต่อไปได้เลย' : T.text.done, 'คนต่อไป'];
  else [a, b, c] = ['ตาของ' + nm(s.turn), 'กดกลางวงล้อเพื่อ' + verb(), verb()];
  if (!l.length && !busy) c = 'ครบแล้ว';
  const opening = !s.draws.length && s.phase === 'ready'; $('first').hidden = !opening; $('sub').hidden = opening;
  if (opening) { $('pickfirst').innerHTML = s.names.map((n, i) => `<option value="${i}" ${i === s.turn ? 'selected' : ''}>${esc(n)}</option>`).join(''); $('pickfirst').disabled = $('rollfirst').disabled = busy }
  if ($('say').dataset.t !== a) { $('say').dataset.t = a; $('say').textContent = a } $('sub').textContent = b; $('go').textContent = c; $('go').disabled = busy ? !cutSpin : !l.length;
  const long = s.names.length > 12, find = long ? $('find').value.trim().toLowerCase() : ''; $('find').hidden = !long; $('list').className = long ? 'long' : ''; $('count').textContent = `จับแล้ว ${s.draws.length} จาก ${s.names.length} คน`;
  // A chain reads top to bottom in the order it happened, with the next person right after it
  const going = chain && s.draws.length, due = l.length ? s.phase === 'won' ? upnext() : s.turn : -1, drawn = s.draws.map(d => d[0]);
  const rows = going ? [...drawn, ...(due >= 0 ? [due] : []), ...l.filter(i => i !== due)] : s.names.map((_, i) => i);
  $('list').innerHTML = rows.map(i => {
    const n = nm(i), d = s.draws.find(d => d[0] === i), now = !d && i === due && (going || s.phase !== 'won'); if (find && !(n + '\n' + (d ? nm(d[1]) : '')).toLowerCase().includes(find)) return '';
    return `<li class="${now ? 'now' : ''}"><span class="n">${esc(n)}</span>${d ? `<span>ได้ของ <b>${esc(nm(d[1]))}</b></span>` : now ? `<span>${s.phase === 'won' ? 'คนต่อไป' : 'กำลังจะ' + verb()}</span>` : going ? '<span>ยังไม่ถึงตา</span>' : `<button data-i="${i}" ${busy ? 'disabled' : ''} aria-label="ให้ ${esc(n)} ${verb()}ก่อน">ให้${verb()}ก่อน</button>`}</li>`;
  }).join('') || '<li>ไม่มีชื่อนี้ในรายชื่อ</li>';
  $('undo').disabled = $('copy').disabled = busy || !s.draws.length; $('reset').disabled = busy || !s.draws.length; $('edit').disabled = $('save').disabled = $('try').disabled = busy;
  const last = chain && l.length > 1 ? behind(due) : -1; $('why').innerHTML = (!chain ? [] : last >= 0 ? [`ของ${nm(last)}เก็บไว้เป็นชิ้นสุดท้าย`, 'จะได้จับต่อกันครบทุกคน'] : l.length ? [`เหลือ${nm(due)}คนสุดท้าย`, 'จับแล้วครบวงพอดี'] : ['จับต่อกันครบวงแล้ว']).map(t => `<span>${esc(t)}</span>`).join(' ');
  $('note').textContent = (noself ? 'ชื่อของคนที่กำลังจับจะไม่อยู่บนวงล้อ' : `จับได้ของตัวเองให้${verb()}ใหม่`) + ' และวงล้อจะเลี่ยงผลที่ทำให้คนสุดท้ายเหลือแต่ของตัวเอง';
  $('reset').textContent = arm ? 'กดอีกครั้งเพื่อล้างผล' : 'เริ่มใหม่';
  T.headline?.($('say'));
};
const all = () => { draw(); ui(); save(); const l = $('list'), now = l.querySelector('.now'); if (now && l.className) l.scrollTop = now.offsetTop - l.offsetTop - l.clientHeight / 2 + 25 };
const disarm = () => { clearTimeout(arm); arm = 0 };

// ---------- themes
const loadFonts = t => {
  if (!t.link) { t.link = document.createElement('link'); t.link.rel = 'stylesheet'; t.link.href = `https://fonts.googleapis.com/css2?family=${t.fonts}&display=swap`; document.head.append(t.link); t.sheet = new Promise(r => { t.link.onload = t.link.onerror = r }) }
  return t.ready ||= t.sheet.then(() => Promise.all([`${t.style || 'normal'} ${t.weight} 40px ${t.font}`, `400 17px ${t.body}`, `600 17px ${t.body}`].map(f => document.fonts.load(f, 'กขคง Aa')))).catch(() => {});
};
const dress = t => {
  T = t; const r = document.documentElement.style;
  for (const [k, v] of Object.entries({ ground: '', on: '#fff', say: '#fff', card: '#fff', shade: '#0006', bton: '#fff', up: 1, room: 26, ...t.vars, display: t.font, body: t.body, dw: t.weight, ds: t.style || 'normal' })) r.setProperty('--' + k, v);
  $('bg').innerHTML = t.bg || ''; $('tip').innerHTML = t.tip.svg; $('tip').style.cssText = `width:calc(var(--d)*${t.tip.w / 100}*var(--tip,1));height:calc(var(--d)*${t.tip.h / 100}*var(--tip,1));top:calc(${t.tip.top}*var(--u))`;
  $('dock').querySelectorAll('button').forEach(b => { const on = b.dataset.t === t.id; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; if (on) $('dock').scrollLeft = b.offsetLeft - $('dock').clientWidth / 2 + b.offsetWidth / 2 });
  $('say').querySelectorAll('canvas').forEach(c => c.remove());
  draw(); ui();
};
const choose = async (id, el) => {
  const t = THEMES.find(t => t.id === id) || THEMES[0]; if (busy || t === T) return; put(TKEY, t.id);
  await Promise.race([loadFonts(t), new Promise(r => setTimeout(r, 700))]);
  if (el && document.startViewTransition && !calm()) {
    const b = el.getBoundingClientRect(), r = document.documentElement.style; r.setProperty('--cx', b.x + b.width / 2 + 'px'); r.setProperty('--cy', b.y + 26 + 'px');
    document.startViewTransition(() => dress(t));
  } else dress(t);
  T.ready?.then(() => { if (T === t) { draw(); ui() } });
};
$('dock').innerHTML = THEMES.map(t => `<button role="radio" data-t="${t.id}" aria-checked="false"><svg viewBox="0 0 48 48" aria-hidden="true">${t.icon}</svg><span>${t.name}</span></button>`).join('');
$('dock').onclick = e => { const b = e.target.closest('button'); if (b) choose(b.dataset.t, b) };
$('dock').onkeydown = e => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d || busy) return; e.preventDefault();
  const i = (THEMES.indexOf(T) + d + THEMES.length) % THEMES.length, b = $('dock').children[i]; choose(THEMES[i].id, b).then(() => b.focus());
};

// ---------- the reveal: suspense, then the result; reduced motion goes straight to a still card
let stage = 0, act = null;
// Previews go round 1 normal, 2 own name (only when that can happen), 3 last person
const other = k => k === 3 ? 1 : k === 1 && !noself ? 2 : 3;
const label = d => {
  $('hint').hidden = true;
  $('who').textContent = d.own ? 'ได้ของตัวเอง!' : d.who + ' ได้ของขวัญของ'; $('tail').textContent = d.done ? T.text.done : d.own ? T.text.own.replace('{}', d.name) : '';
  $('said').textContent = d.own ? `${d.who} ได้ของตัวเอง ต้อง${verb()}ใหม่` : `${d.who} ได้ของขวัญของ ${d.name}`;
  $('next').textContent = d.demo ? 'ปิดตัวอย่าง' : d.own ? verb() + 'ใหม่' : d.done ? 'ดูผลทั้งหมด' : d.next ? d.next + ' จับต่อ' : 'คนต่อไป'; $('next').hidden = false; $('next').focus({ preventScroll: true });
  $('more').hidden = !d.demo; if (d.demo) $('more').textContent = ['', 'ดูแบบปกติ', 'ดูแบบได้ของตัวเอง', 'ดูแบบคนสุดท้าย'][other(d.demo)];
};
const still = d => {
  const v = T.vars; S.box.style.background = v.ground; S.tone(v.on || '#fff');
  const k = S.html(`<div class="mid" style="display:grid;place-items:center;width:${S.u * .74}px;height:${S.u * .74}px;border-radius:50%;background:${v.card || '#fff'};color:${v.ink};border:${S.u * .02}px solid ${v.btn};"></div>`);
  k.append(FX.letter(d.name, T, FX.fit(d.name, T, S.u * .54, S.u * .28), [{ fill: v.ink }], { pad: .1 }));
};
const play = async d => {
  act = d; stage = 1; S.lift = T.lift || 1; S.open(); document.querySelector('main').inert = true; $('next').hidden = $('more').hidden = true; $('hint').hidden = false; $('tail').textContent = $('said').textContent = '';
  $('who').textContent = T.text.wait.replace('{}', d.who); S.tone(T.text.tone || '#fff');
  if (calm()) { stage = 2; label(d); return still(d) }
  try { await T.suspense(S, d) } catch (e) { console.error(e) }
  if (stage !== 1 || act !== d) return;
  S.cut(); stage = 2; label(d);
  // The result line waits for the picture, so it never gives the answer away first
  for (const i of ['who', 'tail']) S.an($(i), [{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: T.head?.(d) ?? 300, easing: 'ease-out' });
  for (const i of ['next', 'more']) S.an($(i), [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: T.after?.(d) ?? 1000, easing: 'cubic-bezier(.2,1.4,.4,1)' });
  try { T.reveal(S, d) } catch (e) { console.error(e) }
};
const close = () => { stage = 0; act = null; S.close(); document.querySelector('main').inert = false };
const demo = kind => { const i = rnd(s.names.length); wake(); play({ n: s.names.length, who: 'ตัวอย่าง', name: nm(i), own: kind === 2, done: kind === 3, demo: kind }) };
$('try').onclick = () => { if (!busy) demo(1) };
$('more').onclick = () => { const k = other(act.demo); close(); demo(k) };
$('show').onclick = e => { if (stage === 1 && !e.target.closest('button')) S.skip() };
$('next').onclick = () => {
  const d = act; close();
  if (d.demo) return $('try').focus({ preventScroll: true });
  $('go').focus({ preventScroll: true });
  if (d.done) document.querySelector('.list').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'nearest' }); else { scrollTo(0, 0); $('go').click() }
};
addEventListener('keydown', e => { if (e.key === 'Escape' && stage) stage === 1 ? S.skip() : (close(), $('go').focus({ preventScroll: true })) });

// ---------- spinning
const spin = async () => {
  const win = pick(), g = shown(), st = 360 / g.length; busy = true; s.hid = kept(); disarm(); draw();
  const aim = -(g.indexOf(win) * st) + (g.length > 1 ? (rnd(1001) / 1000 - .5) * st * .7 : 0), from = s.rot % 360, to = from + 2160 + ((aim - from) % 360 + 360) % 360;
  const q = calm() || nospin, D = 5200, easeAt = x => { let lo = 0, hi = 1, m; const B = (u, a, b) => 3 * u * (1 - u) ** 2 * a + 3 * u * u * (1 - u) * b + u ** 3; for (let i = 0; i < 22; i++) { m = (lo + hi) / 2; B(m, .16, .2) < x ? lo = m : hi = m } return B(m, .6, 1) };
  // The scene covers the wheel while it is still more than a slice away from its answer, so the wheel never spoils it.
  const gap = Math.min(300, Math.max(80, st * 1.5)); let cover = D, prev = 0, lastTick = -1; const ticks = [];
  for (let ms = 0; ms <= D; ms += 8) { const deg = (to - from) * easeAt(ms / D), c = Math.floor(deg / 30); if (c !== prev && ms - lastTick > 45) { ticks.push(ms); lastTick = ms } prev = c; if (to - from - deg < gap) { cover = ms; break } }
  wake(); const tk = T.tick || [1250, 700]; if (!q) S.snd('spin', (t, k) => ticks.forEach(m => k.tone('triangle', tk[0], t + m / 1000, .22, .045, tk[1])));
  const turn = q ? null : $('rot').animate([{ transform: `rotate(${from}deg)` }, { transform: `rotate(${to}deg)` }], { duration: D, easing: 'cubic-bezier(.16,.6,.2,1)', fill: 'forwards' });
  await new Promise(res => { const t = setTimeout(res, q ? 1 : cover); if (!q) cutSpin = () => { clearTimeout(t); S.hush('spin'); res() }; ui() }); cutSpin = null;
  if (win === s.turn) s.phase = 'own'; else { s.draws.push([s.turn, win]); s.phase = 'won'; dispatchEvent(new Event('gift-opened')) }
  s.rot = to % 360; save();
  const shut = play({ n: s.names.length, who: nm(s.turn), name: nm(win), own: s.phase === 'own', done: !left().length, next: chain && s.phase === 'won' && left().length ? nm(upnext()) : '' });
  await shut; turn?.cancel(); $('rot').style.transform = `rotate(${s.rot}deg)`; busy = false; ui();
};
$('go').onclick = () => { if (busy) return cutSpin?.(); if (s.phase === 'won') { const l = left(); if (!l.length) return; s.turn = upnext(); s.phase = 'ready'; s.rot = 0; all() } else spin() };
$('list').onclick = e => { const b = e.target.closest('button'); if (!b || busy) return; s.turn = +b.dataset.i; s.phase = 'ready'; s.rot = 0; all() };
$('undo').onclick = () => { disarm(); s.turn = s.draws.pop()[0]; s.phase = 'ready'; s.rot = 0; all() };
$('reset').onclick = () => { if (!arm) { arm = setTimeout(() => { arm = 0; ui() }, 3500); ui(); return } disarm(); s = fresh(s.names); all() };
$('pickfirst').onchange = e => { if (busy) return; s.turn = +e.target.value; all() };
// Draws the first spinner: names flick past and slow down on the one already picked
$('rollfirst').onclick = async () => {
  if (busy) return; const win = rnd(s.names.length), N = calm() ? 0 : 24; busy = true; ui(); wake(); $('live').setAttribute('aria-live', 'off');
  const put = i => { $('say').textContent = $('say').dataset.t = nm(i); T.headline?.($('say')) };
  for (let i = 0, last = -1; i < N; i++) { let p = win; if (i < N - 1) do p = rnd(s.names.length); while (p === last && s.names.length > 2); last = p; put(p); snd((t, k) => k.tone('triangle', 900 + i * 16, t, .2, .05, 700)); await new Promise(r => setTimeout(r, 42 + 300 * (i / N) ** 3)) }
  busy = false; s.turn = win; $('live').setAttribute('aria-live', 'polite'); all(); if (!calm()) $('say').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' });
  snd((t, k) => { k.bell(784, t, .2, 1.6); k.bell(1174.7, t + .09, .16, 1.6) });
};
$('find').oninput = ui;
$('copy').onclick = async () => {
  const t = (chain ? s.draws : [...s.draws].sort((a, b) => a[0] - b[0])).map(d => `${nm(d[0])} ได้ของขวัญของ ${nm(d[1])}`).join('\n'); let done = true;
  try { await navigator.clipboard.writeText(t) } catch { done = false }
  $('copy').textContent = done ? 'คัดลอกแล้ว' : 'คัดลอกไม่ได้'; setTimeout(() => $('copy').textContent = 'คัดลอกผล', 1800);
};
// One name a line; commas and pasted numbering such as "1." are fine too
const parse = t => t.split(/[\n,]+/).map(x => x.replace(/^\s*\d+\s*[.)]\s*/, '').trim()).filter(Boolean);
const tally = () => { const n = parse($('names').value).length; $('many').textContent = `ตอนนี้ ${n} คน` };
$('names').oninput = tally;
$('edit').onclick = () => { const f = $('form'); f.hidden = !f.hidden; $('edit').setAttribute('aria-expanded', !f.hidden); if (!f.hidden) { $('names').value = s.names.join('\n'); $('err').textContent = ''; tally() } };
$('form').onsubmit = e => {
  e.preventDefault(); if (busy) return; const n = parse($('names').value), twice = [...new Set(n.filter((x, i) => n.indexOf(x) !== i))];
  const bad = n.length < 2 || n.length > 60 ? `ใส่ชื่อได้ 2 ถึง 60 คน ตอนนี้มี ${n.length}` : twice.length ? `ชื่อซ้ำกัน: ${twice.slice(0, 4).join(', ')} เติมให้ต่างกันก่อน` : '';
  $('err').textContent = bad; if (bad) return; s = fresh(n); $('find').value = ''; $('form').hidden = true; $('edit').setAttribute('aria-expanded', 'false'); all();
};
document.querySelectorAll('[name=order]').forEach(r => { r.checked = (r.value === 'chain') === chain; r.onchange = () => { chain = r.value === 'chain'; put(OKEY, r.value); if (!busy) { if (s.phase !== 'won') s.rot = 0; all() } } });
$('noself').checked = noself; $('noself').onchange = e => { noself = e.target.checked; put(NKEY, noself ? '1' : '0'); if (!busy) { if (s.phase !== 'won') s.rot = 0; all() } };
$('nospin').checked = nospin; $('nospin').onchange = e => { nospin = e.target.checked; put(FKEY, nospin ? '1' : '0'); if (!busy) ui() };
let off = get(MKEY) === '1'; const hushed = () => { $('mute').setAttribute('aria-pressed', off); mute(off) };
$('mute').onclick = () => { off = !off; put(MKEY, off ? '1' : '0'); hushed() }; hushed();
addEventListener('resize', () => T.headline?.($('say')));

const start = d => {
  let o = d && d.s; if (!ok(o)) try { o = JSON.parse(get(KEY)) } catch {}
  if (ok(o)) s = o;
  const t = THEMES.find(t => t.id === (d?.theme || get(TKEY))) || THEMES[0]; loadFonts(t).then(() => { if (T === t) { draw(); ui() } }); dress(t); save();
  if (d && d.t != null) { $('edit').click(); $('names').value = d.t; tally() }
  // The other themes' lettering loads once this one is up, so switching is instant.
  setTimeout(() => THEMES.forEach(loadFonts), 1500);
};
const h = window.claude?.hot; h?.snapshot?.(() => ({ s, theme: T.id, t: $('form').hidden ? null : $('names').value }));
h?.ready ? h.ready(start) : start(h?.data);
}
