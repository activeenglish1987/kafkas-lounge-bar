/* Kafkas Lounge Bar — ikinci bölüm: ses, gecenin akışı, misafir defteri, Mafya, kumarhane, Sessiz Sinema, Ben Hiç. */
(function(){
"use strict";
var X=window.KLBX;if(!X||!X.$)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,shuffle=X.shuffle,toast=X.toast,modal=X.modal,closeM=X.closeM,say=X.say;

/* ---------- stil ---------- */
var css=document.createElement("style");
css.textContent=[
".tcard.wide{grid-column:1/-1}",
".ngl{display:flex;gap:.45rem;flex-wrap:wrap;align-items:center;min-height:2.2rem}",
".ngl .gc{display:inline-flex;align-items:baseline;gap:.4rem;border:1px solid var(--line2);border-radius:999px;padding:.36rem .8rem;font-family:var(--serif);font-weight:600;font-size:1.02rem;color:var(--gold1);background:rgba(0,0,0,.25)}",
".ngl .gc em{font-style:normal;font-family:Inter,sans-serif;font-size:.68rem;color:var(--muted)}",
".ngl .emp{font-size:.8rem;color:var(--muted);line-height:1.4}",
".mnote{font-size:.82rem;color:#d9c8ad;line-height:1.5;margin:0 0 .8rem}",
".bill{background:#f1e6d0;color:#2a1c10;font-family:'Courier New',monospace;font-size:.86rem;line-height:1.5;padding:1.3rem 1.1rem 1.6rem;border-radius:.3rem;box-shadow:0 1rem 2rem -1rem #000;-webkit-mask:linear-gradient(#000 0 0) top/100% calc(100% - .5rem) no-repeat,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/.9rem .5rem repeat-x;mask:linear-gradient(#000 0 0) top/100% calc(100% - .5rem) no-repeat,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/.9rem .5rem repeat-x}",
".bill h4{margin:0;text-align:center;font-family:var(--serif);font-size:1.5rem;letter-spacing:.14em}",
".bill .c{text-align:center}.bill hr{border:0;border-top:1px dashed #6b553a;margin:.6rem 0}",
".bill .ln{display:flex;gap:.5rem;align-items:baseline}.bill .ln i{flex:1;border-bottom:1px dotted #8a7352;transform:translateY(-.25em)}",
".bill .big{font-weight:700;font-size:1rem;text-align:center;letter-spacing:.06em}",
".sigpad{display:block;width:100%;height:auto;margin-top:.8rem;border:1px dashed var(--line2);border-radius:.8rem;background:rgba(0,0,0,.35);touch-action:none;cursor:crosshair}",
".book{display:grid;grid-template-columns:repeat(2,1fr);gap:.6rem}",
".book .e{border:1px solid var(--line);border-radius:.7rem;padding:.5rem;background:rgba(0,0,0,.3);text-align:center}",
".book .e img{width:100%;display:block}.book .e span{font-family:var(--serif);font-style:italic;color:var(--gold1);font-size:.95rem}.book .e small{display:block;color:var(--faint);font-size:.66rem}",
".idle .isig{display:flex;flex-direction:column;align-items:center;gap:.4vmin;opacity:.9;transition:opacity 1s}",
".idle .isig img{width:min(34vmin,22rem);filter:drop-shadow(0 0 1.2vmin rgba(222,176,98,.45))}",
".idle .isig span{font-family:var(--serif);font-style:italic;color:var(--gold1);font-size:clamp(.8rem,1.9vmin,1.3rem);text-shadow:0 .1rem .6rem #000}",
".idle .igs{font-family:var(--serif);font-style:italic;color:var(--fg);font-size:clamp(.9rem,2.2vmin,1.5rem);text-shadow:0 .1rem .8rem #000;text-align:center}",
/* karşılama levhası: bekleme ekranında ve isimler girilince açılan perde anında kullanılır */
".idle .iwel{position:absolute;left:0;right:0;top:45%;transform:translateY(-50%);display:flex;justify-content:center;padding:0 5vmin;pointer-events:none;transition:top .8s ease,transform .8s ease}",
".wpn{position:relative;width:100%;max-width:64rem;padding:7vmin 5vmin 5.4vmin;display:flex;flex-direction:column;align-items:center;gap:2.4vmin;text-align:center;border:1px solid rgba(207,165,92,.75);border-radius:1.4vmin;background:linear-gradient(180deg,rgba(16,10,8,.86),rgba(8,5,4,.8));box-shadow:0 0 0 .8vmin rgba(8,5,4,.6),0 0 0 calc(.8vmin + 1px) rgba(207,165,92,.38),0 3vmin 8vmin -2vmin #000,0 0 10vmin rgba(222,176,98,.2);opacity:0;transform:scale(.93) translateY(1.6vmin);transition:opacity .7s ease,transform .7s ease}",
".on>.wpn{opacity:1;transform:none;transition:opacity 1.2s ease,transform 1.8s cubic-bezier(.2,.8,.2,1)}",
".wpn::before{content:'';position:absolute;inset:-12vmin -4vmin;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,rgba(222,176,98,.26),rgba(222,176,98,0) 60%);animation:wglow 4.5s ease-in-out infinite alternate}",
"@keyframes wglow{from{opacity:.5}to{opacity:1}}@keyframes wshine{from{background-position:120% 0}to{background-position:-120% 0}}",
".wpn .cn{position:absolute;width:4.2vmin;height:4.2vmin;border:2px solid var(--gold2);opacity:.9}",
".wpn .cn.a{left:1.5vmin;top:1.5vmin;border-right:0;border-bottom:0}.wpn .cn.b{right:1.5vmin;top:1.5vmin;border-left:0;border-bottom:0}.wpn .cn.c{left:1.5vmin;bottom:1.5vmin;border-right:0;border-top:0}.wpn .cn.d{right:1.5vmin;bottom:1.5vmin;border-left:0;border-top:0}",
".wpn .wk{display:flex;align-items:center;gap:1.8vmin;font-family:Inter,sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.36em;text-indent:.36em;font-size:clamp(.74rem,2.1vmin,1.4rem);color:var(--gold1);opacity:0;transition:opacity .6s ease}",
".wpn .wk::before,.wpn .wk::after{content:'';width:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold2));transition:width .6s ease}.wpn .wk::after{transform:scaleX(-1)}",
".on>.wpn .wk{opacity:1;transition:opacity 1s ease .35s}.on>.wpn .wk::before,.on>.wpn .wk::after{width:10vmin;transition:width 1.4s ease .6s}",
".wpn .wn{font-family:var(--serif);font-weight:700;line-height:1.1;font-size:clamp(2.3rem,11vmin,7.4rem);max-width:94%;text-wrap:balance;padding:0 .12em;color:#f8e3b4;text-shadow:0 0 1.9vmin rgba(222,176,98,.62),0 0 .5vmin rgba(255,240,205,.35),0 .18rem .5rem #000;clip-path:inset(-40% 100% -40% -6%);transition:clip-path .6s ease}",
".on>.wpn .wn{clip-path:inset(-40% -6% -40% -6%);transition:clip-path 1.9s cubic-bezier(.3,.7,.2,1) .7s}",
".wpn .wn.md{font-size:clamp(1.9rem,8.4vmin,5.8rem)}.wpn .wn.sm{font-size:clamp(1.5rem,6vmin,4.2rem)}",
".wpn .wd{position:relative;width:42%;height:1px;background:linear-gradient(90deg,transparent,var(--gold2),transparent);transform:scaleX(0);transition:transform .6s ease}.on>.wpn .wd{transform:scaleX(1);transition:transform 1.4s ease 1.6s}",
".wpn .wd i{position:absolute;left:50%;top:50%;width:1.4vmin;height:1.4vmin;background:var(--gold1);transform:translate(-50%,-50%) rotate(45deg);box-shadow:0 0 1.6vmin var(--gold-g)}",
".wpn .ws{font-family:var(--serif);font-style:italic;font-weight:600;line-height:1.25;font-size:clamp(1.25rem,4.4vmin,3.1rem);color:var(--fg);text-shadow:0 .1rem .8rem #000;text-wrap:balance;max-width:92%;opacity:0;transform:translateY(1.2vmin);transition:opacity .6s ease,transform .6s ease}",
".on>.wpn .ws{opacity:1;transform:none;transition:opacity 1.3s ease 2s,transform 1.3s ease 2s}",
".wpn .wr{font-family:Inter,sans-serif;font-weight:600;text-transform:uppercase;letter-spacing:.3em;text-indent:.3em;font-size:clamp(.58rem,1.5vmin,1rem);color:rgba(241,230,208,.6);opacity:0;transition:opacity .6s ease}.on>.wpn .wr{opacity:1;transition:opacity 1.2s ease 2.6s}",
".welov{position:fixed;inset:0;z-index:98;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 50% 42%,rgba(58,32,16,.9),rgba(6,4,3,.97) 72%);opacity:0;pointer-events:none;transition:opacity .8s ease}",
".welov.show{opacity:1;pointer-events:auto}.welov .ww{width:100%;display:flex;justify-content:center;padding:0 5vmin}",
".welov::before,.welov::after{content:'';position:absolute;top:0;bottom:0;width:50.5%;z-index:2;background:repeating-linear-gradient(90deg,#2a0a0f 0,#6b1f29 3.4vmin,#3a0f15 5.2vmin,#2a0a0f 6.8vmin);box-shadow:inset 0 0 9vmin #000,0 0 4vmin #000;transition:transform 2s cubic-bezier(.7,0,.2,1) .3s}",
".welov::before{left:0}.welov::after{right:0}.welov.open::before{transform:translateX(-101%)}.welov.open::after{transform:translateX(101%)}",
"@media(prefers-reduced-motion:reduce){.wpn::before,.wpn .wn{animation:none}}",
".idle .ifire{position:absolute;right:4vmin;bottom:calc(4vmin + var(--safe-b,0px));z-index:3;display:flex;align-items:center;gap:1.1vmin;padding:1.5vmin 2.6vmin;border-radius:999px;border:1px solid rgba(240,161,60,.75);background:rgba(10,7,5,.74);color:var(--gold1);font-family:Inter,sans-serif;font-weight:600;font-size:clamp(.7rem,1.8vmin,1.15rem);letter-spacing:.14em;text-transform:uppercase;cursor:pointer;box-shadow:0 0 2.6vmin -.6vmin rgba(240,150,48,.75)}",
".idle .ifire.kf{outline:2px solid #e9cf8f;outline-offset:4px;box-shadow:0 0 0 6px rgba(233,207,143,.18),0 0 28px rgba(233,207,143,.35);color:#f3d9a0}",
".idle .ifire svg{width:1.35em;height:1.35em}",
".vov{z-index:100}.fireov{position:fixed;inset:0;z-index:99;background:#000 url(fire-tv-poster.jpg) center/cover no-repeat;opacity:0;pointer-events:none;transition:opacity .45s ease}.fireov.on{opacity:1;pointer-events:auto}",
".fireov video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:52% 60%}",
".fireov .fx{position:absolute;left:0;right:0;bottom:calc(3vmin + var(--safe-b,0px));text-align:center;font-size:clamp(.6rem,1.5vmin,1rem);letter-spacing:.24em;text-indent:.24em;text-transform:uppercase;color:rgba(241,230,208,.38);pointer-events:none}",
"@media(min-height:561px){.idle .igs{display:none}}@media(max-height:560px){.idle .iwel{display:none}}",
".amb{width:100%;max-width:34rem;display:flex;flex-direction:column;gap:.7rem;border:1px solid var(--line);border-radius:1rem;padding:1rem;background:linear-gradient(165deg,var(--panel2),var(--panel))}",
".amb .r{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap}.amb .slab{width:4.4rem;flex:0 0 auto}",
".tsplit{font-size:.92rem;line-height:1.6;color:#e0d0b4}.tsplit b{color:var(--gold1);font-family:var(--serif);font-size:1.05rem}",
"#gbody>.casino{animation:none;flex:1;display:flex;flex-direction:column;gap:.9rem;justify-content:center}",
".felt{border:1px solid var(--gold3);border-radius:1.2rem;padding:1rem;text-align:center;background:radial-gradient(120% 120% at 50% 0%,#6a2029,#33121a 70%);box-shadow:inset 0 0 2.4rem rgba(0,0,0,.5)}",
".felt .k,.seat .k{font-size:.66rem;letter-spacing:.24em;text-transform:uppercase;color:var(--gold2)}",
".hand{display:flex;gap:.35rem;justify-content:center;flex-wrap:wrap;min-height:4.4rem;margin:.5rem 0 .3rem}",
".pc{width:3rem;height:4.3rem;border-radius:.4rem;background:linear-gradient(160deg,#fffaf0,#eadcc0);color:#1c1410;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:var(--serif);box-shadow:0 .3rem .7rem -.2rem #000;border:1px solid #bfa878}",
".pc b{font-size:1.35rem;line-height:1}.pc i{font-style:normal;font-size:1.2rem;line-height:1}.pc.red{color:#a3212d}",
".pc.back{background:repeating-linear-gradient(45deg,#5e1c24 0 .3rem,#7d2530 .3rem .6rem);border-color:var(--gold2)}",
".hv{font-family:var(--serif);font-weight:700;font-size:1.2rem;color:var(--gold1)}.hv em{font-style:normal}.pos{color:#7fd3a0}.neg{color:#ff8d98}",
".seats{display:grid;grid-template-columns:repeat(2,1fr);gap:.6rem}",
".seat{border:1px solid var(--line);border-radius:1rem;padding:.7rem;text-align:center;background:rgba(0,0,0,.26);min-width:0}",
".seat.act{border-color:var(--gold1);box-shadow:0 0 1.4rem -.4rem var(--gold-g)}",
".seat .sn{display:flex;justify-content:space-between;align-items:baseline;gap:.4rem}.seat .sn span{font-family:var(--serif);font-weight:700;font-size:1.15rem;color:var(--fg);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.seat .sn b{font-size:.74rem;color:var(--gold2);white-space:nowrap}",
".seat .chips{justify-content:center;margin-top:.5rem;gap:.3rem}.seat .chip{font-size:.8rem;padding:.3rem .55rem}",
".turnlab{text-align:center;font-family:var(--serif);font-style:italic;font-size:1.3rem;color:#ffb9c0}",
".rwrap{display:flex;flex-direction:column;align-items:center;gap:.6rem}",
".rbox{width:min(74vw,34vh,24rem);height:min(74vw,34vh,24rem)}",
".rpl{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center}",
".rp{border:1px solid var(--line);border-radius:.8rem;padding:.4rem .7rem;background:rgba(0,0,0,.26);cursor:pointer;text-align:center;color:var(--fg);min-width:5.4rem}",
".rp.on{border-color:var(--gold1);background:linear-gradient(160deg,rgba(143,44,53,.55),rgba(94,28,36,.35))}",
".rp b{display:block;font-family:var(--serif);font-size:1.05rem}.rp small{display:block;font-size:.66rem;color:var(--gold2)}.rp em{display:block;font-style:normal;font-size:.7rem;color:var(--muted);min-height:1em}",
".rboard{display:grid;grid-template-columns:repeat(12,1fr);gap:.2rem}",
".rc{position:relative;border:1px solid var(--line2);border-radius:.3rem;background:#14100c;color:#f1e6d0;font-weight:600;font-size:.8rem;padding:.55rem 0;cursor:pointer;min-width:0}",
".rc.r{background:#8f2c35}.rc.g{background:#1f5a3d;grid-column:1/-1}.rc.o{background:rgba(0,0,0,.3);color:var(--gold1);font-size:.74rem}",
".rc.s4{grid-column:span 4}.rc.s2{grid-column:span 2}.rc.hit{outline:2px solid var(--gold1);box-shadow:0 0 1rem var(--gold-g);z-index:1}",
".rc u{position:absolute;right:.1rem;top:-.35rem;text-decoration:none;font-size:.58rem;background:var(--gold1);color:#1c1208;border-radius:999px;padding:0 .3rem;line-height:1.5}",
".rolebox{min-height:6rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3rem;margin-top:.8rem}",
".rolebox .rn{font-family:var(--serif);font-weight:700;font-size:2.4rem;color:var(--gold1)}.rolebox .rd{font-size:.9rem;color:var(--muted)}",
".plist{display:grid;grid-template-columns:repeat(2,1fr);gap:.6rem;margin-top:1rem}",
".plist .b{font-family:var(--serif);font-weight:600;font-size:1.25rem;padding:1rem .6rem}.plist .b.dead{opacity:.35;text-decoration:line-through;pointer-events:none}",
".hold{user-select:none;-webkit-user-select:none;touch-action:none}",
"@media(min-width:900px){.gcard{gap:.75rem;padding:2.3rem 1rem 1.7rem}.gcard .gi{width:4.9rem;height:4.9rem}.gcard .gi svg{width:2.4rem;height:2.4rem}.gcard .gn{font-size:1.8rem}.gcard .gd{font-size:.86rem;margin-top:.4rem}.gcard .play{display:none}}",
"@media(min-width:900px) and (min-height:1300px){",
" .pc{width:5rem;height:7.1rem;border-radius:.6rem}.pc b{font-size:2.3rem}.pc i{font-size:2rem}.hand{min-height:7.3rem;gap:.5rem}",
" .hv{font-size:1.9rem}.felt{padding:1.8rem}.felt .k,.seat .k{font-size:.9rem}",
" .seat{padding:1.1rem}.seat .sn span{font-size:1.7rem}.seat .sn b{font-size:1.05rem}#gbody .seat .chip{font-size:1.1rem;padding:.5rem .9rem}",
" .turnlab{font-size:2rem}.seats{gap:.9rem}#gbody>.casino{gap:1.4rem}",
" .rbox{width:min(80vw,34vh,36rem);height:min(80vw,34vh,36rem)}.rp{padding:.7rem 1.1rem;min-width:8rem}.rp b{font-size:1.55rem}.rp small{font-size:.95rem}.rp em{font-size:.95rem}",
" .rc{font-size:1.25rem;padding:1rem 0;border-radius:.5rem}.rc.o{font-size:1.1rem}.rc u{font-size:.8rem}.rboard{gap:.35rem}",
" .rolebox{min-height:10rem}.rolebox .rn{font-size:4.4rem}.rolebox .rd{font-size:1.4rem}",
" .plist{gap:1rem;margin-top:1.8rem}#gbody .plist .b{font-size:2rem;padding:1.6rem 1rem}",
" .amb{max-width:44rem;padding:1.5rem;gap:1.1rem}.amb .slab{width:6rem}.amb .chip{font-size:1.25rem;padding:.65rem 1.2rem}",
" .tsplit{font-size:1.3rem}.tsplit b{font-size:1.5rem}",
"}"
].join("\n");
document.head.appendChild(css);

/* ---------- zamanlayıcılar (oyun kapanınca temizlenir) ---------- */
var tms=[],ivs=[];
function later(fn,ms){var t=setTimeout(fn,ms);tms.push(t);return t;}
function every(fn,ms){var t=setInterval(fn,ms);ivs.push(t);return t;}
function clearAll(){tms.forEach(clearTimeout);ivs.forEach(clearInterval);tms=[];ivs=[];}
X.onStop(clearAll);

/* ================= SES ================= */
var AC=null,sfxOn=load("klb.sfx",true),nbuf=null;
var srnd=Math.random; /* ses kendi zarını atar: tohumlu oyun dizisi (iki ekranda aynı kart) sesin açık/kapalı olmasından etkilenmesin */
function ac(){
  if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C();}catch(e){return null;}}
  if(AC.state==="suspended"){try{AC.resume();}catch(e){}}
  return AC;
}
function noise(){if(!nbuf){var n=AC.sampleRate*2;nbuf=AC.createBuffer(1,n,AC.sampleRate);var d=nbuf.getChannelData(0);for(var i=0;i<n;i++)d[i]=srnd()*2-1;}return nbuf;}
function tone(f,t,dur,type,vol,f2){var o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.2,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}
function burst(t,dur,freq,q,vol,dest){var s=AC.createBufferSource();s.buffer=noise();var f=AC.createBiquadFilter();f.type="bandpass";f.frequency.value=freq;f.Q.value=q||1;var g=AC.createGain();
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(dest||AC.destination);s.start(t,srnd());s.stop(t+dur+.05);}
/* oyun sesleri için ek sentezler: boğuk trompet (caz vuruşu), süpürme, trampet, zil */
function brass(f,t,dur,vol){var o=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain();o.type="sawtooth";o.frequency.setValueAtTime(f*.985,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);
  lp.type="lowpass";lp.Q.value=1.4;lp.frequency.setValueAtTime(f*1.3,t);lp.frequency.exponentialRampToValueAtTime(f*5.5,t+.07);lp.frequency.exponentialRampToValueAtTime(f*1.8,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.035);g.gain.setValueAtTime(vol*.8,t+Math.max(.06,dur*.55));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(lp);lp.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}
function sweep(t,dur,f1,f2,vol,q){var s=AC.createBufferSource();s.buffer=noise();var f=AC.createBiquadFilter();f.type="bandpass";f.Q.value=q||1.2;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(f2,t+dur);
  var g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*.4);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t,srnd());s.stop(t+dur+.05);}
function crash(t,vol,len){var s=AC.createBufferSource();s.buffer=noise();var f=AC.createBiquadFilter();f.type="highpass";f.frequency.value=5200;var g=AC.createGain();
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+(len||1.4));s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t,srnd());s.stop(t+(len||1.4)+.05);}
function roll(t,len){var n=Math.floor(len/.05);for(var k=0;k<n;k++)burst(t+k*.05+srnd()*.008,.055,1900,.9,.03+.11*(k/n));tone(110,t+len,.3,"sine",.26,50);crash(t+len,.1,1.3);}
function chord(fs,t,dur,vol){fs.forEach(function(f){brass(f,t,dur,vol);});}
X.sfx=function(n,v){
  if(!sfxOn||(X.quiet&&X.quiet())||!ac())return;var t=AC.currentTime+.01,i;if(typeof v!=="number")v=1;
  switch(n){
    case "tick":burst(t,.03,2600,3,.22);break;
    case "ding":tone(1318,t,.5,"sine",.2);tone(1976,t+.08,.7,"sine",.12);break;
    case "ok":tone(784,t,.14,"triangle",.18);tone(1046,t+.12,.14,"triangle",.18);tone(1568,t+.24,.4,"triangle",.18);break;
    case "no":tone(196,t,.32,"sawtooth",.1,140);tone(147,t+.02,.34,"square",.05,104);break;
    case "beep":tone(880,t,.12,"sine",.18);break;
    case "go":tone(1320,t,.45,"sine",.22);break;
    case "pass":tone(330,t,.13,"triangle",.13,240);break;
    case "end":tone(523,t,.2,"triangle",.18);tone(392,t+.2,.2,"triangle",.18);tone(262,t+.4,.6,"triangle",.18);break;
    case "win": /* kısa caz fanfarı: üç vuruş, sonra parlak akor ve zil */
      brass(392,t,.13,.07);brass(523,t+.15,.13,.07);brass(659,t+.3,.13,.07);chord([523,659,784,988],t+.46,1.3,.045);tone(110,t+.46,.3,"sine",.22,55);crash(t+.46,.09,1.6);
      for(i=0;i<16;i++)burst(t+.6+srnd()*1.4,.05,2200+srnd()*2600,1.5,.07);break;
    case "sting":brass(392,t,.1,.06);chord([262,330,392,440,587],t+.12,.9,.04);tone(98,t+.12,.25,"sine",.2,50);crash(t+.12,.06,1);break; /* kısa caz vuruşu */
    case "peg":burst(t,.018,2600+900*v,4,.08+.14*v);burst(t+.004,.03,950,2,.05+.06*v);break; /* çark çivisi, v: hız 0..1 */
    case "whoosh":sweep(t,.5,350,2600,.16);break;
    case "ball":for(i=0;i<5;i++)burst(t+i*.045+srnd()*.02,.012,4800+srnd()*2200,6,.05+.05*v);break; /* rulet bilyesi */
    case "drop":[0,.13,.23,.3,.35].forEach(function(d,k){burst(t+d,.018,4200,5,.2-k*.03);});break; /* bilye cebe oturur */
    case "coins":for(i=0;i<7;i++){burst(t+i*.065,.04,4000+srnd()*900,6,.18);burst(t+i*.065+.02,.03,3300,6,.1);}break;
    case "deal":sweep(t,.13,1800,5200,.11,.8);break; /* kart kayar */
    case "flip":burst(t,.025,2400,1.5,.18);burst(t+.07,.04,1300,1,.15);break;
    case "clink":tone(2637,t,.9,"sine",.07);tone(3960,t,.55,"sine",.04);tone(5280,t+.005,.3,"sine",.025);burst(t,.012,6000,4,.09);break; /* kadeh tokuşur */
    case "pop":burst(t,.03,900,1,.32);tone(430,t,.08,"sine",.16,120);break; /* mantar */
    case "tock":burst(t,.02,1900,3,.09);tone(1100,t,.045,"square",.018,700);break; /* geri sayım */
    case "tense":burst(t,.02,2600,3,.13);tone(1500,t,.05,"square",.028,900);tone(62,t,.2,"sine",.22,40);break;
    case "heart":tone(64,t,.16,"sine",.26,40);tone(58,t+.2,.2,"sine",.2,38);break;
    case "buzz":tone(110,t,.75,"sawtooth",.075);tone(116,t,.75,"square",.04);break; /* süre bitti */
    case "bust":tone(165,t,.38,"sawtooth",.08,95);break;
    case "gong":tone(98,t,2.6,"sine",.2);tone(145,t,1.9,"sine",.06);tone(497,t,1.2,"sine",.03);burst(t,.08,600,1,.12);break;
    case "roll":roll(t,1.5);break; /* trampet + zil: açıklamadan önce (1,5 sn) */
    case "shot":burst(t,.03,2200,.8,.3);burst(t,.35,260,.7,.5);tone(78,t,.32,"sine",.3,38);break; /* boğuk el silahı (Mafya) */
    case "gavel":[0,.24].forEach(function(d){burst(t+d,.05,850,1,.4);tone(190,t+d,.11,"triangle",.12,95);});break;
    case "owl":tone(420,t,.32,"sine",.045,380);tone(400,t+.45,.5,"sine",.045,340);break;
    case "chip":burst(t,.04,4200,6,.28);burst(t+.05,.04,3600,6,.2);break;
    case "card":burst(t,.09,1500,.7,.18);break;
    case "night":tone(110,t,2.4,"sine",.16);tone(165,t+.3,2.2,"sine",.09);tone(131,t+.6,2,"sine",.05);tone(420,t+1.5,.32,"sine",.04,380);tone(400,t+1.95,.5,"sine",.04,340);break;
    case "bell":tone(1760,t,1.2,"sine",.18);tone(2637,t,.9,"sine",.07);break;
    case "relayOn":relay(t,true);break;
    case "relayOff":relay(t,false);break;
  }
};
/* Tapo prizinin içindeki rölenin sesi: kontak çarpması (sert, kısa tık), plastik gövdenin boğuk tınısı, kontağın bir kez sekmesi.
   Kapanırken yay geri çeker: daha tok ve alçak "klak", sonunda küçük bir tıkırtı. */
function relay(t,on){
  var out=AC.createGain();out.gain.value=1;out.connect(AC.destination);
  var hp=AC.createBiquadFilter();hp.type="highpass";hp.frequency.value=on?2400:1700;hp.connect(out);
  burst(t,on?.009:.013,on?4300:3100,.8,on?.55:.62,hp);                 /* kontak */
  burst(t+.001,.03,on?900:620,1.4,on?.22:.32,out);                     /* gövde */
  var o=AC.createOscillator(),g=AC.createGain();o.type="triangle";     /* yayın tok vuruşu */
  o.frequency.setValueAtTime(on?260:190,t);o.frequency.exponentialRampToValueAtTime(on?150:85,t+.05);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(on?.16:.24,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+(on?.05:.08));
  o.connect(g);g.connect(out);o.start(t);o.stop(t+.12);
  burst(t+(on?.011:.017),.006,on?3800:2600,1,on?.18:.22,hp);           /* sekme */
  burst(t+(on?.019:.029),.004,on?3500:2300,1,on?.08:.1,hp);
  setTimeout(function(){try{out.disconnect();}catch(e){}},400);
}
X.audio={ac:ac,tone:tone,burst:burst,brass:brass,sweep:sweep,crash:crash,chord:chord,roll:roll,on:function(){return sfxOn&&!(X.quiet&&X.quiet());}};
X.needGuests=function(g,m){needGuests(g,m);};X.later=later;X.every=every;
X.setSfx=function(v){sfxOn=!!v;save("klb.sfx",sfxOn);paintGsfx();};
X.sfxOn=function(){return sfxOn;};
/* oyun ekranında ses düğmesi (Ayarlar'daki "ses efektleri" ile aynı ayar; diğer ekranla da eşitlenir) */
var gsfxB=null;
function paintGsfx(){if(!gsfxB)return;gsfxB.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/>'+(sfxOn?'<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>':'<path d="M17 9.5l5 5M22 9.5l-5 5"/>')+'</svg>';
  gsfxB.setAttribute("aria-label",sfxOn?"Oyun sesleri açık":"Oyun sesleri kapalı");gsfxB.title=gsfxB.getAttribute("aria-label");gsfxB.classList.toggle("off",!sfxOn);}
(function(){
  var gh=$("#ghow");if(!gh||!gh.parentNode)return;
  gsfxB=mk("button","b sm gsfx");gsfxB.id="gsfx";gsfxB.type="button";gh.parentNode.insertBefore(gsfxB,gh);paintGsfx();
  gsfxB.onclick=function(){if(X.syncing&&X.syncing())return; /* diğer ekranın dokunuşu: ayar zaten eşitlenir */
    X.setSfx(!sfxOn);if(sfxOn)X.sfx("clink");toast(sfxOn?"Oyun sesleri açık.":"Oyun sesleri kapalı.");if(X.putSet)X.putSet();};
  /* WebView: ses ancak dokunuşla açılır. Oyun ekranındaki ilk dokunuşta ses motoru uyanır ki sayaç sesleri de çalsın. */
  function wake(){if(sfxOn&&!(X.quiet&&X.quiet())&&$("#gameov").classList.contains("on"))ac();}
  document.addEventListener("pointerdown",wake,true);document.addEventListener("keydown",wake,true);
})();

/* ortam sesi: yağmur ve şömine (tarayıcıda üretilir, dosya gerekmez) */
var amb={},ambVol=load("klb.ambvol",.5);
function loopNoise(off){var s=AC.createBufferSource();s.buffer=noise();s.loop=true;s.start(0,off||0);return s;}
function ambStart(kind){
  if(!ac())return null;
  var out=AC.createGain();out.gain.value=0;out.connect(AC.destination);var nodes=[],iv;
  if(kind==="rain"){
    var a=loopNoise(0),hp=AC.createBiquadFilter();hp.type="highpass";hp.frequency.value=1100;var lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=7500;var g=AC.createGain();g.gain.value=.13;a.connect(hp);hp.connect(lp);lp.connect(g);g.connect(out);
    var b=loopNoise(.7),lp2=AC.createBiquadFilter();lp2.type="lowpass";lp2.frequency.value=240;var g2=AC.createGain();g2.gain.value=.4;b.connect(lp2);lp2.connect(g2);g2.connect(out);nodes=[a,b];
    iv=setInterval(function(){if(Math.random()<.75)burst(AC.currentTime+Math.random()*.1,.03+Math.random()*.04,2500+Math.random()*4500,5,.05+Math.random()*.07,out);},110);
  }else{
    var c=loopNoise(.3),lp3=AC.createBiquadFilter();lp3.type="lowpass";lp3.frequency.value=320;var g3=AC.createGain();g3.gain.value=.5;c.connect(lp3);lp3.connect(g3);g3.connect(out);nodes=[c];
    iv=setInterval(function(){var k=Math.random();if(k<.5)burst(AC.currentTime+Math.random()*.08,.015+Math.random()*.04,700+Math.random()*2600,2.5,.12+Math.random()*.3,out);if(k>.96)burst(AC.currentTime,.12,420,1.2,.5,out);},70);
  }
  out.gain.setTargetAtTime(ambVol,AC.currentTime,.6);
  return {out:out,stop:function(){clearInterval(iv);out.gain.setTargetAtTime(0,AC.currentTime,.3);setTimeout(function(){nodes.forEach(function(x){try{x.stop();}catch(e){}});try{out.disconnect();}catch(e){}},1500);}};
}
function ambToggle(kind){if(amb[kind]){amb[kind].stop();amb[kind]=null;}else{amb[kind]=ambStart(kind);if(!amb[kind])toast("Bu ekranda ses üretilemiyor.","warn");}paintAmb();}
function paintAmb(){$$("#ambChips .chip").forEach(function(c){c.classList.toggle("on",!!amb[c.dataset.a]);});}

(function(){
  var box=mk("div","amb",'<div class="r"><div class="slab">Kanal</div><div class="chips" id="stnChips"></div></div>'+
    '<div class="r"><div class="slab">Ses</div><input type="range" id="jvol" min="0" max="100" value="'+Math.round(X.au.volume*100)+'" aria-label="Müzik sesi"></div>'+
    '<div class="r"><div class="slab">Ortam</div><div class="chips" id="ambChips"><button class="chip" data-a="rain">Cama yağmur</button><button class="chip" data-a="fire">Şömine</button></div><input type="range" id="avol" min="0" max="100" value="'+Math.round(ambVol*100)+'" aria-label="Ortam sesi"></div>');
  var note=$("#juke .note");$("#juke").insertBefore(box,note);
  X.STN.forEach(function(st,i){var c=mk("button","chip");c.textContent=st.n;c.onclick=function(){X.jukeGo(i);};$("#stnChips").appendChild(c);});
  X.paintStn=function(){$$("#stnChips .chip").forEach(function(c,i){c.classList.toggle("on",i===X.S.juke.i);});};X.paintStn();
  /* ses kaydı diske 20 sn durulunca bir kez yazılır (TV diski gereksiz yazmada çöküyor) */
  var vsT=0;function volSave(){clearTimeout(vsT);vsT=setTimeout(function(){save("klb.vol",X.au.volume);},20000);}X.volSave=volSave;
  $("#jvol").oninput=function(){X.au.volume=this.value/100;volSave();if(X.onJuke)X.onJuke();};
  $("#avol").oninput=function(){ambVol=this.value/100;save("klb.ambvol",ambVol);["rain","fire"].forEach(function(k){if(amb[k]&&AC)amb[k].out.gain.setTargetAtTime(ambVol,AC.currentTime,.2);});};
  $$("#ambChips .chip").forEach(function(c){c.onclick=function(){ambToggle(c.dataset.a);};});
})();

/* ================= GECENİN AKIŞI ================= */
/* Gece kaydı artık g2-sync.js'teki olay günlüğünde (X.NX): her değişiklik bir olay, durum olaylardan hesaplanır.
   N her zaman güncel durumun kopyasıdır; doğrudan değiştirme — X.NX işlemlerini kullan (saveN yalnızca eski yol için yedek). */
/* eski index.html önbellekten gelip yeni app2.js ağdan geldiyse g2-sync.js yüklenmemiş olabilir: burada yükle */
if(!X.NX){try{var nxr=new XMLHttpRequest();nxr.open("GET","g2-sync.js",false);nxr.send();if(nxr.status===200)(0,eval)(nxr.responseText);}catch(e){}}
var NX=X.NX,N=NX.state(),npT=0;
NX.onChange(function(){N=NX.state();if(!npT)npT=setTimeout(function(){npT=0;paintNight();},30);});
function saveN(){NX.capture(N);N=NX.state();} /* eski kod N'yi doğrudan değiştirdiyse: farkı olaya çevir */
X.guests=function(){return N.guests.slice();};
/* Gecelik deste: her oyunun kartları gece boyu tek sırada döner; oyun yeniden açılınca kaldığı yerden devam eder.
   Sıra gecenin tohumundan (her ekranda aynı), ilerleme gece kaydında (ekranlar arasında eşitlenir) → aynı gece aynı kart gelmez. */
