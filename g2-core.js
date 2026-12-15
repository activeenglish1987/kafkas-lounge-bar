/* Kafkas Lounge Bar — oyun paketi 2: ortak çekirdek.
   Ses paketi (Kenney CC0 fiş/kart/zar sesleri) + sentez efektler + kumarhane ambiyansı, açılış sahnesi, kürsü, skor tablosu,
   oyun salonu (kategoriler, sıralama, aile modu), "nasıl oynanır" kartları, kasa (₺) ve telefon köprüsü (X.G üzerinden). */
(function(){
"use strict";
var X=window.KLBX,D=window.KLB;if(!X||!X.$||!D)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,toast=X.toast;
var R=Math.random; /* görsel/ses zarı: tohumlu oyun dizisini tüketmez */
var G2=X.g2={};

/* ---------- zamanlayıcılar: oyun kapanınca hepsi temizlenir ---------- */
var tms=[],ivs=[],rafs=[];
G2.later=function(f,ms){var t=setTimeout(f,ms);tms.push(t);return t;};
G2.every=function(f,ms){var t=setInterval(f,ms);ivs.push(t);return t;};
G2.raf=function(f){var id=requestAnimationFrame(f);rafs.push(id);return id;};
G2.clear=function(){tms.forEach(clearTimeout);ivs.forEach(clearInterval);rafs.forEach(cancelAnimationFrame);tms=[];ivs=[];rafs=[];};
X.onStop(function(){G2.clear();G2.amb(false);G2.ph.end();var s=$("#g2spl");if(s)s.remove();document.body.classList.remove("g2casino");});

/* ---------- para ---------- */
G2.tl=function(n){n=Math.round(n||0);return (n<0?"−":"")+Math.abs(n).toLocaleString("tr-TR")+" ₺";};
G2.bal=function(n){return X.chips(n);};
G2.pay=function(n,d){X.setChips(n,X.chips(n)+d);};
/* kasa: parası bitene veresiye 1.000 ₺ (gece sonunda adisyonda görünür) */
G2.need=function(n,amt){var c=X.chips(n);if(c<amt){if(X.ledBuy)X.ledBuy(n,1000);G2.pay(n,1000);G2.say(n+" için kasadan bin lira veresiye.");toast(n+": kasadan 1.000 ₺ veresiye alındı.");if(X.debt)X.debt(n);}return X.chips(n);};

/* ---------- ses ---------- */
var A=X.audio||null,SPR=null,SPRM=null,sprLoading=false;
function actx(){return A&&A.on()?A.ac():null;}
function loadSprite(){
  if(SPR||sprLoading||!A)return;var c=A.ac();if(!c)return;sprLoading=true;
  Promise.all([fetch("casino/casino.json").then(function(r){return r.json();}),fetch("casino/casino.mp3").then(function(r){return r.arrayBuffer();})])
    .then(function(v){SPRM=v[0];return new Promise(function(ok,no){c.decodeAudioData(v[1],ok,no);});})
    .then(function(b){SPR=b;},function(){sprLoading=false;});
}
var GRP={chip:["chip-lay-1","chip-lay-2","chip-lay-3"],chips:["chips-collide-1","chips-collide-2","chips-collide-3","chips-collide-4"],
  stack:["chips-stack-1","chips-stack-2","chips-stack-3","chips-stack-4","chips-stack-6"],handle:["chips-handle-1","chips-handle-3","chips-handle-5"],
  card:["card-place-1","card-place-2","card-place-3","card-place-4"],slide:["card-slide-1","card-slide-3","card-slide-5","card-slide-7"],
  shuffle:["card-shuffle"],fan:["card-fan-1"],shove:["card-shove-1"],shake:["dice-shake-1","dice-shake-2","dice-shake-3"],
  throw:["dice-throw-1","dice-throw-2","dice-throw-3"],die:["die-throw-1","die-throw-2"],grab:["dice-grab-1"]};
/* örnek ses: grp adı, ses (0..1), gecikme sn, hız, kısık (uzaktaki masa) */
G2.snd=function(g,vol,delay,rate,far){
  var c=actx();if(!c)return;if(!SPR){loadSprite();return;}
  var l=GRP[g]||[g],n=l[Math.floor(R()*l.length)],m=SPRM&&SPRM[n];if(!m)return;
  var s=c.createBufferSource();s.buffer=SPR;s.playbackRate.value=(rate||1)*(0.96+R()*0.08);
  var gn=c.createGain();gn.gain.value=(vol==null?0.9:vol);var node=gn;
  if(far){var lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=1800;s.connect(lp);lp.connect(gn);}else s.connect(gn);
  node.connect(c.destination);s.start(c.currentTime+(delay||0),m[0],m[1]);
};
/* sentez ekleri: alkış, giriş, buzzer, kalabalık, jackpot */
function noiseBuf(c){if(G2._nb)return G2._nb;var n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=R()*2-1;G2._nb=b;return b;}
function nb(c,t,dur,f,q,vol,type){var s=c.createBufferSource();s.buffer=noiseBuf(c);var fl=c.createBiquadFilter();fl.type=type||"bandpass";fl.frequency.value=f;fl.Q.value=q||1;var g=c.createGain();
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(t,R()*1.5);s.stop(t+dur+.05);}
function tn(c,f,t,dur,type,vol,f2){var o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05);}
var FX={
  applause:function(c,t,v){var len=2.6*v+.8;for(var i=0;i<Math.floor(140*v+40);i++){var at=t+R()*len,k=(at-t)/len,env=k<.25?k/.25:1-(k-.25)/.75;nb(c,at,.03+R()*.03,1200+R()*2400,1.4,.05+.13*env*v);}
    for(var w=0;w<Math.floor(2*v);w++){var wt=t+.3+R()*1.2;tn(c,2100+R()*500,wt,.32,"sine",.035,2700);}},
  intro:function(c,t){if(A){A.sweep(t,.7,200,3200,.12);A.brass(392,t+.55,.14,.06);A.brass(523,t+.7,.14,.06);A.chord([523,659,784,1046],t+.86,1.1,.04);A.crash(t+.86,.07,1.4);tn(c,98,t+.86,.35,"sine",.22,49);}},
  buzzin:function(c,t){tn(c,523,t,.09,"square",.07);tn(c,784,t+.08,.18,"square",.06);},
  lock:function(c,t){nb(c,t,.03,2600,3,.2);tn(c,330,t,.12,"triangle",.12,220);},
  ooh:function(c,t){for(var i=0;i<6;i++){var o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),b=170+R()*90;o.type="sawtooth";o.frequency.setValueAtTime(b*1.25,t);o.frequency.exponentialRampToValueAtTime(b*.8,t+1.1);
    f.type="bandpass";f.frequency.value=650;f.Q.value=3;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.025,t+.25);g.gain.exponentialRampToValueAtTime(.0001,t+1.2);o.connect(f);f.connect(g);g.connect(c.destination);o.start(t+R()*.08);o.stop(t+1.3);}},
  jackpot:function(c,t){var seq=[523,659,784,1046,784,1046,1318,1568];seq.forEach(function(f,i){tn(c,f,t+i*.09,.16,"square",.045);tn(c,f*2,t+i*.09,.1,"sine",.03);});
    for(var i=0;i<26;i++){nb(c,t+.7+i*.055+R()*.02,.05,4200+R()*1500,6,.12);}if(A){A.crash(t+.7,.08,2);}},
  bigwin:function(c,t){[392,523,659,784,1046].forEach(function(f,i){tn(c,f,t+i*.11,.5,"triangle",.07);});for(var i=0;i<14;i++)nb(c,t+.5+i*.07,.04,4600,6,.1);},
  reel:function(c,t,v){for(var i=0;i<Math.floor(18*v);i++)nb(c,t+i*.055,.02,1800+R()*600,4,.09);},
  stop:function(c,t){nb(c,t,.05,900,1.2,.3);tn(c,120,t,.09,"sine",.2,70);},
  bell:function(c,t){tn(c,1568,t,1.4,"sine",.11);tn(c,2350,t,1,"sine",.05);tn(c,3136,t+.01,.6,"sine",.03);},
  slotdist:function(c,t){var seq=[1046,1318,1568,2093];for(var k=0;k<2;k++)seq.forEach(function(f,i){tn(c,f,t+k*.42+i*.08,.12,"square",.006);});},
  rumble:function(c,t,v){var s=c.createBufferSource();s.buffer=noiseBuf(c);s.loop=true;var fl=c.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(900,t);fl.frequency.exponentialRampToValueAtTime(180,t+v);
    var g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.3);g.gain.exponentialRampToValueAtTime(.0001,t+v);s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(t);s.stop(t+v+.1);},
  diamond:function(c,t,v){nb(c,t,.015,5200,7,.16*v+.05);nb(c,t+.035,.012,4600,7,.1*v+.03);},
  thunder:function(c,t){nb(c,t,1.6,140,.7,.5,"lowpass");nb(c,t,.08,3000,1,.25);tn(c,55,t,1.2,"sine",.25,35);},
  whoosh2:function(c,t){if(A)A.sweep(t,.35,3000,300,.12);}
};
var baseSfx=X.sfx;
X.sfx=function(n,v){if(FX[n]){var c=actx();if(!c)return;try{FX[n](c,c.currentTime+.01,typeof v==="number"?v:1);}catch(e){}return;}if(baseSfx)baseSfx(n,v);};
G2.sfx=function(n,v){X.sfx(n,v);};

