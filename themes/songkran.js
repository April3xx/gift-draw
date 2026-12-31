// Songkran: a silver water bowl, a water gun, and a thrown bowl of water that hits the screen and runs down it.
{
const { TAU, R, clamp, span, ease, sprite, fit, reach } = FX, $ = i => document.getElementById(i);
const NAVY = '#06304f';
// Flowers are written once as path data and used both in SVG and on canvas.
const LP = 'M0 0C-15-7-19-27-4-34 9-34 15-14 0 0Z', HP = 'M0 0C-22-10-26-34-12-38-7-44 7-44 12-38 26-34 22-10 0 0Z', LEAF = 'M0 0C-20-18-18-52 0-74 18-52 20-18 0 0Z';
const five = f => [0, 72, 144, 216, 288].map(f).join('');
const lee = (edge = '#f2b0c4') => `${five(a => `<path d="${LP}" transform="rotate(${a})" fill="#fff" stroke="${edge}" stroke-width="1.6"/>`)}${five(a => `<path d="M0 0C-7-4-8-13-2-17 5-16 6-7 0 0Z" transform="rotate(${a})" fill="#ffc21f"/>`)}`;
const P = {}; const path = d => P[d] ||= new Path2D(d);
const paintLee = (g, x, y, k, r, c = '#fff', e = '#ffd9e6', m = '#ffb400') => { g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); for (let i = 0; i < 5; i++) { g.fillStyle = c; g.strokeStyle = e; g.lineWidth = 1.4; g.fill(path(LP)); g.stroke(path(LP)); g.rotate(TAU / 5) } for (let i = 0; i < 5; i++) { g.fillStyle = m; g.fill(path('M0 0C-7-4-8-13-2-17 5-16 6-7 0 0Z')); g.rotate(TAU / 5) } g.restore() };
const paintHib = (g, x, y, k, r, a, b) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); for (let i = 0; i < 5; i++) { g.fillStyle = a; g.fill(path(HP)); g.strokeStyle = b; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -4); g.lineTo(0, -31); g.moveTo(0, -10); g.lineTo(-8, -27); g.moveTo(0, -10); g.lineTo(8, -27); g.stroke(); g.rotate(TAU / 5) } g.fillStyle = b; g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.fill(); g.strokeStyle = '#ffd52e'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(12, -8, 20, -24); g.stroke(); g.fillStyle = '#ffd52e'; for (const [u, v] of [[20, -26], [15, -23], [23, -20]]) { g.beginPath(); g.arc(u, v, 3.4, 0, TAU); g.fill() } g.restore() };
const paintLeaf = (g, x, y, k, r, a, b) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); g.fillStyle = a; g.fill(path(LEAF)); g.strokeStyle = b; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -66); for (let i = 1; i < 5; i++) { g.moveTo(0, -i * 12); g.lineTo(-11, -i * 12 - 9); g.moveTo(0, -i * 12); g.lineTo(11, -i * 12 - 9) } g.stroke(); g.restore() };
// A loud summer-shirt print, laid on a jittered grid that repeats the same way every time
const shirts = [['#ff6fa8', '#ff94bf', '#ffd52e', '#e0246f', '#12a5a0', '#0c7f86'], ['#25c3de', '#6fdcee', '#ffd52e', '#ff5a96', '#0f9a86', '#0a7468'], ['#ff9440', '#ffb173', '#ffe14d', '#e8431f', '#1593b8', '#0c6f91']];
const shirt = (g, w, h, c) => {
  g.fillStyle = c[0]; g.fillRect(0, 0, w, h); let n = 7; const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647, s = 118;
  for (let y = -1; y < h / s + 1; y++) for (let x = -1; x < w / s + 1; x++) { const px = (x + .5 + (y % 2 ? .5 : 0) + (rnd() - .5) * .3) * s, py = (y + .5 + (rnd() - .5) * .3) * s, r = rnd() * TAU, i = Math.abs(x * 2 + y * 3) % 3;
    paintLeaf(g, px, py, 1.02, r + .5, c[4], c[5]); paintLeaf(g, px, py, .9, r + 2.5, c[4], c[5]); paintLeaf(g, px, py, .8, r + 4.4, c[1], c[0]);
    if (i === 0) paintHib(g, px, py, 1.1, r, c[2], c[3]); else if (i === 1) paintLee(g, px, py, 1.15, r); else paintHib(g, px, py, .95, r, c[3], c[2]) }
};
const spots = [[50, 60, 1, 10], [160, 170, 1.15, 50], [165, 40, .7, 120], [45, 185, .8, 200]].flatMap(([x, y, k, r], i) => [-210, 0, 210].flatMap(a => [-230, 0, 230].map(b => [x + a, y + b, k, r, i]))).filter(([x, y, k]) => x > -78 * k && x < 210 + 78 * k && y > -78 * k && y < 230 + 78 * k);
const print = (id, c, e) => `<svg width="100%" height="100%"><defs><pattern id="${id}" width="210" height="230" patternUnits="userSpaceOnUse">${spots.map(([x, y, k, r, i]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" fill="${c}"><path d="${LEAF}" transform="rotate(150)"/><path d="${LEAF}" transform="rotate(265) scale(.9)"/>${five(a => `<path d="${i % 2 ? LP : HP}" transform="rotate(${a})" stroke="${e}" stroke-width="2"/>`)}</g>`).join('')}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
const wall = (g, w, h) => { g.fillStyle = '#0a86a6'; g.fillRect(0, 0, w, h); for (let Y = 0; Y < h; Y += 230) for (let X = 0; X < w; X += 210) for (const [x, y, k, r, i] of spots) { if (x < 0 || y < 0 || x >= 210 || y >= 230) if (X && Y && X + 210 < w && Y + 230 < h) continue; g.save(); g.translate(X + x, Y + y); g.rotate(r * TAU / 360); g.scale(k, k); g.fillStyle = '#1595b6'; g.strokeStyle = '#0a86a6'; g.lineWidth = 2; g.save(); g.rotate(150 * TAU / 360); g.fill(path(LEAF)); g.rotate(115 * TAU / 360); g.scale(.9, .9); g.fill(path(LEAF)); g.restore(); for (let j = 0; j < 5; j++) { g.fill(path(i % 2 ? LP : HP)); g.stroke(path(i % 2 ? LP : HP)); g.rotate(TAU / 5) } g.restore() } };

