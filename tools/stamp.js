// Puts a version number on every file the page loads, so people who come back always get the newest game and never half of an old one.
// Run it before every upload: node tools/stamp.js
const fs = require('fs'), path = require('path'), { createHash } = require('crypto'), root = path.join(__dirname, '..'), page = path.join(root, 'index.html');
const list = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(f => f.isDirectory() ? list(d + '/' + f.name) : d + '/' + f.name).sort();
const h = createHash('sha1'); for (const f of ['css', 'js', 'vendor'].flatMap(list)) h.update(f).update(fs.readFileSync(path.join(root, f)));
const v = h.digest('hex').slice(0, 8), old = fs.readFileSync(page, 'utf8'), now = old.replace(/((?:src|href)="(?:js|css|vendor)\/[^"?]+)(?:\?v=\w+)?"/g, `$1?v=${v}"`);
if (now !== old) fs.writeFileSync(page, now); console.log(`version ${v} on ${(now.match(/\?v=/g) || []).length} files${now === old ? ', nothing new' : ''}`);
