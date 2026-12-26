module.exports = {
  slug: "how-to-build-a-pos-system",
  title: "How to Build a POS System for Retail",
  headline: "How to Build a POS System: Billing, Stock, Offline Use and Hardware",
  shortTitle: "Build a POS system",
  description: "How to build a POS system: fast billing, barcode and printer support, offline operation, stock sync, multiple stores, taxes and reporting.",
  keywords: ["how to build a pos system","pos software development","custom point of sale system","retail billing software development"],
  category: "Business Software",
  badge: "BUSINESS SOFTWARE",
  readMinutes: 4,
  published: "2026-12-26",
  icon: "doc",
  lead: "A point of sale system is judged at the busiest moment of the day, with a queue waiting and the network down. If billing stays quick then, people will forgive a lot elsewhere. This is how to plan one.",
  cardDesc: "Fast billing, hardware, offline use, stock sync and reporting for a custom POS system.",
  cta: {"title":"Outgrown your billing software?","text":"Show me where it slows you down, and we will see whether to extend, replace or connect it.","button":"Book a free 30-minute call"},
  endCta: {"title":"Building retail software?","text":"After a short call you get a clear written proposal within 24 hours, covering scope, team and timeline.","service":{"href":"/industries/ecommerce","label":"See ecommerce and retail development"}},
  related: ["inventory-management-software-development","offline-first-mobile-app-development","erp-vs-crm-difference"],
  faq: [
    [
        "When is a custom POS worth it?",
        "When your selling rules do not fit standard products, when you run several stores with a shared catalogue and offers, or when the POS must work closely with your own app, warehouse or ERP."
    ],
    [
        "What hardware does it need to support?",
        "Commonly barcode scanners, receipt printers, cash drawers, weighing scales and payment terminals. Choose the models early and test with the real devices, because drivers differ."
    ],
    [
        "How does offline billing work?",
        "The device keeps the catalogue, prices and new bills locally and syncs when the connection returns. Rules are needed for stock and numbering so two counters do not clash."
    ],
    [
        "Should it be a web app, Windows app or Android app?",
        "It follows the hardware and the counter. A web app is easy to update, while native or desktop builds can give better device support and offline behaviour."
    ],
    [
        "How long does a first version take?",
        "Billing, a product catalogue, printing, scanning and a daily report for one store can usually be working in about 4 weeks. Multi store, loyalty and integrations come after."
    ]
],
  body: `
<p>
  Retailers rarely ask for a POS because they want new software. They ask because something is awkward: offers that the current tool cannot express, stock that differs between stores or a month end spent copying figures into another system.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>Make billing fast with a keyboard and scanner, keep selling when offline, treat stock changes as records and test on the actual counter hardware.</p>
</div>

<h2 id="billing">Billing speed</h2>

<p>
  Watch a cashier for ten minutes and count the actions per bill. Scanning, quantity changes, discounts, split payment and returns should each take as few steps as possible, with no page loading between them.
</p>

<h2 id="scope">Scope by release</h2>

<table>
  <thead>
    <tr><th>Release</th><th>Includes</th></tr>
  </thead>
  <tbody>
    <tr><td>First</td><td>Catalogue, billing, scanner and printer, payments, daily summary</td></tr>
    <tr><td>Second</td><td>Stock movements, purchases, returns, user roles</td></tr>
    <tr><td>Third</td><td>Multiple stores, transfers, offers, loyalty, accounting export</td></tr>
  </tbody>
</table>

<h2 id="offline">Offline and sync</h2>

<p>
  Assume the connection will fail. Give each counter its own bill number series, queue records safely and make syncing repeatable without duplicates. My <a href="/blog/offline-first-mobile-app-development">offline first guide</a> explains the pattern.
</p>

{{cta}}

<h2 id="tax">Taxes and invoices</h2>

<p>
  In India, bills need correct GST details, and businesses covered by e invoicing must generate invoices through the <a href="https://einvoice1.gst.gov.in" target="_blank" rel="noopener">GST e invoice portal</a>. Ask your accountant which rules apply to you and build tax rates as settings, not code.
</p>

<h2 id="security">Control and audit</h2>

<ul>
  <li><strong>Permissions</strong> for price changes, voids and refunds.</li>
  <li><strong>Shift opening and closing</strong> with cash counts.</li>
  <li><strong>Backups</strong> you have actually restored once.</li>
</ul>

<p>
  A POS often grows towards a wider system, so keep its data easy to share with inventory and accounts. Our guide on <a href="/blog/inventory-management-software-development">inventory management software</a> is a useful next read.
</p>

<h2 id="data">Get the data model right</h2>

<p>
  Most POS trouble later comes from shortcuts in the data. Keep these separate from the start.
</p>

<table>
  <thead>
    <tr><th>Record</th><th>Why it matters</th></tr>
  </thead>
  <tbody>
    <tr><td>Product and variant</td><td>Size, colour and pack need their own stock and barcode</td></tr>
    <tr><td>Price list</td><td>Prices differ by store, date or customer type</td></tr>
    <tr><td>Stock movement</td><td>Every sale, purchase, return and transfer explains the balance</td></tr>
    <tr><td>Bill and payment</td><td>One bill can have several payment methods</td></tr>
    <tr><td>User and shift</td><td>Shows who sold what and who held the cash</td></tr>
  </tbody>
</table>

<h2 id="migrate">Moving from the old system</h2>

<ol>
  <li>Export products, prices, customers and opening stock.</li>
  <li>Clean duplicates and missing barcodes before import.</li>
  <li>Count stock physically on the switch date.</li>
  <li>Run one counter on the new system before the rest.</li>
  <li>Keep the old data readable for returns and accounts.</li>
</ol>

<h2 id="mistakes">Mistakes I would avoid</h2>

<p>
  Do not allow bills to be edited after printing; use returns and credit notes. Do not store a stock figure that code overwrites; calculate it from movements. And do not treat printing as an afterthought, because receipt layout and printer behaviour take real testing on site.
</p>

<h2 id="test">Test these at the real counter</h2>

<p>
  Use the actual scanner, printer and cash drawer, with your own products.
</p>

<ul>
  <li><strong>Unknown barcode:</strong> the cashier can add or search without leaving the bill.</li>
  <li><strong>Power cut:</strong> restart and check the open bill is not lost or duplicated.</li>
  <li><strong>Offline day:</strong> sell for hours without a connection, then sync.</li>
  <li><strong>Return:</strong> refund one item from a bill with a discount applied.</li>
  <li><strong>Two counters:</strong> sell the same last item on both.</li>
  <li><strong>Shift close:</strong> compare counted cash with the system figure.</li>
</ul>

<p>
  Time a ten item bill and compare it with the current method. If the new system is slower at the one task done hundreds of times a day, no amount of reporting will make staff like it.
</p>

<p>
  We usually have a focused first version working in about 4 weeks, and every build carries a 60-day warranty after launch. To get a feel for your own timeline, try the <a href="/tools/app-cost-calculator">app timeline calculator</a>, read the <a href="/project-costs">project cost guide</a>, or look at how we work at <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>. If you already have a counter process in mind, send it across and I will tell you what belongs in version one.
</p>
`,
};
