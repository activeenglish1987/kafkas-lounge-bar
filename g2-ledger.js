/* Kafkas Lounge Bar — kasa defteri.
   Uygulama para tutmaz; yalnızca hesabı tutar: kim kaç fişle oturdu, kaç kez fiş aldı, gece sonunda elinde ne var.
   "Gerçek para hesabı" açıksa fişler kura göre TL'ye çevrilir ve kimin kime ne ödeyeceği en az ödemeyle çıkarılır.
   Kayıt gece kaydının içinde (N.led) durur → TV ile tablet aynı defteri görür. Geçmiş geceler bu cihazda (klb.ledhist). */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2;if(!G2||!X.night||!X.saveNight)return;
var $=X.$,$$=X.$$,esc=X.esc,load=X.load,save=X.save,toast=X.toast,tl=G2.tl;
var BASE=1000,HK="klb.ledhist";

function L(){var N=X.night();if(!N.led||typeof N.led!=="object")N.led={on:false,rate:100,bank:"",buy:{}};if(!N.led.buy||typeof N.led.buy!=="object")N.led.buy={};return N.led;}
function buyOf(n){var b=L().buy[n];return typeof b==="number"?b:BASE;}
/* kasadan fiş alındı (veresiye ya da elle): deftere yaz */
X.ledBuy=function(n,a){if(!n||!(a>0))return;var l=L();l.buy[n]=buyOf(n)+a;X.saveNight();};
function money(v){v=Math.round(v);return (v>0?"+":(v<0?"−":""))+Math.abs(v).toLocaleString("tr-TR")+" TL";}
function plain(v){return Math.round(Math.abs(v)).toLocaleString("tr-TR")+" TL";}
function fis(v){return (v>0?"+":(v<0?"−":""))+tl(Math.abs(v));}

/* ---------- hesap ---------- */
function settle(){
  var l=L(),gs=X.guests(),rate=+l.rate||0,on=!!l.on&&rate>0;
  var rows=gs.map(function(n){var c=X.chips(n),b=buyOf(n),f=c-b;return {n:n,c:c,b:b,f:f,t:on?Math.round(f*rate/1000):f};});
  var sum=rows.reduce(function(a,r){return a+r.t;},0),sumF=rows.reduce(function(a,r){return a+r.f;},0);
  var bank=l.bank&&gs.indexOf(l.bank)>=0?l.bank:"";
  var bal={};rows.forEach(function(r){bal[r.n]=r.t;});
  /* kasaya karşı oynanan oyunlarda fark kasaya düşer */
  var house=bank||"Kasa";if(sum)bal[house]=(bal[house]||0)-sum;
  var cr=[],db=[];Object.keys(bal).forEach(function(k){var v=bal[k];if(v>0)cr.push({n:k,v:v});else if(v<0)db.push({n:k,v:-v});});
  cr.sort(function(a,b){return b.v-a.v;});db.sort(function(a,b){return b.v-a.v;});
  var tr=[],i=0,j=0;
  while(i<db.length&&j<cr.length){var a=Math.min(db[i].v,cr[j].v);if(a>0)tr.push({f:db[i].n,t:cr[j].n,a:a});db[i].v-=a;cr[j].v-=a;if(!db[i].v)i++;if(!cr[j].v)j++;}
  return {on:on,rate:rate,rows:rows,sum:sum,sumF:sumF,bank:bank,house:house,tr:tr};
}
function who(n,s){return n==="Kasa"&&!s.bank?"Kasa":n;}
function report(s){
  var d=new Date(),t="Kafkas Lounge Bar · "+d.toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"})+"\n";
  if(s.on)t+="Kur: 1.000 fiş = "+plain(s.rate)+"\n";
  t+="\n"+s.rows.slice().sort(function(a,b){return b.t-a.t;}).map(function(r){return r.n+"  "+(s.on?money(r.t):fis(r.f)+" fiş");}).join("\n");
  if(s.sum)t+="\n"+(s.bank?"Kasa ("+s.bank+")":"Kasa")+"  "+(s.on?money(-s.sum):fis(-s.sum)+" fiş");
  if(s.on&&s.tr.length)t+="\n\nÖdemeler:\n"+s.tr.map(function(x){return who(x.f,s)+" → "+who(x.t,s)+"  "+plain(x.a);}).join("\n");
  else if(s.on)t+="\n\nÖdeme yok: herkes başa baş.";
  return t;
}
function hist(){var h=load(HK,[]);return Array.isArray(h)?h:[];}
function archive(s){
  if(!s.rows.length||!s.rows.some(function(r){return r.f;}))return false;
  var h=hist();h.unshift({at:Date.now(),on:s.on,rate:s.rate,bank:s.bank,rows:s.rows.map(function(r){return {n:r.n,f:r.f+(s.bank===r.n?-s.sumF:0),t:r.t+(s.bank===r.n?-s.sum:0)};}).concat(s.sum&&!s.bank?[{n:"Kasa",f:-s.sumF,t:-s.sum}]:[]),tr:s.tr});
  save(HK,h.slice(0,60));return true;
}
/* adisyondan gece kapatılırsa da defter kaybolmasın */
X.ledArchive=function(){try{if(X.guests().length)archive(settle());}catch(e){}};

