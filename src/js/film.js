/* Shared viewing controls. Practice scenes only expose evidence up to the freeze. */
function action(parent, label, fn) {
  const button = hx('button', { type:'button', class:'action' }, parent, label);
  button.onclick = fn;
  return button;
}

// A pause can happen while its answers are still below the fold on a phone.
// Observe the group so all options light up together, once per decision.
const choiceCue = 'IntersectionObserver' in window ? new IntersectionObserver((entries, observer) => {
  for (const {target, intersectionRatio} of entries) {
    if (intersectionRatio < .6 || target.hidden) continue;
    observer.unobserve(target);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || target.querySelector('[aria-pressed=true]')) continue;
    for (const button of target.querySelectorAll(':scope > :is(.action,.opt):enabled')) {
      button.classList.add('choice-glow');
      const clear = () => button.classList.remove('choice-glow');
      button.addEventListener('animationend', clear, {once:true});
      button.addEventListener('animationcancel', clear, {once:true});
    }
  }
}, {threshold:.6, rootMargin:'-56px 0px -12px'}) : null;

function filmTools(B, host, board, svg, ctrl) {
  const deck = hx('div', { class:'deck' }, host);
  const viewport = hx('div', { class:'viewport' }, deck);
  viewport.append(board);
  const transport = hx('div',{class:'transport'},deck);
  if (ctrl) transport.append(ctrl);
  const panel = hx('div',{class:'view-options',id:'options-'+(++UID)},deck);
  const showOptions = open => {
    panel.hidden = !open;
    settings.setAttribute('aria-expanded',String(open));
  };
  const settings = action(transport,'Settings',()=>showOptions(panel.hidden));
  settings.setAttribute('aria-controls',panel.id);
  showOptions(false);
  deck.addEventListener('keydown', e => {
    if (e.key==='Escape' && !panel.hidden) {
      e.preventDefault();
      showOptions(false);
      settings.focus();
    }
  });
  const tools = hx('div', { class:'tools' }, panel);
  if (ctrl) {
    const speed = hx('select',{'aria-label':'Playback speed'},tools);
    for (const [value,label] of [[.25,'¼× speed'],[.5,'½× speed'],[1,'Real time']])
      hx('option',{value},speed,label);
    speed.value = B.speed;
    speed.onchange = () => { B.speed = +speed.value; };
  }
  // The field palette is independent of the page's reading theme.
  const palettes = hx('div',{class:'palettes',role:'group','aria-label':'Field style'},panel);
  const modes = ['Film','Playbook'];
  const selectStyle = name => {
    deck.dataset.surface = name;
    for (const button of palettes.children)
      button.setAttribute('aria-pressed',String(button.textContent===name));
  };
  for (const name of modes) action(palettes,name,()=>selectStyle(name));
  selectStyle('Film');
  const layer = hx('select', {'aria-label':'Diagram layer'}, tools);
  for (const name of ['Coach','Clean','Routes','Coverage','Protection'])
    hx('option', {value:name}, layer, name);
  B.layer = name => { layer.value = board.dataset.layer = name; };
  layer.onchange = () => B.layer(layer.value);
  const crop = action(tools, 'TV crop', () => {
    const tight = B.tight = !B.tight;
    svg.setAttribute('viewBox', tight ? [MID*S-155, B.Y(9), 310, 180].join(' ') : B.fullView);
    crop.textContent = tight ? 'Full field' : 'TV crop';
    if (tight && B.scene.followBall) B.seek(B.t);
  });
  B.follow = () => {
    B.tight = true;
    crop.textContent = 'Full field';
    B.seek(B.t);
  };
  const events = hx('select', {'aria-label':'Jump to play event'}, tools);
  events.onchange = () => {
    if (events.value) { B.pause(); B.seek(+events.value); events.selectedIndex = 0; }
  };
  const caption = hx('div', {class:'live-note'}, deck);
  const modal = hx('dialog', {class:'cinema','aria-label':'Expanded play diagram'}, host);
  const bar = hx('div', {class:'tools'}, modal);
  action(bar, 'Close', () => modal.close());
  action(bar, 'Zoom in', () => board.style.width = Math.min(300,parseInt(board.style.width || '100')+50)+'%');
  action(bar, 'Zoom out', () => board.style.width = Math.max(100,parseInt(board.style.width || '100')-50)+'%');
  const expand = action(transport, 'Expand', () => {
    showOptions(false);
    modal.append(deck);
    expand.hidden = true;
    modal.showModal();
    bar.firstElementChild.focus();
  });
  modal.onclose = () => {
    board.style.width = '';
    host.insertBefore(deck,modal);
    expand.hidden = false;
    expand.focus();
  };
  for (const [button,path] of [
    [settings,'M2 5h4m3 0h9M2 15h9m3 0h4M6 2v6h3V2zM11 12v6h3v-6z'],
    [expand,'M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6']
  ]) {
    button.title = button.textContent;
    button.setAttribute('aria-label',button.title);
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="'+path+'"/></svg>';
  }
  B.resetTools = sc => {
    B.tight = false;
    B.fullView = svg.getAttribute('viewBox');
    crop.textContent = 'TV crop';
    crop.hidden = layer.hidden = !!sc.static;
    B.layer('Coach');
    events.replaceChildren();
    hx('option',{value:''},events,'Jump to…');
    const moments = new Map([[B.t0,'Alignment'],[0,'Snap']]);
    for (const [t,name] of sc.moments || []) moments.set(t,name);
    for (const e of sc.ball || []) if (e.pass) {
      const quick = e.at-e.t < .15;
      moments.set(e.t,quick ? 'Exchange' : 'Release');
      if (!moments.has(e.at)) moments.set(e.at,quick ? 'Handoff' : 'Arrival');
    }
    for (const [t] of sc.beats || []) if (!moments.has(t)) moments.set(t,(t>0?'+':'')+t+'s');
    moments.set(B.t1,'Finish');
    for (const [time,name] of [...moments].sort(([a],[b])=>a-b)) hx('option',{value:time},events,name);
    events.hidden = !!sc.static;
    B.lastNote = null;
    caption.textContent = '';
  };
  B.note = t => {
    if (B.limited) return;
    if (!B.scene.beats) return;
    const beat = B.scene.beats.findLast(b => b[0] <= t+.001);
    if (B.lastNote === beat) return;
    B.lastNote = beat;
    const tmp = document.createElement('div');
    tmp.innerHTML = beat?.[1] || '';
    caption.textContent = tmp.textContent;
    if (!deck.closest('.opening')) markPlayers(caption);
  };
  B.limit = (time, alt, concealBall=false) => {
    B.pause();
    B.limited = time != null;
    B.stop = B.limited ? time : B.t1;
    deck.classList.toggle('blind',B.limited);
    settings.hidden = B.limited;
    if (B.limited) showOptions(false);
    deck.classList.toggle('conceal',concealBall);
    // Start near the line. Reveal the rest of the route after the prediction.
    B.tight = false;
    crop.textContent = 'TV crop';
    const v = B.scene.preview;
    svg.setAttribute('viewBox',B.limited && v
      ? [B.X(v.x0),B.Y(v.y1),B.X(v.x1-v.x0),B.Y(B.scene.view.y0)-B.Y(v.y1)].join(' ')
      : B.fullView);
    svg.setAttribute('aria-label',alt || B.scene.alt || B.scene.title || 'Play diagram');
    if (ctrl) {
      ctrl.hidden = B.stop <= B.t0;
      ctrl.querySelector('input').max = B.stop;
    }
    if (B.limited) { caption.textContent = ''; B.layer('Clean'); }
    else B.layer('Coach');
    B.lastNote = null;
    B.seek(Math.min(B.t,B.stop));
  };
}

