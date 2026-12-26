module.exports = {
  slug: "warehouse-management-system-development",
  title: "Warehouse Management System: What to Build",
  headline: "Warehouse Management System Development: Receiving, Bins, Picking and Dispatch",
  shortTitle: "Warehouse management system",
  description: "Planning a warehouse management system: receiving, bin locations, barcode scanning, picking, packing, cycle counts and ERP connections.",
  keywords: ["warehouse management system development","custom wms","warehouse software with barcode","picking and packing software"],
  category: "Business Software",
  badge: "BUSINESS SOFTWARE",
  readMinutes: 4,
  published: "2026-12-26",
  icon: "doc",
  lead: "A warehouse system answers two questions all day: where is it, and what should this person do next. If either answer is wrong, people stop looking at the screen and start walking the aisles.",
  cardDesc: "Receiving, bin locations, scanning, picking, counts and integrations for a warehouse system.",
  cta: {"title":"Stock in the system does not match the shelf?","text":"Describe how goods move today, and we will find the step where records break.","button":"Book a free 30-minute call"},
  endCta: {"title":"Building for logistics?","text":"After a short call you get a clear written proposal within 24 hours, covering scope, team and timeline.","service":{"href":"/industries/logistics","label":"See logistics software development"}},
  related: ["inventory-management-software-development","how-to-build-a-courier-delivery-app","manufacturing-erp-software-development"],
  faq: [
    [
        "How is a WMS different from inventory software?",
        "Inventory software tracks quantities and value. A warehouse system also tracks where each item is stored and directs the work of receiving, putting away, picking and dispatching."
    ],
    [
        "Do I need barcodes?",
        "Barcodes or similar codes are the practical way to keep records accurate. If supplier goods have none, you can print labels at receiving."
    ],
    [
        "Can it work on phones?",
        "Often yes. Android phones or handheld scanners work well. Test screen size, scanning speed and battery over a full shift."
    ],
    [
        "Should it connect to our ERP?",
        "Usually. The ERP holds orders and accounts, and the warehouse system reports what was received, picked and shipped. Decide which system owns each figure."
    ],
    [
        "How long does a first version take?",
        "Receiving, bin locations, scanning and picking for one warehouse can usually be working in about 4 weeks. Integrations and multi warehouse rules take longer."
    ]
],
  body: `
<p>
  When stock figures disagree with shelves, the cause is rarely dishonesty. It is usually a step that happens before anyone records it. A good system makes recording the easiest way to do the step.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>Label locations first, scan at every movement, count a little every day and integrate with one clear owner for each number.</p>
</div>

<h2 id="flow">The warehouse flow</h2>

<table>
  <thead>
    <tr><th>Step</th><th>Scan</th><th>Common failure</th></tr>
  </thead>
  <tbody>
    <tr><td>Receiving</td><td>Item and quantity</td><td>Short or damaged goods not noted</td></tr>
    <tr><td>Put away</td><td>Item and bin</td><td>Left in the aisle</td></tr>
    <tr><td>Picking</td><td>Bin and item</td><td>Wrong variant</td></tr>
    <tr><td>Packing</td><td>Order and item</td><td>Missing piece</td></tr>
    <tr><td>Dispatch</td><td>Parcel and vehicle</td><td>Left behind</td></tr>
  </tbody>
</table>

<h2 id="locations">Locations come first</h2>

<p>
  Name every rack, level and bin with a readable code and label it. Without this, software cannot direct anyone. Fast moving items belong near dispatch. If you use supplier or product identifiers, standards from GS1 are widely used for barcodes.
</p>

{{cta}}

<h2 id="features">Features for version one</h2>

<ul>
  <li><strong>Guided put away</strong> suggesting a bin.</li>
  <li><strong>Pick lists in walking order,</strong> with batch picking later.</li>
  <li><strong>Batch and expiry rules</strong> where goods need them.</li>
  <li><strong>Cycle counts</strong> so you do not close the warehouse to count.</li>
  <li><strong>Offline scanning</strong> where signal is weak between racks.</li>
</ul>

<h2 id="documents">Dispatch paperwork</h2>

<p>
  In India, goods movement may need an e-way bill through the <a href="https://ewaybillgst.gov.in" target="_blank" rel="noopener">GST e-way bill system</a>. Confirm when it applies to you, and let the system prepare the data so dispatch is not held up by retyping.
</p>

<h2 id="test">Test these on the floor</h2>

<p>
  Receive more than the order says, pick from an empty bin, scan the wrong item, lose signal mid pick and return goods from a customer. Then time a normal pick against today's method. My <a href="/blog/inventory-management-software-development">inventory guide</a> covers the valuation side.
</p>

<h2 id="counts">Cycle counting that works</h2>

<p>
  An annual stock count tells you that records were wrong, but not when or why. Counting a few locations every day does better. Let the system choose them: fast movers more often, bins that recently went negative first and high value items on a fixed cycle. When a count differs, record a reason before adjusting.
</p>

<table>
  <thead>
    <tr><th>Reason</th><th>Likely fix</th></tr>
  </thead>
  <tbody>
    <tr><td>Picked but not scanned</td><td>Make the scan the only way to confirm</td></tr>
    <tr><td>Put in wrong bin</td><td>Scan the bin at put away</td></tr>
    <tr><td>Damaged and removed</td><td>A quick damage entry at the spot</td></tr>
    <tr><td>Supplier short shipped</td><td>Count at receiving before accepting</td></tr>
  </tbody>
</table>

<h2 id="rollout">Switching over safely</h2>

<ol>
  <li>Label locations and clean the item list.</li>
  <li>Count one zone and load opening stock.</li>
  <li>Run that zone on the new system for two weeks.</li>
  <li>Compare records with the shelf each day.</li>
  <li>Move the next zone once the differences are understood.</li>
</ol>

<p>
  Going zone by zone means one bad assumption affects one corner of the warehouse, and the first team trained can help train the next. Keep the old records readable until the accounts team has closed a month on the new figures.
</p>

<h2 id="effort">What changes the effort and timeline</h2>

<p>
  Warehouse projects grow with variety more than with floor area. These factors move the estimate.
</p>

<ul>
  <li><strong>Item variety:</strong> batches, serial numbers and units of measure each add rules.</li>
  <li><strong>Integrations:</strong> ERP, ecommerce channels and courier systems all need testing with real data.</li>
  <li><strong>Hardware:</strong> scanners and label printers behave differently and should be chosen early.</li>
  <li><strong>Several warehouses:</strong> transfers and stock in transit need their own records.</li>
  <li><strong>Picking method:</strong> wave or zone picking is more complex than one order at a time.</li>
</ul>

<p>
  A walk through the warehouse teaches more than any document. If a visit is not possible, record a short video of receiving and picking. It shows where goods wait without a record, which is usually the first thing worth fixing.
</p>

<p>
  We usually have a focused first version working in about 4 weeks, and every build carries a 60-day warranty after launch. To get a feel for your own timeline, try the <a href="/tools/app-cost-calculator">app timeline calculator</a>, read the <a href="/project-costs">project cost guide</a>, or look at how we work at <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>. If you already have a warehouse process in mind, send it across and I will tell you what belongs in version one.
</p>
`,
};
