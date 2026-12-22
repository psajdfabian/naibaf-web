// Predloga za podstran s študijo primera (uporablja jo build.js).
// Besedila so v src/projekt-nova.js.

module.exports = function casePage({ t, C, N, jeziki, I, esc, VER }) {
  const P = C[t.lang];
  const pathFor = (l) => (l === 'sl' /* ROOT_LANG */ ? '' : l + '/') + C[l].slug + '/';
  const base = '../'.repeat(pathFor(t.lang).split('/').filter(Boolean).length);
  const home = base + (t.lang === 'sl' /* ROOT_LANG */ ? '' : t.lang + '/');
  const dom = N.domena;
  const live = 'https://frizerskistudionova.si';
  const ext = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13L14 6M8 6h6v6"/></svg>';
  const bar = (url) => `<div class="mbar"><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div><div class="murl">${esc(url)}</div></div>`;
  const q = N.mnenje && N.mnenje.odobreno
    ? `<figure class="quote cs-quote rv"><blockquote>»${esc(N.mnenje.besedilo[t.lang])}«</blockquote><figcaption><span class="av" aria-hidden="true">${esc(N.mnenje.ime[0])}</span><span><b>${esc(N.mnenje.ime)}</b><small>${esc(N.mnenje.vloga[t.lang])}</small></span></figcaption></figure>`
    : '';

  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(P.title)} – ${esc(P.kicker)} | Naibaf Web Studio</title>
<meta name="description" content="${esc(P.lead)}">
<link rel="canonical" href="https://${dom}/${pathFor(t.lang)}">
${jeziki.map((j) => `<link rel="alternate" hreflang="${j.lang}" href="https://${dom}/${pathFor(j.lang)}">`).join('\n')}
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(P.title)} – ${esc(P.kicker)}">
<meta property="og:description" content="${esc(P.lead)}">
<meta property="og:image" content="https://${dom}/img/projekti/nova-paleta.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}favicon.ico" sizes="48x48">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#0B0C0F">
<link rel="preload" href="${base}assets/fonts/space-grotesk-500-700-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/style.css?v=${VER}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.skipMain)}</a>
<div class="frame">
<header class="chrome simple">
  <div class="navbar">
    <a class="logo" href="${home}" aria-label="Naibaf Web Studio"><img src="${base}img/logo-temna.svg" alt="Naibaf Web Studio" width="120" height="42"></a>
    <nav class="lang" aria-label="Jezik / Language / Sprache">${jeziki.map((j) => `<a href="${base}${pathFor(j.lang)}" hreflang="${j.lang}" lang="${j.lang}"${j.lang === t.lang ? ' aria-current="page"' : ''}>${j.lang.toUpperCase()}</a>`).join('')}</nav>
    <a class="btn b1" href="${home}#${t.ids.contact}">${esc(t.nav.cta)}</a>
  </div>
</header>
<main id="main">

<section class="band cs-hero">
  <div class="wrap">
    <a class="cs-back" href="${home}#${t.ids.work}">← ${esc(P.back)}</a>
    <p class="cs-kick rv">${esc(P.kicker)}</p>
    <h1 class="rv" style="--d:60">${esc(P.title)}</h1>
    <p class="lead rv" style="--d:120">${esc(P.lead)}</p>
    <dl class="cs-meta rv" style="--d:180">${P.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v === '{vrednost}' ? t.pricing.cur(N.cene.predstavitvena + N.kalkulator.dodatki.rezervacije + N.kalkulator.dodatki.animacije) : v)}</dd></div>`).join('')}</dl>
    <a class="btn b1 rv" style="--d:240" href="${live}" target="_blank" rel="noopener">${esc(P.visit)}${ext}</a>
    ${P.note ? `<p class="cs-note rv" style="--d:260">${esc(P.note)}</p>` : ''}
  </div>
</section>

<section class="band cs-devs" aria-label="${esc(P.title)}">
  <div class="wrap cs-dev">
    <figure class="cs-desk rv">
      ${bar(live)}
      <div class="cs-scroll" tabindex="0" aria-label="${esc(P.scrollHint)}"><img src="${base}img/nova-dolga.jpg" alt="${esc(P.title)} – ${esc(P.kicker)}" width="1280" height="4200" decoding="async"></div>
      <figcaption>↕ ${esc(P.scrollHint)}</figcaption>
    </figure>
    <figure class="cs-ph rv" style="--d:150">
      <div class="cs-scroll" tabindex="0" aria-label="${esc(P.phoneCap)}"><img src="${base}img/nova-telefon.jpg" alt="${esc(P.title)} – ${esc(P.phoneCap)}" width="750" height="3900" loading="lazy" decoding="async"></div>
      <figcaption>${esc(P.phoneCap)}</figcaption>
    </figure>
  </div>
</section>

<section class="band cs-two">
  <div class="wrap cs-split">
    <h2 class="rv">${esc(P.challengeH)}</h2>
    <p class="rv" style="--d:100">${esc(P.challenge)}</p>
  </div>
  <div class="wrap cs-split cs-colors">
    <div class="rv"><h2>${esc(P.colorsH)}</h2><p>${esc(P.colorsP)}</p></div>
    <div class="cs-sw rv" style="--d:100">${C.barve.map(([hex, k]) => `<button type="button" class="sw" style="--c:${hex}" data-hex="${hex}" title="${esc(P.copy)}"><i></i><b>${esc(P.colorNames[k])}</b><code>${hex}</code></button>`).join('')}</div>
  </div>
</section>

<section class="band cs-sol">
  <div class="wrap">
    <h2 class="rv cs-solh">${esc(P.solutionH)}</h2>
    ${P.blocks.map(([img, h, p], i) => `<article class="cs-block">
      <div class="cs-txt rv"><span class="cs-n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>
      <div class="cs-shot rv" style="--d:120">${bar(live + '/#' + img)}<img src="${base}${C.slike[img][0]}" alt="${esc(h)}" loading="lazy" decoding="async" width="1280" height="${C.slike[img][1]}"></div>
    </article>`).join('\n    ')}
  </div>
</section>

<section class="band cs-more">
  <div class="wrap cs-split">
    <div class="rv"><h2>${esc(P.moreH)}</h2><ul class="feat">${P.more.map((x) => `<li>${I.check}${esc(x)}</li>`).join('')}</ul></div>
    ${q}
  </div>
</section>

<section class="band cs-end">
  <div class="fcta rv" style="grid-template-columns:minmax(0,1fr) auto">
    <div><h2>${esc(t.footer.h)}</h2><p>${esc(t.footer.p)}</p></div>
    <a class="btn b1" href="${home}#${t.ids.contact}">${esc(t.footer.cta)}${I.arrow}</a>
  </div>
</section>

</main>
<footer><div class="frow"><img src="${base}img/logo-temna.svg" alt="Naibaf Web Studio" width="120" height="42"><span>© 2026 Naibaf Web Studio</span></div></footer>
</div>
<script>
(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  document.querySelectorAll('.sw').forEach(function(b){b.addEventListener('click',function(){
    var h=b.dataset.hex,c=b.querySelector('code');
    (navigator.clipboard?navigator.clipboard.writeText(h):Promise.reject()).then(function(){c.textContent=${JSON.stringify(P.copied)};b.classList.add('ok');setTimeout(function(){c.textContent=h;b.classList.remove('ok')},1400)},function(){});
  })});
  document.querySelectorAll('a[hreflang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('naibaf-lang',a.hreflang)}catch(e){}})});
})();
</script>
</body>
</html>
`;
};
