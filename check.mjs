import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const page = readFileSync('dist/index.html','utf8');
for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) {
  assert(page.includes('id="' + id + '"'), 'Destino inexistente: ' + id);
}
for (const ext of ['css','png','js']) {
  const name = page.match(new RegExp('[a-f0-9]{12}-[a-z]+[.]' + ext))?.[0];
  assert(name && readFileSync('dist/' + name).length, 'Falta el recurso ' + ext);
}
assert(page.includes('href="mailto:pgarcia@inovacsv.com'));