const openingRead = {
  scene:sc_boot, showBall:true, exchange:true, keeper:true, focus:true, situation:{down:'1st & 10', spot:'BAL 49', clock:'Q1 10:27'},
  setup:'Baltimore’s first snap of the season. You’re a Colts linebacker, and Derrick Henry is eight yards deep. Wait for him to get up to speed and you’ll have to tackle him in open space. Step forward too soon and you leave a hole behind you.',
  alt:'Jackson turns right as Henry closes on him. The line steps right.',
  intro:['Watch the backfield.', 'Find Lamar Jackson (QB) and Henry (RB) in purple. Follow the ball from the snap. We’ll pause when they meet.'],
  question:['Who keeps the ball?', 'The line steps right. Henry follows. Jackson reaches out with the ball. You have one step to decide.'],
  options:['Jackson','Henry'], correct:0,
  results:['Henry sold the fake.','You spotted the fake.'],
  reveal:'Jackson keeps it. Find the QB in gold. Watch him peel left as Henry draws the Colts right.',
  story(t,mesh,tell) {
    if (t < mesh) tell('Watch their first step.', 'The blockers move right together. Henry comes up behind them.');
    else if (t < 3.3) tell('Watch Jackson go left.', 'Henry keeps running right. As the Colts close in on him, look for Zay Flowers (4) slipping behind them.');
    else if (t < 5.1) tell('Now follow the throw.', 'Jackson lets go. Flowers breaks back toward the left sideline with Justin Walley (27) on his inside shoulder.');
    else if (t < 10.8) tell('One man to beat.', 'Flowers catches it at the 30. Watch him plant his foot near the sideline and cut back inside Walley.');
    else tell('Forty-nine yards.', 'Walley finally catches Flowers at the 2. On the replay, watch how far the deep safety comes forward for a handoff that never happens.');
  }
};

const stretchRead = {
  scene:sc_oz, situation:{game:['BAL','IND'], down:'1st & 10', spot:'IND 32', clock:'Q2 5:12'}, showBall:true,
  setup:'Henry is seven yards deep. The Colts have crowded the line, but two safeties are waiting behind it. Even if Henry breaks through, someone has to get in front of those two.',
  key:'FS', alt:'Henry runs left. Bateman meets the first safety. The other safety, No. 0, is angling across from the right.',
  intro:['Find the last safety.', 'Look for the white square marked 0. Follow his path toward Henry (22). Watch the purple jerseys between them.'],
  question:['Who can get to No. 0?', 'Bateman (7) has taken care of the first safety. Henry is turning outside. Which Raven still has an angle to cut off the second safety?'],
  options:['Moore (17)','Smythe (80)'], correct:0,
  results:['Smythe is behind the play.','You found Moore.'],
  reveal:'Chris Moore (17) started wide right. He’s already ahead of Henry. Watch him run across the safety’s path and leave Henry the sideline.',
  story(t,stop,tell) {
    if (t < 1.1) tell('Look wide right.', 'Find Moore (17) before the handoff. His first steps take him toward the middle.');
    else if (t < stop) tell('Two blocks on the left.', 'Henry turns upfield inside Stanley (79). Bateman (7) meets the first safety.');
    else if (t < 5.4) tell('Here comes Moore.', 'Follow 17 across the field. He gets to the safety just ahead of Henry.');
    else if (t < 7.2) tell('Just enough room.', 'Henry stays outside Moore’s shoulder. The sideline is only a couple of steps away.');
    else tell('Touchdown.', 'Thirty-two yards. On the replay, follow Moore from the right side of the formation to the left pylon.');
  }
};

const choiceRead = {
  scene:sc_choice, situation:{game:['BAL','IND'], down:'2nd & 9', spot:'BAL 46', clock:'Q2 7:04'},
  setup:'Zay Flowers usually has a cornerback in front of him. This time he’s standing beside Lamar Jackson. He has a free release, but a safety upfield is watching for the quick throw.',
  key:'HAU', alt:'Flowers releases left from the backfield. Carlies rushes Jackson and the safety drives toward Flowers.',
  intro:['Watch the safety.', 'Find Flowers (4) beside Jackson (8) and the safety marked S in gold. Watch how much ground the safety covers as Jackson sets to throw.'],
  question:['Where’s the opening?', 'Jackson has shown the ball. A linebacker is closing fast, but the safety has already committed. Where can Flowers find space?'],
  options:['Stop short','Cross behind the safety'], correct:1,
  results:['The safety is closing there.','You saw him commit.'],
  reveal:'Haulcy is racing toward the short throw. Flowers slips behind him as Jackson throws around the linebacker. Follow 4 across midfield.',
  story(t,stop,tell) {
    if (t < stop) tell('Watch the rush.', 'Carlies (LB) has a free run at Jackson. Haulcy (S) is coming down toward Flowers.');
    else if (t < 3.25) tell('A little hesitation.', 'Jackson pumps. Carlies slows for a step. Haulcy runs past the space where Flowers is about to catch the ball.');
    else if (t < 5) tell('Across the horseshoe.', 'Flowers catches it near the Indianapolis 47. Look at the defenders turning to chase him to the right.');
    else if (t < 7.6) tell('Back to the left.', 'Flowers turns upfield and cuts back across the pursuit. Look ahead for Ja’Kobi Lane (6).');
    else if (t < 10.5) tell('One last block.', 'Lane stays with the corner near the left numbers. Watch Flowers slip past the pair and reach for the goal line.');
    else tell('Touchdown.', 'A 54-yard gain on a throw that traveled about seven yards downfield.');
  }
};

