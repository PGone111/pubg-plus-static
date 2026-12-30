const fs = require('fs');
const path = require('path');
const { page, ICON } = require('./build-pages.js');

const siteDir = path.join(__dirname, 'site');

/* ============================ MAP ============================ */
const MAP_NAMES = ['Erangel', 'Miramar', 'Sanhok', 'Karakin', 'Paramo', 'Vikendi', 'Taego', 'Deston', 'Rondo'];
const MAP_GROUPS = [
  { title: '基础点位', items: ['密室', '载具', '加油站', '自动贩卖机'] },
  { title: '资源点位', items: ['安全门', '刷新点', '空投'] },
  { title: '特殊点位', items: ['缆车', '渡轮', '信号塔'] },
];

const mapSidebar = `
<div class="map-sidebar" id="mapSidebar">
<div class="map-sidebar__title">选择地图</div>
<div class="map-toolbar">
<input type="text" class="map-search-input" placeholder="搜索点位" />
</div>
${MAP_GROUPS.map(g => `
<div class="map-poi-group">
<div class="map-poi-group-title">${g.title}</div>
${g.items.map(it => `<label class="map-poi-item"><input type="checkbox" checked> ${it}</label>`).join('')}
</div>`).join('')}
<div class="map-poi-group">
<div class="map-poi-group-title">地图列表</div>
${MAP_NAMES.map((n, i) => `<label class="map-poi-item"><input type="radio" name="mapsel" ${i === 0 ? 'checked' : ''}> ${n}</label>`).join('')}
</div>
</div>`;

const mapLabels = [
  { x: 30, y: 32, t: 'School' }, { x: 52, y: 24, t: 'Pochinki' }, { x: 71, y: 41, t: 'Georgopol' },
  { x: 44, y: 55, t: 'Mylta' }, { x: 63, y: 68, t: 'Rozhok' }, { x: 26, y: 72, t: 'Yasnaya' },
  { x: 80, y: 63, t: 'Novorepnoye' }, { x: 38, y: 84, t: 'Gornyy' },
];
const mapPins = [
  { x: 33, y: 36, t: '🚗' }, { x: 55, y: 28, t: '🔫' }, { x: 70, y: 45, t: '⛽' },
  { x: 46, y: 58, t: '🚪' }, { x: 62, y: 70, t: '🛒' }, { x: 28, y: 74, t: '🚁' },
  { x: 82, y: 66, t: '📡' }, { x: 40, y: 86, t: '🚗' },
];

const mapMain = `<div class="map-container">
${mapSidebar}
<div class="map-area">
<div class="map-canvas-mock"></div>
${mapLabels.map(l => `<span class="map-label" style="left:${l.x}%;top:${l.y}%">${l.t}</span>`).join('')}
${mapPins.map(p => `<span class="map-poi-pin" style="left:${p.x}%;top:${p.y}%">${p.t}</span>`).join('')}
<div class="map-zoom-ctrl"><button type="button" aria-label="放大">+</button><button type="button" aria-label="缩小">−</button></div>
<div class="bluezone-player">
<div class="info-bar">
<span class="info-phase">阶段 1</span>
<span class="info-state state-delay">延迟</span>
<div class="phase-progress"></div>
<span class="info-countdown">--:--</span>
</div>
<div class="controls-bar">
<i class="el-icon ctrl-icon" aria-hidden="true">${ICON.play}</i>
<div class="track-area">${[1,2,3,4,5,6,7,8,9,0].map((n, i) => `<span class="track-dot${i === 0 ? ' is-current' : ''}">${n}</span>`).join('')}</div>
<span class="ctrl-time">00:00</span>
<span class="ctrl-speed">1x</span>
</div>
</div>
</div>
</div>`;

page('map.html', '游戏地图 - PUBG 密室载具点位互动地图，迫击炮测距 | PUBG.PLUS',
  'PUBG 全点位交互式互动地图，十张地图查询载具、密室、贩卖机、加油站等点位，支持迫击炮测距与高低差计算刻度。',
  '游戏地图', mapMain, null);

