// Shared by every theme: sound, timing, canvases, particles and lettering.
window.THEMES = [];
window.FX = (() => {
const TAU = Math.PI * 2;
const R = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const span = (t, a, b) => clamp((t - a) / (b - a));
const ease = {
  out: t => 1 - (1 - t) ** 3, inn: t => t ** 3,
  io: t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2,
  back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2
};
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

// ---------- sound: everything is synthesised, nothing is downloaded
let ac, out, wet, noise, muted = false;
const wake = () => {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      out = ac.createGain(); out.gain.value = muted ? 0 : .8;
      const lim = ac.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 8;
      // rounds off the loudest hits instead of letting them crackle on a phone speaker
      const soft = ac.createWaveShaper(); soft.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 1.1) / 1.02); out.connect(lim); lim.connect(soft); soft.connect(ac.destination);
      const make = (len, f) => { const b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = f(i / d.length); return b };
      noise = make(2, () => Math.random() * 2 - 1);
      wet = ac.createConvolver(); wet.buffer = make(1.7, p => (Math.random() * 2 - 1) * (1 - p) ** 3.2);
      const wg = ac.createGain(); wg.gain.value = .55; wet.connect(wg); wg.connect(out);
    }
    ac.resume?.()?.catch?.(() => {});
  } catch { ac = null }
};
const mute = m => { muted = m; if (ac) out.gain.setTargetAtTime(m ? 0 : .8, ac.currentTime, .01) };
const bus = (rev = .25, vol = 1) => { const g = ac.createGain(), r = ac.createGain(); g.gain.value = vol; r.gain.value = rev; g.connect(out); g.connect(r); r.connect(wet); return g };
// A kit is one set of instruments that all play into one bus, so a whole scene can be cut at once.
const kit = to => {
  const env = (t, v, len, att = .006) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(v, .0002), t + att); g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(len, att + .01)); g.connect(to); return g };
  const tone = (type, f, t, v, len, f2, att) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len); o.connect(env(t, v, len, att)); o.start(t); o.stop(t + len + .03) };
  const hiss = (hz, t, v, len, type = 'lowpass', hz2, att, q = 1) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(hz, t); if (hz2) f.frequency.exponentialRampToValueAtTime(hz2, t + len); s.connect(f); f.connect(env(t, v, len, att)); s.start(t, Math.random()); s.stop(t + len + .03) };
  return {
    tone, hiss,
    thud: (t, v = 1) => { tone('sine', 150, t, .9 * v, .35, 42); hiss(500, t, .5 * v, .18) },
    boom: t => { tone('sine', 190, t, 1, .9, 32); hiss(900, t, .9, .7); hiss(5000, t, .35, 1.3, 'highpass') },
    roll: (t, len) => { for (let x = 0; x < len; x += .052) hiss(1700, t + x, .06 + .4 * (x / len) ** 2, .07, 'bandpass') },
    bell: (f, t, v = .3, len = 3) => [[1, 1, 1], [2, .5, .8], [2.76, .42, .55], [5.4, .2, .3], [.5, .35, 1.1]].forEach(([m, a, l]) => tone('sine', f * m, t, v * a, len * l)),
    mallet: (f, t, v = .3) => { tone('sine', f, t, v, .55); tone('sine', f * 4, t, v * .35, .12); tone('triangle', f * 2, t, v * .15, .2); hiss(2600, t, v * .3, .02, 'bandpass') },
    pluck: (f, t, v = .25, len = 1.1) => { tone('triangle', f, t, v, len); tone('sine', f * 2, t, v * .4, len * .5); tone('sine', f * 3, t, v * .18, len * .25) },
    brass: (f, t, len, v = .1) => { tone('sawtooth', f, t, v, len, 0, .03); tone('sawtooth', f * 1.006, t, v * .6, len, 0, .03); tone('triangle', f, t, v * 1.5, len, 0, .02) },
    pad: (fs, t, len, v = .06) => fs.forEach(f => [1, 1.004, .996].forEach(d => { const o = ac.createOscillator(), q = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f * d; q.type = 'lowpass'; q.frequency.setValueAtTime(300, t); q.frequency.linearRampToValueAtTime(1500, t + len * .4); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + len * .35); g.gain.linearRampToValueAtTime(.0001, t + len); o.connect(q); q.connect(g); g.connect(to); o.start(t); o.stop(t + len + .05) }))
  };
};
let main;
const snd = f => { if (ac) try { main ||= kit(bus(.1)); f(ac.currentTime + .02, main) } catch {} };

