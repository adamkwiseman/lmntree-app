// Walkie-Talkie prompt and control translations use the previously selected learner locale.
const dialog=document.querySelector('#walk-translation'), status=document.querySelector('#walk-translated'), replay=document.querySelector('#walk-repeat');
const q=new URLSearchParams(location.search);
function locale(){
 let lang=q.get('lmnLang'),ctx;
 try{if(!lang&&sessionStorage.getItem('lmn.language-signed-out.v1')==='yes')return ''}catch{}
 try{if(!lang&&parent!==self)ctx=parent.LmnShortcutFrame?.context(window)}catch{}
 lang=lang||ctx?.lmnLang||ctx?.lang||ctx?.language;
 const scope=q.get('from')==='demo'||q.get('preview')==='1'?'preview':'code';
 try{lang=lang||sessionStorage.getItem('lmn.study-language.v1.'+scope)}catch{}
 try{lang=lang||localStorage.getItem('lmnLang')}catch{}
 return /^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,4}$/i.test(lang||'')?lang:''
}
let audio=null,controller=null,clip='';
function stop(close=false){controller?.abort();controller=null;audio?.pause();audio=null;clip='';replay.hidden=true;if(close&&dialog.open)dialog.close()}
function silenceModel(){document.dispatchEvent(new Event('lmn-walkie-pause-model'))}
function guide(src){stop(true);silenceModel();audio=new Audio(src);const button=document.querySelector(src===guideURLs['#rescue-direction']?'#rescue-speaker':'#move-speaker');
 button.classList.remove('listen-needed');
 const current=audio;
 void current.play().catch(e=>{if(audio===current&&e.name==='NotAllowedError')button.classList.add('listen-needed')})}
const guideURLs={'#rescue-direction':'/lesson-play/audio/rescue-intro.mp3','#move-direction':'/lesson-play/audio/radio-movement-intro.mp3'};
document.querySelector('#rescue-speaker').onclick=()=>guide(guideURLs['#rescue-direction']);
document.querySelector('#move-speaker').onclick=()=>guide(guideURLs['#move-direction']);
// Narrate the two existing opening directions consecutively whenever the browser allows it.
let introArmed=true;document.querySelector('#begin').addEventListener('click',()=>{introArmed=false;stop(true)},{capture:true});
function autoGuide(){if(!introArmed||document.hidden||document.querySelector('#start').hidden)return;guide(guideURLs['#rescue-direction']);const first=audio;first.addEventListener('ended',()=>{if(introArmed&&audio===first&&!document.querySelector('#start').hidden)guide(guideURLs['#move-direction'])},{once:true})}
requestAnimationFrame(autoGuide);
document.querySelector('#walk-close').onclick=()=>stop(true);
dialog.addEventListener('close',()=>stop());
dialog.addEventListener('keydown',e=>e.stopPropagation());
document.addEventListener('lmn-walkie-model',()=>stop(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(true)});
window.addEventListener('pagehide',()=>stop(true));
new MutationObserver(()=>stop(true)).observe(document.querySelector('#command'),{subtree:true,childList:true,characterData:true});
replay.onclick=()=>{if(clip){audio?.pause();audio=new Audio(clip);void audio.play().catch(()=>status.textContent+='\nTap replay to hear the translation.')}};
async function translate(selector){
 const text=document.querySelector(selector)?.textContent.trim();if(!text)return;
 stop();silenceModel();if(!dialog.open)dialog.showModal();
 const code=locale(),base=code.split('-')[0].toLowerCase();
 if(!code){status.textContent='Choose a language on the LMN Tree home screen first.';return}
 if(base==='en'||base==='eng'){status.textContent=text;const src=guideURLs[selector];if(src){clip=src;replay.hidden=false;replay.click()}else if(selector==='#command'){dialog.close();document.querySelector('#listen').click()}return}
 const target=['so','ti','rhg'].includes(base)?base:code, request=controller=new AbortController();
 status.textContent='Getting translation…';let written='';
 const valid=()=>controller===request&&!request.signal.aborted&&dialog.open;
 const onText=t=>{if(valid()&&t){written=t;status.textContent=t}};
 audio=new Audio('data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');
 void audio.play().catch(()=>{});
 try{
  const {resolveTranslation}=await import('/unit1-decks/u1l3/translate.js?v=directions3');
  const result=await resolveTranslation(text,target,request.signal,onText);
  if(!valid())return;onText(result?.text);
  if(!result?.audio){status.textContent=(written?written+'\n':'')+'Spoken translation unavailable.';return}
  clip=result.audio;audio.src=clip;replay.hidden=false;await audio.play();
  if(valid()&&!written)status.textContent='Playing translation.';
 }catch{if(valid())status.textContent=(written?written+'\n':'')+'Translation audio unavailable. Tap replay or the globe to retry.'}
}
document.querySelectorAll('[data-translate]').forEach(b=>b.onclick=()=>void translate(b.dataset.translate));
