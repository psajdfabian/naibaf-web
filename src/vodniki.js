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
    }
  ]
};