const screenRead = {
  scene:sc_screen, situation:{game:['CIN','BAL'], down:'3rd & 9', spot:'CIN 48', clock:'Q1 13:45'}, showBall:true,
  setup:'Third and nine. Tyler Huntley throws to Zay Flowers five yards behind the line. Now he needs fourteen yards just to keep the drive alive. Where can he find that much room?',
  key:'LG', alt:'Hill switches sides. Huntley throws right to Flowers. The left guard, 74, crosses the formation and the right tackle, 70, heads toward the sideline.',
  intro:['Follow the guard.', 'Find John Simpson (74), outlined in gold just left of the center. Watch where he goes as Huntley throws to the right.'],
  question:['Where would you cut?', 'Your tackle (70) has the safety outside. Look at 44 and 27 racing toward the sideline. Do you follow 70 or slip behind your guard (74)?'],
  options:['Keep going wide','Cut back inside'], correct:1,
  results:['Traffic outside.','That’s the cut.'],
  reveal:'Flowers waits for John Simpson (74) to cross his path, then cuts behind him. The faster 44 and 27 chase the screen, the harder it is to turn back.',
  story(t,stop,tell) {
    if (t < 0) tell('The back switches sides.', 'Justice Hill moves to Huntley’s left. Look right for Flowers, a step behind Devontez Walker.');
    else if (t < 2) tell('The line opens up.', 'Huntley gets the ball out as two linemen leave the rush behind. Roger Rosengarten (70) is out in front. John Simpson (74) follows.');
    else if (t < stop) tell('Fourteen yards to go.', 'Flowers catches the screen at his own 47. Look at the white jerseys closing on the right.');
    else if (t < 4.9) tell('Back inside.', 'The defenders keep moving toward the sideline. Flowers cuts behind his guard and heads straight for the first down.');
    else if (t < 7) tell('Past the sticks.', 'Find 38 on the left. He started on the opposite side of the formation and still has an angle on Flowers.');
    else if (t < 9) tell('A race to the line.', 'Flowers bends away to his right. No. 38 is running out of room to catch him.');
    else tell('Touchdown.', 'A 48-yard score, with 53 yards after the catch. On the replay, follow 74 from the left side of the line to the spot where Flowers cuts.');
  }
};

const goalRead = {
  scene:sc_arc, keeper:true, situation:{game:['BAL','IND'], down:'2nd & 5', spot:'IND 5', clock:'Q1 8:25'},
  setup:'Back to Baltimore’s opening drive. Five yards to the end zone. This time you’re Lamar Jackson. Your left tackle has lined up on the right, and the defender on your left has a clear path into the backfield.',
  key:'KEY', alt:'Arden Key comes in from the left edge toward Henry as Smythe crosses behind the line.',
  intro:['Find the end marked E.', 'That’s Arden Key. You’re holding the ball out for Derrick Henry (22). Key’s first two steps will tell you whether to let go.'],
  question:['Give or keep?', 'Key has crossed the line and turned toward Henry. Your tight end (80) is crossing behind the line. Where do you want the ball?'],
  options:['Give to Henry','Keep left'], correct:1,
  results:['Key is waiting for Henry.','You read Key.'],
  reveal:'Jackson (8) pulls the ball back. Watch 80 now. If he can reach the cornerback (1), Jackson has a lane to the pylon.',
  story(t,stop,tell) {
    if (t < stop) tell('Read the end.', 'Watch Key step toward Henry as 80 crosses the formation.');
    else if (t < 3.1) tell('Follow the block.', 'Key tackles Henry. Smythe (80) loops around them to take on Gardner (1).');
    else if (t < 4.65) tell('Race to the corner.', 'The safety (25) has to get all the way across. Jackson turns upfield.');
    else tell('Touchdown.', 'Five yards on the scoresheet. Jackson ran more than twenty yards sideways to find them.');
  }
};

const pickRead = {
  scene:sc_pick, situation:{game:['TEN','BAL'], down:'1st & 10', spot:'BAL 43', clock:'Q1 14:18'}, showBall:true,
  setup:'Tennessee is already in Baltimore territory on its second play. Cam Ward turns to fake the handoff. By the time he looks downfield again, Mike Green is coming around his left tackle.',
  key:'RB', alt:'Green closes from the left. Pollard releases into the middle, underneath the linebackers.',
  intro:['Find the easy throw.', 'Watch Tony Pollard, the white 20 in gold. Follow him after the fake. Who’s waiting for him in the middle?'],
  question:['Who can close on Pollard?', 'Green (15) is a step from Ward. Pollard is just past the blue line. Which Raven has the shortest path to the ball if Ward dumps it off?'],
  options:['Simpson (32)','Starks (24)'], correct:0,
  results:['Starks is farther outside.','You found Simpson.'],
  reveal:'Trenton Simpson (32) is coming downhill directly behind Pollard. Keep your eyes on the space between them as the pass arrives.',
  story(t,stop,tell) {
    if (t < 1.8) tell('Watch the fake.', 'Ward turns to Pollard. Green is already working around the left tackle.');
    else if (t < stop) tell('The pocket closes.', 'Pollard slips into the middle. Simpson has room to see both the back and the quarterback.');
    else if (t < 4.85) tell('Watch Pollard’s hands.', 'Green reaches Ward as the ball comes out. The pass is about to change direction.');
    else if (t < 7.25) tell('Interception.', 'The ball glances off Pollard’s hands. Simpson catches it at the Baltimore 39 and turns toward the left sideline.');
    else if (t < 9.25) tell('Back across midfield.', 'Look for 51. Tennessee’s center started the play snapping the ball. Now he’s chasing the man who caught it.');
    else tell('A 24-yard return.', 'Austin Schlottmann forces Simpson out at the Tennessee 37. Baltimore’s offense starts in scoring range.');
  }
};

