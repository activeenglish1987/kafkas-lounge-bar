/* Kafkas Lounge Bar — profesyonel kumarhane katmanı
   Görsel: rulet "son bahisler / bahisler kapandı" şeridi, kazanan sayıya kristal işaret (dolly),
   kaybeden fişlerin kurpiyere süpürülmesi, ödeme yığını; blackjack kartları çeşkiden kayarak gelir.
   Ses: gerçek kayıtlar (casino/sfx, SOURCES.txt) sentez seslerin yerine geçer; kayıt yoksa eski ses çalar. */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2;if(!G2)return;
var mk=X.mk,$=X.$,$$=X.$$,R=Math.random;

/* ---------- görsel ---------- */
var css=mk("style");css.textContent=[
"#rboard{position:relative}",
"#rboard.late::after,#rboard.closed::after{position:absolute;left:50%;z-index:9;pointer-events:none;white-space:nowrap;font:700 1rem Georgia,'Times New Roman',serif;letter-spacing:.22em;color:#f3d9a0;background:linear-gradient(180deg,rgba(38,14,8,.94),rgba(16,6,3,.94));border:1px solid #c9a25a;box-shadow:0 .5rem 1.4rem rgba(0,0,0,.6),inset 0 0 0 3px rgba(201,162,90,.18);padding:.35rem 1.3rem;border-radius:.2rem}",
"#rboard.late::after{content:'SON BAHİSLER';top:0;transform:translate(-50%,-55%);animation:rlate 1s ease-in-out infinite alternate}",
"@keyframes rlate{to{box-shadow:0 .5rem 1.4rem rgba(0,0,0,.6),0 0 1.2rem rgba(243,217,160,.55),inset 0 0 0 3px rgba(201,162,90,.18)}}",
"#rboard.closed::after{content:'BAHİSLER KAPANDI';top:50%;transform:translate(-50%,-50%) rotate(-3deg);font-size:1.25rem;padding:.55rem 1.8rem;animation:rclose .35s cubic-bezier(.2,1.4,.4,1) both}",
"@keyframes rclose{from{transform:translate(-50%,-50%) rotate(-3deg) scale(1.6);opacity:0}}",
"#rboard.closed .rbd{filter:brightness(.62) saturate(.75);pointer-events:none;transition:filter .4s}",
/* dolly: kristal gövde, pirinç başlık */
".dolly{position:absolute;left:50%;top:50%;width:1.15rem;height:1.55rem;transform:translate(-50%,-64%);z-index:7;pointer-events:none;border-radius:.58rem/.3rem;background:linear-gradient(90deg,rgba(255,255,255,.18),rgba(255,255,255,.88) 28%,rgba(205,220,235,.32) 52%,rgba(255,255,255,.72) 78%,rgba(255,255,255,.16));box-shadow:0 .4rem .45rem rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.55)}",
".dolly::before{content:'';position:absolute;left:-.08rem;right:-.08rem;top:-.16rem;height:.52rem;border-radius:50%;background:radial-gradient(ellipse at 38% 32%,#fff8dc,#e0b860 50%,#7d5a1e);box-shadow:0 1px 2px rgba(0,0,0,.55)}",
".dolly::after{content:'';position:absolute;left:12%;right:12%;bottom:-.14rem;height:.3rem;border-radius:50%;background:rgba(255,255,255,.35)}",
".dolly.drop{animation:dolly .6s cubic-bezier(.3,1.55,.5,1) both}@keyframes dolly{from{transform:translate(-50%,-300%) scale(1.3);opacity:0}55%{opacity:1}}",
/* süpürme ve ödeme */
".stk.sw{animation:stksw .7s cubic-bezier(.55,0,.85,.35) forwards}@keyframes stksw{to{transform:translate(-50%,-50%) translate(-1.5rem,-10rem) scale(.5);opacity:0}}",
".stk.pay{left:80%;top:28%;z-index:6;animation:stkpay .55s cubic-bezier(.2,1.3,.4,1) both}@keyframes stkpay{from{transform:translate(-50%,-50%) translate(-1rem,-8rem) scale(.6);opacity:0}}",
".stk.pay em{background:#7a5a17;color:#fff6dc;box-shadow:0 0 .6rem rgba(243,217,160,.8)}",
".rbd button.paid{box-shadow:inset 0 0 0 2px #f3d9a0,0 0 1.1rem rgba(243,217,160,.55);z-index:5}",
/* blackjack: çeşki (füme akrilik kutu, içinde 6 deste) ve kart oradan kayar */
"#bjt{position:relative}#bjt .shoe{display:block;position:absolute;left:61%;right:auto;top:.9rem;width:3.6rem;height:2.7rem;transform:perspective(20rem) rotateX(26deg) rotate(-6deg);border-radius:.3rem .3rem .5rem .5rem;background:linear-gradient(180deg,rgba(34,34,40,.93),rgba(6,6,8,.97));box-shadow:0 .55rem 1rem rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.2),inset 0 .3rem .4rem rgba(255,255,255,.08);z-index:2}",
"#bjt .shoe::before{content:'';position:absolute;left:.38rem;right:.38rem;top:.32rem;bottom:.62rem;border-radius:.12rem;background:repeating-linear-gradient(0deg,#f4efe4 0 1px,#cfc8b8 1px 2px);box-shadow:inset 0 0 0 1px rgba(0,0,0,.3)}",
"#bjt .shoe::after{content:'';position:absolute;left:.55rem;right:.55rem;top:auto;bottom:.14rem;height:.52rem;border-radius:.1rem;background:repeating-linear-gradient(45deg,#6d1a25 0 3px,#5a1520 3px 6px);box-shadow:0 0 0 1px #c9a25a}",
/* blackjack: kart çeşkiden kayar */
".pk.dl{animation:pkdl .44s cubic-bezier(.18,.8,.3,1) both}@keyframes pkdl{from{transform:translate(var(--fx,40vw),var(--fy,-30vh)) rotate(-24deg) scale(.82);opacity:.5}}"
].join("\n");document.head.appendChild(css);

