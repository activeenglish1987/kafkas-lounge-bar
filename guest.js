/* Kafkas Lounge Bar — misafir telefonları: QR ile katılım, telefonla hep beraber oynanan oyunlar, şarkı oylaması, fotoğraf duvarı.
   Telefonlar uygulama kurmaz: TV'nin (ya da tabletin) :8787/m adresini açar. Ekran oyun durumunu KLBTapo.guestState ile yayınlar,
   telefonların cevapları KLBRemote({a:"guest"}) ile buraya gelir (X.guestAct). */
(function(){
"use strict";
var X=window.KLBX;if(!X||!X.$||!X.S)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,shuffle=X.shuffle,toast=X.toast,modal=X.modal,closeM=X.closeM,say=X.say;
function sfx(n){if(X.sfx)X.sfx(n);}
var B=window.KLBTapo,HAS=!!(B&&typeof B.guestUrl==="function");
var D=window.KLB||{};

/* ---------- stil ---------- */
var css=mk("style");css.textContent=[
".plobby{display:grid;grid-template-columns:auto 1fr;gap:1.6rem;align-items:center;max-width:58rem;margin:1rem auto 0}",
".qrbox{background:#fff;border-radius:1rem;padding:.7rem;width:15rem;box-shadow:0 0 0 3px rgba(207,165,92,.6),0 18px 40px rgba(0,0,0,.5)}.qrbox svg{display:block;width:100%;height:auto}",
".qrurl{margin-top:.5rem;font-size:.8rem;color:var(--muted,#bba);text-align:center;letter-spacing:.04em;word-break:break-all}",
".plist2{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0 1rem;min-height:2.4rem}",
".pchip{padding:.5rem .95rem;border-radius:999px;border:1px solid rgba(207,165,92,.5);background:linear-gradient(180deg,#2a1c10,#150f0a);color:#f3d9a0;font-size:1.05rem;animation:pin .5s ease}",
".pchip.done{border-color:#5fb37a;box-shadow:0 0 0 2px rgba(95,179,122,.45) inset}.pchip.off{opacity:.4}",
"@keyframes pin{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}",
".ptimer{height:.55rem;border-radius:1rem;background:rgba(207,165,92,.14);overflow:hidden;margin:1rem auto 0;max-width:40rem}.ptimer i{display:block;height:100%;background:linear-gradient(90deg,#8f2c35,#cfa55c,#f3d9a0);transition:width .25s linear}",
".psec{font-family:'Cormorant Garamond',Georgia,serif;font-size:2.4rem;color:#f3d9a0;text-align:center;margin-top:.3rem}",
".gainl{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;margin-top:1rem}.gainl span{padding:.45rem .9rem;border-radius:999px;background:rgba(95,179,122,.15);border:1px solid rgba(95,179,122,.5);color:#cdeed6;font-size:1.05rem}.gainl span.f{background:rgba(243,217,160,.18);border-color:#f3d9a0;color:#fff4dc}",
".opt.dim{opacity:.35}",
".vres{max-width:44rem;margin:1rem auto 0}.vres .r{margin:.7rem 0}.vres .t{display:flex;justify-content:space-between;font-size:1.3rem;color:#f1e6d0}.vres .t b{color:#f3d9a0}",
".vres .bb{height:1rem;border-radius:1rem;background:rgba(207,165,92,.12);margin-top:.35rem;overflow:hidden}.vres .bb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#8f2c35,#cfa55c);transition:width 1.4s cubic-bezier(.2,.8,.2,1)}",
".vres .w{font-size:.95rem;color:rgba(241,230,208,.6);margin-top:.2rem}.vres .r.win .t span{color:#f3d9a0;font-weight:600}",
".lies{display:flex;flex-direction:column;gap:.7rem;max-width:46rem;margin:1rem auto 0}.lies div{padding:1rem 1.2rem;border-radius:1rem;border:1px solid rgba(207,165,92,.35);background:#140e0a;font-size:1.35rem;text-align:left}.lies div b{color:#cfa55c;margin-right:.6rem}.lies div.lie{border-color:#d36a5c;box-shadow:0 0 0 2px rgba(211,106,92,.5) inset}",
".bigw{font-family:'Cormorant Garamond',Georgia,serif;font-size:3.4rem;color:#f3d9a0;text-align:center;letter-spacing:.04em}",
".gjoin{display:flex;align-items:center;gap:.6rem}",
".phw{position:fixed;inset:0;z-index:97;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:0;transition:opacity .9s}.phw.on{opacity:1}",
".phw .pol{background:#f6efe2;padding:1rem 1rem 3.2rem;border-radius:.3rem;box-shadow:0 30px 80px rgba(0,0,0,.7);transform:rotate(-2.5deg);max-width:72vw;position:relative}",
".phw .pol img{display:block;max-width:68vw;max-height:66vh;object-fit:contain}.phw .pol span{position:absolute;left:0;right:0;bottom:.9rem;text-align:center;font-family:'Cormorant Garamond',Georgia,serif;font-size:1.6rem;color:#3a2614;font-style:italic}",
".phw.bg{background:rgba(5,4,3,.72)}",
".gqrbtn{display:inline-flex;align-items:center;gap:.5rem}"
].join("\n");document.head.appendChild(css);

/* ---------- zamanlayıcılar (oyun kapanınca temizlenir) ---------- */
var tms=[],ivs=[];
function later(f,ms){var t=setTimeout(f,ms);tms.push(t);return t;}
function every(f,ms){var t=setInterval(f,ms);ivs.push(t);return t;}
function clearT(){tms.forEach(clearTimeout);ivs.forEach(clearInterval);tms=[];ivs=[];}

/* ---------- oyuncular ---------- */
var P=load("klb.gp",{});if(!P||typeof P!=="object")P={};
function saveP(){var o={};Object.keys(P).forEach(function(k){o[k]={id:k,n:P[k].n};});save("klb.gp",o);}
function rid(){return Math.random().toString(36).slice(2,8)+Math.random().toString(36).slice(2,6);}
function online(){var t=Date.now();return Object.keys(P).map(function(k){return P[k];}).filter(function(p){return t-(p.seen||0)<45000;});}
function byName(n){var l=String(n||"").toLocaleLowerCase("tr");for(var k in P)if(P[k].n.toLocaleLowerCase("tr")===l)return P[k];return null;}
X.phones=function(){return online().length;};
X.phoneNames=function(){return online().map(function(p){return p.n;});};

/* ---------- yayın: ekran → telefonlar ---------- */
var GV=0,dirty=true,game=null,priv={},handler=null,board=null,pubX=[],privX=[],ops={};
function touch(){dirty=true;}
function flush(){
  if(!dirty||!HAS)return;dirty=false;GV++;
  var ids={};Object.keys(P).forEach(function(k){ids[k]=1;});
  var pub={v:GV,title:game&&game.title?game.title:"Masada",names:X.guests?X.guests():[],players:online().map(function(p){return {n:p.n};}),board:board,game:game};
  pubX.forEach(function(f){try{f(pub);}catch(e){}});
  var pv={};Object.keys(P).forEach(function(id){var o={},g=priv[id];if(g)for(var k in g)o[k]=g[k];privX.forEach(function(f){try{f(id,o);}catch(e){}});if(Object.keys(o).length)pv[id]=o;});
  try{B.guestState(JSON.stringify({pub:pub,priv:pv,ids:ids}));}catch(e){}
}
if(HAS){setInterval(flush,250);setInterval(function(){touch();},5000);}
function setGame(g,pv,h){game=g;priv=pv||{};if(h!==undefined)handler=h;touch();}
function endGame(){clearT();game=null;priv={};handler=null;board=null;touch();}
X.onStop(endGame);
X.G={touch:touch,online:online,byName:byName,addPub:function(f){pubX.push(f);},addPriv:function(f){privX.push(f);},on:function(op,f){ops[op]=f;},players:function(){return P;}};

/* ---------- telefonlardan gelen ---------- */
X.guestAct=function(c){
  var op=String(c.op||""),id=String(c.id||"");
  try{
    if(op==="join")return join(c);
    if(op==="photo"){photoIn(c);return {ok:true};}
    var p=P[id];if(!p)return {ok:false,err:"Önce masaya otur.",code:"join"};
    var was=Date.now()-(p.seen||0)>=45000;p.seen=Date.now();if(was){touch();if(X.onPhones)X.onPhones();}
    if(op==="hb")return {ok:true};
    if(op==="yt"){var vid=String(c.v||"");if(!/^[A-Za-z0-9_-]{11}$/.test(vid)||!X.ytPlay)return {ok:false,err:"Bu şarkı açılamadı."};
      var yq=[];try{yq=JSON.parse(String(c.q||"[]"));}catch(e){}if(!Array.isArray(yq))yq=[];
      var yt=String(c.t||"").replace(/[<>]/g,"").slice(0,140);
      if(X.ytAdd){var n=X.ytAdd({id:vid,t:yt,by:p.n});if(n>0){toast(p.n+" istedi, sırada "+n+".: "+yt);return {ok:true,queued:n};}if(n<0){toast(p.n+" istedi: "+yt);return {ok:true};}return {ok:false,err:"Sıra dolu, biraz sonra tekrar dene."};}
      X.ytPlay({id:vid,t:yt,q:yq});toast(p.n+" istedi: "+yt);return {ok:true};}
    if(ops[op])return ops[op](p,c)||{ok:true};
    if(handler){var r=handler(op,p,c);if(r)return r;}
    return {ok:true};
  }catch(e){return {ok:false,err:String(e&&e.message||e)};}
};
function join(c){
  var n=String(c.n||"").replace(/[<>]/g,"").replace(/\s+/g," ").trim().slice(0,14);if(!n)return {ok:false,err:"Adını yaz."};
  n=n.charAt(0).toLocaleUpperCase("tr")+n.slice(1);
  var id=String(c.id||""),ex=byName(n),fresh=false;
  if(!/^[a-z0-9]{6,14}$/.test(id))id="";
  if(ex&&ex.id!==id){ /* aynı ad: başkasının kimliği (gizli rolü, kartı) asla devredilmez */
    if(Date.now()-(ex.seen||0)<45000)return {ok:false,err:n+" adı şu an masada kullanılıyor. Soyadının ilk harfini ekle (ör. "+n+" K)."};
    delete P[ex.id];}
  if(!id)id=rid();
  if(!P[id]||P[id].n!==n)fresh=!ex;
  P[id]={id:id,n:n,seen:Date.now()};saveP();
  if(X.addGuest)X.addGuest(n);
  if(fresh&&!c.s){if(X.welcome)X.welcome(n);else toast(n+" telefonla masaya oturdu.");}
  touch();if(X.onPhones)X.onPhones();
  return {ok:true,id:id,n:n};
}
X.onNightReset=function(){P={};saveP();endGame();};

/* ---------- karekod ---------- */
var qrL=false;
function withQr(cb){if(window.qrcode){cb();return;}if(qrL){setTimeout(function(){withQr(cb);},300);return;}qrL=true;var s=document.createElement("script");s.src="qr.js";s.onload=function(){cb();};s.onerror=function(){qrL=false;};document.head.appendChild(s);}
function gurl(){try{return B.guestUrl();}catch(e){return "";}}
function qrInto(el,url){withQr(function(){try{var q=window.qrcode(0,"M");q.addData(url);q.make();el.innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:true});}catch(e){el.textContent=url;}});}
function chipsHTML(list,done){if(!list.length)return '<span class="fun" style="margin:0">Henüz kimse yok — karekodu okutun.</span>';return list.map(function(p){return '<span class="pchip'+(done&&done[p.id]?" done":"")+'">'+esc(p.n)+'</span>';}).join("");}
X.guestQR=function(){
  if(!HAS){toast("Telefonla katılım yalnızca uygulamada.","warn");return;}
  var u=gurl();
  modal('<h3>Telefonla masaya katıl</h3><p class="mnote">Misafirler telefon kamerasıyla okutsun (aynı Wi-Fi). Uygulama gerekmez: oyunlara telefondan cevap verirler, müzik isterler, fotoğraf gönderirler. Işıklara erişemezler.</p>'+
    '<div class="plobby" style="margin-top:.4rem"><div><div class="qrbox" id="gqr"></div><div class="qrurl">'+esc(u)+'</div></div><div><div class="slab">Katılanlar</div><div class="plist2" id="gql"></div></div></div>'+
    '<div class="act"><button class="b" id="gqnew">Kodu yenile</button><button class="b primary" id="gqok">Tamam</button></div>');
  qrInto($("#gqr"),u);
  function pl(){var e=$("#gql");if(!e||!$("#ov").classList.contains("on")){clearInterval(iv);return;}e.innerHTML=chipsHTML(online());}
  var iv=setInterval(pl,1000);pl();
  $("#gqok").onclick=closeM;
  $("#gqnew").onclick=function(){try{u=B.guestNewKey();}catch(e){}P={};saveP();qrInto($("#gqr"),u);$(".qrurl").textContent=u;toast("Yeni kod: eski karekod artık çalışmaz.");touch();};
};

