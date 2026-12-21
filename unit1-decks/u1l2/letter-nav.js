/* Primary lesson links use the same badge art and routes as Practice & Read. */
const shortcuts = [
  ['home','Home','badge-home-tree.svg'],
  ['units','Levels','badge-units.png'],
  ['lessons','Lessons','badge-lessons.png'],
  ['lesson','Lesson page','badge-lesson.png']
];

function language(query) {
  let value=query.get('lmnLang')||'';
  if(!value)try{value=sessionStorage.getItem('lmn.study-language.v1.code')||localStorage.getItem('lmnLang')||'';}catch{}
  return /^[a-z]{2,3}(?:[-_][a-z0-9]{2,8}){0,2}$/i.test(value)?value:'';
}

export function enhanceSequenceNav(activityId,nav) {
  if(!nav||!['letter-next','count-next'].includes(activityId)||nav.classList.contains('sequence-link-tray'))return;
  const query=new URLSearchParams(location.search), from=query.get('from'), lang=language(query);
  const primary=document.createElement('div');primary.className='sequence-link-badges';
  const secondary=document.createElement('div');secondary.className='sequence-secondary-links';
  for(const [route,label,file] of shortcuts){
    const a=document.createElement('a'),image=new Image(),url=new URL('/',location.origin);
    if(route!=='home')url.searchParams.set('go',route);
    if(route==='lessons'||route==='lesson')url.searchParams.set('unit','1');
    if(route==='lesson')url.searchParams.set('lesson','2');
    if(['student','demo'].includes(from))url.searchParams.set('from',from);
    if(lang)url.searchParams.set('lmnLang',lang);
    a.className='sequence-link-badge';a.href=url.href;a.target='_top';a.title=label;a.setAttribute('aria-label',label);a.dataset.route=route;
    image.alt='';image.src='/navigation/'+file;image.width=42;image.height=42;a.append(image);
    if(route==='lesson')a.id='lesson';
    a.addEventListener('click',event=>{
      if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      try{
        const shell=parent.LmnShortcutFrame;
        if(parent===window||!shell?.context(window)||typeof shell.go!=='function')return;
        if(!shell.goFromStudyDeck?.(window,route))shell.go(window,route);
        event.preventDefault();
      }catch{} // Standalone links still target the top level if the shell is unavailable.
    });
    primary.append(a);
  }
  for(const old of [...nav.children])if(old.id!=='lesson')secondary.append(old);
  nav.classList.add('sequence-link-tray');
  nav.replaceChildren(primary,secondary);
}
