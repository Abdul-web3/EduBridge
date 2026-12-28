/* ==========================================================================
   EduBridge — Opportunity Centre
   Verified listings, automatic expiration ("Closed"), submission workflow &
   Administrator Verification Review Panel.
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  let categoryFilter = 'All';
  let statusFilter = 'all'; // 'all' | 'open' | 'closed' | 'saved'
  let searchQuery = '';
  let adminMode = false;

  EB.renderOpportunities = function (container, params = {}) {
    const state = EB.getState();
    if (params.oppId) {
      const target = state.opportunities.find(o => o.id === params.oppId);
      if (target) setTimeout(() => openOpportunityDetail(target, container), 60);
    }

    const pendingOpps = state.opportunities.filter(o => o.verificationStatus === 'Pending');
    const publishedOpps = state.opportunities.filter(o => o.verificationStatus === 'Verified');
    const filtered = publishedOpps.filter(o => {
      const expired = EB.isExpired(o.deadline);
      if (categoryFilter !== 'All' && o.category !== categoryFilter) return false;
      if (statusFilter === 'open' && expired) return false;
      if (statusFilter === 'closed' && !expired) return false;
      if (statusFilter === 'saved' && !state.savedOpportunityIds.includes(o.id)) return false;
      if (searchQuery) {
        const hay = `${o.title} ${o.org} ${o.description} ${o.location} ${o.category}`.toLowerCase();
        if (!hay.includes(searchQuery.toLowerCase())) return false;
      }
      return true;
    });

    container.innerHTML = `
      <div class="animate-view">
        <div class="page-header">
          <div>
            <h1>Opportunity Centre</h1>
            <p>Admin-verified scholarships, SIWES placements, internships, graduate schemes &amp; hackathons. Expired listings auto-mark as Closed.</p>
          </div>
          <div class="flex gap-2 flex-wrap">
            <button class="btn ${adminMode ? 'btn-primary' : 'btn-secondary'} btn-sm" id="btn-toggle-admin">
              ${EB.icon('shield', 15)} Admin Review ${pendingOpps.length ? `(${pendingOpps.length})` : ''}
            </button>
            <button class="btn btn-primary btn-sm" id="btn-submit-opp">${EB.icon('plus', 15)} Submit Listing</button>
          </div>
        </div>

        ${adminMode ? `
          <div class="card mb-6" style="border:2px solid var(--primary-200);background:var(--primary-50);">
            <div class="card-header flex-wrap">
              <div>
                <h2 class="card-title flex items-center gap-2">${EB.icon('shieldCheck', 18, 'text-primary')} Administrator Verification Queue</h2>
                <p class="text-xs text-secondary mt-1">Only verified listings appear publicly to students. Review details and approve or reject below.</p>
              </div>
              <span class="badge badge-warning">${pendingOpps.length} Pending Review</span>
            </div>
            ${pendingOpps.length === 0
              ? `<div class="alert alert-success">${EB.icon('checkCircle', 16)} All submitted listings have been reviewed!</div>`
              : `<div class="flex-col gap-3">
                  ${pendingOpps.map(o => `
                    <div class="card" style="padding:16px;">
                      <div class="flex justify-between items-start gap-4 flex-wrap">
                        <div style="flex:1;min-width:240px;">
                          <div class="flex gap-2 items-center flex-wrap mb-1">
                            <span class="badge badge-warning">Pending Verification</span>
                            <span class="badge badge-primary">${EB.escapeHtml(o.category)}</span>
                          </div>
                          <h3 class="text-sm font-bold">${EB.escapeHtml(o.title)}</h3>
                          <p class="text-xs text-muted mt-1">${EB.escapeHtml(o.org)} • ${EB.escapeHtml(o.location)} • Due ${EB.formatDate(o.deadline)}</p>
                          <p class="text-sm text-secondary mt-2">${EB.escapeHtml(o.description)}</p>
                          <p class="text-xs text-muted mt-1"><strong>Eligibility:</strong> ${EB.escapeHtml(o.eligibility)}</p>
                        </div>
                        <div class="flex gap-2">
                          <button class="btn btn-accent btn-sm" data-verify-opp="${o.id}">${EB.icon('check', 14)} Verify &amp; Publish</button>
                          <button class="btn btn-danger btn-sm" data-reject-opp="${o.id}">${EB.icon('x', 14)} Reject</button>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>`
            }
          </div>
        ` : ''}

        <!-- Search & Status Filters -->
        <div class="card mb-4" style="padding:16px;">
          <div class="flex gap-3 flex-wrap items-center">
            <div style="flex:1;min-width:220px;position:relative;">
              <input class="input" id="opp-search-input" placeholder="Search by organization, title, location..." value="${EB.escapeHtml(searchQuery)}" />
            </div>
            <div class="flex gap-2 flex-wrap">
              <button class="pill ${statusFilter === 'all' ? 'active' : ''}" data-sfilter="all">All (${publishedOpps.length})</button>
              <button class="pill ${statusFilter === 'open' ? 'active' : ''}" data-sfilter="open">Open Only</button>
              <button class="pill ${statusFilter === 'closed' ? 'active' : ''}" data-sfilter="closed">Closed (Expired)</button>
              <button class="pill ${statusFilter === 'saved' ? 'active' : ''}" data-sfilter="saved">Saved (${state.savedOpportunityIds.length})</button>
            </div>
          </div>
        </div>

        <div class="pill-bar">
          ${EB.OPPORTUNITY_CATEGORIES.map(cat => `
            <button class="pill ${categoryFilter === cat ? 'active' : ''}" data-catfilter="${EB.escapeHtml(cat)}">${EB.escapeHtml(cat)}</button>
          `).join('')}
        </div>

        <div class="grid-3">
          ${filtered.map(o => {
            const expired = EB.isExpired(o.deadline);
            const days = EB.daysUntil(o.deadline);
            const saved = state.savedOpportunityIds.includes(o.id);
            return `
              <article class="opp-card ${expired ? 'is-closed' : ''}">
                <div class="flex justify-between items-center gap-2 flex-wrap">
                  <span class="badge badge-primary">${EB.escapeHtml(o.category)}</span>
                  <div class="flex gap-1">
                    <span class="badge badge-success">${EB.icon('shieldCheck', 11)} Verified</span>
                    ${expired ? `<span class="badge badge-danger">Closed</span>` : ''}
                  </div>
                </div>
                <div>
                  <p class="text-xs font-semibold text-muted">${EB.escapeHtml(o.org)}</p>
                  <h3 style="font-size:1.05rem;font-weight:700;margin-top:4px;">${EB.escapeHtml(o.title)}</h3>
                </div>
                <p class="text-sm text-muted" style="flex:1;">${EB.escapeHtml(o.description)}</p>
                <div class="flex flex-wrap gap-3 text-xs text-muted">
                  <span class="flex items-center gap-1">${EB.icon('mapPin', 13)} ${EB.escapeHtml(o.location)}</span>
                  <span class="flex items-center gap-1 ${expired ? 'text-rose font-semibold' : days <= 14 ? 'text-amber font-semibold' : ''}">
                    ${EB.icon('calendar', 13)} ${expired ? 'Expired' : 'Due'} ${EB.formatDate(o.deadline)}
                  </span>
                </div>
                <div class="flex items-center justify-between gap-2 pt-2" style="border-top:1px solid var(--border);padding-top:12px;">
                  <button class="btn btn-ghost btn-sm" data-save-opp="${o.id}">${EB.icon('bookmark', 14)} ${saved ? 'Saved' : 'Save'}</button>
                  <button class="btn ${expired ? 'btn-secondary' : 'btn-primary'} btn-sm" data-view-opp="${o.id}">${expired ? 'View Closed' : 'Details & Apply'}</button>
                </div>
              </article>
            `;
          }).join('') || `<div class="empty-state" style="grid-column:1/-1;"><p class="text-muted">No opportunities match your current filter.</p></div>`}
        </div>
      </div>
    `;

    document.getElementById('btn-toggle-admin').addEventListener('click', () => { adminMode = !adminMode; EB.renderOpportunities(container); });
    document.getElementById('btn-submit-opp').addEventListener('click', () => openSubmitModal(container));

    document.getElementById('opp-search-input').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      EB.renderOpportunities(container);
      const inp = document.getElementById('opp-search-input');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });

    container.querySelectorAll('[data-sfilter]').forEach(b => b.addEventListener('click', () => { statusFilter = b.dataset.sfilter; EB.renderOpportunities(container); }));
    container.querySelectorAll('[data-catfilter]').forEach(b => b.addEventListener('click', () => { categoryFilter = b.dataset.catfilter; EB.renderOpportunities(container); }));

    container.querySelectorAll('[data-save-opp]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.saveOpp;
      if (state.savedOpportunityIds.includes(id)) {
        state.savedOpportunityIds = state.savedOpportunityIds.filter(x => x !== id);
        EB.toast('Removed from saved opportunities.', 'info');
      } else {
        state.savedOpportunityIds.push(id);
        EB.toast('Opportunity saved!', 'success');
      }
      EB.saveState();
      EB.renderOpportunities(container);
    }));

    container.querySelectorAll('[data-view-opp]').forEach(b => b.addEventListener('click', () => {
      const o = state.opportunities.find(x => x.id === b.dataset.viewOpp);
      if (o) openOpportunityDetail(o, container);
    }));

    container.querySelectorAll('[data-verify-opp]').forEach(b => b.addEventListener('click', () => {
      const o = state.opportunities.find(x => x.id === b.dataset.verifyOpp);
      if (o) {
        o.verificationStatus = 'Verified';
        EB.saveState();
        EB.toast(`Verified & published: ${o.title}`, 'success');
        EB.renderOpportunities(container);
      }
    }));

    container.querySelectorAll('[data-reject-opp]').forEach(b => b.addEventListener('click', () => {
      state.opportunities = state.opportunities.filter(x => x.id !== b.dataset.rejectOpp);
      EB.saveState();
      EB.toast('Listing rejected and removed from queue.', 'info');
      EB.renderOpportunities(container);
    }));
  };

  function openOpportunityDetail(o) {
    const expired = EB.isExpired(o.deadline);
    const state = EB.getState();
    EB.openModal({
      title: EB.escapeHtml(o.title),
      size: 'modal-lg',
      body: `
        <div class="flex gap-2 flex-wrap mb-4">
          <span class="badge badge-primary">${EB.escapeHtml(o.category)}</span>
          <span class="badge badge-success">${EB.icon('shieldCheck', 12)} ${EB.escapeHtml(o.verificationStatus)}</span>
          <span class="badge ${expired ? 'badge-danger' : 'badge-sky'}">${expired ? 'Closed (Expired)' : 'Open for Applications'}</span>
        </div>
        ${expired ? `<div class="alert alert-danger mb-4">${EB.icon('alertCircle', 16)} <span>This opportunity’s deadline passed on ${EB.formatDate(o.deadline)} and has been automatically marked as <strong>Closed</strong>.</span></div>` : ''}
        <div class="flex-col gap-3 text-sm">
          <div><strong>Organization:</strong> ${EB.escapeHtml(o.org)}</div>
          <div><strong>Location:</strong> ${EB.escapeHtml(o.location)}</div>
          <div><strong>Application Deadline:</strong> ${EB.formatDate(o.deadline)}</div>
          <div><strong>Description:</strong><p class="text-secondary mt-1">${EB.escapeHtml(o.description)}</p></div>
          <div><strong>Eligibility Requirements:</strong><p class="text-secondary mt-1">${EB.escapeHtml(o.eligibility)}</p></div>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" id="opp-track-btn">${EB.icon('briefcase', 15)} Add to Career Tracker</button>
        ${expired
          ? `<button class="btn btn-secondary" disabled>Applications Closed</button>`
          : `<a class="btn btn-primary" href="${EB.escapeHtml(o.link)}" target="_blank" rel="noopener">Official Application Link ${EB.icon('external', 15)}</a>`
        }
      `,
      onMount: () => {
        document.getElementById('opp-track-btn').addEventListener('click', () => {
          state.applications.unshift({ id: EB.uid('ap'), org: o.org, role: o.title, stage: 'Saved', deadline: o.deadline });
          EB.saveState();
          EB.closeModal();
          EB.toast('Added to your Career Application Tracker!', 'success');
        });
      }
    });
  }

  function openSubmitModal(container) {
    const state = EB.getState();
    EB.openModal({
      title: 'Submit an Opportunity (Enters Admin Verification)',
      size: 'modal-lg',
      body: `
        <form id="submit-opp-form" class="flex-col gap-3">
          <div class="alert alert-info">${EB.icon('shieldCheck', 16)} <span>Submitted listings start as <strong>Pending Verification</strong> and are only published after an administrator approves them.</span></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Organization Name</label><input class="input" name="org" required /></div>
            <div class="form-group"><label class="form-label">Category</label>
              <select class="select" name="category">${EB.OPPORTUNITY_CATEGORIES.filter(c => c !== 'All').map(c => `<option>${c}</option>`).join('')}</select>
            </div>
          </div>
          <div class="form-group"><label class="form-label">Opportunity Title</label><input class="input" name="title" required /></div>
          <div class="form-group"><label class="form-label">Description</label><textarea class="textarea" name="description" required></textarea></div>
          <div class="form-group"><label class="form-label">Eligibility Requirements</label><textarea class="textarea" name="eligibility" required></textarea></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Location</label><input class="input" name="location" required placeholder="e.g., Lagos / Remote" /></div>
            <div class="form-group"><label class="form-label">Application Deadline</label><input class="input" type="date" name="deadline" required /></div>
          </div>
          <div class="form-group"><label class="form-label">Official Application Link</label><input class="input" type="url" name="link" required placeholder="https://" /></div>
          <button class="btn btn-primary" type="submit">Submit for Admin Review</button>
        </form>
      `,
      onMount: () => {
        document.getElementById('submit-opp-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.opportunities.unshift({
            id: EB.uid('opp'),
            org: fd.get('org'),
            title: fd.get('title'),
            category: fd.get('category'),
            description: fd.get('description'),
            eligibility: fd.get('eligibility'),
            location: fd.get('location'),
            deadline: fd.get('deadline'),
            link: fd.get('link'),
            verificationStatus: 'Pending'
          });
          EB.saveState();
          EB.closeModal();
          adminMode = true;
          EB.toast('Submitted! Open Admin Review to verify and publish it.', 'success');
          EB.renderOpportunities(container);
        });
      }
    });
  }
})(window.EduBridge);
