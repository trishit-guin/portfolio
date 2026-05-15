/* ── tabs.js ── open / close / switch tabs ── */
const TAB_META = {
  welcome:   { label: 'Welcome',       icon: '📄' },
  about:     { label: 'about.json',    icon: '{ }' },
  projects:  { label: 'projects.js',   icon: 'JS' },
  readme:    { label: 'readme.md',     icon: 'MD' },
  experience:{ label: 'experience.yaml', icon: 'YML' },
  education: { label: 'education.md',    icon: 'MD' },
  skills:    { label: 'skills.html',     icon: 'HTML' },
  contact:   { label: 'contact.js',    icon: 'JS' },
  settings:  { label: 'settings.json', icon: '{ }' },
};

const Tabs = (() => {
  let openTabs = [];   // array of page ids
  let activeTab = null;

  // ── Scroll helpers ─────────────────────────────────────────
  const scrollEl  = () => document.getElementById('tabs-scroll');
  const btnLeft   = () => document.getElementById('tab-scroll-left');
  const btnRight  = () => document.getElementById('tab-scroll-right');
  const SCROLL_AMT = 120;

  function updateScrollBtns() {
    const el = scrollEl();
    if (!el) return;
    const canScrollLeft  = el.scrollLeft > 0;
    const canScrollRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    btnLeft()?.classList.toggle('visible', canScrollLeft);
    btnRight()?.classList.toggle('visible', canScrollRight);
  }

  function scrollActiveIntoView() {
    const el = scrollEl();
    if (!el || !activeTab) return;
    const activeTabEl = el.querySelector('.tab.active');
    if (activeTabEl) activeTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    updateScrollBtns();
  }

  function initScrollListeners() {
    const el = scrollEl();
    if (!el || el.dataset.scrollBound) return;
    el.dataset.scrollBound = '1';

    // Mouse wheel → horizontal scroll
    el.addEventListener('wheel', e => {
      e.preventDefault();
      el.scrollLeft += e.deltaY || e.deltaX;
      updateScrollBtns();
    }, { passive: false });

    // Scroll event → update button visibility
    el.addEventListener('scroll', updateScrollBtns);

    // Arrow buttons
    btnLeft()?.addEventListener('click', () => {
      el.scrollLeft -= SCROLL_AMT;
    });
    btnRight()?.addEventListener('click', () => {
      el.scrollLeft += SCROLL_AMT;
    });
  }
  // ────────────────────────────────────────────────────────────

  function render() {
    const wrap = document.getElementById('tabs-wrap');
    const noMsg = document.getElementById('no-tabs-msg');
    wrap.innerHTML = '';
    if (openTabs.length === 0) { noMsg.style.display = 'block'; updateScrollBtns(); return; }
    noMsg.style.display = 'none';
    openTabs.forEach(id => {
      const meta = TAB_META[id] || { label: id, icon: '📄' };
      const tab = document.createElement('div');
      tab.className = 'tab' + (id === activeTab ? ' active' : '');
      tab.dataset.tabId = id;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', id === activeTab);
      tab.innerHTML = `<span class="tab-label" style="font-size:11px;opacity:.7;margin-right:2px">${meta.icon}</span><span>${meta.label}</span><span class="tab-close" data-close="${id}" title="Close">×</span>`;
      tab.addEventListener('click', e => {
        if (e.target.dataset.close) { e.stopPropagation(); close(e.target.dataset.close); return; }
        switchTo(id);
      });
      wrap.appendChild(tab);
    });
    Explorer.renderOpenEditors(openTabs, activeTab);
    initScrollListeners();
    // Use rAF so DOM has painted before measuring
    requestAnimationFrame(() => { scrollActiveIntoView(); });
  }

  function open(id) {
    if (!openTabs.includes(id)) openTabs.push(id);
    switchTo(id);
  }

  function close(id) {
    const idx = openTabs.indexOf(id);
    if (idx === -1) return;
    openTabs.splice(idx, 1);
    if (activeTab === id) {
      activeTab = openTabs[Math.min(idx, openTabs.length - 1)] || null;
      if (activeTab) Pages.render(activeTab);
      else document.getElementById('editor-content').innerHTML = '';
    }
    render();
    updateBreadcrumb();
  }

  function switchTo(id) {
    activeTab = id;
    render();
    Pages.render(id);
    updateBreadcrumb();
  }

  function updateBreadcrumb() {
    const el = document.getElementById('bc-file');
    if (!el) return;
    el.textContent = activeTab ? (TAB_META[activeTab]?.label || activeTab) : '';
  }

  function getActive() { return activeTab; }
  function getOpen() { return openTabs; }

  return { open, close, switchTo, render, getActive, getOpen };
})();
