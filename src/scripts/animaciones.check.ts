// Prueba del sitio compilado (npm run build): las animaciones ligadas al scroll deben llegar enteras al navegador.
// Los compactadores de CSS suelen meter `animation-timeline` dentro de `animation`, y así el navegador las descarta.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';

const declaraciones = (archivos: string[]) =>
  archivos.map((a) => readFileSync(a, 'utf8')).join('\n').match(/animation-timeline:\s*[^;}]+[;}]/g)?.length ?? 0;

const escritas = declaraciones(globSync('src/**/*.{astro,css}'));
const publicadas = declaraciones(globSync('dist/**/*.{css,html}'));

assert.ok(escritas > 0, 'no se encontraron animaciones en src/');
assert.equal(publicadas, escritas, `se escribieron ${escritas} animaciones ligadas al scroll y se publican ${publicadas}`);
console.log(`animaciones: las ${escritas} ligadas al scroll llegan al sitio compilado`);