/* ============================ ITEMS ============================ */
const CATEGORIES = ['全部', '角色', '武器', '载具', '表情与喷漆', 'PUBG ID卡', '功能性', '竞争者', '大厅', '未知'];
const HIGHLIGHTS = [
  { date: '2026-12-02', count: 213 },
  { date: '2026-11-04', count: 182 },
];
const RARITY_CLASS = { '传说': 'rarity-legendary', '史诗': 'rarity-epic', '稀有': 'rarity-rare', '特殊': 'rarity-special', '基础': 'rarity-basic' };
const SAMPLE_ITEMS = [
  { name: 'AKM 猛虎皮肤', rarity: '传说' }, { name: 'M416 冰川', rarity: '史诗' },
  { name: 'AWM 龙纹', rarity: '传说' }, { name: 'UMP45 街头', rarity: '稀有' },
  { name: 'Kar98k 森林', rarity: '特殊' }, { name: 'Groza 暗影', rarity: '史诗' },
  { name: 'SCAR-L 沙漠', rarity: '稀有' }, { name: 'M24 雪原', rarity: '传说' },
];

const itemsMain = `<div class="items-page">
<div class="page-head">
<h1 class="page-title">PUBG 皮肤图鉴</h1>
<button type="button" class="btn-ghost"><i class="el-icon">${ICON.globe}</i><span>语言与个性化</span></button>
</div>

<section class="items-highlights">
<div class="highlights-grid">
<div class="item-highlight-block pass-block">
<div class="item-highlight-head">生存通行证：节日闹剧</div>
<a class="pass-thumbs" href="items-standalone.html">${Array.from({ length: 6 }).map(() => '<span class="pass-thumb"></span>').join('')}</a>
</div>
${HIGHLIGHTS.map(h => `<button type="button" class="item-highlight-block is-link">
<span class="item-highlight-head"><span class="item-highlight-date">${h.date}</span><span class="item-highlight-count">${h.count} 件</span></span>
<span class="item-highlight-items">${Array.from({ length: 5 }).map(() => '<span class="pass-thumb"></span>').join('')}</span>
</button>`).join('')}
</div>
<button type="button" class="highlights-all"><i class="el-icon">${ICON.refresh}</i><span>全部更新</span></button>
</section>

<div class="category-nav">
<div class="category-row">
${CATEGORIES.map((c, i) => `<button type="button" class="category-chip${i === 0 ? ' is-active' : ''}">${c}</button>`).join('')}
</div>
</div>

<div class="items-filter">
<div class="filter-row">
<select class="filter-select"><option>品质</option><option>传说</option><option>史诗</option><option>稀有</option></select>
<select class="filter-select"><option>合集</option></select>
<select class="filter-select"><option>年份</option><option>2026</option><option>2025</option></select>
<select class="filter-select"><option>默认排序</option></select>
<button type="button" class="filter-clear">清除筛选</button>
<button type="button" class="filter-clear">更多筛选</button>
</div>
</div>

<div class="items-grid">
${SAMPLE_ITEMS.map(it => `<div class="item-card">
<div class="item-card-img"></div>
<div class="item-card-name">${it.name}</div>
<div class="item-card-rarity ${RARITY_CLASS[it.rarity]}">${it.rarity}</div>
</div>`).join('')}
</div>
</div>`;

page('items.html', '皮肤图鉴 - PUBG 全皮肤物品数据库 | PUBG.PLUS',
  'PUBG 皮肤图鉴，万级物品数据库资料，浏览所有物品与套装及其详细信息，支持多品质、类型、日期筛选。',
  '皮肤图鉴', itemsMain, null);