const londonRead = {
  scene:sc_rush3, situation:{game:['BAL','ATL'], down:'3rd & 3', spot:'ATL 29', clock:'Q2 6:30'}, showBall:true,
  setup:'Atlanta needs just three yards. Baltimore sends three men after Michael Penix Jr. That leaves eight to cover five receivers. How far can Drake London get before someone cuts him off?',
  key:'DL', alt:'London (5) starts on the left and crosses the right hash. Wiggins (2) follows. Hamilton (14) is nearer the line and Starks (24) is deeper in the middle.',
  intro:['Follow the white 5.', 'Start on the left with London. As he crosses, find Nate Wiggins behind him and Kyle Hamilton coming from the other side.'],
  question:['Where’s the opening?', 'Wiggins is at London’s shoulder. Hamilton is underneath him, closer to the line. Malaki Starks is deep in the middle. Where would you lead London?'],
  options:['Toward the middle','Toward the right sideline'], correct:1,
  results:['Starks is waiting inside.','There’s room outside.'],
  reveal:'Watch the patch of grass beyond Hamilton, near the right sideline. Can Wiggins reach a throw over his shoulder?',
  story(t,stop,tell) {
    if (t < stop) tell('Five against three.', 'With five linemen blocking three rushers, Penix can wait for London to cross the field.');
    else if (t < 4.95) tell('Over Hamilton.', 'Penix leads London toward the boundary. Wiggins is close enough to reach for the ball.');
    else if (t < 5.85) tell('Just out of reach.', 'London brings it in near midfield. Starks is closing from inside.');
    else tell('Three yards needed. 25 gained.', 'London steps out at the Baltimore 46. Eight defenders were back, but the throw got beyond Hamilton before Starks could get across.');
  }
};

const higginsRead = {
  scene:sc_higgins, situation:{game:['CIN','BAL'], down:'2nd & 6', spot:'CIN 33', clock:'Q4 12:52'}, showBall:true,
  setup:'Cincinnati leads 14–13. Watch the fourth rusher, Trenton Simpson (32), dive at Joe Burrow. Then find the white 5 again. This time it’s Tee Higgins, who starts wide left.',
  key:'TH', alt:'Burrow steps past Simpson and moves left. Higgins has come in from the left and is crossing midfield with Humphrey close by.',
  intro:['Stay with Higgins.', 'When Burrow slips away, look upfield. Which way is Higgins moving compared with his quarterback?'],
  question:['Keep crossing?', 'Burrow is running left. Higgins is heading right across midfield with Marlon Humphrey on his heels. Which way can Higgins go to give Burrow a shorter throw?'],
  options:['Bend back left','Keep going right'], correct:0,
  results:['That stretches the throw.','Back toward Burrow.'],
  reveal:'Higgins turns upfield, then bends left. Watch the space open between 5 and 44 as Humphrey has to turn too.',
  story(t,stop,tell) {
    if (t < 2.7) tell('A late rush.', 'Trey Hendrickson drops away from the line. Simpson loops around the other side.');
    else if (t < stop) tell('Burrow escapes.', 'Simpson dives past. Burrow heads left while Higgins crosses midfield to the right.');
    else if (t < 6.85) tell('Back toward the throw.', 'Higgins bends left. Burrow throws on the move and Humphrey has to chase back across the field.');
    else if (t < 8.15) tell('At the Baltimore 39.', 'Humphrey gets his arms around Higgins. Can he hold on?');
    else if (t < 10.6) tell('Higgins pulls free.', 'Keyon Martin and Kyle Hamilton are coming from opposite sides.');
    else tell('A 44-yard gain.', 'Martin and Hamilton bring Higgins down at the 23. The first 28 yards came through the air. The last 16 came after the catch.');
  }
};

const stripRead = {
  scene:sc_strip, situation:{game:['TEN','BAL'], down:'2nd & 10', spot:'TEN 30', clock:'Q2 0:46'}, showBall:true,
  setup:'Forty-six seconds before halftime. Watch the two players wearing 14. Tennessee’s Carnell Tate is the white circle on the left. Baltimore’s Kyle Hamilton is the purple square on the right.',
  key:'TATE', alt:'Tate crosses to the right, past Hawkins. Hamilton trails the catch and Starks is deeper near the sideline.',
  intro:['Follow the white 14.', 'Tate has the whole field to cross. Watch the safety marked S as Ward throws toward the right sideline.'],
  question:['Who’s still ahead?', 'Hawkins tried to cut in front of the pass. Tate has it and Hamilton is chasing. Which Raven can meet Tate farther down the sideline?'],
  options:['Hawkins (S)','Starks (24)'], correct:1,
  results:['Hawkins is trailing now.','You spotted Starks.'],
  reveal:'Starks (24) is turning back toward Tate. Watch the purple 14 close from behind while Starks comes the other way.',
  story(t,stop,tell) {
    if (t < 3.75) tell('Two paths converge.', 'Tate crosses the field. Hawkins comes down from deep in the middle.');
    else if (t < stop) tell('A step too late.', 'Hawkins tries to get between Ward and Tate. The ball passes him near midfield.');
    else if (t < 8.2) tell('Keep chasing.', 'Hamilton is gaining on Tate from behind. Starks is coming back toward the ball.');
    else if (t < 8.8) tell('Ball loose.', 'Hamilton punches the ball out at the Baltimore 37.');
    else tell('Baltimore ball.', 'Tate gained 33 yards before Hamilton knocked the ball loose. Starks recovers two yards farther downfield at the 35.');
  }
};

