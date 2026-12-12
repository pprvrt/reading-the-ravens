// Assembles the page from src/ into docs/index.html, a standalone HTML document.
// docs/ is the folder GitHub Pages serves (Settings → Pages → Deploy from a branch → main, /docs).
// No dependencies: node scripts/build.mjs
import { charts } from './charts.mjs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const embedVectors = text => text.replace(/art:([\w/]+\.svg)/g, (_, file) =>
  'data:image/svg+xml;base64,' + readFileSync(new URL('src/art/'+file, root)).toString('base64'));

// Script order matters: engine → players → scenes → plates → film → studies → init (init calls boot() and uses everything above).
const JS_ORDER = ['engine', 'players', 'scenes', 'plates', 'film', 'studies', 'init'];

const head = read('src/head.html') + '\n<style>\n' + embedVectors(read('src/editorial.css'))
  .replace(/brush\((top|bottom)\)/g, (_, edge) => {
    const mask = readFileSync(new URL(`src/art/brush-${edge}.png`, root));
    return `url("data:image/png;base64,${mask.toString("base64")}")`;
  }) + "</style>";
const body = charts(embedVectors(read('src/body.html')), JSON.parse(read('src/statistics.json')))
  .replace(/src="art:((?:film\/)?\w+)"/g, (_, key) => {
    const bytes = readFileSync(new URL('src/art/'+key+'.webp', root));
    return 'src="data:image/webp;base64,' + bytes.toString('base64') + '"';
  });
const {players} = JSON.parse(read('src/roster.json'));
for (const player of Object.values(players)) {
  const image = readFileSync(new URL('src/art/players/'+player.slug+'.webp', root));
  player.photo = 'data:image/webp;base64,' + image.toString('base64');
}
const js = 'const ROSTER = ' + JSON.stringify(players).replaceAll('<','\\u003c') + ';\n' + JS_ORDER.map((n) => read(`src/js/${n}.js`)).join('');

const html =
  '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
  head + '\n</head>\n<body>\n' + body +
  '\n<script>\n' + js + '\n</script>\n</body>\n</html>\n';

if (process.argv.includes('--check')) {
  if (read('docs/index.html') !== html) throw Error('Stale publication. Run npm run build.');
  process.exit(0);
}
mkdirSync(new URL('docs/', root), { recursive: true });
writeFileSync(new URL('docs/index.html', root), html);
console.log(`docs/index.html  ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