/* ============================ LEADERBOARD ============================ */
const LB_TABS = ['竞技模式', '爆破模式', '险境突围', '饥狂险境突围', '赏金行动', '星际乱斗', '星际乱斗：地狱之战'];
const FEATURED = [
  { name: 'L1ux1ansHeng', tier: '生存者', badge: '#1', badgeClass: 'badge-rank', rp: 7883, kd: 4.8, wr: '46%' },
  { name: 'Braveloner_King', tier: '生存者', badge: '均杀', badgeClass: 'badge-kd', rp: 4649, kd: 6.3, wr: '18%' },
  { name: '1mma_-', tier: '生存者', badge: '胜率', badgeClass: 'badge-wr', rp: 4484, kd: 5.3, wr: '83%' },
];
const BOARD_ROWS = [
  { rank: 1, name: 'L1ux1ansHeng', tier: '生存者', rp: 7883, games: 673, dmg: 592, wr: '46%', avgRank: 7.9, kd: 4.8 },
  { rank: 2, name: 'Twis_xmpln', tier: '生存者', rp: 7624, games: 307, dmg: 666, wr: '75%', avgRank: 3.4, kd: 5.7 },
  { rank: 3, name: 'WoLouX1aShi2bB', tier: '生存者', rp: 7336, games: 343, dmg: 655, wr: '69%', avgRank: 3.3, kd: 5.6 },
  { rank: 4, name: 'D0ntCry1ov3y0u', tier: '生存者', rp: 7106, games: 374, dmg: 475, wr: '64%', avgRank: 3.2, kd: 4.0 },
  { rank: 5, name: 'Y1504_-z1xuan', tier: '生存者', rp: 6277, games: 225, dmg: 529, wr: '53%', avgRank: 3.9, kd: 4.0 },
  { rank: 6, name: 'Cr9999999999999', tier: '生存者', rp: 6217, games: 189, dmg: 632, wr: '72%', avgRank: 3.8, kd: 5.3 },
  { rank: 7, name: 'YY42881_ChuJian', tier: '生存者', rp: 6008, games: 217, dmg: 596, wr: '61%', avgRank: 4.9, kd: 5.1 },
  { rank: 8, name: '0211OxO', tier: '生存者', rp: 5777, games: 223, dmg: 621, wr: '59%', avgRank: 3.9, kd: 5.0 },
  { rank: 9, name: 'laozhongy111', tier: '生存者', rp: 5735, games: 161, dmg: 616, wr: '64%', avgRank: 3.6, kd: 4.4 },
];
const RANK_INFO = [
  ['青铜', '&lt; 1400 RP'], ['白银', '1400 - 1799 RP'], ['黄金', '1800 - 2199 RP'],
  ['铂金', '2200 - 2499 RP'], ['钻石', '2500 - 2799 RP'], ['星钻', '2800 - 3099 RP'],
  ['皇冠', '3100 - 3399 RP'], ['ace', '3400 - 3699 RP'], ['生存者', '≥ 3700 RP'],
];