const fadeRead = {
  scene:sc_fade, situation:{game:['BAL','DAL'], down:'1st & Goal', spot:'BAL 2', clock:'Q4 0:23'}, showBall:true,
  setup:'Baltimore leads 31–28. A pass interference call against Nate Wiggins just gave Dallas the ball at the two. Now he faces the only wide receiver on the field, George Pickens.',
  key:'MS', alt:'Pickens (3) and Wiggins (2) are on the right. Malaki Starks (24) is moving inside toward the linemen.',
  intro:['Find the nearest safety.', 'Find Malaki Starks (24), the safety closest to Pickens (3). As Dak Prescott takes the snap, watch which way Starks steps.'],
  question:['Can Starks get there?', 'Prescott is about to throw to the back right corner. Look at how much ground separates Starks from Pickens. Who can play the ball?'],
  options:['Both defenders','Wiggins alone'], correct:1,
  results:['Too far for Starks.','It’s one on one.'],
  reveal:'Starks has stepped inside toward the linemen. Wiggins has to run with Pickens all the way to the back pylon. Watch the space between them as the ball comes down.',
  story(t,stop,tell) {
    if (t < stop) tell('Find the nearest safety.', 'Watch the first steps of Starks (24) as the back comes forward.');
    else if (t < 2.7) tell('Over the rush.', 'Prescott lifts the ball over Zion Young (9). Wiggins is still within reach of Pickens.');
    else tell('Wiggins breaks it up.', 'Pickens reaches for the fade in the back corner. Wiggins gets a hand in. Twenty seconds left.');
  }
};

const outRead = {
  scene:sc_out, situation:{game:['BAL','DAL'], down:'3rd & Goal', spot:'BAL 5', clock:'Q4 0:14'}, showBall:true,
  setup:'A false start costs Dallas five yards. Prescott scrambles for two and Dallas spends its last timeout. A tackle in bounds could cost the Cowboys their tying kick. On the right, Pickens is facing Wiggins again.',
  key:'GP', alt:'Pickens (3) runs at Wiggins (2) on the right. They reach the goal line together as Prescott sets to throw.',
  intro:['Same two players.', 'Last time, Pickens took Wiggins deep into the end zone. Watch how much room Wiggins gives him as they approach the goal line this time.'],
  question:['Which pylon now?', 'Wiggins is a step deeper. If you’re Pickens, where can you turn to put space between you and the cornerback?'],
  options:['Front pylon','Back pylon'], correct:0,
  results:['Wiggins has depth.','There’s room in front.'],
  reveal:'Pickens can cut toward the sideline just across the goal line. Watch Prescott’s release, then watch when the gap opens.',
  story(t,stop,tell) {
    if (t < stop) tell('Same two players.', 'Follow Pickens (3) up to the goal line. Wiggins (2) stays a step ahead.');
    else if (t < 2.15) tell('The ball is leaving.', 'Prescott has to decide before he can see how much room Pickens will have.');
    else tell('The throw is gone.', 'Pickens separates on the quick out, but Prescott has already thrown it away. The clock stops at ten seconds. Dallas can kick.');
  }
};

const driveRead = {
  scene:sc_drive, situation:{game:['BAL','DAL'], down:'1st & 10', spot:'BAL 35', clock:'Q4 0:07'}, showBall:true,
  setup:'Brandon Aubrey ties it at 31. The kickoff goes for a touchback. Baltimore has seven seconds, one timeout and a long way to go for a field goal. You’re Lamar Jackson. Where can you put the ball?',
  key:'ZF', alt:'Jackson slides to his right. Walker (81) heads for the left sideline. Flowers (4) has passed midfield with a defender outside him.',
  intro:['Find Flowers in the slot.', 'Zay Flowers (4) starts between Mark Andrews (89) and Rashod Bateman (7). Follow him past midfield, then find the deepest defender.'],
  question:['Does he need the sideline?', 'Devontez Walker (81) is heading for the sideline. Flowers has room inside, underneath the deep safety. Can you afford to throw there?'],
  options:['Only the sideline','The middle works'], correct:1,
  results:['One timeout left.','You can stop the clock.'],
  reveal:'Baltimore saved its last timeout. Watch how early Jackson throws. Every step Flowers takes after the catch would cost time.',
  story(t,stop,tell) {
    if (t < stop) tell('Find Flowers in the slot.', 'Andrews crosses first. Flowers runs deeper, with Reddy Steward (27) on his outside shoulder.');
    else if (t < 5.05) tell('Between the defenders.', 'Jackson throws before Flowers reaches the middle. The ball passes over 13 and drops in front of 11.');
    else if (t < 5.95) tell('Down at the Dallas 38.', 'Flowers makes the catch for 27 yards. Now someone has to stop the clock.');
    else tell('One second left.', 'Jackson calls the timeout himself. Tyler Loop has a chance from 56 yards.');
  }
};

const pressureRead = {
  scene:sc_pressure, situation:{game:['BAL','IND'], down:'2nd & 8', spot:'BAL 31', clock:'Q1 12:40'},
  setup:'Indianapolis has sent all five receivers out wide. Daniel Jones is alone in the backfield. You’re his right tackle, and a safety is creeping toward the gap on your inside shoulder.',
  key:'RT', alt:'The right tackle steps inside toward Hamilton (14). Robinson (95) is outside the tackle.',
  intro:['Watch the right tackle.', 'Find RT in white. Tavius Robinson (95) is outside you. Kyle Hamilton (14) is walking down. Watch where your first step takes you.'],
  question:['Who comes free?', 'You’ve turned toward the guard. Jones is still dropping back, and there’s no running back to help you. Who can get to him untouched?'],
  options:['Hamilton (14)','Robinson (95)'], correct:1,
  results:['Hamilton draws the block.','You spotted the open edge.'],
  reveal:'Robinson (95) has a straight run at Jones. Now find 96 on the other side. Watch what he does as Jones starts to throw.',
  story(t,stop,tell) {
    if (t < stop) tell('Two threats, one tackle.', 'Watch Hamilton (14) attack the gap inside the right tackle.');
    else if (t < 2.25) tell('Watch 96.', 'As Robinson closes on Jones, Broderick Washington backs away from the guard and into the throwing lane.');
    else tell('Incomplete.', 'Robinson hits Jones. Washington knocks down the pass. Hamilton took Washington’s place in the rush, so Baltimore still sent only four.');
  }
};

