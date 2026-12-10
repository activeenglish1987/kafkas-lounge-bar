/* Kafkas Lounge Bar — kumarhane katmanı (sahte ₺):
   giriş lobisi (canlı masalar, kurpiyer), üç kademeli jackpot (MINI / MAJOR / GRAND), VIP seviyeleri,
   büyük kazanç ekranı, kazanma serisi, hediye çarkı ve masaya uçan fişler.
   Oyun dosyalarına dokunmaz: G2.pay ve oyun salonu çizimini sarar. */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2;if(!G2||!G2.cz)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,toast=X.toast,tl=G2.tl;
var R=Math.random; /* yükleme anındaki asıl zar: oyunun tohumlu dizisini tüketmez */
var V=G2.vip={};
function lite(){return document.documentElement.classList.contains("lite");}
function cur(){return X.curGame?X.curGame():null;}
function isCasino(){var g=cur(),m=g&&G2.META&&G2.META[g];return !!(m&&m.c==="kumar"&&g!=="poker");}

/* ---------- jackpot ---------- */
var JPD={grand:{s:50000,c:.003,p:1/700000,nm:"GRAND"},major:{s:10000,c:.006,p:1/90000,nm:"MAJOR"},mini:{s:1000,c:.012,p:1/6000,nm:"MINI"}};
var JK=["grand","major","mini"];
var JP=load("klb.jp",null);if(!JP||typeof JP!=="object")JP={};
JK.forEach(function(k){if(!(JP[k]>=JPD[k].s))JP[k]=JPD[k].s+Math.floor(R()*JPD[k].s*.4);});
var jpDirty=true;function jpSave(){save("klb.jp",JP);jpDirty=false;}
function jpFeed(n,b){
  JK.forEach(function(k){JP[k]+=b*JPD[k].c;});jpDirty=true;
  /* masa oturumundaysa zar iki ekranda aynı (G2.txRand): ikisi de aynı kararı verir, ödeme anahtarla bir kez yapılır */
  var hit=null;for(var i=0;i<JK.length&&!hit;i++){var k=JK[i],z=G2.txRand?G2.txRand("jp"+k):null;if((z==null?R():z)<1-Math.pow(1-JPD[k].p,b))hit=k;}
  if(hit)jpWin(n,hit);
}
function jpWin(n,k){
  var amt=Math.floor(JP[k]);JP[k]=JPD[k].s;jpSave();
  /* para hemen (oturum kapanmadan, anahtarla tek sefer); kutlama biraz sonra */
  if(G2.payK)G2.payK("jp"+G2.txKey()+k,n,amt);else payRaw(n,amt);
  setTimeout(function(){
    celebrate({k:"JACKPOT",t:JPD[k].nm+" JACKPOT",who:n,amt:amt,cls:"jp "+k,snd:"jackpot",ms:6500});
    G2.say(k==="grand"?n+", grand jackpot sizin! İnanılmaz!":n+", "+k+" jackpot sizin! Tebrikler.");
  },2200);
}
V.jackpot=function(n,k){jpWin(n||(X.guests()[0]||"Misafir"),JPD[k]?k:"mini");}; /* deneme */
function jpPaint(){
  $$("[data-jp]").forEach(function(e){var v=Math.floor(JP[e.dataset.jp]||0),s=tl(v);if(e.textContent!==s)e.textContent=s;});
}

/* ---------- VIP seviyeleri: toplam bahis ---------- */
var LV=[{n:"Bronz",t:0,c:"#b9824f"},{n:"Gümüş",t:2500,c:"#d4d9e0",b:250},{n:"Altın",t:10000,c:"#f0c75e",b:1000},{n:"Platin",t:30000,c:"#9fe6e6",b:2500},{n:"Elmas",t:100000,c:"#c8b6ff",b:10000}];
var VIP=load("klb.vip",{});if(!VIP||typeof VIP!=="object")VIP={};
var vipT=0;function vipSave(){clearTimeout(vipT);vipT=setTimeout(function(){save("klb.vip",VIP);},1500);}
function lvOf(n){var w=VIP[n]||0,i=0;for(var k=0;k<LV.length;k++)if(w>=LV[k].t)i=k;return i;}
V.level=function(n){return LV[lvOf(n)];};
function vipAdd(n,b){var a=lvOf(n);VIP[n]=(VIP[n]||0)+b;vipSave();var z=lvOf(n);if(z>a&&lvPay(n,z))setTimeout(function(){levelUp(n,z);},1800);}
/* seviye ikramı bir kez: gece kaydında işaretli (iki ekran aynı ikramı ödemez) */
function lvPay(n,i){var N=X.night?X.night():null;if(N&&N.vipb&&(N.vipb[n]||0)>=i)return false;
  if(X.NX)X.NX.max("vipb\t"+String(n).replace(/\t/g," "),i); /* en büyük seviye: iki ekranda aynı olay, bir kez */
  var L=LV[i];if(L.b){if(G2.payK)G2.payK("lv"+n+i,n,L.b);else payRaw(n,L.b);}return true;}
