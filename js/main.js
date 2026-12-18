/* ==========================================================================
   isoka.dev — Main Orchestrator (Themes, i18n, Dynamic Renders, UI Events)
   ========================================================================== */

(function (global) {
  'use strict';

  const THEME_KEY = 'isoka-theme';
  const VALID_THEMES = ['washi', 'night', 'zen'];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createExternalIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M7 17L17 7M9 7h8v8');
    svg.appendChild(path);
    return svg;
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const { PROJECTS } = global.ISOKA_DATA;
    const { t } = global.ISOKA_I18N;
    if (!grid) return;

    grid.textContent = '';

    PROJECTS.forEach((proj) => {
      const card = el('article', 'card project-card');

      // Top bar: subdomain + status badge
      const top = el('div', 'project-top');
      top.appendChild(el('span', 'project-subdomain', proj.subdomain));

      const statusClass = proj.status === 'active' ? 'status-active' : 'status-prototype';
      const statusBadge = el('span', 'project-status ' + statusClass);
      statusBadge.appendChild(el('span', 'status-dot'));
      statusBadge.appendChild(el('span', '', t('lab.status.' + proj.status)));
      top.appendChild(statusBadge);
      card.appendChild(top);

      // Header & description
      const meta = el('div');
      meta.appendChild(el('span', 'project-code', proj.code));
      meta.appendChild(el('h3', 'project-title', t(proj.titleKey)));
      card.appendChild(meta);

      card.appendChild(el('p', 'project-desc', t(proj.descKey)));

      // Tags
      const tagsWrap = el('div', 'project-tags');
      const rawTags = proj.techTags || [];
      const keyTags = (proj.tagKeys || []).map((k) => t(k));
      rawTags.concat(keyTags).forEach((tagLabel) => {
        tagsWrap.appendChild(el('span', 'tag', tagLabel));
      });
      card.appendChild(tagsWrap);

      // Links
      const actions = el('div', 'project-actions');

      const visitLink = el('a', 'btn btn-primary btn-sm');
      visitLink.href = proj.url;
      visitLink.target = '_blank';
      visitLink.rel = 'noopener noreferrer';
      visitLink.appendChild(el('span', '', t('lab.visit')));
      visitLink.appendChild(createExternalIcon());
      actions.appendChild(visitLink);

      const repoLink = el('a', 'btn btn-secondary btn-sm', t('lab.repo'));
      repoLink.href = proj.repo;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      actions.appendChild(repoLink);

      card.appendChild(actions);
      grid.appendChild(card);
    });

    // Placeholder lab card
    const placeholder = el('article', 'card project-card project-placeholder');
    const pTop = el('div', 'project-top');
    pTop.appendChild(el('span', 'project-subdomain', 'soon.isoka.dev'));
    const pStatus = el('span', 'project-status');
    pStatus.appendChild(el('span', 'status-dot'));
    pStatus.appendChild(el('span', '', t('lab.placeholder.status')));
    pTop.appendChild(pStatus);
    placeholder.appendChild(pTop);

    const pMeta = el('div');
    pMeta.appendChild(el('span', 'project-code', t('lab.placeholder.code')));
    pMeta.appendChild(el('h3', 'project-title', t('lab.placeholder.title')));
    placeholder.appendChild(pMeta);
    placeholder.appendChild(el('p', 'project-desc', t('lab.placeholder.desc')));

    grid.appendChild(placeholder);
  }

  function renderCv() {
    const { EXPERIENCE, EDUCATION, LANGUAGES } = global.ISOKA_DATA;
    const { t } = global.ISOKA_I18N;

    const timelineEl = document.getElementById('cv-timeline');
    if (timelineEl) {
      timelineEl.textContent = '';
      EXPERIENCE.forEach((exp) => {
        const item = el('article', 'card timeline-item');

        const head = el('div', 'timeline-head');
        const left = el('div');
        left.appendChild(el('h4', 'timeline-company', exp.company));
        left.appendChild(el('p', 'timeline-role', t(exp.roleKey)));
        head.appendChild(left);
        head.appendChild(el('span', 'timeline-period', t(exp.periodKey)));
        item.appendChild(head);

        const bullets = t(exp.bulletsKey);
        if (Array.isArray(bullets)) {
          const ul = el('ul', 'timeline-bullets');
          bullets.forEach((text) => {
            ul.appendChild(el('li', '', text));
          });
          item.appendChild(ul);
        }

        timelineEl.appendChild(item);
      });
    }

    const eduEl = document.getElementById('cv-education');
    if (eduEl) {
      eduEl.textContent = '';
      eduEl.appendChild(el('p', 'edu-school', EDUCATION.institution));
      eduEl.appendChild(el('p', 'edu-degree', t(EDUCATION.degreeKey)));
      eduEl.appendChild(el('span', 'edu-period', t(EDUCATION.periodKey)));
    }

    const langEl = document.getElementById('cv-languages');
    if (langEl) {
      langEl.textContent = '';
      LANGUAGES.forEach((langItem) => {
        const row = el('div', 'lang-row');
        const meta = el('div', 'lang-meta');
        meta.appendChild(el('span', 'lang-name', t(langItem.nameKey)));
        meta.appendChild(el('span', 'lang-level', t(langItem.levelKey)));
        row.appendChild(meta);

        const bar = el('div', 'lang-bar');
        const fill = el('div', 'lang-fill');
        fill.style.width = langItem.percent + '%';
        bar.appendChild(fill);
        row.appendChild(bar);

        langEl.appendChild(row);
      });
    }
  }

  function renderStack() {
    const stackGrid = document.getElementById('stack-grid');
    const { SKILLS } = global.ISOKA_DATA;
    const { t } = global.ISOKA_I18N;
    if (!stackGrid) return;

    stackGrid.textContent = '';
    SKILLS.forEach((group) => {
      const card = el('div', 'card stack-card');
      card.appendChild(el('h3', 'stack-group-title', t(group.titleKey)));

      const pills = el('div', 'stack-pills');
      group.items.forEach((item) => {
        pills.appendChild(el('span', 'stack-pill', item));
      });
      card.appendChild(pills);

      stackGrid.appendChild(card);
    });
  }

  function setTheme(theme) {
    if (!VALID_THEMES.includes(theme)) theme = 'washi';
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {
      // Ignore storage errors
    }

    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-theme-btn') === theme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.dispatchEvent(new CustomEvent('isoka:themechange', { detail: { theme } }));
  }

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved && VALID_THEMES.includes(saved)) return saved;
    } catch (_) {
      // Ignore storage errors
    }
    return 'washi';
  }

  function initReveal() {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in global) || global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((n) => observer.observe(n));
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function initControls() {
    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTheme(btn.getAttribute('data-theme-btn'));
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.ISOKA_I18N.setLang(btn.getAttribute('data-lang-btn'));
      });
    });

    // Mobile navigation drawer
    const menuToggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (menuToggle && drawer) {
      menuToggle.addEventListener('click', () => {
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        menuToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          drawer.hidden = true;
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Copy email
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const email = copyBtn.getAttribute('data-email') || '';
        const msg = global.ISOKA_I18N.t('contact.copied');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(() => showToast(msg)).catch(() => showToast(email));
        } else {
          showToast(email);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('isoka:langchange', () => {
      renderProjects();
      renderCv();
      renderStack();
    });

    initControls();
    setTheme(getSavedTheme());
    global.ISOKA_I18N.setLang(global.ISOKA_I18N.getSavedLang());

    if (global.ISOKA_TOTORO) global.ISOKA_TOTORO.initTotoroStage();
    if (global.ISOKA_AMBIENT) global.ISOKA_AMBIENT.initAmbientCanvas();
    initReveal();
  });
})(window);
