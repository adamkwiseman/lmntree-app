'use strict';

// Preserve the site's selected language and authenticated frame without sharing learner data.
const q=new URLSearchParams(location.search);
const app=document.getElementById('app'),status=document.getElementById('translation-status');
let bridge=null,context=null;
try{if(parent!==window){bridge=parent.LmnShortcutFrame;context=bridge?.context(window)||null;}}catch{}
const number=value=>/^(?:[1-9]|1[0-2])$/.test(String(value||''))?Number(value):0;
const lesson=number(q.get('lesson'))||number(context?.lesson);
const safeLang=v=>/^[a-z]{2,8}(?:[-_][a-z0-9]{1,8}){0,5}$/i.test(v||'')?v:'';
function language(){
  const selected=safeLang(q.get('lmnLang'))||safeLang(context?.lang)||safeLang(context?.language)||safeLang(context?.lmnLang);
  if(selected)return selected;
  try{
    if(sessionStorage.getItem('lmn.language-signed-out.v1')==='yes')return '';
    const scope=q.get('from')==='demo'||q.get('preview')==='1'?'preview':'code';
    return safeLang(sessionStorage.getItem('lmn.study-language.v1.'+scope))||safeLang(localStorage.getItem('lmnLang'));
  }catch{return '';}
}
function carry(url){
  const lang=language();if(lang)url.searchParams.set('lmnLang',lang);
  if(['demo','student'].includes(q.get('from')))url.searchParams.set('from',q.get('from'));
  if(q.get('preview')==='1'||context?.preview)url.searchParams.set('preview','1');
  return url;
}
function destination(route){
  const url=new URL('/',location.origin);
  if(route!=='home')url.searchParams.set('go',route);
  if(route==='lessons'||route==='lesson')url.searchParams.set('unit','2');
  if(route==='lesson')url.searchParams.set('lesson',String(lesson));
  return carry(url);
}
function leave(complete=false){
  stopTranslation();
  const url=carry(new URL('/unit2-manga/practice/',location.origin));
  url.searchParams.set('lesson',String(lesson||1));
  if(complete)url.searchParams.set('story','complete');
  location.assign(url.href);
}
function nav(){
  const links=[
    ['home','LMN Tree home','badge-home-tree.svg'],
    ['units','Unit picker','badge-units.png'],
    ['lessons','Unit 2 lesson picker','badge-lessons.png'],
    ['lesson','Lesson '+lesson+' main page','badge-lesson.png']
  ];
  links.forEach(([route,label,asset],i)=>{
    const a=document.createElement('a');a.className='shortcut';a.href=destination(route);a.target='_top';
    a.title=label;a.setAttribute('aria-label',label);
    const image=document.createElement('img');image.src='/navigation/'+asset;image.alt='';a.append(image);
    a.addEventListener('click',event=>{
      a.href=destination(route);if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      try{if(bridge?.context(window)){event.preventDefault();bridge.go(window,route);}}catch{}
    });
    document.getElementById(i<2?'left-nav':'right-nav').append(a);
  });
  try{if(context){document.getElementById('nav').dataset.lmnFrameNav='';bridge.ready(window);}}catch{}
}
let speech=null,request=null,epoch=0,timer=0;
function notify(text,ttl=3500){clearTimeout(timer);status.textContent=text;status.hidden=!text;if(text&&ttl)timer=setTimeout(()=>{status.hidden=true;},ttl);}
function stopTranslation(){++epoch;request?.abort();request=null;if(speech){speech.pause();speech=null;}notify('');}
function playable(src){
  if(typeof src!=='string'||!src)return false;
  if(/^data:audio\/(mpeg|mp3|ogg|wav|x-wav|webm);base64,[a-z0-9+/]+=*$/i.test(src))return true;
  try{return new URL(src,location.href).origin===location.origin;}catch{return false;}
}
function makeTranslate(book){
  const recorded=new Map();
  for(const page of book.pages)if(page.audio)recorded.set(page.text,page.audio);
  for(const item of book.quiz||[]){if(item.audio)recorded.set(item.text,item.audio);for(const answer of item.choices||[])if(answer.audio)recorded.set(answer.text,answer.audio);}
  const lines={open:'Open the book and read it.',paper:'Now answer the questions.',good:'That’s right!',again:'Try again.',done:'Great work!'};
  for(const [key,val] of Object.entries(book.directions||{}))recorded.set(lines[key]||val?.text,typeof val==='string'?val:val?.audio);
  if(book.titleAudio)recorded.set(book.title,book.titleAudio);
  return async(text)=>{
    stopTranslation();
    const token=epoch,lang=language(),base=lang.toLowerCase().split(/[-_]/)[0];
    if(!lang){notify('Choose your language on the lesson screen first.');return true;}
    try{
      let src=null,written='';
      const isDirection=Object.values(lines).includes(text);
      if(base==='en'){
        src=recorded.get(text);
        if(!src){notify('English is already selected.');return true;}
      }else{
        notify('Loading your selected language…',0);
        const controller=request=new AbortController();
        // Warm the same media element on the globe gesture before asynchronous translation.
        const warm=speech=new Audio('data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');
        warm.play().catch(()=>{});
        const api=await import('/unit1-decks/u1l3/translate.js?v=directions3');
        if(token!==epoch)return true;
        const result=await api.resolveTranslation(text,['so','ti','rhg'].includes(base)?base:lang,controller.signal,isDirection?value=>{if(token===epoch)written=String(value||'').trim().slice(0,500)}:undefined);
        if(token!==epoch)return true;
        request=null;src=result?.audio;if(isDirection&&!written)written=String(result?.text||'').trim().slice(0,500);
      }
      if(token!==epoch)return true;
      if(!playable(src)){speech?.pause();speech=null;notify(written?written+' · Spoken translation unavailable. Tap the globe to retry.':'Spoken translation is unavailable for this line.');return true;}
      const player=speech||new Audio();speech=player;player.pause();player.src=src;player.onended=()=>{if(speech===player)stopTranslation();};
      player.onerror=()=>{if(speech===player){stopTranslation();notify('Translation audio could not play. Tap the globe to retry.');}};
      await player.play();if(token!==epoch){player.pause();return true;}
      notify('Playing your selected language…',0);return true;
    }catch{if(token===epoch){request=null;notify('Translation did not play. Tap the globe to try again.');}return true;}
  };
}
async function start(){
 if(!lesson){app.innerHTML='<p id="loading">Choose a Unit 2 lesson before opening its storybook.</p>';return;}
 nav();
 try{
  const pack=await window.Unit2Media.load(lesson),book=pack?.data?.book;
  if(!book||book.lesson!==lesson||book.pages?.length!==6||book.quiz?.length!==2)throw Error('Storybook unavailable');
  document.title=book.title+' · LMN Tree';
  window.openManga(app,{...book,translate:makeTranslate(book),stop:stopTranslation,
    exit:(complete)=>leave(complete)});
 }catch{
  app.replaceChildren();
  const box=document.createElement('div');box.id='loading';const label=document.createElement('p');label.textContent='This storybook could not load. Please try again.';
  const retry=document.createElement('button');retry.type='button';retry.textContent='Reload';retry.onclick=()=>location.reload();
  const back=document.createElement('button');back.type='button';back.textContent='Return to Practice & Read';back.onclick=()=>leave(false);
  box.append(label,retry,back);app.append(box);
 }
}
window.addEventListener('pagehide',stopTranslation);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTranslation();});
start();

