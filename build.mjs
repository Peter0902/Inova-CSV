import {copyFileSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

mkdirSync('dist', {recursive:true});
let html = readFileSync('index.html', 'utf8');
for (const file of ['styles.css', 'logo.png', 'contacto.js']) {
  const hash = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12);
  const target = hash + '-' + file;
  copyFileSync(file, 'dist/' + target);
  html = html.replace('"' + file + '"', '"' + target + '"');
}
writeFileSync('dist/index.html', html);
