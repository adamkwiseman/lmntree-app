/* Northline Relay soundtrack and vehicle mixer; runs offline. */
(()=>{
'use strict';
const TRACK={adventure:'soundtrack/adventure.mp3', quiz:'soundtrack/quiz.ogg'};
const VEH={vancouver:'soundtrack/seaplane.ogg',banff:'soundtrack/car.ogg',iqaluit:'soundtrack/sled.ogg'};
const LEVEL={intro:.10, game:.48, leg:.10, result:.09, quiz:.10};
let musicOn=true,effectsOn=true,voiceDepth=0,effectDepth=0,hold=0, mode='cover',game='',motion=null,sourceFrame=null, raf=0, stamp=0;
const bus=new Map();
const reduced=()=>document.hidden;
function begin(key,uri){
 if(bus.has(key))return bus.get(key);
 const audio=new Audio(uri);audio.preload='auto';audio.loop=true;audio.volume=0;
 if(key.startsWith('vehicle:'))audio.preservesPitch=false;
 const unit={audio,gain:0,target:0,rate:1,speed:1,started:false,pending:false};
 bus.set(key,unit);return unit;
}
function trigger(unit){
 if(unit.pending||unit.started)return;
 unit.pending=true;
 try{
  unit.audio.play().then(()=>{unit.pending=false;unit.started=true;if(unit.target<=0&&unit.gain<=.001)stop(unit);},()=>{unit.pending=false;unit.started=false;});
 }catch{unit.pending=false;}
}
function stop(unit){
 unit.audio.pause();unit.audio.volume=0;unit.gain=0;unit.started=false;
}
function scoreKey(){return mode==='cover'?'':mode==='game'?'adventure':'quiz'}
function targets(){
 const duck=voiceDepth>0||performance.now()<hold ? .20 :effectDepth>0?.33:1;
 const valid=!reduced(), k=musicOn&&valid?scoreKey():'', key=k?'music:'+k:'';
 const vehicleKey=effectsOn&&valid&&mode==='game'&&motion?.active&&VEH[game]?'vehicle:'+game:'';
 for(const u of bus.values())u.target=0;
 if(key){
  const u=begin(key,TRACK[k]);
  u.target=(LEVEL[mode]||LEVEL.quiz)*duck;trigger(u);
 }
 if(vehicleKey){
  const u=begin(vehicleKey,VEH[game]);
  const speed=Math.max(0,Math.min(1,Number(motion.speed)||0));
  const gain=game==='vancouver'?.10:game==='banff'?.11:.12;
  u.target=(gain+speed*.095)*(motion.water?1.11:1)*duck;
  u.speed=game==='iqaluit'?.81+speed*.36:.81+speed*.61;trigger(u);
 }
}
function render(now){
 const dt=stamp?Math.min(90,now-stamp):16;stamp=now;raf=0;
 targets();
 let awake=voiceDepth>0||effectDepth>0||now<hold;
 for(const u of bus.values()){
  const time=u.target<u.gain?(voiceDepth||effectDepth?55:125):voiceDepth?75:230;
  u.gain+=(u.target-u.gain)*(1-Math.exp(-dt/time));
  if(u.target===0&&u.gain<.003){if(u.gain||u.started)stop(u);}
  else{u.audio.volume=Math.max(0,Math.min(1,u.gain));awake=true;}
  if(u.speed!==1||u.rate!==1){
   u.rate+=(u.speed-u.rate)*(1-Math.exp(-dt/190));u.audio.playbackRate=u.rate;
  }
 }
 if(awake)raf=requestAnimationFrame(render);else stamp=0;
}
function sync(){if(!raf)raf=requestAnimationFrame(render);}
function flush(){if(raf)cancelAnimationFrame(raf);raf=0;stamp=0;for(const u of bus.values()){u.target=0;stop(u);}}
function syncFrame(){
 try{sourceFrame?.contentWindow?.postMessage({type:'lmn-northline-effects',enabled:effectsOn},'*');}catch{}
}
function setScreen(stage,leg=''){
 mode=stage;
 if(mode!=='game'||leg!==game){game=mode==='game'?leg:'';sourceFrame=null;motion=null;}
 targets();sync();
}
function attach(frame){
 sourceFrame=frame;
 frame.addEventListener('load',syncFrame,{once:true});
 syncFrame();
}
window.addEventListener('message',e=>{
 if(mode!=='game'||!sourceFrame||e.source!==sourceFrame.contentWindow||e.data?.type!=='lmn-northline-motion'||e.data.leg!==game)return;
 motion={active:e.data.active===true,water:e.data.water===true,speed:e.data.speed};sync();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else{targets();sync();}});
window.addEventListener('pagehide',flush);
window.addEventListener('pageshow',e=>{if(e.persisted){targets();sync();}});
window.NorthlineSound=Object.freeze({
 setScreen,attach,
 setMusic(on){musicOn=on;targets();sync();},
 setEffects(on){effectsOn=on;syncFrame();targets();sync();},
 beginVoice(){
  voiceDepth++;targets();sync();
  let finished=false;return ()=>{if(finished)return;finished=true;voiceDepth=Math.max(0,voiceDepth-1);hold=performance.now()+330;sync();};
 },
 beginEffect(){
  effectDepth++;targets();sync();
  let finished=false;return ()=>{if(finished)return;finished=true;effectDepth=Math.max(0,effectDepth-1);sync();};
 }
});
})();

