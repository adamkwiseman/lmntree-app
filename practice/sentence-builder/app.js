(() => {
'use strict';
const root=document.querySelector('#sentence'), all=document.querySelector('#allLessons'), current=document.querySelector('#currentTitle');
const params=new URLSearchParams(location.search), u=params.get('unit'), l=params.get('lesson');
if(u==='1'&&/^(?:0?[3-9]|1[0-5])$/.test(l)){
 // Earlier lesson pages and bookmarks used the Builder URL for the whole
 // Practice area. Only a deliberate Builder selection should skip the board.
 if(Number(l)>=4&&params.get('view')!=='build'){
   const next=new URL('/unit1-decks/practice.html',location.origin);
   next.search=new URLSearchParams({lesson:String(Number(l)),v:'ink27',review:'1',layout:'storybook-cork1'});
   for(const key of ['lmnLang','preview','from'])if(params.has(key))next.searchParams.set(key,params.get(key));
   if(window.parent!==window&&!next.searchParams.has('from')){
     let demo=false;
     try{demo=parent.LmnDemoFrame?.enabled(window)===true;}catch{}
     next.searchParams.set('from',demo?'demo':'student');
   }
   location.replace(next.href);
   return;
 }
 const start=()=>Number(l)>=5?import('/unit1-decks/arrival/lesson.js?v=ink27'):
   Number(l)===4?import('/unit1-decks/u1l4/lesson.js?v=ink27'):import('/unit1-decks/u1l3/lesson.js?v=ink27');
 if(document.readyState==='complete')void start();
 else document.addEventListener('DOMContentLoaded',start,{once:true});
 return;
}
let lang=params.get('lmnLang');
if(!lang)try{lang=sessionStorage.getItem('lmn.study-language.v1.code')||localStorage.getItem('lmnLang');}catch{}
const node=(name,value,cls)=>{const x=document.createElement(name);if(value)x.textContent=value;if(cls)x.className=cls;return x;};
function localLink(path,more={}){
 const link=new URL(path,location.href);
 for(const [k,v] of Object.entries(more))link.searchParams.set(k,v);
 if(lang)link.searchParams.set('lmnLang',lang);
 return link.href;
}
const existing='/practice/unit-2/lesson-1/build-a-sentence.html';
const href=row=>{
 if(row.existing)return localLink(existing,{v:"ink27"});
 const query={unit:row.unit,lesson:row.lesson,v:"ink27"};
 if(row.unit===1&&row.lesson>=4&&row.lesson<=15){query.view='build';}
 return localLink('./',query);
};
const json=async url=>{const r=await fetch(url);if(!r.ok)throw Error('Practice unavailable');return r.json();};
function showLibrary(catalog){
 const board=node('section',null,'practice-board pc-catalog'),head=node('header',null,'pc-head'),contents=node('div',null,'pc-contents');
 const brand=node('img',null,'pc-brand');brand.src='/unit2-picker/brand-clear.webp';brand.alt='LMN Tree · Grow in English';
 contents.append(node('span','Practice','pc-unit'),node('h1','Sentence Builder'),node('p','Hear the scrambled words. Put them in order. Then say your sentence.'));
 head.append(contents,brand);board.append(head);
 for(const unit of [1,2]){
   const shelf=node('section',null,'pc-shelf'),title=node('h2','Unit '+unit),list=node('ul',null,'pc-grid');
   title.id='pc-unit-'+unit;shelf.setAttribute('aria-labelledby',title.id);
   for(const row of catalog.filter(x=>x.unit===unit)){
     const li=node('li'),a=node('a',null,'pc-card'),tag=node('small','Lesson '+row.lesson,'pc-badge');
     const thumb=node('span',null,'pc-art'),image=node('img');
     image.src='/unit'+unit+'-picker/part-'+row.lesson+'.webp';image.alt='';image.loading='lazy';image.decoding='async';
     image.addEventListener('error',()=>{thumb.hidden=true},{once:true});thumb.append(image);
     a.href=href(row);a.append(thumb,tag,node('span',row.title,'pc-title'));li.append(a);list.append(li);
   }
   shelf.append(title,list);board.append(shelf);
 }
 root.replaceChildren(board);
}
function showLessonPicker(lesson,open){
 const board=node('section',null,'practice-board pc-single'),head=node('header',null,'pc-head'),copy=node('div',null,'pc-contents');
 copy.append(node('span','Unit '+lesson.unit+' · Lesson '+lesson.lesson,'pc-unit'),node('h1','Practice'),node('p',lesson.title));
 head.append(copy);
 const grid=node('div',null,'pc-grid'),tile=node('button',null,'pc-card'),art=node('span',null,'pc-art'),image=node('img');
 tile.type='button';image.alt='';image.src='/unit'+lesson.unit+'-picker/part-'+lesson.lesson+'.webp';
 image.addEventListener('error',()=>art.remove(),{once:true});art.append(image);
 tile.append(art,node('strong','Build a Sentence','pc-title'),node('span','Move the words into order. Then say the sentence.','pc-desc'));
 tile.addEventListener('click',()=>{open();requestAnimationFrame(()=>root.querySelector('button:not([disabled])')?.focus({preventScroll:true}));},{once:true});
 grid.setAttribute('aria-label','Practice activities');grid.append(tile);board.append(head,grid);root.replaceChildren(board);
}
async function start(){
 const index=await json('./catalog.json');
 if(!u&&!l){showLibrary(index);return;}
 if(!/^[12]$/.test(u||'')||!/[1-9]/.test(l||'')||!/^\d{1,2}$/.test(l||''))throw Error();
 const lesson=index.find(row=>row.unit===+u&&row.lesson===+l);
 if(!lesson)throw Error();
 if(lesson.existing){location.replace(href(lesson));return;}
 const key='U'+u+'L'+String(lesson.lesson).padStart(2,'0');
 const [deck,settings]=await Promise.all([json('./decks/'+key+'.json?v='+(key==='U1L01'?'whiteboard1':key==='U1L02'?'lesson-two-whiteboard1':'recast-english-1')),json('./settings.json?v=quick-score1')]);
 if(deck.unit!==lesson.unit||deck.lesson!==lesson.lesson||!Array.isArray(deck.items)||deck.items.length!==6)throw Error();
 const label='UNIT '+lesson.unit+' · LESSON '+lesson.lesson;
 if((key==='U1L01'&&deck.u1l1Whiteboard===true)||(key==='U1L02'&&deck.u1l2Whiteboard===true)){
   document.body.classList.add('sb-u1l1-shell');
   const style=node('link');style.rel='stylesheet';style.href='./lesson-one.css?v=lesson-two-finale1';document.head.append(style);
 }
 current.textContent=lesson.title;document.title=lesson.title+' · Sentence Builder | LMN Tree';
 all.href=localLink('./');all.hidden=false;
 // Keep the existing language choice available to the translated directions.
 if(lang&&!params.get('lmnLang'))try{localStorage.setItem('lmnLang',lang);}catch{}
 const open=()=>mountSentencePlayer(root,{...settings,...deck,label,corkboard:true});
 if(params.get('release')==='demo-access1')showLessonPicker(lesson,open);else open();
}
start().catch(()=>{
 const section=node('section',null,'sb-library'),back=node('a','Choose a lesson');
 back.href=localLink('./');section.append(node('h1','Sentence Builder unavailable'),node('p','Try opening the practice from its lesson again.'),back);root.replaceChildren(section);
});
})();
