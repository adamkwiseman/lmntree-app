(()=>{const W=360,H=210;
const rect=(x,y,w,h,f,r=0,s='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="3"/>';
const oc=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
const el=(x,y,a,b,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>';
const path=(d,f,s='none',w=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const txt=(x,y,label,n=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+n+'" fill="#142336" font-weight="850" font-family="system-ui">'+label+'</text>';
const group=(x,y,k,v)=>'<g transform="translate('+x+','+y+') scale('+k+')">'+v+'</g>';
const arrow=(x,y,rot=0)=>'<g transform="translate('+x+','+y+') rotate('+rot+')">'+path('M-22 0h32m-8 -8l8 8 -8 8','none','#1d6a7d',4)+'</g>';
const colors={a:['#c78751','#22242b','#ea772c'],n:['#a87250','#32262b','#808151'],y:['#ca8b58','#38262b','#d976a1'],j:['#e4ae7e','#443148','#3778aa'],m:['#a36c4b','#322b32','#7e477b'],f:['#d09876','#482d39','#285c78'],b:['#a36547','#1e2330','#685aba'],g:['#e1a574','#24293f','#51a988']};
function person(who,x,y,k=1,pose='',orient=1){const [skin,hair,top]=colors[who];let arm=pose==='wave'?path('M16 58l16-15 5-14','none',skin,9):pose==='point'?path('M16 56l23-8 12-3','none',skin,8):pose==='face'?path('M16 60l15-15 -18-14 M-16 60l-12-15 16-14','none',skin,8):path('M18 56l7 21 M-18 56l-7 21','none',top,9);
let eyes=pose==='closed'?path('M-8 25h5 M5 25h5','none','#302634',2):oc(-6,pose==='down'?29:pose==='up'?22:25,1.9,'#252635')+oc(7,pose==='down'?29:pose==='up'?22:25,1.9,'#252635');
let legs=pose==='sit'?path('M-10 82l3 13 13 9M9 82l10 13 15 8','none','#233649',11):pose==='walk'?path('M-10 82l-10 29M9 82l11 29','none','#24354a',11):path('M-9 82l-2 30M9 82l2 30','none','#24354a',11);
const figure=el(1,115,26,5,'#182e4527')+legs+path('M-15 86L-20 54Q-16 42 0 42Q16 43 20 54L15 86Z',top,'#263744',2)+arm+rect(-5,33,10,13,skin,2)+el(0,22,16,19,skin)+path('M-17 24Q-22 0 0 1Q20 1 17 23L10 15L4 17L0 12L-10 17L-15 27Z',hair)+eyes+(pose==='sad'?path('M-4 35q4-4 8 0','none','#713c50',1.5)+oc(11,32,2,'#74cee5'):path('M-3 33q3 3 7 0','none','#774753',1.5));
return '<g transform="translate('+x+' '+y+') scale('+(k*orient)+' '+k+')">'+figure+'</g>';}
const bg=(sky='#cfe7f3',floor='#8db6a0')=>rect(0,0,W,H,sky)+rect(0,144,W,66,floor);
const seat=(x,y,k=1)=>group(x,y,k,path('M0 0Q-12 -10 -30 -3L-39 4L-31 72H15L11 9Z','#638eb7','#284f72',3)+path('M-30 69H20Q31 69 31 84H-30Z','#4e83aa','#284f72',3)+path('M-24 83v16M22 83v16','none','#405977',4)+rect(-41,48,10,28,'#698ba7',4));
const door=(x,y,k=1,open=false)=>group(x,y,k,rect(-8,-6,72,118,'#e4d6b2',3)+rect(0,0,55,108,open?'#203e4b':'#3e7b67',2,'#294f56')+(open?path('M0 0l38 15v83l-38 10Z','#43846b','#254b51'):rect(10,10,35,45,'#badfeb',2))+oc(open?26:44,68,3,'#f5d886'));
const building=(side=0)=>{let s=bg('#cbe5f0','#84ad95');if(side===3)return bg('#efdfb9','#97acb3')+rect(0,18,360,121,'#f4e4c5')+door(146,50,1.2,true)+rect(29,42,72,75,'#a9d3df',3)+rect(265,60,70,44,'#f4cb6a',5);
s+=rect(20,33,320,117,side===1?'#aa6b56':'#b97861',2)+rect(15,26,330,13,'#714f5d',3)+rect(26,47,308,7,'#e3a081',3);
for(const x of [40,86,226,275])s+=rect(x,61,38,48,'#88b8c2',4,'#544b58')+path('M'+(x+19)+' 65v40','none','#d6ebdd',2);
if(side===0)s+=door(147,68,.79,true)+path('M141 151h71l31 59H114Z','#d6d0b9');
if(side===1)s+=rect(126,63,74,54,'#a0b9b4',2)+path('M239 148l23-35 24 35Z','#e7a952','#754d55')+path('M275 132q14 41 54 34','none','#6bbec2',10);
if(side===2)s+=rect(141,58,66,45,'#90aeb6',3)+path('M27 166h117m-115-14v32m18-32v32m18-32v32m18-32v32m18-32v32m18-32v32','none','#375566',3);
return s;};
const school=(side=0)=>side<2&&ART[side?'back':'front']?'<image href="assets/'+ART[side?'back':'front']+'" x="0" y="0" width="360" height="210" preserveAspectRatio="xMidYMid slice"/>':building(side);
const plane=()=>bg('#dbe8ec','#a8bbcc')+rect(0,7,360,19,'#7691ac')+rect(15,38,100,63,'#7a9bb3',15)+rect(22,44,86,49,'#96d5ee',12)+el(47,85,36,8,'#d8efe8')+rect(251,38,88,63,'#7a9bb3',15)+rect(258,44,74,49,'#96d5ee',12)+el(284,83,30,7,'#d6eee8');
function cloth(x,y,f){return rect(x,y,41,30,f,5,'#5c667a')+path('M'+(x+5)+' '+(y+8)+'h31','none','#fff8',2)}
function bag(x,y,k=1){return group(x,y,k,rect(-22,0,44,48,'#333e51',10,'#172a39')+rect(-15,26,30,16,'#46647c',5)+path('M-8 2Q-8 -13 8 -13L8 2','none','#172a39',4));}
function glass(x,y,f='#b8ecfb'){return path('M'+x+' '+y+'l4 22h15l4-22Z',f,'#3d7589',2);}
function clock(x,y,k=1){let s=oc(0,0,60,'#204655')+oc(0,0,53,'#fffbeb');for(let i=1;i<=12;i++){let r=(i/12)*Math.PI*2;s+=txt(Math.sin(r)*42,-Math.cos(r)*42+4,String(i),11);}return group(x,y,k,s+path('M-25 0H0V-34','none','#25384b',5)+oc(0,0,4,'#bf6340'))}
function basin(){return bg('#d8e9ec','#a0bac6')+rect(25,29,89,78,'#9ac5d4',5,'#537187')+rect(208,22,102,83,'#b4d7e0',8,'#6d97a8')+rect(101,151,162,17,'#f7f8ec',7,'#537485')+el(180,148,44,10,'#a7c9d3')+path('M210 145v-21q0-10-12-10h-8','none','#557784',5);}
const brush=(x,y,fl='#44b2a9')=>path('M'+x+' '+y+'l25 13','none',fl,5)+rect(x-1,y-2,9,7,'#e9f3f1',2);
function bath(style){let s=basin()+person('y',180,75,.76,style==='face'?'face':style==='brush'?'point':'');
if(style==='face')s+=oc(169,99,4,'#58bfdc')+oc(191,101,4,'#58bfdc')+oc(175,112,2.8,'#69b9ed')+path('M165 102l-14-11m42 11 13-11','none','#54b7d9',3);
if(style==='brush')s+=brush(181,100,'#4c9fb7');
if(style==='dry')s+=cloth(173,122,'#f4deb2');
if(style==='hair')s+=brush(192,79,'#cf9c4c');
if(style==='pour')s+=glass(211,123)+path('M223 105l-5 14','none','#59a8d5',4)+rect(227,88,17,28,'#75b4c9',4);
return s;}
function schedule(place){let s=bg('#858eb1','#7f8e96')+rect(18,21,324,164,'#f7f0de',10,'#5d5b80')+rect(38,49,119,111,'#eae2d4',8)+rect(199,49,122,111,'#ddf0df',8)+arrow(178,108)+txt(99,76,'TODAY',14)+txt(260,76,'NEXT DAY',14);
const icon=(kind,x)=>kind==='school'?rect(x-34,104,68,34,'#a86459',3)+path('M'+(x-36)+' 105l36-20 36 20Z','#68596e')+rect(x-8,115,16,23,'#5a8c78',2):kind==='store'?rect(x-34,104,68,34,'#dda655',3)+path('M'+(x-37)+' 110h74l-7-15h-60Z','#c46d7d')+rect(x-10,114,20,24,'#526e87',3):path('M'+(x-31)+' 118l25-4 10-19 6 3-3 15 24 4-2 6-24-1-8 10-6-2 5-9-26 3Z','#4c789a');
return s+(place==='today'?icon('school',98)+bag(260,111,.4):bag(99,111,.4)+icon(place,260));}
function arr(id,i){let s='';switch(id){
case 'A01':s=bg('#d1e9f6','#a3afad')+rect(0,137,360,46,'#586b78')+path('M0 161h360','none','#f6dfa4',3)+rect(29,67,164,66,'#8eaaa9',6,'#4d6373')+rect(45,79,137,22,'#c8e9f4',3)+rect(222,38,35,94,'#718397',4)+rect(209,41,61,29,'#8cc2d6',3,'#3f5d71')+path('M241 126l40-7 14-25 8 2-6 22 36 6-4 8-35-2-14 13-7-2 8-11-35 5Z','#f1f2e4','#658597');break;
case 'A02':s=bg('#f3eee0','#e7dac2')+el(180,131,123,36,'#dacbb1')+path('M92 135q24-38 64-28l62 3q45 0 56 29l-40 23-119-2Z','#c98d67','#a66b51',2)+path('M166 109h83v9h-15v8h-9v-7h-59Z','#d4ac54','#63533b')+oc(149,114,22,'#d4ac54')+oc(149,114,10,'#b7785a');break;
case 'A03':s=bg('#f4efe4','#f4efe4')+rect(62,35,236,140,'#d32d3d',13,'#943043');break;
case 'A04':s=bg('#f7f4e9','#f7f4e9')+el(183,174,77,13,'#d9d0b9')+path('M180 76Q118 43 112 102q-3 53 45 66 14 5 25-7 12 12 31 3 47-18 41-68-7-48-74-20Z','#ce3b4b','#7b2a3d',4)+path('M182 78q-3-27 12-35','none','#66453b',7)+path('M186 57q14-28 43-15-13 20-43 15Z','#438c70','#356453',2)+el(146,105,11,20,'#ec6170');break;
case 'A07':s=plane()+seat(181,51,1.45);break;
case 'A08':s=bg('#ecdfc9','#c8bda5')+door(145,23,1.48);break;
case 'A10':s=building()+person('j',180,63,1.16,'wave')+person('g',104,98,.82)+person('b',253,101,.84);break;
case 'B01':case 'B02':s=plane()+seat(88,79,.96)+person('y',91,89,.77,id==='B01'?'point':'sit')+person('f',270,62,1.11,'point',-1)+rect(145,118,87,9,'#c3b491',3)+glass(156,94)+glass(203,94,'#f0ba56');if(id==='B01')s+=arrow(130,104);break;
case 'B03':s=bg('#f1dfc6','#aeb79c')+path('M15 163l62-101h207l63 101Z','#966f57','#654a45',3);for(const [x,y] of [[130,96],[224,96],[104,137],[253,137]])s+=el(x,y,29,14,'#faf4de')+el(x,y,23,10,'#b9d8d8')+el(x,y,20,8,'#faf6e8');break;
case 'B04':s=bg('#d6e4c1','#a5b7ac')+rect(14,38,120,98,'#496b68',4)+rect(168,122,171,66,'#b99475',5)+rect(233,90,45,29,'#57708a',4)+person('a',96,76,1,'point')+person('f',292,43,.92,'',-1)+rect(140,93,58,31,'#fbdf9c',5)+txt(170,118,'$',23);break;
case 'B05':s=plane()+rect(210,32,112,70,'#668da3',12)+rect(219,40,95,56,'#99bfd1',10)+rect(254,66,34,25,'#aa8479',2)+seat(160,68,1.1)+person('y',164,72,1.05,'sad');break;
case 'B06':s=building()+person('n',111,89,.96,'wave')+person('a',255,92,.94,'walk')+arrow(174,123);break;
case 'B12':s=building()+oc(61,39,20,'#ffd174')+clock(292,69,.55)+person('j',181,55,1.22,'wave')+person('a',102,103,.82)+person('n',258,103,.82,'',-1);break;
case 'B16':s=building()+person('n',99,85,.95,'point')+rect(153,75,169,74,'#f7ead0',10,'#56877c');for(let a=0;a<5;a++)s+=rect(165+a*29,99,19,23,'#56aaa1',4);break;
case 'B17':s=bg('#dfebec','#d5e0dc')+clock(180,106,1.49);break;
case 'C01':s=plane()+seat(129,66,1.13)+seat(253,66,1.13)+person('a',113,67,.9,'sit')+person('y',236,71,.87,'sit');for(const x of [111,234]){if(!i)s+=rect(x-23,129,45,8,'#282e42',3)+rect(x-6,126,13,14,'#e6d3a8',2);if(i===1)s+=bag(x,167,.53);if(i===2)s+=rect(x-20,125,60,16,'#deb889',3,'#866a60');if(i===3)s+=arrow(x+27,104,-20);}break;
case 'C02':s=plane()+seat(177,66,1.16)+person('a',151,67,1.04,['down','up','','closed'][i]);if(i!==3)s+=arrow(196,i===0?119:i===1?61:89,i===0?53:i===1?-53:0);break;
case 'C03':s=plane()+seat(95,66,.98)+seat(196,66,.98)+seat(297,66,.98);for(const [j,w] of ['a','y','m'].entries())if(!i||i-1===j)s+=person(w,80+j*101,70,j===2?1.02:.88,'sit');break;
case 'C04':s=bath(['face','brush','dry','hair'][i]);break;
case 'C05':s=bath(['brush','face','hair','pour'][i]);break;
case 'C06':s=schedule(['school','today','store','plane'][i]);break;
case 'C07':if(i<2){s=bg(i?'#e6e0b8':'#6b789d','#9d8c95')+rect(248,28,76,69,i?'#b6daea':'#354a74',4,'#728596')+oc(286,58,16,i?'#ffc656':'#fff1bc')+(i?'':oc(294,53,13,'#354a74'))+rect(62,122,207,60,'#a38989',7,'#634f69')+rect(73,112,130,23,'#eee1b1',8);s+=person('y',i?233:137,i?80:83,.77,'wave');if(!i)s+=rect(108,126,140,48,'#8a85ba',8); }else{s=building(i===2?0:1)+person('y',138,92,.83,'wave')+person('g',250,99,.83,'walk');}break;
case 'C08':s=building()+person('a',100,86,1,i===0||i===2?'walk':'',i===2?-1:1)+person('n',236,85,1,i===0?'point':i===3?'':'wave',i===3?1:-1);if(i===0)s+=arrow(161,152);else if(i===2)s+=arrow(60,153,180)+arrow(291,151);else if(i===3)s+=rect(81,184,184,5,'#ead7a2',2);break;
case 'C09':{s=building()+person('j',301,68,1,'point',-1);const sets=[[[49,87],[112,87],[175,87],[237,87]],[[102,69],[156,95],[212,70],[158,47]],[[51,105],[116,108],[186,116],[237,110]],[[57,61],[130,108],[194,69],[246,118]]];if(i===2)for(const [x,y] of sets[i])s+=rect(x-22,y+65,49,7,'#9a6f55',3);for(const [j,[x,y]] of sets[i].entries())s+=person(['a','n','b','g'][j],x,y,.67,i===2?'sit':i===3?'walk':'');break;}
case 'C10':s=building(i===2?0:1)+person('a',[96,177,160,294][i],[96,95,96,98][i],.93,i?'walk':'')+person('n',235,83,.92,i===0?'wave':'walk',i===0?-1:1);if(i===0)s+=el(97,207,32,3,'#f2cc64');else if(i===1||i===3)s+=arrow(i===1?194:326,165);break;
case 'C11':s=building()+door(145,64,.85,i!==1)+person('j',223,68,1,'wave',-1)+person('a',i===3?267:130,95,.82,i===1?'':'walk')+person('n',i===3?315:75,104,.78,i===1?'':'walk');if(i!==1)s+=arrow(i===3?298:153,171,i===2?164:i===3?0:-50);break;
case 'C12':case 'C13':{const side=(id==='C12'?[0,1,2,3]:[1,0,2,3])[i];s=school(side)+person(id==='C12'?'a':'n',side===1?112:193,100,.91);break;}
}return s||building();}
const alt={C01:['Seat belts fastened','Bags under seats','Trays open','Pointing at windows'],C02:['Looking down','Looking up','Looking ahead','Eyes closed'],C03:['Three people sharing a row','A boy alone','A girl alone','An adult alone'],C04:['Water on cheeks','Toothbrush near mouth','Towel around hands','Brush in hair'],C05:['Toothbrush near mouth','Water on cheeks','Brush in hair','Water poured into cup'],C06:['School in next day square','School in today square','Store in next day square','Airport in next day square'],C07:['In bed at night','Beside bed in the morning','At the school entrance in daylight','At a playground in daylight'],C08:['Two people walk in the same direction','One stays while the other signals','Two people walk in opposite directions','Two people stand in a queue'],C09:['Students in a straight line','Students in a circle','Students on benches','Students scattered'],C10:['One child stays on a spot','One child follows another','A child crosses the doorway','A child runs toward the playground'],C11:['Children entering through the doorway','Children outside a closed door','Children walking out','Children walking past'],C12:['By the school’s main entrance','In the rear schoolyard','At the side wall','Inside the entrance'],C13:['In the rear schoolyard','By the school’s main entrance','At the side wall','Inside the entrance']};
window.illustrate=(id,i=0)=>{const k=id.startsWith('C')?id+'-'+i:id;return ART[k]?'<img src="assets/'+ART[k]+'" alt="" draggable="false">':'<svg viewBox="0 0 360 210" aria-hidden="true" focusable="false">'+arr(id,i)+'</svg>';};
window.sceneDescription=(id,i)=>alt[id]?.[i]||'Picture '+(i+1);
})();
