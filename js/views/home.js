/* ==========================================================================
   EduBridge — Homepage View
   Exact section order:
   1. Navbar (logo, links, login)
   2. Hero (headline + live search bar for courses & opportunities)
   3. Main Platform Divisions
   4. Popular Courses
   5. Latest Scholarships & Internships
   6. Why Students Should Use EduBridge
   7. Student Testimonials (genuine feedback only — honest state when empty)
   8. Call to Action to Register
   9. Footer (contact, policies, social links)
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  EB.renderHome = function (container) {
    const state = EB.getState();
    const popularCourses = EB.COURSES.filter(c => c.popular).slice(0, 6);
    const activeVerifiedOpps = state.opportunities
      .filter(o => o.verificationStatus === 'Verified' && !EB.isExpired(o.deadline))
      .slice(0, 6);

    const divisions = [
      { id: 'academic', title: 'Academic Centre', desc: 'Student profile, multi-scale GPA & CGPA calculator, planners, lecture resources, study timetable, notes library & tracker.', icon: 'graduation', bg: 'linear-gradient(135deg,#4f46e5,#6366f1)' },
      { id: 'learning', title: 'Learning Centre', desc: '11 skill categories with video lessons, written notes, live hands-on practical labs (build real websites!), quizzes & certificates.', icon: 'book', bg: 'linear-gradient(135deg,#0d9488,#06b6d4)' },
      { id: 'opportunities', title: 'Opportunity Centre', desc: 'Admin-verified scholarships, SIWES placements, industrial internships, graduate trainee programmes, hackathons & tech trainings.', icon: 'compass', bg: 'linear-gradient(135deg,#d97706,#ea580c)' },
      { id: 'career', title: 'Career Centre', desc: 'CV builder with live preview, student portfolio, career roadmaps, skill tracker, interview prep, jobs & application tracker.', icon: 'briefcase', bg: 'linear-gradient(135deg,#7c3aed,#db2777)' },
      { id: 'community', title: 'Student Community', desc: 'Ask academic questions, share resources, debug programming problems, create study groups, share projects & follow discussions.', icon: 'users', bg: 'linear-gradient(135deg,#0284c7,#4f46e5)' }
    ];

    const reasons = [
      { icon: 'calculator', title: 'Your University’s Grading Scale', desc: 'Configure 5.0 (NUC), 4.0 (US/International), 4.0 (Polytechnic), 7.0 (Commonwealth), or define a custom institutional scale.' },
      { icon: 'code', title: 'Build Real Projects — Not Just Watch', desc: 'Every course pairs video lessons with interactive practical labs. Web Development students actually build and preview a real website live.' },
      { icon: 'shieldCheck', title: 'Verified & Auto-Updated Opportunities', desc: 'Administrators verify every listing before publishing, and expired scholarships or internships automatically flip to Closed.' },
      { icon: 'briefcase', title: 'Academic-to-Career Continuity', desc: 'Move smoothly from lecture notes and practical skills to a polished CV, portfolio, interview prep, and tracked applications.' },
      { icon: 'award', title: 'Assessments & Certificates', desc: 'Complete lessons, practical assignments, quizzes, and final assessments to earn printable EduBridge certificates.' },
      { icon: 'users', title: 'Peer-Driven Student Support', desc: 'Learn faster with collaborative study groups, code troubleshooting threads, and curated student-shared resources.' }
    ];

    container.innerHTML = `
      <!-- 1. NAVIGATION BAR -->
      <header class="navbar" id="home-navbar">
        <div class="container navbar-inner">
          <a href="#home" class="brand" data-scroll="top">
            <span class="brand-mark">${EB.icon('bridge', 22)}</span>
            <span>Edu<span class="text-primary">Bridge</span></span>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            <button class="nav-link" data-scroll="divisions">Divisions</button>
            <button class="nav-link" data-scroll="courses">Courses</button>
            <button class="nav-link" data-scroll="opportunities">Opportunities</button>
            <button class="nav-link" data-scroll="why">Why EduBridge</button>
            <button class="nav-link" data-scroll="testimonials">Testimonials</button>
            <button class="nav-link" data-nav="community">Community</button>
          </nav>

          <div class="nav-actions">
            ${state.isAuthenticated
              ? `<button class="btn btn-primary" data-nav="dashboard">${EB.icon('home', 16)} Dashboard</button>`
              : `<button class="btn btn-ghost btn-hide-mobile" data-auth="login">Log In</button>
                 <button class="btn btn-primary" data-auth="register">Get Started</button>`
            }
            <button class="nav-hamburger" id="mobile-nav-toggle" aria-label="Toggle menu">
              ${EB.icon('menu', 20)}
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="home-mobile-drawer">
        <button class="nav-link" data-scroll="divisions">Platform Divisions</button>
        <button class="nav-link" data-scroll="courses">Popular Courses</button>
        <button class="nav-link" data-scroll="opportunities">Scholarships &amp; Internships</button>
        <button class="nav-link" data-scroll="why">Why EduBridge</button>
        <button class="nav-link" data-scroll="testimonials">Testimonials</button>
        <button class="nav-link" data-nav="community">Student Community</button>
        <div class="flex gap-2 mt-3">
          <button class="btn btn-secondary w-full" data-auth="login">Log In</button>
          <button class="btn btn-primary w-full" data-auth="register">Register</button>
        </div>
      </div>

      <!-- 2. HERO SECTION WITH HEADLINE & UNIFIED SEARCH BAR -->
      <section class="hero" id="top">
        <div class="hero-grid-bg"></div>
        <div class="hero-orb hero-orb-1"></div>
        <div class="hero-orb hero-orb-2"></div>
        <div class="container hero-content">
          <div class="hero-badge">
            <span class="hero-badge-dot"></span>
            All-in-One Academic, Learning &amp; Career Ecosystem
          </div>
          <h1>Bridge Your <span class="gradient-text">Academics</span>, Real-World Skills &amp; Global Opportunities.</h1>
          <p class="hero-subtitle">
            Manage your GPA using your university’s exact grading system, learn hands-on across 11 disciplines by building real projects, and unlock verified scholarships, SIWES placements, and internships.
          </p>

          <div class="hero-search-wrap">
            <form class="hero-search" id="hero-search-form" autocomplete="off">
              <span class="hero-search-icon">${EB.icon('search', 20)}</span>
              <input id="hero-search-input" type="text" placeholder="Search courses (Web Dev, AI, Medical...) or scholarships &amp; SIWES..." />
              <select id="hero-search-type" aria-label="Search scope">
                <option value="all">All</option>
                <option value="courses">Courses</option>
                <option value="opportunities">Opportunities</option>
              </select>
              <button type="submit" class="btn btn-primary">Search</button>
            </form>
            <div class="hero-search-results hidden" id="hero-search-results"></div>
          </div>

          <div class="hero-quick-tags">
            <button class="hero-tag" data-quick-search="Web Development">Web Development</button>
            <button class="hero-tag" data-quick-search="SIWES">SIWES Placements</button>
            <button class="hero-tag" data-quick-search="Scholarship">Scholarships</button>
            <button class="hero-tag" data-quick-search="Data Analysis">Data Analysis</button>
            <button class="hero-tag" data-quick-search="Medical">Medical Courses</button>
          </div>

          <div class="hero-metrics">
            <div class="hero-metric">
              <strong data-count="5">5</strong>
              <span>Platform Divisions</span>
            </div>
            <div class="hero-metric">
              <strong data-count="11">11</strong>
              <span>Learning Categories</span>
            </div>
            <div class="hero-metric">
              <strong data-count="4" data-suffix="+">4+</strong>
              <span>Grading Scales + Custom</span>
            </div>
            <div class="hero-metric">
              <strong data-count="100" data-suffix="%">100%</strong>
              <span>Hands-On Practical Labs</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. MAIN PLATFORM DIVISIONS -->
      <section class="section" id="divisions">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-eyebrow">${EB.icon('layers', 14)} Platform Architecture</span>
            <h2>Five Connected Centres Built for Student Success</h2>
            <p>Everything you need from matriculation to graduation — connected inside one calm, fast student dashboard.</p>
          </div>

          <div class="grid-5">
            ${divisions.map((d, i) => `
              <button class="division-card reveal reveal-delay-${Math.min(i, 4)}" data-nav="${d.id}">
                <div class="division-icon" style="background:${d.bg};">${EB.icon(d.icon, 24)}</div>
                <h3>${d.title}</h3>
                <p>${d.desc}</p>
                <span class="division-link">Open Centre ${EB.icon('arrowRight', 15)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 4. POPULAR COURSES -->
      <section class="section section-alt" id="courses">
        <div class="container">
          <div class="section-header-row reveal">
            <div class="section-header">
              <span class="section-eyebrow">${EB.icon('book', 14)} Learning Centre</span>
              <h2>Popular Hands-On Courses</h2>
              <p>Every course includes intro, objectives, video lessons, written notes, real practical assignments, quizzes, final assessment &amp; certification.</p>
            </div>
            <button class="btn btn-secondary" data-nav="learning">Explore All 11 Categories ${EB.icon('arrowRight', 16)}</button>
          </div>

          <div class="grid-3">
            ${popularCourses.map((c, i) => `
              <article class="course-card reveal reveal-delay-${i % 3}">
                <div class="course-thumb" style="background:${c.gradient};">
                  <div class="flex items-center justify-between" style="position:relative;z-index:1;">
                    <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">${EB.escapeHtml(c.category)}</span>
                    <span class="badge" style="background:rgba(0,0,0,0.22);color:#fff;">${EB.icon('star', 12)} ${c.rating}</span>
                  </div>
                  <div style="position:relative;z-index:1;font-size:0.8rem;opacity:0.92;font-weight:600;">
                    ${EB.icon('award', 14)} Certificate + Practical Lab
                  </div>
                </div>
                <div class="course-body">
                  <h3 class="course-title">${EB.escapeHtml(c.title)}</h3>
                  <p class="text-sm text-muted">${EB.escapeHtml(c.intro.slice(0, 112))}...</p>
                  <div class="course-meta">
                    <span>${EB.icon('clock', 14)} ${EB.escapeHtml(c.duration)}</span>
                    <span>${EB.icon('users', 14)} ${c.enrolled.toLocaleString()} learners</span>
                  </div>
                  <div class="course-footer">
                    <span class="text-xs font-semibold text-secondary">${EB.escapeHtml(c.level)}</span>
                    <button class="btn btn-soft btn-sm" data-open-course="${c.id}">Start Course ${EB.icon('arrowRight', 14)}</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 5. LATEST SCHOLARSHIPS AND INTERNSHIPS -->
      <section class="section" id="opportunities">
        <div class="container">
          <div class="section-header-row reveal">
            <div class="section-header">
              <span class="section-eyebrow">${EB.icon('shieldCheck', 14)} Opportunity Centre</span>
              <h2>Latest Verified Scholarships &amp; Internships</h2>
              <p>Admin-verified before publishing. Expired opportunities are automatically marked as Closed so you never waste an application.</p>
            </div>
            <button class="btn btn-secondary" data-nav="opportunities">View All Opportunities ${EB.icon('arrowRight', 16)}</button>
          </div>

          <div class="grid-3">
            ${activeVerifiedOpps.map((o, i) => {
              const days = EB.daysUntil(o.deadline);
              return `
                <article class="opp-card reveal reveal-delay-${i % 3}">
                  <div class="flex items-center justify-between gap-2 flex-wrap">
                    <span class="badge badge-primary">${EB.escapeHtml(o.category)}</span>
                    <span class="badge badge-success">${EB.icon('shieldCheck', 12)} Verified</span>
                  </div>
                  <div>
                    <p class="text-xs font-semibold text-muted">${EB.escapeHtml(o.org)}</p>
                    <h3 style="font-size:1.05rem;font-weight:700;margin-top:4px;">${EB.escapeHtml(o.title)}</h3>
                  </div>
                  <p class="text-sm text-muted" style="flex:1;">${EB.escapeHtml(o.description)}</p>
                  <div class="flex flex-wrap gap-3 text-xs text-muted">
                    <span class="flex items-center gap-1">${EB.icon('mapPin', 13)} ${EB.escapeHtml(o.location)}</span>
                    <span class="flex items-center gap-1 ${days <= 14 ? 'text-amber font-semibold' : ''}">${EB.icon('calendar', 13)} Due ${EB.formatDate(o.deadline)}</span>
                  </div>
                  <div class="flex items-center justify-between pt-2" style="border-top:1px solid var(--border);padding-top:12px;">
                    <span class="text-xs font-semibold ${days <= 14 ? 'text-amber' : 'text-accent'}">${days} days remaining</span>
                    <button class="btn btn-soft btn-sm" data-open-opp="${o.id}">Details &amp; Apply</button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 6. WHY STUDENTS SHOULD USE EDUBRIDGE -->
      <section class="section section-alt" id="why">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-eyebrow">${EB.icon('sparkles', 14)} Why EduBridge</span>
            <h2>Designed Around How Students Actually Learn &amp; Grow</h2>
            <p>No rigid one-size-fits-all GPA rules, no passive video watching, and no unverified opportunity links.</p>
          </div>
          <div class="grid-3">
            ${reasons.map((r, i) => `
              <div class="why-card reveal reveal-delay-${i % 3}">
                <div class="why-icon">${EB.icon(r.icon, 22)}</div>
                <h3 style="font-size:1.08rem;font-weight:700;margin-bottom:8px;">${r.title}</h3>
                <p class="text-sm text-muted">${r.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 7. STUDENT TESTIMONIALS (Genuine Only) -->
      <section class="section" id="testimonials">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-eyebrow">${EB.icon('message', 14)} Student Voices</span>
            <h2>Student Testimonials</h2>
            <p>We only publish real, unedited experiences shared directly by genuine EduBridge students.</p>
          </div>

          ${state.testimonials.length === 0 ? `
            <div class="testimonial-empty-box reveal">
              <div class="testimonial-empty-icon">${EB.icon('message', 28)}</div>
              <h3 style="font-size:1.25rem;font-weight:700;margin-bottom:10px;">Verified Student Stories Coming Soon</h3>
              <p class="text-muted" style="max-width:560px;margin:0 auto 22px;">
                Rather than displaying fabricated quotes, EduBridge keeps this section reserved for genuine student testimonials as cohorts complete courses, SIWES placements, and scholarship applications.
              </p>
              <button class="btn btn-primary" id="btn-submit-testimonial">${EB.icon('edit', 16)} Share Your Genuine Experience</button>
            </div>
          ` : `
            <div class="grid-3">
              ${state.testimonials.map(t => `
                <article class="card">
                  <div class="flex items-center gap-1 text-amber mb-3">${'★'.repeat(t.rating)}</div>
                  <p class="text-secondary" style="font-style:italic;margin-bottom:16px;">“${EB.escapeHtml(t.quote)}”</p>
                  <div class="flex items-center gap-3">
                    <div class="avatar avatar-sm">${EB.initials(t.name)}</div>
                    <div>
                      <div class="font-semibold text-sm">${EB.escapeHtml(t.name)}</div>
                      <div class="text-xs text-muted">${EB.escapeHtml(t.school)}</div>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
            <div class="text-center mt-6">
              <button class="btn btn-secondary" id="btn-submit-testimonial">${EB.icon('plus', 15)} Add Your Genuine Testimonial</button>
            </div>
          `}
        </div>
      </section>

      <!-- 8. CALL TO ACTION TO REGISTER -->
      <section class="section" style="padding-top:20px;">
        <div class="container">
          <div class="cta-banner reveal">
            <h2>Ready to Elevate Your Academic &amp; Career Journey?</h2>
            <p>Create your free EduBridge student account to configure your university grading system, build real projects in hands-on labs, and track verified scholarships.</p>
            <div class="flex justify-center gap-3 flex-wrap" style="position:relative;">
              <button class="btn btn-white btn-lg" data-auth="register">Create Free Account ${EB.icon('arrowRight', 18)}</button>
              <button class="btn btn-outline-white btn-lg" data-nav="dashboard">Explore Student Dashboard</button>
            </div>
          </div>
        </div>
      </section>

      <!-- 9. FOOTER WITH CONTACT, POLICIES & SOCIAL LINKS -->
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand brand-light mb-3">
                <span class="brand-mark">${EB.icon('bridge', 22)}</span>
                <span>EduBridge</span>
              </div>
              <p class="text-sm" style="color:#94a3b8;max-width:300px;">
                Connecting university academics, practical hands-on learning, verified scholarships &amp; internships, career preparation, and peer community.
              </p>
              <div class="footer-socials">
                <a href="https://linkedin.com" target="_blank" rel="noopener" class="social-btn" aria-label="LinkedIn">${EB.icon('linkedin', 17)}</a>
                <a href="https://twitter.com" target="_blank" rel="noopener" class="social-btn" aria-label="Twitter / X">${EB.icon('twitter', 17)}</a>
                <a href="https://instagram.com" target="_blank" rel="noopener" class="social-btn" aria-label="Instagram">${EB.icon('instagram', 17)}</a>
                <a href="https://youtube.com" target="_blank" rel="noopener" class="social-btn" aria-label="YouTube">${EB.icon('youtube', 17)}</a>
              </div>
            </div>

            <div>
              <h4>Platform</h4>
              <ul>
                <li><button data-nav="academic">Academic Centre</button></li>
                <li><button data-nav="learning">Learning Centre</button></li>
                <li><button data-nav="opportunities">Opportunity Centre</button></li>
                <li><button data-nav="career">Career Centre</button></li>
                <li><button data-nav="community">Student Community</button></li>
              </ul>
            </div>

            <div>
              <h4>Policies</h4>
              <ul>
                <li><button data-policy="privacy">Privacy Policy</button></li>
                <li><button data-policy="terms">Terms of Service</button></li>
                <li><button data-policy="verification">Opportunity Verification Policy</button></li>
                <li><button data-policy="integrity">Academic Integrity Guide</button></li>
              </ul>
            </div>

            <div>
              <h4>Contact</h4>
              <ul>
                <li class="flex items-center gap-2">${EB.icon('mail', 15)} <a href="mailto:hello@edubridge.edu">hello@edubridge.edu</a></li>
                <li class="flex items-center gap-2">${EB.icon('phone', 15)} <span>+234 (0) 800-EDUBRIDGE</span></li>
                <li class="flex items-center gap-2">${EB.icon('mapPin', 15)} <span>Innovation Campus Hub</span></li>
                <li class="flex items-center gap-2">${EB.icon('globe', 15)} <span>edubridge.edu</span></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} EduBridge. All rights reserved.</span>
            <span>Built for learners, innovators &amp; future leaders.</span>
          </div>
        </div>
      </footer>
    `;

    // Navbar scroll elevation
    const navbar = document.getElementById('home-navbar');
    const onScroll = () => navbar && navbar.classList.toggle('scrolled', window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Mobile drawer toggle
    const drawer = document.getElementById('home-mobile-drawer');
    document.getElementById('mobile-nav-toggle').addEventListener('click', () => drawer.classList.toggle('open'));

    // Smooth scroll links
    container.querySelectorAll('[data-scroll]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        drawer.classList.remove('open');
        const id = btn.dataset.scroll;
        if (id === 'top') return window.scrollTo({ top: 0, behavior: 'smooth' });
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Quick navigation & auth
    container.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        drawer.classList.remove('open');
        EB.navigate(btn.dataset.nav);
      });
    });
    container.querySelectorAll('[data-auth]').forEach(btn => {
      btn.addEventListener('click', () => {
        drawer.classList.remove('open');
        EB.openAuthModal(btn.dataset.auth);
      });
    });
    container.querySelectorAll('[data-open-course]').forEach(btn => {
      btn.addEventListener('click', () => EB.navigate('learning', { courseId: btn.dataset.openCourse }));
    });
    container.querySelectorAll('[data-open-opp]').forEach(btn => {
      btn.addEventListener('click', () => EB.navigate('opportunities', { oppId: btn.dataset.openOpp }));
    });

    // Policies modal
    const policies = {
      privacy: ['Privacy Policy', 'EduBridge stores your GPA calculator courses, lab progress, CV drafts, and saved opportunities locally in your browser in this demo. No personal data is sold or shared with third-party advertisers.'],
      terms: ['Terms of Service', 'Users agree to submit accurate academic information, respect fellow learners in community threads, and apply directly through official verified opportunity links.'],
      verification: ['Opportunity Verification Policy', 'Every scholarship, SIWES placement, internship, and training programme submitted to EduBridge enters a Pending state until reviewed and verified by an administrator. Opportunities whose deadlines have passed are automatically marked Closed.'],
      integrity: ['Academic Integrity Guide', 'Practical assignments, quizzes, and clinical case labs are designed to build real mastery. Use community discussions to learn concepts and debug code honestly.']
    };
    container.querySelectorAll('[data-policy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [title, text] = policies[btn.dataset.policy];
        EB.openModal({ title, body: `<p class="text-secondary" style="line-height:1.7;">${text}</p>`, footer: `<button class="btn btn-primary" onclick="EduBridge.closeModal()">Got It</button>` });
      });
    });

    // Submit genuine testimonial modal
    const tBtn = document.getElementById('btn-submit-testimonial');
    if (tBtn) {
      tBtn.addEventListener('click', () => {
        EB.openModal({
          title: 'Submit a Genuine Student Testimonial',
          body: `
            <form id="testimonial-form" class="flex-col gap-3">
              <div class="alert alert-info">${EB.icon('shieldCheck', 16)} <span>Only submit feedback based on your actual experience using EduBridge.</span></div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Your Name</label>
                  <input class="input" name="name" required value="${EB.escapeHtml(state.user.name)}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Institution &amp; Department</label>
                  <input class="input" name="school" required value="${EB.escapeHtml(state.user.department + ', ' + state.user.institution)}" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Rating</label>
                <select class="select" name="rating">
                  <option value="5">5 Stars — Excellent</option>
                  <option value="4">4 Stars — Very Good</option>
                  <option value="3">3 Stars — Good</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Your Experience</label>
                <textarea class="textarea" name="quote" required placeholder="Share honestly how EduBridge helped your studies, skills, or applications..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Publish Verified Testimonial</button>
            </form>
          `,
          onMount: () => {
            document.getElementById('testimonial-form').addEventListener('submit', (e) => {
              e.preventDefault();
              const fd = new FormData(e.target);
              state.testimonials.unshift({
                name: fd.get('name'),
                school: fd.get('school'),
                rating: Number(fd.get('rating')) || 5,
                quote: fd.get('quote')
              });
              EB.saveState();
              EB.closeModal();
              EB.toast('Thank you for sharing your genuine testimonial!', 'success');
              EB.renderHome(container);
            });
          }
        });
      });
    }

    // Unified live Hero Search for courses & opportunities
    const sInput = document.getElementById('hero-search-input');
    const sType = document.getElementById('hero-search-type');
    const sResults = document.getElementById('hero-search-results');

    function runSearch() {
      const q = sInput.value.trim().toLowerCase();
      const scope = sType.value;
      if (!q) { sResults.classList.add('hidden'); return; }

      const courseHits = scope === 'opportunities' ? [] : EB.COURSES.filter(c =>
        `${c.title} ${c.category} ${c.intro}`.toLowerCase().includes(q)
      ).map(c => ({ kind: 'course', id: c.id, title: c.title, meta: `${c.category} • ${c.duration}` }));

      const oppHits = scope === 'courses' ? [] : state.opportunities.filter(o =>
        o.verificationStatus === 'Verified' && `${o.title} ${o.org} ${o.category} ${o.location}`.toLowerCase().includes(q)
      ).map(o => ({ kind: 'opp', id: o.id, title: o.title, meta: `${o.org} • ${o.category}${EB.isExpired(o.deadline) ? ' (Closed)' : ''}` }));

      const hits = [...courseHits, ...oppHits].slice(0, 8);
      if (!hits.length) {
        sResults.innerHTML = `<div class="text-sm text-muted" style="padding:14px;text-align:center;">No courses or verified opportunities matched “${EB.escapeHtml(q)}”.</div>`;
      } else {
        sResults.innerHTML = hits.map(h => `
          <button type="button" class="hero-search-item" data-hit-kind="${h.kind}" data-hit-id="${h.id}">
            <div>
              <div class="font-semibold text-sm">${EB.escapeHtml(h.title)}</div>
              <div class="text-xs text-muted">${EB.escapeHtml(h.meta)}</div>
            </div>
            <span class="badge ${h.kind === 'course' ? 'badge-primary' : 'badge-success'}">${h.kind === 'course' ? 'Course' : 'Opportunity'}</span>
          </button>
        `).join('');
        sResults.querySelectorAll('.hero-search-item').forEach(item => {
          item.addEventListener('click', () => {
            if (item.dataset.hitKind === 'course') EB.navigate('learning', { courseId: item.dataset.hitId });
            else EB.navigate('opportunities', { oppId: item.dataset.hitId });
          });
        });
      }
      sResults.classList.remove('hidden');
    }

    sInput.addEventListener('input', runSearch);
    sType.addEventListener('change', runSearch);
    document.getElementById('hero-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      runSearch();
    });
    container.querySelectorAll('[data-quick-search]').forEach(tag => {
      tag.addEventListener('click', () => {
        sInput.value = tag.dataset.quickSearch;
        sInput.focus();
        runSearch();
      });
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.hero-search-wrap') && sResults) sResults.classList.add('hidden');
    }, { once: false });

    EB.initScrollReveal();
    EB.animateCounters();
  };
})(window.EduBridge);
