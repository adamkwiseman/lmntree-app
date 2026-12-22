/* LMN Tree U1L3 • private practice. Timing follows unit1-decks/u1l1-pace-player.js.
   Exactly one card can own the mic. No student sample leaves this closure. */
(() => {
  'use strict';
  let current;
  const icon = path => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>';
  const mic = icon('<rect x="9" y="2" width="6" height="13" rx="3" fill="currentColor"/><path d="M5 10v2a7 7 0 0014 0v-2M12 19v3M9 22h6"/>');
  const square = icon('<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>');
  const triangle = icon('<path d="M6 4l13 8-13 8z" fill="currentColor"/>');
  const thumb = icon('<path fill="#ffce67" d="M2 10h5v11H2zM7 11l4-5V3a1.4 1.4 0 012.7-.5c1.2 2 .9 4.8.4 6H20q2.4 0 1.8 2.6l-1.9 8q-.3 1.9-2.4 1.9H7z"/>');
  const retry = icon('<circle cx="12" cy="12" r="10" fill="#ffdf99"/><path d="M8.5 9h.01m6.98 0h.01M7.5 16q2-2 4.5-.5t4.5-.5"/>');
  const css = `
    :host{display:block;min-width:0;width:100%;font-family:inherit;font-weight:600;font-size:14px;line-height:1.14;color:#1c3045;container-type:inline-size}
    *{box-sizing:border-box}
    .body{max-width:380px;margin:auto;display:grid;gap:5px;font-family:inherit}
    .trace{display:grid;grid-template-columns:3.8em minmax(0,1fr);align-items:center;gap:6px;font-size:13px;font-weight:750;text-align:right}
    .trace:first-child{color:#106642}.trace:nth-child(2){color:#9e2f3a}
    canvas{display:block;width:100%;height:22px;background:rgba(255,255,255,.49);border:1px solid #2035521a;border-radius:6px}
    .controls{display:grid;grid-template-columns:1.4fr 1fr 1.16fr;gap:6px;margin-top:2px}
    button{position:relative;display:flex;align-items:center;justify-content:center;gap:.18em;min-width:44px;min-height:44px;
      font-family:inherit;font-weight:700;font-size:clamp(13px,5.6cqi,17px);line-height:1.2;color:#203655;border-radius:15px;
      border:1px solid #aabccc;background:linear-gradient(#fff,#eef4fb);box-shadow:0 2px 0 #9bacc3;cursor:pointer;
      touch-action:manipulation;padding:4px;user-select:none}
    button#both{color:#194e45;background:linear-gradient(#edfdf8,#d9f4e9);border-color:#7bb498;box-shadow:0 2px 0 #669b86}
    button:focus-visible{outline:3px solid #145cde;outline-offset:3px}
    button:enabled:hover{filter:brightness(1.04)}
    button:enabled:active{transform:translateY(1px);box-shadow:none}
    #record{background:linear-gradient(#e44450,#bb2034);border-color:#a91e31;color:white;box-shadow:0 2px 0 #8f1d31;text-shadow:0 1px 1px #8d1e31}
    #record.hot{background:#a81125;animation:mic 1.15s infinite}
    button:disabled,button#both:disabled{background:#e8ebee;color:#5b6877;border-color:#ccd3dd;box-shadow:0 2px 0 #b9c2cf;cursor:default}
    button.playing,button#both.playing{background:#174560;border-color:#173348;color:white;box-shadow:0 2px 0 #112b45}
    svg{width:1.07em;height:1.07em;flex:none}
    #record svg{width:1.36em;height:1.36em}
    #record b{font-size:24px}
    #status{min-height:24px;display:flex;align-items:center;justify-content:center;gap:5px;
      font-size:clamp(12px,5.6cqi,15px);font-weight:650;line-height:1.16;text-align:center}
    #status svg{width:23px;height:23px}
    @keyframes mic{0%,100%{box-shadow:0 0 0 0 #c5254859}60%{box-shadow:0 0 0 5px #c5254800}}
    @media(prefers-reduced-motion:reduce){#record.hot{animation:none}}
    @media(max-height:610px){.body{gap:3px}canvas{height:17px}}
    @container(max-width:260px){canvas{height:17px}.controls{gap:4px}button{font-size:13px}.trace{font-size:12px}}
    @container(max-width:217px){.controls button:not(.playing):not(.hot) svg{display:none}.controls{grid-template-columns:1.2fr 1fr 1fr}}
    @container(max-width:173px){.controls button{font-size:11px;padding:1px;min-width:0}.controls button svg{display:none}.trace{font-size:11px}}
  `;
  function create(host, opts) {
    const panel = document.createElement('div');
    host.replaceChildren(panel);
    const root = panel.attachShadow({mode:'open'});
    root.innerHTML = `<style>${css}</style>
      <div class="body">
        <div class="trace">Model<canvas id="model" aria-label="Model waveform" role="img"></canvas></div>
        <div class="trace">You<canvas id="you" aria-label="Your waveform" role="img"></canvas></div>
        <div class="controls">
          <button type="button" id="record"></button>
          <button type="button" id="me"></button>
          <button type="button" id="both"></button>
        </div>
        <div role="status" aria-live="polite" aria-atomic="true" id="status"></div>
      </div>`;
    const $ = id => root.getElementById(id);
    const abort = new AbortController();
    const active = () => !abort.signal.aborted && !document.hidden && panel.isConnected;
    const release = stream => stream?.getTracks().forEach(t => t.stop());
    let ctx, model, take, modelWave=[], takeWave=[], stream, node, recorder;
    let mode='ready', run=0, timer, frame, hardStop, playing=[], finished=false;
    let heard=false, baseline=0, ticks=3, pace=null;
    const audio = () => ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());
    function draw(id, data, progress=0) {
      const canvas=$(id), scale=Math.min(window.devicePixelRatio||1,3);
      const w=Math.max(1,Math.round(canvas.clientWidth*scale)), h=Math.max(1,Math.round(canvas.clientHeight*scale));
      if(canvas.width!==w) canvas.width=w;
      if(canvas.height!==h) canvas.height=h;
      const g=canvas.getContext('2d');
      g.clearRect(0,0,w,h);
      g.fillStyle=id==='model'?'#117c51':'#c3293f';
      g.globalAlpha=.32;g.fillRect(0,Math.floor(h/2),w,scale);
      const step=w/data.length;
      data.forEach((v,i)=>{
        g.globalAlpha=i/data.length<progress?1:.73;
        const height=Math.max(1.25*scale,v*h*.97);
        g.fillRect(i*step,(h-height)/2,Math.max(1,step*.62),height);
      });
      if(progress>0 && progress<1) {
        g.globalAlpha=1;g.fillStyle='#142e49';g.fillRect(progress*w,0,1.75*scale,h);
      }
    }
    function redraw(){ draw('model',modelWave);draw('you',takeWave); }
    const observer=new ResizeObserver(redraw);
    observer.observe(panel);
    function button(id,label,content,disabled=false,playing=false) {
      const el=$(id);
      el.title=label;el.setAttribute('aria-label',label);el.innerHTML=content;
      el.disabled=disabled;el.classList.toggle('playing',playing);
    }
    function ui(next, message='') {
      mode=next;
      const busy=['permission','count','recording','decode'].includes(mode);
      const [label,html]=({
        permission:['Cancel microphone request',square+'Cancel'],
        count:['Cancel countdown',square+'<b>'+ticks+'</b>'],
        recording:['Stop recording',square+'Stop'],
        decode:['Preparing recording','…']
      })[mode]||['Record your voice on this device',mic+'Record'];
      $('record').classList.toggle('hot',mode==='recording'||mode==='count');
      button('record',label,html,mode==='decode');
      button('me',mode==='me'?'Stop playback':'Play your recording',mode==='me'?square+'Stop':triangle+'Me',busy||!take,mode==='me');
      button('both',mode==='both'?'Stop both voices':'Play both voices',mode==='both'?square+'Stop':triangle+'Both',busy||!take||!model,mode==='both');
      const status=$('status');
      if(message) status.textContent=message;
      else if(take && pace!==null) status.innerHTML=pace ? thumb+'Good pace!' : retry+'Try again';
      else status.textContent=take?'Recorded on this device.':(!model && !opts.url?'Model pending':'');
    }
    function closeMic() {
      clearTimeout(hardStop);clearInterval(timer);cancelAnimationFrame(frame);
      node?.disconnect();node=null;
      if(stream) {stream.getTracks().forEach(t=>{t.onended=null;});release(stream);stream=null;}
    }
    function stop() {
      ++run;
      if(recorder) {
        recorder.ondataavailable=recorder.onstop=recorder.onerror=null;
        if(recorder.state==='recording')try{recorder.stop();}catch{}
        recorder=null;
      }
      closeMic();
      playing.forEach(s=>{s.onended=null;try{s.stop();}catch{}s.disconnect();});
      playing=[];
      if(!take) takeWave=[];
      redraw();ui('ready');
    }
    function fail(msg) {stop();ui('ready',msg);}
    // A 10 ms RMS envelope. Three active frames out of five reject single pops.
    function trim(buffer, noise=0) {
      const rate=buffer.sampleRate,d=buffer.getChannelData(0),step=Math.round(rate*.01),levels=[];
      for(let i=0; i<d.length; i+=step) {
        let power=0, end=Math.min(d.length,i+step);
        for(let j=i;j<end;j++) power+=d[j]*d[j];
        levels.push(Math.sqrt(power/(end-i)));
      }
      const sorted=levels.slice().sort((a,b)=>a-b);
      const low=sorted[Math.floor(sorted.length*.2)]||0, high=sorted[Math.floor(sorted.length*.99)]||0;
      const floor=Math.min(high*.72,Math.max(low<high*.72?low:0,noise));
      const threshold=Math.max(.0025,high*.045,floor*1.48+.001);
      const voiced=levels.map(v=>v>=threshold);
      let first=-1,last=-1;
      for(let i=0;i<voiced.length;i++) if(voiced[i]) {
        let before=0,after=0;
        for(let j=0;j<5;j++){before+=Number(!!voiced[i-j]);after+=Number(!!voiced[i+j]);}
        if(first===-1 && after>=3)first=i;
        if(before>=3)last=i;
      }
      if(first<0 || last<first)return null;
      const start=first*step,end=Math.min(d.length,(last+1)*step);
      const lead=Math.round(.085*rate),tail=Math.round(.145*rate);
      const from=Math.max(0,start-lead),to=Math.min(d.length,end+tail);
      const out=audio().createBuffer(buffer.numberOfChannels,lead+end-start+tail,rate);
      for(let c=0;c<buffer.numberOfChannels;c++)out.copyToChannel(buffer.getChannelData(c).subarray(from,to),c,lead-(start-from));
      return out;
    }
    function peaks(buffer) {
      const data=buffer.getChannelData(0), count=90, wave=[];
      for(let i=0;i<count;i++) {
        const a=Math.floor(data.length*i/count),b=Math.floor(data.length*(i+1)/count);
        let power=0;
        for(let j=a;j<b;j++)power+=data[j]*data[j];
        wave.push(Math.sqrt(power/Math.max(1,b-a)));
      }
      const max=Math.max(.001,...wave);
      return wave.map(x=>x/max);
    }
    async function loadModel() {
      if(!opts.url)return;
      try {
        const url=new URL(opts.url,document.baseURI);
        if(!['data:','blob:'].includes(url.protocol) && url.origin!==location.origin) throw Error('Local model only');
        const response=await fetch(url,{signal:abort.signal,redirect:'error'});
        if(!response.ok) throw Error('Model missing');
        const bytes=await response.arrayBuffer();
        if(abort.signal.aborted)return;
        const decoded=await audio().decodeAudioData(bytes);
        if(abort.signal.aborted)return;
        model=trim(decoded);
        if(!model)throw Error('Silent model');
        modelWave=peaks(model);redraw();
        if(mode==='ready')ui('ready');
      }catch{
        if(!abort.signal.aborted && mode==='ready')ui('ready','Model unavailable');
      }
    }
    async function play(kind) {
      if(!active() || !take || (kind==='both'&&!model))return;
      if(mode===kind){stop();return;}
      opts.stopAudio?.();stop();
      const mine=run;
      try {
        await audio().resume();
        if(mine!==run||!active())return;
        const list=kind==='both'?[model,take]:[take];
        const start=ctx.currentTime+.06;
        let pending=list.length;
        ui(kind,kind==='both'?'Both voices':'Your voice');
        for(const b of list) {
          const src=ctx.createBufferSource(),gain=ctx.createGain();
          src.buffer=b;gain.gain.value=1/list.length;src.connect(gain).connect(ctx.destination);
          src.onended=()=>{
            gain.disconnect();src.disconnect();
            if(--pending===0 && mine===run){playing=[];cancelAnimationFrame(frame);redraw();ui('ready');}
          };
          playing.push(src);src.start(start);
        }
        const tick=()=>{
          if(mine!==run)return;
          const t=Math.max(0,ctx.currentTime-start);
          if(kind==='both')draw('model',modelWave,t/model.duration);
          draw('you',takeWave,t/take.duration);
          frame=requestAnimationFrame(tick);
        };
        tick();
      }catch{if(mine===run)fail('Tap to replay.');}
    }
    function finish() {
      if(mode!=='recording'||!recorder)return;
      ui('decode','…');
      try{recorder.stop();closeMic();}catch{fail('Please try again.');}
    }
    function capture(mine,level) {
      try {
        const type=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));
        const r=recorder=new MediaRecorder(stream,type?{mimeType:type}:{}), chunks=[];
        take=null;takeWave=[];pace=null;heard=false;
        r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
        r.onerror=()=>{if(mine===run)fail('Recording interrupted. Try again.');};
        r.onstop=async()=>{
          if(mine!==run)return;
          recorder=null;closeMic();
          if(!heard){fail('No voice heard. Try again.');return;}
          try {
            const bytes=await new Blob(chunks,{type:r.mimeType}).arrayBuffer();
            if(mine!==run||!active())return;
            const decoded=await audio().decodeAudioData(bytes);
            if(mine!==run||!active())return;
            take=trim(decoded,baseline);
            if(!take){fail('No voice heard. Try again.');return;}
            if(model) {
              const ratio=Math.min(model.duration,take.duration)/Math.max(model.duration,take.duration);
              pace=Math.round(100*ratio/.85)>80;
            }
            takeWave=peaks(take);redraw();ui('ready');
          }catch{if(mine===run)fail('Please record again.');return;}
          // A valid take is independent of the pacing cue. No pronunciation inference.
          opts.onRecord?.({hasModel:!!model,pace});
          if(mine===run && active())void play(model?'both':'me');
        };
        const words=String(opts.text||'').trim().split(/\s+/).filter(Boolean).length;
        const silence=words>2?1250:1050;
        const floor=Math.min(.075,baseline),enter=Math.max(.008,floor*1.65+.0025),hold=Math.max(.0055,floor*1.25+.0015);
        let onset=null,last=null;
        ui('recording','Speak now');r.start(100);
        const start=performance.now();
        hardStop=setTimeout(()=>{if(mine===run)finish();},15000);
        const sample=()=>{
          if(mine!==run||mode!=='recording')return;
          const now=performance.now(),rms=level();
          takeWave.push(Math.min(1,rms*9));if(takeWave.length>90)takeWave.shift();
          draw('you',takeWave);
          if(rms>=(onset===null?enter:hold)) {
            onset??=now;
            if(now-onset>=65){last=now;heard=true;}
          }else onset=null;
          if(last===null ? now-start>=7000 : onset===null && now-last>=silence)finish();
          else frame=requestAnimationFrame(sample);
        };
        sample();
      }catch{fail('Cannot record. Try again.');}
    }
    async function record() {
      if(!active())return;
      if(mode==='recording'){finish();return;}
      if(mode==='count'||mode==='permission'){stop();return;}
      opts.stopAudio?.();stop();
      const mine=run;
      if(!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder){fail('Mic unavailable. Try Chrome on HTTPS.');return;}
      ui('permission','Allow microphone access.');
      try {
        await audio().resume();
        if(mine!==run||!active())return;
        const offered=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
        if(mine!==run||!active()){release(offered);return;}
        stream=offered;
        stream.getAudioTracks().forEach(t=>{t.onended=()=>{if(mine===run)fail('Mic disconnected. Try again.');};});
        node=ctx.createMediaStreamSource(stream);
        const meter=ctx.createAnalyser();meter.fftSize=2048;
        node.connect(meter);
        const samples=new Float32Array(meter.fftSize), room=[];
        const level=()=>{
          meter.getFloatTimeDomainData(samples);
          let sum=0;for(const v of samples)sum+=v*v;
          return Math.sqrt(sum/samples.length);
        };
        ticks=3;ui('count','Get ready');
        const sample=()=>{
          if(mine!==run||mode!=='count')return;
          room.push(level());frame=requestAnimationFrame(sample);
        };
        sample();
        timer=setInterval(()=>{
          if(mine!==run)return;
          if(--ticks){ui('count','Get ready');return;}
          clearInterval(timer);cancelAnimationFrame(frame);
          room.sort((a,b)=>a-b);baseline=room[Math.floor(.28*room.length)]||0;
          capture(mine,level);
        },500);
      }catch(e){
        if(mine!==run)return;
        fail(e.name==='NotAllowedError'?'Allow the mic, then retry.':e.name==='NotFoundError'?'Connect a mic, then retry.':'Mic unavailable. Try again.');
      }
    }
    $('record').onclick=record;
    $('me').onclick=()=>play('me');$('both').onclick=()=>play('both');
    window.addEventListener('pagehide',stop,{signal:abort.signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();},{signal:abort.signal});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&mode!=='ready'){stop();e.preventDefault();e.stopPropagation();}
    },{capture:true,signal:abort.signal});
    ui('ready');redraw();void loadModel();
    return {
      stop,
      destroy(){
        if(finished)return;
        finished=true;abort.abort();stop();observer.disconnect();
        take=model=null;modelWave=[];takeWave=[];
        if(ctx && ctx.state!=='closed')void ctx.close().catch(()=>{});
        panel.remove();
      }
    };
  }
  window.LMNVoice={
    mount(host,options={}){this.destroy();current=create(host,options);return current;},
    stop(){current?.stop();},
    destroy(){current?.destroy();current=null;}
  };
})();