const lbMain = `<div class="leaderboard-page">
<h1 class="page-title">竞技排行</h1>
<div class="leaderboard-tabs">
${LB_TABS.map((t, i) => `<button type="button" class="lb-tab${i === 0 ? ' is-active' : ''}">${t}</button>`).join('')}
</div>

<div class="featured-strip">
${FEATURED.map(f => `<div class="featured-card">
<div class="featured-top">
<span class="featured-avatar"></span>
<span><span class="featured-name">${f.name}</span><br><span class="featured-tier">${f.tier}</span></span>
<span class="featured-badge ${f.badgeClass}">${f.badge}</span>
</div>
<div class="featured-stats"><span>RP<b>${f.rp}</b></span><span>均杀<b>${f.kd}</b></span><span>胜率<b>${f.wr}</b></span></div>
</div>`).join('')}
</div>

<div class="filter-bar">
<select class="filter-select"><option>44 赛季 (2026.11) (当前赛季)</option></select>
<select class="filter-select"><option>亚洲</option><option>东南亚</option><option>北美</option><option>欧洲</option><option>南美</option></select>
<select class="filter-select"><option>四排-TPP</option><option>四排-FPP</option><option>双排-TPP</option><option>单排-TPP</option></select>
<input type="text" class="map-search-input" placeholder="查找榜上玩家" style="max-width:220px">
<button type="button" class="btn-ghost" aria-label="刷新"><i class="el-icon">${ICON.refresh}</i></button>
</div>

<div class="board-alert">
<i class="el-icon">${ICON.info}</i>
<span>36赛季起，游戏模式选择由于段位合并导致不再可用。由于数据调整，「KDA」已统一替换为「平均淘汰（均杀）」。</span>
</div>

<table class="board-table">
<thead>
<tr><th>排名</th><th>玩家信息</th><th>RP</th><th>场次</th><th>场伤</th><th>胜率</th><th>均排</th><th>均杀</th></tr>
</thead>
<tbody>
${BOARD_ROWS.map(r => `<tr>
<td class="board-rank rank-${r.rank <= 3 ? r.rank : ''}">${r.rank}</td>
<td><div class="board-player"><span class="featured-avatar"></span><span><span class="board-player-name">${r.name}</span><br><span class="board-player-tier">${r.tier}</span></span></div></td>
<td class="td-rp">${r.rp}</td><td>${r.games}</td><td>${r.dmg}</td><td>${r.wr}</td><td>${r.avgRank}</td><td class="td-kd">${r.kd}</td>
</tr>`).join('')}
</tbody>
</table>

<div class="board-footer">
<span>数据时间: 2026/12/30 17:46</span>
<div class="board-pager">
<button type="button" class="page-btn">1</button>
<button type="button" class="page-btn is-active">2</button>
<button type="button" class="page-btn">3</button>
<button type="button" class="page-btn">4</button>
<button type="button" class="page-btn">5</button>
<span style="align-self:center;padding:0 6px">100/page</span>
</div>
</div>

<div class="ranked-info">
<b>竞技模式及排行榜说明</b><br>
${RANK_INFO.map(r => `${r[0]} <span style="color:#888">${r[1]}</span>`).join(' &nbsp;·&nbsp; ')}
</div>
</div>`;

page('leaderboard.html', '竞技排行 - PUBG 竞技模式排行榜，24小时实时更新 | PUBG.PLUS',
  'PUBG 竞技模式排行榜，支持亚洲、东南亚、北美、欧洲等服务器，数据每小时自动更新。',
  '竞技排行', lbMain, null);

/* ============================ REPLAY ============================ */
const replayMain = `<div class="replay-container">
<div class="import-page">
<div class="replay-tabs">
<button type="button" class="replay-tab is-active">普通对局</button>
<button type="button" class="replay-tab">电竞赛事</button>
</div>
<div class="import-icon"><i class="el-icon">${ICON.play}</i></div>
<div class="import-title">2D 回放 &amp; 对局回顾</div>
<div class="import-desc">查询战绩后，从对局详情进入回放；或直接导入离线遥测文件<br>玩家查询：前往玩家查询页面，查询战绩后从对局记录进入回放</div>
<div class="import-actions">
<a class="btn-yellow" href="player-standalone.html"><i class="el-icon">${ICON.search}</i><span>前往玩家查询页面</span></a>
<button type="button" class="btn-ghost"><i class="el-icon">${ICON.upload}</i><span>导入遥测文件</span></button>
</div>
<div class="import-drop">将 .telemetry 遥测文件拖拽到此处，或点击选择文件</div>
</div>
</div>`;

page('replay.html', '对局回放 - PUBG 2D回放，详细全局事件记录 | PUBG.PLUS',
  'PUBG 2D 回放与对局回顾，在网页即可直观查看游戏战斗细节与对局全局事件。',
  '对局回放', replayMain, null);

/* ============================ STATUS ============================ */
const PC_INFO = [
  ['运行状态', '<span class="status-ok"><span class="status-dot"></span>正常</span>'],
  ['连接状态', '<span class="status-ok"><span class="status-dot"></span>正常</span>'],
  ['客户端版本', '2612.1.2.7'],
  ['服务端版本', '2612-216'],
  ['更新时间', '2026/12/18 09:45'],
  ['资产服务', '<span class="status-ok"><span class="status-dot"></span>正常</span>'],
];
const CONSOLE_INFO = [
  ['运行状态', '<span class="status-ok"><span class="status-dot"></span>正常</span>'],
  ['客户端版本', '2612.2.1.19'],
  ['服务端版本', '2612-202'],
  ['更新时间', '2026/12/10 10:38'],
  ['资产服务器', '<span class="status-ok"><span class="status-dot"></span>正常</span>'],
];
const ROTATIONS = [
  { mode: 'AS 匹配竞技', map: 'Erangel', tag: 'Fixed' },
  { mode: 'AS 匹配竞技', map: 'Taego', tag: 'Fixed' },
  { mode: 'AS 匹配竞技', map: 'Sanhok', tag: 'Favored' },
  { mode: '爆破模式', map: 'Miramar', tag: 'Fixed' },
  { mode: '排位竞技', map: 'Vikendi', tag: 'Fixed' },
  { mode: '快速模式', map: 'Nusa', tag: 'Favored' },
];
const RANGES = ['48h', '7天', '1月', '1年', '5年', '全部'];

