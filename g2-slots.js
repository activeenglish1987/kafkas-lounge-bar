/* Kafkas Lounge Bar — Kumarhane 2: Kafkas Slot, Zar, Para Çarkı, Büyük mü Küçük mü.
   Hepsi sahte ₺ ile; sonuçlar oyun başında alınan tohumla üretilir. */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2,CZ=G2&&G2.cz;if(!CZ)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,toast=X.toast;
var R=Math.random,tl=G2.tl,later=G2.later,DEN=CZ.DEN;

var css=mk("style");css.textContent=[
/* ortak bahis masası */
".btl{display:grid;grid-template-columns:1fr;gap:.8rem;align-items:start}",
"@media (orientation:landscape) and (min-width:800px){.btl{grid-template-columns:minmax(0,.95fr) minmax(0,1.25fr)}}",
".bstage{display:flex;flex-direction:column;align-items:center;gap:.5rem}",
".bbd{display:grid;gap:3px;margin:.3rem auto 0;max-width:42rem}",
".bbd button{position:relative;min-height:3rem;border-radius:.45rem;border:1px solid rgba(243,217,160,.5);background:rgba(0,0,0,.22);color:#fff4dc;font:700 .95rem Inter,sans-serif;cursor:pointer;padding:.25rem .2rem;line-height:1.15}",
".bbd button small{display:block;font-weight:500;font-size:.62rem;color:#e9cf8f;letter-spacing:.03em}.bbd button.big{font-family:var(--serif);font-size:1.25rem}.bbd button.dis{opacity:.3;pointer-events:none}",
".bbd button.hit{box-shadow:0 0 0 3px #f3d9a0,0 0 1.2rem #f3d9a0;animation:rhit 1s ease 3;z-index:3}",
".bhist{display:flex;gap:.3rem;flex-wrap:wrap;justify-content:center;min-height:1.6rem}.bhist i{font-style:normal;min-width:1.7rem;height:1.6rem;padding:0 .35rem;border-radius:.4rem;display:grid;place-items:center;font-size:.72rem;font-weight:700;background:rgba(0,0,0,.4);border:1px solid rgba(243,217,160,.3);color:#fff4dc}.bhist i:first-child{border-color:#f3d9a0;transform:scale(1.12)}",
".bres{font-family:var(--serif);font-weight:700;font-size:1.7rem;color:#fff4dc;text-align:center;min-height:2.1rem;text-shadow:0 2px 6px #000}",
/* zar */
".dcup{position:relative;width:min(70vw,19rem);height:11rem;display:flex;align-items:flex-end;justify-content:center;gap:.8rem;padding-bottom:1rem}",
".dcup .lid{position:absolute;left:50%;bottom:.4rem;width:14.5rem;height:10.5rem;margin-left:-7.25rem;border-radius:50% 50% .8rem .8rem/30% 30% .8rem .8rem;background:radial-gradient(circle at 35% 25%,rgba(255,255,255,.55),rgba(255,255,255,.08) 30%,transparent 50%),linear-gradient(180deg,#8a5a2a,#4a2b10 70%,#2b1606);box-shadow:inset 0 -1rem 1.4rem rgba(0,0,0,.5),0 1rem 1.6rem rgba(0,0,0,.55);transition:transform .7s cubic-bezier(.3,1.4,.5,1),opacity .5s;z-index:3}",
".dcup .lid::after{content:'';position:absolute;left:12%;right:12%;bottom:.6rem;height:.5rem;border-radius:999px;background:#c9a25a;opacity:.7}",
".dcup.open .lid{transform:translateY(-8.5rem) rotate(-8deg);opacity:.0}.dcup.shake .lid{animation:dsh .16s linear infinite}@keyframes dsh{0%{transform:translate(-6px,0) rotate(-4deg)}50%{transform:translate(6px,-4px) rotate(4deg)}100%{transform:translate(-6px,0) rotate(-4deg)}}",
".die{width:3.6rem;height:3.6rem;border-radius:.7rem;background:linear-gradient(145deg,#fffdf7,#e8e0cf);box-shadow:inset 0 -.25rem .4rem rgba(0,0,0,.18),0 .45rem .8rem rgba(0,0,0,.5);display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:.42rem;gap:.1rem}",
".die i{border-radius:50%;background:radial-gradient(circle at 35% 35%,#b8202c,#6e0d15);opacity:0;transform:scale(.8)}.die i.on{opacity:1}.die.r1 i.on{background:radial-gradient(circle at 35% 35%,#d33,#800)}",
".dcup.open .die{animation:ddrop .55s cubic-bezier(.2,1.5,.4,1) both}.dcup.open .die:nth-child(2){animation-delay:.08s}.dcup.open .die:nth-child(3){animation-delay:.16s}@keyframes ddrop{from{transform:translateY(-1.2rem) rotate(-25deg)}}",
".bbd .dpips{display:inline-flex;width:1.5rem;height:1.5rem;vertical-align:middle;border-radius:.3rem;background:#f6f0e4;padding:.15rem;gap:1px;grid-template:repeat(3,1fr)/repeat(3,1fr);display:inline-grid}.bbd .dpips i{border-radius:50%;background:#8a1520;opacity:0}.bbd .dpips i.on{opacity:1}",
/* çark */
".bwheel{position:relative;width:min(80vw,44vh,24rem);aspect-ratio:1}.bwheel canvas{width:100%;height:100%;display:block}",
".bwheel .ptr{position:absolute;left:50%;top:-.4rem;width:0;height:0;margin-left:-.9rem;border-left:.9rem solid transparent;border-right:.9rem solid transparent;border-top:2.1rem solid #f3d9a0;filter:drop-shadow(0 .2rem .3rem rgba(0,0,0,.6));transform-origin:50% 0;z-index:2}.bwheel .ptr.kick{animation:pk .12s ease}@keyframes pk{50%{transform:rotate(-14deg)}}",
".bulbs{position:absolute;inset:-.5rem;border-radius:50%;pointer-events:none;background:repeating-conic-gradient(#ffe9a8 0 2deg,transparent 2deg 15deg);-webkit-mask:radial-gradient(circle,transparent calc(50% - 5px),#000 calc(50% - 4px),#000 50%,transparent calc(50% + 1px));mask:radial-gradient(circle,transparent calc(50% - 5px),#000 calc(50% - 4px),#000 50%,transparent calc(50% + 1px));animation:bul 1.2s steps(2) infinite;opacity:.9}",
"@keyframes bul{50%{filter:brightness(.4)}}html.lite .bulbs{animation:none}",
/* hi-lo */
".hlrow{display:flex;gap:.8rem;align-items:center;justify-content:center;min-height:7.2rem}.hlrow .pk{margin-left:0;transform:scale(1.25);margin:0 1rem}",
".hlodds{font-size:.75rem;color:#e9cf8f;text-align:center}",
/* slot */
".slot{position:relative;margin:0 auto;width:100%;box-sizing:border-box;max-width:44rem;border-radius:1.6rem;padding:1rem 1rem 1.1rem;background:linear-gradient(180deg,#5a1520,#2b0a10 60%,#160509);box-shadow:inset 0 0 0 .3rem #c9a25a,inset 0 0 0 .45rem #3b0d14,0 1.6rem 3rem -1rem #000}",
".smq{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin-bottom:.6rem;padding:.4rem .9rem;border-radius:.9rem;background:#120406;box-shadow:inset 0 0 0 2px #c9a25a}",
".smq .lg{font-family:var(--serif);font-weight:700;font-size:1.35rem;letter-spacing:.12em;color:#ffd36b;text-shadow:0 0 .8rem rgba(255,190,60,.7)}",
".smq .jp{text-align:right}.smq .jp small{display:block;font-size:.55rem;letter-spacing:.3em;color:#e9cf8f}.smq .jp b{font-family:var(--serif);font-size:1.35rem;color:#9ff0b9;text-shadow:0 0 .7rem rgba(95,240,150,.6);font-variant-numeric:tabular-nums}",
".sbulb{display:flex;justify-content:space-between;padding:0 .4rem;margin:-.2rem 0 .4rem}.sbulb i{width:.42rem;height:.42rem;border-radius:50%;background:#ffe9a8;box-shadow:0 0 .4rem #ffd36b;animation:bul 1s steps(2) infinite}.sbulb i:nth-child(2n){animation-delay:.5s}",
"html.lite .sbulb i{animation:none}",
".swin{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:.35rem;padding:.45rem;border-radius:.9rem;background:#0a0204;box-shadow:inset 0 .4rem 1rem #000}",
".sreel{position:relative;height:calc(var(--sh)*3);overflow:hidden;border-radius:.5rem;background:linear-gradient(180deg,#d9d0bd,#fffdf6 18%,#fffdf6 82%,#d9d0bd)}",
".sreel::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 22%,transparent 78%,rgba(0,0,0,.45))}",
".sstrip{position:absolute;left:0;right:0;top:0;will-change:transform;backface-visibility:hidden}",
".sreel{contain:layout paint}",
/* dönerken pahalı süsler kapalı: uzun şerit her karede yeniden çizilmesin (TV/tablette takılma) */
".swin.spin .ssym .ksv{filter:none}.swin.spin .ssym .t7{text-shadow:none;-webkit-text-stroke:0}.swin.spin .ssym .tb,.swin.spin .ssym .tw{box-shadow:none}.swin.spin .ssym.win{animation:none}",
"html.lite .swin.spin~*,html.lite .slot.spin .sbulb i{animation:none!important}",
".ssym{height:var(--sh);display:grid;place-items:center;font-size:calc(var(--sh)*.58);line-height:1;position:relative}.ssym .ksv{width:80%;height:80%;filter:drop-shadow(0 .12em .1em rgba(0,0,0,.35))}",
".ssym .t7{font-family:Georgia,serif;font-weight:900;font-style:italic;color:#c0141f;-webkit-text-stroke:2px #5a0a10;text-shadow:0 .15rem 0 #ffd36b}",
".ssym .tb{font:900 calc(var(--sh)*.26) Inter,sans-serif;color:#fff;background:#151515;padding:.12em .3em;border-radius:.25em;box-shadow:0 0 0 .12em #c9a25a;letter-spacing:.05em}",
".ssym .tw{font:900 calc(var(--sh)*.2) Georgia,serif;color:#3b2408;background:radial-gradient(circle at 35% 30%,#fff3c4,#e0b862 50%,#8a6020);width:78%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;box-shadow:0 0 0 .15em #5a3a10,0 .2em .4em rgba(0,0,0,.4);letter-spacing:.04em}",
".ssym.win{animation:sw2 .7s ease infinite}.ssym.win::before{content:'';position:absolute;inset:6%;border-radius:.5rem;box-shadow:0 0 0 3px #ffd36b,0 0 1rem #ffd36b}@keyframes sw2{50%{transform:scale(1.1)}}",
".slines{position:absolute;inset:.45rem;pointer-events:none;width:calc(100% - .9rem);height:calc(100% - .9rem)}",
".sinfo{display:flex;justify-content:space-between;align-items:center;gap:.6rem;margin-top:.6rem;color:#f1e6d0;font-size:.85rem}.sinfo b{font-family:var(--serif);font-size:1.3rem;color:#ffd36b;font-variant-numeric:tabular-nums}",
".sfs{color:#9ff0b9;font-weight:700}",
".sover{position:fixed;inset:0;z-index:117;display:grid;place-items:center;pointer-events:none;background:radial-gradient(circle,rgba(0,0,0,.55),rgba(0,0,0,.85));animation:sof 3.2s ease forwards}",
".sover div{text-align:center;font-family:var(--serif);font-weight:700;color:#ffd36b;text-shadow:0 0 2rem rgba(255,190,60,.9);animation:qzpop .7s cubic-bezier(.2,1.6,.4,1) both}.sover small{display:block;font-size:clamp(1.2rem,4vw,2rem);letter-spacing:.3em;color:#fff4dc}.sover b{font-size:clamp(3rem,12vw,7rem);font-variant-numeric:tabular-nums}",
"@keyframes sof{0%{opacity:0}8%{opacity:1}85%{opacity:1}100%{opacity:0}}",
".spay{display:grid;grid-template-columns:repeat(4,1fr);gap:.3rem;font-size:.72rem;color:#e9cf8f;margin-top:.6rem}.spay span{background:rgba(0,0,0,.35);border-radius:.4rem;padding:.25rem .3rem;text-align:center}"
].join("\n");document.head.appendChild(css);

