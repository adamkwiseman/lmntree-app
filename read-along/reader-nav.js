(() => {
  'use strict';
  const links=[
    ['home','LMN Tree home','badge-home-tree.svg'],
    ['units','Unit picker','badge-units.png'],
    ['lessons','Lesson picker','badge-lessons.png'],
    ['lesson','Lesson main page','badge-lesson.png']
  ];
  const wide=matchMedia('(min-width: 1020px)');
  const q=new URLSearchParams(location.search);
  const from=q.get('from');
  let bridge=null, context=null;
  try {
    bridge=parent===window?null:parent.LmnShortcutFrame;
    context=bridge?.context(window)||null;
  } catch {}
  const knownLesson=location.pathname.includes('/u1l1-practice/')?'1':location.pathname.includes('/u1l2/')?'2':'';
  const cleanLesson=value=>/^(?:[1-9]|1[0-5])$/.test(value||'')?value:'';
  function destination(route){
    const url=new URL('/',location.origin);
    if(route!=='home')url.searchParams.set('go',route);
    if(route==='lessons'||route==='lesson')url.searchParams.set('unit','1');
    const part=[knownLesson,document.body.dataset.readerLesson,q.get('lesson'),context?.lesson].map(cleanLesson).find(Boolean)||'1';
    if(route==='lesson'&&part)url.searchParams.set('lesson',part);
    if(['student','demo'].includes(from))url.searchParams.set('from',from);
    if(route!=='home'&&(context?.preview||q.get('preview')==='1'))url.searchParams.set('preview','1');
    let lang=q.get('lmnLang')||context?.lang||'';
    if(!lang)try{lang=sessionStorage.getItem('lmn.study-language.v1.code')||localStorage.getItem('lmnLang')||'';}catch{}
    if(/^[a-z]{2,3}(?:[-_][a-z0-9]{2,8}){0,2}$/i.test(lang))url.searchParams.set('lmnLang',lang);
    return url.href;
  }
  const docks=[];
  function closeCompact(except=null){
    if(wide.matches)return;
    for(const dock of docks)if(dock!==except)dock.open=false;
  }
  function shortcut([route,label,asset]){
    const anchor=document.createElement('a'),img=new Image(76,76);
    anchor.href=destination(route);anchor.target='_top';anchor.dataset.readerRoute=route;
    anchor.title=label;anchor.setAttribute('aria-label',label);img.src='/navigation/'+asset;img.alt='';
    anchor.append(img);
    anchor.addEventListener('click',event=>{
      anchor.href=destination(route);
      if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!context)return;
      try{
        if(!bridge?.context(window))return;
        event.preventDefault();closeCompact();bridge.go(window,route);
      }catch{} // Direct links remain available outside the app frame.
    });
    return anchor;
  }
  if(document.body.dataset.readerNav==='split-corners'){
    const nav=document.createElement('nav');
    nav.className='reader-corner-nav';nav.setAttribute('aria-label','Lesson shortcuts');
    if(context)nav.dataset.lmnFrameNav='';
    for(const [side,items] of [['left',links.slice(0,2)],['right',links.slice(2)]]){
      const group=document.createElement('div');group.className='reader-corner-links reader-corner-links--'+side;
      items.forEach(entry=>group.append(shortcut(entry)));nav.append(group);
    }
    document.body.append(nav);
    try{if(context)bridge.ready(window);}catch{}
    return;
  }
  function createDock(host){
    const dock=document.createElement('details'),toggle=document.createElement('summary'),row=document.createElement('div');
    dock.className='reader-shortcut-dock';dock.open=wide.matches;
    toggle.className='reader-shortcut-toggle';toggle.setAttribute('aria-label','Lesson navigation');
    toggle.title='Lesson navigation';
    toggle.textContent='☰';
    row.className='reader-shortcut-links';row.setAttribute('role','navigation');row.setAttribute('aria-label','Lesson shortcuts');
    function refresh(){
      for(const link of row.children)link.href=destination(link.dataset.readerRoute);
    }
    for(const entry of links)row.append(shortcut(entry));
    dock.append(toggle,row);host.append(dock);docks.push(dock);
    if(context)dock.dataset.lmnFrameNav='';
    dock.addEventListener('toggle',()=>{
      refresh();
      if(!dock.open||wide.matches)return;
      closeCompact(dock);
      row.style.removeProperty('--reader-links-offset');
      const bounds=row.getBoundingClientRect(),room=innerWidth-8;
      const shift=bounds.right>room?room-bounds.right:Math.max(0,8-bounds.left);
      row.style.setProperty('--reader-links-offset',shift+'px');
    });
    dock.addEventListener('keydown',event=>{
      if(event.key!=='Escape'||!dock.open||wide.matches)return;
      event.preventDefault();dock.open=false;toggle.focus({preventScroll:true});
    });
  }
  const manga=Boolean(knownLesson);
  const hosts=manga?['.actions','.paper-foot']:['#reader .nav','#shelf .shelf-head'];
  for(const selector of hosts){
    const host=document.querySelector(selector);if(host)createDock(host);
  }
  wide.addEventListener('change',()=>{for(const dock of docks)dock.open=wide.matches;});
  document.addEventListener('pointerdown',event=>{if(!docks.some(dock=>dock.contains(event.target)))closeCompact();});
  try{if(context&&docks.length)bridge.ready(window);}catch{}
})();
