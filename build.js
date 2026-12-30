// Zgradi index.html (SL), en/index.html in de/index.html iz src/besedila.js.
// Zaženi:  node build.js
const fs = require('fs');
const path = require('path');
delete require.cache[require.resolve('./src/besedila.js')];
const { NASTAVITVE: N, jeziki } = require('./src/besedila.js');
delete require.cache[require.resolve('./src/zasebnost.js')];
const PRIV = require('./src/zasebnost.js');
for (const m of ['./src/projekt-nova.js', './src/stran-projekt.js']) delete require.cache[require.resolve(m)];
const CASE = require('./src/projekt-nova.js');
const casePage = require('./src/stran-projekt.js');
delete require.cache[require.resolve('./src/vodniki.js')];
const VOD = require('./src/vodniki.js');

const ROOT = __dirname;
// Jezik na korenu domene (glavni trg: tujina, angleščina). Ostali jeziki so v /sl/ in /de/.
const ROOT_LANG = 'sl';
const lp = (l) => (l === ROOT_LANG ? '' : l + '/');
const VER = Date.now().toString(36);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const MSX = {
  sl: { rev: 'Prijazni ljudje in odlična izkušnja. Zagotovo se vrnemo!', by: 'Maja K.', rate: '4,9 · 128 mnenj', where: 'Kje nas najdete', addr: 'Glavni trg 3, center mesta', dir: 'Navodila za pot', foot: '© 2026 · Vse pravice pridržane', by2: 'Izdelava: Naibaf Web Studio' },
  en: { rev: 'Lovely people and a great experience. We will definitely be back!', by: 'Maya K.', rate: '4.9 · 128 reviews', where: 'Find us', addr: 'Main Square 3, town centre', dir: 'Get directions', foot: '© 2026 · All rights reserved', by2: 'Website by Naibaf Web Studio' },
  de: { rev: 'Herzliche Menschen und ein tolles Erlebnis. Wir kommen bestimmt wieder!', by: 'Maja K.', rate: '4,9 · 128 Bewertungen', where: 'So finden Sie uns', addr: 'Hauptplatz 3, Stadtzentrum', dir: 'Route planen', foot: '© 2026 · Alle Rechte vorbehalten', by2: 'Website: Naibaf Web Studio' },
};
const I = {
  arrow: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg>',
  check: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>',
  lock: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a3.5 3.5 0 00-3.5 3.5V7H4a1.5 1.5 0 00-1.5 1.5v5A1.5 1.5 0 004 15h8a1.5 1.5 0 001.5-1.5v-5A1.5 1.5 0 0012 7h-.5V4.5A3.5 3.5 0 008 1zm2 6H6V4.5a2 2 0 114 0V7z"/></svg>',
  desk: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3.5" width="16" height="10.5" rx="1.5"/><path d="M7 17h6M10 14v3"/></svg>',
  phone: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5.5" y="2" width="9" height="16" rx="2"/><path d="M9 15.5h2"/></svg>',
  back: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5l-5 5 5 5"/></svg>',
  fwd: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5l5 5-5 5"/></svg>',
  reload: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 9.5A5.5 5.5 0 105 13.5M15.5 4.5v5h-5"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5v-9zM3 7.5L12 12l9-4.5M12 12v9"/></svg>'
};
// 3×3 piksli za ikone storitev (1 = bel piksel)
const ICONS = ['101111101', '010111010', '111010010', '001011111'];
// teme za »Oblikuj sam«: [ozadje, poudarek] (cele teme so v src/app.js)
const THEMES = [['#F5EEE4', '#3E6B48'], ['#14110F', '#C8A96A'], ['#EAF3F8', '#1C7FB8'], ['#FFF0F3', '#D6336C']];
const LAYS = [
  '<svg viewBox="0 0 20 16" fill="currentColor"><rect x="1" y="3" width="8" height="2" rx="1"/><rect x="1" y="7" width="6" height="2" rx="1"/><rect x="1" y="11" width="4" height="2" rx="1"/><rect x="11" y="2" width="8" height="12" rx="2" opacity=".55"/></svg>',
  '<svg viewBox="0 0 20 16" fill="currentColor"><rect x="1" y="2" width="8" height="12" rx="2" opacity=".55"/><rect x="11" y="3" width="8" height="2" rx="1"/><rect x="11" y="7" width="6" height="2" rx="1"/><rect x="11" y="11" width="4" height="2" rx="1"/></svg>',
  '<svg viewBox="0 0 20 16" fill="currentColor"><rect x="4" y="1" width="12" height="6" rx="2" opacity=".55"/><rect x="4" y="9" width="12" height="2" rx="1"/><rect x="6" y="13" width="8" height="2" rx="1"/></svg>'
];
const FONTS = ['"Space Grotesk",Arial,sans-serif', 'Georgia,"Times New Roman",serif', '"JetBrains Mono",monospace'];
const ico = (p) => `<div class="ico" aria-hidden="true">${[...p].map((c) => `<i${c === '1' ? ' class="o"' : ''}></i>`).join('')}</div>`;

