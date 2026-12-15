/* Kafkas Lounge Bar — Kumarhane: masa motoru, Şimşek Rulet, Blackjack.
   Sahte para (₺). Sonuçlar oyun başında seçilen tohumla üretilir: TV ve tablet aynı masayı görür.
   Telefonu olan oyuncu bahsini telefondan koyar; telefonsuz oyuncu ekranda koltuğunu seçip fişle oynar. */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2;if(!G2)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,toast=X.toast;
var R=Math.random,tl=G2.tl,later=G2.later,every=G2.every;
var CZ=G2.cz={};

/* ---------- tohumlu zar ---------- */
function prng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
CZ.rng=function(){var r=prng(Math.floor(Math.random()*4294967296));return r;};

/* ---------- fişler ---------- */
var DEN=[5,10,20,50,100,250,500],CCOL={5:"#c0262f",10:"#2459b5",20:"#2b8a4b",50:"#e0781c",100:"#222",250:"#7b3db0",500:"#caa23f"};CZ.DEN=DEN;
function chip(v,cls){var c=CCOL[v]||"#555";return '<span class="cz v'+v+(cls?" "+cls:"")+'" style="--c:'+c+'"><b>'+(v>=1000?(v/1000)+"B":v)+'</b></span>';}
CZ.chip=chip;
function stack(total){if(!total)return "";var l=[],t=total;for(var i=DEN.length-1;i>=0&&l.length<5;i--){while(t>=DEN[i]&&l.length<5){l.push(DEN[i]);t-=DEN[i];}}if(!l.length)l=[5];
  return '<span class="stk">'+l.reverse().map(function(v,i){return '<span class="cz s v'+v+'" style="--c:'+CCOL[v]+';bottom:'+(i*.16)+'rem"></span>';}).join("")+'<em>'+(total>=1000?(Math.round(total/100)/10).toLocaleString("tr-TR")+"B":total)+'</em></span>';}
CZ.stack=stack;

/* ---------- stil ---------- */
var css=mk("style");css.textContent=[
"body.g2casino .gameov{background:radial-gradient(80% 60% at 50% 30%,#123a26,#07150d 70%,#030805)}",
"body.g2casino .gameov .deco{display:none}",
".g2felt{position:relative;border-radius:1.6rem;padding:1rem;background:radial-gradient(120% 90% at 50% 20%,#1e7a4d,#125a37 45%,#0a3a23 80%,#062615);box-shadow:inset 0 0 0 .55rem #3b2412,inset 0 0 0 .7rem #c9a25a,inset 0 0 0 .78rem #24150a,inset 0 1rem 3rem rgba(0,0,0,.55),0 1.2rem 3rem -1rem #000;padding:1.4rem 1.2rem}",
".g2felt::before{content:'';position:absolute;inset:.8rem;border-radius:1.1rem;pointer-events:none;background:repeating-radial-gradient(circle at 30% 30%,rgba(255,255,255,.018) 0 2px,transparent 2px 5px);mix-blend-mode:overlay}",
"html.lite .g2felt::before{display:none}",
/* kurpiyer */
".crp{display:flex;align-items:center;gap:.7rem;margin:0 0 .8rem;min-height:2.8rem}",
".crp .av{flex:0 0 2.6rem;height:2.6rem;border-radius:50%;display:grid;place-items:center;border:1px solid #c9a25a;background:radial-gradient(circle at 40% 35%,#3b2a14,#120c06);color:#f3d9a0}.crp .av svg{width:1.4rem;height:1.4rem}",
".crp .tx{flex:1;font-family:var(--serif);font-style:italic;font-size:1.25rem;color:#fff4dc;text-shadow:0 1px 3px #000;line-height:1.2}.crp .tx small{display:block;font-family:Inter,sans-serif;font-style:normal;font-size:.6rem;letter-spacing:.25em;text-transform:uppercase;color:#c9a25a}",
".crp .tm{flex:0 0 auto;font-family:var(--serif);font-weight:700;font-size:1.6rem;color:#f3d9a0;min-width:2.4rem;text-align:right}.crp .tm.hot{color:#ff8d98}",
/* fiş */
".cz{position:relative;display:inline-grid;place-items:center;width:2.6rem;height:2.6rem;border-radius:50%;background:radial-gradient(circle,var(--c) 0 47%,#f4efe4 48% 52%,var(--c) 53%),repeating-conic-gradient(from 8deg,#f4efe4 0 14deg,var(--c) 14deg 45deg);box-shadow:0 .18rem 0 rgba(0,0,0,.45),0 .35rem .6rem rgba(0,0,0,.4),inset 0 0 0 .14rem rgba(0,0,0,.25);color:#fff;font-family:Inter,sans-serif;font-weight:800;font-size:.78rem;text-shadow:0 1px 1px rgba(0,0,0,.6);flex:0 0 auto}",
".cz b{position:relative;z-index:1}.cz.sm{width:1.9rem;height:1.9rem;font-size:.6rem}",
".rack{display:flex;gap:.45rem;justify-content:center;flex-wrap:wrap;margin:.6rem 0}.rack button{background:none;border:0;padding:.15rem;border-radius:50%;cursor:pointer;transition:transform .15s}.rack button.on{transform:translateY(-.35rem) scale(1.12);filter:drop-shadow(0 0 .5rem rgba(243,217,160,.8))}",
".stk{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:1.7rem;height:1.9rem;pointer-events:none;z-index:3}.stk .cz.s{position:absolute;left:0;width:1.7rem;height:1.7rem}",
".stk em{position:absolute;left:50%;top:-1.05rem;transform:translateX(-50%);font-style:normal;font-weight:800;font-size:.62rem;color:#fff;background:rgba(0,0,0,.7);border-radius:.4rem;padding:.05rem .3rem;white-space:nowrap}",
/* koltuklar */
".seats2{display:flex;gap:.45rem;flex-wrap:wrap;justify-content:center;margin:.6rem 0}",
".seat2{position:relative;display:flex;flex-direction:column;align-items:center;min-width:5.6rem;padding:.4rem .7rem;border-radius:.8rem;border:1px solid rgba(201,162,90,.35);background:rgba(0,0,0,.38);color:#f1e6d0;font:inherit;cursor:pointer;transition:.2s}",
".seat2 .n{font-family:var(--serif);font-weight:700;font-size:1.05rem;max-width:7rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.seat2 .m{font-size:.72rem;color:#e9cf8f;font-variant-numeric:tabular-nums}",
".seat2 .bt{font-size:.66rem;color:#9fe0b5;min-height:.9rem}.seat2.on{border-color:#f3d9a0;background:rgba(243,217,160,.14);box-shadow:0 0 1rem -.2rem rgba(243,217,160,.6)}",
".seat2 .ph{position:absolute;top:.3rem;right:.35rem;width:.45rem;height:.45rem;border-radius:50%;background:#5fb37a;box-shadow:0 0 .4rem #5fb37a}.seat2.rd::after{content:'✓';position:absolute;top:-.45rem;left:-.35rem;width:1.1rem;height:1.1rem;border-radius:50%;background:#2b8a4b;color:#fff;font-size:.7rem;display:grid;place-items:center}",
".seat2.win{animation:sw 1.2s ease}.seat2.lose{animation:sl 1.2s ease}@keyframes sw{30%{background:rgba(95,179,122,.45);transform:scale(1.06)}}@keyframes sl{30%{background:rgba(176,44,56,.35)}}",
".g2ctl{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin-top:.7rem}",
/* rulet */
".rlay{display:grid;grid-template-columns:1fr;gap:.8rem;align-items:start}",
"@media (orientation:landscape) and (min-width:800px){.rlay{grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr)}}",
".rwheel{position:relative;width:min(84vw,46vh,25rem);aspect-ratio:1;margin:0 auto}.rwheel canvas{width:100%;height:100%;display:block}",
".rhist{display:flex;gap:.25rem;justify-content:center;flex-wrap:wrap;margin-top:.5rem;min-height:1.7rem}.rhist i{font-style:normal;width:1.7rem;height:1.7rem;border-radius:50%;display:grid;place-items:center;font-size:.72rem;font-weight:700;color:#fff;border:1px solid rgba(255,255,255,.25)}.rhist i:first-child{transform:scale(1.18);box-shadow:0 0 .6rem rgba(243,217,160,.7)}",
".rhist i.r{background:#a3202c}.rhist i.b{background:#161616}.rhist i.g{background:#1f7a4a}",
".rres{text-align:center;font-family:var(--serif);font-weight:700;font-size:1.9rem;color:#fff4dc;min-height:2.4rem;text-shadow:0 2px 6px #000}",
".rbd{display:grid;gap:2px;user-select:none;margin:0 auto;max-width:44rem}",
".rbd button{position:relative;border:1px solid rgba(243,217,160,.55);background:transparent;color:#fff;font:700 .95rem Inter,sans-serif;min-height:2.3rem;padding:0;cursor:pointer;border-radius:.2rem}",
".rbd .r{background:#a3202c}.rbd .b{background:#151515}.rbd .g{background:#1f7a4a}.rbd .o{font-size:.72rem;letter-spacing:.05em;background:rgba(0,0,0,.18)}",
".rbd .o.rd::after,.rbd .o.bk::after{content:'';display:block;width:1rem;height:1rem;margin:auto;transform:rotate(45deg)}.rbd .o.rd::after{background:#a3202c}.rbd .o.bk::after{background:#151515;outline:1px solid #888}",
".rbd button.hit{animation:rhit 1s ease 3;box-shadow:0 0 0 3px #f3d9a0,0 0 1.4rem #f3d9a0;z-index:4}@keyframes rhit{50%{filter:brightness(1.8)}}",
".rbd button .lx{position:absolute;inset:auto 0 -.15rem 0;font-size:.55rem;color:#ffe680;text-shadow:0 0 .4rem #ffd000}",
".rbd button.lit{box-shadow:inset 0 0 0 2px #ffe680,0 0 1rem #ffd000;z-index:2}",
/* iç bahis noktaları: çizgi üstünde (ayırma), köşede (köşe/altılı), dış kenarda (sokak) */
".rbd button.hs{min-height:0;width:1.05rem;height:1.05rem;padding:0;border:0;border-radius:50%;background:transparent;z-index:5}",
".rbd button.hs::after{content:'';position:absolute;inset:32%;border-radius:50%;background:rgba(243,217,160,.32);box-shadow:0 0 0 1px rgba(0,0,0,.25)}",
".rbd button.hs .stk{width:1.35rem;height:1.5rem}.rbd button.hs .stk .cz.s{width:1.35rem;height:1.35rem}.rbd button.hs.hit{border-radius:50%}",
".rpay{display:flex;flex-direction:column;gap:.15rem;align-items:center;margin:.2rem 0 .3rem;min-height:0;font-size:.78rem;color:#f1e6d0}",
".rpay span{background:rgba(0,0,0,.45);border:1px solid rgba(201,162,90,.35);border-radius:.5rem;padding:.08rem .5rem;white-space:nowrap}.rpay b{color:#fff4dc}.rpay em{font-style:normal;font-weight:800;color:#9ff0b9}",
".rlim{text-align:center;font-size:.62rem;letter-spacing:.16em;text-transform:uppercase;color:rgba(243,217,160,.6);margin-top:.25rem}",
"#rflash{position:fixed;inset:0;pointer-events:none;z-index:115;background:radial-gradient(circle at 50% 30%,rgba(255,250,210,.95),rgba(255,230,120,.35) 40%,transparent 70%);opacity:0}#rflash.go{animation:rfl .9s ease}@keyframes rfl{0%,40%{opacity:1}12%{opacity:.2}100%{opacity:0}}",
/* kartlar */
".pk{position:relative;display:inline-block;width:3.9rem;height:5.5rem;border-radius:.45rem;background:linear-gradient(160deg,#fffdf8,#f1eadb);color:#161616;box-shadow:0 .3rem .8rem rgba(0,0,0,.55);font-family:Georgia,serif;margin-left:-1.4rem;vertical-align:top;animation:pkd .45s cubic-bezier(.2,.8,.2,1) both}",
".pk:first-child{margin-left:0}.pk.r{color:#b3161f}",
".pk .ci{position:absolute;left:.3rem;top:.2rem;display:flex;flex-direction:column;align-items:center;line-height:.95;font-weight:700;font-size:1.05rem}.pk .ci i{font-style:normal;font-size:.85rem}",
".pk .ci.ft{left:auto;top:auto;right:.3rem;bottom:.2rem;transform:rotate(180deg)}.pk .ce{position:absolute;inset:0;display:grid;place-items:center;font-size:2.1rem}",
".pk.bk{background:repeating-linear-gradient(45deg,#6d1a25 0 .35rem,#5a1520 .35rem .7rem);border:.22rem solid #f6f0e4;box-shadow:inset 0 0 0 .12rem #c9a25a,0 .3rem .8rem rgba(0,0,0,.55)}.pk.bk>*{display:none}",
".pk.fl{animation:pkf .5s ease both}@keyframes pkf{from{transform:rotateY(90deg)}}",
"@keyframes pkd{from{opacity:0;transform:translate(8rem,-6rem) rotate(25deg)}}",
"@media(min-width:900px) and (min-height:700px){.pk{width:4.8rem;height:6.8rem}.pk .ce{font-size:2.6rem}.pk .ci{font-size:1.25rem}}",
/* blackjack */
".bjt{display:flex;flex-direction:column;gap:.9rem}",
".bjd{text-align:center}.bjd .lb,.bjs .lb{font-size:.62rem;letter-spacing:.3em;text-transform:uppercase;color:#c9a25a}",
".bjarc{text-align:center;font-family:var(--serif);font-style:italic;color:rgba(243,217,160,.55);font-size:.95rem;letter-spacing:.06em;border-top:1px solid rgba(201,162,90,.3);border-bottom:1px solid rgba(201,162,90,.3);padding:.25rem 0;margin:0 1.5rem}",
".bjss{display:grid;grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr));gap:.6rem}",
".bjs{position:relative;padding:.6rem .5rem .5rem;border-radius:1rem;border:1px solid rgba(201,162,90,.3);background:rgba(0,0,0,.22);text-align:center;min-height:9.5rem;cursor:pointer}",
".bjs.act{border-color:#f3d9a0;box-shadow:0 0 1.4rem -.2rem rgba(243,217,160,.55);background:rgba(243,217,160,.08)}.bjs.sel{outline:2px dashed rgba(243,217,160,.6)}",
".bjs .nm{font-family:var(--serif);font-weight:700;font-size:1.1rem;color:#fff4dc}.bjs .mn{font-size:.7rem;color:#e9cf8f}",
".bjs .hd{margin:.35rem 0;min-height:5.6rem}.bjs .hd.sp{display:flex;gap:.5rem;justify-content:center}.bjs .hd.sp>div{opacity:.55}.bjs .hd.sp>div.cur{opacity:1}",
".bjs .tt{display:inline-block;min-width:2rem;padding:.1rem .5rem;border-radius:999px;background:rgba(0,0,0,.6);color:#fff;font-weight:800;font-size:.85rem}",
".bjs .rs{font-family:var(--serif);font-weight:700;font-size:1.1rem}.bjs .rs.w{color:#9ff0b9}.bjs .rs.l{color:#ff8d98}.bjs .rs.p{color:#e9cf8f}",
".bjs .bet{display:flex;align-items:center;justify-content:center;gap:.35rem;min-height:2rem}",
".shoe{position:absolute;right:1.1rem;top:1rem;width:2.6rem;height:3.4rem;border-radius:.35rem;background:linear-gradient(160deg,#3b2412,#1a0f07);box-shadow:inset 0 0 0 2px #c9a25a;transform:rotate(-8deg)}.shoe::after{content:'';position:absolute;left:.3rem;right:.3rem;top:.4rem;height:1.6rem;border-radius:.2rem;background:repeating-linear-gradient(45deg,#6d1a25 0 3px,#5a1520 3px 6px)}"
].join("\n");document.head.appendChild(css);

