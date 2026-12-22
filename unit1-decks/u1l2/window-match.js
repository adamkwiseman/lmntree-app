const ns = 'http://www.w3.org/2000/svg';
const positions = [[8,34],[70.5,68],[54.8,43.8],[65,49.7],[74.8,37.7],[89.8,41],[22.6,52.4],[36.8,57.5]];
const colours = ['#6151c4','#a03e64','#196e5d','#92531d','#346bab','#8b488e','#277477','#735119'];
const sequence = [2,6,0,5,1,7,3,4];
function make(tag, cls, content) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (content) el.textContent = content;
  return el;
}
function svg(tag, attrs) {
  const n=document.createElementNS(ns,tag);
  for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,v);
  return n;
}
function belt() {
  const overlay=svg('svg',{viewBox:'0 0 160 90',class:'window-belt-art','aria-hidden':'true'});
  const strap='M96.6 58.9 Q100 61 103.5 60.8 L109 59.7 Q111.5 59 113.3 56.6';
  overlay.append(svg('path',{d:strap,fill:'none',stroke:'#0a1020','stroke-width':'3.45','stroke-linecap':'round',opacity:'.66',transform:'translate(0 .5)'}),
    svg('path',{d:strap,fill:'none',stroke:'#101a2a','stroke-width':'2.7','stroke-linecap':'round'}),
    svg('path',{d:strap,fill:'none',stroke:'#756f70','stroke-width':'.37','stroke-linecap':'round',transform:'translate(0 -.68)'}),
    svg('path',{d:'M102 60.7l4.1-.6',fill:'none',stroke:'#adb8ca','stroke-width':'1.85','stroke-linecap':'round'}),
    svg('rect',{x:'105.7',y:'58.45',width:'4.3',height:'2.85',rx:'.48',fill:'#242631',stroke:'#b6bfcd','stroke-width':'.25',transform:'rotate(-9 107.8 59.9)'}),
    svg('rect',{x:'107',y:'58.9',width:'2.25',height:'1.55',rx:'.25',fill:'#fb493e',transform:'rotate(-9 107.8 59.9)'}));
  return overlay;
}
function wave(from,to,maxAmp=7) {
  const dx=to.x-from.x,dy=to.y-from.y,d=Math.hypot(dx,dy);
  if(d<2)return `M${from.x},${from.y} L${to.x},${to.y}`;
  const count=Math.max(3,Math.ceil(d/55)),amp=Math.min(maxAmp,d/12);
  const out=[`M${from.x},${from.y}`];
  for(let i=0;i<count;i++){
    const mid=(i+.5)/count,end=(i+1)/count,w=(i%2===0?1:-1)*amp*2;
    out.push(`Q${from.x+dx*mid-dy/d*w},${from.y+dy*mid+dx/d*w} ${from.x+dx*end},${from.y+dy*end}`);
  }
  return out.join(' ');
}
export function makeWindowMatch({words,picture,hear,feedback,finish}) {
  const scene=make('div','scene window-match-scene'),rail=make('div','row window-spot-list window-match-words');
  rail.setAttribute('role','group');rail.setAttribute('aria-label','Words to match');
  picture.classList.add('hot');picture.setAttribute('role','group');
  picture.setAttribute('aria-label','Picture match targets in the airplane');
  const ink=svg('svg',{class:'window-match-ink','aria-hidden':'true'});
  picture.append(belt());
  const status=make('p','feedback window-match-status');status.setAttribute('role','status');
  const tally=make('p','window-match-tally',`0 / ${words.length} matched`);
  const buttons=[],targets=[],solved=new Set();
  let active=null,drag=null,draft=null,miss=null,suppressUntil=0,clearMiss;
  const draw=()=>{
    if(!scene.isConnected)return;
    const board=scene.getBoundingClientRect();
    const centre=(el,edge=false)=>{
      const r=el.getBoundingClientRect();
      const above=r.bottom<targets[0].getBoundingClientRect().top;
      return {x:(edge&&!above?r.right-2:r.x+r.width/2)-board.x,y:(edge&&above?r.bottom-2:r.y+r.height/2)-board.y};
    };
    const art=picture.getBoundingClientRect();
    const edge=art.left-board.x, top=art.top-board.y;
    const link=(a,b,color,mode='',index=0)=>{
      let d=wave(a,b);
      if(mode!=='window-match-draft'){
        const stack=rail.getBoundingClientRect().bottom<=art.top;
        const g=edge+(stack?4:-7-(index%3)*2);
        const entry=stack?top-5-(index%2)*2:a.y;
        const lane=top+art.height*(.51+(index%4)*.042);
        // Keep retained lines below the faces; approach each marked object
        // from below rather than drawing straight through passengers.
        d=`M${a.x},${a.y} L${a.x},${entry} L${g},${entry} L${g},${lane} `
           +wave({x:g,y:lane},{x:b.x,y:lane},stack?2.5:4).replace(/^M[^ ]+ /,'')
           +` L${b.x},${b.y}`;
      }
      for(const [stroke,weight] of [['#fffaf0',5.5],[color,3]])ink.append(svg('path',{d,stroke,'stroke-width':weight,fill:'none','stroke-linecap':'round','stroke-linejoin':'round',class:mode}));
    };
    ink.replaceChildren();
    for(const i of solved)link(centre(buttons[i],true),centre(targets[i]),colours[i],'',i);
    if(miss)link(centre(buttons[miss.i],true),centre(targets[miss.j]),'#c23042','window-match-miss',miss.j);
    if(active!==null&&draft)link(centre(buttons[active],true),{x:draft.x-board.x,y:draft.y-board.y},colours[active],'window-match-draft');
  };
  function select(i){
    if(solved.has(i))return;
    active=i;miss=null;clearTimeout(clearMiss);draft=null;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    status.textContent='Now tap the matching part of the picture.';
    hear(i);draw();
  }
  function connect(j){
    if(solved.has(j))return;
    if(active===null){status.textContent='Choose a word first.';return;}
    const i=active;draft=null;
    if(i!==j){
      miss={i,j};status.textContent='Try another spot.';feedback(false);
      clearTimeout(clearMiss);clearMiss=setTimeout(()=>{miss=null;draw();},540);draw();return;
    }
    solved.add(i);active=null;miss=null;buttons[i].dataset.solved='1';buttons[i].setAttribute('aria-pressed','false');
    targets[i].dataset.solved='1';
    buttons[i].setAttribute('aria-disabled','true');targets[i].setAttribute('aria-disabled','true');
    tally.textContent=`${solved.size} / ${words.length} matched`;
    status.textContent=solved.size===words.length?'All matched!':'You got it!';
    draw();feedback(true);
    if(solved.size===words.length)finish();
  }
  for(let i=0;i<words.length;i++){
    const word=words[i],b=make('button','window-match-word'),t=make('button','hotspot window-match-target');
    b.type=t.type='button';b.style.setProperty('--match-ink',colours[i]);t.style.setProperty('--match-ink',colours[i]);
    b.setAttribute('aria-label','Hear and select '+word);b.setAttribute('aria-pressed','false');
    const label=make('span','window-spot-word');
    const onset=word.match(/^(the )?(sh|ch|th|wh|.)(.*)$/i);
    if(onset)label.append(onset[1]||'',make('b','',onset[2]),onset[3]);else label.textContent=word;
    b.append(label);
    const [x,y]=positions[i];
    t.style.left=x+'%';t.style.top=y+'%';t.setAttribute('aria-label','Picture target '+(i+1));t.dataset.target=String(i);
    b.addEventListener('click',()=>{if(performance.now()>suppressUntil)select(i);});
    t.addEventListener('click',()=>{if(performance.now()>suppressUntil)connect(i);});
    b.addEventListener('pointerdown',e=>{
      if(e.button!==0||solved.has(i)||drag)return;
      drag={i,id:e.pointerId,x:e.clientX,y:e.clientY,started:false};
      b.setPointerCapture(e.pointerId);
    });
    b.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id)return;
      if(!drag.started&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
      if(!drag.started){drag.started=true;select(i);}
      draft={x:e.clientX,y:e.clientY};draw();
    });
    const release=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const started=drag.started;drag=null;draft=null;
      if(started){
        suppressUntil=performance.now()+120;
        const hit=e.type==='pointerup'&&document.elementFromPoint(e.clientX,e.clientY)?.closest('.window-match-target');
        if(hit&&picture.contains(hit))connect(Number(hit.dataset.target));else draw();
      }
    };
    b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);
    buttons[i]=b;targets[i]=t;picture.append(t);
  }
  rail.append(...sequence.map(i=>buttons[i]));
  scene.append(rail,picture,ink);
  const observer=new ResizeObserver(draw);observer.observe(scene);
  window.addEventListener('pagehide',()=>{observer.disconnect();clearTimeout(clearMiss);},{once:true});
  return {scene,status,tally,dispose(){observer.disconnect();clearTimeout(clearMiss);}};
}
