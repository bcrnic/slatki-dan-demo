/* Slatki dan — intro: posetilac kursorom „ispisuje“ SD monogram čokoladom.
   Originalni kod za predlog sajta. Logo: img/sd-mark.png (slova) + img/sd-frame.png (ovalni okvir, 20 · 07),
   oba 624×800 u istom koordinatnom sistemu. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm) return;

  const LW = 624, LH = 800;          // logo prostor
  const R = 46;                       // poluprečnik „špric“ poteza, u logo pikselima
  const GOAL = 0.7;                   // pokrivenost slova posle koje se logo sam dovršava
  const touch = matchMedia('(hover: none)').matches;
  const IDLE = touch ? 2600 : 4000;   // posle ovoliko ms bez pomeranja, logo se ispisuje sam
  const AUTO_MS = 2400;               // trajanje automatskog ispisivanja
  const COCOA = '#53402f', CREAM = '#fff8f2';
  const SPRINKLES = ['#e58fb0', '#806bab', '#fff8f2', '#bcc68c', '#f4c94a'];

  // Linija kroz sredinu poteza (logo koordinate), za automatsko ispisivanje.
  const S = [[352,135],[352,200],[412,257],[467,232],[462,162],[400,100],[320,80],[230,105],[170,165],[157,237],[202,332],[332,402],[432,482],[472,562],[422,662],[312,702],[202,677],[157,617]];
  const STEM = [[350,330],[350,612]];
  const BOWL = [...Array(25)].map((_, i) => { const a = -Math.PI / 2 + i / 24 * Math.PI * 2; return [287 + Math.cos(a) * 64, 547 + Math.sin(a) * 64]; });
  const PATHS = [S, STEM, BOWL];

  // ---------- DOM ----------
  const root = document.createElement('div');
  root.id = 'pipe';
  root.innerHTML = `
    <canvas aria-hidden="true"></canvas>
    <button type="button" class="pipe-skip">Preskoči</button>
    <p class="pipe-hint">${touch ? 'Prevuci prstom preko slova.' : 'Pređi mišem preko slova i ispiši logo čokoladom.'}</p>
    <p class="pipe-slogan" aria-hidden="true">Uživanje je <em>tek</em> početak.</p>
    <span class="pipe-label">Predlog sajta</span>`;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'Uvodna animacija, logo Slatki dan');
  document.body.appendChild(root);
  document.documentElement.classList.add('pipe-lock');

  const cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
  const hint = root.querySelector('.pipe-hint'), slogan = root.querySelector('.pipe-slogan');
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const reveal = mk(LW, LH), rctx = reveal.getContext('2d');
  const filled = mk(LW, LH), fctx = filled.getContext('2d');

  let W = 0, H = 0, dpr = 1, sc = 1, ox = 0, oy = 0;
  function layout() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    const h = Math.min(H * 0.6, W * 0.8 * LH / LW);
    sc = h / LH; ox = (W - LW * sc) / 2; oy = H * 0.45 - h / 2;
    slogan.style.top = (oy + h + Math.min(34, H * 0.035)) + 'px';
  }
  layout(); addEventListener('resize', layout);

  // ---------- pokrivenost slova (mreža 8×8 px) ----------
  const G = 8, GW = LW / G, GH = LH / G;
  let cells = null, total = 0, covered = 0;
  function buildGrid(img) {
    const c = mk(GW, GH), g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, GW, GH);
    const d = g.getImageData(0, 0, GW, GH).data;
    cells = new Uint8Array(GW * GH);      // 0 = nije slovo, 1 = slovo, 2 = pokriveno
    for (let i = 0; i < cells.length; i++) if (d[i * 4 + 3] > 90) { cells[i] = 1; total++; }
  }
  function cover(x0, y0, x1, y1) {
    if (!cells) return;
    const minx = Math.max(0, Math.floor((Math.min(x0, x1) - R) / G)), maxx = Math.min(GW - 1, Math.ceil((Math.max(x0, x1) + R) / G));
    const miny = Math.max(0, Math.floor((Math.min(y0, y1) - R) / G)), maxy = Math.min(GH - 1, Math.ceil((Math.max(y0, y1) + R) / G));
    const dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1;
    for (let gy = miny; gy <= maxy; gy++) for (let gx = minx; gx <= maxx; gx++) {
      const i = gy * GW + gx; if (cells[i] !== 1) continue;
      const px = gx * G + G / 2, py = gy * G + G / 2;
      const t = Math.max(0, Math.min(1, ((px - x0) * dx + (py - y0) * dy) / L2));
      const qx = x0 + dx * t - px, qy = y0 + dy * t - py;
      if (qx * qx + qy * qy <= R * R) { cells[i] = 2; covered++; }
    }
  }

  // ---------- crtanje poteza ----------
  let dirty = false;
  function stroke(x0, y0, x1, y1) {
    rctx.lineCap = 'round'; rctx.lineJoin = 'round'; rctx.lineWidth = R * 2; rctx.strokeStyle = '#000';
    rctx.beginPath(); rctx.moveTo(x0, y0); rctx.lineTo(x1, y1); rctx.stroke();
    cover(x0, y0, x1, y1); dirty = true;
  }
  function refill() {
    fctx.globalCompositeOperation = 'source-over'; fctx.clearRect(0, 0, LW, LH); fctx.drawImage(mark, 0, 0);
    fctx.globalCompositeOperation = 'destination-in'; fctx.drawImage(reveal, 0, 0);
    fctx.globalCompositeOperation = 'source-over'; dirty = false;
  }

  // ---------- stanje ----------
  const mark = new Image(), frame = new Image();
  let ready = 0, started = 0, last = 0, lastMove = 0, auto = null, done = 0, lifted = false;
  const tip = { x: -99, y: -99, tx: -99, ty: -99, on: false, down: !touch };
  const trail = [];   // tragovi kreme iza vrha, u ekranskim koordinatama
  const bits = [];    // mrvice posle dovršavanja
  let prev = null;    // poslednja tačka poteza u logo koordinatama

  const toLogo = (x, y) => [(x - ox) / sc, (y - oy) / sc];

  function move(x, y) {
    tip.tx = x; tip.ty = y; tip.on = true; lastMove = performance.now();
    if (auto) auto = null;
    if (tip.x < -50) { tip.x = x; tip.y = y; }
    hint.classList.add('pipe-fade');
  }
  root.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' && !tip.down) return; move(e.clientX, e.clientY); });
  root.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; tip.down = true; prev = null; move(e.clientX, e.clientY); tip.x = e.clientX; tip.y = e.clientY; });
  addEventListener('pointerup', () => { if (touch) { tip.down = false; prev = null; } });
  root.addEventListener('pointerleave', () => { tip.on = false; prev = null; });

  // ---------- automatsko ispisivanje ----------
  function startAuto() {
    const pts = []; PATHS.forEach((p, k) => {
      for (let i = 0; i < p.length - 1; i++) { const [a, b] = p[i], [c, d] = p[i + 1]; const n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / 9)); for (let j = 0; j < n; j++) pts.push([a + (c - a) * j / n, b + (d - b) * j / n, j === 0 && i === 0 && k > 0]); }
      pts.push([...p[p.length - 1], false]);
    });
    auto = { pts, i: 0, t0: performance.now() }; prev = null; hint.classList.add('pipe-fade');
  }

  // ---------- dovršavanje i izlaz ----------
  function finish() {
    if (done) return; done = performance.now(); auto = null;
    hint.classList.add('pipe-fade');
    setTimeout(() => slogan.classList.add('pipe-in'), 750);
    setTimeout(lift, 2500);
  }
  function lift(fast) {
    if (lifted) return; lifted = true;
    root.classList.add(fast === true ? 'pipe-skip-out' : 'pipe-out');
    document.documentElement.classList.remove('pipe-lock');
    // ponovo pokreni ulaz heroja, da se ne bi odigrao iza uvoda
    const rv = [...document.querySelectorAll('.hero .rv')];
    rv.forEach((el) => el.classList.remove('in')); void document.body.offsetWidth;
    setTimeout(() => rv.forEach((el) => el.classList.add('in')), fast === true ? 120 : 380);
    setTimeout(() => root.remove(), 1300);
  }
  root.querySelector('.pipe-skip').addEventListener('click', () => lift(true));
  addEventListener('keydown', (e) => { if (!lifted && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); lift(true); } });
  addEventListener('wheel', () => { if (!lifted && started) lift(true); }, { passive: true });

  // ---------- petlja ----------
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  function frameLoop(now) {
    if (lifted && !root.isConnected) return;
    requestAnimationFrame(frameLoop);
    if (ready < 2) return;
    if (!started) { started = now; lastMove = now; }
    const k = Math.min(3, (now - (last || now)) / 16.7 || 1); last = now;

    // automatski vrh
    if (!done && !auto && now - lastMove > IDLE) startAuto();
    if (auto) {
      const upto = Math.min(auto.pts.length, Math.ceil((now - auto.t0) / AUTO_MS * auto.pts.length));
      for (; auto.i < upto; auto.i++) {
        const [x, y, jump] = auto.pts[auto.i];
        if (jump) prev = null;
        tip.tx = ox + x * sc; tip.ty = oy + y * sc; tip.on = true;
        if (prev) stroke(prev[0], prev[1], x, y); prev = [x, y];
      }
      tip.x = tip.tx; tip.y = tip.ty;
      if (auto.i >= auto.pts.length) finish();
    } else if (!done) {
      const px = tip.x, py = tip.y;
      const f = 1 - Math.pow(1 - 0.38, k); tip.x += (tip.tx - tip.x) * f; tip.y += (tip.ty - tip.y) * f;
      if (tip.on && tip.down) {
        const [lx, ly] = toLogo(tip.x, tip.y);
        if (prev) stroke(prev[0], prev[1], lx, ly); prev = [lx, ly];
        if (Math.hypot(tip.x - px, tip.y - py) > 0.4) trail.push({ x: tip.x, y: tip.y, t: now });
      }
      if (total && covered / total >= GOAL) finish();
    }

    // dovršavanje: preostali deo se razliva iz sredine
    const since = done ? Math.max(0, now - done) : 0;
    if (done && since < 700) { rctx.fillStyle = '#000'; rctx.beginPath(); rctx.arc(LW / 2, LH * 0.52, ease(since / 700) * 520, 0, 7); rctx.fill(); dirty = true; }
    if (done && !bits.length && since > 520) burst();
    if (dirty) refill();

    // crtež
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    let pop = 1;
    if (done && since > 480) { const t = Math.min(1, (since - 480) / 650); pop = 1 + Math.sin(t * Math.PI) * 0.045 * (1 - t * 0.4); }
    const cx = ox + LW * sc / 2, cy = oy + LH * sc / 2;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(pop, pop); ctx.translate(-cx, -cy);
    const fa = done ? 0.3 + 0.7 * ease(Math.min(1, since / 600)) : 0.3;
    ctx.globalAlpha = fa; ctx.drawImage(frame, ox, oy, LW * sc, LH * sc);
    ctx.globalAlpha = done ? 0.14 * (1 - Math.min(1, since / 500)) : 0.14; ctx.drawImage(mark, ox, oy, LW * sc, LH * sc);
    ctx.globalAlpha = 1; ctx.drawImage(filled, ox, oy, LW * sc, LH * sc);
    ctx.restore();

    // trag kreme
    while (trail.length && now - trail[0].t > 420) trail.shift();
    for (let i = 1; i < trail.length; i++) {
      const a = trail[i - 1], b = trail[i], life = 1 - (now - b.t) / 420;
      ctx.strokeStyle = CREAM; ctx.globalAlpha = life * 0.85; ctx.lineWidth = 1 + life * 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // vrh šprica
    if (tip.on && !done && (!touch || tip.down || auto)) {
      ctx.shadowColor = 'rgba(43,25,19,.35)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
      ctx.fillStyle = COCOA; ctx.beginPath(); ctx.arc(tip.x, tip.y, 8, 0, 7); ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.strokeStyle = CREAM; ctx.lineWidth = 2.5; ctx.stroke();
    }

    // mrvice
    for (const p of bits) {
      p.vy += 0.32 * k; p.vx *= Math.pow(0.985, k); p.x += p.vx * k; p.y += p.vy * k; p.r += p.vr * k;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, Math.min(1, (H + 40 - p.y) / 200));
      ctx.beginPath(); ctx.roundRect(-p.w / 2, -1.8, p.w, 3.6, 1.8); ctx.fill(); ctx.restore();
    }
  }
  function burst() {
    const cx = ox + LW * sc / 2, cy = oy + LH * sc * 0.48;
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2, v = 5 + Math.random() * 11;
      bits.push({ x: cx + Math.cos(a) * 40, y: cy + Math.sin(a) * 60, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, w: 9 + Math.random() * 7, c: SPRINKLES[i % SPRINKLES.length] });
    }
  }

  const onload = () => { if (++ready === 2) { buildGrid(mark); requestAnimationFrame(frameLoop); } };
  mark.onload = onload; frame.onload = onload;
  mark.onerror = frame.onerror = () => lift(true);   // bez logoa nema uvoda
  mark.src = 'img/sd-mark.png'; frame.src = 'img/sd-frame.png';
})();