/* ---------- simgeler ---------- */
X.IC.chipi='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>';
X.IC.dealer='<circle cx="12" cy="7" r="3.4"/><path d="M5 21c0-4 3.1-7 7-7s7 3 7 7M9.5 14.6 12 17l2.5-2.4"/>';
var CROUP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+X.IC.dealer+'</svg>';

/* ---------- oyuncular ---------- */
CZ.players=function(max){return (X.guests?X.guests():[]).slice(0,max||10);};
CZ.phoneOf=function(n){return G2.ph.byName(n);};
CZ.table=function(inner,live){var crp='<div class="crp"><span class="av">'+CROUP+'</span><span class="tx" id="crpT"></span><span class="tm" id="crpM"></span></div>';
  if(!live)return '<div class="g2felt">'+crp+inner+'</div>';
  return '<div class="g2live"><div class="dlr"><video class="dv" src="casino/dealer/elena.mp4" poster="casino/dealer/elena.jpg" muted loop playsinline autoplay preload="auto" disableremoteplayback></video><span class="dfade"></span><span class="onair"><i></i>CANLI · Kurpiyer Elena</span>'+crp+'</div><div class="g2felt">'+inner+'</div></div>';};
document.addEventListener("playing",function(e){var v=e.target;if(v&&v.classList&&v.classList.contains("dv"))v.classList.add("on");},true);
var lastSay=0;
CZ.talk=function(t,speak){var e=$("#crpT");if(e){e.innerHTML='<small>Kurpiyer Elena</small>'+esc(t);}if(speak!==false){var n=Date.now();if(n-lastSay>1800){lastSay=n;G2.say(t);}}};
CZ.seats=function(names,o){o=o||{};
  return '<div class="seats2">'+names.map(function(n,i){var p=CZ.phoneOf(n),b=o.bet?o.bet(n):0;
    return '<button class="seat2'+(o.sel===i?" on":"")+(o.ready&&o.ready[n]?" rd":"")+'" data-seat="'+i+'">'+(p?'<i class="ph"></i>':'')+'<span class="n">'+esc(n)+'</span><span class="m">'+tl(G2.bal(n))+'</span><span class="bt">'+(b?"bahis "+tl(b):"")+'</span></button>';}).join("")+'</div>';};
CZ.rack=function(cur){return '<div class="rack">'+DEN.map(function(v){return '<button data-amt="'+v+'"'+(v===cur?' class="on"':'')+' aria-label="'+v+' lira">'+chip(v)+'</button>';}).join("")+'</div>';};
CZ.flashSeat=function(i,win,txt){var s=$('.seat2[data-seat="'+i+'"]');if(!s)return;s.classList.remove("win","lose");void s.offsetWidth;s.classList.add(win?"win":"lose");if(txt)G2.fly(s,txt,win?"":"neg");};
CZ.need=function(fn,min){if(CZ.players().length>=(min||1))return false;X.needGuests(fn,min||1);return true;};

/* ---------- ortak bahis turu: zamanlayıcı, "herkes hazır" ---------- */
/* o.sec: bahis süresi (ilk bahisten sonra başlar), o.close(): bahisleri kapatır */
CZ.timer=function(o){
  var st={left:o.sec,run:false,iv:null};
  st.start=function(){if(st.run)return;st.run=true;st.left=o.sec;paint();st.iv=every(function(){st.left--;paint();if(st.left===10)CZ.talk(G2.pick(["Son on saniye, bahisler kapanmak üzere.","Acele edin, son bahisler.","On saniye kaldı."]));if(st.left<=5&&st.left>0)X.sfx("tock");if(st.left<=0){st.stop();o.close();}},1000);};
  st.stop=function(){st.run=false;clearInterval(st.iv);var m=$("#crpM");if(m){m.textContent="";m.classList.remove("hot");}};
  function paint(){var m=$("#crpM");if(m){m.textContent=st.run?st.left:"";m.classList.toggle("hot",st.left<=5);}}
  return st;
};

/* =====================================================================
   ŞİMŞEK RULET
   ===================================================================== */