/* Gecelik deste 2: bu gece görülen kartlar kimlikleriyle gece kaydında (ekranlar arasında eşit) tutulur.
   Oyun açılınca önce HİÇ görülmemiş kartlar gelir (gecenin tohumuyla aynı sıra, her ekranda aynı); hepsi bitince deste yenilenir.
   Benzer kartlar (aynı konu/aynı kalıp) art arda gelmez. Havuz büyüse de görülen kart geri dönmez. */
var deckCur={};
function deckSeen(){return NX.seen();} /* gecenin tohumu değişince kendiliğinden boşalır; cihazlar arasında birleşir */
function dTxt(x){return typeof x==="string"?x:(Array.isArray(x)?(typeof x[0]==="string"?x[0]+" | "+(typeof x[1]==="string"?x[1]:""):JSON.stringify(x)):JSON.stringify(x));}
function dHash(x){x=dTxt(x);var h=0;for(var i=0;i<x.length;i++)h=(h*31+x.charCodeAt(i))|0;return (h>>>0).toString(36);}
var DSTOP={"daha":1,"olmak":1,"olsun":1,"sadece":1,"için":1,"gibi":1,"kadar":1,"boyunca":1,"bütün":1,"herkes":1,"hiçbir":1,"senin":1,"seninle":1,"olarak":1,"masada":1,"masadaki":1,"bunu":1,"şimdi":1,"bence":1,"hangi":1,"neydi":1,"nedir":1};
function dToks(x){
  var t=dTxt(x).toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9 |]/g," ").split(/[\s|]+/).filter(Boolean),o={};
  t.forEach(function(w){if(w.length>=4&&!DSTOP[w])o[w.slice(0,5)]=1;});
  if(t.length>1)o["^"+t[0]+" "+t[1]]=1; /* aynı kalıp: "ömür boyu", "bir yıl" … */
  return o;
}
function dSim(a,b){if(!a||!b)return false;for(var k in a)if(b[k])return true;return false;}
function dSpread(a){
  a=a.slice();var T=a.map(dToks);
  for(var i=1;i<a.length;i++){
    if(!dSim(T[i-1],T[i])&&!dSim(T[i-2],T[i]))continue;
    for(var j=i+1;j<Math.min(a.length,i+25);j++){
      if(!dSim(T[i-1],T[j])&&!dSim(T[i-2],T[j])){var x=a[i];a[i]=a[j];a[j]=x;var y=T[i];T[i]=T[j];T[j]=y;break;}
    }
  }
  return a;
}
X.deckArr=function(key,arr){
  arr=(arr||[]).slice();if(!arr.length)return arr;
  var s=deckSeen(),L=s[key];if(!Array.isArray(L))L=s[key]=[];
  var S={};L.forEach(function(h,i){S[h]=i+1;});
  var un=[],sn=[],dup={};arr.forEach(function(x){var h=dHash(x);if(dup[h])return;dup[h]=1;(S[h]?sn:un).push(x);});
  var kh=0;for(var i=0;i<key.length;i++)kh=(kh*31+key.charCodeAt(i))|0;
  var seed=((X.nightSeed()*7919)^kh^(L.length*2654435761))>>>0;
  /* görülmeyenler önce; hepsi görüldüyse EN ESKİ görülen önce (liste silinmez → ekranlar arası birleşir, kayıp olmaz) */
  sn.sort(function(a,b){return S[dHash(a)]-S[dHash(b)];});
  var ord=dSpread(X.dshuf(un,seed)).concat(dSpread(sn));
  deckCur[key]=ord;return ord;
};
function seenPush(key,hs){
  var s=deckSeen();if(!Array.isArray(s[key]))s[key]=[];var L=s[key],ch=false;
  hs.forEach(function(h){var k=L.indexOf(h);if(k===L.length-1&&k>-1)return;if(k>-1)L.splice(k,1);L.push(h);ch=true;});
  if(L.length>2500)L.splice(0,L.length-2500);
  if(ch)NX.seenSave();
}
X.deckUse=function(key,i){
  var o=deckCur[key];if(!o||!o.length)return;seenPush(key,[dHash(o[(i|0)%o.length])]);
};
/* bir oyunluk soru seti: görülmemişlerden n tane, hepsi hemen "görüldü" */
X.deckTake=function(key,arr,n){var o=X.deckArr(key,arr).slice(0,n);seenPush(key,o.map(dHash));return o;};
X.seenGet=function(key){var L=deckSeen()[key];return Array.isArray(L)?L.slice():[];};
X.seenAdd=function(key,hs){if(hs&&hs.length)seenPush(key,hs.map(String));};
/* masa: oyuncular + ev sahipleri (karşılamada selamlanmaz, kartın altında imza) */
X.setTable=function(gs,hs){gs=gs.map(function(s){return String(s).trim().slice(0,14);}).filter(Boolean).slice(0,10);
  var ho=(hs||[]).map(function(s){return String(s).trim();}).filter(function(s){return gs.indexOf(s)>-1;});
  NX.local(function(){NX.guestsSet(gs);NX.put("hosts",ho);});
  gs.forEach(function(v){if(X.memVisit)X.memVisit(v);});paintNight();};
X.pickGuest=function(){return N.guests.length>1?N.guests[Math.floor(Math.random()*N.guests.length)]:"";};
/* fiş, veresiye, sonuç: olay olarak. Aynalanan oyunda iki ekran aynı olayı üretir, kimlikle bir kez sayılır (g2-sync.js) */
function tk(n){return String(n).replace(/\t/g," ");}
X.debt=function(n){NX.inc("debt\t"+tk(n),1);};
X.chips=function(n){return NX.chips(n);};
X.setChips=function(n,v){var d=Math.round((+v||0)-NX.chips(n));if(d)NX.inc("chips\t"+tk(n),d);};
X.night=function(){return N;};X.saveNight=saveN; /* eski yol: doğrudan değişiklik varsa olaya çevrilir */
function ensureChips(n,need){var c=X.chips(n);if(c<need){X.debt(n);if(X.ledBuy)X.ledBuy(n,500);X.setChips(n,c+500);toast(n+" battı. Kasa 500 fiş veresiye yazdı.");}return X.chips(n);}
/* Sonuç: iki ekrandaki kopyayı oturum kimliği ayıklar (eski 3 dakikalık "aynı sonuç" süzgeci kaldırıldı: arka arkaya aynı
   kazananla oynanan rövanşı yutuyordu). Yalnızca aynı ekranda aynı sonucun 3 sn içinde ikinci kez çağrılması atlanır. */
var lastRes={k:"",t:0};
X.onResult=function(game,winners,label){
  var ws=(winners||[]).map(String),now=Date.now(),k=(NX.ctxGet()||"")+"|"+game+"|"+label+"|"+ws.join(",");
  if(k===lastRes.k&&now-lastRes.t<3000)return false;lastRes={k:k,t:now};
  ws.forEach(function(w){if(N.guests.indexOf(w)>-1)NX.inc("wins\t"+tk(w),1);});
  NX.log({g:game,w:label,ws:ws}); /* Barmen'in hafızası (memWin) olayı kaydeden cihazda bir kez işlenir */
  paintNight();return true;
};
X.teamResult=function(gid,r,tie,solo){
  var g=X.GAMES.filter(function(x){return x.id===gid;})[0],nm=g?g.nm:gid;
  if(solo)X.onResult(nm,[],"Masa · "+r[0].s+" puan");
  else if(tie)X.onResult(nm,[],"Berabere");
  else X.onResult(nm,r[0].m||[],r[0].n+((r[0].m&&r[0].m.length&&r[0].m[0]!==r[0].n)?" ("+r[0].m.join(", ")+")":""));
};

var card=mk("div","tcard wide",'<div class="k">Bu gece masada</div><div class="ngl" id="ngList"></div><div class="rw"><button class="b primary sm" id="ngEdit">Misafirler</button><button class="b sm" id="ngBill">Adisyon</button><button class="b sm" id="ngSign">Deftere imza at</button><button class="b sm" id="ngGone">Misafirler gitti</button></div>');
var tn=$(".tonight");tn.insertBefore(card,tn.firstChild);
var igs=mk("div","igs");var isig=mk("div","isig",'<img alt=""><span></span>');
(function(){var bot=$("#idle .bot"),pl=$("#idle .plaque");bot.insertBefore(isig,pl);bot.insertBefore(igs,pl.nextSibling);isig.style.display="none";})();

function paintNight(){
  var l=$("#ngList");l.innerHTML="";
  if(!N.guests.length){l.innerHTML='<span class="emp">Henüz kimse yok. Misafirleri ekle: çark isim seçsin, takımlar kurulsun, adisyon tutulsun.</span>';}
  N.guests.forEach(function(g){var c=mk("span","gc");c.textContent=g;var w=N.wins[g]||0;if(w){var e=mk("em");e.textContent=w+" galibiyet";c.appendChild(e);}l.appendChild(c);});
  var gH=N.hosts||[],gG=N.guests.filter(function(x){return gH.indexOf(x)<0;});if(!gG.length)gG=N.guests;
  igs.textContent=gG.length?("Hoş geldiniz — "+gG.join(" · ")):"";
  var gb=$("#ngGone");if(gb){gb.style.display=N.guests.length?"":"none";gb.textContent="Misafirler gitti";gb.classList.remove("ox");delete gb.dataset.sure;}
  if(X.tick)X.tick();
}
/* İlk dokunuş sorar, ikincisi yapar. */
function twoTap(btn,fn){
  if(btn.dataset.sure){clearTimeout(btn._tt);delete btn.dataset.sure;fn();return;}
  var old=btn.textContent;btn.dataset.sure="1";btn.textContent="Emin misin? Tekrar dokun";btn.classList.add("ox");
  btn._tt=setTimeout(function(){if(!btn.dataset.sure)return;delete btn.dataset.sure;btn.textContent=old;btn.classList.remove("ox");},4000);
}
/* Misafirler gidince: masa, skorlar ve fişler sıfırlanır; ekran normale döner. Müdavim listesi kalır. */
function clearGuests(){NX.reset();paintNight();if(X.onNightReset)X.onNightReset();toast("Masa boşaldı. Ekran normale döndü.");}
/* telefonla katılan ya da sesle gelen misafir masaya eklenir */
X.addGuest=function(v){v=String(v||"").replace(/\s+/g," ").trim().slice(0,18).trim();if(v)v=v.charAt(0).toLocaleUpperCase("tr")+v.slice(1);var lv=v.toLocaleLowerCase("tr");if(!v||N.guests.some(function(g){return String(g).toLocaleLowerCase("tr")===lv;})||N.guests.length>=10)return false;NX.guestAdd(v);
  var reg=load("klb.regulars",[]);if(!Array.isArray(reg))reg=[];if(reg.indexOf(v)<0){reg.unshift(v);save("klb.regulars",reg.slice(0,20));}
  if(X.memVisit)X.memVisit(v);paintNight();return true;};
$("#ngGone").onclick=function(){twoTap(this,clearGuests);};
function editGuests(done){
  var reg=load("klb.regulars",[]);if(!Array.isArray(reg))reg=[];
  modal('<h3>Bu gece kimler var?</h3><p class="mnote">İsimler oyunlarda kullanılır: çark isim seçer, takımlar kurulur, gece sonunda adisyon çıkar.</p><div class="vrow"><input class="inp" id="gname" placeholder="Misafir adı" maxlength="14" autocomplete="off"><button class="b primary" id="gadd">Ekle</button></div><div class="slab" style="margin-top:.9rem">Masadakiler — çıkarmak için dokun</div><div class="chips" id="glist" style="margin-top:.4rem;min-height:2.2rem"></div><div id="gregw"><div class="slab" style="margin-top:.9rem">Müdavimler — eklemek için dokun</div><div class="chips" id="greg" style="margin-top:.4rem"></div></div><div class="act"><button class="b" id="gclr">Misafirler gitti</button><button class="b primary" id="gok">Tamam</button></div>');
  function add(v){v=(v||"").trim();if(!v)return;if(N.guests.indexOf(v)>-1){toast(v+" zaten masada.","warn");return;}if(N.guests.length>=10){toast("Masa doldu: en fazla 10 misafir.","warn");return;}
    NX.guestAdd(v);if(reg.indexOf(v)<0){reg.unshift(v);reg=reg.slice(0,20);save("klb.regulars",reg);}if(X.memVisit)X.memVisit(v);draw();}
  function draw(){
    var gl=$("#glist");gl.innerHTML="";N.guests.forEach(function(g,i){var c=mk("button","chip on");c.textContent=g;c.onclick=function(){if(N.guests.length<=1)NX.reset();else NX.guestDel(g);draw();};gl.appendChild(c);});
    var rest=reg.filter(function(r){return N.guests.indexOf(r)<0;}),gr=$("#greg");gr.innerHTML="";$("#gregw").style.display=rest.length?"":"none";
    rest.forEach(function(r){var c=mk("button","chip");c.textContent=r;c.onclick=function(){add(r);};gr.appendChild(c);});
    $("#gclr").style.display=N.guests.length?"":"none";
    paintNight();
  }
  $("#gadd").onclick=function(){add($("#gname").value);$("#gname").value="";$("#gname").focus();};
  $("#gname").addEventListener("keydown",function(e){if(e.key==="Enter")$("#gadd").click();});
  X.onCloseM=done||null;
  $("#gok").onclick=function(){closeM();};
  $("#gclr").onclick=function(){twoTap(this,function(){X.onCloseM=null;closeM();clearGuests();});};
  draw();
}
X.editGuests=editGuests;
function fmtDate(d){var m=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];return d.getDate()+" "+m[d.getMonth()]+" "+d.getFullYear();}
function bill(){
  var d=new Date(),rows=N.guests.map(function(g){return {n:g,w:N.wins[g]||0,c:N.chips[g],d:N.debt[g]||0};});
  var played=N.log.length>0,casino=rows.some(function(r){return r.c!=null;});
  var rank=rows.slice().sort(function(a,b){return (b.w-a.w)||((b.c==null?1000:b.c)-(a.c==null?1000:a.c));});
  var h='<h3>Adisyon</h3><div class="bill"><h4>KAFKAS LOUNGE BAR</h4><div class="c">Özel Kulüp · Kış Bahçesi</div><div class="c">'+fmtDate(d)+' · '+(""+d.getHours()).padStart(2,"0")+':'+(""+d.getMinutes()).padStart(2,"0")+'</div><hr>';
  h+='<div>MASA: '+(N.guests.length?esc(N.guests.join(", ")):"—")+'</div><hr>';
  if(!played)h+='<div class="c">Henüz oyun oynanmadı.</div>';
  N.log.forEach(function(l){h+='<div class="ln"><span>'+esc(l.g)+'</span><i></i><span>'+esc(l.w)+'</span></div>';});
  if(rows.length){h+='<hr>';rank.forEach(function(r){h+='<div class="ln"><span>'+esc(r.n)+'</span><i></i><span>'+r.w+' galibiyet'+(casino?' · '+(r.c==null?1000:r.c)+' fiş':'')+(r.d?' · '+r.d+' veresiye':'')+'</span></div>';});}
  if(played&&rank.length>1){h+='<hr><div class="big">GECENİN ŞAMPİYONU: '+esc(rank[0].n.toLocaleUpperCase("tr"))+'</div><div class="big">HESABI ÖDER: '+esc(rank[rank.length-1].n.toLocaleUpperCase("tr"))+'</div>';}
  h+='<hr><div class="c">Servis dahil değildir. Racon dahildir.</div></div><div class="act"><button class="b" id="bend">Geceyi kapat</button><button class="b primary" id="bok">Tamam</button></div>';
  modal(h);
  $("#bok").onclick=closeM;
  $("#bend").onclick=function(){if(this.dataset.sure){if(X.ledArchive)X.ledArchive();NX.reset();paintNight();closeM();toast("Gece kapandı. Yeni gece için misafirleri ekle.");}else{this.dataset.sure="1";this.textContent="Emin misin? Tekrar dokun";this.classList.add("ox");}};
}
$("#ngEdit").onclick=function(){editGuests();};
$("#ngBill").onclick=bill;

/* ---------- misafir defteri ---------- */
function book(){var b=load("klb.book",[]);return Array.isArray(b)?b:[];}
function signPad(){
  modal('<h3>Misafir defteri</h3><p class="mnote">Parmağınla imzanı at. İmzalar sonraki gecelerde bar tablosunda döner.</p><div class="chips" id="sgn"></div><input class="inp" id="sgname" placeholder="İsim" maxlength="14" autocomplete="off" style="margin-top:.6rem"><canvas id="sgc" class="sigpad" width="640" height="300"></canvas><div class="act"><button class="b" id="sgview">Defteri gör</button><button class="b" id="sgclr">Temizle</button><button class="b primary" id="sgsave">Kaydet</button></div>');
  N.guests.forEach(function(g){var c=mk("button","chip");c.textContent=g;c.onclick=function(){$("#sgname").value=g;};$("#sgn").appendChild(c);});
  var cv=$("#sgc"),x=cv.getContext("2d"),down=false,drawn=false,lx=0,ly=0;
  x.lineWidth=4;x.lineCap="round";x.lineJoin="round";x.strokeStyle="#f3d9a0";
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height];}
  cv.addEventListener("pointerdown",function(e){e.preventDefault();down=true;var p=pos(e);lx=p[0];ly=p[1];try{cv.setPointerCapture(e.pointerId);}catch(err){}});
  cv.addEventListener("pointermove",function(e){if(!down)return;var p=pos(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(p[0],p[1]);x.stroke();lx=p[0];ly=p[1];drawn=true;});
  ["pointerup","pointercancel","pointerleave"].forEach(function(ev){cv.addEventListener(ev,function(){down=false;});});
  $("#sgclr").onclick=function(){x.clearRect(0,0,cv.width,cv.height);drawn=false;};
  $("#sgview").onclick=viewBook;
  $("#sgsave").onclick=function(){
    var nm=$("#sgname").value.trim();if(!nm){toast("Önce ismini yaz.","warn");return;}if(!drawn){toast("Önce imzanı at.","warn");return;}
    var b=book();b.push({n:nm,d:fmtDate(new Date()),img:cv.toDataURL("image/png")});if(b.length>30)b=b.slice(b.length-30);save("klb.book",b);
    X.sfx("ding");closeM();toast(nm+" deftere imzasını attı.");
  };
}
function viewBook(){
  var b=book();
  modal('<h3>Misafir defteri</h3>'+(b.length?'<div class="book" id="bk"></div>':'<p class="mnote">Defter henüz boş. İlk imzayı sen at.</p>')+'<div class="act"><button class="b" id="bksign">İmza at</button><button class="b primary" id="bkok">Tamam</button></div>');
  b.slice().reverse().forEach(function(e){var d=mk("div","e");var im=mk("img");im.src=e.img;im.alt="";var s=mk("span");s.textContent=e.n;var sm=mk("small");sm.textContent=e.d;d.appendChild(im);d.appendChild(s);d.appendChild(sm);
    d.onclick=function(){if(d.dataset.sure){var all=book().filter(function(q){return !(q.n===e.n&&q.d===e.d&&q.img===e.img);});save("klb.book",all);viewBook();}else{d.dataset.sure="1";sm.textContent="Silmek için tekrar dokun";}};$("#bk").appendChild(d);});
  $("#bkok").onclick=closeM;$("#bksign").onclick=signPad;
}
$("#ngSign").onclick=signPad;
var sigI=0;
function paintSig(){var b=book();if(!b.length||N.guests.length){isig.style.display="none";return;}var e=b[sigI%b.length];sigI++;isig.style.display="";$("img",isig).src=e.img;$("span",isig).textContent=e.n+" · "+e.d;}
paintSig();setInterval(function(){if(X.idleOn())paintSig();},11500);
paintNight();
/* diğer ekrandan gelen gece durumu (misafirler, skorlar, fişler) */
/* eski sürüm cihazın "night" kaydı (geçiş dönemi): olay günlüğüne taban olarak girer */
X.setNight=function(v){if(NX.legacy(v))paintNight();};

/* ---------- bekleme ekranı: misafirlere isimli karşılama ---------- */
var WPN='<div class="wpn"><i class="cn a"></i><i class="cn b"></i><i class="cn c"></i><i class="cn d"></i><div class="wk"></div><div class="wn"></div><div class="wd"><i></i></div><div class="ws"></div><div class="wr">Rezerve · Özel Masa</div></div>';
var iwel=mk("div","iwel",WPN);
$("#idleFr").insertBefore(iwel,$("#idle .topq"));
function welFill(box,c){
  var wn=$(".wn",box);$(".wk",box).textContent=c.k;wn.textContent=c.n;$(".ws",box).textContent=c.s;
  wn.className="wn"+(c.n.length>44?" sm":c.n.length>20?" md":"");
  var hs=(N.hosts||[]).filter(function(h){return N.guests.indexOf(h)>-1;});$(".wr",box).textContent=hs.length?"Ev sahipleriniz · "+joinNames(hs):"Rezerve · Özel Masa";
}
/* [çoğul, tekil] ya da ikisine de uyan tek söz */
var WG=[
  ["Masanız hazır. Buyurun.","Masan hazır. Buyur."],
  ["Barmen sizi bekliyordu.","Barmen seni bekliyordu."],
  ["Her zamanki masanız ayrıldı.","Her zamanki masan ayrıldı."],
  ["Kapıdaki listede adınız en üstteydi.","Kapıdaki listede adın en üstteydi."],
  "Paltolar vestiyere, dertler kapının dışına.",
  ["Bu gece masa sizin.","Bu gece masa senin."],
  ["Kafkas Lounge Bar sizi ağırlamaktan onur duyar.","Kafkas Lounge Bar seni ağırlamaktan onur duyar."],
  "Bu masada herkes aileden.",
  "İyi müzik, iyi dostlar, uzun bir gece.",
  "Dostlar burada. Gerisi teferruat.",
  "Saat sorulmaz; iyi geceler uzun sürer.",
  "Kadehler dolu, sohbet açık.",
  "Kapı kapandı, gece bizim.",
  ["Sizi burada görmek bu evin şerefi.","Seni burada görmek bu evin şerefi."],
  "Acele yok. Bu barda zaman ağır akar."
];
/* [üst başlık, alt söz] — tek bir misafire */
var WP=[
  ["Gecenin onur konuğu","Yerin her zaman hazır."],
  ["Baş köşe senin","Rahatına bak, gece uzun."],
  ["Ailenin dostu","Seni burada görmek ne güzel."],
  ["Bu gece şans senden yana","Kartlar açılınca söylemedi deme."],
  ["Hoş geldin","İlk kadeh evden."],
  ["Masanın gözdesi","Bu evin kapısı sana hep açık."],
  ["Eski dost","Sen geldin, gece başladı."],
  ["Özel misafir","Adın bu barın defterinde yazılı."]
];
function joinNames(a){if(a.length<2)return a.join("");return a.slice(0,-1).join(", ")+" ve "+a[a.length-1];}
var wStep=0,wSec=0,wWas=false,wG=[],wP=[];
function welCard(){
  /* ev sahipleri oyuncudur ama karşılama kartı yalnızca misafirleri selamlar */
  var hs=N.hosts||[],g=N.guests.filter(function(x){return hs.indexOf(x)<0;});if(!g.length)g=N.guests;
  var one=g.length===1,i=X.slotOf(12000);
  if(i===0||one||i%2===0){
    var s=wG[(one?i:Math.floor(i/2))%wG.length];if(Array.isArray(s))s=s[one?1:0];
    return {k:one?"Hoş geldin":"Hoş geldiniz",n:joinNames(g),s:s};
  }
  var p=wP[Math.floor(i/2)%wP.length];
  return {k:p[0],n:g[Math.floor(i/2)%g.length],s:p[1]};
}
/* Levha, üstteki replik ile alttaki tabela arasındaki boşluğa ortalanır; sığmıyorsa küçülür. Hiçbir yazı üst üste binmez. */
function welFit(){
  var fr=$("#idleFr").getBoundingClientRect(),q=$("#idle .topq").getBoundingClientRect(),b=$("#idle .bot").getBoundingClientRect(),pn=$(".wpn",iwel);
  var gap=fr.height*.03,ft=q.bottom+gap,fb=b.top-gap,h=pn.offsetHeight;
  if(!h||!fr.height||fb<=ft)return;
  var s=Math.max(.45,Math.min(1,(fb-ft)/h));
  iwel.style.top=Math.round((ft+fb)/2-fr.top)+"px";iwel.style.transform="translateY(-50%) scale("+s.toFixed(3)+")";
}
window.addEventListener("resize",function(){if(X.idleOn())welFit();});
function welPaint(){welFill(iwel,welCard());paintSig();welFit();iwel.classList.add("on");}
function welNext(){iwel.classList.remove("on");setTimeout(function(){if(X.idleOn()&&N.guests.length)welPaint();},1500);}