const petals = Array.from({ length: 30 }, (_, i) => `<path d="M-13-171C-15-184-8-193 0-196 8-193 15-184 13-171Z" fill="${i % 2 ? '#c4d2de' : '#dfe8ef'}" stroke="#8298ad" stroke-width="1.6" transform="rotate(${i * 12})"/><path d="M0-176V-190" stroke="#fff" stroke-width="2.4" stroke-linecap="round" transform="rotate(${i * 12 - 1.4})"/>`).join('');
const gun = '<svg viewBox="0 0 80 88"><g transform="rotate(90 40 40) translate(0 2)"><path d="M12 40l-7 25q-1 5 4 5h10q4 0 5-4l5-22z" fill="#ff8a1f" stroke="#06304f" stroke-width="3" stroke-linejoin="round"/><path d="M34 45q1 13 12 11" fill="none" stroke="#06304f" stroke-width="3"/><rect x="16" y="6" width="38" height="21" rx="9" fill="#a5ecf8" stroke="#06304f" stroke-width="3"/><path d="M19 17h32v2q0 5-6 5H25q-6 0-6-5z" fill="#23b6da"/><path d="M8 27h54q6 0 6 6v3q0 9-9 9H13q-8 0-8-8v-5q0-5 3-5z" fill="#e0246f" stroke="#06304f" stroke-width="3"/><path d="M14 33h30" stroke="#ffa9ca" stroke-width="4" stroke-linecap="round"/><rect x="67" y="29" width="13" height="10" rx="2" fill="#ffd52e" stroke="#06304f" stroke-width="3"/></g></svg>';
// The bowl seen from the side, chased with lotus petals
const lotus = Array.from({ length: 9 }, (_, i) => { const a = (i - 4) / 4.6 * Math.PI / 2, x = 150 + Math.sin(a) * 104, w = 19 * Math.cos(a) + 3; return `<path d="M${x - w} 168C${x - w} 138 ${x - w * .4} 122 ${x} 112 ${x + w * .4} 122 ${x + w} 138 ${x + w} 168Z" fill="url(#bw)" stroke="#6f869c" stroke-width="2.4"/><path d="M${x} 124V160" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>` }).join('');
const bowl = `<svg viewBox="0 0 300 236"><defs><linearGradient id="bw"><stop offset="0" stop-color="#8298ad"/><stop offset=".22" stop-color="#eef4f8"/><stop offset=".45" stop-color="#fff"/><stop offset=".7" stop-color="#b9c9d7"/><stop offset="1" stop-color="#71889e"/></linearGradient></defs>
<path d="M104 196h92l10 26q1 8-9 8H103q-10 0-9-8z" fill="url(#bw)" stroke="#6f869c" stroke-width="3"/><path d="M18 66C20 150 66 204 150 204S280 150 282 66Z" fill="url(#bw)" stroke="#6f869c" stroke-width="3"/>${lotus}<path d="M21 88Q150 134 279 88" fill="none" stroke="#6f869c" stroke-width="2.5"/><path d="M23 98Q150 144 277 98" fill="none" stroke="#fff" stroke-width="3"/>
<ellipse cx="150" cy="66" rx="133" ry="36" fill="#eef4f8" stroke="#6f869c" stroke-width="3"/><ellipse cx="150" cy="69" rx="121" ry="29" fill="#7d93a8"/><path d="M36 60Q150 20 264 60 210 46 150 46T36 60Z" fill="#5d7389"/><g data-k="wet"><ellipse cx="150" cy="69" rx="121" ry="29" fill="#0f9cc0"/><ellipse cx="150" cy="74" rx="112" ry="23" fill="#35cbe8"/><path d="M58 70q30-12 62-4M190 84q26 3 44-9" stroke="#d6f8ff" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="translate(104 78) scale(.62 .36)">${lee()}</g><g transform="translate(186 68) scale(.7 .4) rotate(40)">${lee()}</g><g transform="translate(150 86) scale(.5 .3) rotate(80)">${lee()}</g></g></svg>`;

