/* ── terminal.js ── toggle, commands, input/output ── */
const Terminal = (() => {
  let isOpen = false;

  const COMMANDS = {
    help: () => [
      { cls: 'term-info', text: 'Available commands:' },
      { cls: 'term-ok',   text: '  whoami    — about me' },
      { cls: 'term-ok',   text: '  ls        — list files' },
      { cls: 'term-ok',   text: '  projects  — show projects' },
      { cls: 'term-ok',   text: '  contact   — contact info' },
      { cls: 'term-ok',   text: '  theme     — current theme' },
      { cls: 'term-ok',   text: '  clear     — clear terminal' },
    ],
    whoami: () => [
      { cls: 'term-info', text: 'Trishit Guin' },
      { cls: 'term-ok',   text: 'Full-Stack Developer | B.E. IT @ PICT (2023–2027)' },
      { cls: 'term-ok',   text: 'Pune, Maharashtra, India 🇮🇳' },
      { cls: 'term-ok',   text: 'CGPA: 9.232  |  Ex-Intern @ Vislona' },
      { cls: 'term-ok',   text: 'Interested in Full-Stack, Blockchain & AI/ML.' },
    ],
    ls: () => [
      { cls: 'term-info', text: 'portfolio/' },
      { cls: 'term-ok',   text: '  Welcome  about.json  projects/  experience.yaml' },
      { cls: 'term-ok',   text: '  education.md  skills.html  contact.js  settings.json' },
    ],
    projects: () => [
      { cls: 'term-info', text: 'Recent projects:' },
      { cls: 'term-ok',   text: '  [1] AyuTrace    — Blockchain traceability for Ayurvedic supply chain (Hyperledger Fabric)' },
      { cls: 'term-ok',   text: '  [2] Yojana Mitra — AI + WhatsApp platform for farmers scheme discovery (Node + MongoDB)' },
      { cls: 'term-ok',   text: '  [3] Stock2Door  — Sustainable logistics with CO2-optimized routing (Next.js)' },
      { cls: 'term-ok',   text: '  [4] DevFolio    — VS Code Portfolio (HTML + CSS + JS)' },
      { cls: 'term-info', text: '→ Open projects.js tab to see details.' },
    ],
    contact: () => [
      { cls: 'term-info', text: 'Contact:' },
      { cls: 'term-ok',   text: '  Email   : trishitguin2005@gmail.com' },
      { cls: 'term-ok',   text: '  Phone   : +91 8848543530' },
      { cls: 'term-ok',   text: '  GitHub  : github.com/trishit-guin' },
      { cls: 'term-ok',   text: '  LinkedIn: linkedin.com/in/trishit-guin' },
    ],
    theme: () => [
      { cls: 'term-ok', text: 'Theme: Dark+ (default dark)' },
      { cls: 'term-ok', text: 'Font : Fira Code 14px' },
    ],
    clear: () => 'CLEAR',
  };

  function init() {
    document.getElementById('term-close-btn').addEventListener('click', () => close());
    document.getElementById('status-term-btn').addEventListener('click', () => toggle());
    document.getElementById('term-input').addEventListener('keydown', onInput);

    // Terminal tab bar (only TERMINAL is functional)
    document.querySelectorAll('.term-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.term-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    print({ cls: 'term-info', text: "Welcome to Trishit Guin's portfolio terminal. Type help for commands." });
  }

  function toggle() {
    isOpen ? close() : open();
  }

  function open() {
    isOpen = true;
    document.getElementById('terminal-panel').classList.add('open');
    document.getElementById('term-input').focus();
  }

  function close() {
    isOpen = false;
    document.getElementById('terminal-panel').classList.remove('open');
  }

  function print(line) {
    const out = document.getElementById('term-output');
    const div = document.createElement('div');
    div.className = 'term-line ' + (line.cls || '');
    div.textContent = line.text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  function onInput(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const input = document.getElementById('term-input');
    const raw = input.value.trim();
    input.value = '';
    if (!raw) return;

    // Echo command
    const out = document.getElementById('term-output');
    const echo = document.createElement('div');
    echo.className = 'term-line term-cmd';
    echo.innerHTML = `<span style="color:var(--vsc-type)">trishitguin</span><span style="color:var(--vsc-muted)">@portfolio</span><span style="color:var(--vsc-muted)">:~$</span> ${raw}`;
    out.appendChild(echo);

    const fn = COMMANDS[raw.toLowerCase()];
    if (!fn) {
      print({ cls: 'term-err', text: `command not found: ${raw}. Type 'help' for available commands.` });
    } else {
      const result = fn();
      if (result === 'CLEAR') {
        out.innerHTML = '';
      } else {
        result.forEach(l => print(l));
      }
    }
    out.scrollTop = out.scrollHeight;
  }

  return { init, toggle, open, close };
})();