var RORD=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
var RRED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
function rc(n){return n===0?"g":(RRED.indexOf(n)>-1?"r":"b");}
/* ---- gerçekçi çark katmanları (bir kez çizilir) ---- */
var WLY=null,WIMG={};
function wimg(src,cb){var i=WIMG[src];if(i)return i.complete&&i.naturalWidth?i:null;i=new Image();i.onload=cb;i.src=src;WIMG[src]=i;return null;}
CZ.wheelLayers=function(redraw){
  var wb=wimg("casino/wheel/base.webp",redraw),wr=wimg("casino/wheel/rotor.webp",redraw),wl=wimg("casino/wheel/ball.webp",redraw);
  if(wb&&wr&&wl)return {img:true,base:wb,rotor:wr,ball:wl};
  var wood=wimg("casino/tex/wood.webp",function(){WLY=null;redraw();});
  if(WLY&&(WLY.wood||!wood))return WLY;
  var S=900,C=450,n=37,seg=2*Math.PI/n;
  function cnv(){var c=document.createElement("canvas");c.width=c.height=S;return c;}
  function ring(x,r0,r1){x.beginPath();x.arc(C,C,r1,0,7);x.arc(C,C,r0,7,0,true);x.closePath();}
  function woodFill(x,alpha,dark){if(wood){x.save();x.globalAlpha=alpha;var pt=x.createPattern(wood,"repeat");x.fillStyle=pt;x.fill();x.restore();}if(dark){x.fillStyle=dark;x.fill();}}
  function chrome(x,x0,y0,x1,y1){var g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,"#fbfbf8");g.addColorStop(.25,"#a9a9a6");g.addColorStop(.5,"#f2f2ee");g.addColorStop(.75,"#7c7c78");g.addColorStop(1,"#e6e6e2");return g;}
  /* --- gövde (dönmez) --- */
  var B=cnv(),x=B.getContext("2d");
  x.save();x.shadowColor="rgba(0,0,0,.75)";x.shadowBlur=30;x.shadowOffsetY=14;x.beginPath();x.arc(C,C,444,0,7);x.fillStyle="#2a160a";x.fill();x.restore();
  ring(x,404,446);x.fillStyle="#4a2812";x.fill();ring(x,404,446);woodFill(x,1,null);
  var rg=x.createRadialGradient(C,C,404,C,C,446);rg.addColorStop(0,"rgba(0,0,0,.55)");rg.addColorStop(.35,"rgba(255,220,170,.10)");rg.addColorStop(.7,"rgba(0,0,0,.05)");rg.addColorStop(1,"rgba(0,0,0,.6)");ring(x,404,446);x.fillStyle=rg;x.fill();
  x.beginPath();x.arc(C,C,445,0,7);x.strokeStyle="#c9a25a";x.lineWidth=2.5;x.stroke();
  x.beginPath();x.arc(C,C,405,0,7);x.strokeStyle="#e3c27a";x.lineWidth=3;x.stroke();
  /* top pisti: cilalı koyu ahşap, içe doğru eğimli */
  ring(x,335,404);x.fillStyle="#2b170b";x.fill();ring(x,335,404);woodFill(x,.55,null);
  var tg=x.createRadialGradient(C,C,335,C,C,404);tg.addColorStop(0,"rgba(0,0,0,.75)");tg.addColorStop(.45,"rgba(0,0,0,.25)");tg.addColorStop(.85,"rgba(255,235,200,.10)");tg.addColorStop(1,"rgba(0,0,0,.35)");ring(x,335,404);x.fillStyle=tg;x.fill();
  /* elmaslar (krom saptırıcılar) */
  for(var d=0;d<8;d++){var da=d*Math.PI/4+Math.PI/8,vert=d%2===0;x.save();x.translate(C+Math.cos(da)*368,C+Math.sin(da)*368);x.rotate(da+(vert?0:Math.PI/2));
    x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=6;x.shadowOffsetY=3;x.beginPath();x.moveTo(-15,0);x.lineTo(0,-6.5);x.lineTo(15,0);x.lineTo(0,6.5);x.closePath();x.fillStyle=chrome(x,-15,-6,15,6);x.fill();x.restore();}
  x.beginPath();x.arc(C,C,336,0,7);x.strokeStyle="rgba(0,0,0,.8)";x.lineWidth=6;x.stroke();
  /* --- rotor (döner) --- */
  var Rr=cnv(),y=Rr.getContext("2d");
  var COL={r:["#c0202f","#7a0c17"],b:["#262626","#060606"],g:["#1c9a56","#0b4a28"]};
  for(var i=0;i<n;i++){var a0=i*seg-Math.PI/2-seg/2,a1=a0+seg,num=RORD[i],k=rc(num),cc=COL[k];
    /* numara halkası */
    y.beginPath();y.arc(C,C,334,a0,a1);y.arc(C,C,288,a1,a0,true);y.closePath();var g1=y.createRadialGradient(C,C,288,C,C,334);g1.addColorStop(0,cc[1]);g1.addColorStop(.55,cc[0]);g1.addColorStop(1,cc[1]);y.fillStyle=g1;y.fill();
    /* cep (çukur) */
    y.beginPath();y.arc(C,C,286,a0,a1);y.arc(C,C,238,a1,a0,true);y.closePath();var g2=y.createRadialGradient(C,C,238,C,C,286);g2.addColorStop(0,"rgba(0,0,0,.95)");g2.addColorStop(.4,cc[1]);g2.addColorStop(1,cc[0]);y.fillStyle=g2;y.fill();
    y.save();y.translate(C,C);y.rotate(a0+seg/2+Math.PI/2);y.fillStyle="#fffaf0";y.font="700 29px Georgia,'Times New Roman',serif";y.textAlign="center";y.textBaseline="middle";y.shadowColor="rgba(0,0,0,.6)";y.shadowBlur=3;y.fillText(""+num,0,-311);y.restore();}
  /* altın ayraçlar ve krom perdeler */
  for(var j=0;j<n;j++){var aa=j*seg-Math.PI/2-seg/2,ca=Math.cos(aa),sa=Math.sin(aa);
    y.beginPath();y.moveTo(C+ca*288,C+sa*288);y.lineTo(C+ca*334,C+sa*334);y.strokeStyle="#d9b56a";y.lineWidth=2;y.stroke();
    y.save();y.shadowColor="rgba(0,0,0,.7)";y.shadowBlur=5;y.shadowOffsetX=2;y.shadowOffsetY=3;y.beginPath();y.moveTo(C+ca*238,C+sa*238);y.lineTo(C+ca*290,C+sa*290);y.strokeStyle=chrome(y,C+ca*238-4,C+sa*238-4,C+ca*290+4,C+sa*290+4);y.lineWidth=5;y.lineCap="round";y.stroke();y.restore();
    y.beginPath();y.arc(C+ca*289,C+sa*289,4.2,0,7);y.fillStyle="#f6f6f2";y.fill();}
  y.beginPath();y.arc(C,C,287,0,7);y.strokeStyle="#e8c97f";y.lineWidth=3;y.stroke();
  y.beginPath();y.arc(C,C,334,0,7);y.strokeStyle="#e8c97f";y.lineWidth=3;y.stroke();
  /* koni: ahşap, ışık soldan üstten */
  y.beginPath();y.arc(C,C,237,0,7);y.fillStyle="#5a3217";y.fill();y.beginPath();y.arc(C,C,237,0,7);woodFill(y,.9,null);
  var cg=y.createRadialGradient(C-70,C-80,20,C,C,240);cg.addColorStop(0,"rgba(255,225,180,.28)");cg.addColorStop(.55,"rgba(0,0,0,.08)");cg.addColorStop(1,"rgba(0,0,0,.6)");y.beginPath();y.arc(C,C,237,0,7);y.fillStyle=cg;y.fill();
  y.beginPath();y.arc(C,C,236,0,7);y.strokeStyle=chrome(y,C-236,C-236,C+236,C+236);y.lineWidth=7;y.stroke();
  [175,112].forEach(function(r){y.beginPath();y.arc(C,C,r,0,7);y.strokeStyle="rgba(233,201,127,.55)";y.lineWidth=2;y.stroke();});
  /* krom taret */
  y.save();y.translate(C,C);
  y.save();y.shadowColor="rgba(0,0,0,.65)";y.shadowBlur=14;y.shadowOffsetX=6;y.shadowOffsetY=8;
  for(var t=0;t<4;t++){y.save();y.rotate(t*Math.PI/2);y.beginPath();y.moveTo(-9,-30);y.lineTo(-4.5,-128);y.lineTo(4.5,-128);y.lineTo(9,-30);y.closePath();y.fillStyle=chrome(y,-9,0,9,0);y.fill();
    var kb=y.createRadialGradient(-5,-146,2,0,-140,17);kb.addColorStop(0,"#ffffff");kb.addColorStop(.5,"#c9c9c4");kb.addColorStop(1,"#5c5c58");y.beginPath();y.arc(0,-140,16,0,7);y.fillStyle=kb;y.fill();y.restore();}
  var hb=y.createRadialGradient(-14,-16,4,0,0,52);hb.addColorStop(0,"#ffffff");hb.addColorStop(.4,"#d6d6d1");hb.addColorStop(.8,"#7a7a75");hb.addColorStop(1,"#3d3d3a");y.beginPath();y.arc(0,0,50,0,7);y.fillStyle=hb;y.fill();y.restore();
  var hd=y.createRadialGradient(-9,-10,2,0,0,26);hd.addColorStop(0,"#fffef8");hd.addColorStop(.6,"#c7c7c2");hd.addColorStop(1,"#6b6b66");y.beginPath();y.arc(0,0,25,0,7);y.fillStyle=hd;y.fill();
  y.restore();
  /* --- parlama (dönmez, en üstte) --- */
  var G=cnv(),z=G.getContext("2d");
  var gl=z.createRadialGradient(C-170,C-200,10,C-60,C-80,520);gl.addColorStop(0,"rgba(255,250,235,.20)");gl.addColorStop(.45,"rgba(255,250,235,.04)");gl.addColorStop(1,"rgba(0,0,0,.22)");z.beginPath();z.arc(C,C,446,0,7);z.fillStyle=gl;z.fill();
  WLY={base:B,rotor:Rr,gloss:G,wood:!!wood};return WLY;
};
var OUT={d1:["1. 12’lik",2],d2:["2. 12’lik",2],d3:["3. 12’lik",2],c1:["1. kolon",2],c2:["2. kolon",2],c3:["3. kolon",2],lo:["1–18",1],hi:["19–36",1],ev:["Çift",1],od:["Tek",1],rd:["Kırmızı",1],bk:["Siyah",1]};
/* iç bahisler: "x"+sayılar (küçükten büyüğe, "-" ile). Avrupa masasında geçerli olanlar:
   ayırma (yan yana 2), sokak (sıra 3), köşe (4), altılı (iki sıra 6); sıfırla: 0-1, 0-2, 0-3 ayırma, 0-1-2 / 0-2-3 üçlü, 0-1-2-3 ilk dört */
var XIN=(function(){var o={};function a(l){o["x"+l.join("-")]=1;}
  for(var n=1;n<=36;n++){var k=(n-1)%3;if(k<2)a([n,n+1]);if(n<=33)a([n,n+3]);if(k===0){a([n,n+1,n+2]);if(n<=31)a([n,n+1,n+2,n+3,n+4,n+5]);}if(k<2&&n<=32)a([n,n+1,n+3,n+4]);}
  a([0,1]);a([0,2]);a([0,3]);a([0,1,2]);a([0,2,3]);a([0,1,2,3]);return o;})();
function sNums(s){return s.charAt(0)==="x"?s.slice(1).split("-").map(Number):(s.charAt(0)==="n"?[+s.slice(1)]:null);}
/* kaç sayıyı kapsar: ödeme 36/k − 1 (35, 17, 11, 8, 5, 2, 1) ve masa limiti buna göre */
function sCnt(s){var c=s.charAt(0);if(c==="n")return 1;if(c==="x")return sNums(s).length;return OUT[s]?(OUT[s][1]===2?12:18):0;}
function rValid(s){return !!(OUT[s]||XIN[s]||/^n([0-9]|[12][0-9]|3[0-6])$/.test(s));}
function rWin(s,n,mode,lit){ /* kâr çarpanı; 0 = kayıp */
  var c=s.charAt(0);
  if(c==="n"){var k=+s.slice(1);if(k!==n)return 0;if(mode==="l"){return lit[n]?lit[n]:29;}return 35;}
  if(c==="x"){var l=sNums(s);return l.indexOf(n)>-1?36/l.length-1:0;}
  if(n===0)return 0; /* sıfır: dış bahisler kaybeder (Avrupa, la partage yok) */
  switch(s){case "d1":return n<=12?2:0;case "d2":return n>12&&n<=24?2:0;case "d3":return n>24?2:0;
    case "c1":return n%3===1?2:0;case "c2":return n%3===2?2:0;case "c3":return n%3===0?2:0;
    case "lo":return n<=18?1:0;case "hi":return n>18?1:0;case "ev":return n%2===0?1:0;case "od":return n%2?1:0;
    case "rd":return rc(n)==="r"?1:0;case "bk":return rc(n)==="b"?1:0;}return 0;}
var XNM={2:"Ayırma",3:"Sokak",4:"Köşe",6:"Altılı"};
function sName(s){var c=s.charAt(0);if(c==="n")return "Sayı "+s.slice(1);
  if(c==="x"){var l=sNums(s);if(l[0]===0)return (l.length===2?"Ayırma ":(l.length===3?"Üçlü ":"İlk dört "))+l.join("–");return XNM[l.length]+" "+(l.length===2?l.join("–"):l[0]+"–"+l[l.length-1]);}
  return OUT[s][0];}
/* masa limitleri (oyuncu başına, bahis yeri başına): en az 5 ₺, en çok sayı adedine göre; kasanın riski her yerde ~17.500 ₺ */
var RMIN=5,RLIM={1:500,2:1000,3:1500,4:2000,6:3000,12:5000,18:5000};
function sRatio(s,mode){var k=sCnt(s);if(k===1)return mode==="l"?"29:1":"35:1";return (36/k-1)+":1";}
/* şimşek: 1–5 farklı şanslı sayı, çarpan 50–500×. Ağırlıklar tek sayı bahsinde RTP ≈ %97,3 verecek şekilde (rulet-test.js ölçer) */
var LCNT=[.35,.30,.18,.11,.06],LMUL=[[50,.365],[100,.29],[150,.12],[200,.10],[250,.04],[300,.03],[400,.03],[500,.025]];
function rLight(rnd){var lit={},x=rnd(),cnt=5,i;for(i=0;i<LCNT.length;i++){x-=LCNT[i];if(x<0){cnt=i+1;break;}}
  var pool=[];for(i=0;i<37;i++)pool.push(i);
  for(var q=0;q<cnt;q++){var ln=pool.splice(Math.floor(rnd()*pool.length),1)[0],y=rnd(),m=500;for(var t=0;t<LMUL.length;t++){y-=LMUL[t][1];if(y<0){m=LMUL[t][0];break;}}lit[ln]=m;}
  return lit;}
