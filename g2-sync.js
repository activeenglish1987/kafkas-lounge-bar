/* Kafkas Lounge Bar — gece kaydı: TEK YAZAR + OLAY GÜNLÜĞÜ (TV ⇄ tablet ⇄ tablet)
 *
 * Sorun: oyunlar iki ekranda aynı tohumla aynen oynanır (ayna). İki ekran da fiş/skor yazıyor, gece kaydı ise
 * "son yazan kazanır" tek bir nesneydi → çift kesinti/ödeme, çift sonuç, aynı anda yazınca kayıp.
 *
 * Tasarım (en basit hali):
 *  1. Her değişiklik bir OLAY: [kimlik, zaman, işlem, yol, değer]. İşlemler sırasız birleşir:
 *     i = sayaca ekle (fiş, galibiyet, veresiye, defter, turnuva puanı), p = ayar koy (son zaman kazanır),
 *     x = en büyüğü (VIP ikramı), l = adisyon satırı, z = geceyi kapat (öncesi silinir), B = eski gece kaydı (taban).
 *     Gece durumu = olayların katlanması (fold). Aynı olay iki kez gelse de kimlikle bir kez sayılır.
 *  2. Her cihaz YALNIZCA kendi kaydına yazar: "nx"+cihaz (olaylar), "ns"+cihaz (görülen kartlar).
 *     Node bu kayıtları değiştirmeden dağıtır; tek yazarlı kayıtta "son yazan kazanır" hiçbir şeyi ezmez.
 *     Birleşim = bütün cihazların olaylarının birleşimi → iki cihazın aynı anda yazdığı da kalır.
 *  3. Aynalanan oyunda olay kimliği İÇERİKTEN türetilir: oyun oturumu (açılış tohumu) + işlemin özeti + kaçıncı kez.
 *     TV ve tablet aynı oyunu oynayınca aynı kimlikleri üretir → kopya kendiliğinden düşer.
 *  4. Tek yazar: aynalanan oyunun olaylarını yalnızca "lider" kaydeder (Kafkas sayfası öndeyse TV; değilse kimliği
 *     küçük tablet — Node'un lead bilgisi). Diğer ekran aynı olayı "bekleyen" olarak yalnızca kendi ekranında gösterir;
 *     liderin aynı kimlikli olayı gelince düşer. Devir: bekleyen 8 sn içinde doğrulanmazsa — bu cihaz artık liderse
 *     kaydeder; lider bu hareketin yerini geçmiş ama bu kimliği yazmamışsa (oyun ayrıştı) liderin kaydı esastır (düşer);
 *     oyunu başka ekran yazmaya devam ediyorsa 60 sn bekler, sonra düşer; oturumda kimse yazmıyorsa 20 sn sonra
 *     kaydeder (yetim). Aynı kimlik iki kez kaydedilse de bir kez sayılır.
 *     Geç katılan ekran (sayfa yeniden açıldı / uzun süre arkadaydı) oyuna baştan başlar: sayaçları örtüşmez, bu yüzden
 *     ayrı bir oturum adı alır ve doğrudan yazmaz (yalnızca oyunu kimse yazmıyorsa, yetim kuralıyla).
 *     Oyun dışı işler (misafir ekle, kasadan fiş, telefon, ayar) zaten tek cihazda olur: hemen, cihaz kimliğiyle yazılır.
 *  5. Bağlam: oturum yalnızca dokunuşun (tohumlu tıklamanın) ve ondan doğan zamanlayıcıların içinde geçerlidir;
 *     telefon/kumanda/pencere işleri oturuma karışmaz.
 *  6. Sınır: kendi olayların 200'ü aşınca 15 dk'dan eskiler toplanır (sayaç toplamı, son ayar, son 40 satır).
 *     Gece sınırı: son "z" ve 16 saatlik sessizlik. Eski "night" kaydı (klb.night / Node) taban (B) olur.
 */