X.IC.slot='<rect x="3" y="5" width="15" height="14" rx="2"/><path d="M7 9v6M10.5 9v6M14 9v6M18 10h2.5V6.5"/><circle cx="20.5" cy="5.5" r="1.2"/>';
X.IC.dice2='<rect x="3.5" y="3.5" width="11" height="11" rx="2"/><path d="M14.5 9.5h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-4"/><circle cx="7" cy="7" r=".6"/><circle cx="11" cy="11" r=".6"/><circle cx="15.5" cy="17.5" r=".6"/>';
X.IC.bigsix='<circle cx="12" cy="13" r="8"/><path d="M12 5v16M4 13h16M6.3 7.3l11.4 11.4M17.7 7.3 6.3 18.7M10 2.5h4L12 5z"/>';
X.IC.hilo='<rect x="4" y="5" width="9" height="13" rx="1.5"/><path d="M17 9l2.5-3L22 9M19.5 6v5M17 15l2.5 3 2.5-3M19.5 18v-5"/>';

/* =====================================================================
   ORTAK BAHİS MASASI (zar, çark, büyük-küçük)
   ===================================================================== */
CZ.betGame=function(o){
  if(CZ.need(o.fn,1))return;
  document.body.classList.add("g2casino");
  var rnd=CZ.rng(),names=CZ.players(10),sel=0,amt=load("klb.amt."+o.id,10),bets=[],prev=[],ready={},busy=false,last=null,pAmt={},hist=[];
  if(DEN.indexOf(amt)<0)amt=10;
  var tmr=CZ.timer({sec:o.sec||25,close:function(){go();}});
  var ctx={rnd:rnd,talk:CZ.talk,later:later};
  function betOf(n){var t=0;bets.forEach(function(b){if(b.n===n)t+=b.a;});return t;}
  function spotTot(s){var t=0;bets.forEach(function(b){if(b.s===s)t+=b.a;});return t;}
  function cell(s,html,cls,style){var t=spotTot(s),sp=o.spot(s,ctx);return '<button class="'+(cls||"")+(sp&&sp.dis?" dis":"")+'" data-sp="'+s+'"'+(style?' style="'+style+'"':'')+'>'+html+(t?CZ.stack(t):"")+'</button>';}
  function render(){
    if(!$("#bboard"))return;
    $("#bseats").innerHTML=CZ.seats(names,{sel:sel,bet:betOf,ready:ready});
    $("#bboard").innerHTML=o.board(cell,ctx);
    $("#bhist").innerHTML=hist.slice(0,12).map(function(h){return "<i>"+esc(h)+"</i>";}).join("");
    $$("#bseats [data-seat]").forEach(function(b){b.onclick=function(){sel=+b.dataset.seat;render();};});
    $$("#bboard [data-sp]").forEach(function(b){b.onclick=function(){place(names[sel],b.dataset.sp,amt);};});
    phones();
  }
  function place(n,s,a){
    if(busy||!n)return;var sp=o.spot(s,ctx);if(!sp||sp.dis)return;
    if(G2.bal(n)<a)G2.need(n,a);if(G2.bal(n)<a){toast(n+": bakiye yetmiyor.","warn");return;}
    G2.pay(n,-a);bets.push({n:n,s:s,a:a});delete ready[n];G2.snd(R()<.5?"chip":"stack",.75);
    if(!tmr.run)tmr.start();render();
  }
  function go(){
    if(busy)return;if(!bets.length){CZ.talk("Önce bahis: koltuğunu seç, fişini seç, masaya dokun.",false);toast("Önce bahis koyun.","warn");return;}
    busy=true;tmr.stop();prev=bets.map(function(b){return {n:b.n,s:b.s,a:b.a};});CZ.talk(G2.pick(o.close||["Bahisler kapandı.","Son bahisler alındı."]));phones();
    o.play(ctx,settle);
  }
  function settle(res){
    var per={},best=null;
    bets.forEach(function(b){var m=o.win(b.s,res,ctx),ret=0;
      if(m===-1)ret=b.a;else if(m>0)ret=Math.round(b.a*(m+1));
      per[b.n]=(per[b.n]||0)+ret-b.a;if(ret)G2.pay(b.n,ret);if(m>0&&(!best||ret-b.a>best.w))best={n:b.n,w:ret-b.a,m:m};});
    bets=[];hist.unshift(o.label(res));$("#bres").textContent=o.result(res);
    o.hit(res).forEach(function(s){var e=$('#bboard [data-sp="'+s+'"]');if(e)e.classList.add("hit");});
    last={per:per,res:o.label(res)};
    later(function(){
      G2.snd("chips",.6);var any=false;
      names.forEach(function(n,i){if(per[n]==null)return;if(per[n]>0)any=true;CZ.flashSeat(i,per[n]>0,(per[n]>0?"+":"")+tl(per[n]));});
      if(best&&best.m>=10){X.sfx(best.m>=30?"jackpot":"bigwin");X.sfx("applause",.7);if(best.m>=30)X.confetti();}else if(any)X.sfx("coins");
      later(function(){CZ.talk(best?G2.pick(["Tebrikler {n}! "+tl(best.w)+" kazanç.","{n} masayı güldürdü: "+tl(best.w)+".","Bravo {n}, fişler sizde."]).replace("{n}",best.n):G2.pick(["Kasa kazandı. Yeni tur, yeni şans.","Bu tur olmadı. Bahisler yine açık.","Şans döner, masa açık."]));},650);
      bets=[];ready={};phones();
      later(function(){busy=false;if(o.reset)o.reset(ctx);render();CZ.talk(G2.pick(o.open||["Bahisler açık."]),false);},3600);
    },900);
  }
  function frame(){
    $("#gbody").innerHTML=CZ.table('<div class="btl"><div class="bstage">'+o.stage(ctx)+'<div class="bres" id="bres"></div><div class="bhist" id="bhist"></div></div>'+
      '<div><div id="bseats"></div><div id="brack"></div><div id="bboard"></div><div class="g2ctl"><button class="b primary lg" id="spin">'+esc(o.go||"Oyna")+'</button><button class="b" id="bundo">Geri al</button><button class="b" id="brep">Tekrarla</button><button class="b" id="bclr">Temizle</button><button class="b" id="bleave">Masadan kalk</button></div></div></div>');
    $("#brack").innerHTML=CZ.rack(amt);
    $$("#brack [data-amt]").forEach(function(b){b.onclick=function(){amt=+b.dataset.amt;save("klb.amt."+o.id,amt);G2.snd("chip",.6);$$("#brack [data-amt]").forEach(function(x){x.classList.toggle("on",x===b);});};});
    $("#spin").onclick=go;
    $("#bundo").onclick=function(){if(busy)return;var n=names[sel];for(var i=bets.length-1;i>=0;i--)if(bets[i].n===n){G2.pay(n,bets[i].a);bets.splice(i,1);G2.snd("chip",.5);break;}render();};
    $("#bclr").onclick=function(){if(busy)return;bets.forEach(function(b){G2.pay(b.n,b.a);});bets=[];ready={};tmr.stop();render();};
    $("#brep").onclick=function(){if(busy||!prev.length)return;prev.forEach(function(b){place(b.n,b.s,b.a);});CZ.talk("Aynı bahisler tekrar masada.",false);};
    $("#bleave").onclick=function(){if(busy)return;bets.forEach(function(b){G2.pay(b.n,b.a);});bets=[];CZ.endTable(o.name,names,o.fn);};
    if(o.init)o.init(ctx);render();
  }
  /* telefonlar */
  G2.phoneGame(o.id);
  G2.ph.on("xamt",function(p,c){var v=+c.v;if(DEN.indexOf(v)>-1){pAmt[p.n]=v;phones();}});
  G2.ph.on("xbet",function(p,c){if(busy)return {ok:false,err:"Bahisler kapalı, bekle."};if(names.indexOf(p.n)<0)return {ok:false,err:"Masada değilsin."};place(p.n,String(c.v||""),pAmt[p.n]||10);});
  G2.ph.on("xundo",function(p){if(busy)return null;for(var i=bets.length-1;i>=0;i--)if(bets[i].n===p.n){G2.pay(p.n,bets[i].a);bets.splice(i,1);break;}render();});
  G2.ph.on("xrdy",function(p){if(busy)return null;if(!betOf(p.n))return {ok:false,err:"Önce bahis koy."};ready[p.n]=1;render();
    var ph=names.filter(function(n){return CZ.phoneOf(n)&&betOf(n);});if(ph.length&&ph.every(function(n){return ready[n];})){CZ.talk("Herkes hazır.");later(function(){if(!busy)go();},1500);}});
  function phones(){
    names.forEach(function(n){var p=CZ.phoneOf(n);if(!p)return;var a=pAmt[n]||10,my=bets.filter(function(b){return b.n===n;}),u={k:o.name,bal:G2.bal(n)};
      if(busy){u.t=o.busy||"Sonuç bekleniyor…";u.list=my.map(function(b){return [o.spot(b.s,ctx).l,tl(b.a)];});}
      else{u.t=last&&last.per[n]!=null?("Son: "+last.res+" · "+(last.per[n]>=0?"+":"")+tl(last.per[n])):(o.prompt||"Fişini seç, bahsine dokun");
        u.rows=[DEN.slice(0,5).map(function(v){return {l:v+" ₺",k:"xamt",v:v,s:"chip",on:v===a};})].concat(o.phoneRows(ctx).map(function(r){return r.map(function(s){var sp=o.spot(s,ctx);return {l:sp.l,sub:sp.sub,k:"xbet",v:s,s:sp.ps||"",dis:!!sp.dis};});}));
        u.rows.push([{l:"Geri al",k:"xundo"},{l:ready[n]?"Hazırsın ✓":"Hazırım ✓",k:"xrdy",s:"ok",dis:!my.length||!!ready[n]}]);
        u.list=my.map(function(b){return [o.spot(b.s,ctx).l,tl(b.a)];});u.note=o.note||"";}
      G2.ph.priv(p.id,{ui:u});});
    G2.ph.set({type:"msg",title:o.name,k:o.name,text:busy?"Sonuç geliyor…":"Bahisler açık",sub:"Bahsini telefondan koy."});
  }
  ctx.render=render;
  G2.amb(true);
  G2.splash("Kafkas Kumarhanesi",o.name,o.sub||"",null,1900);
  frame();CZ.out(function(){bets.forEach(function(b){G2.pay(b.n,b.a);});bets=[];});CZ.talk(G2.pick(o.open||["Bahisler açık."]));
};

