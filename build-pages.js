const fs = require('fs');
const path = require('path');

const siteDir = path.join(__dirname, 'site');
const sidebar = fs.readFileSync(path.join(__dirname, 'sidebar.part.html'), 'utf8');
const mobBtn = fs.readFileSync(path.join(__dirname, 'mobbtn.part.html'), 'utf8');

// menu label -> target page (standalone)
const MENU_TARGETS = {
  '首页': 'index-standalone.html',
  '玩家查询': 'player-standalone.html',
  '游戏地图': 'map-standalone.html',
  '皮肤图鉴': 'items-standalone.html',
  '竞技排行': 'leaderboard-standalone.html',
  '对局回放': 'replay-standalone.html',
  '维护状态': 'status-standalone.html',
  '开箱模拟': 'hideout-standalone.html',
  '关于': 'index-standalone.html',
};

// Rewrite sidebar hrefs + active state for a given page
function buildSidebar(activeLabel) {
  let sb = sidebar;
  // clear any existing active markers first
  sb = sb.replace(/<a class="menu-item active"/g, '<a class="menu-item"');
  // rewrite each menu item's href by its label
  const itemRe = /<a class="menu-item" href="[^"]*"([\s\S]*?)<span>([^<]*)<\/span>/g;
  sb = sb.replace(itemRe, (full, mid, label) => {
    const key = label.trim();
    const target = MENU_TARGETS[key];
    if (!target) return full;
    const extra = key === activeLabel ? ' active' : '';
    return `<a class="menu-item${extra}" href="${target}"${mid}<span>${label}</span>`;
  });
  return sb;
}

// shared head
function head(title, desc) {
  return `<!doctype html>
<html lang="zh-CN" class="dark">
<head>
<meta charset="UTF-8" />
<meta name="author" content="PUBG.PLUS" />
<meta name="robots" content="index, follow" />
<link rel="icon" type="image/png" href="favicon.png" />
<meta name="theme-color" content="#121212" />
<meta name="viewport" content="width=device-width,height=device-height,initial-scale=1.0,maximum-scale=1.0,user-scalable=no" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@100..900&display=swap" />
<link rel="stylesheet" crossorigin href="assets/vendor-ui.css" />
<link rel="stylesheet" crossorigin href="assets/style.css" />
<link rel="stylesheet" href="assets/pages.css" />
<link rel="stylesheet" href="assets/static-fix.css" />
<meta name="description" content="${desc}" />
<title>${title}</title>
</head>
<body class="dark">
<div class="app-container">
`;
}

const FOOTER = `<footer class="site-footer"><p>本站无法对本页面展示数据的准确性、完整性或实时性作出保证。</p><p>本站与 KRAFTON 以及 PUBG Corporation 没有任何关联。© 2024-2026 PUBG.PLUS</p></footer>`;

function page(file, title, desc, activeLabel, mainHtml, script) {
  const html = head(title, desc)
    + buildSidebar(activeLabel)
    + mobBtn
    + `<main class="main-content">
${mainHtml}
${FOOTER}
</main>
</div>
<script src="app.js"></script>
${script ? '<script>\n' + script + '\n</script>' : ''}
</body>
</html>
`;
  fs.writeFileSync(path.join(siteDir, file), html);
  console.log(file, fs.statSync(path.join(siteDir, file)).size, 'bytes');
}

// icon helper
const ICON = {
  search: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704"/></svg>',
  play: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 832a384 384 0 0 0 0-768 384 384 0 0 0 0 768m-48-247.616L668.608 512 464 375.616zm10.624-342.656 249.472 166.336a48 48 0 0 1 0 79.872L474.624 718.272A48 48 0 0 1 400 678.336V345.6a48 48 0 0 1 74.624-39.936z"/></svg>',
  upload: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M544 768v128h192a32 32 0 1 1 0 64H288a32 32 0 1 1 0-64h192V768H192A128 128 0 0 1 64 640V256a128 128 0 0 1 128-128h640a128 128 0 0 1 128 128v384a128 128 0 0 1-128 128zM192 192a64 64 0 0 0-64 64v384a64 64 0 0 0 64 64h640a64 64 0 0 0 64-64V256a64 64 0 0 0-64-64z"/><path fill="currentColor" d="M176 416a112 112 0 1 1 0 224 112 112 0 0 1 0-224m336 0a112 112 0 1 1 0 224 112 112 0 0 1 0-224m336 0a112 112 0 1 1 0 224 112 112 0 0 1 0-224"/></svg>',
  info: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896.064A448 448 0 0 1 512 64m67.2 275.072c33.28 0 60.288-23.104 60.288-57.344s-27.072-57.344-60.288-57.344c-33.28 0-60.16 23.104-60.16 57.344s26.88 57.344 60.16 57.344M590.912 699.2c0-6.848 2.368-24.64 1.024-34.752l-52.608 60.544c-10.88 11.456-24.512 19.392-30.912 17.28a12.992 12.992 0 0 1-8.256-14.72l87.68-276.992c7.168-35.136-12.544-67.2-54.336-71.296-44.096 0-108.992 44.736-148.48 101.504 0 6.784-1.28 23.68.064 33.792l52.544-60.608c10.88-11.328 23.552-19.328 29.952-17.152a12.8 12.8 0 0 1 7.808 16.128L388.48 728.576c-10.048 32.256 8.96 63.872 55.04 71.04 67.84 0 107.904-43.648 147.456-100.416z"/></svg>',
  bell: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 64a64 64 0 0 1 64 64v64H448v-64a64 64 0 0 1 64-64"/><path fill="currentColor" d="M256 768h512V448a256 256 0 1 0-512 0zm256-640a320 320 0 0 1 320 320v384H192V448a320 320 0 0 1 320-320"/><path fill="currentColor" d="M96 768h832q32 0 32 32t-32 32H96q-32 0-32-32t32-32m352 128h128a64 64 0 0 1-128 0"/></svg>',
  refresh: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 128a384 384 0 0 1 345.4 216.6l62.2-28.6A448 448 0 0 0 64 384h64a384 384 0 0 1 384-256m0 768a384 384 0 0 1-345.4-216.6l-62.2 28.6A448 448 0 0 0 960 640h-64a384 384 0 0 1-384 256"/><path fill="currentColor" d="M832 128v256H576zm-640 768V640h256z"/></svg>',
  globe: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 832a384 384 0 0 0 0-768 384 384 0 0 0 0 768"/><path fill="currentColor" d="M160 448h704v64H160zm48-128h608v64H208zm0 256h608v64H208z"/></svg>',
  chevron: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="" aria-hidden="true"><path fill="currentColor" d="M340.864 149.312a30.592 30.592 0 0 0 0 42.752L652.736 512 340.864 831.872a30.592 30.592 0 0 0 0 42.752 29.12 29.12 0 0 0 41.728 0L714.24 534.336a32 32 0 0 0 0-44.672L382.592 149.376a29.12 29.12 0 0 0-41.728 0z"/></svg>',
};

module.exports = { page, ICON, MENU_TARGETS, buildSidebar, FOOTER };