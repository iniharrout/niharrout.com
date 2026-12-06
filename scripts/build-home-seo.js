#!/usr/bin/env node
/**
 * Homepage: the founder section (for searches on Nihar Ranjan Rout) and the keyword FAQs added to the FAQ list and
 * its FAQPage data. The homepage is deliberately short (offers, proof, founder, guides, FAQ, contact); the hire,
 * industries, technology and where-we-work blocks it used to carry now live on their own pages, and this script
 * removes any left over. Sections sit between <!-- home:<name> --> markers in index.html, so reruns replace them.
 * Run through `node scripts/build-all.js` (after build-blog.js and build-services-pages.js).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FILE = path.join(ROOT, 'index.html');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ARROW = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// ---- founder: entity facts for searches on the name
const founderSection = () => `    <section class="home-founder ed-section" id="about-nihar" aria-labelledby="about-nihar-title">
      <div class="wrap home-founder-in">
        <figure class="home-founder-photo">
          <img src="/assets/nihar-office-900.jpg" srcset="/assets/nihar-office-480.jpg 480w, /assets/nihar-office-900.jpg 1000w" sizes="(max-width: 900px) 92vw, 520px" width="1000" height="750" alt="Nihar Ranjan Rout, founder and CEO of Creuto, at the Creuto office in Bhubaneswar" loading="lazy" decoding="async">
        </figure>
        <div class="home-founder-copy">
          <p class="ed-label">About the founder</p>
          <h2 class="section-title" id="about-nihar-title">Meet Nihar Ranjan Rout, founder and CEO of Creuto.</h2>
          <p>Nihar Ranjan Rout founded Creuto, a software, mobile app and AI development company working with startups and enterprises in the US, UK, Australia, the UAE and India. Over 8+ years in product leadership, Nihar has shipped 120+ products, from custom ERPs for manufacturers to consumer booking apps and quick commerce platforms. Having built Creuto itself, Nihar also advises other companies on branding, marketing and sales systems.</p>
          <p>Every project starts with Nihar: a free call, a written plan, and the same person accountable from the PRD to launch. Creuto is an OpenAI Select Partner and rated 5.0 on Clutch from 16 verified reviews.</p>
          <ul class="home-founder-facts">
            <li><strong>8+ years</strong><span>in product leadership</span></li>
            <li><strong>120+</strong><span>products shipped</span></li>
            <li><strong>5.0</strong><span>on Clutch, 16 reviews</span></li>
            <li><strong>OpenAI</strong><span>Select Partner</span></li>
          </ul>
          <p class="home-founder-links"><a href="/about" class="link-arrow">Read Nihar&rsquo;s story ${ARROW}</a><a href="https://www.linkedin.com/in/iniharrout" target="_blank" rel="noopener">LinkedIn</a><a href="/about/facts">Company fact sheet</a></p>
        </div>
      </div>
    </section>`;

// ---- keyword FAQs (added after the first question, mirrored in the FAQPage data)
const FAQ = [
  ['Who is Nihar Ranjan Rout?', 'Nihar Ranjan Rout is the founder and CEO of Creuto, a software, mobile app and AI development company that builds for startups and enterprises worldwide. Nihar has 8+ years in product leadership, has shipped 120+ products and works directly with every client, from the first call to launch.'],
  ['Which countries does Creuto work with?', 'We work with startups and enterprises in the US, UK, Canada, Australia, New Zealand, the UAE, Singapore, Vietnam and India, from cities such as New York, San Francisco, London, Toronto, Sydney and Dubai, with calls planned around each client\'s working day. Our delivery team is based in India.'],
  ['What does Creuto build?', 'AI and business automation (AI agents, workflow automation, system integrations), custom software such as ERP, CRM, internal dashboards and enterprise platforms, and SaaS and product engineering: web applications, mobile apps for Android and iOS, and MVPs. The cloud and DevOps setup to run them is part of the work.'],
  ['Does Creuto help with branding, marketing and sales?', 'Yes. Nihar Ranjan Rout built Creuto and runs its branding, marketing and sales on systems for email outreach, sales follow-up and blog publishing. He works with other companies on the same: branding and positioning, marketing strategy, sales process automation, email marketing for sales and blog automation, installed with your team. Start with a free 30-minute call.'],
  ['How much does app development cost?', 'It depends on the features, platforms and integrations you need. Use the free app timeline calculator to see how long it takes, or book a free 30-minute call and get a written proposal within 24 hours.'],
];
const faqItem = ([q, a]) => `          <div class="faq-item-minimal" data-home-seo-faq>
            <button class="faq-question-btn" aria-expanded="false">
              <span>${esc(q)}</span>
              <span class="faq-toggle-sign" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer-pane">
              ${esc(a)}
            </div>
          </div>
`;


// ---- write
let html = fs.readFileSync(FILE, 'utf8');
function region(name, content, beforeMarker) {
  const re = new RegExp(`[ \\t]*<!-- home:${name} -->[\\s\\S]*?<!-- /home:${name} -->\\n?`);
  const block = `    <!-- home:${name} -->\n${content}\n    <!-- /home:${name} -->\n`;
  if (re.test(html)) { html = html.replace(re, () => block); return; }
  const at = html.indexOf(beforeMarker);
  if (at < 0) throw new Error('anchor not found for ' + name + ': ' + beforeMarker);
  const lineStart = html.lastIndexOf('\n', at) + 1;
  html = html.slice(0, lineStart) + block + '\n' + html.slice(lineStart);
}
for (const gone of ['hire', 'industries', 'technology', 'where']) {
  html = html.replace(new RegExp(`[ \\t]*<!-- home:${gone} -->[\\s\\S]*?<!-- /home:${gone} -->\\n*`), '');
}
region('founder', founderSection(), '<section class="blog-section ed-section" id="insights">');

// FAQ list: remove earlier copies, add after the first item
html = html.replace(/[ \t]*<div class="faq-item-minimal" data-home-seo-faq>[\s\S]*?<\/div>\n[ \t]*<\/div>\n/g, '');
const firstEnd = html.indexOf('</div>\n          </div>\n', html.indexOf('<div class="faq-item-minimal open">'));
if (firstEnd < 0) throw new Error('first FAQ item not found');
const insertAt = firstEnd + '</div>\n          </div>\n'.length;
html = html.slice(0, insertAt) + FAQ.map(faqItem).join('') + html.slice(insertAt);

// FAQPage data: keep it in step with the visible list (edit only the JSON-LD block whose type is FAQPage)
html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, json, c) => {
  let data;
  try { data = JSON.parse(json); } catch (e) { return m; }
  if (data['@type'] !== 'FAQPage') return m;
  const names = new Set(FAQ.map(([q]) => q));
  const rest = data.mainEntity.filter((x) => !names.has(x.name));
  data.mainEntity = [rest[0], ...FAQ.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })), ...rest.slice(1)];
  return `${a}\n  ${JSON.stringify(data, null, 2).replace(/\n/g, '\n  ')}\n  ${c}`;
});

fs.writeFileSync(FILE, html);
console.log('home seo: founder section, ' + FAQ.length + ' FAQs, old home blocks removed');