/* ---------- şömine: bekleme ekranındaki düğmeyle açılır, dokunana kadar döner ---------- */
var fbtn=mk("button","ifire",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 3.6 5 5.2 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .2 1.6 1 2.4 1.8 2.6-.6-3 .2-6 1.200-8.600z"/></svg><span>Şömine</span>');
$("#idleFr").appendChild(fbtn);
var fov=mk("div","fireov",'<video muted playsinline loop preload="auto" poster="fire-tv-poster.jpg"></video><div class="fx">dokun — kapat</div>');
document.body.appendChild(fov);
/* Ana sayfa videosu yalnızca görünürken oynar: bekleme ekranı, şömine ya da oyun açıkken çözücü boşta kalsın. */
var hv=$("#heroVid");
function heroSync(){
  if(!hv)return;
  var want=performance.now()>8000&&!document.hidden&&!X.idleOn()&&!fov.classList.contains("on")&&!$("#gameov").classList.contains("on")&&hv.getClientRects().length>0;
  var lite=document.documentElement.classList.contains("lite"),so=hv.querySelector("source");
  if(lite&&X.ytMode&&X.ytMode()!=="off")want=false; /* YouTube çalarken tek çözücü: vitrin posteriyle durur (TV çökmesin) */
  if(want){
    if(lite&&so&&!so.getAttribute("src")){so.setAttribute("src","hero.mp4");try{hv.load();}catch(e){}}
    if(hv.paused){try{var p=hv.play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
  }
  else{
    if(!hv.paused){try{hv.pause();}catch(e){}}
    if(lite&&so&&so.getAttribute("src")&&!heroHold){heroHold=setTimeout(function(){heroHold=0;if(hv.paused&&so.getAttribute("src")){so.removeAttribute("src");try{hv.load();}catch(e){}}},4000);} /* 4 sn görünmezse çözücüyü bırak */
  }
}
var heroHold=0;
/* Oyun Masası'ndaki canlı kurpiyer videosu (VIP lobi): uygulamada yalnızca gerçekten görünürken çözülür */
function dvSync(){
  if(!document.documentElement.classList.contains("lite"))return;
  var cover=X.idleOn()||document.hidden||fov.classList.contains("on")||$("#gameov").classList.contains("on");
  Array.prototype.forEach.call(document.querySelectorAll("#games video.dv"),function(v){
    var vis=!cover&&v.getClientRects().length>0;
    if(!vis&&v.getAttribute("src")){v.dataset.src=v.getAttribute("src");X.vFree(v);}
    else if(vis&&!v.getAttribute("src")&&v.dataset.src){v.src=v.dataset.src;try{var p=v.play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
  });
}
setInterval(dvSync,1200);
X.heroSync=heroSync;setInterval(heroSync,1200);
(new Image()).src="fire-tv-poster.jpg";
function fireSrc(){return "fire-tv.mp4";} /* TV, tablet, telefon: hepsinde aynı gerçek şömine */ /* dokununca ilk kare hazır olsun */
/* Şömine: dokunur dokunmaz ilk kare (poster) görünür; diğer videolar hemen durur ki çözücü şömineye kalsın. */
var overOn=false;
function overApi(){var B=window.KLBTapo;return X.role==="tv"&&B&&typeof B.fireOver==="function"?B:null;}
function fireOn(){
  var v=$("video",fov),OB=overApi();
  if(OB&&document.hidden){ /* TV'de YouTube uygulaması önde: şömine onun üstünde, müzik durmaz */
    var r={};try{r=JSON.parse(OB.fireOver(true))||{};}catch(e){}
    if(r.ok){overOn=true;fov.classList.add("on");X.idleHold=true;if(X.mirror)X.mirror("fire",true);return;}
  }
  X.idleHold=true;
  if(document.documentElement.classList.contains("lite")&&X.scStop)X.scStop();
  else $$("#idle video").forEach(function(iv){if(iv.classList.contains("on")){try{iv.pause();}catch(e){}}else X.vFree(iv);});
  fov.classList.add("on");heroSync();if(X.mirror)X.mirror("fire",true);if(X.ytSync)X.ytSync();
  v.onerror=function(){v.onerror=null;X.vFree(v);fireOff();toast("Şömine yüklenemedi. İnternet bağlantısını kontrol et.","warn");};
  if(!v.getAttribute("src"))v.src=fireSrc();
  try{var p=v.play();if(p&&p.catch)p.catch(function(){});}catch(e){}
}
function fireOff(){
  var was=fov.classList.contains("on");
  if(overOn){overOn=false;var OB=overApi();if(OB){try{OB.fireOver(false);}catch(e){}}}
  fov.classList.remove("on");X.idleHold=false;if(X.mirror)X.mirror("fire",false);var ym=X.ytSync?X.ytSync():"";if(was&&X.resetIdle&&!X.idleOn())X.resetIdle();
  if(X.idleOn()){
    if(document.documentElement.classList.contains("lite")){var fv=$("video",fov);X.vFree(fv); /* önce şömine çözücüsü bırakılır, sonra sahne */
      if(ym!=="saver"&&X.scResume)setTimeout(function(){if(X.idleOn()&&!X.idleHold)X.scResume();},700);}
    else{var cur=$("#idle video.on");if(cur){try{var q=cur.play();if(q&&q.catch)q.catch(function(){});}catch(e){}}else if(ym!=="saver"&&X.scResume)X.scResume();} /* koruyucu şömine açıkken geldiyse sahne hiç başlamamıştı */
  }
  heroSync();
  setTimeout(function(){if(!fov.classList.contains("on")){var v=$("video",fov);v.onerror=null;X.vFree(v);}},600);
}
fbtn.addEventListener("click",function(e){e.stopPropagation();fireOn();});
fov.addEventListener("click",function(e){e.stopPropagation();fireOff();});
X.fireOverClosed=function(){if(!overOn)return;overOn=false;fireOff();}; /* TV kumandasıyla kapatıldı */
X.fireShow=function(){ /* Kafkas yeniden önde: şömine açıksa sayfadaki şömine çalsın (gizliyken çözücü bırakılmıştı) */
  if(!fov.classList.contains("on"))return;
  if(overOn){overOn=false;var OB=overApi();if(OB){try{OB.fireOver(false);}catch(e){}}}
  var v=$("video",fov);if(document.documentElement.classList.contains("lite")&&X.scStop)X.scStop();
  if(!v.getAttribute("src"))v.src=fireSrc();try{var p=v.play();if(p&&p.catch)p.catch(function(){});}catch(e){}
};
X.fire=fireOn;X.fireOff=fireOff;X.fireIsOn=function(){return fov.classList.contains("on");};

/* isimler girilince: perde açılır, levha belirir, zil çalar */
var welov=mk("div","welov",'<div class="ww">'+WPN+'</div>'),welT=[];
document.body.appendChild(welov);
function welClose(){welT.forEach(clearTimeout);welT=[];welov.classList.remove("show");welT.push(setTimeout(function(){welov.classList.remove("open");$(".ww",welov).classList.remove("on");},900));}
function welMoment(){
  var g=N.guests;if(!g.length)return;var one=g.length===1;
  welT.forEach(clearTimeout);welT=[];
  welov.classList.remove("open");$(".ww",welov).classList.remove("on");
  welFill(welov,{k:one?"Hoş geldin":"Hoş geldiniz",n:joinNames(g),s:one?"Masan hazır. Buyur.":"Masanız hazır. Buyurun."});
  welov.classList.add("show");
  welT.push(setTimeout(function(){welov.classList.add("open");X.sfx("bell");},80));
  welT.push(setTimeout(function(){$(".ww",welov).classList.add("on");},1100));
  welT.push(setTimeout(welClose,9000));
}
welov.addEventListener("click",welClose);
X.welcome=welMoment;
$("#ngEdit").onclick=function(){var was=N.guests.slice();editGuests(function(){
  var added=N.guests.some(function(g){return was.indexOf(g)<0;});
  /* bekleme ekranı açılıyorsa karşılamayı oradaki levha yapar */
  if(added)setTimeout(function(){if(!X.idleOn()&&N.guests.length)welMoment();},60);
});};
setInterval(function(){
  var on=X.idleOn()&&N.guests.length>0;
  if(!on){if(wWas){wWas=false;iwel.classList.remove("on");}return;}
  if(!wWas){wWas=true;wStep=0;wSec=X.slotOf(12000);wG=[WG[0]].concat(X.dshuf(WG.slice(1),X.nightSeed()));wP=X.dshuf(WP.slice(),X.nightSeed()+7);setTimeout(function(){if(X.idleOn()&&N.guests.length)welPaint();},1200);return;}
  welFit();
  var wsl=X.slotOf(12000);if(wsl!==wSec){wSec=wsl;welNext();}
},1000);

/* ================= YENİ OYUNLAR ================= */
/* oyun stilleri: Sessiz Sinema, Ben Hiç, oyun sesi düğmesi (sonsuz animasyon yalnızca küçük sayaçta, son 10 sn) */
(function(){var st=document.createElement("style");st.textContent=[
".gsfx{display:inline-grid;place-items:center;padding:.45rem .6rem}.gsfx svg{width:1.25rem;height:1.25rem;display:block}.gsfx.off{opacity:.55}",
".tdot{display:inline-block;width:.62rem;height:.62rem;border-radius:50%;flex:0 0 auto;box-shadow:0 0 0 2px rgba(0,0,0,.45)}.tdot.lg{width:1.05rem;height:1.05rem;margin-right:.55rem;vertical-align:.1em}",
".sinsc .sc{align-items:center}.sinstage,.sinsum{border-top:3px solid var(--tc,var(--gold2))}.sinstage .turn b{color:var(--gold1)}.sinstage .gmed{margin:1rem auto .4rem}",
".singest{display:grid;grid-template-columns:repeat(2,1fr);gap:.4rem;margin-top:1.1rem;text-align:left}",
".singest .sgh{grid-column:1/-1;font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:var(--gold3);text-align:center}",
".singest span{font-size:.8rem;color:var(--muted);border:1px solid var(--line);border-radius:.6rem;padding:.4rem .6rem;background:rgba(0,0,0,.22);line-height:1.3}.singest span b{display:block;color:var(--gold1);font-family:var(--serif);font-size:.98rem}",
".sinhud{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.6rem;margin-bottom:.6rem}",
".sinhud .sh-t{position:relative;display:flex;align-items:center;gap:.45rem;min-width:0}",
".sinhud .sh-t span{font-family:var(--serif);font-weight:600;font-size:1.1rem;color:var(--gold1);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sinhud .sh-t b{font-family:var(--serif);font-size:1.6rem;color:#fff4dc}",
".sinhud .sh-t em{position:absolute;left:0;top:100%;font-style:normal;font-size:.8rem;font-weight:600;color:#7fd3a0;white-space:nowrap;opacity:0;pointer-events:none}.sinhud .sh-t em.go{animation:sgain 1.8s ease}",
"@keyframes sgain{0%{opacity:0;transform:translateY(.4rem)}15%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0;transform:translateY(-.3rem)}}",
".sh-c{width:4.6rem;height:4.6rem;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;border:2px solid var(--gold2);background:radial-gradient(circle at 50% 35%,#2c1e11,#0d0907);box-shadow:0 0 1.2rem -.4rem var(--gold-g)}",
".sh-c b{font-family:var(--serif);font-weight:700;font-size:1.9rem;line-height:1;color:var(--gold1);font-variant-numeric:tabular-nums lining-nums}.sh-c small{font-size:.56rem;letter-spacing:.2em;color:var(--muted);text-transform:uppercase}",
".sh-c.hot{border-color:#e0505e;box-shadow:0 0 1.4rem -.2rem var(--bordo-g);animation:shot 1s ease-in-out infinite}.sh-c.hot b{color:#ff9aa4}@keyframes shot{50%{transform:scale(1.08)}}",
".sh-p{display:flex;align-items:center;justify-content:flex-end;gap:.3rem}.sh-p span{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold3);margin-right:.2rem}",
".sh-p i{width:.7rem;height:.7rem;border-radius:50%;border:1px solid var(--bordo2)}.sh-p i.on{background:var(--bordo2);box-shadow:0 0 .5rem var(--bordo-g)}",
"#gbody>.sincard{flex:1 0 auto}",
".sincard{width:100%;min-height:clamp(14rem,38vh,30rem);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.8rem;border:1px solid var(--line2);border-top:3px solid var(--tc,var(--gold2));border-radius:1.3rem;padding:1.3rem 1.1rem;background:linear-gradient(165deg,var(--panel2),#120c07);color:var(--fg);font:inherit;cursor:pointer;text-align:center;box-shadow:0 1.4rem 3rem -1.6rem #000}",
".sincard.gold{border-color:var(--gold1);background:radial-gradient(120% 80% at 50% 0%,rgba(222,176,98,.22),transparent 60%),linear-gradient(165deg,#2a1f12,#120c07)}",
".sincard .sbs{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center}",
".sb{font-size:.66rem;letter-spacing:.16em;text-transform:uppercase;padding:.3rem .65rem;border-radius:999px;border:1px solid var(--line2);color:var(--gold1);background:rgba(0,0,0,.3)}.sb.lvo{border-color:var(--gold2)}.sb.lvz{border-color:var(--bordo2);color:#ffb9c0;background:rgba(94,28,36,.35)}",
".sb.gold{background:linear-gradient(160deg,var(--gold1),var(--gold2));color:#1c1208;border-color:var(--gold1);font-weight:700}",
".srule{display:block;max-width:30rem;padding:.6rem .9rem;border-radius:.8rem;border:1px dashed var(--bordo2);background:rgba(94,28,36,.3);font-family:var(--serif);font-style:italic;font-weight:600;font-size:1.2rem;color:#ffd7d2;line-height:1.25}",
".srule small{display:block;font-family:Inter,sans-serif;font-style:normal;font-size:.6rem;letter-spacing:.22em;text-transform:uppercase;color:#ff9aa4;margin-bottom:.2rem}",
".sface{display:flex;flex-direction:column;align-items:center;gap:.45rem}.sface.bk{display:none}.sincard.open .sface.bk{display:flex}.sincard.open .sface.fr{display:none}",
".sface .eye{width:3.6rem;height:3.6rem;border-radius:50%;display:grid;place-items:center;color:var(--gold1);border:1px solid var(--line2);background:rgba(0,0,0,.3)}.sface .eye svg{width:1.8rem;height:1.8rem}",
".sface .sh{font-family:var(--serif);font-weight:700;font-size:1.6rem;color:var(--gold1)}.sface .ss{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--faint)}",
".sface .sct{font-size:.7rem;letter-spacing:.24em;text-transform:uppercase;color:var(--gold3)}.sface .stt{font-family:var(--serif);font-weight:700;font-size:2.6rem;line-height:1.08;color:#fff0cb}.sface .swc{font-size:.85rem;color:var(--muted)}",
".sinbtn{margin-top:1rem}.sinbtn .b{flex:1;min-height:4.2rem;font-size:1.25rem}.sinbtn .b small{display:block;font-size:.66rem;font-weight:500;opacity:.8;letter-spacing:.08em}",
".sinsum .q small{font-size:1rem;color:var(--muted);font-style:italic;font-weight:400}",
".sinlog{display:flex;flex-direction:column;gap:.35rem;margin-top:1rem;max-height:40vh;overflow:auto;text-align:left}",
".sinlog>div{display:flex;align-items:center;gap:.7rem;padding:.5rem .8rem;border-radius:.7rem;border:1px solid var(--line);background:rgba(0,0,0,.22)}",
".sinlog b{width:1.5rem;text-align:center;color:#7fd3a0}.sinlog .no b{color:#ff8d98}.sinlog span{flex:1;min-width:0;font-family:var(--serif);font-weight:600;font-size:1.1rem;color:var(--fg)}.sinlog .no span{color:var(--muted)}",
".sinlog small{display:block;font-family:Inter,sans-serif;font-weight:400;font-size:.66rem;color:var(--faint);letter-spacing:.06em}.sinlog em{font-style:normal;font-weight:700;color:var(--gold1);font-size:.9rem;white-space:nowrap}.sinlog .no em{color:var(--faint);font-weight:500}",
".bhmod{justify-content:center;margin-bottom:.8rem}.count3.txt{font-size:2.2rem;min-height:4.4rem;display:flex;align-items:center;justify-content:center}",
"@media(min-width:700px) and (min-height:900px){.sface .stt{font-size:3.6rem}.srule{font-size:1.45rem}}",
"@media(min-width:900px) and (min-height:1300px){",
" .gsfx svg{width:1.6rem;height:1.6rem}",
" .sh-c{width:7.5rem;height:7.5rem}.sh-c b{font-size:3.2rem}.sh-c small{font-size:.8rem}.sinhud .sh-t span{font-size:1.7rem}.sinhud .sh-t b{font-size:2.6rem}.sinhud .sh-t em{font-size:1.15rem}",
" .sh-p i{width:1.1rem;height:1.1rem}.sh-p span{font-size:.9rem}.tdot{width:.95rem;height:.95rem}.tdot.lg{width:1.5rem;height:1.5rem}",
" .sincard{min-height:42vh;padding:2.6rem 2rem;gap:1.4rem}.sb{font-size:.95rem;padding:.45rem 1rem}.srule{font-size:1.9rem;max-width:44rem}.srule small{font-size:.85rem}",
" .sface .eye{width:6rem;height:6rem}.sface .eye svg{width:3rem;height:3rem}.sface .sh{font-size:2.8rem}.sface .ss{font-size:1rem}.sface .sct{font-size:1rem}.sface .stt{font-size:5rem}.sface .swc{font-size:1.25rem}",
" #gbody .sinbtn .b{min-height:7rem;font-size:2rem}.sinbtn .b small{font-size:1rem}",
" .singest span{font-size:1.1rem;padding:.7rem .9rem}.singest span b{font-size:1.4rem}.singest .sgh{font-size:.9rem}",
" .sinlog span{font-size:1.6rem}.sinlog small{font-size:.9rem}.sinlog em{font-size:1.25rem}.sinlog>div{padding:.8rem 1.1rem}.count3.txt{font-size:3.6rem;min-height:8rem}",
"}",
/* yatay TV: her şey tek ekrana sığsın */
"@media (orientation:landscape) and (max-height:760px){",
" .sincard{min-height:0;padding:.9rem;gap:.5rem}.sface .stt{font-size:2.2rem}.sface .eye{width:2.6rem;height:2.6rem}.sface .eye svg{width:1.4rem;height:1.4rem}",
" .sh-c{width:3.6rem;height:3.6rem}.sh-c b{font-size:1.5rem}.sinbtn{margin-top:.6rem}.sinbtn .b{min-height:3.2rem}",
" .singest{grid-template-columns:repeat(4,1fr);gap:.3rem;margin-top:.7rem}.singest span{font-size:.7rem;padding:.3rem .45rem}.singest span b{font-size:.85rem}.sinlog{max-height:34vh}",
"}"
].join("\n");document.head.appendChild(st);})();
X.IC.hat='<path d="M2.5 16.5c0 1.7 4.3 3 9.5 3s9.5-1.3 9.5-3M6 16V10a6 6 0 0 1 12 0v6M6 13.2c2.2 1.1 9.8 1.1 12 0"/>';
X.IC.spade='<path d="M12 3c-3 4-7 6-7 10a3.5 3.5 0 0 0 6.3 2.1L10 20h4l-1.3-4.9A3.5 3.5 0 0 0 19 13c0-4-4-6-7-10z"/>';
X.IC.roul='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2"/><path d="M12 3v5.8M12 15.2V21M3 12h5.8M15.2 12H21"/>';
X.IC.mask='<path d="M4 5h16v6a8 8 0 0 1-16 0zM8.5 9.5h.01M15.5 9.5h.01M9 14c1.5 1.3 4.5 1.3 6 0"/>';
X.IC.glass='<path d="M7 3h10l-1 9a4 4 0 0 1-8 0zM12 16v5M8.5 21h7M7.6 8h8.8"/>';
X.IC.dice='<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>';

/* ---- Sessiz Sinema: kartlar ----
   g: anlatanın kategori işareti; k / o / z: kolay (1 puan) / orta (2) / zor (3) */
var SIN={
 "Yerli Film":{g:"Film: eski kamerayı kolundan çevir",
  k:["Hababam Sınıfı","Eşkıya","G.O.R.A.","Recep İvedik","Vizontele","Babam ve Oğlum","Tosun Paşa","Yedinci Koğuştaki Mucize","Kolpaçino","Düğün Dernek","Neşeli Günler","Çöpçüler Kralı","Organize İşler","Süt Kardeşler","Eyyvah Eyvah","Arabesk"],
  o:["Selvi Boylum Al Yazmalım","Züğürt Ağa","Kibar Feyzo","Issız Adam","Her Şey Çok Güzel Olacak","Şaban Oğlu Şaban","Hokkabaz","Av Mevsimi","Müslüm","Ayla","A.R.O.G.","Dedemin İnsanları","Propaganda","Kelebeğin Rüyası","Gönül Yarası","Kutsal Damacana"],
  z:["Kış Uykusu","Bir Zamanlar Anadolu’da","Ağır Roman","Sevmek Zamanı","Davaro","Masumiyet","Uzak","Muhsin Bey","Pek Yakında","Mustang","Ahlat Ağacı","Yol"]},
 "Yabancı Film":{g:"Film: eski kamerayı kolundan çevir",
  k:["Titanik","Aslan Kral","Evde Tek Başına","Harry Potter","Örümcek Adam","Jurassic Park","Buz Devri","Kayıp Balık Nemo","Rocky","Terminatör","Joker","Avatar","Karayip Korsanları","Hızlı ve Öfkeli","Yıldız Savaşları","Shrek","Batman","Süpermen","King Kong","Rambo"],
  o:["Baba","Gladyatör","Forrest Gump","Yüzüklerin Efendisi","Matrix","Görevimiz Tehlike","Geleceğe Dönüş","Hayalet Avcıları","Kara Şövalye","Esaretin Bedeli","Yeşil Yol","Kuzuların Sessizliği","Dövüş Kulübü","Cesur Yürek","Piyanist","Kill Bill","Truman Show","Yaralı Yüz","Karate Kid","Mumya"],
  z:["Başlangıç","Yıldızlararası","Ucuz Roman","Sıkı Dostlar","Casino","Kazablanka","Ölü Ozanlar Derneği","Amerikan Güzeli","Otomatik Portakal","Parazit","Şeytan Marka Giyer","Benjamin Button’ın Tuhaf Hikâyesi","Bir Zamanlar Amerika’da","Uçurtma Avcısı"]},
 "Dizi":{g:"Dizi: iki parmakla havaya ekran çiz",
  k:["Kurtlar Vadisi","Avrupa Yakası","Leyla ile Mecnun","Bizimkiler","Çocuklar Duymasın","Behzat Ç.","Muhteşem Yüzyıl","Sihirli Annem","Arka Sokaklar","Yalan Dünya","Çukur","Ezel","Friends","Game of Thrones","La Casa de Papel","Squid Game","Prison Break","Gibi"],
  o:["Aşk-ı Memnu","Yaprak Dökümü","Süper Baba","Kardeş Payı","Ekmek Teknesi","Kuzey Güney","Kiralık Aşk","Masumlar Apartmanı","İçerde","Diriliş Ertuğrul","Doktorlar","Hayat Bilgisi","Breaking Bad","Peaky Blinders","Lost","Stranger Things","Sherlock","The Office"],
  z:["Bir Başkadır","Şahsiyet","Yabancı Damat","Bir İstanbul Masalı","Fatmagül’ün Suçu Ne?","Seksenler","Sopranos","Black Mirror","Narcos","Dexter","The Crown","Better Call Saul","Mad Men","Seinfeld","Dark"]},
 "Şarkı":{g:"Şarkı: eline hayali mikrofon al",
  k:["Şımarık","Dudu","Kuzu Kuzu","Şıkıdım","Arkadaşım Eşek","Gülpembe","Domates Biber Patlıcan","Bangır Bangır","İyi ki Doğdun","Macarena","Despacito","Gangnam Style","Hey Onbeşli","Ankara’nın Bağları"],
  o:["Bir Derdim Var","Hadi Bakalım","Firuze","Sen Ağlama","Dönence","Kış Güneşi","Uzun İnce Bir Yoldayım","Hayat Bayram Olsa","Sarı Gelin","Gesi Bağları","Bohemian Rhapsody","Billie Jean","Thriller","Yesterday","Imagine"],
  z:["Bir İhtimal Daha Var","Kaçın Kurası","Gel Gör Beni Aşk Neyledi","Islak Islak","Hotel California","Stairway to Heaven","My Way","Fly Me to the Moon","What a Wonderful World","Smells Like Teen Spirit","New York, New York"]},
 "Atasözü & Deyim":{g:"Atasözü: iki elle havada tırnak işareti",
  k:["Damlaya damlaya göl olur","Ağaç yaşken eğilir","Sakla samanı gelir zamanı","Ayağını yorganına göre uzat","Kulak misafiri olmak","Ağzı kulaklarına varmak","Burnu havada olmak","Pireyi deve yapmak","Dut yemiş bülbül gibi","Etekleri zil çalmak","Gözden düşmek","Eli kolu bağlı kalmak"],
  o:["Sütten ağzı yanan yoğurdu üfleyerek yer","Keskin sirke küpüne zarar","İşleyen demir ışıldar","Bir elin nesi var, iki elin sesi var","Dereyi görmeden paçaları sıvama","Kervan yolda düzülür","Ayvayı yemek","Dil dökmek","Kafayı yemek","Armut piş ağzıma düş","Sinek avlamak","Taş çatlasa"],
  z:["Üzüm üzüme baka baka kararır","Gülü seven dikenine katlanır","Yalancının mumu yatsıya kadar yanar","Ak akçe kara gün içindir","Tavşan dağa küsmüş, dağın haberi olmamış","Ağzıyla kuş tutmak","Kırk yılda bir","Nalıncı keseri gibi kendine yontmak","Atı alan Üsküdar’ı geçti","Kaş yapayım derken göz çıkarmak","Bin bilsen de bir bilene danış"]},
 "Ünlü & Karakter":{g:"Kişi: elinle başının üstünde taç yap",
  k:["Tarkan","Kemal Sunal","Cem Yılmaz","Barış Manço","Sezen Aksu","Mr. Bean","Charlie Chaplin","Michael Jackson","Messi","Ronaldo","Keloğlan","Nasreddin Hoca","Temel Reis","Şirinler","Pinokyo"],
  o:["Şener Şen","Müslüm Gürses","Ajda Pekkan","Zeki Müren","Adile Naşit","Türkan Şoray","Kadir İnanır","Elvis Presley","Marilyn Monroe","Einstein","Mozart","Picasso","Sherlock Holmes","James Bond","Kral Şakir"],
  z:["Münir Özkul","Fatih Terim","Freddie Mercury","Frank Sinatra","Louis Armstrong","Al Capone","Napolyon","Leonardo da Vinci","Kleopatra","Robin Hood","Drakula","Don Kişot","Gandi"]},
 "Meslek & Hareket":{g:"Hareket: doğrudan canlandır, kelime işareti yok",
  k:["Garson","Aşçı","Diş hekimi","İtfaiyeci","Kuaför","Taksi şoförü","Pilot","Bisiklete binmek","Diş fırçalamak","Yüzmek","Halay çekmek","Selfie çekmek","Kahve demlemek","Fotoğrafçı","Balıkçı"],
  o:["Cambaz","Arıcı","Dalgıç","Orkestra şefi","Sihirbaz","Heykeltıraş","Bebek bezi değiştirmek","Çadır kurmak","Karpuz seçmek","Kravat bağlamak","Bomba imha uzmanı","Paralel park etmek","Simitçi","Kaleci penaltı bekliyor"],
  z:["Arkeolog","Astronot","Ayakkabı boyacısı","Yoga hocası","Ofsayt bayrağı kaldıran yan hakem","Hazır dolap kurmak","Mısır patlatmak","Uykuda yürümek","Asansörde mahsur kalmak","Avize temizlemek","Kediye ilaç içirmek","Rüzgârda şemsiye tutmak"]},
 "Kafkas Lounge":{g:"Bar: hayali kadehini kaldır",
  k:["Mojito","Margarita","Viski","Kokteyl çalkalamak","Şerefe","Bira köpüğü","Barmen","Kadeh tokuşturmak","Puro yakmak","Plak koymak","Dans pisti","Çerez tabağı","Buzlu viski"],
  o:["Negroni","Old Fashioned","Aperol Spritz","Cin tonik","Martini","Hesabı bölmek","Son kadeh","Caz grubu","Fedora şapka","Kumarhane","Masaya içki ısmarlamak","Limon dilimi","Buz kovası"],
  z:["Espresso Martini","Whiskey Sour","Bloody Mary","Piña Colada","Kapıdaki fedai","Parolayla içeri girmek","Yasak dönemi barı","Akşamdan kalma sabah","Masada uyuklayan misafir","Kokteyle yanlışlıkla tuz koymak","Hesap gelince telefona dalmak","Bardağı ışığa tutup koklamak"]}
};
var SINCAT=Object.keys(SIN);
var SINRULE=["Sadece tek elle anlat","Arkanı dönerek anlat","Oturduğun yerden kalkmadan anlat","Yavaş çekimde anlat","Tek ayak üstünde anlat","Robot gibi anlat","Elinde kadehle anlat, dökmek yok","Dans ederek anlat","Mafya babası ağırlığıyla anlat","İlk 10 saniye eller cepte, sadece yüzünle","Her hareketten sonra reverans yap","Gözlerin kapalı anlat"];
var SINGEST=[["Kelime sayısı","parmakla göster"],["Kaçıncı kelime","o kadar parmak"],["Hece sayısı","parmakları koluna vur"],["Ses benzerliği","kulak memeni çek"],["Kısa kelime","iki parmakla küçücük"],["Tamamı","kollarınla büyük daire"],["Doğru tahmin","burnunu göster"]];
var TCOL=["#c2414f","#e0b862","#4f9f74","#6f8fd0"];
var EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
var BENHIC=["yanlış kişiye mesaj atmadım.","bir düğünde halay başı olmadım.","patronuma yalan söylemedim.","bana gelen hediyeyi başkasına vermedim.","sinemada ağlamadım.","bir ünlüyle fotoğraf çektirmedim.","uçak kaçırmadım.","karaoke yapmadım.","bir dizi için sabahlamadım.","telefonumu tuvalete düşürmedim.","eski sevgilimin profiline bakmadım.","trafik cezası yemedim.","beğenmediğim yemeğe “eline sağlık” demedim.","gece yarısı buzdolabını basmadım.","otobüste durağı kaçırmadım.","kendi kendime konuşmadım.","bir şarkının sözlerini yıllarca yanlış söylemedim.","spor salonuna yazılıp hiç gitmemezlik etmedim.","“yoldayım” deyip evden çıkmamış olmadım.","okuldan kaçmadım.","hesap gelince tuvalete gitmedim.","kaybettiğim bir bahsi ödememezlik etmedim.","bana el sallamayan birine el sallamadım.","asansörde mahsur kalmadım.","ehliyet sınavından kalmadım.","iş görüşmesine geç kalmadım.","çocukken evden kaçmayı denemedim.","denize kıyafetle girmedim.","gece üçte internetten bir şey almadım.","filmde uyuyup “çok güzeldi” demedim.","alarmı kapatıp işe geç kalmadım.","annemden gizli bir şey yapmadım.","doğum günü unutmadım.","yanlış arabaya binmeye çalışmadım.","haksız olduğumu bile bile tartışmaya devam etmedim.","yemek yakmadım.","telefonla konuşurken telefonumu aramadım.","kendi şakama en çok ben gülmedim.","misafir gelmeden beş dakika önce evi toplamadım.","toplantıda uyuyakalmadım.",
 "şifremi unutup üst üste sıfırlamadım.","kendi sesli mesajımı dinleyip utanmadım.","bir saksı çiçeği kurutmadım.","markete bir şey almaya gidip başka şeylerle dönmedim.","duşta hayali bir tartışmayı kazanmadım.","asansör aynasında poz vermedim.","bir dizinin sonunu birinden öğrenip küsmedim.","birinin adını unutup sohbeti öyle sürdürmedim.","tanımadığım birine yanlışlıkla el sallamadım.","fotoğrafta gözlerim kapalı çıkmadım.","bir tarifi yarıda bırakıp yemek sipariş etmedim.","yemeğin fotoğrafını çekmeden yemeğe başlamadım.","kayıp eşyamı elimdeyken aramadım.","bir oyunda kaybedince “bir daha!” demedim."];
var BENHIC2=["birinin mesajını okuyup görmemiş gibi yapmadım.","ilk buluşmada ekilmedim.","birinden hoşlandığımı ilk ben söylemedim.","eski sevgilimle barışmadım.","gece yarısı eski sevgiliye mesaj atmadım.","bir sevgiliden mesajla ayrılmadım.","bir sırrı “kimseye söyleme” diyerek başkasına anlatmadım.","işe gitmemek için hasta numarası yapmadım.","sosyal medyada gizli hesap açmadım.","sevgilime başkasının adıyla seslenmedim.","bir dans pistinde rezil olmadım.","sabaha karşı eve ayakkabılarım elimde girmedim.","sıkıcı bir randevudan kurtulmak için arkadaşıma “beni ara” demedim.","kıskandırmak için fotoğraf paylaşmadım.","bir sevgiliyi ailemden saklamadım.","barda tanıştığım birine sahte isim vermedim.","birinin telefonunu gizlice karıştırmadım.","bir partiden kimseye söylemeden kaçmadım.","ilk buluşmada hesabı ödemekten kaçmadım.","bu masadan birini ilk gördüğümde yanlış yargılamadım.","sarhoşken birine uzun bir itirafta bulunmadım.","bir arkadaşımın sevgilisinden hoşlanmadım.","bir tartışmadan sonra özür yerine çiçek yollamadım.","bir sınavda kopya çekmedim.","yaşımı küçük söylemedim."];
var BHQ=["Kalkan kadehler hikâyesini anlatsın; en iyisini masa seçer.","Kimse kaldırmadıysa masa yalan söylüyor olabilir.","Tek kalkan kadeh varsa hikâye şart.","Herkes kaldırdıysa barmen de bir yudum alır.","En geç kaldıran, en çok saklayandır.","Kaldırıp hemen indiren de sayılır. Kayıtlara geçti."];

function needGuests(game,min){
  $("#gbody").innerHTML=X.medal(false)+'<div class="bigcard"><div class="k">Masa boş</div><div class="q" style="font-size:1.6rem">Önce bu gece kimler var, onu söyle</div><div class="fun">Bu oyun misafir isimleriyle oynanır'+(min>1?' (en az '+min+' kişi)':'')+'.</div></div><div class="brow" style="margin-top:1rem"><button class="b primary lg" id="ngo">Misafirleri ekle</button></div>';
  $("#ngo").onclick=function(){editGuests(game);};
}

/* odak yeniden çizimde kaybolmasın (TV kumandası) */
function keepFocus(fn){var a=document.activeElement,id=a&&a.id;fn();if(id&&document.body.classList.contains("tvmode")){var e=document.getElementById(id);if(e&&!e.disabled)try{e.focus({preventScroll:true});}catch(x){}}}

/* ---- Sessiz Sinema ----
   Akış: kurulum → sahne sırası (anlatan, işaret rehberi) → perde 3·2·1 → tur (basılı tut, gör; Anladı / Pas) → tur özeti → … → trampet → kazanan.
   Rastgelelik yalnızca dokunuşlarda ve başta (deste): iki ekran aynı tohumla aynı kartları görür. Kart yalnızca basılı tutulan ekranda açılır. */
function gSinema(){
  var cfg=load("klb.cfg.sinema2",{sec:60,cats:SINCAT.slice(),lvl:"mix",tur:2,rule:true});
  if([45,60,90].indexOf(cfg.sec)<0)cfg.sec=60;
  if(!Array.isArray(cfg.cats))cfg.cats=SINCAT.slice();cfg.cats=cfg.cats.filter(function(c){return !!SIN[c];});if(!cfg.cats.length)cfg.cats=SINCAT.slice();
  if(["mix","k","o","z"].indexOf(cfg.lvl)<0)cfg.lvl="mix";if([0,1,2,3].indexOf(cfg.tur)<0)cfg.tur=2;cfg.rule=cfg.rule!==false;
  X.teamSetup({min:2,extra:function(w){
    function row(lab,id){w.appendChild(mk("div","srow",'<div class="slab">'+lab+'</div><div class="chips" id="'+id+'"></div>'));return $("#"+id);}
    var cb=row("Kategoriler","scat");
    function cats(){cb.innerHTML="";var all=cfg.cats.length===SINCAT.length;
      var h=mk("button","chip"+(all?" on":""));h.textContent="Hepsi";h.onclick=function(){cfg.cats=SINCAT.slice();cats();};cb.appendChild(h);
      SINCAT.forEach(function(c){var b=mk("button","chip"+(!all&&cfg.cats.indexOf(c)>-1?" on":""));b.textContent=c;
        b.onclick=function(){if(all)cfg.cats=[c];else{var i=cfg.cats.indexOf(c);if(i>-1){if(cfg.cats.length>1)cfg.cats.splice(i,1);}else cfg.cats.push(c);}cats();};cb.appendChild(b);});}
    cats();
    X.chipRow(row("Zorluk","slvl"),[{l:"Karışık",v:"mix"},{l:"Kolay · 1 puan",v:"k"},{l:"Orta · 2 puan",v:"o"},{l:"Zor · 3 puan",v:"z"}],cfg.lvl,function(v){cfg.lvl=v;});
    X.chipRow(row("Tur süresi","ssec"),[{l:"45 sn",v:45},{l:"60 sn",v:60},{l:"90 sn",v:90}],cfg.sec,function(v){cfg.sec=v;});
    X.chipRow(row("Her takım kaç kez sahneye çıksın?","stur"),[{l:"1 kez",v:1},{l:"2 kez",v:2},{l:"3 kez",v:3},{l:"Sınırsız",v:0}],cfg.tur,function(v){cfg.tur=v;});
    X.chipRow(row("Gizli kural ve altın kartlar","srule"),[{l:"Açık",v:true},{l:"Kapalı",v:false}],cfg.rule,function(v){cfg.rule=v;});
  }},function(teams){
    save("klb.cfg.sinema2",cfg);
    teams.forEach(function(t,i){t.col=TCOL[i%TCOL.length];});
    var deck=build(),di=0,ti=0,turns=teams.map(function(){return 0;}),rs=0,time=0,tv=null,live=false,passes=0,log=[],streak=0,cur=null;
    function build(){
      var out=[];cfg.cats.forEach(function(c){["k","o","z"].forEach(function(lv){if(cfg.lvl!=="mix"&&cfg.lvl!==lv)return;
        SIN[c][lv].forEach(function(t){out.push({c:c,t:t,lv:lv,p:lv==="k"?1:(lv==="o"?2:3)});});});});
      if(X.deckArr){var byT={};out.forEach(function(o){byT[o.t]=o;});out=X.deckArr("sinema",out.map(function(o){return o.t;})).map(function(t){return byT[t];});}else out=shuffle(out);var rules=shuffle(SINRULE),ri=0;
      out.forEach(function(it,i){var r=Math.random();if(!cfg.rule||i<2)return;if(r<.14)it.rule=rules[ri++%rules.length];else if(r>.92)it.gold=true;});
      return out;
    }
    function actor(i){var m=teams[i].m||[];return m.length?m[turns[i]%m.length]:"";}
    function tur(i){return "Tur "+(turns[i]+1)+(cfg.tur?" / "+cfg.tur:"");}
    function scores(act){return '<div class="score sinsc">'+teams.map(function(t,i){return '<div class="sc'+(i===act?" act":"")+'" data-i="'+i+'"><i class="tdot" style="background:'+t.col+'"></i><span class="n">'+esc(t.n)+'</span><span class="p">'+t.s+'</span></div>';}).join("")+'</div>';}
    function stage(){
      clearInterval(tv);tv=null;live=false;var t=teams[ti],a=actor(ti);
      $("#gbody").innerHTML=scores(ti)+'<div class="bigcard sinstage" style="--tc:'+t.col+'"><div class="k">Sahne sırası · '+tur(ti)+'</div>'+
        '<div class="q"><i class="tdot lg" style="background:'+t.col+'"></i>'+esc(t.n)+'</div>'+
        '<div class="turn">'+(a?'Anlatan: <b>'+esc(a)+'</b>':'Takımdan biri sahneye')+'</div>'+
        '<div class="fun">Ekranı yalnızca anlatan görsün. Takımı karşısına geçsin, rakip takım hakemlik etsin: konuşmak, ses çıkarmak, dudak oynatmak yok.</div>'+
        '<div class="singest"><div class="sgh">Anlatanın el kitabı</div>'+SINGEST.map(function(g){return '<span><b>'+g[0]+'</b>'+g[1]+'</span>';}).join("")+'</div></div>'+
        '<div class="brow" style="margin-top:1rem"><button class="b primary lg" id="rgo">Perdeyi aç</button><button class="b" id="tend">Oyunu bitir</button></div>';
      $("#rgo").onclick=curtain;$("#tend").onclick=final;
    }
    function curtain(){
      var n=3,t=teams[ti];
      $("#gbody").innerHTML=scores(ti)+'<div class="bigcard sinstage" style="--tc:'+t.col+'"><div class="k">Perde açılıyor · '+esc(t.n)+'</div><div class="count3" id="c3">3</div><div class="fun">'+esc(actor(ti)||"Anlatan")+', ekranı al. Kartı görmek için basılı tut; bırakınca kapanır.</div></div>';
      X.sfx("tock");
      (function step(){later(function(){n--;var c=$("#c3");if(!c)return;if(n>0){c.textContent=n;X.sfx(n===1?"tense":"tock");step();}else{X.sfx("go");round();}},850);})();
    }
    function round(){
      rs=0;log=[];passes=3;streak=0;time=cfg.sec;live=true;card();
      tv=every(function(){
        time--;var tm=$("#tm"),tb=$("#tb");
        if(tm){tm.textContent=Math.max(0,time);if(time<=10)tm.parentNode.classList.add("hot");}
        if(tb)tb.style.width=(100*Math.max(0,time)/cfg.sec)+"%";
        if(time<=0){endRound(true);return;}
        X.sfx(time<=3?"beep":(time<=10?"tense":"tock"));
      },1000);
    }
    function pips(){var h='<span>Pas</span>';for(var i=0;i<3;i++)h+='<i'+(i<passes?' class="on"':'')+'></i>';return h;}
    function card(){
      cur=deck[di%deck.length];if(X.deckUse)X.deckUse("sinema",di);var t=teams[ti],words=cur.t.split(/\s+/).length;
      var badge=(cur.gold?'<span class="sb gold">Altın kart · ×2</span>':'')+'<span class="sb lv'+cur.lv+'">'+(cur.lv==="k"?"Kolay":(cur.lv==="o"?"Orta":"Zor"))+' · '+cur.p+' puan</span>';
      keepFocus(function(){
      $("#gbody").innerHTML='<div class="sinhud"><div class="sh-t"><i class="tdot" style="background:'+t.col+'"></i><span>'+esc(t.n)+'</span><b id="rsc">'+rs+'</b><em id="gain"></em></div>'+
        '<div class="sh-c'+(time<=10?" hot":"")+'"><b id="tm">'+time+'</b><small>sn</small></div><div class="sh-p">'+pips()+'</div></div>'+
        '<div class="tbar"><i id="tb" style="width:'+(100*time/cfg.sec)+'%"></i></div>'+
        '<button type="button" class="sincard hold'+(cur.gold?" gold":"")+'" id="pk" style="--tc:'+t.col+'"><span class="sbs">'+badge+'</span>'+
          '<span class="sface fr"><span class="eye">'+EYE+'</span><span class="sh">Basılı tut, kartı gör</span><span class="ss">Yalnızca anlatan baksın</span></span>'+
          '<span class="sface bk"><span class="sct">'+esc(cur.c)+'</span><span class="stt">'+esc(cur.t)+'</span><span class="swc">'+words+' kelime · '+esc(SIN[cur.c].g)+'</span>'+(cur.rule?'<span class="srule"><small>Gizli kural · +1 puan</small>'+esc(cur.rule)+'</span>':'')+'</span>'+
        '</button>'+
        '<div class="brow sinbtn"><button class="b ox lg" id="pas">Pas <small>'+passes+' hak</small></button><button class="b ok lg" id="dogru">Anladı ✓</button></div>'+
        '<div class="brow" style="margin-top:.6rem"><button class="b sm" id="stopg">Turu bitir</button></div>';
      });
      var pk=$("#pk"),kt=null;
      function show(e){if(e&&e.preventDefault)e.preventDefault();pk.classList.add("open");}
      function hide(){pk.classList.remove("open");}
      pk.addEventListener("pointerdown",show);["pointerup","pointercancel","pointerleave"].forEach(function(ev){pk.addEventListener(ev,hide);});
      pk.addEventListener("contextmenu",function(e){e.preventDefault();});
      /* TV kumandası (Tamam tuşu): 3 sn gösterir. Diğer ekrandan yansıyan dokunuş kartı açmaz. */
      pk.onclick=function(e){if(e.detail||(X.syncing&&X.syncing()))return;show();clearTimeout(kt);kt=setTimeout(hide,3000);};
      $("#dogru").onclick=function(){
        if(!live)return;var pts=cur.p+(cur.rule?1:0),tag=[];if(cur.rule)tag.push("kural");
        if(cur.gold){pts*=2;tag.push("altın ×2");}
        streak++;if(streak%3===0){pts+=1;tag.push(streak+" doğru üst üste");}
        rs+=pts;log.push({c:cur,ok:true,p:pts,tag:tag});X.sfx(tag.length||cur.p===3?"sting":"ok");
        di++;card();flash("+"+pts+(tag.length?" · "+tag.join(", "):""));
      };
      $("#pas").onclick=function(){
        if(!live)return;
        if(passes<=0){X.sfx("bust");toast("Bu turun pas hakkı bitti. Anlatmaya devam!","warn");return;}
        passes--;streak=0;log.push({c:cur,ok:false});X.sfx("pass");di++;card();
      };
      $("#stopg").onclick=function(){endRound(false);};
    }
    function flash(txt){var g=$("#gain");if(!g)return;g.textContent=txt;g.classList.remove("go");void g.offsetWidth;g.classList.add("go");}
    function endRound(timeout){
      if(!live)return;live=false;clearInterval(tv);tv=null;
      X.sfx(timeout?"buzz":"gong");
      if(cur){log.push({c:cur,ok:false,cut:true});di++;}
      teams[ti].s+=rs;turns[ti]++;var t=teams[ti],got=rs,lg=log.slice();
      ti=(ti+1)%teams.length;
      var over=cfg.tur>0&&turns.every(function(x){return x>=cfg.tur;});
      var ok=lg.filter(function(x){return x.ok;}).length;
      var quip=got>=14?"Oscar gecesi. Kırmızı halı sizin.":(got>=8?"Alkışlar! Salon ayakta.":(got>=3?"Fena değil; ikinci perde daha iyi olur.":"Sahne korkusu. Bir yudum, bir nefes, rövanş."));
      $("#gbody").innerHTML=scores(-1)+'<div class="bigcard sinsum" style="--tc:'+t.col+'"><div class="k">'+(timeout?"Süre doldu":"Perde indi")+' · '+esc(t.n)+'</div>'+
        '<div class="q">+'+got+' puan <small>'+ok+' kart</small></div><div class="fun">'+quip+'</div>'+
        '<div class="sinlog">'+lg.map(function(x){return '<div class="'+(x.ok?"ok":"no")+'"><b>'+(x.ok?"✓":(x.cut?"…":"✗"))+'</b><span>'+esc(x.c.t)+'<small>'+esc(x.c.c)+(x.tag&&x.tag.length?" · "+esc(x.tag.join(", ")):"")+'</small></span><em>'+(x.ok?"+"+x.p:(x.cut?"yarım":"pas"))+'</em></div>';}).join("")+'</div></div>'+
        '<div class="brow" style="margin-top:1rem">'+(over?'<button class="b primary lg" id="nextr">Sonuçları aç</button>':'<button class="b primary lg" id="nextr">Sıradaki: '+esc(teams[ti].n)+'</button><button class="b" id="tend">Oyunu bitir</button>')+'</div>';
      $("#nextr").onclick=over?final:stage;if($("#tend"))$("#tend").onclick=final;
      cur=null;
    }
    function final(){
      clearInterval(tv);tv=null;live=false;
      $("#gbody").innerHTML=scores(-1)+'<div class="bigcard sinstage"><div class="k">Gecenin ödülü</div>'+X.medal(false)+'<div class="q">Ve kazanan…</div></div>';
      X.sfx("roll");later(function(){X.showWinner(teams,gSinema);},1650);
    }
    stage();
  });
}

/* ---- Ben Hiç… ----
   Okuyan sırayla döner; "3 · 2 · 1 Kadehler!" ile yapmış olanlar aynı anda kadeh kaldırır (kimse kimseye bakıp karar vermesin). */
function gBenHic(){
  var cfg=load("klb.cfg.benhic",{mod:"mix"});if(["masum","mix","cesur"].indexOf(cfg.mod)<0)cfg.mod="mix";
  var G=X.guests(),idx=0,pool=[];
  function build(){var KD=window.KLB||{},b1=BENHIC.concat(KD.benhic1||[]),b2=BENHIC2.concat(KD.benhic2||[]);pool=X.deckArr("benhic-"+cfg.mod,cfg.mod==="masum"?b1:(cfg.mod==="cesur"?b2:b1.concat(b2)));idx=0;}
  function card(){
    clearAll();var reader=G.length?G[idx%G.length]:"";
    keepFocus(function(){
    $("#gbody").innerHTML='<div class="chips bhmod" id="bhm"></div><div class="bigcard"><div class="k">Ben hiç… · '+(idx+1)+'. itiraf</div>'+(reader?'<div class="turn">Okuyan: '+esc(reader)+'</div>':'')+
      '<div class="q">… '+esc((X.deckUse("benhic-"+cfg.mod,idx),pool[idx%pool.length]))+'</div><div class="count3 bhc" id="c3"></div><div class="fun" id="bf">Yüksek sesle okunsun. Geri sayım bitince yapmış olan herkes aynı anda kadehini kaldırsın.</div></div>'+
      '<div class="brow" style="margin-top:1.1rem"><button class="b ox lg" id="kgo">3 · 2 · 1 Kadehler!</button><button class="b primary lg" id="nx">Sonraki</button></div>';
    });
    X.chipRow($("#bhm"),[{l:"Masum",v:"masum"},{l:"Karışık",v:"mix"},{l:"Cesur",v:"cesur"}],cfg.mod,function(v){cfg.mod=v;save("klb.cfg.benhic",cfg);build();card();});
    $("#kgo").onclick=function(){
      var c=3,el=$("#c3");if(!el||el.dataset.run)return;el.dataset.run="1";el.textContent=c;X.sfx("tock");$("#bf").textContent="";
      (function step(){later(function(){c--;if(!document.body.contains(el))return;
        if(c>0){el.textContent=c;X.sfx(c===1?"tense":"tock");step();}
        else{el.textContent="Kadehler havaya!";el.classList.add("txt");X.sfx("clink");later(function(){X.sfx("clink");},170);$("#bf").textContent=BHQ[idx%BHQ.length];say("Kadehler havaya!");}},800);})();
    };
    $("#nx").onclick=function(){idx++;X.sfx("flip");card();};
  }
  build();card();
}

/* ---- Mafya ---- */
var ROLE={mafya:["Mafya","Gece kurbanını seç. Gündüz kendini ele verme."],doktor:["Doktor","Her gece bir kişiyi koru. Kendini de koruyabilirsin."],dedektif:["Dedektif","Her gece bir kişiyi sorgula: mafya mı, değil mi?"],vatandas:["Vatandaş","Gündüz konuş, dinle, mafyayı bul."]};
function gMafya(){
  var names=X.guests();
  if(names.length<4){needGuests(gMafya,4);return;}
  var dtv=null,mc=names.length>=10?3:(names.length>=7?2:1),useDoc=true,useDet=names.length>=5,ps=[],nightNo=0,kill=null,saved=null;
  function alive(f){return ps.filter(function(p){return p.alive&&(!f||f(p));});}
  function setup(){
    $("#gbody").innerHTML=X.medal(false)+'<div class="bigcard"><div class="k">'+names.length+' oyuncu</div><div class="q" style="font-size:1.5rem">'+esc(names.join(" · "))+'</div><div class="fun" id="mroles"></div><div class="chips" style="justify-content:center;margin-top:.8rem" id="mopt"></div></div><div class="brow" style="margin-top:1rem"><button class="b primary lg" id="mdeal">Rolleri dağıt</button><button class="b" id="medit">Misafirleri düzenle</button></div>';
    function paint(){var v=names.length-mc-(useDoc?1:0)-(useDet?1:0);$("#mroles").textContent=mc+" mafya"+(useDoc?", 1 doktor":"")+(useDet?", 1 dedektif":"")+", "+v+" vatandaş";
      var o=$("#mopt");o.innerHTML="";[["Doktor",function(){return useDoc;},function(){useDoc=!useDoc;}],["Dedektif",function(){return useDet;},function(){useDet=!useDet;}]].forEach(function(r){var c=mk("button","chip"+(r[1]()?" on":""));c.textContent=r[0];c.onclick=function(){r[2]();if(names.length-mc-(useDoc?1:0)-(useDet?1:0)<1){r[2]();toast("En az bir vatandaş kalmalı.","warn");}paint();};o.appendChild(c);});}
    paint();
    $("#mdeal").onclick=deal;$("#medit").onclick=function(){editGuests(gMafya);};
  }
  function deal(){
    var roles=[];for(var i=0;i<mc;i++)roles.push("mafya");if(useDoc)roles.push("doktor");if(useDet)roles.push("dedektif");while(roles.length<names.length)roles.push("vatandas");
    roles=shuffle(roles);ps=names.map(function(n,i){return {n:n,role:roles[i],alive:true};});reveal(0);
  }
  function reveal(i){
    if(i>=ps.length){night();return;}
    var p=ps[i],seen=false;
    $("#gbody").innerHTML='<div class="bigcard"><div class="k">Rol dağıtımı · '+(i+1)+' / '+ps.length+'</div><div class="q">'+esc(p.n)+'</div><div class="fun">Diğerleri gözlerini kapatsın ya da arkasını dönsün.</div><div class="rolebox" id="rb"><div class="rd">Rolün gizli</div></div></div><div class="brow" style="margin-top:1rem"><button class="b ox lg hold" id="rhold">Basılı tut: rolümü göster</button><button class="b primary lg" id="rnext">Gördüm, sıradaki</button></div>';
    var rb=$("#rb"),h=$("#rhold");
    function show(e){e.preventDefault();seen=true;var mates=p.role==="mafya"?ps.filter(function(q){return q.role==="mafya"&&q!==p;}).map(function(q){return q.n;}):[];
      rb.innerHTML='<div class="rn">'+ROLE[p.role][0]+'</div><div class="rd">'+ROLE[p.role][1]+(mates.length?" Ortağın: "+esc(mates.join(", "))+".":"")+'</div>';}
    function hide(){rb.innerHTML='<div class="rd">Rolün gizli</div>';}
    h.addEventListener("pointerdown",show);["pointerup","pointercancel","pointerleave"].forEach(function(ev){h.addEventListener(ev,hide);});h.addEventListener("contextmenu",function(e){e.preventDefault();});
    h.onclick=function(e){if(e.detail)return;show(e);clearTimeout(h._t);h._t=setTimeout(hide,3000);};$("#rnext").onclick=function(){if(!seen){toast("Önce rolüne bak.","warn");return;}reveal(i+1);};
  }
  function stage(k,q,fun,list,onPick,extra){
    $("#gbody").innerHTML='<div class="bigcard"><div class="k">'+k+'</div><div class="q">'+q+'</div><div class="fun" id="sfun">'+(fun||"")+'</div>'+(list?'<div class="plist" id="pl"></div>':'')+'</div>'+(extra||'');
    if(list)list.forEach(function(p){var b=mk("button","b");b.textContent=p.n;b.onclick=function(){onPick(p,b);};$("#pl").appendChild(b);});
  }
  function night(){
    nightNo++;kill=null;saved=null;X.sfx("night");clearInterval(dtv);
    stage("Gece "+nightNo,"Şehir uyur","Herkes gözlerini kapatsın.");say("Şehir uyur. Herkes gözlerini kapatsın.");
    later(mafStep,5000);
  }
  function mafStep(){
    say("Mafya uyanır ve kurbanını seçer.");var hb=every(function(){X.sfx("heart");},1400); /* mafya seçerken kalp atışı */
    stage("Gece "+nightNo,"Mafya uyanır","Kurbanını sessizce seç.",alive(function(p){return p.role!=="mafya";}),function(p){clearInterval(hb);kill=p;X.sfx("chip");say("Mafya uyur.");stage("Gece "+nightNo,"Mafya uyur","");later(docStep,3200);});
  }
  function special(role,wake,prompt,onPick,next){
    if(!ps.some(function(p){return p.role===role;})){next();return;}
    var me=alive(function(p){return p.role===role;})[0];
    say(wake);
    if(!me){stage("Gece "+nightNo,wake.replace(/\.$/,""),prompt);later(function(){say(ROLE[role][0]+" uyur.");stage("Gece "+nightNo,ROLE[role][0]+" uyur","");later(next,3000);},7000);return;}
    stage("Gece "+nightNo,wake.replace(/\.$/,""),prompt,role==="dedektif"?alive(function(p){return p!==me;}):alive(),function(p){onPick(p,function(){say(ROLE[role][0]+" uyur.");stage("Gece "+nightNo,ROLE[role][0]+" uyur","");later(next,3000);});});
  }
  function docStep(){special("doktor","Doktor uyanır.","Bu gece kimi koruyacaksın?",function(p,done){saved=p;X.sfx("chip");done();},detStep);}
  function detStep(){special("dedektif","Dedektif uyanır.","Kimi sorgulayacaksın?",function(p,done){X.sfx("chip");stage("Gece "+nightNo,esc(p.n),p.role==="mafya"?"MAFYA.":"Mafya değil.");later(done,3500);},morning);}
  function morning(){ /* trampet, sonra gecenin haberi */
    stage("Sabah "+nightNo,"Şehir uyanıyor…","Gece neler oldu?");X.sfx("roll");later(dawn,1700);
  }
  function dawn(){
    var dead=(kill&&kill!==saved)?kill:null;if(dead)dead.alive=false;X.sfx(dead?"shot":"bell");
    var msg=dead?(dead.n+" bu gece öldürüldü."):"Bu gece kimse ölmedi. Doktor iş başındaydı.";say("Şehir uyanır. "+msg);
    if(checkWin())return;
    day(msg);
  }
  function day(msg){
    stage("Gündüz "+nightNo,esc(msg),"Tartışın, sonra oylayın. Asılacak kişiye dokunun.",alive(),function(p,b){if(b.dataset.s){lynch(p);return;}b.dataset.s=1;b.textContent=p.n+": emin misiniz?";later(function(){delete b.dataset.s;b.textContent=p.n;},4000);},'<div class="brow" style="margin-top:1rem"><button class="b" id="dtimer">2 dakika tartışma</button><button class="b" id="dnone">Kimse asılmadı</button></div>');
    $("#dnone").onclick=night;
    $("#dtimer").onclick=function(){var b=this,t=120;b.disabled=true;clearInterval(dtv);dtv=every(function(){t--;if(!document.body.contains(b)){clearInterval(dtv);return;}b.textContent="Kalan: "+t+" sn";if(t<=5&&t>0)X.sfx("beep");else if(t<=15&&t>5)X.sfx("tock");if(t===0){X.sfx("end");b.textContent="Süre doldu, oylayın";}},1000);};
  }
  function lynch(p){
    p.alive=false;X.sfx("gavel");later(function(){X.sfx(p.role==="mafya"?"sting":"no");},520);var m=p.n+" asıldı. "+(p.role==="mafya"?"Mafyaydı.":"Masumdu.");say(m);
    if(checkWin())return;
    stage("Gündüz "+nightNo,esc(m),"Gece çöküyor.",null,null,'<div class="brow" style="margin-top:1rem"><button class="b primary lg" id="mnight">Geceye geç</button></div>');
    $("#mnight").onclick=night;
  }
  function checkWin(){
    var m=alive(function(p){return p.role==="mafya";}).length,o=alive().length-m;
    if(m===0){finish(false);return true;}
    if(m>=o){finish(true);return true;}
    return false;
  }
  function finish(mafWin){
    clearAll();
    var winners=ps.filter(function(p){return (p.role==="mafya")===mafWin;}).map(function(p){return p.n;});
    $("#gbody").innerHTML='<div class="bigcard"><div class="k">Oyun bitti</div><div class="q">'+(mafWin?"Mafya kazandı":"Şehir kazandı")+'</div><div class="fun">'+(mafWin?"Şehir artık onların.":"Sokaklar bu gece güvenli.")+'</div><div class="rank">'+ps.map(function(p){return '<div class="r'+((p.role==="mafya")===mafWin?" w1":"")+'"><b>'+(p.alive?"✓":"†")+'</b><span>'+esc(p.n)+'</span><em>'+ROLE[p.role][0]+'</em></div>';}).join("")+'</div></div><div class="brow" style="margin-top:1rem"><button class="b primary lg" id="again">Yeni oyun</button></div>';
    $("#again").onclick=gMafya;X.sfx("win");X.confetti();say(mafWin?"Mafya kazandı.":"Şehir kazandı.");
    X.onResult("Mafya",winners,(mafWin?"Mafya":"Şehir")+" ("+winners.join(", ")+")");
  }
  setup();
}

/* ---- kumarhane: ortak kapanış ---- */
function casinoEnd(game,names,again){
  clearAll();
  var r=names.map(function(n){return {n:n,s:X.chips(n)};}).sort(function(a,b){return b.s-a.s;});
  var clear=r.length>1&&r[0].s>r[1].s;
  $("#gbody").innerHTML='<div class="bigcard"><div class="k">Kasa kapandı</div><div class="q">'+(clear?esc(r[0].n)+" masayı aldı":(r.length>1?"Berabere":esc(r[0].n)+": "+r[0].s+" fiş"))+'</div><div class="fun">Fişler gece boyunca cebinizde kalır; adisyonda görünür.</div><div class="rank">'+r.map(function(p,i){return '<div class="r'+(i===0&&clear?" w1":"")+'"><b>'+(i+1)+'</b><span>'+esc(p.n)+'</span><em>'+p.s+' fiş</em></div>';}).join("")+'</div></div><div class="brow" style="margin-top:1rem"><button class="b primary lg" id="again">Yeni oyun</button></div>';
  $("#again").onclick=again;
  if(clear){X.sfx("win");X.confetti();X.onResult(game,[r[0].n],r[0].n+" · "+r[0].s+" fiş");}else{X.sfx("end");X.onResult(game,[],r.length>1?"Berabere":r[0].n+" · "+r[0].s+" fiş");}
}

/* ---- Yirmi Bir ---- */
function gBJ(){
  var names=X.guests().slice(0,6);
  if(!names.length){needGuests(gBJ,1);return;}
  var deck=[],P=names.map(function(n){return {n:n,bet:100,cur:0,h:[],res:"",cls:"",dbl:false};}),dealer=[],turn=-1,phase="bet",hideC=true;
  function draw(){
    if(deck.length<15){deck=[];["♠","♥","♦","♣"].forEach(function(s){["A","2","3","4","5","6","7","8","9","10","J","Q","K"].forEach(function(r){deck.push({r:r,s:s});});});deck=shuffle(deck.concat(deck));}
    return deck.pop();
  }
  function val(h){var t=0,a=0;h.forEach(function(c){if(c.r==="A"){a++;t+=11;}else if(c.r==="K"||c.r==="Q"||c.r==="J"||c.r==="10")t+=10;else t+=+c.r;});while(t>21&&a){t-=10;a--;}return t;}
  function cardH(c,back){if(back)return '<span class="pc back"></span>';var red=c.s==="♥"||c.s==="♦";return '<span class="pc'+(red?" red":"")+'"><b>'+c.r+'</b><i>'+c.s+'</i></span>';}
  function render(){
    var h='<div class="casino"><div class="felt"><div class="k">Kasa</div><div class="hand">'+dealer.map(function(c,i){return cardH(c,hideC&&i===1);}).join("")+'</div><div class="hv">'+(dealer.length?(hideC?"?":val(dealer)):"Bahisler alınıyor")+'</div></div><div class="seats">';
    P.forEach(function(p,i){
      var inner;
      if(phase==="bet")inner='<div class="chips" data-i="'+i+'">'+[0,50,100,250,500].map(function(b){return '<button class="chip'+(p.bet===b?" on":"")+'" data-b="'+b+'">'+(b||"Pas")+'</button>';}).join("")+'</div>';
      else inner='<div class="hand">'+p.h.map(function(c){return cardH(c);}).join("")+'</div><div class="hv">'+(p.h.length?val(p.h):"—")+(p.res?' · <em class="'+p.cls+'">'+p.res+'</em>':'')+'</div>';
      h+='<div class="seat'+(i===turn?" act":"")+'"><div class="sn"><span>'+esc(p.n)+'</span><b>'+X.chips(p.n)+' fiş'+(phase!=="bet"&&p.cur?' · bahis '+p.cur:'')+'</b></div>'+inner+'</div>';
    });
    h+='</div>';
    if(phase==="bet")h+='<div class="brow"><button class="b primary lg" id="bjdeal">Kartları dağıt</button><button class="b" id="bjleave">Masadan kalk</button></div>';
    else if(phase==="play"){var p=P[turn];h+='<div class="turnlab">Sıra: '+esc(p.n)+'</div><div class="brow"><button class="b ok lg" id="bjhit">Kart</button><button class="b ox lg" id="bjstand">Dur</button>'+((p.h.length===2&&X.chips(p.n)>=p.cur*2)?'<button class="b lg" id="bjdbl">İkiye katla</button>':'')+'</div>';}
    else if(phase==="dealer")h+='<div class="turnlab">Kasa oynuyor…</div>';
    else h+='<div class="brow"><button class="b primary lg" id="bjnew">Yeni el</button><button class="b" id="bjleave">Masadan kalk</button></div>';
    h+='</div>';$("#gbody").innerHTML=h;
    $$("#gbody .seat .chips .chip").forEach(function(c){c.onclick=function(){P[+c.parentNode.dataset.i].bet=+c.dataset.b;X.sfx("chip");render();};});
    var e;
    if((e=$("#bjdeal")))e.onclick=deal;
    if((e=$("#bjleave")))e.onclick=function(){casinoEnd("Yirmi Bir",names,gBJ);};
    if((e=$("#bjnew")))e.onclick=function(){phase="bet";dealer=[];turn=-1;P.forEach(function(p){p.h=[];p.res="";p.cur=0;});render();};
    if((e=$("#bjhit")))e.onclick=function(){var p=P[turn];p.h.push(draw());X.sfx("deal");var v=val(p.h);if(v>21){later(function(){X.sfx("bust");},160);next();}else if(v===21)next();else render();};
    if((e=$("#bjstand")))e.onclick=next;
    if((e=$("#bjdbl")))e.onclick=function(){var p=P[turn];p.cur*=2;p.dbl=true;p.h.push(draw());X.sfx("chip");later(function(){X.sfx("deal");},120);next();};
  }
  function deal(){
    var any=false;
    P.forEach(function(p){p.h=[];p.res="";p.cls="";p.dbl=false;p.cur=0;if(p.bet>0){var c=ensureChips(p.n,50);p.cur=Math.min(p.bet,c);any=true;}});
    if(!any){toast("En az bir kişi bahis koymalı.","warn");return;}
    dealer=[draw(),draw()];hideC=true;P.forEach(function(p){if(p.cur>0)p.h=[draw(),draw()];});
    var nd=Math.min(8,2+2*P.filter(function(p){return p.cur>0;}).length);for(var k=0;k<nd;k++)later(function(){X.sfx("deal");},k*110); /* kartlar tek tek kayar */
    phase="play";turn=-1;next();
  }
  function next(){turn++;while(turn<P.length&&(P[turn].cur<=0||val(P[turn].h)===21))turn++;if(turn>=P.length)dealerPlay();else render();}
  function dealerPlay(){
    phase="dealer";turn=-1;hideC=false;render();X.sfx("flip");
    var live=P.some(function(p){return p.cur>0&&val(p.h)<=21;});
    (function step(){if(live&&val(dealer)<17){later(function(){dealer.push(draw());X.sfx("deal");render();step();},800);}else later(settle,700);})();
  }
  function settle(){
    var dv=val(dealer),dbj=dv===21&&dealer.length===2,pos=false,nat=false;
    P.forEach(function(p){
      if(p.cur<=0){p.res="Pas";p.cls="";return;}
      var v=val(p.h),bj=v===21&&p.h.length===2&&!p.dbl,d;
      if(v>21)d=-p.cur;else if(bj&&!dbj){d=Math.round(p.cur*1.5);nat=true;}else if(dbj&&!bj)d=-p.cur;else if(dv>21||v>dv)d=p.cur;else if(v===dv)d=0;else d=-p.cur;
      X.setChips(p.n,X.chips(p.n)+d);p.res=d>0?"+"+d:(d<0?"−"+(-d):"Berabere");p.cls=d>0?"pos":(d<0?"neg":"");if(d>0)pos=true;
    });
    phase="done";X.sfx(pos?"coins":"end");if(nat)later(function(){X.sfx("sting");},380);render();
  }
  render();
}

/* ---- Rulet ---- */
var RORD=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
var RRED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
function rcol(n){return n===0?"g":(RRED.indexOf(n)>-1?"r":"b");}
var SPOT={d1:"1–12",d2:"13–24",d3:"25–36",lo:"1–18",odd:"Tek",red:"Kırmızı",black:"Siyah",even:"Çift",hi:"19–36"};
function gRulet(){
  var names=X.guests().slice(0,6);
  if(!names.length){needGuests(gRulet,1);return;}
  var bets={},out={},cur=0,amt=100,rot=0,busy=false,hit=null;
  $("#gbody").innerHTML='<div class="casino"><div class="rwrap"><div class="wheelbox rbox"><canvas id="rc" width="1120" height="1120"></canvas><div class="wheelptr"></div><div class="wheelhub" id="rhub">ÇEVİR</div></div><div class="wresult" id="rres" style="min-height:2.4rem">Bahisler açık.</div></div><div class="rpl" id="rpl"></div><div class="chips" id="ramt" style="justify-content:center"></div><div class="rboard" id="rboard"></div><div class="brow"><button class="b primary lg" id="rspin">Çevir</button><button class="b" id="rclear">Bahisleri temizle</button><button class="b" id="rleave">Masadan kalk</button></div></div>';
  X.chipRow($("#ramt"),[{l:"50 fiş",v:50},{l:"100 fiş",v:100},{l:"250 fiş",v:250}],amt,function(v){amt=v;});
  function label(s){return s.charAt(0)==="n"?s.slice(1):SPOT[s];}
  function players(){
    var b=$("#rpl");b.innerHTML="";
    names.forEach(function(n,i){var d=mk("button","rp"+(i===cur?" on":""));var bt=bets[n];
      d.innerHTML='<b></b><small>'+X.chips(n)+' fiş</small><em class="'+(out[n]?out[n].c:"")+'"></em>';$("b",d).textContent=n;$("em",d).textContent=bt?(label(bt.s)+" · "+bt.a):(out[n]?out[n].t:"bahis yok");
      d.onclick=function(){cur=i;players();};b.appendChild(d);});
  }
  function board(){
    var b=$("#rboard");b.innerHTML="";
    function cell(s,txt,cls){var c=mk("button","rc "+cls+(hit===s?" hit":""));c.textContent=txt;var who=names.filter(function(n){return bets[n]&&bets[n].s===s;});if(who.length){var u=mk("u");u.textContent=who.map(function(n){return n.charAt(0).toLocaleUpperCase("tr");}).join("");c.appendChild(u);}c.onclick=function(){place(s);};b.appendChild(c);}
    cell("n0","0","g");
    [3,2,1].forEach(function(row){for(var k=0;k<12;k++){var num=k*3+row;cell("n"+num,""+num,rcol(num));}});
    ["d1","d2","d3"].forEach(function(s){cell(s,SPOT[s],"o s4");});
    ["lo","odd","red","black","even","hi"].forEach(function(s){cell(s,SPOT[s],"o s2"+(s==="red"?" r":""));});
  }
  function place(s){
    if(busy)return;var n=names[cur],c=ensureChips(n,50);
    bets[n]={s:s,a:Math.min(amt,c)};delete out[n];hit=null;X.sfx("chip");
    for(var k=1;k<=names.length;k++){var j=(cur+k)%names.length;if(!bets[names[j]]){cur=j;break;}}
    players();board();
  }
  function wheel(){
    var c=$("#rc");if(!c)return;var x=c.getContext("2d"),n=37,R=274,cx=280,cy=280,seg=2*Math.PI/n;
    x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,560,560);
    for(var i=0;i<n;i++){var a0=i*seg+rot,a1=a0+seg,num=RORD[i],k=rcol(num);
      x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a0,a1);x.closePath();x.fillStyle=k==="g"?"#1f5a3d":(k==="r"?"#8f2c35":"#14100c");x.fill();x.strokeStyle="rgba(222,180,104,.5)";x.lineWidth=1;x.stroke();
      x.save();x.translate(cx,cy);x.rotate((a0+a1)/2);x.textAlign="right";x.fillStyle="#f1e6d0";x.font="700 17px Inter, sans-serif";x.fillText(""+num,R-10,6);x.restore();}
    x.beginPath();x.arc(cx,cy,R,0,2*Math.PI);x.strokeStyle="#cfa55c";x.lineWidth=5;x.stroke();
    x.beginPath();x.arc(cx,cy,R*.66,0,2*Math.PI);x.fillStyle="#1a120a";x.fill();x.strokeStyle="#8d6a33";x.lineWidth=3;x.stroke();
    x.beginPath();x.arc(cx,cy,R*.5,0,2*Math.PI);x.strokeStyle="rgba(243,217,160,.3)";x.lineWidth=1;x.stroke();
  }
  function wins(s,r){
    if(s.charAt(0)==="n")return +s.slice(1)===r?35:0;
    if(r===0)return 0;
    switch(s){case "d1":return r<=12?2:0;case "d2":return r>12&&r<=24?2:0;case "d3":return r>24?2:0;case "lo":return r<=18?1:0;case "hi":return r>18?1:0;case "odd":return r%2?1:0;case "even":return r%2?0:1;case "red":return rcol(r)==="r"?1:0;case "black":return rcol(r)==="b"?1:0;}
    return 0;
  }
  function spin(){
    if(busy||!$("#rc"))return;
    if(!Object.keys(bets).length){toast("Önce bahis koyun: oyuncuyu seç, masaya dokun.","warn");return;}
    busy=true;hit=null;board();
    var res=Math.floor(Math.random()*37),idx=RORD.indexOf(res),seg=2*Math.PI/37,start=rot,fin=-Math.PI/2-(idx+.5)*seg;
    while(fin<start+10*Math.PI)fin+=2*Math.PI;
    var t0=performance.now(),dur=4600,ended=false,ls=-1,lt=0,lb=0,dropped=false;$("#rres").textContent="…";X.sfx("whoosh");
    function finish(){
      if(ended)return;ended=true;rot=fin%(2*Math.PI);busy=false;if(!$("#rc"))return;wheel();
      var k=rcol(res),any=false,jack=false;
      names.forEach(function(n){var b=bets[n];if(!b)return;var m=wins(b.s,res),d=m?b.a*m:-b.a;X.setChips(n,X.chips(n)+d);out[n]={t:(d>0?"+":"−")+Math.abs(d),c:d>0?"pos":"neg"};if(d>0){any=true;if(b.s.charAt(0)==="n")jack=true;}});
      bets={};hit="n"+res;$("#rres").textContent=res+(k==="g"?" · yeşil":(k==="r"?" · kırmızı":" · siyah"));
      X.sfx(any?"coins":"end");if(jack)later(function(){X.sfx("win");},300); /* tek sayı tuttu: fanfar */say(""+res+(k==="r"?", kırmızı":(k==="b"?", siyah":"")));players();board();
    }
    function tick(t){
      if(ended)return;if(!$("#rc")){ended=true;busy=false;return;}
      var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);rot=start+(fin-start)*e;wheel();
      var sg=Math.floor(rot/seg);if(sg!==ls&&t-lt>45){ls=sg;lt=t;X.sfx("peg",Math.max(.25,1-p));}
      if(p<.82&&t-lb>420){lb=t;X.sfx("ball",1-p);}else if(p>.9&&!dropped){dropped=true;X.sfx("drop");} /* bilye takırdar, sonra cebe düşer */
      if(p<1)requestAnimationFrame(tick);else finish();
    }
    requestAnimationFrame(tick);later(finish,dur+300);
  }
  $("#rspin").onclick=spin;$("#rhub").onclick=spin;
  $("#rclear").onclick=function(){if(busy)return;bets={};players();board();};
  $("#rleave").onclick=function(){if(!busy)casinoEnd("Rulet",names,gRulet);};
  players();board();wheel();
}

/* ---- kayıt ---- */
function ins(after,g){var i=X.GAMES.map(function(x){return x.id;}).indexOf(after);X.GAMES.splice(i<0?X.GAMES.length:i+1,0,g);}
ins("tabu",{id:"sinema",ic:"mask",nm:"Sessiz Sinema",gd:"Takımlar, geri sayım, gizli kurallar. Konuşmak yasak.",tag:"Yeni"});
ins("sinema",{id:"mafya",ic:"hat",nm:"Mafya",gd:"Şehir uyur, mafya uyanır. Ekran anlatır.",tag:"Yeni"});
ins("mafya",{id:"bj",ic:"spade",nm:"Yirmi Bir",gd:"Kasa ekranda. Fişler gece boyu sizde.",tag:"Yeni"});
ins("bj",{id:"rulet",ic:"roul",nm:"Rulet",gd:"Bahsini koy, çark dönsün.",tag:"Yeni"});
ins("kim",{id:"benhic",ic:"glass",nm:"Ben Hiç…",gd:"Üçe kadar say: yapmış olan kadehini kaldırsın.",tag:"Yeni"});
X.GAMES.push({id:"rastgele",ic:"dice",nm:"Barmen Seçsin",gd:"Kararsız masaya rastgele bir oyun."});
X.GAMEFN.sinema=gSinema;X.GAMEFN.mafya=gMafya;X.GAMEFN.bj=gBJ;X.GAMEFN.rulet=gRulet;X.GAMEFN.benhic=gBenHic;
X.HOW.sinema=["Takımlar misafir listesinden kurulur (ya da takım adlarını yaz). Kategorileri, zorluğu, süreyi ve kaç tur oynanacağını seç.","Sahne sırası ekranında anlatan belli olur; ekranı o alır, takımı karşısına geçer. Ekrandaki el kitabı işaretleri hatırlatır: kelime sayısı, hece, ses benzerliği…","“Perdeyi aç” ile 3·2·1 sayılır ve süre başlar. Anlatan karta basılı tutup kartı görür, bırakınca kart kapanır. TV kumandasında Tamam kartı 3 saniye gösterir.","Kolay kart 1, orta 2, zor 3 puan. Gizli kural kartında kurala uyarak anlatana +1, altın kart iki kat. Üst üste her 3 bilişe +1 seri puanı.","Takım bilirse “Anladı ✓”; takılırsa “Pas” (her turda 3 hak). Son 10 saniyede saat hızlanır, süre bitince düdük çalar.","Tur özeti bilinenleri ve pas geçilen kartları açar. Turlar bitince trampet çalar, kazanan ilan edilir ve gecenin defterine yazılır."];
X.HOW.mafya=["En az 4, tercihen 6 ve üzeri kişiyle oynanır. Oyuncular misafir listesinden gelir.","Herkes sırayla ekrana gelir, düğmeye basılı tutup rolünü görür: Mafya, Doktor, Dedektif ya da Vatandaş.","Gece: herkes gözünü kapatır. Ekran sırayla Mafya’yı, Doktor’u ve Dedektif’i uyandırır; uyanan sessizce ekrandan seçimini yapar.","Gündüz: ekran gece olanı açıklar. Masa tartışır ve birini asar.","Mafya biterse şehir, mafya sayısı kalanlara yetişirse mafya kazanır.","İpucu: müzik açık olsun ve ekrana herkes uzanabilsin ki kimin dokunduğu anlaşılmasın."];
X.HOW.bj=["Herkes 1.000 fişle başlar; fişler gece boyunca sizde kalır.","Bahsini seç (ya da “Pas”), “Kartları dağıt”a bas.","Sırası gelen “Kart” ister ya da “Dur” der. Amaç 21’i geçmeden kasadan yüksek olmak.","İlk iki kartla 21 yapan bir buçuk katı alır. Kasa 17’ye kadar çeker.","Batana kasa 500 fiş veresiye yazar; adisyonda görünür."];
X.HOW.rulet=["Oyuncunu seç, bahis miktarını seç, masada bir yere dokun. Her turda bir bahis.","Tek sayı 35 katı, düzine 2 katı; renk, tek-çift ve yarılar 1 katı öder. Sıfır gelirse sayı dışındaki bahisler kaybeder.","Herkes koyunca “Çevir”.","Fişler Yirmi Bir ile ortaktır ve adisyona yazılır."];
X.HOW.benhic=["Masum, Karışık ya da Cesur destesini seç.","Okuyan sırayla döner; ekrandaki “Ben hiç…” cümlesini yüksek sesle okur.","“3 · 2 · 1 Kadehler!”e bas: geri sayım bitince o şeyi yapmış olan herkes aynı anda kadehini kaldırır, bir yudum alır.","Kadeh kaldıranlardan biri hikâyesini anlatır; en iyi hikâyeyi masa seçer."];
X.renderGames();X.paintSug();

/* ================= OTOMATİK GÜNCELLEME =================
   Uygulama açık dururken de yeni sürümü yakalar: birkaç dakikada bir sayfa ve betikler yeniden okunur,
   açılıştakinden farklıysa ve kimseyi bölmeyecekse (oyun, pencere, şömine, müzik yokken; bekleme ekranında
   ya da 2 dakikadır dokunulmamışken) sayfa kendini yeniler. Misafirler, skorlar, imzalar tablette kalır. */
(function(){
  var FILES=[location.pathname,"app2.js","games-data.js","guest.js","life.js","menu.js"],base=null,pending=false,seen=null,lastTouch=Date.now();
  function hash(s){var h=5381,i=s.length;while(i)h=(h*33)^s.charCodeAt(--i);return (h>>>0)+":"+s.length;}
  function join(a){return a.map(hash).join("|");}
  function fromNet(){return Promise.all(FILES.map(function(f){return fetch(f,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.text();});})).then(join);}
  function fromCache(){
    if(!window.caches)return Promise.reject();
    return Promise.all(FILES.map(function(f){return caches.match(new URL(f,location.href).href,{ignoreSearch:true}).then(function(r){if(!r)throw 0;return r.text();});})).then(join);
  }
  function busy(){
    if($("#gameov").classList.contains("on")||$("#ov").classList.contains("on"))return true;
    if(fov.classList.contains("on")||welov.classList.contains("show"))return true;
    if(X.menuPrepOn&&X.menuPrepOn())return true; /* tarif hazırlanırken güncelleme sayfayı yenilemesin */
    if(X.S.juke&&X.S.juke.playing)return true;
    if(amb.rain||amb.fire)return true;
    var vo=$("#vov");if(vo&&vo.classList.contains("on"))return true;
    return !(X.idleOn()||Date.now()-lastTouch>120000);
  }
  function apply(){
    if(!pending||busy()||(X.updAllowed&&fullV&&!X.updAllowed(fullV)))return;
    try{
      if(Date.now()-(+sessionStorage.getItem("klb.updT")||0)<120000)return;
      sessionStorage.setItem("klb.updT",String(Date.now()));sessionStorage.setItem("klb.updIdle",X.idleOn()?"1":"");
    }catch(e){}
    try{Array.prototype.forEach.call(document.querySelectorAll("video"),function(v){if(X.vFree)X.vFree(v);});}catch(e){}
    setTimeout(function(){location.reload();},1500); /* TV: eski çözücüler bırakılmadan yeni sayfa video açınca çekirdek çöküyordu */
  }
  /* önce yalnızca sürüm numarası (8 KB, diske yazılmaz); bütün kod ancak sürüm değişince indirilir (TV'de gereksiz yazma çekirdeği çökertiyor) */
  var fullV=null;
  function check(){
    if(document.hidden)return Promise.resolve();
    return fetch("sw.js?v="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():"";}).then(function(t){
      var m=String(t).match(/klb-code-\d+/);if(m&&m[0]===fullV){apply();return;}
      return full(m?m[0]:null);},function(){});
  }
  function full(v){
    return fromNet().then(function(s){if(base===null){base=s;return;}
      /* Yayın sırasında sunucular kısa süre karışık sürüm verebilir: aynı yeni sürüm iki kez üst üste görülmeden yenileme yok. */
      if(s===base){seen=null;pending=false;}
      else if(seen===s)pending=true;
      else{seen=s;pending=false;setTimeout(check,45000);}
      fullV=(s===base||pending)?v:null;
      apply();},function(){});
  }
  /* Açılışta ekrana gelen sürüm: önbellekteki kopya (yoksa ilk ağ okuması). */
  setTimeout(function(){fromCache().then(function(s){if(base===null)base=s;},function(){});},3000);
  document.addEventListener("pointerdown",function(){lastTouch=Date.now();},{passive:true});
  document.addEventListener("keydown",function(){lastTouch=Date.now();},true); /* TV kumandası da dokunuş sayılır */
  setTimeout(check,25000);setInterval(check,180000);setInterval(apply,15000);
  window.addEventListener("online",function(){setTimeout(check,5000);});
  X.updCheck=check;X.updState=function(){return {base:base,pending:pending,busy:busy()};};
  try{if(sessionStorage.getItem("klb.updIdle")){sessionStorage.removeItem("klb.updIdle");var upT=lastTouch;setTimeout(function(){if(X.showIdle&&lastTouch===upT&&!(X.curGame&&X.curGame()))X.showIdle();},8000);}}catch(e){}
})();
/* ================= IŞIK & GÜÇ: gerçek Tapo prizleri =================
   Yalnızca tablet uygulaması 1.3+ içinde çalışır (window.KLBTapo köprüsü). Prizlere tablet ev ağından bağlanır;
   iPhone, tabletin :8787 adresindeki kumanda sayfasını kullanır. Köprü yoksa (tarayıcı, eski APK) Salon eskisi gibi kalır. */
