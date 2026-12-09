(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const bridge=window.LMNRohingyaTeacherBridge;
  const form=$('form'), input=$('english'), player=$('voice'), status=$('status'), result=$('result'), go=$('go');
  let rev=0, controller, src;
  function reset(){
    rev++;controller?.abort();controller=null;player.pause();player.removeAttribute('src');player.load();player.hidden=true;
    if(src)URL.revokeObjectURL(src);src=null;result.textContent='';status.textContent='';go.disabled=false;
  }
  function clearSession(){reset();input.value='';form.hidden=true;$('gate').hidden=false;$('gateText').textContent='Teacher access is required.';}
  if(!bridge||typeof bridge.canTranslate!=='function'||typeof bridge.translate!=='function')return;
  const reveal=()=>Promise.resolve().then(()=>bridge.canTranslate()).then(allowed=>{
    if(allowed!==true)return;
    form.hidden=false;$('gate').hidden=true;
  }).catch(()=>{});
  window.addEventListener('lmn:teacher-ready',reveal);reveal();
  window.addEventListener('pagehide',clearSession);
  window.addEventListener('lmn:teacher-signout',clearSession);
  input.addEventListener('input',reset);
  $('translateForm').onsubmit=async e=>{
    e.preventDefault();if(form.hidden)return;
    const text=input.value.trim();if(!text||text.length>280)return;
    reset();const ticket=rev;controller=new AbortController();go.disabled=true;status.textContent='Translating…';
    try{
      const response=await bridge.translate(text,{signal:controller.signal});
      if(ticket!==rev||form.hidden)return;
      if(typeof response?.translation!=='string'||!response.translation.trim())throw Error();
      result.textContent=response.translation;
      if(!(response.wav instanceof Blob)||response.wav.type!=='audio/wav'||!response.wav.size){status.textContent='Translation ready. Audio is unavailable.';return;}
      status.textContent='Translation ready.';src=URL.createObjectURL(response.wav);player.src=src;player.hidden=false;
      await player.play().catch(()=>{if(ticket===rev)status.textContent='Tap Play to hear the translation.';});
    }catch{if(ticket===rev)status.textContent='Translation unavailable. Try a shorter sentence.';}
    finally{if(ticket===rev)go.disabled=false;}
  };
})();
