// One completion per run. Keep effects local to Lesson 2 and quieter than narration.
const profiles = {
  'letter-next': { style:'confetti', colors:['#ffd768','#f699cc','#7de6f8','#fff4ca'], notes:[[523,.05],[659,.15],[784,.26]], voice:'sine', texture:'paper' },
  'count-next': { style:'fireworks', colors:['#6ee3ff','#70a9ff','#fff6bf','#9afbec'], notes:[[392,0],[494,.12],[587,.22],[784,.33]], voice:'triangle' },
  'find-place': { style:'ribbon', colors:['#ffc777','#ffeb9f','#8fe2eb','#fff3d1'], notes:[[987,0]], voice:'sine' },
  'look-say': { style:'burst', colors:['#ffc290','#ff92b2','#ffe79c','#ffe9d3'], notes:[[440,0],[554,.06],[659,.19],[880,.3]], voice:'sine' },
  'window': { style:'fireworks', colors:['#fff17f','#f0a0ff','#9feffd','#fff3c9'], clap:true },
  'ask-answer': { style:'confetti', colors:['#dfb0fa','#fbc0d2','#f1f1ff','#b5dcff'], notes:[[587,0],[784,.13],[698,.27],[932,.38]], voice:'triangle' },
  'describe': { style:'burst', colors:['#77dfc5','#e5ffb6','#ffdc92','#ffb7c4'], notes:[[440,.04],[659,.20],[1047,.36]], voice:'sine', texture:'ink' },
};
// Amada44, Applause after a concert (CC0, excerpt, Wikimedia Commons); project SFX source.
const applause = new URL('./media/sfx/soft-applause.mp3', import.meta.url).href;
const randomBetween=(a,b)=>a+(b-a)*Math.random();

function quietSound(p, host){
  if(p.clap){
    const audio=new Audio(applause);
    audio.volume=.11;
    audio.play().then(()=>{if(host.isConnected)host.dataset.finaleSound='applause';}).catch(()=>{});
    return ()=>{audio.pause();audio.removeAttribute('src');};
  }
  let context, master, disposed=false, expiry;
  try{
    const AudioEngine=window.AudioContext||window.webkitAudioContext;
    if(!AudioEngine)return ()=>{};
    context=new AudioEngine();
    master=context.createGain();
    master.gain.value=.42;
    master.connect(context.destination);
    const playNotes=()=>{
      if(disposed||!host.isConnected||context.state!=='running')return;
      host.dataset.finaleSound=p.voice+'-'+p.notes.map(([pitch])=>pitch).join('-');
      const now=context.currentTime;
      if(p.texture){
        // Low-level foley-like textures under the chime: paper or a soft ink sweep.
        const length=p.texture==='paper'?.12:.25, n=Math.floor(context.sampleRate*length);
        const buffer=context.createBuffer(1,n,context.sampleRate), samples=buffer.getChannelData(0);
        for(let i=0;i<n;i++){
          const t=i/n; samples[i]=(Math.random()*2-1)*Math.sin(Math.PI*t)**2;
        }
        const noise=context.createBufferSource(),filter=context.createBiquadFilter(), trim=context.createGain();
        noise.buffer=buffer;filter.type='bandpass';filter.frequency.value=p.texture==='paper'?1850:940;filter.Q.value=.7;
        trim.gain.value=p.texture==='paper'?.046:.04;
        noise.connect(filter).connect(trim).connect(master);noise.start(now);
      }
      p.notes.forEach(([pitch,delay],i)=>{
        const start=now+.006+delay, duration=i===p.notes.length-1?.48:.25;
        [[pitch,.062],[pitch*2.016,.008]].forEach(([f,level], overtone)=>{
          const o=context.createOscillator(), g=context.createGain();
          o.type=overtone?'sine':p.voice;o.frequency.value=f;
          g.gain.setValueAtTime(.0001,start);
          g.gain.linearRampToValueAtTime(level,start+.018);
          g.gain.exponentialRampToValueAtTime(.0001,start+duration);
          o.connect(g).connect(master);o.start(start);o.stop(start+duration+.008);
        });
      });
    };
    if(context.state==='running')playNotes();
    else context.resume().then(playNotes).catch(()=>{});
    expiry=setTimeout(()=>{if(context.state!=='closed')context.close().catch(()=>{});},1400);
  }catch{}
  return ()=>{
    disposed=true;
    clearTimeout(expiry);
    if(context&&context.state!=='closed')context.close().catch(()=>{});
  };
}

