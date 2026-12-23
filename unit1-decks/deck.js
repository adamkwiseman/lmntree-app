import inventory from './inventory.js';
import {asset,safeURL,spoken,beatAudio,phonicsAudio} from './media.js?v=deskart2';
const q=new URLSearchParams(location.search);
const fromDemo=q.get('from')==='demo';
const fromStudent=q.get('from')==='student'&&['1','2'].includes(q.get('lesson'));
const n=Number(q.get('lesson')||1);
const lesson=Number.isInteger(n)&&n>=1&&n<=5?n:1;
let lang=q.get('lmnLang')||'';
if(!lang)try{lang=sessionStorage.getItem('lmn.study-language.v1.code')||localStorage.getItem('lmnLang')||'';}catch{}
if(!/^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,2}$/i.test(lang))lang='';
const main=document.querySelector('main');
const url=(dest='index.html',more={},l=lesson)=>{
  const p=new URLSearchParams({lesson:l,review:'1',...(dest==='index.html'?{layout:'classroom-desks1'}:dest==='practice.html'?{layout:'storybook-cork1'}:{}),...more});
  if(fromDemo||fromStudent)p.set('from',fromDemo?'demo':'student');
  if(lang)p.set('lmnLang',lang);
  return dest+'?'+p;
};
const classic=new URLSearchParams({go:'lesson',unit:1,lesson});
if(!fromDemo&&!fromStudent)classic.set('review','unit1-decks');
if(lang)classic.set('lmnLang',lang);
document.querySelector('#back').href='/?'+classic;
document.querySelector('#practice').href=url('practice.html');
const practiceAccess=()=>{try{return parent!==self&&parent.LmnShortcutFrame?.canOpenStudyPractice(window)===true;}catch{return false;}};
function openStudentPractice(deck='',activity){try{if(parent!==self)return parent.LmnShortcutFrame?.openStudyPractice(window,deck,activity)===true;}catch{}return false;}
function requiredRecordings(note){
  return btn('Complete required recordings',()=>{
    try{if(parent!==self&&parent.LmnShortcutFrame?.openRequiredStudy(window)===true)return;}catch{}
    note.textContent='Open Study Cards from the lesson to reach required recordings.';
  },'button study-required');
}
if(fromStudent){
  const practice=document.querySelector('#practice');
  practice.hidden=!practiceAccess();
  practice.addEventListener('click',event=>{event.preventDefault();openStudentPractice();});
}
const dom=(tag,text,cls)=>Object.assign(document.createElement(tag),{textContent:text||'',className:cls||''});
const go=(label,href,cls)=>Object.assign(dom('a',label,cls),{href});
const btn=(label,click,cls)=>Object.assign(dom('button',label,cls),{type:'button',onclick:click});
function srcCard(c){
  if((lesson===1||lesson===2)&&c.id)return {...c,image:safeURL(c.image),audio:safeURL(c.audio),video:safeURL(c.video),modelAudio:safeURL(c.modelAudio)};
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
let activeAudio=null,parallelAudio=null,translationAbort=null,playVersion=0,timers=[],rec=null,stream=null,replay='',page=0,studyRecorder=null;
function stopSpeech(){
  playVersion++;timers.forEach(clearTimeout);timers=[];translationAbort?.abort();translationAbort=null;
  activeAudio?.pause();activeAudio=null;parallelAudio?.pause();parallelAudio=null;main.querySelector('video')?.pause();
}
function cancelRecording(){
  if(rec?.state==='recording')rec.stop();
  stream?.getTracks().forEach(t=>t.stop());rec=null;stream=null;
}
function cleanup(){stopSpeech();cancelRecording();studyRecorder?.destroy();studyRecorder=null;if(replay)URL.revokeObjectURL(replay);replay='';}
window.addEventListener('pagehide',cleanup);
document.addEventListener('visibilitychange',()=>{if(document.hidden){
  if(studyRecorder){stopSpeech();studyRecorder.pause();return;}
  cleanup();const b=main.querySelector('.mic');if(b){b.classList.remove('recording');b.textContent='● Record';b.disabled=b.dataset.muted==='true';}
  const r=main.querySelector('[data-replay]');if(r)r.hidden=true;
  const together=main.querySelector('.study-together');if(together)together.disabled=true;
  main.querySelector('.study-wave.student path')?.removeAttribute('d');
}});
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
function reviewAll(on){
  try{if(typeof on==='boolean')sessionStorage.setItem('lmn.u1-desk-review-all',on?'yes':'no');return sessionStorage.getItem('lmn.u1-desk-review-all')==='yes';}
  catch{return false;}
}
function statusIcon(status){
  const holder=dom('span','','pile-glyph');holder.setAttribute('aria-hidden','true');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');
  svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2.4');
  svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
  const path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d',status==='locked'?'M8 10V7a4 4 0 0 1 8 0v3M6 10h12v10H6zM12 14v2':status==='done'?'M5 12l4 4L19 6':'M8 5l11 7-11 7z');
  if(status==='active')path.setAttribute('fill','currentColor');svg.append(path);holder.append(svg);return holder;
}
const deskHosts=[
  ['Ahmed','ahmed'],['Noura','noura'],['Kyle','kyle'],['Amara','amara'],['Khaleed','khaleed']
];
function deskGlyph(path){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');
  svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');p.setAttribute('d',path);
  svg.append(p);return svg;
}
// A previously loaded launcher can embed a taller frame than it displays.
// Place controls in the visible slice of that frame, including in fullscreen/zoom.
function sizeToVisibleDesk(){
  const viewport=window.visualViewport;
  const height=document.documentElement.clientHeight;
  const top=viewport?.offsetTop||0;
  let bottom=Math.min(height,top+(viewport?.height||height));
  try{
    const frame=window.frameElement;
    if(frame){
      const outer=parent.visualViewport;
      const rect=frame.getBoundingClientRect();
      const scale=rect.height/(frame.offsetHeight||1)||1;
      let edge=outer?outer.offsetTop+outer.height:parent.innerHeight;
      for(let el=frame.parentElement;el&&el!==parent.document.body;el=el.parentElement){
        if(/^(auto|hidden|clip|scroll)$/.test(parent.getComputedStyle(el).overflowY)){
          edge=Math.min(edge,el.getBoundingClientRect().bottom);
        }
      }
      bottom=Math.min(bottom,(edge-rect.top)/scale-frame.clientTop);
    }
  }catch{} // Standalone and cross-origin views use their own viewport.
  if(bottom-top<80)return; // The launcher can initially hide a frame during setup.
  const root=document.documentElement;
  root.style.setProperty('--desk-visible-height',Math.floor(bottom-top)+'px');
  root.style.setProperty('--desk-clipped-bottom',Math.max(0,Math.ceil(height-bottom))+'px');
}
let deskResizeFrame=0;
function queueDeskSize(){
  if(deskResizeFrame)return;
  deskResizeFrame=requestAnimationFrame(()=>{deskResizeFrame=0;sizeToVisibleDesk();});
}
window.addEventListener('resize',queueDeskSize);
window.addEventListener('pageshow',queueDeskSize);
window.visualViewport?.addEventListener('resize',queueDeskSize);
window.visualViewport?.addEventListener('scroll',queueDeskSize);
try{
  if(window.frameElement){
    const outside=parent,outsideViewport=outside.visualViewport;
    const watch=new ResizeObserver(queueDeskSize);
    const observe=()=>{
      watch.observe(window.frameElement);
      if(window.frameElement.parentElement)watch.observe(window.frameElement.parentElement);
      outside.addEventListener('resize',queueDeskSize);
      outside.addEventListener('scroll',queueDeskSize,true);
      outside.document.addEventListener('fullscreenchange',queueDeskSize);
      outsideViewport?.addEventListener('resize',queueDeskSize);
      outsideViewport?.addEventListener('scroll',queueDeskSize);
    };
    observe();
    window.addEventListener('pagehide',()=>{
      watch.disconnect();
      outside.removeEventListener('resize',queueDeskSize);
      outside.removeEventListener('scroll',queueDeskSize,true);
      outside.document.removeEventListener('fullscreenchange',queueDeskSize);
      outsideViewport?.removeEventListener('resize',queueDeskSize);
      outsideViewport?.removeEventListener('scroll',queueDeskSize);
    });
    window.addEventListener('pageshow',e=>{if(e.persisted)observe();});
  }
}catch{}
queueDeskSize();
function notifyDocked(){try{if(parent!==self)parent.LmnShortcutFrame?.ready(window);}catch{}}
function deskNavigation(fromCard=false){
  const foot=dom('footer','','desk-bottom-strip'),nav=dom('nav','','desk-link-icons');
  nav.setAttribute('aria-label','LMN Tree shortcuts');nav.dataset.lmnFrameNav='';
  const treeUrl=(route)=>{const p=new URLSearchParams();if(route)p.set('go',route);if(route==='lessons')p.set('unit','1');if(lang)p.set('lmnLang',lang);return '/'+(p.size?'?'+p:'');};
  for(const [label,href,asset,route] of [
    ['LMN Tree home',treeUrl(''),'badge-home-tree.svg','home'],
    ['Unit picker',treeUrl('units'),'badge-units.png','units'],
    ['Lesson picker',treeUrl('lessons'),'badge-lessons.png','lessons'],
    ['Lesson main page','/?'+classic,'badge-lesson.png','lesson'],
    ...(fromCard?[['Deck picker',url('index.html'),'','decks']]:[]),
    ['Practice',url('practice.html'),'','practice']
  ]){
    if(fromStudent&&route==='practice'&&!practiceAccess())continue;
    const a=go('',href,'desk-shortcut');a.title=label;a.setAttribute('aria-label',label);
    if(fromStudent&&route==='practice')a.addEventListener('click',e=>{e.preventDefault();openStudentPractice();});
    if(asset){const img=document.createElement('img');img.src='/navigation/'+asset;img.alt='';img.width=48;img.height=44;a.append(img);}
    else a.append(deskGlyph(route==='decks'?'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z':'M8 5H5v16h14V5h-3M8 4V2h8v5H8zM8 12l2 2 4-4M8 17h8'));
    if(['home','units','lessons','lesson'].includes(route)){
      // In Demo, these go back through the active lesson shell without a new login.
      a.target='_top';
      a.addEventListener('click',e=>{
        if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
        try{if(parent!==self&&parent.LmnShortcutFrame?.goFromStudyDeck(window,route))e.preventDefault();}catch{}
      });
    }
    nav.append(a);
  }
  if(fromStudent){foot.append(nav);return foot;}
  const huddle=dom('details','','desk-huddle'),tab=dom('summary','','desk-huddle-toggle');
  tab.title='Huddle: switch study decks by lesson';
  tab.append(deskGlyph('M15 8a3 3 0 1 0-6 0 3 3 0 0 0 6 0zM6.5 9a2 2 0 1 0-4 0 2 2 0 0 0 4 0zM21.5 9a2 2 0 1 0-4 0 2 2 0 0 0 4 0zM6 20v-2a6 6 0 0 1 12 0v2M1 18v-1a4 4 0 0 1 4-4m18 5v-1a4 4 0 0 0-4-4'),dom('span','Huddle'));
  const tray=dom('nav','','desk-huddle-tray');tray.setAttribute('aria-label','Switch study deck lesson');
  deskHosts.forEach(([name,slug],i)=>{
    const number=i+1,a=go('',url('index.html',{},number),'desk-huddle-lesson'),img=document.createElement('img');
    img.src='./hosts/'+slug+'.webp';img.alt='';img.width=50;img.height=50;
    const label='Lesson '+number;a.setAttribute('aria-label',label+' · '+name);
    if(number===lesson)a.setAttribute('aria-current','page');
    else a.addEventListener('click',async e=>{
      if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||parent===self)return;
      let bridge;try{bridge=parent.LmnShortcutFrame;}catch{return;}
      if(!bridge?.warmStudyDeck)return;
      e.preventDefault();if(a.dataset.loading)return;a.dataset.loading='true';a.setAttribute('aria-busy','true');
      let timer;try{await Promise.race([bridge.warmStudyDeck(window,number),new Promise(resolve=>{timer=setTimeout(resolve,2600);})]);}
      catch{}finally{clearTimeout(timer);if(a.isConnected)location.assign(a.href);}
    });
    a.append(img,dom('span',label));tray.append(a);
  });
  huddle.addEventListener('keydown',e=>{if(e.key==='Escape'&&huddle.open){e.preventDefault();huddle.open=false;tab.focus();}});
  huddle.append(tab,tray);foot.append(nav,huddle);return foot;
}
function picker(data){
  document.body.classList.add('has-desk','has-picker-nav');
  const [host,slug]=deskHosts[lesson-1];
  const scene=dom('section','','illustrated-picker'),top=dom('div','','desk-classroom'),bottom=dom('div','','desk-surface');
  const heading=dom('section','','heading'),controls=dom('div','','desk-controls'),note=dom('p','','desk-status');
  note.setAttribute('role','status');
  document.title=data.title+' · Study Decks · LMN Tree';
  const guide='/comic-lesson/choose-activity.mp3',instruction='Choose an activity.';
  controls.append(btn('🔊 Explain',()=>{stopSpeech();note.textContent='';if(!play(guide,note))note.textContent=instruction;}));
  let translatedGuide=null;
  const globe=btn('🌐 Translate',async()=>{
    stopSpeech();
    const code=lang.split('-')[0];
    if(!lang){note.textContent='Choose a language in LMN Tree first.';return;}
    if(code==='en'||code==='eng'){play(guide,note);return;}
    const current=playVersion;const controller=new AbortController();translationAbort=controller;
    let written='';
    const valid=()=>current===playVersion&&note.isConnected&&!controller.signal.aborted;
    const show=value=>{if(valid()&&value){written=String(value);note.textContent=written;}};
    try{
      note.textContent='Getting audio…';
      const audio=new Audio('data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');
      activeAudio=audio;void audio.play().catch(()=>{});
      const {resolveTranslation}=await import('./u1l3/translate.js?v=directions3');
      const target=['so','ti','rhg'].includes(code)?code:lang;
      const r=translatedGuide?.lang===target?translatedGuide.value:await resolveTranslation(instruction,target,controller.signal,show);
      if(!valid())return;
      show(r?.text);
      if(!r?.audio){audio.pause();note.textContent=(written?written+' · ':'')+'Spoken translation is unavailable.';return;}
      translatedGuide={lang:target,value:r};
      audio.src=r.audio;
      await audio.play();
      if(valid())note.textContent='';
    }catch{if(valid())note.textContent=(written?written+' · ':'')+'Tap the globe to retry the translation.';}
  },'translate');
  globe.setAttribute('aria-label','Translate the deck picker instruction');
  controls.append(globe);
  heading.append(dom('h1',data.title),controls,note);
  const portrait=document.createElement('img');portrait.className='desk-host';portrait.src='./hosts/'+slug+'.webp';portrait.alt=host;portrait.width=240;portrait.height=470;
  top.append(portrait,heading);
  const list=dom('section','','pile-grid'),foot=dom('div','','desk-review');
  list.setAttribute('aria-label','Study decks');
  list.style.setProperty('--deck-columns',data.decks.length>6?'4':data.decks.length>4?'3':'2');
  if(fromStudent){controls.append(requiredRecordings(note));note.textContent='Practise any deck. Use Complete required recordings to save lesson progress.';}
  const completed=fromStudent?new Set():completeStored(lesson),all=fromStudent||fromDemo||reviewAll();
  const first=data.decks.findIndex(d=>!completed.has(d.id));
  data.decks.forEach((deck,i)=>{
    const covers={1:{numbers:'1-3','people-and-things':'1-2','mine-and-yours':'1-2','this-is':'1-3'},2:{'people-and-places':'5-2','look-and-move':'2-2','short-patterns':'2-3',describing:'2-1'},3:{food:'3-1',drinks:'3-2','meal-choices':'3-4','ask-for-food':'3-3'},4:{'washroom-things':'4-3',permission:'4-2','washroom-actions':'4-3','washroom-order':'4-4'},5:{'airport-things':'5-2','name-and-family':'5-1','airport-and-home':'5-2','passport-exchange':'5-4','airport-help':'5-3'}};
    const preferred=covers[lesson]?.[deck.id]||(lesson===3?'3-4':lesson===4?(i===3?'4-4':'4-3'):lesson===5?'5-2':'');
    const extraCovers=new Set(['3-1','3-2','3-3','4-2','5-1','5-3','5-4']);
    const shot=preferred?(extraCovers.has(preferred)?'/unit1-decks/covers/':'/read-along/art/')+preferred+'.webp':deck.cards.map(srcCard).find(c=>c.image)?.image;
    const done=completed.has(deck.id), locked=!all&&!done&&first>=0&&i>first;
    const state=done?'done':locked?'locked':'active';
    const a=locked?btn('',()=>{note.textContent='Finish deck '+(first+1)+' to open this one.';},'pile locked'):go('',url('index.html',{deck:deck.id}),'pile '+state);
    a.setAttribute('aria-label','Deck '+(i+1)+': '+deck.title+(done?' · Complete':locked?' · Locked':' · Open'));
    if(locked)a.setAttribute('aria-disabled','true');
    a.style.setProperty('--h',palette[i%palette.length]);
    const cover=dom('span','','pile-cover');
    const sym=dom('span',({people:'👥',seat:'▤',plane:'✈',spark:'✧'})[deck.icon]||deck.icon||'▷','pile-art-label');sym.setAttribute('aria-hidden','true');
    cover.append(sym);
    const img=mediaImage(shot);
    if(img)cover.append(img);
    const index=dom('span',String(i+1),'pile-number');index.setAttribute('aria-hidden','true');
    cover.append(index,statusIcon(state));
    a.append(cover,dom('span',deck.title,'pile-title'),dom('small',deck.cards.length+' '+(deck.cards.length===1?'card':'cards')));
    list.append(a);
  });
  const toggle=btn(all?'Show unlock order':'Review all decks',()=>{
    stopSpeech();reviewAll(!all);picker(data);document.querySelector('.desk-review button')?.focus({preventScroll:true});
  });toggle.setAttribute('aria-pressed',String(all));
  if(!fromStudent&&!(lesson===2&&fromDemo))foot.append(dom('p',all?'Review mode · All decks open':'Finish a deck to open the next.'),toggle);
  const last=q.get('finished');
  const recent=last&&(fromStudent||completed.has(last))?data.decks.find(d=>d.id===last):null;
  if(recent){
    const drills=Array.isArray(recent.practice)?recent.practice:recent.practice?[recent.practice]:[];
    const follow=dom('section','','desk-follow-up');
    follow.append(dom('p',fromStudent?'You reached the end of '+recent.title+'.':recent.title+' complete'));
    if(fromStudent){
      if(practiceAccess()){
        drills.forEach((a,i)=>follow.append(btn(drills.length===1?'Try the matching practice':(a.title||'Practice '+(i+1)),()=>openStudentPractice(recent.id,i+1),'button secondary')));
      }else follow.append(requiredRecordings(note));
    }else{
      drills.forEach((a,i)=>follow.append(go(drills.length===1?'Try the matching practice':(a.title||'Practice '+(i+1)),url('practice.html',{deck:recent.id,activity:a.id||String(i+1)}),'button secondary')));
    }
    bottom.append(list,follow,foot);
  }else bottom.append(list,foot);
  const dock=deskNavigation();dock.classList.add('desk-picker-dock');
  bottom.insertBefore(dock,foot);
  scene.append(top,bottom);main.replaceChildren(scene);notifyDocked();
}
function waveTrack(className,label){
  const node=dom('div','','study-wave '+className);
  node.setAttribute('role','img');node.setAttribute('aria-label',label);
  const svg=deskGlyph('');svg.setAttribute('preserveAspectRatio','none');node.append(svg);return node;
}
async function paintWave(source,track){
  if(!source||!globalThis.OfflineAudioContext)return;
  try{
    const file=await fetch(source);
    if(!file.ok)return;
    const bytes=await file.arrayBuffer();
    if(bytes.byteLength>10000000||!track.isConnected)return;
    const context=new OfflineAudioContext(1,1,22050);
    const buffer=await context.decodeAudioData(bytes), samples=buffer.getChannelData(0);
    if(!track.isConnected||!samples.length)return;
    const bars=88,peak=[],hop=Math.max(1,Math.floor(samples.length/bars));
    for(let i=0;i<bars;i++){
      let a=0;const start=i*hop,end=Math.min(samples.length,start+hop);
      for(let j=start;j<end;j+=4)a=Math.max(a,Math.abs(samples[j]));
      peak.push(a);
    }
    const scale=Math.max(.12,...peak);
    track.querySelector('path').setAttribute('d',peak.map((v,i)=>{
      const x=(i+.5)*24/bars,y=Math.min(10,10*v/scale);
      return `M${x.toFixed(2)} ${(12-y).toFixed(2)}v${(2*y+.3).toFixed(2)}`;
    }).join(''));
  }catch{} // A remote clip may play but not allow fetching waveform samples.
}
// Unit 1 Lesson 1 approved clips, with the same local-only timing player as the main Study Cards.
async function approvedStudyCard(data,deck,card,autoplay){
  const panel=dom('article','','card open-study-card approved-study-card studyDeck'),frame=dom('div','','frame'),nav=dom('nav','','study-tools');
  const content=dom('div','','study-content'),right=dom('section','','study-right'),footer=dom('footer','','study-footer');
  const status=dom('p','','status'),strip=dom('p','','study-translation');strip.hidden=true;status.setAttribute('role','status');
  const completed=dom('span',(page+1)+' / '+deck.cards.length,'study-count');completed.setAttribute('aria-label','Card '+(page+1)+' of '+deck.cards.length);
  const countRow=dom('div','','study-count-row');
  const prev=btn('‹',()=>{if(page>0){page--;cardView(true);}else location.href=url();},'secondary');
  const isLast=page===deck.cards.length-1;
  const next=btn('➜',()=>{if(isLast){finish(data,deck);return;}page++;cardView(true);},'study-next');
  prev.setAttribute('aria-label',page>0?'Previous card':'All decks');next.setAttribute('aria-label',isLast?'Finish deck':'Next card');
  countRow.append(prev,completed);
  const heading=letterColor(card.text||'');
  if(card.phonics){
    const [letter,word]=card.text.split(' · '),at=letter==='X'?word.length-1:0,n=letter==='Q'?2:1;
    heading.replaceChildren(dom('span',letter,'onset'),' · ',word.slice(0,at),dom('span',word.slice(at,at+n),'onset'),word.slice(at+n));
  }
  right.append(countRow,heading);
  const controls=dom('div','','controls'),player=dom('div','','u1-pace-controls'),bar=dom('div','','u1-pace-actions');
  const pb=(txt,key,cl)=>{const b=btn(txt,()=>{},cl);b.dataset.player=key;return b;};
  const listen=pb('🔊 Listen','listen','study-listen'),record=pb('● Record','record','mic'),compare=pb('⏩ Play Both','compare','study-together');
  bar.append(listen,record,compare);player.append(bar);
  let video=null,videoListen=null;
  if(card.video){
    video=dom('video');video.controls=true;video.playsInline=true;video.preload='metadata';
    video.src=card.video;video.setAttribute('aria-label','Model: '+card.text);
    if(card.image)video.poster=card.image;frame.append(video);
    if(card.videoOwnsAudio){
      listen.hidden=true;
      const v=video;
      videoListen=btn('🔊 Listen and watch',()=>{
        if(!v.paused){v.pause();return;}
        stopSpeech();studyRecorder?.pause();v.currentTime=0;
        v.play().catch(()=>{status.textContent='Tap Play on the video to try again.';});
      },'study-listen');
      v.addEventListener('play',()=>{studyRecorder?.pause();if(activeAudio)activeAudio.pause();videoListen.textContent='■ Stop';});
      v.addEventListener('pause',()=>{videoListen.textContent='🔊 Listen and watch';});
      bar.prepend(videoListen);
    }
  }else if(card.image){const pic=mediaImage(card.image,card.alt||'Lesson illustration for '+card.text);if(pic){pic.loading='eager';frame.append(pic);}}
  else frame.classList.add('approved-no-picture');
  const numbers=card.numberStarts?card.text.replace('!','').split(' · ').map(n=>dom('span',n)):[];
  if(numbers.length){
    const strip=dom('div','','l2-number-strip');
    strip.classList.toggle('chorus',numbers.length===1);
    strip.setAttribute('aria-hidden','true');strip.append(...numbers);frame.append(strip);
    numbers.forEach(n=>n.hidden=true);
  }
  if(card.motion){
    const motion=btn('▶ Watch',()=>{
      let clip=frame.querySelector('video');
      if(clip){clip.remove();return;}
      clip=dom('video');clip.src=safeURL(card.motion);clip.muted=true;clip.playsInline=true;
      clip.setAttribute('aria-label','Movement for '+card.text);clip.onended=clip.onerror=()=>clip.remove();
      frame.append(clip);clip.play().catch(()=>clip.remove());
    },'secondary');
    bar.append(motion);
  }
  const loading=dom('p','Loading the model…','status');loading.dataset.player='status';loading.setAttribute('role','status');
  const count=dom('span','','u1-pace-count');count.dataset.player='count';count.hidden=true;
  const waves=dom('div','','study-waves u1-pace-waves');
  for(const [key,txt] of [['modelWave','Model waveform'],['userWave','Your recorded waveform']]){
    const c=dom('canvas');c.dataset.player=key;c.setAttribute('role','img');c.setAttribute('aria-label',txt);waves.append(c);
  }
  player.append(waves,count,loading);
  let micOn=true;try{micOn=sessionStorage.getItem('lmn.deck-mic')!=='off';}catch{}
  const micToggle=btn(micOn?'🎙':'🔇',()=>{
    micOn=!micOn;if(!micOn)studyRecorder?.pause();studyRecorder?.refresh();
    micToggle.textContent=micOn?'🎙':'🔇';micToggle.setAttribute('aria-pressed',String(micOn));
    try{sessionStorage.setItem('lmn.deck-mic',micOn?'on':'off');}catch{}
  },'study-utility');
  micToggle.setAttribute('aria-label','Recording');micToggle.setAttribute('aria-pressed',String(micOn));
  nav.append(micToggle);
  if(!card.skipTranslate){
    const trans=btn('🌐 Translate',async()=>{
      stopSpeech();studyRecorder?.pause();
      if(!lang){status.textContent='Choose a language in LMN Tree first.';return;}
      if(lang==='en'){(videoListen||listen).click();return;}
      const ver=playVersion;status.textContent='Getting translation…';strip.hidden=true;
      try{
        translationAbort=new AbortController();
        const {resolveTranslation}=await import('./translate.js');
        const result=await resolveTranslation(card.text,lang,translationAbort.signal);
        if(ver!==playVersion||!panel.isConnected)return;
        if(!result?.audio)throw Error();
        if(result.text){strip.textContent=result.text;strip.hidden=false;strip.dir='auto';}
        if(!play(result.audio,status))throw Error();
        status.textContent='';
      }catch{if(ver===playVersion&&panel.isConnected)status.textContent='Spoken translation is not available for this card.';}
    },'study-translate');
    controls.append(trans);
  }
  if(fromStudent)controls.append(requiredRecordings(status));
  right.append(player,controls,strip);content.append(frame,right);
  footer.append(status,next);panel.append(content,footer);
  const drawer=dom('details','','study-drawer'),decks=dom('summary','','study-utility study-return');
  decks.title='Navigation shortcuts';decks.setAttribute('aria-label','Navigation shortcuts');
  decks.append(deskGlyph('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'));
  drawer.append(decks,deskNavigation(true));
  drawer.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.open&&!e.defaultPrevented){e.preventDefault();drawer.open=false;decks.focus();}});
  const quick=deskNavigation().querySelector('.desk-link-icons');
  quick.classList.add('study-quick-links');quick.setAttribute('aria-label','Study Card shortcuts');quick.querySelector('[aria-label="Practice"]')?.remove();
  nav.append(quick,drawer);
  main.replaceChildren(panel,nav);notifyDocked();
  try{
    const {createPracticePlayer}=await import('./u1l1-pace-player.js?v=lesson-two1');
    if(!panel.isConnected)return;
    const model=card.videoOwnsAudio?card.modelAudio:card.audio;
    studyRecorder=createPracticePlayer(player,{
      onAction:stopSpeech,makeVoice(){throw Error('Saved model unavailable');},
      visible:()=>panel.isConnected&&!document.hidden,
      autoplay:()=>autoplay&&!card.videoOwnsAudio,
      guided:()=>false,recordEnabled:()=>micOn,
      preserveModelTiming:numbers.length>0,
      onModelTime:numbers.length?(t)=>numbers.forEach((n,i)=>n.hidden=t<card.numberStarts[i]):null,
      onModelStop:()=>numbers.forEach(n=>n.hidden=false),
      micAllowed(){},micUnavailable(){},recordWithoutModel:()=>false
    });
    await studyRecorder.setLesson({text:card.text,audioUrl:model});
    if(autoplay&&videoListen&&panel.isConnected)videoListen.click();
  }catch{if(panel.isConnected)status.textContent='Recording is not available. You can still play the model.';}
}

