/* Kafkas Lounge Bar — Bilgi Yarışması 2.0 ve Emoji Bilmece.
   Turlar: Isınma (sırayla), Hızlı Parmak (ilk basan), Yakın Olan Kazanır (sayı tahmini), Altın Final.
   Sorular bu gece tekrar etmez (gece kaydı "quiz"/"emoji", ekranlar arasında eşitlenir; geceler arası sıra tarihle kayar),
   kategoriler döner (aynısı art arda gelmez), zorluk kolaydan zora tırmanır, şıklar karışır, doğru şık A–D arasında dengeli dağılır.
   Lider kaçarsa Altın Final telafi turu olur: biraz daha kolay sorular, son soru çift puan.
   Telefonla oynanırsa herkes aynı anda cevaplar; herkes cevaplamadan ya da süre bitmeden soru kapanmaz. */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2,D=window.KLB;if(!G2||!D)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,toast=X.toast;
function hsh(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return (h>>>0).toString(36);}
/* not: soru seçimi, şık sırası, tur kararları yalnızca Math.random (dokunuşta tohumlu, TV ve tablette aynı dizi) ve
   eşitlenen gece kaydıyla yapılır; cihazın kendi yerel geçmişi seçime KARIŞMAZ, yoksa iki ekran farklı soru gösterir. */

/* ---------- stil ---------- */
var css=mk("style");css.textContent=[
".qz{display:flex;flex-direction:column;gap:.7rem;flex:1 0 auto}",
".qzhead{display:flex;align-items:center;justify-content:space-between;gap:.8rem}",
".qzr{font-size:.64rem;letter-spacing:.3em;text-transform:uppercase;color:#c9a25a}.qzt{font-family:var(--serif);font-size:1.05rem;color:#f1e6d0;opacity:.85}",
".qzring{position:relative;width:3.7rem;height:3.7rem;flex:0 0 auto}.qzring svg{width:100%;height:100%;transform:rotate(-90deg)}.qzring circle{fill:none;stroke-width:4}",
".qzring .bg{stroke:rgba(255,255,255,.12)}.qzring .fg{stroke:#e0b862;stroke-linecap:round;transition:stroke-dashoffset 1s linear,stroke .3s}.qzring.hot .fg{stroke:#ff6b7a}.qzring.off{opacity:.25}",
".qzring b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--serif);font-size:1.35rem;color:#fff4dc}.qzring.hot b{color:#ff9aa5;animation:qzp 1s ease infinite}@keyframes qzp{50%{transform:scale(1.15)}}",
".qz .bigcard{position:relative}.qz .bigcard .q{transition:opacity .3s}",
".qz .turn{display:inline-block;margin:.5rem auto 0;padding:.25rem .9rem;border-radius:999px;background:var(--tc,#e0b862);color:#140d06;font-weight:800;font-size:.85rem;letter-spacing:.04em}",
".opts.qzdy{grid-template-columns:1fr 1fr}.opts.qzdy .opt{justify-content:center;font-size:1.3rem;font-family:var(--serif);min-height:4.2rem}",
".opts.off .opt{pointer-events:none;opacity:.55}",
".qzbz{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.5rem,1fr));gap:.55rem}",
".qzbz button{min-height:4rem;border-radius:1rem;border:0;font:700 1.15rem var(--serif);color:#fff;background:var(--c);box-shadow:0 .35rem 0 rgba(0,0,0,.45),inset 0 -.3rem 0 rgba(0,0,0,.2);cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,.5);transition:transform .1s}",
".qzbz button:active{transform:translateY(.25rem);box-shadow:0 .1rem 0 rgba(0,0,0,.45)}.qzbz button.lock{opacity:.25;filter:grayscale(1);pointer-events:none}.qzbz button.hot{outline:3px solid #fff4dc;animation:qzb .45s ease 3}@keyframes qzb{50%{transform:scale(1.06)}}",
".qzpad{display:grid;grid-template-columns:repeat(3,1fr);gap:.45rem;max-width:21rem;width:100%;margin:.5rem auto 0}",
".qzpad button{min-height:3.3rem;font:700 1.45rem Inter,sans-serif;border-radius:.8rem;border:1px solid var(--line2);background:rgba(0,0,0,.3);color:#fff4dc;cursor:pointer}.qzpad button.ok{background:#2b8a4b;border-color:#2b8a4b}",
".qzdisp{font-family:var(--serif);font-size:2.7rem;text-align:center;min-height:3.3rem;color:#fff4dc;letter-spacing:.05em}.qzdisp small{font-size:1rem;color:#c9a25a;margin-left:.4rem}",
".qzans{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;margin-top:.7rem}.qzans span{padding:.3rem .75rem;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid rgba(201,162,90,.3);font-size:.85rem;color:#cdbf9f}",
".qzans span.in{border-color:#e0b862;color:#fff4dc}.qzans span.ok{border-color:#5fb37a;color:#9ff0b9;background:rgba(43,138,75,.2)}.qzans span.no{border-color:#c2414f;color:#ff9aa5}",
".qznr{display:grid;gap:.35rem;margin-top:.8rem;text-align:left}.qznr>div{position:relative;display:flex;justify-content:space-between;gap:.6rem;padding:.45rem .8rem;border-radius:.6rem;background:rgba(0,0,0,.3);overflow:hidden;animation:qzin .4s ease both}",
".qznr>div i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,rgba(224,184,98,.28),rgba(224,184,98,.05));z-index:0}.qznr>div *:not(i){position:relative;z-index:1}.qznr>div.w{outline:2px solid #e0b862}",
"@keyframes qzin{from{opacity:0;transform:translateX(-1rem)}}",
".qzbig{font-family:var(--serif);font-weight:700;font-size:3rem;color:#f3d9a0;text-shadow:0 0 1.4rem rgba(243,217,160,.45);animation:qzpop .6s cubic-bezier(.2,1.6,.4,1) both}@keyframes qzpop{from{transform:scale(.4);opacity:0}}",
".emo{font-size:clamp(3.2rem,12vw,7rem);text-align:center;letter-spacing:.1em;line-height:1.2;margin:.3rem 0;filter:drop-shadow(0 .5rem 1rem rgba(0,0,0,.55));animation:qzpop .7s cubic-bezier(.2,1.6,.4,1) both}",
".emohint{font-family:Inter,monospace;font-size:clamp(1.2rem,3.6vw,1.9rem);letter-spacing:.32em;text-align:center;color:#e9cf8f;min-height:2.2rem;word-break:break-word}",
".empot{display:inline-flex;align-items:baseline;gap:.35rem;margin:.4rem auto 0;padding:.3rem 1rem;border-radius:999px;border:1px solid #c9a25a;font-family:var(--serif);color:#fff4dc}.empot b{font-size:1.5rem;color:#f3d9a0}",
".qzstreak{position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:116;font-family:var(--serif);font-weight:700;font-size:2.4rem;color:#ffd36b;text-shadow:0 0 1.5rem rgba(255,190,60,.8);pointer-events:none;animation:qzs 1.6s ease forwards}@keyframes qzs{0%{opacity:0;transform:translate(-50%,1rem) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-1.5rem)}}"
].join("\n");document.head.appendChild(css);

/* ---------- simge ---------- */
X.IC.emoji='<circle cx="12" cy="12" r="9"/><path d="M8.3 14.2c.9 1.3 2.2 2 3.7 2s2.8-.7 3.7-2M9 9.6h.01M15 9.6h.01"/>';

