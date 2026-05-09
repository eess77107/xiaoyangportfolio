/* =========================================================
   Xiaoyang Gong — Portfolio · script.js
   - Theme toggle (light / dark) — updates CSS via class
   - Project filter (All / Consulting / Research) — updates page content
   - Tagline rotator on the homepage — updates content over time
   ========================================================= */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1) THEME TOGGLE
     - DOM query: document.getElementById('theme-toggle')
     - Event: click
     - Function updates: <body> class (CSS variables) + button text/aria
     ------------------------------------------------------------------ */
  const themeBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('theme-dark');
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', 'true');
        themeBtn.setAttribute('aria-label', 'Switch to light mode');
        themeBtn.textContent = '☀';
      }
    } else {
      document.body.classList.remove('theme-dark');
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', 'false');
        themeBtn.setAttribute('aria-label', 'Switch to dark mode');
        themeBtn.textContent = '☾';
      }
    }
  }

  function toggleTheme() {
    const isDark = document.body.classList.contains('theme-dark');
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('xg-theme', next); } catch (e) { /* ignore */ }
  }

  // Restore saved preference
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('xg-theme') || 'light'; } catch (e) {}
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  /* ------------------------------------------------------------------
     2) PROJECT FILTER (Projects page)
     - DOM queries: document.querySelectorAll('.filter-btn'),
                    document.querySelectorAll('.project')
     - Event: click on a filter button
     - Function updates: each .project's class (.is-hidden) and the
       buttons' .is-active state
     ------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards  = document.querySelectorAll('.project');

  function filterProjects(filter) {
    let shown = 0;
    projectCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      const match = (filter === 'all' || cat === filter);
      card.classList.toggle('is-hidden', !match);
      if (match) shown++;
    });

    filterButtons.forEach(b => {
      const isActive = (b.getAttribute('data-filter') === filter);
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Update count message (or create one if missing)
    let status = document.getElementById('filter-status');
    if (!status && filterButtons.length) {
      status = document.createElement('p');
      status.id = 'filter-status';
      status.className = 'sr-only';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      filterButtons[0].parentElement.appendChild(status);
    }
    if (status) status.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}.`;
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterProjects(btn.getAttribute('data-filter'));
    });
  });

  /* ------------------------------------------------------------------
     3) TAGLINE ROTATOR (Home page)
     - DOM query: document.getElementById('tagline')
     - Event: setInterval (DOM is the document)
     - Function updates: textContent of #tagline (page content)
     ------------------------------------------------------------------ */
  const tagline = document.getElementById('tagline');
  if (tagline) {
    const phrases = [
      "International Relations student turning research into <em>strategic recommendations</em>.",
      "Consultant who treats <em>data</em> like a first-class citizen.",
      "Forecaster betting on <em>base rates</em>, not on hot takes.",
      "Writer on <em>U.S.–China relations</em> for IR Insider."
    ];
    let i = 0;
    setInterval(() => {
      i = (i + 1) % phrases.length;
      // Fade transition via CSS opacity
      tagline.style.transition = 'opacity 0.35s ease';
      tagline.style.opacity = '0';
      setTimeout(() => {
        tagline.innerHTML = phrases[i];
        tagline.style.opacity = '1';
      }, 350);
    }, 4500);
  }

})();
