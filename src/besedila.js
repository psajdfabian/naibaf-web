// =====================================================================
//  NAIBAF WEB STUDIO – vse nastavitve in besedila na enem mestu
//  Po vsaki spremembi zaženi v mapi strani:   node build.js
// =====================================================================

const NASTAVITVE = {
  // E-poštni naslov za povpraševanja. Dokler je prazen, obrazec izpiše, da še ni povezan.
  email: 'fabian@naibafweb.com',
  // Domena, ki se prikazuje v naslovni vrstici okna (in za SEO, ko bo stran objavljena).
  domena: 'naibafweb.com',
  // Ponudnik gostovanja (navedeno na strani o zasebnosti).
  gostovanje: 'GitHub Pages (GitHub, Inc.)',
  // Povezave na družbena omrežja. Prazne se ne prikažejo.
  omrezja: { Instagram: '', Facebook: '', LinkedIn: '', TikTok: '' },
  // Mnenje stranke. Prikaže se ŠELE, ko Sandra besedilo potrdi in tukaj nastaviš odobreno: true.
  // Če ga Sandra popravi, vpiši njeno različico (in prevod v EN/DE).
  mnenje: {
    odobreno: true,
    ime: 'Sandra',
    vloga: { sl: 'Frizerski studio Nova, Ptuj', en: 'Frizerski studio Nova, Ptuj', de: 'Frizerski studio Nova, Ptuj' },
    besedilo: {
      sl: 'Fabian je točno razumel, kaj želim: elegantno stran, ki se ujema z mojo vizitko, in naročanje samo po telefonu ali SMS-u. Vse je uredil sam, od domene do objave, jaz sem morala povedati le, kaj mi je všeč.',
      en: 'Fabian understood exactly what I wanted: an elegant website that matches my business card, with bookings by phone or text only. He took care of everything, from the domain to the launch. All I had to do was say what I liked.',
      de: 'Fabian hat genau verstanden, was ich wollte: eine elegante Website passend zu meiner Visitenkarte und Terminbuchung nur per Telefon oder SMS. Er hat alles selbst erledigt, von der Domain bis zur Veröffentlichung. Ich musste nur sagen, was mir gefällt.'
    }
  },
  // Cene (številke), uporabljene v vseh jezikih.
  cene: { vizitka: 440, predstavitvena: 840, meri: 1540, gostovanje: 79, vzdrzevanje: 29 },
  // Kalkulator »Sestavi svojo stran«
  kalkulator: {
    dodatnaStran: 60,          // € za vsako podstran nad vključenimi
    dodatniJezik: 100,         // € za vsak dodatni jezik
    vkljuceneStrani: { vizitka: 1, predstavitvena: 5, meri: 8 },
    maxStrani: 15,
    dodatki: { rezervacije: 190, galerija: 70, novice: 150, animacije: 190, besedila: 90 },
    // dodatki, ki so v paketu že vključeni (brez doplačila)
    vkljuceno: { vizitka: [], predstavitvena: ['galerija'], meri: ['galerija', 'rezervacije', 'novice', 'animacije'] },
    vkljuceniJeziki: { vizitka: 3, predstavitvena: 3, meri: 3 },
    tedni: { vizitka: [1, 2], predstavitvena: [2, 4], meri: [4, 6] }
  }
};

