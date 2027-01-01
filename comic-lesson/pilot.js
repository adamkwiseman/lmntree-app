(function(){
'use strict';
const make=(tag,className,text)=>{
 const el=document.createElement(tag);
 if(className)el.className=className;
 if(text!==undefined)el.textContent=text;
 return el;
};
function mount(stage,c){
 const host=make('main','lmc-template-host'),board=make('div','lmc-board');
 if(c.watchFirst)board.classList.add('lmc-is-locked');
 if(c.videoOnly)board.classList.add('lmc-video-only');
 const partName=c.level===2&&c.part===3?'Hello!':(c.title||'Your lesson');
 const mainTitle='Part '+c.part+' · '+partName;
 const top=make('header','lmc-header');
 const brand=make('img','lmc-brand');brand.src='/unit2-picker/brand-clear.webp';brand.alt='LMN Tree · Grow in English';
 const button=(label,handler,cls='lmc-button')=>{
  const el=make('button',cls,label);el.type='button';el.addEventListener('click',handler);return el;
 };
 const nav=make('nav','lmc-nav');nav.setAttribute('aria-label','Lesson navigation');
 const home=button('Home',c.home,'lmc-button lmc-home-link');
 const lessons=button('',c.parts,'lmc-button lmc-lessons-link');
 const lessonsIcon=make('span','lmc-lessons-icon');
 lessonsIcon.setAttribute('aria-hidden','true');
 lessonsIcon.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewbox="0 0 52 52" aria-hidden="true" focusable="false"><g fill="none" stroke="#1D3E59" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="8" width="29" height="30" rx="3" transform="rotate(-11 23 23)" fill="#DFEFF5"></rect><rect x="15" y="15" width="33" height="28" rx="3" fill="#FCFBF5"></rect><path d="m18 36 8-8 6 6 5-4 8 6"></path><circle cx="37" cy="23" r="2.25" fill="#EDB177" stroke="none"></circle></g></svg>';
 lessons.append(lessonsIcon,make('span','lmc-lessons-label','Lessons'));
 nav.append(make('span','lmc-nav-clear'),home,lessons);
 const languageLabel=make('div','lmc-language');
 const language=make('select');language.innerHTML=c.languageOptions;
 if([...language.options].some(o=>o.value===c.language))language.value=c.language;
 const openLanguage=button('',chooseLanguage,'lmc-language-open');
 const langCaption=make('span','lmc-language-value');langCaption.setAttribute('aria-hidden','true');
 languageLabel.append(langCaption,openLanguage);top.append(brand,nav,languageLabel);
 const bar=make('section','lmc-header lmc-heading');
 const title=make('h1',c.level===2&&c.part===3?'':'lmc-lesson-title',mainTitle);
 const guidance=make('div','lmc-guidance');
 const instruction=c.watchFirst?'Watch first.':'Choose an activity.';
 const description=make('strong',c.watchFirst?'lmc-sr':'lmc-next-cue',instruction);
 const response=make('p','lmc-translation');response.hidden=true;response.dir='auto';response.setAttribute('aria-live','polite');
 let translationTicket=0, pending=null;
 const translatedCues=new Map();
 function cancelTranslation(){
   ++translationTicket;pending?.abort();pending=null;
 }
 function isCurrent(ticket){
   return ticket===translationTicket&&board.isConnected&&!!board.closest('#hubScreen:not(.hidden)');
 }
 function showCue(result,source,lang){
   response.textContent=result?.text||result?.notice||'Translation unavailable. '+source;
   if(result?.text)response.lang=lang;
   if(result?.path){
    const ticket=translationTicket;
    void c.playGuide(result.path).then(ok=>{
      if(ok===false&&isCurrent(ticket)&&response.lang===lang&&response.textContent===result.text)
        response.textContent=result.text+' · Tap the globe again to play.';
    });
   }else if(result?.text){
    response.textContent=result.text+' · '+(result.notice||'Audio is unavailable in this language.');
   }
 }
 async function hearTranslation(source){
   cancelTranslation();
   const lang=language.value,ticket=translationTicket,key=lang+'\n'+source;
   response.hidden=false;response.removeAttribute('lang');
   if(!lang){response.textContent='Choose a language.';chooseLanguage();return;}
   const cached=translatedCues.get(key);
   if(cached){showCue(cached,source,lang);return;}
   const ctl=new AbortController();pending=ctl;
   response.textContent='Translating…';
   try{
    const result=await c.translate(source,lang,ctl.signal);
    if(!isCurrent(ticket))return;
    if(result?.path)translatedCues.set(key,result);
    showCue(result,source,lang);
   }catch{
    if(isCurrent(ticket))response.textContent='Translation unavailable. '+source;
   }finally{
    if(pending===ctl)pending=null;
   }
 }
 const globe=button('🌐',()=>hearTranslation(instruction));
 const bubble=button('Hello! 🌐',()=>hearTranslation('Hello!'),'lmc-bubble');
 const mobile=make('div','lmc-small-controls');
 const mobileLanguage=button('',chooseLanguage);
 const mobileGlobe=button('🌐',()=>hearTranslation(instruction));
 const mobileSpeaker=button('🔊',()=>{cancelTranslation();c.speak(instruction);});mobileSpeaker.setAttribute('aria-label','Hear the English lesson direction');
 mobile.append(button('Home',c.home),button('← Lessons',c.parts),mobileLanguage,mobileGlobe,mobileSpeaker);
 const labelGlobe=()=>{
   const label='Translate and hear the lesson direction';
   globe.setAttribute('aria-label',label);mobileGlobe.setAttribute('aria-label',label);bubble.setAttribute('aria-label','Translate and hear Hello!');
   const selected=language.value?language.selectedOptions[0].textContent.trim():'';
   langCaption.textContent=language.value==='es'?'Español':selected||'Choose';
   mobileLanguage.textContent=selected||'Choose language';
   for(const trigger of [openLanguage,mobileLanguage]){
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-label',selected?'Change language: '+selected:'Choose lesson language');
   }
 };
 labelGlobe();
 const speaker=button('🔊',()=>{cancelTranslation();c.speak(instruction);});
 speaker.setAttribute('aria-label','Listen to the English lesson direction');
 guidance.append(globe,description,speaker);
 bar.append(button('← Parts',c.parts),title,guidance);
 const change=()=>{cancelTranslation();response.hidden=true;labelGlobe();c.languageChanged(language.value);};
 const dialog=make('dialog','lmc-language-dialog');
 const dialogTitle=make('h2','','Choose a language');dialogTitle.id='lmc-language-title';
 dialog.setAttribute('aria-labelledby',dialogTitle.id);
 const closeLanguage=button('Close',()=>dialog.close());
 const dialogHeader=make('header');dialogHeader.append(dialogTitle,closeLanguage);
 const search=make('input');search.type='search';search.placeholder='Search languages';search.autocomplete='off';
 search.setAttribute('aria-label','Search languages');
 const count=make('p','lmc-language-count');count.setAttribute('aria-live','polite');
 const results=make('ul','lmc-language-results');
 dialog.append(dialogHeader,search,count,results);
 const names=new Map([...language.options].filter(o=>o.value).map(o=>[o.value,o.textContent.trim()]));
 const searchText=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 const options=[...names].sort((a,b)=>a[1].localeCompare(b[1],'en'));
 function showLanguages(){
   const query=searchText(search.value.trim());
   const matches=options.filter(([code,name])=>searchText(name+' '+code).includes(query));
   const entries=matches.map(([code,name])=>{
    const item=make('li');const pick=button(name,()=>{
     language.value=code;change();dialog.close();
    });
    if(code===language.value)pick.setAttribute('aria-current','true');
    item.append(pick);return item;
   });
   results.replaceChildren(...entries);
   results.scrollTop=0;
   count.textContent=matches.length?matches.length+(matches.length===1?' language':' languages'):'No languages found';
 }
 function chooseLanguage(){
   if(dialog.open)return;
   search.value='';showLanguages();dialog.showModal();search.focus();
 }
 search.addEventListener('input',showLanguages);
 search.addEventListener('keydown',event=>{
   if(event.key==='Enter'&&results.children.length===1){event.preventDefault();results.querySelector('button').click();}
 });
 const poster=make('div','lmc-comic');
 const watch=make('section','lmc-panel lmc-watch');watch.setAttribute('aria-labelledby','lmc-watch-title');
 if(!c.video)watch.classList.add('lmc-watch-unavailable');
 const still=make('img','lmc-watch-poster');
 still.alt='';still.decoding='async';
 if(c.poster&&c.video)still.src=c.poster;

 const start=button('▶︎',openVideo,'lmc-big-play');start.setAttribute('aria-label',c.watched?'Completed. Replay lesson video':'Start Watch');
 const watchCaption=make('div','lmc-video-caption');
 const watchTitle=make('h2','lmc-title','1 · Watch');watchTitle.id='lmc-watch-title';
 const watchButton=button(c.watched?'Replay ▶︎':'Start ▶︎',openVideo,'lmc-start');watchButton.setAttribute('aria-label',c.watched?'Completed. Replay lesson video':'Start lesson video');
 start.disabled=watchButton.disabled=!c.video;
 watchCaption.append(watchTitle,watchButton);watch.append(still,start,watchCaption);
 if(!c.video){const lock=make('span','lmc-watch-lock','🔒');lock.setAttribute('aria-hidden','true');watch.append(lock);}
 if(!c.video)watch.append(make('p','lmc-missing-video','Video not available'));
 function openVideo(){
  cancelTranslation();
  if(!c.video){c.missingVideo();return;}
  const box=make('div','lmc-video'), video=make('video');
  video.src=c.video; video.poster=c.poster; video.playsInline=true; video.preload='metadata';video.tabIndex=0;
  video.setAttribute('aria-label','Main lesson video');
  video.addEventListener('play',()=>c.playVideo(video));
  video.addEventListener('ended',()=>c.finishVideo());
  watch.classList.add('lmc-video-active');watch.replaceChildren(box);box.append(video);
  // A separate transport keeps its buttons outside the cut-off right corner.
  const transport=make('div','lmc-transport');transport.setAttribute('role','group');transport.setAttribute('aria-label','Video controls');
  const togglePlayback=()=>{if(video.paused)void video.play().catch(()=>{});else video.pause();};
  const toggle=button('▶',togglePlayback);
  const seek=make('input','lmc-seek');seek.type='range';seek.min='0';seek.max='1';seek.step='0.1';seek.value='0';seek.disabled=true;seek.setAttribute('aria-label','Video position');
  const mute=button('🔊',()=>{video.muted=!video.muted;});
  const full=button('⛶',async()=>{
   try{
    if(document.fullscreenElement===video){await document.exitFullscreen();return;}
    if(document.fullscreenEnabled&&video.requestFullscreen){await video.requestFullscreen();return;}
    if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();
   }catch{}
  });
  full.hidden=!(document.fullscreenEnabled&&video.requestFullscreen)&&!video.webkitEnterFullscreen;
  full.setAttribute('aria-label','Full screen');
  const format=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  const syncSeek=()=>{
   if(!Number.isFinite(video.duration)||video.duration<=0)return;
   seek.max=video.duration;seek.disabled=false;seek.value=video.currentTime;
   seek.setAttribute('aria-valuetext',format(video.currentTime)+' of '+format(video.duration));
  };
  const syncPlayback=()=>{toggle.textContent=video.paused?'▶':'❚❚';toggle.setAttribute('aria-label',video.paused?'Play video':'Pause video');};
  const syncMute=()=>{mute.textContent=video.muted?'🔇':'🔊';mute.setAttribute('aria-label',video.muted?'Unmute video':'Mute video');};
  seek.addEventListener('input',()=>{if(Number.isFinite(video.duration)){video.currentTime=Number(seek.value);syncSeek();}});
  video.addEventListener('loadedmetadata',syncSeek);
  video.addEventListener('durationchange',syncSeek);
  video.addEventListener('timeupdate',syncSeek);
  video.addEventListener('play',syncPlayback);
  video.addEventListener('pause',syncPlayback);
  video.addEventListener('volumechange',syncMute);
  video.addEventListener('click',()=>{if(!video.controls)togglePlayback();});
  video.addEventListener('keydown',event=>{
   if(!video.controls&&['Enter',' '].includes(event.key)){event.preventDefault();togglePlayback();}
  });
  video.addEventListener('fullscreenchange',()=>{video.controls=document.fullscreenElement===video;});
  video.addEventListener('webkitbeginfullscreen',()=>{video.controls=true;});
  video.addEventListener('webkitendfullscreen',()=>{video.controls=false;});
  syncPlayback();syncMute();
  transport.append(toggle,seek,mute,full);board.after(transport);
  video.focus();void video.play().catch(()=>{});
 }
 poster.append(watch);
 function tile(key,label,actionText,handler,disabled=false,note='',done=false,comingSoon=false){
   if(done&&!disabled)actionText='✓ Review';
  const pane=make('section','lmc-panel lmc-'+key+(comingSoon?' lmc-coming-soon':'')+(key==='practice'&&c.hasReading?' lmc-practice-read':''));
  const art=make('div','lmc-art');art.setAttribute('aria-hidden','true');
  const details=make('div','lmc-labels');
  const heading=make('h2','lmc-title',label);
  heading.id='lmc-'+key+'-title';pane.setAttribute('aria-labelledby',heading.id);
  const action=button(actionText,handler);
  action.disabled=disabled;action.setAttribute('aria-label',disabled?label+' — '+note:done?label+' · Complete. Review':label);
  const status=make('span','lmc-status',comingSoon?'Coming soon':disabled?'🔒 Locked':actionText);status.setAttribute('aria-hidden','true');
  if(disabled){pane.classList.add('lmc-locked');pane.setAttribute('aria-disabled','true');}
  if(done&&!disabled)pane.classList.add('lmc-complete');
  if(note&&disabled){const p=make('p','lmc-tile-note',note);p.id='lmc-'+key+'-note';action.setAttribute('aria-describedby',p.id);details.append(heading,p,action);}else details.append(heading,action);
  pane.append(art,details,status);poster.append(pane);
  if(disabled||done){const shade=make('div','lmc-gray lmc-gray-'+key);shade.setAttribute('aria-hidden','true');board.append(shade);}
 }
 const access=c.access;
 if(c.videoOnly){
  const dormant=()=>{};
  tile('listen','2 · Listen & Speak','Coming soon',dormant,true,'Study Cards are coming soon.');
  tile('practice','3 · Practice and Read','Coming soon',dormant,true,'Practice and Read is coming soon.');
  tile('play','4 · Play','Coming soon',dormant,true,'Practice games are coming soon.');
  tile('show','5 · Show What You Know','Coming soon',dormant,true,'Show What You Know is coming soon.');
 }else{
 tile('listen','2 · Listen & Speak','Start ▶︎',c.listen,!access.study,'Finish Watch first.',c.spoken);
 tile('practice',c.hasReading?'3 · Practice and Read':'3 · Practice','Open ▶︎',()=>c.activity('practice'),!access.practice,'Finish Study Cards first.',c.extras?.practice);
 if(c.hasPracticeArcade)tile('play','4 · Play','Open ▶︎',()=>c.activity('play'),!access.play,'Finish Practice first.',false);
 else tile('play','4 · Play','Coming soon',()=>{},true,'Practice games are coming soon.',false,true);
 tile('show','5 · Show What You Know','Open ▶︎',()=>c.activity('assessment'),!access.assessment,'Finish Practice first.',c.extras?.assessment);
 }
 const progress=make('footer','lmc-header lmc-footer');progress.id='lmc-progress';progress.tabIndex=-1;
 const meter=make('progress');meter.max=c.total;meter.value=c.completed;meter.setAttribute('aria-label','Lesson activities completed');
 if(c.videoOnly)progress.append(make('span','','Watch now · More activities coming soon.'));
 else progress.append(make('span','',c.completed+' / '+c.total+' steps complete'),meter);
 const score=make('div','lmc-hide-sample-points');score.setAttribute('aria-hidden','true');
 const footer=make('div','lmc-classic-tool');if(!c.videoOnly)footer.append(button('Classic layout',c.classic));
 const unlock=make('span','lmc-underlay-unlock'+(access.assessment?'':' lmc-underlay-locked'),access.assessment?'✓':'🔒');
 unlock.setAttribute('aria-hidden','true');board.append(unlock);
 if(c.level!==2)board.append(make('span','lmc-level-label','Level '+c.level));
 if(c.part!==3||c.videoOnly)board.append(make('span','lmc-part-label','Part '+c.part));
 board.append(top,bar,poster,bubble,progress,score);
 const mobileTitle=make('p','lmc-mobile-lesson',mainTitle);
 host.append(board,mobileTitle,mobile,response,footer,dialog);
 if(c.preview)footer.prepend(make('p','lmc-preview-flag','Explore preview · progress is not saved to an account'));
 stage.classList.add('lmc-stage');stage.style.backgroundImage='none';stage.replaceChildren(host);
}
window.LMNComicLesson=Object.freeze({mount});
})();
