
'use strict';
const data=window.LMN_ARCADE_MEDIA, words={"1/c1":["Excuse me",33,"Noura"],"1/c4":["I'm Ahmed",43,"Ahmed"],"1/c5":["What's your name?",47,"Ahmed"],"1/c10":["Thank you",65,"Ahmed"],"2/c1":["Good morning",211,"Khaleed"],"2/c3":["What's your name?",213,"Khaleed"],"2/c5":["Nice to meet you",215,"Ahmed"],"2/c7":["Thank you",216,"Ahmed"],"2/c13":["My backpack",226,"Ahmed"],"2/c16":["Lunch",228,"Ms Jackson"],"2/c17":["Shoes",232,"Ms Jackson"],"2/c18":["Water bottle",234,"Ahmed"],"2/c33":["Put your lunch in your bin",256,"Ms Jackson"],"2/c57":["Pay attention.",5096,"Mr. Glover"],"3/c1":["Desk",346,"Ms Jackson"],"3/c2":["Chair",350,"Ms Jackson"],"3/c4":["Your desk",354,"Ms Jackson"],"3/c29":["Thanks",393,"Ahmed"],"3/c33":["I'm from Malaysia",401,"Ahmed"],"3/c47":["I speak Malay",419,"Ahmed"],"3/c28":["Nice to meet you",423,"Ahmed"],"4/c17":["Please stand",518,"Ms Jackson"],"4/c19":["Sit down",521,"Ms Jackson"],"4/c37":["Lunch",547,"Ahmed"],"4/c1":["Good morning, everyone",583,"Ms Jackson"],"4/c3":["What day is it?",587,"Ms Jackson"],"5/c1":["Quiet",641,"Ms Jackson"],"5/c3":["Listen",647,"Ms Jackson"],"5/c12":["I'm here",661,"Ahmed"],"5/c13":["Ahmed",5091,"Mr. Glover"],"5/c43":["Show me the office",714,"Ahmed"],"5/s26":["Take this paper.",682,"Ms Jackson"],"5/s32":["Go to the office.",745,"Ms Jackson"],"5/c30":["Please take this to the office",758,"Ms Jackson"],"6/c1":["Go",794,"Kyle"],"6/c2":["Let's go",798,"Kyle"],"6/c5":["Home",802,"Amara"],"6/c22":["I don't understand",843,"Ahmed"],"6/c25":["Please say it again",850,"Ahmed"],"6/c29":["I understand",858,"Ahmed"],"6/c52":["Follow me",911,"Kyle"],"6/c56":["Come on, follow us",927,"Kyle"],"6/c10":["We're going to the office",932,"Kyle"],"7/c1":["Hallway",1018,"Amara"],"7/c3":["This is the hallway",1022,"Amara"],"7/c15":["Where is the washroom?",1053,"Ahmed"],"7/c16":["The washroom is here",1057,"Kyle"],"7/c37":["Wash your hands",1105,"Kyle"],"8/say":["Listen and say it.",22,"Ms. Jackson"],"8/again":["No, try again.",5080,"Ms. Lee"],"8/good":["Well done!",5094,"Mr. Glover"],"8/done":["Congratulations!",5095,"Mr. Glover"],"8/c2":["Good morning",1228,"Amara"],"8/c4":["Paper",1232,"Amara"],"8/c5":["This paper",1236,"Amara"],"8/c8":["Here you go",1244,"Amara"],"8/c15":["Secretary",1252,"Ms Lopez"],"8/c16":["I'm Ms Lopez",1256,"Ms Lopez"],"8/c17":["I'm the secretary",1260,"Ms Lopez"],"8/c23":["Can you help me?",1277,"Ahmed"],"8/c24":["I can help you",1281,"Ms Lopez"],"8/c29":["I need help, please",1289,"Ahmed"],"8/c33":["Come in",1290,"Ms Lee"],"8/c34":["I'm Ms Lee",1294,"Ms Lee"],"8/c35":["Principal",1298,"Ms Lee"],"8/c36":["I'm the principal",1302,"Ms Lee"],"8/c40":["I help students",1309,"Ms Lee"],"8/c39":["What do you do here?",1313,"Ahmed"],"8/c41":["Students",1317,"Ahmed"],"8/c42":["Teachers",1321,"Ahmed"],"8/c45":["For me?",1333,"Ahmed"],"8/c46":["This is for you",1335,"Ms Lee"],"8/c47":["What is this?",1339,"Ahmed"],"8/c48":["Medal",4950,"Ms. Lee"],"8/c49":["It's your medal",4951,"Ms. Lee"],"8/c50":["Thank you, Ms Lee",1348,"Ahmed"],"8/c58":["Back to class",1353,"Ms Lopez"],"8/c52":["It's yours",1354,"Ms Lee"],"8/c55":["Take care of it",1355,"Ms Lee"],"8/s20":["I work here in the office.",1356,"Ms Lopez"],"8/s49":["It's your medal.",4951,"Ms. Lee"],"u1/juice":["juice",4100,"Mr. Glover"],"u1/cookie":["a cookie",4101,"Mr. Glover"],"u1/juiceP":["Juice, please.",4102,"Ahmed"],"u1/cookieP":["A cookie, please.",4103,"Ahmed"],"u1/chicken":["chicken",4300,"Mr. Glover"],"u1/chickenP":["Chicken, please.",4310,"Ahmed"],"u1/fish":["fish",4301,"Mr. Glover"],"u1/fishP":["Fish, please.",4311,"Yasmin"],"u1/apple":["an apple",4302,"Mr. Glover"],"u1/appleP":["An apple, please.",4312,"Yasmin"],"u1/water":["water",4303,"Mr. Glover"],"u1/waterP":["Water, please.",4313,"Yasmin"],"u1/tea":["tea",4304,"Mr. Glover"],"u1/teaP":["Tea for me, please.",4314,"Mom"],"intro":["Pay attention. What goes away?",4910,"Mr. Glover"],"which":["Which pictures match the words?",4911,"Ms. Lee"],"undercover":["Who is it? Cross out the people who are not talking.",4912,"Mr. Glover"],"mangaIntro":["Who says this? Put the words with the picture.",4913,"Ms. Lee"],"beatIntro":["Click on the correct picture when you see the star.",4914,"Mr. Glover"],"escapeIntro":["Pick the right numbers to get your medal.",4915,"Mr. Glover"],"walkIntro":["Walk around. Find who is talking.",4916,"Ms. Lee"],"imIntro":["Is this the person speaking? Yes or no?",4917,"Ms. Lee"],"beatReward":["Well done!",4920,"Mr. Glover"],"cafe/thanks":["Thank you.",5009,"Yasmin"],"cafe/canWater":["Can I have some water, please?",5010,"Yasmin"],"cafe/canApple":["Can I have an apple, please?",5011,"Yasmin"],"cafe/0":["I’ll have a cookie, please.",5050,"Mr. Glover"],"cafe/1":["Thanks!",5051,"Mr. Glover"],"cafe/2":["I’d like some juice, please.",5052,"Mr. Glover"],"cafe/3":["Awesome!",5053,"Mr. Glover"],"cafe/4":["May I have some chicken, please?",5054,"Mr. Glover"],"cafe/5":["Thank you!",5055,"Mr. Glover"],"imAgain":["No, try again.",5080,"Ms. Lee"],"imDifferent":["OK, it’s not the right person. So who is it?",5081,"Ms. Lee"],"imWho":["So who is it?",5082,"Ms. Lee"],"imName/ahmed":["Ahmed",5083,"Ms. Lee"],"imName/lopez":["Ms. Lopez",5084,"Ms. Lee"],"imName/lee":["Ms. Lee",5085,"Ms. Lee"],"imName/jackson":["Ms. Jackson",5086,"Ms. Lee"],"imName/noura":["Noura",5087,"Ms. Lee"],"grabIntro":["Listen and grab the right one.",5090,"Ms. Lee"],"avIntro":["Listen and pick the right answer.",5093,"Mr. Glover"],"pairsIntro":["Which pictures match the words?",4911,"Ms. Lee"]};
const games={}, $=id=>document.getElementById(id),root=$('playfield');
words.cafeIntro=['Listen to the customer. Choose the item. Serve it.',null,'Dmitri'];
const menu=[
['pairs','Concentration','Match each word to its picture. Find 12 pairs. You have 30 tries. Only a mismatch costs a try.','Remember',1224,'8/c4'],
['vanish','The Disappearing Act','Pay attention. What goes away?','Remember',1225,'8/c48'],
['robot','Robot Ahmed','Which pictures match the words?','Build',790,'5/s26'],
['sleuth','Undercover Classmate','Who is it? Cross out the people who are not talking.','Listen',341,'8/c17'],
['manga','Manga Madness','Who says this? Put the words with the picture.','Speak',1225,'8/c39'],
['beat','Beat the Bell','Click on the correct picture when you see the star.','Listen',636,'4/c17'],
['escape','The Great LMN Escape','Listen and pick the right answer.','Build',1224,'8/c48'],
['radio','Walkie-Talkie Rescue','Walk around. Find who is talking.','Listen',793,'7/c15'],
['cafe','The LMN Café','Listen to the customer. Choose the item. Serve it.','Speak',1224,'8/c8'],
['impostor','Spot the Impostor','Is this the person speaking? Yes or no?','Remember',1226,'8/c17'],
['sketch','Sketch and Reveal','Listen. Tap the matching picture below. Find three to reveal the scene.','Build',1225,'8/c41'],
['express','Grab It','Listen and grab the right one.','Listen',206,'8/c48'],
['adventure','Choose Your Own Anime Adventure','Listen and pick the right answer.','Speak',1226,'8/c23']];
const chosenGames=[0,1,3,4,5,6,7,8,9,11];
// Enable only after the matching Adam Voice Changer recording is attached as picker-intro.mp3.
const pickerIntroReady=true;
const pickerIntroSrc='./picker-intro.mp3';
const pics={},iconPaths={
 image:'<rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="9" r="1.3"/><path d="M2 18l6-5 3 3 4-6 7 7"/>',
 word:'<path d="M3 4h18v4H3zM3 13h18M3 18h11" fill="currentColor"/>',
 play:'<path d="M6 4L20 12 6 20Z" fill="currentColor"/>',arrow:'<path d="M4 12H20M13 5L20 12 13 19"/>',back:'<path d="M20 12H4M11 5L4 12 11 19"/>',
 tick:'<path d="M3 12L9 18 21 5"/>',star:'<path fill="currentColor" d="M12 2L15.2 8.5 22 9.5 17 14.3 18.3 21.5 12 18 5.7 21.5 7 14.3 2 9.5 8.8 8.5Z"/>',
 sound:'<path d="M3 9H7L12 4V20L7 15H3Z" fill="currentColor"/><path d="M16 8Q20 12 16 16M19 4Q26 12 19 20"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18V22M8 22H16"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="5"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
 reset:'<path d="M3 5V11H9 M3 11A9 9 0 1 1 5 18"/>',close:'<path d="M5 5L19 19M19 5L5 19"/>',
 lock:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M7 10V7a5 5 0 1 1 10 0V10M12 15v2"/>',
 heart:'<path d="M12 21L3 12C-2 4 7 0 12 6C17 0 26 4 21 12Z" fill="currentColor"/>',
 eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 1 1 5 2.4q-2 1-2 2.6M12 17v.1"/>',
 pad:'<path d="M6 5H18Q21 5 22 15Q23 22 17 16H7Q1 22 2 15Q3 5 6 5Z"/><path d="M6 10.5H10M8 8.5V12.5M15 11h.1M18 9h.1"/>',
 notes:'<path d="M13 4H3V21H20V12M9 11L18 2L22 6L13 15L8 16Z"/>'};