/* yeni kartın çıkış noktası = çeşki (ya da masanın sağ üstü) */
function aim(el){el.style.animation="none";var sh=$(".shoe"),r=el.getBoundingClientRect(),sx,sy;
  var q=sh&&sh.getBoundingClientRect(),tb=$(".bjt")||$(".g2felt"),T=tb&&tb.getBoundingClientRect();
  if(q&&q.width){sx=q.left+q.width/2;sy=q.top+q.height/2;}else if(T&&T.width){sx=T.right-T.width*.08;sy=T.top+T.height*.06;}else{sx=innerWidth*.85;sy=innerHeight*.12;}
  el.style.setProperty("--fx",Math.round(sx-(r.left+r.width/2))+"px");el.style.setProperty("--fy",Math.round(sy-(r.top+r.height/2))+"px");void el.offsetWidth;el.style.animation="";}
if(window.MutationObserver)new MutationObserver(function(ms){
  if(!document.body.classList.contains("g2casino"))return;
  for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){var n=a[j];if(n.nodeType!==1)continue;
    if(n.classList.contains("dl"))aim(n);else if(n.querySelectorAll){var l=n.querySelectorAll(".pk.dl");for(var k=0;k<l.length;k++)aim(l[k]);}}}
}).observe(document.body,{childList:true,subtree:true});

/* ---------- gerçek sesler ---------- */
var A=X.audio,SB="casino/sfx/",BUF={},ASK={},INFO=null;
function ac(){return A&&A.on()?A.ac():null;}
function get(n){
  if(BUF[n])return BUF[n];var c=A&&A.ac();if(!c||ASK[n])return null;ASK[n]=1;
  fetch(SB+n+".mp3").then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();})
    .then(function(b){return new Promise(function(ok,no){c.decodeAudioData(b,ok,no);});}).then(function(b){BUF[n]=b;},function(){});
  return null;
}
fetch(SB+"sfx.json").then(function(r){return r.json();}).then(function(j){INFO=j;}).catch(function(){INFO={};});
/* çal: ad, ses, gecikme, {off: başlangıç sn, dur: süre sn, loop, rate, fin/fout} → düğüm */
function play(n,vol,delay,o){
  var c=ac(),b=get(n);if(!c||!b)return null;o=o||{};
  var s=c.createBufferSource(),g=c.createGain(),t=c.currentTime+(delay||0),v=vol==null?1:vol;
  s.buffer=b;if(o.loop){s.loop=true;if(o.ls!=null){s.loopStart=o.ls;s.loopEnd=o.le||b.duration;}}
  if(o.rate)s.playbackRate.value=o.rate;
  g.gain.setValueAtTime(o.fin?.0001:v,t);if(o.fin)g.gain.exponentialRampToValueAtTime(v,t+o.fin);
  s.connect(g);g.connect(c.destination);
  var off=Math.max(0,Math.min(o.off||0,b.duration-.05));
  if(o.dur){s.start(t,off);var e=t+o.dur,fo=o.fout||.25;g.gain.setValueAtTime(v,Math.max(t,e-fo));g.gain.exponentialRampToValueAtTime(.0001,e);s.stop(e+.05);}
  else s.start(t,off);
  return {s:s,g:g,c:c,stop:function(f){try{var k=c.currentTime;g.gain.cancelScheduledValues(k);g.gain.setValueAtTime(g.gain.value,k);g.gain.exponentialRampToValueAtTime(.0001,k+(f||.3));s.stop(k+(f||.3)+.05);}catch(e){}}};
}
G2.rec=play;
var PRE=["roulette_spin","roulette_roll","roulette_drop","casino_amb","applause_small","applause_big","coins_small","coins_payout","slot_spin","slot_stop","dice_cup","card_deal_shoe"];
var PRE2=["gameshow_buzzer","gameshow_correct","drumroll","night_amb","gavel","heartbeat"];
function warm(l){l.forEach(get);}
document.addEventListener("pointerdown",function f(){if(!A||!A.ac())return;warm(PRE2);if(document.body.classList.contains("g2casino"))warm(PRE);},true);

