const fs = require('fs');
const orig = fs.readFileSync('player-css.css', 'utf8');

// Correctly strip [data-v-XXXX] attribute selectors (they appear right after selector, before {)
// Pattern: selector[data-v-hash]{...} -> selector{...}
// Also handle combined: .a[data-v-x],.b[data-v-y]{...}
let stripped = orig.replace(/\[data-v-[a-f0-9]+\]/g, '');

// Also handle descendant combinators with scoped attrs: .a[data-v-x] .b -> .a .b (already handled by global replace)
fs.writeFileSync('player-css-stripped.css', stripped);
console.log('stripped size:', stripped.length, '(orig:', orig.length + ')');

// Verify scopeIds now gone
for (const sid of ['69a8afb0', '0377be26', '7482239b', '5d143327', '1eb04191']) {
  const count = (stripped.match(new RegExp('data-v-' + sid, 'g')) || []).length;
  console.log('remaining data-v-' + sid + ':', count);
}

// Extract hero + overview + match CSS rules
const keys = [
  'player-hero', 'hero-head', 'hero-identity', 'hero-name', 'hero-tier', 'hero-level',
  'hero-clan', 'hero-join', 'hero-platform', 'hero-ban', 'hero-subtitle', 'hero-meta',
  'hero-stats', 'hero-stat', 'hero-actions', 'hero-rank', 'hero-update-time',
  'hero-join-action', 'hero-stats-area', 'hero-level-global', 'hero-clan-tag', 'hero-rank-text',
  'hero-rank-name', 'hero-rank-mode', 'hero-rank-last', 'hero-rank-icon', 'hero-rank-ban',
  'hero-stat-value', 'hero-stat',
  // overview
  'overview', 'overview-match', 'overview-level', 'overview-season',
  // match record
  'match-rank', 'rank-number-container', 'rank-total', 'match-basic-info', 'match-map',
  'match-type', 'match-stats', 'match-stat-item', 'match-stat-value', 'match-stat-label',
  'survive-stat', 'damage-stat', 'kill-stat', 'match-time-small', 'human-team-count',
  'latest-match', 'latest-match-skeleton',
  // team list
  'team-head', 'team-title', 'team-grid', 'member-name', 'member-link', 'num-col',
  'my-team', 'victory',
  // section
  'section-head', 'section-title', 'section-actions',
];

const out = [];
for (const k of keys) {
  const esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('[^{};]*' + esc + '[^{}]*\\{[^}]*\\}', 'g');
  const m = stripped.match(re);
  if (m) {
    out.push('==' + k + '==');
    m.slice(0, 3).forEach(r => out.push(r.slice(0, 260)));
  }
}
fs.writeFileSync('hero-overview-css.txt', out.join('\n'));
console.log('extracted rules written to hero-overview-css.txt');
console.log('sample:');
console.log(out.slice(0, 30).join('\n'));