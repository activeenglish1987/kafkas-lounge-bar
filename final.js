/* 1.11 final: daha zeki sesli komut katmanı.
   - "Barmen, …" / "Hey barmen" / "Kafkas, …" hitabı ve nezaket ekleri ("açar mısın", "kapatsana", "lütfen") temizlenir.
   - "tümünü / hepsini / her şeyi / bütün ışıkları aç-kapat" anlaşılır.
   - Birleşik komutlar: "ışıkları kapat ve şömineyi yak", "barı ve akvaryumu kapat", "caz çal, sesi biraz kıs".
   Eski komut çözücü (runCommand) aynen kullanılır; bu katman cümleyi ona anlaşılır parçalar hâlinde verir. */
(function(){
"use strict";
var X=window.KLBX;if(!X||!X.runCommand)return;
var baseRun=X.runCommand;
function low(s){return String(s||"").toLocaleLowerCase("tr");}

/* ---------- 1) temizleme ---------- */
/* Not: JS'te \b Türkçe harfleri (ç ğ ı ö ş ü) kelime saymaz; sınırlar boşlukla kurulur. */
var L="[a-zçğıöşüâî]";
function W(t,pat,rep){return t.replace(new RegExp("(^|\\s)(?:"+pat+")(?="+"\\s|$)","g"),function(){var a=[].slice.call(arguments);return a[1]+rep.replace(/\$(\d)/g,function(_,n){return a[+n+1]||"";});});}
function has(t,pat){return new RegExp("(^|\\s)(?:"+pat+")(?=\\s|$)").test(t);}
var WAKE=new RegExp("^(?:(?:hey|hay|ey|hadi|selam|merhaba|alo)\\s+)?(?:bar\\s?m[ae]n"+L+"*|parm[ae]n"+L+"*|barmın"+L+"*|kafkas(?![\\s,]*pla[kğ]))(?:\\s+(?:bey|efendi|abi|kardeşim|dostum))?[\\s,]*");
var VERB="aç|kapat|kapa|yak|söndür|çal|başlat|durdur|kıs|yükselt|artır|azalt|çevir|göster|geç|hazırla|getir|öner|koy|yap|dön|sustur|kes|ver|izle";
var V1="aç|kapat|kapa|yak|söndür|kıs|çal|başlat|durdur|çevir|göster|hazırla|getir|koy|yap|ver";
/* Cihaz içi tanıyıcının (Vosk, Huawei) sözlüğünde olmayan kelimeleri yakın sesli yazımlarla duyar; asıllarına çevir */
var voskDev=false;
function asrFix(t){
  t=W(t,"(?:var|bar|mar|par) (?:men|ben)|marvel","barmen");
  t=W(t,"(?:senin |şu )?iyi (yak|kapat|söndür|aç)","şömineyi $1");
  t=W(t,"(?:yaz|beyaz|kaz|jaz) (çal|başlat|aç)","caz $1");
  t=W(t,"bırak","barı aç");t=W(t,"bari|barın","barı");
  t=W(t,"serap","şarap");t=W(t,"express|ekspres","espresso");t=W(t,"lady|leydi","latte");
  t=W(t,"cin (?:çinko|toni|ton|sonraki)","cin tonik");t=W(t,"çinko","cin tonik");
  t=W(t,"çift ali","şeftali");t=W(t,"aba","abajur");
  return t;
}
function clean(raw){
  var t=low(raw).replace(/[.!?;:"“”']/g," ").replace(/\s+/g," ").trim();
  if(voskDev)t=asrFix(t);
  for(var i=0;i<2;i++)t=t.replace(WAKE,"").trim();
  t=W(t,"lütfen|rica etsem|rica ederim|acaba|bi zahmet|zahmet olmazsa|hemen|artık|bana bi|bir zahmet","");
  /* nezaket kipleri → yalın emir */
  t=W(t,"("+L+"+?)(?:abilir|ebilir) ?m[iı]s[iı]n(?:[iı]z)?","$1");
  t=W(t,"("+V1+")(?:ar|er|ır|ir|ur|ür) ?m[ıiuü]s[ıiuü]n(?:[ıiuü]z)?","$1");
  t=W(t,"("+V1+")(?:sana|sene|ıver|iver|ıversene|iversene)","$1");
  t=W(t,"("+V1+")(?:alım|elim|ın|in|ınız|iniz|sın|sin|sun|sün)","$1");
  /* eş anlamlılar */
  t=W(t,"(?:odayı |ortamı |salonu )?karart"+L+"*","ışıkları kapat");
  t=W(t,"(?:odayı |ortamı |salonu )?aydınlat"+L+"*","ışıkları aç");
  t=W(t,"ışıklar|ışıkları|ışıkların|lambalar"+L+"*","ışıkları");
  t=W(t,"sönsün|kapansın","kapat");t=W(t,"yansın|açılsın","aç");
  t=W(t,"film (?:izleyelim|izleyeceğiz|izliyoruz|açalım|zamanı|modu|izle)","film sahnesi");
  t=W(t,"yatıyoruz|uyuyoruz|yatma vakti|uyku vakti|yatalım","iyi geceler");
  t=W(t,"misafir(?:ler)? (?:geliyor|geldi|gelecek)","misafir sahnesi");
  return t.replace(/\s+/g," ").trim();
}
X.voiceClean=clean;

/* ---------- 2) "tümü" ---------- */
var ALL="tümünü|tümü|hepsini|hepsi|her şeyi|herşeyi|her şey|bütün|tüm|ne varsa|komple";
function offWord(t){return /kapat|kapa(\s|$)|söndür|sustur|kapansın/.test(t);}
function onWord(t){return has(t,"aç"+L+"*|yak"+L+"*|başlat"+L+"*");}
function allCmd(t){
  if(!has(t,ALL)||!(offWord(t)||onWord(t)))return "";
  var off=offWord(t);
  if(/ışık|lamba|abajur/.test(t))return off?"ışıkları kapat":"ışıkları aç";
  if(/müzi|şarkı|plak/.test(t))return off?"müziği durdur":"müzik çal";
  /* oda geneli: kapatırken kapanış sahnesi (bar en son kapanır), açarken akşam sahnesi */
  return off?"kapanış":"akşam sahnesi";
}

/* ---------- 3) birleşik cümle ---------- */
var SEP=/\s*(?:,|(?:^|\s)(?:ve sonra|ardından|sonra da|sonra|bir de|ayrıca|hem de|ve)(?=\s|$))\s*/;
var HASV=new RegExp("(^|\\s)("+VERB+")"+L+"*(\\s|$)");
var IMP=["aç","kapat","kapa","yak","söndür","çal","başlat","durdur","kıs","yükselt","artır","azalt","çevir","göster","geç","sustur","kes","değiştir","koy"];
var ORDER=/(^|\s)(hazırla|getir|ver|yap|öner|ısmarla)(\s|$)/; /* içecek siparişi: "nane ve limon soda hazırla" bölünmez */
var SOLO=/^(film sahnesi|akşam sahnesi|lounge|sinema|misafir|gece|iyi geceler|kapanış|tabu|trivia|quiz|mafya|rulet|blackjack|sessiz sinema|ben hiç|kim daha|bilgi yarışması|menü|ekran koruyucu|youtube( caz)?|caz|blues|bossa( nova)?|sonraki şarkı|önceki şarkı)$/;
function lead(x){return x.replace(/^(ve sonra|sonra da|sonra|ardından|bir de|ayrıca|hem de|ve)\s+/,"").trim();}
function byVerb(t){ /* bağlaçsız: "barı aç şömineyi yak" */
  var w=t.split(" "),out=[],cur=[];
  w.forEach(function(x,k){cur.push(x);if(IMP.indexOf(x)>-1&&w.slice(k+1).some(function(y){return IMP.indexOf(y)>-1;})){out.push(cur.join(" "));cur=[];}});
  if(cur.length)out.push(cur.join(" "));
  return out.length>1&&out.every(function(x){return x.split(" ").length>=2;})?out:[t];
}
function split(t){
  if(ORDER.test(t))return [t];
  var p=t.split(SEP).map(lead).filter(Boolean);
  if(p.length<2)return byVerb(t);
  var withV=p.filter(function(x){return HASV.test(x);}).length;
  if(withV===p.length)return [].concat.apply([],p.map(byVerb));
  /* fiilsiz ama kendi başına komut olan parçalar: "müziği kıs sonra film sahnesi", "çarkı çevir ve tabu" */
  if(p.every(function(x){return HASV.test(x)||SOLO.test(x);}))return [].concat.apply([],p.map(function(x){return HASV.test(x)?byVerb(x):[x];}));
  /* "barı ve akvaryumu kapat": fiil yalnız sonda, öncekiler kısa isim → fiili her birine dağıt */
  var last=p[p.length-1],m=last.match(new RegExp("(?:^|\\s)((?:"+VERB+")"+L+"*)\\s*$"));
  if(withV===1&&m&&p.slice(0,-1).every(function(x){return x.split(" ").length<=3;}))return p.slice(0,-1).map(function(x){return x+" "+m[1];}).concat([last]);
  return [t];
}

/* ---------- 4) çalıştır ---------- */
function status(){var v=document.getElementById("vstatus");return v?v.textContent:"";}
function setStatus(m){var v=document.getElementById("vstatus");if(v)v.textContent=m;}
function runSmart(raw){
  var t=clean(raw);
  if(!t){setStatus("Buyur, dinliyorum. Ne yapayım?");return;}
  if(has(t,"(?:kapatma|kapama|söndürme|açma)(?:y[ıi]n(?:[ıi]z)?|sana|yal[ıi]m)?|kapalı|açık")){setStatus("Tamam, dokunmuyorum.");return;}
  var a=allCmd(t);if(a){baseRun(a);return;}
  var parts=split(t);
  if(parts.length===1){baseRun(t);return;}
  var msgs=[];
  function one(p,i){
    setStatus("");var al=allCmd(p);baseRun(al||p);var s=status();if(s)msgs.push(s.replace(/\s+—\s+bunu anlamadım\.?$/,": anlamadım"));
    setStatus(msgs.join(" · ")+(i<parts.length-1?" …":""));
  }
  parts.forEach(function(p,i){if(!i)one(p,0);else setTimeout(function(){one(p,i);},i*450);}); /* prizler sırayla, röle sesleri üst üste binmesin */
}
X.runCommand=runSmart;
X.voicePlan=function(raw){var t=clean(raw),al=allCmd(t);if(al)return [al];return split(t).map(function(p){return allCmd(p)||p;});};
X.runSmart=runSmart;

/* yapay zekâ açıksa cümleyi hitabından arındırıp ona ver; kapalıysa akıllı çözücü çalışsın.
   (index.html'deki heard() önce aiCommand'i dener; true dönersek eski runCommand'e düşmez.) */
var GEN=/^(müzi\S*|şarkı\S*|parça\S*|plak\S*|caz\S*|jazz|blues|bossa( nova)?|swing|youtube( caz)?|bir şey(ler)?|bir şarkı|güzel bir \S+|sakin \S+|hareketli \S+|radyo|kafkas pla[kğ]\S*|sonraki \S+|önceki \S+)$/;
var NOTSONG=/ışı|lamba|abajur|bar[ıi]?$|bar |şömine|tv|televizyon|akvaryum|priz|oyun|çark|perde|tablo|sahne|rulet|tabu|quiz|trivia|mafya|blackjack|yarışma/;
function songAsk(c){
  var m=c.match(/^(?:youtube(?:'?(?:da|dan|ta|tan|de|den))?\s+)?(.+?)\s+(?:şarkısını\s+|parçasını\s+|şarkısı\s+)?(?:çal|çalsana|çalar mısın|çalabilir misin|aç|koy|dinlet|açar mısın)(?:\s+youtube(?:'?(?:da|dan|ta|tan|de|den))?)?$/);
  if(!m)return null;var q=m[1].replace(/'(yi|yı|yu|yü|i|ı|u|ü)$|(yi|yı|yu|yü)$/,"").trim();
  var strong=/youtube|şarkısı|parçası/.test(c),verb=c.split(" ").pop();
  if(!strong&&verb!=="çal"&&verb!=="çalsana")return null; /* "barı aç" gibi işler şarkı sanılmasın */
  if(q.length<3||GEN.test(q)||NOTSONG.test(q))return null;
  return q;
}
var origAI=X.aiCommand;
X.aiCommand=function(t){
  var c=clean(t);
  var sq=c&&X.ytAsk&&songAsk(c);
  if(sq){setStatus("YouTube'da aranıyor: "+sq+"…");X.ytAsk(sq,function(ok){setStatus(ok?"Çalıyor.":"Bulamadım. Plak ekranından arayabilirsin.");});return true;}
  if(origAI&&c&&origAI(c)){X.aiBusy=true;return true;}
  X.aiBusy=false;runSmart(t);return true;
};

/* ---------- 5) sesli komut penceresinde yeni örnekler ---------- */
var EX=["Barmen, tüm ışıkları kapat","Şömineyi yak ve caz çal","Barı ve tabloyu aç","Bana bir gin tonik hazırla","Ne önerirsin?","Film izleyelim","Müziği biraz kıs","Çarkı çevir"];
function chips(){
  var vc=document.getElementById("vchips");if(!vc||vc.getAttribute("data-f"))return;
  vc.setAttribute("data-f","1");vc.innerHTML="";
  EX.forEach(function(c){var b=document.createElement("button");b.className="chip";b.textContent=c;b.onclick=function(){X.heard(c);};vc.appendChild(b);});
}
var fab=document.getElementById("fab");if(fab)fab.addEventListener("click",function(){setTimeout(function(){chips();var i=document.getElementById("vinfo");if(i&&!/Barmen/.test(i.textContent))i.textContent="İstediğin gibi söyle: “Barmen, tüm ışıkları kapat”, “şömineyi yak ve caz çal”. Birden çok şeyi tek cümlede isteyebilirsin.";},300);});
/* ---------- 6) Google'sız cihaz (Huawei) içi tanıyıcı: yedek yazımı geri çevir, en yakın bilinen komuta yasla ----------
   Model sözlüğünde olmayan kelimeler (şömine, caz, barmen…) dilbilgisinde sesçe benzer yazımla duruyor ("şu mine yi");
   asr/asrfix.json: m = yedek→asıl, p = bilinen komut cümleleri, d = içecek adları (tek başına söylenirse "hazırla"). */
var VF=null,VFp=null,vosk=false;
function ph(x){return x.replace(/ck/g,"k").replace(/sh/g,"ş").replace(/ph/g,"f").replace(/th/g,"t").replace(/ee/g,"i").replace(/oo/g,"u").replace(/j/g,"c").replace(/q/g,"k").replace(/w/g,"v").replace(/x/g,"k").replace(/ğ/g,"g").replace(/(.)\1/g,"$1");}
function lev(a,b){var p=[],c,i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[b.length];}
function vfLoad(){
  if(VF||VFp)return VFp;
  VFp=fetch("asr/asrfix.json").then(function(r){return r.json();}).then(function(d){
    d.keys=Object.keys(d.m).sort(function(a,b){return b.length-a.length;});
    d.pp=d.p.map(function(p){return [p,ph(p)];});d.ds={};(d.d||[]).forEach(function(x){d.ds[x]=1;});VF=d;return d;
  }).catch(function(){VFp=null;});
  return VFp;
}
function unmap(t){var x=" "+t+" ";VF.keys.forEach(function(k){x=x.split(" "+k+" ").join(" "+VF.m[k]+" ");});return x.trim();}
function snap1(seg){
  seg=seg.replace(/^(hey )?barmen /,"").trim();if(!seg)return seg;
  var q=ph(seg),best=seg,bd=9;
  VF.pp.forEach(function(e){var pp=e[1];if(Math.abs(pp.length-q.length)>q.length*0.5+2)return;var d=lev(q,pp)/Math.max(q.length,pp.length);if(d<bd){bd=d;best=e[0];}});
  var r=bd<=0.34?best:seg;if(VF.ds[r])r+=" hazırla";return r;
}
function vfix(t){
  t=unmap(t);
  return (" "+t+" ").split(/ (?:ve|sonra|ardından|bir de) /).map(function(p){return snap1(p.trim());}).filter(Boolean).join(" ve ");
}
X.vfix=function(t){return VF?vfix(t):t;};
X.voskStart=function(){vosk=voskDev=true;vfLoad();};
X.voskPartial=function(s){var v=document.getElementById("vstatus");if(v)v.textContent="“"+(VF?unmap(s):s)+"…”";};
var origVR=X.voiceResult;
if(origVR)X.voiceResult=function(t,fail){
  var was=vosk;vosk=false;
  if(!was||fail||!t)return origVR(t,fail);
  var go=function(){var r=String(t);try{r=vfix(r.toLocaleLowerCase("tr"));}catch(e){}origVR(r||t,fail);};
  if(VF)go();else{var p=vfLoad();if(p)p.then(go,go);else go();}
};
})();
