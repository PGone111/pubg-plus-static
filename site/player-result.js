/* Player result page interactions: tab switching (no backend calls) */
(function () {
  var tabs = document.querySelectorAll('.el-tabs__item[data-tab]');
  var panes = document.querySelectorAll('.el-tab-pane[data-pane]');
  var bar = document.querySelector('.el-tabs__active-bar');

  function activate(tab) {
    var name = tab.getAttribute('data-tab');
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panes.forEach(function (p) {
      p.style.display = p.getAttribute('data-pane') === name ? 'block' : 'none';
    });
    if (bar) {
      bar.style.width = tab.offsetWidth + 'px';
      bar.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { activate(tab); });
  });

  // position active bar on load
  var active = document.querySelector('.el-tabs__item.is-active');
  if (active) activate(active);
  window.addEventListener('resize', function () {
    var a = document.querySelector('.el-tabs__item.is-active');
    if (a) activate(a);
  });
})();

/* Recent match list: load older sample matches when "查看更多战绩" is clicked */
(function () {
  var list = document.querySelector('.match-list.recent-list');
  var button = document.querySelector('.match-more .section-btn');
  if (!list || !button) return;

  var BATCH_SIZE = 5;
  // 模拟数据：覆盖 2026-12-25 至 2026-12-17（避开周六 12-26、12-19），时间集中在 19:00-23:00
  var extraMatches = [
    { rank: 19, teams: 25, map: '艾伦格', bg: 'erangel', type: '匹配 · 四排-TPP', survive: '07:40', damage: 266, kills: 1, time: '12-25 21:13' },
    { rank: 21, teams: 26, map: '艾伦格', bg: 'erangel', type: '匹配 · 四排-TPP', survive: '06:30', damage: 93, kills: 0, time: '12-25 20:48' },
    { rank: 22, teams: 26, map: '泰戈', bg: 'taego', type: '匹配 · 四排-TPP', survive: '04:38', damage: 37, kills: 0, time: '12-25 19:55' },
    { rank: 13, teams: 26, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '12:51', damage: 342, kills: 1, time: '12-24 20:11' },
    { rank: 6, teams: 26, map: '艾伦格', bg: 'erangel', type: '匹配 · 四排-TPP', survive: '20:57', damage: 418, kills: 4, time: '12-24 19:39' },
    { rank: 23, teams: 26, map: '艾伦格', bg: 'erangel', type: '匹配 · 四排-TPP', survive: '04:04', damage: 66, kills: 0, time: '12-24 19:03' },
    { rank: 16, teams: 26, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '11:11', damage: 51, kills: 0, time: '12-23 20:00' },
    { rank: 18, teams: 25, map: '艾伦格', bg: 'erangel', type: '匹配 · 四排-TPP', survive: '08:23', damage: 281, kills: 1, time: '12-23 19:36' },
    { rank: 6, teams: 18, map: '帕拉莫', bg: 'paramo', type: '匹配 · 四排-TPP', survive: '01:52', damage: 213, kills: 1, time: '12-23 19:33' },
    { rank: 7, teams: 26, map: '艾伦格', bg: 'erangel', type: '匹配 · 四排-TPP', survive: '22:32', damage: 450, kills: 3, time: '12-22 21:54' },
    { rank: 17, teams: 25, map: '泰戈', bg: 'taego', type: '匹配 · 四排-TPP', survive: '09:06', damage: 88, kills: 0, time: '12-22 21:36' },
    { rank: 8, teams: 25, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '17:17', damage: 43, kills: 0, time: '12-21 20:47' },
    { rank: 8, teams: 25, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '16:33', damage: 303, kills: 3, time: '12-21 19:50' },
    { rank: 6, teams: 25, map: '艾伦格', bg: 'erangel', type: '匹配 · 四排-TPP', survive: '20:32', damage: 378, kills: 3, time: '12-21 19:06' },
    { rank: 24, teams: 25, map: '泰戈', bg: 'taego', type: '匹配 · 四排-TPP', survive: '02:17', damage: 135, kills: 0, time: '12-20 21:40' },
    { rank: 23, teams: 25, map: '泰戈', bg: 'taego', type: '匹配 · 四排-TPP', survive: '03:09', damage: 26, kills: 0, time: '12-20 20:51' },
    { rank: 9, teams: 26, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '17:08', damage: 116, kills: 0, time: '12-20 20:07' },
    { rank: 10, teams: 17, map: '帕拉莫', bg: 'paramo', type: '匹配 · 四排-TPP', survive: '18:25', damage: 45, kills: 0, time: '12-18 21:09' },
    { rank: 10, teams: 17, map: '帕拉莫', bg: 'paramo', type: '匹配 · 四排-TPP', survive: '07:42', damage: 45, kills: 0, time: '12-18 20:59' },
    { rank: 10, teams: 17, map: '帕拉莫', bg: 'paramo', type: '匹配 · 四排-TPP', survive: '26:37', damage: 45, kills: 0, time: '12-18 20:19' },
    { rank: 26, teams: 26, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '14:52', damage: 46, kills: 0, time: '12-18 20:01' },
    { rank: 26, teams: 26, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '08:16', damage: 46, kills: 0, time: '12-18 19:49' },
    { rank: 26, teams: 26, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '21:08', damage: 46, kills: 0, time: '12-18 19:19' },
    { rank: 11, teams: 18, map: '帕拉莫', bg: 'paramo', type: '匹配 · 四排-TPP', survive: '15:05', damage: 36, kills: 0, time: '12-17 21:59' },
    { rank: 11, teams: 18, map: '帕拉莫', bg: 'paramo', type: '匹配 · 四排-TPP', survive: '17:33', damage: 36, kills: 0, time: '12-17 21:39' },
    { rank: 11, teams: 18, map: '帕拉莫', bg: 'paramo', type: '匹配 · 四排-TPP', survive: '22:47', damage: 36, kills: 0, time: '12-17 21:10' },
    { rank: 11, teams: 18, map: '帕拉莫', bg: 'paramo', type: '匹配 · 四排-TPP', survive: '24:18', damage: 36, kills: 0, time: '12-17 20:39' },
    { rank: 4, teams: 26, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '06:03', damage: 542, kills: 3, time: '12-17 19:52' },
    { rank: 3, teams: 26, map: '萨诺', bg: 'sanhok', type: '匹配 · 四排-TPP', survive: '19:56', damage: 547, kills: 4, time: '12-17 19:22' }
  ];

  var MAP_BG = {
    erangel: 'https://assets-cdn.pubg.plus/assets/player/map/mini-banner/Baltic_Main.webp',
    paramo: 'https://assets-cdn.pubg.plus/assets/player/map/mini-banner/Chimera_Main.webp',
    sanhok: 'https://assets-cdn.pubg.plus/assets/player/map/mini-banner/Savage_Main.webp',
    taego: 'https://assets-cdn.pubg.plus/assets/player/map/mini-banner/Tiger_Main.webp'
  };

  function rankClass(rank) {
    if (rank === 1) return 'rank-first';
    if (rank <= 5) return 'rank-top5';
    if (rank <= 10) return 'rank-top10';
    return '';
  }

  function cardHtml(m) {
    return '<div class="match-item" data-tooltip-text="点击查看对局详情" style="background-image:url(\'' + MAP_BG[m.bg] + '\')">' +
      '<div class="match-rank">' +
        '<div class="rank-number-container"><span class="rank-number ' + rankClass(m.rank) + '">#' + m.rank + '</span><span class="rank-parens">(' + m.teams + ')</span></div>' +
        '<div class="rank-total-line">(' + (m.teams - 1) + ')</div>' +
        '<div class="match-time-small">' + m.time + '</div>' +
      '</div>' +
      '<div class="match-basic-info">' +
        '<div class="match-map">' + m.map + '</div>' +
        '<div class="match-type">' + m.type + '</div>' +
      '</div>' +
      '<div class="match-stats">' +
        '<div class="match-stat-item survive-stat"><div class="match-stat-value">' + m.survive + '</div><div class="match-stat-label">存活</div></div>' +
        '<div class="match-stat-item damage-stat"><div class="match-stat-value">' + m.damage + '</div><div class="match-stat-label">伤害</div></div>' +
        '<div class="match-stat-item kill-stat"><div class="match-stat-value">' + m.kills + '</div><div class="match-stat-label">淘汰</div></div>' +
      '</div>' +
    '</div>';
  }

  var loaded = 0;
  var lastGroup = list.lastElementChild;
  button.addEventListener('click', function () {
    if (loaded >= extraMatches.length) return;
    // 每批至少 5 条，并尽量按日期整组加载，避免同一天被拆到两次点击
    var end = Math.min(loaded + BATCH_SIZE, extraMatches.length);
    while (end < extraMatches.length && extraMatches[end].time.slice(0, 5) === extraMatches[end - 1].time.slice(0, 5)) end++;
    var batch = extraMatches.slice(loaded, end);
    loaded = end;
    batch.forEach(function (m) {
      var label = m.time.slice(0, 5);
      if (!lastGroup || lastGroup.className !== 'match-date-group' || lastGroup.firstElementChild.textContent !== label) {
        lastGroup = document.createElement('div');
        lastGroup.className = 'match-date-group';
        var labelEl = document.createElement('div');
        labelEl.className = 'match-date-label';
        labelEl.textContent = label;
        lastGroup.appendChild(labelEl);
        list.appendChild(lastGroup);
      }
      var tmp = document.createElement('div');
      tmp.innerHTML = cardHtml(m);
      lastGroup.appendChild(tmp.firstElementChild);
    });
    if (loaded >= extraMatches.length) {
      button.disabled = true;
      button.textContent = '已加载全部战绩';
    }
  });
})();