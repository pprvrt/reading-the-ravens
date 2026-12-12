/* ===================== PLAY LIBRARY ===================== */
const pB = (id, lab, x, y, m, o) => Object.assign({ id, lab, team: 'B', side: 'off', x, y, m }, o || {});
const pBD = (id, lab, x, y, m, o) => Object.assign({ id, lab, team: 'B', side: 'def', x, y, m, kind: 'drop' }, o || {});
const pO = (id, lab, x, y, m, o) => Object.assign({ id, lab, team: 'O', side: 'off', x, y, m }, o || {});
const pOD = (id, lab, x, y, m, o) => Object.assign({ id, lab, team: 'O', side: 'def', x, y, m, kind: 'drop' }, o || {});
const OLN = ['LT', 'LG', 'C', 'RG', 'RT'];
function OL5(team, moves, o) {
  o = o || {};
  return OLN.map((n, i) => ({ id: n, lab: n, team, side: 'off', x: OLX[i], y: -0.9, m: moves ? moves[i] : null, kind: o.kind || 'block', v: o.v || 3.6, d: o.d || 0 }));
}
const SET = (d) => OLX.map(x => [[x, d == null ? -2.6 : d]]);
const T = (x) => MID + x;

/* Opening drive, game 2026_01_BAL_IND, play 325.
   Coaches Film (sideline), snap ~04.4. See docs/film-notes.md for calibration.
   The near sideline is the offense's left. The snap is on the right hash.
   Timed points keep the late pursuit separate from the generic chase model. */
const sc_boot = {
  title: 'Week 1 · Jackson boots left',
  src: '1st & 10 · BAL 49 · Q1 10:27',
  tag: 'BAL 49 · Gain of 49',
  alt: 'Jackson is under center on the right hash. Flowers and Bateman are close together on the left. Henry is eight yards deep. Jackson fakes right, rolls left and finds Flowers near the left sideline.',
  los:49, first:59, view:{y0:-11,y1:54}, t:[-1.2,10.8], rest:-1.2, end:10.8,
  preview:{x0:12,x1:43,y1:15}, spacing:1.75, pathUntil:3.3, trailSeconds:1.2, followBall:true,
  moments:[[1.2,'Fake'],[1.9,'Boot left'],[5.1,'Catch · IND 30'],[6.1,'Cut inside'],[10.8,'Down · IND 2']],
  players:[
    pB('LT','LT',27,-1.2,[[29,.4,1.2],[32,0,2.4],[34,1,3.3],[32,3,5.1],[24,12,8],[21,20,10.8]],{kind:'block'}),
    pB('LG','LG',28.5,-1,[[30,.7,1.2],[33,1.4,2.4],[34,2,3.3],[31,5,5.1],[26,14,8],[22,21,10.8]],{kind:'block'}),
    pB('C','C',HR,-.7,[[32,-.4,1.2],[34,.4,2.4],[36,.5,3.3],[35,2,5.1],[28,10,8],[25,16,10.8]],{kind:'block'}),
    pB('RG','RG',31.8,-1.1,[[34,-1.5,1.2],[38,-2,2.4],[39,-1.5,3.3],[35,-.3,5.1],[29,7,8],[26,12,10.8]],{kind:'block'}),
    pB('RT','RT',33.5,-1.2,[[37,-2,1.2],[40,-4,2.4],[42,-2,3.3],[36,1,5.1],[25,12,8],[20,23,10.8]],{kind:'block'}),
    pB('QB','QB',HR,-1.9,[[31.1,-3.2,.5],[32.5,-4.3,1],[33,-4.85,1.2],[32.6,-6.25,1.55],[30.4,-7.55,2],[28,-8.4,2.4],[23.3,-6.7,3.3],[17,-4,4.4],[14,-3,5.1],[12,3,7],[13,7,10.8]],{kind:'drop',name:'Lamar Jackson'}),
    // Film 4.4–7.7 s. Henry works across the formation before turning upfield.
    pB('RB','RB',HR,-8,[
      [29.95,-7.95,.2],[30.5,-7.75,.4],[31.25,-7.4,.6],[32.1,-6.95,.8],
      [33.05,-6.4,1],[34.15,-5.95,1.2],[35.3,-5.7,1.4],[37.6,-5.8,1.8],
      [39.8,-6.35,2.2],[42.15,-6.1,2.6],[44.5,-5.1,3],[46.3,-4.1,3.3],
      [50,3,5.1],[47,10,8],[43,15,10.8]
    ],{kind:'fake',name:'Derrick Henry'}),
    pB('Y','89',35.3,-.9,[[34,1.9,1.2],[31,5,2],[27,6.1,2.8],[24.6,7,3.3],[14,13,5.1],[10,23,6.5],[11,35.8,8.1],[12,42,9.2],[15,49.5,10.8]],{name:'Mark Andrews'}),
    pB('U','80',25.2,-1.9,[[29,0,1.2],[31,2,2],[26,4,3.3],[21,6,5.1],[16,18,7.3],[13,32,9.5],[16,39,10.8]],{name:'Durham Smythe'}),
    pB('X','4',21.9,-.8,[[22.5,1.1,.65],[23.4,2.7,1.2],[24.9,6.5,1.9],[23.2,10.6,2.5],[19.1,15.2,3.3],[12,19,4.3],
      [7.6,20.5,4.9],[6.4,21,5.1],[5.4,21.55,5.3],[4.78,22.1,5.5],
      [4.6,22.65,5.7],[4.8,23.25,5.9],[5.3,24,6.1],[6.02,25.05,6.3],[8.6,29,6.9],[11.3,35,7.8],[14.5,41,9],[16.4,46,10],[16.7,49,10.8]],{name:'Zay Flowers',pathUntil:5.1,keepTrail:true}),
    pB('Z','7',20.2,-2.2,[[20.1,.8,1.2],[16.8,3,2],[9.4,4.6,3.3],[3,8.3,4.4],[1.3,11.8,5.1],[2,18.5,6.5],[5,26,7.8],[9,36,9.2],[13,44,10.8]],{name:'Rashod Bateman'}),
    pOD('E1','98',23.3,1,[[26,-1.2,1.2],[29,-3,2],[25,-2.7,3.3],[17,1.7,5.1],[12,15,7.5],[15,30,10.8]],{kind:'rush'}),
    pOD('T1','90',27.8,1,[[30,.4,1.2],[32,2,2.4],[33,2.7,3.3],[30,5.8,5.1],[23,14,8],[20,21,10.8]],{kind:'rush'}),
    pOD('T2','99',31,1,[[33.6,.7,1.2],[35,1.5,2.4],[36,2,3.3],[33,5,5.1],[27,11,8],[24,18,10.8]],{kind:'rush'}),
    pOD('E2','E',36.5,.9,[[38,-1.6,1.2],[40,-4.8,2.2],[40,-5,3.3],[37,-3,5.1],[31,6,8],[27,15,10.8]],{kind:'rush'}),
    pOD('M','51',27.4,3.6,[[29.7,3,1.2],[29,5.3,2.4],[26,4,3.3],[22,6,5.1],[17,21,7.7],[15,39,10.8]],{pre:{t0:-1.2,pts:[[29.1,3.2,0]]}}),
    pOD('W','W',32.4,2.4,[[34,3,1.2],[34,2,2.4],[31,3,3.3],[24,8.8,5.1],[19,25,8],[18,40,10.8]]),
    pOD('SL','DB',31.5,3.6,[[34,3.4,1.2],[37,2,2.4],[41,2.4,3.3],[46,4,5.1],[39,13,8],[32,22,10.8]],{pre:{t0:-1.2,pts:[[33.6,3.3,0]]}}),
    pOD('RC','S',35,6.2,[[34,7,1.2],[36,11,2.4],[36,15,3.3],[24.5,22.5,5.1],[15,31,6.9],[11.6,37,8.1],[12.5,43,9.4],[14,48,10.8]],{pre:{t0:-1.2,pts:[[36,5.8,0]]}}),
    pOD('LC','27',22.2,2.6,[[24.6,3.3,1.2],[26,6.8,1.9],[24.8,10.3,2.5],[21.5,14.4,3.3],[14,18.8,4.3],[8,21.8,5.1],[6,24,5.6],[4.4,25.9,6.1],[6,29,6.9],[9.8,35,7.8],[14,40,9],[17.7,45.5,10],[18.2,49,10.8]],{name:'Justin Walley'}),
    pOD('SS','DB',19.7,3.2,[[20,3.4,1.2],[16.7,5,2],[11.1,6,3.3],[4,9,4.4],[2.5,12.7,5.1],[3.3,18,6.5],[6,25,7.8],[8,33,9.2],[11,42,10.8]]),
    pOD('FS','S',25,12.5,[[28,7,1.2],[31,6,2.1],[32,5,3.3],[25,9,5.1],[19,23,7.4],[17.5,37,9.4],[19,45,10.8]],{pre:{t0:-1.2,pts:[[25.6,11,0]]}}),
  ],
  ball:[{t:3.3,pass:'X',at:5.1}],
  rings:[[0,1.25,'RB'],[1.25,3.3,'QB'],[3.3,10.8,'X'],[4.4,6.5,'LC']],
  beats:[
    [-1.2,'First-and-10 at the Baltimore 49. Jackson is under center on the right hash. Find Zay Flowers just inside No. 7 on the left.'],
    [0,'Snap. The line steps right. Watch the deep safety come forward from the opposite hash.'],
    [1.2,'Jackson shows the ball to Henry about five yards behind the line. Seven Colts react to the run fake, according to Baltimore’s film review.'],
    [1.9,'Jackson <span class="g" data-g="boot">boots</span> left. Flowers works inside against Justin Walley (27) while Bateman (7) heads for the sideline.'],
    [3.3,'Release. Jackson lets go near the left hash and throws toward the sideline. Flowers has bent his route back outside.'],
    [5.1,'Catch at the Indianapolis 30. Flowers catches it 21 yards beyond the line. Walley is on Flowers’ inside shoulder.'],
    [6.1,'Flowers plants near the sideline and cuts back inside. Watch Andrews (89) arrive ahead of him.'],
    [10.8,'Walley recovers. Flowers is down at the 2 after 28 yards with the ball and 49 in all.']
  ],
  recon:'Reconstructed from the sideline coaches film and the <a href="https://www.baltimoreravens.com/video/lamar-jackson-zay-flowers-huge-passing-play-ravens-colts-week-1-highlights">broadcast replay</a>. <a href="#opening-source">Play data</a> fixes the snap, catch and spot. Positions and timing are estimates from field markings. Obscured movement, blocking assignments and late pursuit are illustrative.'
};

/* Week 1, play 396. Both camera angles and timing anchors in docs/film-notes.md.
   Times follow the recording. Every path continues through the scoring frame. */
const sc_arc = {
  title: 'Five yards out. Read the edge.',
  src: 'Film reconstruction · Week 1 at Indianapolis · Q1 8:25 · 2nd & 5',
  tag: 'IND 5 · Left pylon', gun:true, los:95, first:100,
  alt:'Jackson keeps left as Key follows Henry inside. Smythe crosses the formation to block Gardner and Jackson beats the safety to the goal line.',
  view:{y0:-10,y1:12}, t:[-1.2,4.85], rest:-1.2, end:4.85,
  spacing:1.75, trailSeconds:1.1, pathUntil:2.6,
  moments:[[.9,'Read Key'],[1.6,'Keep'],[2.9,'Edge block'],[4.65,'Goal line']],
  players:[
    pB('LG','LG',23.2,-.9,[[24,.1,.9],[24.8,1.2,2],[24.6,1.8,3],[23.5,2.4,4.85]],{kind:'block'}),
    pB('C','C',24.5,-.6,[[25.6,.4,.9],[26.2,1.1,2],[26.5,1.5,3],[27,1.1,4.85]],{kind:'block'}),
    pB('RG','RG',26,-.9,[[27,.1,.9],[27.5,1.3,2],[27.5,1.7,3],[28.2,1,4.85]],{kind:'block'}),
    pB('RT','RT',27.8,-1,[[28.7,.3,.9],[29,2.2,2],[28,3.8,3],[26,5,4.85]],{kind:'block'}),
    pB('LT','79',29.8,-1,[[31,.4,.9],[31,2,2],[30.4,3,3],[28.8,4,4.85]],{kind:'block',name:'Ronnie Stanley'}),
    pB('TE','88',21.5,-1,[[21.8,1.6,.9],[22.4,3,1.5],[21,3.4,2.2],[18,4,3],[14,5,4],[12,6,4.85]],{kind:'block',name:'Matthew Hibner'}),
    pB('W','80',27.1,-3.3,[[25.4,-3.2,.45],[22.6,-2.8,.9],[19.1,-3.2,1.4],[15,-2.4,2],[12.6,-.4,2.6],[12.2,1.2,3.1],[12.6,2.4,3.8],[11.3,3.9,4.85]],{kind:'block',name:'Durham Smythe'}),
    pB('QB','8',24.5,-4.5,[[24.6,-4.7,.45],[24.4,-5,.9],[23.7,-5.5,1.25],[22.2,-5.9,1.65],[19.4,-6,2.15],[16,-5.8,2.65],[12.4,-5,3.1],[9.1,-3.5,3.55],[6.3,-1,3.95],[4.3,1.7,4.3],[2.5,4.6,4.65],[1.6,6,4.85]],{kind:'run',name:'Lamar Jackson',pathUntil:4.65}),
    pB('RB','22',24.35,-7.7,[[24.5,-7.2,.45],[24.9,-5.5,.9],[25.2,-3.3,1.35],[25.4,-1.2,1.8],[25.4,.15,2.35],[25.1,.55,2.9],[25.1,.55,4.85]],{kind:'fake',name:'Derrick Henry'}),
    pB('S','89',35.7,-1.9,[[35,1,.9],[33,4,1.6],[31.7,6.6,2.3],[31,8.3,2.9],[29.5,8.7,3.7],[26,8.1,4.85]],{kind:'route',name:'Mark Andrews'}),
    pB('Z','7',42.3,-.9,[[44,1,.9],[47.2,4,1.8],[48.8,5.8,2.7],[48,7.3,3.7],[46,8,4.85]],{kind:'block',name:'Rashod Bateman'}),
    pOD('KEY','E',19.7,.7,[[20.6,-.3,.45],[21.9,-1.7,.9],[23.6,-2,1.3],[24,-1.1,1.8],[24,.1,2.4],[23.9,.45,3],[23.9,.45,4.85]],{kind:'rush',name:'Arden Key',after:'stay'}),
    pOD('T1','T',23.6,.8,[[24.6,1,.9],[25.2,1.8,2],[25.6,2.7,3],[25,3,4.85]],{kind:'rush',after:'stay'}),
    pOD('T2','T',25.4,.9,[[26.5,1.3,.9],[27.3,2.5,2],[26.8,2.8,3],[26.3,3.3,4.85]],{kind:'rush'}),
    pOD('T3','T',28,.8,[[28.6,1.1,.9],[28,2.1,2],[29,2.4,3],[29.8,1.5,4.85]],{kind:'rush'}),
    pOD('E2','DE',31.4,.9,[[32,1.6,.9],[31.5,3.2,2],[31,4.3,3],[29.5,5.2,4.85]],{kind:'rush'}),
    pOD('M','M',24.4,4.5,[[22.2,3,.9],[22.4,4.4,1.6],[21,4.8,2.2],[17.6,5.4,3],[13,6.8,4],[9,7.5,4.85]]),
    pOD('NB','51',27.7,4,[[28.8,3.5,.9],[28,3.7,2],[25,4,3],[20,5,4],[15,6,4.85]]),
    pOD('RC','CB',42.6,1.9,[[44,2.6,.9],[47,5.6,1.8],[47.7,7.1,2.7],[46.9,8.4,3.7],[44.5,8.5,4.85]]),
    pOD('GAR','1',19.95,3.5,[[19.9,2.7,.9],[19.5,3,1.5],[17.2,2,2],[14.2,.8,2.6],[13.5,1.4,3.1],[14,2.6,3.8],[10.5,2.8,4.85]],{name:'Sauce Gardner'}),
    pOD('FS','25',22.6,6.8,[[23,7,.9],[22,7.7,1.6],[19.6,7.5,2.2],[16.4,6.6,2.8],[12.6,6.2,3.4],[8.2,5.7,4],[4.3,5.8,4.6],[2.8,6.2,4.85]]),
    pOD('SS','S',34.8,5.5,[[34,6.3,.9],[33,7.8,1.6],[32.5,9,2.3],[31.3,10,3],[28.8,10,3.7],[24.5,9,4.85]])
  ],
  rings:[[-1.2,1.1,'KEY'],[1.4,3.1,'W'],[3.2,4.6,'FS']],
  beats:[
    [-1.2,'Find 79. Left tackle Ronnie Stanley is on the right, with only a guard and tight end 88 left of center.'],
    [0,'Watch 80 cross behind the line. Henry (22) comes straight downhill from behind Jackson (8).'],
    [.9,'Key squeezes inside. Jackson pulls the ball back and slips outside him.'],
    [1.6,'Key follows Henry into the pile. Hibner (88) is already upfield.'],
    [2.9,'Smythe (80) gets outside Key and meets Gardner. Jackson runs around the block.'],
    [3.55,'Watch the angle of the safety (25). Jackson has room to turn upfield before the safety can get across.'],
    [4.65,'Jackson reaches the goal line inside the left pylon. Five yards on the scoresheet. Look how far he ran sideways.']
  ],
  recon:'Film reconstruction · Colts, Week 1, Q1 8:25. The sideline view supplies the movement and the end-zone replay confirms the formation. Positions and timing are estimates, especially inside the pile. <a href="https://www.baltimoreravens.com/news/ravens-declan-doyle-new-offense-colts-film-breakdown-week-1-2026">Baltimore’s film review</a>.'
};

/* Week 1, play 1460. Recording 5.55 s = snap. Keep tracking through the dive. */
const sc_choice = {
  title:'Flowers out of the backfield', tag:'Choice route', gun:true, los:46, first:55,
  alt:'Flowers releases to Jackson’s left. Jackson pumps, then throws past Carlies. Flowers cuts across the Colts logo and back left behind Lane for a touchdown.',
  view:{y0:-11,y1:58}, preview:{x0:4,x1:41,y1:18}, followBall:true,
  t:[-1,10.75], rest:-1, end:10.75, spacing:1.75, trailSeconds:1.25, pathUntil:3.25,
  moments:[[1.65,'Read the safety'],[3.25,'Catch · IND 47'],[5,'Across the logo'],[7,'Cut left'],[9,'Lane’s block'],[10.5,'Goal line']],
  players:[
    pB('LT','79',19.9,-1,[[18.8,-2.5,.7],[18.6,-4.6,1.4],[19.4,-6.5,2.4],[20,-6,3.2],[19,-2,4.5],[18,3,6],[17,9,8],[17,15,10.75]],{kind:'pp'}),
    pB('LG','LG',21.7,-.9,[[22,-2,.7],[22.7,-3.3,1.4],[23,-4,2.4],[23,-3,3.2],[23.5,1.3,4.5],[24,7,6],[24,14,8],[24,21,10.75]],{kind:'pp'}),
    pB('C','54',23.5,-.6,[[24,-1.7,.7],[24.5,-3,1.4],[24.6,-4.2,2.4],[25,-2,3.2],[26,3,4.5],[27,11,6],[25,20,8],[22,31,10.75]],{kind:'pp'}),
    pB('RG','RG',25.3,-.9,[[26.4,-2.5,.7],[27,-3.7,1.4],[27.2,-5.6,2.4],[28,-4.3,3.2],[28,.2,4.5],[29,7,6],[29,14,8],[28,22,10.75]],{kind:'pp'}),
    pB('RT','RT',27,-1,[[28.7,-2.5,.7],[29.5,-4,1.4],[29.6,-6.1,2.4],[30,-5.7,3.2],[30,-1,4.5],[31,6,6],[31,12,8],[31,17,10.75]],{kind:'pp'}),
    pB('QB','8',23.5,-4.8,[[23.3,-5,.4],[23,-6.2,1.1],[23,-6.9,1.65],[23.6,-7.2,2.25],[24,-6,3],[25,-3,4.5],[25,1,6],[25,6,8],[25,11,10.75]],{kind:'none',name:'Lamar Jackson'}),
    pB('ZF','4',20.5,-4.6,[[20,-4.4,.4],[18.2,-3,.85],[16,-1,1.35],[15,1,1.85],[15.4,3.7,2.4],[17.4,5.5,2.9],[19.4,6.45,3.25],[22.5,6.8,3.75],[26.5,8,4.3],[29.5,11.4,4.95],[29,14.7,5.4],[27.2,18.3,5.95],[24.8,21.8,6.5],[22.8,24.7,7],[20.6,27.9,7.45],[17.6,31.7,7.95],[14.5,36.4,8.55],[13.2,40.5,9],[13,44.5,9.45],[13.7,48.5,9.9],[14.6,51.4,10.25],[15.4,53.6,10.5],[16,55,10.75]],{kind:'route',name:'Zay Flowers'}),
    pB('Y','88',28.8,-.9,[[28,1,.6],[28,4.8,1.4],[29,8.5,2],[28,13,2.8],[24,16,3.5],[18,18,4.4],[15,20,5],[16,23,5.8],[21,26,6.7],[22,30,7.6],[21,35,8.5],[19,41,9.5],[18,48,10.75]],{kind:'route',name:'Matthew Hibner'}),
    pB('X','6',16.5,-.5,[[15,1,.6],[13,3.3,1.4],[10,7,2.2],[7,11,3],[5,17,4],[4,23,5],[4.4,28,6],[7,32,7],[10,36,8],[12,39,8.7],[12,42,9.4],[12,45,10],[13,47,10.75]],{kind:'route',name:'Ja’Kobi Lane'}),
    pB('H','7',35,-1.5,[[35,1,1],[37,3,1.8],[38,3.3,2.5],[37,3,3.3],[35,4,4],[33,9,5],[32,15,6],[30,22,7],[27,29,8],[24,36,9],[21,42,10],[20,47,10.75]],{kind:'route',name:'Rashod Bateman'}),
    pB('Z','13',46,-1.5,[[46,1,1],[46,5.5,1.8],[47,11,2.6],[48,17,3.6],[48,23,4.5],[45,29,5.6],[39,34,6.8],[33,38,7.8],[29,42,8.8],[26,48,9.8],[25,53,10.75]],{kind:'route'}),
    pOD('E1','E',18,.9,[[18,-1,.6],[17,-4,1.4],[17.8,-6.5,2.4],[18,-5,3.2],[17,0,4.5],[17,6,6],[18,13,8],[18,20,10.75]],{kind:'rush'}),
    pOD('T1','T',22,.8,[[23,-1,.6],[23.7,-2,1.4],[23.6,-2.7,2.4],[24,-1.2,3.2],[22,3,4.5],[21,9,6],[21,15,8],[20,21,10.75]],{kind:'rush'}),
    pOD('T2','95',25.5,.8,[[26,-1,.6],[26,-2.5,1.4],[26.6,-4,2.4],[27.2,-2.5,3.2],[29,3.5,4.5],[31,11,6],[30,19,8],[29,28,10.75]],{kind:'rush'}),
    pOD('E2','97',29.5,1,[[30,-1,.6],[31,-3.4,1.4],[31,-5,2.4],[31,-3.7,3.2],[32,1,4.5],[33,7,6],[33,17,8],[32,28,10.75]],{kind:'rush'}),
    pOD('CAR','LB',21,3.8,[[21,2,.6],[21,-.5,1.1],[21.4,-3.2,1.65],[21.5,-4,1.95],[22,-5.4,2.3],[21.8,-3.4,3],[22,1.8,4],[23,7,5],[25,13,6],[26,20,7],[25,26,8],[23,33,9],[21,44,10.75]],{kind:'rush',name:'Jaylon Carlies'}),
    pOD('HAU','S',20,11.5,[[19.3,10,.6],[18,7.5,1.1],[16.4,4.1,1.65],[15.7,1.4,2.15],[16,1.1,2.65],[18,2,3.25],[21,4,4],[26,9,5],[27,16,6],[24,23,7],[21,29,8],[19,36,9],[18,45,10.75]],{name:'A.J. Haulcy'}),
    pOD('M','M',25.3,4.4,[[26,5,.7],[27,6.3,1.4],[27,8.8,2.2],[24,10.4,3],[22,9.5,3.8],[24,9.5,4.4],[27,12,5],[25.5,17,6],[22,22,7],[19.5,29,8],[18,36,9],[17,46,10.75]]),
    pOD('LC','1',16.4,2.5,[[14,3,.6],[13.5,5,1.4],[11.3,8.5,2.2],[8.6,12,3],[6.5,18,4],[5.7,23,5],[6,28,6],[8.5,32.5,7],[11.5,36.5,8],[13.5,40,8.7],[14.3,43,9.4],[15,47,10],[15,51.8,10.75]]),
    pOD('NB','N',35,2.3,[[36,3,1],[37,4.9,1.8],[38,5.1,2.5],[37,4.8,3.3],[35,6,4],[32,11,5],[30,16,6],[27,23,7],[24,31,8],[21,38,9],[19,46,10.75]]),
    pOD('RC','7',46,2,[[46,3,1],[46,8,1.8],[46,13,2.6],[44,17,3.6],[40,19,4.5],[34,21,5.6],[29,26,6.8],[24,32,7.8],[19,38,8.8],[16,44,9.8],[16.8,52.7,10.75]]),
    pOD('FS','0',30,13,[[30,14,1],[30,16,2],[28,16,3],[22,17.5,4],[17,18,4.8],[17,21,5.6],[20,24,6.4],[22,27,7],[21,28.5,7.7],[21,32,8.5],[20,38,9.5],[19,43,10.75]])
  ],
  ball:[{t:2.25,pass:'ZF',at:3.25}],
  rings:[[0,1.65,'CAR'],[1.65,3.25,'HAU'],[3.25,7,'ZF'],[8,9.65,'X']],
  beats:[
    [-1,'Flowers (4) starts to Jackson’s left. He has room to release without a cornerback jamming him.'],
    [0,'Jaylon Carlies (LB) comes through untouched as Flowers releases to the left.'],
    [1.65,'Jackson shows the ball. Carlies checks his rush and safety A.J. Haulcy drives downhill.'],
    [2.25,'Jackson throws around Carlies. Flowers cuts inside behind Haulcy.'],
    [3.25,'Flowers takes the pass near the Indianapolis 47 and runs across the horseshoe.'],
    [5,'As the pursuit flows to the right, Flowers bends back to his left.'],
    [7,'Look ahead to Lane (6). He started on the left and has stayed with his defender downfield.'],
    [9,'Lane engages the corner near the numbers. Flowers slips through and stretches for the line.'],
    [10.5,'Touchdown. A short throw turns into a 54-yard gain.']
  ],
  recon:'Film reconstruction · Indianapolis, Q2 7:04. The <a href="https://www.baltimoreravens.com/news/ravens-declan-doyle-new-offense-colts-film-breakdown-week-1-2026">Ravens’ breakdown</a> suggests a choice route and credits Lane’s block. Next Gen Stats gives Flowers 48 yards after the catch. The play record gives him 47. Positions outside the camera view are estimates.'
};

