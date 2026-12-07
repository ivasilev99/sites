// Builds the static pages. Run: node _build/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..');
const SYMBOLS = readFileSync(join(HERE, 'symbols.html'), 'utf8').trimEnd();
const PREVIEWS = JSON.parse(readFileSync(join(HERE, '..', 'assets', 'certs', 'preview', 'manifest.json'), 'utf8'));

const NAME = 'Velko Penev';
const EMAIL = 'velko_penev@abv.bg';
const LINKEDIN = 'https://www.linkedin.com/in/velko-penev-b3218897/';
const CV = 'assets/cv/Velko-Penev-CV.pdf';
const cvBtn = (R) => `<a class="btn btn-ghost" href="${R}${CV}" download="Velko Penev CV.pdf" type="application/pdf">${ico('i-download')}Download CV</a>`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ico = (id, cls = '') => `<svg class="ico${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#${id}"/></svg>`;
const chip = (id, cls = '') => `<span class="chip chip-ink${cls ? ' ' + cls : ''}">${ico(id)}</span>`;

/* ---------- Content (from Velko_Penev_Senior_HRBP_Resume.docx) ---------- */
const JOBS = [
  {
    company: 'Conga', full: 'Conga Ltd.', role: 'HR Business Partner', when: 'Feb to Aug 2026', place: 'Sofia', trade: 'Software product development',
    summary: 'Same people, same scope: the business and the role moved from PROS to Conga, and so did I.',
    duties: [
      'Continued as HR Business Partner after the business and the role moved from PROS to Conga, with the same scope and responsibilities.',
      'Supported employees and business stakeholders across the organization on HR matters.',
    ],
    tools: [],
  },
  {
    company: 'PROS', full: 'PROS Ltd.', role: 'HR Business Partner', when: 'Jun 2022 to Feb 2026', place: 'Sofia', trade: 'Software product development',
    summary: 'HR partner for more than 300 people in Bulgaria, from engineering to marketing.',
    duties: [
      'Partnered with managers for a workforce of more than 300 in Bulgaria across Product, Product Management, Cloud Infrastructure, Professional Services, Technical Support and Marketing.',
      'Advised managers on team effectiveness, process improvements, employee relations, conflict escalations, performance and promotion requests.',
      'Worked with global HR and business leaders in the US and EMEA on strategic decisions and organizational change.',
      'Took part in budgeting and forecasting with local and global functions.',
      'Ran annual compensation reviews, performance and career development, onboarding and offboarding.',
      'Held final-stage recruitment assessments: motivation, soft skills, behaviour, and team and cultural fit.',
      'Reported to the VP of HR for EMEA and APAC.',
    ],
    tools: ['Workday', 'Greenhouse'],
  },
  {
    company: 'TIS', full: 'Treasury Intelligence Solutions (TIS GmbH)', role: 'HR Generalist', when: 'Oct 2020 to May 2022', place: 'Sofia', trade: 'FinTech',
    summary: 'The whole HR desk for more than 100 people in Bulgaria.',
    duties: [
      'Supported more than 100 employees in Bulgaria, partnering with local and global management on people matters and growth.',
      'Worked with global HR and functional leaders on people initiatives, budgeting and forecasting.',
      'Ran local HR administration, payroll and accounting activities, and coordinated external providers.',
      'Handled recruitment end to end, employment documents, onboarding, performance reviews and employee surveys.',
      'Turned survey feedback into engagement initiatives.',
    ],
    tools: ['BambooHR', 'SmartRecruiters', 'Confluence', 'Jira', 'Google Drive'],
  },
  {
    company: 'QaiWare', full: 'QaiWare Ltd.', role: 'Agile HR Generalist, HR Manager (maternity cover)', when: 'Feb 2018 to Sep 2020', place: 'Bulgaria', trade: 'FinTech software development',
    summary: 'HR inside Scrum teams, and two years running HR for the company.',
    duties: [
      'Supported more than 50 software engineers, technical product owners and delivery managers across locations in Bulgaria.',
      'Covered the HR Manager role from April 2018 to July 2020, reporting directly to the leadership team.',
      'Ran recruitment, employee relations, performance and career development, HR administration and payroll.',
      'Worked with Scrum teams on development, conflict resolution and organizational needs.',
    ],
    tools: [],
  },
  {
    company: 'Talent Hunter', full: 'Talent Hunter Ltd.', role: 'Senior Recruitment Consultant', when: 'May 2014 to Jan 2018', place: 'Sofia', trade: 'IT and telecom recruitment',
    summary: 'Recruitment for IT and telecom clients in Bulgaria and abroad.',
    duties: [
      'Recruited end to end for software development, IT support, infrastructure, QA, management and business services roles.',
      'Advised clients on role profiles and the local market; interviewed, supported account management and led additional projects.',
      'Mentored new team members and guided candidates through each process.',
    ],
    tools: [],
  },
  {
    company: 'Inditex', full: 'Inditex Ltd. (Zara, Bershka)', role: 'Supervisor, Staff Responsible', when: 'Mar 2012 to Mar 2014', place: 'Sofia', trade: 'Retail',
    summary: 'Where it started: a store team of 10 to 12 people.',
    duties: [
      'Ran store operations and a team of 10 to 12: schedules, training, hiring, onboarding and performance feedback.',
      'Worked with head office, Sales and HR in Bulgaria, Spain and Romania; tracked sales and KPI reports.',
    ],
    tools: [],
  },
];

