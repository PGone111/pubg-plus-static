const fs = require('fs');
const css = fs.readFileSync('player-css.css', 'utf8');

function extract(scopeIds, label) {
  console.log('===== ' + label + ' (' + scopeIds.join(',') + ') =====');
  const seen = new Set();
  let count = 0;
  for (const sid of scopeIds) {
    const re = new RegExp('[^{}]*data-v-' + sid + '[^{}]*\\{[^}]*\\}', 'g');
    let m;
    while ((m = re.exec(css)) !== null) {
      const rule = m[0];
      const key = rule.slice(0, 80);
      if (!seen.has(key)) {
        seen.add(key);
        console.log(rule.slice(0, 280));
        count++;
      }
    }
  }
  console.log('-- count:', count, '\n');
}

// PlayerOverview container (69a8afb0): overview-match/overview-level/overview-season/overview-recent wrappers
extract(['69a8afb0'], 'PlayerOverview');
// PlayerOverviewLevel (33f3d60f) + survival level (PlayerSurvivalLevel scope?)
extract(['33f3d60f'], 'PlayerOverviewLevel');
// PlayerOverviewRecent (scope?) — find it
const recentIdx = css.indexOf('data-v-');
// PlayerOverviewRecent scope: search chunk for its scopeId
const chunk = fs.readFileSync('player-chunk.js', 'utf8');
function scopeOf(name) {
  const i = chunk.indexOf('__name:"' + name + '"');
  if (i === -1) return null;
  const j = chunk.indexOf('__scopeId', i);
  const mm = chunk.slice(j, j + 40).match(/data-v-([a-f0-9]+)/);
  return mm ? mm[1] : null;
}
for (const n of ['PlayerOverviewRecent', 'PlayerSurvivalLevel', 'PlayerOverviewSeason', 'PlayerTabBar', 'PlayerMatches', 'PlayerMatchRecords', 'PlayerSectionHeader', 'HeroRank', 'PlayerRankBadge']) {
  console.log(n, '->', scopeOf(n));
}