CZ.rl={ORD:RORD,RED:RRED,rc:rc,win:rWin,light:rLight,valid:rValid,cnt:sCnt,lim:RLIM,name:sName,inside:XIN}; /* test için */
var RL={
  open:["Bahisler açık, buyurun.","Yerlerinizi alın, bahisler açık.","Masaya hoş geldiniz. Bahislerinizi koyun.","Şans bu masada. Bahisler açık.","Faites vos jeux! Bahisler açık."],
  last:["Son bahisler.","Top yolda, son bahisler!","Son bahislerinizi alayım.","Top döndü, son bahisler."],
  close:["Bahisler kapandı.","Rien ne va plus! Bahisler kapandı.","Son bahisler alındı, top yolda.","Masa kapandı, iyi şanslar."],
  win:["Tebrikler {n}, masa sizi seviyor.","{n} kazandı, fişler geliyor.","Bravo {n}! Bir tur daha?","{n}, bugün şanslı gününüz."],
  lose:["Kasa kazandı. Bir sonraki tur sizin olabilir.","Bu sefer olmadı, top yakındı ama.","Kasa toplar. Yeni tur, yeni şans.","Şans döner, rulet de döner."],
  near:["Çok yakındı! Top bir gözle kaçtı.","Bir göz ötede! Az kalsın."],
  idle:["Masa sizi bekliyor.","Tek sayıya oynayan cesaret ister."]};
