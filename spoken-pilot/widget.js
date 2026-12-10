(() => {
  'use strict';
  const folder=new URL('.',document.currentScript.src);
  const isPilot=w=>{
    try{return !!w && new URLSearchParams(w.location.search).get('lmnSpokenPilot')==='1';}
    catch{return false;}
  };
  const enabled=isPilot(window)||isPilot(parent)||isPilot(top);
  const known=Object.freeze({so:'so-SO',ps:'ps-AF','ar-levant':'ar-SY'});
  const label='Levantine Arabic (spoken)';
  const address=window.LmnSomaliSpeechEndpoint;
  let live=null;
  try{
    if(typeof address==='string'&&address){
      const url=new URL(address,location.href);
      const hostOK=/\.run\.app$|\.cloudfunctions\.net$/.test(url.hostname);
      const local=enabled&&['localhost','127.0.0.1'].includes(url.hostname)&&url.origin===location.origin;
      if((url.protocol==='https:'&&hostOK||local)&&!url.username&&!url.password&&url.pathname==='/v1/somali'&&!url.search&&!url.hash)live=url.href;
    }
  }catch{}
  const rhgLive='https://lmn-rohingya-learning-trial-219218061539.northamerica-northeast1.run.app/v1/lesson';
  const rhgLabel='Rohingya (Beta)';
  const rhgEligible=()=>{
    try { return location.origin==='https://app.lmntree-english.com' && sessionStorage.getItem('lmn.rhg-beta.v1')==='yes'; }
    catch { return false; }
  };
  const rhgCache=new Map();
  async function rhgResolve(text,wantAudio){
    try{
      const plain=clean(text.normalize('NFC'));
      const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(plain));
      const id=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');
      const key=id+(wantAudio?':audio':':text');
      if(!rhgCache.has(key)){
        if(rhgCache.size>=24)rhgCache.delete(rhgCache.keys().next().value);
        rhgCache.set(key,fetch(rhgLive,{method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,audio:wantAudio}),signal:AbortSignal.timeout(wantAudio?40000:25000)})
          .then(async r=>{
            if(r.status===404)return {path:'',text:'',notice:'Rohingya is not available for this line yet. Use English.'};
            if(r.status===429)return {path:'',text:'',notice:'Rohingya Beta is busy. Try later or use English.'};
            if(!r.ok)throw Error();
            const p=await r.json();
            if(p.beta!==true||typeof p.translation!=='string'||!p.translation.trim()||p.translation.length>420)throw Error();
            let path='';
            if(wantAudio&&p.format==='audio/wav'&&typeof p.audio==='string'&&p.audio.length<=1600000&&p.audio.startsWith('UklGR')&&/^[a-zA-Z0-9+/]+={0,2}$/.test(p.audio))path='data:audio/wav;base64,'+p.audio;
            return {path,text:p.translation,notice:wantAudio&&!path?'Rohingya audio is unavailable. The written translation is Beta.':'Beta translation. Check against the English.'};
          }).then(result=>{if(!result.text||wantAudio&&!result.path)rhgCache.delete(key);return result;})
          .catch(e=>{rhgCache.delete(key);throw e;}));
      }
      return await rhgCache.get(key);
    }catch{return {path:'',text:'',notice:'Rohingya Beta is temporarily unavailable. Use the English text.'};}
  }
  const use=lang=>lang==='ti'||(lang==='rhg'&&rhgEligible())||(lang==='so'&&Boolean(live))||(enabled&&Object.hasOwn(known,lang));
  const extend=rows=>{
    if(rhgEligible()&&!rows.some(row=>row.code==='rhg'))rows=[...rows,{code:'rhg',label:rhgLabel}];
    if(enabled&&!rows.some(row=>row.code==='ar-levant'))rows=[...rows,{code:'ar-levant',label}];
    return rows;
  };
  const clean=t=>typeof t==='string'?t.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim():'';
  // Exact fixed lesson prompts. No text is sent to Gemini at runtime.
  const tiClips=new Map([
    ["Tap a word to hear it. Drag the words to build your sentence. You can listen to what you've built at any time.", ["ሓንቲ ቃል ጠውቕ እሞ ክትሰምዓ። ሓረግካ ንምህናጽ ነቶም ቃላት ስሓቦም። ኣብ ዝኾነ እዋን ዝሃነጽካዮ ክትሰምዕ ትኽእል ኢኻ።", "sentence-builder-327b53695131.mp3"]],
    ["Match the words to the picture.", ["ቃላት ምስቲ ስእሊ ኣዛምዶ።", "match-schoolyard-6925b4c53672.mp3"]],
    ["Listen to the English. Choose the picture that matches.", ["እንግሊዝኛ ስምዑ። ዝሰማማዕ ስእሊ ምረጹ።", "assessment-listen-f19cab7ef976.mp3"]]
  ]);
  const tiUnavailable="Tigrinya audio isn’t available for this line yet.";
  const tiCardCache=new Map();
  async function tigrinyaCard(text){
    const local=tiClips.get(clean(text));
    if(local)return tiResolve(text,true,false);
    try{
      const configured=window.LmnTigrinyaStudyEndpoint;
      if(typeof configured!=='string'||location.origin!=='https://app.lmntree-english.com')return {path:'',text:'',notice:tiUnavailable};
      const endpoint=new URL(configured);
      if(endpoint.protocol!=='https:'||endpoint.hostname!=='lmn-tigrinya-study-cards-219218061539.northamerica-northeast1.run.app'||
         endpoint.pathname!=='/v1/study-card'||endpoint.username||endpoint.password||endpoint.port||endpoint.search||endpoint.hash)throw Error();
      if(typeof text!=='string'||text.length>250||!clean(text))throw Error();
      const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(clean(text.normalize('NFC'))));
      const id=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');
      if(!tiCardCache.has(id)){
        if(tiCardCache.size>=12)tiCardCache.delete(tiCardCache.keys().next().value);
        const controller=new AbortController();
        const timeout=setTimeout(()=>controller.abort(),27500);
        const request=fetch(endpoint.href,{method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
          headers:{'Content-Type':'application/json'},body:JSON.stringify({id}),signal:controller.signal})
          .then(async response=>{
            if(response.status===429)return {path:'',text:'',notice:'Tigrinya audio has reached its trial limit for now. You can still read the translation.'};
            if(response.status===404)return {path:'',text:'',notice:tiUnavailable};
            if(!response.ok)throw Error();
            const p=await response.json();
            if(p.beta!==true||p.format!=='audio/wav'||typeof p.text!=='string'||!p.text.trim()||p.text.length>420||
               typeof p.audio!=='string'||p.audio.length>1820000||!/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(p.audio))throw Error();
            return {path:'data:audio/wav;base64,'+p.audio,text:p.text,notice:'Tigrinya audio is Beta.'};
          }).then(result=>{if(!result.path&&tiCardCache.get(id)===request)tiCardCache.delete(id);return result;})
          .catch(error=>{if(tiCardCache.get(id)===request)tiCardCache.delete(id);throw error;})
          .finally(()=>clearTimeout(timeout));
        tiCardCache.set(id,request);
      }
      return await tiCardCache.get(id);
    }catch{return {path:'',text:'',notice:'Tigrinya audio is temporarily unavailable. You can still read the translation.'};}
  }
  const tiTextCache=new Map();
  async function tiResolve(text,wantAudio,allowTextFallback){
    const english=clean(text);
    const clip=tiClips.get(english);
    if(clip)return {path:wantAudio?new URL('audio/ti/'+clip[1],folder).href:'',text:clip[0],notice:'Beta audio. Check against the English.'};
    if(wantAudio&&!allowTextFallback)return {path:'',text:'',notice:tiUnavailable};
    if(!tiTextCache.has(english)){
      if(tiTextCache.size>=24)tiTextCache.delete(tiTextCache.keys().next().value);
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),5500);
      const request=fetch('https://us-central1-eco-groove-475802-i4.cloudfunctions.net/lmn-translate',{
        method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',
        body:JSON.stringify({action:'translate',text:english,lang:'ti'}),signal:controller.signal
      }).then(async response=>{
        if(!response.ok)throw Error();
        const {translation}=await response.json();
        if(typeof translation!=='string'||!translation.trim()||translation.length>1500)throw Error();
        return translation.trim();
      }).catch(()=>{
        if(tiTextCache.get(english)===request)tiTextCache.delete(english);
        return '';
      }).finally(()=>clearTimeout(timeout));
      tiTextCache.set(english,request);
    }
    const translated=await tiTextCache.get(english);
    return {path:'',text:translated,notice:translated?tiUnavailable:'Tigrinya translation is unavailable. Use English.'};
  }
  const empty={path:'',text:'',notice:'Spoken pilot audio is not ready for this line.'};
  let loading;
  const manifest=()=>{
    if(!loading)loading=fetch(new URL('clips.json',folder),{credentials:'same-origin',cache:'no-cache',signal:AbortSignal.timeout(4500)})
      .then(r=>{if(!r.ok)throw Error();return r.json();})
      .catch(e=>{loading=null;throw e;});
    return loading;
  };
  const requests=new Map();
  async function liveSomali(text,allowTextFallback){
    try{
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(clean(text)));
      const id=[...new Uint8Array(hash)].map(b=>b.toString(16).padStart(2,'0')).join('');
      if(!requests.has(id)){
        if(requests.size>=15)requests.delete(requests.keys().next().value);
        requests.set(id,fetch(live,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(11_400),body:JSON.stringify({id})})
          .then(async r=>{if(!r.ok)throw Error();return r.json();})
          .then(o=>{
            if(typeof o.translation!=='string'||!o.translation.trim()||o.translation.length>1100)throw Error();
            const mp3=typeof o.audio==='string'&&o.audio.length<=400000&&o.audio.length>=100&&/^[A-Za-z0-9+/=]+$/.test(o.audio)&&o.voice==='so-SO-UbaxNeural';
            if(!mp3)requests.delete(id);
            return {path:mp3?'data:audio/mpeg;base64,'+o.audio:'',text:o.translation,notice:mp3?'':'Ubax audio is unavailable. You can still read the Somali translation.'};
          }).catch(e=>{requests.delete(id);throw e;}));
      }
      return await requests.get(id);
    }catch{
      if(!allowTextFallback)return {path:'',text:'',notice:'Ubax audio is unavailable.'};
      try{
        const f=await fetch('https://us-central1-eco-groove-475802-i4.cloudfunctions.net/lmn-translate',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4500),body:JSON.stringify({action:'translate',text,lang:'so'})});
        const d=await f.json();
        if(f.ok&&typeof d.translation==='string'&&d.translation.trim()&&d.translation.length<1500)return {path:'',text:d.translation,notice:'Ubax audio is unavailable. You can still read the Somali translation.'};
      }catch{}
      return {path:'',text:'',notice:'Somali translation is temporarily unavailable.'};
    }
  }
  async function resolve(text,language,{allowTextFallback=true, audio=true}={}){
    if(!use(language)||typeof text!=='string'||text.length>1000||!clean(text))return empty;
    if(language==='ti')return tiResolve(text,audio,allowTextFallback);
    if(language==='rhg')return rhgResolve(text,audio);
    if(language==='so'&&live)return liveSomali(text,allowTextFallback);
    try{
      const data=await manifest();
      if(data?.version!==1||!Array.isArray(data.prompts))return empty;
      const prompt=data.prompts.find(row=>clean(row.english)===clean(text)&&/^[a-z][a-z0-9-]{1,63}$/.test(row.id));
      const clip=prompt?.clips?.[language];
      if(clip?.reviewed!==true||typeof clip.text!=='string'||!clip.text.trim()||clip.text.length>1000)return empty;
      const path=clip.audio===true?new URL('audio/'+language+'/'+prompt.id+'.mp3',folder).href:'';
      return {path,text:clip.text.trim(),notice:path?'':'Audio is not ready. You can read the translation.'};
    }catch{return empty;}
  }
  // Same hosted speech endpoint used by Study Cards. No device voice required.
  // Cache only successful audio for fixed lesson text, never users' recordings.
  const standardSpeechCache=new Map();
  async function standardAudio(text,lang,{signal}={}){
    if(typeof text!=='string'||!text.trim()||text.length>1500||
       typeof lang!=='string'||!/^[a-z]{2,8}(?:-[a-z0-9]{2,8})*$/i.test(lang)||
       /^(so|rhg|ti|ar-levant)$/i.test(lang)||signal?.aborted)return '';
    const id=lang+'\n'+text;
    if(standardSpeechCache.has(id))return standardSpeechCache.get(id);
    const controller=new AbortController();
    const cancel=()=>controller.abort();
    const timer=setTimeout(cancel,8500);
    signal?.addEventListener('abort',cancel,{once:true});
    try{
      const response=await fetch('https://us-central1-eco-groove-475802-i4.cloudfunctions.net/lmn-translate',{
        method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',
        body:JSON.stringify({action:'speak',text,lang}),signal:controller.signal
      });
      if(!response.ok)return '';
      const {audio}=await response.json();
      if(signal?.aborted||typeof audio!=='string'||audio.length<40||audio.length>500000||!/^[A-Za-z0-9+/]+={0,2}$/.test(audio))return '';
      const path='data:audio/mpeg;base64,'+audio;
      if(standardSpeechCache.size>=16)standardSpeechCache.delete(standardSpeechCache.keys().next().value);
      standardSpeechCache.set(id,path);
      return path;
    }catch{return '';}
    finally{clearTimeout(timer);signal?.removeEventListener('abort',cancel);}
  }
  window.LmnSpokenPilot=Object.freeze({use,extend,resolve,tigrinyaCard,standardAudio,locale:lang=>known[lang]||lang});
})();
