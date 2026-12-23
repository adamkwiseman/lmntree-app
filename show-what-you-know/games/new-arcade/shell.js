'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), el=(tag,cls)=>{const a=document.createElement(tag);if(cls)a.className=cls;return a};
const iconpaths={
 play:'<path fill="currentColor" d="M5 3.7a1.4 1.4 0 0 1 2-1.1L21 11a1.2 1.2 0 0 1 0 2L7 21.4a1.4 1.4 0 0 1-2-1.1Z" stroke="none"/>',
 pause:'<path d="M7.5 4v16M16.5 4v16" stroke-width="4.6"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.6" ry="10"/><path d="M2.7 8.2h18.6M2.7 15.8h18.6"/>',
 star:'<path d="m12 2 3.1 6.4 7.2 1-5.2 5 1.2 7L12 18l-6.3 3.4 1.2-7-5.2-5 7.2-1Z"/>',
 volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q6 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
 full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 shrink:'<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
 restart:'<path d="M3.3 9a9 9 0 1 1 .4 7M3 3.5V10h6.5"/>',
 game:'<path d="M8 5.5h8c3.2 0 4 2.2 4.8 5.5l1.4 5.2c.9 4-2.6 5-4.8 2.2L15.2 16H8.8l-2.2 2.4C4.4 21.2 1 20.2 1.8 16.2L3.2 11C4 7.7 4.8 5.5 8 5.5Z"/><path d="M6 11h4M8 9v4M15 12.2h.15m2.4-2.6h.15" stroke-width="2.3"/>'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none">'+iconpaths[k]+'</svg>'}
function box(x,y,w,h,r,fill,stroke=null,lw=2){c.beginPath();c.roundRect(x,y,w,h,Math.max(0,r||0));if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
function txt(str,x,y,size=22,color='#fff',align='center',weight=800){
 c.font=weight+' '+size+'px Lexend,system-ui,sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(String(str),x,y)
}
function celebrate(){
 if(reduced)return;
 const a=$('#burst'),ctx=a.getContext('2d');a.width=innerWidth;a.height=innerHeight;
 const parts=Array.from({length:115},(_,i)=>[Math.random()*innerWidth,Math.random()*innerHeight*.35,50+Math.random()*40,130+Math.random()*260,i%5,Math.random()*5]);
 let start=performance.now();
 const pulse=t=>{
  ctx.clearRect(0,0,a.width,a.height);let sec=(t-start)/1000;
  if(sec>4||!modal.open||dialogMode!=='end')return;
  for(const [x,y,amp,v,s,d] of parts){ctx.save();ctx.translate(x+amp*Math.sin(sec*4+d),-y+v*sec);ctx.rotate(sec*5+d);ctx.fillStyle=['#ffdf4b','#5ff4e3','#ff77b9','#b294ff','#67a2ff'][s];ctx.fillRect(-3,-6,7,13);ctx.restore()}
  requestAnimationFrame(pulse)
 };
 requestAnimationFrame(pulse)
}
const games={
 'galaxy-guardians':{id:'galaxy',name:'Galaxy Guardians',scene:'galaxy-guardians-scene.webp'},
 'mech-dance-off':{id:'beat',name:'Mech Dance-Off',scene:'mech-dance-off-scene.webp'},
 'lantern-lane':{id:'lantern',name:'Lantern Lane',scene:'lantern-lane-cover.webp'},
 'bubble-tea-boulevard':{id:'tea',name:'Bubble Tea Boulevard',scene:'bubble-tea-boulevard-cover.webp'}
};
const q=new URLSearchParams(location.search), gameId=q.get('game'), episode=Number(q.get('episode')), item=games[gameId], valid=Object.hasOwn(games,gameId)&&[1,2,3].includes(episode);
let embedded=false;try{embedded=q.get('embed')==='assessment'&&parent!==window&&parent.location.origin===location.origin}catch{}
const canvas=$('#stage'), c=canvas.getContext('2d',{alpha:false}),modal=$('#modal'),content=$('#dialogBody'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scene=new Image(), held=new Set(), temp={}, gameBudget=90;
let game=null, pointer=null, animation=0, lastStamp=0, age=0, elapsed=0, dialogMode='', ended=false, sent=false, started=false, ac,output,sound=true,freestyle=false,returnTimeout;
const get=(key,f)=>Object.hasOwn(temp,key)?temp[key]:f, give=(key,value)=>{temp[key]=value};
const langs={en:'English',ar:'العربية',so:'Soomaali',ti:'ትግርኛ',es:'Español',fr:'Français',uk:'Українська',zh:'中文',fa:'فارسی',pt:'Português'};
const provider=window.LmnSpokenPilot,config=window.NorthlineSiteTranslation;
const available=provider?.extend(config?.langs||[])||config?.langs||Object.keys(langs).map(code=>({code,label:langs[code]}));
function preferredLanguage(){
 let fallback='';
 try{fallback=sessionStorage.getItem('lmn.study-language.v1.code')||localStorage.getItem('lmnLang');}catch{}
 const raw=(q.get('lang')||q.get('lmnLang')||fallback||'en').toLowerCase().replaceAll('_','-');
 const full=config?.aliases?.[raw]||raw;
 return available.find(row=>row.code.toLowerCase()===full)?.code||available.find(row=>row.code===full.split('-')[0])?.code||'en';
}
let lang=preferredLanguage(),reader=null,request=null;
if(valid)document.body.dataset.match=gameId;
function silenceHelp(){
 request?.abort();request=null;
 if(reader){reader.pause();reader=null;}
}
window.addEventListener('pagehide',silenceHelp);
document.addEventListener('visibilitychange',()=>{if(document.hidden)silenceHelp()});

function setbtn(b,k,name,txt=false){b.innerHTML=icon(k)+(txt?'<span>'+name+'</span>':'');b.setAttribute('aria-label',name);b.title=name}
function ui(){
 setbtn($('#exit'),'back','Return',true);
 $('#exit').setAttribute('aria-label','Return to assessment');
 setbtn($('#help'),'globe','How to play',true);setbtn($('.sound'),sound?'volume':'mute',sound?'Mute sound':'Turn on sound');
 setbtn($('#pause'),'pause','Pause');setbtn($('#restart'),'restart','Restart');
 for(const b of all('.full')){b.hidden=!document.fullscreenEnabled;setbtn(b,document.fullscreenElement?'shrink':'full',document.fullscreenElement?'Exit full screen':'Full screen')}
}
function initSound(){try{if(!ac){ac=new AudioContext();output=ac.createGain();output.gain.value=sound?.56:0;output.connect(ac.destination)}if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}}
function tone(hz=440,len=.12,type='sine',gain=.08,delay=0){
 if(!ac||!sound||document.hidden)return;
 let o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+delay;o.type=type;o.frequency.value=hz;
 g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(gain,s+.009);g.gain.exponentialRampToValueAtTime(.0001,s+Math.max(len,.035));o.connect(g);g.connect(output);o.start(s);o.stop(s+len+.03)
}
function focusGame(){if(game&&!modal.open&&!ended)canvas.focus({preventScroll:true})}
function stop(){cancelAnimationFrame(animation);animation=0;lastStamp=0;held.clear();pointer=null}
function returnAssessment(){
 silenceHelp();
 if(sent)return;sent=true;clearTimeout(returnTimeout);stop();
 if(ac)void ac.suspend().catch(()=>{});
 if(embedded&&valid){parent.postMessage({type:'lmn-interlude-done',game:gameId,episode},location.origin);return}
 location.assign('../../lesson-assessments/?unit=2&lesson=8');
}
function helpText(language=lang){
 const words=freestyle&&gameId==='mech-dance-off'?'Type or tap any letter or number. Press Enter for key groups.':(guides[language]?.[item.id]||guides[language.split('-')[0]]?.[item.id]||guides.en[item.id]);
 return gameId==='galaxy-guardians'?words.replace(/[3٣၃]/g,String(episode===1?2:episode===3?4:3)):words;
}
function openDialog(mode){
 if(pointer!==null)game?.up?.(-100,-100);held.clear();pointer=null;dialogMode=mode;modal.showModal();stop()
}
function closeDialog(){silenceHelp();if(dialogMode==='end'){returnAssessment();return}modal.close();lastStamp=0;focusGame();if(game&&!ended&&!animation)animation=requestAnimationFrame(draw)}
function pause(){
 if(!game||modal.open||ended)return;
 content.innerHTML='<div class="meta"></div><h2>Paused</h2><div class="actions"><button class="secondary back">'+icon('back')+'Return</button><button class="primary proceed">'+icon('play')+'Continue</button></div>';
 $('.meta').textContent=item.name;$('.back').onclick=returnAssessment;$('.proceed').onclick=closeDialog;openDialog('pause');$('.proceed').focus()
}
function help(){
 if(!item||modal.open||ended)return;
 content.innerHTML='<div class="smallrow"><label>'+icon('globe')+'</label><button class="square close" aria-label="Close">'+icon('close')+'</button></div><h2></h2><p id="how"></p><div class="actions"><button class="primary close">'+icon('play')+'Continue</button></div>';
 content.querySelector('h2').textContent=item.name;
 const sel=el('select');sel.setAttribute('aria-label','Language for instructions');
 for(const {code,label} of available)sel.add(new Option(langs[code]||label,code,false,lang===code));
 $('.smallrow label').append(sel);
 const play=el('button','hint');setbtn(play,'globe','Play translated instructions');
 $('.smallrow label').after(play);
 const status=el('p');status.setAttribute('role','status');$('#how').after(status);
 async function update(){
  silenceHelp();
  const text=$('#how'),source=helpText('en'),code=lang;
  const local=(!freestyle&&(guides[code]||guides[code.split('-')[0]]))?helpText(code):'';
  text.textContent=local||source;text.lang=local?code:'en';text.dir='auto';
  canvas.lang=text.lang;canvas.setAttribute('aria-label',item.name+' • '+text.textContent);
  status.textContent='';play.disabled=code==='en';
  if(code==='en')return;
  const ctl=request=new AbortController(),active=()=>ctl===request&&!ctl.signal.aborted&&modal.open;
  const timer=setTimeout(()=>ctl.abort(),code==='ti'?32500:18000);
  status.textContent='Loading translation…';
  try{
   let line=local,path='';
   if(provider?.use(code)){
    let result=code==='ti'?await provider.tigrinyaCard?.(source):null;
    if(!active())return;
    if(!result?.path)result=await provider.resolve(source,code);
    line=result.text||local;path=result.path;
   }else{
    if(!line){
     const r=await fetch(config.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'translate',text:source,lang:code}),credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal});
     if(!r.ok)throw Error();
     line=(await r.json()).translation;
    }
    if(!active())return;
    if(typeof line==='string'&&line.length<1200){
     text.textContent=line;text.lang=code;
     path=await provider?.standardAudio(line,code,{signal:ctl.signal});
    }
   }
   if(!active())return;
   if(line){text.textContent=line;text.lang=code;canvas.lang=code;canvas.setAttribute('aria-label',item.name+' • '+line);}
   if(!path)throw Error();
   reader=new Audio(path);await reader.play();
   if(active())status.textContent='';
  }catch{if(request===ctl)status.textContent=text.lang==='en'?'Translation unavailable. Try the globe again.':'Audio unavailable. Read the translation above.';}
  finally{clearTimeout(timer);if(request===ctl&&ctl.signal.aborted)status.textContent='Try the globe again.';}
 }
 play.onclick=update;
 sel.onchange=()=>{lang=sel.value;void update()};all('.close').forEach(b=>b.onclick=closeDialog);openDialog('help');void update();
}
function end(title,sub,stars=3){
 if(ended)return;ended=true;
 const n=Math.max(1,Math.min(3,stars));content.innerHTML='<div class="medal">'+icon('star').repeat(n)+'</div><h2></h2><p></p><div class="actions"><button class="primary proceed">'+icon('back')+'Return to assessment</button></div>';
 content.querySelector('h2').textContent=title;content.querySelector('p').textContent=sub;
 $('.proceed').onclick=returnAssessment;openDialog('end');celebrate();
 [440,554,659,880].forEach((f,n)=>tone(f,.27,'sine',.07,n*.105));
 if(embedded)returnTimeout=setTimeout(returnAssessment,2350);
}
function draw(stamp){
 if(!game||modal.open||ended||sent){animation=0;return}
 const dt=lastStamp?Math.min(.05,(stamp-lastStamp)/1000):0;lastStamp=stamp;age+=dt;
 if(started)elapsed+=dt;const remaining=Math.max(0,Math.ceil(gameBudget-elapsed));$('#timer').textContent=started?Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0'):'Game break';
 if(elapsed>=gameBudget){end('Great playing!','Time to return to your assessment.',1);return}
 c.save();c.setTransform(1.5,0,0,1.5,0,0);c.fillStyle='#0b142a';c.fillRect(0,0,1000,560);game.draw(dt,age);c.restore();
 if(!modal.open&&!ended)animation=requestAnimationFrame(draw)
}
function launch(){
 if(!valid||!scene.naturalWidth||sent)return;
 if(modal.open)modal.close();clearTimeout(returnTimeout);stop();freestyle=false;age=elapsed=0;ended=started=false;
 $('#title').textContent=item.name;$('#episode').textContent='Break '+episode+' / 3';
 canvas.setAttribute('aria-label',item.name+' • '+helpText());canvas.lang=lang;
 game=G[item.id]({c,episode,free:on=>{freestyle=on;canvas.setAttribute('aria-label',item.name+' • '+helpText())},bg:(dim=0)=>{c.drawImage(scene,0,0,1000,560);if(dim){c.fillStyle='rgba(6,13,37,'+dim+')';c.fillRect(0,0,1000,560)}},box,txt,tone,end,get,give,held});
 focusGame();animation=requestAnimationFrame(draw)
}
function xy(e){let r=canvas.getBoundingClientRect();return[(e.clientX-r.left)*1000/r.width,(e.clientY-r.top)*560/r.height]}
canvas.onpointerdown=e=>{
 if(!game||modal.open||pointer!==null||e.button!==0)return;e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(pointer);focusGame();initSound();started=true;game.down?.(...xy(e))
};
canvas.onpointermove=e=>{if(game&&!modal.open&&(pointer===null||pointer===e.pointerId))game.move?.(...xy(e))};
canvas.onpointerup=e=>{if(game&&!modal.open&&pointer===e.pointerId)game.up?.(...xy(e));if(pointer===e.pointerId)pointer=null};
canvas.onpointercancel=e=>{if(pointer===e.pointerId){pointer=null;game?.up?.(-500,-500)}};
document.addEventListener('keydown',e=>{
 if(modal.open||e.ctrlKey||e.metaKey||e.altKey||ended)return;
 if(e.key==='Escape'){e.preventDefault();pause();return}
 if(!game||e.key==='Tab'||(e.target.tagName==='BUTTON'&&[' ','Enter'].includes(e.key)))return;
 const key=e.key.toLowerCase();if(/^[a-z0-9 ]$/.test(key)||key.startsWith('arrow')||key==='enter'){
  e.preventDefault();held.add(key);if(!e.repeat){initSound();started=true;game.key?.(key)}
 }
});
document.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));
document.addEventListener('visibilitychange',()=>{if(document.hidden){held.clear();pause()}});
window.addEventListener('blur',()=>held.clear());
window.addEventListener('pagehide',()=>{clearTimeout(returnTimeout);stop();if(ac)void ac.close().catch(()=>{})});
$('#exit').onclick=returnAssessment;$('#errorReturn').onclick=returnAssessment;$('#restart').onclick=launch;$('#pause').onclick=pause;$('#help').onclick=help;
$('.sound').onclick=()=>{sound=!sound;initSound();if(output)output.gain.value=sound?.56:0;ui();tone(740);focusGame()};
$('.full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}focusGame()};document.addEventListener('fullscreenchange',ui);
modal.oncancel=e=>{e.preventDefault();closeDialog()};modal.addEventListener('close',()=>$('#burst').getContext('2d').clearRect(0,0,innerWidth,innerHeight));
ui();
if(valid){scene.src='art/'+item.scene;scene.decode().then(launch).catch(()=>{$('#error').hidden=false;canvas.hidden=true})}else{$('#title').textContent='Game unavailable';$('#error').hidden=false;canvas.hidden=true}
