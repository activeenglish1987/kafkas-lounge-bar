/* Kafkas Lounge Bar — barın kendi hayatı: Barmen'in hafızası (misafirler, kazandıkları, sevdikleri), karşılama,
   gün batımında akşam sahnesi, ortam sesine göre müzik, yavaş kapanış. */
(function(){
"use strict";
var X=window.KLBX;if(!X||!X.$||!X.S)return;
var $=X.$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,toast=X.toast,say=X.say;
function sfx(n){if(X.sfx)X.sfx(n);}
var B=window.KLBTapo,APP=!!(B&&B.version);

/* ---------- komut kancaları: menü, hafıza, kapanış… sırayla denenir ---------- */
X.preCmds=X.preCmds||[];
X.preCmd=function(t,has,off){for(var i=0;i<X.preCmds.length;i++){try{var r=X.preCmds[i](t,has,off);if(r)return r;}catch(e){}}return "";};

/* ================= Barmen'in hafızası ================= */
var M=load("klb.mem",null);if(!M||typeof M!=="object"||!M.p)M={p:{}};
function cap(n){n=String(n||"").trim();return n?n.charAt(0).toLocaleUpperCase("tr")+n.slice(1):"";}
function rec(n){n=cap(n);if(!n)return null;var k=Object.keys(M.p).filter(function(x){return x.toLocaleLowerCase("tr")===n.toLocaleLowerCase("tr");})[0];if(k)return M.p[k];M.p[n]={n:n,v:0,f:Date.now(),l:0,w:{},s:{},d:{},notes:[]};return M.p[n];}
var memT=null;
function saveM(){save("klb.mem",M);clearTimeout(memT);memT=setTimeout(function(){if(X.put)X.put("mem",M);},800);}
/* Diğer cihazdan gelen hafıza: "son yazan kazanır" yerine BİRLEŞİR (kişi kişi: sayaçlarda en büyüğü, notlarda birleşim).
   Hiçbir şey geri gitmez; iki cihazın aynı anda eklediği kişi/not kaybolmaz. Bizde fazlası varsa geri gönderilir.
   Kazanma sayacı (memWin) artık yalnızca sonucu kaydeden cihazda bir kez artar (g2-sync.js) → en büyüğü almak doğru. */
function memMerge(v){
  var more=false;
  function key(n){if(M.p[n])return n;var l=String(n).toLocaleLowerCase("tr");return Object.keys(M.p).filter(function(x){return x.toLocaleLowerCase("tr")===l;})[0]||null;}
  function mx(a,b){var ch=false;Object.keys(b||{}).forEach(function(k){var x=+b[k]||0;if(!(k in a)||x>(+a[k]||0)){a[k]=x;ch=true;}});return ch;}
  var seen={};
  Object.keys(v.p).forEach(function(n){var o=v.p[n];if(!o||typeof o!=="object")return;var k=key(n);
    if(!k){M.p[n]=JSON.parse(JSON.stringify(o));seen[n]=1;return;}seen[k]=1;var r=M.p[k];
    ["w","s","d"].forEach(function(f){if(!r[f]||typeof r[f]!=="object")r[f]={};mx(r[f],o[f]);if(Object.keys(r[f]).some(function(x){return !o[f]||!(x in o[f])||(+r[f][x]||0)>(+o[f][x]||0);}))more=true;});
    ["v","l","ph"].forEach(function(f){var a=+r[f]||0,b=+o[f]||0;if(b>a)r[f]=b;else if(a>b)more=true;});
    if(o.f&&(!r.f||o.f<r.f))r.f=o.f;else if(r.f&&(!o.f||r.f<o.f))more=true;
    if(!Array.isArray(r.notes))r.notes=[];(Array.isArray(o.notes)?o.notes:[]).forEach(function(t){if(r.notes.indexOf(t)<0)r.notes.push(t);});
    if(r.notes.length>8)r.notes=r.notes.slice(-8);if(r.notes.some(function(t){return !Array.isArray(o.notes)||o.notes.indexOf(t)<0;}))more=true;});
  if(Object.keys(M.p).some(function(k){return !seen[k];}))more=true;
  return more;
}
X.setMem=function(v){if(!v||!v.p||typeof v.p!=="object")return;var more=memMerge(v);save("klb.mem",M);if(more){clearTimeout(memT);memT=setTimeout(function(){if(X.put)X.put("mem",M);},900);}};
X.memVisit=function(n){var r=rec(n);if(!r)return;if(Date.now()-(r.l||0)>8*3600e3)r.v=(r.v||0)+1;r.l=Date.now();saveM();};
X.memWin=function(game,ws){(ws||[]).forEach(function(n){var r=rec(n);if(!r)return;r.w[game]=(r.w[game]||0)+1;});if(ws&&ws.length)saveM();};
X.memSong=function(n,song){var r=rec(n);if(!r||!song)return;r.s[song]=(r.s[song]||0)+1;saveM();};
X.memDrink=function(n,drink){var r=rec(n);if(!r||!drink)return;r.d[drink]=(r.d[drink]||0)+1;saveM();};
X.memPhoto=function(n){var r=rec(n);if(!r)return;r.ph=(r.ph||0)+1;saveM();};
X.memNote=function(n,note){var r=rec(n);note=String(note||"").trim().slice(0,80);if(!r||!note)return false;if(r.notes.indexOf(note)<0){r.notes.push(note);if(r.notes.length>8)r.notes.shift();}saveM();return true;};
function top(o){var k=Object.keys(o||{}).sort(function(a,b){return o[b]-o[a];});return k[0]||"";}
X.memOf=function(n){var k=Object.keys(M.p).filter(function(x){return x.toLocaleLowerCase("tr")===String(n||"").toLocaleLowerCase("tr");})[0];return k?M.p[k]:null;};
/* "3. gelişin · Tabu ustası · Negroni sever" */
X.memLine=function(n){
  var r=X.memOf(n);if(!r)return "İlk gelişin. Bu evin kapısı sana hep açık.";
  var bits=[];
  bits.push(r.v>1?r.v+". gelişin":"İlk gelişin");
  var g=top(r.w);if(g)bits.push(g+" şampiyonu ("+r.w[g]+")");
  var d=top(r.d);if(d)bits.push("her zamanki: "+d);
  else{var s=top(r.s);if(s)bits.push(s+" sever");}
  if(r.notes.length)bits.push(r.notes[r.notes.length-1]);
  return bits.join(" · ");
};
/* yapay zekâ için kısa özet */
X.memSummary=function(){
  var ks=Object.keys(M.p).sort(function(a,b){return (M.p[b].l||0)-(M.p[a].l||0);}).slice(0,16);
  if(!ks.length)return "";
  return ks.map(function(k){var r=M.p[k],o=[k+": "+(r.v||0)+" visits"];var g=top(r.w);if(g)o.push("best at "+g);var d=top(r.d);if(d)o.push("usual drink "+d);var s=top(r.s);if(s)o.push("likes music "+s);if(r.notes.length)o.push("notes: "+r.notes.join("; "));return o.join(", ");}).join("\n");
};

/* ---------- karşılama ---------- */
var wcss=mk("style");wcss.textContent=[
".wel2{position:fixed;inset:0;z-index:97;display:flex;align-items:center;justify-content:center;background:radial-gradient(60% 50% at 50% 50%,rgba(60,20,24,.82),rgba(5,4,3,.9));opacity:0;pointer-events:none;transition:opacity .8s}",
".wel2.on{opacity:1;pointer-events:auto}",
".wel2 .in{text-align:center;padding:2.4rem 3rem;border:1px solid rgba(207,165,92,.6);border-radius:1.4rem;box-shadow:0 0 0 6px rgba(143,44,53,.25),0 30px 80px rgba(0,0,0,.6);background:linear-gradient(180deg,#1d140e,#0f0a07);max-width:80vw}",
".wel2 .k{font-size:1rem;letter-spacing:.4em;text-transform:uppercase;color:#cfa55c}",
".wel2 .n{font-family:'Cormorant Garamond',Georgia,serif;font-size:5.2rem;line-height:1.05;color:#f3d9a0;margin:.4rem 0;text-shadow:0 0 30px rgba(243,217,160,.25)}",
".wel2 .m{font-size:1.4rem;color:rgba(241,230,208,.8);max-width:46rem;margin:0 auto;line-height:1.5}"
].join("\n");document.head.appendChild(wcss);
var wel=mk("div","wel2",'<div class="in"><div class="k">Hoş geldin</div><div class="n"></div><div class="m"></div></div>');document.body.appendChild(wel);
var welT=null,welQ=[];
var welOld=X.welcome;
X.welcome=function(n,add){
  n=cap(n);if(!n){if(welOld)welOld();return;}if(add&&X.addGuest)X.addGuest(n);
  welQ.push(n);if(welQ.length===1)next();
  function next(){var nm=welQ[0];if(!nm)return;var r=X.memOf(nm),line=X.memLine(nm);
    if(X.idleOn&&X.idleOn()&&X.hideIdle)X.hideIdle();
    $(".k",wel).textContent=r&&r.v>1?"Tekrar hoş geldin":"Hoş geldin";$(".n",wel).textContent=nm;$(".m",wel).textContent=line;
    wel.classList.add("on");sfx("bell");say((r&&r.v>1?"Tekrar hoş geldin ":"Hoş geldin ")+nm+". "+line.replace(/ · /g,". "));
    clearTimeout(welT);welT=setTimeout(function(){wel.classList.remove("on");setTimeout(function(){welQ.shift();next();},900);},6500);}
};
wel.addEventListener("click",function(){wel.classList.remove("on");});

/* yapay zekâ barmen: misafirleri hatırlasın */
X.aiSys=X.aiSys||[];X.aiExt=X.aiExt||{};
X.aiSys.push(function(){
  var m=X.memSummary();
  return ["- remember: op = guest name, phrase = a short Turkish note to remember about them ('viskiyi sek içer', 'cazı sever'). Use when someone tells you a preference.",
  "- welcome: op = guest name. Use when someone arrives ('Ayşe geldi'); it shows a personal welcome with what the bar remembers.",
  "Tonight's guests: "+((X.guests&&X.guests().join(", "))||"none yet")+".",
  m?"What the bar remembers about guests (use it to be personal, e.g. offer their usual drink):\n"+m:""].filter(Boolean).join("\n");
});
X.aiExt.remember=function(a){var n=String(a.op||"").trim(),t=String(a.phrase||"").trim();if(n&&t)X.memNote(n,t);};
X.aiExt.welcome=function(a){var n=String(a.op||"").trim();if(n)X.welcome(n,true);};

/* sesli kurallar (yapay zekâ yokken): "Ahmet geldi", "Ahmet viski sever", "iyi geceler", "karekod" */
X.preCmds.push(function(t){
  var m=t.match(/^([a-zçğıöşü]{2,14})\s+(geldi|geliyor|burada|hoş geldi)$/);
  if(m&&["kim","biri","misafir","barmen","müzik","sıra","pizza","yemek","elektrik","su","kargo","kurye","sipariş","paket","herkes","kahve","çay","buz","internet","ses","ışık","doğalgaz","posta","taksi","servis","sipariş","sabah","akşam","gece","yaz","kış","bahar","zam","maaş","fatura","annem","babam","eşim","kocam","karım","oğlum","kızım","arkadaş","komşu","misafirler","onlar","bunlar","şunlar","yağmur","kar","bahar","tatil","hafta","gün","saat","zaman","sıram","sıran","bu","şu","o","ben","sen","biz","siz","yemek","tatlı","pasta","dondurma","kargocu","postacı","garson","usta","tamirci"].indexOf(m[1])<0&&!/(ler|lar)$/.test(m[1])){X.welcome(m[1],true);return "Hoş geldin "+cap(m[1])+".";}
  m=t.match(/^([a-zçğıöşü]{2,14})\s+(.{2,40})\s+(sever|seviyor|içer|içiyor)$/);
  if(m){X.memNote(m[1],m[2]+" "+(m[3].indexOf("iç")===0?"içer":"sever"));return "Not aldım: "+cap(m[1])+" "+m[2]+" "+(m[3].indexOf("iç")===0?"içer":"sever")+".";}
  if(/karekod|qr|telefonla katıl|misafir kodu/.test(t)&&X.guestQR){X.guestQR();return "Karekod ekranda.";}
  if(/iyi geceler|yavaş kapan|yavaşça kapat|gece bitti/.test(t)){X.slowClose();return "Yavaş kapanış: müzik on dakikada kısılacak, sonra ışıklar kapanacak.";}
  if(/^(iptal|vazgeç|vazgeçtim|kapanışı iptal)/.test(t)&&slowOn()){X.slowCloseCancel();return "Kapanış iptal.";}
  return "";
});

/* ================= müzik sesi (plak + YouTube birlikte) ================= */
function vol(){return Math.round(X.au.volume*100);}
function setVol(v,quiet){v=Math.max(0,Math.min(100,Math.round(v)));var r=$("#jvol");if(r){r.value=v;internal=true;r.dispatchEvent(new Event("input"));internal=false;}else{X.au.volume=v/100;save("klb.vol",X.au.volume);}if(!quiet&&X.onJuke)X.onJuke();}
var internal=false;
X.setVol=setVol;

/* ================= yavaş kapanış ================= */
var slow=null,slowAt=0; /* slowAt: başka ekranda süren kapanışın bitiş zamanı */
function slowTell(on,dur){if(X.put)X.put("slow",{on:on,at:Date.now(),dur:dur||0});}
function slowStop(msg,back){if(!slow)return;clearInterval(slow.iv);if(back)setVol(slow.v0,true);slow=null;slowTell(false);if(msg)toast(msg);}
X.slowRecv=function(r){
  if(r.on){var a=Date.now()-(r.at||0);slowAt=a>-6e4&&a<(r.dur||6e5)?(r.at+(r.dur||6e5)):0;}
  else{slowAt=0;if(slow&&(r.at||0)>=slow.t0){clearInterval(slow.iv);setVol(slow.v0,true);slow=null;toast("Kapanış başka ekrandan iptal edildi.");}}
};
function slowOn(){return !!slow||slowAt>Date.now();}
X.slowClose=function(min){
  if(slowOn())return;min=min||10;var v0=vol(),t0=Date.now(),dur=min*60e3;
  slow={v0:v0,t0:t0,lt:t0,lv:v0,iv:setInterval(function(){
    var n=Date.now(),k=(n-t0)/dur;
    if(n-slow.lt>90e3){slowStop("Yavaş kapanış iptal: bu ekran uykudaydı.",true);return;} /* saatler sonra uyanınca her şeyi birden kapatma */
    slow.lt=n;
    if(Math.abs(vol()-slow.lv)>2){slowStop("Kapanış iptal: ses başka yerden değiştirildi.",false);return;}
    if(k>=1){var s=slow;clearInterval(s.iv);slow=null;slowTell(false);
      if(X.S.juke.playing&&X.jukeToggle)X.jukeToggle();setVol(s.v0,true);
      if(X.closeGame&&X.curGame&&X.curGame())X.closeGame();
      say("İyi geceler. Kafkas kapanıyor.");setTimeout(function(){if(X.showIdle)X.showIdle();},1500);
      setTimeout(function(){if(X.tapoRun)X.tapoRun("kapanis");},4500);return;} /* önce veda, sonra prizler (hoparlör kapanmadan duyulsun) */
    setVol(v0*(1-k),true);slow.lv=vol();
  },15000)};
  slowTell(true,dur);
  toast("Yavaş kapanış başladı: "+min+" dakikada müzik kısılacak, sonra ışıklar kapanacak. Vazgeçmek için “iptal” de.");
};
X.slowCloseCancel=function(){if(slow){slowStop("Kapanış iptal edildi.",true);return;}if(slowAt>Date.now()){slowAt=0;slowTell(false);toast("Kapanış iptal edildi.");}};
document.addEventListener("input",function(e){if(!internal&&e.target&&e.target.id==="jvol"){if(slow)slowStop("Kapanış iptal: sesi elle değiştirdin.",false);ambBase=vol();clearTimeout(X._at);X._at=setTimeout(function(){save("klb.ambbase",ambBase);},20000);}},true);

/* ================= gün batımı (Ankara) ================= */
var LAT=39.93,LON=32.86;
function sunset(d){ /* NOAA yaklaşık formülü: yerel saatle gün batımı (Date) */
  var rad=Math.PI/180,start=new Date(d.getFullYear(),0,0),doy=Math.floor((d-start)/864e5);
  var g=2*Math.PI/365*(doy-1+(18-12)/24);
  var eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  var decl=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  var ha=Math.acos(Math.cos(90.833*rad)/(Math.cos(LAT*rad)*Math.cos(decl))-Math.tan(LAT*rad)*Math.tan(decl))/rad;
  var utcMin=720-4*(LON-ha)-eq; /* batış (UTC dakika) = öğle + 4·ha; boylam doğu pozitif */
  var r=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),0,0,0));r.setUTCMinutes(Math.round(utcMin));
  return r;
}
X.sunsetToday=function(){return sunset(new Date());};
function hhmm(d){return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2);}
function iAmLead(){ /* iki ekran açıksa otomatik işleri yalnızca TV yapsın */
  if(!APP)return true;try{var i=JSON.parse(B.info()||"{}");if(B.role()==="tv")return true;if(typeof i.lead==="boolean")return i.lead;return !(i.peerOnline&&i.peerRole==="tv"&&i.peerPage);}catch(e){return true;}
}
setInterval(function(){
  if(!load("klb.sunset",false)||document.hidden||!iAmLead())return;
  var now=new Date(),ss=sunset(now),day=now.toDateString();
  if(load("klb.sunsetDone","")===day)return;
  if(now>=new Date(ss.getTime()-5*60e3)&&now<=new Date(ss.getTime()+90*60e3)){
    save("klb.sunsetDone",day);if(X.put)X.put("sun",{d:day}); /* sonradan açılan TV yeniden yapmasın */
    if(X.tapoRun)X.tapoRun("aksam");
    if(!X.S.juke.playing&&X.jukeToggle){var b=vol();setVol(Math.min(b,25),true);X.jukeToggle();var k=0,lv=vol(),iv=setInterval(function(){if(!X.S.juke.playing||Math.abs(vol()-lv)>2){clearInterval(iv);return;}k++;setVol(Math.min(b,25)+(b-Math.min(b,25))*k/8,true);lv=vol();if(k>=8)clearInterval(iv);},15000);}
    toast("Gün battı ("+hhmm(ss)+"). Akşam sahnesi açıldı, müzik yavaşça başlıyor.");say("Gün battı. İyi akşamlar.");
  }
},60000);