/* fotoğraf karekodu: telefon ad sormadan doğrudan fotoğraf gönderme ekranını açar */
X.photoQR=function(){
  if(!HAS){toast("Telefondan fotoğraf yalnızca uygulamada.","warn");return;}
  var u=gurl();if(u)u+=(u.indexOf("?")<0?"?":"&")+"f=1";
  modal('<h3>Telefondan fotoğraf gönder</h3><p class="mnote">Telefon kamerasıyla okutun (aynı Wi-Fi). Açılan sayfada “Fotoğraf çek ya da seç”e dokunun; fotoğraf barın ekranına düşer.</p>'+
    '<div style="display:flex;justify-content:center;margin-top:.4rem"><div><div class="qrbox" id="pqr"></div><div class="qrurl">'+esc(u)+'</div></div></div>'+
    '<div class="act"><button class="b primary" id="pqok">Tamam</button></div>');
  qrInto($("#pqr"),u);
  $("#pqok").onclick=closeM;
};
/* telefon dokunuşu: yeni durum yanıttan ÖNCE uygulamaya yazılsın; telefon hemen sorduğunda güncel ekranı görür (0,8 sn gecikme kalkar) */
(function(){var ga=X.guestAct;X.guestAct=function(c){var r=ga(c);try{flush();}catch(e){}try{if($("#gameov")&&$("#gameov").classList.contains("on")){if(X.idleOn&&X.idleOn()){if(X.hideIdle)X.hideIdle();}else if(X.resetIdle)X.resetIdle();if(X.mirror)X.mirror("act");}}catch(e){}return r;};})();
X.qrInto=qrInto;X.guestUrl=gurl;X.guestCount=function(){try{return online().length;}catch(e){return 0;}};X.guestHas=function(){return HAS;};
/* ---------- telefon lobisi (oyun başlamadan) ---------- */
function lobby(o){
  var u=gurl();
  $("#gbody").innerHTML=X.medal(false)+'<div class="plobby"><div><div class="qrbox" id="lqr"></div><div class="qrurl">Telefon kamerasıyla okut</div></div>'+
    '<div><div class="bigcard" style="margin:0;text-align:left"><div class="k">'+esc(o.k||"Telefonla oyna")+'</div><div class="q" style="font-size:1.6rem">'+esc(o.q||"Herkes telefonunu alsın")+'</div><div class="fun">'+esc(o.fun||"Karekodu okutan masaya oturur. Sorular ekranda, cevaplar telefonda.")+'</div>'+
    '<div class="slab" style="margin-top:.9rem">Masaya oturanlar · <span id="lcnt">0</span></div><div class="plist2" id="lpl"></div><div id="lext"></div></div></div></div>'+
    '<div class="brow" style="margin-top:1rem"><button class="b primary lg" id="lgo">Başla</button>'+(o.classic?'<button class="b" id="lcl">Telefonsuz oyna</button>':'')+'</div>';
  qrInto($("#lqr"),u);
  if(o.extra)o.extra($("#lext"));
  var min=o.min||1;
  function pl(){var e=$("#lpl");if(!e)return;var on=online();e.innerHTML=chipsHTML(on);$("#lcnt").textContent=on.length;var g=$("#lgo");if(g){g.disabled=on.length<min;g.textContent=on.length<min?("En az "+min+" telefon"):"Başla";}}
  pl();every(pl,1000);
  setGame({type:"msg",title:o.title,k:o.title,text:"Oyun birazdan başlıyor",sub:"Herkes masaya otursun."},{},null);
  $("#lgo").onclick=function(){if(online().length<min)return;clearT();o.start();};
  if(o.classic)$("#lcl").onclick=function(){clearT();endGame();o.classic();};
}
function rowChips(box,label,vals,cur,pick){var r=mk("div","srow",'<div class="slab">'+label+'</div><div class="chips"></div>');box.appendChild(r);X.chipRow($(".chips",r),vals,cur,pick);}

