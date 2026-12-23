/* Shared visual and motion system for the Grab It prize cabinet. */
(() => {
 const artwork = '<svg viewBox="0 0 114 106" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="clawSteel" x2="1" y2=".6"><stop stop-color="#fff5df"/><stop offset=".28" stop-color="#b9c3d4"/><stop offset=".63" stop-color="#5c6682"/><stop offset="1" stop-color="#dde9f0"/></linearGradient></defs><g stroke="#23172e" stroke-width="3.5" stroke-linejoin="round"><path fill="url(#clawSteel)" d="M47 2h20v18H47z"/><path fill="#ffe39c" d="M30 19h54l9 20-13 17H34L21 39z"/><path class="talon-left" fill="url(#clawSteel)" d="M35 48 20 61 10 85 25 101 30 90 23 80 34 65 47 53z"/><path class="talon-right" fill="url(#clawSteel)" d="m79 48 15 13 10 24-15 16-5-11 7-10-11-15-13-12z"/><path fill="url(#clawSteel)" d="m54 51-4 26 7 11 7-11-4-26z"/><circle cx="57" cy="36" r="9" fill="#f25497"/><circle cx="35" cy="45" r="3" fill="#fff5df"/><circle cx="79" cy="45" r="3" fill="#fff5df"/></g><path d="M36 23h42" stroke="#fff8e3" stroke-width="3" stroke-linecap="round"/></svg>';
 const rail = '<div class="prize-rail" aria-hidden="true"></div><div class="prize-trolley" aria-hidden="true"></div><div class="prize-cable" aria-hidden="true"></div><div class="prize-claw" aria-hidden="true">'+artwork+'</div>';
 const joystick = (left,right) => '<div class="prize-joystick"><div class="prize-stick" aria-hidden="true"><i></i></div><div class="prize-directions">'+left+right+'</div></div>';
 function nudge(root,dir){const stick=root.querySelector('.prize-stick');if(!stick)return;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduce&&stick.animate)stick.animate([{transform:'rotate(0)'},{transform:'rotate('+(dir*26)+'deg)'},{transform:'rotate(0)'}],{duration:270,easing:'ease-out'});}
 function drop(root,success){const window=root.querySelector('.prize-window'),claw=root.querySelector('.prize-claw'),card=root.querySelector('.prize-center');if(!window||!claw||!card)return;window.classList.remove('prize-hit','prize-miss');const head=claw.getBoundingClientRect(),target=card.getBoundingClientRect();window.style.setProperty('--claw-drop',Math.max(5,target.top+target.height*.22-head.bottom)+'px');window.style.setProperty('--prize-rise',Math.max(20,target.top-window.getBoundingClientRect().top-10)+'px');void window.offsetWidth;window.classList.add(success?'prize-hit':'prize-miss');}
 function bind(root,move){
  const lever=root.querySelector('.prize-stick');if(!lever)return;let point=null;
  lever.addEventListener('pointerdown',e=>{if(e.button!==0)return;point=e.clientX;lever.setPointerCapture(e.pointerId);e.preventDefault()});
  lever.addEventListener('pointermove',e=>{if(point===null)return;const dx=e.clientX-point;if(Math.abs(dx)<18)return;point=e.clientX;move(dx>0?-1:1)});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])lever.addEventListener(type,()=>{point=null});
 }
 window.LMNClaw={rail,joystick,nudge,drop,bind};
})();
