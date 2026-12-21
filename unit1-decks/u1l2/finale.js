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

export function playActivityFinale(kind, section){
  const p=profiles[kind];
  if(!p||!section.isConnected)return null;
  const doc=section.ownerDocument;
  section.dataset.finale=p.style;
  const layer=doc.createElement('div');layer.className='l2-finale-layer';layer.setAttribute('aria-hidden','true');
  section.querySelector('.completion')?.append(layer);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    layer.classList.add('l2-finale-still');
  }else{
    const count=p.style==='fireworks'?60:p.style==='burst'?30:36;
    for(let i=0;i<count;i++)decorateParticle(doc,layer,p,i,count);
  }
  const stopSound=quietSound(p, section);
  return ()=>{stopSound();layer.remove();};
}
