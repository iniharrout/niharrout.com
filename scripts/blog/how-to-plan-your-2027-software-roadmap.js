module.exports = {
  slug: 'how-to-plan-your-2027-software-roadmap',
  title: 'How to Plan Your 2027 Software Roadmap',
  headline: 'How to Plan Your 2027 Software Roadmap: Goals, Dates and Quarters',
  shortTitle: '2027 software roadmap',
  description: 'How to plan your 2027 software roadmap: pick outcomes, review what you run, note the end of support dates and split the year into four quarters.',
  keywords: ['2027 software roadmap', 'software planning 2027', 'technology roadmap for small business', 'annual software planning', 'end of support dates 2027'],
  category: 'Product Strategy',
  badge: 'PRODUCT STRATEGY',
  readMinutes: 7,
  published: '2026-12-26',
  icon: 'doc',
  lead: 'A new year is a good moment to decide what your software should do for the business, not only what to build next. This is the method I use with founders and business owners: a few outcomes, an honest look at what already runs, the dates that will not move, and a plan cut into four quarters.',
  cardDesc: 'Plan your 2027 software year: choose outcomes, review what you run, note end of support dates and split the work into quarters.',
  cta: { title: 'Want to pressure-test your 2027 plan?', text: 'Book a free 30-minute call. Bring your list of ideas and worries, and we will sort what to do first, what can wait and what to drop.', button: 'Book a free 30-minute call' },
  endCta: { title: 'Ready to turn the plan into a first release?', text: 'After a short call you get a clear written proposal within 24 hours, covering scope, team and timeline.', service: { href: '/services/product-strategy-prd', label: 'See product strategy and PRD' } },
  related: ['how-to-set-a-software-development-budget', 'product-roadmap-after-mvp', 'rebuild-or-update-your-app'],
  faq: [
    ['When should I start planning software work for 2027?', 'Now is a sensible time. A plan takes a few focused hours to draft, and anything tied to a fixed date, such as an end of support date or a compliance deadline, needs lead time for design, build and testing before it.'],
    ['How many goals should a software roadmap have?', 'Keep it to two or three business outcomes for the year. Each project on the list should move one of them. A long list of equal priorities usually means nothing gets finished.'],
    ['Should I plan the whole year in detail?', 'No. Plan the first quarter in detail, keep the second in outline and hold the rest as intentions. Review the plan every quarter, because what you learn from real users will change it.'],
    ['How do I know whether to rebuild, update or replace a system?', 'Look at what it costs you to live with it. If the system still fits how you work and can be kept on a supported version, update it. If it blocks changes you need or cannot be kept secure, plan a replacement in stages rather than all at once.'],
    ['Does AI belong in my 2027 roadmap?', 'Only where there is a repetitive task with data behind it and a way to check the output. Start with one small workflow, measure it and expand from there.'],
  ],
  body: `
<p>
  Most software plans I see start as a list of features. By March the list has doubled and nobody remembers why half of it is there. A roadmap works better when it starts from what the business needs to be true by December, then works backwards.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>
    Pick two or three outcomes. Review what you already run. Put the fixed dates in the calendar first. Decide what to build, buy or automate. Then plan one quarter in detail and leave the rest loose.
  </p>
</div>

<h2 id="outcomes">1. Start with two or three outcomes</h2>
<p>
  An outcome describes a change in the business, not a feature. "Orders reach the warehouse without anyone retyping them" is an outcome. "Build an admin panel" is one possible way to get there. Write each outcome with the person who feels the problem today, and how you will know it has improved.
</p>

<h2 id="review">2. Review what you already run</h2>
<p>
  List every system, app, spreadsheet and subscription the business depends on. Then put each one in one of four boxes.
</p>
<table>
  <thead>
    <tr><th>Decision</th><th>When it fits</th><th>What to do in 2027</th></tr>
  </thead>
  <tbody>
    <tr><td>Keep</td><td>It does the job and is on a supported version</td><td>Budget maintenance and updates</td></tr>
    <tr><td>Fix</td><td>It works but causes regular manual work or errors</td><td>Plan a focused improvement</td></tr>
    <tr><td>Replace</td><td>It blocks changes you need, or cannot be kept secure</td><td>Plan a staged move, with data migration</td></tr>
    <tr><td>Retire</td><td>Nobody would miss it</td><td>Export the data, then switch it off</td></tr>
  </tbody>
</table>
<p>
  If an app is in the middle, my guide on whether to <a href="/blog/rebuild-or-update-your-app">rebuild or update your app</a> goes through the signs.
</p>

<h2 id="dates">3. Put the fixed dates in the calendar first</h2>
<p>
  Some work has a date you do not control. These are the ones I would check against your own stack. They were correct when I looked them up in December 2026, so confirm them on the official page before you plan around them.
</p>
<table>
  <thead>
    <tr><th>Date</th><th>What happens</th><th>Who should check</th></tr>
  </thead>
  <tbody>
    <tr><td>31 December 2026</td><td><a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener">PHP 8.2 security support ends</a></td><td>PHP websites, stores and internal tools</td></tr>
    <tr><td>12 January 2027</td><td><a href="https://www.microsoft.com/en-us/windows-server/blog/2026/02/25/planning-ahead-for-windows-server-2016-end-of-support/" target="_blank" rel="noopener">Windows Server 2016 extended support ends</a></td><td>Anyone with an older office or application server</td></tr>
    <tr><td>30 April 2027</td><td><a href="https://github.com/nodejs/release#release-schedule" target="_blank" rel="noopener">Node.js 22 reaches end of life</a></td><td>Back ends and APIs written in JavaScript</td></tr>
    <tr><td>13 May 2027</td><td>Most duties under India's DPDP Rules are due to start</td><td>Products that handle personal data of people in India (<a href="/blog/dpdp-act-guide-for-app-founders">my DPDP guide</a>)</td></tr>
    <tr><td>Around August 2027</td><td><a href="https://developer.android.com/google/play/requirements/target-sdk" target="_blank" rel="noopener">Google Play raises its target API level</a>, as it does each year</td><td>Every Android app that needs updates</td></tr>
    <tr><td>October 2027</td><td><a href="https://devguide.python.org/versions/" target="_blank" rel="noopener">Python 3.11 reaches end of life</a></td><td>Python services, data jobs and AI features</td></tr>
  </tbody>
</table>
<p>
  iPhone apps have their own moving requirements, listed on <a href="https://developer.apple.com/news/upcoming-requirements/" target="_blank" rel="noopener">Apple's upcoming requirements page</a>.
</p>

<h2 id="build-buy">4. Decide: build, buy or automate</h2>
<ul>
  <li><strong>Buy</strong> when the task is the same in every business, such as accounting or email.</li>
  <li><strong>Automate</strong> when people copy information between tools you already pay for.</li>
  <li><strong>Build</strong> when the way you work is part of why customers choose you, and off-the-shelf tools force you to change it.</li>
</ul>
<p>
  For AI ideas, run them through an <a href="/blog/ai-readiness-checklist">AI readiness checklist</a> before they earn a place on the plan.
</p>

{{cta}}

<h2 id="quarters">5. Cut the year into four quarters</h2>
<table>
  <thead>
    <tr><th>Quarter</th><th>Focus</th><th>You should end it with</th></tr>
  </thead>
  <tbody>
    <tr><td>January to March</td><td>Urgent upgrades and the first release for your top outcome</td><td>Something real in front of users</td></tr>
    <tr><td>April to June</td><td>Fix what users tell you, then compliance work</td><td>A measured result and deadlines met</td></tr>
    <tr><td>July to September</td><td>Second outcome, plus app store updates</td><td>A second release</td></tr>
    <tr><td>October to December</td><td>Clean up, security review and the 2028 plan</td><td>A short list of what to keep, fix or drop</td></tr>
  </tbody>
</table>
<p>
  A first working version of a focused product usually takes about 4 weeks with us, so a quarter has room to release, learn and adjust. To check your own idea, try the <a href="/tools/app-cost-calculator">app timeline calculator</a>.
</p>

<h2 id="budget">6. Budget for running it, not only building it</h2>
<p>
  Hold separate lines for new work, maintenance, hosting and third-party services, and a reserve for surprises. My guides on <a href="/blog/how-to-set-a-software-development-budget">setting a software budget</a> and <a href="/blog/software-maintenance-cost-and-planning">maintenance planning</a> cover each line, and the <a href="/project-costs">project cost guide</a> helps with a starting point.
</p>

<h2 id="checklist">A one-page checklist</h2>
<ul>
  <li>Two or three outcomes, each with an owner and a measure.</li>
  <li>Every system marked keep, fix, replace or retire.</li>
  <li>Fixed dates in the calendar, with work starting well before them.</li>
  <li>The first quarter planned in detail, with one release.</li>
  <li>Separate budget lines for building and running.</li>
  <li>A review date at the end of each quarter.</li>
</ul>
<p>
  If you want a team to work through it with you, that is what we do at <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>.
</p>
`,
};