(function(){
  var B=window.KLBTapo;if(!B||typeof B.version!=="function")return;
  var cbs={},cbn=0;
  window.KLBTapoCb=function(id,json){var f=cbs[id];delete cbs[id];var o;try{o=JSON.parse(json);}catch(e){o={ok:false,err:"Yanıt okunamadı"};}if(f)f(o);};
  function call(fn,args,done){var id=++cbn;cbs[id]=done||function(){};try{B[fn].apply(B,[id].concat(args||[]));}catch(e){delete cbs[id];(done||function(){})({ok:false,err:String(e&&e.message||e)});}}
  function info(){try{return JSON.parse(B.info())||{};}catch(e){return {};}}
  function sync(fn,args){try{return JSON.parse(B[fn].apply(B,args||[]))||{};}catch(e){return {ok:false,err:String(e&&e.message||e)};}}
  X.tapoOn=true;X.tapoCall=call;X.tapoSync=sync;

  var NM=["TV & Ses","Bar","Tablo & Perde"],LOCK=-1;
  var ICS=[X.IC.tv,X.IC.bar,'<rect x="4" y="6" width="16" height="12" rx="1"/><path d="M4 15l4-4 4 4 3-3 5 5M9 3h6"/>'];
  var SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>';
  var PLUG='<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>';
  function ic(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';}

  var css=document.createElement("style");
  css.textContent=[
    ".tile.lost .st{color:#d98c72}.tile.lock .tg{display:none}.tile.busy .tg{opacity:.55}",
    ".tile .lk{display:none;font-size:.6rem;letter-spacing:.16em;text-transform:uppercase;color:var(--gold2);border:1px solid var(--line);border-radius:999px;padding:.25rem .55rem}.tile.lock .lk{display:block}",
    ".scene.busy{opacity:.6}",
    ".idle .itapo{position:absolute;left:4vmin;bottom:calc(4vmin + var(--safe-b,0px));z-index:3;display:flex;align-items:center;gap:2.2vmin;padding:1.5vmin 2.6vmin;border-radius:999px;border:1px solid rgba(207,165,92,.35);background:rgba(10,7,5,.6);font-family:Inter,sans-serif;font-weight:600;font-size:clamp(.6rem,1.5vmin,1rem);letter-spacing:.14em;text-transform:uppercase;color:rgba(241,230,208,.5);pointer-events:none}",
    ".idle .itapo span{display:flex;align-items:center;gap:.9vmin}.idle .itapo i{width:1.1vmin;height:1.1vmin;min-width:6px;min-height:6px;border-radius:50%;background:rgba(241,230,208,.22)}",
    ".idle .itapo span.on{color:var(--gold1)}.idle .itapo span.on i{background:var(--amber,#f0a13c);box-shadow:0 0 1.2vmin var(--amber,#f0a13c)}",
    ".tset{display:flex;flex-direction:column;gap:1rem}.tset .blk{border:1px solid var(--line);border-radius:1rem;padding:.9rem 1rem;background:rgba(0,0,0,.2)}",
    ".tset .row{display:flex;align-items:center;gap:.6rem;margin-top:.55rem}.tset .row .nm{width:7.4rem;flex:0 0 auto;font-family:var(--serif);color:var(--fg)}",
    ".tset .row .inp{flex:1}.tset .row .sv{width:6.5rem;flex:0 0 auto;font-size:.78rem;color:var(--muted);text-align:right}.tset .row .sv.ok{color:var(--gold2)}.tset .row .sv.bad{color:#d98c72}",
    ".tset .ok{color:var(--gold1)}.tset .qr{display:flex;gap:1rem;align-items:center;margin-top:.6rem}.tset .qr .q{flex:0 0 auto;width:11rem;height:11rem;background:#f5ecd8;border-radius:.6rem;padding:.5rem}",
    ".tset .qr .q img,.tset .qr .q svg{width:100%;height:100%;display:block}.tset .url{font-family:var(--serif);color:var(--gold1);font-size:1.05rem;word-break:break-all}.tset .code{font-family:var(--serif);letter-spacing:.3em;font-size:1.5rem;color:var(--gold1)}",
    ".tset ol{margin:.5rem 0 0;padding-left:1.2rem;color:#d9c8ad;font-size:.82rem;line-height:1.55}"
  ].join("");
  document.head.appendChild(css);

  /* ---- Salon: sahneler + 3 priz ---- */
  var SC=[{id:"aksam",nm:"Akşam",ic:SUN},{id:"film",nm:"Film",ic:X.IC.film},{id:"kapanis",nm:"Kapanış",ic:X.IC.moon},{id:"ayar",nm:"Prizler",ic:PLUG}];
  var sr=$("#scenes"),tl=$("#tiles");sr.innerHTML="";tl.innerHTML="";
  SC.forEach(function(s){var b=mk("button","scene",'<div class="ic">'+ic(s.ic)+'</div><div class="nm">'+s.nm+'</div>');b.dataset.id=s.id;
    b.onclick=function(){if(s.id==="ayar")openSetup();else if(s.id==="kapanis"&&!b.dataset.sure){b.dataset.sure="1";$(".nm",b).textContent="Emin misin?";setTimeout(function(){delete b.dataset.sure;$(".nm",b).textContent=s.nm;},4000);}else runScene(s.id);};sr.appendChild(b);});
  var tiles=NM.map(function(n,i){
    var t=mk("div","tile",'<div class="r1"><div class="med">'+ic(ICS[i])+'</div><div class="tg"></div><div class="lk">Hep açık</div></div><div><div class="nm">'+n+'</div><div class="st">Bağlanıyor…</div></div>');
    if(i===LOCK)t.classList.add("lock");
    t.onclick=function(){if(i===0&&t.classList.contains("on")&&!t.dataset.sure){t.dataset.sure="1";toast("TV kapanacak. Eminsen bir daha bas.");setTimeout(function(){delete t.dataset.sure;},4000);return;}delete t.dataset.sure;toggle(i);};tl.appendChild(t);return t;
  });
  var itapo=mk("div","itapo",NM.map(function(n){return '<span><i></i>'+n.split(" ")[0]+'</span>';}).join(""));
  var fr=$("#idleFr");if(fr)fr.appendChild(itapo);

  var st=null,busy={};
  function short(p){
    if(!p)return "—";
    if(st&&!st.account)return "Kurulum gerekli";
    if(!p.ok){var e=p.err||"";if(/hesab/i.test(e))return "Kurulum gerekli";if(/atanmadı/.test(e))return "Priz atanmadı";if(/uyuşmadı/.test(e))return "Hesap uyuşmadı";return "Bağlantı yok";}
    if(p.locked)return p.on?"Açık · tablet bu prizde":"Kapalı";
    return p.on?"Açık":"Kapalı";
  }
  function paint(){
    if(!st||!st.plugs)return;
    var on=0;
    st.plugs.forEach(function(p,i){
      var t=tiles[i];if(!t)return;var lit=!!(p.ok&&p.on);if(lit)on++;
      var sp=itapo.children[i];if(sp)sp.classList.toggle("on",lit);
      if(busy[i])return;
      t.classList.toggle("on",lit);t.classList.toggle("lost",!p.ok);$(".st",t).textContent=short(p);
    });
    var tv=st.plugs[0]||{},art=st.plugs[2]||{},cur=null;
    if(tv.ok&&art.ok)cur=tv.on&&art.on?"aksam":tv.on?"film":(!art.on?"kapanis":null);
    $$("#scenes .scene").forEach(function(b){b.classList.toggle("on",b.dataset.id===cur);});
    var anyOk=st.plugs.some(function(p){return p.ok;});
    $("#sysTxt").textContent=!st.account?"Prizler: kurulum":anyOk?(on+" priz açık"):"Prizlere ulaşılamıyor";
  }
  X.tapoPaint=paint;
  function refresh(age,done){call("state",[age==null?1500:age],function(o){if(o&&o.plugs){st=o;paint();}if(done)done(o);});}
  var pollT=null;
  function loop(){
    clearTimeout(pollT);
    var fast=!document.hidden&&!X.idleOn()&&$("#v-salon").classList.contains("on");
    refresh(fast?1500:8000);
    pollT=setTimeout(loop,fast?5000:20000);
  }
  document.addEventListener("visibilitychange",function(){if(!document.hidden)loop();});
  $$(".tab").forEach(function(t){t.addEventListener("click",function(){setTimeout(loop,50);});});

  function toggle(i){
    if(!st||!st.account){openSetup();return;}
    var p=st.plugs&&st.plugs[i];
    if(p&&!p.ok&&/atanmadı/.test(p.err||"")){openSetup();return;}
    if(i===LOCK){toast("Bar prizi tableti de besliyor; buradan kapatılmaz. Gerekirse Tapo uygulamasından kapatın.");return;}
    if(busy[i])return;
    var t=tiles[i],want=!t.classList.contains("on");busy[i]=1;t.classList.add("busy");t.classList.toggle("on",want);
    $(".st",t).textContent=want?"Açılıyor…":"Kapanıyor…";
    call("set",[i,want],function(o){busy[i]=0;t.classList.remove("busy");
      if(!o.ok){toast(NM[i]+": "+(o.err||"olmadı"),"warn");refresh(0);return;}
      X.sfx&&X.sfx(want?"relayOn":"relayOff"); /* priz gerçekten açılıp kapandığı anda röle sesi */
      if(o.plugs){st=o;}paint();toast(NM[i]+(want?" açıldı.":" kapandı."));});
  }
  var SCN={aksam:"Akşam",film:"Film",kapanis:"Kapanış"};
  function runScene(id,quiet){
    if(!st||!st.account){openSetup();return;}
    var b=$('#scenes .scene[data-id="'+id+'"]');if(b)b.classList.add("busy");
    var was=(st&&st.plugs||[]).map(function(p){return !!(p.ok&&p.on);});
    call("scene",[id],function(o){if(b)b.classList.remove("busy");
      if(o.plugs){var k=0;o.plugs.forEach(function(p,j){var now=!!(p.ok&&p.on);if(now!==was[j]){setTimeout(function(){X.sfx&&X.sfx(now?"relayOn":"relayOff");},k*180);k++;}});st=o;paint();}
      if(o.err)toast(o.err,"warn");else if(!quiet)toast(SCN[id]+" sahnesi hazır.");});
  }
  X.tapoScene=function(id){var map={lounge:"aksam",misafir:"aksam",sinema:"film",gece:"kapanis"};runScene(map[id]||id);return true;};
  /* Sesli komut: "film", "kapanış", "tv'yi kapat", "tablo ışığını aç" … */
  /* Barmen'in aklı (yapay zekâ) için doğrudan priz/sahne işlemleri */
  X.tapoSlot=function(slot,want){if(!st||!st.account){openSetup();return false;}var t=tiles[slot];if(!t)return false;if(t.classList.contains("on")!==!!want)toggle(slot);return true;};
  X.tapoRun=function(id){if(!st||!st.account){openSetup();return false;}runScene(id,true);return true;};
  X.tapoReady=function(){return !!(st&&st.account);};
  X.tapoList=function(){return NM.map(function(n,i){return {slot:i,name:n,on:!!(tiles[i]&&tiles[i].classList.contains("on"))};});};
  X.tapoVoice=function(has,off){
    if((has("akşam")&&!has("yemeğ","öner","ne yap","ne iç","program")||has("lounge")||(has("misafir")&&has("gel","sahne","mod","var","hazır")&&!has("kaç","kim","ekle","gitti","gelme")))&&!off){runScene("aksam",true);return "Akşam sahnesi açılıyor.";}
    if(has("film","sinema")&&!off&&!has("durdur","öner","var mı","bitti")){runScene("film",true);return "Film sahnesi: tablo ışığı kapanıyor.";}
    if(has("kapanış","iyi geceler")){runScene("kapanis",true);return "Kapanış: her şey kapanıyor, bar en son.";}
    /* "ışıkları kapat" (hangisi denmeden) ya da "bütün ışıklar": oda ışıkları = Bar + Tablo & Perde */
    if(has("ışık","ışığ","lamba")&&!has("bar","kahve","tablo","perde","televizyon","tv")){
      if(!st||!st.account){openSetup();return "Önce prizleri kuralım.";}
      var wl=!off;[1,2].forEach(function(s){if(tiles[s].classList.contains("on")!==wl)toggle(s);});return "Işıklar "+(wl?"açılıyor.":"kapanıyor.");
    }
    var slot=has("televizyon","tv","ses sistemi")?0:has("bar","kahve")?1:has("tablo","perde","ışık","ışığ","abajur","lamba")?2:-1;
    if(slot<0)return "";
    if(slot===LOCK&&off)return "Bar prizi tableti besliyor; buradan kapatılmaz.";
    if(!st||!st.account){openSetup();return "Önce prizleri kuralım.";}
    var t=tiles[slot],want=!off;if(t.classList.contains("on")===want)return NM[slot]+" zaten "+(want?"açık.":"kapalı.");
    toggle(slot);return NM[slot]+(want?" açılıyor.":" kapanıyor.");
  };

  /* ---- Kurulum penceresi ---- */
  var qrLoaded=false;
  function withQr(cb){if(window.qrcode){cb();return;}if(qrLoaded)return;qrLoaded=true;var s=document.createElement("script");s.src="qr.js";s.onload=cb;s.onerror=function(){qrLoaded=false;};document.head.appendChild(s);}
  /* Tablet ⇄ TV: eşit iki ekran. Biri diğerinin kodunu bir kez girer; hesap, prizler, kod ve durum paylaşılır.
     Sonra hangisi açıksa o çalışır; ikisi açıkken her şey aynı anda olur. */
  function otherName(I){return I.peerRole==="tv"?"TV":I.peerRole==="tablet"?"Tablet":(X.role==="tv"?"Tablet":"TV");}
  function peerList(I){return (I.peers||[]).map(function(p){return (p.role==="tv"?"TV":"Tablet")+(p.online?" bağlı":" kapalı")+" · "+String(p.host||"").split(":")[0];}).join(", ");}
  X.peerText=function(){var I=info();if(!I.paired)return "Eşleşmedi";if(I.peers&&I.peers.length>1)return peerList(I);return otherName(I)+(I.peerOnline?" bağlı":" şu an ulaşılamıyor")+" · "+String(I.peer||"").split(":")[0];};
  function pairSetup(){
    var I=info(),me=X.role==="tv"?"TV":"tablet",other=X.role==="tv"?"tabletteki":"TV'deki";
    modal('<h3>Tablet ⇄ TV</h3><p class="mnote">İki ekran eşittir: hangisi açıksa prizler, müzik, oyunlar ve iPhone kumandası onunla çalışır. İkisi açıkken dokunduğunuz her şey diğerinde de olur. Eşleştirmek için '+other+' Kafkas uygulamasında <b>Salon → Prizler → iPhone</b> bölümündeki 6 karakterlik kodu buraya girin.</p>'+
      '<div class="tset"><div class="blk"><div class="slab">Durum</div><div id="prSt" style="margin:.4rem 0 .8rem"></div>'+
      '<input class="inp" id="prCode" maxlength="6" autocomplete="off" placeholder="Kod" style="text-transform:uppercase;letter-spacing:.3em;max-width:14rem">'+
      '<div class="act" style="justify-content:flex-start;margin-top:.8rem"><button class="b primary" id="prGo">Eşleştir</button><button class="b" id="prOff">Eşleşmeyi kaldır</button></div>'+
      '<p class="mnote" id="prMsg" style="margin-top:.6rem"></p></div>'+
      '<div class="blk"><div class="slab">Bu '+me+'</div><p class="mnote" style="margin:.4rem 0 0">Kod: <b class="code" style="font-size:1.1rem">'+esc(I.token||"")+'</b> · Adres: '+esc(String(I.phoneUrl||"").replace(/^http:\/\//,"").replace(/\/\?k=.*$/,"")||"Wi-Fi yok")+'</p></div></div>'+
      '<div class="act"><button class="b" id="prSkip">Şimdilik geç</button><button class="b primary" id="prOk">Kapat</button></div>');
    function paintSt(I){$("#prSt").textContent=I.paired&&I.peers&&I.peers.length>1?("Eşli: "+peerList(I)):I.paired?(otherName(I)+(I.peerOnline?" ile eşleşti, bağlı ✓":" ile eşleşti — şu an ulaşılamıyor")+" · "+String(I.peer||"").split(":")[0]):"Eşleşmedi. Bu ekran tek başına da tam çalışır.";$("#prOff").style.display=I.paired?"":"none";$("#prSkip").style.display=I.paired?"none":"";}
    paintSt(I);$("#prOk").onclick=closeM;$("#prSkip").onclick=function(){save("klb.pairSkip",1);closeM();};
    $("#prOff").onclick=function(){if(!this.dataset.sure){this.dataset.sure="1";this.textContent="Emin misin? Tekrar dokun";return;}var J=sync("unpair",[]);paintSt(J);toast("Eşleşme kaldırıldı. Bu ekranın kodu yenilendi.");};
    $("#prGo").onclick=function(){
      var c=$("#prCode").value.trim().toUpperCase();if(c.length!==6){$("#prMsg").textContent="Kod 6 karakter.";return;}
      if(c===String(I.token||"").toUpperCase()){$("#prMsg").textContent="Bu, bu ekranın kendi kodu. Diğer ekranın kodunu girin.";return;}
      $("#prMsg").textContent="Ağda diğer ekran aranıyor (10–20 sn)…";$("#prGo").disabled=true;
      call("pair",[c],function(o){$("#prGo").disabled=false;if(o&&o.ok!==false&&o.paired){$("#prMsg").textContent="Eşleşti. Hesap, prizler ve durum alındı.";paintSt(o);refresh(0);setTimeout(closeM,1200);}else $("#prMsg").textContent=(o&&o.err)||"Olmadı.";});
    };
    setTimeout(function(){var e=$("#prCode");if(e&&!I.paired)e.focus();},300);
  }
  X.pairSetup=pairSetup;X.tvSetup=pairSetup;
  function openSetup(){
    var I=info();
    modal('<h3>Prizler · Işık &amp; Güç</h3><p class="mnote">Üç Tapo prizi ev Wi-Fi\'si üzerinden doğrudan bu tabletten yönetilir; buluta gitmez.</p><div class="tset">'+
      '<div class="blk" id="tsAcc"></div>'+
      '<div class="blk"><div class="slab">Prizler</div><div id="tsRows"></div><div class="act" style="justify-content:flex-start;margin-top:.8rem"><button class="b primary" id="tsScan">Prizleri otomatik bul</button><button class="b" id="tsSave">IP\'leri kaydet</button></div><p class="mnote" id="tsMsg" style="margin:.6rem 0 0"></p></div>'+
      '<div class="blk"><div class="slab">iPhone</div><div id="tsPh"></div></div>'+
      '<div class="blk"><div class="slab">Tablet ⇄ TV</div><div class="row"><span id="tsPeer"></span><span style="flex:1"></span><button class="b sm" id="tsPair">Eşleştir…</button></div></div>'+
      '</div><div class="act"><button class="b primary" id="tsOk">Kapat</button></div>');
    $("#tsOk").onclick=closeM;$("#tsPeer").textContent=X.peerText();$("#tsPair").onclick=function(){closeM();pairSetup();};
    paintAcc(I);paintRows(I);paintPhone(I);
    $("#tsSave").onclick=function(){
      var bad=null;for(var i=0;i<3;i++){var r=sync("setIp",[i,$("#tsIp"+i).value]);if(!r.ok)bad=NM[i]+": "+(r.err||"olmadı");}
      $("#tsMsg").textContent=bad||"Kaydedildi. Prizler deneniyor…";refresh(0,function(){paintRows(info());});
    };
    $("#tsScan").onclick=function(){
      if(!info().account){$("#tsMsg").textContent="Önce Tapo hesabını girin.";return;}
      var b=this;b.disabled=true;b.textContent="Ağ taranıyor…";$("#tsMsg").textContent="Ev ağındaki Tapo prizleri aranıyor (10–20 sn)…";
      call("scan",[],function(o){
        b.disabled=false;b.textContent="Prizleri otomatik bul";
        if(!o.ok){$("#tsMsg").textContent="Tarama olmadı: "+(o.err||"");return;}
        var f=o.found||[],pk=o.picked||[];
        var list=f.map(function(d){return (d.nick||"?")+" ("+d.ip+")"+(d.ok?"":" — "+d.err);}).join(" · ");
        $("#tsMsg").textContent=!f.length?"Ağda Tapo prizi bulunamadı. Tapo'da Üçüncü Taraf Uyumluluğu açık mı, tablet aynı Wi-Fi'de mi?":
          ("Bulunan: "+list+(pk.length<3?". Adı eşleşmeyenlerin IP'sini kutuya kendiniz yazıp kaydedin.":". Hepsi yerine yerleşti."));
        paintRows(o.info||info());refresh(0,function(){paintRows(info());});
      });
    };
  }
  function paintAcc(I){
    var b=$("#tsAcc");if(!b)return;
    if(I.account){
      b.innerHTML='<div class="slab">Tapo hesabı</div><div class="row"><span class="ok">Hesap kayıtlı ✓</span><span style="flex:1"></span><button class="b sm" id="tsAccCh">Değiştir</button></div><p class="mnote" style="margin:.5rem 0 0">Şifre tablette saklanmaz; yalnızca prizin doğrulaması için şifreli özeti tutulur.</p>';
      $("#tsAccCh").onclick=function(){paintAcc({account:false});};
      return;
    }
    b.innerHTML='<div class="slab">Tapo hesabı</div><p class="mnote" style="margin:.4rem 0 .2rem">Tapo uygulamasına girdiğiniz e-posta ve şifre. Prizler bunu ister.</p>'+
      '<div class="row"><input class="inp" id="tsEm" type="email" placeholder="Tapo e-postası" autocomplete="off" autocapitalize="off" spellcheck="false"></div>'+
      '<div class="row"><input class="inp" id="tsPw" type="password" placeholder="Tapo şifresi" autocomplete="off"><button class="b primary" id="tsAccOk">Kaydet</button></div>'+
      '<p class="mnote" style="margin:.5rem 0 0">Tablet ve TV eşleşmişse bir kez girmeniz yeter; diğerine de geçer.</p>';
    $("#tsAccOk").onclick=function(){
      var em=$("#tsEm").value.trim(),pw=$("#tsPw").value;
      if(!em||!pw){toast("E-posta ve şifre gerekli.","warn");return;}
      var r=sync("setAccount",[em,pw]);$("#tsPw").value="";
      if(!r.ok){toast(r.err||"Kaydedilemedi","warn");return;}
      toast("Tapo hesabı kaydedildi.");paintAcc(info());refresh(0,function(){paintRows(info());});
    };
  }
  function paintRows(I){
    var box=$("#tsRows");if(!box)return;var ips=I.ips||["","",""];
    box.innerHTML=NM.map(function(n,i){
      var p=st&&st.plugs&&st.plugs[i],sv=p?(p.ok?(p.on?"Açık":"Kapalı")+(p.nick?" · "+esc(p.nick):""):esc(short(p))):"—";
      return '<div class="row"><span class="nm">'+n+'</span><input class="inp" id="tsIp'+i+'" inputmode="decimal" placeholder="192.168.1.x" value="'+esc(ips[i]||"")+'"><span class="sv '+(p?(p.ok?"ok":"bad"):"")+'">'+sv+'</span></div>';
    }).join("")+'<p class="mnote" style="margin:.6rem 0 0">Bar prizi tableti de besler; kapanınca tablet kendi pilinden çalışır. Kapanış sahnesi Bar prizini en son kapatır.</p>';
  }
  function paintPhone(I){
    var b=$("#tsPh");if(!b)return;
    if(!I.phoneUrl){b.innerHTML='<p class="mnote" style="margin:.4rem 0 0">Tablet Wi-Fi\'ye bağlı görünmüyor; iPhone bağlantısı için önce Wi-Fi gerekli.</p>';return;}
    b.innerHTML='<div class="qr"><div class="q" id="tsQr"></div><div><div class="url">'+esc(I.phoneUrl.replace(/^http:\/\//,""))+'</div><div class="mnote" style="margin:.5rem 0 .2rem">Bağlantı kodu</div><div class="code">'+esc(I.token||"")+'</div>'+
      '<button class="b sm" id="tsTok" style="margin-top:.7rem">Kodu yenile</button></div></div>'+
      '<ol><li>iPhone evdeki Wi-Fi\'de olsun, kamerayla karekodu okutun.</li><li>Safari\'de açılan sayfada <b>Paylaş → Ana Ekrana Ekle</b>.</li><li>Ana ekrandaki <b>Kafkas</b> simgesiyle ışıkları yönetin (ev dışında çalışmaz; orada Tapo uygulaması).</li></ol>'+
      '<p class="mnote" style="margin:.5rem 0 0">Tablet ve TV aynı kodu kullanır; iPhone hangisi açıksa ona bağlanır. Kodu yenilerseniz eski bağlantılar çalışmaz. Tablet ve TV\'nin IP\'si değişmesin diye modemden sabitlemeniz önerilir.</p>';
    withQr(function(){try{var q=window.qrcode(0,"M");q.addData(I.phoneUrl);q.make();var el=$("#tsQr");if(el)el.innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true});}catch(e){}});
    $("#tsTok").onclick=function(){var J=sync("newToken",[]);if(J.token){toast("Yeni kod: "+J.token+" (diğer ekrana da geçer)");paintPhone(J);}};
  }
  X.tapoSetup=openSetup;

  loop();
})();

/* ---------- klavye: Enter/Bitti'de ve yazı alanı dışına dokununca kapansın ---------- */
(function(){
  function isField(el){return el&&(el.tagName==="INPUT"||el.tagName==="TEXTAREA"||el.isContentEditable);}
  document.addEventListener("focusin",function(e){var t=e.target;if(t&&t.tagName==="INPUT"&&!t.getAttribute("enterkeyhint"))t.setAttribute("enterkeyhint","done");});
  var KEEP={gname:1,pname:1}; /* art arda isim eklenen kutular: Enter ekler, klavye açık kalır */
  document.addEventListener("keydown",function(e){var t=e.target;if(X.role==="tv")return; /* TV kumandasında OK klavyeyi açar; kapatma */if((e.key==="Enter"||e.keyCode===13)&&t&&t.tagName==="INPUT"&&!KEEP[t.id]){e.preventDefault();t.blur();}});
  document.addEventListener("pointerdown",function(e){var a=document.activeElement;if(isField(a)&&!isField(e.target)&&!(e.target.closest&&e.target.closest("label")))a.blur();},true);
})();

/* ---------- iPhone kumandası: tabletin uygulaması :8787/api/tab üzerinden buraya komut iletir ---------- */
(function(){
  if(!(window.KLBTapo&&window.KLBTapo.version))return;
  function wake(){if(X.idleOn&&X.idleOn())X.hideIdle();else if(X.resetIdle)X.resetIdle();} /* uzaktan kumanda da dokunuş sayılır: hemen koruyucuya/tam ekrana geçmesin */
  function st(){
    var S=X.S,g=X.curGame&&X.curGame(),gm=g?X.GAMES.filter(function(x){return x.id===g;})[0]:null;
    return {ok:true,juke:{i:S.juke.i,playing:!!S.juke.playing,src:S.juke.src||"loc",y:S.juke.y|0,list:X.STN.map(function(s){return {n:s.n,g:s.g,live:!s.loc};}),
      yl:(X.YL||[]).map(function(y){return y[1];}),now:X.ytNowInfo?X.ytNowInfo():null},saver:S.saver||"sahne",
      vol:Math.round(X.au.volume*100),fire:!!(X.fireIsOn&&X.fireIsOn()),idle:!!(X.idleOn&&X.idleOn()),tab:X.curTab?X.curTab():"salon",
      game:gm?{id:gm.id,nm:gm.nm}:null,games:X.GAMES.map(function(x){return {id:x.id,nm:x.nm,gd:x.gd};}),guests:X.guests?X.guests():[]};
  }
  window.KLBRemote=function(q){
    var c;try{c=JSON.parse(q||"{}");}catch(e){return {ok:false,err:"Komut okunamadı"};}
    var a=c.a||"state",msg="";
    try{
      if(a==="juke"){
        if(c.op==="toggle")X.jukeToggle();
        else if(c.op==="play"){if(!X.S.juke.playing)X.jukeToggle();}
        else if(c.op==="pause"){if(X.S.juke.playing)X.jukeToggle();}
        else if(c.op==="next")X.jukeStep(1);
        else if(c.op==="prev")X.jukeStep(-1);
        else if(c.op==="go"&&c.i>=0&&c.i<X.STN.length)X.jukeGo(+c.i);
        else if(c.op==="ygo"&&X.ytGo)X.ytGo(+c.i);
        else if(c.op==="src"&&X.ytSrc)X.ytSrc(c.v==="yt"?"yt":"loc");
      }else if(a==="vol"){
        var v=Math.max(0,Math.min(100,+c.v||0));X.au.volume=v/100;X.save("klb.vol",X.au.volume);var r=document.getElementById("jvol");if(r)r.value=v;if(X.onJuke)X.onJuke();
      }else if(a==="fire"){if(c.on)X.fire();else X.fireOff();}
      else if(a==="yt"){if(c.op==="full"&&X.ytFull)X.ytFull(true);else if(c.op==="small"&&X.ytFull)X.ytFull(false);else if(c.op==="app"&&X.ytApp)X.ytApp();}
      else if(a==="saver"){var sv=String(c.v||"");if(/^(sahne|somine|youtube)$/.test(sv)){X.S.saver=sv; /* S burada tanımsızdı (strict: ReferenceError) */X.save("klb.saver",sv);if(X.putSet)X.putSet();}}
      else if(a==="idle"){if(c.on)X.showIdle();else wake();}
      else if(a==="tab"){wake();if(X.fireIsOn())X.fireOff();X.closeM();X.showTab(/^(oyunlar|muzik|menu|duvar)$/.test(c.k)?c.k:"salon");}
      else if(a==="game"){wake();X.closeM();if(c.id)X.openGame(c.id,!!c.direct);}
      else if(a==="closegame"){X.closeGame();}
      else if(a==="close"){if(X.menuPrepClose)X.menuPrepClose();X.closeM();X.closeVoice();if(X.fireIsOn())X.fireOff();}
      else if(a==="table"){if(!Array.isArray(c.guests))return {ok:false};X.setTable(c.guests,c.hosts||[]);return {ok:true,guests:X.guests()};}
      else if(a==="guest"){return X.guestAct?X.guestAct(c):{ok:false,err:"Ekran güncel değil"};}
      else if(a==="apk"){if(!X.apkUpdate)return {ok:false,err:"Güncelleyici yok"};X.apkUpdate();} /* bakım: yeni uygulamayı indir, kurulum penceresini aç */
      else if(a==="health"){return {ok:true,health:X.health?X.health():null,apk:X.apkInfo?X.apkInfo():null,yt:X.ytLog?X.ytLog():[],ver:X.codeVer||null};}
      else if(a==="reload"){try{Array.prototype.forEach.call(document.querySelectorAll("video"),function(v){X.vFree(v);});}catch(e){}setTimeout(function(){location.reload();},1500);}
      else if(a==="say"){
        var t=String(c.t||"").slice(0,120).trim();if(!t)return {ok:false,err:"Komut boş"};
        var vs=document.getElementById("vstatus"),before=vs?vs.textContent:"";if(vs)vs.textContent="";
        wake();if(X.aiCommand&&X.aiCommand(t)){msg=X.aiBusy===false?((vs&&vs.textContent)||"Tamam."):"Barmen düşünüyor… yanıtı ekranda.";}
        else{X.runCommand(t);msg=(vs&&vs.textContent)||"";if(!msg&&vs)vs.textContent=before;}
      }else if(a!=="state")return {ok:false,err:"Bilinmeyen komut"};
    }catch(e){return {ok:false,err:String(e&&e.message||e)};}
    var o=st();if(msg)o.msg=msg;return o;
  };
})();
/* ---------- Plak: YouTube caz listeleri — gömülü oynatıcı (plakta, köşede, tam ekran, ekran koruyucuda) ----------
   Ses tek ekrandan çıkar (TV açıksa TV). O ekranda oynatıcı görünür; diğerinde videonun kapağı ve adı durur.
   Reklamsız/Premium için "YouTube uygulamasında aç": aynı liste cihazın kendi YouTube uygulamasında açılır. */
(function(){
  var YL=[["PL-mzrQ96YAOR9tN06bD1SxqCcVuGv8Clq","Jazz Lounge"],["PLctAZRvPWPwMlrib-8YRD92Kl9lZStxeX","Caz & Lounge Restoran"],
    ["PL-mzrQ96YAOTsg5YQGZWvwJ0ZKWvkJQiB","Café Bossa Nova"],["PLSlAxLSP3WflW_B842JojLQz3rh2bPtNE","Eski caz & swing"],
    ["PLWYCv2ArcATz7iuUm3VnY7HWtRhHDp3zz","New York Jazz Lounge"],["PLI435nYuogYq1Uro43H4xKYAGtFymZRdJ","Sakin caz"],
    ["PLdKtZr-uwwSs6uUJFS8uUybCHa-2_RD0-","Sabah cazı & bossa"],["PLPhdWVy7B3-p3LKt2t0Jc99npq5ki5XrJ","Bossa Nova Jazz"]];
  X.YL=YL;
  var J=X.S.juke,B=window.KLBTapo;
  if(J.y>=YL.length)J.y=0;
  var css=document.createElement("style");
  css.textContent=[
    ".srcsw{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap}",
    ".ytsr{width:min(92vw,52rem);margin:.2rem auto .4rem}.ytsr .ysq{display:flex;gap:.5rem}.ytsr .ysq .inp{flex:1;min-width:0}",
    ".ytres{display:grid;grid-template-columns:repeat(auto-fill,minmax(17rem,1fr));gap:.5rem;margin-top:.5rem}.ytres:empty{display:none}",
    ".ytr{display:flex;align-items:stretch;border-radius:.8rem;border:1px solid var(--line);background:rgba(0,0,0,.28);overflow:hidden}",
    ".ytr .ytp{flex:1;min-width:0;display:flex;gap:.7rem;align-items:center;text-align:left;padding:.45rem;border:0;background:none;color:inherit;font:inherit;cursor:pointer}",
    ".ytr .ytp>div{flex:1;min-width:0}.ytr img{width:5.6rem;aspect-ratio:16/9;object-fit:cover;border-radius:.45rem;flex:none;background:#000}.ytr b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-weight:500;font-size:.88rem;line-height:1.25}",
    ".ytr .m{display:block;font-size:.7rem;opacity:.65;margin-top:.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ytr .m i{font-style:normal;color:var(--gold2);opacity:1}",
    ".ytr .yadd{flex:none;width:3rem;border:0;border-left:1px solid var(--line);background:rgba(207,165,92,.07);color:var(--gold2);font:inherit;font-size:1.35rem;cursor:pointer}",
    ".ytr.on{border-color:var(--gold2);box-shadow:0 0 0 1px var(--gold2) inset}.ytr.q .yadd{color:#9fd49a}.ytres .fun{grid-column:1/-1}",
    ".ytr .ytp:focus,.ytr .yadd:focus{outline:2px solid var(--gold2);outline-offset:-2px}",
    ".ysq .yin{position:relative;flex:1;min-width:0;display:flex}.ysq .yin .inp{flex:1;padding-right:2.4rem}.ysq .yclr{position:absolute;right:.3rem;top:50%;transform:translateY(-50%);width:2rem;height:2rem;border:0;border-radius:50%;background:none;color:inherit;opacity:.55;font-size:1.2rem;cursor:pointer;display:none}.ysq .yin.has .yclr{display:block}",
    ".ysug{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.45rem;align-items:center}.ysug:empty{display:none}.ysug .lb{font-size:.7rem;opacity:.55;margin-right:.2rem}.ysug .chip{font-size:.8rem;padding:.3rem .7rem}",
    ".yqueue{margin-top:.5rem;border:1px solid rgba(207,165,92,.35);border-radius:.8rem;padding:.5rem .6rem;background:rgba(207,165,92,.05)}.yqueue:empty{display:none}",
    ".yqueue .qh{display:flex;align-items:center;gap:.5rem;font-size:.78rem}.yqueue .qh b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}.yqueue .qh .lb{color:var(--gold2);letter-spacing:.08em;font-size:.68rem;text-transform:uppercase}",
    ".yqueue ol{margin:.4rem 0 0;padding:0;list-style:none;display:grid;gap:.25rem}.yqueue li{display:flex;align-items:center;gap:.4rem;font-size:.82rem}.yqueue li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.yqueue li em{font-style:normal;opacity:.5;font-size:.7rem}",
    ".yqueue li button,.yqueue .qh button{border:1px solid var(--line);background:none;color:inherit;border-radius:.5rem;padding:.15rem .5rem;font:inherit;font-size:.75rem;cursor:pointer}",
    ".ybox .ylogo{position:absolute;right:1.6vw;top:1.6vw;width:13vw;max-width:16rem;opacity:.92;pointer-events:none;z-index:3;display:none}.ybox.m-full .ylogo,.ybox.m-saver .ylogo{display:block}.ybox.m-full .ybar{top:calc(1.6vw + 5.8vw + .6rem)}",
    ".ytslot{display:none;position:relative;width:min(92vw,52rem);aspect-ratio:16/9;border-radius:1rem;overflow:hidden;background:#000 center/cover no-repeat;border:1px solid var(--line);box-shadow:0 1.5rem 4rem rgba(0,0,0,.55)}",
    ".ytslot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85}",
    ".ytslot .yc{position:absolute;left:0;right:0;bottom:0;padding:1.2rem 1.2rem .9rem;background:linear-gradient(transparent,rgba(0,0,0,.8));font-family:Inter,sans-serif;color:#f1e6d0;display:flex;flex-direction:column;gap:.2rem}",
    ".ytslot .yc b{font-family:var(--serif);font-weight:500;font-size:1.1rem;color:var(--gold1)}.ytslot .yc span{font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;opacity:.75}",
    ".ybox{position:fixed;z-index:86;background:#000;border-radius:.8rem;overflow:hidden;box-shadow:0 1rem 3rem rgba(0,0,0,.6);display:none}",
    ".ybox .ysh,.ybox iframe{position:absolute;inset:0;width:100%;height:100%;border:0}body.tvmode .ybox iframe{pointer-events:none}body.tvmode .ybox.m-full iframe{pointer-events:auto}",
    ".ybox.m-plak,.ybox.m-mini,.ybox.m-full,.ybox.m-saver,.ybox.m-hide{display:block}.ybox.m-plak{z-index:30}",
    ".ybox.m-hide{visibility:hidden;left:0;top:0;width:356px;height:200px;pointer-events:none}",
    ".ybox.m-mini{right:2vmin;bottom:calc(6rem + var(--safe-b,0px));width:356px;height:200px;border:1px solid rgba(207,165,92,.5)}",
    ".ybox.m-full,.ybox.m-saver{left:0;top:0;width:100vw;height:100vh;border-radius:0;z-index:97}",
    ".ybox .ycatch{position:absolute;inset:0;display:none;z-index:2;cursor:pointer}.ybox.m-saver .ycatch,.ybox.m-mini .ycatch{display:block}",
    ".ybox .ybar{position:absolute;top:1.2rem;right:1.2rem;z-index:3;display:none;gap:.6rem}.ybox.m-full .ybar{display:flex;transition:opacity .35s}.ybox.m-full.nobar .ybar{opacity:0;pointer-events:none}",
    ".ytb{flex-wrap:wrap;justify-content:center}",
    "body.ytsrc #v-muzik .np .t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    /* yatay TV: video solda, başlık ve düğmeler sağda */
    "@media (orientation:landscape){body.tvmode.ytsrc #juke{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);column-gap:1.6rem;row-gap:.7rem;align-items:center;justify-items:center}",
    "body.tvmode.ytsrc #juke>*{grid-column:2}body.tvmode.ytsrc #juke>.srcsw,body.tvmode.ytsrc #juke>.ytsr,body.tvmode.ytsrc #juke>.amb,body.tvmode.ytsrc #juke>.note{grid-column:1 / -1}",
    "body.tvmode.ytsrc #juke>.srcsw{order:-6}body.tvmode.ytsrc #juke>.ytsr{order:-5;width:100%;margin:0}",
    "body.tvmode.ytsrc #juke>.ytslot{order:-4;grid-column:1;grid-row:3 / span 5;width:100%;height:auto;max-height:46vh;max-width:100%;align-self:start}",
    "body.tvmode.ytsrc .ytres{grid-auto-flow:column;grid-auto-columns:21rem;grid-template-columns:none;grid-template-rows:auto;overflow-x:auto;scrollbar-width:none;padding:.2rem}",
    "body.tvmode.ytsrc #v-muzik .np .t{font-size:1.25rem}}",
    /* gerçek TV ekranı 960x540 css pikseli: çalma düğmeleri alt menünün altında kalmasın */
    "@media (orientation:landscape) and (max-height:700px){body.tvmode.ytsrc #v-muzik>.sech{display:none}body.tvmode.ytsrc #juke{row-gap:.35rem;padding-top:.3rem}",
    "body.tvmode.ytsrc .ysug{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-top:.3rem}body.tvmode.ytsrc .ysug .chip{flex:none}",
    "body.tvmode.ytsrc #v-muzik .np .t{font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}body.tvmode.ytsrc #v-muzik .np{width:100%;min-width:0}body.tvmode.ytsrc #v-muzik .np .g{display:none}",
    "body.tvmode.ytsrc #juke .brow{gap:.35rem;margin:0;flex-wrap:wrap}body.tvmode.ytsrc #juke .brow .b{padding:.4rem .7rem;min-height:0;font-size:.82rem}",
    "body.tvmode.ytsrc #juke>.ytslot{height:32vh;max-height:none;width:auto;justify-self:center}}",
    /* süre çubuğu, kalp, tam ekran alt şeridi */
    ".ypos{display:flex;align-items:center;gap:.7rem;width:min(92vw,52rem);margin:.1rem auto;font-size:.74rem;opacity:.9;font-variant-numeric:tabular-nums}.ypos input{flex:1;min-width:0}.ypos.off{display:none}body.tvmode .ypos{width:100%}body.tvmode .ypos input{pointer-events:none}",
    ".ybox .ybot{position:absolute;left:3vw;right:3vw;bottom:8vh;z-index:3;display:none;color:#f3e6cc;text-shadow:0 1px 4px #000;transition:opacity .35s}.ybox.m-full .ybot{display:block}.ybox.m-full.nobar .ybot{opacity:0;pointer-events:none}.ybot .ytt{font-family:var(--serif);font-size:1.5rem;color:var(--gold1);margin-bottom:.35rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ybot .ypos{width:100%}",
    ".ybox.m-full .ybar{flex-wrap:wrap;justify-content:flex-end;max-width:94vw}.ybox.m-full .ybar .b{background:rgba(12,8,5,.78)}",
    ".ybox.m-full .ycatch,.ybox.m-plak .ycatch{display:block}",
    ".yheart svg{width:1.05em;height:1.05em;vertical-align:-.16em;margin-right:.35em;fill:none;stroke:currentColor;stroke-width:1.6}.yheart.on{color:var(--gold1);border-color:var(--gold2)}.yheart.on svg{fill:currentColor}",
    ".ysug .chip.fx{border-color:var(--gold2);color:var(--gold1)}.ytres .yall{grid-column:1/-1;display:flex;gap:.6rem;align-items:center;font-size:.8rem}body.tvmode.ytsrc .ytres .yall{grid-column:auto;flex-direction:column;justify-content:center}"
  ].join("");
  document.head.appendChild(css);

  /* Plak arayüzü: kaynak seçimi, liste çipleri, video alanı */
  var HEART='<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.500 2.700C19.500 15.400 12 20 12 20z"/></svg>';
  var sw=mk("div","srcsw",'<button class="chip" data-s="loc">Kafkas plakları</button><button class="chip" data-s="yt">YouTube</button>');
  var juke=$("#juke");juke.insertBefore(sw,$("#deck")||$("#vinyl"));
  var slot=mk("div","ytslot",'<img alt=""><div class="yc"><b></b><span></span></div>');juke.insertBefore(slot,$("#deck")||$("#vinyl"));
  var yb=mk("div","brow ytb",'<button class="b sm" id="ytFull">Tam ekran</button><button class="b sm" data-y="-10">−10 sn</button><button class="b sm" data-y="10">+10 sn</button><button class="b sm yheart" data-y="fav">'+HEART+'<span>Beğen</span></button><button class="b sm" id="ytApp">Premium ile aç (reklamsız)</button>');
  var yp=mk("div","ypos off",'<span>0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Şarkının neresinde"><span>0:00</span>');
  var br=$("#juke .brow");br.parentNode.insertBefore(yb,br.nextSibling);br.parentNode.insertBefore(yp,br);
  var amb=$("#juke .amb"),stnRow=amb?amb.children[0]:null;
  var ytRow=mk("div","r",'<div class="slab">YouTube</div><div class="chips" id="ytChips"></div>');
  if(amb)amb.insertBefore(ytRow,amb.children[1]);
  var sr=mk("div","ytsr",'<div class="ysq"><div class="yin"><input class="inp" id="ytQ" placeholder="İstediğin şarkıyı ara: şarkı ya da sanatçı…" autocomplete="off" enterkeyhint="search"><button class="yclr" id="ytClr" type="button" aria-label="Temizle">×</button></div><button class="b primary" id="ytQgo">Ara</button></div><div class="ysug" id="ytSug"></div><div class="yqueue" id="ytQueue"></div><div class="ytres" id="ytRes"></div>');
  juke.insertBefore(sr,sw.nextSibling);
  /* TV başka uygulamadaysa (YouTube): tabletten Kafkas'ı TV'ye geri getir */
  var tf=mk("div","r",'<button class="b sm" type="button">TV\'ye Kafkas\'ı geri getir</button>');tf.style.cssText="display:none;justify-content:center;margin:.3rem auto";
  tf.firstChild.onclick=function(){if(X.put)X.put("front",{at:Date.now()});toast("TV'de Kafkas açılıyor…");};juke.insertBefore(tf,sr);
  setInterval(function(){var p=X.peer?X.peer():null,on=X.role!=="tv"&&p&&p.role==="tv"&&p.on&&!(X.tvPageOn&&X.tvPageOn());tf.style.display=on?"flex":"none";},1500);
  YL.forEach(function(y,i){var c=mk("button","chip");c.textContent=y[1];c.onclick=function(){ytGo(i);};$("#ytChips").appendChild(c);});
  $$(".chip",sw).forEach(function(c){c.onclick=function(){ytSrc(c.dataset.s);};});
  var ybox=mk("div","ybox",'<div class="ysh"></div><div class="ycatch" tabindex="-1"></div><img class="ylogo" src="logo-over.png" alt=""><div class="ybar"><button class="b sm" id="ytSmall">Küçült</button><button class="b sm" data-y="pp">Duraklat</button><button class="b sm" data-y="-10">−10 sn</button><button class="b sm" data-y="10">+10 sn</button><button class="b sm" id="ytNextV">Sonraki</button><button class="b sm yheart" data-y="fav">'+HEART+'<span>Beğen</span></button><button class="b sm" data-y="app">Premium ile aç</button></div><div class="ybot"><div class="ytt"></div></div>');
  var yp2=yp.cloneNode(true);$(".ybot",ybox).appendChild(yp2);
  document.body.appendChild(ybox);

  var player=null,ready=false,creating=false,apiLoading=false,apiWait=[],curList=null,shuffled=false,full=false,mode="off",now={id:"",t:""},ourPause=0;
  var resume=null; /* Premium uygulamasına geçerken kalınan yer */
  function secs(){var t=0;try{t=player&&ready?Math.floor(player.getCurrentTime()||0):0;}catch(x){}return t;}
  var pick=null,pickLoaded=""; /* istek şarkı: {id,t,q:[{id,t}],at,mix} — bitince önce elle eklenen sıra, sonra benzer şarkılar (mix:1 = YouTube'un o şarkıya göre karışımı) */
  var jump=false,LOG=[],retry={id:"",s:0,n:0,all:0,at:0},cutAt=0,lastS={id:"",s:0},mixT=0; /* "kendi kendine değişti" denince nedeni görülsün (yalnızca bellekte) */
  function why(w){var d=new Date();LOG.push(("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)+":"+("0"+d.getSeconds()).slice(-2)+" "+w+(now.t?" | "+String(now.t).slice(0,50):""));if(LOG.length>30)LOG.shift();}
  X.ytLog=function(){return LOG.slice();};
  function mixList(){return "RD"+pick.id;}
  function keepAt(){if(now.id&&lastS.id===now.id&&lastS.s>15)resume={id:now.id,s:lastS.s,at:Date.now()};} /* oynatıcı kapanıp açılırsa aynı şarkı kaldığı yerden sürsün */
  function from(id){return resume&&resume.id===id&&resume.s>15&&!(resume.at&&Date.now()-resume.at>15*60e3)?"&start="+resume.s:"";}
  function pk(o){return o?o.id+"|"+o.at:"";}
  function here(){return !X.audioHere||X.audioHere();}
  function api(cb){
    if(window.YT&&window.YT.Player){cb();return;}
    apiWait.push(cb);
    window.onYouTubeIframeAPIReady=function(){var w=apiWait;apiWait=[];w.forEach(function(f){try{f();}catch(e){}});};
    if(apiLoading)return;apiLoading=true;
    var sc=document.createElement("script");sc.src="https://www.youtube.com/iframe_api";
    sc.onerror=function(){apiLoading=false;apiWait=[];creating=false;toast("YouTube yüklenemedi. İnternet bağlantısını kontrol et.","warn");};
    document.head.appendChild(sc);
  }
  function list(){return YL[(J.y|0)%YL.length][0];}
  function create(){
    if(player||creating)return;creating=true;
    api(function(){setTimeout(function(){ /* eşitlemenin "şimdi çalan" kaydı da işlensin */
      if(player||J.src!=="yt"||!here()){creating=false;return;}
      var o=encodeURIComponent(location.origin),f=document.createElement("iframe");
      f.setAttribute("allow","autoplay; encrypted-media; picture-in-picture");f.setAttribute("tabindex","-1");f.setAttribute("allowfullscreen","");f.setAttribute("frameborder","0");
      f.setAttribute("referrerpolicy","strict-origin-when-cross-origin"); /* sayfa referans göndermiyor; YouTube ise kaynağı ister (hata 153) */
      shuffled=false;var tail="enablejsapi=1&autoplay=1&playsinline=1&rel=0&iv_load_policy=3&cc_load_policy=0&disablekb=1&fs=0&controls=0&origin="+o+"&widget_referrer="+(B?encodeURIComponent("https://com.kafkas.loungebar"):o); /* YouTube kuralı: uygulama içindeki oynatıcı gerçek uygulama kimliğini bildirir */
      var sv=/^[A-Za-z0-9_-]{11}$/.test(now.id||"")?now.id:"";why("oynatıcı açıldı");
      jump=false;
      if(pick&&pick.mix){curList=null;pickLoaded=pk(pick);jump=!sv||sv===pick.id;sv=sv||pick.id; /* jump: karışım bitmiş şarkının kendisiyle başlar; sessizce ikinciye geç */
        f.src="https://www.youtube.com/embed/"+sv+"?list="+mixList()+"&"+tail+(jump?"&mute=1":from(sv));mixWatch();}
      else if(pick){curList=null;pickLoaded=pk(pick);f.src="https://www.youtube.com/embed/"+pick.id+"?"+tail+from(pick.id);}
      else if(sv){curList=list();shuffled="keep";f.src="https://www.youtube.com/embed/"+sv+"?list="+curList+"&"+tail+from(sv);} /* listede çalan şarkı belliyse ekran yenilenince başka şarkıya atlama */
      else{curList=list();f.src="https://www.youtube.com/embed/videoseries?list="+curList+"&mute=1&"+tail;} /* rastgele şarkıya geçene kadar sessiz: "başladı, hemen değişti" olmasın */
      resume=null;
      $(".ysh",ybox).appendChild(f);
      try{player=new YT.Player(f,{events:{onReady:onReady,onStateChange:onState,onError:onErr}});}catch(e){player=null;}
      creating=false;place(want());
    },0);});
  }
  function destroy(){
    if(player&&!resume)keepAt();clearTimeout(mixT);
    if(player){try{player.destroy();}catch(e){}}
    player=null;ready=false;curList=null;shuffled=false;pickLoaded="";$(".ysh",ybox).innerHTML="";
  }
  function onReady(){ready=true;apply();}
  function onState(e){
    /* karışım sürerken elle eklenen istek var: karışım yeni şarkıya geçtiği anda sıra isteğindir */
    if(pick&&pick.mix&&e.data!==0&&userQ().length&&pickLoaded===pk(pick)){var nv="";try{nv=(player.getVideoData()||{}).video_id||"";}catch(x){}if(nv&&now.id&&nv!==now.id){why("sıradaki istek");pickNext(true);return;}}
    if(e.data===0&&pick){
      var ev="";try{ev=(player.getVideoData()||{}).video_id||"";}catch(x){}
      if(!pick.mix){if(ev&&ev!==pick.id)return; /* önceki şarkının geç gelen "bitti" haberi: yenisini atlama */
        why("şarkı bitti");pickNext(true);return;}
      if(userQ().length){why("şarkı bitti, sıradaki istek");pickNext(true);return;}
      var ix=-1,pn=0;try{ix=player.getPlaylistIndex();pn=(player.getPlaylist()||[]).length;}catch(x){}
      if(pn&&ix>=pn-1&&now.id){why("karışım bitti");mixFrom(now.id,now.t);}
      return;
    }
    if(e.data===1){
      try{player.unloadModule("captions");player.unloadModule("cc");}catch(x){} /* koruyucuda/plakta altyazı çıkmasın */
      if(!pick&&shuffled==="keep"){shuffled=true;try{player.setShuffle(true);}catch(x){}}
      else if(!shuffled&&!pick){shuffled=true;try{player.setShuffle(true);var pl=player.getPlaylist();if(pl&&pl.length>2){why("liste açıldı");player.playVideoAt(Math.floor(Math.random()*pl.length));return;}}catch(x){}}
      if(jump){jump=false;try{if((player.getPlaylist()||[]).length>1){player.playVideoAt(1);return;}}catch(x){}}
      try{if(player.isMuted())player.unMute();}catch(x){}
      if(!J.playing){ourPause=Date.now();try{player.pauseVideo();}catch(x){}}
      publish();
    }
  }
  function onErr(e){
    var c=e&&e.data;
    if(c===153||c===152){toast("YouTube bu ekranda oynatmaya izin vermedi ("+c+"). \"Premium ile aç\"ı deneyin.","warn");return;}
    /* 5 = akış kesildi (video sağlam). Şarkıyı DEĞİŞTİRME: kaldığı yerden sürdür; art arda olmazsa oynatıcıyı yeniden kur; 5 denemede ilerlemezse geç */
    var same=retry.id===now.id&&Date.now()-retry.at<10*60e3,at5=Math.max(secs(),lastS.id===now.id?lastS.s:0,same?retry.s:0); /* araya giren reklamın süresi yeri geri almasın */
    if(now.id&&c!==100&&(c===5||at5>5)){
      if(!same)retry={id:now.id,s:at5,n:0,all:0};
      else if(at5>retry.s+10){retry.s=at5;retry.n=0;}
      retry.n++;retry.all++;retry.at=Date.now();why("akış kesildi ("+c+") "+at5+". sn, "+retry.all+". kez");
      /* YouTube bazı telifli videoları uygulama içi oynatıcıda ~1 dakikada kesiyor (jazz listelerinde olmuyor). TV'de ikinci kesilmede YouTube uygulaması
         (Premium) aynı saniyeden sürdürür; oyun açıksa ekranı bölmemek için burada sürmeye çalışır */
      if(retry.all>=2&&J.playing&&X.role==="tv"&&B&&B.openYt&&!X.curGame()&&!document.hidden){
        why("YouTube uygulamasına geçildi");lastS={id:now.id,s:at5};retry={id:"",s:0,n:0,all:0,at:0};
        toast("YouTube bu videoyu burada kesiyor; YouTube uygulamasında kaldığı yerden sürüyor. Dönmek için Ev tuşu.");cutAt=at5;ytApp();cutAt=0;return;}
      if(retry.n<=5){var rid=now.id;setTimeout(function(){
        if(!player||now.id!==rid)return;
        resume={id:rid,s:at5,at:Date.now()};destroy();if(J.playing)create();},retry.n===1?300:1500*retry.n);return;}
    }
    why("açılmayan video ("+c+")");
    if(pick&&!pick.mix){if(!pickNext(false)){toast("Bu şarkı burada çalınamıyor (sahibi izin vermiyor). Başka bir sonuç seçin.","warn");pickEnd();}
      return;}
    try{player.nextVideo();}catch(x){} /* gömülemeyen ya da kalkmış video: sıradakine */
  }
  function apply(){
    if(!player||!ready)return;
    /* her yeni şarkı temiz oynatıcıyla: YouTube, açık oynatıcıya sonradan yüklenen şarkıyı ~1 dakikada kesiyor (hata 5; TV'de ölçüldü 2026-12-17) */
    if(pick){if(pickLoaded!==pk(pick)){destroy();create();return;}}
    else{var L=list();
      if(L!==curList){why("liste seçildi");destroy();create();return;}} /* temiz oynatıcı: eski listeden şarkı sızmasın */
    try{player.setVolume(Math.round(X.au.volume*100));}catch(x){}
    var st=-1;try{st=player.getPlayerState();}catch(x){}
    if(J.playing&&st!==1&&st!==3){try{player.playVideo();}catch(x){}}
    else if(!J.playing&&(st===1||st===3)){ourPause=Date.now();try{player.pauseVideo();}catch(x){}}
  }
  function publish(){
    if(!player||!ready)return;var ps=secs();if(ps>0)lastS={id:now.id,s:ps};var d=null;try{d=player.getVideoData();}catch(x){}
    if(d&&d.video_id&&(d.video_id!==now.id||(d.title&&d.title!==now.t))){now={id:d.video_id,t:d.title||""};if(X.put)X.put("ytnow",now);heard(now);paintUI();}
  }
  function want(){
    if(J.src!=="yt")return "off";
    if(!here())return "remote";
    if(!player&&!J.playing)return "off";
    if(X.idleOn()&&J.playing&&(X.S.saver==="youtube"||document.documentElement.classList.contains("lite")))return "saver"; /* uygulamada (TV/tablet) müzik videosu çalarken koruyucu ayrı video açmaz: tek çözücü, donma yok */
    if(X.idleOn()||(X.fireIsOn&&X.fireIsOn()))return "hide";
    if(full)return "full";
    var ov=document.getElementById("ov");
    if(X.curTab()==="muzik"&&!X.curGame()&&!(ov&&ov.classList.contains("on")))return "plak";
    return "hide"; /* müzik sekmesi dışında görüntü gizli, ses sürer (köşede gezen kutu yok) */
  }
  /* Plak modunda oynatıcı sayfanın üstünde sabit duran ayrı bir kutu: sayfa kaydıkça plak alanını izlesin,
     alan ekrandan çıkınca gizlensin (yoksa ekranda gezer). iframe'i taşımıyoruz, taşınırsa video baştan yüklenir. */
  var follow=0,lastR="";
  function track(){
    follow=0;if(mode!=="plak")return;
    var r=slot.getBoundingClientRect(),off=r.width<10||r.bottom<40||r.top>innerHeight-40,k=off?"off":(Math.round(r.left)+","+Math.round(r.top)+","+Math.round(r.width)+","+Math.round(r.height));
    if(k!==lastR){lastR=k;ybox.style.cssText=off?"visibility:hidden;left:0;top:0;width:"+(r.width||356)+"px;height:"+(r.height||200)+"px":"left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";}
    follow=document.documentElement.classList.contains("lite")?setTimeout(track,250):requestAnimationFrame(track); /* TV: her karede yerleşim ölçmek işlemciyi yoruyordu */
  }
  function place(m){
    var was=mode;mode=m;ybox.className="ybox m-"+m;lastR="";
    if(m==="full"&&was!=="full")barShow();
    else if(was==="full"&&m!=="full"){clearTimeout(barT);barOff=false;var fb=tvm()&&$("#ytFull");if(m==="plak"&&fb)try{fb.focus({preventScroll:true});}catch(e){}}
    else if(m==="full"&&barOff)ybox.classList.add("nobar");
    if(m==="plak"){if(!follow)track();}
    else{if(follow){cancelAnimationFrame(follow);clearTimeout(follow);follow=0;}ybox.style.cssText="";}
  }
  /* TV tam ekran: düğmeler 6 sn görünür, sonra gizlenir; herhangi bir tuş geri getirir, Geri tuşu küçültür */
  var barT=0,barOff=false;
  function barShow(){
    barOff=false;ybox.classList.remove("nobar");clearTimeout(barT);
    var a=document.activeElement;if(tvm()&&(!a||!ybox.contains(a)||a.tagName!=="BUTTON"))try{$("#ytSmall").focus({preventScroll:true});}catch(e){}
    barT=setTimeout(function(){if(mode!=="full")return;barOff=true;ybox.classList.add("nobar");},6000);
  }
  X.ytMode=function(){return mode;};
  /* tam ekrandayken kumanda tuşu: true = tuş burada tüketildi */
  X.ytKey=function(d,ok){
    if(mode!=="full")return false;
    if(barOff){barShow();return true;}
    barShow();if(ok){var ab=document.activeElement;if(ab&&ybox.contains(ab)&&ab.tagName==="BUTTON")ab.click();return true;}
    if(d==="l"||d==="r"){var b=$$(".ybar button",ybox),i=b.indexOf(document.activeElement);i=(i+(d==="r"?1:-1)+b.length)%b.length;try{b[i].focus({preventScroll:true});}catch(e){}}
    return true;
  };
  function paintUI(){
    var yt=J.src==="yt",y=YL[(J.y|0)%YL.length];
    document.body.classList.toggle("ytsrc",yt);
    $$(".chip",sw).forEach(function(c){c.classList.toggle("on",c.dataset.s===(yt?"yt":"loc"));});
    $$("#ytChips .chip").forEach(function(c,i){c.classList.toggle("on",yt&&i===(J.y|0));});
    ($("#deck")||$("#vinyl")).style.display=yt?"none":"";slot.style.display=yt?"block":"none";
    ytRow.style.display=yt?"":"none";if(stnRow)stnRow.style.display=yt?"none":"";
    yb.style.display=yt?"":"none";$("#ytFull").textContent=here()?"Tam ekran":"TV'de tam ekran";$("#ytApp").textContent=here()?"Premium ile aç (reklamsız)":"TV'de Premium ile aç";
    $$('[data-y="pp"]',ybox).forEach(function(b){b.textContent=J.playing?"Duraklat":"Çal";});$(".ytt",ybox).textContent=now.t||"";
    var fv=now.id&&isFav(now.id);[yb,ybox].forEach(function(r){$$(".yheart",r).forEach(function(b){b.classList.toggle("on",!!fv);$("span",b).textContent=fv?"Beğenildi":"Beğen";});});
    paintQ();
    if(!yt)return;
    var t=now.t||y[1];
    ["#trk","#npT"].forEach(function(id){var e=$(id);if(e)e.textContent=t;});
    ["#trkG","#npG"].forEach(function(id){var e=$(id);if(e)e.textContent=pick?(pick.mix?"YouTube · benzer şarkılar":"YouTube · istek şarkı"):"YouTube · "+y[1];});
    var img=$("img",slot),src=now.id?"https://i.ytimg.com/vi/"+now.id+"/hqdefault.jpg":"";
    if(img.getAttribute("src")!==src){if(src)img.src=src;else img.removeAttribute("src");}
    $(".yc b",slot).textContent=t;$(".yc span",slot).textContent=(!J.playing&&appAt&&Date.now()-appAt<6*3600e3)?"YouTube Premium'da açıldı · Çal: burada sürer":here()?(J.playing?"Yükleniyor…":"Duraklatıldı"):"Ses "+(X.role==="tv"?"tabletten":"TV'den")+" çıkıyor";
  }
  /* YouTube her ekranda Kafkas'ın içinde çalar. TV'nin kendi YouTube uygulaması (Premium hesap) yalnızca "YouTube uygulamasında aç" ile; klb.ytapp="1" hep onu açtırır. */
  function tvApp(){var on=false;try{on=localStorage.getItem("klb.ytapp")==="1";}catch(e){}return on&&X.role==="tv"&&!!(B&&B.openYt);}
  var appAt=0,seenPlay=null;
  function ytSync(){
    if(J.src==="yt"&&tvApp()){
      destroy();place("off");
      var key=J.playing?(pick?"k"+pick.id:"p"+(J.y|0)):"";
      if(seenPlay===null){seenPlay="";if(J.playing){J.playing=false;X.paintJuke();return "off";}} /* açılışta eski kayıt: kendiliğinden açma, duraklat */
      else if(key&&key!==seenPlay){seenPlay=key;ytApp();return "app";}
      seenPlay=key;paintUI();return "off";
    }
    paintUI();
    var m=want();
    if(m==="off"||m==="remote"){full=false;destroy();place("off");return m;} /* tam ekran isteği unutulur: sonraki çalışta kendiliğinden tam ekran olmasın */
    if(J.playing&&!player)create();
    var pm=mode;apply();place(m);
    if(m==="saver"&&X.scStop)X.scStop();else if(pm==="saver"&&X.idleOn()&&X.scResume)X.scResume();
    return m;
  }
  function ytSrc(s){if(s!=="yt"&&s!=="loc")return;if(s==="loc")pick=null;J.src=s;X.save("klb.src",s);if(s==="yt")J.playing=true;full=false;X.paintJuke();}
  function ytGo(i){if(!(i>=0&&i<YL.length))return;pick=null;appAt=0;J.y=i;J.src="yt";J.playing=true;now={id:"",t:""};X.save("klb.y",i);X.save("klb.src","yt");X.paintJuke();}
  function ytStep(d){
    if(d>0&&pick&&!tvApp()&&here()&&(!pick.mix||userQ().length||!player)){why("sonraki tuşu");pickNext(true);return;} /* sıra boşsa benzer şarkılara geçer */
    if(player&&ready){why(d<0?"önceki tuşu":"sonraki tuşu");try{if(d<0&&pick&&!pick.mix)player.seekTo(0,true);else if(d<0)player.previousVideo();else player.nextVideo();}catch(x){}return;}
    if(tvApp()&&B&&B.mediaKey){B.mediaKey(d<0?"prev":"next");return;}
    if(X.emit)X.emit({t:"yt",op:d<0?"prev":"next"}); /* oynatıcı diğer ekranda */
  }
  function ytApp(){
    var L=list(),url="https://www.youtube.com/"+(now.id?"watch?v="+now.id+"&list="+L:"playlist?list="+L),one=url;
    if(pick&&pick.mix&&now.id){one="https://www.youtube.com/watch?v="+now.id;url=one+"&list="+mixList();}
    else if(pick){one="https://www.youtube.com/watch?v="+pick.id;var ids=[pick.id].concat((pick.q||[]).filter(function(x){return x.u;}).map(function(x){return x.id;})).slice(0,25);
      url=ids.length>1?"https://www.youtube.com/watch_videos?video_ids="+ids.join(","):one;} /* istek sırası YouTube uygulamasında da sırayla çalar */
    var at=cutAt||secs();resume=now.id&&at>15?{id:now.id,s:at}:null; /* at yok: Premium uygulamasında ne kadar kalınırsa kalınsın */
    if(at>15&&/watch\?v=/.test(url))url+="&t="+at+"s";if(at>15&&/watch\?v=/.test(one)&&one!==url&&one.indexOf("&t=")<0)one+="&t="+at+"s";
    J.playing=false;full=false;destroy();place("off");appAt=Date.now();X.paintJuke(); /* plak susar, YouTube uygulaması çalar */
    if(B&&B.openYt){var r="";try{r=B.openYt(url);}catch(e){}if(/false/.test(String(r))&&url!==one)B.openYt(one);}else{window.open(url,"_blank");}
  }
  /* ---- istek şarkı: ara, seç, çal (TV'de de uygulama içinde; bitince benzer şarkılar sürer) ---- */
  function mixFrom(id,t){pick={id:id,t:t||"",q:[],at:((pick&&pick.at)||Date.now())+1,mix:1};apply();paintUI();if(X.onJuke)X.onJuke();}
  /* karışım 12 sn'de gelmediyse (nadir) seçili listeye düş: sessiz kalma */
  function mixWatch(){clearTimeout(mixT);var k=pickLoaded;mixT=setTimeout(function(){if(!pick||!pick.mix||pickLoaded!==k||!player||!J.playing)return;var n=0,st=-1;try{n=(player.getPlaylist()||[]).length;st=player.getPlayerState();}catch(x){}if(n<2&&st!==1&&st!==3){why("karışım gelmedi");pickEnd();}},12000);}
  function pickEnd(){pick=null;pickLoaded="";now={id:"",t:""};apply();paintUI();if(X.onJuke)X.onJuke();}
  function ytPlay(o){
    if(X.resetIdle)X.resetIdle();
    lastS={id:"",s:0};resume=null;retry={id:"",s:0,n:0,all:0,at:0};
    if(o&&o.id)why("seçildi: "+String(o.t||"").slice(0,40));
    if(!o||!/^[A-Za-z0-9_-]{11}$/.test(o.id||""))return false;
    pick={id:o.id,t:String(o.t||"").slice(0,140),q:(o.q||[]).filter(function(x){return x&&/^[A-Za-z0-9_-]{11}$/.test(x.id||"");}).slice(0,14).map(function(x){var y={id:x.id,t:String(x.t||"").slice(0,120)};if(x.u)y.u=1;if(x.by)y.by=String(x.by).slice(0,24);return y;}),at:Date.now()};
    if(o.by)pick.by=String(o.by).slice(0,24);
    now={id:pick.id,t:pick.t};J.src="yt";J.playing=true;full=false;appAt=0;X.save("klb.src","yt");X.paintJuke();return true;
  }
  /* sıradaki: userOnly=true ise yalnızca elle sıraya eklenenler (şarkı bitti); false ise çalınamayan için yedek sonuç da olur */
  function pickNext(userOnly){
    if(!pick)return false;var q=(pick.q||[]).slice(),k=-1;
    for(var i=0;i<q.length;i++){if(q[i].u||!userOnly){k=i;break;}}
    if(k<0){if(userOnly){if(pick.mix)pickEnd();else mixFrom(pick.id,pick.t);}return false;}
    var nx=q.splice(k,1)[0];if(userOnly)q=q.filter(function(x){return x.u;}); /* yeni şarkıda eski aramanın yedekleri anlamsız */
    pick={id:nx.id,t:nx.t||"",q:q,at:(pick.at||0)+1};resume=null;if(nx.by)pick.by=nx.by;
    now={id:pick.id,t:pick.t};apply();paintUI();if(X.onJuke)X.onJuke();return true;
  }
  function userQ(){return pick?(pick.q||[]).filter(function(x){return x.u;}):[];}
  /* sıraya ekle: çalan istek yoksa hemen çalar */
  function ytAdd(o){
    if(!o||!/^[A-Za-z0-9_-]{11}$/.test(o.id||""))return 0;
    var it={id:o.id,t:String(o.t||"").slice(0,120),u:1};if(o.by)it.by=String(o.by).slice(0,24);
    if(!pick||J.src!=="yt"||!J.playing){ytPlay({id:it.id,t:it.t,by:it.by,q:userQ()});return -1;}
    if(pick.id===it.id||userQ().some(function(x){return x.id===it.id;}))return userQ().length;
    var u=userQ();if(u.length>=12)return 0;u.push(it);
    pick={id:pick.id,t:pick.t,by:pick.by,q:u.concat((pick.q||[]).filter(function(x){return !x.u;})).slice(0,14),at:pick.at,mix:pick.mix};
    paintUI();if(X.onJuke)X.onJuke();return u.length;
  }
  function qDel(i){var u=userQ();if(!u[i])return;u.splice(i,1);pick={id:pick.id,t:pick.t,by:pick.by,q:u.concat((pick.q||[]).filter(function(x){return !x.u;})),at:pick.at,mix:pick.mix};paintUI();if(X.onJuke)X.onJuke();}
  function qNow(i){var u=userQ(),it=u[i];if(!it)return;u.splice(i,1);ytPlay({id:it.id,t:it.t,by:it.by,q:u});}
  /* arama sonuçlarını sırala: canlı yayın, çok kısa/çok uzun, karaoke/cover/remix gibi istenmeyen sürümler geri düşer */
  var BADW=/(karaoke|cover|remix|slowed|reverb|\b8d\b|nightcore|sped ?up|speed ?up|tepki|reaction|1 saat|1 hour|10 hours|saatlik)/i;
  var LONGQ=/(mix|saat|hour|\bset\b|konser|concert|album|albüm|full|playlist|liste|karışık|potpori|lofi|lo-fi|ambient|ambiyans|fon müzi|radyo|radio|şömine|fireplace|jazz|caz)/i;
  function rank(q,r){
    var badQ=BADW.test(q),longQ=LONGQ.test(q);
    return r.map(function(x,i){var s=100-i*4,t=x.t||"";
      if(x.live)s-=longQ?10:60;
      if(x.d){if(x.d<60)s-=50;else if(x.d>900&&!longQ)s-=35;}
      if(!badQ&&BADW.test(t))s-=25;
      if(/official|resmi|audio|lyric|klip|video clip/i.test(t))s+=6;
      return {x:x,s:s,i:i};}).sort(function(a,b){return b.s-a.s||a.i-b.i;}).map(function(o){return o.x;});
  }
  /* ---- favoriler (bütün ekranlarda ortak) ve son çalınanlar ---- */
  function okId(x){return x&&/^[A-Za-z0-9_-]{11}$/.test(x.id||"");}
  function lst(k){try{var a=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(a)?a.filter(okId):[];}catch(e){return [];}}
  var FAV=lst("klb.ytfav"),HIS=lst("klb.ythis");
  function keep(k,a){try{localStorage.setItem(k,JSON.stringify(a));}catch(e){}}
  function isFav(id){return FAV.some(function(x){return x.id===id;});}
  function favTog(o){
    if(!okId(o)){toast("Önce bir şarkı çal.","warn");return;}
    var on=isFav(o.id);FAV=on?FAV.filter(function(x){return x.id!==o.id;}):[{id:o.id,t:String(o.t||"").slice(0,120)}].concat(FAV).slice(0,60);
    keep("klb.ytfav",FAV);if(X.put)X.put("ytfav",{l:FAV,at:Date.now()});toast(on?"Favorilerden çıkarıldı.":"Favorilere eklendi.");paintUI();paintSug(null);
  }
  X.ytFavSet=function(v){if(!v||!Array.isArray(v.l))return;FAV=v.l.filter(okId).slice(0,60);keep("klb.ytfav",FAV);paintUI();paintSug(null);};
  /* en az 20 sn çalınan "son çalınanlar"a girer (disk: şarkı başına tek yazma) */
  var heT=0;
  function heard(n){clearTimeout(heT);if(!n||!n.id||!n.t)return;heT=setTimeout(function(){if(now.id!==n.id||!J.playing||(HIS[0]&&HIS[0].id===n.id))return;HIS=[{id:n.id,t:String(n.t).slice(0,120)}].concat(HIS.filter(function(x){return x.id!==n.id;})).slice(0,30);keep("klb.ythis",HIS);if(X.put)X.put("ythis",{l:HIS,at:Date.now()});},20000);}
  X.ytHisSet=function(v){if(!v||!Array.isArray(v.l))return;HIS=v.l.filter(okId).slice(0,30);keep("klb.ythis",HIS);if(!qi.value.trim())paintSug(null);};
  var skAt=0,skTo=0; /* art arda basışlar toplansın: oynatıcı süreyi geç bildirir */
  function seek(d){if(!here()){if(X.emit)X.emit({t:"yt",op:"seek",d:d});return;}if(!player||!ready)return;if(d<0)retry.id="";try{var n=Date.now(),t=n-skAt<1500?skTo:player.getCurrentTime()||0,u=player.getDuration()||0;skTo=Math.max(0,u?Math.min(u-2,t+d):t+d);skAt=n;player.seekTo(skTo,true);}catch(x){}setTimeout(paintPos,350);}
  function mmss(t){t=Math.max(0,Math.floor(t||0));var h=Math.floor(t/3600),m=Math.floor(t/60)%60,c=("0"+t%60).slice(-2);return h?h+":"+("0"+m).slice(-2)+":"+c:m+":"+c;}
  var dragAt=0;
  function paintPos(){
    var t=0,u=0;if(player&&ready&&J.src==="yt")try{t=player.getCurrentTime()||0;u=player.getDuration()||0;}catch(x){}
    [yp,yp2].forEach(function(b){b.classList.toggle("off",!(u>0));if(!(u>0))return;var r=$("input",b),q=$$("span",b);if(Date.now()-dragAt>1200)r.value=Math.round(t/u*1000);q[0].textContent=mmss(t);q[1].textContent=mmss(u);});
  }
  [yp,yp2].forEach(function(b){var r=$("input",b);r.addEventListener("input",function(){dragAt=Date.now();barKeep();});r.addEventListener("change",function(){dragAt=0;try{var u=player.getDuration()||0;if(u)player.seekTo(u*r.value/1000,true);}catch(x){}});});
  function barKeep(){if(mode==="full")barShow();}
  setInterval(function(){if(!document.hidden&&(mode==="plak"||mode==="full"))paintPos();else if(mode==="off"||mode==="remote")yp.classList.add("off");},1000);
  function act(k){
    if(k==="pp")X.jukeToggle();
    else if(k==="fav")favTog(now.id?now:pick);
    else if(k==="app"){if(here())ytApp();else if(X.emit)X.emit({t:"yt",op:"app"});}
    else if(+k)seek(+k);
    barKeep();
  }
  [yb,ybox].forEach(function(r){r.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-y]");if(b){e.stopPropagation();act(b.dataset.y);}});});
  /* kumandanın medya tuşları */
  document.addEventListener("keydown",function(e){
    var k=e.key;if(!/^Media/.test(k||""))return;
    if(k==="MediaPlayPause"||(k==="MediaPlay"&&!J.playing)||(k==="MediaPause"&&J.playing))X.jukeToggle();
    else if(k==="MediaTrackNext")X.jukeStep(1);else if(k==="MediaTrackPrevious")X.jukeStep(-1);
    else if(k==="MediaFastForward")seek(30);else if(k==="MediaRewind")seek(-30);else return;
    e.preventDefault();barKeep();
  },true);
  var fcache={};
  function ytFind(q,cb){
    q=String(q||"").trim();if(!q){cb({ok:false,err:"Bir şarkı ya da sanatçı yaz."});return;}
    var ck=q.toLocaleLowerCase("tr"),c=fcache[ck];if(c&&Date.now()-c.at<10*60e3){cb({ok:true,r:c.r});return;}
    if(!(B&&typeof B.ytSearch==="function"&&X.tapoCall)){cb({ok:false,err:"Arama için uygulamanın yeni sürümü gerekiyor."});return;}
    X.tapoCall("ytSearch",[q],function(o){if(!o||o.ok===false||!o.r){cb({ok:false,err:(o&&o.err)?"YouTube'a ulaşılamadı.":"Arama olmadı."});return;}
      var r=rank(q,o.r.filter(function(x){return x&&/^[A-Za-z0-9_-]{11}$/.test(x.id||"");}));if(r.length)fcache[ck]={r:r,at:Date.now()};cb({ok:true,r:r});});
  }
  /* sonuca dokununca: o şarkı çalar; elle sıraya eklenenler korunur, kalan sonuçlar yalnızca çalınamazsa yedek */
  function playFrom(r,i){var rest=r.slice(i+1).concat(r.slice(0,i)).slice(0,4).map(function(x){return {id:x.id,t:x.t};});return ytPlay({id:r[i].id,t:r[i].t,q:userQ().concat(rest)});}
  X.ytPlay=ytPlay;X.ytFind=ytFind;X.ytAdd=ytAdd;X.ytQueue=function(){return pick?{now:{id:pick.id,t:pick.t,by:pick.by||""},q:userQ()}:null;};
  X.ytPickGet=function(){return pick?{id:pick.id,t:pick.t,by:pick.by,q:pick.q,at:pick.at,mix:pick.mix}:null;};
  function sig(o){return o?pk(o)+"#"+(o.q||[]).map(function(x){return x.id+(x.u?"u":"");}).join(","):"";}
  X.ytPickSet=function(p){if(sig(p)===sig(pick))return;pick=p&&/^[A-Za-z0-9_-]{11}$/.test(p.id||"")?{id:p.id,t:String(p.t||""),by:p.by,q:p.q||[],at:p.at||0,mix:p.mix?1:0}:null;why("başka ekrandan");if(pick)now={id:pick.id,t:pick.t};else now={id:"",t:""};paintQ();};
  /* sesle: "… çal" → en uygun sonuç */
  X.ytAsk=function(q,done){ytFind(q,function(o){if(!o.ok||!o.r.length){toast(o.err||"Bulunamadı.","warn");if(done)done(false);return;}playFrom(o.r,0);toast("Çalıyor: "+o.r[0].t);if(done)done(true);});};
  var qi=$("#ytQ"),qr=$("#ytRes"),qs=$("#ytSug"),qq=$("#ytQueue"),qin=$(".ysq .yin"),last=null;
  function tvm(){return document.body.classList.contains("tvmode");}
  function esc(t){var d=document.createElement("div");d.textContent=t==null?"":String(t);return d.innerHTML;}
  /* son aramalar (yalnızca bu cihazda) */
  function recent(){try{var a=JSON.parse(localStorage.getItem("klb.ytq")||"[]");return Array.isArray(a)?a:[];}catch(e){return [];}}
  function remember(q){var a=recent().filter(function(x){return x.toLocaleLowerCase("tr")!==q.toLocaleLowerCase("tr");});a.unshift(q);try{localStorage.setItem("klb.ytq",JSON.stringify(a.slice(0,8)));}catch(e){}}
  function chips(lb,list){
    qs.innerHTML=list.length?'<span class="lb">'+esc(lb)+'</span>':"";
    list.forEach(function(t){var c=mk("button","chip");c.type="button";c.textContent=t;c.onclick=function(){qi.value=t;qin.classList.add("has");go();};qs.appendChild(c);});
  }
  var READY=["Türkçe pop 2000'ler","90'lar Türkçe pop","Rakı sofrası şarkıları","Anadolu rock","Arabesk damar","Oyun havası","Slow yabancı şarkılar","Deep house lounge","Latin jazz","Lofi"];
  function paintSug(list){
    if(list&&list.length){chips("Öneri",list);return;}
    if(qi.value.trim()){qs.innerHTML="";return;}
    qs.innerHTML="";
    function c(t,f,x){var b=mk("button","chip"+(x?" fx":""));b.type="button";b.textContent=t;b.onclick=f;qs.appendChild(b);}
    if(FAV.length)c("Favoriler ("+FAV.length+")",function(){showList("Favoriler",FAV);},1);
    if(HIS.length)c("Son çalınanlar",function(){showList("Son çalınanlar",HIS);},1);
    var seen={};recent().slice(0,4).concat(READY).slice(0,11).forEach(function(t){if(seen[t])return;seen[t]=1;c(t,function(){qi.value=t;qin.classList.add("has");go();});});
  }
  function showList(nm,a){lastQ="";sugN++;cards(a.slice(0,30),nm);}
  /* yazarken YouTube önerileri (anahtarsız, JSONP) */
  var sugN=0,sugT=0;
  function suggest(q){
    clearTimeout(sugT);if(!q){sugN++;paintSug(null);return;}
    sugT=setTimeout(function(){var n=++sugN,cb="__ytsg"+n,sc=document.createElement("script");
      function done(){try{delete window[cb];}catch(e){window[cb]=undefined;}if(sc.parentNode)sc.parentNode.removeChild(sc);}
      window[cb]=function(d){done();if(n!==sugN||qi.value.trim()!==q)return;var a=((d&&d[1])||[]).map(function(x){return x&&x[0];}).filter(function(x){return x&&x.toLocaleLowerCase("tr")!==q.toLocaleLowerCase("tr");}).slice(0,6);paintSug(a);};
      sc.onerror=done;sc.src="https://suggestqueries-clients6.youtube.com/complete/search?client=youtube&ds=yt&hl=tr&gl=tr&oe=utf-8&q="+encodeURIComponent(q)+"&callback="+cb;document.head.appendChild(sc);},220);
  }
  function meta(x){var a=[];if(x.ch)a.push(esc(x.ch));if(x.live)a.push("<i>CANLI</i>");else if(x.len)a.push(esc(x.len));if(x.v)a.push(esc(x.v)+(/^[\d.,\s\u00a0]+(B|Mn|Mr|K|M)?$/.test(x.v)?(x.live?" izliyor":" izlenme"):""));return a.join(" · ");}
  function paintRes(){
    if(!last||!last.length)return;var u=userQ();
    $$(".ytr",qr).forEach(function(b){var id=b.dataset.id;b.classList.toggle("on",!!pick&&pick.id===id);b.classList.toggle("q",u.some(function(x){return x.id===id;}));
      var a=$(".yadd",b);a.textContent=b.classList.contains("q")?"✓":"+";a.title=b.classList.contains("q")?"Sırada":"Sıraya ekle";});
  }
  function paintQ(){
    if(!qq)return;var u=userQ();
    if(!pick||J.src!=="yt"){qq.innerHTML="";paintRes();return;}
    var h='<div class="qh"><span class="lb">Şimdi</span><b>'+esc(pick.t)+(pick.by?' <em style="opacity:.6;font-style:normal">· '+esc(pick.by)+'</em>':'')+'</b>'+(u.length?'<button type="button" data-a="nx">Sıradaki ▸</button>':'')+'<button type="button" data-a="end">Listeye dön</button></div>';
    if(u.length){h+='<ol>'+u.map(function(x,i){return '<li><em>'+(i+1)+'.</em><span>'+esc(x.t)+(x.by?' <em>· '+esc(x.by)+'</em>':'')+'</span><button type="button" data-a="now" data-i="'+i+'">Çal</button><button type="button" data-a="del" data-i="'+i+'" aria-label="Sıradan çıkar">✕</button></li>';}).join("")+'</ol>';}
    else h+='<div style="font-size:.72rem;opacity:.55;margin-top:.3rem">Sırada şarkı yok. Sonuçlardaki + ile sıraya ekleyin; şarkı bitince sıradaki çalar.</div>';
    qq.innerHTML=h;paintRes();
  }
  qq.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-a]");if(!b)return;var a=b.dataset.a,i=+b.dataset.i;
    if(a==="nx")ytStep(1);else if(a==="end")pickEnd();else if(a==="now")qNow(i);else if(a==="del")qDel(i);});
  function doSearch(){
    var q=qi.value.trim();if(!q){qi.focus();return;}
    sugN++;clearTimeout(sugT);qs.innerHTML="";
    qr.innerHTML='<div class="fun">Aranıyor…</div>';
    ytFind(q,function(o){
      if(qi.value.trim()!==q)return; /* bu arada başka şey yazıldı */
      if(!o.ok){qr.innerHTML='<div class="fun"></div>';qr.firstChild.textContent=o.err;return;}
      if(!o.r.length){qr.innerHTML='<div class="fun">Sonuç yok. Başka türlü yaz.</div>';return;}
      remember(q);cards(o.r.slice(0,12),"");
    });
  }
  function cards(R,nm){
      last=R;qr.innerHTML="";qr.scrollLeft=0;
      if(nm){var hd=mk("div","yall",'<span></span><button type="button" class="b sm">Hepsini çal</button>');hd.firstChild.textContent=nm;
        hd.lastChild.onclick=function(){if(ytPlay({id:R[0].id,t:R[0].t,q:R.slice(1,13).map(function(x){return {id:x.id,t:x.t,u:1};})}))toast(nm+" çalıyor.");};qr.appendChild(hd);}
      R.forEach(function(x,i){var b=mk("div","ytr",'<button type="button" class="ytp"><img alt="" loading="lazy"><div><b></b><span class="m"></span></div></button><button type="button" class="yadd" aria-label="Sıraya ekle">+</button>');b.dataset.id=x.id;
        $("img",b).src="https://i.ytimg.com/vi/"+x.id+"/mqdefault.jpg";$("b",b).textContent=x.t;$(".m",b).innerHTML=meta(x);
        $(".ytp",b).onclick=function(){if(playFrom(R,i))toast("Çalıyor: "+x.t);};
        $(".yadd",b).onclick=function(){var n=ytAdd(x);if(n<0)toast("Çalıyor: "+x.t);else if(n>0)toast("Sıraya eklendi ("+n+".): "+x.t);else toast("Sıra dolu.","warn");};
        qr.appendChild(b);});
      paintRes();
      if(tvm()){var f=$(".ytp",qr);if(f)try{f.focus();}catch(e){}}
  }
  function go(){lastQ=qi.value.trim();qi.blur();doSearch();}
  $("#ytQgo").onclick=go;
  $("#ytClr").onclick=function(){qi.value="";qin.classList.remove("has");lastQ="";qr.innerHTML="";last=null;suggest("");try{qi.focus();}catch(e){}};
  var lastQ="",qT=0;
  function autoQ(){var v=qi.value.trim();if(v&&v!==lastQ){lastQ=v;doSearch();}}
  qi.addEventListener("keydown",function(e){if(e.key==="Enter"||e.keyCode===13||e.keyCode===66){e.preventDefault();go();}});
  /* TV klavyesi "Ara/Bitti" tuşunda her zaman Enter göndermez: yazı değişip durunca ve klavye kapanınca kendisi arar */
  qi.addEventListener("change",autoQ);
  qi.addEventListener("focus",function(){if(!qi.value.trim())paintSug(null);});
  qi.addEventListener("input",function(){var v=qi.value.trim();qin.classList.toggle("has",!!qi.value);suggest(v);clearTimeout(qT);if(tvm())qT=setTimeout(autoQ,1600);});
  paintSug(null);paintQ();
  X.ytSync=ytSync;X.ytSrc=ytSrc;X.ytGo=ytGo;X.ytStep=ytStep;X.ytApp=ytApp;
  X.ytFull=function(on){if(J.src==="yt"&&!here()){if(X.emit)X.emit({t:"yt",op:on?"fulltog":"small"});return;}full=!!on&&J.src==="yt";if(full&&!J.playing){J.playing=true;X.paintJuke();}else ytSync();};
  X.ytBack=function(){if(mode==="full"){full=false;ytSync();return true;}return false;};
  X.ytOp=function(e){
    if(e.op==="full"||e.op==="small"||e.op==="fulltog"||e.op==="app"||e.op==="seek"){if(!here()||J.src!=="yt")return;
      if(e.op==="seek")seek(+e.d||0);else if(e.op==="app")ytApp();else{if(e.op!=="small"&&X.idleOn())X.hideIdle();X.ytFull(e.op==="fulltog"?mode!=="full":e.op==="full");}return;}
    if((!player||!ready)&&tvApp()&&B&&B.mediaKey){B.mediaKey(e.op==="prev"?"prev":"next");return;}if(e.op==="next"&&pick&&here()){pickNext(true);return;}if(!player||!ready)return;try{if(e.op==="next")player.nextVideo();else if(e.op==="prev")player.previousVideo();}catch(x){}};
  X.ytNow=function(v){if(v&&typeof v.id==="string"&&!player){now={id:v.id,t:String(v.t||"")};paintUI();}};
  X.ytBackHere=function(){if(appAt){appAt=0;paintUI();}}; /* TV, YouTube uygulamasından Kafkas'a döndü */
  X.ytNowInfo=function(){return J.src==="yt"?{t:now.t||YL[(J.y|0)%YL.length][1],id:now.id}:null;};
  X.saverFire=function(){if(X.S.saver!=="somine"||!X.fire||X.fireIsOn())return false;X.fireAuto=true;try{X.fire();}finally{X.fireAuto=false;}return true;};
  $("#ytFull").onclick=function(){X.ytFull(true);};
  $("#ytApp").onclick=function(){act("app");};
  $("#ytSmall").onclick=function(){X.ytFull(false);};
  $("#ytNextV").onclick=function(){ytStep(1);};
  $(".ycatch",ybox).addEventListener("click",function(e){e.stopPropagation();if(mode==="saver")X.hideIdle();else if(mode==="full"){if(barOff)barShow();else{clearTimeout(barT);barOff=true;ybox.classList.add("nobar");}}else if(mode==="plak"||mode==="mini")X.ytFull(true);});
  var jv=$("#jvol");if(jv)jv.addEventListener("input",function(){if(player&&ready){try{player.setVolume(+jv.value);}catch(x){}}});
  window.addEventListener("resize",function(){if(mode==="plak")place("plak");});
  window.addEventListener("scroll",function(){if(mode==="plak")place("plak");},{passive:true});
  /* oynatıcı kendiliğinden durduysa (reklam sonrası, ağ) plak durumuna geri getir; kumanda bizim düğmelerimiz */
  /* kumanda odağı YouTube kutusuna girerse (TV) geri al: yoksa ok/geri tuşları uygulamaya ulaşmaz */
  setInterval(function(){var a=document.activeElement;if(a&&a.tagName==="IFRAME"&&(mode!=="full"||tvm())){try{a.blur();}catch(x){}try{window.focus();}catch(x){}}},700);
  setInterval(function(){if(mode==="plak")place("plak");if(player&&ready){if(J.playing)publish();if(Date.now()-ourPause>3000)apply();}if(J.src==="yt"&&want()!==mode)ytSync();},1000);
  ytSync();
})();

/* ---------- senkron 1.9: tablet ⇄ TV eşit — biri kapalıysa diğeri tek başına çalışır, ikisi açıkken ayna ----------
   Ortak kayıtlar: music (plak), view (sekme + açık oyun), screen (koruyucu, şömine), night (misafirler/skor), set (ayarlar).
   Oyun içindeki her dokunuş, aynı rastgelelik tohumuyla diğer ekranda tekrarlanır. */
/* hafif mod: TV ve tabletin (uygulama) zayıf grafik işlemcisi için ağır görsel katmanlar kapalı; tarayıcıda ?lite ile denenir */
try{var lr=window.KLBTapo&&KLBTapo.role?KLBTapo.role():"";if(lr==="tv"||lr==="hub"||lr==="tablet"||/[?&]lite(&|$)/.test(location.search))document.documentElement.classList.add("lite");}catch(e){}
(function(){
  var B=window.KLBTapo;if(!(B&&typeof B.pull==="function"))return;
  var role=X.role=B.role(),ver=0,ss=0,applying=0,audio=true,peer={},actAt=0,actEm=0,rAct=0,tvPage=false,leadHere=true,ridN=0,lastN=null;
  var view={tab:"salon",g:null,n:null},scr={idle:false,fire:false};
  var NOMIRROR={mafya:1,sinema:1,tabu:1}; /* gizli roller / gizli kelime: diğer ekranlarda (TV) açılmaz, yalnızca oynanan cihazda */
  function J(s){try{return JSON.parse(s)||{};}catch(e){return {};}}
  function rid(){return Date.now().toString(36)+"-"+(++ridN);} /* Math.random yok: tohumlu diziyi bozmasın */
  function put(n,v){if(applying)return;try{B.put(n,JSON.stringify(v));}catch(e){}}
  function emit(e){if(applying)return;e.at=Date.now();try{B.emit(JSON.stringify(e));}catch(x){}}
  X.put=put;X.emit=emit;X.syncing=function(){return applying>0;};
  X.audioHere=function(){ /* müzik: TV açıkken (Kafkas ya da YouTube önde) tabletler asla çalmaz; TV kapalıysa tek tablet */
    if(role!=="tv"&&peer&&peer.role==="tv"&&peer.on&&!peer.page)return false; /* eski uygulama sürümleri için de */
    return audio;
  };
  X.quiet=function(){
    if(view.g&&view.priv&&X.curGame&&X.curGame()===view.g)return false; /* yansıtılmayan oyun (Mafya, Tabu, telefon oyunu) yalnızca burada: sesi de buradan */ /* oyun sesi: TV'de Kafkas öndeyse TV'den; değilse oyunun oynandığı (son dokunulan) tabletten */
    if(role==="tv"||tvPage)return !audio;
    var n=Date.now(),l=n-actAt<6e5,r=n-rAct<6e5;
    if(l||r)return !(l&&actAt>=rAct);
    return !leadHere; /* kimse dokunmadıysa (ör. misafir telefonları oynatıyor): tek tablet */
  };
  X.peer=function(){return peer;};
  X.tvPageOn=function(){return tvPage;};
  /* gece kaydının tek yazarı (g2-sync.js): Kafkas sayfası öndeyse TV, değilse kimliği küçük tablet (Node'un "lead" bilgisi) */
  X.isLead=function(){return leadHere;};

  /* aynı rastgelelik: dokunan ekran tohum seçer, diğeri aynı tohumla tekrarlar */
  var R0=Math.random,seeded=false,wantSd=null;
  function prng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  X.seedBegin=function(sd){if(seeded)return null;seeded=true;if(sd==null&&wantSd!=null)sd=wantSd;wantSd=null;if(sd==null)sd=Math.floor(R0()*4294967296);Math.random=prng(sd);if(X.NX)X.NX.seedOn();return sd;};
  X.seedEnd=function(){if(seeded){seeded=false;Math.random=R0;if(X.NX)X.NX.seedOff();}};
  /* açılan oyun aynalanıyor mu: diğer ekrandan gelen açılışta açanın kararı (view.priv) geçerli */
  X.sessMir=function(id){if(applying)return !!(view.g===id&&!view.priv);return !(NOMIRROR[id]||(X.isPhoneGame&&X.isPhoneGame(id)));};
  /* zaten tohumlu bir dokunuşun içinde oyun açılırsa (ör. turnuvanın "Sıradaki"): yeni tohum o dizinin kendisinden türetilir,
     böylece "view" kaydıyla gelen ekran da aynı tohumla açar */
  X.seedSub=function(){if(!seeded)return null;var sd=Math.floor(Math.random()*4294967296);Math.random=prng(sd);return sd;};

  function pathOf(el){var p=[];while(el&&el.nodeType===1){if(el.id){p.unshift(el.id);return p.join("/");}var i=0,x=el;while((x=x.previousElementSibling))i++;p.unshift(i);el=el.parentElement;}return null;}
  function byPath(s){var a=String(s).split("/"),el=document.getElementById(a[0]);for(var i=1;el&&i<a.length;i++)el=el.children[+a[i]];return el||null;}
  var open=false;
  function endSeed(){if(open){open=false;X.seedEnd();}}
  document.addEventListener("click",function(e){
    if(applying)return;var go=document.getElementById("gameov");if(!go||!go.classList.contains("on"))return;
    if(view.g&&view.priv)return;
    var t=e.target;if(!t||t.nodeType!==1||!go.contains(t)||(t.closest&&t.closest("#gback")))return;
    var p=pathOf(t);if(!p)return;
    var sd=X.seedBegin();if(sd==null)return;open=true;setTimeout(endSeed,0);
    var vals=[];Array.prototype.forEach.call(go.querySelectorAll("input,textarea,select"),function(i){var ip=pathOf(i);if(ip)vals.push([ip,i.type==="checkbox"?(i.checked?1:0):i.value]);});
    emit({t:"c",p:p,sd:sd,v:vals,n:view.n});
  },true);
  window.addEventListener("click",endSeed,false);
  function aClick(e){
    var go=document.getElementById("gameov");if(!go||!go.classList.contains("on"))return;
    (e.v||[]).forEach(function(x){var i=byPath(x[0]);if(i){if(i.type==="checkbox")i.checked=!!x[1];else if(i.value!==x[1])i.value=x[1];}});
    var el=byPath(e.p);if(!el)return;
    X.seedBegin(e.sd);try{el.click();}finally{X.seedEnd();}
  }

  /* başka ekranda telefonla oynanan oyun bitti: sonucu bu ekranda 20 sn göster */
  function winCard(o){
    try{var old=document.getElementById("wincard");if(old)old.remove();
      var d=document.createElement("div");d.id="wincard";d.style.cssText="position:fixed;inset:0;z-index:9990;display:flex;align-items:center;justify-content:center;background:rgba(8,6,5,.82);padding:1.5rem";
      var es=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});};
      d.innerHTML='<div class="bigcard" style="max-width:40rem;width:100%"><div class="k">'+es(o.k)+'</div><div class="q">'+(o.w?"♛ ":"")+es(o.h)+'</div><div class="rank">'+
        (o.r||[]).map(function(t,i){return '<div class="r'+(i===0&&o.w?" w1":"")+'"><b>'+(i+1)+'</b><span>'+es(t.n)+'</span><em>'+es(t.v)+'</em></div>';}).join("")+'</div></div>';
      d.onclick=function(){d.remove();};document.body.appendChild(d);
      if(X.idleOn&&X.idleOn()&&X.hideIdle)X.hideIdle();
      if(o.w){if(X.confetti)X.confetti();if(X.sfx)X.sfx("win");}
      setTimeout(function(){if(d.parentNode)d.remove();if(X.resetIdle)X.resetIdle();},20000);
    }catch(x){}
  }
  X.mirror=function(k,v){
    if(applying)return;
    if(k==="tab"){if(view.tab===v)return;view.tab=v;view.at=Date.now();put("view",view);}
    else if(k==="open"){view.g=v.id;view.d=!!v.d;view.sd=v.sd;view.n=lastN=rid();view.op=Date.now();view.priv=!!NOMIRROR[v.id]||!!(X.isPhoneGame&&X.isPhoneGame(v.id));view.at=Date.now();put("view",view);}
    else if(k==="close"){view.g=null;view.n=lastN=rid();view.at=Date.now();put("view",view);}
    else if(k==="idle"||k==="fire"){if(scr[k]===!!v)return;scr[k]=!!v;if(k==="fire")scr.auto=!!v&&!!X.fireAuto; /* auto: koruyucu olarak yandı, TV'deki başka uygulamanın üstüne çıkmaz */scr.at=Date.now();put("screen",scr);}
    else if(k==="act"){var t=Date.now();actAt=t; /* "son dokunulan ekran" her dokunuşta güncel kalsın (X.quiet) */
      if(t-actEm>10000||rAct>actEm){actEm=t;emit({t:"act"});}} /* yayın seyrek; ama öbür ekran araya girdiyse hemen bildir */
    else if(k==="win"){if(view.g&&view.priv)emit({t:"win",o:v});}
  };
  var NOLS=/^klb\.(stn|vol|night|idle|sfx|saver|src|y|book|ambvol|ambauto|gp|k|pane|dev|pairSkip)$|^klb\.(upd|tapo|base|sw)/;
  X.onSave=function(k,v){if(applying||NOLS.test(k))return;var t=JSON.stringify(v);if(t&&t.length<20000)emit({t:"ls",k:k,v:v});};
  X.putSet=function(){put("set",{idle:X.S.idleSec,sfx:X.sfxOn?X.sfxOn():true,saver:X.S.saver||"sahne"});};
  function cur(){var j=X.S.juke;return {i:j.i,playing:!!j.playing,vol:Math.round(X.au.volume*100),src:j.src||"loc",y:j.y|0,p:X.ytPickGet?X.ytPickGet():null,at:Date.now()};}
  X.onJuke=function(){if(!applying)put("music",cur());};
  /* "çalıyor" kaydı, çalan cihazın 4 dakikada bir tazelemesiyle geçerli kalır. Tazelenmemiş (dünden kalma) kayıtla açılan ekran müziği kendiliğinden başlatmaz. */
  var awayAt=0,beatAt=0;
  function mOld(m){var a=Date.now()-(m.at||0);return a>12*60e3||a<-5*60e3;}
  setInterval(function(){if(!X.S.juke.playing||!X.audioHere()||(role==="tv"&&awayAt))return;if(Date.now()-beatAt>9*60e3){beatAt=Date.now();put("music",cur());}},30000);
  /* açık oyun / elle yakılmış şömine sürüyorsa kaydı taze tut: geç katılan ekran yetişsin, kapanan gecenin kaydı ise bayatlasın */
  setInterval(function(){if(!leadHere||document.hidden)return;var n=Date.now();
    if(view.g&&X.curGame()===view.g&&n-(view.at||0)>8*60e3){view.at=n;put("view",view);}
    if(scr.fire&&X.fireIsOn()&&n-(scr.at||0)>8*60e3){scr.at=n;put("screen",scr);}},60000);

  function aMusic(m,first){
    var j=X.S.juke,fix=false;
    if(typeof m.i==="number"&&m.i>=0&&m.i<X.STN.length&&m.i!==j.i){j.i=m.i;X.save("klb.stn",m.i);}
    if((m.src==="yt"||m.src==="loc")&&j.src!==m.src){j.src=m.src;X.save("klb.src",m.src);}
    if(typeof m.y==="number"&&m.y!==j.y){j.y=m.y;X.save("klb.y",m.y);}
    if(m.playing===true&&!j.playing&&(m.at?mOld(m):first))fix=true; /* eski kayıt: duraklatılmış say */
    else if(typeof m.playing==="boolean")j.playing=m.playing;
    if(m.p!==undefined&&X.ytPickSet)X.ytPickSet(m.p);
    if(typeof m.vol==="number"){var v=Math.max(0,Math.min(100,m.vol))/100;if(Math.abs(X.au.volume-v)>.005){X.au.volume=v;X.volSave();var r=document.getElementById("jvol");if(r)r.value=m.vol;}}
    X.paintJuke(); /* bu ekran çalacaksa çalar, değilse susar */
    if(fix)setTimeout(function(){if(!j.playing)X.onJuke();},50); /* diğer ekranlar da "duraklatıldı" görsün */
  }
  function stale(o){var a=Date.now()-((o&&o.at)||0);return a>30*60e3||a<-10*60e3;} /* saati geri kalmış cihaz eski kaydı "yeni" sanmasın */
  function aView(v,first){
    if(stale(v)){view={tab:X.curTab(),g:X.curGame()?view.g:null,n:X.curGame()?view.n:v.n,sd:view.sd,d:view.d,priv:view.priv,op:view.op,at:view.at};lastN=v.n;return;} /* geç gelen eski kayıt: açma, yeniden de yayma */
    view=v;
    if(v.tab&&X.curTab()!==v.tab)X.showTab(v.tab);
    if(v.n===lastN)return;lastN=v.n;
    if(v.g&&!v.priv){if(X.curGame()!==v.g){X.closeM();wantSd=v.sd==null?null:v.sd;
        /* oyuna geç katıldıysa (sayfa yeni açıldı / ekran uzun süre arkadaydı) bu ekranın baştan başlayan oyunu esas sayılmaz */
        if(X.NX&&v.sd!=null&&(first||Date.now()-(v.op||v.at||0)>15000))X.NX.markLate(X.NX.sid(v.sd));
        try{X.openGame(v.g,v.d);}finally{wantSd=null;}}} /* openGame tohumu kendisi açar: v.sd ile */
    else if(!v.g&&X.curGame())X.closeGame();
  }
  function aScreen(s,first){
    if(stale(s)){scr={idle:!!X.idleOn(),fire:!!X.fireIsOn(),at:s.at};return;}
    scr=s;var busy=X.curGame()||(X.menuPrepOn&&X.menuPrepOn()),away=role==="tv"&&document.hidden; /* away: şömineyi uygulama kendisi (FireOver) çizer */
    if(s.fire&&!X.fireIsOn()){if(!away&&!(s.auto&&busy))X.fire();}else if(!s.fire&&X.fireIsOn())X.fireOff();
    if(s.idle&&!X.idleOn()){if(!busy)X.showIdle();}else if(!s.idle&&X.idleOn())X.hideIdle(); /* bu ekranda oyun ya da tarif açıkken başka ekranın koruyucusu üstünü örtmesin */
  }
  function aSet(v){
    if(typeof v.idle==="number"&&v.idle!==X.S.idleSec){X.S.idleSec=v.idle;X.save("klb.idle",v.idle);if(X.resetIdle)X.resetIdle();}
    if(typeof v.sfx==="boolean"&&X.setSfx&&X.sfxOn&&X.sfxOn()!==v.sfx)X.setSfx(v.sfx);
    if(typeof v.saver==="string"&&v.saver!==X.S.saver){X.S.saver=v.saver;X.save("klb.saver",v.saver);}
  }
  function aEv(e){
    if(!e||!e.t)return;
    if((e.t==="win"||e.t==="yt"||e.t==="act")&&e.at&&Date.now()-e.at>5*60e3)return; /* birikmiş eski olay */
    if(e.t==="c"){if(!e.n||e.n===view.n)aClick(e);} /* dokunuş yalnızca yapıldığı oyuna işlenir */
    else if(e.t==="ls"&&typeof e.k==="string"&&/^klb\./.test(e.k)&&!NOLS.test(e.k)){try{localStorage.setItem(e.k,JSON.stringify(e.v));}catch(x){}}
    else if(e.t==="act"){rAct=Date.now();if(X.resetIdle&&!X.idleOn())X.resetIdle();}
    else if(e.t==="yt"&&X.ytOp)X.ytOp(e);
    else if(e.t==="win"&&e.o)winCard(e.o);
  }
  function tick(){
    var o=J(B.pull(ver,ss));if(o.ver==null)return;
    var first=ver===0,r=o.regs||{};peer=o.peer||{};
    applying++;
    try{
      leadHere=o.lead!==undefined?!!o.lead:!!o.audio;
      tvPage=o.tvPage!==undefined?!!o.tvPage:!!(peer.role==="tv"&&peer.on&&peer.page); /* eski uygulama: birincil eşten */
      if(!!o.audio!==audio){audio=!!o.audio;X.paintJuke();}
      if(r.set)aSet(r.set);
      if(r.slow&&X.slowRecv)X.slowRecv(r.slow);
      if(r.sun&&r.sun.d){try{localStorage.setItem("klb.sunsetDone",JSON.stringify(r.sun.d));}catch(x){}}
      if(r.night&&X.setNight)X.setNight(r.night);
      if(X.NX)Object.keys(r).forEach(function(k){if(/^n[xs][a-z]+$/.test(k))X.NX.recv(k,r[k]);}); /* cihaz başına gece kayıtları */
      if(r.mem&&X.setMem)X.setMem(r.mem);
      if(r.menu&&X.setMenuStore)X.setMenuStore(r.menu);
      if(r.music)aMusic(r.music,first);
      if(r.ytnow&&X.ytNow)X.ytNow(r.ytnow);
      if(r.ytfav&&X.ytFavSet)X.ytFavSet(r.ytfav);if(r.ythis&&X.ytHisSet)X.ytHisSet(r.ythis);
      if(r.view)aView(r.view,first);
      if(r.screen)aScreen(r.screen,first);
      if(!first)(o.evs||[]).forEach(function(e){try{aEv(e);}catch(x){}});
    }catch(x){}finally{applying--;}
    ver=o.ver;ss=o.seq;
    if(X.NX){X.NX.ready();X.NX.resolve();} /* ilk çekişte kendi kaydım birleşti: artık yazılabilir */
    if(first){if(!r.music)put("music",cur());if(!r.set)X.putSet();}
  }
  X.syncNow=tick;
  X.onHide=function(tv){tick();if(tv){awayAt=Date.now();try{if(X.scStop)X.scStop();Array.prototype.forEach.call(document.querySelectorAll("video"),function(v){X.vFree(v);});if(X.ytSync)X.ytSync();}catch(e){}}}; /* TV başka uygulamaya geçti: videoları bırak, bellek açılsın */
  X.onShow=function(){tick();
    if(awayAt){var away=Date.now()-awayAt>10*60e3;awayAt=0;if(X.ytBackHere)X.ytBackHere();if(away&&X.S.juke.playing){X.S.juke.playing=false;X.paintJuke();}} /* TV uykudan ya da başka uygulamadan uzun süre sonra döndü: müzik kendiliğinden başlamasın */
    try{var m=X.ytSync?X.ytSync():"";if(X.idleOn()&&m!=="saver"&&X.scResume)X.scResume();if(!X.idleOn()&&X.heroSync)X.heroSync();if(scr.fire&&!scr.auto&&!stale(scr)&&!X.fireIsOn()){applying++;try{X.fire();}finally{applying--;}} /* TV başka uygulamadayken yakılan şömine: Kafkas'a dönünce burada sürsün */
      if(X.fireShow)X.fireShow();if(!X.idleOn()&&X.resetIdle)X.resetIdle();}catch(e){}};
  tick();setInterval(tick,400);
})();

/* ---------- Barmen'in kulağı: uygulamada Android'in konuşma tanıması (TV kumandası mikrofonu, tablet) ---------- */
(function(){
  var B=window.KLBTapo;if(!(B&&typeof B.canListen==="function"))return;
  var ok=false;try{ok=B.canListen();}catch(e){}
  var vmic=$("#vmic"),vs=$("#vstatus");
  /* Mikrofon seviyesi: TV'nin mikrofonu sesi duyuyor mu, halkadan görülür (-1: yeniden dinliyor) */
  var heardLvl=0;
  X.micLevel=function(v){
    if(v<0){vs.textContent="Duyamadım — tekrar söyle, dinliyorum…";heardLvl=0;vmic.style.boxShadow="";return;}
    if(v===0&&!heardLvl)vs.textContent="Dinliyorum… şimdi söyle";
    var k=Math.max(0,Math.min(1,(v-1)/9));if(k>.25)heardLvl=1;
    vmic.style.boxShadow="0 0 0 "+Math.round(4+k*26)+"px rgba(224,86,110,"+(.25+k*.45).toFixed(2)+")";
  };
  X.voiceResult=function(t,fail){
    vmic.classList.remove("live");$("#fab").classList.remove("live");vmic.style.boxShadow="";
    if(fail){vs.textContent="Konuşma tanıma açılamadı — yazarak dene.";return;}
    t=String(t||"").trim();if(!t){vs.textContent=heardLvl?"Sesini duydum ama anlayamadım — tekrar dene.":"Sesini duyamadım. TV'ye dönüp biraz yüksek söyle; Barmen tuşuna yeniden bas.";heardLvl=0;return;}
    heardLvl=0;
    vs.textContent="“"+t+"”";X.heard(t);
  };
  if(!ok)return;
  /* "Barmen ..." diye çağrılınca: arkasından komut geldiyse hemen uygula, yalnızca "Barmen" dendiyse dinle */
  X.wakeText=function(t){
    var s=String(t||"").toLocaleLowerCase("tr"),m=s.match(/bar\s?m[ae]n(?!ü)[a-zçğıöşü]*/); /* "bar menüsü" uyandırma sayılmasın */
    if(!m)return;
    var rest=s.slice(m.index+m[0].length).replace(/^[\s,.!?]+/,"").trim(),open=$("#vov").classList.contains("on");
    if(X.resetIdle)X.resetIdle();
    if(rest){if(!open&&X.openVoice)X.openVoice();X.voiceResult(rest);} /* openVoice index.html'in kapalı kapsamında: X üzerinden */
    else if(open)vmic.click();else $("#fab").click();
  };
  vmic.onclick=function(){vs.textContent="Dinliyorum…";vmic.classList.add("live");$("#fab").classList.add("live");B.listen();};
  /* Barmen düğmesi: pencere açılır ve hemen dinler */
  $("#fab").addEventListener("click",function(){setTimeout(function(){$("#vinfo").textContent="Söyle: “barı aç”, “ışıkları kapat”, “müziği kıs”, “YouTube caz”, “şömine”, “trivia başlat”…";vmic.click();},200);});
})();

/* ---------- geri tuşu (TV kumandası / tablet) ---------- */
/* kendiliğinden kapanan tam ekran kartlar (özet, final, kazanan, hoş geldin, hazır): kumandada önce onlar kapanır */
X.topCard=function(){var l=document.querySelectorAll("#wincard,.tnfin:not(.out),.g2win:not(.out),#rcap.on,.wel2.on,.welov.show,.mready.on");return l.length?l[l.length-1]:null;};
X.back=function(){
  var ov=document.getElementById("ov"),vov=document.getElementById("vov"),card;
  if(vov&&vov.classList.contains("on")){X.closeVoice();return true;}
  if(X.fireIsOn&&X.fireIsOn()){X.fireOff();return true;}
  if((card=X.topCard())){card.click();return true;}
  if(X.idleOn&&X.idleOn()){X.hideIdle();return true;} /* koruyucu açıkken Geri, arkadaki oyunu kapatmasın */
  if(X.ytBack&&X.ytBack())return true;
  if(ov&&ov.classList.contains("on")){X.closeM();return true;}
  if(vov&&vov.classList.contains("on")){X.closeVoice();return true;}
  if(X.curGame&&X.curGame()){X.closeGame();return true;}
  if(X.idleOn&&X.idleOn()){X.hideIdle();return true;}
  if(X.curTab&&X.curTab()!=="salon"){X.showTab("salon");return true;}
  return false;
};

/* ---------- TV: kumandanın yön tuşlarıyla gezinme ---------- */
(function(){
  if(X.role!=="tv")return;
  document.body.classList.add("tvmode");
  var css=document.createElement("style");
  css.textContent=".tvmode :focus{outline:3px solid #f3d9a0!important;outline-offset:3px;box-shadow:0 0 1.6rem rgba(243,217,160,.55)!important}"+
    ".tvmode .tile:focus,.tvmode .scene:focus,.tvmode .tcard:focus{transform:scale(1.03)}"+
    /* yatay TV: Salon iki sütun — solda vitrin, sağda sahneler, prizler, bu gece */
    "@media (orientation:landscape){body.tvmode #v-salon.on{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:1.4rem;align-items:start}"+
    "body.tvmode #v-salon>.hero{grid-column:1;grid-row:1 / span 7;height:calc(100vh - 8.5rem);min-height:0;position:sticky;top:4.6rem;margin:0}"+
    "body.tvmode #v-salon>:not(.hero){grid-column:2}body.tvmode #v-salon>.sech:first-of-type{margin-top:0}"+
    /* Plak: plak küçülür ki parça adı ve düğmeler ekrana sığsın */
    "body.tvmode .vinyl{width:20vh;height:20vh}body.tvmode .juke{gap:.5rem;padding:0 0 1rem;justify-content:flex-start;flex:0 0 auto}body.tvmode #v-muzik .eq{display:none}body.tvmode #v-muzik>.sech:first-child{margin:.2rem 0 .4rem}}";
  document.head.appendChild(css);
  var NATIVE={BUTTON:1,A:1,INPUT:1,SELECT:1,TEXTAREA:1};
  function on(id){var e=document.getElementById(id);return e&&e.classList.contains("on")?e:null;}
  function layer(){return on("ov")||on("vov")||document.querySelector(".mprep.on")||on("gameov")||document.querySelector(".app")||document.body;}
  /* odak, üstteki pencerenin ARKASINDAKİ bir düğmede mi kaldı? (OK onu basmasın) */
  function behind(a,root){if(!a||a===document.body||root.contains(a))return false;var g=document.getElementById("gameov"),p=document.querySelector(".app");return !!((g&&g.contains(a))||(p&&p.contains(a)));}
  function shown(el){var r=el.getBoundingClientRect();if(r.width<6||r.height<6)return null;var cs=getComputedStyle(el);if(cs.visibility==="hidden"||cs.display==="none"||cs.pointerEvents==="none")return null;return r;}
  function cands(root){
    var out=[],all=root.querySelectorAll("*");
    for(var i=0;i<all.length;i++){
      var el=all[i];if(el.disabled)continue;
      var ok=NATIVE[el.tagName]||(el.hasAttribute("tabindex")&&el.getAttribute("tabindex")!=="-1");
      if(!ok){var cs=getComputedStyle(el);if(cs.cursor==="pointer"){var p=el.parentElement;ok=!(p&&getComputedStyle(p).cursor==="pointer");}}
      if(!ok)continue;var r=shown(el);if(r)out.push({el:el,r:r});
    }
    return out;
  }
  function move(dir){
    var root=layer(),list=cands(root);if(!list.length)return;
    var a=document.activeElement,cr=a&&root.contains(a)&&a!==document.body?a.getBoundingClientRect():null;
    var best=null,bs=1e9;
    if(!cr){ /* odak kayboldu (pencere açıldı, oyun adımı değişti): son kullanılan düğme → ana düğme → ilk düğme ("Masaya dön" değil) */
      list.sort(function(x,y){return (x.r.top-y.r.top)||(x.r.left-y.r.left);});
      best=list.filter(function(c){return c.el===root.__lf;})[0]||list.filter(function(c){return c.el.matches("#opts .opt:not(.right):not(.wrong),.qzbz button");})[0]||list.filter(function(c){return c.el.classList.contains("primary")&&c.r.top<innerHeight;})[0]||list.filter(function(c){return c.el.id!=="gback"&&c.el.id!=="ghow";})[0]||list[0];}
    else{
      var cx=cr.left+cr.width/2,cy=cr.top+cr.height/2;
      list.forEach(function(c){
        if(c.el===a)return;var x=c.r.left+c.r.width/2,y=c.r.top+c.r.height/2,dx=x-cx,dy=y-cy,pr,se;
        if(dir==="r"){pr=dx;se=dy;}else if(dir==="l"){pr=-dx;se=dy;}else if(dir==="d"){pr=dy;se=dx;}else{pr=-dy;se=dx;}
        if(pr<8)return;var sc=pr+Math.abs(se)*2.2;if(sc<bs){bs=sc;best=c;}
      });
    }
    if(!best)return;var el=best.el;
    if(!NATIVE[el.tagName]&&!el.hasAttribute("tabindex"))el.setAttribute("tabindex","-1");
    try{el.focus({preventScroll:true});}catch(e){el.focus();}
    root.__lf=el;
    var r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-90)el.scrollIntoView({block:"center",behavior:"smooth"});
  }
  var DIR={ArrowRight:"r",ArrowLeft:"l",ArrowDown:"d",ArrowUp:"u"};
  document.addEventListener("keydown",function(e){
    var ent=e.key==="Enter"||e.keyCode===23||e.keyCode===66,card=(ent||DIR[e.key])&&!on("vov")&&!(X.fireIsOn&&X.fireIsOn())&&X.topCard();
    if(card){e.preventDefault();e.stopPropagation();card.click();return;} /* tuş kartı kapatır, arkadaki düğmeye gitmez */
    if(ent){var rt=layer();if(behind(document.activeElement,rt)&&!(X.idleOn&&X.idleOn())&&!(X.ytMode&&X.ytMode()==="full")&&!(X.fireIsOn&&X.fireIsOn())){e.preventDefault();e.stopPropagation();move("d");return;}}
    if(X.fireIsOn&&X.fireIsOn()&&!on("vov")&&(e.key==="Enter"||e.keyCode===23||DIR[e.key])){e.preventDefault();e.stopPropagation();X.fireOff();return;} /* şömine en üstte: önce o kapanır */
    if(X.ytMode&&X.ytMode()==="full"&&!(X.idleOn&&X.idleOn())){if(X.ytKey(DIR[e.key]||"",e.key==="Enter"||e.keyCode===23)){e.preventDefault();e.stopPropagation();}return;} /* tam ekran video: tuşlar arkadaki sayfaya gitmesin */
    if(X.idleOn&&X.idleOn()){e.preventDefault();e.stopPropagation();
      if(X.ytMode&&X.ytMode()==="saver"){X.hideIdle();return;} /* koruyucuda müzik videosu: hangi tuş olursa olsun çıkar */
      /* bekleme ekranı: ok tuşları Şömine düğmesini seçer, OK açar; seçili değilken OK/geri salona döner */
      var fb=document.querySelector("#idle .ifire");
      if(fb&&DIR[e.key]){fb.classList.toggle("kf",!(fb.classList.contains("kf")&&(e.key==="ArrowLeft"||e.key==="ArrowUp")));return;}
      if(fb&&fb.classList.contains("kf")&&(e.key==="Enter"||e.keyCode===23||e.keyCode===66)){fb.classList.remove("kf");if(X.fire)X.fire();return;}
      if(fb)fb.classList.remove("kf");X.hideIdle();return;}
    var a=document.activeElement,d=DIR[e.key];
    if(ent&&a&&a!==document.body&&on("gameov")){var ds=a.dataset||{},fs=a.id?"#"+a.id:(ds.sp?'[data-sp="'+ds.sp+'"]':(ds.seat?'[data-seat="'+ds.seat+'"]':""));if(fs)setTimeout(function(){var c=document.activeElement;if(c&&c!==document.body)return;var n=document.querySelector("#gbody "+fs);if(n&&n.id==="nextq")n=document.querySelector("#opts:not(.off) .opt")||n;if(n&&!n.disabled&&shown(n))n.focus({preventScroll:true});},250);}
    if(d){
      if(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")&&a.type!=="range"&&(d==="l"||d==="r"))return; /* yazı içinde imleç */
      if(a&&a.type==="range"&&(d==="l"||d==="r"))return; /* kaydırıcı */
      e.preventDefault();move(d);return;
    }
    if((e.key==="Enter"||e.keyCode===23)&&a&&a!==document.body&&!NATIVE[a.tagName]){e.preventDefault();a.click();}
  },true);
  /* TV ilk açılış: tabletle eşleşmemişse (ve "şimdilik geç" denmemişse) eşleştirme ekranı */
  setTimeout(function(){try{var I=JSON.parse(window.KLBTapo.info()||"{}");if(!I.paired&&!load("klb.pairSkip",0)&&X.pairSetup){X.pairSetup();X.onCloseM=function(){save("klb.pairSkip",1);};} /* Geri/Kapat da "şimdilik geç" sayılır: her açılışta yeniden çıkmasın */}catch(e){}},1500);
})();
})();