/* ---------- kumarhane ambiyansı: uğultu, uzak fiş tıkırtısı, slot melodisi ---------- */
var ambN=null,ambT=null;
G2.amb=function(on){
  if(!on){clearTimeout(ambT);ambT=null;if(ambN){try{ambN.g.gain.setTargetAtTime(.0001,ambN.c.currentTime,.4);var n=ambN;setTimeout(function(){try{n.s1.stop();n.s2.stop();}catch(e){}},1500);}catch(e){}ambN=null;}return;}
  var c=actx();if(!c||ambN)return;loadSprite();
  var g=c.createGain();g.gain.value=.0001;g.connect(c.destination);
  function src(f,q){var s=c.createBufferSource();s.buffer=noiseBuf(c);s.loop=true;var fl=c.createBiquadFilter();fl.type="bandpass";fl.frequency.value=f;fl.Q.value=q;s.connect(fl);fl.connect(g);s.start();return s;}
  ambN={c:c,g:g,s1:src(420,.8),s2:src(1100,1.6)};g.gain.setTargetAtTime(.05,c.currentTime,1.2);
  (function ev(){ambT=setTimeout(function(){if(!ambN)return;var r=R();
    if(r<.45)G2.snd(R()<.5?"handle":"stack",.12+R()*.1,0,1,true);else if(r<.7)X.sfx("slotdist");else if(r<.85)G2.snd("chips",.08,0,1,true);else G2.snd("shuffle",.06,0,1,true);
    if(ambN){var cur=ambN.g.gain.value;ambN.g.gain.setTargetAtTime(.035+R()*.03,ambN.c.currentTime,1.5);}
    ev();},2200+R()*5200);})();
};

/* ---------- kurpiyer: değişen, insan gibi cümleler ---------- */
G2.say=function(t){if(X.say)X.say(t);};
G2.pick=function(a){return a[Math.floor(R()*a.length)];};