/* ---------- ortak: süre halkası ---------- */
var RC=106.8,T=null;
function ring(sec){return '<div class="qzring" id="qring"><svg viewBox="0 0 40 40"><circle class="bg" cx="20" cy="20" r="17"/><circle class="fg" id="qrfg" cx="20" cy="20" r="17" stroke-dasharray="'+RC+'" stroke-dashoffset="0"/></svg><b id="qrt">'+(sec||"")+'</b></div>';}
function ringSet(l,tot){var f=$("#qrfg"),t=$("#qrt"),w=$("#qring");if(f)f.style.strokeDashoffset=(RC*(1-l/tot)).toFixed(1);if(t)t.textContent=l;if(w){w.classList.toggle("hot",l<=5&&l>0);w.classList.remove("off");}}
function ringOff(){var w=$("#qring");if(w){w.classList.add("off");w.classList.remove("hot");}}
function stopT(){if(T){clearInterval(T);T=null;}}
function count(sec,onEnd){stopT();var l=sec;ringSet(l,sec);T=G2.every(function(){l--;ringSet(Math.max(0,l),sec);if(l<=5&&l>0)X.sfx("tick");if(l<=0){stopT();onEnd();}},1000);}
X.onStop(stopT);
function streakFx(t){var e=mk("div","qzstreak");e.textContent=t;document.body.appendChild(e);setTimeout(function(){e.remove();},1700);}
function scoreTo(teams,i,d,act){
  teams[i].s+=d;var sc=$("#qsc");if(sc)sc.innerHTML=X.scoreHTML(teams,act==null?-1:act);
  X.bump(i);var e=$('.sc[data-i="'+i+'"]');if(e&&d)G2.fly(e,(d>0?"+":"")+d,d>0?"":"neg");
}
function nf(v,u){return u?v.toLocaleString("tr-TR"):String(v);}function online(n){return !!G2.ph.byName(n);}

/* =====================================================================
   SORU BANKASI
   ===================================================================== */
function nz(s){return String(s==null?"":s).toLowerCase().replace(/\u0307/g,"").replace(/[^0-9a-zçğıöşüâîû]+/g," ").replace(/^ | $/g,"");} /* yerel ayardan bağımsız: her cihazda aynı */
function lv(v){v=+v;return v>=1&&v<=3?Math.round(v):0;}
/* şıklar sayı mı? (yıl, adet, "3,14", "42 km") → değerleri; değilse null */
function nums(o){var u=null,v=[];
  for(var i=0;i<o.length;i++){var m=String(o[i]).trim().match(/^([-+]?\d[\d.,]*)\s*([%°²³a-zA-ZçğıöşüÇĞİÖŞÜ.]{0,6})$/);if(!m)return null;
    var s=m[1],w=m[2].replace(/\.$/,"");if(u===null)u=w;else if(u!==w)return null;
    if(s.indexOf(",")>-1)s=s.replace(/\./g,"").replace(",",".");else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,"");
    var n=parseFloat(s);if(isNaN(n)||v.indexOf(n)>-1)return null;v.push(n);}
  return v;}
function bank(){
  var fam=G2.family(),out=[];
  (D.quiz||[]).forEach(function(x){if(fam&&x[0]==="Bar")return;out.push({t:"mc",c:x[0],q:x[1],o:x[2],a:x[3],f:x[4]||"",d:lv(x[5])});});
  (D.dy||[]).forEach(function(x){out.push({t:"dy",c:x[0],q:x[1],o:["Doğru","Yanlış"],a:x[2]?0:1,f:x[3]||"",d:lv(x[4])});});
  (D.sayi||[]).forEach(function(x){if(+x[2]%1)return;out.push({t:"num",c:x[0],q:x[1],n:+x[2],u:x[3]||"",f:x[4]||"",d:lv(x[5])});});
  /* aynı soru iki pakette varsa tek kopya kalsın (zorluğu/esprisi yazılı olan) */
  var H={};out=out.filter(function(x){x.h=hsh(x.t+x.q);var o=H[x.h];if(!o){H[x.h]=x;return true;}if((x.d&&!o.d)||(!!x.d===!!o.d&&x.f&&!o.f)){for(var k in x)o[k]=x[k];}return false;});
  /* zorluğu yazılmamış (eski) sorular: kategorinin ortalaması + uzunluk / sayı şıkkı ipuçları */
  var cm={};out.forEach(function(x){if(!x.d)return;var c=cm[x.c]||(cm[x.c]={s:0,n:0});c.s+=x.d;c.n++;});
  out.forEach(function(x){x.qk=nz(x.q);x.ak=x.t==="mc"&&x.o&&x.o[x.a]!=null?nz(x.o[x.a]):"";
    if(x.d){x.e=x.d;return;}
    var c=cm[x.c],e=c&&c.n>=3?c.s/c.n:1.8,L=x.q.length;
    if(L>70)e+=.35;else if(L<32)e-=.25;
    if(x.t==="mc"){var ol=0;x.o.forEach(function(s){ol+=String(s).length;});if(ol/x.o.length>12)e+=.25;if(nums(x.o))e+=.35;}
    if(x.t==="num")e+=.3;
    x.e=Math.max(1,Math.min(3,e));x.d=Math.round(x.e);});
  return out;
}
/* geceler arası dönüşüm: her sorunun sabit bir yeri var, her gece başlangıç kayar → dünkü sorular bu gece sona düşer.
   Kayma havuz büyüklüğüne göre: bir gecede tahminen kullanılan pay kadar (büyük havuzda yavaş, uzun döngü).
   Depolama gerektirmez, tarih her ekranda aynı → TV ve tablet aynı sırayı bulur. */
function dayN(){var s=X.nightSeed?X.nightSeed():0;return s?Math.floor(Date.UTC(Math.floor(s/1e4),Math.floor(s/100)%100-1,s%100)/864e5):0;}
function rot(h,day,sp){var u=(Math.imul(parseInt(h,36)|0,-1640531535)>>>0)/4294967296,k=(u-day*sp)%1;return k<0?k+1:k;}
/* seçim durumu: bu oyunda kullanılanlar, kategori sayıları, son iki kategori, cevaplar (birbirini ele vermesin) */
function newSt(S,n){return {S:S||{},used:{},cc:{},l1:"",l2:"",ak:{},al:[],qt:"",day:dayN(),sp:Math.max(.08,Math.min(.25,200/(n||300))),lt:-1,lq:[]};}
function clash(x,st){
  if(x.ak&&x.ak.length>=3&&st.ak[x.ak])return true;
  if(x.ak&&x.ak.length>=4&&st.qt.indexOf(x.ak)>-1)return true;
  for(var i=0;i<st.al.length;i++)if(st.al[i].length>=4&&x.qk.indexOf(st.al[i])>-1)return true;
  return false;}
/* en iyi aday: bu gece görülmemiş > kategori dönüşü > zorluk eğrisi > geceler arası sıra > (tohumlu) şans */
function best(src,st,tg,rg){var bx=null,bs=1e9;
  src.forEach(function(x){if(st.used[x.h])return;
    var s=(st.S[x.h]?1000+st.S[x.h]:0)+(st.pc&&x.c===st.pc?-40:0)+(x.c===st.l1?60:0)+(x.c===st.l2?10:0)+8*(st.cc[x.c]||0)+
      (x.d<rg[0]?25+12*(rg[0]-x.d):(x.d>rg[1]?25+12*(x.d-rg[1]):0))+3*Math.abs(x.e-tg)+12*rot(x.h,st.day,st.sp)+(clash(x,st)?30:0)+3*Math.random();
    if(s<bs){bs=s;bx=x;}});
  return bx;}
function mark(st,x){st.used[x.h]=1;st.cc[x.c]=(st.cc[x.c]||0)+1;st.l2=st.l1;st.l1=x.c;if(x.ak){st.ak[x.ak]=1;st.al.push(x.ak);}st.qt+=" "+x.qk+" ";}
/* doğru şıkkın harfi: A/B/C/D eşit dağılır, aynı harf art arda gelmez */
function wantL(st,n){
  for(var g=0;g<3&&!st.lq.filter(function(k){return k<n;}).length;g++)st.lq=st.lq.concat(X.shuffle([0,1,2,3]));
  var c=st.lq.filter(function(k){return k<n;}),k=c[0];for(var i=0;i<c.length;i++)if(c[i]!==st.lt){k=c[i];break;}
  if(k==null)k=Math.floor(Math.random()*n);else st.lq.splice(st.lq.indexOf(k),1);return k;}
var LASTO=/^(hiçbiri|hepsi|hepsi de|her ikisi|her ikisi de|ikisi de|hiçbiri değil|yukarıdakilerin hepsi)$/;
/* şıkları diz: "Hiçbiri/Hepsi" sonda, gerisi karışık; doğru şık dengeli bir harfe oturur, doğru sıra yeniden hesaplanır.
   (sayı şıkları bilerek sıralanmaz: yazılan yanlış şıklar doğrunun etrafında olduğundan sıralı dizide cevap hep B/C’ye düşüyordu) */
