import fs from 'fs';

const files = [
  'node_modules/vite/dist/node/chunks/node.js',
  'node_modules/vite/dist/node/module-runner.js',
];

const validLine = 'const postfixRE = /[?].*$|#(?![/\\\\]).*$/';

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf-8');
  content = content
    .replace(/const postfixRE = \/\[\?#\]\.\*\$\/;/g, `${validLine};`)
    .replace(/const postfixRE = \/\[\?\]\.\*\$\|#\(\?!\[\/\\\]\)\.\*\$\/;/g, `${validLine};`);
  fs.writeFileSync(file, content, 'utf-8');
}
