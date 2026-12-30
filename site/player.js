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

  // 查询校验：当前仅 Mrxiaofengliu 有战绩数据，其余昵称提示查询不到
  var KNOWN_PLAYER = 'Mrxiaofengliu';
  var submitBtn = document.querySelector('.field-submit');
  var errorBox = document.getElementById('queryError');
  var resultPage = document.querySelector('.player-result');

  function renderQueryError(title, desc) {
    if (!errorBox) return;
    errorBox.innerHTML = '';
    var alertEl = document.createElement('div');
    alertEl.className = 'el-alert el-alert--error is-light';
    alertEl.setAttribute('role', 'alert');
    alertEl.innerHTML =
      '<i class="el-icon el-alert__icon is-big"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 832a384 384 0 0 0 0-768 384 384 0 0 0 0 768m-48-176a48 48 0 1 1-96 0 48 48 0 0 1 96 0m-48-464a32 32 0 0 1 32 32v288a32 32 0 0 1-64 0V288a32 32 0 0 1 32-32"/></svg></i>' +
      '<div class="el-alert__content"><span class="el-alert__title"></span></div>';
    alertEl.querySelector('.el-alert__title').textContent = title;
    if (desc) {
      var descEl = document.createElement('p');
      descEl.className = 'el-alert__description';
      descEl.textContent = desc;
      alertEl.querySelector('.el-alert__content').appendChild(descEl);
    }
    errorBox.appendChild(alertEl);
    errorBox.hidden = false;
  }

  function clearQueryError() {
    if (!errorBox) return;
    errorBox.hidden = true;
    errorBox.innerHTML = '';
  }

  function submitQuery() {
    if (!input) return;
    var name = input.value.trim();
    if (!name) {
      renderQueryError('请输入玩家游戏昵称');
      return;
    }
    if (name.toLowerCase() !== KNOWN_PLAYER.toLowerCase()) {
      renderQueryError('未查询到该玩家', '请检查昵称是否正确后重试');
      if (resultPage) resultPage.classList.add('is-not-found');
      return;
    }
    clearQueryError();
    if (resultPage) {
      resultPage.classList.remove('is-not-found');
      input.value = KNOWN_PLAYER;
    } else {
      location.href = 'player-result-standalone.html';
    }
  }

  if (submitBtn) submitBtn.addEventListener('click', submitQuery);
  if (input) {
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') submitQuery();
    });
  }
})();