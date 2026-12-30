const fs = require('fs');
const path = require('path');
const siteDir = 'site';

// Read extracted sidebar / mobile button / logo from standalone
const sidebar = fs.readFileSync('sidebar-extract.html', 'utf8');
const mobBtn = fs.readFileSync('mobbtn-extract.html', 'utf8');
const logoSvg = fs.readFileSync('logo-extract.html', 'utf8');

// Icons for search bar
const iconClock = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 896a384 384 0 1 0 0-768 384 384 0 0 0 0 768m0 64a448 448 0 1 1 0-896 448 448 0 0 1 0 896"/><path fill="currentColor" d="M480 256a32 32 0 0 1 32 32v256a32 32 0 0 1-64 0V288a32 32 0 0 1 32-32"/><path fill="currentColor" d="M480 512h256q32 0 32 32t-32 32H480q-32 0-32-32t32-32"/></svg>';
const iconClear = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="m466.752 512-90.496-90.496a32 32 0 0 1 45.248-45.248L512 466.752l90.496-90.496a32 32 0 1 1 45.248 45.248L557.248 512l90.496 90.496a32 32 0 1 1-45.248 45.248L512 557.248l-90.496 90.496a32 32 0 0 1-45.248-45.248z"/><path fill="currentColor" d="M512 896a384 384 0 1 0 0-768 384 384 0 0 0 0 768m0 64a448 448 0 1 1 0-896 448 448 0 0 1 0 896"/></svg>';
const iconWarn = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256m0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4"/><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 832a384 384 0 0 0 0-768 384 384 0 0 0 0 768m48-176a48 48 0 1 1-96 0 48 48 0 0 1 96 0m-48-464a32 32 0 0 1 32 32v288a32 32 0 0 1-64 0V288a32 32 0 0 1 32-32"/></svg>';

// Platform tabs (reused)
function platformTabs(activeId) {
  const platforms = [
    { id: 'steam', label: 'Steam' },
    { id: 'kakao', label: 'Kakao' },
    { id: 'xbox', label: 'XBOX' },
    { id: 'psn', label: 'PSN' },
  ];
  return platforms.map(p =>
    '<button type="button" class="platform-tab' + (p.id === activeId ? ' active' : '') + '" data-platform="' + p.id + '"><img src="img/platform-' + p.id + '.png" alt="' + p.label + '" class="platform-icon"><span>' + p.label + '</span></button>'
  ).join('\n');
}