function card(data,deck,autoplay=false){
  cleanup();document.body.classList.remove('has-picker-nav');document.body.classList.add('has-open-study');
  const card=srcCard(deck.cards[page]);
  if((lesson===1||lesson===2)&&card.id){return approvedStudyCard(data,deck,card,autoplay);}
  const letter=card.text?.toLowerCase();
  const word=deck.id.startsWith('letter-sounds-')?({a:'apple',b:'boy',c:'cookie',d:'door',e:'egg',f:'fish',g:'girl',h:'home',i:'igloo',j:'juice',k:'kite',l:'look',m:'Mom'})[letter]:null;
  if(word){card.audio=phonicsAudio(letter);card.text=card.text+' · '+word;}
  const panel=dom('article','','card open-study-card'),frame=dom('div','','frame'),nav=dom('nav','','study-tools');
  const content=dom('div','','study-content'),right=dom('section','','study-right'),footer=dom('footer','','study-footer');
  const status=dom('p',card.beats?'':'Tap the red mic to record.','status');status.setAttribute('role','status');
  const completed=dom('span',(page+1)+' / '+deck.cards.length,'study-count');completed.setAttribute('aria-label','Card '+(page+1)+' of '+deck.cards.length);
  const controls=dom('div','','controls');
  const sequence=Array.isArray(card.beats)&&card.beats.length;
  const marks=[];
  let prev=btn('‹',()=>{if(page>0){page--;cardView(true);}else location.href=url();},'secondary');
  let next=btn('➜',()=>{
    if(page===deck.cards.length-1){finish(data,deck);return;}
    page++;cardView(true);
  });
  prev.setAttribute('aria-label',page>0?'Previous card':'All decks');
  next.classList.add('study-next');next.setAttribute('aria-label',page===deck.cards.length-1?'Finish deck':'Next card');
  if(sequence){
    const line=dom('div','','beats');line.setAttribute('aria-label',card.beats.join(', '));
    for(const beat of card.beats){const el=dom('span',beat);el.setAttribute('aria-hidden','true');marks.push(el);line.append(el);}
    right.append(line);panel.classList.add('study-sequence');
  }else{
    if(card.video){const v=dom('video');v.controls=true;v.playsInline=true;v.preload='none';v.src=card.video;if(card.image)v.poster=card.image;frame.append(v);}
    else {const img=mediaImage(card.image);if(img){img.loading='eager';frame.append(img);}}
    right.append(letterColor(card.text||''));
  }
  const audioForBeat=sequence?card.beats.map(beatAudio):[];
  const fullSequence=sequence&&audioForBeat.every(Boolean),model=card.audio||(!word&&spoken(card.text));
  const waves=dom('div','','study-waves'),modelWave=waveTrack('model','Model audio waveform'),studentWave=waveTrack('student','Your recording waveform');
  waves.append(modelWave,studentWave);
  const together=btn('⏩ Play Together',()=>{
    if(!model||!replay)return;stopSpeech();
    const a=new Audio(model),b=new Audio(replay);activeAudio=a;parallelAudio=b;
    Promise.all([a.play(),b.play()]).catch(()=>{if(activeAudio===a){stopSpeech();status.textContent='Could not play both recordings.';}});
  },'study-together');together.disabled=true;
  function listen(){
    stopSpeech();status.textContent='';
    if(!sequence){if(!play(model,status))status.textContent='English recording pending.';return;}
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
  const speak=btn(sequence&&!fullSequence?'▷ Reveal one at a time':'🔊 Listen',listen,'study-listen');
  if(!sequence&&!model) {speak.disabled=true;status.textContent='English recording pending.';}
  else if(sequence&&!fullSequence)status.textContent='Preview: English recording pending.';
  controls.append(speak);
  if(!sequence){
    let micOn=true;try{micOn=sessionStorage.getItem('lmn.deck-mic')!=='off';}catch{}
    const playTake=btn('▶',()=>{stopSpeech();if(replay)play(replay,status);},'secondary');playTake.hidden=true;playTake.dataset.replay='yes';playTake.title='Play my recording';playTake.setAttribute('aria-label','Play my recording');
    const mic=btn('● Record',async()=>{
      if(!micOn)return;
      if(rec?.state==='recording'){rec.stop();return;}
      if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status.textContent='Recording isn’t available on this device.';return;}
      stopSpeech();
      mic.disabled=true;
      try{
        const now=panel;
        const micStream=await navigator.mediaDevices.getUserMedia({audio:true});
        if(!micOn||!now.isConnected||document.hidden){micStream.getTracks().forEach(t=>t.stop());return;}
        stream=micStream;const recorder=new MediaRecorder(micStream);rec=recorder;const bits=[];
        const timer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},12000);
        recorder.ondataavailable=e=>{if(e.data.size)bits.push(e.data);};
        recorder.onstop=()=>{
          clearTimeout(timer);micStream.getTracks().forEach(t=>t.stop());
          if(!now.isConnected||document.hidden||rec!==recorder)return;
          rec=null;stream=null;mic.classList.remove('recording');mic.textContent='● Record again';
          status.textContent='Your recording stays on this device.';
          if(replay)URL.revokeObjectURL(replay);
          if(bits.length){replay=URL.createObjectURL(new Blob(bits,{type:recorder.mimeType}));playTake.hidden=false;together.disabled=!model;paintWave(replay,studentWave);play(replay,status);}
        };
        recorder.start();mic.textContent='■ Stop';mic.classList.add('recording');status.textContent='Recording…';
      }catch{stream?.getTracks().forEach(t=>t.stop());stream=null;status.textContent='Microphone unavailable. You can still say it aloud.';}
      finally{mic.disabled=!micOn;}
    },'mic');
    mic.disabled=!micOn;
    const audioSwitch=btn(micOn?'🎙':'🔇',()=>{
      micOn=!micOn;mic.dataset.muted=String(!micOn);mic.disabled=!micOn;
      try{sessionStorage.setItem('lmn.deck-mic',micOn?'on':'off');}catch{}
      audioSwitch.textContent=micOn?'🎙':'🔇';audioSwitch.setAttribute('aria-pressed',String(micOn));
      audioSwitch.title=micOn?'Turn off recording':'Turn on recording';
      if(!micOn){cancelRecording();mic.classList.remove('recording');mic.textContent='● Record';status.textContent='Recording is off.';}
      else status.textContent='Tap the red mic to record.';
    },'study-utility');
    audioSwitch.setAttribute('aria-label','Recording');audioSwitch.setAttribute('aria-pressed',String(micOn));
    audioSwitch.title=micOn?'Turn off recording':'Turn on recording';mic.dataset.muted=String(!micOn);
    controls.append(mic);nav.append(audioSwitch,playTake);
  }
  const strip=dom('p','','study-translation');strip.hidden=true;
  if(!sequence){
    const trans=btn('🌐 Translate',async()=>{
      stopSpeech();
      if(!lang){status.textContent='Choose a language in LMN Tree first.';return;}
      if(lang==='en'){listen();return;}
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
    },'study-translate');
    controls.append(trans);
  }
  const countRow=dom('div','','study-count-row');countRow.append(prev,completed);right.prepend(countRow);
  right.append(strip,controls);content.append(frame,right);
  if(!sequence)footer.append(waves,together);
  footer.append(status,next);panel.append(content,footer);
  const drawer=dom('details','','study-drawer'),decks=dom('summary','','study-utility study-return');
  decks.title='Navigation shortcuts';decks.setAttribute('aria-label','Navigation shortcuts');
  decks.append(deskGlyph('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'));
  drawer.append(decks,deskNavigation(true));
  drawer.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.open&&!e.defaultPrevented){e.preventDefault();drawer.open=false;decks.focus();}});
  const quick=deskNavigation().querySelector('.desk-link-icons');
  quick.classList.add('study-quick-links');quick.setAttribute('aria-label','Study Card shortcuts');
  quick.querySelector('[aria-label="Practice"]')?.remove();
  nav.append(quick,drawer);
  main.replaceChildren(panel,nav);notifyDocked();
  if(!sequence)paintWave(model,modelWave);
  if(autoplay&&(sequence||card.audio))listen();
}
function finish(data,deck){
  cleanup();if(!fromStudent)saveComplete(lesson,deck.id);
  const items=Array.isArray(deck.practice)?deck.practice:deck.practice?[deck.practice]:[];
  location.replace(url('index.html',items.length?{finished:deck.id}:{}));
}
let cardView=()=>{};
try{
  const r=await fetch(lesson===2?'./lesson2-curriculum.json?v=approved1':'./curriculum.json'+(lesson===1?'?v=lesson-one-approved1':''));if(!r.ok)throw Error();
  const bundle=await r.json();
  const data=lesson===2?bundle:bundle.find(d=>d.lesson===lesson);
  if(!data||data.lesson!==lesson)throw Error();
  const deck=data.decks.find(d=>d.id===q.get('deck'));
  if(deck){cardView=(auto=false)=>card(data,deck,auto);cardView(true);}else picker(data);
}catch{main.replaceChildren(dom('h1','Decks unavailable'),go('Back to LMN Tree','/','button'));}