function levelUp(n,i){
  var L=LV[i];
  celebrate({k:"VIP "+L.n.toLocaleUpperCase("tr-TR"),t:"Yeni seviye",who:n,amt:L.b||0,pre:"Hoş geldin ikramı +",cls:"lv",snd:"bell",ms:4200});
  G2.say(i>=4?n+", artık Elmas üyesiniz! Kasa size özel ikram hazırladı.":n+", artık "+L.n+" üyesiniz. Kasadan ikramınız var.");
}
function badgeHTML(n){var i=lvOf(n);return i?'<i class="vipb" style="--vc:'+LV[i].c+'" title="VIP '+esc(LV[i].n)+'"></i>':"";}
function badges(){var gb=$("#gbody");if(!gb)return;
  $$(".seat2 .n,.bjs .nm,.pkst .nm",gb).forEach(function(e){if(e.querySelector(".vipb"))return;var n=e.textContent.trim();if(n&&lvOf(n))e.insertAdjacentHTML("afterbegin",badgeHTML(n));});}
var moT=0;
addEventListener("load",function(){var gb=$("#gbody");if(!gb||!window.MutationObserver)return;
  new MutationObserver(function(){if(moT)return;moT=requestAnimationFrame(function(){moT=0;badges();});}).observe(gb,{childList:true,subtree:true});});

/* ---------- para kancası: bahis → VIP + jackpot; ödeme → büyük kazanç + seri ---------- */
var payRaw=G2.pay;
var ST={},WN={},STK={},resetT=0;
G2.pay=function(n,d){payRaw(n,d);try{hook(n,d);}catch(e){}};
/* kasadan veresiye kazanç sayılmaz */
var inNeed=0,needRaw=G2.need;
if(needRaw)G2.need=function(){inNeed++;try{return needRaw.apply(this,arguments);}finally{inNeed--;}};
function hook(n,d){
  if(!d||inNeed||!isCasino())return;
  /* iki ekran da besler: jackpot kararı oturum zarıyla (G2.txRand) aynı, ödeme anahtarla bir kez (g2-sync.js) */
  if(d<0){var b=-d;ST[n]=(ST[n]||0)+b;vipAdd(n,b);jpFeed(n,b);return;}
  var w=WN[n]||(WN[n]={s:0,t:0});w.s+=d;clearTimeout(w.t);w.t=setTimeout(function(){flush(n);},1300);
}
function flush(n){
  var w=WN[n];if(!w)return;delete WN[n];var st=ST[n]||0,got=w.s;
  if(w.lose){ST[n]=0;return;} /* iade aldı ama eli kaybetti */
  if(got>st+.5){var net=got-st,m=st>0?got/st:0;ST[n]=0;
    STK[n]=(STK[n]||0)+1;streak(n,STK[n]);
    if(st>0&&m>=10&&net>=250&&cur()!=="slot")setTimeout(function(){bigWin(n,net,m);},700);
    /* aynı turda kaybedenlerin hesabını kapat */
    clearTimeout(resetT);resetT=setTimeout(function(){Object.keys(ST).forEach(function(k){if(ST[k]>0&&!WN[k]){ST[k]=0;STK[k]=0;}});},2500);
  }else if(Math.abs(got-st)<.5)ST[n]=0;else ST[n]=Math.max(0,st-got);
}
/* el sonu: masa kaybedeni "-" ile işaretler (rulet/zar/çark koltuğu, blackjack) → seri ve bahis hesabı sıfırlanır */
var flyRaw=G2.fly;
G2.fly=function(el,txt,cls){var r=flyRaw.apply(this,arguments);
  try{if(cls==="neg"&&isCasino()&&el&&el.closest){var s=el.closest(".seat2,.bjs"),ne=s&&s.querySelector(".n,.nm");if(ne)lost(ne.textContent.trim());}}catch(e){}
  return r;};