/* Week 1, play 1648. Left hash, sideline view. Recording 7.30 s = snap. */
const sc_oz = {
  title:'Henry’s run to the left pylon', tag:'Outside zone', los:68, first:78,
  alt:'Smythe moves left before the snap. Henry follows Stanley, runs inside his block and then turns outside behind blocks by Bateman and Moore.',
  view:{y0:-11,y1:36}, preview:{x0:0,x1:43,y1:31}, followBall:true,
  t:[-1.3,7.4], rest:-1.3, end:7.4,
  spacing:1.75, trailSeconds:1.1, pathUntil:3.7,
  moments:[[3.7,'Read the pursuit'],[2.15,'Turn upfield'],[5,'Downfield block'],[7.2,'Goal line']],
  players:[
    pB('LT','79',20,-1,[[18,-1,.45],[15,-.8,1],[12.5,-1,1.6],[11.3,-1.7,2.4],[10,-1,3.3],[9,2,4.7],[9,7,7.4]],{kind:'block',name:'Ronnie Stanley'}),
    pB('LG','LG',21.8,-.9,[[20.5,0,.8],[18.2,.7,1.6],[16.4,1.2,2.3],[14.5,2,3],[12,4,4],[12,8,5],[11,15,7.4]],{kind:'block'}),
    pB('C','54',23.6,-.6,[[22,.1,.8],[19,1,1.6],[16.5,2.8,2.3],[13.2,3,3],[11.5,4.6,4],[9,9,5],[7,19,7.4]],{kind:'block'}),
    pB('RG','RG',25.4,-.9,[[23.5,.1,.8],[20.7,1.1,1.6],[18.8,2,2.3],[16.8,4,3],[15,6.7,4],[15.3,7,5],[14,9,7.4]],{kind:'block'}),
    pB('RT','RT',27.2,-1,[[25,.1,.8],[23,1.3,1.6],[21,2.5,2.3],[19,4,3],[17.4,5.6,4],[15,8.5,5],[13,13,7.4]],{kind:'block'}),
    pB('Y','89',29,-1,[[28,-.6,.8],[27,-.8,1.6],[26,-.1,2.3],[24,1,3],[22,3,4],[21,5,5],[20,10,7.4]],{kind:'block',name:'Mark Andrews'}),
    pB('U','80',31,-2.5,[[23,-1.8,.55],[20,-1,1.1],[18.6,-.7,1.7],[17.5,0,2.3],[15.7,1.8,3],[13,5,4],[11,9,5],[11,16,7.4]],{kind:'block',name:'Durham Smythe',pre:{t0:-1.3,pts:[[30,-2.5,-.7],[26.5,-2.4,0]]}}),
    pB('QB','8',23.6,-2,[[22.4,-2.2,.35],[20.3,-3.6,.8],[19.9,-4.7,1.1],[20.6,-6.5,1.5],[23,-8.4,2.2],[27,-9,3.3],[30,-8,4.8],[29,-5.5,7.4]],{kind:'none',name:'Lamar Jackson'}),
    pB('RB','22',23.6,-7.3,[[23.5,-7.2,.3],[22,-6.5,.75],[20.3,-5.6,1.1],[18.7,-4.1,1.45],[17.2,-2.2,1.8],[16.3,-.1,2.15],[16,2.2,2.5],[15.9,4.4,2.9],[14.4,6.4,3.3],[12,7.6,3.7],[9.4,9,4.1],[7,11.3,4.5],[5.3,14.2,4.9],[4,17.4,5.3],[3,20.7,5.7],[2.5,24,6.1],[2,26.8,6.5],[1.6,29.4,6.9],[1.25,31.6,7.2],[1.2,32.8,7.4]],{kind:'run',name:'Derrick Henry',pathUntil:7.2}),
    pB('X','7',8.4,-.7,[[9.1,0,.7],[8.8,.5,1.1],[8,2.3,1.65],[8.4,4.5,2.1],[10,6.2,2.55],[12.3,7.4,3],[14.3,9.3,3.6],[14.5,9.4,4.4],[14,9,5.3],[13,12,7.4]],{kind:'block',name:'Rashod Bateman'}),
    pB('Z','17',36,-2,[[34.5,-.5,.65],[31.3,1.8,1.3],[27,4.2,2],[22,6.8,2.7],[17,9.4,3.4],[13,12.4,4],[9.2,16.3,4.7],[6.8,19.5,5.25],[5.2,22.9,5.85],[3.6,26.8,6.5],[2.8,30.3,7.1],[2.6,32,7.4]],{kind:'block',name:'Chris Moore',pathUntil:5.25}),
    pOD('E1','E',17.6,1.2,[[15.3,.7,.7],[12.2,.2,1.3],[10.5,-.6,2],[10.4,-.1,3],[9,3.8,4],[8,9,5],[8,18,7.4]]),
    pOD('T1','96',20.5,.7,[[20.4,1,.6],[19.7,.1,1.3],[20,-1.7,1.9],[20.5,-2,3.2],[20,-1.5,5],[20,.5,7.4]]),
    pOD('T2','T',23.3,.9,[[22,1.6,.8],[20,2.3,1.6],[17.7,3.3,2.3],[16,4.9,3],[15,8.4,4],[15.5,9.6,5],[15,11,7.4]]),
    pOD('T3','99',26.6,.8,[[24.8,1.7,.8],[22,2.8,1.6],[20,3.9,2.3],[18,5,3],[16,8,4],[13,12,5],[10,21,7.4]]),
    pOD('E2','97',29.5,1,[[28.7,.9,.8],[26,.5,1.6],[24.6,1.8,2.3],[22,3.7,3],[18,7,4],[15,11,5],[11,20,7.4]]),
    pOD('W','W',21,4.5,[[18.8,3.8,.8],[15,3.1,1.6],[13,2.5,2.3],[12,3,3],[11,5,4],[10,10,5],[8,20,7.4]]),
    pOD('M','M',24.7,4.4,[[23,4,.8],[19,3.6,1.6],[16.7,3.5,2.3],[15.7,5.7,3],[13.4,7,4],[12.5,9,5],[12,14,7.4]]),
    pOD('LC','CB',8.3,1.5,[[9,1.6,.7],[10.7,.6,1.4],[12,-.1,2.1],[11.5,2,2.9],[8,6.7,3.8],[6,11.1,4.6],[4.4,17.6,5.5],[3,24.7,6.4],[2.4,30.6,7.4]]),
    pOD('RC','7',36,5.2,[[35,5,.9],[32,5.6,1.8],[26,7.8,2.8],[20,10,3.7],[13.5,14.2,4.7],[9,20.1,5.7],[5.4,26,6.6],[4.4,30.6,7.4]]),
    pOD('SS','S',16,10,[[14,10.3,1],[11,10.2,2],[11.8,9,2.7],[13.7,8.4,3.2],[16,9.7,3.8],[16.4,10,4.8],[15.4,11,7.4]]),
    pOD('FS','0',28,11.6,[[26.5,12,1],[23,12,2],[18,12.6,3],[14.4,13.4,3.7],[11,15.7,4.4],[8.4,19.4,5.1],[6.7,23.2,5.8],[5.2,27.2,6.5],[4.3,32,7.4]])
  ],
  ball:[{t:1,pass:'RB',at:1.1}],
  rings:[[0,1.1,'U'],[2.2,3.7,'X'],[3.7,6.4,'Z']],
  beats:[
    [-1.3,'Jackson is under center. Watch Smythe (80) move in from the right wing.'],
    [0,'Stanley (79) steps wide to the left. Henry starts from seven yards deep.'],
    [1.1,'Jackson hands off and carries the fake away from the run.'],
    [2.15,'Henry turns upfield inside Stanley’s block. Bateman (7) is already closing on the safety.'],
    [3.7,'Bateman takes the first safety out of the play. Moore (17) has crossed from the other side.'],
    [5,'Moore gets between Henry and No. 0. Henry stays on the sideline side of the block.'],
    [7.2,'Henry reaches the left pylon with defenders closing from behind. Touchdown.']
  ],
  recon:'Film reconstruction · Indianapolis, Q2 5:12. Sideline view, with estimated positions in the interior and away from the ball. <a href="https://www.baltimoreravens.com/news/ravens-declan-doyle-new-offense-colts-film-breakdown-week-1-2026">Baltimore’s film review</a> credits both receivers.'
};

/* Week 7, play 132. End-zone recording 9.62 s = snap. Baltimore's right is camera left. */
const sc_screen = {
  title:'Flowers on the screen', tag:'Wide-receiver screen', gun:true, los:52, first:61,
  alt:'Huntley throws right to Flowers behind the line. Rosengarten and Simpson pull across. Flowers cuts inside the blocks and outruns the pursuit for a touchdown.',
  view:{y0:-10,y1:54}, preview:{x0:10,x1:48,y1:16}, followBall:true,
  t:[-3.9,9.25], rest:-3.9, end:9.25, spacing:1.75, trailSeconds:1.15, pathUntil:1.4,
  moments:[[3.55,'Read the blocks'],[2,'Catch · BAL 47'],[4.9,'First down'],[9,'Goal line']],
  players:[
    pB('LT','79',20.55,-1.2,[[21,-2,.7],[21.8,-1.3,1.35],[22.5,-1.2,1.95],[24,-1.6,3.4],[29,1,4.3],[33.2,4.6,5],[33.3,8,6],[31.9,9.2,7],[30.5,18,9.25]],{kind:'pp',name:'Ronnie Stanley'}),
    pB('LG','74',22.1,-.95,[[22.4,-1.5,.7],[24.3,-1.7,1.35],[26.55,-.25,1.95],[29.3,-.4,2.55],[31.55,.8,3],[33.7,2.1,3.5],[34.6,2.85,3.8],[35.4,4.1,4.2],[36.2,7,5],[35.8,10.4,5.5],[35.3,13.8,6],[35,17,6.5],[34,23.9,7.5],[34,30.9,8.5],[34.1,36,9.25]],{kind:'block',name:'John Simpson'}),
    pB('C','64',23.6,-.7,[[24.4,-1,.7],[25,-1.3,1.35],[24.2,-1.6,1.95],[25,-1,3],[29,1,4],[31.8,5,5],[31.4,11,6],[30.5,18,7],[31.1,25,8],[31.1,33,9.25]],{kind:'pp',name:'Cam Jurgens'}),
    pB('RG','71',25.3,-1,[[25.7,-1.7,.7],[26.35,-2,1.35],[25.4,-2.8,1.95],[24.5,-1,2.4],[26.6,0,3.6],[30.9,3.2,5],[30,8,6],[29.8,12,7],[29.7,18,8],[29.4,26.5,9.25]],{kind:'pp',name:'Vega Ioane'}),
    pB('RT','70',26.85,-1.3,[[27.4,-2,.7],[26.95,-.85,1.35],[28.05,.4,1.95],[31,1.25,2.55],[34.1,1.3,3],[37.8,2.3,3.65],[39,2.15,4.2],[39.6,2.1,5],[39.8,2.4,5.8],[39.1,4,7],[37,9,9.25]],{kind:'block',name:'Roger Rosengarten'}),
    pB('QB','5',23.6,-5.1,[[23.6,-5.3,.35],[23.9,-5.9,1.4],[23.6,-7.5,3.1],[23.8,-6,5],[24.5,-3,7],[25,1,9.25]],{kind:'none',name:'Tyler Huntley'}),
    pB('RB','43',26.1,-5,[[20.2,-5.2,.65],[18,-5.8,1.35],[14.8,-6,2],[10,-6,3],[7,-3,4],[12,7,6],[18,17,8],[19,23.5,9.25]],{kind:'route',pre:{t0:-3.9,pts:[[25,-6,-3.3],[23.5,-6.8,-2.9],[21.8,-6.2,-2.3],[21,-5,-1.8]]},name:'Justice Hill'}),
    pB('Y','89',18,-1.3,[[16,-1,.6],[14,0,1.25],[10,3,2],[6,7,3],[7,10,4],[12,13,5],[19.5,17,6],[22,26,7],[24,35,8],[25.8,39,9.25]],{kind:'route',name:'Mark Andrews'}),
    pB('H','81',30.5,-1,[[31.8,-1,.65],[32,.3,1.5],[31.5,-.4,2.5],[31.7,-2.3,3],[32.4,-1.45,3.6],[32,-.1,4],[32.7,2,4.5],[34,6.6,5],[33,11,5.5],[31.7,15.6,6],[31.1,20,6.5],[31.3,25,7],[31.4,30,7.5],[32,34.9,8],[33.5,39.6,8.5],[34,44.5,9.25]],{kind:'block',name:'Devontez Walker'}),
    pB('ZF','4',31.3,-2.6,[[31.3,-3.35,.45],[32.5,-4.55,1],[33.6,-5.3,1.4],[34.3,-5.65,1.8],[34.4,-5.55,2],[34.3,-4.95,2.25],[34.2,-4.05,2.55],[34.65,-2.2,3],[35,-.4,3.35],[34.9,.6,3.55],[33.8,1.35,3.78],[32.7,2.45,4],[31.95,4,4.25],[31.45,5.85,4.5],[30.3,9.56,5],[29.4,13.65,5.5],[29.5,18.3,6],[30.2,23.2,6.5],[30.9,28,7],[31.6,32.93,7.5],[32.8,37.76,8],[33.8,42.64,8.5],[34.2,47.55,9],[33.7,49.7,9.25]],{kind:'route',name:'Zay Flowers'}),
    pB('Z','6',43.5,-2.8,[[43,-1,.65],[43.8,3,1.5],[44,5,2],[45,10,3.5],[45,21,5],[44,31,6.5],[43,39,7.5],[42,41,8],[40.2,45,8.5],[39.4,48.6,9.25]],{kind:'block',name:'Ja’Kobi Lane'}),
    pOD('E','53',28.6,.6,[[27.9,-1,.7],[27.2,-2.8,1.35],[25.7,-3.9,1.95],[24.4,-4,2.6],[25,-2,3.4],[30,6,5],[29.8,13,6],[29,20,7],[29,26,8],[29.7,32,9.25]],{kind:'rush'}),
    pOD('T1','93',26.3,.8,[[26,-.4,.7],[25.4,-1.7,1.4],[24,-2.6,2],[23,-2.5,2.8],[24,.1,4],[25,3,5],[25.7,6,6],[26,10,7],[25.8,17,9.25]],{kind:'rush'}),
    pOD('T2','97',22.4,.8,[[22,-.3,.7],[22.7,-.4,1.4],[23.6,-.6,2.5],[25,-.2,3.5],[29,2.4,4.2],[32,5,5],[32,8,6],[31,12,7],[30.4,18,9.25]],{kind:'rush'}),
    pOD('M','49',24.6,.8,[[24.8,-.4,.7],[24.1,-1.4,1.4],[25,-1,2.1],[27,1.4,3],[28,4,4.2],[28,8,5],[27,15,6],[27.3,22,7],[28,28,8],[28,34.8,9.25]],{kind:'rush'}),
    pOD('W','44',20.25,.8,[[20.2,.9,.7],[21.9,.3,1.4],[25.2,3,2],[28,3.2,2.5],[31.1,2.4,3],[35.4,3.65,3.65],[36.7,7.6,4.5],[35.6,13,5.5],[33,15,6],[30.5,18.3,6.5],[27,23,7.5],[26,27,8],[27.1,31,9.25]]),
    pOD('SAM','55',16.65,.8,[[16.7,-.5,.7],[17,-2.4,1.4],[14.5,-4,2],[10,-4.2,3],[8,-1,4],[12,8.5,6],[18.8,18.5,8],[20.6,25,9.25]]),
    pOD('SS','27',15.1,.9,[[17,.6,.7],[19,2,1.4],[22,6,2],[26,7,2.5],[29.4,6,3],[34.1,5.4,3.8],[35,6.5,4.5],[35.1,10.5,5],[33,15,6],[32.3,22.8,7],[31.4,31.4,8],[31.5,38,9.25]],{name:'Jordan Battle'}),
    pOD('LC','38',16.7,4.7,[[15.5,6,1.4],[15,6.5,2.5],[18,7,3.6],[23,8.6,4.5],[25.5,11,5],[27,13.5,5.5],[27.7,17.5,6],[28.3,22.4,6.5],[29,27.3,7],[29.7,32.2,7.5],[31.2,36.8,8],[32.6,41.4,8.5],[33.6,45.8,9],[33.6,47.3,9.25]]),
    pOD('NB','23',32.1,3.2,[[32.6,.9,.65],[32.6,1.5,1.5],[32.4,.3,2.5],[33,-1.7,3],[33.5,-2.25,3.25],[35.6,-1.2,3.55],[36.4,.4,3.8],[36,9.4,5],[33,12.5,6],[34.4,15,6.5],[34,16,7.5],[33.4,17.6,9.25]]),
    pOD('RC','0',43.5,.75,[[44.5,2,.65],[45.4,5,1.5],[46,10.8,3.5],[46.5,22,5],[45.5,32,6.5],[44.5,40,7.5],[43.5,42,8],[42,45.5,8.5],[40.9,49,9.25]]),
    pOD('FS','6',30.4,10.7,[[31,10,.6],[34.5,7,1.9],[36,4.7,2.5],[36.9,2.6,3],[38.7,2.8,3.6],[38.4,4.6,4.5],[38,9.4,5],[37,12,5.5],[37,16.9,6],[36,21,6.5],[35,25.8,7],[34.8,30.7,7.5],[34.4,35.6,8],[35,40,8.5],[35.6,44,9.25]],{name:'Bryan Cook'})
  ],
  ball:[{t:1.4,pass:'ZF',at:2}],
  rings:[[-3.9,0,'RB'],[0,3.55,'RT'],[3.55,5,'ZF'],[5,8,'LC']],
  beats:[
    [-3.9,'Justice Hill (43) switches sides behind Tyler Huntley (5). Zay Flowers (4) is tucked behind Devontez Walker (81) on the right.'],
    [0,'Hill heads left. Flowers takes a few steps back and turns toward Huntley.'],
    [1.4,'Huntley throws right. Right tackle Roger Rosengarten (70) and left guard John Simpson (74) have left the line.'],
    [2,'Flowers catches the ball near the Baltimore 47. The first down is at the Cincinnati 39.'],
    [3.55,'Rosengarten meets safety Bryan Cook (6) outside. Flowers cuts back inside his guard as the defense flows toward the sideline.'],
    [4.9,'First down. Cincinnati’s No. 38 has come all the way across from the other side.'],
    [9,'Touchdown. Flowers gains 53 yards after the catch on a 48-yard play.']
  ],
  recon:'Film reconstruction · Cincinnati at Baltimore, Week 7, Q1 13:45. The end-zone recording shows the cut and pursuit. The <a href="https://www.baltimoreravens.com/video/zay-flowers-highlight-touchdown-ravens-bengals-screen-2026">Ravens’ sideline replay</a> fills in the receivers on the right. The <a href="https://github.com/nflverse/nflverse-data/releases/tag/pbp">play record</a> puts the catch five yards behind the line. Paths are estimated where players overlap or leave the frame.'
};

/* ---------- RPO ---------- */
const sc_rpo = {
  generic: true,
  title: 'The RPO: one defender, two jobs',
  src: 'Concept illustration · 11 personnel, shotgun',
  tag: 'Run-pass option', gun: true,
  los: 45, first: 55, view: { y0: -9, y1: 18 }, t: [-0.6, 2.7], rest: -0.6, end: 2.4,
  players: [
    ...OL5('B', [[[T(-5.6), 0.6]], [[T(-3.2), 1.2]], [[T(-1.2), 1.4]], [[T(1.2), 1.2]], [[T(3.4), 0.8]]], { v: 3.2 }),
    pB('QB', 'QB', MID, -5, [[T(-0.4), -5.2, 0.5], [T(0.4), -5.4, 0.75]], { kind: 'none', name: 'Lamar Jackson' }),
    pB('RB', 'RB', T(1.8), -5, [[T(-0.8), -4.4, 0.5], [T(-3.4), -2.4], [T(-4), -0.2]], { kind: 'fake', v: 6, name: 'Derrick Henry' }),
    pB('H', 'H', 38, -1.6, [[39.2, 1.8], [35.8, 5.6], [33, 7.4], [30.6, 11], [29.4, 15]], { v: 8, name: 'Zay Flowers' }),
    pB('Z', 'Z', 46, -0.9, [[46, 5], [46, 9]], { v: 6, name: 'Rashod Bateman' }),
    pB('X', 'X', 7.5, -1.6, [[7.5, 4], [8, 6]], { kind: 'block', v: 6 }),
    pB('Y', 'Y', T(-6.6), -1.1, [[T(-7.6), 1.2]], { kind: 'block', v: 3.6, name: 'Mark Andrews' }),
    pOD('NB', 'N', 37, 4.6, [[35, 3.2], [33, 1.6]], { v: 5, d: 0.2, name: 'Conflict defender' }),
    pOD('E1', 'E', T(-8.5), 0.9, [[T(-7.8), 0.4]], { kind: 'rush', v: 3 }),
    pOD('T1', 'T', T(-3.3), 0.9, [[T(-3.2), 1.0]], { kind: 'rush', v: 3 }),
    pOD('T2', 'T', T(1.1), 0.9, [[T(0.2), 1.2]], { kind: 'rush', v: 3 }),
    pOD('E2', 'E', T(5.4), 0.9, [[T(4.6), -1.4]], { kind: 'rush', v: 3 }),
    pOD('W', 'W', T(-3), 4.8, [[T(-4), 3.4]], { v: 4, d: 0.2 }),
    pOD('M', 'M', T(2), 4.8, [[T(0), 3.2]], { v: 4, d: 0.2 }),
    pOD('LC', 'CB', 8, 6.5, [[8, 7]], { v: 3 }),
    pOD('RC', 'CB', 46, 6.5, [[46.2, 9.5]], { v: 5 }),
    pOD('FS', 'FS', T(-4), 13, [[T(-3), 12]], { v: 3 }),
    pOD('SS', 'SS', T(8), 12, [[T(8.6), 12.6]], { v: 3 }),
  ],
  ball: [{ t: 0.82, pass: 'H', at: 1.12 }],
  rings: [[0, 0.85, 'NB'], [0.85, 2.7, 'H']],
  beats: [
    [-0.6, 'Pre-snap. The nickel defender aligns between the box and the slot receiver. He is responsible for the run if it bounces outside and for the slot receiver if he runs a quick route. He cannot do both.'],
    [0, 'Snap. The line blocks inside zone to the left. Why throw so quickly? Watch the guards. Before release, an ineligible lineman can’t get his entire body more than a yard beyond the line unless he maintains a legal block started within that yard on his initial charge.'],
    [0.5, 'The QB rides the ball in Henry\'s belly with his eyes on the nickel. If the nickel stays wide, it is a handoff into a box with one fewer defender.'],
    [0.8, 'The nickel triggers on the run. Lamar pulls the ball and throws the slant into the space he just left.'],
    [1.2, 'The defense guessed right on the run and still lost. That is the point of the RPO: the defender\'s correct reaction becomes the wrong one.']
  ],
  recon: 'Concept illustration with Ravens personnel. Not a specific 2026 play.'
};

/* ---------- Ravens defense: disguise & rotation ---------- */
function offense2x2(team, routes, o) {
  o = o || {};
  const r = routes || {};
  return [
    ...OL5(team, SET(-2.6), { kind: 'pp', v: 3 }),
    { id: 'QB', lab: 'QB', team, side: 'off', x: MID, y: -5, m: r.QB || [[MID, -6.2, 0.6]], kind: 'none', v: 4 },
    { id: 'RB', lab: 'RB', team, side: 'off', x: o.rbx || T(1.8), y: -5, m: r.RB || [[T(3.6), -3.4]], kind: r.RBk || 'block', v: 5 },
    { id: 'X', lab: 'X', team, side: 'off', x: 7, y: -0.9, m: r.X, v: 7.8 },
    { id: 'H', lab: 'H', team, side: 'off', x: 16, y: -1.6, m: r.H, v: 7.8 },
    { id: 'Y', lab: 'Y', team, side: 'off', x: 37.4, y: -1.6, m: r.Y, v: 7.2 },
    { id: 'Z', lab: 'Z', team, side: 'off', x: 46.3, y: -0.9, m: r.Z, v: 7.8 },
  ];
}
const sc_disguise = {
  generic: true,
  title: 'Two-high before the snap, one-high after it',
  src: 'Illustration of Minter-style disguise',
  tag: 'Disguise & rotation', gun: true,
  los: 40, view: { y0: -9, y1: 24 }, t: [-1.5, 3.4], rest: -1.5, end: 3.1, passPlay: true,
  players: [
    ...offense2x2('O', {
      X: [[7, 12], [6.2, 10.4], {stay:1}], H: [[16, 10], [23, 11.2]], Y: [[37.4, 9], [42, 10.6]], Z: [[46.3, 11], [47.6, 20]],
      RB: [[T(3.5), -3]], QB: [[MID, -6.2, 0.6], { w: 2.3 }, [T(-0.8), -6.6]]
    }),
    pBD('TH', 'TH', T(8.6), 1, [[T(7.6), -1.6], [T(5.4), -3.6], [T(1.2), -6.2, 3.0]], { kind: 'rush', v: 4, name: 'Trey Hendrickson' }),
    pBD('TR', 'TR', T(-7.8), 1, [[T(-6.2), -2], [T(-5), -3.4]], { kind: 'rush', v: 3, name: 'Tavius Robinson' }),
    pBD('NM', 'NM', T(3.2), 0.9, [[T(3), -2]], { kind: 'rush', v: 2.5, name: 'Nnamdi Madubuike' }),
    pBD('TJ', 'TJ', T(-1.1), 0.9, [[T(-1.2), -2.1]], { kind: 'rush', v: 2.5, name: 'Travis Jones' }),
    pBD('RS', 'RS', T(-2.5), 5, [[T(-4.5), 8.5], [T(-5), 9.5]], { v: 5, name: 'Roquan Smith' }),
    pBD('TB', 'TB', T(3), 5, [[T(3), 8.8], [T(4.2), 9.6]], { v: 5, name: 'Teddye Buchanan' }),
    pBD('JH', 'JH', 16.3, 5.5, [[13, 7], [10.5, 8.6], [8.6, 9.4, 2.7]], { v: 5, name: 'Jaylinn Hawkins' }),
    pBD('NW', 'NW', 7.4, 7, [[7.2, 11], [8.2, 17], [9, 19]], { v: 6.5, name: 'Nate Wiggins', pre: { t0: -0.7, pts: [[6.6, 8]], v: 3 } }),
    pBD('MH', 'MH', 46, 7, [[46.5, 11], [45.8, 17], [45, 19.5]], { v: 6.5, name: 'Marlon Humphrey', pre: { t0: -0.7, pts: [[46.8, 8]], v: 3 } }),
    pBD('MS', 'MS', 19.5, 13, [[T(-2.5), 15.5], [MID, 18], [T(1), 19.5]], { v: 7, name: 'Malaki Starks' }),
    pBD('KH', 'KH', 34.5, 13, [[36, 10], [39.5, 7.6], [41.2, 8.4]], { v: 7, name: 'Kyle Hamilton' }),
  ],
  zones: [
    { t0: 0.7, cx: 8.9, cy: 19, rx: 8.4, ry: 4, label: 'Deep ⅓' }, { t0: 0.7, cx: MID, cy: 20, rx: 8.4, ry: 4, label: 'Deep ⅓' }, { t0: 0.7, cx: 44.4, cy: 19, rx: 8.4, ry: 4, label: 'Deep ⅓' },
    { t0: 0.9, cx: 41.5, cy: 8, rx: 5, ry: 3, label: 'Sky (curl-flat)' }
  ],
  labels: [{ t0: -1.6, t1: -0.05, x: MID, y: 17.5, text: 'TWO HIGH: Cover 2, 4 or 6?' }, { t0: 1.0, t1: 3.4, x: MID, y: 23, text: 'ONE HIGH: Cover 3' }],
  rings: [[-1.5, -0.6, 'MS'], [-1.5, -0.6, 'KH'], [0, 1.2, 'MS'], [0.2, 1.6, 'KH']],
  beats: [
    [-1.5, 'Pre-snap. The Ravens show two deep safeties at about 13 yards. To a quarterback that is a <span class="g" data-g="mofo">middle-of-the-field-open</span> shell: Cover 2, 4 or 6. The deep middle should be empty.'],
    [-0.6, 'Late movement. In the final half-second the corners widen and give ground. Disguise lives in these last moments, after the quarterback has made his read.'],
    [0, 'Snap: the <span class="g" data-g="rotation">rotation</span>. One safety sprints to the deep middle; the other spins down toward the flat. Two-high has become one-high.'],
    [0.9, 'The corners <span class="g" data-g="bail">bail</span> to deep thirds. The coverage is <span class="g" data-g="cover-3">Cover 3</span>, with the rotated safety as the "sky" defender in the curl-flat, outside the slot receiver.'],
    [1.6, 'The out route the quarterback expected to throw against a squatting Cover 2 corner now runs straight at the rotated safety.'],
    [2.9, 'Everything is capped. The quarterback holds the ball, and a normal four-man rush gets home.']
  ],
  recon: 'Illustration, not a specific play: it combines elements described in 2026 coverage of Minter\'s defense (three-safety looks, pre-snap disguise, late rotation, Hamilton aligning at all three levels).'
};