/* ---------- ortak: sayaç ---------- */
function countdown(ends,total,onEnd){
  var t0=null;function f(){var l=Math.max(0,ends-Date.now()),s=Math.ceil(l/1000),b=$("#ptb"),e=$("#pts");if(b)b.style.width=(100*l/(total*1000))+"%";if(e)e.textContent=s;
    if(s!==t0){t0=s;if(s>0&&s<=3)sfx("beep");}if(l<=0){clearInterval(iv);onEnd();}}
  var iv=every(f,250);f();return iv;
}
function timerHTML(){return '<div class="ptimer"><i id="ptb" style="width:100%"></i></div><div class="psec" id="pts"></div>';}
function boardList(sc){return Object.keys(sc).map(function(n){return {n:n,s:sc[n]};}).sort(function(a,b){return b.s-a.s;});}
function scoreRow(list){if(!list.length)return "";return X.scoreHTML(list.slice(0,6),-1);}
function finishScores(sc,again){
  var list=boardList(sc);board=list;
  var teams=list.map(function(x){return {n:x.n,s:x.s,m:[x.n]};});if(!teams.length)teams=[{n:"Masa",s:0,m:[]}];
  setGame({type:"msg",title:game&&game.title,k:"Oyun bitti",text:teams.length>1&&teams[0].s>teams[1].s?(teams[0].n+" kazandı!"):"Oyun bitti",sub:"Skorlar ekranda."},{},null);
  X.showWinner(teams,again);
}

/* ================= Quiz Show + Hangi Filmden? (telefonla, hız puanlı) ================= */
var JOKES=["Barmen bile şaşırdı.","Bu soruya kadeh kaldırılmaz.","Masada sessizlik…","Kimse bilemedi; soru masaya bir içki borçlu."];
function phoneQuiz(kind,orig){
  var isFilm=kind==="film";
  var all=isFilm?(D.film||[]).map(function(x){return {c:"Replik",q:"“"+x[0]+"”",o:x[1],a:x[2],f:"Söyleyen: "+x[3]+"."};}):(D.quiz||[]).map(function(x){return {c:x[0],q:x[1],o:x[2],a:x[3],f:x[4]||""};});
  var cats=[];all.forEach(function(x){if(cats.indexOf(x.c)<0)cats.push(x.c);});
  var cfg=load("klb.pcfg."+kind,{n:10,cat:"Hepsi",sec:20});if([10,15,20].indexOf(cfg.n)<0)cfg.n=10;if([15,20,30].indexOf(cfg.sec)<0)cfg.sec=20;
  var title=isFilm?"Hangi Filmden?":"Quiz Show";
  lobby({title:title,k:title+" · telefonla",q:"Hızlı olan kazanır",fun:"Herkes telefonundan cevaplar. Doğru cevap 500 puan, hızlıysan 500'e kadar bonus, üst üste bilirsen seri bonusu.",classic:function(){orig(false);},
    extra:function(b){rowChips(b,"Kaç soru?",[10,15,20],cfg.n,function(v){cfg.n=v;});rowChips(b,"Süre",[{l:"15 sn",v:15},{l:"20 sn",v:20},{l:"30 sn",v:30}],cfg.sec,function(v){cfg.sec=v;});
      if(!isFilm)rowChips(b,"Kategori",["Hepsi"].concat(cats),cfg.cat,function(v){cfg.cat=v;});},
    start:begin});
  function begin(){
    save("klb.pcfg."+kind,cfg);
    var src=(cfg.cat==="Hepsi"||isFilm)?all:all.filter(function(x){return x.c===cfg.cat;});
    var pool=(X.deckTake?X.deckTake(kind,src,Math.min(cfg.n,src.length)):shuffle(src).slice(0,Math.min(cfg.n,src.length))).map(function(it){var ord=shuffle([0,1,2,3]);return {c:it.c,q:it.q,o:ord.map(function(k){return it.o[k];}),a:ord.indexOf(it.a),f:it.f};});
    var sc={},streak={},idx=0;online().forEach(function(p){sc[p.n]=0;});board=boardList(sc);
    function ask(){
      clearT();var it=pool[idx],ends=Date.now()+cfg.sec*1000,ans={};
      setGame({type:"q",title:title,k:it.c+" · Soru "+(idx+1)+" / "+pool.length,text:it.q,opts:it.o,open:true,ends:ends,total:cfg.sec},{},function(op,p,c){
        if(op!=="ans"||!game||!game.open)return null;if(ans[p.id])return {ok:false,err:"Cevabın zaten alındı."};
        var k=+c.k;if(!(k>=0&&k<4))return null;ans[p.id]={k:k,t:Date.now(),n:p.n};priv[p.id]={ans:k};if(sc[p.n]==null)sc[p.n]=0;touch();sfx("tick");done();
        if(Object.keys(ans).length>=Math.max(1,online().length))later(reveal,700);return {ok:true};});
      $("#gbody").innerHTML=scoreRow(boardList(sc))+'<div class="bigcard"><div class="k">'+esc(it.c)+' · Soru '+(idx+1)+' / '+pool.length+'</div><div class="q">'+esc(it.q)+'</div><div class="opts" id="opts"></div>'+timerHTML()+
        '<div class="plist2" id="pdone" style="justify-content:center"></div><div class="fun" id="fun"></div></div><div class="brow" style="margin-top:1rem"><button class="b" id="reveal">Cevabı göster</button><button class="b primary" id="nextq">Sonraki</button></div>';
      it.o.forEach(function(t,k){var b=mk("button","opt",'<span class="lt">'+"ABCD".charAt(k)+'</span><span></span>');b.lastChild.textContent=t;$("#opts").appendChild(b);});
      function done(){var e=$("#pdone");if(e)e.innerHTML=chipsHTML(online(),ans);}
      done();every(done,1500);
      $("#reveal").onclick=reveal;$("#nextq").onclick=next;
      countdown(ends,cfg.sec,reveal);say(it.q.replace(/[“”]/g,""));
      function reveal(){
        if(!game||!game.open)return;game.open=false;clearT();
        var right=[],fast=null;
        Object.keys(ans).forEach(function(id){var a=ans[id],g=0;
          if(a.k===it.a){var rem=Math.max(0,ends-a.t)/(cfg.sec*1000);g=500+Math.round(500*rem);streak[a.n]=(streak[a.n]||0)+1;if(streak[a.n]>=2)g+=Math.min(300,100*(streak[a.n]-1));right.push({n:a.n,g:g,t:a.t,s:streak[a.n]});if(!fast||a.t<fast.t)fast={n:a.n,t:a.t};}
          else streak[a.n]=0;
          sc[a.n]=(sc[a.n]||0)+g;priv[id]={ans:a.k,gain:g};});
        online().forEach(function(p){if(!ans[p.id]){streak[p.n]=0;priv[p.id]={gain:0};}});
        board=boardList(sc);game.reveal={a:it.a};touch();
        var ob=$("#opts");if(ob)Array.prototype.forEach.call(ob.children,function(b,k){b.classList.add(k===it.a?"right":"dim");});
        right.sort(function(a,b){return a.t-b.t;});
        var fun=$("#fun");
        if(right.length){sfx("ok");if(fun)fun.innerHTML='<div class="gainl">'+right.map(function(r,i){return '<span'+(i===0?' class="f"':'')+'>'+esc(r.n)+' +'+r.g+(r.s>=3?' · '+r.s+" doğru üst üste":"")+(i===0?' · en hızlı':'')+'</span>';}).join("")+'</div>'+(it.f?'<div class="fun">'+esc(it.f)+'</div>':'');
          say("Doğru cevap: "+it.o[it.a]+". En hızlı "+right[0].n+".");}
        else{sfx("no");var j=JOKES[Math.floor(Math.random()*JOKES.length)];if(fun)fun.textContent="Doğrusu: "+it.o[it.a]+". "+j;say("Kimse bilemedi. Doğrusu "+it.o[it.a]);}
        var sr=$(".score");if(sr)sr.outerHTML=scoreRow(board);
        later(next,9000);
      }
    }
    function next(){clearT();idx++;if(idx>=pool.length)finishScores(sc,function(){phoneQuiz(kind,orig);});else ask();}
    ask();
  }
}

