const { SOURCE } = require('./_load.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const article = fs.readFileSync('docs/index.html','utf8');
const data = require('../src/statistics.json');
assert.equal((article.match(/<figure class="barfig">/g)||[]).length,Object.keys(data.charts).length);
assert(!article.includes('<!-- chart'));
for (const [,id] of article.matchAll(/href="#([a-z0-9-]+)"/g)) assert(article.includes('id="'+id+'"'),id);
for (const chart of Object.values(data.charts)) {
  for (const url of Object.values(chart.sources)) assert(article.includes('href="'+url+'"'));
  assert(chart.rows.every(r=>r.definition && r.name));
}
eval(SOURCE + `
const kickoff = PLATES.st[0];
assert.equal(kickoff.o.length,11);
assert.equal(kickoff.d.length,11);
const setup=kickoff.d.filter(([,y])=>y>=30 && y<=35);
assert(setup.length>=9);
assert(setup.filter(([,y])=>y===35).length>=(setup.length===9?5:6));
assert(kickoff.d.every(([,y])=>y<20 || (y>=30 && y<=35)));
for (const k in PERS) {
  const off=formation(k);
  assert.equal(off.length,11);
  assert.equal(off.filter(p=>['RB','FB'].includes(p.lab)).length,Number(k[0]));
}
for (const c in COVS) for (const r in ROUTES) {
  const v=VERDICT[r][c];
  assert(v && v[2]>0 && v[2]<3.2);
  for (const target of ['X','H','Y','Z','RB']) {
    const sc=buildLab(c,r,{target});
    assert.equal(sc.ball[0].pass,target);
    assert(sc.ball[0].at>v[2] && sc.ball[0].at===sc.t[1]);
    assert(sc.players.some(p=>p.id===target && p.side==='off'));
  }
}
`);
