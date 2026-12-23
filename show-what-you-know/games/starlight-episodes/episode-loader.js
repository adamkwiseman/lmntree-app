(()=>{'use strict';
const query=new URLSearchParams(location.search);
const raw=query.get('episode');
const episode=/^[1-3]$/.test(raw||'')?Number(raw):1;
const embedded=query.get('embed')==='assessment'&&window.parent!==window;
const button=document.getElementById('returnAssessment');
let returned=false;
window.LMNStarlightReturn=()=>{
 if(returned||!embedded)return;returned=true;
 window.parent.postMessage({type:'lmn-interlude-done',game:'starlight',episode},location.origin);
};
if(embedded){button.hidden=false;button.addEventListener('click',window.LMNStarlightReturn);}
const parts=["dragon-v1-part-0.txt","dragon-v1-part-1.txt","dragon-v1-part-2.txt","dragon-v1-part-3.txt"];
Promise.all(parts.map(async name=>{
 const r=await fetch(name,{credentials:'same-origin'});if(!r.ok)throw Error('Game resource unavailable');return r.arrayBuffer();
})).then(buffers=>{
 if(returned)return;
 const blob=new Blob(buffers,{type:'text/javascript'});
 const url=URL.createObjectURL(blob), script=document.createElement('script');
 script.src=url;script.onload=()=>URL.revokeObjectURL(url);
 script.onerror=()=>{URL.revokeObjectURL(url);recover();};document.body.append(script);
}).catch(recover);
function recover(){
 document.getElementById('tag').textContent='Unable to load the adventure';
 document.getElementById('title').textContent='Please try again.';
 document.getElementById('copy').textContent='You can return to the assessment without playing.';
 const go=document.getElementById('go');go.disabled=false;go.textContent=embedded?'Return to assessment':'Reload adventure';go.onclick=embedded?window.LMNStarlightReturn:()=>location.reload();
}
})();