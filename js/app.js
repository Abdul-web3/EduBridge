/* ==========================================================================
   EduBridge — Application Router, Shell (Desktop Sidebar + Mobile Compact Nav)
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  let currentRoute = 'home';

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', short: 'Home', icon: 'home' },
    { id: 'academic', label: 'Academic Centre', short: 'Academic', icon: 'graduation' },
    { id: 'learning', label: 'Learning Centre', short: 'Learn', icon: 'book' },
    { id: 'opportunities', label: 'Opportunity Centre', short: 'Opps', icon: 'compass' },
    { id: 'career', label: 'Career Centre', short: 'Career', icon: 'briefcase' },
    { id: 'community', label: 'Student Community', short: 'Peers', icon: 'users' }
  ];

  EB.navigate = function (route, params = {}) {
    currentRoute = route;
    const notifRoot = document.getElementById('notif-root');
    if (notifRoot) notifRoot.innerHTML = '';

    const app = document.getElementById('app');
    if (route === 'home') {
      EB.renderHome(app);
      window.scrollTo({ top: 0, behavior: 'instant' });
      try { history.replaceState(null, '', '#home'); } catch (e) {}
      return;
    }

    renderAppShell(app, route, params);
    window.scrollTo({ top: 0, behavior: 'instant' });
    try { history.replaceState(null, '', `#${route}`); } catch (e) {}
  };

  function renderAppShell(app, route, params) {
    const state = EB.getState();
    const unreadCount = state.notifications.filter(n => n.unread).length;
    const pendingOpps = state.opportunities.filter(o => o.verificationStatus === 'Pending').length;
    const activeLabel = (NAV_ITEMS.find(n => n.id === route) || NAV_ITEMS[0]).label;

    app.innerHTML = `
      <div class="app-shell">
        <div class="sidebar-backdrop" id="sidebar-backdrop"></div>

        <!-- Left Sidebar Navigation (Desktop persistent, Mobile drawer) -->
        <aside class="sidebar" id="app-sidebar" aria-label="Student Dashboard Navigation">
          <div class="sidebar-header">
            <button class="brand brand-light" data-shell-nav="home">
              <span class="brand-mark">${EB.icon('bridge', 20)}</span>
              <span>EduBridge</span>
            </button>
            <button class="sidebar-close" id="sidebar-close" aria-label="Close navigation">${EB.icon('x', 18)}</button>
          </div>

          <nav class="sidebar-nav">
            <div class="sidebar-label">Student Workspace</div>
            ${NAV_ITEMS.map(item => `
              <button class="sidebar-item ${route === item.id ? 'active' : ''}" data-shell-nav="${item.id}">
                ${EB.icon(item.icon, 18)}
                <span>${item.label}</span>
                ${item.id === 'opportunities' && pendingOpps ? `<span class="sidebar-badge">${pendingOpps}</span>` : ''}
              </button>
            `).join('')}

            <div class="sidebar-label mt-4">Quick Links</div>
            <button class="sidebar-item" data-shell-nav="home">
              ${EB.icon('globe', 18)}
              <span>Public Homepage</span>
            </button>
            <button class="sidebar-item" id="sidebar-reset-btn">
              ${EB.icon('refresh', 18)}
              <span>Reset Demo Data</span>
            </button>
          </nav>

          <div class="sidebar-footer">
            <div class="sidebar-user-card">
              <div class="avatar avatar-sm">${EB.initials(state.user.name)}</div>
              <div style="min-width:0;flex:1;">
                <div class="text-sm font-semibold" style="color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${EB.escapeHtml(state.user.name)}</div>
                <div class="text-xs" style="color:#94a3b8;text-transform:capitalize;">${EB.escapeHtml(state.role)} Account</div>
              </div>
              <button style="color:#94a3b8;" id="sidebar-logout" title="Sign Out">${EB.icon('logOut', 16)}</button>
            </div>
          </div>
        </aside>

        <!-- Main Column -->
        <div class="app-main">
          <!-- Top Navigation with Notifications & Profile -->
          <header class="topbar no-print">
            <div class="topbar-left">
              <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu">${EB.icon('menu', 20)}</button>
              <strong style="font-family:var(--font-display);font-size:1.05rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${activeLabel}</strong>
              <form class="topbar-search" id="topbar-search-form">
                ${EB.icon('search', 16, 'text-muted')}
                <input id="topbar-search-input" placeholder="Quick search courses..." />
              </form>
            </div>
            <div class="topbar-right">
              <button class="icon-btn" id="btn-notifs" aria-label="Notifications">
                ${EB.icon('bell', 19)}
                ${unreadCount ? `<span class="notif-dot"></span>` : ''}
              </button>
              <button class="flex items-center gap-2" id="btn-profile-chip" style="padding:4px 10px 4px 4px;border-radius:var(--r-full);border:1px solid var(--border);background:var(--surface);">
                <div class="avatar avatar-sm">${EB.initials(state.user.name)}</div>
                <span class="text-sm font-semibold btn-hide-mobile" style="max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${EB.escapeHtml(state.user.name.split(' ')[0])}</span>
              </button>
            </div>
          </header>

          <!-- Dynamic Module View Content -->
          <main class="app-content" id="app-content"></main>
        </div>

        <!-- Mobile Compact Bottom Navigation Menu -->
        <nav class="mobile-bottom-nav no-print" aria-label="Mobile Navigation">
          ${NAV_ITEMS.slice(0, 5).map(item => `
            <button class="mobile-bottom-item ${route === item.id ? 'active' : ''}" data-shell-nav="${item.id}">
              ${EB.icon(item.icon, 18)}
              <span>${item.short}</span>
            </button>
          `).join('')}
        </nav>
      </div>
    `;

    // Wire sidebar drawer toggle on mobile
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const closeDrawer = () => { sidebar.classList.remove('open'); backdrop.classList.remove('open'); };
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      sidebar.classList.add('open');
      backdrop.classList.add('open');
    });
    document.getElementById('sidebar-close').addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    // Navigation clicks
    app.querySelectorAll('[data-shell-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        closeDrawer();
        EB.navigate(btn.dataset.shellNav);
      });
    });

    // Reset & Logout
    document.getElementById('sidebar-reset-btn').addEventListener('click', () => {
      EB.resetDemo();
      EB.navigate('dashboard');
    });
    document.getElementById('sidebar-logout').addEventListener('click', () => {
      state.isAuthenticated = false;
      EB.saveState();
      EB.toast('Signed out cleanly.', 'info');
      EB.navigate('home');
    });
    document.getElementById('btn-profile-chip').addEventListener('click', () => EB.navigate('academic'));

    // Topbar search jumps straight to matching course
    document.getElementById('topbar-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const q = document.getElementById('topbar-search-input').value.trim().toLowerCase();
      if (!q) return;
      const matchCourse = EB.COURSES.find(c => `${c.title} ${c.category}`.toLowerCase().includes(q));
      if (matchCourse) return EB.navigate('learning', { courseId: matchCourse.id });
      const matchOpp = state.opportunities.find(o => `${o.title} ${o.org} ${o.category}`.toLowerCase().includes(q));
      if (matchOpp) return EB.navigate('opportunities', { oppId: matchOpp.id });
      EB.toast(`No quick match for “${q}”. Try Learning or Opportunity Centre.`, 'info');
    });

    // Notifications Popover
    document.getElementById('btn-notifs').addEventListener('click', (e) => {
      e.stopPropagation();
      const notifRoot = document.getElementById('notif-root');
      if (notifRoot.innerHTML) { notifRoot.innerHTML = ''; return; }
      notifRoot.innerHTML = `
        <div class="notif-popover" id="notif-popover">
          <div class="flex items-center justify-between" style="padding:14px 16px;border-bottom:1px solid var(--border);">
            <strong class="text-sm">Notifications</strong>
            <button class="text-xs text-primary font-semibold" id="mark-all-read">Mark all read</button>
          </div>
          ${state.notifications.map(n => `
            <div class="notif-item ${n.unread ? 'unread' : ''}">
              <span class="${n.unread ? 'text-primary' : 'text-muted'}" style="margin-top:2px;">${EB.icon('bell', 15)}</span>
              <div>
                <div class="font-semibold text-xs">${EB.escapeHtml(n.title)}</div>
                <div class="text-xs text-muted mt-1">${EB.escapeHtml(n.body)}</div>
                <div class="text-xs" style="color:var(--ink-subtle);margin-top:4px;">${EB.escapeHtml(n.time)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      document.getElementById('mark-all-read').addEventListener('click', () => {
        state.notifications.forEach(n => { n.unread = false; });
        EB.saveState();
        notifRoot.innerHTML = '';
        EB.navigate(route, params);
      });
    });

    // Mount active centre view
    const content = document.getElementById('app-content');
    if (route === 'dashboard') EB.renderDashboard(content);
    else if (route === 'academic') EB.renderAcademic(content);
    else if (route === 'learning') EB.renderLearning(content, params);
    else if (route === 'opportunities') EB.renderOpportunities(content, params);
    else if (route === 'career') EB.renderCareer(content);
    else if (route === 'community') EB.renderCommunity(content);
    else EB.renderDashboard(content);
  }

  // Dismiss notification popover on outside click
  document.addEventListener('click', (e) => {
    const nr = document.getElementById('notif-root');
    if (nr && nr.innerHTML && !e.target.closest('#notif-popover') && !e.target.closest('#btn-notifs')) {
      nr.innerHTML = '';
    }
  });

  // Boot application
  document.addEventListener('DOMContentLoaded', () => {
    const hash = (window.location.hash || '').replace('#', '');
    const valid = ['home', 'dashboard', 'academic', 'learning', 'opportunities', 'career', 'community'];
    EB.navigate(valid.includes(hash) ? hash : 'home');
  });
})(window.EduBridge);
