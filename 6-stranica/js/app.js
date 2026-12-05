/* Slatki dan — zajednički layout, korpa i animacije */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = !!window.gsap && !reduced;
  const page = document.body.dataset.page;
  SD.$ = $; SD.$$ = $$; SD.reduced = reduced;

  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  SD.store = store;

  const ICON = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 9h16M4 15h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  };
  SD.ICON = ICON;

  /* ---------- Art for products without photo ---------- */
  SD.art = (p, cls = '') => {
    if (p.img) return `<img src="${p.img}" alt="${p.name}" loading="lazy" class="${cls}">`;
    const tone = p.tone || 'macaron';
    let inner = '<span class="macaron"><i class="bot"></i><i class="feet2"></i><i class="fill"></i><i class="feet1"></i><i class="top"></i></span>';
    if (p.cat === 'cookies' || tone.startsWith('cookie')) inner = '<span class="cookie-art"></span>';
    else if (p.cat === 'sladoled' || tone === 'gelato') inner = '<span class="scoop-art"></span>';
    else if (p.cat === 'torte') inner = '<span class="cake-art"></span>';
    else if (tone === 'choco') inner = '<span class="bar-art"></span>';
    return `<div class="ph ph-${tone} ${cls}" role="img" aria-label="${p.name}">${inner}</div>`;
  };

  /* ---------- Layout injection ---------- */
  const links = [
    ['ponuda.html', 'Ponuda', 'ponuda'],
    ['torte.html', 'Torte po porudžbini', 'torte'],
    ['o-nama.html', 'O nama', 'o-nama'],
    ['kontakt.html', 'Kontakt', 'kontakt'],
  ];
  const header = document.createElement('header');
  header.className = 'header';
  header.innerHTML = `
    <div class="container header-inner">
      <a href="index.html" class="logo" aria-label="Slatki dan — početna"><img src="assets/logo.png" alt=""><span>Slatki dan</span></a>
      <nav class="nav" aria-label="Glavna navigacija">${links.map(([h, t, id]) => `<a href="${h}" class="link-u ${page === id ? 'is-active' : ''}">${t}</a>`).join('')}</nav>
      <div class="header-actions">
        <a href="ponuda.html" class="btn btn-dark btn-order" data-magnetic>Poruči online</a>
        <button class="icon-btn" data-cart-open aria-label="Korpa">${ICON.bag}<span class="cart-count" aria-live="polite">0</span></button>
        <button class="icon-btn menu-btn" data-menu-open aria-label="Otvori meni">${ICON.menu}</button>
      </div>
    </div>`;
  document.body.prepend(header);

  const menu = document.createElement('div');
  menu.className = 'menu';
  menu.setAttribute('aria-hidden', 'true');
  menu.innerHTML = `
    <div class="menu-top"><a href="index.html" class="logo"><img src="assets/logo-light.png" alt=""><span>Slatki dan</span></a>
      <button class="icon-btn" data-menu-close aria-label="Zatvori meni">${ICON.close}</button></div>
    <nav class="menu-links">${[['index.html', 'Početna'], ...links].map(([h, t]) => `<a href="${h}"><span>${t}</span></a>`).join('')}</nav>
    <div class="menu-foot"><span>Balzakova 29, Novi Sad</span><span>Svaki dan 08–22</span><a href="https://www.instagram.com/slatkidan/" target="_blank" rel="noopener">Instagram ↗</a></div>`;
  document.body.append(menu);

  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-top">
        <div><img src="assets/logo-light.png" alt="Slatki dan" width="64"><p class="tag">Uživanje je tek početak.</p></div>
        <div><h4>Posetite nas</h4><ul><li>Balzakova 29</li><li>21000 Novi Sad</li><li><a class="link-u" href="https://maps.google.com/?q=Balzakova+29+Novi+Sad" target="_blank" rel="noopener">Mapa ↗</a></li></ul></div>
        <div><h4>Radno vreme</h4><ul><li>Ponedeljak – nedelja</li><li>08:00 – 22:00</li><li><a class="link-u" href="tel:+381213013590">021 30 13 590</a></li></ul></div>
        <div><h4>Meni</h4><ul>${links.map(([h, t]) => `<li><a class="link-u" href="${h}">${t}</a></li>`).join('')}<li><a class="link-u" href="https://www.instagram.com/slatkidan/" target="_blank" rel="noopener">Instagram ↗</a></li></ul></div>
      </div>
      <div class="footer-big" aria-hidden="true">Slatki <em>dan</em></div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} Slatki dan · Od 2007.</span><span>Predlog sajta, nije zvanična stranica</span></div>
    </div>`;
  document.body.append(footer);

  const ui = document.createElement('div');
  ui.innerHTML = `
    <div style="position:fixed;left:12px;bottom:12px;z-index:60;background:#2A1E17;color:#FBF6F0;font:500 12px/1 Inter,sans-serif;padding:9px 13px;border-radius:99px;pointer-events:none">Predlog sajta · porudžbine se ne šalju</div>
    <div class="overlay" data-overlay></div>
    <aside class="drawer" aria-label="Korpa" aria-hidden="true">
      <div class="drawer-head"><span class="h3">Vaša korpa</span><button class="icon-btn" data-cart-close aria-label="Zatvori korpu">${ICON.close}</button></div>
      <div class="drawer-body" data-cart-list></div>
      <div class="drawer-foot" data-cart-foot></div>
    </aside>
    <div class="toast" role="status"></div>
    <div class="curtain"><img src="assets/logo-light.png" alt=""></div>
    <div class="cursor" aria-hidden="true"><span></span></div>`;
  document.body.append(...ui.children);

  /* ---------- Cart ---------- */
  const cart = {
    items: store.get('sd_cart', []).filter((i) => SD.byId(i.id)),
    save() { store.set('sd_cart', this.items); render(); },
    add(id, qty = 1) { const it = this.items.find((i) => i.id === id); it ? (it.qty += qty) : this.items.push({ id, qty }); this.save(); },
    setQty(id, qty) { const it = this.items.find((i) => i.id === id); if (!it) return; it.qty = qty; if (it.qty <= 0) this.items = this.items.filter((i) => i.id !== id); this.save(); },
    clear() { this.items = []; this.save(); },
    get count() { return this.items.reduce((s, i) => s + i.qty, 0); },
    get total() { return this.items.reduce((s, i) => s + (SD.byId(i.id)?.price || 0) * i.qty, 0); },
  };
  SD.cart = cart;

  function render() {
    const c = $('.cart-count');
    c.textContent = cart.count;
    c.classList.toggle('has', cart.count > 0);
    const list = $('[data-cart-list]');
    const foot = $('[data-cart-foot]');
    if (!cart.items.length) {
      list.innerHTML = `<div class="c-empty"><p class="h3">Korpa je prazna</p><p class="muted">Izaberite nešto slatko iz naše ponude.</p></div>`;
      foot.innerHTML = `<a href="ponuda.html" class="btn btn-dark" style="justify-content:center">Pogledaj ponudu ${ICON.arrow}</a>`;
    } else {
      list.innerHTML = cart.items.map((i) => {
        const p = SD.byId(i.id); if (!p) return '';
        return `<div class="c-item"><div class="c-thumb">${SD.art(p)}</div>
          <div><h4>${p.name}</h4><small>${SD.fmt(p.price)} · ${p.unit}</small><br>
            <div class="qty"><button data-q="-1" data-id="${p.id}" aria-label="Smanji">−</button><span>${i.qty}</span><button data-q="1" data-id="${p.id}" aria-label="Povećaj">+</button></div></div>
          <div style="text-align:right"><button class="c-remove" data-rm="${p.id}">Ukloni</button></div></div>`;
      }).join('');
      foot.innerHTML = `<div class="row"><span>Ukupno komada</span><strong>${cart.count}</strong></div>
        <p class="muted" style="font-size:13px">Preuzimanje u radnji, Balzakova 29. Cene dopisuje poslastičarnica.</p>
        <a href="korpa.html" class="btn btn-dark" style="justify-content:center">Nastavi na porudžbinu ${ICON.arrow}</a>`;
    }
    document.dispatchEvent(new CustomEvent('cart:change'));
  }
  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]');
    if (q) { const it = cart.items.find((i) => i.id === q.dataset.id); cart.setQty(q.dataset.id, (it?.qty || 0) + +q.dataset.q); }
    const rm = e.target.closest('[data-rm]');
    if (rm) cart.setQty(rm.dataset.rm, 0);
  });

  const drawer = $('.drawer'), overlay = $('[data-overlay]');
  let lastFocus = null;
  SD.openCart = () => { lastFocus = document.activeElement; drawer.classList.add('is-open'); overlay.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); SD.lenis?.stop(); setTimeout(() => $('[data-cart-close]').focus(), 50); };
  SD.closeCart = () => { drawer.classList.remove('is-open'); overlay.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); SD.lenis?.start(); lastFocus?.focus?.(); };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cart-open]')) SD.openCart();
    if (e.target.closest('[data-cart-close]') || e.target === overlay) { SD.closeCart(); SD.closeModal?.(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { SD.closeCart(); closeMenu(); SD.closeModal?.(); } });

  const toast = $('.toast');
  let tt;
  SD.toast = (msg) => { toast.innerHTML = msg; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-on'), 2600); };

  // Add to cart with "fly to cart" animation
  SD.addToCart = (id, qty = 1, fromEl) => {
    const p = SD.byId(id);
    const target = $('[data-cart-open]').getBoundingClientRect();
    const done = () => {
      cart.add(id, qty);
      const c = $('.cart-count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
      SD.toast(`<strong>${p.name}</strong> je u korpi · <button style="text-decoration:underline" data-cart-open>Pogledaj</button>`);
    };
    if (!fromEl || reduced || !window.gsap) return done();
    const r = fromEl.getBoundingClientRect();
    const size = Math.min(r.width, r.height, 160);
    const fly = document.createElement('div');
    fly.className = 'fly';
    fly.innerHTML = SD.art(p);
    Object.assign(fly.style, { width: size + 'px', height: size + 'px', left: r.left + r.width / 2 - size / 2 + 'px', top: r.top + r.height / 2 - size / 2 + 'px' });
    document.body.append(fly);
    const dx = target.left + target.width / 2 - (r.left + r.width / 2);
    const dy = target.top + target.height / 2 - (r.top + r.height / 2);
    gsap.timeline({ onComplete: () => { fly.remove(); done(); } })
      .to(fly, { x: dx, duration: .85, ease: 'power2.inOut' }, 0)
      .to(fly, { y: dy, duration: .85, ease: 'back.in(1.4)' }, 0)
      .to(fly, { scale: .12, duration: .85, ease: 'power2.in' }, 0);
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const media = b.closest('.p-card')?.querySelector('.p-media') || b;
    SD.addToCart(b.dataset.add, +(b.dataset.qty || 1), media);
  });

  // product card markup
  SD.card = (p, i = 0) => `
    <article class="p-card" data-fade>
      <div class="p-media" data-cursor="Pogledaj" data-open="${p.id}" tabindex="0" role="button" aria-label="Detalji: ${p.name}">
        ${p.featured ? '<span class="p-tag">Izdvojeno</span>' : ''}
        ${SD.art(p)}
        <button class="p-add" data-add="${p.id}" aria-label="Dodaj ${p.name} u korpu">${ICON.plus}<span class="lbl">Dodaj u korpu</span></button>
      </div>
      <div class="p-info"><h3>${p.name}<small>${p.unit}</small></h3><span class="price" style="font-size:13px;opacity:.7">${SD.PRICE}</span></div>
    </article>`;

  /* ---------- Product modal (shared) ---------- */
  const modal = document.createElement('div');
  modal.className = 'modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-hidden', 'true');
  document.body.append(modal);
  SD.openModal = (id) => {
    const p = SD.byId(id); if (!p) return;
    let q = 1;
    modal.innerHTML = `<div class="modal-card">
      <button class="icon-btn modal-close" data-modal-close aria-label="Zatvori">${ICON.close}</button>
      <div class="modal-media">${SD.art(p)}</div>
      <div class="modal-body">
        <span class="eyebrow">${SD.categories.find((c) => c.id === p.cat)?.name}</span>
        <h2 class="h2">${p.name}</h2>
        <p class="lead">${p.desc}</p>
        <div class="price" style="font-size:18px">${SD.PRICE} <span class="muted" style="font-family:var(--sans);font-size:14px">/ ${p.unit}</span></div>
        <div class="add-row"><div class="qty"><button data-mq="-1" aria-label="Smanji">−</button><span data-mqv>1</span><button data-mq="1" aria-label="Povećaj">+</button></div>
          <button class="btn btn-dark" data-madd>${ICON.plus} Dodaj u korpu</button></div>
        <dl><div><dt>Alergeni</dt><dd>${p.allergens}</dd></div><div><dt>Preuzimanje</dt><dd>Balzakova 29 · svaki dan 08–22</dd></div></dl>
      </div></div>`;
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-open'); SD.lenis?.stop();
    modal.onclick = (e) => {
      if (e.target === modal || e.target.closest('[data-modal-close]')) return SD.closeModal();
      const mq = e.target.closest('[data-mq]');
      if (mq) { q = Math.max(1, q + +mq.dataset.mq); $('[data-mqv]', modal).textContent = q; }
      if (e.target.closest('[data-madd]')) { const m = $('.modal-media', modal); SD.closeModal(); SD.addToCart(p.id, q, m); }
    };
    setTimeout(() => $('[data-modal-close]', modal).focus(), 50);
  };
  SD.closeModal = () => { if (!modal.classList.contains('is-open')) return; modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); if (!drawer.classList.contains('is-open')) { overlay.classList.remove('is-open'); SD.lenis?.start(); } };
  document.addEventListener('click', (e) => { const o = e.target.closest('[data-open]'); if (o && !e.target.closest('[data-add]')) SD.openModal(o.dataset.open); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('[data-open]')) SD.openModal(e.target.dataset.open); });

  /* ---------- Menu ---------- */
  function openMenu() {
    menu.style.visibility = 'visible'; menu.setAttribute('aria-hidden', 'false'); SD.lenis?.stop();
    if (hasGsap) {
      gsap.to(menu, { clipPath: 'inset(0 0 0% 0)', duration: .9, ease: 'expo.inOut' });
      gsap.fromTo($$('.menu-links a span', menu), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: .07, ease: 'expo.out', delay: .35 });
    } else menu.style.clipPath = 'inset(0 0 0% 0)';
    setTimeout(() => $('[data-menu-close]').focus(), 60);
  }
  function closeMenu() {
    if (menu.getAttribute('aria-hidden') === 'true') return;
    menu.setAttribute('aria-hidden', 'true'); SD.lenis?.start();
    if (hasGsap) gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease: 'expo.inOut', onComplete: () => (menu.style.visibility = 'hidden') });
    else { menu.style.clipPath = 'inset(0 0 100% 0)'; menu.style.visibility = 'hidden'; }
  }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-menu-open]')) openMenu(); if (e.target.closest('[data-menu-close]')) closeMenu(); });

  /* ---------- Smooth scroll ---------- */
  if (!reduced && window.Lenis) {
    const lenis = new Lenis({ lerp: .1, smoothWheel: true });
    SD.lenis = lenis;
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* header hide/show */
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-solid', y > 40);
    const hide = y > lastY && y > 300 && menu.getAttribute('aria-hidden') === 'true';
    header.classList.toggle('is-hidden', hide);
    document.body.classList.toggle('header-shown', !hide && y > 40);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Cursor & magnetic ---------- */
  if (finePointer && !reduced) {
    const cur = $('.cursor'), label = $('span', cur);
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; });
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('[data-cursor]');
      if (t && !e.target.closest('.p-add')) { label.textContent = t.dataset.cursor; cur.classList.add('is-big'); }
      else cur.classList.remove('is-big');
      cur.classList.toggle('is-hidden', !!e.target.closest('a:not([data-cursor]), button:not([data-cursor]), input, select, textarea, label'));
    });
    document.addEventListener('mouseleave', () => cur.classList.add('is-hidden'));
    const magnet = () => $$('[data-magnetic]').forEach((el) => {
      if (el.dataset.mBound) return; el.dataset.mBound = 1;
      el.addEventListener('mousemove', (e) => { const r = el.getBoundingClientRect(); const mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2; el.style.transform = `translate(${mx * .25}px, ${my * .35}px)`; });
      el.addEventListener('mouseleave', () => { el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1), color .5s'; el.style.transform = ''; setTimeout(() => (el.style.transition = ''), 600); });
    });
    SD.magnet = magnet;
  } else { SD.magnet = () => {}; $('.cursor').remove(); }

  /* ---------- Page transitions ---------- */
  const curtain = $('.curtain');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || /^https?:/.test(href)) return;
    if (!hasGsap) return;
    e.preventDefault();
    closeMenu();
    gsap.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: .7, ease: 'expo.inOut', onComplete: () => (location.href = href) });
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) gsap?.set(curtain, { yPercent: 100 }); });

  /* ---------- Split text & reveals ---------- */
  SD.split = (el) => {
    if (el.dataset.splitDone) return $$('.w-inner', el);
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) return frag.append(document.createTextNode(' '));
            const m = document.createElement('span'); m.className = 'w-mask';
            const i = document.createElement('span'); i.className = 'w-inner'; i.textContent = w;
            m.append(i); frag.append(m);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          if (n.children.length === 0 && !/\s/.test(n.textContent.trim())) {
            const m = document.createElement('span'); m.className = 'w-mask';
            const i = document.createElement('span'); i.className = 'w-inner';
            n.replaceWith(m); i.append(n); m.append(i);
          } else walk(n);
        }
      });
    };
    walk(el); el.dataset.splitDone = 1;
    return $$('.w-inner', el);
  };

  SD.reveal = (scope = document) => {
    if (!hasGsap || !window.ScrollTrigger) return;
    $$('[data-split]', scope).forEach((el) => {
      if (el.dataset.rv) return; el.dataset.rv = 1;
      const words = SD.split(el);
      gsap.from(words, { yPercent: 115, rotate: 4, duration: 1.2, ease: 'expo.out', stagger: .045, delay: +(el.dataset.delay || 0), scrollTrigger: el.dataset.split === 'now' ? null : { trigger: el, start: 'top 88%' } });
    });
    $$('[data-fade]', scope).forEach((el, i) => {
      if (el.dataset.rv) return; el.dataset.rv = 1;
      gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', delay: (i % 4) * .06, scrollTrigger: { trigger: el, start: 'top 92%' } });
    });
    $$('.r-img', scope).forEach((el) => {
      if (el.dataset.rv) return; el.dataset.rv = 1;
      const media = el.querySelector('img, video');
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } });
      tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' });
      if (media) tl.fromTo(media, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, '<.1');
    });
    $$('[data-parallax]', scope).forEach((el) => {
      gsap.to(el, { yPercent: +(el.dataset.parallax || -12), ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('[data-count]', scope).forEach((el) => {
      const end = +el.dataset.count; const o = { v: 0 };
      gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('sr-RS') + (el.dataset.suffix || '')) });
    });
  };

  /* ---------- Marquee (velocity-reactive) ---------- */
  SD.marquee = () => $$('.marquee').forEach((m) => {
    const track = $('.marquee-track', m);
    track.innerHTML += track.innerHTML;
    if (reduced) return;
    let x = 0, dir = -1, last = performance.now();
    const loop = (t) => {
      const dt = Math.min(t - last, 50); last = t;
      const v = SD.lenis ? SD.lenis.velocity : 0;
      if (v) dir = v > 0 ? -1 : 1;
      x += dir * (0.05 + Math.min(Math.abs(v) * 0.02, .6)) * dt;
      const w = track.scrollWidth / 2;
      if (x <= -w) x += w; if (x > 0) x -= w;
      track.style.transform = `translate3d(${x}px,0,0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });

  /* ---------- Loader (first visit) ---------- */
  SD.intro = (after) => {
    const first = !sessionStorage.getItem('sd_seen');
    try { sessionStorage.setItem('sd_seen', 1); } catch {}
    if (!first || !hasGsap) { if (hasGsap) gsap.fromTo(curtain, { yPercent: 0 }, { yPercent: -100, duration: .9, ease: 'expo.inOut', delay: .05, onComplete: () => gsap.set(curtain, { yPercent: 100 }) }); after?.(first ? 0 : .35); return; }
    const l = document.createElement('div');
    l.className = 'loader';
    l.innerHTML = `<div class="loader-mark"><svg viewBox="0 0 540 760"><ellipse cx="270" cy="380" rx="266" ry="376"/></svg><img src="assets/logo.png" alt=""></div><div class="loader-word">Uživanje je tek početak.</div>`;
    document.body.append(l);
    const el = $('ellipse', l); const len = el.getTotalLength();
    gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
    gsap.timeline({ onComplete: () => l.remove() })
      .to(el, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' })
      .to($('img', l), { opacity: 1, duration: .5 }, '-=.35')
      .to(el, { opacity: 0, duration: .3 }, '<')
      .to($('.loader-word', l), { opacity: 1, duration: .5 }, '<')
      .to(l, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', delay: .35 })
      .add(() => after?.(0), '-=.55');
  };

  render();
  SD.magnet();
  window.addEventListener('load', () => window.ScrollTrigger && ScrollTrigger.refresh());
})();