function fill(s,n){return s.replace("{n}",n);}
/* masadan başlıktan çıkılırsa açık bahisler sahibine döner */
var rlOut=null;CZ.out=function(f){var c=X.NX?X.NX.ctxGet():null;rlOut=function(){var N=X.NX,o=N?N.ctxGet():null;if(N)N.ctxSet(c);try{f();}finally{if(N)N.ctxSet(o);}};};X.onStop(function(){if(rlOut){var f=rlOut;rlOut=null;f();}});
function gRulet(){
  if(CZ.need(gRulet,1))return;
  document.body.classList.add("g2casino");
  var rnd=CZ.rng(),names=CZ.players(10),sel=0,amt=load("klb.rlamt",10),mode=load("klb.rlmode","l"),bets=[],prev=[],ready={},busy=false,lit={},hist=load("klb.rlhist",[]),rot=0,spinN=0,late=false,dolly=-1;
  if(DEN.indexOf(amt)<0)amt=10;if(!Array.isArray(hist))hist=[];
  var tmr=CZ.timer({sec:30,close:function(){spin();}});
  function betOf(n){return bets.filter(function(b){return b.n===n;}).reduce(function(a,b){return a+b.a;},0);}
  function spotTot(s){return bets.filter(function(b){return b.s===s;}).reduce(function(a,b){return a+b.a;},0);}
  /* kurpiyerin masa yorumu: yalnızca gerçekten olan (son turlar) */
  function idleLine(){var h5=hist.slice(0,5),r=h5.filter(function(n){return rc(n)==="r";}).length,b=h5.filter(function(n){return rc(n)==="b";}).length;
    if(h5.length===5&&b>=4)return "Son beş turda siyah ağır bastı, söyleyeyim.";
    if(h5.length===5&&r>=4)return "Kırmızı ısınıyor bu akşam.";
    if(hist.length>=25&&hist.slice(0,25).indexOf(0)<0)return "Sıfır uzun zamandır gelmedi…";
    return G2.pick(RL.idle);}
  /* ---- masa ---- */
  function boardHTML(){
    var port=matchMedia("(orientation:portrait)").matches,h="";
    function cell(s,txt,cls,ga){var t=spotTot(s),l=s.charAt(0)==="n"&&lit[+s.slice(1)];return '<button class="'+cls+(l?" lit":"")+'" data-sp="'+s+'" style="grid-area:'+ga+'">'+txt+(t?stack(t):"")+(l?'<span class="lx">×'+lit[+s.slice(1)]+'</span>':'')+(s==="n"+dolly?'<span class="dolly"></span>':'')+'</button>';}
    /* iç bahis noktası: sayının hücresine oturur, kenara/köşeye kayar. kd: sokak içinde +1/−1 (dış kenar), sd: sonraki/önceki sokak (sıfır tarafı) */
    function ins(){var o="";
      for(var n=1;n<=36;n++){var k=(n-1)%3,s=Math.floor((n-1)/3),ga=port?(s+2)+"/"+(k+3)+"/"+(s+3)+"/"+(k+4):(3-k)+"/"+(s+2)+"/"+(4-k)+"/"+(s+3);
        var hs=function(l,kd,sd){var sp="x"+l.join("-"),t=spotTot(sp),v=port?(sd>0?"S":(sd<0?"N":"")):(kd>0?"N":(kd<0?"S":"")),hz=port?(kd>0?"E":(kd<0?"W":"")):(sd>0?"E":(sd<0?"W":""));
          o+='<button class="hs" data-sp="'+sp+'" aria-label="'+esc(sName(sp))+'" style="grid-area:'+ga+';align-self:'+(v==="N"?"start":(v==="S"?"end":"center"))+';justify-self:'+(hz==="W"?"start":(hz==="E"?"end":"center"))+
            ';transform:translate('+(hz==="W"?"-50%":(hz==="E"?"50%":"0"))+','+(v==="N"?"-50%":(v==="S"?"50%":"0"))+')">'+(t?stack(t):"")+'</button>';};
        if(k<2)hs([n,n+1],1,0);if(s<11)hs([n,n+3],0,1);if(k<2&&s<11)hs([n,n+1,n+3,n+4],1,1);
        if(k===0){hs([n,n+1,n+2],-1,0);if(s<11)hs([n,n+1,n+2,n+3,n+4,n+5],-1,1);}
        if(s===0){hs([0,n],0,-1);if(n<3)hs(n===1?[0,1,2]:[0,2,3],1,-1);if(n===1)hs([0,1,2,3],-1,-1);}}
      return o;}
    if(port){ /* dikey masa: 3 sütun × 12 sıra */
      h+='<div class="rbd" id="rbd" style="grid-template-columns:2.2rem 2.2rem repeat(3,1fr);grid-template-rows:repeat(13,1.62rem)">';
      h+=cell("n0","0","g","1/3/2/6");
      for(var r=0;r<12;r++)for(var c=0;c<3;c++){var n=r*3+c+1;h+=cell("n"+n,n,rc(n),(r+2)+"/"+(c+3)+"/"+(r+3)+"/"+(c+4));}
      h+=ins();
      h+=cell("d1","1–12","o",  "2/2/6/3")+cell("d2","13–24","o","6/2/10/3")+cell("d3","25–36","o","10/2/14/3");
      h+=cell("lo","1–18","o","2/1/4/2")+cell("ev","Çift","o","4/1/6/2")+cell("rd","","o rd","6/1/8/2")+cell("bk","","o bk","8/1/10/2")+cell("od","Tek","o","10/1/12/2")+cell("hi","19–36","o","12/1/14/2");
      h+='</div><div class="rbd" style="grid-template-columns:4.4rem repeat(3,1fr);margin-top:2px">'+'<span></span>'+cell("c1","2:1","o","auto")+cell("c2","2:1","o","auto")+cell("c3","2:1","o","auto")+'</div>';
    }else{ /* yatay masa */
      h+='<div class="rbd" id="rbd" style="grid-template-columns:2.4rem repeat(12,1fr) 2.6rem;grid-template-rows:repeat(3,2.4rem) 2rem 2rem">';
      h+=cell("n0","0","g","1/1/4/2");
      for(var cc=0;cc<12;cc++)for(var rr=0;rr<3;rr++){var m=cc*3+(3-rr);h+=cell("n"+m,m,rc(m),(rr+1)+"/"+(cc+2)+"/"+(rr+2)+"/"+(cc+3));}
      h+=ins();
      h+=cell("c3","2:1","o","1/14/2/15")+cell("c2","2:1","o","2/14/3/15")+cell("c1","2:1","o","3/14/4/15");
      h+=cell("d1","1. 12’lik","o","4/2/5/6")+cell("d2","2. 12’lik","o","4/6/5/10")+cell("d3","3. 12’lik","o","4/10/5/14");
      h+=cell("lo","1–18","o","5/2/6/4")+cell("ev","Çift","o","5/4/6/6")+cell("rd","","o rd","5/6/6/8")+cell("bk","","o bk","5/8/6/10")+cell("od","Tek","o","5/10/6/12")+cell("hi","19–36","o","5/12/6/14");
      h+='</div>';
    }
    return h;
  }
  function histHTML(){return hist.slice(0,14).map(function(n){return '<i class="'+rc(n)+'">'+n+'</i>';}).join("");}
  function render(){
    var bx=$("#rbox");if(!bx)return;
    $("#rseats").innerHTML=CZ.seats(names,{sel:sel,bet:betOf,ready:ready});
    $("#rboard").innerHTML=boardHTML();$("#rhist").innerHTML=histHTML();
    $$("#rseats [data-seat]").forEach(function(b){b.onclick=function(){sel=+b.dataset.seat;render();};});
    $$("#rboard [data-sp]").forEach(function(b){b.onclick=function(){place(names[sel],b.dataset.sp,amt,true);};});
    phones();
  }
  function frame(){
    $("#gbody").innerHTML=CZ.table('<div class="rlay" id="rbox"><div class="rtop"><div class="rwheel"><canvas id="rcv" width="900" height="900"></canvas></div><div class="rside"><div class="rres" id="rres"></div><div class="rpay" id="rpay"></div><div class="rhist" id="rhist"></div><div id="rseats"></div><div id="rrack"></div></div></div>'+
      '<div class="rmain"><div id="rboard"></div><div class="rlim">Masa limiti: en az 5 ₺ · tek sayı 500 · ayırma 1.000 · sokak 1.500 · köşe 2.000 · altılı 3.000 · dış bahis 5.000 ₺</div><div class="g2ctl"><button class="b primary lg" id="spin">Çevir</button><button class="b" id="rundo">Geri al</button><button class="b" id="rrep">Tekrarla</button><button class="b" id="rclr">Temizle</button><button class="b" id="rmode">'+(mode==="l"?"Şimşek: açık":"Klasik rulet")+'</button><button class="b" id="rleave">Masadan kalk</button></div></div></div>',true);
    $("#rrack").innerHTML=CZ.rack(amt);
    $$("#rrack [data-amt]").forEach(function(b){b.onclick=function(){amt=+b.dataset.amt;save("klb.rlamt",amt);X.sfx&&G2.snd("chip",.6);$$("#rrack [data-amt]").forEach(function(x){x.classList.toggle("on",x===b);});};});
    $("#spin").onclick=function(){spin();};
    $("#rundo").onclick=function(){if(busy)return;var n=names[sel];for(var i=bets.length-1;i>=0;i--)if(bets[i].n===n){G2.pay(n,bets[i].a);bets.splice(i,1);G2.snd("chip",.5);break;}render();};
    $("#rclr").onclick=function(){if(busy)return;bets.forEach(function(b){G2.pay(b.n,b.a);});bets=[];ready={};tmr.stop();render();};
    $("#rrep").onclick=function(){if(busy||!prev.length)return;prev.forEach(function(b){place(b.n,b.s,b.a,false);});CZ.talk("Aynı bahisler tekrar masada.");};
    $("#rmode").onclick=function(){if(busy)return;mode=mode==="l"?"c":"l";save("klb.rlmode",mode);this.textContent=mode==="l"?"Şimşek: açık":"Klasik rulet";CZ.talk(mode==="l"?"Şimşek ruleti: tek sayılar 29 kat, şimşek çarparsa 500 kata kadar!":"Klasik Avrupa ruleti: tek sayı 35 kat.");};
    $("#rleave").onclick=function(){if(!busy)end();};
    wheel(0,null);render();
  }
  function place(n,s,a,screen){
    if((busy&&!late)||!n||!rValid(s))return false;
    /* masa limiti: oyuncunun bu yerdeki toplamı */
    var lim=RLIM[sCnt(s)]||RMIN,have=bets.filter(function(b){return b.n===n&&b.s===s;}).reduce(function(t,b){return t+b.a;},0);
    if(have+a>lim){toast("Masa limiti: "+sName(s)+" için en çok "+tl(lim)+".","warn");CZ.talk("Bu bahis yerinde masa limiti "+tl(lim)+".",false);return false;}
    if(G2.bal(n)<a)G2.need(n,a);
    if(G2.bal(n)<a){toast(n+": bakiye yetmiyor.","warn");return false;}
    G2.pay(n,-a);bets.push({n:n,s:s,a:a});delete ready[n];if(dolly>=0){dolly=-1;}
    G2.snd(R()<.5?"chip":"stack",.75);
    if(!tmr.run&&!busy)tmr.start();
    render();return true;
  }
  /* ---- çark çizimi: sabit gövde + dönen rotor ayrı katmanda, her karede yalnızca döndürülür ---- */
  var cv,cx,W=900,CXY=450,POCK=282;
  function wheel(ballA,ballR){
    cv=cv&&document.body.contains(cv)?cv:$("#rcv");if(!cv)return;cx=cx&&cx.canvas===cv?cx:cv.getContext("2d");var x=cx;
    var L=CZ.wheelLayers(function(){if(cv&&document.body.contains(cv))wheel(ballA,ballR);});
    x.clearRect(0,0,W,W);
    if(L.img){x.drawImage(L.base,0,0,W,W);x.save();x.translate(CXY,CXY);x.rotate(rot);x.drawImage(L.rotor,-CXY,-CXY,W,W);x.restore();
      if(ballR){var ix=CXY+Math.cos(ballA)*ballR,iy=CXY+Math.sin(ballA)*ballR,ish=ballR>300?8:4;var sg=x.createRadialGradient(ix+ish,iy+ish*1.2,2,ix+ish,iy+ish*1.2,19);sg.addColorStop(0,"rgba(0,0,0,.55)");sg.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=sg;x.beginPath();x.arc(ix+ish,iy+ish*1.2,19,0,7);x.fill();x.drawImage(L.ball,ix-16,iy-16,32,32);}
      return;}
    x.drawImage(L.base,0,0);
    x.save();x.translate(CXY,CXY);x.rotate(rot);x.drawImage(L.rotor,-CXY,-CXY);x.restore();
    if(ballR){var bx=CXY+Math.cos(ballA)*ballR,by=CXY+Math.sin(ballA)*ballR,sh=ballR>300?9:5;
      x.beginPath();x.ellipse(bx+sh*.7,by+sh,18,15,0,0,7);x.fillStyle="rgba(0,0,0,.5)";x.fill();
      var bg=x.createRadialGradient(bx-6,by-7,2,bx,by,18);bg.addColorStop(0,"#ffffff");bg.addColorStop(.35,"#f4f1ea");bg.addColorStop(.85,"#b9b4aa");bg.addColorStop(1,"#7d786f");
      x.beginPath();x.arc(bx,by,17,0,7);x.fillStyle=bg;x.fill();}
    x.drawImage(L.gloss,0,0);
  }
  /* ---- tur ---- */
  function spin(){
    if(busy)return;if(!bets.length){CZ.talk("Önce bahis: koltuğunu seç, fişini seç, masaya dokun.",false);toast("Önce bahis koyun.","warn");return;}
    busy=true;late=true;dolly=-1;tmr.stop();spinN++;var rpy=$("#rpay");if(rpy)rpy.innerHTML="";CZ.talk(G2.pick(RL.last));var rb0=$("#rboard");if(rb0)rb0.classList.add("late");
    /* sonuç ve şimşek: tohumlu zar */
    var res=Math.floor(rnd()*37);lit={};
    if(mode==="l")lit=rLight(rnd);
    var dur=4300+Math.floor(rnd()*900),laps=3+Math.floor(rnd()*2);
    phones();
    /* gerçek masa: top atılır, "son bahisler"; top yavaşlarken kurpiyer el sallar, bahisler kapanır. şimşek kapanıştan sonra çakar */
    later(closeBets,Math.round(dur*.4));
    var idx=RORD.indexOf(res),seg=2*Math.PI/37,start=rot,wheelEnd=start+(2+rnd())*2*Math.PI;
    POCK=WIMG["casino/wheel/rotor.webp"]&&WIMG["casino/wheel/rotor.webp"].naturalWidth?263:282;var t0=performance.now(),lastD=-1,lastTick=0,bounced=0;X.sfx("whoosh");X.sfx("rumble",dur/1000);
    later(function(){G2.snd("handle",.35);},120);
    function tick(t){
      if(!document.body.contains(cv)){busy=false;return;}
      var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,2.6);rot=start+(wheelEnd-start)*e;
      /* top: ters yönde döner, yavaşlar, içeri düşer, sekip cebe oturur */
      var pocketA=idx*seg+rot-Math.PI/2,ballA,ballR;
      if(p<.62){var bp=p/.62,be=bp+(1-bp)*bp*.6;ballA=-Math.PI/2-(laps*2*Math.PI+2.2)*be+0;ballR=382;
        var dn=Math.floor((-ballA)/(Math.PI/4));if(dn!==lastD&&t-lastTick>60){lastD=dn;lastTick=t;X.sfx("ball",Math.max(.2,1-bp));}}
      else{var q2=(p-.62)/.38,qe=1-Math.pow(1-q2,3);
        /* top rotora göre geri kayar ve sonuç cebine oturur (sıçrama/geri dönme yok): rotora göre fark (π/2–2,5π) yumuşakça sıfıra iner */
        if(tick.d0==null){var from=-Math.PI/2-(laps*2*Math.PI+2.2),d0=(from-pocketA)%(2*Math.PI);if(d0<0)d0+=2*Math.PI;tick.d0=d0<Math.PI/2?d0+2*Math.PI:d0;}
        ballA=pocketA+tick.d0*(1-qe);ballR=382-(382-POCK)*Math.min(1,q2*1.6);
        var bz=q2<.55?Math.abs(Math.sin(q2*22))*26*(1-q2/.55):0;ballR+=bz;
        if(q2<.55&&Math.sin(q2*22)>.95&&t-lastTick>120){lastTick=t;bounced++;X.sfx("diamond",1-q2);}
        if(q2>.62&&!tick.dr){tick.dr=1;X.sfx("drop");}}
      wheel(ballA,ballR);
      if(p<1)G2.raf(tick);else finish(res);
    }
    G2.raf(tick);
  }
  function closeBets(){
    if(!late)return;late=false;prev=bets.map(function(b){return {n:b.n,s:b.s,a:b.a};});
    var rb=$("#rboard");if(rb){rb.classList.remove("late");rb.classList.add("closed");}
    X.sfx("lock");G2.snd("handle",.45);CZ.talk(G2.pick(RL.close));phones();
    if(mode==="l")later(strike,850);
  }
  function strike(){
    var f=$("#rflash");if(!f){f=mk("div");f.id="rflash";document.body.appendChild(f);}f.classList.remove("go");void f.offsetWidth;f.classList.add("go");X.sfx("thunder");
    var ks=Object.keys(lit);CZ.talk("Şimşek çaktı! "+ks.map(function(k){return k+" × "+lit[k];}).join(", "),true);render();
  }
  function finish(res){var rbz=$("#rboard");if(rbz)rbz.classList.remove("closed","late");
    var k=rc(res),nm=res+(k==="g"?" · yeşil":(k==="r"?" · kırmızı":" · siyah"))+(res?(res%2?" · tek":" · çift"):"");
    hist.unshift(res);hist=hist.slice(0,40);save("klb.rlhist",hist);
    $("#rres").textContent=nm;
    var per={},big=null,near=false;
    bets.forEach(function(b){var m=rWin(b.s,res,mode,lit),ret=m?b.a*(m+1):0;per[b.n]=(per[b.n]||0)+ret-b.a;if(ret)G2.pay(b.n,ret);if(m>=29&&(!big||ret>big.r))big={n:b.n,r:ret,m:m};
      if(!m&&b.s.charAt(0)==="n"){var bi=RORD.indexOf(+b.s.slice(1)),ri=RORD.indexOf(res);if(Math.abs(bi-ri)===1||Math.abs(bi-ri)===36)near=true;}});
    G2.say(res+(k==="r"?", kırmızı":(k==="b"?", siyah":", sıfır")));
    /* kazanan her bahis: oyuncu, yer, bahis, oran, ödeme (bahis + kâr) */
    var pw={},pl=[];bets.forEach(function(b){var m=rWin(b.s,res,mode,lit);if(!m)return;var key=b.n+"|"+b.s,o=pw[key];if(!o){o=pw[key]={n:b.n,s:b.s,a:0,m:m};pl.push(o);}o.a+=b.a;});
    pl.sort(function(x,y){return y.a*(y.m+1)-x.a*(x.m+1);});
    var rp=$("#rpay");if(rp)rp.innerHTML=pl.slice(0,6).map(function(o){return '<span><b>'+esc(o.n)+'</b> · '+esc(sName(o.s))+' '+tl(o.a)+' × '+(o.s.charAt(0)==="n"&&mode==="l"?o.m:sRatio(o.s,mode).split(":")[0])+':1 → <em>'+tl(o.a*(o.m+1))+'</em></span>';}).join("")+(pl.length>6?'<span>+'+(pl.length-6)+' kazanan bahis daha</span>':'');
    var hit=$('#rboard [data-sp="n'+res+'"]');if(hit){hit.classList.add("hit");hit.insertAdjacentHTML("beforeend",'<span class="dolly drop"></span>');}dolly=res;
    later(function(){G2.snd("chip",.5);},380);
    /* süpürme ve ödeme: bahis yerindeki fişlere göre */
    var spot={};bets.forEach(function(b){var m=rWin(b.s,res,mode,lit);var o=spot[b.s]||(spot[b.s]={w:0,a:0});o.a+=b.a;if(m)o.w+=b.a*m;});bets=[];
    later(function(){var sw=0;Object.keys(spot).forEach(function(s){if(spot[s].w)return;var e=$('#rboard [data-sp="'+s+'"] .stk');if(e){e.classList.add("sw");sw++;}});
      if(sw){G2.snd("handle",.6);later(function(){G2.snd("chips",.45);},260);}},700);
    var payAt=950;Object.keys(spot).filter(function(s){return spot[s].w;}).forEach(function(s,i){later(function(){var c=$('#rboard [data-sp="'+s+'"]');if(!c)return;
      c.insertAdjacentHTML("beforeend",stack(spot[s].w).replace('class="stk"','class="stk pay"'));c.classList.add("paid");G2.snd("stack",.8);},payAt+i*200);});
    var nWin=Object.keys(spot).filter(function(s){return spot[s].w;}).length;
    later(function(){
      G2.snd("chips",.5);
      var any=false;names.forEach(function(n,i){if(per[n]==null)return;var d=per[n];if(d>0)any=true;CZ.flashSeat(i,d>0,(d>0?"+":"")+tl(d));});
      if(big){X.sfx(big.m>=100?"jackpot":"bigwin");if(big.m>=100)X.confetti();X.sfx("applause",big.m>=100?1:.6);later(function(){CZ.talk(big.n+" tek sayıdan "+tl(big.r)+" kazandı! "+(big.m>=100?"Şimşek çarpanı!":"Tam isabet!"));},700);}
      else if(any){X.sfx("coins");var w=Object.keys(per).sort(function(a,b){return per[b]-per[a];})[0];later(function(){CZ.talk(fill(G2.pick(RL.win),w));},700);}
      else{if(near)X.sfx("ooh");later(function(){CZ.talk(near?G2.pick(RL.near):G2.pick(RL.lose));},700);}
      lastRes={res:res,per:per};bets=[];ready={};lit={};
      later(function(){busy=false;late=false;var rb=$("#rboard");if(rb)rb.classList.remove("closed","late");render();if($("#rres"))CZ.talk(R()<.35?idleLine():G2.pick(RL.open),false);phones();},2300);
      phones();
    },payAt+nWin*200+250);
  }
  var lastRes=null;
  function end(){rlOut=null;bets.forEach(function(b){G2.pay(b.n,b.a);});bets=[];CZ.endTable("Rulet",names,gRulet);}
  /* ---- telefonlar ---- */
  G2.phoneGame("rulet");
  G2.ph.on("ramt",function(p,c){var v=+c.v;if(DEN.indexOf(v)>-1){pAmt[p.n]=v;phones();}});
  G2.ph.on("rbet",function(p,c){if(busy&&!late)return {ok:false,err:"Bahisler kapandı, bekle."};if(names.indexOf(p.n)<0)return {ok:false,err:"Masada değilsin."};var s=String(c.v||"");if(!rValid(s))return null;if(!place(p.n,s,pAmt[p.n]||10,false))return {ok:false,err:"Bahis alınmadı: masa limiti ya da bakiye."};return {ok:true};});
  G2.ph.on("rundo",function(p){if(busy)return null;for(var i=bets.length-1;i>=0;i--)if(bets[i].n===p.n){G2.pay(p.n,bets[i].a);bets.splice(i,1);break;}render();});
  G2.ph.on("rrdy",function(p){if(busy)return null;if(!betOf(p.n))return {ok:false,err:"Önce bahis koy."};ready[p.n]=1;render();checkReady();});
  var pAmt={};
  function checkReady(){var ph=names.filter(function(n){return CZ.phoneOf(n);});if(!ph.length)return;var all=ph.every(function(n){return ready[n]||!betOf(n);})&&ph.some(function(n){return ready[n];});
    if(all&&!busy){CZ.talk("Herkes hazır. Bahisler kapanıyor…");later(function(){if(!busy)spin();},1800);}}
  function phones(){
    names.forEach(function(n){var p=CZ.phoneOf(n);if(!p)return;
      var my=bets.filter(function(b){return b.n===n;}),a=pAmt[n]||10,u;
      if(busy&&!late){var res=lastRes&&lastRes.done;u={k:"Rulet",t:"Top dönüyor…",bal:G2.bal(n),s:"Bahisler kapandı. İyi şanslar!",list:my.map(function(b){return [sName(b.s),tl(b.a)];})};}
      else{
        var ch=function(s){return {l:OUT[s][0],k:"rbet",v:s,s:s==="rd"?"red":(s==="bk"?"blk":"")};};
        var cells=[{l:"0",k:"rbet",v:"n0",s:"grn"}];for(var i=1;i<=36;i++)cells.push({l:""+i,k:"rbet",v:"n"+i,s:rc(i)==="r"?"red":"blk"});
        u={k:"Şimşek Rulet · bahisler açık",bal:G2.bal(n),t:lastRes&&lastRes.per[n]!=null?("Son: "+lastRes.res+" · "+(lastRes.per[n]>=0?"+":"")+tl(lastRes.per[n])):"Fişini seç, bahsine dokun",
          rows:[DEN.slice(0,5).map(function(v){return {l:v+" ₺",k:"ramt",v:v,s:"chip",on:v===a};}),[ch("rd"),ch("bk")],[ch("od"),ch("ev")],[ch("lo"),ch("hi")],[ch("d1"),ch("d2"),ch("d3")]],
          grid:{cols:4,cells:cells.slice(0,1).concat(cells.slice(1))},
          list:my.map(function(b){return [sName(b.s),tl(b.a)];}),note:mode==="l"?"Şimşek açık: tek sayı 29 kat, şimşek çarparsa 50–500 kat.":"Tek sayı 35 kat, 12’lik ve kolon 2 kat, diğerleri 1 kat."};
        u.rows.push([{l:"Geri al",k:"rundo"},{l:ready[n]?"Hazırsın ✓":"Hazırım ✓",k:"rrdy",s:"ok",dis:!my.length||!!ready[n]}]);
      }
      G2.ph.priv(p.id,{ui:u});});
    G2.ph.set({type:"msg",title:"Şimşek Rulet",k:"Rulet",text:busy&&!late?"Top dönüyor…":"Bahisler açık",sub:"Bahislerini telefondan koy."});
  }
  CZ.out(function(){bets.forEach(function(b){G2.pay(b.n,b.a);});bets=[];});
  G2.amb(true);
  G2.splash("Kafkas Kumarhanesi","Şimşek Rulet",mode==="l"?"Tek sayıya şimşek çakarsa 500 kata kadar.":"Klasik Avrupa ruleti.",function(){},1900);
  frame();CZ.talk(G2.pick(RL.open));
}

