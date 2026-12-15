module.exports = {
  slug: "push-notifications-for-mobile-apps",
  title: "Push Notifications for Apps: What Founders Should Plan",
  headline: "Push Notifications for Mobile Apps: What Founders Should Plan Before Development",
  shortTitle: "Push notifications for apps",
  description: "How push notifications work, which ones your app needs, permission rules on iOS and Android, what they add to scope and how to brief your app team.",
  keywords: ["push notifications for mobile apps", "push notification app development", "how push notifications work", "push notification permission iOS Android", "Firebase Cloud Messaging app"],
  category: "Mobile Engineering",
  badge: "MOBILE ENGINEERING",
  readMinutes: 8,
  published: "2026-12-15",
  icon: "doc",
  lead: "Push notifications look like a small feature on a quote: one line that says \"notifications\". In practice they touch the backend, the admin panel, privacy rules on both app stores and how many users keep your app installed. Here is what to decide before development starts, so the line on the quote means the same thing to you and your team.",
  cardDesc: "How push notifications work, which ones an app needs, permission rules on iOS and Android, what they add to scope and how to brief a team.",
  cta: { title: "Planning notifications for your app?", text: "Book a free 30-minute call. We will go through your user journeys and tell you which notifications belong in the first release and which can wait.", button: "Book a free 30-minute call" },
  endCta: { title: "Building an app people come back to?", text: "We build iOS, Android and cross-platform apps with notifications, admin tools and analytics planned from the first sprint, and your code lives in your own accounts from day one.", service: { href: "/services/mobile-app-development", label: "See mobile app development" } },
  related: ["mobile-app-backend-firebase-vs-custom", "app-admin-panel-development", "mobile-app-testing-checklist"],
  faq: [
    ["How do push notifications work in a mobile app?", "Your server sends a message to Apple's push service for iPhones or to Firebase Cloud Messaging for Android, along with a device token that identifies the user's phone. The platform service delivers the message to the device, even when the app is closed. Your app only has to register for notifications and pass its token to your backend."],
    ["Do users have to allow push notifications?", "Yes on iPhone, and yes on Android 13 and later. Both ask the user for permission, and if the user says no, your app cannot show notifications until they change it in settings. That is why when and how you ask for permission matters as much as the messages themselves."],
    ["Can push notifications be used for marketing?", "Yes, but carefully. Apple's App Store Review Guidelines say push notifications must not be required for the app to work and should not be used for promotions or direct marketing unless the user has explicitly opted in. Keep a separate opt-in for offers and give users an easy way to turn it off."],
    ["Do push notifications add much to the cost of an app?", "Basic transactional notifications, such as order updates or booking reminders, are a modest piece of work. Cost grows with segmentation, scheduling, an admin screen to send campaigns, rich media, multiple languages and analytics. Our project cost breakdowns and app cost calculator help you see the effect on your budget."],
    ["Should I use a third-party push service or build my own?", "Most apps send through Firebase Cloud Messaging and Apple's push service either way. The choice is whether your own backend decides who gets what and when, or whether you add a third-party engagement tool for campaigns. Start with your own backend for transactional messages, and add a tool later if marketing needs outgrow it."],
  ],
  body: `
<p>
  In most app projects I have worked on, notifications come up in the first call as a single word on the feature list. Then, a few weeks into development, the real questions arrive. Who decides when a reminder goes out? Can the marketing team send an offer without a developer? What happens when a user turns notifications off? Each answer changes the scope.
</p>
<p>
  This guide explains how push notifications work in plain language, which types your app is likely to need, the permission rules on iPhone and Android, what notifications add to your project and how to brief a development team so their quote reflects what you actually want.
</p>

<div class="blog-callout">
  <h4>The short answer</h4>
  <p>
    Plan notifications as a small product of their own: list every message, the event that triggers it and who controls it. Ship the transactional ones in the first release, ask for permission at a moment that makes sense to the user, and add marketing campaigns only once you know what your users value.
  </p>
</div>

<h2 id="how-push-works">How push notifications work, in plain language</h2>
<p>You do not need to build the plumbing, but knowing its parts helps you read a quote and ask the right questions.</p>
<ol>
  <li><strong>The app asks for permission.</strong> On iPhone, the app requests authorisation through Apple's <a href="https://developer.apple.com/documentation/usernotifications" target="_blank" rel="noopener">User Notifications framework</a>. On Android 13 and later, apps must ask for the <a href="https://developer.android.com/develop/ui/views/notifications/notification-permission" target="_blank" rel="noopener">notification runtime permission</a> too.</li>
  <li><strong>The phone gets a device token.</strong> This is an address for that app on that phone. The app sends it to your backend and links it to the user's account.</li>
  <li><strong>Something triggers a message.</strong> An order ships, a booking is an hour away, a new chat message arrives, or someone on your team schedules an announcement.</li>
  <li><strong>Your backend sends it through the platform service.</strong> Android messages go through <a href="https://firebase.google.com/docs/cloud-messaging" target="_blank" rel="noopener">Firebase Cloud Messaging</a>, and iPhone messages go through Apple's push service, often also routed via Firebase for convenience.</li>
  <li><strong>The phone shows it, and the tap opens the right screen.</strong> That last part, called deep linking, is where many apps fall short: a notification about an order should open that order, not the home screen.</li>
</ol>
<p>
  Your backend is the brain of this flow. If you are still deciding how to build it, our guide on <a href="/blog/mobile-app-backend-firebase-vs-custom">Firebase vs a custom backend</a> covers the trade-offs.
</p>

<h2 id="types">The types of notifications most apps need</h2>
<p>Sort every message you have in mind into one of these groups. Each group has different rules and a different owner.</p>
<table>
  <thead><tr><th>Type</th><th>Examples</th><th>Who triggers it</th><th>First release?</th></tr></thead>
  <tbody>
    <tr><td>Transactional</td><td>Order confirmed, out for delivery, payment received, password changed</td><td>The system, from an event</td><td>Yes</td></tr>
    <tr><td>Reminders</td><td>Appointment tomorrow, class starts in 30 minutes, renewal due</td><td>The system, on a schedule</td><td>Usually yes</td></tr>
    <tr><td>Social and activity</td><td>New message, someone replied, a team member assigned a task</td><td>Other users</td><td>If the app is built around it</td></tr>
    <tr><td>Announcements</td><td>New feature, service outage, change in opening hours</td><td>Your team, manually</td><td>A simple version</td></tr>
    <tr><td>Marketing</td><td>Offers, discounts, win-back messages for inactive users</td><td>Your team, by segment</td><td>Often later</td></tr>
  </tbody>
</table>
<p>
  Transactional and reminder messages are the ones users thank you for. Marketing messages are the ones that make them turn notifications off. Build trust with the first group before you lean on the second.
</p>

<h2 id="permissions">Permission and store rules you must plan for</h2>
<p>
  A user who declines the permission prompt is hard to win back, because they must go into the phone's settings to change it. Plan the request like a screen of its own:
</p>
<ul>
  <li><strong>Ask at a useful moment.</strong> Asking on the very first screen, before the user has seen any value, invites a "no". Asking right after someone books an appointment ("Want a reminder before your visit?") gives them a reason to say yes.</li>
  <li><strong>Explain first, then show the system prompt.</strong> A short in-app screen that says what you will send, and how often, sets expectations.</li>
  <li><strong>Let users choose categories.</strong> A settings screen with separate switches for order updates, reminders and offers keeps people from switching everything off.</li>
  <li><strong>Respect the store rules on marketing.</strong> Apple's <a href="https://developer.apple.com/app-store/review/guidelines/" target="_blank" rel="noopener">App Store Review Guidelines</a> say the app must not require notifications to work, and promotional pushes need explicit user opt-in. Android has similar expectations through notification channels, which let users mute one type of message while keeping others.</li>
  <li><strong>Keep personal data out of the message text.</strong> Notifications can appear on a locked screen. Show "Your test results are ready" rather than the results themselves. Our <a href="/blog/mobile-app-security-checklist">mobile app security checklist</a> covers this and other device risks.</li>
</ul>

{{cta}}

<h2 id="scope">What notifications add to your project</h2>
<p>
  This is why "notifications" on a feature list can mean a few days of work or several weeks. Check which of these you expect, and make sure the proposal names them:
</p>
<ul>
  <li><strong>Device token handling:</strong> storing tokens, updating them when they change, and handling users with several devices or who log out.</li>
  <li><strong>Event triggers on the backend:</strong> one for each transactional message, written so a retry does not send the same message twice.</li>
  <li><strong>Scheduled jobs:</strong> reminders that go out at the right time in the user's time zone, and are cancelled if the booking is cancelled.</li>
  <li><strong>Deep links:</strong> every notification opens the exact screen it is about, including when the user is logged out.</li>
  <li><strong>Notification preferences screen:</strong> categories, quiet hours if you need them, and a link to the phone's settings.</li>
  <li><strong>In-app notification inbox:</strong> a list inside the app, so messages are not lost when someone swipes them away.</li>
  <li><strong>Admin tools:</strong> a screen where your team can write, target and schedule announcements without a developer. Our guide on <a href="/blog/app-admin-panel-development">app admin panel development</a> shows what else usually lives there.</li>
  <li><strong>Rich content and languages:</strong> images, action buttons and messages in more than one language each add design and testing time.</li>
  <li><strong>Analytics:</strong> delivery, open rates and opt-out rates per category, so you can see which messages help and which annoy.</li>
  <li><strong>Other channels:</strong> some messages, such as payment receipts or one-time passwords, may belong on SMS, email or WhatsApp instead. Our <a href="/blog/whatsapp-business-api-guide">WhatsApp Business API guide</a> explains when that channel fits.</li>
</ul>
<p>
  To see how features like these move your budget, look at our <a href="/project-costs">project cost breakdowns</a> or try the <a href="/tools/app-cost-calculator">app cost calculator</a>.
</p>

<h2 id="mistakes">Common mistakes to avoid</h2>
<ul>
  <li><strong>Treating push as the only channel.</strong> Some users will never grant permission. Anything critical, like a payment failure, also needs an email, SMS or in-app message.</li>
  <li><strong>Sending too much, too soon.</strong> Frequent offers in the first week are a common reason users disable notifications or uninstall.</li>
  <li><strong>Hard-coding message text in the app.</strong> If changing a reminder's wording needs an app release and store review, your team will stop improving it. Keep message templates on the server.</li>
  <li><strong>Forgetting time zones and quiet hours.</strong> A reminder at 3 a.m. local time damages trust quickly, especially if you have users in several countries.</li>
  <li><strong>Not testing real devices.</strong> Notification behaviour differs between iOS versions, Android brands and battery-saving modes. Our <a href="/blog/mobile-app-testing-checklist">mobile app testing checklist</a> includes checks for this.</li>
</ul>

<h2 id="brief-checklist">A checklist to brief your development team</h2>
<p>Bring answers to these to your first call, and any team can quote notification work properly:</p>
<ul>
  <li>List every notification you want, with the event or schedule that triggers it.</li>
  <li>Mark which ones are needed for the first release and which can wait.</li>
  <li>Which screen should each notification open?</li>
  <li>Does your team need to send announcements or offers without a developer? To everyone, or to segments?</li>
  <li>Which messages must also go by SMS, email or WhatsApp?</li>
  <li>Do you need an in-app inbox, quiet hours or several languages?</li>
  <li>When in the user journey should the app ask for permission?</li>
  <li>What do you want to measure: delivery, opens, opt-outs or actions taken after a tap?</li>
</ul>
<p>
  A clear list like this belongs in your product requirements. Our guide on <a href="/blog/what-is-a-prd-how-to-write-a-product-requirements-document">how to write a PRD</a> shows where it fits.
</p>

<h2 id="creuto">How we approach it at Creuto</h2>
<p>
  At <a href="https://creuto.com" target="_blank" rel="noopener">Creuto</a> we map notifications against the user journey during planning, decide the permission moment together with you, and build token handling, deep links and preferences into the first release instead of adding them later. We usually ship a first working version in about 4 weeks, your code and cloud accounts live in your name from day one, and every launch comes with a 60-day warranty. To see the kind of booking and ordering apps we build, look at the <a href="/work/make-my-look">Make My Look salon app</a> and <a href="/work/flashnow">FlashNow quick commerce</a> case studies, or see our <a href="/services/mobile-app-development">mobile app development service</a>. Book a free call and we will send a clear written proposal within 24 hours.
</p>
`,
};