function filmRead(host,read) {
  const {scene} = read;
  host.className = 'fig opening';
  markPlayers(hx('p',{class:'setup'},host,read.setup));
  const grid = hx('div',{class:'fig-grid'},host);
  const left = hx('div',null,grid);
  const prompt = hx('div',{class:'prompt'},grid);
  const {game,down,spot,clock} = read.situation;
  const line = hx('div',{class:'kicker'},prompt);
  if (game) {
    const [away,home] = game;
    const matchup = hx('span',{class:'matchup'},line);
    hx('span',{'data-team':away},matchup,away);
    matchup.append(' at ');
    hx('span',{'data-team':home},matchup,home);
  }
  hx('strong',null,line,down);
  line.append(' · ');
  hx('span',{class:'spot'},line,spot);
  line.append(' · ',clock);
  const story = hx('div',{'aria-live':'polite','aria-atomic':'true'},prompt);
  const heading = hx('h2',null,story);
  const copy = hx('p',null,story);
  const choices = hx('div',{class:'tools',hidden:''},prompt);
  // An answer may appear under the pointer left on Play. Keep both neutral
  // until the reader actually moves the pointer over a choice.
  choices.onpointermove = () => choices.classList.add('pointing');
  choices.onpointerleave = () => choices.classList.remove('pointing');
  const review = hx('details',{class:'snap-review',hidden:''},host);
  hx('summary',null,review,'Play-by-play, players and sources');
  const B = Board(left,scene,{noAuto:true,beatsHost:review});
  review.append(left.querySelector('.cast'),left.querySelector('.recon'));
  const stop = scene.moments[0][0];
  const deck = left.querySelector('.deck');
  const play = deck.querySelector('.btn');
  let answered = false, result, lastCopy;
  const primary = action(prompt,'Play the snap',()=>{
    if (B.playing) return B.pause();
    if (answered) play.focus({preventScroll:true});
    B.play();
  });
  if (read.key) B.P[read.key].g.classList.add('read-key');
  if (read.focus) {
    const focus = hx('select',{'aria-label':'Highlight players'},deck.querySelector('.view-options .tools'));
    for (const [label,ids] of [['All players',''],['Henry','RB'],['Run reaction','M W SL FS'],['Flowers vs. Walley','X LC']])
      hx('option',{value:ids},focus,label);
    focus.onchange = () => {
      const ids = focus.value.split(' ');
      for (const [id,p] of Object.entries(B.P)) p.g.style.opacity = !focus.value || ids.includes(id) ? 1 : .28;
    };
  }
  const dialog = left.querySelector('dialog');
  // Keep the question accessible when the diagram is expanded.
  dialog.addEventListener('toggle',()=>{
    if (dialog.open) dialog.append(prompt);
    else grid.append(prompt);
  });
  function tell(title,text) {
    if (heading.textContent === title && lastCopy === text) return;
    heading.textContent = title;
    lastCopy = text;
    copy.textContent = text;
    markPlayers(copy);
  }
  // Both playback buttons operate the same board, including after a scrub.
  function syncPrimary() {
    const label = answered ? 'Continue the play' : B.playing ? 'Pause' :
      B.t > B.t0 ? 'Resume' : 'Play the snap';
    if (primary.textContent !== label) primary.textContent = label;
    primary.classList.toggle('playing',B.playing);
  }
  B.onPlaybackChange = syncPrimary;
  B.onSeek = t => {
    const frozen = t >= stop && B.limited;
    // Leave the snap visible. At the mesh, show the ball between both
    // players until the reader answers, without revealing the keeper.
    if (read.exchange && B.limited && !answered && t > stop-.3) {
      const u = (t-stop+.3)/.3;
      const ball = ballAt(scene,B.P,t);
      const [qx,qy] = B.P.QB.pos, [rx,ry] = B.P.RB.pos;
      B.ballEl.setAttribute('cx',B.X(ball.x + u*((qx+rx)/2-ball.x)));
      B.ballEl.setAttribute('cy',B.Y(ball.y + u*((qy+ry)/2-ball.y)));
    }
    choices.hidden = !frozen || answered;
    if (!choices.hidden && primary.matches(':focus-visible')) {
      choices.firstElementChild.focus({preventScroll:true});
    }
    primary.hidden = !B.limited || !choices.hidden;
    if (!primary.hidden && !B.playing) syncPrimary();
    B.P.QB.g.classList.toggle('keeper',frozen && answered && read.keeper === true);
    if (B.limited) {
      if (!frozen) tell(...read.intro);
      else if (answered) tell(result,read.reveal);
      else tell(...read.question);
      return;
    }
    read.story(t,stop,tell);
  };
  B.limit(stop,read.alt,!read.showBall);
  for (const [index,label] of read.options.entries()) {
    action(choices,label,()=>{
      answered = true;
      choiceCue?.unobserve(choices);
      result = read.results[Number(index===read.correct)];
      host.dispatchEvent(new Event('film-answer'));
      deck.classList.remove('conceal');
      B.seek(B.t);
      primary.focus({preventScroll:true});
    });
  }
  choiceCue?.observe(choices);
  // Leave the freeze, camera and timeline intact until the reader resumes.
  B.beforePlay = () => {
    if (!answered || !B.limited) return;
    B.limit(null);
    B.layer('Clean');
    if (scene.preview) B.follow();
    review.hidden = false;
  };
}

