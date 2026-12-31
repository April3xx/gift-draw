// Christmas: an enamel tray, a gift box that bursts, snow-capped lettering.
{
const { TAU, R, petal, bloom, flat, curl, fit, letter, snowOn } = FX;
const petals = (k, r, x, y, f) => Array.from({ length: k }, (_, i) => `<ellipse cy="${-r}" rx="${x}" ry="${y}" fill="${f}" transform="rotate(${i * 360 / k})"/>`).join('');
const flower = `<path d="M-8 6C-30 2-36 14-40 20-24 24-12 20-4 10M8 6C30 2 36 14 40 20 24 24 12 20 4 10" fill="#1f7a55"/>${petals(7, 13, 9, 12, '#c91f4f')}${petals(6, 8, 6, 8, '#f0668f')}${petals(5, 4, 3.4, 5, '#ffd9e4')}<circle r="3.4" fill="#ffcf45"/>`;
const dots = Array.from({ length: 24 }, (_, i) => `<circle cy="-184" r="${i % 2 ? 3 : 5}" fill="${i % 2 ? '#ffcf45' : '#fff'}" transform="rotate(${i * 15})"/>`).join('');
const cols = ['#ffcf45', '#ff9fbd', '#ffffff', '#ff936f', '#94d3f2', '#b3dd74'];
const box = `<svg data-k="body" viewBox="0 0 200 200"><path d="M22 84h156v100q0 8-8 8H30q-8 0-8-8z" fill="#2446b0"/><path d="M130 84h48v100q0 8-8 8h-40z" fill="#17307f"/><g fill="#fff"><circle cx="48" cy="112" r="6"/><circle cx="66" cy="146" r="6"/><circle cx="44" cy="172" r="6"/><circle cx="148" cy="116" r="6"/><circle cx="160" cy="150" r="6"/><circle cx="140" cy="174" r="6"/></g><path d="M84 84h32v108H84z" fill="#ffcf45"/><path d="M104 84h12v108h-12z" fill="#e8a81f"/></svg><i data-k="glow" style="position:absolute;inset:22% -8% 50%;border-radius:50%;background:radial-gradient(closest-side,#fff 10%,#ffcf45 45%,#ffcf4500);opacity:0"></i><svg data-k="lid" viewBox="0 0 200 200" style="transform-origin:50% 40%"><path d="M100 50C70 4 28 14 34 36c4 16 40 18 66 14zM100 50c30-46 72-36 66-14-4 16-40 18-66 14z" fill="#ffcf45" stroke="#e8a81f" stroke-width="5" stroke-linejoin="round"/><path d="M92 46C76 26 56 24 54 32c-1 8 20 14 38 14zM108 46c16-20 36-22 38-14 1 8-20 14-38 14z" fill="#b97a10"/><rect x="12" y="50" width="176" height="38" rx="7" fill="#3a62d8"/><path d="M130 50h51q7 0 7 7v24q0 7-7 7h-51z" fill="#2446b0"/><path d="M82 50h36v38H82z" fill="#ffcf45"/><path d="M104 50h14v38h-14z" fill="#e8a81f"/><circle cx="100" cy="50" r="13" fill="#ffcf45" stroke="#e8a81f" stroke-width="5"/></svg>`;
const ring = (k, q, x, y, a, b, s) => `<div class="ring fill"><svg viewBox="-200 -200 400 400">${Array.from({ length: k }, (_, i) => `<g transform="rotate(${(i + s) * 360 / k})"><ellipse cy="${-q}" rx="${x}" ry="${y}" fill="${a}"/><ellipse cy="${-q - y * .12}" rx="${x * .62}" ry="${y * .72}" fill="${b}"/></g>`).join('')}</svg></div>`;
let art;
// Candy-cane stripes for the big name
const candy = (g, em) => { const c = document.createElement('canvas'), q = g.getTransform().a, w = Math.max(6, Math.round(em * .3 * q)); c.width = c.height = w; const k = c.getContext('2d'); k.fillStyle = '#d5133a'; k.fillRect(0, 0, w, w); k.strokeStyle = '#fff'; k.lineWidth = w * .2; for (const o of [-1, 0, 1]) { k.beginPath(); k.moveTo(o * w - 2, w + 2); k.lineTo((o + 1) * w + 2, -2); k.stroke() } const p = g.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix([1 / q, 0, 0, 1 / q, 0, 0])); return p };

