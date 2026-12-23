'use strict';
const G={};
(()=>{
const PI=Math.PI,T=2*PI,clamp=(x,a,b)=>Math.min(Math.max(a,x),b),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],mix=(x,y,r)=>x+(y-x)*r,ease=t=>t*t*(3-2*t);
const ice='#7efff2',sun='#ffdd68',rose='#ff739c',navy='#091433',glass='#071733ed',rim='#70b5ce91',white='#fafcff';
function pen({c,box,txt,tone}){
 function place(x,y,r,s,draw){c.save();c.translate(x,y);if(r)c.rotate(r);if(s!==1)c.scale(s,s);draw();c.restore()}
 function grad(y,h,...a){const g=c.createLinearGradient(0,y,0,y+h);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
 function paint(f,l,w=2){if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke()}}
 function circle(x,y,r,f,l,w,ry=r){c.beginPath();c.ellipse(x,y,r,ry,0,0,T);paint(f,l,w)}
 function path(a,f,l,w,closed=true){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(closed)c.closePath();paint(f,l,w)}
 function line(a,l,w=2){path(a,null,l,w,false)}
 function star(x,y,r,f,l,w=2,n=5){let a=[];for(let i=0;i<2*n;i++){const an=i*PI/n-PI/2,b=i%2?r*.52:r;a.push(x+Math.cos(an)*b,y+Math.sin(an)*b)}path(a,f,l,w)}
 function light(x,y,r,f){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,'transparent');circle(x,y,r,g)}
 let bits=[],notes=[];
 function spark(x,y,col,n=15,s=1){for(let i=0;i<n;i++){const a=rnd(0,T),v=rnd(54,220)*s;bits.push({x,y,vx:v*Math.cos(a),vy:v*Math.sin(a),col:pick([col,col,white]),a:rnd(.33,.8),r:rnd(2,6)*s,t:0})}}
 function label(x,y,str,col=ice){notes.push({t:0,x:clamp(x,112,888),y:clamp(y,115,469),str,col})}
 function fx(dt){
  c.save();for(const b of bits){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=95*dt;c.globalAlpha=clamp(1-b.t/b.a,0,1);if(b.r>=4)star(b.x,b.y,b.r,b.col,null,1,4);else circle(b.x,b.y,b.r,b.col)}
  for(const a of notes){a.t+=dt;c.globalAlpha=clamp((1.16-a.t)*3,0,1);const y=a.y-a.t*48;box(a.x-96,y-18,192,36,18,glass,a.col,1);txt(a.str,a.x,y,19,a.col)}
  c.restore();bits=bits.filter(b=>b.a>b.t);notes=notes.filter(a=>a.t<1.16)
 }
 function chime(freq=523){[1,1.25,1.5,2].forEach((v,i)=>tone(freq*v,.17,'sine',.07,i*.072))}
 function banner(x,y,w,str,col=white,s=20){box(x,y,w,45,18,glass,rim,1.5);txt(str,x+w/2,y+22.5,s,col)}
 function start(){c.save();c.lineJoin='round';c.lineCap='round'}
 return {place,grad,circle,path,line,star,light,spark,label,fx,chime,banner,start}
}

