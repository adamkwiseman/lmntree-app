(() => {
"use strict";
const rawEpisode=Number(new URLSearchParams(location.search).get("episode"));
const EP=Number.isInteger(rawEpisode)&&rawEpisode>=1&&rawEpisode<=3?rawEpisode:1;
window.NORTHLINE_EPISODE=EP;
document.querySelector("#legPick").value=String(EP-1);
const stages=[["Vancouver Harbour","British Columbia"],["Banff","Alberta"],["Iqaluit","Nunavut"]];
document.querySelector("#place").textContent=stages[EP-1][0];
document.querySelector("#where").textContent="Leg "+EP+" / 3 · "+stages[EP-1][1];
document.querySelector("#vehicle").textContent=["Seaplane","Rally car","Dog sled"][EP-1];
let sent=false,timer;
window.NORTHLINE_RETURN=()=>{
 if(sent)return;
 sent=true;clearTimeout(timer);
 if(window.parent!==window)parent.postMessage({type:"lmn-interlude-done",game:"northline-relay",episode:EP},location.origin);
 else location.assign("../../lesson-assessments/?unit=2&lesson=8");
};
window.NORTHLINE_COMPLETE=()=>{
 if(window.parent!==window&&!sent)timer=setTimeout(window.NORTHLINE_RETURN,2300);
};
document.querySelector("#returnAssessment").addEventListener("click",window.NORTHLINE_RETURN);
async function checkedFetch(path){const result=await fetch(path);if(!result.ok)throw Error("Could not load "+path);return result;}
function dataURL(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);});}
async function launch(){
 const [worldParts,textureBuf,engineBytes]=await Promise.all([
  Promise.all(["world-00.bin", "world-01.bin", "world-02.bin", "world-03.bin", "world-04.bin", "world-05.bin", "world-06.bin"].map(async path=>(await checkedFetch(path)).arrayBuffer())),
  checkedFetch("textures.bin").then(result=>result.arrayBuffer()),
  checkedFetch("engine.js.gz").then(result=>result.blob())
 ]);
 const assets={world:URL.createObjectURL(new Blob(worldParts,{type:"application/gzip"}))};
 await Promise.all(Object.entries({"water":{"s":0,"n":30844,"mime":"image/webp"},"rock":{"s":30844,"n":74646,"mime":"image/webp"},"snow":{"s":105490,"n":36796,"mime":"image/webp"},"forest":{"s":142286,"n":85622,"mime":"image/webp"},"spruce0":{"s":227908,"n":99252,"mime":"image/webp"},"spruce1":{"s":327160,"n":99270,"mime":"image/webp"},"spruce2":{"s":426430,"n":72204,"mime":"image/webp"},"coast":{"s":498634,"n":250246,"mime":"image/webp"},"high":{"s":748880,"n":288612,"mime":"image/webp"},"arctic":{"s":1037492,"n":129008,"mime":"image/webp"},"lightprobe":{"s":1166500,"n":17231,"mime":"application/octet-stream"}}).map(async ([key,entry])=>{
  if(entry.s<0||entry.n<1||entry.s+entry.n>textureBuf.byteLength)throw Error("Invalid texture index");
  assets[key]=await dataURL(new Blob([textureBuf.slice(entry.s,entry.s+entry.n)],{type:entry.mime}));
 }));
 window.NORTHLINE_ASSETS=assets;
 const code=await new Response(engineBytes.stream().pipeThrough(new DecompressionStream("gzip"))).blob();
 const source=URL.createObjectURL(new Blob([code],{type:"text/javascript"}));
 const script=document.createElement("script");script.src=source;
 script.onload=()=>URL.revokeObjectURL(source);script.onerror=()=>{URL.revokeObjectURL(source);failed();};
 document.body.appendChild(script);
}
function failed(){
 document.querySelector("#kicker").textContent="3D GRAPHICS UNAVAILABLE";
 document.querySelector("#title").textContent="The course didn’t start.";
 document.querySelector("#brief").textContent="You can return to the assessment at any time.";
 document.querySelector("#detail").textContent="Try reloading in Chrome with graphics acceleration enabled.";
 const go=document.querySelector("#go");go.textContent="Reload";go.disabled=false;go.onclick=()=>location.reload();
}
launch().catch(err=>{console.error(err);failed();});
})();
