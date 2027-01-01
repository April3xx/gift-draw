// How many presents have been opened on this site, by everyone who uses it. Shown in the top left corner, opposite the sound button.
// All that is sent is a plain "+1" when a real draw is made: no names, no theme. Previews and landing on your own name do not count.
// The number is kept by Abacus, a free public counter (https://v2.jasoncameron.dev/abacus/). If it cannot be reached nothing is shown and the game carries on.
// Add ?test to the address to try things out on a separate tally.
{
const key = new URLSearchParams(location.search).has('test') ? 'test' : 'opened';
const line = document.createElement('p'); let top = -1;
line.id = 'total'; line.hidden = true; line.innerHTML = '<span>ทั้งเว็บเปิด<i>แล้ว</i></span> <b></b>'; document.querySelector('main').prepend(line);
document.head.insertAdjacentHTML('beforeend', '<style>#total{position:absolute;top:calc(7*var(--u));left:calc(14*var(--u));margin:0;text-align:left;line-height:1.3;font-size:clamp(12px,3.4vw,13.5px)}#total[hidden]{display:none}#total span,#total b{display:block}#total b{font-weight:600}#total i{font-style:normal}@media(max-width:345px){#total i{display:none}}@media(min-width:1400px) and (min-height:860px){#total{font-size:calc(17*var(--u))}}</style>');
const ask = async act => {
  try {
    const r = await fetch(`https://abacus.jasoncameron.dev/${act}/april3xx-gift-draw/${key}`, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true, signal: AbortSignal.timeout?.(8000) });
    // The counter does not exist until the first present is opened
    const n = r.status === 404 ? 0 : r.ok ? (await r.json()).value : NaN;
    if (Number.isFinite(n) && n > top) { top = n; line.lastChild.textContent = n.toLocaleString('th-TH') + ' กล่อง'; line.hidden = false }
  } catch {}
};
ask('get'); addEventListener('gift-opened', () => ask('hit'));
}
