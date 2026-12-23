/* The game routes are fixed; the assessment owns its gate and its English score. */
(function(){
'use strict';
const root='/show-what-you-know/';
const relayLegs=['vancouver','banff','iqaluit'];
const list=Object.freeze([
 Object.freeze({id:'hoops',title:'Hoops',line:'Play basketball in the LMN Tree gym.',photo:'games/hoops/thumbnail.webp',path:'games/hoops/'}),
 Object.freeze({id:'orbit-cup',title:'Orbit Cup',line:'Pass and shoot in the space arena.',photo:'unit-2/lesson-1/previews/orbit-cup.jpg',path:'unit-2/lesson-1/orbit-cup/games/orbit.html?v=keys-faspace1'}),
 Object.freeze({id:'rio-run',title:'Rio Run',line:'Skate downhill through Rio.',photo:'games/rio-run/thumb.webp',path:'games/rio-run/'}),
 Object.freeze({id:'northline-relay',title:'Northline Relay',line:'Race through Vancouver, Banff and the Arctic.',photo:'unit-2/lesson-1/northline-relay/assets/banff.jpg',path:'unit-2/lesson-1/northline-relay/games/'})
]);
const extras=Object.freeze(['galaxy-guardians','mech-dance-off','starlight','lantern-lane','bubble-tea-boulevard'].map((id,i)=>Object.freeze({id,title:['Galaxy Guardians','Mech Dance-Off','The Floor Is Starlight','Lantern Lane','Bubble Tea Boulevard'][i],photo:'games/new-arcade/art/'+id+'-cover.webp',line:'Three episodes'})));
const all=Object.freeze([...list,...extras]);
const latestBy=id=>all.find(g=>g.id===id)||null;
function latestURL(id,round,lang){if(!latestBy(id)||![1,2,3].includes(round))throw Error('Invalid game');if(id==='hoops'||id==='orbit-cup'){const u=url(id,round,lang);if(id==='orbit-cup')u.searchParams.set('v','cup-matches1');return u;}const path=id==='rio-run'?'rio-run-episodes/index.html':id==='northline-relay'?'northline-episodes/index.html':id==='starlight'?'starlight-episodes/index.html':'new-arcade/index.html';const u=new URL(root+'games/'+path,location.origin);if(path==='new-arcade/index.html')u.searchParams.set('game',id);u.searchParams.set('episode',round);u.searchParams.set('embed','assessment');if(typeof lang==='string'&&/^[\w-]{1,20}$/.test(lang))u.searchParams.set('lmnLang',lang);return u;}
function latestEnded(e,frame,id,round){if(id==='hoops'||id==='orbit-cup')return ended(e,frame,id,round);if(!frame?.isConnected||e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.episode!==round)return null;return id==='rio-run'?e.data.type==='lmn-rio-episode-done'?{}:null:e.data.type==='lmn-interlude-done'&&e.data.game===id?{}:null;}
const roster=new Set(['ahmed','toshi','noura','nicole','mei','khaleed','nadia','arjan','marco']);
const by=id=>list.find(g=>g.id===id)||null;
function url(id,round,lang){
 const g=by(id);if(!g||![1,2,3].includes(round))throw new Error('Invalid game or break');
 const u=new URL(root+g.path+(id==='northline-relay'?relayLegs[round-1]+'.html':''),location.origin);
 if(id==='hoops'){u.searchParams.set('embed','assessment');u.searchParams.set('period',round);}
 else if(id==='orbit-cup')u.searchParams.set('match',round);
 else u.searchParams.set('break',round);
 if(typeof lang==='string'&&/^[\w-]{1,20}$/.test(lang))u.searchParams.set('lmnLang',lang);
 return u;
}
function select(onChoose,preferred,choices=list){
 const grid=document.createElement('div');grid.className='lmn-game-options';
 grid.setAttribute('role','group');grid.setAttribute('aria-label','Choose a game');
 for(const g of choices){
  const card=document.createElement('button');card.type='button';card.className='lmn-game-card';
  card.dataset.gameChoice=g.id;
  if(g.id===preferred)card.classList.add('lmn-game-preferred');
  const photo=document.createElement('img');photo.src=root+g.photo;photo.alt='';photo.width=480;photo.height=270;
  photo.decoding='async';const name=document.createElement('strong');name.textContent=g.title;
  const line=document.createElement('span');line.textContent=g.line;
  card.append(photo,name,line);card.addEventListener('click',()=>onChoose(g.id));grid.append(card);
 }
 return grid;
}
const okNumber=n=>Number.isInteger(n)&&n>=0&&n<=1000;
function hoopsState(d){
 if(!okNumber(d.home)||!okNumber(d.away)||![2,5].includes(d.teamSize)||!Array.isArray(d.team)||d.team.length!==d.teamSize||new Set(d.team).size!==d.teamSize||!d.team.every(id=>roster.has(id)))return null;
 return {home:d.home,away:d.away,teamSize:d.teamSize,team:[...d.team]};
}
function carryHoops(frame,period,carry){
 if(!carry)return;
 frame.addEventListener('load',()=>{
  if(frame.isConnected)frame.contentWindow?.postMessage({type:'lmn-hoops-period-init',version:1,period,carry},location.origin);
 });
}
function ended(e,frame,id,round){
 if(!frame?.isConnected||e.origin!==location.origin||e.source!==frame.contentWindow)return null;
 const d=e.data;if(!d||typeof d!=='object')return null;
 if(id==='northline-relay'&&d.type==='lmn-northline-finish'&&d.leg===relayLegs[round-1])return {};
 if(id==='orbit-cup'&&d.type==='lmn-orbit-finish'&&d.match===round)return {};
 if(id==='rio-run'&&d.type==='lmn-rio-run-finish'&&d.breakNumber===round)return {};
 if(id==='hoops'&&d.type==='lmn-hoops-period-complete'&&d.version===1&&d.period===round){
  const carry=hoopsState(d);if(carry)return {carry};
 }
 return null;
}
window.LmnAssessmentGames=Object.freeze({list,by,url,select,carryHoops,ended,all,latestBy,latestURL,latestEnded});
})();
