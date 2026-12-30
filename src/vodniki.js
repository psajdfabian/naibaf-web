// Angleški vodniki (/en/guides/...). Besedilo sme vsebovati preprost HTML.
// {vizitka} {predstavitvena} {meri} {gostovanje} {vzdrzevanje} se ob gradnji zamenjajo s cenami iz NASTAVITVE.cene.
// Samo trditve, ki jih lahko podpremo: brez izmišljenih statistik in tržnih povprečij.

module.exports = {
  index: {
    slug: 'guides',
    title: 'Website guides for small businesses',
    desc: 'Plain-English guides for small business owners: what a website costs, what it should include, and whether you need one at all.',
    intro: 'Short, practical guides for owners of small businesses, trades and freelancers who are thinking about a website. No jargon, no sales tricks.'
  },
  date: '2026-12-30',
  guides: [
    {
      slug: 'small-business-website-cost',
      title: 'How much does a small business website cost in 2027?',
      short: 'What drives the price, what you pay every year, and the questions to ask before you sign anything.',
      desc: 'What a small business website costs in 2027: the three ways to get one, what drives the price, yearly running costs and the hidden costs to ask about.',
      intro: 'The honest answer is “it depends”, but it depends on a short list of things you can understand in five minutes. This guide explains them, shows real prices from my own price list, and lists the questions that protect you from surprise bills later.',
      sections: [
        ['Three ways to get a website', `<p>Almost every small business website is made in one of three ways:</p>
<ul>
<li><b>You build it yourself</b> with a website builder. You pay a monthly subscription and spend your own evenings on it. Cheapest in money, most expensive in time, and the result depends on your design skills.</li>
<li><b>A freelancer builds it.</b> One person designs and builds the site, and you talk directly to them. You pay once for the build and a small amount every year to keep it online.</li>
<li><b>An agency builds it.</b> A team with a project manager, designer and developer. More process and more people, which usually means a noticeably higher price. Worth it for large or complex projects, often more than a small business needs.</li>
</ul>`],
        ['What actually drives the price', `<p>Whoever builds it, these are the things that move the number up or down:</p>
<ul>
<li><b>Number of pages.</b> A single page with your services, prices and contact is the cheapest. Every extra subpage adds work.</li>
<li><b>Languages.</b> Each language is another full version of the site to set up and check.</li>
<li><b>Features.</b> Online booking, a gallery, a blog or a price calculator each add time.</li>
<li><b>Text and photos.</b> If you bring your own, it costs less. If someone has to write the text for you, that is extra.</li>
<li><b>Design.</b> A design made for your business takes longer than filling in a ready template, and looks it.</li>
</ul>`],
        ['Real prices: my own price list', `<p>Here is what I charge, as an example of freelancer pricing. These are final prices, and the exact amount goes into a written quote before any work starts.</p>
<ul>
<li><b>One-pager</b>, from {vizitka}: one page with up to 6 sections, built for phones, contact form and map, up to 3 languages.</li>
<li><b>Business</b>, from {predstavitvena}: up to 5 subpages, gallery and price list, linked Google Business Profile.</li>
<li><b>Custom</b>, from {meri}: up to 8 pages, bookings or orders, news or blog, animations.</li>
</ul>
<p>Payment is half before launch and half after the site goes live, so you never pay in full for something you have not seen.</p>`],
        ['What you pay every year', `<p>A website is not only a one-off cost. Plan for:</p>
<ul>
<li><b>Domain and hosting</b>: the address of your site and the server it runs on. With me this is from {gostovanje} a year.</li>
<li><b>Maintenance</b>: changing prices, photos, opening hours or news. With me from {vzdrzevanje} a month for up to an hour of changes, or a fixed price per change if you rarely need any.</li>
</ul>`],
        ['Hidden costs to ask about before you sign', `<p>These five questions save people the most money and stress:</p>
<ul>
<li><b>Whose name is the domain registered in?</b> It should be yours. If it is in the builder’s name, you can lose your address if you part ways.</li>
<li><b>What does hosting cost after the first year?</b> Some offers are cheap for year one and expensive afterwards.</li>
<li><b>How many rounds of changes are included?</b> Get the number in writing.</li>
<li><b>What does a change cost after launch?</b> A new photo or price should not need a new project.</li>
<li><b>Can I take the site with me if I leave?</b> You should get the files or at least the domain without a fight.</li>
</ul>`],
        ['How to keep the cost down', `<ul>
<li>Start with a one-pager. You can add subpages later when you know what customers look for.</li>
<li>Prepare your text, price list, logo and a few good photos before the work starts.</li>
<li>Decide on languages early. Adding one later is more work than doing it at the start.</li>
<li>Skip features you will not use. A booking system nobody manages does more harm than good.</li>
</ul>`]
      ],
      faq: [
        ['Is a website builder cheaper than a freelancer?', 'In money, often yes at the start. You pay a monthly subscription instead of a one-off build, and you do the work yourself. Over a few years and counting your own time, the difference gets much smaller.'],
        ['How long does it take to build a small business website?', 'With me usually two to four weeks from the moment I have all the materials. A one-pager can be ready sooner.'],
        ['Do I have to pay everything up front?', 'Not with me. Half is paid before launch and half after the site goes live.']
      ]
    },
    {
      slug: 'small-business-website-checklist',
      title: 'What should a small business website include? A checklist',
      short: 'The things customers look for in the first seconds, and the things you can safely skip.',
      desc: 'A practical checklist for small business websites: what to put at the top, how to show services and prices, contact options, trust, Google basics and what to skip.',
      intro: 'Most people who visit a small business website want to know three things: what you do, whether you can help them, and how to reach you. Everything on this checklist serves one of those three questions.',
      sections: [
        ['The first screen', `<p>Before anyone scrolls, they should see:</p>
<ul>
<li>What you do, in plain words. “Hair salon” beats a clever slogan.</li>
<li>Where you work, if location matters for your business.</li>
<li>One clear way to contact you: a call button on phones, an enquiry button, or both.</li>
</ul>`],
        ['Services and prices', `<ul>
<li>List your main services with a short sentence each.</li>
<li>Show prices or at least “from” prices. People who cannot find a price often leave instead of asking.</li>
<li>If a service is very important, give it its own page. It is easier to find on Google that way.</li>
</ul>`],
        ['Proof that you are real and good', `<ul>
<li>Photos of your real work, premises or team. Stock photos of smiling strangers do not build trust.</li>
<li>Real reviews from real customers, with their permission. Never invent them.</li>
<li>A short “about” section with a real name and face. People like to know who they are dealing with.</li>
</ul>`],
        ['Contact that works on a phone', `<ul>
<li>A phone number that starts a call when tapped, if you want calls.</li>
<li>A short contact form or email link.</li>
<li>Opening hours, kept up to date. Wrong hours are worse than none.</li>
<li>A map or directions if customers come to you.</li>
</ul>`],
        ['Fast and built for phones', `<p>Most visitors arrive on a phone. Check your site on one: text readable without zooming, buttons big enough for a thumb, and pages that load quickly on mobile data. Large uncompressed photos are the most common reason small business sites are slow.</p>`],
        ['Google basics', `<ul>
<li>A clear page title and description for every page. They are what people see in search results.</li>
<li>A free Google Business Profile linked to your website. For local services this often matters as much as the site itself.</li>
<li>The same business name, address and phone number everywhere online.</li>
</ul>`],
        ['Legal basics', `<p>If you serve customers in the EU, you need a privacy page that says what data the site collects and why. Depending on your country there may be more rules, such as an imprint page in Germany and Austria. Ask a local adviser if you are unsure.</p>`],
        ['What you can skip at the start', `<ul>
<li>A blog you will not write. An empty news page from two years ago looks abandoned.</li>
<li>Pop-ups, chat widgets and newsletter forms nobody answers.</li>
<li>Animations that slow the page down without explaining anything.</li>
</ul>`]
      ],
      faq: [
        ['How many pages does a small business website need?', 'Many small businesses do well with a single page: services, prices, about, reviews and contact. Add subpages when one service deserves its own page or the single page gets too long.'],
        ['Should I put prices on my website?', 'In most cases yes, at least as “from” prices. It answers the most common question before people have to ask, and it filters out enquiries that would not fit your budget anyway.']
      ]
    },
    {
      slug: 'do-i-need-a-website',
      title: 'Do I need a website if I have Facebook, Instagram or a Google profile?',
      short: 'What social profiles do well, where they fall short, and when a simple site is enough.',
      desc: 'Does a small business still need a website when it has Facebook, Instagram or a Google Business Profile? What each one does well, its limits, and the simplest setup that works.',
      intro: 'Plenty of small businesses run on a Facebook page, an Instagram account or a Google Business Profile, and some do fine. A website does not replace them. It covers what they cannot.',
      sections: [
        ['What social profiles do well', `<ul>
<li>Showing new work quickly, like photos of a fresh haircut or a finished renovation.</li>
<li>Keeping in touch with people who already know you.</li>
<li>Messages and comments in an app people already use.</li>
</ul>`],
        ['Where they fall short', `<ul>
<li><b>You do not own them.</b> The platform decides who sees your posts, can change the rules, and can close your account.</li>
<li><b>Not everyone has an account.</b> Some people will not log in just to see your prices.</li>
<li><b>Information gets buried.</b> Your prices and opening hours sit under weeks of posts.</li>
<li><b>Search is limited.</b> Someone searching for your service in your area is more likely to land on websites and Google profiles than on a social post.</li>
</ul>`],
        ['Google Business Profile: get one either way', `<p>A free Google Business Profile shows your business on Google Maps and in local search, with hours, reviews and photos. It is one of the most useful things a local business can have. It works best together with a website: Google can link to the site, and the site holds what the profile has no room for, like your full price list or examples of your work.</p>`],
        ['The simplest setup that works', `<ul>
<li>A one-page website with your services, prices, a few photos and contact details.</li>
<li>A Google Business Profile that links to it.</li>
<li>Social profiles for news and photos, also linking to the website.</li>
</ul>
<p>The website then becomes the one place where everything is correct and complete, and every other profile points to it.</p>`],
        ['When you might not need one yet', `<p>If you are fully booked for months through word of mouth and do not want new customers, a website can wait. As soon as you want people who do not know you yet to find and trust you, it pays for itself.</p>`]
      ],
      faq: [
        ['Is a Facebook page enough for a small business?', 'It can be a start, but you do not own it, not everyone has an account, and your key information gets buried under posts. A simple website alongside it fixes those problems.'],
        ['What is the cheapest proper website for a small business?', 'A one-page site: one clear page with your services, prices, photos and contact, built to work on phones. With me that starts at {vizitka}.']
      ]
    },
    {
      slug: 'how-long-to-build-a-website',
      title: 'How long does it take to build a small business website?',
      short: 'Realistic timelines for a one-pager, a business site and a custom site, and what slows projects down.',
      desc: 'How long it takes to build a small business website: realistic timelines by size, the steps involved, and the most common reasons projects get delayed.',
      intro: 'Building the site is rarely the slow part. Waiting for text, photos and decisions usually is. Here is how long each type of site takes with me, what happens in each step, and how to get yours online sooner.',
      sections: [
        ['Typical timelines', `<p>These are my own timelines, counted from the moment I have all the materials:</p>
<ul>
<li><b>One-pager</b>: about 1 to 2 weeks.</li>
<li><b>Business site</b> with up to 5 subpages: about 2 to 4 weeks.</li>
<li><b>Custom site</b> with bookings, a blog or animations: about 4 to 6 weeks.</li>
</ul>
<p>The exact timeline goes into the written quote, so you know the date before any work starts.</p>`],
        ['What happens in those weeks', `<ul>
<li><b>Enquiry and quote.</b> You describe your business, I send a written quote with scope, price and timeline.</li>
<li><b>Materials.</b> You send text, prices, photos and a logo if you have one. I help with whatever is missing.</li>
<li><b>Design and build.</b> I build the site and send you a private preview link.</li>
<li><b>Changes.</b> You tell me what to change. Rounds of changes are included in every plan.</li>
<li><b>Launch.</b> I publish the site on your domain and show you how things work.</li>
</ul>`],
        ['What slows projects down', `<ul>
<li><b>Missing text.</b> The most common delay by far. Writing about your own business is harder than it looks.</li>
<li><b>Photos.</b> Waiting for “the perfect photos” can take months. Good phone photos in daylight are often enough to start.</li>
<li><b>Too many decision makers.</b> When three people must approve every colour, each round takes longer.</li>
<li><b>Changing the plan halfway.</b> Adding an online booking system after the design is done means redoing parts of it.</li>
</ul>`],
        ['How to get online faster', `<ul>
<li>Prepare a list of services with prices before you get in touch.</li>
<li>Take 10 to 20 photos of your work, premises or team.</li>
<li>Collect two or three websites you like and say what you like about them.</li>
<li>Start with a one-pager and grow later. A good small site online this month beats a perfect big one next year.</li>
</ul>`]
      ],
      faq: [
        ['Can a website be built in a few days?', 'A simple one-pager can be, if all the text and photos are ready and decisions are quick. Most projects take longer because gathering materials takes time, not the building itself.'],
        ['When does the timeline start?', 'When I have the materials I need: text, prices, photos and a logo if you have one. If something is missing, I help you put it together.']
      ]
    },
    {
      slug: 'google-business-profile-guide',
      title: 'How to get your business on Google Maps: a Google Business Profile guide',
      short: 'Set up your free Google profile step by step, and the details that help customers choose you.',
      desc: 'How to put your small business on Google Maps with a free Google Business Profile: setup, verification, what to fill in, reviews, and how it works with your website.',
      intro: 'When someone searches for a hair salon, a plumber or a café nearby, Google often shows a map with a few businesses before any website. Those listings come from Google Business Profiles. Creating one is free, and this guide walks you through it.',
      sections: [
        ['What a Google Business Profile is', `<p>It is your free business listing on Google Search and Google Maps. It can show your opening hours, phone number, address or service area, photos, reviews and a link to your website. You manage it yourself, from a browser or the Google Maps app.</p>`],
        ['Setting it up', `<ul>
<li>Go to google.com/business and sign in with a Google account. Use one you will keep, ideally a business account.</li>
<li>Enter your business name exactly as customers know it. Do not add keywords or city names that are not part of the real name.</li>
<li>Choose a main category that describes what you do, such as “Hair salon” or “Electrician”. You can add more categories later.</li>
<li>Add your address if customers come to you. If you visit customers instead, choose a service area and hide your address.</li>
<li>Add your phone number and website.</li>
</ul>`],
        ['Verification', `<p>Google has to confirm that the business is real and that you run it. Depending on your business and country, it may ask for a phone or email code, a short video showing your premises or tools, or a postcard with a code. Follow the steps it offers you. Until the profile is verified, it may not appear publicly.</p>`],
        ['What to fill in properly', `<ul>
<li><b>Opening hours</b>, including holidays. Wrong hours lead to angry reviews.</li>
<li><b>Photos</b>: outside, inside, your work and your team. Real photos beat stock images.</li>
<li><b>Services and prices</b>, if Google offers these fields for your category.</li>
<li><b>Description</b>: what you do, for whom, and what makes you different, in plain words.</li>
<li><b>The same name, address and phone number</b> as on your website and social profiles.</li>
</ul>`],
        ['Reviews', `<p>Ask happy customers for a review, for example with a short link or QR code from your profile. Reply to reviews, good and bad, calmly and briefly. Never buy reviews or write them yourself: it breaks Google’s rules and can get the profile suspended.</p>`],
        ['Why it works best with a website', `<p>The profile is great for being found nearby. The website is where people go next to see your full price list, examples of work and details that do not fit in a listing. Link the two to each other and keep the information identical in both places.</p>`]
      ],
      faq: [
        ['Is a Google Business Profile free?', 'Yes. Creating and managing the profile is free.'],
        ['Can I have a profile without a shop or office?', 'Yes. Businesses that visit their customers can set a service area and hide their address.'],
        ['Does the profile replace a website?', 'No. It helps people find you nearby, while a website holds your full information and examples of your work. They work best together.']
      ]
    },
    {
      slug: 'hair-salon-website',
      title: 'Website for a hair salon: what it needs to bring in clients',
      short: 'What clients look for on a salon website, how to handle bookings, and a real salon example.',
      desc: 'What a hair salon website needs: services and prices, booking options, photos, opening hours, reviews and Google basics, with a real salon website as an example.',
      intro: 'People choosing a new hairdresser want to see your work, know roughly what it costs and book without hassle. A salon website does not need to be big. It needs to answer those three things quickly, on a phone.',
      sections: [
        ['Services and prices', `<p>List your services in groups (cuts, colour, styling, treatments) with prices or “from” prices. Clients compare salons, and a clear price list removes the most common reason people hesitate to call.</p>`],
        ['Booking: pick what you will actually manage', `<ul>
<li><b>Call or text.</b> The simplest option. Big buttons that start a call or a text message on the phone are enough for many salons.</li>
<li><b>Booking request form.</b> The client picks a service and preferred time, and you confirm.</li>
<li><b>Full online booking system.</b> Useful for busy salons with several stylists, but only if someone keeps the calendar up to date.</li>
</ul>
<p>Choose the one that fits how you work today. A booking system you do not check is worse than a phone number.</p>`],
        ['Photos of your real work', `<p>Show cuts, colours and your salon space. Clients want to see your style, not stock photos of models. Ask clients for permission before you post photos of them.</p>`],
        ['Opening hours that are always right', `<p>Show opening hours clearly, and keep them current over holidays. A website can show whether you are open right now and handle special days, so clients do not stand in front of a closed door.</p>`],
        ['Trust and Google', `<ul>
<li>Real reviews from your clients, copied from Google with their names as shown there.</li>
<li>A Google Business Profile linked to the website, with the same hours and phone number.</li>
<li>Your address and a map, so new clients find you on the first visit.</li>
</ul>`],
        ['A real example', `<p>I built the website for <a href="../../work/nova/">Frizerski studio Nova</a>, a hair salon in Slovenia. The owner wanted an elegant site that matches her business card and bookings by phone or text only. The site shows services, a gallery, opening hours that know about holidays, and big call and text buttons on phones.</p>`]
      ],
      faq: [
        ['Does a hair salon need online booking?', 'Not always. Many salons do well with call and text buttons. Online booking helps when there are several stylists and someone keeps the calendar current.'],
        ['What is the best website size for a salon?', 'For most salons a one-page site is enough: services and prices, photos, hours, reviews and contact. With me that starts at {vizitka}.']
      ]
    },
    {
      slug: 'website-for-tradespeople',
      title: 'Website for tradespeople and builders: what actually brings calls',
      short: 'What customers check before they call a tradesperson, and how a simple site turns visits into calls.',
      desc: 'What a website for tradespeople and builders needs to bring in calls: services, work area, photos of real jobs, easy contact on phones, trust signals and Google basics.',
      intro: 'Someone with a leaking roof or a renovation plan wants to know three things: do you do this kind of job, do you work in my area, and can I trust you. A tradesperson’s website should answer all three before they finish scrolling.',
      sections: [
        ['Say exactly what you do', `<p>List your services in plain words, the way customers search for them: “roof repairs”, “bathroom renovation”, “prefab houses”. If one service brings most of your income, give it its own section or page.</p>`],
        ['Show where you work', `<p>State your work area clearly: the towns or region you cover. Customers outside your area save a call, and customers inside it know they are in the right place.</p>`],
        ['Photos of real jobs', `<p>Before and after photos of your own work are the strongest proof you can show. Phone photos are fine. Take them in daylight, keep the site tidy in the shot, and ask the customer before you publish photos of their home.</p>`],
        ['Make calling easy', `<ul>
<li>A call button that is always visible on phones, since most customers browse on one.</li>
<li>A text message option for people who prefer not to call.</li>
<li>A short line on what happens if you miss a call, for example that you call back the same day.</li>
</ul>`],
        ['Trust signals', `<ul>
<li>Your real name and a short story: who you are and how long you have done the work.</li>
<li>Company details if you are a registered business, which many countries require on a business website anyway.</li>
<li>Real reviews, copied from Google with permission. Never invented ones.</li>
</ul>`],
        ['Google basics', `<p>Set up a free Google Business Profile with a service area, link it to your site, and keep the same name and phone number everywhere. See the <a href="../google-business-profile-guide/">Google Business Profile guide</a> for the steps.</p>`]
      ],
      faq: [
        ['Do tradespeople really need a website?', 'If you want work from people who do not know you yet, it helps a lot. Customers check before they call, and a website with real photos and clear services wins over a business they cannot find.'],
        ['Is a one-page website enough for a tradesperson?', 'Usually yes: services, work area, photos of jobs, a few words about you and a call button. With me that starts at {vizitka}.']
      ]
    },
    {
      slug: 'domain-and-hosting-explained',
      date: '2026-12-31',
      title: 'Domain and hosting explained for small business owners',
      short: 'What a domain is, what hosting is, who should own them, and what they cost every year.',
      desc: 'Domain and hosting explained in plain words: what each one is, how to choose a domain name, why it must be registered in your name, HTTPS, email and yearly costs.',
      intro: 'Every website needs two things before anyone can visit it: an address and a place to live. The address is the domain, the place is the hosting. Neither is complicated, but a few decisions here matter for years, so it is worth five minutes to understand them.',
      sections: [
        ['The short version', `<ul>
<li><b>Domain</b>: the address people type, such as <i>yourbusiness.com</i>. You rent it by the year.</li>
<li><b>Hosting</b>: the computer (server) that stores your website and sends it to visitors. You also pay for it by the year or month.</li>
<li><b>HTTPS</b>: the padlock in the browser. It encrypts the connection between the visitor and your site. Today every site should have it.</li>
</ul>
<p>A useful picture: the domain is your street address, the hosting is the building, and the website is what is inside.</p>`],
        ['Choosing a domain name', `<ul>
<li>Use your business name, or as close to it as is free. People who hear your name should be able to guess the address.</li>
<li>Keep it short and easy to spell out loud. Avoid hyphens and numbers if you can.</li>
<li>Pick the ending that fits your customers: your country ending (such as .si, .de or .co.uk) if you work locally, .com if you work internationally. Some businesses register both.</li>
<li>Check that the name is not someone else’s trademark before you register it.</li>
</ul>`],
        ['Register the domain in your own name', `<p>This is the single most important point in this guide. The domain should be registered to you or your company, not to the person who builds your site. If it is in their name and you later part ways, getting your address back can be slow or impossible, and everything printed with that address (business cards, vans, invoices) points somewhere you do not control.</p>
<p>It is fine for your web developer to manage the technical settings for you. Ownership is a different thing: ask whose name is on the registration, and ask for it in writing.</p>`],
        ['What hosting does', `<p>Hosting keeps your website online day and night, delivers it quickly to visitors, and keeps it secure. For a small business site with a few pages, you do not need anything powerful. What matters is that it is reliable, has HTTPS, and that someone keeps it up to date.</p>
<p>Simple, fast sites without a heavy content system need very little server power, which keeps hosting cheap and leaves fewer things that can break or be hacked.</p>`],
        ['Email on your own domain', `<p>An address like <i>info@yourbusiness.com</i> looks more trustworthy than a free webmail address. Email usually runs as a separate service from the website, with its own small yearly or monthly fee. You can add it at any time, even years after the site launches.</p>`],
        ['What it costs every year', `<p>Domain prices depend on the ending and the registrar, and hosting depends on the provider. Watch for offers that are cheap in the first year and renew at a much higher price. With me, domain and hosting together are from {gostovanje} a year, including HTTPS, and the domain is registered in your name.</p>`],
        ['When you already have a domain', `<p>Keep it. An existing domain can be pointed to a new website without changing the address, so old business cards and links keep working. You only need access to the account where it is registered, or someone who has it.</p>`]
      ],
      faq: [
        ['Do I own my domain forever?', 'No. You rent it for a period, usually one year at a time, and renew it. If you forget to renew, it can expire and someone else can register it, so turn on automatic renewal.'],
        ['Can I move my website to another host later?', 'Yes. The domain stays yours and can be pointed to a different host. That is another reason to keep the domain registered in your own name.'],
        ['Is a free subdomain good enough?', 'An address like yourbusiness.some-builder.com works, but it looks less professional and is tied to that builder. A real domain costs little and stays with you.']
      ]
    },
    {
      slug: 'website-builder-vs-web-designer',
      date: '2026-12-31',
      title: 'Website builder or web designer: which is right for your business?',
      short: 'An honest comparison of doing it yourself with a builder and hiring someone, and when each one makes sense.',
      desc: 'Website builder or web designer? An honest comparison of cost, time, results and ownership for small businesses, with a simple way to decide which is right for you.',
      intro: 'I build websites for a living, so you might expect me to say you should always hire someone. You should not, always. For some businesses a website builder is the right call. This guide compares both options honestly so you can decide.',
      sections: [
        ['What a website builder is', `<p>A website builder is an online service where you pick a template, drag in your text and photos, and publish. You pay a monthly or yearly subscription, which usually includes hosting. You do the work yourself.</p>`],
        ['What hiring a web designer means', `<p>A web designer or freelancer plans, designs and builds the site for you, usually for a one-off price plus a small yearly amount for domain and hosting. You provide information about your business and give feedback. They handle the rest.</p>`],
        ['Cost: money versus time', `<ul>
<li><b>Builder</b>: lower cost up front, but a subscription for as long as the site exists. The biggest cost is your own time: learning the tool, writing, choosing photos, fixing the layout on phones.</li>
<li><b>Designer</b>: a higher one-off cost, then low running costs. With me a one-page site starts at {vizitka}, and domain and hosting from {gostovanje} a year.</li>
</ul>
<p>A fair comparison counts your hours too. If an evening of your time is worth more than an hour of a designer’s, hiring usually wins.</p>`],
        ['Result: template versus made for you', `<p>Builders have good templates, but thousands of other businesses use the same ones, and they are made to fit everyone. A designer builds around your business: what customers need to see first, how they contact you, what makes you different. The difference shows most on phones and in how quickly the site loads.</p>`],
        ['Ownership and moving later', `<p>On most builders, the site lives inside that service. If you stop paying or want to move, you usually cannot take the design with you, only your text and photos. With a hand-built site you can ask for the files, and the domain should be in your name either way.</p>`],
        ['When a builder is the better choice', `<ul>
<li>You enjoy doing it yourself and have the time.</li>
<li>Your budget is very small right now and you need something online this week.</li>
<li>You want to change the site daily, for example a shop with stock that changes constantly.</li>
</ul>`],
        ['When hiring someone is the better choice', `<ul>
<li>You would rather spend your time on your actual work.</li>
<li>You want the site to bring in customers, not just exist.</li>
<li>You care how you look next to competitors.</li>
<li>You want one person to call when something needs changing.</li>
</ul>`]
      ],
      faq: [
        ['Can I start with a builder and switch later?', 'Yes. Many businesses do. Keep your domain in your own name from the start so you can point it to the new site without changing the address.'],
        ['Is a website builder bad for Google?', 'Not by itself. What matters more is clear content, correct business information, a fast site and a linked Google Business Profile. Those can be done well or badly with either option.']
      ]
    }

  ]
};
