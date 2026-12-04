module.exports = {
  slug: "paid-pilot-project-before-hiring-a-development-team",
  title: "Paid Pilot Project: How to Test a Development Team First",
  headline: "Paid Pilot Project: How to Test a Development Team Before You Commit",
  shortTitle: "Paid pilot project",
  description: "Run a paid pilot before you sign a big software contract: how to scope it, what to measure in two to four weeks and how to decide whether to continue.",
  keywords: ["paid pilot project software development", "trial project before hiring developers", "test a development team", "paid trial sprint", "how to evaluate a software development company"],
  category: "Hiring a Team",
  badge: "HIRING A TEAM",
  readMinutes: 8,
  published: "2026-12-04",
  icon: "check",
  lead: "Proposals, portfolios and sales calls tell you how a development team presents itself. A small paid pilot tells you how it works. Here is how I would scope one, what to watch during it and how to read the result, so you commit to a long project with evidence instead of hope.",
  cardDesc: "A small paid pilot shows how a development team really works. How to scope it, what to measure and how to decide what comes next.",
  cta: { title: "Planning a pilot with a new team?", text: "Bring your idea to a free 30-minute call. I will help you pick a pilot slice that tells you something useful, even if you work with another team.", button: "Book a free 30-minute call" },
  endCta: { title: "Want to see real working software early?", text: "After a short call you get a clear written proposal within 24 hours, and the first working version typically lands in about 4 weeks.", service: { href: "/services/custom-software-development/software-consulting", label: "See software consulting" } },
  related: ["how-to-choose-a-software-development-company", "discovery-phase-in-software-development", "who-owns-the-code-when-you-hire-a-developer"],
  faq: [
    ["What is a paid pilot project in software development?", "It is a small, fixed piece of real work that you pay a development team to deliver before you sign a larger contract. It usually runs for two to four weeks and ends with working software, so you can judge the team on how they plan, communicate and ship rather than on a sales pitch."],
    ["Why should a pilot be paid and not free?", "Free test work tends to get junior people and little attention, because the team has nothing at stake. Paying a fair rate gets you the people who would actually work on your product, and it means the code and designs from the pilot belong to you."],
    ["How long should a pilot project last?", "Two to four weeks is long enough to see planning, at least one demo, a few rounds of feedback and a release to a test environment. Shorter than that and you mostly see setup work. Longer than that and it stops being a test and becomes the project."],
    ["What should I build in a pilot?", "Pick one thin slice of the real product that touches the risky parts: for example sign-up, one core screen and one integration, deployed so you can use it. Avoid pure design work or a throwaway demo, because neither shows how the team handles real code, data and feedback."],
    ["Can I keep the code if I do not continue with the team?", "You should be able to, if the contract assigns the work to you and the code sits in a repository you own. Agree this in writing before the pilot starts. At Creuto, clients' code lives in their own accounts from day one, so there is nothing to hand back."],
  ],
  body: `
<p>
  Most founders choose a development partner after a few calls, a portfolio review and a proposal. All three are useful, and all three are performances. The team is at its most polished, and you are seeing what they want you to see.
</p>
<p>
  A paid pilot project changes that. You give a team a small, real piece of your product, pay them fairly for it and watch how they work for two to four weeks. At the end you have working software and, more importantly, evidence about the people you are about to trust with months of work and a large budget.
</p>
<p>
  This guide covers when a pilot makes sense, how to scope it, what to put in writing, what to measure and how to decide what happens next.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>
    Pay for two to four weeks of real work on one thin slice of your product, in a repository you own, with a clear finish line. Judge the team on how they plan, communicate, handle feedback and ship, not only on how the screens look.
  </p>
</div>

<h2 id="when-a-pilot-makes-sense">When a pilot makes sense, and when it does not</h2>
<p>
  A pilot is worth it when the decision is expensive and hard to undo. That usually means one of these:
</p>
<ul>
  <li>You are about to commit to a multi-month build and have never worked with this team before.</li>
  <li>You are choosing between two teams whose proposals look similar on paper.</li>
  <li>You are a non-technical founder and need a way to judge quality that does not depend on reading code.</li>
  <li>You are switching from a team that let you down and want proof before you move everything.</li>
</ul>
<p>
  A pilot is less useful when the whole project is already small, when you have strong references from people who worked with the team on something similar, or when the real unknown is the product idea rather than the team. In that last case, a <a href="/blog/discovery-phase-in-software-development">discovery phase</a> that tests the problem and the plan is the better first step.
</p>
<p>
  A pilot also does not replace basic due diligence. Ask the questions in our guide on <a href="/blog/how-to-choose-a-software-development-company">how to choose a software development company</a> first, and only run a pilot with the one or two teams that pass.
</p>

<h2 id="why-paid">Why the pilot should be paid</h2>
<p>
  It is tempting to ask for a free test task. I understand why, but it rarely gives you a true picture. When there is no money involved, the work goes to whoever is free, the team cuts corners on setup and testing, and the people you meet are not the people who would build your product.
</p>
<p>
  Paying a fair rate fixes three things at once. The team treats it as a real engagement and puts its real people on it. You get a clean answer on who owns the result. And you see how the team handles the business side, such as invoices, timesheets or milestone sign-off, which you will live with for the rest of the project.
</p>
<p>
  For budgeting, treat the pilot as the first part of the build, not as an extra. Our <a href="/project-costs">project costs page</a> and the <a href="/tools/app-cost-calculator">app cost calculator</a> help you see where a pilot sits within the total.
</p>

<h2 id="how-to-scope">How to scope a pilot that tells you something</h2>
<p>
  The most common mistake is choosing pilot work that is too easy. A login screen and a static home page prove almost nothing. Choose a thin vertical slice: a small piece of the real product that goes from the screen all the way to the database and out to a real service.
</p>
<table>
  <thead>
    <tr><th>Good pilot scope</th><th>Weak pilot scope</th></tr>
  </thead>
  <tbody>
    <tr><td>Sign-up, one core screen and one real integration, deployed to a test environment</td><td>A set of design mockups with no working code</td></tr>
    <tr><td>One end-to-end flow a real user would recognise, such as booking a slot or placing an order</td><td>A login page and a home page with placeholder data</td></tr>
    <tr><td>A piece that touches your riskiest part, such as payments, a hardware device or an AI feature</td><td>A feature you already know is simple</td></tr>
    <tr><td>Clear acceptance criteria you can check yourself</td><td>"Show us what you can do"</td></tr>
  </tbody>
</table>
<p>
  Write the scope down in a page or two. Short <a href="/blog/how-to-write-user-stories">user stories</a> with acceptance criteria work well here, because they give both sides the same finish line. The UK government's guidance on <a href="https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works" target="_blank" rel="noopener">how the alpha phase works</a> is a useful model: build small, test the riskiest assumptions first, and be ready to change course.
</p>

{{cta}}

<h2 id="what-to-agree">What to agree in writing before it starts</h2>
<p>
  A pilot is small, but it still needs a short agreement. Cover these points before any work begins:
</p>
<ul>
  <li><strong>Scope and finish line.</strong> What will be delivered, how you will check it, and what is out of scope.</li>
  <li><strong>Duration and price.</strong> A fixed fee for a fixed slice is simplest. If you prefer paying for time, set a cap. Our comparison of <a href="/blog/fixed-price-vs-time-and-materials-software-development">fixed price vs time and materials</a> explains the trade-offs.</li>
  <li><strong>Ownership.</strong> All code and designs from the pilot are assigned to your company, and the code goes into a repository and cloud account you own. Our guide on <a href="/blog/who-owns-the-code-when-you-hire-a-developer">who owns the code</a> lists the clauses to look for.</li>
  <li><strong>The people.</strong> Name the people who will do the work, and ask whether they would stay on the full project.</li>
  <li><strong>Rhythm.</strong> How often you will see progress, for example a short demo every week and a written update in between.</li>
  <li><strong>Exit.</strong> What happens if either side wants to stop early, and what you receive if you do not continue.</li>
</ul>
<p>
  Also share the same brief and the same pilot scope with every team you test, so you are comparing like with like.
</p>

<h2 id="what-to-measure">What to measure during the pilot</h2>
<p>
  The finished feature matters, but the way the team got there tells you more about the next six months. Keep a simple scorecard and fill it in at the end of each week.
</p>
<table>
  <thead>
    <tr><th>Area</th><th>What good looks like</th><th>Warning sign</th></tr>
  </thead>
  <tbody>
    <tr><td>Planning</td><td>They break the work into small tasks, ask sharp questions and flag risks in the first days</td><td>They start coding without questions, or the plan appears only after you ask</td></tr>
    <tr><td>Communication</td><td>Regular updates in plain language, bad news shared early</td><td>Silence for days, then a surprise near the deadline</td></tr>
    <tr><td>Demos</td><td>Working software shown on a real environment, not slides</td><td>Screenshots or "it works on my machine"</td></tr>
    <tr><td>Feedback</td><td>Changes are discussed, estimated and made without drama</td><td>Every change becomes an argument or a surprise invoice</td></tr>
    <tr><td>Engineering habits</td><td>Code in your repository from day one, readable commits, basic tests, a repeatable way to deploy</td><td>Code arrives as a zip file at the end</td></tr>
    <tr><td>Delivery</td><td>The agreed slice is done, or the gap is explained honestly with a plan</td><td>Missing pieces discovered only when you test</td></tr>
  </tbody>
</table>
<p>
  If you are not technical, ask a trusted developer outside the team to spend an hour reviewing the repository at the end. They are not looking for perfect code. They are checking that it is organised, that another developer could pick it up, and that it builds and runs from the notes provided.
</p>
<p>
  If the team works in sprints, the <a href="https://scrumguides.org/scrum-guide.html" target="_blank" rel="noopener">Scrum Guide</a> describes what a sprint review should look like, which is a fair benchmark for the weekly demo.
</p>

<h2 id="how-to-decide">How to decide what comes next</h2>
<p>
  At the end, hold a short review with the team. Go through the scorecard, look at the working software together and ask them what they would do differently. Then decide between three outcomes:
</p>
<ol>
  <li><strong>Continue.</strong> The team planned well, told you the truth and shipped what was agreed. Move to the full contract and build directly on the pilot code.</li>
  <li><strong>Continue with changes.</strong> The work was good but something needs fixing, such as update frequency or a person on the team. Agree the change in writing before you sign the next phase.</li>
  <li><strong>Stop.</strong> The warning signs outweighed the result. You keep the code and the lessons, and you have spent a small, known amount instead of discovering the problem months in.</li>
</ol>
<p>
  Do not judge only on speed. A team that delivered slightly less but was honest about why is usually a safer partner than one that delivered everything with hidden shortcuts you will pay for later.
</p>

<h2 id="creuto">How we think about early proof at Creuto</h2>
<p>
  Whether you run a formal pilot or not, the principle is the same: you should see real, working software early, in accounts you own. At <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a> clients' code lives in their own accounts from day one, and the first working version typically lands in about 4 weeks, which gives you a natural checkpoint before the larger build. After a free 30-minute strategy call you receive a clear written proposal within 24 hours, and every launch comes with a 60-day post-launch warranty.
</p>
<p>
  If you want help choosing a pilot slice or reading the results of one, <a href="https://calendly.com/creuto/meet" target="_blank" rel="noopener">book a call</a>. You can also see <a href="/how-we-work">how we work</a> before you decide.
</p>
`,
};
