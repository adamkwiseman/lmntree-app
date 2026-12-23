// Unit 2 study-only learner surface, adapted from the established Unit 1 ring-bound cards. The parent course owns progress and language.
import '/unit1-decks/u1l3/voice.js?v=1';
export async function startStudy(PACK){
const number=PACK.data.lesson;
const css=document.createElement('link');
css.rel='stylesheet';css.href='/unit1-decks/arrival/lesson.css?v=scene1';
const loaded=new Promise(resolve=>{css.onload=css.onerror=resolve});
document.head.append(css);
await loaded;
document.querySelectorAll('link[rel="stylesheet"]').forEach(e=>{if(e!==css)e.remove()});
const unitStyle=document.createElement('link');unitStyle.rel='stylesheet';unitStyle.href='/unit2-manga/study/study.css?v=1';document.head.append(unitStyle);
document.title=PACK.data.title+' · Unit 2 Lesson '+number+' · LMN Tree English';
document.body.innerHTML='<div id="root"><main id="app" tabindex="-1"></main><nav id="nav" data-lmn-frame-nav aria-label="Lesson navigation"></nav></div><dialog id="drawer" aria-label="Choose a deck"></dialog><div id="notice" role="status" hidden></div>';
(()=>{
'use strict';
const {data:D,assets,timings,models,locales}=PACK,
 $=id=>document.getElementById(id), app=$('app'), root=$('root'), nav=$('nav'), q=new URLSearchParams(location.search),
 C=Object.fromEntries(D.clips.map(c=>[c.key,c])), acts=Object.fromEntries(D.activities.map(a=>[a.id,a])),
 src=name=>assets[name]||'', speech=k=>C[k]?.text||'', media=k=>models[C[k]?.id]||null;
const part=D.lesson;
let lang=q.get('lmnLang')||'',current='',cleanup=null, inputKey=null, playing=null,sfx=null,cancel=null,epoch=0,noticeTimer=0,turn=0,cancelFX=0;
// Match the route selected by the launcher, then the session and shared language.
function lessonLanguage(value){
 const code=String(value||'').trim().replaceAll('_','-');
 if(!/^[a-z]{2,3}(?:-[a-z0-9]{1,8}){0,5}$/i.test(code)||code.length>35)return '';
 return code.split('-').map((part,i)=>!i?part.toLowerCase():part.length===2?part.toUpperCase():part.length===4?part[0].toUpperCase()+part.slice(1).toLowerCase():part).join('-');
}
lang=lessonLanguage(lang);
if(!lang&&window.parent===window)try{lang=lessonLanguage(sessionStorage.getItem('lmn.study-language.v1.code'))}catch{}
if(!lang&&window.parent===window)try{lang=lessonLanguage(localStorage.getItem('lmnLang'))}catch{}
const icons={
 speaker:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 9h18M3 15h18"/>',
 left:'<path d="M20 12H4m7-7-7 7 7 7"/>',right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 book:'<path d="M12 6q-4-3-10-1v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14"/>',
 play:'<path d="M6 3 21 12 6 21z" fill="currentColor"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="5"/>',check:'<path d="m4 12 5 5L20 6"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6"/>',
 cards:'<rect x="2" y="7" width="17" height="13" rx="2"/><path d="M5 4h15q2 0 2 2v10M6 12h8m-8 4h5"/>',
 grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',again:'<path d="M4 9a8 8 0 1 1 1 8M4 3v6h6"/>',
 note:'<path d="M13 4H4v17h16v-9M9 15l1-4 9-9 3 3-9 9z"/>',audio:'<path d="M3 10v4m4-9v14m5-17v20m5-16v12m4-9v6"/>'};
const icon=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">'+(icons[n]||'')+'</svg>';
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const btn=(id,body,label,cls='')=>'<button class="btn '+cls+'" id="'+id+'" aria-label="'+escapeHTML(label)+'" title="'+escapeHTML(label)+'">'+body+'</button>', on=(id,fn)=>{if($(id))$(id).onclick=fn}, pic=(a,alt='',cls='')=>'<img class="'+cls+'" draggable="false" alt="'+escapeHTML(alt)+'" src="'+escapeHTML(src(a))+'">', bg=(name)=>{root.style.setProperty('--bg','url("'+src(name)+'")')},
 art=name=>'<figure class="art natural">'+pic(name)+'</figure>';
function mark(text,idx=0,raw=''){
 const c=C[text];let n=idx;
 return (raw||c.text).split(/([a-zA-Z’']+)/g).map((w,i)=>{if(i%2===0)return escapeHTML(w);let g=c.onsets[n++]||w[0];return '<span class="unitword"><b class="red">'+escapeHTML(w.slice(0,g.length))+'</b>'+escapeHTML(w.slice(g.length))+'</span>'}).join('');
}
function note(text){clearGlobeStatus();clearTimeout(noticeTimer);$('notice').textContent=text;$('notice').hidden=false;noticeTimer=setTimeout(()=>$('notice').hidden=true,2900)}
function halt(){
 cancelTranslation();clearGlobeStatus();
 epoch++;if(playing){playing.pause();playing=null}if(cancel){cancel(false);cancel=null}
 if(sfx){sfx.pause();sfx=null}clearTimeout(cancelFX);
}
function stop(){halt();window.LMNVoice?.stop()}
function fx(n){if(!src(n))return;if(sfx)sfx.pause();sfx=new Audio(src(n));sfx.volume=.56;sfx.play().catch(()=>{})}
function playURL(url,opts={},times){
 stop();const tag=epoch;
 if(!url){if(opts.manual)note('This recording is still needed.');return Promise.resolve(false)}
 return new Promise(done=>{
  const clip=playing=new Audio(url);let ix=-1,frame=0;
  function cleanupPlay(ok){if(tag===epoch){cancel=null;playing=null}cancelAnimationFrame(frame);clip.onended=clip.onerror=null;done(ok)}
  cancel=cleanupPlay;
  function sync(){if(tag!==epoch)return;
   let i=times.findLastIndex(t=>clip.currentTime>=t);
   if(i!==ix){ix=i;opts.onWord?.(i)} frame=requestAnimationFrame(sync)}
  clip.onended=()=>{opts.onWord?.(-1);cleanupPlay(true)};
  clip.onerror=()=>{if(tag===epoch)note('Audio unavailable. Tap to try again.');cleanupPlay(false)};
  clip.play().then(()=>{if(tag===epoch&&times&&opts.onWord)sync()}).catch(()=>{if(tag===epoch)note('Tap the speaker to play.');cleanupPlay(false)})
 })
}
function say(key,opts={}){return playURL(media(key),opts,timings[C[key]?.id])}
function pause(){if(!playing)return false;if(playing.paused)playing.play().catch(()=>note('Tap the speaker to replay.'));else playing.pause();return playing?.paused||false}
// Within one lesson. halt() cancels this transaction on every foreground change.
let globeRequest=null;
const globeCache=new Map();
// Only a real playing event can signal playback. The silent tap warm-up never does.
const directions=new Set(['pick','choose','open','paper',...D.activities.map(a=>a.dir)]);
function clearGlobeStatus(){
 const status=$('notice');
 if(!status?.hasAttribute('data-globe'))return;
 clearTimeout(noticeTimer);status.hidden=true;status.replaceChildren();
 status.removeAttribute('data-globe');
}
function globeStatus(type,message,value='',code=''){
 const status=$('notice');
 clearTimeout(noticeTimer);
 status.dataset.globe=type;status.replaceChildren();
 if(value){
  const line=document.createElement('bdi');line.lang=code;line.dir='auto';line.textContent=value;
  status.append(line);
 }
 const line=document.createElement('span');line.textContent=message;
 status.append(line);status.hidden=false;
 if(type==='missing')noticeTimer=setTimeout(clearGlobeStatus,value?7500:3800);
}
function languageName(code){
 try{return new Intl.DisplayNames(['en'],{type:'language'}).of(code)||code}catch{return code}
}
function cancelTranslation(){
 const job=globeRequest;
 if(!job)return;
 globeRequest=null;
 clearTimeout(job.timer);job.controller.abort();clearGlobeStatus();
 const audio=job.audio; audio.onplaying=audio.onended=audio.onerror=null;
 audio.pause();audio.removeAttribute('src');audio.load();
}
function validGlobeAudio(src){
 if(!src||typeof src!=='string')return false;
 if(/^data:audio\/(?:mpeg|mp3|ogg|wav);base64,[a-z0-9+/]+={0,2}$/i.test(src))return true;
 try{
  const u=new URL(src,location.href);
  return u.origin===location.origin&&(u.protocol==='https:'||u.protocol==='blob:')&&!u.username&&!u.password;
 }catch{return false}
}
async function translate(key){
 stop();
 const code=lessonLanguage(lang), item=C[key], base=code.split('-')[0];
 const live=location.origin==='https://app.lmntree-english.com';
 if(!code){note('Choose a language on the lesson page first.');return false}
 if(!item?.id||!item?.text||document.hidden)return false;
 // English, including regional variants, uses only the lesson's recorded model.
 if(base==='en'||base==='eng')return say(key,{manual:true});
 const pilot=['so','ti','rhg'].includes(base);
 const target=pilot?base:code;
 const text=item.text;
 const cacheKey=target+'|'+item.id;
 // Reuse only exact, approved lesson lines. Keep beta eligibility checks in the provider.
 const saved=target!=='rhg'&&locales[target]?.[item.id];
 const local=saved?.english===text?saved:null;
 let result=local?.url?{audio:local.url,text:local.text}:null;
 if(!result&&!live){note('No recorded translation for this item.');return false}
 // Never extend the eligibility of a special provider through the generic cache.
 if(!result&&!pilot)result=globeCache.get(cacheKey);
 const controller=new AbortController(), audio=new Audio();
 const job=globeRequest={audio,controller,timer:0};
 const valid=()=>globeRequest===job&&!controller.signal.aborted&&!document.hidden&&lessonLanguage(lang)===code;
 const strip=current==='study'&&$('translation');
 const direction=directions.has(key);
 let written='';
 const fail=(msg,retain=false)=>{
   if(globeRequest!==job)return false;
   if(!pilot&&!retain)globeCache.delete(cacheKey);
   cancelTranslation();
   if(!document.hidden)globeStatus('missing',msg,direction?written:'',code);
   return false;
 };
 function showText(value){
  if(!valid()||!value)return;
  written=String(value).trim().slice(0,500);
  if(!strip||!strip.isConnected)return;
  clearGlobeStatus();
  strip.lang=code;strip.dir='auto';strip.textContent=written;
  strip.style.overflowWrap='anywhere';strip.style.unicodeBidi='isolate';
 }
 function unavailable(){
  return fail(written||strip?.textContent?'Audio unavailable. Tap the globe to retry.':
   strip?'Translation unavailable. Tap the globe to try again.':'Translation audio unavailable. Tap the globe to retry.')
 }
 try{
  if(!result){
   globeStatus('loading','Getting spoken translation…');
   // Let each provider finish within its own timeout, including the text fallback.
   job.timer=setTimeout(unavailable,base==='ti'?39000:base==='rhg'?43000:25000);
   // The same audio element started by the tap will play the delayed response.
   audio.src='data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
   audio.play().catch(()=>{});
   const {resolveTranslation}=await import('/unit1-decks/u1l3/translate.js?v=directions3');
   if(!valid())return false;
   result=await resolveTranslation(text,target,controller.signal,strip||direction?showText:null);
  }
  if(!valid())return false;
  clearTimeout(job.timer);
  showText(result?.text);
  if(!validGlobeAudio(result?.audio))return unavailable();
  if(live&&!pilot&&!local?.url)globeCache.set(cacheKey,result);
  job.timer=setTimeout(unavailable,10000);
  audio.src=result.audio;
  audio.onplaying=()=>{
   if(!valid()||audio.paused||audio.currentSrc!==new URL(result.audio,location.href).href)return;
   clearTimeout(job.timer);
   if(!strip)globeStatus('playing','Playing '+languageName(code));
  };
  audio.onended=()=>{if(globeRequest===job)cancelTranslation()};
  audio.onerror=unavailable;
  await audio.play();
  return valid();
 }catch(err){return err?.name==='NotAllowedError'?fail('Tap the globe again to play the translation.',true):unavailable()}
}
function smallTools(prefix,key,label='directions'){
 return btn(prefix+'s',icon('speaker'),'Hear '+label,'listen round')+btn(prefix+'g',icon('globe'),'Translate '+label,'violet round')
}
function wire(prefix,key){on(prefix+'s',()=>say(key,{manual:true}));on(prefix+'g',()=>translate(key))}
const wait=ms=>new Promise(ok=>setTimeout(ok,ms));
async function sequence(keys,manual=false){
 let tag=turn;
 for(const k of keys){
  if(!k){const e=epoch;await wait(350);if(e!==epoch||turn!==tag)return;continue}
  if(!await say(k,{manual})||tag!==turn)return;
  let e=epoch;await wait(110);if(e!==epoch||turn!==tag)return
 }
}
function cleanupView(){
 turn++;inputKey=null;stop();window.LMNVoice?.destroy();cleanup?.();cleanup=null;
 $('notice').hidden=true;root.style.removeProperty('--bg');app.replaceChildren();nav.replaceChildren()
}
function view(kind,content='',middle='',back=null){
 cleanupView();current=kind;root.className=kind;app.innerHTML=content;app.scrollTop=0;window.scrollTo(0,0);
 {
  const routes=['home','units','lessons','lesson'],labels=['LMN Tree home','Unit picker','Lesson picker','Lesson '+part+' page'];
  const badge=i=>{
   const inside=pic(['badge-home-tree','badge-units','badge-lessons','badge-lesson'][i]);
   return btn(i===3?'lessonhome':'route'+i,inside,labels[i],'shortcut')
  };
  nav.innerHTML='<div>'+badge(0)+badge(1)+'</div><div class="middle">'+middle+'</div><div>'+badge(2)+badge(3)+'</div>';routes.forEach((route,i)=>on(i===3?'lessonhome':'route'+i,()=>go(route)))
 }
 if(back)inputKey=e=>{if(e.key==='Escape')back()};
 app.focus({preventScroll:true})
}

const embedded=window.parent!==window;
let bridge=null,checkpoint=null;
try{if(embedded&&parent.LmnShortcutFrame?.context(window)){bridge=parent.LmnShortcutFrame;checkpoint=parent.LmnRecordingFrame;bridge.ready(window)}}catch{}
const ids=D.decks.flatMap(d=>d.cards.map(c=>c.cardId));
let recorded=new Set(),required=q.get('from')==='student'&&embedded,framed=q.get('from')==='student',stateReady=!required,explained=false;
function refreshState(){
 if(!bridge)return;
 if(framed&&embedded)stateReady=false;
 try{
   const s=bridge.u2StudyState(window);
   if(s&&typeof s.required==='boolean'&&Array.isArray(s.recorded)){
      required=s.required;stateReady=true;
      recorded=new Set(s.recorded.filter(id=>ids.includes(id)));
   }
 }catch{}
}
refreshState();
function lockedStudy(){
 refreshState();
 if(!framed||!embedded)return false;
 if(!bridge||!stateReady)return true;
 if(required&&ids.some(id=>!recorded.has(id)))return true;
 try{return !bridge.canOpenU2Practice(window)}catch{return true}
}
function page(path,more={}){
 const u=new URL(path,location.origin);
 u.searchParams.set('lesson',String(part));
 if(q.get('from')==='student'||q.get('from')==='demo')u.searchParams.set('from',q.get('from'));
 if(lang)u.searchParams.set('lmnLang',lang);
 if(q.get('preview')==='1')u.searchParams.set('preview','1');
 for(const [key,value] of Object.entries(more))if(value!==undefined)u.searchParams.set(key,String(value));
 return u.href
}
function go(route){
 stop();
 if(bridge){bridge.go(window,route);return}
 const url=new URL('/',location.origin);
 if(route!=='home')url.searchParams.set('go',route);
 if(route==='lessons'||route==='lesson')url.searchParams.set('unit','2');
 if(route==='lesson')url.searchParams.set('lesson',String(part));
 if(lang)url.searchParams.set('lmnLang',lang);
 location.assign(url.href)
}
function hub(){go('lesson')}
function nextMissing(){
 for(let i=0;i<D.decks.length;i++){
  const j=D.decks[i].cards.findIndex(c=>!recorded.has(c.cardId));if(j>=0){card(i,j);return true}
 }
 return false
}
let finishing=false;
async function openPractice(id){
 if(lockedStudy()){
  if(!stateReady){note('Open this study lesson from the lesson page to save your work.');return}
  if(required&&nextMissing())return;
  if(!required&&ids.some(id=>!recorded.has(id))){note('Return to the lesson page to open the practice activities.');return}
  if(!bridge?.u2StudyFinish||finishing){if(!finishing)note('Completion could not be saved. Return to the lesson page and try again.');return}
  const previousTurn=turn;finishing=true;
  note('Saving your completed study cards…');if($('prac'))$('prac').disabled=true;
  try{await bridge.u2StudyFinish(window)}catch{}finally{finishing=false;if($('prac'))$('prac').disabled=false}
  if(previousTurn!==turn)return;
  if(lockedStudy()){
   note('Completion could not be saved. Tap Save completion to try again.');return
  }
 }
 stop();
 if(bridge){
  try{if(bridge.openU2Practice(window,id))return}catch{}
  if(framed){hub();return}
 }
 location.assign(page('/unit2-manga/practice/',id?{activity:id}:{}))
}
function huddleLinks(dlg){
 if(q.get('from')==='student'||bridge)return;
 const tray=document.createElement('nav');tray.className='lesson-links';tray.setAttribute('aria-label','Switch study lesson');
 for(let n=1;n<=12;n++){
  const a=document.createElement('a');a.textContent=String(n);a.href=page('/unit2-manga/study/index.html',{lesson:n});
  a.setAttribute('aria-label','Lesson '+n);if(n===part)a.setAttribute('aria-current','page');
  a.addEventListener('click',e=>{
   if(n===part){e.preventDefault();dlg.close();return}
   if(bridge){e.preventDefault();location.assign(new URL('/?go=lesson&unit=2&lesson='+n+(lang?'&lmnLang='+encodeURIComponent(lang):''),location.origin).href)}
  });
  tray.append(a)
 }
 dlg.append(tray)
}
const deckDone=new Set();
function desk(last=-1){
 refreshState();
 const needs=lockedStudy();
 let piles=D.decks.map((d,i)=>{
  const done=required?d.cards.every(c=>recorded.has(c.cardId)):deckDone.has(i);
  return btn('d'+i,'<span class="stack">'+pic(d.cover,'','stackart')+'<span class="badge">'+(done?'✓':i+1)+'</span><strong>'+escapeHTML(d.title)+'<small>'+d.cards.length+' cards</small></strong>'+pic('metal-ring','','ring')+'</span>','Deck '+(i+1)+' · '+d.title,'pile')
 }).join('');
 const linked=last<0||needs?'':'<div class="recos">'+D.decks[last].links.filter(id=>acts[id]).map(id=>btn('go'+id,escapeHTML(acts[id].title),acts[id].title,'gold')).join('')+'</div>';
 const status=required?'<span class="u2study-progress" role="status">'+recorded.size+' / '+ids.length+' recorded</span>':'';const savePending=needs&&stateReady&&ids.every(id=>recorded.has(id));
 view('desk','<div class="classroom">'+pic('host',D.host,'host')+'<div class="board"><h1>'+escapeHTML(D.title)+'</h1>'+status+'<div>'+smallTools('info','pick')+'</div></div></div><div class="deskarea">'+linked+'<div class="piles">'+piles+'</div></div>',
  btn('prac',icon(needs?'mic':'grid')+'<span>'+(needs?(savePending?'Save completion':'Finish recordings'):'Practice &amp; Read')+'</span>',needs?(savePending?'Save completed study cards':'Finish required recordings'):'Practice and Read','ivory')+btn('huddle',icon('cards'),'Huddle','round ivory'),hub);
 D.decks.forEach((d,i)=>on('d'+i,()=>card(i,0)));
 if(last>=0)D.decks[last].links.filter(id=>acts[id]).forEach(id=>on('go'+id,()=>openPractice(id)));
 wire('info','pick');on('prac',()=>openPractice());$('prac').classList.toggle('required',needs);on('huddle',drawer);
 say(last<0?'pick':'done')
}
function drawer(){
 const dlg=$('drawer');dlg.innerHTML='<h2>Study Cards</h2><div>'+D.decks.map((d,i)=>btn('h'+i,escapeHTML(d.title),d.title,'ivory')).join('')+'</div>'+btn('hide',icon('close'),'Close','round navy');
 D.decks.forEach((d,i)=>on('h'+i,()=>{dlg.close();card(i,0)}));on('hide',()=>dlg.close());huddleLinks(dlg);dlg.showModal()
}
function card(i,j){
 refreshState();
 const d=D.decks[i],c=d.cards[j],k=c.key,end=j===d.cards.length-1;
 const req=required&&!recorded.has(c.cardId);
 view('study','<div class="cardwrap"><article class="paper">'+pic('metal-ring','','ring')+'<div class="cardimg">'+art(c.art)+'</div><div class="cardtext"><div class="cardtop"><span>'+escapeHTML(d.title)+'</span><span>'+(j+1)+' / '+d.cards.length+'</span></div><div class="word" style="--size:'+(speech(k).length>41?4.1:speech(k).length>29?4.9:speech(k).length>22?5.6:speech(k).length>10?6.6:8.5)+'cqw">'+mark(k)+'</div><div class="toolbar">'+btn('listen',icon('speaker')+'Listen','Listen','listen')+btn('trans',icon('globe'),'Translate this card','violet round')+'</div><div id="translation" dir="auto" role="status" aria-live="polite"></div><div id="recording"></div><p id="study-state" class="u2study-mark" role="status">'+(req?'Record to save this card.':required?'✓ Recorded':'')+'</p></div></article></div>',
 btn('prev',icon('left'),'Previous card','round ivory')+btn('piles',icon('cards'),'All decks','round ivory')+btn('next',icon(end?'check':'right'),end?'Finish deck':'Next card','round teal'));
 function next(){if(!end)card(i,j+1);else{if(!required||d.cards.every(c=>recorded.has(c.cardId)))deckDone.add(i);desk(i)}}
 function prev(){j?card(i,j-1):desk()}
 on('prev',prev);on('piles',()=>desk());on('next',next);on('listen',()=>say(k,{manual:true}));on('trans',()=>translate(k));
 inputKey=e=>{if(e.key==='ArrowRight'&&!e.altKey&&!e.metaKey)next();if(e.key==='ArrowLeft'&&!e.altKey&&!e.metaKey)prev();if(e.key==='Escape')desk()};
 if(!explained&&j===0&&media('say')){explained=true;sequence(['say',k])}else say(k);
 const cardTurn=turn;let saving=false;
 window.LMNVoice?.mount($('recording'),{text:speech(k),url:media(k),stopAudio:halt,onRecord:async({pace})=>{
  $('next')?.classList.toggle('happy',pace===true);
  if(!required||recorded.has(c.cardId)||saving)return;
  if(!bridge||!stateReady){note('Recording check was not saved. Open this lesson from the lesson page.');return}
  saving=true;
  let ok=false;
  try{ok=await bridge.u2StudySave(window,c.cardId)}catch{}finally{saving=false}
  if(ok===true)recorded.add(c.cardId);
  if(turn!==cardTurn)return;
  $('study-state').textContent=ok===true?'✓ Recorded':'Recording check not saved. Try again.';
 }})
}
document.addEventListener('keydown',e=>{
 if($('drawer').open||e.target.closest('input,textarea,select,[contenteditable=true]'))return;
 if(['ArrowLeft','ArrowRight','Escape'].includes(e.key)&&inputKey){e.preventDefault();inputKey(e)}
});
window.addEventListener('pagehide',cleanupView,{once:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
for(const [name,stem] of Object.entries({wood:'desk-picker-wood',room:'classroom-whiteboard',cork:'cork-grain',font:'sentence-lexend'}))document.documentElement.style.setProperty('--'+name,'url("'+src(stem)+'")');
const deck=Number(q.get('deck'));if(Number.isInteger(deck)&&deck>=1&&deck<=D.decks.length)card(deck-1,0);else desk();
})();
}

