const fs = require('fs');
const path = require('path');

const siteDir = path.join(__dirname, 'site');
const html = fs.readFileSync(path.join(siteDir, 'index-standalone.html'), 'utf8');

const sidebarMatch = html.match(/<aside class="sidebar"[\s\S]*?<\/aside>/);
const mobMatch = html.match(/<button class="mobile-menu-button"[\s\S]*?<\/button>/);

if (!sidebarMatch) {
  console.log('ERROR: sidebar not found');
  process.exit(1);
}

const sidebar = sidebarMatch[0];
const mobBtn = mobMatch ? mobMatch[0] : '';

console.log('sidebar bytes:', sidebar.length);
console.log('mobile btn bytes:', mobBtn.length);

// Extract menu items with labels so we can map them to targets
const itemRe = /<a class="menu-item([^"]*)"\s+href="([^"]*)"[\s\S]*?<span>([^<]*)<\/span>/g;
let m;
const items = [];
while ((m = itemRe.exec(sidebar)) !== null) {
  items.push({ extra: m[1], href: m[2], label: m[3] });
}
items.forEach((it, i) => console.log(i, JSON.stringify(it)));

fs.writeFileSync(path.join(__dirname, 'sidebar.part.html'), sidebar);
fs.writeFileSync(path.join(__dirname, 'mobbtn.part.html'), mobBtn);
console.log('saved sidebar.part.html + mobbtn.part.html');