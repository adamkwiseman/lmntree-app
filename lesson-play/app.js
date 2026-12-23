/* Shared lesson-configured Play & Learn arcade. No grading or assessment writes. */
const app=document.querySelector('#app'),notice=document.querySelector('#notice'),q=new URLSearchParams(location.search),unit=Number(q.get('unit')),lesson=Number(q.get('lesson'));
const gameNames={pairs:'Concentration',vanish:'The Disappearing Act',sleuth:'Undercover Classmate',manga:'Manga Madness',beat:'Beat the Bell',escape:'The Great LMN Escape',radio:'Walkie-Talkie Rescue',cafe:'The LMN Café',impostor:'Spot the Impostor',express:'Grab It'};
const ids=Object.keys(gameNames),colors=['#58ead1','#ffd546','#6bcbff','#ff9775','#fd99c9','#c7aaff'];
const directions={picker:{text:'Play and learn! Choose a game.',audio:'/unit2-play/u2l8/picker-intro.mp3'},pairs:{text:'Which pictures match the words?',audio:'audio/pairs.mp3'},vanish:{text:'Pay attention. What goes away?',audio:'audio/vanish.mp3'},sleuth:{text:'Who is it? Cross out the people who are not talking.',audio:'audio/sleuth.mp3'},manga:{text:'Who says this? Put the words with the picture.',audio:'audio/manga.mp3'},beat:{text:'Click on the correct picture when you see the star.',audio:'audio/beat.mp3'},escape:{text:'Listen to the clues. Find the answers. Unlock the code.',audio:'audio/escape-intro.mp3'},radio:{text:'Move through the rooms. Listen. Find what you hear.',audio:'audio/rescue-intro.mp3'},cafe:{text:'Listen to the customer. Choose the item. Serve it.',audio:'audio/cafe-intro.mp3'},impostor:{text:'Is this the person speaking? Yes or no?',audio:'audio/impostor.mp3'},express:{text:'Listen and grab the right one.',audio:'audio/express.mp3'}};
const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const uniq=a=>[...new Set(a)],mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const n=Math.floor(Math.random()*(i+1));[a[i],a[n]]=[a[n],a[i]]}return a};
const globeSVG='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.2" ry="9.6"/><path d="M3.2 8.2h17.6M3.2 15.8h17.6"/></svg>';
const soundSVG='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 4q8 8 0 16"/></svg>';
let config,items=new Map(),game='',completed=new Set(),serial=0,cleanups=[],modelAudio=null,speechAudio=null,abortTranslation=null,noticeTimer,ctx,pmLocked=false,selection='',translationClip='';
function locale(){
 let lang=q.get('lmnLang'),ctx;
 try{if(!lang&&sessionStorage.getItem('lmn.language-signed-out.v1')==='yes')return ''}catch{}
 try{if(!lang&&parent!==self)ctx=parent.LmnShortcutFrame?.context(window)}catch{}
 lang=lang||ctx?.lmnLang||ctx?.lang||ctx?.language;
 const scope=q.get('from')==='demo'||q.get('preview')==='1'?'preview':'code';
 try{lang=lang||sessionStorage.getItem('lmn.study-language.v1.'+scope)}catch{}
 try{lang=lang||localStorage.getItem('lmnLang')}catch{}
 return /^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,4}$/i.test(lang||'')?lang:''
}
function safeURL(v){if(!v||typeof v!=='string')return '';try{const u=new URL(v,location.href);if(['https:','http:','blob:','file:'].includes(u.protocol))return u.href;if(/^data:(?:image\/(?:png|webp|jpeg)|audio\/(?:mpeg|mp3|wav|ogg));base64,[A-Za-z0-9+/=]+$/.test(v))return v}catch{}return ''}
function image(src,alt='',cls=''){src=safeURL(src);return src?'<img class="'+esc(cls)+'" alt="'+esc(alt)+'" src="'+esc(src)+'" draggable="false" decoding="async">':'<span class="empty-art">'+esc(alt||'Picture')+'</span>'}
function item(id){return items.get(typeof id==='object'?id?.id:id)||null}
const textOf=id=>item(id)?.text||String(id??'');
function cueObj(id){if(id&&typeof id==='object'&&id.text)return {text:id.text,audio:id.audio||''};const o=item(id)||[...items.values()].find(x=>x.text===id);return o?{text:o.text,audio:o.audio||''}:{text:String(id??''),audio:''}}
function directionObj(key){const base=directions[key],custom=config?.directions?.[key];const exact=({'Listen to the clue. Cross out the wrong pictures.':'audio/sleuth-pictures-intro.mp3','Walk around. Find who is talking.':'audio/radio.mp3','Match the words to the picture.':'audio/manga-pictures-intro.mp3','Solve the clues to unlock the door.':'audio/escape-clues-intro.mp3','Play and learn. Choose a game.':'/unit2-play/u2l8/picker-intro.mp3'})[custom?.text]||null;if(typeof custom==='string')return {text:custom,audio:custom===base?.text?base.audio:''};return custom?.text?{text:custom.text,audio:custom.audio||exact||((custom.text===base?.text)&&base.audio)||''}:base||{text:''}}
const cue=(id)=>play(cueObj(id));
const extraDirections={manga:{text:'Match the words to the picture.',audio:'audio/manga-pictures-intro.mp3'},spell:{text:'Spell the last word.',audio:'audio/spell-last-word.mp3'},who:{text:'So who is it?',audio:'audio/who-is-it.mp3'},radioControls:{text:'Move forward or backward. Turn left or right. Drag to look. Select what you find.',audio:'audio/radio-movement-intro.mp3'}};
function note(t,ms=2100){clearTimeout(noticeTimer);notice.textContent=t;noticeTimer=setTimeout(()=>notice.textContent='',ms)}
function stopAudio(){modelAudio?.pause();modelAudio=null;speechAudio?.pause();speechAudio=null;abortTranslation?.abort();abortTranslation=null}
function audioPlay(url){return new Promise(resolve=>{url=safeURL(url);if(!url)return resolve(false);if(modelAudio)modelAudio.pause();const a=modelAudio=new Audio(url);let done=false,timer;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);a.onended=a.onerror=a.onpause=null;if(modelAudio===a)modelAudio=null;resolve(ok)};a.onended=()=>finish(true);a.onerror=()=>finish(false);a.onpause=()=>finish(false);const started=performance.now();let lastTime=0;function timeout(){if(done)return;const d=a.duration,t=a.currentTime;if(!a.paused&&t>lastTime+0.05&&Number.isFinite(d)&&d>t+0.1&&performance.now()-started<90000){lastTime=t;timer=setTimeout(timeout,Math.min(10000,Math.max(1000,(d-t)*1000+2000)));return}a.pause();finish(false)}timer=setTimeout(timeout,18000);a.play().catch(err=>{
  if(modelAudio===a&&err.name==='NotAllowedError'){
   const button=app.querySelector('#gameDir .sound,#pickerDir .sound');
   if(button){button.classList.add('listen-needed');note('Tap the speaker to hear the directions.')}
  }
  finish(false)
 })})}
