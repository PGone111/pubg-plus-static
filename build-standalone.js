const fs = require('fs');
const path = require('path');
const siteDir = 'site';

function build(srcName, outName, cssFiles, jsFiles) {
  let html = fs.readFileSync(path.join(siteDir, srcName), 'utf8');
  let inlineStyles = '';
  for (const cssFile of cssFiles) {
    inlineStyles += '\n/* ' + cssFile + ' */\n' + fs.readFileSync(path.join(siteDir, cssFile), 'utf8') + '\n';
  }
  html = html.replace(/<link rel="stylesheet"[^>]*href="assets\/[^"]*\.css[^"]*"[^>]*\/?>/g, '');
  html = html.replace('</head>', '<style>' + inlineStyles + '</style>\n</head>');
  let js = jsFiles.map(f => fs.readFileSync(path.join(siteDir, f), 'utf8')).join('\n');
  html = html.replace(/<script src="[^"]*\.js[^"]*"><\/script>\s*/g, '');
  html = html.replace('</body>', '<script>' + js + '</script>\n</body>');
  html = html.replace(/ crossorigin/g, '');
  fs.writeFileSync(path.join(siteDir, outName), html);
  console.log(outName + ':', fs.statSync(path.join(siteDir, outName)).size, 'bytes');
}

build('index.html', 'index-standalone.html',
  ['assets/vendor-ui.css', 'assets/style.css', 'assets/home-original.css', 'assets/static-fix.css'],
  ['app.js']);

build('player.html', 'player-standalone.html',
  ['assets/vendor-ui.css', 'assets/style.css', 'assets/player.css', 'assets/static-fix.css'],
  ['app.js', 'player.js']);

build('player-result.html', 'player-result-standalone.html',
  ['assets/vendor-ui.css', 'assets/style.css', 'assets/player.css', 'assets/player-result.css', 'assets/static-fix.css'],
  ['app.js', 'player.js', 'player-result.js']);

// menu pages: vendor-ui + style + pages.css + static-fix, only app.js
const MENU_PAGES = ['map', 'items', 'leaderboard', 'replay', 'status', 'hideout'];
for (const p of MENU_PAGES) {
  build(p + '.html', p + '-standalone.html',
    ['assets/vendor-ui.css', 'assets/style.css', 'assets/pages.css', 'assets/static-fix.css'],
    ['app.js']);
}

console.log('done');