/* ================= oylama motoru (Kim Daha, Bu mu Şu mu, Mafya, Yalan) ================= */
function runVote(o){
  /* o: {title,k,text,opts,sec,anon,change,voters:[id]|null,onDone(res,winners),tvHTML} */
  var votes={},ends=Date.now()+(o.sec||25)*1000,closed=false;
  var voters=o.voters||null;
  function canVote(p){return !voters||voters.indexOf(p.id)>-1;}
  setGame({type:"vote",title:o.title,k:o.k,text:o.text,opts:o.opts,open:true,ends:ends,total:o.sec||25,change:!!o.change},{},function(op,p,c){
    if(op!=="vote"||closed)return null;if(!canVote(p))return {ok:false,err:"Bu oylamada oyun yok."};
    var v=+c.v;if(!(v>=0&&v<o.opts.length))return null;if(votes[p.id]!=null&&!o.change)return {ok:false,err:"Oyun zaten alındı."};
    votes[p.id]=v;priv[p.id]=Object.assign(priv[p.id]||{},{vote:v});touch();sfx("tick");paint();
    var need=(voters||online().map(function(x){return x.id;})).filter(function(id){return P[id]&&Date.now()-(P[id].seen||0)<45000;}).length;
    if(Object.keys(votes).length>=Math.max(1,need)&&!o.change)later(close,800);return {ok:true};});
  $("#gbody").innerHTML=(o.top||"")+'<div class="bigcard"><div class="k">'+esc(o.k)+'</div><div class="q">'+esc(o.text)+'</div>'+(o.tvHTML||'<div class="fun">Herkes telefonundan oy versin.</div>')+timerHTML()+
    '<div class="plist2" id="vdone" style="justify-content:center"></div><div id="vres"></div></div><div class="brow" style="margin-top:1rem"><button class="b primary" id="reveal">Sonuçları göster</button></div>';
  function paint(){var e=$("#vdone");if(!e)return;var list=online().filter(canVote);e.innerHTML=chipsHTML(list,votes);}
  paint();every(paint,1500);
  $("#reveal").onclick=close;
  countdown(ends,o.sec||25,close);
  function close(){
    if(closed)return;closed=true;clearT();
    var res=o.opts.map(function(){return {c:0,w:[]};});
    Object.keys(votes).forEach(function(id){var v=votes[id];res[v].c++;if(P[id])res[v].w.push(P[id].n);});
    var max=Math.max.apply(null,res.map(function(r){return r.c;})),win=[];res.forEach(function(r,i){if(r.c===max&&max>0)win.push(i);});
    game.open=false;game.res=res.map(function(r){return {c:r.c,w:o.anon?[]:r.w};});touch();
    sfx("card");
    var tot=res.reduce(function(a,r){return a+r.c;},0)||1,box=$("#vres");
    if(box){box.innerHTML='<div class="vres">'+o.opts.map(function(t,i){return '<div class="r'+(win.indexOf(i)>-1?" win":"")+'"><div class="t"><span>'+esc(t)+'</span><b>'+res[i].c+'</b></div><div class="bb"><i data-w="'+(100*res[i].c/tot)+'"></i></div>'+(!o.anon&&res[i].w.length?'<div class="w">'+esc(res[i].w.join(", "))+'</div>':'')+'</div>';}).join("")+'</div>';
      setTimeout(function(){$$(".vres .bb i").forEach(function(i){i.style.width=i.dataset.w+"%";});},60);}
    var rb=$("#reveal");if(rb)rb.remove();var vd=$("#vdone");if(vd)vd.remove();var tb=$(".ptimer");if(tb)tb.remove();var ts=$("#pts");if(ts)ts.remove();
    later(function(){o.onDone(res,win,votes);},1500); /* oyun kapanırsa iptal olur */
  }
}

/* ---- Kim Daha…? ---- */
var DARES=["Bir yudum alsın.","Masaya bir şarkı söylesin.","Bir sonraki turu o ısmarlasın.","En sevdiği film repliğini canlandırsın.","Barmen'e bir kadeh tarif etsin.","Sağındakine iltifat etsin."];
function phoneKim(orig){
  lobby({title:"Kim Daha…?",k:"Kim Daha…? · telefonla",q:"Gizli oylama",fun:"Ekran soruyu sorar, herkes telefonundan gizlice birini seçer. Kimin kime oy verdiği görünmez; sonuç masayı yakar.",min:2,classic:function(){orig(false);},start:begin});
  function begin(){
    var pool=X.deckArr?X.deckArr("kim",D.kim||[]):shuffle(D.kim||[]),idx=0;
    function round(){if(X.deckUse)X.deckUse("kim",idx);
      var names=uniq(X.phoneNames().concat(X.guests?X.guests():[]));
      runVote({title:"Kim Daha…?",k:"Masada kim daha… · "+(idx+1),text:"… "+pool[idx%pool.length],opts:names,sec:25,anon:true,onDone:function(res,win){
        var w=win.map(function(i){return names[i];}),d=DARES[Math.floor(Math.random()*DARES.length)];
        var msg=w.length?(w.join(" ve ")+(w.length>1?": berabere!":"")):"Kimse oy vermedi";
        var box=$("#vres");if(box)box.insertAdjacentHTML("afterbegin",'<div class="bigw">'+esc(msg)+'</div>'+(w.length?'<div class="fun">Ceza: '+esc(d)+'</div>':''));
        if(w.length){sfx("win");X.confetti();say("Masa karar verdi: "+w.join(" ve ")+". "+d);}
        setGame({type:"msg",title:"Kim Daha…?",k:"Masa karar verdi",text:msg,sub:w.length?"Ceza: "+d:""},{},null);
        var br=mk("div","brow",'<button class="b primary lg" id="nx">Sonraki soru</button>');br.style.marginTop="1rem";$("#gbody").appendChild(br);
        $("#nx").onclick=function(){idx++;round();};}});
    }
    round();
  }
}
function uniq(a){var o=[];a.forEach(function(x){if(x&&o.indexOf(x)<0)o.push(x);});return o;}