function lost(n){if(!n)return;STK[n]=0;if(WN[n])WN[n].lose=true;else ST[n]=0;}
X.onStop(function(){ST={};Object.keys(WN).forEach(function(k){clearTimeout(WN[k].t);});WN={};});
function seatEl(n){var l=$$(".seat2 .n,.bjs .nm,.pkst .nm");for(var i=0;i<l.length;i++)if(l[i].textContent.trim()===n)return l[i].closest(".seat2,.bjs,.pkst")||l[i];return null;}
function streak(n,k){
  if(k<3)return;var s=seatEl(n);
  if(s)G2.fly(s,k+" el üst üste!","gold");
  if(k===3||k===5||k===8){X.sfx("bell");G2.say(G2.pick([n+" ısındı, üst üste kazanıyor.",n+" bu gece durdurulamıyor.","Masa "+n+" ile yanıyor."]));}
}
function bigWin(n,net,m){
  var t=m>=60?"EFSANE KAZANÇ":(m>=25?"MEGA KAZANÇ":"BÜYÜK KAZANÇ");
  celebrate({k:t,t:"×"+Math.round(m),who:n,amt:net,cls:m>=25?"mega":"big",snd:"bigwin",ms:m>=25?5200:4200});
  G2.say(G2.pick([n+", büyük kazanç! Tebrikler.","Kasa sarsıldı. "+n+" kazandı.",n+" masayı patlattı."]));
}

/* ---------- kutlama ekranı: altın ışınlar, yağan paralar, sayan tutar ---------- */
var winEl=null;
function celebrate(o){
  if(winEl){winEl.remove();winEl=null;}
  var d=mk("div","g2win "+(o.cls||""),'<canvas></canvas><div class="rays"></div><div class="in"><div class="k"></div><div class="t"></div><div class="who"></div><div class="amt"></div><div class="tap">devam etmek için dokun</div></div>');
  $(".k",d).textContent=o.k;$(".t",d).textContent=o.t||"";$(".who",d).textContent=o.who||"";
  document.body.appendChild(d);winEl=d;
  X.sfx(o.snd||"bigwin");setTimeout(function(){X.sfx("applause",.8);},500);
  var amt=$(".amt",d),t0=performance.now(),dur=Math.min(3200,1200+o.amt/8),last=0,pre=o.pre||"";
  (function up(t){if(!d.parentNode)return;var p=Math.min(1,(t-t0)/dur),v=Math.round(o.amt*(1-Math.pow(1-p,3)));amt.textContent=pre+tl(v);
    if(t-last>110&&p<1){last=t;X.sfx("diamond",.5);}if(p<1)requestAnimationFrame(up);})(t0);
  coins($("canvas",d),o.cls&&o.cls.indexOf("lv")>=0?30:(lite()?40:90));
  var done=false;function fin(){if(done)return;done=true;d.classList.add("out");setTimeout(function(){d.remove();if(winEl===d)winEl=null;},420);}
  d.onclick=fin;setTimeout(fin,o.ms||4200);
}
V.celebrate=celebrate;
function coins(cv,count){
  var c=cv.getContext("2d");if(!c)return;var W=cv.width=innerWidth,H=cv.height=innerHeight,s=Math.max(14,Math.min(W,H)/34),P=[];
  for(var i=0;i<count;i++)P.push({x:R()*W,y:-R()*H*1.2-s,v:2+R()*4,a:R()*6.3,w:.05+R()*.12,r:s*(.7+R()*.5),dx:(R()-.5)*1.2});
  var t0=performance.now();
  (function f(t){if(!cv.isConnected)return;c.clearRect(0,0,W,H);var alive=false;
    for(var i=0;i<P.length;i++){var p=P[i];p.y+=p.v;p.x+=p.dx;p.v+=.06;p.a+=p.w;if(p.y<H+p.r)alive=true;
      var sx=Math.abs(Math.cos(p.a))*p.r+1;c.save();c.translate(p.x,p.y);
      c.beginPath();c.ellipse(0,0,sx,p.r,0,0,6.283);c.fillStyle="#a87420";c.fill();
      c.beginPath();c.ellipse(0,0,sx*.8,p.r*.8,0,0,6.283);c.fillStyle=Math.cos(p.a)>0?"#ffd968":"#e9b23f";c.fill();
      if(sx>p.r*.45){c.fillStyle="rgba(120,74,10,.8)";c.font="700 "+Math.round(p.r)+"px Georgia,serif";c.textAlign="center";c.textBaseline="middle";c.fillText("₺",0,1);}
      c.restore();}
    if(alive&&t-t0<9000)requestAnimationFrame(f);})(t0);
}