(function(){
"use strict";
var H16=16*3600e3,T_CONF=8000,T_ORPH=20000,T_DROP=60000,C_AGE=15*60e3,C_MIN=200,C_HARD=150000,LOGMAX=40,SEP="\t";
var KNOWN={t:1,guests:1,hosts:1,chips:1,wins:1,debt:1,led:1,tour:1,vipb:1,log:1,seen:1,seenN:1,gtx:1,nx:1,nxd:1};

function fnv(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
function cmp(at,ai,bt,bi){return at!==bt?(at<bt?-1:1):(ai===bi?0:(ai<bi?-1:1));}
function DEF(p){return (p.indexOf("chips"+SEP)===0||p.indexOf("led"+SEP+"buy"+SEP)===0)?1000:0;}
function clean(s){return String(s==null?"":s).replace(/\t/g," ");}
function J(o){return JSON.stringify(o===undefined?null:o);}
function sidOf(id){if(!id||id.charAt(0)!=="S")return "";var k=id.indexOf(":");return k>1?id.slice(1,k):"";}
function baseOf(s){return String(s).split("_")[0];} /* geç katılan ekranın oturumu: "g…_ek" — aynı oyun */
function pack(e){return [e.i,e.t,e.o,e.p,e.v===undefined?null:e.v];}
function unpack(a){if(!Array.isArray(a)||typeof a[0]!=="string"||typeof a[1]!=="number")return null;return {i:a[0],t:a[1],o:String(a[2]),p:String(a[3]||""),v:a[4]};}

/* eski gece nesnesi → düz yollar: c sayaç, p ayar, x en büyük, l satırlar, g misafirler */
function flat(S){
  var F={c:{},p:{},x:{},l:[],g:[]};if(!S||typeof S!=="object")return F;
  var bt=+S.t||0;
  F.g=(Array.isArray(S.guests)?S.guests:[]).map(clean).filter(Boolean);
  if(Array.isArray(S.hosts))F.p.hosts=S.hosts.slice();
  ["chips","wins","debt"].forEach(function(k){var o=S[k];if(o&&typeof o==="object")Object.keys(o).forEach(function(n){var v=+o[n];if(isFinite(v))F.c[k+SEP+clean(n)]=v;});});
  var l=S.led;if(l&&typeof l==="object"){["on","rate","bank"].forEach(function(k){if(k in l)F.p["led"+SEP+k]=l[k];});
    var b=l.buy;if(b&&typeof b==="object")Object.keys(b).forEach(function(n){var v=+b[n];if(isFinite(v))F.c["led"+SEP+"buy"+SEP+clean(n)]=v;});}
  var t=S.tour;if(t&&typeof t==="object"){var tid=String(t.id||("b"+(+t.at||0).toString(36)));F.p["tour"+SEP+"id"]=tid;
    ["on","at","fin","res","king"].forEach(function(k){if(k in t)F.p["tour"+SEP+k]=t[k];});
    var st=t.st&&typeof t.st==="object"?t.st:{};Object.keys(st).forEach(function(n){F.p["tc"+SEP+tid+SEP+"st"+SEP+clean(n)]=st[n];});
    ["bk","pt","wn","pl"].forEach(function(f){var o=t[f]&&typeof t[f]==="object"?t[f]:{};Object.keys(o).forEach(function(n){var v=+o[n];if(isFinite(v)&&v)F.c["tc"+SEP+tid+SEP+f+SEP+clean(n)]=v;});});
    if(+t.k)F.c["tc"+SEP+tid+SEP+"k"]=+t.k;}
  var vb=S.vipb;if(vb&&typeof vb==="object")Object.keys(vb).forEach(function(n){var v=+vb[n];if(isFinite(v))F.x["vipb"+SEP+clean(n)]=v;});
  (Array.isArray(S.log)?S.log:[]).forEach(function(e){if(e&&typeof e==="object")F.l.push({g:e.g,w:e.w,t:+e.t||bt});});
  Object.keys(S).forEach(function(k){if(!KNOWN[k]&&S[k]!==undefined)F.p["o"+SEP+k]=S[k];});
  return F;
}
function empty(S){var F=flat(S);return !F.g.length&&!Object.keys(F.c).length&&!F.l.length&&!Object.keys(F.x).length&&!Object.keys(F.p).filter(function(k){return k!=="hosts";}).length;}

/* ================= motor ================= */
function makeNX(env){
  var now=env.now||Date.now,later=env.later||setTimeout;
  var dev=String(env.dev),ctr=0,q=0,qs=0,lastT=0;
  var mine={e:[],a:null},regs={},pend=[];
  var occ={},steps={},late={},gen={},lastOther={},recentF={};
  var ctx=null,ctxSeed=null,sess=null;
  var SEEN={n:0,s:{}};
  var cache=null,cacheFlat=null,dirtyF=true,cdev={},aheadC={};
  var lst=[],putT=0,seenT=0,saveT=0,lastSave=0;
  function ns(){return env.nightSeed?env.nightSeed():0;}
  function lead(){try{return env.isLead?!!env.isLead():true;}catch(e){return true;}}

  /* ---------- kalıcı depo ---------- */
  function load(){
    var o=env.load?env.load():null;
    if(o&&o.nx===2&&o.dev===dev){
      ctr=+o.ctr||0;q=+o.q||0;qs=+o.qs||0;lastT=+o.lastT||0;
      mine={e:(o.mine&&o.mine.e||[]).map(unpack).filter(Boolean),a:o.mine&&o.mine.a||null};
      Object.keys(o.regs||{}).forEach(function(d){var r=o.regs[d];if(r)regs[d]={q:+r.q||0,e:(r.e||[]).map(unpack).filter(Boolean),a:r.a||null};});
      pend=(o.pend||[]).map(function(p){var e=unpack(p[0]);return e?{e:e,s:String(p[1]||""),at:+p[2]||0,n:0}:null;}).filter(Boolean);
      if(o.seen&&o.seen.s)SEEN={n:o.seen.n,s:o.seen.s};
      (o.late||[]).forEach(function(s){late[s]=1;});
    }else if(o&&Array.isArray(o.guests)){ /* eski biçim: bu cihazın son gece nesnesi taban olur */
      if(o.seen&&o.seenN)mergeSeenObj(o.seenN,o.seen);
      legacy(o,true);
    }
    ctr=Math.max(ctr,Math.floor(now())); /* kimlikler yeniden açılışta eskileriyle çakışmasın (sayaç saatten geride kalmaz) */
    reindex();
  }
  function save(force){
    if(!env.store)return;
    var t=now();
    if(!force&&t-lastSave<5000){if(!saveT)saveT=later(function(){saveT=0;save(true);},5000);return;}
    lastSave=t;
    var lt=Object.keys(late).slice(-30);
    env.store({nx:2,dev:dev,ctr:ctr,q:q,qs:qs,lastT:lastT,mine:{e:mine.e.map(pack),a:mine.a},
      regs:Object.keys(regs).reduce(function(o,d){var r=regs[d];o[d]={q:r.q,e:r.e.map(pack),a:r.a};return o;},{}),
      pend:pend.map(function(p){return [pack(p.e),p.s,p.at];}),seen:SEEN,late:lt});
  }
  function regBody(){return {v:1,d:dev,q:q,e:mine.e.map(pack),a:mine.a};}
  /* Node'daki kendi kaydımı görmeden yazmam: sayfa eski localStorage ile açıldıysa Node'daki daha yeni kaydı ezerdim
     (Node'da her yazma kazanır). İlk çekişten sonra (ready) birleşmiş hali yazılır. */
  var isReady=false,want=false;
  function putMine(){
    if(!isReady){want=true;return;}
    if(putT)return;
    putT=later(function(){putT=0;q=Math.max(q+1,Math.floor(now()));var b=regBody(),s=J(b);
      if(s.length>C_HARD){compact(true);b=regBody();}
      if(env.put)env.put("nx"+dev,b);save();},120);
  }
  function putSeen(){if(seenT)return;seenT=later(function(){seenT=0;qs++;if(env.put)env.put("ns"+dev,{v:1,d:dev,q:qs,n:SEEN.n,s:SEEN.s});save();},400);}

  /* ---------- dizin ---------- */
  function reindex(){
    cdev={};
    mine.e.forEach(function(e){(cdev[e.i]||(cdev[e.i]=[])).push(dev);if(e.t>lastT&&e.o!=="B")lastT=e.t;});
    Object.keys(regs).forEach(function(d){regs[d].e.forEach(function(e){(cdev[e.i]||(cdev[e.i]=[])).push(d);if(e.t>lastT&&e.o!=="B")lastT=e.t;});});
    dirtyF=true;
  }
  function has(id){return !!cdev[id];}
  function changed(){dirtyF=true;aheadC={};for(var i=0;i<lst.length;i++){try{lst[i]();}catch(e){}}}

  /* ---------- katlama ---------- */
  function bounds(all,aggs){
    var Z=null;all.forEach(function(e){if(e.o==="z"&&(!Z||cmp(e.t,e.i,Z.t,Z.i)>0))Z=e;});
    var ts=[];all.forEach(function(e){if(e.o!=="z"&&(!Z||cmp(e.t,e.i,Z.t,Z.i)>0))ts.push(e.t);});
    aggs.forEach(function(a){if(!Z||a.t0>Z.t){ts.push(a.t0,a.t1);}});
    ts.sort(function(a,b){return b-a;});
    var cut=Infinity;
    if(ts.length&&now()-ts[0]<=H16){cut=-Infinity;for(var i=1;i<ts.length;i++)if(ts[i-1]-ts[i]>H16){cut=ts[i-1];break;}}
    return {Z:Z,cut:cut,maxT:ts.length?ts[0]:0};
  }
  function inNight(e,b){return e.o!=="z"&&(!b.Z||cmp(e.t,e.i,b.Z.t,b.Z.i)>0)&&e.t>=b.cut;}
  function aggIn(a,b){return (!b.Z||a.t0>b.Z.t)&&a.t0>=b.cut;}
  function collect(withPend){
    var all=[],ids={};
    function add(e){if(ids[e.i])return;ids[e.i]=1;all.push(e);}
    mine.e.forEach(add);Object.keys(regs).sort().forEach(function(d){regs[d].e.forEach(add);});
    if(withPend)pend.forEach(function(p){add(p.e);});
    var aggs=[];if(mine.a)aggs.push({a:mine.a,d:dev});Object.keys(regs).forEach(function(d){if(regs[d].a)aggs.push({a:regs[d].a,d:d});});
    return {all:all,aggs:aggs};
  }
  function fold(){
    var c=collect(true),b=bounds(c.all,c.aggs.map(function(x){return x.a;}));
    var ev=c.all.filter(function(e){return inNight(e,b);}).sort(function(x,y){return cmp(x.t,x.i,y.t,y.i);});
    var ag=c.aggs.filter(function(x){return aggIn(x.a,b);}).sort(function(x,y){return x.a.t0-y.a.t0||(x.d<y.d?-1:1);});
    var C={},P={},M={},L=[],Bv=null;
    ev.forEach(function(e){if(e.o==="B")Bv=e;});
    if(Bv){var F=flat(Bv.v);
      Object.keys(F.c).forEach(function(k){C[k]=F.c[k];});Object.keys(F.p).forEach(function(k){P[k]=[Bv.t,Bv.i,F.p[k]];});
      Object.keys(F.x).forEach(function(k){M[k]=F.x[k];});F.l.forEach(function(x,i){L.push([x.t,Bv.i+"."+(1e4+i),{g:x.g,w:x.w}]);});
      F.g.forEach(function(g,i){P["gs"+SEP+g]=[Bv.t,Bv.i,(+Bv.v.t||Bv.t)+i+1];});}
    ag.forEach(function(x){var a=x.a;
      Object.keys(a.i||{}).sort().forEach(function(k){if(!(k in C))C[k]=DEF(k);C[k]+=a.i[k];});
      Object.keys(a.p||{}).forEach(function(k){var v=a.p[k],o=P[k];if(!o||cmp(v[0],v[1],o[0],o[1])>0)P[k]=v;});
      Object.keys(a.x||{}).forEach(function(k){M[k]=M[k]==null?a.x[k]:Math.max(M[k],a.x[k]);});
      (a.l||[]).forEach(function(l){L.push(l);});});
    ev.forEach(function(e){
      if(e.o==="i"){if(!(e.p in C))C[e.p]=DEF(e.p);C[e.p]+=+e.v||0;}
      else if(e.o==="p"){var o=P[e.p];if(!o||cmp(e.t,e.i,o[0],o[1])>0)P[e.p]=[e.t,e.i,e.v];}
      else if(e.o==="x"){var v=+e.v||0;M[e.p]=M[e.p]==null?v:Math.max(M[e.p],v);}
      else if(e.o==="l")L.push([e.t,e.i,e.v]);
    });
    var N={t:b.cut===Infinity?0:b.maxT,guests:[],hosts:[],wins:{},chips:{},debt:{},log:[],vipb:{}},TM={},TC={},led=null,gl=[];
    function tc(id){return TC[id]||(TC[id]={st:{},bk:{},pt:{},wn:{},pl:{},k:0});}
    Object.keys(C).forEach(function(k){var s=k.split(SEP),v=C[k];
      if(s[0]==="chips"||s[0]==="wins"||s[0]==="debt")N[s[0]][s[1]]=v;
      else if(s[0]==="led"){led=led||{};(led.buy||(led.buy={}))[s[2]]=v;}
      else if(s[0]==="tc"){if(s[2]==="k")tc(s[1]).k=v;else if(tc(s[1])[s[2]])tc(s[1])[s[2]][s[3]]=v;}});
    Object.keys(P).forEach(function(k){var s=k.split(SEP),v=P[k][2];
      if(s[0]==="gs"){if(typeof v==="number"&&v>0)gl.push([v,s[1]]);}
      else if(s[0]==="hosts")N.hosts=Array.isArray(v)?v.slice():[];
      else if(s[0]==="led"){led=led||{};led[s[1]]=v;}
      else if(s[0]==="tour")TM[s[1]]=v;
      else if(s[0]==="tc"){tc(s[1]).st[s[3]]=v;}
      else if(s[0]==="o")N[s[1]]=v;});
    Object.keys(M).forEach(function(k){var s=k.split(SEP);if(s[0]==="vipb")N.vipb[s[1]]=M[k];});
    gl.sort(function(a,b){return a[0]-b[0]||(a[1]<b[1]?-1:(a[1]>b[1]?1:0));});N.guests=gl.slice(0,10).map(function(x){return x[1];});
    L.sort(function(a,b){return cmp(a[0],a[1],b[0],b[1]);});
    N.log=L.slice(-LOGMAX).map(function(x){var v=x[2]||{};return {g:v.g,w:v.w,t:x[0]};});
    if(led)N.led={on:led.on===undefined?false:led.on,rate:led.rate===undefined?100:led.rate,bank:led.bank===undefined?"":led.bank,buy:led.buy||{}};
    if(TM.id!=null){var T=tc(TM.id);N.tour={id:TM.id,on:!!TM.on,at:TM.at||0,fin:TM.fin||0,res:TM.res||null,king:TM.king||"",st:T.st,bk:T.bk,pt:T.pt,wn:T.wn,pl:T.pl,k:T.k};}
    var ss=seenObj();N.seen=ss;N.seenN=SEEN.n;
    return N;
  }
  function state(){if(dirtyF||!cache){cache=fold();cacheFlat=flat(cache);dirtyF=false;}return cache;}

  /* ---------- yazma ---------- */
  function stamp(){var t=Math.max(now(),lastT+1);lastT=t;return t;}
  function uid(){return dev+":"+(++ctr).toString(36);}
  function commit(e){
    if(has(e.i))return false;
    if(e.o==="B")mine.e=mine.e.filter(function(x){return x.o!=="B"||x.t>e.t;});
    if(e.o==="B"&&mine.e.some(function(x){return x.o==="B";}))return false; /* daha yeni taban var */
    mine.e.push(e);(cdev[e.i]||(cdev[e.i]=[])).push(dev);
    if(e.o==="z"){ /* gece kapandı: kendi eski olaylarımı ve bekleyenleri at */
      mine.e=mine.e.filter(function(x){return x===e||(x.o!=="z"&&cmp(x.t,x.i,e.t,e.i)>0);});mine.a=null;pend=[];reindex();}
    if(env.onCommit){try{env.onCommit(e);}catch(x){}}
    if(mine.e.length>C_MIN)compact(false);
    putMine();save();changed();return true;
  }
  /* Geç katılan ekranın oturumu: yalnızca liderse VE oyunu başka ekran 20 sn'dir yazmıyorsa yazar (önceki yazar gitti) */
  function writer(S){if(!lead())return false;if(!late[S])return true;var lo=lastOther[baseOf(S)];return lo==null||now()-lo>=T_ORPH;}
  function emit(o,p,v,opt){
    opt=opt||{};var S=opt.local?null:ctx,e;
    if(S){
      var oc=occ[S]||(occ[S]={}),id;
      if(opt.key!=null){var kk="K"+opt.key;if(oc[kk])return false;oc[kk]=1;id="S"+S+":"+kk;}
      else{var h=fnv(o+"\n"+p+"\n"+J(v));oc[h]=(oc[h]||0)+1;id="S"+S+":"+h+":"+oc[h];}
      steps[S]=(steps[S]||0)+1;(gen[S]||(gen[S]={}))[id]=steps[S];
      e={i:id,t:stamp(),o:o,p:p,v:v};
      if(has(id)){changed();return true;} /* başka ekran önden yazmış: zaten sayılı */
      if(writer(S))return commit(e);
      if(pend.some(function(x){return x.e.i===id;}))return false;
      pend.push({e:e,s:S,at:now(),n:steps[S]});changed();save();return true;
    }
    e={i:uid(),t:stamp(),o:o,p:p,v:v};return commit(e);
  }
  /* bekleyenler: doğrulandı mı, devir, yetim */
  /* lider bu oturumda bu ekranın daha SONRA ürettiği bir hareketi kaydettiyse, bekleyenin yerinden geçmiş demektir */
  function passed(S){var g=gen[S],m=0;if(!g)return 0;Object.keys(g).forEach(function(id){var h=cdev[id];if(h&&g[id]>m&&h.some(function(d){return d!==dev;}))m=g[id];});return m;}
  function resolve(){
    if(!pend.length)return;var t=now(),ch=false,promote=[],ps={};
    pend=pend.filter(function(x){
      if(has(x.e.i)){ch=true;return false;}
      var age=t-x.at;if(age<T_CONF)return true;
      if(late[x.s]){var lo=lastOther[baseOf(x.s)];
        /* geç katılan: önceki yazarın son hareketinden SONRA olanları yazar; öncekiler onun kaydında (ayrı sayaçla) zaten var */
        if(writer(x.s)){ /* önceki yazarın son hareketlerinin buradaki kopyası mı (aynı içerik, ±3 sn)? öyleyse düş, değilse yaz */
          var h=x.e.i.split(":")[1],m=lo!=null&&x.at<=lo+3000?(recentF[baseOf(x.s)]||[]).filter(function(f){return !f.u&&f.h===h&&Math.abs(f.at-x.at)<=3000;})[0]:null;
          if(m){m.u=1;ch=true;}else promote.push(x.e);return false;}
        if(lo==null){if(age>=T_ORPH){promote.push(x.e);return false;}return true;} /* oyunu hiç kimse yazmadı: yetim */
        if(age>=T_DROP){ch=true;return false;}return true;}
      if(writer(x.s)){promote.push(x.e);return false;}
      if(!(x.s in ps))ps[x.s]=passed(x.s);
      if(x.n&&ps[x.s]>x.n){ch=true;return false;} /* lider bu noktayı geçti ama bu hareketi yapmadı (oyun ayrıştı): onun kaydı esas */
      if((lastOther[baseOf(x.s)]||0)>x.at){if(age>=T_DROP){ch=true;return false;}return true;} /* oyunu başka ekran yazıyor: onun kaydı esas */
      if(age>=T_ORPH){promote.push(x.e);return false;} /* oyunu kimse yazmıyor (yetim): bu ekran yazar */
      return true;});
    promote.forEach(function(e){commit(e);});
    if(ch&&!promote.length)changed();
    if(ch||promote.length)save();
  }

  /* ---------- toplama (sınır) ---------- */
  function compact(hard){
    var c=collect(false),b=bounds(c.all,c.aggs.map(function(x){return x.a;})),lim=now()-(hard?60e3:C_AGE);
    var A=mine.a&&aggIn(mine.a,b)?JSON.parse(J(mine.a)):null,keep=[];
    mine.e.forEach(function(e){
      if(e.o==="z"){if(b.Z&&e.i===b.Z.i)keep.push(e);return;}
      if(!inNight(e,b))return;                       /* gecenin dışında: at */
      var hd=cdev[e.i]||[];
      if(hd.some(function(d){return d!==dev&&d<dev;}))return; /* aynısı küçük kimlikli cihazda: onunki sayılır */
      if(e.o==="B"||e.t>=lim||hd.some(function(d){return d!==dev;})){keep.push(e);return;}
      A=A||{t0:e.t,t1:e.t,i:{},p:{},x:{},l:[]};
      if(e.t<A.t0)A.t0=e.t;if(e.t>A.t1)A.t1=e.t;
      if(e.o==="i")A.i[e.p]=(A.i[e.p]||0)+(+e.v||0);
      else if(e.o==="p"){var o=A.p[e.p];if(!o||cmp(e.t,e.i,o[0],o[1])>0)A.p[e.p]=[e.t,e.i,e.v];}
      else if(e.o==="x")A.x[e.p]=A.x[e.p]==null?+e.v:Math.max(A.x[e.p],+e.v);
      else if(e.o==="l")A.l.push([e.t,e.i,e.v]);
    });
    if(A&&A.l.length>LOGMAX){A.l.sort(function(a,b2){return cmp(a[0],a[1],b2[0],b2[1]);});A.l=A.l.slice(-LOGMAX);}
    mine={e:keep,a:A};reindex();
  }

  /* ---------- gelen kayıtlar ---------- */
  function recv(name,val){
    if(!val||typeof val!=="object")return;
    var k=String(name).slice(0,2),d=String(val.d||String(name).slice(2));
    if(k==="ns"){if(val.n===ns()&&val.s&&mergeSeenObj(val.n,val.s)){changed();save();}return;}
    if(k!=="nx")return;
    var R={q:+val.q||0,e:(Array.isArray(val.e)?val.e:[]).map(unpack).filter(Boolean),a:val.a&&typeof val.a==="object"?val.a:null};
    if(d===dev){ /* Node'daki kendi kaydım (sayfa yeniden açıldı, yerel depo geride olabilir): birleştir, hiçbir olayı kaybetme */
      if(J(R.e)===J(mine.e)&&J(R.a)===J(mine.a)){q=Math.max(q,R.q);return;}
      var base=mine,oth=R;if(R.a&&(!mine.a||R.a.t1>mine.a.t1||(R.a.t1===mine.a.t1&&R.q>q))){base=R;oth=mine;}
      var ids={},lim=base.a?base.a.t1:-Infinity,add=0,E2=base.e.slice();E2.forEach(function(e){ids[e.i]=1;});
      oth.e.forEach(function(e){if(!ids[e.i]&&e.t>lim){E2.push(e);ids[e.i]=1;add++;}});
      mine={e:E2,a:base.a};q=Math.max(q,R.q);reindex();changed();save();
      if(base!==R||add)putMine(); /* Node'dakinde olmayan bende var: birleşmiş hali yaz */
      return;}
    var old=regs[d];if(old&&old.q>=R.q)return;
    var t=now();R.e.forEach(function(e){if(!cdev[e.i]){var s=sidOf(e.i);if(s){var b=baseOf(s),l=recentF[b]||(recentF[b]=[]);lastOther[b]=t;
      l.push({h:e.i.split(":")[1],at:t});if(l.length>60)l.shift();}}});
    regs[d]=R;
    if(d<dev){var drop={},n0=mine.e.length;R.e.forEach(function(e){drop[e.i]=1;});mine.e=mine.e.filter(function(e){return !drop[e.i];});if(mine.e.length!==n0)putMine();}
    reindex();resolve();changed();save();
  }
  /* eski biçimdeki gece nesnesi (eski sürüm cihazın "night" kaydı ya da bu cihazın klb.night'ı): taban olarak */
  function legacy(v,boot){
    if(!v||typeof v!=="object"||!Array.isArray(v.guests)||v.nxd)return false;
    if(v.seen&&v.seenN&&mergeSeenObj(v.seenN,v.seen))putSeen();
    var S={};Object.keys(v).forEach(function(k){if(k!=="seen"&&k!=="seenN"&&k!=="gtx")S[k]=v[k];});
    if(empty(S))return false;
    var e={i:"B"+fnv(J(S)),t:+S.t||now(),o:"B",p:"",v:S};
    if(has(e.i))return false;
    var ok=commit(e);if(ok&&boot)dirtyF=true;return ok;
  }

  /* ---------- görülen kartlar (gece destesi): cihaz başına birleşen liste ---------- */
  function seenObj(){var n=ns();if(SEEN.n!==n)SEEN={n:n,s:{}};return SEEN.s;}
  function mergeSeenObj(n,s){
    if(n!==ns()||!s||typeof s!=="object")return false;var mineS=seenObj(),more=false;
    Object.keys(s).forEach(function(k){if(!Array.isArray(s[k]))return;var a=Array.isArray(mineS[k])?mineS[k]:(mineS[k]=[]),H={};a.forEach(function(h){H[h]=1;});
      s[k].forEach(function(h){if(!H[h]){a.push(h);H[h]=1;more=true;}});if(a.length>2500)a.splice(0,a.length-2500);});
    return more;
  }

  /* ---------- eski kodun doğrudan değiştirdiği nesneyi olaylara çevir (yedek yol) ---------- */
  function capture(Nc){
    if(!Nc||Nc!==cache||!cacheFlat)return 0;var F1=flat(Nc),F0=cacheFlat,n=0;
    var ck={};Object.keys(F0.c).concat(Object.keys(F1.c)).forEach(function(k){ck[k]=1;});
    Object.keys(ck).forEach(function(k){var a=F0.c[k]===undefined?DEF(k):F0.c[k],b=F1.c[k]===undefined?DEF(k):F1.c[k];if(b!==a){emit("i",k,b-a);n++;}});
    var pk={};Object.keys(F0.p).concat(Object.keys(F1.p)).forEach(function(k){pk[k]=1;});
    Object.keys(pk).forEach(function(k){if(J(F0.p[k])!==J(F1.p[k])){emit("p",k,F1.p[k]===undefined?null:F1.p[k]);n++;}});
    Object.keys(F1.x).forEach(function(k){if(F0.x[k]==null||F1.x[k]>F0.x[k]){emit("x",k,F1.x[k]);n++;}});
    var L0={};F0.l.forEach(function(x){L0[J(x)]=1;});F1.l.forEach(function(x){if(!L0[J(x)]){emit("l","",{g:x.g,w:x.w});n++;}});
    F0.g.forEach(function(g){if(F1.g.indexOf(g)<0){emit("p","gs"+SEP+g,0,{local:true});n++;}});
    var t0=now();F1.g.forEach(function(g,i){if(F0.g.indexOf(g)<0){emit("p","gs"+SEP+g,t0+i,{local:true});n++;}});
    if(!n)changed();return n;
  }

  /* ---------- oturum bağlamı ---------- */
  function sidFrom(sd){return "g"+((sd>>>0).toString(36));}
  var api={
    dev:dev,
    state:state,
    onChange:function(f){lst.push(f);},
    chips:function(n){
      var v=state().chips[clean(n)];if(v==null)v=1000;
      if(!ctx)return v;
      /* oyunun gördüğü bakiye: başka ekranın önden kaydettiği (bu ekranın henüz üretmediği) hareketler düşülür →
         iki ekran aynı noktada aynı bakiyeyi görür, aynı kararı verir (veresiye, bahis sınırı) */
      var S=ctx,list=aheadC[S];
      if(!list){list=aheadC[S]=[];var pre="S"+S+":",got={};
        Object.keys(regs).forEach(function(d){regs[d].e.forEach(function(e){
          if(got[e.i]||e.i.indexOf(pre)!==0||e.o!=="i"||e.p.indexOf("chips"+SEP)!==0||(cdev[e.i]||[]).indexOf(dev)>-1)return;got[e.i]=1;
          var r=e.i.slice(pre.length),m=r.split(":");list.push({p:e.p,v:+e.v||0,key:r.charAt(0)==="K"?r:null,h:m[0],k:+m[1]||0});});});}
      var oc=occ[S]||{},p="chips"+SEP+clean(n);
      list.forEach(function(a){if(a.p!==p)return;if(a.key?!oc[a.key]:(oc[a.h]||0)<a.k)v-=a.v;});
      return v;
    },
    inc:function(p,d,o){d=+d||0;if(!d)return false;return emit("i",p,d,o);},
    put:function(p,v,o){return emit("p",p,v,o);},
    max:function(p,v,o){return emit("x",p,+v||0,o);},
    log:function(v,o){return emit("l","",v,o);},
    reset:function(){var e={i:uid(),t:stamp(),o:"z",p:"",v:null};return commit(e);},
    guestAdd:function(n){n=clean(n);if(!n)return false;return emit("p","gs"+SEP+n,stamp(),{local:true});},
    guestDel:function(n){n=clean(n);return emit("p","gs"+SEP+n,0,{local:true});},
    guestsSet:function(list){var cur=state().guests.slice(),t0=stamp();list=list.map(clean).filter(Boolean);
      cur.forEach(function(g){if(list.indexOf(g)<0)emit("p","gs"+SEP+g,0,{local:true});});
      list.forEach(function(g,i){if(cur.indexOf(g)<0)emit("p","gs"+SEP+g,t0+i,{local:true});});},
    capture:capture,
    legacy:function(v){return legacy(v,false);},
    recv:recv,
    resolve:resolve,
    flush:function(){save(true);},
    seen:seenObj,
    seenSave:function(){putSeen();save();},
    local:function(f){var o=ctx;ctx=null;try{return f();}finally{ctx=o;}},
    ctxGet:function(){return ctx;},
    ctxSet:function(s){ctx=s||null;},
    seedOn:function(){ctxSeed=ctx;if(sess&&sess.mir&&(!env.curGame||env.curGame()===sess.g))ctx=sess.sid;},
    seedOff:function(){ctx=ctxSeed;ctxSeed=null;},
    sessOpen:function(g,sd,mir){sess={sid:sd==null?"":sidFrom(sd),g:g,mir:!!mir&&sd!=null};
      /* geç katıldı: oyun bu ekranda baştan başlıyor, sayaçları liderinkiyle örtüşmez → ayrı ad, bu ekran yazmaz (yalnızca yetimse) */
      if(sess.mir&&late[sess.sid]){sess.sid+="_"+dev.slice(0,3)+(++ctr).toString(36);late[sess.sid]=1;}
      Object.keys(gen).forEach(function(S){if(S!==sess.sid&&!pend.some(function(x){return x.s===S;}))delete gen[S];});ctx=sess.mir?sess.sid:null;return sess.sid;},
    sessAlive:function(s){return !!(s&&sess&&sess.sid===s&&sess.mir&&(!env.curGame||env.curGame()===sess.g));},
    sid:sidFrom,
    markLate:function(s){if(s){late[s]=1;save();}},
    inSess:function(){return !!ctx;},
    sessRand:function(salt){if(!ctx)return null;var s=ctx+":"+(steps[ctx]||0)+":"+(salt||""),h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
      h=h+0x6D2B79F5|0;var t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;},
    sessKey:function(){return ctx?ctx+"."+(steps[ctx]||0):"";},
    uid:uid,
    regName:function(){return "nx"+dev;},
    publish:function(){putMine();putSeen();},
    /* ilk çekiş işlendi: Node'daki kendi kaydım (varsa) birleşti, artık yazabilirim */
    ready:function(){if(isReady)return;isReady=true;want=false;putMine();putSeen();},
    /* test ve tanı */
    _dbg:function(){return {dev:dev,mine:mine.e.length,agg:!!mine.a,regs:Object.keys(regs).length,pend:pend.length,size:J(regBody()).length,ctx:ctx,lead:lead()};},
    _pend:function(){return pend.map(function(x){return x.e.i;});},
    _mine:function(){return mine.e.map(function(e){return e.i;});},
    _compact:compact
  };
  load();
  return api;
}

if(typeof module!=="undefined"&&module.exports){module.exports={make:makeNX,flat:flat};}
if(typeof window==="undefined"||!window.KLBX)return;

/* ================= tarayıcı: cihaz kimliği, depo, zamanlayıcı bağlamı ================= */
var X=window.KLBX,W=window;
var sT=W.setTimeout,sI=W.setInterval,rAF=W.requestAnimationFrame;
function devId(){var d="";try{d=localStorage.getItem("klb.nxdev")||"";}catch(e){}
  if(!/^[a-z]{8}$/.test(d)){d="";for(var i=0;i<8;i++)d+=String.fromCharCode(97+Math.floor(Math.random()*26));try{localStorage.setItem("klb.nxdev",d);}catch(e){}}
  return d;}
var nx=makeNX({dev:devId(),now:function(){return Date.now();},nightSeed:function(){return X.nightSeed?X.nightSeed():0;},
  curGame:function(){return X.curGame?X.curGame():null;},isLead:function(){return X.isLead?X.isLead():true;},
  put:function(n,v){if(X.put)X.put(n,v);},later:function(f,ms){return sT.call(W,f,ms);},
  load:function(){try{return JSON.parse(localStorage.getItem("klb.night")||"null");}catch(e){return null;}},
  store:function(o){try{localStorage.setItem("klb.night",JSON.stringify(o));}catch(e){}},
  onCommit:function(e){if(e.o==="l"&&e.v&&Array.isArray(e.v.ws)&&e.v.ws.length&&X.memWin)X.memWin(e.v.g,e.v.ws);}});
X.NX=nx;
/* oyun dokunuşunun bağlamı, ondan doğan zamanlayıcılara geçer (oyun kapanınca geçmez) */
function wrap(f){var c=nx.ctxGet();if(!c||typeof f!=="function")return f;
  return function(){var o=nx.ctxGet();nx.ctxSet(nx.sessAlive(c)?c:null);try{return f.apply(this,arguments);}finally{nx.ctxSet(o);}};}
W.setTimeout=function(f,ms){var a=Array.prototype.slice.call(arguments);a[0]=wrap(f);return sT.apply(W,a);};
W.setInterval=function(f,ms){var a=Array.prototype.slice.call(arguments);a[0]=wrap(f);return sI.apply(W,a);};
if(rAF)W.requestAnimationFrame=function(f){return rAF.call(W,wrap(f));};
sI.call(W,function(){nx.resolve();},1000);
W.addEventListener("pagehide",function(){nx.flush();});
})();
