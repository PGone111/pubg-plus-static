/* Player page static interactions: platform tab switching + input focus/clear (no backend calls) */
(function () {
  var tabs = document.querySelectorAll('.platform-tab');
  var indicator = document.querySelector('.platform-indicator');
  var field = document.querySelector('.search-field');
  var input = document.querySelector('.field-input input');
  var clearBtn = document.querySelector('.field-clear');

  function moveIndicator(tab) {
    if (!indicator || !tab) return;
    indicator.style.width = tab.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      moveIndicator(tab);
    });
  });

  // position indicator on load for the active tab
  var active = document.querySelector('.platform-tab.active');
  if (active) moveIndicator(active);
  window.addEventListener('resize', function () {
    var a = document.querySelector('.platform-tab.active');
    if (a) moveIndicator(a);
  });

  // input focus state + clear button visibility
  if (field && input) {
    input.addEventListener('focus', function () { field.classList.add('is-focused'); });
    input.addEventListener('blur', function () { field.classList.remove('is-focused'); });
    input.addEventListener('input', function () {
      if (clearBtn) clearBtn.classList.toggle('is-visible', input.value.length > 0);
    });
  }
  if (clearBtn && input) {
    clearBtn.addEventListener('click', function () {
      input.value = '';
      clearBtn.classList.remove('is-visible');
      input.focus();
    });
  }
})();