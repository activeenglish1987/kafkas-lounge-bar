/* Kafkas Lounge Bar — Texas Hold'em (limitsiz). Sahte para (₺).
   Gizli kartlar telefonda; telefonsuz oyuncu sırası gelince "Kartlarına bak" der.
   Yan potlar, 7 kartlık el değerlendirme, hepsi-girişte kazanma yüzdesi, bot rakipler. */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2,CZ=G2&&G2.cz;if(!CZ)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,toast=X.toast;
var R=Math.random,tl=G2.tl,later=G2.later,every=G2.every;

/* ---------- el değerlendirme ---------- */
var RV={"2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,"10":10,J:11,Q:12,K:13,A:14};
var RN={14:"As",13:"Papaz",12:"Kız",11:"Vale",10:"10",9:"9",8:"8",7:"7",6:"6",5:"5",4:"4",3:"3",2:"2",1:"As"};
var CAT=["Yüksek kart","Per","Döper","Üçlü","Kent","Renk","Ful","Kare","Sıralı renk"];
function sHigh(vs){var h={};vs.forEach(function(v){h[v]=1;if(v===14)h[1]=1;});for(var t=14;t>=5;t--){if(h[t]&&h[t-1]&&h[t-2]&&h[t-3]&&h[t-4])return t;}return 0;}
function ev(cs){
  var cnt={},su={},vs=[];cs.forEach(function(c){var v=RV[c.r];vs.push(v);cnt[v]=(cnt[v]||0)+1;(su[c.s]=su[c.s]||[]).push(v);});
  var fs=null;for(var s in su)if(su[s].length>=5)fs=s;
  var g=Object.keys(cnt).map(function(v){return {v:+v,c:cnt[v]};}).sort(function(a,b){return b.c-a.c||b.v-a.v;});
  var desc=vs.slice().sort(function(a,b){return b-a;});
  function rest(ex,n){var o=[];desc.forEach(function(v){if(ex.indexOf(v)<0&&o.indexOf(v)<0&&o.length<n)o.push(v);});return o;}
  var c,k;
  if(fs){var fv=su[fs].slice().sort(function(a,b){return b-a;}),sf=sHigh(fv);if(sf){c=8;k=[sf];}}
  if(c==null&&g[0].c===4){c=7;k=[g[0].v].concat(rest([g[0].v],1));}
  else if(c==null&&g[0].c===3&&g[1]&&g[1].c>=2){c=6;k=[g[0].v,g[1].v];}
  else if(c==null&&fs){c=5;k=su[fs].slice().sort(function(a,b){return b-a;}).slice(0,5);}
  else if(c==null&&sHigh(vs)){c=4;k=[sHigh(vs)];}
  else if(c==null&&g[0].c===3){c=3;k=[g[0].v].concat(rest([g[0].v],2));}
  else if(c==null&&g[0].c===2&&g[1]&&g[1].c===2){c=2;k=[g[0].v,g[1].v].concat(rest([g[0].v,g[1].v],1));}
  else if(c==null&&g[0].c===2){c=1;k=[g[0].v].concat(rest([g[0].v],3));}
  else if(c==null){c=0;k=desc.slice(0,5);}
  var sc=c;for(var i=0;i<5;i++)sc=sc*15+(k[i]||0);
  return {s:sc,c:c,k:k,fs:fs};
}
function hName(e){var k=e.k;switch(e.c){
  case 0:return "Yüksek kart · "+RN[k[0]];case 1:return RN[k[0]]+" per";case 2:return "Döper · "+RN[k[0]]+" ve "+RN[k[1]];
  case 3:return "Üçlü · "+RN[k[0]];case 4:return "Kent · "+RN[k[0]]+" yüksek";case 5:return "Renk · "+RN[k[0]]+" yüksek";
  case 6:return "Ful · "+RN[k[0]]+" ve "+RN[k[1]];case 7:return "Kare · "+RN[k[0]];case 8:return k[0]===14?"Royal Floş!":"Sıralı renk · "+RN[k[0]]+" yüksek";}return "";}
/* kazanan 5 kart (vurgulamak için) */
function best5(cs,e){var o=[];function take(f){for(var i=0;i<cs.length&&o.length<5;i++){if(o.indexOf(cs[i])<0&&f(cs[i])){o.push(cs[i]);return true;}}return false;}
  if(e.c===8||e.c===4){var h=e.k[0];for(var v=h;v>h-5;v--){var vv=v===1?14:v;take(function(c){return RV[c.r]===vv&&(e.c===4||c.s===e.fs);});}return o;}
  if(e.c===5){e.k.forEach(function(v){take(function(c){return RV[c.r]===v&&c.s===e.fs;});});return o;}
  e.k.forEach(function(v){while(o.length<5&&take(function(c){return RV[c.r]===v;})){}});return o;}
/* pot dağıtımı: her katman (yan pot) yalnızca o katmana kadar koymuş ve elinde kalan oyunculara gider; eşitlikte bölünür,
   bölünmeyen artık fiş butondan sonraki ilk kazanana. S: [{in: koyduğu, live: elinde mi, sc: el puanı}] → kazançlar ve ana pot kazananları */
function potSplit(S,btn){
  var won=S.map(function(){return 0;}),L=[],lv=[],prev=0,main=null;S.forEach(function(s,i){if(s.live)L.push(i);});
  L.forEach(function(i){if(lv.indexOf(S[i].in)<0)lv.push(S[i].in);});lv.sort(function(a,b){return a-b;});
  lv.forEach(function(L0){var amt=0;S.forEach(function(s){amt+=Math.max(0,Math.min(s.in||0,L0)-prev);});
    var el=L.filter(function(i){return S[i].in>=L0;}),m=Math.max.apply(null,el.map(function(i){return S[i].sc;})),ws=el.filter(function(i){return S[i].sc===m;});
    var each=Math.floor(amt/ws.length),rem=amt-each*ws.length;ws.forEach(function(i){won[i]+=each;});
    if(rem)for(var k=1;k<=S.length;k++){var j=(btn+k)%S.length;if(ws.indexOf(j)>-1){won[j]+=rem;break;}}
    if(!main)main=ws;prev=L0;});
  /* güvenlik: çekilenin en yüksek katmanın üstünde kalan fişi (olmamalı) ana pot kazananına */
  var tot=S.reduce(function(a,s){return a+(s.in||0);},0),giv=won.reduce(function(a,b){return a+b;},0);if(main&&tot>giv)won[main[0]]+=tot-giv;
  return {won:won,main:main||[]};
}
CZ.pk={ev:ev,name:hName,best5:best5,pots:potSplit}; /* test için */
/* önceden ölçülmüş: kaba el gücü (yalnız kartlarla) */
function preStr(h){var a=RV[h[0].r],b=RV[h[1].r],hi=Math.max(a,b),lo=Math.min(a,b),s=(hi+lo)/28;if(a===b)s=.5+a/28;if(h[0].s===h[1].s)s+=.06;if(hi-lo===1)s+=.04;return Math.min(1,s);}

/* ---------- stil ---------- */
var css=mk("style");css.textContent=[
".pkt{display:flex;flex-direction:column;gap:.7rem}",
".pkbd{display:flex;flex-direction:column;align-items:center;gap:.35rem;padding:.6rem .4rem .5rem;border-radius:999px;border:1px solid rgba(201,162,90,.35);background:radial-gradient(ellipse at 50% 40%,rgba(255,255,255,.05),rgba(0,0,0,.18));margin:0 auto;min-width:min(100%,24rem)}",
".pkboard{display:flex;gap:.35rem;justify-content:center;min-height:5.5rem}.pkboard .pk{margin-left:0}",
".pkboard .pkslot{display:inline-block;width:3.9rem;height:5.5rem;border-radius:.45rem;border:1px dashed rgba(243,217,160,.25)}",
"@media(min-width:900px) and (min-height:700px){.pkboard{min-height:6.8rem}.pkboard .pkslot{width:4.8rem;height:6.8rem}}",
".pkpot{display:flex;align-items:center;gap:.6rem;font-family:var(--serif);font-weight:700;font-size:1.25rem;color:#fff4dc;min-height:2.2rem}.pkpot small{font-family:Inter,sans-serif;font-size:.62rem;letter-spacing:.25em;color:#c9a25a;text-transform:uppercase}",
".pkpot .stk{position:relative;left:auto;top:auto;transform:none;display:inline-block}",
".pkst-l{font-size:.7rem;color:#e9cf8f;min-height:1rem;text-align:center}",
".pks{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,10.5rem));justify-content:center;gap:.5rem}",
".pkst{position:relative;padding:.45rem .4rem .4rem;border-radius:.9rem;border:1px solid rgba(201,162,90,.3);background:rgba(0,0,0,.28);text-align:center;cursor:pointer;transition:opacity .3s,box-shadow .3s}",
".pkst.act{border-color:#f3d9a0;background:rgba(243,217,160,.1);box-shadow:0 0 1.4rem -.2rem rgba(243,217,160,.6)}",
".pkst.fold{opacity:.42}.pkst.out{opacity:.25}.pkst.won{border-color:#9ff0b9;box-shadow:0 0 1.6rem -.1rem rgba(95,179,122,.8)}",
".pkst .nm{font-family:var(--serif);font-weight:700;font-size:1.02rem;color:#fff4dc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
".pkst .mn{font-size:.72rem;color:#e9cf8f;font-variant-numeric:tabular-nums}",
".pkst .hc{min-height:3.9rem;margin:.25rem 0 .1rem}.pkst .pk{width:2.75rem;height:3.85rem;margin-left:-.9rem}.pkst .pk:first-child{margin-left:0}",
".pkst .pk .ce{font-size:1.45rem}.pkst .pk .ci{font-size:.85rem;left:.2rem}.pkst .pk .ci i{font-size:.7rem}.pkst .pk .ci.ft{display:none}",
".pkst .sx{font-size:.74rem;font-weight:700;min-height:1.05rem;color:#f1e6d0}.pkst .sx.w{color:#9ff0b9}.pkst .sx.l{color:#ff8d98}.pkst .sx.a{color:#ffd36b}",
".pkst .bb{display:flex;align-items:center;justify-content:center;gap:.3rem;min-height:1.6rem;font-size:.75rem;font-weight:800;color:#fff}",
".pkst .bb .cz{width:1.4rem;height:1.4rem;font-size:0}",
".pkst .rl{position:absolute;top:-.55rem;right:-.35rem;min-width:1.35rem;height:1.35rem;padding:0 .25rem;border-radius:999px;display:grid;place-items:center;font-size:.6rem;font-weight:900;background:#f6f0e4;color:#111;box-shadow:0 .1rem .4rem #000}",
".pkst .rl.s{background:#2459b5;color:#fff}.pkst .rl.g{background:#c0262f;color:#fff}",
".pkst .eq{position:absolute;top:-.55rem;left:-.35rem;padding:.05rem .4rem;border-radius:999px;background:#111;border:1px solid #f3d9a0;color:#f3d9a0;font-size:.68rem;font-weight:800}",
".pkst .ph{position:absolute;top:.35rem;left:.4rem;width:.45rem;height:.45rem;border-radius:50%;background:#5fb37a;box-shadow:0 0 .4rem #5fb37a}",
".pkst .tb{position:absolute;left:.6rem;right:.6rem;bottom:.18rem;height:.18rem;border-radius:1rem;background:rgba(255,255,255,.12);overflow:hidden}.pkst .tb i{display:block;height:100%;background:#f3d9a0;transition:width 1s linear}",
".pk.wn{box-shadow:0 0 0 .18rem #f3d9a0,0 0 1.1rem #f3d9a0;transform:translateY(-.3rem);z-index:2}.pk.dm{filter:brightness(.5) saturate(.6)}",
".pkset{display:flex;flex-direction:column;gap:.8rem;align-items:center;text-align:center;color:#f1e6d0}",
".pkset .who{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center}.pkset .who span{padding:.3rem .7rem;border-radius:999px;border:1px solid rgba(201,162,90,.4);background:rgba(0,0,0,.3);font-size:.85rem}",
".pkset .srow{width:100%;max-width:34rem}.pkset .slab{font-size:.68rem;letter-spacing:.25em;text-transform:uppercase;color:#c9a25a;margin-bottom:.35rem}",
".pkset .chips{justify-content:center}",
".pkrank{font-size:.72rem;color:rgba(243,217,160,.75);line-height:1.5;max-width:34rem}",
".pkboard .pkslot{border:1.5px dashed rgba(243,217,160,.45);background:rgba(0,0,0,.14)}",
"@media (orientation:landscape) and (max-height:860px){.pkt{gap:.45rem}.pkbd{padding:.35rem .4rem .3rem}.pkboard{min-height:4.6rem}.pkboard .pk,.pkboard .pkslot{width:3.3rem;height:4.65rem}.pkboard .pk .ce{font-size:1.8rem}.pkst{padding:.3rem .35rem .3rem}.pkst .hc{min-height:3.2rem;margin:.15rem 0 0}.pkst .pk{width:2.3rem;height:3.2rem;margin-left:-.7rem}.pkst .bb{min-height:1.3rem}.pkst .sx{min-height:.95rem;font-size:.7rem}.pkpot{min-height:1.8rem;font-size:1.1rem}}",
"#pkc .turnlab{width:100%;text-align:center;font-family:var(--serif);font-style:italic;color:#f3d9a0}"
].join("\n");document.head.appendChild(css);
X.IC.poker='<rect x="3" y="4" width="11" height="15" rx="1.6" transform="rotate(-8 8.5 11.5)"/><rect x="10" y="5" width="11" height="15" rx="1.6" transform="rotate(8 15.5 12.5)"/><path d="M15.5 10.2c-.9-1.3-2.7-.6-2.4.8.2 1 1.6 1.8 2.4 2.6.8-.8 2.2-1.6 2.4-2.6.3-1.4-1.5-2.1-2.4-.8z"/>';

var PL={
  deal:["Kartlar dağıtılıyor, iyi şanslar.","Yeni el. Körler masada.","Kartlar geliyor, yüzler ciddi.","Bu el kimin olacak? Kartlar geliyor."],
  turn:["{n}, söz sizde.","{n}, kararınız?","{n}, buyurun."],
  raise:["{n} yükseltti! Masa ısınıyor.","{n} artırdı. Gören var mı?","{n} baskı yapıyor.","{n} oyunu büyütüyor!"],
  allin:["{n} HEPSİ dedi! Bütün fişler ortada!","All-in! {n} her şeyini sürdü.","{n} kasayı ortaya itti. Gören?"],
  flop:["Flop geliyor…","İşte flop.","Üç kart açılıyor…"],turn2:["Turn kartı…","Dördüncü kart…"],river:["Ve river…","Son kart: river.","Her şey bu karta bağlı…"],
  show:["Kartlar açılsın!","Görelim bakalım.","Gerçek ortaya çıksın."],
  run:["Hepsi girildi! Kartlar açık, kalanlar geliyor…","Artık bahis yok, sadece şans. Kartları açıyorum."],
  win:["{n} kazandı: {h}.","Tebrikler {n}, {h} ile aldı."],
  fold:["{n} kimseye göstermeden aldı."],
  bot:["Bot düşünüyor…","Bot hesap yapıyor…"]};
function fill(t,n,h){return t.replace("{n}",n).replace("{h}",h||"");}
var BOTN=["Bot Kemal","Bot Leyla","Bot Rıza","Bot Nermin","Bot Cemil"];
var BLINDS=[[5,10],[10,20],[25,50],[50,100]];

function gPoker(){
  if(CZ.need(gPoker,1))return;
  document.body.classList.add("g2casino");
  var humans=CZ.players(8);
  var cfg=load("klb.cfg.poker",{bl:0,bots:-1});if(!BLINDS[cfg.bl])cfg.bl=0;
  var botN=cfg.bots>=0?cfg.bots:(humans.length<2?2:0);botN=Math.min(botN,8-humans.length,BOTN.length);
  G2.amb(true);
  function setup(){
    $("#gbody").innerHTML=CZ.table('<div class="pkset"><div class="who">'+humans.map(function(n){return '<span>'+esc(n)+' · '+tl(G2.bal(n))+'</span>';}).join("")+'</div>'+
      '<div class="srow"><div class="slab">Körler</div><div class="chips" id="pkbl"></div></div>'+
      '<div class="srow"><div class="slab">Bot rakip</div><div class="chips" id="pkbt"></div></div>'+
      '<div class="pkrank">El sıralaması: Royal floş · Sıralı renk · Kare · Ful · Renk · Kent · Üçlü · Döper · Per · Yüksek kart</div>'+
      '<button class="b primary lg" id="pkgo">Masaya otur</button></div>',true);
    X.chipRow($("#pkbl"),BLINDS.map(function(b,i){return {l:b[0]+" / "+b[1]+" ₺",v:i};}),cfg.bl,function(v){cfg.bl=v;});
    var mx=Math.min(8-humans.length,BOTN.length),bo=[];for(var i=0;i<=Math.min(mx,4);i++)bo.push({l:i?String(i):"Yok",v:i});
    X.chipRow($("#pkbt"),bo,botN,function(v){botN=v;});
    $("#pkgo").onclick=function(){if(humans.length+botN<2){toast("En az 2 oyuncu gerekli: bir bot ekle.","warn");return;}cfg.bots=botN;save("klb.cfg.poker",cfg);start();};
    CZ.talk(humans.length<2?"Masada tek kişisiniz. Bot rakip ekleyelim mi?":"Poker masasına hoş geldiniz. Körleri seçin, oturun.");
  }
  G2.splash("Kafkas Kumarhanesi","Texas Hold’em","İki gizli kart, beş ortak kart. En iyi beşli kazanır.",null,1900);
  setup();

  /* ================= oyun ================= */
  var rnd,S=[],btn=-1,deck=[],board=[],street=0,curBet=0,lastRaise=0,actor=-1,phase="idle",hid=0,SB,BB,shown={},peek=null,peekT=0,B={},eqs=null,handNo=0,tleft=0,lastWin=null;
  function isBot(n){return B[n]!=null;}
  function bal(n){return isBot(n)?B[n]:G2.bal(n);}
  function pay(n,d){if(isBot(n))B[n]+=d;else G2.pay(n,d);}
  function start(){
    CZ.out(function(){if(phase==="hand"||phase==="show")S.forEach(function(s){if(s.in)pay(s.n,s.in);s.in=0;});phase="idle";});rnd=CZ.rng();SB=BLINDS[cfg.bl][0];BB=BLINDS[cfg.bl][1];
    S=humans.map(function(n){return {n:n};});
    BOTN.slice(0,botN).forEach(function(n,i){B[n]=1000;S.push({n:n,bot:1,ag:.85+rnd()*.5});});
    /* botları araya serpiştir */
    if(botN&&humans.length>1){var bs=S.filter(function(s){return s.bot;}),hs=S.filter(function(s){return !s.bot;}),o=[];var step=hs.length/bs.length;hs.forEach(function(h,i){o.push(h);if(bs.length&&(i+1)>=step*(o.filter(function(x){return x.bot;}).length+1)-.01)o.push(bs.shift());});S=o.concat(bs);}
    btn=Math.floor(rnd()*S.length)-1;
    $("#gbody").innerHTML=CZ.table('<div class="pkt" id="pkt"><div class="pks" id="pksT"></div><div class="pkbd"><div class="pkboard" id="pkboard"></div><div class="pkpot" id="pkpot"></div><div class="pkst-l" id="pkst"></div></div><div class="pks" id="pksB"></div><div class="g2ctl" id="pkc"></div></div>',true);
    newHand();
  }
  function fresh(){var d=[];["♠","♥","♦","♣"].forEach(function(su){["A","2","3","4","5","6","7","8","9","10","J","Q","K"].forEach(function(r){d.push({r:r,s:su});});});for(var i=d.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1)),t=d[i];d[i]=d[j];d[j]=t;}return d;}
  function inHand(s){return s.hole&&!s.fold&&!s.out;}
  function canAct(s){return inHand(s)&&!s.allin;}
  function live(){return S.filter(inHand);}
  function nxt(i,f){for(var k=1;k<=S.length;k++){var j=(i+k)%S.length;if(f(S[j]))return j;}return -1;}
  function pot(){return S.reduce(function(a,s){return a+(s.in||0);},0);}
  function put(s,a){a=Math.max(0,Math.min(a,bal(s.n)));pay(s.n,-a);s.cb+=a;s.in+=a;if(bal(s.n)<=0)s.allin=true;return a;}

  function newHand(){
    if(phase==="hand")return;
    hid++;handNo++;eqs=null;lastWin=null;peek=null;shown={};
    /* parası biten: insan veresiye alır, bot masadan kalkar */
    S.forEach(function(s){s.out=false;if(s.bot&&B[s.n]<BB){s.out=true;}else if(!s.bot&&G2.bal(s.n)<BB)G2.need(s.n,BB*10);});
    var gone=S.filter(function(s){return s.bot&&s.out;});
    if(gone.length){gone.forEach(function(s){toast(s.n+" battı, masadan kalktı.");});S=S.filter(function(s){return !(s.bot&&s.out);});if(btn>=S.length)btn=S.length-1;}
    if(S.length<2){CZ.talk("Rakip kalmadı. Masa sizin!");X.sfx("applause");later(function(){leave();},2500);return;}
    S.forEach(function(s){s.hole=[];s.fold=false;s.allin=false;s.noRe=false;s.cb=0;s.in=0;s.acted=false;s.last="";s.won=0;s.net=null;s.hn="";s.best=null;s.open=false;s.e=null;});
    deck=fresh();board=[];street=0;phase="hand";
    btn=(btn+1)%S.length;
    var sb=S.length===2?btn:nxt(btn,function(){return true;}),bb=nxt(sb,function(){return true;});
    S[sb].role="s";S[bb].role="g";S.forEach(function(s,i){if(i!==sb&&i!==bb)s.role="";});
    put(S[sb],SB);S[sb].last="Küçük kör";put(S[bb],BB);S[bb].last="Büyük kör";
    curBet=BB;lastRaise=BB;
    if(handNo>1&&handNo%10===1){CZ.talk("Yeni desteler masada.",false);}
    CZ.talk(G2.pick(PL.deal));G2.snd("shuffle",.7);
    var seq=[],k=0,h=hid;for(var r=0;r<2;r++)for(var q=1;q<=S.length;q++)seq.push((btn+q)%S.length);
    render();
    later(function one(){if(h!==hid)return;if(k>=seq.length){nextActor(bb);return;}S[seq[k++]].hole.push(deck.pop());G2.snd(R()<.5?"slide":"card",.6);render();later(one,230);},700);
  }
  function needs(s){return canAct(s)&&(!s.acted||s.cb<curBet);}
  function nextActor(from){
    if(phase!=="hand")return;stopClock();
    if(live().length<=1){winFold();return;}
    var i=nxt(from,needs);
    /* tek kişi kaldıysa ve bahsi eşitse sormaya gerek yok */
    var act=S.filter(canAct);
    if(i<0||(act.length===1&&act[0].cb>=curBet&&live().length>1&&act[0].acted)){endStreet();return;}
    if(act.length===1&&act[0].cb>=curBet&&S.filter(function(s){return inHand(s)&&s.allin;}).length&&!act[0].acted&&street>0){endStreet();return;}
    actor=i;var s=S[i];
    CZ.talk(fill(G2.pick(PL.turn),s.n),!s.bot);
    render();
    if(s.bot){var h=hid,a=actor;later(function(){if(h===hid&&actor===a&&phase==="hand")botMove(s);},900+rnd()*1300);}
    else if(CZ.phoneOf(s.n))startClock(s);
  }
  /* telefonlu oyuncuya 40 sn: süre biterse pas/çekil */
  var clk=null;
  function startClock(s){stopClock();tleft=40;var h=hid,a=actor;clk=every(function(){if(h!==hid||actor!==a){stopClock();return;}tleft--;var m=$("#crpM");if(m){m.textContent=tleft;m.classList.toggle("hot",tleft<=10);}var t=$('.pkst[data-seat="'+a+'"] .tb i');if(t)t.style.width=(100*tleft/40)+"%";
      if(tleft===10)CZ.talk(s.n+", zaman daralıyor.");if(tleft<=5&&tleft>0)X.sfx("tock");if(tleft<=0){stopClock();act(s.n,curBet>s.cb?"f":"c");}},1000);}
  function stopClock(){if(clk){clearInterval(clk);clk=null;}var m=$("#crpM");if(m){m.textContent="";m.classList.remove("hot");}}
  function minTo(){return curBet+Math.max(lastRaise,BB);}
  function r5(v){return Math.max(5,Math.round(v/5)*5);}
  function raiseOpts(s){
    if(s.noRe)return [];
    var max=s.cb+bal(s.n),toCall=Math.min(curBet-s.cb,bal(s.n)),p=pot()+toCall,o=[],mt=minTo();
    if(max<=curBet)return [];
    [mt,curBet+r5(p*.5),curBet+r5(p)].forEach(function(t){t=Math.max(t,mt);if(t<max&&o.indexOf(t)<0)o.push(t);});
    return o.slice(0,3);
  }
  function act(n,t,to){
    if(phase!=="hand"||actor<0||S[actor].n!==n)return false;
    var s=S[actor],toCall=curBet-s.cb,ac=s.cb+bal(s.n);stopClock();peek=null;
    if(t==="a"){to=ac;t=to>curBet?"r":"c";}
    if(t==="r"&&s.noRe)t="c"; /* eksik yükseltmeden sonra yeniden yükseltme yok */
    if(t==="f"){s.fold=true;s.last="Çekildi";G2.snd("slide",.5);if(toCall>0)CZ.talk(s.n+" çekildi.",false);}
    else if(t==="c"){if(toCall<=0){s.last="Pas";G2.snd("chip",.35);}else{var a=put(s,toCall);s.last=s.allin?"Hepsi! "+tl(s.cb):"Gördü "+tl(a);G2.snd("stack",.6);}}
    else if(t==="r"){to=Math.round(+to||0);if(to>=ac)to=ac;else if(to<minTo())to=Math.min(minTo(),ac);
      if(to<=curBet){return act(n,"c");}
      var rs=to-curBet,full=rs>=lastRaise;put(s,to-s.cb);if(full)lastRaise=rs;var was=curBet;curBet=to;
      S.forEach(function(o){if(o===s)return;if(full){o.acted=false;o.noRe=false;}else if(o.acted)o.noRe=true;});
      if(s.allin){s.last="Hepsi! "+tl(to);CZ.talk(fill(G2.pick(PL.allin),n));X.sfx("tense");G2.snd("chips",.8);}
      else{s.last=(was?"Yükseltti ":"Bahis ")+tl(to);if(was)CZ.talk(fill(G2.pick(PL.raise),n),false);G2.snd("stack",.75);}}
    s.acted=true;var from=actor;actor=-1;render();
    var h=hid;later(function(){if(h===hid)nextActor(from);},420);
    return true;
  }
  function endStreet(){
    if(phase!=="hand")return;stopClock();actor=-1;S.forEach(function(s){s.cb=0;s.acted=false;s.noRe=false;if(!s.fold&&!s.allin)s.last="";});curBet=0;lastRaise=BB;
    if(street===3){showdown();return;}
    street++;var h=hid,n=street===1?3:1,run=S.filter(canAct).length<=1;
    if(run&&!eqs){S.forEach(function(s){if(inHand(s))s.open=true;});CZ.talk(G2.pick(PL.run));X.sfx("tense");}
    else CZ.talk(G2.pick(street===1?PL.flop:(street===2?PL.turn2:PL.river)),false);
    if(run)calcEq();
    render();
    later(function(){if(h!==hid)return;var k=0;(function one(){if(h!==hid)return;if(k<n){board.push(deck.pop());k++;G2.snd("card",.75);render();later(one,run?380:260);return;}
      if(run){calcEq();render();if(street===3&&eqs){/* son kart heyecanı */}
        later(function(){if(h===hid)endStreet();},street===2?2600:1700);return;}
      nextActor(btn);})();},run?1400:700);
  }
  function calcEq(){var L=live();if(L.length<2){eqs=null;return;}eqs=equity(L.map(function(s){return s.hole;}),board,board.length>=4?0:500);}
  /* Monte Carlo (son kartta tam sayım) */
  function equity(hands,bd,it){
    var used={};hands.concat([bd]).forEach(function(h){h.forEach(function(c){used[c.r+c.s]=1;});});
    var rest=[];["♠","♥","♦","♣"].forEach(function(su){Object.keys(RV).forEach(function(r){if(!used[r+su])rest.push({r:r,s:su});});});
    var need=5-bd.length,w=hands.map(function(){return 0;}),tot=0;
    function score(b){var sc=hands.map(function(h){return ev(h.concat(b)).s;}),m=Math.max.apply(null,sc),ws=[];sc.forEach(function(v,i){if(v===m)ws.push(i);});ws.forEach(function(i){w[i]+=1/ws.length;});tot++;}
    if(need===0)score(bd);
    else if(need===1)rest.forEach(function(c){score(bd.concat([c]));});
    else for(var t=0;t<it;t++){var d=rest.slice(),b=bd.slice();for(var q=0;q<need;q++){var j=Math.floor(rnd()*d.length);b.push(d.splice(j,1)[0]);}score(b);}
    return w.map(function(x){return Math.round(100*x/tot);});
  }
  function botEq(s){
    var opp=live().length-1;if(!board.length)return Math.pow(preStr(s.hole),Math.max(1,opp*.55))+.04;
    var used={};s.hole.concat(board).forEach(function(c){used[c.r+c.s]=1;});
    var rest=[];["♠","♥","♦","♣"].forEach(function(su){Object.keys(RV).forEach(function(r){if(!used[r+su])rest.push({r:r,s:su});});});
    var w=0,it=160;for(var t=0;t<it;t++){var d=rest.slice();function dr(){return d.splice(Math.floor(rnd()*d.length),1)[0];}
      var b=board.slice();while(b.length<5)b.push(dr());var me=ev(s.hole.concat(b)).s,best=0,tie=0;
      for(var o=0;o<opp;o++){var v=ev([dr(),dr()].concat(b)).s;if(v>best){best=v;}}
      if(me>best)w+=1;else if(me===best)w+=.5;}
    return w/it;
  }
  function botMove(s){
    var e=botEq(s),toCall=curBet-s.cb,p=pot(),odds=toCall/(p+toCall||1),r=rnd(),ag=s.ag,opts=raiseOpts(s),max=s.cb+bal(s.n);
    function raise(ix){if(!opts.length){act(s.n,e>.62?"a":"c");return;}act(s.n,"r",opts[Math.min(ix,opts.length-1)]);}
    if(toCall<=0){
      if(e*ag>.72&&r<.75)raise(e>.85?2:1);else if(e*ag>.55&&r<.4)raise(0);else if(r<.1*ag)raise(1);else act(s.n,"c");return;}
    if(toCall>=bal(s.n)){act(s.n,e>(.5-.1*(ag-1))?"c":"f");return;}
    if(e*ag>odds+.32&&r<.65)raise(e>.8?2:0);
    else if(e+.04*ag>=odds)act(s.n,"c");
    else if(r<.05*ag&&toCall<=BB*3)raise(0);
    else act(s.n,"f");
  }
  function winFold(){
    if(phase!=="hand")return;stopClock();var w=live()[0],p=pot();phase="done";actor=-1;
    pay(w.n,p);w.won=p;S.forEach(function(s){s.net=s.won-s.in;});lastWin={n:w.n,p:p,h:""};
    CZ.talk(fill(G2.pick(PL.fold),w.n));G2.snd("chips",.7);if(p>BB*20)X.sfx("coins");
    render();flyNets();autoNext();
  }
  function showdown(){
    if(phase!=="hand")return;phase="show";actor=-1;var L=live(),bd=board;
    L.forEach(function(s){s.open=true;var e=ev(s.hole.concat(bd));s.e=e;s.hn=hName(e);});
    CZ.talk(G2.pick(PL.show),false);G2.snd("slide",.7);render();
    var h=hid;
    later(function(){if(h!==hid)return;
      /* yan potlar */
      var ps=potSplit(S.map(function(s){return {in:s.in||0,live:inHand(s),sc:s.e?s.e.s:0};}),btn),main=ps.main.map(function(i){return S[i];});
      S.forEach(function(s,i){s.won+=ps.won[i];});
      S.forEach(function(s){if(s.won)pay(s.n,s.won);s.net=s.won-s.in;});
      var top=S.filter(function(s){return s.won>0;}).sort(function(a,b){return b.won-a.won;})[0];
      main.forEach(function(s){s.best=best5(s.hole.concat(bd),s.e);});
      lastWin={n:main.map(function(s){return s.n;}).join(" & "),p:pot(),h:main[0].hn};
      phase="done";
      CZ.talk(main.length>1?("Pot bölündü: "+lastWin.n+" · "+lastWin.h):fill(G2.pick(PL.win),top.n,top.hn));
      var bigE=main[0].e.c;if(bigE>=6)X.sfx("bigwin");else X.sfx(pot()>BB*30?"coins":"ok");if(bigE>=7)X.sfx("applause",.6);
      G2.snd("chips",.8);render();flyNets();autoNext();},1500);
  }
  function flyNets(){later(function(){S.forEach(function(s,i){if(!s.net)return;var e=$('.pkst[data-seat="'+i+'"]');if(e)G2.fly(e,(s.net>0?"+":"")+tl(s.net),s.net>0?"":"neg");});},350);}
  function autoNext(){var h=hid;later(function(){if(h===hid&&phase==="done"&&$("#pkt"))newHand();},9000);}
  function leave(){stopClock();hid++;
    if(phase==="hand"||phase==="show")S.forEach(function(s){if(s.in)pay(s.n,s.in);s.in=0;});
    phase="idle";CZ.endTable("Texas Hold’em",humans,gPoker);}

  /* ---------- çizim ---------- */
  function back(i,j){var k="b"+hid+"_"+i+"_"+j,h='<span class="pk bk"'+(shown[k]?' style="animation:none"':'')+'><i></i></span>';shown[k]=1;return h;}
  function card(c,bk,cls){if(bk)return CZ.cardHTML(c,true);var k=c.r+c.s,h=CZ.cardHTML(c);if(shown[k])h=h.replace('<span class="pk','<span style="animation:none" class="pk');shown[k]=1;if(cls)h=h.replace('class="pk','class="pk '+cls);return h;}
  function render(){
    if(!$("#pkt"))return;
    var bset=[];S.forEach(function(s){if(s.best)bset=bset.concat(s.best);});
    function cl(c){return phase==="done"&&bset.length?(bset.indexOf(c)>-1?"wn":"dm"):"";}
    var bh=board.map(function(c){return card(c,false,cl(c));}).join("");for(var i=board.length;i<5;i++)bh+='<span class="pkslot"></span>';
    $("#pkboard").innerHTML=bh;
    var p=pot();$("#pkpot").innerHTML=p?'<small>Pot</small>'+CZ.stack(p)+'<span>'+tl(p)+'</span>':'<small>Pot</small><span>—</span>';
    var stl=["El başı","Flop","Turn","River"][street]+" · Körler "+SB+"/"+BB+" ₺";
    if(phase==="done"&&lastWin)stl=lastWin.n+" aldı"+(lastWin.h?" · "+lastWin.h:"")+" · "+tl(lastWin.p);
    $("#pkst").textContent=stl;
    var SH=S.map(function(s,i){
      var a=phase==="hand"&&i===actor,ph=!s.bot&&CZ.phoneOf(s.n),cls="pkst"+(a?" act":"")+(s.fold?" fold":"")+(s.out?" out":"")+(phase==="done"&&s.won>0?" won":"");
      var open=s.open&&!s.fold||(peek===i&&!s.fold),hc=(s.hole||[]).map(function(c,j){return open?card(c,false,phase==="done"&&s.best?(s.best.indexOf(c)>-1?"wn":"dm"):""):back(i,j);}).join("");
      var sx=s.last||"",sc="";
      if(phase==="done"||phase==="show"){if(s.net>0){sx="+"+tl(s.net)+(s.hn?" · "+s.hn:"");sc="w";}else if(s.hn){sx=s.hn;sc=s.fold?"":"l";}else if(s.fold)sx="Çekildi";}
      else if(s.allin){sc="a";}
      var rl=i===btn?'<span class="rl">D</span>':(s.role==="s"?'<span class="rl s">KK</span>':(s.role==="g"?'<span class="rl g">BK</span>':''));
      return '<div class="'+cls+'" data-seat="'+i+'">'+(ph?'<i class="ph"></i>':'')+rl+(eqs&&inHand(s)&&phase==="hand"?'<span class="eq">%'+eqs[live().indexOf(s)]+'</span>':'')+
        '<div class="nm">'+esc(s.n)+'</div><div class="mn">'+tl(bal(s.n))+'</div><div class="hc">'+hc+'</div><div class="sx '+sc+'">'+esc(sx)+'</div>'+
        '<div class="bb">'+(s.cb?CZ.chip(s.cb>=500?500:(s.cb>=100?100:(s.cb>=50?50:(s.cb>=20?20:(s.cb>=10?10:5)))))+tl(s.cb):'')+'</div>'+(a&&ph?'<span class="tb"><i style="width:'+(100*tleft/40)+'%"></i></span>':'')+'</div>';});
    var half=Math.ceil(S.length/2);$("#pksT").innerHTML=SH.slice(0,half).join("");$("#pksB").innerHTML=SH.slice(half).reverse().join("");
    $("#pksT").style.setProperty("--n",half);$("#pksB").style.setProperty("--n",Math.max(1,S.length-half));
    $$("#pkt [data-seat]").forEach(function(e){e.onclick=function(){var i=+e.dataset.seat,s=S[i];if(phase!=="hand"||!s.hole||!s.hole.length||s.fold||s.bot)return;
      if(CZ.phoneOf(s.n)){toast(s.n+": kartların telefonunda.");return;}peekAt(i);};});
    controls();phones();
  }
  function peekAt(i){if(X.syncing&&X.syncing())return; /* dokunuş diğer ekrandan geldiyse gizli kart burada açılmaz */
    peek=peek===i?null:i;clearTimeout(peekT);G2.snd("card",.35);if(peek!=null)peekT=later(function(){peek=null;render();},4500);render();}
  function controls(){
    var c=$("#pkc"),h="";if(!c)return;
    if(phase==="hand"&&actor>=0){var s=S[actor];
      if(s.bot)h='<span class="turnlab">'+esc(s.n)+' düşünüyor…</span>';
      else{var toCall=Math.min(curBet-s.cb,bal(s.n)),ro=raiseOpts(s),ph=CZ.phoneOf(s.n);
        if(ph)h+='<span class="turnlab">'+esc(s.n)+' telefonundan oynuyor · ekrandan da oynanabilir</span>';
        else h+='<button class="b" id="pkpeek">'+(peek===actor?"Kartları kapat":"Kartlarına bak")+'</button>';
        h+='<button class="b primary ok lg" data-a="c">'+(toCall>0?"Gör "+tl(toCall):"Pas")+'</button>';
        ro.forEach(function(t){h+='<button class="b lg" data-a="r" data-to="'+t+'">'+(curBet?"Yükselt ":"Bahis ")+tl(t)+'</button>';});
        if(bal(s.n)>toCall&&!s.noRe)h+='<button class="b lg" data-a="a">Hepsi · '+tl(s.cb+bal(s.n))+'</button>';
        h+='<button class="b ox lg" data-a="f">Çekil</button>';}}
    else if(phase==="done")h='<button class="b primary lg" id="pknew">Yeni el</button><button class="b" id="pkleave">Masadan kalk</button>';
    else if(phase==="hand"||phase==="show")h='<span class="turnlab">&nbsp;</span>';
    c.innerHTML=h;
    var e;if((e=$("#pkpeek")))e.onclick=function(){peekAt(actor);};
    if((e=$("#pknew")))e.onclick=newHand;if((e=$("#pkleave")))e.onclick=leave;
    $$("#pkc [data-a]").forEach(function(b){b.onclick=function(){if(actor<0)return;act(S[actor].n,b.dataset.a,+b.dataset.to);};});
  }
  /* ---------- telefonlar ---------- */
  G2.phoneGame("poker");
  G2.ph.on("pk",function(p,c){var s=S[actor];if(phase!=="hand"||!s||s.n!==p.n)return {ok:false,err:"Sıra sende değil."};var v=String(c.v||"");
    if(v.charAt(0)==="r")act(p.n,"r",+v.slice(1));else if(v==="a"||v==="c"||v==="f")act(p.n,v);return null;});
  G2.ph.on("pknew",function(){if(phase==="done")newHand();return null;});
  function phones(){
    S.forEach(function(s,i){if(s.bot)return;var ph=CZ.phoneOf(s.n);if(!ph)return;
      var u={k:"Texas Hold’em · "+["El başı","Flop","Turn","River"][street],bal:bal(s.n)},bt=board.length?board.map(function(c){return c.r+c.s;}).join("  "):"henüz açılmadı";
      u.t="Masa: "+bt;
      if(s.hole&&s.hole.length)u.cards=s.hole.map(function(c){return {r:c.r,s:c.s};});
      if(s.hole&&s.hole.length===2&&!s.fold){var e=ev(s.hole.concat(board));u.big=board.length>=3||e.c>0?hName(e):"";}
      u.list=[["Pot",tl(pot())],["Bu elde koyduğun",tl(s.in||0)]];
      if(phase==="hand"&&i===actor){var toCall=Math.min(curBet-s.cb,bal(s.n)),ro=raiseOpts(s);
        u.s="Sıra sende!"+(toCall>0?" Görmek için "+tl(toCall):"");u.buzz="h"+hid+"s"+street+"a"+actor+"c"+curBet;u.ends=Date.now()+tleft*1000;u.total=40;
        u.rows=[[{l:toCall>0?"Gör "+tl(toCall):"Pas",k:"pk",v:"c",s:"ok"},{l:"Çekil",k:"pk",v:"f",s:"no"}]];
        if(ro.length)u.rows.push(ro.map(function(t){return {l:(curBet?"Yükselt ":"Bahis ")+tl(t),k:"pk",v:"r"+t};}));
        if(bal(s.n)>toCall&&!s.noRe)u.rows.push([{l:"HEPSİ · "+tl(s.cb+bal(s.n)),k:"pk",v:"a",s:"p"}]);}
      else if(phase==="hand"){u.s=s.fold?"Çekildin. Sıradaki eli bekle.":(s.allin?"Hepsi dedin! Kartlar açılıyor…":(actor>=0?"Sıra: "+S[actor].n:"Kartlar geliyor…"));}
      else if(phase==="done"||phase==="show"){u.s=s.net>0?"Kazandın: +"+tl(s.net):(s.net<0?"Bu el: "+tl(s.net):(phase==="show"?"Kartlar açılıyor…":"Berabere"));u.bc=s.net>0?"ok":(s.net<0?"no":"");
        if(phase==="done")u.rows=[[{l:"Yeni el",k:"pknew",s:"p"}]];u.note=lastWin?lastWin.n+" aldı"+(lastWin.h?" · "+lastWin.h:""):"";}
      G2.ph.priv(ph.id,{ui:u});});
    G2.ph.set({type:"msg",title:"Texas Hold’em",k:"Poker",text:"Pot "+tl(pot()),sub:"Kartların telefonunda."});
  }
}