const icon=(key)=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">'+(iconPaths[key==='check'?'tick':key]||'')+'</svg>';
const url=id=>{if(!pics[id]){const [type,bytes]=data[id];pics[id]=URL.createObjectURL(new Blob([Uint8Array.from(atob(bytes),ch=>ch.charCodeAt(0))],{type}))}return pics[id]};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pic=(id,alt='',cls='')=>'<img alt="'+esc(alt)+'" draggable="false" class="'+cls+'" src="'+url(id)+'">';
const line=k=>words[k][0],pad=n=>String(n).padStart(2,'0');
function shuffle(arr){let r=arr.slice();for(let i=r.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
let now=-1,serial=0,model='',timer,localAudio=null,ctx=null,killers=[],pausedForVoice=false,tab='All games',homeY=0,saveFocus=null;
const clearRun=()=>{serial++;killers.splice(0).forEach(f=>f());quiet();clearTimeout(timer);$('msg').hidden=true;root.replaceChildren()};
const carried=new URLSearchParams(location.search);
const complete=new Set((carried.get('played')||'').split(',').filter(n=>/^\d{1,2}$/.test(n)).map(Number).filter(n=>chosenGames.includes(n))),takes=new Map();
if(carried.has('played')){carried.delete('played');try{history.replaceState(null,'',location.pathname+(carried.size?'?'+carried:'')+location.hash)}catch{}}
function feedback(text,yes=true){const e=$('msg');clearTimeout(timer);e.hidden=false;e.textContent=(yes?'✓  ':'↺  ')+text;e.className=yes?'yes':'no';timer=setTimeout(()=>e.hidden=true,yes?1750:4600)}
const audioctx=()=>{if(!ctx)ctx=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{});return ctx};
function tone(k){
 if(pausedForVoice||!window.AudioContext)return;
 try{
 const c=audioctx();const pitches={ok:[523,784],no:[310,245],tick:[730],bell:[880,1320],win:[392,523,659,784,1046]}[k]||[530];
 pitches.forEach((v,i)=>{let n=c.createOscillator(),a=c.createGain(),t=c.currentTime+i*.083;n.frequency.value=v;n.type='sine';a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(k==='tick'?.025:.071,t+.01);a.gain.exponentialRampToValueAtTime(.0001,t+(k==='tick'?.08:.31));n.connect(a).connect(c.destination);n.start(t);n.stop(t+.34)})
 }catch{}
}
function quiet(keepGlobe=false){if(!keepGlobe)closeGlobe();if(localAudio)localAudio()}
function playClip(src,keepGlobe=false,onFrame=null,warmed=null){quiet(keepGlobe);return new Promise(resolve=>{
 let player=warmed||new Audio();player.src=src;let done=false;
 const finish=ok=>{if(done)return;done=true;player.onended=null;player.onerror=null;player.pause();if(localAudio===cancel)localAudio=null;$('listen').classList.remove('speaking');resolve(ok)};
 const cancel=localAudio=()=>finish(false);
 if(onFrame){
  player.onplaying=()=>{const step=()=>{if(done||player.paused)return;onFrame(player);requestAnimationFrame(step)};step()}
 }
 player.onended=()=>finish(true);player.onerror=()=>finish(false);$('listen').classList.add('speaking');
 player.play().catch(error=>{
  if(!done&&error.name==='NotAllowedError'&&!keepGlobe){
   const button=now===-1?$('pickerReplay'):$('readIntro');
   if(button&&!button.hidden){button.classList.add('listen-needed');button.addEventListener('click',()=>button.classList.remove('listen-needed'),{once:true})}
  }
  finish(false)
 })
})}
// Only teacher-approved WAVs go into the portable copy. Student takes never enter this map.
const soundKey=k=>k==='8/s49'?'8/c49':k;
const hasClip=k=>k==='cafeIntro'||words[soundKey(k)]?.[1]!=null;
const modelSrc=k=>k==='cafeIntro'?'/lesson-play/audio/cafe-intro.mp3':hasClip(k)?url(words[soundKey(k)][1]):'';
const say=k=>!pausedForVoice&&hasClip(k)?playClip(modelSrc(k)):Promise.resolve(false);
function updateListen(k){const b=$('listen');b.disabled=!hasClip(k);b.title=b.disabled?'Recording pending':'Listen';b.setAttribute('aria-label',b.title)}
const arcadeLocale = (() => {
  const languages = new Map([["am","Amharic"],["ti","Tigrinya"],["so","Somali"],["ar","Arabic"],["bn","Bengali"],["ms","Malay"],["th","Thai"],["ab","Abkhaz"],["ace","Acehnese"],["ach","Acholi"],["aa","Afar"],["af","Afrikaans"],["sq","Albanian"],["alz","Alur"],["hy","Armenian"],["as","Assamese"],["av","Avar"],["awa","Awadhi"],["ay","Aymara"],["az","Azerbaijani"],["ban","Balinese"],["bal","Baluchi"],["bm","Bambara"],["bci","Baoulé"],["ba","Bashkir"],["eu","Basque"],["btx","Batak Karo"],["bts","Batak Simalungun"],["bbc","Batak Toba"],["be","Belarusian"],["bem","Bemba"],["bew","Betawi"],["bho","Bhojpuri"],["bik","Bikol"],["bs","Bosnian"],["br","Breton"],["bg","Bulgarian"],["bua","Buryat"],["yue","Cantonese"],["ca","Catalan"],["ceb","Cebuano"],["ch","Chamorro"],["ce","Chechen"],["ny","Chichewa (Nyanja)"],["zh-CN","Chinese (Simplified)"],["zh-TW","Chinese (Traditional)"],["chk","Chuukese"],["cv","Chuvash"],["co","Corsican"],["crh","Crimean Tatar"],["crh-Latn","Crimean Tatar (Latin)"],["hr","Croatian"],["cs","Czech"],["da","Danish"],["fa-AF","Dari"],["din","Dinka"],["dv","Divehi"],["doi","Dogri"],["dov","Dombe"],["nl","Dutch"],["dyu","Dyula"],["dz","Dzongkha"],["en","English"],["eo","Esperanto"],["et","Estonian"],["ee","Ewe"],["fo","Faroese"],["fj","Fijian"],["tl","Filipino (Tagalog)"],["fi","Finnish"],["fon","Fon"],["fr","French"],["fr-CA","French (Canada)"],["fr-FR","French (France)"],["fy","Frisian"],["fur","Friulian"],["ff","Fulfulde"],["gaa","Ga"],["gl","Galician"],["lg","Ganda (Luganda)"],["ka","Georgian"],["de","German"],["el","Greek"],["gn","Guarani"],["gu","Gujarati"],["ht","Haitian Creole"],["cnh","Hakha Chin"],["ha","Hausa"],["haw","Hawaiian"],["hil","Hiligaynon"],["hi","Hindi"],["hmn","Hmong"],["hu","Hungarian"],["hrx","Hunsrik"],["iba","Iban"],["is","Icelandic"],["ig","Igbo"],["ilo","Iloko"],["id","Indonesian"],["iu-Latn","Inuktut (Latin)"],["iu","Inuktut (Syllabics)"],["ga","Irish"],["it","Italian"],["jam","Jamaican Patois"],["ja","Japanese"],["kac","Jingpo"],["kl","Kalaallisut"],["kn","Kannada"],["kr","Kanuri"],["pam","Kapampangan"],["kk","Kazakh"],["kha","Khasi"],["km","Khmer"],["cgg","Kiga"],["kg","Kikongo"],["rw","Kinyarwanda"],["ktu","Kituba"],["trp","Kokborok"],["kv","Komi"],["gom","Konkani"],["ko","Korean"],["kri","Krio"],["ku","Kurdish (Kurmanji)"],["ckb","Kurdish (Sorani)"],["ky","Kyrgyz"],["lo","Lao"],["ltg","Latgalian"],["la","Latin"],["lv","Latvian"],["lij","Ligurian"],["li","Limburgan"],["ln","Lingala"],["lt","Lithuanian"],["lmo","Lombard"],["luo","Luo"],["lb","Luxembourgish"],["mk","Macedonian"],["mad","Madurese"],["mai","Maithili"],["mak","Makassar"],["mg","Malagasy"],["ms-Arab","Malay (Jawi)"],["ml","Malayalam"],["mt","Maltese"],["mam","Mam"],["gv","Manx"],["mi","Maori"],["mr","Marathi"],["mh","Marshallese"],["mwr","Marwadi"],["mfe","Mauritian Creole"],["chm","Meadow Mari"],["mni-Mtei","Meiteilon (Manipuri)"],["min","Minang"],["lus","Mizo"],["mn","Mongolian"],["my","Myanmar (Burmese)"],["nhe","Nahuatl (Eastern Huasteca)"],["ndc-ZW","Ndau"],["nr","Ndebele (South)"],["new","Nepalbhasa (Newari)"],["ne","Nepali"],["bm-Nkoo","NKo"],["nso","Northern Sotho (Sepedi)"],["no","Norwegian"],["nus","Nuer"],["oc","Occitan"],["or","Odia (Oriya)"],["om","Oromo"],["os","Ossetian"],["pag","Pangasinan"],["pap","Papiamento"],["ps","Pashto"],["fa","Persian"],["pl","Polish"],["pt","Portuguese"],["pt-BR","Portuguese (Brazil)"],["pt-PT","Portuguese (Portugal)"],["pa","Punjabi"],["pa-Arab","Punjabi (Shahmukhi)"],["qu","Quechua"],["kek","Qʼeqchiʼ"],["rom","Romani"],["ro","Romanian"],["rn","Rundi"],["ru","Russian"],["se","Sami (North)"],["sm","Samoan"],["sg","Sango"],["sa","Sanskrit"],["sat-Latn","Santali (Latin)"],["sat","Santali (Ol Chiki)"],["gd","Scots Gaelic"],["sr","Serbian"],["st","Sesotho"],["crs","Seychellois Creole"],["shn","Shan"],["sn","Shona"],["scn","Sicilian"],["szl","Silesian"],["sd","Sindhi"],["si","Sinhala (Sinhalese)"],["sk","Slovak"],["sl","Slovenian"],["es","Spanish"],["su","Sundanese"],["sus","Susu"],["sw","Swahili"],["ss","Swati"],["sv","Swedish"],["ty","Tahitian"],["tg","Tajik"],["ber-Latn","Tamazight"],["ber","Tamazight (Tifinagh)"],["ta","Tamil"],["tt","Tatar"],["te","Telugu"],["tet","Tetum"],["bo","Tibetan"],["tiv","Tiv"],["tpi","Tok Pisin"],["to","Tongan"],["lua","Tshiluba"],["ts","Tsonga"],["tn","Tswana"],["tcy","Tulu"],["tum","Tumbuka"],["tr","Turkish"],["tk","Turkmen"],["tyv","Tuvan"],["ak","Twi (Akan)"],["udm","Udmurt"],["uk","Ukrainian"],["ur","Urdu"],["ug","Uyghur"],["uz","Uzbek"],["ve","Venda"],["vec","Venetian"],["vi","Vietnamese"],["war","Waray"],["cy","Welsh"],["wo","Wolof"],["xh","Xhosa"],["sah","Yakut"],["yi","Yiddish"],["yo","Yoruba"],["yua","Yucatec Maya"],["zap","Zapotec"],["zu","Zulu"]]);
  const host = 'https://app.lmntree-english.com';
  const lookup = new Map([...languages.keys()].map(code=>[code.toLowerCase(),code]));
  const read = (store,key) => {try{return window[store].getItem(key)||''}catch{return ''}};
  const beta = () => location.origin===host && read('sessionStorage','lmn.rhg-beta.v1')==='yes';
  function list(){
    const rows=Array.from(languages,([code,name])=>({code,name}));
    if(beta())rows.push({code:'rhg',name:'Rohingya (Beta)'});
    return rows;
  }
  function normalize(code){
    const raw=String(code||'').trim().toLowerCase().replace(/_/g,'-');
    if(raw==='rhg')return beta()?'rhg':'';
    if(raw==='ar-levant'||!/^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,4}$/.test(raw))return '';
    if(/^zh(?:-|$)/.test(raw))return /-(?:tw|hk|mo|hant)(?:-|$)/.test(raw)?'zh-TW':'zh-CN';
    return lookup.get(raw)||lookup.get(raw.split('-')[0])||'';
  }
  function chosen(){
    const params=new URLSearchParams(location.search);
    if(params.has('lmnLang'))return normalize(params.get('lmnLang'));
    if(read('sessionStorage','lmn.language-signed-out.v1')==='yes')return '';if(window!==window.parent)try{const context=window.parent.LmnShortcutFrame?.context(window);const lang=normalize(context?.lmnLang||context?.language||context?.lang);if(lang)return lang}catch{}
    const scope=params.get('preview')==='1'||params.get('from')==='demo'?'preview':'code';
    return normalize(read('sessionStorage','lmn.study-language.v1.'+scope))||normalize(read('localStorage','lmnLang'));
  }
  function clean(t){
    if(typeof t!=='string'||t.length>1500)return '';
    return t.replace(/&(?:#(x[0-9a-f]+|[0-9]+)|(amp|lt|gt|quot|apos));/gi,(entity,num,name)=>{
      if(!num)return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[name.toLowerCase()];
      const cp=num[0].toLowerCase()==='x'?parseInt(num.slice(1),16):Number(num);
      return cp>0&&cp<=0x10ffff&&(cp<0xd800||cp>0xdfff)?String.fromCodePoint(cp):entity;
    }).trim();
  }
  const result=(text='',path='',notice='')=>({text,path,notice});
  const noText='Translation unavailable. Try again or choose another language.';
  const noVoice='Audio unavailable. You can still read the translation.';
  const textCache=new Map(),clipCache=new Map();
  function save(cache,key,value){
    if(cache.size>=24)cache.delete(cache.keys().next().value);
    cache.set(key,value);return value;
  }
  const resolved=new Map();
  async function loadTranslation(text,lang,signal){
    if(signal?.aborted||!lang||lang==='en')return null;
    const base=lang.split('-')[0],target=['so','ti','rhg'].includes(base)?base:lang;
    const key=target+'\n'+text;if(resolved.has(key))return resolved.get(key);
    let written='';
    try{const {resolveTranslation}=await import('/unit1-decks/u1l3/translate.js?v=directions3');
      const result=await resolveTranslation(text,target,signal,value=>written=value);
      const value=result||{text:written,audio:null};
      if(value?.text||value?.audio){if(!['so','ti','rhg'].includes(base)){if(resolved.size>=30)resolved.delete(resolved.keys().next().value);resolved.set(key,value)}return value}
    }catch{if(written)return {text:written,audio:null}}
    return null;
  }
  async function translate(text,lang,signal){const r=await loadTranslation(text,lang,signal);return r?{text:r.text||'',path:r.audio||''}:{text:'',notice:'Translation unavailable. Try again or change language.'}}
  async function audio(text,lang,translated,signal){const r=await loadTranslation(text,lang,signal);return r?{text:r.text||translated,path:r.audio||'',notice:r.audio?'':'Audio unavailable. You can read the directions.'}:{text:translated,path:'',notice:'Audio unavailable. You can read the directions.'}}
  return {list,normalize,chosen,translate,audio};
})();
function getLangList(){return arcadeLocale.list()}
function getLearnerLanguage(){return arcadeLocale.chosen()}
async function translateDirection(english,lang,signal){return arcadeLocale.translate(english,lang,signal)}
async function directionAudio(english,lang,translated,signal){return arcadeLocale.audio(english,lang,translated,signal)}
const written={"fr":["Associe chaque mot à son image. Trouve 12 paires. Tu peux faire 30 erreurs.","Fais attention. Qu’est-ce qui disparaît ?","Quelles images correspondent aux mots ?","Qui est-ce ? Barre les personnes qui ne parlent pas.","Qui dit ça ? Associe les mots à la bonne image.","Clique sur la bonne image quand tu vois l’étoile.","Choisis les bons numéros pour obtenir ta médaille.","Promène-toi. Trouve qui parle.","Écoute le client. Choisis l’article demandé. Sers-le.","Est-ce cette personne qui parle ? Oui ou non ?","Écoute. Touche la bonne image en bas. Trouve trois images pour voir la scène.","Écoute et attrape le bon objet.","Écoute et choisis la bonne réponse.","Associe chaque expression à son image. Trouve 12 paires. Tu peux faire 30 erreurs.","Touche un mot pour l’écouter. Puis fais-le glisser dans l’espace vide.","Termine un autre jeu pour débloquer « Concentration ».","Touche les mots pour les écouter. Fais-les glisser vers une image. Appuie sur « Run ».","Épelle le dernier mot.","D’accord, ce n’est pas la bonne personne. Alors, qui est-ce ?","Alors, qui est-ce ?","Écoute les noms. Fais glisser le nom sur l’image.","Touche une réponse pour l’écouter. Fais-la glisser dans la bulle d’Ahmed."],"es":["Une cada palabra con su imagen. Encuentra 12 parejas. Puedes cometer 30 errores.","Presta atención. ¿Qué desaparece?","¿Qué imágenes corresponden a las palabras?","¿Quién es? Tacha a las personas que no están hablando.","¿Quién dice esto? Une las palabras con la imagen correcta.","Haz clic en la imagen correcta cuando veas la estrella.","Elige los números correctos para ganar tu medalla.","Camina por el lugar. Encuentra a la persona que habla.","Escucha al cliente. Elige lo que pidió. Sírveselo.","¿Es esta la persona que habla? ¿Sí o no?","Escucha. Toca la imagen correcta de abajo. Encuentra tres imágenes para ver la escena.","Escucha y atrapa el objeto correcto.","Escucha y elige la respuesta correcta.","Une cada frase con su imagen. Encuentra 12 parejas. Puedes cometer 30 errores.","Toca una palabra para escucharla. Luego arrástrala al espacio vacío.","Termina otro juego para desbloquear «Concentration».","Toca las palabras para escucharlas. Arrástralas a una imagen. Pulsa «Run».","Deletrea la última palabra.","De acuerdo, no es la persona correcta. Entonces, ¿quién es?","Entonces, ¿quién es?","Escucha los nombres. Arrastra el nombre hasta la imagen.","Toca una respuesta para escucharla. Arrástrala al globo de diálogo de Ahmed."],"ar":["صِلْ كل كلمة بصورتها. اعثر على ١٢ زوجًا. يمكنك أن تخطئ ٣٠ مرات.","انتبه. ما الذي يختفي؟","أيّ صور تطابق الكلمات؟","من هذا؟ اشطب الأشخاص الذين لا يتحدثون.","من يقول هذا؟ ضع الكلمات مع الصورة المناسبة.","عندما ترى النجمة، اضغط على الصورة الصحيحة.","اختر الأرقام الصحيحة لتحصل على ميداليتك.","تجوّل. ابحث عمّن يتكلم.","استمع إلى الزبون. اختر ما طلبه. قدّمه له.","هل هذا هو الشخص الذي يتكلم؟ نعم أم لا؟","استمع. اضغط على الصورة المناسبة في الأسفل. اعثر على ثلاث صور لترى المشهد.","استمع وأمسك بالشيء الصحيح.","استمع واختر الإجابة الصحيحة.","صِلْ كل عبارة بصورتها. اعثر على ١٢ زوجًا. يمكنك أن تخطئ ٣٠ مرات.","اضغط على كلمة لتسمعها. ثم اسحبها إلى الفراغ.","أكمل لعبة أخرى لتفتح لعبة «Concentration».","اضغط لتستمع. اسحب الكلمات إلى صورة. اضغط على «Run».","تهجَّ الكلمة الأخيرة.","حسنًا، ليس هذا الشخص الصحيح. إذًا، من هو؟","إذًا، من هو؟","استمع إلى الأسماء. اسحب الاسم إلى الصورة.","اضغط على إجابة لتسمعها. اسحبها إلى فقاعة كلام أحمد."],"so":["Erey kasta ku aaddi sawirkiisa. Hel 12 lammaane. Waxaad khaldami kartaa 30 jeer.","Si fiican u fiiri. Maxaa baaba’aya?","Sawirradee ayaa ku habboon ereyada?","Waa kuma? Xariiq ku dul jiid dadka aan hadleyn.","Yaa sidan leh? Ereyada ku aaddi sawirka ku habboon.","Markaad aragto xiddigta, guji sawirka saxda ah.","Dooro lambarrada saxda ah si aad u hesho billaddaada.","Hareeraha soco. Raadi qofka hadlaya.","Dhegeyso macmiilka. Dooro waxa uu dalbaday. U keen.","Kani ma qofka hadlaya baa? Haa mise maya?","Dhegeyso. Taabo sawirka saxda ah ee hoose. Hel saddex sawir si aad u aragto muuqaalka.","Dhegeyso oo qabso shayga saxda ah.","Dhegeyso oo dooro jawaabta saxda ah.","Weedh kasta ku aaddi sawirkeeda. Hel 12 lammaane. Waxaad khaldami kartaa 30 jeer.","Taabo erey si aad u maqasho. Dabadeed u jiid meesha bannaan.","Dhammee ciyaar kale si aad u furto ciyaarta «Concentration».","Taabo si aad u maqasho. Ereyada u jiid sawir. Riix «Run».","Higgaadi ereyga ugu dambeeya.","Hagaag, kani ma aha qofkii saxda ahaa. Haddaba, waa kuma?","Haddaba, waa kuma?","Dhegeyso magacyada. Magaca u jiid sawirka.","Taabo jawaab si aad u maqasho. U jiid meesha hadalka Axmed ku qoran yahay."],"ti":["ንነፍሲ ወከፍ ቃል ምስ ስእሉ ኣዛምድ። 12 ጽምዲ ርኸብ። 30 ግዜ ክትጋገ ትኽእል ኢኻ።","ኣስተብህል። እንታይ ይጠፍእ፧","ኣየኖት ስእልታት ምስቶም ቃላት ይሰማምዑ፧","መን እዩ፧ ነቶም ዘይዛረቡ ሰባት ሰርዞም።","ነዚ መን ይብሎ፧ ነቶም ቃላት ምስቲ ስእሊ ኣዛምዶም።","ነቲ ኮኾብ ምስ ረኣኻ፡ ነቲ ቅኑዕ ስእሊ ጠውቕ።","መዳልያኻ ንምርካብ ነቶም ቅኑዓት ቁጽርታት ምረጽ።","ተዘዋወር። መን ይዛረብ ከም ዘሎ ድለ።","ነቲ ዓሚል ስምዓዮ። ነቲ ዝኣዘዞ ምረጽ። ኣቕርበሉ።","እቲ ዝዛረብ ዘሎ ሰብ እዚ ድዩ፧ እወ ወይስ ኣይፋል፧","ስማዕ። ኣብ ታሕቲ ነቲ ቅኑዕ ስእሊ ጠውቕ። ሰለስተ ስእልታት ምስ ረኸብካ፡ እቲ ትርኢት ክረኣየካ እዩ።","ስማዕ እሞ ነቲ ቅኑዕ ነገር ሓዞ።","ስማዕ እሞ ነቲ ቅኑዕ መልሲ ምረጽ።","ንነፍሲ ወከፍ ሓረግ ምስ ስእሉ ኣዛምድ። 12 ጽምዲ ርኸብ። 30 ግዜ ክትጋገ ትኽእል ኢኻ።","ነቲ ቃል ንምስማዕ ጠውቆ። ድሕሪኡ ናብቲ ባዶ ቦታ ስሓቦ።","ን«Concentration» ንምኽፋት ካልእ ጸወታ ወድእ።","ንምስማዕ ጠውቕ። ነቶም ቃላት ናብ ስእሊ ስሓቦም። «Run» ጠውቕ።","ነቲ ናይ መወዳእታ ቃል ፊደል ብፊደል ጽሓፎ።","ሕራይ፡ እቲ ቅኑዕ ሰብ ኣይኮነን። እሞ መን እዩ፧","እሞ መን እዩ፧","ነቶም ኣስማት ስማዕ። ነቲ ስም ናብቲ ስእሊ ስሓቦ።","ነቲ መልሲ ንምስማዕ ጠውቖ። ናብቲ ናይ ኣሕመድ መዛረቢ ዓንኬል ስሓቦ።"],"zh-CN":["把每个单词和对应的图片配成一对。找出12对。你可以错30次。","仔细看。什么不见了？","哪些图片和这些词相符？","是谁在说话？把没有说话的人划掉。","这是谁说的？把这些话和对应的图片配起来。","看到星星时，点击正确的图片。","选对数字，拿到你的奖牌。","四处走走，找出谁在说话。","听顾客点餐。选出顾客点的东西。端给顾客。","说话的是这个人吗？是还是不是？","听一听。点一下下方对应的图片。找对三张，就能看到完整的场景。","听一听，抓住正确的物品。","听一听，选出正确的答案。","把每个短语和对应的图片配成一对。找出12对。你可以错30次。","点一下单词，听听它的读音。再把它拖到空白处。","完成另一个游戏，就能解锁“Concentration”。","点一下听听看。把词语拖到一张图片上。按“Run”。","拼出最后一个单词。","好，不是这个人。那是谁呢？","那是谁呢？","听听这些名字。把名字拖到图片上。","点一下答案，听听它怎么说。把答案拖到艾哈迈德的对话气泡里。"],"zh-TW":["把每個單字和對應的圖片配成一對。找出12對。你可以錯30次。","仔細看。什麼不見了？","哪些圖片和這些詞相符？","是誰在說話？把沒有說話的人劃掉。","這是誰說的？把這些話和對應的圖片配起來。","看到星星時，點選正確的圖片。","選對數字，拿到你的獎牌。","四處走走，找出誰在說話。","聽客人點餐。選出客人點的東西。端給客人。","說話的是這個人嗎？是還是不是？","聽一聽。點一下下方對應的圖片。找對三張，就能看到完整的場景。","聽一聽，抓住正確的物品。","聽一聽，選出正確的答案。","把每個片語和對應的圖片配成一對。找出12對。你可以錯30次。","點一下單字，聽聽它的發音。再把它拖到空白處。","完成另一個遊戲，就能解鎖「Concentration」。","點一下聽聽看。把詞語拖到一張圖片上。按「Run」。","拼出最後一個單字。","好，不是這個人。那是誰呢？","那是誰呢？","聽聽這些名字。把名字拖到圖片上。","點一下答案，聽聽怎麼說。把答案拖到艾哈邁德的對話泡泡裡。"],"pt":["Ligue cada palavra à sua imagem. Encontre 12 pares. Você pode errar 30 vezes.","Preste atenção. O que desaparece?","Quais imagens combinam com as palavras?","Quem é? Risque as pessoas que não estão falando.","Quem diz isso? Combine as palavras com a imagem certa.","Clique na imagem correta quando vir a estrela.","Escolha os números certos para ganhar sua medalha.","Ande por aí. Descubra quem está falando.","Ouça o cliente. Escolha o que ele pediu. Sirva o pedido.","É esta a pessoa que está falando? Sim ou não?","Escute. Toque na imagem certa abaixo. Encontre três imagens para ver a cena.","Escute e pegue o objeto certo.","Ouça e escolha a resposta certa.","Ligue cada expressão à sua imagem. Encontre 12 pares. Você pode errar 30 vezes.","Toque em uma palavra para ouvi-la. Depois, arraste a palavra até o espaço vazio.","Termine outro jogo para desbloquear «Concentration».","Toque para ouvir. Arraste as palavras até uma imagem. Aperte «Run».","Soletre a última palavra.","Certo, não é a pessoa certa. Então, quem é?","Então, quem é?","Ouça os nomes. Arraste o nome até a imagem.","Toque em uma resposta para ouvi-la. Arraste-a até o balão de fala de Ahmed."],"uk":["Знайди малюнок до кожного слова. Збери 12 пар. Можна помилитися 30 разів.","Дивись уважно. Що зникає?","Які малюнки відповідають словам?","Хто це? Закресли тих, хто не говорить.","Хто це каже? Поєднай слова з відповідним малюнком.","Коли побачиш зірку, натисни на правильний малюнок.","Вибери правильні числа, щоб отримати свою медаль.","Походи навколо. Знайди того, хто говорить.","Послухай клієнта. Вибери те, що він замовив. Подай йому замовлення.","Це та людина, яка говорить? Так чи ні?","Послухай. Торкнися потрібного малюнка внизу. Знайди три малюнки, щоб побачити сцену.","Послухай і схопи потрібний предмет.","Послухай і вибери правильну відповідь.","Знайди малюнок до кожної фрази. Збери 12 пар. Можна помилитися 30 разів.","Торкнися слова, щоб його почути. Потім перетягни його на порожнє місце.","Заверши іншу гру, щоб відкрити «Concentration».","Торкнися, щоб послухати. Перетягни слова на малюнок. Натисни «Run».","Склади останнє слово з літер.","Гаразд, це не та людина. То хто це?","То хто це?","Послухай імена. Перетягни ім’я на малюнок.","Торкнися відповіді, щоб її почути. Перетягни її в хмаринку з реплікою Ахмеда."],"fa":["هر کلمه را با تصویرش جفت کن. ۱۲ جفت پیدا کن. می‌توانی ۳۰ بار اشتباه کنی.","دقت کن. چه چیزی ناپدید می‌شود؟","کدام تصویرها با کلمه‌ها جور است؟","کیست؟ روی تصویر کسانی که گپ نمی‌زنند خط بکش.","چه کسی این را می‌گوید؟ کلمه‌ها را با تصویر درست جور کن.","وقتی ستاره را دیدی، روی تصویر درست کلیک کن.","شماره‌های درست را انتخاب کن تا مدالت را بگیری.","کمی این‌طرف و آن‌طرف راه برو. پیدا کن چه کسی حرف می‌زند.","به حرف مشتری گوش کن. چیزی را که سفارش داده انتخاب کن. آن را به او بده.","آیا این همان کسی است که حرف می‌زند؟ بله یا نه؟","گوش کن. روی تصویر درست در پایین صفحه بزن. سه تصویر پیدا کن تا صحنه را ببینی.","گوش کن و چیز درست را بگیر.","گوش کن و پاسخ درست را انتخاب کن.","هر عبارت را با تصویرش جفت کن. ۱۲ جفت پیدا کن. می‌توانی ۳۰ بار اشتباه کنی.","روی یک کلمه بزن تا آن را بشنوی. بعد آن را به جای خالی بکش.","یک بازی دیگر را تمام کن تا بازی «Concentration» باز شود.","برای شنیدن روی کلمه‌ها بزن. آن‌ها را روی یک تصویر بکش. دکمۀ «Run» را بزن.","کلمۀ آخر را حرف به حرف بنویس.","خب، این همان شخص نیست. پس کیست؟","پس کیست؟","به نام‌ها گوش کن. نام را روی تصویر بکش.","روی یک پاسخ بزن تا آن را بشنوی. آن را به داخل حباب گفت‌وگوی احمد بکش."],"ur":["ہر لفظ کو اس کی تصویر سے ملاؤ۔ ۱۲ جوڑے تلاش کرو۔ ۳۰ غلطیوں کی اجازت ہے۔","غور سے دیکھو۔ کیا غائب ہوتا ہے؟","کون سی تصویریں الفاظ سے میل کھاتی ہیں؟","یہ کون ہے؟ جو لوگ نہیں بول رہے، ان کی تصویروں پر لکیر لگا دو۔","یہ بات کون کہتا ہے؟ الفاظ کو صحیح تصویر سے ملاؤ۔","جب ستارہ نظر آئے تو صحیح تصویر پر کلک کرو۔","اپنا تمغہ حاصل کرنے کے لیے صحیح نمبر چنو۔","ادھر اُدھر چلو۔ پتا لگاؤ کہ کون بول رہا ہے۔","گاہک کی بات سنو۔ جو چیز اس نے مانگی ہے، وہ چنو۔ اسے پیش کرو۔","کیا یہی شخص بول رہا ہے؟ ہاں یا نہیں؟","سنو۔ نیچے صحیح تصویر پر ٹیپ کرو۔ تین تصویریں ڈھونڈو تو منظر نظر آئے گا۔","سنو اور صحیح چیز پکڑو۔","سنو اور صحیح جواب چنو۔","ہر فقرے کو اس کی تصویر سے ملاؤ۔ ۱۲ جوڑے تلاش کرو۔ ۳۰ غلطیوں کی اجازت ہے۔","لفظ سننے کے لیے اس پر ٹیپ کرو۔ پھر اسے کھینچ کر خالی جگہ پر لے جاؤ۔","«Concentration» کھیلنے کے لیے کوئی اور کھیل مکمل کرو۔","سننے کے لیے ٹیپ کرو۔ الفاظ کو کھینچ کر کسی تصویر پر لے جاؤ۔ «Run» دباؤ۔","آخری لفظ کے ہجے کرو۔","اچھا، یہ وہ شخص نہیں ہے۔ تو پھر وہ کون ہے؟","تو پھر وہ کون ہے؟","نام سنو۔ نام کو کھینچ کر تصویر پر لے جاؤ۔","جواب سننے کے لیے اس پر ٹیپ کرو۔ اسے کھینچ کر احمد کی بات والے بلبلے میں لے جاؤ۔"],"hi":["हर शब्द को उसकी तस्वीर से मिलाओ। 12 जोड़ियाँ ढूँढो। तुम 30 बार गलती कर सकते हो।","ध्यान से देखो। क्या गायब होता है?","कौन सी तस्वीरें इन शब्दों से मेल खाती हैं?","यह कौन है? जो लोग नहीं बोल रहे हैं, उनकी तस्वीरों पर लकीर खींच दो।","यह कौन कहता है? शब्दों को सही तस्वीर से मिलाओ।","जब तारा दिखे, तो सही चित्र पर क्लिक करो।","अपना पदक पाने के लिए सही अंक चुनो।","इधर-उधर घूमो। पता लगाओ कि कौन बोल रहा है।","ग्राहक की बात सुनो। उसने जो माँगा है, उसे चुनो। उसे परोसो।","क्या यही व्यक्ति बोल रहा है? हाँ या नहीं?","सुनो। नीचे सही तस्वीर पर टैप करो। तीन सही तस्वीरें ढूँढो। फिर पूरा दृश्य दिखेगा।","सुनो और सही चीज़ पकड़ो।","सुनो और सही जवाब चुनो।","हर वाक्यांश को उसकी तस्वीर से मिलाओ। 12 जोड़ियाँ ढूँढो। तुम 30 बार गलती कर सकते हो।","शब्द को सुनने के लिए उस पर टैप करो। फिर उसे खींचकर खाली जगह पर ले जाओ।","“Concentration” को अनलॉक करने के लिए कोई और खेल पूरा करो।","सुनने के लिए टैप करो। शब्दों को खींचकर किसी तस्वीर पर ले जाओ। “Run” दबाओ।","आखिरी शब्द की वर्तनी पूरी करो।","ठीक है, यह सही व्यक्ति नहीं है। तो फिर कौन है?","तो फिर कौन है?","नाम सुनो। नाम को खींचकर तस्वीर पर ले जाओ।","जवाब सुनने के लिए उस पर टैप करो। उसे खींचकर अहमद के संवाद वाले बुलबुले में डालो।"],"pa":["ਹਰ ਸ਼ਬਦ ਨੂੰ ਉਸ ਦੀ ਤਸਵੀਰ ਨਾਲ ਮਿਲਾਓ। 12 ਜੋੜੇ ਲੱਭੋ। ਤੁਸੀਂ 30 ਵਾਰ ਗ਼ਲਤੀ ਕਰ ਸਕਦੇ ਹੋ।","ਧਿਆਨ ਨਾਲ ਦੇਖੋ। ਕੀ ਗਾਇਬ ਹੁੰਦਾ ਹੈ?","ਕਿਹੜੀਆਂ ਤਸਵੀਰਾਂ ਸ਼ਬਦਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦੀਆਂ ਹਨ?","ਇਹ ਕੌਣ ਹੈ? ਜੋ ਲੋਕ ਨਹੀਂ ਬੋਲ ਰਹੇ, ਉਨ੍ਹਾਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਉੱਤੇ ਲਕੀਰ ਫੇਰ ਦਿਓ।","ਇਹ ਕੌਣ ਕਹਿੰਦਾ ਹੈ? ਸ਼ਬਦਾਂ ਨੂੰ ਸਹੀ ਤਸਵੀਰ ਨਾਲ ਮਿਲਾਓ।","ਜਦੋਂ ਤਾਰਾ ਦਿਸੇ ਤਾਂ ਸਹੀ ਤਸਵੀਰ ’ਤੇ ਕਲਿੱਕ ਕਰੋ।","ਆਪਣਾ ਤਮਗਾ ਲੈਣ ਲਈ ਸਹੀ ਅੰਕ ਚੁਣੋ।","ਆਲੇ-ਦੁਆਲੇ ਤੁਰੋ। ਪਤਾ ਲਾਓ ਕਿ ਕੌਣ ਬੋਲ ਰਿਹਾ ਹੈ।","ਗਾਹਕ ਦੀ ਗੱਲ ਸੁਣੋ। ਉਸ ਨੇ ਜੋ ਮੰਗਿਆ ਹੈ, ਉਹ ਚੁਣੋ। ਉਸ ਨੂੰ ਪਰੋਸੋ।","ਕੀ ਇਹੀ ਵਿਅਕਤੀ ਬੋਲ ਰਿਹਾ ਹੈ? ਹਾਂ ਜਾਂ ਨਹੀਂ?","ਸੁਣੋ। ਹੇਠਾਂ ਸਹੀ ਤਸਵੀਰ ਉੱਤੇ ਟੈਪ ਕਰੋ। ਤਿੰਨ ਸਹੀ ਤਸਵੀਰਾਂ ਲੱਭੋ। ਫਿਰ ਪੂਰਾ ਦ੍ਰਿਸ਼ ਦਿਸੇਗਾ।","ਸੁਣੋ ਅਤੇ ਸਹੀ ਚੀਜ਼ ਫੜੋ।","ਸੁਣੋ ਅਤੇ ਸਹੀ ਜਵਾਬ ਚੁਣੋ।","ਹਰ ਵਾਕੰਸ਼ ਨੂੰ ਉਸ ਦੀ ਤਸਵੀਰ ਨਾਲ ਮਿਲਾਓ। 12 ਜੋੜੇ ਲੱਭੋ। ਤੁਸੀਂ 30 ਵਾਰ ਗ਼ਲਤੀ ਕਰ ਸਕਦੇ ਹੋ।","ਸ਼ਬਦ ਸੁਣਨ ਲਈ ਉਸ ਉੱਤੇ ਟੈਪ ਕਰੋ। ਫਿਰ ਉਸ ਨੂੰ ਖਿੱਚ ਕੇ ਖਾਲੀ ਥਾਂ ਉੱਤੇ ਲੈ ਜਾਓ।","“Concentration” ਨੂੰ ਖੋਲ੍ਹਣ ਲਈ ਕੋਈ ਹੋਰ ਖੇਡ ਪੂਰੀ ਕਰੋ।","ਸੁਣਨ ਲਈ ਟੈਪ ਕਰੋ। ਸ਼ਬਦਾਂ ਨੂੰ ਖਿੱਚ ਕੇ ਕਿਸੇ ਤਸਵੀਰ ਉੱਤੇ ਲੈ ਜਾਓ। “Run” ਦਬਾਓ।","ਆਖ਼ਰੀ ਸ਼ਬਦ ਦੇ ਹਿੱਜੇ ਕਰੋ।","ਠੀਕ ਹੈ, ਇਹ ਸਹੀ ਵਿਅਕਤੀ ਨਹੀਂ ਹੈ। ਤਾਂ ਫਿਰ ਕੌਣ ਹੈ?","ਤਾਂ ਫਿਰ ਕੌਣ ਹੈ?","ਨਾਂ ਸੁਣੋ। ਨਾਂ ਨੂੰ ਖਿੱਚ ਕੇ ਤਸਵੀਰ ਉੱਤੇ ਲੈ ਜਾਓ।","ਜਵਾਬ ਸੁਣਨ ਲਈ ਉਸ ਉੱਤੇ ਟੈਪ ਕਰੋ। ਉਸ ਨੂੰ ਖਿੱਚ ਕੇ ਅਹਿਮਦ ਦੀ ਗੱਲ ਵਾਲੇ ਬੁਲਬੁਲੇ ਵਿੱਚ ਪਾਓ।"],"ko":["각 낱말에 맞는 그림을 찾아 12쌍을 완성하세요. 30번까지 틀려도 돼요.","잘 보세요. 무엇이 사라지나요?","어떤 그림들이 이 말들과 어울리나요?","누구일까요? 말하고 있지 않은 사람들에게 줄을 그으세요.","누가 이렇게 말하나요? 이 말을 알맞은 그림과 연결하세요.","별이 보이면 알맞은 그림을 누르세요.","알맞은 숫자를 골라 메달을 받으세요.","걸어 다니며 누가 말하고 있는지 찾아보세요.","손님의 말을 들으세요. 주문한 메뉴를 고르세요. 손님에게 주세요.","지금 말하는 사람이 이 사람인가요? ‘예’ 또는 ‘아니요’로 답하세요.","잘 들으세요. 아래에서 알맞은 그림을 누르세요. 그림 세 개를 찾으면 전체 장면이 보여요.","잘 듣고 알맞은 물건을 잡으세요.","잘 듣고 알맞은 답을 고르세요.","각 표현에 맞는 그림을 찾아 12쌍을 완성하세요. 30번까지 틀려도 돼요.","낱말을 눌러 소리를 들어 보세요. 그런 다음 빈칸으로 끌어다 놓으세요.","다른 게임을 하나 끝내면 ‘Concentration’이 열려요.","눌러서 들어 보세요. 낱말을 그림으로 끌어다 놓으세요. ‘Run’을 누르세요.","마지막 단어의 철자를 맞춰 보세요.","좋아요, 이 사람은 아니에요. 그럼 누구일까요?","그럼 누구일까요?","이름을 들어 보세요. 이름을 그림 위로 끌어다 놓으세요.","답을 누르면 소리가 나요. 답을 아흐메드의 말풍선 안으로 끌어다 놓으세요."],"ja":["ことばと絵を組み合わせて、12組のペアを見つけよう。まちがいは30回までだよ。","よく見てね。何が消えるかな？","それぞれのことばに合う絵はどれかな？","だれかな？ 話していない人には線を引こう。","だれのセリフかな？ ことばと絵を組み合わせよう。","星が見えたら、正しい絵をクリックしよう。","正しい数字を選んで、メダルを手に入れよう。","歩き回って、だれが話しているか見つけよう。","お客さんの話を聞こう。注文の品を選ぼう。お客さんに出そう。","話しているのはこの人かな？「はい」か「いいえ」で答えよう。","よく聞こう。下の絵から、聞いたことに合う絵をタップしよう。３つ見つけると、場面が見えるよ。","よく聞いて、正しいものをつかもう。","よく聞いて、正しい答えを選ぼう。","フレーズと絵を組み合わせて、12組のペアを見つけよう。まちがいは30回までだよ。","ことばをタップして音を聞こう。それから、空いているところまでドラッグしよう。","ほかのゲームを1つ終えると、「Concentration」で遊べるよ。","タップして聞こう。ことばを絵の上までドラッグしよう。「Run」を押そう。","文字を並べて最後の単語を作ろう。","そうだね、この人じゃないね。じゃあ、だれかな？","じゃあ、だれかな？","名前を聞こう。名前を絵の上にドラッグしよう。","答えをタップして聞いてみよう。その答えをアフメドの吹き出しにドラッグしよう。"],"tr":["Her kelimeyi resmiyle eşleştir. 12 çift bul. 30 hata yapabilirsin.","Dikkatle bak. Ne kayboluyor?","Hangi resimler kelimelerle eşleşiyor?","Kim bu? Konuşmayan kişilerin üzerini çiz.","Bunu kim söylüyor? Kelimeleri doğru resimle eşleştir.","Yıldızı görünce doğru resme tıkla.","Madalyanı almak için doğru sayıları seç.","Etrafta dolaş. Kimin konuştuğunu bul.","Müşteriyi dinle. İstediği ürünü seç. Servis et.","Konuşan kişi bu mu? Evet mi, hayır mı?","Dinle. Aşağıdaki doğru resme dokun. Üç resim bulunca sahneyi göreceksin.","Dinle ve doğru olanı yakala.","Dinle ve doğru cevabı seç.","Her ifadeyi resmiyle eşleştir. 12 çift bul. 30 hata yapabilirsin.","Bir kelimeyi duymak için ona dokun. Sonra kelimeyi boşluğa sürükle.","“Concentration” oyununun kilidini açmak için başka bir oyunu bitir.","Dinlemek için dokun. Kelimeleri bir resmin üzerine sürükle. “Run” düğmesine bas.","Son kelimeyi harf harf yaz.","Tamam, doğru kişi bu değil. Peki, kim?","Peki, kim?","İsimleri dinle. İsmi resmin üzerine sürükle.","Bir cevabı dinlemek için üzerine dokun. Cevabı Ahmed’in konuşma balonuna sürükle."],"vi":["Ghép mỗi từ với hình tương ứng. Tìm 12 cặp. Em được phép sai 30 lần.","Chú ý nhé. Cái gì biến mất?","Những hình nào khớp với các từ này?","Đó là ai? Gạch bỏ những người không nói.","Ai nói câu này? Ghép lời nói với hình phù hợp.","Khi thấy ngôi sao, em hãy nhấn vào hình đúng.","Chọn đúng các số để nhận huy chương của em.","Đi xung quanh. Tìm xem ai đang nói.","Lắng nghe khách hàng. Chọn món khách gọi. Mang món ra cho khách.","Đây có phải là người đang nói không? Có hay không?","Lắng nghe. Chạm vào hình đúng ở bên dưới. Tìm đúng ba hình để xem toàn cảnh.","Lắng nghe và gắp đúng đồ vật.","Lắng nghe và chọn câu trả lời đúng.","Ghép mỗi cụm từ với hình tương ứng. Tìm 12 cặp. Em được phép sai 30 lần.","Chạm vào một từ để nghe cách đọc. Sau đó kéo từ đó vào chỗ trống.","Chơi xong một trò khác để mở khóa trò «Concentration».","Chạm để nghe. Kéo các từ vào một hình. Nhấn «Run».","Đánh vần từ cuối cùng.","Được rồi, không phải người này. Vậy là ai?","Vậy là ai?","Lắng nghe các tên. Kéo tên vào hình.","Chạm vào một câu trả lời để nghe. Kéo câu trả lời đó vào bong bóng lời thoại của Ahmed."],"th":["จับคู่คำแต่ละคำกับรูปให้ครบ 12 คู่ ผิดได้ 30 ครั้ง","ดูให้ดีนะ อะไรหายไป?","รูปไหนบ้างที่ตรงกับคำเหล่านี้?","ใครเอ่ย? ขีดฆ่าคนที่ไม่ได้พูด","ใครพูดประโยคนี้? จับคู่คำพูดกับรูปให้ถูกต้อง","เมื่อเห็นดาว ให้คลิกที่รูปที่ถูกต้อง","เลือกตัวเลขที่ถูกต้องเพื่อรับเหรียญรางวัลของคุณ","เดินไปรอบ ๆ แล้วหาว่าใครกำลังพูดอยู่","ฟังลูกค้า เลือกสิ่งที่ลูกค้าสั่ง แล้วนำไปเสิร์ฟ","คนที่กำลังพูดคือคนนี้ใช่ไหม ใช่หรือไม่ใช่?","ฟัง แล้วแตะรูปด้านล่างที่ตรงกับสิ่งที่ได้ยิน หาให้ถูก 3 รูป แล้วจะเห็นภาพทั้งฉาก","ฟังแล้วคีบของให้ถูกชิ้น","ฟังแล้วเลือกคำตอบที่ถูกต้อง","จับคู่วลีแต่ละวลีกับรูปให้ครบ 12 คู่ ผิดได้ 30 ครั้ง","แตะคำเพื่อฟังเสียง แล้วลากคำนั้นไปใส่ในช่องว่าง","เล่นเกมอื่นให้จบหนึ่งเกมเพื่อปลดล็อก “Concentration”","แตะเพื่อฟัง ลากคำไปวางบนรูป แล้วกด “Run”","สะกดคำสุดท้าย","โอเค ไม่ใช่คนนี้ แล้วเป็นใครล่ะ?","แล้วเป็นใครล่ะ?","ฟังชื่อแต่ละคน แล้วลากชื่อไปที่รูป","แตะคำตอบเพื่อฟัง แล้วลากคำตอบไปที่กรอบคำพูดของอาเหม็ด"],"am":["እያንዳንዱን ቃል ከሥዕሉ ጋር አዛምድ። 12 ጥንዶችን ፈልግ። 30 ጊዜ መሳሳት ትችላለህ።","በጥሞና ተመልከት። ምን ይጠፋል?","ከቃላቱ ጋር የሚዛመዱት የትኞቹ ሥዕሎች ናቸው?","ማን ነው? የማይናገሩትን ሰዎች በመስመር ሰርዝ።","ይህን ማን ይላል? ቃላቱን ከሥዕሉ ጋር አዛምድ።","ኮከቡን ስታይ ትክክለኛውን ሥዕል ጠቅ አድርግ።","ሜዳሊያህን ለማግኘት ትክክለኛዎቹን ቁጥሮች ምረጥ።","ተዘዋወር። ማን እየተናገረ እንደሆነ ፈልግ።","ደንበኛውን አዳምጥ። ያዘዘውን ምረጥ። አቅርብለት።","እየተናገረ ያለው ሰው ይህ ነው? አዎ ወይስ አይ?","አዳምጥ። ከታች ያለውን ትክክለኛ ሥዕል ንካ። ሦስት ሥዕሎች ስታገኝ ሙሉውን ትዕይንት ታያለህ።","አዳምጥና ትክክለኛውን ዕቃ ያዝ።","አዳምጥና ትክክለኛውን መልስ ምረጥ።","እያንዳንዱን ሐረግ ከሥዕሉ ጋር አዛምድ። 12 ጥንዶችን ፈልግ። 30 ጊዜ መሳሳት ትችላለህ።","ቃሉን ለመስማት ንካው። ከዚያ ወደ ባዶው ቦታ ጎትተው።","«Concentration» ለመክፈት ሌላ ጨዋታ ጨርስ።","ለመስማት ንካ። ቃላቱን ወደ ሥዕል ጎትት። «Run» ተጫን።","የመጨረሻውን ቃል ፊደል በፊደል ጻፍ።","እሺ፣ ትክክለኛው ሰው ይህ አይደለም። ታዲያ ማን ነው?","ታዲያ ማን ነው?","ስሞቹን አዳምጥ። ስሙን ወደ ሥዕሉ ጎትት።","መልሱን ለመስማት ንካው። ወደ አሕመድ የንግግር አረፋ ጎትተው።"],"bn":["প্রতিটি শব্দের সঙ্গে তার ছবি মেলাও। ১২টি জোড়া খুঁজে বের করো। ৩০ বার ভুল করতে পারো।","মন দিয়ে দেখো। কী উধাও হয়ে যায়?","কোন কোন ছবি শব্দগুলোর সঙ্গে মেলে?","কে কথা বলছে? যারা কথা বলছে না, তাদের ছবিতে দাগ কেটে দাও।","এ কথা কে বলে? কথাগুলোর সঙ্গে সঠিক ছবিটি মেলাও।","তারা দেখলে সঠিক ছবিতে ক্লিক করো।","তোমার পদক পেতে সঠিক সংখ্যাগুলো বেছে নাও।","চারপাশে হেঁটে দেখো। কে কথা বলছে খুঁজে বের করো।","ক্রেতার কথা শোনো। তিনি যা চেয়েছেন তা বেছে নাও। সেটি পরিবেশন করো।","এই ব্যক্তিই কি কথা বলছেন? হ্যাঁ নাকি না?","শোনো। নিচে সঠিক ছবিতে ট্যাপ করো। তিনটি সঠিক ছবি খুঁজে পেলে পুরো দৃশ্যটি দেখতে পাবে।","শোনো আর সঠিক জিনিসটি ধরো।","শোনো আর সঠিক উত্তরটি বেছে নাও।","প্রতিটি শব্দগুচ্ছের সঙ্গে তার ছবি মেলাও। ১২টি জোড়া খুঁজে বের করো। ৩০ বার ভুল করতে পারো।","শব্দটি শুনতে তাতে ট্যাপ করো। তারপর সেটি টেনে ফাঁকা জায়গায় বসাও।","“Concentration” খুলতে অন্য একটি খেলা শেষ করো।","শুনতে ট্যাপ করো। শব্দগুলো টেনে একটি ছবির ওপর বসাও। “Run” চাপো।","শেষ শব্দটির বানান করো।","ঠিক আছে, এ সেই ব্যক্তি নয়। তাহলে কে?","তাহলে কে?","নামগুলো শোনো। নামটি টেনে ছবির ওপর নিয়ে যাও।","উত্তর শুনতে সেটিতে ট্যাপ করো। উত্তরটি টেনে আহমেদের কথার বুদবুদে নিয়ে যাও।"],"ms":["Padankan setiap perkataan dengan gambarnya. Cari 12 pasangan. Kamu boleh membuat 30 kesilapan.","Perhatikan betul-betul. Apa yang hilang?","Gambar-gambar yang manakah sepadan dengan perkataan ini?","Siapakah itu? Pangkah orang yang tidak bercakap.","Siapa yang berkata begini? Padankan kata-kata itu dengan gambar yang betul.","Klik gambar yang betul apabila kamu nampak bintang.","Pilih nombor yang betul untuk mendapatkan pingat kamu.","Berjalan di sekitar. Cari siapa yang sedang bercakap.","Dengar pesanan pelanggan. Pilih apa yang dipesan. Hidangkannya.","Adakah ini orang yang sedang bercakap? Ya atau tidak?","Dengar. Ketik gambar yang betul di bawah. Cari tiga gambar untuk melihat keseluruhan babak.","Dengar dan tangkap objek yang betul.","Dengar dan pilih jawapan yang betul.","Padankan setiap frasa dengan gambarnya. Cari 12 pasangan. Kamu boleh membuat 30 kesilapan.","Ketik perkataan untuk mendengar sebutannya. Kemudian seret perkataan itu ke tempat kosong.","Habiskan satu permainan lain untuk membuka “Concentration”.","Ketik untuk mendengar. Seret perkataan ke atas gambar. Tekan “Run”.","Eja perkataan terakhir.","Baiklah, bukan orang ini. Jadi, siapakah orangnya?","Jadi, siapakah orangnya?","Dengar nama-nama itu. Seret nama ke atas gambar.","Ketik satu jawapan untuk mendengarnya. Seret jawapan itu ke dalam gelembung kata-kata Ahmed."]};
// Direction help only. A tap never sends a learner's voice or game state.
const arcadeDirections=(()=>{
 const trigger=$('globe'),output=$('langOut'),chooser=$('language');
 const sign='<svg aria-hidden="true" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.2" ry="9.6"/><path d="M3.2 8.2h17.6M3.2 15.8h17.6"/></svg>';
 // The new visual escape uses the identical existing Adventure direction; reuse its exact fixed translations.
 for(const translations of Object.values(written))translations[6]=translations[12]||'';
 const english=menu.map(game=>game[2]).concat([
  'Match each phrase to its picture. Find 12 pairs. You have 30 tries. Only a mismatch costs a try.',
  'Tap a word to hear it. Then drag it to the empty spot.',
  'Finish another game to unlock Concentration.',
  'Tap to listen. Drag the words to a picture. Press Run.', 'Spell the last word.'
 ]);
 english.push("OK, it’s not the right person. So who is it?",'So who is it?','Listen to the names. Drag the name to the picture.','Tap an answer to hear it. Drag it to Ahmed’s speech bubble.');
 const key='lmn.arcade-language.v1';
  // Only predefined instructions can be translated, never student recordings or free text.
 const extra={"Choose a game":{"ar":"اختر لعبة.","so":"Dooro ciyaar.","ti":"ጸወታ ምረጽ።","fr":"Choisis un jeu.","es":"Elige un juego."},"Find 12 pairs.":{"ar":"اعثر على 12 زوجًا.","so":"Hel 12 lammaane.","ti":"12 ጽምዲ ድለ።","fr":"Trouve 12 paires.","es":"Encuentra 12 parejas."},"Only a mismatch costs a try.":{"ar":"تخسر محاولة فقط إذا لم تتطابق البطاقتان.","so":"Hal isku day ayaa kaa lumaya keliya marka labada kaar aysan is lahayn.","ti":"እተን ክልተ ካርድታት እንተ ዘይተዛመዳ ጥራይ ሓደ ፈተነ ትስእን።","fr":"Tu perds un essai seulement si les deux cartes ne vont pas ensemble.","es":"Solo pierdes un intento si las dos cartas no forman pareja."},"Tap Peek for 8 seconds to study.":{"ar":"اضغط على «Peek» لترى البطاقات لمدة 8 ثوانٍ.","so":"Taabo “Peek” si aad kaararka u eegto 8 ilbiriqsi.","ti":"ነተን ካርድታት ን8 ካልኢት ንምርኣይ «Peek» ጠውቕ።","fr":"Touche « Peek » pour voir les cartes pendant 8 secondes.","es":"Toca «Peek» para ver las cartas durante 8 segundos."},"Remember the pairs!":{"ar":"تذكّر الأزواج!","so":"Xusuuso lammaanayaasha!","ti":"ነተን ጽምዲ ካርድታት ዘክረን!","fr":"Retiens les paires !","es":"¡Recuerda las parejas!"},"Tap a word. Listen. Drag it to the question mark.":{"ar":"اضغط على كلمة. استمع. اسحبها إلى علامة الاستفهام.","so":"Taabo eray. Dhegeyso. U jiid calaamadda su’aasha.","ti":"ሓደ ቃል ጠውቕ። ስማዕ። ናብ ምልክት ሕቶ ስሓቦ።","fr":"Touche un mot. Écoute. Fais-le glisser sur le point d’interrogation.","es":"Toca una palabra. Escucha. Arrástrala al signo de interrogación."},"Tap a word to hear it.":{"ar":"اضغط على كلمة لتسمعها.","so":"Taabo eray si aad u maqasho.","ti":"ሓደ ቃል ንምስማዕ ጠውቖ።","fr":"Touche un mot pour l’écouter.","es":"Toca una palabra para escucharla."},"Listen to a word first.":{"ar":"استمع إلى كلمة أولًا.","so":"Marka hore dhegeyso eray.","ti":"መጀመርታ ሓደ ቃል ስማዕ።","fr":"Écoute d’abord un mot.","es":"Primero escucha una palabra."},"Tap the word to hear it again.":{"ar":"اضغط على الكلمة لتسمعها مرة أخرى.","so":"Taabo erayga si aad mar kale u maqasho.","ti":"ነቲ ቃል ደጊምካ ንምስማዕ ጠውቖ።","fr":"Touche le mot pour le réécouter.","es":"Toca la palabra para volver a escucharla."},"Drag “Paper” or tap the question mark.":{"ar":"اسحب «Paper» أو اضغط على علامة الاستفهام.","so":"Jiid “Paper” ama taabo calaamadda su’aasha.","ti":"«Paper» ስሓብ ወይ ምልክት ሕቶ ጠውቕ።","fr":"Fais glisser « Paper » ou touche le point d’interrogation.","es":"Arrastra «Paper» o toca el signo de interrogación."},"Drag “Water bottle” or tap the question mark.":{"ar":"اسحب «Water bottle» أو اضغط على علامة الاستفهام.","so":"Jiid “Water bottle” ama taabo calaamadda su’aasha.","ti":"«Water bottle» ስሓብ ወይ ምልክት ሕቶ ጠውቕ።","fr":"Fais glisser « Water bottle » ou touche le point d’interrogation.","es":"Arrastra «Water bottle» o toca el signo de interrogación."},"Drag “Medal” or tap the question mark.":{"ar":"اسحب «Medal» أو اضغط على علامة الاستفهام.","so":"Jiid “Medal” ama taabo calaamadda su’aasha.","ti":"«Medal» ስሓብ ወይ ምልክት ሕቶ ጠውቕ።","fr":"Fais glisser « Medal » ou touche le point d’interrogation.","es":"Arrastra «Medal» o toca el signo de interrogación."},"Drag “My backpack” or tap the question mark.":{"ar":"اسحب «My backpack» أو اضغط على علامة الاستفهام.","so":"Jiid “My backpack” ama taabo calaamadda su’aasha.","ti":"«My backpack» ስሓብ ወይ ምልክት ሕቶ ጠውቕ።","fr":"Fais glisser « My backpack » ou touche le point d’interrogation.","es":"Arrastra «My backpack» o toca el signo de interrogación."},"Drag “Lunch” or tap the question mark.":{"ar":"اسحب «Lunch» أو اضغط على علامة الاستفهام.","so":"Jiid “Lunch” ama taabo calaamadda su’aasha.","ti":"«Lunch» ስሓብ ወይ ምልክት ሕቶ ጠውቕ።","fr":"Fais glisser « Lunch » ou touche le point d’interrogation.","es":"Arrastra «Lunch» o toca el signo de interrogación."},"Drag “Shoes” or tap the question mark.":{"ar":"اسحب «Shoes» أو اضغط على علامة الاستفهام.","so":"Jiid “Shoes” ama taabo calaamadda su’aasha.","ti":"«Shoes» ስሓብ ወይ ምልክት ሕቶ ጠውቕ።","fr":"Fais glisser « Shoes » ou touche le point d’interrogation.","es":"Arrastra «Shoes» o toca el signo de interrogación."},"Drop the word on the question mark.":{"ar":"أفلت الكلمة على علامة الاستفهام.","so":"Erayga ku sii daa calaamadda su’aasha.","ti":"ነቲ ቃል ኣብ ልዕሊ ምልክት ሕቶ ልቐቖ።","fr":"Dépose le mot sur le point d’interrogation.","es":"Suelta la palabra sobre el signo de interrogación."},"Drag the word to the question mark.":{"ar":"اسحب الكلمة إلى علامة الاستفهام.","so":"Erayga u jiid calaamadda su’aasha.","ti":"ነቲ ቃል ናብ ምልክት ሕቶ ስሓቦ።","fr":"Fais glisser le mot sur le point d’interrogation.","es":"Arrastra la palabra al signo de interrogación."},"Try again. Listen to another word.":{"ar":"حاول مرة أخرى. استمع إلى كلمة أخرى.","so":"Isku day mar kale. Dhegeyso eray kale.","ti":"ደጊምካ ፈትን። ካልእ ቃል ስማዕ።","fr":"Réessaie. Écoute un autre mot.","es":"Inténtalo otra vez. Escucha otra palabra."},"Tap a command. Listen. Drag it to a picture.":{"ar":"اضغط على أمر. استمع. اسحبه إلى صورة.","so":"Taabo amar. Dhegeyso. U jiid sawir.","ti":"ሓደ ትእዛዝ ጠውቕ። ስማዕ። ናብ ስእሊ ስሓቦ።","fr":"Touche une consigne. Écoute. Fais-la glisser sur une image.","es":"Toca una instrucción. Escucha. Arrástrala a una imagen."},"Watch Ahmed.":{"ar":"راقب أحمد.","so":"Fiiri Axmed.","ti":"ንኣሕመድ ተዓዘቦ።","fr":"Regarde Ahmed.","es":"Mira a Ahmed."},"Press Run.":{"ar":"اضغط على «Run».","so":"Riix “Run”.","ti":"«Run» ጠውቕ።","fr":"Appuie sur « Run ».","es":"Pulsa «Run»."},"Drag the command or tap an empty picture.":{"ar":"اسحب الأمر أو اضغط على صورة بلا أمر.","so":"Jiid amarka ama taabo sawir aan amar lahayn.","ti":"ነቲ ትእዛዝ ስሓቦ ወይ ትእዛዝ ዘይብሉ ስእሊ ጠውቕ።","fr":"Fais glisser la consigne ou touche une image sans consigne.","es":"Arrastra la instrucción o toca una imagen sin instrucción."},"Tap the command to hear it again.":{"ar":"اضغط على الأمر لتسمعه مرة أخرى.","so":"Taabo amarka si aad mar kale u maqasho.","ti":"ነቲ ትእዛዝ ደጊምካ ንምስማዕ ጠውቖ።","fr":"Touche la consigne pour la réécouter.","es":"Toca la instrucción para volver a escucharla."},"Drag to an empty picture.":{"ar":"اسحب الأمر إلى صورة بلا أمر.","so":"U jiid sawir aan amar lahayn.","ti":"ናብ ትእዛዝ ዘይብሉ ስእሊ ስሓቦ።","fr":"Fais-la glisser sur une image sans consigne.","es":"Arrástrala a una imagen sin instrucción."},"Check step 1.":{"ar":"راجع الخطوة 1.","so":"Hubi tallaabada 1.","ti":"ደረጃ 1 መርምር።","fr":"Vérifie l’étape 1.","es":"Revisa el paso 1."},"Check step 2.":{"ar":"راجع الخطوة 2.","so":"Hubi tallaabada 2.","ti":"ደረጃ 2 መርምር።","fr":"Vérifie l’étape 2.","es":"Revisa el paso 2."},"Check step 3.":{"ar":"راجع الخطوة 3.","so":"Hubi tallaabada 3.","ti":"ደረጃ 3 መርምር።","fr":"Vérifie l’étape 3.","es":"Revisa el paso 3."},"Check step 4.":{"ar":"راجع الخطوة 4.","so":"Hubi tallaabada 4.","ti":"ደረጃ 4 መርምር።","fr":"Vérifie l’étape 4.","es":"Revisa el paso 4."},"Cross out three people.":{"ar":"اشطب صور ثلاثة أشخاص.","so":"Xariiq saar saddex qof.","ti":"ንሰለስተ ሰባት ሰርዞም።","fr":"Barre trois personnes.","es":"Tacha a tres personas."},"Cross out 1 more.":{"ar":"اشطب صورة شخص آخر.","so":"Hal qof oo kale xariiq saar.","ti":"ንሓደ ተወሳኺ ሰብ ሰርዞ።","fr":"Barre encore une personne.","es":"Tacha a una persona más."},"Cross out 2 more.":{"ar":"اشطب صورتَي شخصين آخرين.","so":"Laba qof oo kale xariiq saar.","ti":"ንኽልተ ተወሰኽቲ ሰባት ሰርዞም።","fr":"Barre encore deux personnes.","es":"Tacha a dos personas más."},"Cross out 3 more.":{"ar":"اشطب صور ثلاثة أشخاص آخرين.","so":"Saddex qof oo kale xariiq saar.","ti":"ንሰለስተ ተወሰኽቲ ሰባት ሰርዞም።","fr":"Barre encore trois personnes.","es":"Tacha a tres personas más."},"Is it Ms Lopez?":{"ar":"هل المتحدث هو Ms Lopez؟","so":"Ma Ms Lopez baa?","ti":"Ms Lopez ድያ፧","fr":"Est-ce Ms Lopez ?","es":"¿Es Ms Lopez?"},"Is it Ahmed?":{"ar":"هل المتحدث هو Ahmed؟","so":"Ma Ahmed baa?","ti":"Ahmed ድዩ፧","fr":"Est-ce Ahmed ?","es":"¿Es Ahmed?"},"Is it Ms Lee?":{"ar":"هل المتحدث هو Ms Lee؟","so":"Ma Ms Lee baa?","ti":"Ms Lee ድያ፧","fr":"Est-ce Ms Lee ?","es":"¿Es Ms Lee?"},"Is it Noura?":{"ar":"هل المتحدث هو Noura؟","so":"Ma Noura baa?","ti":"Noura ድያ፧","fr":"Est-ce Noura ?","es":"¿Es Noura?"},"Is it Ms Jackson?":{"ar":"هل المتحدث هو Ms Jackson؟","so":"Ma Ms Jackson baa?","ti":"Ms Jackson ድያ፧","fr":"Est-ce Ms Jackson ?","es":"¿Es Ms Jackson?"},"Leave one person.":{"ar":"اترك شخصًا واحدًا دون شطب.","so":"Hal qof ka tag.","ti":"ሓደ ሰብ ኣትርፍ።","fr":"Laisse une personne sans la barrer.","es":"Deja a una persona sin tachar."},"One more clue!":{"ar":"دليل آخر!","so":"Tilmaan kale!","ti":"ሓደ ተወሳኺ ፍንጪ!","fr":"Un indice de plus !","es":"¡Una pista más!"},"Listen to the next clue.":{"ar":"استمع إلى الدليل التالي.","so":"Dhegeyso tilmaanta xigta.","ti":"ነቲ ዝቕጽል ፍንጪ ስማዕ።","fr":"Écoute l’indice suivant.","es":"Escucha la siguiente pista."},"Tap a line to listen. Then drag it to a bubble.":{"ar":"اضغط على جملة لتسمعها. ثم اسحبها إلى فقاعة كلام.","so":"Taabo jumlad si aad u maqasho. Kadib u jiid goobta hadalka.","ti":"ሓደ ሓረግ ንምስማዕ ጠውቖ። ድሕሪኡ ናብ መዛረቢ ዓንኬል ስሓቦ።","fr":"Touche une phrase pour l’écouter. Puis fais-la glisser dans une bulle.","es":"Toca una frase para escucharla. Luego arrástrala a un globo de diálogo."},"Tap the line to hear it again.":{"ar":"اضغط على الجملة لتسمعها مرة أخرى.","so":"Taabo jumladda si aad mar kale u maqasho.","ti":"ነቲ ሓረግ ደጊምካ ንምስማዕ ጠውቖ።","fr":"Touche la phrase pour la réécouter.","es":"Toca la frase para volver a escucharla."},"Drag the line or tap a bubble.":{"ar":"اسحب الجملة أو اضغط على فقاعة كلام.","so":"Jiid jumladda ama taabo goobta hadalka.","ti":"ነቲ ሓረግ ስሓቦ ወይ መዛረቢ ዓንኬል ጠውቕ።","fr":"Fais glisser la phrase ou touche une bulle.","es":"Arrastra la frase o toca un globo de diálogo."},"Listen to a line first.":{"ar":"استمع إلى جملة أولًا.","so":"Marka hore dhegeyso jumlad.","ti":"መጀመርታ ሓደ ሓረግ ስማዕ።","fr":"Écoute d’abord une phrase.","es":"Primero escucha una frase."},"Try another bubble.":{"ar":"جرّب فقاعة كلام أخرى.","so":"Isku day goob kale oo hadal.","ti":"ካልእ መዛረቢ ዓንኬል ፈትን።","fr":"Essaie une autre bulle.","es":"Prueba con otro globo de diálogo."},"Tap another line to listen.":{"ar":"اضغط على جملة أخرى لتسمعها.","so":"Taabo jumlad kale si aad u maqasho.","ti":"ካልእ ሓረግ ንምስማዕ ጠውቖ።","fr":"Touche une autre phrase pour l’écouter.","es":"Toca otra frase para escucharla."},"Drag to a speech bubble.":{"ar":"اسحب الجملة إلى فقاعة كلام.","so":"U jiid goobta hadalka.","ti":"ናብ መዛረቢ ዓንኬል ስሓቦ።","fr":"Fais-la glisser dans une bulle.","es":"Arrástrala a un globo de diálogo."},"Let go!":{"ar":"أفلتها!","so":"Sii daa!","ti":"ልቐቖ!","fr":"Lâche !","es":"¡Suéltala!"},"Listen…":{"ar":"استمع…","so":"Dhegeyso…","ti":"ስማዕ…","fr":"Écoute…","es":"Escucha…"},"Listen":{"ar":"استمع","so":"Dhegeyso","ti":"ስማዕ","fr":"Écoute","es":"Escucha"},"Click a picture.":{"ar":"اضغط على صورة.","so":"Guji sawir.","ti":"ሓደ ስእሊ ጠውቕ።","fr":"Clique sur une image.","es":"Haz clic en una imagen."},"Now!":{"ar":"الآن!","so":"Hadda!","ti":"ሕጂ!","fr":"Maintenant !","es":"¡Ahora!"},"Listen again.":{"ar":"استمع مرة أخرى.","so":"Mar kale dhegeyso.","ti":"እንደገና ስማዕ።","fr":"Écoute encore.","es":"Escucha de nuevo."},"Tap the object.":{"ar":"اضغط على الشيء.","so":"Taabo shayga.","ti":"ነቲ ነገር ጠውቕ።","fr":"Touche l’objet.","es":"Toca el objeto."},"Tap the person.":{"ar":"اضغط على الشخص.","so":"Taabo qofka.","ti":"ነቲ ሰብ ጠውቕ።","fr":"Touche la personne.","es":"Toca a la persona."},"Try another spot.":{"ar":"جرّب مكانًا آخر.","so":"Meel kale isku day.","ti":"ኣብ ካልእ ቦታ ፈትን።","fr":"Essaie à un autre endroit.","es":"Prueba en otro lugar."},"Try another letter.":{"ar":"جرّب حرفًا آخر.","so":"Xaraf kale isku day.","ti":"ካልእ ፊደል ፈትን።","fr":"Essaie une autre lettre.","es":"Prueba con otra letra."},"Open a door.":{"ar":"افتح بابًا.","so":"Fur albaab.","ti":"ማዕጾ ክፈት።","fr":"Ouvre une porte.","es":"Abre una puerta."},"Tap the speaker.":{"ar":"اضغط على الشخص الذي يتكلم.","so":"Taabo qofka hadlaya.","ti":"ነቲ ዝዛረብ ዘሎ ሰብ ጠውቕ።","fr":"Touche la personne qui parle.","es":"Toca a la persona que habla."},"Go to the classroom.":{"ar":"اذهب إلى الصف.","so":"Tag fasalka.","ti":"ናብ ክፍሊ ትምህርቲ ኪድ።","fr":"Va dans la salle de classe.","es":"Ve al salón de clases."},"Go to the front desk.":{"ar":"اذهب إلى مكتب الاستقبال.","so":"Tag miiska soo dhaweynta.","ti":"ናብ ጠረጴዛ መቐበሊ ኣጋይሽ ኪድ።","fr":"Va à l’accueil.","es":"Ve a la recepción."},"Go to the principal’s office.":{"ar":"اذهب إلى مكتب المديرة.","so":"Tag xafiiska maamulaha dugsiga.","ti":"ናብ ቤት ጽሕፈት ዳይረክተር ኪድ።","fr":"Va au bureau de la directrice.","es":"Ve a la oficina de la directora."},"Go to the library.":{"ar":"اذهب إلى المكتبة.","so":"Tag maktabadda.","ti":"ናብ ቤተ መጻሕፍቲ ኪድ።","fr":"Va à la bibliothèque.","es":"Ve a la biblioteca."},"Try another room.":{"ar":"جرّب غرفة أخرى.","so":"Qol kale isku day.","ti":"ኣብ ካልእ ክፍሊ ፈትን።","fr":"Essaie une autre pièce.","es":"Prueba en otra sala."},"Try someone else.":{"ar":"جرّب شخصًا آخر.","so":"Qof kale isku day.","ti":"ካልእ ሰብ ምረጽ።","fr":"Essaie avec une autre personne.","es":"Prueba con otra persona."},"Choose an item.":{"ar":"اختر شيئًا من القائمة.","so":"Ka dooro hal shay liiska.","ti":"ካብቲ ዝርዝር ሓደ ነገር ምረጽ።","fr":"Choisis un article du menu.","es":"Elige algo del menú."},"Check the order.":{"ar":"راجع طلب الزبون.","so":"Hubi waxa macmiilku dalbaday.","ti":"ነቲ ዓሚል ዝኣዘዞ ኣረጋግጽ።","fr":"Vérifie la commande.","es":"Revisa el pedido."},"No, try again.":{"ar":"لا، حاول مرة أخرى.","so":"Maya, mar kale isku day.","ti":"ኣይፋል፡ እንደገና ፈትን።","fr":"Non, essaie encore.","es":"No, inténtalo de nuevo."},"Drop here":{"ar":"أفلِت هنا","so":"Halkan ku sii daa","ti":"ኣብዚ ግደፎ","fr":"Dépose ici","es":"Suelta aquí"},"Listen to a name first.":{"ar":"استمع إلى اسم أولًا.","so":"Marka hore dhegeyso magac.","ti":"መጀመርታ ሓደ ስም ስማዕ።","fr":"Écoute d’abord un nom.","es":"Primero escucha un nombre."},"Listen again. Drag the name to the picture.":{"ar":"استمع مرة أخرى. اسحب الاسم إلى الصورة.","so":"Mar kale dhegeyso. Magaca u jiid sawirka.","ti":"እንደገና ስማዕ። ነቲ ስም ናብቲ ስእሊ ስሓቦ።","fr":"Écoute encore. Fais glisser le nom sur l’image.","es":"Escucha de nuevo. Arrastra el nombre hasta la imagen."},"Tap the name to hear it again.":{"ar":"اضغط على الاسم لتسمعه مرة أخرى.","so":"Taabo magaca si aad mar kale u maqasho.","ti":"ነቲ ስም እንደገና ንምስማዕ ጠውቖ።","fr":"Touche le nom pour le réécouter.","es":"Toca el nombre para escucharlo de nuevo."},"Drag the name or tap the picture.":{"ar":"اسحب الاسم أو اضغط على الصورة.","so":"Jiid magaca ama taabo sawirka.","ti":"ነቲ ስም ስሓቦ ወይ ነቲ ስእሊ ጠውቕ።","fr":"Fais glisser le nom ou touche l’image.","es":"Arrastra el nombre o toca la imagen."},"Listen.":{"ar":"استمع.","so":"Dhegeyso.","ti":"ስማዕ።","fr":"Écoute.","es":"Escucha."},"Watch the water bottle.":{"ar":"راقب زجاجة الماء.","so":"Fiiri dhalada biyaha.","ti":"ነቲ ጥርሙዝ ማይ ተዓዘብ።","fr":"Regarde la bouteille d’eau.","es":"Fíjate en la botella de agua."},"Your turn!":{"ar":"حان دورك!","so":"Waa markaaga!","ti":"ሕጂ ተራኻ እዩ!","fr":"À toi de jouer !","es":"¡Te toca!"},"Find 3 pictures":{"ar":"اعثر على ٣ صور","so":"Hel 3 sawir","ti":"3 ስእልታት ርኸብ","fr":"Trouve 3 images","es":"Encuentra 3 imágenes"},"Tap the matching picture.":{"ar":"اضغط على الصورة المناسبة.","so":"Taabo sawirka saxda ah.","ti":"ነቲ ቅኑዕ ስእሊ ጠውቕ።","fr":"Touche la bonne image.","es":"Toca la imagen correcta."},"Try the arrows.":{"ar":"جرّب استخدام الأسهم.","so":"Isku day inaad adeegsato fallaadhaha.","ti":"ነቶም ፍላጻታት ጠውቕ።","fr":"Essaie les flèches.","es":"Prueba con las flechas."},"Listen to your take.":{"ar":"استمع إلى تسجيلك.","so":"Dhegeyso codka aad duubtay.","ti":"ነቲ ዝቐዳሕካዮ ድምጽኻ ስማዕ።","fr":"Écoute ton enregistrement.","es":"Escucha tu grabación."},"Read the line aloud.":{"ar":"اقرأ النص بصوت عالٍ.","so":"Qoraalka kor u akhri.","ti":"ነቲ ጽሑፍ ዓው ኢልካ ኣንብቦ።","fr":"Lis le texte à voix haute.","es":"Lee el texto en voz alta."},"Listen first. Then record.":{"ar":"استمع أولًا. ثم سجّل صوتك.","so":"Marka hore dhegeyso. Kadib codkaaga duub.","ti":"መጀመርታ ስማዕ። ድሕሪኡ ድምጽኻ ቅዳሕ።","fr":"Écoute d’abord. Puis enregistre ta voix.","es":"Primero escucha. Luego graba tu voz."},"Listen to the model.":{"ar":"استمع إلى المثال.","so":"Dhegeyso tusaalaha.","ti":"ነቲ ኣብነት ስማዕ።","fr":"Écoute l’exemple.","es":"Escucha el ejemplo."},"Now listen to your voice.":{"ar":"استمع الآن إلى صوتك.","so":"Hadda dhegeyso codkaaga.","ti":"ሕጂ ድምጽኻ ስማዕ።","fr":"Maintenant, écoute ta voix.","es":"Ahora escucha tu voz."},"Could not play the clip. Try again.":{"ar":"تعذّر تشغيل المقطع. حاول مرة أخرى.","so":"Codku ma ciyaarin. Mar kale isku day.","ti":"እቲ ድምጺ ክስማዕ ኣይከኣለን። እንደገና ፈትን።","fr":"Impossible de lire l’extrait. Réessaie.","es":"No se pudo reproducir el audio. Inténtalo de nuevo."},"Open the file in Chrome and allow microphone access. You can still listen.":{"ar":"افتح الملف في Chrome واسمح باستخدام الميكروفون. لا يزال بإمكانك الاستماع.","so":"Faylka ku fur Chrome oo oggolow isticmaalka makarafoonka. Weli waad dhegeysan kartaa.","ti":"ነቲ ፋይል ብChrome ክፈቶ እሞ ማይክሮፎን ክጥቀም ፍቐደሉ። ሕጂ እውን ክትሰምዕ ትኽእል ኢኻ።","fr":"Ouvre le fichier dans Chrome et autorise l’accès au micro. Tu peux toujours écouter.","es":"Abre el archivo en Chrome y permite el acceso al micrófono. Aún puedes escuchar."},"Allow the microphone to record.":{"ar":"اسمح باستخدام الميكروفون للتسجيل.","so":"Oggolow in makarafoonku codka duubo.","ti":"ድምጺ ንምቕዳሕ ኣጠቓቕማ ማይክሮፎን ፍቐድ።","fr":"Autorise l’accès au micro pour enregistrer.","es":"Permite el uso del micrófono para grabar."},"Recording stopped. Please try again.":{"ar":"توقّف التسجيل. حاول مرة أخرى.","so":"Duubistu way joogsatay. Fadlan mar kale isku day.","ti":"ምቕዳሕ ደው ኢሉ። በጃኻ እንደገና ፈትን።","fr":"L’enregistrement s’est arrêté. Réessaie.","es":"La grabación se detuvo. Inténtalo de nuevo."},"Too quiet. Move closer and try again.":{"ar":"الصوت خافت جدًا. اقترب من الميكروفون وحاول مرة أخرى.","so":"Codku aad buu u hooseeyaa. U soo dhowow makarafoonka oo mar kale isku day.","ti":"ድምጽኻ ኣዝዩ ትሑት እዩ። ናብ ማይክሮፎን ቅረብ እሞ እንደገና ፈትን።","fr":"Le son est trop faible. Approche-toi du micro et réessaie.","es":"Se oye muy bajo. Acércate al micrófono e inténtalo de nuevo."},"Your take is ready. Play it back!":{"ar":"تسجيلك جاهز. استمع إليه!","so":"Codkii aad duubtay waa diyaar. Dhegeyso!","ti":"እቲ ዝቐዳሕካዮ ድምጺ ድሉው እዩ። ስምዓዮ!","fr":"Ton enregistrement est prêt. Écoute-le !","es":"Tu grabación está lista. ¡Escúchala!"},"No clear sound. Try recording again.":{"ar":"الصوت غير واضح. حاول التسجيل مرة أخرى.","so":"Codku ma cadda. Isku day inaad mar kale duubto.","ti":"እቲ ድምጺ ንጹር ኣይኮነን። እንደገና ክትቀድሕ ፈትን።","fr":"Le son n’est pas clair. Enregistre-toi de nouveau.","es":"El sonido no es claro. Intenta grabar de nuevo."},"Speak now. Pause to finish.":{"ar":"تكلّم الآن. توقّف عن الكلام قليلًا لإنهاء التسجيل.","so":"Hadda hadal. Cabbaar aamus si duubistu u dhammaato.","ti":"ሕጂ ተዛረብ። ንምውዳእ ቁሩብ ስቕ በል።","fr":"Parle maintenant. Fais une pause pour terminer.","es":"Habla ahora. Haz una pausa para terminar."},"Microphone blocked. Allow access to record, or keep listening.":{"ar":"الميكروفون محظور. اسمح باستخدامه للتسجيل أو واصل الاستماع.","so":"Makarafoonku wuu xanniban yahay. Oggolow isticmaalka makarafoonka si aad u duubto ama sii wad dhegeysiga.","ti":"ማይክሮፎን ተዓጽዩ ኣሎ። ንምቕዳሕ ክትጥቀመሉ ፍቐድ ወይ ምስማዕ ቀጽል።","fr":"Le micro est bloqué. Autorise l’accès pour enregistrer ou continue d’écouter.","es":"El micrófono está bloqueado. Permite el acceso para grabar o sigue escuchando."},"No microphone available. You can still listen.":{"ar":"لا يوجد ميكروفون متاح. لا يزال بإمكانك الاستماع.","so":"Makarafoon lama helin. Weli waad dhegeysan kartaa.","ti":"ማይክሮፎን የለን። ሕጂ እውን ክትሰምዕ ትኽእል ኢኻ።","fr":"Aucun micro disponible. Tu peux toujours écouter.","es":"No hay micrófono disponible. Aún puedes escuchar."},"Your voice stays in this tab. Reload to clear all takes.":{"ar":"يبقى صوتك في علامة التبويب هذه. أعد تحميل الصفحة لمسح كل التسجيلات.","so":"Codkaagu wuxuu ku jiraa tabkan oo keliya. Dib u soo rar bogga si aad u tirtirto dhammaan codadka aad duubtay.","ti":"ድምጽኻ ኣብዚ ታብ ጥራይ ይተርፍ። ኩሎም ዝቐዳሕካዮም ድምጽታት ንምድምሳስ ነቲ ገጽ እንደገና ጽዓኖ።","fr":"Ta voix reste dans cet onglet. Recharge la page pour effacer tous tes enregistrements.","es":"Tu voz se queda en esta pestaña. Vuelve a cargar la página para borrar todas tus grabaciones."},"Use recording saves this teacher line in your browser.":{"ar":"يحفظ زر «Use recording» تسجيل المعلّم هذا في متصفّحك.","so":"Badhanka «Use recording» wuxuu codkan macallinka ku kaydiyaa biraawsarkaaga.","ti":"«Use recording» ነዚ ናይ መምህር ቅዳሕ ኣብ መርበብ መድለዪኻ ይዕቅቦ።","fr":"« Use recording » enregistre cette réplique de l’enseignant dans ton navigateur.","es":"«Use recording» guarda esta grabación del docente en tu navegador."},"Pay attention.":{"ar":"انتبه.","so":"Fiiro gaar ah u yeelo.","ti":"ኣስተብህል።","fr":"Fais attention.","es":"Presta atención."},"What goes away?":{"ar":"ما الذي يختفي؟","so":"Maxaa meesha ka baxaya?","ti":"እንታይ ይጠፍእ፧","fr":"Qu’est-ce qui disparaît ?","es":"¿Qué desaparece?"},"Who is it?":{"ar":"من هو؟","so":"Waa kuma?","ti":"መን እዩ፧","fr":"Qui est-ce ?","es":"¿Quién es?"}};
 for(const [phrase,translations] of Object.entries(extra)){
  const i=english.length;english.push(phrase);
  for(const [code,translated] of Object.entries(translations))if(written[code])written[code][i]=translated
 }
 const pickerIndex=english.length;english.push('Play and learn! Choose a game.');
 const clueVoices=Object.fromEntries(['5/s26','8/c17','8/s49'].map(key=>[line(key),key]));
 for(const phrase of Object.keys(clueVoices))if(!english.includes(phrase))english.push(phrase);
 const targets=['.pm-how>b','.pm-how>span','.pm-how>small','.pm-preview>strong','.pm-fail p:last-of-type','#cv-name','.cv-console>strong','.cv-question strong','#cv-hint','.qr-tools>span','.cd-case span','.cd-words','.cd-footer>div','.mm-hint','.mv-prompt','.qe-panel p','.qe-panel h2','.walk-copy b','.cf-tray','.cf-response.cf-no','.im-names p','.im-slot','.ck-title>span','.ck-ribbon>span','.story-hint','#msg.no','#recorder #vStatus','#recorder .vc-wrap>small','#recorder #vTitle'].join(',');
 const generic={'Finish another game to unlock Concentration.':15,'Tap an answer to hear it.':21};
 function attach(){
  for(const label of document.querySelectorAll(targets)){
   if(label.closest('button')||label.querySelector('#mm-finish'))continue;
   const t=label.textContent.replace(/^[↺✓]\s*/,'').trim();
   const i=generic[t]??english.indexOf(t);
   const nearby=label.querySelector(':scope > .minor-globe');
   if(i<0){nearby?.remove();continue}
   if(nearby?.dataset.index===String(i))continue;
   nearby?.remove();
   const b=document.createElement('button');
   b.className='minor-globe';b.type='button';b.innerHTML=sign;
   b.dataset.index=String(i);b.setAttribute('aria-label','Translate “'+t+'”');
   b.title='Translate';b.setAttribute('aria-controls','langOut');b.setAttribute('aria-expanded','false');
   b.onclick=e=>{e.stopPropagation();e.preventDefault();if(open()&&origin===b)dismiss();else void show([i],b)};
   b.onpointerdown=e=>e.stopPropagation();
   b.onkeydown=e=>{if(e.key===' '||e.key==='Enter')e.stopPropagation()};
   label.append(b);
  }
 }
 const observer=new MutationObserver(changes=>{
  if(changes.some(c=>c.type==='characterData'||(!c.target.closest?.('#langOut,.minor-globe')&&
     (c.target.matches?.(targets)||[...c.addedNodes].some(n=>n.nodeType===1&&(n.matches(targets)||n.querySelector(targets)))))))attach()
 });
 for(const p of [$('home'),root,$('recorder'),$('msg')])observer.observe(p,{subtree:true,childList:true,characterData:true});
 const dock=output.parentNode;
 let origin=trigger;
 function present(where){
  origin=where;
  const modal=where.closest('dialog[open]');
  if(modal)modal.append(output);
  else if(now<0)document.body.append(output);
  else if(output.parentNode!==dock)dock.insertBefore(output,root);
  output.classList.toggle('floating-help',where!==trigger&&!modal);
  if(modal)output.classList.add('record-help');else output.classList.remove('record-help');
 }
 function readMode(){return ['record','ask','saving'].includes($('recorder').dataset.voicemode)&&$('recorder').open}

 const standalone=window===window.parent&&!new URLSearchParams(location.search).has('lmnLang');
 let choice='',request=null;
 function remembered(){
  if(choice)return choice;
  const learner=getLearnerLanguage();
  if(learner)return learner;
  if(standalone)try{
   if(sessionStorage.getItem('lmn.language-signed-out.v1')!=='yes')return arcadeLocale.normalize(localStorage.getItem(key));
  }catch{}
  return '';
 }
 function ids(){
  if(now===12)return [12];
  // Index 2 is the exact recorded question. The board rules have their own globes.
  if(now===0)return [root.querySelector('.pm-fail')?15:2];
  if(now===1&&root.querySelector('.cv-answers'))return [14];
  const names=root.querySelector('.im-names');
  if(now===9&&names)return [names.dataset.same==='yes'?19:18,20];
  return now===2?[2,16]:[now];
 }
 function open(){return chooser.open||!output.hidden}
 function close(){
  request?.abort();request=null;
  origin?.setAttribute('aria-expanded','false');
  if(output.parentNode!==dock)dock.insertBefore(output,root);
  output.classList.remove('floating-help','record-help');
  if(chooser.open)chooser.close();
  output.hidden=true;output.replaceChildren();
  trigger.setAttribute('aria-expanded','false');
  trigger.classList.remove('gl-speaking');
 }
 function dismiss(focus=true){
  if(open())quiet();
  if(focus)(origin?.isConnected?origin:trigger).focus({preventScroll:true});
 }
 function setup(lines,where){
  if(!where?.isConnected)return;
  origin=where;
  const current=remembered();
  quiet();
  chooser.setAttribute('aria-labelledby','gl-title');
  chooser.innerHTML='<button type="button" class="xmodal" aria-label="Close language selection">'+icon('close')+'</button><h2 id="gl-title">'+sign+' Language</h2><form><label for="gl-lang">Choose a language for game directions.</label><select id="gl-lang" required><option value="" disabled>Choose a language</option></select><button class="action" type="submit">Show directions '+icon('arrow')+'</button></form>';
  const select=$('gl-lang');
  for(const {code,name} of getLangList())select.add(new Option(name,code));
  select.value=current;
  chooser.querySelector('.xmodal').onclick=()=>dismiss();
  chooser.oncancel=e=>{e.preventDefault();dismiss()};
  chooser.querySelector('form').onsubmit=e=>{
   e.preventDefault();
   choice=arcadeLocale.normalize(select.value);
   if(!choice)return;
   if(standalone)try{localStorage.setItem(key,choice)}catch{}
   chooser.close();
   where.focus({preventScroll:true});void show(lines,where);
  };
  chooser.showModal();select.focus();
 }
 async function show(lines=ids(),where=trigger){
  if(document.hidden||!where.isConnected||!lines.length||!english[lines[0]])return;
  const lang=remembered();
  if(!lang){setup(lines,where);return}
  const game=now,stamp=serial;
  quiet();
  present(where);
  const ctl=request=new AbortController(),signal=ctl.signal;
  const warm=new Audio('data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');warm.play().catch(()=>{});signal.addEventListener('abort',()=>warm.pause(),{once:true});
  const active=()=>!signal.aborted&&request===ctl&&now===game&&serial===stamp&&!document.hidden;
  const name=getLangList().find(l=>l.code===lang)?.name||lang;
  const source=lines.map(i=>english[i]).join(' ');
  const alias=({'fr-CA':'fr','fr-FR':'fr','pt-PT':'pt','pt-BR':'pt'})[lang];
  const fixed=lang==='en'?english:written[lang]||written[alias];
  let translation=fixed&&lines.every(i=>fixed[i])?lines.map(i=>fixed[i]).join(' '):'';
  output.setAttribute('role','region');
  output.setAttribute('aria-label','Directions in '+name);
  output.innerHTML='<button class="gl-change" type="button" aria-label="Change language">'+sign+'<bdi></bdi><span aria-hidden="true">▾</span></button><div class="gl-copy" role="status" aria-live="polite" aria-atomic="true"><div class="gl-words" dir="auto"></div><div class="gl-note"></div></div><button class="gl-replay" type="button"></button><button type="button" class="gl-close" aria-label="Close translation">'+icon('close')+'</button>';
  const q=sel=>output.querySelector(sel),copy=q('.gl-words'),note=q('.gl-note'),replay=q('.gl-replay');
  q('bdi').textContent=name;
  q('.gl-change').setAttribute('aria-label','Change language. Current language is '+name+'.');
  q('.gl-change').onclick=()=>setup(lines,where);
  q('.gl-close').onclick=()=>dismiss();
  copy.lang=lang;copy.textContent=translation;note.textContent=translation?'':'Translating…';
  replay.hidden=true;replay.onclick=()=>void show(lines,where);
  where.setAttribute('aria-expanded','true');
  output.hidden=false;
  const again=(label,kind)=>{
   replay.innerHTML=icon(kind)+'<span>'+label+'</span>';
   replay.setAttribute('aria-label',label+' directions');
   replay.hidden=false;
  };
  try{
   let preloaded=null;
   if(!translation){
    const r=preloaded=await translateDirection(source,lang,signal);
    if(!active())return;
    translation=r.text;
    if(!translation){note.textContent=r.notice||'Translation unavailable. Try again or change language.';return}
    copy.textContent=translation;
   }
   if(readMode()){note.textContent='';return}
   let path='',message='';
   if(lang==='en'){
    if(lines[0]===pickerIndex&&pickerIntroReady)path=pickerIntroSrc;
    const k=gameDirections[lines[0]]||clueVoices[english[lines[0]]]||(english[lines[0]]==='No, try again.'?'imAgain':null);
    if(k&&hasClip(k))path=modelSrc(k);
    if(!path){note.textContent='';return}
   }else{
    note.textContent='Loading audio…';
    const a=preloaded?(preloaded.path?preloaded:{text:preloaded.text,path:'',notice:'Audio unavailable. You can read the directions.'}):await directionAudio(source,lang,translation,signal);
    if(!active())return;
    path=a.path;message=a.notice;
    if(path&&a.text)copy.textContent=a.text;
    if(!path){note.textContent=message||'Audio unavailable. You can read the directions.';return}
   }
   if(readMode()){note.textContent='';return}
   note.textContent=message;
   trigger.classList.add('gl-speaking');
   const played=await playClip(path,true,null,warm);
   if(!active())return;
   trigger.classList.remove('gl-speaking');
   if(!played)note.textContent='Tap Replay to hear the directions.';
   again('Replay','sound');
  }catch{
   if(!active())return;
   trigger.classList.remove('gl-speaking');
   note.textContent=translation?'Audio unavailable. You can read the directions.':'Translation unavailable. Try again or change language.';
   again('Retry','reset');
  }
 }
 trigger.innerHTML=sign;trigger.title='Translate directions';
 trigger.setAttribute('aria-controls','langOut');trigger.setAttribute('aria-expanded','false');
 trigger.onclick=()=>void show(ids(),trigger);
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&open()&&!chooser.open){e.preventDefault();e.stopImmediatePropagation();dismiss()}
 },true);
 root.addEventListener('click',e=>{if(open()&&!e.target.closest('.minor-globe'))dismiss(false)},true);
 window.addEventListener('pagehide',()=>{if(open())quiet()});
 return {close,open,picker:where=>show([pickerIndex],where)};
})();
function closeGlobe(){arcadeDirections.close()}
function globeOpen(){return arcadeDirections.open()}

