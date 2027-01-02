(()=>{'use strict';
const soundtrack=window.NorthlineSound, TR=window.NorthlineTranslate, tr=TR.markup;
const $=s=>document.querySelector(s), root=$('#app'), A=window.ART, Q=window.CARDS, CL=window.CLIPS;
const parts={A:{n:1,name:'Words'},B:{n:2,name:'Picture Questions'},C:{n:3,name:'Match the Picture'}};
const Guide=window.LmnMatchGuide,VO=window.OrbitCopy, GUIDE=window.OrbitGuide, Games=window.LmnAssessmentGames;
function demoAccess(){try{return parent!==window&&parent.LmnDemoFrame?.enabled(window)===true;}catch{return false;}}
const query=new URLSearchParams(location.search),introEntry=query.get('entry')==='assessment-intro',skipGames=introEntry&&query.get('game')==='none';
const preferred=Games.latestBy(query.get('game'))?.id||'orbit-cup';
let playingGame=preferred,hoopsCarry=null,gameFinished=false;
const L=[{id:'orbit',n:'01',title:'First Touch',audio:'LEG-01'},{id:'orbit',n:'02',title:'Crossfire',audio:'LEG-02'},{id:'orbit',n:'03',title:'Final Orbit',audio:'LEG-03'}];
let mode='cover',current=null,next=0,retry=[],round=1,prevOrder={},order=[],choice=null,locked=false,miss=null,phase=0,frame=null,currentLeg=null,bonusUsed=false,voiceOn=true,sfxOn=true,musicOn=true,active=null,busy=false;
const tries=new Map(), points=new Map();
const partOne=Q.filter(q=>q.type==='A'), gateNeed=Math.ceil(partOne.length*.80);
const gateRight=()=>partOne.reduce((n,q)=>n+Number(points.has(q.id)),0);
const gateStatus=()=>gateRight()+' / '+partOne.length+' correct ('+Math.floor(gateRight()*100/partOne.length)+'%)';
let gateActive=false, gateQueue=[];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=id=>'assets/'+A[id];
const RECAST_ORIGINAL_IDS = new Set(["A07-MODEL","A09-MODEL","A10-MODEL","B07-SCENE","B09-SCENE","B10-SCENE","B16-SCENE","C02-CUE","C03-CUE","C04-CUE","C05-CUE","C06-CUE","C07-CUE-AHM","C07-CUE-NOU","C08-CUE","C09-CUE","C10-CUE","C10-CUE-AHM","T042-AHM","T043-AHM","T044-AHM","T045-AHM","T046-NOU","T050-NOU","T051-AHM","T051-NOU","T052-AHM","T052-NOU","T053-AHM","T054-AHM","T055-AHM","T056-AHM","T057-AHM","T058-AHM","T059-AHM","T060-AHM","T061-AHM","T063-NOU","T064-NOU","T066-NOU","T067-NOU","T068-NOU","T069-NOU","T070-AHM","T071-AHM","T072-NOU","T073-NOU","T074-NOU"]);
const narration=id=>'audio/'+(RECAST_ORIGINAL_IDS.has(id)?'recast-20270102/':'')+id+'.mp3';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const speechErrors=new Set();
function announce(s){$('#announce').textContent=s;}
function screen(html,{focus=true}={}){stopAudio();soundtrack.setScreen(mode,currentLeg?.id);root.innerHTML=html;window.scrollTo({top:0,behavior:'instant'});if(focus)root.querySelector('[data-focus]')?.focus({preventScroll:true});}
function stopAudio(){phase++;TR.clear();if(active){const old=active;active=null;old.end();}}
async function play(url,kind){if((kind==='voice'||kind==='translation')&&!voiceOn||kind==='effect'&&!sfxOn)return true; if(active){const prev=active;active=null;prev.end();}
 const release=kind==='effect'?soundtrack.beginEffect():()=>{};const audio=new Audio(url);audio.volume=kind==='effect'?.70:1;return new Promise(resolve=>{let stopped=false;
 const done=(ok=true)=>{if(stopped)return;stopped=true;release();clearTimeout(timer);audio.pause();if(active?.audio===audio)active=null;resolve(ok);};
 const timer=setTimeout(()=>done(false),kind==='translation'?75000:21000);
 active={audio,kind,end:()=>done(false)};audio.addEventListener('ended',()=>done(),{once:true});audio.addEventListener('error',()=>done(false),{once:true});audio.play().catch(()=>done(false));
 });}
async function speak(ids,token=phase){TR.clear();const release=voiceOn?soundtrack.beginVoice():()=>{};try{for(const id of ids){if(phase!==token)return false;const ok=VO[id]?await play('orbit-audio/'+(id==='LEG-03'?'LEG-03-JACKSON':('recast-20270102/'+id))+'.mp3','voice'):await play(narration(id),'voice');if(phase!==token)return false;if(!ok&&voiceOn&&!active&&!speechErrors.has(id)){speechErrors.add(id);announce('Audio was unavailable. Use the on-screen text or tap the play button again.');}}return true;}finally{release();}}
TR.onChange(()=>{if(TR.isBusy())stopAudio();else TR.clear();});
root.addEventListener('click',async e=>{
 const b=e.target.closest('[data-nr-translation]');if(!b||b.disabled)return;
 const key=b.dataset.nrTranslation; if(mode==='tutorial')document.querySelector('#guideVideo')?.pause();
 const code=TR.code();
 if(!code){announce('Choose a translation language first.');TR.pick();return;}
 if(!voiceOn){announce('Turn Voice on to hear the translation.');document.querySelector('#voiceToggle').focus();return;}
 if(b.hasAttribute('aria-busy')){stopAudio();return;}
 stopAudio();const token=phase;TR.start(b);const release=soundtrack.beginVoice();
 try{
  const clip=await TR.resolve(key,code);
  if(phase!==token||!voiceOn)return;
  if(!clip.path){TR.show((clip.notice?clip.notice+' ':'')+clip.text,clip.text?code:'en');announce(clip.notice);return;}
  const ok=await play(clip.path,'translation');
  if(phase!==token||!TR.isBusy())return;
  if(!ok&&voiceOn){TR.show(clip.text,code);announce('Audio unavailable. The translation is shown as text.');}
  if(ok&&mode==='intro')demo();
 }finally{release();TR.stop(b);}
});
$('#voiceToggle').onclick=e=>{voiceOn=!voiceOn;const video=$('#guideVideo');if(video&&!voiceOn)video.muted=true;e.target.textContent=voiceOn?'Voice on':'Voice off';e.target.setAttribute('aria-pressed',String(!voiceOn));if(!voiceOn&&TR.isBusy())stopAudio();else if(!voiceOn&&['voice','translation'].includes(active?.kind))active.end()};
$('#soundToggle').onclick=e=>{sfxOn=!sfxOn;soundtrack.setEffects(sfxOn);e.target.textContent=sfxOn?'Effects on':'Effects off';e.target.setAttribute('aria-pressed',String(!sfxOn));if(!sfxOn&&active?.kind==='effect')active.end()};
$('#musicToggle').onclick=e=>{musicOn=!musicOn;soundtrack.setMusic(musicOn);e.target.textContent=musicOn?'Music on':'Music off';e.target.setAttribute('aria-pressed',String(musicOn));};
function cover(){mode='cover';
 if(preferred!=='orbit-cup'){
  const g=Games.latestBy(preferred);
  screen('<section class="section"><div class="question-card"><div class="eyebrow">UNIT 2 · LESSON 1</div><h1 tabindex="-1" data-focus>Show What You Know</h1><p>'+(demoAccess()?'Demo mode: no score is needed for game breaks.':'Answer the English questions. Reach 80% in Part 1 to unlock optional game breaks.')+'</p><p>Game choice: <strong>'+esc(g.title)+'</strong>. You can switch games later.</p><button class="primary" id="start">Start assessment&nbsp; →</button></div></section>');$('#start').onclick=demo;return;
 }screen('<section class="section"><div class="cover"><div class="triptych">'+L.map(l=>'<span style="background-image:url(\''+img(l.id)+'\')"></span>').join('')+'</div><div class="cover-copy"><span class="tag">SHOW WHAT YOU KNOW</span><h1>Orbit<br>Cup</h1><p>'+esc(VO['INTRO-01'])+'</p><button class="primary" data-focus id="start">Start assessment&nbsp; →</button> '+tr('ORINTRO')+'</div></div><div class="route">'+L.map(l=>'<div class="stop"><b>'+l.n+'</b><div><strong>'+l.title+'</strong><br><span>Soccer match</span></div></div>').join('')+'</div></section>');$('#start').onclick=launch;}
async function launch(){mode='intro';soundtrack.setScreen(mode);$('.cover').classList.add('launching');$('.cover-copy p').textContent=VO['INTRO-01'];$('#start').outerHTML='<button id="skipIntro">Skip intro&nbsp; →</button>';$('#skipIntro').onclick=demo;const token=phase;await wait(musicOn?1100:80);if(token!==phase)return;await speak(['INTRO-01'],token);if(token!==phase)return;await wait(600);if(token===phase)demo();}
function demo(){mode='demo';screen('<section class="section"><div class="question-card"><div class="eyebrow">Warm-up · no points</div><h2 tabindex="-1" data-focus>Try the controls</h2><p>Choose the star, then tap the box. You can also drag it. '+tr('WARM')+'</p><div class="choices"><button class="tile" data-demo="star" draggable="true" aria-label="Star">★</button><button class="tile" data-demo="circle" draggable="true" aria-label="Circle">●</button></div><button class="drop" id="warmDrop">Place it here</button><p id="warmMessage" aria-live="polite"></p><button class="primary" id="warmGo">Go to Part 1&nbsp; →</button></div></section>');let d;const run=()=>{$('#warmMessage').textContent=d==='star'?'Nice! That’s how you submit.':d?'Try the star.':'Choose a shape first.';};
root.querySelectorAll('[data-demo]').forEach(b=>{b.onclick=()=>{d=b.dataset.demo;root.querySelectorAll('[data-demo]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));};b.ondragstart=e=>e.dataTransfer.setData('text/plain',b.dataset.demo);});
$('#warmDrop').ondragover=e=>e.preventDefault();$('#warmDrop').ondrop=e=>{e.preventDefault();d=e.dataTransfer.getData('text/plain');run();};$('#warmDrop').onclick=run;$('#warmGo').onclick=()=>showPart('A');
}
function showPart(p){mode='part';const v=parts[p];screen('<section class="section"><div class="question-card"><div class="eyebrow">Part '+v.n+' / 3</div><h2 tabindex="-1" data-focus>'+v.name+'</h2><p>'+esc(CL[p+'-START'])+'</p><div class="flex"><button class="play" aria-label="Replay directions" id="partAudio">▶</button>'+tr('PART'+p)+'<button id="partGo" class="primary">Start part '+v.n+'&nbsp; →</button></div></div></section>');const ids=p==='A'?['A-START','A-ALT']:[p+'-START'];$('#partAudio').onclick=()=>speak(ids);$('#partGo').onclick=nextItem;speak(ids);}
function shuffle(id){const v=[0,1,2,3];for(let i=v.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]];}if(v.join('')===prevOrder[id])v.push(v.shift());prevOrder[id]=v.join('');return v;}
function nextItem(){if(next<Q.length){const q=Q[next++];showItem(q,false);}else reviewStart();}
const total=()=>Array.from(points.values()).reduce((a,b)=>a+b,0);
const pct=(n,d)=>d?Math.round(100*n/d):0;
const first=()=>Array.from(points.values()).filter(p=>p===1).length;
function stats(review){return '<div class="scoreRow"><span>'+Math.min(next,Q.length)+' / '+Q.length+' seen'+(review?' · Review round '+round:'')+'</span><strong id="weight">'+pct(total(),review?Q.length:next)+'%</strong></div><div class="meter" aria-hidden="true"><i style="width:'+(next/Q.length*100)+'%"></i></div>';}
function showItem(q,review){mode=review?'review-item':'item';current=q;locked=false;busy=false;miss=null;choice=null;order=shuffle(q.id);const p=parts[q.type], isA=q.type==='A', isC=q.type==='C', isB=q.type==='B';
const opt=order.map((oi,n)=>{if(isC)return '<button class="pic tile" data-pick="'+oi+'" data-index="'+n+'" draggable="true" aria-label="'+esc(sceneDescription(q.id,oi))+'" aria-pressed="false">'+illustrate(q.id,oi)+'</button>';
const o=q.options[oi],txt=esc(o.text);return '<div class="option"><button class="tile" data-index="'+n+'" data-pick="'+oi+'" '+(isA?'draggable="true" aria-pressed="false"':'')+'>'+txt+'</button>'+(isB?'<button class="play option-play" data-say="'+esc(o.audio)+'" aria-label="Hear '+txt+'">▶</button>':'')+'</div>';}).join('');
let question=q.prompt.map(id=>esc(CL[id])).join(' ');
if(isB&&q.prompt.length>1)question='<span>“'+esc(CL[q.prompt[0]])+'”</span><small>'+esc(CL[q.prompt[1]])+'</small>';
const art=isC?'':'<figure class="visual" role="img" aria-label="'+esc(isA?'Picture to name':'Scene for the question')+'">'+illustrate(q.id)+'</figure>';
screen('<section class="section"><div class="question-card"><div class="qbar"><div><div class="eyebrow">'+(gateActive?'Part 1 retry · ':review?'Review · ':'Part '+p.n+' · ')+p.name+'</div><div class="count" id="attemptTag">'+q.id+' · Attempt '+((tries.get(q.id)||0)+1)+'</div></div><div class="translationTools"><button id="replay" aria-label="'+(isA?'Play directions':isB?'Play question':'Play prompt')+'">▶ '+(isA?'Directions':isB?'Question':'Listen')+'</button>'+tr(isA?'PARTA':q.id)+'</div></div>'+art+'<h2 tabindex="-1" data-focus class="questionline">'+(isA?'Choose the word.':isB?question:'Which picture matches?')+'</h2>'+(isC?'<p id="caption" class="questionline" hidden>'+question+'</p><button id="captionBtn" style="display:block;margin:0 auto .65rem">Show words</button>':'')+'<div class="choices">'+opt+'</div>'+(isB?'':'<button class="drop" id="drop">Place your '+(isA?'word':'picture')+' here</button>')+'<div id="feedback" class="feedback" aria-live="polite"></div>'+(gateActive?'<p aria-live="polite">Part 1: <strong id="gateLive">'+gateStatus()+'</strong> · Goal: 80%</p><span id="weight" hidden></span>':stats(review))+(review&&!gateActive&&round>=3?'<button id="reviewExit" class="quiet">Finish assessment</button>':'')+'</div></section>');
const readQuestion=()=>{if(!locked){stopAudio();speak(isA?['A-START']:q.prompt);}};
$('#replay').onclick=readQuestion;
if(isC)$('#captionBtn').onclick=()=>{const open=$('#caption').hidden;$('#caption').hidden=!open;$('#captionBtn').textContent=open?'Hide words':'Show words';};
if($('#reviewExit'))$('#reviewExit').onclick=()=>{if(!locked)results();};
for(const b of root.querySelectorAll('[data-say]'))b.onclick=()=>{if(!locked){stopAudio();speak([b.dataset.say]);}};
for(const b of root.querySelectorAll('[data-pick]')){b.onclick=()=>{if(locked)return;const i=Number(b.dataset.pick);if(isB)submit(i,review);else{select(i);if(isA){stopAudio();speak([q.options[i].audio]);}}};
 if(!isB)b.ondragstart=e=>{if(locked){e.preventDefault();return;}choice=Number(b.dataset.pick);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(choice));};
}
if(!isB){const d=$('#drop');d.ondragover=e=>{if(!locked){e.preventDefault();d.classList.add('over');}};d.ondragleave=()=>d.classList.remove('over');d.ondrop=e=>{e.preventDefault();d.classList.remove('over');const raw=e.dataTransfer.getData('text/plain');if(/^[0-3]$/.test(raw))submit(Number(raw),review);};d.onclick=()=>{if(choice!==null)submit(choice,review);else announce('Choose a '+(isA?'word':'picture')+' first.');};}
if(!isA)readQuestion();
}
function select(i){choice=i;for(const b of root.querySelectorAll('[data-pick]'))b.setAttribute('aria-pressed',String(Number(b.dataset.pick)===i));$('#drop').classList.add('chosen');}
async function submit(i,review){if(locked||!current||!Number.isInteger(i)||i<0||i>3)return;locked=true;stopAudio();const token=phase,q=current,attempt=(tries.get(q.id)||0)+1;
tries.set(q.id,attempt);const good=i===0;if(good){points.set(q.id,1/attempt);retry=retry.filter(id=>id!==q.id);}else if(!retry.includes(q.id))retry.push(q.id);
for(const b of root.querySelectorAll('[data-pick],[data-say],#drop,#replay,#captionBtn,#reviewExit,[data-nr-translation]'))b.disabled=true;
root.querySelector('[data-pick="'+i+'"]').classList.add(good?'correct':'wrong');$('#weight').textContent=pct(total(),review?Q.length:next)+'%';
const feedback=$('#feedback');
if(good){feedback.innerHTML='<div class="burst">Great job!</div><strong>'+esc(CL[q.success])+'</strong>';await play('../../../assessment-correct.wav','effect');if(phase!==token)return;await speak([q.success],token);if(phase!==token)return;await wait(480);if(phase===token)forward(review,q);}
else {feedback.innerHTML='<span class="shake" aria-hidden="true">🙁</span><strong>Try again later.</strong>';await play('../../../assessment-try-again.wav','effect');if(phase!==token)return;await speak(['TRY-AGAIN'],token);if(phase!==token)return;root.querySelector('[data-pick="0"]').classList.add('correct');feedback.innerHTML='<div class="reveal">✓ '+esc(CL[q.reveal])+'</div><p class="quiet">This question will come back.</p><button class="primary" id="advance" disabled aria-label="Next question">Next&nbsp; →</button>';await speak([q.reveal],token);if(phase!==token)return;$('#advance').disabled=false;$('#advance').onclick=()=>forward(review,q);$('#advance').focus({preventScroll:true});}
}
let pass=[],crossed=new Set();
function forward(review,q){if(gateActive){continueGate();return;}if(review){continueReview();return;}const ahead=Q[next];if(ahead&&ahead.type===q.type){nextItem();return;}const leg=parts[q.type].n-1;if(!crossed.has(leg)){crossed.add(leg);if(leg===0){continueGate();return;}chooseBreak(leg,false);}else if(ahead)showPart(ahead.type);else reviewStart();}
function continueGate(){
 if(demoAccess()||gateRight()>=gateNeed){gateActive=false;gateQueue=[];chooseBreak(0,false);return;}
 gateActive=true;
 while(gateQueue.length){
  const q=gateQueue.shift();
  if(!points.has(q.id))return showItem(q,true);
 }
 mode='gate';
 screen('<section class="section"><div class="question-card"><div class="eyebrow">Part 1 · Keep going</div><h2 tabindex="-1" data-focus>Try the questions you missed</h2><p><strong id="gateStatus">'+gateStatus()+'</strong>. Get at least 80% correct to unlock a game break. Correct answers on retries count here. '+tr('ORGATE')+'</p><button id="gateGo" class="primary">Continue Part 1</button></div></section>');
 $('#gateGo').onclick=()=>{gateQueue=partOne.filter(q=>!points.has(q.id));continueGate();};
}
async function guideCue(clip){
 if(!voiceOn)return;
 const token=phase, release=soundtrack.beginVoice();try{
  const heard=await play('tutorial/audio/'+clip+'.mp3','voice');
  if(!heard&&token===phase&&voiceOn)announce('Recording unavailable. Read the instructions on screen.');
 }finally{release();}
}
function chooseBreak(n,bonus){
 currentLeg={...L[n],n,bonus};mode='leg';if(skipGames){endLeg();return;}
 screen('<section class="section hub"><div class="question-card"><div class="eyebrow">'+(bonus?'OPTIONAL REPLAY':'ENGLISH PART '+(n+1)+' COMPLETE')+'</div><h2 tabindex="-1" data-focus>Choose a game</h2><p>Play a round or return to the English questions. Games do not change your English score. '+tr('GAME-CHOICE')+'</p><div id="gameChoices"></div><button class="primary" id="skipChoice">Continue assessment&nbsp; →</button></div></section>');
 $('#gameChoices').append(Games.select(id=>{
  if(mode!=='leg')return;
  playingGame=id;
  if(id!=='orbit-cup'){game();return;}
  if(n===0&&!bonus){showGuide(()=>legIntro(n,bonus),game,true);return;}
  legIntro(n,bonus);
 },preferred,Games.all));
 $('#skipChoice').onclick=endLeg;
 const grid=$('#gameChoices .lmn-game-options');grid.classList.add('ink-covers');
 for(const b of grid.querySelectorAll('[data-game-choice]')){
  const label=b.querySelector('strong');if(label)label.classList.add('lmn-arcade-label');
 }
}
function legIntro(n,bonus){const l=L[n], clip=bonus?'LEG-04':l.audio, gameTime=n===1&&!bonus;currentLeg={...l,n,bonus};mode='leg';
screen('<section class="section hub"><div class="eyebrow">'+(bonus?'Optional replay':'Orbit Cup · Match '+l.n)+'</div><div class="leg-card" style="background-image:url(\''+img(l.id)+'\')"><div class="leg-copy"><span class="tag">'+'Orbit Cup'+'</span><h2 tabindex="-1" data-focus>'+(gameTime?'Game time! Let’s play!':l.title)+'</h2>'+(gameTime?'<div class="flex"><button id="gameCue">Listen</button>'+tr('ORGAME')+'</div>':'')+'<p>'+esc(VO[clip])+'</p><div class="flex"><button id="showGuide">Watch controls guide</button><button id="legPlay" class="primary">Open match&nbsp; →</button>'+'<button id="legReplay">▶ Hear briefing</button>'+tr(bonus?'ORBONUS':(Number(l.n)===3?'ORFDA-LEG3':'ORLEG'+Number(l.n)))+'<button id="legSkip">Skip game</button></div></div></div><p class="quiet">This game does not change your English score.</p></section>');
 const read=()=>{stopAudio();speak([clip]);};if($('#legReplay'))$('#legReplay').onclick=read;$('#legPlay').onclick=game;$('#legSkip').onclick=endLeg;$('#showGuide').onclick=()=>showGuide(()=>legIntro(n,bonus),game);if(gameTime)$('#gameCue').onclick=()=>{stopAudio();guideCue('GAME-TIME-JACKSON');};if(!document.hidden)read();
}
function showGuide(back,playNext,passed=false){
 mode='tutorial';
 const rows=Object.entries(GUIDE.lines).map(([k,line])=>'<li>'+esc(line)+' '+tr(k)+'</li>').join('');
 screen('<section class="section"><div class="question-card guide-card"><div class="eyebrow">Orbit Cup controls</div><h2 tabindex="-1" data-focus>'+ (passed?'Great work!':'How to play') +'</h2><p>'+ (passed?esc(GUIDE.lines.ORGUIDE1)+' <button id="guideCue">Listen</button> '+tr('ORGUIDE1'):'Watch the key press and what happens on the pitch.') +'</p><div class="flex guide-actions"><button class="primary" id="guideSilent">Watch two-hand controls</button>' +(playNext?'<button type="button" id="guidePlay" class="guide-skip" aria-label="Skip instructions and play soccer" title="Skip instructions and play soccer"><svg width="56" height="28" viewBox="0 0 56 28" aria-hidden="true" focusable="false"><path d="M2 6l11 8L2 22zm11 0 11 8-11 8z" fill="currentColor"/><circle cx="42" cy="14" r="11.3" fill="currentColor"/><g stroke="#173644" stroke-width="1.35" stroke-linecap="round" fill="none"><path d="M42 9V3m4.6 9 5.4-2m-7.2 8 3.6 5m-9.2-5-3.6 5m1.8-11-5.4-2"/><path d="m42 9 4.6 3.3-1.8 5.4h-5.6l-1.8-5.4z" fill="#173644"/></g></svg></button>':'')+'</div><video class="guide-video" id="guideVideo" controls muted playsinline preload="metadata" poster="tutorial/orbit-faspace-controls.jpg" ><source src="tutorial/orbit-faspace-controls.mp4" type="video/mp4"><track label="English" kind="captions" srclang="en" src="tutorial/orbit-faspace-controls.en.vtt"></video><details><summary>Read or translate the instructions</summary><ol class="guide-list">'+rows+'</ol></details><div class="flex"><button id="guideBack">Back</button></div></div></section>');
 $('#guideBack').onclick=()=>{video.pause();back();};if($('#guidePlay'))$('#guidePlay').onclick=()=>{video.pause();playNext();};
 const video=$('#guideVideo');video.muted=true;video.addEventListener('play',stopAudio);
 $('#guideSilent').onclick=()=>{stopAudio();video.muted=true;video.play().catch(()=>announce('Use Play on the video to start.'));};
 if(passed){
   $('#guideCue').onclick=()=>{video.pause();stopAudio();guideCue('GREAT-WORK');};
   if(!document.hidden)guideCue('GREAT-WORK');
 }
}
function game(){
 const l=currentLeg,g=Games.latestBy(playingGame);if(!l||!g)return;
 mode='game';gameFinished=false;
 screen('<section class="game-wrap lmn-assessment-break"><div class="flex lmn-game-return"><strong>'+esc(g.title)+'</strong><div class="translationTools">'+tr('GAME-'+playingGame)+'<button id="legDone" data-focus>Return to assessment&nbsp; →</button></div></div><div id="gameMount"></div></section>');
 const wrapper=root.querySelector('.lmn-assessment-break');
 wrapper.dataset.match=playingGame;
 const note=document.createElement('p');note.id='playGuide';note.className='ink-guide';note.hidden=true;
 note.textContent=Guide.controls[playingGame];
 const toggle=document.createElement('button');toggle.type='button';toggle.textContent='How to play';
 toggle.className='ink-help';toggle.setAttribute('aria-controls',note.id);toggle.setAttribute('aria-expanded','false');
 toggle.onclick=()=>{note.hidden=!note.hidden;toggle.setAttribute('aria-expanded',String(!note.hidden));};
 wrapper.querySelector('.translationTools').prepend(toggle);
 $('#gameMount').before(note);
 frame=document.createElement('iframe');frame.title=g.title+' game break';frame.id='gameFrame';
 frame.allow='autoplay';frame.referrerPolicy='same-origin';
 if(playingGame==='hoops')Games.carryHoops(frame,l.n+1,hoopsCarry);
 const src=Games.latestURL(playingGame,l.n+1,TR.code());
 if(src.pathname.endsWith('/new-arcade/index.html'))src.searchParams.set('v','ink27');
 frame.src=src.href;$('#gameMount').append(frame);
 if(playingGame==='orbit-cup')soundtrack.attach(frame);else soundtrack.setScreen('cover');
 $('#legDone').onclick=endLeg;
 if(voiceOn&&!document.hidden&&playingGame!=='orbit-cup')void play(Guide.cue(playingGame,l.n+1).audio,'voice');
}
window.addEventListener('message',e=>{
 if(mode!=='game'||!currentLeg||gameFinished)return;
 const result=Games.latestEnded(e,frame,playingGame,currentLeg.n+1);if(!result)return;
 gameFinished=true;
 if(playingGame==='hoops')hoopsCarry=result.carry;
 // Game breaks are optional; never report Play progression from an assessment interlude.
 endLeg();
});
function endLeg(){const leg=currentLeg;if(!leg)return;currentLeg=null;frame=null;if(leg.bonus){continueReview();return;}if(Q[next])showPart(Q[next].type);else reviewStart();}
function reviewStart(){retry=retry.filter(id=>!points.has(id));if(!retry.length){results();return;}mode='review';screen('<section class="section"><div class="question-card"><div class="eyebrow">Finish stronger</div><h2 tabindex="-1" data-focus>Review missed questions</h2><p>'+retry.length+' '+(retry.length===1?'question comes':'questions come')+' back here. Correct answers earn partial points. '+tr('REVIEW')+'</p><button id="reviewGo" class="primary">Start review&nbsp; →</button>'+stats(true)+'</div></section>');$('#reviewGo').onclick=()=>{pass=retry.splice(0);continueReview();};speak(['REVIEW']);}
function continueReview(){if(pass.length){const id=pass.shift(),q=Q.find(q=>q.id===id);return showItem(q,true);}if(!retry.length){results();return;}round++;const only=retry.length===1;mode='review-break';screen('<section class="section"><div class="question-card"><div class="eyebrow">Review · Round '+round+'</div><h2 tabindex="-1" data-focus>Ready for another pass?</h2><p>'+retry.length+' '+(only?'question left.':'questions left.')+' Take a short break if you need it. '+tr('BREAK')+'</p><div class="flex"><button id="again" class="primary">Try again&nbsp; →</button>'+(!bonusUsed?'<button id="bonus">Replay First Touch</button>':'')+(round>3?'<button id="stopReview">Finish assessment</button>':'')+'</div>'+stats(true)+'</div></section>');const load=()=>{pass=retry.splice(0);};$('#again').onclick=()=>{load();continueReview();};if($('#bonus'))$('#bonus').onclick=()=>{bonusUsed=true;load();chooseBreak(0,true);};if($('#stopReview'))$('#stopReview').onclick=results;}
function results(showSounds=true){mode='result';if(showSounds){if(location.protocol!=='file:'&&window.parent!==window)window.parent.postMessage({type:'lmn-activity-completed-v1',activity:'assessment'},location.origin);}const n=total(),p=pct(n,Q.length),f=first(),remaining=Q.length-points.size;
const colors=['#c1f4ff','#ffd16f','#f5a7a3','#8ff2bf','#e8e6ff'];
const sparks=[...Array(48)].map((_,i)=>{const origin=[[24,20],[77,22],[54,42],[13,59]][i%4],angle=(i%12)*Math.PI/6+(i%4)*.17,r=77+(i%6)*10;return '<i style="--x:'+origin[0]+'%;--y:'+origin[1]+'%;--dx:'+Math.round(Math.cos(angle)*r)+'px;--dy:'+Math.round(Math.sin(angle)*r)+'px;--d:'+((i%4)*.28)+'s;--c:'+colors[i%5]+'"></i>';}).join('');
screen('<section class="section"><div class="leg-card result" style="background-image:url(\''+img('orbit')+'\')"><div class="spark-layer" aria-hidden="true">'+sparks+'</div><div class="leg-copy"><div class="burst">Assessment complete!</div><h2 tabindex="-1" data-focus>Show What You Know</h2><strong id="finalScore">'+p+'%</strong><p>'+Number(n.toFixed(2))+' / '+Q.length+' points after review<br>First try: '+f+' / '+Q.length+' ('+pct(f,Q.length)+'%)'+(remaining?'<br>'+remaining+' not yet correct':'')+'</p><p>Look at your English score. Check how many you got right on your first try.</p><button id="resultGuide">Watch controls guide</button><button id="restart">Back to title</button></div></div></section>');$('#restart').onclick=()=>location.reload();
 $('#resultGuide').onclick=()=>showGuide(()=>results(false),null,false);
 if(!showSounds)return;
 const token=phase;play('assets/applause.wav','effect').then(()=>{if(token===phase&&preferred==='orbit-cup')speak(['FINISH'],token);});
}
if(introEntry)demo();else cover();
})();

