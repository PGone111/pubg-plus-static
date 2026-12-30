const fs = require('fs');
const css = fs.readFileSync('player-css.css', 'utf8');

// PlayerTabBar (7482239b) + PlayerSectionHeader (326a6a75) + el-tabs base from vendor-ui
function extractFrom(file, sid, label) {
  const c = fs.readFileSync(file, 'utf8');
  console.log('===== ' + label + ' (' + sid + ') from ' + file + ' =====');
  const seen = new Set();
  const re = new RegExp('[^{}]*data-v-' + sid + '[^{}]*\\{[^}]*\\}', 'g');
  let m;
  let count = 0;
  while ((m = re.exec(c)) !== null) {
    const rule = m[0];
    const key = rule.slice(0, 80);
    if (!seen.has(key)) {
      seen.add(key);
      console.log(rule.slice(0, 300));
      count++;
    }
  }
  console.log('-- count:', count, '\n');
}

extractFrom('player-css.css', '7482239b', 'PlayerTabBar');
extractFrom('player-css.css', '326a6a75', 'PlayerSectionHeader');

// el-tabs base rules from vendor-ui.css (already stripped in site copy)
const siteCss = fs.readFileSync('site/assets/vendor-ui.css', 'utf8');
console.log('===== el-tabs base (vendor-ui) =====');
const seen2 = new Set();
const re2 = /[^{}]*\.el-tabs[^{}]*\{[^}]*\}/g;
let m2;
let count2 = 0;
while ((m2 = re2.exec(siteCss) !== null) && count2 < 25) {
  const rule = m2[0];
  const key = rule.slice(0, 70);
  if (!seen2.has(key)) {
    seen2.add(key);
    console.log(rule.slice(0, 220));
    count2++;
  }
}
console.log('-- count:', count2);