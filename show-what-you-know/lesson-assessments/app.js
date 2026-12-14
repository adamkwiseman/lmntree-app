(() => {
'use strict';
const main=document.querySelector('#app'), select=document.querySelector('#lang'), message=document.querySelector('#translation');
const qp=new URLSearchParams(location.search);
const params={unit:Number(qp.get('unit')),lesson:Number(qp.get('lesson'))};
const qUnit=/^[12]$/.test(qp.get('unit')||'')&&/^\d{1,2}$/.test(qp.get('lesson')||'');
const langConfig=window.NorthlineSiteTranslation;
const spokenPilot=window.LmnSpokenPilot;
const gameBase='../unit-2/lesson-1/orbit-cup/games/orbit.html?v=arrow-keys';
const sections=['Listen and choose','Look and choose','English in context'];
const directions=['Listen to the English. Choose the picture that matches.','Look at each picture. Choose the English that matches.','Listen or read. Choose the best answer for each situation.'];
const repeatedDirections=new Set([
 'Look at the picture. Choose the line that matches.',
 'Look at the picture. Choose the best answer.',
 'Which words match the picture?',
 'Choose the word for the picture.',
 'Choose the words for the picture.'
]);
const audio=new Audio(), synth=window.speechSynthesis;let audioTurn=0, speaking=null, pendingDirections=null;let finalBreak=false, activeMatch=null, currentAbort=null, frame=null, card=null, bank=null, queue=[], section=1, attempts=new Map(), points=new Map(), seen=new Set(), misses=[], running=false, mode='wait', first=false, continuation=null, feedback=false;
function h(tag,attrs={},...kids){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='onClick')n.addEventListener('click',v);else if(k==='class')n.className=v;else if(k==='text')n.textContent=v;else if(v!==null&&v!==undefined)n.setAttribute(k,String(v));}for(const child of kids.flat())if(child!=null)n.append(child instanceof Node?child:document.createTextNode(String(child)));return n;}
function button(label,fn, cls='',extra={}){return h('button',{type:'button',class:cls,onClick:fn,...extra},label);}
function say(url,unavailable){if(!url)return;stopAudio();const turn=audioTurn;audio.src=url;audio.play().catch(e=>{if(turn===audioTurn&&e?.name!=='AbortError')unavailable?.();});}
function readQuestion(q,link){
 const retry=()=>{link.title='Audio did not play. Try pressing Listen again.';};
 const url=asset('audio',q.audio);
 if(url){say(url,retry);return;}
 speakText(q.prompt,ok=>{if(!ok)retry();});
}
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
 stopAudio();if(!synth||!window.SpeechSynthesisUtterance){done?.(false);return;}
 const line=new SpeechSynthesisUtterance(text);line.lang='en-CA';line.rate=.91;
 const voices=synth.getVoices();
 line.voice=voices.find(v=>v.localService&&v.lang.toLowerCase()==='en-ca')||voices.find(v=>v.localService&&v.lang.toLowerCase()==='en-us')||voices.find(v=>v.localService&&/^en(?:-|$)/i.test(v.lang))||null;
 speaking=line;
 const finish=(ok,cancel=false)=>{if(speaking!==line)return;clearTimeout(timer);speaking=null;if(cancel)synth.cancel();done?.(ok);};
 const timer=maxWait?setTimeout(()=>finish(false,true),maxWait):null;
 line.onend=()=>finish(true);line.onerror=()=>finish(false);
 try{synth.speak(line);}catch{finish(false);}
}
function stopAudio(){stopBoardRecording();audioTurn++;audio.pause();audio.removeAttribute('src');audio.load();if(speaking){speaking=null;synth?.cancel();}if(currentAbort){currentAbort.abort();currentAbort=null;}}
function set(page,focus=true){stopAudio();message.hidden=true;main.replaceChildren(page);if(focus)main.querySelector('h1,h2')?.focus({preventScroll:true});scrollTo(0,0);}
function heading(n,txt){return h(n,{tabindex:-1},txt);}
if(langConfig?.langs&&langConfig?.endpoint){
 for(const {code,label} of spokenPilot?.extend(langConfig.langs)||langConfig.langs)select.append(new Option(label,code));
 let stored='';try{stored=localStorage.getItem('lmnLang')||'';}catch{}
 const pref=qp.get('lmnLang')||stored;
 select.value=(spokenPilot?.extend(langConfig.langs)||langConfig.langs).find(x=>x.code.toLowerCase()===pref.toLowerCase())?.code||'';
 select.addEventListener('change',()=>{try{localStorage.setItem('lmnLang',select.value);}catch{}stopAudio();message.hidden=true;main.querySelectorAll("[data-translation-play]").forEach(b=>b.hidden=!select.value);});
 document.querySelector('#langLabel').hidden=false;
}
function translation(text){
 if(!langConfig?.endpoint)return null;
 const playButton=button('',async()=>{
  const lang=select.value;if(!lang){select.focus();return;}
  stopAudio();const controller=new AbortController();currentAbort=controller;const t=setTimeout(()=>controller.abort(),spokenPilot?.use(lang)?17000:8000);
  message.textContent='Loading translation…';message.hidden=false;
  try{
   if(spokenPilot?.use(lang)){
     const result=await spokenPilot.resolve(text,lang);
     if(currentAbort!==controller||controller.signal.aborted)return;
     message.lang=spokenPilot.locale(lang);
     message.dir='auto';
     message.textContent=result.text?[result.text,result.notice].filter(Boolean).join(' · '):result.notice;
     if(result.path){currentAbort=null;say(result.path,()=>{message.textContent=(result.text||'')+' · Audio could not play.';});}
     return;
   }
   async function call(action,value){
    const r=await fetch(langConfig.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,text:value,lang}),credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});if(!r.ok)throw Error();return r.json();
   }
   const translated=lang==='en'?text:(await call('translate',text)).translation;
   if(typeof translated!=='string'||!translated.trim())throw Error();
   if(currentAbort!==controller)return;
   const d=document.createElement('textarea');
   const display=translated.replace(/&(?:#\d{1,8}|#x[0-9a-f]{1,8}|[a-z][a-z0-9]{1,31});/gi,e=>{d.innerHTML=e;return d.value;});
   message.textContent=display;message.lang=lang;
   const voice=(await call('speak',display)).audio;
   if(currentAbort===controller&&typeof voice==='string'&&voice.length<3000000&&/^[A-Za-z0-9+/=]+$/.test(voice)){currentAbort=null;say('data:audio/mpeg;base64,'+voice);}
  }catch(e){if(currentAbort===controller&&message.textContent==='Loading translation…')message.textContent='Translation unavailable. Continue in English.';}finally{clearTimeout(t);if(currentAbort===controller)currentAbort=null;}
 },'secondary',{'aria-label':'Play translation','data-translation-play':'',style:'width:44px;min-width:44px;min-height:44px;padding:0'});
 playButton.innerHTML='<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l12-7z"/></svg>';
 playButton.hidden=!select.value;
 return playButton;
}
function asset(kind,id){return id==null?null:bank.assets[String(id)]?.[kind];}
function pickList(q){let out=q.choices.map((x,i)=>({...x,correct:i===q.answer,i}));for(let j=out.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[out[j],out[k]]=[out[k],out[j]];}return out;}
function art(id,alt){const src=asset('image',id);return src?h('img',{src,alt,draggable:false}):null;}
function resetAll(){stopAudio();pendingDirections=null;queue=[];section=1;attempts=new Map();points=new Map();seen=new Set();misses=[];running=false;first=false;finalBreak=false;mode='cover';cover();}
function meter(){const fill=h('b');fill.style.width=100*seen.size/bank.items.length+'%';return h('div',{class:'progress','aria-hidden':'true'},fill);}
function cover(){
 mode='cover';
 const playEntry=qp.get('entry')==='play';
 set(h('section',{class:'cover'},...(playEntry?[
  heading('h2','Play Orbit Cup'),
  h('p',{},'Finish Section 1 of Show What You Know with at least 80% to unlock the game.')
 ]:[]),h('div',{class:'eyebrow'},'TEST EDITION · UNIT '+bank.unit+' / LESSON '+bank.lesson),heading('h1',bank.title),h('p',{},bank.items.length+' questions. Three short sections.'),h('p',{},'Score 80% in Section 1 to unlock a soccer break. Soccer doesn’t change your English score.'),h('p',{class:'sub'},'Questions play automatically. Tap Listen to hear a question again. No microphone or account is needed.'),h('div',{class:'actions'},button('Start assessment',()=>{running=true;startSection(1);},'primary'),translation('Answer the English questions. When you pass the first section, you can play a short soccer match.'))));
}
function startSection(s){section=s;pendingDirections=directions[s-1];queue=bank.items.filter(x=>x.section===s).slice();first=true;next();}
function next(){
 if(queue.length){showQuestion(queue.shift());return;}
 const sectionItems=bank.items.filter(q=>q.section===section),got=sectionItems.filter(q=>points.has(q.id)).length;
 if(mode==='review-question'||mode==='review'){showResults();return;}
 if(section===1&&got*100<sectionItems.length*80){mode='gate';const remain=sectionItems.filter(q=>!points.has(q.id));
  set(h('section',{class:'card'},h('div',{class:'eyebrow'},'SECTION 1 · TRY AGAIN'),heading('h2','One more try'),h('p',{},got+' / '+sectionItems.length+' correct. Reach 80% to unlock soccer.'),button('Retry missed questions',()=>{pendingDirections='Try the missed questions. '+directions[0];queue=remain.slice();first=false;next();},'primary')));return;}
 if(section<3){const after=section+1;breakScreen(section,()=>startSection(after));return;}
 if(!finalBreak){finalBreak=true;breakScreen(3,finish);return;}
 finish();
}
function finish(){
 const remain=bank.items.filter(q=>!points.has(q.id));if(remain.length){mode='review';set(h('section',{class:'card'},heading('h2','Review missed questions'),h('p',{},'Correct answers on a retry still earn partial credit.'),h('div',{class:'actions'},button('Start review',()=>{pendingDirections='Try the questions you missed.';queue=remain.slice();first=false;mode='review';next();},'primary'),button('See score now',showResults))));return;}
 showResults();
}
function showQuestion(q){
 mode=mode==='review'||mode==='review-question'?'review-question':'question';feedback=false;card=q;seen.add(q.id);
 const target=h('div',{class:'feedback',role:'status'}), players=h('div',{class:'model'}), choices=h('div',{class:'choices'}), image=art(q.image,q.imageAlt||'Lesson illustration');
 const listen=button('▶ Listen',()=>readQuestion(q,listen),'primary',{'aria-label':'Listen to the question'});
 players.append(listen);
 // Never translate the target English for a listening discrimination item.
 const tool=translation(q.section===1&&q.audio!=null?directions[0]:(q.translatePrompt||q.prompt));if(tool)players.append(tool);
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
 set(h('section',{class:'card'},h('div',{class:'hud'},h('span',{class:'eyebrow'},mode==='review-question'?'REVIEW':'SECTION '+section+' · '+sections[section-1]),h('strong',{},seen.size+' / '+bank.items.length+' seen')),meter(),h('div',{class:'stem'+(image?' has-image':'')},image,h('div',{},heading('h2',q.prompt),players)),choices,target));
 const shouldRead=Boolean(asset('audio',q.audio))||!repeatedDirections.has(q.prompt);
 const playItem=()=>{if(shouldRead&&!feedback&&card===q&&listen.isConnected)readQuestion(q,listen);};
 const intro=pendingDirections;pendingDirections=null;
 if(intro)speakText(intro,playItem,7000);else playItem();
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
function breakScreen(s,after){
 mode='break';continuation=after;const title=s===1?'Great work!':s===2?'Game time! Let’s play!':'Final Orbit';const cue=s===3?'Play one last match or continue to your results.':'Play a short Orbit Cup match or continue to the next section.';
 set(h('section',{class:'cover','data-cork-phase':'break'},h('div',{class:'eyebrow'},'ENGLISH SECTION '+s+' COMPLETE'),heading('h2',title),h('p',{},cue),h('div',{class:'actions'},button('⚽ Play Orbit Cup',()=>openGame(s),'primary'),button('Continue assessment →',after),translation(title+' '+cue))));
}
function openGame(s){
 mode='game';activeMatch=s;const src=new URL(gameBase,location.href);src.searchParams.set('match',s);if(select.value)src.searchParams.set('lmnLang',select.value);
 const page=h('section',{class:'game'},h('div',{class:'hud'},heading('h2','Orbit Cup'),button('Return to assessment →',resume,'primary')));set(page);
 frame=h('iframe',{src:src.href,title:'Orbit Cup soccer break',allow:'autoplay',referrerpolicy:'same-origin'});page.append(frame);
}
function resume(){if(mode!=='game')return;frame?.remove();frame=null;const go=continuation;continuation=null;go?.();}
window.addEventListener('message',e=>{if(mode==='game'&&e.origin===location.origin&&e.source===frame?.contentWindow&&e.data?.type==='lmn-orbit-finish'&&e.data.match===activeMatch){if(location.protocol!=='file:'&&window.parent!==window)window.parent.postMessage({type:'lmn-activity-completed-v1',activity:'play'},location.origin);resume();}});
function showResults(){
 mode='results';running=false;
 if(bank?.items?.length&&seen.size===bank.items.length){if(location.protocol!=='file:'&&window.parent!==window)window.parent.postMessage({type:'lmn-activity-completed-v1',activity:'assessment'},location.origin);}
 const all=bank.items.length,weighted=Math.round(100*[...points.values()].reduce((a,b)=>a+b,0)/all),one=[...points.values()].filter(x=>x===1).length;
 set(h('section',{class:'result'},h('div',{class:'eyebrow'},'SHOW WHAT YOU KNOW · RESULTS'),heading('h2','Assessment finished'),h('p',{class:'score'},weighted+'%'),h('p',{},one+' / '+all+' correct on the first try.'),h('p',{class:'sub'},'Your English score includes partial credit for correct answers on retries. Soccer results don’t count. This test version does not save student scores.'),h('div',{class:'actions'},button('Try again',resetAll,'primary'),h('a',{href:'./'},'Choose another lesson'))));
}
async function start(){
 const r=await fetch('catalog.json',{cache:'no-cache'});if(!r.ok)throw Error();
 const catalog=await r.json();if(!qUnit){const list=h('div',{class:'index-links'});
 for(const l of catalog){const href=l.legacy?new URL('../unit-2/lesson-1/',location.href):new URL('?unit='+l.unit+'&lesson='+l.lesson,location.href);if(select.value)href.searchParams.set('lmnLang',select.value);list.append(h('a',{href:href.href},'Unit '+l.unit+' · Lesson '+l.lesson+' · '+l.title));}
 return set(h('section',{class:'card'},h('div',{class:'eyebrow'},'TEST EDITION'),heading('h1','Show What You Know'),h('p',{},'Choose a lesson assessment.'),list));}
 const item=catalog.find(l=>l.unit===params.unit&&l.lesson===params.lesson);
 if(!item)throw Error();if(item.legacy){const to=new URL('../unit-2/lesson-1/',location.href);if(select.value)to.searchParams.set('lmnLang',select.value);location.replace(to.href);return;}
 const data=await fetch(item.path);if(!data.ok)throw Error();bank=await data.json();document.title=bank.title+' · Show What You Know';cover();
}
start().catch(()=>set(h('section',{class:'card'},heading('h2','Assessment not available'),h('p',{},'Return to the lesson list and choose an assessment.'),h('a',{href:'./'},'Choose a lesson'))));
})();
