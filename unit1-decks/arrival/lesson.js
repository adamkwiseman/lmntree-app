import {startLesson} from './engine.js?v=arrival1';
const n=Number(new URLSearchParams(location.search).get('lesson'));
if(!Number.isInteger(n)||n<5||n>15)throw new RangeError('Lesson');
async function openLesson(){
 const {default:pack}=await import('./lesson'+n+'.js?v=arrival1');
 // Each bundle contains only public artwork and recorded cues for this lesson.
 // Resolve both dictionaries before using them so a retry never leaves a mixed lesson.
 const pool=new Map(),cache=new Map(),types={mp3:'audio/mpeg',webp:'image/webp'};
 const minimum=new Map();
 for(const part of [...Object.values(pack.assets),...Object.values(pack.models)]){
  if(!Array.isArray(part))continue;
  const [file,start,size]=part;
  minimum.set(file,Math.max(minimum.get(file)||0,start+size));
 }
 async function read(file){
  const url=new URL('./'+file+'?v=arrival1',import.meta.url);
  for(let attempt=0;attempt<=1;attempt++){
   let response;
   try{
    response=await fetch(url,{cache:attempt?'reload':'default'});
    if(!response.ok)throw new Error('Lesson media '+response.status);
    const bytes=await response.arrayBuffer();
    if(bytes.byteLength<minimum.get(file))throw new Error('Incomplete lesson media');
    return bytes;
   }catch(error){
    // Retry just the affected file, once. Respect explicit server backoff.
    if(attempt||response?.headers.has('Retry-After')||
       (response&&!response.ok&&![408,500,502,503,504].includes(response.status)))throw error;
    await new Promise(resolve=>setTimeout(resolve,600+Math.random()*300));
   }
  }
 }
 async function unpack(part){
  if(!Array.isArray(part))return part;
  const [file,start,length,ext]=part,tag=file+'@'+start;
  if(!pool.has(file))pool.set(file,read(file));
  const bytes=await pool.get(file);
  if(bytes.byteLength<start+length)throw new Error('Incomplete lesson media');
  if(!cache.has(tag))cache.set(tag,URL.createObjectURL(new Blob([new Uint8Array(bytes,start,length)],{type:types[ext]})));
  return cache.get(tag)
 }
 const dictionaries=await Promise.all([pack.assets,pack.models].map(async obj=>Object.fromEntries(await Promise.all(Object.entries(obj).map(async ([key,value])=>[key,await unpack(value)])))));
 [pack.assets,pack.models]=dictionaries;
 await startLesson(pack);
}
try{await openLesson()}catch(error){
 const b=document.createElement('button');b.textContent='Reload Lesson '+n;
 b.style.cssText='margin:20vh auto;display:block;font-size:24px;padding:1em 2em;border-radius:1em;background:#ffdf80;color:#102341';
 b.onclick=()=>location.reload();document.body.replaceChildren(b);console.error(error);
}
