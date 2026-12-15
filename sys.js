/* ===== Sistem sağlığı + kademeli güncelleme (sys.js) =====
   Her cihaz kendi JS hatalarını, bellek durumunu, çalışan kod sürümünü ve açık kalma süresini tutar;
   özetini ortak "hl<cihaz>" kaydına yazar. Böylece tek bir cihazdan (ya da uzaktan API'den) bütün evin sağlığı görülür.
   Kademeli güncelleme: yeni sürüm önce tabletlerde koşar; TV ancak (a) sağlıklı bir tablet o sürümü hatasız
   çalıştırıyorsa ya da (b) sürüm 30 dk'dır yayındaysa ve hiçbir cihaz o sürümde hata bildirmediyse kendini yeniler. */
(function(){
  var X=window.KLBX;if(!X)return;
  var B=window.KLBTapo,T0=Date.now(),LS="klb.hlog",MAXE=40;
  function J(s){try{return JSON.parse(s);}catch(e){return null;}}
  function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
  function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

  /* ---- cihaz kimliği ---- */
  var DEV=(function(){var i=B&&B.info?J(B.info()):null;if(i&&i.id)return String(i.id);var d=ld("klb.devid","");if(!d){d="w"+Math.random().toString(36).slice(2,9);sv("klb.devid",d);}return d;})();
  var HREG="hl"+DEV.toLowerCase().replace(/[^a-z0-9]/g,"").replace(/\d/g,function(c){return "abcdefghij".charAt(+c);}).slice(0,10); /* uygulama kayıt adında yalnızca harf kabul eder */
  function role(){return X.role||(B&&B.role?B.role():"web");}

  /* ---- çalışan kod sürümü (sayfa yüklenirken ağdan gelen) ---- */
  X.codeVer=null;
  function fetchVer(cb){if(!window.fetch||!/^https?:$/.test(location.protocol))return;fetch("sw.js?v="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():"";}).then(function(t){var m=String(t).match(/klb-code-\d+/);if(m)cb(m[0]);}).catch(function(){});}
  fetchVer(function(v){if(!X.codeVer)X.codeVer=v;});

  /* ---- hata toplama ---- */
  var errs=ld(LS,[]);if(!Array.isArray(errs))errs=[];
  var IGN=/ResizeObserver|Script error\.?$|NotAllowedError|play\(\) (request|failed)|AbortError|The operation was aborted|net::ERR|Load failed|Failed to fetch|NetworkError|youtube|ytimg|googlevideo/i;
  var nNew=0;
  function rec(msg,src){
    msg=String(msg||"").replace(/\s+/g," ").slice(0,220);if(!msg||IGN.test(msg))return;
    var last=errs[errs.length-1];
    if(last&&last.m===msg){last.n=(last.n||1)+1;last.t=Date.now();}
    else{errs.push({t:Date.now(),m:msg,s:String(src||"").split("/").pop().slice(0,60),v:X.codeVer||"",r:role()});if(errs.length>MAXE)errs.splice(0,errs.length-MAXE);}
    nNew++;sv(LS,errs);dirty=true;
  }
  window.addEventListener("error",function(e){if(e&&e.message)rec(e.message,(e.filename||"")+":"+(e.lineno||0));},true);
  window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;rec("Promise: "+(r&&(r.message||r)||"?"),"");});
  X.healthErr=rec;

  /* ---- özet + ortak kayda yazma ---- */
  var dirty=true,lastPut=0,others={};
  function mem(){var m=performance&&performance.memory;return m?Math.round(m.usedJSHeapSize/1048576):null;}
  var med=null;try{setTimeout(function(){if(window.caches)caches.open("klb-v17").then(function(c){return c.keys();}).then(function(k){med=k.length;dirty=true;},function(){});},12000);}catch(e){} /* bu cihazda saklı medya sayısı */
  function summary(){
    var verErr=errs.filter(function(e){return e.v&&e.v===X.codeVer&&e.t>T0;}).reduce(function(a,e){return a+(e.n||1);},0);
    return {id:DEV,r:role(),v:X.codeVer,up:Math.round((Date.now()-T0)/60000),mem:mem(),med:med,ne:nNew,ve:verErr,vis:!document.hidden,
      game:X.curGame?X.curGame():null,e:errs.slice(-6).map(function(e){return {t:e.t,m:e.m,s:e.s,n:e.n||1,v:e.v};}),t:Date.now()};
  }
  X.health=function(){var o={};o[DEV]=summary();for(var k in others)if(k!==DEV)o[k]=others[k];return o;};
  X.healthClear=function(){errs=[];nNew=0;sv(LS,errs);dirty=true;};
  function share(){
    if(!X.put)return;var now=Date.now();
    if(!dirty&&now-lastPut<3e5)return;
    try{X.put(HREG,summary());lastPut=now;dirty=false;}catch(e){}
  }
  /* diğer cihazların özetini oku (kayıt sürümü 0'dan: hepsi; olay sırası çok büyük: olay almaz) */
  function readOthers(){
    if(!B||typeof B.pull!=="function")return;
    var o=J(B.pull(0,9e15));var r=o&&o.regs;if(!r)return;
    for(var k in r)if(/^hl[a-z]+$/.test(k)&&r[k]&&r[k].id)others[r[k].id]=r[k];
  }
  setTimeout(function(){share();readOthers();},15000);
  setInterval(function(){share();readOthers();},60000);
  document.addEventListener("visibilitychange",function(){dirty=true;});

  /* ---- kademeli güncelleme kararı (app2.js sessiz güncelleme bunu sorar) ---- */
  var firstSeen=ld("klb.verSeen",{});
  X.updAllowed=function(newVer){
    if(!newVer)return false;
    if(!firstSeen[newVer]){firstSeen[newVer]=Date.now();var ks=Object.keys(firstSeen);if(ks.length>6)delete firstSeen[ks[0]];sv("klb.verSeen",firstSeen);}
    if(role()!=="tv")return true; /* tabletler hemen alır: öncü */
    readOthers();
    var bad=false,good=false;
    for(var k in others){var h=others[k];if(!h||h.v!==newVer||Date.now()-(h.t||0)>36e5)continue;if(h.ve>0)bad=true;else if(h.up>=5)good=true;}
    if(bad)return false;               /* yeni sürüm bir tablette hata veriyor: TV beklesin */
    if(good)return true;               /* bir tablet 5+ dk hatasız koştu */
    return Date.now()-firstSeen[newVer]>18e5; /* kimse denemediyse 30 dk bekle */
  };
})();

