(() => {
  'use strict';
  const base = new URL('../',document.currentScript.src);
  const imgBase = new URL('navigation/',base);
  const params = new URLSearchParams(location.search);
  const number = (str,max) => /^(?:[1-9]|1[0-5])$/.test(String(str)) && +str <= max ? +str : null;
  const unit = (str) => number(str,10);
  const lesson = (str) => number(str,15);
  const destinations = [
    ['home','Home','LMN Tree home','badge-home.png'],
    ['units','Units','Unit picker','badge-units.png'],
    ['lessons','Lessons','Lesson picker','badge-lessons.png'],
    ['lesson','This lesson','Lesson main page','badge-lesson.png']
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
    for (const [id,label,description,asset] of destinations) {
      if (id === view || ((id==='lessons'||id==='lesson') && !unit(context.unit)) || (id === 'lesson' && !lesson(context.lesson))) continue;
      const a=document.createElement('a'), img=document.createElement('img'), text=document.createElement('span');
      a.href=target(id,context); a.dataset.destination=id; a.title=description;
      a.setAttribute('aria-label', id==='lesson' ? 'Back to lesson '+context.lesson : description);
      img.src=new URL(asset,imgBase); img.alt=''; img.width=40; img.height=40;
      text.textContent=label;
      if (go) a.addEventListener('click',e=>{
        if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
        e.preventDefault();go(id);
      });
      a.append(img,text);nav.append(a);
    }
    nav.hidden=!nav.childElementCount;
  }
  function contextFromLocation(){
    const route=location.pathname.match(/\/(?:practice|show-what-you-know)\/unit-(\d+)\/lesson-(\d+)(?:\/|$)/);
    return {unit:unit(route?.[1]||params.get('unit')),lesson:lesson(route?.[2]||params.get('lesson')),preview:params.get('preview')==='1'};
  }
  window.LmnTiles=Object.freeze({populate,contextFromLocation,target,unit,lesson});
  // An activity framed by the lesson shell uses the shell's single navigation bar.
  if (document.documentElement.hasAttribute('data-lmn-shell')) return;
  document.addEventListener('DOMContentLoaded',()=>{
    try {
      for(let ancestor=parent;ancestor!==self;ancestor=ancestor.parent){
        if(ancestor.document.documentElement.hasAttribute('data-lmn-shell')||ancestor.document.querySelector('.lmn-nav')){
          document.documentElement.classList.add('lmn-embedded');return;
        }
        if(ancestor===ancestor.parent)break;
      }
    }catch{}
    const context=contextFromLocation();
    const nav=document.createElement('nav');nav.className='lmn-nav lmn-nav-standalone';
    nav.setAttribute('aria-label','LMN Tree navigation');
    populate(nav,{context});
    document.body.prepend(nav);
    document.documentElement.classList.add('lmn-standalone');
  });
})();
