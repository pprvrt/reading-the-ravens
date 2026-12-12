/* ===================== PLAYBOOK PLATES =====================
   Small static diagrams in the style of a coach's whiteboard: ink on paper, O's for the offense,
   squares for the defense, one accent colour reserved for the read or the key action.
   Coordinates: x = yards from the ball (left negative), y = yards from the line of scrimmage. */
let PLATE_ID = 0;
function plateSVG(sp) {
  const v = Object.assign({ x0: -25, x1: 25, y0: -7, y1: 15 }, sp.v || {});
  // wide plates compress the field outside the tackle box, as coaches do on a whiteboard
  const cmp = sp.cmp != null ? sp.cmp : (v.x1 - v.x0) > 30, CB = 7, CF = 0.5;
  const fx = x => !cmp || Math.abs(x) <= CB ? x : Math.sign(x) * (CB + (Math.abs(x) - CB) * CF);
  const vx0 = fx(v.x0), vx1 = fx(v.x1);
  const K = 480 / (vx1 - vx0), W = 480, H = Math.round((v.y1 - v.y0) * K), sc = sp.s || Math.min(1.35, Math.max(0.8, K / 12));
  const X = x => ((fx(x) - vx0) * K).toFixed(1), Y = y => ((v.y1 - y) * K).toFixed(1);
  const id = 'pl' + (++PLATE_ID);
  let h = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${sp.t.replace(/"/g, '')} diagram" style="--s:${sc.toFixed(2)}">`;
  h += `<defs><marker id="${id}a" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="${(8 * sc).toFixed(1)}" markerHeight="${(8 * sc).toFixed(1)}" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M0,0L10,5L0,10z" class="pa"/></marker>`;
  h += `<marker id="${id}k" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="${(10 * sc).toFixed(1)}" markerHeight="${(10 * sc).toFixed(1)}" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M0,0L10,5L0,10z" class="pk"/></marker></defs>`;
  if (sp.ez != null) h += `<rect x="0" y="0" width="${W}" height="${Y(sp.ez)}" class="pez"/><line x1="0" x2="${W}" y1="${Y(sp.ez)}" y2="${Y(sp.ez)}" class="pgoal"/>`;
  if (sp.ezb != null) h += `<rect x="0" y="${Y(sp.ezb)}" width="${W}" height="${(H - +Y(sp.ezb)).toFixed(1)}" class="pez"/><line x1="0" x2="${W}" y1="${Y(sp.ezb)}" y2="${Y(sp.ezb)}" class="pgoal"/>`;
  // Rulebook areas span the field. Coverage ovals are approximate landmarks.
  for (const [low, high] of sp.bands || []) {
    h += `<rect x="0" y="${Y(high)}" width="${W}" height="${Y(low)-Y(high)}" class="pband"/>`;
  }
  (sp.lines || []).forEach(l => { h += `<line x1="0" x2="${W}" y1="${Y(l[0])}" y2="${Y(l[0])}" class="pyard"/>` + (l[1] ? `<text x="${W - 4}" y="${(+Y(l[0]) - 4).toFixed(1)}" class="ptx" text-anchor="end">${l[1]}</text>` : ''); });
  if (sp.los !== false) h += `<line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" class="plos"/>`;
  (sp.z || []).forEach(z => { const zl = +X(z[0] - z[2]), zr = +X(z[0] + z[2]); h += `<ellipse cx="${((zl + zr) / 2).toFixed(1)}" cy="${Y(z[1])}" rx="${((zr - zl) / 2).toFixed(1)}" ry="${(z[3] * K).toFixed(1)}" class="pz"/>`; if (z[4]) h += `<text x="${((zl + zr) / 2).toFixed(1)}" y="${Y(z[1])}" class="pzl" text-anchor="middle" dominant-baseline="central">${z[4]}</text>`; });
  (sp.r || []).forEach(r => {
    const [k, pts, lab] = r;
    const P = pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ');
    const cls = { r: 'pr', k: 'pkey', b: 'pr', kb: 'pkey', run: 'prun', m: 'pmot', d: 'pdef', x: 'prush', kr: 'pkrun' }[k] || 'pr';
    const mk = (k === 'b' || k === 'kb' || k === 'm') ? '' : ` marker-end="url(#${id}${k === 'k' || k === 'kr' ? 'k' : 'a'})"`;
    h += `<polyline points="${P}" class="${cls}"${mk}/>`;
    if (k === 'b' || k === 'kb') {
      const a = pts[pts.length - 2], b = pts[pts.length - 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * .52, ny = dx / L * .52;
      h += `<line x1="${X(b[0] + nx)}" y1="${Y(b[1] + ny)}" x2="${X(b[0] - nx)}" y2="${Y(b[1] - ny)}" class="${k === 'kb' ? 'pkey' : 'pr'}" style="stroke-width:2.2"/>`;
    }
    if (lab) { const e = pts[pts.length - 1]; h += `<text x="${X(e[0] + (lab[1] || 0))}" y="${Y(e[1] + (lab[2] || 0.9))}" class="ptx" text-anchor="middle">${lab[0]}</text>`; }
  });
  for (const [x, y] of sp.targets || []) {
    h += `<circle cx="${X(x)}" cy="${Y(y)}" r="${6*sc}" class="ptarget"/>`;
  }
  (sp.o || []).forEach(o => {
    const [x, y, f, lab] = o;
    const rr = 9.5 * sc;
    const lbl = lab || (f === 'C' ? 'C' : '');
    h += `<circle cx="${X(x)}" cy="${Y(y)}" r="${rr.toFixed(1)}" class="${f === 'K' ? 'pof' : 'po'}"/>`;
    if (lbl) h += `<text x="${X(x)}" y="${(+Y(y) + 0.5).toFixed(1)}" class="${f === 'K' ? 'polf' : 'pol'}" text-anchor="middle" dominant-baseline="central">${lbl}</text>`;
  });
  (sp.d || []).forEach(d => {
    const rr = 9.2 * sc, dx = +X(d[0]), dy = +Y(d[1]);
    h += `<rect x="${(dx - rr).toFixed(1)}" y="${(dy - rr).toFixed(1)}" width="${(rr * 2).toFixed(1)}" height="${(rr * 2).toFixed(1)}" rx="${(2.6 * sc).toFixed(1)}" class="pdr${d[3] ? ' pdrk' : ''}"/>`;
    h += `<text x="${dx.toFixed(1)}" y="${(dy + 0.5).toFixed(1)}" class="pd${d[3] ? ' pdk' : ''}" text-anchor="middle" dominant-baseline="central">${d[2]}</text>`;
  });
  (sp.n || []).forEach(n => { h += `<circle cx="${X(n[0])}" cy="${Y(n[1])}" r="${(8.5 * sc).toFixed(1)}" class="pnum"/><text x="${X(n[0])}" y="${(+Y(n[1]) + .5).toFixed(1)}" class="pnumt" text-anchor="middle" dominant-baseline="central">${n[2]}</text>`; });
  (sp.tx || []).forEach(t => { h += `<text x="${X(t[0])}" y="${Y(t[1])}" class="ptx${t[3] ? ' ' + t[3] : ''}" text-anchor="${t[4] || 'middle'}">${t[2]}</text>`; });
  return h + '</svg>';
}
function mountPlates(host, list) {
  host.classList.add('plates', 'wide');
  const wideSet = list.some(sp => sp.v && (sp.v.x1 - sp.v.x0) > 30 || !sp.v);
  host.classList.add(host.dataset.cols === '3' || !wideSet ? 'cols3' : 'cols2');
  if (host.dataset.title) hx('div', { class: 'plates-head' }, host, '<b>' + host.dataset.title + '</b>' + (host.dataset.sub ? '<span>' + host.dataset.sub + '</span>' : ''));
  if (host.dataset.key != null) hx('p', { class: 'plate-key' }, host, 'Circles show the offense and squares show the defense. Red marks the key action or player. A line ending in a bar shows a block. Some drawings show only the players involved.');
  list.forEach(sp => {
    const f = hx('figure', { class: 'plate' + (sp.tall ? ' tall' : '') }, host);
    f.innerHTML = plateSVG(sp) + `<figcaption><b>${sp.t}</b>${sp.c}</figcaption>`;
  });
}

/* ---- building blocks ---- */
const OLp = () => [[-4,-.8], [-2,-.8], [0,-.8,'C'], [2,-.8], [4,-.8]];
const GUN = (rb=2.2) => [[0,-4.6,0,'Q'], [rb,-4.6,0,'R']];
const UC = (rbY=-6.5) => [[0,-2.8,0,'Q'], [0,rbY,0,'R']];
const spread = [...OLp(), ...GUN(), [-20,-.8], [-12,-1.7], [12,-1.7], [20,-.8]];
const halves = [[-12.5,19,11.8,3.8,'deep ½'], [12.5,19,11.8,3.8,'deep ½']];
const thirds = [[-17,17.4,7.8,3.4,'⅓'], [0,18,8,3.4,'⅓'], [17,17.4,7.8,3.4,'⅓']];

// Change the fit, not the pre-snap look. F kicks out and the left guard pulls.
const edgeFit = {
  v: {x0:-11, x1:14, y0:-7.7, y1:7.7},
  o: [...OLp(), [6.2,-.8,0,'Y'], [4,-4.4,0,'F'], ...UC()],
  d: [[-5,1.2,'E'], [-1,1.2,'T'], [3,1.2,'T'], [8.6,1.4,'E',1], [-2,4.8,'M'], [4.8,4.8,'W'], [12,5,'S']],
};
const powerBlocks = [
  ['b',[[-4,-.8],[-4.7,.35]]], ['b',[[0,-.8],[-.8,.35]]],
  ['b',[[2,-.8],[1,1.3],[-1.4,3.8]]], ['b',[[4,-.8],[3.35,.35]]],
  ['b',[[6.2,-.8],[3.9,.8]]]
];

// Keep the same shell in all three rotations. Only the near corner, safety
// and linebacker change jobs. Omit the rest of the front and underneath help.
function coverThree(title, key, drops, zone, label, caption) {
  return {
    t: 'Cover 3 '+title, v: {x0:-25, x1:25, y0:-7.8, y1:22},
    o: [...OLp(), ...UC(), [6.2,-.8,0,'Y'], [-20,-.8], [-12,-1.7], [20,-1.7]],
    z: [...thirds, zone],
    d: [[-11,12,'F'], [11,12,'S',key==='S'], [-20,6,'C'], [16.8,4.8,'C',key==='C'], [5,4,'L']],
    r: [['d',[[-11,12],[0,16.4]]], ['d',[[-20,6],[-18,15.8]]], ...drops],
    tx: [label], c: caption
  };
}
const rightThird = ['d',[[16.8,4.8],[19,10],[18,15.8]]];
const hookDrop = ['d',[[5,4],[4,8]]];
const middleRush = [
  ['x',[[-5.8,1.2],[-6,-2]]], ['x',[[-1,1.2],[-1,-2]]], ['x',[[3,1.2],[3,-2]]],
  ['k',[[-2,4.6],[-3,1.4],[-3,-2.4]]], ['k',[[2.4,4.6],[1,1.4],[1,-2.4]]]
];

const PLATES = {
  fits: [
    { ...edgeFit, t: 'Box',
      r: [...powerBlocks, ['kb',[[4,-4.4],[7.7,-.3]]], ['b',[[-2,-.8],[-1.6,-2.1],[4.9,-2.1],[5,3.6]]],
          ['run',[[0,-6.5],[2.2,-4],[5.1,-2.7],[7.1,-.9],[6.1,2],[5.9,4.8]]], ['k',[[8.6,1.4],[8,-.25]]]],
      tx: [[10,-2.1,'outside arm free'], [5.4,6.6,'back inside','pacc']],
      c: 'Watch the red end meet the fullback (F). He takes on the block with his inside shoulder and keeps his outside arm free. The runner has to cut back toward the linebackers.' },
    { ...edgeFit, t: 'Spill',
      r: [...powerBlocks, ['kb',[[4,-4.4],[7.9,-1.3]]], ['b',[[-2,-.8],[-1.6,-2.1],[4,-2.1],[8,-3],[10,1.8]]],
          ['run',[[0,-6.5],[2.5,-6.1],[7.8,-3.6],[11.3,.8],[11.4,3.3]]],
          ['k',[[8.6,1.4],[7.5,.4],[7,-1.5]]], ['d',[[4.8,4.8],[9.4,3.5]]], ['d',[[12,5],[11.7,3.4]]]],
      tx: [[10.5,-4.5,'wrong arm','pacc'], [7.6,6.6,'force it wide','pacc']],
      c: 'Same kick-out block. This time the end drives his outside shoulder into the inside half of F. That’s a “wrong arm.” The runner bounces wide, where the safety and a scraping linebacker can close.' },
  ],
  covs: [
    { t: 'Tampa 2', v: {x0:-25, x1:25, y0:-6.5, y1:24}, o: spread,
      z: [...halves, [0,15,4,3.4], [-20,5,4,2.4], [20,5,4,2.4], [-9,9,4,2.6], [9,9,4,2.6]],
      d: [[-19,4.5,'C'], [19,4.5,'C'], [-9,5,'W'], [0,4.4,'M',1], [9,5,'L'], [-12,12,'S'], [12,12,'S']],
      r: [['r',[[12,-1.7],[6,7],[2.6,16.6]]], ['k',[[0,4.4],[0,9],[1,15.4]]],
          ['d',[[-9,5],[-9,9]]], ['d',[[9,5],[9,9]]], ['d',[[-12,12],[-12,16.6]]], ['d',[[12,12],[12,16.6]]]],
      tx: [[-4,11.8,'carry','pacc']],
      c: 'Follow the inside receiver up the seam. The middle linebacker (M) runs deep with him between the two safeties. That helps protect the middle but leaves room for a shorter throw underneath.' },
    { t: '2-Man (Cover 2 Man)', v: {x0:-25, x1:25, y0:-6.5, y1:24}, o: spread, z: halves,
      d: [[-18,2,'C',1], [18,2,'C',1], [-10,2,'N',1], [10,3.5,'L',1], [3,4.4,'M',1], [-11,12,'S'], [11,12,'S']],
      r: [['r',[[-20,-.8],[-20,10]]], ['r',[[20,-.8],[20,10]]], ['r',[[-12,-1.7],[-12,5],[-4,8]]],
          ['r',[[12,-1.7],[12,5],[4,8]]], ['r',[[2.2,-4.6],[10,-3.6],[15,-1.7]]],
          ['k',[[-18,2],[-18,8]]], ['k',[[18,2],[18,8]]], ['k',[[-10,2],[-10,4],[-5,6.2]]],
          ['k',[[10,3.5],[9,4.9],[5,6.2]]], ['k',[[3,4.4],[6,1.5],[13,.1]]]],
      tx: [[0,12,'man underneath','pacc']],
      c: 'Two safeties split the deep field. Each of the five red defenders has a man, including M on the running back. With help over the top, defenders can trail their receivers and play underneath the throw.' },
    coverThree('Sky', 'S', [rightThird, hookDrop, ['k',[[11,12],[13.3,5.9]]]],
      [15,5.5,5.5,2.2], [15,2,'safety to the flat','pacc'],
      'Both corners drop deep. The far safety takes the middle third. Watch the red safety come down outside to cover the curl and flat.'),
    coverThree('Buzz', 'S', [rightThird, ['k',[[11,12],[5,8]]], ['d',[[5,4],[13.3,5.9]]]],
      [5,8,4.6,2.3], [0,11,'safety to the hook','pacc'],
      'The same three defenders go deep. Now the red safety drops inside to the hook, where he can cut off a crossing route. The linebacker (L) widens to the flat.'),
    coverThree('Cloud', 'C', [hookDrop, ['d',[[11,12],[17,15.8]]], ['k',[[16.8,4.8],[21.5,4.6]]]],
      [19,4.7,5.5,2.3], [15.4,1.1,'corner in the flat','pacc'],
      'This time the red corner stays low to take the flat. The safety on his side takes the outside third over him. Two safeties and one corner now divide the deep field.'),
  ],
  pressure: [
    { t: 'T–E twist', v: {x0:-10, x1:10, y0:-6, y1:5},
      o: [...OLp(), [0,-4.6,0,'Q']], d: [[3,1.4,'T',1], [6,1.4,'E',1], [-1,1.4,'T'], [-5,1.4,'E']],
      r: [['k',[[3,1.4],[5.3,-1.7]]], ['k',[[6,1.4],[5.3,.5],[1.2,.35],[1,-2.8]]],
          ['x',[[-1,1.4],[-1,-1.7]]], ['x',[[-5,1.4],[-5.5,-1.7]]]],
      tx: [[5.6,-2.9,'1st','pacc'], [2,-3.5,'2nd','pacc']],
      c: 'Read the letters in order. The tackle (T) goes first, driving outside to occupy the blockers. The end (E) loops behind him and attacks inside. Watch whether the guard and tackle trade assignments.' },
    { t: 'E–T twist', v: {x0:-10, x1:10, y0:-6, y1:5},
      o: [...OLp(), [0,-4.6,0,'Q']], d: [[3,1.4,'T',1], [6,1.4,'E',1], [-1,1.4,'T'], [-5,1.4,'E']],
      r: [['k',[[6,1.4],[3,-.25],[3,-1.7]]], ['k',[[3,1.4],[4,.5],[6.8,.1],[5.6,-2.8]]],
          ['x',[[-1,1.4],[-1,-1.7]]], ['x',[[-5,1.4],[-5.5,-1.7]]]],
      tx: [[2.6,-2.9,'1st','pacc'], [6.4,-3.8,'2nd','pacc']],
      c: 'Reverse the order. The end cuts inside first, between the guard and tackle. If the offensive tackle follows him in, the defensive tackle can loop around the open edge.' },
    { t: 'Fire zone', v: {x0:-25, x1:25, y0:-6.5, y1:22}, o: spread,
      z: [...thirds, [-13,6,5,2.4], [0,7,4,2.4], [13,6,5,2.4]],
      d: [[-5.8,1.2,'E'], [-1,1.2,'T'], [3,1.2,'T'], [6,1.2,'E',1], [-2,4.6,'M',1], [2.4,4.6,'W',1],
          [12,5,'N'], [-12,5,'S'], [0,12,'F'], [-20,7,'C'], [20,7,'C']],
      r: [...middleRush, ['k',[[6,1.2],[5.5,5.5],[1,7.4]]],
          ['d',[[-20,7],[-18,15.8]]], ['d',[[0,12],[0,16.3]]], ['d',[[20,7],[18,15.8]]]],
      tx: [[5,9.5,'end drops','pacc']],
      c: 'Count the arrows crossing the line. Three linemen and two linebackers rush. The right end drops into the middle between the safety and nickel (N). That leaves three underneath and three deep.' },
    { t: 'Cover 0 blitz', v: {x0:-25, x1:25, y0:-6.5, y1:14}, o: spread,
      d: [[-5.8,1.2,'E'], [-1,1.2,'T'], [3,1.2,'T'], [6,1.2,'E'], [-2,4.6,'M',1], [2.4,4.6,'W',1],
          [-20,2,'C'], [20,2,'C'], [-12,2.2,'N'], [12,2.6,'S'], [5.4,5.5,'S']],
      r: [...middleRush, ['x',[[6,1.2],[6.2,-2]]]],
      tx: [[0,10,'no deep help','pacc']],
      c: 'The same linebackers come, but this time both ends rush too. That makes six. Five defenders take the five eligible receivers man-to-man. The zero means no deep help if a receiver gets free.' },
    { t: 'Creeper', v: {x0:-25, x1:25, y0:-6.5, y1:14}, o: spread,
      d: [[-5.8,1.2,'E',1], [-1,1.2,'T'], [3,1.2,'T'], [6,1.2,'E'], [2.4,4.6,'W',1], [-2,4.6,'M'],
          [-12,5,'N'], [12,5,'S'], [0,12.6,'F'], [-20,7,'C'], [20,7,'C']],
      r: [['k',[[-5.8,1.2],[-6.3,4],[-6,7]]], ['d',[[-2,4.6],[2,8.2]]], ['x',[[-1,1.2],[-1,-2]]], ['x',[[3,1.2],[3,-2]]],
          ['x',[[6,1.2],[6.2,-2]]], ['k',[[2.4,4.6],[1,1.4],[1,-2.4]]]],
      tx: [[-6,9,'end drops','pacc'], [5.8,4.4,'rush','pacc']],
      c: 'Four linemen show rush. The left end drops into coverage and the linebacker marked W attacks from depth. Count again. Still four. The offense has to account for a rusher coming from a different place.' },
  ],
  protect: [
    { t: 'Full slide', v: {x0:-11, x1:11, y0:-7, y1:6},
      o: [...OLp(), ...GUN(-2.2)], d: [[-6.6,1.4,'E',1], [-1,1.4,'T'], [3,1.4,'T'], [6.6,1.4,'E'], [-2.6,4.6,'M'], [2.6,4.6,'W']],
      r: [...OLp().map(([x,y])=>['b',[[x,y],[x+1.25,-1.8]]]), ['kb',[[-2.2,-4.6],[-5.4,-3],[-6.2,-1.2]]]],
      tx: [[3.8,-4.4,'slide right →','pacc']],
      c: 'All five linemen step right. Each takes the threat in the gap to his right. Follow the back (R) the other way. He protects the edge the left tackle just left.' },
    { t: 'Man protection (big on big)', v: {x0:-11, x1:11, y0:-7, y1:6},
      o: [...OLp(), ...GUN(-2.2)], d: [[-6.6,1.4,'E'], [-1.9,1.4,'T'], [2.6,1.4,'T'], [6.6,1.4,'E'], [0,4.6,'M'], [-3.6,4.6,'W',1]],
      r: [['b',[[-4,-.8],[-5.9,.05]]], ['b',[[-2,-.8],[-1.9,.35]]], ['b',[[0,-.8],[0,.35]]], ['d',[[0,4.6],[0,.85]]],
          ['b',[[2,-.8],[2.5,.35]]], ['b',[[4,-.8],[5.9,.05]]], ['kb',[[-2.2,-4.6],[-3,-2.6],[-3.1,-1.5]]], ['d',[[-3.6,4.6],[-3.1,1],[-3.1,-1]]]],
      tx: [[-7,3.6,'back on W','pacc']],
      c: 'The two guards and two tackles take the four defensive linemen. In this call the center takes the Mike (M) if he rushes. The back checks the other linebacker (W) and meets him in the backfield.' },
    { t: 'Half-slide', v: {x0:-11, x1:11, y0:-7, y1:6},
      o: [...OLp(), ...GUN(-2.2)], d: [[-6.6,1.4,'E'], [-1.9,1.4,'T'], [3,1.4,'T'], [6.6,1.4,'E'], [-3.6,4.6,'M',1], [2.6,4.6,'W']],
      r: [['b',[[-4,-.8],[-5.9,.05]]], ['b',[[-2,-.8],[-1.9,.35]]], ...OLp().slice(2).map(([x,y])=>['b',[[x,y],[x+1.25,-1.8]]]),
          ['kb',[[-2.2,-4.6],[-3,-2.6],[-3.1,-1.5]]], ['d',[[-3.6,4.6],[-3.1,1],[-3.1,-1]]]],
      tx: [[4,-4.4,'slide side','pacc'], [-6,-4.4,'man side','pacc']],
      c: 'Start at the center. He slides right with the right guard and tackle. On the left, the guard and tackle take the two linemen. The back checks for a blitz on that side, starting inside.' },
    { t: 'Max protection', v: {x0:-13, x1:13, y0:-8, y1:7},
      o: [...OLp(), ...UC(-6.4), [6.2,-.8,0,'Y'], [-6.2,-1.7,0,'F'], [-12,-.8], [12,-1.7]],
      d: [[-5.6,1.4,'E'], [-1,1.4,'T'], [3,1.4,'T'], [8.4,1.4,'E'], [-2.4,4.6,'M'], [3.6,4.6,'W']],
      r: [['b',[[-4,-.8],[-4.8,.2]]], ['b',[[-2,-.8],[-1.45,.2]]], ['b',[[0,-.8],[-.55,.2]]],
          ['b',[[2,-.8],[2.55,.2]]], ['b',[[4,-.8],[3.45,.2]]], ['b',[[6.2,-.8],[7.6,.4]]],
          ['b',[[-6.2,-1.7],[-7.1,-.3]]], ['b',[[0,-6.4],[2.8,-3.2],[3,-1.7]]],
          ['k',[[-12,-.8],[-12,6.2]]], ['k',[[12,-1.7],[12,6.2]]]],
      tx: [[-7,-5,'eight protect'], [7,-5,'two release','pacc']],
      c: 'Only the two wide receivers release. The tight end (Y), fullback (F) and running back stay with the five linemen. Eight protect the quarterback, buying time for two deep routes.' },
    { t: 'Hot route (sight adjustment)', v: {x0:-17,x1:9,y0:-6.5,y1:9},
      o: [...OLp(), ...GUN(), [-15.5,-.8], [-10.5,-1.7,'K','H'], [7.8,-1.7]],
      d: [[-6.2,1.2,'E'], [-1.4,1.2,'T'], [2.6,1.2,'T'], [6.2,1.2,'E'], [.8,3.8,'M'], [-9,4.8,'S',1], [-15.5,5.4,'C']],
      r: [['b',[[-4,-.8],[-5.4,0]]], ['b',[[-2,-.8],[-1.6,.2]]], ['b',[[0,-.8],[.6,.4]]], ['b',[[2,-.8],[2.4,.2]]], ['b',[[4,-.8],[5.4,0]]],
          ['r',[[2.2,-4.6],[7,-3]]], ['x',[[-6.2,1.2],[-5.8,-.8]]], ['x',[[-1.4,1.2],[-1.4,-.23]]],
          ['x',[[.8,3.8],[.6,.8]]], ['x',[[2.6,1.2],[2.6,-.23]]], ['x',[[6.2,1.2],[5.8,-.8]]],
          ['x',[[-9,4.8],[-7.6,-1.5],[-3.2,-3.8]]], ['k',[[-10.5,-1.7],[-10.5,.8],[-5.6,6]]]],
      tx: [[-11.8,6.6,'unblocked','pacc'], [-4,7.4,'hot','pacc']],
      c: 'Six rushers, five blockers. The back releases to the right, leaving the safety on the left unblocked. The slot (H) sees him coming and breaks inside. A quick throw into the space he vacated can beat the rush.' },
  ],
  quick: [
    { t: 'Stick', o: [...OLp(), ...GUN(), [-20,-.8], [8,-1.7], [14,-1.7], [20,-.8]],
      d: [[14,5.6,'S',1], [4,6,'W'], [18,7,'C']],
      r: [['r',[[20,-.8],[20,12]]], ['k',[[14,-1.7],[16,.6],[22,1.4]]],
          ['k',[[8,-1.7],[8,6],[9.4,5.2]]], ['r',[[-20,-.8],[-20,5],[-20.6,4.4]]]],
      n: [[23,3.1,'1'], [9.5,7.6,'2']],
      c: 'Three receivers line up right. The widest runs deep. The next races to the flat. The innermost stops at six yards and turns to the quarterback. If the safety follows the flat route, throw the stick. If he stays inside, take the flat.' },
    { t: 'Slant–flat', o: [...OLp(), ...GUN(), [-20,-.8], [-12,-1.7], [14,-1.7], [20,-.8]],
      d: [[13.4,3.5,'S',1], [21,6.4,'C'], [5,5,'W']],
      r: [['k',[[20,-.8],[20,2],[13.6,7]]], ['k',[[14,-1.7],[17,.2],[22,1]]],
          ['r',[[-20,-.8],[-20,2],[-13.6,7]]], ['r',[[-12,-1.7],[-16,.2],[-22,1]]]],
      n: [[22.6,2.7,'1'], [12,8.4,'2']],
      c: 'Watch the two receivers switch lanes. The inside receiver runs to the flat. If the safety goes with him, the outside receiver can catch the slant behind him. If the safety sits under the slant, look outside.' },
    { t: 'Spacing', o: [...OLp(), ...GUN(-2.2), [-20,-.8], [7,-1.7], [13,-1.7], [20,-.8]],
      d: [[-14,5,'N'], [-3,5.4,'M'], [5.2,6.7,'W',1], [15.2,6.7,'S',1], [22.8,9,'C']],
      r: [['k',[[20,-.8],[16,2],[10,5.8],[10,4.6]]], ['k',[[13,-1.7],[15,.5],[22.5,2.2]]],
          ['k',[[7,-1.7],[4,2],[1,5.8],[1,4.6]]], ['r',[[-2.2,-4.6],[-9,-2.6],[-22,1]]], ['r',[[-20,-.8],[-12,5],[-12,4]]]],
      n: [[22,4,'1'], [10,8,'2'], [1,8,'3']],
      c: 'Two receivers settle about six yards deep while a third stretches the defense toward the flat. Watch the two red defenders try to cover three short windows. If both widen, look back over the ball.' },
    { t: 'Drive', o: spread,
      d: [[1,6.4,'M',1], [-12,6,'N'], [9,7,'S'], [0,13.6,'F']],
      r: [['k',[[-12,-1.7],[-8,2.4],[6,3],[15,3.4]]], ['k',[[-20,-.8],[-20,10.6],[-1,11.2],[5,11.2]]],
          ['r',[[12,-1.7],[12,14]]], ['r',[[20,-.8],[20,14]]]],
      n: [[6,1.2,'1'], [7,12.4,'2']],
      c: 'Both routes start on the same side. A shallow cross runs underneath a deeper in-breaking route, the dig. If the middle linebacker jumps the shallow, look behind him for the dig. If he sinks, take the short throw.' },
    { t: 'Y-Cross', v: {x0:-25,x1:25,y0:-6.5,y1:22},
      o: [...OLp(), ...GUN(-2.2), [-20,-1.7], [-6.2,-.8,0,'Y'], [12,-1.7], [20,-.8]],
      d: [[-11,6,'W'], [11,8,'S',1], [0,16,'F'], [17,9,'C']],
      r: [['k',[[-6.2,-.8],[-5,6],[0,10],[14,15],[18,16]]], ['r',[[-20,-1.7],[-20,12],[-12,14],[-14,12]]],
          ['r',[[20,-.8],[20,20]]], ['r',[[12,-1.7],[13,3],[21,4]]], ['r',[[-2.2,-4.6],[-10,-2],[-18,1]]]],
      n: [[22.6,19,'1'], [22.6,5.5,'2'], [15.5,17.6,'3']],
      c: 'An Air Raid staple. Check the deep ball on the right, then the short out. As the safety steps toward the out, look behind him for Y crossing from the far side. The longer route needs time to arrive.' },
  ],
  pa: [
    { t: 'Yankee (post–over)', v: {x0:-25,x1:25,y0:-8,y1:26},
      o: [...OLp(), ...UC(-6.4), [6.2,-.8,0,'Y'], [-6.2,-1.7,0,'F'], [-20,-.8], [20,-1.7]],
      d: [[0,18.5,'F',1], [-17,7,'C'], [17,7,'C'], [-3,5,'M'], [3,5,'W']],
      r: [['m',[[0,-2.8],[1.6,-4],[1.5,-7]]], ['m',[[0,-6.4],[1.6,-4],[3.4,-2]]],
          ['b',[[-6.2,-1.7],[-7.6,-.2]]], ['b',[[6.2,-.8],[7.6,.2]]],
          ['k',[[-20,-.8],[-20,11],[-5,21],[4,24]]], ['k',[[20,-1.7],[20,10],[0,15],[-16,17]]]],
      n: [[5.6,24.2,'1'], [-19.5,18.3,'2']],
      c: 'The run fake gives two deep routes time to cross. The post angles toward the goalposts over the top of a deep crossing route, the “over.” If the lone deep safety stays with the post, look underneath him for the over.' },
    { t: 'Drift', v: {x0:-25,x1:25,y0:-8,y1:20},
      o: [...OLp(), ...UC(-6.4), [6.2,-.8,0,'Y'], [-17,-.8,'K','X'], [14,-1.7], [20,-1.7]],
      d: [[-3,5,'M',1], [3,5,'W',1], [0,16,'F'], [17,7,'C'], [-20,7,'C']],
      r: [['m',[[0,-2.8],[1.6,-4],[1.5,-6.8]]], ['m',[[0,-6.4],[1.6,-4],[5,-1.8]]],
          ['d',[[-3,5],[-1,2]]], ['d',[[3,5],[5,2]]], ['k',[[-17,-.8],[-15,8],[-9,11.5],[-1,12]]],
          ['r',[[20,-1.7],[20,18]]], ['b',[[6.2,-.8],[7.6,.2]]], ['r',[[14,-1.7],[14,4],[22,5]]]],
      tx: [[-6,14,'behind the linebackers','pacc']],
      c: 'Watch the linebackers step toward the run fake on the right. From the other side, X breaks in behind them and flattens across the open space. The quarterback wants the ball there before they recover.' },
    { t: 'Keeper (bootleg)', v: {x0:-25,x1:25,y0:-10,y1:20},
      o: [...OLp(), ...UC(-6.4), [6.2,-.8,0,'Y'], [5.4,-3.5,0,'F'], [-20,-.8], [20,-1.7]],
      d: [[-3,5,'M'], [3,5,'W'], [0,15,'F'], [-17,7,'C'], [15,7,'C']],
      r: [['m',[[0,-2.8],[1.7,-4.3],[-4,-7],[-10,-6]]], ['m',[[0,-6.4],[1.7,-4.3],[5.2,-1.8]]],
          ['k',[[5.4,-3.5],[2.2,-1.87],[-5,-2],[-12,2.6]]], ['k',[[20,-1.7],[18,9],[-12,13]]],
          ['r',[[-20,-.8],[-20,18]]], ['b',[[6.2,-.8],[7.6,.2]]]],
      n: [[-14,4,'1'], [-14,14.6,'2']], tx: [[-11,-8.4,'QB rolls left','pacc']],
      c: 'Fake right, roll left. A deep route clears space, a crosser comes underneath it and the fullback (F) slips into the flat. The quarterback can check the short and intermediate throws on the move. Think back to Baltimore’s opening snap.' },
  ],
  runs: [
    { t: 'Duo', v: {x0:-9.5,x1:10.5,y0:-7.6,y1:7.6},
      o: [...OLp(), [6.2,-.8,0,'Y'], ...UC(-6.6)],
      d: [[-5,1.4,'E'], [-1,1.4,'T'], [3,1.4,'T'], [7.4,1.4,'E'], [-1.6,4.8,'W'], [3.4,4.8,'M',1]],
      r: [['b',[[-2,-.8],[-1.45,.4]]], ['b',[[0,-.8],[-.55,.4]]], ['b',[[2,-.8],[2.55,.4]]],
          ['b',[[4,-.8],[3.45,.4]]], ['b',[[-4,-.8],[-4.8,.4]]], ['b',[[6.2,-.8],[7,.4]]],
          ['run',[[0,-6.6],[1.2,-3.6],[1.2,2.4],[.6,6]]]],
      tx: [[-2.8,-3.3,'double'], [3.8,-3.3,'double'], [3.5,6.6,'read M','pacc']],
      c: 'Find the two pairs of linemen working together. Nobody pulls. The back presses downhill and reads the Mike (M). Here he cuts inside. If the Mike plugs that lane, the back can bounce outside.' },
    { t: 'Trap', v: {x0:-9.5,x1:10.5,y0:-7.6,y1:6.8},
      o: [...OLp(), ...UC(-6.6)],
      d: [[-4.6,1.2,'E'], [-1,1.2,'T'], [3.5,1.6,'T',1], [6,1.2,'E'], [-.7,4.8,'M'], [5.1,4.8,'W']],
      r: [['b',[[-2,-.8],[-2.4,-1.9],[1.6,-2.25],[3,-.6]]], ['b',[[0,-.8],[-.8,.2]]], ['b',[[2,-.8],[1,1.6],[-.5,3.8]]],
          ['b',[[4,-.8],[4.8,1],[5,3.8]]], ['b',[[-4,-.8],[-4.4,.2]]], ['d',[[3.5,1.6],[3.4,-.5]]],
          ['run',[[0,-6.6],[1.1,-3],[1.7,1.6],[1.3,6]]]],
      tx: [[6.4,3.2,'trap','pacc','start']],
      c: 'The right guard slips past the red tackle to reach a linebacker. As the tackle charges through, the left guard pulls across and catches him from the side. The runner cuts just inside that block.' },
    { t: 'Toss sweep', v: {x0:-9.5,x1:14.5,y0:-8.5,y1:7},
      o: [...OLp(), [6.2,-.8,0,'Y'], ...UC(-6.6)],
      d: [[-4.6,1.2,'E'], [-1,1.2,'T'], [3,1.2,'T'], [7.4,1.2,'E',1], [-1.6,4.8,'M'], [3.4,4.8,'W'], [11,4,'S']],
      r: [['b',[[2,-.8],[3,-2.2],[8,-2],[11,2.8]]], ['b',[[4,-.8],[3.3,.25]]], ['b',[[6.2,-.8],[7.8,.4]]],
          ['b',[[0,-.8],[1.2,1.3],[2.8,3.8]]], ['b',[[-2,-.8],[-.8,.4]]], ['b',[[-4,-.8],[-4.3,.4]]],
          ['run',[[0,-6.6],[3.5,-6],[10,-3.6],[12.5,1],[12.6,6]]], ['m',[[0,-2.8],[3.5,-6]]]],
      tx: [[3,-7.3,'pitch','pacc']],
      c: 'The dotted line is the toss, a backward pitch. The sweep is the path around the end. Watch the right guard pull wide to lead the back toward the safety. Other sweeps start with a handoff.' },
  ],
  qbruns: [
    { t: 'QB power', v: {x0:-9.5,x1:14,y0:-7.6,y1:7},
      o: [...OLp(), [0,-4.6,'K','Q'], [2.2,-4.6,0,'R']],
      d: [[-5,1.4,'E'], [-1,1.4,'T'], [3,1.4,'T'], [6.6,1.4,'E'], [-1.6,4.8,'M'], [4.6,4.8,'W']],
      r: [['b',[[-2,-.8],[-2.4,-2.2],[3.5,-2.2],[4.95,-1.7],[4.9,.4],[4.6,3.6]]],
          ['b',[[-4,-.8],[-4.6,.4]]], ['b',[[2,-.8],[1,1.2],[-1,3.8]]], ['b',[[4,-.8],[3.2,.4]]], ['b',[[0,-.8],[-.8,.4]]],
          ['b',[[2.2,-4.6],[5.6,-1.6],[6.4,.4]]], ['kr',[[0,-4.6],[2,-2.8],[4.4,-2.3],[5.6,-1.2],[5.9,6]]]],
      tx: [[6.2,-4.6,'back kicks out','pacc']],
      c: 'The quarterback keeps the snap. The back kicks the end out and the left guard pulls through to the linebacker. Follow the red path between the kick-out and the blocks inside.' },
    { t: 'QB counter (GT)', v: {x0:-9.5,x1:10.5,y0:-7.6,y1:7},
      o: [...OLp(), [6.2,-.8,0,'Y'], [0,-4.6,'K','Q'], [2.2,-4.6,0,'R']],
      d: [[-6,1.4,'E'], [-3,1.4,'T'], [1,1.4,'T'], [7,1.4,'E'], [-4.6,4.8,'M'], [3.4,4.8,'W']],
      r: [['b',[[2,-.8],[1.6,-1.9],[-5.2,-1.9],[-5.9,.4]]], ['b',[[4,-.8],[3.6,-2.8],[-4.9,-2.8],[-4.9,3.6]]],
          ['b',[[-4,-.8],[-3.4,.4]]], ['b',[[-2,-.8],[-2.6,.4]]], ['b',[[0,-.8],[.8,.4]]], ['b',[[6.2,-.8],[6.8,.4]]],
          ['m',[[2.2,-4.6],[6,-3.2]]], ['kr',[[0,-4.6],[1,-5.7],[-2.4,-4.1],[-5.5,-2.6],[-5.4,-.4],[-3.6,2],[-3.4,6]]]],
      tx: [[6.6,-4.4,'fake','pacc']],
      c: 'Watch the two pullers. The right guard (G) kicks out the end on the left. The right tackle (T) wraps inside him to the linebacker. The quarterback steps right to sell the fake, then follows them left.' },
    { t: 'QB draw', v: {x0:-9.5,x1:10.5,y0:-7.6,y1:7},
      o: [...OLp(), [0,-4.6,'K','Q'], [-2.2,-4.6,0,'R']],
      d: [[-6.4,1.2,'E'], [-1,1.2,'T'], [3,1.2,'T'], [6.4,1.2,'E'], [-3,4.8,'M'], [3.4,4.8,'W']],
      r: [['x',[[-6.4,1.2],[-6,-3.2]]], ['x',[[6.4,1.2],[6,-3.2]]],
          ['b',[[-2,-.8],[-1.55,-1.8]]], ['b',[[0,-.8],[-.45,-1.8]]], ['b',[[2,-.8],[2.8,-1.8]]],
          ['b',[[-4,-.8],[-5.2,-1.8]]], ['b',[[4,-.8],[5.2,-1.8]]], ['b',[[-2.2,-4.6],[-3,-2.4],[-3,3.6]]],
          ['kr',[[0,-4.6],[0,-6],[1.1,-3],[1.1,6]]]],
      tx: [[3.5,-5.8,'show pass','pacc']],
      c: 'The linemen set up to pass block and the quarterback drops back. The ends rush past the tackles. Once the rush spreads out, the quarterback steps up and runs through the middle.' },
    { t: 'Power read (inverted veer)', v: {x0:-9.5,x1:14,y0:-7.6,y1:7},
      o: [...OLp(), [0,-4.6,'K','Q'], [-2.4,-4.2,0,'R']],
      d: [[-5,1.4,'E'], [-1,1.4,'T'], [3,1.4,'T'], [6.6,1.4,'E',1], [-1.6,4.8,'M'], [4.6,4.8,'W']],
      r: [['b',[[-2,-.8],[-2.4,-2.2],[3.5,-2.2],[4.95,-1.7],[4.9,.4],[4.6,3.6]]],
          ['b',[[-4,-.8],[-4.6,.4]]], ['b',[[4,-.8],[3.2,.4]]], ['b',[[2,-.8],[1,1.2],[-1,3.8]]], ['b',[[0,-.8],[-.8,.4]]],
          ['run',[[-2.4,-4.2],[0,-3.4],[2.4,-3.6],[8,-3],[12,2]]], ['kr',[[0,-4.6],[2.4,-3.6],[4.6,-2.4],[5.6,-1.2],[5.9,6]]]],
      tx: [[9,2.8,'read the end','pacc']],
      c: 'Compare QB power. Instead of blocking the end, the back sweeps past him. If the end widens, the quarterback keeps and follows the pulling guard inside. If the end squeezes down, give the ball to the back.' },
  ],
  redzone: [
    { t: 'Fade vs. back shoulder', v: {x0:-26.6,x1:6,y0:-6.5,y1:18}, ez: 8,
      o: [...OLp(), ...GUN(), [-19,-.8,'K','X'], [-10,-1.7]],
      d: [[-17,1.8,'C',1], [-3,10,'S']],
      r: [['r',[[-19,-.8],[-22,6],[-22,16]]], ['d',[[-17,1.8],[-19.5,6],[-19.5,13.3]]],
          ['r',[[-10,-1.7],[-10,3],[-5,6]]]],
      targets: [[-23.7,15.8],[-23.7,9.7]],
      tx: [[-17,15.6,'fade','pacc','start'], [-17,9.6,'back shoulder','pacc','start']],
      c: 'One outside release, two possible targets in red. If X gets a step, lead him toward the back corner. If the defender runs even with him, throw shorter toward the sideline so X can turn back for the ball.' },
    { t: 'Rub from a stack', v: {x0:-24,x1:5.5,y0:-6.5,y1:14}, ez: 6,
      o: [...OLp(), ...GUN(), [-14.4,-.8], [-14.4,-3,'K']],
      d: [[-17.8,3.8,'C'], [-10,4,'N',1]],
      r: [['r',[[-14.4,-.8],[-12.4,2.4],[-7,8.6]]], ['k',[[-14.4,-3],[-12,.6],[-12.6,2],[-20,7.2]]],
          ['d',[[-10,4],[-11,1.2],[-13.5,1.4],[-16,3.2]]]],
      tx: [[-14.4,-4.8,'stack','pacc']],
      c: 'Two receivers start one behind the other. The front man breaks inside and the trailing receiver cuts out. The nickel (N) has to detour. In the NFL, blocking a defender more than a yard downfield clearly before the throw risks offensive pass interference.' },
    { t: 'Prevent defense', v: {x0:-25,x1:25,y0:-6.5,y1:31}, o: spread,
      d: [[-4,1.2,'E'], [0,1.2,'T'], [4,1.2,'E'], [-14,10,'N'], [0,9,'M'], [14,10,'S'], [-20,15,'C'], [20,15,'C'], [-8,22,'S',1], [8,22,'S',1], [0,25,'F',1]],
      r: [['x',[[-4,1.2],[-5.6,.2],[-6,-2.2]]], ['x',[[0,1.2],[1,.15],[1,-2.2]]], ['x',[[4,1.2],[5.6,.2],[6,-2.2]]],
          ['d',[[-20,15],[-20,21]]], ['d',[[20,15],[20,21]]], ['d',[[-8,22],[-9,27]]], ['d',[[8,22],[9,27]]], ['d',[[0,25],[0,29]]]],
      lines: [[10,'10'], [20,'20']], tx: [[0,4.6,'room underneath','pacc']],
      c: 'One late-game look. Three rush, three patrol underneath and five protect against the deep ball. A short catch inbounds can burn the last seconds. With a timeout left, the offense can still use that space.' },
  ],
  st: [
    { t: 'Dynamic kickoff (2026)', tall:true, s:1.28, cmp:false, los:false, v: {x0:-27,x1:27,y0:-6,y1:68}, ezb:0,
      bands: [[0,20],[30,35]], lines: [[20,'R 20'], [30,'R 30'], [35,'R 35'], [40,'R 40'], [65,'K 35']],
      o: [[0,65,'K','K'], ...[-21,-15.5,-11,-6.8,-2.4,2.4,6.8,11,15.5,21].map(x=>[x,40])],
      d: [...[-20.5,-10.8,0,10.8,20.5].map(x=>[x,35,'R']), ...[-16.2,-7.8,7.8,16.2].map(x=>[x,31.5,'R']), [-5,3,'R',1], [5,3,'R',1]],
      r: [['r',[[0,65],[9.6,12]]]],
      tx: [[-1,31.2,'setup','pacc'], [4,51,'kick','ptx','start'], [-7,9,'landing zone','pacc'], [0,-2.6,'end zone']],
      c: 'The kick travels down the page. Ten kicking-team players start at the receiving 40. In this example five blockers line up on the 35 and four more behind them. Those 19 players keep their feet planted until the ball hits the ground or a player in the landing zone or end zone.' },
    { t: 'Spread punt', tall:true, s:1.02, cmp:false, v: {x0:-27,x1:27,y0:-18,y1:44},
      o: [[-7.5,-2.2], [-5,-.8], [-2.5,-.8], [0,-.8,'C'], [2.5,-.8], [5,-.8], [7.5,-2.2], [-23,-.8,0,'G'], [23,-.8,0,'G'], [2.4,-5,0,'PP'], [0,-14,'K','P']],
      d: [[-25,2.4,'J'], [-21,2.4,'J'], [21,2.4,'J'], [25,2.4,'J'], [-6,2.6,'R'], [-2,2.6,'R'], [2,2.6,'R'], [6,2.6,'R'], [-9,7,'R'], [9,7,'R'], [0,40,'PR',1]],
      r: [['m',[[0,-.8],[0,-12.7]]], ['k',[[-23,-.8],[-22,20],[-6,36]]], ['k',[[23,-.8],[22,20],[6,36]]]],
      tx: [[4.4,-5.6,'personal protector','pacc','start'], [-14,22,'gunner','pacc'], [14,22,'gunner','pacc'], [2.4,-14.4,'punter, 14 yards deep','ptx','start']],
      c: 'The personal protector (PP) sets the blocking assignments. At the snap the two wide gunners (G) can release downfield. Here each faces two jammers (J). They have to get past them before the punt returner (PR) gets moving.' },
    { t: 'Field goal', v: {x0:-14,x1:14,y0:-13,y1:6},
      o: [[-6,-.8], [-4,-.8], [-2,-.8], [0,-.8,'C'], [2,-.8], [4,-.8], [6,-.8], [-7.8,-1.8,0,'W'], [7.8,-1.8,0,'W'], [1.65,-8,0,'H'], [-2,-11,'K','K']],
      d: [[-10.6,1.4,'R'], [-8.6,1.2,'E',1], [-5,1.2,'T'], [-3,1.2,'T'], [-1,1.4,'T'], [1,1.4,'T'], [3,1.2,'T'], [5,1.2,'T'], [8.6,1.2,'E',1], [10.6,1.4,'R'], [0,3.6,'M']],
      r: [['m',[[0,-.8],[0,-8]]], ['k',[[-8.6,1.2],[-9,-2.4],[-4.2,-7]]], ['k',[[8.6,1.2],[9,-2.4],[4.2,-7]]], ['r',[[-2,-11],[0,-8]]]],
      targets: [[0,-8]], tx: [[-3,-8.7,'spot','pacc'], [3,-11,'≈1.3 s snap to kick','pacc','start']],
      c: 'Here the holder (H) sets the ball eight yards behind the line. Add ten for the end zone. That makes a kick from the 38 a 56-yard attempt. An inside rusher has the shorter path, but the rushers outside the wings (W) can build up speed.' },
  ],
};

/* ===================== QUARTERBACK PROGRESSION (animated) ===================== */
function progScene(kind) {
  const B = kind === 'scramble';
  const pl = [
    pB('LT', 'LT', OLX[0], -0.9, [[T(-5), -2.8]], { kind: 'pp', v: 3 }),
    pB('LG', 'LG', OLX[1], -0.9, [[T(-2.4), -2.6]], { kind: 'pp', v: 3 }),
    pB('C', 'C', OLX[2], -0.9, [[MID, -2.6]], { kind: 'pp', v: 3 }),
    pB('RG', 'RG', OLX[3], -0.9, [[T(2.4), -2.6]], { kind: 'pp', v: 3 }),
    B ? pB('RT', 'RT', OLX[4], -0.9, [[T(5), -2.8], { w: 0.7 }, [T(4.4), -4.6, 2.4], [T(2.6), -6.2, 3.1]], { kind: 'none', v: 3 })
      : pB('RT', 'RT', OLX[4], -0.9, [[T(5), -2.8]], { kind: 'pp', v: 3 }),
    B ? pB('QB', 'QB', MID, -5, [[MID, -7.2, 1.0], [MID, -6.6, 1.25], { w: 1.4 }, [T(-2.4), -7.4, 3.0], [T(-6.4), -7.2, 3.45], [T(-10.5), -5.6, 4.0], [T(-12.6), -4.8, 4.35], [T(-13.2), -4.6, 4.6]], { kind: 'none' })
      : pB('QB', 'QB', MID, -5, [[MID, -7.2, 1.0], [MID, -6.6, 1.25], { w: 1.4 }, [T(0.3), -6.4, 2.9]], { kind: 'none' }),
    B ? pB('RB', 'RB', T(1.8), -5, [[T(3.2), -3.8, 0.7], { w: 0.9 }, [T(2.4), 0.2, 2.2], [T(-0.6), 2.4, 2.65], [T(-1), 2.6, 3.4], [T(-4), 2.8, 4.4]], { kind: 'route', v: 6 })
      : pB('RB', 'RB', T(1.8), -5, [[T(3.2), -3.8, 0.7], { w: 0.9 }, [T(2.4), 0.2, 2.2], [T(-0.6), 2.4, 2.65], [T(-1), 2.6, 2.95]], { kind: 'route', v: 6 }),
    pB('X', 'X', 7, -0.9, [[7, 22]], { v: 8 }),
    B ? pB('H', 'H', 16, -1.6, [[17.5, 7, 1.0], [18.6, 7.4, 1.3], { w: 1.6 }, [15, 9.6, 3.6], [11.2, 12, 4.4], [9.6, 12.8, 4.8]], { v: 7 })
      : pB('H', 'H', 16, -1.6, [[17.5, 7, 1.0], [18.6, 7.4, 1.3]], { v: 7 }),
    pB('Y', 'Y', 37.4, -1.6, [[37.4, 21]], { v: 7.6 }),
    B ? pB('Z', 'Z', 46.3, -0.9, [[46.3, 13.4, 1.8], [44.8, 15.2, 2.05], [36, 15.6, 2.95], [26, 16.4, 4.0], [17, 17, 4.9]], { v: 8 })
      : pB('Z', 'Z', 46.3, -0.9, [[46.3, 13.4, 1.8], [44.8, 15.2, 2.05], [36, 15.6, 2.95], [30, 16, 3.6]], { v: 8 }),
    pOD('E1', 'E', T(-6), 0.9, [[T(-6.6), -2.2], [T(-6.2), -3.2], [T(-6.5), -3.7, 3.0], [T(-7.6), -3.4, 4.4]], { kind: 'rush', v: 2.4, after: 'stay' }),
    pOD('T1', 'T', T(-1.2), 0.9, [[T(-1.4), -0.9], [T(-1.7), -1.5, 2.6], [T(-1.4), -1.9, 4.2]], { kind: 'rush', v: 2.4, after: 'stay' }),
    pOD('T2', 'T', T(1.2), 0.9, [[T(1.4), -0.9], [T(1.6), -1.5, 2.6], [T(1.1), -1.8, 4.2]], { kind: 'rush', v: 2.4, after: 'stay' }),
    B ? pOD('E2', 'E', T(6), 0.9, [[T(6.6), -2.6, 0.9], [T(6.2), -4.4, 1.6], [T(4.2), -6.2, 2.4], [T(1.8), -7.2, 3.0], [T(-2.6), -7.4, 3.6], [T(-6), -6.4, 4.4]], { kind: 'rush', v: 6, name: 'Edge rusher', after: 'stay' })
      : pOD('E2', 'E', T(6), 0.9, [[T(6.6), -2.2], [T(6.2), -3.2], [T(6.4), -3.9, 2.8]], { kind: 'rush', v: 2.4, after: 'stay' }),
    B ? pOD('M', 'M', T(0.4), 5, [[T(0.6), 6.4, 1.0], { w: 0.7 }, [T(0.8), 4.8, 2.3], [T(-0.6), 4.4, 2.9], [T(-2.4), 4.4, 3.6], [T(-5.6), 4.6, 4.4]], { v: 5, name: 'Linebacker' })
      : pOD('M', 'M', T(0.4), 5, [[T(0.6), 8.6, 1.2], [T(2.4), 10, 2.2], [T(2.6), 10.2, 2.9]], { v: 5, name: 'Linebacker', chase: 'RB' }),
    B ? pOD('W', 'W', T(-3.6), 5, [[19.4, 8.2, 1.3], { w: 1.3 }, [17.6, 7.4, 3.5], [15.2, 5.6, 4.3]], { v: 5 })
      : pOD('W', 'W', T(-3.6), 5, [[19.4, 8.2, 1.3], { w: 1.3 }, [21, 7.6, 3.0]], { v: 5 }),
    B ? pOD('N', 'N', 16.5, 5, [[13, 7.6, 1.3], { w: 1.5 }, [11.6, 5.2, 3.6], [9.6, 1.6, 4.4]], { v: 5 })
      : pOD('N', 'N', 16.5, 5, [[13, 7.6, 1.3]], { v: 5 }),
    pOD('SS', 'S', T(8), 9, [[T(9.2), 10, 1.0], [T(9), 11.4, 1.8], [T(6.6), 12.2, 2.6], [T(4.2), 12.6, 3.3]], { v: 5 }),
    pOD('FS', 'S', MID, 13.5, [[T(3), 15.4, 1.0], [T(8.4), 18, 1.8], [T(10.2), 19.6, 2.6]], { v: 6.5 }),
    B ? pOD('LC', 'CB', 7.4, 7, [[7.8, 13, 1.2], [8.2, 21, 2.6], [8.8, 22.4, 4.6]], { v: 7 })
      : pOD('LC', 'CB', 7.4, 7, [[7.8, 13, 1.2], [8.2, 21, 2.6]], { v: 7 }),
    pOD('RC', 'CB', 46, 7, [[46.6, 13, 1.2], [45.6, 19, 2.3], [43, 20.2, 3.2]], { v: 7 }),
  ];
  const base = {
    generic: true, gun: true, los: 35, first: 45, view: { y0: -9.5, y1: 23 }, rest: -0.6, passPlay: true, noTackle: !B ? false : true,
    players: pl, mobileView: { x0: 4, x1: 49.5 },
  };
  const tl = (t0, t1, text) => ({ t0, t1, x: T(-3), y: 21.8, text });
  if (!B) return Object.assign(base, {
    title: 'The progression: read 1, read 2, checkdown', src: 'Concept illustration · Ravens offense, opponent defense in Cover 3',
    tag: 'Progression to the checkdown', t: [-0.6, 4.6], end: 4.3, pursuit: 0.9,
    ball: [{ t: 2.72, pass: 'RB', at: 3.0 }],
    rings: [[1.0, 1.75, 'Y'], [1.75, 2.45, 'Z'], [2.45, 3.0, 'RB']],
    labels: [tl(0, 0.99, 'DROP · 0.0–1.0 s'), tl(1.0, 1.74, 'READ 1 · SEAM · 1.0–1.7 s'), tl(1.75, 2.44, 'READ 2 · DIG · 1.7–2.4 s'), tl(2.45, 3.1, 'CHECKDOWN · 2.4–3.0 s'), tl(3.1, 4.6, 'BALL OUT AT 2.7 s')],
    beats: [
      [-0.6, 'Dagger from a two-by-two set: Y runs a seam to clear the middle, Z a deep dig behind it, X a go route, H a hook. The back stays in to check for a blitz before he releases. The defense shows one deep safety.'],
      [0, 'Snap. The ball reaches the quarterback in about a third of a second. His feet now set the clock: three steps back and a hitch put him at the top of his drop at 1.0 s, when the first route is ready.'],
      [1.0, 'Read 1, the seam. The deep middle safety carries Y. The window is closed, so the quarterback does not wait for it to open: his eyes move on.'],
      [1.75, 'Read 2, the dig. The rotated safety drops underneath it at 11 or 12 yards and the linebacker sinks into its path. Throwing now would be into two defenders.'],
      [2.45, 'The checkdown. The back finished checking the protection, released and sat down over the ball. The linebacker who took away read 2 by dropping deep cannot also cover the space at three yards.'],
      [2.72, 'The ball comes out at 2.7 seconds. A completed checkdown is not a failure: on first-and-10 a five-yard gain keeps the offense on schedule.']
    ],
    recon: 'Concept illustration, not a specific 2026 play. Timings are typical of a shotgun dropback: the 2026 league average time to throw is about 2.9 seconds (Next Gen Stats).'
  });
  return Object.assign(base, {
    title: 'When the checkdown is gone: the scramble drill', src: 'Concept illustration · same play, the back is covered and the pocket breaks down',
    tag: 'Scramble drill', t: [-0.6, 5.6], end: 5.3, pursuit: 0.85,
    ball: [{ t: 4.32, pass: 'H', at: 4.72 }],
    rings: [[1.0, 1.75, 'Y'], [1.75, 2.45, 'Z'], [2.45, 2.95, 'RB'], [2.6, 3.4, 'E2'], [3.4, 4.75, 'H']],
    labels: [tl(0, 0.99, 'DROP · 0.0–1.0 s'), tl(1.0, 1.74, 'READ 1 · SEAM'), tl(1.75, 2.44, 'READ 2 · DIG'), tl(2.45, 2.95, 'CHECKDOWN: COVERED'), tl(2.96, 3.45, 'POCKET COLLAPSES · 3.0 s'), tl(3.46, 4.3, 'SCRAMBLE DRILL'), tl(4.31, 5.6, 'THROWN AT 4.3 s')],
    beats: [
      [-0.6, 'The same dagger call. This time the defense has a linebacker assigned to the back.'],
      [1.0, 'Read 1, the seam: carried by the deep safety.'],
      [1.75, 'Read 2, the dig: the rotated safety is sitting under it.'],
      [2.45, 'The checkdown: the linebacker has come forward and sits on the back. Every receiver the progression offered is covered.'],
      [2.6, 'Meanwhile the right end has beaten the tackle around the edge. At three seconds most pockets begin to collapse, and the quarterback has to leave this one.'],
      [3.0, 'He escapes to his left. The scramble drill begins: receivers abandon their routes for rules. The receiver on the scramble side works toward the sideline and climbs, the deep crosser keeps coming across, the deep route keeps going, nobody runs back toward the quarterback.'],
      [3.7, 'The quarterback threatens to run, so the flat defender must come up to stop him. H climbs behind that defender into the space he left.'],
      [4.32, 'The throw at 4.3 seconds, on the move, to the receiver who followed the rules. Had nobody come open, the quarterback would run or throw the ball away.']
    ],
    recon: 'Concept illustration, not a specific 2026 play. Scramble-drill rules vary by team; these are common ones.'
  });
}

/* ===================== GLOSSARY ADDITIONS ===================== */
const GLOSS_ADD = {
  'no-huddle': ['No-huddle', 'The offense lines up without huddling, calling the play at the line. It prevents the defense from substituting and limits its disguises. Run at full speed it is the hurry-up.'],
  cadence: ['Cadence', 'The quarterback\'s snap count. Varying it keeps rushers from timing the snap.'],
  'hard-count': ['Hard count', 'A sudden, loud call meant to draw defenders offside without snapping the ball.'],
  'box-spill': ['Box and spill', 'Two ways to fit a run at the edge. The end can keep his outside arm free and turn the run inside (box) or attack the inside half of a kick-out block and send the run wide (spill).'],
  tampa2: ['Tampa 2', 'The middle linebacker drops deep between two safeties and can carry an inside receiver up the seam. Tony Dungy and Monte Kiffin popularized it in Tampa.'],
  'cover2-man': ['2-Man (Cover 2 Man)', 'Two deep safeties split the field in halves while the defenders underneath play man coverage, often from a trail position.'],
  sky: ['Sky, buzz and cloud', 'Common Cover 3 variations. Look for who takes the flat — a safety (sky), a linebacker with a safety to the hook (buzz), or the cornerback (cloud).'],
  stunt: ['Stunt (twist)', 'Two or more pass rushers exchange gaps after the snap so blockers must pass them off. T-E: the tackle goes first and the end loops; E-T: the reverse.'],
  blitz: ['Blitz', 'We count five or more rushers as a blitz. Some charting services also track individual blitzes by linebackers and defensive backs.'],
  'fire-zone': ['Fire zone', 'A five-man pressure with three deep and three underneath zone defenders, usually with a lineman dropping into coverage. The zone blitz popularized by Dick LeBeau.'],
  'cover-0': ['Cover 0', 'Man coverage with no deep safety. The defining feature is the absence of deep help; it usually, but not always, comes with a rush of six or more.'],
  'mike-id': ['Mike identification', 'Naming a defender as a reference point for the protection count. The quarterback and line use that point along with the protection rules to sort out threats.'],
  slide: ['Slide protection', 'Linemen step the same direction and block gaps rather than men. Strong against stunts.'],
  'man-pro': ['Man protection', 'Blockers account for specific defenders. In a common “big on big” call the linemen take the defensive line and one linebacker, and the back checks another.'],
  'half-slide': ['Half-slide', 'The center and one side slide while the other side blocks man; the most common NFL protection.'],
  'max-pro': ['Max protection', 'Seven or eight blockers, with the tight end and back staying in. Used for deep shots.'],
  chip: ['Chip', 'A back or tight end hits an edge rusher on his way out to a route, helping the tackle without staying in to block.'],
  hot: ['Hot route', 'A quick answer to an unblocked rusher. The pass can be built into the play or come from a receiver adjusting his route.'],
  'quick-game': ['Quick game', 'Short passes thrown in rhythm off a quick drop, about two seconds after the snap: stick, slant-flat, spacing.'],
  stick: ['Stick', 'A quick concept: a six-yard route that stops and faces the quarterback, paired with a quick out to the flat.'],
  drive: ['Drive', 'A shallow cross and a deeper dig from the same side. The two routes put a high-low stretch on a linebacker.'],
  'y-cross': ['Y-Cross', 'A deep crossing route by Y, often a tight end or slot. A vertical route clears space and a shorter route stretches the coverage toward the sideline.'],
  yankee: ['Yankee', 'A max-protection play-action shot with a post and a deep crosser from opposite sides, attacking a single-high safety.'],
  drift: ['Drift', 'A play-action pass. A receiver breaks inside and flattens behind linebackers who step toward the run fake.'],
  progression: ['Progression', 'The order in which the quarterback checks his receivers, moving to the next when one is covered.'],
  'half-field': ['Half-field and full-field reads', 'A half-field read checks only one side of the field; a full-field read sweeps both and takes longer.'],
  checkdown: ['Checkdown', 'The last, shortest option in a progression, usually the back or tight end in front of the linebackers.'],
  'scramble-drill': ['Scramble drill', 'The rules receivers follow when the quarterback leaves the pocket: short receivers work toward the scramble side, deep receivers come back toward it, nobody runs back at the quarterback.'],
  'time-to-throw': ['Time to throw', 'The time from snap to release, measured by Next Gen Stats. The 2026 league average is about 2.9 seconds.'],
  duo: ['Duo', 'A downhill run built around double-teams without a puller. The defensive front determines where the doubles form. The back often reads the middle linebacker.'],
  trap: ['Trap', 'A run that leaves a defensive lineman unblocked at the snap, invites him upfield, and blocks him from the side with a pulling lineman.'],
  toss: ['Toss and sweep', 'Toss describes a backward pitch. Sweep describes a run around the edge. A toss sweep combines the two.'],
  'qb-run': ['Designed quarterback run', 'A run in which the quarterback is the intended ball carrier from the start: QB power, QB counter, QB draw.'],
  'inverted-veer': ['Power read (inverted veer)', 'The quarterback reads the play-side end. The back threatens a sweep outside and the quarterback can keep inside behind a pulling guard.'],
  fade: ['Fade and back-shoulder', 'On a fade the quarterback can lead the receiver deep outside. A shorter throw toward the receiver’s back shoulder lets him turn back while the defender runs past.'],
  stack: ['Stack', 'Two receivers aligned one behind the other, creating a free release and natural rubs.'],
  prevent: ['Prevent', 'A late-half defense that rushes three or four and drops deep, trading short completions for time.'],
  'landing-zone': ['Landing zone', 'The full width of the field between the receiving team’s 20 and its goal line. A kickoff that lands here is live.'],
  touchback: ['Touchback', 'On a standard kickoff, a touchback gives the receiving team the ball at the 35, or the 20 if the ball first touched down or hit a player in the landing zone. A kickoff from midfield gives the 20 on either touchback.'],
  gunner: ['Gunner', 'A punt-coverage player split wide who sprints at the returner. The jammers try to slow him.'],
  'personal-protector': ['Personal protector', 'The upback who calls the punt protection and blocks in front of the punter.'],
  'hang-time': ['Hang time', 'The time a punt or kick spends in the air. It gives the coverage time to reach the returner.'],
};