/* ---------- stil ---------- */
var css=mk("style");css.textContent=[
/* açılış sahnesi */
"#g2spl{position:fixed;inset:0;z-index:120;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;background:radial-gradient(60% 50% at 50% 45%,rgba(120,30,40,.55),rgba(5,3,2,.96) 70%);animation:g2in .35s ease;cursor:pointer;overflow:hidden}",
"#g2spl.out{animation:g2out .45s ease forwards}",
"#g2spl::before,#g2spl::after{content:'';position:absolute;top:0;bottom:0;width:51%;background:repeating-linear-gradient(90deg,#4a0f17 0 2.2rem,#5e1c24 2.2rem 3.4rem,#3a0a12 3.4rem 4.4rem);box-shadow:inset 0 0 4rem #000;animation:g2cur 1s cubic-bezier(.7,0,.3,1) .15s forwards}",
"#g2spl::before{left:0}#g2spl::after{right:0}",
"@keyframes g2cur{to{width:0}}@keyframes g2in{from{opacity:0}}@keyframes g2out{to{opacity:0;transform:scale(1.04)}}",
"#g2spl .k{font-size:.8rem;letter-spacing:.5em;text-indent:.5em;text-transform:uppercase;color:var(--gold2);animation:g2up .7s .55s both}",
"#g2spl .t{font-family:var(--serif);font-weight:700;font-size:clamp(2.6rem,9vw,6.4rem);line-height:1;margin:.6rem 1rem;background:linear-gradient(100deg,#a57a35 20%,#fff4dc 40%,#f3d9a0 50%,#a57a35 70%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:g2up .8s .6s both,g2shine 2.4s 1s linear infinite}",
"#g2spl .s{font-family:var(--serif);font-style:italic;font-size:1.35rem;color:var(--fg);opacity:.85;max-width:34rem;padding:0 1rem;animation:g2up .7s .9s both}",
"#g2spl .line{width:min(22rem,60vw);height:1px;background:linear-gradient(90deg,transparent,var(--gold2),transparent);margin:1rem 0;animation:g2grow 1s .8s both}",
"@keyframes g2up{from{opacity:0;transform:translateY(1.2rem)}}@keyframes g2shine{to{background-position:-150% 0}}@keyframes g2grow{from{transform:scaleX(0)}}",
/* skor */
".score .sc .dotc{width:.6rem;height:.6rem;border-radius:50%;align-self:center;flex:0 0 auto}",
".score .sc.lead{border-color:var(--gold1);box-shadow:0 0 1.2rem -.3rem var(--gold-g)}.score .sc.lead .n::before{content:'♛ ';color:var(--gold1)}",
".g2fly{position:fixed;z-index:110;pointer-events:none;font-family:var(--serif);font-weight:700;font-size:1.9rem;color:#9ff0b9;text-shadow:0 2px 10px #000;animation:g2fly 1.4s ease-out forwards}.g2fly.neg{color:#ff8d98}.g2fly.gold{color:#fff0b8}",
"@keyframes g2fly{0%{opacity:0;transform:translate(-50%,.4rem) scale(.7)}15%{opacity:1;transform:translate(-50%,0) scale(1.1)}100%{opacity:0;transform:translate(-50%,-3.4rem) scale(1)}}",
/* kürsü */
".g2pod{display:flex;align-items:flex-end;justify-content:center;gap:.7rem;margin:1.2rem auto 0;max-width:34rem;min-height:15rem}",
".g2pod .c{flex:1;display:flex;flex-direction:column;align-items:center;gap:.35rem;min-width:0}",
".g2pod .nm{font-family:var(--serif);font-weight:700;font-size:1.35rem;color:#fff4dc;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".g2pod .pt{font-family:var(--serif);font-size:1.15rem;color:var(--gold1);font-variant-numeric:tabular-nums}",
".g2pod .bl{width:100%;border-radius:.7rem .7rem 0 0;border:1px solid var(--line2);border-bottom:0;background:linear-gradient(180deg,#3a2a16,#140e08);display:flex;align-items:flex-start;justify-content:center;padding-top:.5rem;font-family:var(--serif);font-weight:700;font-size:2.2rem;color:var(--gold2);transform-origin:bottom;animation:g2rise 1s cubic-bezier(.2,.9,.3,1) both}",
".g2pod .c1 .bl{height:9.5rem;background:linear-gradient(180deg,#8d6a33,#3a2a16 60%,#140e08);color:#fff4dc;border-color:var(--gold1);box-shadow:0 0 2.4rem -.6rem var(--gold-g);animation-delay:1.2s}",
".g2pod .c2 .bl{height:6.6rem;animation-delay:.7s}.g2pod .c3 .bl{height:4.6rem;animation-delay:.3s}",
".g2pod .c1 .nm{font-size:1.8rem}.g2pod .crown{font-size:2rem;color:var(--gold1);animation:g2up .6s 2s both;text-shadow:0 0 1rem var(--gold-g)}",
"@keyframes g2rise{from{transform:scaleY(0)}}",
/* nasıl oynanır */
".g2how{border:1px solid var(--line2);border-radius:1.3rem;background:linear-gradient(165deg,var(--panel2),#120c07);padding:1.3rem;text-align:center}",
".g2how .g2tags{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;margin:.2rem 0 1rem}.g2how .g2tags span{font-size:.72rem;letter-spacing:.08em;padding:.3rem .7rem;border-radius:999px;border:1px solid var(--line2);color:var(--gold1);background:rgba(0,0,0,.3)}",
".g2how .st{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:.7rem;text-align:left}",
".g2how .st div{display:flex;gap:.7rem;align-items:flex-start;padding:.8rem;border-radius:1rem;border:1px solid var(--line);background:rgba(0,0,0,.25)}",
".g2how .st .n{font-style:normal;flex:0 0 2rem;height:2rem;border-radius:50%;display:grid;place-items:center;font-family:var(--serif);font-size:1.2rem;color:#1c1208;background:linear-gradient(160deg,var(--gold1),var(--gold2))}",
".g2how .st span{font-size:.95rem;line-height:1.45;color:var(--fg);min-width:0;overflow-wrap:anywhere}.g2how .st span b{color:var(--gold1);font-weight:700}.g2how .tip{margin-top:.9rem;font-family:var(--serif);font-style:italic;color:var(--muted);font-size:1.05rem}",
/* oyun salonu */
".g2hub{display:flex;flex-direction:column;gap:1rem}",
".g2top{display:grid;grid-template-columns:1fr auto;gap:.8rem;align-items:center;border:1px solid var(--line2);border-radius:1.3rem;padding:1rem 1.2rem;background:radial-gradient(120% 140% at 0% 0%,rgba(143,44,53,.45),transparent 55%),radial-gradient(90% 120% at 100% 100%,rgba(207,165,92,.18),transparent 60%),linear-gradient(165deg,#22180e,#0d0907)}",
".g2top .t1{font-family:var(--serif);font-weight:700;font-size:1.7rem;color:#fff0cb;line-height:1.05}.g2top .t2{font-size:.82rem;color:var(--muted);margin-top:.3rem}",
".g2top .acts{display:flex;gap:.5rem;flex-wrap:wrap;justify-content:flex-end}",
".g2tabs{display:flex;gap:.45rem;flex-wrap:wrap;align-items:center}",
".g2tabs .fam{margin-left:auto}",
".g2sec{display:flex;align-items:center;gap:.8rem;font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--gold3);margin-top:.4rem}.g2sec::before,.g2sec::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--line2),transparent)}",
".g2grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(14.5rem,1fr));gap:.8rem}",
".g2c{position:relative;display:flex;gap:.9rem;align-items:center;text-align:left;border:1px solid var(--line);border-radius:1.1rem;padding:1rem;background:linear-gradient(165deg,var(--panel2),#100b07);color:var(--fg);font:inherit;cursor:pointer;overflow:hidden;transition:transform .15s,border-color .2s}",
".g2c:active{transform:scale(.98)}.g2c:hover,.g2c:focus{border-color:var(--gold2)}",
".g2c .ic{flex:0 0 3.6rem;height:3.6rem;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line2);color:var(--gold1);background:radial-gradient(circle at 35% 30%,rgba(243,217,160,.16),rgba(0,0,0,.35))}.g2c .ic svg{width:1.8rem;height:1.8rem}",
".g2c .nm{font-family:var(--serif);font-weight:700;font-size:1.3rem;line-height:1.05;color:#fff0cb}.g2c .gd{font-size:.78rem;color:var(--muted);margin-top:.25rem;line-height:1.35}",
".g2c .bd{display:flex;gap:.3rem;flex-wrap:wrap;margin-top:.45rem}.g2c .bd i{font-style:normal;font-size:.6rem;letter-spacing:.12em;text-transform:uppercase;padding:.15rem .45rem;border-radius:999px;border:1px solid var(--line);color:var(--gold2)}",
".g2c .bd i.ph{border-color:rgba(95,179,122,.6);color:#9fe0b5}.g2c .bd i.nw{border-color:var(--bordo2);color:#ffb9c0;background:rgba(94,28,36,.4)}",
".g2c.big{grid-column:span 1;min-height:9.5rem;flex-direction:column;align-items:flex-start;justify-content:flex-end;padding:1.2rem;background:radial-gradient(130% 90% at 100% 0%,rgba(143,44,53,.5),transparent 60%),linear-gradient(165deg,#2a1d10,#0e0906)}",
".g2c.big .ic{position:absolute;right:1rem;top:1rem;flex:0 0 auto;width:3.4rem}.g2c.big .nm{font-size:1.7rem}",
".g2c.casino{background:radial-gradient(130% 90% at 100% 0%,rgba(20,90,55,.45),transparent 60%),linear-gradient(165deg,#13201a,#0a0f0c)}.g2c.casino .ic{color:#e9cf8f}",
".g2c .pl{position:absolute;right:.8rem;bottom:.6rem;font-size:.58rem;letter-spacing:.2em;color:var(--gold3)}",
"@media(min-width:900px){.g2grid{grid-template-columns:repeat(3,1fr)}.g2grid.feat{grid-template-columns:repeat(3,1fr)}}",
"@media(min-width:700px){.g2grid.feat .g2c.big:first-child{grid-row:span 2;min-height:19.8rem}.g2grid.feat .g2c.big:first-child .nm{font-size:2.4rem}}",
"html.lite #g2spl .t{animation:g2up .8s .6s both}"
].join("\n");document.head.appendChild(css);

