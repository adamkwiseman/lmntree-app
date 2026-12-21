// Production Study Cards local-only recorder/pace UI (shared behavior on the approved deck route).
export function createPracticePlayer(root,options){



'use strict';

const $=id=>root.querySelector('[data-player="'+id+'"]'), buttons=['listen','record','compare'];

let ctx,model,user,stream,recorder,analyser,micSource,raf,timer,sources=[],phase='loading',heard=false,token=0,text='',modelPeaks=[],userPeaks=[],cancelTake=false,playbackKind=null,autoQueued=false,modelMissing=false;

const say=s=>{const n=$('status');n.replaceChildren();if(s!==undefined&&s!=='')n.textContent=s;};
const active=()=>!document.hidden&&options.visible();
const autoMic=()=>options.guided()&&active();
function unlock(){try{void audioContext().resume().catch(()=>{});}catch{}}

function audioContext(){return ctx||(ctx=new (window.AudioContext||window.webkitAudioContext)());}

function ui(next,message){phase=next;if(message!==undefined)say(message);buttons.forEach(id=>{$(id).classList.remove('pulse','active');$(id).disabled=false;});$('listen').disabled=!model||['permission','countdown','recording','saving','loading','checking'].includes(phase);$('record').disabled=(!model&&!modelMissing)||!options.recordEnabled()||(options.recordWithoutModel?.()&&phase==='playing'&&playbackKind==='model')||['permission','saving','loading','checking'].includes(phase);$('compare').disabled=!model||!user||!['ready','review','playing'].includes(phase);if(phase==='ready'&&(modelMissing?options.recordEnabled():!heard||options.recordEnabled()))$((heard||modelMissing)?'record':'listen').classList.add('pulse');if(phase==='review'){ $('compare').classList.add('pulse');}if(phase==='recording')$('record').classList.add('active');if(phase==='recording'||phase==='countdown')$('record').classList.add('pulse');if(phase==='playing'&&playbackKind==='model')$('listen').classList.add('pulse');$('record').setAttribute('aria-label',phase==='recording'?'Stop recording':phase==='countdown'?'Cancel countdown':'Record your voice');syncStopControls();}

function syncStopControls(){

  const ids=phase==='playing'?(playbackKind==='both'?['listen','record','compare']:playbackKind==='model'?['listen']:playbackKind==='user'?['record']:[]):phase==='recording'?['record']:[];

  const labels={listen:'Listen to the model',compare:'Play both and check',record:phase==='countdown'?'Cancel countdown':'Record your voice on this device (with teacher permission)'};

  for(const id of buttons){const active=ids.includes(id),b=$(id);b.classList.toggle('stop-face',active);const label=active?(phase==='recording'?'Stop recording':playbackKind==='both'?'Stop both recordings':'Stop playback'):labels[id];b.setAttribute('aria-label',label);b.title=label;}

}

function togglePlayback(kind){

  const id=kind==='model'?'listen':kind==='user'?'record':'compare';

  if(phase==='playing'&&$(id).classList.contains('stop-face')){

    ++token;stopPlayback();ui(user?'review':'ready','');return;

  }

  return play(kind);

}

function peaks(buffer,n=110){const d=buffer.getChannelData(0),p=[];for(let i=0;i<n;i++){let sum=0;const a=Math.floor(i*d.length/n),b=Math.floor((i+1)*d.length/n);for(let j=a;j<b;j++)sum+=d[j]*d[j];p.push(Math.sqrt(sum/Math.max(1,b-a)));}const max=Math.max(.001,...p);return p.map(v=>v/max);}

function draw(id,p,color,progress=0){const c=$(id),r=c.getBoundingClientRect(),ratio=devicePixelRatio||1;c.width=Math.max(1,r.width*ratio);c.height=Math.max(1,r.height*ratio);const g=c.getContext('2d'),w=c.width,h=c.height;g.strokeStyle=color;g.lineWidth=ratio;g.globalAlpha=.45;g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();g.globalAlpha=1;const step=w/Math.max(1,p.length);p.forEach((v,i)=>{g.fillStyle=color;g.globalAlpha=progress&&i/p.length<progress?1:.65;const bh=Math.max(2*ratio,v*h*.88);g.fillRect(i*step,h/2-bh/2,Math.max(ratio,step*.55),bh);});if(progress){g.globalAlpha=1;g.fillStyle='#263b54';g.fillRect(w*progress,0,2*ratio,h);}}

function redraw(){draw('modelWave',modelPeaks,'#168d55');draw('userWave',userPeaks,'#dd3444');}

const observer=new ResizeObserver(redraw);observer.observe(root);

function stopPlayback(){if(playbackKind==='model'||playbackKind==='both')options.onModelStop?.();playbackKind=null;syncStopControls();sources.forEach(s=>{s.onended=null;try{s.stop();}catch{}});sources=[];cancelAnimationFrame(raf);redraw();}

// Align model and take on a sustained speech onset; keep a little context for soft consonants.
function trim(buffer,measuredNoise=0){
  const rate=buffer.sampleRate,block=Math.max(1,Math.round(rate*.01));
  const d=buffer.getChannelData(0),levels=[];
  for(let start=0;start<d.length;start+=block){
    const end=Math.min(d.length,start+block);
    let power=0;
    for(let i=start;i<end;i++)power+=d[i]*d[i];
    levels.push(Math.sqrt(power/(end-start)));
  }
  const sorted=[...levels].sort((a,b)=>a-b);
  const low=sorted[Math.floor(sorted.length*.20)]||0;
  const high=sorted[Math.floor(sorted.length*.99)]||0;
  const floor=Math.min(high*.72,Math.max(low<high*.72?low:0,measuredNoise||0));
  const threshold=Math.max(.0025,high*.045,floor*1.48+.001);
  const active=levels.map(level=>level>=threshold);
  let first=-1,last=-1;
  // Require three active frames in a 50 ms window so an isolated pop is not the anchor.
  for(let i=0;i<active.length;i++){
    if(!active[i])continue;
    let forward=0,back=0;
    for(let k=0;k<5;k++){
      forward+=active[i+k]?1:0;
      back+=active[i-k]?1:0;
    }
    if(first<0&&forward>=3)first=i;
    if(back>=3)last=i;
  }
  if(first<0||last<first)return buffer;
  const lead=Math.round(rate*.085),tail=Math.round(rate*.145);
  const onset=first*block,end=Math.min(d.length,(last+1)*block);
  const from=Math.max(0,onset-lead),to=Math.min(d.length,end+tail);
  const out=audioContext().createBuffer(buffer.numberOfChannels,lead+end-onset+tail,rate);
  for(let ch=0;ch<buffer.numberOfChannels;ch++)out.copyToChannel(buffer.getChannelData(ch).subarray(from,to),ch,lead-(onset-from));
  return out;
}

async function play(kind,auto=false){if(!active())return;options.onAction?.();const mine=++token;stopPlayback();try{await audioContext().resume();if(mine!==token)return;const list=kind==='model'?[model]:kind==='user'?[user]:[model,user];if(list.some(x=>!x))return;playbackKind=kind;ui('playing',kind==='model'?'Listen to the model…':kind==='user'?'Listen to your voice…':'Listen to both voices…');const start=ctx.currentTime+.06,duration=Math.max(...list.map(b=>b.duration));let pending=list.length;for(const b of list){const s=ctx.createBufferSource(),gain=ctx.createGain();s.buffer=b;gain.gain.value=list.length===2?.5:1;s.connect(gain).connect(ctx.destination);s.onended=()=>{gain.disconnect();if(--pending===0&&mine===token){sources=[];cancelAnimationFrame(raf);redraw();if(kind!=='user')options.onModelStop?.();if(kind==='model'){heard=true;ui('ready',autoMic()?'Your turn!':options.recordEnabled()&&!user?'Tap the red mic to record.':'');if(auto&&autoMic())void record(true);}else if(kind==='both')check(mine);else ui('review',model?'Press the green/red button to compare.':'Recorded on this device. Model timing is unavailable.');}};sources.push(s);s.start(start);}function tick(){const t=Math.max(0,ctx.currentTime-start);if(kind!=='user')options.onModelTime?.(t);draw('modelWave',modelPeaks,'#168d55',kind==='user'?0:Math.min(1,t/model.duration));draw('userWave',userPeaks,'#dd3444',kind==='model'?0:Math.min(1,t/user.duration));if(t<duration)raf=requestAnimationFrame(tick);}tick();}catch(e){if(mine===token)ui(user?'review':'ready','Playback unavailable. Please try again.');}}

function closeMic(){clearInterval(timer);cancelAnimationFrame(raf);if(micSource)micSource.disconnect();micSource=null;analyser=null;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;$('count').hidden=true;}

// Speech-ending detection is local. Only a sustained voice-like level starts the quiet timer.
function createStudyEndGate(text,baseline,start){
  const words=String(text||'').trim().split(/\s+/u).filter(Boolean).length;
  const silenceMs=words>2?1250:1050;
  const floor=Math.max(0,Math.min(.075,baseline||0));
  const enter=Math.max(.008,floor*1.65+.0025),hold=Math.max(.0055,floor*1.25+.0015);
  let onset=null,lastVoice=null;
  return {
    sample(level,now){
      if(level>=(onset===null?enter:hold)){
        onset??=now;
        if(now-onset>=65)lastVoice=now;
      }else onset=null;
      return now-start>=15000||(lastVoice===null?now-start>=7000:onset===null&&now-lastVoice>=silenceMs);
    },
    heard(){return lastVoice!==null;}
  };
}
function attachStudyLevelMeter(){
  micSource=ctx.createMediaStreamSource(stream);
  analyser=ctx.createAnalyser();analyser.fftSize=2048;
  micSource.connect(analyser);
  const samples=new Float32Array(analyser.fftSize);
  return ()=>{
    analyser.getFloatTimeDomainData(samples);
    let power=0;for(const v of samples)power+=v*v;
    return Math.sqrt(power/samples.length);
  };
}
async function record(auto=false){
  if(!active()||!options.recordEnabled()||auto&&!autoMic())return;
  if(phase==='playing'&&$('record').classList.contains('stop-face')){
    ++token;stopPlayback();ui('review','Press the green/red button to compare.');return;
  }
  if(phase==='countdown'){token++;closeMic();ui('ready','Press the microphone when you are ready.');return;}
  if(phase==='recording'){finish();return;}
  options.onAction?.();const mine=++token;stopPlayback();ui('permission','Allow microphone access to begin.');
  try{
    await audioContext().resume();if(mine!==token)return;
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('unsupported');
    const incoming=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    if(mine!==token||!active()||auto&&!autoMic()){incoming.getTracks().forEach(t=>t.stop());return;}
    if(!auto)options.micAllowed();
    stream=incoming;
    const read=attachStudyLevelMeter(),noise=[];
    ui('countdown','Get ready…');
    let n=3;$('count').hidden=false;$('count').textContent=n;
    const sampleRoom=()=>{
      if(mine!==token||phase!=='countdown')return;
      noise.push(read());raf=requestAnimationFrame(sampleRoom);
    };
    sampleRoom();
    timer=setInterval(()=>{
      n--;if(n){$('count').textContent=n;return;}
      clearInterval(timer);cancelAnimationFrame(raf);$('count').hidden=true;
      // Ignore brief sounds during the countdown when estimating steady room noise.
      noise.sort((a,b)=>a-b);
      capture(mine,read,noise[Math.floor(noise.length*.28)]||0);
    },500);
  }catch(e){
    if(mine!==token)return;
    closeMic();options.micUnavailable();
    ui('ready',e.name==='NotAllowedError'?'Please allow microphone access, then try again.':e.name==='NotFoundError'?'No microphone found. Connect one and try again.':'Microphone unavailable. Open this in Chrome or Edge, or on an HTTPS page.');
  }
}
function capture(mine,read,noise){
  try{
    const supported=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));
    recorder=new MediaRecorder(stream,supported?{mimeType:supported}:{});
    const takeRecorder=recorder,chunks=[];
    cancelTake=false;user=null;userPeaks=[];
    const gate=createStudyEndGate(text,noise,performance.now());
    recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    recorder.onerror=()=>{cancelTake=true;finish();};
    recorder.onstop=async()=>{
      if(mine!==token)return;
      recorder=null;closeMic();
      if(cancelTake||!gate.heard()){
        ui('ready',cancelTake?'Recording interrupted. Please try again.':'I didn’t hear your voice. Try again.');return;
      }
      ui('saving','Getting your recording ready…');
      try{
        const blob=new Blob(chunks,{type:takeRecorder.mimeType});
        const decoded=await audioContext().decodeAudioData(await blob.arrayBuffer());
        if(mine!==token)return;
        user=trim(decoded,noise);userPeaks=peaks(user);redraw();options.checkpoint?.();await play(model?'both':'user');
      }catch{if(mine===token)ui('ready','Could not read the recording. Please try again.');}
    };
    ui('recording','Speak now. Recording stops automatically.');
    recorder.start(100);
    function tick(){
      if(phase!=='recording'||mine!==token)return;
      const rms=read();
      userPeaks.push(Math.min(1,rms*9));if(userPeaks.length>110)userPeaks.shift();draw('userWave',userPeaks,'#dd3444');
      if(gate.sample(rms,performance.now())){finish();return;}
      raf=requestAnimationFrame(tick);
    }
    tick();
  }catch{closeMic();ui('ready','Could not start recording. Please try again.');}
}

