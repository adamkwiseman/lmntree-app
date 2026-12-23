/* Local student runtime for Sentence Builder. */
function mountSentencePlayer(root,project){
  const doc=root.ownerDocument, win=doc.defaultView, t=project?.theme||{}, feedback=project?.feedback||{};
  const cork=project?.corkboard===true;
  const lessonOneWhiteboard=cork&&project.unit===1&&project.lesson===1&&project.u1l1Whiteboard===true;
  const lessonTwoWhiteboard=cork&&project.unit===1&&project.lesson===2&&project.u1l2Whiteboard===true;
  const lessonWhiteboard=lessonOneWhiteboard||lessonTwoWhiteboard;
  const buildDirections="The words are not in order. Move them around to make a sentence.";
  const lessonTwo=project.unit===1&&project.lesson===2;
  const directionText=project?.instructions?.corkBuildTranscript||buildDirections;
  const directionTranslations={so:"Erayadu si sax ah uma kala horreeyaan. Isku hagaaji si aad jumlad u samayso.",es:"Las palabras no están en orden. Muévelas para formar una oración.",fr:"Les mots ne sont pas dans le bon ordre. Déplace-les pour former une phrase."};
  const globeSvg='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/></svg>';
  const speakerSvg='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/></svg>';
  const raw=Array.isArray(project?.items)?project.items:[];
  const items=raw.slice(0,80).map((x,i)=>({...x,key:i,pieces:(x?.pieces||[]).map((p,j)=>({text:String(p?.text||"").trim(),audio:p?.audio,key:j})).filter(p=>p.text)})).filter(x=>x.pieces.length);
  const by=new Map(items.map(x=>[x.key,x]));
  let checkpoint=null, saved=null;
  try{checkpoint=win.parent!==win?win.parent.LmnRecordingFrame:null;saved=checkpoint?.state(win)??null;}catch{}
  const recordingRequired=project?.enableRecording===true&&Array.isArray(saved);
  const recorded=new Set(recordingRequired?saved:[]);
  function checkpointKey(x){
    let h=2166136261;
    const words=x.pieces.map(p=>p.text);
    // The shorter final sentence represents the same activity slot. Keep previously earned credit.
    const existing=lessonTwo&&Array.isArray(x.priorCheckpointWords)?x.priorCheckpointWords:lessonOneWhiteboard&&x.id==="U1L01-SB06"&&x.key===5&&words.join(" ")==="This is K."?["Yes.","Here.","This","is","K."]:words;
    for(const c of existing.join("\u001f"))h=Math.imul(h^c.codePointAt(0),16777619);
    return "sb1:"+x.key+":"+(h>>>0).toString(16);
  }
  function signalPractice(){
    if(items.length&&completed.size===items.length&&win.location.protocol!=="file:"&&win.parent!==win){
      win.parent.postMessage({type:"lmn-activity-completed-v1",activity:"practice",recorded:recordingRequired},win.location.origin);
    }
  }
  const el=(tag,cls,text)=>{const x=doc.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x;};
  const num=(v,min,max,def)=>v==null||v===""||!isFinite(Number(v))?def:Math.min(max,Math.max(min,Number(v)));
  const colour=(v,def)=>typeof v==="string"&&/^#[0-9A-F]{6}$/i.test(v)?v:def;
  const source=(v,kind)=>typeof v==="string"&&(/^(?:https:|blob:)/i.test(v)||/^\/(?:practice|show-what-you-know|unit1-decks\/u1l2)\/[A-Za-z0-9_./-]+\.(?:webp|jpe?g|png|mp3|wav)$/i.test(v)||new RegExp("^data:"+kind+"/","i").test(v))?v:"";
  const wrap=el("div","sp-player");
  wrap.dataset.look="desk";wrap.classList.add("sb-modern");if(cork)wrap.classList.add("sb-corkboard");if(lessonWhiteboard)wrap.classList.add("sb-u1l1-whiteboard");
  const css=(key,value)=>wrap.style.setProperty("--sp-"+key,value);
  const colours={background:"#151d37",panel:"#243455",text:"#ffffff",accent:"#ffac59",accentText:"#15213b",tile:"#f1fbff",tileText:"#14213b",stageColor:"#101a31",frameColor:"#101a31",success:"#92f2cd",placedTile:"#e5fdf0",errorColor:"#ffb4ad",checkColor:t.accent||"#ffac59",checkText:t.accentText||"#15213b",trayBorder:"#101a39"};
  for(const [k,v] of Object.entries(colours))css(k,colour(t[k],v));
  const fractions={page:100,backgroundImage:100,stage:20,panel:84,frame:100,picture:100,tile:100,accent:100,mainText:100,tileText:100,accentText:100,success:100,burst:100,placedTile:100};
  for(const [k,v] of Object.entries(fractions))css(k+"Opacity",num(t[k+"Opacity"],0,100,v)/100);
  css("stageWidth",num(t.stageWidth,55,100,98)+"%");
  css("stageMaxWidth",num(t.stageMaxWidth,720,2000,1430)+"px");
  css("stageMinHeight",num(t.stageMinHeight,0,1200,0)+"px");
  css("imageWidth",num(t.imageWidth,40,100,100)+"%");
  css("imageMaxHeight",num(t.imageMaxHeight,70,800,330)+"px");
  css("size",num(t.size,14,44,21)+"px");css("radius",num(t.radius,0,36,16)+"px");
  const ratio=String(t.ratio||"16:9");
  css("ratio",/^\d{1,3}\s*[:/]\s*\d{1,3}$/.test(ratio)?ratio.replace(":","/"):"16/9");
  css("fit",t.fit==="cover"?"cover":"contain");
  css("bgFit",t.backgroundFit==="contain"?"contain":"cover");
  const font=String(t.font??t.fontFamily??"Andika").replace(/[^\p{L}\p{N} _-]/gu,"").slice(0,60)||"Andika";
  const family=font==="System"?"system-ui":JSON.stringify(font)+", system-ui";
  css("font",family+", sans-serif");
  let fontFace=null,disposed=false;
  if(font==="Uploaded font"&&typeof (t.fontData||t.fontFile)==="string"&&/^data:(?:font\/|application\/(?:x-font|font|octet-stream))/i.test((t.fontData||t.fontFile))&&win.FontFace&&doc.fonts){
    try{
      const name="Sentence Custom "+Math.random().toString(36).slice(2);
      fontFace=new win.FontFace(name,"url("+JSON.stringify((t.fontData||t.fontFile))+")");
      fontFace.load().then(f=>{if(!disposed){doc.fonts.add(f);css("font",JSON.stringify(name)+", system-ui, sans-serif");}}).catch(()=>{});
    }catch{}
  }
  const bg="";
  if(bg){const img=el("img","sp-bg");img.alt="";img.src=bg;img.setAttribute("aria-hidden","true");img.addEventListener("error",()=>img.remove(),{once:true});wrap.append(img);}
  const voiceNotice=el("p","sp-help");voiceNotice.hidden=true;voiceNotice.dataset.voiceNotice="";voiceNotice.setAttribute("role","status");
  const stage=el("div","sp-stage"), head=el("header","sp-header"), stepper=el("div","sp-steps"), page=el("section","sp-page"), live=el("p","sp-live"), footer=el("footer","sp-footer");
  const title=el("h2","sp-title","Sentence Builder"),titleRow=el("div","sb-title-row");
  const demo=lessonOneWhiteboard?project.instructions.silentDemo:null;
  const help=lessonTwoWhiteboard?null:win.sentenceBuilderVideoButton?.(doc,()=>{closeCorkTranslation?.(false,false);silence();},demo?{
    label:"Watch demo",video:demo.video,poster:demo.poster,muted:true,
    spoken:()=>play(source(project.instructions.corkBuildAudio,"audio"),directionText),
    transcript:directionText,
    translate:tools=>instructionTranslate(directionText,tools,{kind:"directions",panelHost:tools})
  }:null);
  const headerGlobe=el("div","sb-cork-directions-globe"),headerSpeaker=el("div","sb-cork-speaker");
  const directionBlock=el("div","sb-cork-direction-block"),directionLine=el("p","sb-cork-direction");
  const headerTranslation=el("div","sb-cork-header-translation");
  const kicker=el("span","sp-kicker",(project?.label||"LMN TREE / SENTENCE LAB").replace(/^UNIT (\d+) · LESSON (\d+)$/,"LEVEL $1 · PART $2"));
  if(cork){
    titleRow.append(kicker,title);head.append(headerSpeaker,titleRow,headerGlobe);
    directionLine.append(el("strong","","Directions"),doc.createTextNode(" "+directionText));directionBlock.append(directionLine,headerTranslation);
    stage.append(head,directionBlock,page,live,voiceNotice,footer,stepper);
  }else{
    if(help)titleRow.append(help);titleRow.append(title);head.append(kicker,titleRow,stepper);stage.append(head,page,live,voiceNotice,footer);
  }
  live.setAttribute("role","status");live.setAttribute("aria-live","polite");live.setAttribute("aria-atomic","true");
  wrap.append(stage);root.replaceChildren(wrap);

  let phase="build",queue=[],item=null,bank=[],built=[],cells=[],selected=null,completed=new Set(),attempts=0,hint=-1;
  let translationContext=null,translationSource=null;
  let audio=null,cueGeneration=0,slideTimer=null,tileDrag=null,resultText="",burstOverlay=null,showModelText=false,openedInstructions=false;
  let mic=null,recording=null;
  const takes=new Map();
  const timingFeedback=project?.recordingTimingFeedback!==false;
  const micPolicy=doc.permissionsPolicy||doc.featurePolicy;
  let policyAllowsMic=true;
  try{if(micPolicy?.allowsFeature)policyAllowsMic=micPolicy.allowsFeature("microphone");}catch{}
  const canRecord=Boolean(project?.enableRecording===true&&policyAllowsMic&&win.navigator?.mediaDevices?.getUserMedia&&win.MediaRecorder&&win.URL?.createObjectURL&&win.Blob);
  let beepSource="";
  function recordStartBeep(){
    if(beepSource)return beepSource;
    const sr=16000,n=1920,v=new DataView(new ArrayBuffer(44+n*2));
    for(const [off,str] of [[0,"RIFF"],[8,"WAVE"],[12,"fmt "],[36,"data"]])for(let i=0;i<4;i++)v.setUint8(off+i,str.charCodeAt(i));
    v.setUint32(4,36+n*2,true);v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);v.setUint32(40,n*2,true);
    for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.round(8200*Math.min(1,i/90,(n-i)/320)*Math.sin(i*2*Math.PI*880/sr)),true);
    return beepSource="data:audio/wav;base64,"+win.btoa(String.fromCharCode(...new Uint8Array(v.buffer)));
  }
  const seek=(hook)=>wrap.querySelector('[data-sp="'+hook+'"]');
  const focus=hook=>{const b=seek(hook);b?.focus({preventScroll:true});if(["continue","section-title","record","stop-record","comparison"].includes(hook))b?.scrollIntoView?.({block:"nearest",behavior:"instant"});};
  const status=(message,state="")=>{live.textContent=message;live.dataset.state=state;};
  function button(label,action,hook="",kind=""){
    const b=el("button","sp-button"+(kind?" sp-"+kind:""),label);b.type="button";if(hook)b.dataset.sp=hook;if(action)b.addEventListener("click",action);return b;
  }
  function titleFor(text){const h=el("h3","sp-section-title",text);h.dataset.sp="section-title";h.tabIndex=-1;return h;}

  let cueFinish=null,bankRead=null,bankObserver=null,bankTimer=null,bankAudio=null;
  function stopBank(){
    bankObserver?.disconnect();bankObserver=null;
    clearTimeout(bankTimer);bankTimer=null;
    bankRead?.lit?.classList.remove("sb-word-speaking");
    if(bankRead?.control)bankRead.control.setAttribute("aria-pressed","false");
    bankRead=null;
  }
  function silence(keepBank=false){
    cancelScoreAdvance();
    if(keepBank!==true)stopBank();
    cueGeneration++;
    if(translationSource){const node=translationSource;translationSource=null;node.onended=null;try{node.stop();node.disconnect();}catch{}}
    if(audio){const a=audio;audio=null;a.pause();}
    const cancel=cueFinish;cueFinish=null;cancel?.(false,true);
  }
  function play(src,text="",done=()=>{},rate=.9,maxWait=45000,options={}){
    silence(options.bank);if(text){voiceNotice.hidden=true;voiceNotice.textContent="";}const id=cueGeneration;let settled=false,timer=null,registered;
    const finish=(ok,cancelled=false)=>{
      if(settled)return;settled=true;clearTimeout(timer);
      if(cueFinish===registered)cueFinish=null;
      if(cancelled||(!disposed&&id===cueGeneration))done(ok);
    };
    // Only promise-based listeners request cancellation callbacks; old cue chains must not advance.
    cueFinish=registered=(ok,cancelled)=>{if(cancelled){settled=true;clearTimeout(timer);if(done.spListener)done(false);}else finish(ok);};
    const isCurrent=()=>!disposed&&id===cueGeneration&&!settled;
    // Assigned English recordings never fall back to a device voice.
    const unavailable=()=>{
      if(!isCurrent())return;
      if(text){
        voiceNotice.hidden=false;
        voiceNotice.textContent="This recording is unavailable. Read the words on screen, or try the speaker again.";
      }
      finish(false);
    };
    if(!src){unavailable();return;}
    try{
      const a=audio=options.element||(options.bank?(bankAudio||=new win.Audio()):new win.Audio(src));
      if(options.element||options.bank){a.src=src;a.preload="auto";}
      a.onplaying=()=>{if(isCurrent()&&audio===a)options.started?.();};
      a.onended=()=>{if(audio===a){audio=null;finish(true);}};
      const failed=()=>{if(audio===a){audio=null;a.pause();unavailable();}};
      a.onerror=failed;timer=setTimeout(failed,maxWait);Promise.resolve(a.play()).catch(failed);
    }catch{audio=null;unavailable();}
  }
  function shuffled(list){
    const a=list.slice();for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a;
  }