const sl = {
  lang: 'sl', locale: 'sl_SI',
  title: 'Naibaf Web Studio – izdelava spletnih strani',
  desc: 'Izdelava spletnih strani za mala podjetja, obrtnike in samostojne podjetnike. Hitre, pregledne strani z domeno, gostovanjem in vzdrževanjem.',
  ids: { top: '', services: 'storitve', work: 'projekti', process: 'postopek', pricing: 'cenik', faq: 'vprasanja', about: 'o-meni', contact: 'kontakt' },
  nav: { services: 'Storitve', work: 'Projekti', process: 'Postopek', pricing: 'Cenik', faq: 'Vprašanja', about: 'O meni', cta: 'Povpraševanje' },
  skip: 'Preskoči', skipMain: 'Preskoči na vsebino',
  mine: {"open":"Poglejte svojo stran","ph":"Ime vašega podjetja","kindLabel":"Panoga","go":"Sestavi","kinds":[["salon","Frizer ali kozmetika"],["food","Restavracija ali kavarna"],["craft","Obrtnik ali servis"],["stay","Apartma ali turizem"],["other","Drugo"]],"note":"Skica za {name}. Prava stran bo narejena po meri.","after":"Vam je všeč?","cta":"Želim pravo stran","msg":"Pozdravljeni, zanima me spletna stran za {name} ({kind}).","fallback":"vase-podjetje","sites":{"salon":{"nav":"Storitve · Cenik · Naročilo","h":"Lasje, ki vam pristajajo","p":"Striženje, barvanje in nega. Naročite se v nekaj sekundah.","btn":"Naroči se","cards":[["Striženje","Ženske, moški, otroci"],["Barvanje","Prameni in odtenki"],["Nega","Za zdrave lase"]],"ey":"Frizerski salon","chip":"Prost termin · jutri 9:00","more":"Cenik"},"food":{"nav":"Meni · O nas · Rezervacije","h":"Okusi, zaradi katerih se vrnete","p":"Domače jedi iz lokalnih sestavin, vsak dan sveže.","btn":"Rezerviraj mizo","cards":[["Kosilo","Vsak dan od 11. ure"],["Jedilnik","Sezonske jedi"],["Dogodki","Praznovanja in pogostitve"]],"ey":"Restavracija · domača kuhinja","chip":"Danes odprto · 11–22","more":"Jedilnik"},"craft":{"nav":"Storitve · Reference · Kontakt","h":"Delo, opravljeno prvič prav","p":"Hiter odziv, jasna ponudba in zanesljiva izvedba.","btn":"Zahtevaj ponudbo","cards":[["Storitve","Montaža in popravila"],["Reference","Zaključeni projekti"],["Odziv","Hitro in zanesljivo"]],"ey":"Montaža · servis · popravila","chip":"Odziv še isti dan","more":"Reference"},"stay":{"nav":"Nastanitev · Okolica · Rezervacija","h":"Oddih, kot si ga zaslužite","p":"Udobna nastanitev v mirnem okolju, blizu vsega.","btn":"Preveri termine","cards":[["Sobe","Za 2–6 oseb"],["Okolica","Izleti in narava"],["Zajtrk","Na željo"]],"ey":"Apartmaji · narava","chip":"Prosto · 12.–15. julij","more":"Galerija"},"other":{"nav":"Storitve · O nas · Kontakt","h":"Vse, kar ponujamo, na enem mestu","p":"Pregledno, hitro in prilagojeno telefonom.","btn":"Pišite nam","cards":[["Storitve","Kaj ponujamo"],["O nas","Kdo smo"],["Kontakt","Kje smo"]],"ey":"Dobrodošli","chip":"Odprto danes","more":"O nas"}}},
  guar: {"label":"Brez tveganja","h":"Sodelovanje brez tveganja","items":[["Polovico plačate po objavi","Prvo polovico pred objavo, drugo šele, ko je stran objavljena."],["Stran vidite pred objavo","Na povezavi za predogled jo pregledate in poveste, kaj spremeniti."],["Cena je znana vnaprej","V pisni ponudbi so obseg, cena in rok. Brez presenečenj na računu."],["Vse je vaše","Domena je registrirana na vaše ime, stran in vsebina pa sta vaši."]]},
  // Kartice pod uvodom (samo namizje, kjer je vsak zavihek svoja stran)
  peek: { label: 'Na kratko', work: 'Zadnji projekt', price: 'Tri paketi in kalkulator, ki sproti izračuna ceno.', contact: 'V ponudbi dobite vse stroške črno na belem.' },
  tabs: { home: 'Domov', contact: 'Kontakt' },
  dev: { btn: 'Pod pokrovom', title: 'Poglejte, kako je stran zgrajena', bar: 'Način razvijalca: mreža 12 stolpcev, pisave, barve in mere. Premaknite miško čez elemente.', exit: 'Zapri',
    back: 'Prejšnji razdelek', fwd: 'Naslednji razdelek', reload: 'Znova naloži', full: 'Celozaslonski način', egg: 'Našli ste skrivnost: naibaf je fabian, zapisano nazaj.' },
  hero: {
    pill: 'Sprejemam nove projekte',
    h1: 'Izdelava spletnih strani, ki <i>pripeljejo stranke</i>',
    lead: 'Za mala podjetja, obrtnike in samostojne podjetnike. Pregledna, hitra stran, ki odlično deluje na telefonu. Domeno, gostovanje in poznejše spremembe uredim jaz, vi pa imate za vse eno osebo.',
    cta1: 'Pošljite povpraševanje', cta2: 'Poglejte cenik',
    chips: ['Od ideje do objave', 'Prilagojeno telefonom', 'SL · EN · DE']
  },
  build: {
    tune: { label: 'Oblikuj sam', colors: 'Barve', font: 'Pisava', shape: 'Postavitev', themes: ['Lipa', 'Noč', 'Morje', 'Malina'], fonts: ['Moderna', 'Klasična', 'Tehnična'], shapes: ['Slika desno', 'Slika levo', 'Na sredini'] },
    log: 'Izdelava v živo', steps: ['Postavitev', 'Oblikovanje', 'Prilagoditev telefonu', 'Objava'],
    toast: 'Objavljeno', demo: 'kavarna-lipa.si', name: 'Kavarna Lipa', desk: 'Namizje', phone: 'Telefon', note: 'Primer izdelave za izmišljeno kavarno.',
    site: { ey: "Specialty kava · center mesta", chip: "Sveže pečeno · od 7:00", more: "Meni", nav: 'Meni · O nas · Kontakt', h: 'Kava, ki si jo zapomnite', p: 'Sveže pražena, vsak dan od 7. ure.', btn: 'Rezerviraj mizo',
      cards: [['Espresso', 'Iz lokalne pražarne'], ['Zajtrk', 'Do 11. ure'], ['Sladice', 'Domače, vsak dan']] }
  },
  marquee: ['Frizerski saloni', 'Restavracije', 'Obrtniki', 'Apartmaji', 'Fotografi', 'Kozmetični saloni', 'Osebni trenerji', 'Avtoservisi'],
  services: {
    h: 'Stran, domena in skrb zanjo pri eni osebi',
    p: 'Izberete lahko samo izdelavo ali pa meni prepustite tudi domeno, gostovanje in skrb za stran. Natančen obseg in ceno zapišem v ponudbo, preden začnemo.',
    items: [
      ['Izdelava spletne strani', 'Brez kupljene predloge: barve, postavitev in besedila naredim za vašo dejavnost.', ['Oblikovanje po vaši podobi', 'Prilagojeno telefonom', 'Krogi popravkov vključeni']],
      ['Domena in gostovanje', 'Uredim domeno, gostovanje in varno povezavo, da vam ni treba.', ['Katerakoli prosta domena (.si, .com …)', 'Varna povezava HTTPS', 'Hitro nalaganje']],
      ['Vzdrževanje', 'Spremembe cen, fotografij, urnika ali novic, ko jih potrebujete.', ['Mesečno ali po potrebi', 'Hitri popravki', 'Varnostne kopije']],
      ['Najdljivost na Googlu', 'Osnovna optimizacija, da vas najdejo, ko iščejo vašo storitev v svojem kraju.', ['Osnovna SEO optimizacija', 'Naslovi in opisi strani', 'Povezava z Google profilom']]
    ]
  },
  work: {
    h: 'Projekti', p: 'Vsaka stran je narejena posebej za stranko, brez kupljenih predlog.', hint: 'Premaknite miško čez okno.',
    live: 'V živo', title: 'Frizerski studio Nova', tags: ['Frizerski salon', 'Ptuj', '2026'],
    text: 'Stran za frizerski salon v temnih in zlatih tonih, usklajena z njihovo vizitko.',
    feats: ['Naročanje z enim dotikom na klic ali SMS', 'Galerija frizur z ilustracijami po meri', 'Lastna domena z varno povezavo', 'Prilagojeno telefonom, s spodnjo vrstico za hitro naročanje'],
    link: 'Odprite frizerskistudionova.si', val: 'Vrednost po ceniku', valNote: 'Vizitka + galerija',
    ex: { badge: 'Primer', small: 'Konceptni projekt · izmišljeno podjetje', title: 'Linden Café', text: 'Celotna spletna stran za izmišljeno kavarno, ki pokaže, kaj dobite: meni z zavihki, rezervacijo mize v nekaj klikih in urnik, ki sam ve, ali je odprto.', tags: ['Kavarna', 'Rezervacije', 'Angleščina'], link: 'Odprite primer' },
    next: { badge: 'V izdelavi', small: 'Naslednji projekt', title: 'Nova stran že nastaja', text: 'Ta trenutek izdelujem stran za novo stranko. Ko bo objavljena, jo boste videli tukaj.', cta: 'Bi bili naslednji vi?' }
  },
  process: {
    h: 'Kako poteka sodelovanje', p: 'Štirje jasni koraki. Ves čas imate enega sogovornika in veste, kaj sledi.',
    steps: [
      ['Povpraševanje', 'Pošljete kratko sporočilo: s čim se ukvarjate in kaj naj stran doseže.'],
      ['Ponudba', 'Pripravim pisno ponudbo z obsegom, ceno, rokom in pogoji plačila.'],
      ['Izdelava', 'Oblikujem in izdelam stran. Pregledate jo na povezavi za predogled in poveste, kaj spremeniti.'],
      ['Objava', 'Stran objavim na vaši domeni in vam pokažem, kako naprej.']
    ],
    prep: '<b>Kaj pripravite vi?</b> Besedila o podjetju, cenik, fotografije in logotip, če ga imate. Če česa nimate, vam pomagam pri pripravi.'
  },
  pricing: {
    h: 'Cenik', p: 'Okvirne cene za lažjo odločitev. Točen znesek zapišem v ponudbo, ko vem, kaj potrebujete.',
    from: 'od', cur: (n) => `${n.toLocaleString('sl-SI', { useGrouping: 'always' })} €`, top: 'Priporočam', choose: 'Izberi paket',
    plans: [
      ['Vizitka', 'Ena pregledna stran z vsem bistvenim o vas.', 'vizitka', ['Ena stran z do 6 razdelki', 'Prilagojeno telefonom', 'Kontaktni obrazec in zemljevid', 'Do 3 jeziki', 'Osnovna SEO optimizacija', '2 kroga popravkov']],
      ['Predstavitvena', 'Za podjetja, ki želijo pokazati več storitev in del.', 'predstavitvena', ['Do 5 podstrani', 'Do 3 jeziki', 'Galerija in cenik', 'Povezava z Google profilom', 'Merjenje obiska', '3 krogi popravkov']],
      ['Po meri', 'Za posebne želje, rezervacije in napredne funkcije.', 'meri', ['Do 8 podstrani in 3 jeziki', 'Rezervacije ali naročila', 'Novice ali blog', 'Animacije in interaktivni elementi', 'Prednostna podpora']]
    ],
    extras: [['Domena in gostovanje', 'Domena, gostovanje in varna povezava.', 'gostovanje', '/ leto'], ['Vzdrževanje', 'Do 1 ure sprememb na mesec. Brez vzdrževanja: 25 € na popravek.', 'vzdrzevanje', '/ mesec']],
    note: 'Cene so okvirne. Končno ceno dobite v pisni ponudbi pred začetkom dela.'
  },
  calc: {
    h: 'Sestavi svojo stran', p: 'Izberite, kaj potrebujete, in takoj vidite okvirno ceno. Izbor lahko pošljete kot povpraševanje.',
    type: 'Vrsta strani', pages: 'Število podstrani', pagesIncl: 'vključenih {n}', langs: 'Jeziki', langOpts: ['Do 3 jeziki', '4 jeziki', '5 jezikov'],
    addons: 'Dodatki', names: { rezervacije: 'Rezervacije ali naročila', galerija: 'Galerija fotografij', novice: 'Novice ali blog', animacije: 'Animacije po meri', besedila: 'Pomoč pri pisanju besedil' },
    included: 'vključeno', after: 'Po objavi', result: 'Okvirna cena izdelave', base: 'Osnova', extraPages: 'Dodatne podstrani', extraLangs: 'Dodatni jeziki',
    time: 'Okvirni rok', weeks: ['teden', 'tedna', 'tedne', 'tednov'], send: 'Pošlji to povpraševanje', note: 'Okvirni izračun, ne zavezujoča ponudba.', summary: 'Izračun s strani'
  },
  faq: {
    h: 'Pogosta vprašanja', p: 'Ne najdete odgovora? Pošljite povpraševanje in vprašajte.',
    items: [
      ['Koliko časa traja izdelava?', 'Običajno od dveh do štirih tednov od trenutka, ko imam vsa gradiva. Vizitka je lahko gotova tudi prej. Točen rok zapišem v ponudbo.'],
      ['Kaj moram pripraviti?', 'Besedila o podjetju, seznam storitev s cenami, fotografije in logotip. Če besedil nimate, vam pomagam pri pisanju.'],
      ['Ali bo stran res moja?', 'Da. Domena je registrirana na vaše ime, stran in vsa vsebina pa sta vaši.'],
      ['Ali lahko stran pozneje spreminjam?', 'Seveda. Spremembe uredim v okviru vzdrževanja ali po dogovoru za posamezen popravek.'],
      ['Kako poteka plačilo?', 'Polovica pred objavo, polovica po objavi strani. Pogoje zapišemo v ponudbo.'],
      ['Ali bom na Googlu prvi?', 'Tega nihče pošten ne more obljubiti. Poskrbim pa za dobre temelje: hitro stran, pravilne naslove in opise ter povezavo z Google profilom podjetja.'],
      ['Imam že staro stran. Jo lahko prenovite?', 'Da. Pregledam obstoječo stran, ohranim, kar deluje, in jo prenesem na sodoben, hiter videz.']
    ]
  },
  about: {
    h: 'Za studiem stoji ena oseba',
    p1: 'Sem <b>Fabian Pšajd</b>, spletni razvijalec. Naibaf je moje ime, zapisano nazaj, znak pa je črka N, sestavljena iz pikslov. Tak je tudi moj način dela: natančno, sodobno in do zadnjega piksla.',
    p2: 'Ker delam sam, se pogovarjate neposredno z osebo, ki vašo stran tudi izdela. Ko kaj vprašate, odgovorim jaz, ker vem, kako je vaša stran narejena.',
    card: 'Premaknite miško čez kartico.', cardTouch: 'Dotaknite se kartice.'
  },
  contact: {
    h: 'Povejte, kaj potrebujete',
    lead: 'Izpolnite obrazec in pripravi se e-poštno sporočilo z vašimi podatki. Odgovorim osebno.',
    name: 'Ime in priimek', namePh: 'Ana Novak', company: 'Podjetje ali dejavnost', companyPh: 'Frizerski salon',
    need: 'Kaj potrebujete?', needs: ['Novo spletno stran', 'Prenovo obstoječe strani', 'Domeno in gostovanje', 'Vzdrževanje strani', 'Še ne vem, želim nasvet'],
    plan: 'Paket', plans: ['Še ne vem', 'Vizitka', 'Predstavitvena', 'Po meri'],
    msg: 'Sporočilo', msgPh: 'Na kratko opišite dejavnost in kaj naj stran vsebuje.', send: 'Pošlji povpraševanje',
    js: { needName: 'Prosimo, vpišite ime.', noMail: 'Obrazec še ni povezan z e-poštnim naslovom.', open: 'Odpira se vaša e-pošta s pripravljenim sporočilom. Če se ne odpre, pišite na {email}.',
      subject: 'Povpraševanje za spletno stran', hello: 'Pozdravljeni, sem {name}', want: 'Zanima me', plan: 'Paket' }
  },
  footer: { tag: 'Izdelava spletnih strani', top: 'Na vrh', h: 'Naslednja stran je lahko vaša.', p: 'Pošljite povpraševanje in v ponudbi dobite vse črno na belem.', cta: 'Pošljite povpraševanje' }
};

