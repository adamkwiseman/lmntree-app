(() => {
'use strict';
const main=document.querySelector('#app'), select=document.querySelector('#lang'), message=document.querySelector('#translation');
const qp=new URLSearchParams(location.search);
const gamePreviewRequested=qp.get('entry')==='assessment-game-preview';
let gamePreview=false;
function demoAccess(){try{return window.parent!==window&&window.parent.LmnDemoFrame?.enabled(window)===true;}catch{return false;}}
function demoGames(){try{window.parent.LmnDemoFrame?.openGames(window);}catch{}}
const params={unit:Number(qp.get('unit')),lesson:Number(qp.get('lesson'))};
const qUnit=/^[12]$/.test(qp.get('unit')||'')&&/^\d{1,2}$/.test(qp.get('lesson')||'');
const langConfig=window.NorthlineSiteTranslation;
const spokenPilot=window.LmnSpokenPilot;
const Games=window.LmnAssessmentGames,Guide=window.LmnMatchGuide;
// All published assessments share the same nine optional game breaks.
const arcadeEnabled=qUnit&&((params.unit===1&&params.lesson>=1&&params.lesson<=15)||(params.unit===2&&params.lesson>=1&&params.lesson<=12));
const introThemes=window.LmnAssessmentIntroThemes||{};
const introTheme=arcadeEnabled?introThemes[params.unit+':'+params.lesson]:null;
const INTRO_LINE="Now it’s time to show what you know! Pick a game, answer the questions, have fun!";
let preferredGame=null, skipAllGames=false, legacyEntry=false;
const rootGames='/show-what-you-know/games/';
const arcadeIds=['galaxy-guardians','mech-dance-off','starlight','lantern-lane','bubble-tea-boulevard'];
const arcadeNames=['Galaxy Guardians','Mech Dance-Off','The Floor Is Starlight','Lantern Lane','Bubble Tea Boulevard'];
const extraGames=Object.freeze(arcadeIds.map((id,i)=>Object.freeze({id,title:arcadeNames[i],photo:'games/new-arcade/art/'+id+'-cover.webp'})));
const allGameInfo=id=>arcadeEnabled&&extraGames.find(g=>g.id===id)||Games.by(id);
const stageNames={
 'rio-run':['Corcovado & hillside','Residential streets & Centro','Ipanema beachfront'],
 'northline-relay':['Vancouver','Banff','Arctic'],
 'hoops':['Period One','Period Two','Free throws'],
 'orbit-cup':['First Touch','Crossfire','Final Orbit'],
 'starlight':['Crystal Cavern','Amethyst Sky Isles','Frozen Aurora']
};
const stageCues={
 'rio-run':['Forest roads and colourful hillside streets','Quicker turns through the neighbourhoods and city centre','Fastest run along Ipanema beach'],
 'northline-relay':['Pacific coast','Mountain roads','Northern landscapes'],
 'hoops':['Start the match','Continue the match','Free-throw finale'],
 'orbit-cup':['One defender','Two defenders who pass','Two faster defenders and a quicker keeper'],
 'starlight':['Glowing vines and crystals','Floating sky islands','The aurora summit']
};
const phases=id=>stageNames[id]||['Episode One','Episode Two','Episode Three'];
function gameChoices(onChoose,round,preselect=false){
 if(!arcadeEnabled)return Games.select(onChoose);
 const grid=h('div',{class:'lmn-game-options lmn-u2l8-arcade ink-covers',role:'group','aria-label':'Choose a game'});
 // Nine original/selected covers. Assessment progress is owned by the host, not the game.
 for(const g of [...Games.list,...extraGames]){
  const subtitle=round?phases(g.id)[round-1]:'Three episodes';
  const photo=h('img',{src:'/show-what-you-know/'+g.photo,alt:'',decoding:'async'});
  const label=h('span',{class:'lmn-arcade-label'},g.title);
  const b=button([photo,label],()=>onChoose(g.id),'lmn-game-card'+(preselect&&g.id===preferredGame?' lmn-chosen':''),{'data-game-choice':g.id,'aria-label':g.title+' · '+subtitle,title:g.title+' · '+subtitle,...(preselect?{'aria-pressed':String(g.id===preferredGame)}:{})});
  grid.append(b);
 }
 return grid;
}
function customEpisode(id){return arcadeEnabled&&(['rio-run','northline-relay',...arcadeIds].includes(id));}
function episodeURL(id,s){
 const path=id==='rio-run'?'rio-run-episodes/index.html':id==='northline-relay'?'northline-episodes/index.html':id==='starlight'?'starlight-episodes/index.html':'new-arcade/index.html';
 const src=new URL(rootGames+path,location.origin);
 if(arcadeIds.includes(id)&&id!=='starlight')src.searchParams.set('game',id);
 src.searchParams.set('v','ink27');src.searchParams.set('episode',s);src.searchParams.set('embed','assessment');
 if(typeof select.value==='string'&&/^[a-zA-Z0-9_-]{1,20}$/.test(select.value))src.searchParams.set('lmnLang',select.value);
 return src;
}
let playingGame=null,hoopsCarry=null,gameFinished=false;
const sections=['Listen and choose','Look and choose','English in context'];
const directions=['Listen to the English. Choose the picture that matches.','Look at each picture. Choose the English that matches.','Listen or read. Choose the best answer for each situation.'];
const repeatedDirections=new Set([
 'Look at the picture. Choose the line that matches.',
 'Look at the picture. Choose the best answer.',
 'Which words match the picture?',
 'Choose the word for the picture.',
 'Choose the words for the picture.'
]);
const audio=new Audio();let audioTurn=0, pendingDirections=null;let finalBreak=false, activeMatch=null, currentAbort=null, frame=null, card=null, bank=null, queue=[], section=1, attempts=new Map(), points=new Map(), seen=new Set(), misses=[], running=false, mode='wait', first=false, continuation=null, feedback=false;
function h(tag,attrs={},...kids){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='onClick')n.addEventListener('click',v);else if(k==='class')n.className=v;else if(k==='text')n.textContent=v;else if(v!==null&&v!==undefined)n.setAttribute(k,String(v));}for(const child of kids.flat())if(child!=null)n.append(child instanceof Node?child:document.createTextNode(String(child)));return n;}
function button(label,fn, cls='',extra={}){return h('button',{type:'button',class:cls,onClick:fn,...extra},label);}
function say(url,unavailable){if(!url)return;stopAudio();const turn=audioTurn;audio.src=url;audio.play().catch(e=>{if(turn===audioTurn&&e?.name!=='AbortError')unavailable?.();});}
function readQuestion(q,link){
 const retry=()=>{link.title='Audio did not play. Try pressing Listen again.';};
 const url=asset('audio',q.audio)||recordedPrompt(q.prompt);
 if(url){say(url,retry);return;}
 retry();
}
const englishPrompts=new Map([
 [ "Which words match the picture?","prompt-001.mp3"],
 [ "The attendant is speaking to Yasmin. Which line fits?","prompt-002.mp3"],
 [ "Ahmed is talking about his own seat. Which words does he use?","prompt-003.mp3"],
 [ "What happens first?","prompt-004.mp3"],
 [ "What happens before the plane goes up?","prompt-005.mp3"],
 [ "Ahmed wants two cups of water. What does he ask?","prompt-006.mp3"],
 [ "Look at the clock and the attendant’s hand. What does she tell Yasmin?","prompt-007.mp3"],
 [ "Mom is at the counter. What does the officer ask her for?","prompt-008.mp3"],
 [ "Look at the picture. Choose the line that matches.","prompt-009.mp3"],
 [ "Choose the word for the picture.","prompt-010.mp3"],
 [ "Choose the words for the picture.","prompt-011.mp3"],
 [ "Where is Ahmed’s backpack?","prompt-012.mp3"],
 [ "What is Ahmed taking out?","prompt-013.mp3"],
 [ "Does Khaleed have a water bottle?","prompt-014.mp3"],
 [ "Ahmed wants permission to take his water bottle. What can he ask?","prompt-015.mp3"],
 [ "What does Amara like?","prompt-016.mp3"],
 [ "What can Ahmed ask before he sits?","prompt-017.mp3"],
 [ "What can Kyle ask to learn where Ahmed is from?","prompt-018.mp3"],
 [ "What can Ahmed say to ask for help with English?","prompt-019.mp3"],
 [ "Choose the word for the chart.","prompt-020.mp3"],
 [ "Choose the word for the place.","prompt-021.mp3"],
 [ "What are they learning?","prompt-022.mp3"],
 [ "Which part of the school day is this?","prompt-023.mp3"],
 [ "What is Kyle doing?","prompt-024.mp3"],
 [ "What are Ahmed and Kyle doing?","prompt-025.mp3"],
 [ "Which place does the picture show?","prompt-026.mp3"],
 [ "Ms. Jackson asks, “Do you understand?” Ahmed does. What can he say?","prompt-027.mp3"],
 [ "Ms. Jackson calls Ahmed’s name. What can he say?","prompt-028.mp3"],
 [ "Where does Ms. Jackson want the paper to go?","prompt-029.mp3"],
 [ "Are Ahmed and Kyle together?","prompt-030.mp3"],
 [ "What does the repeat arrow mean?","prompt-031.mp3"],
 [ "What two places will they show Ahmed?","prompt-032.mp3"],
 [ "Why are they going to the office?","prompt-033.mp3"],
 [ "What can Ahmed ask?","prompt-034.mp3"],
 [ "Ahmed wants to hear it one more time. What can he say?","prompt-035.mp3"],
 [ "Look at the picture. Choose the best answer.","prompt-036.mp3"],
 [ "Amara gives Ms. Lopez the paper. What does Amara say?","prompt-037.mp3"],
 [ "Ahmed looks worried. What can Kyle say?","prompt-038.mp3"],
 [ "The bell rings. What do you do?","prompt-039.mp3"],
 [ "Ahmed wants to join the game. What can he ask?","prompt-040.mp3"],
 [ "Kyle and Amara invite Ahmed. What can they say?","prompt-041.mp3"],
]);
function recordedPrompt(text){const file=englishPrompts.get(text);return file? './assets/voices/en/miss-jackson/prompts/'+file : null;}
const englishDirections=new Map([
 ['Listen to the English. Choose the picture that matches.','listen-and-choose'],
 ['Look at each picture. Choose the English that matches.','look-and-choose'],
 ['Listen or read. Choose the best answer for each situation.','english-in-context'],
 ['Try the missed questions. Listen to the English. Choose the picture that matches.','retry-missed'],
 ['Try the questions you missed.','review-missed']
]);
let boardRecordingTimer=null;
function stopBoardRecording(){
 if(boardRecordingTimer===null)return;
 clearTimeout(boardRecordingTimer);boardRecordingTimer=null;audio.onended=audio.onerror=null;
}
function speakRecordedDirection(name,done,maxWait){
 stopAudio();
 const turn=audioTurn;
 const end=ok=>{if(turn!==audioTurn||boardRecordingTimer===null)return;stopBoardRecording();if(!ok)audio.pause();done?.(ok);};
 audio.onended=()=>end(true);audio.onerror=()=>end(false);
 boardRecordingTimer=setTimeout(()=>end(false),Math.max(1000,maxWait||12000));
 audio.src='./assets/voices/en/miss-jackson/'+name+'.mp3';
 audio.play().catch(()=>end(false));
}
function speakText(text,done,maxWait){
 const clip=englishDirections.get(text);if(clip){speakRecordedDirection(clip,done,maxWait);return;}
 stopAudio();done?.(false);
}
function stopAudio(){stopBoardRecording();audioTurn++;audio.pause();audio.removeAttribute('src');audio.load();if(currentAbort){currentAbort.abort();currentAbort=null;}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAudio();message.hidden=true;}});
window.addEventListener('pagehide',stopAudio);
function set(page,focus=true){stopAudio();message.hidden=true;main.replaceChildren(page);if(focus)main.querySelector('h1,h2')?.focus({preventScroll:true});scrollTo(0,0);}
function heading(n,txt){return h(n,{tabindex:-1},txt);}
if(langConfig?.langs&&langConfig?.endpoint){
 for(const {code,label} of spokenPilot?.extend(langConfig.langs)||langConfig.langs)select.append(new Option(label,code));
 const normalize=v=>String(v||'').trim().toLowerCase().replaceAll('_','-');
 const code=v=>{
  const pref=normalize(v),resolved=langConfig.aliases?.[pref]||pref;
  const options=Array.from(select.options);
  return options.find(o=>normalize(o.value)===resolved)?.value||options.find(o=>normalize(o.value)===resolved.split('-')[0])?.value||'';
 };
 let session='',stored='';
 try{session=sessionStorage.getItem('lmn.study-language.v1.code');stored=localStorage.getItem('lmnLang');}catch{}
 select.value=code(qp.get('lmnLang'))||code(session)||code(stored);
 select.addEventListener('change',()=>{
  try{localStorage.setItem('lmnLang',select.value);sessionStorage.setItem('lmn.study-language.v1.code',select.value);}catch{}
  stopAudio();message.hidden=true;
  main.querySelectorAll("[data-translation-play]").forEach(b=>b.hidden=false);
 });
 document.querySelector('#langLabel').hidden=false;
}
function soundButton(text,src){
 const b=button([],()=>{message.hidden=true;b.classList.remove('pending-audio');say(src,()=>b.classList.add('pending-audio'));},'ink-audio',{'aria-label':'Listen: '+text,title:text});
 b.innerHTML=Guide.icon;return b;
}
const closeTranslation=button('×',()=>{stopAudio();message.hidden=true;},'',{'aria-label':'Close translation'});
const caption=h('span',{dir:'auto'});
message.append(caption,closeTranslation);
function translation(text,recorded=''){
 if(!langConfig?.endpoint)return null;
 const playButton=button('',async()=>{
  const lang=select.value;if(!lang){message.hidden=false;caption.textContent='Choose your translation language.';select.focus();return;}
  if(lang.toLowerCase()==='en'&&(recorded||text===INTRO_LINE)){
   message.hidden=true;say(recorded||introTheme?.audio);return;
  }
  stopAudio();const controller=new AbortController();currentAbort=controller;const t=setTimeout(()=>controller.abort(),lang==='ti'?32000:spokenPilot?.use(lang)?20000:14000);
  caption.textContent='Loading translation…';message.hidden=false;
  try{
   if(spokenPilot?.use(lang)){
     let result=lang==='ti'?await spokenPilot.tigrinyaCard?.(text):null;
     if(currentAbort!==controller)return;
     if(!result?.path)result=await spokenPilot.resolve(text,lang);
     if(currentAbort!==controller)return;if(controller.signal.aborted)throw Error('Translation timed out');
     message.lang=spokenPilot.locale(lang);
     message.dir='auto';
     caption.textContent=result.text?[result.text,result.notice].filter(Boolean).join(' · '):result.notice||'Translation unavailable. Tap the globe again.';
     if(result.path){currentAbort=null;say(result.path,()=>{caption.textContent=(result.text||'')+' · Audio could not play.';});}
     return;
   }
   async function call(action,value){
    const r=await fetch(langConfig.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,text:value,lang}),credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});if(!r.ok)throw Error();return r.json();
   }
   if(lang.toLowerCase()==='en'){const clip=englishDirections.get(text);const prompt=recordedPrompt(text);if(clip){currentAbort=null;speakRecordedDirection(clip);message.hidden=true;return;}if(prompt){currentAbort=null;say(prompt);message.hidden=true;return;}caption.textContent=text+' · Recorded audio unavailable.';return;}
   const translated=(await call('translate',text)).translation;
   if(typeof translated!=='string'||!translated.trim())throw Error();
   if(currentAbort!==controller)return;
   const d=document.createElement('textarea');
   const display=translated.replace(/&(?:#\d{1,8}|#x[0-9a-f]{1,8}|[a-z][a-z0-9]{1,31});/gi,e=>{d.innerHTML=e;return d.value;});
   caption.textContent=display;message.lang=lang;
   const voice=(await call('speak',display)).audio;
   if(currentAbort===controller&&typeof voice==='string'&&voice.length<3000000&&/^[A-Za-z0-9+/=]+$/.test(voice)){currentAbort=null;say('data:audio/mpeg;base64,'+voice,()=>{caption.textContent=display+' · Audio could not play.';});}else if(currentAbort===controller){caption.textContent=display+' · Audio unavailable.';}
  }catch(e){if(currentAbort===controller)caption.textContent=caption.textContent==='Loading translation…'?'Translation unavailable. Continue in English.':(caption.textContent||'')+' · Audio unavailable.';}finally{clearTimeout(t);if(currentAbort===controller)currentAbort=null;}
 },'secondary',{'aria-label':'Translate into your selected language','data-translation-play':'',style:'width:44px;min-width:44px;min-height:44px;padding:0'});
 playButton.innerHTML=Guide.globe;
 playButton.title='Translate: '+text;
 playButton.setAttribute('aria-label','Translate: '+text);
 playButton.hidden=false;
 return playButton;
}
function asset(kind,id){return id==null?null:bank.assets[String(id)]?.[kind];}
function pickList(q){let out=q.choices.map((x,i)=>({...x,correct:i===q.answer,i}));for(let j=out.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[out[j],out[k]]=[out[k],out[j]];}return out;}
function art(id,alt){const src=asset('image',id);return src?h('img',{src,alt,draggable:false}):null;}
function resetAll(){stopAudio();preferredGame=null;skipAllGames=false;hoopsCarry=null;pendingDirections=null;queue=[];section=1;attempts=new Map();points=new Map();seen=new Set();misses=[];running=false;first=false;finalBreak=false;mode='cover';cover();}
function meter(){const fill=h('b');fill.style.width=100*seen.size/bank.items.length+'%';return h('div',{class:'progress','aria-hidden':'true'},fill);}
function startQuestions(){if(legacyEntry){const to=new URL('../unit-2/lesson-1/orbit-cup/',location.href);to.searchParams.set('v','ink27');to.searchParams.set('entry','assessment-intro');to.searchParams.set('game',preferredGame||'none');if(select.value)to.searchParams.set('lmnLang',select.value);location.assign(to.href);return;}running=true;startSection(1);}
function introCover(){
 mode='cover';
 const demo=demoAccess(), chosen=h('span',{class:'lmn-pick-status',role:'status','aria-live':'polite'},preferredGame?allGameInfo(preferredGame).title+' selected':'Pick your game');
 const begin=button([h('span',{'aria-hidden':'true',class:'lmn-start-arrow'},'▶︎'),h('span',{},'Start')],startQuestions,'primary lmn-intro-start',{'aria-label':'Start assessment',disabled:preferredGame?null:''});
 const selectGame=id=>{
  if(!allGameInfo(id)||mode!=='cover')return;
  grid.closest('section').dataset.match=id;
  preferredGame=id;begin.disabled=false;chosen.textContent=allGameInfo(id).title+' selected';
  for(const tile of grid.querySelectorAll('[data-game-choice]')){const yes=tile.dataset.gameChoice===id;tile.classList.toggle('lmn-chosen',yes);tile.setAttribute('aria-pressed',String(yes));}
 };
 const grid=gameChoices(selectGame,undefined,true);
 const translated=translation(INTRO_LINE);
 const replay=()=>{message.hidden=true;listen?.classList.remove('pending-audio');say(introTheme.audio,()=>listen?.classList.add('pending-audio'));};
 const listen=introTheme.audio?button([],replay,'lmn-intro-sound',{'aria-label':'Hear the instructions again'}):null;
 if(listen)listen.innerHTML='<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9H3zM16 9a4 4 0 010 6M19 5a9 9 0 010 14"/></svg>';
 const hero=h('div',{class:'lmn-hero-panel'},h('img',{class:'lmn-hero-art',src:introTheme.art,alt:'',draggable:false}),h('div',{class:'lmn-hero-shade','aria-hidden':'true'}),
  h('div',{class:'lmn-hero-copy'},h('div',{class:'lmn-hero-kicker'},introTheme.kicker),h('h1',{tabindex:-1},h('span',{},'SHOW WHAT'),h('span',{},'YOU KNOW!')),
   h('p',{class:'lmn-hero-directions'},'Pick a game. Answer the questions. Have fun!'),h('div',{class:'lmn-hero-tools'},begin,listen,translated,chosen)));
 const toolbar=h('div',{class:'lmn-intro-actions'},button('No game',()=>{preferredGame=null;skipAllGames=true;startQuestions()},'lmn-intro-skip',{'aria-label':'Start without choosing a game'}),demo?button('Preview games',demoGames,'lmn-intro-preview'):null);
 set(h('section',{class:'cover lmn-assessment-intro'},hero,h('div',{class:'lmn-game-pick-heading'},heading('h2','Pick a game')),grid,toolbar));
 // Reuse only an approved recorded English cue, never speech synthesis.
 if(introTheme.audio&&!document.hidden)replay();
}
function cover(){
 mode='cover';
 const playEntry=qp.get('entry')==='play',demo=demoAccess();
 if(introTheme&&!playEntry){introCover();return;}
 set(h('section',{class:'cover'},...(playEntry?[
  heading('h2','Choose a game break'),
  h('p',{},demo?'Demo mode: games are open.':'Finish Section 1 of Show What You Know with at least 80% to unlock the game choices.')
 ]:[]),h('div',{class:'eyebrow'},'TEST EDITION · UNIT '+bank.unit+' / LESSON '+bank.lesson),heading('h1',bank.title),h('p',{},bank.items.length+' questions. Three short sections.'),h('p',{},demo?'Demo mode: no score is needed for game breaks.':'Score 80% in Section 1 to unlock a game break. Games don’t change your English score.'),h('p',{class:'sub'},'Questions play automatically. Tap Listen to hear a question again. No microphone or account is needed.'),h('div',{class:'actions'},button('Start assessment',()=>{running=true;startSection(1);},'primary'),...(demo?[button('Preview assessment games',demoGames)]:[translation('Answer the English questions. When you pass the first section, you can choose a short game.')]))));
}
function startSection(s){section=s;pendingDirections=directions[s-1];queue=bank.items.filter(x=>x.section===s).slice();first=true;next();}
function next(){
 if(queue.length){showQuestion(queue.shift());return;}
 const sectionItems=bank.items.filter(q=>q.section===section),got=sectionItems.filter(q=>points.has(q.id)).length;
 if(mode==='review-question'||mode==='review'){showResults();return;}
 if(section===1&&!demoAccess()&&got*100<sectionItems.length*80){mode='gate';const remain=sectionItems.filter(q=>!points.has(q.id));
  set(h('section',{class:'card'},h('div',{class:'eyebrow'},'SECTION 1 · TRY AGAIN'),heading('h2','One more try'),h('p',{},got+' / '+sectionItems.length+' correct. Reach 80% to unlock the games.'),button('Retry missed questions',()=>{pendingDirections='Try the missed questions. '+directions[0];queue=remain.slice();first=false;next();},'primary'),translation('Try the missed questions. '+directions[0])));return;}
 if(section<3){const after=section+1;breakScreen(section,()=>startSection(after));return;}
 if(!finalBreak){finalBreak=true;breakScreen(3,finish);return;}
 finish();
}
function finish(){
 const remain=bank.items.filter(q=>!points.has(q.id));if(remain.length){mode='review';set(h('section',{class:'card'},heading('h2','Review missed questions'),h('p',{},'Correct answers on a retry still earn partial credit.'),h('div',{class:'actions'},button('Start review',()=>{pendingDirections='Try the questions you missed.';queue=remain.slice();first=false;mode='review';next();},'primary'),button('See score now',showResults),translation('Try the questions you missed.'))));return;}
 showResults();
}
function showQuestion(q){
 mode=mode==='review'||mode==='review-question'?'review-question':'question';feedback=false;card=q;seen.add(q.id);
 const target=h('div',{class:'feedback',role:'status'}), players=h('div',{class:'model'}), choices=h('div',{class:'choices'}), image=art(q.image,q.imageAlt||'Lesson illustration');
 const listen=button('▶ Listen',()=>readQuestion(q,listen),'primary',{'aria-label':'Listen to the question'});
 players.append(listen);
 // Never translate the target English for a listening discrimination item.
 const sectionLine=directions[q.section-1],listening=q.section===1&&q.audio!=null;
 if(!listening){
  const tool=translation(q.translatePrompt||q.prompt);
  if(tool)players.append(tool);
 }
 const direction=translation(sectionLine);
 const sectionSound=button([],()=>speakText(sectionLine,ok=>sectionSound.classList.toggle('pending-audio',!ok)), 'ink-audio',{'aria-label':'Replay section directions',title:sectionLine});
 sectionSound.innerHTML=Guide.icon;
 const sectionTools=h('div',{class:'ink-instruction'},sectionSound,h('span',{},sectionLine),direction);
 if(direction)direction.setAttribute('aria-label','Translate section directions');
 const shuffled=pickList(q),pictureOnly=shuffled.every(x=>asset('image',x.image));if(pictureOnly)choices.classList.add('pic');
 const controls=[];
 for(const [n,option] of shuffled.entries()){
  const wrap=h('div',{class:'opt'+(!pictureOnly&&asset('audio',option.audio)?' with-audio':'')});
  const b=button(pictureOnly?'' : option.text,()=>resolve(option,wrap,q,controls,target),'pick',{'aria-label':pictureOnly?'Option '+(n+1)+': '+option.text:option.text});
  if(pictureOnly){b.append(art(option.image,''),h('span',{class:'badge','aria-hidden':true},n+1));}
  controls.push({button:b,wrap,option});wrap.append(b);
  if(!pictureOnly&&asset('audio',option.audio))wrap.append(button('▶',()=>say(asset('audio',option.audio),()=>{if(!feedback)target.textContent='Option audio unavailable. Try the speaker button again.';}),'speaker',{'aria-label':'Listen to option '+(n+1)}));
  choices.append(wrap);
 }
 set(h('section',{class:'card ink-question','data-section':q.section},h('div',{class:'hud'},h('span',{class:'eyebrow'},mode==='review-question'?'REVIEW':'SECTION '+section+' · '+sections[section-1]),h('strong',{},seen.size+' / '+bank.items.length+' seen')),meter(),sectionTools,h('div',{class:'stem'+(image?' has-image':'')},image,h('div',{},heading('h2',q.prompt),players)),choices,target));
 const shouldRead=Boolean(asset('audio',q.audio))||!repeatedDirections.has(q.prompt);
 const playItem=()=>{if(shouldRead&&!feedback&&card===q&&listen.isConnected)readQuestion(q,listen);};
 const intro=pendingDirections;pendingDirections=null;
 if(intro)speakText(intro,ok=>{sectionSound.classList.toggle('pending-audio',!ok);playItem();},12000);else playItem();
}
function resolve(option,wrap,q,controls,target){
 if(feedback||card!==q)return;feedback=true;stopAudio();
 const tries=(attempts.get(q.id)||0)+1;attempts.set(q.id,tries);
 for(const x of controls){x.button.disabled=true;if(x.option.correct)x.wrap.classList.add('right');}
 if(option.correct){points.set(q.id,tries===1?1:tries===2?.5:.33);target.textContent='✓ Correct.';}
 else{wrap.classList.add('wrong');target.textContent='Not quite. The correct answer is highlighted.';}if(q.feedback)target.append(' '+q.feedback);
 const correct=q.choices[q.answer];const model=asset('audio',q.feedbackAudio)||asset('audio',correct.audio);const nextBtn=button('Continue →',next,'primary');
 const answerBtn=model?button('▶ Hear the answer',()=>say(model),'secondary'):null;
 // Keep the short success sound intact even if the learner immediately presses Continue.
 if(answerBtn)target.append(' ',answerBtn);
 target.append(' ',nextBtn);
 nextBtn.disabled=true;if(answerBtn)answerBtn.disabled=true;
 let timer;const ready=()=>{clearTimeout(timer);if(card!==q||!nextBtn.isConnected)return;nextBtn.disabled=false;if(answerBtn)answerBtn.disabled=false;nextBtn.focus({preventScroll:true});};
 timer=setTimeout(ready,option.correct?500:320);
 say(option.correct?'../assessment-correct.wav':'../assessment-try-again.wav',ready);
}
function breakScreen(s,after,chooseAll=false){
 if(skipAllGames){after();return;}
 mode='break';continuation=after;
 if(introTheme&&preferredGame&&!chooseAll&&allGameInfo(preferredGame)){
  const g=allGameInfo(preferredGame),stage=phases(preferredGame)[s-1];
  const cue=Guide.cue(preferredGame,s);
  const voice=soundButton(cue.text,cue.audio);
  const line=h('div',{class:'ink-brief'},voice,h('span',{},cue.text),translation(cue.text,cue.audio));
  const chosen=h('div',{class:'lmn-break-chosen'},h('img',{src:'/show-what-you-know/'+g.photo,alt:''}),h('div',{class:'lmn-break-copy'},h('span',{class:'lmn-break-kicker'},'Episode '+s+' / 3'),heading('h2',g.title),h('p',{},stage),line,button(['▶ ', 'Play'],()=>openGame(s,preferredGame),'primary lmn-hero-play',{'aria-label':'Play '+g.title}))); 
  set(h('section',{class:'cover lmn-assessment-intro lmn-preferred-break','data-cork-phase':'break','data-match':preferredGame},h('div',{class:'eyebrow'},'ENGLISH SECTION '+s+' COMPLETE'),heading('h1',s===3?'One last game!':'Time for your game!'),chosen,h('div',{class:'lmn-intro-actions'},button('Choose another game',()=>breakScreen(s,after,true),'secondary'),button('Continue assessment →',after,'primary'),translation(s===3?'Play your game or continue to your results.':'Play your game or continue to the next section.'))));
  if(!document.hidden)voice.click();
  return;
 }
 const title=s===1?'Great work!':s===2?'Time for a game!':'One last game?';
 const cue=s===3?'Choose a game or continue to your results.':'Choose a game or continue to the next section.';
 set(h('section',{class:'cover','data-cork-phase':'break'},h('div',{class:'eyebrow'},'ENGLISH SECTION '+s+' COMPLETE'),heading('h2',title),h('p',{},cue),gameChoices(id=>{if(introTheme)preferredGame=id;openGame(s,id)},s),h('div',{class:'actions'},button('Continue assessment →',after,'primary'),translation(title+' '+cue))));
}
function playShell(){
 try{return window.parent!==window&&window.parent.LmnShortcutFrame?.context(window)?window.parent.LmnShortcutFrame:null;}catch{return null;}
}
function lessonReturn(){
 const shell=playShell();if(shell){shell.go(window,'lesson');return;}
 location.assign(window.LmnTiles.target('lesson',{...params,lang:select.value,preview:qp.get('preview')==='1'}));
}
function playChoices(){
 mode='break';continuation=playChoices;
 document.title='Assessment game preview · LMN Tree';
 const headingLabel=document.querySelector('body > header > strong');if(headingLabel)headingLabel.textContent='SHOW WHAT YOU KNOW';
 set(h('section',{class:'cover','data-cork-phase':'break'},h('div',{class:'eyebrow'},'ASSESSMENT GAME PREVIEW · LEVEL '+params.unit+' / PART '+params.lesson),
  heading('h1','Choose a game'),h('p',{},'Demo mode: preview any assessment game. No score or progress is saved.'),
  gameChoices(openPreview),h('div',{class:'actions'},button('Back to lesson',lessonReturn),translation('Choose a game.'))));
}
const orbitMatches=['First Touch','Crossfire','Final Orbit'];
function openPreview(id){
 if(!gamePreview||mode!=='break'||!allGameInfo(id))return;
 if(id!=='orbit-cup'&&!arcadeEnabled){openGame(1,id);return;}
 const names=phases(id),cues=stageCues[id]||['Start the challenge','Keep playing','Final challenge'];
 const choices=names.map((name,i)=>button([
  h('strong',{},(i+1)+' · '+name),h('span',{style:'font-size:.86em'},cues[i])
 ],()=>{if(id==='hoops')hoopsCarry=null;openGame(i+1,id)},i===0?'primary':'secondary',{style:'display:grid;gap:.15rem;text-align:left'}));
 set(h('section',{class:'cover'+(arcadeEnabled?' lmn-u2l8-preview':''),'data-cork-phase':'break','data-match':id},
  h('div',{class:'eyebrow'},id==='orbit-cup'?'GAME PREVIEW · 65 SECONDS EACH':'GAME PREVIEW · THREE EPISODES'),heading('h1',allGameInfo(id).title),
  h('img',{class:'ink-preview-art',alt:'',src:'/show-what-you-know/'+allGameInfo(id).photo}),
  heading('h2',id==='orbit-cup'?'Choose a match':'Choose an episode'),
  h('div',{class:'ink-brief'},h('span',{},Guide.controls[id]),translation(Guide.controls[id])),
  h('div',{style:'display:grid;gap:.55rem'},choices,button('Choose another game',playChoices))));
}
function playDone(){
 const lastGame=playingGame,orbit=lastGame==='orbit-cup',finished=activeMatch;
 if(frame?.isConnected)frame.remove();
 frame=null;playingGame=null;continuation=null;mode='play-result';
 if(orbit||arcadeEnabled){
  const names=phases(lastGame),next=finished===3?1:finished+1;
  const play=n=>{if(mode!=='play-result'||!gamePreview)return;mode='break';continuation=playChoices;if(lastGame==='hoops'&&n!==finished+1)hoopsCarry=null;openGame(n,lastGame);};
  const label=orbit?'match':'episode';
  set(h('section',{class:'card'},h('div',{class:'eyebrow'},allGameInfo(lastGame).title.toUpperCase()+' · '+label.toUpperCase()+' '+finished+' / 3'),
   heading('h1',names[finished-1]+' complete!'),h('div',{class:'actions'},
   button((finished===3?'Start again · ':'Next '+label+' · ')+names[next-1],()=>play(next),'primary'),
   button('Replay '+label,()=>play(finished)),button('Choose another game',playChoices),button('Back to lesson',lessonReturn))));
  return;
 }
 set(h('section',{class:'card'},heading('h1','Game complete!'),h('p',{},'Return to the lesson or preview another assessment game.'),
  h('div',{class:'actions'},button('Back to lesson',lessonReturn,'primary'),button('Play another game',playChoices))));
}
function openGame(s,id){
 const info=allGameInfo(id);if(!info||mode!=='break'||![1,2,3].includes(s))return;
 mode='game';activeMatch=s;playingGame=id;gameFinished=false;
 const custom=customEpisode(id);
 const src=custom?episodeURL(id,s):Games.url(id,s,select.value);
 if(id==='orbit-cup'){
  src.searchParams.set('v','cup-matches1');
  if(gamePreview)src.searchParams.set('from','game-preview');
 }
 const back=button(gamePreview?'Choose another game':'Return to assessment →',resume,'primary');
 const controls=Guide.controls;
 const how=h('p',{class:'ink-guide',id:'play-guide',hidden:''},controls[id]);
 const toggle=button('How to play',()=>{
  how.hidden=!how.hidden;toggle.setAttribute('aria-expanded',String(!how.hidden));
 },'ink-help',{'aria-controls':'play-guide','aria-expanded':'false'});
 const gameHelp=translation(controls[id]||'Use the controls shown in the game. When you finish, return to the English questions.');if(gameHelp)gameHelp.setAttribute('aria-label','Translate game directions');
 const page=h('section',{'data-match':id,class:'game lmn-assessment-break'+(arcadeEnabled?' lmn-u2l8-game':'')},h('div',{class:'hud lmn-game-return'},heading('h2',arcadeEnabled?info.title+' · Episode '+s+' / 3':info.title),toggle,gameHelp,back),how);set(page);
 if((gamePreview||!preferredGame)&&!document.hidden)say(Guide.cue(id,s).audio);
 frame=h('iframe',{title:info.title+' game break',allow:'autoplay',referrerpolicy:'same-origin'});
 if(id==='hoops')Games.carryHoops(frame,s,hoopsCarry);
 frame.src=src.href;page.append(frame);
}
function resume(){if(mode!=='game')return;frame?.remove();frame=null;playingGame=null;const go=continuation;continuation=null;go?.();}
window.addEventListener('message',e=>{
 if(mode!=='game'||gameFinished)return;
 const custom=customEpisode(playingGame);
 let result;
 if(custom){
  if(!frame?.isConnected||e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.episode!==activeMatch)return;
  if(playingGame==='rio-run')result=e.data.type==='lmn-rio-episode-done'?{}:null;
  else result=e.data.type==='lmn-interlude-done'&&e.data.game===playingGame?{}:null;
 }else result=Games.ended(e,frame,playingGame,activeMatch);
 if(!result)return;
 gameFinished=true;
 if(playingGame==='hoops')hoopsCarry=result.carry;
 if(gamePreview){playDone();return;}
 // Classic Rio displays results until manual return; newer interludes complete independently.
 if(custom||playingGame!=='rio-run')resume();
});
function showResults(){
 mode='results';running=false;
 if(bank?.items?.length&&seen.size===bank.items.length){if(location.protocol!=='file:'&&window.parent!==window)window.parent.postMessage({type:'lmn-activity-completed-v1',activity:'assessment'},location.origin);}
 const all=bank.items.length,weighted=Math.round(100*[...points.values()].reduce((a,b)=>a+b,0)/all),one=[...points.values()].filter(x=>x===1).length;
 set(h('section',{class:'result'},h('div',{class:'eyebrow'},'SHOW WHAT YOU KNOW · RESULTS'),heading('h2','Assessment finished'),h('p',{class:'score'},weighted+'%'),h('p',{},one+' / '+all+' correct on the first try.'),h('p',{class:'sub'},'Your English score includes partial credit for correct answers on retries. Game results don’t count. This test version does not save student scores.'),h('div',{class:'actions'},button('Try again',resetAll,'primary'),h('a',{href:'./'},'Choose another lesson'))));
}
async function start(){
 const r=await fetch('catalog.json',{cache:'no-cache'});if(!r.ok)throw Error();
 const catalog=await r.json();if(!qUnit){const list=h('div',{class:'index-links'});
 for(const l of catalog){const href=new URL('?unit='+l.unit+'&lesson='+l.lesson,location.href);if(select.value)href.searchParams.set('lmnLang',select.value);list.append(h('a',{href:href.href},'Unit '+l.unit+' · Lesson '+l.lesson+' · '+l.title));}
 return set(h('section',{class:'card'},h('div',{class:'eyebrow'},'TEST EDITION'),heading('h1','Show What You Know'),h('p',{},'Choose a lesson assessment.'),list));}
 const item=catalog.find(l=>l.unit===params.unit&&l.lesson===params.lesson);
 if(!item)throw Error();if(gamePreviewRequested&&demoAccess()){gamePreview=true;playChoices();const game=qp.get('demoGame');if(allGameInfo(game))openPreview(game);return;}if(item.legacy){legacyEntry=true;introCover();return;}
 const data=await fetch(item.path);if(!data.ok)throw Error();bank=await data.json();document.title=bank.title+' · Show What You Know';cover();
}
start().catch(()=>set(h('section',{class:'card'},heading('h2','Assessment not available'),h('p',{},'Return to the lesson list and choose an assessment.'),h('a',{href:'./'},'Choose a lesson'))));
})();