/* ---------- Barmen'in aklı: yapay zekâ (Claude) her cümleyi uygulamanın işlerine çevirir; yoksa/olmazsa bilinen komutlar ---------- */
(function(){
  var X=window.KLBX,B=window.KLBTapo;if(!X||!(B&&typeof B.ai==="function"))return;
  function ready(){try{return !!B.aiReady();}catch(e){return false;}}
  var N=function(t){return {type:[t,"null"]};};
  var SCHEMA={type:"object",additionalProperties:false,required:["reply","actions"],properties:{
    reply:{type:"string"},
    actions:{type:"array",items:{type:"object",additionalProperties:false,required:["type","op","slot","on","index","value","phrase"],properties:{
      type:{type:"string",enum:["plug","lights","scene","music","volume","fire","saver","tab","game","game_cmd","youtube","drink","remember","welcome","undo","recap"]},
      op:N("string"),slot:N("integer"),on:N("boolean"),index:N("integer"),value:N("integer"),phrase:N("string")}}}}};
  var SYS=null;
  function sys(){
    if(SYS)return SYS;
    var yl=(X.YL||[]).map(function(y,i){return i+" "+y[1];}).join("; ");
    var st=X.STN.map(function(s,i){return i+" "+s.n;}).join("; ");
    var gm=X.GAMES.map(function(g){return g.id+" ("+g.nm+": "+g.gd+")";}).join("\n");
    SYS=["You are the barman brain of KAFKAS LOUNGE BAR, a private home lounge (winter garden) app on a TV and a tablet.",
    "The host or a guest speaks Turkish through speech-to-text: expect recognition errors, missing suffixes, English words like 'jazz'. Understand the intent like a smart barman would.",
    "Turn what they say into app actions plus a short, warm reply in Turkish (one short sentence, barman tone, no emojis). Return JSON matching the schema; in every action set unused fields to null.",
    "",
    "Actions:",
    "- plug: slot 0 = TV & Ses (TV and sound system; turning it off powers off the TV itself), 1 = Bar (coffee machine and bar LED lights), 2 = Tablo & Perde (painting and curtain lights, the main room lights). on = true/false.",
    "- lights: on = true/false. Room lights = Bar (1) and Tablo & Perde (2) together. Use for generic requests: 'ışıkları kapat', 'karanlık olsun' (off), 'ortalığı aydınlat' (on).",
    "- scene: op = 'aksam' (evening: everything on), 'film' (movie: painting light off, the rest on; also for 'loş', 'sinema keyfi'), 'kapanis' (closing: everything off, bar last; 'iyi geceler', 'her şeyi kapat').",
    "- music: op = 'play' | 'pause' | 'next' | 'prev'. For play choose phrase = 'youtube' with index = YouTube list, or phrase = 'kafkas' with index = Kafkas record, or phrase = null to resume what was playing.",
    "  Mood guide: a nice jazz → youtube 0; dinner/restaurant → 1; bossa → 2 or 7; old/swing/nostalgic → 3; New York → 4; calm/romantic/soft/relaxing → 5; morning/breakfast → 6; 'bizim plaklar' or 'Kafkas plakları' → kafkas.",
    "- volume: value = absolute 0-100, or op = 'up' / 'down' for a relative change. Use for 'sesi kıs/aç', 'çok bağırıyor', 'duyamıyorum'.",
    "- fire: on = true/false. The fireplace video (şömine) on the screen.",
    "- saver: op = 'show' to show the screensaver now, or op = 'sahne' | 'somine' | 'youtube' to choose what the screensaver shows.",
    "- tab: op = 'salon' | 'oyunlar' | 'muzik' | 'menu' (bar menu) | 'duvar' (photo wall) to switch screens.",
    "- game: op = a game id below to open it, or op = 'close' to leave the game.",
    "- game_cmd: phrase = one of 'çevir', 'sonraki', 'cevabı göster', 'doğru', 'pas', 'başla', 'a şıkkı', 'b şıkkı', 'c şıkkı', 'd şıkkı'. Only while a game is open.",
    "- youtube: op = 'full' | 'small' | 'app' (video full screen, small, or open in the YouTube app with Premium).",
    "",
    "Rules:",
    "- Several actions in one reply are fine ('ışıkları kıs, caz aç' → scene film + music).",
    "- Use the current state: skip actions that change nothing and answer questions from it (what is playing, which lights are on, the time).",
    "- Only turn off plug 0 when the TV or sound system is explicitly named.",
    "- If the request is unclear or not something the app can do, return no actions and ask one short question or say what you can do.",
    "- Greetings, thanks, small talk: reply only.",
    "",
    "YouTube lists: "+yl,
    "Kafkas records: "+st,
    "Games:",gm].join("\n");
    return SYS;
  }
  function sysAll(){
    var ex=(X.aiSys||[]).map(function(f){try{return f()||"";}catch(e){return "";}}).filter(Boolean);
    return sys()+(ex.length?"\n\nMore actions and context:\n"+ex.join("\n"):"");
  }
  function state(){
    var S=X.S,g=X.curGame&&X.curGame(),now=X.ytNowInfo?X.ytNowInfo():null,d=new Date();
    return {time:("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2),screen:X.curTab?X.curTab():"salon",game_open:g||null,
      music:{playing:!!S.juke.playing,source:S.juke.src==="yt"?"youtube":"kafkas",youtube_list:S.juke.y|0,kafkas_record:S.juke.i|0,now:now&&now.t?now.t:null,volume:Math.round(X.au.volume*100)},
      plugs:X.tapoList?X.tapoList():[],fire:!!(X.fireIsOn&&X.fireIsOn()),screensaver_style:S.saver||"sahne"};
  }
  var state0=state;state=function(){var s=state0();(X.aiState||[]).forEach(function(f){try{f(s);}catch(e){}});return s;};
  function vol(v){v=Math.max(0,Math.min(100,Math.round(v)));X.au.volume=v/100;X.volSave();var r=document.getElementById("jvol");if(r)r.value=v;if(X.onJuke)X.onJuke();X.paintJuke();}
  function exec(a){
    var t=a.type,op=a.op||"",S=X.S;
    if(t==="plug"){if(a.slot>=0&&a.slot<=2&&a.on!==null&&X.tapoSlot)X.tapoSlot(a.slot,a.on);}
    else if(t==="lights"){if(a.on!==null&&X.tapoSlot){X.tapoSlot(1,a.on);X.tapoSlot(2,a.on);}}
    else if(t==="scene"){if(/^(aksam|film|kapanis)$/.test(op)&&X.tapoRun)X.tapoRun(op);}
    else if(t==="music"){
      if(op==="pause"){S.juke.playing=false;X.paintJuke();}
      else if(op==="next")X.jukeStep(1);
      else if(op==="prev")X.jukeStep(-1);
      else{
        var n=a.index;
        if(a.phrase==="youtube"&&X.ytGo)X.ytGo(n>=0&&n<(X.YL||[]).length?n:(S.juke.y|0));
        else if(a.phrase==="kafkas"){if(n>=0&&n<X.STN.length)X.jukeGo(n);else{if(X.ytSrc)X.ytSrc("loc");S.juke.playing=true;X.paintJuke();}}
        else{S.juke.playing=true;X.paintJuke();}
        X.closeGame();X.showTab("muzik");
      }
    }
    else if(t==="volume"){var v=Math.round(X.au.volume*100);if(a.value!==null)v=a.value;else if(op==="down")v-=15;else if(op==="up")v+=15;vol(v);}
    else if(t==="fire"){if(a.on)X.fire();else if(a.on===false)X.fireOff();}
    else if(t==="saver"){if(op==="show")X.showIdle();else if(/^(sahne|somine|youtube)$/.test(op)){S.saver=op;X.save("klb.saver",op);if(X.putSet)X.putSet();}}
    else if(t==="tab"){if(/^(salon|oyunlar|muzik|menu|duvar)$/.test(op)){X.closeGame();X.showTab(op);}}
    else if(X.aiExt&&X.aiExt[t]){X.aiExt[t](a);}
    else if(t==="game"){if(op==="close")X.closeGame();else if(X.GAMES.some(function(x){return x.id===op;})){X.showTab("oyunlar");X.openGame(op,(X.NODIRECT||["tabu","lie","mafya","bj","rulet","sinema"]).indexOf(op)<0);}} /* sesli komutla aynı liste: kumarhane/quiz kurulumsuz açılmasın */
    else if(t==="game_cmd"){if(a.phrase)X.runCommand(a.phrase);}
    else if(t==="youtube"){if(op==="full"&&X.ytFull)X.ytFull(true);else if(op==="small"&&X.ytFull)X.ytFull(false);else if(op==="app"&&X.ytApp)X.ytApp();}
  }
  var seq=0,pend={};
  function status(m){var vs=document.getElementById("vstatus");if(vs)vs.textContent=m;}
  X.aiCommand=function(t){
    t=String(t||"").trim();if(!t||!ready())return false;
    var id=++seq;pend[id]=t;status("“"+t+"” — düşünüyorum…");
    try{B.ai(id,sysAll(),"Current state: "+JSON.stringify(state())+"\nThey said: "+t,JSON.stringify(SCHEMA));}catch(e){delete pend[id];return false;}
    setTimeout(function(){if(pend[id]){delete pend[id];X.runCommand(t);}},35000);
    return true;
  };
  X.aiResult=function(id,json,err){
    var t=pend[id];if(t===undefined)return;delete pend[id];
    var r=null;if(json){try{r=JSON.parse(json);}catch(e){r=null;}}
    if(!r||!Array.isArray(r.actions)){X.runCommand(t);if(err)X.toast(err+" — bilinen komutlarla denedim.");return;}
    var acts=r.actions;
    if(acts.some(function(a){return ["scene","music","fire","saver","tab","game","drink"].indexOf(a.type)>-1;}))X.closeVoice();
    acts.forEach(function(a){try{exec(a);}catch(e){}});
    var msg=String(r.reply||"").trim()||"Tamam.";status(msg);X.toast(msg);if(X.resetIdle)X.resetIdle();
  };
})();

/* ===== sessiz güncelleme: TV/tablet hep açık kalır; yeni sürüm yayınlanınca uygun anda kendini yeniler.
   Yalnızca ekran görünürken, oyun/pencere açık değilken, müzik çalmıyorken ve 2 dk kimse dokunmamışken. ===== */
(function(){
  var X=window.KLBX;if(!X||!/^https?:$/.test(location.protocol)||!window.fetch)return;
  var CV=null,touch=Date.now();
  ["pointerdown","keydown"].forEach(function(e){document.addEventListener(e,function(){touch=Date.now();},true);});
  function ver(cb){fetch("sw.js?v="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():"";}).then(function(t){var m=String(t).match(/klb-code-\d+/);if(m)cb(m[0]);}).catch(function(){});}
  function safe(){
    if(document.hidden||Date.now()-touch<12e4)return false;
    if(X.curGame&&X.curGame())return false;
    if((X.menuPrepOn&&X.menuPrepOn())||document.querySelector("#ov.on,#vov.on,.fireov.on,.welov.show,#rcap.on,.tnfin,#wincard")||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))return false;
    var j=X.S&&X.S.juke;if(j&&j.playing)return false;
    return true;
  }
  function check(){ver(function(v){if(!CV){CV=v;return;}if(v!==CV&&safe()&&(!X.updAllowed||X.updAllowed(v))){try{Array.prototype.forEach.call(document.querySelectorAll("video"),function(x){if(X.vFree)X.vFree(x);});}catch(e){}setTimeout(function(){location.reload();},800);}});}
  setTimeout(check,8000);setInterval(check,6e5);
  document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(check,20000);});
})();