function arrange(o,a,st){
  var ord,tail=[],mid=[];o.forEach(function(s,i){(LASTO.test(nz(s))?tail:mid).push(i);});
  if(tail.indexOf(a)>-1||mid.length<2)ord=X.shuffle(mid).concat(tail);
  else{var w=Math.min(wantL(st,mid.length),mid.length-1),rest=X.shuffle(mid.filter(function(i){return i!==a;}));rest.splice(w,0,a);ord=rest.concat(tail);}
  var na=ord.indexOf(a);st.lt=na;
  return {o:ord.map(function(i){return o[i];}),a:na};}
function dress(x,st){var y={};for(var k in x)y[k]=x[k];if(x.t==="mc"){var r=arrange(x.o,x.a,st);y.o=r.o;y.a=r.a;}return y;}
var RD={
  isinma:{nm:"Isınma Turu",s:"Sırayla cevap · doğruya 10 puan",ty:["mc","dy"],m:"turn",p:10,neg:0,sec:20,d:[1,2]},
  parmak:{nm:"Hızlı Parmak",s:"İlk basan cevaplar · doğru +15, yanlış −5",ty:["mc"],m:"buzz",p:15,neg:5,sec:15,d:[1,3]},
  tahmin:{nm:"Yakın Olan Kazanır",s:"Herkes bir sayı söyler · en yakın 20 puan",ty:["num"],m:"num",p:20,neg:0,sec:35,d:[1,3]},
  final:{nm:"Altın Final",s:"Zor sorular · doğru +25, yanlış −10",ty:["mc"],m:"turn",p:25,neg:10,sec:25,d:[2,3]},
  klasik:{nm:"Klasik",s:"Sırayla cevap · doğruya 10 puan",ty:["mc","dy"],m:"turn",p:10,neg:0,sec:25,d:[1,3]}
};
var MODES={show:["isinma","parmak","tahmin","final"],parmak:["parmak"],klasik:["klasik"]};
/* bir yarışmanın soru planı. Gerçek yarışma gibi: kolaydan zora tırmanır, kategoriler döner (aynısı art arda gelmez),
   bu gece görülen soru gelmez (gece kaydı, ekranlar arasında eşit), şıklar karışır ama doğru sıra hep doğru kalır.
   Altın Final'in her sorusu için yedekte biraz daha kolay bir soru tutulur: fark açılırsa telafi turunda o gelir. */
function plan(cfg){
  var all=bank(),B=cfg.cat==="Hepsi"?all:all.filter(function(x){return x.c===cfg.cat;});
  var S={};if(X.seenGet)X.seenGet("quiz").forEach(function(h,i){S[h]=i+1;}); /* eski görülen önce geri gelir (yalnızca havuz biterse) */
  var st=newSt(S,all.length),out=[],nR=0,k=0,carry=0,rounds=MODES[cfg.mode]||MODES.show,tot=cfg.n,per0=rounds.length>1?Math.max(1,Math.round(cfg.n/rounds.length)):cfg.n;
  /* seçilen kategoride yeni soru azaldıysa: tekrar etmek yerine oyun kısalır (en az 4 soru; daha azsa en eski görülenler gelir) */
  var fm=B.filter(function(x){return x.t!=="num"&&!S[x.h];}).length,fn=rounds.indexOf("tahmin")>-1?Math.min(per0,B.filter(function(x){return x.t==="num"&&!S[x.h];}).length):0;
  if(fm+fn<tot&&fm+fn>=4)tot=fm+fn;
  /* kategoride bu gece yeni soru hiç kalmadıysa tekrar yerine diğer kategorilere geçilir (bildirilir) */
  if(B!==all&&fm+fn<4){B=all;st.pc=cfg.cat;if(toast)toast(cfg.cat+": bu gece yeni soru kalmadı, karışık sorularla devam.");}
  var per=rounds.length>1?Math.max(1,Math.round(tot/rounds.length)):tot;
  function range(r){if(cfg.lvl==="k")return [1,1];if(cfg.lvl==="z")return [Math.max(2,r.d[0]),3];return r.d;}
  function curve(k){var p=tot>1?Math.min(1,k/(tot-1)):0;return cfg.lvl==="k"?1+.3*p:(cfg.lvl==="z"?2.1+.9*p:1+1.8*p);} /* oyun boyunca zorluk hedefi */
  var sa={lq:[],lt:-1}; /* yedeklerin şık harfleri ayrı sayılır */
  function cands(ty,fresh,src){return (src||B).filter(function(x){return x.t===ty&&!st.used[x.h]&&(!fresh||!S[x.h]);});}
  rounds.forEach(function(rk){var r=RD[rk],rg=range(r),q=per+carry,list=[];carry=0;
    for(var i=0;i<q&&k<tot;i++){var tg=curve(k),ty=r.ty.length>1?(Math.random()<.34?"dy":"mc"):r.ty[0];
      /* sayı / doğru-yanlış sorusu biterse tekrar yok: doğru-yanlış yerine çoktan seçmeli gelir, sayı turu kısalır (kalan soru sonraki tura) */
      var x=best(cands(ty,ty!=="mc"),st,tg,rg);if(!x&&ty==="dy"){ty="mc";x=best(cands("mc"),st,tg,rg);}
      if(!x&&ty==="mc"&&B!==all)x=best(cands("mc",false,all),st,tg,rg); /* seçilen kategoride bu oyunluk soru kalmadıysa */
      if(!x){carry=q-i;break;}
      var p={rk:rk,it:null};
      if(rk==="final"&&cfg.lvl!=="k"){st.used[x.h]=1;var fa=cands("mc",true),al=fa.length>tot-k-1?best(fa,st,Math.min(tg,1.6),[1,2]):null; /* yedek, asıl sorulara yeni soru bırakırsa */
        delete st.used[x.h];if(al&&al.e<x.e){st.used[al.h]=1;p.alt=dress(al,sa);}}
      mark(st,x);p.it=dress(x,st);list.push(p);k++;}
    if(list.length){list.forEach(function(p){p.ri=nR;out.push(p);});nR++;}});
  out.nR=nR;out.short=out.length<cfg.n;
  if(X.seenAdd)X.seenAdd("quiz",out.map(function(p){return p.it.h;})); /* yedekler yalnızca sorulursa "görüldü" olur */
  return out;
}

/* =====================================================================
   BİLGİ YARIŞMASI
   ===================================================================== */
