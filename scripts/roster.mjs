// Refresh independently of the offline build. Requires cwebp for local thumbnails.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const source = 'https://www.baltimoreravens.com/team/players-roster/';
async function download(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(response.status + ' fetching ' + url);
  return response;
}
const html = process.argv[2] ? readFileSync(process.argv[2], 'utf8') : await (await download(source)).text();
const players = {};
const clean = cell => cell.replace(/<[^>]*>/g, ' ').replace(/&#(?:39|x27);|&apos;/gi, "'")
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

for (const [table] of html.matchAll(/<table\b[^>]*>.*?<\/table>/gs)) {
  const headers = [...table.matchAll(/<th\b[^>]*>(.*?)<\/th>/gs)].map(m => clean(m[1]));
  if (!headers.includes('Player') || !headers.includes('#')) continue;
  for (const [row] of table.matchAll(/<tr\b[^>]*>.*?<\/tr>/gs)) {
    const cells = [...row.matchAll(/<td\b[^>]*>(.*?)<\/td>/gs)].map(m => clean(m[1]));
    if (!cells.length) continue;
    const [name, number, position, age, experience, college] =
      ['Player','#','Pos','Age','Exp','College'].map(key => cells[headers.indexOf(key)]);
    const slug = row.match(/href="\/team\/players-roster\/([\w-]+)\//)?.[1];
    const photo = row.match(/<img .*?src="(https:\/\/static\.clubs\.nfl\.com\/[^"]+)"/)?.[1]
      .replace('/t_thumb_squared/t_lazy/', '/t_thumb_squared_2x/');
    if (!name || name in players || !slug || !photo || !/^(?:\d{1,2}|--)$/.test(number)
      || !position || !age || !experience || !college) throw new Error('Check roster row ' + name);
    players[name] = {number:number === '--' ? null : Number(number), position, age, experience, college, slug, photo};
  }
}
if (Object.keys(players).length < 45) throw new Error('Incomplete Ravens roster');
const dir = new URL('../src/art/players/', import.meta.url);
mkdirSync(dir, {recursive:true});
const queue = Object.values(players);
async function thumbnail() {
  while (queue.length) {
    const {photo,slug} = queue.shift();
    const input = Buffer.from(await (await download(photo)).arrayBuffer());
    execFileSync('cwebp', ['-quiet','-q','83','-o',fileURLToPath(new URL(slug+'.webp',dir)),'--','-'], {input});
  }
}
await Promise.all(Array.from({length:5}, thumbnail));
writeFileSync(new URL('../src/roster.json', import.meta.url), JSON.stringify({source, players}, null, 2) + '\n');
console.log(Object.keys(players).length, 'Ravens players');
