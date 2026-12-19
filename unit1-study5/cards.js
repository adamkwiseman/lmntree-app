/* Shared ring-bound reader; Lesson 5 keeps its approved alternate art. */
window.LmnStudyDeck=(()=>{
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
  prev.setAttribute('aria-label','Previous card');next.setAttribute('aria-label','Next card');prev.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>';next.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h15m-7-7 7 7-7 7"/></svg>';head.append(prev,count);
  const [listen,record,compare]=['listen','record','compare'].map(k=>q('[data-player='+k+']'));
  for(const [b,label] of [[listen,'Listen'],[record,'Record'],[compare,'Play Together']])b.append(el('span','',label));
  listen.querySelector('svg').innerHTML='<path d="M3 9v6h4l5 4V5L7 9zm12-2v2.2c1.1.8 1.5 1.6 1.5 2.8s-.4 2-1.5 2.8V17a5.4 5.4 0 0 0 0-10zm3.1-2v2a7.1 7.1 0 0 1 0 10v2a9 9 0 0 0 0-14z"/>';
  const xlate=q('#xlateBtn');xlate.replaceChildren();
  xlate.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12"/><ellipse cx="16" cy="16" rx="6" ry="12"/><path d="M4 16h24M6.5 10.5h19M6.5 21.5h19"/></svg>');
  xlate.append(el('span','','Translate'));
  sub.append(q('#transPanel'));rec.append(record,q('[data-player=count]'));actions.append(listen,rec,xlate);
  waves.append(q('[data-player=modelWave]'),q('[data-player=userWave]'));
  footer.append(waves,compare,q('[data-player=status]'),next);
  p.append(head,q('#phoneMedia'),q('#phraseBox'),sub,actions,footer);
 }
 function set(stage,card,index,total,advance,customArt){
  const p=stage.querySelector('#practicePlayer'),count=stage.querySelector('.l5cardcount');
  const entry=customArt?images?.[String(card.card_order??index+1)]:null;
  const valid=entry&&(!entry.slide||entry.slide===card.recorder_slide)&&['wide','tall'].includes(entry.orientation)&&typeof entry.src==='string'&&/^\/unit1-study5\/art\/[\w-]+\.webp$/i.test(entry.src)?entry:null;
  p.style.removeProperty('--ring-media-ratio');p.dataset.orientation=valid?.orientation||'tall';count.textContent=(index+1)+' / '+total;
  count.setAttribute('aria-label','Card '+(index+1)+' of '+total);
  p.classList.remove('l5advancing');
  if(advance){void p.offsetWidth;p.classList.add('l5advancing');}
  return valid;
 }
 function fallback(stage){stage.querySelector('#practicePlayer').dataset.orientation='tall';}
 function size(stage,width,height){
  if(!(width>0&&height>0))return;
  const p=stage.querySelector('#practicePlayer'),ratio=Math.max(.25,Math.min(4,width/height));
  p.dataset.orientation=ratio>=1.2?'wide':'tall';
  p.style.setProperty('--ring-media-ratio',String(ratio));
 }
 // Only group letter sequences with a reviewed onset; ambiguous words stay plain.
 const first=Object.freeze({a:'a',about:'a',after:'a',again:'a',ahmed:'a',airport:'air',and:'a',are:'ar',at:'a',aunt:'au',away:'a',beach:'b',chair:'ch',cheese:'ch',child:'ch',china:'ch',chip:'ch',chop:'ch',choose:'ch',church:'ch',each:'ea',ear:'ear',early:'ear',east:'ea',easy:'ea',eat:'ea',eight:'eigh',eighteen:'eigh',eye:'eye',fish:'f',four:'f',he:'h',hear:'h',hello:'h',hour:null,hourly:null,honest:null,honor:null,honour:null,one:null,once:null,two:'t',u:'u',an:'a',am:'a',paper:'p',passport:'p',please:'p',stop:'s',sit:'s',seat:'s',window:'w',bag:'b',book:'b',food:'f',fly:'f',go:'g',get:'g',can:'c',"can't":'c',could:'c',come:'c',country:'c',cut:'c',class:'c',clock:'c',clean:'c',call:'c',cold:'c',colour:'c',close:'c',cat:'c',card:'c',carry:'c',car:'c',case:'c',camera:'c',cabin:'c',help:'h',us:'u',ask:'a',asks:'a',asked:'a',asking:'a',officer:'o',office:'o',old:'o',okay:'o',only:'o',open:'o',over:'o',other:'o',another:'a',apple:'a',all:'a',also:'a',any:'a',answer:'a',eleven:'e',end:'e',english:'e',every:'e',everyone:'e',everything:'e',empty:'e',eraser:'e',even:'e',enter:'e',excuse:'e',exit:'e',inside:'i',if:'i',into:'i',its:'i',"isn't":'i',itself:'i',under:'u',understand:'u',until:'u',umbrella:'u',uncle:'u',orange:'o',or:'or',order:'or',officers:'o',khaled:'kh',khaleed:'kh',"who's":'wh',"where's":'wh',"we're":'w',"you're":'y',"they're":'th',"don't":'d',"doesn't":'d',"didn't":'d',"let's":'l',"that's":'th',here:'h',hi:'h',his:'h',how:'h',hundred:'h',i:'i',ice:'i',in:'i',is:'i',it:'i',"it's":'i',"i'm":'i',know:'kn',knee:'kn',knife:'kn',name:'n',of:'o',off:'o',on:'o',our:'ou',out:'ou',outside:'ou',plane:'p',red:'r',school:'s',she:'sh',shoe:'sh',shop:'sh',shirt:'sh',ship:'sh',short:'sh',show:'sh',shut:'sh',shoes:'sh',should:'sh',shower:'sh',three:'th',thirteen:'th',thirty:'th',thank:'th',thanks:'th',that:'th',the:'th',them:'th',then:'th',there:'th',these:'th',they:'th',think:'th',this:'th',those:'th',through:'th',up:'u',use:'u',was:'w',wash:'w',watch:'w',we:'w',well:'w',what:'wh',"what's":'wh',when:'wh',where:'wh',which:'wh',white:'wh',who:'wh',why:'wh',write:'wr',wrong:'wr',yellow:'y',yes:'y',you:'y',your:'y'});
 function highlight(el,token){
  const m=/^([^a-z]*)([a-z][a-z’']*)/i.exec(token);if(!m)return;
  const d=el.ownerDocument,key=m[2].toLowerCase().replace(/’/g,"'"),letters=key.match(/^[a-z]+/)?.[0];
  const prefix=Object.hasOwn(first,key)?first[key]:(/^[bdfghjklmnprstvwz][aeiou]/.test(letters||'')||/^[bcdfghjkmnprst]([lrw])/.test(letters||'')?letters[0]:null);
  if(!prefix)return;
  const span=d.createElement('strong');span.className='l5first';span.textContent=m[2].slice(0,prefix.length);
  el.replaceChildren(d.createTextNode(m[1]),span,d.createTextNode(token.slice(m[1].length+prefix.length)));
 }
 function feedback(el,good){
  const cut='study-smiley-mask',box=good?'160 63 624 624':'986 63 624 624';
  const centre=good?470:1298, badge=good?680:1507;
  el.classList.add('lmn-pace-face');
  el.innerHTML='<svg viewBox="'+box+'" aria-hidden="true" focusable="false"><defs><clipPath id="'+cut+'"><ellipse cx="'+centre+'" cy="374" rx="302" ry="307"/><circle cx="'+badge+'" cy="586" r="97"/></clipPath></defs><image href="/unit1-study5/feedback-faces.webp" width="1774" height="887" clip-path="url(#'+cut+')"/></svg>';
 }
 return {load,mount,set,fallback,size,highlight,feedback};
})();
