module.exports = {
  slug: "how-to-build-a-learning-management-system",
  title: "How to Build a Learning Management System",
  headline: "How to Build a Learning Management System (LMS) for Training or Courses",
  shortTitle: "Build an LMS",
  description: "How to build a learning management system: courses, video lessons, assessments, certificates, reports, accessibility and build versus buy.",
  keywords: ["how to build an lms","learning management system development","custom lms for corporate training","online course platform development"],
  category: "Business Software",
  badge: "BUSINESS SOFTWARE",
  readMinutes: 4,
  published: "2026-12-26",
  icon: "doc",
  lead: "An LMS has to answer a simple question well: who learned what, and can you show it. Whether you train staff or sell courses changes almost everything else. Here is how to decide and what to build first.",
  cardDesc: "Courses, assessments, certificates, reports and accessibility for a custom learning platform.",
  cta: {"title":"Planning a training platform?","text":"Tell me who the learners are and what you must report, and we will decide what to build and what to reuse.","button":"Book a free 30-minute call"},
  endCta: {"title":"Building for education?","text":"After a short call you get a clear written proposal within 24 hours, covering scope, team and timeline.","service":{"href":"/industries/education","label":"See education software development"}},
  related: ["how-to-build-an-edtech-app","how-to-build-a-school-management-system","web-application-development-build-vs-buy"],
  faq: [
    [
        "Should I build an LMS or use an existing one?",
        "Use an existing platform when your needs are standard courses, quizzes and certificates. Build when the learning flow is part of your product, when integrations matter or when licence costs for your audience no longer make sense."
    ],
    [
        "What is the difference between an LMS and an edtech app?",
        "An LMS manages courses, enrolment and records, often for an organisation. An edtech app is usually a learning product sold to individuals, with more emphasis on engagement."
    ],
    [
        "Do I need to support SCORM?",
        "If clients will bring existing course packages, probably yes. If you create all content inside your own system, it can wait. Ask what format the current content is in."
    ],
    [
        "How do you stop course videos being shared?",
        "Use signed, expiring links, limit devices and add visible watermarks where needed. Screen recording cannot be fully prevented."
    ],
    [
        "How long does a first version take?",
        "Enrolment, lessons, a quiz, progress tracking and a completion report can usually be working in about 4 weeks. Live classes, content standards and integrations take longer."
    ]
],
  body: `
<p>
  The two requests sound alike but differ. A company wants proof that staff completed safety training. A coaching business wants students to pay, learn and come back. The first is a records system with content; the second is a consumer product.
</p>

<div class="blog-callout">
  <h4>The short version</h4>
  <p>Name the learner and the report you need, start with one course end to end, and add authoring tools and integrations after real use.</p>
</div>

<h2 id="who">Training or selling courses</h2>

<table>
  <thead>
    <tr><th>Need</th><th>Staff training</th><th>Paid courses</th></tr>
  </thead>
  <tbody>
    <tr><td>Enrolment</td><td>Assigned by role or team</td><td>Self sign up and payment</td></tr>
    <tr><td>Success measure</td><td>Completion and pass records</td><td>Completion and repeat purchase</td></tr>
    <tr><td>Integrations</td><td>HR system and single sign on</td><td>Payments and messaging</td></tr>
  </tbody>
</table>

<h2 id="core">Core features</h2>

<ul>
  <li><strong>Course structure</strong> with modules, lessons and prerequisites.</li>
  <li><strong>Lesson types:</strong> video, documents and quizzes.</li>
  <li><strong>Progress and resume</strong> across phone and web.</li>
  <li><strong>Assessments and certificates</strong> with a way to verify a certificate.</li>
  <li><strong>Reports</strong> that a manager can read and export.</li>
</ul>

{{cta}}

<h2 id="standards">Standards and accessibility</h2>

<p>
  If you connect outside learning tools, look at <a href="https://www.1edtech.org/standards/lti" target="_blank" rel="noopener">LTI</a>. Design to the <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener">Web Content Accessibility Guidelines</a>: captions, keyboard use and readable contrast help every learner and are required by some buyers.
</p>

<h2 id="content">Plan the content work</h2>

<p>
  Software is often ready before the lessons are. Decide who records and updates material, and give them an authoring screen that does not need a developer. For consumer learning products, my <a href="/blog/how-to-build-an-edtech-app">edtech app guide</a> covers engagement, and schools may want the <a href="/blog/how-to-build-a-school-management-system">school management system guide</a>.
</p>

<h2 id="roles">Roles and what each can do</h2>

<table>
  <thead>
    <tr><th>Role</th><th>Needs</th></tr>
  </thead>
  <tbody>
    <tr><td>Learner</td><td>See assigned or bought courses, resume, take tests, download certificates</td></tr>
    <tr><td>Instructor</td><td>Create lessons, review answers, message learners</td></tr>
    <tr><td>Manager</td><td>Assign training to a team and see who is overdue</td></tr>
    <tr><td>Administrator</td><td>Users, roles, branding, payments and exports</td></tr>
  </tbody>
</table>

<h2 id="assess">Assessments that mean something</h2>

<p>
  A quiz that can be passed by clicking until it turns green proves little. Draw questions from a larger bank, shuffle options, limit attempts where it matters and record each attempt. For compliance training, keep the version of the course a person completed, so an auditor can see what they were actually taught.
</p>

<h2 id="before">Questions to settle before the build</h2>

<ol>
  <li>How many learners in the first year, and how many at the busiest hour?</li>
  <li>Where does the list of users come from, and who removes leavers?</li>
  <li>Which reports must be produced, for whom and how often?</li>
  <li>Are certificates valid forever, or must training be repeated?</li>
  <li>Who owns the course content if an outside instructor creates it?</li>
</ol>

<h2 id="rollout">Pilot with one group</h2>

<p>
  Release one complete course to a single team or batch. Watch where learners stop, which questions confuse them and what managers ask for that the report cannot answer. Those findings are worth more than a long feature list written before anyone has used it.
</p>

<h2 id="test">Test these before the pilot</h2>

<p>
  Take the course yourself on an old phone, then ask someone unfamiliar with it to do the same.
</p>

<ul>
  <li><strong>Resume:</strong> close the app half way through a video and return.</li>
  <li><strong>Retake:</strong> fail a quiz and check attempts and records.</li>
  <li><strong>Certificate:</strong> verify one from the link or code on it.</li>
  <li><strong>Bulk upload:</strong> add a few hundred users from a file with errors in it.</li>
  <li><strong>Leaver:</strong> remove a user and confirm access stops while records remain.</li>
  <li><strong>Overdue report:</strong> check that a manager sees only their own team.</li>
</ul>

<p>
  Try the course with sound off and with keyboard only. Missing captions and buttons that cannot be reached are easy to fix now and awkward to fix once dozens of courses have been produced the same way.
</p>

<p>
  We usually have a focused first version working in about 4 weeks, and every build carries a 60-day warranty after launch. To get a feel for your own timeline, try the <a href="/tools/app-cost-calculator">app timeline calculator</a>, read the <a href="/project-costs">project cost guide</a>, or look at how we work at <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a>. If you already have a course or training plan in mind, send it across and I will tell you what belongs in version one.
</p>
`,
};