const gameDirections={0:'pairsIntro',13:'pairsIntro',1:'intro',2:'which',3:'undercover',4:'mangaIntro',5:'beatIntro',6:'avIntro',7:'walkIntro',8:'cafeIntro',9:'imIntro',11:'grabIntro',12:'avIntro',18:'imDifferent',19:'imWho'};
// Per-tab lesson session. No learner identifiers or permanent viewing history.
const demoKey='lmn/u2-l8/undercover-demo-v1';
let demoSeen=false;
function needsDemo(){
 try{return sessionStorage.getItem(demoKey)!=='seen'}catch{return !demoSeen}
}
function playDemo(automatic=false){
 const dialog=$('tutorial');if(dialog.open||now!==3)return;
 const stamp=serial,video=dialog.querySelector('video');
 const skip=dialog.querySelector('header button'),retry=dialog.querySelector('.demo-start');
 const active=()=>serial===stamp&&now===3&&dialog.open;
 let finished=false;
 quiet();
 function remember(){
  demoSeen=true;
  try{sessionStorage.setItem(demoKey,'seen')}catch{}
 }
 function finish(resume=true,failed=false){
  if(finished)return;
  finished=true;
  if(!failed&&resume)remember();
  video.onplaying=video.onended=video.onerror=null;
  dialog.oncancel=skip.onclick=retry.onclick=null;
  video.pause();video.removeAttribute('src');video.load();
  retry.hidden=true;
  if(dialog.open)dialog.close();
  const at=killers.indexOf(dispose);if(at!==-1)killers.splice(at,1);
  if(!resume||serial!==stamp||now!==3)return;
  $('showDemo').focus({preventScroll:true});
  if(document.hidden)return;
  const repeat=root.querySelector('.cd-repeat');
  // The video already contains the spoken directions. Go straight to the live clue.
  if(failed&&automatic){
   cue('undercover').then(ok=>{if(ok&&serial===stamp&&repeat?.isConnected)repeat.click()});
  }else repeat?.click();
 }
 const dispose=()=>finish(false);
 killers.push(dispose);
 function start(){
  if(!active())return;
  retry.hidden=true;
  video.play().catch(error=>{
   if(!active()||finished||error.name==='AbortError')return;
   if(error.name==='NotAllowedError'){
    retry.hidden=false;retry.focus({preventScroll:true});
   }else finish(true,true);
  });
 }
 skip.onclick=()=>finish();
 dialog.oncancel=e=>{e.preventDefault();finish()};
 retry.onclick=start;
 video.onplaying=()=>{if(active()){remember();retry.hidden=true}};
 video.onended=()=>{if(active())finish()};
 video.onerror=()=>{if(active()&&video.error)finish(true,true)};
 video.src=url(4904);
 dialog.showModal();start();
}
$('showDemo').onclick=()=>playDemo();
$('readIntro').onclick=()=>{const key=now===9&&root.querySelector('.im-names')?.dataset.prompt||gameDirections[now];if(key)say(key)};

