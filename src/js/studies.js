// The small studies isolate an assignment or a movement. Only the sideline
// replay uses film coordinates. All the other drawings are teaching examples.
const studies = (() => {
  const ink = '#20182c', gold = '#ffd46b', paper = '#fffdf2', purple = '#562693';
  const mix = (a,b,t) => a+(b-a)*t;
  const pt = (a,b,t) => a.map((v,i)=>mix(v,b[i],t));
  const line = (a,b,c,w=2,props='') => `<path d="M${a}L${b}" fill="none" stroke="${c}" stroke-width="${w}" ${props}/>`;
  const poly = (points,c,extra='') => `<polygon points="${points.join(' ')}" fill="${c}" ${extra}/>`;
  const ring = ([x,y],r,c,props='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${props}/>`;
  const label = ([x,y],s,c=paper,size=18,props='') =>
    `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="${c}" font-family="var(--sans)" font-weight="800" font-size="${size}" ${props}>${s}</text>`;
  function disc([x,y],name,def=false,r=18,edge=def?ink:paper,fill=def?paper:purple) {
    const shape = def
      ? `<rect x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" rx="${.28*r}" fill="${fill}" stroke="${edge}" stroke-width="2.4"/>`
      : ring([x,y],r,fill,`stroke="${edge}" stroke-width="2.5"`);
    return shape + label([x,y+.6],name,def?ink:paper,r*1.04);
  }
  function ball([x,y]) {
    return `<g transform="translate(${x} ${y}) rotate(-30)"><ellipse rx="11" ry="6.8" fill="#b85625" stroke="#fff4cc" stroke-width="2"/><path d="M-5 0H5M-3 -2v4M0 -2v4M3 -2v4" stroke="white" fill="none" stroke-width="1.3"/></g>`;
  }
  function grid(w,h,los) {
    let s = `<rect width="${w}" height="${h}" fill="#17373a"/>`;
    for(let i=1;i<6;i++) s+=line([w*i/6,0],[w*i/6,h],'#c1d9cb',1,'opacity=".15"');
    for(let y=los-62;y>0;y-=62) s+=line([0,y],[w,y],'#cbdad1',2,'opacity=".2"');
    return s+line([0,los],[w,los],'#64bce6',2);
  }
  function arrow(points,c,w=3) {
    const [x,y]=points.at(-1), [a,b]=points.at(-2);
    const angle=Math.atan2(y-b,x-a)*180/Math.PI;
    return `<polyline points="${points.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>
      <path d="M-11 -7L2 0L-11 7" fill="none" stroke="${c}" stroke-width="${w}" transform="translate(${x} ${y}) rotate(${angle})"/>`;
  }

  // A single clock for both halves of a comparison. No autoplay on scroll.
  function clock(root, draw, seconds, title, start=0, finish=1, poster=finish) {
    const controls = root.querySelector('.study-time');
    let raf=0, untouched=true;
    const play = action(controls,'Play',()=>{
      if(raf) return pause();
      const from = untouched || +seek.value >= finish ? start : +seek.value;
      untouched=false;
      const began = performance.now();
      play.textContent='Pause';
      function tick(now) {
        const t=from+(now-began)*(finish-start)/(seconds*1000);
        seek.value=t;
        render();
        if(t>=finish) pause();
        else raf=requestAnimationFrame(tick);
      }
      raf=requestAnimationFrame(tick);
    });
    const seek = hx('input',{type:'range',min:start,max:finish,step:.005,'aria-label':title},controls);
    function render() {
      const t=+seek.value;
      seek.setAttribute('aria-valuetext',start ? t.toFixed(2)+' seconds after the snap' : Math.round(t*100)+'% of comparison');
      draw(t,!untouched);
    }
    function pause() {
      cancelAnimationFrame(raf);
      raf=0;
      play.textContent=+seek.value>=finish?'Replay':'Play';
    }
    seek.oninput=()=>{ untouched=false; pause(); render(); };
    seek.value=poster;
    pause();
    render();
    return {play:()=>{pause();seek.value=start;play.click();},pause,render};
  }

  function motion(root) {
    const before = root.querySelector('.motion-before svg');
    const after = root.querySelector('.motion-after');
    const pair = after.querySelectorAll('svg');
    function pre(u) {
      let s=grid(700,244,130);
      for(let i=-2;i<=2;i++) s+=disc([350+i*39,149],['LT','LG','C','RG','RT'][i+2],false,16);
      s+=disc([350,222],'QB',false,16)+ball([350,126]);
      for(const x of [64,636]) s+=disc([x,147],x===64?'X':'Z')+disc([x,95],'CB',true,17);
      for(const p of [[267,108],[335,108],[397,108],[453,108],[302,25],[410,25]]) s+=ring(p,11,'#abbeb8');
      for(const [name,y,t,c] of [['H',187,u,'#dfccff'],['N',62,Math.max(0,(u-.1)/.9),gold]]) {
        const p=[mix(134,523,t),y];
        s+=line([134,y],p,c,3,'stroke-dasharray="7 7"')+ring([134,y],12,'none',`stroke="${c}" stroke-width="2"`);
        s+=disc(p,name,name==='N',20,c);
      }
      before.innerHTML=s;
    }
    function compare(u) {
      pair.forEach((canvas,i)=>{
        let s=grid(344,275,213);
        const routes={
          H:[[283,245],[263,178],[50,157]],
          N:[[287,134],[256,126],i?[224,94]:[80,123]],
          M:[[134,73],[133,77],i?[80,123]:[134,73]]
        };
        for(const [id,p] of Object.entries(routes)){
          const now=u<.28?pt(p[0],p[1],u/.28):pt(p[1],p[2],(u-.28)/.72);
          const points=u<.28?[p[0],now]:[p[0],p[1],now];
          const c=id==='N'?gold:id==='M'?'#bdd4ca':'#dccaef';
          s+=`<polyline points="${points.join(' ')}" stroke="${c}" stroke-width="3" stroke-dasharray="6 6" fill="none"/>`;
          s+=disc(now,id,id!=='H',18,id==='N'?gold:paper,id==='M'?c:id==='N'?paper:purple);
        }
        canvas.innerHTML=s+label([172,32],i?'Zone':'Man',paper,23);
      });
    }
    pre(1);
    let frame;
    const comparison=clock(after,compare,2.7,'Watch both coverages after the snap');
    root.querySelector('[data-replay]').onclick=()=>{
      cancelAnimationFrame(frame);
      comparison.pause();
      const start=performance.now();
      function tick(now) {
        const u=Math.min(1,(now-start)/1900);
        pre(u);
        if(u<1) frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    };
    const choices=root.querySelectorAll('[data-guess]');
    choiceCue?.observe(choices[0].parentElement);
    for(const choice of choices) choice.onclick=()=>{
      cancelAnimationFrame(frame);
      pre(1);
      choices.forEach(b=>b.setAttribute('aria-pressed',String(b===choice)));
      root.querySelector('.feedback').textContent=(choice.dataset.guess==='man'
        ? 'That’s a good first read. A defender who travels often has his man.'
        : 'Zone is possible. Travel usually points to man, but the defense can sell that look.')+' Watch what happens next.';
      after.hidden=false;
      if(!RM) comparison.play();
    };
  }

  function shade(root) {
    const slider=root.querySelector('input'), svg=root.querySelector('svg');
    function lineman(x,role) {
      const def=role==='DT', y=def?105:201, facing=def?-1:1;
      const jersey=def?paper:role==='RG'?purple:'#544863';
      // Mirror the pads and helmet across the line. Keep the letters upright.
      return `<g class="lineman" transform="translate(${x} ${y})">
        <g transform="scale(1 ${facing})">
          <path d="M-39 8 Q-46 -15 -31 -23 Q0 -34 31 -23 Q46 -15 39 8 L29 23 Q0 32 -29 23Z" fill="${jersey}" stroke="#241934" stroke-width="3"/>
          <path d="M-34 -11l7 25M34 -11l-7 25" stroke="${def?'#266579':'#e0b656'}" stroke-width="4" fill="none"/>
          ${ring([0,-19],20,def?'#dceae8':'#21152f',`stroke="${def?ink:paper}" stroke-width="2"`)}
          ${line([0,-38],[0,-1],def?'#266579':'#ac8fcb',4)}
        </g>
        ${label([0,13*facing],role,def?ink:paper,17)}
      </g>`;
    }
    slider.oninput=()=>{
      const v=+slider.value, tx=484+(v-1)*32;
      let s='';
      for(let i=0;i<6;i++) {
        const x=85+114*i;
        const active=(v===0&&i===3)||(v===2&&i===4);
        s+=line([x,47],[x,295],'#726a5c',1,'opacity=".36" stroke-dasharray="4 7"');
        if(active) s+=`<path d="M${x-19} 285l6 -163 21 -10 14 181 -32 2z" fill="#edb33f" opacity=".62"/>`;
        s+=label([x,266],'CBAABC'[i],active?purple:'#726451',28);
      }
      s+=line([10,153],[730,153],'#649eaa',3);
      OLN.forEach((role,i)=>{ s+=lineman(142+114*i,role); });
      svg.innerHTML=s+ball([370,153])+label([tx,48],['2i','2','3'][v],purple,34)
        +line([tx,73],[tx,185],'#bb7615',2.5,'stroke-dasharray="5 6"')
        +lineman(tx,'DT')+label([148,66],'DEFENSE',ink,17,'letter-spacing="3"')+label([148,109],'↓',ink,30);
      slider.setAttribute('aria-valuetext',['2i, inside shoulder','2, head up','3, outside shoulder'][v]);
      root.querySelector('figcaption').innerHTML=[
        '<b>2i technique.</b> Inside shoulder, closer to the A gap between guard and center.',
        '<b>2 technique.</b> Head up on the guard. Either gap is within reach. Wait for his first step.',
        '<b>3 technique.</b> Outside shoulder, closer to the B gap between guard and tackle.'
      ][v];
    };
    slider.oninput();
  }

  function shells(root) {
    const svg=root.querySelector('svg'), buttons=root.querySelectorAll('button');
    // Keep the same two-high disguise for all three calls. Both axes are
    // in yards. The gallery's assignments end with the x,y drop landmark,
    // before its simulation adjusts for the routes and the quarterback.
    const top=[[23,104],[628,51],[755,320],[78,379]], [tl,tr,br,bl]=top;
    const project=perspective(top,(tr[0]-tl[0])/(br[0]-bl[0]));
    const at=(x,y)=>project(x/FW,(27-y)/31);
    const start=['LC','F','S','RC'].map(id=>C3_BUZZ[id].slice(0,2));
    const origins=start.map(p=>at(...p));
    const calls=[
      {coverage:COVS.C2,roles:['LC','S','F','RC'],
       text:'The corners stay short. Each safety covers a deep half behind them.'},
      {coverage:COVS.C4,roles:['LC','S','F','RC'],
       text:'Against four deep routes, both corners drop back. Each defender covers a quarter.'},
      {coverage:{...COVS.C3,a:C3_BUZZ},roles:['LC','F','S','RC'],
       text:'In Cover 3 buzz, the right safety drops inside. His partner takes the middle third.'}
    ];
    let paint='', marks='';
    for(let y=-3;y<27;y++) {
      if(y%10===0) paint+=poly([at(0,y),at(FW,y),at(FW,y+5),at(0,y+5)],'white','opacity=".055"');
      if(y && y%5===0) marks+=line(at(0,y),at(FW,y),paper,1.7,'opacity=".48"');
      for(const x of [1,HL,HR,FW-1]){
        marks+=line(at(x-.35,y),at(x+.35,y),paper,1.7,'opacity=".65"');
      }
    }
    const corner=k=>k===0||k===3;
    const color=k=>corner(k)?paper:gold;
    svg.innerHTML=turf(root.id,top,24,paint)+marks
      +line(tl,bl,paper,4)+line(tr,br,paper,4)+line(at(0,0),at(FW,0),'#78d1ff',4)+ball(at(MID,0))
      +'<g class="deep-zones"></g>'
      +origins.map((p,k)=>`<g class="drop" stroke="${color(k)}">
        ${ring(p,10,'none','stroke-width="2" stroke-dasharray="4 3"')}
        <path stroke-width="3" stroke-dasharray="7 5"/>
      </g>`).join('')
      +start.map((_,k)=>`<g class="defender"><g>
        ${disc([0,1],'',true,20,ink,corner(k)?'#899690':'#b57820')}
        ${disc([0,-3],corner(k)?'CB':'S',true,20,ink,color(k))}
      </g></g>`).join('');
    const zones=svg.querySelector('.deep-zones');
    const defenders=svg.querySelectorAll('.defender'), trails=svg.querySelectorAll('.drop path');
    function zone(z,j,deepZones) {
      const count=deepZones.length;
      const l=j/count, r=(j+1)/count, mid=(l+r)/2;
      const edge=x=>{const [a,b]=pt(tl,tr,x);return [a,b-25];};
      const [x,y]=edge(mid), plum='#482384';
      const fraction={2:'½',3:'⅓',4:'¼'}[count];
      // Project both radii so the oval follows the yard lines and the
      // receding sidelines, while the player and lettering stay upright.
      // Inset the rim slightly so adjacent quarters remain distinct.
      const [cx,cy]=at(z.cx,z.cy), [ax,ay]=at(z.cx+z.rx-.5,z.cy), [bx,by]=at(z.cx,z.cy-z.ry);
      const tint=j%2?'#9ae7ee':'#ccb6ff';
      return `<g class="deep-zone">`
        +`<ellipse rx="1" ry="1" transform="matrix(${ax-cx} ${ay-cy} ${bx-cx} ${by-cy} ${cx} ${cy})"
          fill="${tint}" fill-opacity=".4" stroke="${tint}" vector-effect="non-scaling-stroke"/>`
        +`<path d="M${edge(mid-.047)}L${edge(l+.009)}l1 7M${edge(mid+.047)}L${edge(r-.009)}l1 7" fill="none" stroke="${plum}" stroke-width="2"/>`
        +label([x,y],fraction,plum,32,`transform="rotate(-5 ${x} ${y})" style="font-family:var(--serif-d)"`)
        +'</g>';
    }
    let frame;
    function select(i,animate) {
      cancelAnimationFrame(frame);
      const {coverage,roles,text}=calls[i];
      const end=roles.map(id=>coverage.a[id].slice(-2));
      buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
      root.querySelector('figcaption').textContent=text;
      svg.setAttribute('aria-label',buttons[i].textContent+'. '+text);
      zones.innerHTML=coverage.zones.filter(z=>z.cy>13).map(zone).join('');
      const begin=performance.now();
      function tick(now) {
        // Hold the common look briefly, then allow time for a 12-yard drop.
        const t=animate?Math.max(0,Math.min(1,(now-begin-280)/2200)):1;
        const u=t*t*(3-2*t);
        zones.setAttribute('opacity',Math.max(0,2*u-1));
        start.forEach((p,k)=>{
          const pos=at(...pt(p,end[k],u));
          const [x,y]=origins[k];
          // A squatting corner can still be standing on his starting mark.
          const distance=Math.hypot(pos[0]-x,pos[1]-y);
          trails[k].parentNode.setAttribute('opacity',Math.min(1,Math.max(0,(distance-24)/12)));
          trails[k].setAttribute('d',`M${origins[k]}L${pos}`);
          defenders[k].setAttribute('transform',`translate(${pos})`);
        });
        if(t<1) frame=requestAnimationFrame(tick);
      }
      tick(begin);
    }
    buttons.forEach((b,i)=>b.onclick=()=>select(i,!RM));
    select(0,false);
  }

  function rush(root) {
    root.querySelectorAll('svg').forEach((svg,i)=>{
      let s=grid(350,235,130);
      const jobs=[[23,83],[112,83],[186,83],[322,83],[238,35]];
      const threats=i?[0,2,3,4]:[0,1,2,3];
      const paths=i?[[62,137],[161,24],[165,137],[314,189],[239,135]]
        :[[62,137],[119,137],[199,137],[278,137],[277,23]];
      jobs.forEach((p,j)=>{
        const attacks=threats.includes(j);
        s+=arrow([p,paths[j]],attacks?gold:'#a9c5cb',attacks?3.5:2);
        s+=disc(p,['E','T','T','E','S'][j],true,14.5);
      });
      const tackles=i?[244,154]:[275,154];
      [[65,154],[117,154],[171,154],[210,154],tackles].forEach((p,j)=>{
        s+=disc(p,['LT','LG','C','RG','RT'][j],false,16,j===4?gold:paper);
      });
      if(i) s+=arrow([[309,196],[215,204]],gold,3.5);
      svg.innerHTML=s+disc([171,205],'QB',false,16)+label([85,27],i?'Exchange':'Four linemen',paper,15);
    });
  }

  function smash(root) {
    const svg=root.querySelector('svg'),choices=root.querySelectorAll('button');
    choiceCue?.observe(root.querySelector('.actions'));
    function show(i) {
      choices.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
      const cb=[[516,167],[515,83],[516,130]][i];
      const target=[[478,58],[552,194]][i];
      let s=grid(640,306,256)+line([611,0],[611,306],paper,4);
      s+=arrow([[294,257],[294,135],[430,49]],'#d9c0ff',4);
      s+=arrow([[552,257],[552,185],[532,202]],'#d9c0ff',4);
      s+=disc([294,257],'2')+disc([552,257],'1');
      s+=line([182,82],[374,56],'#abc5bc',2,'stroke-dasharray="6 6"')+disc([182,82],'S',true,19);
      s+=disc(cb,'CB',true,21,gold);
      if(target) {
        s+=ring(target,29,'#ffd46b35','stroke="#ffc956" stroke-width="3" stroke-dasharray="7 3"');
        root.querySelector('figcaption').innerHTML=i===0
          ? 'You took the hitch. The deeper throw has a window <b>if the safety arrives late.</b> Now try sinking with the deep route.'
          : 'You squeezed the deep throw. The quarterback can check the short hitch before help arrives. This <b>high-low</b> combination is called <b>Smash</b>.';
      }
      svg.innerHTML=s;
      svg.setAttribute('aria-label',i===2?'The outside receiver stops short. The inside receiver breaks deep toward the right sideline.':root.querySelector('figcaption').textContent);
    }
    choices.forEach((b,i)=>b.onclick=()=>show(i));
    show(2);
  }

  // An angled sideline camera sees less of the near half of the field.
  // Project the starting alignment in the Cover 2 gallery into a 16:9 frame.
  function broadcast(root) {
    const pos=(x,y)=>[295+19*y*(.75+.6*x/FW),10+6*x];
    let s='<rect width="760" height="340" fill="#204843"/>';
    for(let i=-20;i<=35;i+=5) {
      s+=line(pos(0,i),pos(FW,i),i?'#65867b':'#81c5ef',i?1.5:3);
      for(const x of [HL,HR]) for(let y=i+1;y<i+5;y++)
        s+=line(pos(x-.5,y),pos(x+.5,y),'#97aca0',1.8);
    }
    for(const x of [0,FW]) s+=line(pos(x,-24),pos(x,36),paper,4);
    let deep='';
    for(const p of buildLab('C2','verts',{noThrow:true}).players) {
      const xy=pos(p.x,p.y);
      if(p.y>10) {
        deep+=disc(xy,'S',true,18,ink,gold);
      } else if(p.side==='def') {
        s+=`<rect x="${xy[0]-6}" y="${xy[1]-6}" width="12" height="12" rx="2" fill="${paper}" stroke="${ink}"/>`;
      } else {
        s+=ring(xy,6.1,purple,'stroke="#eee4ff" stroke-width="1.6"');
      }
    }
    s+=ball(pos(MID,0));
    s+='<path d="M0 0H760V340H0Z M78 35H558V305H78Z" fill="#100f22" opacity=".69" fill-rule="evenodd"/>';
    s+=deep+'<rect x="78" y="35" width="480" height="270" fill="none" stroke="#fffdf2" stroke-width="3"/>';
    s+=label([128,63],'TV',paper,21,'letter-spacing="3"')+arrow([[165,65],[231,65]],paper,2.4);
    s+=label([656,135],'Outside',gold,24,'style="font-family:var(--serif-d);font-style:italic"');
    root.querySelector('svg').innerHTML=s+'<path d="M653 157 Q654 191 608 210 l7 -13 m-7 13 l15 2" stroke="#ffd46b" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }

  // Project field coordinates before drawing the paint, marks and players.
  // The raised views use the same turf from different angles.
  function perspective([tl,tr,br,bl],ratio) {
    return (across,depth) => pt(pt(tl,tr,across),pt(bl,br,across),
      depth*ratio/(1-depth*(1-ratio)));
  }
  function turf(id,top,depth,paint) {
    const [tl,,br,bl]=top, down=([x,y])=>[x,y+depth];
    return `<defs>
      <filter id="${id}-grain"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="31"/><feColorMatrix type="saturate" values="0"/></filter>
      <clipPath id="${id}-clip">${poly(top,'white')}</clipPath></defs>`
      +poly(top.map(([x,y])=>[x-6,y+depth+8]),'#422c181e')
      +poly([tl,bl,down(bl),down(tl)],'#112e2c')+poly([bl,br,down(br),down(bl)],'#284736')
      +line([bl[0],bl[1]+6],[br[0],br[1]+6],'#486f3d',9)
      +poly(top,'#236046')+paint
      +`<g clip-path="url(#${id}-clip)"><rect width="100%" height="100%" filter="url(#${id}-grain)" opacity=".23"/></g>`;
  }

  function field(root) {
    const svg=root.querySelector('svg');
    const {view:{y0,y1},los,first,players}=sc_field;
    const gain=first-los;
    const top=[[24,139],[858,65],[1060,472],[100,557]];
    const [tl,tr,br,bl]=top;
    const project=perspective(top,(tr[0]-tl[0])/(br[0]-bl[0]));
    const at=(x,y)=>project(x/FW,(y1-y)/(y1-y0));
    const area=(x1,x2,a,b)=>[at(x1,a),at(x2,a),at(x2,b),at(x1,b)];
    const along=([x,y],text,color,size,props='')=>label([x,y],text,color,size,
      `transform="rotate(-5 ${x} ${y})" ${props}`);
    const blue='#78d1ff', chalk='#fff9e9', plum='#49257b';
    let paint='', marks='';
    for(let y=y0+1;y<y1;y++) {
      if((los+y)%5===0) {
        if((los+y)%10===0) paint+=poly(area(0,FW,y-5,y),'white','opacity=".055"');
        if(y!==0 && y!==gain) marks+=line(at(0,y),at(FW,y),chalk,2,'opacity=".58"');
      }
      for(const x of [1,HL,HR,FW-1]){
        marks+=line(at(x-.35,y),at(x+.35,y),chalk,2.4,'opacity=".78"');
      }
    }
    let s=turf(root.id,top,32,paint)+marks+line(tl,bl,chalk,6)+line(tr,br,chalk,6);
    // Keep the yard numbers in the plane of the grass.
    for(const y of [-5,5,15]) {
      for(const x of y===5?[9]:[9,FW-9]){
        s+=along(at(x,y),los+y,chalk,41,'opacity=".46" style="font-family:var(--serif-d)"');
      }
    }
    s+=poly(area(MID-7.5,MID+7.5,0,7),'#fff4ac',
      'fill-opacity=".11" stroke="#fff5c9" stroke-width="3" stroke-dasharray="10 7"');
    s+=along(at(MID,3.55),'The box',chalk,31,'class="field-script field-note"');
    for(const [y,c,text] of [[gain,gold,'Line to gain'],[0,blue,'Line of scrimmage']]){
      s+=line(at(0,y),at(FW,y),c,5.5);
      s+=along(at(2.1,y+1.65),text,c,24,'class="field-line" style="text-anchor:start"');
    }
    // Dimension lines separate the ten yards to gain from the field's width.
    const a=at(49,.6),b=at(49,gain-.6),mid=pt(a,b,.5);
    s+=arrow([mid,a],chalk,3)+arrow([mid,b],chalk,3);
    s+=along(at(42.8,gain/2),'10 yards',chalk,25,'class="field-distance field-note"');
    const edge=t=>{const [x,y]=pt(tl,tr,t);return [x,y-38];};
    s+=arrow([edge(.34),edge(0)],plum,2.5)+arrow([edge(.66),edge(1)],plum,2.5);
    s+=along(edge(.5),'53⅓ yards',plum,28,'class="field-distance"');
    for(const [x,dir,text] of [[HL,-1,'Left hash'],[HR,1,'Right hash']]){
      const [cx,cy]=at(x,-9);
      const base=cy+127;
      s+=line([cx,cy],[cx+dir*45,base],chalk,6)+line([cx,cy],[cx+dir*45,base],plum,2.8);
      s+=ring([cx,cy],6.5,plum,'stroke="#fff9e9" stroke-width="3"');
      s+=label([cx+dir*60,base],text,plum,29,`class="field-script" style="text-anchor:${dir<0?'end':'start'}"`);
    }
    const r=16;
    for(const p of players){
      const [x,y]=at(p.x,p.y);
      s+=`<g class="field-player" transform="translate(${x} ${y+3})">
        ${ring([-1,4],r+2,'#19261f','opacity=".48"')}
        ${ring([0,2],r+1,'#291143')}
        ${disc([0,-3],p.lab,false,r)}
      </g>`;
    }
    svg.innerHTML=s+ball(at(MID,0));
  }

  function routeTree(root) {
    const map=root.querySelector('.tree-map'), svg=map.querySelector('svg');
    const read=root.querySelector('.tree-read'), overview=read.firstElementChild;
    // Break depth and endpoint in yards, relative to Z at the line. The sides
    // mirror for a receiver split left. This is one example of a numbering system.
    const routes=[
      ['Flat',1.5, 7,2.4,'Z turns almost immediately and runs toward the sideline. Look for the quarterback to get the ball out quickly.'],
      ['Slant',3, -4,5.5,'Z cuts diagonally inside. Watch him cross the corner’s face while he’s still gaining ground.'],
      ['Comeback',15, 3,12,'Z sells a deep run, then comes back toward the sideline. Watch for the ball to leave before Z turns.'],
      ['Curl',12, -2.75,9.25,'Z turns back toward the quarterback. Compare the comeback (3). The first steps look alike, but the curl finishes inside.'],
      ['Out',8, 7,8,'Z makes a square turn toward the sideline. Compare the flat (1). See how much longer he runs straight first?'],
      ['Dig',13, -7,13,'Z cuts straight across the field. A corner expecting a go may still be running deep when Z turns.'],
      ['Corner',15, 6,21,'Z angles toward the back corner of the end zone. Watch how long this looks like the post (8).'],
      ['Post',15, -6,21,'Z heads for the goalposts. Unlike the dig (6), he keeps gaining ground as he crosses toward the middle.'],
      ['Go',null, 0,21.5,'There’s no planned turn. Z runs deep. Even without a throw, he can take a defender away from a shorter route.']
    ];
    const top=[[24,4],[616,4],[636,590],[4,590]];
    const project=perspective(top,592/632);
    const at=(x,y)=>project((x+16)/32,(25-y)/29);
    let paint='', marks='';
    for(let y=0;y<25;y++){
      if(y%10===0) paint+=poly([at(-16,y),at(16,y),at(16,y+5),at(-16,y+5)],paper,'opacity=".06"');
      if(y%5===0) marks+=line(at(-16,y),at(16,y),y?paper:'#80d2ff',y?1.5:3,y?'opacity=".29"':'');
      for(const x of [-15.4,15]) marks+=line(at(x,y),at(x+.4,y),paper,2,'opacity=".65"');
    }
    const start=at(0,-1);
    const branches=routes.map(([name,depth,x,y,cue],index)=>{
      const end=at(x,y), cut=depth===null?null:at(0,depth);
      const note=hx('div',{'aria-hidden':'true'},read,
        `<h4>${index+1} · ${name}<span>${cut?'Break at '+depth+' yd':'No break'}</span></h4><p>${cue}</p>`);
      const btn=hx('button',{type:'button','aria-pressed':false},map,
        `<b>${index+1}</b> ${name}`);
      // Use native buttons as the labels so the same drawing works by touch or keyboard.
      btn.style.left=(end[0]+Math.sign(x)*8)/640*100+'%';
      btn.style.top=(end[1]-(x?0:30))/620*100+'%';
      btn.style.transform='translate('+(x<0?'-100%':x?'0':'-50%')+',-50%)';
      btn.onclick=()=>select(btn.getAttribute('aria-pressed')==='true'?null:index);
      return {btn,cut,end,note};
    });
    const direction='class="field-distance" letter-spacing="2"';
    svg.innerHTML=turf(root.id,top,20,paint)+marks
      +label(at(-9,-2),'← MIDDLE',paper,21,direction)+label(at(9,-2),'SIDELINE →',paper,21,direction)
      +'<g class="tree-lines">'+branches.map(({cut,end})=>arrow([cut||start,end],paper,4)).join('')+'</g>'
      +'<g class="tree-trace"></g>'+disc(start,'Z',false,24);
    const trace=svg.querySelector('.tree-trace');
    function select(index){
      const all=index===null;
      map.classList.toggle('isolated',!all);
      overview.setAttribute('aria-hidden',String(!all));
      let lines='',dots='';
      branches.forEach(({btn,cut,end,note},i)=>{
        const active=all ? i===1||i===5 : index===i;
        btn.classList.toggle('traced',active);
        btn.setAttribute('aria-pressed',String(index===i));
        note.setAttribute('aria-hidden',String(index!==i));
        if(!active) return;
        lines+=arrow(cut?[start,cut,end]:[start,end],gold,6);
        if(cut) dots+=ring(cut,8,gold,'stroke="#1c4639" stroke-width="3"');
      });
      trace.innerHTML=lines+dots;
    }
    select(null);
  }

  function sideline(root) {
    // Use the very same smoothed player tracks as the full-field replay.
    // The top edge is x=0, oriented with the left pylon on the right.
    const scene=finalize(sc_oz);
    const start=scene.moments[0][0];
    const trio=['RB','Z','FS'].map(id=>scene.players.find(p=>p.id===id));
    const tracks=trio.map(p=>p.kf);
    const top=[[50,75],[599,24],[714,292],[130,344]],[tl,tr,br,bl]=top;
    const position=perspective(top,.84);
    const project=([x,y])=>position((y-4)/31,x/17);
    const stripe=(y,h)=>[[0,y],[0,y+h],[17,y+h],[17,y]].map(project);
    const svg=root.querySelector('svg');
    let paint='';
    for(let y=7;y<32;y+=10) paint+=poly(stripe(y,5),'white','opacity=".05"');
    paint+=poly(stripe(32,3),'#153830');
    let s=turf(root.id,top,26,paint);
    for(let y=7;y<=32;y+=5){
      s+=line(project([0,y]),project([17,y]),paper,y===32?4:1.75,y===32?'':'opacity=".5"');
      if(y===12||y===22){
        const [x,yy]=project([12,y]);
        s+=label([x,yy],32-y,paper,41,`opacity=".39" transform="rotate(-5 ${x} ${yy})" style="font-family:var(--serif-d)"`);
      }
    }
    for(let y=5;y<32;y++) for(const x of [0,16.3]) s+=line(project([x,y]),project([x+.63,y]),paper,1.8,'opacity=".68"');
    const [gx,gy]=project([8.5,33.5]),[px,py]=project([0,32]);
    svg.innerHTML=s+line(tl,tr,paper,5)+line(bl,br,paper,2)
      +label([gx,gy],'IND',paper,22,`letter-spacing="4" transform="rotate(-110 ${gx} ${gy})"`)
      +`<rect x="${px-5}" y="${py-12}" width="10" height="16" fill="#ec6e32" stroke="#ffe2aa" stroke-width="1.5"/><g class="pursuit"></g>`;
    const moving=svg.querySelector('.pursuit');
    // Keep the close-up available even when a reader skips the full play.
    // Conceal only the answer until they choose a player or use this replay.
    let identified=false;
    function identify() {
      if(identified) return;
      identified=true;
      const name=root.querySelector('[data-blocker]');
      name.textContent=trio[1].name;
      markPlayers(name);
      svg.setAttribute('aria-label','A raised view of the left sideline. Henry, 22, runs right toward the pylon. Moore, 17, gets between Henry and the safety, 0.');
    }
    const replay=clock(root,(t,interacted)=>{
      if(interacted) identify();
      const points=tracks.map(kf=>project(posAt(kf,t)));
      const [henry,moore]=points;
      let marks='';
      tracks.forEach((kf,k)=>{
        const trail=Array.from({length:23},(_,i)=>project(posAt(kf,mix(Math.max(start,t-1.6),t,i/22))));
        for(let i=1;i<trail.length;i++){
          const f=i/22;
          marks+=line(trail[i-1],trail[i],[gold,'#decafa',paper][k],(k===0?7:4)*Math.sqrt(f),`opacity="${.15+.68*f}"`);
        }
      });
      // Reduce marker size as the three paths converge at the pylon.
      const r=16-3.5*Math.min(1,Math.max(0,(t-5.62)/.7));
      for(const k of [2,1,0]){
        const [x,y]=points[k];
        marks+=disc([x,y+4],'',k===2,r,'#292135',k===2?'#808e89':'#321a56');
        if(!k) marks+=ring([x,y],r+3.4,'none',`stroke="${gold}" stroke-width="2.6"`);
        const number=k===1 && !identified ? '?' : trio[k].lab;
        marks+=disc([x,y],number,k===2,r,[gold,paper,ink][k]);
      }
      marks+=ball([henry[0]+r-1,henry[1]-.65*r]);
      if(t>=4.5 && t<5.87) {
        const [x,y]=moore,tx=x+90,ty=y-77;
        marks+=`<path d="M${tx-23} ${ty+13} Q${x+24} ${ty+10} ${x+13} ${y-22} l-3 -13 m3 13 l10 -7" fill="none" stroke="${paper}" stroke-width="2.3" stroke-linecap="round"/>`;
        marks+=label([tx,ty],identified?'Moore':'Blocker',paper,25,'style="font-family:var(--serif-d);font-style:italic"');
      }
      moving.innerHTML=marks;
    },(scene.end-start)*2,'Second look at the sideline',start,scene.end,5.1);
    document.getElementById('f-oz').addEventListener('film-answer',()=>{
      identify();
      replay.render();
    },{once:true});
  }

  function sourceExample(root) {
    // Reuse the opening still and the paused replay. Turn the board to face
    // the same way as the camera. The two axes use different scales here.
    const still=document.querySelector('#film-fake .film-frame').cloneNode(true);
    hx('span',null,still,'Coaches film');
    root.prepend(still);
    const scene=finalize(sc_boot);
    const time=scene.moments[0][0];
    const project=([x,y])=>[307-28*y,190-12.6*(x-HR)];
    let s='<rect width="600" height="284" fill="#18383a"/>';
    for(let i=-9;i<=11;i++) {
      const x=project([HR,i])[0];
      if((scene.los+i)%5===0) s+=line([x,0],[x,284],paper,3,'opacity=".45"');
      if(i===1||i===-9) s+=label([x,58],scene.los+i,paper,34,'opacity=".5" letter-spacing="8" style="font-family:var(--serif-d)"');
      for(const hash of [HL,HR]) {
        const y=project([hash,i])[1];
        s+=line([x-4,y],[x+4,y],paper,3,'opacity=".6"');
      }
    }
    s+=line([307,0],[307,284],'#66bdeb',3);
    for(const player of scene.players) {
      if(player.id==='QB'||player.id==='RB') continue;
      s+=disc(project(posAt(player.kf,time)),'',player.side==='def',7);
    }
    for(const [id,number] of [['QB','8'],['RB','22']]) {
      const track=scene.players.find(p=>p.id===id).kf;
      const path=Array.from({length:13},(_,i)=>project(posAt(track,time*i/12)));
      s+=`<polyline points="${path.join(' ')}" fill="none" stroke="${gold}" stroke-width="3" stroke-dasharray="6 4"/>`;
      s+=disc(path.at(-1),number,false,16,gold);
    }
    root.querySelector('svg').innerHTML=s;
  }

  return {'source-example':sourceExample,'f-field':field,'motion-read':motion,'shade-study':shade,'shell-study':shells,
    'rush-study':rush,'f-tree':routeTree,'smash-study':smash,'sideline':sideline,'broadcast':broadcast};
})();
