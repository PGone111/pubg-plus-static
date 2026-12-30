const fs = require('fs');
const path = require('path');

const siteDir = path.join(__dirname, 'site');

// 菜单标签 -> standalone 目标页
const BY_LABEL = {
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

// 每页应高亮的菜单标签
const PAGE_ACTIVE = {
  'index.html': '首页',
  'player.html': '玩家查询',
  'player-result.html': '玩家查询',
  'map.html': '游戏地图',
  'items.html': '皮肤图鉴',
  'leaderboard.html': '竞技排行',
  'replay.html': '对局回放',
  'status.html': '维护状态',
  'hideout.html': '开箱模拟',
};

// 逐个 <a> 标签处理：开标签 + 内部内容（内部不允许再出现 </a>，避免跨标签贪婪）
const A_RE = /<a class="menu-item( active)?" href="[^"]*"([\s\S]*?)<\/a>/g;

for (const [file, activeLabel] of Object.entries(PAGE_ACTIVE)) {
  const fp = path.join(siteDir, file);
  let html = fs.readFileSync(fp, 'utf8');
  const asideMatch = html.match(/<aside class="sidebar"[\s\S]*?<\/aside>/);
  if (!asideMatch) { console.log(file, 'ERROR: sidebar not found'); continue; }

  let count = 0;
  const sidebar = asideMatch[0].replace(A_RE, (full, _wasActive, inner) => {
    // 菜单标签 = inner 中最后一个 <span> 后的文本（原站 span 未闭合："<span>首页</a>"）
    const spans = inner.match(/<span>([^<]*)/g) || [];
    const label = spans.length
      ? spans[spans.length - 1].replace(/^<span>/, '').trim()
      : '';
    const target = BY_LABEL[label];
    if (!target) return full; // 非菜单项（如友情站点）原样保留
    count++;
    const active = label === activeLabel ? ' active' : '';
    return `<a class="menu-item${active}" href="${target}"${inner}</a>`;
  });

  html = html.replace(asideMatch[0], sidebar);
  fs.writeFileSync(fp, html);
  console.log(file, ':', count, 'menu items rewritten, active =', activeLabel);
}
console.log('done');