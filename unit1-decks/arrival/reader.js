/* LMN Tree • Unit 1. All text, cue keys and onset spans come from lesson.json.
   The shell owns the audio player and navigation. No synthetic timing or speech. */
(() => {
'use strict';
const styles=`
.r3{position:relative;isolation:isolate;display:block;container-type:size;width:100%;height:100%;overflow:auto;overscroll-behavior:contain;color:#172b44;line-height:1.18;
 --paper:#fffbeb;--ink:#172b44;--red:#b3272b;--gold:#ffcc53;
 background:linear-gradient(128deg,#46291529 2%,#ffe9a042 20%,#ffedce16 23%,#733c160c 25%,#ffe9a042 29%,#ffedd14d 47%,transparent 65%),var(--r3desk) center center/cover,#bf7848}
#root.reader:has(.r3){background:linear-gradient(128deg,#46291529 2%,#ffe9a042 20%,#ffedce16 23%,#733c160c 25%,#ffe9a042 29%,#ffedd14d 47%,transparent 65%),var(--wood) center center/cover,#bf7848}
#root.reader .r3{background:transparent}
.r3 *,.r3 *::before,.r3 *::after{box-sizing:border-box}
.r3 :where(div,section,span,nav,footer,figure,p,h1,h2,h3,button,img){margin:0;padding:0;min-width:0;min-height:0}
.r3 button{font:inherit;cursor:pointer;display:inline-flex;justify-content:center;align-items:center;background:none;outline-offset:3px;text-decoration:none;
 border:0;padding:0;margin:0;color:inherit;box-shadow:none;letter-spacing:normal;min-height:44px;min-width:44px;touch-action:manipulation;transition:filter .15s ease}
.r3 button:focus-visible{outline:3px solid #165dff;box-shadow:0 0 0 6px #fff!important}
.r3 button:enabled:hover{filter:brightness(1.08)}
.r3 button:enabled:active{filter:brightness(.92)}
.r3 button:disabled{cursor:default}
.r3 button svg{width:60%;height:60%;flex:none;display:block;pointer-events:none}
.r3 button.r3-icon{display:flex;align-items:center;justify-content:center;flex:none;color:#fff7dc;background:linear-gradient(#274667,#122c48);border:1.5px solid #ffefb3;
 border-radius:50%;width:var(--size);height:var(--size);box-shadow:0 3px 0 #112237,0 5px 11px #32170661}
.r3 button.r3-gold{color:#162940;background:linear-gradient(#ffe18f,#ffbf38);border-color:#fff4c9;box-shadow:0 3px 0 #a36012,0 6px 11px #32170665}
.r3 button.r3-purple{background:linear-gradient(#7554a9,#493079);box-shadow:0 3px 0 #302247,0 5px 11px #32170661}
.r3 button.r3-green{background:linear-gradient(#1e9161,#126341);box-shadow:0 3px 0 #0b462e,0 5px 11px #32170661}
.r3 .r3-view{display:grid;grid-template-rows:minmax(0,1fr) auto;width:100%;height:100%;padding:14px 0 12px;gap:14px;--size:clamp(46px,8.7cqh,66px)}
.r3 .r3-center{display:grid;place-items:center;min-height:0;min-width:0}
.r3 .r3-actions{display:flex;justify-content:center;align-items:center;gap:clamp(8px,1.35cqw,25px);position:relative;z-index:5;isolation:isolate}
.r3 .r3-actions .r3-tally{display:flex;justify-content:center;align-items:center;color:#fff6ce;white-space:nowrap;min-height:39px;padding:4px 13px;
 background:#152c43;box-shadow:inset 0 0 0 1px #ffe4a5ab,0 2px 5px #30170a59;border-radius:30px;font-weight:800;font-size:clamp(16px,3.1cqh,24px);font-variant-numeric:tabular-nums}
.r3 .r3-actions button.r3-open{border-radius:25px;width:calc(var(--size)*1.65)}
.r3 .r3-actions button.r3-open svg{width:74%;height:74%}
.r3 .r3-exit{position:absolute;z-index:8;top:14px;right:14px;--size:46px}
.r3 .r3-live{position:absolute;overflow:hidden;width:1px;height:1px;clip-path:inset(50%);white-space:nowrap}
.r3 .r3-cover{container-type:inline-size;position:relative;isolation:isolate;width:min(84cqw,calc((100cqh - var(--size) - 54px)*.8),570px);
 aspect-ratio:4/5;border-radius:5px 13px 13px 5px;background:#233749;box-shadow:3px 4px #f7eac8,5px 7px #2e3639,6px 16px 24px #2a170f78,13px 28px 46px #2a170f68}
.r3 .r3-cover button.r3-art{display:block;width:100%;height:100%;border-radius:inherit;overflow:hidden;position:relative}
.r3 .r3-cover img{display:block;width:100%;height:100%;object-fit:cover}
.r3 .r3-cover .r3-art::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;border:2px solid #172b44;
 background:linear-gradient(90deg,#192b46a1 0%,#d8cca35c 2.2%,#14283e52 4.5%,transparent 7.5%,transparent 97%,#ffe49d1c),linear-gradient(180deg,#15304443,transparent 27%)}
.r3 .r3-cover .r3-title{position:absolute;top:4.4%;left:4%;right:1%;transform:rotate(-4deg);font-size:13.6cqi;line-height:1.14;
 color:#fffceb;font-family:inherit;font-weight:950;white-space:nowrap;letter-spacing:-.05em;display:flex;justify-content:center;gap:.21em;
 paint-order:stroke fill;-webkit-text-stroke:.10em #192e49;text-shadow:.05em .085em #112b45,.07em .11em #0a1419aa}
.r3 .r3-title em{color:#ffd754;display:inline-block;font:inherit;letter-spacing:inherit}
.r3 .r3-cover .r3-title::after{content:"";position:absolute;inset:-7% 5%;background:linear-gradient(110deg,transparent 0%,#182b4388 20%,#182b4333 90%,transparent);
 clip-path:polygon(3% 7%,99% 1%,94% 91%,0 100%);z-index:-1}
.r3 .r3-cover .r3-name{position:absolute;right:3%;bottom:2.7%;--size:clamp(44px,11cqi,56px)}
.r3 .r3-stage{width:min(1050px,93cqw,calc((100cqh - var(--size) - 55px)*1.58));aspect-ratio:1.58;position:relative;container-type:inline-size;isolation:isolate;
 background:#182d3e;border-radius:9px 13px 13px 9px;box-shadow:0 4px #17282d,2px 10px 14px #21170a85,7px 14px 32px #452a1770}
.r3 .r3-spread{position:absolute;inset:1.2% 1% 2%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:minmax(0,1fr);
 border-radius:5px 14px 6px 8px;background:var(--paper);box-shadow:0 2px #d2c3a8,0 3px #fbefd4,0 5px #bfb398,0 7px #fff6dc}
.r3 .r3-spread:after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;z-index:2;
 background:linear-gradient(90deg,#674b2414,transparent 3%,transparent 44%,#633f1c16 48%,#30180263 49.95%,#734f2863 50.08%,#f7e5bc46 50.5%,#54381522 51%,transparent 56%,transparent 98%,#482e1114)}
.r3 .r3-leaf{isolation:isolate;position:relative;overflow:hidden;display:grid;align-items:center;justify-items:center;min-width:0;min-height:0;
 background:radial-gradient(ellipse at center,#fffdf5 48%,#fff8e6 100%);border-radius:8px}
.r3 .r3-left{padding:4% 5% 4% 4%;grid-template-rows:minmax(0,1fr)}
.r3 .r3-right{padding:6% 5% 6% 6%;grid-template-rows:minmax(0,1fr) minmax(29%,auto);gap:6%}
.r3 .r3-left:before,.r3 .r3-left:after{content:"";position:absolute;z-index:-1;inset:1.4% 3%;opacity:.36;
 background:radial-gradient(#775c35 14%,transparent 16%) 0 0/5px 5px;mask-image:linear-gradient(167deg,#000,transparent 18%,transparent 80%,#000)}
.r3 .r3-left:after{background:repeating-conic-gradient(from 3deg,#925e24 0 .35deg,transparent .48deg 3deg);opacity:.23;
 mask-image:radial-gradient(ellipse,transparent 51%,#000 81%);inset:3%}
.r3 .r3-picture{position:relative;isolation:isolate;display:grid;width:100%;max-height:100%;background:#172932;overflow:hidden;
  clip-path:polygon(0 2.1%,100% 0,100% 97.5%,0 100%);aspect-ratio:1/1.03}
.r3 .r3-picture img{position:absolute;inset:clamp(1px,.31cqi,3px);width:calc(100% - clamp(2px,.62cqi,6px));height:calc(100% - clamp(2px,.62cqi,6px));
 object-fit:cover;clip-path:inherit;display:block;filter:saturate(.91) contrast(.98);background:#fff}
.r3 .r3-picture:after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(#222e3894 16%,transparent 20%) 0 0/4px 4px;
 mask-image:linear-gradient(138deg,transparent 57%,#0007 98%);opacity:.44}
.r3 .r3-rail{aspect-ratio:1.64;width:100%;background:#1d2e38;clip-path:polygon(0 0,100% 3%,100% 100%,0 96%)}
.r3 .r3-rail img{object-position:center 45%}
.r3 .r3-rail.r3-square{height:100%;aspect-ratio:1;max-width:100%;width:auto}
.r3 .r3-rail.r3-square img{object-fit:contain}
.r3 .r3-left .r3-wide{aspect-ratio:1.67}
.r3 .r3-stage[data-n="2"] .r3-hero,.r3 .r3-stage[data-n="4"] .r3-hero,.r3 .r3-stage[data-n="6"] .r3-hero{clip-path:polygon(0 0,100% 2.3%,100% 100%,0 97%)}
.r3 .r3-caption{position:relative;isolation:isolate;display:block;width:98%;padding:4.5% 3%;text-align:center;font-size:clamp(20px,4.05cqi,46px);
 line-height:1.28;letter-spacing:normal;font-weight:650;text-wrap:balance;color:#172b44}
.r3 .r3-caption:before{content:"";position:absolute;inset:0;z-index:-1;transform:rotate(-.75deg);border:clamp(1.4px,.22cqi,2.5px) solid #23303a;
 border-radius:2px 5px 4px 3px;box-shadow:2px 3px #634f2e56;background:#fffef7}
.r3 .r3-stage[data-n="2"] .r3-caption:before,.r3 .r3-stage[data-n="5"] .r3-caption:before{transform:rotate(.95deg)}
.r3 .r3-word{display:inline;border-radius:.17em;white-space:nowrap;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.r3 .r3-word strong{color:var(--red);font-weight:850}
.r3 .r3-word.r3-lit{background:#ffdb79;box-shadow:0 0 0 .075em #ffdb79,0 0 .3em #ffd675}
.r3 .r3-mark{position:absolute;width:4.8%;height:10%;right:6%;top:-1%;background:linear-gradient(90deg,#862129,#d44836 36%,#c93028);clip-path:polygon(0 0,100% 0,100% 100%,50% 72%,0 100%);z-index:3}
.r3 .r3-turn{position:absolute;inset:1.2% 1% 2%;pointer-events:none;z-index:5;perspective:2400px;perspective-origin:50% 50%;transform-style:preserve-3d}
.r3 .r3-strip{position:absolute;inset:0 auto 0 50%;transform-origin:0 50%;transform-style:preserve-3d;will-change:transform}
.r3 .r3-face{position:absolute;inset:0;backface-visibility:hidden;overflow:hidden;background:#fff5d7}
.r3 .r3-face:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#47260042 0%,#efe1bf11 38%,#fff2bc33 76%,#47260014 100%) var(--leaf-x) 0/var(--leaf-w) 100%;pointer-events:none}
.r3 .r3-face>.r3-left{padding:calc(var(--leaf-w)*.04) calc(var(--leaf-w)*.05) calc(var(--leaf-w)*.04) calc(var(--leaf-w)*.04)}
.r3 .r3-face>.r3-right{padding:calc(var(--leaf-w)*.06) calc(var(--leaf-w)*.05) calc(var(--leaf-w)*.06) calc(var(--leaf-w)*.06)}
.r3 .r3-still{pointer-events:none;z-index:2}
.r3 .r3-back{transform:rotateY(180deg)}
.r3 .r3-face>.r3-leaf,.r3 .r3-face>.r3-spread{position:absolute;top:0;bottom:0;right:auto;max-width:none;border-radius:0;box-shadow:none}
.r3 .r3-opening{position:absolute;right:1%;top:1.2%;width:49%;height:97%;z-index:6;transform-origin:0% 50%;border-radius:3px 12px 12px 3px;
 overflow:hidden;will-change:transform;pointer-events:none;backface-visibility:hidden;background:#172b44}
.r3 .r3-opening img{width:100%;height:100%;object-fit:cover}
.r3 .r3-opening .r3-title{position:absolute;top:4%;left:4%;right:1%;color:#fffaf0;transform:rotate(-4deg);
 font-size:6.5cqi;letter-spacing:-.04em;font-weight:950;white-space:nowrap;text-align:center;-webkit-text-stroke:.10em #192e49;paint-order:stroke fill}
.r3 .r3-room{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;isolation:isolate;z-index:6}
.r3 .r3-room:before{content:"";position:absolute;inset:-10%;background:var(--r3room) center/cover;filter:blur(22px) brightness(.57);z-index:-1}
.r3 .r3-room>img{position:absolute;display:block;width:100%;height:100%;object-fit:cover;object-position:50% 73%;z-index:-1}
.r3 .r3-intro{pointer-events:none;animation:r3-approach 1.22s ease both}
.r3 .r3-intro>img{animation:r3-zoom 1.24s cubic-bezier(.54,.03,.49,.96) both;transform-origin:51% 77%}
@keyframes r3-approach{0%,61%{opacity:1}100%{opacity:0}}
@keyframes r3-zoom{0%,15%{transform:none}100%{transform:scale(3.8)}}
.r3 .r3-cue{display:flex;gap:12px;max-width:calc(100% - 90px);align-items:center;position:absolute;top:5%;color:#fff4d5;border:1px solid #ffe7a1;
 border-radius:22px;background:#102540e8;padding:8px 14px;font-weight:700;font-size:clamp(18px,3.9cqh,28px);text-align:center;box-shadow:0 3px 12px #26160670;--size:46px}
.r3 button.r3-paper{position:absolute;bottom:5.8%;left:50%;width:min(32cqw,40cqh,255px);aspect-ratio:1.45;display:grid;padding:1%;background:#fffbed;
 border:1.5px solid #a67544;box-shadow:1px 3px #c8bfa6,0 0 0 5px #f5b629,0 0 23px 9px #ffeb84;border-radius:4px;
 transform:translateX(-50%) perspective(560px) rotateX(34deg) rotateZ(6deg);animation:r3-pulse 1.9s ease-in-out infinite}
.r3 .r3-paper svg{height:100%;width:100%;display:block}
@keyframes r3-pulse{0%,100%{box-shadow:1px 3px #c8bfa6,0 0 0 4px #ffbf31,0 0 20px 6px #ffeb84}50%{box-shadow:1px 3px #c8bfa6,0 0 0 8px #fff3a9,0 0 37px 13px #ffda4f}}
.r3 .r3-quizroom{display:flex;min-height:100%;justify-content:center;align-items:center;padding:15px 0}
.r3 .r3-sheet{position:relative;display:grid;margin:auto;width:min(655px,64cqw);padding:clamp(12px,3.6cqh,26px) clamp(13px,3cqw,36px) clamp(10px,2.6cqh,23px);
 border:1px solid #dac39b;background:repeating-linear-gradient(0deg,#abd4ec3d 0 1px,transparent 1px 30px),#fffdf4;
 box-shadow:1px 3px #dbc7a4,3px 6px #fffcf0,0 16px 27px #3c241b74;transform-origin:50% 82%;border-radius:2px;text-align:left}
.r3 .r3-sheet:before{content:"";position:absolute;left:7%;top:-8px;width:clamp(19px,4.2cqh,28px);height:clamp(45px,8.3cqh,68px);border:3px solid #637789;
 border-bottom-left-radius:15px;border-bottom-right-radius:15px;border-top-left-radius:10px;border-top-right-radius:10px;transform:rotate(-8deg);
 box-shadow:inset 1px 1px #a7bac8,1px 2px #4a371842}
.r3 .r3-sheet h2{color:#192f50;margin:0;text-align:center;font-size:clamp(21px,4.5cqh,36px);line-height:1.2;font-weight:850}
.r3 .r3-question{position:relative;margin-top:clamp(7px,1.9cqh,12px);border-top:1px solid #8ea1ae;--stem:#225798}
.r3 .r3-question:nth-of-type(2){--stem:#683e96}
.r3 .r3-qhead{display:flex;align-items:center;gap:8px;justify-content:space-between;margin:0 0 8px;padding-top:16px}
.r3 .r3-question h3{display:block;font-size:clamp(19px,min(2.7cqw,4.2cqh),30px);line-height:1.24;font-weight:750;color:var(--ink);text-align:left;letter-spacing:normal}
.r3 .r3-stem{position:relative;display:inline-block;color:var(--stem);font-weight:850;padding-top:8px}
.r3 button.r3-micro{position:absolute;top:-20px;left:50%;transform:translateX(-50%);color:var(--stem);align-items:flex-start;padding-top:1px;height:44px;width:44px}
.r3 button.r3-micro svg{width:20px;height:20px}
.r3 .r3-qhead .r3-icon{--size:45px;background:#e3eeff;color:#224c7b;border:1.5px solid #b8c9d9;box-shadow:0 2px #b3c2d3}
.r3 .r3-answerlist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,1.5cqw,17px)}
.r3 .r3-pair{display:grid;grid-template-columns:1fr 45px;align-items:stretch;min-height:clamp(46px,8.8cqh,62px);border:1.5px solid #b3c4cf;
 border-radius:14px;background:#fffef9;box-shadow:0 2px 0 #acbfc9}
.r3 .r3-pair button{font-size:clamp(17px,min(2.35cqw,3.95cqh),26px);font-weight:680;height:100%;border-radius:12px;gap:4px}
.r3 .r3-pair button.r3-hear{border-left:1px solid #c1ced3;border-radius:0 12px 12px 0;background:#e9f1f8;color:#1e4b75}
.r3 .r3-pair button.r3-hear svg{width:24px;height:24px}
.r3 .r3-pair.r3-correct{background:#e3f8e9;color:#135e40;border-color:#1b8052;box-shadow:0 2px #1b8052}
.r3 .r3-pair.r3-retry{background:#fff1d3;color:#863914;border-color:#bf792e;box-shadow:0 2px #bf792e}
.r3 .r3-pair.r3-correct .r3-select:before{content:"✓"}.r3 .r3-pair.r3-retry .r3-select:before{content:"↻"}
.r3 .r3-feedback{min-height:1.3em;margin-top:6px;text-align:center;font-size:clamp(14px,2.65cqh,20px);font-weight:780;color:#8b3710}
.r3 .r3-feedback.r3-win{color:#17643e}
.r3 .r3-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px}
.r3 .r3-footer button{border-radius:14px;font-size:clamp(15px,min(2cqw,3.4cqh),21px);font-weight:750;line-height:1.1;color:#203a5b;min-width:88px;gap:7px;
 padding:6px 15px;background:#e6eef7;border:1px solid #b8c9de;box-shadow:0 2px #aec1d6}
.r3 .r3-footer button svg{width:23px;height:23px}
.r3 .r3-footer .r3-done{color:#fff;background:#13734c;box-shadow:0 2px #0e4f31;border-color:#1b6546}
.r3 .r3-footer .r3-done:disabled{background:#e8e6de;border-color:#d3cfbf;box-shadow:0 2px #c6c4bb;color:#636368}
@container(max-width:800px){
 .r3 .r3-sheet{width:min(92cqw,560px)}
 .r3 .r3-exit{--size:44px;top:6px;right:7px}
 .r3 .r3-cue{top:10%;max-width:92%;gap:7px;font-size:clamp(15px,4.7cqw,23px);padding:7px 10px}
 .r3 .r3-question h3{font-size:clamp(17px,4.5cqw,26px)}
 .r3 .r3-pair button{font-size:clamp(16px,4.25cqw,23px)}
 .r3 .r3-sheet h2{font-size:clamp(20px,5.5cqw,29px)}
 .r3 .r3-footer button{padding:7px 11px}
}
@container(max-width:640px) and (min-aspect-ratio: 1/1){
 .r3 .r3-exit{right:4px;top:4px}
}
@container(max-width:640px) and (max-aspect-ratio: 1/1){
 .r3 .r3-stage{width:min(94cqw,calc((100cqh - var(--size) - 68px)*.76));aspect-ratio:.76}
 .r3 .r3-view{padding-top:30px;gap:8px;--size:clamp(44px,12.6cqw,58px)}
 .r3 .r3-cover{width:min(82cqw,calc((100cqh - var(--size) - 84px)*.8))}
 .r3 .r3-spread{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) 30%;inset:1.7% 1.9% 2%}
 .r3 .r3-spread:after{background:linear-gradient(90deg,#42281233,transparent 5%,transparent 95%,#462e0b0d)}
 .r3 .r3-left{padding:5% 4% 0}
 .r3 .r3-left .r3-hero{height:100%;width:auto;max-width:100%;aspect-ratio:1}
 .r3 .r3-left .r3-wide{width:100%;height:auto;aspect-ratio:1.67}
 .r3 .r3-right{grid-template-rows:minmax(0,1fr);padding:1% 5% 3%}
 .r3 .r3-right .r3-rail{display:none}
 .r3 .r3-caption{font-size:clamp(18px,7.4cqi,36px);padding:3.5% 2%}
 .r3 .r3-mark{width:7.2%;height:7%}
 .r3 .r3-opening{left:2%;width:96%;top:2%;height:96%}
 .r3 .r3-opening .r3-title{font-size:13cqi}
 .r3 .r3-room>img{object-fit:contain;object-position:50% 57%}
 .r3 button.r3-paper{width:min(40cqw,32cqh);bottom:clamp(9%,calc(43cqh - 36cqw),29%)}
 .r3 .r3-actions{gap:clamp(5px,1.9cqw,11px)}
 .r3 .r3-actions .r3-tally{padding:5px 9px;min-height:36px}
}
@container(max-width:480px){
 .r3 .r3-quizroom{padding-top:36px}
 .r3 .r3-sheet{padding:14px 11px 13px}
 .r3 .r3-question{margin-top:10px}
 .r3 .r3-pair{grid-template-columns:minmax(0,1fr) 44px}
 .r3 .r3-pair button{font-size:clamp(14px,4.45cqw,20px);gap:1px}
 .r3 .r3-qhead{gap:5px}
 .r3 .r3-footer button{padding:7px 9px;font-size:15px;gap:5px}
 .r3 .r3-answerlist{gap:7px}
 .r3 .r3-cue{max-width:96%}
 .r3 .r3-sheet:before{left:5%;width:17px}
}
@container(max-height:465px){
 .r3 .r3-view{padding:6px 0 8px;gap:8px;--size:44px}
 .r3 .r3-stage{width:min(86cqw,calc((100cqh - 77px)*1.58))}
 .r3 .r3-cover{width:min(75cqw,calc((100cqh - 77px)*.8))}
 .r3 .r3-caption{font-size:clamp(15px,4.1cqi,23px)}
 .r3 .r3-sheet{padding-top:8px;padding-bottom:9px}
 .r3 .r3-qhead{margin-bottom:2px;padding-top:12px}
 .r3 .r3-feedback{font-size:13px;margin-top:3px}
 .r3 .r3-question{margin-top:5px}
 .r3 .r3-footer{margin-top:3px}
}
@media(prefers-reduced-motion:reduce){.r3 *{animation:none!important;transition:none!important}}
`;
window.startBook = function startBook(element,api) {
 const root=document.createElement('section');
 root.className='r3';root.setAttribute('aria-label',api.speech('storyTitle'));root.lang='en';root.dir='ltr';
 root.style.setProperty('--r3desk','url("'+api.src('desk-picker-wood')+'")');
 root.style.setProperty('--r3room','url("'+api.src('classroom')+'")');
 const style=document.createElement('style');style.textContent=styles;
 const slot=document.createElement('div');slot.style.height='100%';
 const live=document.createElement('div');live.className='r3-live';live.setAttribute('role','status');
 const clip=new Map(api.data.clips.map(x=>[x.key,x])),pages=api.data.pages,quiz=api.data.quiz;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const timers=new Set(), animations=new Set();
 let state='',index=-1,viewEpoch=0,soundEpoch=0,disposed=false,reading=false,paused=false;
 let waitAudio=null,voiceBtn=null,wordSpans=[],hot=-1,teacher=null,done=new Set();
 const el=(type,cls='',txt='')=>{
   const n=document.createElement(type);if(cls)n.className='r3-'+cls;if(txt)n.textContent=txt;return n;
 };
 function label(b,msg){b.setAttribute('aria-label',msg);b.title=msg;}
 function icon(b,key){b.innerHTML=api.icon(key);b.querySelector('svg')?.setAttribute('aria-hidden','true');}
 function button(name,fn,cls='',svg=''){
   const b=el('button',cls);b.type='button';label(b,name);b.onclick=fn;if(svg)icon(b,svg);return b;
 }
 function action(name,svg,fn,extra=''){
   const b=button(name,fn,'icon',svg);if(extra)b.classList.add('r3-'+extra);return b;
 }
 function image(stem,alt=''){
   const i=el('img');i.src=api.src(stem);i.alt=alt;i.draggable=false;return i;
 }
 function goFocus(n){
   if(!disposed&&n?.isConnected)n.focus({preventScroll:true});
 }
 function later(delay,fn){
   const ticket=viewEpoch;
   const t=setTimeout(()=>{timers.delete(t);if(!disposed&&ticket===viewEpoch)fn();},delay);
   timers.add(t);return t;
 }
 function animate(node,frames,duration,options={}) {
   if(reduce.matches||!node.animate)return;
   const anim=node.animate(frames,{duration,easing:'cubic-bezier(.35,.02,.29,1)',...options});
   animations.add(anim);anim.onfinish=()=>animations.delete(anim);
 }
 function highlight(n=-1) {
   if(hot===n)return;
   wordSpans[hot]?.classList.remove('r3-lit');hot=n;wordSpans[n]?.classList.add('r3-lit');
 }
 function voiceUI(){
   if(!voiceBtn)return;
   label(voiceBtn,reading?(paused?'Resume reading':'Pause reading'):'Hear this page');
   icon(voiceBtn,reading?(paused?'play':'pause'):'speaker');
 }
 function quiet(){
   ++soundEpoch;
   if(waitAudio!==null){clearTimeout(waitAudio);timers.delete(waitAudio);waitAudio=null;}
   api.stop();highlight();reading=paused=false;voiceUI();
 }
 function change(next) {
   ++viewEpoch;quiet();state=next;voiceBtn=null;wordSpans=[];
   timers.forEach(clearTimeout);timers.clear();
   animations.forEach(a=>a.cancel());animations.clear();
   root.scrollTop=0;slot.replaceChildren();live.textContent='';
 }
 async function say(key,manual=false,read=false) {
   if(disposed||document.hidden)return;
   quiet();const mine=soundEpoch;
   if(read){reading=true;voiceUI();}
   try {
     await api.say(key,{manual,onWord:read?i=>{if(soundEpoch===mine&&!disposed)highlight(i);}:undefined});
   } finally {
     if(soundEpoch===mine&&!disposed){reading=paused=false;highlight();voiceUI();}
   }
 }
 function translate(key){quiet();api.translate(key);}
 function schedule(delay,fn){waitAudio=later(delay,()=>{waitAudio=null;if(!document.hidden)fn();});}
 function toggle(){
   if(reading){paused=api.pause();voiceUI();}
   else say(pages[index].key,true,true);
 }
 function cleanup(){
   if(disposed)return;
   disposed=true;change('closed');document.removeEventListener('keydown',keys,true);
   document.removeEventListener('visibilitychange',onHide);window.removeEventListener('pagehide',onHide);
   root.remove();
 }
 function exit(complete=false){
   if(disposed)return;
   cleanup();if(complete)api.bookDone?.();api.exit();
 }
 function onHide(){if(!disposed)quiet();}
 const close=action('Return to Practice & Read','close',()=>exit(),'exit');
 root.append(style,slot,live,close);element.replaceChildren(root);
 function layout(){
   const view=el('div','view'),center=el('div','center'),bar=el('nav','actions');
   bar.setAttribute('aria-label','Book controls');view.append(center,bar);slot.append(view);return [center,bar];
 }
 function room(){
   const r=el('div','room');r.append(image('classroom',''));slot.append(r);return r;
 }
 function coverArt(node){
   node.dataset.cover=api.data.lesson;
   const focus={4:[50,50],5:[44,47],6:[50,55],7:[43,83],8:[3,35],9:[51,54],10:[50,50],11:[45,58],12:[48,56],13:[5,86],14:[12,22],15:[50,59]};
   return api.data.storyArt.map((stem,i)=>{
     const panel=image(stem);
     if(i)panel.style.objectPosition=focus[api.data.lesson][i-1]+'% 50%';
     return panel;
   });
 }
 function titleNode(){
   const t=el('div','title');
   const words=api.speech('storyTitle').split(' '),last=words.pop();t.style.fontSize=Math.min(14,150/api.speech('storyTitle').length)+'cqi';
   t.append(document.createTextNode(words.join(' ')+' '),el('em','',last));return t;
 }
 function cover(initial=false) {
   change('cover');index=-1;
   const [center,bar]=layout(),c=el('div','cover');
   const open=()=>page(0,true),openClip=api.data.lesson===4?'openBook':'open';
   const art=button('Open '+api.speech('storyTitle'),open,'art');
   const panels=coverArt(art);art.append(...panels);
   const name=titleNode(),speak=action('Hear the title','speaker',()=>say('storyTitle',true),'name');
   name.setAttribute("aria-hidden","true");name.style.pointerEvents="none";
   c.append(art,name,speak);center.append(c);
   const launch=action('Open the book','book',open,'gold');launch.classList.add('r3-open');
   bar.append(action('Hear the directions','speaker',()=>say(openClip,true)),launch,
              action('Translate the directions','globe',()=>translate(openClip),'purple'));
   if(initial&&!reduce.matches) {
     const intro=room();intro.classList.add('r3-intro');intro.setAttribute('aria-hidden','true');
     later(1250,()=>intro.remove());
   }
   live.textContent=api.speech('storyTitle');goFocus(art);
   schedule(initial&&!reduce.matches?1220:80,()=>say(openClip));
 }
 function textLine(key) {
   const p=el('p','caption'),line=api.speech(key),onsets=clip.get(key).onsets;
   p.setAttribute('aria-label',line);
   wordSpans=line.split(/\s+/).map((token,i)=>{
     const word=el('span','word'),start=token.search(/[A-Za-z]/),on=onsets[i];
     if(i>0)p.append(' ');
     if(on&&start>=0&&token.slice(start,start+on.length).toLowerCase()===on.toLowerCase()) {
       word.append(token.slice(0,start),el('strong','',token.slice(start,start+on.length)),token.slice(start+on.length));
     } else word.textContent=token;
     p.append(word);return word;
   });
   return p;
 }
 function panel(stem,primary) {
   const fig=el('figure','picture');fig.classList.add(primary?'r3-hero':'r3-rail');
   if(stem.startsWith('f'))fig.classList.add('r3-wide');
   if(!stem.startsWith('f') && api.data.lesson!==5)fig.classList.add('r3-square');
   fig.append(image(stem));return fig;
 }
 function spread(item) {
   const book=el('div','stage'),paper=el('div','spread'),left=el('div','leaf'),right=el('div','leaf');
   book.dataset.n=index+1;
   left.classList.add('r3-left');right.classList.add('r3-right');
   left.append(panel(item.art,true));
   right.append(panel(item.rail,false),textLine(item.key));
   paper.append(left,right);book.append(paper,el('div','mark'));return book;
 }
 function coverTurn(stage,closing=false) {
   if(reduce.matches)return;
   const face=el('div','opening');face.setAttribute('aria-hidden','true');face.append(...coverArt(face),titleNode());stage.append(face);
   const frames=[
     {transform:'perspective(1600px) rotateY(0deg)',filter:'brightness(1)'},
     {transform:'perspective(1600px) rotateY(-58deg)',filter:'brightness(.82)'},
     {transform:'perspective(1600px) rotateY(-145deg)',filter:'brightness(.97)'}
   ];
   animate(face,closing?frames.reverse():frames,735,{fill:'forwards'});
   if(!closing)later(750,()=>face.remove());
 }
 // A flexible leaf made of parallel strips. Adjacent edges share the same
 // coordinates as the bend travels from the outer edge to the binding.
 function turn(stage,old,back) {
   if(reduce.matches||!stage.animate||!old)return;
   const layer=el('div','turn');layer.setAttribute('aria-hidden','true');layer.inert=true;stage.append(layer);
   const now=stage.querySelector('.r3-spread');
   const portrait=now.clientHeight>now.clientWidth;
   const half=layer.clientWidth*(portrait?1:.5);
   if(!half){layer.remove();return;}
   if(!portrait) {
     const still=old.cloneNode(true);
     still.classList.add('r3-still');still.setAttribute('aria-hidden','true');
     still.style.clipPath=back?'inset(0 0 0 50%)':'inset(0 50% 0 0)';
     stage.insertBefore(still,layer);later(685,()=>still.remove());
   }
   if(back)layer.style.transform='scaleX(-1)';
   const from=portrait?old:old.children[back?0:1];
   const to=portrait?null:now.children[back?1:0];
   const strips=portrait?10:14,frames=18,step=half/strips;
   const samples=Array.from({length:strips},()=>[]);
   for(let k=0;k<=frames;k++) {
     const t=k/frames;let x=0,z=0;
     for(let j=0;j<strips;j++) {
       const s=(j+.5)/strips;
       const angle=Math.PI*t+Math.sin(Math.PI*t)*.94*(s-.54);
       samples[j].push({transform:'translate3d('+x+'px,0,'+z+'px) rotateY('+(-angle)+'rad)'});
       x+=step*Math.cos(angle);z+=step*Math.sin(angle);
     }
   }
   for(let j=0;j<strips;j++) {
     const strip=el('div','strip');strip.style.width=step+1+'px';
     if(portrait)strip.style.left='0';
     for(const side of [0,1]) {
       const face=el('div','face');if(side)face.classList.add('r3-back');
       face.style.setProperty('--leaf-w',half+'px');
       face.style.setProperty('--leaf-x',-(side?strips-j-1:j)*step+'px');
       const src=side?to:from;
       if(src) {
         const content=src.cloneNode(true);content.style.width=half+'px';
         content.style.left=-(side?strips-j-1:j)*step+'px';
         if(back)content.style.transform='scaleX(-1)';
         face.append(content);
       }
       strip.append(face);
     }
     layer.append(strip);animate(strip,samples[j],726,{fill:'forwards'});
   }
   later(735,()=>layer.remove());
 }
 function page(n,opening=false) {
   if(disposed)return;
   if(n<0){cover();api.fx('paper');return;}
   if(n>=pages.length){outro();return;}
   const old=slot.querySelector('.r3-spread'),back=n<index;
   change('page');index=n;api.fx('paper');
   const item=pages[index],[center,bar]=layout(),book=spread(item);
   center.append(book);
   const before=action(n?'Previous page':'Back to cover','left',()=>page(n-1));
   const forward=action(n===pages.length-1?'Finish the story':'Next page','right',()=>page(n+1),'gold');
   voiceBtn=action('Hear this page','speaker',toggle,'green');
   const pageNum=el('span','tally',(n+1)+' / '+pages.length);
   bar.append(before,voiceBtn,pageNum,action('Translate this page','globe',()=>translate(item.key),'purple'),forward);
   if(opening)coverTurn(book);else turn(book,old,back);
   live.textContent='Page '+(n+1)+' of '+pages.length;
   goFocus(back?before:forward);
   schedule(reduce.matches?85:(opening?850:810),()=>say(item.key,false,true));
 }
 function outro() {
   if(state!=='page')return;
   const stage=slot.querySelector('.r3-stage');
   change('closing');api.fx('paper');
   const [center,bar]=layout();bar.style.height='var(--size)';center.append(stage);
   stage.querySelectorAll('.r3-turn,.r3-opening').forEach(x=>x.remove());coverTurn(stage,true);
   animate(stage,[{transform:'scale(1)'},{transform:'translateX(-9%) scale(.72)',opacity:0}],690,{fill:'forwards'});
   later(reduce.matches?10:690,showRoom);
 }
 function showRoom() {
   change('room');const r=room(),cue=el('div','cue');
   animate(r.firstChild,[{transform:'scale(2.9)',transformOrigin:'51% 81%'},{transform:'scale(1)'}],505);
   const sheet=button('Open the question sheet',openQuiz,'paper');
   sheet.innerHTML='<svg aria-hidden="true" viewBox="0 0 220 136" fill="none" stroke="#213e58" stroke-width="5" stroke-linecap="round"><path d="M64 16h92M44 47h139M44 86h130" /><path d="M55 62h32m35 0h40M55 104h32m35 0h40" stroke="#6891b4"/><g stroke="#bc4241" stroke-width="3"><circle cx="32" cy="46" r="5"/><circle cx="32" cy="86" r="5"/></g><path d="m166 115 20-12 31-45-13-8-31 45Z" fill="#ffc54d" stroke-width="4"/></svg>';
   function direct(manual=false){teacher=say('paper',manual);return teacher;}
   cue.append(action('Hear the directions','speaker',()=>direct(true)),el('span','',api.speech('paper')),
              action('Translate the directions','globe',()=>{teacher=null;translate('paper');},'purple'));
   r.append(cue,sheet);goFocus(sheet);
   teacher=null;schedule(reduce.matches?50:510,()=>direct());
   async function openQuiz(){
     if(state!=='room'||sheet.disabled)return;
     sheet.disabled=true;
     if(!teacher&&waitAudio!==null)direct();
     if(teacher)await teacher;
     if(state!=='room'||disposed)return;
     quiet();state='zoom';api.fx('paper');
     animate(r,[{transform:'scale(1)'},{transform:'scale(3.1)',opacity:0}],420,{fill:'forwards'});
     r.style.transformOrigin='50% 81%';
     later(reduce.matches?10:425,worksheet);
   }
 }
 function worksheet(){
   change('quiz');done.clear();
   const box=el('div','quizroom'),sheet=el('section','sheet'),heading=el('h2','','After the story');
   heading.tabIndex=-1;sheet.append(heading);
   const foot=el('footer','footer'),again=button('Read again',()=>page(0,true),'read','book');
   again.append('Read again');
   const leave=button('Done',()=>exit(true),'done','check');leave.append('Done');leave.disabled=true;
   foot.append(again,leave);
   const rows=[];
   for(const [i,item] of quiz.entries()) {
     const row=el('section','question'),head=el('div','qhead'),prompt=el('h3'),text=api.speech(item.q),stem=api.speech(item.stem);
     row.setAttribute('aria-label',text);
     const start=el('span','stem',stem);
     start.append(button('Translate '+stem,()=>translate(item.stem),'micro','globe'));
     prompt.append((i+1)+'. ',start,text.slice(stem.length));
     const speaker=action('Hear question '+(i+1),'speaker',()=>say(item.q,true));
     head.append(prompt,speaker);
     const list=el('div','answerlist'),feedback=el('div','feedback');feedback.setAttribute('role','status');
     const choices=item.choices.slice();if(Math.random()<.5)choices.reverse();
     const pickers=[];
     for(const key of choices) {
       const pair=el('div','pair'),answer=api.speech(key),pick=button(answer,()=>respond(key,pair),'select');
       pick.textContent=answer;pickers.push(pick);
       const listen=button('Hear '+answer,()=>say(key,true),'hear','speaker');
       pair.append(pick,listen);list.append(pair);
     }
     row.append(head,list,feedback);sheet.append(row);rows.push({row,speaker,pickers});
     async function respond(key,pair) {
       if(disposed||state!=='quiz'||done.has(i))return;
       for(const child of list.children)child.classList.remove('r3-retry');
       if(key!==item.answer){
         feedback.textContent=api.speech('again');pair.classList.add('r3-retry');say('again');return;
       }
       done.add(i);pair.classList.add('r3-correct');feedback.classList.add('r3-win');
       for(const p of pickers)p.disabled=true;
       leave.disabled=done.size<quiz.length;
       const next=quiz.findIndex((q,n)=>!done.has(n)),keyFeedback=next<0?'done':'good';
       feedback.textContent=api.speech(keyFeedback);
       const token=viewEpoch;
       const readingFeedback=say(keyFeedback),sound=soundEpoch;
       if(next<0)goFocus(leave);else goFocus(rows[next].pickers[0]);
       await readingFeedback;
       if(disposed||token!==viewEpoch||sound!==soundEpoch||next<0||done.has(next))return;
       schedule(105,()=>say(quiz[next].q));
     }
   }
   sheet.append(foot);box.append(sheet);slot.append(box);goFocus(heading);
   animate(sheet,[{opacity:.45,transform:'translateY(8%) scale(.68) rotate(3deg)'},{opacity:1,transform:'none'}],335);
   schedule(reduce.matches?90:395,()=>say(quiz[0].q));
 }
 function keys(e){
   if(disposed||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat)return;
   if(document.activeElement!==document.body&&!root.contains(document.activeElement))return;
   const k=e.key;
   if(k==='Escape'){if(state==='page')cover();else exit();}
   else if(k==='ArrowLeft'&&state==='page')page(index-1);
   else if(k==='ArrowRight'&&state==='page')page(index+1);
   else if(k==='ArrowRight'&&state==='cover')page(0,true);
   else if(k===' '&&state==='page'&&document.activeElement?.tagName!=='BUTTON')toggle();
   else return;
   e.preventDefault();e.stopPropagation();
 }
 document.addEventListener('keydown',keys,true);document.addEventListener('visibilitychange',onHide);window.addEventListener('pagehide',onHide);
 cover(true);return cleanup;
};
})();