/* ---- masadan kalkış: kasa özeti ---- */
CZ.endTable=function(game,names,again){rlOut=null;
  G2.amb(false);
  var teams=names.map(function(n){return {n:n,s:G2.bal(n),m:[n]};});
  X.showWinner2(teams,again,{k:game+" · kasa kapandı",unit:"₺",fmt:tl,noResult:true});
  var r=teams.slice().sort(function(a,b){return b.s-a.s;});if(r.length>1&&r[0].s>r[1].s&&X.onResult)X.onResult(game,[r[0].n],r[0].n+" · "+tl(r[0].s));
};

/* =====================================================================
   BLACKJACK
   ===================================================================== */
var SUITS=["♠","♥","♦","♣"],RANKS=["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
function cardHTML(c,back,flip){var dl=c&&c.nw&&Date.now()-c.nw<350?" dl":"";if(back)return '<span class="pk bk'+dl+'"><i></i></span>';var r=c.s==="♥"||c.s==="♦";
  return '<span class="pk'+dl+(r?" r":"")+(flip?" fl":"")+(CZ.deckOK?" im k-"+c.r+({"♠":"S","♥":"H","♦":"D","♣":"C"}[c.s]):"")+'"><span class="ci">'+c.r+'<i>'+c.s+'</i></span><span class="ce">'+c.s+'</span><span class="ci ft">'+c.r+'<i>'+c.s+'</i></span></span>';}
CZ.cardHTML=cardHTML;
function hv(h){var t=0,a=0;h.forEach(function(c){if(c.r==="A"){a++;t+=11;}else if(/[JQK]|10/.test(c.r))t+=10;else t+=+c.r;});while(t>21&&a){t-=10;a--;}return {t:t,soft:a>0};}
function cv10(c){return c.r==="A"?11:(/[JQK]|10/.test(c.r)?10:+c.r);}
/* tek elin kârı (bahis masada): blackjack 3:2 (yarım fiş yukarı yuvarlanır), kasa blackjack'i her eli alır, iki blackjack berabere.
   Bölünmüş elde 21 blackjack sayılmaz (1:1). Battı → kasa 21'i geçse de kaybeder. */
function bjNet(c,bet,split,dc){var v=hv(c).t,bj=c.length===2&&v===21&&!split,dvv=hv(dc).t,dbj=dc.length===2&&dvv===21;
  if(v>21)return -bet;if(bj&&!dbj)return Math.ceil(bet*1.5);if(dbj)return bj?0:-bet;if(dvv>21||v>dvv)return bet;return v===dvv?0:-bet;}
CZ.bj={hv:hv,net:bjNet,cv10:cv10}; /* test için */
var BJMAX=2500; /* masa limiti: koltuk başına en çok */
CZ.shoe=function(rnd,decks){var s={c:[],cut:0};s.fill=function(){s.c=[];for(var d=0;d<decks;d++)SUITS.forEach(function(su){RANKS.forEach(function(r){s.c.push({r:r,s:su});});});
    for(var i=s.c.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1)),t=s.c[i];s.c[i]=s.c[j];s.c[j]=t;}s.cut=Math.floor(s.c.length*(.22+rnd()*.08));};
  s.draw=function(){var c=s.c.pop();if(c)c.nw=Date.now();return c;};s.low=function(){return s.c.length<=s.cut;};s.fill();return s;};
var BL={
  open:["Bahislerinizi alalım.","Masa açık, buyurun.","Yeni el, yeni şans. Bahisler?","Kartlar hazır, bahisleri bekliyorum."],
  turn:["{n}, kart mı, dur mu?","{n}, sıra sizde.","{n}, kararınız?","Buyurun {n}."],
  bj:["Blackjack! Tebrikler {n}.","{n}, doğal yirmi bir! Bir buçuk kat.","İşte bu! {n} blackjack yaptı."],
  bust:["{n} battı.","Yirmi biri geçti, üzgünüm {n}.","Fazla geldi {n}."],
  dealer:["Kasa açıyor…","Gizli kart geliyor…","Kasanın kartı…"],
  dbust:["Kasa battı! Masada kalan herkes kazandı.","Kasa yirmi biri geçti! Ödemeler geliyor."],
  shuf:["Kartları karıştırıyorum, bir dakika.","Yeni desteler, yeni şans. Karıştırıyorum."]};