// ---------- the stage: one overlay that a theme fills, with everything on it stopped when it closes
const $ = i => document.getElementById(i);
const S = { W: 0, H: 0, lift: 1 }; // lift: how much a theme's quiet suspense sounds are raised
let live = [], timers = [], loops = new Set, raf = 0, last = 0, skipF = null, skipped = false, buses = {}, boards = [], slow = 0;
S.an = (el, k, o) => { const a = el.animate(k, { fill: 'both', ...o }); live.push(a); return a };
S.at = (ms, f) => { const t = setTimeout(f, ms); timers.push(t); return t };
S.wait = ms => skipped ? Promise.resolve() : new Promise(res => { const t = setTimeout(res, ms); timers.push(t); skipF = () => { clearTimeout(t); res() } });
const tick = now => {
  const dt = Math.min(.04, (now - last) / 1000 || .016); last = now; slow = slow * .95 + (dt > .026 ? .05 : 0);
  for (const f of loops) if (f(dt, now) === false) loops.delete(f);
  raf = loops.size ? requestAnimationFrame(tick) : 0;
};
S.loop = f => { loops.add(f); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) } };
S.unloop = f => loops.delete(f);
S.slow = () => slow > .5;
S.skip = () => { skipped = true; skipF?.() };
S.html = h => { S.root.insertAdjacentHTML('beforeend', h); return S.root.lastElementChild };
S.q = s => S.root.querySelector(s);
S.canvas = ({ dpr = 2, z = 0 } = {}) => {
  const c = document.createElement('canvas'), g = c.getContext('2d'), b = { c, g, q: 1 };
  c.style.cssText = `position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:${z}`; c.setAttribute('aria-hidden', 'true');
  b.fit = () => { b.q = Math.min(devicePixelRatio || 1, dpr); c.width = S.W * b.q; c.height = S.H * b.q; g.setTransform(b.q, 0, 0, b.q, 0, 0) };
  b.clear = () => g.clearRect(0, 0, S.W, S.H);
  S.root.append(c); boards.push(b); b.fit(); return b;
};
const measure = () => { S.W = S.box.clientWidth; S.H = S.box.clientHeight; S.u = Math.min(S.W * .92, S.H * .56); S.k = Math.max(1, Math.min(S.W / 1600, S.H / 900)) };
addEventListener('resize', () => { if (S.on) { measure(); boards.forEach(b => b.fit()); S.resized?.() } });
S.snd = (ch, f) => { if (ac) try { buses[ch] ||= bus(.35, ch === 'a' ? S.lift : 1); f(ac.currentTime + .02, kit(buses[ch])) } catch {} };
S.hush = ch => { const b = buses[ch]; if (b) { b.gain.setTargetAtTime(0, ac.currentTime, .03); setTimeout(() => b.disconnect(), 300); delete buses[ch] } };
S.buzz = p => { try { navigator.vibrate?.(p) } catch {} };
// The small zoom keeps the edges of the picture off screen while it shakes.
S.shake = (px, ms = 420, el = S.root) => S.an(el, [0, -1, .8, -.6, .4, -.2, .1, 0].map((k, i) => ({ transform: `translate(${k * px}px,${(i % 2 ? .5 : -.5) * k * px}px) scale(${1 + Math.abs(k) * px * 2.2 / Math.min(S.W, S.H)})` })), { duration: ms, fill: 'none' });
S.tone = (who, tail = who) => { $('who').style.color = who; $('tail').style.color = $('more').style.color = tail };
S.open = () => {
  S.box = $('show'); S.root = $('scene'); S.root.replaceChildren(); S.root.removeAttribute('style'); S.box.style.background = ''; S.box.hidden = false; S.on = true; skipped = false; slow = 0; measure();
};
S.close = () => {
  S.on = false; S.resized = null; timers.forEach(clearTimeout); timers = []; loops.clear(); cancelAnimationFrame(raf); raf = 0;
  live.forEach(a => a.cancel()); live = []; boards.forEach(b => b.c.width = b.c.height = 0); boards = []; S.dispose?.(); S.dispose = null;
  Object.keys(buses).forEach(S.hush); S.root.replaceChildren(); S.root.removeAttribute('style'); S.box.hidden = true;
};
// Ends the suspense: its timers, its sound and its pending waits go, its picture stays for the reveal to use.
S.cut = () => { timers.forEach(clearTimeout); timers = []; skipF = null; S.hush('a') };

