import original from './media-existing.js';
import recent from './media-new.js';
import meal,{washroomOrder} from './meal-pictures.js';
const key=s=>String(s??'').trim().replaceAll('’',"'").toLowerCase().replace(/[.?!,;:]+$/,'').trim();
const storage=new Map();
export function safeURL(src){
  if(typeof src!=='string'||!src.trim())return '';
  if(/^data:audio\/mpeg;base64,[a-z0-9+/]+={0,2}$/i.test(src)&&src.length<65536)return src;
  try{
    const u=new URL(src,location.origin);
    if(u.origin===location.origin||u.protocol==='https:'&&(/(^|\.)cloudinary\.com$/.test(u.hostname)||/(^|\.)supabase\.co$/.test(u.hostname)))return u.href;
  }catch{}
  return '';
}
function match(text){return original[key(text)]||{}}
function local(ref){
  if(!Array.isArray(ref))return {};
  const [l,i]=ref;
  if(!storage.has(l)){
    let list=[];try{list=JSON.parse(sessionStorage.getItem('lmn.u1-review-media.'+l)||'[]');}catch{}
    storage.set(l,Array.isArray(list)?list:[]);
  }
  return storage.get(l)[Number(i)-1]||{};
}
export function spoken(text){
  return safeURL(recent[key(text)]||(/^\d+$/.test(text)?recent['beat:'+key(text)]:null)||match(text).audio);
}
export function visual(text){return safeURL(match(text).image||meal[key(text)])}
export function asset(ref,text=''){
  const saved=local(ref);
  const word=text||saved.text||'';
  const exact=!!word&&key(word)===key(saved.text);
  const found=match(word);
  const restoredArt=Number(ref?.[0])===3?meal[key(word)]:Number(ref?.[0])===4?washroomOrder[key(word)]:null;
  return {text:word,image:safeURL(restoredArt||saved.image||found.image),audio:safeURL(recent[key(word)]||(exact?saved.audio:'')||found.audio),video:restoredArt?'':safeURL(saved.video)};
}
export function beatAudio(text){
  // Letter names must not be substituted with phonics recordings.
  return safeURL(recent['beat:'+key(text)]||(/^[0-9]+$/.test(text)?match(text).audio:''));
}

export function phonicsAudio(letter){return safeURL(recent['phonics:'+key(letter)]);}
