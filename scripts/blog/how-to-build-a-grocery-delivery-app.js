module.exports = {
  slug: "how-to-build-a-grocery-delivery-app",
  title: "How to Build a Grocery Delivery App",
  headline: "How to Build a Grocery Delivery App: Catalogue, Stock, Slots and Delivery",
  shortTitle: "Build a grocery delivery app",
  description: "How to build a grocery delivery app: single store or marketplace, live stock, substitutions, delivery slots, the picker app, payments and launch.",
  keywords: ["how to build a grocery delivery app","grocery delivery app development","online grocery app","grocery app for supermarket"],
  category: "Industry Guides",
  badge: "INDUSTRY GUIDE",
  readMinutes: 5,
  published: "2026-12-26",
  icon: "doc",
  lead: "Grocery orders are unlike other ecommerce orders: forty small items, stock that changes by the hour and a customer who wants it at a particular time. Here is how I plan a grocery delivery app so the promise on the screen matches what arrives at the door.",
  cardDesc: "Single store or marketplace, live stock, substitutions, delivery slots, picker app and payments for a grocery delivery app.",
  cta: {"title":"Planning a grocery app?","text":"Tell me whether you run a store, a chain or a marketplace idea, and we will map the first version together.","button":"Book a free 30-minute call"},
  endCta: {"title":"Building for online retail?","text":"After a short call you get a clear written proposal within 24 hours, covering scope, team and timeline.","service":{"href":"/industries/ecommerce","label":"See ecommerce development"}},
  related: ["how-to-build-a-quick-commerce-app","how-to-build-a-food-delivery-app","inventory-management-software-development"],
  faq: [
    [
        "What apps does a grocery delivery business need?",
        "Usually four: a customer app or website, a picker app or screen for packing orders, a delivery app for riders and an admin panel for catalogue, prices, stock, slots and refunds. A small store can start with the customer app and admin panel and handle picking on the same screen."
    ],
    [
        "How is this different from a quick commerce app?",
        "Quick commerce is built around very short delivery from small local hubs with a limited range. A grocery delivery app usually offers a wider range from a supermarket or store and lets customers choose a delivery slot."
    ],
    [
        "How do you handle items that are out of stock?",
        "Show stock from the same system the store sells from, and let the customer choose in advance what happens to a missing item: replace it with a similar one, refund it or call first. The picker records the change and the bill adjusts before delivery."
    ],
    [
        "Do I need a food licence for a grocery app in India?",
        "Selling food in India generally needs FSSAI registration or a licence, and that applies to online sellers too. Check the requirement for your model with FSSAI or a consultant before launch."
    ],
    [
        "How long does it take to build one?",
        "A focused first version for one store with ordering, slots, payments and an admin panel can usually be working in about 4 weeks. Multi-store marketplaces, route planning and loyalty features come in later releases."
    ]
],
  body: `
<p>
  Most people who ask me for a grocery app already sell groceries. They have a shop, a chain or a distribution business, and customers are messaging orders on WhatsApp. That is a good starting point, because the hard part of grocery is operations and you already know it.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>Decide between your own store and a marketplace, connect the app to real stock, offer delivery slots you can keep, give pickers a simple screen and settle substitutions before the first order.</p>
</div>

<h2 id="model">Choose the model first</h2>

<table>
  <thead>
    <tr><th>Model</th><th>You control</th><th>Watch out for</th></tr>
  </thead>
  <tbody>
    <tr><td>Your own store or chain</td><td>Stock, price, packing and delivery</td><td>You have to bring the customers</td></tr>
    <tr><td>Marketplace of local stores</td><td>The app and the order flow</td><td>Stock accuracy across many shops</td></tr>
    <tr><td>Subscription for daily items</td><td>Predictable routes and volumes</td><td>Pausing, skipping and billing rules</td></tr>
  </tbody>
</table>

<h2 id="catalogue">Catalogue and stock are the product</h2>

<p>
  A grocery catalogue has units, pack sizes, brands and variants. Get this structure right early: rice in 1 kg and 5 kg packs is one product with two variants, and loose vegetables are sold by weight with a final price that can differ slightly after weighing. Connect the app to your billing or <a href="/blog/inventory-management-software-development">inventory system</a> so customers do not order what the shelf no longer has.
</p>

<h2 id="features">Features for version one</h2>

<ul>
  <li><strong>Fast reordering.</strong> Past orders and a saved list matter more than a clever home screen.</li>
  <li><strong>Search that forgives.</strong> Local names, spelling variations and category browsing.</li>
  <li><strong>Delivery slots with limits.</strong> Stop accepting a slot once your pickers and riders are full.</li>
  <li><strong>Substitution choices.</strong> Replace, refund or call, chosen at checkout.</li>
  <li><strong>Payments.</strong> UPI, cards and cash on delivery, with partial refunds for missing items. My guide to <a href="/blog/upi-payment-integration-for-apps">UPI integration</a> covers the details.</li>
  <li><strong>Order status.</strong> Packed, out for delivery and delivered, with a notification at each step.</li>
</ul>

{{cta}}

<h2 id="operations">The picker and rider side</h2>

<p>
  The customer app gets the attention, but margins are decided in picking. Sort the pick list by aisle, scan items where barcodes exist and record every substitution in the app. Riders need the address, a map, the amount to collect and a way to mark a failed delivery. Route help using <a href="https://developers.google.com/maps" target="_blank" rel="noopener">Google Maps Platform</a> is enough at the start.
</p>

<h2 id="rules">Licences and rules</h2>

<p>
  Food sellers in India need to check registration or licensing with <a href="https://www.fssai.gov.in" target="_blank" rel="noopener">FSSAI</a>. Show pack details, prices with taxes and your refund rules clearly, and collect only the personal data you need to deliver.
</p>

<h2 id="money">Where a grocery order makes or loses money</h2>

<p>
  Before design, write down what happens to one typical order. You earn the margin on the goods, plus any delivery fee. You spend on picking time, packing, the rider, payment charges, spoiled items and refunds. The app can improve several of these, but only if it records them.
</p>

<table>
  <thead>
    <tr><th>Cost or leak</th><th>What the app can do</th></tr>
  </thead>
  <tbody>
    <tr><td>Slow picking</td><td>Sorted pick lists and barcode scanning</td></tr>
    <tr><td>Half empty rider trips</td><td>Slot limits and grouping orders by area</td></tr>
    <tr><td>Refunds for missing items</td><td>Live stock and substitution choices</td></tr>
    <tr><td>Small unprofitable orders</td><td>Minimum order value and a fee you can change</td></tr>
    <tr><td>Cash mismatches</td><td>Amount to collect on the rider screen and daily settlement</td></tr>
  </tbody>
</table>

<h2 id="data">Questions to settle before the build</h2>

<ol>
  <li>Where does the product list live today, and who keeps prices and stock current?</li>
  <li>Which areas will you deliver to, and how far is too far?</li>
  <li>Which items are sold by weight, and how will the final price be agreed?</li>
  <li>Who answers the phone when an order goes wrong, and what can that person refund?</li>
  <li>What happens on festival days when orders double?</li>
</ol>

<h2 id="mistakes">Mistakes I would avoid</h2>

<p>
  Do not load thousands of products with no photos or units and call it a launch; a smaller, accurate catalogue sells better. Do not offer delivery times you cannot staff. And do not build your own route engine at the start. Run a pilot in one area for a few weeks, watch which orders cause calls, and let that list set the next release.
</p>

<h2 id="test">Test these before launch</h2>

<p>
  A demo with five products always works. Test with your real catalogue and a full evening of orders, and try to break the awkward cases.
</p>

<ul>
  <li><strong>Weighed items:</strong> order vegetables, change the packed weight and check the final bill and refund.</li>
  <li><strong>Last unit:</strong> let two customers try to buy the same remaining pack.</li>
  <li><strong>Full slot:</strong> confirm the slot closes when capacity is reached.</li>
  <li><strong>Failed payment:</strong> check that no order goes to the picker and no money is left hanging.</li>
  <li><strong>Cancelled after picking:</strong> see what happens to stock and to the refund.</li>
  <li><strong>Poor network:</strong> open the rider app in a lift or a basement.</li>
</ul>

<p>
  Ask staff to run these, not only developers. The people who pack orders notice problems that nobody at a desk will think of, and they are the ones who must trust the screen on a busy day.
</p>

<p>
  We usually have a focused first version working in about 4 weeks, and every build carries a 60-day warranty after launch. To get a feel for your own timeline, try the <a href="/tools/app-cost-calculator">app timeline calculator</a>, read the <a href="/project-costs">project cost guide</a>, or look at how we work at <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>. If you already have a store or a catalogue in mind, send it across and I will tell you what belongs in version one.
</p>
`,
};
