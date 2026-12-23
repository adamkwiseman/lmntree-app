/* LMN Tree · Unit 2. Physical page turns and worksheet based on the approved Unit 1 Lesson 3 reader.
   Use openManga(element, book) on a full-size container. Call its disposer before changing routes.
   A page has text, art, rail, optional extra, audio, times in seconds and onsets. Quiz answer is zero-based. */
(() => {
'use strict';
const icons={
 speaker:'<path fill="currentColor" stroke="none" d="M2 8h4l5-4v16l-5-4H2z"/><path d="M15 8q4 4 0 8M18 5q7 7 0 14"/>',
 globe:'<circle cx="12" cy="12" r="9.7"/><ellipse cx="12" cy="12" rx="4.2" ry="9.7"/><path d="M3 9h18M3 15h18"/>',
 book:'<path d="M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 5v15"/>',
 left:'<path d="M19 12H5m7-7-7 7 7 7"/>',right:'<path d="M5 12h14m-7-7 7 7-7 7"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',check:'<path d="m4 12 5 5L20 6"/>',
 play:'<path d="M6 4v16l14-8z" fill="currentColor"/>',pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>'
};
const svg=(key)=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1">'+icons[key]+'</svg>';
const el=(type,cls='',txt='')=>{
  const n=document.createElement(type);if(cls)n.className='u2m-'+cls;if(txt)n.textContent=txt;return n;
};
function label(n,name){n.setAttribute('aria-label',name);n.title=name;}
function icon(n,key){n.innerHTML=svg(key);}
function button(name,fn,cls='',key=''){
 const b=el('button',cls);b.type='button';label(b,name);b.onclick=fn;if(key)icon(b,key);return b;
}
function action(name,key,fn,extra=''){
 const b=button(name,fn,'icon',key);if(extra)b.classList.add('u2m-'+extra);return b;
}
function image(src,alt=''){
 const i=el('img');i.src=src;i.alt=alt;i.draggable=false;return i;
}
const mounted=new WeakMap();
window.openManga=function openManga(container,book){
 mounted.get(container)?.();
 const {pages,quiz=[],title,cover:coverURL,desk,room:classroom,directions={}}=book;
 if(!Array.isArray(pages)||!pages.length)throw Error('No pages supplied for the book');
 const root=el('section');root.className='u2m';root.setAttribute('aria-label',title);root.lang='en';root.dir='ltr';
 const backdrop=src=>src?'url("'+new URL(src,document.baseURI).href+'")':'none';
 root.style.setProperty('--u2mdesk',backdrop(desk));root.style.setProperty('--u2mroom',backdrop(classroom));
 if(typeof book.translate!=='function')root.dataset.offline='true';
 root.style.setProperty('--ratio',String(book.coverRatio||(book.coverTitleBaked?2/3:.8)));
 const slot=el('div','slot'),live=el('div','live'),notice=el('div','notice');
 live.setAttribute('role','status');notice.setAttribute('role','status');notice.hidden=true;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),timers=new Set(),animations=new Set();
 let state='',index=-1,viewEpoch=0,soundEpoch=0,disposed=false,reading=false,paused=false;
 let waitAudio=null,voiceBtn=null,wordSpans=[],hot=-1,teacher=null,done=new Set(),speaking=null,turnAudio=null,noticeTimer=null;
 const messages={open:'Open the book and read it.',paper:'Now answer the questions.',good:'That’s right!',again:'Try again.',done:'Great work!'};
 const speech=key=>typeof key==='string'?directions[key]?.text||messages[key]:key.text;
 const source=key=>typeof key==='string'?(directions[key]?.audio||directions[key]):key?.audio;
 function goFocus(n,reveal=false){
  if(!disposed&&n?.isConnected){n.focus({preventScroll:true});if(reveal)n.scrollIntoView({block:'nearest',inline:'nearest'});}
 }
 function later(delay,fn){
  const epoch=viewEpoch;
  const t=setTimeout(()=>{timers.delete(t);if(!disposed&&epoch===viewEpoch)fn();},delay);
  timers.add(t);return t;
 }
 function animate(node,frames,duration,options={}){
  if(reduce.matches||!node.animate)return;
  const animation=node.animate(frames,{duration,easing:'cubic-bezier(.35,.02,.29,1)',...options});
  animations.add(animation);animation.onfinish=()=>animations.delete(animation);
 }
 function unavailable(message='Audio unavailable. Tap the speaker to retry.'){
  if(noticeTimer!=null){clearTimeout(noticeTimer);timers.delete(noticeTimer);}
  notice.hidden=false;notice.textContent=message;
  noticeTimer=later(3000,()=>{notice.hidden=true;noticeTimer=null;});
 }
 function highlight(n=-1){
  if(hot===n)return;
  wordSpans[hot]?.classList.remove('u2m-lit');hot=n;wordSpans[n]?.classList.add('u2m-lit');
 }
 function voiceUI(){
  if(!voiceBtn)return;
  label(voiceBtn,reading?(paused?'Resume reading':'Pause reading'):'Hear this page');
  icon(voiceBtn,reading?(paused?'play':'pause'):'speaker');
 }
 function quiet(){
  ++soundEpoch;
  if(waitAudio!==null){clearTimeout(waitAudio);timers.delete(waitAudio);waitAudio=null;}
  if(speaking)speaking.end();
  if(turnAudio){turnAudio.pause();turnAudio=null;}
  book.stop?.();highlight();reading=paused=false;voiceUI();
 }
 function change(next){
  ++viewEpoch;quiet();state=next;voiceBtn=null;wordSpans=[];
  timers.forEach(clearTimeout);timers.clear();noticeTimer=null;notice.hidden=true;
  animations.forEach(a=>a.cancel());animations.clear();
  root.scrollTop=0;slot.replaceChildren();live.textContent='';
 }
 function rustle(){
  if(!book.turnSound||document.hidden||disposed)return;
  const s=new Audio(book.turnSound);turnAudio=s;s.volume=.15;
  s.play().catch(()=>{});
 }
 // Word markers are anchored to the actual recording clock, even after a pause.
 async function say(key,manual=false,read=false){
  if(disposed||document.hidden)return;
  quiet();notice.hidden=true;
  const epoch=soundEpoch,src=source(key);
  if(!src||typeof src!=='string'){
   if(manual||read)unavailable('Recording not available for this line.');
   return;
  }
  const voice=new Audio(src),times=read?key.times||key.starts:null;
  let tick=0,settled=false;
  if(read){reading=true;voiceUI();}
  await new Promise(resolve=>{
   function end(){
    if(settled)return;
    settled=true;cancelAnimationFrame(tick);
    voice.onended=voice.onerror=null;voice.pause();
    if(speaking?.voice===voice)speaking=null;
    if(soundEpoch===epoch&&!disposed){reading=paused=false;highlight();voiceUI();}
    resolve();
   }
   function fail(e){
    if(!settled&&!disposed&&soundEpoch===epoch)unavailable(e?.name==='NotAllowedError'?'Tap the speaker to play.':undefined);
    end();
   }
   function mark(){
    if(settled||epoch!==soundEpoch||!times?.length||voice.paused)return;
    const position=voice.currentTime;
    let w=-1;
    while(w+1<times.length&&Number(times[w+1])<=position)w++;
    highlight(w);tick=requestAnimationFrame(mark);
   }
   function begin(){
    cancelAnimationFrame(tick);
    voice.play().then(()=>{if(!settled)mark();}).catch(fail);
   }
   speaking={voice,end,begin};voice.onended=end;voice.onerror=fail;begin();
  });
 }
 function translate(key){
  quiet();notice.hidden=true;
  const epoch=soundEpoch;
  const fail=()=>{if(!disposed&&epoch===soundEpoch)unavailable('Translation unavailable. Tap the globe to retry.');};
  if(!book.translate){fail();return;}
  try{Promise.resolve(book.translate(speech(key))).then(ok=>{if(ok===false)fail();}).catch(fail);}catch{fail();}
 }
 function schedule(delay,fn){waitAudio=later(delay,()=>{waitAudio=null;if(!document.hidden)fn();});}
 function toggle(){
  if(reading&&speaking){
   paused=!paused;if(paused)speaking.voice.pause();else speaking.begin();voiceUI();
  }else say(pages[index],true,true);
 }
 function cleanup(){
  if(disposed)return;
  disposed=true;change('closed');document.removeEventListener('keydown',keys,true);
  document.removeEventListener('visibilitychange',onHide);window.removeEventListener('pagehide',onHide);
  root.remove();mounted.delete(container);
 }
 function exit(complete=false){
  if(disposed)return;
  cleanup();if(complete)book.bookDone?.();book.exit?.(complete);
 }
 function onHide(){if(!disposed)quiet();}
 const close=action('Return to Practice & Read','close',()=>exit(),'exit');
 root.append(slot,live,notice,close);container.replaceChildren(root);mounted.set(container,cleanup);
 function layout(){
  const view=el('div','view'),center=el('div','center'),bar=el('nav','actions');
  bar.setAttribute('aria-label','Book controls');view.append(center,bar);slot.append(view);return [center,bar];
 }
 function room(){
  const r=el('div','room');r.append(image(classroom||desk,''));slot.append(r);return r;
 }
 function dress(node){
  const pic=image(coverURL);pic.style.objectPosition=book.coverPosition||'50% 50%';node.append(pic);
  if(pic.complete&&pic.naturalWidth)ratio();else pic.addEventListener('load',ratio,{once:true});
  function ratio(){
   if(disposed||book.coverRatio)return;
   const r=pic.naturalWidth/pic.naturalHeight;
   if(r>=.54&&r<=.98)root.style.setProperty('--ratio',r);
  }
  if(book.coverTitleBaked)return;
  const words=title.toUpperCase().trim().split(/\s+/);
  let cut=0,score=Infinity;
  if(words.length>1&&title.length>8){
   for(let i=1;i<words.length;i++){
    const n=Math.abs(words.slice(0,i).join(' ').length-words.slice(i).join(' ').length*.87);
    if(n<score){score=n;cut=i;}
   }
  }
  const rows=cut?[words.slice(0,cut).join(' '),words.slice(cut).join(' ')]:[words.join(' ')];
  const plate=el('div','title');plate.setAttribute('aria-hidden','true');plate.dataset.lines=rows.length;
  const NS='http://www.w3.org/2000/svg',type=document.createElementNS(NS,'svg');
  type.setAttribute('viewBox','0 0 800 '+(rows.length===1?'166':'300'));
  type.setAttribute('preserveAspectRatio','none');
  for(const [j,name]of rows.entries()){
   const text=document.createElementNS(NS,'text');text.textContent=name;
   text.setAttribute('x','400');text.setAttribute('y',j?'268':'127');
   text.setAttribute('text-anchor','middle');text.setAttribute('lengthAdjust','spacingAndGlyphs');
   text.setAttribute('textLength',String(Math.min(name.length*144,j?720:704)));
   type.append(text);
  }
  plate.append(type);node.append(plate);
 }
 function cover(initial=false){
  change('cover');index=-1;
  const [center,bar]=layout(),c=el('div','cover'),open=()=>page(0,true);
  const art=button('Open '+title,open,'art');dress(art);c.append(art);
  if(book.titleAudio)c.append(action('Hear the title','speaker',()=>say({text:title,audio:book.titleAudio},true),'name'));
  center.append(c);
  const launch=action('Open the book','book',open,'gold');launch.classList.add('u2m-open');
  bar.append(action('Hear the directions','speaker',()=>say('open',true)),launch,
             action('Translate the directions','globe',()=>translate('open'),'purple'));
  if(initial&&!reduce.matches&&classroom){
   const intro=room();intro.classList.add('u2m-intro');intro.setAttribute('aria-hidden','true');later(1250,()=>intro.remove());
  }
  live.textContent=title;goFocus(art);
  schedule(initial&&!reduce.matches&&classroom?1220:85,()=>say('open'));
 }
 function textLine(item){
  const p=el('p','caption'),line=item.text;
  p.setAttribute('aria-label',line);p.style.setProperty('--letters',line.length);
  if(line.length>30)p.classList.add('u2m-long');
  if(line.length>39)p.classList.add('u2m-longer');
  wordSpans=line.trim().split(/\s+/).map((token,i)=>{
   const word=el('span','word'),start=token.search(/[a-z]/i);
   const on=item.onsets?.[i]??(token.match(/[a-z]+/i)?.[0].match(/^(?:thr|sch|scr|shr|spl|spr|str|squ|sh|ch|th|ph|wh|kn|wr|qu|bl|br|cl|cr|dr|fl|fr|gl|gr|pl|pr|sk|sl|sm|sn|sp|st|sw|tr|ee|ea|oo|ou|oi|ai|au|[a-z])/i)?.[0]);
   if(i>0)p.append(' ');
   if(on&&start>=0&&token.slice(start,start+on.length).toLowerCase()===on.toLowerCase()){
    word.append(token.slice(0,start),el('strong','',token.slice(start,start+on.length)),token.slice(start+on.length));
   }else word.textContent=token;
   p.append(word);return word;
  });
  return p;
 }
 // Percentages in a page's printable area. Both panels share one physical diagonal
 // and use a constant gap on either side, so the printed panels never overlap.
 const cuts=[
  [58,43,53,68], [39,54,68,53], [61,47,55,63],
  [49,37,64,51], [41,56,53,67], [57,44,68,53]
 ];
 // The five counters are generated from the lesson data, never read from the illustration.
 // [2,3] asks a counting question. [2,'+',3,'=',5] adds signs and a numeral result.
 function counters(tokens){
  const tag=el('div','sum');
  tag.setAttribute('role','img');
  tag.setAttribute('aria-label',tokens.includes('+')?tokens.join(' '):tokens.join(' and ')+' counters');
  let total=false;
  for(const value of tokens){
   if(value==='=')total=true;
   if(typeof value==='number'&&!total){
    const group=el('span','beads');tag.append(group);
    for(let k=0;k<value;k++)group.append(el('i'));
   }else tag.append(el('b','',String(value)));
  }
  return tag;
 }
 function panel(item,role,corners){
  const fig=el('figure','picture'),pic=image(item[role],item[role+'Alt']||'');
  const focus=item[role+'Focus'];
  pic.style.objectPosition=Array.isArray(focus)?focus[0]+'% '+focus[1]+'%':focus||'50% 47%';
  if(item[role+'Fit']==='portrait'){
   fig.classList.add('focus-strip');
   const x=Math.min(100,Math.max(0,(focus[0]-11.5)/.77));
   fig.style.setProperty('--focus',x+'% '+focus[1]+'%');
  }
  if(item[role+'Fit']==='contain'||(role==='rail'&&!item.railFit))fig.classList.add('u2m-contain');
  fig.dataset.panel=role;fig.append(pic);
  const [a,b,c,d]=corners,top=Math.min(a,b),h=Math.max(c,d)-top;
  fig.style.setProperty('--top',top+'%');fig.style.setProperty('--height',h+'%');
  fig.style.setProperty('--poly','polygon(0 '+(a-top)/h*100+'%,100% '+(b-top)/h*100+'%,100% '+(c-top)/h*100+'%,0 '+(d-top)/h*100+'%)');
  return fig;
 }
 function spread(item){
  const stage=el('div','stage'),paper=el('div','spread'),left=el('div','leaf'),right=el('div','leaf');
  const [a,b,c,d]=cuts[index%cuts.length],first=el('div','print'),second=el('div','print');
  const variant=index%cuts.length+1;
  stage.dataset.n=paper.dataset.n=left.dataset.n=right.dataset.n=variant;
  left.classList.add('u2m-left');right.classList.add('u2m-right');
  left.append(first);right.append(second);
  paper.append(left,right);stage.append(paper,el('div','mark'));
  const roles=['art','rail','extra'].filter((k,i,all)=>item[k]&&!all.slice(0,i).some(s=>item[k]===item[s]));
  const boxes={art:[0,0,b-1.15,a-1.15],extra:[a+1.15,b+1.15,100,100],rail:[0,0,d,c]};
  const all=roles.map(role=>panel(item,role,boxes[role]));
  const caption=textLine(item);
  if(item.dots?.length){
   const host=all.find(node=>node.dataset.panel==='rail')||all[0];
   host.append(counters(item.dots));
  }
  function arrange(){
   const portraits=all.filter(node=>{
    const pic=node.firstElementChild;
    return (pic.naturalWidth&&pic.naturalWidth/pic.naturalHeight<1.17)||node.classList.contains('u2m-contain')||node.classList.contains('focus-strip');
   });
   const wide=all.filter(node=>!portraits.includes(node));
   for(const [n,fig] of portraits.entries()){
    fig.dataset.aspect='tall';
    const pic=fig.firstElementChild;
    if(pic.naturalWidth&&pic.naturalWidth/pic.naturalHeight<.59)fig.dataset.narrow='true';
    if(!item[fig.dataset.panel+'Focus'])fig.firstElementChild.style.objectPosition='50% 11%';
   }
   let mode='wide',reverse=false,hero=[],aside=[];
   if(portraits.length===1){
    mode=wide.length>1?'column':'paired';
    hero=portraits;aside=wide;
    reverse=variant%2===0;
   }else if(portraits.length===2&&wide.length){
    mode='twins';hero=portraits;aside=wide;
    reverse=variant%2===1;
   }else if(portraits.length){
    mode=portraits.length===3?'triptych':'paired';
    hero=[portraits[0]];aside=portraits.slice(1);
    reverse=variant===3||variant===5;
   }else{
    mode=wide.length<3?'duet':'wide';
    hero=wide.length===3?[wide[0],wide[2]]:[wide[0]];aside=wide.slice(1,2);
   }
   for(const node of [paper,left,right]){
    node.dataset.mode=mode;
    node.dataset.reverse=String(reverse);
   }
   const large=reverse?second:first,small=reverse?first:second;
   large.className='u2m-print u2m-large';small.className='u2m-print u2m-small';
   for(const [n,fig]of hero.entries())fig.dataset.slot='lead'+n;
   for(const [n,fig]of aside.entries())fig.dataset.slot='side'+n;
   large.replaceChildren(...hero);small.replaceChildren(...aside);
   const feature=mode==='column'&&(variant===3||variant===4);
   for(const node of [paper,left,right])node.dataset.feature=String(feature);
   (feature?large:small).append(caption);
  }
  arrange();
  if(all.some(fig=>!fig.firstElementChild.naturalWidth)){
   const token=viewEpoch;
   Promise.all(all.map(fig=>fig.firstElementChild.decode().catch(()=>{}))).then(()=>{
    if(!disposed&&viewEpoch===token)arrange();
   });
  }
  return stage;
 }
 function celebrate(sheet){
  if(reduce.matches)return;
  const burst=el('div','sparks');burst.setAttribute('aria-hidden','true');
  for(let i=0;i<18;i++){
   const chip=el('span');burst.append(chip);const a=i*2.4;
   animate(chip,[{opacity:0,transform:'scale(.15)'},{offset:.45,opacity:1,transform:'translate('+95*Math.cos(a)+'px,'+(-104+62*Math.sin(a))+'px) rotate('+(i*79)+'deg)'},{opacity:0,transform:'translate('+126*Math.cos(a)+'px,'+(50+82*Math.sin(a))+'px) rotate('+(i*120)+'deg)'}],975,{delay:i*13});
  }
  sheet.append(burst);later(1250,()=>burst.remove());
 }
 function coverTurn(stage,closing=false) {
   if(reduce.matches)return;
   const face=el('div','opening');face.setAttribute('aria-hidden','true');dress(face);stage.append(face);
   const frames=[
     {transform:'perspective(1600px) rotateY(0deg)',filter:'brightness(1)'},
     {transform:'perspective(1600px) rotateY(-58deg)',filter:'brightness(.82)'},
     {transform:'perspective(1600px) rotateY(-145deg)',filter:'brightness(.97)'}
   ];
   animate(face,closing?frames.reverse():frames,735,{fill:'forwards'});
   if(!closing)later(750,()=>face.remove());
 }
 // A flexible leaf made of parallel strips. Adjacent edges share the same
 // coordinates as the bend travels from the outer edge to the binding.
 function turn(stage,old,back) {
   if(reduce.matches||!stage.animate||!old)return;
   const layer=el('div','turn');layer.setAttribute('aria-hidden','true');layer.inert=true;stage.append(layer);
   const now=stage.querySelector('.u2m-spread');
   const portrait=now.clientHeight>now.clientWidth;
   const half=layer.clientWidth*(portrait?1:.5);
   if(!half){layer.remove();return;}
   if(!portrait) {
     const still=old.cloneNode(true);
     still.classList.add('u2m-still');still.setAttribute('aria-hidden','true');
     still.style.clipPath=back?'inset(0 0 0 50%)':'inset(0 50% 0 0)';
     stage.insertBefore(still,layer);later(700,()=>still.remove());
   }
   if(back)layer.style.transform='scaleX(-1)';
   const from=portrait?old:old.children[back?0:1];
   const to=portrait?null:now.children[back?1:0];
   const strips=portrait?10:14,frames=18,step=half/strips;
   const samples=Array.from({length:strips},()=>[]);
   for(let k=0;k<=frames;k++) {
     const t=k/frames;let x=0,z=0;
     for(let j=0;j<strips;j++) {
       const s=(j+.5)/strips;
       const angle=Math.PI*t+Math.sin(Math.PI*t)*.94*(s-.54);
       samples[j].push({transform:'translate3d('+x+'px,0,'+z+'px) rotateY('+(-angle)+'rad)'});
       x+=step*Math.cos(angle);z+=step*Math.sin(angle);
     }
   }
   for(let j=0;j<strips;j++) {
     const strip=el('div','strip');strip.style.width=step+1+'px';
     if(portrait)strip.style.left='0';
     for(const side of [0,1]) {
       const face=el('div','face');if(side)face.classList.add('u2m-back');
       face.style.setProperty('--leaf-w',half+'px');
       face.style.setProperty('--leaf-x',-(side?strips-j-1:j)*step+'px');
       const src=side?to:from;
       if(src) {
         const content=src.cloneNode(true);content.style.width=half+'px';
         content.dataset.n=src.dataset.n||old.dataset.n;
         content.style.left=-(side?strips-j-1:j)*step+'px';
         if(back)content.style.transform='scaleX(-1)';
         face.append(content);
       }
       strip.append(face);
     }
     layer.append(strip);animate(strip,samples[j],726,{fill:'forwards'});
   }
   later(735,()=>layer.remove());
 }
 function page(n,opening=false) {
   if(disposed)return;
   if(n<0){cover();rustle();return;}
   if(n>=pages.length){if(quiz.length)outro();else exit(true);return;}
   const old=slot.querySelector('.u2m-spread'),back=n<index;
   change('page');index=n;rustle();
   const item=pages[index],[center,bar]=layout(),book=spread(item);
   center.append(book);
   const before=action(n?'Previous page':'Back to cover','left',()=>page(n-1));
   const forward=action(n===pages.length-1?'Finish the story':'Next page','right',()=>page(n+1),'gold');
   voiceBtn=action('Hear this page','speaker',toggle,'green');
   const pageNum=el('span','tally',(n+1)+' / '+pages.length);
   bar.append(before,voiceBtn,pageNum,action('Translate this page','globe',()=>translate(item),'purple'),forward);
   if(opening)coverTurn(book);else turn(book,old,back);
   live.textContent='Page '+(n+1)+' of '+pages.length;
   goFocus(back?before:forward);
   if(item.audio)schedule(reduce.matches?85:(opening?850:810),()=>say(item,false,true));
   else unavailable();
 }
 function outro() {
   if(state!=='page')return;
   const stage=slot.querySelector('.u2m-stage');
   change('closing');rustle();
   const [center,bar]=layout();bar.style.height='var(--size)';center.append(stage);
   stage.querySelectorAll('.u2m-turn,.u2m-opening').forEach(x=>x.remove());coverTurn(stage,true);
   animate(stage,[{transform:'scale(1)'},{transform:'translateX(-9%) scale(.72)',opacity:0}],690,{fill:'forwards'});
   later(reduce.matches?10:690,showRoom);
 }
 function showRoom() {
   change('room');const r=room(),cue=el('div','cue');
   animate(r.firstChild,[{transform:'scale(2.9)',transformOrigin:'51% 81%'},{transform:'scale(1)'}],505);
   const sheet=button('Open the question sheet',openQuiz,'paper');
   sheet.innerHTML='<svg aria-hidden="true" viewBox="0 0 220 136" fill="none" stroke="#213e58" stroke-width="5" stroke-linecap="round"><path d="M64 16h92M44 47h139M44 86h130" /><path d="M55 62h32m35 0h40M55 104h32m35 0h40" stroke="#6891b4"/><g stroke="#bc4241" stroke-width="3"><circle cx="32" cy="46" r="5"/><circle cx="32" cy="86" r="5"/></g><path d="m166 115 20-12 31-45-13-8-31 45Z" fill="#ffc54d" stroke-width="4"/></svg>';
   function direct(manual=false){teacher=say('paper',manual);return teacher;}
   cue.append(action('Hear the directions','speaker',()=>direct(true)),el('span','',speech('paper')),
              action('Translate the directions','globe',()=>{teacher=null;translate('paper');},'purple'));
   r.append(cue,sheet);goFocus(sheet);
   teacher=null;schedule(reduce.matches?50:510,()=>direct());
   async function openQuiz(){
     if(state!=='room'||sheet.disabled)return;
     sheet.disabled=true;
     if(!teacher&&waitAudio!==null)direct();
     if(teacher)await teacher;
     if(state!=='room'||disposed)return;
     quiet();state='zoom';rustle();
     animate(r,[{transform:'scale(1)'},{transform:'scale(3.1)',opacity:0}],420,{fill:'forwards'});
     r.style.transformOrigin='50% 81%';
     later(reduce.matches?10:425,worksheet);
   }
 }
 function worksheet(){
   change('quiz');done.clear();
   const box=el('div','quizroom'),sheet=el('section','sheet'),heading=el('h2','','After the story');
   heading.tabIndex=-1;sheet.append(heading);
   const foot=el('footer','footer'),again=button('Read again',()=>page(0,true),'read','book');
   again.append('Read again');
   const leave=button('Done',()=>exit(true),'done','check');leave.append('Done');leave.disabled=true;
   foot.append(again,leave);
   const rows=[];
   for(const [i,item] of quiz.entries()) {
     const row=el('section','question'),head=el('div','qhead'),prompt=el('h3'),text=item.text,stem=item.stem||text.split(' ')[0];
     row.setAttribute('aria-label',text);
     const start=el('span','stem',stem);
     start.append(button('Translate '+stem,()=>translate({text:stem}),'micro','globe'));
     prompt.append((i+1)+'. ',start,text.slice(stem.length));
     const speaker=action('Hear question '+(i+1),'speaker',()=>say(item,true));
     head.append(prompt,speaker);
     const list=el('div','answerlist'),feedback=el('div','feedback');feedback.setAttribute('role','status');
     const choices=item.choices.map((_,i)=>i);
     for(let c=choices.length-1;c>0;--c){const j=Math.floor(Math.random()*(c+1));[choices[c],choices[j]]=[choices[j],choices[c]];}
     const pickers=[];
     for(const key of choices) {
       const pair=el('div','pair'),answer=item.choices[key].text,pick=button(answer,()=>respond(key,pair),'select');
       pick.textContent=answer;pickers.push(pick);
       const listen=button('Hear '+answer,()=>say(item.choices[key],true),'hear','speaker');
       pair.append(pick,listen);list.append(pair);
     }
     row.append(head,list,feedback);sheet.append(row);rows.push({row,speaker,pickers});
     async function respond(key,pair) {
       if(disposed||state!=='quiz'||done.has(i))return;
       for(const child of list.children)child.classList.remove('u2m-retry');
       if(key!==item.answer){
         feedback.textContent=speech('again');pair.classList.add('u2m-retry');say('again');return;
       }
       done.add(i);pair.classList.add('u2m-correct');feedback.classList.add('u2m-win');
       for(const p of pickers)p.disabled=true;
       leave.disabled=done.size<quiz.length;
       const next=quiz.findIndex((q,n)=>!done.has(n)),keyFeedback=next<0?'done':'good';
       feedback.textContent=speech(keyFeedback);
       if(next<0)celebrate(sheet);
       const token=viewEpoch;
       const readingFeedback=say(keyFeedback),sound=soundEpoch;
       if(next<0)goFocus(leave,true);else goFocus(rows[next].pickers[0],true);
       await readingFeedback;
       if(disposed||token!==viewEpoch||sound!==soundEpoch||next<0||done.has(next))return;
       schedule(105,()=>say(quiz[next]));
     }
   }
   sheet.append(foot);box.append(sheet);slot.append(box);goFocus(heading);
   animate(sheet,[{opacity:.45,transform:'translateY(8%) scale(.68) rotate(3deg)'},{opacity:1,transform:'none'}],335);
   schedule(reduce.matches?90:395,()=>say(quiz[0]));
 }
 function keys(e){
   if(disposed||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat)return;
   if(document.activeElement!==document.body&&!root.contains(document.activeElement))return;
   const k=e.key;
   if(k==='Escape'){if(state==='page')cover();else exit();}
   else if(k==='ArrowLeft'&&state==='page')page(index-1);
   else if(k==='ArrowRight'&&state==='page')page(index+1);
   else if(k==='ArrowRight'&&state==='cover')page(0,true);
   else if(k===' '&&state==='page'&&document.activeElement?.tagName!=='BUTTON')toggle();
   else return;
   e.preventDefault();e.stopPropagation();
 }
 document.addEventListener('keydown',keys,true);document.addEventListener('visibilitychange',onHide);window.addEventListener('pagehide',onHide);
 cover(true);return cleanup;
};
})();

