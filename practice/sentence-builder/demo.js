/* Shared by the original and lesson-based Sentence Builders. */
window.sentenceBuilderVideoButton=function(doc,stopPracticeAudio,options=null){
  const el=(tag,cls,text)=>{const e=doc.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const replay=el("button","sp-button sb-video-button");
  replay.type="button";replay.setAttribute("aria-haspopup","dialog");
  replay.setAttribute("aria-label","Watch the Sentence Builder video");
  replay.title="Watch the Sentence Builder video";
  if(options?.label){
    replay.textContent=options.label;
    replay.classList.add("sb-u1l1-demo-trigger");
  }else replay.innerHTML='<span aria-hidden="true">?</span>';
  function open(){
    if(doc.querySelector(".sb-video-dialog"))return;
    const dialog=el("dialog","sb-video-dialog"),header=el("header","sb-video-header");
    const title=el("h2","","How to build a sentence");
    const close=el("button","sb-video-close");
    close.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M7 7l18 18M25 7 7 25" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/></svg>';
    if(options){
      close.textContent="Start building";
      close.classList.add("sb-u1l1-demo-start");
      dialog.classList.add("sb-u1l1-demo-dialog");
    }
    close.type="button";close.setAttribute("aria-label",options?"Start building":"Skip video");close.title=options?"Start building":"Skip video";
    const video=el("video","sb-demo-video");
    video.controls=true;video.playsInline=true;video.preload="metadata";
    video.setAttribute("aria-label","Sentence Builder demonstration: tap to hear, drag, check, record, and replay");
    video.poster=options?.poster||window.sentenceBuilderDemoMedia?.poster||"/practice/sentence-builder/assets/sentence-builder-demo-poster.jpg";
    video.src=options?.video||window.sentenceBuilderDemoMedia?.video||"/practice/sentence-builder/assets/sentence-builder-demo.mp4";
    const captions=el("track");captions.kind="captions";captions.label="English";captions.srclang="en";
    captions.src=window.sentenceBuilderDemoMedia?.captions||"/practice/sentence-builder/assets/sentence-builder-demo.vtt";
    if(!options?.muted)video.append(captions);
    if(options?.muted){video.muted=true;video.defaultMuted=true;}
    const sound=el("button","sb-video-sound","🔊 Play with sound");
    sound.type="button";sound.hidden=true;
    const failed=el("p","sb-video-error","The video couldn’t load. You can skip it and keep practising.");failed.hidden=true;
    title.id="sb-video-title";dialog.setAttribute("aria-labelledby",title.id);
    header.append(title,close);dialog.append(header,video,sound,failed);
    if(options){
      const directions=el("button","sb-u1l1-demo-directions","Hear the directions");
      directions.type="button";directions.onclick=()=>options.spoken?.();
      const tools=el("div","sb-demo-instruction-tools sb-corkboard");
      tools.append(directions);options.translate?.(tools);
      dialog.append(el("p","sb-u1l1-demo-transcript",options.transcript),tools);
    }
    doc.body.append(dialog);
    let disposed=false;
    const finish=()=>{
      if(disposed)return;disposed=true;if(options)stopPracticeAudio?.();video.pause();video.removeAttribute("src");video.load();dialog.remove();
      replay.focus({preventScroll:true});
    };
    close.onclick=()=>{if(dialog.open&&typeof dialog.close==="function")dialog.close();else finish();};
    dialog.addEventListener("close",finish,{once:true});
    dialog.addEventListener("click",ev=>{if(ev.target===dialog)close.click();});
    if(!options)video.addEventListener("ended",()=>close.click(),{once:true});
    video.addEventListener("error",()=>{if(!disposed){failed.hidden=false;sound.hidden=true;}});
    video.addEventListener("volumechange",()=>{if(!video.muted&&!video.paused)sound.hidden=true;});
    sound.onclick=()=>{
      video.muted=false;
      try{video.currentTime=0;}catch{}
      video.play().then(()=>{sound.hidden=true;}).catch(()=>{});
    };
    stopPracticeAudio?.();
    if(typeof dialog.showModal==="function")dialog.showModal();
    else {dialog.setAttribute("open","");dialog.addEventListener("keydown",ev=>{if(ev.key==="Escape")finish();});}
    close.focus({preventScroll:true});
    if(options?.spoken)options.spoken();
    if(options&&doc.defaultView.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    video.play().catch(err=>{
      if(disposed||!dialog.open||err?.name!=="NotAllowedError")return;
      video.muted=true;sound.hidden=false;
      video.play().catch(()=>{});
    });
  }
  replay.addEventListener("click",open);
  return replay;
};