/* ---------- Ravens defense: Week 1 pressure ---------- */
const sc_pressure = {
  title:'Who gets a free run at Jones?',
  src:'Film reconstruction · Week 1 at Indianapolis · Q1 12:40 · 2nd & 8',
  tag:'BAL 31 · Empty backfield', gun:true, los:69, first:77,
  alt:'Hamilton draws the right tackle inside. Robinson hits Jones from outside and Washington drops away from the line to knock down the throw.',
  view:{y0:-11,y1:16}, t:[-1.6,2.85], rest:-1.6, end:2.85,
  spacing:1.75, trailSeconds:.85, pathUntil:2.25, passPlay:true,
  moments:[[.8,'Read the tackle'],[1.45,'Free edge'],[2.05,'Throw'],[2.25,'Breakup']],
  players:[
    pO('LT','LT',26.4,-1,[[25,-2.8,.8],[24.8,-4.6,1.5],[25.6,-6.2,2.2],[26,-7,2.85]],{kind:'pp'}),
    pO('LG','LG',28.2,-.9,[[28,-2.9,.8],[27.5,-3.6,1.5],[27.3,-4.4,2.85]],{kind:'pp'}),
    pO('C','C',30,-.6,[[29.7,-2.4,.8],[29.5,-3.7,1.5],[29,-4.7,2.85]],{kind:'pp'}),
    pO('RG','RG',31.8,-.9,[[31.4,-2.7,.8],[31,-4.2,1.5],[30.8,-5.7,2.85]],{kind:'pp'}),
    pO('RT','RT',33.6,-1,[[33.9,-2.1,.4],[33.1,-2.7,.8],[33,-4,1.45],[32.8,-5,2.2],[32.5,-5.8,2.85]],{kind:'pp',name:'Jalen Travis'}),
    pO('QB','17',30,-4.7,[[30,-5.1,.4],[29.9,-6.7,.95],[29.8,-7.7,1.5],[29.7,-7.5,2.05],[29.5,-7.7,2.25],[28.3,-8.1,2.85]],{kind:'none',name:'Daniel Jones'}),
    pO('X','X',12,-.9,[[12,2,.8],[11,5.7,1.45],[8,6.6,2],[3,6.5,2.85]],{kind:'route'}),
    pO('H','H',17.2,-.8,[[16,1,.8],[15,4,1.5],[14,8,2.15],[13,13,2.85]],{kind:'route'}),
    pO('F','F',18.6,-1.7,[[20.5,1.5,.8],[21,3,1.3],[20,4,2],[17,4,2.85]],{kind:'route'}),
    pO('Y','2',36.4,-1.3,[[36,2,.8],[35.5,3.5,1.15],[33,5,1.7],[29.8,6,2.35],[27,6,2.85]],{kind:'route',name:'Josh Downs'}),
    pO('Z','Z',44,-.9,[[45,1.5,.8],[46,5,1.5],[47,8,2.15],[48,12,2.85]],{kind:'route'}),
    pBD('DE','15',23.8,.75,[[23.3,-2,.8],[23.4,-5,1.5],[24.8,-7,2.2],[26.5,-8,2.85]],{kind:'rush'}),
    pBD('BW','96',28.55,.7,[[28.5,-1.6,.75],[29,-1.4,1.2],[30,-.3,1.75],[30.3,.6,2.1],[30.2,.9,2.25],[29,1.6,2.85]],{kind:'drop',name:'Broderick Washington'}),
    pBD('DT','99',32.5,.7,[[31.4,-1,.8],[31,-2.9,1.5],[31,-4,2.1],[31,-4.8,2.85]],{kind:'rush'}),
    pBD('TR','95',35.5,.7,[[36,-1.1,.5],[35.8,-3,.9],[35,-5.1,1.3],[33.7,-6.6,1.65],[31,-7.7,2.15],[29.7,-8.4,2.85]],{kind:'rush',name:'Tavius Robinson'}),
    pBD('KH','14',35.6,5.8,[[34.4,1.6,.4],[33,-.7,.8],[33,-2.7,1.3],[33,-3.7,2],[33,-4.5,2.85]],{kind:'rush',name:'Kyle Hamilton',pre:{t0:-1.6,pts:[[35.5,4.7,-.6],[35.3,3.5,0]]}}),
    pBD('M','0',23.5,3,[[25.5,3,.8],[26,4,1.5],[27.5,5,2.45],[26.5,4.7,2.85]],{kind:'drop'}),
    pBD('LC','CB',12,6,[[12,7,.8],[11,8.5,1.5],[8,9,2.85]]),
    pBD('NC','CB',17,1.4,[[17.5,2,.8],[16.4,4.4,1.5],[15.6,8,2.15],[14.7,12,2.85]]),
    pBD('FS','S',18.5,9.5,[[19,9,.8],[20,8.3,1.5],[20,8,2.85]],{after:'stay'}),
    pBD('SS','S',34,11.5,[[34,9,.8],[33,8,1.5],[31,7,2.4],[28,6,2.85]],{pre:{t0:-1.6,pts:[[34,9,0]]}}),
    pBD('RC','CB',42,8,[[43,9,.8],[45,10,1.5],[47,13.7,2.85]])
  ],
  ball:[{t:2.05,pass:'BW',at:2.25},{t:2.25,hold:''}],
  rings:[[-1.6,.8,'KH'],[.8,2.1,'TR'],[1.45,2.85,'BW']],
  beats:[
    [-1.6,'Five receivers spread the field. Nobody is beside Daniel Jones (17) to pick up a free rusher.'],
    [0,'Kyle Hamilton (14) attacks the gap between the right guard and tackle. Watch the right tackle’s first two steps.'],
    [.8,'Jalen Travis turns inside to meet Hamilton. Tavius Robinson (95) has a clear path around him.'],
    [1.45,'Look back at 96. Broderick Washington started toward the left guard. Now he’s backing into the throwing lane.'],
    [2.05,'Jones gets the ball away as Robinson reaches him. Josh Downs (2) is crossing behind Washington.'],
    [2.25,'Washington knocks the pass down just beyond the line. Hamilton rushed in his place, so Baltimore still sent only four.']
  ],
  recon:'Film reconstruction · Colts, Week 1, Q1 12:40. The end-zone replay checks the alignment. Paths and timing are estimated from the sideline view. The coverage call is unknown. <a href="https://www.filmstudybaltimore.com/defensive-notes-week-1-2026/">Filmstudy Baltimore’s defensive notes</a>.'
};

/* Rio, Week 3. Both Dallas throws go to the right of the formation.
   Keep the sideline and both pylons visible, with room for an incompletion. */
function rightCorner(g,X,Y) {
  const goal = 100-this.los, {x0,x1,y0} = this.view;
  sv('path',{d:`M${X(x0)} 0 H${X(x1)} V${Y(y0)} H${X(FW)} V${Y(goal+10)} H${X(x0)} Z`,fill:'var(--paper)'},g);
  sv('path',{d:`M${X(x0)} ${Y(goal+10)} H${X(FW)} V${Y(y0)}`,fill:'none',stroke:'var(--ink)',opacity:.78,'stroke-width':3},g);
  for (const y of [goal,goal+10])
    sv('rect',{x:X(FW)-3,y:Y(y)-3,width:6,height:6,rx:1,fill:'var(--gold-bright)',stroke:'var(--paper)'},g);
}

const sc_fade = {
  title:'Wiggins at the back pylon', tag:'Goal-line fade', los:98, first:100,
  alt:'Prescott throws over the rush. Pickens fades toward the back right corner. Wiggins stays with him and breaks up the pass.',
  view:{x0:17,x1:56.5,y0:-9.75,y1:14}, extraBelow:rightCorner,
  t:[-1.3,3.35], rest:-1.3, end:3.35, spacing:1.75, trailSeconds:.85, pathUntil:1.2,
  moments:[[1.15,'Look for help'],[2.7,'Contested pass'],[3.15,'Incomplete']],
  players:[
    pO('LT','60',26.95,-.95,[[26.3,-.6,.5],[25.2,-.4,1.2],[24.6,.2,2],[24,.8,3.35]],{kind:'pp'}),
    pO('LG','66',28.3,-.9,[[27.9,-.6,.55],[26.5,-.4,1.25],[25.4,-.5,2],[25.3,.3,3.35]],{kind:'pp'}),
    pO('C','56',29.75,-.6,[[29.2,-.35,.4],[28.1,-.5,1.2],[27.2,-.3,2],[27.5,-.9,3.35]],{kind:'pp'}),
    pO('RG','52',31.2,-.85,[[30.8,-.4,.4],[30.4,.45,1.25],[30.6,1,2.1],[31,1.2,3.35]],{kind:'block'}),
    pO('RT','78',32.55,-.95,[[32.9,-.35,.4],[32.1,-.15,1.2],[31.5,-.1,2],[31.2,.25,3.35]],{kind:'pp'}),
    pO('Y','87',34,-.9,[[34,-.5,.4],[32.9,-.6,1.1],[31.2,-1.7,1.85],[31,-1.9,3.35]],{kind:'block'}),
    pO('U','89',25.55,-.9,[[25,-.6,.4],[24,-.3,1.3],[23.6,.75,2.3],[24.5,1.5,3.35]],{kind:'block'}),
    pO('H','86',24.3,-1.65,[[24.2,-1.2,.6],[23.7,-.3,1.3],[22.8,1.2,2.35],[23.1,2,3.35]],{kind:'block'}),
    pO('QB','4',29.75,-1.65,[[30,-2.25,.33],[30,-3.35,.7],[30.2,-3.65,1.2],[30,-3.25,2],[29.8,-3.5,3.35]],{kind:'none',name:'Dak Prescott'}),
    pO('RB','33',29.75,-7.3,[[29.2,-6.2,.5],[28.3,-4.7,1.2],[28,-3.3,2],[28.2,-2.4,3.35]],{kind:'pp',name:'Javonte Williams'}),
    pO('GP','3',42.5,-2,[[42.9,-1.7,.35],[43.6,-.9,.75],[44.7,.55,1.05],[45.4,1.2,1.2],[46.3,2.1,1.45],[47.7,3.5,1.75],[49,5.6,2.1],[50.4,7.15,2.4],[51.6,8.85,2.7],[52.3,9.95,3],[53.4,10.6,3.35]],{kind:'route',name:'George Pickens'}),
    pBD('NW','2',42.8,.4,[[43,.65,.35],[43.4,1.05,.75],[44.3,2,1.05],[44.8,2.6,1.2],[45.7,3.45,1.45],[47,4.9,1.75],[48.5,6.65,2.1],[49.6,8,2.4],[50.55,9.3,2.7],[51.1,10.1,3],[51.9,10.7,3.35]],{name:'Nate Wiggins'}),
    pBD('ZY','9',35.4,.95,[[35,-.1,.5],[33.5,-1.2,1.1],[33.1,-1.7,1.4],[32.1,-2.6,2.1],[33.8,-3.4,3.35]],{kind:'rush',name:'Zion Young'}),
    pBD('MS','24',34,1.65,[[33.4,1.6,.4],[32.4,1.3,1],[32.4,1,1.35],[33.3,.75,1.8],[34.4,1.2,2.25],[36.3,2.3,2.7],[38.1,2.7,3.35]],{name:'Malaki Starks'}),
    pBD('BW','96',32.4,.65,[[32.7,.3,.4],[32.8,-.7,1.1],[32.4,-.55,1.8],[32,.1,3.35]],{kind:'rush',name:'Broderick Washington Jr.'}),
    pBD('TJ','98',31.1,.65,[[30.9,.55,.5],[30.6,.3,1.2],[30.4,.7,1.8],[30.1,1,3.35]],{kind:'rush',name:'Travis Jones'}),
    pBD('JJ','94',28.9,.8,[[28.2,.8,.5],[28,.35,1.25],[26.5,.35,2.1],[26.8,-1.1,3.35]],{kind:'rush',name:'John Jenkins'}),
    pBD('NM','92',27.1,.75,[[26.7,.45,.5],[25.7,.4,1.2],[25,.2,2],[25.6,.8,3.35]],{kind:'rush',name:'Nnamdi Madubuike'}),
    pBD('TR','95',22.8,.6,[[22.5,-.4,.6],[22.2,-1,1.2],[22.1,-1.4,2.25],[22.2,-.3,3.35]],{kind:'rush',name:'Tavius Robinson'}),
    pBD('RS','0',30.1,2.15,[[29.5,1.8,.55],[29,.3,1.15],[29.2,-1.7,1.8],[30,-1.5,2.4],[30,-.2,3.35]],{name:'Roquan Smith'}),
    pBD('MH','44',25.4,1,[[24.5,.7,.5],[23.8,.6,1.2],[24.7,1,2],[25.4,1.6,3.35]],{name:'Marlon Humphrey'}),
    pBD('KH','14',24.3,2.1,[[23.6,1.8,.6],[23.3,1.45,1.3],[23.5,2.1,2],[23.9,2.8,3.35]],{name:'Kyle Hamilton'})
  ],
  ball:[{t:1.2,pass:'GP',tip:{id:'NW',t:2.7},miss:[54.9,10.85],at:3.15}],
  rings:[[-1.3,1.15,'MS'],[1.2,3.15,'NW']],
  beats:[
    [-1.3,'Dallas has three tight ends and one wide receiver. Pickens (3) is alone on the right.'],
    [0,'Prescott takes the snap under center. The back comes forward and the line steps left.'],
    [1.15,'Starks (24) has stepped inside toward the linemen. Wiggins (2) is running with Pickens.'],
    [1.2,'Prescott lofts the ball over Zion Young (9) toward the back corner.'],
    [2.7,'Wiggins contests the pass before Pickens can secure it.'],
    [3.15,'Incomplete. Twenty seconds remain.']
  ],
  recon:'Week 3 in Rio · Q4 0:23. The <a href="https://www.nflgsis.com/2026/REG/03/60222/Gamebook.pdf#page=16">gamebook</a> credits Wiggins with the breakup. Both angles show the contest. The contact point and the flight beyond it are approximate.'
};

const sc_out = {
  title:'Back to Pickens', tag:'Quick out', gun:true, los:95, first:100,
  alt:'Pickens pushes upfield against Wiggins, then breaks toward the front right pylon. Prescott has already thrown the ball away.',
  view:{x0:6.5,x1:56.5,y0:-11,y1:17}, extraBelow:rightCorner,
  t:[-1.9,3.35], rest:-1.9, end:3.35, spacing:1.85, trailSeconds:1, pathUntil:1.8,
  moments:[[1.65,'Read Pickens'],[2.15,'Front pylon'],[2.95,'Out of bounds']],
  players:[
    pO('LT','60',26.55,-1.2,[[25.6,-2,.55],[25.5,-3.3,1],[25.9,-4.2,1.8],[26,-4.3,2.4],[26.5,-5.7,3.35]],{kind:'pp'}),
    pO('LG','66',28.1,-.9,[[27.9,-1.7,.45],[27.8,-2.8,1.1],[28.1,-4,1.8],[28.4,-3.9,2.4],[28.8,-4.3,3.35]],{kind:'pp'}),
    pO('C','56',29.75,-.65,[[30.3,-1.2,.45],[30.5,-2.5,1.1],[30.3,-3.6,1.8],[29.9,-4.2,2.6],[30.1,-4.6,3.35]],{kind:'pp'}),
    pO('RG','52',31.4,-1,[[31.6,-2,.45],[31,-3.5,1.1],[30.7,-4.8,1.8],[31.5,-5.1,2.6],[32.1,-5.4,3.35]],{kind:'pp'}),
    pO('RT','77',33,-1.15,[[32.9,-2.25,.4],[33,-3.8,1],[32.6,-5.3,1.7],[31.5,-6.8,2.35],[30.3,-7.2,3.35]],{kind:'pp'}),
    pO('QB','4',29.75,-4.7,[[29.7,-5,.35],[30,-6.4,.85],[30.35,-7.1,1.35],[30.4,-7.3,1.8],[30.2,-6.5,2.3],[29.2,-6,3.35]],{kind:'none',name:'Dak Prescott'}),
    pO('RB','33',27.3,-4.65,[[27.1,-4.8,.5],[25.5,-5,1.05],[22.6,-5.9,1.8],[20.7,-6.4,2.35],[18.4,-8.4,3.35]],{kind:'route',name:'Javonte Williams'}),
    pO('Y','87',23.9,-.85,[[23.3,-.25,.5],[22.6,-.4,1],[20.7,-1.4,1.75],[19.2,-2.25,2.2],[17.6,-2.7,3.35]],{kind:'route',name:'Jake Ferguson'}),
    pO('X','88',19.1,-.8,[[18.8,.1,.45],[18.4,2.55,1],[17.9,4.7,1.4],[17.5,6.1,1.8],[17,7.6,2.3],[16.4,7.95,3.35]],{kind:'route',name:'CeeDee Lamb'}),
    pO('H','19',11.1,-2.5,[[18.3,-2,.4],[20.7,-.8,1],[22,.55,1.45],[23.6,2.4,1.9],[26.7,4.7,2.55],[30.8,6.7,3.35]],{kind:'route',name:'Ryan Flournoy',pre:{t0:-1.55,pts:[[12.65,-2.6,-.75],[15.65,-2.7,0]]}}),
    pO('GP','3',42.3,-1.2,[[42.9,-.9,.35],[43.5,-.35,.6],[44.7,1.2,1],[45.7,2.7,1.4],[46.5,4.1,1.65],[47,4.65,1.8],[48.2,5,1.95],[49.7,5.25,2.2],[51.4,5.4,2.6],[52.6,5.65,3],[53.65,6,3.35]],{kind:'route',name:'George Pickens'}),
    pBD('NW','2',42.55,1,[[42.9,1.1,.35],[43.5,1.65,.6],[44.3,2.8,1],[45.25,4.15,1.4],[46.05,5.45,1.65],[46.7,6.1,1.8],[47.4,6.9,2.05],[48.2,7.65,2.4],[50.75,8.35,2.95],[52.4,8.25,3.35]],{name:'Nate Wiggins'}),
    pBD('MS','24',36.6,5.9,[[36.9,6.2,.6],[37.6,6.35,1],[39.1,6.6,1.6],[40.8,7.4,2.2],[43.1,7.65,3.35]],{name:'Malaki Starks'}),
    pBD('JH','21',21,5.5,[[20.6,5.9,.5],[19.7,6.7,1],[18.5,7.25,1.5],[17.6,8.25,2],[16.1,8.7,2.75],[16,8.3,3.35]],{name:'Jaylinn Hawkins'}),
    pBD('MH','44',11.4,.9,[[17,2.5,.5],[18.25,3.1,1],[19.6,4.2,1.5],[21.5,6.55,2],[25.4,8.6,2.7],[27.4,9.3,3.35]],{name:'Marlon Humphrey',pre:{t0:-1.55,pts:[[12.6,1,-.75],[15.55,1.4,0]]}}),
    pBD('CR','29',18.5,1.35,[[18.7,1.2,.5],[19.9,1.4,1],[21,1.8,1.4],[22.8,3,1.95],[26,5,2.55],[30.3,6.4,3.35]],{name:'Chandler Rivers'}),
    pBD('KH','14',23.5,1.95,[[23.6,1.75,.45],[22.6,1,1.1],[21.6,.1,1.65],[19.9,-.6,2.2],[17,-1,3.35]],{name:'Kyle Hamilton'}),
    pBD('RS','0',27.55,1.4,[[27.4,1,.4],[25.2,-.25,1],[23.6,-2.4,1.7],[22.5,-3.35,2.2],[21.3,-4.6,3.35]],{name:'Roquan Smith'}),
    pBD('TS','32',32.6,1.05,[[32.1,.65,.55],[31.2,-.7,1.1],[30.6,-1.55,1.8],[31.6,-1.15,2.45],[33.6,-.7,3.35]],{name:'Trenton Simpson'}),
    pBD('TH','91',22.4,.7,[[23.1,-.8,.5],[24.8,-2.2,1.1],[25.8,-3.4,1.8],[26.5,-4.1,2.45],[27.2,-5.3,3.35]],{kind:'rush',name:'Trey Hendrickson'}),
    pBD('NM','92',30.7,.7,[[31.6,-1,.6],[31.9,-2.5,1.1],[31.7,-3.65,1.8],[32,-4.25,2.4],[32.5,-4.6,3.35]],{kind:'rush',name:'Nnamdi Madubuike'}),
    pBD('TR','95',36.3,.75,[[35.6,-1.15,.45],[34.8,-3.7,1.05],[32.9,-5.7,1.8],[31.6,-6.95,2.3],[30.9,-7.6,3.35]],{kind:'rush',name:'Tavius Robinson'})
  ],
  ball:[{t:1.8,pass:'GP',miss:[55.85,9],at:2.95}],
  rings:[[-1.9,0,'H'],[0,2.65,'GP']],
  beats:[
    [-1.9,'Ryan Flournoy (19) moves in from the left. Pickens (3) and Wiggins (2) are on the far right again.'],
    [0,'Dallas snaps the ball with Flournoy moving. Pickens heads upfield.'],
    [1.65,'Pickens and Wiggins are still together near the goal line.'],
    [1.8,'Prescott lets go. Pickens is just starting his turn.'],
    [2.15,'Pickens breaks out toward the front pylon. Wiggins is deeper in the end zone.'],
    [2.95,'The throw sails out of bounds. Dallas still has time to kick.']
  ],
  recon:'Week 3 in Rio · Q4 0:14. <a href="https://www.nfl.com/news/how-the-cowboys-let-one-slip-away-against-the-ravens-in-brazil">Brian Schottenheimer described the quick out and the instruction to throw it away</a>. The sideline angle shows the break. The end-zone view helps time the release. The ball’s exit point is approximate.'
};


/* Baltimore's last offensive snap in Rio. Middle of the field, one timeout. */
const sc_drive = {
  title:'Seven seconds in Rio', tag:'Two-minute drill', gun:true, los:35, first:45,
  alt:'Jackson slides to his right. Flowers bends in from the right slot and catches the ball between the hashes at the Dallas 38. Baltimore calls timeout with one second left.',
  view:{x0:0,x1:FW,y0:-15,y1:39},
  t:[-1.25,5.95], rest:-1.25, end:5.95, spacing:1.9, trailSeconds:1.25, pathUntil:3.4,
  moments:[[3.35,'Read the clock'],[5.05,'Catch · DAL 38'],[5.95,'Timeout']],
  players:[
    pB('LT','76',20,-1.2,[[19.75,-2.4,.65],[20.6,-3.3,1.4],[22,-5,2.25],[22.5,-6,3.75],[22.2,-2,5.2],[22.6,.5,5.95]],{kind:'pp',name:'Carson Vinson'}),
    pB('LG','74',21.8,-1,[[21.65,-2,.65],[22,-3.2,1.4],[23.7,-4,2.25],[21.6,-6,3.75],[21.5,-1,5.2],[20.9,1,5.95]],{kind:'pp',name:'John Simpson'}),
    pB('C','71',23.55,-.65,[[23.3,-1.6,.65],[23.3,-2.6,1.4],[23.9,-3.8,2.25],[23.3,-5,3.75],[25,-4,4.35],[28,-3,5.2],[28.7,-.5,5.95]],{kind:'pp',name:'Vega Ioane'}),
    pB('RG','72',25.3,-1,[[25.4,-2,.65],[25.4,-3.2,1.4],[24.9,-5,2.25],[24.5,-5,3.75],[25.9,-1,5.2],[26.5,2,5.95]],{kind:'pp',name:'Andrew Vorhees'}),
    pB('RT','70',27,-1.3,[[27.2,-2.4,.65],[27.2,-3.6,1.4],[26.2,-4.5,2.25],[29,-5,3.75],[31.7,-1.5,5.2],[32.6,1,5.95]],{kind:'pp',name:'Roger Rosengarten'}),
    pB('QB','8',23.5,-5,[[22.7,-6.9,.8],[22.2,-10.6,1.65],[23.9,-10.9,2.3],[25.8,-10.7,2.8],[28,-9.25,3.4],[28.7,-7,4.2],[30,-3.2,5.05],[31,1.5,5.95]],{kind:'none',name:'Lamar Jackson'}),
    pB('RB','43',21.2,-5.2,[[20,-4.7,.85],[17,-3.6,1.75],[14,-2,2.4],[8,-.3,3.35],[4.3,1,4],[2.2,4.7,5],[2,6.6,5.95]],{kind:'route',name:'Justice Hill'}),
    pB('X','81',11,-1.3,[[10.8,.8,.85],[12.1,7.6,1.8],[12.7,12.4,2.4],[10.9,15.2,2.85],[8,18.3,3.4],[4,19.65,4.2],[1.5,20.25,5],[1.25,21,5.95]],{kind:'route',name:'Devontez Walker'}),
    pB('Y','89',31.4,-1.45,[[31,1.3,.8],[31.7,6,1.75],[28.8,9.3,2.4],[25.3,10,2.8],[21.3,11,3.4],[16.7,11,4.25],[13.5,11,5],[13,12,5.95]],{kind:'route',name:'Mark Andrews'}),
    pB('ZF','4',37,-1.75,[[36.4,1.15,.85],[36.7,7.9,1.8],[37.2,13,2.4],[36.8,16.3,2.8],[36.5,20.5,3.4],[34,23.2,3.85],[31.9,24.9,4.25],[29.1,26,4.7],[27.9,26.45,5.05],[27.65,26.45,5.35],[27.6,26.45,5.95]],{kind:'route',name:'Zay Flowers'}),
    pB('Z','7',45.5,-1.2,[[45,1,.8],[45.7,8,1.8],[45,12.8,2.4],[43.4,15,2.8],[42.4,16,3.2],[41.5,17,3.5],[38.6,18.6,4.25],[34.6,20,5],[31.7,23,5.95]],{kind:'route',name:'Rashod Bateman'}),
    pOD('NB','27',38,3.9,[[38,5.1,.85],[38.5,10.4,1.8],[39,14.5,2.4],[39,17,2.8],[40,21.4,3.4],[36,25.8,4.25],[31.8,27.1,4.9],[30.6,27.3,5.05],[29.3,27.1,5.35],[29,26.9,5.95]],{name:'Reddy Steward'}),
    pOD('RC','21',46.6,9.6,[[47.6,13.5,1.8],[47,16.4,2.4],[43.8,18.7,3.4],[39.6,20.5,4.25],[35.5,22,5],[33,24,5.95]]),
    pOD('LC','CB',11,7.6,[[11.8,13.8,1.8],[10.9,17.7,2.4],[11.7,21,3.4],[7.7,22,4.25],[3.8,25,5],[1.8,27,5.95]]),
    pOD('SS','13',32,3,[[32.4,5.1,1],[32.5,8,1.8],[30,10,2.4],[27,13,3.4],[26.9,14.4,4.2],[26,18.2,5],[26.5,23.7,5.95]]),
    pOD('M','14',22,13.4,[[23,14,2.35],[19,13,3.4],[16.9,11.9,4.2],[12,12,5],[11.4,12.6,5.95]]),
    pOD('FS','11',33.7,16,[[29,21.7,1.8],[29.5,26,2.4],[29,31.2,3.4],[29,34,4.15],[25.9,32.7,5.05],[26.9,27.9,5.95]]),
    pOD('W','55',23.55,3.5,[[21.9,2,1],[18.8,1.2,1.8],[15.4,1.6,2.4],[9.5,2.7,3.4],[5,4.5,4.2],[6,7,5],[8,8,5.95]]),
    pOD('E','6',17.8,1,[[19,-3,1],[21,-4,2.5],[23,-6,3.5],[24,-1.5,5],[24.5,4,5.95]],{kind:'rush'}),
    pOD('T','92',21.6,.8,[[22,-1,1],[20,-4,2.3],[22,-6,3.4],[23,-4,5],[24,-1,5.95]],{kind:'rush'}),
    pOD('T2','7',27,.9,[[26,-1,1],[26,-3.3,2.3],[30,-5,3.4],[32,-2,5.05],[33.5,2.1,5.95]],{kind:'rush'}),
    pOD('E2','40',29.4,1.35,[[29,-.75,.8],[28,-4,1.7],[25,-7,2.6],[27,-8.5,3.4],[28,-9,3.85],[30,-5,5],[31,0,5.95]],{kind:'rush'})
  ],
  ball:[{t:3.4,pass:'ZF',at:5.05}],
  rings:[[-1.25,5.95,'ZF']],
  beats:[
    [-1.25,'One timeout left. Zay Flowers (4) lines up between Mark Andrews (89) and Rashod Bateman (7).'],
    [0,'Justice Hill (43) releases to the left. Flowers pushes upfield.'],
    [2.4,'Jackson slides right. Andrews crosses underneath and Flowers clears midfield.'],
    [3.4,'Jackson releases as Flowers starts to bend inside, behind 13 and in front of 11.'],
    [5.05,'Flowers catches the ball at the Dallas 38. Reddy Steward (27) closes from his right.'],
    [5.95,'Jackson calls timeout with one second left.']
  ],
  recon:'Week 3 in Rio · Q4 0:07. The <a href="https://www.nflgsis.com/2026/REG/03/60222/Gamebook.pdf#page=16">gamebook</a> gives the spot, tackle and timeout. The sideline view shows the route. The end-zone view shows the space between defenders. The timeout marks the end of the sequence. Its exact timing on the film is approximate.'
};

