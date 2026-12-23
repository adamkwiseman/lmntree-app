// Each edition uses the same six visual cues. Titles, rounds and recorded answers stay in the lesson pack.
const marks = [
 '<path d="M5 17v-4a11 11 0 0 1 22 0v4"/><rect x="3" y="14" width="7" height="12" rx="3"/><rect x="22" y="14" width="7" height="12" rx="3"/><path d="M14 17v4m4-7v10"/>',
 '<path d="M4 17h3m4-6v12m5-18v22m5-16v12m4-6h3"/><path d="m22 5 3-3m1 7 4-1"/>',
 '<circle cx="16" cy="16" r="10"/><path d="M16 2v8m0 12v8M2 16h8m12 0h8"/><circle cx="16" cy="16" r="1"/>',
 '<path d="M19 16H11l-6 5v-5Q2 16 2 12V8q0-4 4-4h13q4 0 4 4v4q0 4-4 4ZM12 21q0 3 4 3h6l5 5v-5q3 0 3-4v-5q0-3-3-3M8 10h8"/>',
 '<path d="M4 27V6h7a5 5 0 1 0 10 0h7v21h-7a5 5 0 1 0-10 0Z"/>',
 '<path d="M3 27h26V17H3Zm13-10v10M9 17V7h14v10"/>'
];
export function inkPanel(root,order){
 const title=root.querySelector('.panel h1');
 if(!title||!marks[order])return;
 root.dataset.edition=order;
 title.insertAdjacentHTML('afterbegin','<i aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">'+marks[order]+'</svg></i>');
}
// Reuse the existing Miss Jackson recording and the exact line in the spoken translation catalog.
// Preserve the bespoke food and drink recordings and the separate scene-finding prompt.
export function assignCue(activities,clips,models) {
 for(const a of activities){
  if(a.type!=='picture'||a.dir!=='findDir')continue;
  a.dir='listenMatch';
  clips[a.dir]={id:'listenMatch',key:a.dir,text:'Listen to the English. Choose the picture that matches.'};
  models.listenMatch='/show-what-you-know/lesson-assessments/assets/voices/en/miss-jackson/listen-and-choose.mp3';
 }
}