/* =====================================================================
   ZAR (kadeh altında üç zar)
   ===================================================================== */
var PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function pips(v,cls){var on=PIP[v]||[];var h='<span class="'+(cls||"die")+(v===1?" r1":"")+'">';for(var i=0;i<9;i++)h+='<i class="'+(on.indexOf(i)>-1?"on":"")+'"></i>';return h+'</span>';}
/* toplam ödemeleri: yaygın Sic Bo tablosu (4/17 60:1 … 9–12 6:1); kasa payı %9,7–19 (zar-test.js) */
var TOT={4:60,5:30,6:17,7:12,8:8,9:6,10:6,11:6,12:6,13:8,14:12,15:17,16:30,17:60};
var ZSP={sm:["Küçük","4–10 · 1’e 1"],bg:["Büyük","11–17 · 1’e 1"],od:["Tek","1’e 1"],ev:["Çift","1’e 1"],at:["Üçlü","her üçlü · 30’a 1"]};
CZ.zar={TOT:TOT}; /* test için */
function gZar(){
  var dice=[1,1,1];
  CZ.betGame({id:"zar",fn:gZar,name:"Zar",sub:"Üç zar, kadeh altında. Büyük mü, küçük mü?",go:"Zarları at",sec:25,
    open:["Bahisler açık. Kadeh hazır.","Zarlar ısındı, bahisler açık.","Büyük mü küçük mü? Bahisler açık."],
    close:["Bahisler kapandı, kadeh sallanıyor!","Son bahisler alındı. Zarlar dönüyor."],
    note:"Küçük/Büyük/Tek/Çift 1’e 1 (üçlü gelirse kaybeder) · Toplam 6–60 kat · Sayı: 1 zarda 1, 2 zarda 2, 3 zarda 3 kat · Üçlü 30 kat.",
    stage:function(){return '<div class="dcup open" id="dcup"><div class="lid"></div>'+dice.map(function(v){return pips(v);}).join("")+'</div>';},
    spot:function(s){if(ZSP[s])return {l:ZSP[s][0],sub:ZSP[s][1]};if(s.charAt(0)==="t")return {l:"Toplam "+s.slice(1),sub:TOT[+s.slice(1)]+" kat"};if(s.charAt(0)==="s")return {l:"Sayı "+s.slice(1),sub:"zar başına 1 kat"};return null;},
    board:function(cell){var port=matchMedia("(orientation:portrait)").matches,h='<div class="bbd" style="grid-template-columns:repeat(5,1fr)">';
      h+=cell("sm",'Küçük<small>4–10 · 1:1</small>',"big")+cell("od",'Tek<small>1:1</small>')+cell("at",'Üçlü<small>30:1</small>')+cell("ev",'Çift<small>1:1</small>')+cell("bg",'Büyük<small>11–17 · 1:1</small>',"big")+'</div>';
      h+='<div class="bbd" style="grid-template-columns:repeat('+(port?7:14)+',1fr);margin-top:3px">';for(var t=4;t<=17;t++)h+=cell("t"+t,t+'<small>'+TOT[t]+':1</small>');h+='</div>';
      h+='<div class="bbd" style="grid-template-columns:repeat(6,1fr);margin-top:3px">';for(var v=1;v<=6;v++)h+=cell("s"+v,pips(v,"dpips")+'<small>1:1 · 2:1 · 3:1</small>');return h+'</div>';},
    phoneRows:function(){return [["sm","bg"],["od","ev","at"],["t4","t5","t6","t7"],["t8","t9","t10","t11"],["t12","t13","t14","t15"],["t16","t17"],["s1","s2","s3"],["s4","s5","s6"]];},
    play:function(c,done){
      var cup=$("#dcup");var d=[1,2,3].map(function(){return 1+Math.floor(c.rnd()*6);});
      if(cup){cup.classList.remove("open");cup.classList.add("shake");}
      G2.snd("shake",.9);later(function(){G2.snd("shake",.9);},550);later(function(){G2.snd("shake",.8);},1100);
      later(function(){if(cup)cup.classList.remove("shake");G2.snd("throw",.8);X.sfx("tense");},1750);
      later(function(){dice=d;var c2=$("#dcup");if(c2){c2.innerHTML='<div class="lid"></div>'+d.map(function(v){return pips(v);}).join("");void c2.offsetWidth;c2.classList.add("open");}X.sfx("whoosh");G2.snd("die",.6);
        var s=d[0]+d[1]+d[2];G2.say(d.join(", ")+". Toplam "+s+(d[0]===d[1]&&d[1]===d[2]?". Üçlü!":(s<=10?". Küçük.":". Büyük.")));done({d:d,s:s,tr:d[0]===d[1]&&d[1]===d[2]});},2600);
    },
    win:function(s,r){
      if(s==="sm")return !r.tr&&r.s<=10?1:0;if(s==="bg")return !r.tr&&r.s>=11?1:0;if(s==="od")return !r.tr&&r.s%2?1:0;if(s==="ev")return !r.tr&&r.s%2===0?1:0;if(s==="at")return r.tr?30:0;
      if(s.charAt(0)==="t")return +s.slice(1)===r.s?TOT[r.s]:0;
      if(s.charAt(0)==="s"){var v=+s.slice(1),k=r.d.filter(function(x){return x===v;}).length;return k;}return 0;},
    hit:function(r){var h=["t"+r.s];if(r.tr)h.push("at");else{h.push(r.s<=10?"sm":"bg");h.push(r.s%2?"od":"ev");}r.d.forEach(function(v){h.push("s"+v);});return h;},
    label:function(r){return r.d.join("·");},
    result:function(r){return r.d.join(" · ")+"  =  "+r.s+(r.tr?" · ÜÇLÜ!":(r.s<=10?" · küçük":" · büyük"));}
  });
}

