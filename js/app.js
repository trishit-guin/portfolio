/* ── app.js ── init, state, page renderer ── */

/* ─── Page Renderers ─── */
const Pages = (() => {
  function inject(html) {
    const el = document.getElementById('editor-content');
    el.innerHTML = html;
    el.classList.remove('page-fade');
    void el.offsetWidth; // reflow
    el.classList.add('page-fade');
  }

  function ln(n) { return `<span class="ln">${n}</span>`; }
  function kw(s) { return `<span class="kw">${s}</span>`; }
  function fn(s) { return `<span class="fn">${s}</span>`; }
  function str(s) { return `<span class="str">"${s}"</span>`; }
  function num(s) { return `<span class="num">${s}</span>`; }
  function cm(s) { return `<span class="cm">// ${s}</span>`; }
  function tp(s) { return `<span class="tp">${s}</span>`; }
  function pr(s) { return `<span class="pr">${s}</span>`; }
  function pn(s) { return `<span class="pn">${s}</span>`; }

  /* ── WELCOME ── */
  function welcome() {
    inject(`
    <div class="welcome-wrap">
      <div class="welcome-hero">
        <img src="public/pfp.jpg" alt="Trishit Guin" class="avatar"/>
        <div>
          <div class="welcome-name">Trishit Guin</div>
          <div class="welcome-title">Full-Stack Developer &amp; B.E. IT Student @ PICT</div>
          <div class="welcome-loc">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" width="13" height="13"><path d="M8 1a5 5 0 015 5c0 3-5 9-5 9S3 9 3 6a5 5 0 015-5z"/><circle cx="8" cy="6" r="1.5"/></svg>
            Pune, Maharashtra, India
          </div>
        </div>
      </div>
      <div class="quick-actions">
        <button class="qa-btn" onclick="Tabs.open('projects')">
          <span class="qa-icon">🚀</span>
          <div><div class="qa-label">View Projects</div><div class="qa-desc">Explore my work</div></div>
        </button>
        <button class="qa-btn" onclick="Tabs.open('experience')">
          <span class="qa-icon">💼</span>
          <div><div class="qa-label">Experience</div><div class="qa-desc">My career timeline</div></div>
        </button>
        <button class="qa-btn" onclick="Tabs.open('skills')">
          <span class="qa-icon">⚡</span>
          <div><div class="qa-label">Skills</div><div class="qa-desc">Tech stack &amp; proficiency</div></div>
        </button>
        <button class="qa-btn" onclick="Tabs.open('contact')">
          <span class="qa-icon">✉️</span>
          <div><div class="qa-label">Contact Me</div><div class="qa-desc">Let's work together</div></div>
        </button>
      </div>
      <div class="welcome-section-title">Recent Files</div>
      <div class="recent-files">
        ${[['about.json','about','{ }'],['projects.js','projects','JS'],['experience.yaml','experience','YML'],['education.md','education','MD'],['skills.html','skills','HTML']].map(([label,id,icon])=>`
        <div class="recent-file" onclick="Tabs.open('${id}')" tabindex="0" role="button">
          <span class="rf-icon" style="font-size:11px;font-family:'Fira Code',monospace;background:var(--vsc-actbar);padding:1px 6px;border-radius:2px;color:var(--vsc-muted)">${icon}</span>
          <span class="rf-name">${label}</span>
        </div>`).join('')}
      </div>
      <div class="welcome-section-title">Keyboard Shortcuts</div>
      <div class="kbd-tips">
        <div class="kbd-tip"><kbd>Ctrl+K</kbd><span style="color:var(--vsc-muted)">Command Palette</span></div>
        <div class="kbd-tip"><kbd>Ctrl+\`</kbd><span style="color:var(--vsc-muted)">Toggle Terminal</span></div>
        <div class="kbd-tip"><kbd>Ctrl+B</kbd><span style="color:var(--vsc-muted)">Toggle Sidebar</span></div>
        <div class="kbd-tip"><kbd>Ctrl+Shift+P</kbd><span style="color:var(--vsc-muted)">Command Palette</span></div>
      </div>
    </div>`);
  }

  /* ── ABOUT ── */
  function about() {
    // indent helper: n spaces using &nbsp; for HTML
    const sp = n => '&nbsp;'.repeat(n);
    const lines = [
      `${ln(1)}${pn('{')}`,
      `${ln(2)}${sp(2)}${pr('"name"')}${pn(':')} ${str('Trishit Guin')}${pn(',')}`,
      `${ln(3)}${sp(2)}${pr('"college"')}${pn(':')} ${str('Pune Institute of Computer Technology')}${pn(',')}`,
      `${ln(4)}${sp(2)}${pr('"degree"')}${pn(':')} ${str('B.E. Information Technology')}${pn(',')}`,
      `${ln(5)}${sp(2)}${pr('"cgpa"')}${pn(':')} ${num('9.232')}${pn(',')}`,
      `${ln(6)}${sp(2)}${pr('"graduation"')}${pn(':')} ${str('2027')}${pn(',')}`,
      `${ln(7)}${sp(2)}${pr('"location"')}${pn(':')} ${str('Pune, Maharashtra, India')}${pn(',')}`,
      `${ln(8)}${sp(2)}${pr('"email"')}${pn(':')} ${str('trishitguin2005@gmail.com')}${pn(',')}`,
      `${ln(9)}${sp(2)}${pr('"phone"')}${pn(':')} ${str('+91 8848543530')}${pn(',')}`,
      `${ln(10)}${sp(2)}${pr('"status"')}${pn(':')} ${str('Open to internships &amp; full-time roles')}${pn(',')}`,
      `${ln(11)}${sp(2)}${pr('"interests"')}${pn(':')} ${pn('[')}`,
      `${ln(12)}${sp(4)}${str('Full-Stack Web Development')}${pn(',')}`,
      `${ln(13)}${sp(4)}${str('Blockchain &amp; Web3')}${pn(',')}`,
      `${ln(14)}${sp(4)}${str('AI / ML Integration')}${pn(',')}`,
      `${ln(15)}${sp(4)}${str('Cybersecurity')}${pn(',')}`,
      `${ln(17)}${sp(2)}${pn(']')}${pn(',')}`,
      `${ln(18)}${sp(2)}${pr('"links"')}${pn(':')} ${pn('{')}`,
      `${ln(19)}${sp(4)}${pr('"github"')}${pn(':')} ${str('https://github.com/trishit-guin')}${pn(',')}`,
      `${ln(20)}${sp(4)}${pr('"linkedin"')}${pn(':')} ${str('https://linkedin.com/in/trishit-guin')}${pn(',')}`,
      `${ln(21)}${sp(4)}${pr('"email"')}${pn(':')} ${str('trishitguin2005@gmail.com')}`,
      `${ln(22)}${sp(2)}${pn('}')}`,
      `${ln(23)}${pn('}')}`,
    ];
    inject(`<div class="code-block">${lines.map(l=>`<div class="code-line">${l}</div>`).join('')}</div>`);
  }

  /* ── PROJECTS ── */
  function projects() {
    const PROJECTS = [
      { name:'AyuTrace', desc:'Blockchain-based traceability system for Ayurvedic products from harvest to final product using Hyperledger Fabric. Integrated unique QR codes at each supply chain stage for data immutability.', stack:['Node.js','Express.js','React.js','PostgreSQL','Hyperledger Fabric','Blockchain'], link:'https://github.com/trishit-guin' },
      { name:'Yojana Mitra', desc:'AI-assisted government scheme discovery platform that matches farmers with personalized scheme eligibility and recommendations. WhatsApp chatbot with voice support as the primary access method.', stack:['Node.js','Express.js','React.js','MongoDB','Twilio WhatsApp API','AI'], link:'https://github.com/trishit-guin' },
      { name:'Stock2Door', desc:'Sustainable logistics platform with CO2-minimization for eco-friendly route optimization. Unified WMS-TMS architecture to automate end-to-end tracking from warehouse to delivery.', stack:['Next.js','Node.js','Express.js','MongoDB','Google Maps API'], link:'https://github.com/trishit-guin' },
      { name:'DevFolio', desc:'This VS Code-themed developer portfolio — a single-page app with tabs, sidebar, terminal, command palette, and tab scroll built in pure HTML/CSS/JS.', stack:['HTML','CSS','JavaScript','Fira Code'], link:'https://github.com/trishit-guin' },
    ];
    const header = `<div style="margin-bottom:20px"><div class="code-line" style="display:block">${ln(1)}${kw('const')} ${fn('projects')} ${pn('=')} ${pn('[')}</div></div>`;
    const cards = `<div class="projects-grid">${PROJECTS.map(p=>`
      <a href="${p.link}" target="_blank" rel="noopener" class="proj-card" style="display:block;text-decoration:none">
        <div class="proj-name">📁 ${p.name}</div>
        <div class="proj-desc">${p.desc}</div>
        <div class="proj-stack">${p.stack.map(t=>`<span class="stack-pill">${t}</span>`).join('')}</div>
        <div class="proj-meta"><span style="color:var(--vsc-accent);font-size:11px">View Project →</span></div>
      </a>`).join('')}</div>`;
    const footer = `<div style="margin-top:20px"><div class="code-line" style="display:block">${ln(PROJECTS.length+2)}${pn('];')}</div></div>`;
    inject(header + cards + footer);
  }

  /* ── EXPERIENCE ── */
  function experience() {
    // YAML token helpers
    function yk(s)  { return `<span style="color:var(--vsc-prop)">${s}</span>`; }       // key
    function yv(s)  { return `<span style="color:var(--vsc-string)">'${s}'</span>`; }    // string value
    function yd(s)  { return `<span style="color:var(--vsc-num)">${s}</span>`; }          // number/date
    function yc(s)  { return `<span style="color:var(--vsc-comment)"># ${s}</span>`; }   // comment
    function ysep() { return `<span style="color:var(--vsc-muted)">---</span>`; }

    const yamlHeader = `<div class="code-block" style="margin-bottom:28px">
      <div class="code-line">${ln(1)}${ysep()} ${yc('experience.yaml')}</div>
      <div class="code-line">${ln(2)}${yk('developer')}${pn(':')} ${yv('Trishit Guin')}</div>
      <div class="code-line">${ln(3)}${yk('role')}${pn(':')} ${yv('Full-Stack Developer')}</div>
      <div class="code-line">${ln(4)}${yk('location')}${pn(':')} ${yv('Pune, India')}</div>
      <div class="code-line">${ln(5)}${yk('status')}${pn(':')} ${yv('Open to work')}</div>
      <div class="code-line" style="margin-top:4px">${ln(6)}${yk('timeline')}${pn(':')} ${yc('entries below')}</div>
    </div>`;

    const items = [
      { role:'Full Stack Intern', company:'Vislona', period:'Aug 2025 – Sep 2025',
        achievements:['Developed an AI-powered career assistant website using the Gemini API.','Implemented features to generate resumes, cover letters, ATS reports, interview FAQs and project ideas.','Delivered a production-ready product within a focused 1-month internship.'] },
      { role:'Public Relations Officer', company:'Pictoreal', period:'Jun 2025 – Present',
        achievements:['Managing outreach, collaborations, and interview invitations with prominent personalities.','Driving community engagement and brand visibility for the organization.'] },
      { role:'Event Coordinator', company:'Pictoreal', period:'Apr 2025 – Jun 2025',
        achievements:['Planned and executed the flagship Magazine Release Event for 150+ attendees.','Handled end-to-end logistics, publicity, and guest engagement.'] },
    ];
    const timeline = `<div class="timeline">${items.map(item=>`
      <div class="tl-item">
        <div class="tl-dot"></div>
        <div class="tl-role">${item.role}</div>
        <div class="tl-company">${item.company}</div>
        <div class="tl-dates">${item.period}</div>
        ${item.achievements.map(a=>`<div class="tl-achievement">${a}</div>`).join('')}
      </div>`).join('')}</div>`;
    inject(yamlHeader + timeline);
  }

  /* ── EDUCATION ── */
  function education() {
    inject(`
    <div class="md-body">
      <div class="md-section">
        <h1 class="md-h1">Education</h1>
        <h2 class="md-h2">B.E. in Information Technology</h2>
        <p class="md-meta">Pune Institute of Computer Technology (PICT), Pune</p>
        <p class="md-meta">Aug 2023 &ndash; Jun 2027 &nbsp;&middot;&nbsp; CGPA: 9.232 / 10</p>
        <h3 class="md-h3">Relevant Coursework</h3>
        <ul class="md-list">
          ${['Object-Oriented Programming','Data Structures &amp; Algorithms','Database Management Systems','Computer Networks','Machine Learning','Cloud Computing'].map(c=>`<li>${c}</li>`).join('')}
        </ul>
      </div>
      <div class="md-section">
        <h2 class="md-h2">Higher Secondary (Class XII)</h2>
        <p class="md-meta">KV No.2 Jammu Cantt &nbsp;&middot;&nbsp; Apr 2022 – Mar 2023 &nbsp;&middot;&nbsp; 93.4%</p>
      </div>
      <div class="md-section">
        <h2 class="md-h2">Secondary (Class X)</h2>
        <p class="md-meta">KV No.2 Jammu Cantt &nbsp;&middot;&nbsp; Apr 2020 – Mar 2021 &nbsp;&middot;&nbsp; 94.8%</p>
      </div>
      <div class="md-section">
        <h2 class="md-h2">Achievements</h2>
        <ul class="md-list">
          <li>Selected in Top 25 teams in internal hackathon for SIH 2024 and 2025</li>
          <li>Runner Up &mdash; Debate Competition 2024, IT Dept. of PICT</li>
          <li>2nd Runner Up &mdash; Hack The Flame hackathon by Ignite Room</li>
        </ul>
      </div>
    </div>`);
  }

  /* ── SKILLS ── */
  function skills() {
    // HTML token helpers
    function htag(t, attrs='') {
      const attrHtml = attrs ? ' ' + attrs.split('|').map(a => {
        const [k, v] = a.split('=');
        return `<span style="color:var(--vsc-prop)">${k}</span><span style="color:var(--vsc-muted)">=</span><span style="color:var(--vsc-string)">&quot;${v}&quot;</span>`;
      }).join(' ') : '';
      return `<span style="color:var(--vsc-muted)">&lt;</span><span style="color:var(--vsc-keyword)">${t}</span>${attrHtml}<span style="color:var(--vsc-muted)">&gt;</span>`;
    }
    function hclose(t) {
      return `<span style="color:var(--vsc-muted)">&lt;/</span><span style="color:var(--vsc-keyword)">${t}</span><span style="color:var(--vsc-muted)">&gt;</span>`;
    }

    const CATS = [
      { cat:'Languages',     icon:'💻', skills:['C++','Java','Python','JavaScript','HTML','CSS'] },
      { cat:'Frameworks',    icon:'🎨', skills:['React.js','Next.js','Node.js','Express.js','Tailwind CSS'] },
      { cat:'Databases',     icon:'🗄️', skills:['PostgreSQL','MongoDB','MySQL'] },
      { cat:'Tools &amp; Platforms', icon:'🛠️', skills:['Git','GitHub','Figma','Postman','Photoshop','AWS'] },
      { cat:'Coursework',    icon:'📚', skills:['OOP','DSA','DBMS','Computer Networks','ML','Cloud Computing'] },
      { cat:'Soft Skills',   icon:'🤝', skills:['Communication','Leadership','Event Management'] },
    ];

    const cards = CATS.map(({cat, icon, skills}) => `
      <div class="skill-card">
        <div class="skill-card-header">
          <span class="skill-card-icon">${icon}</span>
          <span class="skill-card-title">${cat}</span>
        </div>
        <div class="skill-tags">
          ${skills.map(s=>`<span class="skill-tag">${s}</span>`).join('')}
        </div>
      </div>`).join('');

    const sp2 = '&nbsp;&nbsp;';
    const sp4 = '&nbsp;&nbsp;&nbsp;&nbsp;';
    const htmlWrap = html => `<div class="code-block" style="margin-bottom:20px">
      <div class="code-line">${ln(1)}<span style="color:var(--vsc-comment)">&lt;!DOCTYPE html&gt;</span></div>
      <div class="code-line">${ln(2)}${htag('html','lang=en')}</div>
      <div class="code-line">${ln(3)}${sp2}${htag('head')}</div>
      <div class="code-line">${ln(4)}${sp4}${htag('meta','charset=UTF-8')}</div>
      <div class="code-line">${ln(5)}${sp4}${htag('title')}<span style="color:var(--vsc-text)">skills</span>${hclose('title')}</div>
      <div class="code-line">${ln(6)}${sp2}${hclose('head')}</div>
      <div class="code-line">${ln(7)}${sp2}${htag('body')}</div>
      <div class="code-line" style="margin-bottom:16px">${ln(8)}${sp4}${htag('main','class=skills-grid')}</div>
    </div>
    ${html}
    <div class="code-block" style="margin-top:20px">
      <div class="code-line">${ln(9)}${sp4}${hclose('main')}</div>
      <div class="code-line">${ln(10)}${sp2}${hclose('body')}</div>
      <div class="code-line">${ln(11)}${hclose('html')}</div>
    </div>`;

    inject(htmlWrap(`<div class="skills-grid">${cards}</div>`));
  }

  /* ── CONTACT ── */
  function contact() {
    inject(`
    <div>
      <div class="code-line" style="margin-bottom:4px">${ln(1)}${kw('async')} ${kw('function')} ${fn('sendMessage')}${pn('() {')} </div>
      <div class="code-line" style="margin-bottom:24px">${ln(2)}  ${cm('Fill out the form below to get in touch')}</div>
      <div style="padding-left:56px">
        <div class="contact-form" id="contact-form">
          <div class="cf-field">
            <label class="cf-label" for="cf-name">const name =</label>
            <input class="cf-input" type="text" id="cf-name" name="name" placeholder="Your Name" required autocomplete="name"/>
          </div>
          <div class="cf-field">
            <label class="cf-label" for="cf-email">const email =</label>
            <input class="cf-input" type="email" id="cf-email" name="email" placeholder="your@email.com" required autocomplete="email"/>
          </div>
          <div class="cf-field">
            <label class="cf-label" for="cf-subject">const subject =</label>
            <input class="cf-input" type="text" id="cf-subject" name="subject" placeholder="Subject"/>
          </div>
          <div class="cf-field">
            <label class="cf-label" for="cf-message">const message =</label>
            <textarea class="cf-textarea" id="cf-message" name="message" placeholder="Your message..." required></textarea>
          </div>
          <button class="cf-submit" id="cf-btn" type="button" onclick="Pages.submitContact()">
            → sendMessage()
          </button>
          <div class="cf-success" id="cf-success" style="display:none">
            <br>// Message sent! ✓ <br>// I'll get back to you within 24 hours.
          </div>
        </div>
      </div>
      <div class="code-line" style="margin-top:24px">${ln(28)}${pn('}')}</div>
    </div>`);
  }

  function submitContact() {
    const name    = document.getElementById('cf-name')?.value?.trim();
    const email   = document.getElementById('cf-email')?.value?.trim();
    const subject = document.getElementById('cf-subject')?.value?.trim() || 'Portfolio Contact';
    const message = document.getElementById('cf-message')?.value?.trim();
    if (!name || !email || !message) { alert('Please fill in name, email, and message.'); return; }
    const btn = document.getElementById('cf-btn');
    btn.textContent = '→ sending...';
    btn.disabled = true;
    fetch('https://formspree.io/f/mvzlebwk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, _replyto: email, email, _subject: subject, message })
    }).then(async r => {
      if (r.ok) {
        document.getElementById('cf-success').style.display = 'block';
        btn.style.display = 'none';
      } else {
        const data = await r.json().catch(() => ({}));
        console.error('Formspree error:', data);
        const reason = data?.errors?.map(e => e.message).join(', ') || `HTTP ${r.status}`;
        btn.textContent = '→ sendMessage()'; btn.disabled = false;
        alert(`Send failed: ${reason}\n\nPlease email directly: trishitguin2005@gmail.com`);
      }
    }).catch(() => {
      btn.textContent = '→ sendMessage()'; btn.disabled = false;
      alert('Network error. Please email directly: trishitguin2005@gmail.com');
    });
  }

  /* ── README ── */
  function readme() {
    inject(`
    <div class="md-body" style="max-width:700px">
      <h1 class="md-h1">Trishit Guin &mdash; Portfolio</h1>
      <p class="md-p">A VS Code-themed developer portfolio built with pure HTML, CSS &amp; JavaScript.</p>
      <blockquote class="md-quote">"No frameworks were harmed in the making of this portfolio."</blockquote>
      <h2 class="md-h2">Features</h2>
      <ul class="md-list">
        ${['VS Code layout: activity bar, sidebar, tabs, breadcrumbs','Functional terminal with custom commands','Command palette with fuzzy search','Syntax-highlighted page content','Keyboard shortcuts (Ctrl+K, Ctrl+\`, Ctrl+B)','Social links &amp; status bar'].map(f=>`<li>${f}</li>`).join('')}
      </ul>
      <h2 class="md-h2">Stack</h2>
      <p class="md-p">HTML5 &nbsp;&middot;&nbsp; CSS3 &nbsp;&middot;&nbsp; Vanilla JS</p>
      <hr class="md-hr"/>
      <p class="md-meta">Made with &#10084; by Trishit Guin</p>
    </div>`);
  }

  /* ── SETTINGS ── */
  function settings() {
    const obj = {
      'editor.theme': 'Default Dark+',
      'editor.fontSize': 14,
      'editor.tabSize': 2,
      'editor.wordWrap': 'on',
      'editor.fontFamily': 'Fira Code, monospace',
      'terminal.integrated.shell': '/bin/zsh',
      'portfolio.openToWork': true,
      'portfolio.preferredRole': 'Full-Stack Developer',
      'portfolio.location': 'Pune, Maharashtra, India',
      'portfolio.college': 'PICT — B.E. IT (2023–2027)',
      'portfolio.cgpa': 9.232,
      'portfolio.availableFrom': 'Immediately',
    };
    let n = 1;
    const lines = [
      `${ln(n++)}${pn('{')}`,
      ...Object.entries(obj).map(([k,v]) => {
        const val = typeof v === 'string' ? str(v) : typeof v === 'boolean' ? `<span class="kw">${v}</span>` : `<span class="num">${v}</span>`;
        return `${ln(n++)}  ${pr(`"${k}"`)}: ${val},`;
      }),
      `${ln(n)}${pn('}')}`
    ];
    inject(`<div class="code-block">${lines.map(l=>`<div class="code-line">${l}</div>`).join('')}</div>`);
  }

  function render(id) {
    const map = { welcome, about, projects, experience, education, skills, contact, settings, readme };
    const fn = map[id];
    if (fn) fn();
    else inject(`<div style="color:var(--vsc-muted);padding:20px">// Page not found: ${id}</div>`);
    Explorer.setActiveFile(id);
  }

  return { render, submitContact };
})();

/* ─── INIT ─── */
(function init() {
  Explorer.init();
  Terminal.init();
  CommandPalette.init();
  Tabs.render();

  // Menu bar opens tabs
  document.querySelectorAll('.menu-item[data-page]').forEach(btn => {
    btn.addEventListener('click', () => Tabs.open(btn.dataset.page));
  });

  // Title bar buttons
  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.closest('#activity-bar')) return; // handled by explorer
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault(); e.stopPropagation();
      CommandPalette.open();
    }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
      e.preventDefault(); e.stopPropagation();
      CommandPalette.open();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === '`') {
      e.preventDefault(); e.stopPropagation();
      Terminal.toggle();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
      e.preventDefault(); e.stopPropagation();
      Explorer.toggleSidebar();
    }
  });

  // Open welcome on load
  Tabs.open('welcome');
})();
