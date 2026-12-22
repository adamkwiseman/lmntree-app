(() => {
  'use strict';
  const base = new URL('../',document.currentScript.src);
  const imgBase = new URL('navigation/',base);
  const params = new URLSearchParams(location.search);
  const number = (str,max) => /^(?:[1-9]|1[0-5])$/.test(String(str)) && +str <= max ? +str : null;
  const unit = (str) => number(str,10);
  const lesson = (str) => number(str,15);
  const destinations = [
    ['home','LMN Tree home','badge-home-tree.svg'],
    ['units','Unit picker','badge-units.png'],
    ['lessons','Lesson picker','badge-lessons.png'],
    ['lesson','Lesson main page','badge-lesson.png']
  ];
  function target(route, context={}) {
    const url = new URL(base);
    const u = unit(context.unit), l = lesson(context.lesson);
    if (route==='units')url.searchParams.set('go','units');
    if (u && (route==='lessons'||route==='lesson')) {
      url.searchParams.set('go',route);
      url.searchParams.set('unit',u);
      if (l && route === 'lesson') url.searchParams.set('lesson',l);
    }
    if (context.preview&&route!=='home'){
      url.searchParams.set('preview','1');
      if(route==='units')url.searchParams.set('go','units');
    }
    const lang = context.lang || params.get('lmnLang');
    if (lang && /^[a-zA-Z0-9-]{1,16}$/.test(lang)) url.searchParams.set('lmnLang',lang);
    return url.href;
  }
  function populate(nav,{view,context={},go}={}) {
    nav.replaceChildren();
    for (const [id,description,asset] of destinations) {
      if (id === view || ((id==='lessons'||id==='lesson') && !unit(context.unit)) || (id === 'lesson' && !lesson(context.lesson))) continue;
      const a=document.createElement('a'), img=document.createElement('img');
      a.href=target(id,context); a.dataset.destination=id; a.title=description;
      a.setAttribute('aria-label', id==='lesson' ? 'Back to lesson '+context.lesson : description);
      img.src=new URL(asset,imgBase); img.alt=''; img.width=58; img.height=54;
      if (go) a.addEventListener('click',e=>{
        if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
        e.preventDefault();go(id);
      });
      a.append(img);nav.append(a);
    }
    nav.hidden=!nav.childElementCount;
  }
  function contextFromLocation(){
    const fallback=document.documentElement.dataset;
    const route=location.pathname.match(/\/(?:practice|show-what-you-know)\/unit-(\d+)\/lesson-(\d+)(?:\/|$)/);
    return {unit:unit(route?.[1]||params.get('unit')||fallback.lmnUnit),lesson:lesson(route?.[2]||params.get('lesson')||fallback.lmnLesson),preview:params.get('preview')==='1'};
  }
  window.LmnTiles=Object.freeze({populate,contextFromLocation,target,unit,lesson});
  function mountOnPage(nav){
    // Use each page's own header or artwork surface, not a separate app bar.
    const exercise=document.querySelector('main#sentence,main#word-object');
    const cover=document.querySelector('.desk .frame');
    const head=document.querySelector('body > header, main:not([inert]) > header');
    const sentenceExercise=exercise?.id==='sentence'&&(
      (params.has('unit')&&params.has('lesson'))||/\/build-a-sentence\.html$/.test(location.pathname));
    const picturePractice=document.querySelector('html[data-lmn-practice] main');
    if(picturePractice){
      nav.dataset.surface='practice-bottom';
      picturePractice.after(nav);
    }else if(sentenceExercise){
      const dock=document.createElement('div');dock.className='sb-shortcut-dock';
      nav.dataset.surface='sentence';dock.append(nav);exercise.after(dock);
      const library=document.querySelector('body > .sb-nav');
      if(library)dock.append(library);
      // The stage and footer persist while the player redraws the current sentence.
      // Keep the dock below the panel as a fallback if the player cannot load.
      const alignDock=()=>{
        const stage=exercise.querySelector('.sb-corkboard > .sp-stage');
        const footer=stage?.querySelector(':scope > .sp-footer');
        const steps=stage?.querySelector(':scope > .sp-steps');
        if(!footer||!steps)return false;
        const meta=document.createElement('div');meta.className='sb-footer-meta';
        footer.before(meta,dock);meta.append(steps);
        if(library)meta.append(library);
        stage.classList.add('sb-inline-footer');
        return true;
      };
      if(!alignDock()){
        const ready=new MutationObserver(()=>{if(alignDock())ready.disconnect();});
        ready.observe(exercise,{childList:true});
      }
    }
    else if(exercise){nav.dataset.surface='exercise';exercise.before(nav);}
    else if(cover)cover.prepend(nav);
    else if(head)head.append(nav);
    else {
      const main=document.querySelector('main:not([inert])');
      if(main){nav.dataset.surface='game';main.before(nav);}
      else document.body.prepend(nav);
    }
  }
  if (document.documentElement.hasAttribute('data-lmn-shell')) return;
  document.addEventListener('DOMContentLoaded',()=>{
    let bridge=null;
    try {
      for(let ancestor=parent;ancestor!==self;ancestor=ancestor.parent){
        if(ancestor.document.documentElement.hasAttribute('data-lmn-shell')){
          document.documentElement.classList.add('lmn-embedded');
          // Only the first activity frame gets a strip. Games inside its frame do not.
          if(ancestor!==parent||!parent.LmnShortcutFrame)return;
          bridge=parent.LmnShortcutFrame;
          break;
        }
        if(ancestor.document.querySelector('.lmn-nav')){
          document.documentElement.classList.add('lmn-embedded');return;
        }
        if(ancestor===ancestor.parent)break;
      }
    }catch{}
    const bridged=bridge?.context(window);
    if(bridge&&!bridged)return;
    const context=bridged||contextFromLocation();
    const nav=document.createElement('nav');nav.className='lmn-nav lmn-nav-standalone';
    nav.setAttribute('aria-label','LMN Tree navigation');
    populate(nav,{context,go:bridge?dest=>bridge.go(window,dest):undefined});
    mountOnPage(nav);
    if(bridge){nav.dataset.lmnFrameNav='';bridge.ready(window);}
    else document.documentElement.classList.add('lmn-standalone');
  });
})();
