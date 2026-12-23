/* Shared lesson-configured Play & Learn arcade. No grading or assessment writes. */
const app=document.querySelector('#app'),notice=document.querySelector('#notice'),q=new URLSearchParams(location.search),unit=Number(q.get('unit')),lesson=Number(q.get('lesson'));
const gameNames={pairs:'Concentration',vanish:'The Disappearing Act',sleuth:'Undercover Classmate',manga:'Manga Madness',beat:'Beat the Bell',escape:'The Great LMN Escape',radio:'Walkie-Talkie Rescue',cafe:'The LMN Café',impostor:'Spot the Impostor',express:'Grab It'};
const ids=Object.keys(gameNames),colors=['#58ead1','#ffd546','#6bcbff','#ff9775','#fd99c9','#c7aaff'];
const directions={picker:{text:'Play and learn! Choose a game.',audio:'/unit2-play/u2l8/picker-intro.mp3'},pairs:{text:'Which pictures match the words?',audio:'audio/pairs.mp3'},vanish:{text:'Pay attention. What goes away?',audio:'audio/vanish.mp3'},sleuth:{text:'Who is it? Cross out the people who are not talking.',audio:'audio/sleuth.mp3'},manga:{text:'Who says this? Put the words with the picture.',audio:'audio/manga.mp3'},beat:{text:'Click on the correct picture when you see the star.',audio:'audio/beat.mp3'},escape:{text:'Listen to the clues. Find the answers. Unlock the code.',audio:'audio/escape-intro.mp3'},radio:{text:'Move through the rooms. Listen. Find what you hear.',audio:'audio/rescue-intro.mp3'},cafe:{text:'Listen to the customer. Choose the item. Serve it.',audio:'audio/cafe-intro.mp3'},impostor:{text:'Is this the person speaking? Yes or no?',audio:'audio/impostor.mp3'},express:{text:'Listen and grab the right one.',audio:'audio/express.mp3'}};
const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const uniq=a=>[...new Set(a)],mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const n=Math.floor(Math.random()*(i+1));[a[i],a[n]]=[a[n],a[i]]}return a};
const globeSVG='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.2" ry="9.6"/><path d="M3.2 8.2h17.6M3.2 15.8h17.6"/></svg>';
const soundSVG='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 4q8 8 0 16"/></svg>';
let config,items=new Map(),game='',completed=new Set(),serial=0,cleanups=[],modelAudio=null,speechAudio=null,abortTranslation=null,noticeTimer,ctx,pmLocked=false,selection='',translationClip='',parentCtx;
try{if(parent!==self)parentCtx=parent.LmnShortcutFrame?.context(window)}catch{}
function locale(){let lng=q.get('lmnLang')||parentCtx?.lang||parentCtx?.language||parentCtx?.lmnLang;try{lng=lng||sessionStorage.getItem('lmn.study-language.v1.'+(q.get('from')==='demo'?'preview':'code'))||localStorage.getItem('lmnLang')}catch{}return /^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,4}$/i.test(lng||'')?lng:''}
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
function audioPlay(url){return new Promise(resolve=>{url=safeURL(url);if(!url)return resolve(false);if(modelAudio)modelAudio.pause();const a=modelAudio=new Audio(url);let done=false,timer;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);a.onended=a.onerror=a.onpause=null;if(modelAudio===a)modelAudio=null;resolve(ok)};a.onended=()=>finish(true);a.onerror=()=>finish(false);a.onpause=()=>finish(false);const started=performance.now();let lastTime=0;function timeout(){if(done)return;const d=a.duration,t=a.currentTime;if(!a.paused&&t>lastTime+0.05&&Number.isFinite(d)&&d>t+0.1&&performance.now()-started<90000){lastTime=t;timer=setTimeout(timeout,Math.min(10000,Math.max(1000,(d-t)*1000+2000)));return}a.pause();finish(false)}timer=setTimeout(timeout,18000);a.play().catch(()=>finish(false))})}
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
function bindPrompt(node,record,auto=false){if(!node)return;const sound=node.querySelector('.sound'),g=node.querySelector('.globe');if(sound)sound.onclick=()=>{stopAudio();void play(record)};if(g)g.onclick=()=>void translate(record);if(auto&&record.audio)void play(record)}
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
function enterPicker(focus=false){clean();game='';const c=config.scene||{},dir=directionObj('picker');app.innerHTML='<section class="home"><header class="bar"><div class="brand">PLAY <b>AND</b> LEARN!</div><div class="top-tools"><span class="counter">★ '+completed.size+' / 10</span><button class="tool" id="return">← <span class="label">Lesson</span></button></div></header><div class="hero"><div class="hero-art">'+image(c.hero||c.background,config.title)+'</div><div class="headline"><small>UNIT '+unit+' · LESSON '+lesson+'</small><h1>PLAY AND <em>LEARN!</em></h1></div></div><div class="rack"><div class="subhead"><div id="pickerDir">'+directionHTML(dir)+'</div><h2>'+esc(config.title)+'</h2></div><div class="posters">'+ids.map((key,i)=>'<button class="poster" data-game="'+key+'" style="--pop:'+colors[i%6]+'"><div class="posterArt">'+image(cover(key),gameNames[key])+'<b>'+String(i+1).padStart(2,'0')+'</b>'+(completed.has(key)?'<span class="star">★</span>':'')+'</div><div class="posterFoot"><strong>'+esc(gameNames[key])+'</strong><span>▶</span></div></button>').join('')+'</div></div></section>';
 document.querySelector('#return').onclick=returnLesson;bindPrompt(document.querySelector('#pickerDir'),dir,!focus);
 app.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>{if(b.dataset.game==='pairs'&&pmLocked){note('Finish another game to unlock Concentration.');return}launch(b.dataset.game)});
 if(focus)app.querySelector('[data-game="'+esc(selection)+'"]')?.focus({preventScroll:true});
}
function startStage(k){clean();game=k;selection=k;const dir=directionObj(k),bg=safeURL(art(k));app.innerHTML='<section class="stage"><header class="bar game-head"><button class="tool" id="back" aria-label="Back to arcade">← <span class="label">Arcade</span></button><div class="name"><small>UNIT '+unit+' · LESSON '+lesson+'</small><h1>'+esc(gameNames[k])+'</h1></div><button class="tool" id="restart" aria-label="Restart">↻</button></header><div class="instruction"><div id="gameDir">'+directionHTML(dir)+'</div><span class="progress"></span></div><div class="arena"></div><footer class="foot"><div class="feedback" role="status"></div></footer></section>';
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
  arena.innerHTML='<div class="sheet intro-standby"><span class="intro-play" aria-hidden="true">▶</span><button class="primary" aria-label="Start the game">▶ Start</button></div>';
  arena.querySelector('button').onclick=()=>{stopAudio();begin()};
 }
 let lastIntroTime=0,lastIntroAudio=null;function guard(){if(begun||!active(stamp))return;if(trans.open){begin();return}const a=modelAudio;if(a!==lastIntroAudio){lastIntroAudio=a;lastIntroTime=0}if(a&&!a.paused&&a.currentTime>lastIntroTime+0.05&&!a.ended){lastIntroTime=a.currentTime;later(guard,4000);return}stopAudio();begin()}later(guard,9000);
 Promise.resolve(p).finally(begin)
}
const engines={};
engines.pairs=(stamp,intro)=>{
 const pairs=gameIDs('pairs',12);if(pairs.length<2)return emptyGame();
 const cards=mix(pairs.flatMap(id=>[{id,art:true},{id,art:false}]));let first=-1,busy=false,left=30,matched=new Set(),peek=true;
 const arena=content();arena.innerHTML='<section class="memory"><div class="pm-board"></div><aside class="pm-side"><div class="glass"><h2 id="pairScore">0 / '+pairs.length+' pairs</h2><p id="tries">30 tries left</p></div><button class="primary" id="peek">👁 Peek</button></aside></section>';
 const board=arena.querySelector('.pm-board'),open=new Set();board.innerHTML=cards.map((c,i)=>'<button class="flip" data-card="'+i+'" aria-label="Turn over '+(i+1)+'">'+(c.art?'▧':'≡')+'</button>').join('');
 const btns=[...board.children];const draw=(i,up)=>{const b=btns[i],c=cards[i],matchedNow=matched.has(c.id);b.classList.toggle('open',up);b.classList.toggle('match',matchedNow);b.innerHTML=up?(c.art?image(item(c.id).image,item(c.id).alt||item(c.id).text):esc(item(c.id).text)):(c.art?'▧':'≡');b.setAttribute('aria-label',up?(matchedNow?'Matched: ':'')+textOf(c.id):'Turn over '+(i+1));if(up)open.add(i);else open.delete(i)};
 function summary(){arena.querySelector('#pairScore').textContent=matched.size+' / '+pairs.length+' pairs';arena.querySelector('#tries').textContent=left+' tries left';setProgress(matched.size,pairs.length)}
 summary();
 arena.querySelector('#peek').onclick=()=>{if(busy||!peek)return;peek=false;busy=true;btns.forEach((_,i)=>draw(i,true));arena.querySelector('#peek').disabled=true;setStatus('Remember the pairs!');later(()=>{btns.forEach((_,i)=>draw(i,matched.has(cards[i].id)));busy=false;open.clear();setStatus('')},8000)};
 btns.forEach((b,i)=>b.onclick=()=>{if(busy)return;const c=cards[i];void cue(c.id);if(open.has(i)||matched.has(c.id))return;draw(i,true);if(first<0){first=i;return}const a=first;first=-1;if(cards[a].id===c.id){matched.add(c.id);draw(a,true);draw(i,true);beep();summary();if(matched.size===pairs.length)later(()=>finish('pairs'),700)}else{busy=true;left--;summary();beep(false);later(()=>{draw(a,false);draw(i,false);busy=false;if(!left){pmLocked=true;arena.innerHTML='<section class="sheet win"><h2>Out of tries</h2><p>Finish another game to unlock Concentration.</p><button class="primary">Arcade</button></section>';arena.querySelector('button').onclick=()=>enterPicker(true)}},900)}});
};
engines.vanish=(stamp,intro)=>{const pool=gameIDs('vanish',10);if(pool.length<3)return emptyGame();let turn=0,limit=Math.min(4,pool.length);const arena=content();function round(){const list=mix(pool).slice(0,Math.min(5,pool.length)),missing=list[(Math.random()*list.length)|0];let observing=true,held=false,busy=false,count=10,tick=0,chosen='';arena.innerHTML='<section class="vanish"><div class="timer"><b id="clock">10</b><span>Remember the pictures</span><button class="tool" id="hold">⏸</button><button class="primary" id="ready">I’m ready ▶</button></div><div class="rack-items" style="--cols:'+list.length+'">'+list.map(id=>picture(id)).join('')+'</div><div id="answer"></div></section>';setProgress(turn+1,limit);bindChoices(arena.querySelector('.rack-items'),id=>cue(id));const hide=()=>{if(!observing)return;observing=false;clearInterval(tick);const rack=arena.querySelector('.rack-items');rack.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.dataset.id===missing){b.disabled=false;b.className='picture gone';b.innerHTML='?';b.setAttribute('aria-label','Missing item');b.onclick=check;b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();check()}}});arena.querySelector('.timer').innerHTML='<b>What goes away?</b><button class="globe" aria-label="Translate question">'+globeSVG+'</button>';arena.querySelector('.timer .globe').onclick=()=>translate(directionObj('vanish'));const row=arena.querySelector('#answer');row.innerHTML='<div class="answer-row">'+mix(list).map(id=>'<button class="choice" draggable="true" data-word="'+esc(id)+'">'+esc(textOf(id))+'</button>').join('')+'</div>';row.querySelectorAll('button').forEach(b=>{b.onclick=()=>{chosen=b.dataset.word;row.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));void cue(chosen)};b.ondragstart=e=>{chosen=b.dataset.word;e.dataTransfer.setData('text/plain',chosen);void cue(chosen)}});setStatus('Tap a word, then the missing picture.');};
 function check(){if(!chosen||busy)return;if(chosen!==missing){beep(false);note('Try again.');return}busy=true;beep();arena.querySelector('.gone').innerHTML=image(item(missing).image,textOf(missing))+'<b>'+esc(textOf(missing))+'</b>';void cue(missing);setStatus('✓ Found it!');later(()=>{if(++turn===limit)finish('vanish');else round()},1000)}
 arena.querySelector('#hold').onclick=()=>{held=!held;arena.querySelector('#hold').textContent=held?'▶':'⏸'};arena.querySelector('#ready').onclick=hide;tick=setInterval(()=>{if(active(stamp)&&observing&&!held&&!trans.open){count--;arena.querySelector('#clock').textContent=count;if(count<=0)hide()}},1000);cleanups.push(()=>clearInterval(tick))}
 whenIntro(intro,stamp,round)
};
engines.sleuth=(stamp,intro)=>{let rounds=(config.games?.sleuth?.rounds||[]).filter(r=>items.has(r.answer)&&validIDs(r.options).length>=2&&Array.isArray(r.clues)&&r.clues.length);if(!rounds.length)return emptyGame();let turn=0;const arena=content();function round(){const r=rounds[turn],opts=mix(uniq([r.answer,...validIDs(r.options)]).slice(0,4)),clues=r.clues.filter(Boolean);let ix=0,crossed=new Set(),done=false;arena.innerHTML='<section class="case"><aside class="glass"><h2>Case '+String(turn+1).padStart(2,'0')+'</h2><div id="prompt"></div><div class="answer-row"><button class="tool" id="prev">←</button><span id="clueCount"></span><button class="tool" id="nextClue">→</button></div><button class="primary" id="check">✓ Check</button><button class="tool" id="clear">↻ Clear</button></aside><div class="case-cards">'+opts.map(id=>picture(id)).join('')+'</div></section>';setProgress(turn+1,rounds.length);
 function read(){prompt(cueObj(clues[ix]));arena.querySelector('#clueCount').textContent=(ix+1)+' / '+clues.length;arena.querySelector('#prev').disabled=ix===0;arena.querySelector('#nextClue').disabled=ix===clues.length-1}
 const summary=()=>{arena.querySelectorAll('.case-cards button').forEach(b=>{b.classList.toggle('crossed',crossed.has(b.dataset.id));b.setAttribute('aria-pressed',String(crossed.has(b.dataset.id)))});arena.querySelector('#check').disabled=crossed.size!==opts.length-1};bindChoices(arena.querySelector('.case-cards'),(id)=>{if(done)return;if(crossed.has(id))crossed.delete(id);else if(crossed.size<opts.length-1)crossed.add(id);summary()});arena.querySelector('#prev').onclick=()=>{if(ix>0){ix--;read()}};arena.querySelector('#nextClue').onclick=()=>{if(ix<clues.length-1){ix++;read()}};arena.querySelector('#clear').onclick=()=>{crossed.clear();summary()};arena.querySelector('#check').onclick=()=>{if(done)return;if(crossed.has(r.answer)){beep(false);crossed.clear();ix=(ix+1)%clues.length;summary();read();note('Try another clue.');return}done=true;beep();setStatus('✓ Case closed!');later(()=>{if(++turn===rounds.length)finish('sleuth');else round()},1100)};summary();read()}
 whenIntro(intro,stamp,round)
};
engines.manga=(stamp,intro)=>{const rounds=(config.games?.manga?.rounds||[]).filter(r=>items.has(r.line)).slice(0,6);if(rounds.length<2)return emptyGame();let chosen='',done=new Set();const arena=content();arena.innerHTML='<section class="manga"><div class="comic">'+rounds.map((r,i)=>'<article class="panel">'+image(r.image||item(r.line).image,r.alt||r.speaker||textOf(r.line))+'<span class="speaker">'+esc(r.speaker||item(r.line).speaker||('Panel '+(i+1)))+'</span><button class="bubble" data-bubble="'+i+'" aria-label="Speech bubble '+(i+1)+'">•••</button></article>').join('')+'</div><aside class="bank sheet"><p>Match the words to the picture. <button class="sound" aria-label="Hear instructions">'+soundSVG+'</button><button class="globe" aria-label="Translate instructions">'+globeSVG+'</button></p>'+mix(rounds.map(r=>r.line)).map(id=>'<button class="choice" draggable="true" data-line="'+esc(id)+'">🔊 '+esc(textOf(id))+'</button>').join('')+'</aside></section>';
 const bank=arena.querySelector('.bank'),bubbles=[...arena.querySelectorAll('.bubble')];bank.querySelector('.globe').onclick=()=>translate(extraDirections.manga);bank.querySelector('.sound').onclick=()=>play(extraDirections.manga);setProgress(0,rounds.length);
 function select(id){chosen=id;void cue(id);bank.querySelectorAll('[data-line]').forEach(b=>b.classList.toggle('active',b.dataset.line===id));bubbles.forEach(b=>b.classList.toggle('ready',!done.has(Number(b.dataset.bubble))))}
 function put(i){if(done.has(i)){void cue(rounds[i].line);return}if(!chosen)return;if(chosen!==rounds[i].line){beep(false);note('Try another bubble.');return}done.add(i);beep();bubbles[i].textContent=textOf(chosen);bubbles[i].classList.add('filled');bank.querySelector('[data-line="'+CSS.escape(chosen)+'"]')?.remove();chosen='';bubbles.forEach(b=>b.classList.remove('ready'));setProgress(done.size,rounds.length);if(done.size===rounds.length)later(()=>finish('manga'),850)}
 bank.querySelectorAll('[data-line]').forEach(b=>{b.onclick=()=>select(b.dataset.line);b.ondragstart=e=>{select(b.dataset.line);e.dataTransfer.setData('text/plain',b.dataset.line)}});bubbles.forEach((b,i)=>{b.onclick=()=>put(i);b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();put(i)}})
};
engines.beat=(stamp,intro)=>{const pool=gameIDs('beat',24);if(pool.length<2)return emptyGame();let turn=0,free=matchMedia('(prefers-reduced-motion:reduce)').matches,busy=false,clock=performance.now(),hit=false;const arena=content();function round(){const answer=pool[turn],opts=fallbackOptions(answer,pool,4);busy=false;clock=performance.now();arena.innerHTML='<section class="beat"><div class="glass"><div id="prompt" style="flex:1"></div><button id="free" class="tool" aria-pressed="'+free+'">'+(free?'▶ Beat':'⏸ Free play')+'</button></div><div class="rhythm"><i>1</i><i>2</i><i>3</i><i>★</i><span class="needle"></span></div>'+choices(opts)+'</section>';setProgress(turn+1,pool.length);prompt(cueObj(answer));arena.querySelector('#free').onclick=()=>{free=!free;arena.querySelector('#free').setAttribute('aria-pressed',String(free));arena.querySelector('#free').textContent=free?'▶ Beat':'⏸ Free play'};bindChoices(arena,(id,b)=>{if(busy)return;if(id!==answer){beep(false);note('Listen again.');void cue(answer);return}busy=true;beep();b.classList.add('correct');setStatus(hit&&!free?'★ On the beat!':'✓ Correct!');later(()=>{if(++turn===pool.length)finish('beat');else round()},1000)})}
 whenIntro(intro,stamp,()=>{round();loop(()=>{if(busy||trans.open)return;const bar=arena.querySelector('.rhythm');if(!bar)return;const phase=free?3:((performance.now()-clock)/630)%4;bar.querySelector('.needle').style.left=(phase*25)+'%';hit=phase>=2.65&&phase<=3.55;bar.classList.toggle('hit',hit)},50)})
};
engines.escape=(stamp,intro)=>{const g=config.games?.escape||{},clues=(g.clues||[]).filter(r=>items.has(r.answer)&&items.has(r.prompt)).slice(0,4);if(!clues.length)return emptyGame();const code=String(g.code||textOf(clues.at(-1).answer)).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,12);let turn=0,typed='',busy=false;const arena=content();function round(){const final=turn===clues.length,r=clues[Math.min(turn,clues.length-1)],opts=fallbackOptions(r.answer,r.options||gameIDs('pairs'),3);busy=false;arena.innerHTML='<section class="escape"><div class="scene">'+image(config.scene?.background||config.scene?.hero,config.title)+'</div><div class="safe glass"><div class="locks">'+Array.from({length:clues.length+1},(_,i)=>'<span class="'+(i<turn?'ok':'')+'">'+(i<turn?'✓':'🔒')+'</span>').join('')+'</div><div id="prompt"></div>'+(final?'<div class="code">'+Array.from(code).map(()=>'<span></span>').join('')+'</div><div class="letter-keys">'+mix(Array.from(code)).map((l,i)=>'<button class="choice" data-letter="'+esc(l)+'" data-i="'+i+'">'+esc(l)+'</button>').join('')+'</div><button class="tool" id="hint">👁 Show word</button>':choices(opts))+'</div></section>';setProgress(turn+1,clues.length+1);
 if(!final){prompt(cueObj(r.prompt));bindChoices(arena,(id,b)=>{if(busy)return;if(id!==r.answer){note('Try another answer.');beep(false);return}busy=true;b.classList.add('correct');beep();later(()=>{turn++;round()},750)})}else{const rec=extraDirections.spell;prompt(rec,true);arena.querySelector('#hint').onclick=()=>{setStatus(code);void cue(r.answer)};if(!code)return finish('escape');arena.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>{if(busy)return;if(b.dataset.letter!==code[typed.length]){beep(false);note('Try another letter.');return}b.disabled=true;typed+=b.dataset.letter;arena.querySelectorAll('.code span').forEach((s,i)=>s.textContent=typed[i]||'');beep();if(typed===code){busy=true;later(()=>finish('escape'),750)}})}
 }whenIntro(intro,stamp,round)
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
engines.cafe=(stamp,intro)=>{const orders=(config.games?.cafe?.orders||[]).filter(r=>items.has(r.prompt)&&items.has(r.answer));if(!orders.length)return emptyGame();const arena=content();let turn=0,selected='',busy=false;function round(){const r=orders[turn],opts=fallbackOptions(r.answer,r.options||gameIDs('pairs'),5);busy=false;selected='';arena.innerHTML='<section class="cafe"><div class="customer"><div class="customer-image">'+image(r.portrait||item(r.prompt).image,r.customer||item(r.prompt).speaker||'Customer')+'</div><div class="sheet"><h2>'+esc(r.customer||item(r.prompt).speaker||'Customer')+'</h2><div id="prompt"></div></div></div>'+choices(opts)+'<div class="counterline"><span id="tray">Choose an item.</span><button class="primary" id="serve" disabled>Serve ▶</button></div></section>';setProgress(turn+1,orders.length);prompt(cueObj(r.prompt));const serve=arena.querySelector('#serve');bindChoices(arena,(id,b)=>{if(busy)return;selected=id;arena.querySelectorAll('[data-id]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));arena.querySelector('#tray').textContent=textOf(id);serve.disabled=false;void cue(id)});serve.onclick=()=>{if(busy||!selected)return;if(selected!==r.answer){beep(false);note('Check the order.');void cue(r.prompt);return}busy=true;serve.disabled=true;beep();setStatus('✓ Order served!');const reply=r.reply&&item(r.reply);if(reply)prompt(cueObj(reply.id));later(()=>{if(++turn===orders.length)finish('cafe');else round()},reply?.audio?1600:900)}}
 whenIntro(intro,stamp,round)
};
engines.impostor=(stamp,intro)=>{const rounds=(config.games?.impostor?.rounds||[]).filter(r=>items.has(r.face)&&items.has(r.voice)&&typeof r.same==='boolean');if(!rounds.length)return emptyGame();let turn=0,busy=false;const arena=content();function round(){const r=rounds[turn];busy=false;arena.innerHTML='<section class="detective">'+picture(r.face,false)+'<div class="glass"><h2>Voice check</h2><div id="prompt"></div><div class="answer-row"><button class="primary" id="yes">✓ Yes</button><button class="primary" id="no">✕ No</button></div><div id="identify"></div></div></section>';setProgress(turn+1,rounds.length);const rec=cueObj(r.voice),block=arena.querySelector('#prompt');let reveal=!rec.audio;
 function voicePrompt(){block.innerHTML='<div class="prompt"><p>'+esc(reveal?rec.text:'Listen to the voice.')+'</p>'+controls(rec)+'<button class="tool" id="voiceText" '+(rec.audio?'':'hidden')+'>ABC</button></div>';bindPrompt(block,rec,false);block.querySelector('#voiceText').onclick=()=>{reveal=!reveal;voicePrompt()}}voicePrompt();void play(rec);
 function next(){if(busy)return;busy=true;beep();setStatus('✓ Speaker identified!');later(()=>{if(++turn===rounds.length)finish('impostor');else round()},950)}
 function check(same){if(busy)return;if(same!==r.same){beep(false);note('Listen again.');void cue(r.voice);return}if(same){next();return}const actual=item(r.voice).speaker,opts=validIDs(r.options).filter(id=>id!==r.face);const answer=opts.find(id=>item(id).speaker===actual||item(id).text===actual);if(!answer||opts.length<2){next();return}const box=arena.querySelector('#identify');box.innerHTML='<p>So who is it? <button class="sound" aria-label="Hear instruction">🔊</button><button class="globe" aria-label="Translate">🌐</button></p>'+choices(opts);box.querySelector('.globe').onclick=()=>translate(extraDirections.who);box.querySelector('.sound').onclick=()=>play(extraDirections.who);void play(extraDirections.who);bindChoices(box,(id,b)=>{if(id!==answer){beep(false);note('Try again.');return}b.classList.add('correct');next()})}
 arena.querySelector('#yes').onclick=()=>check(true);arena.querySelector('#no').onclick=()=>check(false)}
 whenIntro(intro,stamp,round)
};
engines.express=(stamp,intro)=>{const pool=gameIDs('express',12);if(pool.length<3)return emptyGame();let turn=0,belt=mix(pool),held=matchMedia('(prefers-reduced-motion:reduce)').matches,busy=false;const arena=content();function render(){const show=Array.from({length:5},(_,i)=>belt[i%belt.length]);arena.querySelector('.belt').innerHTML=show.map(id=>picture(id,false,false)).join('');arena.querySelector('#grab').setAttribute('aria-label','Grab '+textOf(show[2]))}
 function rotate(dir){if(busy||trans.open)return;if(dir>0)belt.push(belt.shift());else belt.unshift(belt.pop());render()}
 function start(){busy=false;setProgress(turn+1,pool.length);arena.innerHTML='<section class="grab"><div class="glass" id="prompt"></div><div class="factory"><span class="claw">⤓</span><div class="belt"></div></div><div class="grab-actions"><button class="primary" id="left" aria-label="Move belt left">←</button><button class="primary" id="grab">Grab!</button><button class="primary" id="right" aria-label="Move belt right">→</button><button class="tool" id="hold">'+(held?'▶':'⏸')+'</button></div></section>';prompt(cueObj(pool[turn]));render();arena.querySelector('#left').onclick=()=>{held=true;arena.querySelector('#hold').textContent='▶';rotate(1)};arena.querySelector('#right').onclick=()=>{held=true;arena.querySelector('#hold').textContent='▶';rotate(-1)};arena.querySelector('#hold').onclick=()=>{held=!held;arena.querySelector('#hold').textContent=held?'▶':'⏸'};arena.querySelector('#grab').onclick=()=>{if(busy)return;if(belt[2%belt.length]!==pool[turn]){held=true;arena.querySelector('#hold').textContent='▶';beep(false);note('Try the arrows.');return}busy=true;beep();setStatus('✓ '+textOf(pool[turn]));later(()=>{if(++turn===pool.length)finish('express');else start()},850)}}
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