// ---------- water on glass: drops are summed into a height field, then lit and refracted in one pass
const VS = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}';
const DV = '#version 300 es\nin vec2 a;in vec4 d;in float s;uniform vec2 r;out vec2 v;out float k;void main(){v=a;k=s;vec2 p=(d.xy+a*d.zw)/r*2.-1.;gl_Position=vec4(p.x,-p.y,0,1);}';
const DF = '#version 300 es\nprecision highp float;in vec2 v;in float k;out vec4 o;void main(){float q=max(0.,1.-dot(v,v));o=vec4(k*q*q,0,0,1);}';
const WF = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D f,b,b2;uniform vec2 r;uniform float t,m,x,z;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 G(vec2 p){float a=h(p)*6.2832;return vec2(cos(a),sin(a));}
float n(vec2 p){vec2 i=floor(p),d=fract(p),u=d*d*d*(d*(d*6.-15.)+10.);return .5+.72*mix(mix(dot(G(i),d),dot(G(i+vec2(1,0)),d-vec2(1,0)),u.x),mix(dot(G(i+vec2(0,1)),d-vec2(0,1)),dot(G(i+vec2(1,1)),d-vec2(1,1)),u.x),u.y);}
float w(vec2 p){return n(p*vec2(1.,.6)+vec2(0.,t*1.9))*.62+n(p*2.3+vec2(t*.6,t*3.1))*.3+n(p*5.1+vec2(-t*.5,t*4.4))*.13;}
float H(vec2 p){float q=texture(f,p).r;return (1.-exp(-2.6*max(q-.2,0.)))*1.15+w(p*r/92./z)*.95*smoothstep(.55,2.,q);}
vec3 bg(vec2 p){p.y=1.-p.y;return mix(texture(b2,p).rgb,texture(b,p).rgb,x);}
void main(){
 float q=texture(f,v).r,k=smoothstep(.2,.27,q),th=smoothstep(.6,2.4,q);vec2 e=1.6*z/r;
 vec2 g=vec2(H(v+vec2(e.x,0))-H(v-vec2(e.x,0)),H(v+vec2(0,e.y))-H(v-vec2(0,e.y)));
 vec3 N=normalize(vec3(-g*mix(4.2,9.,th),1.));vec2 u=N.xy*vec2(1.,r.x/r.y)*mix(.035,.17,smoothstep(.1,1.4,q));
 vec3 c=vec3(bg(v+u*.9).r,bg(v+u).g,bg(v+u*1.12).b);
 c=mix(c,vec3(.6,.93,1.),.06+mix(.32,.13,x)*th);
 vec2 p=v*r/58./z;p+=.55*vec2(n(p*.8+t*.7),n(p*.8+9.-t*.6));float A=abs(2.*n(p+vec2(0.,t*1.5))-1.),B=abs(2.*n(p*1.35+vec2(7.+t*.5,t*1.1))-1.);c=mix(c,vec3(.93,1.,1.),pow(1.-min(A,B),11.)*.42*th);
 vec3 L=normalize(vec3(-.45,.75,.62));float s=pow(max(dot(reflect(-L,N),vec3(0,0,1)),0.),30.);
 float rim=1.-N.z;c*=1.-.45*rim*smoothstep(.2,-.5,N.y);c+=s*1.1+.4*rim*smoothstep(.1,.8,-N.y);
 mat2 Q=mat2(.8,.6,-.6,.8);vec2 y=v*r/46./z+vec2(0.,t*3.4);y+=1.3*vec2(n(y*.9+3.),n(y*.9+17.));float F=n(y)*.42+n(Q*y*2.1)*.27+n(Q*Q*y*4.3)*.19+n(Q*Q*Q*y*8.9)*.12;
 float foam=smoothstep(.62-.3*m,.78-.18*m,F)*smoothstep(.4,1.6,q)*smoothstep(0.,.25,m);c=mix(c,vec3(.95,.995,1.)-.13*(1.-smoothstep(.5,.8,F)),foam*.95);
 vec3 z=bg(v);z*=1.-.26*smoothstep(.12,.34,texture(f,v+vec2(-2.,5.)/r).r);
 o=vec4(mix(z,c,k),1.);}`;
const water = (S, paint, paint2) => {
  const c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;visibility:hidden'; c.setAttribute('aria-hidden', 'true');
  const g = c.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!g) return null;
  const prog = (vs, fs) => { const p = g.createProgram(); for (const [k, src] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const s = g.createShader(k); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(p, s) } g.linkProgram(p); return p };
  g.getExtension('EXT_color_buffer_float'); g.getExtension('EXT_color_buffer_half_float'); g.getExtension('EXT_float_blend');
  const pd = prog(DV, DF), pw = prog(VS, WF), quad = g.createBuffer(), inst = g.createBuffer(), MAX = 640, data = new Float32Array(MAX * 5);
  g.bindBuffer(g.ARRAY_BUFFER, quad); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.bindBuffer(g.ARRAY_BUFFER, inst); g.bufferData(g.ARRAY_BUFFER, data.byteLength, g.DYNAMIC_DRAW);
  const tex = () => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); return t };
  const field = tex(), back = tex(), back2 = tex(), fb = g.createFramebuffer(), pic = document.createElement('canvas'); let q = 1, half = true;
  const size = () => {
    q = Math.min(devicePixelRatio || 1, 1.6); c.width = S.W * q; c.height = S.H * q; g.bindTexture(g.TEXTURE_2D, field);
    const put = f => { f ? g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, S.W, S.H, 0, g.RGBA, g.HALF_FLOAT, null) : g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, S.W, S.H, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, field, 0); return g.checkFramebufferStatus(g.FRAMEBUFFER) === g.FRAMEBUFFER_COMPLETE };
    half = put(true) || (put(false), false);
    const pq = Math.min(devicePixelRatio || 1, 2); pic.width = S.W * pq; pic.height = S.H * pq; const k = pic.getContext('2d'); k.scale(pq, pq); for (const [f, b] of [[paint, back], [paint2, back2]]) { f(k, S.W, S.H); g.bindTexture(g.TEXTURE_2D, b); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, pic) }
  };
  size(); S.resized = size; S.root.append(c); let rest = 0;
  const D = []; let t = 0, foam = 0, shown = 0;
  const add = o => { if (D.length < MAX) D.push({ vx: 0, vy: 0, a: 0, s: 1, w: R(0, TAU), ...o }) };
  const api = {
    c, swap: 0, // seconds until the picture behind the water changes from the wall to the name
    // water flung at the glass from x,y: a full sheet, then fingers beyond it
    splash(x, y, reach = 2000, hold = 1) {
      foam = Math.max(foam, reach > 900 ? 1 : .35); const step = 74;
      for (let j = -.5; j < S.H / step + .5; j++) for (let i = -.5; i < S.W / step + .5; i++) { const tx = (i + R(.1, .9)) * step, ty = (j + R(.1, .9)) * step, d = Math.hypot(tx - x, ty - y); if (d < reach) add({ st: 'in', x, y, x0: x, y0: y, tx, ty, t: -d / 5200, T: R(.13, .24), r: 6, R: R(62, 104), s: R(.8, 1.15), hold: hold * (R(.1, .75) + ty / S.H * .55) }) }
    },
    spray(x, y, k, v) { for (let i = 0; i < k; i++) { const a = R(0, TAU), q = R(.3, 1) * v; add({ st: 'in', x, y, x0: x, y0: y, tx: x + Math.cos(a) * q, ty: y + Math.sin(a) * q, t: 0, T: R(.1, .24), r: 3, R: R(4, 17), hold: R(.1, 2.5) }) } },
    mist(k) { for (let i = 0; i < k; i++) add({ st: 'rest', x: R(0, S.W), y: R(0, S.H), r: R(2.5, 9) * (Math.random() < .12 ? 1.7 : 1) }) },
    step(dt) {
      t += dt; if (S.slow() && q > .7 && t > rest) { rest = t + .8; q *= .72; c.width = S.W * q; c.height = S.H * q } foam *= Math.exp(-dt * 2.4); shown = span(t, api.swap, api.swap + .22); let n = 0; const born = [];
      for (const p of D) {
        if (p.st === 'in') { p.t += dt; const k = ease.out(clamp(p.t / p.T)); p.x = p.x0 + (p.tx - p.x0) * k; p.y = p.y0 + (p.ty - p.y0) * k; p.r = 6 + (p.R - 6) * k; if (p.t >= p.T) { p.st = 'hold'; p.a = 0 } }
        else if (p.st === 'hold') { p.a += dt; if (p.a > p.hold) p.st = p.r > 11 ? 'run' : 'rest' }
        else if (p.st === 'run') {
          p.vy = Math.min(p.vy + (260 + p.r * 14) * dt, 60 + p.r * 11); p.w += dt * 5; p.x += Math.sin(p.w) * 9 * dt; p.y += p.vy * dt; p.r -= p.r * (p.r > 40 ? .62 : .3) * dt; p.go = (p.go || 0) + p.vy * dt;
          if (p.go > (p.gap ||= R(14, 60))) { p.go = 0; p.gap = R(14, 60); if (Math.random() < .38 && D.length + born.length < 300) born.push({ st: 'rest', x: p.x + R(-.7, .7) * p.r, y: p.y - p.r, r: R(2.5, Math.min(10, p.r * .4 + 2)) }) }
          if (p.r < 30) for (const o of D) if (o.st === 'rest' && Math.abs(o.x - p.x) < p.r + o.r && Math.abs(o.y - p.y) < p.r + o.r) { p.r = Math.min(26, Math.sqrt(p.r * p.r + o.r * o.r * .5)); o.dead = true }
          if (p.r < 7) { p.st = 'rest'; p.vy = 0 }
        } else { p.r -= dt * .6; if (p.r < 1.2) p.dead = true; else if (p.r > 7 && Math.random() < dt * .06) p.st = 'run' }
      }
      for (const b of born) add(b);
      for (let i = D.length; i--;) if (D[i].dead || D[i].y - D[i].r > S.H + 20) D.splice(i, 1);
      for (const p of D) { const l = p.st === 'run' ? 1 + Math.min(.7, p.vy / 700) : 1; data.set([p.x, p.y - (l - 1) * p.r * .6, p.r * 1.42, p.r * 1.42 * l, p.s], n++ * 5) }
      g.bindFramebuffer(g.FRAMEBUFFER, fb); g.viewport(0, 0, S.W, S.H); g.clearColor(0, 0, 0, 1); g.clear(g.COLOR_BUFFER_BIT); g.useProgram(pd); g.uniform2f(g.getUniformLocation(pd, 'r'), S.W, S.H); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE);
      const A = g.getAttribLocation(pd, 'a'), B = g.getAttribLocation(pd, 'd'), C = g.getAttribLocation(pd, 's');
      g.bindBuffer(g.ARRAY_BUFFER, quad); g.enableVertexAttribArray(A); g.vertexAttribPointer(A, 2, g.FLOAT, false, 0, 0); g.vertexAttribDivisor(A, 0);
      g.bindBuffer(g.ARRAY_BUFFER, inst); g.bufferSubData(g.ARRAY_BUFFER, 0, data.subarray(0, n * 5)); g.enableVertexAttribArray(B); g.vertexAttribPointer(B, 4, g.FLOAT, false, 20, 0); g.vertexAttribDivisor(B, 1); g.enableVertexAttribArray(C); g.vertexAttribPointer(C, 1, g.FLOAT, false, 20, 16); g.vertexAttribDivisor(C, 1);
      if (n) g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, n);
      g.disable(g.BLEND); g.disableVertexAttribArray(B); g.disableVertexAttribArray(C);
      g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, c.width, c.height); g.useProgram(pw); const u = k => g.getUniformLocation(pw, k);
      g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, field); g.uniform1i(u('f'), 0); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, back); g.uniform1i(u('b'), 1); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, back2); g.uniform1i(u('b2'), 2); g.activeTexture(g.TEXTURE0); g.uniform1f(u('x'), shown);
      g.uniform2f(u('r'), S.W, S.H); g.uniform1f(u('t'), t); g.uniform1f(u('m'), foam); g.uniform1f(u('z'), clamp(Math.min(S.W, S.H) / 390, 1, 2)); const E = g.getAttribLocation(pw, 'a'); g.bindBuffer(g.ARRAY_BUFFER, quad); g.enableVertexAttribArray(E); g.vertexAttribPointer(E, 2, g.FLOAT, false, 0, 0); g.vertexAttribDivisor(E, 0); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    }
  };
  S.dispose = () => g.getExtension('WEBGL_lose_context')?.loseContext();
  return api;
};

const T = {
  id: 'songkran', name: 'สงกรานต์', font: 'Kanit', body: 'Kanit', weight: 800, style: 'italic', fonts: 'Kanit:ital,wght@0,400;0,600;1,800',
  vars: { ground: '#1cbbd9', on: NAVY, say: NAVY, ink: NAVY, line: '#c5e6ee', hi: '#d5f6fd', btn: '#d81b66', btn2: '#b51355', focus: '#06304f', shade: '#06304f77', up: .98, room: '54px' },
  lift: 2.8,
  text: { wait: 'ระวังเปียกนะ {}', own: 'น้ำหมดขัน ไปเติมก่อนนะ {}', done: 'ครบทุกคนแล้ว สุขสันต์วันสงกรานต์', tone: '#fff' },
  bg: print('skp', '#2ec6e2', '#17b3d1'), tick: [900, 1500],
  icon: `<rect width="48" height="48" fill="#1cbbd9"/><path d="M7 21c1 12 7 19 17 19s16-7 17-19z" fill="#dfe8ef" stroke="#06304f" stroke-width="1.6"/><ellipse cx="24" cy="21" rx="17" ry="5" fill="#0f9cc0" stroke="#06304f" stroke-width="1.6"/><path d="M15 15c-3-4 1-6 0-9 4 3 4 6 3 9zM24 14c-4-5 1-8 0-12 5 4 5 8 3 12zM33 15c-2-4 2-5 1-9 4 4 4 7 2 9z" fill="#fff"/><path d="M12 28q12 7 24 0" stroke="#8298ad" stroke-width="2" fill="none"/>`,
  tip: { w: 21, h: 23, top: -46, svg: gun },
  wheel: { cols: ['#ffd52e', '#ff8fbd', '#ffffff', '#ffab52', '#8be7f5', '#bfe65a'], ink: NAVY, line: '#ffffff', lw: 3, size: 33, rim: `<circle r="198" fill="#f4f8fb"/><circle r="197" fill="none" stroke="#8298ad" stroke-width="2"/>${petals}<circle r="172" fill="#0f9cc0"/>`, motif: () => `<g transform="scale(.95)">${lee()}</g>`,
    over: (n, z) => `<circle r="169" fill="none" stroke="#0f9cc0" stroke-width="${5 / z}" opacity=".55"/>${n && [20, 95, 170, 250, 318].map((a, i) => `<path d="M-34-158Q-17-${165 - i % 2 * 3} 0-158T34-158" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85" transform="rotate(${a})"/>`).join('') || ''}` },
  async suspense(S, d) {
    const w = Math.min(S.W * .82, S.H * .5), cx = S.W / 2; S.box.style.background = '#0a86a6';
    S.shirt = shirts[Math.random() * 3 | 0]; const size = fit(d.name, T, S.W * .8, Math.min(S.u * .46, 260));
    S.paint = (g, W, H) => {
      const c = d.own ? ['#f2c879', '#f7d798', '#fbe3b0', '#dca24c', '#e2b05a', '#cf9440'] : S.shirt; shirt(g, W, H, c); if (d.own) { g.fillStyle = '#f2c879b0'; g.fillRect(0, 0, W, H) }
      const v = g.createLinearGradient(0, 0, 0, H); v.addColorStop(0, c[0]); v.addColorStop(.13, c[0] + 'e6'); v.addColorStop(.27, c[0] + '00'); v.addColorStop(.72, c[0] + '00'); v.addColorStop(.84, c[0] + 'e6'); v.addColorStop(1, c[0]); g.fillStyle = v; g.fillRect(0, 0, W, H);
      g.save(); const e = reach(d.name, T); g.translate(W / 2, H * .49 + size * (e.up - e.down) / 2); g.rotate(-.06); g.font = `italic 800 ${size}px Kanit`; g.textAlign = 'center'; g.lineJoin = 'round';
      for (const [k, x, y] of [['#fff', .42, 0], [NAVY, .26, .035]]) { g.strokeStyle = k; g.lineWidth = size * x; g.strokeText(d.name, 0, y * size) } const f = g.createLinearGradient(0, -size * .9, 0, size * .1); f.addColorStop(0, '#ffffff'); f.addColorStop(.45, '#fff27a'); f.addColorStop(1, '#ffc400'); g.fillStyle = d.own ? '#fff3d6' : f; g.fillText(d.name, 0, 0); g.restore();
    };
    try { S.w = water(S, S.paint, wall); if (S.w) S.w.swap = d.own ? -1 : .3 } catch (e) { console.warn(e); S.w = null }
    if (!S.w) { const b = S.canvas(); S.paint(b.g, S.W, S.H); S.plain = b; b.c.style.visibility = 'hidden' }
    S.html(`<div class="fill" data-k="wall" style="background:#0a86a6">${print('skw', '#1595b6', '#0a86a6')}</div>`);
    const b = S.html(`<div class="mid" data-k="bowl" style="width:${w}px;top:58%;transform-origin:50% 90%">${bowl}</div>`); S.board = S.canvas();
    const drop = sprite(g => { g.fillStyle = '#c9f6ff'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(10, -14, 28, 2, 28, 18); g.arc(0, 18, 28, 0, Math.PI); g.bezierCurveTo(-28, 2, -10, -14, 0, -40); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-10, 18, 5, 10, .3, 0, TAU); g.fill() }), fl = sprite(g => paintLee(g, 0, 0, 1.2, 0));
    S.fx = S.parts(S.board, [drop, drop, drop, drop, fl], { soft: [fl], g: 900, max: 26 });
    S.an(S.q('[data-k=wall]'), [{ clipPath: `circle(0% at 50% 100%)` }, { clipPath: `circle(125% at 50% 100%)` }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
    S.an(b, [{ transform: `translateY(${S.H * .8}px) rotate(10deg)` }, { transform: 'translateY(-7%) rotate(-5deg)', offset: .7 }, { transform: 'none' }], { duration: 760, delay: 120, easing: 'cubic-bezier(.2,.8,.3,1)' });
    S.snd('a', (t, k) => { [0, .62, 1.12, 1.5].forEach((x, i) => { k.hiss(420, t + .3 + x, .3 + i * .07, .42, 'bandpass', 1500, .16, 1.4); k.tone('sine', 300 + i * 40, t + .4 + x, .12, .1, 620) }) });
    await S.wait(820);
    // Sloshing gets bigger, then the bowl is drawn back
    S.an(b, [0, 9, -13, 17, -21, 0].map(r => ({ transform: `rotate(${r}deg)` })), { duration: 1500, easing: 'ease-in-out' });
    [250, 560, 880, 1180].forEach((m, i) => S.at(m, () => { const s = i % 2 ? -1 : 1; S.fx.burst(9 + i * 5, cx + s * w * .34, S.H * .58 - w * .28, -Math.PI / 2 + s * .1, -Math.PI / 2 + s * .75, 260, 620 + i * 90, 10, 26) }));
    await S.wait(1500);
    S.an(b, [{ transform: 'none' }, { transform: 'translateY(16%) rotate(-24deg) scale(.86,.94)' }], { duration: 430, easing: 'cubic-bezier(.3,0,.2,1)' }); S.snd('a', (t, k) => k.hiss(300, t, .3, .42, 'bandpass', 900, .3)); await S.wait(440);
  },
  after: d => d.own ? 1500 : 1700, head: d => d.own ? 1250 : 1500,
  reveal(S, d) {
    const back = S.q('[data-k=wall]'), b = S.q('[data-k=bowl]'), w = b.offsetWidth, cx = S.W / 2, cy = S.H * .52;
    const show = () => { back.style.visibility = 'hidden'; if (S.w) { S.w.c.style.visibility = 'visible'; S.loop(dt => { S.w.step(dt) }) } else S.plain.c.style.visibility = 'visible' };
    if (d.own) {
      // The bowl swings over: it is empty, and one drop falls out
      b.style.transformOrigin = '50% 50%';
      S.an(b, [{ transform: 'translate(-12.8%,19%) rotate(-24deg) scale(.86,.94)' }, { transform: 'translateY(-62%) rotate(196deg)', offset: .36 }, { transform: 'translateY(-62%) rotate(168deg)', offset: .5 }, { transform: 'translateY(-62%) rotate(188deg)', offset: .64 }, { transform: 'translateY(-62%) rotate(180deg)', offset: .8 }, { transform: `translateY(${-S.H}px) rotate(180deg)` }], { duration: 1500, easing: 'ease-out' });
      S.an(S.q('[data-k=wet]'), [{ opacity: 1 }, { opacity: 0 }], { duration: 160, delay: 60 });
      S.snd('b', (t, k) => { k.hiss(500, t, .3, .3, 'bandpass', 1400, .1); k.tone('sine', 980, t + 1.05, .4, .13, 1900); k.tone('sine', 1300, t + 1.2, .16, .1, 2100); [[1.5, 311], [1.75, 277], [2, 233]].forEach(([x, f]) => k.tone('triangle', f, t + x, .3, .3, f * .94)) });
      const one = S.html('<svg viewBox="-20 -30 40 50" style="position:absolute;left:50%;top:0;width:26px;margin-left:-13px;opacity:0"><path d="M0-28C5-12 14-2 14 6A14 14 0 0 1-14 6C-14-2-5-12 0-28Z" fill="#c9f6ff"/><ellipse cx="-5" cy="6" rx="3" ry="6" fill="#fff"/></svg>');
      S.an(one, [{ opacity: 1, transform: `translateY(${S.H * .5}px) scale(.2)` }, { opacity: 1, transform: `translateY(${S.H * .52}px) scale(1)`, offset: .45, easing: 'cubic-bezier(.5,0,1,.6)' }, { opacity: 1, transform: `translateY(${S.H * .71}px) scale(.9,1.2)`, offset: .99 }, { opacity: 0, transform: `translateY(${S.H * .71}px)` }], { duration: 560, delay: 490 });
      S.at(1050, () => { show(); S.w?.spray(cx, S.H * .74, 7, 40); S.an(S.w?.c || S.plain.c, [{ clipPath: `circle(0% at 50% 74%)` }, { clipPath: `circle(120% at 50% 74%)` }], { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)' }); S.tone(NAVY) }); return;
    }
    S.an(b, [{ transform: 'translateY(16%) rotate(-24deg) scale(.86,.94)', opacity: 1 }, { transform: 'translateY(-46%) rotate(58deg) scale(1.9)', opacity: 1, offset: .75 }, { transform: 'translateY(-60%) rotate(75deg) scale(2.3)', opacity: 0 }], { duration: 330, easing: 'cubic-bezier(.5,0,.9,.6)' });
    S.snd('b', (t, k) => {
      k.hiss(400, t, .5, .22, 'bandpass', 2600, .16); t += .2; k.hiss(2600, t, 1, .5, 'lowpass', 700, .008); k.hiss(5200, t, .5, 1.6, 'highpass', 2600, .01); k.hiss(900, t + .1, .5, 1.5, 'bandpass', 260, .05); k.thud(t, .8);
      for (let i = 0; i < 16; i++) k.tone('sine', R(520, 1100), t + .5 + Math.random() * 2.4, R(.04, .12), .09, R(1300, 2300));
      // an original ranat-style run on a five-note scale
      const n = [587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5]; [0, 2, 1, 3, 2, 4, 3, 5, 4, 6, 5, 6].forEach((i, x) => { k.mallet(n[i], t + .62 + x * .105, .2); if (x % 3 === 0) k.mallet(n[i] / 2, t + .62 + x * .105, .2) }); for (let i = 0; i < 10; i++) k.mallet(1174.7, t + 1.92 + i * .058, .08 + i * .012); k.mallet(1174.7, t + 2.52, .3); k.mallet(587.3, t + 2.52, .3);
    });
    S.at(190, () => {
      show(); S.buzz([90, 30, 60]); S.shake(14, 460); if (S.w) { S.w.splash(cx, cy); S.w.spray(cx, cy, 60, Math.max(S.W, S.H) * .7) } else S.fx.burst(200, cx, cy, 0, TAU, 300, 1800, 14, 60);
      S.fx.burst(26, cx, cy, 0, TAU, 700, 1900, 18, 44); S.an(b, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 });
    });
    S.at(1450, () => { S.tone(NAVY); S.fx.rain(5) });
    if (d.done) [2600, 4300].forEach((m, i) => S.at(m, () => { S.w?.splash(i ? S.W : 0, S.H * .7, 1e4, .45); S.snd('b', (t, k) => { k.hiss(2600, t, .8, .5, 'lowpass', 700, .008); k.hiss(5200, t, .4, 1.4, 'highpass') }) }));
    // Touch the glass to throw more
    let lx = 0, ly = 0; const more = e => { if (!S.w || (e.type === 'pointermove' && (!e.buttons || Math.hypot(e.clientX - lx, e.clientY - ly) < 36))) return; lx = e.clientX; ly = e.clientY; S.w.splash(lx, ly, e.type === 'pointerdown' ? 120 : 70, .5); S.w.spray(lx, ly, 14, 130); S.snd('b', (t, k) => k.hiss(1800, t, .25, .3, 'bandpass', 700, .01)) };
    S.at(1700, () => { S.root.onpointerdown = S.root.onpointermove = more; S.root.style.touchAction = 'none' });
  }
};
THEMES.push(T);
}