/* ---------- kasa penceresi ---------- */
function rowsHTML(s,nb){
  return '<div class="ldt'+(nb?" nb":"")+'"><div class="lh"><span>Oyuncu</span><span>Masada</span><span>Aldığı</span><span>Sonuç</span><span></span></div>'+
    s.rows.map(function(r){return '<div class="lr"><b>'+esc(r.n)+'</b><span>'+tl(r.c)+'</span><span>'+tl(r.b)+'</span><em class="'+(r.t>0?"p":(r.t<0?"m":""))+'">'+(s.on?money(r.t):fis(r.f))+'</em>'+
      (nb?"":'<button class="b ldbuy" data-n="'+esc(r.n)+'">+1.000 fiş</button>')+'</div>';}).join("")+
    (s.sum?'<div class="lr k"><b>'+(s.bank?"Kasa · "+esc(s.bank):"Kasa")+'</b><span></span><span></span><em class="'+(-s.sum>0?"p":"m")+'">'+(s.on?money(-s.sum):fis(-s.sum))+'</em>'+(nb?"":"<span></span>")+'</div>':"")+'</div>';
}
G2.cashier=function(){
  var gs=X.guests?X.guests():[];
  if(!gs.length){toast("Önce misafirleri ekle; herkes 1.000 fişle oturur.","warn");X.editGuests(function(){X.renderGames();});return;}
  var l=L(),s=settle();
  X.modal('<h3>Kasa defteri</h3>'+
    '<p class="mnote ldi">Herkes 1.000 fişle oturur. Fişi biten kasadan alır, deftere yazılır. Uygulama para tutmaz; yalnızca hesabı tutar.</p>'+
    '<div class="ldset"><label class="ldon"><input type="checkbox" id="ldon"'+(l.on?" checked":"")+'><span>Gerçek para hesabı</span></label>'+
    '<div class="ldrate'+(l.on?"":" off")+'"><span>1.000 fiş =</span><input class="inp" id="ldrate" type="number" inputmode="numeric" min="1" step="5" value="'+(+l.rate||100)+'"><span>TL</span></div>'+
    '<div class="ldbank'+(l.on?"":" off")+'"><span>Kasa kimde</span><select class="inp" id="ldbank"><option value="">Seçilmedi</option>'+gs.map(function(n){return '<option'+(l.bank===n?" selected":"")+'>'+esc(n)+'</option>';}).join("")+'</select></div></div>'+
    '<div id="ldrows">'+rowsHTML(s)+'</div>'+
    (l.on&&s.sum&&!s.bank?'<p class="mnote ldw">Rulet, blackjack gibi kasaya karşı oyunlarda kazanılan para kasadan çıkar: kasanın kimde olduğunu seç.</p>':"")+
    '<div class="act"><button class="b" id="ldhist">Geçmiş</button><button class="b" id="ldok">Kapat</button><button class="b primary" id="ldend">Gece sonu hesabı</button></div>');
  function redraw(){X.closeM();G2.cashier();}
  $("#ldon").onchange=function(){L().on=this.checked;X.saveNight();redraw();};
  $("#ldrate").onchange=function(){var v=Math.max(1,Math.round(+this.value||0));L().rate=v;X.saveNight();redraw();};
  $("#ldbank").onchange=function(){L().bank=this.value;X.saveNight();redraw();};
  $$(".ldbuy").forEach(function(b){b.onclick=function(){var n=b.dataset.n;if(!b.dataset.s){b.dataset.s=1;b.textContent="Onayla";b.classList.add("ox");return;}
    X.setChips(n,X.chips(n)+1000);X.ledBuy(n,1000);G2.snd&&G2.snd("stack",.7);toast(n+": kasadan 1.000 fiş aldı.");redraw();};});
  $("#ldok").onclick=X.closeM;
  $("#ldhist").onclick=showHist;
  $("#ldend").onclick=showEnd;
};
function showEnd(){
  var s=settle(),txt=report(s);
  X.modal('<h3>Gece sonu</h3>'+(s.on?'<p class="mnote">Kur: 1.000 fiş = '+plain(s.rate)+'. Ödemeler en az sayıda havaleyle hesaplandı.</p>':'<p class="mnote">Gerçek para hesabı kapalı: sonuçlar fiş olarak.</p>')+
    rowsHTML(s,true)+
    (s.on?'<div class="ldtr">'+(s.tr.length?s.tr.map(function(x){return '<div><b>'+esc(who(x.f,s))+'</b><i>→</i><b>'+esc(who(x.t,s))+'</b><em>'+plain(x.a)+'</em></div>';}).join(""):'<div class="z">Ödeme yok: herkes başa baş.</div>')+'</div>':"")+
    '<textarea class="inp ldtxt" id="ldtxt" readonly rows="5">'+esc(txt)+'</textarea>'+
    '<div class="act"><button class="b" id="ldback">Geri</button><button class="b" id="ldcopy">Kopyala</button>'+(navigator.share?'<button class="b" id="ldshare">Paylaş</button>':"")+'<button class="b primary" id="ldclose">Geceyi kapat</button></div>');
  $("#ldback").onclick=function(){X.closeM();G2.cashier();};
  $("#ldcopy").onclick=function(){copy(txt);};
  if($("#ldshare"))$("#ldshare").onclick=function(){navigator.share({text:txt}).catch(function(){});};
  $("#ldclose").onclick=function(){var b=this;if(!b.dataset.s){b.dataset.s=1;b.textContent="Emin misin? Fişler sıfırlanır";b.classList.add("ox");return;}
    archive(settle());if(X.tourBank)X.tourBank();X.guests().forEach(function(n){X.setChips(n,BASE);});L().buy={};X.saveNight();
    X.closeM();toast("Gece kaydedildi. Herkes yeniden 1.000 fişle başlıyor.");if(X.renderGames)X.renderGames();};
}
function copy(t){
  var ok=function(){toast("Hesap kopyalandı: WhatsApp'a yapıştırabilirsin.");};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(ok,fallback);}else fallback();
  function fallback(){var a=$("#ldtxt");if(!a)return;a.removeAttribute("readonly");a.select();try{document.execCommand("copy");ok();}catch(e){toast("Kopyalanamadı: metni seçip kopyala.","warn");}a.setAttribute("readonly","");}
}
function showHist(){
  var h=hist(),tot={};
  h.forEach(function(g){if(!g.on)return;g.rows.forEach(function(r){tot[r.n]=(tot[r.n]||0)+r.t;});});
  var tk=Object.keys(tot).sort(function(a,b){return tot[b]-tot[a];});
  X.modal('<h3>Geçmiş geceler</h3>'+
    (tk.length?'<div class="g2sec">Toplam (gerçek para geceleri)</div><div class="ldtot">'+tk.map(function(n){return '<div><b>'+esc(n)+'</b><em class="'+(tot[n]>0?"p":(tot[n]<0?"m":""))+'">'+money(tot[n])+'</em></div>';}).join("")+'</div>':"")+
    (h.length?'<div class="ldh">'+h.slice(0,20).map(function(g){var d=new Date(g.at);return '<div class="it"><small>'+d.toLocaleDateString("tr-TR",{day:"numeric",month:"long"})+" · "+d.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"})+(g.on?" · 1.000 fiş = "+plain(g.rate):" · fiş")+'</small><div>'+
      g.rows.slice().sort(function(a,b){return b.t-a.t;}).map(function(r){return '<span class="'+(r.t>0?"p":(r.t<0?"m":""))+'">'+esc(r.n)+" "+(g.on?money(r.t):fis(r.f))+'</span>';}).join("")+'</div></div>';}).join("")+'</div>':'<p class="mnote">Henüz kapatılmış gece yok.</p>')+
    '<div class="act"><button class="b" id="ldhb">Geri</button></div>');
  $("#ldhb").onclick=function(){X.closeM();G2.cashier();};
}
G2.ledger={settle:settle,report:report};

