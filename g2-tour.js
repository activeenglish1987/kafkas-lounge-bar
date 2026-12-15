/* Kafkas Lounge Bar — gece turnuvası.
   Bütün oyunlar tek tabloda: parti/yarışma oyunlarında kazanan +100 (takım üyesi +60),
   kumarhanede her 10 fişlik kazanç 1 puan (kasa defterindeki net fişten). "Sıradaki" düğmesi
   geceyi yarışma → kumarhane → parti diye döndürür. Final: 3., 2., 1. sırayla açılan kürsü, "Gecenin Kralı".
   Durum gece kaydında (N.tour) → TV ve tablet aynı tabloyu ve aynı finali görür. */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2;if(!G2||!X.night||!X.NX)return;
var NX=X.NX; /* turnuva gece kaydında (olay günlüğü): sayaçlar turnuva kimliğine bağlı, yeni turnuva sıfırdan başlar */
function key(n){return String(n).replace(/\t/g," ");}
function TP(t,f,n){return "tc\t"+t.id+"\t"+f+(n==null?"":"\t"+key(n));}
var $=X.$,$$=X.$$,esc=X.esc,mk=X.mk,toast=X.toast,R=Math.random;
var WIN=100,TEAM=60,FIS=10;
var CYC=["yar","kumar","parti","kumar","yar","parti"];

function T(){var N=X.night();return N.tour&&typeof N.tour==="object"?N.tour:null;}
function on(){var t=T();return !!(t&&t.on);}
function syncing(){return !!(X.syncing&&X.syncing());}
function netF(n){var c=X.chips(n),l=X.night().led,b=l&&l.buy&&typeof l.buy[n]==="number"?l.buy[n]:1000;return c-b;}
/* turnuva sonradan katılan misafir: başlangıç fişi ilk görüldüğünde yazılır (bu cihazın işi, oyun oturumuna karışmaz) */
function casinoPts(t,n){var s=t.st[n];if(s==null){s=netF(n);t.st[n]=s;NX.local(function(){NX.put(TP(t,"st",n),s);});}return Math.round(((netF(n)-s)+(t.bk[n]||0))/FIS);}
function table(){
  var t=T();if(!t)return [];
  return X.guests().map(function(n){var g=t.pt[n]||0,c=casinoPts(t,n);return {n:n,g:g,c:c,s:g+c,w:t.wn[n]||0};})
    .sort(function(a,b){return b.s-a.s||b.w-a.w||a.n.localeCompare(b.n,"tr");});
}
function start(){
  var t={id:NX.uid()};
  NX.local(function(){X.guests().forEach(function(n){NX.put(TP(t,"st",n),netF(n));});
    NX.put("tour\tid",t.id);NX.put("tour\ton",true);NX.put("tour\tat",Date.now());NX.put("tour\tfin",0);NX.put("tour\tking","");NX.put("tour\tres",null);});
  say("Gece turnuvası başladı. Bol şans!");toast("Turnuva başladı: bütün oyunlar tek tabloda.");X.renderGames();
}
/* kasa defteri geceyi kapatıp fişleri sıfırlarken kumar puanı kaybolmasın */
X.tourBank=function(){var t=T();if(!t||!t.on)return;
  X.guests().forEach(function(n){var s=t.st[n]==null?netF(n):t.st[n],d=netF(n)-s;if(d)NX.inc(TP(t,"bk",n),d);NX.put(TP(t,"st",n),0);});};