const T = {
  id: 'xmas', name: 'คริสต์มาส', font: 'Pattaya', body: 'Niramit', weight: 400, fonts: 'Pattaya&family=Niramit:wght@400;600;700',
  vars: { ground: '#b8173c', say: '#ffd75e', ink: '#17307f', line: '#cdd5ec', hi: '#fff0bd', btn: '#17307f', btn2: '#2443a6', focus: '#ffcf45', shade: '#5c061999', up: 1.16 },
  lift: 2.4,
  text: { wait: '{} ได้ของขวัญของ…', own: 'เสียใจด้วยนะ {}', done: 'ครบแล้ว เมอร์รี่คริสต์มาส สวัสดีปีใหม่' },
  icon: '<rect width="48" height="48" fill="#b8173c"/><path d="M11 21h26v17H11z" fill="#2446b0"/><path d="M8 15h32v8H8z" fill="#3a62d8"/><path d="M21 15h6v23h-6z" fill="#ffcf45"/><path d="M24 15c-5-9-13-6-11-2 1 3 7 3 11 2zm0 0c5-9 13-6 11-2-1 3-7 3-11 2z" fill="#ffcf45"/>',
  tip: { w: 10, h: 15.5, top: -22, svg: '<svg viewBox="0 0 48 88"><path d="M20 0h8l2 34c12 5 15 16 12 28-3 12-11 20-18 26-7-6-15-14-18-26-3-12 0-23 12-28z" fill="#eef1f6" stroke="#17307f" stroke-width="3" stroke-linejoin="round"/><path d="M24 42c8 1 11 8 9 17-2 8-6 13-9 16-3-3-7-8-9-16-2-9 1-16 9-17z" fill="#b9c2d3"/><path d="M17 56c0-6 3-9 6-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>' },
  wheel: { cols, ink: '#17307f', line: '#17307f', size: 38, rim: `<circle r="198" fill="#fff"/><circle r="194" fill="#17307f"/>${dots}`, motif: () => flower, over: () => '<circle r="170" fill="none" stroke="#fff" stroke-width="4"/>' },
  // Snow along the top of the headline, one canvas per line of text
  headline(el) {
    el.querySelectorAll('canvas').forEach(c => c.remove()); const node = el.firstChild; if (!node?.data) return;
    const box = el.getBoundingClientRect(), cs = getComputedStyle(el), em = parseFloat(cs.fontSize), q = Math.min(devicePixelRatio || 1, 2), lines = [], r = document.createRange();
    for (let i = 0; i < node.length; i++) { r.setStart(node, i); r.setEnd(node, i + 1); const b = r.getClientRects()[0]; if (!b) continue; const l = lines.at(-1); if (l && Math.abs(l.top - b.top) < em * .5) l.t += node.data[i]; else lines.push({ top: b.top, left: b.left, t: node.data[i] }) }
    for (const l of lines) {
      const c = document.createElement('canvas'), g = c.getContext('2d'), f = `400 ${em}px Pattaya`; g.font = f; const m = g.measureText(l.t), w = m.width + em, h = em * 2.1;
      const m2 = document.createElement('canvas'); m2.width = c.width = w * q; m2.height = c.height = h * q; const k = m2.getContext('2d', { willReadFrequently: true });
      k.scale(q, q); k.font = f; k.fillText(l.t, em / 2, em * .5 + m.fontBoundingBoxAscent); snowOn(k, c.width, c.height, em * q, .62, g);
      c.setAttribute('aria-hidden', 'true'); c.style.cssText = `width:${w}px;height:${h}px;left:${l.left - box.left - em / 2}px;top:${l.top - box.top - em * .5}px`; el.append(c);
    }
  },
  async suspense(S) {
    const w = S.u * .6; art ||= [petal('#c91f4f', '#f0668f'), petal('#f0668f', '#ffd9e4'), petal('#ffffff', '#ffd9e4'), bloom([[7, 25, 17, 21, '#c91f4f'], [6, 13, 11, 14, '#f0668f']], '#ffcf45'), bloom([[7, 25, 17, 21, '#ffffff'], [6, 13, 11, 14, '#ff9fbd']], '#ffcf45'), flat('#ffcf45'), flat('#17307f'), flat('#ffffff'), flat('#1f7a55'), curl('#ffcf45'), curl('#17307f'), curl('#c91f4f')];
    S.box.style.background = '#5a0619';
    S.html('<div class="fill" data-k="dim" style="background:#5a0619"></div>'); S.html('<div class="fill" data-k="flood" style="visibility:hidden"></div>');
    S.html(`<div class="mid" data-k="bloom" style="width:${S.u}px;height:${S.u}px;visibility:hidden">${ring(8, 150, 26, 48, '#14593d', '#1f7a55', .5)}${ring(10, 124, 46, 62, '#9c1238', '#c91f4f', 0)}${ring(10, 104, 38, 56, '#d93a6c', '#f0668f', .5)}</div>`);
    S.board = S.canvas(); S.fx = S.parts(S.board, art, { soft: art.slice(0, 5) });
    const b = S.html(`<div class="mid" data-k="box" style="width:${w}px;height:${w}px;transform-origin:50% 100%">${box}</div>`); b.querySelectorAll('svg').forEach(e => e.classList.add('fill'));
    const k = n => S.q(`[data-k=${n}]`);
    S.an(k('dim'), [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }], { duration: 300, easing: 'ease-out' });
    S.an(document.getElementById('who'), [{ opacity: 0, transform: 'translateY(-20px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 250, easing: 'ease-out' });
    S.an(b, [{ transform: `translateY(${-S.H}px) rotate(-14deg)`, easing: 'cubic-bezier(.5,0,1,.7)' }, { transform: 'none', offset: .5 }, { transform: 'scale(1.28,.68)', offset: .62 }, { transform: 'scale(.9,1.14) translateY(-7%)', offset: .78 }, { transform: 'none' }], { duration: 800, delay: 120 });
    S.at(520, () => { S.snd('a', (t, k) => k.thud(t)); S.buzz(40); const y = S.H / 2 + w / 2; S.fx.burst(26, S.W / 2, y, -.7, .1, 200, 620); S.fx.burst(26, S.W / 2, y, Math.PI - .1, Math.PI + .7, 200, 620); S.shake(8, 320) });
    await S.wait(930);
    const L = 2000, f = []; for (let i = 0; i <= 40; i++) { const p = i / 40, v = p * p, d = i % 2 ? 1 : -1; f.push({ transform: `translate(${d * v * 9}px,${-Math.abs(Math.sin(p * 19)) * v * 10}px) rotate(${d * v * 5}deg) scale(${1 + v * .16})` }) }
    S.an(b, f, { duration: L }); S.an(k('lid'), [{ transform: 'none' }, { transform: 'translateY(-2%)', offset: .5 }, { transform: 'translateY(-9%) rotate(3deg)' }], { duration: L }); S.an(k('glow'), [{ opacity: 0, transform: 'scale(.5)' }, { opacity: .35, offset: .5 }, { opacity: 1, transform: 'scale(1.25)' }], { duration: L });
    S.snd('a', (t, k) => k.roll(t, L / 1000)); await S.wait(L);
  },
  after: d => d.own ? 700 : 1000,
  reveal(S, d) {
    const k = n => S.q(`[data-k=${n}]`), u = S.u; S.tone('#17307f');
    const size = fit(d.name, T, u * .47, u * .3), plate = S.html(`<div class="mid" style="display:grid;place-items:center;width:${u * .58}px;height:${u * .58}px;border-radius:50%;background:#fff;border:${u * .022}px solid #17307f;outline:${u * .012}px solid #fff;box-shadow:0 14px 26px #3a041088"></div>`);
    const name = letter(d.name, T, size, [{ stroke: '#8c0d2b', w: .09 }, { fill: candy }], { snow: true }); name.style.cssText += ';position:absolute;left:50%;top:50%;translate:-50% -50%'; plate.append(name);
    k('flood').style.cssText += `;visibility:visible;background:${d.own ? '#c9d1e6' : cols[d.name.length % 6 === 2 ? 0 : d.name.length % 6]}`;
    S.an(k('flood'), [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }], { duration: d.own ? 900 : 520, easing: 'cubic-bezier(.2,.7,.2,1)' });
    S.an(k('glow'), [{ opacity: 1 }, { opacity: 0 }], { duration: 150 });
    if (d.own) {
      S.snd('b', (t, k) => [[0, 311], [.32, 293.7], [.64, 277.2], [.96, 261.6]].forEach(([x, f], i) => { const l = i < 3 ? .3 : 1, e = i < 3 ? f * .97 : f * .8; k.tone('sawtooth', f, t + x, .13, l, e); k.tone('triangle', f, t + x, .2, l, e) }));
      S.an(k('lid'), [{ transform: 'translateY(-9%) rotate(3deg)' }, { transform: 'translate(18%,-30%) rotate(30deg)', offset: .3 }, { transform: `translate(60%,${S.H}px) rotate(110deg)` }], { duration: 1100, easing: 'ease-in' });
      S.an(k('box'), [{ transform: 'none' }, { transform: 'scale(1.1,.8)', offset: .3 }, { transform: `translateY(${S.H}px)` }], { duration: 1000, easing: 'ease-in' });
      S.an(plate, [{ transform: 'scale(0)' }, { transform: 'scale(1.05)', offset: .35 }, { transform: 'rotate(16deg)', offset: .55 }, { transform: 'rotate(-9deg)', offset: .75 }, { transform: 'rotate(-5deg)' }], { duration: 1700, delay: 150, easing: 'ease-out' });
      return;
    }
    S.snd('b', (t, k) => {
      k.boom(t); t += .35;
      [[0, 392], [.13, 392], [.26, 392], [.39, 523.25], [.39, 659.25], [.39, 783.99], ...(d.done ? [[.95, 587.33], [.95, 739.99], [.95, 880], [1.4, 659.25], [1.4, 830.6], [1.4, 987.77], [1.4, 1318.5]] : [])].forEach(([x, f]) => k.brass(f, t + x, x < .39 ? .13 : 1.1));
      for (let i = 0; i < 18; i++) { k.tone('sine', [1568, 2093, 2637, 3136][i % 4], t + .5 + i * .075, .05, .4); k.hiss(7600, t + .4 + i * .15, i % 2 ? .05 : .1, .07, 'bandpass', 0, .004, 3) }
    });
    S.buzz([80, 40, 160]); k('bloom').style.visibility = 'visible';
    const flash = S.html('<div class="mid" style="width:40vmax;height:40vmax;border-radius:50%;background:radial-gradient(closest-side,#fff 30%,#ffe9a8 60%,#ffe9a800);opacity:0"></div>');
    S.an(flash, [{ opacity: 1, transform: 'scale(.2)' }, { opacity: .9, transform: 'scale(2.4)', offset: .35 }, { opacity: 0, transform: 'scale(4)' }], { duration: 650, easing: 'ease-out' }); S.shake(16, 520);
    S.an(k('lid'), [{ transform: 'none' }, { transform: `translate(30%,${-S.H * 1.3}px) rotate(560deg)` }], { duration: 850, easing: 'cubic-bezier(.1,.6,.4,1)' });
    S.an(k('box'), [{ transform: 'scale(1.16)', opacity: 1 }, { transform: 'scale(1.55,.35)', opacity: 1, offset: .4 }, { transform: 'scale(1.9,0)', opacity: 0 }], { duration: 320 });
    [...k('bloom').children].forEach((e, i) => { const dir = i % 2 ? -1 : 1; S.an(e, [{ transform: `scale(0) rotate(${dir * -140}deg)` }, { transform: 'scale(1) rotate(0deg)' }], { duration: 1000, delay: 120 + i * 110, easing: 'cubic-bezier(.2,1.45,.35,1)' }); S.an(e, [{ rotate: '0deg' }, { rotate: dir * 360 + 'deg' }], { duration: 60000 + i * 15000, iterations: 1 / 0 }) });
    S.an(plate, [{ transform: 'scale(0) rotate(-50deg)' }, { transform: 'scale(1.22) rotate(6deg)', offset: .45 }, { transform: 'scale(.94) rotate(-3deg)', offset: .68 }, { transform: 'none' }], { duration: 900, delay: 200, easing: 'ease-out' });
    S.fx.burst(170, S.W / 2, S.H / 2, 0, TAU, 350, 1700); S.fx.rain(26);
    const side = () => { S.fx.burst(42, -10, S.H * .85, -1.35, -.65, 900, 1900); S.fx.burst(42, S.W + 10, S.H * .85, Math.PI + .65, Math.PI + 1.35, 900, 1900) };
    S.at(550, side); if (d.done) [1200, 1900, 2600].forEach(m => S.at(m, () => { side(); S.snd('b', (t, k) => k.thud(t)) })); else S.at(7000, () => S.fx.rain(0));
  }
};
THEMES.push(T);
}
