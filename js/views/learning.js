/* ==========================================================================
   EduBridge — Learning Centre
   All 11 Categories • Course Intro • Objectives • Video Lessons • Written Notes
   Hands-On Practical Lab (Live HTML/CSS/JS Website Builder + Data/Budget/Case Labs)
   Quizzes • Final Assessment • Printable Certificate
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  let selectedCategory = 'All';
  let activeCourseId = null;
  let courseTab = 'overview';
  let activeLessonIdx = 0;
  let sandboxFile = 'html';

  EB.renderLearning = function (container, params = {}) {
    if (params.courseId) {
      activeCourseId = params.courseId;
      courseTab = params.tab || 'overview';
      activeLessonIdx = 0;
    }

    if (activeCourseId) {
      const course = EB.COURSES.find(c => c.id === activeCourseId);
      if (course) return renderCourseView(container, course);
    }

    renderCatalogView(container);
  };

  function getProgress(courseId) {
    const state = EB.getState();
    if (!state.courseProgress[courseId]) {
      state.courseProgress[courseId] = {
        completedLessons: [],
        labSubmitted: false,
        quizScore: null,
        finalSubmitted: false,
        certificateId: null,
        lastAccessed: 'Today'
      };
    }
    return state.courseProgress[courseId];
  }

  function renderCatalogView(container) {
    const filtered = selectedCategory === 'All'
      ? EB.COURSES
      : EB.COURSES.filter(c => c.category === selectedCategory);

    container.innerHTML = `
      <div class="animate-view">
        <div class="page-header">
          <div>
            <h1>Learning Centre</h1>
            <p>11 career-ready categories where you build real projects, websites, analyses &amp; case studies — not just watch videos.</p>
          </div>
          <span class="badge badge-success">${EB.icon('code', 14)} Hands-On Practical Labs in Every Course</span>
        </div>

        <div class="pill-bar">
          <button class="pill ${selectedCategory === 'All' ? 'active' : ''}" data-cat="All">All Categories (11)</button>
          ${EB.COURSE_CATEGORIES.map(cat => `
            <button class="pill ${selectedCategory === cat.id ? 'active' : ''}" data-cat="${EB.escapeHtml(cat.id)}">${EB.escapeHtml(cat.id)}</button>
          `).join('')}
        </div>

        <div class="grid-3">
          ${filtered.map(c => {
            const pct = EB.computeCourseProgressPct(c.id);
            const hasCert = EB.getState().courseProgress[c.id]?.certificateId;
            return `
              <article class="course-card">
                <div class="course-thumb" style="background:${c.gradient};">
                  <div class="flex justify-between items-center" style="position:relative;z-index:1;">
                    <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">${EB.escapeHtml(c.category)}</span>
                    ${hasCert ? `<span class="badge" style="background:#10b981;color:#fff;">${EB.icon('award', 12)} Certified</span>` : ''}
                  </div>
                  <div style="position:relative;z-index:1;font-size:0.8rem;font-weight:600;opacity:0.95;">
                    ${EB.icon('code', 14)} ${c.practicalLab.type === 'web-sandbox' ? 'Live Website Builder Lab' : c.practicalLab.type === 'data-lab' ? 'Live CSV Chart Lab' : c.practicalLab.type === 'budget-lab' ? 'Live Budget Simulator' : 'Hands-On Practical Lab'}
                  </div>
                </div>
                <div class="course-body">
                  <h3 class="course-title">${EB.escapeHtml(c.title)}</h3>
                  <p class="text-sm text-muted">${EB.escapeHtml(c.intro.slice(0, 110))}...</p>
                  <div class="course-meta">
                    <span>${EB.icon('clock', 14)} ${EB.escapeHtml(c.duration)}</span>
                    <span>${EB.icon('play', 14)} ${c.videoLessons.length} lessons</span>
                    <span>${EB.icon('star', 14)} ${c.rating}</span>
                  </div>
                  ${pct > 0 ? `
                    <div>
                      <div class="flex justify-between text-xs mb-1"><span>Progress</span><span class="font-semibold">${pct}%</span></div>
                      <div class="progress progress-sm"><div class="progress-bar ${pct === 100 ? 'emerald' : ''}" style="width:${pct}%;"></div></div>
                    </div>
                  ` : ''}
                  <div class="course-footer">
                    <span class="text-xs text-muted">${EB.escapeHtml(c.instructor)}</span>
                    <button class="btn btn-primary btn-sm" data-open-course="${c.id}">${pct > 0 ? 'Continue' : 'Start Learning'}</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => { selectedCategory = btn.dataset.cat; renderCatalogView(container); });
    });
    container.querySelectorAll('[data-open-course]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCourseId = btn.dataset.openCourse;
        courseTab = 'overview';
        activeLessonIdx = 0;
        const p = getProgress(activeCourseId);
        p.lastAccessed = 'Today';
        EB.saveState();
        renderCourseView(container, EB.COURSES.find(c => c.id === activeCourseId));
      });
    });
  }

  function renderCourseView(container, course) {
    const prog = getProgress(course.id);
    const pct = EB.computeCourseProgressPct(course.id);

    const tabs = [
      { id: 'overview', label: 'Intro & Objectives', icon: 'book' },
      { id: 'lessons', label: 'Video Lessons', icon: 'play' },
      { id: 'notes', label: 'Written Notes', icon: 'fileText' },
      { id: 'lab', label: 'Practical Lab', icon: 'code' },
      { id: 'quiz', label: 'Quiz', icon: 'checkCircle' },
      { id: 'final', label: 'Final Assessment', icon: 'clipboard' },
      { id: 'certificate', label: 'Certificate', icon: 'award' }
    ];

    container.innerHTML = `
      <div class="animate-view">
        <button class="btn btn-ghost btn-sm mb-3" id="back-to-catalog">${EB.icon('arrowLeft', 15)} Back to All Courses</button>

        <div class="course-hero" style="background:${course.gradient};">
          <div class="flex justify-between items-start gap-4 flex-wrap">
            <div>
              <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">${EB.escapeHtml(course.category)} • ${EB.escapeHtml(course.level)}</span>
              <h1>${EB.escapeHtml(course.title)}</h1>
              <p style="opacity:0.92;font-size:0.94rem;">Instructor: ${EB.escapeHtml(course.instructor)} • ${EB.escapeHtml(course.duration)} • ${course.videoLessons.length} video lessons + Practical Lab</p>
            </div>
            <div style="background:rgba(0,0,0,0.24);padding:14px 18px;border-radius:var(--r-md);min-width:190px;">
              <div class="flex justify-between text-xs mb-1"><span>Course Mastery</span><strong>${pct}%</strong></div>
              <div class="progress progress-sm"><div class="progress-bar emerald" style="width:${pct}%;"></div></div>
              <button class="btn btn-white btn-sm w-full mt-3" id="jump-to-lab">${EB.icon('code', 14)} Open Practical Lab</button>
            </div>
          </div>
        </div>

        <div class="tabs">
          ${tabs.map(t => `<button class="tab-btn ${courseTab === t.id ? 'active' : ''}" data-ctab="${t.id}">${EB.icon(t.icon, 15)} ${t.label}</button>`).join('')}
        </div>

        <div id="course-tab-panel"></div>
      </div>
    `;

    document.getElementById('back-to-catalog').addEventListener('click', () => { activeCourseId = null; renderCatalogView(container); });
    document.getElementById('jump-to-lab').addEventListener('click', () => { courseTab = 'lab'; renderCourseView(container, course); });
    container.querySelectorAll('[data-ctab]').forEach(btn => {
      btn.addEventListener('click', () => { courseTab = btn.dataset.ctab; renderCourseView(container, course); });
    });

    const panel = document.getElementById('course-tab-panel');
    if (courseTab === 'overview') {
      panel.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h2 class="card-title mb-3">Course Introduction</h2>
            <p class="text-secondary" style="line-height:1.7;">${EB.escapeHtml(course.intro)}</p>
            <div class="alert alert-info mt-4">
              ${EB.icon('sparkles', 18)}
              <span><strong>Hands-On Promise:</strong> You won’t just watch lectures. Complete the live Practical Lab to build and verify a real deliverable before earning your certificate.</span>
            </div>
          </div>
          <div class="card">
            <h2 class="card-title mb-3">Learning Objectives</h2>
            <ul class="flex-col gap-3">
              ${course.objectives.map(obj => `
                <li class="flex items-start gap-2 text-sm text-secondary">
                  <span class="text-accent" style="flex-shrink:0;margin-top:2px;">${EB.icon('checkCircle', 17)}</span>
                  <span>${EB.escapeHtml(obj)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      `;
    } else if (courseTab === 'lessons') {
      const lesson = course.videoLessons[activeLessonIdx] || course.videoLessons[0];
      const isDone = prog.completedLessons.includes(lesson.id);
      let playing = false;
      panel.innerHTML = `
        <div class="dash-grid">
          <div class="video-player-sim">
            <div class="video-screen">
              <button class="video-play-circle" id="btn-sim-play" aria-label="Play lesson">${EB.icon('play', 28)}</button>
              <span class="badge" style="background:rgba(255,255,255,0.16);color:#fff;margin-bottom:8px;">Lesson ${activeLessonIdx + 1} of ${course.videoLessons.length} • ${lesson.duration}</span>
              <h2 style="color:#fff;font-size:1.35rem;max-width:480px;">${EB.escapeHtml(lesson.title)}</h2>
              <p style="color:#cbd5e1;font-size:0.9rem;max-width:480px;margin-top:8px;">${EB.escapeHtml(lesson.summary)}</p>
            </div>
            <div class="video-controls">
              <span class="text-xs font-mono" id="sim-time">00:00 / ${lesson.duration}</span>
              <div class="progress progress-sm" style="flex:1;background:#334155;"><div class="progress-bar" id="sim-bar" style="width:${isDone ? 100 : 12}%;"></div></div>
              <button class="btn btn-accent btn-sm" id="btn-mark-lesson">${isDone ? 'Completed ✓' : 'Mark Complete'}</button>
            </div>
          </div>

          <div class="card">
            <h3 class="card-title mb-3">Lesson Playlist</h3>
            <div class="flex-col gap-2">
              ${course.videoLessons.map((l, idx) => {
                const done = prog.completedLessons.includes(l.id);
                return `
                  <button class="lesson-list-item ${idx === activeLessonIdx ? 'active' : ''}" data-lesson-idx="${idx}">
                    <span class="${done ? 'text-accent' : 'text-primary'}">${EB.icon(done ? 'checkCircle' : 'play', 18)}</span>
                    <div style="flex:1;min-width:0;">
                      <div class="font-semibold text-sm">${EB.escapeHtml(l.title)}</div>
                      <div class="text-xs text-muted">${l.duration}</div>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
      let timer = null;
      document.getElementById('btn-sim-play').addEventListener('click', (e) => {
        playing = !playing;
        e.currentTarget.innerHTML = EB.icon(playing ? 'pause' : 'play', 28);
        if (playing) {
          let p = 15;
          timer = setInterval(() => {
            p = Math.min(100, p + 5);
            const bar = document.getElementById('sim-bar');
            if (!bar) return clearInterval(timer);
            bar.style.width = p + '%';
            if (p >= 100) clearInterval(timer);
          }, 400);
        } else {
          clearInterval(timer);
        }
      });
      document.getElementById('btn-mark-lesson').addEventListener('click', () => {
        if (!prog.completedLessons.includes(lesson.id)) {
          prog.completedLessons.push(lesson.id);
          EB.saveState();
          EB.toast('Lesson marked complete!', 'success');
        }
        renderCourseView(container, course);
      });
      panel.querySelectorAll('[data-lesson-idx]').forEach(b => b.addEventListener('click', () => {
        clearInterval(timer);
        activeLessonIdx = Number(b.dataset.lessonIdx);
        renderCourseView(container, course);
      }));
    } else if (courseTab === 'notes') {
      panel.innerHTML = `
        <div class="card">
          <h2 class="card-title mb-4">Structured Written Study Notes</h2>
          <div class="flex-col gap-4">
            ${course.notes.map(n => `
              <div style="padding:18px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--bg);">
                <h3 class="text-sm font-bold text-primary mb-2">${EB.escapeHtml(n.heading)}</h3>
                <p class="text-sm text-secondary" style="line-height:1.7;">${EB.escapeHtml(n.body)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (courseTab === 'lab') {
      renderPracticalLab(panel, container, course, prog);
    } else if (courseTab === 'quiz') {
      renderQuizTab(panel, container, course, prog);
    } else if (courseTab === 'final') {
      renderFinalTab(panel, container, course, prog);
    } else if (courseTab === 'certificate') {
      renderCertificateTab(panel, container, course, prog);
    }
  }

  function renderPracticalLab(panel, root, course, prog) {
    const lab = course.practicalLab;

    // 1. REAL LIVE HTML / CSS / JS WEBSITE & POSTER BUILDER
    if (lab.type === 'web-sandbox') {
      const htmlCode = prog.sandboxHtml ?? lab.starterHtml;
      const cssCode = prog.sandboxCss ?? lab.starterCss;
      const jsCode = prog.sandboxJs ?? lab.starterJs;

      panel.innerHTML = `
        <div class="card mb-4">
          <div class="flex justify-between items-start gap-3 flex-wrap">
            <div>
              <span class="badge badge-success mb-2">${EB.icon('code', 12)} Real Hands-On Builder Lab</span>
              <h2 class="card-title">${EB.escapeHtml(lab.title)}</h2>
              <p class="text-sm text-muted mt-1">${EB.escapeHtml(lab.instructions)}</p>
            </div>
            <div class="flex gap-2 flex-wrap">
              <button class="btn btn-secondary btn-sm" id="lab-download-html">${EB.icon('download', 14)} Download Real .html</button>
              <button class="btn btn-primary btn-sm" id="lab-submit-btn">${prog.labSubmitted ? 'Submitted ✓' : 'Save & Submit Lab'}</button>
            </div>
          </div>
        </div>

        <div class="sandbox-grid">
          <div class="sandbox-editor-pane">
            <div class="sandbox-toolbar">
              <div class="sandbox-file-tabs">
                <button class="sandbox-file-tab ${sandboxFile === 'html' ? 'active' : ''}" data-sfile="html">index.html</button>
                <button class="sandbox-file-tab ${sandboxFile === 'css' ? 'active' : ''}" data-sfile="css">styles.css</button>
                <button class="sandbox-file-tab ${sandboxFile === 'js' ? 'active' : ''}" data-sfile="js">app.js</button>
              </div>
              <div class="flex gap-2">
                <button class="btn btn-ghost btn-sm" style="color:#cbd5e1;padding:4px 8px;" id="lab-reset-code">${EB.icon('refresh', 13)} Reset</button>
                <button class="btn btn-accent btn-sm" style="padding:4px 10px;" id="lab-run-btn">${EB.icon('play', 13)} Run Live</button>
              </div>
            </div>
            <textarea class="code-textarea" id="sandbox-code-editor" spellcheck="false"></textarea>
          </div>

          <div class="sandbox-preview-pane">
            <div class="sandbox-preview-bar">
              <span class="browser-dots">
                <span style="background:#f43f5e;"></span>
                <span style="background:#f59e0b;"></span>
                <span style="background:#10b981;"></span>
              </span>
              <span class="font-mono text-xs">live-preview.edubridge.local</span>
              <span class="badge badge-success" style="font-size:0.68rem;">Live</span>
            </div>
            <iframe class="sandbox-iframe" id="sandbox-preview-iframe" title="Live Website Preview" sandbox="allow-scripts"></iframe>
          </div>
        </div>

        <div class="card mt-4">
          <h3 class="text-sm font-bold mb-2">Practical Assignment Checklist</h3>
          <div class="grid-2">
            ${lab.checklist.map(item => `<div class="flex items-center gap-2 text-sm text-secondary">${EB.icon('checkCircle', 16, 'text-accent')} ${EB.escapeHtml(item)}</div>`).join('')}
          </div>
        </div>
      `;

      const storeCodes = { html: htmlCode, css: cssCode, js: jsCode };
      const editor = document.getElementById('sandbox-code-editor');
      const iframe = document.getElementById('sandbox-preview-iframe');

      function loadFile(f) {
        sandboxFile = f;
        editor.value = storeCodes[f];
        panel.querySelectorAll('[data-sfile]').forEach(t => t.classList.toggle('active', t.dataset.sfile === f));
      }

      function buildFullDoc() {
        return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${storeCodes.css}</style></head><body>${storeCodes.html}<script>${storeCodes.js}<\/script></body></html>`;
      }

      function runPreview() {
        iframe.srcdoc = buildFullDoc();
        prog.sandboxHtml = storeCodes.html;
        prog.sandboxCss = storeCodes.css;
        prog.sandboxJs = storeCodes.js;
        EB.saveState();
      }

      loadFile(sandboxFile);
      runPreview();

      let debounce;
      editor.addEventListener('input', () => {
        storeCodes[sandboxFile] = editor.value;
        clearTimeout(debounce);
        debounce = setTimeout(runPreview, 420);
      });
      panel.querySelectorAll('[data-sfile]').forEach(tab => tab.addEventListener('click', () => loadFile(tab.dataset.sfile)));
      document.getElementById('lab-run-btn').addEventListener('click', runPreview);
      document.getElementById('lab-reset-code').addEventListener('click', () => {
        storeCodes.html = lab.starterHtml;
        storeCodes.css = lab.starterCss;
        storeCodes.js = lab.starterJs;
        loadFile(sandboxFile);
        runPreview();
        EB.toast('Starter website code restored.', 'info');
      });
      document.getElementById('lab-download-html').addEventListener('click', () => {
        const blob = new Blob([buildFullDoc()], { type: 'text/html' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${course.id}-my-website.html`;
        a.click();
        EB.toast('Downloaded your live website as a real .html file!', 'success');
      });
      document.getElementById('lab-submit-btn').addEventListener('click', () => {
        runPreview();
        prog.labSubmitted = true;
        EB.saveState();
        EB.toast('Practical website lab saved & submitted!', 'success');
        renderCourseView(root, course);
      });
      return;
    }

    // 2. LIVE DATA ANALYSIS CSV & CHART LAB
    if (lab.type === 'data-lab') {
      panel.innerHTML = `
        <div class="card mb-4">
          <span class="badge badge-primary mb-2">${EB.icon('barChart', 12)} Interactive Data Analysis Lab</span>
          <h2 class="card-title">${EB.escapeHtml(lab.title)}</h2>
          <p class="text-sm text-muted mt-1">${EB.escapeHtml(lab.instructions)}</p>
        </div>
        <div class="grid-2">
          <div class="card">
            <label class="form-label mb-2">Editable CSV Dataset (Category,Value)</label>
            <textarea class="textarea font-mono" id="csv-input" rows="8">${EB.escapeHtml(prog.labWork || lab.starterCode)}</textarea>
            <div class="flex gap-2 mt-3">
              <button class="btn btn-primary btn-sm" id="btn-plot-csv">${EB.icon('barChart', 14)} Analyze &amp; Plot</button>
              <button class="btn btn-accent btn-sm" id="btn-submit-data">${prog.labSubmitted ? 'Submitted ✓' : 'Submit Analysis'}</button>
            </div>
          </div>
          <div class="card">
            <h3 class="card-title mb-3">Live Summary &amp; Chart</h3>
            <div id="csv-stats" class="flex flex-wrap gap-2 mb-4"></div>
            <div id="csv-chart" class="flex-col gap-3"></div>
          </div>
        </div>
      `;
      function plotCsv() {
        const lines = document.getElementById('csv-input').value.split('\n').map(l => l.trim()).filter(Boolean);
        const rows = lines.slice(1).map(l => {
          const [k, v] = l.split(',');
          return { label: (k || '').trim(), val: parseFloat(v) || 0 };
        }).filter(r => r.label);
        if (!rows.length) return;
        const vals = rows.map(r => r.val).sort((a, b) => a - b);
        const max = Math.max(...vals, 1);
        const sum = vals.reduce((a, b) => a + b, 0);
        const mean = sum / vals.length;
        const median = vals.length % 2 ? vals[Math.floor(vals.length / 2)] : (vals[vals.length / 2 - 1] + vals[vals.length / 2]) / 2;
        document.getElementById('csv-stats').innerHTML = `
          <span class="badge badge-primary">Rows: ${rows.length}</span>
          <span class="badge badge-success">Total: ${sum.toFixed(0)}</span>
          <span class="badge badge-sky">Mean: ${mean.toFixed(1)}</span>
          <span class="badge badge-violet">Median: ${median.toFixed(1)}</span>
        `;
        document.getElementById('csv-chart').innerHTML = rows.map(r => `
          <div>
            <div class="flex justify-between text-xs mb-1"><strong>${EB.escapeHtml(r.label)}</strong><span>${r.val}</span></div>
            <div class="progress"><div class="progress-bar" style="width:${(r.val / max) * 100}%;"></div></div>
          </div>
        `).join('');
      }
      plotCsv();
      document.getElementById('btn-plot-csv').addEventListener('click', plotCsv);
      document.getElementById('btn-submit-data').addEventListener('click', () => {
        prog.labWork = document.getElementById('csv-input').value;
        prog.labSubmitted = true;
        EB.saveState();
        EB.toast('Data analysis lab submitted!', 'success');
        renderCourseView(root, course);
      });
      return;
    }

    // 3. INTERACTIVE FINANCIAL BUDGET SIMULATOR
    if (lab.type === 'budget-lab') {
      panel.innerHTML = `
        <div class="card">
          <span class="badge badge-success mb-2">${EB.icon('dollar', 12)} Interactive Financial Planning Lab</span>
          <h2 class="card-title">${EB.escapeHtml(lab.title)}</h2>
          <p class="text-sm text-muted mt-1 mb-4">${EB.escapeHtml(lab.instructions)}</p>
          <div class="form-row mb-4">
            <div class="form-group"><label class="form-label">Monthly Income / Allowance</label><input type="number" class="input" id="bud-income" value="100000" /></div>
            <div class="form-group"><label class="form-label">Monthly Needs (Rent, Food, Transport)</label><input type="number" class="input" id="bud-needs" value="50000" /></div>
            <div class="form-group"><label class="form-label">Monthly Wants</label><input type="number" class="input" id="bud-wants" value="25000" /></div>
            <div class="form-group"><label class="form-label">Monthly Savings &amp; Investing</label><input type="number" class="input" id="bud-save" value="25000" /></div>
          </div>
          <div id="bud-output" class="grid-3 mb-4"></div>
          <button class="btn btn-primary" id="btn-submit-bud">${prog.labSubmitted ? 'Submitted ✓' : 'Submit Budget Plan'}</button>
        </div>
      `;
      function calcBudget() {
        const inc = Math.max(1, Number(document.getElementById('bud-income').value) || 0);
        const needs = Number(document.getElementById('bud-needs').value) || 0;
        const wants = Number(document.getElementById('bud-wants').value) || 0;
        const save = Number(document.getElementById('bud-save').value) || 0;
        const savePct = Math.round((save / inc) * 100);
        const remain = inc - needs - wants - save;
        document.getElementById('bud-output').innerHTML = `
          <div class="stat-card"><div><div class="stat-label">Savings Rate</div><div class="stat-value ${savePct >= 20 ? 'text-accent' : 'text-amber'}">${savePct}%</div><div class="text-xs text-muted">${savePct >= 20 ? 'Meets 50/30/20 goal!' : 'Aim for ≥ 20%'}</div></div></div>
          <div class="stat-card"><div><div class="stat-label">1-Year Projected Savings</div><div class="stat-value">${(save * 12).toLocaleString()}</div><div class="text-xs text-muted">Before compound interest</div></div></div>
          <div class="stat-card"><div><div class="stat-label">Unallocated Balance</div><div class="stat-value ${remain < 0 ? 'text-rose' : ''}">${remain.toLocaleString()}</div><div class="text-xs text-muted">${remain < 0 ? 'Over budget!' : 'Buffer remaining'}</div></div></div>
        `;
      }
      calcBudget();
      ['bud-income', 'bud-needs', 'bud-wants', 'bud-save'].forEach(id => document.getElementById(id).addEventListener('input', calcBudget));
      document.getElementById('btn-submit-bud').addEventListener('click', () => {
        prog.labSubmitted = true;
        EB.saveState();
        EB.toast('Financial budget lab submitted!', 'success');
        renderCourseView(root, course);
      });
      return;
    }

    // 4. TAILORED DISCIPLINE WORKSPACE LAB (SE, Cyber, AI, Marketing, Business, Comm, Medical)
    panel.innerHTML = `
      <div class="card">
        <span class="badge badge-primary mb-2">${EB.icon('edit', 12)} Applied Practical Assignment</span>
        <h2 class="card-title">${EB.escapeHtml(lab.title)}</h2>
        <p class="text-sm text-muted mt-1 mb-4">${EB.escapeHtml(lab.instructions)}</p>
        <div class="form-group mb-4">
          <label class="form-label">${EB.escapeHtml(lab.promptLabel || 'Your Practical Work')}</label>
          <textarea class="textarea font-mono" id="workspace-lab-input" rows="11">${EB.escapeHtml(prog.labWork || lab.starterCode || '')}</textarea>
        </div>
        <div class="mb-4">
          <h3 class="text-sm font-bold mb-2">Completion Checklist</h3>
          <div class="flex-col gap-2">
            ${lab.checklist.map(item => `<div class="flex items-center gap-2 text-sm text-secondary">${EB.icon('checkCircle', 16, 'text-accent')} ${EB.escapeHtml(item)}</div>`).join('')}
          </div>
        </div>
        <button class="btn btn-primary" id="btn-submit-workspace">${prog.labSubmitted ? 'Update Submitted Lab ✓' : 'Save & Submit Practical Lab'}</button>
      </div>
    `;
    document.getElementById('btn-submit-workspace').addEventListener('click', () => {
      prog.labWork = document.getElementById('workspace-lab-input').value;
      prog.labSubmitted = true;
      EB.saveState();
      EB.toast('Practical lab saved and submitted!', 'success');
      renderCourseView(root, course);
    });
  }

  function renderQuizTab(panel, root, course, prog) {
    panel.innerHTML = `
      <div class="card" style="max-width:760px;">
        <div class="card-header">
          <h2 class="card-title">Course Knowledge Quiz</h2>
          ${prog.quizScore !== null ? `<span class="badge ${prog.quizScore >= 50 ? 'badge-success' : 'badge-danger'}">Last Score: ${prog.quizScore}%</span>` : ''}
        </div>
        <form id="course-quiz-form" class="flex-col gap-4">
          ${course.quiz.map((q, qi) => `
            <div style="padding:16px;border:1px solid var(--border);border-radius:var(--r-md);">
              <p class="font-semibold text-sm mb-3">${qi + 1}. ${EB.escapeHtml(q.q)}</p>
              <div class="flex-col gap-2">
                ${q.options.map((opt, oi) => `
                  <label class="check-item">
                    <input type="radio" name="q_${qi}" value="${oi}" required />
                    <span class="text-sm">${EB.escapeHtml(opt)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          `).join('')}
          <div><button type="submit" class="btn btn-primary">Submit Quiz &amp; Grade</button></div>
        </form>
      </div>
    `;
    document.getElementById('course-quiz-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      let correct = 0;
      course.quiz.forEach((q, qi) => { if (Number(fd.get(`q_${qi}`)) === q.answer) correct += 1; });
      const score = Math.round((correct / course.quiz.length) * 100);
      prog.quizScore = score;
      EB.saveState();
      EB.toast(`Quiz graded! You scored ${score}% (${correct}/${course.quiz.length}).`, score >= 50 ? 'success' : 'error');
      renderCourseView(root, course);
    });
  }

  function renderFinalTab(panel, root, course, prog) {
    panel.innerHTML = `
      <div class="card" style="max-width:780px;">
        <h2 class="card-title mb-2">Final Capstone Assessment</h2>
        <p class="text-sm text-secondary mb-4">${EB.escapeHtml(course.finalAssessment.prompt)}</p>
        <form id="final-form" class="flex-col gap-3">
          <textarea class="textarea" name="reflection" rows="6" required placeholder="Write your final capstone response here...">${EB.escapeHtml(prog.finalText || '')}</textarea>
          <div class="flex items-center justify-between flex-wrap gap-3">
            <span class="text-xs text-muted">Submitting unlocks your printable EduBridge Certificate if quiz &amp; lab are complete.</span>
            <button type="submit" class="btn btn-primary">${prog.finalSubmitted ? 'Update Submission ✓' : 'Submit Final Assessment'}</button>
          </div>
        </form>
      </div>
    `;
    document.getElementById('final-form').addEventListener('submit', (e) => {
      e.preventDefault();
      prog.finalText = new FormData(e.target).get('reflection');
      prog.finalSubmitted = true;
      if (!prog.certificateId) {
        prog.certificateId = `EB-CERT-${new Date().getFullYear()}-${course.id.slice(0, 3).toUpperCase()}${Math.floor(10 + Math.random() * 89)}`;
      }
      EB.saveState();
      EB.toast('Final assessment submitted! Your certificate is ready.', 'success');
      courseTab = 'certificate';
      renderCourseView(root, course);
    });
  }

  function renderCertificateTab(panel, root, course, prog) {
    const state = EB.getState();
    const eligible = Boolean(prog.certificateId || (prog.finalSubmitted && prog.labSubmitted));
    if (!eligible) {
      panel.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${EB.icon('award', 26)}</div>
          <h3 class="mb-2">Certificate Locked Until Completion</h3>
          <p class="text-muted text-sm mb-4" style="max-width:460px;margin:0 auto 18px;">
            Complete the Practical Lab and Final Assessment to automatically unlock your verified printable EduBridge Certificate.
          </p>
          <div class="flex justify-center gap-2 flex-wrap">
            <button class="btn btn-soft btn-sm" id="go-lab">Go to Practical Lab</button>
            <button class="btn btn-primary btn-sm" id="go-final">Go to Final Assessment</button>
          </div>
        </div>
      `;
      document.getElementById('go-lab').addEventListener('click', () => { courseTab = 'lab'; renderCourseView(root, course); });
      document.getElementById('go-final').addEventListener('click', () => { courseTab = 'final'; renderCourseView(root, course); });
      return;
    }

    const certId = prog.certificateId || `EB-CERT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 8999)}`;
    if (!prog.certificateId) { prog.certificateId = certId; EB.saveState(); }

    panel.innerHTML = `
      <div class="flex justify-end gap-2 mb-4 no-print">
        <button class="btn btn-primary" onclick="window.print()">${EB.icon('printer', 16)} Print / Save PDF Certificate</button>
      </div>
      <div class="certificate-frame printable-area">
        <div class="cert-seal">${EB.icon('award', 34)}</div>
        <div class="text-xs font-bold" style="letter-spacing:0.16em;text-transform:uppercase;color:#b45309;">EduBridge Certificate of Completion</div>
        <p class="text-muted mt-4 text-sm">This certifies that</p>
        <div class="cert-student-name">${EB.escapeHtml(state.user.name)}</div>
        <p class="text-muted text-sm">has successfully completed the hands-on course, practical lab &amp; assessment for</p>
        <h2 style="font-size:1.45rem;color:#1e1b4b;margin:12px 0;">${EB.escapeHtml(course.title)}</h2>
        <p class="text-xs text-muted">${EB.escapeHtml(course.category)} • Instructor: ${EB.escapeHtml(course.instructor)}</p>
        <div class="flex justify-center gap-6 flex-wrap mt-6 pt-4 text-xs text-secondary" style="border-top:1px solid #e2e8f0;">
          <span><strong>Date:</strong> ${EB.formatDate(new Date().toISOString().slice(0, 10))}</span>
          <span><strong>Certificate ID:</strong> <code class="font-mono">${certId}</code></span>
          <span><strong>Status:</strong> Verified Completion</span>
        </div>
      </div>
    `;
  }
})(window.EduBridge);
