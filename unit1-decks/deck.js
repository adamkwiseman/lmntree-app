import inventory from './inventory.js';
import {asset,safeURL,spoken,beatAudio,phonicsAudio} from './media.js';
const q=new URLSearchParams(location.search);
const n=Number(q.get('lesson')||1);
const lesson=Number.isInteger(n)&&n>=1&&n<=5?n:1;
let lang=q.get('lmnLang')||'';
if(!lang)try{lang=sessionStorage.getItem('lmn.study-language.v1.code')||localStorage.getItem('lmnLang')||'';}catch{}
if(!/^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,2}$/i.test(lang))lang='';
const main=document.querySelector('main');
const url=(dest='index.html',more={},l=lesson)=>{
  const p=new URLSearchParams({lesson:l,review:'1',...more});
  if(lang)p.set('lmnLang',lang);
  return dest+'?'+p;
};
const classic=new URLSearchParams({go:'lesson',unit:1,lesson,review:'unit1-decks'});
if(lang)classic.set('lmnLang',lang);
document.querySelector('#back').href='/?'+classic;
document.querySelector('#practice').href=url('practice.html');
const dom=(tag,text,cls)=>Object.assign(document.createElement(tag),{textContent:text||'',className:cls||''});
const go=(label,href,cls)=>Object.assign(dom('a',label,cls),{href});
const btn=(label,click,cls)=>Object.assign(dom('button',label,cls),{type:'button',onclick:click});
function srcCard(c){
  const s=asset(c.ref||c.art,c.text||inventory[c.ref?.[0]]?.[c.ref?.[1]]);
  return {...c,...s,text:c.text||s.text,image:safeURL(c.image)||s.image,audio:safeURL(c.audio)||s.audio};
}
function letterColor(text){
  const node=dom('h1');
  const groups={school:'sch',show:'sh',she:'sh',shirt:'sh',shine:'sh',wash:'w',chicken:'ch',chair:'ch',choose:'ch',what:'wh',where:'wh',when:'wh',who:'wh',this:'th',that:'th',the:'th',then:'th',thank:'th',thanks:'th',three:'th',there:'th',they:'th',think:'th',plane:'pl',please:'pl',press:'pr',green:'gr',close:'cl',first:'f',seat:'s',drink:'dr',drinks:'dr',dry:'dr',bread:'br',brings:'br',water:'w',apple:'a',airport:'air',eat:'ea',eating:'ea',eight:'eigh',out:'ou',our:'ou',shut:'sh',finished:'f',follow:'f',schoolyard:'sch'};
  for(const t of text.split(/(\p{L}+(?:[’']\p{L}+)?)/u)){
    if(!/\p{L}/u.test(t)||!t)node.append(t);
    else {const clean=t.toLowerCase().replace(/[’'].*$/,'');const h=groups[clean]||t[0];node.append(dom('span',t.slice(0,h.length),'onset'),t.slice(h.length));}
  }
  return node;
}
function mediaImage(src,alt=''){
  if(!src)return null;
  const img=Object.assign(new Image(),{src,alt,decoding:'async',loading:'lazy'});
  img.onerror=()=>img.remove();
  return img;
}
let activeAudio=null,translationAbort=null,playVersion=0,timers=[],rec=null,stream=null,replay='',page=0;
function stopSpeech(){
  playVersion++;timers.forEach(clearTimeout);timers=[];translationAbort?.abort();translationAbort=null;
  activeAudio?.pause();activeAudio=null;
}
function cancelRecording(){
  if(rec?.state==='recording')rec.stop();
  stream?.getTracks().forEach(t=>t.stop());rec=null;stream=null;
}
function cleanup(){stopSpeech();cancelRecording();if(replay)URL.revokeObjectURL(replay);replay='';}
window.addEventListener('pagehide',cleanup);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cleanup();const b=main.querySelector('.mic');if(b){b.classList.remove('recording');b.textContent='● Record';b.disabled=false;}const r=main.querySelector('[data-replay]');if(r)r.hidden=true;}});
function play(src,status){
  if(!src)return false;
  activeAudio?.pause();const a=new Audio(src);activeAudio=a;
  a.addEventListener('error',()=>{if(activeAudio===a)status.textContent='This clip could not play.';},{once:true});
  a.play().catch(()=>{if(activeAudio===a)status.textContent='Tap Listen to play the clip.';});
  return true;
}
function completeStored(l){
  try{return new Set(JSON.parse(sessionStorage.getItem('lmn.u1-review-complete.'+l)||'[]'));}catch{return new Set();}
}
function saveComplete(l,id){
  try{const s=completeStored(l);s.add(id);sessionStorage.setItem('lmn.u1-review-complete.'+l,JSON.stringify([...s]));}catch{}
}
const palette=['#5872a8','#9b5845','#2b846f','#8060a2','#a27829','#537d97'];
function picker(data){
  const tabs=dom('nav','','lesson-switch');tabs.setAttribute('aria-label','Review lessons');
  for(let i=1;i<=5;i++){const a=go('Lesson '+i,url('index.html',{},i));if(i===lesson)a.setAttribute('aria-current','page');tabs.append(a);}
  const heading=dom('section','','heading');
  heading.append(dom('h1',data.title),dom('p','Pick a deck. Listen, say it, then practise.'));
  const list=dom('section','','pile-grid');
  const completed=completeStored(lesson);
  data.decks.forEach((deck,i)=>{
    const shot=deck.cards.map(srcCard).find(c=>c.image)?.image;
    const a=go('',url('index.html',{deck:deck.id}),'pile');a.style.setProperty('--h',palette[i%palette.length]);
    a.append(mediaImage(shot)||dom('div',({people:'👥',seat:'▤',plane:'✈',spark:'✧'})[deck.icon]||deck.icon||'▷','symbol'),
      dom('span',deck.title),dom('small',(completed.has(deck.id)?'✓ Reviewed · ':'')+deck.cards.length+' '+(deck.cards.length===1?'card':'cards')));
    list.append(a);
  });
  const note=dom('p','Review only. These decks do not change student progress.','status');
  main.replaceChildren(tabs,heading,list,note);
}
function card(data,deck,autoplay=false){
  cleanup();
  const card=srcCard(deck.cards[page]);
  const letter=card.text?.toLowerCase();
  const word=deck.id.startsWith('letter-sounds-')?({a:'apple',b:'boy',c:'cookie',d:'door',e:'egg',f:'fish',g:'girl',h:'home',i:'igloo',j:'juice',k:'kite',l:'look',m:'Mom'})[letter]:null;
  if(word){card.audio=phonicsAudio(letter);card.text=card.text+' · '+word;}
  const panel=dom('article','','card'),frame=dom('div','','frame'),nav=dom('nav','','nav');
  const status=dom('p','','status');status.setAttribute('role','status');
  const completed=dom('div','Card '+(page+1)+' of '+deck.cards.length+' · '+deck.title,'progress');
  const controls=dom('div','','controls');
  const sequence=Array.isArray(card.beats)&&card.beats.length;
  const marks=[];
  let prev=btn('← Back',()=>{if(page>0){page--;cardView(true);}else location.href=url();},'secondary');
  let next=btn('Next →',()=>{
    if(page===deck.cards.length-1){finish(data,deck);return;}
    page++;cardView(true);
  });
  if(page===deck.cards.length-1)next.textContent='Finish deck →';
  if(sequence){
    const line=dom('div','','beats');line.setAttribute('aria-label',card.beats.join(', '));
    for(const beat of card.beats){const el=dom('span',beat);el.setAttribute('aria-hidden','true');marks.push(el);line.append(el);}
    panel.append(line);
  }else{
    if(card.video){const v=dom('video');v.controls=true;v.playsInline=true;v.preload='none';v.src=card.video;if(card.image)v.poster=card.image;frame.append(v);}
    else {const img=mediaImage(card.image);if(img){img.loading='eager';frame.append(img);}}
    panel.append(frame,letterColor(card.text||''));
  }
  const audioForBeat=sequence?card.beats.map(beatAudio):[];
  const fullSequence=sequence&&audioForBeat.every(Boolean);
  function listen(){
    stopSpeech();status.textContent='';
    if(!sequence){if(!play(card.audio||(!word&&spoken(card.text)),status))status.textContent='English recording pending.';return;}
    const version=playVersion;
    marks.forEach(m=>m.classList.remove('seen','active'));
    if(!fullSequence)status.textContent='Preview: say each letter or number as it appears.';
    const reveal=i=>{
      if(version!==playVersion)return;
      if(i)marks[i-1].classList.remove('active');
      if(i>=marks.length)return;
      marks[i].classList.add('seen','active');
      if(fullSequence)play(audioForBeat[i],status);
      timers.push(setTimeout(reveal,1650,i+1));
    };
    reveal(0);
  }
  const speak=btn(sequence&&!fullSequence?'▷ Reveal one at a time':'▶ Listen',listen);
  if(!sequence&&!card.audio&&(word||!spoken(card.text))) {speak.disabled=true;status.textContent='English recording pending.';}
  else if(sequence&&!fullSequence)status.textContent='Preview: English recording pending.';
  controls.append(speak);
  if(!sequence){
    const playTake=btn('▶ My recording',()=>{stopSpeech();if(replay)play(replay,status);},'secondary');playTake.hidden=true;playTake.dataset.replay='yes';
    const mic=btn('● Record',async()=>{
      if(rec?.state==='recording'){rec.stop();return;}
      if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status.textContent='Recording isn’t available on this device.';return;}
      stopSpeech();
      mic.disabled=true;
      try{
        const now=panel;
        const micStream=await navigator.mediaDevices.getUserMedia({audio:true});
        if(!now.isConnected||document.hidden){micStream.getTracks().forEach(t=>t.stop());return;}
        stream=micStream;const recorder=new MediaRecorder(micStream);rec=recorder;const bits=[];
        const timer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},12000);
        recorder.ondataavailable=e=>{if(e.data.size)bits.push(e.data);};
        recorder.onstop=()=>{
          clearTimeout(timer);micStream.getTracks().forEach(t=>t.stop());
          if(!now.isConnected||document.hidden||rec!==recorder)return;
          rec=null;stream=null;mic.classList.remove('recording');mic.textContent='● Record again';
          status.textContent='Your recording stays on this device.';
          if(replay)URL.revokeObjectURL(replay);
          if(bits.length){replay=URL.createObjectURL(new Blob(bits,{type:recorder.mimeType}));playTake.hidden=false;play(replay,status);}
        };
        recorder.start();mic.textContent='■ Stop';mic.classList.add('recording');status.textContent='Recording…';
      }catch{stream?.getTracks().forEach(t=>t.stop());stream=null;status.textContent='Microphone unavailable. You can still say it aloud.';}
      finally{mic.disabled=false;}
    },'mic');
    controls.append(mic,playTake);
  }
  const strip=dom('p','','status');strip.hidden=true;
  if(!sequence&&card.text.length>1&&lang&&lang!=='en'){
    const trans=btn('🌐 Translate',async()=>{
      stopSpeech();
      const ver=playVersion;status.textContent='Getting translation…';strip.hidden=true;
      try{
        translationAbort=new AbortController();
        const translate=await import('./translate.js');
        const result=await translate.resolveTranslation(card.text,lang,translationAbort.signal);
        if(ver!==playVersion||!panel.isConnected)return;
        if(!result?.audio)throw Error();
        if(result.text){strip.textContent=result.text;strip.hidden=false;strip.dir='auto';}
        if(!play(result.audio,status))throw Error();
        status.textContent='';
      }catch{if(ver===playVersion&&panel.isConnected)status.textContent='Spoken translation is not available for this card.';}
    },'secondary');
    controls.append(trans);
  }
  panel.append(strip,controls,status);
  nav.append(prev,go('All decks',url(),'button secondary'),next);
  main.replaceChildren(completed,panel,nav);
  if(autoplay&&(sequence||card.audio))listen();
}
function finish(data,deck){
  cleanup();saveComplete(lesson,deck.id);
  const panel=dom('section','','card');
  panel.append(dom('h1','✓ Deck complete'),dom('p',deck.title));
  const actions=dom('div','','controls cta');
  const next=data.decks[data.decks.indexOf(deck)+1];
  const drills=Array.isArray(deck.practice)?deck.practice:deck.practice?[deck.practice]:[];
  drills.forEach((drill,i)=>actions.append(go(drills.length===1?'Try this practice →':(drill.title||'Practice '+(i+1))+' →',url('practice.html',{deck:deck.id,activity:drill.id||String(i+1)}),'button')));
  if(next)actions.append(go('Next deck →',url('index.html',{deck:next.id}),'button secondary'));
  actions.append(go('All decks',url(),'button secondary'));
  panel.append(actions);main.replaceChildren(panel);
}
let cardView=()=>{};
try{
  const r=await fetch('./curriculum.json');if(!r.ok)throw Error();
  const data=(await r.json()).find(d=>d.lesson===lesson);
  if(!data)throw Error();
  const deck=data.decks.find(d=>d.id===q.get('deck'));
  if(deck){cardView=(auto=false)=>card(data,deck,auto);cardView(true);}else picker(data);
}catch{main.replaceChildren(dom('h1','Decks unavailable'),go('Back to LMN Tree','/','button'));}