/* ---------- masaya uçan fiş ---------- */
document.addEventListener("click",function(e){
  if(!document.body.classList.contains("g2casino")||!e.target.closest)return;
  var t=e.target.closest("#rboard button,.bbd button,#bjbet");if(!t)return;
  var src=$(".rack button.on .cz");if(!src)return;
  var dst=t.id==="bjbet"?($(".bjs.sel .bet")||$(".bjs.sel")):t;if(!dst)return;
  var a=src.getBoundingClientRect(),b=dst.getBoundingClientRect();if(!a.width||!b.width)return;
  var f=src.cloneNode(true);f.classList.add("czfly");f.style.left=a.left+"px";f.style.top=a.top+"px";f.style.width=a.width+"px";f.style.height=a.height+"px";
  document.body.appendChild(f);
  var dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
  requestAnimationFrame(function(){f.style.transform="translate("+dx+"px,"+dy+"px) scale(.7) rotate("+(R()*120-60)+"deg)";f.style.opacity=".2";});
  setTimeout(function(){f.remove();},460);
},true);

/* ---------- hediye çarkı: her misafire 30 dakikada bir ---------- */
var GIFT_MS=30*60*1000;
var SEG=[{v:100,w:5},{v:500,w:3},{v:150,w:5},{v:1000,w:1.2},{v:200,w:5},{v:250,w:4},{v:2500,w:.35},{v:300,w:4}];
var SEGC=["#6e1622","#1b5e3f","#6e1622","#c9a23f","#1b5e3f","#6e1622","#111","#1b5e3f"];
function gifts(){var g=load("klb.gift",{});return g&&typeof g==="object"?g:{};}
function giftLeft(n){var t=gifts()[n]||0;return Math.max(0,GIFT_MS-(Date.now()-t));}
function giftReady(){return (X.guests?X.guests():[]).filter(function(n){return !giftLeft(n);});}
function giftLabel(){var gs=X.guests?X.guests():[];if(!gs.length)return "Hediye çarkı";var r=giftReady().length;
  if(r)return "Hediye çarkı · "+r+" kişi hazır";var m=Math.min.apply(null,gs.map(giftLeft));return "Hediye çarkı · "+Math.ceil(m/60000)+" dk";}
