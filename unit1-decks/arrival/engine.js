import {inkPanel, assignCue} from '/unit1-decks/ink-practice.js?v=ink27';
// Shared Unit 1 study and practice controls. The course owns progress and language.
import '../u1l3/voice.js?v=1';
import './reader.js?v=scene1';
export async function startLesson(PACK){
const number=PACK.data.lesson;
const css=document.createElement('link');
css.rel='stylesheet';css.href='/unit1-decks/arrival/lesson.css?v=scene1';
const loaded=new Promise(resolve=>{css.onload=css.onerror=resolve});
document.head.append(css);
await loaded;
document.querySelectorAll('link[rel="stylesheet"]').forEach(e=>{if(e!==css)e.remove()});
const variety=document.createElement('link');variety.rel='stylesheet';variety.href='/unit1-decks/ink-practice.css?v=ink27';document.head.append(variety);
document.title=PACK.data.title+' · Unit 1 Lesson '+number+' · LMN Tree English';
document.body.innerHTML='<div id="root"><main id="app" tabindex="-1"></main><nav id="nav" data-lmn-frame-nav aria-label="Lesson navigation"></nav></div><dialog id="drawer" aria-label="Choose a deck"></dialog><div id="notice" role="status" hidden></div>';
(()=>{
'use strict';
const {data:D,assets,timings,models,locales}=PACK,
 $=id=>document.getElementById(id), app=$('app'), root=$('root'), nav=$('nav'), q=new URLSearchParams(location.search),
 C=Object.fromEntries(D.clips.map(c=>[c.key,c])), acts=Object.fromEntries(D.activities.map(a=>[a.id,a])),
 src=name=>assets[name], speech=k=>C[k]?.text||'', media=k=>models[C[k]?.id]||null;
assignCue(D.activities,C,models);
const part=D.lesson;
let lang=q.get('lmnLang')||'',current='',cleanup=null, inputKey=null, playing=null,sfx=null,cancel=null,epoch=0,noticeTimer=0,turn=0,cancelFX=0;
// Match the route selected by the launcher, then the session and shared language.
function lessonLanguage(value){
 const code=String(value||'').trim().replaceAll('_','-');
 if(!/^[a-z]{2,3}(?:-[a-z0-9]{1,8}){0,5}$/i.test(code)||code.length>35)return '';
 return code.split('-').map((part,i)=>!i?part.toLowerCase():part.length===2?part.toUpperCase():part.length===4?part[0].toUpperCase()+part.slice(1).toLowerCase():part).join('-');
}
lang=lessonLanguage(lang);
if(!lang&&window.parent!==window)try{
 const c=parent.LmnShortcutFrame?.context(window);
 lang=lessonLanguage(c?.lang||c?.language||c?.lmnLang);
}catch{}
if(!lang)try{
 if(sessionStorage.getItem('lmn.language-signed-out.v1')!=='yes'){
  const scope=q.get('from')==='demo'||q.get('preview')==='1'?'preview':'code';
  lang=lessonLanguage(sessionStorage.getItem('lmn.study-language.v1.'+scope))||lessonLanguage(localStorage.getItem('lmnLang'));
 }
}catch{}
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
const btn=(id,body,label,cls='')=>'<button class="btn '+cls+'" id="'+id+'" aria-label="'+label+'" title="'+label+'">'+body+'</button>', on=(id,fn)=>{if($(id))$(id).onclick=fn}, pic=(a,alt='',cls='')=>'<img class="'+cls+'" draggable="false" alt="'+alt+'" src="'+src(a)+'">', bg=(name)=>{root.style.setProperty('--bg','url("'+src(name)+'")')},
 art=name=>'<figure class="art '+(name==='fScene'?'wide-scene':/^f[0-9]/.test(name)||number===5?'natural':('white square '+(/^cropleft/.test(name)?'leftHalf':/^cropright/.test(name)?'rightHalf':/^tone/.test(name)?'colourChip':'')))+'">'+pic(name)+'</figure>';
function mark(text,idx=0,raw=''){
 const c=C[text];let n=idx;
 return (raw||c.text).replace(/[a-zA-Z’']+/g,w=>{let g=c.onsets[n++]||w[0];return '<span class="unitword"><b class="red">'+w.slice(0,g.length)+'</b>'+w.slice(g.length)+'</span>'});
}
function note(text){clearGlobeStatus();clearTimeout(noticeTimer);$('notice').textContent=text;$('notice').hidden=false;noticeTimer=setTimeout(()=>$('notice').hidden=true,2900)}
function halt(){
 cancelTranslation();clearGlobeStatus();
 epoch++;if(playing){playing.pause();playing=null}if(cancel){cancel(false);cancel=null}
 if(sfx){sfx.pause();sfx=null}clearTimeout(cancelFX);
}
function stop(){halt();window.LMNVoice.stop()}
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
 if(type==='missing'||type==='text')noticeTimer=setTimeout(clearGlobeStatus,value?7500:3800);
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
 const allowText=current!=='reader'||directions.has(key)||key==='openBook';
 let written='';
 const fail=(msg,retain=false)=>{
   if(globeRequest!==job)return false;
   if(!pilot&&!retain)globeCache.delete(cacheKey);
   cancelTranslation();
   if(!document.hidden)globeStatus('missing',msg,written,code);
   return false;
 };
 function showText(value){
  if(!valid()||!value||!allowText)return;
  written=String(value).trim().slice(0,500);
  if(!strip||!strip.isConnected){
   if(!strip&&written)globeStatus('loading',languageName(code),written,code);
   return;
  }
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
   const {resolveTranslation}=await import('../u1l3/translate.js?v=directions3');
   if(!valid())return false;
   result=await resolveTranslation(text,target,controller.signal,allowText?showText:null);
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
   if(!strip)globeStatus('playing',languageName(code),written,code);
  };
  audio.onended=()=>{
   if(globeRequest!==job)return;
   cancelTranslation();
   if(written&&!strip)globeStatus('text',languageName(code),written,code);
  };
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
 turn++;inputKey=null;stop();window.LMNVoice.destroy();cleanup?.();cleanup=null;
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
const backBtn=(label='Back')=>btn('back',icon('left'),label,'round ivory');
const linkBtn=(n,t,c='ivory')=>btn(n,t,t,c);
const shuffle=arr=>{let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// The course owns progression. An unframed link is for practice only.
const embedded=window.parent!==window;
let bridge=null,checkpoint=null;
try{
 if(embedded&&parent.LmnShortcutFrame?.context(window)){
  bridge=parent.LmnShortcutFrame;
  checkpoint=parent.LmnRecordingFrame;
  bridge.ready(window);
 }
}catch{}
const inStudy=()=>/^\/unit1-decks\/(?:index\.html)?$/.test(location.pathname);
const inBuilder=()=>location.pathname.startsWith('/practice/sentence-builder/');
const links=D.links;
function go(route){
 stop();
 if(bridge){
  if(route==='lesson'&&inBuilder()&&q.get('from')!=='student')setPath(false);
  if(!bridge.goFromStudyDeck?.(window,route))bridge.go(window,route);
  return
 }
 const url=new URL('/',location.origin);
 if(route!=='home')url.searchParams.set('go',route);
 if(route==='lessons'||route==='lesson')url.searchParams.set('unit','1');
 if(route==='lesson')url.searchParams.set('lesson',String(part));
 if(lang)url.searchParams.set('lmnLang',lang);
 location.assign(url.href)
}
function hub(){go('lesson')}
function lockedStudy(){
 return !!(bridge&&inStudy()&&q.get('from')==='student'&&!bridge.canOpenStudyPractice(window))
}
function openPractice(id){
 if(bridge&&inStudy()){
  stop();
  if(lockedStudy()){if(!bridge.openRequiredStudy(window))hub();return}
  if(bridge.openStudyPractice(window,...(links[id]||[])))return;
  if(q.get('from')==='student'){hub();return}
 }
 setPath(false);
 if(id)intro(id);else picker()
}
function openStudy(){
 if(bridge&&!inStudy()){
  stop();
  if(bridge.openMealStudy?.(window))return;
  if(q.get('from')==='student'){hub();return}
 }
 setPath(false,true);desk()
}
// Retain the existing Sentence Builder URL expected by the parent progress handler.
function setPath(build,study=false){
 const u=new URL(build?'/practice/sentence-builder/':study?'/unit1-decks/index.html':'/unit1-decks/practice.html',location.origin);
 if(build){u.searchParams.set('unit','1');u.searchParams.set('view','build')}
 u.searchParams.set('lesson',String(part));u.searchParams.set('v',D.edition);
 for(const k of ['from','review','layout'])if(q.has(k))u.searchParams.set(k,q.get(k));
 if(lang)u.searchParams.set('lmnLang',lang);
 history.replaceState(history.state,'',u.href);
}
let required=false,recorded=new Set(),partsRecorded=new Set();
function checkpointKey(n){return acts.build.rounds[n].checkpoint}
function stepReady(n){return recorded.has(checkpointKey(n))||partsRecorded.has(n)}
function enterBuilder(){
 if(!inBuilder())setPath(true);
 const saved=checkpoint?.state(window);
 required=Array.isArray(saved);
 recorded=new Set(saved||[]);partsRecorded.clear();
}
function firstSentence(){
 if(!required)return 0;
 return Math.max(0,acts.build.rounds.findIndex((_,i)=>!recorded.has(checkpointKey(i))));
}
function completedBuilder(){
 if(required&&acts.build.rounds.some((_,i)=>!recorded.has(checkpointKey(i))))return false;
 if(bridge)parent.postMessage({type:'lmn-activity-completed-v1',activity:'practice',recorded:required},location.origin);
 return true
}
function recordSentence(k,n){
 const mark=checkpointKey(n),thisTurn=turn;
 const mustSave=required&&!recorded.has(mark);
 if(mustSave){
  $('next').hidden=true;
  $('feedback').textContent='✓ Record to continue.';
 }
 let busy=false;
 mic(k,$('recording'),async()=>{
  if(!mustSave||busy||recorded.has(mark))return;
  busy=true;
  const r=acts.build.rounds[n];
  if(r.steps>1&&r.step<r.steps){
   partsRecorded.add(n);
   $('feedback').textContent='✓ Recorded';
   $('next').hidden=false;busy=false;return
  }
  if(r.steps>1&&!partsRecorded.has(n-1)){busy=false;round('build',n-1);return}
  let ok=false;try{ok=await checkpoint.save(window,mark)}catch{}
  busy=false;
  if(turn!==thisTurn)return;
  if(!ok){$('feedback').textContent='Recording check not saved. Try again.';return}
  recorded.add(mark);$('feedback').textContent='✓ Recorded';
  $('next').hidden=false;
 });
}

// Demo and independent practice retain the cross-lesson Huddle. Students use only the current decks.
function huddleLinks(dlg){
 if(q.get('from')==='student')return;
 const tray=document.createElement('nav');
 tray.setAttribute('aria-label','Switch study deck lesson');tray.className='lesson-links';
 Array.from({length:15},(_,i)=>['Ahmed','Noura','Kyle','Amara','Khaleed'][i%5]).forEach((name,i)=>{
  const a=document.createElement('a'),face=document.createElement('img'),number=i+1;
  const url=new URL('/unit1-decks/index.html',location.origin);
  url.search=new URLSearchParams({lesson:String(number),review:'1',layout:'classroom-desks1'});
  if(number>=4)url.searchParams.set('v','scene1');
  if(q.get('from')==='demo')url.searchParams.set('from','demo');
  if(lang)url.searchParams.set('lmnLang',lang);
  a.href=url.href;a.setAttribute('aria-label','Lesson '+number+' · '+name);
  face.alt='';face.src='/unit1-decks/hosts/'+name.toLowerCase()+'.webp';
  a.append(face,String(number));
  if(number===part)a.setAttribute('aria-current','page');
  a.addEventListener('click',async e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
   if(number===part){e.preventDefault();dlg.close();return}
   if(!bridge?.warmStudyDeck)return;
   e.preventDefault();
   if(tray.hasAttribute('aria-busy'))return;
   tray.setAttribute('aria-busy','true');
   try{await Promise.race([bridge.warmStudyDeck(window,number),wait(2600)])}catch{}
   tray.removeAttribute('aria-busy');
   if(dlg.open&&a.isConnected)location.assign(url.href)
  });
  tray.append(a)
 });
 dlg.append(tray)
}
let explained=false;
const deckDone=new Set(),roundDone=new Set();
function desk(last=-1){
 let piles=D.decks.map((d,i)=>btn('d'+i,'<span class="stack">'+pic(d.cover,'','stackart')+'<span class="badge">'+(deckDone.has(i)?'✓':i+1)+'</span><strong>'+d.title+'<small>'+d.cards.length+' cards</small></strong>'+pic('metal-ring','','ring')+'</span>','Deck '+(i+1)+' · '+d.title,'pile')).join('');
 const needs=lockedStudy();
 const linked=last<0||needs?'':'<div class="recos">'+D.decks[last].links.map(id=>linkBtn('go'+id,acts[id].title,'gold')).join('')+'</div>';
 view('desk','<div class="classroom">'+pic('host',D.host,'host')+'<div class="board"><h1>'+D.title+'</h1><div>'+smallTools('info','pick')+'</div></div></div><div class="deskarea">'+linked+'<div class="piles">'+piles+'</div></div>',btn('prac',icon(needs?'mic':'grid')+'<span>'+(needs?'Finish recordings':'Practice &amp; Read')+'</span>',needs?'Finish required recordings':'Practice and Read','ivory')+btn('huddle',icon('cards'),'Huddle','round ivory'),hub);
 D.decks.forEach((d,i)=>on('d'+i,()=>card(i,0)));
 if(last>=0)D.decks[last].links.forEach(id=>on('go'+id,()=>openPractice(id)));
 wire('info','pick');on('prac',()=>openPractice());$('prac').classList.toggle('required',needs);on('huddle',drawer);say(last<0?'pick':'done')
}
function drawer(){
 const dlg=$('drawer');dlg.innerHTML='<h2>Study Cards</h2><div>'+D.decks.map((d,i)=>linkBtn('h'+i,d.title)).join('')+'</div>'+btn('hide',icon('close'),'Close','round navy');
 D.decks.forEach((d,i)=>on('h'+i,()=>{dlg.close();card(i,0)}));on('hide',()=>dlg.close());huddleLinks(dlg);dlg.showModal()
}
function mic(k,el,save){window.LMNVoice.mount(el,{text:speech(k),url:media(k),stopAudio:halt,onRecord:({pace})=>{$('next')?.classList.toggle('happy',pace===true);save?.()}})}
function card(i,j){
 const d=D.decks[i],c=d.cards[j],k=c.key,end=j===d.cards.length-1;
 view('study','<div class="cardwrap"><article class="paper">'+pic('metal-ring','','ring')+'<div class="cardimg">'+art(c.art)+'</div><div class="cardtext"><div class="cardtop"><span>'+d.title+'</span><span>'+(j+1)+' / '+d.cards.length+'</span></div><div class="word" style="--size:'+(speech(k).length>41?4.1:speech(k).length>29?4.9:speech(k).length>22?5.6:speech(k).length>10?6.6:8.5)+'cqw">'+mark(k)+'</div><div class="toolbar">'+btn('listen',icon('speaker')+'Listen','Listen','listen')+btn('trans',icon('globe'),'Translate this card','violet round')+'</div><div id="translation" dir="auto" role="status" aria-live="polite"></div><div id="recording"></div></div></article></div>',
 btn('prev',icon('left'),'Previous card','round ivory')+btn('piles',icon('cards'),'All decks','round ivory')+btn('next',icon(end?'check':'right'),end?'Finish deck':'Next card','round teal'));
 function next(){if(!end)card(i,j+1);else{deckDone.add(i);desk(i)}}
 function prev(){j?card(i,j-1):desk()}
 on('prev',prev);on('piles',()=>desk());on('next',next);on('listen',()=>say(k,{manual:true}));on('trans',()=>translate(k));
 inputKey=e=>{if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();if(e.key==='Escape')desk()};
 if(!explained&&j===0&&media('say')){explained=true;sequence(['say',k])}else say(k);
 const cardTurn=turn;
 mic(k,$('recording'),async()=>{
  if(!bridge?.saveMealRecording||!inStudy())return;
  let saved=false;
  try{saved=await bridge.saveMealRecording(window,speech(k),c.cardId)}catch{}
  if(saved===false&&turn===cardTurn)note('Recording check not saved. Try again.')
 })
}
function picker(){
 if(inBuilder())setPath(false);
 view('cork','<header class="burst"><small>UNIT 1 &nbsp; / &nbsp; LESSON '+part+'</small><h1>Practice &amp; Read</h1></header><div class="options">'+btn('story','<div class="storyart">'+D.storyArt.map(a=>pic(a)).join('')+'</div>'+'<strong>Read &amp; Listen '+icon('book')+'</strong>','Read and Listen','pin story')+D.activities.map((a,i)=>btn(a.id,pic(a.cover)+'<strong>'+a.title+icon(roundDone.has(a.id)?'check':'play')+'</strong>',a.title,'pin pin'+i)).join('')+'</div>',
 btn('decks',icon('cards')+'<span>Study Cards</span>','Study Cards','ivory')+btn('help',icon('speaker'),'Hear directions','round listen')+btn('helpG',icon('globe'),'Translate directions','round violet'),hub);
 D.activities.forEach(a=>on(a.id,()=>intro(a.id)));on('story',book);on('decks',openStudy);on('help',()=>say('choose',{manual:true}));on('helpG',()=>translate('choose'));say('choose')
}
function book(){
 view('reader');bg('desk-picker-wood');
 cleanup=window.startBook(app,{data:D,src,say,stop,translate,finish:()=>finish('story'),exit:picker,speech,icon,fx,pause,bookDone:()=>roundDone.add('story')})
}
function panel(a,body,label,extra='',cls=''){
 view('exercise','<section class="panel '+cls+'" data-practice="'+a.id+'" data-practice-kind="'+a.type+'" data-practice-order="'+D.activities.indexOf(a)+'"><header>'+btn('dirs',icon('speaker'),'Hear directions','round listen')+'<h1>'+a.title+'</h1>'+btn('dirg',icon('globe'),'Translate directions','round violet')+'</header>'+body+'</section>',backBtn('Practice and Read')+(label?'<b class="step">'+label+'</b>':'')+extra,picker);
 inkPanel(root,D.activities.indexOf(a));
 bg(D.backgrounds[a.id]||'family');on('back',picker);wire('dir',a.dir)
}
function intro(id){
 if(id==='build')enterBuilder();
 let a=acts[id],demo=a.demo;
 panel(a,'<div class="demo">'+art(demo)+'<div><p>'+speech(a.dir)+'</p>'+btn('start',icon('play'),'Start','gold start')+'</div></div>','','','intro');
 const spoken=say(a.dir),initial=epoch;
 spoken.then(ok=>{
  if(!ok&&epoch===initial&&$('dirs'))$('dirs').classList.add('needs-tap');
 });
 $('dirs').addEventListener('click',e=>e.currentTarget.classList.remove('needs-tap'));
 on('start',async()=>{
  const button=$('start'),t=turn;
  if(button.disabled)return;
  button.disabled=true;
  // Only replay after blocked autoplay. A globe or manual replay is intentional.
  if(media(a.dir)&&initial===epoch){
   const ok=await spoken;
   if(turn!==t)return;
   if(initial!==epoch){button.disabled=false;return}
   if(!ok){
    const retry=say(a.dir,{manual:true}),attempt=epoch;
    await retry;
    if(turn!==t)return;
    if(attempt!==epoch){button.disabled=false;return}
   }
  }
  if(t===turn)a.examples.length?example(a,0):round(id,id==='build'?firstSentence():0)
 })
}
function example(a,i){
 const k=a.examples[i];
 panel(a,'<div class="demo">'+art(D.scene[k])+'<div><small>'+C[k].role+'</small><p>'+speech(k)+'</p>'+smallTools('demo',k,'example')+'</div></div>',(i+1)+' / '+a.examples.length,btn('next',icon('right'),'Next','round gold'),'intro');
 on('next',()=>i+1<a.examples.length?example(a,i+1):round(a.id,a.id==='build'?firstSentence():0));wire('demo',k);say(k)
}
function finish(id){
 if(id==='build'&&!completedBuilder()){round(id,firstSentence());return}
 roundDone.add(id);
 if(id==='story')delete root.dataset.edition;
 view('exercise','<div class="finale"><div class="confetti" aria-hidden="true">'+Array.from({length:25},(_,i)=>'<i style="--a:'+i*14.4+'deg;--h:'+i*41+'"></i>').join('')+'</div><h1>Great work!</h1>'+btn('back',icon('grid')+'Practice &amp; Read','Practice and Read','gold')+'</div>','',picker);bg(id==='build'?'classroom':'family');on('back',picker);let t=turn;say('done').then(()=>{if(t===turn)fx('finish')})
}
function round(id,n){
 const a=acts[id],r=a.rounds[n],build=id==='build',gap=id==='gap',find=id==='find',picture=a.type==='picture',reply=id==='reply',isLast=n===a.rounds.length-1;
 let order=shuffle(build?r.tokens:r.choices||[]);if(build&&order.every((s,i)=>speech(s)===speech(r.tokens[i])))order.push(order.shift());
 let slots=build?Array(r.tokens.length).fill(''):[''], selected='',locked=false, attempts=0,drag=null;
 const k=r.q||r.full,real=!!media(k),sub=build?'':btn('repeat',icon('speaker'),'Replay prompt','round listen')+(gap?'':btn('meaning',icon('globe'),'Translate prompt','round violet'));
 let body='';
 if(picture)body='<div class="prompt">'+sub+'<b id="hint">'+(real?'':speech(k))+'</b></div><div class="pictures">'+order.map(s=>btn('opt'+s,art(D.scene[s]),speech(s),'choice')).join('')+'</div>';
 if(reply)body='<div class="dialogue">'+art(r.art)+'<section><div class="prompt">'+sub+'</div><p class="ask">'+speech(k)+'</p><div class="responses">'+order.map(s=>'<div>'+btn('opt'+s,speech(s),speech(s),'choice')+btn('hear'+s,icon('speaker'),'Hear '+speech(s),'round listen')+'</div>').join('')+'</div></section></div>';
 if(find)body='<div class="prompt">'+sub+'<b>'+speech(k)+'</b></div><div class="spotimg">'+pic(r.art,D.spotAlt)+D.spots.map(([s,x,y,label],i)=>'<button class="spot btn" id="opt'+s+'" style="left:'+x+'%;top:'+y+'%" aria-label="'+label+'"><span>'+(i+1)+'</span></button>').join('')+'</div>';
 const words=speech(k).split(' ');
 if(build||gap){
  const tileText=s=>C[s].tile|| (speech(s)==='I'?'I':speech(s).toLowerCase());
  const pieces=order.map(s=>btn('tile'+s,mark(s,0,tileText(s)),tileText(s),'tile')).join('');
  let row=words.map((w,i)=>build||i===r.blank?btn('slot'+(build?i:0),'','Position '+(i+1),'slot')+(build?'':w.replace(/[a-zA-Z’']/g,'')):'<span>'+w+'</span>').join(' ');
  body='<div class="assemble">'+art(r.art)+'<div class="making"><div class="bank">'+pieces+'</div><div class="slots">'+row+(build?'<span>'+speech(k).slice(-1)+'</span>':'')+'</div><div class="tools">'+sub+btn('reset',icon('again'),'Reset','round ivory')+btn('check',icon('check')+'Check','Check','teal')+'<span id="modeltools" hidden>'+smallTools('model',k,'full sentence')+'</span></div></div></div>'+(build?'<div id="recording" hidden></div>':'')
 }
 panel(a,'<div class="roundbody">'+body+'</div><div class="response"><span id="feedback" role="status"></span>'+btn('next',icon(isLast?'check':'right'),isLast?'Finish':'Next','round gold')+'</div>',(n+1)+' / '+a.rounds.length,'',a.type);
 $('next').hidden=true;
 function replay(manual=false){
  if(gap)return sequence(r.parts.flatMap((s,i)=>i?[null,...(s?[s]:[])]:s?[s]:[]),manual);
  if(!build)return say(k,{manual})
 }
 on('repeat',()=>replay(true));on('meaning',()=>translate(k));
 function feedback(success,mismatch=-1){
  if(locked)return;stop();const t=turn;
  if(!success){
   attempts++;$('feedback').innerText='↻  '+speech('again');$('feedback').className='retry';fx('retry');
   if(mismatch>=0){$('slot'+mismatch).classList.add('bad');$('slot'+mismatch).focus()}
   cancelFX=setTimeout(()=>{if(t===turn&&!locked)say('again')},240);return
  }
  locked=true;
  $('feedback').innerText='✓  '+(picture?speech(k):speech('good'));$('feedback').className='correct';
  $('next').hidden=false;$('next').focus({preventScroll:true});
  if(build||gap){
   $('check').hidden=$('reset').hidden=true;
   if($('repeat'))$('repeat').hidden=true;$('modeltools').hidden=false;wire('model',k);
   app.querySelectorAll('.slot').forEach((el,i)=>{el.classList.remove('bad');el.classList.add('right');let j=build?i:r.blank;el.innerHTML=mark(k,j,words[j].replace(build?/[?.!]$/:/[,.?!]$/,''))});
   say(k);
   if(build){$('recording').hidden=false;recordSentence(k,n);$('recording').scrollIntoView({block:'nearest'})}
  }else{
   $('opt'+r.answer).classList.add('right');$('opt'+r.answer).setAttribute('aria-pressed','true');
   fx('right');cancelFX=setTimeout(()=>{if(t===turn)say(reply?r.answer:'good')},250)
  }
 }
 function next(){if(build&&required&&!stepReady(n))return;if(locked)isLast?finish(id):round(id,n+1)}
 on('next',next);
 if(build||gap){
  function paint(){
   order.forEach(s=>{let el=$('tile'+s);el.classList.toggle('taken',slots.includes(s));el.classList.toggle('picked',s===selected);el.setAttribute('aria-pressed',s===selected?'true':'false');el.disabled=slots.includes(s)});
   slots.forEach((s,i)=>{let el=$('slot'+i);el.innerHTML=s?mark(s,0,C[s].tile||(speech(s)==='I'?'I':speech(s).toLowerCase())):'';el.classList.toggle('filled',!!s);el.classList.remove('bad');el.setAttribute('aria-label','Position '+(i+1)+(s?' · '+speech(s):''))});
   $('check').disabled=slots.some(s=>!s);
   $('feedback').textContent='';
  }
  function choose(s){if(locked)return;selected=selected===s?'':s;paint();if(selected)say(s)}
  function put(i){if(locked)return;if(selected){slots[i]=selected;selected=''}else if(slots[i]){let old=slots[i];slots[i]='';say(old)}paint()}
  function bindDrag(el,s){
   el.draggable=true;el.ondragstart=e=>{if(locked){e.preventDefault();return}
    selected=s;paint();e.dataTransfer.setData('text/plain',s);e.dataTransfer.effectAllowed='move';say(s)};
   el.onpointerdown=e=>{if(e.pointerType==='mouse'||locked||drag)return;drag={x:e.clientX,y:e.clientY,s,el};el.setPointerCapture(e.pointerId)};
   el.onpointermove=e=>{if(!drag||drag.s!==s)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){
     if(!drag.moved){drag.moved=true;selected=s;paint();say(s)}
     el.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px)';el.style.zIndex=10;
   }};
   el.onpointerup=e=>{if(!drag)return;const moved=drag.moved;el.style.transform=el.style.zIndex='';drag=null;
    if(moved){el.style.pointerEvents='none';const slot=document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot');el.style.pointerEvents='';if(slot)put(+slot.id.slice(4));el.dataset.drag=1;setTimeout(()=>delete el.dataset.drag,350)}};
   el.onpointercancel=()=>{drag=null;el.style.transform=el.style.zIndex=''}
  }
  order.forEach(s=>{let el=$('tile'+s);el.onclick=()=>{if(!el.dataset.drag)choose(s)};bindDrag(el,s)});
  slots.forEach((s,i)=>{let el=$('slot'+i);el.onclick=()=>put(i);el.ondragover=e=>{if(selected)e.preventDefault()};el.ondrop=e=>{e.preventDefault();if(selected)put(i)}});
  on('check',()=>{const want=build?r.tokens:[r.answer];let idx=slots.findIndex((s,i)=>s!==want[i]&&(!build||speech(s)!==speech(want[i])));feedback(idx<0,idx)});
  on('reset',()=>{stop();slots.fill('');selected='';paint()});paint()
 }else{
  for(let s of (find?D.spots.map(v=>v[0]):order)){
   on('opt'+s,()=>{if(locked)return;app.querySelectorAll('.bad').forEach(el=>el.classList.remove('bad'));if(s!==r.answer)$('opt'+s).classList.add('bad');feedback(s===r.answer)});
   on('hear'+s,()=>say(s,{manual:true}))
  }
 }
 inputKey=e=>{if(e.key==='Escape'){if(selected){$('tile'+selected).classList.remove('picked');$('tile'+selected).setAttribute('aria-pressed','false');selected=''}else picker()}
 if(e.key==='ArrowRight'&&locked)next()};
 replay()
}
document.addEventListener('keydown',e=>{if(e.defaultPrevented||$('drawer').open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;inputKey?.(e)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('pagehide',stop);
for(let [name,stem] of Object.entries({wood:'desk-picker-wood',room:'classroom-whiteboard',cork:'cork-grain',font:'sentence-lexend'}))document.documentElement.style.setProperty('--'+name,'url("'+src(stem)+'")');
try{const ff=new FontFace('Lexend Deca','url('+src('sentence-lexend')+')',{weight:'100 900'});document.fonts.add(ff);ff.load().catch(()=>{})}catch{}
const route=q.get('view')==='listen'?'find':q.get('view');
if(inBuilder())intro('build');
else if(inStudy()){
 const legacy=name=>Object.hasOwn(D.legacy,q.get(name))?D.legacy[q.get(name)]:undefined;
 const i=legacy('deck');
 if(i!=null)card(i,0);else desk(legacy('finished')??-1)
}else{
 const deck=q.get('deck')==='listen'?'find':q.get('deck'),index=Number(q.get('activity')||1);
 const target=Object.keys(links).find(id=>links[id][0]===deck&&links[id][1]===index);
 if(route==='book'||route==='story')book();
 else if(Object.hasOwn(acts,route))intro(route);
 else if(target)intro(target);
 else picker()
}
})();
}