const en = {
  lang: 'en', locale: 'en_GB',
  title: 'Naibaf Web Studio – website design and development',
  desc: 'Websites for small businesses, tradespeople and freelancers. Fast, clear websites with domain, hosting and maintenance in one place.',
  ids: { top: '', services: 'services', work: 'work', process: 'process', pricing: 'pricing', faq: 'faq', about: 'about', contact: 'contact' },
  nav: { services: 'Services', work: 'Work', process: 'Process', pricing: 'Pricing', faq: 'FAQ', about: 'About', cta: 'Get in touch' },
  skip: 'Skip', skipMain: 'Skip to content',
  mine: {"open":"See your own site","ph":"Your business name","kindLabel":"Industry","go":"Build it","kinds":[["salon","Hair or beauty salon"],["food","Restaurant or café"],["craft","Trades or repairs"],["stay","Holiday rental"],["other","Other"]],"note":"A sketch for {name}. The real site is made to measure.","after":"Like it?","cta":"I want the real thing","msg":"Hi, I’m interested in a website for {name} ({kind}).","fallback":"your-business","sites":{"salon":{"nav":"Services · Prices · Booking","h":"Hair that suits you","p":"Cuts, colour and care. Book in seconds.","btn":"Book now","cards":[["Cuts","Women, men, kids"],["Colour","Highlights and tones"],["Care","For healthy hair"]],"ey":"Hair salon","chip":"Next free slot · tomorrow 9 am","more":"Prices"},"food":{"nav":"Menu · About · Bookings","h":"Flavours worth coming back for","p":"Home-style dishes from local produce, fresh every day.","btn":"Book a table","cards":[["Lunch","Daily from 11 am"],["Menu","Seasonal dishes"],["Events","Parties and catering"]],"ey":"Restaurant · home cooking","chip":"Open today · 11 am–10 pm","more":"Menu"},"craft":{"nav":"Services · Work · Contact","h":"Done right the first time","p":"Quick replies, clear quotes and reliable work.","btn":"Get a quote","cards":[["Services","Installs and repairs"],["Our work","Finished projects"],["Response","Fast and reliable"]],"ey":"Installs · service · repairs","chip":"Same-day response","more":"Our work"},"stay":{"nav":"Rooms · Area · Booking","h":"The break you deserve","p":"A comfortable stay in a quiet spot, close to everything.","btn":"Check dates","cards":[["Rooms","For 2–6 guests"],["The area","Trips and nature"],["Breakfast","On request"]],"ey":"Holiday homes · nature","chip":"Available · 12–15 July","more":"Gallery"},"other":{"nav":"Services · About · Contact","h":"Everything we offer, in one place","p":"Clear, fast and made for phones.","btn":"Get in touch","cards":[["Services","What we offer"],["About","Who we are"],["Contact","Where to find us"]],"ey":"Welcome","chip":"Open today","more":"About"}}},
  guar: {"label":"No risk","h":"Working together, risk-free","items":[["Half is paid after launch","The first half before launch, the second only once your site is live."],["See it before it goes live","Review it on a preview link and tell me what to change."],["Price agreed upfront","Your written quote lists scope, price and timeline. No surprises on the invoice."],["It’s all yours","The domain is registered in your name, and the site and content are yours."]]},
  peek: { label: 'At a glance', work: 'Latest project', price: 'Three plans and a calculator that prices your site as you go.', contact: 'Your quote lists every cost in black and white.' },
  tabs: { home: 'Home', contact: 'Contact' },
  dev: { btn: 'Under the hood', title: 'See how this page is built', bar: 'Developer mode: 12-column grid, fonts, colours and sizes. Move your mouse over any element.', exit: 'Close',
    back: 'Previous section', fwd: 'Next section', reload: 'Reload', full: 'Full screen', egg: 'You found the secret: naibaf is fabian spelled backwards.' },
  hero: {
    pill: 'Taking on new projects',
    h1: 'Websites that <i>bring you customers</i>',
    lead: 'For small businesses, tradespeople and freelancers. A clear, fast website that works beautifully on phones, with domain, hosting and maintenance in one place.',
    cta1: 'Send an enquiry', cta2: 'See pricing',
    chips: ['From idea to launch', 'Built for phones', 'SL · EN · DE']
  },
  build: {
    tune: { label: 'Try it yourself', colors: 'Colours', font: 'Font', shape: 'Layout', themes: ['Linden', 'Night', 'Sea', 'Raspberry'], fonts: ['Modern', 'Classic', 'Technical'], shapes: ['Image right', 'Image left', 'Centred'] },
    log: 'Live build', steps: ['Layout', 'Design', 'Mobile version', 'Launch'],
    toast: 'Published', demo: 'linden-cafe.com', name: 'Linden Café', desk: 'Desktop', phone: 'Phone', note: 'Example build for a made-up café.',
    site: { ey: "Specialty coffee · old town", chip: "Fresh pastries · from 7 am", more: "Menu", nav: 'Menu · About · Contact', h: 'Coffee you will remember', p: 'Freshly roasted, every day from 7 am.', btn: 'Book a table',
      cards: [['Espresso', 'From a local roastery'], ['Breakfast', 'Until 11 am'], ['Desserts', 'Homemade daily']] }
  },
  marquee: ['Hair salons', 'Restaurants', 'Tradespeople', 'Holiday apartments', 'Photographers', 'Beauty salons', 'Personal trainers', 'Car repair shops'],
  services: {
    h: 'Everything you need to be found online',
    p: 'Choose just the website, or leave the domain, hosting and upkeep to me as well. The exact scope and price go into a written quote before we start.',
    items: [
      ['Website design', 'A custom website designed for your business and your customers.', ['Designed around your brand', 'Built for phones', 'Revision rounds included']],
      ['Domain and hosting', 'I set up the domain, hosting and secure connection, so you don’t have to.', ['Any available domain (.us, .com …)', 'Secure HTTPS connection', 'Fast loading']],
      ['Maintenance', 'Updates to prices, photos, opening hours or news whenever you need them.', ['Monthly or on demand', 'Quick fixes', 'Backups']],
      ['Found on Google', 'Basic optimisation so people find you when they search for your service nearby.', ['Basic SEO', 'Page titles and descriptions', 'Linked Google Business Profile']]
    ]
  },
  work: {
    h: 'Work', p: 'Every website is made for its client, no bought templates.', hint: 'Move your mouse over the window.',
    live: 'Live', title: 'Frizerski studio Nova', tags: ['Hair salon', 'Ptuj, Slovenia', '2026'],
    text: 'A website for a hair salon in dark and gold tones, matched to their business card.',
    feats: ['One-tap booking by call or text', 'Hairstyle gallery with custom illustrations', 'Own domain with a secure connection', 'Built for phones, with a quick-booking bar'],
    link: 'Open frizerskistudionova.si', val: 'Value at my prices', valNote: 'One-pager + gallery',
    ex: { badge: 'Concept', small: 'Example project · fictional business', title: 'Linden Café', text: 'A complete website for a made-up café, showing what you get: a tabbed menu, table booking in a few taps and opening hours that know whether you are open right now.', tags: ['Café', 'Bookings', 'English'], link: 'Open the live example' },
    next: { badge: 'In progress', small: 'Next project', title: 'A new website is on the way', text: 'I am building a website for a new client right now. Once it goes live, you will find it here.', cta: 'Could you be next?' }
  },
  process: {
    h: 'How we work together', p: 'Four clear steps. One person to talk to, and you always know what comes next.',
    steps: [
      ['Enquiry', 'Send a short message: what you do and what the website should achieve.'],
      ['Quote', 'I prepare a written quote with scope, price, timeline and payment terms.'],
      ['Build', 'I design and build the site. You review it on a preview link and tell me what to change.'],
      ['Launch', 'I publish the site on your domain and show you how to carry on.']
    ],
    prep: '<b>What do you prepare?</b> Text about your business, a price list, photos and a logo if you have one. If anything is missing, I will help you put it together.'
  },
  pricing: {
    h: 'Pricing', p: 'Guide prices to help you decide. The exact amount goes into the quote once I know what you need.',
    from: 'from', cur: (n) => `€${n.toLocaleString('en-GB')}`, top: 'Recommended', choose: 'Choose this plan',
    plans: [
      ['One-pager', 'A single clear page with everything essential about you.', 'vizitka', ['One page with up to 6 sections', 'Built for phones', 'Contact form and map', 'Up to 3 languages', 'Basic SEO', '2 revision rounds']],
      ['Business', 'For businesses that want to show more services and work.', 'predstavitvena', ['Up to 5 subpages', 'Up to 3 languages', 'Gallery and price list', 'Linked Google Business Profile', 'Visitor statistics', '3 revision rounds']],
      ['Custom', 'For special requests, bookings and advanced features.', 'meri', ['Up to 8 pages and 3 languages', 'Bookings or orders', 'News or blog', 'Animations and interactive elements', 'Priority support']]
    ],
    extras: [['Domain and hosting', 'Domain, hosting and secure connection.', 'gostovanje', '/ year'], ['Maintenance', 'Up to 1 hour of changes a month. Without a plan: €25 per change.', 'vzdrzevanje', '/ month']],
    note: 'Prices are a guide. You get the final price in a written quote before any work starts.'
  },
  calc: {
    h: 'Build your website', p: 'Pick what you need and see a guide price straight away. You can send your selection as an enquiry.',
    type: 'Type of website', pages: 'Number of pages', pagesIncl: '{n} included', langs: 'Languages', langOpts: ['Up to 3', '4 languages', '5 languages'],
    addons: 'Extras', names: { rezervacije: 'Bookings or orders', galerija: 'Photo gallery', novice: 'News or blog', animacije: 'Custom animations', besedila: 'Help with writing the text' },
    included: 'included', after: 'After launch', result: 'Guide price', base: 'Base', extraPages: 'Extra pages', extraLangs: 'Extra languages',
    time: 'Timeline', weeks: ['week', 'weeks', 'weeks', 'weeks'], send: 'Send this enquiry', note: 'A guide calculation, not a binding quote.', summary: 'Calculator selection'
  },
  faq: {
    h: 'Frequently asked questions', p: 'Can’t find your answer? Send an enquiry and ask.',
    items: [
      ['How long does it take?', 'Usually two to four weeks from the moment I have all the materials. A one-pager can be ready sooner. The exact timeline is in the quote.'],
      ['What do I need to prepare?', 'Text about your business, a list of services with prices, photos and a logo. If you don’t have the text, I will help you write it.'],
      ['Will the website really be mine?', 'Yes. The domain is registered in your name, and the site and all its content belong to you.'],
      ['Can I change the website later?', 'Of course. I make changes as part of maintenance or as agreed per update.'],
      ['How does payment work?', 'Half before launch, the other half after launch. The terms are written into the quote.'],
      ['Will I be first on Google?', 'Nobody honest can promise that. I do lay good foundations: a fast site, correct titles and descriptions, and a linked Google Business Profile.'],
      ['I already have an old website. Can you redo it?', 'Yes. I review the existing site, keep what works and move it to a modern, fast design.']
    ]
  },
  about: {
    h: 'One person behind the studio',
    p1: 'I am <b>Fabian Pšajd</b>, a web developer. Naibaf is my name spelled backwards, and the mark is the letter N built from pixels. That is how I work: precise, modern and down to the last pixel.',
    p2: 'Because I work alone, you talk directly to the person who builds your website. No middlemen, no second-hand answers.',
    card: 'Move your mouse over the card.', cardTouch: 'Tap the card.'
  },
  contact: {
    h: 'Tell me what you need',
    lead: 'Fill in the form and an email with your details is prepared for you. I reply personally.',
    name: 'Full name', namePh: 'Anna Smith', company: 'Business or trade', companyPh: 'Hair salon',
    need: 'What do you need?', needs: ['A new website', 'A redesign of my website', 'Domain and hosting', 'Website maintenance', 'Not sure yet, I’d like advice'],
    plan: 'Plan', plans: ['Not sure yet', 'One-pager', 'Business', 'Custom'],
    msg: 'Message', msgPh: 'Briefly describe your business and what the website should include.', send: 'Send enquiry',
    js: { needName: 'Please enter your name.', noMail: 'The form is not connected to an email address yet.', open: 'Your email app is opening with a prepared message. If it doesn’t, write to {email}.',
      subject: 'Website enquiry', hello: 'Hello, I am {name}', want: 'I am interested in', plan: 'Plan' }
  },
  footer: { tag: 'Website design and development', top: 'Back to top', h: 'Your website could be next.', p: 'Send an enquiry and get everything in writing in a quote.', cta: 'Send an enquiry' }
};