$('readIntro').innerHTML=icon('sound');
// Keep the victory art in the modal layer, with a clear space for the buttons.
function celebrate(d){
 const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
 canvas.className='arcade-fireworks';canvas.setAttribute('aria-hidden','true');
 playClip(url([4,6,9].includes(now)?4902:4900));
 if(!ctx)return;
 d.append(canvas);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const colours=['#ffcf36','#34ffdc','#ff6791','#56bcff','#c39aff'];
 const time=performance.now(),tau=Math.PI*2;
 let frame,stopTimer,width,height,card,topGap,sideGap,vertical,base,still=false,stopped=false;
 const bursts=[[-.12,0,.40,1],[.22,1,.29,0],[.80,0,.68,2],[1.25,1,.57,3],
  [1.74,0,.24,0],[2.10,1,.77,1],[2.50,0,.57,4],[2.93,1,.25,2],
  [3.09,0,.75,3],[3.36,0,.32,0],[3.45,1,.61,1]].map(([at,side,pos,tint],i)=>({
   at,side,pos,colour:colours[tint],size:[1,.91,.74,.87][i%4],
   // Three shells, each with its own speed, phase and cooling time.
   rays:Array.from({length:72},(_,j)=>{
    const ring=j<36?0:j<60?1:2;
    const angle=j*tau/[36,24,12][ring]+i*.34+ring*.16+.05*Math.random();
    const speed=(.87+.20*Math.random())*[1,.70,.38][ring];
    return {x:Math.cos(angle)*speed,y:Math.sin(angle)*speed,life:.77+.38*Math.random(),
     glint:j%7===0,ink:ring===1?'#fff1ac':j%4===0?'#fffaf3':colours[tint]};
   })
 }));
 function spark(x,y,r){
  ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r*.23,y-r*.21);
  ctx.lineTo(x+r*.82,y);ctx.lineTo(x+r*.23,y+r*.21);
  ctx.lineTo(x,y+r);ctx.lineTo(x-r*.23,y+r*.21);
  ctx.lineTo(x-r*.82,y);ctx.lineTo(x-r*.23,y-r*.21);ctx.fill();
 }
 function spray(b,x,y,r,t){
  if(t<-.38||t>1.16)return;
  if(t<0){
   const q=-t/.38,dx=(b.side?1:-1)*r*.22;
   ctx.globalAlpha=1-q;ctx.strokeStyle=b.colour;ctx.lineWidth=2.5;
   ctx.beginPath();ctx.moveTo(x+dx*q,y+r*1.35*q);
   ctx.lineTo(x+dx*(q+.26),y+r*1.35*(q+.26));ctx.stroke();
   ctx.fillStyle='#fff3a9';spark(x+dx*q,y+r*1.35*q,6);return;
  }
  const progress=s=>1-Math.exp(-3.5*s),dist=progress(t),past=Math.max(0,t-.095),trail=progress(past);
  const drop=s=>r*.33*s*s;
  const haze=ctx.createRadialGradient(x,y,0,x,y,r*.84);
  haze.addColorStop(0,b.colour);haze.addColorStop(1,b.colour+'00');
  ctx.fillStyle=haze;ctx.globalAlpha=.38*Math.max(0,1-t*1.7);ctx.fillRect(x-r,y-r,2*r,2*r);
  const weight=Math.max(1.5,Math.min(3.4,r*.019));
  for(const p of b.rays){
   if(t>p.life)continue;
   const life=t/p.life,xx=x+p.x*r*dist,yy=y+p.y*r*dist+drop(t);
   ctx.strokeStyle=p.ink;ctx.fillStyle=p.ink;
   ctx.globalAlpha=Math.min(1,1.64*(1-life))*.88;
   ctx.lineWidth=weight*(1.3-.7*life);
   ctx.beginPath();ctx.moveTo(x+p.x*r*trail,y+p.y*r*trail+drop(past));ctx.lineTo(xx,yy);ctx.stroke();
   if(p.glint)spark(xx,yy,weight*(1.65+1.4*Math.sin(9*life)**2));
   else {ctx.fillStyle='#fff8d8';ctx.beginPath();ctx.arc(xx,yy,weight*.60,0,tau);ctx.fill()}
  }
 }
 function draw(ms){
  if(stopped)return;
  if(!d.open||!canvas.isConnected||ms-time>4650){stop();return}
  const elapsed=(ms-time)/1000;
  ctx.clearRect(0,0,width,height);ctx.save();
  ctx.beginPath();ctx.rect(0,0,width,height);
  if(ctx.roundRect)ctx.roundRect(card.left-1,card.top-1,card.width+2,card.height+10,25);
  else ctx.rect(card.left-1,card.top-1,card.width+2,card.height+10);
  ctx.clip('evenodd');ctx.lineCap='round';
  bursts.forEach((b,i)=>{
   if(still&&i>3)return;
   const gap=(vertical?topGap:sideGap)*(.42+.12*(i%3));
   const x=vertical?width*b.pos:b.side?width-gap:gap;
   const y=vertical?(b.side?height-gap:gap):height*b.pos;
   spray(b,x,y,base*b.size,still?.30+i*.04:elapsed-b.at);
  });
  ctx.restore();
  if(!still)frame=requestAnimationFrame(draw);
 }
 function fit(){
  cancelAnimationFrame(frame);if(stopped)return;
  width=canvas.clientWidth;height=canvas.clientHeight;card=d.getBoundingClientRect();
  const scale=Math.min(devicePixelRatio||1,2,Math.sqrt(2250000/(width*height)));
  canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);ctx.scale(scale,scale);
  sideGap=Math.max(0,card.left);topGap=Math.max(0,card.top);
  vertical=topGap>sideGap;
  base=Math.max(48,Math.min(245,(vertical?width:height)*.30,Math.max(topGap,sideGap)*.57));
  still=reduced.matches;draw(performance.now());
 }
 function stop(){
  if(stopped)return;stopped=true;
  cancelAnimationFrame(frame);clearTimeout(stopTimer);canvas.remove();
  window.removeEventListener('resize',fit);d.removeEventListener('close',stop);
  reduced.removeEventListener('change',fit);
 }
 killers.push(stop);window.addEventListener('resize',fit);
 d.addEventListener('close',stop);reduced.addEventListener('change',fit);
 stopTimer=setTimeout(stop,4650);fit();
}