/* ================= ortam sesine göre müzik ================= */
var ambBase=load("klb.ambbase",null),quietRef=null,ambLast=0,ambSet=null;
function ambOn(){return !!load("klb.ambauto",false);}
function ambStart(){if(APP&&B.ambient){try{B.ambient(ambOn());}catch(e){}}}
X.ambient=function(db){
  if(!ambOn()||!X.S.juke.playing||slow)return;
  if(ambBase==null)ambBase=vol();
  if(ambSet!=null&&Math.abs(vol()-ambSet)>1){ambBase=vol();save("klb.ambbase",ambBase);ambSet=ambBase;return;} /* ses sesle/telefonla/başka ekrandan değişti */
  quietRef=quietRef==null?db:Math.min(db,quietRef+0.15); /* sessiz an referansı yavaşça yukarı kayar */
  var d=db-quietRef,target=ambBase;
  if(d>20)target=ambBase*1.25;else if(d>12)target=ambBase*1.15;else if(d<5)target=ambBase;
  target=Math.min(100,target);var cur=vol(),step=Math.max(-5,Math.min(5,target-cur));
  if(Math.abs(step)>=1&&Date.now()-ambLast>25000){ambLast=Date.now();setVol(cur+step,true);}
  ambSet=vol();
};
setTimeout(ambStart,3000);