function page(t) {
  const base = t.lang === ROOT_LANG ? '' : '../';
  const id = t.ids;
  const href = Object.fromEntries(jeziki.map((j) => [j.lang, (base + lp(j.lang)) || './']));
  const priceTxt = (key) => `<small>${t.pricing.from}</small>${t.pricing.cur(N.cene[key])}`;
  const social = Object.entries(N.omrezja).filter(([, u]) => u);
  const dom = N.domena;
  const absUrl = (l) => `https://${dom}/${lp(l)}`;
  const app = {
    email: N.email, domain: dom, lang: t.lang, demo: t.build.demo,
    langPath: lp(t.lang),
    mine: t.mine,
    next: { sl: 'Naprej', en: 'Next', de: 'Weiter' }[t.lang],
    js: t.contact.js, plans: t.contact.plans, needs: t.contact.needs,
    calc: t.calc, calcCfg: N.kalkulator, cene: N.cene, planNames: t.pricing.plans.map((p) => p[0]), planKeys: t.pricing.plans.map((p) => p[2]),
    extras: t.pricing.extras.map((e) => [e[0], e[3]]), from: t.pricing.from
  };
  const sections = [['services', t.nav.services], ['work', t.nav.work], ['process', t.nav.process], ['pricing', t.nav.pricing], ['faq', t.nav.faq], ['about', t.nav.about]];

  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="claude:search" content="Predstavitvena stran studia za izdelavo spletnih strani, zasnovana kot okno brskalnika. V glavi se v manjšem oknu sama sestavi primer spletne strani, sledijo storitve, projekt s premikajočim posnetkom, postopek, cenik, pogosta vprašanja in kontaktni obrazec. Temna, premium, modri poudarki, v slovenščini, angleščini in nemščini. Agencija, portfolio, landing page.">
<meta name="description" content="${esc(t.desc)}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:image" content="${absUrl(ROOT_LANG)}img/og.png">
<meta property="og:url" content="${absUrl(t.lang)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:type" content="website">
<link rel="canonical" href="${absUrl(t.lang)}">
${jeziki.map((j) => `<link rel="alternate" hreflang="${j.lang}" href="${absUrl(j.lang)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${absUrl('en')}">
<link rel="icon" href="${base}favicon.ico" sizes="48x48">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<link rel="manifest" href="${base}site.webmanifest">
<meta name="theme-color" content="#0B0C0F">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="${base}assets/fonts/inter-400-600-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/space-grotesk-500-700-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/style.css?v=${VER}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': 'https://' + dom + '/#studio', name: 'Naibaf Web Studio', alternateName: 'Naibaf', url: absUrl(t.lang), slogan: t.desc.split('.')[0], knowsAbout: ['izdelava spletnih strani', 'spletno oblikovanje', 'SEO', 'web design', 'website development', 'small business websites', 'websites for tradespeople', 'Webdesign', 'Webseiten für kleine Unternehmen'], serviceType: 'Izdelava spletnih strani', workExample: { '@type': 'WebSite', name: 'Frizerski studio Nova', url: 'https://frizerskistudionova.si/' }, logo: 'https://' + dom + '/android-chrome-512x512.png', image: 'https://' + dom + '/img/og.png', description: t.desc, founder: { '@type': 'Person', '@id': 'https://' + dom + '/#fabian', name: 'Fabian Pšajd', jobTitle: 'Spletni razvijalec', url: 'https://' + dom + '/', worksFor: { '@id': 'https://' + dom + '/#studio' } }, knowsLanguage: ['sl', 'en', 'de'], areaServed: 'Worldwide', priceRange: t.pricing.cur(N.cene.vizitka) + ' – ' + t.pricing.cur(N.cene.meri) + '+', hasOfferCatalog: { '@type': 'OfferCatalog', name: t.pricing.h, itemListElement: t.pricing.plans.map(([h, d, key]) => ({ '@type': 'Offer', name: h, description: d, priceCurrency: 'EUR', price: N.cene[key], priceSpecification: { '@type': 'PriceSpecification', minPrice: N.cene[key], priceCurrency: 'EUR' } })) }, ...(N.email ? { email: N.email } : {}) }).replace(/</g, '\\u003c')}</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': 'https://' + dom + '/#web', name: 'Naibaf Web Studio', url: 'https://' + dom + '/', inLanguage: ['sl', 'en', 'de'], publisher: { '@id': 'https://' + dom + '/#studio' } }).replace(/</g, '\\u003c')}</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }).replace(/</g, '\\u003c')}</script>
<script>
${t.lang === ROOT_LANG ? `(function(){try{if(localStorage.getItem('naibaf-lang')||/bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit/i.test(navigator.userAgent))return;var z=(Intl.DateTimeFormat().resolvedOptions().timeZone)||'';var L=!z||z==='Europe/Ljubljana'?'':/^Europe\\/(Berlin|Busingen|Vienna|Zurich|Vaduz)$/.test(z)?'de/':'en/';if(L)location.replace(L)}catch(e){}})();` : ''}
(function(){var d=document.documentElement;d.classList.add('js');})();
</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.skipMain)}</a>
<div class="frame">
<header class="chrome">
  <div class="navbar">
    <a class="logo" href="#vrh" aria-label="Naibaf Web Studio"><img src="${base}img/logo-temna.svg" alt="Naibaf Web Studio" width="120" height="42"></a>
    <nav class="tabbar" id="tabbar" aria-label="${esc(t.lang === 'de' ? 'Navigation' : t.lang === 'en' ? 'Navigation' : 'Navigacija')}">
      ${sections.filter(([k]) => ['services', 'work', 'pricing', 'about'].includes(k)).map(([k, n]) => `<a class="tab" href="#${id[k]}" data-s="${id[k]}">${esc(n)}</a>`).join('')}
    </nav>
    <nav class="lang" aria-label="Jezik / Language / Sprache">
      ${jeziki.map((j) => `<a href="${href[j.lang]}" hreflang="${j.lang}" lang="${j.lang}"${j.lang === t.lang ? ' aria-current="page"' : ''}>${j.lang.toUpperCase()}</a>`).join('')}
    </nav>
    <a class="btn b1" href="#${id.contact}">${esc(t.nav.cta)}</a>
    <button type="button" class="mnu" id="mnu" aria-expanded="false" aria-controls="tabbar" aria-label="${t.lang === 'de' ? 'Menü' : t.lang === 'en' ? 'Menu' : 'Meni'}"><i></i><i></i><i></i></button>
  </div>
  <div class="prog" id="prog"></div>
</header>

<main id="main">
<section class="band hero" id="vrh" data-slug="">
  <canvas id="pix" aria-hidden="true"></canvas>
  <div class="wrap hgrid">
    <div>
      <h1 class="rv" style="--d:80">${t.hero.h1}</h1>
      <p class="lead rv" style="--d:160">${esc(t.hero.lead)}</p>
      <div class="cta rv" style="--d:240">
        <a class="btn b1" href="#${id.contact}">${esc(t.hero.cta1)}${I.arrow}</a>
        <a class="btn b2" href="#${id.pricing}">${esc(t.hero.cta2)}</a>
      </div>
    </div>

    <div class="build rv" style="--d:200">
      <div class="tune" role="group" aria-label="${esc(t.build.tune.label)}">
        <span class="tl">${esc(t.build.tune.label)}</span>
        <div class="tg" role="group" aria-label="${esc(t.build.tune.colors)}">${t.build.tune.themes.map((n, i) => `<button type="button" class="sw" data-t="${i}" aria-pressed="${i === 0}" aria-label="${esc(n)}" title="${esc(n)}" style="--c1:${THEMES[i][0]};--c2:${THEMES[i][1]}"></button>`).join('')}</div>
        <div class="tg" role="group" aria-label="${esc(t.build.tune.font)}">${t.build.tune.fonts.map((n, i) => `<button type="button" class="ft" data-f="${i}" aria-pressed="${i === 0}" aria-label="${esc(n)}" title="${esc(n)}" style="font-family:${FONTS[i]}">Aa</button>`).join('')}</div>
        <div class="tg" role="group" aria-label="${esc(t.build.tune.shape)}">${t.build.tune.shapes.map((n, i) => `<button type="button" class="sh" data-s="${i}" aria-pressed="${i === 0}" aria-label="${esc(n)}" title="${esc(n)}">${LAYS[i]}</button>`).join('')}</div>
      </div>
      <div class="mw">
      <div class="mini" id="mini" data-anim>
        <div class="mbar">
          <div class="dots" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="murl" id="murl">localhost:5500</div>
          <div class="dev" role="group" aria-label="${esc(t.build.desk)} / ${esc(t.build.phone)}">
            <button type="button" data-dev="desk" aria-pressed="true" aria-label="${esc(t.build.desk)}" title="${esc(t.build.desk)}">${I.desk}</button>
            <button type="button" data-dev="phone" aria-pressed="false" aria-label="${esc(t.build.phone)}" title="${esc(t.build.phone)}">${I.phone}</button>
          </div>
        </div>
        <div class="stage" aria-hidden="true">
          <div class="ms" data-lenis-prevent>
            <div class="mtop">
            <div class="mnav"><b class="sk" style="--i:0"><i></i>${esc(t.build.name)}</b><span class="sk" style="--i:1">${t.build.site.nav.split(' · ').map((x, i) => `<u data-go="${i}">${esc(x)}</u>`).join(' · ')}</span><em class="mnb sk" style="--i:1">${esc(t.build.site.btn)}</em></div>
            <div class="mhero">
              <div class="mtx">
                <small class="mey sk" style="--i:2">${esc(t.build.site.ey)}</small>
                <h4 class="sk" style="--i:2">${esc(t.build.site.h)}</h4>
                <p class="sk" style="--i:3">${esc(t.build.site.p)}</p>
                <span class="mbtns"><span class="mbtn sk" style="--i:4" id="mbtn">${esc(t.build.site.btn)}</span><span class="mbtn2 sk" style="--i:5">${esc(t.build.site.more)}</span></span>
              </div>
              <div class="mimg mphoto sk" style="--i:3">
                <img class="mph" src="${base}img/demo/cafe.jpg" alt="" width="640" height="480" decoding="async">
                <span class="mglow" aria-hidden="true"></span><span class="mchip" id="mchip"><i></i><span>${esc(t.build.site.chip)}</span></span>
                <svg viewBox="0 0 120 100" fill="none"><g class="steam" stroke="#8A6A50" stroke-width="3" stroke-linecap="round"><path d="M45 30c-6-8 6-12 0-22"/><path d="M60 30c-6-8 6-12 0-22"/><path d="M75 30c-6-8 6-12 0-22"/></g><path d="M28 40h64v22a26 26 0 01-26 26h-12a26 26 0 01-26-26V40z" fill="#fff"/><path d="M92 46h6a10 10 0 010 20h-7" stroke="#fff" stroke-width="6"/><ellipse cx="60" cy="40" rx="32" ry="6" fill="#6B4A33"/><ellipse cx="60" cy="92" rx="44" ry="5" fill="#CDB89E"/></svg>
              </div>
            </div>
            <div class="mcards">${t.build.site.cards.map(([a, b], i) => `<div class="sk" style="--i:${5 + i}">${esc(a)}<small>${esc(b)}</small></div>`).join('')}</div>
            </div>
            ${(() => { const X = MSX[t.lang]; return `<div class="mrev sk" style="--i:8"><span class="mstars">★★★★★</span><q>${esc(X.rev)}</q><small>${esc(X.by)} · ${esc(X.rate)}</small></div>
            <div class="mloc sk" style="--i:9"><div class="mmap"><i></i></div><div><b>${esc(X.where)}</b><small>${esc(X.addr)}</small><span class="mbtn">${esc(X.dir)}</span></div></div>
            <div class="mfoot sk" style="--i:10"><span>${esc(X.foot)}</span><span>${esc(X.by2)}</span></div>`; })()}
          </div>
          <svg class="cursor" id="cur" viewBox="0 0 24 24"><path d="M4 2l15 9.5-6.6 1.4L16 20l-3 1.4-3.6-7.3L4 18.5z" fill="#fff" stroke="#0B0C0F" stroke-width="1.4" stroke-linejoin="round"/></svg>
          <div class="toast"><i>${I.check}</i><span>${esc(t.build.toast)} · ${esc(t.build.demo)}</span></div>
        </div>
      </div>
      <div class="log">
        <div class="lh"><span>${esc(t.build.log)}</span><em id="ltime">0.0 s</em></div>
        <ol id="log">${t.build.steps.map((s) => `<li><i>${I.check}</i>${esc(s)}</li>`).join('')}</ol>
      </div>
      </div>
      <div class="mine" id="mine">
        <div class="mine-row"><p class="note" id="mnote">${esc(t.build.note)}</p><button type="button" class="mine-open" id="mineOpen"><i aria-hidden="true">✦</i>${esc(t.mine.open)}</button></div>
        <form class="mine-f" id="mineF" hidden autocomplete="off" novalidate>
          <label class="mvh" for="mineName">${esc(t.mine.ph)}</label><input id="mineName" name="podjetje" autocomplete="off" maxlength="40" placeholder="${esc(t.mine.ph)}">
          <label class="mvh" for="mineKind">${esc(t.mine.kindLabel)}</label><select id="mineKind">${t.mine.kinds.map(([k, n]) => `<option value="${k}">${esc(n)}</option>`).join('')}</select>
          <button class="btn b1" type="submit">${esc(t.mine.go)}${I.arrow}</button>
        </form>
        <p class="mine-cta" id="mineCta" hidden><span>${esc(t.mine.after)}</span><a href="#${id.contact}" id="mineGo">${esc(t.mine.cta)}${I.arrow}</a></p>
      </div>
    </div>
  </div>
</section>

<div class="marq" aria-hidden="true" data-anim>
  <div class="track">${[...t.marquee, ...t.marquee].map((m, i) => i % t.marquee.length === 0 ? `<a class="mlk" href="${CASE[t.lang].slug}/" tabindex="-1"><span>${esc(m)}<i>↗</i></span></a>` : `<span>${esc(m)}</span>`).join('')}</div>
</div>

<section class="peek" aria-label="${esc(t.peek.label)}">
  <div class="wrap pk2">
    <a class="pk-show rv" href="${CASE[t.lang].slug}/" data-vt>
      <span class="mbar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="murl">https://frizerskistudionova.si</span><span class="pk-live"><i></i>${esc(t.work.live)}</span></span>
      <span class="pk-vp"><img src="${base}img/nova-dolga.jpg" alt="${esc(t.work.title)}" loading="lazy" decoding="async" width="1280" height="4200"></span>
      <span class="pk-cap">
        <small>${esc(t.peek.work)}</small>
        <b>${esc(t.work.title)}</b>
        ${N.mnenje && N.mnenje.odobreno ? `<em>»${esc(N.mnenje.besedilo[t.lang].split(/(?<=[.:])\s/)[0].replace(/[:.]$/, ''))} …« <span>– ${esc(N.mnenje.ime)}</span></em>` : ''}
      </span>
    </a>
    <div class="pk-side">
      <a class="pk-row rv" style="--d:120" href="#${id.pricing}">
        <small>${esc(t.nav.pricing)}</small>
        <b class="pk-big">${esc(t.pricing.from)} ${esc(t.pricing.cur(N.cene.vizitka))}</b>
        <span class="pk-p">${esc(t.peek.price)}</span>
        <span class="pk-link">${esc(t.hero.cta2)}${I.arrow}</span>
      </a>
      <a class="pk-row rv" style="--d:220" href="#${id.contact}">
        <small>${esc(t.tabs.contact)}</small>
        <b>${esc(t.contact.h)}</b>
        <span class="pk-p">${esc(t.peek.contact)}</span>
        <span class="pk-link">${esc(t.hero.cta1)}${I.arrow}</span>
      </a>
    </div>
  </div>
</section>

<section class="band" id="${id.services}" data-slug="${id.services}">
  <div class="wrap">
    <div class="head"><h2 class="rv">${esc(t.services.h)}</h2><p class="rv" style="--d:100">${esc(t.services.p)}</p></div>
    <div class="grid4">
      ${t.services.items.map(([h, p, li], i) => `<article class="card rv" style="--d:${i * 90}">${ico(ICONS[i])}<h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="band" id="${id.work}" data-slug="${id.work}" style="background:#0A0B0E;border-block:1px solid var(--line)">
  <div class="wrap">
    <div class="head"><h2 class="rv">${esc(t.work.h)}</h2><p class="rv" style="--d:100">${esc(t.work.p)}${t.work.hint ? ` <span class="hov">${esc(t.work.hint)}</span>` : ""}</p></div>
    <div class="proj">
      <div class="show rv" id="show" data-anim>
        <div class="tilt" id="tilt">
          <div class="live"><i></i>${esc(t.work.live)}</div>
          <div class="desk">
            <div class="mbar"><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div><div class="murl">https://frizerskistudionova.si</div></div>
            <div class="vp"><img src="${base}img/nova-dolga.jpg" alt="${esc(t.work.title)} – ${esc(t.work.tags[0])}" loading="lazy" decoding="async" width="1280" height="4200"></div>
          </div>
          <div class="ph"><div class="vp"><img src="${base}img/nova-telefon.jpg" alt="" loading="lazy" decoding="async" width="750" height="3900"></div></div>
        </div>
      </div>
      <div class="rv" style="--d:120">
        <h3 style="font-size:clamp(26px,3vw,34px)">${esc(t.work.title)}</h3>
        <div class="tags">${t.work.tags.map((x) => `<span>${esc(x)}</span>`).join('')}</div>
        <p>${esc(t.work.text)}</p>
        <ul class="feat">${t.work.feats.map((x) => `<li>${I.check}${esc(x)}</li>`).join('')}</ul>
        ${t.work.val ? `<p class="val"><span>${esc(t.work.val)}</span><b>${esc(t.pricing.cur(N.cene.vizitka + N.kalkulator.dodatki.galerija))}</b><small>${esc(t.work.valNote)}</small></p>` : ''}
        ${N.mnenje && N.mnenje.odobreno ? `<figure class="quote"><blockquote>»${esc(N.mnenje.besedilo[t.lang])}«</blockquote><figcaption><span class="av" aria-hidden="true">${esc(N.mnenje.ime[0])}</span><span><b>${esc(N.mnenje.ime)}</b><small>${esc(N.mnenje.vloga[t.lang])}</small></span></figcaption></figure>` : ''}
        <div class="pbtns"><a class="btn b1" href="${CASE[t.lang].slug}/" data-vt>${esc(CASE[t.lang].link)}${I.arrow}</a><a class="btn b2" href="https://frizerskistudionova.si" target="_blank" rel="noopener">${esc(t.work.link)}</a></div>
      </div>
    </div>
    <div class="exa rv">
      <a class="exa-win" href="${base}examples/linden-cafe/" aria-label="${esc(t.work.ex.link)}">
        <span class="mbar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="murl">linden-cafe.com</span></span>
        <span class="exa-vp"><img src="${base}img/linden-dolga.jpg" alt="${esc(t.work.ex.title)}" loading="lazy" decoding="async" width="1280" height="4300"></span>
      </a>
      <div class="exa-tx">
        <span class="nxt-b exa-b"><i></i>${esc(t.work.ex.badge)}</span>
        <small>${esc(t.work.ex.small)}</small>
        <h3>${esc(t.work.ex.title)}</h3>
        <div class="tags">${t.work.ex.tags.map((x) => `<span>${esc(x)}</span>`).join('')}</div>
        <p>${esc(t.work.ex.text)}</p>
        <a class="btn b2" href="${base}examples/linden-cafe/">${esc(t.work.ex.link)}${I.arrow}</a>
      </div>
    </div>
    <div class="nxt rv">
      <div class="nxt-win" aria-hidden="true">
        <div class="mbar"><div class="dots"><i></i><i></i><i></i></div><div class="murl">https://<span class="nxt-c"></span></div></div>
        <div class="nxt-body"><i class="k1"></i><i class="k2"></i><i class="k3"></i><span><i></i><i></i><i></i></span></div>
      </div>
      <div class="nxt-tx">
        <span class="nxt-b"><i></i>${esc(t.work.next.badge)}</span>
        <small>${esc(t.work.next.small)}</small>
        <h3>${esc(t.work.next.title)}</h3>
        <p>${esc(t.work.next.text)}</p>
        <a class="nxt-a" href="#${id.contact}">${esc(t.work.next.cta)}${I.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="band" id="${id.process}" data-slug="${id.process}">
  <div class="wrap">
    <div class="head"><h2 class="rv">${esc(t.process.h)}</h2></div>
    <div class="steps" id="steps">
      ${t.process.steps.map(([h, p], i) => `<div class="step rv" style="--d:${i * 100}"><div class="n">${i + 1}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="band" id="${id.pricing}" data-slug="${id.pricing}" style="background:#0A0B0E;border-block:1px solid var(--line)">
  <div class="wrap">
    <div class="head"><h2 class="rv">${esc(t.pricing.h)}</h2><p class="rv" style="--d:100">${esc(t.pricing.p)}</p></div>
    <div class="plans">
      ${t.pricing.plans.map(([h, d, key, li], i) => `<article class="plan rv${i === 1 ? ' top' : ''}"${i === 1 ? ' data-anim' : ''} style="--d:${i * 100}">${i === 1 ? `<span class="badge">${esc(t.pricing.top)}</span>` : ''}<h3>${esc(h)}</h3><p class="d">${esc(d)}</p><div class="price">${priceTxt(key)}</div><ul>${li.map((x) => `<li>${I.check}${esc(x)}</li>`).join('')}</ul><a class="btn ${i === 1 ? 'b1' : 'b2'}" href="#${id.contact}" data-plan="${i + 1}">${esc(t.pricing.choose)}</a></article>`).join('\n      ')}
    </div>
    <div class="guar rv">
      <div class="gh"><small>${esc(t.guar.label)}</small><h3>${esc(t.guar.h)}</h3></div>
      <ul>${t.guar.items.map(([h, p], i) => `<li><i aria-hidden="true">${["<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5\"/></svg>","<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>","<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6\"/></svg>","<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"M11 12l8-8M16 7l3 3M14 9l2 2\"/></svg>"][i]}</i><b>${esc(h)}</b></li>`).join('')}</ul>
    </div>
    <div class="extras">
      ${t.pricing.extras.map(([h, d, key, per]) => `<div class="extra rv"><div><h3>${esc(h)}</h3><p>${esc(d)}</p></div><b>${priceTxt(key)} <small>${esc(per)}</small></b></div>`).join('')}
    </div>
    <div class="calc rv" id="calc">
      <div class="cl">
        <h3 class="ch">${esc(t.calc.h)}</h3>
        <p class="cp">${esc(t.calc.p)}</p>
        <fieldset><legend>${esc(t.calc.type)}</legend>
          <div class="opts">${t.pricing.plans.map(([h, , key], i) => `<label class="opt"><input type="radio" name="ctype" value="${key}"${i === 1 ? ' checked' : ''}><span><b>${esc(h)}</b><small>${t.pricing.from} ${t.pricing.cur(N.cene[key])}</small></span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend>${esc(t.calc.pages)} <output id="cpo">5</output> <small id="cpi"></small></legend>
          <input type="range" id="cpages" min="1" max="${N.kalkulator.maxStrani}" value="5" aria-label="${esc(t.calc.pages)}">
        </fieldset>
        <fieldset><legend>${esc(t.calc.langs)}</legend>
          <div class="seg">${t.calc.langOpts.map((n, i) => `<label><input type="radio" name="clang" value="${i + 3}"${i === 0 ? ' checked' : ''}><span>${esc(n)}</span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend>${esc(t.calc.addons)}</legend>
          <div class="adds">${Object.keys(N.kalkulator.dodatki).map((k) => `<label class="add"><input type="checkbox" name="cadd" value="${k}"><span><i aria-hidden="true">${I.check}</i>${esc(t.calc.names[k])}<em data-k="${k}"></em></span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend>${esc(t.calc.after)}</legend>
          <div class="adds">
            <label class="add"><input type="checkbox" id="chost" checked><span><i aria-hidden="true">${I.check}</i>${esc(t.pricing.extras[0][0])}<em>${t.pricing.cur(N.cene.gostovanje)} ${esc(t.pricing.extras[0][3])}</em></span></label>
            <label class="add"><input type="checkbox" id="cmaint"><span><i aria-hidden="true">${I.check}</i>${esc(t.pricing.extras[1][0])}<em>${t.pricing.cur(N.cene.vzdrzevanje)} ${esc(t.pricing.extras[1][3])}</em></span></label>
          </div>
        </fieldset>
        <a class="cbar" href="#cres"><span>${esc(t.calc.result)}</span><b><small>${t.pricing.from}</small> <span id="cbarv">0</span></b></a>
      </div>
      <aside class="cr">
        <div class="crin" id="cres">
          <small>${esc(t.calc.result)}</small>
          <div class="total"><span class="from">${t.pricing.from}</span> <span id="ctotal">0</span></div>
          <ul id="cbreak"></ul>
          <div class="crun" id="crun"></div>
          <p class="ctime"><span>${esc(t.calc.time)}</span><b id="ctime"></b></p>
          <a class="btn b1" href="#${id.contact}" id="csend">${esc(t.calc.send)}${I.arrow}</a>
          <p class="cn">${esc(t.calc.note)}</p>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="band" id="${id.faq}" data-slug="${id.faq}">
  <div class="wrap faq">
    <div class="head"><h2 class="rv">${esc(t.faq.h)}</h2><p class="rv">${esc(t.faq.p)}</p></div>
    <div class="rv">
      ${t.faq.items.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="band" id="${id.about}" data-slug="${id.about}" style="background:#0A0B0E;border-block:1px solid var(--line)">
  <div class="wrap me">
    <div class="idc rv" id="idc">
      <canvas id="idcv" aria-hidden="true"></canvas>
      <small>WEB STUDIO</small>
      <div class="rev" id="rev" aria-label="naibaf = fabian">naibaf</div>
      <p><span class="hov">${esc(t.about.card)}</span>${t.about.cardTouch ? `<span class="tch">${esc(t.about.cardTouch)}</span>` : ""}</p>
    </div>
    <div>
      <h2 class="rv">${esc(t.about.h)}</h2>
      <p class="t rv" style="--d:100">${t.about.p1}</p>
      <p class="t rv" style="--d:180">${esc(t.about.p2)}</p>
    </div>
  </div>
</section>

<section class="band" id="${id.contact}" data-slug="${id.contact}">
  <div class="wrap contact">
    <div>
      <h2 class="rv">${esc(t.contact.h)}</h2>
      <p class="lead rv" style="--d:100">${esc(t.contact.lead)}</p>
      ${N.email ? `<a class="mail rv" href="mailto:${esc(N.email)}">${esc(N.email)}</a>` : ''}
    </div>
    <form id="f" class="rv" style="--d:120" novalidate>
      <div class="row">
        <label for="ime">${esc(t.contact.name)}<input id="ime" name="ime" autocomplete="name" placeholder="${esc(t.contact.namePh)}" required></label>
        <label for="podjetje">${esc(t.contact.company)}<input id="podjetje" name="podjetje" autocomplete="organization" placeholder="${esc(t.contact.companyPh)}"></label>
      </div>
      <div class="row">
        <label for="kaj">${esc(t.contact.need)}<select id="kaj" name="kaj">${t.contact.needs.map((n) => `<option>${esc(n)}</option>`).join('')}</select></label>
        <label for="paket">${esc(t.contact.plan)}<select id="paket" name="paket">${t.contact.plans.map((n) => `<option>${esc(n)}</option>`).join('')}</select></label>
      </div>
      <label for="sporocilo">${esc(t.contact.msg)}<textarea id="sporocilo" name="sporocilo" placeholder="${esc(t.contact.msgPh)}"></textarea></label>
      <div><button class="btn b1" type="submit">${esc(t.contact.send)}${I.arrow}</button></div>
      <p class="msg" id="msg" role="status"></p>
    </form>
  </div>
</section>
</main>

<footer>
  <div class="fcta rv">
    <video class="fico" src="${base}img/ikona-anim.mp4" muted playsinline loop preload="metadata" aria-hidden="true"></video>
    <div><h2>${esc(t.footer.h)}</h2><p>${esc(t.footer.p)}</p></div>
    <a class="btn b1" href="#${id.contact}">${esc(t.footer.cta)}${I.arrow}</a>
  </div>
  <div class="frow">
    <img src="${base}img/logo-temna.svg" alt="Naibaf Web Studio" width="97" height="34">
    <span>${esc(t.footer.tag)}</span>
    <nav aria-label="Footer">
      ${social.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}
      ${jeziki.filter((j) => j.lang !== t.lang).map((j) => `<a href="${href[j.lang]}" hreflang="${j.lang}">${j.lang.toUpperCase()}</a>`).join('')}
      <button type="button" class="devbtn" id="dev" aria-pressed="false" title="${esc(t.dev.title)}"><code>&lt;/&gt;</code><span>${esc(t.dev.btn)}</span></button>
      ${t.lang === 'en' ? `<a href="${VOD.index.slug}/">Guides</a>` : ''}
      <a href="${PRIV[t.lang].slug}/">${esc(PRIV[t.lang].link)}</a>
      <a href="#vrh">${esc(t.footer.top)} ↑</a>
    </nav>
    <span>© <span id="leto">2026</span> Naibaf Web Studio</span>
  </div>
</footer>
</div>

<div class="devbar" id="devbar" role="status"><code>&lt;/&gt;</code><span>${esc(t.dev.bar)}</span><button type="button" id="devx">${esc(t.dev.exit)} <kbd>Esc</kbd></button></div>
<div class="eggmsg" id="eggmsg" role="status"><span>${esc(t.dev.egg)}</span></div>
<script id="cfg" type="application/json">${JSON.stringify(app).replace(/</g, '\\u003c')}</script>
<script src="${base}assets/lenis.min.js" defer></script>
<script src="${base}assets/app.js?v=${VER}" defer></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(ROOT, 'assets'), { recursive: true });
const fontsCss = fs.readFileSync(path.join(ROOT, 'src/fonts/fonts.css'), 'utf8');
fs.writeFileSync(path.join(ROOT, 'assets/style.css'), fontsCss + fs.readFileSync(path.join(ROOT, 'src/style.css'), 'utf8'));
fs.writeFileSync(path.join(ROOT, 'assets/fonts.css'), fontsCss);
fs.mkdirSync(path.join(ROOT, 'assets/fonts'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'src/fonts'))) if (f.endsWith('.woff2')) fs.copyFileSync(path.join(ROOT, 'src/fonts', f), path.join(ROOT, 'assets/fonts', f));
fs.copyFileSync(path.join(ROOT, 'src/app.js'), path.join(ROOT, 'assets/app.js'));
fs.copyFileSync(path.join(ROOT, 'src/vendor/lenis.min.js'), path.join(ROOT, 'assets/lenis.min.js'));
fs.writeFileSync(path.join(ROOT, '404.html'), fs.readFileSync(path.join(ROOT, 'src/404.html'), 'utf8').split('{{VER}}').join(VER));
for (const t of jeziki) {
  const dir = t.lang === ROOT_LANG ? ROOT : path.join(ROOT, t.lang);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(t));
  console.log('✓', path.relative(ROOT, path.join(dir, 'index.html')));
}
/* ---------- študija primera ---------- */
for (const t of jeziki) {
  const dir = path.join(ROOT, t.lang === ROOT_LANG ? '' : t.lang, ...CASE[t.lang].slug.split('/'));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), casePage({ t, C: CASE, N, jeziki, I, esc, VER }));
  console.log('✓', path.relative(ROOT, path.join(dir, 'index.html')));
}

/* ---------- strani o zasebnosti ---------- */
function privacyPage(t) {
  const P = PRIV[t.lang];
  const base = t.lang === ROOT_LANG ? '../' : '../../';
  const home = base + (t.lang === ROOT_LANG ? '' : t.lang + '/');
  const dom = N.domena;
  const pathFor = (l) => (l === ROOT_LANG ? '' : l + '/') + PRIV[l].slug + '/';
  const mail = N.email ? `<a href="mailto:${esc(N.email)}">${esc(N.email)}</a>` : esc(P.noEmail);
  const fill = (s) => esc(s).replace('{host}', esc(N.gostovanje)).split('{email}').join(mail);
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(P.title)} – Naibaf Web Studio</title>
<meta name="description" content="${esc(P.desc || P.intro)}">
<link rel="canonical" href="https://${dom}/${pathFor(t.lang)}">
${jeziki.map((j) => `<link rel="alternate" hreflang="${j.lang}" href="https://${dom}/${pathFor(j.lang)}">`).join('\n')}
<link rel="icon" href="${base}favicon.ico" sizes="48x48">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<link rel="manifest" href="${base}site.webmanifest">
<meta name="theme-color" content="#0B0C0F">
<link rel="stylesheet" href="${base}assets/style.css?v=${VER}">
</head>
<body>
<div class="frame">
<header class="chrome simple">
  <div class="navbar">
    <a class="logo" href="${home}" aria-label="Naibaf Web Studio"><img src="${base}img/logo-temna.svg" alt="Naibaf Web Studio" width="120" height="42"></a>
    <nav class="lang" aria-label="Jezik / Language / Sprache">${jeziki.map((j) => `<a href="${base}${pathFor(j.lang)}" hreflang="${j.lang}" lang="${j.lang}"${j.lang === t.lang ? ' aria-current="page"' : ''}>${j.lang.toUpperCase()}</a>`).join('')}</nav>
    <a class="btn b1" href="${home}#${t.ids.contact}">${esc(t.nav.cta)}</a>
  </div>
</header>
<main class="band" id="main">
  <article class="wrap doc">
    <h1>${esc(P.title)}</h1>
    <p class="lead">${esc(P.intro)}</p>
    ${P.sections.map(([h, p]) => `<h2>${esc(h)}</h2>\n    <p>${fill(p)}</p>`).join('\n    ')}
    <p class="upd">${esc(P.updated)}</p>
    <a class="btn b2" href="${home}">← ${esc(P.back)}</a>
  </article>
</main>
<footer><div class="frow"><img src="${base}img/logo-temna.svg" alt="Naibaf Web Studio" width="120" height="42"><span>© 2026 Naibaf Web Studio</span></div></footer>
</div>
</body>
</html>
`;
}
for (const t of jeziki) {
  const dir = path.join(ROOT, t.lang === ROOT_LANG ? '' : t.lang, PRIV[t.lang].slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), privacyPage(t));
  console.log('✓', path.relative(ROOT, path.join(dir, 'index.html')));
}

/* ---------- vodniki (samo EN) ---------- */
{
  const t = jeziki.find((j) => j.lang === 'en'), dom = N.domena, cur = t.pricing.cur;
  const gUrl = (s) => 'https://' + dom + '/' + lp('en') + VOD.index.slug + '/' + (s ? s + '/' : '');
  const fillP = (s) => s.replace(/\{(\w+)\}/g, (m, k) => (N.cene[k] != null ? cur(N.cene[k]) : m));
  const ld = (o) => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';
  const shell = ({ base, title, desc, url, body, schema }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Naibaf Web Studio</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://${dom}/img/og.png">
<link rel="icon" href="${base}favicon.ico" sizes="48x48">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<link rel="manifest" href="${base}site.webmanifest">
<meta name="theme-color" content="#0B0C0F">
<link rel="stylesheet" href="${base}assets/style.css?v=${VER}">
${schema.map(ld).join('\n')}
</head>
<body>
<div class="frame">
<header class="chrome simple">
  <div class="navbar">
    <a class="logo" href="${base}en/" aria-label="Naibaf Web Studio"><img src="${base}img/logo-temna.svg" alt="Naibaf Web Studio" width="120" height="42"></a>
    <a class="btn b1" href="${base}en/#${t.ids.contact}">${esc(t.nav.cta)}</a>
  </div>
</header>
<main class="band" id="main">
${body}
</main>
<footer><div class="frow"><img src="${base}img/logo-temna.svg" alt="Naibaf Web Studio" width="120" height="42"><span>© 2026 Naibaf Web Studio</span></div></footer>
</div>
</body>
</html>
`;
  const author = { '@type': 'Person', '@id': 'https://' + dom + '/#fabian', name: 'Fabian Pšajd', url: 'https://' + dom + '/' + lp('en') };
  const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u })) });
  const card = (g, base) => `<li><a href="${base}${g.slug}/"><b>${esc(g.title)}</b><span>${esc(g.short)}</span></a></li>`;
  // seznam
  {
    const dir = path.join(ROOT, lp('en'), VOD.index.slug);
    fs.mkdirSync(dir, { recursive: true });
    const body = `  <article class="wrap doc guide">
    <h1>${esc(VOD.index.title)}</h1>
    <p class="lead">${esc(VOD.index.intro)}</p>
    <ul class="glist">${VOD.guides.map((g) => card(g, '')).join('')}</ul>
    <a class="btn b2" href="../">← Back to home</a>
  </article>`;
    fs.writeFileSync(path.join(dir, 'index.html'), shell({ base: '../../', title: VOD.index.title, desc: VOD.index.desc, url: gUrl(), body, schema: [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: VOD.index.title, url: gUrl(), inLanguage: 'en', hasPart: VOD.guides.map((g) => ({ '@type': 'Article', headline: g.title, url: gUrl(g.slug) })) },
      crumbs([['Home', 'https://' + dom + '/' + lp('en')], ['Guides', gUrl()]])] }));
    console.log('✓', path.relative(ROOT, path.join(dir, 'index.html')));
  }
  for (const g of VOD.guides) {
    const dir = path.join(ROOT, lp('en'), VOD.index.slug, g.slug);
    fs.mkdirSync(dir, { recursive: true });
    const others = VOD.guides.filter((o) => o !== g);
    const gd = g.date || VOD.date, d = new Date(gd).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const body = `  <article class="wrap doc guide">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Home</a> / <a href="../">Guides</a></nav>
    <h1>${esc(g.title)}</h1>
    <p class="byline">By <a href="../../#${t.ids.about}">Fabian Pšajd</a>, web developer · <time datetime="${gd}">${d}</time></p>
    <p class="lead">${esc(g.intro)}</p>
    ${g.sections.map(([h, html]) => `<h2>${esc(h)}</h2>\n${fillP(html)}`).join('\n    ')}
    ${g.faq.length ? `<h2>Questions people ask</h2>\n${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(fillP(a))}</p>`).join('\n')}` : ''}
    <div class="gcta"><p><b>Want a straight answer for your business?</b> Send a short message about what you do. You get a written quote with price and timeline, no obligation.</p><a class="btn b1" href="../../#${t.ids.contact}">Send an enquiry${I.arrow}</a></div>
    <h2>More guides</h2>
    <ul class="glist">${others.map((o) => card(o, '../')).join('')}</ul>
  </article>`;
    fs.writeFileSync(path.join(dir, 'index.html'), shell({ base: '../../../', title: g.title, desc: g.desc, url: gUrl(g.slug), body, schema: [
      { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.desc, url: gUrl(g.slug), mainEntityOfPage: gUrl(g.slug), inLanguage: 'en', datePublished: gd, dateModified: gd, image: 'https://' + dom + '/img/og.png', author, publisher: { '@type': 'Organization', '@id': 'https://' + dom + '/#studio', name: 'Naibaf Web Studio', logo: { '@type': 'ImageObject', url: 'https://' + dom + '/android-chrome-512x512.png' } } },
      ...(g.faq.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: fillP(a) } })) }] : []),
      crumbs([['Home', 'https://' + dom + '/' + lp('en')], ['Guides', gUrl()], [g.title, gUrl(g.slug)]])] }));
    console.log('✓', path.relative(ROOT, path.join(dir, 'index.html')));
  }
}
if (!N.email) console.log('! Opozorilo: v src/besedila.js ni e-poštnega naslova (obrazec in stran o zasebnosti ga potrebujeta).');
const AIBOTS = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'DuckAssistBot'];
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `# Iskalniki in AI asistenti so dobrodošli.\nUser-agent: *\nAllow: /\n\n${AIBOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: https://${N.domena}/sitemap.xml\n`);
{
  const danes = new Date().toLocaleDateString('sv-SE');
  const pre = (l) => `https://${N.domena}/${l === ROOT_LANG ? '' : l + '/'}`;
  const skup = [(l) => pre(l), (l) => pre(l) + CASE[l].slug + '/', (l) => pre(l) + PRIV[l].slug + '/'];
  const pri = ['1.0', '0.8', '0.2'];
  const urls = skup.flatMap((fn, k) => jeziki.map((j) => `  <url>\n    <loc>${fn(j.lang)}</loc>\n    <lastmod>${danes}</lastmod>\n    <priority>${pri[k]}</priority>\n${jeziki.map((o) => `    <xhtml:link rel="alternate" hreflang="${o.lang}" href="${fn(o.lang)}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${fn('en')}"/>\n  </url>`));
  const vod = [VOD.index.slug + '/', ...VOD.guides.map((g) => VOD.index.slug + '/' + g.slug + '/')].map((p) => `  <url>\n    <loc>${pre('en')}${p}</loc>\n    <lastmod>${danes}</lastmod>\n    <priority>0.7</priority>\n  </url>`);
  urls.push(...vod);
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
  if (N.indexnow) fs.writeFileSync(path.join(ROOT, N.indexnow + '.txt'), N.indexnow);
}
{
  const t = jeziki.find((j) => j.lang === 'en'), c = (n) => t.pricing.cur(n);
  const llms = [
    '# Naibaf Web Studio',
    '',
    '> ' + t.desc,
    '',
    'Naibaf Web Studio is run by Fabian Pšajd, a web developer based in Slovenia (EU). He works alone, so clients always talk to the person who builds their site. He works remotely with small businesses, tradespeople and freelancers worldwide, in English, German and Slovenian. Prices are in EUR. He does not build online shops.',
    '',
    '## Services',
    ...t.services.items.map(([h, p]) => '- ' + h + ': ' + p),
    '',
    '## Pricing (final prices for the client)',
    ...t.pricing.plans.map(([h, d, key, li]) => '- ' + h + ', from ' + c(N.cene[key]) + ': ' + d + ' Included: ' + li.join(', ') + '.'),
    '- Domain and hosting: from ' + c(N.cene.gostovanje) + ' per year',
    '- Maintenance: from ' + c(N.cene.vzdrzevanje) + ' per month',
    '- Payment: half before launch, half after the site goes live.',
    '',
    '## FAQ',
    ...t.faq.items.map(([q, a]) => '- ' + q + ' ' + a),
    '',
    '## Links',
    '- [Home (Slovenian)](https://' + N.domena + '/)',
    '- [Case study: Frizerski studio Nova hair salon](https://' + N.domena + '/en/work/nova/)',
    '- [English](https://' + N.domena + '/en/)',
    '- [Guides for small businesses](https://' + N.domena + '/en/' + VOD.index.slug + '/)',
    ...VOD.guides.map((g) => '- [' + g.title + '](https://' + N.domena + '/en/' + VOD.index.slug + '/' + g.slug + '/): ' + g.short),
    '- [Deutsch](https://' + N.domena + '/de/)',
    '- Contact: ' + N.email,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms);
}
console.log('✓ robots.txt, sitemap.xml, llms.txt, assets/');
