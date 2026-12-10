/* Kafkas Lounge Bar — kasa defteri.
   Uygulama para tutmaz; yalnızca hesabı tutar: kim kaç fişle oturdu, kaç kez fiş aldı, gece sonunda elinde ne var.
   "Gerçek para hesabı" açıksa fişler kura göre TL'ye çevrilir ve kimin kime ne ödeyeceği en az ödemeyle çıkarılır.
   Kayıt gece kaydının içinde (N.led) durur → TV ile tablet aynı defteri görür. Geçmiş geceler bu cihazda (klb.ledhist). */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2;if(!G2||!X.night||!X.NX)return;
var NX=X.NX;
var $=X.$,$$=X.$$,esc=X.esc,load=X.load,save=X.save,toast=X.toast,tl=G2.tl;
var BASE=1000,HK="klb.ledhist";

/* defter gece kaydında (olay günlüğü, g2-sync.js): yalnızca okunur, değişiklik NX işlemleriyle */
function L(){var l=X.night().led;if(!l||typeof l!=="object")l={on:false,rate:100,bank:"",buy:{}};if(!l.buy||typeof l.buy!=="object")l.buy={};return l;}
function buyOf(n){var b=L().buy[n];return typeof b==="number"?b:BASE;}
function key(n){return String(n).replace(/\t/g," ");}
/* kasadan fiş alındı (veresiye ya da elle): deftere yaz (sayaç: iki cihazın aynı anda yazdığı da kalır) */
X.ledBuy=function(n,a){if(!n||!(a>0))return;NX.inc("led\tbuy\t"+key(n),a);};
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
  $("#ldon").onchange=function(){NX.put("led\ton",!!this.checked);redraw();};
  $("#ldrate").onchange=function(){var v=Math.max(1,Math.round(+this.value||0));NX.put("led\trate",v);redraw();};
  $("#ldbank").onchange=function(){NX.put("led\tbank",this.value);redraw();};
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
    archive(settle());if(X.tourBank)X.tourBank();X.guests().forEach(function(n){X.setChips(n,BASE);});
    var lb=L().buy;Object.keys(lb).forEach(function(n){if(typeof lb[n]==="number"&&lb[n]!==BASE)NX.inc("led\tbuy\t"+key(n),BASE-lb[n]);});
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

/* ---------- çift ödeme kilidi: artık olay günlüğünde (g2-sync.js) ----------
   TV ve tablet aynı masayı oynar (dokunuş aynı tohumla tekrarlanır). Eskiden her masa hareketi sıra numarasıyla gece kaydına
   (N.gtx) yazılır, diğer ekran onu atlardı. Şimdi her fiş hareketi bir olay: kimliği oyun oturumundan + hareketin özetinden +
   kaçıncı kez olduğundan türer → iki ekran aynı kimliği üretir, bir kez sayılır; kaydı yalnızca lider ekran yazar.
   Bakiye kontrolü (G2.bal = X.chips) diğer ekranın önden kaydettiği hareketleri düşer: iki ekran aynı kararı verir.
   Aşağıdaki adlar eski çağıranlar (VIP, jackpot) için korunur. */
G2.txOpen=function(){}; /* oturum artık oyunun açılışında (openGame → NX.sessOpen) */
G2.txOn=function(){return NX.inSess();};
/* oturumda iki ekranın aynı bulduğu zar (oturumdaki hareket sırasından): jackpot gibi yan kararlar için. Oturum yoksa null */
G2.txRand=function(salt){return NX.sessRand(salt);};
G2.txKey=function(){return NX.sessKey();};
var payCore=G2.pay;
G2.pay=function(n,d){d=Math.round(d||0);if(d)payCore(n,d);};
/* sırasız tek seferlik ödeme (jackpot, VIP ikramı): anahtarla bir kez */
G2.payK=function(key2,n,d){if(!NX.inSess())return payCore(n,d);d=Math.round(d||0);if(d)NX.inc("chips\t"+key(n),d,{key:key2});};
G2.bal=function(n){return X.chips(n);};
/* veresiye: bakiye yetmezse kasadan 1.000 fiş (deftere yazılır, borç sayılır) */
G2.need=function(n,amt){var c=G2.bal(n);if(c>=amt)return c;
  if(X.ledBuy)X.ledBuy(n,BASE);payCore(n,BASE);if(X.debt)X.debt(n);
  G2.say(n+" için kasadan bin lira veresiye.");toast(n+": kasadan 1.000 ₺ veresiye alındı.");return G2.bal(n);};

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