/* rulet: tek kayıt (top döner → yavaşlar → düşer). sfx.json'daki drop = kaydın içinde topun cebe düştüğü an */
var rl=null;
function rlStop(f){if(rl){rl.stop(f);rl=null;}}
function rlEnd(sec){var me=rl;setTimeout(function(){if(rl===me){me.stop(.8);rl=null;}},(sec+2.5)*1000);}
var base=X.sfx;
X.sfx=function(n,v){
  var c=ac();if(!c)return base&&base(n,v);
  var vv=typeof v==="number"?v:1,info=INFO||{};
  switch(n){
    case "rumble": /* çark ve top: kaydı bizim düşüş anımıza hizala */
      if(BUF.roulette_spin){var d=(info.roulette_spin&&info.roulette_spin.drop)||BUF.roulette_spin.duration*.8,dur=vv,dropAt=dur*.856;
        rlStop(.1);rl=play("roulette_spin",.95,Math.max(0,dropAt-d),{off:Math.max(0,d-dropAt),fin:d>dropAt?.4:0});rlEnd(vv);return;}
      if(BUF.roulette_roll){rlStop(.1);rl=play("roulette_roll",.9,0,{loop:true,fin:.3});if(rl){var k=c.currentTime;rl.s.playbackRate.setValueAtTime(1.12,k);rl.s.playbackRate.linearRampToValueAtTime(.78,k+vv*.85);rl.g.gain.linearRampToValueAtTime(.35,k+vv*.85);}rlEnd(vv);return;}
      break;
    case "ball":case "diamond":if(rl&&document.body.classList.contains("g2casino"))return;break; /* kayıt çalıyorsa sentez tık yok */
    case "drop":if(rl&&BUF.roulette_spin)return;if(rl){rlStop(.15);if(play("roulette_drop",.95))return;}break;
    case "applause":if(play(vv>=.8?"applause_big":"applause_small",Math.min(1,.45+vv*.55)))return;break;
    case "coins":if(play("coins_small",.8))return;break;
    case "bigwin":case "jackpot":play("coins_payout",n==="jackpot"?1:.75,.35);break; /* fanfar + gerçek jeton yağmuru */
    case "reel":if(BUF.slot_spin){play("slot_spin",.7,0,{loop:true,dur:vv,fout:.12});return;}break;
    case "stop":if(play("slot_stop",.85))return;break;
    case "buzz":if(play("gameshow_buzzer",.8))return;break;
    case "roll":if(BUF.drumroll){var b=BUF.drumroll,cr=(info.drumroll&&info.drumroll.crash)||b.duration-.4;play("drumroll",.85,0,{off:Math.max(0,cr-1.5)});return;}break;
    case "gavel":if(play("gavel",.9))return;break;
    case "heart":if(play("heartbeat",.8,0,{dur:2.4,fout:.5}))return;break;
    case "night":if(play("night_amb",.6,0,{dur:7,fin:.8,fout:1.6}))return;break;
  }
  return base&&base(n,v);
};
G2.sfx=function(n,v){X.sfx(n,v);};

/* salon ambiyansı: gerçek kumarhane kaydı (döngü) + ara sıra yakın masadan fiş/kart sesi */
var baseAmb=G2.amb,amb=null,ambT=null;
G2.amb=function(on){
  if(!on){clearTimeout(ambT);ambT=null;if(amb){amb.stop(1.2);amb=null;}if(baseAmb)baseAmb(false);return;}
  warm(PRE);
  if(!BUF.casino_amb){if(baseAmb)baseAmb(true);var tries=0;(function w(){if(BUF.casino_amb){if(baseAmb)baseAmb(false);G2.amb(true);}else if(++tries<20)ambT=setTimeout(w,500);})();return;}
  if(amb)return;var i=(INFO&&INFO.casino_amb)||{};
  amb=play("casino_amb",.32,0,{loop:true,ls:i.ls,le:i.le,fin:1.5,off:R()*Math.max(1,BUF.casino_amb.duration-4)});
  (function ev(){ambT=setTimeout(function(){if(!amb)return;var r=R();
    if(r<.5)G2.snd(R()<.5?"handle":"stack",.08+R()*.07,0,1,true);else if(r<.75)G2.snd("chips",.06,0,1,true);else G2.snd("shuffle",.05,0,1,true);ev();},3000+R()*6000);})();
};

})();
