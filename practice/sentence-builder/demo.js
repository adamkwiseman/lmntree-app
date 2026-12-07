/* Shared by the original and lesson-based Sentence Builders. */
window.sentenceBuilderVideoButton=function(doc,stopPracticeAudio,autoStart=false){
  const el=(tag,cls,text)=>{const e=doc.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const replay=el("button","sp-button sp-quiet sb-video-button");
  replay.type="button";replay.setAttribute("aria-haspopup","dialog");
  replay.setAttribute("aria-label","Watch the Sentence Builder video");
  replay.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><rect x="2" y="4" width="20" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 8.2 16 12l-6 3.8z" fill="currentColor"/></svg><span>Watch demo</span>';
  function open(intro){
    if(doc.querySelector(".sb-video-dialog"))return;
    const dialog=el("dialog","sb-video-dialog"),header=el("header","sb-video-header");
    const title=el("h2","","How to build a sentence");
    const close=el("button","sb-video-close");
    close.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M7 7l18 18M25 7 7 25" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/></svg>';
    close.type="button";close.setAttribute("aria-label","Skip video");close.title="Skip video";
    const video=el("video","sb-demo-video");
    video.controls=true;video.playsInline=true;video.preload="metadata";
    video.setAttribute("aria-label","Sentence Builder demonstration: tap to hear, drag, check, record, and replay");
    video.poster=window.sentenceBuilderDemoMedia?.poster||"/practice/sentence-builder/assets/sentence-builder-demo-poster.jpg";
    video.src=window.sentenceBuilderDemoMedia?.video||"/practice/sentence-builder/assets/sentence-builder-demo.mp4";
    const captions=el("track");captions.kind="captions";captions.label="English";captions.srclang="en";
    captions.src=window.sentenceBuilderDemoMedia?.captions||"/practice/sentence-builder/assets/sentence-builder-demo.vtt";
    video.append(captions);
    const sound=el("button","sb-video-sound","🔊 Play with sound");
    sound.type="button";sound.hidden=true;
    const failed=el("p","sb-video-error","The video couldn’t load. You can skip it and keep practising.");failed.hidden=true;
    title.id="sb-video-title";dialog.setAttribute("aria-labelledby",title.id);
    header.append(title,close);dialog.append(header,video,sound,failed);
    doc.body.append(dialog);
    let disposed=false;
    const finish=()=>{
      if(disposed)return;disposed=true;video.pause();video.removeAttribute("src");video.load();dialog.remove();
      replay.focus({preventScroll:true});
    };
    close.onclick=()=>{if(dialog.open&&typeof dialog.close==="function")dialog.close();else finish();};
    dialog.addEventListener("close",finish,{once:true});
    dialog.addEventListener("click",ev=>{if(ev.target===dialog)close.click();});
    if(intro)video.addEventListener("ended",()=>close.click(),{once:true});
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
    video.play().catch(err=>{
      if(disposed||!dialog.open||!intro||err?.name!=="NotAllowedError")return;
      video.muted=true;sound.hidden=false;
      video.play().catch(()=>{});
    });
  }
  replay.addEventListener("click",()=>open(false));
  if(autoStart)window.requestAnimationFrame(()=>{if(replay.isConnected)open(true);});
  return replay;
};