/* ================= ayarlar ================= */
X.settingsMore=function(box){
  if(!box)return;var ss=sunset(new Date());
  box.innerHTML='<div class="setrow"><span class="lab">Gün batımında akşam sahnesi<br><small style="color:var(--muted)">Bugün '+hhmm(ss)+' · ışıklar açılır, müzik yavaşça başlar</small></span><button class="b sm" id="st-sun"></button></div>'+
    (APP?'<div class="setrow"><span class="lab">Ortam sesine göre müzik<br><small style="color:var(--muted)">Sohbet coşunca müzik bir tık açılır; kayıt yapılmaz, yalnızca ses düzeyi</small></span><button class="b sm" id="st-amb"></button></div>':'')+
    '<div class="setrow"><span class="lab">Yavaş kapanış<br><small style="color:var(--muted)">“İyi geceler” de: 10 dakikada müzik kısılır, ışıklar kapanır</small></span><button class="b sm" id="st-slow">'+(slowOn()?"İptal et":"Şimdi başlat")+'</button></div>'+
    (X.guestQR?'<div class="setrow"><span class="lab">Misafir telefonları</span><button class="b sm" id="st-gqr">Karekodu göster</button></div>':'');
  function p(){$("#st-sun").textContent=load("klb.sunset",false)?"Açık":"Kapalı";var a=$("#st-amb");if(a)a.textContent=ambOn()?"Açık":"Kapalı";}p();
  $("#st-sun").onclick=function(){save("klb.sunset",!load("klb.sunset",false));p();};
  if($("#st-amb"))$("#st-amb").onclick=function(){save("klb.ambauto",!ambOn());if(ambOn()){ambBase=vol();save("klb.ambbase",ambBase);}ambStart();p();};
  $("#st-slow").onclick=function(){if(slowOn())X.slowCloseCancel();else X.slowClose();X.closeM();};
  if($("#st-gqr"))$("#st-gqr").onclick=function(){X.closeM();X.guestQR();};
};
})();