const EXPERTISE = [
  ['i-shake', 'Business partnering', 'Managers get one person who knows their teams, their numbers and their open questions, and who brings the global HR view with it.'],
  ['i-compass', 'Organizational change', 'Restructures and transitions explained early and run step by step, as when a whole business moved from PROS to Conga.'],
  ['i-chat', 'Employee relations', 'Conflicts and escalations handled in the room, with a psychologist’s ear for what sits under the complaint.'],
  ['i-coins', 'Compensation and performance', 'Annual compensation reviews, performance cycles, promotions and career development.'],
  ['i-trend', 'Workforce planning', 'Budgeting and forecasting with local and global finance and functional leads.'],
  ['i-search', 'Talent acquisition', 'Four years as a recruiter, so final-stage interviews look past the CV to motivation and fit.'],
];

const SKILLS = [
  ['People partnering', 'HR business partnering, strategic and operational HR, employee relations, organizational change'],
  ['Talent', 'Talent acquisition, final-stage assessment, onboarding and offboarding, career development'],
  ['Reward and planning', 'Compensation reviews, performance cycles, workforce planning, budgeting and forecasting'],
  ['Engagement', 'Employee surveys and the initiatives that follow them'],
  ['HRIS and tools', 'Workday, Greenhouse, BambooHR, SmartRecruiters, Confluence, Jira, Google Drive'],
  ['Ways of working', 'Scrum (PSM I), psychodrama, group facilitation'],
];

const CERTS = [
  { name: 'Professional Scrum Master I', by: 'Scrum.org', when: 'May 2020', file: 'professional-scrum-master-i' },
  { name: 'Agile Software Development with Scrum', by: 'SoftUni, Bulgaria', when: 'May 2020' },
  { name: 'Psychodrama Therapist, Assistant Therapist level', by: 'Chiron, Bulgaria', when: 'Apr 2014', note: '800+ practice hours since 2008' },
  { name: 'Information Technologies for IT Recruiters', by: 'MNKnowledge, Bulgaria', when: 'Jun 2015' },
];

const DEGREES = [
  ['Master’s in Brand Management', 'New Bulgarian University, Sofia, 2017'],
  ['Bachelor’s in Psychology', 'Social and Organizational Psychology, New Bulgarian University, Sofia, 2014'],
];

const LANGS = [['Bulgarian', 'Native'], ['English', 'Fluent'], ['Spanish', 'Intermediate']];

/* ---------- Shell ---------- */
const NAV = [['about', 'About', ''], ['experience', 'Experience', 'experience/'], ['education', 'Education', 'education/']];
const href = (R, path) => (R + path) || './';