// ---------- sprites and particles
const sprite = (draw, size = 96) => { const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); g.translate(size / 2, size / 2); g.scale(size / 96, size / 96); draw(g); return c };
const petal = (a, b) => sprite(g => { g.fillStyle = a; g.beginPath(); g.moveTo(0, 42); g.bezierCurveTo(-44, 14, -34, -38, 0, -32); g.bezierCurveTo(34, -38, 44, 14, 0, 42); g.fill(); g.fillStyle = b; g.beginPath(); g.ellipse(0, 8, 9, 22, 0, 0, TAU); g.fill() });
const bloom = (rings, mid) => sprite(g => { for (const [k, q, x, y, c] of rings) { g.fillStyle = c; for (let i = 0; i < k; i++) { g.save(); g.rotate(i * TAU / k); g.beginPath(); g.ellipse(0, -q, x, y, 0, 0, TAU); g.fill(); g.restore() } } g.fillStyle = mid; g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.fill() });
const flat = c => sprite(g => { g.fillStyle = c; g.fillRect(-20, -32, 40, 64) });
const curl = c => sprite(g => { g.strokeStyle = c; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-18, -40); g.bezierCurveTo(40, -28, -40, -8, 16, 4); g.bezierCurveTo(44, 14, -34, 26, 12, 42); g.stroke() });
// Rasterises SVG markup (viewBox -48 -48 96 96) once, for use as a particle
const pic = (svg, size = 128) => { const c = document.createElement('canvas'), m = new Image(); c.width = c.height = size; m.onload = () => c.getContext('2d').drawImage(m, 0, 0, size, size); m.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-48 -48 96 96">${svg}</svg>`); return c };
// art: sprites; soft: which of them may rain; board: a canvas from S.canvas
S.parts = (board, art, { g = 520, soft = art, max = 120, draw } = {}) => {
  let ps = [], rain = 0, on = false;
  const step = dt => {
    const c = board.g; board.clear();
    if (rain && ps.length < (S.slow() ? max * .4 : max) && Math.random() < dt * rain) ps.push({ x: R(0, S.W), y: -50, vx: R(-30, 30), vy: R(60, 140), z: R(14, 36), r: R(0, TAU), w: R(-2, 2), f: R(0, TAU), fw: R(1, 4), i: soft[Math.random() * soft.length | 0], d: 1.6 });
    ps = ps.filter(p => p.y < S.H + 60 && p.y > -S.H);
    for (const p of ps) {
      const k = Math.exp(-p.d * dt); p.vx *= k; p.vy = p.vy * k + g * S.k * dt; p.f += p.fw * dt; p.r += p.w * dt; p.x += (p.vx + Math.sin(p.f * .6) * 26) * dt; p.y += p.vy * dt;
      c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, .25 + .75 * Math.abs(Math.cos(p.f))); const z = p.z * S.k; c.drawImage(p.i, -z / 2, -z / 2, z, z); c.restore();
    }
    draw?.(c, dt);
    if (!ps.length && !rain && !draw) { on = false; return false }
  };
  const go = () => { if (!on) { on = true; S.loop(step) } };
  return {
    burst: (k, x, y, a0, a1, v0, v1, z0 = 16, z1 = 46) => { const m = Math.min(1.5 * S.k, Math.max(S.W, S.H) / 800); for (let i = 0; i < k; i++) { const a = R(a0, a1), v = R(v0, v1) * m; ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, z: R(z0, z1), r: R(0, TAU), w: R(-7, 7), f: R(0, TAU), fw: R(3, 11), i: art[Math.random() * art.length | 0], d: R(1, 1.9) }) } go() },
    rain: k => { rain = k; if (k) go() }
  };
};