async function soundProfile(bytes){
 const Decoder=win.OfflineAudioContext||win.webkitOfflineAudioContext;
 if(!Decoder)throw Error('Local audio analysis unavailable');
 const pcm=await new Decoder(1,1,16000).decodeAudioData(bytes);
 const x=pcm.getChannelData(0), step=Math.round(pcm.sampleRate*.02), levels=[];
 for(let i=0;i<x.length;i+=step){
  let sum=0;const j=Math.min(x.length,i+step);
  for(let k=i;k<j;k++)sum+=x[k]*x[k];
  levels.push(Math.sqrt(sum/(j-i)));
 }
 if(!levels.length)return null;
 const peak=Math.max(...levels);
 if(peak<.003)return null;
 const threshold=Math.max(.002,peak*.11);
 let lo=levels.findIndex(v=>v>=threshold),hi=levels.length-1;
 while(hi>lo&&levels[hi]<threshold)hi--;
 if(lo<0||hi-lo<8||levels.slice(lo,hi+1).filter(v=>v>=threshold).length<5)return null;
 // Keep brief pauses; cap longer quiet gaps at 140 ms for comparison.
 const voiced=[],bins=[];
 let quiet=0;
 for(let i=lo;i<=hi;i++){
  quiet=levels[i]>=threshold?0:quiet+1;
  if(quiet<=7)voiced.push(levels[i]);
 }
 for(let i=0;i<24;i++){
  const a=Math.floor(i*voiced.length/24),z=Math.max(a+1,Math.floor((i+1)*voiced.length/24));
  bins.push(voiced.slice(a,z).reduce((a,b)=>a+b,0)/((z-a)*peak));
 }
 const original=levels.slice(lo,hi+1);
 const originalBins=[];
 for(let i=0;i<24;i++){
  const a=Math.floor(i*original.length/24),z=Math.max(a+1,Math.floor((i+1)*original.length/24));
  originalBins.push(original.slice(a,z).reduce((a,b)=>a+b,0)/((z-a)*peak));
 }
 return {len:voiced.length, bins, originalLen:original.length, originalBins};
}
function timingMatch(a,b){
 const clamp=(v)=>Math.max(0,Math.min(1,v));
 // Beginner-friendly: use a broad pace band and compare only the broad rhythm.
 // Compare differences on a 50% wider scale than the previous build.
 const tolerance=1.5;
 const pace=1+(a.len/b.len-1)/tolerance;
 const paceCost=pace<.62 ? 60*clamp((.62-pace)/.52)
                 : pace>1.85 ? 28*clamp((pace-1.85)/1.65) : 0;
 const smooth=bins=>bins.map((v,i)=>(bins[Math.max(0,i-1)]+2*v+bins[Math.min(bins.length-1,i+1)])/4);
 const x=smooth(a.bins), y=smooth(b.bins);
 let distance=Infinity;
 for(let shift=-2;shift<=2;shift++){
  let sum=0,n=0;
  x.forEach((value,i)=>{if(i+shift>=0&&i+shift<y.length){sum+=Math.abs(value-y[i+shift]);n++}});
  distance=Math.min(distance,sum/n+Math.abs(shift)*.015);
 }
 const rhythmCost=22*clamp((distance/tolerance-.12)/.45);
 const forgiving=100-paceCost-rhythmCost;
 // Meet halfway between this forgiving score and the original timing comparison.
 const ratio=Math.min(a.originalLen,b.originalLen)/Math.max(a.originalLen,b.originalLen);
 const duration=clamp(1-(1-ratio)/(.75*tolerance));
 const originalDistance=a.originalBins.reduce((sum,v,i)=>sum+Math.abs(v-b.originalBins[i]),0)/a.originalBins.length;
 const original=100*(.56*duration+.44*clamp(1-originalDistance*1.9/tolerance));
 return Math.round((original+forgiving)/2);
}
async function readModel(src){
 const ctrl=new AbortController(), timeout=setTimeout(()=>ctrl.abort(),5500);
 try{
  const res=await fetch(src,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!res.ok)throw Error('Model audio unavailable');
  return await soundProfile(await res.arrayBuffer());
 }catch{return null}
 finally{clearTimeout(timeout)}
}
const scoreTones=new Map();
function scoreTone(tier){
 if(scoreTones.has(tier))return scoreTones.get(tier);
 const notes={close:[523,659,784],good:[440,587],practice:[392,440]}[tier];
 const sr=12000, chunk=1600,length=notes.length*chunk+600;
 const v=new DataView(new ArrayBuffer(44+length*2));
 for(const [i,s] of [[0,'RIFF'],[8,'WAVE'],[12,'fmt '],[36,'data']])for(let j=0;j<4;j++)v.setUint8(i+j,s.charCodeAt(j));
 v.setUint32(4,36+length*2,true);v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);v.setUint32(40,length*2,true);
 for(let i=0;i<notes.length;i++)for(let j=0;j<chunk;j++){
  const env=Math.min(j/115,1,(chunk-j)/350);
  v.setInt16(44+(i*chunk+j)*2,Math.round(6300*env*Math.sin(2*Math.PI*notes[i]*j/sr)),true);
 }
 const uri='data:audio/wav;base64,'+btoa(String.fromCharCode(...new Uint8Array(v.buffer)));scoreTones.set(tier,uri);return uri;
}