/* ---------- açılış sahnesi ---------- */
G2.splash=function(k,t,s,cb,ms){
  var old=$("#g2spl");if(old)old.remove();
  var d=mk("div","",'<div class="k"></div><div class="line"></div><div class="t"></div><div class="line"></div><div class="s"></div>');d.id="g2spl";
  $(".k",d).textContent=k||"";$(".t",d).textContent=t||"";$(".s",d).textContent=s||"";
  ($("#gameov")||document.body).appendChild(d);X.sfx("intro");
  var done=false;function fin(){if(done)return;done=true;d.classList.add("out");setTimeout(function(){d.remove();},450);if(cb)cb();}
  d.onclick=fin;G2.later(fin,ms||2400);
};

/* ---------- uçan puan ---------- */
G2.fly=function(el,txt,cls){
  if(!el||!el.getBoundingClientRect)return;var r=el.getBoundingClientRect();if(!r.width)return;
  var f=mk("div","g2fly"+(cls?" "+cls:""));f.textContent=txt;f.style.left=(r.left+r.width/2)+"px";f.style.top=(r.top-4)+"px";document.body.appendChild(f);setTimeout(function(){f.remove();},1500);
};

/* ---------- skor tablosu ---------- */
var TCOL=["#c2414f","#e0b862","#4f9f74","#6f8fd0","#b07fd0","#e08a4f","#5fb3b3","#d06f9f"];G2.TCOL=TCOL;
X.scoreHTML2=function(teams,act){
  var mx=-1e9,cnt=0;teams.forEach(function(t){if(t.s>mx){mx=t.s;cnt=1;}else if(t.s===mx)cnt++;});
  return '<div class="score">'+teams.map(function(t,i){var lead=teams.length>1&&cnt===1&&t.s===mx&&mx>0;
    return '<div class="sc'+(i===act?" act":"")+(lead?" lead":"")+'" data-i="'+i+'"><i class="dotc" style="background:'+TCOL[i%TCOL.length]+'"></i><span class="n">'+esc(t.n)+'</span><span class="p">'+t.s+'</span></div>';}).join("")+'</div>';
};

