/* ── commandPallete.js ── open/close, filter, keyboard nav ── */
const CommandPalette = (() => {
  let focused = -1;
  let filtered = [];

  const COMMANDS = [
    { id: 'open-welcome',    label: 'Open: Welcome',         icon: '📄', action: () => Tabs.open('welcome') },
    { id: 'open-about',      label: 'Open: about.json',      icon: '{ }', action: () => Tabs.open('about') },
    { id: 'open-projects',   label: 'Open: projects.js',     icon: 'JS',  action: () => Tabs.open('projects') },
    { id: 'open-experience', label: 'Open: experience.ts',   icon: 'TS',  action: () => Tabs.open('experience') },
    { id: 'open-education',  label: 'Open: education.md',    icon: 'MD',  action: () => Tabs.open('education') },
    { id: 'open-skills',     label: 'Open: skills.json',     icon: '{ }', action: () => Tabs.open('skills') },
    { id: 'open-contact',    label: 'Open: contact.js',      icon: 'JS',  action: () => Tabs.open('contact') },
    { id: 'open-settings',   label: 'Open: settings.json',   icon: '{ }', action: () => Tabs.open('settings') },
    { id: 'open-readme',     label: 'Open: readme.md',       icon: 'MD',  action: () => Tabs.open('readme') },
    { id: 'toggle-terminal', label: 'View: Toggle Terminal',  icon: '>_',  action: () => Terminal.toggle() },
    { id: 'toggle-sidebar',  label: 'View: Toggle Sidebar',   icon: '⊟',  action: () => Explorer.toggleSidebar() },
  ];

  function init() {
    document.getElementById('cmd-palette-btn').addEventListener('click', open);
    document.getElementById('cmd-overlay').addEventListener('click', e => { if (e.target.id === 'cmd-overlay') close(); });
    document.getElementById('cmd-input').addEventListener('input', onFilter);
    document.getElementById('cmd-input').addEventListener('keydown', onKey);
  }

  function open() {
    document.getElementById('cmd-overlay').classList.add('open');
    document.getElementById('cmd-input').value = '';
    focused = -1;
    renderList(COMMANDS);
    setTimeout(() => document.getElementById('cmd-input').focus(), 50);
  }

  function close() {
    document.getElementById('cmd-overlay').classList.remove('open');
  }

  function onFilter() {
    const q = document.getElementById('cmd-input').value.toLowerCase();
    focused = -1;
    if (!q) { renderList(COMMANDS); return; }
    filtered = COMMANDS.filter(c => c.label.toLowerCase().includes(q));
    renderList(filtered);
  }

  function renderList(items) {
    const ul = document.getElementById('cmd-list');
    ul.innerHTML = '';
    items.forEach((cmd, i) => {
      const li = document.createElement('li');
      li.className = 'cmd-item' + (i === focused ? ' focused' : '');
      li.setAttribute('role', 'option');
      li.innerHTML = `<span class="cmd-icon" style="font-size:11px;font-family:'Fira Code',monospace;background:var(--vsc-actbar);padding:1px 4px;border-radius:2px;color:var(--vsc-muted)">${cmd.icon}</span><span>${cmd.label}</span>`;
      li.addEventListener('click', () => { cmd.action(); close(); });
      ul.appendChild(li);
    });
    filtered = items;
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    const items = filtered.length ? filtered : COMMANDS;
    if (e.key === 'ArrowDown') {
      e.preventDefault(); focused = Math.min(focused + 1, items.length - 1); rerenderFocus(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault(); focused = Math.max(focused - 1, 0); rerenderFocus(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (focused >= 0 && items[focused]) { items[focused].action(); close(); }
    }
  }

  function rerenderFocus(items) {
    document.querySelectorAll('#cmd-list .cmd-item').forEach((el, i) => {
      el.classList.toggle('focused', i === focused);
      if (i === focused) el.scrollIntoView({ block: 'nearest' });
    });
  }

  return { init, open, close };
})();
