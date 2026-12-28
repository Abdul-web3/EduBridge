/* ==========================================================================
   EduBridge — Shared Utilities (Toast, Modal, Date, Escape, Animations)
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  EB.escapeHtml = function (str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  EB.uid = function (prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  };

  EB.initials = function (name) {
    if (!name) return 'EB';
    return name.trim().split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase();
  };

  EB.formatDate = function (dateStr) {
    if (!dateStr) return 'TBD';
    const d = new Date(dateStr + (dateStr.length === 10 ? 'T12:00:00' : ''));
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  EB.daysUntil = function (dateStr) {
    if (!dateStr) return 999;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(dateStr + (dateStr.length === 10 ? 'T00:00:00' : ''));
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  };

  EB.isExpired = function (dateStr) {
    return EB.daysUntil(dateStr) < 0;
  };

  EB.toast = function (message, type = 'info') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const iconName = type === 'success' ? 'checkCircle' : type === 'error' ? 'alertCircle' : 'sparkles';
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `${EB.icon(iconName, 18)}<span>${EB.escapeHtml(message)}</span>`;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 240ms ease';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  };

  EB.openModal = function ({ title, body, footer = '', size = '', onMount }) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `
      <div class="modal-overlay" id="eb-modal-overlay" role="dialog" aria-modal="true">
        <div class="modal ${size}">
          <div class="modal-header">
            <h3 style="font-size:1.15rem;font-weight:700;">${title}</h3>
            <button type="button" class="icon-btn" id="eb-modal-close" aria-label="Close modal">${EB.icon('x', 18)}</button>
          </div>
          <div class="modal-body">${body}</div>
          ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
        </div>
      </div>
    `;
    const close = () => EB.closeModal();
    document.getElementById('eb-modal-close').addEventListener('click', close);
    document.getElementById('eb-modal-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'eb-modal-overlay') close();
    });
    if (typeof onMount === 'function') onMount(root);
  };

  EB.closeModal = function () {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  };

  EB.initScrollReveal = function () {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
  };

  EB.animateCounters = function () {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      if (Number.isNaN(target)) return;
      const start = performance.now();
      const duration = 850;
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };
})(window.EduBridge);
