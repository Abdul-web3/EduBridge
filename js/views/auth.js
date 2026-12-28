/* ==========================================================================
   EduBridge — Auth Modal (Login, Register & Role Switcher)
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  EB.openAuthModal = function (mode = 'login') {
    const isReg = mode === 'register';
    const state = EB.getState();

    const body = `
      <div class="tabs" style="margin-bottom:18px;">
        <button type="button" class="tab-btn ${!isReg ? 'active' : ''}" id="auth-tab-login">Sign In</button>
        <button type="button" class="tab-btn ${isReg ? 'active' : ''}" id="auth-tab-reg">Create Account</button>
      </div>
      <form id="auth-form" class="flex-col gap-3">
        ${isReg ? `
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input class="input" name="name" required placeholder="e.g., Amina Bello" value="${EB.escapeHtml(state.user.name)}" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Institution</label>
              <input class="input" name="institution" required placeholder="University / Polytechnic" value="${EB.escapeHtml(state.user.institution)}" />
            </div>
            <div class="form-group">
              <label class="form-label">Department</label>
              <input class="input" name="department" required placeholder="e.g., Computer Science" value="${EB.escapeHtml(state.user.department)}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Institution Grading System</label>
            <select class="select" name="gradingScaleId">
              <option value="nuc_5">5.0 Scale (Nigerian / NUC Universities)</option>
              <option value="us_4">4.0 Scale (US / International Standard)</option>
              <option value="poly_4">4.0 Scale (Polytechnic / NBTE)</option>
              <option value="au_7">7.0 Scale (Australian / Commonwealth)</option>
              <option value="custom">Custom Scale (Configure inside Academic Centre)</option>
            </select>
          </div>
        ` : ''}
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input class="input" type="email" name="email" required placeholder="you@university.edu" value="${EB.escapeHtml(state.user.email)}" />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input class="input" type="password" name="password" required minlength="4" placeholder="Enter your password" value="demo1234" />
        </div>
        <div class="form-group">
          <label class="form-label">Account Role (for testing Opportunity verification)</label>
          <select class="select" name="role">
            <option value="student" ${state.role === 'student' ? 'selected' : ''}>Student Account</option>
            <option value="admin" ${state.role === 'admin' ? 'selected' : ''}>Administrator (Can verify &amp; publish opportunities)</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-lg w-full mt-2">
          ${isReg ? 'Create Free Student Account' : 'Sign In to Dashboard'} ${EB.icon('arrowRight', 16)}
        </button>
        <p class="text-xs text-muted text-center mt-1">
          Demo mode runs entirely in your browser with localStorage persistence.
        </p>
      </form>
    `;

    EB.openModal({
      title: isReg ? 'Join EduBridge' : 'Welcome Back to EduBridge',
      body,
      onMount: () => {
        document.getElementById('auth-tab-login').addEventListener('click', () => EB.openAuthModal('login'));
        document.getElementById('auth-tab-reg').addEventListener('click', () => EB.openAuthModal('register'));
        document.getElementById('auth-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.isAuthenticated = true;
          state.role = fd.get('role') || 'student';
          state.user.email = fd.get('email') || state.user.email;
          if (isReg) {
            state.user.name = fd.get('name') || state.user.name;
            state.user.institution = fd.get('institution') || state.user.institution;
            state.user.department = fd.get('department') || state.user.department;
            state.gradingScaleId = fd.get('gradingScaleId') || 'nuc_5';
            state.cv.fullName = state.user.name;
            state.cv.email = state.user.email;
          }
          EB.saveState();
          EB.closeModal();
          EB.toast(isReg ? `Welcome to EduBridge, ${state.user.name}!` : `Signed in as ${state.user.name} (${state.role}).`, 'success');
          EB.navigate('dashboard');
        });
      }
    });
  };
})(window.EduBridge);
