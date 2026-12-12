// Motion validator: flags players moving faster than a human (teleports) and players who stop
// playing before the end of a scene. Run: node tests/validate.cjs
const { SOURCE } = require('./_load.cjs');
eval(SOURCE + `
const list=[['boot',sc_boot],['arc',sc_arc],['choice',sc_choice],['oz',sc_oz],['screen',sc_screen],['fade',sc_fade],['out',sc_out],['drive',sc_drive],['rpo',sc_rpo],['disguise',sc_disguise],['pressure',sc_pressure],['pick',sc_pick],['strip',sc_strip],['fit',sc_fit],['rush3',sc_rush3],['higgins',sc_higgins],['q_motion',sc_q_motion],['q_empty',sc_q_empty],['q_box',sc_q_box],['q_mug',sc_q_mug],['prog-check',progScene('check')],['prog-scramble',progScene('scramble')]];
['run','pass','pa','screen','gap','fakePull'].forEach(k=>list.push(['line-'+k,lineScene(k)]));
for(const c in COVS) for(const r in ROUTES) list.push(['lab-'+c+'-'+r,buildLab(c,r)]);
for(const c in COVS) for(const r in ROUTES) for(const target of ['X','H','Y','Z','RB']) list.push([c+r+target,buildLab(c,r,{target})]);
for(const c in COVS) for(const r in ROUTES) list.push(['read-'+c+r,buildLab(c,r,{noThrow:true,tEnd:3.2})]);
for(const k of ['match','buzz']) list.push(['three-'+k,threeVariant(k).scene]);
for(const c in COVS) list.push(['gal-'+c,buildLab(c,'verts',{noThrow:true,tEnd:2.2})]);
const OL=['LT','LG','C','RG','RT'];
let bad=0, speed=0;
for(const [name,sc] of list){
  finalize(sc); const end=sc.end!=null?sc.end:sc.t[1]; const out=[];
  if(end>sc.t[1]+1e-6) out.push('  END after t1');
  for(const p of sc.players){ const kf=p.kf; let lastMove=-1, flagged=false;
    for(let t=0;t<=end;t+=0.05){ const a=posAt(kf,t), b=posAt(kf,t+0.05); const v=Math.hypot(b[0]-a[0],b[1]-a[1])/0.05;
      const cap=OL.includes(p.id)?7.2:10.6; if(v>cap && !flagged) {out.push('  SPEED '+p.id+' '+v.toFixed(1)+' yd/s @'+t.toFixed(2)); speed++; flagged=true;}
      if(v>0.4) lastMove=t; }
    const exempt = p.kind==='none' || p.kind==='pp' || p.kind==='fake' || p.id==='QB' || p.after==='stay' || (p.m&&p.m.some(q=>q&&q.stay));
    // A defender can settle alongside his man or sit on a stationary hitch in his flat.
    const markedId = p.assignment?.[0]==='man' ? p.assignment[1] : sc.ball?.[0]?.pass;
    const mark = p.assignment && sc.players.find(x=>x.id===markedId);
    const covered = mark && [end-.8,end-.4,end].every(t=>{
      const a=posAt(kf,t), b=posAt(mark.kf,t);
      return Math.hypot(a[0]-b[0],a[1]-b[1])<2.5;
    });
    // With no throw, a spot-drop defender can hold his assigned landmark.
    const [mode,x,y] = p.assignment || [];
    const [px,py] = posAt(kf,end);
    const holdingZone = !sc.ball?.length && mode==='zone' && (
      Math.hypot(px-x,py-y) <= 3 || sc.players.some(o=>{
        if(o.side!=='off' || !['X','H','Y','Z','RB'].includes(o.id)) return false;
        const [rx,ry]=posAt(o.kf,end);
        // Underneath defenders squeeze toward the nearest route, or sit on a keyed back.
        return Math.hypot(px-rx,py-ry)<2.5 ||
          Math.hypot(px-(x+.62*(rx-x)), py-(y+.4*(ry-y)))<.5;
      })
    );
    if(!exempt && !covered && !holdingZone && lastMove < end-0.9) out.push('  idle '+p.id+' ('+(p.kind||'route')+') last move '+lastMove.toFixed(2)+' / end '+end);
  }
  if(out.length){bad++; console.log(name+' end='+end+'\\n'+out.join('\\n'));}
}
console.log('scenes with issues:',bad,'of',list.length,'· speed violations:',speed); if (bad) process.exitCode = 1;`);