// ---------- lettering
const pen = document.createElement('canvas').getContext('2d');
const width = (text, font, weight = 400, style = '') => { pen.font = `${style} ${weight} 100px ${font}`; return pen.measureText(text).width / 100 || .5 };
// Real extent above and below the baseline, in em: Thai marks can double the height of a name
const reach = (text, T) => { width(text, T.font, T.weight, T.style); const m = pen.measureText(text); return { up: (m.actualBoundingBoxAscent || 75) / 100, down: Math.max(0, m.actualBoundingBoxDescent || 0) / 100 } };
const fit = (text, T, maxW, cap, maxH = cap * 1.25) => { const r = reach(text, T); return Math.min(cap, maxW / width(text, T.font, T.weight, T.style), maxH / (r.up + r.down)) };
// Snow settles on the first solid pixel of every column, thinner where the letter falls away steeply.
const snowOn = (g, w, h, em, deep = 1, to = g) => {
  const d = g.getImageData(0, 0, w, h).data, top = new Array(w).fill(-1);
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (d[(y * w + x) * 4 + 3] > 140) { top[x] = y; break }
  const th = top.map((y, x) => { if (y < 0) return 0; const a = top[Math.max(0, x - 3)], b = top[Math.min(w - 1, x + 3)], s = a < 0 || b < 0 ? .45 : clamp(1.25 - Math.abs(a - b) / 9, .3, 1); return em * deep * (.05 + .022 * Math.sin(x / em * 9) + .014 * Math.sin(x / em * 23 + 2)) * s });
  for (const [c, dy, k] of [['#9fc3ea', .55, 1], ['#ffffff', -.1, 1]]) { to.fillStyle = c; to.beginPath(); for (let x = 0; x < w; x++) if (th[x]) { to.moveTo(x + th[x] * k, top[x] + th[x] * dy); to.arc(x, top[x] + th[x] * dy, th[x] * k, 0, TAU) } to.fill() }
};
// Draws text in layers on its own canvas, centred on what is actually drawn (line: keep a shared baseline instead). layers: [{ stroke, w, dx, dy } | { fill, dx, dy }], sizes in em.
const letter = (text, T, size, layers, { snow = false, dpr = 2, pad = .45, line = false } = {}) => {
  const q = Math.min(devicePixelRatio || 1, dpr) * (snow ? 1 : 1), c = document.createElement('canvas'), r = line ? { up: .93, down: .27 } : reach(text, T), w = width(text, T.font, T.weight, T.style) * size, p = size * pad;
  c.width = Math.ceil((w + p * 2) * q); c.height = Math.ceil((r.up + r.down + pad * 2) * size * q); c.style.width = c.width / q + 'px'; c.style.height = c.height / q + 'px';
  const g = c.getContext('2d', { willReadFrequently: snow }); g.scale(q, q); g.font = `${T.style || ''} ${T.weight || 400} ${size}px ${T.font}`; g.lineJoin = g.lineCap = 'round'; g.textBaseline = 'alphabetic';
  const y = (r.up + pad) * size;
  for (const l of layers) { const x = p + (l.dx || 0) * size, yy = y + (l.dy || 0) * size; if (l.stroke) { g.strokeStyle = l.stroke; g.lineWidth = l.w * size; g.setLineDash((l.dash || []).map(v => v * size)); g.strokeText(text, x, yy); g.setLineDash([]) } else { g.fillStyle = typeof l.fill === 'function' ? l.fill(g, size, w) : l.fill; g.fillText(text, x, yy) } }
  if (snow) { g.setTransform(1, 0, 0, 1, 0, 0); snowOn(g, c.width, c.height, size * q) }
  return c;
};
return { S, R, TAU, clamp, mix, span, ease, calm, esc, wake, mute, snd, sprite, pic, petal, bloom, flat, curl, width, reach, fit, letter, snowOn, get ac() { return ac } };
})();
