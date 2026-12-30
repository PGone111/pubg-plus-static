const fs = require('fs');
const css = fs.readFileSync('player-css.css', 'utf8');

// Extract rules for MatchCard inner classes (scopes 5264437b and 0377be26)
const classes = [
  'match-basic-info', 'match-map', 'match-type', 'match-stats',
  'match-stat-item', 'match-stat-value', 'match-stat-label',
  'survive-stat', 'damage-stat', 'kill-stat',
  'team-head', 'team-title', 'team-grid', 'member-name', 'member-link',
  'num-col', 'assists-col', 'match-detail', 'match-result',
  'match-list', 'latest-match', 'match-more', 'match-day',
];

const seen = new Set();
const out = [];
for (const cls of classes) {
  // find all rules whose selector contains .cls and a data-v scope
  const re = new RegExp('[^{}]*\\.' + cls + '[^{}]*\\{[^}]*\\}', 'g');
  let m;
  while ((m = re.exec(css)) !== null) {
    const rule = m[0];
    if (rule.includes('data-v-5264437b') || rule.includes('data-v-0377be26')) {
      const key = rule.slice(0, 90);
      if (!seen.has(key)) {
        seen.add(key);
        out.push(rule.slice(0, 300));
      }
    }
  }
}
fs.writeFileSync('matchcard-inner-css.txt', out.join('\n'));
console.log(out.join('\n'));
console.log('\n--- total:', out.length);