var QL={
  ok:["Doğru!","Bildi!","Tam isabet.","Harika.","İşte bu!"],
  no:["Yanlış.","Olmadı.","Maalesef.","Hayır, değil."],
  late:["Süre doldu.","Zaman bitti."]
};
function gQuiz(direct){
  var cfg=load("klb.cfg.quiz2",{mode:"show",n:12,lvl:"m",cat:"Hepsi",ph:1});
  if(!MODES[cfg.mode])cfg.mode="show";if([8,12,16].indexOf(cfg.n)<0)cfg.n=12;if(["k","m","z"].indexOf(cfg.lvl)<0)cfg.lvl="m";
  var cats=[];bank().forEach(function(x){if(x.t==="mc"&&cats.indexOf(x.c)<0)cats.push(x.c);});if(cfg.cat!=="Hepsi"&&cats.indexOf(cfg.cat)<0)cfg.cat="Hepsi";
  var phN=G2.ph.online().length;
  if(direct){start(X.savedTeams?X.savedTeams(1):[{n:"Masa",s:0,m:[]}]);return;}
  X.teamSetup({min:1,extra:function(w){
    function row(l,id){var r=mk("div","srow",'<div class="slab">'+l+'</div><div class="chips" id="'+id+'"></div>');w.appendChild(r);return $("#"+id);}
    X.chipRow(row("Yarışma türü","qzmode"),[{l:"Yarışma şovu · 4 tur",v:"show"},{l:"Hızlı parmak",v:"parmak"},{l:"Klasik sırayla",v:"klasik"}],cfg.mode,function(v){cfg.mode=v;});
    X.chipRow(row("Kaç soru?","qzn"),[{l:"Kısa · 8",v:8},{l:"Orta · 12",v:12},{l:"Uzun · 16",v:16}],cfg.n,function(v){cfg.n=v;});
    X.chipRow(row("Zorluk","qzlvl"),[{l:"Kolay · çocuklarla",v:"k"},{l:"Karışık",v:"m"},{l:"Zor",v:"z"}],cfg.lvl,function(v){cfg.lvl=v;});
    X.chipRow(row("Kategori","qzcat"),["Hepsi"].concat(cats),cfg.cat,function(v){cfg.cat=v;});
    if(phN)X.chipRow(row("Nasıl cevaplanacak?","qzph"),[{l:"Herkes telefonundan ("+phN+")",v:1},{l:"Ekrandan",v:0}],cfg.ph?1:0,function(v){cfg.ph=v;});
  }},start);

  function start(teams){
    save("klb.cfg.quiz2",cfg);
    var P=plan(cfg);if(!P.length){toast("Bu seçimle soru bulunamadı.","warn");return;}
    if(P.short)toast("Bu seçimde yeni soru az kaldı: yarışma "+P.length+" soru.");
    var phone=!!(cfg.ph&&G2.ph.online().length);if(phone&&teams.length>1&&teams.some(function(t){return t.m&&t.m.length&&!t.m.some(online);})){phone=false;toast("Telefonu olmayan oyuncu var: ekrandan oynanıyor.");}
    /* telefonla: her telefon bir oyuncu; takımdaysa puanı takımına yazılır */
    var who={};
    if(phone){
      var real=teams.filter(function(t){return t.m&&t.m.length&&teams.length>1;});
      var nt=[];G2.ph.names().forEach(function(n){var ti=-1;real.forEach(function(t,i){if(t.m.indexOf(n)>-1)ti=i;});if(ti>-1){var tt=real[ti];if(nt.indexOf(tt)<0)nt.push(tt);who[n]=tt;}else{var t2={n:n,s:0,m:[n]};nt.push(t2);who[n]=t2;}});
      teams=nt;teams.forEach(function(t){t.s=0;});
    }
    teams.forEach(function(t){t.st=0;});
    var idx=-1,turn=0,cur=null,done=false,buzzer=-1,locked={},ans={},t0=0,ends=0,gi=0,guesses=[];
    var title="Bilgi Yarışması",nTok=0;
    function later2(d){var k=nTok;G2.later(function(){if(k===nTok)next();},d);}
    function act(){return cur&&RD[cur.rk].m==="turn"&&!phone?turn%teams.length:-1;}
    function teamOf(n){return who[n]||teams.filter(function(t){return t.m&&t.m.indexOf(n)>-1;})[0]||null;}
    function tIdx(t){return teams.indexOf(t);}
    function mul(){return cur&&cur.x2?2:1;} /* telafi: son soru çift puan */
    function pk(a){return a[(idx*7+turn*3+gi)%a.length];} /* tepki cümlesi: iki ekranda aynı */
    function lead(){if(teams.length<2)return 0;var s=teams.map(function(t){return t.s;}).sort(function(a,b){return b-a;});return s[0]-s[1];}
    var CU=30; /* bu kadar fark açılırsa telafi */

    function next(){
      stopT();nTok++;idx++;done=false;buzzer=-1;locked={};ans={};gi=0;guesses=[];
      if(idx>=P.length){finish();return;}
      var prev=idx>0?P[idx-1]:null;cur=P[idx];
      /* tek turlu oyunlarda da: son soruda fark açıksa çift puan */
      if(idx===P.length-1&&!P.cu&&lead()>=CU){P.cu=1;cur.x2=1;}
      if(!prev||prev.ri!==cur.ri){var r=RD[cur.rk],nR=P.nR||1,sub=r.s;
        /* Altın Final'e lider kaçmış girerse: telafi turu — yedekteki biraz daha kolay sorular, son soru çift puan */
        if(cur.rk==="final"&&!P.cu&&lead()>=CU){P.cu=1;var hs=[];P.forEach(function(p){if(p.ri===cur.ri&&p.alt){p.it=p.alt;hs.push(p.it.h);}});if(hs.length&&X.seenAdd)X.seenAdd("quiz",hs);
          P[P.length-1].x2=1;sub="Fark açıldı! Telafi turu · son soru çift puan";}
        phoneWait(r.nm);$("#gbody").innerHTML='<div class="qz"></div>';
        G2.splash(nR>1?("Tur "+(cur.ri+1)+" / "+nR):title,r.nm,sub,show,2300);X.say(r.nm+". "+sub.split(" · ")[0]);return;}
      show();
    }
    function head(){
      var r=RD[cur.rk],n=P.filter(function(p){return p.ri===cur.ri;}),k=n.indexOf(cur)+1;
      return '<div id="qsc">'+X.scoreHTML(teams,act())+'</div><div class="qzhead"><div><div class="qzr">'+esc(r.nm)+' · '+k+' / '+n.length+(cur.x2?' · çifte puan':'')+'</div><div class="qzt">'+esc(cur.it.c)+' · '+(cur.it.d>=3?"zor":(cur.it.d<=1?"kolay":"orta"))+'</div></div>'+ring(r.sec)+'</div>';
    }
    function optsHTML(it){return '<div class="opts'+(it.t==="dy"?" qzdy":"")+'" id="opts"></div>';}
    function fillOpts(it,on){var op=$("#opts");if(!op)return;op.innerHTML="";
      it.o.forEach(function(t,k){var b=mk("button","opt",it.t==="dy"?"<span></span>":'<span class="lt">'+"ABCD".charAt(k)+'</span><span></span>');b.lastChild.textContent=t;b.onclick=function(){on(k,b);};op.appendChild(b);});}
    function show(){
      var r=RD[cur.rk],it=cur.it;
      if(cur.x2){streakFx("Son soru · çifte puan!");X.sfx("applause",.3);}
      if(phone){showPhone();return;}
      if(r.m==="num"){showNum();return;}
      var tc=G2.TCOL[act()%G2.TCOL.length];
      $("#gbody").innerHTML='<div class="qz">'+head()+'<div class="bigcard"><div class="k">'+(it.t==="dy"?"Doğru mu, yanlış mı?":"Soru "+(idx+1)+" / "+P.length)+'</div>'+
        (r.m==="turn"&&teams.length>1?'<div><span class="turn" style="--tc:'+tc+'">Sıra: '+esc(teams[act()].n)+'</span></div>':'')+
        '<div class="q">'+esc(it.q)+'</div>'+optsHTML(it)+'<div class="fun" id="fun"></div></div>'+
        (r.m==="buzz"?'<div class="qzbz" id="qbz">'+teams.map(function(t,i){return '<button id="bz'+i+'" style="--c:'+G2.TCOL[i%G2.TCOL.length]+'">'+esc(t.n)+'</button>';}).join("")+'</div>':'')+
        '<div class="brow"><button class="b" id="reveal">Cevabı göster</button><button class="b primary" id="nextq">Sonraki</button></div></div>';
      fillOpts(it,function(k,b){choose(k,b);});
      if(r.m==="buzz"){$("#opts").classList.add("off");teams.forEach(function(t,i){$("#bz"+i).onclick=function(){buzz(i);};});$("#fun").textContent=teams.length>1?"Bilen takım kendi düğmesine bassın!":"Bilen düğmeye bassın!";}
      $("#reveal").onclick=function(){reveal(true);};
      $("#nextq").onclick=function(){if(!done){reveal(true);later2(1500);}else next();};
      X.say(it.q);t0=Date.now();
      count(r.sec,function(){if(!done){X.sfx("buzz");reveal(false,pk(QL.late));}});
    }
    /* ---- ekrandan: sıralı ---- */
    function choose(k,b){
      if(done||!cur.it.o||phone)return;var r=RD[cur.rk],it=cur.it,i=r.m==="buzz"?buzzer:act();if(i<0)return;
      var right=k===it.a;
      if(right){done=true;stopT();X.sfx("ok");$("#opts").children[it.a].classList.add("right");var t=teams[i];t.st++;var bonus=t.st>=3&&t.st%3===0?5:0;
        scoreTo(teams,i,r.p*mul()+bonus,act());if(bonus){streakFx(t.n+": seri! +5");X.sfx("applause",.4);}
        $("#fun").textContent=pk(QL.ok)+(it.f?" "+it.f:"");X.say(pk(QL.ok));afterQ();}
      else{X.sfx("no");b.classList.add("wrong");teams[i].st=0;if(r.neg)scoreTo(teams,i,-r.neg*mul(),act());
        if(r.m==="buzz"){locked[i]=1;buzzer=-1;var bz=$("#bz"+i);if(bz){bz.classList.remove("hot");bz.classList.add("lock");}$("#opts").classList.add("off");
          var left=teams.filter(function(t,j){return !locked[j];}).length;
          if(!left){reveal(false,"Kimse bilemedi.");return;}$("#fun").textContent=pk(QL.no)+" Diğerleri basabilir!";count(r.sec,function(){if(!done)reveal(false,pk(QL.late));});}
        else{done=true;stopT();$("#opts").children[it.a].classList.add("right");$("#fun").textContent="Doğrusu: "+it.o[it.a]+"."+(it.f?" "+it.f:"");X.say("Yanlış. Doğrusu "+it.o[it.a]);afterQ();}}
    }
    function buzz(i){
      if(done||buzzer>-1||locked[i]||RD[cur.rk].m!=="buzz")return;buzzer=i;stopT();X.sfx("buzzin");
      var b=$("#bz"+i);if(b)b.classList.add("hot");$("#opts").classList.remove("off");
      $("#fun").textContent=teams[i].n+" bastı! Cevap?";X.say(teams[i].n);
      count(8,function(){if(done)return;X.sfx("no");teams[i].st=0;scoreTo(teams,i,-RD[cur.rk].neg*mul(),-1);locked[i]=1;buzzer=-1;if(b){b.classList.remove("hot");b.classList.add("lock");}$("#opts").classList.add("off");
        if(teams.every(function(t,j){return locked[j];}))reveal(false,"Kimse bilemedi.");else{$("#fun").textContent="Süre doldu. Diğerleri basabilir!";count(RD[cur.rk].sec,function(){if(!done)reveal(false,pk(QL.late));});}});
    }
    function reveal(manual,msg){
      if(done)return;if(!cur.it.o){numReveal();return;}done=true;stopT();ringOff();var it=cur.it;X.sfx("lock");
      var a=$("#opts");if(a&&a.children[it.a])a.children[it.a].classList.add("right");
      if(act()>-1)teams[act()].st=0;
      $("#fun").textContent=(msg?msg+" ":"")+"Doğrusu: "+it.o[it.a]+"."+(it.f?" "+it.f:"");X.say("Doğrusu "+it.o[it.a]);afterQ();
    }
    function afterQ(){var o=$("#opts");if(o)o.classList.add("off");var bz=$("#qbz");if(bz)bz.style.pointerEvents="none";if(RD[cur.rk].m==="turn")turn++;}

    /* ---- ekrandan: sayı tahmini, takımlar sırayla gizli girer ---- */
    function showNum(){
      var it=cur.it;
      $("#gbody").innerHTML='<div class="qz">'+head()+'<div class="bigcard"><div class="k">Yakın olan kazanır</div><div class="q">'+esc(it.q)+'</div>'+
        '<div><span class="turn" id="qnt"></span></div><div class="qzdisp" id="qdisp"></div><div class="qzpad" id="qpad">'+
        [1,2,3,4,5,6,7,8,9].map(function(d){return '<button id="qp'+d+'">'+d+'</button>';}).join("")+'<button id="qpdel">⌫</button><button id="qp0">0</button><button class="ok" id="qpok">Tamam</button></div>'+
        '<div class="qzans" id="qans"></div><div class="fun" id="fun"></div></div><div class="brow"><button class="b" id="reveal">Cevabı göster</button><button class="b primary" id="nextq">Sonraki</button></div></div>';
      ringOff();var buf="";
      function paint(){var t=teams[gi];$("#qnt").textContent=t?(teams.length>1?t.n+" tahminini girsin":"Tahminini gir"):"";$("#qnt").style.setProperty("--tc",G2.TCOL[gi%G2.TCOL.length]);
        $("#qdisp").innerHTML=buf?nf(+buf,it.u)+'<small>'+esc(it.u)+'</small>':'<small>sayı gir</small>';
        $("#qans").innerHTML=teams.map(function(t,i){return '<span class="'+(guesses[i]!=null?"in":"")+'">'+esc(t.n)+(guesses[i]!=null?" ✓":"")+'</span>';}).join("");}
      for(var d=0;d<10;d++)(function(d){$("#qp"+d).onclick=function(){if(done||buf.length>=9)return;buf=(buf+d).replace(/^0+(?=\d)/,"");X.sfx("tick");paint();};})(d);
      $("#qpdel").onclick=function(){buf=buf.slice(0,-1);paint();};
      $("#qpok").onclick=function(){if(done||buf==="")return;guesses[gi]=+buf;buf="";X.sfx("lock");gi++;if(gi>=teams.length)numReveal();else paint();};
      $("#reveal").onclick=function(){numReveal();};
      $("#nextq").onclick=function(){if(!done){numReveal();later2(2600);}else next();};
      X.say(it.q);paint();
    }
    function numScore(list){ /* list: [{i,g}] → puanlar */
      var it=cur.it,r=RD[cur.rk],rp=r.p*mul(),s=list.filter(function(x){return x.g!=null&&!isNaN(x.g);}).map(function(x){return {i:x.i,n:x.n,g:x.g,d:Math.abs(x.g-it.n)};}).sort(function(a,b){return a.d-b.d;});
      if(s.length){var best=s[0].d;s.forEach(function(x,k){x.pt=0;if(x.d===best)x.pt=rp+(x.d===0?10:0);else if(k<3&&s.length>2&&x.d===s[Math.min(1,s.length-1)].d)x.pt=Math.round(rp/2);});}
      return s;
    }
    function numHTML(s){var it=cur.it,mx=Math.max.apply(null,s.map(function(x){return x.d;}).concat([1]));
      return '<div class="qzbig">'+nf(it.n,it.u)+' '+esc(it.u)+'</div><div class="qznr">'+s.map(function(x,k){return '<div class="'+(x.pt?"w":"")+'" style="animation-delay:'+(k*.12)+'s"><i style="width:'+Math.max(4,100-100*x.d/mx)+'%"></i><span>'+esc(x.n)+'</span><b>'+nf(x.g,it.u)+(x.pt?' · +'+x.pt:'')+'</b></div>';}).join("")+'</div>';}
    function numReveal(){
      if(done)return;done=true;stopT();ringOff();X.sfx("lock");
      var s=numScore(teams.map(function(t,i){return {i:i,n:t.n,g:guesses[i]};}));
      var pad=$("#qpad");if(pad)pad.remove();$("#qnt").textContent="";$("#qdisp").innerHTML="";
      $("#qans").outerHTML=numHTML(s);
      G2.later(function(){s.forEach(function(x){if(x.pt)scoreTo(teams,x.i,x.pt,-1);});if(s.length&&s[0].pt){X.sfx(s[0].d===0?"bigwin":"ok");if(s[0].d===0)streakFx("Tam isabet!");}},700);
      $("#fun").textContent=cur.it.f||"";X.say("Cevap "+cur.it.n+" "+cur.it.u);
    }

    /* ---- telefonla: herkes aynı anda ---- */
    function players(){return G2.ph.names().filter(function(n){return teamOf(n);});}
    function showPhone(){
      var r=RD[cur.rk],it=cur.it;t0=Date.now();ends=t0+r.sec*1000;
      $("#gbody").innerHTML='<div class="qz">'+head()+'<div class="bigcard"><div class="k">'+(r.m==="num"?"Yakın olan kazanır":(it.t==="dy"?"Doğru mu, yanlış mı?":"Soru "+(idx+1)+" / "+P.length))+'</div><div class="q">'+esc(it.q)+'</div>'+
        (r.m==="num"?'<div class="fun">Herkes tahminini telefonundan girsin.</div>':optsHTML(it))+'<div class="qzans" id="qans"></div><div class="fun" id="fun"></div></div>'+
        '<div class="brow"><button class="b" id="reveal">Süreyi bitir</button><button class="b primary" id="nextq">Sonraki</button></div></div>';
      if(r.m!=="num"){fillOpts(it,function(){});$("#opts").classList.add("off");}
      $("#reveal").onclick=function(){phReveal();};
      $("#nextq").onclick=function(){if(!done){phReveal();later2(3000);}else next();};
      X.say(it.q);paintAns();phoneQ();
      count(r.sec,function(){if(!done){X.sfx("buzz");phReveal();}});
    }
    function paintAns(){var b=$("#qans");if(!b)return;var ps=players();
      b.innerHTML=ps.map(function(n){var a=ans[n],c=!a?"":(done?(a.ok?"ok":"no"):"in");return '<span class="'+c+'">'+esc(n)+(a?(done?(a.pt?" +"+a.pt:(a.pt<0?" "+a.pt:"")):" ✓"):"")+'</span>';}).join("")||'<span>Telefon bekleniyor…</span>';}
    function phoneQ(){
      var r=RD[cur.rk],it=cur.it,k=r.nm+" · Soru "+(idx+1)+" / "+P.length;
      G2.ph.set({type:"msg",title:title,k:k,text:it.q,sub:"Cevabını telefonundan ver."});
      G2.ph.names().forEach(function(n){var p=G2.ph.byName(n);if(!p)return;var t=teamOf(n),a=ans[n],u={k:k,t:it.q};
        if(!t){u.s="Bu soruda izliyorsun; sonraki sorudan katılırsın.";G2.ph.priv(p.id,{ui:u});return;}
        if(done){u.big=a?(a.ok?"Doğru! "+(a.pt?"+"+a.pt:""):(a.pt<0?"Yanlış "+a.pt:"Yanlış")):"Cevap vermedin";u.bc=a&&a.ok?"ok":"no";
          u.s=r.m==="num"?("Cevap: "+nf(it.n,it.u)+" "+it.u+(a?" · senin tahminin "+nf(a.v,it.u):"")):("Doğrusu: "+it.o[it.a]);
          u.list=teams.slice().sort(function(x,y){return y.s-x.s;}).slice(0,6).map(function(x){return [x.n,x.s+" puan"];});}
        else if(a){u.s="Cevabın alındı. Diğerleri bekleniyor…";u.ends=ends;u.total=r.sec;
          if(r.m!=="num")u.rows=rowsFor(it,a.v,true);else u.big=nf(a.v,it.u)+" "+it.u;}
        else{u.ends=ends;u.total=r.sec;u.buzz="q"+idx;
          if(r.m==="num")u.num={k:"qn",ph:"Tahminin"+(it.u?" ("+it.u+")":""),l:"Gönder"};else u.rows=rowsFor(it,-1,false);
          if(r.m==="buzz")u.note="Hızlı parmak: ilk doğru 15, ikinci 9, sonrakiler 5 puan. Yanlış −5.";
          else if(r.neg)u.note="Altın final: doğru +25 (hızlıya bonus), yanlış −10.";else if(r.m==="turn")u.note="Doğru 10 puan, hızlı olana +5’e kadar bonus.";
          if(cur.x2)u.note="ÇİFTE PUAN! "+(u.note||"Bu soruda puanlar iki katı.");}
        G2.ph.priv(p.id,{ui:u});});
    }
    function rowsFor(it,sel,dis){
      if(it.t==="dy")return [[{l:"Doğru",k:"qa",v:0,s:"ok",on:sel===0,dis:dis},{l:"Yanlış",k:"qa",v:1,s:"no",on:sel===1,dis:dis}]];
      return it.o.map(function(t,k){return [{l:"ABCD".charAt(k)+") "+t,k:"qa",v:k,on:sel===k,dis:dis,s:sel===k?"p":""}];});
    }
    function join(n){if(teamOf(n))return true;if(!phone)return false;var t={n:n,s:0,m:[n],st:0};teams.push(t);who[n]=t;return true;}
    G2.phoneGame("quiz");
    G2.ph.on("qa",function(p,c){if(!phone||done||!cur)return {ok:false,err:"Bu soru kapandı."};if(RD[cur.rk].m==="num")return null;join(p.n);if(ans[p.n])return {ok:false,err:"Cevabın zaten alındı."};
      var v=+c.v;if(!(v>=0&&v<cur.it.o.length))return null;ans[p.n]={v:v,t:Date.now()};X.sfx("lock",.5);paintAns();phoneQ();checkAll();});
    G2.ph.on("qn",function(p,c){if(!phone||done||!cur||RD[cur.rk].m!=="num")return {ok:false,err:"Bu soru kapandı."};join(p.n);if(ans[p.n])return {ok:false,err:"Tahminin zaten alındı."};
      var v=Number(String(c.v||"").replace(",","."));if(!isFinite(v))return {ok:false,err:"Bir sayı yaz."};ans[p.n]={v:v,t:Date.now()};X.sfx("lock",.5);paintAns();phoneQ();checkAll();});
    function checkAll(){var ps=players();if(ps.length&&ps.every(function(n){return ans[n];})){stopT();ringOff();var f=$("#fun");if(f)f.textContent="Herkes cevapladı!";G2.later(phReveal,900);}}
    function phReveal(){
      if(done)return;done=true;stopT();ringOff();var r=RD[cur.rk],it=cur.it;X.sfx("lock");
      if(r.m==="num"){
        var s=numScore(Object.keys(ans).map(function(n){return {i:tIdx(teamOf(n)),n:n,g:ans[n].v};}));
        s.forEach(function(x){ans[x.n].ok=x.pt>0;ans[x.n].pt=x.pt;});
        var b=$("#qans");if(b)b.outerHTML=numHTML(s);
        G2.later(function(){s.forEach(function(x){if(x.pt&&x.i>-1)scoreTo(teams,x.i,x.pt,-1);});if(s.length&&s[0].pt)X.sfx(s[0].d===0?"bigwin":"ok");},600);
        $("#fun").textContent=it.f||"";X.say("Cevap "+it.n+" "+it.u);
      }else{
        var a=$("#opts");if(a&&a.children[it.a])a.children[it.a].classList.add("right");
        var right=Object.keys(ans).filter(function(n){return ans[n].v===it.a;}).sort(function(x,y){return ans[x].t-ans[y].t;});
        Object.keys(ans).forEach(function(n){var o=ans[n];o.ok=o.v===it.a;o.pt=0;
          if(o.ok){if(r.m==="buzz"){var k=right.indexOf(n);o.pt=(k===0?15:(k===1?9:5))*mul();}else{var lft=Math.max(0,(t0+r.sec*1000-o.t)/(r.sec*1000));o.pt=(r.p+Math.round(5*lft))*mul();}}
          else o.pt=-r.neg*mul();});
        var gain={};Object.keys(ans).forEach(function(n){var t=teamOf(n);if(!t)return;var i=tIdx(t);gain[i]=(gain[i]||0)+ans[n].pt;
          if(ans[n].ok){t.st=(t.st||0)+1;}else t.st=0;});
        G2.later(function(){Object.keys(gain).forEach(function(i){if(gain[i])scoreTo(teams,+i,gain[i],-1);});},500);
        teams.forEach(function(t,i){if(t.st>=3&&t.st%3===0&&gain[i]>0){t.s+=5;G2.later(function(){streakFx(t.n+": seri! +5");},900);}});
        var nr=right.length;X.sfx(nr?"ok":"no");
        $("#fun").textContent=(right[0]?("En hızlı: "+right[0]+". "):(Object.keys(ans).length?"Kimse bilemedi. ":""))+"Doğrusu: "+it.o[it.a]+"."+(it.f?" "+it.f:"");
        X.say("Doğrusu "+it.o[it.a]);
      }
      paintAns();phoneQ();
      (function(k){G2.later(function(){if(k===nTok)phoneQ();},800);})(nTok);later2(r.m==="num"?8000:6500);
    }
    function phoneWait(rn){if(!phone){G2.ph.set({type:"msg",title:title,k:title,text:"Ekrandan oynanıyor",sub:"Bu yarışma ekrandan cevaplanıyor."});return;}
      G2.ph.names().forEach(function(n){var p=G2.ph.byName(n);if(p)G2.ph.priv(p.id,{ui:{k:title,big:rn,s:"Hazır ol, soru geliyor…"}});});G2.ph.set({type:"msg",title:title,k:title,text:rn});}
    function finish(){
      stopT();
      G2.ph.names().forEach(function(n){var p=G2.ph.byName(n);if(p)G2.ph.priv(p.id,null);});
      var top=teams.slice().sort(function(a,b){return b.s-a.s;});
      G2.ph.set({type:"msg",title:title,k:"Yarışma bitti",text:top[0]?top[0].n+" kazandı!":"Bitti",sub:top.slice(0,5).map(function(t){return t.n+" "+t.s;}).join(" · ")});
      X.showWinner(teams,function(){gQuiz();});
    }
    if(!phone)phoneWait("");
    X.sfx("intro");next();
  }
}

