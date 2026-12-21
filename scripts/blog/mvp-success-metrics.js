module.exports = {
  slug: 'mvp-success-metrics',
  title: 'MVP Success Metrics: What to Measure Before You Build',
  headline: 'MVP Success Metrics: How to Decide What Success Looks Like Before You Build',
  shortTitle: 'MVP success metrics',
  description: 'How to pick MVP success metrics before you build: one core metric, a few signals, the events to track and the numbers that tell you to grow or change.',
  keywords: ['mvp success metrics', 'how to measure mvp success', 'mvp kpis', 'metrics for an mvp', 'mvp analytics events'],
  category: 'Product Strategy',
  badge: 'PRODUCT STRATEGY',
  readMinutes: 8,
  published: '2026-12-21',
  icon: 'doc',
  lead: 'Most founders can tell me what their MVP should do. Far fewer can tell me how they will know it worked. Without that answer, launch day turns into a debate about opinions, and the next round of budget goes to whoever argues loudest. Deciding your success metrics before you build is cheap, and it changes what you build.',
  cardDesc: 'Pick one core metric, a few supporting signals and the events to track, so your MVP launch gives you an answer instead of an argument.',
  cta: { title: 'Not sure what your MVP should prove?', text: 'Book a free 30-minute call. Tell me the idea and who it is for, and I will help you pick the one number your first release needs to move.', button: 'Book a free 30-minute call' },
  endCta: { title: 'Want an MVP built around a clear goal?', text: 'We write the success metrics and tracking plan into the PRD, ship a first working version in about 4 weeks and cover the launch with a 60-day warranty.', service: { href: '/services/product-strategy-prd/mvp-development', label: 'See MVP development' } },
  related: ['product-roadmap-after-mvp', 'what-is-a-prd-how-to-write-a-product-requirements-document', 'how-to-validate-a-startup-idea'],
  faq: [
    ['What are the most important metrics for an MVP?', 'One core metric that shows users got real value, usually a repeat action such as a second order, a second booking or a weekly active team. Add two or three supporting signals for activation, retention and willingness to pay. Downloads and sign-ups alone tell you about marketing, not about the product.'],
    ['When should I decide on MVP success metrics?', 'Before development starts, ideally while writing the PRD. The metric decides which events the team must track, and tracking added after launch cannot recover the data you missed in the first weeks.'],
    ['How do I set a target number if I have no data?', 'Write a reasoned guess and the logic behind it, for example the share of pilot users you expect to return within two weeks. Treat it as a line in the sand, not a forecast. What matters is that you agreed on it before seeing the results.'],
    ['How long should I measure an MVP before deciding?', 'Long enough for your core action to repeat at its natural pace. A daily habit app can show a pattern in a few weeks; a product used once a month needs a few cycles. Set the review date before launch so you do not keep extending it.'],
    ['Which analytics tool should an MVP use?', 'Any mainstream tool that records named events with properties is enough at MVP stage, such as Google Analytics 4 or Firebase Analytics for mobile apps. The event plan matters far more than the tool, so write the events down first and choose the tool second.'],
  ],
  body: `
<p>
  Here is a launch I have seen play out more than once. The MVP goes live, a few hundred people sign up, and the team celebrates. Two weeks later nobody can say whether it worked. Sign-ups look fine, but nobody tracked whether those people came back, finished the main task or would pay. The founder now has to decide on the next round of spending with almost no evidence.
</p>
<p>
  The fix is not more analytics. It is deciding, before a single screen is built, what the MVP has to prove and which number will show it. This guide walks through how I do that with founders at Creuto. It fits inside your <a href="/blog/what-is-a-prd-how-to-write-a-product-requirements-document">PRD</a> and usually takes an afternoon.
</p>

<div class="blog-callout">
  <h4>The principle</h4>
  <p>
    An MVP is an experiment. An experiment without a success measure agreed in advance is just a launch, and almost any launch can be argued to be a success afterwards.
  </p>
</div>

<h2 id="start-with-the-question">1. Start with the question the MVP must answer</h2>
<p>
  Every MVP exists to reduce one big risk. Write that risk as a question before you think about numbers. Common ones are:
</p>
<ul>
  <li><strong>Will people use it more than once?</strong> The value risk. Most consumer and SaaS MVPs live or die here.</li>
  <li><strong>Will they pay for it?</strong> The pricing risk, common for B2B tools and marketplaces.</li>
  <li><strong>Can we deliver it reliably?</strong> The operations risk, for products with a physical or service side, such as delivery or bookings.</li>
  <li><strong>Can we reach these users at a sensible cost?</strong> The distribution risk.</li>
</ul>
<p>
  Pick one as the main question. If you try to answer all four with a first release, the scope grows and none of the answers are clear. If you are still testing whether the problem is real at all, you may not need software yet; my guide on <a href="/blog/how-to-validate-a-startup-idea">how to validate a startup idea</a> covers cheaper tests.
</p>

<h2 id="one-core-metric">2. Choose one core metric</h2>
<p>
  Your core metric is the single number that answers the main question. A good one has four qualities:
</p>
<ul>
  <li><strong>It reflects value to the user,</strong> not effort from your marketing. A completed second booking beats a page view.</li>
  <li><strong>It involves repetition.</strong> One use can come from curiosity. A second or third use is a signal.</li>
  <li><strong>It moves within your measurement window.</strong> If the action happens once a year, you will not learn anything in a month.</li>
  <li><strong>The team can influence it</strong> through product changes, so it guides the next decision.</li>
</ul>
<p>
  Some examples by product type:
</p>
<table>
  <thead>
    <tr><th>Product type</th><th>Weak metric</th><th>Stronger core metric</th></tr>
  </thead>
  <tbody>
    <tr><td>Quick commerce or delivery app</td><td>App installs</td><td>Customers who place a second order within 14 days</td></tr>
    <tr><td>Booking app (salon, events, services)</td><td>Accounts created</td><td>Users who complete a second booking</td></tr>
    <tr><td>B2B SaaS tool</td><td>Free trial sign-ups</td><td>Teams that use the core feature in three separate weeks</td></tr>
    <tr><td>Marketplace</td><td>Listings added</td><td>Listings that receive a completed transaction</td></tr>
    <tr><td>Internal business software</td><td>Logins</td><td>Share of the target workflow done in the new tool instead of spreadsheets</td></tr>
    <tr><td>AI feature</td><td>Prompts sent</td><td>Outputs accepted or used without heavy editing</td></tr>
  </tbody>
</table>
<p>
  When we built <a href="/work/flashnow">FlashNow</a>, a quick commerce product, the questions that mattered were about repeat orders and delivery, not raw downloads. The same thinking applies to almost any MVP: find the action a satisfied user repeats.
</p>

<h2 id="supporting-signals">3. Add two or three supporting signals</h2>
<p>
  One number can hide problems, so pair it with a few signals that explain why it moved. I usually pick from these:
</p>
<ul>
  <li><strong>Activation:</strong> the share of new users who complete the first meaningful action, such as a first order or a first project created. Low activation usually means onboarding friction, not a bad idea.</li>
  <li><strong>Retention by week:</strong> of the users who started in a given week, how many are still active one, two and four weeks later. A curve that flattens is a good sign; one that keeps falling towards zero is not.</li>
  <li><strong>Willingness to pay:</strong> paid conversions, pre-orders or pilot contracts. Even a small paid pilot tells you more than a survey.</li>
  <li><strong>Quality signals:</strong> crash rate, failed payments, support tickets per user. For mobile apps, the platform consoles already report stability; Google documents what it tracks in <a href="https://developer.android.com/topic/performance/vitals" target="_blank" rel="noopener">Android vitals</a>.</li>
</ul>
<p>
  Stop at three. Every extra metric needs tracking, a dashboard and someone to read it, and an MVP team has little time to spare.
</p>

{{cta}}

<h2 id="set-thresholds">4. Set thresholds before launch</h2>
<p>
  A metric without a target still leaves room for argument. For your core metric, write three ranges down before launch:
</p>
<ul>
  <li><strong>Grow:</strong> the result is strong enough to invest in the next release and in reaching more users.</li>
  <li><strong>Change:</strong> something is working but not enough. You adjust the audience, the onboarding or the offer and test again.</li>
  <li><strong>Stop or rethink:</strong> the result is too weak to justify more spending in this direction.</li>
</ul>
<p>
  You will not have data to set these perfectly, and that is fine. Write the number and the reasoning, for example "we expect at least a third of pilot users to book again, because our offline customers already return monthly". A reasoned guess agreed in advance is far more useful than a precise number invented afterwards. Also fix the review date. If your core action happens weekly, a few weeks of data may be enough; if it happens monthly, plan for a few cycles.
</p>

<h2 id="tracking-plan">5. Turn metrics into a tracking plan</h2>
<p>
  This is the step most MVPs skip, and it is the reason so many launches produce no answer. Each metric depends on specific events being recorded with the right details. Write a short tracking plan as part of the PRD so the development team builds it alongside the features:
</p>
<table>
  <thead>
    <tr><th>Event name</th><th>When it fires</th><th>Properties to record</th><th>Feeds which metric</th></tr>
  </thead>
  <tbody>
    <tr><td>signup_completed</td><td>Account created</td><td>Source, platform</td><td>Activation</td></tr>
    <tr><td>first_order_placed</td><td>First successful order</td><td>Order value, time since sign-up</td><td>Activation</td></tr>
    <tr><td>order_placed</td><td>Every successful order</td><td>Order number for this user, value</td><td>Core metric, retention</td></tr>
    <tr><td>payment_failed</td><td>Payment error</td><td>Method, error type</td><td>Quality</td></tr>
  </tbody>
</table>
<p>
  Name events consistently and record the details you will need to slice the data later. The official docs for <a href="https://support.google.com/analytics/answer/9322688" target="_blank" rel="noopener">Google Analytics 4 events</a> and <a href="https://firebase.google.com/docs/analytics" target="_blank" rel="noopener">Firebase Analytics</a> explain how events and their parameters are structured, and the same ideas apply to other tools. If your MVP collects personal data, record only what the metric needs and say so in your privacy notice.
</p>
<p>
  Tracking does add a little to the build, mostly testing that events fire correctly. It is small compared with the cost of a launch that teaches you nothing. For a sense of how scope affects budget, see our <a href="/project-costs">project cost guide</a>.
</p>

<h2 id="mistakes">6. Mistakes I see with MVP metrics</h2>
<ul>
  <li><strong>Counting sign-ups and downloads as success.</strong> They measure your launch marketing. Pair them with an activation or repeat-use number.</li>
  <li><strong>Tracking everything and reading nothing.</strong> Fifty events with no plan produce dashboards nobody opens.</li>
  <li><strong>Changing the target after seeing results.</strong> If you move the line once the data arrives, you lose the honesty that made the experiment worth running.</li>
  <li><strong>Averaging across very different users.</strong> A few heavy users can hide that most people left after day one. Look at retention by week of sign-up.</li>
  <li><strong>Talking to nobody.</strong> Numbers tell you what happened; a handful of user conversations tell you why. Do both.</li>
  <li><strong>Adding tracking after launch.</strong> The first weeks are when you learn the most, and that data cannot be recovered later.</li>
</ul>

<h2 id="after-launch">7. What to do when the results arrive</h2>
<p>
  On the review date, compare the core metric to the ranges you set, then use the supporting signals to explain it. Strong activation with weak retention points to the core value. Weak activation with good retention among those who get started points to onboarding. Good usage with no payments points to pricing or audience.
</p>
<p>
  Whatever the result, write down what you learned and the one change you will test next. That note becomes the start of your next release plan, which I cover in detail in <a href="/blog/product-roadmap-after-mvp">what to build after your MVP</a>.
</p>

<h2 id="working-with-team">8. Working with your development team on metrics</h2>
<p>
  A good development partner should ask what success looks like before quoting, because the answer changes the scope. At Creuto we write the main question, the core metric, the thresholds and the tracking plan into the PRD, so the analytics are built and tested with the features rather than bolted on at the end. As on every project, your code lives in your own accounts from day one.
</p>
<p>
  If you want help shaping your first release around a clear goal, you can book a <a href="https://calendly.com/creuto/meet" target="_blank" rel="noopener">free 30-minute call</a> or read more about how we work at <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>. After the call you get a clear written proposal within 24 hours.
</p>
`,
};