/* ---- Bu mu, Şu mu? ---- */
function phoneWyr(orig){
  lobby({title:"Bu mu, Şu mu?",k:"Bu mu, Şu mu? · telefonla",q:"Masa ikiye bölünsün",fun:"Herkes telefonundan tarafını seçer. Kim hangi tarafta, ekranda görünür; azınlık kendini savunur.",min:2,classic:function(){orig(false);},start:begin});
  function begin(){
    var pool=X.deckArr?X.deckArr("wyr",D.wyr||[]):shuffle(D.wyr||[]),idx=0;
    function round(){
      var it=pool[idx%pool.length];if(X.deckUse)X.deckUse("wyr",idx);
      runVote({title:"Bu mu, Şu mu?",k:"İkilem · "+(idx+1),text:it[0]+"  ya da  "+it[1]+"?",opts:[it[0],it[1]],sec:20,anon:false,onDone:function(res){
        var a=res[0].c,b=res[1].c,msg;
        if(!a&&!b)msg="Kimse seçmedi";else if(!a||!b)msg="Oy birliği!";else if(a===b)msg="Masa tam ikiye bölündü!";
        else{var mi=a<b?0:1;msg="Azınlık savunsun: "+res[mi].w.join(", ");}
        var box=$("#vres");if(box)box.insertAdjacentHTML("afterbegin",'<div class="bigw" style="font-size:2.4rem">'+esc(msg)+'</div>');
        sfx("ding");say(msg);
        setGame({type:"msg",title:"Bu mu, Şu mu?",k:"Sonuç",text:msg},{},null);
        var br=mk("div","brow",'<button class="b primary lg" id="nx">Sonraki ikilem</button>');br.style.marginTop="1rem";$("#gbody").appendChild(br);
        $("#nx").onclick=function(){idx++;round();};}});
    }
    round();
  }
}

/* ---- İki Doğru Bir Yalan (yazan telefondan yazar, masa telefondan tahmin eder) ---- */
function phoneLie(orig){
  lobby({title:"İki Doğru Bir Yalan",k:"İki Doğru Bir Yalan · telefonla",q:"Yalanı yakala",fun:"Sırası gelen telefonuna üç cümle yazar. Ekranda belirince herkes yalanı tahmin eder. Bilen 300 puan, kandıran kandırdığı kişi başı 200 puan.",min:3,classic:function(){orig(false);},start:begin});
  function begin(){
    var order=shuffle(online().map(function(p){return p.id;})),oi=0,sc={};online().forEach(function(p){sc[p.n]=0;});board=boardList(sc);
    function turn(){
      clearT();order=order.filter(function(id){return P[id];});online().forEach(function(p){if(order.indexOf(p.id)<0)order.push(p.id);});if(order.length<2){toast("Yeterli oyuncu kalmadı.","warn");finishScores(sc,function(){phoneLie(orig);});return;}
      var wid=order[oi%order.length],w=P[wid];
      var pv={},got=false;pv[wid]={write:1};
      setGame({type:"msg",title:"İki Doğru Bir Yalan",k:"Sıra: "+w.n,text:w.n+" üç cümle yazıyor…",sub:"Hazırlan: biri yalan."},pv,function(op,p,c){
        if(op!=="lie"||p.id!==wid)return null;if(got)return {ok:true}; /* çift gönderim: iki oylama (iki sayaç) açılmasın */
        var s=[c.a,c.b,c.c].map(function(x){return String(x||"").trim().slice(0,90);}),l=+c.l;
        if(s.some(function(x){return !x;})||!(l>=0&&l<3))return {ok:false,err:"Üç cümle ve yalan seçimi gerekli."};
        got=true;later(function(){guess(w,s,l);},50);return {ok:true};});
      $("#gbody").innerHTML=scoreRow(board)+'<div class="bigcard"><div class="k">Sıra</div><div class="q">'+esc(w.n)+'</div><div class="fun">Telefonuna üç cümle yazıyor: ikisi doğru, biri yalan. Diğerleri yüzüne baksın…</div></div><div class="brow" style="margin-top:1rem"><button class="b" id="lskip">Sıradakine geç</button><button class="b" id="lend">Oyunu bitir</button></div>';
      $("#lskip").onclick=function(){oi++;turn();};$("#lend").onclick=function(){finishScores(sc,function(){phoneLie(orig);});};
      say(w.n+", sıra sende. Telefonuna üç şey yaz.");
    }
    function guess(w,s,l){
      var voters=online().map(function(p){return p.id;}).filter(function(id){return id!==w.id;});
      var opts=s.map(function(x,i){return (i+1)+". "+x;});
      runVote({title:"İki Doğru Bir Yalan",k:w.n+" anlatıyor",text:"Hangisi yalan?",opts:opts,sec:40,anon:false,voters:voters,top:scoreRow(board),
        tvHTML:'<div class="lies">'+s.map(function(x,i){return '<div><b>'+(i+1)+'</b>'+esc(x)+'</div>';}).join("")+'</div>',
        onDone:function(res,win,votes){
          var fooled=0,right=[];Object.keys(votes).forEach(function(id){var p=P[id];if(!p)return;if(votes[id]===l){sc[p.n]=(sc[p.n]||0)+300;right.push(p.n);}else fooled++;});
          sc[w.n]=(sc[w.n]||0)+fooled*200;board=boardList(sc);
          $$(".lies div").forEach(function(d,i){if(i===l)d.classList.add("lie");});
          var msg="Yalan: "+(l+1)+". cümle"+(right.length?" · Bilenler: "+right.join(", "):" · Kimse bilemedi!")+(fooled?" · "+w.n+" "+fooled+" kişiyi kandırdı":"");
          var box=$("#vres");if(box)box.insertAdjacentHTML("afterbegin",'<div class="fun" style="font-size:1.3rem;color:#f3d9a0">'+esc(msg)+'</div>');
          sfx(fooled>right.length?"no":"ok");say(msg);
          var sr=$(".score");if(sr)sr.outerHTML=scoreRow(board);
          setGame({type:"msg",title:"İki Doğru Bir Yalan",k:"Sonuç",text:"Yalan: "+s[l],sub:msg},{},null);
          var br=mk("div","brow",'<button class="b primary lg" id="nextp">Sıradaki oyuncu</button><button class="b" id="lend2">Oyunu bitir</button>');br.style.marginTop="1rem";$("#gbody").appendChild(br);
          $("#nextp").onclick=function(){oi++;turn();};$("#lend2").onclick=function(){finishScores(sc,function(){phoneLie(orig);});};}});
    }
    turn();
  }
}