const statusMain = `<div class="status-page">
<div class="status-topbar">
<h1 class="page-title">PUBG服务器状态</h1>
<span class="meta-text">数据时间: 2026/12/30 18:04:18</span>
<div class="top-bar-right">
<span class="meta-text">自动刷新: 59s</span>
<label class="toolbar-check"><input type="checkbox" checked><span>OpenAPI</span></label>
<button type="button" class="btn-ghost" aria-label="帮助"><i class="el-icon">${ICON.info}</i></button>
<button type="button" class="btn-yellow"><i class="el-icon">${ICON.refresh}</i><span>刷新</span></button>
</div>
</div>

<div class="status-grid">
<div class="status-col">
<div class="section-block">
<div class="section-title">PC服务器状态</div>
<div class="info-list">
${PC_INFO.map(r => `<div class="info-row"><span class="info-key">${r[0]}</span><span class="info-val">${r[1]}</span></div>`).join('')}
</div>
</div>
<div class="section-block">
<div class="section-title">主机服务器状态</div>
<div class="info-list">
${CONSOLE_INFO.map(r => `<div class="info-row"><span class="info-key">${r[0]}</span><span class="info-val">${r[1]}</span></div>`).join('')}
</div>
</div>
</div>

<div class="status-col">
<div class="section-block">
<div class="trend-head">
<span class="trend-title">Steam 在线人数趋势</span>
<span class="trend-meta">当前在线 <b>384,868</b></span>
<span class="trend-meta">24h 峰值 <b>861,205</b></span>
<div class="trend-ranges">
${RANGES.map((r, i) => `<button type="button" class="range-chip${i === 0 ? ' is-active' : ''}">${r}</button>`).join('')}
</div>
</div>
<div class="chart-mock"><div class="chart-line"></div></div>
</div>

<div class="section-block">
<div class="map-rotation">
<div class="rotation-head"><span><b>44.2</b> Week 4</span><span>December 23</span><span style="margin-left:auto;color:#888">AS 匹配竞技</span></div>
<div class="rotation-grid">
${ROTATIONS.map(r => `<div class="rotation-card">
<div class="rotation-mode">${r.mode}</div>
<div class="rotation-map">${r.map}</div>
<span class="rotation-tag">${r.tag}</span>
</div>`).join('')}
</div>
</div>
</div>
</div>
</div>
</div>`;

page('status.html', '服务器状态 - PUBG 实时停机维护与地图轮换 | PUBG.PLUS',
  '实时查询 PUBG 服务器状态、维护信息、地图轮换与在线人数，支持状态变化通知。',
  '维护状态', statusMain, null);

/* ============================ HIDEOUT ============================ */
const POOL_TABS = ['全部', '黑货箱', '补给站', '典藏箱', '宝箱'];
const POOLS = [
  'THE SQUAD 物资', '童趣匠心 - 黑货箱', '暗影之主 - 黑货箱', 'IVE 物资', '萌系暴击 - 黑货箱',
  '宾利物资', '两面宿傩 - 黑货箱', '咒术回战物资', '格拉西亚物资', '火烈鸟 - 黑货箱',
];
const QUALITIES = [
  { name: '传说', cls: 'q-legendary', actual: '0%', expect: '2.5%' },
  { name: '史诗', cls: 'q-epic', actual: '0%', expect: '4%' },
  { name: '精英', cls: 'q-elite', actual: '0%', expect: '33.25%' },
  { name: '稀有', cls: 'q-rare', actual: '0%', expect: '26%' },
  { name: '特殊', cls: 'q-special', actual: '0%', expect: '24%' },
  { name: '基础', cls: 'q-basic', actual: '0%', expect: '10.25%' },
];

