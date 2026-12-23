import {lessonOnePracticeURL} from './u1l1-practice/routes.mjs?v=1';
import {asset, spoken, visual, safeURL} from './media.js?v=meal1';
const app=document.getElementById('app'),nav=document.getElementById('nav'),clip=document.getElementById('clip'),live=document.getElementById('announce');
const qp=new URLSearchParams(location.search);
const source=['demo','student'].includes(qp.get('from'))?qp.get('from'):'';
const learnerMode=source==='student';
const lesson=/^[1-5]$/.test(qp.get('lesson')||'')?Number(qp.get('lesson')):1;
const trial=qp.get('look')==='trial'&&!learnerMode?({3:'oak',4:'credits'}[lesson]||''):'';
const cleanId=(x)=>typeof x==='string'&&/^[a-z0-9-]{1,55}$/i.test(x)?x:'';
const deckID=cleanId(qp.get('deck')),actID=cleanId(qp.get('activity'));
let lang=qp.get('lmnLang')||'';
if(!lang&&window.parent!==window)try{
 const ctx=parent.LmnShortcutFrame?.context(window);
 lang=ctx?.lang||ctx?.lmnLang||ctx?.language||'';
}catch{}
if(!lang)try{
 const scope=source==='demo'||qp.get('preview')==='1'?'preview':'code';
 if(sessionStorage.getItem('lmn.language-signed-out.v1')!=='yes')lang=sessionStorage.getItem('lmn.study-language.v1.'+scope)||localStorage.getItem('lmnLang')||'';
}catch{}
if(!/^[A-Za-z0-9_-]{1,35}$/.test(lang))lang='';
const page=(name,extra={},path='./')=>{const url=new URL(path+name,location.href);url.searchParams.set('lesson',lesson);url.searchParams.set('review','1');if(source)url.searchParams.set('from',source);if(name==='practice.html'){url.searchParams.set('layout','storybook-cork1');if(trial)url.searchParams.set('look','trial');}if(lang)url.searchParams.set('lmnLang',lang);for(const [k,v] of Object.entries(extra))if(v)url.searchParams.set(k,v);return url.href;};
const home='/?go=lesson&unit=1&lesson='+lesson+(source?'':'&review=unit1-decks');
document.getElementById('home').href=home;
const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==null&&text!==undefined)e.textContent=String(text);if(cls)e.className=cls;return e;};
const append=(parent,...children)=>{parent.append(...children);return parent;};
const link=(text,url,cls)=>{const a=make('a',text,cls);a.href=url;return a;};
const bt=(text,fn,cls)=>{const b=make('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;};
function lessonLink(text,cls){
 const a=link(text,home,cls);a.target='_top';
 a.addEventListener('click',event=>{
  if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  try{const shell=parent.LmnShortcutFrame;if(parent!==window&&shell?.context(window)){event.preventDefault();if(!shell.goFromStudyDeck?.(window,'lesson'))shell.go(window,'lesson');}}catch{}
 });return a;
}
const homeBrand=document.getElementById('home');const topLesson=lessonLink('Lesson');
homeBrand.target='_top';homeBrand.addEventListener('click',event=>{if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();topLesson.click();}});
nav.dataset.lmnFrameNav='';
try{if(parent!==window)parent.LmnShortcutFrame?.ready(window);}catch{}
nav.append(topLesson,...(learnerMode?[]:[link('Study cards',page('index.html'))]),link('Practice and Read',page('practice.html')));
const labels={
  'word-picture': ['🎧','Listen and choose','Hear a word. Choose its picture.'],
  substitute:['🔁','Hear the pattern','Listen. Say it. Choose what fits.'],
  complete:['🧩','Finish the sentence','Choose the picture that finishes it.'],
  hotspots:['📍','Find it in the picture','Tap to listen. Then find the spot.'],
};
const practiceList=(deck)=>Array.isArray(deck.practice)?deck.practice:deck.practice?[deck.practice]:[];
const title=(a)=>a.title||labels[a.type]?.[1]||'Practice';
const practiceId=(a,i)=>cleanId(a.id)||String(i+1);
const safe=(s)=>typeof s==='string'&&s.length<=65536?safeURL(s):'';
const row=(ref,word='')=>asset(ref,word)||{};
const media=(ref,kind,word='')=>{if(typeof ref==='string')return safe(ref);const c=row(ref,word);return safe(kind==='audio'?(c.audio||spoken(word)):(c.image||visual(word,lesson)));};
const picture=(src,alt,cls)=>{if(!src)return null;const img=make('img',null,cls);img.referrerPolicy='no-referrer';img.src=src;img.alt=alt||'';img.draggable=false;img.addEventListener('error',()=>img.remove(),{once:true});return img;};
const common=(deck,ph,titleText)=>{app.setAttribute('aria-busy','false');app.classList.add('paper');app.replaceChildren(make('div',deck?'Lesson '+lesson+' · '+deck.title:'Unit 1 · Lesson '+lesson,'eyebrow'),make('h1',titleText));if(ph)app.append(make('p',ph));};
const announce=(s)=>{live.textContent=s;};
const updatedNames={alphabet:'Alphabet Sort','letter-sounds-a-d':'Initial Sounds','letter-sounds-e-h':'Initial Sounds','letter-sounds-i-m':'Initial Sounds',numbers:'Find Your Seat','people-and-things':'Find It on the Plane','this-is':'Find the Missing Word'};
const storyLink=()=>lesson===2?page('read-and-listen.html',{},'./u1l2/'):lesson===1?page('read-and-listen.html',{},'./u1l1-practice/'):page('',{},'/read-along/');
const secondRoute=(id)=>id==='builder'?page('',{unit:1},'/practice/sentence-builder/'):page('activity.html',{activity:id,edition:['letter-next','count-next'].includes(id)?'sequence-panels':id==='window'?'window-word-spacing':'lesson-two-finales'},'./u1l2/');
const newRoute=(deck,act)=>lessonOnePracticeURL(lesson,deck,act,page('practice.html'));
const storyCovers={1:'1-1',2:'2-1',3:'3-4',4:'4-3',5:'5-2'};
const storyImage=()=>lesson===2?'/unit1-decks/u1l2/media/art/story-1.webp':'/read-along/art/'+storyCovers[lesson]+'.webp';
const mockup3={
 'food:1':['Choose the food','Listen and choose','/unit1-decks/covers/3-1.webp'],
 'drinks:1':['Choose the drink','Listen and choose','/unit1-decks/covers/3-2.webp'],
 'drinks:2':['Look at the meal trays','Find it in the picture','/read-along/art/3-4.webp'],
 'meal-choices:1':['Choose a reply','Something to eat or drink?','/unit1-decks/covers/3-2.webp'],
 'ask-for-food:1':['Ask politely','Can I have…?','/unit1-decks/covers/3-3.webp']
};
const graphicMarks={alphabet:'A–Z',letters:'N–Z','letter-sounds-a-d':'A–D','letter-sounds-e-h':'E–H','letter-sounds-i-m':'I–M',numbers:'1 2 3'};
function boardCard({name,detail,href,src,mark,story=false}){
 const a=link('',href,'cork-card'+(story?' cork-story-card':''));
 if(story)a.append(make('span','Storybook','cork-story-label'));
 const art=make('span',null,'cork-card-art');
 const img=picture(src,'');if(img)art.append(img);
 else art.append(make('span',mark||'▶','cork-art-mark'));
 const copy=append(make('span',null,'cork-card-copy'),make('strong',name),make('small',detail));
 const icon=make('span',story?'▤':'▶','cork-card-icon');icon.setAttribute('aria-hidden','true');
 a.append(art,append(make('span',null,'cork-card-caption'),copy,icon));
 return a;
}
function boardNav(){
 const tray=make('nav',null,'cork-bottom-nav');tray.setAttribute('aria-label','Lesson navigation');tray.dataset.lmnFrameNav='';
 const params=(route)=>{const q=new URLSearchParams();if(route!== 'home')q.set('go',route);if(route==='lessons')q.set('unit','1');if(lang)q.set('lmnLang',lang);return '/'+(q.size?'?'+q:'');};
 for(const [route,label,art] of [
   ['home','Home','badge-home-tree.svg'],['units','Levels','badge-units.png'],
   ['lessons','Lessons','badge-lessons.png'],['lesson','Lesson page','badge-lesson.png']
 ]){
  const a=link('',route==='lesson'?home:params(route),'cork-shortcut');a.target='_top';
  a.append(picture('/navigation/'+art,''),make('span',label));
  a.addEventListener('click',event=>{
   if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   try{
    const shell=parent.LmnShortcutFrame;
    if(parent===window||!shell?.context(window))return;
    event.preventDefault();if(!shell.goFromStudyDeck?.(window,route))shell.go(window,route);
   }catch{}
  });
  tray.append(a);
 }
 return tray;
}
function catalog(data){
 document.body.classList.add('practice-cork-catalog');app.setAttribute('aria-busy','false');
 const head=append(make('header',null,'cork-title'),make('span','Unit 1 · Lesson '+lesson,'cork-lesson-tag'),make('h1','Practice and Read'),make('p',data.title));
 const grid=make('section',null,'cork-practice-grid');grid.setAttribute('aria-label','Practice activities');
 if(lesson!==2&&(learnerMode||lesson===1))grid.append(boardCard({name:learnerMode?'Complete required practice':'Sentence Builder',detail:'Build and record sentences.',href:'/practice/sentence-builder/?unit=1&lesson='+lesson+(lang?'&lmnLang='+encodeURIComponent(lang):''),mark:'🎙'}));
 const seen=new Set();
 for(const d of data.decks||[]){
  if(deckID&&deckID!==d.id)continue;
  if(lesson===1&&!deckID&&['letter-sounds-e-h','letter-sounds-i-m'].includes(d.id))continue;
  practiceList(d).forEach((a,i)=>{
   if(!(a.items||[]).length||(!deckID&&a.u1l2&&seen.has(a.u1l2)))return;
   if(a.u1l2)seen.add(a.u1l2);
   const id=practiceId(a,i),mark=d.id==='numbers'&&lesson===2?'10 11 12':graphicMarks[d.id],exact=lesson===3?mockup3[d.id+':'+id]:null;
   const href=a.u1l2?secondRoute(a.u1l2):newRoute(d.id,id);
   const name=(lesson===1&&href&&updatedNames[d.id])||exact?.[0]||title(a);
   const detail=exact?.[1]||d.title;
   const ref=a.scene?.image||a.scene?.art||a.exposure?.[0]?.art||a.items?.[0]?.choices?.find(o=>o.art)?.art;
   const src=d.id==='mine-and-yours'?d.cards[2].image:exact?.[2]||(!mark?(media(ref,'art')||storyImage()):'');
   const target=href?new URL(href):null;
   if(target&&d.id==='letter-sounds-a-d'&&!deckID)target.searchParams.delete('group');
   grid.append(boardCard({name,detail:target&&d.id==='letter-sounds-a-d'&&!deckID?'Letter sounds: A–M':detail,href:target?.href||page('practice.html',{deck:d.id,activity:id}),src,mark:target&&d.id==='letter-sounds-a-d'&&!deckID?'A–M':mark}));
  });
 }
 grid.dataset.count=String(grid.children.length);
 const manga=lesson===1||lesson===2;
 const cover=manga?(lesson===1?'/unit1-decks/u1l1-practice/book-media/0fea6c5d626bfc1b6a.webp':'/unit1-decks/u1l2/media/art/manga-cover.webp'):storyImage();
 const story=boardCard({name:'Read & Listen',detail:manga?(lesson===1?'We Sit Where?':'We Sit Together'):'Hear the story',href:storyLink(),src:cover,story:true});
 if(manga)story.classList.add('cork-manga-cover');
 const body=append(make('div',null,'cork-spotlight'),story,grid);
 const nav=boardNav();
 app.replaceChildren(head,body,nav);
 if(lesson===1||lesson===2)pickerAudio(nav);
}
function pickerAudio(nav,clipURL='/unit1-decks/u1l3/audio/L3-003.mp3',cue='Pick an activity.',inline=false){
 const tools=make('div',null,'picker-voices'),msg=make('div',null,'picker-translation');
 msg.setAttribute('role','status');msg.dir='auto';msg.hidden=true;
 let noticeTimer=0;
 const status=(value,code='en',ttl=5500)=>{
  clearTimeout(noticeTimer);msg.textContent=value;msg.lang=code;msg.hidden=!value;
  if(value&&ttl)noticeTimer=setTimeout(()=>{msg.hidden=true},ttl);
 };
 const hear=()=>{status('');play(clipURL,null,()=>status('Tap the speaker to play.'))};
 const translate=async()=>{
  if(!lang){status('Choose a language on the lesson page first.');return}
  const base=lang.toLowerCase().split(/[-_]/)[0];
  if(base==='en'||base==='eng'){hear();return}
  stop();
  const token=generation,request=directionRequest=new AbortController();
  let written='';
  const fail=()=>status(written||'Translation unavailable. Tap the globe to retry.',written?lang:'en');
  status('Getting spoken translation…','en',0);
  clip.src='data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
  clip.play().catch(()=>{});
  try{
   const api=await import('./u1l3/translate.js?v=directions3');
   if(token!==generation)return;
   const result=await api.resolveTranslation(cue,['so','ti','rhg'].includes(base)?base:lang,request.signal,t=>{
    if(token===generation)status(written=t,lang);
   });
   if(token!==generation)return;
   written=result?.text||written;
   if(written)status(written,lang);
   const src=result?.audio;
   if(!src||(!/^data:audio\/(?:mpeg|ogg|wav|mp3);base64,[a-z0-9+/=]+$/i.test(src)&&new URL(src,location.href).origin!==location.origin)){fail();return}
   if(!written)status('');
   play(src,null,fail)
  }catch{if(token===generation)fail()}
 };
 const icon=(label,fn,shape)=>{
  const b=bt('',fn,'picker-cue');b.setAttribute('aria-label',label);
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+shape+'</svg>';return b;
 };
 tools.append(icon('Hear directions',hear,'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>'),icon('Translate directions',translate,'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 9h18M3 15h18"/>'));
 nav.insertBefore(tools,nav.children[2]||null);(inline?nav:app).append(msg);hear();
 return {hear,translate};
}
let generation=0,pending=null,transition=null,directionRequest=null;
function stop(){generation++;directionRequest?.abort();directionRequest=null;clearTimeout(transition);clearTimeout(pending);clip.pause();clip.onended=null;clip.onerror=null;clip.removeAttribute('src');}
function play(src,done,onfail){stop();const token=generation;if(!src){onfail?.();return;}let finished=false;const end=(fail)=>{if(token!==generation||finished)return;finished=true;clearTimeout(pending);if(fail){clip.pause();onfail?.();}else done?.();};clip.src=src;clip.onended=()=>end(false);clip.onerror=()=>end(true);pending=setTimeout(()=>end(true),14000);const result=clip.play();if(result&&typeof result.catch==='function')result.catch(()=>end(true));}
window.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();if(running){running=false;showExposure();}}});
let act,running=false,ex=0,i=0,selected=null;let order=[];
function activityCue(a){if(a.type==='word-picture'&&!(a.items||[]).some(q=>media(q.audio,'audio',q.listeningText||q.target||'')))return 'Look and choose. Recorded audio is not available for this set yet.';if(a.type==='substitute')return 'Say the examples. Then choose what fits.';if(a.type==='hotspots')return 'Explore the picture. Then find the right spot.';if(a.type==='complete')return 'Choose what fits in the blank.';return labels[a.type]?.[2]||'';}
// Give each practice category a consistent visual identity; readers and pickers are separate.
function trialShell(data,d,a,guide,stage){
 const colour={ 'word-picture':'blue',substitute:'purple',complete:'mustard',hotspots:'green' }[a.type]||'blue';
 const layout=trial||'credits';
 document.body.classList.add('practice-trial','trial-'+layout);
 if(!trial)document.body.dataset.practiceTheme=colour;
 const title=app.querySelector('h1');
 const shortTitle=lesson===3?mockup3[d.id+':'+(practiceList(d).indexOf(a)+1)]?.[0]:null;
 if(shortTitle&&trial) title.textContent=shortTitle;
 const top=append(make('div',null,'trial-top'),make('span','LMN TREE / PRACTICE & READ'),make('span','UNIT 1 · LESSON '+lesson));
 const header=append(make('header',null,'trial-heading'),
   make('div',trial==='credits'?'NOW SCREENING · EPISODE 04':trial==='oak'?'UNIT 1 / LESSON 3 / PRACTICE':d.title,'trial-kicker'),
   ...(layout==='credits'&&trial?[make('div',data.title,'trial-subtitle')]:[]),title);
 const intro=make('p',activityCue(a),'trial-intro');
 const footer=append(make('footer',null,'trial-footer'),link('‹ Practice and Read',page('practice.html')),boardNav(),...(learnerMode?[]:[link('Study cards',page('index.html',{deck:d.id}))]));
 const notebook=append(make('div',null,'trial-notebook'),header,stage);
 app.replaceChildren(...(layout==='credits'?[top]:[]),notebook,footer);
 if(guide)guide.classList.add('trial-guide');
 return {guide,intro};
}
let trialUI=null;
function arrangeTrial(mode){
 if(!trialUI)return;
 const root=stage();
 const nodes=[...root.children];
 const rails=make('div',null,'trial-rail'),work=make('div',null,'trial-work'),spots=make('div',null,'trial-spots');
 for(const el of nodes){
  if(el.matches('.scene,.hero,.choice-set'))work.append(el);
  else if(el.matches('.spot-list')||(mode==='explore'&&el.matches('.row')&&spots.childElementCount))spots.append(el);
  else rails.append(el);
 }
 if(mode==='start') {
   rails.prepend(trialUI.intro);
   const first=act.exposure?.[0];
   const copy=picture(media(act.scene?.image||act.scene?.art||first?.art,'art',first?.text)||storyImage(),'','hero');
   if(copy)work.append(copy);
 }
 if(trialUI.guide&&(mode==='start'||mode==='explore')){
  const prompt=rails.querySelector('.prompt,.trial-intro');
  if(prompt)prompt.after(trialUI.guide);else rails.prepend(trialUI.guide);
 }
 if(mode==='explore')for(const [j,btn] of [...spots.querySelectorAll('.spot-list button')].entries()){
  const badge=make('span',String(j+1),'trial-spot-index');badge.setAttribute('aria-hidden','true');btn.prepend(badge);
 }
 root.dataset.state=mode;
 root.replaceChildren(rails,...(work.childElementCount?[work]:[]),...(spots.childElementCount?[spots]:[]));
}
// The original pronoun exercise lives outside the five dedicated Lesson 1 pages.
// The six approved examples and two questions keep their curriculum order.
function pronouns(deck,activity){
 document.body.classList.add('voice-comic');
 const frame=make('section',null,'voice-spread'),nav=boardNav();
 const menu=link('‹ Practice and Read',page('practice.html'),'voice-return');
 nav.insertBefore(menu,nav.children[2]);app.replaceChildren(frame,nav);
 const examples=activity.exposure.map(e=>deck.cards.find(c=>c.text===e.text));
 const listen='/unit1-decks/u1l2/media/voice/L2-073.mp3',fill='/unit1-decks/u1l3/audio/L3-008.mp3';
 const practice='Listen, then say it out loud.',test='Fill in the missing word.';
 function stage(card,number,cue,url){
  stop();const h=make('h1',activity.title),toc=make('div',number,'voice-count');
  const art=picture(card.image,card.text||'','voice-shot');
  const heading=append(make('header'),h,toc),info=make('div',null,'voice-info');
  const lead=make('div',null,'voice-lead');lead.append(make('span',cue));
  const copy=make('div',null,'voice-copy');
  info.append(lead,copy);frame.replaceChildren(heading,art,info);
  frame.scrollTop=0;moveFocus(h);
  if(url){
   pickerAudio(lead,url,cue,true);
   if(examples.includes(card)&&url===card.audio){
    lead.querySelector('.picker-cue').setAttribute('aria-label','Hear example');
    lead.querySelector('.picker-cue:last-child').setAttribute('aria-label','Translate example');
   }
  }
  return copy;
 }
 function example(n){
  const card=examples[n],line=stage(card,(n+1)+' / '+examples.length,card.text,card.audio);
  const nav=make('div',null,'row');
  if(n)nav.append(bt('←',()=>example(n-1),'voice-prev'));
  nav.append(bt(n+1===examples.length?'Try it →':'Next →',()=>n+1===examples.length?question(0):example(n+1),'voice-next'));
  nav.querySelector('.voice-prev')?.setAttribute('aria-label','Previous example');
  line.append(nav);
 }
 function question(n){
  const item=activity.items[n],key=item.choices[item.answer],card=examples.find(c=>c.text===key+' seat');
  const line=stage(card,(n+1)+' / '+activity.items.length,test,fill);
  const answers=make('div',null,'row'),feedback=make('div',null,'voice-reply');feedback.setAttribute('role','status');
  const sentence=make('p','This is ___ seat.');
  line.append(sentence,answers,feedback);
  for(const j of shuffled(item.choices.length)){
   const b=bt(item.choices[j],()=>{
    if(j!==item.answer){feedback.textContent='↻ Try again.';play('/unit1-decks/u1l3/audio/L3-012.mp3');return}
    b.classList.add('voice-correct');for(const opt of answers.children)opt.disabled=true;
    sentence.textContent='This is '+key+' seat.';feedback.textContent='✓ ';
    const last=n===activity.items.length-1,next=bt(last?'Finish':'Next →',()=>last?finish():question(n+1),'voice-next');
    feedback.append(next);next.focus();play(card.audio)
   });answers.append(b);
  }
 }
 function finish(){
  const line=stage(examples[5],'✓','Great work!','/unit1-decks/u1l3/audio/L3-014.mp3');
  line.append(bt('Try again',()=>example(0)),link('Practice and Read',page('practice.html'),'btn'));
 }
 const intro=stage(examples[2],'I · you · my · your',practice,listen);
 const start=bt('▶',()=>example(0),'voice-start');start.setAttribute('aria-label','Start');intro.append(start);
}
function tune(data,d,a){
  act=a; common(d,activityCue(a),title(a));
  const guide=spoken(a.type==='hotspots'?'Tap each spot':a.type==='word-picture'?'Listen and choose':a.type==='substitute'?'Your turn':'Choose the picture');
  const cue=activityCue(a),guideNote=make('span','','sound-note');
  guideNote.setAttribute('role','status');
  const guideButton=guide?bt('🔊 Hear what to do',()=>play(guide),'btn'):null;
  const guideGlobe=bt('🌐',async()=>{
    const valid=value=>typeof value==='string'&&/^[a-zA-Z]{2,8}(?:[-_][a-zA-Z0-9]{1,8}){0,5}$/.test(value);
    let selectedLanguage=qp.get('lmnLang');
    if(!valid(selectedLanguage))try{selectedLanguage=sessionStorage.getItem('lmn.study-language.v1.code')||localStorage.getItem('lmnLang')}catch{}
    const note=value=>{guideNote.textContent=value;announce(value)};
    if(!valid(selectedLanguage)){note('Choose your language on the lesson screen first.');return}
    const base=selectedLanguage.toLowerCase().split(/[-_]/)[0];
    if(base==='en'){if(guide)play(guide);else note(cue);return}
    stop();const token=generation,request=directionRequest=new AbortController();
    note('Loading spoken directions…');
    try{
      const api=await import('./translate.js');if(generation!==token)return;
      const result=await api.resolveTranslation(cue,['so','ti','rhg'].includes(base)?base:selectedLanguage,request.signal);
      if(generation!==token)return;
      let src=result?.audio;
      if(src&&!/^data:audio\/(mpeg|mp3|ogg|wav);base64,[a-z0-9+/]+=*$/i.test(src)&&new URL(src,location.href).origin!==location.origin)src='';
      if(!src){note('Spoken directions are unavailable in the selected language.');return}
      note('');play(src,undefined,()=>note('Audio did not play. Tap the globe again.'));
    }catch{if(generation===token)note('Spoken directions did not play. Tap the globe again.')}
    finally{if(directionRequest===request)directionRequest=null}
  },'btn');
  guideGlobe.setAttribute('aria-label','Hear directions in your selected language');guideGlobe.title='Translate directions aloud';guideGlobe.style.minWidth='44px';
  const guideTools=append(make('div',null,'row'),...(guideButton?[guideButton]:[]),guideGlobe,guideNote);
  app.append(guideTools);
  const stage=make('section',null,'stage center');stage.id='stage';app.append(stage,append(make('div',null,'row'),link('Practice and Read',page('practice.html'),'btn'),...(learnerMode?[]:[link('Study cards',page('index.html',{deck:d.id}),'btn')])));
  append(stage,bt((a.exposure?.length||a.type==='hotspots')?'▶ Start':'▶ Try it',()=>{stop();if(a.type==='hotspots'&&a.scene?.spots?.length&&media(a.scene.image||a.scene.art,'art'))showExplore();else if(a.exposure?.length){running=a.type==='word-picture';showExposure(true);}else enter(0,true);},'primary'));
  trialUI=trialShell(data,d,a,guideTools,stage);
  if(trial&&a.type==='hotspots'&&a.scene?.spots?.length&&media(a.scene.image||a.scene.art,'art'))showExplore(false);
  else arrangeTrial('start');
  if(guide)play(guide,undefined,()=>{guideNote.textContent='Tap the speaker to hear the directions.'});
}
const stage=()=>document.getElementById('stage');
function moveFocus(target){target.tabIndex=-1;target.focus({preventScroll:false});}
function showExposure(trigger=false){
  const e=(act.exposure||[])[ex]; if(!e)return enter(0,trigger);
  const root=stage(),img=picture(media(e.art,'art',e.text),e.text,'hero');
  const q=make('p',e.text,'prompt'),note=make('p','','sound-note');
  root.replaceChildren(make('div','Example '+(ex+1)+' of '+act.exposure.length,'meter'));
  if(img){if(typeof e.art==='string')img.classList.add('anchored-example');root.append(img);}
  root.append(q);
  const prev=()=>{stop();if(ex>0){ex--;showExposure(true);}};
  const next=()=>{stop();ex++;showExposure(true);};
  const replay=()=>{if(!media(e.audio,'audio',e.text))return;play(media(e.audio,'audio',e.text),queue,()=>{note.textContent='Audio not available for this example.';queue();});};
  const queue=()=>{if(!running)return;transition=setTimeout(next,media(e.audio,'audio',e.text)?850:2050);};
  const control=make('div',null,'row');
  if(ex>0)control.append(bt('← Back',prev));
  if(media(e.audio,'audio',e.text))control.append(bt('🔊 Listen',replay));
  if(act.type==='word-picture')control.append(bt(running?'Pause':'Auto-play',()=>{stop();running=!running;showExposure(running);}));
  control.append(bt(ex+1===act.exposure.length?'Try it →':act.type==='substitute'?'I said it →':'Next →',next,'primary'));
  root.append(control,note);
  if(act.type==='substitute')root.append(make('p','Listen, then say it out loud.','muted'));
  arrangeTrial('examples');
  if(trigger){moveFocus(q);if(media(e.audio,'audio',e.text))replay();else{note.textContent='No recording yet.';queue();}}
}
function getScene(){return act.scene||null;}
function sceneView(scene,onspot,explore=false) {
  const src=media(scene?.image||scene?.art,'art');
  const img=picture(src,scene?.alt||'Find the marked spots in the picture.');if(!img)return null;
  const area=append(make('div',null,'scene'),img), group=make('div',null,'spot-list');
  scene.spots.forEach((spot,j)=>{
    if(Number.isFinite(spot.x)&&Number.isFinite(spot.y)&&spot.x>=6&&spot.x<=94&&spot.y>=6&&spot.y<=94){const b=bt(String(j+1),()=>onspot(j,b),'spot');b.style.left=spot.x+'%';b.style.top=spot.y+'%';b.dataset.spot=j;b.setAttribute('aria-label',explore&&spot.text?spot.text:'Spot '+(j+1));area.append(b);}
    const b=bt(explore&&spot.text?spot.text:String(j+1),()=>onspot(j,b));b.dataset.spot=j;
    if(!explore)b.setAttribute('aria-label','Spot '+(j+1));
    group.append(b);
  });img.addEventListener('error',()=>{area.remove();for(const [j,b] of [...group.children].entries()){const label=scene.spots[j].text||'Spot '+(j+1);b.textContent=label;b.setAttribute('aria-label',label);}}, {once:true});return [area,group];
}
function showExplore(focus=true){
  const scene=getScene(),s=stage(),note=make('p','','feedback');
  const prompt=make('p','Tap a spot to listen.','prompt');
  const display=sceneView(scene,(j)=>{const spot=scene.spots[j];note.textContent=spot.text;announce(spot.text);const audio=media(spot.audio,'audio',spot.text);if(audio)play(audio,undefined,()=>{note.textContent=spot.text+' · Audio unavailable.';});else note.textContent=spot.text+' · No recording yet.';},true);
  s.replaceChildren(prompt,...display,note,append(make('div',null,'row'),bt('Try it →',()=>enter(0,true),'primary')));arrangeTrial('explore');if(focus)moveFocus(prompt);
}
function shuffled(count){const xs=Array.from({length:count},(_,j)=>j);for(let k=count-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[xs[j],xs[k]]=[xs[k],xs[j]];}return xs;}
function enter(index,playPrompt){stop();running=false;i=index;selected=null;order=[];if(i>=(act.items||[]).length){finish();return;}order=shuffled(act.items[i].choices?.length||0);question(playPrompt);}
function question(playPrompt=false){
  const s=stage(),item=act.items[i]||{},isSpot=act.type==='hotspots'&&getScene()?.spots?.length;
  const choices=item.choices||[];
  const expected=item.listeningText||item.target||'';
  const inferAudio=expected||(/^(?:Find|Tap) .+/.test(item.prompt||'')?item.prompt:'');
  const audio=media(item.audio,'audio',inferAudio);
  const prompt=make('p',item.prompt||labels[act.type]?.[2]||'Choose one.','prompt');
  if(expected&&!audio)prompt.textContent='Look for: '+expected;
  const audioNote=make('p','','sound-note'),feedback=make('div','','feedback');
  const rightCopy=expected||row(item.audio)?.text||item.prompt||'';
  const replay=()=>play(audio,undefined,()=>{audioNote.textContent=rightCopy?'Audio unavailable. Look for: '+rightCopy:'This clip did not play. Try Listen again.';announce(audioNote.textContent);});
  s.replaceChildren(make('p','Activity '+(i+1)+' of '+act.items.length,'meter'),prompt);
  const art=picture(media(item.image||item.art,'art'),item.imageAlt||'','hero');if(art)s.append(art);
  if(audio)s.append(append(make('div',null,'row'),bt('🔊 Listen',replay)));
  s.append(audioNote);
  const actionRow=make('div',null,'row');
  const handle=(j,b)=>{
    if(selected==='correct')return;
    if(j!==item.answer){feedback.textContent='Try again.';announce('Try again.');if(spoken('Try again'))play(spoken('Try again'));b.classList.add('incorrect');selected='retry';return;}
    selected='correct';
    s.querySelectorAll('.choice-set button,.scene button,.spot-list button').forEach(el=>{el.disabled=true;if(el===b||el.dataset.spot===String(j)){el.classList.remove('incorrect');el.classList.add('correct');}});
    feedback.textContent='✓ Well done!';announce('Well done!');if(spoken('Good job'))play(spoken('Good job'));
    const next=bt(i+1===act.items.length?'Finish →':'Next →',()=>enter(i+1,true),'primary');actionRow.append(next);next.focus();
  };
  if(isSpot){const view=sceneView(getScene(),handle);if(view){s.append(...view);}else s.append(make('p','The picture did not load.','missing'));}
  else {
    const buttons=make('div',null,'choice-set');
    for(const j of order){const raw=choices[j],c=typeof raw==='string'?{text:raw}:raw;
      const b=bt('',()=>handle(j,b));b.setAttribute('aria-label',c.text||('Picture '+(j+1)));
      const pic=item.textChoices?null:picture(media(c.image||c.art,'art',c.text),'');const caption=make('span',c.text||('Picture '+(j+1)));
      // Where a picture is the answer, its text is spoken by assistive tech, but not a reading cue.
      if(pic){if(item.hideChoiceText!==false&&['word-picture','complete','hotspots'].includes(act.type))caption.className='sr';pic.addEventListener('error',()=>caption.classList.remove('sr'),{once:true});b.append(pic);}
      b.append(caption);buttons.append(b);
    }s.append(buttons);
  }
  s.append(feedback,actionRow);
  if(!audio&&expected){audioNote.textContent='Reading practice · No recording yet.';}
  if(!audio&&!expected&&item.prompt==='Listen. Pick the picture.'){prompt.textContent='Choose the picture.';audioNote.textContent='No recording yet.';}
  arrangeTrial('question');
  moveFocus(prompt);if(playPrompt&&audio)replay();
}
function finish(){
  const s=stage(),h=make('h2','✓ Nice work!');s.replaceChildren(h,make('p','You finished this activity.'),append(make('div',null,'row'),bt('Try again',()=>{ex=0;if(act.type==='hotspots'&&getScene()?.spots?.length&&media(getScene().image||getScene().art,'art'))showExplore();else if(act.exposure?.length){running=act.type==='word-picture';showExposure(true);}else enter(0,true);}),link('More practice',page('practice.html'),'btn primary'),link('Read & Listen',storyLink(),'btn')));arrangeTrial('finish');moveFocus(h);
}
async function fetchObject(url){const r=await fetch(url,{credentials:'same-origin'});if(!r.ok)throw new Error('Unavailable '+url);return r.json();}
async function main(){
  try{
    const bundle=await fetchObject(new URL(lesson===2?'./lesson2-curriculum.json?v=approved1':'./curriculum.json?v=unit1-pictures1',location.href));
    const data=Array.isArray(bundle)?bundle.find(e=>e.lesson===lesson):bundle.lessons?.[lesson]||bundle[lesson]||(bundle.lesson===lesson?bundle:null);
    if(!data?.decks?.length)throw new Error('No activities');
    const d=data.decks.find(x=>x.id===deckID);
    const a=d&&practiceList(d).find((p,j)=>actID?practiceId(p,j)===actID:practiceList(d).length===1);
    const upgrade=a?.u1l2?secondRoute(a.u1l2):a&&d&&newRoute(d.id,practiceId(a,practiceList(d).indexOf(a)));
    if(upgrade){location.replace(upgrade);return;}
    if(lesson===1&&d?.id==='mine-and-yours'&&a?.type==='substitute')pronouns(d,a);else if(a?.items?.length)tune(data,d,a);else catalog(data);
  }catch(e){common(null,'','Practice');app.append(make('p','The new activities could not open. Return to the lesson and try again.'),link('Back to lesson',home,'btn primary'));}
}
main();