/* ================= Tabu (anlatanın kartı kendi telefonunda; ekran yalnızca süreyi ve skoru gösterir) ================= */
function phoneTabu(orig){
  var cfg=load("klb.cfg.tabu",{sec:60});if([60,90,120].indexOf(cfg.sec)<0)cfg.sec=60;
  X.teamSetup({min:2,extra:function(w){var r=mk("div","srow",'<div class="slab">Tur süresi</div><div class="chips" id="tsec"></div>');w.appendChild(r);
    X.chipRow($("#tsec"),[{l:"60 sn",v:60},{l:"90 sn",v:90},{l:"120 sn",v:120}],cfg.sec,function(v){cfg.sec=v;});
    var n=mk("div","fun",'Telefonu olan anlatıcının kartı kendi telefonuna gelir; ekranda kelime görünmez. Telefonu yoksa kart ekranda çıkar.');n.style.marginTop=".6rem";w.appendChild(n);}},function(teams){
    save("klb.cfg.tabu",cfg);
    var pool=X.deckArr?X.deckArr("tabu",D.tabu||[]):shuffle(D.tabu||[]),idx=0,ti=0,rs=0,time=0,turnIx=teams.map(function(){return 0;}),teller=null,iv=null;
    function pickTeller(t){
      var mem=(t.m||[]).map(byName).filter(function(p){return p&&Date.now()-(p.seen||0)<45000;});
      if(!mem.length)return null;var p=mem[turnIx[ti]%mem.length];turnIx[ti]++;return p;
    }
    function ready(){
      clearT();teller=pickTeller(teams[ti]);
      setGame({type:"msg",title:"Tabu",k:"Sıradaki tur",text:teams[ti].n,sub:teller?teller.n+" anlatacak":"Anlatan ekranı alsın"},{},null);
      $("#gbody").innerHTML=X.scoreHTML(teams,ti)+'<div class="bigcard"><div class="k">Sıradaki tur</div><div class="q">'+esc(teams[ti].n)+'</div><div class="fun">'+(teller?esc(teller.n)+" anlatıyor — kart telefonunda. Takımı ekrana baksın.":"Anlatan ekranı alsın; takımı karşısına geçsin.")+' '+cfg.sec+' saniye.</div></div><div class="brow" style="margin-top:1rem"><button class="b primary lg" id="rgo">Turu başlat</button><button class="b" id="tend">Oyunu bitir</button></div>';
      $("#rgo").onclick=round;$("#tend").onclick=function(){X.showWinner(teams,function(){phoneTabu(orig);});};
    }
    function round(){rs=0;time=cfg.sec;sfx("go");card();
      iv=every(function(){time--;var tm=$("#tm"),tb=$("#tb");if(tm)tm.textContent=time;if(tb)tb.style.width=(100*time/cfg.sec)+"%";if(time>0&&time<=5)sfx("beep");if(time<=0)endRound();},1000);}
    function hit(ok){if(!game)return;if(ok){sfx("ok");rs++;}else sfx("pass");idx++;card();}
    function card(){
      var it=pool[idx%pool.length],ends=Date.now()+time*1000;if(X.deckUse)X.deckUse("tabu",idx);
      var pv={};if(teller)pv[teller.id]={tabu:{w:it[0],bans:it[1],team:teams[ti].n}};
      setGame({type:"msg",title:"Tabu",k:teams[ti].n+" · "+rs+" doğru",text:teller?teller.n+" anlatıyor":"Ekrandaki kelime",sub:"Tahmin et!",ends:ends,total:cfg.sec},pv,function(op,p,c){
        if(op!=="tabu"||!teller||p.id!==teller.id)return null;hit(c.r==="ok");return {ok:true};});
      $("#gbody").innerHTML='<div class="score"><div class="sc act"><span class="n">'+esc(teams[ti].n)+'</span><span class="p" id="sc">'+rs+'</span></div><div class="sc"><span class="n">Süre</span><span class="p" id="tm">'+time+'</span></div></div>'+
        '<div class="tbar"><i id="tb" style="width:'+(100*time/cfg.sec)+'%"></i></div>'+
        (teller?'<div class="bigcard"><div class="k">Anlatıyor</div><div class="bigw">'+esc(teller.n)+'</div><div class="fun">Kart telefonunda · bilen bağırsın!</div></div>'
               :'<div class="taboocard"><div class="w">'+esc(it[0])+'</div><div class="bans">'+it[1].map(function(x){return "<span>"+esc(x)+"</span>";}).join("")+'</div></div>')+
        '<div class="brow" style="margin-top:1.1rem"><button class="b ox lg" id="pas">Pas</button><button class="b ok lg" id="dogru">Doğru</button></div><div class="brow" style="margin-top:.6rem"><button class="b sm" id="stopg">Turu bitir</button></div>';
      $("#dogru").onclick=function(){hit(true);};$("#pas").onclick=function(){hit(false);};$("#stopg").onclick=endRound;
    }
    function endRound(){
      clearT();sfx("end");teams[ti].s+=rs;idx++;var who=teams[ti].n,got=rs;ti=(ti+1)%teams.length;
      setGame({type:"msg",title:"Tabu",k:"Tur bitti",text:who+": "+got+" doğru"},{},null);
      $("#gbody").innerHTML=X.scoreHTML(teams,-1)+'<div class="bigcard"><div class="k">Tur bitti</div><div class="q">'+esc(who)+': '+got+' doğru</div><div class="fun">'+(got>=7?"Anlatım ustası.":(got>=3?"Fena değil.":"Anlatan değişsin."))+'</div></div><div class="brow" style="margin-top:1rem"><button class="b primary lg" id="nextr">Sıradaki takım</button><button class="b" id="tend">Oyunu bitir</button></div>';
      $("#nextr").onclick=ready;$("#tend").onclick=function(){X.showWinner(teams,function(){phoneTabu(orig);});};
    }
    ready();
  });
}

