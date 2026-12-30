const fs = require('fs');
const css = fs.readFileSync('player-css-stripped.css', 'utf8');

const keys = [
  'player-tabbar-shell', 'tabbar-glass', 'tabbar-glass__tint', 'tabbar-glass__blur',
  'player-tabbar', 'tabbar-identity', 'tabbar-identity-logo', 'tabbar-identity-name',
  'tabbar-update-time', 'el-tabs', 'filter-group', 'filter-chip',
  'section-head', 'section-title', 'section-actions',
  'match-item', 'match-item.victory', 'match-item.defeat', 'match-result',
  'match-day-label', 'load-more', 'search-help', 'match-lookup-popper',
  'player-panel', 'tab-empty', 'match-detail', 'match-list', 'match-more',
  'overview-match', 'overview-level', 'overview-season', 'overview-recent',
];

const out = [];
for (const k of keys) {
  const esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('[^{};]*' + esc + '[^{}]*\\{[^}]*\\}', 'g');
  const m = css.match(re);
  if (m) {
    out.push('==' + k + '==');
    m.slice(0, 2).forEach(r => out.push(r.slice(0, 240)));
  }
}
fs.writeFileSync('tabbar-match-css.txt', out.join('\n'));
console.log(out.join('\n'));