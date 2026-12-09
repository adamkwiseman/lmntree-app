(() => {
  'use strict';
  const setup = window.LMNPrivateDemoConfig, form=document.querySelector('#ownerRecovery');
  if(!setup || !form) return;
  const $=id=>document.getElementById(id), msg=$('ownerRecoveryStatus');
  const key='lmn-rhg-recover-v1', verifierKey=key+'-code-verifier', ttl=30*60*1000;
  const expiresKey=key+'-expires';
  const memory=new Map();
  const storage={
    getItem(k){
      if(k!==verifierKey)return memory.get(k)??null;
      if(!(Number(localStorage.getItem(expiresKey))>Date.now())){this.removeItem(k);return null;}
      return localStorage.getItem(k);
    },
    setItem(k,v){
      if(k===verifierKey){ localStorage.setItem(k,v);localStorage.setItem(expiresKey,String(Date.now()+ttl)); }
      else memory.set(k,v);
    },
    removeItem(k){
      if(k===verifierKey){localStorage.removeItem(k);localStorage.removeItem(expiresKey);}
      else memory.delete(k);
    }
  };
  const make=()=>setup.createIsolatedClient({auth:{flowType:'pkce',storageKey:key,storage,persistSession:true,autoRefreshToken:false,detectSessionInUrl:false}});
  const url=new URL(location.href), code=url.searchParams.get('code');
  const callback=url.searchParams.get('recovery')==='1', callbackError=url.searchParams.has('error');
  const back=new URL('/?private-demo=rohingya',location.origin);
  const redirect=new URL(back); redirect.searchParams.set('recovery','1');
  const req=$('ownerRecoveryRequest'), set=$('ownerRecoverySet'), login=$('privateDemoLogin');
  let client=null;
  if(!callback){
    $('ownerRecoveryOpen').hidden=false;
    $('ownerRecoveryOpen').onclick=()=>{
      login.hidden=true; form.hidden=false; req.hidden=false; $('ownerRecoveryEmail').focus();
    };
    req.onsubmit=async e=>{
      e.preventDefault();
      const button=req.querySelector('button'); button.disabled=true;
      try{
        const c=make(), address=$('ownerRecoveryEmail').value.trim();
        const {error}=await c.auth.resetPasswordForEmail(address,{redirectTo:redirect.href});
        $('ownerRecoveryEmail').value='';
        if(error)throw Error();
        msg.textContent='If the email is eligible, a reset link will arrive. Open it in this same browser.';
      }catch{msg.textContent='Could not request a reset right now. Please wait a minute and try again.';}
      finally{button.disabled=false;}
    };
    return;
  }
  // Remove the one-time code from the visible URL before rendering password fields.
  history.replaceState(null,'',redirect.pathname+redirect.search);
  $('gateText').hidden=true; form.hidden=false; login.hidden=true;
  msg.textContent='Checking the reset link…';
  const rejected=()=>{msg.textContent='This reset link could not be used. Go back and request a new one in this browser.';};
  if(!code||callbackError||!/^[A-Za-z0-9_-]{20,100}$/.test(code)){rejected();return;}
  void(async()=>{
    try{
      const c=make(), exchanged=await c.auth.exchangeCodeForSession(code);
      storage.removeItem(verifierKey);
      if(exchanged.error)throw Error();
      const u=await c.auth.getUser();
      const row=await c.from('lmn_private_demo_v1').select('enabled').maybeSingle();
      if(u.error||u.data?.user?.is_anonymous!==false||row.error||row.data?.enabled!==true){
        await c.auth.signOut({scope:'local'});throw Error();
      }
      client=c;set.hidden=false;msg.textContent='Choose a new password.';
    }catch{rejected();}
  })();
  set.onsubmit=async e=>{
    e.preventDefault();
    if(!client)return;
    const password=$('ownerNewPassword'), confirm=$('ownerConfirmPassword');
    if(password.value!==confirm.value){ msg.textContent='The passwords do not match.';return; }
    const button=set.querySelector('button'); button.disabled=true;
    try{
      const {error}=await client.auth.updateUser({password:password.value});
      if(error)throw Error();
      password.value='';confirm.value=''; set.hidden=true;
      try{await client.auth.signOut({scope:'local'});}catch{}
      client=null;msg.textContent='Password updated. Return to Private Demo to sign in.';
    }catch{msg.textContent='Password not updated. Try a longer, unique password or request a fresh link.';}
    finally{button.disabled=false;}
  };
})();