/* ---------- kayıt ---------- */
X.GAMEFN.poker=gPoker;
(function(){if(!X.GAMES.some(function(x){return x.id==="poker";})){var i=X.GAMES.map(function(x){return x.id;}).indexOf("bj");X.GAMES.splice(i<0?X.GAMES.length:i+1,0,{id:"poker",ic:"poker",nm:"Texas Hold’em",gd:G2.META.poker.gd});}
  var g=X.GAMES.filter(function(x){return x.id==="poker";})[0];g.ic="poker";g.nm="Texas Hold’em";g.tag="";})();
G2.H2.poker={tags:["2–8 kişi","Sahte ₺","Telefonla da","Bot rakip"],steps:[
  "Herkese 2 gizli kart gelir. Telefonu olan kartını telefonda görür; telefonsuz oyuncu sırası gelince <b>Kartlarına bak</b>’a basar (4 sn görünür).",
  "Ortaya 5 ortak kart açılır: önce 3 (<b>flop</b>), sonra 1 (<b>turn</b>), sonra 1 (<b>river</b>). Her açılışta bahis turu olur.",
  "Sıran gelince: <b>Pas</b> (bahis yoksa), <b>Gör</b> (bahsi eşitle), <b>Yükselt</b> ya da <b>Çekil</b>. <b>Hepsi</b> bütün paranı sürer.",
  "Sonunda 2 kartın ve 5 ortak karttan en iyi beşliyi yapan potu alır. Herkes çekilirse kalan alır."],
  tip:"Güçlüden zayıfa: Royal floş, Sıralı renk, Kare, Ful, Renk, Kent, Üçlü, Döper, Per, Yüksek kart. Hepsi denince kazanma yüzdeleri ekranda görünür."};
G2.META.poker.nw=1;
X.renderGames();
})();