V.gift=function(){
  var gs=X.guests?X.guests():[];if(!gs.length){toast("Önce misafirleri ekle.","warn");X.editGuests(function(){X.renderGames();});return;}
  var seg=360/SEG.length,grad=SEG.map(function(s,i){return SEGC[i]+" "+(i*seg)+"deg "+((i+1)*seg)+"deg";}).join(",");
  var lab=SEG.map(function(s,i){return '<span style="transform:rotate('+((i+.5)*seg)+'deg)"><b>'+s.v.toLocaleString("tr-TR")+'</b></span>';}).join("");
  X.modal('<h3>Hediye çarkı</h3><p class="mnote">Kasanın ikramı: her misafir yarım saatte bir çevirir.</p><div class="gfw"><i class="gfp"></i><div class="gfd" id="gfd" style="background:conic-gradient('+grad+')">'+lab+'<em>KAFKAS</em></div></div>'+
    '<div class="gfn" id="gfn">'+gs.map(function(n){var l=giftLeft(n);return '<button class="chip'+(l?" off":"")+'" data-gn="'+esc(n)+'"'+(l?" disabled":"")+'>'+esc(n)+(l?" · "+Math.ceil(l/60000)+" dk":"")+'</button>';}).join("")+'</div>'+
    '<div class="act"><button class="b primary" id="gfgo" disabled>Çevir</button><button class="b" id="gfx">Kapat</button></div>');
  var who=null,busy=false,rot=0;
  $$("#gfn [data-gn]").forEach(function(b){b.onclick=function(){if(busy)return;$$("#gfn .chip").forEach(function(x){x.classList.remove("on");});b.classList.add("on");who=b.dataset.gn;$("#gfgo").disabled=false;};});
  var r=giftReady();if(r.length===1){var b1=$('#gfn [data-gn="'+r[0].replace(/"/g,'\\"')+'"]');if(b1)b1.click();}
  $("#gfx").onclick=function(){if(!busy)X.closeM();};
  $("#gfgo").onclick=function(){
    if(!who||busy||giftLeft(who))return;busy=true;this.disabled=true;
    var tw=SEG.reduce(function(a,s){return a+s.w;},0),x=R()*tw,i=0;for(;i<SEG.length-1;i++){x-=SEG[i].w;if(x<0)break;}
    var g=gifts();g[who]=Date.now();save("klb.gift",g);
    rot=360*7+(360-(i+.5)*seg)+(R()-.5)*seg*.6;var d=$("#gfd");d.style.transform="rotate("+rot+"deg)";
    var tk=setInterval(function(){X.sfx("diamond",.4);},120);setTimeout(function(){clearInterval(tk);},4200);
    var n=who,v=SEG[i].v;
    setTimeout(function(){busy=false;payRaw(n,v);X.closeM();celebrate({k:"HEDİYE",t:"Kasanın ikramı",who:n,amt:v,pre:"+",cls:"lv",snd:"bigwin",ms:3600});G2.say(n+", kasadan hediye.");X.renderGames();},5200);
  };
};

/* ---------- giriş lobisi ---------- */
var TABLES=[["rulet","Tek sıfır · Min 5 ₺ · Maks 5.000 ₺"],["bj","Min 5 ₺ · 3’e 2 · 17’de durur"],["poker","Körler 5/10 ₺’den"],["slot","5 makara · 10 hat"],["zar","Sic Bo · 3 zar"],["carkifelek","×40’a kadar"],["hilo","Seri büyür"]];
function lobbyHTML(){
  var gs=X.guests?X.guests():[],nm={};X.GAMES.forEach(function(g){nm[g.id]=g.nm;});
  var vip=gs.map(function(n){return {n:n,s:X.chips(n),i:lvOf(n),w:VIP[n]||0};}).sort(function(a,b){return b.s-a.s;});
  var h='<div class="czlobby"><div class="czhero" style="background-image:url(casino/lobby/hero.webp)"><div class="czl">'+
    '<div class="czsign"><small>Kafkas</small><b>CASINO</b><em>Canlı kurpiyer · 7 masa · sahte ₺, gerçek heyecan</em></div>'+
    '<div class="czjp">'+JK.map(function(k){return '<div class="'+k+'"><span>'+JPD[k].nm+'</span><b data-jp="'+k+'"></b></div>';}).join("")+'</div></div>'+
    '<div class="czel"><video class="dv" src="casino/dealer/r_idle.mp4" poster="casino/dealer/r_idle.jpg" muted loop playsinline autoplay preload="metadata" disableremoteplayback></video><span><small>Canlı · kurpiyeriniz</small>Elena</span></div></div>';
  h+='<div class="czbar"><div class="czvip">'+(vip.length?vip.slice(0,6).map(function(p){var L=LV[p.i],N=LV[p.i+1],pr=N?Math.min(100,Math.round((p.w-L.t)/(N.t-L.t)*100)):100;
      return '<div class="cv" style="--vc:'+L.c+'"><i class="vipb" style="--vc:'+L.c+'"></i><span class="n">'+esc(p.n)+'</span><span class="m">'+tl(p.s)+'</span><span class="lv">'+L.n+'</span><span class="pb"><i style="width:'+pr+'%"></i></span></div>';}).join(""):'<div class="czempty">Misafirleri ekle: herkes kasadan 1.000 ₺ ile masaya oturur.</div>')+
    '</div><div class="czact"><button class="b primary" id="czgift">'+esc(giftLabel())+'</button><button class="b" id="czcash">Kasa</button></div></div>';
  h+='<div class="g2sec">Canlı masalar</div><div class="cztables">'+TABLES.filter(function(t){return nm[t[0]];}).map(function(t,i){
    return '<button class="czt'+(i===0?" big":"")+'" data-czg="'+t[0]+'" style="background-image:url(casino/lobby/'+t[0]+'.webp)"><span class="live"><i></i>'+(t[0]==="slot"?"AÇIK":"CANLI")+'</span>'+
      '<span class="nm">'+esc(nm[t[0]])+'</span><span class="lim">'+t[1]+'</span>'+(gs.length?'<span class="pl">'+Math.min(gs.length,t[0]==="bj"?7:10)+' oyuncu'+(t[0]==="rulet"||t[0]==="bj"||t[0]==="poker"?' · Elena':'')+'</span>':'')+'</button>';}).join("")+'</div></div>';
  return h;
}
var baseRender=X.renderGames;
X.renderGames=function(){
  baseRender.apply(this,arguments);
  var box=$("#games");if(!box)return;var cat=load("klb.hubcat","hepsi");
  var old=$(".czlobby",box);if(old)old.remove();
  if(cat!=="hepsi"&&cat!=="kumar")return;
  /* masalar lobide: alttaki kumarhane kartlarını kaldır */
  $$(".g2c.casino",box).forEach(function(c){c.remove();});
  $$(".g2grid",box).forEach(function(g){if(!g.children.length){var s=g.previousElementSibling;if(s&&s.classList.contains("g2sec"))s.remove();g.remove();}});
  box.insertAdjacentHTML("afterbegin",lobbyHTML());
  $$("[data-czg]",box).forEach(function(b){b.onclick=function(){X.openGame(b.dataset.czg);};});
  $("#czgift").onclick=V.gift;$("#czcash").onclick=G2.cashier;
  jpPaint();
};
if($("#games")&&$("#games").children.length)X.renderGames();

/* ---------- canlı sayaçlar, oyun çubuğunda jackpot, lobi videosu ---------- */
var tick=0;
setInterval(function(){
  tick++;
  var lob=$(".czlobby"),inGame=$("#gameov")&&$("#gameov").classList.contains("on");
  /* diğer masalardan gelen katkı: sayaç hep canlı */
  if(lob||isCasino()){JP.mini+=R()*2.2;JP.major+=R()*1.6;JP.grand+=R()*3.1;jpDirty=true;}
  if(isCasino()){if(!$("#gjp")){var gb=$(".gbar"),hw=$("#ghow");if(gb&&hw){var p=mk("div","gjp",'<span>GRAND</span><b data-jp="grand"></b>');p.id="gjp";gb.insertBefore(p,hw);}}}
  else{var o=$("#gjp");if(o)o.remove();}
  jpPaint();
  if(jpDirty&&tick%15===0)jpSave();
  if(lob){var v=$(".czel video",lob),show=!inGame&&lob.offsetParent!==null;
    if(v){if(show&&v.paused){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});}else if(!show&&!v.paused)v.pause();}
    if(tick%20===0){var gbtn=$("#czgift");if(gbtn)gbtn.textContent=giftLabel();}}
},1000);
addEventListener("pagehide",function(){save("klb.jp",JP);save("klb.vip",VIP);});

/* ---------- stil ---------- */
var css=mk("style");css.textContent=[
/* lobi */
".czlobby{display:flex;flex-direction:column;gap:.8rem}",
".czhero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;align-items:stretch;min-height:16rem;padding:1.3rem;border-radius:1.5rem;overflow:hidden;background:#120a05 center/cover no-repeat;border:.32rem dotted rgba(255,214,130,.85);box-shadow:0 0 0 .2rem #2a1708,0 0 2.2rem -.3rem rgba(255,196,90,.55),inset 0 0 0 .2rem #2a1708}",
".czhero::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,5,2,.92),rgba(10,5,2,.45) 55%,rgba(10,5,2,.75)),linear-gradient(0deg,rgba(0,0,0,.75),transparent 55%)}",
".czhero>*{position:relative}",
".czl{display:flex;flex-direction:column;justify-content:space-between;gap:1rem;min-width:0}",
".czsign small{display:block;font-size:.8rem;letter-spacing:.55em;text-transform:uppercase;color:#f3d9a0}",
".czsign b{display:block;font-family:var(--serif);font-weight:700;font-size:clamp(2.8rem,8vw,4.6rem);line-height:.95;letter-spacing:.06em;color:#fff3cf;text-shadow:0 0 .3rem #ffd27a,0 0 1.2rem rgba(255,180,60,.8),0 0 2.6rem rgba(200,60,40,.6)}",
".czsign em{display:block;margin-top:.4rem;font-family:var(--serif);font-size:1.05rem;color:#f1e6d0;opacity:.9}",
".czjp{display:flex;flex-direction:column;gap:.35rem;max-width:22rem}",
".czjp>div{display:flex;align-items:center;justify-content:space-between;gap:.8rem;padding:.35rem .9rem;border-radius:.7rem;background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,.8));border:1px solid rgba(243,217,160,.45)}",
".czjp span{font-size:.7rem;font-weight:800;letter-spacing:.3em;color:#f3d9a0}.czjp b{font-family:var(--serif);font-size:1.3rem;color:#fff4dc;font-variant-numeric:tabular-nums;white-space:nowrap}",
".czjp .grand{border-color:#f0c75e;background:linear-gradient(180deg,#5a1018,#22060a);box-shadow:0 0 1.2rem -.2rem rgba(240,199,94,.6)}.czjp .grand b{font-size:1.75rem;color:#ffe29a;text-shadow:0 0 .8rem rgba(255,200,90,.7)}",
".czjp .major b{color:#cfe6ff}",
".czel{position:relative;width:min(13rem,30vw);border-radius:1rem;overflow:hidden;border:1px solid rgba(243,217,160,.55);background:#0b0705 url(casino/dealer/r_idle.jpg) 58% 30%/cover;box-shadow:0 1rem 2rem -1rem #000}",
".czel video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:58% 30%;opacity:0;transition:opacity .6s}.czel video.on{opacity:1}",
".czel span{position:absolute;left:0;right:0;bottom:0;padding:1.4rem .7rem .5rem;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent);font-family:var(--serif);font-weight:700;font-size:1.25rem;color:#fff4dc}.czel small{display:block;font-family:Inter,sans-serif;font-weight:600;font-size:.58rem;letter-spacing:.25em;text-transform:uppercase;color:#f3d9a0}",
".czbar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.8rem;align-items:center;padding:.7rem .9rem;border-radius:1.1rem;border:1px solid var(--line2);background:linear-gradient(165deg,#1c130b,#0d0906)}",
".czvip{display:flex;gap:.45rem;overflow-x:auto;scrollbar-width:none;min-width:0}.czvip::-webkit-scrollbar{display:none}",
".czvip .cv{flex:0 0 auto;display:grid;grid-template-columns:auto 1fr;grid-template-areas:'b n' 'm m' 'l l' 'p p';column-gap:.35rem;padding:.4rem .65rem;border-radius:.8rem;border:1px solid color-mix(in srgb,var(--vc) 55%,transparent);background:rgba(0,0,0,.35);min-width:7.4rem}",
".czvip .cv .vipb{grid-area:b;align-self:center}.czvip .cv .n{grid-area:n;font-family:var(--serif);font-weight:700;font-size:1rem;color:#fff4dc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
".czvip .cv .m{grid-area:m;font-size:.8rem;color:#e9cf8f;font-variant-numeric:tabular-nums}.czvip .cv .lv{grid-area:l;font-size:.58rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vc)}",
".czvip .cv .pb{grid-area:p;height:.22rem;border-radius:1rem;background:rgba(255,255,255,.12);margin-top:.2rem;overflow:hidden}.czvip .cv .pb i{display:block;height:100%;background:var(--vc)}",
".czempty{font-family:var(--serif);font-style:italic;color:var(--muted);padding:.3rem}",
".czact{display:flex;gap:.45rem;flex-wrap:wrap;justify-content:flex-end}",
".cztables{display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:.7rem}",
"@media(min-width:900px){.cztables{grid-template-columns:repeat(4,1fr)}.czt.big{grid-column:span 2;grid-row:span 2}}",
".czt{position:relative;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;gap:.1rem;aspect-ratio:16/10;padding:.75rem .85rem;border-radius:1.1rem;overflow:hidden;border:1px solid var(--line2);background:#111 center/cover no-repeat;color:#fff;font:inherit;text-align:left;cursor:pointer;transition:transform .15s,border-color .2s}",
".czt.big{aspect-ratio:auto;min-height:100%}",
".czt::before{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.88),rgba(0,0,0,.15) 60%,rgba(0,0,0,.35))}.czt>*{position:relative}",
".czt:active{transform:scale(.98)}.czt:hover,.czt:focus{border-color:var(--gold1)}",
".czt .live{position:absolute;top:.6rem;left:.6rem;display:flex;align-items:center;gap:.35rem;font-size:.58rem;font-weight:800;letter-spacing:.22em;padding:.22rem .55rem;border-radius:999px;background:rgba(150,16,28,.9)}.czt .live i{width:.42rem;height:.42rem;border-radius:50%;background:#ff4d5e;box-shadow:0 0 .4rem #ff4d5e}",
".czt .nm{font-family:var(--serif);font-weight:700;font-size:1.35rem;line-height:1.05;color:#fff4dc}.czt.big .nm{font-size:2.2rem}",
".czt .lim{font-size:.74rem;color:#f3d9a0}.czt .pl{font-size:.66rem;color:#bfe8cc}",
/* VIP rozeti */
".vipb{display:inline-block;width:.62rem;height:.62rem;margin-right:.3rem;vertical-align:.05em;transform:rotate(45deg);border-radius:.12rem;background:linear-gradient(135deg,#fff,var(--vc) 45%,color-mix(in srgb,var(--vc) 55%,#000));box-shadow:0 0 .45rem var(--vc)}",
/* oyun çubuğunda jackpot */
".gjp{display:flex;align-items:center;gap:.5rem;padding:.3rem .8rem;border-radius:999px;border:1px solid rgba(240,199,94,.7);background:linear-gradient(180deg,#5a1018,#22060a);box-shadow:0 0 1rem -.3rem rgba(240,199,94,.6);white-space:nowrap}",
".gjp span{font-size:.58rem;font-weight:800;letter-spacing:.25em;color:#f3d9a0}.gjp b{font-family:var(--serif);font-size:1.05rem;color:#ffe29a;font-variant-numeric:tabular-nums}",
"@media (orientation:portrait) and (max-width:600px){.gjp span{display:none}}",
/* uçan fiş */
".czfly{position:fixed;z-index:125;pointer-events:none;transition:transform .42s cubic-bezier(.3,.1,.2,1),opacity .42s ease-in;margin:0}",
/* kutlama */
".g2win{position:fixed;inset:0;z-index:130;display:grid;place-items:center;overflow:hidden;cursor:pointer;background:radial-gradient(circle at 50% 45%,rgba(70,36,6,.78),rgba(0,0,0,.93) 70%);animation:g2wi .3s ease}",
".g2win.out{animation:g2wo .4s ease forwards}@keyframes g2wi{from{opacity:0}}@keyframes g2wo{to{opacity:0}}",
".g2win canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}",
".g2win .rays{position:absolute;left:50%;top:46%;width:160vmax;height:160vmax;margin:-80vmax 0 0 -80vmax;border-radius:50%;background:repeating-conic-gradient(rgba(255,214,120,.14) 0 6deg,transparent 6deg 16deg);-webkit-mask-image:radial-gradient(circle,#000 0,transparent 50%);mask-image:radial-gradient(circle,#000 0,transparent 50%);animation:g2rot 16s linear infinite}",
"@keyframes g2rot{to{transform:rotate(360deg)}}html.lite .g2win .rays{animation:none}",
".g2win .in{position:relative;text-align:center;padding:0 1rem;animation:g2pop .7s cubic-bezier(.2,1.5,.3,1) both}@keyframes g2pop{from{transform:scale(.3);opacity:0}}",
".g2win .k{font-family:var(--serif);font-weight:700;font-size:clamp(2.6rem,10vw,7rem);line-height:.95;color:#ffe29a;letter-spacing:.03em;text-shadow:0 .2rem 0 #8a5a14,0 .4rem 0 #4a2c06,0 0 2rem rgba(255,190,80,.75)}",
".g2win .t{margin-top:.5rem;font-size:1rem;font-weight:800;letter-spacing:.4em;text-transform:uppercase;color:#f3d9a0}",
".g2win .who{margin-top:1rem;font-family:var(--serif);font-style:italic;font-size:clamp(1.6rem,4.5vw,2.6rem);color:#fff4dc}",
".g2win .amt{margin-top:.3rem;font-family:var(--serif);font-weight:700;font-size:clamp(2.4rem,8vw,5.2rem);color:#9ff0b9;font-variant-numeric:tabular-nums;text-shadow:0 0 1.6rem rgba(95,220,140,.55),0 .2rem 0 #0b3a1e}",
".g2win .tap{margin-top:1.4rem;font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:rgba(243,217,160,.55)}",
".g2win.mega .k{color:#fff1c2;font-size:clamp(3rem,12vw,8rem)}.g2win.mega{background:radial-gradient(circle at 50% 45%,rgba(120,20,30,.8),rgba(0,0,0,.94) 70%)}",
".g2win.jp{background:radial-gradient(circle at 50% 45%,rgba(140,18,30,.85),rgba(0,0,0,.95) 72%)}.g2win.jp .k{font-size:clamp(3.4rem,14vw,9rem)}",
".g2win.lv .k{font-size:clamp(2.2rem,8vw,5rem)}.g2win.lv .amt{color:#ffe29a;text-shadow:0 0 1.4rem rgba(255,200,90,.5)}",
/* hediye çarkı */
".gfw{position:relative;width:min(20rem,70vw);aspect-ratio:1;margin:.6rem auto 1rem}",
".gfd{position:absolute;inset:0;border-radius:50%;border:.5rem solid #3b2412;box-shadow:0 0 0 .18rem #c9a25a,0 1rem 2rem -.6rem #000,inset 0 0 1.6rem rgba(0,0,0,.6);transition:transform 5s cubic-bezier(.12,.62,.08,1)}",
".gfd span{position:absolute;left:50%;top:0;height:50%;width:0;transform-origin:50% 100%}.gfd span b{position:absolute;top:.7rem;left:50%;transform:translateX(-50%);font-family:var(--serif);font-weight:700;font-size:1.05rem;color:#fff4dc;text-shadow:0 1px 3px #000;white-space:nowrap}",
".gfd em{position:absolute;left:50%;top:50%;width:4.4rem;height:4.4rem;margin:-2.2rem 0 0 -2.2rem;border-radius:50%;display:grid;place-items:center;font-style:normal;font-family:var(--serif);font-weight:700;font-size:.72rem;letter-spacing:.1em;color:#2a1806;background:radial-gradient(circle at 40% 35%,#fff0c2,#c9a23f 60%,#7a5520);box-shadow:0 .3rem .8rem rgba(0,0,0,.6)}",
".gfp{position:absolute;left:50%;top:-.7rem;z-index:2;width:0;height:0;margin-left:-.8rem;border-left:.8rem solid transparent;border-right:.8rem solid transparent;border-top:1.5rem solid #f3d9a0;filter:drop-shadow(0 .2rem .2rem rgba(0,0,0,.6))}",
".gfn{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center}.gfn .chip.off{opacity:.45}"
].join("\n");document.head.appendChild(css);
})();