/* ================= Mafya (roller ve gece görevleri telefonda, gündüz oylaması telefonda) ================= */
var ROLE={mafya:["Mafya","Gece kurbanını seç. Gündüz kendini ele verme."],doktor:["Doktor","Her gece birini koru. Kendini de koruyabilirsin."],dedektif:["Dedektif","Her gece birini sorgula: mafya mı, değil mi?"],vatandas:["Vatandaş","Gündüz konuş, dinle, mafyayı bul."]};
function phoneMafia(orig){
  lobby({title:"Mafya",k:"Mafya · telefonla",q:"Şehir uyur, telefonlar konuşur",fun:"Roller gizlice telefonlara gelir. Gece mafya, doktor ve dedektif seçimini telefondan yapar; gündüz herkes telefondan oy verir. En az 4 kişi.",min:4,classic:function(){orig(false);},start:begin});
  function begin(){
    var ids=online().map(function(p){return p.id;}),n=ids.length,mc=n>=10?3:(n>=7?2:1),useDet=n>=5;
    var roles=[];for(var i=0;i<mc;i++)roles.push("mafya");roles.push("doktor");if(useDet)roles.push("dedektif");while(roles.length<n)roles.push("vatandas");roles=shuffle(roles);
    var ps=ids.map(function(id,i){return {id:id,n:P[id].n,role:roles[i],alive:true};}),night=0,kill=null,saved=null,info={};
    function alive(f){return ps.filter(function(p){return p.alive&&(!f||f(p));});}
    function base(){var pv={};ps.forEach(function(p){var mates=p.role==="mafya"?ps.filter(function(q){return q.role==="mafya"&&q!==p;}).map(function(q){return q.n;}):[];
      pv[p.id]={role:ROLE[p.role][0]+(p.alive?"":" · öldün"),roleText:ROLE[p.role][1]+(mates.length?" Ortağın: "+mates.join(", ")+".":"")};if(info[p.id])pv[p.id].info=info[p.id];});return pv;}
    function stage(k,q,fun,extra){$("#gbody").innerHTML='<div class="bigcard"><div class="k">'+k+'</div><div class="q">'+q+'</div><div class="fun" id="sfun">'+(fun||"")+'</div></div>'+(extra||"");}
    function deal(){
      setGame({type:"msg",title:"Mafya",k:"Roller dağıtıldı",text:"Rolüne bak — kimse görmesin",sub:"Karta basılı tut."},base(),null);
      stage("Rol dağıtımı","Roller telefonlarda","Herkes telefonundaki kartı basılı tutup rolüne baksın. "+mc+" mafya, 1 doktor"+(useDet?", 1 dedektif":"")+".",'<div class="brow" style="margin-top:1rem"><button class="b primary lg" id="mgo">Herkes baktı: gece başlasın</button></div>');
      $("#mgo").onclick=nightStart;say("Roller telefonlarınızda. Kimseye göstermeyin.");
    }
    function nightStart(){
      night++;kill=null;saved=null;sfx("night");
      setGame({type:"msg",title:"Mafya",k:"Gece "+night,text:"Şehir uyur",sub:"Telefonunu yüzüstü kapat."},base(),null);
      stage("Gece "+night,"Şehir uyur","Herkes gözlerini kapatsın, telefonunu eline alsın.");say("Şehir uyur. Herkes gözlerini kapatsın.");
      later(mafStep,5000);
    }
    /* gece adımı: rolü olanlar telefondan seçer; adım süresi sabit (kim rol sahibi, süreden anlaşılmasın) */
    function step(role,wake,q,targets,onPick,next){
      var who=alive(function(p){return p.role===role;});
      if(!ps.some(function(p){return p.role===role;})){next();return;}
      say(wake);var picked=null,pv=base();
      who.forEach(function(p){pv[p.id].pick={k:"Gece "+night+" · "+ROLE[role][0],q:q,opts:targets(p).map(function(t){return t.n;}),sel:null};});
      var tlist={};who.forEach(function(p){tlist[p.id]=targets(p);});
      setGame({type:"msg",title:"Mafya",k:"Gece "+night,text:wake.replace(/\.$/,""),sub:"Gözler kapalı."},pv,function(op,p,c){
        if(op!=="pick"||picked||!tlist[p.id])return null;var t=tlist[p.id][+c.v];if(!t)return null;picked=t;
        who.forEach(function(w){if(priv[w.id]&&priv[w.id].pick)priv[w.id].pick.sel=+c.v;});onPick(t,p);touch();sfx("chip");return {ok:true};});
      stage("Gece "+night,wake.replace(/\.$/,""),"Seçim telefonda yapılıyor…");
      var t0=Date.now(),minT=9000+Math.random()*3000;
      every(function(){var el=Date.now()-t0;if((picked&&el>minT)||el>45000||(!who.length&&el>minT)){clearT();say(ROLE[role][0]+" uyur.");stage("Gece "+night,ROLE[role][0]+" uyur","");setGame({type:"msg",title:"Mafya",k:"Gece "+night,text:ROLE[role][0]+" uyur"},base(),null);later(next,3000);}},500);
    }
    function mafStep(){step("mafya","Mafya uyanır ve kurbanını seçer.","Kurbanını seç",function(){return alive(function(p){return p.role!=="mafya";});},function(t){kill=t;},docStep);}
    function docStep(){step("doktor","Doktor uyanır.","Bu gece kimi koruyacaksın?",function(){return alive();},function(t){saved=t;},detStep);}
    function detStep(){step("dedektif","Dedektif uyanır.","Kimi sorgulayacaksın?",function(me){return alive(function(p){return p!==me;});},function(t,me){info[me.id]="Gece "+night+": "+t.n+" — "+(t.role==="mafya"?"MAFYA":"mafya değil");},morning);}
    function morning(){
      clearT();var dead=(kill&&kill!==saved)?kill:null;if(dead)dead.alive=false;sfx("bell");
      var msg=dead?(dead.n+" bu gece öldürüldü."):"Bu gece kimse ölmedi."+(kill?" Doktor iş başındaydı.":"");say("Şehir uyanır. "+msg);
      if(win())return;
      stage("Gündüz "+night,esc(msg),"Tartışın. Hazır olunca oylamayı başlatın.",'<div class="brow" style="margin-top:1rem"><button class="b primary lg" id="mvote">Oylamayı başlat</button></div>');
      setGame({type:"msg",title:"Mafya",k:"Gündüz "+night,text:msg,sub:"Tartışın — oylama birazdan."},base(),null);
      $("#mvote").onclick=dayVote;
    }
    function dayVote(){
      var al=alive(),opts=al.map(function(p){return p.n;}).concat(["Kimse asılmasın"]);
      runVote({title:"Mafya",k:"Gündüz "+night+" · oylama",text:"Kim asılsın?",opts:opts,sec:90,anon:false,change:true,voters:al.map(function(p){return p.id;}),
        onDone:function(res,winIx){
          var top=winIx.length===1&&winIx[0]<al.length?al[winIx[0]]:null;
          if(!top){var m0=winIx.length>1?"Oylar eşit: kimse asılmadı.":"Kimse asılmadı.";say(m0);next(m0);return;}
          top.alive=false;sfx(top.role==="mafya"?"ok":"no");var m=top.n+" asıldı. "+(top.role==="mafya"?"Mafyaydı.":"Masumdu.");say(m);
          if(win())return;next(m);}});
      priv=base();touch(); /* oylama sırasında da roller telefonda kalsın */
      function next(m){var box=$("#vres");if(box)box.insertAdjacentHTML("afterbegin",'<div class="bigw" style="font-size:2.2rem">'+esc(m)+'</div>');
        setGame({type:"msg",title:"Mafya",k:"Gündüz "+night,text:m,sub:"Gece çöküyor."},base(),null);
        var br=mk("div","brow",'<button class="b primary lg" id="mnight">Geceye geç</button>');br.style.marginTop="1rem";$("#gbody").appendChild(br);$("#mnight").onclick=nightStart;}
    }
    function win(){var m=alive(function(p){return p.role==="mafya";}).length,o=alive().length-m;if(m===0){finish(false);return true;}if(m>=o){finish(true);return true;}return false;}
    function finish(mafWin){
      clearT();var winners=ps.filter(function(p){return (p.role==="mafya")===mafWin;}).map(function(p){return p.n;});
      $("#gbody").innerHTML='<div class="bigcard"><div class="k">Oyun bitti</div><div class="q">'+(mafWin?"Mafya kazandı":"Şehir kazandı")+'</div><div class="fun">'+(mafWin?"Şehir artık onların.":"Sokaklar bu gece güvenli.")+'</div><div class="rank">'+ps.map(function(p){return '<div class="r'+((p.role==="mafya")===mafWin?" w1":"")+'"><b>'+(p.alive?"✓":"†")+'</b><span>'+esc(p.n)+'</span><em>'+ROLE[p.role][0]+'</em></div>';}).join("")+'</div></div><div class="brow" style="margin-top:1rem"><button class="b primary lg" id="again">Yeni oyun</button></div>';
      $("#again").onclick=function(){phoneMafia(orig);};sfx("win");X.confetti();say(mafWin?"Mafya kazandı.":"Şehir kazandı.");
      setGame({type:"msg",title:"Mafya",k:"Oyun bitti",text:mafWin?"Mafya kazandı":"Şehir kazandı",sub:ps.map(function(p){return p.n+": "+ROLE[p.role][0];}).join(" · ")},{},null);
      X.onResult("Mafya",winners,(mafWin?"Mafya":"Şehir")+" ("+winners.join(", ")+")");
    }
    deal();
  }
}

/* ---------- oyunlara bağla: telefon varsa telefon sürümü, yoksa eskisi; "Nasıl oynanır"da ayrıca düğme ---------- */
var PHONE={film:{min:1,fn:function(o){phoneQuiz("film",o);}},kim:{min:2,fn:phoneKim},wyr:{min:2,fn:phoneWyr},lie:{min:3,fn:phoneLie},tabu:{min:2,fn:phoneTabu},mafya:{min:4,fn:phoneMafia}};
var ORIG={};
/* telefonlu sürüm bu cihazdaki telefonlarla oynanır: diğer ekrana aynalanmaz (orada telefon yok, klasik sürüm açılırdı) */
X.isPhoneGame=function(id){return !!(HAS&&PHONE[id]&&online().length>=PHONE[id].min);};
function hook(){
  if(!HAS||!X.GAMEFN)return;
  Object.keys(PHONE).forEach(function(id){
    var o=X.GAMEFN[id];if(!o||ORIG[id])return;ORIG[id]=o;
    X.GAMEFN[id]=function(d){if(online().length>=PHONE[id].min)PHONE[id].fn(ORIG[id]);else ORIG[id](d);};
  });
}
hook();setTimeout(hook,0);
X.phoneGame=function(id){return HAS&&!!PHONE[id];};
X.phoneStart=function(id){if(!PHONE[id])return;hook();PHONE[id].fn(ORIG[id]||X.GAMEFN[id]);};