function gBJ(){
  if(CZ.need(gBJ,1))return;
  document.body.classList.add("g2casino");
  var rnd=CZ.rng(),names=CZ.players(7),shoe=CZ.shoe(rnd,6),amt=load("klb.bjamt",20),sel=0,phase="bet",dealer=[],hole=true,turn=-1,P={},ready={},tmr;
  if(DEN.indexOf(amt)<0)amt=20;
  names.forEach(function(n){P[n]={bet:0,side:0,hands:[],hi:0,ins:0,res:""};});
  tmr=CZ.timer({sec:25,close:function(){deal();}});
  function seatHTML(n,i){
    var p=P[n],act=phase==="play"&&order[turn]===n,h='<div class="bjs'+(act?" act":"")+(phase==="bet"&&sel===i?" sel":"")+'" data-seat="'+i+'" style="--dy:'+(Math.sin(Math.PI*(i+.5)/names.length)*2.4).toFixed(2)+'rem"><div class="nm">'+esc(n)+(CZ.phoneOf(n)?' <span style="color:#5fb37a;font-size:.7rem">●</span>':'')+'</div><div class="mn">'+tl(G2.bal(n))+'</div>';
    if(p.hands.length){h+='<div class="hd'+(p.hands.length>1?" sp":"")+'">'+p.hands.map(function(hd,k){var v=hv(hd.c);return '<div class="'+(k===p.hi&&act?"cur":"")+'">'+hd.c.map(function(c){return cardHTML(c);}).join("")+'<div><span class="tt">'+(v.soft&&v.t<21?(v.t-10)+"/":"")+v.t+'</span> '+(hd.bet?'<small style="color:#e9cf8f">'+tl(hd.bet)+'</small>':'')+'</div>'+(hd.res?'<div class="rs '+hd.rc+'">'+esc(hd.res)+'</div>':'')+'</div>';}).join("")+'</div>';}
    else h+='<div class="hd bet">'+(p.bet?stack(p.bet).replace('class="stk"','class="stk" style="position:relative;left:auto;top:auto;transform:none;display:inline-block;margin:1.4rem auto 0"'):'<span style="color:rgba(255,255,255,.35);font-size:.8rem">'+(phase==="bet"?"bahis yok":"")+'</span>')+(p.side?'<div style="font-size:.65rem;color:#ffb9c0">Çift bahsi '+tl(p.side)+'</div>':'')+'</div>';
    return h+'</div>';
  }
  var order=[];
  function render(){
    if(!$("#bjt"))return;
    $("#bjdl").innerHTML=dealer.map(function(c,i){return cardHTML(c,hole&&i===1,!hole&&i===1&&render.flipNow);}).join("")||'';
    var dv=hv(hole?dealer.slice(0,1):dealer);$("#bjdv").textContent=dealer.length?(hole?dv.t+" + ?":(dv.soft&&dv.t<21?(dv.t-10)+"/":"")+dv.t):"";
    $("#bjss").innerHTML=names.map(seatHTML).join("");
    $$("#bjss [data-seat]").forEach(function(b){b.onclick=function(){if(phase==="bet"){sel=+b.dataset.seat;render();}};});
    var c=$("#bjc"),h="";
    if(phase==="bet")h='<button class="b primary lg" id="bjdeal">Kartları dağıt</button><button class="b" id="bjbet">'+esc(names[sel])+': '+tl(amt)+' bahis</button><button class="b" id="bjside">Çift bahsi +'+tl(amt)+'</button><button class="b" id="bjclr">Bahsi kaldır</button><button class="b" id="bjleave">Masadan kalk</button>';
    else if(phase==="ins")h='<span class="turnlab" style="width:100%;text-align:center">Kasa As gösteriyor: sigorta ister misiniz?</span>'+order.filter(function(n){return P[n].hands.length&&!P[n].insd;}).map(function(n){var h0=P[n].hands[0];return '<button class="b" data-ins="'+esc(n)+'">'+esc(n)+(hv(h0.c).t===21?': eşit para (blackjack 1:1 öder)':': sigorta '+tl(Math.floor(h0.bet/2)))+'</button>';}).join("")+'<button class="b primary" id="bjinsok">Devam</button>';
    else if(phase==="play"&&turn>=0){var n=order[turn],p=P[n],hd=p.hands[p.hi],can2=hd.c.length===2;
      h='<button class="b ok lg" id="bjhit">Kart</button><button class="b ox lg" id="bjstand">Dur</button>'+(can2&&G2.bal(n)>=hd.bet?'<button class="b lg" id="bjdbl">İkiye katla</button>':'')+(can2&&cv10(hd.c[0])===cv10(hd.c[1])&&p.hands.length<2&&G2.bal(n)>=hd.bet?'<button class="b lg" id="bjsplit">Böl</button>':'')+(can2&&p.hands.length===1?'<button class="b" id="bjsur">Teslim (yarısı geri)</button>':'');}
    else if(phase==="done")h='<button class="b primary lg" id="bjnew">Yeni el</button><button class="b" id="bjleave">Masadan kalk</button>';
    c.innerHTML=h;bind();phones();
  }
  function bind(){
    var e;
    if((e=$("#bjdeal")))e.onclick=deal;
    if((e=$("#bjbet")))e.onclick=function(){bet(names[sel],amt);};
    if((e=$("#bjside")))e.onclick=function(){side(names[sel],amt);};
    if((e=$("#bjclr")))e.onclick=function(){var n=names[sel];G2.pay(n,P[n].bet+P[n].side);P[n].bet=0;P[n].side=0;render();};
    if((e=$("#bjleave")))e.onclick=function(){if(phase==="bet")names.forEach(function(n){G2.pay(n,P[n].bet+P[n].side);P[n].bet=P[n].side=0;});CZ.endTable("Blackjack",names,gBJ);};
    if((e=$("#bjnew")))e.onclick=newHand;
    if((e=$("#bjhit")))e.onclick=function(){act("hit");};
    if((e=$("#bjstand")))e.onclick=function(){act("stand");};
    if((e=$("#bjdbl")))e.onclick=function(){act("dbl");};
    if((e=$("#bjsplit")))e.onclick=function(){act("split");};
    if((e=$("#bjsur")))e.onclick=function(){act("sur");};
    $$("#bjc [data-ins]").forEach(function(b){b.onclick=function(){ins(b.dataset.ins);};});
    if((e=$("#bjinsok")))e.onclick=afterIns;
  }
  function bet(n,a){if(phase!=="bet")return;if(P[n].bet+a>BJMAX){toast("Masa limiti: koltuk başına en çok "+tl(BJMAX)+".","warn");return;}if(G2.bal(n)<a)G2.need(n,a);G2.pay(n,-a);P[n].bet+=a;delete ready[n];G2.snd("stack",.7);if(!tmr.run)tmr.start();render();}
  function side(n,a){if(phase!=="bet")return;if(!P[n].bet){toast("Önce ana bahis.","warn");return;}if(G2.bal(n)<a)G2.need(n,a);G2.pay(n,-a);P[n].side+=a;G2.snd("chip",.7);render();}
  function deal(){
    if(phase!=="bet")return;order=names.filter(function(n){return P[n].bet>0;});
    if(!order.length){toast("En az bir bahis gerekli.","warn");CZ.talk("Bahis olmadan kart dağıtamam.",false);return;}
    tmr.stop();
    if(shoe.low()){CZ.talk(G2.pick(BL.shuf));G2.snd("shuffle",.8);shoe.fill();later(dealNow,2600);phase="shuf";return;}
    dealNow();
  }
  function dealNow(){
    phase="deal";dealer=[];hole=true;order.forEach(function(n){P[n].hands=[{c:[],bet:P[n].bet,done:false,res:""}];P[n].hi=0;P[n].ins=0;P[n].insN=0;P[n].insd=false;});
    var seq=[];for(var r=0;r<2;r++){order.forEach(function(n){seq.push(n);});seq.push("#");}
    var k=0;CZ.talk("Kartlar geliyor.",false);
    (function one(){if(k>=seq.length){afterDeal();return;}var w=seq[k++],c=shoe.draw();if(w==="#")dealer.push(c);else P[w].hands[0].c.push(c);G2.snd(R()<.5?"slide":"card",.7);render();later(one,380);})();
  }
  function afterDeal(){
    /* çift bahsi (mükemmel çift) */
    order.forEach(function(n){var p=P[n];if(!p.side)return;var a=p.hands[0].c[0],b=p.hands[0].c[1],m=0,nm="";
      if(a.r===b.r){if(a.s===b.s){m=25;nm="Mükemmel çift";}else if((a.s==="♥"||a.s==="♦")===(b.s==="♥"||b.s==="♦")){m=12;nm="Renkli çift";}else{m=6;nm="Karışık çift";}}
      if(m){G2.pay(n,p.side*(m+1));toast(n+": "+nm+"! +"+tl(p.side*m));X.sfx("bigwin");}p.side=0;});
    if(dealer[0].r==="A"&&order.some(function(n){return G2.bal(n)>0;})){phase="ins";CZ.talk("Kasa As gösteriyor. Sigorta ister misiniz?");render();later(function(){if(phase==="ins")afterIns();},15000);return;}
    afterIns();
  }
  function ins(n){var p=P[n];if(phase!=="ins"||p.insd)return;var a=Math.floor(p.hands[0].bet/2);if(G2.bal(n)<a)return;G2.pay(n,-a);p.ins=a;p.insd=true;G2.snd("chip",.6);render();}
  function afterIns(){
    if(phase!=="ins"&&phase!=="deal")return;
    var dv=hv(dealer);
    if(dealer[0].r==="A"||cv10(dealer[0])===10){ /* kasa gizli karta bakar */
      if(dv.t===21&&dealer.length===2){hole=false;render.flipNow=true;render();render.flipNow=false;CZ.talk("Kasa blackjack.");X.sfx("sting");
        order.forEach(function(n){var p=P[n];if(p.ins){G2.pay(n,p.ins*3);p.insN=p.ins*2;}});settle();return;}
      var hadIns=false;order.forEach(function(n){var p=P[n];if(p.ins){p.insN=-p.ins;hadIns=true;}p.ins=0;});
      if(dealer[0].r==="A")CZ.talk(hadIns?"Kasada blackjack yok. Sigortalar kasaya, oyun devam.":"Kasada blackjack yok, oyun devam.",false);
    }
    phase="play";turn=-1;nextTurn();
  }
  function nextTurn(){
    turn++;
    while(turn<order.length){var p=P[order[turn]],hd=p.hands[p.hi],v=hv(hd.c);
      if(hd.c.length===2&&v.t===21&&p.hands.length===1){hd.done=true;hd.res="Blackjack!";hd.rc="w";CZ.talk(fill(G2.pick(BL.bj),order[turn]));X.sfx("sting");turn++;continue;}
      break;}
    if(turn>=order.length){dealerPlay();return;}
    var n=order[turn];CZ.talk(fill(G2.pick(BL.turn),n));render();
  }
  function act(a){
    if(phase!=="play"||turn<0)return;var n=order[turn],p=P[n],hd=p.hands[p.hi];
    if(a==="hit"){hd.c.push(shoe.draw());G2.snd("card",.7);var v=hv(hd.c).t;if(v>21){hd.done=true;hd.res="Battı";hd.rc="l";CZ.talk(fill(G2.pick(BL.bust),n));X.sfx("bust");return advance();}if(v===21){hd.done=true;return advance();}render();}
    else if(a==="stand"){hd.done=true;advance();}
    else if(a==="dbl"){if(hd.c.length!==2||G2.bal(n)<hd.bet)return;G2.pay(n,-hd.bet);hd.bet*=2;G2.snd("stack",.7);hd.c.push(shoe.draw());later(function(){G2.snd("card",.7);},150);var v2=hv(hd.c).t;if(v2>21){hd.res="Battı";hd.rc="l";X.sfx("bust");}hd.done=true;CZ.talk(n+" ikiye katladı.");advance();}
    else if(a==="split"){if(hd.c.length!==2||p.hands.length>1||G2.bal(n)<hd.bet)return;G2.pay(n,-hd.bet);var c2=hd.c.pop(),aces=hd.c[0].r==="A";
      p.hands.push({c:[c2],bet:hd.bet,done:false,res:""});hd.c.push(shoe.draw());p.hands[1].c.push(shoe.draw());G2.snd("slide",.7);CZ.talk(n+" böldü.");
      if(aces){p.hands.forEach(function(h){h.done=true;});CZ.talk("Bölünmüş aslara birer kart.",false);return advance();}
      if(hv(hd.c).t===21){hd.done=true;return advance();}render();}
    else if(a==="sur"){if(hd.c.length!==2||p.hands.length>1)return;var back=Math.floor(hd.bet/2);G2.pay(n,back);hd.sur=hd.bet-back;hd.bet=0;hd.done=true;hd.res="Teslim −"+tl(hd.sur);hd.rc="p";CZ.talk(n+" teslim oldu, bahsin yarısı geri.",false);advance();}
  }
  function advance(){var p=P[order[turn]];while(p.hi<p.hands.length-1){p.hi++;var h2=p.hands[p.hi];if(!h2.done&&hv(h2.c).t<21){render();return;}h2.done=true;}nextTurn();}
  function dealerPlay(){
    phase="dealer";turn=-1;hole=false;CZ.talk(G2.pick(BL.dealer),false);render.flipNow=true;render();render.flipNow=false;G2.snd("card",.8);
    var live=order.some(function(n){return P[n].hands.some(function(h){return hv(h.c).t<=21&&h.bet>0&&h.res!=="Blackjack!";});});
    (function step(){var v=hv(dealer);if(live&&v.t<17){later(function(){dealer.push(shoe.draw());G2.snd("card",.8);render();step();},900);}else later(settle,800);})();
  }
  function settle(){
    hole=false;var dv=hv(dealer).t,dbj=dv===21&&dealer.length===2,anyW=false,dbust=dv>21;
    if(dbust){CZ.talk(G2.pick(BL.dbust));}
    order.forEach(function(n,i){var p=P[n],net=0;
      p.hands.forEach(function(hd){if(hd.sur){net-=hd.sur;return;}if(!hd.bet)return;var v=hv(hd.c).t,bj=hd.c.length===2&&v===21&&p.hands.length===1,d=bjNet(hd.c,hd.bet,p.hands.length>1,dealer);
        if(v>21){hd.res="Battı";hd.rc="l";}
        else if(bj&&d>0){hd.res="Blackjack 3:2 · +"+tl(d);hd.rc="w";}
        else if(dbj&&d<0){hd.res="Kasa blackjack";hd.rc="l";}
        else if(d>0){hd.res="Kazandı 1:1 · +"+tl(d);hd.rc="w";}
        else if(d===0){hd.res=bj?"Berabere (iki blackjack)":"Berabere · bahis geri";hd.rc="p";}
        else{hd.res="Kaybetti";hd.rc="l";}
        if(d>=0)G2.pay(n,hd.bet+d);net+=d;});
      net+=p.insN||0;p.net=net;if(net>0)anyW=true;});
    phase="done";render();
    later(function(){G2.snd("chips",.6);if(anyW)X.sfx("coins");
      var seats=$$("#bjss [data-seat]");order.forEach(function(n){var i=names.indexOf(n),s=seats[i];if(s&&P[n].net)G2.fly(s,(P[n].net>0?"+":"")+tl(P[n].net),P[n].net>0?"":"neg");});
      var best=order.slice().sort(function(a,b){return P[b].net-P[a].net;})[0];if(!dbust)CZ.talk((dbj?"":"Kasa "+dv+". ")+(best&&P[best].net>0?fill(G2.pick(["Tebrikler {n}.","{n} masayı güldürdü.","{n}, güzel el!"]),best):G2.pick(["Kasa bu eli aldı. Yeni el?","Kasa kazandı, şans döner.","Bir el daha, belki şimdi."])));
      if(shoe.low())later(function(){CZ.talk("Kesme kartı çıktı: bu elden sonra kartlar karıştırılacak.",false);},1800);
      later(function(){if(phase==="done"&&$("#bjt"))newHand();},5200);},700);
  }
  function newHand(){if(phase!=="done")return;phase="bet";dealer=[];hole=true;turn=-1;ready={};names.forEach(function(n){var p=P[n];var last=p.hands.length?p.bet:0; /* ana bahis (ikiye katlanmış hali değil) */p.hands=[];p.res="";p.bet=0;p.side=0;p.last=last;});
    /* tekrar bahis: telefonlu/telefonsuz herkes son bahsini korur (kasa yetiyorsa) */
    names.forEach(function(n){var p=P[n];if(p.last&&p.auto!==false&&G2.bal(n)>=p.last){G2.pay(n,-p.last);p.bet=p.last;}});
    CZ.talk(names.some(function(n){return P[n].bet;})?G2.pick(["Bahisler yerinde. Kartları dağıtayım mı?","Aynı bahislerle devam? Dağıt’a dokunun."]):G2.pick(BL.open));render();}
  /* ---- telefonlar ---- */
  G2.phoneGame("bj");var pAmt={};
  G2.ph.on("bamt",function(p,c){var v=+c.v;if(DEN.indexOf(v)>-1)pAmt[p.n]=v;phones();});
  G2.ph.on("bbet",function(p){if(phase!=="bet"||!P[p.n])return {ok:false,err:"Şu an bahis alınmıyor."};bet(p.n,pAmt[p.n]||20);});
  G2.ph.on("bside",function(p){if(phase!=="bet"||!P[p.n])return null;side(p.n,pAmt[p.n]||20);});
  G2.ph.on("bclr",function(p){if(phase!=="bet"||!P[p.n])return null;G2.pay(p.n,P[p.n].bet+P[p.n].side);P[p.n].bet=P[p.n].side=0;render();});
  G2.ph.on("brdy",function(p){if(phase!=="bet"||!P[p.n]||!P[p.n].bet)return {ok:false,err:"Önce bahis koy."};ready[p.n]=1;render();
    var ph=names.filter(function(n){return CZ.phoneOf(n)&&P[n].bet;});if(ph.length&&ph.every(function(n){return ready[n];})){CZ.talk("Herkes hazır, kartlar geliyor.");later(deal,1200);}});
  G2.ph.on("bact",function(p,c){if(phase==="ins"&&c.v==="ins"){ins(p.n);return;}if(phase!=="play"||order[turn]!==p.n)return {ok:false,err:"Sıra sende değil."};act(String(c.v));});
  function phones(){
    names.forEach(function(n){var ph=CZ.phoneOf(n);if(!ph)return;var p=P[n],u={k:"Blackjack",bal:G2.bal(n)},a=pAmt[n]||20;
      var dc=dealer.length?dealer.map(function(c,i){return hole&&i===1?{b:1}:{r:c.r,s:c.s};}):null;
      if(phase==="bet"){u.t=p.bet?"Bahsin: "+tl(p.bet):"Bahsini koy";u.rows=[DEN.slice(0,5).map(function(v){return {l:v+" ₺",k:"bamt",v:v,s:"chip",on:v===a};}),[{l:"Bahis +"+a+" ₺",k:"bbet",s:"p"},{l:"Çift bahsi +"+a+" ₺",k:"bside",dis:!p.bet}],[{l:"Kaldır",k:"bclr"},{l:ready[n]?"Hazırsın ✓":"Hazırım ✓",k:"brdy",s:"ok",dis:!p.bet||!!ready[n]}]];u.note="Çift bahsi: ilk iki kartın çift gelirse 6–25 kat.";if(p.net!=null)u.s=p.net>0?"Son el: +"+tl(p.net):(p.net<0?"Son el: "+tl(p.net):"Son el: berabere");}
      else{var hd=p.hands[p.hi]||p.hands[0];u.cards=hd?hd.c.map(function(c){return {r:c.r,s:c.s};}):null;u.big=hd?(hd.res||hv(hd.c).t):"";u.bc=hd&&hd.rc==="w"?"ok":(hd&&hd.rc==="l"?"no":"");
        u.t=dc?("Kasa: "+dealer.map(function(c,i){return hole&&i===1?"?":c.r+c.s;}).join(" ")):"";
        if(phase==="ins"&&p.hands.length&&!p.insd)u.rows=[[{l:hv(p.hands[0].c).t===21?"Eşit para al (1:1)":"Sigorta al ("+tl(Math.floor(p.hands[0].bet/2))+")",k:"bact",v:"ins",s:"p"}]];
        if(phase==="play"&&order[turn]===n){var can2=hd.c.length===2;u.buzz="t"+turn+"h"+p.hi+"c"+hd.c.length;u.s="Sıra sende!";
          u.rows=[[{l:"Kart",k:"bact",v:"hit",s:"ok"},{l:"Dur",k:"bact",v:"stand",s:"no"}],[{l:"İkiye katla",k:"bact",v:"dbl",dis:!can2||G2.bal(n)<hd.bet},{l:"Böl",k:"bact",v:"split",dis:!(can2&&cv10(hd.c[0])===cv10(hd.c[1])&&p.hands.length<2&&G2.bal(n)>=hd.bet)}],[{l:"Teslim (yarısı geri)",k:"bact",v:"sur",dis:!(can2&&p.hands.length===1)}]];}
        else if(phase==="play")u.s=order[turn]?("Sıra: "+order[turn]):"";
        if(phase==="done")u.s=p.net>0?"Kazandın: +"+tl(p.net):(p.net<0?"Kaybettin: "+tl(p.net):"Berabere");}
      G2.ph.priv(ph.id,{ui:u});});
    G2.ph.set({type:"msg",title:"Blackjack",k:"Blackjack",text:phase==="bet"?"Bahisler açık":"El oynanıyor",sub:"Kartların telefonunda."});
  }
  G2.amb(true);
  $("#gbody").innerHTML=CZ.table('<div class="bjt" id="bjt"><span class="shoe"></span><div class="bjd"><div class="lb">Kasa</div><div id="bjdl" style="min-height:5.6rem;margin-top:.3rem"></div><div><span class="tt" id="bjdv" style="display:inline-block;padding:.1rem .6rem;border-radius:999px;background:rgba(0,0,0,.6);font-weight:800"></span></div></div>'+
    '<svg class="bjarc2" viewBox="0 0 600 112" aria-label="Blackjack 3’e 2 öder. Kasa tüm 17’lerde durur. Sigorta 2’ye 1."><path id="bjA1" d="M40,14 Q300,104 560,14" fill="none"/><path id="bjA2" d="M70,62 Q300,146 530,62" fill="none"/><path d="M20,34 Q300,128 580,34" fill="none" stroke="rgba(236,206,150,.55)" stroke-width="2"/><path d="M20,40 Q300,134 580,40" fill="none" stroke="rgba(236,206,150,.3)" stroke-width="1"/><text font-family="Georgia,serif" font-size="25" font-weight="700" fill="rgba(246,222,165,.88)" letter-spacing="5"><textPath href="#bjA1" startOffset="50%" text-anchor="middle">BLACKJACK 3’E 2 ÖDER</textPath></text><text font-family="Georgia,serif" font-style="italic" font-size="17" fill="rgba(246,222,165,.7)" letter-spacing="2"><textPath href="#bjA2" startOffset="50%" text-anchor="middle">Kasa tüm 17’lerde durur · Sigorta 2’ye 1 öder</textPath></text></svg><div class="bjss" id="bjss"></div>'+CZ.rack(amt).replace('class="rack"','class="rack" id="bjrack"')+'<div class="g2ctl" id="bjc"></div></div>',true);
  $$("#bjrack [data-amt]").forEach(function(b){b.onclick=function(){amt=+b.dataset.amt;save("klb.bjamt",amt);G2.snd("chip",.6);$$("#bjrack [data-amt]").forEach(function(x){x.classList.toggle("on",x===b);});render();};});
  G2.splash("Kafkas Kumarhanesi","Blackjack","Kasa 17’de durur. Blackjack 3’e 2 öder.",null,1900);
  CZ.out(function(){if(phase==="done")return;names.forEach(function(n){var p=P[n],a=p.side+(phase==="ins"?p.ins:0);if(p.hands.length)p.hands.forEach(function(h){if(h.rc!=="l")a+=h.bet;});else a+=p.bet;if(a)G2.pay(n,a);p.bet=p.side=p.ins=0;p.hands=[];});});CZ.talk(G2.pick(BL.open));render();
}

