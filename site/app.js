/* Static replica interactions: sidebar collapse + mobile menu toggle (no backend calls) */
(function () {
  var KEY = 'sidebar-collapsed';
  var sidebar = document.getElementById('sidebar');
  var btn = document.getElementById('collapseBtn');
  var mobileBtn = document.getElementById('mobileMenuBtn');
  var mql = window.matchMedia('(min-width: 769px)');

  function isCollapsed() {
    return sidebar.classList.contains('collapsed');
  }

  // restore persisted collapse state (desktop only)
  try {
    if (localStorage.getItem(KEY) === '1' && mql.matches) {
      sidebar.classList.add('collapsed');
      document.body.classList.add('sidebar-collapsed');
    }
  } catch (e) { /* ignore */ }

  if (btn) {
    btn.addEventListener('click', function () {
      var collapsed = !isCollapsed();
      sidebar.classList.toggle('collapsed', collapsed);
      document.body.classList.toggle('sidebar-collapsed', collapsed);
      try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) { /* ignore */ }
    });
  }

  if (mobileBtn) {
    mobileBtn.addEventListener('click', function () {
      sidebar.classList.toggle('mobile-open');
      document.body.classList.toggle('sidebar-open');
    });
  }

  // close mobile sidebar when a menu item is clicked
  sidebar.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.menu-item') && window.innerWidth <= 768) {
      sidebar.classList.remove('mobile-open');
      document.body.classList.remove('sidebar-open');
    }
  });
})();