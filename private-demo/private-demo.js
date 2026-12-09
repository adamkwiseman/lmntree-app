(() => {
 'use strict';
 // Supplied by the existing LMN app's bootstrap after sign-in is routed here.
 // The injected factory must create an isolated Supabase client using the app's configured public connection.
 const setup=window.LMNPrivateDemoConfig;
 if(!setup||typeof setup.createIsolatedClient!=='function')return;
 const form=document.getElementById('privateDemoLogin'), email=document.getElementById('privateDemoEmail'), pass=document.getElementById('privateDemoPass'), state=document.getElementById('privateDemoStatus');
 const endpointOrigin=typeof setup.speechOrigin==='string'?setup.speechOrigin:'';
 let endpoint;
 try{
   const loc=new URL(endpointOrigin);
   if(loc.origin!==endpointOrigin||loc.protocol!=='https:'||loc.username||loc.password)throw Error();
   endpoint=loc;
 }catch{return;}
 let client,verified=false,epoch=0,demoToken=null;
 const demo=window.LMNRohingyaSharedDemo, demoForm=document.getElementById('sharedTranslatorLogin');
 const demoPin=document.getElementById('sharedTranslatorPin'),demoStatus=document.getElementById('sharedTranslatorStatus');
 async function useDemo(value,run){
   if(!value)return false;
   const r=await fetch(new URL('/v1/access',endpoint),{cache:'no-store',credentials:'omit',
     referrerPolicy:'no-referrer',redirect:'error',headers:{Authorization:'Bearer '+value},signal:AbortSignal.timeout(9000)});
   if(!r.ok||!(await r.json()).teacherPage||run!==epoch)return false;
   demoToken=value;form.hidden=true;demoForm.hidden=true;
   window.dispatchEvent(new Event('lmn:teacher-ready'));
   return true;
 }

 const opts={auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'lmn-rhg-private-demo-v1'}};
 async function permitted(){
   if(!client)return false;
   const c=client,run=epoch;
   const u=await c.auth.getUser();
   if(u.error||!u.data?.user?.id||u.data.user.is_anonymous!==false||client!==c||epoch!==run)return false;
   const allowed=await c.from('lmn_private_demo_v1').select('enabled').maybeSingle();
   return c===client&&epoch===run&&!allowed.error&&allowed.data?.enabled===true;
 }
 async function clear(notify=true){
   epoch++;verified=false;demoToken=null;pass.value='';email.value='';if(demoPin)demoPin.value='';const c=client;client=null;
   if(notify)window.dispatchEvent(new Event('lmn:teacher-signout'));
   if(c)try{await c.auth.signOut({scope:'local'});}catch{}
 }
 window.LMNRohingyaTeacherBridge={
   canTranslate:()=>Promise.resolve(verified||Boolean(demoToken)),
   async translate(text,{signal}={}){
     const run=epoch;
     let token=demoToken;
     if(!token){
       if(!verified||!await permitted()||epoch!==run)throw Error('Translator sign-in required.');
       const s=await client.auth.getSession();
       token=s.error?null:s.data?.session?.access_token;
     }
     if(!token||epoch!==run||signal?.aborted)throw Error('Translator sign-in required.');
     const r=await fetch(new URL('/v1/teacher',endpoint),{method:'POST',redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({text}),signal});
     if(r.status===401&&demoToken&&epoch===run){
       demo?.clear();void clear(true);form.hidden=false;demoForm.hidden=false;
       demoStatus.textContent='Your Demo session ended. Enter the shared PIN again.';
     }
     if(!r.ok||epoch!==run)throw Error('Translation unavailable.');
     const d=await r.json();
     if(typeof d.translation!=='string'||d.translation.length>420)throw Error('No translation.');
     let wav=null;
     if(d.format==='audio/wav'&&typeof d.audio==='string'&&d.audio.length<1_600_000){
       const x=atob(d.audio); const v=Uint8Array.from(x,c=>c.charCodeAt(0));
       if(v.length>44&&x.slice(0,4)==='RIFF'&&x.slice(8,12)==='WAVE')wav=new Blob([v],{type:'audio/wav'});
     }
     return {translation:d.translation,wav};
   }
 };
 form.hidden=false;
 form.onsubmit=async e=>{
   e.preventDefault();const mail=email.value.trim(), secret=pass.value;
   if(!mail||!secret)return;
   const button=form.querySelector('button');button.disabled=true;
   demo?.clear();await clear(false);
   const run=epoch;
   state.textContent='Checking private Demo access…';
   try{
     const c=setup.createIsolatedClient(opts);client=c;
     const signed=await c.auth.signInWithPassword({email:mail,password:secret});
     if(epoch!==run||client!==c){void c.auth.signOut({scope:'local'});return;}
     if(signed.error||!await permitted()||epoch!==run)throw Error();
     verified=true;form.hidden=true;if(demoForm)demoForm.hidden=true;state.textContent='';
     window.dispatchEvent(new Event('lmn:teacher-ready'));
   }catch{
     if(epoch===run){await clear(false);state.textContent='Private Demo access could not be verified.';}
   }finally{button.disabled=false;}
 };
 if(demo&&demoForm){
   demoForm.hidden=false;
   const value=demo.token();
   if(value)void useDemo(value,epoch).catch(()=>{});
   demoForm.onsubmit=async e=>{
     e.preventDefault();const pin=demoPin.value.trim();if(!pin)return;
     const button=demoForm.querySelector('button');
     button.disabled=true;demoPin.value='';demoStatus.textContent='Checking the Demo PIN…';
     await clear(false);
     const run=epoch;
     try{
       if(!await useDemo(await demo.authorize(pin),run))throw Error();
       demoStatus.textContent='';
     }catch{if(epoch===run){demo?.clear();demoStatus.textContent='Could not open with that PIN. Check it, or try again shortly.';}}
     finally{button.disabled=false;}
   };
 }
 document.getElementById('privateDemoLogout')?.addEventListener('click',()=>{demo?.clear();void clear(true);form.hidden=false;if(demoForm)demoForm.hidden=false;});
 window.addEventListener('pagehide',()=>{void clear(false);});
})();
