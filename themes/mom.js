// Mother's Day: a jasmine garland is strung bud by bud, then the whole screen flowers around the name.
{
const { TAU, R, clamp, mix, span, ease, fit, width, esc, pic, sprite, letter } = FX, $ = i => document.getElementById(i), INK = '#12397c';
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const P1 = 'M0 2C-14-8-15-30 0-42 15-30 14-8 0 2Z';
const jasmine = `${many(6, i => `<path d="${P1}" transform="rotate(${i * 60})" fill="#fff" stroke="#b5cddd" stroke-width="1.300"/><path d="M0-4V-24" transform="rotate(${i * 60})" stroke="#d9e8c4" stroke-width="3" stroke-linecap="round"/>`)}${many(5, i => `<path d="${P1}" transform="rotate(${i * 72 + 26}) scale(.62)" fill="#fdfeff" stroke="#b5cddd" stroke-width="1.700"/>`)}<circle r="5.500" fill="#f2edb8" stroke="#cfd69a" stroke-width="1"/>`;
const rose = (a = '#d92750', b = '#ef5a7d', c = '#a81538') => `${many(5, i => `<path d="M0 0C-26-6-28-34-8-40 4-44 24-36 22-18 20-6 8 0 0 0Z" transform="rotate(${i * 72})" fill="${a}" stroke="${c}" stroke-width="1.500"/>`)}${many(4, i => `<path d="M0 2C-18-2-20-24-4-28 10-28 18-14 0 2Z" transform="rotate(${i * 90 + 30})" fill="${b}" stroke="${c}" stroke-width="1.500"/>`)}<path d="M-8 0C-8-10 8-11 8 0 8 7-3 8-3 1-3-4 4-4 4 0" fill="none" stroke="${c}" stroke-width="2.200" stroke-linecap="round"/>`;
// buds point up from their stem end at 0,0
const bud = '<path d="M0 0C-9-6-9-22 0-34 9-22 9-6 0 0Z" fill="#fff" stroke="#a9c3d3" stroke-width="1.500"/><path d="M-2-6Q-4-18 0-29" stroke="#dbe9f1" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M-5 1Q0-9 5 1Z" fill="#5aa95c"/>';
const champak = '<path d="M0 0C-15 12-14 40 0 62 14 40 15 12 0 0Z" fill="#fff3c2" stroke="#c9a550" stroke-width="2"/><path d="M0 4C-6 20-6 40 0 56 6 40 6 20 0 4Z" fill="#fffdf0" stroke="#d9bd73" stroke-width="1.400"/><path d="M-8-4H8L5 8H-5Z" fill="#5aa95c"/>';
const leaf = '<path d="M0 0C-20-16-20-52 0-78 20-52 20-16 0 0Z" fill="#2f9155"/><path d="M0-4V-68M0-20L-10-32M0-20L10-32M0-38L-10-50M0-38L10-50" stroke="#4aa968" stroke-width="2" fill="none"/>';
const garland = (n, r, s) => many(n, i => `<g transform="rotate(${i * 360 / n}) translate(0 ${-r}) scale(${s})">${bud}</g>`);
const inward = (n, r, s) => many(n, i => `<g transform="rotate(${(i + .5) * 360 / n}) translate(0 ${-r}) rotate(180) scale(${s})">${bud}</g>`);
const bow = '<path d="M0 0C-16-16-34-14-32-2S-14 12 0 0C16-16 34-14 32-2S14 12 0 0Z" fill="#2f7fd0" stroke="#12397c" stroke-width="2.500" stroke-linejoin="round"/><path d="M-4 3L-16 30-8 27-4 33 3 6ZM4 3L16 30 8 27 4 33-3 6Z" fill="#1d63b0" stroke="#12397c" stroke-width="2.500" stroke-linejoin="round"/><circle r="6" fill="#69aef0" stroke="#12397c" stroke-width="2.500"/>';
let art;

const T = {
  id: 'mom', name: 'วันแม่', font: 'Charmonman', body: 'Niramit', weight: 700, fonts: 'Charmonman:wght@700&family=Niramit:wght@400;600;700',
  vars: { ground: '#a6dcf7', on: INK, say: INK, ink: INK, line: '#cfe3f2', hi: '#ddf1fd', btn: '#1d63b0', btn2: '#174f94', focus: '#d92750', shade: '#0f3a6655', up: 1.1, room: '52px' },
  text: { wait: 'ร้อยมาลัยให้ {}', own: 'ด้ายขาดพอดี ร้อยใหม่นะ {}', done: 'ครบทุกคนแล้ว สุขสันต์วันแม่', tone: INK }, tick: [1318, 988],
  bg: `<svg width="100%" height="100%"><defs><pattern id="mm" width="190" height="210" patternUnits="userSpaceOnUse">${[[44, 50, 0, .62], [140, 150, 25, .7]].map(([x, y, r, k]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" fill="#b7e4fa"><path d="M0 0C-20-16-20-52 0-78 20-52 20-16 0 0Z" transform="rotate(118)"/><path d="M0 0C-20-16-20-52 0-78 20-52 20-16 0 0Z" transform="rotate(232)"/>${many(6, i => `<path d="${P1}" transform="rotate(${i * 60})" stroke="#a6dcf7" stroke-width="3"/>`)}</g>`).join('')}</pattern></defs><rect width="100%" height="100%" fill="url(#mm)"/></svg>`,
  icon: `<rect width="48" height="48" fill="#a6dcf7"/><g transform="translate(24 22) scale(.105)"><circle r="150" fill="none" stroke="#3f9a5f" stroke-width="34"/>${garland(18, 142, 1.9)}</g><g transform="translate(24 38) scale(.2)">${rose()}</g>`,
  tip: { w: 14, h: 27, top: -54, svg: `<svg viewBox="0 0 60 112"><g transform="translate(30 50)">${champak}</g><g transform="translate(30 34) scale(.5)">${rose()}</g><g transform="translate(30 13) scale(.8)">${bow}</g></svg>` },
  wheel: { cols: ['#fff2b0', '#ffc9da', '#ffffff', '#cdebb4', '#d3ecfb', '#e0d8ff'], ink: INK, line: '#3f9a5f', size: 38, rim: `<circle r="181" fill="none" stroke="#2f8a52" stroke-width="26"/>${garland(44, 178, .72)}${inward(40, 184, .58)}${many(4, i => `<g transform="rotate(${i * 90 + 45}) translate(0 -184) scale(.46)">${rose()}</g>`)}<circle r="172" fill="#3f9a5f"/>`, motif: () => `<g transform="scale(.72)">${jasmine}</g>`, over: () => '<circle r="170" fill="none" stroke="#3f9a5f" stroke-width="3"/>' },
  async suspense(S, d) {
    const { W, H, u } = S, cx = W / 2, cy = S.cy = H * (W > H ? .445 : .485), r = S.r = u * (W > H ? .3 : .375), N = 52, M = 44, T1 = 2350; S.box.style.background = '#a6dcf7';
    art ||= { j: pic(jasmine, 176), r: pic(rose(), 176), p: pic(rose('#f58bab', '#ffc0d1', '#cf5a80'), 176), b: pic(`<g transform="translate(0 30) scale(1.6)">${bud}</g>`, 128), l: pic(`<g transform="translate(0 44) scale(1.12)">${leaf}</g>`, 176), t: pic(`<g transform="scale(1.900) translate(0 20)"><path d="${P1}" fill="#fff" stroke="#b5cddd" stroke-width="1.300"/></g>`, 96), t2: pic(`<g transform="scale(1.900) translate(0 20)"><path d="${P1}" fill="#ffc0d1" stroke="#e58aa6" stroke-width="1.300"/></g>`, 96) };
    S.html(`<div class="fill" data-k="sky" style="background:radial-gradient(circle at 50% ${cy}px,#e6f6fe 0,#a6dcf7 ${u * .9}px)"></div>`); S.an(S.q('[data-k=sky]'), [{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
    S.field = S.canvas({ dpr: 1.75 }); S.ring = S.canvas(); S.board = S.canvas({ z: 1 }); S.fx = S.parts(S.board, [art.t, art.t, art.t2, art.j], { soft: [art.t, art.t, art.t2], g: 420, max: 34 });
    // Everything on the garland: outer buds, inner buds, roses. at = when the needle reaches it (0..1)
    const G = S.G = []; for (let i = 0; i < N; i++) G.push({ im: art.b, a: i / N * TAU, q: r * 1.04, z: r * .37, out: 1, at: i / N, x: 0, y: 0 }); for (let i = 0; i < N; i++) G.push({ im: art.b, a: (i + .5) / N * TAU, q: r * .985, z: r * .32, out: 1, at: (i + .5) / N, x: 0, y: 0 }); for (let i = 0; i < M; i++) G.push({ im: art.b, a: (i + .5) / M * TAU, q: r * .99, z: r * .29, out: -1, at: (i + .5) / M, x: 0, y: 0 }); for (let i = 0; i < 4; i++) G.push({ im: art.r, a: (i * .25 + .125) * TAU, q: r, z: r * .34, out: 1, rose: 1, at: i * .25 + .16, x: 0, y: 0 });
    const st = S.st = { p: 0, spin: 0, t: 0, drop: 0, needle: 1, k: 1, broken: false };
    const pop = v => v <= 0 ? 0 : v >= 1 ? 1 : 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2;
    S.loop(dt => {
      st.t += dt; const g = S.ring.g; S.ring.clear(); g.save(); g.translate(cx, cy); g.scale(st.k, st.k); g.rotate(st.spin);
      if (!st.broken) { g.lineCap = 'round'; g.strokeStyle = '#2f8a52'; g.lineWidth = r * .085; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, st.p)); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke() }
      for (const o of G) { const v = pop(clamp((st.p - o.at) / .05)); if (!v) continue; g.save(); if (st.broken) { o.vy += 1500 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.w += o.vw * dt; g.translate(o.x, o.y); g.rotate(o.w) } else { g.rotate(o.a); g.translate(0, -o.q); if (o.out < 0) g.rotate(Math.PI) } const z = o.z * v; g.drawImage(o.im, -z / 2, o.rose ? -z / 2 : -z * .8, z, z); g.restore() }
      if (st.needle > 0 && st.p < 1.01) { const a = TAU * Math.min(1, st.p); g.save(); g.rotate(a); g.translate(0, -r); g.globalAlpha = st.needle; g.fillStyle = '#dfe7ec'; g.strokeStyle = '#5d7389'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-4, 4.5); g.lineTo(r * .5, 0); g.lineTo(-4, -4.5); g.quadraticCurveTo(-13, 0, -4, 4.5); g.fill(); g.stroke(); g.restore() }
      g.restore();
    });
    const go = dt => { st.go = (st.go || 0) + dt * 1000; const p = clamp(st.go / T1); st.p = p < .5 ? 2 * p * p * 1.04 : (1 - (2 - 2 * p) ** 2 / 2) * 1.06; st.spin = -.9 * (1 - p); if (p >= 1) return false }; S.loop(st.fn = go);
    const sc = [392, 440, 493.88, 587.33, 659.26]; S.snd('a', (t, k) => { k.pad([98, 196, 293.66], t, 3.4, .03); for (let i = 0; i < 24; i++) { const q = i / 24, p = q < .5 ? Math.sqrt(q / 2) : 1 - Math.sqrt((1 - q) / 2); k.pluck(sc[i % 5] * 2 ** (Math.floor(i / 5) - 1), t + .05 + p * T1 / 1000, .1 + .1 * q, 1.3) } });
    await S.wait(T1);
    // The tassel is tied on
    const tail = S.tail = S.html(`<div style="position:absolute;left:${cx}px;top:${cy + r * .98}px;width:0;height:0"><svg viewBox="-60 -40 120 190" style="position:absolute;width:${r * .82}px;left:${-r * .41}px;top:${-r * .27}px;transform-origin:50% 20%">${[-1, 1, 0].map(i => `<g transform="rotate(${i * -15})">${many(4, j => `<g transform="translate(0 ${26 + j * 17}) rotate(180) scale(.62)">${bud}</g>`)}<g transform="translate(0 92) scale(.66)">${champak}</g></g>`).join('')}<g transform="scale(.8)">${rose()}</g><g transform="translate(0 -26)">${bow}</g></svg></div>`);
    S.an(tail.firstChild, [{ transform: 'translateY(-30px) scale(0)' }, { transform: 'scale(1.12) rotate(14deg)', offset: .4 }, { transform: 'rotate(-9deg)', offset: .65 }, { transform: 'rotate(4deg)', offset: .85 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }); S.snd('a', (t, k) => { k.pluck(784, t, .26, 1.6); k.pluck(1174.66, t + .09, .2, 1.6) }); await S.wait(560);
  },
  after: d => d.own ? 1100 : 1700, head: d => d.own ? 500 : 900,
  reveal(S, d) {
    const { W, H, u, r, cy, st, G } = S, cx = W / 2; S.unloop(st.fn); st.p = 1.06; st.spin = 0; st.needle = 0; S.tone(INK);
    const size = fit(d.name, T, r * 1.42, r * .82, r * 1.22), put = (dy = 0) => { const e = S.html(`<div style="position:absolute;z-index:1;left:50%;top:${cy + dy}px;translate:-50% -50%"></div>`); e.append(letter(d.name, T, size, [{ stroke: '#fff', w: .2 }, { fill: INK }], { pad: .6 })); return e };
    if (d.own) {
      st.broken = true; for (const o of G) { const s = Math.sin(o.a), c = -Math.cos(o.a); o.x = s * o.q; o.y = c * o.q; o.w = o.a + (o.out < 0 ? Math.PI : 0); o.vx = s * R(60, 260) + R(-60, 60); o.vy = c * R(60, 200) - R(60, 260); o.vw = R(-8, 8) }
      S.snd('b', (t, k) => { k.tone('triangle', 1760, t, .4, .16, 520); k.hiss(3000, t, .3, .05, 'bandpass'); for (let i = 0; i < 22; i++) k.mallet(R(900, 2300), t + .25 + Math.random() ** 1.6 * 1.3, R(.03, .09)); [[.5, 392], [.8, 370], [1.1, 329.63]].forEach(([x, f], i) => k.pluck(f, t + x, .24, i < 2 ? .5 : 1.6)) });
      if (S.tail) S.an(S.tail, [{ transform: 'none' }, { transform: `translate(${u * .1}px,${H}px) rotate(70deg)` }], { duration: 900, easing: 'cubic-bezier(.5,0,1,.7)' }); S.an(put(-r * .08), [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 350, easing: 'ease-out' }); return;
    }
    // Sunflower spiral: every flower opens as the wave from the centre reaches it
    const F = [], sp = Math.min(58, 40 + W / 60), hole = r * 1.12, max = Math.hypot(W / 2, Math.max(cy, H - cy)) + 40, foot = H - Math.max(150, H * .05 + 128); for (let i = 1; i < 2200; i++) { const q = sp * .6 * Math.sqrt(i), a = i * 2.39996; if (q > max) break; if (q < hole) continue; const x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q; if (x < -50 || x > W + 50 || y < -50 || y > foot) continue; F.push({ x, y, q, w: R(0, TAU), z: sp * R(1.5, 1.95), im: i % 11 === 0 ? art.r : i % 7 === 3 ? art.p : art.j }) }
    const L = []; for (let y = -20; y < H + 60; y += 52) for (let x = -20; x < W + 60; x += 46) L.push({ x: x + R(-14, 14), y: y + R(-14, 14), w: R(0, TAU), z: R(96, 130), q: Math.hypot(x - cx, y - cy) }); L.sort(() => Math.random() - .5);
    const back = document.createElement('canvas'), f = S.field, bg = back.getContext('2d'); let t = 0, wave2 = 0; back.width = f.c.width; back.height = f.c.height; bg.scale(f.q, f.q); bg.fillStyle = '#1f6f42'; bg.fillRect(0, 0, W, H); for (const o of L) { bg.save(); bg.translate(o.x, o.y); bg.rotate(o.w); bg.drawImage(art.l, -o.z / 2, -o.z / 2, o.z, o.z); bg.restore() }
    const speed = max / 1.15, face = r * 1.02;
    const paint = dt => {
      t += dt; const g = f.g, edge = t * speed * 1.25; f.clear();
      g.save(); g.beginPath(); g.arc(cx, cy, Math.max(face, edge + face), 0, TAU); g.arc(cx, cy, face, 0, TAU, true); g.clip(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(back, 0, 0); g.restore();
      let busy = edge < max + 60; for (const o of F) { const v = (t - .1 - (o.q - hole) / speed) / .42; if (v <= 0) { busy = true; continue } const k = v >= 1 ? 1 : 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2; if (v < 1) busy = true; const bump = wave2 ? Math.exp(-((((t - wave2) * speed * .8 - o.q) / 70) ** 2)) * .42 : 0; g.save(); g.translate(o.x, o.y); g.rotate(o.w - (1 - Math.min(1, v)) * 2.2 + bump); const z = o.z * Math.max(0, k) * (1 + bump); g.drawImage(o.im, -z / 2, -z / 2, z, z); g.restore() }
      if (wave2 && (t - wave2) * speed * .8 > max + 200) wave2 = 0; if (!busy && !wave2) return false;
    };
    S.loop(paint); S.at(120, () => { const k = S.q('[data-k=sky]'); k.style.background = `radial-gradient(circle at 50% ${cy}px,#fff 0,#dff3fe ${r}px,#a6dcf7 ${u}px)` });
    let e = 0; S.loop(dt => { e += dt; st.k = 1 + .1 * Math.exp(-e * 5) * Math.sin(e * 16); if (e > .9) st.spin = (e - .9) * .05 * clamp((e - .9) / 2) });
    if (S.tail) S.an(S.tail.firstChild, [{ transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }], { duration: 2100, iterations: 1 / 0, direction: 'alternate', easing: 'ease-in-out' });
    const n = put(-r * .07); S.an(n, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.12)', offset: .55 }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 260, easing: 'ease-out' });
    // The line of text rides on a ribbon so it reads over the flowers
    const who = $('who'), fs = parseFloat(getComputedStyle(who).fontSize), rw = Math.min(W - 12, width(who.textContent, T.font, 700) * fs + 74), rb = S.html(`<svg viewBox="0 0 ${rw} ${fs * 1.9}" style="position:absolute;z-index:1;left:${(W - rw) / 2}px;top:${who.offsetTop + who.offsetHeight / 2 - fs * .95}px;width:${rw}px;height:${fs * 1.9}px"><path d="M2 ${fs * .32}H34V${fs * 1.88}H2L14 ${fs * 1.1}ZM${rw - 2} ${fs * .32}H${rw - 34}V${fs * 1.88}H${rw - 2}L${rw - 14} ${fs * 1.1}Z" fill="#174f94"/><path d="M20 2H${rw - 20}V${fs * 1.66}H20Z" fill="#1d63b0"/><path d="M20 8H${rw - 20}M20 ${fs * 1.66 - 6}H${rw - 20}" stroke="#a6dcf7" stroke-width="1.500"/></svg>`);
    S.an(rb, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1.04)', offset: .7 }, { transform: 'none' }], { duration: 480, delay: 640, easing: 'ease-out' }); S.at(620, () => S.tone('#fff'));
    S.snd('b', (t, k) => {
      [196, 246.94, 293.66, 392, 493.88, 587.33, 783.99, 987.77, 1174.66].forEach((f, i) => k.pluck(f, t + i * .035, .2, 2.4)); k.pad([196, 246.94, 293.66, 392], t + .1, d.done ? 7 : 5, .034); k.hiss(2400, t, .16, 1.2, 'bandpass', 6000, .5);
      // an original lullaby for music box
      [[0, 783.99], [.3, 987.77], [.6, 1174.66], [.9, 987.77], [1.2, 880], [1.5, 1046.5], [1.8, 987.77], [2.1, 783.99], [2.7, 880], [3, 783.99], ...(d.done ? [[3.4, 987.77], [3.7, 1174.66], [4, 1318.51], [4.3, 1567.98]] : [])].forEach(([x, f]) => { k.tone('sine', f * 2, t + .75 + x, .13, .9); k.tone('sine', f * 6, t + .75 + x, .03, .2); k.pluck(f, t + .75 + x, .1, 1.2) });
    });
    S.buzz([40, 60, 40]); S.fx.burst(46, cx, cy, 0, TAU, 260, 1100, 22, 48); S.at(1300, () => S.fx.rain(6));
    if (d.done) [1900, 3300].forEach((m, i) => S.at(m, () => { for (const o of F) if (o.im === art.j && Math.random() < .28) o.im = i ? art.r : art.p; wave2 = t; S.unloop(paint); S.loop(paint); S.fx.burst(40, cx, cy, 0, TAU, 300, 1300, 22, 48); S.snd('b', (t, k) => [392, 493.88, 587.33, 783.99, 987.77].forEach((f, j) => k.pluck(f * (i + 1), t + j * .05, .18, 2))) }));
  }
};
THEMES.push(T);
}
