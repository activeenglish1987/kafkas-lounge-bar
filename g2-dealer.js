/* Kafkas Lounge Bar — canlı kurpiyer: gerçek kurpiyer çekimleri (Pexels, Pavel Danilyuk) ve doğal Türkçe ses.
   Ses: casino/voice — her cümle tr-TR "Emel" sesiyle önceden kaydedildi (v.json: anahtar → dosya).
   Kumar masalarında G2.say bu kayıtları çalar; kaydı olmayan cümle yalnızca altyazıda kalır (robot ses yok).
   Video: kurpiyerin söylediği cümleye göre doğru çekime geçer (çark çevirme, ödeme, kart karma, dağıtma…). */
(function(){
"use strict";
var X=window.KLBX,G2=X&&X.g2,CZ=G2&&G2.cz;if(!CZ)return;
var $=X.$,$$=X.$$,R=Math.random;
function cur(){return X.curGame?X.curGame():null;}
function inCasino(){var g=cur(),m=g&&G2.META&&G2.META[g];return !!(m&&m.c==="kumar");}

/* ---------- ses ---------- */
var VB="casino/voice/",M=null,mLoad=false;
function norm(s){return String(s||"").replace(/İ/g,"i").replace(/I/g,"ı").toLowerCase().replace(/[’']/g,"").replace(/[^0-9a-zçğıöşüâîû{}\s]/g," ").replace(/\s+/g," ").trim();}
function loadM(){
  if(M||mLoad)return;mLoad=true;
  fetch(VB+"v.json").then(function(r){return r.json();}).then(function(j){
    j.T=j.t.map(function(t){return {re:new RegExp("^"+t[0].replace(/\{n\}/g,"(.+?)").replace(/\{h\}/g,"(.+)")+"$"),f:t[1],tail:!!t[2],h:!!t[3]};});
    j.HK=Object.keys(j.h).sort(function(a,b){return b.length-a.length;});M=j;
    setTimeout(prefetch,6000);
  }).catch(function(){mLoad=false;});
}
/* kayıtları arkada tek tek indir: servis çalışanı saklar, internetsiz de konuşur */
var pf=false;
function prefetch(){
  if(pf||!M||!window.caches)return;pf=true;
  var l=[],seen={};function add(f){if(f&&!seen[f]){seen[f]=1;l.push(VB+f);}}
  (X.guests?X.guests():[]).forEach(function(n){add(M.n[norm(n)]);});
  Object.keys(M.p).forEach(function(k){add(M.p[k]);});M.t.forEach(function(t){add(t[1]);});
  Object.keys(M.h).forEach(function(k){add(M.h[k]);});Object.keys(M.f).forEach(function(k){add(M.f[k]);});
  var i=0;(function go(){if(i>=l.length)return;var u=l[i++];
    caches.match(u,{ignoreSearch:true}).then(function(h){return h?null:fetch(u).catch(function(){});}).then(function(){setTimeout(go,inCasino()?400:120);});})();
}
function sentences(t){return String(t).replace(/([.!?…])\s+/g,"$1\n").split("\n").map(function(s){return s.trim();}).filter(Boolean);}
function hand(hs){var h=norm(hs);if(/ per$/.test(h)||h==="per")return M.h.per;for(var i=0;i<M.HK.length;i++)if(h.indexOf(M.HK[i])===0)return M.h[M.HK[i]];return null;}
function look(k){return M.p[k]||(M.q&&M.q[k])||null;}
/* "Doğrusu Nil" · "Cevap 31 km" · "Doğru cevap: Nil" · "Ali: bir anını anlat" */
function comp(s,k){
  if(M.a){if(M.a[k])return [M.a[k]];var m=k.match(/^(doğru cevap|doğrusu|cevap) (.+)$/);if(m&&M.a[m[2]]&&M.f[m[1]==="doğru cevap"?"dogru cevap":m[1]==="doğrusu"?"dogrusu":"cevap"])return [M.f[m[1]==="doğru cevap"?"dogru cevap":m[1]==="doğrusu"?"dogrusu":"cevap"],M.a[m[2]]];}
  var c=s.match(/^([^:]{2,24}):\s*(.+)$/);if(c){var nf=M.n[norm(c[1])],rf=look(norm(c[2]))||(M.a&&M.a[norm(c[2])]);if(nf&&rf)return [nf,rf];}
  return null;
}
function one(s){
  var k=norm(s);if(!k)return null;var lk=look(k);if(lk)return [lk];var cp=comp(s,k);if(cp)return cp;
  var d=k.match(/^([1-6]) ([1-6]) ([1-6])$/);if(d){var z=[+d[1],+d[2],+d[3]].sort();return M.p["zar "+z.join(" ")]?[M.p["zar "+z.join(" ")]]:null;}
  for(var i=0;i<M.T.length;i++){var T=M.T[i],m=k.match(T.re);if(!m)continue;
    var nf=m[1]?M.n[norm(m[1])]:null,r=[];if(nf&&!T.tail)r.push(nf);r.push(T.f);if(nf&&T.tail)r.push(nf);
    if(T.h&&m[2]){var hf=hand(m[2]);if(hf)r.push(hf);}return r;}
  var parts=s.split(/,\s*/);if(parts.length>1){var r2=[];parts.forEach(function(p){var kk=norm(p);if(M.p[kk])r2.push(M.p[kk]);});if(r2.length)return r2;}
  if(/(^| )kazandı( |$)/.test(k)&&!/₺|\d/.test(s)){var w=M.n[k.split(" ")[0]];return w?[w,M.f.kazandi]:null;}
  if(/kazandı/.test(k)){var w2=M.n[k.split(" ")[0]];return w2?[w2,M.f.kazandi]:[M.p["tebrikler"]||M.f.kazandi];}
  return null;
}
/* cümle cümle; birden çok cümlelik kayıt (soru, bilgi) varsa en uzununu al. miss: kaydı olmayan cümle sayısı */
function plan(t,st){var k=norm(t),w=look(k);if(w)return [w];var out=[],S=sentences(t),i=0,miss=0;
  while(i<S.length){var hit=0;for(var j=S.length;j>i+1;j--){var f=look(norm(S.slice(i,j).join(" ")));if(f){out.push(f);i=j;hit=1;break;}}
    if(hit)continue;var c=one(S[i]);if(c)out.push.apply(out,c);else miss++;i++;}
  if(st)st.miss=miss;return out;}
var Q=[],curA=null,gen=0;
function stopV(){Q=[];gen++;if(curA){try{curA.pause();}catch(e){}curA=null;}}
function nextV(g){
  if(g!==gen)return;var f=Q.shift();if(!f){curA=null;return;}
  var a=new Audio(VB+f);a.preload="auto";curA=a;
  a.onended=function(){if(g===gen)setTimeout(function(){nextV(g);},45);};
  a.onerror=function(){if(g===gen)nextV(g);};
  var p=a.play();if(p&&p.catch)p.catch(function(){if(g===gen)nextV(g);});
}
function canSpeak(){return !(X.quiet&&X.quiet());} /* kurpiyer sesi oyun sesiyle aynı yerden: TV ya da oynanan tablet */
var V=G2.voice={norm:norm,plan:function(t){return M?plan(t):null;},stop:stopV};
V.speak=function(t){if(!M){loadM();return false;}var c=plan(t);if(!c.length)return false;stopV();Q=c;nextV(gen);return true;};
/* uygulamanın genel sesi: cümlelerin hepsi kayıtlıysa Emel konuşur; değilse false (index.html kadın sistem sesine geçer) */
V.full=function(t){if(!M){loadM();return false;}var st={},c=plan(t,st);if(!c.length||st.miss)return false;stopV();try{speechSynthesis.cancel();}catch(e){}Q=c;nextV(gen);return true;};
X.vsay=V.full;X.vstop=stopV;X.vpart=function(t){try{speechSynthesis.cancel();}catch(e){}return V.speak(t);};
var baseSay=G2.say;
G2.say=function(t){
  if(!inCasino())return baseSay(t);
  if(!canSpeak())return;
  V.speak(t); /* kaydı yoksa sessiz: altyazı ekranda */
};
X.onStop(function(){stopV();$$("#gbody .dlr .dv").forEach(function(v){if(X.vFree)X.vFree(v);v.remove();});}); /* masa kapandı: kurpiyer videosu arkada dönmesin */

/* ---------- canlı kurpiyer videosu ---------- */
var CL={
  rulet:{idle:["r_idle","58% 30%"],spin:["r_spin","70% 55%"],collect:["r_collect","45% 32%"],pay:["r_pay","62% 55%"]},
  card:{idle:["c_idle","60% 22%"],deal:["c_deal","62% 30%"],shuffle:["c_shuffle","48% 45%"],spread:["c_spread","42% 40%"]}
};
function set(){return cur()==="rulet"?CL.rulet:CL.card;}
var baseTable=CZ.table;
CZ.table=function(inner,live){
  var h=baseTable(inner,live);if(!live)return h;var s=set().idle;
  return h.replace('<div class="dlr">','<div class="dlr" data-role="idle" style="background-image:url(casino/dealer/'+s[0]+'.jpg);background-position:'+s[1]+'">')
    .replace('src="casino/dealer/elena.mp4" poster="casino/dealer/elena.jpg" muted loop','src="casino/dealer/'+s[0]+'.mp4" poster="casino/dealer/'+s[0]+'.jpg" style="object-position:'+s[1]+'" muted');
};
var lastRole=0;
function role(r,force,k){
  var d=$(".dlr");if(!d)return;var c=set()[k||r];if(!c)return;
  if(d.dataset.role===r&&!force)return;var now=Date.now();if(!force&&r!=="idle"){if(now-lastRole<1800)return;lastRole=now;}
  d.dataset.role=r;
  var old=$$(".dv",d),v=document.createElement("video");
  v.className="dv";v.muted=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("disableremoteplayback","");v.preload="auto";
  v.loop=false;
  /* bekleme: her seferinde farklı yerden başla → aynı sahne tekrar etmez */
  if(r==="idle"&&(k||"idle")==="idle")v.addEventListener("loadedmetadata",function(){try{var du=v.duration||0;if(du>8)v.currentTime=R()*Math.min(du*.5,du-7);}catch(e){}},{once:true});v.poster="casino/dealer/"+c[0]+".jpg";v.style.objectPosition=c[1];v.src="casino/dealer/"+c[0]+".mp4";
  var ins=$(".dfade",d);
  if(document.documentElement.classList.contains("lite")){d.style.backgroundImage="url(casino/dealer/"+c[0]+".jpg)";d.style.backgroundPosition=c[1];old.forEach(function(o){try{o.pause();o.removeAttribute("src");o.load();}catch(e){}o.remove();});old=[];} /* TV: geçişte iki video çözülmesin; arada poster görünür */
  d.insertBefore(v,ins);
  var done=false,to=setTimeout(function(){if(!done){v.remove();d.dataset.role="";}},3500);
  v.addEventListener("playing",function(){if(done)return;done=true;clearTimeout(to);v.classList.add("on");
    setTimeout(function(){old.forEach(function(o){try{o.pause();o.removeAttribute("src");o.load();}catch(e){}o.remove();});},650);},{once:true});
  var p=v.play();if(p&&p.catch)p.catch(function(){});
}
var IDLE={rulet:[["idle",.72],["collect",.28]],card:[["idle",.6],["shuffle",.22],["spread",.18]]};
function idleNext(){var p=IDLE[cur()==="rulet"?"rulet":"card"],x=R(),k="idle";for(var i=0;i<p.length;i++){x-=p[i][1];if(x<0){k=p[i][0];break;}}role("idle",true,k);}
document.addEventListener("ended",function(e){var v=e.target;if(!v||!v.classList||!v.classList.contains("dv")||!v.isConnected)return;var go=$("#gameov");if(v.closest("#gbody")&&go&&!go.classList.contains("on"))return;var d=v.closest(".dlr");if(!d)return;
  var all=$$(".dv",d);if(all[all.length-1]!==v)return;try{if(d.dataset.role==="idle"||!d.dataset.role)idleNext();else role("idle",true);}catch(x){}},true);
G2.dealer={role:role,next:idleNext};
var RX=[
  [/(rien ne va|bahisler kapand|top yolda|top dönüyor|son bahisler alındı|masa kapandı)/,"spin","rulet"],
  [/(kasa kazandı|kasa toplar|olmadı|yakındı|göz ötede|şans döner|kasa bu eli)/,"collect","rulet"],
  [/(tebrik|bravo|kazandı|isabet|şimşek çarp|masa sizi seviyor|fişler geliyor|şanslı)/,"pay","rulet"],
  [/(karıştır|yeni deste)/,"shuffle","card"],
  [/(kartlar geliyor|dağıtıl|yeni el|flop|turn kart|dördüncü kart|river|son kart|kasa açıyor|gizli kart|kasanın kart|kartlar açıl|üç kart|kartları açıyorum|kalanlar geliyor)/,"deal","card"],
  [/(bahislerinizi alalım|kartlar hazır|masa açık|hoş geldiniz|bahisler\?)/,"spread","card"]
];
function react(t){
  var g=cur();if(g!=="rulet"&&g!=="bj"&&g!=="poker")return;var k=norm(t),kind=g==="rulet"?"rulet":"card";
  for(var i=0;i<RX.length;i++)if(RX[i][2]===kind&&RX[i][0].test(k)){role(RX[i][1]);return;}
}
var baseTalk=CZ.talk;
CZ.talk=function(t,sp){baseTalk(t,sp);try{react(t);}catch(e){}};
addEventListener("load",function(){setTimeout(loadM,1500);});

var css=document.createElement("style");css.textContent=[
".dlr .dv{transition:opacity .55s ease}",
".g2live .dlr .dfade{background:linear-gradient(180deg,rgba(8,14,28,0),rgba(8,14,28,.92))}",
"@media (orientation:landscape){.g2live .dlr .dfade{background:linear-gradient(90deg,rgba(8,14,28,0) 55%,rgba(8,14,28,.9))}}"
].join("\n");document.head.appendChild(css);
})();
