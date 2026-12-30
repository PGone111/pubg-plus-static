const fs = require('fs');
const css = fs.readFileSync('player-css-stripped.css', 'utf8');

// scopeIds for result-page components
const scopeIds = ['69a8afb0', '0377be26', '7482239b', '5d143327', '1eb04191'];
for (const sid of scopeIds) {
  const count = (css.match(new RegExp('data-v-' + sid, 'g')) || []).length;
  console.log('data-v-' + sid + ':', count, 'occurrences in player-css-stripped.css');
}

// Also check the original (non-stripped) player-css.css
const orig = fs.readFileSync('player-css.css', 'utf8');
console.log('--- original player-css.css ---');
for (const sid of scopeIds) {
  const count = (orig.match(new RegExp('data-v-' + sid, 'g') || []).length);
  console.log('data-v-' + sid + ':', count);
}