/* Titans at Ravens, play 93. The offense attacks screen left in the recording.
   On this board the near sideline is x=0, including on the return. */
const sc_pick = {
  title:'The outlet under pressure', tag:'Tennessee at Baltimore',
  los:57, first:67, view:{y0:-23,y1:27}, t:[-1.6,9.3], rest:-1.6, end:9.3,
  spacing:1.8, trailSeconds:1.1, pathUntil:4.85,
  alt:'Green beats the left tackle. Ward’s pass glances off Pollard to Simpson, who returns it down the left side to the Tennessee 37.',
  moments:[[3.65,'Find the outlet'],[4.3,'Tip'],[4.85,'Interception'],[7.25,'Midfield'],[9.25,'TEN 37']],
  players:[
    pO('LT','LT',20,-1,[[18.8,-2,1],[19,-4,2],[20,-5.7,3.3],[21,-5,4.7],[19,-3,6],[15,-7,7.5],[10,-14,9.3]],{kind:'pp'}),
    pO('LG','LG',21.8,-.9,[[21,-1.7,1],[21,-3.4,2],[22,-4.6,3.5],[22,-3.2,5],[19,-1,6],[15,-4,7.5],[11,-11,9.3]],{kind:'pp'}),
    pO('C','51',23.6,-.6,[[23,-1.3,1],[23,-2.6,2],[23.6,-4.5,3.6],[23,-3.7,4.8],[19,-3.7,5.7],[14.5,-6,6.5],[10,-10.3,7.3],[6,-14,8],[3.5,-18.3,8.85],[3.3,-20.4,9.3]],{kind:'pp',name:'Austin Schlottmann'}),
    pO('RG','RG',25.4,-.9,[[25,-1.9,1],[25,-3.5,2],[25.5,-5.3,3.6],[25,-4,5],[21,-5,6.2],[15,-10,7.6],[12,-18,9.3]],{kind:'pp'}),
    pO('RT','RT',27.2,-1,[[27.5,-1.8,1],[27.5,-3.7,2],[27,-5.2,3.6],[27,-4,5],[24,-6,6.3],[19,-12,7.6],[16,-19,9.3]],{kind:'pp'}),
    pO('Y','Y',29,-.9,[[30,-1,1],[30,-2,2],[30,-2.4,3.5],[29,-1.7,5],[26,-4,6.4],[24,-9,7.8],[22,-15,9.3]],{kind:'block'}),
    pO('U','82',19.2,-2.8,[[28,-2,.6],[29,-1,1.3],[29,-.5,2.4],[31,-1,3.7],[32,0,4.9],[29,-2,6],[25,-7,7.5],[21,-13,9.3]],{kind:'block',pre:{t0:-1.6,pts:[[21,-2.5,-.9],[26,-2.6,0]]}}),
    pO('QB','1',23.6,-2,[[23.7,-3.8,.65],[23,-5,1.15],[22.5,-6.8,1.9],[22.5,-8,2.6],[23,-7.3,3.35],[23,-6.6,3.85],[23,-7.4,4.65],[23,-7.7,5.8],[21,-8,7.3],[19,-12,9.3]],{kind:'none',name:'Cam Ward'}),
    pO('RB','20',23.7,-7.4,[[23,-6,.65],[23.5,-4.7,1.1],[24,-2.9,1.8],[25,-1.2,2.5],[26,.2,3.1],[26.5,1.4,3.65],[26,2.4,4.3],[24.6,3,4.85],[22,3.4,5.6],[20,3.3,6.3],[20,3,7.4],[19,2,9.3]],{kind:'route',name:'Tony Pollard'}),
    pO('X','X',11,-1,[[11,.7,1],[11.3,5.6,2],[11.5,12,3],[14,16,4],[17,16,5],[18,11,6],[15,5,7],[12,-1,8],[10,-8,9.3]],{kind:'route'}),
    pO('Z','Z',38,-1.6,[[39,1.5,1],[40,7,2],[39,13,3],[36,15,4],[34,14,5],[33,10,6],[33,4,7],[32,-2,8],[30,-9,9.3]],{kind:'route'}),
    pBD('MG','15',17.2,.9,[[16.8,-2,1],[17.6,-5.4,1.85],[19,-7.6,2.6],[20.7,-7.5,3.3],[21.5,-7,3.85],[22,-8.6,4.5],[22,-8.7,5.6],[21,-10,7],[17,-16,9.3]],{kind:'rush',name:'Mike Green'}),
    pBD('T1','T',21,.8,[[21,-.3,1],[21,-1.6,2],[21.4,-3,3.7],[20,-1.6,5],[18,1.4,6],[14,0,7],[13,-5,8],[12,-11,9.3]],{kind:'rush'}),
    pBD('NT','N',23.6,.9,[[23,.3,1],[23,-1,2],[24,-2.8,3.7],[24,-1.5,5],[22,0,6],[19,-3,7],[16,-7,8],[14,-12,9.3]],{kind:'rush'}),
    pBD('T2','T',26.3,.8,[[26,-.1,1],[26,-2,2],[26.6,-3.4,3.7],[26,-2,5],[24,-1,6],[21,-4,7],[18,-9,8],[15,-15,9.3]],{kind:'rush'}),
    pBD('E','E',29.5,.9,[[30,.7,1],[31,1,2],[31.5,2.6,3.1],[31,3,4],[29,3.4,5],[26,2,6],[23,-2,7],[20,-7,8],[18,-14,9.3]]),
    pBD('TS','32',24.5,4.5,[[24.8,4,1],[25,4.8,2],[24.8,7,3],[25,7.2,3.65],[24.1,5.6,4.3],[23.1,3.45,4.85],[20.7,2.8,5.3],[17.4,1,5.85],[14.4,-2.1,6.45],[11.3,-5.7,7],[8.2,-10,7.65],[5.3,-14,8.25],[3,-17,8.8],[1.3,-20.55,9.3]],{name:'Trenton Simpson',pathUntil:9.3}),
    pBD('W','W',27,4.5,[[28,3.4,1],[29,5.8,2],[31,9,3],[33,12,4],[32,11,5],[29,7,6],[25,4,7],[22,0,8],[18,-5,9.3]]),
    pBD('SS','24',19,11,[[20,7.6,1],[20.4,5,2],[19,7,3],[16,8,4],[16,8,5],[15,4.3,6],[12,-1.7,7],[8,-9,8],[5,-18.5,9.3]],{name:'Malaki Starks'}),
    pBD('FS','S',30,13,[[30,16,1],[29,20,2],[27,23,3],[26,24,4],[24,22,5],[22,17,6],[20,12,7],[17,7,8],[15,0,9.3]]),
    pBD('LC','CB',11,2,[[10.3,2.5,1],[10,6,2],[10,12,3],[12.5,15,4],[15,14,5],[16,9,6],[13,3,7],[10,-3,8],[7,-12,9.3]]),
    pBD('RC','CB',39,2.4,[[41,3,1],[42,8,2],[41,13,3],[38,15,4],[36,14,5],[35,9,6],[35,3,7],[34,-3,8],[32,-10,9.3]])
  ],
  ball:[{t:3.85,pass:'TS',at:4.85,tip:{id:'RB',t:4.3}}],
  rings:[[0,3.85,'MG'],[3.85,4.3,'RB'],[4.3,6,'TS'],[7.25,9.3,'C']],
  beats:[
    [-1.6,'Watch 82 cross behind the line. Tony Pollard (20) is deep behind Cam Ward (1).'],
    [0,'Ward turns toward Pollard. Mike Green (15) takes the outside shoulder of the left tackle.'],
    [1.8,'Pollard slips into the middle. Trenton Simpson (32) gains depth behind him.'],
    [3.65,'Green is closing on Ward. Simpson starts forward as Ward looks for Pollard.'],
    [4.3,'The throw glances off Pollard’s hands.'],
    [4.85,'Simpson intercepts at the Baltimore 39 and turns toward the left sideline.'],
    [7.25,'Simpson crosses midfield. Tennessee’s center (51) is chasing from inside.'],
    [9.25,'Austin Schlottmann forces Simpson out at the Tennessee 37 after a 24-yard return.']
  ],
  recon:'Film reconstruction · Tennessee at Baltimore, Q1 14:18. <a href="https://www.filmstudybaltimore.com/defensive-notes-week-4-2026/">Filmstudy Baltimore</a> identifies Green’s pressure and Pollard’s deflection. The tip, contact and paths away from the ball are estimates.'
};

/* Titans at Ravens, play 2079. The right sideline is now the near side. */
const sc_strip = {
  title:'The pursuit after the catch', tag:'Tennessee at Baltimore', gun:true,
  los:30, first:40, view:{y0:-14,y1:46}, t:[-1,9.3], rest:-1, end:9.3,
  spacing:1.85, trailSeconds:1.2, pathUntil:5.75,
  alt:'Tate crosses to the right and catches near the Baltimore 47. Hamilton catches him from behind, forces a fumble and Starks recovers at the 35.',
  moments:[[5.95,'Find the pursuit'],[5.75,'Catch'],[8.2,'Fumble'],[8.8,'Recovery']],
  players:[
    pO('LT','LT',25.5,-1,[[24,-3,1],[24,-5.7,2],[25,-7,3.4],[24,-5,4.7],[23,-3,6],[24,-2,7.5],[26,1,9.3]],{kind:'pp'}),
    pO('LG','LG',27.3,-1,[[27,-2.8,1],[26.5,-4,2],[27,-5.7,3.4],[27,-5.2,4.7],[27,-3,6],[28,-1,7.5],[29,2,9.3]],{kind:'pp'}),
    pO('C','C',29,-.6,[[29,-2,1],[28.8,-3.6,2],[29,-5.5,3.4],[29,-4.5,4.7],[29,-2,6],[30,.5,7.5],[32,4,9.3]],{kind:'pp'}),
    pO('RG','RG',30.8,-1,[[31,-2.9,1],[30.6,-4.4,2],[31,-6,3.4],[31,-4,4.7],[31.5,-2,6],[32,1,7.5],[34,4,9.3]],{kind:'pp'}),
    pO('RT','RT',32.6,-1,[[34,-3,1],[33.5,-5.5,2],[33,-6,3.4],[34,-4,4.7],[34,-1,6],[35,2,7.5],[37,5,9.3]],{kind:'pp'}),
    pO('QB','1',29,-4.8,[[29,-5.4,.6],[29.5,-7.7,1.4],[30,-9,2],[32,-10,2.7],[35,-10.3,3.4],[36,-9.6,3.75],[38,-8,4.6],[40,-6,6],[40,-3,7.5],[41,0,9.3]],{kind:'none',name:'Cam Ward'}),
    pO('TATE','14',22,-.7,[[21.2,2,.8],[20.7,6,1.5],[22.5,10,2.1],[25,14,2.8],[29,17.4,3.5],[34,19,4.2],[39,20,4.9],[43,21.1,5.4],[45.5,22.45,5.75],[46.8,23,5.95],[48.5,24.5,6.45],[49.6,27.1,7],[50.3,30,7.6],[50.4,32.45,8.2],[50,33.5,8.8],[50,33.5,9.3]],{kind:'route',name:'Carnell Tate · Tennessee',pathUntil:8.2}),
    pO('X','X',19.8,-1.7,[[20,-.5,.9],[24,1.4,1.7],[29,2.5,2.4],[35,3.4,3.4],[40,4,4.3],[43,4,5.5],[43,6,7],[44,11,8.2],[45,16,9.3]],{kind:'route'}),
    pO('Z','5',40,-1.6,[[40,2.5,1],[41,9,2],[42,16,3],[46,22,4],[49,29,5],[50,34,6],[48,37,7],[46,38.5,8],[45,38,9.3]],{kind:'route'}),
    pO('H','H',26,-4,[[23,-1,1],[21,1,1.7],[17,1.5,2.5],[13,1,3.4],[10,2,4.5],[9,5,5.7],[11,8,7],[15,11,8],[18,14,9.3]],{kind:'route'}),
    pO('RB','RB',32,-5,[[30,-3,1],[26,-2,1.9],[21,-2,2.7],[15,-2,3.6],[10,0,4.7],[8,1,5.8],[8,3,7],[9,5,8],[10,8,9.3]],{kind:'route'}),
    pBD('E','E',23,.8,[[23,-2.6,1],[22,-6,2],[23.5,-8,3.4],[23,-7,4.7],[23,-5,6],[24,-4,7.5],[25,-2,9.3]],{kind:'rush'}),
    pBD('T','T',27,.7,[[27,-1,1],[28,-2.3,2],[28,-4,3.4],[29,-2.4,4.7],[31,0,6],[34,3,7.5],[38,6,9.3]],{kind:'rush'}),
    pBD('N','N',31,.8,[[31,-1.2,1],[31,-2.5,2],[32,-4,3.4],[33,-2,4.7],[35,1,6],[38,4,7.5],[41,9,9.3]],{kind:'rush'}),
    pBD('DE','95',34.8,1,[[35,-1.8,1],[35,-5,2],[36,-7.3,3.4],[37,-6,4.7],[39,-4,6],[42,-2,7.5],[45,2,9.3]],{kind:'rush'}),
    pBD('LC','CB',17,8,[[16,9,1],[15,10,2],[14,9,3],[12,8,4],[10,8,5],[9,10,6],[10,12,7],[13,13,8],[16,16,9.3]]),
    pBD('W','W',23,4,[[22,5,1],[22,7.5,2],[22,9,3],[23,10,4],[26,12,5],[29,15,6],[32,19,7],[35,22,8],[38,26,9.3]]),
    pBD('M','M',28,5,[[27,8,1],[25,12,2],[23,16,3],[22,20,4],[22,24,5],[23,27,6],[26,31,7],[30,35,8],[34,38,9.3]]),
    pBD('KH','14',33.7,4,[[33,7,1],[33,10.5,2],[33,13,3],[34,14,3.8],[37,15,4.6],[41,16.3,5.3],[44,19,5.95],[46,22,6.5],[47.6,25.3,7],[48.6,28.8,7.6],[49.5,31.4,8.2],[51,32,8.8],[51,32,9.3]],{name:'Kyle Hamilton · Baltimore',pathUntil:8.2}),
    pBD('JH','S',23.5,15,[[25,17,1],[28,20,2],[30,22,3],[34,22,4],[39,21,4.8],[43.5,20.2,5.4],[46,20,5.75],[47,20,6],[47,21,6.5],[47,23,7],[47,27,8],[48,32,9.3]],{name:'Jaylinn Hawkins'}),
    pBD('RC','2',40,1.4,[[41,2,1],[42,4,2],[42,6,3],[43,7,4],[45,11,5],[46,15,6],[48,19,7],[50,23,8],[51,28,9.3]]),
    pBD('MS','24',36.5,10.5,[[37,13,1],[38,17,2],[40,22,3],[44,26,4],[48,31,5],[50,35,6],[50,37.5,7],[49,36.4,7.7],[48,35.6,8.2],[48.6,34.45,8.8],[48.6,34.45,9.3]],{name:'Malaki Starks',pathUntil:8.8})
  ],
  ball:[{t:3.75,pass:'TATE',at:5.75},{t:8.2,loose:'MS',from:'TATE',at:8.8,hold:''},{t:8.8,hold:'MS'}],
  rings:[[0,3.75,'TATE'],[4,5.75,'JH'],[5.95,8.2,'KH'],[8.2,9.3,'MS']],
  beats:[
    [-1,'Tennessee has two receivers close together on the left. Watch the white 14 cross the formation.'],
    [0,'Carnell Tate releases upfield and bends toward the right sideline.'],
    [3.75,'Ward lets go. Jaylinn Hawkins (S) breaks toward the passing lane.'],
    [5.75,'The pass gets past Hawkins. Tate catches near the Baltimore 47.'],
    [5.95,'Kyle Hamilton (purple 14) is behind Tate. Malaki Starks (24) is deeper along the boundary.'],
    [8.2,'After a 33-yard gain, Hamilton punches the ball free at the Baltimore 37.'],
    [8.8,'Starks recovers at the Baltimore 35. Baltimore takes possession.']
  ],
  recon:'Film reconstruction · Tennessee at Baltimore, Q2 0:46. <a href="https://www.filmstudybaltimore.com/defensive-notes-week-4-2026/">Filmstudy Baltimore</a> identifies Hawkins, Hamilton and Starks. The play record supplies the catch depth and turnover spots. The loose ball’s path is approximate.'
};

/* ---------- Ravens defense: big nickel run fit ---------- */
const sc_fit = {
  generic: true,
  title: 'Big nickel against the run: every gap has an owner',
  src: 'Concept illustration · Week 1: 28 big-nickel snaps, 17 runs for 92 yards',
  tag: 'Run fits',
  los: 50, view: { y0: -9, y1: 14 }, t: [-0.8, 2.4], rest: -0.8, end: 2.05,
  players: [
    ...OL5('O', [[[T(-2.4), 0.6]], [[T(0), 1.4]], [[T(2.1), 1.4]], [[T(4.3), 1.4]], [[T(6.9), 0.5], [T(7.7), 0.9, 2.0]]], { v: 3.6 }),
    pO('QB', 'QB', MID, -2.9, [[T(2.8), -3.4, 0.55], [T(2.4), -5]], { kind: 'none' }),
    pO('RB', 'RB', MID, -7, [[T(2.6), -4.6], [T(5.8), -2.3, 0.95], [T(7.4), -0.4, 1.3], [T(6.6), 1.2, 1.6], [T(5.4), 2.6, 1.95]], { kind: 'run', v: 8 }),
    pO('Y', 'Y', T(6.6), -1.1, [[T(8.6), 0.8]], { kind: 'block', v: 3.6 }),
    pO('U', 'U', T(8.8), -2.2, [[T(10.6), 0.2]], { kind: 'block', v: 4 }),
    pO('X', 'X', 9, -0.9, [[10, 5]], { kind: 'block', v: 6 }),
    pO('Z', 'Z', 45, -1.6, [[44.6, 4.6]], { kind: 'block', v: 6 }),
    pBD('TH', 'TH', T(-5.5), 1, [[T(-3), -0.4]], { kind: 'rush', v: 3, name: 'Trey Hendrickson' }),
    pBD('TJ', 'TJ', T(-1.1), 0.9, [[T(0.4), 0.8]], { kind: 'rush', v: 3, name: 'Travis Jones' }),
    pBD('BW', 'BW', T(3.3), 0.9, [[T(4.2), 1.6]], { kind: 'rush', v: 3, name: 'Broderick Washington' }),
    pBD('TR', 'TR', T(7.8), 1, [[T(8.4), 0.4], [T(7.8), 0.6]], { kind: 'rush', v: 3, name: 'Tavius Robinson' }),
    pBD('RS', 'RS', T(1.8), 4.8, [[T(5.6), 2.8], [T(6.4), 2.0, 1.4]], { v: 6, d: 0.15, name: 'Roquan Smith' }),
    pBD('TB', 'TB', T(-2.4), 4.8, [[T(1.6), 3.4], [T(4.8), 3.0, 1.85]], { v: 5.5, d: 0.2, name: 'Teddye Buchanan' }),
    pBD('KH', 'KH', T(12.4), 4.4, [[T(11.4), 2.2], [T(9.6), 0.8, 1.25]], { v: 6, name: 'Kyle Hamilton (force)' }),
    pBD('JH', 'JH', T(4.5), 8.5, [[T(7.4), 4.6], [T(6.4), 2.9, 1.8]], { v: 6.5, d: 0.25, name: 'Jaylinn Hawkins (alley)' }),
    pBD('MS', 'MS', T(-5), 12.5, [[T(-1), 10]], { v: 5, name: 'Malaki Starks' }),
    pBD('NW', 'NW', 9.6, 6.5, [[10.6, 6.6]], { v: 3, name: 'Nate Wiggins' }),
    pBD('MH', 'MH', 44.4, 6.5, [[44, 6.4]], { v: 3, name: 'Marlon Humphrey' }),
  ],
  ball: [{ t: 0.6, pass: 'RB', at: 0.66 }],
  extra: (g, X, Y) => {
    const gaps = [['D', T(-7.7)], ['C', T(-5.5)], ['B', T(-3.3)], ['A', T(-1.1)], ['A', T(1.1)], ['B', T(3.3)], ['C', T(5.5)], ['D', T(7.7)], ['D+', T(10)]];
    gaps.forEach(([l, x]) => { const t = sv('text', { x: X(x), y: Y(-3.4), class: 'gap-lbl', 'text-anchor': 'middle' }, g); t.textContent = l; });
  },
  rings: [[0.3, 1.4, 'KH'], [0.9, 1.8, 'RS'], [1.2, 2.0, 'JH']],
  beats: [
    [-0.8, 'Pre-snap. The offense brings two tight ends (12 personnel) and hopes to run at the Ravens\' lighter <span class="g" data-g="big-nickel">big nickel</span>: five defensive backs, three of them safeties who tackle like linebackers. Count the <span class="g" data-g="box">box</span>: six defenders, with a third safety as a seventh at eight yards.'],
    [0, 'Snap. Outside zone to the right. Each defender owns a gap: this is the <span class="g" data-g="fit">run fit</span>. Gap letters are drawn behind the line.'],
    [0.6, 'The overhang safety is the <span class="g" data-g="force">force</span> player. He attacks from the outside in and must never let the ball carrier get outside him.'],
    [1.1, 'The Mike linebacker fast-flows to the gap outside the tight end; the third safety triggers from depth into the alley; the Will linebacker holds the cutback.'],
    [1.95, 'The runner cuts back into the Will linebacker and the third safety. Every gap was filled: gain of three.']
  ],
  recon: 'Concept illustration of big-nickel run fits. The package counts come from Filmstudy Baltimore\'s Week 1 notes.'
};

/* Week 5, 2026_05_BAL_ATL, play 1444. Sideline snap ~7.7 s, end zone ~28.7 s.
   Start after Robinson's shift. The far sideline is Atlanta's right. */
