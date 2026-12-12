// The snapshot is bundled by build.mjs. Only expand short names used in this guide.
// In particular, Jones in the Indianapolis film is the opposing quarterback.
const playerNames = new Map();
for (const name of Object.keys(ROSTER)) {
  playerNames.set(name,name);
  playerNames.set(name.replace(/ Jr\.$/,''),name);
}
for (const name of [
  'Lamar Jackson','Derrick Henry','Zay Flowers','Mark Andrews','Rashod Bateman',
  'Kyle Hamilton','Malaki Starks','Jaylinn Hawkins','Mike Green','Trey Hendrickson',
  'Tavius Robinson','Trenton Simpson','Chris Moore','Durham Smythe','Matt Hibner',
  'Ronnie Stanley',"Ja'Kobi Lane",'Tyler Huntley','Tyler Loop','Ryan Eckley',
  'Calais Campbell','Roquan Smith','Nate Wiggins','Marlon Humphrey'
]) if (ROSTER[name]) playerNames.set(name.split(' ').pop(),name);
playerNames.set('Lamar','Lamar Jackson');
playerNames.set('Matthew Hibner','Matt Hibner');
playerNames.set('Washington','Broderick Washington Jr.');
const namePattern = new RegExp('\\b(' + [...playerNames.keys()].sort((a,b)=>b.length-a.length)
  .map(name=>name.replaceAll('.','\\.').replaceAll("'", "['’]")).join('|') +
  ")(?![\\w-])([’']s|[’'](?!\\w))?(?: \\((\\d{1,2})\\))?",'g');

function markPlayers(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('button,a,svg,.g,.player,.t,.cast b,#sources,#toc')) nodes.push(node);
  }
  for (const node of nodes) {
    const text = node.data;
    let offset = 0;
    const out = document.createDocumentFragment();
    for (const m of text.matchAll(namePattern)) {
      const name = playerNames.get(m[1].replaceAll('’',"'"));
      const number = ROSTER[name]?.number;
      if (number == null || (m[3] && Number(m[3]) !== number)) continue;
      out.append(text.slice(offset,m.index));
      const ref = hx('button',{type:'button',class:'player','data-player':name,
        'aria-label':name+', number '+number,'aria-expanded':'false'},out);
      ref.textContent = m[1]+(m[2]||'');
      hx('span',{class:'jersey','aria-hidden':'true'},ref,String(number));
      offset = m.index+m[0].length;
    }
    if (offset) {
      out.append(text.slice(offset));
      node.replaceWith(out);
    }
  }
}

const positions = {QB:'Quarterback', RB:'Running back', FB:'Fullback', WR:'Wide receiver',
  TE:'Tight end', OT:'Offensive tackle', T:'Tackle', C:'Center', G:'Guard', 'G/T':'Guard / tackle',
  OL:'Offensive line', DL:'Defensive line', NT:'Nose tackle', ILB:'Inside linebacker',
  OLB:'Outside linebacker', LB:'Linebacker', CB:'Cornerback', S:'Safety', SAF:'Safety',
  LS:'Long snapper', K:'Kicker', P:'Punter'};

function playerCards() {
  const card = hx('aside',{id:'player-card',role:'tooltip',hidden:''},document.body);
  const photo = hx('img',{alt:'',width:80,height:80},card);
  const identity = hx('div',{class:'identity'},card);
  const position = hx('div',{class:'position'},identity);
  const name = hx('strong',null,identity);
  const facts = hx('dl',null,card);
  const [age,exp,college] = ['Age','Exp','College'].map(label=>{
    const item = hx('div',null,facts);
    hx('dt',null,item,label);
    return hx('dd',null,item);
  });
  let active, pinned, timer, anchor;
  function hide() {
    clearTimeout(timer);
    if (!active) return;
    active.removeAttribute('aria-describedby');
    active.setAttribute('aria-expanded','false');
    card.hidden = true;
    active = pinned = null;
  }
  function show(ref) {
    clearTimeout(timer);
    if (active===ref) return;
    hide();
    TIP.hide();
    active = ref;
    const fullName = ref.dataset.player;
    const p = ROSTER[fullName];
    photo.src = p.photo;
    position.textContent = '#' + p.number + '  /  ' + positions[p.position];
    name.textContent = fullName.replaceAll("'",'’');
    age.textContent = p.age;
    exp.textContent = p.experience==='R' ? 'Rookie' : p.experience + (p.experience==='1'?' yr':' yrs');
    college.textContent = p.college;
    (ref.closest('dialog') || document.body).append(card);
    card.hidden = false;
    ref.setAttribute('aria-describedby',card.id);
    ref.setAttribute('aria-expanded','true');
    const r = ref.getBoundingClientRect();
    anchor = r;
    const x = r.left + (r.width-card.offsetWidth)/2;
    const y = r.top-card.offsetHeight-10;
    const top = ref.closest('dialog') ? 8 : document.querySelector('.topbar').getBoundingClientRect().bottom;
    card.style.left = Math.max(10, Math.min(innerWidth-card.offsetWidth-10,x))+'px';
    card.style.top = Math.max(8,Math.min(innerHeight-card.offsetHeight-8,y >= top ? y : r.bottom+10))+'px';
  }
  function leave() {
    clearTimeout(timer);
    if (!pinned) timer = setTimeout(hide,160);
  }
  card.onpointerenter = () => clearTimeout(timer);
  card.onpointerleave = leave;
  // A new caption can put a name under a stationary pointer during playback.
  document.addEventListener('pointermove',e=>{
    if (e.pointerType!=='mouse' || pinned) return;
    const ref = e.target.closest('.player');
    if (ref) show(ref);
  });
  document.addEventListener('pointerover',e=>{
    if (e.target.closest('.g')) hide();
  });
  document.addEventListener('pointerout',e=>{
    if (active?.contains(e.target) && !active.contains(e.relatedTarget)) leave();
  });
  document.addEventListener('focusin',e=>{
    if (e.target.matches('.player')) show(e.target);
    else hide();
  });
  document.addEventListener('click',e=>{
    const ref = e.target.closest('.player');
    if (ref) {
      e.stopPropagation();
      if (pinned===ref) hide();
      else { show(ref); pinned = ref; }
    } else if (!card.contains(e.target)) hide();
  },true);
  document.addEventListener('keydown',e=>{
    if (active && e.key==='Escape') { e.preventDefault(); e.stopPropagation(); hide(); }
    else if (e.target.matches('.player') && ['Enter',' '].includes(e.key)) e.stopPropagation();
  },true);
  document.addEventListener('close',hide,true);
  // A queued scroll event can arrive just after the pointer lands on a name.
  document.addEventListener('scroll',()=>{
    if (!active) return;
    const rect = active.getBoundingClientRect();
    if (rect.top !== anchor.top || rect.left !== anchor.left) hide();
  },true);
  window.addEventListener('resize',hide);
  // A film caption may change while the pointer is stationary.
  new MutationObserver(()=>{ if (active && !active.isConnected) hide(); })
    .observe(document.querySelector('main'),{childList:true,subtree:true});
}