function finish(){if(recorder?.state==='recording'){ui('saving','Finishing your recording…');recorder.stop();closeMic();}}

// Local timing feedback, not recognition of words, sounds or pronunciation.
function check(mine){
  if(mine!==token||!model?.duration||!user?.duration)return;
  // Give full pacing credit when the shorter take is at least 85% as long.
  const ratio=Math.min(model.duration,user.duration)/Math.max(model.duration,user.duration);
  const pace=Math.min(100,Math.round(100*ratio/.85));
  ui('review','');const feedback=document.createElement('span');
  const close=pace>80;
  feedback.className='lp-score';
  if(window.LmnStudyDeck?.feedback&&root.closest('.studyDeck'))window.LmnStudyDeck.feedback(feedback,close);
  else feedback.textContent=close?'👍':'👎';
  feedback.setAttribute('role','img');
  feedback.setAttribute('aria-label',close?'Good pace match':'Try again with the model pace');
  $('status').append(feedback);
}
function reset(){token++;cancelTake=true;if(recorder){recorder.onstop=null;recorder.ondataavailable=null;recorder.onerror=null;if(recorder.state==='recording')recorder.stop();recorder=null;}stopPlayback();closeMic();user=null;userPeaks=[];heard=false;ui('ready','');redraw();}

let loadAbort=null;