const sc_rush3 = {
  title:'London crosses the field', tag:'Three-man rush', gun:true, los:29, first:32,
  alt:'Three Ravens rush. Drake London crosses from the left with Nate Wiggins in pursuit. London catches the pass near midfield and steps out at the Baltimore 46.',
  view:{x0:3,x1:FW+2,y0:-13,y1:30}, t:[-.8,5.9], rest:-.8, end:5.9, spacing:1.75, trailSeconds:1.4,
  extraBelow(g,X,Y) {
    sv('rect',{x:X(FW),y:0,width:X(this.view.x1-FW),height:Y(this.view.y0),fill:'var(--paper)'},g);
    sv('line',{x1:X(FW),x2:X(FW),y1:0,y2:Y(this.view.y0),stroke:'var(--ink)','stroke-width':3,opacity:.78},g);
  },
  moments:[[3,'Find the space'],[4.95,'Catch near midfield'],[5.9,'Right sideline']],
  players:[
    pO('LT','70',26.5,-1.4,[[25.9,-2,.6],[25,-3.6,1.3],[24.4,-5.7,1.9],[24.3,-8.6,2.4],[24,-9.6,2.9],[24.6,-9.8,3.55],[25,-9,4.35],[25.7,-8.6,5.9]],{kind:'pp'}),
    pO('LG','65',28.1,-1.1,[[27.5,-2.1,.7],[27.1,-3.7,1.3],[28,-4.6,1.9],[29.8,-5.1,2.55],[30,-5.3,3.2],[31,-4.5,4.2],[31.4,-3.5,5.9]],{kind:'pp'}),
    pO('C','64',29.75,-.7,[[30.5,-1.3,.6],[31.6,-2.2,1.3],[32.5,-3.2,2],[33.5,-3.6,2.5],[33,-3.7,3.3],[32,-2.2,4.1],[31.9,-1.6,5.9]],{kind:'pp'}),
    pO('RG','63',31.4,-1.1,[[32,-2,.6],[33.3,-3.3,1.3],[32.4,-4.6,2.1],[31.5,-4.7,2.8],[30.4,-4.6,3.3],[29,-3.5,4.2],[28,-1.2,5.9]],{kind:'pp'}),
    pO('RT','71',33,-1.45,[[33.9,-2,.6],[34.6,-3.9,1.3],[35.2,-5.4,2],[35.5,-6.2,2.7],[34.5,-6.4,3.4],[34.2,-5.6,4.2],[34,-3.8,5.9]],{kind:'pp'}),
    pO('QB','9',30,-5.3,[[30,-5.5,.32],[30.2,-6.1,.7],[30.3,-8,1.3],[30.2,-9.6,1.9],[30,-9.7,2.4],[30,-9.3,2.85],[30,-8.5,3.1],[30.4,-8.1,3.55],[30.8,-8.6,4.6],[31,-9.5,5.9]],{kind:'none',name:'Michael Penix Jr.'}),
    pO('RB','7',25.7,-2.6,[[25,-2.2,.65],[23.6,-1.2,1.3],[20.1,-.5,1.9],[14.8,.1,2.6],[10,.4,3.25],[8.2,.8,3.7],[7.6,1,4.1],[7.9,1.8,5.1],[8.7,2.6,5.9]],{name:'Bijan Robinson'}),
    pO('DL','5',22.4,-2.2,[[22.5,-1.8,.3],[23,-.6,.7],[24.8,2.3,1.3],[26.8,5.7,1.9],[29.4,7.8,2.3],[31.7,9.4,2.6],[35.4,11.6,3.1],[39.2,13.8,3.6],[43,15.9,4.1],[46.8,18.1,4.6],[49.1,20.45,4.95],[50.1,21.3,5.2],[51.3,22.9,5.55],[52.55,24.45,5.9]],{name:'Drake London',keepTrail:true}),
    pO('X','14',19.4,-1.1,[[19.6,.4,.7],[19.4,3.5,1.3],[21.4,6.6,1.9],[22.8,10.3,2.6],[24.6,14,3.2],[29,19.1,4.1],[35,22.9,5],[40.2,26.8,5.9]]),
    pO('Z','4',17.6,-2.8,[[17.8,-1.6,.7],[15.4,.8,1.3],[12.3,2.8,1.9],[9.4,7.5,2.6],[9.2,11.8,3.2],[11.3,14.4,3.7],[13.8,16.3,4.1],[18.6,18.5,5],[23.8,19.5,5.9]]),
    pO('Y','8',35,-1,[[35.6,-.6,.7],[35.8,-.8,1.3],[35,.1,1.9],[31.5,2.5,2.6],[27.6,3.2,3.2],[22.6,3.8,4.1],[20.8,3.5,5],[22.1,3.7,5.9]],{name:'Kyle Pitts'}),
    pBD('MG','15',26.7,1,[[26.3,-.6,.6],[25,-3.1,1.3],[23.4,-6.5,1.9],[23.6,-9.5,2.45],[24.5,-10.6,2.9],[25,-11,3.5],[25.3,-10.5,4.1],[24,-8.3,5],[24.6,-6.5,5.9]],{kind:'rush',name:'Mike Green'}),
    pBD('CC','93',29.75,1,[[30.4,-.4,.6],[32.6,-1.8,1.3],[33,-2.6,1.85],[32.1,-3.1,2.4],[30.9,-3.5,3.2],[27,-2.1,4.1],[27,.6,5],[28.5,3.5,5.9]],{kind:'rush',name:'Calais Campbell'}),
    pBD('TR','95',32.7,1,[[32.7,-.6,.65],[34.7,-2.8,1.3],[35.5,-4.3,1.9],[35.6,-5.2,2.5],[35.5,-5.5,3.2],[34.7,-4.3,4.1],[35.6,-1,5],[37.8,3.4,5.9]],{kind:'rush',name:'Tavius Robinson'}),
    pBD('NW','2',21.6,1,[[21.6,.9,.65],[23.3,2.1,1.3],[25.5,5.1,1.9],[28,7.1,2.3],[30,8.5,2.6],[34.1,10.8,3.1],[38.3,12.9,3.6],[42.2,15,4.1],[46.4,17.1,4.6],[49.4,18.7,4.95],[51,19.6,5.2],[52,20.8,5.55],[52.6,21.9,5.9]],{name:'Nate Wiggins'}),
    pBD('RS','0',24.3,1.1,[[24.6,.7,.7],[24,.2,1.3],[21.5,0,1.9],[16.8,.3,2.6],[11.3,.6,3.2],[7.2,2.6,4.1],[6.5,4.7,5],[8.2,7.5,5.9]],{name:'Roquan Smith'}),
    pBD('TS','32',22.6,4,[[22.2,4,.7],[20.9,4.1,1.3],[18.4,3.3,1.9],[14.9,3.3,2.6],[15.2,3,3.2],[19.8,3.3,4.1],[22.2,5.6,5],[25.4,9.4,5.9]],{name:'Trenton Simpson'}),
    pBD('CR','29',18.2,4.4,[[18,4.6,.7],[18.2,5.4,1.3],[19.5,5.9,1.9],[23.4,8.6,2.6],[24.8,12.2,3.2],[29,17.7,4.1],[35.3,21.8,5],[41.2,25.6,5.9]]),
    pBD('MH','44',17.2,1.1,[[16.8,1,.7],[15.6,1.7,1.3],[13.2,3.4,1.9],[10.8,7.4,2.6],[8.5,11.3,3.2],[11.7,16.7,4.1],[17.4,20.6,5],[21.4,25.1,5.9]]),
    pBD('JH','21',36.2,5.6,[[35.9,5.6,1.3],[35.8,5.8,1.9],[33.4,5.8,2.55],[28,5.1,3.2],[21,5.4,4.1],[16.4,8,5],[14.8,12.1,5.9]]),
    pBD('KH','14',35.9,1,[[35.9,.8,.6],[35.1,1.4,1.3],[34.7,3.1,1.9],[35.5,5.5,2.6],[37.8,7.5,3.1],[40.3,9,3.6],[43,10.9,4.1],[47.6,15.7,5],[50,19.2,5.45],[51.9,22.5,5.9]],{name:'Kyle Hamilton'}),
    pBD('MS','24',26,13,[[26.6,14.6,1.3],[27.5,16.5,1.9],[30.2,18.8,2.6],[32.2,21.4,3.1],[37.2,24.6,4.1],[44.2,25.7,5],[48,25.3,5.45],[51.8,25.3,5.9]],{name:'Malaki Starks'})
  ],
  ball:[{t:3.1,pass:'DL',at:4.95}],
  rings:[[0,1.5,'MG'],[0,1.5,'CC'],[0,1.5,'TR'],[1.5,4.95,'DL'],[4.95,5.9,'MS']],
  beats:[
    [-.8,'Atlanta has an empty backfield. Drake London (5) starts just outside Bijan Robinson (7).'],
    [0,'Mike Green (15), Calais Campbell (93) and Tavius Robinson (95) rush. Five Falcons stay in to block.'],
    [1.9,'London angles across the field with Nate Wiggins (2) a step behind.'],
    [3.1,'Penix leads London toward the right sideline, beyond Kyle Hamilton (14).'],
    [4.95,'London brings the ball in near midfield. Wiggins reaches up but the pass gets through.'],
    [5.9,'Malaki Starks (24) closes as London steps out at the Baltimore 46.']
  ],
  recon:'Film reconstruction · Baltimore at Atlanta, Week 5, Q2 6:30. The sideline view gives the crossing route and the end-zone view shows the three rushers. The replay starts after Bijan Robinson (7) moves in from the left. The <a href="https://github.com/nflverse/nflverse-data/releases/tag/pbp">play record</a> credits 21 air yards and four after the catch. Positions in traffic are estimates.'
};

/* Week 7, 2026_07_CIN_BAL, play 2990. Sideline snap ~10.3 s, end zone ~38.3 s.
   Cincinnati moves right on film. The far boundary is the offense's left. */
const sc_higgins = {
  title:'Higgins changes direction', tag:'Four-man rush', gun:true, los:33, first:39,
  alt:'Burrow steps past Simpson and runs left. Higgins turns back across midfield, catches the throw at the Baltimore 39 and escapes Humphrey before Martin and Hamilton bring him down at the 23.',
  view:{y0:-14,y1:48}, preview:{x0:0,x1:FW,y1:32}, followBall:true,
  t:[-1,10.8], rest:-1, end:10.8, spacing:1.75, trailSeconds:1.6,
  moments:[[4.1,'The turn'],[2.7,'Burrow escapes'],[6.85,'Catch · BAL 39'],[8.1,'First tackle slips']],
  players:[
    pO('LT','75',25.7,-1.45,[[25.2,-2.8,.7],[24.6,-4.4,1.3],[25.5,-5.7,2],[26.8,-7,2.7],[26.3,-7.3,3.3],[26,-8.6,4.2],[25.4,-9,5.3],[24,-9.6,6.6],[23.6,-9.3,8.5],[24.6,-9,10.8]],{kind:'pp'}),
    pO('LG','63',27.7,-1.1,[[27,-2.2,.7],[26.9,-4.3,1.4],[26.6,-5.5,2],[27.2,-5.8,2.7],[26.3,-6,3.3],[25.7,-6.8,4.1],[22,-6,5.2],[20,-2,6.4],[19.4,0,7.6],[19.7,2,9],[20,3.5,10.8]],{kind:'pp'}),
    pO('C','64',29.75,-.7,[[29.7,-1.6,.7],[30.4,-3.3,1.5],[30.5,-4,2],[30,-4.6,2.8],[29.6,-4.3,3.5],[30,-2.4,4.2],[29.5,-.4,5.4],[27.6,2.2,6.4],[26,5,7.6],[25,7.1,9.3],[25.3,9.1,10.8]],{kind:'pp'}),
    pO('RG','66',31.8,-1.1,[[31.6,-2.4,.7],[31.7,-3.9,1.4],[32,-4.9,2],[32.5,-6.6,2.75],[32.4,-8.4,3.4],[32.5,-11,4.4],[32.7,-11,5.4],[32.4,-9,7],[32.8,-7.5,9],[33,-6,10.8]],{kind:'pp'}),
    pO('RT','71',33.8,-1.5,[[35.6,-2.6,.7],[36,-5.4,1.3],[35.8,-8,2],[34.5,-10.9,2.7],[34.3,-11.2,3.35],[34.2,-10.4,4.3],[35,-10.3,5.4],[35,-9.2,7],[35.4,-6.3,9],[35.8,-4,10.8]],{kind:'pp'}),
    pO('QB','9',29.75,-5.2,[[29.8,-5.3,.32],[30,-5.9,.7],[30.1,-8.4,1.45],[30.1,-9.7,2],[29.9,-9.6,2.42],[29.2,-8.7,2.7],[28,-7.4,3],[27.6,-6.2,3.35],[26.3,-3.8,4],[25,-2.7,4.4],[22,-2.4,4.85],[20.1,-1.75,5.2],[18.6,-1.1,5.5],[14.9,.6,6.2],[11.3,.5,7.1],[9.4,.2,8],[6,1.6,9.6],[3.5,2.4,10.8]],{kind:'none',name:'Joe Burrow'}),
    pO('RB','30',33.9,-5,[[36,-5,.7],[39.9,-4.3,1.4],[40.1,-1.5,2],[39,1.4,2.7],[37,1.9,3.3],[33,3,4],[32.6,4,4.4],[36,6.9,5.4],[38.4,8.6,6.2],[39.9,9.3,7.1],[40,10.2,8.1],[35.8,15.2,9.6],[34,17,10.8]],{name:'Chase Brown'}),
    pO('Y','89',32.4,-2.8,[[31,-2.6,.6],[30.3,-3.2,1.3],[29,-3.7,2],[29,-4.4,2.8],[30.3,-4.2,3.6],[30.1,-2.5,4.3],[30,-.1,5.4],[28,2.8,6.2],[25.7,5.8,7.1],[23.4,9.6,8.1],[22,14.4,9.5],[21,18,10.8]],{kind:'pp',name:'Drew Sample'}),
    pO('TH','5',13.5,-1.55,[[13.4,-.9,.4],[13.2,.5,.75],[12.3,4.1,1.4],[12.2,8.7,2],[12.8,11.3,2.4],[14.7,12.9,2.7],[19.6,14.7,3.3],[24.5,15.6,3.9],[26.2,16.3,4.1],[27.3,17.1,4.3],[27.9,18.3,4.55],[27.7,20.2,4.95],[26.7,21.8,5.2],[25.4,23.2,5.5],[22.4,25.5,6],[19.4,27.1,6.4],[16.4,27.45,6.85],[15.4,27.5,7.15],[14.2,27.6,7.5],[13.7,27.5,7.8],[14.3,28.2,8.15],[15.2,29.8,8.55],[15.5,32,8.95],[14.8,36.8,9.6],[13.8,40.5,10.1],[13.4,42.9,10.5],[13.7,43.45,10.8]],{name:'Tee Higgins'}),
    pO('H','81',18.5,-.85,[[18.4,1,.7],[17.6,4,1.4],[19.1,7.9,2],[21.5,12,2.7],[26.6,13.7,3.3],[34.6,14.1,4.2],[40.4,14.5,4.95],[42,15,5.4],[42.1,16.9,6.2],[40.6,18.5,7.1],[38.2,20.3,8.1],[33.3,23.2,9.6],[31.4,24.5,10.8]]),
    pO('Z','1',40.8,-1,[[40,.9,.7],[38,4,1.35],[37.2,9.4,2],[37.9,14.8,2.7],[40.4,19.8,3.3],[44,27.1,4.2],[47.6,35.2,5.4],[47.6,37.1,6.2],[47.8,38.2,7.1],[46.3,37.5,8.1],[44.5,37,9.6],[43.5,36.8,10.8]],{name:'Ja’Marr Chase'}),
    pBD('MG','15',37.4,1.1,[[37.4,-2.4,.7],[37.5,-5.8,1.3],[36.3,-9.1,2],[34.7,-12.1,2.65],[34.1,-11.9,3.35],[35,-7.2,4.2],[28,-2.8,5.4],[24,.8,6.2],[22.8,5.2,7.1],[21,10,8.1],[19,16,9.6],[18,21,10.8]],{kind:'rush',name:'Mike Green'}),
    pBD('CC','93',33.8,1.1,[[33.1,-.6,.7],[31,-2,1.4],[30,-2.7,2],[31.4,-3,2.8],[31,-2.7,3.6],[31,-1.3,4.2],[24.5,2.5,5.4],[21.2,6.2,6.2],[20.8,9,7.1],[21.2,13,8.1],[21,19.6,9.6],[19.8,23,10.8]],{kind:'rush',name:'Calais Campbell'}),
    pBD('NM','92',26.5,1,[[25,-1.4,.7],[24.4,-3.5,1.4],[25,-5.2,2],[26,-6.5,2.7],[27,-7,3.3],[25.2,-9.6,4.2],[21.1,-6.9,5.4],[19.3,-2.2,6.2],[15.7,3.8,7.1],[16.8,8,8.2],[17.2,14,9.6],[19.1,18.4,10.8]],{kind:'rush',name:'Nnamdi Madubuike'}),
    pBD('TS','32',30.7,1.9,[[30.7,2.4,.5],[31.4,2.1,.85],[33.5,1,1.35],[34.4,-.5,1.6],[34.2,-3.5,2],[32.7,-6.7,2.45],[31,-8.5,2.7],[29.7,-9.5,2.9],[27.5,-11.5,3.3],[27,-10.6,4.2],[21.6,-7.5,5.4],[20.3,-3.3,6.2],[17.7,1,7.1],[16.4,6.1,8.1],[18,14.8,9.6],[20,19,10.8]],{kind:'rush',name:'Trenton Simpson'}),
    pBD('THD','91',23,1.3,[[22,3,.7],[21.4,7.5,2],[20.4,10.3,2.7],[21.6,12.1,3.3],[21.8,13,4.2],[17.3,12.8,5.4],[16.6,13.6,6.2],[16,13.9,7.1],[14.5,15.8,8.1],[11.5,16.3,9.6],[10,20.8,10.8]],{name:'Trey Hendrickson'}),
    pBD('TB','40',29.2,1,[[29.4,2.5,.7],[33.6,6.3,2],[34.5,7.1,2.7],[33.2,6.9,3.3],[29,5.8,4.2],[23.2,2.8,5.1],[20.6,2,5.4],[16.2,2.2,6.2],[11.3,3.7,7.1],[10.7,7.3,8.1],[9.1,11.5,9.6],[8.4,16,10.8]],{name:'Teddye Buchanan'}),
    pBD('KM','38',20.5,1.6,[[18.8,2.1,.7],[16.2,4.2,1.4],[13.8,5.9,2],[12.8,6.9,2.7],[15.4,7.2,3.3],[16.3,8.2,4.2],[12.5,9.2,5.4],[11.4,13.4,6.2],[10.1,19.3,7.1],[12.3,26.8,8.1],[14,31.2,8.95],[13.6,35.5,9.6],[12.2,42.6,10.8]],{name:'Keyon Martin'}),
    pBD('MH','44',12.6,8.4,[[13,9,.7],[11.7,13.4,2],[12.7,15.3,2.7],[17.4,17.1,3.3],[24.6,17.3,4.2],[26.8,17.8,4.7],[26.6,19,5.4],[23.4,22.7,6.2],[19.4,25.7,6.85],[16.8,27.1,7.2],[15.4,27.5,7.55],[13.3,26.5,7.95],[13,25.5,8.25],[13.6,25.6,8.9],[15.7,30.1,9.6],[16.2,36.7,10.8]],{name:'Marlon Humphrey'}),
    pBD('NW','2',41.7,1.6,[[40.7,2.3,.7],[37.2,8.9,2],[37.6,13.5,2.7],[39.7,17.9,3.3],[44.3,24.8,4.2],[47.9,34.5,5.4],[48,38.7,6.2],[47.6,41.8,7.1],[44,42.1,8.1],[35.1,42,9.6],[26.3,43.6,10.8]],{name:'Nate Wiggins'}),
    pBD('MS','24',20,9.3,[[19.6,10.5,.7],[24.1,17,2],[26,21.6,2.7],[31.2,25.5,3.3],[38.8,29.2,4.2],[43.5,36.2,5.4],[43.1,41,6.2],[40,45.5,7.1],[32.3,44.6,8.1],[22.8,41.4,9.6],[15.8,42.7,10.8]],{name:'Malaki Starks'}),
    pBD('KH','14',39.4,12.7,[[40.5,10.9,.7],[42.8,5.2,2],[39.9,3.7,2.7],[37.2,3.2,3.3],[32.5,4.9,4.2],[30.7,6.7,5.4],[29.1,10.8,6.2],[28,16.2,7.1],[22,22.8,8.1],[19.6,29.8,8.95],[16.2,35.4,9.6],[14.6,41.9,10.8]],{name:'Kyle Hamilton'})
  ],
  ball:[{t:5.2,pass:'TH',at:6.85}],
  rings:[[0,2.75,'TS'],[2.75,5.2,'TH'],[5.2,8.1,'MH'],[8.1,10.8,'KM'],[8.1,10.8,'KH']],
  beats:[
    [-1,'Tee Higgins (5) starts wide left. Marlon Humphrey (44) is eight yards off him.'],
    [0,'Trey Hendrickson (91) drops. Trenton Simpson (32) hesitates, then comes through on Burrow’s right.'],
    [2.7,'Simpson dives. Burrow steps past him and escapes left.'],
    [4.1,'Higgins is crossing the midfield logo. He turns upfield and bends back toward Burrow’s side.'],
    [5.2,'Burrow throws on the run with Teddye Buchanan (40) closing.'],
    [6.85,'Higgins catches the ball at the Baltimore 39. Humphrey arrives from inside.'],
    [8.1,'Higgins slips through the tackle and turns upfield.'],
    [10.8,'Keyon Martin (38) and Kyle Hamilton (14) finish the tackle at the Baltimore 23.']
  ],
  recon:'Film reconstruction · Cincinnati at Baltimore, Week 7, Q4 12:52. The end-zone view shows Simpson’s dive and the missed tackle. The wide angle shows Higgins changing course. <a href="https://www.filmstudybaltimore.com/defensive-notes-week-7-2026/">Filmstudy Baltimore</a> charts both misses. The <a href="https://www.nflgsis.com/2026/REG/07/60274/Gamebook.pdf#page=12">gamebook</a> records the 44-yard gain. Paths in the pocket and away from the ball are estimates.'
};

