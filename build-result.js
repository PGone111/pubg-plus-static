const fs = require('fs');
const path = require('path');
const siteDir = 'site';

// Reuse sidebar from player.html (already has active=玩家查询 and local links)
const playerHtml = fs.readFileSync(path.join(siteDir, 'player.html'), 'utf8');
const sidebarMatch = playerHtml.match(/<aside class="sidebar"[\s\S]*?<\/aside>/);
if (!sidebarMatch) { console.log('sidebar not found'); process.exit(1); }
let sidebar = sidebarMatch[0];
const mobMatch = playerHtml.match(/<button class="mobile-menu-button"[\s\S]*?<\/button>/);
const mobBtn = mobMatch ? mobMatch[0] : '';

// Extract inlined logo SVG (with viewBox + class)
const logoMatch = playerHtml.match(/<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" version="1\.1" class="logo"[\s\S]*?<\/svg>/);
const logoSvg = logoMatch ? logoMatch[0] : '';
if (!logoSvg) { console.log('logo svg not found'); process.exit(1); }

// Icons
const iconStar = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M283.84 867.84 512 747.776l228.16 119.936a6.4 6.4 0 0 0 9.28-6.72l-43.52-254.08 184.512-179.904a6.4 6.4 0 0 0-3.52-10.88l-255.104-37.12L517.76 147.904a6.4 6.4 0 0 0-11.52 0L392.192 379.072l-255.104 37.12a6.4 6.4 0 0 0-3.52 10.88L318.08 606.976l-43.584 254.08a6.4 6.4 0 0 0 9.28 6.72z"/></svg>';
const iconLink = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M715.648 625.152 670.4 579.904l90.496-90.56c75.008-74.944 85.12-186.368 22.656-248.896-62.528-62.464-173.952-52.352-248.96 22.656L444.16 353.6l-45.248-45.248 90.496-90.496c100.032-99.968 251.968-110.08 339.456-22.656 87.488 87.488 77.312 239.424-22.656 339.456l-90.496 90.496zm-90.496 90.496-90.496 90.496C434.624 906.112 282.688 916.224 195.2 828.8c-87.488-87.488-77.312-239.424 22.656-339.456l90.496-90.496 45.248 45.248-90.496 90.56c-75.008 74.944-85.12 186.368-22.656 248.896 62.528 62.464 173.952 52.352 248.96-22.656l90.496-90.496zm0-362.048 45.248 45.248L398.848 670.4 353.6 625.152z"/></svg>';
const iconWarn = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 832a384 384 0 0 0 0-768 384 384 0 0 0 0 768m48-176a48 48 0 1 1-96 0 48 48 0 0 1 96 0m-48-464a32 32 0 0 1 32 32v288a32 32 0 0 1-64 0V288a32 32 0 0 1 32-32"/></svg>';

// Sample match data for Mrxiaofengliu (illustrative)
const matches = [
  { rank: 1, total: 16, victory: true, map: 'Erangel', type: '经典模式 · 入门', survive: '32:14', damage: 8420, kills: 12, time: '2026-12-29 21:43', tag: '最新对局' },
  { rank: 5, total: 16, victory: false, map: 'Miramar', type: '经典模式 · 进阶', survive: '24:07', damage: 3160, kills: 6, time: '2026-12-29 21:02', tag: '' },
  { rank: 12, total: 16, victory: false, map: 'Sanhok', type: '团队竞技 · 4v4', survive: '15:38', damage: 2210, kills: 4, time: '2026-12-28 22:15', tag: '' },
  { rank: 3, total: 16, victory: false, map: 'Taego', type: '经典模式 · 入门', survive: '28:51', damage: 4890, kills: 8, time: '2026-12-28 21:30', tag: '' },
  { rank: 8, total: 16, victory: false, map: 'Nusa', type: '快速模式 · 单排', survive: '19:22', damage: 1980, kills: 3, time: '2026-12-27 20:48', tag: '' },
];

function rankClass(rank) {
  if (rank === 1) return 'rank-first';
  if (rank <= 5) return 'rank-top5';
  if (rank <= 10) return 'rank-top10';
  return '';
}

const matchCards = matches.map(m => {
  const rankNum = m.rank === 1 ? '#1' : '#' + m.rank;
  return `<div class="match-item${m.victory ? ' victory' : ''}" data-tooltip-text="点击查看对局详情">
  ${m.tag ? `<span class="match-last-viewed latest-tag">${m.tag}</span>` : ''}
  <div class="match-rank">
    <div class="rank-number-container"><span class="rank-number ${rankClass(m.rank)}">${rankNum}</span><span class="rank-total">/${m.total}</span></div>
    <div class="match-time-small">${m.time}</div>
  </div>
  <div class="match-basic-info">
    <div class="match-map">${m.map}</div>
    <div class="match-type">${m.type}</div>
  </div>
  <div class="match-stats">
    <div class="match-stat-item survive-stat"><div class="match-stat-value">${m.survive}</div><div class="match-stat-label">生存时间</div></div>
    <div class="match-stat-item damage-stat"><div class="match-stat-value">${m.damage}</div><div class="match-stat-label">伤害</div></div>
    <div class="match-stat-item kill-stat"><div class="match-stat-value">${m.kills}</div><div class="match-stat-label">淘汰</div></div>
  </div>
</div>`;
}).join('\n');

// Team list for the latest match (illustrative)
const teamRows = [
  { name: 'Mrxiaofengliu', me: true, kills: 12, assists: 3, damage: 8420, survive: '32:14' },
  { name: 'ShadowStrike', me: false, kills: 8, assists: 5, damage: 5210, survive: '32:14' },
  { name: 'GhostRider', me: false, kills: 6, assists: 2, damage: 3980, survive: '32:14' },
  { name: 'NightHawk', me: false, kills: 4, assists: 6, damage: 2760, survive: '32:14' },
];
const teamGrid = teamRows.map(t => `<span class="member-name${t.me ? ' is-me' : ''}"><a class="member-link" href="player-result.html" target="_blank" rel="noopener noreferrer">${t.name}</a></span><span class="num-col">${t.kills}</span><span class="num-col assists-col">${t.assists}</span><span class="num-col">${t.damage}</span><span class="num-col">${t.survive}</span>`).join('\n');

const html = `<!doctype html>
<html lang="zh-CN" class="dark">
<head>
<meta charset="UTF-8" />
<meta name="author" content="PUBG.PLUS" />
<meta name="robots" content="index, follow" />
<link rel="icon" type="image/png" href="favicon.png" />
<meta name="theme-color" content="#121212" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="viewport" content="width=device-width,height=device-height,initial-scale=1.0,maximum-scale=1.0,user-scalable=no" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@100..900&display=swap" />
<link rel="stylesheet" crossorigin href="assets/vendor-ui.css" />
<link rel="stylesheet" crossorigin href="assets/style.css" />
<link rel="stylesheet" href="assets/player.css" />
<link rel="stylesheet" href="assets/player-result.css" />
<link rel="stylesheet" href="assets/static-fix.css" />
<meta name="description" content="PUBG.PLUS 战绩查询 - Mrxiaofengliu 的战绩数据。查询PUBG玩家封禁状态、历史战绩数据，支持生涯统计、2D回放等功能。" />
<meta name="keywords" content="PUBG,绝地求生,封禁查询,战绩查询,Mrxiaofengliu,PUBG.PLUS" />
<meta property="og:type" content="website" />
<meta property="og:title" content="Mrxiaofengliu - PUBG.PLUS 战绩查询" />
<meta property="og:description" content="Mrxiaofengliu 的 PUBG 战绩数据：生存等级、近期战绩、对局记录。" />
<meta property="og:url" content="https://pubg.plus/zh-CN/player" />
<meta property="og:locale" content="zh_CN" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="canonical" href="https://pubg.plus/zh-CN/player" />
<title>Mrxiaofengliu - PUBG.PLUS 战绩查询</title>
</head>
<body class="dark">
<div class="app-container">
${sidebar}
${mobBtn}
<main class="main-content">
<div class="player-page">
<div class="player-result">

<div class="result-search">
<div class="search-container">
<div class="search-toolbar">
<div class="platform-tabs">
<span class="platform-indicator" style="width:0;transform:translateX(0)"></span>
<button type="button" class="platform-tab active" data-platform="steam"><img src="img/platform-steam.png" alt="Steam" class="platform-icon"><span>Steam</span></button>
<button type="button" class="platform-tab" data-platform="kakao"><img src="img/platform-kakao.png" alt="Kakao" class="platform-icon"><span>Kakao</span></button>
<button type="button" class="platform-tab" data-platform="xbox"><img src="img/platform-xbox.png" alt="XBOX" class="platform-icon"><span>XBOX</span></button>
<button type="button" class="platform-tab" data-platform="psn"><img src="img/platform-psn.png" alt="PSN" class="platform-icon"><span>PSN</span></button>
</div>
</div>
<div class="player-search-bar">
<div class="search-field">
<button type="button" class="field-action" aria-label="历史记录"><i class="el-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 896a384 384 0 1 0 0-768 384 384 0 0 0 0 768m0 64a448 448 0 1 1 0-896 448 448 0 0 1 0 896"/><path fill="currentColor" d="M480 256a32 32 0 0 1 32 32v256a32 32 0 0 1-64 0V288a32 32 0 0 1 32-32"/><path fill="currentColor" d="M480 512h256q32 0 32 32t-32 32H480q-32 0-32-32t32-32"/></svg></i></button>
<div class="field-input"><input type="text" value="Mrxiaofengliu" placeholder="输入玩家游戏昵称" enterkeyhint="search" autocapitalize="off" autocorrect="off" spellcheck="false" /></div>
<button type="button" class="field-clear is-visible" aria-label="清空输入"><i class="el-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="m466.752 512-90.496-90.496a32 32 0 0 1 45.248-45.248L512 466.752l90.496-90.496a32 32 0 1 1 45.248 45.248L557.248 512l90.496 90.496a32 32 0 1 1-45.248 45.248L512 557.248l-90.496 90.496a32 32 0 0 1-45.248-45.248z"/><path fill="currentColor" d="M512 896a384 384 0 1 0 0-768 384 384 0 0 0 0 768m0 64a448 448 0 1 1 0-896 448 448 0 0 1 0 896"/></svg></i></button>
<button type="button" class="field-submit">查询</button>
</div>
</div>
</div>
</div>

<section class="player-hero">
<div class="hero-head">
<div class="hero-identity">
<img class="hero-platform" src="img/platform-steam.png" alt="steam">
<h1 class="hero-name" title="Mrxiaofengliu">Mrxiaofengliu</h1>
<div class="hero-actions">
<button type="button" class="hero-action-btn is-fav" aria-label="取消收藏"><i class="el-icon">${iconStar}</i></button>
<button type="button" class="hero-action-btn" aria-label="复制链接"><i class="el-icon">${iconLink}</i></button>
</div>
</div>
</div>
<div class="hero-meta">
<span class="hero-level"><img class="hero-tier" src="img/tier/tier4.png" alt=""><span>Lv.86</span><span class="hero-level-global">(92)</span></span>
<span class="hero-clan">公会 <span class="hero-clan-tag">[WKG]</span><span>WeKnowGaming</span><span>Lv.12</span><span>48人</span></span>
<span class="hero-join">入坑时间 2018-03</span>
</div>
<div class="hero-stats-area">
<dl class="hero-stats">
<div class="hero-stat is-primary"><dt>近14天活跃</dt><dd>128</dd></div>
<div class="hero-stat"><dt>总场次</dt><dd>3,842</dd></div>
<div class="hero-stat"><dt>满级进度</dt><dd>62.4%</dd></div>
</dl>
</div>
<span class="hero-update-time">更新时间 2026-12-30 14:20</span>
</section>

<div class="player-tabbar-shell">
<div class="tabbar-glass" aria-hidden="true"><span class="tabbar-glass__tint"></span><span class="tabbar-glass__blur tabbar-glass__blur--wide"></span><span class="tabbar-glass__blur tabbar-glass__blur--medium"></span><span class="tabbar-glass__blur tabbar-glass__blur--focused"></span></div>
<div class="el-tabs player-tabbar" role="tablist">
<div class="el-tabs__header" role="tablist">
<div class="el-tabs__nav-wrap">
<div class="el-tabs__nav-scroll">
<div class="el-tabs__nav" role="tablist" style="transform:none">
<span class="el-tabs__active-bar" style="width:56px;transform:translateX(0)"></span>
<button type="button" class="el-tabs__item is-active" role="tab" aria-selected="true" data-tab="info">概览</button>
<button type="button" class="el-tabs__item" role="tab" aria-selected="false" data-tab="season">赛季</button>
<button type="button" class="el-tabs__item" role="tab" aria-selected="false" data-tab="lifetime">统计</button>
<button type="button" class="el-tabs__item" role="tab" aria-selected="false" data-tab="statistics">精通</button>
<button type="button" class="el-tabs__item" role="tab" aria-selected="false" data-tab="recentStats">战绩</button>
</div>
</div>
</div>
</div>
<div class="el-tabs__content">
<div class="el-tab-pane" role="tabpanel" data-pane="info" style="display:block">
<div class="player-tab-content">

<div class="player-panel">
<div class="section-head">
<h2 class="section-title">最新对局</h2>
</div>
<div class="match-list">
${matchCards.split('\n')[0]}
</div>
<div class="team-head">
<span class="team-title">所在队伍</span>
<span class="victory-tag">吃鸡</span>
<span>淘汰 30</span>
<span>伤害 20370</span>
</div>
<div class="team-grid">
<span class="team-col-head">玩家</span><span class="team-col-head">淘汰</span><span class="team-col-head assists-col">助攻</span><span class="team-col-head">伤害</span><span class="team-col-head">生存</span>
${teamGrid}
</div>
</div>

<div class="player-panel">
<div class="section-head">
<h2 class="section-title">生存等级</h2>
<div class="section-actions"><button type="button" class="section-btn">查看精通</button></div>
</div>
<div class="level-body">
<div class="level-main">
<div class="level-row">
<div class="level-current"><img class="level-tier" src="img/tier/tier4.png" alt=""><span class="level-value">Lv.86</span></div>
<span class="level-next">下一级 Lv.87</span>
</div>
<div class="level-progress">
<div class="progress-outer"><div class="progress-inner"><div class="progress-bar" style="width:62.4%"></div></div></div>
</div>
<div class="level-meta"><span>5,236,400 / 8,999,000 经验</span><span>还差 3,762,600 经验</span></div>
</div>
</div>
</div>

<div class="player-panel">
<div class="section-head">
<h2 class="section-title">近期战绩</h2>
<div class="section-actions"><button type="button" class="section-btn">查看战绩</button></div>
</div>
<p class="recent-summary">近 10 场对局<span class="valid-count">8 场计入统计</span></p>
<dl class="stat-grid">
<div class="stat-item is-primary"><dt>对局</dt><dd>10</dd></div>
<div class="stat-item is-primary"><dt>胜率</dt><dd>30.0%</dd></div>
<div class="stat-item is-primary"><dt>平均淘汰</dt><dd>5.6</dd></div>
<div class="stat-item is-primary"><dt>平均伤害</dt><dd>3,420</dd></div>
<div class="stat-item"><dt>平均排名</dt><dd>6.3</dd></div>
<div class="stat-item"><dt>平均存活</dt><dd>24:12</dd></div>
</dl>
<div class="match-list recent-list">
${matchCards.split('\n').slice(1).join('\n')}
</div>
<div class="match-more"><button type="button" class="section-btn">查看更多战绩</button></div>
</div>

</div>
</div>
</div>
</div>

</div>
</div>
</main>
</div>
<script src="app.js"></script>
<script src="player.js"></script>
<script src="player-result.js"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(siteDir, 'player-result.html'), html);
console.log('player-result.html written:', fs.statSync(path.join(siteDir, 'player-result.html')).size, 'bytes');