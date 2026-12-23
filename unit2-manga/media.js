(() => {
  'use strict';
  const base = new URL('data/', document.currentScript.src);
  const caches = new Map();
  let manifest;
  function fetchOk(url, kind) {
    return fetch(url, {credentials:'same-origin'}).then(r=>{
      if(!r.ok) throw new Error('Lesson media unavailable');
      return kind==='json' ? r.json() : r.arrayBuffer();
    });
  }
  const getManifest=()=>manifest||(manifest=fetchOk(new URL('manifest.json',base),'json').catch(e=>{manifest=null;throw e;}));
  const pad=n=>String(n).padStart(2,'0');
  function ids(value,set=new Set()) {
    if(typeof value==='string'&&/^@\d+$/.test(value))set.add(value.slice(1));
    else if(value&&typeof value==='object')Object.values(value).forEach(v=>ids(v,set));
    return set;
  }
  async function build(lesson){
    const [pack,meta]=await Promise.all([fetchOk(new URL('lesson-'+pad(lesson)+'.json',base),'json'),getManifest()]);
    if(pack.data?.lesson!==lesson)throw new Error('Lesson media mismatch');
    const needed=ids(pack), loaded=new Map(), shards=new Set(), urls=new Map();
    for(const id of needed){const e=meta[id];if(!e)throw new Error('Missing approved media');if(!e.url)shards.add(e.f);}
    await Promise.all([...shards].map(async n=>loaded.set(n,await fetchOk(new URL('media-'+pad(n)+'.bin',base),'binary'))));
    for(const id of needed){const e=meta[id];if(e.url){urls.set(id,e.url);continue;}const b=loaded.get(e.f);if(!b||e.s<0||e.n<1||e.s+e.n>b.byteLength)throw new Error('Invalid media segment');urls.set(id,URL.createObjectURL(new Blob([b.slice(e.s,e.s+e.n)],{type:e.mime})));}
    function hydrate(x){if(typeof x==='string'&&/^@\d+$/.test(x))return urls.get(x.slice(1));if(Array.isArray(x))return x.map(hydrate);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,hydrate(v)]));return x;}
    return hydrate(pack);
  }
  window.Unit2Media=Object.freeze({load(lesson){const n=Number(lesson);if(!Number.isInteger(n)||n<1||n>12)return Promise.reject(new Error('Invalid Unit 2 lesson'));if(!caches.has(n))caches.set(n,build(n).catch(e=>{caches.delete(n);throw e;}));return caches.get(n);}});
})();
