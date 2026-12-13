(function(){
'use strict';
const make=(tag,className,text)=>{
 const el=document.createElement(tag);
 if(className)el.className=className;
 if(text!==undefined)el.textContent=text;
 return el;
};
function mount(stage,c){
 const board=make('main','lmc-board');
 const partName=c.title||'Your lesson';
 const top=make('header','lmc-header');
 const brand=make('img','lmc-brand');brand.src='/unit2-picker/brand-clear.webp';brand.alt='LMN Tree · Grow in English';
 const button=(label,handler,cls='lmc-button')=>{
  const el=make('button',cls,label);el.type='button';el.addEventListener('click',handler);return el;
 };
 const nav=make('nav','lmc-nav');nav.setAttribute('aria-label','Lesson navigation');
 const learn=button('Learn',c.parts);learn.setAttribute('aria-current','page');
 const playNav=button('Play',()=>c.activity('play'));
 playNav.disabled=c.watchFirst;
 nav.append(button('⌂ Home',c.home),learn,playNav,button('Progress',()=>progress.focus()));
 const languageLabel=make('label','lmc-language','🌐 Language ');
 const language=make('select');language.innerHTML=c.languageOptions;
 if([...language.options].some(o=>o.value===c.language))language.value=c.language;
 languageLabel.append(language);top.append(brand,nav,languageLabel);
 const bar=make('section','lmc-header lmc-heading');
 const title=make('h1','','Part 3 · '+partName);
 const guidance=make('div','lmc-guidance');
 const instruction=c.watchFirst?'Watch first.':'Choose an activity.';
 const description=make('strong','',instruction);
 const response=make('p','lmc-translation');response.hidden=true;response.dir='auto';response.setAttribute('aria-live','polite');
 let translationTicket=0;
 const globe=button('🌐',async()=>{
   const lang=language.value, ticket=++translationTicket;
   response.hidden=false;response.removeAttribute('lang');
   if(lang==='so'&&c.somaliGuide){
    response.lang='so';response.textContent=c.somaliGuide.text;
    c.playGuide(c.somaliGuide.path);return;
   }
   if(!lang){response.textContent='Choose a language above.';language.focus();return;}
   response.textContent='Translating…';
   try{
    const result=await c.translate(instruction,lang);
    if(ticket===translationTicket&&board.isConnected&&board.closest('#hubScreen:not(.hidden)'))response.textContent=(result?.text||result?.notice||'Translation unavailable. '+instruction);
   }catch{
    if(ticket===translationTicket&&board.isConnected)response.textContent='Translation unavailable. '+instruction;
   }
 });
 const labelGlobe=()=>globe.setAttribute('aria-label',language.value==='so'&&c.somaliGuide?'Hear the lesson direction in Somali':'Translate the lesson direction');
 labelGlobe();
 const speaker=button('🔊',()=>c.speak(instruction));
 speaker.setAttribute('aria-label','Listen to the English lesson direction');
 guidance.append(globe,description,speaker);
 bar.append(button('← Parts',c.parts),title,guidance);
 language.addEventListener('change',()=>{++translationTicket;response.hidden=true;labelGlobe();c.languageChanged(language.value);});
 const poster=make('div','lmc-comic');
 const watch=make('section','lmc-panel lmc-watch');watch.setAttribute('aria-labelledby','lmc-watch-title');
 const thumb=make('img','lmc-poster');thumb.alt='';thumb.src=c.poster;
 watch.append(thumb);
 const start=button('▶︎',openVideo,'lmc-big-play');start.setAttribute('aria-label','Start Watch');
 const watchCaption=make('div','lmc-video-caption');
 const watchTitle=make('h2','lmc-title','1 · Watch');watchTitle.id='lmc-watch-title';
 const watchButton=button(c.watchFirst?'Start ▶︎':'Replay ▶︎',openVideo,'lmc-start');watchButton.setAttribute('aria-label','Start lesson video');
 watchCaption.append(watchTitle,watchButton);watch.append(start,watchCaption);
 function openVideo(){
  if(!c.video){c.missingVideo();return;}
  const box=make('div','lmc-video'), video=make('video');
  video.src=c.video; video.poster=c.poster; video.controls=true; video.playsInline=true; video.preload='metadata';
  video.setAttribute('aria-label','Main lesson video');
  video.addEventListener('play',()=>c.playVideo(video));
  video.addEventListener('ended',()=>c.finishVideo());
  watch.replaceChildren(box);box.append(video);
  video.focus();void video.play().catch(()=>{});
 }
 poster.append(watch);
 function tile(key,label,actionText,handler,disabled=false,note=''){
  const pane=make('section','lmc-panel lmc-'+key);
  const art=make('div','lmc-art');art.setAttribute('aria-hidden','true');
  const details=make('div','lmc-labels');
  const heading=make('h2','lmc-title',label);
  heading.id='lmc-'+key+'-title';pane.setAttribute('aria-labelledby',heading.id);
  const action=button(actionText,handler);
  action.disabled=disabled;
  if(disabled){pane.classList.add('lmc-locked');pane.setAttribute('aria-disabled','true');}
  if(note){const p=make('p','lmc-tile-note',note);p.id='lmc-'+key+'-note';action.setAttribute('aria-describedby',p.id);details.append(heading,p,action);}else details.append(heading,action);
  pane.append(art,details);poster.append(pane);
 }
 tile('listen','2 · Listen & Speak',c.watchFirst?'🔒 Watch first':c.spoken?'Review ▶︎':'Start ▶︎',c.listen,c.watchFirst);
 tile('practice','3 · Practice',c.watchFirst?'🔒 Watch first':'Open ▶︎',()=>c.activity('practice'),c.watchFirst);
 tile('play','4 · Play',c.watchFirst?'🔒 Watch first':'Unlock ▶︎',()=>c.activity('play'),c.watchFirst,c.watchFirst?'':'Orbit Cup · 80% in Section 1');
 tile('show','5 · Show What You Know',c.watchFirst?'🔒 Watch first':'Open ▶︎',()=>c.activity('assessment'),c.watchFirst);
 const progress=make('footer','lmc-header lmc-footer');progress.id='lmc-progress';progress.tabIndex=-1;
 const meter=make('progress');meter.max=c.total;meter.value=c.completed;meter.setAttribute('aria-label','Lesson activities completed');
 progress.append(make('strong','','Level 2 · Part 3'),make('span','',c.completed+' / '+c.total+' lesson steps completed'),meter,button('Classic layout',c.classic));
 board.append(top,bar,response,poster,progress);
 stage.classList.add('lmc-stage');stage.style.backgroundImage='none';stage.replaceChildren(board);
}
window.LMNComicLesson=Object.freeze({mount});
})();
