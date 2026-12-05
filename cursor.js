/* Slatki dan — kursor sa repom.
   Tačka zamenjuje strelicu, za njom ide tanak rep koji se sužava i bledi.
   Iznad linkova i dugmadi tačka postaje prsten; u poljima forme vraća se običan kursor.
   Samo za miš; na telefonu i uz „smanji animacije“ ne radi ništa. Originalni kod za predlog sajta. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const LIFE = 380;                              // koliko ms traje rep
  const RASP = [212, 49, 127], CREAM = [251, 245, 238], INK = [43, 25, 19];
  const DARK = '.marquee, .order, footer';       // tamne sekcije: tačka postaje svetla
  const HOT = 'a, button, [role="button"], label, summary, .chip, .tab';
  const FIELD = 'input, textarea, select, [contenteditable]';

  const cv = document.createElement('canvas');
  cv.className = 'sd-cursor'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  document.documentElement.classList.add('sd-cursor-on');
  const ctx = cv.getContext('2d');

  let W = 0, H = 0, dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; };
  size(); addEventListener('resize', size);

  const pts = [];                                 // {x, y, t}
  const head = { x: -100, y: -100, tx: -100, ty: -100 };
  let ring = 0, ringT = 0, dark = 0, darkT = 0, shown = 0, shownT = 0, press = 0, raf = 0, last = 0;

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (head.x < -50) { head.x = e.clientX; head.y = e.clientY; }
    head.tx = e.clientX; head.ty = e.clientY;
    const el = e.target instanceof Element ? e.target : null;
    const field = el && el.closest(FIELD);
    shownT = field ? 0 : 1;
    ringT = !field && el && el.closest(HOT) ? 1 : 0;
    darkT = el && el.closest(DARK) ? 1 : 0;
    wake();
  }, { passive: true });
  document.addEventListener('pointerleave', () => { shownT = 0; wake(); });
  addEventListener('blur', () => { shownT = 0; wake(); });
  addEventListener('pointerdown', () => { press = 1; wake(); });

  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }

  function tick(now) {
    raf = 0;
    const k = Math.min(3, (now - (last || now)) / 16.7 || 1); last = now;
    const f = (r) => 1 - Math.pow(1 - r, k);
    head.x += (head.tx - head.x) * f(0.55); head.y += (head.ty - head.y) * f(0.55);
    ring += (ringT - ring) * f(0.2); dark += (darkT - dark) * f(0.15); shown += (shownT - shown) * f(0.25); press *= Math.pow(0.86, k);

    const lastP = pts[pts.length - 1];
    if (!lastP || Math.hypot(head.x - lastP.x, head.y - lastP.y) > 0.6) pts.push({ x: head.x, y: head.y, t: now });
    while (pts.length && now - pts[0].t > LIFE) pts.shift();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const tail = mix(RASP, CREAM, dark * 0.35);
    const dot = mix(mix(RASP, CREAM, dark), mix(INK, CREAM, dark), ring);   // iznad linka: kakao (svetlo na tamnom)

    // rep: sužava se i bledi ka kraju
    ctx.lineCap = 'round';
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], life = 1 - (now - b.t) / LIFE;
      ctx.strokeStyle = rgba(tail, life * 0.75 * shown * (1 - ring * 0.6));
      ctx.lineWidth = 0.6 + life * 3.2;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }

    // glava: tačka, a iznad linkova prsten
    if (shown > 0.01) {
      const r = 4.5 + ring * 17 - press * 3;
      ctx.globalAlpha = shown;
      ctx.fillStyle = rgba(dot, 1 - ring);
      ctx.beginPath(); ctx.arc(head.x, head.y, Math.max(1, r), 0, 7); ctx.fill();
      if (ring > 0.02) {
        ctx.strokeStyle = rgba(dot, ring * 0.9); ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = rgba(dot, ring); ctx.beginPath(); ctx.arc(head.x, head.y, 2.2, 0, 7); ctx.fill();
      }
      if (dark < 0.5 && ring < 0.5) { ctx.strokeStyle = rgba(INK, 0.12 * (1 - ring)); ctx.lineWidth = 1; ctx.stroke(); }
      ctx.globalAlpha = 1;
    }

    const moving = Math.abs(head.tx - head.x) + Math.abs(head.ty - head.y) > 0.3;
    const settling = Math.abs(ringT - ring) + Math.abs(darkT - dark) + Math.abs(shownT - shown) + press > 0.01;
    if (pts.length > 1 || moving || settling) wake();
  }
})();
