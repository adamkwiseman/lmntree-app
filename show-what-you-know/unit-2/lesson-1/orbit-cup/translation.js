(()=>{'use strict';
const data=window.NorthlineTranslations;
const {langs:standardLanguages,aliases,endpoint}=window.NorthlineSiteTranslation;
const spokenPilot=window.LmnSpokenPilot, langs=spokenPilot?.extend(standardLanguages)||standardLanguages;
const normalized=x=>String(x||'').trim().toLowerCase().replaceAll('_','-');
const toCode=input=>{
 const raw=normalized(input),alias=Object.hasOwn(aliases,raw)?aliases[raw]:raw;
 return langs.find(l=>normalized(l.code)===alias)?.code||langs.find(l=>normalized(l.code)===alias.split('-')[0])?.code||'';
};
const query=w=>{try{return w&&new URLSearchParams(w.location.search).get('lmnLang');}catch{return '';}};
const saved=(w,key)=>{try{return w&&w.localStorage.getItem(key);}catch{return '';}};
const session=w=>{try{return w.sessionStorage.getItem('lmn.study-language.v1.code')}catch{return ''}};
const select=document.querySelector('#translationLanguage');
select.add(new Option('Choose language',''));
for(const {code,label} of langs)select.add(new Option(label,code));
select.value=toCode(query(window))||toCode(query(window.parent))||toCode(session(window))||toCode(session(window.parent))||toCode(saved(window,'lmnLang'))||toCode(saved(window.parent,'lmnLang'))||toCode(saved(window,'northlineTranslationLang'))||'';
const label='Listen to audio translation';
const playIcon='🌐';
const gameDirections={'GAME-CHOICE':'Play a round or return to the English questions. Games do not change your English score.','GAME-hoops':'Use the arrow keys to move, F to shoot, D to steal, and A to pass.','GAME-orbit-cup':'Use the arrow keys to move, F to intercept, A to pass, and Space to shoot.','GAME-rio-run':'Steer with the left and right arrows or drag on the road. Down brakes and Space jumps.','GAME-northline-relay':'Use the arrow keys to steer. Space eases off and X increases throttle. P pauses.','GAME-starlight':'Use left and right to move, Space to jump, Up to climb vines, and Down to descend.','GAME-mech-dance-off':'Type or tap the matching key when it lights up green. Complete the dance moves.','GAME-galaxy-guardians':'Drag your ship to rescue astronauts. Dodge the rocks.','GAME-bubble-tea-boulevard':'Pick one ingredient from each row to match the order. Tap Serve for each drink.','GAME-lantern-lane':'Tap the tiles to turn them. Connect the path to light the lanterns and guide the fox home.'};
const orbitKeys={ORINTRO:'INTRO-01',ORLEG1:'LEG-01',ORLEG2:'LEG-02','ORFDA-LEG3':'LEG-03',ORBONUS:'LEG-04',ORFINISH:'FINISH'};
const markup=(key)=>(gameDirections[key]||data[key]||orbitKeys[key]||window.OrbitGuide?.lines[key]||window.OrbitGuide?.cues[key])?'<button type="button" data-nr-translation="'+key+'" class="translationPlay" aria-label="'+label+'"'+'>'+playIcon+'</button>':'';
let button=null, pending=null;
const cache=new Map();
function sourceText(key){
 if(gameDirections[key])return gameDirections[key];
 if(orbitKeys[key])return window.OrbitCopy[orbitKeys[key]];
 if(window.OrbitGuide?.lines[key]||window.OrbitGuide?.cues[key])return window.OrbitGuide.lines[key]||window.OrbitGuide.cues[key];
 const clips=window.CLIPS;
 const clip=(...ids)=>ids.map(i=>clips[i]).filter(Boolean).join(' ');
 const target=window.CARDS.find(q=>q.id===key);
 if(target?.type==='B'||target?.type==='C')return clip(...target.prompt);
 return ({
  INTRO:()=>clip('INTRO-01'), WARM:()=>'Choose the star, then tap the box. You can also drag the star into the box.',
  PARTA:()=>clip('A-START','A-ALT'), PARTB:()=>clip('B-START'), PARTC:()=>clip('C-START'),
  LEG1:()=>clip('LEG-01')+' Use the arrow keys or the controls below the game. Press X to speed up and Space to slow down. To land, slow down and hold the down arrow.',
  LEG2:()=>clip('LEG-02')+' Use the arrow keys or the controls below the game. Use the up arrow to accelerate, the down arrow or Space to brake, and X to boost.',
  LEG3:()=>clip('LEG-03')+' Use the left and right arrows or the controls below the game. Press the up arrow or Space to speed up and the down arrow or X to slow down.',
  REVIEW:()=>clip('REVIEW')+' You can still earn part of the points by answering correctly on a later try.',
  BREAK:()=>'Continue with the questions you have left. You can take a short break if you need one.'
 })[key]?.()||'';
}
function plainTranslation(value){
 if(typeof value!=='string')return '';
 // Decode HTML-escaped translation text before sending it to text-to-speech.
 // Only matched entity tokens are parsed, never arbitrary translated markup.
 const decoder=document.createElement('textarea');
 return value.replace(/&(?:#\d{1,8}|#x[0-9a-f]{1,8}|[a-z][a-z0-9]{1,31});/gi,entity=>{
  decoder.innerHTML=entity;
  return decoder.value;
 }).trim();
}
async function request(action,text,lang,signal){
 const result=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({action,text,lang}),signal});
 if(!result.ok)throw Error('Translation service unavailable');
 return result.json();
}
async function resolve(key,code){
 const fixed=data[key]?.[code]||'', english=sourceText(key), pack=fixed?'translation-audio/'+code+'/'+key+'.mp3':'';
 if(!english||!code)return {path:'',text:'',notice:''};
 if(code==='en')return {path:'',text:english,notice:'Use the recorded English Listen button when available.'};
 if(spokenPilot?.use(code)){
  if(code==='ti'){const line=await spokenPilot.tigrinyaCard?.(english);if(line?.path)return line;}
  return spokenPilot.resolve(english,code);
 }
 if(navigator.onLine===false)return {path:pack,text:fixed,notice:pack?'':'Connect to the internet to hear this language.'};
 const id=code+':'+key;
 if(cache.has(id))return cache.get(id);
 const ctl=new AbortController();pending=ctl;let translated='';
 const timer=setTimeout(()=>ctl.abort(),7800);
 try{
  translated=code==='en'?english:plainTranslation((await request('translate',english,code,ctl.signal)).translation);
  if(typeof translated!=='string'||!(translated=translated.trim()))throw Error('No translation');
  const voice=(await request('speak',translated,code,ctl.signal)).audio;
  if(typeof voice!=='string'||voice.length<40||voice.length>3_000_000||!/^[A-Za-z0-9+/=]+$/.test(voice))throw Error('No translation audio');
  const result={path:'data:audio/mpeg;base64,'+voice,text:translated,notice:''};
  if(cache.size>=110)cache.delete(cache.keys().next().value);
  cache.set(id,result);return result;
 }catch{
  return {path:pack,text:translated||fixed,notice:pack?'':translated?'Audio unavailable for this language. Read the translation below.':'Translation unavailable. Try again when you are online.'};
 }finally{
  clearTimeout(timer);if(pending===ctl)pending=null;
 }
}

function clear(){pending?.abort();pending=null;if(button){button.removeAttribute('aria-busy');button=null;}const box=document.querySelector('#translationFallback');if(box){box.replaceChildren();box.hidden=true;}}
function show(value,code){
 const box=document.querySelector('#translationFallback');
 if(!box||!value)return;
 const p=document.createElement('span');p.dir='auto';p.lang=code;p.textContent=value;box.replaceChildren(p);box.hidden=false;
}
function start(el){clear();const box=document.querySelector('#translationFallback');if(box)box.hidden=true;button=el;el.setAttribute('aria-busy','true');}
function stop(el){if(button===el){el.removeAttribute('aria-busy');button=null;}}
const onChange=fn=>select.addEventListener('change',()=>{document.querySelectorAll('[data-nr-translation]').forEach(b=>{b.hidden=false;b.style.display='';});try{localStorage.setItem('northlineTranslationLang',select.value);if(select.value){localStorage.setItem('lmnLang',select.value);sessionStorage.setItem('lmn.study-language.v1.code',select.value);}}catch{}fn();});
window.NorthlineTranslate=Object.freeze({markup,start,stop,clear,show,onChange,resolve,isBusy:()=>Boolean(button),pick:()=>select.focus(),code:()=>select.value});})();