/* ---------- "The line tells you": six variants from one pre-snap picture ---------- */
function lineScene(kind) {
  const base = {
    los: 40, first: 50, view: { y0: -10, y1: 20 }, t: [-0.4, 2.6], rest: -0.4, tag: 'Watch the linemen', generic: true
  };
  const D = (moves) => [
    pOD('E1', 'E', T(-6.4), 0.9, moves.E1, { kind: 'rush', v: 3.2 }),
    pOD('T1', 'T', T(-1.1), 0.9, moves.T1, { kind: 'rush', v: 3 }),
    pOD('T2', 'T', T(3.3), 0.9, moves.T2, { kind: 'rush', v: 3 }),
    pOD('E2', 'E', T(9.6), 0.9, moves.E2, { kind: 'rush', v: 3.2 }),
    pOD('W', 'W', T(-3.5), 4.8, moves.W, { v: 4.6, d: 0.15 }),
    pOD('M', 'M', T(0.6), 5, moves.M, { v: 4.6, d: 0.15 }),
    pOD('SL', 'S', T(6.4), 4.6, moves.SL, { v: 4.6, d: 0.15 }),
    pOD('LC', 'CB', 9, 7, moves.LC, { v: 6 }),
    pOD('RC', 'CB', 45, 7, moves.RC, { v: 6 }),
    pOD('FS', 'FS', T(-3), 13, moves.FS, { v: 5 }),
    pOD('SS', 'SS', T(8), 11, moves.SS, { v: 5 }),
  ];
  const Y = (m, k) => pB('Y', 'Y', T(6.6), -1.1, m, { kind: k || 'block', v: 4.5, name: 'Mark Andrews' });
  const U = (m, k) => pB('U', 'U', T(-6.6), -1.8, m, { kind: k || 'block', v: 4.5, name: 'Durham Smythe' });
  if (kind === 'run') return Object.assign(base, {
    title: 'Run: low hats, moving forward and sideways',
    players: [
      ...OL5('B', [[[T(-2.4), 0.8]], [[T(0), 1.6]], [[T(2.1), 1.6]], [[T(4.3), 1.6]], [[T(6.4), 1.2]]]),
      pB('QB', 'QB', MID, -2.9, [[T(3), -3.5, 0.55], [T(2.6), -5]], { kind: 'none', name: 'Lamar Jackson' }),
      pB('RB', 'RB', MID, -7, [[T(2.6), -4.6], [T(5.8), -2.3, 0.95], [T(7.8), 0.4], [T(8.6), 4.6], [T(9.4), 8.6]], { kind: 'run', v: 8, name: 'Derrick Henry' }),
      Y([[T(8.6), 1.0]]), U([[T(-4.6), 0.6]]),
      pB('X', 'X', 9, -0.9, [[9.4, 5], [9.6, 6]], { kind: 'block', v: 5 }), pB('Z', 'Z', 45, -1.6, [[44.8, 5]], { kind: 'block', v: 5 }),
      ...D({ E1: [[T(-4.6), 0.2]], T1: [[T(0.6), 1.2]], T2: [[T(4.4), 1.8]], E2: [[T(10.4), 0.8]], W: [[T(1), 3.8], [T(3.6), 3.4]], M: [[T(4.6), 3.6], [T(6), 3.8]], SL: [[T(8.6), 3.2]], LC: [[9.2, 7.4]], RC: [[44.6, 6.6]], FS: [[T(0), 12], [T(3), 9, 2.6]], SS: [[T(8.6), 8], [T(10), 5, 2.4]] })
    ],
    ball: [{ t: 0.6, pass: 'RB', at: 0.66 }], rings: [[0, 0.8, 'LG'], [0, 0.8, 'RG']], end: 2.4,
    beats: [
      [-0.4, 'Pre-snap: 12 personnel, the quarterback under center. Same picture for all five variants.'],
      [0, 'The linemen fire out low, pads down, and move forward or sideways together. Coaches call this “low hats.” Lean run, then check for a fake.'],
      [0.6, 'Linebackers read the guards: when the guards come forward, they "trigger" downhill. Now watch the second level flow with the play.'],
      [1.2, 'Everything is moving the same direction: zone. The back picks his hole off the blocks.']
    ]
  });
  if (kind === 'pass') return Object.assign(base, {
    title: 'Dropback pass: high hats, moving backward', passPlay: true,
    players: [
      ...OL5('B', [[[T(-5.2), -2.8]], [[T(-2.4), -2.4], [T(-2.9), -3.4, 2.4]], [[MID, -2.2]], [[T(2.4), -2.4]], [[T(5.2), -2.8]]], { v: 3.2 }),
      pB('QB', 'QB', MID, -2.9, [[MID, -7.6, 0.95], [MID, -7.2]], { kind: 'drop', v: 6, name: 'Lamar Jackson' }),
      pB('RB', 'RB', MID, -7, [[T(-2.4), -5]], { kind: 'block', v: 3.6, name: 'Derrick Henry' }),
      Y([[T(7.2), 6], [T(11.2), 7.4]], 'route'), U([[T(-6.2), 4], [T(-4.6), 9.5]], 'route'),
      pB('X', 'X', 9, -0.9, [[9, 12], [10.4, 10.4]], { v: 7.8, name: 'Zay Flowers' }), pB('Z', 'Z', 45, -1.6, [[45, 14], [34, 15.4]], { v: 7.8, name: 'Rashod Bateman' }),
      ...D({ E1: [[T(-6), -1.8], [T(-5.4), -3.2]], T1: [[T(-1.2), -1.6]], T2: [[T(3), -1.6]], E2: [[T(8.6), -1.6], [T(6.6), -3.4]], W: [[T(-4.6), 8.6]], M: [[T(1), 9.6]], SL: [[T(8.4), 7.6]], LC: [[9.6, 11]], RC: [[44.6, 12]], FS: [[T(-4), 15]], SS: [[T(6), 15]] })
    ],
    rings: [[0, 0.8, 'LT'], [0, 0.8, 'RT']],
    beats: [
      [-0.4, 'Same pre-snap picture.'],
      [0, 'At the snap the linemen pop up and step backward: "high hats." The tackles kick-slide to the outside to meet the edge rushers. That backward step is the clearest pass tell in football.'],
      [0.5, 'Linebackers see high hats and drop to their zones, eyes on the quarterback.'],
      [1.0, 'The quarterback finishes his drop. From here on, watch the receivers against the coverage.']
    ]
  });
  if (kind === 'pa') return Object.assign(base, {
    title: 'Play-action: run look up front, but no lineman goes downfield', passPlay: true,
    players: [
      ...OL5('B', [[[T(-3.6), 0.3]], [[T(-1.2), 0.5]], [[T(1), 0.5]], [[T(3.2), 0.5]], [[T(5.4), 0.2]]], { v: 3.2 }),
      pB('QB', 'QB', MID, -2.9, [[T(1.6), -3.6, 0.6], [T(1), -6.6], [T(0.2), -8]], { kind: 'drop', v: 5, name: 'Lamar Jackson' }),
      pB('RB', 'RB', MID, -7, [[T(2.6), -4.4], [T(4.2), -2.6]], { kind: 'fake', v: 6, name: 'Derrick Henry' }),
      Y([[T(8.4), 0.4]]), U([[T(-6.6), 6], [T(2), 13.5], [T(10), 15]], 'route'),
      pB('X', 'X', 9, -0.9, [[9.4, 12], [17, 22]], { v: 8, name: 'Zay Flowers' }), pB('Z', 'Z', 45, -1.6, [[45, 9], [42, 16], [36, 20]], { v: 8, name: 'Rashod Bateman' }),
      ...D({ E1: [[T(-4.6), -0.2], [T(-4.2), -2.4]], T1: [[T(0.2), 0.4]], T2: [[T(3.6), 0.6]], E2: [[T(9.6), -0.6]], W: [[T(-1), 3.4], [T(-1.6), 7]], M: [[T(2.8), 3.4], [T(2.2), 7]], SL: [[T(7.6), 3], [T(7.8), 5.6]], LC: [[9.4, 9], [11.6, 15]], RC: [[44.8, 10], [41, 16]], FS: [[T(-1.6), 13], [T(-4), 17]], SS: [[T(7.4), 8.4]] })
    ],
    rings: [[0, 0.9, 'LG'], [0, 0.9, 'C'], [0.5, 1.4, 'M']],
    beats: [
      [-0.4, 'Same pre-snap picture.'],
      [0, 'Low hats again: the linemen fire forward as if blocking a run. Their goal is to fool the linebackers, who read them.'],
      [0.5, 'The line sells the run but stays close to the blue line. Watch the quarterback pull the ball back as the linebackers step up.'],
      [0.9, 'Linebackers step up for the run, then realize. Every step forward is a step they must recover before the routes behind them break open.']
    ]
  });
  if (kind === 'screen') return Object.assign(base, {
    title: 'Screen: pass set, then let the rushers go',
    players: [
      pB('LT', 'LT', OLX[0], -0.9, [[T(-4.6), -2.2], { w: 0.25 }, [T(-6.2), -1], [T(-10), 0.6]], { kind: 'block', v: 4.6 }),
      pB('LG', 'LG', OLX[1], -0.9, [[T(-2.2), -2.2], { w: 0.25 }, [T(-4.2), -1.4], [T(-8), 1.6]], { kind: 'block', v: 4.6 }),
      pB('C', 'C', OLX[2], -0.9, [[MID, -2.2], { w: 0.3 }, [T(-2.2), -0.6], [T(-5.6), 3]], { kind: 'block', v: 4.6 }),
      pB('RG', 'RG', OLX[3], -0.9, [[T(2.2), -2.6]], { kind: 'pp' }), pB('RT', 'RT', OLX[4], -0.9, [[T(4.6), -2.8]], { kind: 'pp' }),
      pB('QB', 'QB', MID, -2.9, [[MID, -7.4, 0.95], [T(0.6), -8.2, 1.5]], { kind: 'drop', v: 5, name: 'Lamar Jackson' }),
      pB('RB', 'RB', MID, -7, [[T(-1.6), -5.6], { w: 0.45 }, [T(-6), -3.4], [T(-8), -2.8], [T(-9), 3], [T(-9.6), 8]], { kind: 'route', v: 6, name: 'Derrick Henry' }),
      Y([[T(7.2), 9], [T(7.4), 14]], 'route'), U([[T(-6.2), 2.4], [T(-7.6), 4]]),
      pB('X', 'X', 9, -0.9, [[9, 12]], { v: 7.8 }), pB('Z', 'Z', 45, -1.6, [[45, 15]], { v: 7.8 }),
      ...D({ E1: [[T(-5.6), -2], [T(-3), -5.4]], T1: [[T(-1.2), -2.2], [T(-0.4), -5.8]], T2: [[T(3), -2]], E2: [[T(8.6), -1.6], [T(6.4), -3.6]], W: [[T(-4.6), 8]], M: [[T(1), 9]], SL: [[T(8.4), 7.6]], LC: [[9.4, 11]], RC: [[44.6, 12]], FS: [[T(-4), 15]], SS: [[T(6), 15]] })
    ],
    ball: [{ t: 1.45, pass: 'RB', at: 1.75 }], rings: [[0.3, 1.2, 'T1'], [0.3, 1.2, 'E1']], end: 2.9, t: [-0.4, 3.0],
    beats: [
      [-0.4, 'Same pre-snap picture.'],
      [0, 'High hats: it looks like a dropback pass.'],
      [0.35, 'Then the linemen on one side "whiff" on purpose and let the rushers run past them. A defensive lineman suddenly running free is often a screen.'],
      [0.9, 'Those linemen release laterally to form a convoy in front of the back. The defense\'s best rushers are now behind the play.']
    ]
  });
  if (kind === 'fakePull') {
    // Match the guard's release and the exchange, then hold him in protection.
    // Use the existing play-action routes. This is a coaching illustration.
    const fake = lineScene('pa');
    const run = lineScene('gap');
    const byId = Object.fromEntries(run.players.map(p=>[p.id,p]));
    for (const p of fake.players) {
      const runPlayer = byId[p.id];
      if (['LT','C','RG','RT','E1','T1','T2'].includes(p.id)) p.m=runPlayer.m;
      if (['LT','LG','C','RG','RT','E1','T1','T2','RB'].includes(p.id)) p.v=runPlayer.v;
      if (p.id==='LG') {
        p.m=[...byId.LG.m.slice(0,2),[T(6.7),-1.6]];
        p.kind='pp';
        p.on='E2';
      }
      if (p.id==='QB') p.m=[byId.QB.m[0],[T(1.3),-6.5],[T(.3),-8]];
      if (p.id==='RB') p.m=byId.RB.m.slice(0,3);
      if (p.id==='W') p.m=[[T(1.6),4],[T(4.6),3.6],[T(4.6),6]];
      if (p.id==='M') p.m=[[T(4.4),3.4],[T(6),3],[T(7),6.5]];
      if (p.id==='E2') p.m=[[T(8),0],[T(7.5),-2.7]];
    }
    fake.title='Play-action off a guard pull';
    fake.rings=[[0,1.2,'LG'],[.7,1.5,'QB'],[1.5,2.6,'U']];
    fake.beats=[
      [-.4,'Same formation. Find the left guard.'],
      [0,'He pulls to the right, just as on the gap run. Who follows?'],
      [.6,'Jackson keeps the ball. The guard stays in protection.'],
      [1.5,'Find U crossing from the left. The linebackers stepped toward the run and left space behind them.']
    ];
    return fake;
  }
  if (kind === 'gap') return Object.assign(base, {
    title: 'Gap scheme: someone pulls',
    players: [
      pB('LT', 'LT', OLX[0], -0.9, [[T(-3.2), -2.4], [T(-1.4), -2.6]], { kind: 'block', v: 3.6 }),
      pB('LG', 'LG', OLX[1], -0.9, [[T(-2), -2.4], [T(3), -2.4], [T(6.8), -0.6], [T(7.4), 2.4]], { kind: 'block', v: 6 }),
      pB('C', 'C', OLX[2], -0.9, [[T(-1.6), 0.6]], { kind: 'block', v: 3.4 }),
      pB('RG', 'RG', OLX[3], -0.9, [[T(1), 0.8]], { kind: 'block', v: 3.4 }),
      pB('RT', 'RT', OLX[4], -0.9, [[T(3.2), 1.2]], { kind: 'block', v: 3.4 }),
      pB('QB', 'QB', MID, -2.9, [[T(2), -3.6, 0.6], [T(1.6), -5]], { kind: 'none', name: 'Lamar Jackson' }),
      pB('RB', 'RB', MID, -7, [[T(-0.8), -6.4, 0.3], [T(2.4), -4], [T(5.2), -1.2], [T(6.4), 2.2], [T(7.6), 7]], { kind: 'run', v: 6.6, name: 'Derrick Henry' }),
      Y([[T(5.4), 0.8]]), U([[T(-7.6), 0.6]]),
      pB('X', 'X', 9, -0.9, [[9.4, 5]], { kind: 'block', v: 5 }), pB('Z', 'Z', 45, -1.6, [[44.8, 5]], { kind: 'block', v: 5 }),
      ...D({ E1: [[T(-5), 0.2], [T(-3.4), -1.4]], T1: [[T(-0.2), 1.2]], T2: [[T(2.6), 1.6]], E2: [[T(9), 0.4]], W: [[T(1.6), 4], [T(4.6), 3.6]], M: [[T(4.4), 3.4], [T(6.8), 3]], SL: [[T(8.6), 2.6]], LC: [[9.2, 7.4]], RC: [[44.6, 6.6]], FS: [[T(0), 12], [T(3), 9, 2.6]], SS: [[T(8.6), 8], [T(10), 5, 2.4]] })
    ],
    ball: [{ t: 0.55, pass: 'RB', at: 0.6 }], rings: [[0, 1.2, 'LG']], end: 2.9, t: [-0.4, 3.0],
    beats: [
      [-0.4, 'Same pre-snap picture.'],
      [0, 'One lineman steps backward and runs along the line behind his teammates: a <span class="g" data-g="pull">pull</span>. The rest of the line blocks down, toward the center.'],
      [0.6, 'Linebackers are taught "follow the guard": a pulling guard leads them to the point of attack. That is why offenses use fake pulls on play-action and screens.'],
      [1.1, 'Here the guard turns up through the hole to meet a linebacker. Follow the back through the lane behind him.']
    ]
  });
}

/* ===================== COVERAGE vs CONCEPT LAB ===================== */
const ROUTES = {
  smash: { name: 'Smash', idea: 'High-low on the corner: hitch underneath, corner route over the top.',
    r: { X: [[7, 5], [7.4, 4.6], { stay: 1 }], H: [[16, 10], [10.5, 15.5], [7, 17.5]], Y: [[37.4, 10], [43, 15.5], [46.5, 17.5]], Z: [[46.3, 5], [45.9, 4.6], { stay: 1 }], RB: [[T(3), 0.6], [T(3.4), 2.4], { stay: 1 }], RBk: 'route' } },
  flood: { name: 'Flood', idea: 'Three receivers at three depths on one side: go, sail at 12–14, flat.',
    r: { X: [[7, 11.5], [20, 13], [24, 13.2]], H: [[16, 14], [17, 22]], Y: [[37.4, 8], [44, 12.4], [48.4, 13.6], [51.5, 14.5], [51.8, 21]], Z: [[46.3, 26]], RB: [[T(4), -4.2], [T(8), -1.8], [44, 1.2]], RBk: 'route' } },
  mesh: { name: 'Mesh', idea: 'Two shallow crossers pass inches apart; a corner route and a swing complete it.',
    r: { X: [[7, 26]], H: [[16, 3.4], [26, 5], [38, 5.6], [44, 5.2]], Y: [[37.4, 2.6], [27.4, 4.3], [16, 4.8], [10, 4.8]], Z: [[46.3, 10.5], [50, 17], [51.6, 21], [51.6, 29]], RB: [[T(-2.4), -4.8], [T(-7), -2.8], [12, -0.8]], RBk: 'route' } },
  verts: { name: 'Four verticals', idea: 'Four receivers run straight downfield: two outside, two up the seams.',
    r: { X: [[7, 30]], H: [[16, 8], [19.6, 30]], Y: [[37.4, 8], [33.6, 30]], Z: [[46.3, 30]], RB: [[T(2.4), 0.4], [T(0.6), 4], { stay: 1 }], RBk: 'route' } },
  dagger: { name: 'Dagger', idea: 'The slot clears up the seam; the outside receiver runs a deep dig into the space he empties.',
    r: { X: [[7, 28]], H: [[16, 5], [10.4, 5.4], [2, 6], [1.5, 15]], Y: [[37.4, 8], [34.4, 30]], Z: [[46.3, 15.5], [33, 17.2], [26, 17.4]], RB: [[T(3), 0.4], [T(3.4), 3], { stay: 1 }], RBk: 'route' } },
};
const COVS = {
  C0: { name: 'Cover 0', short: '0', pre: 'Pre-snap: no safety deeper than six yards, corners pressed. Count the defenders near the line: more than the offense can block.',
    tell: 'At the snap everyone turns and runs with a receiver; the extra defenders blitz. There is no one in the deep middle.',
    a: { LC: [7, 1.6, 'man', 'X'], RC: [46.3, 1.6, 'man', 'Z'], N: [16, 2.6, 'man', 'H'], S: [T(-5.5), 5.6, 'blitz'], F: [37.2, 4.4, 'man', 'Y'], M: [T(-1.2), 4.6, 'man', 'RB'], W: [T(3.6), 3.6, 'blitz'] }, zones: [] },
  C1: { name: 'Cover 1', short: '1', pre: 'Pre-snap: one safety in the middle at 13–15 yards, corners pressed or tight, one safety rolled down near the box.',
    tell: 'At the snap the corners turn and run with their receivers; the free safety stays in the middle; a robber sits underneath.',
    a: { LC: [7, 1.8, 'man', 'X'], RC: [46.3, 1.8, 'man', 'Z'], N: [16, 4, 'man', 'H'], S: [37.2, 6, 'man', 'Y'], F: [MID, 14.5, 'zone', MID, 19.5], M: [T(-1.4), 5, 'man', 'RB'], W: [T(3.4), 6, 'zone', T(1), 9] },
    zones: [{ cx: MID, cy: 19.5, rx: 9, ry: 4.4, label: 'Deep middle' }, { cx: T(1), cy: 9, rx: 4, ry: 2.6, label: 'Robber' }] },
  C2: { name: 'Cover 2', short: '2', pre: 'Pre-snap: two safeties at 12–14 yards, near the hashes; corners at about 5 yards with outside leverage.',
    tell: 'At the snap the corners "squat" in the flat with eyes on the quarterback; the safeties backpedal toward the numbers.',
    a: { LC: [6.4, 5.4, 'zone', 6.6, 6], RC: [46.8, 5.4, 'zone', 46.8, 6], S: [17.5, 13, 'zone', 13.3, 19.5], F: [36, 13, 'zone', 40, 19.5], N: [16.4, 5.4, 'zone', 14.5, 10], M: [T(-1.6), 5.2, 'zone', MID, 10.8], W: [T(3.8), 5.2, 'zone', 38.6, 10] },
    zones: [{ cx: 13.3, cy: 20, rx: 12.6, ry: 4.6, label: 'Deep ½' }, { cx: 40, cy: 20, rx: 12.6, ry: 4.6, label: 'Deep ½' }, { cx: 6, cy: 5.6, rx: 5, ry: 3.2, label: 'Flat' }, { cx: 47.3, cy: 5.6, rx: 5, ry: 3.2, label: 'Flat' }, { cx: 15, cy: 10.4, rx: 4.6, ry: 3.2, label: 'Curl' }, { cx: MID, cy: 11, rx: 4.6, ry: 3.2, label: 'Hook' }, { cx: 38.3, cy: 10.4, rx: 4.6, ry: 3.2, label: 'Curl' }] },
  C3: { name: 'Cover 3', short: '3', pre: 'Pre-snap: one safety in the middle; corners off at about 7 yards; a second safety near the box or rotating down.',
    tell: 'At the snap the corners "bail": turn their hips and run to the deep thirds. The middle safety stays deep; four defenders sink underneath.',
    a: { LC: [7.6, 7, 'zone', 8.4, 19], RC: [45.8, 7, 'zone', 45, 19], F: [MID, 14, 'zone', MID, 21], S: [35.6, 9, 'zone', 42.2, 8], N: [16.2, 5.4, 'zone', 11, 8], M: [T(-2.6), 5, 'zone', 21.6, 9.4], W: [T(3.2), 5, 'zone', 31.8, 9.4] },
    zones: [{ cx: 8.9, cy: 19.6, rx: 8.4, ry: 4.4, label: 'Deep ⅓' }, { cx: MID, cy: 21, rx: 8.4, ry: 4.4, label: 'Deep ⅓' }, { cx: 44.4, cy: 19.6, rx: 8.4, ry: 4.4, label: 'Deep ⅓' }, { cx: 10.4, cy: 8, rx: 5.6, ry: 3.2, label: 'Curl-flat' }, { cx: 21.6, cy: 9.6, rx: 4.4, ry: 3.2, label: 'Hook' }, { cx: 31.8, cy: 9.6, rx: 4.4, ry: 3.2, label: 'Hook' }, { cx: 43, cy: 8, rx: 5.6, ry: 3.2, label: 'Curl-flat' }] },
  C4: { name: 'Cover 4', short: '4', pre: 'Pre-snap: two safeties, but shallower than Cover 2 (9–11 yards) and closer to the box; corners off with inside leverage.',
    tell: 'At the snap the safeties pedal slowly with their eyes on the slot receiver (#2); the corners stay on top of the outside receiver (#1). Nobody squats.',
    a: { LC: [7.9, 7.4, 'match', 'X', 7.6, 17], RC: [45.4, 7.4, 'match', 'Z', 45.8, 17], S: [18.2, 10.4, 'read2', 'H', 'X', 19.6, 17.5], F: [35.4, 10.4, 'read2', 'Y', 'Z', 33.6, 17.5], N: [16.4, 5.4, 'zone', 11.4, 7.6], M: [T(-0.8), 5, 'zone', MID, 9.2], W: [T(4.6), 5.2, 'zone', 42, 7.6] },
    zones: [{ cx: 7.6, cy: 18.4, rx: 6.4, ry: 4.4, label: 'Deep ¼' }, { cx: 20, cy: 19, rx: 6.4, ry: 4.4, label: 'Deep ¼' }, { cx: 33.3, cy: 19, rx: 6.4, ry: 4.4, label: 'Deep ¼' }, { cx: 45.8, cy: 18.4, rx: 6.4, ry: 4.4, label: 'Deep ¼' }, { cx: 11.4, cy: 7.6, rx: 5, ry: 3, label: 'Curl-flat' }, { cx: MID, cy: 9.4, rx: 4.6, ry: 3, label: 'Hook' }, { cx: 42, cy: 7.6, rx: 5, ry: 3, label: 'Curl-flat' }] },
  C6: { name: 'Cover 6', short: '6', pre: 'Pre-snap: two-high, but asymmetrical. One side (here the left) looks like Cover 2, the other like quarters.',
    tell: 'At the snap the left corner squats like Cover 2 and the left safety takes a deep half; on the right the corner and safety play quarters.',
    a: { LC: [6.4, 5.2, 'zone', 6.6, 6], S: [17.6, 13, 'zone', 13.3, 19.5], RC: [45.4, 7.4, 'match', 'Z', 45.8, 17], F: [35.4, 10.6, 'read2', 'Y', 'Z', 33.6, 17.5], N: [16.4, 5.4, 'zone', 15, 10], M: [T(-0.8), 5, 'zone', T(-1), 10.2], W: [T(4.6), 5.2, 'zone', 42, 7.6] },
    zones: [{ cx: 13.3, cy: 20, rx: 12.6, ry: 4.6, label: 'Deep ½' }, { cx: 33.3, cy: 19, rx: 6.4, ry: 4.4, label: 'Deep ¼' }, { cx: 45.8, cy: 18.4, rx: 6.4, ry: 4.4, label: 'Deep ¼' }, { cx: 6, cy: 5.6, rx: 5, ry: 3.2, label: 'Flat' }, { cx: 15, cy: 10.4, rx: 4.6, ry: 3.2, label: 'Curl' }, { cx: T(-1), cy: 10.4, rx: 4.4, ry: 3, label: 'Hook' }, { cx: 42, cy: 7.6, rx: 5, ry: 3, label: 'Curl-flat' }] },
};
const VERDICT = {
  smash: {
    C0: ['win', 'X', 0.85, 'Throw the hitch now', 'Cover 0 sends six and leaves every receiver alone with no safety behind him. The ball must come out before the free rusher arrives, and the five-yard hitch is the fastest throw on the field. The pressed corner has no help, so a sharp break wins.'],
    C1: ['ok', 'Y', 2.05, 'A one-on-one, not a read', 'Man coverage spoils the high-low idea: the corner follows the hitch, the man defender trails the corner route, and the free safety can drive on either corner route. Smash becomes isolated matchups. Throw where the leverage is best: here, the tight end against a safety.'],
    C2: ['win', 'Y', 2.0, 'Throw the corner route', 'The cornerback sits on the hitch and the half-field safety gets to the sideline late. Throw over the cornerback. If he sinks and the safety widens earlier, look back to the hitch.', { F: { slow: 0.8 }, W: { key: 'RB' } }],
    C3: ['ok', 'X', 1.05, 'Take the hitch', 'The deep-third corner bails at the snap, so the corner route runs straight into him. The hitch is open underneath because the curl-flat defender is aligned inside. A reliable five or six yards.', { N: { key: 'H' }, S: { key: 'Y' } }],
    C4: ['loss', 'RB', 2.25, 'Quarters takes it away', 'The quarters safety reads the slot: when #2 goes vertical on the corner route, the safety carries him. The corner sits on top of #1 and drives on the hitch. Two defenders for two routes; the checkdown is what is left.'],
    C6: ['win', 'H', 2.05, 'Throw to the Cover 2 side', 'Cover 6 is quarters on one side and Cover 2 on the other. On the left the corner squats and the half-field safety is stretched exactly as against Cover 2, so the corner route is open there. On the quarters side smash is covered. The quarterback must know which half is which before the snap.', { S: { slow: 0.8 }, N: { key: 'RB' } }] },
  flood: {
    C0: ['loss', 'RB', 1.15, 'Too slow for zero', 'A three-level flood needs about two and a half seconds. Cover 0 brings six and covers everyone man-to-man, so the levels stretch nobody. The quarterback throws hot to the back in the flat for a short gain.'],
    C1: ['ok', 'Y', 2.35, 'Win the matchup or nothing', 'Every receiver has his own defender, so three levels overload no one. Flood becomes the tight end against a safety on the sail route: a matchup an offense with a strong tight end likes, not a schematic win.'],
    C2: ['ok', 'RB', 1.6, 'The flat is free, the sail is a race', 'The squatting corner must choose between the flat route in front of him and the sail route behind him. If he sinks, the flat is open; if he jumps the flat, the deep-half safety has a long way to the sail. The usual answer is the flat for a modest gain.', { RC: { key: 'Y' } }],
    C3: ['win', 'Y', 2.3, 'The sail opens behind the flat defender', 'The deep corner carries the go route. The defender underneath jumps toward the back in the flat. Throw the sail behind him. If he sinks instead, check the back.', { S: { key: 'RB' } }],
    C4: ['ok', 'RB', 1.6, 'Quarters helps over the sail', 'The quarters safety sees the slot break outside and helps over the top of the sail; the corner runs with the go route. The flat is open early, but only for a short gain.', { W: { key: 'Y' } }],
    C6: ['loss', 'RB', 1.6, 'Wrong side of Cover 6', 'The flood ran into the quarters half of Cover 6, where two deep defenders sit over three routes. Against Cover 6 the call belongs on the Cover 2 side, or behind a motion that flips the strength.', { W: { key: 'Y' } }] },
  mesh: {
    C0: ['win', 'H', 2.2, 'Hit the shallow crosser', 'In this zero look there is no help inside. The two shallow crossers pass inches apart; their defenders collide in the traffic and one receiver runs away from his man.'],
    C1: ['win', 'Y', 2.25, 'Rub the man defenders', 'Same logic as against zero. The robber can take away one crosser, but the second runs away from his trailing defender into open grass. Mesh is a standard third-down answer to Cover 1.', { W: { key: 'H' } }],
    C2: ['ok', 'H', 1.95, 'Sit down in the window', 'The defenders pass the crossers off here, avoiding the traffic. The crossers find the windows between five underneath defenders and sit. A completion, with little room to run after it.'],
    C3: ['ok', 'H', 1.9, 'Under the hooks', 'Against Cover 3 the crossers run underneath the two hook defenders. The throw is easy; the yards after the catch depend on how fast the curl-flat defender closes.'],
    C4: ['win', 'Y', 2.0, 'Too few defenders underneath', 'Quarters keeps only three defenders underneath, and its safeties start around ten yards deep. Two crossers at five yards outnumber the hook defender, and the safeties are too deep to drive on them.', { M: { key: 'H' } }],
    C6: ['ok', 'H', 1.95, 'Workable, not ideal', 'Underneath, Cover 6 looks like quarters on one side and Cover 2 on the other. The crossers work, but the windows are tighter than against pure quarters.'] },
  verts: {
    C0: ['win', 'Y', 1.5, 'Throw early: it is a touchdown', 'There is no deep safety, so any vertical won is a touchdown. The risk is time: four verticals need nearly three seconds to fully develop and Cover 0 brings six. Throw the seam on the first step of separation.', { F: { lag: 0.45 } }],
    C1: ['ok', 'H', 2.3, 'Hold the safety, throw away from him', 'The single free safety can take only one seam. The quarterback looks him toward one side and throws the other seam, or an outside go if a corner is beaten. Precise but productive.', { F: { key: 'Y' } }],
    C2: ['win', 'Y', 2.1, 'Split the safeties', 'Four vertical stems against two deep halves: each safety must cover two vertical routes. The seams run between them, and the window opens around 18 to 20 yards.', { F: { key: 'Z' } }],
    C3: ['win', 'H', 2.2, 'The seams beat the thirds', 'The seams attack the hook defenders, who cannot run 20 yards with a receiver, while each deep-third corner has a go route outside him. The middle safety can take only one seam.', { F: { key: 'Y' } }],
    C4: ['loss', 'RB', 2.4, 'Quarters was built for this', 'Four deep defenders against four vertical routes: every go and every seam has someone on top. The quarterback checks the ball down.'],
    C6: ['ok', 'H', 2.2, 'Attack the half-field side', 'On the quarters side both verticals are covered. On the Cover 2 side one safety has the go and the seam; throw the one he does not take.', { S: { key: 'X' } }] },
  dagger: {
    C0: ['loss', 'H', 0.95, 'No time for a deep dig', 'A dig at 16 yards takes too long against six rushers. The quarterback throws hot to the quick out.'],
    C1: ['ok', 'Z', 2.5, 'A one-on-one in-breaker', 'In man coverage the seam does not clear the dig: the slot\'s defender runs with him and the free safety stays home. The dig is a one-on-one against the corner, with the safety lurking.'],
    C2: ['win', 'Z', 2.5, 'Behind the hooks, under the safety', 'The seam occupies the deep-half safety; the dig settles behind the hook defenders and in front of the safety.', { F: { key: 'Y' } }],
    C3: ['win', 'Z', 2.5, 'Clear the middle, then fill it', 'The seam pulls the hook defender and the middle safety; the dig arrives behind them at 16 yards, in the hole they left.', { F: { key: 'Y' }, RC: { slow: 0.55 } }],
    C4: ['win', 'Z', 2.5, 'Dagger is a quarters beater', 'The quarters safety reads #2 vertical and carries the seam, emptying the space the dig runs into. The corner, playing on top of #1, is too deep to drive on the in-breaking route.', { RC: { lag: 0.6, deep: 2.8 } }],
    C6: ['win', 'Z', 2.5, 'Into the quarters side', 'Dagger ran into the quarters half of Cover 6, where the same seam-and-dig conflict applies, and the half-field safety on the other side cannot help.', { RC: { lag: 0.6, deep: 2.8 } }] },
};
const ROLE_NAMES = { QB: 'the quarterback', RB: 'the running back', X: 'the split end (X)', H: 'the slot receiver (H)', Y: 'the tight end (Y)', Z: 'the flanker (Z)' };
const OFF_NAMES = { QB: 'Lamar Jackson', RB: 'Derrick Henry', X: 'Rashod Bateman', H: 'Zay Flowers', Y: 'Mark Andrews', Z: "Ja'Kobi Lane" };