function decorateParticle(doc, layer, p, ix, count){
  const el=doc.createElement('i');
  const style=p.style,burst=style==='fireworks'||style==='burst';
  el.className='l2-finale-piece';
  el.style.setProperty('--party-color',p.colors[ix%p.colors.length]);
  if(burst){
    // Two soft firework clusters, or an ink-comic burst in the centre.
    const cluster=style==='fireworks'&&ix>=count/2?1:0;
    const angle=ix*2.399+radians(randomBetween(-14,14));
    const reach=randomBetween(42,114);
    el.style.setProperty('--party-x',style==='fireworks'?(cluster?'78%':'22%'):'50%');
    el.style.setProperty('--party-y',style==='fireworks'?(cluster?'29%':'46%'):'49%');
    el.style.setProperty('--party-dx',Math.cos(angle)*reach+'px');
    el.style.setProperty('--party-dy',Math.sin(angle)*reach+'px');
    el.style.setProperty('--party-rot',(angle*180/Math.PI+90)+'deg');
    el.style.setProperty('--party-delay', (cluster*.42+randomBetween(0,.14))+'s');
    if(style==='burst'&&ix%4===0)el.classList.add('l2-finale-spark');
  } else {
    el.style.setProperty('--party-x',randomBetween(4,96)+'%');
    el.style.setProperty('--party-y','-11%');
    el.style.setProperty('--party-dx',randomBetween(-46,46)+'px');
    el.style.setProperty('--party-dy',randomBetween(132,232)+'px');
    el.style.setProperty('--party-rot',randomBetween(-400,420)+'deg');
    el.style.setProperty('--party-delay',randomBetween(0,.48)+'s');
    if(style==='ribbon'&&ix%3===0)el.classList.add('l2-finale-ribbon');
  }
  layer.append(el);
}
const radians=deg=>deg*Math.PI/180;

// Scalable, decorative firework trails stay visible after their brief reveal.
function windowFireworkDisplay(doc, layer){
  const spec=[
    [16,29,1.08,'#f6ba63',.04],[83,25,1.18,'#8febff',.32],
    [24,78,.92,'#e69aff',.50],[77,73,.98,'#ff859f',.72],
    [51,15,.58,'#fff1a2',.90]
  ];
  const ns='http://www.w3.org/2000/svg';
  for(const [x,y,scale,color,delay] of spec){
    const burst=doc.createElementNS(ns,'svg');burst.setAttribute('viewBox','0 0 240 240');
    burst.classList.add('window-firework');
    for(const [name,value] of Object.entries({'--fw-x':x+'%','--fw-y':y+'%','--fw-scale':scale,'--fw-color':color,'--fw-delay':delay+'s'}))burst.style.setProperty(name,value);
    for(let i=0;i<30;i++){
      const a=i*2*Math.PI/30, len=78+(i*17%25), hue=i%5===0?'#fff3d2':color;
      const origin=21+(i*11%15), bend=(i%2?-1:1)*9;
      const x1=120+Math.cos(a)*origin,y1=120+Math.sin(a)*origin;
      const x2=120+Math.cos(a)*len,y2=120+Math.sin(a)*len;
      const path=doc.createElementNS(ns,'path');
      path.setAttribute('d',`M${x1},${y1} Q${(120+x2)/2+Math.sin(a)*bend},${(120+y2)/2-Math.cos(a)*bend} ${x2},${y2}`);
      path.setAttribute('stroke',hue);path.setAttribute('stroke-width',i%4===0?'2.2':'1.35');
      path.setAttribute('stroke-opacity',i%3===0?'.82':'.55');path.setAttribute('stroke-linecap','round');
      path.setAttribute('fill','none');path.setAttribute('stroke-dasharray',i%3===0?'1 4 11 2':'1 4 7 2');
      const spark=doc.createElementNS(ns,'circle');
      spark.setAttribute('cx',120+Math.cos(a)*(len+6));spark.setAttribute('cy',120+Math.sin(a)*(len+6));
      spark.setAttribute('r',i%4===0?'2':'1.25');spark.setAttribute('fill',hue);
      burst.append(path,spark);
    }
    layer.append(burst);
  }
}

export function playActivityFinale(kind, section){
  const p=profiles[kind];
  if(!p||!section.isConnected)return null;
  const doc=section.ownerDocument;
  section.dataset.finale=p.style;
  const layer=doc.createElement('div');layer.className='l2-finale-layer';layer.setAttribute('aria-hidden','true');
  section.querySelector('.completion')?.append(layer);
  const quietMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(kind==='window'){
    layer.classList.add('window-firework-display');
    windowFireworkDisplay(doc,layer);
    if(quietMotion)layer.classList.add('l2-finale-still');
  }else if(quietMotion){
    layer.classList.add('l2-finale-still');
  }else{
    const count=p.style==='fireworks'?60:p.style==='burst'?30:36;
    for(let i=0;i<count;i++)decorateParticle(doc,layer,p,i,count);
  }
  const stopSound=quietSound(p, section);
  return ()=>{stopSound();layer.remove();};
}
