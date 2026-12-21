const mapped=Object.freeze({
 alphabet:['alphabet-sort'], 'letter-sounds-a-d':['initial-sounds','a-d'],
 'letter-sounds-e-h':['initial-sounds','e-h'], 'letter-sounds-i-m':['initial-sounds','i-m'],
 numbers:['find-your-seat'], 'this-is':['find-missing-word'], 'people-and-things':['find-it-on-the-plane']
});
export function lessonOnePracticeURL(lesson,deck,activity,base=location.href){
 if(Number(lesson)!==1||!Object.hasOwn(mapped,deck)||!/^(?:1)?$/.test(String(activity??'')))return null;
 const [view,group]=mapped[deck],launch=new URL(base);
 const url=new URL('/unit1-decks/u1l1-practice/'+view+'.html',launch.origin);
 url.searchParams.set('lesson','1');
 if(group)url.searchParams.set('group',group);
 const from=launch.searchParams.get('from');
 if(['student','demo'].includes(from))url.searchParams.set('from',from);
 const lang=launch.searchParams.get('lmnLang');
 if(lang&&/^[a-zA-Z]{2,8}(?:[-_][a-zA-Z0-9]{1,8}){0,5}$/.test(lang))url.searchParams.set('lmnLang',lang);
 return url.href;
}