const evidence = [
  'One back behind the quarterback. Y and U are tight ends on the right. X and Z split wide.',
  'A safety is 14 yards deep in the middle. The other defensive backs are within six yards of the line.',
  'H crosses from left to right. The nickel moves from the left slot toward the right with him.',
  'Eight defenders near the line, two corners close to the wideouts and one deep safety.',
  'Five defenders crowd the line, including a linebacker in each A-gap. A safety is six yards deep.',
  'All five offensive linemen have retreated from the blue line.',
  'Both corners retreat downfield. One safety stays deep in the middle. Four defenders spread underneath.'
];
// Repeat a skill with a different formation or response, outside the score.
const variants = {
  1: ()=>({scene:persScene('21'),ans:2,evidence:'A fullback and tailback are stacked behind the quarterback. Y is attached on the right.',
    explain:'Two backs and one tight end make 21. Count the fullback even when he lines up directly behind the quarterback.'}),
  2: ()=>({scene:buildLab('C2','mesh'),ans:0,evidence:'Two defenders align 13 yards deep, one on each side.',
    explain:'Two safeties split the deep field. The corners stay short after the snap, confirming Cover 2 in this example.'}),
  3: ()=>({scene:sc_q_empty,ans:1,
    q:'The back splits out and W follows. You lean man. What would make you reconsider after the snap?',
    opts:['W follows the back all the way inside','W stays outside and a teammate takes the back','A lineman rushes','The quarterback drops back'],
    evidence:'The back has split out between Y and Z. The linebacker W has moved out with him.',
    explain:'The back cuts inside. W stays in the flat, the safety picks up the back and three defenders split the deep field. The first clue favored man. This time the defense plays Cover 3.'}),
  6: ()=>({scene:lineScene('run'),ans:0,opts:['Run: the guards step forward and right','Pass: both tackles retreat','Screen: the line releases after a pass set'],
    evidence:'The guards cross the blue line and move right.',
    explain:'Forward steps in the same direction suggest zone blocking. Play-action can copy these steps, so check the exchange next.'}),
  7: ()=>({scene:buildLab('C2','verts',{noThrow:true,tEnd:2.2}),ans:1,
    evidence:'Both safeties are deep. The corners stay close to the flats as the wideouts pass them.',
    explain:'Both safeties gain depth while the corners stay short. In this spot-drop Cover 2, the corners are protecting the flats.'})
};
const firstAttempts = new Map();
function shuffle(values) {
  const arr = [...values];
  for (let i=arr.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
  return arr;
}
function mountQuiz(host,q,n,total) {
  host.className = 'quiz';
  hx('div',{class:'qn'},host,'Read '+n+' of '+total+' · '+q.kind);
  const question = hx('h5',null,host,q.q);
  const grid = hx('div',{class:'fig-grid'},host);
  const left = hx('div',null,grid), right = hx('div',null,grid);
  const opts = hx('div',{class:'opts'},right);
  const ans = hx('div',{class:'answer',role:'status'},right);
  hx('div',{class:'score'},right);
  const follow = hx('div',{class:'tools'},right);
  const beats = hx('div',null,right);
  const B = Board(left,q.scene,{noAuto:true,static:q.scene.static,beatsHost:beats});
  const original = q;
  function reset() {
    question.textContent = q.q;
    if (B.scene !== q.scene) B.setScene(q.scene);
    B.limit(q.freeze ?? 0,q.evidence || evidence[n-1]);
    B.seek(B.stop);
    beats.hidden = true;
    opts.replaceChildren(); ans.replaceChildren(); follow.replaceChildren();
    if (n===3) action(follow,'Replay motion',()=>{ B.pause(); B.seek(B.t0); B.play(); });
    const buttons = shuffle(q.opts.keys()).map((idx,i)=>{
      const b = hx('button',{type:'button',class:'opt'},opts,'<span class="k">'+'ABCD'[i]+'</span><span>'+q.opts[idx]+'</span>');
      b.onclick = ()=>{
        const ok = idx===q.ans;
        if (!firstAttempts.has(n)) firstAttempts.set(n,ok);
        for (const entry of buttons) {
          entry.b.disabled = true;
          if (entry.idx===q.ans) entry.b.classList.add('right');
        }
        if (!ok) b.classList.add('wrong');
        ans.innerHTML = (ok?'<b class="r">Correct.</b> ':'<b class="x">Look again.</b> ')+q.explain;
        initTerms(ans);
        const summary = [...firstAttempts.values()].filter(Boolean).length+' correct · '+firstAttempts.size+' first attempts';
        document.querySelectorAll('.score').forEach(el=>el.textContent=summary);
        B.limit(null);
        beats.hidden = false;
        follow.replaceChildren();
        action(follow,'Try again',()=>{ reset(); opts.firstChild.focus(); });
        if (variants[n]) action(follow,'Different look',()=>{
          q = q===original ? {...original,...variants[n]()} : original;
          reset();
          opts.firstChild.focus();
        });
        hx('a',{href:n<total?'#q'+(n+1):'#lab'},follow,n<total?'Next read →':'Try the lab →');
        if (!q.scene.static) { B.seek(RM ? q.freeze : B.t0); if (!RM) B.play(); }
      };
      return {idx,b};
    });
    choiceCue?.observe(opts);
  }
  reset();
}

// Measure distances on the drawn field, including the small offsets for legibility.
// They illustrate spacing, not tracking data or a predicted completion probability.
function spacing(scene, id, t, rushOnly=false) {
  const pos = p => posAt(p.kf,t);
  const [x,y] = pos(scene.players.find(p=>p.id===id));
  const candidates = scene.players.filter(p=>p.side==='def' && (!rushOnly || p.kind==='rush'));
  return candidates.map(p=>{
    const [dx,dy] = pos(p);
    return {id:p.id, gap:Math.hypot(dx-x,dy-y)};
  }).sort((a,b)=>a.gap-b.gap)[0];
}

function quarterback(host, current) {
  const panel = hx('section',{class:'drill','aria-label':'Quarterback practice'});
  host.querySelector('.fig-head').after(panel);
  const toolbar = hx('div',{class:'tools'},panel);
  const game = hx('div',{class:'fig-grid'},panel);
  const left = hx('div',null,game), right = hx('div',null,game);
  const status = hx('div',{role:'status'},right);
  const choices = hx('div',{class:'tools'},right);
  let B, coverage, concept, read, lastCoverage;
  const targets = ['X','H','Y','Z','RB'];
  function menu() {
    B?.pause();
    if (B) B.onSeek=null;
    choiceCue?.unobserve(choices);
    host.classList.remove('practicing');
    game.hidden = true;
    toolbar.replaceChildren();
    action(toolbar,'Try a blind read',()=>start(current()));
    hx('span',null,toolbar,'Choose an offensive call below, then face a hidden defense.');
  }
  function start(route) {
    concept=route;
    coverage=shuffle(Object.keys(COVS).filter(k=>k!==lastCoverage))[0];
    lastCoverage=coverage;
    const time=VERDICT[concept][coverage][2];
    host.classList.add('practicing');
    game.hidden=false;
    toolbar.replaceChildren();
    hx('b',null,toolbar,ROUTES[concept].name+' · Blind read');
    action(toolbar,'Return to lab',menu);
    // Keep every assignment live long enough to inspect the throwing window.
    const film=buildLab(coverage,concept,{noThrow:true,tEnd:3.2});
    if (B) B.setScene(film);
    else B=Board(left,film,{noAuto:true});
    const deep = film.players.filter(p=>p.side==='def' && p.y>10);
    const corners=film.players.filter(p=>p.lab==='CB').map(p=>Math.round(p.y));
    B.limit(B.t0,deep.length+' defenders more than ten yards deep. Corner depths in yards, left to right, '+corners.join(' and ')+'. '+ROUTES[concept].idea);
    status.innerHTML='<h5>What do you expect?</h5><p>'+ROUTES[concept].idea+'</p><p>Read the safeties and corners. Pick a coverage to see the snap.</p>';
    choices.hidden=false;
    choices.replaceChildren();
    for (const [k,c] of Object.entries(COVS)) action(choices,c.name,()=>{
      choiceCue?.unobserve(choices);
      read=k;
      B.limit(time,'Watch the defenders through the release. '+COVS[coverage].tell);
      status.innerHTML='<h5>Where would you throw?</h5><p>Watch to the pause or scrub to the release. Choose a target at '+time.toFixed(2)+' seconds.</p>';
      choices.replaceChildren();
      B.onSeek=t=>{
        // Rewinding hides the same decision. Don't replay the cue on each scrub.
        choices.hidden=t<time;
        if (choices.hidden || choices.childElementCount) return;
        for (const id of targets) action(choices,id,()=>review(film,id,time));
        choiceCue?.observe(choices);
      };
      if (RM) B.seek(time); else B.play();
    });
    choiceCue?.observe(choices);
  }
  function review(film,id,time) {
    choiceCue?.unobserve(choices);
    B.onSeek=null;
    const c=COVS[coverage], v=VERDICT[concept][coverage];
    const nearest=spacing(film,id,time), pressure=spacing(film,'QB',time,true);
    const other=targets.filter(k=>k!==id).map(k=>({k,...spacing(film,k,time)})).sort((a,b)=>b.gap-a.gap)[0];
    const windows=[];
    for (let i=5;i<=32;i++) {
      if (spacing(film,id,i/10).gap<3) continue;
      if (windows.at(-1)?.end===i-1) windows.at(-1).end=i;
      else windows.push({start:i,end:i});
    }
    const intervals=windows.map(w=>(w.start/10).toFixed(1)+'–'+(w.end/10).toFixed(1)+'s').join(', ');
    status.innerHTML='<h5>'+c.name+' · '+(read===coverage?'You read it':'You called '+COVS[read].name)+'</h5><p>'+c.tell+'</p>'+
      '<p><b>Your throw to '+id+'</b> · '+nearest.id+' was '+nearest.gap.toFixed(1)+' yards away at release. The closest rusher was '+pressure.gap.toFixed(1)+' yards from the QB. Compare '+other.k+' at '+other.gap.toFixed(1)+' yards of space.</p>'+
      '<p class="recon">At least 3 yards of space for '+id+' between 0.5 and 3.2 seconds in a no-throw replay: '+(intervals||'none')+'. Marker distances are illustrative. They ignore throwing lanes, leverage and ball travel.</p>'+
      '<p><b>Coach’s read · '+v[1]+'</b> '+v[4]+'</p>';
    choices.replaceChildren();
    function show(k) {
      const sc=buildLab(coverage,concept,{target:k});
      sc.beats=[[0,c.tell],[time,'Release to '+k+'. Watch the nearest defender close.']];
      sc.moments=[[time,'Decision']];
      sc.recon='Illustrative throw to '+k+'. The ball follows the chosen receiver regardless of whether a catch is likely.';
      B.setScene(sc,time);
      if (!RM) B.play();
    }
    show(id);
    action(choices,'My throw · '+id,()=>show(id));
    if (v[1]!==id) action(choices,'Coach’s throw · '+v[1],()=>show(v[1]));
    action(choices,'New defense',()=>start(concept));
  }
  menu();
}

// Pocket-sized diagrams show the defining breaks. Space the paths for print
// legibility, especially the two crossers in Mesh and the short turn in Smash.
const conceptSketches = {
  smash: [
    ['2', [[49,84],[49,50],[100,19],[131,9]]],
    ['1', [[131,84],[131,55],[117,65]]]
  ],
  flood: [
    ['1', [[140,79],[140,9]]],
    ['2', [[75,79],[75,55],[109,39],[163,34]]],
    ['RB',[[17,88],[40,76],[67,66],[124,66]]]
  ],
  mesh: [
    ['2', [[43,84],[43,54],[90,44],[162,37]]],
    ['2', [[137,84],[137,57],[90,44],[18,37]]]
  ],
  'four-verts': [
    ['1', [[18,84],[18,9]]],
    ['2', [[57,84],[57,63],[69,9]]],
    ['2', [[123,84],[123,63],[111,9]]],
    ['1', [[162,84],[162,9]]]
  ],
  dagger: [
    ['2', [[80,84],[80,63],[67,9]]],
    ['1', [[145,84],[145,43],[35,39]]]
  ]
};

function conceptSketch(key, numbered = false) {
  // The adjacent route description is the text equivalent in both places.
  const svg=sv('svg',{class:'sketch','aria-hidden':'true',viewBox:numbered?'0 0 180 114':'0 0 180 98'});
  for (const [label,points] of conceptSketches[key]) {
    const [x,y]=points[0], [u,v]=points.at(-1), [a,b]=points.at(-2);
    sv('polyline',{points:points.join(' ')},svg);
    sv('circle',{cx:x,cy:y,r:3.6},svg);
    sv('path',{d:'M-7 -4.5 L0 0 L-7 4.5',transform:'translate('+u+' '+v+') rotate('+Math.atan2(v-b,u-a)*180/Math.PI+')'},svg);
    if (numbered) sv('text',{x,y:y+19,'text-anchor':'middle'},svg).textContent=label;
  }
  return svg;
}