/* ---------- puan: oyun sonuçları ---------- */
function idOf(nm){var g=X.GAMES.filter(function(x){return x.nm===nm||x.id===nm;})[0];return g?g.id:"";}
function cat(id){var m=G2.META&&G2.META[id];return m?m.c:"parti";}
var baseRes=X.onResult;
X.onResult=function(game,winners,label){
  var r=baseRes.apply(this,arguments);
  try{
    /* iki ekran da aynı sonucu işler: puan olayları aynı oturum kimliğini alır, bir kez sayılır (eski "yansıyorsa atla" yerine) */
    var t=T();if(r===false||!t||!t.on)return r;var id=idOf(game);if(id&&cat(id)==="kumar")return r;
    var gs=X.guests(),ws=(winners||[]).filter(function(w){return gs.indexOf(w)>-1;});if(!ws.length)return r;
    var p=ws.length>2?TEAM:WIN;ws.forEach(function(w){NX.inc(TP(t,"pt",w),p);NX.inc(TP(t,"wn",w),1);});
    var tb=table(),lead=tb[0];refreshBar();
    setTimeout(function(){toast("Turnuva: "+ws.join(", ")+" +"+p+" · lider "+lead.n+" ("+lead.s+")");},2600);
  }catch(e){}
  return r;
};
/* oynanan oyunları say: "Sıradaki" önerisi buna göre döner */
var baseOpen=X.openGame;
X.openGame=function(id,d){
  try{var t=T();if(t&&t.on&&id&&id!=="rastgele"&&!syncing()&&X.GAMES.some(function(g){return g.id===id;}))NX.local(function(){NX.inc(TP(t,"pl",id),1);NX.inc(TP(t,"k"),1);});}catch(e){}
  return baseOpen.apply(this,arguments);
};
function nextGame(){
  var t=T(),k=t?t.k||0:0,fam=G2.family&&G2.family();
  for(var j=0;j<CYC.length;j++){
    var c=CYC[(k+j)%CYC.length];
    /* "yetişkin" işareti oyun listesinde değil META'da; eşitlikte zar yerine gecenin tohumu: TV ile tablet aynı "Sıradaki"yi gösterir, şerit 4 sn'de bir zıplamaz */
    var l=X.GAMES.filter(function(g){var m=G2.META&&G2.META[g.id];return g.id!=="rastgele"&&g.id!=="finger"&&cat(g.id)===c&&!(fam&&m&&m.adult);});
    if(!l.length)continue;
    if(X.dshuf)l=X.dshuf(l,((X.nightSeed?X.nightSeed():0)+k*7919)>>>0);
    var pl=function(g){return (t&&t.pl[g.id])||0;},best=l[0];
    l.forEach(function(g){if(pl(g)<pl(best))best=g;});return best;
  }
  return null;
}

/* ---------- ses: kurpiyerin kayıtlı sesi (varsa), yoksa sessiz ---------- */
function say(s){
  if(X.quiet&&X.quiet())return;
  if(G2.voice&&G2.voice.speak&&G2.voice.speak(s))return;
}

/* ---------- salon şeridi ---------- */
function barHTML(){
  var t=T();
  if(!t||!t.on){
    var king=t&&t.king?'<span class="tk">Son şampiyon: <b>'+esc(t.king)+'</b></span>':"";
    return '<div class="tnbar idle"><div class="tl"><small>Gece turnuvası</small><b>Bütün oyunlar tek tabloda</b><span>Yarışmayı kazanan +100 · kumarhanede her 10 fiş 1 puan · gece sonunda kürsü</span>'+king+'</div>'+
      '<div class="ta"><button class="b primary" id="tnstart">Turnuvayı başlat</button></div></div>';
  }
  var tb=table(),nx=nextGame();
  return '<div class="tnbar"><div class="tl"><small>Gece turnuvası · canlı</small><div class="tr">'+
    (tb.length?tb.slice(0,6).map(function(r,i){return '<span class="r'+(i===0?" w":"")+'"><i>'+(i+1)+'</i>'+esc(r.n)+'<em>'+r.s+'</em></span>';}).join(""):'<span class="r">Misafir yok</span>')+'</div></div>'+
    '<div class="ta">'+(nx?'<button class="b primary" id="tnnext" data-g="'+esc(nx.id)+'">Sıradaki: '+esc(nx.nm)+'</button>':"")+
    '<button class="b" id="tntab">Tablo</button><button class="b fin" id="tnfin">Final</button></div></div>';
}
function refreshBar(){var bar=$(".tnbar"),ingame=$("#gameov")&&$("#gameov").classList.contains("on");if(!bar||ingame)return;var h=barHTML();if(bar.outerHTML!==h){bar.outerHTML=h;bind();}}
function bind(){
  var b;
  if((b=$("#tnstart")))b.onclick=function(){if(!X.guests().length){toast("Önce misafirleri ekle.","warn");X.editGuests(function(){X.renderGames();});return;}start();};
  if((b=$("#tnnext")))b.onclick=function(){X.openGame(this.dataset.g);};
  if((b=$("#tntab")))b.onclick=showTable;
  if((b=$("#tnfin")))b.onclick=function(){var me=this;if(!me.dataset.s){me.dataset.s=1;me.textContent="Emin misin?";me.classList.add("ox");return;}final();};
}
var baseRender=X.renderGames;
X.renderGames=function(){
  baseRender.apply(this,arguments);
  var box=$("#games");if(!box)return;var o=$(".tnbar",box);if(o)o.remove();
  box.insertAdjacentHTML("afterbegin",barHTML());bind();
};
function showTable(){
  var tb=table();
  X.modal('<h3>Turnuva tablosu</h3><p class="mnote">Yarışma ve parti oyunlarında kazanan +'+WIN+' (kalabalık takım +'+TEAM+'). Kumarhanede net kazancın her '+FIS+' fişi 1 puan.</p>'+
    '<div class="tnt"><div class="h"><span>#</span><span>Oyuncu</span><span>Oyun</span><span>Kumar</span><span>Toplam</span></div>'+
    tb.map(function(r,i){return '<div class="rw'+(i===0?" w":"")+'"><span>'+(i+1)+'</span><b>'+esc(r.n)+'</b><span>'+r.g+'</span><span class="'+(r.c<0?"m":"")+'">'+r.c+'</span><em>'+r.s+'</em></div>';}).join("")+'</div>'+
    '<div class="act"><button class="b" id="tnstop">Turnuvayı iptal et</button><button class="b primary" id="tnok">Tamam</button></div>');
  $("#tnok").onclick=X.closeM;
  $("#tnstop").onclick=function(){var me=this;if(!me.dataset.s){me.dataset.s=1;me.textContent="Emin misin? Puanlar silinir";me.classList.add("ox");return;}
    var t=T();if(t)NX.local(function(){NX.put("tour\ton",false);});X.closeM();toast("Turnuva iptal edildi.");X.renderGames();};
}