function cue(k,auto=true){model=k;updateListen(k);return auto?say(k):Promise.resolve(false)}
function progress(a,b){$('steps').textContent=a+' / '+b}
function closeDialog(d){if(d.open)d.close()}
function arcade(focus=false){
 closeDialog($('congrats'));clearRun();now=-1;$('stage').hidden=true;$('home').hidden=false;
 const head='<header class="topline"><div class="barwrap"><div class="brand">'+icon('pad')+' LMN <b>TREE</b><small>ENGLISH</small></div><div class="headRight"><button class="tool" id="lessonReturn" aria-label="Return to lesson">← <span>Lesson</span></button><span class="tally">'+icon('star')+complete.size+' / 10</span><button class="about" aria-label="About these games" title="About these games">'+icon('help')+'</button></div></div></header>';
 $('home').innerHTML=head+'<section class="splash"><div class="splashIn"><div class="speed"></div><div class="heroArt">'+pic(1224,'Amara gives the paper to Ms. Lopez with Kyle and Ahmed beside her.')+'</div><div class="arcTitle"><span>UNIT 2 &nbsp; / &nbsp; LESSON 8</span><h1>PLAY AND <em>LEARN!</em></h1><strong>Office Arcade</strong></div></div></section><section class="rack"><div class="subhead"><h2>Choose a game</h2><button id="pickerReplay" class="tool" aria-label="Replay: Play and learn! Choose a game." title="Recording pending" '+(pickerIntroReady?'':'hidden disabled')+'>'+icon('sound')+'</button><button class="tool" id="pickerGlobe" title="Translate directions" aria-label="Translate: Play and learn! Choose a game.">🌐</button><div class="filters"></div></div><div class="posters"></div><footer>LMN Tree English &nbsp; · &nbsp; Unit 2 &nbsp; / &nbsp; Lesson 8</footer></section>';
 document.querySelector('.about').onclick=info;
 const pickerGlobe=$('pickerGlobe');if(pickerGlobe)pickerGlobe.onclick=()=>arcadeDirections.picker(pickerGlobe);
 const pickerReplay=$('pickerReplay');if(pickerIntroReady){pickerReplay.title='Play and learn! Choose a game.';pickerReplay.onclick=()=>playClip(pickerIntroSrc);if(!focus)void playClip(pickerIntroSrc)}
 $('lessonReturn').onclick=()=>{quiet();try{if(window.parent!==window&&window.parent.LmnShortcutFrame){window.parent.LmnShortcutFrame.go(window,'lesson');return}}catch{};const p=new URLSearchParams(location.search);location.href='/?unit=2&lesson=8'+(p.has('lmnLang')?'&lmnLang='+encodeURIComponent(p.get('lmnLang')):'')};
 draw();if(focus){document.querySelector('[data-game="'+saveFocus+'"]')?.focus({preventScroll:true});scrollTo(0,homeY)}else scrollTo(0,0);
}
function draw(){
 const colors=['#58ead1','#ffd546','#6bcbff','#ff9775','#fd99c9','#c7aaff'];
 document.querySelector('.filters').innerHTML=['All games','Listen','Speak','Remember','Build'].map(f=>'<button aria-pressed="'+(tab===f)+'">'+f+'</button>').join('');
 document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{tab=b.textContent;draw();[...document.querySelectorAll('.filters button')].find(b=>b.textContent===tab)?.focus({preventScroll:true})});
 document.querySelector('.posters').innerHTML=menu.map(([id,title,dir,cat],i)=>!chosenGames.includes(i)||(tab!=='All games'&&tab!==cat)?'':'<button style="--pop:'+colors[i%6]+'" class="poster '+(i===12&&tab==='All games'?'wide':'')+'" data-game="'+id+'"><span class="posterArt">'+pic(i===12?1226:3000+i)+'<b>'+pad(chosenGames.indexOf(i)+1)+'</b>'+(complete.has(i)?'<i aria-label="Complete">'+icon('star')+'</i>':'')+'</span><span class="posterFoot"><strong>'+title+'</strong><span>'+icon('play')+'</span></span></button>').join('');
 markLock();document.querySelectorAll('.poster').forEach(b=>b.onclick=()=>{if(b.dataset.game==='pairs'&&lockedBoard()){feedback('Finish another game to unlock Concentration.',false);return}homeY=scrollY;launch(menu.findIndex(m=>m[0]===b.dataset.game))});
}
function info(){
 let d=$('info');
 d.innerHTML='<button class="xmodal" aria-label="Close">'+icon('close')+'</button><div class="tag">Unit 2 &nbsp; / &nbsp; Lesson 8</div><h2>Here You Go!</h2><p>Start anywhere. Each short game earns one star. Play again to try a different order or story path.</p><p>'+icon('sound')+' <b>Listen</b> repeats the current recording. '+icon('mic')+' <b>Speak</b> lets you compare your voice with the model. In Manga Madness you can hear your own lines in the comic.</p><p>The purple globe translates game directions. Concentration and the café also review Unit 1. Each mismatch costs one try. After 30 mismatches, finish another game to unlock Concentration.</p><p>Stars and student recordings stay in this tab. No grades are sent.</p><button class="action">Play '+icon('arrow')+'</button>';
 d.querySelectorAll('button').forEach(b=>b.onclick=()=>d.close());d.showModal();
}
function launch(i){
 if(!chosenGames.includes(i))return arcade(true);
 if(i===7){quiet();const q=new URLSearchParams(location.search);if(complete.size)q.set('played',[...complete].join(','));location.href='walkie/'+(q.size?'?'+q:'');return;}

 closeDialog($('congrats'));clearRun();
 now=i;const [id,title,dir,cat,bg,first]=menu[i],stamp=serial;saveFocus=id;model=first;updateListen(first);
 $('restart').disabled=false;$('restart').title='Restart';$('restart').setAttribute('aria-label','Restart');
 $('readIntro').classList.remove('listen-needed');$('readIntro').hidden=!hasClip(gameDirections[i]);$('showDemo').hidden=i!==3;
 
 $('home').hidden=true;$('stage').hidden=false;$('stage').style.setProperty('--bg','url("'+url(bg)+'")');
 $('gameTitle').textContent=title;$('direction').textContent=dir;$('gameNumber').textContent='GAME '+pad(chosenGames.indexOf(i)+1)+'   /   '+cat;$('steps').textContent='';root.dataset.play=id;$('stage').dataset.theme=id;
 $('gameTitle').focus({preventScroll:true});scrollTo(0,0);
 const active=()=>stamp===serial,sync=fn=>killers.push(fn);
 const later=(fn,ms)=>{let t=setTimeout(function run(){if(!active())return;if(pausedForVoice||globeOpen()){t=setTimeout(run,120);return}fn()},ms);sync(()=>clearTimeout(t));return t};
 const on=(a,n,f)=>{a.addEventListener(n,f);sync(()=>a.removeEventListener(n,f))};
 const safe=fn=>(...args)=>active()?fn(...args):Promise.resolve(false);
 games[id]({root,pic,url,say:safe(say),line,cue:safe(cue),progress:safe(progress),win:safe(win),shuffle,later,tone:safe(tone),feedback:safe(feedback),icon,on,sync,active,record:safe(record),perform:safe(perform),takes});
}
function win(k=model){
 if($('congrats').open)return;
 if(pausedForVoice){const stamp=serial;setTimeout(()=>{if(stamp===serial)win(k)},150);return}
 quiet();$('msg').hidden=true;
 const regained=now!==0&&lockedBoard();
 if(regained)saveBoard(null);
 complete.add(now);tone('win');model=k;
 const d=$('congrats'),last=now===11;
 d.innerHTML='<div class="stamp">'+icon('star')+'</div><div class="tag">'+complete.size+' / 10 games</div><h2>Great work!</h2><p>'+esc(line(k))+'</p><div class="winAudio"><button class="action light">'+icon('sound')+' Listen</button><button class="action mint">'+icon('mic')+' Speak</button></div><button class="action cont">'+(last?'Arcade':'Next game')+icon('arrow')+'</button><div class="winNav"><button>'+icon('reset')+' Play again</button><button>'+icon('pad')+' Arcade</button></div>';
 const btn=d.querySelectorAll('button');btn[0].onclick=()=>say(k);btn[1].onclick=()=>record(k);btn[2].onclick=()=>last?arcade(true):launch(chosenGames[chosenGames.indexOf(now)+1]);btn[3].onclick=()=>launch(now);btn[4].onclick=()=>arcade(true);
 if(!hasClip(k))btn[0].hidden=true;
 if(regained){
  d.querySelector('.cont').insertAdjacentHTML('afterend','<button id="tryAgain" class="action mint">'+icon('play')+' Concentration unlocked</button>');
  $('tryAgain').onclick=()=>launch(0)
 }
 d.classList.toggle('grab-win',now===11);
 d.classList.remove('audience-win','story-won');d.classList.toggle('spotlights',now===4);
 d.classList.toggle('case-closed',now===9);
 if(now===9){
  d.querySelector('h2').textContent='Case closed!';
  d.querySelector('.stamp').innerHTML=icon('tick');
 }
 d.showModal();btn[2].focus();
 if(now===11)grabAward(d);
 if([0,1,4,6,9].includes(now))celebrate(d);
 if(now===7){d.querySelector('h2').textContent='Congratulations!';audience(d);playClip(url(4962))}
}

const boardKey='lmn/u2-l8/pairs-v2',pairLimit=30;
let localBoard=null,storageOK=false;
function boardState(){
 if(storageOK)try{localBoard=JSON.parse(localStorage.getItem(boardKey)||'null')}catch{storageOK=false}
 if(!localBoard||!Number.isInteger(localBoard.left)||localBoard.left<0)return null;
 // Older boards counted down from ten. Preserve matches, used Peeks and misses.
 if(localBoard.limit==null&&localBoard.left<=10){
  localBoard.left+=pairLimit-10;
  localBoard.limit=pairLimit;
  saveBoard(localBoard);
 }
 return localBoard.limit===pairLimit&&localBoard.left<=pairLimit?localBoard:null
}
function saveBoard(value){
 localBoard=value;
 if(storageOK)try{if(value)localStorage.setItem(boardKey,JSON.stringify(value));else localStorage.removeItem(boardKey)}catch{storageOK=false}
}
const lockedBoard=()=>boardState()?.left===0;
function markLock(){
 const tile=document.querySelector('[data-game="pairs"]');
 if(!tile||!lockedBoard())return;
 tile.setAttribute('aria-disabled','true');tile.setAttribute('aria-label','Concentration locked. Finish another game to play.');
 tile.classList.add('pm-locked');
 tile.querySelector('.posterFoot span').innerHTML=icon('lock');
 tile.querySelector('.posterArt').insertAdjacentHTML('beforeend','<strong>'+icon('lock')+' Finish another game</strong>');
}
function outOfTries(n){
 quiet();$('msg').hidden=true;$('steps').textContent='';$('restart').disabled=true;
 $('readIntro').hidden=true;
 $('direction').textContent='Finish another game to unlock Concentration.';
 root.innerHTML='<section class="pm-fail sheet"><div class="stamp">'+icon('lock')+'</div><h2 tabindex="-1">Out of tries</h2><p>You matched <b>'+n+' of 12</b> pairs.</p><p>Finish another game to play again.</p><button class="action">'+icon('play')+' The Disappearing Act</button><button class="action light">'+icon('pad')+' Choose a game</button></section>';
 root.querySelector('.pm-fail h2').focus({preventScroll:true});
 root.querySelector('.pm-fail .action').onclick=()=>launch(1);
 root.querySelector('.pm-fail .light').onclick=()=>arcade(true);
}
games.pairs=g=>{
 const {root,pic,line,shuffle,cue,tone,feedback,win,later,icon,active}=g;
 const state=boardState()||{limit:pairLimit,left:pairLimit,long:false,rounds:{}};
 if(!state.left){outOfTries(state.score||0);return}
 const long=state.long;
 const base=long?[['8/c17',1261],['8/c36',1303],['8/c8',1245],['7/c37',1106],['4/c17',516],['2/c33',251],['8/c49',1227],['4/c19',522]]:[['8/c4',1233],['8/c15',1253],['8/c35',1295],['8/c48',1227],['3/c1',347],['2/c18',235],['8/c41',1318],['2/c17',233]];
 const review=[['chicken',4200],['fish',4201],['apple',4202],['tea',4204],['cookie',4001],['juice',4000]];
 if(long)review.push(['water',4203]);
 const items=base.concat(review.map(([id,n])=>['u1/'+id+(long?'P':''),n]));
 const round=state.rounds[+long]??={picks:shuffle(review.map((_,i)=>i+8)).slice(0,4),arr:shuffle(Array.from({length:24},(_,i)=>i)),pairs:[],peek:true};
 const pool=base.concat(round.picks.map(i=>items[i]));
 const cards=round.arr.map(v=>({id:v>>1,art:!!(v%2),key:pool[v>>1][0],img:pool[v>>1][1]}));
 let first=-1,busy=false,soundOnly=false;
 saveBoard(state);
 const intro=gameDirections[long?13:0];
 $('direction').textContent=line(intro);
 $('steps').textContent='Unit 1 + 2';
 $('restart').title='Return to this board';$('restart').setAttribute('aria-label','Return to this board');
 const tile=(c,i)=>`<button class="pm-card ${c.art?'pm-pic':'pm-word'}" data-card="${i}" data-pair="${c.id}">
   <span class="pm-cover"><small>${i+(i>=12?2:1)}</small><span>${icon(c.art?'image':'word')}</span></span>
   <span class="pm-face" aria-hidden="true">${c.art?pic(c.img,''):'<b>'+esc(line(c.key))+'</b><i>'+icon('sound')+'</i>'}<em>${icon('tick')}</em></span></button>`;
 root.innerHTML=`<section class="pm-area">
 <div class="pm-board ${long?'pm-long':''}">${cards.map((c,i)=>(i===12?'<button id="pm-free" type="button"></button>':'')+tile(c,i)).join('')}</div>
 <aside class="pm-side">
 <div class="pm-panel"><div class="pm-stats" role="status"><b>${icon('star')} <span id="pm-score"></span> / 12 <span>pairs</span></b><strong id="pm-tries"></strong></div><div class="pm-lives" aria-hidden="true"></div></div>
 <div class="pm-preview" aria-live="polite"></div>
 <div class="pm-options"><button id="pm-phrase" class="action mint">${long?'Try words':'Try phrases'}</button><button class="action light" id="pm-mode" aria-pressed="false">${icon('sound')} Hide words</button></div>
 </aside></section>`;
 const all=[...root.querySelectorAll('.pm-card')],board=root.querySelector('.pm-board'),free=$('pm-free'),status=root.querySelector('.pm-preview');
 const summary=()=>{
  $('pm-score').textContent=round.pairs.length;$('pm-tries').textContent=state.left+(state.left===1?' try left':' tries left');
  root.querySelector('.pm-lives').innerHTML=Array.from({length:pairLimit},(_,i)=>'<i class="'+(i>=state.left?'pm-spent':'')+'">'+icon('heart')+'</i>').join('');
  free.innerHTML=icon(round.peek?'eye':'star')+'<b>'+(round.peek?'Peek':'Free')+'</b>';
  free.disabled=!round.peek;free.setAttribute('aria-label',round.peek?'Free square. See all the cards for eight seconds.':'Free square');
 };
 function help(){
  status.innerHTML='<div class="pm-how"><strong>'+icon('word')+' + '+icon('image')+'</strong><b>Find 12 pairs.</b><span>Only a mismatch costs a try.</span>'+(round.peek?'<small>Tap Peek for 8 seconds to study.</small>':'')+'</div>'
 }
 function show(c,paired=false){
  const heard=hasClip(c.key);
  status.innerHTML=(c.art||paired?pic(c.img,''):'')+(!c.art||paired?(!soundOnly||paired||!heard?'<strong>'+esc(line(c.key))+'</strong>':icon('sound')):'');
 }
 function flip(i,open){
  const b=all[i],c=cards[i],paired=round.pairs.includes(c.id);
  b.classList.toggle('pm-up',open);b.classList.toggle('pm-paired',paired);
  b.classList.toggle('pm-silent',!hasClip(c.key));
  b.setAttribute('aria-label',open?(paired?'Matched. ':'')+(c.art?'Picture of '+line(c.key):soundOnly&&hasClip(c.key)&&!paired?'Listen to the word':line(c.key)):'Turn over '+(c.art?'picture ':'word ')+(i+(i>=12?2:1)))
 }
 function buttons(disabled){$('pm-phrase').disabled=$('pm-mode').disabled=disabled}
 summary();help();all.forEach((b,i)=>flip(i,round.pairs.includes(cards[i].id)));
 $('pm-phrase').onclick=()=>{if(busy||lockedBoard())return;state.long=!long;saveBoard(state);launch(0)};
 const mode=$('pm-mode');
 mode.onclick=()=>{if(busy)return;soundOnly=!soundOnly;board.classList.toggle('pm-ear',soundOnly);mode.setAttribute('aria-pressed',soundOnly);mode.innerHTML=icon(soundOnly?'eye':'sound')+(soundOnly?' Show words':' Hide words');all.forEach((b,i)=>flip(i,b.classList.contains('pm-up')));if(first!==-1)show(cards[first]);else help()};
 free.onclick=()=>{
  if(busy||!round.peek||lockedBoard())return;
  round.peek=false;saveBoard(state);busy=true;buttons(true);free.disabled=true;first=-1;
  all.forEach((_,i)=>flip(i,true));let s=8;quiet();tone('bell');
  status.innerHTML='<strong>Remember the pairs!</strong>';
  function tick(){
   free.innerHTML=icon('eye')+'<b>'+s+'</b>';
   if(!s){all.forEach((_,i)=>flip(i,round.pairs.includes(cards[i].id)));busy=false;summary();help();buttons(false);tone('tick');return}
   s--;later(tick,1000)
  }tick()
 };
 cue(intro);
 all.forEach((b,i)=>b.onclick=()=>{
  if(busy)return;
  if(lockedBoard()){launch(0);return}
  const c=cards[i],paired=round.pairs.includes(c.id);
  const read=cue(c.key);show(c,paired);
  if(b.classList.contains('pm-up'))return;
  flip(i,true);
  if(first<0){first=i;return}
  const a=first;first=-1;
  if(cards[a].id===c.id){
   round.pairs.push(c.id);[a,i].forEach(j=>flip(j,true));summary();tone('ok');show(c,true);
   if(round.pairs.length===12){
    busy=true;buttons(true);free.disabled=true;saveBoard(null);
    const finish=()=>{if(active())win(c.key)};
    Promise.all([read,new Promise(resolve=>later(resolve,850))]).then(finish)
   }else saveBoard(state)
  }else{
   busy=true;buttons(true);free.disabled=true;
   state.left--;state.score=round.pairs.length;saveBoard(state);summary();free.disabled=true;tone('no');
   [a,i].forEach(j=>all[j].classList.add('pm-wrong'));
   later(()=>{
    if(!state.left){outOfTries(state.score);return}
    [a,i].forEach(j=>{flip(j,false);all[j].classList.remove('pm-wrong')});help();busy=false;buttons(false);summary();tone('tick')
   },1350)
  }
 });
};