/* ---------- kayıt ---------- */
X.GAMEFN.rulet=gRulet;X.GAMEFN.bj=gBJ;
function setG(id,nm,ic){var g=X.GAMES.filter(function(x){return x.id===id;})[0];if(g){g.nm=nm;if(ic)g.ic=ic;g.tag="";}}
setG("rulet","Şimşek Rulet");setG("bj","Blackjack");
var H=G2.H2;
H.rulet={tags:["2–10 kişi","Sahte ₺","Telefonla da"],steps:["Koltuğuna dokun, fişini seç (5–500 ₺), masada sayıya ya da renge dokun. Sayıların arasındaki <b>noktalar</b> iç bahistir: çizgide ayırma (2 sayı, 17 kat), köşede köşe (4 sayı, 8 kat), dış kenarda sokak (3 sayı, 11 kat) ve altılı (6 sayı, 5 kat).","Telefonu olan bahsini telefondan koyar ve <b>Hazırım</b>’a basar. Herkes hazır olunca top atılır; ilk bahisten 30 sn sonra da atılır. Top dönerken kısa bir süre daha bahis alınır, sonra <b>bahisler kapanır</b>.","Klasik: tek sayı 35 kat. <b>Şimşek</b> açıkken tek sayı 29 kat öder ama şimşek çarpan sayı 50–500 kat öder (diğer bahisler aynı).","Kırmızı/siyah, tek/çift, 1–18/19–36: 1 kat · 12’lik ve kolon: 2 kat · sıfır gelirse dış bahisler kaybeder. Tek sıfırlı Avrupa çarkı: kasa payı %2,7."],tip:"Masa limiti: en az 5 ₺; tek sayıda 500, dış bahiste 5.000 ₺’ye kadar. Herkes 1.000 ₺ ile başlar; biten kasadan veresiye alır."};
H.bj={tags:["1–7 kişi","Sahte ₺","Telefonla da"],steps:["Koltuğunu seç, fişini seç, <b>bahis</b>’e dokun. Telefonlu oyuncu kendi telefonundan oynar.","Amaç 21’i geçmeden kasadan yüksek olmak. Sırası gelen <b>Kart</b> ya da <b>Dur</b> der. 6 deste çeşkiden oynanır; kesme kartı çıkınca karıştırılır.","İlk iki kartla <b>İkiye katla</b> (bölünen elde de); aynı değerde iki kartla bir kez <b>Böl</b> (bölünen aslara birer kart). İlk iki kart 21 ise Blackjack: 3’e 2. İlk iki kartta <b>Teslim</b>: bahsin yarısı geri.","Kasa tüm 17’lerde durur. Kasa As gösterirse sigorta (2’ye 1) sorulur; blackjack’in varsa <b>eşit para</b> (1’e 1) alabilirsin. Eşitlikte bahis geri."],tip:"Çift bahsi: ilk iki kartın çift gelirse 6, 12 ya da 25 kat. Koltuk başına en çok 2.500 ₺."};
X.GAMES.forEach(function(g){if(g.id==="rulet"||g.id==="bj")g.gd=G2.META[g.id].gd;});
X.renderGames();
})();