/* ===== Uygulama güncellemesi (APK 1.14+): Ayarlar'da sürüm satırı + yeni sürüm uyarısı; USB/adb gerekmez ===== */
(function(){
  var X=window.KLBX,B=window.KLBTapo;if(!X||!B||typeof B.apkInfo!=="function"||!X.tapoCall)return;
  var last=null;
  function check(cb){X.tapoCall("apkInfo",[],function(o){last=o;if(cb)cb(o);});}
  function fresh(o){return o&&o.latest>0&&o.have>0&&o.latest>o.have;}
  function go(btn){
    if(btn){btn.disabled=true;btn.textContent="İndiriliyor…";}
    X.tapoCall("apkUpdate",[],function(r){
      if(btn){btn.disabled=false;btn.textContent="Güncelle";}
      if(r&&r.perm){X.toast("Açılan ekranda Kafkas'a izin ver, sonra yine Güncelle'ye bas.");return;}
      if(r&&r.same){X.toast("Uygulama zaten güncel.");return;}
      if(r&&r.ok){X.toast("Kurulum penceresi açılıyor: Yükle'ye bas. Uygulama kendini yeniden açar.");return;}
      X.toast("Güncelleme olmadı: "+((r&&r.err)||"bilinmeyen hata"),"warn");
    });
  }
  X.apkUpdate=function(){go(null);};
  X.apkInfo=function(){return last;};
  /* Ayarlar penceresi açılınca (#sheet içine "Ayarlar" başlığı gelince) sürüm satırını ekle */
  function addRow(){
    var sh=document.getElementById("sheet");if(!sh||document.getElementById("st-apk"))return;
    var h3=sh.querySelector("h3");if(!h3||h3.textContent.trim()!=="Ayarlar")return;
    var row=document.createElement("div");row.className="setrow";
    row.innerHTML='<span class="lab">Uygulama sürümü</span><span class="val" id="st-apk">Bakılıyor…</span><button class="b sm" id="st-apkb" style="display:none">Güncelle</button>';
    sh.insertBefore(row,h3.nextSibling);
    check(function(o){
      var v=document.getElementById("st-apk"),b=document.getElementById("st-apkb");if(!v)return;
      if(fresh(o)){v.textContent="Yeni sürüm var: "+(o.vn||o.latest);b.style.display="";b.onclick=function(){go(b);};}
      else v.textContent=o&&o.have?("Güncel ("+o.have+")"):"Bilinmiyor";
    });
  }
  var sh0=document.getElementById("sheet");
  if(sh0&&window.MutationObserver)new MutationObserver(function(){try{addRow();}catch(e){}}).observe(sh0,{childList:true});
  /* yeni sürüm varsa (sürüm başına bir kez) kısa uyarı */
  function nag(){check(function(o){if(!fresh(o))return;var k="klb.apkNag";var seen=0;try{seen=+localStorage.getItem(k)||0;}catch(e){}
    if(seen>=o.latest)return;try{localStorage.setItem(k,String(o.latest));}catch(e){}
    X.toast("Kafkas uygulamasının yeni sürümü hazır. Ayarlar → Uygulama sürümü → Güncelle.");});}
  setTimeout(nag,30000);setInterval(nag,6*36e5);
})();