/* ---------- final: kürsü ---------- */
function final(){
  var t=T();if(!t||!t.on)return;var tb=table();if(!tb.length)return;
  var res=tb.slice(0,10).map(function(r){return {n:r.n,s:r.s};});
  NX.local(function(){NX.put("tour\tres",res);NX.put("tour\tking",tb[0].n);NX.put("tour\tfin",Date.now());NX.put("tour\ton",false);});
  X.renderGames();
}
var seenFin=0;
function showFinal(res,fin){
  if(!res||!res.length)return;seenFin=fin;
  var old=$(".tnfin");if(old)old.remove();
  var p=[res[1],res[0],res[2]];
  var d=mk("div","tnfin",'<canvas></canvas><div class="tfin"><div class="tft">Final</div><div class="tfpod">'+
    p.map(function(r,i){if(!r)return '<div class="tfc"></div>';var place=i===1?1:(i===0?2:3);return '<div class="tfc tf'+place+'"><div class="tfn">'+esc(r.n)+'</div><div class="tfs">'+r.s+' puan</div><div class="tfst"><i>'+place+'</i></div></div>';}).join("")+
    '</div><div class="tfk"><small>Gecenin Kralı</small><b>'+esc(res[0].n)+'</b></div>'+
    (res.length>3?'<div class="tfr">'+res.slice(3).map(function(r,i){return '<span>'+(i+4)+'. '+esc(r.n)+' · '+r.s+'</span>';}).join("")+'</div>':"")+
    '<div class="tftap">kapatmak için dokun</div></div>');
  document.body.appendChild(d);
  say("Final zamanı! Puanlar sayılıyor.");X.sfx&&X.sfx("tense");
  var steps=[[".tf3",1600],[".tf2",3200],[".tf1",5000],[".tfk",6300]];
  steps.forEach(function(s){setTimeout(function(){var e=$(s[0],d);if(e)e.classList.add("on");if(s[0]===".tfk"){X.sfx&&X.sfx("bigwin");setTimeout(function(){X.sfx&&X.sfx("applause");},400);coins($("canvas",d));say("Ve gecenin kralı, "+res[0].n+"!");}else X.sfx&&X.sfx("gong",.6);},s[1]);});
  var shown=Date.now();
  d.onclick=function(){if(Date.now()-shown<6500)return;d.classList.add("out");setTimeout(function(){d.remove();},450);};
  setTimeout(function(){if(d.isConnected){d.classList.add("out");setTimeout(function(){d.remove();},450);}},45000);
}
function coins(cv){
  if(!cv||!cv.getContext)return;var c=cv.getContext("2d"),W=cv.width=innerWidth,H=cv.height=innerHeight,s=Math.max(14,Math.min(W,H)/34),P=[],n=document.documentElement.classList.contains("lite")?50:110;
  for(var i=0;i<n;i++)P.push({x:R()*W,y:-R()*H*1.3-s,v:1.5+R()*3.5,a:R()*6.3,w:.05+R()*.12,r:s*(.6+R()*.5),dx:(R()-.5)*1.1,g:R()<.25});
  var t0=performance.now();
  (function f(t){if(!cv.isConnected)return;c.clearRect(0,0,W,H);var alive=false;
    for(var i=0;i<P.length;i++){var q=P[i];q.y+=q.v;q.x+=q.dx;q.v+=.05;q.a+=q.w;if(q.y<H+q.r)alive=true;var sx=Math.abs(Math.cos(q.a))*q.r+1;
      c.beginPath();c.ellipse(q.x,q.y,sx,q.r,0,0,6.283);c.fillStyle=q.g?"#7a1622":(Math.cos(q.a)>0?"#ffd968":"#c9962f");c.fill();}
    if(alive&&t-t0<12000)requestAnimationFrame(f);})(t0);
}