const de = {
  lang: 'de', locale: 'de_DE',
  title: 'Naibaf Web Studio – Webdesign und Webentwicklung',
  desc: 'Websites für kleine Unternehmen, Handwerker und Selbstständige. Schnelle, übersichtliche Websites mit Domain, Hosting und Wartung aus einer Hand.',
  ids: { top: '', services: 'leistungen', work: 'projekte', process: 'ablauf', pricing: 'preise', faq: 'faq', about: 'ueber-mich', contact: 'kontakt' },
  nav: { services: 'Leistungen', work: 'Projekte', process: 'Ablauf', pricing: 'Preise', faq: 'FAQ', about: 'Über mich', cta: 'Anfrage' },
  skip: 'Überspringen', skipMain: 'Zum Inhalt springen',
  mine: {"open":"Ihre eigene Seite ansehen","ph":"Name Ihres Unternehmens","kindLabel":"Branche","go":"Erstellen","kinds":[["salon","Friseur oder Kosmetik"],["food","Restaurant oder Café"],["craft","Handwerk oder Service"],["stay","Ferienwohnung oder Tourismus"],["other","Sonstiges"]],"note":"Ein Entwurf für {name}. Die echte Seite entsteht nach Maß.","after":"Gefällt es Ihnen?","cta":"Ich will die echte Seite","msg":"Guten Tag, ich interessiere mich für eine Website für {name} ({kind}).","fallback":"ihr-unternehmen","sites":{"salon":{"nav":"Leistungen · Preise · Termin","h":"Haare, die zu Ihnen passen","p":"Schnitt, Farbe und Pflege. Termin in Sekunden.","btn":"Termin buchen","cards":[["Schnitt","Damen, Herren, Kinder"],["Farbe","Strähnen und Töne"],["Pflege","Für gesundes Haar"]],"ey":"Friseursalon","chip":"Nächster Termin · morgen 9 Uhr","more":"Preise"},"food":{"nav":"Karte · Über uns · Reservierung","h":"Geschmack, für den man wiederkommt","p":"Hausgemachte Gerichte aus regionalen Zutaten, täglich frisch.","btn":"Tisch reservieren","cards":[["Mittagessen","Täglich ab 11 Uhr"],["Karte","Saisonale Gerichte"],["Events","Feiern und Catering"]],"ey":"Restaurant · Hausmannskost","chip":"Heute geöffnet · 11–22 Uhr","more":"Karte"},"craft":{"nav":"Leistungen · Referenzen · Kontakt","h":"Beim ersten Mal richtig gemacht","p":"Schnelle Antwort, klares Angebot, zuverlässige Arbeit.","btn":"Angebot anfordern","cards":[["Leistungen","Montage und Reparatur"],["Referenzen","Fertige Projekte"],["Antwort","Schnell und zuverlässig"]],"ey":"Montage · Service · Reparatur","chip":"Antwort am selben Tag","more":"Referenzen"},"stay":{"nav":"Zimmer · Umgebung · Buchung","h":"Erholung, die Sie verdienen","p":"Gemütlich wohnen in ruhiger Lage, nah an allem.","btn":"Termine prüfen","cards":[["Zimmer","Für 2–6 Personen"],["Umgebung","Ausflüge und Natur"],["Frühstück","Auf Wunsch"]],"ey":"Ferienwohnungen · Natur","chip":"Frei · 12.–15. Juli","more":"Galerie"},"other":{"nav":"Leistungen · Über uns · Kontakt","h":"Alles, was wir bieten, an einem Ort","p":"Übersichtlich, schnell und fürs Handy gemacht.","btn":"Schreiben Sie uns","cards":[["Leistungen","Was wir bieten"],["Über uns","Wer wir sind"],["Kontakt","So finden Sie uns"]],"ey":"Willkommen","chip":"Heute geöffnet","more":"Über uns"}}},
  guar: {"label":"Ohne Risiko","h":"Zusammenarbeit ohne Risiko","items":[["Die Hälfte zahlen Sie nach dem Launch","Die erste Hälfte vor der Veröffentlichung, die zweite erst, wenn die Seite online ist."],["Sie sehen alles vorher","Über einen Vorschau-Link prüfen Sie die Seite und sagen, was sich ändern soll."],["Preis steht vorher fest","Im schriftlichen Angebot stehen Umfang, Preis und Termin. Keine Überraschungen."],["Alles gehört Ihnen","Die Domain läuft auf Ihren Namen, Website und Inhalte gehören Ihnen."]]},
  peek: { label: 'Auf einen Blick', work: 'Neuestes Projekt', price: 'Drei Pakete und ein Rechner, der den Preis sofort anzeigt.', contact: 'Im Angebot stehen alle Kosten schwarz auf weiß.' },
  tabs: { home: 'Start', contact: 'Kontakt' },
  dev: { btn: 'Unter der Haube', title: 'So ist diese Seite gebaut', bar: 'Entwicklermodus: 12-Spalten-Raster, Schriften, Farben und Maße. Bewegen Sie die Maus über die Elemente.', exit: 'Schließen',
    back: 'Vorheriger Abschnitt', fwd: 'Nächster Abschnitt', reload: 'Neu laden', full: 'Vollbild', egg: 'Sie haben das Geheimnis gefunden: naibaf ist fabian rückwärts.' },
  hero: {
    pill: 'Offen für neue Projekte',
    h1: 'Websites, die Ihnen <i>Kunden bringen</i>',
    lead: 'Für kleine Unternehmen, Handwerker und Selbstständige. Eine übersichtliche, schnelle Website, die auf dem Handy überzeugt, mit Domain, Hosting und Wartung aus einer Hand.',
    cta1: 'Anfrage senden', cta2: 'Preise ansehen',
    chips: ['Von der Idee bis zum Start', 'Für Smartphones optimiert', 'SL · EN · DE']
  },
  build: {
    tune: { label: 'Selbst gestalten', colors: 'Farben', font: 'Schrift', shape: 'Layout', themes: ['Linde', 'Nacht', 'Meer', 'Himbeere'], fonts: ['Modern', 'Klassisch', 'Technisch'], shapes: ['Bild rechts', 'Bild links', 'Zentriert'] },
    log: 'Live-Aufbau', steps: ['Layout', 'Gestaltung', 'Mobile Version', 'Veröffentlichung'],
    toast: 'Veröffentlicht', demo: 'cafe-linde.de', name: 'Café Linde', desk: 'Desktop', phone: 'Handy', note: 'Beispiel für ein erfundenes Café.',
    site: { ey: "Specialty Coffee · Altstadt", chip: "Frisch gebacken · ab 7 Uhr", more: "Karte", nav: 'Karte · Über uns · Kontakt', h: 'Kaffee, der in Erinnerung bleibt', p: 'Frisch geröstet, täglich ab 7 Uhr.', btn: 'Tisch reservieren',
      cards: [['Espresso', 'Aus lokaler Rösterei'], ['Frühstück', 'Bis 11 Uhr'], ['Desserts', 'Täglich hausgemacht']] }
  },
  marquee: ['Friseursalons', 'Restaurants', 'Handwerker', 'Ferienwohnungen', 'Fotografen', 'Kosmetikstudios', 'Personal Trainer', 'Autowerkstätten'],
  services: {
    h: 'Alles für Ihren Auftritt im Netz',
    p: 'Sie wählen nur die Website oder überlassen mir auch Domain, Hosting und Pflege. Umfang und Preis halte ich vor Beginn in einem Angebot fest.',
    items: [
      ['Website-Erstellung', 'Eine individuelle Website, gestaltet für Ihr Geschäft und Ihre Kunden.', ['Gestaltung nach Ihrem Auftritt', 'Für Smartphones optimiert', 'Korrekturschleifen inklusive']],
      ['Domain und Hosting', 'Ich kümmere mich um Domain, Hosting und sichere Verbindung.', ['Jede freie Domain (.de, .com …)', 'Sichere HTTPS-Verbindung', 'Schnelle Ladezeiten']],
      ['Wartung', 'Änderungen an Preisen, Fotos, Öffnungszeiten oder News, wann immer Sie sie brauchen.', ['Monatlich oder nach Bedarf', 'Schnelle Korrekturen', 'Datensicherung']],
      ['Bei Google gefunden', 'Grundlegende Optimierung, damit man Sie findet, wenn man Ihre Leistung in der Nähe sucht.', ['Grundlegende SEO', 'Seitentitel und Beschreibungen', 'Verknüpftes Google-Unternehmensprofil']]
    ]
  },
  work: {
    h: 'Projekte', p: 'Jede Website entsteht eigens für den Kunden, ohne gekaufte Vorlagen.', hint: 'Bewegen Sie die Maus über das Fenster.',
    live: 'Online', title: 'Frizerski studio Nova', tags: ['Friseursalon', 'Ptuj, Slowenien', '2026'],
    text: 'Eine Website für einen Friseursalon in dunklen und goldenen Tönen, abgestimmt auf die Visitenkarte.',
    feats: ['Terminbuchung mit einem Tipp per Anruf oder SMS', 'Frisurengalerie mit eigenen Illustrationen', 'Eigene Domain mit sicherer Verbindung', 'Für Smartphones optimiert, mit Schnellbuchungsleiste'],
    link: 'frizerskistudionova.si öffnen', val: 'Wert laut Preisliste', valNote: 'Visitenkarte + Galerie',
    ex: { badge: 'Konzept', small: 'Beispielprojekt · fiktives Unternehmen', title: 'Linden Café', text: 'Eine komplette Website für ein erfundenes Café: Speisekarte mit Reitern, Tischreservierung mit wenigen Klicks und Öffnungszeiten, die wissen, ob gerade geöffnet ist.', tags: ['Café', 'Reservierungen', 'Englisch'], link: 'Beispiel öffnen' },
    next: { badge: 'In Arbeit', small: 'Nächstes Projekt', title: 'Eine neue Website entsteht', text: 'Gerade baue ich eine Website für einen neuen Kunden. Sobald sie online ist, finden Sie sie hier.', cta: 'Sind Sie die Nächsten?' }
  },
  process: {
    h: 'So läuft die Zusammenarbeit', p: 'Vier klare Schritte. Sie haben immer denselben Ansprechpartner und wissen, was als Nächstes kommt.',
    steps: [
      ['Anfrage', 'Sie schicken eine kurze Nachricht: was Sie tun und was die Website erreichen soll.'],
      ['Angebot', 'Ich erstelle ein schriftliches Angebot mit Umfang, Preis, Termin und Zahlungsbedingungen.'],
      ['Umsetzung', 'Ich gestalte und baue die Website. Sie prüfen sie über einen Vorschau-Link und sagen mir, was sich ändern soll.'],
      ['Veröffentlichung', 'Ich stelle die Website auf Ihre Domain und zeige Ihnen, wie es weitergeht.']
    ],
    prep: '<b>Was bereiten Sie vor?</b> Texte über Ihr Unternehmen, eine Preisliste, Fotos und Ihr Logo, falls vorhanden. Fehlt etwas, helfe ich Ihnen dabei.'
  },
  pricing: {
    h: 'Preise', p: 'Richtpreise zur Orientierung. Den genauen Betrag nenne ich im Angebot, sobald ich weiß, was Sie brauchen.',
    from: 'ab', cur: (n) => `${n.toLocaleString('de-DE')} €`, top: 'Empfehlung', choose: 'Paket wählen',
    plans: [
      ['Visitenkarte', 'Eine übersichtliche Seite mit allem Wichtigen über Sie.', 'vizitka', ['Eine Seite mit bis zu 6 Abschnitten', 'Für Smartphones optimiert', 'Kontaktformular und Karte', 'Bis zu 3 Sprachen', 'Grundlegende SEO', '2 Korrekturschleifen']],
      ['Business', 'Für Unternehmen, die mehr Leistungen und Arbeiten zeigen möchten.', 'predstavitvena', ['Bis zu 5 Unterseiten', 'Bis zu 3 Sprachen', 'Galerie und Preisliste', 'Verknüpftes Google-Profil', 'Besucherstatistik', '3 Korrekturschleifen']],
      ['Individuell', 'Für besondere Wünsche, Reservierungen und erweiterte Funktionen.', 'meri', ['Bis zu 8 Seiten und 3 Sprachen', 'Reservierungen oder Bestellungen', 'News oder Blog', 'Animationen und interaktive Elemente', 'Bevorzugter Support']]
    ],
    extras: [['Domain und Hosting', 'Domain, Hosting und sichere Verbindung.', 'gostovanje', '/ Jahr'], ['Wartung', 'Bis zu 1 Stunde Änderungen pro Monat. Ohne Wartung: 25 € pro Änderung.', 'vzdrzevanje', '/ Monat']],
    note: 'Richtpreise. Den endgültigen Preis erhalten Sie vor Arbeitsbeginn in einem schriftlichen Angebot.'
  },
  calc: {
    h: 'Ihre Website zusammenstellen', p: 'Wählen Sie aus, was Sie brauchen, und sehen Sie sofort einen Richtpreis. Ihre Auswahl können Sie als Anfrage senden.',
    type: 'Art der Website', pages: 'Anzahl der Unterseiten', pagesIncl: '{n} inklusive', langs: 'Sprachen', langOpts: ['Bis zu 3', '4 Sprachen', '5 Sprachen'],
    addons: 'Extras', names: { rezervacije: 'Reservierungen oder Bestellungen', galerija: 'Fotogalerie', novice: 'News oder Blog', animacije: 'Individuelle Animationen', besedila: 'Hilfe beim Texten' },
    included: 'inklusive', after: 'Nach dem Start', result: 'Richtpreis', base: 'Basis', extraPages: 'Zusätzliche Unterseiten', extraLangs: 'Zusätzliche Sprachen',
    time: 'Zeitrahmen', weeks: ['Woche', 'Wochen', 'Wochen', 'Wochen'], send: 'Diese Anfrage senden', note: 'Unverbindliche Schätzung, kein verbindliches Angebot.', summary: 'Auswahl aus dem Rechner'
  },
  faq: {
    h: 'Häufige Fragen', p: 'Keine Antwort gefunden? Senden Sie eine Anfrage und fragen Sie.',
    items: [
      ['Wie lange dauert die Erstellung?', 'Meist zwei bis vier Wochen ab dem Zeitpunkt, an dem alle Unterlagen vorliegen. Eine Visitenkarten-Seite geht oft schneller. Den genauen Termin nenne ich im Angebot.'],
      ['Was muss ich vorbereiten?', 'Texte über Ihr Unternehmen, Leistungen mit Preisen, Fotos und ein Logo. Fehlen die Texte, helfe ich beim Schreiben.'],
      ['Gehört die Website wirklich mir?', 'Ja. Die Domain wird auf Ihren Namen registriert, die Website und alle Inhalte gehören Ihnen.'],
      ['Kann ich die Website später ändern?', 'Natürlich. Änderungen übernehme ich im Rahmen der Wartung oder nach Absprache.'],
      ['Wie läuft die Bezahlung?', 'Die Hälfte vor der Veröffentlichung, die andere Hälfte danach. Die Bedingungen stehen im Angebot.'],
      ['Bin ich dann bei Google auf Platz eins?', 'Das kann niemand seriös versprechen. Ich sorge aber für ein solides Fundament: eine schnelle Website, korrekte Titel und Beschreibungen und ein verknüpftes Google-Unternehmensprofil.'],
      ['Ich habe schon eine alte Website. Können Sie sie erneuern?', 'Ja. Ich prüfe die bestehende Website, behalte, was funktioniert, und bringe sie in ein modernes, schnelles Design.']
    ]
  },
  about: {
    h: 'Hinter dem Studio steht eine Person',
    p1: 'Ich bin <b>Fabian Pšajd</b>, Webentwickler. Naibaf ist mein Name rückwärts geschrieben, das Zeichen ist der Buchstabe N aus Pixeln. So arbeite ich auch: präzise, modern und bis zum letzten Pixel.',
    p2: 'Da ich allein arbeite, sprechen Sie direkt mit der Person, die Ihre Website baut. Ohne Vermittler und ohne Antworten aus zweiter Hand.',
    card: 'Bewegen Sie die Maus über die Karte.', cardTouch: 'Tippen Sie auf die Karte.'
  },
  contact: {
    h: 'Sagen Sie mir, was Sie brauchen',
    lead: 'Füllen Sie das Formular aus, und eine E-Mail mit Ihren Angaben wird vorbereitet. Ich antworte persönlich.',
    name: 'Vor- und Nachname', namePh: 'Anna Müller', company: 'Unternehmen oder Branche', companyPh: 'Friseursalon',
    need: 'Was brauchen Sie?', needs: ['Eine neue Website', 'Eine Überarbeitung meiner Website', 'Domain und Hosting', 'Website-Wartung', 'Noch unklar, ich möchte Beratung'],
    plan: 'Paket', plans: ['Noch unklar', 'Visitenkarte', 'Business', 'Individuell'],
    msg: 'Nachricht', msgPh: 'Beschreiben Sie kurz Ihr Geschäft und was die Website enthalten soll.', send: 'Anfrage senden',
    js: { needName: 'Bitte geben Sie Ihren Namen ein.', noMail: 'Das Formular ist noch mit keiner E-Mail-Adresse verbunden.', open: 'Ihr E-Mail-Programm öffnet sich mit einer vorbereiteten Nachricht. Falls nicht, schreiben Sie an {email}.',
      subject: 'Anfrage für eine Website', hello: 'Guten Tag, ich bin {name}', want: 'Ich interessiere mich für', plan: 'Paket' }
  },
  footer: { tag: 'Webdesign und Webentwicklung', top: 'Nach oben', h: 'Ihre Website könnte die nächste sein.', p: 'Senden Sie eine Anfrage und erhalten Sie alles schriftlich im Angebot.', cta: 'Anfrage senden' }
};

module.exports = { NASTAVITVE, jeziki: [sl, en, de] };