async function setLesson(lesson){

  loadAbort?.abort();reset();autoQueued=true;const mine=token;

  model=null;modelMissing=false;modelPeaks=[];text=String(lesson.text||'');ui('loading','Loading audio…');redraw();

  loadAbort=new AbortController();const signal=loadAbort.signal;

  try{

    let url=lesson.audioUrl;

    if(!url){

      if(!text)throw Error('Missing phrase');

      url=await options.makeVoice(text,signal);

    }

    if(mine!==token)return;

    const response=await fetch(url,{signal});if(!response.ok)throw Error('Audio unavailable');

    const b=await audioContext().decodeAudioData(await response.arrayBuffer());if(mine!==token)return;

    model=options.preserveModelTiming?b:trim(b);modelPeaks=peaks(model);ui('ready','');redraw();if(autoQueued&&options.autoplay()&&active())void play('model',true);

  }catch(e){if(mine===token&&e.name!=='AbortError'){modelMissing=options.recordWithoutModel?.()===true;ui(modelMissing?'ready':'loading',modelMissing?'Model audio unavailable. You can still record this card.':'Audio unavailable. Try reopening this slide.');}}

}

function pause(){

  autoQueued=false;if(phase==='loading')return;

  if(['recording','countdown','permission','saving'].includes(phase)){reset();return;}

  const takeFeedback=root.closest('.studyDeck')&&$('status').querySelector('.lp-score');
  ++token;stopPlayback();ui(user?'review':'ready','');
  if(takeFeedback)$('status').append(takeFeedback);

}

const api={setLesson,reset,pause,record,unlock,refresh(){ui(phase);},start(){autoQueued=true;unlock();if(model)void play('model',true);},destroy(){loadAbort?.abort();reset();observer.disconnect();ctx?.close();}};

$('listen').onclick=()=>togglePlayback('model');$('compare').onclick=()=>togglePlayback('both');$('record').onclick=()=>record();

ui('loading','');return api;



}