/* ---------- kürsü: tüm takım oyunlarının kapanışı ---------- */
X.showWinner2=function(teams,again,o){
  o=o||{};if(X.hush)X.hush();
  var r=teams.slice().sort(function(a,b){return b.s-a.s;}),solo=teams.length===1,tie=!solo&&r.length>1&&r[0].s===r[1].s;
  var unit=o.unit||"puan",fmt=o.fmt||function(v){return v+" "+unit;};
  var head=solo?("Toplam "+fmt(r[0].s)):(tie?"Berabere!":r[0].n+" kazandı!");
  try{if(X.idleOn&&X.idleOn()&&X.hideIdle)X.hideIdle();if(X.resetIdle)X.resetIdle();}catch(e){}
  var scl=r.slice(0,6).map(function(t){return t.n+" "+fmt(t.s);}).join(" · ");
  if(PH.g){var ttl=PH.g.title||"";PH.pv={};PH.h={};G2.ph.set({type:"msg",title:ttl,k:"Oyun bitti",text:head,sub:scl});}else G2.ph.end();
  try{if(X.mirror)X.mirror("win",{k:o.k||"Gecenin sonucu",h:head,r:r.slice(0,6).map(function(t){return {n:t.n,v:fmt(t.s)};}),w:!solo&&!tie});}catch(e){}
  var subs=solo?(o.soloSub||["Rekor kırıldı mı? Bir tur daha.","Masa bu gece formda.","Fena değil. Rövanş?"]):(tie?["Kadehler eşit kalkıyor. Rövanş şart."]:["Kaybedenler bir sonraki turu ısmarlar.","Masa ayakta alkışlıyor.","Kayıtlara geçti: gecenin şampiyonu.","Rövanş isteyen var mı?"]);
  var h='<div class="bigcard"><div class="k">'+esc(o.k||"Gecenin sonucu")+'</div><div class="q">'+esc(head)+'</div><div class="fun">'+esc(G2.pick(subs))+'</div>';
  if(!solo){var top=r.slice(0,3),ord=top.length===3?[1,0,2]:(top.length===2?[1,0]:[0]);
    h+='<div class="g2pod">'+ord.map(function(i){var t=top[i];return '<div class="c c'+(i+1)+'">'+(i===0&&!tie?'<div class="crown">♛</div>':'')+'<div class="nm">'+esc(t.n)+'</div><div class="pt" data-v="'+t.s+'">0</div><div class="bl">'+(i+1)+'</div></div>';}).join("")+'</div>';
    if(r.length>3)h+='<div class="rank">'+r.slice(3).map(function(t,i){return '<div class="r"><b>'+(i+4)+'</b><span>'+esc(t.n)+'</span><em>'+esc(fmt(t.s))+'</em></div>';}).join("")+'</div>';}
  h+='</div><div class="brow" style="margin-top:1rem"><button class="b primary lg" id="again">Rövanş</button><button class="b lg" id="g2home">Oyun salonuna dön</button></div>';
  $("#gbody").innerHTML=h;$("#again").onclick=again;$("#g2home").onclick=function(){X.closeGame();};
  $$(".g2pod .pt").forEach(function(e){var v=+e.dataset.v,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1600),k=1-Math.pow(1-p,3);e.textContent=fmt(Math.round(v*k));if(p<1&&document.body.contains(e))requestAnimationFrame(f);})(t0);});
  if(o.noResult!==true&&X.teamResult)X.teamResult(X.curGame(),r,tie,solo);
  if(!solo&&!tie){X.sfx("roll");G2.later(function(){X.sfx("win");X.confetti();X.sfx("applause");},1500);G2.later(function(){G2.say(r[0].n+" kazandı! Tebrikler.");},1700);}
  else{X.sfx(solo?"bigwin":"end");if(solo)X.sfx("applause",.6);}
};