games.manga=g=>{
 const {root,pic,line,cue,say,perform,win,takes,record,active,icon,tone,shuffle,progress,on,sync}=g;
 const frames=[
  [639,'Ms. Jackson','5/c30','Ms. Jackson gives Amara a paper.'],
  [1224,'Amara','8/c8','Amara gives the paper to Ms. Lopez.'],
  [1226,'Ms. Lee','8/c46','Ms. Lee holds out a silver medal.'],
  [1334,'Ahmed','8/c50','Ahmed looks at his medal.']
 ];
 // Tail tips land by each speaker's mouth. Narrow panels use a closer crop.
 const contours=[
  ['M10 26 Q-12 7 -32 -53 Q-10 -9 26 7 C56 -6 98 4 99 49 C100 84 82 98 49 98 C15 98 -10 73 10 26Z',
   'M9 26 Q0 12 6 -39 Q10 -8 25 7 C55 -5 96 0 98 44 C103 85 83 99 48 98 C12 98 -7 63 9 26Z'],
  ['M56 5 Q68 -3 70 -36 Q78 -12 70 7 C98 13 108 58 90 82 C72 106 21 104 7 74 C-11 33 15 -1 56 5Z',
   'M17 14 Q15 -11 21 -35 Q21 -16 34 5 C79 -10 101 19 98 53 C96 88 77 101 39 97 C-1 93 -8 45 17 14Z'],
  ['M69 6 Q85 -3 91 -31 Q91 -1 83 15 C103 32 109 92 59 98 C17 103 -3 74 2 41 Q10 -8 69 6Z',
   'M35 5 Q47 -4 49 -25 Q55 -12 51 3 C99 3 111 64 86 85 C50 114 1 91 1 49 Q1 12 35 5Z'],
  ['M5 39 Q-10 47 -14 71 Q-8 63 2 61 C11 116 97 107 99 48 C100 -8 17 -15 5 39Z',
   'M6 21 Q-4 19 -29 10 Q-14 26 2 38 C-4 113 95 122 98 54 C104 0 35 -13 6 21Z']
 ];
 const order=shuffle([0,1,2,3]),done=new Set(),heard=new Set();
 let chosen=-1,playing=false,playID=0,turn=0,drag=null;
 root.innerHTML='<section class="mm-comic mm-ink"><div class="mm-pages">'+frames.map(([img,name,key,alt],i)=>
  '<article class="mm-frame"><div class="mm-cell">'+pic(img,alt,'mm-scene')+'<small class="mm-name"><b>'+(i+1)+'</b> '+name+'</small><button class="mm-pocket" data-frame="'+i+'" aria-label="Add a line for '+name+'">'+
  '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="mm-wide" d="'+contours[i][0]+'"/><path class="mm-narrow" d="'+contours[i][1]+'"/></svg><span>•••</span></button></div></article>'
 ).join('')+'</div><aside class="mm-bank sheet"><h2>Speech bubbles</h2><div class="mm-chips"></div><div class="mm-hint" aria-live="polite">Tap a line to listen. Then drag it to a bubble.</div></aside></section>';
 const slots=[...root.querySelectorAll('.mm-pocket')],bank=root.querySelector('.mm-chips'),hint=root.querySelector('.mm-hint'),panels=[...root.querySelectorAll('.mm-frame')];
 cue('mangaIntro',hasClip('mangaIntro'));progress(0,4);
 function update(){
  bank.querySelectorAll('[data-line]').forEach(b=>{
   const i=Number(b.dataset.line);
   b.setAttribute('aria-pressed',i===chosen?'true':'false');
   b.classList.toggle('mm-heard',heard.has(i));
  });
  slots.forEach((s,i)=>s.classList.toggle('mm-ready',chosen>=0&&!done.has(i)));
 }
 async function hear(i,b){
  if(done.has(i)||playing)return;
  const t=++turn,k=frames[i][2];
  chosen=-1;update();
  bank.querySelectorAll('.mm-playing').forEach(c=>c.classList.remove('mm-playing'));
  b.classList.add('mm-playing');hint.textContent='Listen…';
  cue(k,false);
  const ok=await say(k);
  if(!active()||t!==turn||!b.isConnected)return;
  b.classList.remove('mm-playing');
  if(!ok){hint.textContent='Tap the line to hear it again.';return}
  heard.add(i);chosen=i;update();hint.textContent='Drag the line or tap a bubble.';
 }
 function drop(i,keyboard=false){
  if(playing)return;
  if(done.has(i)){cue(frames[i][2]);return}
  if(chosen<0||!heard.has(chosen)){hint.textContent='Listen to a line first.';return}
  if(chosen!==i){
   hint.textContent='Try another bubble.';tone('no');
   slots[i].classList.add('mm-no');g.later(()=>slots[i].classList.remove('mm-no'),500);
   return;
  }
  const [img,name,key]=frames[i];
  ++turn;done.add(i);tone('ok');
  slots[i].querySelector('span').textContent=line(key);
  slots[i].setAttribute('aria-label','Replay '+name+'. '+line(key));
  slots[i].classList.remove('mm-no');
  panels[i].classList.add('mm-filled');
  bank.querySelector('[data-line="'+i+'"]').remove();
  chosen=-1;update();hint.textContent='Tap another line to listen.';progress(done.size,4);
  if(done.size===4){void playClip(url(4901));studio()}
  if(keyboard)bank.querySelector('button')?.focus({preventScroll:true});
 }
 function clearDrag(){
  drag?.ghost?.remove();drag?.button.classList.remove('mm-dragging');drag=null;
  slots.forEach(s=>s.classList.remove('mm-over'));
 }
 function target(e){
  return slots.findIndex((s,i)=>{
   if(done.has(i))return false;
   const r=s.getBoundingClientRect();
   return e.clientX>=r.left-3&&e.clientX<=r.right+3&&e.clientY>=r.top-3&&e.clientY<=r.bottom+3;
  });
 }
 for(const i of order){
  const b=document.createElement('button');
  b.className='mm-chip';b.dataset.line=i;b.innerHTML=icon('sound')+esc(line(frames[i][2]));bank.append(b);
  let suppress=false,tap=null;
  b.onclick=e=>{if(!drag&&(!suppress||e.detail===0))void hear(i,b)};
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||drag)return;
   suppress=false;tap=e.pointerType==='touch'?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
   if(!heard.has(i))return;
   drag={id:e.pointerId,button:b,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId);
  };
  b.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
    suppress=true;++turn;quiet();
    bank.querySelectorAll('.mm-playing').forEach(c=>c.classList.remove('mm-playing'));
    chosen=i;update();b.classList.add('mm-dragging');
    const ghost=drag.ghost=document.createElement('div');ghost.className='mm-ghost';
    ghost.setAttribute('aria-hidden','true');ghost.textContent=line(frames[i][2]);root.append(ghost);
   }
   const hovered=target(e),ghost=drag.ghost;
   ghost.style.left=Math.min(innerWidth-ghost.offsetWidth/2-5,Math.max(ghost.offsetWidth/2+5,e.clientX))+'px';
   ghost.style.top=e.clientY+'px';
   slots.forEach((s,j)=>s.classList.toggle('mm-over',j===hovered));
   hint.textContent=hovered<0?'Drag to a speech bubble.':'Let go!';
  };
  b.onpointerup=e=>{
   if(tap?.id===e.pointerId&&!drag?.ghost&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<8){
    suppress=true;tap=null;clearDrag();void hear(i,b);return;
   }
   tap=null;
   if(!drag||drag.id!==e.pointerId)return;
   const moved=!!drag.ghost,to=target(e);clearDrag();
   if(!moved)return;
   e.preventDefault();
   if(to>=0)drop(to);else hint.textContent='Drag the line or tap a bubble.';
  };
  b.onpointercancel=b.onlostpointercapture=e=>{if(drag?.id===e.pointerId)clearDrag()};
 }
 slots.forEach((b,i)=>{b.onclick=e=>drop(i,e.detail===0)});
 update();sync(clearDrag);
 on(window,'blur',clearDrag);
 function studio(){
  root.querySelector('.mm-bank h2').textContent='Your voice';
  bank.innerHTML=frames.map(([img,name,k],i)=>'<button class="mm-dub" data-dub="'+i+'">'+icon('mic')+name+(takes.has(k)?' '+icon('tick'):'')+'</button>').join('')+'<button class="action mint" id="mm-play">'+icon('play')+' Play comic</button>';
  hint.innerHTML='<button class="action" id="mm-finish">Finish '+icon('arrow')+'</button>';
  bank.querySelectorAll('.mm-dub').forEach((b,i)=>b.onclick=()=>{stopShow();const k=frames[i][2];cue(k,false);record(k,()=>{if(active()){studio();bank.querySelector('[data-dub="'+i+'"]').focus({preventScroll:true})}})});
  $('mm-finish').onclick=()=>{stopShow();win('8/c50')};
  $('mm-play').onclick=async()=>{
   if(playing){stopShow();quiet();return}
   playing=true;const id=++playID;$('mm-play').innerHTML=icon('stop')+' Stop';
   for(const [i,f] of frames.entries()){
    panels[i].classList.add('mm-current');cue(f[2],false);const ok=await perform(f[2]);if(!active()||id!==playID)return;
    panels[i].classList.remove('mm-current');if(!ok)break;
   }
   stopShow();
  }
 }
 function stopShow(){playing=false;playID++;panels.forEach(p=>p.classList.remove('mm-current'));if($('mm-play'))$('mm-play').innerHTML=icon('play')+' Play comic'}
};

games.impostor=g=>{
 const {root,pic,cue,line,shuffle,tone,win,later,progress,icon,feedback,active}=g;
 const faces={lopez:[1253,'Ms. Lopez'],lee:[1295,'Ms. Lee'],ahmed:[44,'Ahmed'],noura:[52,'Noura'],jackson:[1135,'Ms. Jackson']};
 const tests=shuffle([['lopez','8/c16','lopez'],['jackson','8/c34','lee'],['ahmed','1/c4','ahmed'],['lee','4/c1','jackson'],['noura','1/c1','noura'],['ahmed','8/c17','lopez']]);
 let i=0;
 function render(){
  const [show,k,voice]=tests[i],same=show===voice;
  let phase='judge',started=false,selected=null,seq=0,drag=null;
  progress(i+1,tests.length);
  $('direction').textContent=line('imIntro');
  root.innerHTML=`<div class="im-console im-detective"><div class="im-still"><div class="im-stillPic">${pic(...faces[show])}<b>CAM ${pad(i+1)}</b></div></div>
  <div class="im-test"><div class="tag">Office files &nbsp; / &nbsp; Voice check</div><button id="im-listen" aria-label="Replay the speaker">${icon('sound')}<span>Listen</span></button>
  <div class="im-actions"><button disabled data-truth="yes" aria-label="Yes" title="Yes">${icon('tick')}</button><button disabled data-truth="no" aria-label="No" title="No">${icon('close')}</button></div></div></div>`;
  const listen=$('im-listen'),row=root.querySelector('.im-actions'),card=root.querySelector('.im-stillPic'),panel=root.querySelector('.im-console');
  const live=()=>active()&&panel.isConnected;
  function hear(){
   if(!live())return;
   started=true;listen.querySelector('span').textContent=line(k);
   row.querySelectorAll('[data-truth]').forEach(b=>b.disabled=false);cue(k)
  }
  listen.onclick=hear;
  if(!i)cue('imIntro').then(()=>later(()=>{if(!started)hear()},170));else hear();
  function retry(){
   if(!live()||phase==='solved')return;
   feedback(line('imAgain'),false);
   g.say('imAgain');
  }
  function finish(){
   phase='solved';seq++;quiet();tone('ok');$('msg').hidden=true;
   panel.classList.remove('im-identify');panel.classList.add('im-solved');
   card.removeAttribute('role');card.removeAttribute('tabindex');card.removeAttribute('aria-label');
   card.onclick=card.onkeydown=null;
   card.innerHTML=pic(...faces[voice])+'<b>'+icon('tick')+' '+faces[voice][1]+'</b>';
   $('direction').textContent=line('imIntro');cue(k,false);
   panel.querySelector('.tag').textContent='Speaker identified';
   row.innerHTML='<strong>'+icon('tick')+' '+faces[voice][1]+'</strong><button class="action">'+(i===tests.length-1?'Finish':'Next')+' '+icon('arrow')+'</button>';
   row.querySelector('button').onclick=()=>{if(++i===tests.length)win('8/done');else render()};
   row.querySelector('button').focus({preventScroll:true});
  }
  function nameRound(){
   phase='name';tone('ok');$('msg').hidden=true;panel.classList.add('im-identify');
   const prompt=same?'imWho':'imDifferent';
   $('direction').textContent=line(prompt);
   panel.querySelector('.tag').textContent=same?'✓  Same person':'✓  Different person';
   card.innerHTML=pic(faces[voice][0],'The speaker')+'<b>'+icon('sound')+' Speaker</b><span class="im-slot" aria-live="polite">?</span>';
   card.setAttribute('role','button');card.setAttribute('tabindex','0');
   card.setAttribute('aria-label','Put the name on this picture');
   const ids=shuffle([voice,...shuffle(Object.keys(faces).filter(id=>id!==voice)).slice(0,2)]);
   row.innerHTML='<div class="im-names" data-prompt="'+prompt+'" data-same="'+(same?'yes':'no')+'"><p aria-live="polite">Listen to the names. Drag the name to the picture.</p>'+ids.map(id=>'<button class="choice im-name" data-name="'+id+'">'+icon('sound')+'<span>'+faces[id][1]+'</span></button>').join('')+'</div>';
   const chips=[...row.querySelectorAll('.im-name')],hint=row.querySelector('p'),slot=card.querySelector('.im-slot');
   function arm(btn){
    selected=btn;
    chips.forEach(b=>{b.classList.remove('im-playing','im-wrong');b.classList.toggle('im-armed',b===btn);b.setAttribute('aria-pressed',String(b===btn))});
    slot.textContent=btn?'Drop here':'?';
   }
   function place(b){
    if(phase!=='name'||!live())return;
    if(!b||!b.classList.contains('im-heard')){hint.textContent='Listen to a name first.';return}
    ++seq;
    if(b.dataset.name===voice){finish();return}
    arm(null);b.classList.add('im-wrong');hint.textContent='Listen again. Drag the name to the picture.';retry();
   }
   card.onclick=()=>place(selected);
   card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();place(selected)}};
   const inside=e=>{const r=card.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom};
   function resetDrag(){drag?.ghost?.remove();card.classList.remove('im-over');drag=null}
   g.sync(resetDrag);
   for(const b of chips){
    const key='imName/'+b.dataset.name;
    let suppress=false;
    b.setAttribute('aria-label','Listen to '+line(key));
    b.onclick=async e=>{
     if(phase!=='name'||drag||(suppress&&e.detail!==0))return;
     const turn=++seq;
     arm(null);b.classList.add('im-playing');hint.textContent='Listen…';
     const played=await cue(key);
     if(!live()||phase!=='name'||turn!==seq)return;
     b.classList.remove('im-playing');
     if(!played){hint.textContent='Tap the name to hear it again.';return}
     b.classList.add('im-heard');b.setAttribute('aria-label','Replay or drag '+line(key));arm(b);
     hint.textContent='Drag the name or tap the picture.';
    };
    b.onpointerdown=e=>{
     if(phase!=='name'||!e.isPrimary||e.button!==0||drag)return;
     suppress=false;if(!b.classList.contains('im-heard'))return;
     drag={button:b,id:e.pointerId,x:e.clientX,y:e.clientY,ghost:null};b.setPointerCapture(e.pointerId)
    };
    b.onpointermove=e=>{
     if(drag?.button!==b||drag.id!==e.pointerId)return;
     if(!drag.ghost){
      if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
      ++seq;suppress=true;quiet();arm(b);cue(key,false);
      const ghost=drag.ghost=document.createElement('div');
      ghost.className='choice cv-ghost im-ghost';ghost.textContent=line(key);
      ghost.setAttribute('aria-hidden','true');root.append(ghost);
     }
     drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';card.classList.toggle('im-over',inside(e));
    };
    b.onpointerup=e=>{
     if(drag?.button!==b||drag.id!==e.pointerId)return;
     const moved=!!drag.ghost;resetDrag();
     if(moved){e.preventDefault();if(inside(e))place(b)}
    };
    b.onpointercancel=b.onlostpointercapture=e=>{if(drag?.button===b&&drag.id===e.pointerId)resetDrag()};
   }
   arm(null);chips[0].focus({preventScroll:true});cue(prompt);
  }
  row.querySelectorAll('[data-truth]').forEach(b=>b.onclick=()=>{
   if(phase!=='judge')return;
   if((b.dataset.truth==='yes')!==same){retry();return}
   nameRound();
  });
 }
 render()
};

games.vanish = g => {
 const {root,pic,url,cue,say,line,progress,win,shuffle,later,tone,feedback,icon,active}=g;
 const items=[['8/c4',1233],['2/c18',235],hasClip('8/c48')?['8/c48',1227]:['2/c13',227],['2/c16',229],['2/c17',233]];
 let round=0,rack=[],timer;
 function show(){
  const choices=shuffle(rack), n=rack.length;
  progress(round+1,3);
  $('direction').textContent=line('intro');
  quiet();cue('intro',hasClip('intro'));
  let left=10,paused=false,phase='watch';
  const stars=count=>[0,1,2].map(i=>`<i class="${i<count?'cv-earned':''}">${icon('star')}</i>`).join('');
  root.innerHTML=`<section class="cv-box" style="--cv-scene:url('${url(1224)}');--cv-n:${n}">
   <div class="cv-stage"><div class="cv-display"><span class="cv-dot"></span> <span id="cv-label">Office camera</span><span class="cv-count">10</span></div>
   <div class="cv-streak" aria-hidden="true">${stars(round)}</div>
   <div class="cv-desk"><div class="cv-rack">${rack.map((id,p)=>`<button aria-label="${hasClip(items[id][0])?'Hear':'Show'} object ${p+1}" data-object="${id}" class="cv-piece cv-p${id}">${pic(items[id][1],'')}<span>${icon(hasClip(items[id][0])?'sound':'eye')}</span></button>`).join('')}</div></div></div>
   <div class="cv-track"><div></div></div>
   <div class="cv-console">
    <div class="cv-controls"><b id="cv-name" aria-live="polite">Pay attention.</b><button class="action light" id="cv-pause">${icon('pause')} Pause</button><button class="action" id="cv-hide">I’m ready ${icon('arrow')}</button></div>
   </div></section>`;
  const q=s=>root.querySelector(s), display=q('.cv-count'),track=q('.cv-track div'),out=q('.cv-console'),stage=q('.cv-stage');
  root.querySelectorAll('.cv-piece').forEach(b=>b.onclick=()=>{
   if(phase!=='watch')return;
   const key=items[+b.dataset.object][0];
   q('#cv-name').textContent=line(key);
   cue(key,false);say(key);
  });
  const advance=()=>{
   if(phase!=='watch'||paused)return;
   display.textContent=String(--left).padStart(2,'0');track.style.width=(left*10)+'%';
   if(!left)hide();else timer=later(advance,1000);
  };
  timer=later(advance,1000);
  const hold=q('#cv-pause');
  hold.onclick=()=>{
   paused=!paused;clearTimeout(timer);
   hold.innerHTML=paused?icon('play')+' Resume':icon('pause')+' Pause';
   if(!paused)timer=later(advance,1000);
  };
  q('#cv-hide').onclick=hide;
  function hide(){
   if(phase!=='watch')return;
   phase='veil';clearTimeout(timer);tone('tick');
   display.textContent='?';track.style.width='0';q('#cv-label').textContent='One is missing';
   stage.classList.add('cv-covered');out.innerHTML='<strong>What goes away?</strong>';
   root.querySelectorAll('.cv-piece').forEach(b=>b.disabled=true);
   const missing=q('[data-object="'+round+'"]');
   later(()=>{
    root.querySelectorAll('.cv-piece').forEach(b=>{b.querySelector('span').hidden=true;b.setAttribute('aria-label',line(items[+b.dataset.object][0]))});
    missing.classList.add('cv-gone');missing.setAttribute('aria-label','Missing object');
    stage.classList.remove('cv-covered');
    $('direction').textContent='Tap a word. Listen. Drag it to the question mark.';
    out.innerHTML=`<div class="cv-question"><strong>What goes away?</strong><button class="cv-again">${icon('eye')} Look again</button></div><div class="cv-answers">${choices.map(i=>`<button class="choice" data-answer="${i}">${icon('sound')}${line(items[i][0])}</button>`).join('')}</div><div id="cv-hint" role="status">Tap a word to hear it.</div>`;
    phase='answer';
    const hint=q('#cv-hint'),answers=[...out.querySelectorAll('[data-answer]')];
    let preview=0,last=null,drag=null;
    missing.disabled=false;
    missing.setAttribute('aria-label','Missing object. Listen to a word first.');
    missing.setAttribute('aria-describedby','cv-hint');
    const inside=e=>{
     const r=missing.getBoundingClientRect();
     return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
    };
    function clearDrag(){
     drag?.ghost?.remove();
     drag?.button.classList.remove('cv-moving');
     drag=null;missing.classList.remove('cv-over');
    }
    function arm(b){
     last=b;
     const label=b?line(items[+b.dataset.answer][0]):'';
     missing.classList.toggle('cv-ready',!!b);
     missing.setAttribute('aria-label',b?'Place '+label+' here':'Missing object. Listen to a word first.');
    }
    q('.cv-again').onclick=()=>{phase='done';clearDrag();show()};
    missing.onclick=()=>{
     if(phase!=='answer'||drag)return;
     if(last)place(last);else hint.textContent='Listen to a word first.';
    };
    answers.forEach(b=>{
     const id=+b.dataset.answer,key=items[id][0];
     let suppress=false;
     b.setAttribute('aria-label','Listen to '+line(key));
     b.setAttribute('aria-describedby','cv-hint');
     b.onclick=async e=>{
      if(phase!=='answer'||drag||(suppress&&e.detail!==0))return;
      const turn=++preview;
      arm(null);
      answers.forEach(a=>a.classList.remove('cv-playing','cv-wrong'));
      b.classList.add('cv-playing');
      hint.textContent='Listen…';
      cue(key,false);
      const played=await say(key);
      if(!active()||phase!=='answer'||turn!==preview)return;
      b.classList.remove('cv-playing');
      if(!played){hint.textContent='Tap the word to hear it again.';return}
      b.classList.add('cv-heard');
      b.setAttribute('aria-label','Replay or drag '+line(key));
      arm(b);
      hint.textContent='Drag “'+line(key)+'” or tap the question mark.';
     };
     b.onpointerdown=e=>{
      if(phase!=='answer'||!e.isPrimary||e.button!==0||drag)return;
      suppress=false;
      if(!b.classList.contains('cv-heard'))return;
      drag={button:b,id:e.pointerId,x:e.clientX,y:e.clientY,ghost:null};
      b.setPointerCapture(e.pointerId);
     };
     b.onpointermove=e=>{
      if(drag?.button!==b||e.pointerId!==drag.id)return;
      if(!drag.ghost){
       if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
       suppress=true;
       ++preview;quiet();
       answers.forEach(a=>a.classList.remove('cv-playing','cv-wrong'));
       arm(b);cue(key,false);
       b.classList.add('cv-moving');
       const ghost=drag.ghost=document.createElement('div');
       ghost.className='choice cv-ghost';ghost.textContent=line(key);
       ghost.setAttribute('aria-hidden','true');root.append(ghost);
       hint.textContent='Drop the word on the question mark.';
      }
      drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
      missing.classList.toggle('cv-over',inside(e));
     };
     b.onpointerup=e=>{
      if(drag?.button!==b||e.pointerId!==drag.id)return;
      const moved=!!drag.ghost;
      clearDrag();
      if(!moved)return;
      e.preventDefault();
      if(inside(e))place(b);else hint.textContent='Drag the word to the question mark.';
     };
     b.onpointercancel=b.onlostpointercapture=e=>{
      if(drag?.button===b&&e.pointerId===drag.id)clearDrag();
     };
    });
    function place(b){
     if(phase!=='answer'||!b.classList.contains('cv-heard'))return;
     ++preview;arm(null);
     const id=+b.dataset.answer,key=items[id][0];
     if(id!==round){
      tone('no');b.classList.add('cv-wrong');hint.textContent='Try again. Listen to another word.';
      say('8/again');return;
     }
     missing.disabled=true;missing.removeAttribute('aria-describedby');
     $('direction').textContent=line('intro');
     phase='solved';tone('ok');
     missing.classList.remove('cv-gone');missing.classList.add('cv-found');missing.setAttribute('aria-label',line(key));
     q('#cv-label').textContent='Found it!';display.innerHTML=icon('tick');track.style.width='100%';
     q('.cv-streak').innerHTML=stars(round+1);
     const praise=round===1?'8/done':'8/good';
     out.innerHTML=`<div class="cv-controls cv-success">
      <div class="cv-reward" role="status">
       <div class="cv-gold" aria-hidden="true">${icon('star')}${Array.from({length:8},(_,i)=>'<i style="--ray:'+i*45+'deg"></i>').join('')}</div>
       <div><strong>${line(praise)}</strong><span>${line(key)}</span></div>
      </div>
      <button class="action">${round===2?'Finish':'Next'} ${icon('arrow')}</button>
     </div>`;
     const next=q('.cv-controls button');
     next.onclick=()=>{
      if(phase!=='solved')return;
      phase='done';quiet();
      if(round===2){win(key);return}
      round++;start();
     };
     next.focus({preventScroll:true});
     cue(hasClip(key)?key:praise,false);
     say(praise).then(played=>{
      if(played&&active()&&phase==='solved'&&next.isConnected&&hasClip(key))say(key);
     });
    }
    q('.cv-answers button').focus({preventScroll:true});
   },550);
  }
 }
 function start(){
  rack=shuffle(round===0?[0,1,2,3]:round===1?[1,2,3,4]:[0,1,2,3,4]);show();
 }
 start();
};