/* ---------- giriş noktaları: Oyun Masası ve "Bu gece masada" ---------- */
if(HAS){
  var gw=$("#games");
  if(gw){var bar=mk("div","brow",'<button class="b primary gqrbtn" id="gqrOpen">📱 Telefonla katıl <span id="gqrN"></span></button>');bar.style.margin="0 0 1rem";gw.parentNode.insertBefore(bar,gw);$("#gqrOpen").onclick=X.guestQR;}
  var rw=$("#ngEdit");if(rw){var b2=mk("button","b sm");b2.textContent="📱 Telefonla katıl";b2.onclick=X.guestQR;rw.parentNode.insertBefore(b2,rw.nextSibling);}
  setInterval(function(){var e=$("#gqrN");if(e){var n=online().length;e.textContent=n?"· "+n+" telefon":"";}},2000);
}

/* ================= şarkı oylaması ================= */
var SV={};/* id → seçim */
function songOpts(){
  var g=[{n:"Kafkas plakları",opts:(X.STN||[]).map(function(s,i){return {id:"s"+i,n:s.n};})}];
  if(X.YL&&X.YL.length)g.push({n:"YouTube caz listeleri",opts:X.YL.map(function(y,i){return {id:"y"+i,n:y[1]};})});
  return g;
}
function nowPlaying(){var S=X.S,j=S.juke||{};if(!j.playing)return "Müzik durdu";if(j.src==="yt"&&X.YL&&X.YL[j.y|0])return X.YL[j.y|0][1];var s=(X.STN||[])[j.i|0];return s?s.n:"—";}
function counts(){var c={};Object.keys(SV).forEach(function(id){if(P[id])c[SV[id]]=(c[SV[id]]||0)+1;});return c;}
X.G.addPub(function(pub){var c=counts();pub.music={now:nowPlaying(),groups:songOpts().map(function(g){return {n:g.n,opts:g.opts.map(function(o){return {id:o.id,n:o.n,v:c[o.id]||0};})};})};});
X.G.addPriv(function(id,o){if(SV[id])o.song=SV[id];});
X.G.on("song",function(p,c){
  var v=String(c.v||"");if(!/^[sy]\d{1,2}$/.test(v))return {ok:false,err:"Bilinmeyen seçim"};
  SV[p.id]=v;var cnt=counts()[v]||0,n=online().length,need=n<=2?1:Math.ceil(n/2);
  var nm=(songOpts().map(function(g){return g.opts;}).reduce(function(a,b){return a.concat(b);},[]).filter(function(o){return o.id===v;})[0]||{}).n||"";
  if(X.memSong)X.memSong(p.n,nm);
  if(cnt>=need){
    var voters=Object.keys(SV).filter(function(id){return SV[id]===v;});voters.forEach(function(id){delete SV[id];});
    var i=+v.slice(1);if(v.charAt(0)==="y"&&X.ytGo)X.ytGo(i);else if(X.jukeGo)X.jukeGo(i);
    toast("Masa seçti: "+nm);sfx("ding");touch();return {ok:true,msg:"Çalıyor: "+nm};
  }
  toast(p.n+" istiyor: "+nm+" ("+cnt+"/"+need+")");touch();return {ok:true,msg:"İsteğin alındı ("+cnt+"/"+need+" oy)"};
});

/* ================= fotoğraflar ================= */
var phw=mk("div","phw",'<div class="pol"><img alt=""><span></span></div>');document.body.appendChild(phw);
var phT=null;
function showPhoto(f,cap,bg){
  var im=$("img",phw);im.onload=function(){phw.classList.toggle("bg",!!bg);phw.classList.add("on");clearTimeout(phT);phT=setTimeout(function(){phw.classList.remove("on");},bg?9000:7000);};
  $("span",phw).textContent=cap||"";$(".pol",phw).style.transform="rotate("+(Math.random()*6-3).toFixed(1)+"deg)";im.src="_ph/"+encodeURIComponent(f);
}
function photoIn(c){var p=P[String(c.id||"")],f=String(c.f||"");if(!/^[0-9a-z_]+\.jpg$/.test(f))return;sfx("card");showPhoto(f,(p?p.n:"Bir misafir")+" gönderdi",true);if(p&&X.memPhoto)X.memPhoto(p.n);}
X.photoList=function(){try{return JSON.parse(B.photos()||"[]");}catch(e){return [];}};
/* ---------- Duvar sekmesi: gecenin fotoğrafları ---------- */
var DV=$("#v-duvar"),dvPlay=null,dvI=0;
var dcss=mk("style");dcss.textContent=".dgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(11rem,1fr));gap:.9rem;margin-top:.4rem}"+
  ".dgrid button{padding:.55rem .55rem 1.7rem;background:#f6efe2;border:0;border-radius:.25rem;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.55);transition:transform .3s}"+
  ".dgrid button:nth-child(3n){transform:rotate(-2deg)}.dgrid button:nth-child(3n+1){transform:rotate(1.6deg)}.dgrid button:hover,.dgrid button:focus{transform:scale(1.05) rotate(0)}"+
  ".dgrid img{display:block;width:100%;aspect-ratio:1;object-fit:cover;background:#ddd}.dempty{text-align:center;color:var(--muted);margin:2.4rem auto;max-width:30rem;line-height:1.6}";
document.head.appendChild(dcss);
function paintDuvar(){
  if(!DV)return;var l=X.photoList();
  DV.innerHTML='<div class="sech"><i></i>Gecenin Duvarı<i></i></div><div class="brow" style="margin-bottom:.6rem">'+(HAS?'<button class="b primary sm" id="dQR">📱 Telefondan fotoğraf gönder</button>':"")+(l.length?'<button class="b sm" id="dPlay">'+(dvPlay?"Durdur":"▶ Duvarı oynat")+'</button><button class="b sm" id="dRef">Yenile</button><button class="b sm" id="dDel">Tümünü sil</button>':"")+'</div>'+
    (l.length?'<div class="dgrid">'+l.map(function(f){return '<button data-f="'+esc(f)+'"><img loading="lazy" alt="" src="_ph/'+encodeURIComponent(f)+'"></button>';}).join("")+'</div>':
    '<p class="dempty">'+(HAS?"Henüz fotoğraf yok. Misafirler karekodu okutup telefonlarının <b>Foto</b> sekmesinden gönderdiğinde burada, ekranda polaroid olarak belirir ve ekran koruyucuda döner.":"Fotoğraf duvarı yalnızca TV ya da tablet uygulamasında çalışır.")+'</p>');
}
if(DV){
  DV.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    if(b.dataset.f){showPhoto(b.dataset.f,"",true);return;}
    if(b.id==="dQR"){X.photoQR();return;}
    if(b.id==="dRef"){paintDuvar();return;}
    if(b.id==="dDel"){if(b.dataset.sure){try{B.clearPhotos();}catch(x){}toast("Gecenin fotoğrafları silindi.");paintDuvar();}else{b.dataset.sure="1";b.textContent="Emin misin? Geri alınamaz";setTimeout(function(){if(b.isConnected){delete b.dataset.sure;b.textContent="Tümünü sil";}},4000);}return;}
    if(b.id==="dPlay"){if(dvPlay){clearInterval(dvPlay);dvPlay=null;}else{var l=X.photoList();if(l.length){var nx=function(){var L=X.photoList();if(!L.length)return;showPhoto(L[dvI%L.length],"",true);dvI++;};nx();dvPlay=setInterval(nx,9500);}}paintDuvar();}
  });
  $$('.tab[data-tab="duvar"]').forEach(function(t){t.addEventListener("click",function(){setTimeout(paintDuvar,30);});});
  var dvN=-1;setInterval(function(){if(X.curTab&&X.curTab()==="duvar"){var n=X.photoList().length;if(n!==dvN){dvN=n;paintDuvar();}}else if(dvPlay){clearInterval(dvPlay);dvPlay=null;}},4000);
  paintDuvar();
}
/* ekran koruyucuda gecenin fotoğrafları dönsün */
if(HAS){var pi=0;setInterval(function(){if(!X.idleOn||!X.idleOn())return;var l=X.photoList();if(!l.length)return;showPhoto(l[pi%l.length],"",false);pi++;},26000);}
})();