/* ---------- telefon köprüsü (guest.js X.G) ---------- */
var PH={g:null,pv:{},h:{}};
G2.ph={
  has:function(){return !!(X.G&&window.KLBTapo&&typeof KLBTapo.guestUrl==="function");},
  online:function(){return X.G?X.G.online():[];},
  names:function(){return G2.ph.online().map(function(p){return p.n;});},
  byName:function(n){var l=G2.ph.online();for(var i=0;i<l.length;i++)if(l[i].n===n)return l[i];return null;},
  set:function(g,pv){PH.g=g;if(pv)PH.pv=pv;if(X.G)X.G.touch();},
  priv:function(id,o){PH.pv[id]=o;if(X.G)X.G.touch();},
  on:function(op,f){PH.h[op]=f;},
  end:function(){if(!PH.g&&!Object.keys(PH.pv).length){PH.h={};return;} /* yalnızca adım işleyicisi kaldıysa: kapanan oyunun telefon adımı çalışmasın */PH.g=null;PH.pv={};PH.h={};if(X.G)X.G.touch();},
  touch:function(){if(X.G)X.G.touch();}
};
function bindPhones(){
  if(!X.G||G2._bound)return;G2._bound=true;
  X.G.addPub(function(pub){if(PH.g){pub.game=PH.g;pub.title=PH.g.title||pub.title;}});
  X.G.addPriv(function(id,o){var p=PH.pv[id];if(p)for(var k in p)o[k]=p[k];});
  X.G.on("g2",function(p,c){var h=PH.h[String(c.st||"")];if(!h)return {ok:false,err:"Bu adım kapandı."};return h(p,c)||{ok:true};});
  /* telefonlu oyunlar diğer ekrana aynalanmaz (cevaplar yalnızca bu cihaza gelir) */
  var oip=X.isPhoneGame;X.isPhoneGame=function(id){if(PHG[id])return G2.ph.online().length>0;return oip?oip(id):false;};
}
var PHG={};G2.phoneGame=function(id){PHG[id]=1;};
addEventListener("load",function(){bindPhones();setTimeout(hideOldQr,50);});

/* ---------- aile modu ---------- */
var CARK0=D.cark.slice();
G2.family=function(){return !!load("klb.family",false);};
function applyFamily(){D.cark=G2.family()&&D.carkAile?D.carkAile:CARK0;}
applyFamily();

