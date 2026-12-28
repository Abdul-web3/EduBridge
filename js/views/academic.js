/* ==========================================================================
   EduBridge — Academic Centre
   Tabs: GPA/CGPA (multi-institution grading config!), Profile, Planner,
   Lecture Resources, Study Timetable, Notes Library & Academic Tracker.
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  let activeTab = 'gpa';

  EB.renderAcademic = function (container) {
    const state = EB.getState();
    const gpaStats = EB.calculateGpaStats();

    const tabs = [
      { id: 'gpa', label: 'GPA & CGPA Calculator', icon: 'calculator' },
      { id: 'profile', label: 'Student Profile', icon: 'user' },
      { id: 'planner', label: 'Academic Planner', icon: 'calendar' },
      { id: 'resources', label: 'Lecture Resources', icon: 'folder' },
      { id: 'timetable', label: 'Study Timetable', icon: 'clock' },
      { id: 'notes', label: 'Notes Library', icon: 'fileText' },
      { id: 'tracker', label: 'Academic Tracker', icon: 'trendingUp' }
    ];

    container.innerHTML = `
      <div class="animate-view">
        <div class="page-header">
          <div>
            <h1>Academic Centre</h1>
            <p>Manage your grades using your institution’s exact grading configuration, plus planners, timetables &amp; notes.</p>
          </div>
          <span class="badge badge-primary">${EB.icon('graduation', 14)} ${EB.escapeHtml(gpaStats.scale.name)}</span>
        </div>

        <div class="tabs" role="tablist">
          ${tabs.map(t => `
            <button class="tab-btn ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">
              ${EB.icon(t.icon, 16)} ${t.label}
            </button>
          `).join('')}
        </div>

        <div id="academic-tab-panel"></div>
      </div>
    `;

    container.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        EB.renderAcademic(container);
      });
    });

    const panel = document.getElementById('academic-tab-panel');
    if (activeTab === 'gpa') renderGpaTab(panel, container);
    if (activeTab === 'profile') renderProfileTab(panel, container);
    if (activeTab === 'planner') renderPlannerTab(panel, container);
    if (activeTab === 'resources') renderResourcesTab(panel, container);
    if (activeTab === 'timetable') renderTimetableTab(panel, container);
    if (activeTab === 'notes') renderNotesTab(panel, container);
    if (activeTab === 'tracker') renderTrackerTab(panel);
  };

  function renderGpaTab(panel, root) {
    const state = EB.getState();
    const stats = EB.calculateGpaStats();
    const scale = stats.scale;

    panel.innerHTML = `
      <!-- Summary Hero Cards -->
      <div class="gpa-summary-grid">
        <div class="gpa-hero-box">
          <div class="text-xs" style="color:#c7d2fe;text-transform:uppercase;letter-spacing:0.06em;font-weight:700;">Cumulative GPA (CGPA)</div>
          <div class="value">${stats.cgpa.toFixed(2)} <span style="font-size:1rem;opacity:0.7;">/ ${scale.maxPoint.toFixed(1)}</span></div>
          <div class="text-sm" style="color:#5eead4;font-weight:600;">${EB.escapeHtml(stats.classification)}</div>
        </div>
        <div class="card">
          <div class="stat-label">Current Semester GPA</div>
          <div class="stat-value">${stats.semGpa.toFixed(2)}</div>
          <div class="text-xs text-muted mt-1">${stats.semCredits} credits • ${stats.semQualityPoints.toFixed(1)} quality points</div>
        </div>
        <div class="card">
          <div class="stat-label">Total Cumulative Credits</div>
          <div class="stat-value">${stats.totalCredits}</div>
          <div class="text-xs text-muted mt-1">Prior ${state.previousCredits} + Current ${stats.semCredits} units</div>
        </div>
      </div>

      <!-- Institution Grading System Selector -->
      <div class="card mb-4">
        <div class="card-header flex-wrap">
          <div>
            <h2 class="card-title">Institution Grading Configuration</h2>
            <p class="text-xs text-muted mt-1">Switch scales anytime — your GPA &amp; CGPA automatically recalculate using your university’s rules.</p>
          </div>
          <button class="btn btn-soft btn-sm" id="btn-edit-custom-scale">${EB.icon('settings', 14)} Configure Custom Scale</button>
        </div>

        <div class="form-row items-start">
          <div class="form-group">
            <label class="form-label">Select Your Institution’s Grading System</label>
            <select class="select" id="scale-selector">
              ${Object.values(EB.GRADING_SCALES).map(s => `
                <option value="${s.id}" ${state.gradingScaleId === s.id ? 'selected' : ''}>${EB.escapeHtml(s.name)}</option>
              `).join('')}
              <option value="custom" ${state.gradingScaleId === 'custom' ? 'selected' : ''}>Custom Institution Scale (Max ${state.customScale.maxPoint.toFixed(1)})</option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Prior CGPA</label>
              <input type="number" step="0.01" min="0" max="${scale.maxPoint}" class="input" id="prev-cgpa" value="${state.previousCgpa}" />
            </div>
            <div class="form-group">
              <label class="form-label">Prior Credits</label>
              <input type="number" step="1" min="0" class="input" id="prev-credits" value="${state.previousCredits}" />
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-2 mt-4">
          ${scale.grades.map(g => `
            <span class="badge badge-neutral">${EB.escapeHtml(g.grade)}: ≥${g.minScore}% → <strong>${g.point}</strong> pt</span>
          `).join('')}
        </div>
      </div>

      <!-- Courses Table & Add Form -->
      <div class="card">
        <div class="card-header flex-wrap">
          <h2 class="card-title">Semester Courses</h2>
          <button class="btn btn-primary btn-sm" id="btn-add-gpa-course">${EB.icon('plus', 15)} Add Course</button>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Course Title</th>
                <th>Credits</th>
                <th>Score (%)</th>
                <th>Grade</th>
                <th>Points</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${state.gpaCourses.map(c => {
                const gradeObj = scale.grades.find(g => g.grade === c.grade) || { point: 0 };
                return `
                  <tr>
                    <td class="font-mono font-semibold text-sm">${EB.escapeHtml(c.code)}</td>
                    <td>${EB.escapeHtml(c.title)}</td>
                    <td><input type="number" min="1" max="12" class="input" style="width:72px;padding:6px 8px;" data-credit="${c.id}" value="${c.credits}" /></td>
                    <td><input type="number" min="0" max="100" class="input" style="width:78px;padding:6px 8px;" data-score="${c.id}" value="${c.score ?? ''}" placeholder="—" /></td>
                    <td>
                      <select class="select" style="width:84px;padding:6px 8px;" data-grade="${c.id}">
                        ${scale.grades.map(g => `<option value="${g.grade}" ${c.grade === g.grade ? 'selected' : ''}>${g.grade}</option>`).join('')}
                      </select>
                    </td>
                    <td class="font-semibold text-primary">${(gradeObj.point * c.credits).toFixed(1)}</td>
                    <td><button class="icon-btn" style="width:32px;height:32px;" data-del-course="${c.id}" aria-label="Remove course">${EB.icon('trash', 15)}</button></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Scale selector change — remap existing course grades from scores cleanly!
    document.getElementById('scale-selector').addEventListener('change', (e) => {
      state.gradingScaleId = e.target.value;
      const newScale = EB.getActiveScale();
      state.gpaCourses.forEach(c => {
        if (typeof c.score === 'number') {
          const match = newScale.grades.find(g => c.score >= g.minScore) || newScale.grades[newScale.grades.length - 1];
          c.grade = match.grade;
        }
      });
      if (state.previousCgpa > newScale.maxPoint) state.previousCgpa = newScale.maxPoint;
      EB.saveState();
      EB.toast(`Switched to ${newScale.name}`, 'success');
      renderGpaTab(panel, root);
    });

    document.getElementById('prev-cgpa').addEventListener('change', (e) => {
      state.previousCgpa = Math.max(0, parseFloat(e.target.value) || 0);
      EB.saveState();
      renderGpaTab(panel, root);
    });
    document.getElementById('prev-credits').addEventListener('change', (e) => {
      state.previousCredits = Math.max(0, parseInt(e.target.value, 10) || 0);
      EB.saveState();
      renderGpaTab(panel, root);
    });

    panel.querySelectorAll('[data-credit]').forEach(inp => {
      inp.addEventListener('change', () => {
        const c = state.gpaCourses.find(x => x.id === inp.dataset.credit);
        if (c) { c.credits = Math.max(1, parseInt(inp.value, 10) || 1); EB.saveState(); renderGpaTab(panel, root); }
      });
    });

    panel.querySelectorAll('[data-score]').forEach(inp => {
      inp.addEventListener('change', () => {
        const c = state.gpaCourses.find(x => x.id === inp.dataset.score);
        if (!c) return;
        const val = Math.min(100, Math.max(0, parseInt(inp.value, 10) || 0));
        c.score = val;
        const match = scale.grades.find(g => val >= g.minScore) || scale.grades[scale.grades.length - 1];
        c.grade = match.grade;
        EB.saveState();
        renderGpaTab(panel, root);
      });
    });

    panel.querySelectorAll('[data-grade]').forEach(sel => {
      sel.addEventListener('change', () => {
        const c = state.gpaCourses.find(x => x.id === sel.dataset.grade);
        if (c) { c.grade = sel.value; EB.saveState(); renderGpaTab(panel, root); }
      });
    });

    panel.querySelectorAll('[data-del-course]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.gpaCourses = state.gpaCourses.filter(x => x.id !== btn.dataset.delCourse);
        EB.saveState();
        renderGpaTab(panel, root);
      });
    });

    document.getElementById('btn-add-gpa-course').addEventListener('click', () => {
      EB.openModal({
        title: 'Add Semester Course',
        body: `
          <form id="add-course-form" class="flex-col gap-3">
            <div class="form-row">
              <div class="form-group"><label class="form-label">Course Code</label><input class="input" name="code" required placeholder="e.g., COSC 312" /></div>
              <div class="form-group"><label class="form-label">Credit Units</label><input class="input" type="number" name="credits" min="1" max="12" value="3" required /></div>
            </div>
            <div class="form-group"><label class="form-label">Course Title</label><input class="input" name="title" required placeholder="e.g., Operating Systems" /></div>
            <div class="form-group"><label class="form-label">Score (%)</label><input class="input" type="number" name="score" min="0" max="100" value="72" required /></div>
            <button class="btn btn-primary" type="submit">Add to GPA Table</button>
          </form>
        `,
        onMount: () => {
          document.getElementById('add-course-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const score = Number(fd.get('score'));
            const match = scale.grades.find(g => score >= g.minScore) || scale.grades[scale.grades.length - 1];
            state.gpaCourses.push({
              id: EB.uid('gc'),
              code: fd.get('code').toUpperCase(),
              title: fd.get('title'),
              credits: Number(fd.get('credits')),
              score,
              grade: match.grade
            });
            EB.saveState();
            EB.closeModal();
            EB.toast('Course added and GPA updated!', 'success');
            renderGpaTab(panel, root);
          });
        }
      });
    });

    // Custom grading scale editor
    document.getElementById('btn-edit-custom-scale').addEventListener('click', () => {
      const cs = state.customScale;
      EB.openModal({
        title: 'Configure Custom Institution Grading Scale',
        size: 'modal-lg',
        body: `
          <form id="custom-scale-form" class="flex-col gap-3">
            <div class="form-row">
              <div class="form-group"><label class="form-label">Scale Name</label><input class="input" name="scaleName" value="${EB.escapeHtml(cs.name)}" required /></div>
              <div class="form-group"><label class="form-label">Maximum Grade Point</label><input class="input" type="number" step="0.1" name="maxPoint" value="${cs.maxPoint}" required /></div>
            </div>
            <div class="form-group">
              <label class="form-label">Grade Rules (one per line: Grade,MinScore,Point)</label>
              <textarea class="textarea font-mono" name="rules" rows="6">${cs.grades.map(g => `${g.grade},${g.minScore},${g.point}`).join('\n')}</textarea>
              <span class="text-xs text-muted">Example: A,75,5.0 — Order from highest grade to lowest.</span>
            </div>
            <button type="submit" class="btn btn-primary">Save &amp; Activate Custom Scale</button>
          </form>
        `,
        onMount: () => {
          document.getElementById('custom-scale-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const lines = String(fd.get('rules')).split('\n').map(l => l.trim()).filter(Boolean);
            const parsed = lines.map(l => {
              const [grade, minScore, point] = l.split(',').map(x => x.trim());
              return { grade: grade || 'X', minScore: Number(minScore) || 0, point: Number(point) || 0 };
            }).sort((a, b) => b.minScore - a.minScore);
            if (!parsed.length) return EB.toast('Please add at least one grade rule.', 'error');
            state.customScale = {
              id: 'custom',
              name: fd.get('scaleName'),
              maxPoint: Number(fd.get('maxPoint')) || 5.0,
              grades: parsed,
              classifications: [
                { min: (Number(fd.get('maxPoint')) || 5) * 0.9, label: 'Highest Honours / First Class' },
                { min: (Number(fd.get('maxPoint')) || 5) * 0.7, label: 'Upper Second / Honours' },
                { min: (Number(fd.get('maxPoint')) || 5) * 0.5, label: 'Good Standing' },
                { min: 0, label: 'Needs Improvement' }
              ]
            };
            state.gradingScaleId = 'custom';
            state.gpaCourses.forEach(c => {
              if (typeof c.score === 'number') {
                const match = parsed.find(g => c.score >= g.minScore) || parsed[parsed.length - 1];
                c.grade = match.grade;
              }
            });
            EB.saveState();
            EB.closeModal();
            EB.toast('Custom institution scale saved and active!', 'success');
            renderGpaTab(panel, root);
          });
        }
      });
    });
  }

  function renderProfileTab(panel, root) {
    const state = EB.getState();
    const u = state.user;
    panel.innerHTML = `
      <div class="card" style="max-width:780px;">
        <div class="flex items-center gap-4 mb-6 flex-wrap">
          <div class="avatar avatar-xl">${EB.initials(u.name)}</div>
          <div>
            <h2 style="font-size:1.4rem;">${EB.escapeHtml(u.name)}</h2>
            <p class="text-muted text-sm">${EB.escapeHtml(u.department)} • ${EB.escapeHtml(u.level)} • ${EB.escapeHtml(u.institution)}</p>
            <span class="badge badge-primary mt-2">ID: ${EB.escapeHtml(u.matricNo)}</span>
          </div>
        </div>
        <form id="profile-form" class="flex-col gap-3">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Full Name</label><input class="input" name="name" value="${EB.escapeHtml(u.name)}" required /></div>
            <div class="form-group"><label class="form-label">Email</label><input class="input" type="email" name="email" value="${EB.escapeHtml(u.email)}" required /></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Institution</label><input class="input" name="institution" value="${EB.escapeHtml(u.institution)}" required /></div>
            <div class="form-group"><label class="form-label">Department</label><input class="input" name="department" value="${EB.escapeHtml(u.department)}" required /></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Level / Year</label><input class="input" name="level" value="${EB.escapeHtml(u.level)}" /></div>
            <div class="form-group"><label class="form-label">Matric / Student ID</label><input class="input" name="matricNo" value="${EB.escapeHtml(u.matricNo)}" /></div>
          </div>
          <div class="form-group">
            <label class="form-label">Target CGPA</label>
            <input class="input" type="number" step="0.05" min="1" max="7" name="targetCgpa" value="${u.targetCgpa}" />
          </div>
          <div class="form-group">
            <label class="form-label">Academic Bio</label>
            <textarea class="textarea" name="bio">${EB.escapeHtml(u.bio)}</textarea>
          </div>
          <div><button type="submit" class="btn btn-primary">Save Profile Changes</button></div>
        </form>
      </div>
    `;
    document.getElementById('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      Object.assign(state.user, {
        name: fd.get('name'),
        email: fd.get('email'),
        institution: fd.get('institution'),
        department: fd.get('department'),
        level: fd.get('level'),
        matricNo: fd.get('matricNo'),
        targetCgpa: parseFloat(fd.get('targetCgpa')) || state.user.targetCgpa,
        bio: fd.get('bio')
      });
      EB.saveState();
      EB.toast('Student profile updated!', 'success');
      EB.renderAcademic(root);
    });
  }

  function renderPlannerTab(panel) {
    const state = EB.getState();
    panel.innerHTML = `
      <div class="card">
        <div class="card-header flex-wrap">
          <h2 class="card-title">Academic Planner &amp; Deadlines</h2>
          <form id="planner-add-form" class="flex gap-2 flex-wrap">
            <input class="input" name="title" placeholder="New task or exam goal..." style="width:220px;" required />
            <input class="input" type="date" name="due" style="width:155px;" required />
            <select class="select" name="category" style="width:130px;">
              <option>Assignment</option><option>Exam Prep</option><option>Project</option><option>Career</option>
            </select>
            <button class="btn btn-primary btn-sm" type="submit">${EB.icon('plus', 15)} Add</button>
          </form>
        </div>
        <div class="flex-col gap-2">
          ${state.planners.map(p => `
            <div class="check-item ${p.done ? 'done' : ''}" style="justify-content:space-between;align-items:center;">
              <label class="flex items-center gap-3" style="flex:1;cursor:pointer;">
                <input type="checkbox" ${p.done ? 'checked' : ''} data-toggle-plan="${p.id}" />
                <div>
                  <span class="font-semibold text-sm">${EB.escapeHtml(p.title)}</span>
                  <div class="text-xs text-muted">${EB.escapeHtml(p.category)} • Due ${EB.formatDate(p.due)}</div>
                </div>
              </label>
              <button class="icon-btn" style="width:32px;height:32px;" data-del-plan="${p.id}">${EB.icon('trash', 14)}</button>
            </div>
          `).join('') || `<div class="empty-state"><p class="text-muted">No planner items yet. Add your first deadline above!</p></div>`}
        </div>
      </div>
    `;
    document.getElementById('planner-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.planners.unshift({ id: EB.uid('pl'), title: fd.get('title'), due: fd.get('due'), category: fd.get('category'), done: false });
      EB.saveState();
      renderPlannerTab(panel);
    });
    panel.querySelectorAll('[data-toggle-plan]').forEach(cb => {
      cb.addEventListener('change', () => {
        const item = state.planners.find(x => x.id === cb.dataset.togglePlan);
        if (item) { item.done = cb.checked; EB.saveState(); renderPlannerTab(panel); }
      });
    });
    panel.querySelectorAll('[data-del-plan]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.planners = state.planners.filter(x => x.id !== btn.dataset.delPlan);
        EB.saveState();
        renderPlannerTab(panel);
      });
    });
  }

  function renderResourcesTab(panel) {
    const state = EB.getState();
    panel.innerHTML = `
      <div class="card">
        <div class="card-header flex-wrap">
          <h2 class="card-title">Lecture Resources Library</h2>
          <button class="btn btn-primary btn-sm" id="btn-add-res">${EB.icon('plus', 15)} Add Resource</button>
        </div>
        <div class="grid-3">
          ${state.lectureResources.map(r => `
            <div class="card" style="padding:16px;">
              <span class="badge badge-primary mb-2">${EB.escapeHtml(r.course)} • ${EB.escapeHtml(r.type)}</span>
              <h3 class="text-sm font-bold mb-3">${EB.escapeHtml(r.title)}</h3>
              <div class="flex justify-between items-center">
                <a href="${EB.escapeHtml(r.url)}" target="_blank" rel="noopener" class="btn btn-soft btn-sm">${EB.icon('external', 13)} Open</a>
                <button class="icon-btn" style="width:30px;height:30px;" data-del-res="${r.id}">${EB.icon('trash', 14)}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    panel.querySelectorAll('[data-del-res]').forEach(b => b.addEventListener('click', () => {
      state.lectureResources = state.lectureResources.filter(x => x.id !== b.dataset.delRes);
      EB.saveState(); renderResourcesTab(panel);
    }));
    document.getElementById('btn-add-res').addEventListener('click', () => {
      EB.openModal({
        title: 'Add Lecture Resource',
        body: `
          <form id="res-form" class="flex-col gap-3">
            <div class="form-row">
              <div class="form-group"><label class="form-label">Course Code</label><input class="input" name="course" required placeholder="COSC 301" /></div>
              <div class="form-group"><label class="form-label">Type</label><select class="select" name="type"><option>PDF Slides</option><option>Workbook</option><option>Video Link</option><option>Cheat Sheet</option></select></div>
            </div>
            <div class="form-group"><label class="form-label">Resource Title</label><input class="input" name="title" required /></div>
            <div class="form-group"><label class="form-label">Resource URL</label><input class="input" name="url" value="https://" /></div>
            <button class="btn btn-primary" type="submit">Save Resource</button>
          </form>
        `,
        onMount: () => document.getElementById('res-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.lectureResources.unshift({ id: EB.uid('lr'), course: fd.get('course'), type: fd.get('type'), title: fd.get('title'), url: fd.get('url') });
          EB.saveState(); EB.closeModal(); EB.toast('Lecture resource saved!', 'success'); renderResourcesTab(panel);
        })
      });
    });
  }

  function renderTimetableTab(panel) {
    const state = EB.getState();
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    panel.innerHTML = `
      <div class="card">
        <div class="card-header flex-wrap">
          <h2 class="card-title">Weekly Study &amp; Lecture Timetable</h2>
          <button class="btn btn-primary btn-sm" id="btn-add-slot">${EB.icon('plus', 15)} Add Session</button>
        </div>
        <div class="timetable-grid">
          ${days.map(d => {
            const slots = state.timetable.filter(s => s.day === d);
            return `
              <div class="timetable-col">
                <div class="font-bold text-sm" style="border-bottom:1px solid var(--border);padding-bottom:6px;">${d}</div>
                ${slots.map(s => `
                  <div class="timetable-slot">
                    <div class="flex justify-between items-start gap-1">
                      <strong>${EB.escapeHtml(s.course)}</strong>
                      <button style="color:var(--ink-subtle);" data-del-slot="${s.id}" aria-label="Remove slot">${EB.icon('x', 13)}</button>
                    </div>
                    <div class="text-xs text-muted mt-1">${EB.escapeHtml(s.time)}</div>
                    <div class="text-xs text-primary font-semibold">${EB.escapeHtml(s.room)}</div>
                  </div>
                `).join('') || `<span class="text-xs text-muted">Free study day</span>`}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    panel.querySelectorAll('[data-del-slot]').forEach(b => b.addEventListener('click', () => {
      state.timetable = state.timetable.filter(x => x.id !== b.dataset.delSlot);
      EB.saveState(); renderTimetableTab(panel);
    }));
    document.getElementById('btn-add-slot').addEventListener('click', () => {
      EB.openModal({
        title: 'Add Timetable Session',
        body: `
          <form id="slot-form" class="flex-col gap-3">
            <div class="form-row">
              <div class="form-group"><label class="form-label">Day</label><select class="select" name="day">${days.map(d => `<option>${d}</option>`).join('')}</select></div>
              <div class="form-group"><label class="form-label">Time</label><input class="input" name="time" value="10:00–12:00" required /></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">Course / Topic</label><input class="input" name="course" required /></div>
              <div class="form-group"><label class="form-label">Venue / Room</label><input class="input" name="room" value="Library Hall" /></div>
            </div>
            <button class="btn btn-primary" type="submit">Add to Timetable</button>
          </form>
        `,
        onMount: () => document.getElementById('slot-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.timetable.push({ id: EB.uid('tt'), day: fd.get('day'), time: fd.get('time'), course: fd.get('course'), room: fd.get('room') });
          EB.saveState(); EB.closeModal(); renderTimetableTab(panel);
        })
      });
    });
  }

  function renderNotesTab(panel) {
    const state = EB.getState();
    panel.innerHTML = `
      <div class="card">
        <div class="card-header flex-wrap">
          <h2 class="card-title">Personal Notes Library</h2>
          <button class="btn btn-primary btn-sm" id="btn-add-note">${EB.icon('plus', 15)} New Note</button>
        </div>
        <div class="grid-2">
          ${state.notes.map(n => `
            <div class="card" style="padding:18px;">
              <div class="flex justify-between items-start gap-2 mb-2">
                <span class="badge badge-violet">${EB.escapeHtml(n.subject)}</span>
                <button class="icon-btn" style="width:30px;height:30px;" data-del-note="${n.id}">${EB.icon('trash', 14)}</button>
              </div>
              <h3 class="text-sm font-bold mb-2">${EB.escapeHtml(n.title)}</h3>
              <p class="text-sm text-secondary" style="white-space:pre-wrap;">${EB.escapeHtml(n.content)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    panel.querySelectorAll('[data-del-note]').forEach(b => b.addEventListener('click', () => {
      state.notes = state.notes.filter(x => x.id !== b.dataset.delNote);
      EB.saveState(); renderNotesTab(panel);
    }));
    document.getElementById('btn-add-note').addEventListener('click', () => {
      EB.openModal({
        title: 'Create Study Note',
        body: `
          <form id="note-form" class="flex-col gap-3">
            <div class="form-row">
              <div class="form-group"><label class="form-label">Subject / Course</label><input class="input" name="subject" required placeholder="e.g., COSC 305" /></div>
              <div class="form-group"><label class="form-label">Title</label><input class="input" name="title" required /></div>
            </div>
            <div class="form-group"><label class="form-label">Notes</label><textarea class="textarea" name="content" rows="5" required></textarea></div>
            <button class="btn btn-primary" type="submit">Save Note</button>
          </form>
        `,
        onMount: () => document.getElementById('note-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.notes.unshift({ id: EB.uid('nt'), subject: fd.get('subject'), title: fd.get('title'), content: fd.get('content') });
          EB.saveState(); EB.closeModal(); EB.toast('Note saved to library!', 'success'); renderNotesTab(panel);
        })
      });
    });
  }

  function renderTrackerTab(panel) {
    const state = EB.getState();
    const stats = EB.calculateGpaStats();
    const tasksDone = state.planners.filter(p => p.done).length;
    const taskPct = state.planners.length ? Math.round((tasksDone / state.planners.length) * 100) : 0;
    const gap = Math.max(0, state.user.targetCgpa - stats.cgpa);

    panel.innerHTML = `
      <div class="grid-3 mb-4">
        <div class="card">
          <div class="stat-label">CGPA vs Target</div>
          <div class="stat-value">${stats.cgpa.toFixed(2)} / ${state.user.targetCgpa.toFixed(2)}</div>
          <div class="progress mt-3"><div class="progress-bar emerald" style="width:${Math.min(100, (stats.cgpa / state.user.targetCgpa) * 100)}%;"></div></div>
          <p class="text-xs text-muted mt-2">${gap === 0 ? 'You have reached or exceeded your target CGPA!' : `Gap of ${gap.toFixed(2)} points to reach your target.`}</p>
        </div>
        <div class="card">
          <div class="stat-label">Planner Task Completion</div>
          <div class="stat-value">${taskPct}%</div>
          <div class="progress mt-3"><div class="progress-bar" style="width:${taskPct}%;"></div></div>
          <p class="text-xs text-muted mt-2">${tasksDone} of ${state.planners.length} academic tasks completed</p>
        </div>
        <div class="card">
          <div class="stat-label">Registered Units</div>
          <div class="stat-value">${stats.semCredits} Credits</div>
          <p class="text-xs text-muted mt-2">${state.gpaCourses.length} courses this semester • ${stats.totalCredits} cumulative</p>
        </div>
      </div>
      <div class="card">
        <h2 class="card-title mb-4">Course Performance Breakdown</h2>
        <div class="flex-col gap-3">
          ${state.gpaCourses.map(c => `
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span><strong>${EB.escapeHtml(c.code)}</strong> — ${EB.escapeHtml(c.title)}</span>
                <span class="font-semibold">${c.score ?? 0}% (${c.grade})</span>
              </div>
              <div class="progress progress-sm">
                <div class="progress-bar ${c.score >= 70 ? 'emerald' : c.score >= 50 ? '' : 'rose'}" style="width:${c.score ?? 0}%;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
})(window.EduBridge);
