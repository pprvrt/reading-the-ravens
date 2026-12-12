const { SOURCE } = require('./_load.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const article = fs.readFileSync('docs/index.html','utf8');
const data = require('../src/statistics.json');
// Link previews must work without the article's JavaScript or embedded images.
const head = article.slice(0, article.indexOf('<style>'));
const meta = Object.fromEntries([...head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]+)"/g)]
  .map(([,key,value]) => [key,value]));
assert.equal(meta['twitter:card'], 'summary_large_image');
assert.equal(meta['og:url'], 'https://pprvrt.github.io/reading-the-ravens/');
assert.equal(meta['og:image'], meta['og:url'] + 'share.png');
for (const key of ['title','description','image','image:alt']) {
  assert(meta['og:'+key], key);
  assert.equal(meta['twitter:'+key], meta['og:'+key]);
}
const card = fs.readFileSync('docs/share.png');
assert.equal(card.toString('hex',0,8), '89504e470d0a1a0a');
assert.equal(card.readUInt32BE(16), Number(meta['og:image:width']));
assert.equal(card.readUInt32BE(20), Number(meta['og:image:height']));

assert.equal((article.match(/<figure class="barfig">/g)||[]).length,Object.keys(data.charts).length);
assert(!article.includes('<!-- chart'));
for (const [,id] of article.matchAll(/href="#([a-z0-9-]+)"/g)) assert(article.includes('id="'+id+'"'),id);
for (const chart of Object.values(data.charts)) {
  for (const url of Object.values(chart.sources)) assert(article.includes('href="'+url+'"'));
  assert(chart.rows.every(r=>r.definition && r.name));
}
eval(SOURCE + `
// Read 5 shows five at the line. Two drop and a fourth rusher comes from depth.
const mug = finalize(sc_q_mug).players.filter(p=>p.side==='def');
const ids = filter => mug.filter(filter).map(p=>p.id).sort();
assert.deepEqual(ids(p=>posAt(p.kf,-.6)[1]<2), ['NM','RS','TB','TH','TR']);
assert.deepEqual(ids(p=>posAt(p.kf,1.5)[1]<0), ['KH','NM','RS','TH']);
assert.equal(mug.find(p=>p.id==='KH').y,6);

// At the comparison freeze the pull, mesh and ball must look alike.
// Check rendered positions, including marker separation and smoothing.
const pulls = ['gap','fakePull'].map(kind=>{
  const scene=finalize(lineScene(kind));
  const players=Object.fromEntries(scene.players.map(p=>[p.id,p]));
  const at=(id,t)=>posAt(players[id].kf,t);
  const ball=t=>ballAt(scene,players,t);
  const [x,y]=ballAnchor(players[kind==='gap'?'RB':'QB'],1.5);
  assert.deepEqual(ball(1.5),{x,y,air:false});
  return {at,ball};
});
for(const t of [0,.25,.5]){
  for(const id of ['LG','QB','RB']){
    const [a,b]=pulls.map(p=>p.at(id,t));
    assert(Math.hypot(a[0]-b[0],a[1]-b[1])<.25,id+' at '+t);
  }
  const [a,b]=pulls.map(p=>p.ball(t));
  assert(Math.hypot(a.x-b.x,a.y-b.y)<.25);
}
assert(pulls[0].at('LG',2.4)[1]>1 && pulls[1].at('LG',2.4)[1]<0);
// Chapter 13. Both receivers wear 5. Their breaks, pressure and catch spots differ.
for (const scene of [sc_rush3,sc_higgins]) {
  finalize(scene);
  const atl = scene === sc_rush3;
  const roster = Object.fromEntries(scene.players.map(p=>[p.id,p]));
  const xy = (id,t) => posAt(roster[id].kf,t);
  const distance = (a,b,t) => Math.hypot(...xy(a,t).map((x,i)=>x-xy(b,t)[i]));
  const ball = t => ballAt(scene,roster,t);
  const {t,at,pass} = scene.ball[0];
  assert.equal(roster[pass].lab,'5');
  assert.deepEqual([scene.los,scene.first],atl ? [29,32] : [33,39]);
  const rushers = scene.players.filter(p=>p.side==='def' && xy(p.id,2)[1]<-1);
  assert.deepEqual(rushers.map(p=>p.lab).sort(),atl ? ['15','93','95'] : ['15','32','92','93']);
  assert(scene.moments[0][0]<t && ball(t).air && ball(at-.001).air && !ball(at).air);
  for (const time of [t,at]) {
    const a=ball(time-.001), b=ball(time);
    assert(Math.hypot(a.x-b.x,a.y-b.y)<.04);
  }
  assert(Math.abs(ball(at).y-(atl ? 21 : 28))<.2);
  assert(Math.abs(ball(scene.end).y-(atl ? 25 : 44))<.2);
  if (atl) {
    assert(xy(pass,0)[0]<HL && xy(pass,t)[0]>HR);
    assert(xy('KH',t)[1]<xy(pass,t)[1] && xy('MS',t)[1]>xy(pass,t)[1]);
    assert(distance(pass,'NW',at)<2.4 && Math.abs(ball(scene.end).x-FW)<.4);
  } else {
    assert(xy('THD',2)[1]>5 && distance('QB','TS',2.8)<2);
    assert(xy('QB',t)[0]<HL && xy('QB',t)[1]<0);
    assert(xy(pass,4.55)[0]>MID && xy(pass,at)[0]<HL);
    assert(distance(pass,'MH',7.8)<2 && distance(pass,'MH',9)>5);
    for (const id of ['KM','KH']) assert(distance(pass,id,scene.end)<2);
  }
}
// Film reads. Check the rendered tracks after marker separation.
for (const scene of [sc_arc,sc_pressure,sc_oz,sc_choice,sc_screen,sc_pick,sc_strip]) {
  finalize(scene);
  for (const side of ['off','def']) assert.equal(scene.players.filter(p=>p.side===side).length,11);
  const roster = Object.fromEntries(scene.players.map(p=>[p.id,p]));
  const xy = (id,t) => posAt(roster[id].kf,t);
  if (scene === sc_pick || scene === sc_strip) {
    // Scrubbing back across a turnover must reproduce the same ball path.
    const ball = t => ballAt(scene,roster,t);
    const gap = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
    for (const t of scene === sc_pick ? [3.85,4.3,4.85] : [3.75,5.75,8.2,8.8]) {
      assert(gap(ball(t+.001),ball(t-.001)) < .05);
    }
    if (scene === sc_pick) {
      assert.deepEqual([scene.los,scene.first],[57,67]);
      assert(ball(4.3).air && ball(4.31).air);
      const [x,y] = ballAnchor(roster.RB,4.3);
      assert(gap(ball(4.3),{x,y}) < .01);
      assert(!ball(4.85).air && Math.abs(ball(4.85).y-4)<.2);
      assert(xy('TS',9.3)[0]>=1 && ball(9.3).x<2.1 && Math.abs(ball(9.3).y+20)<.2);
    } else {
      assert.deepEqual([scene.los,scene.first],[30,40]);
      assert(Math.abs(ball(5.75).y-23)<.2);
      assert(xy('KH',5.95)[1] < xy('TATE',5.95)[1]);
      assert(xy('MS',5.95)[1] > xy('TATE',5.95)[1]);
      assert(Math.abs(ball(8.2).y-33)<.3 && ball(8.5).loose);
      assert(!ball(8.8).loose && Math.abs(ball(8.8).y-35)<.2);
      const [x,y] = ballAnchor(roster.MS,8.8);
      assert(gap(ball(8.8),{x,y}) < .01);
    }
  } else if (scene === sc_oz) {
    assert.deepEqual([scene.los,scene.first],[68,78]);
    assert(xy('U',-1.3)[0] > xy('U',0)[0]+4);
    assert(xy('RB',2.15)[0] < xy('C',0)[0]-6);
    assert(xy('Z',0)[0] > 35 && xy('Z',5)[0] < xy('FS',5)[0]);
    assert(ballAt(scene,roster,7.1).y < 32 && ballAt(scene,roster,7.2).y >= 32);
  } else if (scene === sc_choice) {
    assert.deepEqual([scene.los,scene.first],[46,55]);
    assert(xy('ZF',0)[0] < xy('QB',0)[0] && xy('ZF',0)[1] < -4);
    assert(xy('HAU',1.65)[1] > xy('ZF',1.65)[1]);
    assert(xy('HAU',2.25)[1] < xy('ZF',2.25)[1]);
    const caught = ballAt(scene,roster,3.25);
    assert(!caught.air && Math.abs(caught.y-7)<.2);
    const before = ballAt(scene,roster,3.249);
    assert(Math.hypot(before.x-caught.x,before.y-caught.y)<.03);
    assert(xy('ZF',5)[0] > 29 && xy('ZF',9)[0] < 14);
    assert(ballAt(scene,roster,10.4).y < 54 && ballAt(scene,roster,10.5).y >= 54);
  } else if (scene === sc_screen) {
    // Week 7, play 132. Hill switches sides. The screen goes right.
    assert.deepEqual([scene.los,scene.first],[52,61]);
    assert(xy('RB',scene.rest)[0] > xy('QB',0)[0] && xy('RB',0)[0] < xy('QB',0)[0]);
    const ball = t => ballAt(scene,roster,t);
    const caught = ball(2);
    assert(ball(1.4).air && !caught.air && caught.x > ball(1.4).x+9);
    assert(Math.abs(caught.y+5)<.2 && Math.hypot(ball(1.999).x-caught.x,ball(1.999).y-caught.y)<.03);
    // Flowers starts between the two blockers and slips inside the guard.
    const stop = scene.moments[0][0];
    assert(xy('LG',stop)[0] < xy('ZF',stop)[0] && xy('ZF',stop)[0] < xy('RT',stop)[0]);
    assert(xy('ZF',4.2)[0] < xy('LG',4.2)[0]-2);
    assert(ball(4.8).y < 9 && ball(5).y >= 9);
    assert(ball(8.9).y < 48 && ball(9).y >= 48);
  } else if (scene === sc_arc) {
    assert.deepEqual([scene.los,scene.first],[95,100]);
    assert(xy('LT',0)[0] > xy('RT',0)[0]);
    assert(xy('W',0)[0] > xy('C',0)[0] && xy('W',1.6)[0] < xy('KEY',1.6)[0]);
    assert(xy('KEY',.9)[0] > xy('KEY',0)[0]+1.5);
    assert(ballAt(scene,roster,4.6).y < 5 && ballAt(scene,roster,4.7).y >= 5);
  } else {
    assert.deepEqual([scene.los,scene.first],[69,77]);
    assert(!roster.RB);
    assert.equal(scene.players.filter(p=>p.kind==='rush').length,4);
    assert(xy('KH',-1.6)[1] > xy('KH',0)[1]+2);
    assert(xy('TR',.8)[0] > xy('RT',.8)[0]+2);
    assert(xy('BW',.8)[1] < -1 && xy('BW',2.25)[1] > 0);
    assert(ballAt(scene,roster,2.2).air);
    assert.equal(ballAt(scene,roster,2.25),null);
  }
}
// Final 23 seconds in Rio, plays 4420, 4489 and 4569. Keep the two misses
// distinct from the catch even when the reader scrubs through a deflection.
for (const scene of [sc_fade,sc_out,sc_drive]) {
  finalize(scene);
  for (const side of ['off','def']) assert.equal(scene.players.filter(p=>p.side===side).length,11);
  const roster = Object.fromEntries(scene.players.map(p=>[p.id,p]));
  const xy = (id,t) => posAt(roster[id].kf,t);
  const ball = t => ballAt(scene,roster,t);
  const gap = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  const stop = scene.moments[0][0];
  const pass = scene.ball[0];
  assert(stop < pass.t && !ball(stop).air && ball(pass.t).air);
  assert(gap(ball(pass.t-.001),ball(pass.t)) < .03);
  if (scene === sc_drive) {
    assert.deepEqual([scene.los,scene.first],[35,45]);
    assert(xy('ZF',stop)[0] > HR && xy('ZF',stop)[1] > 15);
    const caught = ball(5.05);
    assert(ball(5.049).air && !caught.air && gap(ball(5.049),caught) < .03);
    assert(caught.x > HL && caught.x < HR && Math.abs(caught.y-27) < .05);
    assert(Math.abs(ball(scene.end).y-caught.y) < .25);
    continue;
  }
  assert(ball(pass.at-.001).x > FW);
  assert.equal(ball(pass.at),null);
  assert.equal(ball(scene.end),null);
  assert(ball(pass.at-.001).air);
  if (scene === sc_fade) {
    assert.deepEqual([scene.los,scene.first],[98,100]);
    assert(xy('GP',stop)[0]-xy('MS',stop)[0] > 10);
    assert(gap(ball(2.699),ball(2.701)) < .04);
    assert.equal(pass.tip.id,'NW');
    assert(xy('GP',2.7)[1] > 8 && xy('NW',2.7)[1] > 8);
  } else {
    assert.deepEqual([scene.los,scene.first],[95,100]);
    assert(!pass.tip && xy('GP',2.4)[0]-xy('GP',stop)[0] > 3);
    assert(Math.abs(xy('GP',2.4)[1]-5) < .6 && xy('NW',2.4)[1] > 7);
  }
}
// nflverse 2026_01_BAL_IND, play 325. Distances are relative to the snap.
const boot = finalize(sc_boot);
assert.equal(boot.los,49);
assert.equal(boot.first,59);
const at = (id,t) => posAt(boot.players.find(p=>p.id===id).kf,t);
assert(Math.abs(at('C',0)[0]-HR)<.6);
assert(at('Z',0)[0]<at('X',0)[0] && at('X',0)[0]>19);
assert(at('Y',0)[0]>HR && at('U',0)[0]<HR);
// Check the displayed track after marker separation, not just the input path.
for (const [t,x,y] of [[.6,31.3,-7.4],[1.2,34.2,-6],[2.2,40,-6.4]]) {
  const [a,b] = at('RB',t);
  assert(Math.hypot(a-x,b-y)<.65);
}
const step = t => {
  const [x,y] = at('RB',t), [a,b] = at('RB',t+.1);
  return Math.hypot(a-x,b-y);
};
for (let i=1;i<25;i++) assert(Math.abs(step(i/10)-step((i-1)/10))<.2,
  'Abrupt change in Henry’s stride at '+i/10);
const pass = boot.ball[0];
assert.equal(pass.pass,'X');
const markers = Object.fromEntries(boot.players.map(p=>[p.id,p]));
for (const time of [pass.t,pass.at]) {
  const before = ballAt(boot,markers,time-.0001), after = ballAt(boot,markers,time);
  assert(Math.hypot(after.x-before.x,after.y-before.y)<.005,'Ball jumped at '+time);
}
const [catchX,catchY]=at('X',pass.at);
const [endX,endY]=at('X',boot.end);
assert(catchX<9 && endX>catchX+7);
assert.equal(Math.round(catchY),21);
assert.equal(Math.round(endY-catchY),28);
assert.equal(Math.round(100-boot.los-endY),2);
// The black-and-red plates show selected players. Every path still has to
// start on a player, and the illustrations must agree with the counts in print.
const plateList = Object.values(PLATES).flat();
assert.equal(plateList.length,38);
for (const plate of plateList) {
  const players = [...plate.o,...plate.d];
  assert(plate.o.length<=11 && plate.d.length<=11,plate.t);
  for (const [kind,points] of plate.r) {
    const [x,y]=points[0];
    assert(players.some(([u,v])=>x===u && y===v),plate.t+' detached '+kind);
  }
}
const [tampa,man,...rotations] = PLATES.covs;
const drops = p=>p.r.filter(([,a])=>a[0][1]>0 && a.at(-1)[1]>=15);
assert.equal(drops(tampa).length,3);
assert.equal(man.d.filter(d=>d[3]).length,5);
assert.equal(man.z.length,2);
for(const p of rotations) {
  assert.deepEqual(p.d.map(d=>d.slice(0,3)),rotations[0].d.map(d=>d.slice(0,3)),p.t);
  assert.equal(drops(p).length,3,p.t);
}
const rushCount = p=>p.r.filter(([,a])=>a[0][1]>0 && a.at(-1)[1]<0).length;
assert.deepEqual(PLATES.pressure.map(rushCount),[4,4,5,6,4]);
for (const p of PLATES.protect) {
  for(const [kind,path] of p.r) if(kind==='b'||kind==='kb')
    assert(path.every(([,y])=>y<=1),p.t+' downfield pass block');
}
assert.deepEqual(PLATES.protect.map(p=>p.r.filter(([k])=>k==='b'||k==='kb').length),[6,6,6,8,5]);
const [kickoff,punt,fieldGoal] = PLATES.st;
for(const p of PLATES.st) assert.deepEqual([p.o.length,p.d.length],[11,11],p.t);
assert.deepEqual(kickoff.bands,[[0,20],[30,35]]);
assert.equal(kickoff.o.filter(([,y])=>y===40).length,10);
assert.equal(punt.o.filter(([,y])=>y===-.8).length,7);
assert.equal(38+10-fieldGoal.targets[0][1],56);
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