/* ---------- oyun salonu ---------- */
var META={
  rulet:{c:"kumar",p:100,gd:"Gerçek Avrupa ruleti, şimşek çarpanları, kurpiyer.",bd:["2–10 kişi","₺ bahis"],ph:1},
  bj:{c:"kumar",p:96,gd:"Kurpiyere karşı 21. Böl, ikiye katla, sigorta.",bd:["1–7 kişi","₺ bahis"],ph:1},
  slot:{c:"kumar",p:92,gd:"Beş makaralı slot, joker, bedava dönüş, büyük ikramiye.",bd:["1+ kişi","₺ bahis"],ph:1},
  zar:{c:"kumar",p:84,gd:"Üç zar, kadeh altında: büyük mü küçük mü?",bd:["2–10 kişi","₺ bahis"],ph:1},
  carkifelek:{c:"kumar",p:86,gd:"Para çarkı: 1’den 40’a, bonus dilimleri.",bd:["2–10 kişi","₺ bahis"],ph:1},
  hilo:{c:"kumar",p:80,gd:"Sıradaki kart büyük mü küçük mü? Seri büyür.",bd:["1–10 kişi","₺ bahis"],ph:1},
  poker:{c:"kumar",p:88,gd:"Texas Hold’em: kartlar telefonda, masa ekranda.",bd:["2–8 kişi","telefonla"],ph:1},
  quiz:{c:"yar",p:98,gd:"Dört turlu yarışma: ısınma, hızlı parmak, tahmin, final.",bd:["Takım / tekli","çocuklarla"],ph:1},
  emoji:{c:"yar",p:90,gd:"Emojilerden filmi, şarkıyı, atasözünü bil. İlk bilen kazanır.",bd:["Takım / tekli","çocuklarla"],ph:1},
  film:{c:"yar",p:70,gd:"Kült replik ekranda; filmi bilen puanı alır.",bd:["Takım / tekli"],ph:1},
  tabu:{c:"yar",p:85,gd:"Yasaklı kelimeler olmadan anlat. Takım takım.",bd:["4+ kişi","takım"],ph:1},
  sinema:{c:"yar",p:87,gd:"Takımlar, geri sayım, gizli kurallar. Konuşmak yasak.",bd:["4+ kişi","takım"]},
  cark:{c:"parti",p:82,gd:"Çevir, çıkan görevi yap.",bd:["2+ kişi"]},
  mafya:{c:"parti",p:78,gd:"Şehir uyur, mafya uyanır. Ekran anlatır.",bd:["5+ kişi"],ph:1},
  benhic:{c:"parti",p:65,gd:"Üçe kadar say: yapmış olan kadehini kaldırsın.",bd:["3+ kişi"],adult:1},
  kim:{c:"parti",p:60,gd:"Üçe kadar say, herkes birini göstersin.",bd:["3+ kişi"],ph:1},
  finger:{c:"parti",p:55,gd:"Herkes parmak basar, ekran birini seçer.",bd:["2+ kişi"]},
  lie:{c:"sohbet",p:58,gd:"İki doğru bir yalan: yalanı yakala.",bd:["3+ kişi"],ph:1},
  wyr:{c:"sohbet",p:57,gd:"İkilemi at, masa tartışsın.",bd:["2+ kişi"],ph:1},
  sohbet:{c:"sohbet",p:50,gd:"Masayı açan sorular.",bd:["2+ kişi"]}
};
G2.META=META;
var CATS=[["hepsi","Tümü"],["kumar","Kumarhane"],["yar","Yarışmalar"],["parti","Parti"],["sohbet","Sohbet"]];
var CATN={kumar:"Kumarhane · Şans oyunları",yar:"Yarışmalar",parti:"Parti oyunları",sohbet:"Sohbet"};
var hubCat=load("klb.hubcat","hepsi");
X.hubFilter=function(c){hubCat=c;save("klb.hubcat",c);X.renderGames();};
function plays(){var p=load("klb.gplays",{});return p&&typeof p==="object"?p:{};}
function rank(id){var m=META[id]||{p:40};return m.p+Math.min(40,(plays()[id]||0)*4);}
function hideOldQr(){var b=$("#gqrOpen");if(b&&b.parentNode&&b.parentNode.parentNode&&b.parentNode.parentNode.id==="v-oyunlar")b.parentNode.style.display="none";}
var oldRender=X.renderGames;
X.renderGames=function(){
  var box=$("#games");if(!box)return;hideOldQr();
  box.className="g2hub";box.style.display="flex";
  var fam=G2.family(),list=X.GAMES.filter(function(g){return g.id!=="rastgele"&&!(g.id==="finger"&&X.role==="tv")&&!(fam&&META[g.id]&&META[g.id].adult);});
  list.sort(function(a,b){return rank(b.id)-rank(a.id);});
  var gs=X.guests?X.guests():[],rich=gs.map(function(n){return {n:n,s:X.chips(n)};}).sort(function(a,b){return b.s-a.s;})[0];
  var ph=G2.ph.online().length;
  var h='<div class="g2top"><div><div class="t1">Kafkas Oyun Salonu</div><div class="t2">'+
    (rich&&gs.length?("Gecenin en zengini: "+esc(rich.n)+" · "+G2.tl(rich.s)):"Misafirleri ekle: takımlar kurulur, kasa açılır, herkes 1.000 ₺ ile başlar.")+
    (ph?" · "+ph+" telefon masada":"")+'</div></div><div class="acts"><button class="b sm" id="g2guests">Misafirler</button>'+
    (G2.ph.has()?'<button class="b sm" id="g2qr">Telefonla katıl</button>':'')+'<button class="b sm" id="g2cash">Kasa</button><button class="b sm primary" id="g2rand">Barmen seçsin</button></div></div>';
  h+='<div class="g2tabs">'+CATS.map(function(c){return '<button class="chip'+(hubCat===c[0]?" on":"")+'" data-hc="'+c[0]+'">'+c[1]+'</button>';}).join("")+
    '<button class="chip fam'+(fam?" on":"")+'" id="g2fam">'+(fam?"Aile modu açık":"Aile modu")+'</button></div>';
  function card(g,big){var m=META[g.id]||{gd:g.gd,bd:[]};var cas=m.c==="kumar";
    return '<button class="g2c'+(big?" big":"")+(cas?" casino":"")+'" data-g="'+g.id+'"><span class="ic">'+X.svg(g.ic)+'</span><span><div class="nm">'+esc(g.nm)+'</div><div class="gd">'+esc(m.gd||g.gd)+'</div><div class="bd">'+
      (m.nw?'<i class="nw">Yeni</i>':'')+(m.ph&&G2.ph.has()?'<i class="ph">telefonla</i>':'')+(m.bd||[]).map(function(b){return "<i>"+esc(b)+"</i>";}).join("")+'</div></span></button>';}
  if(hubCat==="hepsi"){
    var feat=list.slice(0,3);h+='<div class="g2sec">Gecenin favorileri</div><div class="g2grid feat">'+feat.map(function(g){return card(g,true);}).join("")+'</div>';
    ["kumar","yar","parti","sohbet"].forEach(function(c){var l=list.filter(function(g){return (META[g.id]||{c:"parti"}).c===c&&feat.indexOf(g)<0;});if(!l.length)return;
      h+='<div class="g2sec">'+CATN[c]+'</div><div class="g2grid">'+l.map(function(g){return card(g);}).join("")+'</div>';});
  }else{var l2=list.filter(function(g){return (META[g.id]||{c:"parti"}).c===hubCat;});h+='<div class="g2sec">'+CATN[hubCat]+'</div><div class="g2grid">'+l2.map(function(g,i){return card(g,i===0);}).join("")+'</div>';}
  box.innerHTML=h;
  $$("[data-g]",box).forEach(function(b){b.onclick=function(){X.openGame(b.dataset.g);};});
  $$("[data-hc]",box).forEach(function(b){b.onclick=function(){X.hubFilter(b.dataset.hc);};});
  $("#g2fam").onclick=function(){save("klb.family",!G2.family());applyFamily();toast(G2.family()?"Aile modu: içki görevleri ve yetişkin soruları gizlendi.":"Aile modu kapandı.");X.renderGames();};
  $("#g2guests").onclick=function(){X.editGuests(function(){X.renderGames();});};
  if($("#g2qr"))$("#g2qr").onclick=function(){X.guestQR();};
  $("#g2cash").onclick=G2.cashier;
  $("#g2rand").onclick=function(){X.openGame("rastgele");};
};
/* oynanma sayısı: salon sıralaması kendini öğrenir */
var oOpen=X.openGame;
X.openGame=function(id,d){applyFamily(); /* aile modu diğer ekrandan (ls) değiştiyse çark destesi burada da güncellensin: aynalanan çarkta aynı görevler */
  if(id&&id!=="rastgele"&&X.GAMES.some(function(g){return g.id===id;})&&!(X.syncing&&X.syncing())){var p=plays();p[id]=(p[id]||0)+1;save("klb.gplays",p);}return oOpen(id,d);};

/* ---------- kasa: bakiyeler ---------- */
G2.cashier=function(){
  var gs=X.guests?X.guests():[];
  if(!gs.length){toast("Önce misafirleri ekle; herkes 1.000 ₺ ile başlar.","warn");X.editGuests(function(){X.renderGames();});return;}
  var r=gs.map(function(n){return {n:n,s:X.chips(n)};}).sort(function(a,b){return b.s-a.s;});
  X.modal('<h3>Kasa</h3><p class="mnote">Sahte para: herkes 1.000 ₺ ile başlar. Bitene kasa 1.000 ₺ veresiye verir; gece sonunda adisyonda görünür.</p><div class="rank">'+
    r.map(function(p,i){var d=p.s-1000;return '<div class="r'+(i===0?" w1":"")+'"><b>'+(i+1)+'</b><span>'+esc(p.n)+'</span><em>'+G2.tl(p.s)+' <small style="color:'+(d>=0?"#9fe0b5":"#ff8d98")+'">'+(d>=0?"+":"")+G2.tl(d)+'</small></em></div>';}).join("")+
    '</div><div class="act"><button class="b" id="g2reset">Herkesi 1.000 ₺’ye sıfırla</button><button class="b primary" id="g2ok">Tamam</button></div>');
  $("#g2ok").onclick=X.closeM;
  $("#g2reset").onclick=function(){var b=this;if(!b.dataset.s){b.dataset.s=1;b.textContent="Emin misin? Tekrar dokun";return;}gs.forEach(function(n){X.setChips(n,1000);});X.closeM();toast("Kasa sıfırlandı.");X.renderGames();};
};

