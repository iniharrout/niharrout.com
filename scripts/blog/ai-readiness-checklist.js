module.exports = {
  slug: "ai-readiness-checklist",
  title: "AI Readiness Checklist: Is Your Business Ready for AI?",
  headline: "AI Readiness Checklist: Is Your Business Ready to Build With AI?",
  shortTitle: "AI readiness checklist",
  description: "Use this AI readiness checklist to score your process, data, systems, people, risk and budget, then see what to fix before hiring a team to build with AI.",
  keywords: ["AI readiness checklist", "AI readiness assessment", "is my business ready for AI", "how to prepare for AI adoption", "AI data readiness", "AI readiness for small business"],
  category: "Enterprise AI",
  badge: "ENTERPRISE AI",
  readMinutes: 8,
  published: "2026-12-25",
  icon: "ai",
  imageAlt: "A checklist beside an AI model, showing a business checking whether it is ready to build with AI",
  lead: "Being ready for AI has little to do with company size or having data scientists on staff. It comes down to whether you have a clear process, data you can reach, someone who owns the result and a plan for the times the AI is wrong. This checklist helps you score all of that in an afternoon, before you pay anyone to build.",
  cardDesc: "Score your process, data, systems, people, risk and budget in an afternoon, and see what to fix before you pay a team to build with AI.",
  cta: { title: "Not sure how your business scores?", text: "Book a free 30-minute call. Bring one process you want to improve and we will tell you whether it is ready for AI, and what to fix first if it is not.", button: "Book a free 30-minute call" },
  endCta: { title: "Want a second opinion on your AI plans?", text: "We review your process, data and systems, then recommend a small first project or tell you plainly that simpler software would do the job.", service: { href: "/services/ai-product-development/ai-consulting", label: "See AI consulting" } },
  related: ["ai-proof-of-concept", "how-to-measure-ai-roi", "ai-data-privacy-for-business"],
  faq: [
    ["What is an AI readiness assessment?", "It is a short review of whether a business can build and use an AI feature successfully. It looks at the process you want to improve, the data behind it, the systems it must connect to, the people who will own it, the risks and the budget. The result should be a list of what to fix and one sensible first project."],
    ["Do we need clean data before we start with AI?", "You need usable data for one process, not perfect data across the company. Start by checking a small sample from the process you want to improve. If a person can answer the question correctly from those records, the data is often good enough for a pilot. If they cannot, fix that first."],
    ["Can a small business be ready for AI?", "Yes. A small business with one clear, repeated process and records in one place can be more ready than a large company with data spread across many systems. Fewer approvals and one clear owner also help."],
    ["Do we need to hire data scientists first?", "Usually not. Many business AI features use existing models through an API, so the work is mostly software engineering, integration and testing. You do need someone inside the business who knows the process well and can judge whether the answers are right."],
    ["What if we score low on the checklist?", "Treat the low scores as your plan. Writing down the process, moving records into one system or naming an owner costs far less than a failed build, and each of these improves the business even if you never add AI."],
  ],
  body: `
<p>
  "We should be doing something with AI" is a feeling, not a project. Before you ask a development team for a quote, it helps to know whether your business can actually use what they would build. A capable AI model will not rescue a process nobody has written down, or find an answer in records that do not exist.
</p>
<p>
  This AI readiness checklist is for founders and business owners who are thinking about paying for an AI feature, assistant or automation. Score one process at a time, not the whole company. You can be ready to use AI on supplier invoices and nowhere near ready to use it on pricing.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>
    Pick <strong>one process</strong> and score it on six areas: <strong>process, data, systems, people, risk and budget</strong>. Any area that scores zero is the thing to fix first. If nothing scores zero, you are ready for a small pilot, not a company-wide rollout.
  </p>
</div>

<h2 id="scorecard">The AI readiness scorecard</h2>
<p>
  Give each area 0, 1 or 2 points. Ask the person who does the work every day to score it as well, separately from you. Where the two scores differ, you have found something worth discussing.
</p>
<table>
  <thead><tr><th>Area</th><th>0 points</th><th>1 point</th><th>2 points</th></tr></thead>
  <tbody>
    <tr><td>Process</td><td>Everyone does it differently</td><td>Mostly consistent, not written down</td><td>Written down, with known exceptions</td></tr>
    <tr><td>Data</td><td>On paper or in people's heads</td><td>Digital, but scattered or patchy</td><td>Digital, in one place, checked recently</td></tr>
    <tr><td>Systems</td><td>No way to get data in or out</td><td>Manual exports only</td><td>An API or direct database access</td></tr>
    <tr><td>People</td><td>Nobody owns the result</td><td>An owner with little time for it</td><td>A named owner with time set aside</td></tr>
    <tr><td>Risk</td><td>A mistake would go unnoticed</td><td>Mistakes are caught, but late</td><td>A person checks before it matters</td></tr>
    <tr><td>Budget</td><td>Build cost only, or no figure</td><td>Build cost plus a guess at running costs</td><td>Build, running and upkeep all planned</td></tr>
  </tbody>
</table>
<p>
  This is a rule of thumb to start a conversation, not a scientific measure. The total matters less than the zeros: five strong areas do not make up for having no usable data.
</p>

<h2 id="process">1. Process: can you explain it to a new employee?</h2>
<p>
  If you cannot describe the steps to a new hire, you cannot describe them to a development team. Write one page covering what starts the process, what decisions are made, what a good result looks like and which cases are unusual. Then check three things:
</p>
<ul>
  <li><strong>It happens often.</strong> A task done every day gives you a return and plenty of examples to test with. A task done twice a year rarely does.</li>
  <li><strong>It involves judgement on messy input</strong>, such as reading emails, documents or free text. If fixed rules cover every case, ordinary software is cheaper and more predictable.</li>
  <li><strong>You know how it performs today.</strong> Record the time taken and the error rate now, so you can prove a change later. Our guide on <a href="/blog/how-to-measure-ai-roi">how to measure AI ROI</a> shows how to set that baseline.</li>
</ul>

<h2 id="data">2. Data: run the 30-record test</h2>
<p>
  You do not need a data warehouse to find out whether your data is usable. Pull 30 real records from the process, including a few awkward ones, and ask someone experienced to do the task using only what is in those records.
</p>
<ol>
  <li>Could they complete the task without asking a colleague or checking another system?</li>
  <li>Do the records agree with each other, or does the same customer appear under three names?</li>
  <li>Is the information current, and does anyone keep it that way?</li>
  <li>Are you allowed to use it for this purpose?</li>
</ol>
<p>
  If your experienced person gets stuck, an AI feature is likely to get stuck too, and it may guess instead of telling you. Keep those 30 records and the correct answers. They become the first test set for a pilot.
</p>

<h2 id="systems">3. Systems: can the AI reach what it needs?</h2>
<p>
  An AI feature is only useful if it can read from and write to the tools your team already uses. List each system involved, who administers it and whether it offers an API on your current plan. Old desktop software and locked supplier portals are common blockers, and they are much easier to plan for at the start than to discover in the middle of a build.
</p>
<p>
  If your records live in spreadsheets that people email around, the right first project may be a proper system instead of AI. Our guide on whether <a href="/blog/does-your-business-need-software">your business needs software</a> can help you decide.
</p>

{{cta}}

<h2 id="people">4. People: who owns the answer?</h2>
<p>
  You probably do not need to hire AI specialists to begin. You do need three roles, and in a small company one person may fill more than one:
</p>
<ul>
  <li><strong>An owner</strong> who decides what good enough means and can say stop.</li>
  <li><strong>An expert</strong> who knows the work and will review the AI's output every week during the pilot.</li>
  <li><strong>The daily users</strong>, involved early enough to say what would make them ignore the tool.</li>
</ul>
<p>
  Be open with the team about why you are doing this. People who fear being replaced have little reason to point out problems, and you need them to.
</p>

<h2 id="risk">5. Risk: what happens when it is wrong?</h2>
<p>
  Every AI system will be wrong some of the time. Readiness means you have decided what happens next. For the process you picked, answer these questions:
</p>
<ul>
  <li>What is the worst realistic result of a wrong answer: a small delay, an unhappy customer or a legal problem?</li>
  <li>Who checks the output, and do they check before or after it reaches a customer?</li>
  <li>Does the process use personal or confidential data? If so, work through our guide on <a href="/blog/ai-data-privacy-for-business">AI data privacy for business</a> first.</li>
  <li>Can you switch the feature off and return to the old way on the same day?</li>
</ul>
<p>
  For a deeper review, the <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener">NIST AI Risk Management Framework</a> is a free, voluntary framework for managing AI risk, and the <a href="https://genai.owasp.org/llm-top-10/" target="_blank" rel="noopener">OWASP Top 10 for LLM applications</a> lists the main security risks to raise with your development team. The UK government's <a href="https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government" target="_blank" rel="noopener">AI Playbook</a> is written for public bodies, but its advice on using AI responsibly is useful for private companies too.
</p>

<h2 id="budget">6. Budget: have you planned past the launch?</h2>
<p>
  An AI feature has running costs that ordinary software may not: model usage that grows with every request, regular quality checks, and updates when a model changes or is retired. Set aside money and time for all three. The <a href="/project-costs">project cost breakdowns</a> show what goes into a build, and our guide on <a href="/blog/ai-app-development-cost">AI app development cost</a> explains what moves the figure up or down.
</p>

<h2 id="results">What your score means</h2>
<table>
  <thead><tr><th>Result</th><th>What it tells you</th><th>Next step</th></tr></thead>
  <tbody>
    <tr><td>Any area at 0</td><td>Not ready for this process yet</td><td>Fix that area, or score a different process</td></tr>
    <tr><td>No zeros, 6 to 8 points</td><td>Ready to test, with some gaps</td><td>Run a small <a href="/blog/ai-proof-of-concept">AI proof of concept</a> and close the gaps alongside it</td></tr>
    <tr><td>No zeros, 9 to 12 points</td><td>Ready to build a first version</td><td>Write a short brief and speak to development teams</td></tr>
  </tbody>
</table>

<h2 id="fix-first">What to do in the next two weeks</h2>
<ol>
  <li>List three processes that are slow, repeated and heavy on reading or writing.</li>
  <li>Score each one with the person who does the work.</li>
  <li>Choose the highest scorer with no zeros, even if it is not the most exciting.</li>
  <li>Run the 30-record test and save the answers.</li>
  <li>Record today's time and error rate.</li>
  <li>Write one page: the process, the data, the systems, the owner and what success looks like.</li>
</ol>
<p>
  That page will make every conversation with a vendor better. A team that reads it and asks sharp questions about your exceptions is a good sign. A team that skips it and goes straight to a demo is not.
</p>

<h2 id="creuto">How we help at Creuto</h2>
<p>
  At <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>, an OpenAI Select Partner, we start with the process and the data before we discuss models. On a free 30-minute call we can go through your scores for one process, and you get a clear written proposal within 24 hours of the call. A first working version usually takes about 4 weeks, your code lives in your own accounts from day one, and there is a 60-day post-launch warranty. If simpler software would solve the problem, I will tell you that instead. <a href="https://calendly.com/creuto/meet" target="_blank" rel="noopener">Book your call here</a>.
</p>
`,
};