// ===== player.html (search page) =====
const playerHtml = `<!doctype html>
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
<link rel="stylesheet" href="assets/static-fix.css" />
<meta name="description" content="PUBG.PLUS 战绩查询 - 数据源自官方API。查询PUBG玩家封禁状态、历史战绩数据，支持生涯统计、2D回放等功能。" />
<meta name="keywords" content="PUBG,绝地求生,封禁查询,战绩查询,PUBG.PLUS,PUBG加加,PUBG++,pubgstats,pubgplus" />
<meta property="og:type" content="website" />
<meta property="og:title" content="PUBG.PLUS 战绩查询 - 数据源自官方API" />
<meta property="og:description" content="PUBG.PLUS 战绩查询 - 数据源自官方API。查询PUBG玩家封禁状态、历史战绩数据。" />
<meta property="og:url" content="https://pubg.plus/zh-CN/player" />
<meta property="og:locale" content="zh_CN" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="canonical" href="https://pubg.plus/zh-CN/player" />
<title>PUBG.PLUS 战绩查询 - 数据源自官方API</title>
</head>
<body class="dark">
<div class="app-container">
${sidebar}
${mobBtn}
<main class="main-content">
<div class="player-page">
<div class="player-container empty-state">
<div class="search-wrapper centered">
<div class="logo-container">
${logoSvg}
<h2 class="subtitle">玩家查询 &amp; 战绩数据</h2>
</div>
<div class="search-container">
<div class="search-toolbar">
<div class="platform-tabs">
<span class="platform-indicator" style="width:0;transform:translateX(0)"></span>
${platformTabs('steam')}
</div>
</div>
<div class="player-search-bar">
<div class="search-field">
<button type="button" class="field-action" aria-label="历史记录"><i class="el-icon">${iconClock}</i></button>
<div class="field-input"><input type="text" placeholder="输入玩家游戏昵称" enterkeyhint="search" autocapitalize="off" autocorrect="off" spellcheck="false" /></div>
<button type="button" class="field-clear" aria-label="清空输入"><i class="el-icon">${iconClear}</i></button>
<button type="button" class="field-submit">查询</button>
</div>
</div>
</div>
</div>
<div class="search-tips">
<div class="tips-card">
<div class="tips-header">
<i class="el-icon">${iconWarn}</i>
<h3>小提示</h3>
</div>
<div class="tips-content">
<ul>
<li>点击左侧时钟图标可打开历史记录及收藏列表</li>
<li>遇到问题？请前往关于-&gt;问题反馈表单进行反馈</li>
<li>图片或其他资源无法加载？<button type="button" class="tips-link">【点击此处】</button>切换服务器</li>
</ul>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
<script src="app.js"></script>
<script src="player.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(siteDir, 'player.html'), playerHtml);
console.log('player.html:', fs.statSync(path.join(siteDir, 'player.html')).size, 'bytes');

// ===== index.html (home page) =====
// Feature cards + hero + announcements (from original home)
const iconSearch = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704"/></svg>';
const iconMap = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M800 416a288 288 0 1 0-576 0c0 118.144 94.528 272.128 288 456.576C705.472 688.128 800 534.144 800 416M512 960C277.312 746.688 160 565.312 160 416a352 352 0 0 1 704 0c0 149.312-117.312 330.688-352 544"/><path fill="currentColor" d="M512 448a64 64 0 1 0 0-128 64 64 0 0 0 0 128m0 64a128 128 0 1 1 0-256 128 128 0 0 1 0 256m345.6 192L960 960H672v-64H352v64H64l102.4-256zm-68.928 0H235.328l-76.8 192h706.944z"/></svg>';
const iconCollection = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M192 736h640V128H256a64 64 0 0 0-64 64zm64-672h608a32 32 0 0 1 32 32v672a32 32 0 0 1-32 32H160l-32 57.536V192A128 128 0 0 1 256 64"/><path fill="currentColor" d="M240 800a48 48 0 1 0 0 96h592v-96zm0-64h656v160a64 64 0 0 1-64 64H240a112 112 0 0 1 0-224m144-608v250.88l96-76.8 96 76.8V128zm-64-64h320v381.44a32 32 0 0 1-51.968 24.96L480 384l-108.032 86.4A32 32 0 0 1 320 445.44z"/></svg>';
const iconTrophy = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M480 896V702.08A256.256 256.256 0 0 1 264.064 512h-32.64a96 96 0 0 1-91.968-68.416L93.632 290.88a76.8 76.8 0 0 1 73.6-98.88H256V96a32 32 0 0 1 32-32h448a32 32 0 0 1 32 32v96h88.768a76.8 76.8 0 0 1 73.6 98.88L884.48 443.52A96 96 0 0 1 792.576 512h-32.64A256.256 256.256 0 0 1 544 702.08V896h128a32 32 0 1 1 0 64H352a32 32 0 1 1 0-64zm224-448V128H320v320a192 192 0 1 0 384 0m64 0h24.576a32 32 0 0 0 30.656-22.784l45.824-152.768A12.8 12.8 0 0 0 856.768 256H768zm-512 0V256h-88.768a12.8 12.8 0 0 0-12.288 16.448l45.824 152.768A32 32 0 0 0 231.424 448z"/></svg>';
const iconVideo = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 832a384 384 0 0 0 0-768 384 384 0 0 0 0 768m-48-247.616L668.608 512 464 375.616zm10.624-342.656 249.472 166.336a48 48 0 0 1 0 79.872L474.624 718.272A48 48 0 0 1 400 678.336V345.6a48 48 0 0 1 74.624-39.936z"/><path fill="currentColor" d="M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352m0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288zm0 64a224 224 0 1 1 0 448 224 224 0 0 1 0-448m0 64a160.192 160.192 0 0 0-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160"/></svg>';
const iconMonitor = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M544 768v128h192a32 32 0 1 1 0 64H288a32 32 0 1 1 0-64h192V768H192A128 128 0 0 1 64 640V256a128 128 0 0 1 128-128h640a128 128 0 0 1 128 128v384a128 128 0 0 1-128 128zM192 192a64 64 0 0 0-64 64v384a64 64 0 0 0 64 64h640a64 64 0 0 0 64-64V256a64 64 0 0 0-64-64z"/><path fill="currentColor" d="M176 416a112 112 0 1 1 0 224 112 112 0 0 1 0-224m336 0a112 112 0 1 1 0 224 112 112 0 0 1 0-224m336 0a112 112 0 1 1 0 224 112 112 0 0 1 0-224"/></svg>';
const iconBag = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M704 320v96a32 32 0 0 1-32 32h-32V320H384v128h-32a32 32 0 0 1-32-32v-96H192v576h640V320zm-384-64a192 192 0 1 1 384 0h160a32 32 0 0 1 32 32v640a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V288a32 32 0 0 1 32-32zm64 0h256a128 128 0 1 0-256 0"/></svg>';
const iconArrow = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M340.864 149.312a30.592 30.592 0 0 0 0 42.752L652.736 512 340.864 831.872a30.592 30.592 0 0 0 0 42.752 29.12 29.12 0 0 0 41.728 0L714.24 534.336a32 32 0 0 0 0-44.672L382.592 149.376a29.12 29.12 0 0 0-41.728 0z"/></svg>';
const iconBell = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 64a64 64 0 0 1 64 64v64H448v-64a64 64 0 0 1 64-64"/><path fill="currentColor" d="M256 768h512V448a256 256 0 1 0-512 0zm256-640a320 320 0 0 1 320 320v384H192V448a320 320 0 0 1 320-320"/><path fill="currentColor" d="M96 768h832q32 0 32 32t-32 32H96q-32 0-32-32t32-32m352 128h128a64 64 0 0 1-128 0"/></svg>';

const cards = [
  { icon: iconSearch, href: 'player.html', title: '玩家查询', desc: '查找玩家并查询战绩数据' },
  { icon: iconMap, href: '404.html', title: '游戏地图', desc: '迫击炮测距及密室点位互动地图' },
  { icon: iconCollection, href: '404.html', title: '皮肤图鉴', desc: '全皮肤物品图鉴数据库' },
  { icon: iconTrophy, href: '404.html', title: '竞技排行', desc: '查看竞技模式排行榜与数据' },
  { icon: iconVideo, href: '404.html', title: '对局回放', desc: '查看对局回放与赛事数据' },
  { icon: iconMonitor, href: '404.html', title: '维护状态', desc: '实时游戏服务器运行与维护状态' },
  { icon: iconBag, href: '404.html', title: '开箱模拟', desc: '模拟藏身处与工坊开箱' },
];
const cardsHtml = cards.map(c =>
  '<div class="feature-card" role="button" tabindex="0" onclick="location.href=\'' + c.href + '\'"><i class="el-icon feature-icon">' + c.icon + '</i><div class="feature-info"><h3>' + c.title + '</h3><p>' + c.desc + '</p></div><i class="el-icon feature-arrow">' + iconArrow + '</i></div>'
).join('\n');

const indexHtml = `<!doctype html>
<html lang="zh-CN" class="dark">
<head>
<meta charset="UTF-8" />
<meta name="author" content="PUBG.PLUS" />
<meta name="robots" content="index, follow" />
<link rel="icon" type="image/png" href="favicon.png" />
<link rel="manifest" href="manifest.json" />
<meta name="theme-color" content="#121212" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="viewport" content="width=device-width,height=device-height,initial-scale=1.0,maximum-scale=1.0,user-scalable=no" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@100..900&display=swap" />
<link rel="stylesheet" crossorigin href="assets/vendor-ui.css" />
<link rel="stylesheet" crossorigin href="assets/style.css" />
<link rel="stylesheet" href="assets/home-original.css" />
<link rel="stylesheet" href="assets/static-fix.css" />
<meta name="description" content="PUBG绝地求生实用工具站。支持玩家封禁战绩查询, 服务器状态, 互动地图, 迫击炮测距, 开箱模拟等功能。" />
<meta name="keywords" content="PUBG,绝地求生,封禁查询,战绩查询,迫击炮测距,密室点位,排行榜,服务器状态,维护状态,开箱模拟,2D回放,PUBG.PLUS,PUBG加加,PUBG++,pubgstats,pubgplus" />
<meta property="og:type" content="website" />
<meta property="og:title" content="PUBG.PLUS - 绝地求生实用工具站，战绩查询&服务器维护状态&互动测距地图" />
<meta property="og:description" content="PUBG绝地求生实用工具站。支持玩家封禁战绩查询, 服务器状态, 互动地图, 迫击炮测距, 开箱模拟等功能。" />
<meta property="og:url" content="https://pubg.plus/zh-CN" />
<meta property="og:locale" content="zh_CN" />
<meta property="og:image" content="img/avatar.jpeg" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="PUBG.PLUS - 绝地求生实用工具站，战绩查询&服务器维护状态&互动测距地图" />
<meta name="twitter:description" content="PUBG绝地求生实用工具站。支持玩家封禁战绩查询, 服务器状态, 互动地图, 迫击炮测距, 开箱模拟等功能。" />
<meta name="twitter:image" content="img/avatar.jpeg" />
<link rel="canonical" href="https://pubg.plus/zh-CN" />
<link rel="alternate" hreflang="zh-CN" href="https://pubg.plus/zh-CN" />
<link rel="alternate" hreflang="en" href="https://pubg.plus/en" />
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebPage","name":"PUBG.PLUS - 绝地求生实用工具站，战绩查询&服务器维护状态&互动测距地图","url":"https://pubg.plus/zh-CN","description":"PUBG绝地求生实用工具站。支持玩家封禁战绩查询, 服务器状态, 互动地图, 迫击炮测距, 开箱模拟等功能。","inLanguage":"zh-CN"},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"PUBG.PLUS","item":"https://pubg.plus/"},{"@type":"ListItem","position":2,"name":"欢迎来到 PUBG.PLUS"}]}]}</script>
<title>PUBG.PLUS - 绝地求生实用工具站，战绩查询&服务器维护状态&互动测距地图</title>
</head>
<body class="dark">
<div class="app-container">
${sidebar}
${mobBtn}
<main class="main-content">
<main class="home">
<section class="hero"><h1>欢迎来到 PUBG.PLUS</h1><p>由玩家创建的非官方 PUBG 实用工具站</p></section>
<section class="announcements"><div class="announcement-block"><div class="announcement-head"><i class="el-icon" aria-hidden="true">${iconBell}</i><span>置顶公告</span></div><div class="announcement-body"><div class="announcement-entry"><strong>声明</strong><p>本站自上线以来长期遭多个站点恶意仿制、复刻及镜像。请认准本站唯一域名 pubg.plus，警惕相似站点，谨防信息混淆及潜在的安全风险。其他相似站点均不代表本站，且与本站无任何关联。</p></div></div></div></section>
<section class="features">
${cardsHtml}
</section>
<footer class="site-footer"><p>PUBG.PLUS 不隶属于 KRAFTON, Inc. 或 PUBG Corporation，相关图片、图标和商标均属于其各自所有者。</p></footer>
</main>
</main>
</div>
<script src="app.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(siteDir, 'index.html'), indexHtml);
console.log('index.html:', fs.statSync(path.join(siteDir, 'index.html')).size, 'bytes');