games.sleuth = g => {
 const {root,pic,icon,cue,line,shuffle,progress,win,tone,feedback}=g;
 const cast=[
  ['Ms Lopez',1257,'8/s20','8/c17','8/c16'],
  ['Ahmed',44,'3/c33','3/c47','1/c4'],
  ['Ms Lee',1295,'8/c40','8/c36','8/c34'],
  ['Noura',52],['Ms Jackson',1135]
 ];
 let n=0;
 function start(){
  const info=cast[n],people=shuffle([0,1,2,n===1?3:4]),crossed=new Set();
  let clue=0,solved=false;
  progress(n+1,3);
  root.innerHTML=`<div class="cd-board">
   <aside class="cd-recorder">
    <div class="cd-case"><b>Case 0${n+1}</b><span>Who is it?</span></div>
    <div class="cd-tape"><button aria-label="Play this clue" class="cd-repeat">${icon('sound')}</button><div class="cd-wave" aria-hidden="true">${Array.from({length:30},(_,i)=>`<i style="height:${20+70*Math.abs(Math.sin(i*3.65)*Math.sin(i*1.86))}%;animation-delay:-${i*.1}s"></i>`).join('')}</div></div>
    <div class="cd-words" aria-live="polite"></div>
    <div class="cd-navigation"><button class="cd-back" aria-label="Previous clue">${icon('back')}</button><span></span><button class="cd-next">Next clue ${icon('arrow')}</button></div>
   </aside>
   <div class="cd-files">${people.map(i=>`<button data-id="${i}" aria-pressed="false" class="cd-file cd-i${i}"><span class="cd-photo">${pic(cast[i][1],'')}</span><span class="cd-name">${cast[i][0]}</span><i aria-hidden="true"></i></button>`).join('')}</div>
   <div class="cd-footer"><button class="cd-undo">${icon('reset')} Clear</button><div aria-live="polite">Cross out three people.</div><button class="action" disabled>Check ${icon('tick')}</button></div>
  </div>`;
  const q=s=>root.querySelector(s),notice=q('.cd-footer div'),check=q('.cd-footer .action'),choices=root.querySelectorAll('.cd-file'),prev=q('.cd-back'),next=q('.cd-next');
  function hear(){
   const k=info[clue+2];cue(k);
   const wave=q('.cd-wave');wave.classList.remove('cd-playing');void wave.offsetWidth;wave.classList.add('cd-playing');
   q('.cd-words').textContent='“'+line(k).replace(/\.$/,'')+'.”';
   prev.disabled=clue===0; next.disabled=clue===2; q('.cd-navigation span').textContent='Clue '+(clue+1)+' / 3';
  }
  prev.onclick=()=>{if(clue){clue--;hear()}};
  next.onclick=()=>{if(clue<2){clue++;hear()}};
  q('.cd-repeat').onclick=hear;
  function count(){
   const left=people.filter(i=>!crossed.has(i));check.disabled=left.length!==1;
   notice.textContent=left.length===1?'Is it '+cast[left[0]][0]+'?':'Cross out '+(left.length-1)+' more.';
   choices.forEach(b=>b.setAttribute('aria-pressed',String(crossed.has(+b.dataset.id))));
  }
  choices.forEach(b=>b.onclick=()=>{
   if(solved)return;
   const i=+b.dataset.id;
   if(crossed.has(i))crossed.delete(i);
   else if(crossed.size===3){feedback('Leave one person.',false);return}
   else crossed.add(i);
   tone('tick');count();
  });
  q('.cd-undo').onclick=()=>{crossed.clear();count()};
  check.onclick=()=>{
   if(solved||crossed.size!==3)return;
   if(crossed.has(n)&&clue===0){feedback('One more clue!',true);clue++;hear();return}
   if(crossed.has(n)){tone('no');crossed.clear();count();feedback('Listen to the next clue.',false);clue=(clue+1)%3;hear();return}
   solved=true;tone('ok');clue=2;hear();q('.cd-navigation').style.visibility='hidden';
   choices.forEach(b=>b.disabled=true);
   q('[data-id="'+n+'"]').classList.add('cd-got');
   q('.cd-footer').innerHTML=`<strong>Case closed! &nbsp; ${info[0]}</strong><button class="action">${n===2?'Finish':'Next case'} ${icon('arrow')}</button>`;
   const button=q('.cd-footer .action');button.focus({preventScroll:true});
   button.onclick=()=>{if(n===2){win('8/c36');return} n++;start()};
  };
  if(n===0&&hasClip('undercover')){
   q('.cd-words').textContent='Who is it?';
   prev.disabled=true;next.disabled=false;q('.cd-navigation span').textContent='Clue 1 / 3';
   if(needsDemo()){playDemo(true);return}
   cue('undercover').then(played=>{if(played&&g.active()&&n===0&&clue===0&&!solved&&check.isConnected)hear()});
  }else hear();
 }
 start();
};

games.beat = g => {
 const {root,pic,cue,progress,win,shuffle,later,tone,feedback,icon,line,on,sync,active}=g;
 const actions=[
  ['4/c17',516,'Please stand','Ms Jackson',342],
  ['8/c33',1291,'Come in','Ms Lee',1225],
  ['4/c19',522,'Sit down','Ms Jackson',636],
  ['8/c8',1241,'Here you go','Amara',1224]
 ];
 let i=0,free=matchMedia('(prefers-reduced-motion: reduce)').matches,busy=false,streak=[],captions=false;
 const padOrder=shuffle([0,1,2,3]);
 const $=s=>root.querySelector(s);
 function pattern(){
  const dots=Array.from({length:4},(_,j)=>'<i class="'+(streak[j]?'got-'+streak[j]:'')+'">'+(streak[j]?icon(streak[j]):j+1)+'</i>').join('');
  $('.mv-steps').innerHTML=dots;
 }
 let clock=0,beatMs=620,frame=0;
 function signal(onBeat){
  const track=$('.mv-track');
  if(track.classList.contains('hit')===onBeat)return;
  track.classList.toggle('hit',onBeat);
  $('.mv-goal span').hidden=!onBeat;
  if(!busy){
   $('.mv-prompt').innerHTML=onBeat?(free?'Click a picture.':'Now!'):icon('sound')+' Listen';
   if(onBeat&&!free)tone('tick');
  }
 }
 function anim(t){
  if(!active())return;
  if(!free&&!busy&&!document.hidden&&!pausedForVoice){
   const at=(Math.max(0,t-clock)/beatMs)%4;
   $('.mv-needle').style.left=(at*25)+'%';
   signal(Math.abs(at-3)<=.48);
  }
  frame=requestAnimationFrame(anim);
 }
 sync(()=>cancelAnimationFrame(frame));
 root.innerHTML='<section class="mv-beat"><div class="mv-stage"><div class="mv-band"></div><div class="mv-audio"><div class="mv-cap"><div class="mv-steps" aria-hidden="true"></div><button class="mv-min mv-free"></button></div><div class="mv-prompt"></div><div class="mv-track" aria-hidden="true"><div class="mv-meter">'+Array.from({length:49},(_,n)=>'<i style="height:'+(10+Math.round(40*Math.abs(Math.sin(n*.68)*Math.cos(n*.15))))+'%"></i>').join('')+'</div><div class="mv-goal"><span hidden>'+icon('star')+'</span></div><div class="mv-needle">♪</div></div></div></div><div class="mv-pads">'+padOrder.map((n,j)=>'<button data-mv-pad="'+n+'" style="--c:'+['#55e7cd','#ff9479','#ffd147','#99caff'][j]+'" aria-label="'+(j+1)+' · '+actions[n][2]+'">'+pic(actions[n][1],'','mv-pic')+'<span class="mv-pkey">'+(j+1)+'</span><span class="mv-name">'+actions[n][2]+'</span></button>').join('')+'</div><div class="mv-beatfoot"><button class="mv-min mv-words">'+icon('eye')+' Show words</button></div></section>';
 function speed(){
  $('.mv-free').innerHTML=free?icon('play')+' Play the beat':icon('pause')+' Free play';
  $('.mv-free').setAttribute('aria-pressed',String(free));
  $('.mv-beat').classList.toggle('mv-calm',free);
  clock=performance.now();
  $('.mv-needle').style.left='0%';
  signal(!busy&&free);
 }
 $('.mv-free').onclick=()=>{free=!free;speed()};
 $('.mv-words').onclick=()=>{
  captions=!captions;
  $('.mv-pads').classList.toggle('mv-reveal',captions);
  $('.mv-words').innerHTML=icon('eye')+(captions?' Hide words':' Show words');
 };
 function round(){
  busy=false;
  root.querySelectorAll('[data-mv-pad]').forEach(b=>b.disabled=false);
  const a=actions[i];
  $('.mv-band').innerHTML=pic(a[4],'','')+'<span>'+a[3]+'</span>';
  $('.mv-prompt').innerHTML=icon('sound')+' Listen';
  root.querySelectorAll('[data-mv-pad]').forEach(b=>b.classList.remove('mv-right','mv-oops'));
  pattern();speed();progress(i+1,4);cue(a[0]);
 }
 // A short aerial light show. Each aircraft has a separate launch point,
 // curved flight path and ending position in a staggered LED formation.
 async function reward(){
  const stage=document.createElement('div');
  stage.className='mv-show';
  stage.setAttribute('role','status');
  stage.innerHTML='<canvas class="mv-drones" aria-hidden="true"></canvas><strong>Well done!</strong>';
  root.appendChild(stage);
  const sound=g.say('beatReward');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d');
  const controls=[...document.querySelectorAll('#listen,#speak,.mv-beat button')].map(b=>[b,b.disabled]);
  controls.forEach(([b])=>b.disabled=true);
  let raf=0,done=false;
  function close(){
   if(done)return;
   done=true;cancelAnimationFrame(raf);
   window.removeEventListener('resize',size);
   stage.remove();controls.forEach(([b,was])=>b.disabled=was);
  }
  sync(close);
  const random=(a,b)=>a+Math.random()*(b-a),clamp=x=>Math.max(0,Math.min(1,x));
  const flecks=Array.from({length:124},()=>[Math.random(),Math.random(),random(.4,1.75),random(0,6.28)]);
  const start=performance.now();
  const path=[[-.412,-.015],[-.143,.243],[.418,-.295]];
  let w,h,scale,cy,cx,fleet=[];
  function size(){
   const header=Math.max(0,document.querySelector('.toolbar')?.getBoundingClientRect().bottom||0);
   stage.style.top=(header<innerHeight*.34?header:0)+'px';
   w=stage.clientWidth;h=stage.clientHeight;cx=w/2;cy=h*.425;
   const ratio=Math.min(devicePixelRatio||1,1.5);
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
   ctx.setTransform(ratio,0,0,ratio,0,0);
   scale=Math.min(w*.86,h*1.02,1120);
   const unit=scale<460?.039:.032;
   fleet=[];
   for(let row=-15;row<=14;row++){
    for(let col=-19;col<=19;col++){
     const x=(col+(row%2)*.5)*unit,y=row*unit*.866;
     let d=10;
     for(let k=0;k<2;k++){
      const [ax,ay]=path[k],[bx,by]=path[k+1],dx=bx-ax,dy=by-ay;
      const u=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy));
      d=Math.min(d,Math.hypot(x-ax-u*dx,y-ay-u*dy));
     }
     if(d>.076)continue;
     const edge=Math.floor(Math.random()*4);
     const sx=edge===0?-.11:edge===1?1.11:random(-.1,1.1);
     const sy=edge===2?-.13:edge===3?1.13:random(0,1);
     const a=sx*w,b=sy*h,targetX=cx+x*scale,targetY=cy+y*scale;
     const bend=random(-.4,.4)*Math.min(w,h),angle=Math.atan2(targetY-b,targetX-a);
     fleet.push({a,b,x:targetX,y:targetY,
      bx:a+(targetX-a)*.37-Math.sin(angle)*bend,by:b+(targetY-b)*.37+Math.cos(angle)*bend,
      t:random(0,.34),flight:random(.86,1.14),phase:random(0,6.28),r:unit*scale*.46,
      tint:random(0,1),depth:random(.79,1.3)});
    }
   }
   if(reduced)draw(2.12);
  }
  const glow=document.createElement('canvas');glow.width=glow.height=96;
  const buffer=glow.getContext('2d'),light=buffer.createRadialGradient(48,48,0,48,48,48);
  light.addColorStop(0,'#aeffcd');light.addColorStop(.18,'#27ff93c5');light.addColorStop(.46,'#00eb693f');light.addColorStop(1,'#00e06700');
  buffer.fillStyle=light;buffer.fillRect(0,0,96,96);
  function position(d,t){
   const p=clamp((t-d.t)/d.flight),k=p*(2-p),m=1-k;
   return [d.a*m*m+2*d.bx*k*m+d.x*k*k,d.b*m*m+2*d.by*k*m+d.y*k*k];
  }
  function draw(s){
   ctx.clearRect(0,0,w,h);
   ctx.fillStyle='#b6fff1';
   for(const [x,y,r,p] of flecks){
    ctx.globalAlpha=.29+.2*Math.sin(s*1.8+p);ctx.beginPath();ctx.arc(x*w,y*h,r,0,Math.PI*2);ctx.fill();
   }
   ctx.globalAlpha=1;
   const lightUp=clamp((s-1.07)/.48);
   if(lightUp>0){
    ctx.lineCap=ctx.lineJoin='round';
    ctx.beginPath();path.forEach(([x,y],i)=>i?ctx.lineTo(cx+x*scale,cy+y*scale):ctx.moveTo(cx+x*scale,cy+y*scale));
    ctx.lineWidth=scale*.154;ctx.strokeStyle='rgba(0,227,99,'+lightUp*.26+')';
    ctx.shadowColor='#00ff84';ctx.shadowBlur=32;ctx.stroke();ctx.shadowBlur=0;
   }
   if(s<1.75){
    for(const d of fleet){
     if(s<d.t||s>d.t+d.flight+.14)continue;
     const [x,y]=position(d,s),[a,b]=position(d,s-.106);
     if(Math.hypot(x-a,y-b)<1)continue;
     const trail=ctx.createLinearGradient(a,b,x,y);
     trail.addColorStop(0,'#00ffdf00');trail.addColorStop(1,d.tint>.45?'#8affdfa6':'#b5f9ff99');
     ctx.strokeStyle=trail;ctx.lineWidth=Math.max(1,d.r*.20);ctx.beginPath();ctx.moveTo(a,b);
     const [mx,my]=position(d,s-.053);ctx.quadraticCurveTo(2*mx-(x+a)/2,2*my-(y+b)/2,x,y);ctx.stroke();
    }
   }
   for(const d of fleet){
    if(s<d.t)continue;
    const [x,y]=position(d,s);
    const p=clamp((s-d.t)/d.flight);
    const r=d.r*(1+(1-p)*d.depth*.9);
    const sweep=reduced?0:Math.max(0,1-Math.abs((s-1.44)*1.4-(x-cx)/scale-.52)*6);
    const shine=.87+.11*Math.sin(d.phase+s*4)+sweep*.27;
    const size=r*(5.5+sweep*2);
    ctx.save();ctx.translate(x,y);
    ctx.globalAlpha=Math.min(1,shine);
    ctx.drawImage(glow,-size/2,-size/2,size,size);
    // The nearest drones bank on entry, then flatten into the check mark.
    ctx.rotate((1-p)*(d.a<cx?.25:-.25));
    ctx.lineWidth=Math.max(1,r*.16);ctx.strokeStyle='#08394e';
    ctx.beginPath();ctx.moveTo(-r*.68,-r*.32);ctx.lineTo(0,r*.05);ctx.lineTo(r*.68,-r*.32);ctx.stroke();
    ctx.fillStyle='#0c3247';ctx.beginPath();ctx.ellipse(0,0,r*.53,r*.29,0,0,Math.PI*2);ctx.fill();
    for(const side of [-1,1]){
     ctx.fillStyle=p<.68?'#d1f7ff':'#66ffb0';
     ctx.beginPath();ctx.ellipse(r*.62*side,-r*.41,r*(.32+.14*Math.sin(s*34+d.phase)),Math.max(.55,r*.084),0,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle=p<.59&&d.tint>.5?'#77f5ff':'#16ff81';ctx.beginPath();ctx.arc(0,r*.15,r*.51,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=sweep>.2?'#fff':d.tint>.58?'#aeffad':'#dbffed';ctx.beginPath();ctx.arc(0,r*.13,r*(.29+sweep*.12),0,Math.PI*2);ctx.fill();
    ctx.restore();
   }
   if(s>=1.32)stage.classList.add('mv-formed');
  }
  function fly(t){
   if(done||!active())return;
   draw((t-start)/1000);raf=requestAnimationFrame(fly);
  }
  size();window.addEventListener('resize',size);
  if(!reduced)raf=requestAnimationFrame(fly);
  await Promise.all([sound,new Promise(resolve=>later(resolve,2660))]);
  if(!active())return;
  stage.classList.add('mv-show-out');
  later(()=>{close();if(++i===4)win('8/c8');else round()},reduced?0:250);
 }
 function tap(n){
  if(busy||!active())return;
  const btn=$('[data-mv-pad="'+n+'"]');
  if(n!==i){
   feedback('Listen again.',false);tone('no');btn.classList.add('mv-oops');
   const turn=i;
   later(()=>{btn.classList.remove('mv-oops');if(turn===i&&!busy)cue(actions[i][0])},300);
   return
  }
  busy=true;
  const star=!free&&$('.mv-track').classList.contains('hit');
  signal(false);
  streak.push(star?'star':'tick');pattern();
  $('.mv-prompt').innerHTML=icon(star?'star':'tick')+' '+line(actions[n][0]);
  btn.classList.add('mv-right');tone(star?'bell':'ok');
  void reward();
 }
 root.querySelectorAll('[data-mv-pad]').forEach(b=>b.onclick=()=>tap(+b.dataset.mvPad));
 on(document,'keydown',e=>{
  if(!busy&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!document.querySelector('dialog[open], [aria-modal="true"]:not([hidden])')&&/^[1-4]$/.test(e.key)&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))tap(padOrder[+e.key-1]);
 });
 function begin(){
  if(!active())return;
  if(document.hidden||pausedForVoice||localAudio||document.querySelector('dialog[open],#langOut:not([hidden])')){
   later(begin,140);return;
  }
  round();frame=requestAnimationFrame(anim);
 }
 if(hasClip('beatIntro')){
  busy=true;
  root.querySelectorAll('[data-mv-pad]').forEach(b=>b.disabled=true);
  $('.mv-band').innerHTML=pic(actions[0][4])+'<span>Beat the Bell</span>';
  $('.mv-prompt').innerHTML=icon('sound')+' Listen';
  pattern();speed();
  cue('beatIntro').then(()=>later(begin,140));
 }else begin();
};


games.cafe = g => {
 const {root,pic,cue,say,line,progress,win,later,tone,feedback,icon,active}=g;
 const menu=[['u1/water',4203,'Water'],['u1/cookie',4001,'Cookie'],['u1/juice',4000,'Juice'],['u1/apple',4202,'Apple'],['u1/chicken',4200,'Chicken']];
 const orders=[
  ['Yasmin',0,'cafe/canApple',3,'cafe/thanks'],
  ['Mr. Khan',1,'cafe/0',1,'cafe/1'],
  ['Kyle',2,'cafe/2',2,'cafe/3'],
  ['Mr. Glover',3,'cafe/4',4,'cafe/5'],
  ['Yasmin',0,'cafe/canWater',0,'cafe/thanks']
 ];
 let turn=0,selected=-1,busy=false,current=null;
 const listen=()=>{if(!busy)cue(current[2])};
 function next(){
  current=orders[turn];const [name,n,order,want,reply]=current;
  busy=false;selected=-1;
  progress(turn+1,orders.length);
  root.innerHTML=`<section class="cf-restaurant">
   <div class="cf-window"><div class="cf-guest" role="img" aria-label="${name} at Ahmed’s counter" style="--photo:url('${g.url(4961)}');--x:${n%2*100}%;--y:${Math.floor(n/2)*100}%"></div>
    <span class="cf-name">${name}</span>
    <button class="cf-bubble" aria-label="Hear the order again"><span>${line(order)}</span><i>${icon('sound')}</i></button>
    <div class="cf-response" aria-live="polite"></div>
   </div>
   <div class="cf-counter"><div class="cf-menu">${menu.map(([key,img,name],i)=>`<button class="cf-dish" data-food="${i}" aria-label="${name}" aria-pressed="false"><span class="${i===4?'cf-roast':''}">${pic(img,'')}</span><b>${name}</b></button>`).join('')}</div>
    <div class="cf-cash"><div class="cf-tag"><span>LMN Café</span>Ahmed</div><div class="cf-tray" aria-live="polite">Choose an item.</div>
    <button class="cf-serve action" disabled>Serve ${icon('arrow')}</button></div>
    </div>
   </section>`;
  const q=s=>root.querySelector(s),talk=q('.cf-bubble'),serve=q('.cf-serve'),tray=q('.cf-tray'),answer=q('.cf-response'),dishes=[...root.querySelectorAll('[data-food]')];
  talk.onclick=listen;
  function update(){
   dishes.forEach((b,n)=>b.setAttribute('aria-pressed',selected===n));
   serve.disabled=selected<0||busy;
   tray.textContent=selected<0?'Choose an item.':menu[selected][2];
  }
  dishes.forEach((b,n)=>b.onclick=()=>{
   if(busy)return;
   answer.innerHTML='';answer.className='cf-response';
   selected=selected===n?-1:n;
   if(selected!==-1)say(menu[n][0]);else tone('tick');
   update();
  });
  serve.onclick=()=>{
   if(busy||selected<0)return;
   const pick=selected;
   busy=true;quiet();serve.disabled=talk.disabled=true;dishes.forEach(b=>b.disabled=true);
   const source=dishes[pick].querySelector('span'),card=q('.cf-restaurant'),dest=card.getBoundingClientRect(),r=source.getBoundingClientRect(),dish=source.cloneNode(true);
   dish.classList.add('cf-handout');
   Object.assign(dish.style,{left:(r.left-dest.left)+'px',top:(r.top-dest.top)+'px',width:r.width+'px',height:r.height+'px'});
   card.append(dish);
   const dx=.27*dest.width-(r.left-dest.left+r.width/2),dy=q('.cf-window').clientHeight*.86-(r.top-dest.top+r.height/2);
   const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const duration=reduce?0:530;
   dish.animate([{transform:'translate(0,0) scale(1)'},{transform:'translate('+dx*.45+'px,'+(dy*.48-13)+'px) scale(1.21)'},{transform:'translate('+dx+'px,'+dy+'px) scale(.87)'}],{duration,easing:'ease-in-out',fill:'forwards'});
   dishes[pick].classList.add('cf-away');
   later(()=>{
    if(pick!==want){
     answer.classList.add('cf-no');answer.innerHTML=icon('close')+' Check the order.';tone('no');
     later(()=>{dish.remove();dishes[pick].classList.remove('cf-away');busy=false;selected=-1;talk.disabled=false;dishes.forEach(b=>b.disabled=false);update();listen();dishes[pick].focus({preventScroll:true})},510);return
    }
    tone('ok');answer.classList.add('cf-yes');answer.innerHTML=icon('tick')+' Correct!';
    tray.textContent='Order served';talk.classList.add('cf-yay');talk.querySelector('span').textContent=line(reply);
    talk.disabled=false;talk.setAttribute('aria-label','Hear the reply');talk.onclick=()=>say(reply);
    cue(reply).then(()=>{if(active())later(()=>{if(++turn===orders.length)win(reply);else next()},1050)})
   },duration+35)
  };
  if(turn===0){busy=true;cue('cafeIntro').then(()=>{if(active())later(()=>{busy=false;listen()},50)})}else listen();
 }
 next()
};

games.express = g => {
 const {root,pic,cue,progress,win,shuffle,later,tone,feedback,icon,line,sync,active}=g;
 const items=[
  ['8/c5',1233,'Paper','Amara',1237],
  ['2/c13',227,'Backpack','Ahmed',44],
  ['2/c17',233,'Shoes','Ms Jackson',102],
  ['8/c48',1227,'Medal','Ms Lee',1295],
  ['2/c18',235,'Water bottle'],
  ['2/c16',229,'Lunch']
 ];
 const $=s=>root.querySelector(s);
 let round=0,held=true,busy=false,job=0;
 let belt=shuffle([0,1,2,3,4,5]);
 const claw=window.LMNClaw;
 root.innerHTML='<section class="mv-express prize-machine"><div class="prize-marquee" aria-hidden="true">GRAB IT!</div><div class="mv-request"><div class="mv-caller"></div><button class="mv-hear"></button><button class="mv-min mv-hold prize-hold"></button></div><div class="mv-factory"><div class="mv-window prize-window">'+claw.rail+'<div class="mv-items"></div></div><div class="mv-rollers"></div></div><div class="mv-excontrols prize-controls">'+claw.joystick('<button class="action light mv-left" aria-label="Move prizes left">←</button>','<button class="action light mv-rightway" aria-label="Move prizes right">→</button>')+'<button class="action mv-grab prize-grab">Grab!</button></div><div class="mv-boxes"></div></section>';
 function boxes(){
  $('.mv-boxes').innerHTML=items.slice(0,4).map((it,n)=>n<round?'<span class="packed">'+pic(it[1],it[2],'')+icon('tick')+'</span>':'<span>'+(n+1)+'</span>').join('')
 }
 function render(dir){
  const strip=$('.mv-items');
  strip.innerHTML=belt.slice(0,5).map((id,n)=>'<div class="mv-box mv-box'+id+(n===2?' center prize-center':'')+'">'+pic(items[id][1],items[id][2],'')+'</div>').join('');
  if(dir&&!matchMedia('(prefers-reduced-motion: reduce)').matches)strip.animate([{transform:'translateX('+(dir*20)+'%)'},{transform:'translateX(0)'}],{duration:310,easing:'ease-out'});
  $('.mv-grab').setAttribute('aria-label','Grab '+items[belt[2]][2]);
 }
 function schedule(){
  clearTimeout(job);
  if(!held&&!busy)job=later(()=>advance(1,false),3250)
 }
 sync(()=>clearTimeout(job));
 function toggle(){
  $('.mv-hold').innerHTML=held?icon('play')+' Run':icon('pause')+' Stop';
  $('.mv-hold').setAttribute('aria-pressed',String(held));
  $('.mv-express').classList.toggle('mv-still',held);
  schedule()
 }
 function advance(dir,manual){
  if(busy||!active())return;
  if(manual){held=true;toggle();claw.nudge(root,-dir)}
  if(dir>0)belt.push(belt.shift());else belt.unshift(belt.pop());
  render(dir);schedule()
 }
 function start(){
  busy=false;
  if(belt[2]===round)belt.unshift(belt.pop());
  const it=items[round];
  progress(round+1,4);
  $('.prize-window').classList.remove('prize-hit','prize-miss');
  $('.mv-caller').innerHTML=pic(it[4],'','')+'<b>'+it[3]+'</b>';
  $('.mv-hear').innerHTML=hasClip(it[0])?icon('sound')+' <span>Listen</span>':icon('eye')+' <span>'+line(it[0])+'</span>';
  $('.mv-hear').setAttribute('aria-label',hasClip(it[0])?'Listen to '+it[3]:line(it[0]));
  $('.mv-hear').disabled=!hasClip(it[0]);
  $('.mv-hear').onclick=()=>{if(!busy&&hasClip(it[0]))cue(it[0])};
  $('.mv-grab').textContent='Grab!';
  boxes();render(0);
  if(round===0&&hasClip('grabIntro')){
   busy=true;toggle();
   const controls=[...root.querySelectorAll('.mv-request button,.mv-express .mv-left,.mv-express .mv-rightway,.mv-express .mv-grab')];
   controls.forEach(b=>b.disabled=true);
   cue('grabIntro').then(()=>{
    if(!active())return;
    later(()=>{
     busy=false;controls.forEach(b=>b.disabled=false);toggle();
     cue(it[0]);
    },160)
   });
  }else{toggle();cue(it[0])}
 }
 claw.bind(root,dir=>advance(dir,true));
 $('.mv-left').onclick=()=>advance(1,true);
 $('.mv-rightway').onclick=()=>advance(-1,true);
 $('.mv-hold').onclick=()=>{if(!busy){held=!held;toggle()}};
 $('.mv-grab').onclick=()=>{
  if(busy)return;
  clearTimeout(job);
  const correct=belt[2]===round;
  busy=true;if(!correct)held=true;claw.drop(root,correct);
  later(()=>{
   if(!active())return;
   if(!correct){tone('no');feedback('Try the arrows.',false);$('.prize-window').classList.remove('prize-miss');busy=false;toggle();return;}
   tone('ok');$('.mv-grab').innerHTML=icon('tick')+' '+items[round][2];
   if(hasClip(items[round][0]))$('.mv-hear').innerHTML=icon('sound')+' <span>'+line(items[round][0])+'</span>';
   later(()=>{round++;boxes();if(round===4)win('8/s49');else start()},260);
  },matchMedia('(prefers-reduced-motion: reduce)').matches?100:1100);

 };
 start();
};

