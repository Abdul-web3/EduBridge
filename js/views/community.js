/* ==========================================================================
   EduBridge — Student Community
   Ask academic questions, share resources, discuss programming problems,
   create/join study groups, share projects & follow discussions.
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  let feedFilter = 'all'; // all | question | programming | resource | project | followed | groups

  EB.renderCommunity = function (container) {
    const state = EB.getState();

    const tabs = [
      { id: 'all', label: 'All Discussions' },
      { id: 'question', label: 'Academic Q&A' },
      { id: 'programming', label: 'Programming Help' },
      { id: 'resource', label: 'Shared Resources' },
      { id: 'project', label: 'Student Projects' },
      { id: 'followed', label: 'Following' },
      { id: 'groups', label: 'Study Groups' }
    ];

    const filteredPosts = state.communityPosts.filter(p => {
      if (feedFilter === 'all') return true;
      if (feedFilter === 'followed') return p.followed;
      return p.type === feedFilter;
    });

    container.innerHTML = `
      <div class="animate-view">
        <div class="page-header">
          <div>
            <h1>Student Community</h1>
            <p>Ask academic questions, debug programming challenges, share resources &amp; projects, and join peer study groups.</p>
          </div>
          <div class="flex gap-2 flex-wrap">
            <button class="btn btn-secondary btn-sm" id="btn-new-group">${EB.icon('users', 15)} Create Study Group</button>
            <button class="btn btn-primary btn-sm" id="btn-new-post">${EB.icon('plus', 15)} New Post</button>
          </div>
        </div>

        <div class="tabs">
          ${tabs.map(t => `<button class="tab-btn ${feedFilter === t.id ? 'active' : ''}" data-cfeed="${t.id}">${t.label}</button>`).join('')}
        </div>

        ${feedFilter === 'groups' ? `
          <div class="grid-2">
            ${state.studyGroups.map(g => `
              <article class="card card-hover flex-col gap-3">
                <div class="flex justify-between items-start gap-2">
                  <span class="badge badge-primary">${EB.escapeHtml(g.topic)}</span>
                  <span class="text-xs text-muted">${EB.icon('users', 13)} ${g.members} members</span>
                </div>
                <div>
                  <h3 class="text-sm font-bold">${EB.escapeHtml(g.name)}</h3>
                  <p class="text-sm text-muted mt-1">${EB.escapeHtml(g.description)}</p>
                </div>
                <div class="flex justify-between items-center pt-2" style="border-top:1px solid var(--border);padding-top:12px;">
                  <span class="text-xs text-secondary">${EB.icon('clock', 13)} ${EB.escapeHtml(g.schedule)}</span>
                  <button class="btn ${g.joined ? 'btn-secondary' : 'btn-primary'} btn-sm" data-toggle-group="${g.id}">${g.joined ? 'Joined ✓' : 'Join Group'}</button>
                </div>
              </article>
            `).join('')}
          </div>
        ` : `
          <div class="flex-col gap-4" style="max-width:880px;">
            ${filteredPosts.map(p => {
              const typeBadge = p.type === 'programming' ? ['badge-violet', 'Programming'] : p.type === 'resource' ? ['badge-success', 'Resource'] : p.type === 'project' ? ['badge-warning', 'Project'] : ['badge-primary', 'Question'];
              return `
                <article class="card">
                  <div class="flex justify-between items-start gap-3 flex-wrap mb-3">
                    <div class="flex items-center gap-3">
                      <div class="avatar avatar-sm">${EB.initials(p.author)}</div>
                      <div>
                        <div class="font-semibold text-sm">${EB.escapeHtml(p.author)}</div>
                        <div class="text-xs text-muted">${EB.escapeHtml(p.department)} • ${EB.escapeHtml(p.createdAt)}</div>
                      </div>
                    </div>
                    <div class="flex gap-2 items-center">
                      <span class="badge ${typeBadge[0]}">${typeBadge[1]}</span>
                      <button class="btn ${p.followed ? 'btn-soft' : 'btn-ghost'} btn-sm" data-follow-post="${p.id}">
                        ${p.followed ? 'Following ✓' : 'Follow'}
                      </button>
                    </div>
                  </div>
                  <h3 style="font-size:1.08rem;font-weight:700;margin-bottom:6px;">${EB.escapeHtml(p.title)}</h3>
                  <p class="text-sm text-secondary" style="line-height:1.65;">${EB.escapeHtml(p.body)}</p>
                  ${p.code ? `<pre class="code-block"><code>${EB.escapeHtml(p.code)}</code></pre>` : ''}
                  <div class="flex flex-wrap gap-1 mt-3 mb-3">
                    ${p.tags.map(t => `<span class="badge badge-neutral">#${EB.escapeHtml(t)}</span>`).join('')}
                  </div>
                  <div class="flex items-center gap-4 pt-3" style="border-top:1px solid var(--border);">
                    <button class="btn btn-ghost btn-sm" data-like-post="${p.id}">${EB.icon('thumbsUp', 15)} Helpful (${p.likes})</button>
                    <span class="text-xs text-muted flex items-center gap-1">${EB.icon('message', 14)} ${p.replies.length} replies</span>
                  </div>

                  ${p.replies.length ? `
                    <div class="flex-col gap-2 mt-3" style="padding-left:14px;border-left:2px solid var(--primary-100);">
                      ${p.replies.map(r => `
                        <div style="background:var(--bg);padding:10px 12px;border-radius:var(--r-sm);font-size:0.86rem;">
                          <strong class="text-primary">${EB.escapeHtml(r.author)}:</strong> ${EB.escapeHtml(r.text)}
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}

                  <form class="flex gap-2 mt-3" data-reply-form="${p.id}">
                    <input class="input" name="reply" placeholder="Write a helpful answer or comment..." style="padding:8px 12px;font-size:0.85rem;" required />
                    <button class="btn btn-soft btn-sm" type="submit">Reply</button>
                  </form>
                </article>
              `;
            }).join('') || `<div class="empty-state"><p class="text-muted">No discussions found under this tab yet.</p></div>`}
          </div>
        `}
      </div>
    `;

    container.querySelectorAll('[data-cfeed]').forEach(b => b.addEventListener('click', () => { feedFilter = b.dataset.cfeed; EB.renderCommunity(container); }));
    container.querySelectorAll('[data-like-post]').forEach(b => b.addEventListener('click', () => {
      const p = state.communityPosts.find(x => x.id === b.dataset.likePost);
      if (p) { p.likes += 1; EB.saveState(); EB.renderCommunity(container); }
    }));
    container.querySelectorAll('[data-follow-post]').forEach(b => b.addEventListener('click', () => {
      const p = state.communityPosts.find(x => x.id === b.dataset.followPost);
      if (p) {
        p.followed = !p.followed;
        EB.saveState();
        EB.toast(p.followed ? 'Following this discussion!' : 'Unfollowed discussion.', 'info');
        EB.renderCommunity(container);
      }
    }));
    container.querySelectorAll('[data-reply-form]').forEach(form => form.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = state.communityPosts.find(x => x.id === form.dataset.replyForm);
      const txt = new FormData(form).get('reply');
      if (p && txt) {
        p.replies.push({ author: state.user.name, text: txt });
        EB.saveState();
        EB.toast('Reply posted!', 'success');
        EB.renderCommunity(container);
      }
    }));
    container.querySelectorAll('[data-toggle-group]').forEach(b => b.addEventListener('click', () => {
      const g = state.studyGroups.find(x => x.id === b.dataset.toggleGroup);
      if (g) {
        g.joined = !g.joined;
        g.members += g.joined ? 1 : -1;
        EB.saveState();
        EB.toast(g.joined ? `Joined ${g.name}!` : `Left ${g.name}.`, g.joined ? 'success' : 'info');
        EB.renderCommunity(container);
      }
    }));

    document.getElementById('btn-new-post').addEventListener('click', () => {
      EB.openModal({
        title: 'Start a Community Discussion',
        size: 'modal-lg',
        body: `
          <form id="post-form" class="flex-col gap-3">
            <div class="form-row">
              <div class="form-group"><label class="form-label">Post Type</label>
                <select class="select" name="type">
                  <option value="question">Academic Question</option>
                  <option value="programming">Programming Problem</option>
                  <option value="resource">Share Learning Resource</option>
                  <option value="project">Share Project</option>
                </select>
              </div>
              <div class="form-group"><label class="form-label">Tags (comma-separated)</label><input class="input" name="tags" placeholder="Web Dev, Study Tip" /></div>
            </div>
            <div class="form-group"><label class="form-label">Title</label><input class="input" name="title" required /></div>
            <div class="form-group"><label class="form-label">Details</label><textarea class="textarea" name="body" rows="4" required></textarea></div>
            <div class="form-group"><label class="form-label">Optional Code Snippet</label><textarea class="textarea font-mono" name="code" rows="3" placeholder="// Paste code if asking a programming question"></textarea></div>
            <button class="btn btn-primary" type="submit">Publish to Community</button>
          </form>
        `,
        onMount: () => document.getElementById('post-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.communityPosts.unshift({
            id: EB.uid('post'),
            type: fd.get('type'),
            author: state.user.name,
            department: `${state.user.department} • ${state.user.level}`,
            title: fd.get('title'),
            body: fd.get('body'),
            code: fd.get('code') || '',
            tags: (fd.get('tags') || 'EduBridge').split(',').map(t => t.trim()).filter(Boolean),
            likes: 1,
            followed: true,
            createdAt: 'Just now',
            replies: []
          });
          EB.saveState();
          EB.closeModal();
          feedFilter = 'all';
          EB.toast('Posted to EduBridge Community!', 'success');
          EB.renderCommunity(container);
        })
      });
    });

    document.getElementById('btn-new-group').addEventListener('click', () => {
      EB.openModal({
        title: 'Create a Study Group',
        body: `
          <form id="group-form" class="flex-col gap-3">
            <div class="form-group"><label class="form-label">Group Name</label><input class="input" name="name" required placeholder="e.g., AI &amp; Python Builders" /></div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">Topic</label><input class="input" name="topic" required placeholder="Artificial Intelligence" /></div>
              <div class="form-group"><label class="form-label">Meeting Schedule</label><input class="input" name="schedule" required placeholder="Fridays • 6:00 PM" /></div>
            </div>
            <div class="form-group"><label class="form-label">Description</label><textarea class="textarea" name="description" required></textarea></div>
            <button class="btn btn-primary" type="submit">Create Study Group</button>
          </form>
        `,
        onMount: () => document.getElementById('group-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.studyGroups.unshift({
            id: EB.uid('grp'),
            name: fd.get('name'),
            topic: fd.get('topic'),
            schedule: fd.get('schedule'),
            description: fd.get('description'),
            members: 1,
            joined: true
          });
          EB.saveState();
          EB.closeModal();
          feedFilter = 'groups';
          EB.toast('Study group created!', 'success');
          EB.renderCommunity(container);
        })
      });
    });
  };
})(window.EduBridge);
