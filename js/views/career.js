/* ==========================================================================
   EduBridge — Career Centre
   CV Builder (Live Preview & Print), Student & Projects Portfolio, Career
   Roadmaps, Skill Tracker, Interview Prep, Jobs, Internship Tracker & Prep.
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  let activeTab = 'cv';

  EB.renderCareer = function (container) {
    const tabs = [
      { id: 'cv', label: 'CV Builder', icon: 'fileText' },
      { id: 'portfolio', label: 'Portfolio & Projects', icon: 'folder' },
      { id: 'roadmaps', label: 'Career Roadmaps', icon: 'trendingUp' },
      { id: 'skills', label: 'Skill Tracker', icon: 'target' },
      { id: 'interview', label: 'Interview Prep', icon: 'message' },
      { id: 'jobs', label: 'Job Listings', icon: 'briefcase' },
      { id: 'tracker', label: 'Application Tracker', icon: 'clipboard' },
      { id: 'prep', label: 'Employment Prep', icon: 'checkCircle' }
    ];

    container.innerHTML = `
      <div class="animate-view">
        <div class="page-header">
          <div>
            <h1>Career Centre</h1>
            <p>Turn your academics and practical labs into an interview-ready CV, portfolio, and tracked career pipeline.</p>
          </div>
        </div>
        <div class="tabs">
          ${tabs.map(t => `<button class="tab-btn ${activeTab === t.id ? 'active' : ''}" data-ctab="${t.id}">${EB.icon(t.icon, 15)} ${t.label}</button>`).join('')}
        </div>
        <div id="career-panel"></div>
      </div>
    `;

    container.querySelectorAll('[data-ctab]').forEach(b => b.addEventListener('click', () => { activeTab = b.dataset.ctab; EB.renderCareer(container); }));

    const panel = document.getElementById('career-panel');
    if (activeTab === 'cv') renderCvTab(panel);
    if (activeTab === 'portfolio') renderPortfolioTab(panel);
    if (activeTab === 'roadmaps') renderRoadmapsTab(panel);
    if (activeTab === 'skills') renderSkillsTab(panel);
    if (activeTab === 'interview') renderInterviewTab(panel);
    if (activeTab === 'jobs') renderJobsTab(panel);
    if (activeTab === 'tracker') renderTrackerTab(panel);
    if (activeTab === 'prep') renderPrepTab(panel);
  };

  function renderCvTab(panel) {
    const cv = EB.getState().cv;
    panel.innerHTML = `
      <div class="flex justify-end mb-3 no-print">
        <button class="btn btn-primary btn-sm" onclick="window.print()">${EB.icon('printer', 15)} Print / Export PDF CV</button>
      </div>
      <div class="cv-layout">
        <div class="card no-print">
          <h2 class="card-title mb-4">Edit CV Details</h2>
          <div class="flex-col gap-3">
            <div class="form-group"><label class="form-label">Full Name</label><input class="input" data-cv="fullName" value="${EB.escapeHtml(cv.fullName)}" /></div>
            <div class="form-group"><label class="form-label">Professional Headline</label><input class="input" data-cv="headline" value="${EB.escapeHtml(cv.headline)}" /></div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">Email</label><input class="input" data-cv="email" value="${EB.escapeHtml(cv.email)}" /></div>
              <div class="form-group"><label class="form-label">Phone</label><input class="input" data-cv="phone" value="${EB.escapeHtml(cv.phone)}" /></div>
            </div>
            <div class="form-group"><label class="form-label">Location</label><input class="input" data-cv="location" value="${EB.escapeHtml(cv.location)}" /></div>
            <div class="form-group"><label class="form-label">Professional Summary</label><textarea class="textarea" data-cv="summary" rows="3">${EB.escapeHtml(cv.summary)}</textarea></div>
            <div class="form-group"><label class="form-label">Education</label><textarea class="textarea" data-cv="education" rows="2">${EB.escapeHtml(cv.education)}</textarea></div>
            <div class="form-group"><label class="form-label">Skills</label><input class="input" data-cv="skills" value="${EB.escapeHtml(cv.skills)}" /></div>
            <div class="form-group"><label class="form-label">Experience / Leadership</label><textarea class="textarea" data-cv="experience" rows="4">${EB.escapeHtml(cv.experience)}</textarea></div>
            <div class="form-group"><label class="form-label">Key Projects</label><textarea class="textarea" data-cv="projects" rows="3">${EB.escapeHtml(cv.projects)}</textarea></div>
          </div>
        </div>

        <div class="cv-paper printable-area" id="cv-preview"></div>
      </div>
    `;
    function updatePreview() {
      document.getElementById('cv-preview').innerHTML = `
        <h2>${EB.escapeHtml(cv.fullName)}</h2>
        <p style="color:var(--primary);font-weight:600;font-size:0.95rem;margin-top:2px;">${EB.escapeHtml(cv.headline)}</p>
        <p class="text-xs text-muted mt-1">${EB.escapeHtml(cv.email)} • ${EB.escapeHtml(cv.phone)} • ${EB.escapeHtml(cv.location)}</p>
        <div class="cv-section-title">Summary</div>
        <p class="text-sm" style="white-space:pre-wrap;">${EB.escapeHtml(cv.summary)}</p>
        <div class="cv-section-title">Education</div>
        <p class="text-sm" style="white-space:pre-wrap;">${EB.escapeHtml(cv.education)}</p>
        <div class="cv-section-title">Skills</div>
        <div class="flex flex-wrap gap-2">${cv.skills.split(',').map(s => s.trim()).filter(Boolean).map(s => `<span class="badge badge-primary">${EB.escapeHtml(s)}</span>`).join('')}</div>
        <div class="cv-section-title">Experience &amp; Leadership</div>
        <p class="text-sm" style="white-space:pre-wrap;line-height:1.6;">${EB.escapeHtml(cv.experience)}</p>
        <div class="cv-section-title">Projects</div>
        <p class="text-sm" style="white-space:pre-wrap;line-height:1.6;">${EB.escapeHtml(cv.projects)}</p>
      `;
    }
    updatePreview();
    panel.querySelectorAll('[data-cv]').forEach(el => {
      el.addEventListener('input', () => {
        cv[el.dataset.cv] = el.value;
        EB.saveState();
        updatePreview();
      });
    });
  }

  function renderPortfolioTab(panel) {
    const state = EB.getState();
    panel.innerHTML = `
      <div class="card mb-4" style="background:linear-gradient(125deg,#0f172a,#312e81);color:#fff;">
        <div class="flex items-center justify-between gap-4 flex-wrap">
          <div class="flex items-center gap-4">
            <div class="avatar avatar-lg">${EB.initials(state.user.name)}</div>
            <div>
              <h2 style="color:#fff;">${EB.escapeHtml(state.user.name)} — Student Portfolio</h2>
              <p style="color:#cbd5e1;font-size:0.9rem;">${EB.escapeHtml(state.user.bio)}</p>
            </div>
          </div>
          <button class="btn btn-white btn-sm" id="btn-add-proj">${EB.icon('plus', 15)} Add Project</button>
        </div>
      </div>

      <div class="grid-3">
        ${state.portfolioProjects.map(p => `
          <article class="card card-hover flex-col gap-3">
            <div class="flex justify-between items-start gap-2">
              <h3 class="text-sm font-bold">${EB.escapeHtml(p.title)}</h3>
              <button class="icon-btn" style="width:28px;height:28px;" data-del-proj="${p.id}">${EB.icon('trash', 13)}</button>
            </div>
            <p class="text-sm text-muted" style="flex:1;">${EB.escapeHtml(p.description)}</p>
            <div class="flex flex-wrap gap-1">${p.tags.split(',').map(t => `<span class="badge badge-primary">${EB.escapeHtml(t.trim())}</span>`).join('')}</div>
            <a href="${EB.escapeHtml(p.link)}" target="_blank" rel="noopener" class="btn btn-soft btn-sm mt-1">View Project ${EB.icon('external', 13)}</a>
          </article>
        `).join('')}
      </div>
    `;
    panel.querySelectorAll('[data-del-proj]').forEach(b => b.addEventListener('click', () => {
      state.portfolioProjects = state.portfolioProjects.filter(x => x.id !== b.dataset.delProj);
      EB.saveState(); renderPortfolioTab(panel);
    }));
    document.getElementById('btn-add-proj').addEventListener('click', () => {
      EB.openModal({
        title: 'Add Portfolio Project',
        body: `
          <form id="proj-form" class="flex-col gap-3">
            <div class="form-group"><label class="form-label">Project Title</label><input class="input" name="title" required /></div>
            <div class="form-group"><label class="form-label">Technologies / Tags (comma-separated)</label><input class="input" name="tags" placeholder="HTML, CSS, JavaScript" required /></div>
            <div class="form-group"><label class="form-label">Description</label><textarea class="textarea" name="description" required></textarea></div>
            <div class="form-group"><label class="form-label">Live / GitHub Link</label><input class="input" name="link" value="https://" required /></div>
            <button class="btn btn-primary" type="submit">Add to Portfolio</button>
          </form>
        `,
        onMount: () => document.getElementById('proj-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.portfolioProjects.unshift({ id: EB.uid('pj'), title: fd.get('title'), tags: fd.get('tags'), description: fd.get('description'), link: fd.get('link') });
          EB.saveState(); EB.closeModal(); EB.toast('Project added to your portfolio!', 'success'); renderPortfolioTab(panel);
        })
      });
    });
  }

  function renderRoadmapsTab(panel) {
    panel.innerHTML = `
      <div class="grid-2">
        ${EB.CAREER_ROADMAPS.map(r => `
          <div class="card">
            <div class="flex justify-between items-center mb-3">
              <h2 class="card-title">${EB.escapeHtml(r.title)}</h2>
              <span class="badge badge-primary">${EB.escapeHtml(r.duration)}</span>
            </div>
            <ol class="flex-col gap-3">
              ${r.steps.map((s, idx) => `
                <li class="flex items-start gap-3 text-sm">
                  <span class="avatar avatar-sm" style="width:26px;height:26px;font-size:0.74rem;flex-shrink:0;">${idx + 1}</span>
                  <span class="text-secondary">${EB.escapeHtml(s)}</span>
                </li>
              `).join('')}
            </ol>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderSkillsTab(panel) {
    const state = EB.getState();
    panel.innerHTML = `
      <div class="card">
        <div class="card-header flex-wrap">
          <h2 class="card-title">Personal Skill Tracker</h2>
          <form id="skill-form" class="flex gap-2 flex-wrap">
            <input class="input" name="name" placeholder="Add new skill..." style="width:200px;" required />
            <select class="select" name="category" style="width:130px;"><option>Technical</option><option>Analytics</option><option>Design</option><option>Soft Skill</option></select>
            <button class="btn btn-primary btn-sm" type="submit">${EB.icon('plus', 15)} Add</button>
          </form>
        </div>
        <div class="flex-col gap-4">
          ${state.skills.map(s => `
            <div style="padding:14px;border:1px solid var(--border);border-radius:var(--r-md);">
              <div class="flex justify-between items-center gap-2 mb-2">
                <div><strong>${EB.escapeHtml(s.name)}</strong> <span class="badge badge-neutral ml-2">${EB.escapeHtml(s.category)}</span></div>
                <div class="flex items-center gap-2">
                  <span class="font-bold text-primary text-sm">${s.level}%</span>
                  <button class="icon-btn" style="width:28px;height:28px;" data-del-skill="${s.id}">${EB.icon('trash', 13)}</button>
                </div>
              </div>
              <input type="range" min="10" max="100" value="${s.level}" data-skill-range="${s.id}" style="width:100%;accent-color:var(--primary);" />
            </div>
          `).join('')}
        </div>
      </div>
    `;
    document.getElementById('skill-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.skills.unshift({ id: EB.uid('sk'), name: fd.get('name'), category: fd.get('category'), level: 40 });
      EB.saveState(); renderSkillsTab(panel);
    });
    panel.querySelectorAll('[data-skill-range]').forEach(rng => rng.addEventListener('change', () => {
      const sk = state.skills.find(x => x.id === rng.dataset.skillRange);
      if (sk) { sk.level = Number(rng.value); EB.saveState(); renderSkillsTab(panel); }
    }));
    panel.querySelectorAll('[data-del-skill]').forEach(b => b.addEventListener('click', () => {
      state.skills = state.skills.filter(x => x.id !== b.dataset.delSkill);
      EB.saveState(); renderSkillsTab(panel);
    }));
  }

  function renderInterviewTab(panel) {
    let seconds = 60;
    let timer = null;
    panel.innerHTML = `
      <div class="card mb-4 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 class="card-title">Mock Interview Practice Timer</h2>
          <p class="text-xs text-muted">Practice delivering crisp 60-second answers using the STAR method.</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="font-mono font-bold" style="font-size:1.5rem;color:var(--primary);" id="iv-timer">01:00</span>
          <button class="btn btn-primary btn-sm" id="iv-start">Start Timer</button>
          <button class="btn btn-secondary btn-sm" id="iv-reset">Reset</button>
        </div>
      </div>
      <div class="flex-col gap-3">
        ${EB.INTERVIEW_QUESTIONS.map(q => `
          <details class="card" style="cursor:pointer;">
            <summary style="list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;">
              <div>
                <span class="badge badge-primary mb-1">${EB.escapeHtml(q.category)}</span>
                <div class="font-semibold text-sm">${EB.escapeHtml(q.q)}</div>
              </div>
              <span class="text-xs text-primary font-semibold">Show Tip</span>
            </summary>
            <div class="alert alert-success mt-3">${EB.icon('sparkles', 16)} <span>${EB.escapeHtml(q.tip)}</span></div>
          </details>
        `).join('')}
      </div>
    `;
    const disp = document.getElementById('iv-timer');
    const renderTime = () => { disp.textContent = `00:${String(seconds).padStart(2, '0')}`; };
    document.getElementById('iv-start').addEventListener('click', () => {
      clearInterval(timer);
      timer = setInterval(() => {
        seconds -= 1;
        if (seconds <= 0) { seconds = 0; clearInterval(timer); EB.toast('Time is up! Great practice round.', 'info'); }
        renderTime();
      }, 1000);
    });
    document.getElementById('iv-reset').addEventListener('click', () => { clearInterval(timer); seconds = 60; disp.textContent = '01:00'; });
  }

  function renderJobsTab(panel) {
    const state = EB.getState();
    panel.innerHTML = `
      <div class="grid-2">
        ${EB.JOB_LISTINGS.map(j => `
          <article class="card card-hover">
            <div class="flex justify-between items-start gap-2 mb-2">
              <span class="badge badge-primary">${EB.escapeHtml(j.type)}</span>
              <span class="text-xs font-semibold text-accent">${EB.escapeHtml(j.salary)}</span>
            </div>
            <h3 class="text-sm font-bold">${EB.escapeHtml(j.title)}</h3>
            <p class="text-xs text-muted mt-1 mb-3">${EB.escapeHtml(j.company)} • ${EB.escapeHtml(j.location)}</p>
            <div class="flex flex-wrap gap-1 mb-4">${j.skills.map(s => `<span class="badge badge-neutral">${EB.escapeHtml(s)}</span>`).join('')}</div>
            <button class="btn btn-soft btn-sm" data-track-job="${j.id}">${EB.icon('plus', 14)} Track Application</button>
          </article>
        `).join('')}
      </div>
    `;
    panel.querySelectorAll('[data-track-job]').forEach(b => b.addEventListener('click', () => {
      const job = EB.JOB_LISTINGS.find(x => x.id === b.dataset.trackJob);
      if (job) {
        state.applications.unshift({ id: EB.uid('ap'), org: job.company, role: job.title, stage: 'Saved', deadline: '' });
        EB.saveState();
        EB.toast(`Added ${job.title} to your Application Tracker!`, 'success');
      }
    }));
  }

  function renderTrackerTab(panel) {
    const state = EB.getState();
    const stages = ['Saved', 'Applied', 'Interviewing', 'Offer'];
    panel.innerHTML = `
      <div class="card mb-4">
        <form id="app-add-form" class="flex gap-2 flex-wrap items-center">
          <input class="input" name="org" placeholder="Organization / Company" style="flex:1;min-width:160px;" required />
          <input class="input" name="role" placeholder="Role / Internship Title" style="flex:1;min-width:180px;" required />
          <select class="select" name="stage" style="width:140px;">${stages.map(s => `<option>${s}</option>`).join('')}</select>
          <button class="btn btn-primary btn-sm" type="submit">${EB.icon('plus', 15)} Add</button>
        </form>
      </div>
      <div class="kanban-board">
        ${stages.map(stage => {
          const cards = state.applications.filter(a => a.stage === stage);
          return `
            <div class="kanban-col">
              <div class="flex justify-between items-center mb-1">
                <strong class="text-sm">${stage}</strong>
                <span class="badge badge-neutral">${cards.length}</span>
              </div>
              ${cards.map(a => `
                <div class="kanban-card">
                  <div class="font-semibold text-sm">${EB.escapeHtml(a.role)}</div>
                  <div class="text-xs text-muted mt-1">${EB.escapeHtml(a.org)}</div>
                  ${a.deadline ? `<div class="text-xs text-amber mt-1">Due ${EB.formatDate(a.deadline)}</div>` : ''}
                  <div class="flex justify-between items-center gap-1 mt-3">
                    <select class="select" style="padding:4px 6px;font-size:0.75rem;" data-move-app="${a.id}">
                      ${stages.map(s => `<option ${a.stage === s ? 'selected' : ''}>${s}</option>`).join('')}
                    </select>
                    <button class="icon-btn" style="width:26px;height:26px;" data-del-app="${a.id}">${EB.icon('trash', 12)}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        }).join('')}
      </div>
    `;
    document.getElementById('app-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.applications.unshift({ id: EB.uid('ap'), org: fd.get('org'), role: fd.get('role'), stage: fd.get('stage'), deadline: '' });
      EB.saveState(); renderTrackerTab(panel);
    });
    panel.querySelectorAll('[data-move-app]').forEach(sel => sel.addEventListener('change', () => {
      const a = state.applications.find(x => x.id === sel.dataset.moveApp);
      if (a) { a.stage = sel.value; EB.saveState(); renderTrackerTab(panel); }
    }));
    panel.querySelectorAll('[data-del-app]').forEach(b => b.addEventListener('click', () => {
      state.applications = state.applications.filter(x => x.id !== b.dataset.delApp);
      EB.saveState(); renderTrackerTab(panel);
    }));
  }

  function renderPrepTab(panel) {
    const state = EB.getState();
    const done = state.employmentChecklist.filter(i => i.done).length;
    const pct = Math.round((done / state.employmentChecklist.length) * 100);
    panel.innerHTML = `
      <div class="card" style="max-width:780px;">
        <div class="card-header">
          <h2 class="card-title">Employment Readiness Checklist</h2>
          <span class="badge badge-success">${pct}% Ready</span>
        </div>
        <div class="progress progress-lg mb-4"><div class="progress-bar emerald" style="width:${pct}%;"></div></div>
        <div class="flex-col gap-2">
          ${state.employmentChecklist.map(i => `
            <label class="check-item ${i.done ? 'done' : ''}">
              <input type="checkbox" ${i.done ? 'checked' : ''} data-prep-chk="${i.id}" />
              <span class="text-sm">${EB.escapeHtml(i.text)}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
    panel.querySelectorAll('[data-prep-chk]').forEach(cb => cb.addEventListener('change', () => {
      const item = state.employmentChecklist.find(x => x.id === cb.dataset.prepChk);
      if (item) { item.done = cb.checked; EB.saveState(); renderPrepTab(panel); }
    }));
  }
})(window.EduBridge);
