(function expose(root){
  'use strict';
  const prefix='/unit2-picker/';
  const previewCatalog=Object.freeze({"1":{"title":"Are You Ahmed?"},"2":{"title":"Getting ready for class"},"3":{"title":"Finding a desk and meeting Kyle and Amara"},"4":{"title":"The School Song"},"5":{"title":"Attendance and an errand to the office"},"6":{"title":"Why are we going to the office?"},"7":{"title":"Finding the washroom"},"8":{"title":"Meeting the secretary and principal"},"9":{"title":"Meeting the English teacher"},"10":{"title":"English conversation, letters, and sounds"},"11":{"title":"Counting and getting ready for break"},"12":{"title":"Looking for friends at break"}});
  function choose(lessons,stateFor,total=12){
    const entries=Array.from({length:total},(_,i)=>({number:i+1,lesson:lessons[i+1],state:stateFor(i)})).filter(x=>x.lesson);
    const result=entries.find(x=>x.state==='available')||[...entries].reverse().find(x=>x.state==='done')||entries[0];
    const idx=entries.indexOf(result);
    return {entries, featured:result, neighbors:idx<0?[]:idx>0?[entries[idx-1],entries[idx+1]].filter(Boolean):entries.slice(1,3),
      done:entries.filter(x=>x.state==='done').length};
  }
  const clean=(v)=>typeof v==='string'?v.trim():'';
  let guidePlayback=null;
  function stopGuide(){
    const previous=guidePlayback;guidePlayback=null;
    if(previous){previous.controller?.abort();previous.audio?.pause();previous.cleanup?.();previous.button.setAttribute('aria-pressed','false');}
  }
  function mount(stage, config){
    stopGuide();
    if(!stage||!config.lessons||!Object.keys(config.lessons).length)return false;
    const level=config.level===1?1:2;
    const levelLabel='Level '+level;
    const chapterTitle=level===2?'At school':clean(config.unitTitle);
    const showChapter=chapterTitle&&!/^(?:level|unit)\s*1$/i.test(chapterTitle);
    const imageFolder=level===1?'/unit1-picker/':prefix;
    const real=Object.keys(config.lessons);
    const state=(i)=>config.preview&&!real.includes(String(i+1))?'locked':config.stateFor(i);
    const catalog=config.preview?{...previewCatalog,...config.lessons}:config.lessons;
    const {entries,featured,done}=choose(catalog,state,level===1?15:12);
    if(!featured)return false;
    const node=(tag,cls,content)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!=null)el.textContent=content;return el;};
    const btn=(label,cls,click)=>{const b=node('button',cls,label);b.type='button';b.addEventListener('click',click);return b;};
    const actionable=(entry)=>entry.state==='done'||entry.state==='available';
    const entryTitle=(entry)=>clean(entry.lesson.title)||('Lesson '+entry.number);
    const enter=(entry)=>{if(actionable(entry)&&state(entry.number-1)!=='locked'){stopGuide();config.openLesson(entry.number-1);}};
    const board=node('section','u2p-board');board.setAttribute('aria-labelledby','u2p-title');
    const top=node('header','u2p-top');
    const brand=node('img','u2p-brand');brand.src=prefix+'brand-clear.webp';brand.alt='LMN Tree · Grow in English';brand.width=360;brand.height=70;
    const nav=node('nav','u2p-nav');nav.setAttribute('aria-label',levelLabel);
    const progress=node('footer','u2p-progress');progress.tabIndex=-1;
    const home=btn('⌂ Home','u2p-tab',()=>{stopGuide();config.home();});
    const learn=btn('▤ Learn','u2p-tab u2p-active',()=>heading.focus());learn.setAttribute('aria-current','page');
    nav.append(home,learn,btn('▥ Progress','u2p-tab',()=>{progress.focus();progress.scrollIntoView({block:'nearest'});}));
    const language=node('label','u2p-language');language.append(node('span','','🌐 Language'));
    const select=node('select');select.setAttribute('aria-label','Translation language');
    select.innerHTML=config.languageOptions;
    if(select.options[0])select.options[0].textContent='Choose language';
    if([...select.options].some(o=>o.value===config.language))select.value=config.language;
    select.addEventListener('change',()=>config.setLanguage(select.value));
    language.append(select);
    top.append(brand,nav,language);
    const titleRow=node('div','u2p-title-row');
    const heading=node('h1','',showChapter?levelLabel+' · '+chapterTitle:levelLabel);heading.id='u2p-title';heading.tabIndex=-1;
    titleRow.append(heading,node('p','', config.preview?'Explore preview · Part 1 only':featured.state==='available'?'Continue your story.':featured.state==='done'?'Review your lessons.':'Choose a lesson when it unlocks.'));
    function poster(entry,isFeatured){
      const item=node('article','u2p-poster'+(isFeatured?' u2p-featured':'')+(entry.state==='locked'?' u2p-locked':''));
      const label=node('h2','','Part '+entry.number+' · '+entryTitle(entry));
      const frame=node('div','u2p-picture');
      const img=node('img');img.src=imageFolder+'part-'+entry.number+'.webp'+(level===2&&entry.number===1?'?v=26s':'');img.alt='';img.decoding='async';img.loading=isFeatured?'eager':'lazy';
      img.addEventListener('error',()=>img.remove(),{once:true});frame.append(img);
      if(entry.state!=='available'){const lock=node('span','u2p-tile-lock','🔒');lock.setAttribute('aria-hidden','true');frame.append(lock);}
      const call=btn(entry.state==='locked'?'🔒 Later':entry.state==='done'?'Review':isFeatured?'Continue ▶︎':'Open ▶︎','u2p-open',()=>enter(entry));
      call.disabled=!actionable(entry);call.setAttribute('aria-label',call.textContent+' · Part '+entry.number+' · '+entryTitle(entry)+(entry.state==='done'?' · Complete':entry.state==='locked'?' · Locked':''));
      if(entry.state==='done')item.classList.add('u2p-done');
      item.append(label,frame,call);
      return item;
    }
    const carousel=node('div','u2p-carousel');
    const cards=node('div','u2p-cards');
    cards.id='u2p-lesson-previews';
    cards.tabIndex=0;cards.setAttribute('role','region');cards.setAttribute('aria-label','Scrollable lesson previews');
    cards.setAttribute('aria-describedby','u2p-carousel-hint');
    const posters=entries.map(entry=>{
      const card=poster(entry,entry.number===featured.number);
      card.dataset.part=String(entry.number);cards.append(card);return card;
    });
    const controls=node('div','u2p-controls');
    const hint=node('span','u2p-hint','Swipe or use the arrows.');hint.id='u2p-carousel-hint';
    const instruction=levelLabel+'. Pick a lesson to continue.';
    const guideActions=node('div','u2p-guide-actions');
    const guidePanel=node('div','u2p-guide-panel');guidePanel.id='u2p-guide-translation';guidePanel.hidden=true;
    const translated=node('p','u2p-guide-text');translated.dir='auto';translated.setAttribute('aria-live','polite');
    const voiceNotice=node('p','u2p-guide-notice');voiceNotice.hidden=true;voiceNotice.setAttribute('role','status');
    const closeGuide=btn('Close','u2p-guide-close',()=>{
      stopGuide();guidePanel.hidden=true;
      translate.setAttribute('aria-expanded','false');translate.focus();
    });
    guidePanel.append(translated,voiceNotice,closeGuide);
    guidePanel.addEventListener('keydown',e=>{if(e.key==='Escape')closeGuide.click();});
    const icons={
      listen:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
      translate:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18m0-18a13 13 0 0 0 0 18"/>'
    };
    const iconButton=(name,label,act)=>{
      const b=btn('','u2p-guide-button',act);b.setAttribute('aria-label',label);b.title=label;
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
      return b;
    };
    const listen=iconButton('listen','Listen to the '+levelLabel+' instructions',async()=>{
      voiceNotice.hidden=true;
      if(guidePlayback?.button===listen){stopGuide();return;}
      stopGuide();
      const audio=new Audio('/unit2-picker/guide-audio/level-'+level+'.mp3');
      guidePlayback={audio,button:listen};
      listen.setAttribute('aria-pressed','true');
      audio.addEventListener('ended',()=>{if(guidePlayback?.audio===audio)stopGuide();},{once:true});
      try{await audio.play();}catch{
        if(guidePlayback?.audio!==audio)return;
        stopGuide();translated.textContent='';voiceNotice.textContent='Could not play the recording. '+instruction;voiceNotice.hidden=false;guidePanel.hidden=false;translate.setAttribute('aria-expanded','true');
      }
    });
    listen.setAttribute('aria-pressed','false');
    const translate=iconButton('translate','Hear the '+levelLabel+' instructions in your language',()=>{
      if(guidePlayback?.button===translate){stopGuide();return;}
      guidePanel.hidden=false;
      translate.setAttribute('aria-expanded','true');
      void showTranslation();
    });
    translate.setAttribute('aria-pressed','false');
    translate.setAttribute('aria-expanded','false');
    translate.setAttribute('aria-controls',guidePanel.id);
    const guides=new Map();
    async function showTranslation(){
      stopGuide();voiceNotice.hidden=true;
      const lang=select.value;
      translated.removeAttribute('lang');
      if(!lang){translated.textContent='Choose a language above to hear the instructions.';select.focus();return;}
      const controller=new AbortController();
      const playback={button:translate,controller,cleanup(){
        voiceNotice.hidden=true;
        if(!translated.hasAttribute('lang'))translated.textContent='Tap the globe to hear the instructions.';
      }};
      guidePlayback=playback;
      translate.setAttribute('aria-pressed','true');
      const current=()=>guidePlayback===playback&&guidePanel.isConnected&&select.value===lang;
      const tell=(message)=>{voiceNotice.textContent=message;voiceNotice.hidden=false;};
      const missing='Audio is unavailable in this language. You can still read the translation.';
      translated.textContent='Translating…';
      try{
        const result=lang==='en'?{text:instruction,path:prefix+'guide-audio/level-'+level+'.mp3'}:
          guides.get(lang)||await config.translateGuide?.(instruction,lang,controller.signal);
        if(!current())return;
        if(!clean(result?.text)){
          stopGuide();
          translated.textContent=result?.notice||'Translation unavailable. '+instruction;return;
        }
        // Keep fallback text visible and retry missing audio on a later click.
        translated.textContent=result.text;translated.lang=lang;
        tell('Loading translation audio…');
        const path=result.path||(await config.speakGuide?.(result.text,lang,controller.signal));
        if(!current())return;
        if(!path){stopGuide();tell(result.notice||missing);return;}
        const audio=new Audio(path);
        playback.audio=audio;
        audio.addEventListener('ended',()=>{if(current())stopGuide();},{once:true});
        audio.addEventListener('error',()=>{if(current()){stopGuide();guides.delete(lang);tell('Could not play the translation audio. Tap the globe to try again.');}},{once:true});
        await audio.play();
        if(!current())return;
        guides.set(lang,{text:result.text,path});
        voiceNotice.hidden=true;
      }catch{
        if(!current())return;
        stopGuide();guides.delete(lang);
        if(!translated.hasAttribute('lang'))translated.textContent='Translation unavailable. '+instruction;
        else tell('Could not play the translation audio. Tap the globe to try again.');
      }
    }
    select.addEventListener('change',()=>{if(!guidePanel.hidden)void showTranslation();});
    guideActions.append(listen,translate);
    const position=node('span','u2p-position');position.setAttribute('aria-live','polite');
    const previous=btn('‹','u2p-arrow',()=>moveTo(intent-1,true));previous.setAttribute('aria-label','Previous lesson preview');
    const next=btn('›','u2p-arrow',()=>moveTo(intent+1,true));next.setAttribute('aria-label','Next lesson preview');
    for(const b of [previous,next])b.setAttribute('aria-controls',cards.id);
    const initial=entries.indexOf(featured);
    let active=-1,intent=initial,target=null,frame=0;
    function mark(n){
      if(active===n)return;
      if(active>=0)posters[active].classList.remove('u2p-centered');
      active=n;posters[n].classList.add('u2p-centered');
      position.textContent='Part '+entries[n].number+(entries.every((x,i)=>x.number===i+1)?' of '+entries.length:' · '+(n+1)+' of '+entries.length);
    }
    function setArrows(n){previous.disabled=n===0;next.disabled=n===posters.length-1;}
    function targetX(card){return Math.max(0,Math.min(cards.scrollWidth-cards.clientWidth,card.offsetLeft-(cards.clientWidth-card.offsetWidth)/2));}
    function moveTo(index,smooth){
      const n=Math.min(posters.length-1,Math.max(0,index)), left=targetX(posters[n]);
      intent=n;setArrows(n);
      const animate=smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&Math.abs(cards.scrollLeft-left)>2;
      target=animate?n:null;
      cards.scrollTo({left,behavior:animate?'smooth':'auto'});
      if(!animate)mark(n);
    }
    function measure(){
      frame=0;
      const middle=cards.scrollLeft+cards.clientWidth/2;
      let closest=0,best=Infinity;
      posters.forEach((card,i)=>{const distance=Math.abs(card.offsetLeft+card.offsetWidth/2-middle);if(distance<best){best=distance;closest=i;}});
      mark(closest);
      if(target!==null&&Math.abs(cards.scrollLeft-targetX(posters[target]))<3)target=null;
      if(target===null){intent=closest;setArrows(closest);}
    }
    const interrupt=()=>{target=null;};
    cards.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(measure);},{passive:true});
    cards.addEventListener('pointerdown',interrupt,{passive:true});
    cards.addEventListener('wheel',interrupt,{passive:true});
    cards.addEventListener('keydown',e=>{
      if(e.target!==cards||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();
      moveTo(e.key==='Home'?0:e.key==='End'?posters.length-1:intent+(e.key==='ArrowRight'?1:-1),true);
    });
    const arrows=node('div','u2p-arrow-group');
    arrows.append(previous,position,next);
    const tools=node('div','u2p-toolbar');
    tools.append(guideActions);
    controls.append(hint,arrows,tools);
    carousel.append(controls,guidePanel,cards);
    mark(initial);setArrows(initial);
    const strip=node('nav','u2p-strip');strip.setAttribute('aria-label','Parts');
    const all=node('ul','u2p-all');all.id='u2p-all';all.hidden=true;
    const toggle=btn('All parts','u2p-part u2p-toggle',()=>{
      all.hidden=!all.hidden;
      toggle.setAttribute('aria-expanded',String(!all.hidden));
      if(!all.hidden)all.focus();
    });
    all.tabIndex=-1;
    all.addEventListener('keydown',e=>{if(e.key==='Escape'){all.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus();}});
    toggle.setAttribute('aria-controls',all.id);toggle.setAttribute('aria-expanded','false');strip.append(toggle);
    for(const entry of entries){
      const symbol=entry.state!=='available'?' 🔒':'';
      const p=btn(entry.number+symbol,'u2p-part'+(symbol?' u2p-part-muted':''),()=>enter(entry));p.disabled=!actionable(entry);
      p.setAttribute('aria-label','Part '+entry.number+' · '+entryTitle(entry)+(entry.state==='locked'?' · Locked':entry.state==='done'?' · Complete. Review':''));
      if(entry.number===featured.number)p.setAttribute('aria-current','step');
      strip.append(p);
      const li=node('li',entry.state==='available'?'':'u2p-muted-row');
      const link=btn('Part '+entry.number+' · '+entryTitle(entry)+symbol,'u2p-row',()=>enter(entry));link.disabled=!actionable(entry);li.append(link);all.append(li);
    }
    const meter=node('progress');meter.max=entries.length;meter.value=done;meter.setAttribute('aria-label',levelLabel+' lesson progress');
    progress.append(node('strong','',levelLabel),node('span','','Part '+featured.number),(config.preview?node('span','','Sign in to save your progress'):node('span','',done+' of '+entries.length+' lessons complete')),
      ...(config.preview?[]:[meter]),
      btn('Classic picker','u2p-classic',()=>{stopGuide();config.classic();}));
    board.append(top,titleRow,carousel,strip,all,progress);
    stage.replaceChildren(board);
    stage.classList.add('u2p-stage');
    requestAnimationFrame(()=>{if(cards.isConnected)moveTo(initial,false);});
    return true;
  }
  const api={choose,mount,stopGuide};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LMNUnit2Picker=Object.freeze(api);
})(typeof window==='undefined'?globalThis:window);