games.escape = g => {
 const {root,pic,line,cue,progress,win,shuffle,later,tone,feedback,icon}=g;
 let level=0,busy=false;
 const clues=['5/s26','8/c17','8/s49'];
 const objects=[
  [['screen',69,41,'Computer'],['paper',51,68,'Paper'],['cup',73,84,'Cup']],
  [['lopez',87,39,'Ms. Lopez'],['amara',23,27,'Amara'],['ahmed',53,17,'Ahmed']]
 ];
 root.innerHTML=`<section class="qe-case qe-visual">
 <div class="qe-photo">${pic(1224,'At the office counter','qe-office')}<div class="qe-find"></div></div>
 <div class="qe-safe">
 <div class="qe-locks">${[1,2,3].map(n=>`<span>${icon('lock')} ${n}</span>`).join('')}</div>
 <div class="qe-dial"></div><div class="qe-panel" aria-live="polite"></div>
 </div></section>`;
 const find=root.querySelector('.qe-find'),dial=root.querySelector('.qe-dial'),panel=root.querySelector('.qe-panel'),locks=[...root.querySelectorAll('.qe-locks span')];
 function pass(){
  busy=true;tone('ok');
  locks[level].className='qe-open';locks[level].innerHTML=icon('check')+' '+(level+1);
  if(level<2){later(()=>{level++;busy=false;render()},650)}
  else{
   root.querySelector('.qe-photo').innerHTML=pic(1227,'Medal','qe-office');
   dial.hidden=true;panel.innerHTML='<h2>Unlocked!</h2><p>'+line('8/s49')+'</p>';cue('8/s49');later(()=>win('8/c48'),2200)
  }
 }
 function render(){
  progress(level+1,3);
  locks[level].className='qe-lit';
  dial.hidden=false;
  dial.innerHTML=`<button aria-label="Hear the clue">${icon('sound')}</button>`;
  dial.firstChild.onclick=()=>cue(clues[level]);
  if(level===0){
   cue('avIntro').then(()=>{if(g.active())later(()=>{if(!busy&&level===0)cue(clues[0])},50)});
  }else cue(clues[level]);
  if(level<2){
   panel.innerHTML=`<small>CLUE 0${level+1}</small><h2>${line(clues[level])}</h2><p>${level===0?'Tap the object.':'Tap the person.'}</p>`;
   find.innerHTML=objects[level].map(([k,x,y,n],i)=>`<button class="qe-hot" data-spot="${k}" aria-label="${n}" style="left:${x}%;top:${y}%"><span>${i+1}</span></button>`).join('');
   find.querySelectorAll('.qe-hot').forEach(b=>b.onclick=()=>{
    if(busy||b.disabled)return;
    if(b.dataset.spot===['paper','lopez'][level]){b.innerHTML=icon('check');b.classList.add('qe-yes');pass()}
    else{b.innerHTML=icon('close');b.disabled=true;tone('no');feedback('Try another spot.',false)}
   })
  }else{
   root.querySelector('.qe-photo').innerHTML=pic(1226,'Ms. Lee gives Ahmed a gift','qe-office');
   const prizes=shuffle([[1233,'Paper'],[227,'Backpack'],[1227,'Medal']]);
   panel.innerHTML=`<small>FINAL LOCK</small><h2>${line(clues[level])}</h2><div class="qe-visual-options">${prizes.map(([id,name])=>`<button class="qe-final-choice" data-prize="${id}" type="button" aria-label="Choose ${name}">${pic(id,name,'')}</button>`).join('')}</div>`;
   panel.querySelectorAll('[data-prize]').forEach(b=>b.onclick=()=>{
    if(busy||b.disabled)return;
    if(Number(b.dataset.prize)===1227){b.classList.add('qe-yes');pass()}
    else{tone('no');b.classList.add('qe-bad');later(()=>b.classList.remove('qe-bad'),480);feedback('Try another picture.',false)}
   })
  }
 }
 render()
};
function grabAward(d){
 const stage=d.querySelector('.stamp');
 stage.innerHTML=`<svg viewBox="0 0 240 148" aria-hidden="true" class="grab-prize">
  <defs>
   <clipPath id="prize-disc"><circle cx="120" cy="93" r="45"/></clipPath>
   <linearGradient id="gr-sky" x2="0" y2="1"><stop stop-color="#61e8eb"/><stop offset="1" stop-color="#086db6"/></linearGradient>
   <linearGradient id="gr-flare"><stop stop-color="white" stop-opacity="0"/><stop offset=".52" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
  </defs>
  <g fill="#ffcf30" class="gr-rays">${Array.from({length:16},(_,i)=>'<path d="M117 35L120 13L123 35Z" transform="rotate('+i*22.5+' 120 93)"/>').join('')}</g>
  <g class="gr-lift" stroke="#0d2546" stroke-width="3" stroke-linejoin="round">
   <path d="M110 38L90 66L108 89H132L150 66L130 38Z" fill="url(#gr-sky)"/>
   <path d="M109 42L95 65L108 82M131 42L145 65L132 82" stroke="#fff" fill="none" stroke-width="2"/>
   <g class="gr-drop">
    <circle cx="120" cy="93" r="48" fill="#dae5ff"/>
    <g clip-path="url(#prize-disc)">
     <image href="${url(1227)}" x="-123" y="-51" width="486" height="271" preserveAspectRatio="none"/>
     <path class="gr-sweep" d="M35 42H63L35 148H7Z" fill="url(#gr-flare)" stroke="none"/>
    </g>
   </g>
  </g>
  <g class="gr-claw" stroke="#0e2143" stroke-width="3.2" stroke-linejoin="round">
   <path d="M113 -50h14v73h-14Z" fill="#8db6cc"/><path d="M118 -45V21" stroke="#fff" stroke-width="2"/>
   <path class="gr-l" d="M111 24L87 45L100 67L103 50L120 35Z" fill="#dcecff"/>
   <path class="gr-r" d="M129 24L153 45L140 67L137 50L120 35Z" fill="#dcecff"/>
   <path d="M104 15H136L142 36H98Z" fill="#ffbe2e"/><circle cx="120" cy="25" r="5" fill="#fff6af"/>
  </g>
 </svg>`;
 d.querySelector('h2').textContent='You got all four!';
 const rain=document.createElement('div');
 rain.setAttribute('aria-hidden','true');rain.className='gr-rain';
 const colours=['#fed04d','#19d9ba','#ff6787','#638ffc','#ae88f7'];
 for(let i=0;i<102;i++){
  const strip=document.createElement('i');
  strip.style.cssText='left:'+Math.random()*100+'%;background:'+colours[i%5]+';--dx:'+(Math.random()*23-11)+'vw;--spin:'+(Math.random()*880-440)+'deg;animation-duration:'+(1.7+Math.random()*1.1)+'s;animation-delay:'+(0.58+Math.random()*1.05)+'s';
  rain.append(strip)
 }
 d.append(rain);playClip(url(5092));
 const timer=setTimeout(()=>rain.remove(),4550);killers.push(()=>{clearTimeout(timer);rain.remove()});
}

// The applause track is mixed by the caller. This layer never intercepts a button.
function audience(d){
 d.classList.add('audience-win');
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.className='audience-art';canvas.setAttribute('aria-hidden','true');d.append(canvas);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const ink='#191f3e',tau=Math.PI*2,rand=(a,b)=>a+Math.random()*(b-a);
 const clamp=x=>Math.max(0,Math.min(1,x));
 const skins=[
  ['#f8b880','#c67355','#ffe8b9'],['#b8734e','#824131','#f2ae7a'],
  ['#ffcea9','#e1896d','#fff1cb'],['#8e503b','#522b2c','#cd8060'],
  ['#dc8c5e','#a85139','#ffd39a'],['#f0aa72','#a85d47','#ffd7ad']
 ];
 const shirts=[['#375cba','#1a3474'],['#fb9641','#b43a23'],['#15c3aa','#196c81'],['#a383fe','#4e3a95'],['#f7ac22','#b06432'],['#3c4a74','#161f49']];
 const colors=['#ffcc23','#f7527a','#2effd1','#6bbdff','#bd95ff','#fffcd2','#ff8444'];
 // Fingertips, thumb and knuckles are a single hand contour, mirrored around the clap.
 const palm=new Path2D('M-18 42L-14 -2 Q-15 -8 -19 -16 Q-24 -26 -23 -44 L-25 -65 C-25 -71 -19 -73 -17 -67 L-14 -51 L-17 -81 C-18 -88 -10 -90 -9 -83 L-5 -57 L-7 -90 C-7 -96 1 -97 2 -90 L4 -58 L5 -84 C5 -91 13 -91 13 -83 L14 -49 L14 -38 Q15 -35 17 -41 Q21 -53 25 -50 Q29 -48 25 -39 L22 -29 Q21 -20 16 -13 Q11 -6 12 0 L17 42Z');
 const shade=new Path2D('M-21 38 L-17 0 L-25 -21 L-28 -67 L-22 -62 L-18 -38 Q-17 -14 -7 -13 Q3 -11 10 -23 Q5 -9 1 -8 L11 -11 L14 9 L17 29 L-8 15 L-10 33Z');
 const shine=new Path2D('M-5 -87 Q-3 -95 0 -87 L0 -78 L-4 -78 Z M7 -81 Q10 -88 12 -80 L11 -73 L7 -73Z M-15 -80 Q-13 -86 -11 -80 L-11 -73 L-14 -73Z M-23 -64 Q-21 -70 -19 -64 L-19 -59 L-22 -59Z M-12 -44 Q-2 -49 10 -41 Q-1 -43 -12 -39Z');
 const creases=new Path2D('M-14 -51L-13 -44 M-5 -57L-4 -48 M4 -58L4 -47 M13 -38Q7 -30 7 -22 M-15 -60L-11 -61 M-4 -68L0 -68 M7 -64L11 -65 M-8 0L0 2');
 const sleeve=new Path2D('M-21 14 L17 10 Q20 12 19 22 L33 144 H-35 L-21 26 Q-24 18 -21 14Z');
 const fold=new Path2D('M-22 14L-12 13L-10 24L1 27L-11 33L-7 89L-27 100Z M17 18L19 28L8 33L14 25Z');
 function paintHand(skin,shirt){
  ctx.fillStyle=skin[0];ctx.fill(palm);ctx.save();ctx.clip(palm);
  ctx.fillStyle=skin[1];ctx.fill(shade);
  ctx.fillStyle=skin[2];ctx.fill(shine);ctx.restore();
  ctx.strokeStyle=ink;ctx.lineWidth=2.25;ctx.stroke(palm);
  ctx.lineWidth=1.15;ctx.strokeStyle=skin[1];ctx.stroke(creases);
  ctx.fillStyle=shirt[0];ctx.fill(sleeve);ctx.fillStyle=shirt[1];ctx.fill(fold);
  ctx.lineWidth=2.5;ctx.strokeStyle=ink;ctx.stroke(sleeve);
  ctx.beginPath();ctx.moveTo(-21,26);ctx.lineTo(18,22);ctx.stroke();
 }
 let width,height,card,crowd=[],paper=[],frame,timeout,stopped=false;
 const launched=performance.now();
 const observer=new ResizeObserver(()=>{if(!stopped&&canvas.isConnected)fit()});
 function clap(person,t){
  const {x,y,s,tilt,delay,skin,shirt,frequency,offset}=person;
  const elapsed=t-delay;if(elapsed<0)return;
  const rise=1-(1-clamp(elapsed/.40))**3,exit=clamp((t-3.87)/.66);
  const motion=elapsed*frequency+offset,phase=motion-Math.floor(motion);
  // Hands spend a short instant together, then separate at the elbow.
  const spread=clamp((Math.sin(phase*Math.PI)-.15)/.85);
  const bounce=Math.sin(t*4+offset*9)*5+spread*5;
  ctx.save();ctx.translate(x,y+s*(bounce+174*(1-rise+exit*exit)));
  ctx.scale(s,s);ctx.rotate(tilt+.036*Math.sin(t*4+offset*15));
  for(const side of [-1,1]){
   ctx.save();ctx.scale(-side,1);
   ctx.translate(-19-spread*20,side*4);ctx.rotate(.075-spread*.39);
   paintHand(skin,shirt);ctx.restore();
  }
  if(phase<.18){
   const amount=phase/.18;
   ctx.strokeStyle='#fff4a8';ctx.lineWidth=3.7;ctx.save();
   ctx.globalAlpha=1-amount;
   for(const a of [-.60,0,.60]){
    ctx.beginPath();
    ctx.moveTo(Math.sin(a)*(13+amount*15),-94-Math.cos(a)*(13+amount*15));
    ctx.lineTo(Math.sin(a)*34,-94-Math.cos(a)*34);ctx.stroke();
   }
   ctx.restore();
  }
  ctx.restore();
 }
 function confetti(p,t){
  const age=t-p.start;if(age<0)return;
  const dist=(1-Math.exp(-1.46*age))/1.46;
  const x=p.x+p.vx*dist+Math.sin(p.phase+age*6)*12;
  const y=p.y+p.vy*dist+height*.21*age*age;
  if(x<-20||x>width+20||y>height+20||y<-20)return;
  ctx.save();ctx.translate(x,y);ctx.rotate(p.phase+p.spin*age);
  ctx.scale(p.size*(.25+.75*Math.abs(Math.sin(age*8+p.phase))),p.size);
  ctx.fillStyle=p.color;ctx.strokeStyle=p.color;
  if(p.kind===0){
   ctx.beginPath();ctx.moveTo(0,-9);ctx.quadraticCurveTo(5,-5,0,0);ctx.quadraticCurveTo(-5,5,1,10);ctx.lineWidth=3.5;ctx.stroke();
  }else if(p.kind===1){
   ctx.beginPath();
   for(let i=0;i<10;i++){
    const r=i%2?3.2:7,a=i*tau/10;
    ctx.lineTo(r*Math.cos(a),r*Math.sin(a));
   }
   ctx.closePath();ctx.fill();
  }else ctx.fillRect(-3.6,-6.1,7.2,12.2);
  ctx.restore();
 }
 function draw(ms){
  if(stopped)return;
  if(!d.open||!canvas.isConnected){stop();return}
  const t=reduced.matches?1.06:(ms-launched)*.001;
  ctx.clearRect(0,0,width,height);
  ctx.save();ctx.lineJoin=ctx.lineCap='round';
  ctx.beginPath();ctx.rect(0,0,width,height);
  if(ctx.roundRect)ctx.roundRect(card.left-2,card.top-1,card.width+4,card.height+10,25);
  else ctx.rect(card.left-1,card.top-1,card.width+2,card.height+10);
  ctx.clip('evenodd');
  paper.forEach(p=>confetti(p,t));
  crowd.forEach(p=>clap(p,t));
  ctx.restore();
  if(!reduced.matches&&t<4.6)frame=requestAnimationFrame(draw);
 }
 function fit(){
  cancelAnimationFrame(frame);if(stopped)return;
  width=canvas.clientWidth;height=canvas.clientHeight;card=d.getBoundingClientRect();
  const scale=Math.min(2,devicePixelRatio||1,Math.sqrt(2000000/(width*height)));
  canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);ctx.scale(scale,scale);
  const bottom=Math.max(0,height-card.bottom-12);
  const main=Math.max(.49,Math.min(height/575,width/520,1.76));
  crowd=[];paper=[];
  for(const back of [true,false]){
   const n=Math.ceil(width/(main*(back?104:145)));
   for(let i=0;i<n;i++){
    const x=(i+(back?.96:.45))*width/n;
    const under=x>card.left-40&&x<card.right+40;
    if(under&&bottom<65)continue;
    const factor=under?Math.min(main,bottom/174):main;
    const s=factor*rand(.85,1.08)*(back?.78:1);
    crowd.push({x,y:height-s*rand(back?95:27,back?122:58),s,tilt:rand(-.22,.22)+(x/width-.5)*-.26,
     delay:rand(0,.19),skin:skins[(i*5+(back?4:2))%skins.length],shirt:shirts[(i+(back?3:0))%shirts.length],
     frequency:rand(2.8,4.05),offset:Math.random()});
   }
  }
  for(let i=0;i<258;i++){
   const side=i%2===0?-1:1,fromCenter=i%3===0;
   const x=fromCenter?width*.5:width*(side<0?.02:.98);
   paper.push({x,y:fromCenter?card.top+card.height*.33:height*.77,
    vx:side*width*(fromCenter?rand(.24,1.14):rand(-1.04,.1)),vy:-height*(fromCenter?rand(-.5,1.25):rand(1.05,1.94)),
    phase:rand(0,tau),size:rand(.57,1.38)*Math.min(1.13,width/680+.13),spin:rand(-8,8),color:colors[i%colors.length],
    kind:i%6,start:(i%4===0?1.44:0)+rand(.01,.29)});
  }
  draw(performance.now());
 }
 function stop(){
  if(stopped)return;
  stopped=true;observer.disconnect();cancelAnimationFrame(frame);clearTimeout(timeout);
  window.removeEventListener('resize',fit);reduced.removeEventListener('change',fit);
  d.removeEventListener('close',stop);canvas.remove();d.classList.remove('audience-win');
 }
 killers.push(stop);window.addEventListener('resize',fit);
 d.addEventListener('close',stop);reduced.addEventListener('change',fit);
 fit();observer.observe(d);
 // Leave the headline in place as long as the dialog is open.
 timeout=setTimeout(()=>{observer.disconnect();cancelAnimationFrame(frame);canvas.remove();window.removeEventListener('resize',fit);reduced.removeEventListener('change',fit)},4650);
}

// Camera-space projection of the school's floor, ceiling, walls and furnishings.
// World coordinates are in metres. Positive Z points towards the far exit.
function perform(k){
 if(pausedForVoice)return Promise.resolve(false);
 return takes.has(k)?playClip(takes.get(k)):say(k);
}

// Render a short local microphone take only after a voice-level signal is present.
function voiceWav(buffer){
 const rate=buffer.sampleRate, samples=buffer.getChannelData(0), size=Math.max(1,Math.round(rate/100));
 let first=-1,last=0,loud=0,peak=0;
 for(let i=0;i<samples.length;i+=size){
  let sum=0;
  for(let j=i;j<Math.min(i+size,samples.length);j++){sum+=samples[j]*samples[j];peak=Math.max(peak,Math.abs(samples[j]))}
  if(Math.sqrt(sum/size)>.008){if(first<0)first=i;last=i+size;loud++}
 }
 if(first<0||loud<6||last-first<.095*rate)return null;
 first=Math.max(0,first-Math.floor(.145*rate));last=Math.min(samples.length,last+Math.floor(.21*rate));
 const count=last-first, bytes=new ArrayBuffer(44+count*2), v=new DataView(bytes);
 const text=(at,s)=>{for(let n=0;n<s.length;n++)v.setUint8(at+n,s.charCodeAt(n))};
 text(0,'RIFF');v.setUint32(4,36+count*2,true);text(8,'WAVEfmt ');v.setUint32(16,16,true);
 v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);
 v.setUint16(32,2,true);v.setUint16(34,16,true);text(36,'data');v.setUint32(40,count*2,true);
 const gain=Math.min(3,.91/peak);
 for(let i=0;i<count;i++)v.setInt16(44+2*i,Math.round(samples[first+i]*gain*32767),true);
 return new Blob([bytes],{type:'audio/wav'});
}
function record(k,callback,commit=null){
 const studio=!!commit,store=studio?new Map():takes;let approvedTake=null;
 const d=$('recorder');if(!words[k]||d.open||pausedForVoice)return;
 pausedForVoice=true;quiet();
 let closed=false,mode='',seq=0,stream=null,source=null,rec=null,clock=0,failSafe=0,analysis=null;
 const name=studio?'Teacher recording':words[k][2]==='Word'?'Listen':words[k][2];
 d.setAttribute('aria-labelledby','vTitle');
 d.innerHTML=`<header class="vc-head"><span class="tag">${icon('mic')} Voice studio</span><button aria-label="Close" id="vClose">${icon('close')}</button></header>
 <div class="vc-wrap">
  <div class="vc-paper">
   <div class="tag">${esc(name)}</div><h2 id="vTitle">${esc(line(k))}</h2>
   <button class="action mint" id="vModel"></button>
  </div>
  <div class="vc-meter" aria-hidden="true">${Array.from({length:27},(_,i)=>'<i style="--wave:'+(.24+.74*Math.abs(Math.cos(i*.9)*Math.sin(i*.57+.4))).toFixed(2)+'"></i>').join('')}</div>
  <p id="vStatus" role="status" aria-live="polite"></p>
  <div class="vc-buttons">
   <button class="action" id="vRecord"></button>
   <button class="action light" id="vMine"></button>
   <button class="action light" id="vBoth"></button>
  </div>
  <div class="vc-bottom"><button id="vDelete">Delete take</button><button id="vDone">Done ${icon('tick')}</button></div>
  <small>${studio?'Use recording saves this teacher line in your browser.':'Your voice stays in this tab. Reload to clear all takes.'}</small>
 </div>`;
 const recordBtn=$('vRecord'),mine=$('vMine'),both=$('vBoth'),modelBtn=$('vModel'),del=$('vDelete'),meter=d.querySelector('.vc-meter');
 const present=()=>!closed&&d.open;
 const label=(button,ic,word)=>{button.innerHTML=icon(ic)+' '+word};
 const ui=(next,message)=>{
  if(!present())return;mode=next;
  const busy=next==='ask'||next==='record'||next==='saving',saved=store.has(k);
  recordBtn.disabled=next==='ask'||next==='saving';mine.disabled=both.disabled=busy||!saved;modelBtn.disabled=busy;del.disabled=busy||!saved;
  label(recordBtn,next==='record'?'stop':'mic',next==='record'?'Stop':saved?'Record again':'Record');
  label(modelBtn,next==='model'?'stop':'sound',next==='model'?'Stop':'Play model');
  label(mine,next==='mine'?'stop':'play',next==='mine'?'Stop':'Play me');
  label(both,next==='both'?'stop':'sound',next==='both'?'Stop':'Compare');
  $('vDone').disabled=busy||(studio&&!saved);
  if(studio)$('vDone').innerHTML='Use recording '+icon('tick');
  both.hidden=studio||!hasClip(k);modelBtn.hidden=studio||!hasClip(k);
  d.dataset.voicemode=next;
  $('vStatus').textContent=message;
  if(next!=='record')meter.style.removeProperty('--level');
 };
 function release(){
  clearInterval(clock);clearTimeout(failSafe);
  if(rec&&rec.state!=='inactive'){try{rec.stop()}catch{}}
  if(source)source.disconnect();
  if(stream)stream.getTracks().forEach(t=>t.stop());
  rec=null;stream=null;source=null;analysis=null;
 }
 function cancel(){
  if(closed)return;closed=true;++seq;quiet();release();pausedForVoice=false;
  d.onclose=null;d.oncancel=null;d.innerHTML='';window.removeEventListener('pagehide',leave);
  if(studio)erase();if(typeof callback==='function')callback();
 }
 function leave(){if(d.open)d.close();cancel()}
 d.onclose=cancel;d.oncancel=e=>{e.preventDefault();leave()};
 $('vDone').onclick=()=>{if(studio&&approvedTake&&store.has(k))commit(approvedTake);leave()};$('vClose').onclick=leave;
 window.addEventListener('pagehide',leave);
 const ready=()=>store.has(k)?'Listen to your take.':studio||!hasClip(k)?'Read the line aloud.':'Listen first. Then record.';
 function erase(){if(store.has(k)){URL.revokeObjectURL(store.get(k));store.delete(k)}}
 del.onclick=()=>{++seq;quiet();erase();ui('','Take deleted.');recordBtn.focus()};
 async function hear(what){
  const id=++seq;quiet();
  if(mode===what){ui('',ready());return}
  if(what!=='model'&&!store.has(k))return;
  ui(what,what==='mine'?'Your voice':'Listen to the model.');
  let ok=await playClip(what==='mine'?store.get(k):modelSrc(k));
  if(!present()||seq!==id)return;
  if(ok&&what==='both'){
   ui(what,'Now listen to your voice.');
   ok=await playClip(store.get(k));
  }
  if(present()&&id===seq)ui('',ok?ready():'Could not play the clip. Try again.');
 }
 modelBtn.onclick=()=>hear('model');mine.onclick=()=>hear('mine');both.onclick=()=>hear('both');
 function finish(){
  if(mode!=='record')return;
  ui('saving','Getting your take ready…');release();
 }
 recordBtn.onclick=async()=>{
  if(mode==='record'){finish();return}
  const id=++seq;quiet();
  const valid=()=>present()&&seq===id;
  function fail(message){if(!valid())return;++seq;release();ui('',message)}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder||!window.AudioContext){
   ui('','Open the file in Chrome and allow microphone access. You can still listen.');return;
  }
  ui('ask','Allow the microphone to record.');
  try{
   const context=audioctx();
   const incoming=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:true,echoCancellation:true,autoGainControl:true},video:false});
   if(!valid()){incoming.getTracks().forEach(t=>t.stop());return}
   stream=incoming;
   if(context.state==='suspended')await context.resume();
   if(!valid())return;
   source=context.createMediaStreamSource(stream);analysis=context.createAnalyser();analysis.fftSize=2048;source.connect(analysis);
   const raw=new Float32Array(analysis.fftSize),chunks=[],r=rec=new MediaRecorder(stream);
   r.ondataavailable=e=>{if(valid()&&e.data.size)chunks.push(e.data)};
   r.onerror=()=>fail('Recording stopped. Please try again.');
   r.onstop=async()=>{
    if(!valid())return;
    if(mode==='record'){ui('saving','Getting your take ready…');release()}
    try{
     const bytes=await new Blob(chunks,{type:r.mimeType}).arrayBuffer();
     if(!valid())return;
     const decoded=await context.decodeAudioData(bytes);
     if(!valid())return;
     const take=voiceWav(decoded);
     if(!take){fail('Too quiet. Move closer and try again.');return}
     const takeURL=URL.createObjectURL(take);erase();store.set(k,takeURL);approvedTake=take;
     ui('','Your take is ready. Play it back!');
    }catch{fail('No clear sound. Try recording again.')}
   };
   r.start();ui('record','Speak now. Pause to finish.');recordBtn.focus({preventScroll:true});
   let heard=0,last=0;
   const started=performance.now();
   clock=setInterval(()=>{
    if(!valid()||mode!=='record')return;
    analysis.getFloatTimeDomainData(raw);
    let power=0;for(let n=0;n<raw.length;n++)power+=raw[n]*raw[n];
    const level=Math.sqrt(power/raw.length),t=performance.now();
    meter.style.setProperty('--level',Math.min(1,level*15).toFixed(3));
    if(level>.011){last=t;heard++}
    if(heard>=2&&t-last>940&&t-started>1150)finish();
    else if(!heard&&t-started>4600)fail('Too quiet. Move closer and try again.');
   },42);
   failSafe=setTimeout(finish,10500);
  }catch(e){
   fail(e.name==='NotAllowedError'||e.name==='SecurityError'?'Microphone blocked. Allow access to record, or keep listening.':'No microphone available. You can still listen.');
  }
 };
 d.showModal();ui('',ready());(modelBtn.hidden?recordBtn:modelBtn).focus({preventScroll:true});
}

$('homeBtn').innerHTML=icon('back')+'<span>Arcade</span>';
$('restart').innerHTML=icon('reset');
$('listen').innerHTML=icon('sound')+'<span>Listen</span>';
$('speak').innerHTML=icon('mic')+'<span>Speak</span>';
$('homeBtn').onclick=()=>arcade(true);$('restart').onclick=()=>launch(now);
$('listen').onclick=()=>{
 const talk=now===12&&root.querySelector('.story-speak');
 if(talk&&!talk.disabled&&talk.dataset.track===model)talk.click();else say(model)
};$('speak').onclick=()=>record(model);
document.onkeydown=e=>{if(e.key==='Escape'&&now>=0&&!document.querySelector('dialog[open]'))arcade(true)};
$('congrats').oncancel=e=>{e.preventDefault();arcade(true)};
document.addEventListener('visibilitychange',()=>{if(document.hidden){quiet();$('tutorial').querySelector('video').pause();if($('recorder').open)$('recorder').close()}});
arcade();
try{if(window.parent!==window)window.parent.LmnShortcutFrame?.ready(window)}catch{}
document.addEventListener('click',e=>{if(!e.target.closest('.minor-globe'))$('msg').hidden=true},true);

