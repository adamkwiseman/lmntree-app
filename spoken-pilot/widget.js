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
  const use=lang=>(lang==='so'&&Boolean(live))||(enabled&&Object.hasOwn(known,lang));
  const extend=rows=>enabled&&!rows.some(row=>row.code==='ar-levant')?[...rows,{code:'ar-levant',label}]:rows;
  const clean=t=>typeof t==='string'?t.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim():'';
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
  async function resolve(text,language,{allowTextFallback=true}={}){
    if(!use(language)||typeof text!=='string'||text.length>1000||!clean(text))return empty;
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
  window.LmnSpokenPilot=Object.freeze({use,extend,resolve,locale:lang=>known[lang]||lang});
})();