const BUILTIN_CELEBRATION="data:audio/wav;base64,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DQD5/+X/0//D/7X/qf+f/5X/i/9//3P/Zv9a/1H/TP9Q/1v/cP+O/7T/4P8NADoAYgCDAJwAqwCxAK8AqACdAJAAgwB3AGwAYgBYAE4AQQAyACIADwD8/+n/1//H/7r/r/+l/5v/kf+G/3r/bv9i/1n/VP9W/2D/c/+P/7L/2/8GADEAWAB5AJIAogCpAKgAogCXAIsAfwBzAGkAXwBWAEwAQAAyACIAEQD//+z/2//M/7//tP+q/6H/l/+N/4L/dv9r/2L/XP9d/2X/dv+Q/7D/1/8AACkAUABwAIkAmQChAKEAnACSAIcAewBwAGYAXABTAEoAPwAyACMAEwABAPD/3//Q/8P/uP+v/6b/nf+U/4n/fv9z/2r/ZP9k/2v/ev+R/6//0//7/yIARwBnAIAAkACZAJoAlQCNAIIAdwBsAGIAWQBRAEgAPQAxACQAFAADAPP/4//U/8j/vf+0/6z/o/+a/5D/hv97/3L/bP9r/3H/fv+T/6//0P/2/xsAPwBeAHcAiACRAJMAjwCHAH0AcgBoAF8AVgBOAEUAPAAxACQAFQAGAPb/5v/Y/8z/wv+5/7H/qf+h/5f/jf+D/3r/dP9y/3f/gv+V/6//zv/x/xUANwBWAG4AfwCJAIwAiQCCAHgAbgBkAFsAUwBLAEMAOgAwACQAFgAHAPj/6v/c/9D/xv++/7b/r/+n/57/lP+L/4L/fP95/33/h/+X/6//zP/t/w8AMABNAGUAdwCBAIQAggB8AHMAagBgAFcAUABIAEEAOAAvACQAFwAJAPv/7f/g/9T/y//C/7v/tP+t/6T/m/+S/4r/g/+B/4P/i/+a/7D/y//q/woAKQBGAF0AbgB5AH0AfAB2AG4AZQBcAFQATABFAD4ANgAuACMAFwAKAP3/8P/j/9j/z//H/8D/uf+y/6v/ov+a/5H/i/+I/4n/kP+e/7H/yv/n/wUAIwA+AFUAZgBxAHYAdQBxAGkAYQBYAFAASQBCADwANAAsACMAGAAMAP//8v/m/9z/0//L/8T/vv+4/7H/qf+h/5n/k/+P/5D/lv+h/7P/yv/k/wEAHQA3AE0AXgBpAG4AbwBrAGQAXABUAEwARQA/ADkAMgArACIAGAANAAEA9f/p/9//1//P/8n/w/+9/7b/r/+o/6D/mv+W/5b/m/+l/7X/yv/i//3/GAAwAEYAVgBiAGcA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";

  const modelSrc=x=>source(typeof x.model==="string"?x.model:x.model?.audio,"audio");
  const modelLine=x=>String(x.model?.text||natural(x.pieces));
  function unwrapMic(){const prior=mic;mic=null;for(const x of prior?.getTracks?.()||[])x.stop();}
  const tracks=()=>mic?.getAudioTracks?.()||mic?.getTracks?.()||[];
  const healthy=()=>tracks().some(track=>track.readyState!=="ended");
  const pauseMic=()=>{for(const track of tracks())track.enabled=false;};
  const active=s=>!disposed&&recording===s&&item?.key===s.key&&phase==="record";
  let recordNote="",matchResult=null,celebrating=false,celebrationTimer=null,heardSpeakingDirections=false;
  let warmModel=null,scoreAdvance=null;
  function cancelScoreAdvance(){
    if(scoreAdvance===null)return;
    clearTimeout(scoreAdvance);scoreAdvance=null;
    seek("score-auto")?.remove();
  }
  function prepareModel(x){
    const src=modelSrc(x);
    if(!timingFeedback||!src)return Promise.resolve(null);
    if(warmModel?.src===src)return warmModel.task;
    const entry={src,task:readModel(src)};warmModel=entry;
    void entry.task.then(result=>{if(!result&&warmModel===entry)warmModel=null;});
    return entry.task;
  }
  function abortCapture(){
    const prior=recording;recording=null;pauseMic();
    if(prior){silence();clearTimeout(prior.timer);clearTimeout(prior.scoreWait);try{if(prior.recorder?.state==="recording")prior.recorder.stop();}catch{}}
    unwrapMic();
  }
  function clearRecorder(){
    abortCapture();unwrapMic();
    for(const url of takes.values())win.URL.revokeObjectURL(url);
    takes.clear();matchResult=null;recordNote="";
  }
  function recordStatus(label,focusHook){
    recordNote=label;status(label);render();if(focusHook)focus(focusHook);
  }
  function finishRecordError(state,message,release=false){
    if(!active(state))return;
    abortCapture();if(release)unwrapMic();recordStatus(message,"record");
  }
  const listen=(src,words="",maxWait=45000)=>new Promise(ok=>{ok.spListener=true;play(src,words,ok,.9,maxWait);});
  async function review(state){
    if(!active(state))return;
    state.phase="comparing";recordStatus("Playing your recording…");
    const yourPlayed=await listen(takes.get(state.key));
    if(!active(state))return;
    const modelPlayed=yourPlayed?(recordStatus("Playing the model sentence…"),await listen(modelSrc(item),modelLine(item))):false;
    if(!active(state))return;
    recording=null;recordStatus(yourPlayed?(modelPlayed?"":"Model audio did not play. You can read the sentence or select Play both again."):"Autoplay didn’t start. Select Play both again.",matchResult?"comparison":"replay-both");
  }
  async function scoreTake(state,comparison,learnerProfile){
    if(!active(state))return;
    const limit=new Promise(resolve=>{state.scoreWait=setTimeout(()=>resolve(null),1200);});
    state.phase="comparing";
    recordStatus("Playing your recording…");
    const playing=listen(takes.get(state.key));
    const mark=recordingRequired?checkpointKey(item):"";
    const saving=recordingRequired?learnerProfile.then(async learner=>{
      if(!learner||!active(state))return false;
      if(recorded.has(mark))return true;
      const ok=await checkpoint.save(win,mark);
      if(ok){recorded.add(mark);completed.add(state.key);signalPractice();}
      return ok;
    }).catch(()=>false):Promise.resolve(true);
    const profiles=await Promise.race([comparison,limit]);
    clearTimeout(state.scoreWait);
    if(!active(state))return;
    const [learner,model]=profiles||[];
    let tier="",high=false;
    if(!profiles)matchResult={note:"The timing score wasn’t ready. You can play both takes or try again."};
    else if(!learner||!model)matchResult={note:!learner?"I couldn’t detect enough sound to score this take. Try recording again.":"Model audio isn’t available for scoring. You can still play your take."};
    else {
      const n=timingMatch(learner,model);high=n>80;tier=high?"close":n>=65?"good":"practice";
      matchResult={score:n,tier,high};
    }
    recordStatus("Playing your recording…");
    const played=await playing;
    if(!active(state))return;
    if(recordingRequired)recordStatus("Saving recording check…");
    const savedTake=await saving;
    if(!active(state))return;
    recording=null;
    if(savedTake&&played&&high&&!doc.hidden){
      play(scoreTone(tier),"",()=>{},1,1000);
      scoreAdvance=setTimeout(()=>{
        scoreAdvance=null;
        if(!doc.hidden&&!disposed&&phase==="record"&&item?.key===state.key&&!recording)nextSuccess();
      },1800);
    }
    const note=!savedTake?(learner?"Could not save your recording check. Try recording again when connected.":"Speak into the mic and try again."):!played?"Autoplay didn’t start. Select Play both to listen.":"";
    recordStatus(note,"comparison");
  }
  async function startRecording(x){
    if(recording||celebrating||!canRecord||phase!=="record")return;
    silence();const state={key:x.key,phase:"pending",timer:null};recording=state;
    try{
      if(!healthy()){
        unwrapMic();recordStatus("Allow microphone access to record, or cancel and choose Next.","cancel-record");
        const got=await win.navigator.mediaDevices.getUserMedia({audio:true});
        if(!active(state)){for(const track of got?.getTracks?.()||[])track.stop();return;}
        mic=got;pauseMic();
        if(!healthy())throw Error("No audio track");
        for(const track of tracks())track.addEventListener?.("ended",()=>{
          if(mic!==got||healthy()||disposed)return;
          if(recording)finishRecordError(recording,"Microphone disconnected. Select Record to reconnect.",true);
          else {unwrapMic();if(phase==="record")recordStatus("Microphone disconnected. Select Record to reconnect.","record");}
        });
      }
      pauseMic();state.phase="model";recordStatus("Listen to the model sentence…","cancel-record");
      const src=modelSrc(x);
      const profile=prepareModel(x);
      const played=await listen(src,modelLine(x));if(!active(state))return;
      if(!played){recordStatus("Model audio did not play. Get ready to speak.","cancel-record");}
      state.phase="countdown";
      const tick=source(project?.instructions?.countdownTick,"audio")||"data:audio/wav;base64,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";
      for(let i=0;i<3;i++){
        if(!active(state))return;
        recordStatus(String(3-i),"cancel-record");
        const start=Date.now();
        await listen(tick,"",350);
        if(!active(state))return;
        await new Promise(done=>setTimeout(done,Math.max(0,520-(Date.now()-start))));
      }
      if(!active(state))return;
      const cue=source(project?.instructions?.startBeep,"audio")||recordStartBeep();
      if(cue){recordStatus("Get ready","cancel-record");await listen(cue,"",950);}
      if(active(state))beginCapture(state,profile);
    }catch(e){finishRecordError(state,e?.name==="NotAllowedError"?"Microphone access was blocked. Allow it in your browser and try again, or choose Next.":"Could not open the microphone. Check that a microphone is connected and that Windows and your browser allow it.",true);}
  }
  function beginCapture(state,profile){
    if(!active(state))return;
    try{
      const chunks=[];
      for(const track of tracks())track.enabled=true;
      let r;
      try{r=new win.MediaRecorder(mic);}catch(err){
        const mimeType=["audio/webm;codecs=opus","audio/webm","audio/mp4"].find(t=>win.MediaRecorder.isTypeSupported?.(t));
        if(!mimeType)throw err;
        r=new win.MediaRecorder(mic,{mimeType});
      }
      state.recorder=r;
      r.addEventListener("dataavailable",e=>{if(e.data?.size)chunks.push(e.data);});
      r.addEventListener("error",()=>finishRecordError(state,"Could not record. Check the microphone and try again.",true));
      r.addEventListener("stop",()=>{
        if(!active(state))return;
        clearTimeout(state.timer);unwrapMic();
        if(!chunks.length){finishRecordError(state,"No audio was captured. Try recording again.");return;}
        try{
          const clip=new win.Blob(chunks,{type:r.mimeType||chunks[0]?.type||""});
          const url=win.URL.createObjectURL(clip),prior=takes.get(state.key);
          if(prior)win.URL.revokeObjectURL(prior);
          takes.set(state.key,url);matchResult=null;
          const learnerProfile=clip.arrayBuffer().then(soundProfile).catch(()=>null);
          const comparison=timingFeedback||recordingRequired?Promise.all([learnerProfile,profile]):null;
          if(comparison)void scoreTake(state,comparison,learnerProfile).catch(()=>finishRecordError(state,"Could not score this take. Try again."));
          else void review(state).catch(()=>finishRecordError(state,"Could not play this take. Try again."));
        }catch{finishRecordError(state,"Could not prepare this take. Try again.");}
      });
      r.start(250);state.phase="recording";state.timer=setTimeout(()=>stopRecording(state),30000);
      recordStatus("Recording… Select Stop when you finish.","stop-record");
    }catch{finishRecordError(state,"Could not begin recording. Try again.",true);}
  }
  function stopRecording(state){
    if(!active(state)||state.phase!=="recording")return;
    clearTimeout(state.timer);state.phase="saving";
    try{
      recordStatus(timingFeedback?"Checking timing…":"Preparing playback…");
      state.timer=setTimeout(()=>finishRecordError(state,"Could not finish recording. Try again."),4000);
      state.recorder.stop();
    }catch{finishRecordError(state,"Could not finish recording. Try again.");}
  }
  function cancelRecording(){
    if(!recording)return;
    abortCapture();recordStatus("Recording cancelled.","record");
  }
  function replayBoth(){
    if(recording||!takes.has(item.key))return;
    const s={key:item.key,phase:"comparing"};recording=s;
    void review(s).catch(()=>finishRecordError(s,"Could not play both takes."));
  }
  function stageMic(){
    const group=el("div","sp-mic");
    const label=el("span","sp-mic-label",recording?.phase==="recording"?"Microphone: recording":healthy()?"Microphone: connected, paused":recording?.phase==="pending"?"Microphone: waiting for permission":"Microphone: off");
    label.dataset.sp="mic-status";label.tabIndex=-1;group.append(label);
    if(healthy())group.append(button("Turn off mic",()=>{abortCapture();unwrapMic();recordStatus("Microphone off.","mic-status");},"mic-off","quiet"));
    return group;
  }
  function scoreCard(){
    const r=el("div","sp-score");r.dataset.sp="comparison";r.tabIndex=-1;r.setAttribute("role","status");
    if(matchResult.note){r.append(el("span","",matchResult.note));return r;}
    r.dataset.tier=matchResult.high?"close":"practice";
    if(matchResult.high)r.classList.add("sp-score-win");
    const thumb=el("strong","",matchResult.high?"👍":"👎");
    thumb.setAttribute("role","img");
    thumb.setAttribute("aria-label",matchResult.high?"Good pace match":"Try again with the model pace");
    r.append(thumb);
    if(scoreAdvance!==null){
      const note=el("div","sp-score-auto");note.dataset.sp="score-auto";
      note.append(el("span","","Next sentence…"),button("Stay here",()=>{cancelScoreAdvance();focus("comparison");},"score-stay","quiet"));r.append(note);
    }
    return r;
  }
  function micButton(){
    const b=button(takes.has(item.key)?"Record again":"Record",()=>startRecording(item),"record","cue-record");
    const ns="http://www.w3.org/2000/svg",svg=doc.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");
    const path=doc.createElementNS(ns,"path");path.setAttribute("d","M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm-6-4v1a6 6 0 0 0 12 0v-1m-6 7v3m-3 0h6");
    svg.append(path);b.prepend(svg);if(!takes.has(item.key))b.classList.add("sp-pulse");return b;
  }
  function natural(pieces){
    return pieces.map(p=>typeof p==="string"?p:p.text).join(" ")
      .replace(/\s+([,.!?;:%…\)\]\}])/g,"$1")
      .replace(/([\(\[\{])\s+/g,"$1").replace(/\s+(['’](?:s|re|ve|m|d|ll|t)\b)/gi,"$1")
      .replace(/\b(n)\s+(['’]t\b)/gi,"$1$2")
      .replace(/(\b\w+)\s+(n['’]t\b)/gi,"$1$2")
      .replace(/“\s+/g,"“").replace(/\s+”/g,"”").trim();
  }
  const getPiece=id=>item.pieces.find(p=>p.key===id);
  function speaker(p){if(recording)return;const src=source(p.audio,"audio");play(src,p.text,ok=>{if(ok)status("");});}
  function hearBank(shelf,control,tip){
    if(disposed||phase!=="build"||!shelf?.isConnected)return;
    if(bankRead?.control===control){silence();return;}
    silence();
    const words=Array.from(shelf.querySelectorAll(".sp-word[data-key]"));
    if(!words.length)return;
    const run={control,lit:null};
    bankRead=run;control.setAttribute("aria-pressed","true");tip.hidden=true;
    const next=i=>{
      if(bankRead!==run||!shelf.isConnected||phase!=="build")return;
      const node=words[i];
      if(!node){stopBank();return;}
      const p=getPiece(Number(node.dataset.key));
      if(!p){stopBank();return;}
      // Do not replace a recorded word with the device's synthesised voice.
      play(source(p.audio,"audio"),"",ok=>{
        if(bankRead!==run)return;
        run.lit?.classList.remove("sb-word-speaking");run.lit=null;
        if(!ok){stopBank();tip.textContent="A word recording could not play. Tap the speaker to try again.";tip.hidden=false;return;}
        bankTimer=setTimeout(()=>next(i+1),160);
      },.9,5500,{bank:true,started:()=>{
        if(bankRead!==run)return;
        run.lit=node;node.classList.add("sb-word-speaking");
      }});
    };
    next(0);
  }
  function cueVisibleBank(){
    const shelf=wrap.querySelector(".sp-bank"),control=seek("hear-bank"),tip=wrap.querySelector(".sb-bank-tip");
    if(!shelf||!control||!tip)return;
    const run=()=>hearBank(shelf,control,tip);
    if(win.IntersectionObserver){
      const observer=new win.IntersectionObserver(entries=>{
        if(bankObserver===observer&&entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.3)){
          observer.disconnect();bankObserver=null;run();
        }
      },{threshold:.3});
      bankObserver=observer;observer.observe(shelf);
    }else bankTimer=setTimeout(run,200);
  }
  function hearBuilt(){
    if(!built.length)return;
    const current=built.map(getPiece);
     if(current.length===item.pieces.length&&current.every((p,i)=>p.text===item.pieces[i].text)&&modelSrc(item))return play(modelSrc(item),modelLine(item));
    if(!current.some(p=>source(p.audio,"audio")))return play("",natural(current));
    const next=i=>{
      const p=current[i];if(!p)return;
      const clip=source(p.audio,"audio");play(clip,p.text,ok=>{if(ok)next(i+1);});
    };
    next(0);
  }
  const modelText=()=>String(item?.model?.text||natural(item?.pieces||[]));
  function modelPlayIcon(kind){
    const b=button("",hearModel,"model",kind);b.classList.add("sp-model-icon");
    b.setAttribute("aria-label","Listen to the model sentence");
    b.title="Listen to the model sentence";
    const ns="http://www.w3.org/2000/svg",icon=doc.createElementNS(ns,"svg");
    icon.setAttribute("viewBox","0 0 56 28");icon.setAttribute("aria-hidden","true");icon.setAttribute("focusable","false");
    const headphones=doc.createElementNS(ns,"path");
    headphones.setAttribute("d","M4 15v-1a10 10 0 0 1 20 0v1 M4 14h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm20 0h-3a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z");
    headphones.setAttribute("fill","none");headphones.setAttribute("stroke","currentColor");headphones.setAttribute("stroke-width","2");headphones.setAttribute("stroke-linecap","round");headphones.setAttribute("stroke-linejoin","round");icon.append(headphones);
    const play=doc.createElementNS(ns,"path");play.setAttribute("d","M36 6.5a1 1 0 0 1 1.5-.9l13 7.5a1 1 0 0 1 0 1.8l-13 7.5a1 1 0 0 1-1.5-.9Z");play.setAttribute("fill","currentColor");icon.append(play);b.append(icon);return b;
  }
  function hearModel(){
    if(recording){status("Stop recording before listening.");return;}
    const a=typeof item.model==="string"?item.model:item.model?.audio;
    showModelText=true;
    play(source(a,"audio"),modelText());
  }
  function feedbackPhrase(correct,after){
    const good=Array.isArray(feedback.success)?feedback.success.filter(x=>x&&(x.text||x.voice)):[];
    const x=correct?(good.length?good[Math.floor(Math.random()*good.length)]:{text:"Great!"}):(feedback.incorrect||{text:"Try again."});
    const txt=String(x.text||(correct?"Great!":"Try again."));
    const say=()=>{const voice=source(x.voice,"audio");if(voice)play(voice,txt,after);else after?.();};
    const sound=source(correct?feedback.successSound:feedback.errorSound,"audio")||(correct?BUILTIN_CELEBRATION:"");
    if(sound)play(sound,"",say);else say();
    return txt;
  }
  function visualButton(b,kind,label){
    const marks={
      listen:'<path d="M3 9h4l5-4v14l-5-4H3zM15 9q4 3 0 6m3-9q7 6 0 12"/>',
      move:'<rect x="2" y="4" width="8" height="7" rx="2"/><path d="M14 7h7m-3-3 3 3-3 3M9 20l-3-4c-.8-1 .3-2 1.2-1.4l1.3 1v-4c0-1.2 2-1.2 2 0v2l2-.4c2.1-.4 3.5 1.1 3.1 3.1L15 20z"/>',
      check:'<path d="m4 12 5 5L20 6"/>',
      replay:'<path d="M5 11a7 7 0 1 1 1 6M2 6v6h6"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/>'
    };
    const icon=el("span","sb-icon");icon.setAttribute("aria-hidden","true");
    icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" focusable="false">'+marks[kind]+'</svg>';
    b.prepend(icon);if(label)b.setAttribute("aria-label",label);return b;
  }
  function buildDemo(){
    const group=el("div","sb-demo"), graphic=el("div","sb-demo-graphic");let end=null;
    graphic.setAttribute("role","img");graphic.setAttribute("aria-label","Example: move one word tile from the word bank into the sentence tray.");
    graphic.innerHTML='<svg viewBox="0 0 200 79" aria-hidden="true" focusable="false"><rect x="9" y="46" width="57" height="28" rx="8" fill="#dcefea"/><rect x="124" y="11" width="67" height="36" rx="10" fill="#f1faf7" stroke="#28746d" stroke-width="2" stroke-dasharray="4 4"/><path d="M77 53q19-4 33-23m-9 1 9-1 0 9" stroke="#2f6a65" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g class="sb-demo-moving"><rect x="12" y="49" width="49" height="22" rx="6" fill="#ffd27b" stroke="#183e43" stroke-width="1.5"/><path d="M22 60h29" stroke="#183e43" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4"/><path d="m33 74-7-8c-2-2 0-4 2-3l4 3v-9c0-2 4-2 4 0v4l3-1 4 2 4 0 2 5-2 7z" fill="#fff9ed" stroke="#183e43" stroke-width="1.5" stroke-linejoin="round"/></g></svg>';
    const replay=visualButton(button("Show me",run,"demo","quiet sb-demo-button"),"replay","Replay how to move a word");
    function run(){clearTimeout(end);graphic.hidden=false;graphic.classList.remove("sb-demo-playing");void graphic.offsetWidth;graphic.classList.add("sb-demo-playing");end=win.setTimeout(()=>{graphic.classList.remove("sb-demo-playing");graphic.hidden=true},2900);}
    graphic.hidden=true;group.append(replay,graphic);
    return group;
  }
  function illustration(){
    const corrected=cork&&item.id==="U2L03-SB01"&&phase==="build";
    const holder=el("div","sp-picture"),asset=corrected?"/practice/sentence-builder/assets/ahmed-seated-u2l03.webp":source(item.displayImage,"image")||source(item.image,"image"),original=source(item.image,"image");
    const missing=()=>{holder.classList.add("sp-picture-empty");holder.replaceChildren(el("span","sp-missing","Picture unavailable"));};
    if(asset){
      const img=el("img");img.alt=String(item.alt||"Sentence scene");img.draggable=false;
      const frame=(box)=>{
        const [w,h,l,t,r,b]=box,cw=r-l,ch=b-t;
        holder.style.setProperty("--sb-ratio",String(cw/ch));
        img.style.width=100*w/cw+"%";img.style.height=100*h/ch+"%";
        img.style.left=-100*l/cw+"%";img.style.top=-100*t/ch+"%";
      };
      const box=corrected?[382,680,0,0,382,304]:item.displayBox,valid=Array.isArray(box)&&box.length===6&&box.every(Number.isFinite)&&box[2]>=0&&box[3]>=0&&box[4]<=box[0]&&box[5]<=box[1]&&box[4]>box[2]&&box[5]>box[3];
      if(valid)frame(box);
      let failedOver=false;
      img.addEventListener("load",()=>{if(!valid||failedOver)frame([img.naturalWidth,img.naturalHeight,0,0,img.naturalWidth,img.naturalHeight]);});
      img.addEventListener("error",()=>{if(!failedOver&&original&&original!==asset){failedOver=true;img.src=original;}else missing();});
      img.src=asset;holder.append(img);
    }else missing();
    return holder;
  }
  const onFirstSentence=()=>Boolean(item&&item.key===items[0]?.key);
  const instructionClip=kind=>onFirstSentence()?source(project?.instructions?.[kind],"audio"):"";

  const translationCache=new Map();
  let pickedInstructionLanguage="",closeCorkTranslation=null;
  const somaliBase="/practice/sentence-builder/somali/";
  let somaliManifest=null;
  async function savedSomali(english){
    if(!somaliManifest){
      somaliManifest=win.fetch(somaliBase+"manifest.json?v=1",{credentials:"same-origin"})
        .then(response=>{if(!response.ok)throw Error("Saved voices unavailable");return response.json();})
        .then(data=>{if(data?.version!==1||data.voice!=="so-SO-UbaxNeural"||!data.clips)throw Error("Invalid voice manifest");return data.clips;})
        .catch(()=>{somaliManifest=null;return null;});
    }
    const entries=await somaliManifest;
    const key=String(english||"").replaceAll("’","'").replace(/\s+/g," ").trim();
    const clip=entries&&Object.hasOwn(entries,key)?entries[key]:null;
    return typeof clip?.text==="string"&&clip.text.trim()&&/^[a-f0-9]{64}\.mp3$/.test(clip.file)
      ?{lang:"so",text:clip.text,path:somaliBase+clip.file,notice:"",saved:true}:null;
  }
  let translationCounter=0;
  const translationPrefix="sb-translation-"+Math.random().toString(36).slice(2)+"-";
  function howToButton(spoken,hook,label){const b=button("",()=>play(spoken),hook,"quiet sp-how-to");b.setAttribute("aria-label",label);b.title=label;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3.8h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 3.4v-3.4H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z"/><path d="M9.5 8.4a2.5 2.5 0 1 1 3.7 2.2c-.8.4-1.2.8-1.2 1.5"/><circle cx="12" cy="14.4" r=".8" fill="currentColor" stroke="none"/></svg>';return b;}
  function instructionTranslate(text,host,options={}){
    const mode=options.kind||"",meaning=mode==="sentence",modern=Boolean(mode);
    const label=meaning?"Translate sentence":modern?"Translate directions":"Listen to translated instructions";
    text=String(text||"").trim();if(!text)return;
    const cell=el("div","sp-translate-cell");
    const b=button("",toggle,meaning?"translate-sentence":"translate-instructions","quiet sp-translate-mini");
    b.setAttribute("aria-label",label);b.title=label;b.setAttribute("aria-expanded","false");
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19a8 8 0 1 1 1-15.5M3.8 11h8M11.8 3.2a12 12 0 0 0 0 15.5M15 10.5h2l2.5-2.3v10.6L17 16.5h-2zM22 11.5a3 3 0 0 1 0 4"/></svg>';
    if(modern){b.innerHTML=globeSvg;b.classList.add("sb-cork-globe",meaning?"sb-cork-meaning-icon":"sb-cork-instruction-icon");}
    const panel=el("div","sp-translate-panel");panel.hidden=true;
    if(modern){panel.classList.add("sb-cork-translation");panel.id=translationPrefix+(++translationCounter);b.setAttribute("aria-controls",panel.id);}
    const select=el("select","");select.setAttribute("aria-label",meaning?"Sentence translation language":"Instruction translation language");
    const out=el("p","");out.setAttribute("role","status");out.dir="auto";
    const langs=[{"code":"ab","label":"Abkhaz"},{"code":"ace","label":"Acehnese"},{"code":"ach","label":"Acholi"},{"code":"af","label":"Afrikaans"},{"code":"ak","label":"Twi (Akan)"},{"code":"alz","label":"Alur"},{"code":"am","label":"Amharic"},{"code":"ar","label":"Arabic"},{"code":"as","label":"Assamese"},{"code":"awa","label":"Awadhi"},{"code":"ay","label":"Aymara"},{"code":"az","label":"Azerbaijani"},{"code":"ba","label":"Bashkir"},{"code":"ban","label":"Balinese"},{"code":"bbc","label":"Batak Toba"},{"code":"be","label":"Belarusian"},{"code":"bem","label":"Bemba"},{"code":"bew","label":"Betawi"},{"code":"bg","label":"Bulgarian"},{"code":"bho","label":"Bhojpuri"},{"code":"bik","label":"Bikol"},{"code":"bm","label":"Bambara"},{"code":"bn","label":"Bengali"},{"code":"br","label":"Breton"},{"code":"bs","label":"Bosnian"},{"code":"bts","label":"Batak Simalungun"},{"code":"btx","label":"Batak Karo"},{"code":"bua","label":"Buryat"},{"code":"ca","label":"Catalan"},{"code":"ceb","label":"Cebuano"},{"code":"cgg","label":"Kiga"},{"code":"chm","label":"Meadow Mari"},{"code":"ckb","label":"Kurdish (Sorani)"},{"code":"cnh","label":"Hakha Chin"},{"code":"co","label":"Corsican"},{"code":"crh","label":"Crimean Tatar"},{"code":"crs","label":"Seychellois Creole"},{"code":"cs","label":"Czech"},{"code":"cv","label":"Chuvash"},{"code":"cy","label":"Welsh"},{"code":"da","label":"Danish"},{"code":"prs","label":"Dari","offlineOnly":true},{"code":"de","label":"German"},{"code":"din","label":"Dinka"},{"code":"doi","label":"Dogri"},{"code":"dov","label":"Dombe"},{"code":"dv","label":"Divehi"},{"code":"dz","label":"Dzongkha"},{"code":"ee","label":"Ewe"},{"code":"el","label":"Greek"},{"code":"en","label":"English"},{"code":"eo","label":"Esperanto"},{"code":"es","label":"Spanish"},{"code":"et","label":"Estonian"},{"code":"eu","label":"Basque"},{"code":"fa","label":"Persian"},{"code":"ff","label":"Fulfulde"},{"code":"fi","label":"Finnish"},{"code":"fj","label":"Fijian"},{"code":"fr","label":"French"},{"code":"fy","label":"Frisian"},{"code":"ga","label":"Irish"},{"code":"gaa","label":"Ga"},{"code":"gd","label":"Scots Gaelic"},{"code":"gl","label":"Galician"},{"code":"gn","label":"Guarani"},{"code":"gom","label":"Konkani"},{"code":"gu","label":"Gujarati"},{"code":"ha","label":"Hausa"},{"code":"haw","label":"Hawaiian"},{"code":"he","label":"Hebrew"},{"code":"hi","label":"Hindi"},{"code":"hil","label":"Hiligaynon"},{"code":"hmn","label":"Hmong"},{"code":"hr","label":"Croatian"},{"code":"hrx","label":"Hunsrik"},{"code":"ht","label":"Haitian Creole"},{"code":"hu","label":"Hungarian"},{"code":"hy","label":"Armenian"},{"code":"id","label":"Indonesian"},{"code":"ig","label":"Igbo"},{"code":"ilo","label":"Iloko"},{"code":"is","label":"Icelandic"},{"code":"it","label":"Italian"},{"code":"ja","label":"Japanese"},{"code":"jv","label":"Javanese"},{"code":"ka","label":"Georgian"},{"code":"kk","label":"Kazakh"},{"code":"km","label":"Khmer"},{"code":"kn","label":"Kannada"},{"code":"ko","label":"Korean"},{"code":"kri","label":"Krio"},{"code":"ktu","label":"Kituba"},{"code":"ku","label":"Kurdish (Kurmanji)"},{"code":"ky","label":"Kyrgyz"},{"code":"la","label":"Latin"},{"code":"lb","label":"Luxembourgish"},{"code":"lg","label":"Ganda (Luganda)"},{"code":"li","label":"Limburgan"},{"code":"lij","label":"Ligurian"},{"code":"lmo","label":"Lombard"},{"code":"ln","label":"Lingala"},{"code":"lo","label":"Lao"},{"code":"lt","label":"Lithuanian"},{"code":"ltg","label":"Latgalian"},{"code":"luo","label":"Luo"},{"code":"lus","label":"Mizo"},{"code":"lv","label":"Latvian"},{"code":"mai","label":"Maithili"},{"code":"mak","label":"Makassar"},{"code":"mg","label":"Malagasy"},{"code":"mi","label":"Maori"},{"code":"min","label":"Minang"},{"code":"mk","label":"Macedonian"},{"code":"ml","label":"Malayalam"},{"code":"mn","label":"Mongolian"},{"code":"mni-Mtei","label":"Meiteilon (Manipuri)"},{"code":"mr","label":"Marathi"},{"code":"ms","label":"Malay"},{"code":"ms-Arab","label":"Malay (Jawi)"},{"code":"mt","label":"Maltese"},{"code":"my","label":"Myanmar (Burmese)"},{"code":"ne","label":"Nepali"},{"code":"new","label":"Nepalbhasa (Newari)"},{"code":"nl","label":"Dutch"},{"code":"no","label":"Norwegian"},{"code":"nr","label":"Ndebele (South)"},{"code":"nso","label":"Northern Sotho (Sepedi)"},{"code":"nus","label":"Nuer"},{"code":"ny","label":"Chichewa (Nyanja)"},{"code":"oc","label":"Occitan"},{"code":"om","label":"Oromo"},{"code":"or","label":"Odia (Oriya)"},{"code":"pa","label":"Punjabi"},{"code":"pa-Arab","label":"Punjabi (Shahmukhi)"},{"code":"pag","label":"Pangasinan"},{"code":"pam","label":"Kapampangan"},{"code":"pap","label":"Papiamento"},{"code":"pl","label":"Polish"},{"code":"ps","label":"Pashto"},{"code":"pt","label":"Portuguese"},{"code":"pt-BR","label":"Portuguese (Brazil)"},{"code":"pt-PT","label":"Portuguese (Portugal)"},{"code":"qu","label":"Quechua"},{"code":"rn","label":"Rundi"},{"code":"ro","label":"Romanian"},{"code":"rom","label":"Romani"},{"code":"ru","label":"Russian"},{"code":"rw","label":"Kinyarwanda"},{"code":"sa","label":"Sanskrit"},{"code":"scn","label":"Sicilian"},{"code":"sd","label":"Sindhi"},{"code":"sg","label":"Sango"},{"code":"shn","label":"Shan"},{"code":"si","label":"Sinhala (Sinhalese)"},{"code":"sk","label":"Slovak"},{"code":"sl","label":"Slovenian"},{"code":"sm","label":"Samoan"},{"code":"sn","label":"Shona"},{"code":"so","label":"Somali"},{"code":"sq","label":"Albanian"},{"code":"sr","label":"Serbian"},{"code":"ss","label":"Swati"},{"code":"st","label":"Sesotho"},{"code":"su","label":"Sundanese"},{"code":"sv","label":"Swedish"},{"code":"sw","label":"Swahili"},{"code":"szl","label":"Silesian"},{"code":"ta","label":"Tamil"},{"code":"te","label":"Telugu"},{"code":"tet","label":"Tetum"},{"code":"tg","label":"Tajik"},{"code":"th","label":"Thai"},{"code":"ti","label":"Tigrinya"},{"code":"tk","label":"Turkmen"},{"code":"tl","label":"Filipino (Tagalog)"},{"code":"tn","label":"Tswana"},{"code":"tr","label":"Turkish"},{"code":"ts","label":"Tsonga"},{"code":"tt","label":"Tatar"},{"code":"ug","label":"Uyghur"},{"code":"uk","label":"Ukrainian"},{"code":"ur","label":"Urdu"},{"code":"uz","label":"Uzbek"},{"code":"vi","label":"Vietnamese"},{"code":"xh","label":"Xhosa"},{"code":"yi","label":"Yiddish"},{"code":"yo","label":"Yoruba"},{"code":"yua","label":"Yucatec Maya"},{"code":"yue","label":"Cantonese"},{"code":"zh-CN","label":"Chinese (Simplified)"},{"code":"zh-TW","label":"Chinese (Traditional)"},{"code":"zu","label":"Zulu"}],aliases={zh:"zh-cn","zh-hans":"zh-cn","zh-hant":"zh-tw","fa-af":"prs","pa-pk":"pa-arab",fil:"tl",iw:"he",in:"id"};
    const spokenPilot=win.LmnSpokenPilot;
    if(modern&&Array.isArray(win.LMNSentenceLanguages)){
      langs.splice(0,langs.length,...win.LMNSentenceLanguages.filter(x=>!meaning||x.code!=="en"));
      delete aliases["fa-af"];
    }else if(meaning){const en=langs.findIndex(x=>x.code==="en");if(en>=0)langs.splice(en,1);}
    if(spokenPilot?.use('ar-levant'))langs.push({code:'ar-levant',label:'Levantine Arabic (spoken)'});
    if(spokenPilot?.use('rhg'))langs.push({code:'rhg',label:'Rohingya (Beta)'});
    const code=v=>{v=String(v||"").trim().toLowerCase().replaceAll("_","-");const a=aliases[v]||v;return langs.find(x=>x.code.toLowerCase()===a)?.code||langs.find(x=>x.code.toLowerCase()===a.split("-")[0])?.code||"";};
    const query=w=>{try{return new URLSearchParams(w.location.search).get("lmnLang")}catch{return ""}};
    const stored=w=>{try{return w.localStorage.getItem("lmnLang")}catch{return ""}};
    const session=w=>{try{return w.sessionStorage.getItem("lmn.study-language.v1.code")}catch{return ""}};
    const inherited=()=>code(pickedInstructionLanguage)||code(query(win))||code(query(win.parent))||
      code(session(win))||code(session(win.parent))||code(stored(win))||code(stored(win.parent))||"";
    select.append(el("option","","Choose a language"));select.options[0].value="";
    for(const l of langs){const o=el("option","",l.label);o.value=l.code;select.append(o);}
    cell.append(b);(options.panelHost||cell).append(panel);host.append(cell);
    const known=["Tap a word to hear it. Drag the words to build your sentence. You can listen to what you've built at any time.","Your turn! Tap the GREEN box, listen, and you say it!"],saved={"fr":["Touche un mot pour l\u2019entendre. Fais glisser les mots pour construire ta phrase. Tu peux \u00e9couter ta phrase \u00e0 tout moment.","\u00c0 toi ! Touche la case VERTE, \u00e9coute, puis dis la phrase !"],"es":["Toca una palabra para escucharla. Arrastra las palabras para formar tu oraci\u00f3n. Puedes escuchar lo que has formado en cualquier momento.","\u00a1Tu turno! Toca el recuadro VERDE, escucha y di la frase."],"ar":["\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0643\u0644\u0645\u0629 \u0644\u062a\u0633\u0645\u0639\u0647\u0627. \u0627\u0633\u062d\u0628 \u0627\u0644\u0643\u0644\u0645\u0627\u062a \u0644\u062a\u0643\u0648\u0651\u0646 \u062c\u0645\u0644\u062a\u0643. \u064a\u0645\u0643\u0646\u0643 \u0633\u0645\u0627\u0639 \u0645\u0627 \u0643\u0648\u0651\u0646\u062a\u0647 \u0641\u064a \u0623\u064a \u0648\u0642\u062a.","\u062d\u0627\u0646 \u062f\u0648\u0631\u0643! \u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u0645\u0631\u0628\u0639 \u0627\u0644\u0623\u062e\u0636\u0631\u060c \u0648\u0627\u0633\u062a\u0645\u0639\u060c \u062b\u0645 \u0642\u0644 \u0627\u0644\u062c\u0645\u0644\u0629!"],"uk":["\u0422\u043e\u0440\u043a\u043d\u0438\u0441\u044f \u0441\u043b\u043e\u0432\u0430, \u0449\u043e\u0431 \u043f\u043e\u0447\u0443\u0442\u0438 \u0439\u043e\u0433\u043e. \u041f\u0435\u0440\u0435\u0442\u044f\u0433\u0443\u0439 \u0441\u043b\u043e\u0432\u0430, \u0449\u043e\u0431 \u0441\u043a\u043b\u0430\u0441\u0442\u0438 \u0440\u0435\u0447\u0435\u043d\u043d\u044f. \u041c\u043e\u0436\u0435\u0448 \u043f\u043e\u0441\u043b\u0443\u0445\u0430\u0442\u0438 \u0441\u0432\u043e\u0454 \u0440\u0435\u0447\u0435\u043d\u043d\u044f \u0431\u0443\u0434\u044c-\u043a\u043e\u043b\u0438.","\u0422\u0432\u043e\u044f \u0447\u0435\u0440\u0433\u0430! \u0422\u043e\u0440\u043a\u043d\u0438\u0441\u044f \u0417\u0415\u041b\u0415\u041d\u041e\u0413\u041e \u043f\u043e\u043b\u044f, \u043f\u043e\u0441\u043b\u0443\u0445\u0430\u0439 \u0456 \u0441\u043a\u0430\u0436\u0438 \u0440\u0435\u0447\u0435\u043d\u043d\u044f!"],"zh-cn":["\u70b9\u4e00\u4e0b\u5355\u8bcd\uff0c\u542c\u5b83\u7684\u8bfb\u97f3\u3002\u62d6\u52a8\u5355\u8bcd\u6765\u7ec4\u6210\u53e5\u5b50\u3002\u4f60\u968f\u65f6\u90fd\u53ef\u4ee5\u542c\u81ea\u5df1\u7ec4\u6210\u7684\u53e5\u5b50\u3002","\u8f6e\u5230\u4f60\u4e86\uff01\u70b9\u51fb\u7eff\u8272\u65b9\u6846\uff0c\u542c\u4e00\u542c\uff0c\u7136\u540e\u8bf4\u51fa\u8fd9\u53e5\u8bdd\uff01"],"ko":["\ub2e8\uc5b4\ub97c \ub20c\ub7ec \uc18c\ub9ac\ub97c \ub4e4\uc5b4\uc694. \ub2e8\uc5b4\ub97c \ub04c\uc5b4\uc11c \ubb38\uc7a5\uc744 \ub9cc\ub4e4\uc5b4\uc694. \ub9cc\ub4e0 \ubb38\uc7a5\uc740 \uc5b8\uc81c\ub4e0 \ub2e4\uc2dc \ub4e4\uc744 \uc218 \uc788\uc5b4\uc694.","\ub124 \ucc28\ub840\uc608\uc694! \ucd08\ub85d\uc0c9 \uce78\uc744 \ub20c\ub7ec \ub4e3\uace0, \ub530\ub77c \ub9d0\ud574\uc694!"]};

    let active=null, speechTicket=0;
    const audioHint=el("p","sp-translate-status");audioHint.setAttribute("role","status");
    const written=el("details","sp-translate-written");
    written.append(el("summary","","Read translation"),out);written.hidden=true;
    const close=button("\u00d7",closePanel,"close-translation","quiet sp-translate-close");
    close.setAttribute("aria-label","Close translation");
    const bar=el("div","sp-translate-bar");panel.append(bar,audioHint,written);
    const hear=button("",()=>hearTranslation(),"hear-translated-line","quiet sp-translate-hear");
    hear.setAttribute("aria-label","Play translation");
    hear.innerHTML='<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l12-7z"/></svg>';
    hear.style.cssText="flex:none;width:40px;min-width:40px;height:40px;min-height:40px;padding:0;vertical-align:middle";
    hear.hidden=true;
    select.style.minWidth="0";
    const activeLanguage=el("span","sb-cork-current-language");
    const changeLanguage=button("Change language",()=>{
      select.hidden=false;activeLanguage.hidden=true;changeLanguage.hidden=true;select.focus();
    },"change-translation-language","quiet sb-cork-change-language");
    bar.append(select);
    if(modern)bar.append(activeLanguage,changeLanguage);
    bar.append(hear,close);
    function languageDisplay(){
      if(!modern)return;
      const known=Boolean(select.value);
      select.hidden=known;activeLanguage.hidden=!known;changeLanguage.hidden=!known;
      activeLanguage.textContent=known?select.selectedOptions[0]?.textContent||select.value:"";
    }
    let readyTranslation="", replayClip=null, gestureAudio=null;
    function prepareGestureAudio(){
      if(!modern&&select.value!=="so")return null;
      // Resume Web Audio while the tap is still a trusted gesture. Keep the media element
      // for formats and environments where browser audio decoding is unavailable.
      try{
        const Ctx=win.AudioContext||win.webkitAudioContext;
        if(Ctx&&!translationContext)translationContext=new Ctx();
        if(translationContext?.state==="suspended")void translationContext.resume().catch(()=>{});
      }catch{}
      if(gestureAudio)return gestureAudio;
      // Give the same audio element a silent, gesture-initiated play before async translation.
      try{
        const a=new win.Audio("data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YaAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA");a.preload="auto";
        gestureAudio=a;Promise.resolve(a.play()).catch(()=>{});
      }catch{}
      return gestureAudio;
    }
    const valid=(ticket)=>!disposed&&ticket===speechTicket&&panel.isConnected&&!panel.hidden;
    function showText(value,lang,ticket,notice=""){
      if(!valid(ticket))return;
      const box=doc.createElement("textarea");
      const plain=value.replace(/&(?:#\d{1,8}|#x[0-9a-f]{1,8}|[a-z][a-z0-9]{1,31});/gi,m=>{box.innerHTML=m;return box.value;}).trim();
      if(meaning&&plain.toLocaleLowerCase("en")===text.toLocaleLowerCase("en")){
        readyTranslation="";written.hidden=true;hear.disabled=true;audioHint.textContent="Translation unavailable for this sentence.";return;
      }
      readyTranslation=plain;
      out.lang=spokenPilot?.locale(lang)||lang;out.textContent=plain;
      written.hidden=!plain;written.open=Boolean(plain);
      audioHint.textContent=notice;
      hear.disabled=!plain;
    }
    async function startTranslatedClip(clip,ticket,element,automatic){
      if(!valid(ticket))return;
      audioHint.textContent=clip.notice;
      const context=translationContext;
      if(automatic&&context?.state==="running"&&(clip.saved||/^data:audio\/[a-z0-9.+-]+;base64,/i.test(clip.path))){
        silence();const generation=cueGeneration;
        try{
          let bytes;
          if(clip.saved){
            const response=await win.fetch(clip.path,{credentials:"same-origin"});
            if(!response.ok)throw Error("Saved audio unavailable");
            bytes=await response.arrayBuffer();
          }else{
            const content=win.atob(clip.path.slice(clip.path.indexOf(",")+1));
            bytes=Uint8Array.from(content,char=>char.charCodeAt(0)).buffer;
          }
          if(!valid(ticket)||cueGeneration!==generation)return;
          const buffer=await context.decodeAudioData(bytes);
          if(!valid(ticket)||cueGeneration!==generation)return;
          const node=context.createBufferSource();node.buffer=buffer;node.connect(context.destination);
          node.onended=()=>{if(translationSource===node)translationSource=null;node.disconnect();};
          node.start();translationSource=node;return;
        }catch{if(!valid(ticket)||cueGeneration!==generation)return;}
      }
      play(clip.path,"",(ok,canceled)=>{
        if(!valid(ticket))return;
        if(ok===false&&!canceled)audioHint.textContent=automatic?"Tap play to hear the translation.":"Audio could not play. Tap the triangle to try again.";
      },.9,45000,{element});
    }
    async function hearTranslation(primed=null,automatic=false){
      const lang=select.value,value=readyTranslation,ticket=speechTicket;
      if(!value||!valid(ticket)||(meaning&&lang==="en"))return;
      active?.abort();silence();
      const element=primed||prepareGestureAudio();
      if(replayClip?.lang===lang){startTranslatedClip(replayClip,ticket,element,automatic);return;}
      const generation=cueGeneration,ctl=new AbortController();active=ctl;
      hear.disabled=true;audioHint.textContent="Loading audio…";
      let path="",notice="";
      try{
        if(lang==="en"){
          path=options.recorded||(mode==="directions"?openingDirectionAudio():"");
        }else if(spokenPilot?.use(lang)){
          const result=await spokenPilot.resolve(text,lang,{allowTextFallback:false});
          if(lang!=="so"||String(result.text||"").replaceAll("’","'").replace(/\s+/g," ").trim()===value.replaceAll("’","'").replace(/\s+/g," ").trim())path=result.path;
          notice=result.notice;
        }else{
          path=await spokenPilot?.standardAudio(value,lang,{signal:ctl.signal})||"";
        }
      }catch{}finally{
        if(active===ctl){active=null;if(valid(ticket))hear.disabled=false;}
      }
      if(!valid(ticket)||ctl.signal.aborted)return;
      if(generation!==cueGeneration){audioHint.textContent="";return;}
      if(!path){
        audioHint.textContent=notice||"Audio unavailable for this language. Read the translation above.";
        return;
      }
      replayClip={lang,path,notice};hear.hidden=false;
      void startTranslatedClip(replayClip,ticket,element,automatic);
    }
    async function show(autoplay=false){
      active?.abort();active=null;silence();
      const ticket=++speechTicket,lang=select.value;
      readyTranslation="";replayClip=null;hear.hidden=modern||!lang;hear.disabled=true;languageDisplay();
      out.textContent="";written.hidden=true;written.open=false;audioHint.textContent="";
      if(!lang||(meaning&&lang==="en")){audioHint.textContent="Choose a language to translate.";return;}

      const primed=autoplay?prepareGestureAudio():null,generation=cueGeneration;
      const publish=(value,notice="")=>{
        if(!valid(ticket))return;
        showText(value,lang,ticket,notice);
        if(autoplay&&readyTranslation&&generation===cueGeneration)void hearTranslation(primed,true);
      };
      if(lang==="so"){
        audioHint.textContent="Loading Somali translation…";
        const clip=await savedSomali(text);
        if(!valid(ticket))return;
        if(clip){
          showText(clip.text,lang,ticket);
          replayClip=clip;hear.hidden=false;
          if(autoplay&&generation===cueGeneration)void startTranslatedClip(clip,ticket,primed,true);
          return;
        }
        if(generation!==cueGeneration)autoplay=false;
      }
      // Keep the provider's recorded voice and transcript together. A different
      // machine translation of the same line must not suppress that recording.
      if(spokenPilot?.use(lang)){
        audioHint.textContent="Translating…";
        try{
          let result=lang==="ti"?await spokenPilot.tigrinyaCard?.(text):null;
          if(!valid(ticket))return;
          if(!result?.path)result=await spokenPilot.resolve(text,lang,{audio:true,allowTextFallback:true});
          if(!valid(ticket))return;
          if(result?.text){
            showText(result.text,lang,ticket,result.notice||"");
            if(result.path&&readyTranslation){
              replayClip={lang,path:result.path,notice:result.notice||""};hear.hidden=false;
              if(autoplay&&generation===cueGeneration)void startTranslatedClip(replayClip,ticket,primed,true);
            }
            return;
          }
          if(lang==="ar-levant"||lang==="rhg"){
            audioHint.textContent=result?.notice||"Translation unavailable. Try again.";return;
          }
        }catch{if(!valid(ticket))return;}
      }
      const index=known.indexOf(text),fixed=mode==="directions"&&text===buildDirections&&directionTranslations[lang]|| (index<0?"":saved[lang]?.[index]),key=lang+"\n"+text;
      if(lang==="en"||fixed||translationCache.has(key)){publish(fixed||translationCache.get(key)||text);return;}
      audioHint.textContent="Translating…";
      const ctl=new AbortController();active=ctl;const timeout=win.setTimeout(()=>ctl.abort(),8000);
      try{
        const response=await win.fetch("https://us-central1-eco-groove-475802-i4.cloudfunctions.net/lmn-translate",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"omit",referrerPolicy:"no-referrer",body:JSON.stringify({action:"translate",text,lang}),signal:ctl.signal});
        if(!response.ok)throw Error("Translation unavailable");
        const data=await response.json();const value=typeof data.translation==="string"?data.translation.trim():"";
        if(!value)throw Error("Translation unavailable");
        if(active===ctl&&valid(ticket)){translationCache.set(key,value);publish(value);}
      }catch{if(active===ctl&&valid(ticket))audioHint.textContent="Translation unavailable. Try again when you are online.";}
      finally{win.clearTimeout(timeout);if(active===ctl)active=null;}
    }
    function toggle(){
      if(modern&&!panel.hidden){closePanel();return;}
      if(panel.hidden){
        if(modern){closeCorkTranslation?.(false,true);closeCorkTranslation=closePanel;}
        panel.hidden=false;b.setAttribute("aria-expanded","true");select.value=inherited();
      }
      void show(modern||select.value==="so");if(!select.value)select.focus();
    }
    function closePanel(restore=true,stop=true){
      active?.abort();active=null;speechTicket++;if(stop)silence();panel.hidden=true;b.setAttribute("aria-expanded","false");
      if(closeCorkTranslation===closePanel)closeCorkTranslation=null;if(restore)b.focus();
    }
    panel.addEventListener("keydown",e=>{if(e.key==="Escape")closePanel();});
    select.addEventListener("change",()=>{pickedInstructionLanguage=select.value;if(select.value)try{win.localStorage.setItem("lmnLang",select.value);win.sessionStorage.setItem("lmn.study-language.v1.code",select.value);}catch{}void show(modern||select.value==="so");});

  }
  function guide(){
    const x=project?.instructions||{},a=instructionClip("audio"),v=source(x.video,"video");
    if(!x.text&&!v)return null;
    const d=el("details","sp-instructions");d.open=openedInstructions;d.addEventListener("toggle",()=>{openedInstructions=d.open;});
    d.append(el("summary","","Instructions"));
    if(x.text){const line=el("div","sp-instruction-pair");line.append(el("p","",String(x.text)));if(!a&&onFirstSentence())instructionTranslate(x.text,line);d.append(line);}
    if(a){const m=el("audio");m.src=a;m.controls=true;m.preload="none";m.setAttribute("aria-label","Audio instructions");const row=el("div","sp-instruction-pair");row.append(m);instructionTranslate(x.buildTranscript||x.text,row);d.append(row);}
    if(v){const m=el("video");m.src=v;m.controls=true;m.preload="none";m.playsInline=true;m.setAttribute("aria-label","Video instructions");d.append(m);}
    return d;
  }
  const openingDirectionAudio=()=>source(project?.instructions?.corkBuildAudio,"audio")||(cork?(lessonTwo?"":"/practice/sentence-builder/assets/voices/en/noura/build-words.mp3"):source(project?.instructions?.audio,"audio"));
  let openingDirectionsPending=true,firstDemoPending=false;
  if(lessonOneWhiteboard&&help){try{firstDemoPending=win.sessionStorage.getItem("lmn.sb.u1l1.demo")!=="1"}catch{firstDemoPending=true}}
  function openNext(fromSuccess=false){
    clearTimeout(slideTimer);slideTimer=null;clearTimeout(celebrationTimer);celebrating=false;recordNote="";matchResult=null;silence();
    if(!queue.length){
      const finale=lessonTwoWhiteboard&&fromSuccess&&items.length>0&&completed.size===items.length&&!doc.hidden;
      phase="done";item=null;unwrapMic();status("");render(false,finale);focus("section-title");
      if(finale)play(lessonTwoFinaleChime(),"",()=>{},1,2200);
      return;
    }
    item=by.get(queue.shift());phase="build";attempts=0;hint=-1;built=[];cells=Array(item.pieces.length).fill(null);selected=null;resultText="";showModelText=false;
    bank=shuffled(item.pieces.map(p=>p.key));
    if(bank.length>1&&bank.every((k,i)=>getPiece(k).text===item.pieces[i].text))bank.push(bank.shift());
    status("");render();focus("section-title");
    if(!openingDirectionsPending){cueVisibleBank();return;}
    openingDirectionsPending=false;
    // The first Unit 1 Lesson 1 silent demo already speaks the same directions.
    // Do not start a second recording or a word-bank cue under that demo.
    if(firstDemoPending&&item.key===items[0]?.key&&!completed.size)return;
    const launchItem=item,directions=openingDirectionAudio();
    if(doc.hidden)return;
    if(!directions){cueVisibleBank();return;}
    // The lesson launch cue takes priority over the automatic word bank.
    // A button action or navigation cancels this cue through silence(), so
    // the word bank cannot start afterward if the learner has moved on.
    play(directions,"",ok=>{
      if(disposed||doc.hidden||phase!=="build"||item!==launchItem||recording)return;
      if(ok)cueVisibleBank();
      else status("Tap the speaker to hear the directions.");
    });
  }
  function reset(){
    clearTimeout(slideTimer);slideTimer=null;clearTimeout(celebrationTimer);celebrating=false;silence();clearRecorder();
    heardSpeakingDirections=false;
    completed=new Set(items.filter(i=>recordingRequired&&recorded.has(checkpointKey(i))).map(i=>i.key));
    queue=items.filter(i=>!completed.has(i.key)).map(i=>i.key);item=null;phase="build";clearDrag();
    if(queue.length)openNext();else if(recordingRequired&&items.length){signalPractice();openNext();}else render();
  }
  const firstEmpty=()=>cells.indexOf(null);
  function paintSelection(){
    for(const word of wrap.querySelectorAll('[data-sp="word"]')){
      word.setAttribute("aria-pressed",String(selected===Number(word.dataset.key)));
    }
    for(const slot of wrap.querySelectorAll(".sb-cork-slot"))slot.classList.toggle("sp-slot-target",selected!==null);
    const back=seek("return-word");if(back)back.hidden=selected===null||!cells.includes(selected);
  }
  function selectWord(id){
    selected=id;paintSelection();speaker(getPiece(id));
  }
  function commitPlacement(keepSound=false){
    built=cells.filter(id=>id!==null);selected=null;
    if(!keepSound)silence();hint=-1;status("");render();
  }
  function put(id,at=firstEmpty(),relative=false,keepSound=false){
    if(phase!=="build"||!getPiece(id)||!Number.isInteger(at)||at<0)return false;
    const old=cells.indexOf(id);
    if(!relative){
      if(at>=cells.length||old===at)return false;
      const displaced=cells[at];
      if(old>=0)cells[old]=displaced;
      cells[at]=id;
    }else{
      const next=cells.slice();
      let remove=old;
      if(remove<0){
        remove=next.findIndex((key,i)=>i>=at&&key===null);
        if(remove<0)remove=next.lastIndexOf(null);
      }
      if(remove<0)return false;
      next.splice(remove,1);if(remove<at)at--;
      next.splice(Math.min(next.length,at),0,id);cells=next;
    }
    commitPlacement(keepSound);return true;
  }
  function discard(id){
    const at=cells.indexOf(id);if(at<0)return;
    cells[at]=null;commitPlacement();
  }
  function fillWordLabel(node,text){
    const letters=/(\p{L}\p{M}*)([\p{L}\p{M}\p{N}’']*)/gu;
    let end=0;for(const m of text.matchAll(letters)){
      node.append(text.slice(end,m.index),el("strong","sp-word-first",m[1]),m[2]);end=m.index+m[0].length;
    }
    node.append(text.slice(end));
  }
  function focusPiece(hook,id){
    wrap.querySelector('[data-sp="'+hook+'"][data-key="'+id+'"]')?.focus({preventScroll:true});
  }

  function clearDrag(){
    const d=tileDrag;tileDrag=null;
    if(d){d.node.classList.remove("sp-dragging");d.ghost?.remove();d.listeners.abort();}
    for(const x of wrap.querySelectorAll(".sp-drop-over"))x.classList.remove("sp-drop-over");
  }
  function dragTarget(e){
    const hit=doc.elementFromPoint?.(e.clientX,e.clientY)?.closest?.("[data-sp-drop]");
    return hit&&wrap.contains(hit)?hit:null;
  }
  function moveTile(node,id,inSentence){
    const p=getPiece(id);
    node.dataset.key=String(id);node.setAttribute("aria-label",p.text);
    node.setAttribute("aria-pressed",String(selected===id));
    node.setAttribute("aria-description",inSentence?"Select and hear this word, or move the selected word here. Use arrow keys to reorder or Delete to return it to the bank.":"Select and hear this word, then choose a sentence slot. You can also drag it or press Shift and Enter to put it in the first empty slot.");
    let suppressClick=false;
    node.addEventListener("click",e=>{
      if(suppressClick&&e.detail>0){suppressClick=false;return;}
      if(inSentence&&selected!==null&&selected!==id){
        const key=selected;if(put(key,cells.indexOf(id),false,true))focusPiece("word",key);
      }else selectWord(id);
    });
    node.addEventListener("keydown",e=>{
      const old=cells.indexOf(id);
      if(e.key==="Escape"){selected=null;paintSelection();return;}
      if(e.shiftKey&&(e.key==="Enter"||e.key===" ")){
        e.preventDefault();if(old<0)put(id);else discard(id);focusPiece("word",id);
      }else if(old>=0&&["ArrowLeft","ArrowRight","Delete","Backspace"].includes(e.key)){
        e.preventDefault();
        if(e.key==="Delete"||e.key==="Backspace")discard(id);
        else {const at=old+(e.key==="ArrowLeft"?-1:1);if(at>=0&&at<cells.length)put(id,at);}
        focusPiece("word",id);
      }
    });
    node.addEventListener("pointerdown",e=>{
      if(!e.isPrimary||e.button!==0)return;
      if(bankRead||bankObserver||bankTimer)silence();
      clearDrag();suppressClick=false;
      tileDrag={node,pointer:e.pointerId,x:e.clientX,y:e.clientY,started:false,ghost:null,listeners:new win.AbortController()};
      const options={capture:true,signal:tileDrag.listeners.signal};
      doc.addEventListener("pointermove",move,options);
      doc.addEventListener("pointerup",ev=>end(ev,false),options);
      doc.addEventListener("pointercancel",ev=>end(ev,true),options);
    });
    const move=e=>{
      const d=tileDrag;if(d?.node!==node||d.pointer!==e.pointerId)return;
      if(!d.started&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)return;
      if(!d.started){
        d.started=true;suppressClick=true;node.classList.add("sp-dragging");
        d.ghost=el("div","sp-drag-ghost",p.text);d.ghost.setAttribute("aria-hidden","true");wrap.append(d.ghost);
      }
      d.ghost.style.left=e.clientX+"px";d.ghost.style.top=e.clientY+"px";
      const hit=dragTarget(e);
      for(const x of wrap.querySelectorAll(".sp-drop-over"))if(x!==hit)x.classList.remove("sp-drop-over");
      hit?.classList.add("sp-drop-over");
    };
    const end=(e,cancelled)=>{
      const d=tileDrag;if(d?.node!==node||d.pointer!==e.pointerId)return;
      const target=d.started&&!cancelled?dragTarget(e):null;clearDrag();
      if(!target)return;
      const at=target.dataset.spDrop;
      if(at==="bank"){discard(id);return;}
      let pos=Number(at);
      const occupied=target.classList.contains("sp-placed");
      if(occupied){
        const r=target.getBoundingClientRect();
        if(e.clientX>r.left+r.width/2)pos++;
      }
      if(put(id,pos,occupied))focusPiece("word",id);
    };
    node.addEventListener("dragstart",e=>e.preventDefault());
  }
  function dropPlace(node,at){node.dataset.spDrop=String(at);}
  function visualGuide(){
    const g=el("div","sp-icon-guide");
    const ns="http://www.w3.org/2000/svg";
    const shape=(root,tag,attrs)=>{const x=doc.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);root.append(x);};
    const hand="M29 29l-5-9c-2-4 3-6 5-2l5 7 2-2c1-1 3-1 4 1l1 2c3-2 4 0 5 2 3-1 4 2 4 4l2 7c2 6-4 10-9 9-5 0-10-6-13-10l-5-4c-2-3 1-5 4-2l5 3";
    for(const mode of ["tap","drag"]){
      const svg=doc.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 120 49");
      svg.setAttribute("role","img");svg.setAttribute("aria-label",mode==="tap"?"Tap a tile to hear it":"Drag a tile into your sentence");
      svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","2.3");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");
      shape(svg,"rect",{x:3,y:4,width:45,height:23,rx:7,fill:"var(--sp-tile)"});
      if(mode==="tap")shape(svg,"path",{d:"M16 17a9 9 0 1 1 17 1 M20 14a5 5 0 0 1 9 1"});
      shape(svg,"path",{d:hand,fill:"var(--sp-background)"});
      shape(svg,"path",{d:"M56 17h18m-6-5 6 5-6 5"});
      if(mode==="tap"){
        shape(svg,"path",{d:"M83 14h6l7-6v20l-7-6h-6z",fill:"currentColor"});
        shape(svg,"path",{d:"M101 12c4 3 4 9 0 12m5-16c7 5 7 15 0 20"});
      }else shape(svg,"rect",{x:80,y:6,width:37,height:22,rx:6});
      g.append(svg);
    }
    const spoken=instructionClip("audio");
    if(spoken&&!project?.instructions?.text&&!project?.instructions?.video){
      const hear=howToButton(spoken,"build-instructions","Hear build instructions");
      hear.setAttribute("aria-label","Hear build instructions");hear.title="Hear the instructions";const row=el("div","sp-instruction-pair");row.append(hear);instructionTranslate(project?.instructions?.buildTranscript,row);g.append(row);
    }
    return g;
  }
  function check(){
    if(phase!=="build")return;
    if(built.length!==item.pieces.length){status("Add every piece before checking.","error");return;}
    const solution=item.pieces.map(p=>p.text).join("\u001f");
    const answer=built.map(k=>getPiece(k).text).join("\u001f");
    const alternates=Array.isArray(item.alternates)?item.alternates:[];
    const correct=answer===solution||alternates.includes(natural(built.map(getPiece)));
    if(correct){
      const key=item.key,begin=win.performance.now();
      if(!recordingRequired||recorded.has(checkpointKey(item))){completed.add(key);signalPractice();}phase="record";celebrating=true;
      if(canRecord)void prepareModel(item);
      resultText=feedbackPhrase(true,()=>{
        celebrationTimer=setTimeout(()=>{
          if(disposed||phase!=="record"||item.key!==key)return;
          celebrating=false;status("");render();focus(canRecord?"record":"model");
          const speakDirections=()=>{
            const directions=instructionClip("recordAudio");
            if(canRecord&&directions&&!heardSpeakingDirections){heardSpeakingDirections=true;play(directions);}
          };
          // Lesson 2 reads the checked sentence once, then gives the speaking cue.
          // Subsequent audio is learner-controlled; silence() cancels this chain.
          if(lessonTwoWhiteboard&&!doc.hidden&&modelSrc(item)){
            play(modelSrc(item),modelLine(item),ok=>{
              if(ok&&!disposed&&!doc.hidden&&phase==="record"&&item?.key===key&&!recording)speakDirections();
            });
          }else speakDirections();
        },Math.max(0,1380-(win.performance.now()-begin)));
      });
      status(resultText,"success");render(true);focus("section-title");return;
    }
    attempts++;
    if(attempts===1){
      hint=built.findIndex((id,i)=>getPiece(id).text!==item.pieces[i].text);
      resultText=feedbackPhrase(false);
      status(resultText+" Look at the highlighted piece first.","error");render();
      const n=wrap.querySelector(".sp-misplaced");n?.focus({preventScroll:true});
      return;
    }
    phase="reveal";queue.push(item.key);
    const revealed=item.key;
    resultText=feedbackPhrase(false,()=>{
      if((!cork||lessonTwoWhiteboard)&&!doc.hidden&&phase==="reveal"&&item?.key===revealed)hearModel();
    });
    status(resultText+" Here is the sentence. It will come back after the other cards.","error");render();focus("section-title");
  }
  function nextSuccess(){
    if(recording){status("Stop recording before moving on.");return;}
    if(phase!=="record"||slideTimer)return;
    if(recordingRequired&&!recorded.has(checkpointKey(item))){status("Record this sentence before continuing.");return;}
    silence();clearRecorder();phase="leaving";wrap.dataset.phase=phase;page.classList.add("sp-leaving");
    const control=seek("next");if(control)control.disabled=true;
    slideTimer=setTimeout(()=>{page.classList.remove("sp-leaving");openNext(true);},win.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches?0:280);
  }

  function burst(){
    burstOverlay=el("div","sp-burst");
    burstOverlay.setAttribute("aria-hidden","true");
    const ns="http://www.w3.org/2000/svg",svg=doc.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 800 390");svg.setAttribute("preserveAspectRatio","xMidYMid meet");
    const shape=(tag,attrs)=>{const x=doc.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);svg.append(x);};
    const pts=Array.from({length:36},(_,i)=>{
      const a=i*Math.PI/18-Math.PI/2,r=i%2===0?1:.75,f=i%4===0?1:.93;
      return (400+342*r*f*Math.cos(a)).toFixed(1)+","+(195+163*r*f*Math.sin(a)).toFixed(1);
    }).join(" ");
    shape("polygon",{points:pts,fill:"#192244",stroke:"#192244","stroke-width":"10",transform:"translate(8 11)"});
    shape("polygon",{points:pts,fill:"var(--sp-success)",stroke:"#131938","stroke-width":"8","stroke-linejoin":"round"});
    shape("polygon",{points:pts,fill:"#fff9e3",stroke:"#16233c","stroke-width":"4",transform:"translate(48 29) scale(.88 .85)"});
    for(let j=0;j<42;j++){
      const a=j*2.39996,r=1.02+(j%5)*.025,x=400+315*r*Math.cos(a),y=195+160*r*Math.sin(a),size=2+(j%4);
      if(j%3===0)shape("path",{d:"M "+(x-size*2)+" "+y+" h "+size*4+" M "+x+" "+(y-size*2)+" v "+size*4,stroke:["#ff4e77","#1ab1d0","#f9af26"][j%3],"stroke-width":"3","stroke-linecap":"round"});
      else shape("circle",{cx:x,cy:y,r:size,fill:["#ed4974","#277cbd","#efa924","#15223f"][j%4]});
    }
    burstOverlay.append(svg,el("strong","sp-burst-word",resultText));
    stage.append(burstOverlay);
  }
  let finaleChime="";
  function lessonTwoFinaleChime(){
    if(finaleChime)return finaleChime;
    // Soft original four-note mallet cadence, separate from the per-answer chime.
    const sr=16000,n=Math.round(sr*.95),v=new DataView(new ArrayBuffer(44+n*2));
    for(const [offset,label] of [[0,"RIFF"],[8,"WAVE"],[12,"fmt "],[36,"data"]])
      for(let j=0;j<4;j++)v.setUint8(offset+j,label.charCodeAt(j));
    v.setUint32(4,36+n*2,true);v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);v.setUint32(40,n*2,true);
    const notes=[[0,523.25],[.11,659.25],[.22,783.99],[.37,1046.50]];
    for(let i=0;i<n;i++){
      let sample=0;
      for(const [offset,f] of notes){
        const t=i/sr-offset;if(t<0||t>.49)continue;
        const env=Math.min(1,t/.007)*Math.exp(-12*t)*Math.min(1,(.49-t)/.04);
        sample+=env*(Math.sin(t*f*2*Math.PI)+.22*Math.sin(t*f*4*Math.PI)*Math.exp(-14*t));
      }
      v.setInt16(44+i*2,Math.round(1700*sample),true);
    }
    return finaleChime="data:audio/wav;base64,"+win.btoa(String.fromCharCode(...new Uint8Array(v.buffer)));
  }
  function lessonTwoFinale(title,animate){
    const card=el("div","sb-l2-finale"),art=el("div","sb-l2-fireworks");
    art.setAttribute("aria-hidden","true");
    for(let k=0;k<3;k++){
      const burst=el("span","sb-l2-firework");burst.style.setProperty("--wave",String(k));
      burst.style.setProperty("--x",[17,82,53][k]+"%");burst.style.setProperty("--y",[50,43,72][k]+"%");
      for(let j=0;j<10;j++){
        const bit=el("i",""),angle=(j/10+k/24)*Math.PI*2,r=36+(j%3)*8+k*3;
        bit.style.setProperty("--dx",(Math.cos(angle)*r).toFixed(1)+"px");
        bit.style.setProperty("--dy",(Math.sin(angle)*r).toFixed(1)+"px");
        bit.style.setProperty("--spark",["#eaa52f","#3ba79d","#db637e","#6a85dc"][(k+j)%4]);
        burst.append(bit);
      }
      art.append(burst);
    }
    if(animate)art.classList.add("sb-l2-fireworks-live");
    const trophy=el("span","sb-l2-finale-medal","★");trophy.setAttribute("aria-hidden","true");
    card.append(art,trophy,title,el("p","sp-summary","You put all "+items.length+" sentences together."));
    return card;
  }
  function render(flash=false,finish=false){
    if(bankRead||bankObserver||bankTimer)silence();
    if(cork)closeCorkTranslation?.(false,false);
    voiceNotice.hidden=true;voiceNotice.textContent="";
    if(help)help.disabled=Boolean(recording)||celebrating||phase==="leaving";
    burstOverlay?.remove();burstOverlay=null;page.classList.remove("sp-leaving");wrap.dataset.phase=phase;
    clearDrag();stepper.replaceChildren();page.replaceChildren();footer.replaceChildren();
    const count=el("span","sp-step",completed.size+" of "+items.length+" sentences complete");count.setAttribute("aria-current","step");stepper.append(count);
    const meter=el("span","sb-progress");meter.setAttribute("aria-hidden","true");for(let i=0;i<items.length;i++)meter.append(el("i",i<completed.size?"sb-lit":""));
    stepper.append(meter);
    if(cork){
      headerSpeaker.replaceChildren();headerGlobe.replaceChildren();headerTranslation.replaceChildren();
      directionBlock.hidden=phase!=="build"||!item;
      if(phase==="build"&&item){
        const approved=openingDirectionAudio();
        const directions=button("",()=>{
          if(approved)play(approved,directionText);
          else status("Read the directions below, or tap the banner globe for a translation.");
        },"build-instructions","quiet sb-cork-directions-speaker");
        directions.setAttribute("aria-label","Hear the directions");
        directions.title=approved?"Hear the directions":"Directions audio is not ready. Read or translate the directions.";
        directions.innerHTML=speakerSvg;
        headerSpeaker.append(directions);
        instructionTranslate(directionText,headerGlobe,{kind:"directions",panelHost:headerTranslation});
      }
    }
    const instructions=guide();
    if(instructions&&(phase==="build"||project?.instructions?.text||project?.instructions?.video))page.append(instructions);
    if(!items.length){page.append(titleFor("Add a sentence to get started"));return;}
    footer.append(button("Start over",reset,"reset","quiet"));if(cork&&help&&phase!=="build")footer.append(help);
    if(phase==="done"){
      const doneTitle=titleFor("Sentence practice complete");
      if(lessonTwoWhiteboard&&completed.size===items.length)page.append(lessonTwoFinale(doneTitle,finish));
      else page.append(doneTitle,el("p","sp-summary","You put all "+items.length+" sentences together."));
      return;
    }
    if(phase==="build"){
      const label=titleFor("Build the sentence");label.classList.add("sb-sr");page.append(label);
      const layout=el("div","sb-layout"),picture=el("div","sb-prompt-pane"),actions=el("div","sb-action-pane");
      if(cork){const frame=el("div","sb-cork-picture-frame");frame.append(illustration());picture.append(frame);}else picture.append(illustration());
      const controls=el("div","sb-prompt-tools");if(!lessonOneWhiteboard)controls.append(buildDemo());if(cork&&help)controls.append(help);
      const directions=instructionClip("audio");
      if(!cork&&directions&&!project?.instructions?.text&&!project?.instructions?.video){
        const row=el("div","sp-instruction-pair");row.append(howToButton(directions,"build-instructions","Hear build instructions"));instructionTranslate(project?.instructions?.buildTranscript,row);controls.append(row);
      }
      picture.append(controls);layout.append(picture,actions);page.append(layout);
      const assembly=el("div","sp-build");assembly.setAttribute("aria-label","Your sentence");dropPlace(assembly,firstEmpty());const assemblyWords=el("div","sp-build-words");assembly.append(assemblyWords);
      function wordTile(key,inSentence,at=-1){
        const p=getPiece(key),bad=inSentence&&at===hint;
        const chip=el("div",inSentence?"sp-placed"+(bad?" sp-misplaced":""):"sp-bank-tile");
        if(bad){chip.tabIndex=-1;chip.setAttribute("aria-label","Check this first: "+p.text);}
        if(inSentence)dropPlace(chip,at);
        const word=button("",null,"word","word");fillWordLabel(word,p.text);

        word.classList.remove("sp-button");moveTile(word,key,inSentence);chip.append(word);
        if(bad)chip.append(el("span","sp-first-hint","Check this first"));
        return chip;
      }
      cells.forEach((key,i)=>{
        if(key!==null){assemblyWords.append(wordTile(key,true,i));return;}
        const slot=button("",()=>{
          const choice=selected;if(choice!==null&&put(choice,i,false,true))focusPiece("word",choice);
        },"place-slot");
        slot.classList.remove("sp-button");slot.classList.add("sb-cork-slot");slot.classList.toggle("sp-slot-target",selected!==null);slot.setAttribute("aria-label","Place selected word in slot "+(i+1));
        slot.title="Slot "+(i+1);
        slot.addEventListener("keydown",e=>{if(e.key==="Escape"){selected=null;paintSelection();}});
        dropPlace(slot,i);assemblyWords.append(slot);
      });
      const shelf=el("div","sp-bank");dropPlace(shelf,"bank");
      for(const key of bank.filter(k=>!built.includes(k)))shelf.append(wordTile(key,false));
      if(!shelf.childElementCount)shelf.append(el("p","sp-help","All pieces are in your sentence."));
      const read=button("",hearBuilt,"read-built","read-built");read.disabled=!built.length;
      read.setAttribute("aria-label","Play the words in your sentence so far");
      read.title="Play the words in your sentence so far";
      const ns="http://www.w3.org/2000/svg",icon=doc.createElementNS(ns,"svg");
      icon.setAttribute("viewBox","0 0 24 24");icon.setAttribute("aria-hidden","true");icon.setAttribute("focusable","false"); const playMark=doc.createElementNS(ns,"path");playMark.setAttribute("d","M7 4v16l13-8Z");playMark.setAttribute("fill","currentColor");icon.append(playMark);read.append(icon);
      const heading=el("div","sp-sentence-heading");
      const backWord=button("Return word",()=>{const key=selected;if(key!==null){discard(key);focusPiece("word",key);}},"return-word","quiet");
      backWord.hidden=selected===null||!cells.includes(selected);
      heading.append(el("h4","sp-shelf-label","Your sentence"),el("span","sp-slot-guide","Tap a word, then a slot."),backWord);assembly.append(read);
      const bankHeading=el("div","sb-bank-heading");
      const tip=el("span","sb-bank-tip","Tap the speaker to hear the tiles.");
      tip.hidden=true;tip.setAttribute("role","status");
      const sound=visualButton(button("",()=>hearBank(shelf,sound,tip),"hear-bank","sb-bank-audio"),"listen","Play the scrambled word tiles");
      sound.title="Play or stop the scrambled word tiles";sound.setAttribute("aria-pressed","false");
      sound.disabled=!bank.some(k=>!built.includes(k));
      bankHeading.append(el("h4","sp-shelf-label","Word bank"),sound,tip);
      if(cork){
        const bankZone=el("div","sb-cork-bank-zone"),corner=el("div","sb-cork-bank-globe"),meaningPanel=el("div","sb-cork-meaning-panel");
        bankHeading.querySelector(".sp-shelf-label").textContent="Word cards";
        bankZone.append(bankHeading,shelf,corner,meaningPanel);
        instructionTranslate(modelText(),corner,{kind:"sentence",panelHost:meaningPanel});
        actions.append(bankZone,heading,assembly);
      }else actions.append(heading,assembly,bankHeading,shelf);
      const verify=visualButton(button("Check",check,"check","check"),"check","Check sentence");verify.disabled=built.length!==item.pieces.length;
      actions.append(verify);return;
    }
    if(phase==="reveal"){
      page.append(titleFor("Look at the full sentence"),illustration(),el("p","sp-answer",modelText()),modelPlayIcon("primary"));
      footer.append(button("Continue →",openNext,"retry-next","primary"));return;
    }
    if(phase==="record"||phase==="leaving"){

      page.append(titleFor("Say the sentence"),illustration(),el("p","sp-answer",natural(built.map(getPiece))),el("p","sp-result sp-good",resultText));
      const controls=el("div","sp-controls"),p=recording?.phase;
      const note=el("p","sp-speech-note"+(p==="countdown"?" sp-countdown":""),recordNote);
      note.setAttribute("role","status");note.setAttribute("aria-live","polite");
      page.append(note);
      if(!celebrating){
        const model=modelPlayIcon("quiet");model.disabled=Boolean(recording);controls.append(model);
        if(cork&&!recording){
          const translation=el("div","sb-u1l1-record-meaning");
          const meaningHost=el("div","sb-record-translation");page.append(meaningHost);
          instructionTranslate(modelText(),translation,{kind:"sentence",panelHost:meaningHost});
          controls.append(translation);
        }
        if(canRecord){
          const spoken=instructionClip("recordAudio");if(spoken&&!recording){const hear=howToButton(spoken,"speaking-instructions","Hear speaking instructions");hear.setAttribute("aria-label","Hear speaking instructions");hear.title="Hear speaking instructions";const row=el("div","sp-instruction-pair");row.append(hear);const line=project?.instructions?.recordTranscript||(lessonTwoWhiteboard?"Your turn.":"");
            if(cork&&line){
              const host=el("div","sb-record-translation");page.append(host);
              if(lessonTwoWhiteboard){row.classList.add("sb-record-instruction");row.prepend(el("span","",line));}
              instructionTranslate(line,row,{kind:"directions",panelHost:host,recorded:spoken});
            }else instructionTranslate(line,row,{recorded:spoken});
            if(row.classList.contains("sb-record-instruction"))page.insertBefore(row,page.lastElementChild);else controls.append(row);}
          if(p==="pending"||p==="model"||p==="countdown")controls.append(button("Cancel",cancelRecording,"cancel-record","quiet"));
          else if(p==="recording")controls.append(button("■ Stop",()=>stopRecording(recording),"stop-record","danger"));
          else if(!recording){
            controls.append(micButton());
            if(takes.has(item.key)){
              controls.append(button("▷ Play my take",()=>play(takes.get(item.key)),"play-take","quiet"));
              controls.append(button("Play both again",replayBoth,"replay-both","quiet"));
            }
          }
        }
        page.append(controls);
        if(matchResult)page.append(scoreCard());
        if(canRecord){
          page.append(stageMic());
          if(!recording)page.append(el("p","sp-help",recordingRequired?(recorded.has(checkpointKey(item))?"✓ Recording check saved.":"Record this sentence to continue. Voice stays on this device."):"Recording is optional. The clip stays on this device and clears when you continue."));
        }else page.append(el("p","sp-help",recordingRequired?"A microphone is needed to finish this sentence. Check with your teacher.":"Say the sentence out loud. No recording needed."));
        const next=button("Next →",nextSuccess,"next","primary");next.disabled=Boolean(recording)||phase==="leaving"||(recordingRequired&&!recorded.has(checkpointKey(item)));footer.append(next);
      }
      if(flash)burst();
    }
  }
  const pagehide=()=>{closeCorkTranslation?.(false,false);clearDrag();clearTimeout(slideTimer);slideTimer=null;clearTimeout(celebrationTimer);celebrating=false;silence();clearRecorder();};
  const pageshow=e=>{if(e.persisted&&!disposed){if(phase==="leaving")openNext();else render();}};
  const visibility=()=>{
    if(doc.hidden){
      closeCorkTranslation?.(false,false);
      // Preserve an intentional mic take. Stop passive directions and translations.
      if(!recording&&!celebrating)silence();else cancelScoreAdvance();
    }
  };
  doc.addEventListener("visibilitychange",visibility);
  win.addEventListener?.("pagehide",pagehide);win.addEventListener?.("pageshow",pageshow);
  reset();
  if(firstDemoPending&&item?.key===items[0]?.key){
    firstDemoPending=false;
    win.requestAnimationFrame(()=>{
      if(disposed||!help.isConnected||phase!=="build"||completed.size)return;
      try{win.sessionStorage.setItem("lmn.sb.u1l1.demo","1");}catch{}
      help.click();
    });
  }
  return()=>{disposed=true;doc.removeEventListener("visibilitychange",visibility);win.removeEventListener?.("pagehide",pagehide);win.removeEventListener?.("pageshow",pageshow);pagehide();if(translationContext){void translationContext.close().catch(()=>{});translationContext=null;}if(fontFace&&doc.fonts)doc.fonts.delete(fontFace);if(wrap.parentNode===root)wrap.remove();};
}