G.galaxy=api=>{
 const {c,bg,box,txt,tone,held,end,get,give}=api,{place,grad,circle,path,line,star,light,spark,label,fx,chime,banner,start}=pen(api);
 const pilot={x:148,y:284,bank:0},dust=Array.from({length:65},()=>({x:rnd(0,999),y:rnd(0,560),s:rnd(.25,1)})),targets=[148,382,223,314]; const goal=api.episode===1?2:api.episode===3?4:3;
 let play=false,over=false,drag=false,aim=null,score=0,rescued=0,time=0,shield=0,wait=0,alien=.45,rock=2.1,bolts=[],foes=[],shots=[],pal=null,spawn=.55,finish=0,miss=0,tip=0,droneHits=0;
 function ship(t){
  place(pilot.x,pilot.y,pilot.bank,1,()=>{
   light(-41,0,60,'#38e9ffbb');
   const z=9*Math.sin(t*55);
   path([-30,-12,-74+z,-9,-65,0,-106-z,0,-56,8,-30,12],ice);
   path([-30,-6,-82+z,0,-34,7],white);
   for(const s of [-1,1]){
    c.save();c.scale(1,s);
    path([-32,7,-52,39,-22,37,25,9],grad(7,31,'#e8faff','#67b4fe','#4875e9'),navy,3);
    path([-20,21,-43,35,-29,35,8,18],'#2060c8');
    box(-44,24,34,8,4,'#214377',navy,2);box(-46,25,12,5,2,ice);c.restore()
   }
   box(-44,-16,30,32,7,'#486393',navy,3);box(-42,-10,13,20,2,ice);
   path([-36,-16,-5,-20,23,-15,55,-2,55,3,15,17,-33,16],grad(-18,36,'#fff','#9edcff','#3e84d7'),navy,3);
   path([-13,-11,-3,-20,11,-19,30,-8,15,-2,-10,-2],grad(-20,19,'#78fff1','#157cb4','#10244f'),navy,2.4);
   line([-2,-15,6,-15,16,-11],white,3);path([10,7,52,2,28,10,11,14],'#ff7049');
   star(-19,2,9,sun,navy,1);
   if(shield){light(0,0,74,'#a4f8ff57');circle(0,0,60,null,shield>.32?ice:'#99ffff83',3,51)}
  })
 }
 function friend(x,y,t,s=1){
  place(x,y,.14*Math.sin(t*4),s,()=>{
   light(0,0,68,'#2cf5cd70');
   c.save();c.setLineDash([6,8]);c.rotate(t*.8);circle(0,0,45,null,ice,2.7);c.restore();
   box(-22,-11,45,35,7,'#f69554',navy,3);
   for(let a of [-1,1]){
    c.save();c.scale(a,1);line([8,13,11,28],navy,16);line([8,14,11,28],white,10);box(3,25,17,8,3,'#5988cb',navy,2);
    line([11,1,23,8,29,a>0?-9:17],navy,13);line([11,1,23,8,29,a>0?-9:17],white,8);circle(29,a>0?-9:17,5,'#ffac49',navy,1.8);c.restore()
   }
   box(-15,-7,30,28,7,'#c4e4ff',navy,2);box(-9,6,18,9,2,navy);circle(-4,10,2,ice);circle(3,10,2,sun);
   circle(0,-15,22,grad(-37,40,'#fff','#ecf8ff','#8faee0'),navy,2.5);
   circle(0,-15,17,grad(-29,25,'#427ad9','#172555','#355799'),navy,2,13);
   circle(-6,-20,6,'#91fafd',null,1,2.5);circle(10,-12,2,white)
  })
 }
 function foe(f){
  place(f.x,f.y,f.isRock?time*f.spin:.09*Math.sin(5*time+f.x*.01),f.r/26,()=>{
   if(f.isRock){
    path([-26,-4,-17,-20,3,-25,22,-13,26,3,17,21,-4,26,-23,13],grad(-25,50,'#efb094','#94618c','#43385f'),navy,3);
    path([-23,-4,-13,-17,4,-21,17,-11,0,-16,-12,-9],'#ffdab788');
    for(let [x,y,r] of [[-11,0,6],[9,9,8],[9,-10,4]]){circle(x,y+2,r,'#d28f94');circle(x,y,r,'#6c496c')}
   }else{
    for(let d of [-1,1]){
     c.save();c.scale(1,d);path([-33,23,-9,8,13,9,23,26,-1,22,-14,17],grad(8,17,'#fe5b8c','#a13173'),navy,2);
     line([7,15,16,20],rose,3);c.restore()
    }
    circle(0,0,21,grad(-21,42,'#f9a2cc','#b03076','#592858'),navy,3,17);
    box(-21,-7,33,15,7,navy);circle(-10,0,5,sun);line([-13,-2,-7,-2],white,1.6)
   }
  })
 }
 function begin(){if(!play){play=true;chime(330)}}
 function launch(){if(!over&&wait<=0){wait=.225;bolts.push({x:pilot.x+43,y:pilot.y});tone(690,.055,'triangle',.018)}}
 function win(){
  over=true;finish=.94;chime(520);
  give('guardianBest',Math.max(+get('guardianBest',0)||0,score))
 }
 function step(dt){
  time+=dt;shield=Math.max(0,shield-dt);wait-=dt;tip-=dt;
  let dx=(held.has('arrowright')||held.has('d')?1:0)-(held.has('arrowleft')||held.has('a')?1:0),dy=(held.has('arrowdown')||held.has('s')?1:0)-(held.has('arrowup')||held.has('w')?1:0);
  const before=pilot.y;
  if(dx||dy){aim=null;pilot.y+=dy*dt*370;pilot.x+=dx*dt*310}
  if(aim){
   const x=aim.x-pilot.x,y=aim.y-pilot.y,q=Math.min(1,dt*600/(Math.hypot(x,y)||1));
   pilot.y+=y*q;pilot.x+=x*q;if(q===1&&!drag)aim=null
  }
  pilot.x=clamp(pilot.x,75,680);pilot.y=clamp(pilot.y,104,456);pilot.bank=mix(pilot.bank,clamp((pilot.y-before)/Math.max(.05,dt*1800),-.24,.24),.18);
  launch();
  if(!pal&&(spawn-=dt)<=0)pal={x:1038,y:targets[rescued]};
  if(pal){
   pal.x-=dt*(miss>=1?122:153);
   if(Math.hypot(pilot.x-pal.x,pilot.y-pal.y)<(miss>=2?99:76)){
    rescued++;score+=300;spark(pal.x,pal.y,ice,28);label(pal.x,pal.y-32,'Saved!  +300');pal=null;miss=0;spawn=1.15;chime(415);if(rescued===goal){win();return}
   }else if(pal.x< -45){pal=null;miss++;spawn=.1;tip=2}
  }
  if((alien-=dt)<0){
   alien=rnd(1.17,1.65)*(api.episode===1?1.2:api.episode===3?.85:1);foes.push({x:1030,y:rnd(124,421),r:26,vy:rnd(30,65),vx:rnd(153,198),shot:false})
  }
  if((rock-=dt)<0){
   rock=rnd(2.1,3.7);foes.push({x:1030,y:rnd(115,439),r:rnd(21,33),spin:rnd(-2,2),vx:rnd(188,233),isRock:true})
  }
  for(const p of bolts)p.x+=dt*750;
  for(const p of shots){p.x+=dt*p.dx;p.y+=dt*p.dy}
  for(const f of foes){
   f.x-=dt*f.vx;
   if(!f.isRock){
    f.y+=dt*f.vy*Math.cos(time*2.64);
    if(f.x<765&&!f.shot){f.shot=true;const a=Math.atan2(pilot.y-f.y,Math.min(-22,pilot.x-f.x));shots.push({x:f.x,y:f.y,dx:235*Math.cos(a),dy:235*Math.sin(a),r:7})}
   }
   for(const p of bolts)if(!p.dead&&!f.dead&&Math.hypot(p.x-f.x,p.y-f.y)<f.r+10){
    p.dead=true;if(f.isRock){spark(p.x,p.y,sun,3,.4)}else{
     f.dead=true;score+=75;droneHits++;spark(f.x,f.y,rose);label(f.x,f.y,'+75',sun);tone(180,.12,'triangle',.06)
    }
   }
  }
  for(const f of [...foes,...shots]){
   if(!f.dead&&Math.hypot(f.x-pilot.x,f.y-pilot.y)<f.r+27){
    f.dead=true;spark(f.x,f.y,rose,9);
    if(!shield){let lost=Math.min(25,score);score-=lost;shield=1.55;tone(125,.18,'triangle',.09);label(pilot.x,pilot.y-47,lost?'Shield  −25':'Shield up!',rose)}
   }
  }
  bolts=bolts.filter(f=>!f.dead&&f.x<1025);foes=foes.filter(f=>!f.dead&&f.x> -50);shots=shots.filter(f=>!f.dead&&f.x>0&&f.y>0&&f.y<560)
 }
 return {
  down(x,y){begin();drag=true;aim={x,y}},
  move(x,y){if(drag)aim={x,y}},
  up(){drag=false},
  key(k){if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d',' ','enter'].includes(k))begin()},
  draw(dt,t){
   start();bg(.22);
   for(const d of dust){d.x-=dt*175*d.s;if(d.x<0)d.x=1000;line([d.x,d.y,d.x+d.s*11,d.y],'#e0fcff94',d.s*1.6)}
   if(play&&!over)step(dt);
   if(over&&finish>0&&(finish-=dt)<=0)end('Crew rescued!',score+' points  •  '+droneHits+' drones cleared',3);
   for(const f of foes)foe(f);
   for(const p of bolts){line([p.x-20,p.y,p.x,p.y],ice,7);line([p.x-17,p.y,p.x,p.y],white,2)}
   for(const p of shots){light(p.x,p.y,24,'#ff368ead');circle(p.x,p.y,7,rose,white,2)}
   ship(t);
   if(pal){
    friend(pal.x,pal.y,t);
    if(Math.abs(pal.y-pilot.y)>54)path([pilot.x-10,pilot.y+Math.sign(pal.y-pilot.y)*63,pilot.x+10,pilot.y+Math.sign(pal.y-pilot.y)*63,pilot.x,pilot.y+Math.sign(pal.y-pilot.y)*77],ice,navy,2)
   }
   if(!play){
    foe({x:895,y:355,r:32});foe({x:806,y:418,r:22,isRock:true,spin:1});
    friend(870,165,t,1.25);
    box(286,156,460,230,25,glass,rim,2);
    txt('Rescue the crew',516,207,35,sun);
    txt('Fly to '+goal+' astronauts. Dodge the rocks.',516,257,20,white);
    box(352,303,328,59,18,ice);txt('Tap or press Space',516,332,24,navy)
   }
   banner(20,17,233,'Crew   '+rescued+' / '+goal,ice,23);
   banner(730,17,250,'Score   '+score,sun,23);
   banner(164,498,672,tip>0?'Try again! The astronaut is coming back.':'Move with arrows or drag. Your ship fires on its own.',white,20);
   fx(dt);c.restore()
  }
 }
};

G.beat=api=>{
 const {c,bg,box,txt,tone,end,get,give}=api,{place,grad,circle,path,line,star,light,spark,label,fx,chime,banner,start}=pen(api);
 const ctx=c,wave=x=>Math.sin(x*T);
 const danceNames=['Laser point','Star jump','Side kick','Bass drop','Moon slide','Turbo spin','Wave','Rocket leap','Low sweep','Sky clap','Heel pop','Robot step'];
 let dance=[-1,-9],moveName='',pads=[],previousPad='',badPad='',lastTime=-9;
function poly(pts,fill,line='#160e33',w=2){
 ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(line){ctx.strokeStyle=line;ctx.lineWidth=w;ctx.stroke()}
}
function oval(x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()}
function pill(x,y,w,h,r,fill,stroke){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke();}
}
const palettes=[
 ['#91efff','#3c8fe2','#414aca','#1e2a76','#d5f6ff','#43f3ff'],
 ['#ffcbbe','#ff5259','#d1234b','#731c43','#fff3d2','#ffb634']
];
function mech(x,floor,scale,pal,a,t,mirror,amp=1){
 const [light,mid,deep,dim,white,glow]=pal;
 const [num,born]=a,age=t-born,u=clamp(age/.81,0,1),id=num%12,variant=Math.floor(num/12);
 const power=num<0||age<=0?0:Math.pow(Math.sin(u*PI),.74)*amp;
 const p=power,opp=variant===1?-1:1,twist=variant===2?Math.sin(u*T)*power:0;
 const sway=wave(clock/(beat*2)+mirror*.15)*4;
 const shift=sway+(id===0?-32:id===2?27:id===4?-51:id===7?22:id===10?43:0)*p*opp+twist*16;
 const up=[0,1,0,0,0,0,.25,1,0,.7,0,.45][id]||0;
 const down=(id===3||id===8?p:0),base=Math.abs(shift);
 const bounce=wave(clock/beat)*2+up*p*18-down*41,turn=id===5&&age>=0&&age<.81;
 const slide=id===4?32*opp*p:0,hop=([1,7,9].includes(id)?31:variant===2?13:0)*p;
 ctx.save();ctx.translate(x,floor);ctx.scale(scale*mirror,scale);
 oval(0,1,113,13,'#050622a8');oval(0,1,79,7,glow+'44');
 ctx.translate(slide,-hop);
 if(turn){const spin=Math.cos(u*T);ctx.scale(Math.sign(spin||1)*(.25+.75*Math.abs(spin)),1)}
 if(p>0){const tilt=(id===8?-.24:id===2?.10:id===10?.14:0)*p*opp+twist*.1+(variant===1?-.14*p:0);ctx.translate(0,-133);ctx.rotate(tilt);ctx.translate(0,133)}
 function armor(p,L=light,M=mid,D=deep){
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),g=ctx.createLinearGradient(Math.min(...xs),Math.min(...ys),Math.max(...xs)+.01,Math.max(...ys)+.01);
  g.addColorStop(0,L);g.addColorStop(.43,M);g.addColorStop(1,D);poly(p,g,'#171333',2.6);
 }
 function link(from,to,wide,tag){
  const dx=to[0]-from[0],dy=to[1]-from[1],len=Math.hypot(dx,dy);
  ctx.save();ctx.translate(...from);ctx.rotate(Math.atan2(dx,-dy));const w=wide;
  armor([[-w*.7,4],[-w,-10],[-w*.78,-len*.70],[-w*.3,-len+4],[w*.58,-len+4],[w,-len*.69],[w*.83,-9],[w*.55,4]],tag?white:light,tag?mid:mid,dim);
  poly([[-w*.62,-12],[-w*.48,-len*.72],[-w*.20,-len*.82],[-w*.30,-13]],glow,null);
  poly([[w*.20,-13],[w*.55,-15],[w*.5,-len*.57],[w*.22,-len*.64]],deep,null);
  ctx.restore();
 }
 function joint(x,y,r){oval(x,y,r,r,'#1b1636');oval(x,y,r*.78,r*.78,dim);oval(x,y,r*.44,r*.44,glow);}
 const hipY=-133-bounce,hx=shift*.70, chestY=-219-bounce;
 // Bend at the knee while keeping both feet on the floor in grounded moves.
 for(const d of [-1,1]){
  const side=d*opp,wide=id===1?38:id===8?25:0;
  const kick=side>0&&(id===2||id===7)?p:0,step=side<0&&(id===4||id===10||id===11)?p:0;
  const foot=[d*(55+base*.30+wide*p+kick*92-step*21)+shift*.23,-10-kick*(id===2?118:80)-step*49-up*p*7];
  const knee=[hx+d*(44+down*20+kick*45+step*21)+sway*.9,-70-down*3-kick*66-step*29];
  link(foot,knee,24,true);link(knee,[hx+d*26,hipY],21,false);joint(...knee,12);
  ctx.save();ctx.translate(...foot);armor([[-26,7],[-28,-2],[-12,-17],[9,-19],[26,-9],[34,-1],[33,7]],white,mid,dim);poly([[-19,1],[25,1],[30,4],[-21,4]],glow,null);ctx.restore();
 }
 const lean=shift*.88;
 for(const d of [-1,1]){
  const side=d*opp,sh=[lean+56*d,chestY+12];
  // Offsets from shoulder for the elbow and wrist, then back to neutral.
  const each=side===1;
  const pose=[
    each?[23,23,39,61]:[50,-24,84,-63],
    [37,-41,57,-87],
    each?[37,14,71,32]:[52,1,93,-7],
    [45,13,12,42],
    each?[13,38,-25,55]:[33,-16,74,-29],
    [45,-1,89,-2],
    each?[39,-18,28,-70]:[42,17,72,45],
    each?[48,-13,75,-43]:[32,26,14,51],
    each?[45,12,69,42]:[40,-31,76,-63],
    [35,-32,0,-65],
    each?[30,18,-1,36]:[35,-8,24,-62],
    each?[31,19,-8,51]:[48,-12,86,-30]
  ][id]||[29,31,38,69];
  const elbow=[sh[0]+d*mix(29,pose[0],p),sh[1]+mix(31,pose[1],p)+twist*8];
  const hand=[sh[0]+d*mix(38,pose[2],p),sh[1]+mix(69,pose[3],p)-twist*14];
  link(hand,elbow,16,true);link(elbow,sh,19,false);joint(...elbow,10);
  ctx.save();ctx.translate(...sh);armor([[-24,1],[-19,-20],[5,-24],[23,-10],[25,18],[3,26],[-22,21]],white,mid,deep);poly([[-18,-8],[9,-15],[18,-8],[12,-3],[-12,2]],glow,null);ctx.restore();
  ctx.save();ctx.translate(...hand);armor([[-13,2],[-11,-11],[4,-13],[12,-5],[12,9],[5,14],[-9,11]],light,mid,dim);ctx.restore();
 }
 ctx.save();ctx.translate(hx,hipY);
 armor([[-36,-15],[34,-15],[30,13],[14,26],[-11,23],[-34,12]],mid,deep,dim);
 poly([[-24,-5],[22,-5],[16,9],[-14,9]],dim,null);
 ctx.restore();
 ctx.save();ctx.translate(lean,chestY);
 armor([[-50,-16],[-29,-29],[28,-29],[50,-17],[57,12],[40,52],[20,70],[-23,70],[-47,47],[-59,12]],light,mid,dim);
 poly([[-46,-10],[-25,-20],[-11,-5],[-20,27],[-43,20]],white);
 poly([[46,-10],[25,-20],[11,-5],[20,27],[43,20]],white);
 poly([[-28,41],[27,41],[13,57],[-14,57]],dim);
 ctx.shadowColor=glow;ctx.shadowBlur=12;
 poly([[0,-4],[22,13],[13,34],[-13,34],[-22,13]],glow);ctx.shadowBlur=0;
 poly([[0,0],[12,14],[7,25],[-8,25],[-13,14]],white,null);
 // Angular helmet and an illuminated visor.
 armor([[-30,-40],[-25,-65],[-8,-74],[15,-72],[29,-60],[30,-38],[16,-24],[-15,-24]],white,mid,deep);
 poly([[-29,-50],[-39,-77],[-29,-72],[-17,-59]],light);
 poly([[29,-49],[38,-77],[28,-71],[18,-57]],light);
 poly([[-24,-54],[0,-49],[24,-55],[19,-41],[2,-36],[-18,-40]],'#080d2f');
 ctx.shadowColor=glow;ctx.shadowBlur=12;
 poly([[-20,-50],[0,-46],[20,-51],[16,-44],[2,-40],[-15,-43]],glow,null);ctx.shadowBlur=0;
 poly([[-11,-35],[11,-35],[6,-29],[-6,-29]],white,null);
 ctx.restore();ctx.restore();
}
 const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',numbers='1234567890';
 const tracks=[['A – E','ABCDE','Slow'],['A – E','ABCDE','Shuffle'],['F – I','FGHI',''],['A – I','ABCDEFGHI','Review'],['J – M','JKLM',''],['N – P','NOP',''],['Q – T','QRST',''],['U – W','UVW',''],['X – Z','XYZ',''],['A – Z',abc,'Remix'],['1 – 5','12345',''],['6 – 0','67890',''],['Letters + numbers',abc+numbers,'Finale']];
 const awards=['Mint headphones','Solar headphones','Candy headphones','Sky headphones','Violet headphones'];
 const lights=[ice,sun,rose,'#79bdff','#c3a3ff'];
 const done=new Set(get('beatPlayed',[]));let sel=[0,4,12][api.episode-1],mode='select',clock=0,bpm=0,beat=0,half=-1,keys=[],hits=0,tries=0,streak=0,total=8,points=0,peak=0,idx=0,flame=0,react=0,comment='',result=0,accent=ice,interval=0,first=0,accept=.32;
 const pos=i=>i===12?[67,411,426,64]:[67+(i%4)*220,139+Math.floor(i/4)*89,206,75];
 function headphones(x,y,s,color,t){
  place(x,y,.065*Math.sin(3*t),s,()=>{
   light(0,0,70,color+'44');
   c.beginPath();c.arc(0,1,38,PI,2*PI);c.strokeStyle=navy;c.lineWidth=17;c.stroke();c.strokeStyle=color;c.lineWidth=10;c.stroke();
   c.beginPath();c.arc(0,1,37,PI+.32,PI*1.61);c.strokeStyle=white;c.lineWidth=2;c.stroke();
   for(let d of [-1,1]){
    c.save();c.scale(d,1);box(27,-9,23,45,8,grad(-9,45,white,color,'#504da9'),navy,3);box(19,-7,11,39,6,navy,color,2);star(39,11,9,navy);c.restore()
   }
   for(let i=0;i<3;i++){const h=5+20*(.5+.5*Math.cos(7*t+i*2));box(-10+8*i,11-h/2,5,h,2,color)}
  })
 }
 const freePads=[],foundKeys=new Set(get('freeKeys',[]));let trail=[],totalMoves=0;
 for(const [row,chars] of ['ABCDEFGHIJKLM','NOPQRSTUVWXYZ','1234567890'].entries()){
  [...chars].forEach((k,i)=>freePads.push({k,x:500+(i-(chars.length-1)/2)*72,y:378+row*68}))
 }
 function freeStart(){api.free?.(true);mode='free';clock=0;beat=60/92;half=-1;lastTime=-9;dance=[-1,-9];previousPad='';trail=[];totalMoves=0;moveName=''}
 function backToGroups(){api.free?.(false);mode='select';clock=0;half=-1;lastTime=-9;dance=[-1,-9];previousPad='';moveName=''}
 function freeKey(k){
  const n=(abc+numbers).indexOf(k);if(n<0)return;
  moveName=(n>23?'Power ':n>11?'Mirror ':'')+danceNames[n%12];
  dance=[n,clock];previousPad=k;lastTime=clock;totalMoves++;trail.push(k);if(trail.length>5)trail.shift();
  foundKeys.add(k);give('freeKeys',[...foundKeys]);spark(234,279,ice,12);spark(766,279,rose,12);
  tone([329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174,1318,1568][n%12],.21,'triangle',.075);tone(110*2**((n%12)/12),.28,'sine',.052);
  if(totalMoves%8===0){for(let i=0;i<7;i++)spark(85+132*i,82+(i%2)*67,lights[i%5],18);chime(392)}
 }
 function freeDraw(dt,t){
  clock+=dt;
  if(Math.floor(2*clock/beat)>half){half=Math.floor(2*clock/beat);music(half)}
  for(let i=0;i<2;i++){
   const x=i?778:222,col=i?'#ff7267':'#69faff';
   path([x-16,0,x+16,0,x+147,325,x-147,325],grad(0,325,col+'11',col+'50'));
   circle(x,319,157,'#110d35df',col,3,17);
   circle(x,318,134,col+'36',col,1.6,12)
  }
  mech(222,316,.79,palettes[0],dance,clock,1);mech(778,316,.79,palettes[1],dance,clock-.12,-1,.96);
  banner(21,14,224,'Free dance',sun,22);banner(352,14,296,'Keys   '+foundKeys.size+' / 36',ice,20);
  box(771,13,207,47,16,ice,white,2);txt('‹   Key groups',875,36,20,navy);
  box(349,87,302,211,23,glass,rim,1.6);
  if(!previousPad){
   txt('Type or tap',500,146,26,white);txt('any key.',500,182,28,sun);txt('A – Z     •     0 – 9',500,242,22,ice)
  }else{
   txt(previousPad,500,148,76,sun);txt(moveName,500,213,moveName.length>15?20:24,white);
   txt(trail.join('   '),500,262,24,ice)
  }
  box(10,339,980,215,25,'#070e2dc2','#86a4fa88',1.6);
  for(const {k,x,y} of freePads){
   const hit=k===previousPad,known=foundKeys.has(k);
   box(x-32,y-29,64,57,13,hit?sun:known?'#11506d':'#202b59',hit?white:known?ice:'#7584cc',hit?3:1.6);
   if(known)circle(x+21,y-18,3.2,hit?navy:ice);
   txt(k,x,y,32,hit?navy:white);
  }
 }
 function picker(t){
  box(39,21,922,513,35,'#081434de','#918ef1b5',2);
  headphones(117,82,.78,lights[done.size%5],t);
  txt('Pick a key group',186,67,35,white,'left');
  txt('Type or tap the matching key to dance.',187,108,19,ice,'left',650);
  txt(done.size+' / 13',903,66,30,sun,'right');
  txt('Tracks complete',906,100,16,white,'right',650);
  tracks.forEach(([title,letters,desc],i)=>{
   const [x,y,w,h]=pos(i),select=i===sel,mark=done.has(i);
   box(x,y+5,w,h,15,navy);
   box(x,y,w,h,15,select?ice:mark?'#1c4566':'#25335d',select?white:mark?ice:'#566898',select?3:1.5);
   const col=select?navy:white;
   txt(String(i+1).padStart(2,'0'),x+25,y+h/2,16,select?'#12666c':'#92bce0');
   if(mark)star(x+w-(i===12?14:22),y+h/2,i===12?8:12,sun,navy,1.4);
   txt(title,x+w/2+(i===12?-29:4),y+h/2-(desc&&i<12?10:0),25,col);
   if(desc)txt(desc,i===12?x+w-53:x+w/2+4,i===12?y+h/2:y+56,15,select?'#185064':sun);
  });
  box(507,416,426,64,15,navy);box(507,411,426,64,15,sun,white,2);
  txt('Free dance',642,443,26,navy);txt('A–Z   +   0–9',836,443,17,navy);
  txt('Choose a track or press Space for free dance.',500,505,17,white)
 }
 function bagOf(str){
  let letters=Array.from(str);
  for(let i=letters.length-1;i>0;i--){let j=Math.floor(rnd(0,i+1));[letters[i],letters[j]]=[letters[j],letters[i]]}
  return letters
 }
 function startTrack(i){
  if(mode!=='select')return;
  sel=i;bpm=i===0?83:i===1?89:i===3?94:i>=9?106:98;beat=60/bpm;mode='play';interval=2*beat;first=beat*4;clock=0;
  accept=sel===0?.51:.38;
  accent=lights[done.size%5];
  const alphabet=tracks[sel][1];
  const letters=sel===12?bagOf(abc).slice(0,5).sort().concat(bagOf(numbers).slice(0,4).sort()).join(''):alphabet.length>9?bagOf(alphabet).slice(0,9).sort().join(''):alphabet;
  const width=Math.min(145,950/letters.length);
  pads=[...letters].map((char,n)=>({char,x:500+(n-letters.length/2)*width+4,y:469,w:width-8,h:76}));
  let prev='';
  for(let k=0;k<7;k++){
   let group=sel===0?[...'ABCDE']:bagOf(letters);
   if(group[0]===prev)group.push(group.shift());
   keys.push(...group);prev=group.at(-1)
  }
 }
 function nextTime(j=idx){return first+j*interval}
 const xNote=j=>299+(nextTime(j)-clock)*169;
 function message(s,duration=.61){comment=s;react=duration}
 function music(step){
  const bar=step%16,n=(Math.floor(step/16)%4),bass=[110,87.307,130.813,98][n];
  if([0,3,8,11].includes(bar)){tone(84,.10,'sine',.091);tone(53,.13,'sine',.07,.028)}
  if(bar===4||bar===12){tone(188,.09,'triangle',.061);tone(1050,.048,'triangle',.018,.034)}
  if(bar%2===0||bar===7||bar===15)tone(3000,.024,'sine',.014);
  if([0,3,6,8,11,14].includes(bar))tone(bass*(bar===6||bar===14?1.5:1),.22,'triangle',.064);
  if(bar===2||bar===10||bar===14){
   [2,2.5,3].forEach((v,i)=>tone(bass*v,.15,'sine',.029,i*.014))
  }
  if(bar===0||bar===8)tone(627,.08,'sine',.044)
 }
 function press(k){
  if(mode!=='play'||idx>=keys.length||!k)return;
  const dif=clock-nextTime();
  if(k.toUpperCase()!==keys[idx]){badPad=k.toUpperCase();message('Try '+keys[idx]);flame=-.19;return}
  if(dif< -accept){message('Wait for green');return}
  if(dif>accept)return;
  const perfect=Math.abs(dif)<.15;
  const n=(abc+numbers).indexOf(keys[idx]);
  moveName=(n>23?'Power ':n>11?'Mirror ':'')+danceNames[n%12];
  previousPad=keys[idx];badPad='';lastTime=clock;dance=[n,clock];
  spark(254,291,ice,13);spark(746,291,rose,13);

  const award=perfect?120:80;
  hits++;points+=award;streak++;peak=Math.max(peak,streak);
  message(perfect?'Perfect!  +120':'Nice!  +80');flame=.38;
  spark(299,399,accent,19);tone([440,493.88,554.37,659.26,739.99,880][(streak-1)%6],.21,'sine',.083);
  idx++;tries++;
  if(hits>=total){
   done.add(sel);give('beatPlayed',Array.from(done));
   let next=(sel+1)%13;
   if(done.size<13){while(done.has(next))next=(next+1)%13}
   give('beatNext',next);
   mode='final';result=1.11;chime(440)
  }
 }
 function adjust(k){
  if(mode==='select'){
   if(k==='arrowleft')sel=(sel+12)%13;
   else if(k==='arrowright')sel=(sel+1)%13;
   else if(k==='arrowdown')sel=sel===12?0:Math.min(sel+4,12);
   else if(k==='arrowup')sel=sel<4?12:sel-4;
   else if(k===' ')freeStart();else if(k==='enter')startTrack(sel);
   else if(/^[1-9]$/.test(k))startTrack(+k-1)
  }
  else if(mode==='free'){
   if(k==='enter')backToGroups();
   else if(/^[a-z0-9]$/i.test(k))freeKey(k.toUpperCase());
  }else if(mode==='play'&&/^[a-z0-9]$/i.test(k))press(k)
 }
 function drawBoard(t){
  const pulse=1-(clock/beat%1),final=mode==='final',p=keys[idx],timed=!final&&Math.abs(clock-nextTime())<=accept;
  // Twin spotlights. The red mech answers each successful move on the offbeat.
  for(let i=0;i<2;i++){
   const x=i?757:243,col=i?'#ff7067':'#69faff';
   path([x-16,0,x+16,0,x+147,325,x-147,325],grad(0,325,col+'11',col+'50'));
   circle(x,322,151,'#110d35df',col,3,17);
   circle(x,320,129,col+'36',col,1.6,12);
  }
  mech(243,318,.765,palettes[0],dance,clock,1);
  mech(757,318,.765,palettes[1],dance,clock-.14,-1,.92);
  banner(26,12,260,'Track '+(sel+1)+'   '+(sel===12?'Finale':tracks[sel][0]),ice,20);
  banner(345,12,310,'Moves   '+hits+' / '+total,white,22);
  banner(714,12,260,'Score   '+points,sun,21);
  const recent=clock-lastTime<.99;
  if(recent){
   box(353,79,294,51,18,glass,sun,2);
   txt(moveName,500,105,moveName.length>15?21:24,sun);
  }
  const green='#7cffac',keyColor=timed?green:final?sun:white;
  box(413,148,174,125,22,glass,timed?ice:rim,timed?4:2);
  txt(final?'Great job!':timed?'Press now':'Get ready',500,173,21,keyColor);
  txt(final?previousPad:p,500,229,69,keyColor);
  if(react>0||streak>1){
   box(393,286,214,41,16,glass,rim,1);
   txt(react>0?comment:'Streak   ×'+streak,500,306,19,flame<0?rose:sun)
  }
  box(22,348,956,101,24,'#080f28ed','#839aec',2);
  line([47,399,948,399],'#6271ae',2);
  for(let i=0;i<9;i++){const x=932-i*82+(pulse-1)*82;line([x,390,x-9,399,x,408],'#626b9e',2)}
  const color=flame<0?rose:flame>0?white:accent;
  light(299,398,80,accent+'58');circle(299,398,44+pulse*4,'#1e254e',color,4);
  if(!final)for(let j=idx;j<keys.length&&xNote(j)<944;j++){
   const x=clamp(xNote(j),199,944),snug=j===idx&&timed,r=snug?36:32;
   light(x,398,r+16,snug?'#a8ffdcc0':'#7865ff9f');
   circle(x,402,r,navy);circle(x,398,r,snug?green:'#504a9a',snug?white:'#b0abff',3);
   txt(keys[j],x,399,snug?43:36,snug?navy:white)
  }
  if(flame>0)star(299,398,32*flame/.38,sun,white,2,5);
  box(36,360,116,77,15,'#101943',rim,1);
  txt('On beat',94,384,19,white);
  txt('×'+streak,94,415,23,sun);
  for(const pad of pads){
   const {x,y,w,h,char}=pad;
   const show=timed&&char===p;
   const bad=char===badPad&&flame<0,scored=char===previousPad&&clock-lastTime<.30;
   const hcol=bad?rose:scored?sun:show?green:'#20255dee';
   box(x,y+6,w,h,14,navy);
   box(x,y,w,h,14,hcol,show||scored?white:'#98a2ec',show?4:2);
   txt(char,x+w/2,y+h/2+1,39,bad||scored||show?navy:white)
  }
 }
 return {
  down(x,y){
   if(mode==='free'){
    if(x>=765&&x<=989&&y<68){backToGroups();return}
    const pad=freePads.find(p=>Math.abs(p.x-x)<34&&Math.abs(p.y-y)<33);
    if(pad)freeKey(pad.k);
   }else if(mode==='select'){
    if(x>=505&&x<940&&y>=407&&y<=480){freeStart();return}
    for(let i=0;i<13;i++){let [a,b,w,h]=pos(i);if(x>=a&&x<=a+w&&y>=b&&y<=b+h){startTrack(i);break}}
   }else if(mode==='play'){
    const pad=pads.find(u=>x>=u.x&&x<=u.x+u.w&&y>=u.y-5&&y<=u.y+u.h+5);
    if(pad)press(pad.char)
   }
  },
  key:adjust,
  draw(dt,t){
   start();bg(.15);
   if(mode==='select')picker(t);
   if(mode==='free')freeDraw(dt,t);
   if(mode==='play'){
    clock+=dt;react-=dt;flame=flame>0?Math.max(0,flame-dt):Math.min(0,flame+dt);
    if(Math.floor(2*clock/beat)>half){half=Math.floor(2*clock/beat);music(half)}
    if(clock>nextTime()+accept){
     idx++;tries++;streak=0;flame=-.15;
     if(keys.length-idx<6)keys.push(...bagOf(pads.map(p=>p.char)));
     if(tries>3&&hits/tries<.45)accept=Math.min(interval*.44,accept+.035);
     message('Keep going!',.38)
    }
    drawBoard(t)
   }
   if(mode==='final'){
    clock+=dt;react-=dt;flame=Math.max(0,flame-dt);drawBoard(t);
    if((result-=dt)<=0){mode='win';result=1.49}
   }
   if(mode==='win'){
    box(225,82,550,402,34,glass,accent,3);headphones(500,223,1.75,accent,t);
    txt('Stage clear!',500,321,36,sun);txt(awards[lights.indexOf(accent)]+' unlocked',500,378,23,white);
    txt(points+' points    •    Best streak  '+peak,500,432,21,accent);
    if((result-=dt)<=0){mode='end';end('Track complete!',points+' points  •  '+awards[lights.indexOf(accent)],3)}
   }
   fx(dt);c.restore()
  }
 }
};
})();
(()=>{
'use strict';
const ink='#142440', navy='#101f3af5', sun='#ffdc77', mint='#77f2d7', cream='#fff8e6', sky='#bde8ff', fmt=n=>String(n).padStart(2,'0');
const abs=Math.abs, sin=Math.sin, cos=Math.cos, PI=Math.PI, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), inside=(x,y,l,t,w,h)=>x>=l&&x<=l+w&&y>=t&&y<=t+h, mod=(a,b)=>((a%b)+b)%b;
function tools({c,box,txt,tone}){
 function place(x,y,s,draw,rot=0,sy=s){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,sy);c.lineJoin='round';c.lineCap='round';draw();c.restore()}
 function paint(p,fill,stroke,w){if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}}
 const p=(path,fill,stroke,w=3)=>paint(new Path2D(path),fill,stroke,w);
 function el(x,y,rx,ry,fill,stroke,w=3,r=0){const path=new Path2D();path.ellipse(x,y,rx,ry,r,0,PI*2);paint(path,fill,stroke,w)}
 function grad(x,y,X,Y,...colors){const g=c.createLinearGradient(x,y,X,Y);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g}
 function star(x,y,s,col=sun,glow=true,a=0){place(x,y,s,()=>{if(glow){c.shadowBlur=15;c.shadowColor=col}
   p('M0-23 Q2-6 6-5 L20 0 6 5 Q3 6 0 22 Q-3 6-6 5 L-20 0 -6-5Q-2-6 0-23Z',col,'#fff8dd',1.8);el(-1,-2,3,5,'#fff')},a)}
 function eye(x,y,s,col,blink){place(x,y,s,()=>{if(blink){p('M-11 2Q0 9 11 1',null,ink,4);return}
   el(0,0,11,15,ink);el(0,6,9,8,col);el(-1,-2,7,10,'#10132c');el(-4,-7,4.4,4.4,'#fff');el(4,4,2,2,'white')})}
 const particles=[];
 function pop(x,y,col=sun,n=18){for(let k=0;k<n;k++){const a=PI*2*k/n,v=80+Math.random()*130;particles.push({x,y,vx:v*cos(a),vy:v*sin(a)-90,r:Math.random()*PI,f:1.15,col:k%3?col:'#fff6c1'})}}
 function sparks(dt){for(let i=particles.length-1;i>=0;i--){const a=particles[i];a.f-=dt*1.45;if(a.f<=0){particles.splice(i,1);continue}a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=260*dt;a.r+=dt*3;star(a.x,a.y,.45*a.f,a.col,false,a.r)}}
 function chord(high=true){(high?[523,659,784,1046]:[349,294]).forEach((v,i)=>tone(v,.145,'sine',.075,i*.075))}
 function pill(x,y,w,h,str,bg=cream,sz=19,color=ink){box(x,y+4,w,h,Math.min(h/2,16),ink);box(x,y,w,h,Math.min(h/2,16),bg,ink,2);txt(str,x+w/2,y+h/2,sz,color)}
 function header(title,tag,width=268){box(20,16,946-width,53,18,navy,'#93b8d9',1.5);txt(title,39,42,22,cream,'left');box(980-width,16,width,53,18,navy,'#93b8d9',1.5);txt(tag,980-width/2,42,20,sun)}
 return {p,place,el,star,eye,grad,pop,sparks,chord,pill,header}
}
G.tea=api=>{
 const {c,bg,txt,box,end,tone,get,give}=api,{p,place,el,star,grad,pop,sparks,chord,pill}=tools(api);
 const flavors=[['Mango','#ffbb31','#ffed99','#e97618'],['Berry','#ff7796','#ffc3d4','#d64170'],['Matcha','#a5da78','#e7f3b7','#619752']],mix=['Pearls','Jelly','Stars'],top=['Cream','Mint','Cherry'];
 const names=[flavors.map(v=>v[0]),mix,top],palette=['#ffdf80','#a0e9df','#ffc5dc'],selected=[0,0,0];
 const allRecipes=[[0,1,2],[1,0,1],[2,2,0],[2,0,1],[0,2,1],[1,2,2]], offset=[0,2,3][api.episode-1], recipes=allRecipes.slice(offset).concat(allRecipes.slice(0,offset));
 let mode='rush',order=0,elapsed=0,hit=-1,beat=0,lock=0,toast='',fail=0,cooling=false,hint='Choose a tea, a mix-in and a topping.',started=false,ended=false;
 const creations=get('drinkBook',[]),best=get('teaRushBest',0);
 function mixin(i,x,y,s,rot=0){
  place(x,y,s,()=>{
   if(i===0){el(0,0,9,9,grad(-6,-6,8,7,'#84525a','#411d34','#1c122d'),ink,1.5);el(-3,-3,2.6,1.6,cream)}
   else if(i===1){box(-9,-8,18,16,3,'#4ae9c9','#246882',1.5);p('M-8 5L8 0 8 6-8 6Z','#21729175');p('M-7-2L-5-6H4',null,cream,2)}
   else{const a=[];for(let j=0;j<10;j++){const r=j%2?5:11;a.push((j===0?'M':'L')+(cos(j*PI/5-PI/2)*r)+' '+(sin(j*PI/5-PI/2)*r))}p(a.join('')+'Z',sun,'#b95521',1.65);el(-1,-2,2,2,'#fff4d1')}
  },rot)
 }
 function topping(i){
  if(i===0){p('M-48 5Q-58-7-32-16Q-41-28-14-31Q-24-42-6-47Q5-49 4-61Q24-58 18-42Q36-37 31-25Q54-20 43-12Q67 6 41 8Z','#fffcf2','#98565e',3);
   p('M-30-17Q-5-14 29-25M-12-31Q8-29 17-42M-34 2Q5 2 43-12',null,'#f7cfa6',5)}
  if(i===1){p('M0 1Q-50 4-52-32Q-7-45 0-3Q-1-58 46-50Q37-8 0 1Z','#58ce8e','#1a5860',3);p('M-36-22L0 1 33-37',null,'#d2ffb1',3)}
  if(i===2){p('M-13-21Q6-25 13-50Q7-63-21-56Q-20-42 11-49', '#67c984','#24585e',3);p('M10-50L19-15',null,'#24585e',3);for(let j of [-1,1]){el(16*j,j*4-10,17,18,'#f9465c','#912f55',3);el(16*j-6,j*4-16,5,3,cream)}}
 }
 function glass(arr,x,y,s,t,mark=true){
  const [fl,mi,to]=arr, [,a,b,d]=flavors[fl];
  place(x,y,s,()=>{
   el(4,120,83,11,'#310f3336');
   p('M-68-104L-96-189H-77L-49-104Z','#67dcd9',ink,3);p('M-85-174L-76-149M-70-127L-65-110',null,cream,6);
   const path='M-91-93Q-1-79 91-93L69 99Q67 115 48 116H-48Q-67 115-69 99Z';
   p(path,'#fffdf1',ink,5);c.save();c.clip(new Path2D(path));
   p(path,grad(-84,16,82,4,d,a,b,a,d));
   p('M-93-96H93V-39Q74-58 64-26T20-25Q-48-18-42-45T-93-26Z','#fff8dc93');
   for(let j=0;j<7;j++)place(62*cos(3*j),-67+20*sin(j+.1*t),1,()=>{box(-14,-11,28,22,6,'#e4ffff77','#ffffff99',2)},j*.62);
   for(let j=0;j<31;j++){const u=sin(j*6.7),v=cos(j*3.7);el(u*72,98-mod(j*37+t*12,149),2.5+1.8*v,3+1.9*v,'#fffbf075')}
   for(let row=0;row<3;row++)for(let col=0;col<8;col++){const i=row*8+col; mixin(mi,-69+20*col+(row%2)*9,104-row*17+3*cos(i*2.7),.95+.08*sin(i),cos(i)*.56)}
   p('M-73-85L-58 82M-51 87L-50 95',null,'#fff9eea6',8);
   p('M70-76L64-26',null,'#fff6e89c',5);c.restore();p(path,null,ink,4);
   box(-97,-111,194,25,12,cream,ink,4);
   p('M-83-97H79',null,'#e8bda4',3);
   place(3,-109,1.12,()=>topping(to));
   if(mark){
    el(1,-3,47,39,cream,ink,3);el(-16,-6,4,5,ink);el(18,-6,4,5,ink);p('M-4 4Q0 13 7 4',null,ink,3);
    el(-23,2,6,3,'#ffc1b4');el(24,2,6,3,'#ffc1b4');
    star(0,-34,.65,a,false)
   }
  })
 }
 function reset(){
  selected.splice(0,3,0,0,0);order=elapsed=fail=lock=beat=0;toast='';cooling=started=false;hint=mode==='rush'?'Match the cup on the ticket.':'Make your own drink. Save it to your menu.'
 }
 const code=()=>selected.join(''), match=i=>selected[i]===recipes[order][i];
 function choose(i){
  if(ended||cooling||i<0||i>8)return;started=true;
  const row=Math.floor(i/3);selected[row]=i%3;beat=.32;fail=0;
  tone(260*2**(i/12),.125,'sine',.08);
  pop(399,194+row*90,palette[row],7)
 }
 function serve(){
  if(ended||cooling)return;started=true;
  if(mode==='rush'){
   const off=selected.findIndex((e,i)=>!match(i));
   if(off!==-1){chord(false);toast='Try '+names[off][recipes[order][off]]+'.';fail=1.7;return}
  }else if(creations.includes(code())){toast='On your menu! Try another mix.';fail=1.7;return}
  fail=0;pop(378,271,flavors[selected[0]][1],22);chord();cooling=true;lock=1.05;order++;
  if(mode==='create'){creations.push(code());give('drinkBook',creations)}
 }
 function draw(dt,t){
  bg(.14);beat=Math.max(0,beat-dt);fail-=dt;lock-=dt;
  if(cooling&&lock<=0&&!ended){
   cooling=false;
   if(order===3||mode==='create'){
    ended=true;
    if(mode==='rush'){const seconds=Math.ceil(elapsed);if(!best||seconds<best)give('teaRushBest',seconds);end('Three happy customers!',seconds+' s   •   Best time '+(best&&best<seconds?best:seconds)+' s',3)}
    else end('Added to the menu!',creations.length+' of 27 original drinks saved.',3)
    return
   }
   beat=.32
  }
  if(ended)return;
  if(mode==='rush'&&!cooling&&started)elapsed+=dt;
  const rush=mode==='rush', ticket=recipes[Math.max(0,order-(cooling?1:0))];
  box(15,12,970,60,19,navy,'#ffe5d2',1.4);
  for(let j=0;j<2;j++)pill(24+j*142,20,134,40,j?'Creative':'Rush',j===+rush?ink:palette[j],19,j===+rush?cream:ink);
  txt(rush?'Order '+Math.min(3,order+(cooling?0:1))+' / 3':'Saved   '+creations.length+' / 27',341,42,23,sun,'left');
  txt(rush?('Time   '+fmt(Math.floor(elapsed/60))+':'+fmt(Math.floor(elapsed%60))):'Your menu',952,42,21,cream,'right');
  box(0,415,1000,145,0,grad(0,415,0,549,'#fbd39a','#e8956b','#d47559'));
  for(let j=0;j<13;j++)p('M'+(j*84)+' 415 l'+(j-6)*10+' 149',null,'#82354944',2);
  box(0,410,1000,11,2,'#ffe7b8');
  box(21,103,202,358,17,'#682a4340');box(17,98,201,357,17,cream,'#783b54',3);
  for(let j=0;j<7;j++)el(40+j*26,103,5,5,'#783b54');
  txt(rush?'Order':'Menu',117,135,23,ink);
  if(rush){
   glass(ticket,118,254,.52,t,false);
   for(let j=0;j<3;j++){
    const ok=ticket[j]===selected[j];
    box(29,325+j*39,177,34,12,ok?'#b7f5d0':'#ffe6c6');
    txt(names[j][ticket[j]],44,342+j*39,19,ink,'left');
    if(ok)p('M171 '+(342+39*j)+'l6 6 12-13',null,'#08745f',4);
   }
  }else{
   const last=creations.slice(-6).reverse();
   if(last.length){last.forEach((q,j)=>{glass(q.split('').map(Number),73+j%2*88,220+Math.floor(j/2)*96,.304,t,false)})}
   else{txt('Create your',118,251,20,ink);txt('first drink!',118,280,20,ink);star(120,339,1.03,sun)}
  }
  el(377,433,130,19,'#bb6962');el(377,426,131,18,'#fff8e2',ink,2.5);
  glass(selected,378,300-10*sin(PI*beat/.32),1.05+.045*sin(PI*beat/.32),t);
  box(532,92,449,370,22,navy,'#fff0b5',2);
  for(let j=0;j<3;j++){
   txt(['Tea','Mix-in','Topping'][j],553,115+119*j,19,palette[j],'left');
   for(let i=0;i<3;i++){
    const n=j*3+i,x=548+141*i,y=135+j*119,yes=selected[j]===i;
    box(x,y+3,132,72,13,'#030c22');box(x,y,132,72,13,yes?palette[j]:cream,yes?'#fff9c6':hit===n?sun:'#222f49',yes?3:1.8);
    txt(''+(n+1),x+14,y+17,15,'#4e5161');
    if(yes)p('M'+(x+105)+' '+(y+14)+'l5 5 11-11',null,'#0d584f',3.4);
    place(x+66,y+23,.55,()=>{if(j===0){el(0,-1,35,25,flavors[i][1],ink,3);el(-9,-6,14,8,'#fff7e885')}else if(j===1){for(let k=-1;k<2;k++)mixin(i,k*24,-1,1.65,k*.35)}else {c.translate(0,12);topping(i)}});
    txt(names[j][i],x+66,y+55,18,ink)
   }
  }
  const instruction=cooling?(rush?'Perfect!':'Saved!'):fail>0?toast:hint;
  pill(17,481,558,56,instruction,cooling?mint:fail>0?'#ffd3ca':cream,19);
  pill(597,481,382,56,cooling?'✓':rush?'Serve   ·   Enter':'Save drink   ·   Enter',cooling?mint:sun,23);
  sparks(dt)
 }
 function tile(x,y){for(let i=0;i<9;i++)if(inside(x,y,548+141*(i%3),135+Math.floor(i/3)*119,132,72))return i;return -1}
 function toggle(){if(ended||cooling)return;mode=mode==='rush'?'create':'rush';tone(533);reset()}
 reset();
 return {draw,move(x,y){hit=tile(x,y)},down(x,y){if(y<72&&x<309){if((x>162)===(mode==='rush'))toggle();return}if(inside(x,y,597,481,382,56))serve();else choose(tile(x,y))},key(k){if(k==='c')toggle();if(/^[1-9]$/.test(k))choose(+k-1);if(k==='enter'||k===' ')serve()}}
};
})();
(()=>{
const tau=Math.PI*2, ink='#0e1a38',gold='#ffda72',mint='#74ffda',cream='#fff7de';
const hues=['#ef527e','#35c2fa','#ffc341','#55deb1','#b483fd'],dark=['#a01753','#0864b3','#c26609','#048478','#713bb6'];
const cap=(x,a,b)=>Math.max(a,Math.min(b,x)),pick=a=>a[Math.floor(Math.random()*a.length)],arrows={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]},choose=k=>k===' '||k==='enter'||k==='space';
function kit({c,box,txt,tone}){
 const particles=[];
 function disk(x,y,r,f,b,w=2){c.beginPath();c.arc(x,y,r,0,tau);if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}}
 function lines(pts,f,b,w=2,closed=!!f){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(closed)c.closePath();if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke()}}
 function star(x,y,r,f=gold,n=4){lines(Array.from({length:n*2},(_,i)=>[x+Math.sin(i*Math.PI/n)*r*(i%2?.35:1),y-Math.cos(i*Math.PI/n)*r*(i%2?.35:1)]),f)}
 function shine(x,y,r,col){const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#fff0');disk(x,y,r,g)}
 function burst(x,y,col,n=14){for(let i=0;i<n;i++){let a=Math.random()*tau,v=40+Math.random()*150;particles.push({x,y,col:i%4?col:cream,vx:Math.cos(a)*v,vy:Math.sin(a)*v-42,r:Math.random()*6+2,life:1})}}
 function scatter(dt){c.save();for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.life-=dt*1.5;if(p.life<=0){particles.splice(i,1);continue}p.x+=dt*p.vx;p.y+=dt*p.vy;p.vy+=dt*266;c.globalAlpha=p.life;star(p.x,p.y,p.r,p.col)}c.restore()}
 function chime(up=0){[392,493.88,587.33,783.99].forEach((n,i)=>tone(n*Math.pow(2,up/12),.21,'sine',.072,i*.064))}
 function hud(title,metric,label,n,total,col){
  box(36,37,310,147,24,'#0b1939ef','#ffffff45',2);
  txt(title,59,65,16,col,'left',800);
  txt(metric,58,109,40,cream,'left',900);
  txt(label,321,113,17,'#e2edff','right',650);
  const u=265/total;for(let i=0;i<total;i++)box(59+i*u,148,u-(total>10?2:6),13,4,i<n?col:'#40516c');
 }
 function help(a,b,button,col=gold,status=''){
  box(36,338,310,185,24,'#0b1939f5','#ffffff55',2);
  txt(a,191,374,21,cream);txt(b,191,405,19,'#cddffc','center',600);
  box(57,444,268,61,16,'#020e26');box(57,439,268,60,16,col,'#ffffff80',2);
  txt(button,191,469,21,ink);
  if(status){box(36,268,310,53,16,'#0b1939ed','#ffffff55',2);txt(status,191,295,20,col)}
 }
 function button(x,y){return x>=57&&x<=325&&y>=437&&y<=506}
 return {disk,lines,star,shine,burst,scatter,chime,hud,help,button}
}
G.lantern=api=>{
 const {c,bg,box,txt,tone,end}=api,{disk,lines,star,shine,burst,scatter,chime,hud,help,button}=kit(api);
 const N=5,S=94,left=425,top=45,route=[20,21,16,15,10,5,6,11,12,13,8,7,2,3,4,9,14],lamps=[21,10,6,12,8,2,4,14];
 const pos=i=>[left+(i%N+.5)*S,top+(Math.floor(i/N)+.5)*S];
 const direction=(a,b)=>a+1===b?1:a-1===b?3:a+5===b?2:0;
 const target=route.map((i,j)=>[j===0?3:direction(i,route[j-1]),j===route.length-1?1:direction(i,route[j+1])]);
 const states=target.map(([a,b],i)=>(api.episode===1?i%3===0:api.episode===2?i%2===0:i%3!==1)&&i!==0?(Math.abs(a-b)===2?1:pick([1,2,3])):0);
 const lit=new Set(),motion=states.map(()=>0);
 let count=0,turns=0,hint=-1,focus=-1,hold=0,idle=0,msg='',win=0,done=false,foxAt=-1,head=0;
 function fits(j){return target[j].every(d=>target[j].includes((d+states[j])%4))}
 function trace(){
  const last=head;head=0;lit.clear();
  while(head<route.length&&fits(head)){lit.add(route[head]);head++}
  const prev=count;count=lamps.filter(i=>lit.has(i)).length;
  if(head>last){
   for(let i=last;i<head;i++)burst(...pos(route[i]),gold,7);
   if(count>prev){msg='Lantern lit!';hold=1.05;chime(Math.min(count,8))}
   else tone(590,.14);
  }
  if(head===route.length){win=1.6;chime(7);msg='The village is awake!';hold=3}
 }
 trace();foxAt=0;hold=0;
 function turn(i){
  let j=route.indexOf(i);if(j<0||win||done)return;
  turns++;const helping=hint===i;hint=-1;hold=idle=0;
  states[j]=(states[j]+1)%4;
  motion[j]=Math.min(.28,(motion[j]||0)+.18);
  tone(302+j*9,.075,'triangle',.06);trace();if(helping&&!win&&route[head]===i)hint=i
 }
 function showHint(){hint=route[head];focus=-1;msg='Turn the glowing tile';hold=3;idle=0;tone(554,.1)}
 function fox(x,y,t,d){
  c.save();c.translate(x,y);c.scale(d,1);c.rotate(.025*Math.cos(t*4));
  disk(0,13,16,'#fa8d40',ink,2);
  c.save();c.translate(-13,13);c.rotate(Math.sin(t*4)*.2);
  c.beginPath();c.moveTo(6,8);c.bezierCurveTo(-20,15,-30,-1,-25,-22);c.bezierCurveTo(-11,-23,-4,-2,6,8);c.fillStyle='#fc8741';c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();
  lines([[-24,-20],[-14,-15],[-13,-4],[-19,-9],[-23,-5]],'#fff4da');c.restore();
  const shape=[[-22,-28],[-9,-19],[7,-19],[23,-28],[20,-7],[24,3],[10,11],[0,15],[-14,11],[-23,3],[-19,-6]];
  lines(shape,'#ff913d',ink,2.5);
  for(let a of [-1,1]){
   lines([[a*18,-22],[a*10,-15],[a*17,-11]],'#9c3a42');
   lines([[a*21,2],[a*10,-2],[0,5],[0,13],[a*15,8]],'#fff5d6');
   disk(a*10,-4,3.5,ink);disk(a*10-1,-5,1,'#fff');
   disk(a*16,2,2.3,'#ffb295')
  }
  lines([[-4,4],[4,4],[0,8]],ink);lines([[-12,12],[0,15],[13,10],[9,19],[-5,20],[-16,26]],'#e63543',ink,1.2);
  c.restore()
 }
 function lantern(x,y,on,t){
  if(on)shine(x,y,40,'#ffc244bc');
  lines([[x,y-21],[x,y+21]],null,'#241837',3);
  box(x-12,y-15,24,30,9,on?'#ff632c':'#744660','#291633',2);
  box(x-6,y-13,12,25,6,on?'#ffda6e':'#ac6b74');
  box(x-9,y-18,18,5,2,ink);box(x-9,y+13,18,5,2,ink);
  if(on)star(x,y,7+Math.sin(t*4),cream)
 }
 function tree(x,y){
  lines([[x,y+18],[x,y+30]],null,'#99533e',5);
  for(let n=0;n<3;n++)lines([[x,y-34+n*15],[x+14+n*5,y-8+n*14],[x-14-n*5,y-8+n*14]],['#689e83','#418978','#30685e'][n],ink,2)
 }
 function house(x,y,on){
  box(x-22,y-11,44,37,3,on?'#ffc07e':'#8b5569',ink,2);
  for(let d of [-1,1]){
   box(x+d*13-6,y-3,12,13,2,on?'#fff292':'#352847',ink,1);
   lines([[x+d*13,y-1],[x+d*13,y+10]],null,'#7a4349',1)
  }
  box(x-5,y+10,10,16,2,ink);
  lines([[x-30,y-7],[x-12,y-26],[x+12,y-26],[x+30,y-7]],'#d34c56',ink,3);
  lines([[x-31,y-8],[x+31,y-8]],null,'#ffbc75',3)
 }
 function chooseAt(x,y){
  if(button(x,y)){showHint();return}
  const u=Math.floor((x-left)/S),v=Math.floor((y-top)/S);
  if(u>=0&&v>=0&&u<N&&v<N){focus=-1;turn(v*5+u)}
 }
 return {down:chooseAt,key(k){
  if(win||done)return;
  if(k==='h')return showHint();
  if(focus<0)focus=route[head]??20;
  if(arrows[k]){let [dx,dy]=arrows[k];focus=cap(focus%5+dx,0,4)+5*cap(Math.floor(focus/5)+dy,0,4)}
  else if(choose(k))turn(focus)
 },
 draw(dt,t){
  if(done)return;
  bg(.39-.27*count/8);idle+=dt;hold-=dt;if(idle>6.5&&!win&&hint<0)showHint();
  for(let i=0;i<32;i++){const x=25+(i*179)%951+8*Math.sin(i+t),y=570-(i*103+14*t)%600;star(x,y,2+1.6*Math.sin(i+t*2),gold)}
  hud('GUIDE THE FOX',count+' / 8','Lanterns',count,8,gold);
  help('Tap a path to turn it.','Light the way home.','Show the next tile',gold,hold>0?msg:'');
  box(left-11,top-11,S*N+22,S*N+22,24,'#160f30e8','#ffa878',3);
  for(let i=0;i<25;i++){
   const j=route.indexOf(i),[x,y]=pos(i),on=lit.has(i),litHouse=count>Math.floor(i*7/25);
   const hi=hint===i||focus===i;
   box(x-45,y-45,90,90,13,j<0?'#153541':on?'#a85631':hi?'#685379':'#413563',hi?gold:on?'#ffac55':j<0?'#215164':'#7b6895',hi?4:2);
   if(j<0){if(i%2)tree(x,y);else house(x,y,litHouse);continue}
   motion[j]=Math.max(0,motion[j]-dt);
   c.save();c.translate(x,y);c.rotate((states[j]-(motion[j]/.18)**2)*Math.PI/2);
   let pts=target[j].map(n=>[Math.sin(n*Math.PI/2)*46,-Math.cos(n*Math.PI/2)*46]);pts.splice(1,0,[0,0]);
   lines(pts,null,'#150f23',24);lines(pts,null,on?'#ffb246':'#ac9ec1',19);lines(pts,null,on?'#fffbad':'#dbcbd0',8);
   c.restore();
   if(lamps.includes(i))lantern(x+23,y-20,on,t);
   if(hi){for(let k=0;k<4;k++)star(x+37*(k%2?1:-1),y+36*(k>=2?1:-1),6+Math.sin(t*7),gold)}
  }
  lines([[left-42,top+S*4.5],[left-13,top+S*4.5]],null,'#d9872d',15);
  lines([[left-42,top+S*4.5],[left-13,top+S*4.5]],null,'#fff5aa',6);
  house(949,top+2.5*S,true);
  foxAt+=(Math.max(0,head-1)-foxAt)*Math.min(1,dt*9);
  const p=Math.floor(foxAt),f=foxAt-p,[x,y]=pos(route[p]),[xx,yy]=pos(route[Math.min(route.length-1,p+1)]);
  fox(x+(xx-x)*f,y+(yy-y)*f+Math.sin(4*t)*2,t,xx<x?-1:1);
  scatter(dt);
  if(win){win-=dt;if(win<=0){done=true;end('The village is glowing!','8 lanterns • '+turns+' turns',3)}}
 }};
};
})();