function buildLab(cov, conc, o) {
  o = o || {};
  const C = o.coverage || COVS[cov], R = ROUTES[conc], V = VERDICT[conc][cov];
  const off = offense2x2('B', R.r).map(p => Object.assign(p, { name: OFF_NAMES[p.id] }));
  if (R.r.RBk) off.find(p => p.id === 'RB').kind = R.r.RBk;
  const okf = {}; off.forEach(p => okf[p.id] = track(p));
  const rec = ['X', 'H', 'Y', 'Z', 'RB'];
  const tEnd = o.noThrow ? (o.tEnd || 2.4) : null;
  // throw timing
  let tThrow = V[2], target = o.target || V[1], arrive = 0;
  if (!o.noThrow) {
    const qb = posAt(okf.QB, tThrow), est = posAt(okf[target], tThrow + 0.35);
    arrive = tThrow + 0.1 + Math.hypot(est[0] - qb[0], est[1] - qb[1]) / 21;
  }
  // Practice evaluates the throwing window. Stop at arrival before any
  // fictional yards after catch, including on deep sideline throws.
  const T1 = o.noThrow ? tEnd : arrive + (o.target ? 0 : 0.8);
  // defense
  const defs = [['LE', 'E', T(-7.2), 0.9], ['DT', 'T', T(-1.1), 0.9], ['NT', 'T', T(3.3), 0.9], ['RE', 'E', T(7.6), 0.9]].map(([id, lab, x, y]) => ({ id, lab, x, y, asg: ['rush'] }));
  for (const k in C.a) { const a = C.a[k]; defs.push({ id: k, lab: k === 'LC' || k === 'RC' ? 'CB' : k, x: a[0], y: a[1], asg: a.slice(2) }); }
  const st = {}, out = {};
  const OV = o.coverage ? {} : V[5] || {};
  defs.forEach(d => { st[d.id] = { x: d.x, y: d.y, rub: -1 }; out[d.id] = [[-60, d.x, d.y], [0, d.x, d.y]]; });
  const dt = 0.05, react = 0.18;
  const P = (id, t) => posAt(okf[id], t);
  for (let i = 1, t = dt; t <= T1 + 1e-6; i++, t = i * dt) {
    defs.forEach(d => {
      const s = st[d.id], a = d.asg, ov = OV[d.id] || {}; let tg = null, vmax = 6.6;
      if (t < (a[0] === 'rush' ? 0.05 : react)) { /* hold */ }
      else if (!o.noThrow && t > tThrow + 0.12) {
        // ball in the air or caught: every defender breaks on the ball
        const q = P(target, Math.max(t, Math.min(arrive, t + 0.3)));
        tg = [q[0], q[1]]; vmax = a[0] === 'rush' ? 4.5 : 7.2;
        if (Math.hypot(q[0] - s.x, q[1] - s.y) < 1.1) tg = [s.x, s.y];
      }
      else if (a[0] === 'rush') {
        const lim = t < 2.6 ? -2.0 : -3.3; tg = [d.x * 0.82 + MID * 0.18 + Math.sin(t * 4 + d.x) * 0.7, Math.max(lim, -6) + Math.cos(t * 3 + d.x) * 0.3]; vmax = 2.6;
      } else if (a[0] === 'blitz') {
        const q = P('QB', t); tg = [q[0] + (d.x < MID ? -1.2 : 1.85), q[1] + 1.1]; vmax = 6.2;
      } else {
        let mode = a[0], man = null, L = null;
        if (mode === 'man') man = a[1];
        if (mode === 'zone') L = [a[1], a[2]];
        if (mode === 'match') { const r = P(a[1], t); L = [a[2], a[3]]; if (r[1] > 6 && t > 0.5) man = a[1]; }
        if (mode === 'read2') {
          const r2 = P(a[1], t), r2p = P(a[1], Math.max(0, t - 0.3)), r1 = P(a[2], t); L = [a[3], a[4]];
          if (r2[1] > 6.5 && r2[1] - r2p[1] > 1.1) man = a[1];
          else if (t > 0.9) L = [r1[0] * 0.55 + a[3] * 0.45, Math.max(a[4] - 2, r1[1] + 4)];
        }
        if (man) {
          const r = P(man, Math.max(0, t - (ov.lag || 0.22))); const sg = r[0] < MID ? 1 : -1;
          const deep = ov.deep || ((mode === 'match' || mode === 'read2') ? 1.4 : 0.7);
          tg = [r[0] + 0.7 * sg, r[1] + deep]; vmax = 8.1;
          // rub: a man defender who runs into another receiver's path is knocked off stride
          if (s.rub < 0) for (const o2 of rec) { if (o2 === man) continue; const q = P(o2, t); if (Math.hypot(q[0] - s.x, q[1] - s.y) < 1.8 && t > 0.3 && t < 2.4) { s.rub = t + 0.55; break; } }
          if (t < s.rub) vmax *= 0.12;
        } else if (L) {
          const deepZ = L[1] >= 14;
          let best = null, bd = 1e9;
          if (ov.key && t > 0.45) { const q = P(ov.key, deepZ ? Math.max(0, t - 0.35) : t); if (q[1] > (deepZ ? 6 : -2)) best = q; }
          if (!best) for (const id of rec) {
            const q = P(id, deepZ ? Math.max(0, t - 0.35) : t);
            if (deepZ) { if (Math.abs(q[0] - L[0]) < 9.5 && q[1] > 7.5 && q[1] + 0.0 > (best ? best[1] : -1)) { best = q; } }
            else { const dd = Math.hypot(q[0] - L[0], q[1] - L[1]); if (Math.abs(q[0] - L[0]) < 7.5 && q[1] > L[1] - 7 && q[1] < L[1] + 7 && dd < bd) { bd = dd; best = q; } }
          }
          if (best && t > (deepZ ? 0.9 : 0.55)) tg = deepZ ? [L[0] * (ov.key ? 0.2 : 0.6) + best[0] * (ov.key ? 0.8 : 0.4), Math.max(L[1] - (ov.key ? 6 : 2.5), best[1] + 2.4)]
            : (ov.key ? [best[0], Math.min(L[1] + 4, best[1] + 0.8)] : [L[0] + Math.max(-5, Math.min(5, 0.62 * (best[0] - L[0]))), Math.min(L[1] + 2.5, L[1] + 0.4 * (best[1] - L[1]))]);
          else tg = L;
          vmax = (deepZ ? 6.4 : 6.2) * (ov.slow || 1);
        }
      }
      if (tg) {
        const dx = tg[0] - s.x, dy = tg[1] - s.y, dd = Math.hypot(dx, dy), step = Math.min(dd, vmax * dt);
        if (dd > 1e-6) { s.x += dx / dd * step; s.y += dy / dd * step; }
      }
      if (i % 2 === 0) out[d.id].push([t, s.x, s.y]);
    });
  }
  const defP = defs.map(d => {
    const kf = out[d.id]; kf.push([60, st[d.id].x, st[d.id].y]);
    const kind = d.asg[0] === 'rush' || d.asg[0] === 'blitz' ? 'rush' : (d.asg[0] === 'man' ? 'drop' : 'drop');
    return { id: d.id, lab: d.lab, team: 'O', side: 'def', x: d.x, y: d.y, kf, kind, assignment: d.asg };
  });
  const tag = C.name + ' vs ' + R.name;
  const sc = {
    // Compare calls from a fixed sideline-to-sideline view. Auto-cropping each
    // route would resize the field and displace the matchup picker on phones.
    title: tag, tag, gun: true, generic: true, los: 40, view: { x0: 0, x1: FW, y0: -9, y1: 32 },
    t: [o.t0 != null ? o.t0 : -0.8, T1], rest: o.rest != null ? o.rest : -0.8,
    players: off.concat(defP),
    zones: (C.zones || []).map(z => Object.assign({ t0: 0.5, team: 'O' }, z)),
    ball: o.noThrow ? [] : [{ t: tThrow, pass: target, at: arrive }],
    rings: o.noThrow ? (o.rings || []) : [[tThrow - 0.45, T1, target]],
    beats: o.beats || [
      [-0.8, C.pre],
      [0, C.tell],
      [0.7, '<b>' + R.name + '.</b> ' + R.idea],
      [Math.max(0.9, tThrow - 0.05), '<b>' + V[3] + '.</b> Throw to ' + (ROLE_NAMES[target] || target) + '.']
    ],
    recon: o.recon != null ? o.recon : 'Simulated, not filmed: defenders follow simplified coverage rules (zone landmarks, man trail, quarters reads of #2). Ravens colors, generic players.',
    labels: o.labels || []
  };
  return sc;
}

/* ===================== PERSONNEL & FORMATIONS (static) ===================== */
function formation(pers) {
  const L = [];
  const add = (id, lab, x, y, name) => L.push(pB(id, lab, x, y, null, { kind: 'none', name }));
  OLN.forEach((n, i) => add(n, n, OLX[i], -0.9));
  const uc = pers !== '11' && pers !== '10';
  add('QB', 'QB', MID, uc ? -2.9 : -5, 'Lamar Jackson');
  if (pers === '11') { add('RB', 'RB', T(1.8), -5, 'Derrick Henry'); add('Y', 'Y', T(6.6), -1.1, 'Mark Andrews'); add('X', 'X', 7, -0.9, 'Rashod Bateman'); add('H', 'H', 15.6, -1.6, 'Zay Flowers'); add('Z', 'Z', 46.3, -1.6, "Ja'Kobi Lane"); }
  if (pers === '10') { add('RB', 'RB', T(1.8), -5, 'Derrick Henry'); add('X', 'X', 7, -0.9); add('H', 'H', 15.6, -1.6, 'Zay Flowers'); add('Y', 'F', 37.6, -1.6); add('Z', 'Z', 46.3, -0.9); }
  if (pers === '12') { add('RB', 'RB', MID, -7, 'Derrick Henry'); add('Y', 'Y', T(6.6), -1.1, 'Mark Andrews'); add('U', 'U', T(8.8), -2.2, 'Durham Smythe'); add('X', 'X', 9, -0.9, 'Zay Flowers'); add('Z', 'Z', 45, -1.6, 'Rashod Bateman'); }
  if (pers === '21') { add('F', 'FB', MID, -5.1); add('RB', 'RB', MID, -7.4, 'Derrick Henry'); add('Y', 'Y', T(6.6), -1.1, 'Mark Andrews'); add('X', 'X', 9, -0.9, 'Zay Flowers'); add('Z', 'Z', 45, -1.6, 'Rashod Bateman'); }
  if (pers === '22') { add('F', 'FB', MID, -5.1); add('RB', 'RB', MID, -7.4, 'Derrick Henry'); add('Y', 'Y', T(6.6), -1.1, 'Mark Andrews'); add('U', 'U', T(-6.6), -1.1, 'Durham Smythe'); add('Z', 'Z', 44, -1.6, 'Zay Flowers'); }
  if (pers === '13') { add('RB', 'RB', MID, -7, 'Derrick Henry'); add('Y', 'Y', T(6.6), -1.1, 'Mark Andrews'); add('U', 'U', T(-6.6), -1.8, 'Durham Smythe'); add('F', 'F', T(8.8), -2.2, 'Matthew Hibner'); add('X', 'X', 9, -0.9, 'Zay Flowers'); }
  return L;
}
function defense(pkg, pers) {
  const L = [];
  const add = (id, lab, x, y) => L.push(pOD(id, lab, x, y, null, { kind: 'none' }));
  const heavyR = ['12', '13', '21', '22'].includes(pers);
  const dl = [['E', T(-5.6)], ['T', T(-1.1)], ['T', T(3.3)], ['E', T(heavyR ? 8.6 : 6.4)]];
  dl.forEach(([l, x], i) => add('D' + i, l, x, 0.9));
  const wideL = pers === '22' ? null : 9, wideR = pers === '13' ? null : (pers === '22' ? 44 : (pers === '11' || pers === '10' ? 46.3 : 45));
  if (pkg === 'base') { add('S', 'S', T(10), 4.6); add('M', 'M', T(1), 5); add('W', 'W', T(-4), 4.6); add('LC', 'CB', wideL || T(-10.5), wideL ? 7 : 5); add('RC', 'CB', wideR || T(12.5), wideR ? 7 : 5); add('FS', 'FS', T(-3), 13); add('SS', 'SS', T(7), 10); }
  if (pkg === 'heavy') { add('S', 'S', T(10.8), 3.4); add('M', 'M', T(1), 4.4); add('W', 'W', T(-4), 4.2); add('LC', 'CB', T(-9.6), 4.8); add('RC', 'CB', wideR || T(12), 6); add('FS', 'FS', MID, 12.5); add('SS', 'SS', T(-9.4), 7.6); }
  if (pkg === 'nickel') { add('M', 'M', T(1.4), 5); add('W', 'W', T(-3.4), 4.8); add('N', 'N', 15.8, 5.2); add('LC', 'CB', 7.4, 7); add('RC', 'CB', 46, 7); add('FS', 'FS', T(-6.5), 13); add('SS', 'SS', T(7), 12.5); }
  if (pkg === 'bignickel') { add('M', 'M', T(1.2), 5); add('W', 'W', T(-3.2), 4.8); add('N', 'S', T(10.6), 4.6); add('LC', 'CB', 9.4, 7); add('RC', 'CB', 44.6, 7); add('FS', 'FS', T(-6.5), 12.5); add('SS', 'SS', T(5), 12); }
  if (pkg === 'dime') { add('M', 'M', MID, 5.4); add('N', 'N', 15.8, 5.2); add('D', 'D', 37.6, 5.2); add('LC', 'CB', 7.4, 7); add('RC', 'CB', 46, 7); add('FS', 'FS', T(-6.5), 13); add('SS', 'SS', T(6.5), 13); }
  return L;
}
const PERS = {
  '11': { d: 'nickel', label: '11', head: '11 personnel: 1 back, 1 tight end, 3 receivers', def: 'Nickel (5 defensive backs)', text: 'The default of the modern NFL, on the field for most snaps league-wide; the Ravens used it on 52% of plays in their first seven games, a low share by league standards. Three receivers spread the defense horizontally, so defenses answer with a fifth defensive back (the <span class="g" data-g="nickel">nickel</span>). Minter\'s Ravens often answer with a third safety instead of a third corner: <span class="g" data-g="big-nickel">big nickel</span>.' },
  '12': { d: 'base', label: '12', head: '12 personnel: 1 back, 2 tight ends, 2 receivers', def: 'Base (4 defensive backs) or big nickel', text: 'Two tight ends can block like linemen or run routes like receivers. If the defense stays in nickel, the offense runs; if it goes base, the offense spreads the tight ends out and throws against linebackers. Declan Doyle\'s 2025 Bears used 12 personnel on 34.4% of plays, sixth-most in the league; his 2026 Ravens used it on 32%.' },
  '21': { d: 'base', label: '21', head: '21 personnel: 2 backs, 1 tight end, 2 receivers', def: 'Base', text: 'A fullback adds a lead blocker and makes the defense commit a linebacker to the run. Classic I-formation football, now mostly used in short yardage and to build play-action.' },
  '22': { d: 'heavy', label: '22', head: '22 personnel: 2 backs, 2 tight ends, 1 receiver', def: 'Base or heavy (8 in the box)', text: 'Nine potential blockers. Over the five seasons through 2025 the Ravens used 22 personnel on 14.4% of snaps, almost twice as often as any other team (TSN). Under Doyle it has nearly vanished (about 1% with 21 personnel included): the extra blockers are now tight ends. It forces the defense to bring big bodies, which is precisely when play-action shots work.' },
  '13': { d: 'base', label: '13', head: '13 personnel: 1 back, 3 tight ends, 1 receiver', def: 'Base', text: 'Three tight ends: a short-yardage and goal-line look that can still pass. The Ravens used it on 14% of plays in their first seven games, an unusually high share. The 2026 room opened with Mark Andrews, Durham Smythe and rookies Matthew Hibner and Josh Cuevas; Smythe tore his Achilles in Week 4 against Tennessee, and the two rookies absorbed his snaps.' },
  '10': { d: 'dime', label: '10', head: '10 personnel: 1 back, 0 tight ends, 4 receivers', def: 'Dime (6 defensive backs)', text: 'Four receivers stretch the field sideline to sideline. Defenses answer with a sixth defensive back (<span class="g" data-g="dime">dime</span>). In Week 1 Minter played some form of dime on every third down of four yards or more.' },
};
function persScene(k) {
  const p = PERS[k];
  return { title: p.head, tag: k + ' personnel  ·  ' + p.def, static: true, generic: true, los: 40, view: { y0: -9, y1: 15 }, t: [0, 0], players: formation(k).concat(defense(p.d, k)) };
}

/* ===================== STATIC TEACHING BOARDS ===================== */
const sc_field = {
  generic: true,
  title: 'The field as a coach sees it', tag: 'Anatomy', static: true, los: 35, first: 45, view: { x0: 0, x1: FW, y0: -12, y1: 18 }, t: [0, 0], noSnap: true,
  // Line the back up behind the right guard so both views have room for full-size markers.
  players: formation('11').map(p => p.id === 'RB' ? { ...p, x: T(SP) } : p),
  extra: (g, X, Y) => {
    const box = sv('rect', { x: X(T(-7.5)), y: Y(7), width: 15 * S, height: 7 * S, style: 'fill:none;stroke:var(--rush);stroke-width:1.6;stroke-dasharray:6 4' }, g);
    const lab = (x, y, t, anchor) => { const e = sv('text', { x: X(x), y: Y(y), class: 'callout', 'text-anchor': anchor || 'middle' }, g); e.textContent = t; };
    lab(MID, 7.6, 'THE BOX');
    lab(2.2, 0.6, 'LINE OF SCRIMMAGE', 'start'); lab(2.2, 10.6, 'LINE TO GAIN', 'start');
    lab(HL, -10.6, 'LEFT HASH', 'end'); lab(HR, -10.6, 'RIGHT HASH', 'start');
    lab(MID, 15.6, '← 53⅓ yards sideline to sideline →');
  }
};
const sc_gaps = {
  title: 'Gaps and techniques: the language of the front', tag: 'Fronts', static: true, los: 40, view: { y0: -6, y1: 8.6, x0: 10, x1: 43.3 }, t: [0, 0], noSnap: true,
  players: [...OLN.map((n, i) => pB(n, n, OLX[i], -0.9, null, { kind: 'none' })), pB('Y', 'Y', T(6.6), -1.1, null, { kind: 'none' }), pB('QB', 'QB', MID, -2.9, null, { kind: 'none' })],
  extra: (g, X, Y) => {
    const gaps = [['D', T(-7.7)], ['C', T(-5.5)], ['B', T(-3.3)], ['A', T(-1.1)], ['A', T(1.1)], ['B', T(3.3)], ['C', T(5.5)], ['D', T(7.7)]];
    gaps.forEach(([l, x]) => { sv('line', { x1: X(x), x2: X(x), y1: Y(0.3), y2: Y(2.2), style: 'stroke:var(--purple);stroke-width:1.2;stroke-dasharray:2 2' }, g); const t = sv('text', { x: X(x), y: Y(2.9), class: 'gap-lbl', 'text-anchor': 'middle' }, g); t.textContent = l; });
    const tech = [['0', MID], ['1', T(-0.9)], ['2i', T(1.5)], ['2', T(2.2)], ['3', T(3.1)], ['4i', T(3.7)], ['4', T(4.4)], ['5', T(5.3)], ['7', T(5.9)], ['6', T(6.6)], ['9', T(7.6)]];
    tech.forEach(([l, x], i) => { const yy = 4.2 + (i % 3) * 1.15; const t = sv('text', { x: X(x), y: Y(yy), class: 'tech-lbl', 'text-anchor': 'middle' }, g); t.textContent = l; sv('line', { x1: X(x), x2: X(x), y1: Y(0.2), y2: Y(yy - 0.6), style: 'stroke:var(--muted);stroke-width:.6;opacity:.6' }, g); });
    const a = sv('text', { x: X(10.4), y: Y(5.35), class: 'callout', 'text-anchor': 'start' }, g); a.textContent = 'Techniques →';
    const b = sv('text', { x: X(10.4), y: Y(2.9), class: 'callout', 'text-anchor': 'start' }, g); b.textContent = 'Gaps';
  }
};
/* ===================== QUIZ SCENES ===================== */
const sc_q_motion = {
  generic: true,
  title: 'Motion read', gun: true, los: 40, view: { y0: -9, y1: 20 }, t: [-2.4, 2.4], rest: -0.2, passPlay: true,
  players: [
    ...offense2x2('B', { X: [[7, 10], [11, 15]], Y: [[37.4, 6], [41, 7]], Z: [[46.3, 12], [50, 18]], RB: [[T(3.6), -3.4]], QB: [[MID, -6.2, 0.6]] }).map(p => p.id === 'H' ? Object.assign(p, { pre: { t0: -2.2, pts: [[T(-3), -2.6], [T(5.2), -2.6], [33.2, -2.2]], v: 7.2 }, m: [[31, 3], [20, 5.5], [12, 6]], name: 'Zay Flowers (motion)' }) : p),
    pOD('NB', 'N', 16.2, 5, [[30.6, 4.4], [20.6, 6.4], [13, 6.8]], { v: 7.4, d: 0.2, pre: { t0: -2.0, pts: [[22, 5], [32.6, 5]], v: 6.8 }, name: 'Nickel: travels with the motion' }),
    pOD('LE', 'E', T(-7.2), 0.9, [[T(-6), -1.9]], { kind: 'rush', v: 2.4 }), pOD('DT', 'T', T(-1.1), 0.9, [[T(-1.2), -2]], { kind: 'rush', v: 2.4 }),
    pOD('NT', 'T', T(3.3), 0.9, [[T(3), -2]], { kind: 'rush', v: 2.4 }), pOD('RE', 'E', T(7.6), 0.9, [[T(6.4), -2]], { kind: 'rush', v: 2.4 }),
    pOD('LC', 'CB', 7, 1.8, [[7.6, 9], [11.6, 14.6]], { v: 7.6 }), pOD('RC', 'CB', 46.3, 1.8, [[46.6, 11], [49.4, 17]], { v: 7.6 }),
    pOD('SS', 'SS', 37.2, 5.6, [[38, 6.4], [40.4, 7.4]], { v: 6 }), pOD('FS', 'FS', MID, 14.5, [[MID, 16]], { v: 3 }),
    pOD('M', 'M', T(-1.4), 5, [[T(2.6), 3.4]], { v: 5 }), pOD('W', 'W', T(3.4), 6, [[T(1), 8.6]], { v: 4 }),
  ],
  rings: [[-2.0, -0.1, 'NB']],
  beats: [
    [-2.4, 'The slot receiver motions from the left side across the formation.'],
    [-1.4, 'The nickel defender runs with him, all the way across.'],
    [0, 'At the snap the nickel trails him back across the field: man coverage, with one deep safety. Cover 1.']
  ]
};
// Read 3, second look. W travels with the back and then takes the flat.
// The other underneath defenders stretch across the middle in a three-deep zone.
const sc_q_empty = {
  generic:true, title:'The back splits out', gun:true, los:40, view:{y0:-9,y1:23},
  t:[-2.6,2.7], rest:-.15, passPlay:true,
  players:[
    ...offense2x2('B',{
      X:[[7,19]], H:[[16,10],[11,12]], Y:[[37.4,17]], Z:[[46.3,18]],
      RB:[[41,2.6],[38,4],[25,4.6]], RBk:'route'
    }).map(p=>p.id==='RB' ? {...p, v:7.8, pre:{t0:-2.45,pts:[[41,-2.5]],v:6.4}} : p),
    ...sc_q_motion.players.filter(p=>p.kind==='rush').map(p=>({...p})),
    pOD('LC','CB',7,6,[[8,13],[9,20]],{v:5.7}),
    pOD('RC','CB',46,6,[[45,14],[44,20]],{v:5.7}),
    pOD('FS','FS',MID,14,[[28,18],[31,20]],{v:3}),
    pOD('N','N',16,5,[[12,7],[9,9]],{v:3.2}),
    pOD('M','M',24,5,[[22,8],[24,7]],{v:2.4}),
    pOD('S','S',34,10,[[33,8],[32,6],[28,6]],{v:3.5}),
    pOD('W','W',29,5,[[41,6],[44,6],[47,7]],{pre:{t0:-2.25,pts:[[41,5]],v:6.2},v:3})
  ],
  rings:[[-2.25,-.1,'W'],[1.1,2.65,'S']],
  beats:[
    [-2.6,'The back leaves the backfield and lines up between Y and Z.'],
    [-1.4,'The linebacker marked W follows him out.'],
    [0,'Watch the back cut inside. Does W follow again?'],
    [1.4,'W widens to the flat. The safety inside takes the crosser. Three defenders stay deep.']
  ]
};
const sc_q_box = {
  generic: true,
  title: 'Count the box', tag: 'Pre-snap', static: false, los: 40, first: 50, view: { y0: -9, y1: 32 }, t: [-0.5, 3.6], rest: -0.5, end: 3.4,
  players: [
    ...OL5('B', [[[T(-3.6), 0.3]], [[T(-1.2), 0.5]], [[T(1), 0.5]], [[T(3.2), 0.5]], [[T(5.4), 0.2]]], { v: 3.2 }),
    pB('QB', 'QB', MID, -2.9, [[T(1.6), -3.6, 0.6], [T(1), -6.6], [T(0.2), -8, 2.0], [T(0.2), -7.6]], { kind: 'drop', v: 5, name: 'Lamar Jackson' }),
    pB('RB', 'RB', MID, -7, [[T(2.6), -4.4], [T(4.2), -2.6]], { kind: 'fake', v: 6, name: 'Derrick Henry' }),
    pB('Y', 'Y', T(6.6), -1.1, [[T(8.4), 0.4]], { kind: 'block', v: 4 }), pB('U', 'U', T(-6.6), -1.8, [[T(-7.4), 0.2]], { kind: 'block', v: 4 }),
    pB('X', 'X', 9, -0.9, [[9.4, 12], [16, 22]], { v: 8.2, name: 'Zay Flowers' }), pB('Z', 'Z', 45, -1.6, [[45, 14], [47.4, 21]], { v: 8, name: 'Rashod Bateman' }),
    pOD('E1', 'E', T(-8.4), 0.9, [[T(-6.6), -0.6]], { kind: 'rush', v: 3 }), pOD('T1', 'T', T(-1.1), 0.9, [[T(-0.6), 0.2]], { kind: 'rush', v: 3 }),
    pOD('T2', 'T', T(3.3), 0.9, [[T(3.4), 0.4]], { kind: 'rush', v: 3 }), pOD('E2', 'E', T(8.4), 0.9, [[T(7.6), -0.4]], { kind: 'rush', v: 3 }),
    pOD('W', 'W', T(-3.4), 4.4, [[T(-2.4), 2.6], [T(-3.6), 6.4]], { v: 4 }), pOD('M', 'M', T(1), 4.6, [[T(2), 2.8], [T(1), 6.6]], { v: 4 }),
    pOD('S', 'S', T(9.4), 3.6, [[T(9.8), 2.2]], { v: 3 }), pOD('SS', 'SS', T(-8.6), 6.6, [[T(-7.8), 3.4], [T(-8.4), 6]], { v: 4 }),
    pOD('LC', 'CB', 9, 2, [[9.6, 9], [14.4, 19.4]], { v: 7.6 }), pOD('RC', 'CB', 45, 2, [[45.4, 12], [46.8, 19]], { v: 7.6 }),
    pOD('FS', 'FS', MID, 14, [[T(-1), 16.4], [T(-4), 19]], { v: 5 }),
  ],
  ball: [{ t: 2.0, pass: 'X', at: 2.75 }],
  extra: (g, X, Y) => { sv('rect', { x: X(T(-10.4)), y: Y(7.4), width: 20.8 * S, height: 7.4 * S, style: 'fill:none;stroke:var(--rush);stroke-width:1.4;stroke-dasharray:6 4' }, g); },
  rings: [[2.0, 3.6, 'X']],
  beats: [[-0.5, 'Eight defenders inside the dashed box against seven blockers (five linemen, two tight ends). One safety deep, both corners pressed.'], [0, 'Play-action. The run fake pulls the linebackers and the rolled-down safety forward.'], [2.0, 'Flowers is one-on-one outside with a single safety who cannot cover both sides. Shot.']]
};
const sc_q_mug = {
  generic: true,
  title: 'Mugged A-gaps', gun: true, los: 40, view: { y0: -9, y1: 18 }, t: [-0.6, 2.4], rest: -0.6, passPlay: true,
  players: [
    ...offense2x2('O', { X: [[7, 6], [6, 5.6], {stay:1}], H: [[16, 5], [21, 6.4]], Y: [[37.4, 5], [32.4, 6.2]], Z: [[46.3, 10], [44, 13]], RB: [[T(-1.6), -3.4]], QB: [[MID, -6.2, 0.6]] }),
    pBD('RS', 'RS', T(-1.1), 1.4, [[T(-1.4), -2.2]], { kind: 'rush', v: 5, name: 'Roquan Smith (rushes)' }),
    pBD('TB', 'TB', T(1.1), 1.4, [[T(1.6), 4], [T(4.6), 6.4]], { v: 5, name: 'Teddye Buchanan (drops)' }),
    pBD('TH', 'TH', T(7.6), 1, [[T(6), -1.8], [T(4.6), -3]], { kind: 'rush', v: 3.6, name: 'Trey Hendrickson' }),
    pBD('TR', 'TR', T(-7.6), 1, [[T(-8.4), 3], [T(-10), 5.4]], { v: 4.6, name: 'Tavius Robinson (drops)' }),
    pBD('NM', 'NM', T(-3.3), 0.9, [[T(-3.2), -2.2]], { kind: 'rush', v: 3, name: 'Nnamdi Madubuike' }),
    pBD('KH', 'KH', T(5.6), 6, [[T(4.4), 1.4], [T(3.2), -2]], { kind: 'rush', v: 6, name: 'Kyle Hamilton (blitzes)' }),
    pBD('JH', 'JH', 16.4, 5, [[18, 7.4]], { v: 4, name: 'Jaylinn Hawkins' }),
    pBD('NW', 'NW', 7.4, 7, [[8, 16]], { v: 6 }), pBD('MH', 'MH', 46, 7, [[45.4, 16]], { v: 6 }),
    pBD('MS', 'MS', MID, 13, [[MID, 16]], { v: 4, name: 'Malaki Starks' }),
    pBD('X1', 'S', 37, 6, [[39.4, 7.6]], { v: 4 }),
  ],
  rings: [[-0.6, 0.1, 'RS'], [-0.6, 0.1, 'TB'], [0.3, 1.4, 'TR'], [0.3, 1.4, 'TB'], [0.3, 1.4, 'KH']],
  beats: [[-0.6, 'Five on the line. Two linebackers threaten the A-gaps on either side of the center. Check the safety behind them.'], [0, 'One linebacker and the left edge drop. The safety rushes from six yards deep.'], [0.9, 'Three from the line plus the safety. Count four rushers and seven in coverage.']]
};