/* ---------- canlı: oyun çubuğunda lider, finali iki ekranda birden göster ---------- */
setInterval(function(){
  var t=T();
  if(t&&t.fin&&t.fin>seenFin&&Math.abs(Date.now()-t.fin)<90000)showFinal(t.res,t.fin);
  else if(t&&t.fin&&!seenFin)seenFin=t.fin;
  var ingame=$("#gameov")&&$("#gameov").classList.contains("on"),g=X.curGame?X.curGame():null,casino=g&&cat(g)==="kumar";
  var pill=$("#gtn");
  if(t&&t.on&&ingame&&!casino){var tb=table(),l=tb[0];if(l){if(!pill){var gb=$(".gbar"),hw=$("#ghow");if(gb&&hw){pill=mk("div","gtn");pill.id="gtn";gb.insertBefore(pill,hw);}}
      if(pill){var s='<span>Lider</span><b>'+esc(l.n)+' · '+l.s+'</b>';if(pill.innerHTML!==s)pill.innerHTML=s;}}}
  else if(pill)pill.remove();
  /* salondaki şerit: puanlar canlı */
  if(t&&t.on&&Date.now()%4000<1000)refreshBar();
},1000);
if($("#games")&&$("#games").children.length)X.renderGames();

var css=document.createElement("style");css.textContent=[
".tnbar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.8rem;align-items:center;margin-bottom:.8rem;padding:.75rem .95rem;border-radius:1.1rem;border:1px solid rgba(240,199,94,.55);background:linear-gradient(165deg,#2a0d12,#130607);box-shadow:0 0 1.4rem -.6rem rgba(240,199,94,.5)}",
".tnbar .tl{min-width:0;display:flex;flex-direction:column;gap:.2rem}.tnbar small{font-size:.62rem;font-weight:800;letter-spacing:.28em;text-transform:uppercase;color:#f3d9a0}",
".tnbar.idle b{font-family:var(--serif);font-size:1.3rem;color:#fff4dc}.tnbar.idle .tl>span{font-size:.8rem;color:var(--muted)}.tnbar .tk{font-size:.8rem;color:#e9cf8f}",
".tnbar .tr{display:flex;gap:.4rem;overflow-x:auto;scrollbar-width:none}.tnbar .tr::-webkit-scrollbar{display:none}",
".tnbar .r{flex:0 0 auto;display:flex;align-items:center;gap:.4rem;padding:.3rem .7rem;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid rgba(243,217,160,.25);font-family:var(--serif);font-weight:700;color:#fff4dc;white-space:nowrap}",
".tnbar .r i{font-style:normal;font-family:Inter,sans-serif;font-size:.7rem;color:#c9a25a}.tnbar .r em{font-style:normal;font-family:Inter,sans-serif;font-weight:800;font-size:.8rem;color:#ffe29a;font-variant-numeric:tabular-nums}",
".tnbar .r.w{border-color:#f0c75e;background:linear-gradient(180deg,#5a1018,#22060a)}",
".tnbar .ta{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:flex-end}.tnbar .ta .b{white-space:nowrap}",
"@media (orientation:portrait) and (max-width:820px){.tnbar{grid-template-columns:1fr}.tnbar .ta{justify-content:flex-start}}",
".gtn{display:flex;align-items:center;gap:.45rem;padding:.3rem .8rem;border-radius:999px;border:1px solid rgba(240,199,94,.6);background:linear-gradient(180deg,#2a0d12,#130607);white-space:nowrap}",
".gtn span{font-size:.58rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#f3d9a0}.gtn b{font-family:var(--serif);font-size:1rem;color:#fff4dc}",
"@media (orientation:portrait) and (max-width:600px){.gtn span{display:none}}",
".tnt{display:flex;flex-direction:column;gap:.25rem;margin:.3rem 0 .6rem}.tnt .h,.tnt .rw{display:grid;grid-template-columns:2rem minmax(0,1.5fr) repeat(3,minmax(0,1fr));gap:.5rem;align-items:center}",
".tnt .h span{font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:#c9a25a}.tnt .rw{padding:.45rem .6rem;border-radius:.7rem;background:rgba(255,255,255,.04);border:1px solid rgba(201,162,90,.18)}",
".tnt .rw b{font-family:var(--serif);font-size:1.05rem;color:#fff4dc;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tnt .rw span{color:var(--muted);font-variant-numeric:tabular-nums}.tnt .rw .m{color:#ff8d98}",
".tnt .rw em{font-style:normal;font-weight:800;color:#ffe29a;font-variant-numeric:tabular-nums}.tnt .rw.w{border-color:#f0c75e;background:rgba(240,199,94,.08)}",
".tnfin{position:fixed;inset:0;z-index:131;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 40%,rgba(90,16,24,.97),rgba(4,1,2,.99) 72%);animation:tnin .4s ease;cursor:pointer}",
".tnfin.out{animation:tnout .45s ease forwards}@keyframes tnin{from{opacity:0}}@keyframes tnout{to{opacity:0}}",
".tnfin canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}",
".tnfin .tfin{position:relative;width:min(56rem,94vw);text-align:center}",
".tnfin .tft{font-size:.8rem;font-weight:800;letter-spacing:.6em;text-transform:uppercase;color:#f3d9a0;margin-bottom:1.2rem}",
".tnfin .tfpod{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;align-items:end;height:clamp(14rem,40vh,22rem)}",
".tnfin .tfc{min-width:0;display:flex;flex-direction:column;justify-content:flex-end;opacity:0;transform:translateY(2rem);transition:opacity .6s,transform .6s cubic-bezier(.2,1.4,.3,1)}.tnfin .tfc.on{opacity:1;transform:none}",
".tnfin .tfn{font-family:var(--serif);font-weight:700;font-size:clamp(1.3rem,3.6vw,2.4rem);color:#fff4dc;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".tnfin .tfs{font-size:.85rem;font-weight:700;color:#e9cf8f;margin:.15rem 0 .5rem;font-variant-numeric:tabular-nums}",
".tnfin .tfst{display:grid;place-items:center;border-radius:.8rem .8rem 0 0;border:1px solid rgba(243,217,160,.55);background:linear-gradient(180deg,#3a2410,#160c05);box-shadow:inset 0 1px 0 rgba(255,230,170,.3)}",
".tnfin .tfst i{font-style:normal;font-family:var(--serif);font-weight:700;font-size:clamp(2rem,6vw,3.6rem);color:#f3d9a0}",
".tnfin .tf1 .tfst{height:clamp(7rem,22vh,12rem);background:linear-gradient(180deg,#6a4a12,#2a1806);border-color:#f0c75e}.tnfin .tf1 .tfst i{color:#ffe29a}",
".tnfin .tf2 .tfst{height:clamp(5rem,15vh,8.5rem)}.tnfin .tf3 .tfst{height:clamp(3.5rem,10vh,6rem)}",
".tnfin .tfk{margin-top:1.4rem;opacity:0;transform:scale(.4);transition:opacity .5s,transform .8s cubic-bezier(.2,1.5,.3,1)}.tnfin .tfk.on{opacity:1;transform:none}",
".tnfin .tfk small{display:block;font-size:.8rem;font-weight:800;letter-spacing:.5em;text-transform:uppercase;color:#f3d9a0}",
".tnfin .tfk b{display:block;font-family:var(--serif);font-weight:700;font-size:clamp(3rem,11vw,7rem);line-height:1;color:#ffe29a;text-shadow:0 .2rem 0 #8a5a14,0 .4rem 0 #4a2c06,0 0 2.2rem rgba(255,190,80,.75)}",
".tnfin .tfr{display:flex;flex-wrap:wrap;justify-content:center;gap:.4rem .9rem;margin-top:1rem;color:var(--muted);font-size:.9rem}",
".tnfin .tftap{margin-top:1.2rem;font-size:.68rem;letter-spacing:.3em;text-transform:uppercase;color:rgba(243,217,160,.5)}",
"@media (orientation:landscape) and (max-height:900px){.tnfin .tft{margin-bottom:.5rem}.tnfin .tfpod{height:clamp(10rem,42vh,16rem)}.tnfin .tfk{margin-top:.6rem}.tnfin .tfk b{font-size:clamp(2.6rem,9vh,5rem)}}"
].join("\n");document.head.appendChild(css);
})();