function play(record){if(!record?.audio)return Promise.resolve(false);return audioPlay(record.audio)}
function beep(ok=true){try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{});const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='sine';o.frequency.value=ok?740:290;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.045,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.21);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.23)}catch{}}
function clean(){serial++;for(const f of cleanups.splice(0))try{f()}catch{}stopAudio();notice.textContent='';if(document.querySelector('#translation').open)document.querySelector('#translation').close()}
function later(fn,ms){const stamp=serial;const t=setTimeout(()=>{if(stamp===serial)fn()},ms);cleanups.push(()=>clearTimeout(t));return t}
function loop(fn,ms){const stamp=serial;const t=setInterval(()=>{if(stamp===serial)fn()},ms);cleanups.push(()=>clearInterval(t));return t}
function active(stamp){return stamp===serial}
const trans=document.querySelector('#translation'),translated=document.querySelector('#translated'),replay=document.querySelector('#translationReplay');
document.querySelector('#translationClose').onclick=()=>trans.close();
trans.addEventListener('close',()=>{abortTranslation?.abort();abortTranslation=null;speechAudio?.pause();speechAudio=null;translationClip='';replay.hidden=true});
replay.onclick=()=>{if(translationClip){speechAudio??=new Audio();speechAudio.pause();speechAudio.src=translationClip;speechAudio.play().catch(()=>{translated.textContent+='\nTap replay to hear the translation.'})}};
async function translate(record){
 stopAudio();translationClip='';replay.hidden=true;const lang=locale();if(!trans.open)trans.showModal();translated.textContent=lang?'Getting translation…':'Choose a language on your LMN Tree home screen.';
 if(!lang)return;
 const base=lang.toLowerCase().split('-')[0];
 if(base==='en'||base==='eng'){translated.textContent=record.text;if(record.audio){translationClip=safeURL(record.audio);replay.hidden=false;replay.click()}return}
 const controller=abortTranslation=new AbortController(),stamp=serial,target=['so','ti','rhg'].includes(base)?base:lang;
 let written='';
 const warm=speechAudio=new Audio('data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');warm.play().catch(()=>{});
 try{
  // Same approved translation service and eligibility rules as the live study cards.
  const {resolveTranslation}=await import('/unit1-decks/u1l3/translate.js?v=directions3');
  const result=await resolveTranslation(record.text,target,controller.signal,value=>{if(!controller.signal.aborted&&trans.open&&stamp===serial){written=value;translated.textContent=value+'\nGetting spoken translation…';}});

  if(controller.signal.aborted||!trans.open||stamp!==serial)return;
  if(result?.text)translated.textContent=result.text;
  else if(written)translated.textContent=written+'\nAudio unavailable. You can read the translation.';
  else translated.textContent='A translation is not available for this language yet.';
  if(result?.audio){translationClip=result.audio;replay.hidden=false;replay.click()}else if(result?.text)translated.textContent=result.text+'\nAudio unavailable. You can read the translation.';
 }catch{if(!controller.signal.aborted&&trans.open&&stamp===serial)translated.textContent=written?written+'\nAudio unavailable. You can read the translation.':'Translation unavailable. Please try again.'}
}
function controls(record){return '<span class="tools"><button type="button" class="sound" '+(record.audio?'':'disabled')+' aria-label="'+esc(record.audio?'Listen again':'Recording pending')+'" title="'+esc(record.audio?'Listen again':'Recording pending')+'">'+soundSVG+'</button><button type="button" class="globe" aria-label="Translate" title="Translate">'+globeSVG+'</button></span>'}
function directionHTML(record,cls='direction'){return '<div class="'+cls+'"><p>'+esc(record.text)+'</p>'+controls(record)+'</div>'}
function bindPrompt(node,record,auto=false){if(!node)return;const sound=node.querySelector('.sound'),g=node.querySelector('.globe');if(sound){
  if(record.audio)sound.setAttribute('aria-label','Listen again. '+record.text);
  sound.onclick=()=>{sound.classList.remove('listen-needed');stopAudio();void play(record)};
 }
 if(g){g.setAttribute('aria-label','Translate. '+record.text);g.onclick=()=>void translate(record)}if(auto&&record.audio)void play(record)}