/* ---------- nasıl oynanır: kısa, görsel, üç-dört adım ---------- */
var H2={};G2.H2=H2;
X.showHow2=function(id){
  var h=H2[id];if(!h)return false;
  var g=X.GAMES.filter(function(x){return x.id===id;})[0]||{};
  var phoneOk=(PHG[id]||(X.phoneGame&&X.phoneGame(id)))&&G2.ph.has();
  $("#gbody").innerHTML=X.medal(false)+'<div class="g2how"><div class="g2tags">'+(h.tags||[]).map(function(t){return "<span>"+esc(t)+"</span>";}).join("")+'</div><div class="st">'+
    h.steps.map(function(s,i){return '<div><em class="n">'+(i+1)+'</em><span>'+s+'</span></div>';}).join("")+'</div>'+(h.tip?'<div class="tip">'+esc(h.tip)+'</div>':'')+'</div>'+
    '<div class="brow" style="margin-top:1rem"><button class="b primary lg" id="startg">Başla</button>'+(phoneOk&&!PHG[id]?'<button class="b lg" id="startp">Telefonlarla oyna</button>':'')+(phoneOk?'<button class="b" id="g2qr2">Telefonla katıl</button>':'')+'</div>';
  $("#startg").onclick=function(){X.GAMEFN[id]&&X.GAMEFN[id](false);};
  if($("#startp"))$("#startp").onclick=function(){X.stopGame();X.phoneStart(id);};
  if($("#g2qr2"))$("#g2qr2").onclick=function(){X.guestQR();};
  return true;
};
/* mevcut oyunların kısa anlatımı */
H2.cark={tags:["2+ kişi","Takımsız","2 dk"],steps:["Ortadaki <b>ÇEVİR</b>’e dokun ya da “çarkı çevir” de.","İbre hangi görevde durursa onu yap. Misafir listesi varsa kimin yapacağını da çark seçer.","Yapmayan bir yudum alır ya da sırayı devreder."],tip:"Aile modunda çark çocuklara uygun görevlerle dolar."};
H2.tabu={tags:["4+ kişi","2–4 takım","Telefonla da"],steps:["Takımları kur, süreyi seç.","Anlatan büyük kelimeyi alttaki <b>yasaklı</b> kelimeleri kullanmadan anlatır.","Takım bilirse <b>Doğru</b>, takılırsa <b>Pas</b>.","Süre bitince sıra öbür takıma geçer."],tip:"En çok kelime bildiren takım kazanır."};
H2.film={tags:["Takım / tekli","Telefonla da"],steps:["Ekranda ünlü bir replik belirir.","Sırası gelen takım dört filmden doğrusunu seçer: 10 puan.","Cevap açılınca repliği kimin söylediği de yazılır."]};
H2.kim={tags:["3+ kişi","Telefonla da"],steps:["Ekran “Masada kim daha…?” diye sorar.","<b>3 · 2 · 1</b>’e basın, sayım bitince herkes aynı anda birini göstersin.","En çok parmağı toplayan turun sahibidir."]};
H2.finger={tags:["2–10 kişi","Tek ekran"],steps:["Herkes bir parmağını ekrana koyar.","İki parmak olunca geri sayım başlar.","Ekran rastgele birini seçer: sıradaki, ısmarlayan ya da görevi yapan o!"]};
H2.wyr={tags:["2+ kişi","Telefonla da"],steps:["Ekran iki seçenek sunar.","Herkes birini seçer ve savunur.","<b>Sonraki</b> ile yeni ikilem gelir."]};
H2.lie={tags:["3+ kişi","Telefonla da"],steps:["Oyuncuları ekle; sırayı ekran belirler.","Sırası gelen üç şey söyler: ikisi doğru, biri yalan.","Masa yalanı tahmin eder."]};
H2.sohbet={tags:["2+ kişi"],steps:["Ekran bir soru gösterir.","Herkes sırayla cevaplar; en iyi hikâye kazanır.","<b>Sonraki</b> ile yeni soru gelir."]};
H2.benhic={tags:["3+ kişi","Yetişkin"],steps:["Desteyi seç: Masum, Karışık ya da Cesur.","Okuyan “Ben hiç…” cümlesini yüksek sesle okur.","<b>3 · 2 · 1</b>: yapmış olan herkes kadehini kaldırır.","Kaldıranlardan biri hikâyesini anlatır."]};
H2.mafya={tags:["5+ kişi","Gizli roller","Telefonla da"],steps:["Herkes sırayla ekrana gelip rolünü gizlice görür (telefonla oynarsanız rol telefonda).","Gece: ekran Mafya’yı, Doktor’u, Dedektif’i sırayla uyandırır.","Gündüz: masa tartışır ve birini asar.","Mafya biterse şehir, mafya çoğalırsa mafya kazanır."]};
H2.sinema={tags:["4+ kişi","2–4 takım"],steps:["Takımları, kategorileri ve süreyi seç.","Anlatan karta basılı tutup kelimeyi görür; <b>konuşmak yasak</b>.","Takım bilirse <b>Anladı</b>, takılırsa <b>Pas</b> (3 hak).","Zor kart 3, orta 2, kolay 1 puan; gizli kurala uyana +1."]};
})();
