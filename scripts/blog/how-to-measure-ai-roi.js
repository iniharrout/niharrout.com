module.exports = {
  slug: "how-to-measure-ai-roi",
  title: "How to Measure AI ROI Before and After You Build",
  headline: "How to Measure AI ROI: A Simple Method to Use Before You Build and After You Launch",
  shortTitle: "Measuring AI ROI",
  description: "A practical way to estimate and measure the return on an AI project: pick the right metric, set a baseline, count the full costs and decide when to stop.",
  keywords: ["AI ROI", "how to measure AI ROI", "return on investment of AI projects", "AI business case", "is AI worth it for my business", "AI project cost vs benefit", "measuring AI success"],
  category: "Enterprise AI",
  badge: "ENTERPRISE AI",
  readMinutes: 8,
  published: "2026-12-02",
  icon: "ai",
  imageAlt: "A chart comparing the cost of an AI feature with the time and money it saves",
  lead: "AI return is easy to promise and hard to prove. The projects that pay off start with one measurable task, a baseline taken before anything is built, an honest count of running costs, and a date when you decide whether to scale, change course or stop.",
  cardDesc: "A plain method to estimate AI return before you build and prove it after launch: one metric, a baseline, full costs and a decision date.",
  cta: { title: "Want a second opinion on your AI business case?", text: "Book a free 30-minute call. Bring the task you want to automate and the numbers you have, and we will tell you honestly whether the return looks real.", button: "Book a free 30-minute call" },
  endCta: { title: "Planning an AI project with a clear payoff?", text: "We help you pick the use case, test it on your own data and build it into your workflow, with code and AI accounts in your name from day one.", service: { href: "/services/ai-product-development/ai-development", label: "See AI development" } },
  related: ["ai-proof-of-concept", "how-to-evaluate-llm-features", "ai-app-development-cost"],
  faq: [
    ["How do you calculate the ROI of an AI project?", "Take the yearly value the AI creates (hours saved multiplied by the cost of those hours, extra revenue, or errors avoided) and subtract the yearly cost to build, run and maintain it. Divide the result by the total cost. Use your own baseline numbers, measured before the project starts, not vendor estimates."],
    ["What is a good metric for an AI project?", "One that is tied to a business outcome and already measured today: minutes per ticket, cost per invoice processed, leads followed up within an hour, or the share of requests resolved without a person. Avoid metrics like number of AI messages sent, which say nothing about value."],
    ["How long before an AI project shows a return?", "It depends on the task and volume. A narrow automation used every day shows its effect within weeks of going live. Set a review date in advance, usually after the first one to three months of real use, and judge the project on the numbers you agreed at the start."],
    ["What costs do people forget when estimating AI ROI?", "Model usage fees as volume grows, human review time, monitoring and evaluation, prompt and model updates, integration upkeep, and the time your own team spends on testing and change management. These running costs often matter more than the first build."],
    ["What if the AI project does not pay off?", "Stop or change it. A good plan includes a small proof of concept and a clear threshold, so a weak idea costs a few weeks rather than a year. Often the fix is a narrower task, a human review step or a better data source rather than a different model."],
  ],
  body: `
<p>
  Almost every founder I speak with wants to use AI somewhere in the business. Far fewer can tell me what it should be worth. That gap is where AI budgets go to waste: a chatbot nobody uses, a summarising tool that saves minutes but costs more to run than it saves, a pilot that never ends because nobody agreed what success looks like.
</p>
<p>
  This guide gives you a simple way to estimate the return on an AI project before you commit to building it, and to prove that return once it is live. You do not need a finance team. You need one clear task, a few honest numbers and the discipline to write them down before you start.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>
    Pick <strong>one task</strong> with a number you already track. Measure the <strong>baseline</strong> before you build. Count <strong>build and running costs</strong>, including human review. Test with a <strong>small proof of concept</strong>, set a <strong>decision date</strong>, and scale only what beats the threshold you agreed at the start.
  </p>
</div>

<h2 id="why">Why AI ROI is harder to measure than normal software</h2>
<p>With ordinary software, costs are mostly fixed: you build it, host it and maintain it. AI adds three things that make the sums less obvious:</p>
<ul>
  <li><strong>Usage-based costs.</strong> Most AI models are billed per request or per amount of text processed. The more people use the feature, the more it costs, so a successful pilot can become expensive at scale. Providers publish their rates, for example on <a href="https://openai.com/api/pricing/" target="_blank" rel="noopener">OpenAI's API pricing page</a>.</li>
  <li><strong>Imperfect accuracy.</strong> AI output is sometimes wrong. If a person has to check every result, the time saved shrinks. The share of output that can be trusted without a check is often the single biggest driver of return.</li>
  <li><strong>Soft benefits.</strong> Faster replies, happier customers and better decisions are real, but easy to overstate. Tie each one to something you can count, or leave it out of the business case.</li>
</ul>

<h2 id="metric">Step 1: Choose one task and one metric</h2>
<p>
  Do not measure "AI" as a whole. Measure one task. The right task is frequent, repeated and already measured in some way. Good candidates and the metric that goes with each:
</p>
<table>
  <thead><tr><th>Task</th><th>Metric to track</th><th>Where value comes from</th></tr></thead>
  <tbody>
    <tr><td>Answering routine customer questions</td><td>Share of questions resolved without a person; time to first reply</td><td>Support hours saved, fewer lost customers</td></tr>
    <tr><td>Processing invoices or forms</td><td>Minutes per document; error rate</td><td>Staff time saved, fewer payment mistakes</td></tr>
    <tr><td>Qualifying and following up leads</td><td>Time to first follow-up; meetings booked</td><td>More revenue from the same leads</td></tr>
    <tr><td>Searching internal documents</td><td>Time to find an answer; repeat questions to senior staff</td><td>Expert time freed up</td></tr>
    <tr><td>Drafting reports or proposals</td><td>Hours per draft; edits needed before sending</td><td>Faster turnaround, more output per person</td></tr>
  </tbody>
</table>
<p>
  If you are still choosing a use case, our guide to <a href="/blog/generative-ai-use-cases-for-business">generative AI use cases for business</a> lists the ones I see working most often.
</p>

<h2 id="baseline">Step 2: Measure the baseline before you build</h2>
<p>
  This is the step most teams skip, and it is the one that makes the result believable later. For two to four weeks, record how the task is done today:
</p>
<ul>
  <li>How many times the task happens per week or month.</li>
  <li>How long it takes each time, and who does it.</li>
  <li>The loaded cost of that person's time (salary plus overheads, per hour).</li>
  <li>How often it goes wrong, and what a mistake costs.</li>
  <li>Any revenue that depends on speed, such as leads that go cold.</li>
</ul>
<p>
  Use real logs where you can: helpdesk exports, timestamps in your CRM, the number of invoices in your accounting system. Estimates from memory are usually optimistic.
</p>

<h2 id="costs">Step 3: Count the full cost, not just the build</h2>
<p>The build is the visible cost. The running costs decide whether the project keeps paying off. List all of these:</p>
<table>
  <thead><tr><th>Cost</th><th>One-off or ongoing</th><th>What drives it</th></tr></thead>
  <tbody>
    <tr><td>Discovery and proof of concept</td><td>One-off</td><td>How unclear the task and data are</td></tr>
    <tr><td>Build and integration</td><td>One-off</td><td>Number of systems to connect, review screens, permissions</td></tr>
    <tr><td>Model usage</td><td>Ongoing</td><td>Volume, length of inputs and outputs, choice of model</td></tr>
    <tr><td>Hosting and storage</td><td>Ongoing</td><td>Data volume, search indexes, logs</td></tr>
    <tr><td>Human review</td><td>Ongoing</td><td>Share of output that needs checking</td></tr>
    <tr><td>Monitoring and updates</td><td>Ongoing</td><td>Model changes, new edge cases, accuracy checks</td></tr>
    <tr><td>Your team's time</td><td>Both</td><td>Testing, training staff, changing processes</td></tr>
  </tbody>
</table>
<p>
  For typical budget ranges, see our <a href="/blog/ai-app-development-cost">AI app development cost guide</a>, the <a href="/project-costs">project cost breakdowns</a> or the <a href="/tools/app-cost-calculator">app cost calculator</a>.
</p>

{{cta}}

<h2 id="formula">Step 4: Do the sum, with a cautious and a likely case</h2>
<p>The formula itself is simple:</p>
<ul>
  <li><strong>Yearly value</strong> = (hours saved per year x loaded hourly cost) + extra revenue + cost of errors avoided.</li>
  <li><strong>Yearly cost</strong> = build cost spread over the years you expect to use it + yearly running costs.</li>
  <li><strong>ROI</strong> = (yearly value minus yearly cost) divided by yearly cost.</li>
</ul>
<p>
  Work it out twice. In the cautious case, assume lower adoption, more human review and higher usage costs. In the likely case, use what your proof of concept actually showed. If the project only works in the optimistic case, it is not ready. I would rather tell a client that on a first call than after a build.
</p>
<p>
  Also calculate the <strong>payback period</strong>: how many months of value it takes to cover the one-off costs. Founders often find this easier to reason about than a percentage.
</p>

<h2 id="prove">Step 5: Prove it with a small test before scaling</h2>
<p>
  Before a full build, run a short <a href="/blog/ai-proof-of-concept">AI proof of concept</a> on your own data. Its job is to replace your guesses with measured numbers: real accuracy, real time per task and real usage cost per request. Agree a threshold in advance, for example "at least this share of tickets resolved without a person, at this cost per ticket", and a date to decide.
</p>
<p>
  Accuracy needs its own test set and scoring method; our guide on <a href="/blog/how-to-evaluate-llm-features">how to evaluate LLM features</a> explains how to set one up. For risk, the <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener">NIST AI Risk Management Framework</a> is a useful checklist of what can go wrong, which belongs in the cost side of your sums.
</p>

<h2 id="after">Step 6: Measure after launch and make the call</h2>
<p>Build measurement into the product from day one, not as an afterthought:</p>
<ul>
  <li><strong>Log every AI action</strong> with time, cost and outcome, so you can report usage cost per task.</li>
  <li><strong>Track overrides.</strong> Every time a person corrects or rejects the AI's output, record it. A rising override rate is an early warning.</li>
  <li><strong>Compare against the baseline</strong> using the same metric and the same data source you used before launch.</li>
  <li><strong>Review on the agreed date.</strong> Scale what beats the threshold, narrow what partly works, and stop what does not.</li>
</ul>

<h2 id="mistakes">Mistakes that destroy AI ROI</h2>
<ul>
  <li><strong>No baseline.</strong> Without a before, any after looks good or bad depending on who is presenting.</li>
  <li><strong>Counting time saved that is never used.</strong> If saved hours do not turn into lower costs or more output, the value is not real yet.</li>
  <li><strong>Ignoring adoption.</strong> A tool your team avoids saves nothing. Put the AI inside the system they already use.</li>
  <li><strong>Using the largest model for everything.</strong> Smaller, cheaper models often handle routine steps well. Our guide on <a href="/blog/how-to-choose-an-llm-for-your-product">how to choose an LLM</a> covers this trade-off.</li>
  <li><strong>Pilots with no end date.</strong> Set the decision date before the pilot starts.</li>
</ul>

<h2 id="creuto">How we help</h2>
<p>
  At <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>, an OpenAI Select Partner, we start AI projects by agreeing the metric and the baseline with you, then test on your own data before recommending a full build. We log cost and outcomes per task so you can see the return for yourself, keep the code and AI accounts in your name from day one, and usually have a first working version in about four weeks, with a 60-day post-launch warranty. If you have an AI idea and want an honest view of whether it will pay off, <a href="/book">book a free 30-minute call</a>; you will get a clear written proposal within 24 hours.
</p>
`,
};