function prompt(record,auto=true){const box=document.querySelector('#prompt');box.innerHTML=directionHTML(record,'prompt');bindPrompt(box,record,auto)}
function setProgress(n,total){document.querySelector('.progress').textContent=n+' / '+total}
function setStatus(text){const slot=document.querySelector('.feedback');slot.textContent=text;if(text&&/^(Remember|Tap|Try|Listen|Choose|Spell|Find|Cross|Move|Check)/.test(text)){const b=document.createElement('button');b.className='globe';b.setAttribute('aria-label','Translate instruction');b.innerHTML=globeSVG;b.onclick=()=>translate({text});slot.append(' ',b)}}
function content(){return document.querySelector('.arena')}
function returnLesson(){clean();try{if(parent!==self&&typeof parent.LmnShortcutFrame?.go==='function'&&parent.LmnShortcutFrame.go(window,'lesson')!==false)return}catch{}const p=new URLSearchParams({go:'lesson',unit,lesson});for(const key of ['from','lmnLang'])if(q.has(key))p.set(key,q.get(key));location.href='/?'+p}
function cover(k){return 'art/'+k+'.webp'}
function art(k){return config.art?.[k]?.background||config.scene?.background||config.scene?.hero||cover(k)}
function picture(id,btn=true,withText=true){const o=item(id);if(!o)return '';return '<'+(btn?'button':'div')+' class="picture" '+(btn?'type="button" data-id="'+esc(id)+'" aria-label="'+esc(o.text)+'"':'')+'>'+image(o.image,o.alt||o.text)+(withText?'<b>'+esc(o.text)+'</b>':'')+'</'+(btn?'button':'div')+'>'}
function choices(a,withText=true){const list=uniq(a).filter(id=>item(id));return '<div class="choice-grid" style="--cols:'+Math.min(5,Math.max(2,list.length))+'">'+list.map(id=>picture(id,true,withText)).join('')+'</div>'}
function bindChoices(node,fn){node.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>fn(b.dataset.id,b))}
function enterPicker(focus=false){clean();game='';const c=config.scene||{},dir=directionObj('picker');app.innerHTML='<section class="home"><header class="bar"><div class="brand">PLAY <b>AND</b> LEARN!</div><div class="top-tools"><span class="counter">★ '+completed.size+' / 10</span><button class="tool" id="return">← <span class="label">Lesson</span></button></div></header><div class="hero"><div class="hero-art">'+image(c.hero||c.background,config.title)+'</div><div class="headline"><small>UNIT '+unit+' · LESSON '+lesson+'</small><h1>PLAY AND <em>LEARN!</em></h1></div></div><div class="rack"><div class="subhead"><div id="pickerDir">'+directionHTML(dir)+'</div><h2>'+esc(config.title)+'</h2></div><div class="posters">'+ids.map((key,i)=>'<button class="poster" data-game="'+key+'" style="--pop:'+colors[i%6]+'"><div class="posterArt">'+image(cover(key),gameNames[key])+'<b>'+String(i+1).padStart(2,'0')+'</b>'+(completed.has(key)?'<span class="star">★</span>':'')+'</div><div class="posterFoot"><strong>'+esc(gameNames[key])+'</strong><span aria-hidden="true">▶︎</span></div></button>').join('')+'</div></div></section>';
 document.querySelector('#return').onclick=returnLesson;bindPrompt(document.querySelector('#pickerDir'),dir,!focus);
 app.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>{if(b.dataset.game==='pairs'&&pmLocked){note('Finish another game to unlock Concentration.');return}launch(b.dataset.game)});
 if(focus)app.querySelector('[data-game="'+esc(selection)+'"]')?.focus({preventScroll:true});
}
function startStage(k){clean();game=k;selection=k;const dir=directionObj(k),bg=safeURL(art(k));app.innerHTML='<section class="stage" data-theme="'+esc(k)+'"><header class="bar game-head"><button class="tool" id="back" aria-label="Back to arcade">← <span class="label">Arcade</span></button><div class="name"><small>UNIT '+unit+' · LESSON '+lesson+'</small><h1>'+esc(gameNames[k])+'</h1></div><button class="tool" id="restart" aria-label="Restart">↻</button></header><div class="instruction"><div id="gameDir">'+directionHTML(dir)+'</div><span class="progress"></span></div><div class="arena"></div><footer class="foot"><div class="feedback" role="status"></div></footer></section>';
 document.querySelector('.stage').style.setProperty('--bg',bg?'url("'+bg.replace(/["\\\n]/g,'')+'")':'none');document.querySelector('#back').onclick=()=>enterPicker(true);document.querySelector('#restart').onclick=()=>launch(k);bindPrompt(document.querySelector('#gameDir'),dir,false);
 return {stamp:serial,direction:dir};
}
function launch(k){if(!ids.includes(k))return;const {stamp,direction}=startStage(k);let promise=play(direction);engines[k](stamp,promise)}
function emptyGame(){content().innerHTML='<div class="sheet"><h2>More lesson content is needed.</h2><p>This game will be available once its lesson cues are prepared.</p><button class="primary">← Arcade</button></div>';content().querySelector('button').onclick=()=>enterPicker(true)}
function finish(k){clean();completed.add(k);if(k!=='pairs')pmLocked=false;const arena=content();if(!arena)return;arena.innerHTML='<section class="sheet win"><div class="burst"></div><span class="medal">★</span><h2>Great work!</h2><p>'+esc(gameNames[k])+' · '+completed.size+' of 10 games</p><div class="answer-row"><button class="primary" id="again">↻ Play again</button><button class="primary" id="next">▶ Next game</button><button class="choice" id="pick">Arcade</button></div></section>';arena.querySelector('#again').onclick=()=>launch(k);arena.querySelector('#pick').onclick=()=>enterPicker(true);arena.querySelector('#next').onclick=()=>ids.indexOf(k)===ids.length-1?enterPicker(true):launch(ids[ids.indexOf(k)+1]);void audioPlay('audio/well-done.mp3');setStatus('★ Completed');}
function validIDs(list){return uniq((Array.isArray(list)?list:[]).map(v=>typeof v==='object'?v.id:v)).filter(id=>items.has(id))}
function gameIDs(k,n=12){let a=validIDs(config.games?.[k]?.ids);if(!a.length)a=[...items.values()].filter(o=>o.image).map(o=>o.id);return a.slice(0,n)}
function optionsFor(answer,a,n=4){return fallbackOptions(answer,a,n)}
function fallbackOptions(answer,a,n=4){const pool=validIDs(a);return mix([answer,...mix(pool.filter(id=>id!==answer)).slice(0,n-1)])}
function whenIntro(p,stamp,fn){
 let begun=false,queued=false;const arena=content();
 function begin(){if(begun||!active(stamp))return;if(trans.open){if(!queued){queued=true;trans.addEventListener('close',()=>{queued=false;begin()},{once:true})}return}begun=true;fn()}
 if(arena&&!arena.firstChild){
  arena.innerHTML='<div class="intro-standby"><div class="cover-print">'+image(cover(game),'')+'</div><button class="primary" aria-label="Start the game"><span aria-hidden="true">▶︎</span> Start</button></div>';
  arena.querySelector('button').onclick=()=>{stopAudio();begin()};
 }
 let lastIntroTime=0,lastIntroAudio=null;function guard(){if(begun||!active(stamp))return;if(trans.open){begin();return}const a=modelAudio;if(a!==lastIntroAudio){lastIntroAudio=a;lastIntroTime=0}if(a&&!a.paused&&a.currentTime>lastIntroTime+0.05&&!a.ended){lastIntroTime=a.currentTime;later(guard,4000);return}stopAudio();begin()}later(guard,9000);
 // Replaying the spoken direction interrupts the first clip. Wait for the replacement
 // instead of letting the first round cut it off when the interrupted promise settles.
 function afterIntro(){
  if(begun||!active(stamp))return;
  if(modelAudio&&!modelAudio.ended&&!modelAudio.paused&&!trans.open){later(afterIntro,100);return}
  begin()
 }
 Promise.resolve(p).finally(afterIntro)
}
const engines={};
function backIcon(art){
 const path=art?'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 17l6-6 5 5 3-3 6 6"/><circle cx="15" cy="8" r="1.5"/>':'<path d="M4 5h16M4 12h16M4 19h11"/>';
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'
}
engines.pairs=(stamp,intro)=>{
 const pairs=gameIDs('pairs',12);if(pairs.length<2)return emptyGame();
 const cards=mix(pairs.flatMap(id=>[{id,art:true},{id,art:false}]));let first=-1,busy=false,left=30,matched=new Set(),peek=true;
 const arena=content();arena.innerHTML='<section class="memory"><div class="pm-board"></div><aside class="pm-side"><div class="glass"><h2 id="pairScore">0 / '+pairs.length+' pairs</h2><p id="tries">30 tries left</p></div><button class="primary" id="peek">👁 Peek</button></aside></section>';
 const board=arena.querySelector('.pm-board'),open=new Set();board.innerHTML=cards.map((c,i)=>'<button class="flip" data-card="'+i+'" aria-label="Turn over '+(i+1)+'">'+(backIcon(c.art))+'</button>').join('');
 const btns=[...board.children];const draw=(i,up)=>{const b=btns[i],c=cards[i],matchedNow=matched.has(c.id);b.classList.toggle('open',up);b.classList.toggle('match',matchedNow);b.innerHTML=up?(c.art?image(item(c.id).image,item(c.id).alt||item(c.id).text):esc(item(c.id).text)):(backIcon(c.art));b.setAttribute('aria-label',up?(matchedNow?'Matched: ':'')+textOf(c.id):'Turn over '+(i+1));if(up)open.add(i);else open.delete(i)};
 function summary(){arena.querySelector('#pairScore').textContent=matched.size+' / '+pairs.length+' pairs';arena.querySelector('#tries').textContent=left+' tries left';setProgress(matched.size,pairs.length)}
 summary();
 arena.querySelector('#peek').onclick=()=>{if(busy||!peek)return;peek=false;busy=true;btns.forEach((_,i)=>draw(i,true));arena.querySelector('#peek').disabled=true;setStatus('Remember the pairs!');later(()=>{btns.forEach((_,i)=>draw(i,matched.has(cards[i].id)));busy=false;open.clear();setStatus('')},8000)};
 btns.forEach((b,i)=>b.onclick=()=>{if(busy)return;const c=cards[i];void cue(c.id);if(open.has(i)||matched.has(c.id))return;draw(i,true);if(first<0){first=i;return}const a=first;first=-1;if(cards[a].id===c.id){matched.add(c.id);draw(a,true);draw(i,true);beep();summary();if(matched.size===pairs.length)later(()=>finish('pairs'),700)}else{busy=true;left--;summary();beep(false);later(()=>{draw(a,false);draw(i,false);busy=false;if(!left){pmLocked=true;arena.innerHTML='<section class="sheet win"><h2>Out of tries</h2><p>Finish another game to unlock Concentration.</p><button class="primary">Arcade</button></section>';arena.querySelector('button').onclick=()=>enterPicker(true)}},900)}});
};
engines.vanish=(stamp,intro)=>{const pool=gameIDs('vanish',10);if(pool.length<3)return emptyGame();let turn=0,limit=Math.min(4,pool.length);const arena=content();function round(){const list=mix(pool).slice(0,Math.min(5,pool.length)),missing=list[(Math.random()*list.length)|0];let observing=true,held=false,busy=false,count=10,tick=0,chosen='';arena.innerHTML='<section class="vanish"><div class="timer"><b id="clock">10</b><span>Remember the pictures</span><button class="globe" aria-label="Translate reminder">'+globeSVG+'</button><button class="tool" id="hold">⏸</button><button class="primary" id="ready">I’m ready ▶</button></div><div class="rack-items" style="--cols:'+list.length+'">'+list.map(id=>picture(id)).join('')+'</div><div id="answer"></div></section>';setProgress(turn+1,limit);bindChoices(arena.querySelector('.rack-items'),id=>cue(id));const hide=()=>{if(!observing)return;observing=false;clearInterval(tick);const rack=arena.querySelector('.rack-items');rack.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.dataset.id===missing){b.disabled=false;b.className='picture gone';b.innerHTML='?';b.setAttribute('aria-label','Missing item');b.onclick=check;b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();check()}}});arena.querySelector('.timer').innerHTML='<b>What goes away?</b><button class="globe" aria-label="Translate question">'+globeSVG+'</button>';arena.querySelector('.timer .globe').onclick=()=>translate(directionObj('vanish'));const row=arena.querySelector('#answer');row.innerHTML='<div class="answer-row">'+mix(list).map(id=>'<button class="choice" draggable="true" data-word="'+esc(id)+'">'+esc(textOf(id))+'</button>').join('')+'</div>';row.querySelectorAll('button').forEach(b=>{b.onclick=()=>{chosen=b.dataset.word;row.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));void cue(chosen)};b.ondragstart=e=>{chosen=b.dataset.word;e.dataTransfer.setData('text/plain',chosen);void cue(chosen)}});setStatus('Tap a word, then the missing picture.');};
 function check(){if(!chosen||busy)return;if(chosen!==missing){beep(false);note('Try again.');return}busy=true;beep();arena.querySelector('.gone').innerHTML=image(item(missing).image,textOf(missing))+'<b>'+esc(textOf(missing))+'</b>';void cue(missing);setStatus('✓ Found it!');later(()=>{if(++turn===limit)finish('vanish');else round()},1000)}
 arena.querySelector('.timer .globe').onclick=()=>translate({text:'Remember the pictures.'});arena.querySelector('#hold').onclick=()=>{held=!held;arena.querySelector('#hold').textContent=held?'▶':'⏸'};arena.querySelector('#ready').onclick=hide;tick=setInterval(()=>{if(active(stamp)&&observing&&!held&&!trans.open){count--;arena.querySelector('#clock').textContent=count;if(count<=0)hide()}},1000);cleanups.push(()=>clearInterval(tick))}
 whenIntro(intro,stamp,round)
};
engines.sleuth=(stamp,intro)=>{let rounds=(config.games?.sleuth?.rounds||[]).filter(r=>items.has(r.answer)&&validIDs(r.options).length>=2&&Array.isArray(r.clues)&&r.clues.length);if(!rounds.length)return emptyGame();let turn=0;const arena=content();function round(){const r=rounds[turn],opts=mix(uniq([r.answer,...validIDs(r.options)]).slice(0,4)),clues=r.clues.filter(Boolean);let ix=0,crossed=new Set(),done=false;arena.innerHTML='<section class="case"><aside class="glass"><h2>Case '+String(turn+1).padStart(2,'0')+'</h2><div id="prompt"></div><div class="answer-row"><button class="tool" id="prev">←</button><span id="clueCount"></span><button class="tool" id="nextClue">→</button></div><button class="primary" id="check">✓ Check</button><button class="tool" id="clear">↻ Clear</button></aside><div class="case-cards">'+opts.map(id=>picture(id)).join('')+'</div></section>';setProgress(turn+1,rounds.length);
 function read(){prompt(cueObj(clues[ix]));arena.querySelector('#clueCount').textContent=(ix+1)+' / '+clues.length;arena.querySelector('#prev').disabled=ix===0;arena.querySelector('#nextClue').disabled=ix===clues.length-1}
 const summary=()=>{arena.querySelectorAll('.case-cards button').forEach(b=>{b.classList.toggle('crossed',crossed.has(b.dataset.id));b.setAttribute('aria-pressed',String(crossed.has(b.dataset.id)))});arena.querySelector('#check').disabled=crossed.size!==opts.length-1};bindChoices(arena.querySelector('.case-cards'),(id)=>{if(done)return;if(crossed.has(id))crossed.delete(id);else if(crossed.size<opts.length-1)crossed.add(id);summary()});arena.querySelector('#prev').onclick=()=>{if(ix>0){ix--;read()}};arena.querySelector('#nextClue').onclick=()=>{if(ix<clues.length-1){ix++;read()}};arena.querySelector('#clear').onclick=()=>{crossed.clear();summary()};arena.querySelector('#check').onclick=()=>{if(done)return;if(crossed.has(r.answer)){beep(false);crossed.clear();ix=(ix+1)%clues.length;summary();read();note('Try another clue.');return}done=true;beep();setStatus('✓ Case closed!');later(()=>{if(++turn===rounds.length)finish('sleuth');else round()},1100)};summary();read()}
 whenIntro(intro,stamp,round)
};
engines.manga=(stamp,intro)=>{const rounds=(config.games?.manga?.rounds||[]).filter(r=>items.has(r.line)).slice(0,6);if(rounds.length<2)return emptyGame();let chosen='',done=new Set();const arena=content();arena.innerHTML='<section class="manga"><div class="comic">'+rounds.map((r,i)=>'<article class="panel">'+image(r.image||item(r.line).image,r.alt||r.speaker||textOf(r.line))+'<span class="speaker">'+esc(r.speaker||item(r.line).speaker||('Panel '+(i+1)))+'</span><button class="bubble manga-balloon" data-size="'+(textOf(r.line).length>37?'long':textOf(r.line).length>24?'medium':'short')+'" data-bubble="'+i+'" aria-label="Speech bubble '+(i+1)+'"><svg viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true"><path d="M76 23 Q93 20 112 20 L122 2 Q134 7 140 20 C205 18 237 28 237 57 C237 85 218 97 120 97 C23 97 3 85 3 57 C3 33 26 23 76 23Z"/></svg><span class="bubble-text">•••</span></button></article>').join('')+'</div><aside class="bank sheet"><p>Match the words to the picture. <button class="sound" aria-label="Hear instructions">'+soundSVG+'</button><button class="globe" aria-label="Translate instructions">'+globeSVG+'</button></p>'+mix(rounds.map(r=>r.line)).map(id=>'<button class="choice" draggable="true" data-line="'+esc(id)+'">🔊 '+esc(textOf(id))+'</button>').join('')+'</aside></section>';
 const bank=arena.querySelector('.bank'),bubbles=[...arena.querySelectorAll('.bubble')];bank.querySelector('.globe').onclick=()=>translate(extraDirections.manga);bank.querySelector('.sound').onclick=()=>play(extraDirections.manga);setProgress(0,rounds.length);
 function select(id){chosen=id;void cue(id);bank.querySelectorAll('[data-line]').forEach(b=>b.classList.toggle('active',b.dataset.line===id));bubbles.forEach(b=>b.classList.toggle('ready',!done.has(Number(b.dataset.bubble))))}
 function put(i){if(done.has(i)){void cue(rounds[i].line);return}if(!chosen)return;if(chosen!==rounds[i].line){beep(false);note('Try another bubble.');return}done.add(i);beep();bubbles[i].querySelector('.bubble-text').textContent=textOf(chosen);bubbles[i].classList.add('filled');bank.querySelector('[data-line="'+CSS.escape(chosen)+'"]')?.remove();chosen='';bubbles.forEach(b=>b.classList.remove('ready'));setProgress(done.size,rounds.length);if(done.size===rounds.length)later(()=>finish('manga'),850)}
 bank.querySelectorAll('[data-line]').forEach(b=>{
  let held=null,ghost=null,dragged=false,ignoreClick=false;
  b.onclick=()=>{if(ignoreClick){ignoreClick=false;return}select(b.dataset.line)};
  b.ondragstart=e=>{select(b.dataset.line);e.dataTransfer.setData('text/plain',b.dataset.line)};
  b.addEventListener('pointerdown',e=>{ignoreClick=false;if(e.pointerType==='mouse')return;held={x:e.clientX,y:e.clientY,id:e.pointerId};dragged=false;b.setPointerCapture(e.pointerId)});
  b.addEventListener('pointermove',e=>{if(!held||held.id!==e.pointerId)return;if(!dragged&&Math.hypot(e.clientX-held.x,e.clientY-held.y)>12){dragged=true;select(b.dataset.line);ghost=document.createElement('div');ghost.className='manga-drag-ghost';ghost.textContent=textOf(b.dataset.line);document.body.append(ghost);cleanups.push(()=>ghost?.remove())}if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}});
  function end(e,cancel=false){if(!held)return;held=null;ghost?.remove();ghost=null;if(!dragged)return;ignoreClick=true;if(!cancel){const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('.manga-balloon');if(dest&&arena.contains(dest))put(Number(dest.dataset.bubble))}}
  b.addEventListener('pointerup',e=>end(e));b.addEventListener('pointercancel',e=>end(e,true));
 });bubbles.forEach((b,i)=>{b.onclick=()=>put(i);b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();put(i)}})

};
engines.beat=(stamp,intro)=>{
 const pool=gameIDs('beat',24);if(pool.length<2)return emptyGame();const arena=content();
 const colors=['#55e7cd','#ff9479','#ffd147','#99caff'],icons={star:'<svg viewBox="0 0 100 100" fill="#ffcf38" aria-hidden="true"><path d="M50 5 63 34 95 39 72 62 78 94 50 79 22 94 28 62 5 39 37 34Z" stroke="#fff5a9" stroke-width="2.2" stroke-linejoin="round"/></svg>',tick:'✓'};
 let turn=0,free=matchMedia('(prefers-reduced-motion: reduce)').matches,busy=true,streak=[],captions=false,opts=[],clock=0,last=0,frame=0,started=false,hit=false;
 const $=s=>arena.querySelector(s),icon=key=>icons[key]||'';
 arena.innerHTML='<section class="mv-beat beat-bell"><div class="mv-stage"><div class="mv-band">'+image(config.scene?.hero||config.scene?.background,config.title)+'<span>Beat the Bell</span></div><div class="mv-audio"><div class="mv-cap"><div class="mv-steps" aria-hidden="true"></div><button class="mv-min mv-free" disabled></button></div><div class="mv-prompt"><span class="mv-promptword">Listen</span><span id="beatCue"></span></div><div class="mv-track" aria-hidden="true"><div class="mv-meter">'+Array.from({length:49},(_,n)=>'<i style="height:'+(10+Math.round(40*Math.abs(Math.sin(n*.68)*Math.cos(n*.15))))+'%"></i>').join('')+'</div><div class="mv-goal"><span hidden>'+icon('star')+'</span></div><div class="mv-needle">♪</div></div></div></div><div class="mv-pads" aria-label="Answer pictures"></div><div class="mv-beatfoot"><button class="mv-min mv-words" disabled>◉ Show words</button><button class="mv-min mv-start">▶ Start</button></div></section>';
 function pattern(){
  const start=Math.floor(turn/4)*4;
  $('.mv-steps').innerHTML=Array.from({length:Math.min(4,pool.length-start)},(_,j)=>'<i class="'+(streak[start+j]?'got-'+streak[start+j]:'')+'">'+(streak[start+j]?icon(streak[start+j]):start+j+1)+'</i>').join('');
 }
 function signal(onBeat){hit=onBeat;const track=$('.mv-track');if(track.classList.contains('hit')===onBeat)return;
  track.classList.toggle('hit',onBeat);$('.mv-goal span').hidden=!onBeat;
  if(!busy){$('.mv-promptword').textContent=onBeat&&!free?'Now!':free?'Click a picture.':'Listen';
   if(onBeat&&!free){try{ctx??=new AudioContext();if(ctx.state==='running'){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=1046;g.gain.setValueAtTime(.016,t);g.gain.exponentialRampToValueAtTime(.0001,t+.08);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.09)}}catch{}}
  }
 }
 function anim(t){if(!active(stamp))return;const delta=last?Math.min(80,t-last):0;last=t;
  if(!busy&&!document.hidden&&!trans.open&&!(modelAudio&&!modelAudio.paused)&&!(speechAudio&&!speechAudio.paused)){
   if(free){signal(true)}else{clock+=delta;const at=(clock/620)%4;$('.mv-needle').style.left=(at*25)+'%';signal(Math.abs(at-3)<=.48)}
  }else if(!busy&&hit){signal(false)}
  frame=requestAnimationFrame(anim);
 }
 cleanups.push(()=>cancelAnimationFrame(frame));
 function speed(){const b=$('.mv-free');b.textContent=free?'▶ Play the beat':'⏸ Free play';b.setAttribute('aria-pressed',String(free));$('.mv-beat').classList.toggle('mv-calm',free);clock=0;$('.mv-needle').style.left='0%';signal(!busy&&free);if(!busy)$('.mv-promptword').textContent=free?'Click a picture.':'Listen'}
 $('.mv-free').onclick=()=>{if(!busy){free=!free;speed()}};
 $('.mv-words').onclick=()=>{captions=!captions;$('.mv-pads').classList.toggle('mv-reveal',captions);$('.mv-words').textContent=captions?'◉ Hide words':'◉ Show words'};
 function round(){
  if(!active(stamp))return;busy=false;const answer=pool[turn],entry=item(answer),record=cueObj(answer);opts=fallbackOptions(answer,pool,4);
  $('.mv-band span').textContent=entry?.speaker?('Voice: '+entry.speaker):'Beat the Bell';
  $('.mv-promptword').textContent='Listen';$('.mv-promptword').setAttribute('aria-live','off');
  const cuebox=$('#beatCue');cuebox.innerHTML=controls(record);bindPrompt(cuebox,record,false);
  if(!record.audio)$('.mv-promptword').textContent=record.text;
  $('.mv-free').disabled=false;$('.mv-words').disabled=false;$('.mv-start').hidden=true;
  const pads=$('.mv-pads');pads.classList.toggle('mv-reveal',captions);
  pads.innerHTML=opts.map((id,j)=>'<button type="button" data-mv-pad="'+j+'" data-id="'+esc(id)+'" style="--c:'+colors[j]+'" aria-label="'+(j+1)+' · '+esc(textOf(id))+'">'+image(item(id)?.image,item(id)?.alt||textOf(id),'mv-pic')+'<span class="mv-pkey">'+(j+1)+'</span><span class="mv-name">'+esc(textOf(id))+'</span></button>').join('');
  pads.querySelectorAll('[data-mv-pad]').forEach(b=>b.onclick=()=>tap(+b.dataset.mvPad));pattern();speed();if(!record.audio)$('.mv-promptword').textContent=record.text;void play(record);setProgress(turn+1,pool.length);
 }
 async function reward(){
  const stage=document.createElement('div');
  stage.className='mv-show';
  stage.setAttribute('role','status');
  stage.innerHTML='<canvas class="mv-drones" aria-hidden="true"></canvas><strong>Well done!</strong>';
  arena.appendChild(stage);
  const sound=audioPlay('audio/well-done.mp3');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d');
  const controls=[...arena.querySelectorAll('.mv-beat button')].map(b=>[b,b.disabled]);
  controls.forEach(([b])=>b.disabled=true);
  let raf=0,done=false;
  function close(){
   if(done)return;
   done=true;cancelAnimationFrame(raf);
   window.removeEventListener('resize',size);
   stage.remove();controls.forEach(([b,was])=>b.disabled=was);
  }
  cleanups.push(close);
  const random=(a,b)=>a+Math.random()*(b-a),clamp=x=>Math.max(0,Math.min(1,x));
  const flecks=Array.from({length:124},()=>[Math.random(),Math.random(),random(.4,1.75),random(0,6.28)]);
  const start=performance.now();
  const path=[[-.412,-.015],[-.143,.243],[.418,-.295]];
  let w,h,scale,cy,cx,fleet=[];
  function size(){
   const header=Math.max(0,document.querySelector('.game-head')?.getBoundingClientRect().bottom||0);
   stage.style.top=(header<innerHeight*.34?header:0)+'px';
   w=stage.clientWidth;h=stage.clientHeight;cx=w/2;cy=h*.425;
   const ratio=Math.min(devicePixelRatio||1,1.5);
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
   ctx.setTransform(ratio,0,0,ratio,0,0);
   scale=Math.min(w*.86,h*1.02,1120);
   const unit=scale<460?.039:.032;
   fleet=[];
   for(let row=-15;row<=14;row++){
    for(let col=-19;col<=19;col++){
     const x=(col+(row%2)*.5)*unit,y=row*unit*.866;
     let d=10;
     for(let k=0;k<2;k++){
      const [ax,ay]=path[k],[bx,by]=path[k+1],dx=bx-ax,dy=by-ay;
      const u=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy));
      d=Math.min(d,Math.hypot(x-ax-u*dx,y-ay-u*dy));
     }
     if(d>.076)continue;
     const edge=Math.floor(Math.random()*4);
     const sx=edge===0?-.11:edge===1?1.11:random(-.1,1.1);
     const sy=edge===2?-.13:edge===3?1.13:random(0,1);
     const a=sx*w,b=sy*h,targetX=cx+x*scale,targetY=cy+y*scale;
     const bend=random(-.4,.4)*Math.min(w,h),angle=Math.atan2(targetY-b,targetX-a);
     fleet.push({a,b,x:targetX,y:targetY,
      bx:a+(targetX-a)*.37-Math.sin(angle)*bend,by:b+(targetY-b)*.37+Math.cos(angle)*bend,
      t:random(0,.34),flight:random(.86,1.14),phase:random(0,6.28),r:unit*scale*.46,
      tint:random(0,1),depth:random(.79,1.3)});
    }
   }
   if(reduced)draw(2.12);
  }
  const glow=document.createElement('canvas');glow.width=glow.height=96;
  const buffer=glow.getContext('2d'),light=buffer.createRadialGradient(48,48,0,48,48,48);
  light.addColorStop(0,'#aeffcd');light.addColorStop(.18,'#27ff93c5');light.addColorStop(.46,'#00eb693f');light.addColorStop(1,'#00e06700');
  buffer.fillStyle=light;buffer.fillRect(0,0,96,96);
  function position(d,t){
   const p=clamp((t-d.t)/d.flight),k=p*(2-p),m=1-k;
   return [d.a*m*m+2*d.bx*k*m+d.x*k*k,d.b*m*m+2*d.by*k*m+d.y*k*k];
  }
  function draw(s){
   ctx.clearRect(0,0,w,h);
   ctx.fillStyle='#b6fff1';
   for(const [x,y,r,p] of flecks){
    ctx.globalAlpha=.29+.2*Math.sin(s*1.8+p);ctx.beginPath();ctx.arc(x*w,y*h,r,0,Math.PI*2);ctx.fill();
   }
   ctx.globalAlpha=1;
   const lightUp=clamp((s-1.07)/.48);
   if(lightUp>0){
    ctx.lineCap=ctx.lineJoin='round';
    ctx.beginPath();path.forEach(([x,y],i)=>i?ctx.lineTo(cx+x*scale,cy+y*scale):ctx.moveTo(cx+x*scale,cy+y*scale));
    ctx.lineWidth=scale*.154;ctx.strokeStyle='rgba(0,227,99,'+lightUp*.26+')';
    ctx.shadowColor='#00ff84';ctx.shadowBlur=32;ctx.stroke();ctx.shadowBlur=0;
   }
   if(s<1.75){
    for(const d of fleet){
     if(s<d.t||s>d.t+d.flight+.14)continue;
     const [x,y]=position(d,s),[a,b]=position(d,s-.106);
     if(Math.hypot(x-a,y-b)<1)continue;
     const trail=ctx.createLinearGradient(a,b,x,y);
     trail.addColorStop(0,'#00ffdf00');trail.addColorStop(1,d.tint>.45?'#8affdfa6':'#b5f9ff99');
     ctx.strokeStyle=trail;ctx.lineWidth=Math.max(1,d.r*.20);ctx.beginPath();ctx.moveTo(a,b);
     const [mx,my]=position(d,s-.053);ctx.quadraticCurveTo(2*mx-(x+a)/2,2*my-(y+b)/2,x,y);ctx.stroke();
    }
   }
   for(const d of fleet){
    if(s<d.t)continue;
    const [x,y]=position(d,s);
    const p=clamp((s-d.t)/d.flight);
    const r=d.r*(1+(1-p)*d.depth*.9);
    const sweep=reduced?0:Math.max(0,1-Math.abs((s-1.44)*1.4-(x-cx)/scale-.52)*6);
    const shine=.87+.11*Math.sin(d.phase+s*4)+sweep*.27;
    const size=r*(5.5+sweep*2);
    ctx.save();ctx.translate(x,y);
    ctx.globalAlpha=Math.min(1,shine);
    ctx.drawImage(glow,-size/2,-size/2,size,size);
    // The nearest drones bank on entry, then flatten into the check mark.
    ctx.rotate((1-p)*(d.a<cx?.25:-.25));
    ctx.lineWidth=Math.max(1,r*.16);ctx.strokeStyle='#08394e';
    ctx.beginPath();ctx.moveTo(-r*.68,-r*.32);ctx.lineTo(0,r*.05);ctx.lineTo(r*.68,-r*.32);ctx.stroke();
    ctx.fillStyle='#0c3247';ctx.beginPath();ctx.ellipse(0,0,r*.53,r*.29,0,0,Math.PI*2);ctx.fill();
    for(const side of [-1,1]){
     ctx.fillStyle=p<.68?'#d1f7ff':'#66ffb0';
     ctx.beginPath();ctx.ellipse(r*.62*side,-r*.41,r*(.32+.14*Math.sin(s*34+d.phase)),Math.max(.55,r*.084),0,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle=p<.59&&d.tint>.5?'#77f5ff':'#16ff81';ctx.beginPath();ctx.arc(0,r*.15,r*.51,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=sweep>.2?'#fff':d.tint>.58?'#aeffad':'#dbffed';ctx.beginPath();ctx.arc(0,r*.13,r*(.29+sweep*.12),0,Math.PI*2);ctx.fill();
    ctx.restore();
   }
   if(s>=1.32)stage.classList.add('mv-formed');
  }
  function fly(t){
   if(done||!active(stamp))return;
   draw((t-start)/1000);raf=requestAnimationFrame(fly);
  }
  size();window.addEventListener('resize',size);
  if(!reduced)raf=requestAnimationFrame(fly);
  await Promise.all([sound,new Promise(resolve=>later(resolve,2660))]);
  if(!active(stamp))return;
  stage.classList.add('mv-show-out');
  later(()=>{close();if(++turn===pool.length)finish('beat');else round()},reduced?0:250);
 }

 function tap(n){if(busy||!active(stamp)||trans.open)return;const id=opts[n],btn=$('[data-mv-pad="'+n+'"]');if(!btn||!id)return;
  if(id!==pool[turn]){note('Listen again.');beep(false);btn.classList.add('mv-oops');const t=turn;later(()=>{btn.classList.remove('mv-oops');if(t===turn&&!busy&&!trans.open)void cue(pool[turn])},300);return}
  const star=!free&&hit;busy=true;$('.mv-pads').querySelectorAll('button').forEach(b=>b.disabled=true);signal(false);streak[turn]=star?'star':'tick';pattern();$('.mv-promptword').textContent=(star?'★ ':'✓ ')+textOf(id);btn.classList.add('mv-right');beep();void reward();
 }
 const keydown=e=>{if(!busy&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!trans.open&&/^[1-4]$/.test(e.key)&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();tap(+e.key-1)}};
 document.addEventListener('keydown',keydown);cleanups.push(()=>document.removeEventListener('keydown',keydown));
 function begin(){if(started||!active(stamp))return;started=true;round();frame=requestAnimationFrame(anim)}
 $('.mv-start').onclick=()=>{stopAudio();begin()};
 $('.mv-promptword').textContent='Listen';pattern();speed();setProgress(1,pool.length);
 whenIntro(intro,stamp,begin);
};

engines.escape=(stamp,intro)=>{
 const g=config.games?.escape||{},clues=(g.clues||[]).filter(r=>items.has(r.answer)&&items.has(r.prompt)).slice(0,4);
 if(!clues.length)return emptyGame();
 const arena=content(),keys=uniq(clues.map(r=>r.answer)),sequence=mix(keys),known=keys.length>1?keys:uniq([...keys,...clues.flatMap(r=>r.options||[])]).filter(id=>items.has(id));
 let turn=0,keyAt=0,busy=false;
 function tile(id,i){const o=item(id),speech=!!o.audio;return '<div class="escape-option"><button class="picture escape-pick" type="button" data-id="'+esc(id)+'" aria-label="Choose '+esc(o.text)+'">'+(o.image?image(o.image,o.alt||o.text):'<span class="escape-audio-art" aria-hidden="true"><i>'+['●','◆','▲','■','★'][i%5]+'</i></span>')+'</button>'+(speech?'<button class="sound escape-preview" type="button" data-audio="'+esc(id)+'" aria-label="Hear '+esc(o.text)+'">'+soundSVG+'</button>':'')+'</div>'}
 function round(){
  const final=turn===clues.length,r=clues[Math.min(turn,clues.length-1)],target=final?sequence[keyAt]:r.answer,opts=final?fallbackOptions(target,known,Math.min(4,known.length)):fallbackOptions(r.answer,r.options||gameIDs('pairs'),3);
  busy=false;
  arena.innerHTML='<section class="escape escape-visual"><div class="scene">'+image(config.scene?.background||config.scene?.hero,config.title)+'</div><div class="safe glass"><div class="locks">'+Array.from({length:clues.length+1},(_,i)=>'<span class="'+(i<turn?'ok':'')+'">'+(i<turn?'✓':'🔒')+'</span>').join('')+'</div>'+(final?'<div class="escape-keyring" aria-label="Final visual lock">'+sequence.map((id,i)=>'<span class="'+(i<keyAt?'ok':i===keyAt?'current':'')+'">'+(i<keyAt?'✓':i===keyAt?'🔑':'🔒')+'</span>').join('')+'</div>':'')+'<div id="prompt"></div><div class="choice-grid escape-options" style="--cols:'+Math.min(4,Math.max(2,opts.length))+'">'+opts.map(tile).join('')+'</div></div></section>';
  setProgress(turn+1,clues.length+1);
  prompt(cueObj(final?target:r.prompt));
  arena.querySelectorAll('[data-audio]').forEach(b=>b.onclick=()=>{if(!busy)void cue(b.dataset.audio)});
  bindChoices(arena,(id,b)=>{
   if(busy)return;
   if(id!==target){beep(false);note('Try another answer.');return}
   busy=true;b.classList.add('correct');beep();
   later(()=>{if(!final){turn++;round()}else if(++keyAt===sequence.length){finish('escape')}else round()},750);
  });
 }
 whenIntro(intro,stamp,round);
};

engines.radio=(stamp,intro)=>{
 const rounds=(config.games?.radio?.rounds||[]).filter(r=>items.has(r.answer)&&items.has(r.prompt));if(!rounds.length)return emptyGame();
 const arena=content();let turn=0,busy=false;
 function round(){
  const r=rounds[turn],opts=fallbackOptions(r.answer,r.options||gameIDs('pairs'),4);let places=(r.places||[]).filter(x=>x&&typeof x==='object'&&x.id);
  if(!places.length)places=opts.map(id=>({id,label:textOf(id),image:item(id).image}));
  if(!places.some(x=>x.id===r.answer))places.push({id:r.answer,label:textOf(r.answer),image:item(r.answer).image});
  const hasSpots=places.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)), rec=cueObj(r.prompt), setting=config.games?.radio?.setting||config.scene?.label||config.title;
  let ix=0,inside=false,heading=0,tilt=0,zoom=1.06,drag=null,showWords=!rec.audio,moveLoop=0,pressed=new Set();busy=false;
  const initialScene=config.games?.radio?.scene||art('radio');
  arena.innerHTML='<section class="radio-case walk-explore"><div class="walk-screen" tabindex="0" aria-label="Explore '+esc(setting)+'"><div class="walk-world"></div><div class="walk-vignette"></div><div class="walk-reticle" aria-hidden="true">⌖</div><div class="walk-hud"><div class="walk-location">● '+esc(setting)+'</div><div id="prompt"></div><button class="tool" id="showWords" '+(rec.audio?'':'hidden')+'>ABC</button></div><div class="walk-radio" aria-hidden="true"><img src="/unit2-play/u2l8/walkie/assets/radio.webp" alt=""></div><div class="walk-minimap" aria-label="Room map"></div><div class="walk-hint" id="walkHint" hidden></div></div><div class="walk-controls"><button class="primary" data-move="left" aria-label="Turn left">↶</button><button class="primary" data-move="forward" aria-label="Move forward">▲</button><button class="primary" data-move="back" aria-label="Move backward">▼</button><button class="primary" data-move="right" aria-label="Turn right">↷</button><button class="primary" id="inspect" aria-label="Select what is in front of you">⌖ Select</button><button class="tool" id="hintMap" aria-label="Show room hint">◉</button></div><div class="walk-help">Move forward or backward. Turn left or right. Drag to look. Select what you find. <button class="sound" aria-label="Hear controls">'+soundSVG+'</button><button class="globe" aria-label="Translate controls">'+globeSVG+'</button></div></section>';
  setProgress(turn+1,rounds.length);
  const view=arena.querySelector('.walk-screen'),world=arena.querySelector('.walk-world'),map=arena.querySelector('.walk-minimap'),hint=arena.querySelector('#walkHint'),command=arena.querySelector('#prompt');
  function line(){view.classList.toggle('voice-only',!showWords);command.innerHTML='<div class="prompt"><p>'+esc(showWords?rec.text:'Radio message')+'</p>'+controls(rec)+'</div>';bindPrompt(command,rec,false)}
  line();void play(rec);arena.querySelector('#showWords').onclick=()=>{showWords=!showWords;line()};
  arena.querySelector('.walk-help .globe').onclick=()=>translate(extraDirections.radioControls);arena.querySelector('.walk-help .sound').onclick=()=>play(extraDirections.radioControls);
  function nearest(){if(!hasSpots)return ix;let best=0,dist=Infinity;places.forEach((p,i)=>{const d=Math.hypot((p.x-50-heading/zoom)*1.3,p.y-50-tilt/zoom);if(d<dist){dist=d;best=i}});return best}
  function paint(){
   const place=places[ix],scene=hasSpots?initialScene:inside?(place.image||item(place.id)?.image||initialScene):initialScene;
   world.innerHTML=image(scene,hasSpots?setting:inside?(place.label||'Room'):setting);const img=world.querySelector('img');if(img){img.onload=()=>fitWorld();if(img.complete)fitWorld();}
   if(hasSpots){world.insertAdjacentHTML('beforeend',places.map((p,i)=>'<button class="walk-spot" data-spot="'+i+'" style="left:'+Math.max(3,Math.min(97,p.x))+'%;top:'+Math.max(3,Math.min(97,p.y))+'%" aria-label="Inspect spot '+(i+1)+'"><span>⌖</span></button>').join(''))}
   else if(!inside){world.insertAdjacentHTML('beforeend','<div class="walk-doors">'+places.map((p,i)=>'<button class="walk-door '+(i===ix?'active':'')+'" data-door="'+i+'" aria-label="Enter room '+(i+1)+'"><span>🚪</span><b>'+String(i+1).padStart(2,'0')+'</b></button>').join('')+'</div>')}
   world.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>{if(!drag?.moved)select(Number(b.dataset.spot))});
   world.querySelectorAll('[data-door]').forEach(b=>b.onclick=()=>{if(!drag?.moved){ix=Number(b.dataset.door);inside=true;zoom=1.35;heading=tilt=0;paint()}});
   map.innerHTML=places.map((p,i)=>'<i class="'+(i===nearest()?'selected':'')+'"></i>').join('');
   arena.querySelector('#inspect').textContent=hasSpots||inside?'⌖ Select':'Enter ▶';
   arena.querySelector('.walk-location').textContent='● '+(hasSpots?setting:inside?'Room '+(ix+1):setting);
   camera();
  }
  function fitWorld(){const img=world.querySelector('img');const ratio=(img?.naturalWidth&&img?.naturalHeight)?img.naturalWidth/img.naturalHeight:828/463;const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;const width=Math.max(w,h*ratio),height=width/ratio;if(hasSpots&&w/h>ratio*1.15&&tilt===0)tilt=-7;Object.assign(world.style,{width:width+'px',height:height+'px',left:(w-width)/2+'px',top:(h-height)/2+'px',right:'auto',bottom:'auto'});camera()}
  const observer=new ResizeObserver(()=>fitWorld());observer.observe(view);cleanups.push(()=>observer.disconnect());
  function camera(){world.style.transform='translate('+(-heading)+'%,'+(-tilt)+'%) scale('+zoom+')';const n=nearest();map.querySelectorAll('i').forEach((dot,i)=>dot.classList.toggle('selected',i===n));view.style.setProperty('--yaw',heading+'deg')}
  function step(dir){if(busy||trans.open)return;
   if(dir==='left'||dir==='right'){
    const delta=dir==='left'?-1:1;
    if(hasSpots||inside){heading=Math.max(-40,Math.min(40,heading+delta*7));camera()}
    else{ix=(ix+delta+places.length)%places.length;heading=0;paint()}
   }else if(dir==='forward'){
    if(!hasSpots&&!inside){inside=true;zoom=1.35;heading=tilt=0;paint();return}
    zoom=Math.min(2.65,zoom+.14);camera()
   }else if(dir==='back'){
    if(!hasSpots&&inside&&zoom<=1.36){inside=false;zoom=1.14;heading=tilt=0;paint();return}
    zoom=Math.max(1.03,zoom-.14);camera()
   }
  }
  function select(index=nearest()){if(busy)return;
   if(!hasSpots&&!inside){inside=true;zoom=1.35;heading=tilt=0;paint();return}
   const p=places[index];if(!p)return;
   if(p.id!==r.answer){beep(false);hint.hidden=false;hint.textContent='Try another spot.';void play(rec);later(()=>hint.hidden=true,1800);return}
   busy=true;beep();hint.hidden=false;hint.textContent='✓ Found it!';world.classList.add('found');setStatus('✓ Rescue complete');later(()=>{if(++turn===rounds.length)finish('radio');else round()},1000)
  }
  arena.querySelector('#inspect').onclick=()=>select();arena.querySelector('#hintMap').onclick=()=>{hint.hidden=!hint.hidden;if(!hint.hidden)hint.textContent='Explore the room. Listen to the radio.'};
  view.onpointerdown=e=>{if(e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,heading,tilt,moved:false};view.setPointerCapture(e.pointerId)};
  view.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;if(Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)>5)drag.moved=true;heading=Math.max(-40,Math.min(40,drag.heading-(e.clientX-drag.x)/view.clientWidth*58));tilt=Math.max(-25,Math.min(25,drag.tilt-(e.clientY-drag.y)/view.clientHeight*58));camera()};
  view.onpointerup=view.onpointercancel=()=>{drag=null};
  function release(){clearInterval(moveLoop);moveLoop=0}
  arena.querySelectorAll('[data-move]').forEach(b=>{const dir=b.dataset.move;b.onclick=()=>{if(!b.dataset.held)step(dir);delete b.dataset.held};b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.dataset.held='1';step(dir);release();moveLoop=setInterval(()=>step(dir),180)};b.onpointerup=b.onpointercancel=release});
  const keydirs={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',ArrowUp:'forward',w:'forward',W:'forward',ArrowDown:'back',s:'back',S:'back'};
  const onKey=e=>{if(!active(stamp)||trans.open||!view.isConnected||e.target.closest('input,textarea,select'))return;if(keydirs[e.key]){e.preventDefault();step(keydirs[e.key])}else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();select()}};
  document.addEventListener('keydown',onKey);cleanups.push(()=>{release();document.removeEventListener('keydown',onKey)});
  paint();view.focus({preventScroll:true});
 }
 whenIntro(intro,stamp,round);
};
engines.cafe=(stamp,intro)=>{const orders=(config.games?.cafe?.orders||[]).filter(r=>items.has(r.prompt)&&items.has(r.answer));if(!orders.length)return emptyGame();const arena=content();let turn=0,selected='',busy=false;function round(){const r=orders[turn],opts=fallbackOptions(r.answer,r.options||gameIDs('pairs'),5);busy=false;selected='';arena.innerHTML='<section class="cafe"><div class="customer"><div class="customer-image">'+image(r.portrait||item(r.prompt).image,r.customer||item(r.prompt).speaker||'Customer')+'</div><div class="sheet"><h2>'+esc(r.customer||item(r.prompt).speaker||'Customer')+'</h2><div id="prompt"></div></div></div>'+choices(opts)+'<div class="counterline"><span id="tray">Choose an item.</span><button class="globe" aria-label="Translate selection">'+globeSVG+'</button><button class="primary" id="serve" disabled>Serve ▶</button></div></section>';setProgress(turn+1,orders.length);prompt(cueObj(r.prompt));const serve=arena.querySelector('#serve');arena.querySelector('.counterline .globe').onclick=()=>translate(selected?cueObj(selected):{text:'Choose an item.'});bindChoices(arena,(id,b)=>{if(busy)return;selected=id;arena.querySelectorAll('[data-id]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));arena.querySelector('#tray').textContent=textOf(id);serve.disabled=false;void cue(id)});serve.onclick=()=>{if(busy||!selected)return;if(selected!==r.answer){beep(false);note('Check the order.');void cue(r.prompt);return}busy=true;serve.disabled=true;beep();setStatus('✓ Order served!');const reply=r.reply&&item(r.reply);if(reply)prompt(cueObj(reply.id));later(()=>{if(++turn===orders.length)finish('cafe');else round()},reply?.audio?1600:900)}}
 whenIntro(intro,stamp,round)
};
engines.impostor=(stamp,intro)=>{const rounds=(config.games?.impostor?.rounds||[]).filter(r=>items.has(r.face)&&items.has(r.voice)&&typeof r.same==='boolean');if(!rounds.length)return emptyGame();let turn=0,busy=false;const arena=content();function round(){const r=rounds[turn];busy=false;arena.innerHTML='<section class="detective">'+picture(r.face,false)+'<div class="glass"><h2>Voice check</h2><div id="prompt"></div><div class="answer-row"><button class="primary" id="yes">✓ Yes</button><button class="primary" id="no">✕ No</button></div><div id="identify"></div></div></section>';setProgress(turn+1,rounds.length);const rec=cueObj(r.voice),block=arena.querySelector('#prompt');let reveal=!rec.audio;
 function voicePrompt(){block.innerHTML='<div class="prompt"><p>'+esc(reveal?rec.text:'Listen to the voice.')+'</p>'+controls(rec)+'<button class="tool" id="voiceText" '+(rec.audio?'':'hidden')+'>ABC</button></div>';bindPrompt(block,rec,false);block.querySelector('#voiceText').onclick=()=>{reveal=!reveal;voicePrompt()}}voicePrompt();void play(rec);
 function next(){if(busy)return;busy=true;beep();setStatus('✓ Speaker identified!');later(()=>{if(++turn===rounds.length)finish('impostor');else round()},950)}
 function check(same){if(busy)return;if(same!==r.same){beep(false);note('Listen again.');void cue(r.voice);return}if(same){next();return}const actual=item(r.voice).speaker,opts=validIDs(r.options).filter(id=>id!==r.face);const answer=opts.find(id=>item(id).speaker===actual||item(id).text===actual);if(!answer||opts.length<2){next();return}const box=arena.querySelector('#identify');box.innerHTML='<p>So who is it? <button class="sound" aria-label="Hear instruction">🔊</button><button class="globe" aria-label="Translate">🌐</button></p>'+choices(opts);box.querySelector('.globe').onclick=()=>translate(extraDirections.who);box.querySelector('.sound').onclick=()=>play(extraDirections.who);void play(extraDirections.who);bindChoices(box,(id,b)=>{if(id!==answer){beep(false);note('Try again.');return}b.classList.add('correct');next()})}
 arena.querySelector('#yes').onclick=()=>check(true);arena.querySelector('#no').onclick=()=>check(false)}
 whenIntro(intro,stamp,round)
};
engines.express=(stamp,intro)=>{const pool=gameIDs('express',12);if(pool.length<3)return emptyGame();let turn=0,belt=mix(pool),held=true,busy=false;const arena=content(),claw=window.LMNClaw;function render(){const show=Array.from({length:5},(_,i)=>belt[i%belt.length]);arena.querySelector('.belt').innerHTML=show.map(id=>picture(id,false,false)).join('');arena.querySelector('.belt').children[2].classList.add('prize-center');arena.querySelector('#grab').setAttribute('aria-label','Grab '+textOf(show[2]))}
 function hold(){arena.querySelector('#hold').textContent=held?'▶':'⏸';arena.querySelector('#hold').setAttribute('aria-label',held?'Start automatic movement':'Pause automatic movement')}
 function rotate(dir,manual=false){if(busy||trans.open)return;if(manual){held=true;hold();claw.nudge(arena,-dir)}if(dir>0)belt.push(belt.shift());else belt.unshift(belt.pop());render()}
 function start(){busy=false;setProgress(turn+1,pool.length);arena.innerHTML='<section class="grab prize-machine"><div class="prize-marquee" aria-hidden="true">GRAB IT!</div><div class="glass" id="prompt"></div><div class="factory prize-window">'+claw.rail+'<div class="belt"></div></div><div class="grab-actions prize-controls">'+claw.joystick('<button class="primary" id="left" aria-label="Move prizes left">←</button>','<button class="primary" id="right" aria-label="Move prizes right">→</button>')+'<button class="primary prize-grab" id="grab">Grab!</button><button class="tool prize-hold" id="hold"></button></div></section>';prompt(cueObj(pool[turn]));render();hold();claw.bind(arena,dir=>rotate(dir,true));arena.querySelector('#left').onclick=()=>rotate(1,true);arena.querySelector('#right').onclick=()=>rotate(-1,true);arena.querySelector('#hold').onclick=()=>{if(!busy){held=!held;hold()}};arena.querySelector('#grab').onclick=()=>{if(busy||trans.open)return;busy=true;let correct=belt[2%belt.length]===pool[turn];if(!correct){held=true;hold()}claw.drop(arena,correct);later(()=>{if(correct){beep();setStatus('✓ '+textOf(pool[turn]));later(()=>{if(++turn===pool.length)finish('express');else start()},260)}else{beep(false);setStatus('Try the arrows.');claw.nudge(arena,-1);arena.querySelector('.prize-window').classList.remove('prize-miss');busy=false}},matchMedia('(prefers-reduced-motion: reduce)').matches?100:1100)}}
 whenIntro(intro,stamp,()=>{start();loop(()=>{if(!held)rotate(1)},3000)})
};
async function hydrateU1(cfg){
 const packed=lesson>=5,base=packed?'/unit1-decks/arrival/':'/unit1-decks/u1l'+lesson+'/', module=packed?base+'lesson'+lesson+'.js?v=scene1':base+'content.js?v=2';
 const {default:pack}=await import(module);
 if(!pack?.data||Number(pack.data.lesson)!==lesson)throw Error('Lesson media mismatch.');
 const pools=new Map(),cache=new Map(),types={mp3:'audio/mpeg',webp:'image/webp',png:'image/png',jpg:'image/jpeg',wav:'audio/wav'};
 function part(ref){let v=ref.slice('u1media:'.length).split(':').reduce((o,k)=>o?.[k],pack);if(typeof v==='string'&&Object.hasOwn(pack.assets||{},v))v=pack.assets[v];return v}
 const minimum=new Map();
 function gather(value){if(typeof value==='string'&&value.startsWith('u1media:')){const v=part(value);if(Array.isArray(v)&&v.length===4){const [name,offset,length]=v;minimum.set(name,Math.max(minimum.get(name)||0,offset+length))}}else if(Array.isArray(value))value.forEach(gather);else if(value&&typeof value==='object')Object.values(value).forEach(gather)}
 gather(cfg);
 async function read(file){if(typeof file!=='string'||!/^[A-Za-z0-9][A-Za-z0-9._-]*\.bin$/.test(file))throw Error('Invalid media file');for(let i=0;i<2;i++){let response;try{response=await fetch(base+encodeURIComponent(file)+'?v=arrival1',{credentials:'same-origin',cache:i?'reload':'default'});if(!response.ok)throw Error('Media unavailable');const bytes=await response.arrayBuffer();if(bytes.byteLength<(minimum.get(file)||0))throw Error('Incomplete media');return bytes}catch(e){if(i||response?.headers.has('Retry-After')||(response&&!response.ok&&![408,500,502,503,504].includes(response.status)))throw e;await new Promise(r=>setTimeout(r,350))}}}
 async function resolve(value){
  if(typeof value==='string'&&value.startsWith('u1media:')){
   const v=part(value);if(typeof v==='string')return v;if(!Array.isArray(v)||v.length!==4)return '';
   const [file,start,length,ext]=v;if(!Number.isInteger(start)||start<0||!Number.isInteger(length)||length<1||!types[ext])return '';
   const tag=file+'@'+start+'@'+length;
   if(!cache.has(tag))cache.set(tag,(async()=>{try{if(!pools.has(file))pools.set(file,read(file));const bytes=await pools.get(file);if(start+length>bytes.byteLength)return '';return URL.createObjectURL(new Blob([new Uint8Array(bytes,start,length)],{type:types[ext]}))}catch{return ''}})());
   return cache.get(tag)
  }
  if(Array.isArray(value))return Promise.all(value.map(resolve));
  if(value&&typeof value==='object')return Object.fromEntries(await Promise.all(Object.entries(value).map(async ([k,v])=>[k,await resolve(v)])));
  return value
 }
 return resolve(cfg)
}
async function loadConfig(){
 if(![1,2].includes(unit)||!Number.isInteger(lesson)||lesson<1||lesson>(unit===1?15:12))throw Error('Choose a valid lesson.');
 if(unit===2&&lesson===8){const p=new URLSearchParams(location.search);location.replace('/unit2-play/u2l8/index.html?'+p);return}
 const r=await fetch('config/u'+unit+'l'+lesson+'.json',{credentials:'same-origin'});if(!r.ok)throw Error('Lesson games are not available.');let cfg=await r.json();if(Number(cfg.unit)!==unit||Number(cfg.lesson)!==lesson)throw Error('Lesson configuration mismatch.');
 if(unit===1&&JSON.stringify(cfg).includes('u1media:'))cfg=await hydrateU1(cfg);
 if(unit===2&&JSON.stringify(cfg).includes('u2media:')){
  if(!window.Unit2Media)await new Promise((res,rej)=>{const s=document.createElement('script');s.src='/unit2-manga/media.js';s.onload=res;s.onerror=rej;document.head.append(s)});
  const media=await window.Unit2Media.load(lesson);
  const resolve=x=>{if(typeof x==='string'&&x.startsWith('u2media:')){const result=x.slice(8).split(':').reduce((o,k)=>o?.[k],media);return typeof result==='string'?result:''}if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));return x};cfg=resolve(cfg);
 }
 config=cfg;items=new Map((config.items||[]).filter(x=>x?.id&&x?.text).map(x=>[x.id,x]));if(items.size<2)throw Error('This lesson does not yet have enough practice items.');enterPicker();
 try{if(parent!==self)parent.LmnShortcutFrame?.ready(window)}catch{}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&game&&!trans.open){e.preventDefault();enterPicker(true)}});
window.addEventListener('pagehide',clean);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAudio()});
loadConfig().catch(e=>{app.innerHTML='<div class="loading"><h2>'+esc(e.message)+'</h2><button class="primary">← Lesson</button></div>';app.querySelector('button').onclick=returnLesson});
