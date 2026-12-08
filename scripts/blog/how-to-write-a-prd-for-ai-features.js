module.exports = {
  slug: 'how-to-write-a-prd-for-ai-features',
  title: 'How to Write a PRD for an AI Feature: A Practical Guide',
  headline: 'How to Write a PRD for an AI Feature: What to Add Beyond a Normal Spec',
  shortTitle: 'PRD for an AI feature',
  description: 'What a PRD for an AI feature needs beyond a normal spec: example inputs and outputs, a quality bar, failure handling, data rules, running costs and sign-off.',
  keywords: ['PRD for AI feature', 'AI product requirements document', 'how to write a PRD for AI', 'AI feature requirements', 'LLM feature spec'],
  category: 'Product Strategy',
  badge: 'PRODUCT STRATEGY',
  readMinutes: 8,
  published: '2026-12-09',
  icon: 'doc',
  lead: 'A normal PRD says what a feature should do, and a developer builds exactly that. An AI feature does not work that way. The same input can give a slightly different answer each time, some answers will be wrong, and the cost moves with every request. If your requirements document does not say how good is good enough and what happens when the model gets it wrong, every team you ask will quote a different product. Here is what I ask founders to add to a PRD before we price an AI feature.',
  cardDesc: 'The sections an AI feature needs in its PRD that a normal spec leaves out: example inputs and outputs, a quality bar, failure handling, data rules and running costs.',
  cta: { title: 'Writing requirements for an AI feature?', text: 'Book a free 30-minute call. Bring your draft or just the idea, and I will tell you which parts of the spec are clear and which ones need real examples first.', button: 'Book a free 30-minute call' },
  endCta: { title: 'Want your AI feature scoped properly?', text: 'After a short call you get a clear written proposal within 24 hours, with the quality bar, test set and running-cost assumptions written down, plus a 60-day warranty after launch.', service: { href: '/services/product-strategy-prd', label: 'See product strategy and PRDs' } },
  related: ['what-is-a-prd-how-to-write-a-product-requirements-document', 'how-to-evaluate-llm-features', 'ai-proof-of-concept'],
  faq: [
    ['How is a PRD for an AI feature different from a normal PRD?', 'A normal PRD describes behaviour that is either right or wrong. An AI feature gives answers that vary and are sometimes wrong, so its PRD also needs real example inputs and outputs, a measurable quality bar, rules for what happens when the model fails or is unsure, the data it may and may not use, and an expected cost per request.'],
    ['Do I need to choose the AI model before writing the PRD?', 'No. The PRD should describe the job, the quality bar and the limits such as speed, cost and where data may be processed. Choosing the model is a technical decision that follows from those limits, and a good team will test more than one option against your examples.'],
    ['How many examples should an AI feature PRD include?', 'Enough to show the range of real cases, including the messy and difficult ones. A first set of a few dozen real inputs with the answer you expect is a useful start. The team then grows it into a fuller test set before launch.'],
    ['Who should write the PRD for an AI feature?', 'The founder or product owner should write the problem, the users, the examples and the quality bar, because only the business knows what a good answer looks like. The development team should add the technical sections, test the examples and point out gaps before anything is priced.'],
    ['Can I get a fixed quote for an AI feature?', 'You can get a much firmer one if the PRD includes real examples and a written quality bar. Where the quality bar is still unknown, many teams, including ours, suggest a short proof of concept first, so the main build is priced on tested facts rather than hope.'],
  ],
  body: `
<p>
  Many of the product conversations I have at Creuto now include an AI feature somewhere: a support assistant, a tool that reads invoices, a search box that understands questions, a summary of a long record. Founders usually arrive with a clear idea of what they want the feature to do. What is almost always missing is a written description of how well it must do it.
</p>
<p>
  If you have never written a PRD at all, start with our guide on <a href="/blog/what-is-a-prd-how-to-write-a-product-requirements-document">what a PRD is and how to write one</a>. This guide covers only the extra sections an AI feature needs on top of that.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>
    An AI feature PRD needs five things a normal spec does not: real example inputs with the answers you expect, a measurable quality bar, clear rules for what happens when the AI is wrong or unsure, the data it may use, and a target for speed and cost per request. Without these, a team can build something that demos well and still fails your users.
  </p>
</div>

<h2 id="why-different">Why AI features break a normal PRD</h2>
<p>
  A normal requirement reads like "when the user taps Pay, create an order and show the receipt." It either happens or it does not. An AI requirement such as "summarise the customer's complaint" has no single correct answer. Two summaries can both be fine. One can be fine on Monday and miss a key detail on Tuesday after a small change to the prompt.
</p>
<p>
  That changes three things in your document:
</p>
<ul>
  <li><strong>Correctness becomes a score, not a yes or no.</strong> You have to say what share of answers must be acceptable, and what acceptable means.</li>
  <li><strong>Failure is part of normal behaviour.</strong> The PRD must describe what the user sees when the model is wrong, slow or unsure.</li>
  <li><strong>Cost is per use.</strong> Every request to a model costs money, so usage and budget belong in the requirements, not just in the finance plan.</li>
</ul>

<h2 id="sections">The seven sections to add</h2>
<table>
  <thead>
    <tr><th>Section</th><th>What it answers</th><th>Example</th></tr>
  </thead>
  <tbody>
    <tr><td>The job</td><td>What decision or task the AI helps with, and for whom</td><td>Draft a reply to a support ticket for an agent to review</td></tr>
    <tr><td>Examples</td><td>Real inputs and the output you would accept</td><td>Thirty real tickets with a good reply written for each</td></tr>
    <tr><td>Quality bar</td><td>How good is good enough to launch</td><td>Agents send most drafts with only light edits</td></tr>
    <tr><td>Failure rules</td><td>What happens when the AI is wrong, unsure or down</td><td>No draft is shown; the ticket goes to the normal queue</td></tr>
    <tr><td>Data rules</td><td>What the AI may read, store and send outside</td><td>No card numbers or ID numbers leave our servers</td></tr>
    <tr><td>Speed and cost</td><td>How fast each answer must be and what it may cost</td><td>A draft within a few seconds, within a monthly budget</td></tr>
    <tr><td>Human control</td><td>Who reviews, approves or can switch it off</td><td>Agents approve every reply; a manager can turn it off</td></tr>
  </tbody>
</table>

<h3>1. The job, in one sentence</h3>
<p>
  Write the task the way you would brief a new employee. "Read the uploaded invoice and fill in supplier, date, total and tax for the accountant to check" is a job. "Use AI to automate invoices" is not. If you cannot write the job in one sentence, the feature is probably two features.
</p>

<h3>2. Real examples, including the ugly ones</h3>
<p>
  This is the most useful section in the whole document. Collect real inputs from your business: actual tickets, actual invoices, actual questions customers asked. For each one, write the answer you would accept. Include blurry scans, mixed languages, angry messages, half-filled forms and questions your product cannot answer. A feature that only sees clean examples in the PRD will meet the messy ones for the first time in production.
</p>

<h3>3. A quality bar you can measure</h3>
<p>
  Decide before the build how you will judge the answers and what result is good enough to launch. It might be the share of extracted fields that match what a person would enter, or how often support agents send a draft without rewriting it. Our guide on <a href="/blog/how-to-evaluate-llm-features">testing and evaluating an AI feature</a> explains how a team turns your examples into a test set and scores it on every change. OpenAI's own <a href="https://platform.openai.com/docs/guides/evals" target="_blank" rel="noopener">guide to evals</a> describes the same idea from the model provider's side.
</p>

<h3>4. Failure rules</h3>
<p>
  Spell out what the user sees in each bad case: the model gives a wrong answer, the model says it is not sure, the answer would break a business rule, or the AI service does not respond. The safest designs fall back to the normal workflow, so the business keeps running when the AI does not. Also write down which mistakes are serious. A wrong product suggestion is a nuisance. A wrong refund amount or a wrong medical instruction is not.
</p>

{{cta}}

<h3>5. Data rules</h3>
<p>
  List what the feature may read, what it may store, and what may be sent to an outside AI provider. Name the personal or sensitive fields that must be removed or masked first. If you serve users in India, our <a href="/blog/dpdp-act-guide-for-app-founders">DPDP Act guide for app founders</a> covers consent and notice. For a wider view of AI risk, the US <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener">NIST AI Risk Management Framework</a> is a useful checklist, and the <a href="https://genai.owasp.org/llm-top-10/" target="_blank" rel="noopener">OWASP Top 10 for LLM applications</a> lists the security problems, such as prompt injection, that your team should design against.
</p>

<h3>6. Speed and cost targets</h3>
<p>
  Say how long a user can wait. An answer inside a chat needs to feel quick; a nightly report can take minutes. Then estimate how often the feature will be used in the first year and set a monthly running budget. Those two numbers decide a lot: which model, whether answers can be cached, and whether some requests can use a smaller, cheaper model. I will not put figures here because they depend on your volumes; our guide to <a href="/blog/ai-app-development-cost">AI app development cost</a> explains what moves the build and running costs.
</p>

<h3>7. Human control</h3>
<p>
  Decide where a person stays in the loop. For a first version, I usually suggest the AI drafts and a person approves, especially for anything that touches money, contracts, health or a customer message. Write down who can switch the feature off, and what usage and error logs the team must keep so you can see what the AI did and why.
</p>

<h2 id="leave-out">What to leave out of the PRD</h2>
<p>
  Founders sometimes fill an AI PRD with decisions that belong to the build team: which model, which vector database, the exact prompt. Leave those out. Describe the job, the examples, the limits and the quality bar. The team should then test more than one approach against your examples and show you the results. If the document fixes the model on day one, you lose the chance to pick the one that actually fits your cost and quality targets.
</p>

<h2 id="checklist">A quick checklist before you share it</h2>
<ul>
  <li>The job is written in one sentence, with the user named.</li>
  <li>There are real examples, with accepted answers, including difficult and unanswerable cases.</li>
  <li>The quality bar is written as something you can measure, agreed before the build.</li>
  <li>Every failure case has a described user experience and a fallback.</li>
  <li>Sensitive data is listed, with what must never leave your systems.</li>
  <li>Speed, expected usage and a monthly running budget are stated.</li>
  <li>It is clear who reviews AI output and who can switch it off.</li>
  <li>The normal, non-AI parts of the feature (screens, permissions, admin views) are covered too.</li>
</ul>

<h2 id="poc-first">When to run a proof of concept first</h2>
<p>
  Sometimes you cannot write the quality bar yet, because nobody knows whether the AI can reach it on your data. That is the moment for a short, separate test before the full build. Our guide to running an <a href="/blog/ai-proof-of-concept">AI proof of concept</a> shows how to set the pass marks in advance so the test ends in a clear go or no-go. The PRD then gets updated with what you learned, and the main build is priced on facts.
</p>
<p>
  For the overall project, our <a href="/project-costs">project cost guide</a> and the <a href="/tools/app-cost-calculator">app timeline calculator</a> give a starting point before you ask for quotes.
</p>

<h2 id="how-we-work">How we handle AI requirements at Creuto</h2>
<p>
  At Creuto, an AI feature does not get priced until we have seen real examples. On a free 30-minute call we go through your draft, or your idea if there is no draft yet, and within 24 hours you get a clear written proposal with the quality bar, the test set and the running-cost assumptions written down. Our <a href="/services/product-strategy-prd">product strategy and PRD</a> work covers the requirements, and our <a href="/services/ai-product-development">AI product development</a> team builds and tests the feature. We are an OpenAI Select Partner, your code lives in your own accounts from day one, a first working version is usually ready in about 4 weeks, and every launch has a 60-day warranty. You can read more about how we work at <a href="https://creuto.com" target="_blank" rel="noopener">creuto.com</a>.
</p>
`
};