/* =====================================================================
   PARA ÇARKI (54 dilim, çarpanlı)
   ===================================================================== */
var BSC={1:23,2:15,5:7,10:4,20:2,40:1,x2:1,x7:1},BCOL={1:"#e0b862",2:"#4f8fd0",5:"#c2414f",10:"#4f9f74",20:"#b07fd0",40:"#ff8a3d",x2:"#151515",x7:"#151515"};
CZ.wheel={get SEGS(){return SEGS;}}; /* test için */
var SEGS=(function(){var n=54,a=new Array(n),keys=["x7","x2","40","20","10","5","2","1"];
  keys.forEach(function(k,ki){var c=BSC[k],step=n/c,off=(ki*7)%n;for(var i=0;i<c;i++){var p=Math.round(off+i*step)%n;while(a[p]!=null)p=(p+1)%n;a[p]=k;}});return a;})();
function gCark(){
  var rot=0,mult=1,cv=null;
  function draw(){
    cv=cv&&document.body.contains(cv)?cv:$("#bwc");if(!cv)return;var x=cv.getContext("2d"),W=800,C=400,n=SEGS.length,seg=2*Math.PI/n;x.clearRect(0,0,W,W);
    x.beginPath();x.arc(C,C,396,0,7);x.fillStyle="#2b1606";x.fill();x.beginPath();x.arc(C,C,384,0,7);x.strokeStyle="#c9a25a";x.lineWidth=6;x.stroke();
    for(var i=0;i<n;i++){var a0=rot+i*seg-Math.PI/2-seg/2,k=SEGS[i];x.beginPath();x.moveTo(C,C);x.arc(C,C,378,a0,a0+seg);x.closePath();x.fillStyle=BCOL[k];x.fill();x.strokeStyle="rgba(0,0,0,.45)";x.lineWidth=2;x.stroke();
      x.save();x.translate(C,C);x.rotate(a0+seg/2+Math.PI/2);x.fillStyle=k.charAt(0)==="x"?"#ffd36b":"#fff";x.font=(k.charAt(0)==="x"?"900 30px":"800 30px")+" Georgia,serif";x.textAlign="center";
      x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=4;x.fillText(k.charAt(0)==="x"?"×"+k.slice(1):k,0,-330);x.restore();
      x.save();x.translate(C,C);x.rotate(a0+Math.PI/2);x.fillStyle="#f3d9a0";x.beginPath();x.arc(0,-372,5,0,7);x.fill();x.restore();}
    var g=x.createRadialGradient(C-30,C-30,10,C,C,120);g.addColorStop(0,"#fff3c4");g.addColorStop(.5,"#c9a25a");g.addColorStop(1,"#5a3a10");x.beginPath();x.arc(C,C,110,0,7);x.fillStyle=g;x.fill();
    x.fillStyle="#2b1606";x.font="700 34px Georgia,serif";x.textAlign="center";x.fillText(mult>1?"×"+mult:"KAFKAS",C,C+12);
  }
  CZ.betGame({id:"carkifelek",fn:gCark,name:"Para Çarkı",sub:"Sayıya oyna: 1’den 40’a kadar öder. ×2 ve ×7 gelirse çark çarpanla bir daha döner.",go:"Çarkı çevir",sec:25,
    open:["Çark hazır, bahisler açık.","Kırk kat seni bekliyor. Bahisler açık.","Hangi sayı? Bahisler açık."],
    close:["Bahisler kapandı, çark dönüyor!","Son bahisler alındı."],
    note:"1 → 1 kat · 2 → 2 kat · 5 → 5 kat · 10 → 10 kat · 20 → 20 kat · 40 → 40 kat. ×2/×7 gelirse bahisler yerinde kalır, çark çarpanla yeniden döner.",
    stage:function(){return '<div class="bwheel"><span class="bulbs"></span><canvas id="bwc" width="800" height="800"></canvas><span class="ptr" id="bptr"></span></div>';},
    init:function(){later(draw,30);},
    spot:function(s){var v=s.slice(1);return BSC[v]?{l:v,sub:v+" kat"}:null;},
    board:function(cell){return '<div class="bbd" style="grid-template-columns:repeat(3,1fr)">'+["1","2","5","10","20","40"].map(function(v){return cell("v"+v,'<span style="font-family:var(--serif);font-size:1.6rem">'+v+'</span><small>'+v+':1 · '+BSC[v]+' dilim</small>',"","background:linear-gradient(180deg,"+BCOL[v]+"cc,"+BCOL[v]+"66)");}).join("")+'</div>';},
    phoneRows:function(){return [["v1","v2","v5"],["v10","v20","v40"]];},
    play:function(c,done){mult=1;spinOnce(c,done);},
    reset:function(){mult=1;draw();},
    win:function(s,r){var v=s.slice(1);return v===r.k?(+v)*r.m:0;},
    hit:function(r){return ["v"+r.k];},label:function(r){return r.k+(r.m>1?"×"+r.m:"");},result:function(r){return r.k+(r.m>1?"  ·  çarpan ×"+r.m+" → "+(+r.k*r.m)+" kat":"");}
  });
  function spinOnce(c,done){
    var n=SEGS.length,seg=2*Math.PI/n,idx=Math.floor(c.rnd()*n),turns=3+Math.floor(c.rnd()*2),start=rot;
    var target=-(idx*seg)+(c.rnd()-.5)*seg*.7;while(target>start)target-=2*Math.PI;target-=turns*2*Math.PI;
    var dur=3800+Math.floor(c.rnd()*900),t0=performance.now(),lastSeg=null;X.sfx("whoosh");
    function tick(t){if(!document.body.contains(cv||document.body)){return;}var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3.2);rot=start+(target-start)*e;draw();
      var cur=Math.floor((-rot+seg/2)/seg);if(cur!==lastSeg){lastSeg=cur;X.sfx("peg");var pt=$("#bptr");if(pt){pt.classList.remove("kick");void pt.offsetWidth;pt.classList.add("kick");}}
      if(p<1)G2.raf(tick);else land();}
    function land(){var k=SEGS[idx];
      if(k.charAt(0)==="x"){var m=+k.slice(1);mult=Math.min(49,mult*m);X.sfx("thunder");CZ.talk("Çarpan ×"+m+"! Bahisler yerinde, çark ×"+mult+" ile yeniden dönüyor!");G2.say("Çarpan "+m);draw();later(function(){spinOnce(c,done);},2400);return;}
      G2.say(k+(mult>1?", çarpı "+mult:""));done({k:k,m:mult});}
    G2.raf(tick);
  }
}

/* =====================================================================
   BÜYÜK MÜ KÜÇÜK MÜ
   ===================================================================== */
