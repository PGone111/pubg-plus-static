const fs = require('fs');
const css = fs.readFileSync('player-css-stripped.css', 'utf8');

// Find the FULL base .match-item rule (the one with display:flex, background, etc.)
// Search for ".match-item{" occurrences and print the full balanced block
function findFull(prefix) {
  const out = [];
  let idx = 0;
  while (true) {
    idx = css.indexOf(prefix, idx);
    if (idx === -1) break;
    const braceOpen = css.indexOf('{', idx + prefix.length);
    if (braceOpen !== -1 && braceOpen - (idx + prefix.length) < 5) {
      let depth = 1, i = braceOpen + 1;
      while (i < css.length && depth > 0) {
        if (css[i] === '{') depth++;
        else if (css[i] === '}') depth--;
        i++;
      }
      out.push(css.slice(idx, i));
    }
    idx += prefix.length;
  }
  return out;
}

console.log('=== .match-item{ full blocks ===');
findFull('.match-item{').forEach(r => console.log(r.slice(0, 400), '\n---'));

console.log('=== .match-rank{ full ===');
findFull('.match-rank{').forEach(r => console.log(r.slice(0, 300), '\n---'));

console.log('=== .rank-number{ / .rank-total{ ===');
findFull('.rank-number{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.rank-total{').forEach(r => console.log(r.slice(0, 200), '\n---'));

console.log('=== .match-map{ / .match-type{ ===');
findFull('.match-map{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.match-type{').forEach(r => console.log(r.slice(0, 200), '\n---'));

console.log('=== .match-stats{ / .match-stat-item{ ===');
findFull('.match-stats{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.match-stat-item{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.match-stat-value{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.match-stat-label{').forEach(r => console.log(r.slice(0, 200), '\n---'));

console.log('=== .match-basic-info{ ===');
findFull('.match-basic-info{').forEach(r => console.log(r.slice(0, 200), '\n---'));

console.log('=== .match-list{ / .latest-match{ ===');
findFull('.match-list{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.latest-match{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.latest-match-card{').forEach(r => console.log(r.slice(0, 200), '\n---'));

console.log('=== .team-head{ / .team-grid{ / .member-name{ ===');
findFull('.team-head{').forEach(r => console.log(r.slice(0, 250), '\n---'));
findFull('.team-grid{').forEach(r => console.log(r.slice(0, 250), '\n---'));
findFull('.member-name{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.member-link{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.num-col{').forEach(r => console.log(r.slice(0, 200), '\n---'));

console.log('=== .section-head{ / .section-title{ ===');
findFull('.section-head{').forEach(r => console.log(r.slice(0, 200), '\n---'));
findFull('.section-title{').forEach(r => console.log(r.slice(0, 200), '\n---'));