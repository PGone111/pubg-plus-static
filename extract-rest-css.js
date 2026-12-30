const fs = require('fs');
const css = fs.readFileSync('player-css.css', 'utf8');

const scopes = {
  'PlayerSurvivalLevel': 'faa30f7c',
  'PlayerOverviewRecent': 'e355a9fd',
  'PlayerTabBar': '7482239b',
  'PlayerSectionHeader': '326a6a75',
};

for (const [label, sid] of Object.entries(scopes)) {
  console.log('===== ' + label + ' (' + sid + ') =====');
  const seen = new Set();
  const re = new RegExp('[^{}]*data-v-' + sid + '[^{}]*\\{[^}]*\\}', 'g');
  let m;
  let count = 0;
  while ((m = re.exec(css)) !== null) {
    const rule = m[0];
    const key = rule.slice(0, 80);
    if (!seen.has(key)) {
      seen.add(key);
      console.log(rule.slice(0, 280));
      count++;
    }
  }
  console.log('-- count:', count, '\n');
}