/* =====================================================================
   EMOJİ BİLMECE
   ===================================================================== */
function mask(a,h){var w=0;return a.split("").map(function(ch,i){
  if(ch===" ")return " ";if(!/[A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû0-9]/.test(ch))return ch;
  var s=a.lastIndexOf(" ",i)+1,e=a.indexOf(" ",i);if(e<0)e=a.length;var p=i-s,len=e-s;
  return ((h>=1&&p===0)||(h>=2&&p===len-1)||(h>=3&&p%2===0))?ch.toLocaleUpperCase("tr-TR"):"_";}).join(" ");}
/* emoji seti: bu gece görülmeyenler, konular döner, kolaydan zora; yanlış şıklar aynı konudan ve benzer uzunlukta (cevap göze batmasın) */
function ePlan(all,src,n){
  var S={};if(X.seenGet)X.seenGet("emoji").forEach(function(h,i){S[h]=i+1;});
  var w=src.map(function(x){return {o:x,h:x.h,c:x.c,d:x.d,e:x.d,qk:"",ak:nz(x.a)};}),m=Math.min(n,w.length);
  var fr=w.filter(function(x){return !S[x.h];}).length;if(fr<m&&fr>=6)m=fr; /* tekrar yerine kısa oyun */
  var st=newSt(S,all.length),pick=[],dz={},ans={};
  for(var k=0;k<m;k++){var b=best(w,st,m>1?1+1.8*k/(m-1):1.5,[1,3]);if(!b)break;mark(st,b);pick.push(b.o);ans[b.o.a]=1;}
  return pick.map(function(x){
    var sc=[],wd=x.a.split(" ").length;
    all.forEach(function(y,i){if(y.a===x.a)return;sc.push({a:y.a,i:i,s:(y.c===x.c?0:6)+2*Math.abs(y.a.split(" ").length-wd)+Math.abs(y.a.length-x.a.length)/5+(dz[y.a]?2:0)+(ans[y.a]?5:0)+3*Math.random()});});
    sc.sort(function(p,q){return p.s-q.s||p.i-q.i;});
    var oth=[];for(var i=0;i<sc.length&&oth.length<3;i++)if(oth.indexOf(sc[i].a)<0){oth.push(sc[i].a);dz[sc[i].a]=1;}
    var r=arrange([x.a].concat(oth),0,st);
    return {c:x.c,e:x.e,a:x.a,d:x.d,h:x.h,o:r.o,k:r.a};});
}
function gEmoji(direct){
  var all=(D.emoji||[]).map(function(x){return {c:x[0],e:x[1],a:x[2],d:x[3]||2,h:hsh("e"+x[2])};});
  var cats=[];all.forEach(function(x){if(cats.indexOf(x.c)<0)cats.push(x.c);});
  var cfg=load("klb.cfg.emoji",{n:10,cat:"Hepsi",ph:1});if([8,12,16].indexOf(cfg.n)<0)cfg.n=12;if(cfg.cat!=="Hepsi"&&cats.indexOf(cfg.cat)<0)cfg.cat="Hepsi";
  var phN=G2.ph.online().length;
  if(direct){start(X.savedTeams?X.savedTeams(1):[{n:"Masa",s:0,m:[]}]);return;}
  X.teamSetup({min:1,extra:function(w){
    function row(l,id){var r=mk("div","srow",'<div class="slab">'+l+'</div><div class="chips" id="'+id+'"></div>');w.appendChild(r);return $("#"+id);}
    X.chipRow(row("Kaç bilmece?","emn"),[{l:"8",v:8},{l:"12",v:12},{l:"16",v:16}],cfg.n,function(v){cfg.n=v;});
    X.chipRow(row("Konu","emc"),["Hepsi"].concat(cats),cfg.cat,function(v){cfg.cat=v;});
    if(phN)X.chipRow(row("Nasıl cevaplanacak?","emph"),[{l:"Herkes telefonundan ("+phN+")",v:1},{l:"Ekrandan",v:0}],cfg.ph?1:0,function(v){cfg.ph=v;});
  }},start);
  function start(teams){
    save("klb.cfg.emoji",cfg);
    var src=cfg.cat==="Hepsi"?all:all.filter(function(x){return x.c===cfg.cat;});
    var pool=ePlan(all,src,cfg.n);
    if(X.seenAdd)X.seenAdd("emoji",pool.map(function(x){return x.h;}));
    if(!pool.length){toast("Bu konuda bilmece kalmadı.","warn");return;}
    var phone=!!(cfg.ph&&G2.ph.online().length),who={};if(phone&&teams.length>1&&teams.some(function(t){return t.m&&t.m.length&&!t.m.some(online);})){phone=false;toast("Telefonu olmayan oyuncu var: ekrandan oynanıyor.");}
    if(phone){var nt=[],real=teams.filter(function(t){return t.m&&t.m.length&&teams.length>1;});
      G2.ph.names().forEach(function(n){var r=real.filter(function(t){return t.m.indexOf(n)>-1;})[0];if(r){if(nt.indexOf(r)<0)nt.push(r);who[n]=r;}else{var t2={n:n,s:0,m:[n]};nt.push(t2);who[n]=t2;}});
      teams=nt;teams.forEach(function(t){t.s=0;});}
    var idx=-1,it=null,done=false,hint=0,pot=30,ans={},t0=0,SEC=phone?30:45,title="Emoji Bilmece",eTok=0;
    function teamOf(n){return who[n]||null;}
    function next(){stopT();eTok++;idx++;done=false;hint=0;pot=30;ans={};if(idx>=pool.length){fin();return;}it=pool[idx];show();}
    function show(){
      t0=Date.now();
      $("#gbody").innerHTML='<div class="qz"><div id="qsc">'+X.scoreHTML(teams,-1)+'</div><div class="qzhead"><div><div class="qzr">'+esc(it.c)+' · '+(idx+1)+' / '+pool.length+'</div><div class="qzt">'+(phone?"Telefonundan seç, hızlı olan çok alır":"Bilen takım adına dokunsun")+'</div></div>'+ring(SEC)+'</div>'+
        '<div class="bigcard"><div class="k">Bu ne?</div><div class="emo">'+esc(it.e)+'</div><div class="emohint" id="ehint">'+esc(mask(it.a,0))+'</div><div><span class="empot">Pot <b id="epot">'+pot+'</b> puan</span></div>'+
        (phone?'<div class="qzans" id="qans"></div>':'')+'<div class="fun" id="fun"></div></div>'+
        (phone?'':'<div class="qzbz" id="qbz">'+teams.map(function(t,i){return '<button id="et'+i+'" style="--c:'+G2.TCOL[i%G2.TCOL.length]+'">'+esc(t.n)+'</button>';}).join("")+'</div>')+
        '<div class="brow"><button class="b" id="ehintb">İpucu (−5)</button><button class="b" id="reveal">Cevabı göster</button><button class="b primary" id="nextq">Sonraki</button></div></div>';
      if(!phone)teams.forEach(function(t,i){$("#et"+i).onclick=function(){got(i);};});
      $("#ehintb").onclick=function(){if(done||hint>=3)return;hint++;pot=Math.max(5,pot-5);paint();X.sfx("tick");};
      $("#reveal").onclick=function(){reveal("");};
      $("#nextq").onclick=function(){if(!done){reveal("");var k=eTok;G2.later(function(){if(k===eTok)next();},2200);}else next();};
      X.say(G2.pick(["Bu ne?","Bakalım bu ne?","Emojilere iyi bakın.","Kim bilecek?"]));
      var el=0;stopT();ringSet(SEC,SEC);
      T=G2.every(function(){el++;ringSet(Math.max(0,SEC-el),SEC);
        if(el%8===0&&hint<3){hint++;pot=Math.max(5,pot-5);paint();}
        if(SEC-el<=5&&SEC-el>0)X.sfx("tick");
        if(el>=SEC){stopT();X.sfx("buzz");reveal("Süre doldu.");}},1000);
      paint();
    }
    function paint(){var h=$("#ehint"),p=$("#epot");if(h)h.textContent=mask(it.a,hint);if(p)p.textContent=pot;if(phone){paintAns();phoneQ();}}
    function got(i){if(done)return;done=true;stopT();ringOff();X.sfx("ok");X.sfx("applause",.35);scoreTo(teams,i,pot,-1);$("#ehint").textContent=it.a.toLocaleUpperCase("tr-TR");$("#fun").textContent=teams[i].n+" bildi! +"+pot;X.say(it.a);
      var bz=$("#qbz");if(bz)bz.style.pointerEvents="none";}
    function reveal(m){if(done)return;done=true;stopT();ringOff();X.sfx("lock");var h=$("#ehint");if(h)h.textContent=it.a.toLocaleUpperCase("tr-TR");
      var bz=$("#qbz");if(bz)bz.style.pointerEvents="none";
      if(phone){var right=Object.keys(ans).filter(function(n){return ans[n].v===it.k;}).sort(function(a,b){return ans[a].t-ans[b].t;});
        Object.keys(ans).forEach(function(n){var o=ans[n];o.ok=o.v===it.k;o.pt=o.ok?Math.max(5,o.pot-right.indexOf(n)*3):0;var t=teamOf(n);if(t&&o.pt){var ti=teams.indexOf(t);G2.later(function(){scoreTo(teams,ti,o.pt,-1);},500);}});
        X.sfx(right.length?"ok":"no");$("#fun").textContent=(m?m+" ":"")+(right[0]?"En hızlı: "+right[0]+".":"Kimse bilemedi.");paintAns();phoneQ();(function(k){G2.later(function(){if(k===eTok)phoneQ();},700);G2.later(function(){if(k===eTok)next();},6000);})(eTok);}
      else $("#fun").textContent=(m?m+" ":"")+"Cevap: "+it.a;
      X.say(it.a);}
    function paintAns(){var b=$("#qans");if(!b)return;b.innerHTML=G2.ph.names().map(function(n){var a=ans[n];return '<span class="'+(!a?"":(done?(a.ok?"ok":"no"):"in"))+'">'+esc(n)+(a?(done&&a.pt?" +"+a.pt:" ✓"):"")+'</span>';}).join("");}
    function phoneQ(){
      G2.ph.set({type:"msg",title:title,k:title+" · "+(idx+1)+"/"+pool.length,text:it.e,sub:"Cevabını telefondan seç."});
      G2.ph.names().forEach(function(n){var p=G2.ph.byName(n);if(!p)return;var a=ans[n],u={k:title+" · "+it.c,t:it.e,s:mask(it.a,hint)};
        if(done){u.big=a&&a.ok?"Bildin! +"+a.pt:(a?"Olmadı":"Cevap vermedin");u.bc=a&&a.ok?"ok":"no";u.s="Cevap: "+it.a;u.list=teams.slice().sort(function(x,y){return y.s-x.s;}).slice(0,6).map(function(x){return [x.n,x.s+" puan"];});}
        else{u.ends=t0+SEC*1000;u.total=SEC;u.buzz="e"+idx;u.rows=it.o.map(function(o,k){return [{l:o,k:"ea",v:k,on:a&&a.v===k,dis:!!a,s:a&&a.v===k?"p":""}];});u.note="Pot şimdi "+pot+" puan; ipucu açıldıkça düşer.";if(a)u.s="Seçimin alındı. Bekle…";}
        G2.ph.priv(p.id,{ui:u});});
    }
    G2.phoneGame("emoji");
    G2.ph.on("ea",function(p,c){if(!phone||done||!it)return {ok:false,err:"Bu bilmece kapandı."};if(!teamOf(p.n)){var t={n:p.n,s:0,m:[p.n]};teams.push(t);who[p.n]=t;}
      if(ans[p.n])return {ok:false,err:"Cevabın alındı."};var v=+c.v;if(!(v>=0&&v<it.o.length))return null;ans[p.n]={v:v,t:Date.now(),pot:pot};X.sfx("lock",.5);paintAns();phoneQ();
      var ps=G2.ph.names().filter(teamOf);if(ps.every(function(n){return ans[n];})){stopT();G2.later(function(){reveal("Herkes cevapladı.");},800);}});
    function fin(){stopT();G2.ph.names().forEach(function(n){var p=G2.ph.byName(n);if(p)G2.ph.priv(p.id,null);});X.showWinner(teams,function(){gEmoji();});}
    G2.splash("Kafkas Yarışma Gecesi",title,"Emojilere bak, filmi, şarkıyı, atasözünü bil.",next,2200);
  }
}

