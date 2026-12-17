/* The ring deck progressively enhances only Unit 1 Lesson 5. */
window.LmnStudy5=(()=>{
 let images=null,pending=null;
 function load(){
  if(pending)return pending;
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),3000);
  pending=fetch('/unit1-study5/art.json',{signal:ctrl.signal}).then(r=>r.ok?r.json():null)
   .then(data=>{images=data?.cards||null;}).catch(()=>{}).finally(()=>{clearTimeout(timer);if(!images)pending=null;});
  return pending;
 }
 function mount(stage){
  const d=stage.ownerDocument,q=s=>stage.querySelector(s),p=q('#practicePlayer');
  for(const s of ['#phoneMedia','#phraseBox','#transPanel','#xlateBtn','[data-n=PREV]','[data-n=NEXT]'])q(s).removeAttribute('style');
  const el=(tag,cls,text)=>{const n=d.createElement(tag);n.className=cls;if(text)n.textContent=text;return n;};
  const head=el('div','l5head'),sub=el('div','l5subtitle'),actions=el('div','l5actions'),rec=el('div','l5recordWrap'),footer=el('div','l5footer'),waves=el('div','l5waves');
  const prev=q('[data-n=PREV]'),next=q('[data-n=NEXT]'),count=el('span','l5cardcount');
  prev.setAttribute('aria-label','Previous card');next.setAttribute('aria-label','Next card');prev.textContent='←';next.textContent='→';head.append(prev,count);
  const [listen,record,compare]=['listen','record','compare'].map(k=>q('[data-player='+k+']'));
  for(const [b,label] of [[listen,'Listen'],[record,'Record'],[compare,'Play Together']])b.append(el('span','',label));
  const xlate=q('#xlateBtn');xlate.textContent='🌐 Translate';
  sub.append(q('#transPanel'));rec.append(record,q('[data-player=count]'));actions.append(listen,rec,xlate);
  waves.append(q('[data-player=modelWave]'),q('[data-player=userWave]'));
  footer.append(waves,compare,q('[data-player=status]'),next);
  p.append(head,q('#phoneMedia'),q('#phraseBox'),sub,actions,footer);
 }
 function set(stage,card,index,total,advance){
  const p=stage.querySelector('#practicePlayer'),count=stage.querySelector('.l5cardcount');
  const entry=images?.[String(card.card_order??index+1)];
  const valid=entry&&(!entry.slide||entry.slide===card.recorder_slide)&&['wide','tall'].includes(entry.orientation)&&typeof entry.src==='string'&&/^\/unit1-study5\/art\/[\w-]+\.webp$/i.test(entry.src)?entry:null;
  p.dataset.orientation=valid?.orientation||'tall';count.textContent=(index+1)+' / '+total;
  count.setAttribute('aria-label','Card '+(index+1)+' of '+total);
  p.classList.remove('l5advancing');
  if(advance){void p.offsetWidth;p.classList.add('l5advancing');}
  return valid;
 }
 function fallback(stage){stage.querySelector('#practicePlayer').dataset.orientation='tall';}
 const first=Object.freeze({airport:'air',thank:'th',thanks:'th',this:'th',there:'th',that:'th',then:'th',the:'th',what:'wh',"what's":'wh',where:'wh',out:'ou',our:'ou'});
 function highlight(el,token){
  const m=/^([^a-z]*)([a-z][a-z’']*)/i.exec(token);if(!m)return;
  const d=el.ownerDocument,key=m[2].toLowerCase().replace(/’/g,"'"),prefix=Object.hasOwn(first,key)?first[key]:key[0];
  const span=d.createElement('strong');span.className='l5first';span.textContent=m[2].slice(0,prefix.length);
  el.replaceChildren(d.createTextNode(m[1]),span,d.createTextNode(token.slice(m[1].length+prefix.length)));
 }
 return {load,mount,set,fallback,highlight};
})();