var HV={A:14,K:13,Q:12,J:11};function hvv(c){return HV[c.r]||+c.r;}
/* kâr oranı: kalan n kartta k kazanan → adil oran (n/k−1); kasa payı %5 → (n/k×0,95−1), 0,01'e aşağı. 0 = bahis kapalı (kesin ya da imkânsız) */
function hlOdds(n,k){if(!k||k>=n)return 0;var m=Math.floor((n/k*.95-1)*100+1e-9)/100;return m>=.01?m:0;}
CZ.hilo={odds:hlOdds,hv:hvv}; /* test için */
function gHilo(){
  var shoe=null,curC=null,odds={},hc=[],pend=null;
  function prep(c){if(!shoe){shoe=CZ.shoe(c.rnd,1);curC=shoe.draw();}if(shoe.c.length<8){shoe.fill();X.sfx&&G2.snd("shuffle",.7);CZ.talk("Yeni deste, karıştırıyorum.",false);}
    var v=hvv(curC),hi=0,lo=0,eq=0,rd=0,n=shoe.c.length;shoe.c.forEach(function(x){var w=hvv(x);if(w>v)hi++;else if(w<v)lo++;else eq++;if(x.s==="♥"||x.s==="♦")rd++;});
    function m(k){return hlOdds(n,k);}
    odds={hi:m(hi),lo:m(lo),eq:m(eq),rd:m(rd),bk:m(n-rd)};}
  CZ.betGame({id:"hilo",fn:gHilo,name:"Büyük mü Küçük mü",sub:"Sıradaki kart büyük mü, küçük mü? Oranlar destede kalan kartlara göre değişir.",go:"Kartı aç",sec:20,
    open:["Kart masada. Büyük mü, küçük mü?","Oranlar tahtada. Bahisler açık.","Sıradaki kart ne olacak?"],
    close:["Bahisler kapandı. Kart geliyor…","Son bahisler. Kart açılıyor!"],
    note:"Oranlar destede kalan kartlara göre hesaplanır. As en büyüktür.",prompt:"Sıradaki kart büyük mü, küçük mü?",
    init:function(c){prep(c);c.render&&later(c.render,0);},
    stage:function(c){if(!shoe)prep(c);return '<div class="hlrow" id="hlrow">'+CZ.cardHTML(curC)+'<span class="pk bk"></span></div>';},
    spot:function(s){var L={hi:"Büyük ↑",lo:"Küçük ↓",eq:"Eşit =",rd:"Kırmızı",bk:"Siyah"};if(!L[s])return null;var o=odds[s];return {l:L[s],sub:o?("×"+(o+1).toLocaleString("tr-TR")):"yok",dis:!o,ps:s==="rd"?"red":(s==="bk"?"blk":"")};},
    board:function(cell){function lb(s,t){var o=odds[s];return t+'<small>'+(o?"kazanç ×"+(o+1).toLocaleString("tr-TR"):"olmaz")+'</small>';}
      return '<div class="bbd" style="grid-template-columns:repeat(3,1fr)">'+cell("lo",lb("lo","Küçük ↓"),"big")+cell("eq",lb("eq","Eşit"))+cell("hi",lb("hi","Büyük ↑"),"big")+'</div><div class="bbd" style="grid-template-columns:1fr 1fr;margin-top:3px">'+cell("rd",lb("rd","Kırmızı ♥♦"),"","background:rgba(163,32,44,.55)")+cell("bk",lb("bk","Siyah ♠♣"),"","background:rgba(0,0,0,.5)")+'</div>';},
    phoneRows:function(){return [["lo","eq","hi"],["rd","bk"]];},
    play:function(c,done){var nx=shoe.draw(),row=$("#hlrow");G2.snd("slide",.8);X.sfx("tense");
      later(function(){if(row)row.innerHTML=CZ.cardHTML(curC)+CZ.cardHTML(nx,false,true);G2.snd("card",.9);
        var a=hvv(curC),b=hvv(nx);var r={c:nx,p:curC,d:b>a?"hi":(b<a?"lo":"eq"),red:nx.s==="♥"||nx.s==="♦",o:JSON.parse(JSON.stringify(odds))};
        G2.say(nx.r==="A"?"As":(nx.r==="K"?"Papaz":(nx.r==="Q"?"Kız":(nx.r==="J"?"Vale":nx.r))));
        hc.unshift(nx.r+nx.s);pend=nx;done(r);},1300);},
    reset:function(c){if(pend){curC=pend;pend=null;}prep(c);var row=$("#hlrow");if(row)row.innerHTML=CZ.cardHTML(curC,false,true)+'<span class="pk bk"></span>';},
    win:function(s,r){if(s==="rd")return r.red?r.o.rd:0;if(s==="bk")return !r.red?r.o.bk:0;return s===r.d?r.o[s]:0;},
    hit:function(r){return [r.d,r.red?"rd":"bk"];},label:function(r){return r.c.r+r.c.s;},
    result:function(r){return r.c.r+r.c.s+" · "+(r.d==="hi"?"büyük":(r.d==="lo"?"küçük":"eşit"));}
  });
}


/* =====================================================================
   KAFKAS SLOT
   ===================================================================== */