/* ---------- kayıt ---------- */
X.GAMEFN.quiz=gQuiz;X.GAMEFN.emoji=gEmoji;
(function(){var g=X.GAMES.filter(function(x){return x.id==="quiz";})[0];if(g){g.nm="Bilgi Yarışması";g.gd="Dört tur: ısınma, hızlı parmak, tahmin, altın final.";}
  if(!X.GAMES.some(function(x){return x.id==="emoji";})){var i=X.GAMES.map(function(x){return x.id;}).indexOf("quiz");X.GAMES.splice(i+1,0,{id:"emoji",ic:"emoji",nm:"Emoji Bilmece",gd:"Emojilerden filmi, şarkıyı, atasözünü bil."});}})();
X.HOW.emoji=["Ekranda emojiler belirir: bir film, şarkı, atasözü ya da şehir.","Bilen takım kendi düğmesine dokunur; pot puanını alır.","Süre geçtikçe ipucu harfleri açılır, pot düşer."];
var H=G2.H2;
H.quiz={tags:["Takım ya da tekli","Çocuklarla da","Telefonla da"],steps:["Takımları kur (ya da <b>Bireysel</b>), yarışma türünü, soru sayısını ve zorluğu seç.","<b>Isınma</b>: sırayla cevap · <b>Hızlı Parmak</b>: bilen takım düğmesine basar, yanlış −5.","<b>Yakın Olan Kazanır</b>: herkes gizlice bir sayı girer, en yakın 20 puan · <b>Altın Final</b>: zor sorular, +25 / −10.","Telefonla oynanırsa herkes aynı anda cevaplar; herkes cevaplayınca soru kapanır. Hızlı olan bonus alır."],tip:"Sorular gece boyunca tekrar etmez, kolaydan zora gider. Fark açılırsa son soru çift puan. “A şıkkı”, “göster”, “sonraki” diye sesle de oynanır."};
H.emoji={tags:["Takım ya da tekli","Çocuklarla da","Telefonla da"],steps:["Ekranda emojiler belirir: film, şarkı, atasözü, şehir, masal…","Bilen takım kendi adına dokunur, <b>pot</b> puanını alır.","Her 8 saniyede bir harf ipucu açılır, pot 5 puan düşer. İstersen <b>İpucu</b>’ya bas.","Telefonla oynanırsa herkes dört şıktan seçer; en hızlı doğru en çok puanı alır."],tip:"Altı çizgiler kelimenin harf sayısını gösterir."};
G2.META.emoji.nw=1;G2.META.quiz.nw=1;
X.renderGames();
})();