function page({ R, active, title, desc, body, ogTitle }) {
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(ogTitle || title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${R}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1220">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${R}apple-touch-icon.png">
<link rel="preload" href="${R}site/fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>
  (function () {
    var d = document.documentElement, t = null;
    try { t = new URLSearchParams(location.search).get('theme') || localStorage.getItem('theme'); } catch (e) {}
    if (t !== 'light' && t !== 'dark') t = 'dark';
    d.setAttribute('data-theme', t);
    d.classList.add('js');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', t === 'light' ? '#f6f5f2' : '#0b1220');
  })();
</script>
<link rel="stylesheet" href="${R}site/site.css">
<link rel="stylesheet" href="${R}site/velko.css">
<script src="${R}site/site.js" defer></script>
</head>
<body>
<svg class="sprite" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
${SYMBOLS}
</svg>

<a class="skip" href="#main">Skip to content</a>

<header class="nav-wrap">
  <nav class="nav" aria-label="Main">
    <a class="mark" href="${href(R, '')}" aria-label="${NAME}, about">
      <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" class="mark-bg"/><g class="mark-fg"><path d="M13 22l7.5 20L28 22M37 42V22h6.5a6.5 6.5 0 0 1 0 13H37"/></g></svg>
      <span>${NAME}</span>
    </a>
    <ul class="nav-links">
      <li class="pill-ind" aria-hidden="true"></li>
${NAV.map(([k, label, p]) => `      <li><a href="${href(R, p)}"${k === active ? ' aria-current="page"' : ''}>${label}</a></li>`).join('\n')}
    </ul>
    <div class="nav-end">
      <button class="theme-btn" type="button" aria-label="Switch to light theme">
        ${ico('i-sun', 'ico-sun')}
        ${ico('i-moon', 'ico-moon')}
      </button>
      <a class="btn btn-accent btn-sm" href="mailto:${EMAIL}">Email</a>
    </div>
  </nav>
</header>
<nav class="tabbar" aria-label="Pages">
  <ul>
    <li class="pill-ind" aria-hidden="true"></li>
${NAV.map(([k, label, p]) => `    <li><a href="${href(R, p)}"${k === active ? ' aria-current="page"' : ''}>${label}</a></li>`).join('\n')}
  </ul>
</nav>

<main id="main">
${body}
  <section class="wrap" id="contact" aria-labelledby="ct-h">
    <div class="cta">
      <img class="portrait" src="${R}assets/img/velko.jpg" width="600" height="600" alt="${NAME}">
      <div class="cta-copy">
        <h2 id="ct-h">Looking for an HR Business Partner?</h2>
        <p>Someone managers call first, and employees trust.</p>
      </div>
      <div class="actions">
        <a class="btn btn-accent" href="mailto:${EMAIL}">${ico('i-mail')}Email me</a>
        <a class="btn btn-ghost" href="${LINKEDIN}" target="_blank" rel="noopener">${ico('i-in', 'ico-fill')}LinkedIn</a>
        ${cvBtn(R)}
      </div>
    </div>
  </section>
</main>

<footer class="foot wrap">
  <p>© 2026 ${NAME}. Product names and logos are trademarks of their owners.</p>
  <a href="#main">Back to top</a>
</footer>
</body>
</html>
`;
}

const pageHead = (h1, lead, extra = '') => `  <header class="page-head wrap">
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>${extra}
  </header>
`;

/* ---------- About ---------- */
function about() {
  const R = '';
  const body = `  <section class="hero wrap" id="top">
    <div class="hero-copy">
      <p class="hello"><span class="dot" aria-hidden="true"></span>Hi, I'm Velko Penev</p>
      <h1>I help managers lead <em>people</em>, not just teams.</h1>
      <p class="lead">I'm an HR Business Partner in Sofia with a degree in organizational psychology. At PROS I partnered with the leaders of more than 300 people in Bulgaria, from cloud engineers to marketing.</p>
      <div class="actions">
        <a class="btn btn-accent" href="experience/">See my experience${ico('i-arrow')}</a>
        <a class="btn btn-ghost" href="mailto:${EMAIL}">${ico('i-mail')}Email me</a>
        ${cvBtn(R)}
      </div>
    </div>

    <figure class="me" aria-label="About Velko in short">
      <div class="me-head">
        <img class="me-photo" src="assets/img/velko.jpg" width="600" height="600" alt="${NAME}">
        <figcaption><b>${NAME}</b><span>Senior HR Business Partner</span></figcaption>
      </div>
      <dl class="me-rows">
        <div><dt>${ico('i-pin')}Based in</dt><dd>Sofia, Bulgaria</dd></div>
        <div><dt>${ico('i-chat')}Speaks</dt><dd>Bulgarian, English, Spanish</dd></div>
        <div><dt>${ico('i-users')}Supported</dt><dd>300+ employees at PROS</dd></div>
        <div><dt>${ico('i-cal')}In people work</dt><dd>Since 2012</dd></div>
        <div><dt>${ico('i-heart')}Also</dt><dd>Assistant psychotherapist</dd></div>
      </dl>
    </figure>
  </section>

  <section class="section wrap split" aria-labelledby="who-h">
    <h2 id="who-h">From psychology to the people side of tech</h2>
    <div class="prose">
      <p>I studied social and organizational psychology, and my first team was a Zara store crew of a dozen people. Then came four years of recruiting engineers for IT and telecom companies, so I learned what tech teams need before I worked inside one.</p>
      <p>Since 2018 I have done HR from the inside: in Scrum teams at QaiWare, as the whole HR desk at TIS, and as HR Business Partner at PROS and then Conga. Alongside it I practise psychodrama, more than 800 hours of it since 2008.</p>
      <ol class="path" aria-label="Career path">
        <li><span class="yr">2014</span><b>Recruitment consultant</b></li>
        <li><span class="yr">2018</span><b>HR generalist and HR manager</b></li>
        <li class="on"><span class="yr">2022 <span class="now">to 2026</span></span><b>HR Business Partner</b></li>
      </ol>
    </div>
  </section>

  <section class="section wrap" aria-labelledby="do-h">
    <div class="off-head">
      <h2 id="do-h">What I do for a business</h2>
      <p>Six areas where managers and employees have counted on me.</p>
    </div>
    <ul class="off-grid expertise">
${EXPERTISE.map(([ic, b, s]) => `      <li>${chip(ic)}<b>${b}</b><span>${s}</span></li>`).join('\n')}
    </ul>
  </section>

  <section class="section wrap split" aria-labelledby="psy-h">
    <h2 id="psy-h">The psychodrama side</h2>
    <div class="prose">
      <p>Psychodrama works through action: people step into a scene instead of only talking about it. I trained at Chiron as an assistant therapist and have practised since 2008. Since March 2026 I work as an assistant psychotherapist at the Kamino Center.</p>
      <p>It shapes how I do HR. A hard conversation is easier when you can see it from the other chair, and that is often what I help a manager or an employee do.</p>
      <ul class="facts">
        <li><b>800+</b> practice hours</li>
        <li><b>2008</b> first session</li>
      </ul>
    </div>
  </section>

  <section class="section wrap split" aria-labelledby="kit-h">
    <h2 id="kit-h">Expertise and tools</h2>
    <dl class="kit">
${SKILLS.map(([k, v]) => `      <div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
    </dl>
  </section>

  <section class="section wrap" aria-labelledby="more-h">
    <h2 id="more-h" class="sr">More about my work</h2>
    <ul class="go">
      <li><a href="experience/"><b>Experience</b><span>Six roles since 2012, and what I owned in each</span>${ico('i-arrow')}</a></li>
      <li><a href="education/"><b>Education</b><span>Psychology, brand management and certificates</span>${ico('i-arrow')}</a></li>
      <li><a href="${CV}" download="Velko Penev CV.pdf"><b>CV in PDF</b><span>Everything on one page, ready to forward</span>${ico('i-arrow')}</a></li>
    </ul>
  </section>
`;
  return page({
    R, active: 'about', title: 'Velko Penev: HR Business Partner, Sofia',
    desc: 'Velko Penev is an HR Business Partner in Sofia. He partnered with the leaders of 300+ employees at PROS and Conga, with a background in organizational psychology and psychodrama.',
    body,
  });
}

/* ---------- Experience ---------- */
function experience() {
  const R = '../';
  const jobs = JOBS.map((j, i) => `      <li class="job${i === 0 ? ' job-now' : ''}">
        <div class="job-side">
          <span class="when">${j.when}</span>
          <span class="place">${j.place}</span>
        </div>
        <div class="job-main">
          <h2>${esc(j.company)}</h2>
          <p class="pos">${esc(j.role)}</p>
          <p class="sum">${esc(j.summary)} <span class="trade">${esc(j.full)} · ${esc(j.trade)}</span></p>
          <ul class="duties">
${j.duties.map((d) => `            <li>${esc(d)}</li>`).join('\n')}
          </ul>${j.tools.length ? `
          <div class="tags" aria-label="Tools at ${esc(j.company)}">
            ${j.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join('\n            ')}
          </div>` : ''}
        </div>
      </li>`).join('\n');
  const body = pageHead('Experience', 'Fourteen years with people: retail, recruitment, then HR in fintech and software product companies.', `
    <ul class="facts">
      <li><b>300+</b> employees supported at PROS</li>
      <li><b>100+</b> at TIS</li>
      <li><b>50+</b> at QaiWare</li>
    </ul>`) + `
  <section class="wrap page-body" aria-label="Roles">
    <ol class="jobs">
${jobs}
      <li class="job job-lab">
        <div class="job-side">
          <span class="when">Mar 2026 to now</span>
          <span class="place">Sofia</span>
        </div>
        <div class="job-main">
          <h2>Kamino Center</h2>
          <p class="pos">Assistant Psychotherapist</p>
          <p class="sum">Psychodrama practice alongside HR work, with 800+ practice hours since 2008.</p>
        </div>
      </li>
    </ol>
  </section>
`;
  return page({ R, active: 'experience', title: 'Experience: Velko Penev', desc: 'HR Business Partner at Conga and PROS, HR Generalist at TIS and QaiWare, recruitment consultant at Talent Hunter, and supervisor at Inditex.', body });
}

/* ---------- Education ---------- */
function education() {
  const R = '../';
  const withFile = CERTS.filter((c) => c.file);
  const body = pageHead('Education and training', 'A psychology degree, a master’s in brand management, and certificates in Scrum and psychodrama.') + `
  <section class="wrap page-body edu" aria-labelledby="cert-h">
    <div class="edu-main">
      <h2 id="cert-h">Certificates</h2>
      <ul class="certs">
${CERTS.map((c) => {
  const meta = `<small>${esc(c.by)}, ${c.when}${c.note ? `. ${esc(c.note)}` : ''}</small>`;
  if (!c.file) return `        <li>${chip('i-award')}<span class="cert-name">${esc(c.name)}${meta}</span></li>`;
  const pdf = `${R}assets/certs/${c.file}.pdf`;
  return `        <li>${chip('i-award')}<span class="cert-name">${esc(c.name)}${meta}</span><a class="pill-link cert-open" href="${pdf}" target="_blank" rel="noopener" data-cert="${c.file}" aria-haspopup="dialog">${ico('i-eye')}View<span class="sr"> the ${esc(c.name)} certificate</span></a><a class="cert-dl" href="${pdf}" download="Velko-Penev-${c.file}.pdf" type="application/pdf" aria-label="Download the ${esc(c.name)} PDF" title="Download PDF">${ico('i-download')}</a></li>`;
}).join('\n')}
      </ul>
      <script type="application/json" id="cert-data">${JSON.stringify(Object.fromEntries(withFile.map((c) => [c.file, { title: c.name, pdf: `${R}assets/certs/${c.file}.pdf`, file: `Velko-Penev-${c.file}.pdf`, pages: PREVIEWS[c.file].pages.map(([w, h], i) => [`${R}assets/certs/preview/${c.file}-${i + 1}.webp`, w, h]) }])))}</script>
      <dialog class="cert-dlg" aria-labelledby="dlg-h">
        <div class="dlg-head">
          <div><h2 id="dlg-h"></h2><p class="dlg-sub"></p></div>
          <div class="dlg-act">
            <a class="theme-btn dlg-tab" href="#" target="_blank" rel="noopener" aria-label="Open the PDF in a new tab" title="Open in new tab">${ico('i-ext')}</a>
            <a class="theme-btn dlg-dl" href="#" download type="application/pdf" aria-label="Download the PDF" title="Download PDF">${ico('i-download')}</a>
            <button class="theme-btn dlg-x" type="button" aria-label="Close preview" title="Close">${ico('i-x')}</button>
          </div>
        </div>
        <div class="dlg-body" tabindex="0"></div>
      </dialog>
    </div>

    <div class="side">
      <div class="side-block">
        <h2>University</h2>
        <ul>
${DEGREES.map(([b, s]) => `          <li>${ico('i-landmark')}<span>${b} <small>${s}</small></span></li>`).join('\n')}
        </ul>
      </div>
      <div class="side-block">
        <h2>Languages</h2>
        <ul>
${LANGS.map(([l, v]) => `          <li>${ico('i-chat')}<span>${l} <small>${v}</small></span></li>`).join('\n')}
        </ul>
      </div>
    </div>
  </section>
`;
  return page({ R, active: 'education', title: 'Education and training: Velko Penev', desc: 'Psychology and brand management at New Bulgarian University, Professional Scrum Master I, and psychodrama training at Chiron.', body });
}

/* ---------- Write ---------- */
function write(rel, html) {
  const f = join(OUT, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, html);
  console.log('wrote', rel);
}
write('index.html', about());
write('experience/index.html', experience());
write('education/index.html', education());