/* ===================== DEFENSIVE FRONTS ===================== */
const GAPX = { 'A-L': T(-1.1), 'A-R': T(1.1), 'B-L': T(-3.3), 'B-R': T(3.3), 'C-L': T(-5.5), 'C-R': T(5.5), 'D-R': T(7.7), 'D-L': T(-7.7) };
function frontOffense(team, gun) {
  const P = gun ? pO : pB;
  const L = OLN.map((n, i) => P(n, n, OLX[i], -0.9, null, { kind: 'none' }));
  L.push(P('QB', 'QB', MID, gun ? -5 : -2.9, null, { kind: 'none' }));
  L.push(P('RB', 'RB', gun ? T(1.8) : MID, gun ? -5 : -7, null, { kind: 'none' }));
  L.push(P('Y', 'Y', T(6.6), -1.1, null, { kind: 'none' }));
  L.push(P('X', 'X', 9, -0.9, null, { kind: 'none' }));
  L.push(P('H', 'H', 15.6, -1.6, null, { kind: 'none' }));
  L.push(P('Z', 'Z', 45, -0.9, null, { kind: 'none' }));
  return L.map(p => Object.assign(p, { team }));
}
/* D rows: [id, label, x, y, fit, technique, name]. fit: gap key(s) joined by '+', 'rush', or '' */
function frontScene(f) {
  const dteam = f.ravens ? 'B' : 'O', oteam = f.ravens ? 'O' : 'B';
  const def = f.D.map(r => [r[0], r[1], r[2], r[3] < 1.5 ? 2.1 : r[3] + 0.8, r[4], r[5], r[6]]).map(r => Object.assign(f.ravens ? pBD(r[0], r[1], r[2], r[3], null, { kind: 'none' }) : pOD(r[0], r[1], r[2], r[3], null, { kind: 'none' }), { fit: r[4], tech: r[5], name: r[6] || undefined }));
  return {
    title: f.title, tag: f.tag, static: true, generic: true, los: 40, t: [0, 0], view: { y0: -8.5, y1: 16.5 }, mobileView: { x0: 13, x1: 41.5 }, side: f.side,
    players: frontOffense(oteam, f.gun).concat(def),
    extra: (g, X, Y) => {
      const col = f.ravens ? 'var(--purple)' : 'var(--opp)';
      // gap letters along the line of scrimmage
      Object.keys(GAPX).forEach(k => { if (k === 'D-L') return; const t = sv('text', { x: X(GAPX[k]), y: Y(0.55), class: 'gap-lbl', 'text-anchor': 'middle', 'dominant-baseline': 'central', style: 'font-size:9px;opacity:.85' }, g); t.textContent = k[0]; });
      sv('text', { x: X(T(-9.2)), y: Y(0.55), class: 'tech-lbl', 'text-anchor': 'end', 'dominant-baseline': 'central', style: 'font-size:8.5px' }, g).textContent = 'gaps';
      // fits: dashed line from each defender to the gap(s) he owns
      def.forEach(d => {
        if (!d.fit) return;
        if (d.fit === 'rush') { sv('line', { x1: X(d.x), y1: Y(d.y), x2: X(d.x + (MID - d.x) * 0.35), y2: Y(-2.6), style: 'stroke:var(--rush);stroke-width:1.6;stroke-dasharray:4 3' }, g); return; }
        d.fit.split('+').forEach(k => { const gx = GAPX[k]; if (gx == null) return; sv('line', { x1: X(d.x), y1: Y(d.y), x2: X(gx), y2: Y(1.05), style: `stroke:${col};stroke-width:1.5;stroke-dasharray:3 3;opacity:.85` }, g); sv('circle', { cx: X(gx), cy: Y(1.05), r: 2.4, style: `fill:${col}` }, g); });
      });
      // technique numbers under the down linemen and edge players
      def.forEach(d => { if (d.tech == null) return; const t = sv('text', { x: X(d.x), y: Y(d.y + 1.75), class: 'tech-lbl', 'text-anchor': 'middle', style: 'font-size:9px;font-weight:600;fill:var(--ink-2)' }, g); t.textContent = d.tech; });
      // uncovered offensive linemen: nobody aligned on them within the front
      OLX.forEach((ox, i) => {
        const covered = def.some(d => d.y < 2.6 && Math.abs(d.x - ox) < 1.15);
        if (!covered) { sv('circle', { cx: X(ox), cy: Y(-0.9), r: 15.5, style: 'fill:none;stroke:var(--gold-bright);stroke-width:2;stroke-dasharray:3 2' }, g); }
      });
    }
  };
}
const FRONTS = [
  { key: 'over', label: 'Over (4-3)', title: '4-3 Over: the 3-technique to the tight end', tag: 'Even front · 4 down linemen',
    D: [['E1', 'E', T(-5.3), 0.9, 'C-L', '5'], ['N', 'N', T(-0.9), 0.9, 'A-L', '1'], ['T3', 'T', T(3.1), 0.9, 'B-R', '3'], ['E2', 'E', T(7.7), 0.9, 'D-R', '9'],
      ['W', 'W', T(-3.3), 4.6, 'B-L'], ['M', 'M', T(0.8), 4.9, 'A-R'], ['S', 'S', T(6.6), 4.4, 'C-R'],
      ['LC', 'CB', 9.4, 6.5, ''], ['RC', 'CB', 45, 6.5, ''], ['FS', 'FS', T(-2), 13, ''], ['SS', 'SS', 15.8, 7, '']],
    side: '<h6>The classic 4-3</h6><p class="why"><b>Alignment.</b> Four down linemen: a 5-technique end on the weak side, a nose shaded on the center (1), a 3-technique on the strong-side guard and a 9-technique end outside the tight end. Three linebackers behind them.</p><p class="why"><b>Logic.</b> One defender per gap. The 3-technique, the front\'s best pass rusher, is aligned over (toward) the strength, where he faces single blocks.</p><p class="why"><b>How offenses attack it.</b> Run weak, away from the 3-technique, where the line is lighter, and double-team the 3-technique. Here the weak-side guard and the strong-side tackle are uncovered (gold rings) and free to climb to linebackers.</p><p class="why"><b>Where you will see it.</b> Rarely in pure form in the NFL: it needs three linebackers on the field, which most defenses play on a small fraction of snaps.</p>' },
  { key: 'under', label: 'Under (4-3)', title: '4-3 Under: the line shifts away from the tight end', tag: 'Even front · 4 down linemen',
    D: [['L', 'E', T(-5.3), 0.9, 'C-L', '5'], ['T3', 'T', T(-3.1), 0.9, 'B-L', '3'], ['N', 'N', T(0.9), 0.9, 'A-R', '1'], ['E', 'E', T(5.3), 0.9, 'C-R', '5'],
      ['S', 'S', T(7.7), 1.0, 'D-R', '9'], ['W', 'W', T(-1), 4.6, 'A-L'], ['M', 'M', T(2.6), 4.8, 'B-R'],
      ['LC', 'CB', 9.4, 6.5, ''], ['RC', 'CB', 45, 6.5, ''], ['FS', 'FS', MID, 13.5, ''], ['SS', 'SS', T(-8.4), 8, '']],
    side: '<h6>Under: strength to the weak side</h6><p class="why"><b>Alignment.</b> The nose shades the center toward the tight end, the 3-technique moves to the weak side, a 5-technique sits on the strong tackle and the strong-side linebacker walks up onto the line outside the tight end.</p><p class="why"><b>Logic.</b> The strong side gets a big body on every lineman (5-technique, Sam on the line), and the quick 3-technique attacks the weak guard. It is Pete Carroll\'s and the Seattle-tree staple.</p><p class="why"><b>How offenses attack it.</b> Motion or shifts that move the tight end, flipping the strength after the defense has set; runs at the bubble between the 5-technique and the Sam.</p><p class="why"><b>Read it.</b> Is the 3-technique on the tight end side (over) or away from it (under)?</p>' },
  { key: 'odd', label: 'Odd (3-4)', title: '3-4 odd front: a nose over the center', tag: 'Odd front · 3 down linemen',
    D: [['O1', 'OLB', T(-7), 1.0, 'C-L', ''], ['E1', 'E', T(-5.3), 0.9, 'B-L+C-L', '5'], ['N', 'N', MID, 0.9, 'A-L+A-R', '0'], ['E2', 'E', T(5.3), 0.9, 'B-R+C-R', '5'], ['O2', 'OLB', T(7.7), 1.0, 'D-R', '9'],
      ['I1', 'ILB', T(-2.2), 4.7, ''], ['I2', 'ILB', T(2.2), 4.7, ''],
      ['LC', 'CB', 9.4, 6.5, ''], ['RC', 'CB', 45, 6.5, ''], ['FS', 'FS', T(-4), 13, ''], ['SS', 'SS', 15.8, 7.4, '']],
    side: '<h6>The odd front</h6><p class="why"><b>Alignment.</b> A nose head-up on the center (0-technique), two ends on the tackles (5-technique), two outside linebackers on the edges, two inside linebackers stacked behind the guards.</p><p class="why"><b>Logic.</b> The linemen <span class="g" data-g="two-gap">two-gap</span>: they control the blocker in front of them and can play either side of him, so the inside linebackers are free to run to the ball.</p><p class="why"><b>The catch.</b> Both guards are uncovered (gold rings). If they reach the inside linebackers cleanly, the front breaks. A strong nose must survive double-teams.</p><p class="why"><b>How offenses attack it.</b> Inside zone and duo: double-team the nose and the ends, then climb. See the animated example below.</p>' },
  { key: 'tite', label: 'Tite / Mint', title: 'Tite front: 4i-0-4i, the inside gaps closed', tag: 'Odd front · Fangio tree',
    D: [['O1', 'OLB', T(-6.8), 1.0, 'C-L', '5w'], ['E1', 'E', T(-3.8), 0.9, 'B-L', '4i'], ['N', 'N', MID, 0.9, 'A-L+A-R', '0'], ['E2', 'E', T(3.8), 0.9, 'B-R', '4i'], ['O2', 'OLB', T(7.7), 1.0, 'D-R', '9'],
      ['W', 'W', T(-2), 5.2, ''], ['M', 'M', T(3.2), 5.2, 'C-R'],
      ['LC', 'CB', 9.4, 7, ''], ['RC', 'CB', 45, 7, ''], ['FS', 'S', T(-6.4), 12.5, ''], ['SS', 'S', T(6.4), 12.5, '']],
    side: '<h6>Tite (also called mint)</h6><p class="why"><b>Alignment.</b> A nose on the center and two ends on the inside shoulders of the tackles (4i). The center and both tackles are covered; both guards are uncovered but have a lineman on each side of them, so they struggle to climb cleanly.</p><p class="why"><b>Logic.</b> The A and B gaps, where zone runs and duo want to hit, are filled by three big bodies. Runs are pushed outside, toward edge players and safeties who fill from depth. That lets the defense keep <b>two safeties high</b> against the run, the foundation of Vic Fangio\'s defense and its descendants, including Jesse Minter\'s.</p><p class="why"><b>How offenses attack it.</b> Outside zone, toss and perimeter runs; spread formations that pull the linebackers out of the box.</p><p class="why"><b>Context.</b> Minter\'s 2025 Chargers played base personnel on only 18% of snaps (sixth-lowest) and a light box on 45% (fourth-highest), per The Banner: the two-high, light-box trade this front is built for.</p>' },
  { key: 'bear', label: 'Bear', title: 'Bear front: the center and both guards covered', tag: 'Odd-family front · 8-man box',
    D: [['E1', 'E', T(-6.2), 0.9, 'C-L', '5w'], ['T1', 'T', T(-3.1), 0.9, 'B-L', '3'], ['N', 'N', MID, 0.9, 'A-L+A-R', '0'], ['T2', 'T', T(3.1), 0.9, 'B-R', '3'], ['E2', 'E', T(7.7), 1.0, 'D-R', '9'],
      ['S', 'S', T(5.5), 4.0, 'C-R'], ['M', 'M', T(-1.4), 5, ''], ['SS', 'SS', T(-7.6), 5.2, ''],
      ['LC', 'CB', 9.2, 2, ''], ['RC', 'CB', 45, 2, ''], ['FS', 'FS', MID, 14, '']],
    side: '<h6>Bear (the "46")</h6><p class="why"><b>Alignment.</b> Three interior linemen cover the center and both guards (3-0-3), with ends outside. A strong safety joins the box; one deep safety, corners pressed.</p><p class="why"><b>Logic.</b> No interior lineman is uncovered, so nobody can climb to the linebackers. Buddy Ryan built the 1985 Bears around it; it is still the standard goal-line and short-yardage answer.</p><p class="why"><b>How offenses attack it.</b> Throw. Eight defenders near the line means single-high coverage with pressed corners: quick throws, play-action shots and the tackles left on islands against wide edge rushers.</p>' },
  { key: 'wide9', label: 'Wide-9 nickel', title: 'Nickel 4-2-5 with wide-9 ends', tag: 'Even front · 6-man box',
    D: [['E1', 'E', T(-7.6), 0.9, 'C-L', 'w9'], ['N', 'N', T(-0.9), 0.9, 'A-L', '1'], ['T3', 'T', T(3.1), 0.9, 'B-R', '3'], ['E2', 'E', T(9.6), 0.9, 'D-R', 'w9'],
      ['W', 'W', T(-3.2), 5, 'B-L'], ['M', 'M', T(1.4), 5, 'A-R'], ['NB', 'N', 16.4, 5, ''],
      ['LC', 'CB', 9.4, 7, ''], ['RC', 'CB', 45, 7, ''], ['FS', 'S', T(-6.4), 12.5, ''], ['SS', 'S', T(8.4), 9, 'C-R']],
    side: '<h6>Nickel with wide-9 ends</h6><p class="why"><b>Alignment.</b> The standard modern nickel: four linemen, two linebackers, a nickel back over the slot. Here the ends line up very wide ("wide-9"), well outside the tackles and tight end.</p><p class="why"><b>Logic.</b> Width gives the edge rushers a running start and a clear path around the tackle. It is a pass-rush-first front for passing downs.</p><p class="why"><b>The catch.</b> Wide ends open a large C gap. A safety or linebacker has to fill it from depth (dashed line from the strong safety).</p><p class="why"><b>How offenses attack it.</b> Runs inside the end, traps and gap schemes with pullers, and screens behind the rushers.</p>' },
  { key: 'bignickel', ravens: true, label: 'Ravens big nickel', title: 'Ravens big nickel (2-4-5): three safeties, two down linemen', tag: 'Ravens · primary package', gun: false,
    D: [['TH', 'TH', T(-6.6), 1.0, 'C-L', '5w', 'Trey Hendrickson (OLB)'], ['NM', 'NM', T(-3.1), 0.9, 'B-L', '3', 'Nnamdi Madubuike'], ['TJ', 'TJ', T(0.9), 0.9, 'A-R', '1', 'Travis Jones'], ['TR', 'TR', T(7.7), 1.0, 'D-R', '9', 'Tavius Robinson (OLB)'],
      ['TB', 'TB', T(-1.1), 4.7, 'A-L', '', 'Teddye Buchanan'], ['RS', 'RS', T(2.8), 4.9, 'B-R', '', 'Roquan Smith'], ['KH', 'KH', T(10.8), 4.6, 'C-R', '', 'Kyle Hamilton (overhang)'],
      ['NW', 'NW', 9.4, 7, '', '', 'Nate Wiggins'], ['MH', 'MH', 45, 7, '', '', 'Marlon Humphrey'], ['JH', 'JH', T(-6.4), 12.5, '', '', 'Jaylinn Hawkins'], ['MS', 'MS', T(6.4), 12.5, '', '', 'Malaki Starks']],
    side: '<h6>The Ravens\' base, in practice</h6><p class="why"><b>Personnel.</b> Two interior linemen, two outside linebackers who stand up on the edges, two inside linebackers, two corners and three safeties. In Week 1 the Ravens used it on 28 of 53 snaps; base 3-4 personnel appeared twice.</p><p class="why"><b>Why it looks like a four-man front.</b> With the outside linebackers on the line, it plays like a 4-2-5 even front. "3-4" and "4-3" describe who is on the field; the front describes where they stand.</p><p class="why"><b>The trade.</b> The box holds six; Hamilton is the seventh run defender, entering from outside as the force player while two safeties stay deep. Through seven games the Ravens played a light box on 55% of snaps, second-most in the league.</p><p class="recon">Alignment illustrative; personnel counts from Filmstudy Baltimore, box rate from Sharp Football Analysis. Madubuike is shown as the current 3-technique: he missed Weeks 1–2 after April 2026 neck surgery and debuted in Week 3 against Dallas, so Broderick Washington and Calais Campbell took the interior snaps in the opener.</p>' },
  { key: 'rushdime', ravens: true, gun: true, label: 'Ravens rush dime', title: 'Ravens rush dime: four pass rushers, six defensive backs', tag: 'Ravens · obvious passing downs',
    D: [['TH', 'TH', T(-7.2), 1.0, 'rush', 'w', 'Trey Hendrickson'], ['CC', 'CC', T(-3.1), 0.9, 'rush', '3', 'Calais Campbell'], ['TR', 'TR', T(2.0), 0.9, 'rush', '2i', 'Tavius Robinson (kicked inside)'], ['MG', 'MG', T(7.4), 1.0, 'rush', 'w', 'Mike Green'],
      ['RS', 'RS', T(0.4), 5.4, '', '', 'Roquan Smith'], ['KH', 'KH', 16.4, 5.4, '', '', 'Kyle Hamilton'], ['KM', 'KM', 38.6, 5.4, '', '', 'Keyon Martin'],
      ['NW', 'NW', 8.8, 7, '', '', 'Nate Wiggins'], ['MH', 'MH', 45.6, 7, '', '', 'Marlon Humphrey'], ['JH', 'JH', T(-6.4), 13, '', '', 'Jaylinn Hawkins'], ['MS', 'MS', T(6.4), 13, '', '', 'Malaki Starks']],
    side: '<h6>Rush dime</h6><p class="why"><b>Personnel.</b> One true defensive lineman (Calais Campbell), three outside linebackers, one inside linebacker, six defensive backs. In Week 1 Minter used it only on extreme passing downs (third-and-7 or longer, fourth-and-11): five snaps, three net yards.</p><p class="why"><b>Logic.</b> Replace run defenders with speed. Tavius Robinson kicks inside to rush from a tackle spot, so all four rushers are edge players, and six defensive backs cover. The red lines are rush lanes rather than run gaps.</p><p class="why"><b>How offenses attack it.</b> Run the ball or throw screens and draws: there is one linebacker and one interior lineman to stop them. That is why it appears only when a run would not move the chains.</p><p class="recon">Package and players from Filmstudy Baltimore\'s Week 1 notes; alignment illustrative.</p>' },
];
const FRONT_SCENES = FRONTS.map(f => ({ label: f.label, scene: frontScene(f) }));

/* ---------- attacking an odd front: double-team and climb ---------- */
const sc_odd_iz = {
  generic: true,
  title: 'Inside zone against an odd front: double-team, then climb', src: 'Concept illustration · Ravens offense', tag: 'Attacking a front',
  los: 40, first: 50, view: { y0: -9, y1: 15, x0: 7.5, x1: 46 }, t: [-0.5, 2.4], rest: -0.5, end: 2.15,
  players: [
    pB('LT', 'LT', OLX[0], -0.9, [[T(-5), 0.3]], { kind: 'block', v: 3, on: 'E1' }),
    pB('LG', 'LG', OLX[1], -0.9, [[T(-1.3), 0.1], { w: 0.35 }, [T(-1.9), 2.6], [T(-1.6), 3.6]], { kind: 'block', v: 3.6, on: 'I1' }),
    pB('C', 'C', OLX[2], -0.9, [[T(0.4), 0.1], [T(0.7), 0.9]], { kind: 'block', v: 2.6, on: 'N' }),
    pB('RG', 'RG', OLX[3], -0.9, [[T(2.6), 1.8], [T(2.4), 3.4]], { kind: 'block', v: 4.2, on: 'I2' }),
    pB('RT', 'RT', OLX[4], -0.9, [[T(4.9), 0.2]], { kind: 'block', v: 3, on: 'E2' }),
    pB('Y', 'Y', T(6.6), -1.1, [[T(7.4), 0.3]], { kind: 'block', v: 3, on: 'O2' }),
    pB('QB', 'QB', MID, -2.9, [[T(1.2), -4.2, 0.55], [T(0.6), -5.6]], { kind: 'none', name: 'Lamar Jackson' }),
    pB('RB', 'RB', MID, -7, [[T(1.4), -5], [T(2.4), -2.2, 0.75], [T(2.1), 0.6], [T(1.7), 4.2], [T(1.9), 7.4]], { kind: 'run', v: 6.8, name: 'Derrick Henry' }),
    pB('X', 'X', 10.5, -0.9, [[10.9, 5], [11.4, 6.4]], { kind: 'block', v: 5, on: 'LC' }),
    pB('H', 'H', 15.6, -1.6, [[15.8, 3.4]], { kind: 'block', v: 5, on: 'SL' }),
    pB('Z', 'Z', 43, -0.9, [[42.8, 5]], { kind: 'block', v: 5, on: 'RC' }),
    pOD('O1', 'OLB', T(-7), 1.0, [[T(-6), -0.6], [T(-4.4), -2.2]], { kind: 'rush', v: 3.6 }),
    pOD('E1', 'E', T(-5.3), 0.9, [[T(-4.8), 0.9]], { kind: 'rush', v: 2.4 }),
    pOD('N', 'N', MID, 0.9, [[T(0.2), 1.6]], { kind: 'rush', v: 1.6 }),
    pOD('E2', 'E', T(5.3), 0.9, [[T(5.0), 1.0]], { kind: 'rush', v: 2.4 }),
    pOD('O2', 'OLB', T(7.7), 1.0, [[T(7.6), 1.1]], { kind: 'rush', v: 2.4 }),
    pOD('I1', 'ILB', T(-2.2), 4.7, [[T(-0.8), 4.0], { w: 0.5 }], { v: 4 }),
    pOD('I2', 'ILB', T(2.2), 4.7, [[T(3.2), 3.8], { w: 0.4 }], { v: 4 }),
    pOD('LC', 'CB', 10.9, 6.5, [[11.1, 7.2]], { v: 3 }),
    pOD('RC', 'CB', 43, 6.5, [[42.8, 7]], { v: 3 }),
    pOD('SL', 'S', 15.8, 7.4, [[17, 7.6], { w: 0.3 }], { v: 4 }),
    pOD('FS', 'FS', T(-4), 13, [[T(-1), 11.6], [T(1.2), 10.2]], { v: 5.5 }),
  ],
  ball: [{ t: 0.6, pass: 'RB', at: 0.66 }],
  rings: [[0, 0.7, 'N'], [0.6, 1.4, 'LG'], [0.3, 1.2, 'RG'], [1.3, 2.4, 'RB']],
  beats: [
    [-0.5, 'Odd front: the nose is head-up on the center, ends on both tackles. The two guards are uncovered and the inside linebackers sit right behind them.'],
    [0, 'Inside zone. The center and the left guard double-team the nose, the most important defender in an odd front: if he holds both A gaps, the linebackers run free.'],
    [0.45, 'The right guard has nobody on him, so he climbs straight to the inside linebacker. The back presses toward the right guard\'s outside hip.'],
    [0.8, 'Once the nose is moved, the left guard comes off the double-team and climbs to the second linebacker. Coaches call this "deuce to the backer."'],
    [1.3, 'Both linebackers are blocked, the ends are sealed, and the back is through the line before a safety can fill from depth.'],
  ],
  recon: 'Concept illustration. Not a specific 2026 play.'
};

// Compare the same four vertical releases against alternate Cover 3 rules.
// The raised shell study uses this two-high rotation as its starting look.
const C3_BUZZ = {
  ...COVS.C3.a,
  F: [19,13,'zone',MID,21],
  S: [36,13,'zone',31.8,9.4],
  W: [33,5,'zone',42.2,8]
};

function threeVariant(variant) {
  const match = variant === 'match';
  const base = COVS.C3;
  const a = match ? { ...base.a,
    S: [35.6,9,'match','Y',42.2,8],
    N: [16.2,5.4,'match','H',11,8]
  } : C3_BUZZ;
  const name = match ? 'Cover 3 match' : 'Cover 3 buzz';
  const beats = [
    [-.8, match ? base.pre : 'Two safeties start deep. Watch S on the right.'],
    [0, match ? 'N and S read the inside receivers. Watch H and Y pass six yards.' :
      'F rotates to the deep middle. S comes down into the right hook as W widens.'],
    [1.4, match ? 'Both slots went vertical. N and S turn and carry them up the seams. Switch to Cover 3 to compare.' :
      'Three defenders end up deep. The safety inside can now close on a dig.']
  ];
  const coverage = { ...base, name, a, zones:match ? base.zones.slice(0,3) : base.zones };
  return {label:name,scene:buildLab('C3','verts',{coverage,noThrow:true,tEnd:2.2,beats,
    recon:'One illustrated rule set against four verticals. Assignments vary by staff.'})};
}
