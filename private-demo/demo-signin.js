(() => {
  'use strict';
  const key='lmn.rohingya.shared-demo.grant.v1';
  const origin='https://lmn-rohingya-private-demo-ow3pies2la-nn.a.run.app';
  const valid=t=>typeof t==='string' && /^demo1\.[A-Za-z0-9_-]{43}$/.test(t);
  let attempt=0;
  const token=()=>{
    try{
      const {value,until}=JSON.parse(sessionStorage.getItem(key)||'{}');
      return valid(value)&&Number.isFinite(until)&&until>Date.now()?value:null;
    }catch{return null;}
  };
  const clear=()=>{attempt++;try{sessionStorage.removeItem(key);}catch{}};
  const authorize=async(pin)=>{
    clear();const ticket=attempt;
    const r=await fetch(origin+'/v1/demo-session',{method:'POST',redirect:'error',credentials:'omit',
      cache:'no-store',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({pin}),signal:AbortSignal.timeout(20000)});
    if(!r.ok||ticket!==attempt)return null;
    const d=await r.json();
    if(ticket!==attempt||!valid(d.token)||d.expiresIn!==1200)return null;
    try{sessionStorage.setItem(key,JSON.stringify({value:d.token,until:Date.now()+1195000}));}catch{}
    return d.token;
  };
  window.LMNRohingyaSharedDemo=Object.freeze({token,clear,authorize});
})();
