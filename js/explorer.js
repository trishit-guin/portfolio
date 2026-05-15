/* ── explorer.js ── sidebar toggle & tree ── */
const Explorer = (() => {
  let sidebarOpen = true;

  function init() {
    // Sidebar section toggles
    setupSection('hdr-open-editors', 'chev-open-editors', 'open-editors-list');
    setupSection('hdr-portfolio', 'chev-portfolio', 'portfolio-tree');

    // Folder toggle inside portfolio tree
    const folderRow = document.getElementById('folder-projects');
    const folderBody = document.getElementById('folder-projects-body');
    const folderChev = document.getElementById('chev-projects');
    if (folderRow) {
      folderRow.addEventListener('click', () => {
        const open = folderBody.style.display !== 'none';
        folderBody.style.display = open ? 'none' : 'block';
        folderChev.classList.toggle('open', !open);
      });
      folderChev.classList.add('open');
    }

    // Tree item clicks
    document.querySelectorAll('#portfolio-tree .tree-item[data-file]').forEach(el => {
      el.addEventListener('click', () => Tabs.open(el.dataset.file));
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); Tabs.open(el.dataset.file); } });
    });

    // Activity bar actions
    document.querySelectorAll('.act-icon').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.act;
        document.querySelectorAll('.act-icon').forEach(b => b.classList.remove('active'));
        if (act === 'explorer') {
          toggleSidebar();
          if (sidebarOpen) btn.classList.add('active');
        } else if (act === 'settings') {
          btn.classList.add('active');
          Tabs.open('settings');
        } else {
          btn.classList.add('active');
        }
      });
    });
  }

  function setupSection(headerId, chevId, bodyId) {
    const hdr = document.getElementById(headerId);
    const chev = document.getElementById(chevId);
    const body = document.getElementById(bodyId);
    if (!hdr) return;
    chev.classList.add('open');
    hdr.addEventListener('click', () => {
      const isOpen = body.style.display !== 'none';
      body.style.display = isOpen ? 'none' : 'block';
      chev.classList.toggle('open', !isOpen);
    });
  }

  function toggleSidebar() {
    sidebarOpen = !sidebarOpen;
    const sb = document.getElementById('sidebar');
    sb.classList.toggle('collapsed', !sidebarOpen);
    const actExplorer = document.getElementById('act-explorer');
    actExplorer.classList.toggle('active', sidebarOpen);
  }

  function setActiveFile(id) {
    document.querySelectorAll('#portfolio-tree .tree-item').forEach(el => {
      el.classList.toggle('active', el.dataset.file === id);
    });
  }

  function renderOpenEditors(openTabs, activeTab) {
    const list = document.getElementById('open-editors-list');
    if (!list) return;
    list.innerHTML = '';
    openTabs.forEach(id => {
      const meta = window.TAB_META?.[id] || { label: id, icon: '📄' };
      const item = document.createElement('div');
      item.className = 'oe-item' + (id === activeTab ? ' active' : '');
      item.innerHTML = `<span style="font-size:11px;opacity:.6">${meta.icon}</span><span style="flex:1;font-size:12px;overflow:hidden;text-overflow:ellipsis">${meta.label}</span><span class="oe-close" data-close="${id}">×</span>`;
      item.addEventListener('click', e => {
        if (e.target.dataset.close) { e.stopPropagation(); Tabs.close(e.target.dataset.close); return; }
        Tabs.switchTo(id);
      });
      list.appendChild(item);
    });
    setActiveFile(activeTab);
  }

  return { init, toggleSidebar, setActiveFile, renderOpenEditors };
})();