const hideoutMain = `<div class="hideout-container">
<div class="page-head">
<h1 class="page-title">PUBG 开箱模拟</h1>
<button type="button" class="btn-ghost" aria-label="通知" style="border-radius:50%;width:34px;height:34px;padding:0;justify-content:center"><i class="el-icon">${ICON.bell}</i></button>
</div>

<div class="hideout-layout">
<div class="pool-sidebar">
<div class="pool-head">选择奖池<span class="pool-count">108</span></div>
<div class="pool-tabs">
${POOL_TABS.map((t, i) => `<button type="button" class="pool-tab${i === 0 ? ' is-active' : ''}">${t}</button>`).join('')}
</div>
<input type="text" class="pool-search" placeholder="搜索奖池">
<div class="pool-list">
${POOLS.map((p, i) => `<div class="pool-item${i === 0 ? ' is-active' : ''}"><span class="pool-item-img"></span><span>${p}</span></div>`).join('')}
</div>
</div>

<div class="opening-area">
<div class="opening-header">
<div class="pool-brief">
<span class="pool-brief-img"></span>
<span><span class="pool-brief-name">THE SQUAD 物资</span><br><span class="pool-brief-sub">工坊 · 共 91 项物品</span></span>
</div>
<div class="opening-toolbar">
<label class="toolbar-check"><input type="checkbox"><span>跳过动画</span></label>
<button type="button" class="btn-ghost">图片无法加载?</button>
<button type="button" class="btn-ghost">模拟历史</button>
<button type="button" class="btn-ghost">查看概率</button>
<button type="button" class="btn-ghost">50</button>
</div>
</div>

<div class="stats-panel">
<div class="stats-head">开箱统计<span>仅供娱乐，与游戏内无任何实际关联。</span></div>
<div class="metric-grid">
<div class="metric-cell"><div class="metric-label">已开箱数</div><div class="metric-value">0</div></div>
<div class="metric-cell"><div class="metric-label">已花费 G-Coin</div><div class="metric-value">0</div></div>
<div class="metric-cell"><div class="metric-label">已花费 (悬停修改)</div><div class="metric-value">¥0.00</div></div>
<div class="metric-cell"><div class="metric-label">单次均价</div><div class="metric-value">—</div></div>
</div>

<div class="stats-head" style="margin-top:6px">品质统计</div>
<table class="quality-table">
<thead><tr><th>品质</th><th>实际</th><th>期望</th></tr></thead>
<tbody>
${QUALITIES.map((q, i) => `<tr>
<td><label class="quality-name"><input type="checkbox" class="quality-check" ${i === 0 ? 'checked' : ''}><span class="${q.cls}">${q.name}</span></label></td>
<td>0 &nbsp;${q.actual}</td><td>${q.expect}</td>
</tr>`).join('')}
</tbody>
</table>

<div class="stats-head" style="margin-top:10px">物品统计</div>
<div style="font-size:12px;color:var(--text-secondary);padding:8px 0">在「品质统计」勾选对应品质，即可显示其统计。</div>

<div class="stats-actions">
<button type="button" class="btn-yellow">开启1次 <small>250 G-Coin</small></button>
<button type="button" class="btn-yellow">开启10次 <small>2500 G-Coin</small></button>
<button type="button" class="btn-gray">重置统计</button>
</div>
</div>
</div>
</div>
</div>`;

page('hideout.html', '开箱模拟 - PUBG 黑货工坊补给站模拟器 | PUBG.PLUS',
  'PUBG 绝地求生黑货工坊与补给站开箱模拟器，无需消耗真实 G-Coin，支持黑货、工坊箱与补给站抽奖。',
  '开箱模拟', hideoutMain, null);

console.log('\nall 6 pages generated');