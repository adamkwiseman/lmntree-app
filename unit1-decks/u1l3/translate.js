// Use the same speech services and eligibility rules as the LMN lesson player.
const service='https://us-central1-eco-groove-475802-i4.cloudfunctions.net/lmn-translate';
const special=new Set(['so','ti','rhg']);
let provider;
function load(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s);});}
function plain(input){
  return String(input||'').replace(/&(?:#(x[0-9a-f]+|[0-9]+)|(amp|lt|gt|quot|apos));/gi,(entity,num,name)=>{
    if(!num)return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[name.toLowerCase()];
    const cp=num[0].toLowerCase()==='x'?parseInt(num.slice(1),16):Number(num);
    return cp>0&&cp<=0x10ffff&&(cp<0xd800||cp>0xdfff)?String.fromCodePoint(cp):entity;
  }).trim().slice(0,500);
}
async function call(body,signal){
  const r=await fetch(service,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'omit',referrerPolicy:'no-referrer',signal});
  if(!r.ok)throw Error();return r.json();
}
// Give each request its own window so slow speech cannot discard a completed translation.
async function timedCall(body,signal){
  const ctl=new AbortController(),abort=()=>ctl.abort();
  if(signal?.aborted)return null;
  signal?.addEventListener('abort',abort,{once:true});
  const timer=setTimeout(abort,8000);
  try{return await call(body,ctl.signal)}
  finally{clearTimeout(timer);signal?.removeEventListener('abort',abort)}
}
async function pilot(){
  provider??=(async()=>{
    await load('/spoken-pilot/provider-config.js?v=tigrinya-beta1');
    await load('/spoken-pilot/widget.js?v=tigrinya-beta1');
    return window.LmnSpokenPilot;
  })().catch(e=>{provider=null;throw e});
  return provider;
}
// A caller can retain text independently for a study card or an instruction if audio fails.
// Disambiguate these authored scavenger instructions for automatic translation.
// English models and the exact approved special-language audio lookup remain unchanged.
const concreteMeanings=Object.freeze({
  'Go find the paper.':'Go find the sheet of paper.',
  'Go find the line.':'Go find the line of students.',
  'Go find the bin.':'Go find the storage bin.',
  'Go find the hook.':'Go find the coat hook.'
});
export async function resolveTranslation(text,lang,signal,onText){
  if(!text||text.length>500||!lang||lang==='en'||signal?.aborted)return null;
  const translationText=concreteMeanings[text]||text;
  const keepText=typeof onText==='function';
  if(special.has(lang)){
    let r;
    try{
      const api=await pilot();
      if(signal?.aborted)return null;
      if(api?.use(lang))r=lang==='ti'?await api.tigrinyaCard(text):await api.resolve(text,lang,{audio:true,allowTextFallback:false});
    }catch(e){if(!keepText)throw e}
    if(signal?.aborted)return null;
    const value=plain(r?.text);
    // This exact Somali instruction ("Dooro hawl.") is already recorded for the board.
    // Prefer Ubax where available, with Salma as the fallback for this one instruction.
    if(!r?.path&&lang==='so'&&text==='Pick an activity.')
      return {text:'Dooro hawl.',audio:'/comic-lesson/choose-activity-so.mp3'};
    if(r?.path)return {text:value,audio:r.path};
    // An eligible instruction or card can still be read when the voice service has no clip for this phrase.
    // Never send experimental Rohingya content to another service.
    if(!keepText||lang==='rhg')return null;
    const written=value||plain((await timedCall({action:'translate',text,lang},signal))?.translation);
    if(!written||signal?.aborted)return null;
    onText(written);
    return {text:written,audio:null};
  }
  const t=plain((await timedCall({action:'translate',text:translationText,lang},signal))?.translation);
  if(!t||signal?.aborted)return null;
  if(keepText)onText(t);
  const r=await timedCall({action:'speak',text:t,lang},signal);
  if(signal?.aborted||typeof r?.audio!=='string'||r.audio.length>500000||!/^[a-z0-9+/]+={0,2}$/i.test(r.audio))return null;
  return {text:t,audio:'data:audio/mpeg;base64,'+r.audio};
}