/* gerçek makine sembolleri: parlak vektör çizimler (degradeler bir kez tanımlanır) */
(function(){if(document.getElementById("ksdefs"))return;var d=document.createElement("div");d.id="ksdefs";d.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
d.innerHTML='<svg width="0" height="0"><defs>'+
'<radialGradient id="ksR" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff8a8a"/><stop offset=".45" stop-color="#e01b2b"/><stop offset="1" stop-color="#6a0510"/></radialGradient>'+
'<linearGradient id="ksR7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".5" stop-color="#d0101e"/><stop offset=".52" stop-color="#a80a16"/><stop offset="1" stop-color="#5e030b"/></linearGradient>'+
'<linearGradient id="ksG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7cf"/><stop offset=".35" stop-color="#f6cf55"/><stop offset=".6" stop-color="#c8920f"/><stop offset="1" stop-color="#6e4a05"/></linearGradient>'+
'<radialGradient id="ksY" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fffbd0"/><stop offset=".5" stop-color="#f7d81a"/><stop offset="1" stop-color="#b98a00"/></radialGradient>'+
'<radialGradient id="ksP" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#e3b8ff"/><stop offset=".5" stop-color="#8530c9"/><stop offset="1" stop-color="#2e0855"/></radialGradient>'+
'<linearGradient id="ksL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6ee7c"/><stop offset=".5" stop-color="#2f9a3a"/><stop offset="1" stop-color="#11521b"/></linearGradient>'+
'<linearGradient id="ksB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2fcff"/><stop offset=".35" stop-color="#7fd3ff"/><stop offset=".7" stop-color="#1874d6"/><stop offset="1" stop-color="#0a2f7a"/></linearGradient>'+
'<linearGradient id="ksC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cfd3d8"/><stop offset=".52" stop-color="#8d939b"/><stop offset="1" stop-color="#e9ecef"/></linearGradient>'+
'</defs></svg>';(document.body||document.documentElement).appendChild(d);})();
function ksv(b){return '<svg viewBox="0 0 100 100" class="ksv">'+b+'</svg>';}
var HL='<ellipse cx="0" cy="0" rx="5" ry="3" fill="#fff" opacity=".75"/>';
var SY={
  c:ksv('<path d="M36 54C40 36 50 24 60 16M64 58C64 40 62 28 60 16" fill="none" stroke="#2a6b1f" stroke-width="4.5" stroke-linecap="round"/><path d="M60 16c10-8 24-6 30 2-10 7-22 7-30-2z" fill="url(#ksL)"/><circle cx="34" cy="68" r="17" fill="url(#ksR)" stroke="#4a0309" stroke-width="1.5"/><circle cx="66" cy="72" r="17" fill="url(#ksR)" stroke="#4a0309" stroke-width="1.5"/><g transform="translate(27 60) rotate(-30)">'+HL+'</g><g transform="translate(59 64) rotate(-30)">'+HL+'</g>'),
  l:ksv('<g transform="rotate(-22 50 54)"><ellipse cx="50" cy="54" rx="37" ry="26" fill="url(#ksY)" stroke="#8a6a00" stroke-width="1.5"/><path d="M12 54q-6 0-8 2 2 3 8 2M88 54q6 0 8 2-2 3-8 2" fill="#e8c400" stroke="#8a6a00" stroke-width="1.2"/><ellipse cx="38" cy="42" rx="10" ry="4.5" fill="#fff" opacity=".6"/></g><path d="M56 22c8-10 22-8 26-2-8 6-18 6-26 2z" fill="url(#ksL)"/>'),
  g:ksv('<path d="M50 22V10" stroke="#5a3a12" stroke-width="4" stroke-linecap="round"/><path d="M50 16c8-10 24-10 30-2-10 8-22 8-30 2z" fill="url(#ksL)"/>'+[[33,32],[50,32],[67,32],[41,47],[59,47],[25,47],[75,47],[33,62],[50,62],[67,62],[41,77],[59,77],[50,91]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9.5" fill="url(#ksP)" stroke="#2a0650" stroke-width="1"/><circle cx="'+(p[0]-3)+'" cy="'+(p[1]-3.5)+'" r="2.4" fill="#fff" opacity=".55"/>';}).join("")),
  b:ksv('<path d="M50 10c-3 0-5 2-5 5v3C30 22 24 36 24 52c0 12-4 20-10 26h72c-6-6-10-14-10-26 0-16-6-30-21-34v-3c0-3-2-5-5-5z" fill="url(#ksG)" stroke="#6e4a05" stroke-width="2"/><rect x="12" y="76" width="76" height="7" rx="3.5" fill="url(#ksG)" stroke="#6e4a05" stroke-width="1.5"/><circle cx="50" cy="90" r="7" fill="url(#ksG)" stroke="#6e4a05" stroke-width="1.5"/><path d="M36 30c-4 6-6 14-6 22" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6" fill="none"/>'),
  B:ksv('<rect x="6" y="27" width="88" height="46" rx="9" fill="#111" stroke="url(#ksG)" stroke-width="5"/><text x="50" y="61" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="31" fill="url(#ksC)" stroke="#000" stroke-width="1">BAR</text>'),
  "7":ksv('<text x="52" y="88" text-anchor="middle" font-family="Georgia,Times New Roman,serif" font-style="italic" font-weight="900" font-size="104" fill="url(#ksG)" stroke="url(#ksG)" stroke-width="10" stroke-linejoin="round">7</text><text x="52" y="88" text-anchor="middle" font-family="Georgia,Times New Roman,serif" font-style="italic" font-weight="900" font-size="104" fill="url(#ksR7)" stroke="#3d0006" stroke-width="2">7</text>'),
  k:ksv('<path d="M14 74 8 30l22 18 20-30 20 30 22-18-6 44z" fill="url(#ksG)" stroke="#6e4a05" stroke-width="2.5" stroke-linejoin="round"/><rect x="13" y="72" width="74" height="14" rx="3" fill="url(#ksG)" stroke="#6e4a05" stroke-width="2"/><circle cx="50" cy="79" r="4.5" fill="url(#ksR)"/><circle cx="30" cy="79" r="3.5" fill="url(#ksB)"/><circle cx="70" cy="79" r="3.5" fill="url(#ksB)"/><circle cx="8" cy="30" r="5" fill="url(#ksG)"/><circle cx="50" cy="18" r="5.5" fill="url(#ksG)"/><circle cx="92" cy="30" r="5" fill="url(#ksG)"/><circle cx="50" cy="56" r="7" fill="url(#ksR)" stroke="#6e4a05"/>'),
  W:ksv('<circle cx="50" cy="50" r="45" fill="#1a0b2e" stroke="url(#ksG)" stroke-width="5"/><path d="M50 12l9.4 25.6L86 38l-21 17 7.6 26L50 66 27.4 81 35 55 14 38l26.6-.4z" fill="url(#ksG)" stroke="#6e4a05" stroke-width="1.5"/><text x="50" y="58" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="15" fill="#3d0a5c" letter-spacing=".5">JOKER</text>'),
  S:ksv('<path d="M26 18h48l20 24-44 48L6 42z" fill="url(#ksB)" stroke="#0a2f7a" stroke-width="2"/><path d="M6 42h88M26 18l10 24 14 48 14-48 10-24M36 42l14-24 14 24" fill="none" stroke="#e8f8ff" stroke-width="1.4" opacity=".75"/><path d="M30 24l-12 16" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>')};
var SNM={c:"Kiraz",l:"Limon",g:"Üzüm",b:"Çan",B:"BAR","7":"Yedi",k:"Taç",W:"Joker",S:"Elmas"};
/* ---------- makine matematiği (slot-test.js ile ölçülür: 1e6 dönüşte RTP ≈ %94–95 + ikramiye) ----------
   Makara şeridi: her makarada sembol adedi. Semboller şeride eşit aralıkla dağılır (gerçek makara: aynı sembol üst üste yığılmaz).
   Joker (W) her makarada: diğer sembollerin yerine geçer; 5 Joker kendi başına da öder. Elmas (S) dağınık: hatta sayılmaz, ekranın her yerinde sayılır. */
var SW={c:9,l:8,g:7,b:5,B:4,"7":3,k:2,W:2,S:1},SORD=["S","W","k","7","B","b","g","l","c"];
/* hat ödemesi: hat bahsinin (toplam bahis / 10) katı · soldan 3 / 4 / 5 aynı sembol */
var SPAY={c:[4,10,30],l:[6,16,50],g:[8,24,80],b:[14,40,140],B:[20,70,220],"7":[40,150,600],k:[80,300,1200],W:[100,500,2000]},CH2=0;
var SFS=8,SFSM=2,SSC=[2,10,50],SMY=600,SMYM=25,JPSEED=10000,JPFULL=100,JPC=.015;
var LINES=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[1,0,1,2,1]];
var LCOL=["#ffd36b","#ff6b7a","#6bd3ff","#9ff0b9","#e08aff","#ffa64d","#4dffd2","#ff4db8","#c0ff4d","#fff"];
/* yumuşak ağırlıklı sıra: her adımda en çok "borcu" olan sembol gelir → her sembol şeride eşit aralıkla serpilir. Makaralar farklı yerden başlar */
function strip(r){var n=0,cur={},a=[],o=SORD.slice(r%SORD.length).concat(SORD.slice(0,r%SORD.length));SORD.forEach(function(k){n+=SW[k];cur[k]=0;});
  for(var i=0;i<n;i++){var best=null;o.forEach(function(k){cur[k]+=SW[k];if(best==null||cur[k]>cur[best])best=k;});cur[best]-=n;a.push(best);}
  var sh=(r*11)%n;return a.slice(sh).concat(a.slice(0,sh));}
var STRIPS=[0,1,2,3,4].map(strip);
/* dönüş: her makara bağımsız durur; ekranda durduğu yerden 3 ardışık sembol görünür (sonuç = ekran) */
function slotStops(rnd){var g=[[],[],[],[],[]];for(var r=0;r<5;r++){var st=STRIPS[r],p=Math.floor(rnd()*st.length);for(var y=0;y<3;y++)g[r][y]=st[(p+y)%st.length];}return g;}
/* hat değerlendirme: soldan başlayan seri; Joker yerine geçer. Joker serisi kendi ödemesi daha yüksekse o ödenir (gerçek makine: en iyi kazanç) */
function evalGrid(g,bet){
  var lb=bet/10,wins=[],tot=0,jp=false;
  LINES.forEach(function(L,li){var w0=0,r,first=null,n=0;for(r=0;r<5;r++){if(g[r][L[r]]==="W")w0++;else break;}
    for(r=0;r<5;r++){var x=g[r][L[r]];if(x==="S")break;if(x==="W"){n++;continue;}if(first==null){first=x;n++;}else if(x===first)n++;else break;}
    var pw=w0>=3?SPAY.W[w0-3]:0,ps=first&&n>=3?SPAY[first][n-3]:(first==="c"&&n===2?CH2:0),sym,cnt,m;
    if(pw>=ps){sym="W";cnt=w0;m=pw;}else{sym=first;cnt=n;m=ps;}
    if(m&&cnt===5&&(sym==="W"||sym==="k"))jp=true;
    if(m){var w=Math.round(m*lb);tot+=w;wins.push({li:li,n:cnt,sym:sym,w:w,m:m});}});
  var sc=[];g.forEach(function(col,r){col.forEach(function(x,y){if(x==="S")sc.push([r,y]);});});
  var fs=0;if(sc.length>=3){var sw=Math.round(bet*SSC[Math.min(sc.length,5)-3]);tot+=sw;fs=SFS;wins.push({sc:sc,w:sw});}
  return {tot:tot,wins:wins,fs:fs,jp:jp};
}
CZ.slot={SW:SW,SPAY:SPAY,STRIPS:STRIPS,LINES:LINES,stops:slotStops,eval:evalGrid,FS:SFS,FSM:SFSM,MY:SMY,MYM:SMYM,JPSEED:JPSEED,JPFULL:JPFULL,JPC:JPC}; /* test için */
function gSlot(){
  if(CZ.need(gSlot,1))return;
  document.body.classList.add("g2casino");
  var rnd=CZ.rng(),names=CZ.players(10),sel=0,bet=load("klb.slbet",20),busy=false,auto=0,autoN="",autoB=0,q=[],FS={},FSB={},last={};
  if(DEN.indexOf(bet)<0)bet=20;var jpot=load("klb.jackpot",JPSEED);if(!(jpot>=JPSEED))jpot=JPSEED;
  var SH=0,grid=[[],[],[],[],[]];
  for(var r=0;r<5;r++)for(var y=0;y<3;y++)grid[r][y]=STRIPS[r][Math.floor(rnd()*STRIPS[r].length)];
  function symHTML(k){return '<div class="ssym" data-k="'+k+'">'+SY[k]+'</div>';}
  function frame(){
    $("#gbody").innerHTML='<div class="slot" id="slot"><div class="smq"><span class="lg">KAFKAS 777</span><span class="jp"><small>BÜYÜK İKRAMİYE</small><b id="sjp">'+tl(jpot)+'</b></span></div><div class="sbulb">'+new Array(19).join("<i></i>")+'</div>'+
      '<div class="swin" id="swin">'+[0,1,2,3,4].map(function(r){return '<div class="sreel" id="sr'+r+'"><div class="sstrip">'+grid[r].map(symHTML).join("")+'</div></div>';}).join("")+'<svg class="slines" id="slines" preserveAspectRatio="none" viewBox="0 0 100 100"></svg></div>'+
      '<div class="sinfo"><span id="swho"></span><span>Kazanç <b id="swn">0 ₺</b></span></div></div>'+
      '<div id="sseats"></div><div id="srack"></div><div class="g2ctl"><button class="b primary lg" id="spin">Çevir</button><button class="b" id="sauto">Oto ×10</button><button class="b" id="spay">Ödeme tablosu</button><button class="b" id="sleave">Kalk</button></div><div class="spay" id="spayt" style="display:none"></div>';
    $("#srack").innerHTML=CZ.rack(bet);
    $$("#srack [data-amt]").forEach(function(b){b.onclick=function(){if(busy)return;bet=+b.dataset.amt;save("klb.slbet",bet);G2.snd("chip",.6);$$("#srack [data-amt]").forEach(function(x){x.classList.toggle("on",x===b);});info();payTable();};});
    $("#spin").onclick=function(){spin(names[sel]);};
    $("#sauto").onclick=function(){if(auto){auto=0;this.textContent="Oto ×10";return;}auto=10;autoN=names[sel];autoB=bet;this.textContent="Otoyu durdur";if(!busy)spin(names[sel]);};
    $("#spay").onclick=function(){var t=$("#spayt");t.style.display=t.style.display==="none"?"grid":"none";};
    payTable();
    $("#sleave").onclick=function(){if(busy)return;auto=0;CZ.endTable("Slot",names,gSlot);};
    measure();seats();info();
  }
  /* ödeme tablosu: seçili bahisle (her hat bahis/10) TL olarak; 3 / 4 / 5 sembol */
  function payTable(){var t=$("#spayt");if(!t)return;var lb=bet/10;
    t.innerHTML=SORD.filter(function(k){return SPAY[k];}).reverse().map(function(k){return '<span>'+SNM[k]+' 3/4/5 · '+SPAY[k].map(function(v){return tl(Math.round(v*lb));}).join(" / ")+'</span>';}).join("")+
      (CH2?'<span>2 Kiraz · '+tl(Math.round(CH2*lb))+'</span>':'')+'<span>Elmas 3/4/5 (her yerde) · '+SSC.map(function(v){return tl(v*bet);}).join(" / ")+' + '+SFS+' bedava dönüş (kazanç ×'+SFSM+')</span>'+
      '<span>5 Joker ya da 5 Taç · İKRAMİYE'+(bet<JPFULL?' (bu bahiste %'+Math.round(bet/JPFULL*100)+'’i; '+tl(JPFULL)+' ve üstünde tamamı)':'')+'</span><span>10 hat · Joker her sembolün yerine geçer · geri ödeme ≈ %94 + ikramiye</span>';}
  function measure(){var r=$("#sr0");if(!r)return;var w=r.getBoundingClientRect().width;SH=Math.max(48,Math.min(140,Math.round(w*.92),Math.round(innerHeight*.15)));$("#swin").style.setProperty("--sh",SH+"px");}
  function seats(){var s=$("#sseats");if(!s)return;s.innerHTML=CZ.seats(names,{sel:sel,bet:function(n){return FS[n]?0:0;}});
    $$("#sseats [data-seat]").forEach(function(b){b.onclick=function(){if(busy)return;sel=+b.dataset.seat;seats();info();};});
    names.forEach(function(n,i){if(FS[n]){var e=$('#sseats [data-seat="'+i+'"] .bt');if(e)e.innerHTML='<span class="sfs">'+FS[n]+' bedava dönüş</span>';}});}
  function info(){var w=$("#swho");if(w){var n=names[sel];w.innerHTML=esc(n)+" · bahis "+tl(FS[n]?(FSB[n]||bet):bet)+(FS[n]?' · <span class="sfs">'+FS[n]+' bedava</span>':'');}}
  function spin(n){
    if(!n)return;if(busy){if(q.indexOf(n)<0)q.push(n);return;}
    var free=FS[n]>0,b=free?(FSB[n]||bet):bet; /* bedava dönüş: tetikleyen dönüşün bahsiyle (sonradan bahis büyütülerek şişirilemez) */
    if(!free){if(G2.bal(n)<b)G2.need(n,b);if(G2.bal(n)<b){toast(n+": bakiye yetmiyor.","warn");auto=0;return;}G2.pay(n,-b);jpot+=Math.max(1,Math.round(b*JPC));save("klb.jackpot",jpot);}
    else FS[n]--;
    busy=true;sel=names.indexOf(n);seats();info();$("#sjp").textContent=tl(jpot);$("#swn").textContent="…";$("#slines").innerHTML="";
    var res=slotStops(rnd),r;
    /* nadir sürpriz: gizli ikramiye (ücretli dönüşte, 1/500 → 25 × bahis) */
    var mystery=!free&&rnd()<1/SMY;
    var sc=0,ant=-1;for(r=0;r<5;r++){res[r].forEach(function(x){if(x==="S")sc++;});if(sc>=2&&ant<0&&r<4)ant=r+1;}
    G2.snd("handle",.5);X.sfx("reel",3.2);if(phoneOf(n))phoneSpin(n,true);
    var done=0,sw=$("#slot .swin"),sl=$("#slot");if(sw)sw.classList.add("spin");if(sl)sl.classList.add("spin");
    for(r=0;r<5;r++)(function(r){
      var el=$("#sr"+r+" .sstrip");if(!el){busy=false;return;}var N=9+r*3+(ant>-1&&r>=ant?8:0),st=STRIPS[r],sy=[];
      for(var i=0;i<N;i++)sy.push(st[Math.floor(R()*st.length)]);sy=sy.concat(grid[r].slice()).reverse();
      /* ters sırayla: üstte yeni sonuç, altta eski ekran */
      var fin=res[r].slice(),all=fin.concat(sy.slice(0,N)).concat(grid[r]);
      el.style.transition="none";el.innerHTML=all.map(symHTML).join("");el.style.transform="translateY("+(-(all.length-3)*SH)+"px)";void el.offsetWidth;
      var dur=1100+r*320+(ant>-1&&r>=ant?1500+(r-ant)*500:0);
      el.style.transition="transform "+dur+"ms cubic-bezier(.15,.85,.25,1.04)";el.style.transform="translateY(0px)";
      if(ant>-1&&r===ant)later(function(){X.sfx("tense");CZ.talk("Bir elmas daha…",false);},1100+(r-1)*320);
      later(function(){X.sfx("stop");G2.snd("chip",.25);el.style.transition="none";el.innerHTML=fin.map(symHTML).join("");el.style.transform="none";grid[r]=fin;if(++done===5){if(sw)sw.classList.remove("spin");if(sl)sl.classList.remove("spin");settle(n,res,free,mystery,b);}},dur+30);
    })(r);
  }
  function phoneOf(n){return CZ.phoneOf(n);}
  function settle(n,g,free,mystery,b){
    var ev=evalGrid(g,b),tot=ev.tot*(free?SFSM:1),bigM=tot/b,jw=0;
    /* ikramiye: 100 ₺ ve üstü bahiste tamamı, altında bahis/100 oranında; kalanı makinede kalır */
    if(ev.jp){jw=Math.round(jpot*Math.min(1,b/JPFULL));tot+=jw;}
    if(mystery){tot+=b*SMYM;}
    /* kazanan çizgiler */
    var svg="";ev.wins.forEach(function(w,i){if(w.sc){w.sc.forEach(function(p){mark(p[0],p[1]);});return;}var L=LINES[w.li];
      svg+='<polyline points="'+L.map(function(y,r){return (r*20+10)+","+(y*33.3+16.7);}).join(" ")+'" fill="none" stroke="'+LCOL[w.li]+'" stroke-width="1.4" stroke-linejoin="round" opacity=".9" vector-effect="non-scaling-stroke" style="stroke-width:4px"/>';
      for(var r=0;r<w.n;r++)mark(r,L[r]);});
    function mark(r,y){var c=$("#sr"+r+" .sstrip");if(c&&c.children[y])c.children[y].classList.add("win");}
    $("#slines").innerHTML=svg;
    if(ev.fs){if(!FS[n])FSB[n]=b;FS[n]=(FS[n]||0)+ev.fs;X.sfx("bell");later(function(){CZ.talk(n+": "+ev.fs+" bedava dönüş! Kazançlar iki katı.");},300);}
    if(!FS[n])FSB[n]=0;
    last[n]=tot;
    if(tot){G2.pay(n,tot);countUp(tot);
      if(ev.jp){X.sfx("jackpot");X.confetti();X.sfx("applause",1);over("BÜYÜK İKRAMİYE",jw);CZ.talk(n+" büyük ikramiyeyi vurdu! "+tl(tot)+"!");jpot=Math.max(JPSEED,jpot-jw);save("klb.jackpot",jpot);$("#sjp").textContent=tl(jpot);}
      else if(mystery){X.sfx("jackpot");over("GİZLİ İKRAMİYE",tot);CZ.talk("Gizli ikramiye! "+n+" "+tl(tot)+" kazandı.");}
      else if(bigM>=50){X.sfx("jackpot");X.confetti();X.sfx("applause",.9);over("MEGA KAZANÇ",tot);}
      else if(bigM>=15){X.sfx("bigwin");X.sfx("applause",.5);over("BÜYÜK KAZANÇ",tot);}
      else{X.sfx(bigM>=3?"bigwin":"coins");}
      if(!ev.jp&&!mystery&&bigM<15)CZ.talk(G2.pick(["Kazanç: "+tl(tot)+".","Makine ödüyor! "+tl(tot)+".","Güzel: "+tl(tot)+"."]),false);
    }else{$("#swn").textContent="0 ₺";var sc=0;g.forEach(function(c){c.forEach(function(x){if(x==="S")sc++;});});if(sc===2)X.sfx("ooh");}
    seats();info();if(phoneOf(n))phoneSpin(n,false,tot);
    var wait=tot>=b*15?3400:(tot?1300:700);
    later(function(){busy=false;if(!$("#slot"))return;
      if(q.length){var qn=q.shift();if(pB[qn])bet=pB[qn];spin(qn);return;}
      if(FS[n]>0){later(function(){if(!busy)spin(n);},500);return;}
      if(auto>0&&autoN){auto--;var a=$("#sauto");if(!auto&&a)a.textContent="Oto ×10";if(auto){bet=autoB;spin(autoN);}}
      phones();},wait);
  }
  function countUp(v){var e=$("#swn");if(!e)return;var t0=performance.now(),d=Math.min(2500,600+v/3);(function f(t){var p=Math.min(1,(t-t0)/d);e.textContent=tl(Math.round(v*p));if(p<1)G2.raf(f);})(t0);}
  function over(t,v){var o=mk("div","sover",'<div><small>'+esc(t)+'</small><b>'+tl(v)+'</b></div>');document.body.appendChild(o);setTimeout(function(){o.remove();},3300);}
  /* telefonlar: kendi bahsini seçer, Çevir'e basar; makine sırayla döner */
  G2.phoneGame("slot");var pB={};
  G2.ph.on("samt",function(p,c){var v=+c.v;if(DEN.indexOf(v)>-1)pB[p.n]=v;phones();});
  G2.ph.on("sspin",function(p){if(names.indexOf(p.n)<0)return {ok:false,err:"Masada değilsin."};if(busy&&q.indexOf(p.n)>-1)return {ok:false,err:"Sıradasın."};
    if(!busy){bet=pB[p.n]||bet;var r=$$("#srack [data-amt]");r.forEach(function(x){x.classList.toggle("on",+x.dataset.amt===bet);});}spin(p.n);if(q.indexOf(p.n)>-1)phones();});
  function phoneSpin(n,spinning,tot){var p=phoneOf(n);if(!p)return;G2.ph.priv(p.id,{ui:{k:"Kafkas Slot",bal:G2.bal(n),big:spinning?"Dönüyor…":(tot?"+"+tl(tot):"Bu sefer yok"),bc:spinning?"":(tot?"ok":"no"),
    s:spinning?"Ekrana bak!":(FS[n]?FS[n]+" bedava dönüş kaldı":""),buzz:spinning?"":"s"+Date.now()}});}
  function phones(){names.forEach(function(n){var p=phoneOf(n);if(!p)return;var b=pB[n]||bet;
    G2.ph.priv(p.id,{ui:{k:"Kafkas Slot",bal:G2.bal(n),t:last[n]!=null?("Son dönüş: "+(last[n]?"+"+tl(last[n]):"0 ₺")):"Bahsini seç, kolu çek",
      rows:[DEN.map(function(v){return {l:v+" ₺",k:"samt",v:v,s:"chip",on:v===b};}).slice(0,4),DEN.slice(4).map(function(v){return {l:v+" ₺",k:"samt",v:v,s:"chip",on:v===b};}),[{l:FS[n]?"Bedava çevir ("+FS[n]+")":"Çevir · "+b+" ₺",k:"sspin",s:"p"}]],
      s:q.indexOf(n)>-1?"Sıradasın…":"",note:"İkramiye: "+tl(jpot)+" · 5 Taç ya da 5 Joker kazanır."}});});
    G2.ph.set({type:"msg",title:"Kafkas Slot",k:"Slot",text:"Büyük ikramiye "+tl(jpot),sub:"Telefonundan kolu çek."});}
  if(CZ._slR)removeEventListener("resize",CZ._slR);CZ._slR=function(){if($("#slot"))measure();};addEventListener("resize",CZ._slR);
  G2.amb(true);
  G2.splash("Kafkas Kumarhanesi","Kafkas 777","10 çizgi · Joker · Elmasla bedava dönüş · Büyük ikramiye",null,1900);
  frame();later(measure,60);phones();CZ.talk(G2.pick(["Makine sıcak, kolu çekin.","Büyük ikramiye birikiyor…","Joker sizi bekliyor."]));
}

/* ---------- kayıt ---------- */
X.GAMEFN.zar=gZar;X.GAMEFN.carkifelek=gCark;X.GAMEFN.hilo=gHilo;X.GAMEFN.slot=gSlot;
(function(){function add(after,g){if(X.GAMES.some(function(x){return x.id===g.id;}))return;var i=X.GAMES.map(function(x){return x.id;}).indexOf(after);X.GAMES.splice(i<0?X.GAMES.length-1:i+1,0,g);}
  add("rulet",{id:"slot",ic:"slot",nm:"Kafkas 777",gd:"Beş makaralı slot."});add("slot",{id:"carkifelek",ic:"bigsix",nm:"Para Çarkı",gd:"Sayına oyna, çark dönsün."});
  add("carkifelek",{id:"zar",ic:"dice2",nm:"Zar",gd:"Üç zar, kadeh altında."});add("zar",{id:"hilo",ic:"hilo",nm:"Büyük mü Küçük mü",gd:"Sıradaki kart?"});})();
var H=G2.H2;
H.slot={tags:["1–10 kişi","Sahte ₺","Telefonla da"],steps:["Koltuğuna dokun, bahsini seç (5–500 ₺), <b>Çevir</b>. Bahis 10 hatta eşit bölünür.","Hatta soldan başlayan 3, 4 ya da 5 aynı sembol öder (tutarlar <b>Ödeme tablosu</b>’nda, seçili bahisle). <b>Joker</b> her sembolün yerine geçer.","Ekranın herhangi bir yerinde 3+ <b>Elmas</b>: bahsin 2/10/50 katı ve 8 bedava dönüş (aynı bahisle, kazançlar iki katı).","5 Taç ya da 5 Joker yan yana: <b>Büyük ikramiye</b> (100 ₺ ve üstü bahiste tamamı). Her dönüş ikramiyeyi büyütür. Makinenin geri ödemesi ≈ %94, ikramiyeyle ≈ %96."],tip:"Telefonu olan kendi telefonundan kolu çeker; makine sırayla döner."};
H.zar={tags:["2–10 kişi","Sahte ₺","Telefonla da"],steps:["Koltuğunu seç, fişini seç, masaya dokun: Küçük, Büyük, Tek, Çift, toplam ya da sayı.","Herkes hazır olunca (ya da 25 sn sonra) kadeh sallanır, zarlar açılır.","Küçük 4–10, Büyük 11–17: 1’e 1. Üçlü gelirse ikisi de kaybeder.","Toplam 6–60 kat · Sayı: kaç zarda çıkarsa o kadar kat · Üçlü 30 kat."],tip:"Telefonlu oyuncu bahsini telefondan koyar ve Hazırım’a basar."};
H.carkifelek={tags:["2–10 kişi","Sahte ₺","Telefonla da"],steps:["Sayına oyna: 1, 2, 5, 10, 20 ya da 40. Sayı kaçsa o kadar kat öder.","Çark 54 dilim: 1 çok, 40 tek bir dilim.","<b>×2</b> ya da <b>×7</b> gelirse bahisler yerinde kalır, çark çarpanla yeniden döner."],tip:"Çarpanlar üst üste binebilir."};
H.hilo={tags:["1–10 kişi","Sahte ₺","Telefonla da"],steps:["Masada bir kart açık. Sıradaki kart büyük mü, küçük mü, eşit mi?","Oranlar destede kalan kartlara göre hesaplanır ve tahtada yazar.","Kırmızı/siyah da oynanabilir. As en büyüktür."],tip:"2 açıkken Büyük neredeyse kesin ama az öder; risk alan çok kazanır."};
["slot","zar","carkifelek","hilo"].forEach(function(id){G2.META[id].nw=1;});
X.renderGames();
})();
