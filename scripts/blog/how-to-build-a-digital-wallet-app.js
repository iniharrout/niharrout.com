module.exports = {
  slug: "how-to-build-a-digital-wallet-app",
  title: "How to Build a Digital Wallet App",
  headline: "How to Build a Digital Wallet App: Licensing, Ledger, Security and Payments",
  shortTitle: "Build a digital wallet app",
  description: "How to build a digital wallet app: the licence question, a reliable ledger, KYC, UPI and card payments, fraud controls and what to launch first.",
  keywords: ["how to build a digital wallet app","e wallet app development","prepaid wallet app india","wallet app features"],
  category: "Industry Guides",
  badge: "INDUSTRY GUIDE",
  readMinutes: 4,
  published: "2026-12-26",
  icon: "doc",
  lead: "A wallet holds money, or the promise of money, so it is judged by a different standard from most apps. The first question is not about screens. It is whether you are allowed to hold that balance at all. Here is the order I work through it.",
  cardDesc: "Licensing, ledger design, KYC, payments and fraud controls to settle before building a wallet app.",
  cta: {"title":"Exploring a wallet or payments product?","text":"Bring the use case, and we will work out what needs a licensed partner and what you can build.","button":"Book a free 30-minute call"},
  endCta: {"title":"Building for fintech?","text":"After a short call you get a clear written proposal within 24 hours, covering scope, team and timeline.","service":{"href":"/industries/fintech","label":"See fintech app development"}},
  related: ["how-to-build-a-fintech-app-in-india","upi-payment-integration-for-apps","mobile-app-security-checklist"],
  faq: [
    [
        "Can any company launch a wallet in India?",
        "No. A stored value wallet is a prepaid payment instrument, and issuing one needs authorisation from the Reserve Bank of India. Many products work with a licensed issuer instead. Take legal advice before you design."
    ],
    [
        "What is the difference between a wallet and a UPI app?",
        "A wallet holds a prepaid balance. A UPI app moves money directly between bank accounts and works through banks and the rules set by NPCI. The licensing and the technical integration differ."
    ],
    [
        "Why does a wallet need a ledger?",
        "Every movement has to be recorded as entries that add up, so a balance can always be explained. Updating a single balance number is where money goes missing when requests fail or repeat."
    ],
    [
        "Do I have to handle card data?",
        "Avoid it. Use a payment gateway that collects card details, which reduces your obligations under the card industry security standard, though it does not remove them entirely."
    ],
    [
        "How long does a first version take?",
        "A closed use case on top of a licensed partner can start working in test mode in about 4 weeks. Going live depends on partner approval, compliance review and security testing, which take longer."
    ]
],
  body: `
<p>
  Wallet ideas I hear are often really something else: store credit for a chain, earnings for delivery partners or a balance for a campus canteen. Naming the exact use case decides most of what follows, including how much regulation applies.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>Settle the licence and partner question first, record money in a ledger, make every payment request safe to repeat and test failure cases harder than success cases.</p>
</div>

<h2 id="licence">The licence question</h2>

<table>
  <thead>
    <tr><th>Use case</th><th>Likely route</th><th>Check with</th></tr>
  </thead>
  <tbody>
    <tr><td>Credit usable only at your own store</td><td>A closed system with limited use</td><td>A lawyer, against current RBI directions</td></tr>
    <tr><td>Balance usable at other merchants</td><td>A licensed prepaid instrument issuer</td><td>The issuer and the <a href="https://www.rbi.org.in" target="_blank" rel="noopener">Reserve Bank of India</a></td></tr>
    <tr><td>Bank to bank payments</td><td>UPI through a bank or aggregator</td><td>Your payment partner</td></tr>
  </tbody>
</table>

<h2 id="ledger">Design the ledger before the screens</h2>

<ul>
  <li><strong>Double entry records</strong> so money always comes from somewhere and goes somewhere.</li>
  <li><strong>Idempotency keys</strong> so a repeated tap or retried request is charged once.</li>
  <li><strong>Pending states</strong> for payments the bank has not confirmed yet.</li>
  <li><strong>Daily reconciliation</strong> between your records and the partner statement.</li>
</ul>

{{cta}}

<h2 id="security">Identity, fraud and security</h2>

<p>
  Expect identity checks, limits by verification level, device binding, alerts for unusual activity and a way to freeze an account. Card handling brings <a href="https://www.pcisecuritystandards.org" target="_blank" rel="noopener">PCI DSS</a> duties. Arrange an independent security test before real money moves, and keep access to production data narrow and logged.
</p>

<h2 id="first">What to launch first</h2>

<p>
  Pick one flow: add money, pay one kind of merchant and see a clear history with refunds. Rewards, transfers and credit add rules and risk, so bring them in once the basics reconcile cleanly every day. My <a href="/blog/how-to-build-a-fintech-app-in-india">fintech app guide</a> covers the wider picture.
</p>

<h2 id="failures">Design for the failures</h2>

<p>
  Payments fail in the middle far more often than people expect. Each case needs a defined outcome and a message the user understands.
</p>

<table>
  <thead>
    <tr><th>What happens</th><th>What the system should do</th></tr>
  </thead>
  <tbody>
    <tr><td>Money left the bank but no confirmation arrived</td><td>Hold as pending, query the partner, then credit or reverse</td></tr>
    <tr><td>User taps pay twice</td><td>Treat both as one request</td></tr>
    <tr><td>Confirmation arrives twice</td><td>Ignore the repeat safely</td></tr>
    <tr><td>Merchant cancels after payment</td><td>Create a refund entry linked to the original</td></tr>
    <tr><td>Partner is down</td><td>Stop new payments clearly and keep history visible</td></tr>
  </tbody>
</table>

<h2 id="support">Support tools are part of the product</h2>

<p>
  When money is involved, people call. Staff need to search a transaction, see every step it went through, start a refund with approval and freeze an account. They should never be able to edit a balance by hand. Corrections are new ledger entries with a reason and a name.
</p>

<h2 id="before">Questions to settle before the build</h2>

<ol>
  <li>Who is the licensed partner, and have you seen their technical documents and test environment?</li>
  <li>What are the limits per transaction, day and month at each verification level?</li>
  <li>Can a user withdraw a balance, and how long does it take?</li>
  <li>Where is data stored, and who can access it?</li>
  <li>What is the plan if the partner relationship ends?</li>
</ol>

<h2 id="test">Test these before real money</h2>

<p>
  Use the partner test environment and force every failure on purpose. A wallet that only works when everything goes right is not ready.
</p>

<ul>
  <li><strong>Timeout:</strong> cut the connection after payment is sent and check the final state.</li>
  <li><strong>Double tap:</strong> press pay twice and confirm one charge.</li>
  <li><strong>Limits:</strong> try one rupee over each limit.</li>
  <li><strong>Refund:</strong> partial and full, and confirm the history explains both.</li>
  <li><strong>Lost phone:</strong> block the device and sign in on another.</li>
  <li><strong>Reconciliation:</strong> compare a full day of test entries with the partner statement.</li>
</ul>

<p>
  Keep these as automated tests where possible and run them before every release. Arrange the independent security review early enough to fix what it finds, rather than the week before launch.
</p>

<p>
  We usually have a focused first version working in about 4 weeks, and every build carries a 60-day warranty after launch. To get a feel for your own timeline, try the <a href="/tools/app-cost-calculator">app timeline calculator</a>, read the <a href="/project-costs">project cost guide</a>, or look at how we work at <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>. If you already have a payment use case in mind, send it across and I will tell you what belongs in version one.
</p>
`,
};
