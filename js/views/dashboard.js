/* ==========================================================================
   EduBridge — Student Dashboard View
   Contains: Welcome message, academic statistics, recently accessed courses,
   upcoming deadlines, recommended opportunities & learning progress.
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  EB.renderDashboard = function (container) {
    const state = EB.getState();
    const gpa = EB.calculateGpaStats();
    const activeCourseIds = Object.keys(state.courseProgress);
    const recentCourses = activeCourseIds
      .map(id => EB.COURSES.find(c => c.id === id))
      .filter(Boolean);
    const certCount = Object.values(state.courseProgress).filter(p => p.certificateId).length;
    const avgProgress = recentCourses.length
      ? Math.round(recentCourses.reduce((sum, c) => sum + EB.computeCourseProgressPct(c.id), 0) / recentCourses.length)
      : 0;

    const upcomingDeadlines = [
      ...state.planners.filter(p => !p.done).map(p => ({ title: p.title, date: p.due, type: p.category, target: 'academic' })),
      ...state.opportunities
        .filter(o => o.verificationStatus === 'Verified' && !EB.isExpired(o.deadline))
        .sort((a, b) => a.deadline.localeCompare(b.deadline))
        .slice(0, 3)
        .map(o => ({ title: o.title, date: o.deadline, type: o.category, target: 'opportunities', oppId: o.id }))
    ].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);

    const recommendedOpps = state.opportunities
      .filter(o => o.verificationStatus === 'Verified' && !EB.isExpired(o.deadline))
      .slice(0, 3);

    container.innerHTML = `
      <div class="animate-view">
        <!-- Welcome Message -->
        <section class="welcome-banner">
          <div style="position:relative;z-index:1;">
            <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;margin-bottom:10px;">
              ${EB.icon('graduation', 13)} ${EB.escapeHtml(state.user.department)} • ${EB.escapeHtml(state.user.level)}
            </span>
            <h1>Welcome back, ${EB.escapeHtml(state.user.name.split(' ')[0])}! 👋</h1>
            <p>${EB.escapeHtml(state.user.institution)} • Active Scale: <strong>${EB.escapeHtml(gpa.scale.name)}</strong></p>
          </div>
          <div class="flex gap-2 flex-wrap" style="position:relative;z-index:1;">
            <button class="btn btn-white" data-go="learning">${EB.icon('code', 16)} Open Practical Labs</button>
            <button class="btn btn-outline-white" data-go="academic">${EB.icon('calculator', 16)} GPA Calculator</button>
          </div>
        </section>

        <!-- Academic Statistics -->
        <section class="grid-4 mb-6">
          <div class="stat-card">
            <div>
              <div class="stat-label">Current CGPA</div>
              <div class="stat-value" data-count="${gpa.cgpa.toFixed(2)}" data-decimals="2">${gpa.cgpa.toFixed(2)}</div>
              <div class="text-xs text-accent font-semibold mt-1">Out of ${gpa.scale.maxPoint.toFixed(1)} • ${EB.escapeHtml(gpa.classification)}</div>
            </div>
            <div class="stat-icon" style="background:var(--primary-50);color:var(--primary);">${EB.icon('graduation', 22)}</div>
          </div>

          <div class="stat-card">
            <div>
              <div class="stat-label">Semester GPA</div>
              <div class="stat-value" data-count="${gpa.semGpa.toFixed(2)}" data-decimals="2">${gpa.semGpa.toFixed(2)}</div>
              <div class="text-xs text-muted mt-1">${gpa.semCredits} credit units registered</div>
            </div>
            <div class="stat-icon" style="background:var(--accent-50);color:var(--accent);">${EB.icon('trendingUp', 22)}</div>
          </div>

          <div class="stat-card">
            <div>
              <div class="stat-label">Active Courses</div>
              <div class="stat-value" data-count="${recentCourses.length}">${recentCourses.length}</div>
              <div class="text-xs text-muted mt-1">${certCount} certificate${certCount === 1 ? '' : 's'} earned</div>
            </div>
            <div class="stat-icon" style="background:var(--sky-50);color:var(--sky);">${EB.icon('book', 22)}</div>
          </div>

          <div class="stat-card">
            <div>
              <div class="stat-label">Applications Tracked</div>
              <div class="stat-value" data-count="${state.applications.length}">${state.applications.length}</div>
              <div class="text-xs text-amber font-semibold mt-1">${state.savedOpportunityIds.length} saved opportunities</div>
            </div>
            <div class="stat-icon" style="background:var(--amber-50);color:var(--amber);">${EB.icon('compass', 22)}</div>
          </div>
        </section>

        <!-- Main Dashboard Two-Column Grid -->
        <div class="dash-grid">
          <div class="flex-col gap-5">
            <!-- Recently Accessed Courses -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title flex items-center gap-2">${EB.icon('book', 18, 'text-primary')} Recently Accessed Courses</h2>
                <button class="btn btn-ghost btn-sm" data-go="learning">Browse All ${EB.icon('arrowRight', 14)}</button>
              </div>
              <div class="flex-col gap-3">
                ${recentCourses.map(c => {
                  const pct = EB.computeCourseProgressPct(c.id);
                  const prog = state.courseProgress[c.id];
                  return `
                    <div class="flex items-center gap-4 flex-wrap" style="padding:14px;border:1px solid var(--border);border-radius:var(--r-md);">
                      <div style="width:52px;height:52px;border-radius:14px;background:${c.gradient};display:grid;place-items:center;color:#fff;flex-shrink:0;">
                        ${EB.icon('code', 22)}
                      </div>
                      <div style="flex:1;min-width:180px;">
                        <div class="flex items-center justify-between gap-2">
                          <strong class="text-sm">${EB.escapeHtml(c.title)}</strong>
                          <span class="badge ${pct === 100 ? 'badge-success' : 'badge-primary'}">${pct}%</span>
                        </div>
                        <div class="text-xs text-muted mt-1">${EB.escapeHtml(c.category)} • Last opened ${EB.escapeHtml(prog.lastAccessed || 'Recently')}</div>
                        <div class="progress progress-sm mt-2"><div class="progress-bar ${pct === 100 ? 'emerald' : ''}" style="width:${pct}%;"></div></div>
                      </div>
                      <button class="btn btn-soft btn-sm" data-open-course="${c.id}">${pct === 100 ? 'Review' : 'Continue'}</button>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Learning Progress Summary -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title flex items-center gap-2">${EB.icon('barChart', 18, 'text-accent')} Overall Learning Progress</h2>
                <span class="badge badge-success">${avgProgress}% Avg Completion</span>
              </div>
              <div class="flex-col gap-4">
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="font-semibold">Course &amp; Practical Lab Completion</span>
                    <span class="font-semibold text-primary">${avgProgress}%</span>
                  </div>
                  <div class="progress progress-lg"><div class="progress-bar" style="width:${avgProgress}%;"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="font-semibold">CGPA Target (${state.user.targetCgpa.toFixed(1)} on ${gpa.scale.maxPoint.toFixed(1)} scale)</span>
                    <span class="font-semibold text-accent">${Math.min(100, Math.round((gpa.cgpa / gpa.scale.maxPoint) * 100))}%</span>
                  </div>
                  <div class="progress progress-lg"><div class="progress-bar emerald" style="width:${Math.min(100, Math.round((gpa.cgpa / gpa.scale.maxPoint) * 100))}%;"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="font-semibold">Career Readiness Checklist</span>
                    <span class="font-semibold text-amber">${Math.round((state.employmentChecklist.filter(i => i.done).length / state.employmentChecklist.length) * 100)}%</span>
                  </div>
                  <div class="progress progress-lg"><div class="progress-bar amber" style="width:${Math.round((state.employmentChecklist.filter(i => i.done).length / state.employmentChecklist.length) * 100)}%;"></div></div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex-col gap-5">
            <!-- Upcoming Deadlines -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title flex items-center gap-2">${EB.icon('calendar', 18, 'text-amber')} Upcoming Deadlines</h2>
                <button class="btn btn-ghost btn-sm" data-go="academic">Planner</button>
              </div>
              <div class="flex-col gap-2">
                ${upcomingDeadlines.map(d => {
                  const days = EB.daysUntil(d.date);
                  return `
                    <button class="lesson-list-item" style="justify-content:space-between;" data-deadline-go="${d.target}" data-opp="${d.oppId || ''}">
                      <div style="min-width:0;">
                        <div class="font-semibold text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${EB.escapeHtml(d.title)}</div>
                        <div class="text-xs text-muted">${EB.escapeHtml(d.type)} • ${EB.formatDate(d.date)}</div>
                      </div>
                      <span class="badge ${days <= 7 ? 'badge-danger' : 'badge-warning'}">${days <= 0 ? 'Today' : `${days}d`}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Recommended Opportunities -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title flex items-center gap-2">${EB.icon('compass', 18, 'text-primary')} Recommended Opportunities</h2>
                <button class="btn btn-ghost btn-sm" data-go="opportunities">See All</button>
              </div>
              <div class="flex-col gap-3">
                ${recommendedOpps.map(o => `
                  <div style="padding:13px;border:1px solid var(--border);border-radius:var(--r-md);">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="badge badge-primary">${EB.escapeHtml(o.category)}</span>
                      <span class="badge badge-success">${EB.icon('shieldCheck', 11)} Verified</span>
                    </div>
                    <div class="font-semibold text-sm">${EB.escapeHtml(o.title)}</div>
                    <div class="text-xs text-muted mt-1">${EB.escapeHtml(o.org)} • Due ${EB.formatDate(o.deadline)}</div>
                    <button class="btn btn-soft btn-sm mt-2" data-open-opp="${o.id}">View Details</button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => EB.navigate(btn.dataset.go)));
    container.querySelectorAll('[data-open-course]').forEach(btn => btn.addEventListener('click', () => EB.navigate('learning', { courseId: btn.dataset.openCourse })));
    container.querySelectorAll('[data-open-opp]').forEach(btn => btn.addEventListener('click', () => EB.navigate('opportunities', { oppId: btn.dataset.openOpp })));
    container.querySelectorAll('[data-deadline-go]').forEach(btn => btn.addEventListener('click', () => {
      if (btn.dataset.opp) EB.navigate('opportunities', { oppId: btn.dataset.opp });
      else EB.navigate(btn.dataset.deadlineGo);
    }));
    EB.animateCounters();
  };
})(window.EduBridge);
