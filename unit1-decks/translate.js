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
export async function resolveTranslation(text,lang,signal){
  if(!text||text.length>500||!lang||lang==='en')return null;
  if(special.has(lang)){
    provider??=(async()=>{await load('/spoken-pilot/provider-config.js?v=tigrinya-beta1');await load('/spoken-pilot/widget.js?v=tigrinya-beta1');return window.LmnSpokenPilot;})();
    const api=await provider;
    if(signal?.aborted||!api?.use(lang))return null;
    const r=lang==='ti'?await api.tigrinyaCard(text):await api.resolve(text,lang,{audio:true,allowTextFallback:false});
    return r?.path?{text:plain(r.text),audio:r.path}:null;
  }
  const s=signal?AbortSignal.any([signal,AbortSignal.timeout(8000)]):AbortSignal.timeout(8000);
  const t=plain((await call({action:'translate',text,lang},s)).translation);
  if(!t)return null;
  const r=await call({action:'speak',text:t,lang},s);
  if(typeof r.audio!=='string'||r.audio.length>500000||!/^[a-z0-9+/]+={0,2}$/i.test(r.audio))return null;
  return {text:t,audio:'data:audio/mpeg;base64,'+r.audio};
}
