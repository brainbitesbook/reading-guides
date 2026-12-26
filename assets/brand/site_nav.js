(function initBrainBitesSiteNav() {
  var nav = document.getElementById('bb-site-nav');
  if (!nav) return;

  var backdrop = document.getElementById('bb-nav-backdrop');
  var moreBtn = nav.querySelector('[data-bb-more-btn]');
  var morePanel = document.getElementById('bb-nav-more-panel');
  var jumpBtn = nav.querySelector('[data-bb-jump-btn]');
  var jumpPanel = document.getElementById('bb-nav-jump-panel');
  var topBtn = nav.querySelector('[data-bb-top]');

  function closeAll() {
    if (morePanel) morePanel.classList.remove('open');
    if (jumpPanel) jumpPanel.classList.remove('open');
    if (moreBtn) moreBtn.setAttribute('aria-expanded', 'false');
    if (jumpBtn) jumpBtn.setAttribute('aria-expanded', 'false');
    if (backdrop) backdrop.classList.remove('open');
  }

  function togglePanel(btn, panel) {
    if (!btn || !panel) return;
    var willOpen = !panel.classList.contains('open');
    closeAll();
    if (willOpen) {
      panel.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      if (backdrop) backdrop.classList.add('open');
    }
  }

  if (moreBtn && morePanel) {
    moreBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      togglePanel(moreBtn, morePanel);
    });
  }

  if (jumpBtn && jumpPanel) {
    jumpBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      togglePanel(jumpBtn, jumpPanel);
    });
  }

  if (topBtn) {
    topBtn.addEventListener('click', function() {
      closeAll();
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    });
  }

  nav.querySelectorAll('[data-bb-panel-close]').forEach(function(el) {
    el.addEventListener('click', closeAll);
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeAll);
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeAll();
  });

  // Close panels on link click; handle in-page help guide toggle cleanly
  nav.querySelectorAll('.bb-nav-menu-link, .bb-nav-jump-pill').forEach(function(link) {
    link.addEventListener('click', function(e) {
      if (link.getAttribute('data-bb-help-link') === '1' && typeof window.toggleBrainBitesHelp === 'function') {
        var box = document.getElementById('shared-help-guide');
        if (box) {
          e.preventDefault();
          closeAll();
          window.toggleBrainBitesHelp(true);
          return;
        }
      }
      closeAll();
    });
  });

  // Smoothly position #search-input on index without popping mobile keyboard
  function handleSearchHash() {
    if (window.location.hash !== '#search-input') return;
    var el = document.getElementById('search-input');
    if (!el) return;
    setTimeout(function() {
      try {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch (e) {
        el.scrollIntoView();
      }
    }, 80);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleSearchHash);
  } else {
    handleSearchHash();
  }
  window.addEventListener('hashchange', handleSearchHash);
})();
