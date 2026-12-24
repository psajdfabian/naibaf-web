{
  const cfg = JSON.parse(document.getElementById('cfg').textContent);
  const root = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(pointer: fine)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- naslovi: vsaka beseda zdrsne iz maske ---------- */
  const split = (el) => {
    let wi = 0;
    const wrap = (node) => {
      const out = document.createDocumentFragment();
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { out.append(part); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = part; i.style.setProperty('--wi', wi++);
          w.append(i); out.append(w);
        });
      } else {
        const w = document.createElement('span'); w.className = 'w';
        const i = document.createElement('span'); i.style.setProperty('--wi', wi++);
        i.append(node.cloneNode(true)); w.append(i); out.append(w);
      }
      return out;
    };
    [...el.childNodes].forEach((n) => el.replaceChild(wrap(n), n));
    el.classList.add('split');
  };
  if (!RM) $$('.hero h1, .head h2, .me h2, .contact h2, .fcta h2').forEach(split);

  /* ---------- razkrivanje ob pomiku ---------- */
  const rvObs = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  function startReveal() { $$('.rv').forEach((el) => rvObs.observe(el)); }
  startReveal();

  /* ---------- animacije zunaj zaslona mirujejo ---------- */
  const offObs = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '100px' });
  $$('[data-anim]').forEach((el) => offObs.observe(el));

  /* ---------- gladko pomikanje (Lenis) ---------- */
  let lenis = null;
  if (!RM && window.Lenis && FINE) {
    lenis = new window.Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  document.addEventListener('click', (e) => {
    if (root.classList.contains('pages')) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a || !lenis) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el && id) return;
    e.preventDefault();
    lenis.scrollTo(el || 0, { offset: el ? -110 : 0, duration: 1.4 });
  });

  /* ---------- magnetni gumbi ---------- */
  if (FINE && !RM) $$('.cta .b1, .fcta .btn, .crin .btn, .contact .btn').forEach((b) => {
    b.classList.add('mag');
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px');
      b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px');
    });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
  });

  /* ---------- naslovna vrstica: pot se natipka, napredek branja ---------- */
  const pathEl = $('#path');
  const prog = $('#prog');
  const navLinks = $$('.tabbar a');
  const tabbar = $('#tabbar');
  let curSlug = null, typeTimer = null;
  const typePath = (slug) => {
    const target = cfg.langPath + (slug ? '#' + slug : '');
    if (!pathEl) return;
    if (RM) { pathEl.textContent = target; return; }
    clearInterval(typeTimer);
    let txt = pathEl.textContent;
    let common = 0;
    while (common < txt.length && txt[common] === target[common]) common++;
    typeTimer = setInterval(() => {
      if (txt.length > common) txt = txt.slice(0, -1);
      else if (txt.length < target.length) txt = target.slice(0, txt.length + 1);
      else clearInterval(typeTimer);
      pathEl.textContent = txt;
    }, 22);
  };
  const secObs = new IntersectionObserver((es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue;
      const slug = e.target.dataset.slug;
      if (slug === curSlug) continue;
      curSlug = slug;
      typePath(slug);
      navLinks.forEach((a) => {
        const on = a.dataset.s === slug;
        a.classList.toggle('on', on);
        if (on) { a.setAttribute('aria-current', 'location'); if (tabbar.scrollWidth > tabbar.clientWidth) tabbar.scrollTo({ left: a.offsetLeft - 40, behavior: RM ? 'auto' : 'smooth' }); }
        else a.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('[data-slug]').forEach((s) => secObs.observe(s));

  /* ---------- koraki postopka: črta se napolni ob pomiku ---------- */
  const steps = $('#steps');
  const stepEls = $$('.step', steps);
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const h = root.scrollHeight - innerHeight;
    prog.style.setProperty('--p', h > 0 ? (scrollY / h).toFixed(4) : 0);
    const r = steps.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.25)));
    steps.style.setProperty('--fill', f.toFixed(3));
    stepEls.forEach((s, i) => s.classList.toggle('lit', f >= i / stepEls.length + 0.02 || (RM && r.top < innerHeight)));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- pikselsko polje: odziva se na miško ---------- */
  const pixelField = (canvas, host, opt) => {
    const ctx = canvas.getContext('2d');
    const base = document.createElement('canvas'), bctx = base.getContext('2d');
    let W = 0, H = 0, cols = 0, rows = 0, cells = null, running = false, visible = false;
    const active = new Set();
    const S = opt.size, dpr = Math.min(devicePixelRatio || 1, 2);
    const rr = (c, x, y, w, h, r) => { if (c.roundRect) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); } else c.fillRect(x, y, w, h); };
    const resize = () => {
      W = canvas.clientWidth; H = canvas.clientHeight;
      if (!W || !H) return;
      for (const c of [canvas, base]) { c.width = W * dpr; c.height = H * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / S); rows = Math.ceil(H / S);
      cells = new Float32Array(cols * rows); active.clear();
      bctx.fillStyle = opt.cold;
      const g = S * 0.38;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) rr(bctx, x * S + g, y * S + g, S - 2 * g, S - 2 * g, 2);
      draw();
    };
    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = S * 0.18;
      for (const i of active) {
        const e = cells[i];
        ctx.fillStyle = opt.hot(Math.min(1, e * opt.peak));
        rr(ctx, (i % cols) * S + g, Math.floor(i / cols) * S + g, S - 2 * g, S - 2 * g, 3);
        const n = e * opt.decay;
        if (n < 0.02) { cells[i] = 0; active.delete(i); } else cells[i] = n;
      }
      return active.size > 0;
    };
    const loop = () => { if (draw() && visible) requestAnimationFrame(loop); else running = false; };
    const kick = () => { if (!running && visible) { running = true; requestAnimationFrame(loop); } };
    const touch = (px, py, r, amt) => {
      if (!cells) return;
      const cx = Math.floor(px / S), cy = Math.floor(py / S);
      for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
        if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
        const d = Math.hypot(x - cx, y - cy);
        if (d > r) continue;
        const i = y * cols + x, v = amt * (1 - d / (r + 0.5));
        if (v > cells[i]) { cells[i] = v; active.add(i); }
      }
      kick();
    };
    let lastMove = 0;
    host.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastMove < 16) return;
      lastMove = now;
      const b = canvas.getBoundingClientRect();
      touch(e.clientX - b.left, e.clientY - b.top, opt.radius, 1);
    });
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) kick(); }).observe(host);
    new ResizeObserver(resize).observe(canvas);
    if (opt.idle && !RM) setInterval(() => {
      if (!visible || !cols || document.hidden) return;
      touch(Math.random() * W, Math.random() * H, 0, 0.3);
    }, opt.idle);
    return { touch };
  };
  if (!RM) {
    pixelField($('#pix'), $('.hero'), {
      size: 26, radius: 3, peak: 0.7, decay: 0.955, idle: 1100,
      cold: 'rgba(255,255,255,.035)', hot: (a) => `rgba(47,91,255,${a.toFixed(3)})`
    });
    pixelField($('#idcv'), $('#idc'), {
      size: 22, radius: 2, peak: 0.9, decay: 0.94, idle: 0,
      cold: 'rgba(255,255,255,.08)', hot: (a) => `rgba(255,255,255,${a.toFixed(3)})`
    });
  }

  /* ---------- graditelj: stran se sestavi v mini brskalniku ---------- */
  const mini = $('#mini');
  const stage = $('.stage', mini);
  const cur = $('#cur');
  const murl = $('#murl');
  const logItems = $$('#log li');
  const ltime = $('#ltime');
  const devBtns = $$('.dev button', mini);
  const setDev = (d) => {
    mini.classList.toggle('phone', d === 'phone');
    devBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dev === d)));
  };
  const setLog = (n, now) => logItems.forEach((li, i) => { li.classList.toggle('ok', i < n); li.classList.toggle('now', i === now); });
  const moveCur = (el, dx = 0.5, dy = 0.5) => {
    const s = stage.getBoundingClientRect(), b = el.getBoundingClientRect();
    cur.style.left = (b.left - s.left + b.width * dx) + 'px';
    cur.style.top = (b.top - s.top + b.height * dy) + 'px';
  };
  const click = async () => { cur.classList.remove('click'); void cur.offsetWidth; cur.classList.add('click'); await sleep(200); };
  let paused = false, inView = false, userUntil = 0, t0 = 0, restartReq = false, demo = cfg.demo, personal = null;
  const final = () => { mini.className = 'mini on styled done'; setLog(4, -1); murl.textContent = demo; if (personal) $('#mineCta').hidden = false; ltime.textContent = '✓'; cur.style.opacity = 0; };
  devBtns.forEach((b) => b.addEventListener('click', () => {
    userUntil = Date.now() + 9000;
    if (!mini.classList.contains('styled')) final();
    setDev(b.dataset.dev);
  }));
  new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0.3 }).observe(mini);
  /* uporabnik se pomika po mini strani: animacija počaka */
  const msEl = $('.ms', mini);
  /* klik po mini strani: meni in gumbi peljejo do razdelkov */
  const GO = ['.mcards', '.mrev', '.mloc'];
  const goTo = (sel) => {
    const el = sel && $(sel, mini); if (!el) { msEl.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
    const top = el.offsetTop, vis = top >= msEl.scrollTop && top + el.offsetHeight <= msEl.scrollTop + msEl.clientHeight;
    if (!vis) msEl.scrollTo({ top: Math.max(0, top - 14), behavior: RM ? 'auto' : 'smooth' });
    el.classList.remove('mhl'); void el.offsetWidth; el.classList.add('mhl'); setTimeout(() => el.classList.remove('mhl'), 1400);
  };
  msEl.addEventListener('click', (e) => {
    if (!mini.classList.contains('styled')) return;
    const t = e.target.closest('[data-go], .mnb, #mbtn, .mbtn2, .mloc .mbtn, .mnav b'); if (!t) return;
    userUntil = Date.now() + 8000; cur.style.opacity = 0;
    if (t.dataset.go) goTo(GO[+t.dataset.go]);
    else if (t.matches('.mnav b')) goTo(null);
    else if (t.matches('.mbtn2')) goTo('.mcards');
    else if (t.matches('.mloc .mbtn')) { const p = $('.mmap i', mini); p.classList.remove('jump'); void p.offsetWidth; p.classList.add('jump'); }
    else goTo('.mloc');
  });
  ['wheel', 'touchmove'].forEach((ev) => msEl.addEventListener(ev, () => { if (msEl.scrollHeight > msEl.clientHeight + 4) { userUntil = Date.now() + 6000; cur.style.opacity = 0; } }, { passive: true }));
  const wait = async (ms) => {
    const end = Date.now() + ms;
    while (Date.now() < end || !inView || Date.now() < userUntil) {
      if (restartReq) throw new Error('restart');
      ltime.textContent = mini.classList.contains('done') ? '✓' : ((Date.now() - t0) / 1000).toFixed(1) + ' s';
      const tick = inView ? 100 : 400;
      await sleep(tick);
      if (!inView || Date.now() < userUntil) t0 += tick;
    }
  };
  const run = async () => {
    for (;;) {
      t0 = Date.now();
      mini.className = 'mini'; setDev('desk'); setLog(0, 0); msEl.scrollTo({ top: 0, behavior: 'smooth' });
      murl.textContent = 'localhost:5500';
      cur.style.opacity = 1;
      cur.style.left = '78%'; cur.style.top = '80%';
      await wait(900);
      mini.classList.add('on');
      moveCur($('.mnav b', mini)); await wait(700);
      moveCur($('.mcards', mini), 0.8, 0.5); await wait(1100);
      setLog(1, 1);
      moveCur($('h4', mini), 0.3, 0.5); await wait(800); await click();
      mini.classList.add('styled'); await wait(1500);
      setLog(2, 2);
      cur.style.left = (stage.clientWidth - 34) + 'px'; cur.style.top = '10px';
      await wait(900);
      await click(); setDev('phone'); await wait(2200);
      setDev('desk'); setLog(3, 3); await wait(1000);
      moveCur($('#mbtn'), 0.5, 0.6); await wait(900); await click();
      murl.textContent = demo;
      mini.classList.add('done');
      if (personal) $('#mineCta').hidden = false; setLog(4, -1); await wait(3200);
      cur.style.opacity = 0;
      mini.classList.remove('done'); await wait(400);
    }
  };
  const start = () => run().catch(() => { restartReq = false; userUntil = 0; start(); });
  if (RM) final(); else start();


  /* ---------- Oblikuj sam: barve, pisava, oblika mini strani ---------- */
  const ms = $('.ms', mini);
  const TH = [
    { mbg: '#F5EEE4', mink: '#2B1D14', mmut: '#6E5A4A', macc: '#3E6B48', mbi: '#fff', mcard: '#fff', mcb: '#E8DCCB', mimg: '#E6D6C2' },
    { mbg: '#14110F', mink: '#F3E9DA', mmut: '#A8977F', macc: '#C8A96A', mbi: '#14110F', mcard: '#1E1A17', mcb: '#2E2822', mimg: '#2A241F' },
    { mbg: '#EAF3F8', mink: '#0F2A3D', mmut: '#4A6577', macc: '#1C7FB8', mbi: '#fff', mcard: '#fff', mcb: '#D3E3EE', mimg: '#CFE3EF' },
    { mbg: '#FFF0F3', mink: '#3A0F1E', mmut: '#8A4A5C', macc: '#D6336C', mbi: '#fff', mcard: '#fff', mcb: '#F5D3DD', mimg: '#F9D7E0' }
  ];
  const FO = ['"Space Grotesk",Arial,sans-serif', 'Georgia,"Times New Roman",serif', '"JetBrains Mono",monospace'];
  const layout = (i) => {
    const go = () => { ms.classList.remove('l1', 'l2'); if (i) ms.classList.add('l' + i); };
    if (document.startViewTransition && !RM) document.startViewTransition(go); else go();
  };
  const setVars = (o) => Object.entries(o).forEach(([k, v]) => ms.style.setProperty('--' + k, v));
  const tune = (sel, attr, apply) => $$(sel).forEach((btn) => btn.addEventListener('click', () => {
    userUntil = Date.now() + 15000;
    if (!mini.classList.contains('styled')) final();
    apply(+btn.dataset[attr]);
    $$(sel).forEach((x) => x.setAttribute('aria-pressed', String(x === btn)));
  }));
  tune('.tune .sw', 't', (i) => setVars(TH[i]));
  tune('.tune .ft', 'f', (i) => ms.style.setProperty('--mf', FO[i]));
  tune('.tune .sh', 's', layout);

  /* ---------- mini stran: zadnja beseda naslova v poševnem poudarku ---------- */
  const accent = (h, text) => {
    const i = text.lastIndexOf(' ');
    h.textContent = i > 0 ? text.slice(0, i + 1) : '';
    const em = document.createElement('em'); em.textContent = i > 0 ? text.slice(i + 1) : text; h.append(em);
  };
  accent($('h4', mini), $('h4', mini).textContent);

  /* ---------- Poglejte svojo stran: graditelj sestavi skico za obiskovalčevo podjetje ---------- */
  {
    const MI = cfg.mine;
    const KTH = { salon: 1, food: 0, craft: 2, stay: 0, other: 3 };
    const sv = (d) => '<svg class="k" viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
    const ICO = {
      salon: sv('<circle cx="42" cy="72" r="11"/><circle cx="78" cy="72" r="11"/><path d="M49 63L84 16M71 63L36 16"/>'),
      food: sv('<circle cx="64" cy="54" r="26"/><circle cx="64" cy="54" r="15" opacity=".45"/><path d="M24 24v16q0 8 6 8v32M36 24v16q0 8-6 8M30 24v14M102 24c-9 5-9 22 0 28v28"/>'),
      craft: sv('<path d="M80 18a17 17 0 00-19 22L28 73a7 7 0 0010 10l33-33a17 17 0 0022-19l-11 11-9-3-3-9z"/>'),
      stay: sv('<path d="M28 52L60 26l32 26M37 45v35h46V45"/><path d="M54 80V63h12v17"/><circle cx="98" cy="20" r="7"/>'),
      other: sv('<path d="M60 16l9 22 23 2-18 15 6 23-20-13-20 13 6-23-18-15 23-2z"/>')
    };
    const tld = cfg.demo.slice(cfg.demo.lastIndexOf('.'));
    const slug = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/đ/g, 'd')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 28).replace(/-+$/, '') || MI.fallback;
    const openB = $('#mineOpen'), form = $('#mineF'), nameI = $('#mineName'), kindS = $('#mineKind'), cta = $('#mineCta'), note = $('#mnote');
    const photo = (k) => { const s = $('.mph', mini).getAttribute('src'); return s.slice(0, s.lastIndexOf('/') + 1) + k + '.jpg'; };
    openB.addEventListener('click', () => { Object.keys(ICO).forEach((k) => { new Image().src = photo(k); }); openB.hidden = true; form.hidden = false; nameI.focus(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = nameI.value.trim().replace(/\s+/g, ' ');
      if (!name) { form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); nameI.focus(); return; }
      const kind = kindS.value, S = MI.sites[kind];
      const brand = $('.mnav b', mini); brand.lastChild.textContent = name;
      $('.mnav span', mini).replaceChildren(...S.nav.split(' · ').flatMap((x, i) => { const u = document.createElement('u'); u.dataset.go = i; u.textContent = x; return i ? [' · ', u] : [u]; }));
      accent($('h4', mini), S.h);
      $('.mey', mini).textContent = S.ey;
      $('.mnb', mini).textContent = S.btn;
      $('.mbtn2', mini).textContent = S.more;
      $('#mchip span').textContent = S.chip;
      $('.mtx p', mini).textContent = S.p;
      $('#mbtn').textContent = S.btn;
      $$('.mcards > div', mini).forEach((d, i) => { d.firstChild.textContent = S.cards[i][0]; $('small', d).textContent = S.cards[i][1]; });
      $('.mph', mini).src = photo(kind);
      setVars(TH[KTH[kind]]);
      $$('.tune .sw').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.t === KTH[kind])));
      demo = slug(name) + tld;
      const toast = $('.toast span', mini); toast.textContent = toast.textContent.split(' · ')[0] + ' · ' + demo;
      note.textContent = MI.note.replace('{name}', name);
      personal = { name, kind: kindS.options[kindS.selectedIndex].text };
      cta.hidden = true;
      if (RM) final(); else { mini.classList.remove('done'); restartReq = true; userUntil = 0; }
    });
    $('#mineGo').addEventListener('click', () => {
      if (!personal) return;
      $('#podjetje').value = personal.name;
      const sp = $('#sporocilo');
      if (!sp.value.trim()) sp.value = MI.msg.replace('{name}', personal.name).replace('{kind}', personal.kind.toLowerCase());
      setTimeout(() => $('#ime').focus({ preventScroll: true }), 700);
    });
  }

  /* ---------- prehod: okno projekta se razširi v podstran ---------- */
  $$('a[data-vt]').forEach((a) => a.addEventListener('click', () => {
    $$('.pk-show, #show .desk').forEach((el) => { el.style.viewTransitionName = ''; });
    const el = a.classList.contains('pk-show') ? a : $('#show .desk');
    if (el) el.style.viewTransitionName = 'nova-win';
  }));
  addEventListener('pageshow', () => $$('.pk-show, #show .desk').forEach((el) => { el.style.viewTransitionName = ''; }));

  /* ---------- kalkulator ---------- */
  const C = cfg.calcCfg, CT = cfg.calc;
  const LOC = { sl: 'sl-SI', en: 'en-GB', de: 'de-DE' }[cfg.lang];
  const fmt = (n) => { const x = n.toLocaleString(LOC, { useGrouping: 'always' }); return cfg.lang === 'en' ? '€' + x : x + ' €'; };
  const word = (n) => CT.weeks[n === 1 ? 0 : n === 2 ? 1 : n <= 4 ? 2 : 3];
  const pages = $('#cpages'), cpo = $('#cpo'), cpi = $('#cpi'), ctotal = $('#ctotal'), cbarv = $('#cbarv');
  const adds = $$('input[name=cadd]');
  let shown = 0, anim = 0, last = null;
  const cbar = $('.cbar');
  if (cbar) new IntersectionObserver((es) => cbar.classList.toggle('gone', es[0].isIntersecting)).observe($('#cres'));
  const tween = (to) => {
    cancelAnimationFrame(anim);
    if (cbarv) cbarv.textContent = fmt(to);
    if (RM) { shown = to; ctotal.textContent = fmt(to); return; }
    const from = shown, t1 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t1) / 450), e = 1 - (1 - k) ** 3;
      shown = Math.round(from + (to - from) * e);
      ctotal.textContent = fmt(shown);
      if (k < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  };
  const calc = () => {
    const type = $('input[name=ctype]:checked').value;
    const ti = cfg.planKeys.indexOf(type);
    const incl = C.vkljuceneStrani[type];
    if (type === 'vizitka') { pages.value = 1; pages.disabled = true; } else pages.disabled = false;
    const n = +pages.value;
    pages.style.setProperty('--v', ((n - 1) / (+pages.max - 1) * 100) + '%');
    cpo.textContent = n;
    cpi.textContent = '· ' + CT.pagesIncl.replace('{n}', incl);
    const langs = +$('input[name=clang]:checked').value;
    const xPages = Math.max(0, n - incl), xLangs = Math.max(0, langs - C.vkljuceniJeziki[type]);
    const rows = [[CT.base + ': ' + cfg.planNames[ti], fmt(cfg.cene[type]), '']];
    let total = cfg.cene[type], paid = 0;
    if (xPages) { rows.push([CT.extraPages + ' (' + xPages + '×)', '+' + fmt(xPages * C.dodatnaStran), '']); total += xPages * C.dodatnaStran; }
    if (xLangs) { rows.push([CT.extraLangs + ' (' + xLangs + '×)', '+' + fmt(xLangs * C.dodatniJezik), '']); total += xLangs * C.dodatniJezik; }
    adds.forEach((cb) => {
      const k = cb.value, inc = C.vkljuceno[type].includes(k), em = $(`em[data-k=${k}]`);
      if (inc) { if (!cb.disabled) cb.dataset.prev = cb.checked ? '1' : ''; cb.checked = true; cb.disabled = true; em.textContent = CT.included; }
      else {
        if (cb.disabled) { cb.checked = cb.dataset.prev === '1'; cb.disabled = false; }
        em.textContent = '+' + fmt(C.dodatki[k]);
      }
      if (!cb.checked) return;
      if (inc) rows.push([CT.names[k], CT.included, 'inc']);
      else { rows.push([CT.names[k], '+' + fmt(C.dodatki[k]), '']); total += C.dodatki[k]; paid++; }
    });
    $('#cbreak').innerHTML = rows.map(([a, b, c]) => `<li class="${c}"><span>${a}</span><b>${b}</b></li>`).join('');
    const run = [];
    if ($('#chost').checked) run.push([cfg.extras[0][0], fmt(cfg.cene.gostovanje) + ' ' + cfg.extras[0][1]]);
    if ($('#cmaint').checked) run.push([cfg.extras[1][0], fmt(cfg.cene.vzdrzevanje) + ' ' + cfg.extras[1][1]]);
    $('#crun').innerHTML = run.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('');
    const bump = (xPages > 3 ? 1 : 0) + (paid >= 2 ? 1 : 0) + (xLangs ? 1 : 0);
    const [w1, w2] = C.tedni[type].map((w) => w + bump);
    $('#ctime').textContent = `${w1}–${w2} ${word(w2)}`;
    tween(total);
    last = { type, ti, n, langs, total, rows, run };
  };
  $('#calc').addEventListener('input', calc);
  $('#calc').addEventListener('change', calc);
  calc();
  $('#csend').addEventListener('click', () => {
    if (!last) return;
    $('#kaj').selectedIndex = 0;
    paket.selectedIndex = last.ti + 1;
    $('#sporocilo').value = [
      CT.summary + ':',
      ...last.rows.map(([a, b]) => '– ' + a + ': ' + b),
      ...last.run.map(([a, b]) => '– ' + a + ': ' + b),
      '– ' + CT.langs + ': ' + CT.langOpts[last.langs - 3],
      CT.result + ': ' + cfg.from + ' ' + fmt(last.total),
      ''
    ].join('\n');
    setTimeout(() => $('#ime').focus({ preventScroll: true }), 700);
  });

  /* ---------- animirana ikona v nogi ---------- */
  const fico = $('.fico');
  if (fico) {
    if (RM) fico.addEventListener('loadedmetadata', () => { fico.currentTime = fico.duration * 0.8; }, { once: true });
    else new IntersectionObserver((es) => { if (es[0].isIntersecting) fico.play().catch(() => {}); else fico.pause(); }).observe(fico);
  }

  /* ---------- brskalnik: puščice, ponovno nalaganje, celozaslonski način ---------- */
  const secs = $$('[data-slug]');
  const curIdx = () => { if (root.classList.contains('pages')) return Math.max(0, order.indexOf(pg)); let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.35) k = i; }); return k; };
  const goSec = (k) => {
    k = Math.max(0, Math.min(secs.length - 1, k));
    if (root.classList.contains('pages')) { openPage(secs[k].dataset.slug); return; }
    if (lenis) lenis.scrollTo(k ? secs[k] : 0, { offset: k ? -110 : 0, duration: 1.3 });
    else if (k) secs[k].scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); else scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
  };
  /* ---------- namizje: vsak zavihek je svoja stran (telefon ostane ena dolga stran) ---------- */
  const mainEl = $('main');
  const DESK = matchMedia('(min-width: 921px)');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const order = secs.map((s) => s.dataset.slug);
  let pg = null;
  { let cur = ''; [...mainEl.children].forEach((el) => { if (el.dataset.slug !== undefined) cur = el.dataset.slug; el.dataset.pg = cur; }); }
  const pageOf = (el) => { if (!el) return ''; const c = el.closest('main > *'); return c ? c.dataset.pg : null; };
  const setTab = (slug) => navLinks.forEach((a) => {
    const on = a.dataset.s === slug;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const apply = (slug) => {
    pg = slug;
    [...mainEl.children].forEach((el) => el.classList.toggle('cur', el.dataset.pg === slug));
    root.classList.add('pready');
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); else scrollTo(0, 0);
    curSlug = slug; setTab(slug); typePath(slug);
    dispatchEvent(new Event('resize'));
  };
  const scrollToEl = (el) => {
    if (!el) { if (lenis) lenis.scrollTo(0, { duration: 1 }); else scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
    if (lenis) lenis.scrollTo(el, { offset: -110, duration: 1.1 }); else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  };
  function openPage(slug, push = true, target = null) {
    if (!order.includes(slug)) slug = '';
    if (push && slug !== pg) history.pushState(null, '', slug ? '#' + slug : location.pathname + location.search);
    const inner = target && !target.matches('[data-slug]') ? target : null;
    if (slug === pg) { scrollToEl(inner); return; }
    pg = slug;
    const go = () => { apply(slug); if (inner) requestAnimationFrame(() => scrollToEl(inner)); };
    if (document.startViewTransition && !RM) { const vt = document.startViewTransition(go); for (const p of [vt.ready, vt.finished, vt.updateCallbackDone]) p.catch(() => {}); } else go();
  }
  const enablePages = () => {
    root.classList.add('pages');
    const el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    const p = pageOf(el);
    pg = null; apply(p || '');
    if (el && !el.matches('[data-slug]') && p !== null) requestAnimationFrame(() => scrollToEl(el));
  };
  const disablePages = () => {
    const back = pg ? secs[order.indexOf(pg)] : null;
    root.classList.remove('pages', 'pready');
    [...mainEl.children].forEach((el) => el.classList.remove('cur'));
    pg = null;
    if (back) requestAnimationFrame(() => back.scrollIntoView());
  };
  document.addEventListener('click', (e) => {
    if (!root.classList.contains('pages') || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    const el = id ? document.getElementById(id) : null;
    if (id && !el) return;
    const p = pageOf(el);
    if (p === null) return;
    e.preventDefault();
    openPage(p, true, el);
  });
  addEventListener('popstate', () => {
    if (!root.classList.contains('pages')) return;
    const el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    openPage(pageOf(el) || '', false, el);
  });
  /* ---------- meni na telefonu ---------- */
  const mnu = $('#mnu'), chromeEl = $('.chrome');
  const setMenu = (open) => { chromeEl.classList.toggle('open', open); mnu.setAttribute('aria-expanded', open ? 'true' : 'false'); };
  mnu.addEventListener('click', () => setMenu(!chromeEl.classList.contains('open')));
  tabbar.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.chrome')) setMenu(false); });

  /* ---------- pod pokrovom: način razvijalca ---------- */
  const devBtn = $('#dev');
  const layer = document.createElement('div'); layer.className = 'insp'; layer.setAttribute('aria-hidden', 'true');
  const grid = document.createElement('div'); grid.className = 'igrid'; grid.setAttribute('aria-hidden', 'true');
  grid.innerHTML = '<i></i>'.repeat(12);
  const hov = document.createElement('div'); hov.className = 'ihov'; hov.setAttribute('aria-hidden', 'true');
  const hovLabel = document.createElement('span'); hov.append(hovLabel);
  document.body.append(layer, grid, hov);
  const SEL = '.hero h1, .head h2, .me h2, .contact h2, h3:not(.ms h3), .lead, .cta .btn, .card, .plan, .desk, .ph, .mini, .tune, .log, .cl, .crin, form, .fcta, .prep, .idc, .chips span, .extra, details';
  const hex = (c) => {
    const m = c.match(/[\d.]+/g);
    if (!m || (m[3] !== undefined && +m[3] === 0)) return '';
    return '#' + m.slice(0, 3).map((x) => Math.round(+x).toString(16).padStart(2, '0')).join('').toUpperCase();
  };
  const nameOf = (el) => {
    const c = [...el.classList].find((x) => !['rv', 'in', 'split', 'off', 'mag', 'b1', 'b2', 'top'].includes(x));
    return el.tagName.toLowerCase() + (c ? '.' + c : '');
  };
  const labelOf = (el, r) => {
    const cs = getComputedStyle(el);
    if (/^H[1-4]$/.test(el.tagName) || el.classList.contains('lead')) {
      return `${nameOf(el)} · ${cs.fontFamily.split(',')[0].replace(/["']/g, '')} ${cs.fontWeight} · ${Math.round(parseFloat(cs.fontSize))}px`;
    }
    if (el.classList.contains('btn')) return `${nameOf(el)} · ${Math.round(r.height)}px · ${hex(cs.backgroundColor) || 'outline'}`;
    return `${nameOf(el)} · ${Math.round(r.width)} × ${Math.round(r.height)}`;
  };
  const buildInsp = () => {
    layer.style.height = root.scrollHeight + 'px';
    const frag = document.createDocumentFragment();
    $$(SEL).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return;
      const box = document.createElement('div'); box.className = 'ib';
      box.style.cssText = `left:${r.left + scrollX}px;top:${r.top + scrollY}px;width:${r.width}px;height:${r.height}px`;
      const lab = document.createElement('span'); lab.textContent = labelOf(el, r);
      box.append(lab); frag.append(box);
    });
    layer.replaceChildren(frag);
    const w = $('.wrap').getBoundingClientRect();
    grid.style.left = w.left + 'px'; grid.style.width = w.width + 'px';
  };
  let devTimer = 0;
  const setDevMode = (on) => {
    root.classList.toggle('inspect', on);
    devBtn.setAttribute('aria-pressed', String(on));
    clearInterval(devTimer);
    hov.style.display = 'none';
    if (on) { $$('.rv').forEach((el) => el.classList.add('in')); buildInsp(); devTimer = setInterval(buildInsp, 1200); }
    else layer.replaceChildren();
  };
  devBtn.addEventListener('click', () => setDevMode(!root.classList.contains('inspect')));
  $('#devx').addEventListener('click', () => setDevMode(false));
  addEventListener('resize', () => { if (root.classList.contains('inspect')) buildInsp(); });
  document.addEventListener('pointermove', (e) => {
    if (!root.classList.contains('inspect')) return;
    const el = e.target;
    if (!el || el === document.body || el === root || el.closest('.chrome, .devbar, main > section, .frame') === el) { hov.style.display = 'none'; return; }
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    const pad = ['Top', 'Right', 'Bottom', 'Left'].map((k) => parseFloat(cs['padding' + k]) || 0);
    hov.style.cssText = `display:block;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-width:${pad.map((p) => p + 'px').join(' ')}`;
    hovLabel.textContent = `${nameOf(el)}  ${Math.round(r.width)}×${Math.round(r.height)}` + (pad.some(Boolean) ? `  ·  padding ${pad.map(Math.round).join(' ')}` : '') + (hex(cs.color) ? `  ·  ${hex(cs.color)}` : '');
  }, { passive: true });

  /* ---------- skrivnost: natipkajte »fabian« ---------- */
  let typed = '', eggT = 0;
  const eggmsg = $('#eggmsg');
  const burst = () => {
    const o = $('.navbar .logo img').getBoundingClientRect();
    const cx = o.left + o.height / 2, cy = o.top + o.height / 2;
    const cols = ['#2F5BFF', '#8FA8FF', '#FFFFFF', '#2F5BFF'];
    for (let i = 0; i < 46; i++) {
      const p = document.createElement('i'); p.className = 'px-burst';
      p.style.cssText = `left:${cx - 5}px;top:${cy - 5}px;background:${cols[i % 4]}`;
      document.body.append(p);
      const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 420;
      const dx = Math.cos(a) * v, dy = Math.sin(a) * v * 0.6 + 40;
      p.animate([
        { transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 },
        { transform: `translate(${dx * 0.7}px,${dy * 0.5 - 60}px) rotate(${a * 90}deg) scale(1)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px,${dy + 260}px) rotate(${a * 200}deg) scale(.4)`, opacity: 0 }
      ], { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => p.remove();
    }
  };
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('inspect')) { setDevMode(false); return; }
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    if (e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-6);
    if (typed !== 'fabian') return;
    typed = '';
    clearTimeout(eggT);
    root.classList.add('egg');
    eggmsg.classList.add('show');
    if (!RM) burst();
    eggT = setTimeout(() => { root.classList.remove('egg'); eggmsg.classList.remove('show'); }, 3200);
  });

  /* ---------- ročna izbira jezika ima prednost pred samodejno ---------- */
  $$('a[hreflang]').forEach((a) => a.addEventListener('click', () => { try { localStorage.setItem('naibaf-lang', a.hreflang); } catch (e) { /* zasebni način */ } }));

  /* ---------- kartice storitev: luč sledi miški, piksli se premešajo ---------- */
  $$('.card').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const b = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - b.left) + 'px');
      c.style.setProperty('--my', (e.clientY - b.top) + 'px');
    });
    const px = $$('.ico i', c);
    const orig = px.map((p) => p.classList.contains('o'));
    let busy = false;
    c.addEventListener('pointerenter', async () => {
      if (busy || RM) return; busy = true;
      for (let k = 0; k < 4; k++) { px.forEach((p) => p.classList.toggle('o', Math.random() > 0.5)); await sleep(90); }
      px.forEach((p, i) => p.classList.toggle('o', orig[i]));
      busy = false;
    });
  });

  /* ---------- projekt: nagib okna in pomikanje posnetkov ---------- */
  const show = $('#show'), tilt = $('#tilt');
  const fitShots = () => $$('.vp', show).forEach((vp) => {
    const img = $('img', vp);
    const set = () => { const d = img.offsetHeight - vp.offsetHeight; img.style.setProperty('--sy', (d > 0 ? -d : 0) + 'px'); };
    if (img.complete) set(); else img.addEventListener('load', set, { once: true });
  });
  fitShots();
  addEventListener('resize', fitShots);
  if (FINE && !RM) {
    show.addEventListener('pointermove', (e) => {
      const b = show.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      tilt.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
    });
    show.addEventListener('pointerleave', () => { tilt.style.setProperty('--ry', '0deg'); tilt.style.setProperty('--rx', '0deg'); });
  }

  /* ---------- kartica naibaf ⇄ fabian ---------- */
  const rev = $('#rev');
  const words = ['naibaf', 'fabian'];
  let wi = 0, scr = false;
  const scramble = async () => {
    if (scr) return; scr = true;
    wi = 1 - wi;
    const target = words[wi], chars = 'abfin▪▫■□';
    for (let f = 0; f <= 12; f++) {
      rev.textContent = [...target].map((ch, i) => (f / 12 > i / target.length ? ch : chars[Math.floor(Math.random() * chars.length)])).join('');
      await sleep(45);
    }
    rev.textContent = target; scr = false;
  };
  if (!RM) {
    $('#idc').addEventListener('pointerenter', scramble);
    setInterval(() => { const b = rev.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0) scramble(); }, 4000);
  }

  /* ---------- paket iz cenika se izbere v obrazcu ---------- */
  const paket = $('#paket');
  $$('[data-plan]').forEach((a) => a.addEventListener('click', () => {
    paket.selectedIndex = +a.dataset.plan;
    const r = $(`input[name=ctype][value=${cfg.planKeys[+a.dataset.plan - 1]}]`);
    if (r) { r.checked = true; calc(); }
  }));

  /* ---------- obrazec ---------- */
  const f = $('#f'), msg = $('#msg'), J = cfg.js;
  const copy = (txt) => {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt).catch(() => {});
    const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove();
  };
  const ping = (txt) => {
    let el = $('.ctoast');
    if (!el) { el = document.createElement('div'); el.className = 'ctoast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = txt; el.classList.add('on');
    clearTimeout(ping.t); ping.t = setTimeout(() => el.classList.remove('on'), 2600);
  };
  /* izbira e-pošte: na računalniku Gmail / Outlook / program / kopiraj, na telefonu neposredno aplikacija */
  const touch = matchMedia('(hover: none)').matches;
  let pick = null;
  const closePick = () => { if (pick) { pick.remove(); pick = null; document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', onEsc); } };
  const outside = (e) => { if (pick && !pick.contains(e.target)) closePick(); };
  const onEsc = (e) => { if (e.key === 'Escape') closePick(); };
  const openMail = (anchor, subject, body) => {
    const q = (o) => Object.entries(o).filter(([, v]) => v).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
    const mailto = 'mailto:' + cfg.email + (subject ? '?' + q({ subject, body }) : '');
    if (touch) { location.href = mailto; return; }
    closePick();
    const opts = [
      ['Gmail', 'https://mail.google.com/mail/?' + q({ view: 'cm', fs: '1', to: cfg.email, su: subject, body })],
      ['Outlook', 'https://outlook.live.com/mail/0/deeplink/compose?' + q({ to: cfg.email, subject, body })],
      [J.app, mailto],
      [J.copy, null]
    ];
    pick = document.createElement('div');
    pick.className = 'mpick';
    pick.setAttribute('role', 'menu');
    pick.innerHTML = '<small></small>';
    pick.firstChild.textContent = J.pick;
    opts.forEach(([label, href]) => {
      const el = document.createElement(href ? 'a' : 'button');
      el.setAttribute('role', 'menuitem');
      el.textContent = label;
      if (href) { el.href = href; if (href.startsWith('http')) { el.target = '_blank'; el.rel = 'noopener'; } }
      else el.type = 'button';
      el.addEventListener('click', () => { if (!href) { copy(cfg.email); ping(J.copied.replace('{email}', cfg.email)); } setTimeout(closePick, 0); });
      pick.appendChild(el);
    });
    document.body.appendChild(pick);
    const r = anchor.getBoundingClientRect(), w = pick.offsetWidth, h = pick.offsetHeight;
    const left = Math.max(12, Math.min(r.left, innerWidth - w - 12));
    const below = r.bottom + 8 + h < innerHeight;
    pick.style.left = left + 'px';
    pick.style.top = (below ? r.bottom + 8 : r.top - h - 8) + 'px';
    pick.style.transformOrigin = (below ? 'top ' : 'bottom ') + (r.left - left + 20) + 'px';
    requestAnimationFrame(() => pick && pick.classList.add('on'));
    pick.querySelector('a').focus({ preventScroll: true });
    setTimeout(() => { document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', onEsc); }, 0);
  };
  addEventListener('scroll', closePick, { passive: true });
  $$('a[href^="mailto:"]').forEach((l) => {
    if (!touch) { l.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(cfg.email); l.target = '_blank'; l.rel = 'noopener'; }
    l.addEventListener('click', (e) => {
      if (touch) { copy(cfg.email); return; }
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; /* nov zavihek: Gmail */
      e.preventDefault(); openMail(l);
    });
  });
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (id) => $('#' + id).value.trim();
    if (!v('ime')) { msg.textContent = J.needName; msg.className = 'msg err'; $('#ime').focus(); return; }
    if (!cfg.email) { msg.textContent = J.noMail; msg.className = 'msg err'; return; }
    const body = [
      J.hello.replace('{name}', v('ime')) + (v('podjetje') ? ' (' + v('podjetje') + ')' : '') + '.',
      J.want + ': ' + v('kaj') + '.',
      paket.selectedIndex > 0 ? J.plan + ': ' + v('paket') + '.' : '',
      '', v('sporocilo')
    ].filter((x, i) => x || i === 3).join('\n');
    copy(body);
    openMail(f.querySelector('button[type=submit], .btn') || f, J.subject, body);
    msg.className = 'msg';
    msg.textContent = J.open.replace('{email}', cfg.email);
  });

  $('#leto').textContent = new Date().getFullYear();

  /* ---------- prazniki: pikselski okraski v uvodu + voščilo (datumi se izračunajo sami) ---------- */
  (() => {
    const hero = $('.hero');
    if (!hero) return;
    const now = new Date(), Y = now.getFullYear();
    const d = (m, day, y = Y) => new Date(y, m - 1, day);
    const easter = (y) => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, dd = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - dd - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + i + h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 114); return new Date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1); };
    const add = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
    const E = easter(Y), ny = now.getMonth() === 11 ? Y + 1 : Y;
    const FLAG = ['#FFFFFF', '#1F4FD8', '#E3262F'];
    const H = [
      { k: 'bozic', from: d(12, 1), to: d(12, 25), fx: 'snow', col: ['#FFFFFF', '#CFE0FF', '#9FB8FF'], t: { sl: 'Vesele božične praznike', en: 'Merry Christmas', de: 'Frohe Weihnachten' } },
      { k: 'samostojnost', from: d(12, 26), to: d(12, 26), fx: 'confetti', col: FLAG, t: { sl: 'Vesel dan samostojnosti in enotnosti', en: 'Happy Independence and Unity Day', de: 'Schönen Tag der Unabhängigkeit und Einheit' } },
      { k: 'novoleto', from: d(12, 27), to: d(1, 2, Y + 1), alt: [d(12, 27, Y - 1), d(1, 2)], fx: 'fireworks', col: ['#FFD25A', '#5B8CFF', '#FF6FA8', '#7CFFB2', '#FFFFFF'], t: { sl: 'Srečno novo leto ' + ny, en: 'Happy New Year ' + ny, de: 'Frohes neues Jahr ' + ny } },
      { k: 'valentinovo', from: d(2, 12), to: d(2, 14), fx: 'hearts', col: ['#FF4F7B', '#FF8FAB', '#E3262F'], t: { sl: 'Vesel valentinov dan', en: 'Happy Valentine’s Day', de: 'Schönen Valentinstag' } },
      { k: 'pust', from: add(E, -52), to: add(E, -47), fx: 'confetti', col: ['#FFD25A', '#5B8CFF', '#FF6FA8', '#7CFFB2', '#FF8A3D'], t: { sl: 'Vesel pust', en: 'Happy Carnival', de: 'Fröhlichen Fasching' } },
      { k: 'velikanoc', from: add(E, -3), to: add(E, 1), fx: 'dust', col: ['#FFE08A', '#B9F2C8', '#C9D8FF', '#FFC2D6'], t: { sl: 'Vesele velikonočne praznike', en: 'Happy Easter', de: 'Frohe Ostern' } },
      { k: 'drzavnost', from: d(6, 24), to: d(6, 25), fx: 'confetti', col: FLAG, t: { sl: 'Vesel dan državnosti', en: 'Happy Statehood Day', de: 'Schönen Tag der Staatlichkeit' } }
    ];
    const day = d(now.getMonth() + 1, now.getDate());
    const inR = (f, t) => day >= f && day <= t;
    const force = new URLSearchParams(location.search).get('praznik');
    const h = force ? H.find((x) => x.k === force) : H.find((x) => inR(x.from, x.to) || (x.alt && inR(x.alt[0], x.alt[1])));
    if (!h) return;
    document.documentElement.dataset.praznik = h.k;

    let finaleT = 0, cardSpan = null, cardHide = null;
    /* voščilo: enkrat na obisk, samo se skrije */
    const key = 'naibaf-fest-' + h.k + '-' + Y;
    if (force || !sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      const card = document.createElement('div');
      card.className = 'fest-hi';
      card.setAttribute('role', 'status');
      card.innerHTML = '<i aria-hidden="true"></i><span></span><button type="button" aria-label="' + ({ sl: 'Zapri', en: 'Close', de: 'Schließen' }[cfg.lang] || 'Zapri') + '">×</button>';
      card.querySelector('span').textContent = h.t[cfg.lang] || h.t.sl; cardSpan = card.querySelector('span');
      if (h.col) { const ic = card.querySelector('i'); ic.style.background = h.col[0]; ic.style.color = h.col[1] || h.col[0]; }
      document.body.appendChild(card);
      const hide = () => { card.classList.remove('on'); setTimeout(() => card.remove(), 300); };
      card.querySelector('button').addEventListener('click', hide);
      setTimeout(() => card.classList.add('on'), 1400);
      cardHide = hide;
      if (h.k !== 'novoleto' || now >= new Date(ny, 0, 1)) setTimeout(hide, 9000);
    }
    if (h.k === 'novoleto') {
      const target = new Date(ny, 0, 1).getTime();
      const L = cfg.lang;
      const dni = (n) => L === 'en' ? n + (n === 1 ? ' day' : ' days') : L === 'de' ? n + (n === 1 ? ' Tag' : ' Tage') : n + ' ' + (n % 100 === 1 ? 'dan' : n % 100 === 2 ? 'dneva' : n % 100 === 3 || n % 100 === 4 ? 'dnevi' : 'dni');
      const two = (n) => String(n).padStart(2, '0');
      const tick = () => {
        const left = target - Date.now();
        if (left <= 0) {
          clearInterval(cd); finaleT = performance.now() + 12000;
          if (cardSpan) cardSpan.textContent = ({ sl: 'Srečno ', en: 'Happy ', de: 'Frohes ' }[L] || 'Srečno ') + ny + '!';
          if (cardHide) setTimeout(cardHide, 15000);
          return;
        }
        if (!cardSpan) return;
        const s = Math.floor(left / 1000), dd = Math.floor(s / 86400);
        if (dd >= 1 && new Date().getDate() !== 31) { cardSpan.textContent = L === 'en' ? dni(dd + 1) + ' until ' + ny : L === 'de' ? 'Noch ' + dni(dd + 1) + ' bis ' + ny : 'Do leta ' + ny + ' še ' + dni(dd + 1); return; }
        const t = two(Math.floor(s / 3600)) + ':' + two(Math.floor(s / 60) % 60) + ':' + two(s % 60);
        cardSpan.textContent = L === 'en' ? ny + ' in ' + t : L === 'de' ? 'Noch ' + t + ' bis ' + ny : 'Do leta ' + ny + ' še ' + t;
      };
      let cd = 0;
      if (Date.now() < target) { tick(); cd = setInterval(tick, 1000); if (cardHide && new Date().getDate() !== 31) setTimeout(cardHide, 12000); }
    }
    if (!h.fx) return;

    /* pikselski delci v uvodu: ostri kvadratki, brez zamegljenosti */
    const cv = document.createElement('canvas');
    cv.className = 'fest-cv'; cv.setAttribute('aria-hidden', 'true');
    const pix = $('#pix', hero); hero.insertBefore(cv, pix ? pix.nextSibling : hero.firstChild);
    const ctx = cv.getContext('2d');
    const HEART = ['01010', '11111', '11111', '01110', '00100'];
    let W = 0, Hh = 0, dpr = 1, P = [], run = true, raf = 0, last = 0, mt = 0;
    const rnd = (a, b) => a + Math.random() * (b - a);
    const pick = () => h.col[Math.floor(Math.random() * h.col.length)];
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = hero.clientWidth; Hh = hero.clientHeight; cv.width = W * dpr; cv.height = Hh * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingEnabled = false; };
    const count = () => Math.round(Math.min(70, W / 22) * (h.fx === 'hearts' ? 0.45 : h.fx === 'dust' ? 0.6 : 1));
    const spawn = (y) => {
      const s = h.fx === 'snow' ? [3, 4, 5][Math.floor(Math.random() * 3)] : h.fx === 'hearts' ? 2 : h.fx === 'dust' ? 2 : 4;
      const up = h.fx === 'hearts' || h.fx === 'dust';
      return { x: rnd(0, W), y: y ?? (up ? Hh + 10 : -10), s, c: pick(), vy: (up ? -1 : 1) * rnd(h.fx === 'snow' ? 14 : 22, h.fx === 'snow' ? 34 : 48), vx: rnd(-8, 8), ph: rnd(0, 6.28), a: rnd(0.45, 0.9), r: Math.random() < 0.5 };
    };
    const bursts = [];
    const rockets = [];
    const explode = (x, y) => {
      if (bursts.length > 1600) return;
      const type = Math.random(), c = pick(), c2 = pick();
      const ring = (n, sp, col, s, tw) => { for (let i = 0; i < n; i++) { const an = (i / n) * 6.283 + rnd(-0.04, 0.04), v = sp * rnd(0.92, 1.06); bursts.push({ x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, life: 1, dec: rnd(0.55, 0.75), c: col, s, tw }); } };
      if (type < 0.4) ring(36, rnd(90, 130), c, 4, false);
      else if (type < 0.7) { ring(32, rnd(110, 140), c, 4, false); ring(18, rnd(45, 65), c2, 3, false); }
      else { for (let i = 0; i < 60; i++) { const an = rnd(0, 6.283), v = rnd(20, 140); bursts.push({ x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, life: 1, dec: rnd(0.4, 0.6), c: Math.random() < 0.5 ? '#FFFFFF' : c, s: 3, tw: true }); } }
      bursts.push({ x: x - 3, y: y - 3, vx: 0, vy: 0, life: 1, dec: 6, c: '#FFFFFF', s: 7, flash: true });
    };
    const burst = () => explode(rnd(W * 0.15, W * 0.85), rnd(Hh * 0.12, Hh * 0.5));
    const launch = (tx, ty) => {
      const x = tx ?? rnd(W * 0.1, W * 0.9), y = ty ?? rnd(Hh * 0.08, Math.min(Hh * 0.45, 520));
      rockets.push({ x: x + rnd(-40, 40), y: Hh + 6, tx: x, ty: y, sp: rnd(560, 720) });
    };
    const stepRockets = (dt) => {
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i], dx = r.tx - r.x, dy = r.ty - r.y, dist = Math.hypot(dx, dy);
        if (dist < r.sp * dt + 2) { explode(r.tx, r.ty); rockets.splice(i, 1); continue; }
        r.x += dx / dist * r.sp * dt; r.y += dy / dist * r.sp * dt;
        bursts.push({ x: r.x + rnd(-1, 1), y: r.y + 2, vx: rnd(-6, 6), vy: rnd(10, 30), life: 0.7, dec: 1.8, c: '#FFE8A3', s: 2 });
        ctx.globalAlpha = 1; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(Math.round(r.x) - 1, Math.round(r.y) - 1, 3, 3);
      }
    };
    /* klik na prazen del uvoda izstreli raketo */
    if (h.fx === 'fireworks' && !RM) hero.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a,button,input,select,textarea,label,.build,.kepa')) return;
      const hr = hero.getBoundingClientRect(); launch(e.clientX - hr.left, e.clientY - hr.top);
    });
    const draw = (p) => {
      ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
      const x = Math.round(p.x), y = Math.round(p.y);
      if (h.fx === 'hearts') { for (let r = 0; r < 5; r++) for (let q = 0; q < 5; q++) if (HEART[r][q] === '1') ctx.fillRect(x + q * p.s, y + r * p.s, p.s, p.s); }
      else if (h.fx === 'confetti' || h.fx === 'petals') { const w = p.r ? p.s : p.s * 0.5 + 1; ctx.fillRect(x, y, Math.round(w * (0.6 + 0.4 * Math.abs(Math.sin(p.ph)))) || 1, p.s); }
      else ctx.fillRect(x, y, p.s, p.s);
    };
    /* ---- sneg se nabira na robovih; miška ga razpiha; kepa za metanje ---- */
    const COL = 3, piles = h.fx === 'snow' ? [] : null, puffs = [];
    const SURF = ['.hero .cta .btn', '.hero .tune', '#mini'];
    const measure = () => {
      if (!piles) return;
      const hr = hero.getBoundingClientRect(), list = [];
      SURF.forEach((sel) => $$(sel, hero).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || getComputedStyle(el).visibility === 'hidden') return;
        const rad = Math.min(16, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0) * 0.6;
        const x0 = Math.round(r.left - hr.left + rad), n = Math.max(1, Math.floor((r.width - rad * 2) / COL));
        const old = piles.find((p) => p.el === el);
        let hs = old ? old.h : Array.from({ length: n }, (_, i) => 6.5 + 2 * Math.sin(i * 0.09 + n) + 1.2 * Math.sin(i * 0.31));
        if (hs.length !== n) hs = Array.from({ length: n }, (_, i) => hs[Math.floor(i * hs.length / n)] || 0);
        list.push({ el, x0, n, rad, top: Math.round(r.top - hr.top), max: el.id === 'mini' ? 9 : 13, h: hs });
      }));
      piles.length = 0; piles.push(...list);
      piles.forEach(smoothAll);
    };
    const follow = () => { const hr = hero.getBoundingClientRect(); for (const s of piles) { const r = s.el.getBoundingClientRect(); s.x0 = Math.round(r.left - hr.left + s.rad + (r.width - s.rad * 2 - s.n * COL) / 2); s.top = Math.round(r.top - hr.top); } };
    const capAt = (s, i) => Math.min(s.max, 3 + Math.min(i, s.n - 1 - i) * 1.6);
    const smooth = (s, i) => { for (const j of [i - 1, i + 1]) { if (j < 0 || j >= s.n) continue; const d = s.h[i] - s.h[j]; if (d > 0.9) { const m = (d - 0.9) / 2; s.h[i] -= m; s.h[j] += m; } } };
    const smoothAll = (s) => { for (let k = 0; k < 6; k++) for (let i = 0; i < s.n; i++) { smooth(s, i); s.h[i] = Math.min(s.h[i], capAt(s, i)); } };
    const pileAt = (x) => { if (!piles) return null; for (const s of piles) { const i = Math.floor((x - s.x0) / COL); if (i >= 0 && i < s.n) return [s, i]; } return null; };
    const land = (p, py) => {
      const hit = pileAt(p.x + p.s / 2); if (!hit) return false;
      const [s, i] = hit, surf = s.top - s.h[i];
      if (p.y + p.s >= surf && py + p.s <= surf + 2 + Math.abs(p.vy) * 0.05) {
        s.h[i] = Math.min(capAt(s, i), s.h[i] + p.s * 0.45); for (let k = -2; k <= 2; k++) { const j = i + k; if (j >= 0 && j < s.n) smooth(s, j); } return true;
      }
      return false;
    };
    const kick = (s, i, amt, vx, vy) => {
      const take = Math.min(s.h[i], amt); if (take <= 0.2) return; s.h[i] -= take;
      const n = Math.min(4, Math.ceil(take / 1.5));
      for (let k = 0; k < n; k++) puffs.push({ x: s.x0 + i * COL + rnd(0, COL), y: s.top - s.h[i] - rnd(0, 4), vx: vx * rnd(0.3, 0.9) + rnd(-30, 30), vy: vy * rnd(0.2, 0.6) - rnd(60, 160), s: Math.random() < 0.5 ? 2 : 3 });
    };
    const drawPiles = () => {
      ctx.globalAlpha = 1;
      for (const s of piles) for (let i = 0; i < s.n; i++) {
        const hh = Math.round(s.h[i]); if (hh < 1) continue;
        const x = s.x0 + i * COL;
        ctx.fillStyle = '#E9F0FF'; ctx.fillRect(x, s.top - hh, COL, hh);
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, s.top - hh, COL, Math.min(2, hh));
      }
    };
    const stepPuffs = (dt) => {
      ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.95;
      for (let i = puffs.length - 1; i >= 0; i--) {
        const q = puffs[i], py = q.y; q.vy += 520 * dt; q.vx *= 0.98; q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.vy > 0 && land(q, py)) { puffs.splice(i, 1); continue; }
        if (q.y > Hh + 10 || q.x < -10 || q.x > W + 10) { puffs.splice(i, 1); continue; }
        ctx.fillRect(Math.round(q.x), Math.round(q.y), q.s, q.s);
      }
    };
    /* miška razpiha sneg */
    let lpx = null, lpy = 0, lpt = 0;
    if (piles) hero.addEventListener('pointermove', (e) => {
      const hr = hero.getBoundingClientRect(), x = e.clientX - hr.left, y = e.clientY - hr.top, t = performance.now();
      const vx = lpx === null ? 0 : (x - lpx) / Math.max(8, t - lpt) * 1000, vy = lpx === null ? 0 : (y - lpy) / Math.max(8, t - lpt) * 1000;
      lpx = x; lpy = y; lpt = t;
      const sp = Math.hypot(vx, vy); if (sp < 60) return;
      for (const s of piles) {
        if (y < s.top - s.max - 14 || y > s.top + 8) continue;
        const i0 = Math.floor((x - 14 - s.x0) / COL), i1 = Math.floor((x + 14 - s.x0) / COL);
        for (let i = Math.max(0, i0); i <= Math.min(s.n - 1, i1); i++) kick(s, i, Math.min(6, sp / 260), vx * 0.35, vy * 0.35);
      }
    }, { passive: true });
    /* kepa */
    let ball = null;
    if (piles && !RM) {
      const R = 12, el = document.createElement('div');
      el.className = 'kepa'; el.setAttribute('aria-hidden', 'true'); hero.appendChild(el);
      ball = { el, x: 0, y: -100, vx: 0, vy: 0, drag: false, touched: false, R };
      const put = () => { el.style.transform = 'translate(' + Math.round(ball.x - R) + 'px,' + Math.round(ball.y - R) + 'px)'; };
      ball.put = put;
      let gx = 0, gy = 0, hist = [];
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault(); el.setPointerCapture(e.pointerId); ball.drag = true; ball.touched = true; el.classList.add('grab');
        const hr = hero.getBoundingClientRect(); gx = e.clientX - hr.left - ball.x; gy = e.clientY - hr.top - ball.y; hist = [];
      });
      el.addEventListener('pointermove', (e) => {
        if (!ball.drag) return;
        const hr = hero.getBoundingClientRect(), t = performance.now();
        ball.x = Math.max(R, Math.min(W - R, e.clientX - hr.left - gx)); ball.y = Math.max(R, Math.min(Hh - R, e.clientY - hr.top - gy));
        hist.push([ball.x, ball.y, t]); if (hist.length > 6) hist.shift(); put();
      });
      const release = () => {
        if (!ball.drag) return; ball.drag = false; el.classList.remove('grab');
        if (hist.length > 1) { const [x0, y0, t0] = hist[0], [x1, y1, t1] = hist[hist.length - 1], dtt = Math.max(16, t1 - t0) / 1000; ball.vx = Math.max(-1400, Math.min(1400, (x1 - x0) / dtt)); ball.vy = Math.max(-1400, Math.min(1400, (y1 - y0) / dtt)); }
      };
      el.addEventListener('pointerup', release); el.addEventListener('pointercancel', release);
    }
    const stepBall = (dt) => {
      if (!ball) return;
      const R = ball.R;
      if (!ball.touched) { const t = piles.find((s) => s.el.classList.contains('tune')) || piles[0]; if (!t) return; const i = Math.min(t.n - 1, 8); ball.x = t.x0 + i * COL + COL / 2; ball.y = t.top - t.h[i] - R + 2; ball.vx = ball.vy = 0; ball.put(); return; }
      if (ball.drag) return;
      const py = ball.y;
      ball.vy += 1500 * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x < R) { ball.x = R; ball.vx = Math.abs(ball.vx) * 0.5; }
      if (ball.x > W - R) { ball.x = W - R; ball.vx = -Math.abs(ball.vx) * 0.5; }
      let floor = Hh - R, onPile = null;
      const hit = pileAt(ball.x);
      if (hit) { const [s, i] = hit, top = s.top - s.h[i] - R; if (py <= top + 2 && ball.y >= top) { floor = top; onPile = hit; } }
      if (ball.y >= floor) {
        ball.y = floor;
        if (ball.vy > 220) { ball.vy = -ball.vy * 0.32; if (onPile) for (let k = -3; k <= 3; k++) { const j = onPile[1] + k; if (j >= 0 && j < onPile[0].n) kick(onPile[0], j, 2.5, ball.vx * 0.3, -120); } }
        else ball.vy = 0;
        ball.vx *= Math.pow(0.12, dt);
        if (onPile && Math.abs(ball.vx) > 40) { const [s, i] = onPile; for (let k = -2; k <= 2; k++) { const j = i + k; if (j >= 0 && j < s.n) kick(s, j, Math.min(3, Math.abs(ball.vx) / 300), ball.vx * 0.4, -40); } }
      }
      ball.put();
    };
    /* ---- novoletna kapa na znaku N ---- */
    if (h.k === 'novoleto') {
      const logo = $('.navbar .logo');
      if (logo && !logo.querySelector('.kapa')) {
        const HAT = ['....W....', '...WWW...', '....G....', '...GBG...', '...BGG...', '..GGBGG..', '..GBGGB..', '.GGGBGGG.', '.BGGGBGG.', 'WWWWWWWWW'];
        const C = { G: '#FFD25A', B: '#5B8CFF', W: '#FFFFFF' };
        let r = '';
        HAT.forEach((row, y) => [...row].forEach((ch, x) => { if (C[ch]) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + C[ch] + '"/>'; }));
        logo.insertAdjacentHTML('beforeend', '<svg class="kapa party" viewBox="0 0 9 10" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>');
      }
    }
    /* ---- božična kapa na znaku N ---- */
    if (h.k === 'bozic') {
      const logo = $('.navbar .logo');
      if (logo && !logo.querySelector('.kapa')) {
        const HAT = ['......RRRR......', '....RRRRRRRR....', '...RRRRRRRRRRR..', '..RRRRRRRRRRRRR.', '..RRRRRRRR..RRR.', '.RRRRRRRR....RWW', '.RRRRRRRR.....WW', 'WWWWWWWWWWW.....', 'WWWWWWWWWWW.....'];
        const C = { R: '#E3262F', W: '#FFFFFF' };
        let r = '';
        HAT.forEach((row, y) => [...row].forEach((ch, x) => { if (C[ch]) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + C[ch] + '"/>'; }));
        logo.insertAdjacentHTML('beforeend', '<svg class="kapa" viewBox="0 0 16 9" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>');
      }
    }
    /* ---- Božiček s sanmi občasno preleti ozadje ---- */
    const SLEIGH = ['....RRW.........', '...RRR..........', '...FFF..........', '..WWWW..........', 'SSRRRRSSSSSS....', 'SSSSSSSSSSSSS...', '.SSSSSSSSSSSS..G', '..G..G....G..GG.', 'GGGGGGGGGGGGGG..'];
    const DEER = [
      ['........A..A', '.........AA.', '........BBB.', '........BBBN', '.BBBBBBBBB..', 'BBBBBBBBB...', '.BBBBBBBB...', '.B.B...B.B..', '.B..B.B..B..'],
      ['........A..A', '.........AA.', '........BBB.', '........BBBN', '.BBBBBBBBB..', 'BBBBBBBBB...', '.BBBBBBBB...', '..B.B.B.B...', '.B...B...B..'],
      // zaviranje: glava gor, noge uprte naprej
      ['.......A..A.', '........AA..', '.......BBB..', '.......BBBN.', '.BBBBBBBBB..', 'BBBBBBBBB...', '.BBBBBBBB...', '..B.B...B.B.', '...B.B...B.B'],
      // stoji
      ['........A..A', '.........AA.', '........BBB.', '........BBBN', '.BBBBBBBBB..', 'BBBBBBBBB...', '.BBBBBBBB...', '.B.B...B.B..', '.B.B...B.B..']
    ];
    const PAL = { R: '#E3262F', W: '#FFFFFF', F: '#F2C9A0', S: '#C81E3A', G: '#FFD25A', A: '#C8A06A', B: '#8B5A2B', N: '#FF3B3B' };
    const sprite = (map, x, y, k) => { for (let r = 0; r < map.length; r++) for (let c = 0; c < map[r].length; c++) { const col = PAL[map[r][c]]; if (col) { ctx.fillStyle = col; ctx.fillRect(x + c * k, y + r * k, k, k); } } };
    let sl = null, slWait = 6;
    const lerp = (a, b, t) => a + (b - a) * t;
    const tunePile = () => piles && piles.find((p) => p.el.matches('.tune'));
    // površina snega pod točko x (ali vrh vrstice, če tam ni kupa)
    const ground = (s, x) => { const i = Math.floor((x - s.x0) / COL); return i >= 0 && i < s.n ? s.top - s.h[i] : s.top; };
    // sneg pred drsalico odrine naprej (ostane ohranjen: oblački spet pristanejo na kupu)
    const plow = (s, x, v, dt, n) => {
      const i = Math.floor((x - s.x0) / COL); if (i < 0 || i >= s.n) return;
      const take = Math.min(Math.max(0, s.h[i] - 2.5), 26 * dt);
      if (take > 0) s.h[i] -= take;
      for (let q = 0; q < n; q++) puffs.push({ x: x + rnd(-2, 3), y: s.top - s.h[i] - rnd(0, 3), vx: v * rnd(0.6, 1.3) + rnd(10, 50), vy: -rnd(60, 170), s: Math.random() < 0.5 ? 2 : 3 });
    };
    const drawTrain = (sx, sy, k, dy1, dy2, f1, f2) => {
      sprite(SLEIGH, sx, sy, k);
      ctx.fillStyle = PAL.G;
      const d1 = sx + 19 * k, d2 = d1 + 14 * k;
      const rein = (x0, y0, x1, y1) => { const n = Math.max(1, Math.round((x1 - x0) / k)); for (let i = 0; i <= n; i++) ctx.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), k, k); };
      rein(sx + 13 * k, sy + 5 * k, d1 + k, dy1 + 6 * k);
      rein(d1 + 9 * k, dy1 + 5 * k, d2 + k, dy2 + 6 * k);
      sprite(DEER[f1], d1, dy1, k);
      sprite(DEER[f2], d2, dy2, k);
    };
    const stepSleigh = (dt) => {
      if (h.k !== 'bozic' || RM) return;
      if (!sl) {
        if ((slWait -= dt) > 0) return;
        const k = W < 600 ? 2 : W < 1200 ? 3 : 4, mob = W < 600;
        sl = { x: -60 * k, y: mob ? 10 : Math.round(Math.min(Hh * 0.08, 80)), k, t: 0, st: 'in', v: mob ? 110 : 170, cruise: mob ? 110 : 170 };
        const s = tunePile();
        if (s) {
          const L = 45 * k, right = s.x0 + s.n * COL - 6;
          sl.stop = Math.max(s.x0 + 30, right - L);
          sl.slide = mob ? 22 : 34; sl.brake = mob ? 130 : 230; sl.desc = mob ? 260 : 460;
          sl.touch = sl.stop - sl.slide;
        } else sl.st = 'pass';
      }
      const k = sl.k, s = tunePile();
      if (sl.st !== 'pass' && !s) sl.st = 'pass';
      sl.t += dt;
      const fr = Math.floor(sl.t * (sl.st === 'out' ? 10 : 6)) % 2;
      ctx.globalAlpha = 0.95;
      // tla za sani in oba jelena (spodnja vrstica sprita = 9k, rahlo pogreznjeno v sneg)
      const gS = (sx) => ground(s, sx + 7 * k) - 9 * k + Math.round(k * 0.6);
      const gD = (x) => ground(s, x + 6 * k) - 9 * k + Math.round(k * 0.6);
      if (sl.st === 'pass') {
        sl.x += sl.cruise * dt;
        const bob = Math.round(Math.sin(sl.t * 3) * 3), sy = sl.y + bob, dy = sy - 2 * k;
        drawTrain(Math.round(sl.x), sy, k, dy + Math.round(Math.sin(sl.t * 3 + 0.6) * 2), dy + Math.round(Math.sin(sl.t * 3 + 1.2) * 2), fr, 1 - fr);
      } else if (sl.st === 'in') {
        const dist = sl.touch - sl.x;
        sl.v = dist < sl.brake ? Math.max(sl.cruise * 0.38, sl.cruise * dist / sl.brake) : sl.cruise;
        sl.x = Math.min(sl.touch, sl.x + sl.v * dt);
        let fz = Math.min(1, Math.max(0, 1 - dist / sl.desc)); fz = fz * fz * (3 - 2 * fz);
        const sx = Math.round(sl.x), d1 = sx + 19 * k, d2 = d1 + 14 * k, air = 1 - fz;
        const bob = Math.sin(sl.t * 3) * 3 * air, syA = sl.y + bob;
        const sy = Math.round(lerp(syA, gS(sx), fz));
        const dy1 = Math.round(lerp(syA - 2 * k + Math.sin(sl.t * 3 + 0.6) * 2 * air, gD(d1), fz));
        const dy2 = Math.round(lerp(syA - 2 * k + Math.sin(sl.t * 3 + 1.2) * 2 * air, gD(d2), fz));
        const braking = dist < sl.brake * 1.1;
        drawTrain(sx, sy, k, dy1, dy2, braking ? 2 : fr, braking ? 2 : 1 - fr);
        if (fz > 0.92) { plow(s, d1 + 11 * k, sl.v, dt, Math.random() < 0.5 ? 1 : 0); plow(s, d2 + 11 * k, sl.v, dt, Math.random() < 0.5 ? 1 : 0); }
        if (sl.x >= sl.touch) { sl.st = 'slide'; sl.v = Math.max(sl.v, sl.cruise * 0.38); sl.dec = sl.v * sl.v / (2 * sl.slide); for (let q = 0; q < 3; q++) plow(s, sx + 13 * k, sl.v, 0.03, 4); }
      } else if (sl.st === 'slide') {
        sl.v = Math.max(0, sl.v - sl.dec * dt); sl.x += sl.v * dt;
        const sx = Math.round(sl.x), d1 = sx + 19 * k, d2 = d1 + 14 * k;
        plow(s, sx + 14 * k, sl.v, dt, sl.v > 20 ? 2 : 0); plow(s, d1 + 11 * k, sl.v, dt, sl.v > 20 ? 1 : 0); plow(s, d2 + 11 * k, sl.v, dt, sl.v > 20 ? 1 : 0);
        drawTrain(sx, gS(sx), k, gD(d1), gD(d2), 2, 2);
        if (sl.v <= 0) { sl.st = 'rest'; sl.t = 0; }
      } else if (sl.st === 'rest') {
        const sx = Math.round(sl.x), d1 = sx + 19 * k, d2 = d1 + 14 * k;
        // jelena zadihano poskakujeta z glavo
        const nod1 = Math.sin(sl.t * 5) > 0.6 ? k : 0, nod2 = Math.sin(sl.t * 5 + 2) > 0.6 ? k : 0;
        drawTrain(sx, gS(sx), k, gD(d1) + nod1 * 0, gD(d2), 3, 3);
        if (nod1) sprite(['A..A'], d1 + 8 * k, gD(d1) - k, k);
        if (nod2) sprite(['A..A'], d2 + 8 * k, gD(d2) - k, k);
        if (sl.t > 3) { sl.st = 'out'; sl.t = 0; sl.v = 0; sl.x0 = sl.x; sl.g0 = gS(Math.round(sl.x)); sl.g1 = gD(Math.round(sl.x) + 19 * k); sl.g2 = gD(Math.round(sl.x) + 33 * k); }
      } else if (sl.st === 'out') {
        sl.v = Math.min(sl.cruise * 2.2, sl.v + (W < 600 ? 160 : 260) * dt); sl.x += sl.v * dt;
        const sx = Math.round(sl.x), d1 = sx + 19 * k, d2 = d1 + 14 * k, run = sl.x - sl.x0;
        const lift = Math.pow(Math.max(0, run - 6 * k), 1.25) * 0.35, af = Math.min(1, lift / (12 * k));
        if (sl.t < 0.7) { plow(s, d1 + 2 * k, -sl.v * 0.4, dt, 1); plow(s, d2 + 2 * k, -sl.v * 0.4, dt, 1); if (lift < 2) plow(s, sx + 2 * k, -sl.v * 0.3, dt, 1); }
        // v zraku vsi sledijo isti osnovi (sani), jelena malo višje kot med letom
        const base = sl.g0 - lift, bob = Math.sin(sl.t * 3) * 3 * af;
        const y1 = Math.round(lerp(sl.g1 - lift, base - 2 * k + Math.sin(sl.t * 3 + 0.6) * 2, af));
        const y2 = Math.round(lerp(sl.g2 - lift, base - 2 * k + Math.sin(sl.t * 3 + 1.2) * 2, af));
        drawTrain(sx, Math.round(base + bob), k, y1, y2, fr, 1 - fr);
        if (sx > W + 20 || base < -20 * k) { sl = null; slWait = 30 + Math.random() * 15; }
      }
      if (sl && sl.st === 'pass' && sl.x > W + 20) { sl = null; slWait = 30 + Math.random() * 15; }
      ctx.globalAlpha = 1;
    };
    const reset = () => { size(); measure(); P = Array.from({ length: h.fx === 'fireworks' ? 0 : count() }, () => spawn(rnd(0, Hh))); };
    const frame = (t) => {
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      ctx.clearRect(0, 0, W, Hh);
      stepSleigh(dt);
      for (const p of P) {
        const py0 = p.y;
        p.ph += dt * 2; p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.ph) * 10) * dt;
        if (piles && land(p, py0)) { Object.assign(p, spawn()); continue; }
        if (p.y > Hh + 12 || p.y < -14 || p.x < -12 || p.x > W + 12) Object.assign(p, spawn());
        draw(p);
      }
      if (h.fx === 'fireworks') {
        const fin = performance.now() < finaleT;
        if ((!rockets.length && bursts.length < 40) || Math.random() < dt * (fin ? 8 : 0.9)) launch();
        stepRockets(dt);
        for (let i = bursts.length - 1; i >= 0; i--) {
          const b = bursts[i]; b.life -= dt * (b.dec || 0.7); if (b.life <= 0) { bursts.splice(i, 1); continue; }
          if (!b.flash) { b.vy += 45 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= 0.982; b.vy *= 0.99; }
          if (b.tw && Math.random() < 0.35) continue;
          ctx.globalAlpha = Math.max(0, Math.min(1, b.life * 1.3)); ctx.fillStyle = b.c; const s = b.s || 4; ctx.fillRect(Math.round(b.x), Math.round(b.y), s, s);
        }
      }
      if (piles) { follow(); drawPiles(); stepPuffs(dt); stepBall(dt); if ((mt += dt) > 0.5) { mt = 0; measure(); } }
      ctx.globalAlpha = 1;
      if (run) raf = requestAnimationFrame(frame);
    };
    reset();
    if (RM) { if (h.fx === 'fireworks') { burst(); bursts.forEach((b) => { b.x += b.vx * 0.5; b.y += b.vy * 0.5; }); } for (const p of P) draw(p); if (piles) drawPiles(); bursts.forEach((b) => { ctx.fillStyle = b.c; ctx.fillRect(Math.round(b.x), Math.round(b.y), 3, 3); }); return; }
    const start = () => { if (!run) { run = true; last = 0; raf = requestAnimationFrame(frame); } };
    const stop = () => { run = false; cancelAnimationFrame(raf); };
    raf = requestAnimationFrame(frame);
    new IntersectionObserver((es) => (es[0].isIntersecting && !document.hidden ? start() : stop())).observe(hero);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(reset, 200); });
  })();
}
