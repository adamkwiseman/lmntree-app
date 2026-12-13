
/* LMN Tree approved December splash, layered over the existing picker.
   This module does not replace Supabase authentication or lesson navigation.
   It activates only if the approved splash-master.webp asset loads successfully. */
(function(){
  'use strict';
  const imagePath='splash-master.webp';
  const stage=document.getElementById('pickerStage');
  if(!stage || typeof renderPicker!=='function' || LMN_PREVIEW || new URLSearchParams(location.search).has('private-demo'))return;
  let ready=false, lastStudent=null, animation=0, lastLevel=1, requestId=0;
  const isDemo=person=>person?.mode!=='code' && String(person?.display_name||'').trim().toLowerCase()==='lmn demo';
  const languages=[['so','Soomaali'],['en','English'],['ar','العربية'],['es','Español'],['fr','Français'],['ti','ትግርኛ'],['fa','فارسی'],['ur','اردو'],['pt','Português'],['zh-CN','中文']];
  const colors=['#1428c9','#f1198b','#f04405','#ff7011','#ffa500','#e8c600','#008b47','#03a3d4','#0578e9','#3515ae'];
  const percent=(x,y,w,h)=>'left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;';
  const button=(name,aria,x,y,w,h,disabled=false)=>'<button type="button" class="lmn-splash-hotspot" data-splash="'+name+'" aria-label="'+aria+'"'+(disabled?' disabled aria-disabled="true"':'')+' style="'+percent(x,y,w,h)+'"></button>';
  function status(message){
    const el=stage.querySelector('.lmn-splash-status');if(!el)return;
    el.textContent=message;el.classList.remove('lmn-splash-hidden');
    clearTimeout(status.timer);status.timer=setTimeout(()=>el.classList.add('lmn-splash-hidden'),5200);
  }
  const promptFiles={welcome:'welcome.mp3',explore:'explore.mp3',new:'get-started.mp3',return:'welcome-back.mp3'};
  let promptPlayer=null,promptKey='',promptRun=0,hoverHintShown=false;
  function stopPrompt(){
    ++promptRun;promptKey='';
    if(promptPlayer)promptPlayer.pause();
  }
  function playPrompt(key,explicit=false){
    const file=promptFiles[key];if(!file)return;
    const player=promptPlayer||(promptPlayer=new Audio());
    if(!explicit && !player.paused && !player.ended && (promptKey==='welcome'||promptKey===key))return;
    const run=++promptRun, url='/entry-audio/'+file+'?v=2';
    player.pause();
    if(player.getAttribute('src')!==url)player.src=url;
    else player.currentTime=0;
    promptKey=key;
    Promise.resolve(player.play()).catch(error=>{
      if(run!==promptRun)return;
      promptKey='';
      if(error?.name==='NotAllowedError'&&!explicit&&!hoverHintShown){
        hoverHintShown=true;status('Click the speaker to enable audio.');
      }else if(explicit&&error?.name!=='AbortError'){
        status('The welcome recording could not play.');
      }
    });
  }
  function drawWheel(n){
    const canvas=stage.querySelector('.lmn-splash-wheel');if(!canvas)return;
    const ctx=canvas.getContext('2d'),size=canvas.width,c=size/2,outer=c*.978,inner=c*.61;
    ctx.clearRect(0,0,size,size);
    ctx.save();ctx.translate(c,c);
    for(let k=1;k<=10;k++){
      const a=(-90+(k-1)*36)*Math.PI/180,b=a+Math.PI/5;
      ctx.beginPath();ctx.arc(0,0,outer,a,b);ctx.arc(0,0,inner,b,a,true);ctx.closePath();
      ctx.fillStyle=(k===n)?colors[k-1]:'#cdd4dc';ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle='#f8fbff';ctx.stroke();
      const mid=a+Math.PI/10,rad=(outer+inner)/2;
      ctx.font='bold 30px Andika, Arial';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillStyle=k===n?'#fff':'#101b38';ctx.fillText(k,Math.cos(mid)*rad,Math.sin(mid)*rad);
    }
    const grad=ctx.createRadialGradient(-22,-26,6,0,0,inner);
    grad.addColorStop(0,'#fff');grad.addColorStop(1,'#d4e4fb');
    ctx.beginPath();ctx.arc(0,0,inner-1,0,Math.PI*2);ctx.fillStyle=grad;ctx.fill();
    ctx.lineWidth=4;ctx.strokeStyle='#edf7ff';ctx.stroke();
    ctx.fillStyle='#143877';ctx.font='bold 43px Andika, Arial';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('LEVEL',0,0);ctx.restore();
  }
  function animateWheel(level){
    cancelAnimationFrame(animation);
    const canvas=stage.querySelector('.lmn-splash-wheel');
    if(!canvas)return;
    canvas.style.display='block';
    const hit=stage.querySelector('.lmn-splash-wheel-hit');hit.disabled=true;hit.setAttribute('aria-label','Your level is loading');
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
      drawWheel(level);hit.disabled=false;hit.setAttribute('aria-label','Open Level '+level);return;
    }
    const total=10+level,started=performance.now(),duration=3100;
    function frame(now){
      const p=Math.min(1,(now-started)/duration),e=1-Math.pow(1-p,2.2);
      const ordinal=Math.min(total-1,Math.floor(e*total));
      drawWheel((ordinal%10)+1);
      if(p<1){animation=requestAnimationFrame(frame);}
      else{drawWheel(level);hit.disabled=false;hit.setAttribute('aria-label','Open Level '+level);
        let flashes=0;const pulse=()=>{
          if(!stage.isConnected || !currentStudent || canvas!==stage.querySelector('.lmn-splash-wheel') || flashes>=4)return;
          drawWheel(flashes%2===0?0:level);flashes++;
          setTimeout(pulse,210);
        };setTimeout(pulse,290);
      }
    }
    drawWheel(0);animation=requestAnimationFrame(frame);
  }
  async function deriveLevel(person){
    // This repository stores completed lessons, not a separate official level.
    // Map progress to the first unit with an unfinished lesson. Never invent a
    // level from the last page visited.
    if(!db)return 1;
    const [ur,lr]=await Promise.all([
      db.from('units').select('id,unit_number').order('unit_number'),
      db.from('lessons').select('id,unit_id,lesson_number')
    ]);
    if(ur.error||lr.error||!Array.isArray(ur.data)||!Array.isArray(lr.data))throw Error('Progress unavailable');
    const units=ur.data.filter(u=>Number(u.unit_number)>=1&&Number(u.unit_number)<=10).sort((a,b)=>a.unit_number-b.unit_number);
    const done=new Set((doneLessons||[]).map(String));
    const populated=units.filter(u=>lr.data.some(l=>String(l.unit_id)===String(u.id)));
    for(const unit of populated){
      const lessons=lr.data.filter(l=>String(l.unit_id)===String(unit.id));
      if(lessons.some(l=>!done.has(String(l.id))))return Number(unit.unit_number);
    }
    return populated.length?Number(populated[populated.length-1].unit_number):1;
  }
  async function updateSignedIn(){
    const id=++requestId;
    const who=currentStudent||null;
    const area=stage.querySelector('.lmn-splash-signed');
    const canvas=stage.querySelector('.lmn-splash-wheel');
    if(!area||!canvas)return;
    const wheelHit=stage.querySelector('.lmn-splash-wheel-hit');
    const choices=area.querySelector('.lmn-splash-demo');
    const enter=area.querySelector('[data-splash=enter]');
    const isDemoUser=isDemo(who);
    choices.hidden=!isDemoUser;
    enter.hidden=isDemoUser;
    area.toggleAttribute('data-demo',isDemoUser);
    wheelHit.hidden=isDemoUser;
    if(!who){
      lastStudent=null;lastLevel=1;cancelAnimationFrame(animation);
      canvas.style.display='none';
      area.classList.add('lmn-splash-hidden');
      stage.querySelector('.lmn-splash-guest').classList.remove('lmn-splash-hidden');
      return;
    }
    stage.querySelector('.lmn-splash-guest').classList.add('lmn-splash-hidden');
    area.classList.remove('lmn-splash-hidden');
    if(isDemoUser){
      lastStudent=null;
      cancelAnimationFrame(animation);
      canvas.style.display='block';
      drawWheel(0);
      area.querySelector('.lmn-splash-heading').textContent='Welcome, LMN Demo!';
      area.querySelector('.lmn-splash-level-text').textContent='Choose a unit.';
      return;
    }
    area.querySelector('.lmn-splash-heading').textContent='Welcome back!';
    area.querySelector('.lmn-splash-level-text').textContent='Finding your level…';
    canvas.style.display='block';drawWheel(0);
    let level;try{level=await deriveLevel(who);}catch{if(id!==requestId)return;area.querySelector('.lmn-splash-level-text').textContent='Could not load your level. Try again.';area.querySelector('[data-splash=enter]').disabled=true;stage.querySelector('.lmn-splash-wheel-hit').disabled=true;return;}
    if(id!==requestId||who!==currentStudent)return;
    lastLevel=level;area.querySelector('[data-splash=enter]').disabled=false;
    area.querySelector('.lmn-splash-level-text').textContent='Your current level: '+level;
    if(lastStudent!==who){lastStudent=who;animateWheel(level);}else{drawWheel(level);
      stage.querySelector('.lmn-splash-wheel-hit').disabled=false;}
  }
  function build(){
    if(!ready)return;
    stopPrompt();
    stage.querySelector('#lmnSplashV2')?.remove();
    stage.classList.add('lmn-splash-v2');
    stage.style.backgroundImage='url("'+imagePath+'")';
    for(const zone of stage.querySelectorAll(':scope > .zone'))zone.style.pointerEvents='none';
    const panel=document.createElement('div');panel.className='lmn-splash-layer';panel.id='lmnSplashV2';
    const lang=(()=>{try{return localStorage.getItem('lmnLang')||'so';}catch{return 'so';}})();
    panel.innerHTML=
      '<div class="lmn-splash-guest">'+
      button('home','Home',29,4,11,10)+
      button('learn','Learn is not yet available',44,4,12,10,true)+
      button('play','Play menu is not yet available',59,4,11,10,true)+
      button('progress','Progress menu is not yet available',73,4,12,10,true)+
      '<select class="lmn-splash-language" aria-label="Choose your language">'+languages.map(([code,name])=>'<option value="'+code+'"'+(code===lang?' selected':'')+'>'+name+'</option>').join('')+'</select>'+
      button('speaker','Hear the welcome message',91.4,27,4,7)+
      button('explore','Explore without saving progress',66.2,39.5,9,13)+
      button('new','I am new',76,39.5,9,13)+
      button('return','I am back',85.7,39.5,9,13)+
      '<label for="lmnSplashCode" class="hidden">Your student code</label>'+
      '<input id="lmnSplashCode" class="lmn-splash-code" type="password" autocomplete="off" maxlength="40" aria-label="Your student code" autocapitalize="characters" spellcheck="false">'+
      button('continue','Continue with student code',66.1,72.8,28.1,8.2)+
      button('back','Back or use name and PIN sign-in',73.7,85.3,13,6.1)+
      '</div>'+
      '<canvas class="lmn-splash-wheel" width="368" height="368" aria-label="Level wheel"></canvas>'+
      '<button type="button" class="lmn-splash-wheel-hit" aria-label="Open your current level" hidden></button>'+
      '<section class="lmn-splash-signed lmn-splash-hidden" aria-label="Signed in"><h2 class="lmn-splash-heading">Welcome back!</h2><p class="lmn-splash-level-text">Finding your level…</p><button type="button" class="lmn-splash-primary" data-splash="enter">Open my level ▶</button><div class="lmn-splash-demo" hidden><button type="button" class="lmn-splash-primary" data-splash="demo-unit-1">Unit 1</button><button type="button" class="lmn-splash-primary" data-splash="demo-unit-2">Unit 2</button></div><button type="button" class="lmn-splash-secondary" data-splash="logout">Sign out</button></section>'+
      '<div class="lmn-splash-status lmn-splash-hidden" role="status" aria-live="polite"></div>';
    stage.appendChild(panel);
    const wheelHit=panel.querySelector('.lmn-splash-wheel-hit');wheelHit.hidden=false;
    panel.addEventListener('click',async event=>{
      const b=event.target.closest('[data-splash]');if(!b||b.disabled)return;
      const action=b.dataset.splash;
      if(action==='home')return;
      if(action==='continue')return login();
      if(action==='return')return panel.querySelector('#lmnSplashCode').focus();
      if(action==='new'){status('Your teacher can give you a new student code.');return;}
      if(action==='explore'){location.href='/?preview=1';return;}
      if(action==='back'){openLoginPanel();return;}
      if(action==='speaker')return playPrompt('welcome',true);
      if(isDemo(currentStudent)&&action==='demo-unit-1')return pickUnit(1);
      if(isDemo(currentStudent)&&action==='demo-unit-2')return pickUnit(2);
      if(action==='enter'&&!isDemo(currentStudent))return pickUnit(lastLevel);
      if(action==='logout')return logout();
    });
    for(const key of ['explore','new','return']){
      panel.querySelector('[data-splash='+key+']').addEventListener('pointerenter',event=>{
        if(!currentStudent&&(event.pointerType==='mouse'||event.pointerType==='pen'))playPrompt(key);
      });
    }
    panel.querySelector('#lmnSplashCode').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();void login();}});
    panel.querySelector('.lmn-splash-language').addEventListener('change',e=>{
      const choice=e.target.value;
      try{localStorage.setItem('lmnLang',choice);}catch{}
      if(typeof currentLang!=='undefined')currentLang=choice;
      status('Language preference saved.');
    });
    wheelHit.addEventListener('click',()=>{if(isDemo(currentStudent))return;if(currentStudent)void pickUnit(lastLevel);else panel.querySelector('#lmnSplashCode').focus();});
    void updateSignedIn();
  }
  async function login(){
    const el=stage.querySelector('#lmnSplashCode');if(!el)return;
    const code=el.value.trim();
    if(!code){status('Enter your student code.');el.focus();return;}
    if(currentStudent){status('You are already signed in.');return;}
    el.value=''; // The server will verify the code; never store it in page markup.
    try{await openCodeSession(code);if(!currentStudent){status(document.getElementById('codeLoginStatus').textContent||'Unable to sign in. Please try again.');el.value=code;}}catch{status('Unable to sign in. Please try again.');}
  }
  const previousRender=renderPicker;
  renderPicker=function(){previousRender();build();};
  const preload=new Image();
  preload.onload=()=>{ready=true;renderPicker();};
  preload.onerror=()=>{console.warn('LMN December splash asset not installed. Existing picker remains unchanged.');};
  preload.src=imagePath;
})();
