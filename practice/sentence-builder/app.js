(() => {
'use strict';
const root=document.querySelector('#sentence'), all=document.querySelector('#allLessons'), current=document.querySelector('#currentTitle');
const params=new URLSearchParams(location.search), u=params.get('unit'), l=params.get('lesson');
let lang=params.get('lmnLang');
if(!lang)try{lang=localStorage.getItem('lmnLang');}catch{}
const node=(name,value,cls)=>{const x=document.createElement(name);if(value)x.textContent=value;if(cls)x.className=cls;return x;};
function localLink(path,more={}){
 const link=new URL(path,location.href);
 for(const [k,v] of Object.entries(more))link.searchParams.set(k,v);
 if(lang)link.searchParams.set('lmnLang',lang);
 return link.href;
}
const existing='/practice/unit-2/lesson-1/build-a-sentence.html';
const href=row=>row.existing?localLink(existing):localLink('./',{unit:row.unit,lesson:row.lesson});
const json=async url=>{const r=await fetch(url);if(!r.ok)throw Error('Practice unavailable');return r.json();};
function showLibrary(catalog){
 const panel=node('section',null,'sb-library');panel.append(node('h1','Sentence Builder'),node('p','Hear the scrambled words. Put them in order. Then say your sentence.'));
 for(const unit of [1,2]){
  const list=node('ul');
  for(const row of catalog.filter(x=>x.unit===unit)){
   const li=node('li'),link=node('a',row.title);
   const tag=node('small','Lesson '+row.lesson);link.prepend(tag);link.href=href(row);li.append(link);list.append(li);
  }
  panel.append(node('h2','Unit '+unit),list);
 }
 root.replaceChildren(panel);
}
async function start(){
 const index=await json('./catalog.json');
 if(!u&&!l){showLibrary(index);return;}
 if(!/^[12]$/.test(u||'')||!/[1-9]/.test(l||'')||!/^\d{1,2}$/.test(l||''))throw Error();
 const lesson=index.find(row=>row.unit===+u&&row.lesson===+l);
 if(!lesson)throw Error();
 if(lesson.existing){location.replace(href(lesson));return;}
 const key='U'+u+'L'+String(lesson.lesson).padStart(2,'0');
 const [deck,settings]=await Promise.all([json('./decks/'+key+'.json?v=recast-english-1'),json('./settings.json?v=record-demo')]);
 if(deck.unit!==lesson.unit||deck.lesson!==lesson.lesson||!Array.isArray(deck.items)||deck.items.length!==6)throw Error();
 const label='UNIT '+lesson.unit+' · LESSON '+lesson.lesson;
 current.textContent=lesson.title;document.title=lesson.title+' · Sentence Builder | LMN Tree';
 all.href=localLink('./');all.hidden=false;
 // Keep the existing language choice available to the translated directions.
 if(lang&&!params.get('lmnLang'))try{localStorage.setItem('lmnLang',lang);}catch{}
 mountSentencePlayer(root,{...settings,...deck,label,corkboard:true});
}
start().catch(()=>{
 const section=node('section',null,'sb-library'),back=node('a','Choose a lesson');
 back.href=localLink('./');section.append(node('h1','Sentence Builder unavailable'),node('p','Try opening the practice from its lesson again.'),back);root.replaceChildren(section);
});
})();
