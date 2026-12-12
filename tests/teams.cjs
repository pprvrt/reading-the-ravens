// Colour validator: within each scene, the offense must be one team and the defense the other
// (Ravens purple vs opponent slate). Run: node tests/teams.cjs
const { SOURCE } = require('./_load.cjs');
eval(SOURCE + `
const list={sc_boot,sc_arc,sc_choice,sc_oz,sc_screen,sc_fade,sc_out,sc_drive,sc_rpo,sc_disguise,sc_pressure,sc_pick,sc_strip,sc_fit,sc_rush3,sc_higgins,sc_q_motion,sc_q_empty,sc_q_box,sc_q_mug,sc_field,sc_gaps,prog_check:progScene('check'),prog_scramble:progScene('scramble')};
['run','pass','pa','screen','gap','fakePull'].forEach(k=>list['line-'+k]=lineScene(k));
for(const k in PERS) list['pers'+k]=persScene(k);
for(const c in COVS) list['lab'+c]=buildLab(c,'smash');
for(const k of ['match','buzz']) list['three-'+k]=threeVariant(k).scene;
for(const n in list){const sc=list[n]; const o=new Set(sc.players.filter(p=>p.side!=='def').map(p=>p.team||'B')), d=new Set(sc.players.filter(p=>p.side==='def').map(p=>p.team||'B'));
 const bad=[...o].some(t=>d.has(t))||o.size>1||d.size>1; if(bad) process.exitCode=1; console.log((bad?'BAD ':'ok  ')+n.padEnd(14),'off',[...o].join(),'def',[...d].join());}`);