/* ---------- çift ödeme kilidi: TV ve tablet aynı masayı oynar ----------
   Dokunuş diğer ekranda aynı tohumla tekrarlanır; gece kaydı (fişler) da ayrıca eşitlenir. Önlem olmasa diğer ekran
   önce ödenmiş kaydı alır, sonra aynı bahsi/ödemeyi bir kez daha uygular (çift kesinti, çift ödeme).
   Çözüm: her kumar masası bir oturum açar (oyunun tohumundan, iki ekranda aynı kimlik); masadaki her fiş hareketi
   sıra numarası alır ve gece kaydına (N.gtx) yazılır. Kayıtta olan hareket ikinci kez uygulanmaz.
   Bakiye kontrolleri (G2.bal) diğer ekranın önden uyguladığı hareketleri düşer: iki ekran aynı kararı verir. */
var TX=null,TXMAX=150;
G2.txOpen=function(sd){TX={sid:"s"+((sd>>>0).toString(36)),k:0};};
G2.txOn=function(){return !!TX;};
/* oturumda iki ekranın aynı bulduğu zar (son hareketin sırasından): jackpot gibi yan kararlar için. Oturum yoksa null */
G2.txRand=function(salt){if(!TX)return null;var s=TX.sid+":"+TX.k+":"+(salt||""),h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
  h=h+0x6D2B79F5|0;var t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
G2.txKey=function(){return TX?TX.sid+"."+TX.k:"";};
X.onStop(function(){TX=null;});
function txRec(){var N=X.night();if(!N.gtx||typeof N.gtx!=="object")N.gtx={};var g=N.gtx[TX.sid];
  if(!g){g=N.gtx[TX.sid]={lo:0,o:{}};var ks=Object.keys(N.gtx);while(ks.length>2)delete N.gtx[ks.shift()];}return g;}
function txTrim(g){var ks=Object.keys(g.o).filter(function(k){return /^\d+$/.test(k);});if(ks.length<=TXMAX)return;
  ks.sort(function(a,b){return a-b;});var cut=ks.length-TXMAX;for(var i=0;i<cut;i++){delete g.o[ks[i]];g.lo=Math.max(g.lo,+ks[i]);}}
/* bir hareketi uygula: o=[ad, fiş, defter(alınan), veresiye sayısı] */
function txApply(o){X.setChips(o[0],X.chips(o[0])+o[1]);if(o[2]){var l=L();l.buy[o[0]]=buyOf(o[0])+o[2];}if(o[3]&&X.debt)X.debt(o[0]);else if(o[2])X.saveNight();}
/* sıradaki hareket: daha önce (diğer ekranda) uygulandıysa atla */
function txStep(o){var k=++TX.k,g=txRec();if(k<=g.lo||g.o[k])return false;g.o[k]=o;txTrim(g);txApply(o);return true;}
/* masa açılışı: her kumar masası oyun zarını CZ.rng() ile alır (iki ekranda aynı tohum) → oturum kimliği oradan */
if(G2.cz&&G2.cz.rng){var rngRaw=G2.cz.rng;G2.cz.rng=function(){var r=rngRaw();G2.txOpen(Math.floor(r()*4294967296));return r;};}
var payCore=G2.pay;
G2.pay=function(n,d){if(!TX)return payCore(n,d);d=Math.round(d||0);txStep([n,d]);};
/* sırasız tek seferlik ödeme (jackpot, VIP ikramı): anahtarla bir kez */
G2.payK=function(key,n,d){if(!TX)return payCore(n,d);var g=txRec(),k="k"+key;if(g.o[k])return;g.o[k]=[n,Math.round(d)];txApply(g.o[k]);};
/* oyunun gördüğü bakiye: diğer ekranın önden uyguladığı (henüz burada sırası gelmemiş) hareketler düşülür; eksiye inmez */
G2.bal=function(n){var c=X.chips(n);if(!TX)return c;var N=X.night(),g=N.gtx&&N.gtx[TX.sid];if(!g)return c;
  for(var k in g.o)if(+k>TX.k&&g.o[k][0]===n)c-=g.o[k][1];return c;};
/* veresiye: bakiye yetmezse kasadan 1.000 fiş (bir kez, deftere yazılır) */
G2.need=function(n,amt){var c=G2.bal(n);if(c>=amt)return c;
  if(!TX){if(X.ledBuy)X.ledBuy(n,BASE);payCore(n,BASE);if(X.debt)X.debt(n);}else txStep([n,BASE,BASE,1]);
  G2.say(n+" için kasadan bin lira veresiye.");toast(n+": kasadan 1.000 ₺ veresiye alındı.");return G2.bal(n);};
/* diğer ekrandan gelen gece kaydı: bu ekranın uyguladığı ama gelen kayıtta olmayan masa hareketleri kaybolmasın */
var setNightRaw=X.setNight;
if(setNightRaw)X.setNight=function(v){var add=false;
  try{var N=X.night(),mine=N&&N.gtx;
    if(v&&v.gtx&&typeof v.gtx==="object"&&mine&&v!==N){if(!v.chips)v.chips={};
      Object.keys(mine).forEach(function(sid){var a=mine[sid],b=v.gtx[sid];if(!a||!b||!b.o)return;
        Object.keys(a.o).forEach(function(k){if(b.o[k]||(/^\d+$/.test(k)&&+k<=b.lo))return;var o=a.o[k];b.o[k]=o;
          v.chips[o[0]]=(v.chips[o[0]]==null?BASE:v.chips[o[0]])+o[1];
          if(o[2]){if(!v.led||typeof v.led!=="object")v.led={on:false,rate:100,bank:"",buy:{}};if(!v.led.buy)v.led.buy={};v.led.buy[o[0]]=(typeof v.led.buy[o[0]]==="number"?v.led.buy[o[0]]:BASE)+o[2];}
          if(o[3]){if(!v.debt)v.debt={};v.debt[o[0]]=(v.debt[o[0]]||0)+o[3];}
          add=true;});});}
  }catch(e){}
  var r=setNightRaw.apply(this,arguments);if(add)setTimeout(function(){X.saveNight();},300);return r;};

var css=document.createElement("style");css.textContent=[
".ldset{display:flex;flex-wrap:wrap;gap:.6rem 1.4rem;align-items:center;margin:.6rem 0 .8rem;padding:.7rem .9rem;border-radius:.9rem;border:1px solid var(--line2);background:rgba(0,0,0,.25)}",
".ldon{flex:1 0 100%;display:flex;align-items:center;gap:.6rem;font-weight:700;color:#f3d9a0;cursor:pointer}.ldon input{width:1.25rem;height:1.25rem;accent-color:#c9a23f}",
".ldrate,.ldbank{display:flex;align-items:center;gap:.45rem}.ldrate.off,.ldbank.off{display:none}.ldrate span,.ldbank span{font-size:.85rem;color:var(--muted);white-space:nowrap}",
".ldrate .inp{width:6.5rem;padding:.45rem .6rem}.ldbank .inp{min-width:9rem;padding:.45rem .6rem}",
".ldt{display:flex;flex-direction:column;gap:.25rem;margin:.2rem 0 .6rem}",
".ldt .lh,.ldt .lr{display:grid;grid-template-columns:minmax(0,1.3fr) repeat(3,minmax(0,1fr)) 6.6rem;gap:.5rem;align-items:center}",
".ldt .lh span{font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:#c9a25a}",
".ldt .lr{padding:.45rem .6rem;border-radius:.7rem;background:rgba(255,255,255,.04);border:1px solid rgba(201,162,90,.18)}",
".ldt .lr b{font-family:var(--serif);font-size:1.05rem;color:#fff4dc;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".ldt .lr span{font-variant-numeric:tabular-nums;font-size:.9rem;color:var(--muted)}",
".ldt.nb .lh,.ldt.nb .lr{grid-template-columns:minmax(0,1.3fr) repeat(3,minmax(0,1fr))}",
".ldt .lr em{white-space:nowrap;font-style:normal;font-weight:800;font-variant-numeric:tabular-nums}",
".ldt .lr.k{background:rgba(201,162,90,.08)}",
".ldt .ldbuy{padding:.3rem .6rem;font-size:.75rem;white-space:nowrap}",
".ldw{color:#f3d9a0}",
".ldtr{display:flex;flex-direction:column;gap:.35rem;margin:.2rem 0 .7rem}",
".ldtr>div{display:flex;align-items:center;gap:.6rem;padding:.55rem .8rem;border-radius:.8rem;border:1px solid rgba(240,199,94,.45);background:linear-gradient(180deg,#2a1708,#160c05)}",
".ldtr b{font-family:var(--serif);font-size:1.15rem;color:#fff4dc}.ldtr i{font-style:normal;color:#c9a25a}.ldtr em{margin-left:auto;font-style:normal;font-weight:800;font-size:1.1rem;color:#ffe29a;font-variant-numeric:tabular-nums}.ldtr .z{justify-content:center;color:var(--muted)}",
".ldtxt{width:100%;font:inherit;font-size:.8rem;line-height:1.4;resize:none;opacity:.85}",
".ldtot{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.8rem}.ldtot>div{display:flex;gap:.5rem;align-items:baseline;padding:.35rem .7rem;border-radius:.7rem;background:rgba(0,0,0,.3);border:1px solid var(--line2)}.ldtot b{font-family:var(--serif);color:#fff4dc}.ldtot em{font-style:normal;font-weight:800}",
".ldh{display:flex;flex-direction:column;gap:.4rem;max-height:45vh;overflow:auto}.ldh .it{padding:.5rem .7rem;border-radius:.7rem;background:rgba(255,255,255,.04)}.ldh small{display:block;color:var(--muted);font-size:.72rem;margin-bottom:.2rem}.ldh .it div{display:flex;flex-wrap:wrap;gap:.3rem .8rem;font-size:.9rem}",
"@media (max-width:560px){.ldt .lh span:nth-child(2),.ldt .lr>span:nth-child(2){display:none}.ldt .lh,.ldt .lr{grid-template-columns:minmax(0,1.2fr) repeat(2,minmax(0,1fr)) 6.6rem}}",
"@media (orientation:landscape) and (max-height:900px){.ldset{margin:.4rem 0 .5rem;padding:.45rem .8rem}.ldon{flex:0 0 auto}.ldt{gap:.2rem}.ldt .lr{padding:.28rem .6rem}.ldtr>div{padding:.35rem .8rem}.ldi{display:none}.ldtxt{height:4.2rem}.ldt .lh{display:none}}",
".ldt .p,.ldtot .p,.ldh .p{color:#9fe0b5}.ldt .m,.ldtot .m,.ldh .m{color:#ff8d98}"
].join("\n");document.head.appendChild(css);
})();
