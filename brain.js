/* ===== Mekân beyni (brain.js) =====
   Ortamı okur, kendiliğinden küçük ama yerinde dokunuşlar yapar. Işıklara/prizlere asla kendi başına dokunmaz (yalnızca öneri).
   1) Geç gelen misafire kapıda karşılama (gece başladıktan sonra eklenen isim).
   2) Oyun sırasında bar müziği hafif kısılır (kurpiyer ve efektler duyulsun), oyun kapanınca eski seviyesine döner.
   3) Gece ilerleyince bir kez "Gece sahnesi" önerisi.
   4) Gecenin özeti: kim kazandı, kaç oyun oynandı, kim ne içti → "iyi geceler"de ve "gecenin özeti" deyince.
   5) Barmen (yapay zekâ) için zengin bağlam + "geri al": son sesli komuttan önceki duruma dönülür. */
(function(){
  var X=window.KLBX;if(!X||!X.S)return;
  var esc=X.esc||function(s){return String(s);};
  function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
  function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  function syncing(){return !!(X.syncing&&X.syncing());}
  function nightKey(){var d=new Date(Date.now()-12*3600e3);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
  function brain(){var b=ld("klb.brain",{});if(b.k!==nightKey())b={k:nightKey()};return b;}
  function saveB(b){sv("klb.brain",b);}
  function guests(){try{return X.guests?X.guests():[];}catch(e){return [];}}
  function isStage(){return X.role==="tv"||!(window.KLBTapo&&window.KLBTapo.version);} /* sahne: TV (ya da uygulamasız tek ekran) */

  /* ---------- 1) geç gelene karşılama ---------- */
  if(typeof X.addGuest==="function"&&typeof X.welcome==="function"){
    var addG=X.addGuest,welG=X.welcome,lastW={n:"",t:0};
    X.welcome=function(n){lastW={n:String(n||"").toLocaleLowerCase("tr"),t:Date.now()};return welG.apply(this,arguments);}; /* sesli "Ali geldi" zaten karşılıyor: ikinci kez karşılama */
    X.addGuest=function(v){
      var before=guests().length,ok=addG.apply(this,arguments);
      try{
        var b=brain();if(before>0&&!b.first){b.first=Date.now();saveB(b);}
        if(before===0){b.first=Date.now();saveB(b);}
        if(ok&&!syncing()&&before>0&&b.first&&Date.now()-b.first>10*60e3){
          var list=guests(),nm=list[list.length-1];
          if(Date.now()-lastW.t<5000&&lastW.n===String(nm).toLocaleLowerCase("tr"))return ok;
          setTimeout(function(){if(Date.now()-lastW.t<8000&&lastW.n===String(nm).toLocaleLowerCase("tr"))return;try{X.welcome(nm,true);}catch(e){}},500); /* telefonla katılanı guest.js zaten karşılıyor */
        }
      }catch(e){}
      return ok;
    };
  }

  /* ---------- 2) oyun sırasında müzik hafif kısılır ---------- */
  var duck=null,lastGame=null,duckInit=false;
  function au(){return X.au||null;}
  setInterval(function(){
    var g=X.curGame?X.curGame():null,a=au();if(!a)return;
    if(!duckInit){duckInit=true;var sd=ld("klb.duck",null); /* oyun sırasında sayfa yenilendi: asıl seviye kaybolmasın */
      if(sd&&sd.v&&Date.now()-(sd.t||0)<12*3600e3&&Math.abs(a.volume-sd.v*.72)<.04){duck=sd.v;lastGame=g||"?";if(!g){if(X.setVol)X.setVol(Math.round(duck*100),true);duck=null;lastGame=null;sv("klb.duck",null);}}
      else if(sd)sv("klb.duck",null);}
    if(g&&!lastGame){ /* oyun açıldı */
      var here=X.audioHere?X.audioHere():true;
      if(here&&X.S.juke&&X.S.juke.playing&&X.S.juke.src!=="yt"&&a.volume>.25){duck=a.volume;sv("klb.duck",{v:duck,t:Date.now()});var v=Math.round(a.volume*72);if(X.setVol)X.setVol(v,true);else a.volume=v/100;}
    }else if(!g&&lastGame&&duck!=null){ /* oyun kapandı: eski seviye (bu arada elle değiştirilmediyse) */
      if(Math.abs(a.volume-duck*.72)<.04){var w=Math.round(duck*100);if(X.setVol)X.setVol(w,true);else a.volume=duck;}
      duck=null;sv("klb.duck",null);
    }
    lastGame=g;
  },1500);

  /* ---------- 3) gece ilerleyince bir kez Gece sahnesi önerisi ---------- */
  setInterval(function(){
    if(!isStage()||document.hidden)return;
    var h=new Date().getHours(),m=new Date().getMinutes();
    if(!((h===0&&m>=45)||(h>=1&&h<4)))return;
    if(guests().length<2||(X.curGame&&X.curGame()))return;
    var b=brain();if(b.sug)return;b.sug=Date.now();saveB(b);
    if(X.toast)X.toast("Gece ilerledi. İstersen Salon'da “Film” sahnesine geçelim: tablo ışığı kapanır, ortam loşlaşır.");
  },5*60e3);

  /* ---------- 4) gecenin özeti ---------- */
  function recapData(){
    var N=X.night?X.night():null,gs=guests(),wins=(N&&N.wins)||{},log=(N&&N.log)||[];
    var rank=gs.map(function(n){return {n:n,w:wins[n]||0,c:X.chips?X.chips(n):null};}).sort(function(a,b){return b.w-a.w||(b.c||0)-(a.c||0);});
    var games={};log.forEach(function(l){if(l&&l.g)games[l.g]=(games[l.g]||0)+1;});
    var topGame=Object.keys(games).sort(function(a,b){return games[b]-games[a];})[0]||"";
    var drinks=gs.map(function(n){var r=X.memOf?X.memOf(n):null,d=r&&r.d||{},k=Object.keys(d).sort(function(a,b){return d[b]-d[a];})[0];return k?{n:n,d:k}:null;}).filter(Boolean);
    var menu=ld("klb.menu",{}),served=(menu.ord||[]).filter(function(o){return o&&o.st==="ok"&&Date.now()-(o.t||0)<12*3600e3;}).length;
    return {gs:gs,rank:rank,played:log.length,topGame:topGame,drinks:drinks,served:served};
  }
  X.nightRecap=function(speak){
    var d=recapData();if(!d.gs.length&&!d.played){if(X.toast)X.toast("Bu gece henüz bir şey yazılmadı.");return "";}
    var champ=d.rank[0]&&d.rank[0].w>0?d.rank[0]:null;
    var h='<div class="rc-k">Gecenin özeti</div>'+
      (champ?'<div class="rc-champ"><small>Gecenin şampiyonu</small><b>'+esc(champ.n)+'</b><span>'+champ.w+' galibiyet</span></div>':'')+
      '<div class="rc-row"><div><b>'+d.played+'</b><span>oyun</span></div><div><b>'+d.gs.length+'</b><span>misafir</span></div><div><b>'+d.served+'</b><span>içki servisi</span></div></div>'+
      (d.topGame?'<div class="rc-l">En çok oynanan: <b>'+esc(d.topGame)+'</b></div>':'')+
      (d.rank.length?'<div class="rc-t">'+d.rank.map(function(r,i){return '<div><i>'+(i+1)+'</i><span>'+esc(r.n)+'</span><em>'+r.w+' g'+(r.c!=null?' · '+r.c.toLocaleString("tr-TR")+' ₺':'')+'</em></div>';}).join("")+'</div>':'')+
      (d.drinks.length?'<div class="rc-l">'+d.drinks.map(function(x){return esc(x.n)+': '+esc(x.d);}).join(" · ")+'</div>':'')+
      '<div class="rc-f">Kafkas Lounge Bar · iyi geceler</div>';
    var el=document.getElementById("rcap");
    if(!el){el=document.createElement("div");el.id="rcap";el.onclick=function(){el.classList.remove("on");};document.body.appendChild(el);}
    el.innerHTML='<div class="in">'+h+'</div>';el.classList.add("on");
    clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove("on");},45000);
    var line=(champ?"Gecenin şampiyonu "+champ.n+", "+champ.w+" galibiyetle. ":"")+d.played+" oyun oynandı"+(d.served?", barda "+d.served+" içki hazırlandı":"")+". Herkese iyi geceler.";
    if(speak&&X.say)try{X.say(line);}catch(e){}
    return line;
  };
  var css=document.createElement("style");
  css.textContent="#rcap{position:fixed;inset:0;z-index:120;display:none;place-items:center;background:radial-gradient(70% 60% at 50% 40%,rgba(30,18,10,.82),rgba(6,4,3,.94));cursor:pointer}"+
    "#rcap.on{display:grid;animation:fade .5s ease}"+
    "#rcap .in{width:min(92vw,40rem);padding:2.2rem 2rem 1.6rem;border-radius:1.6rem;text-align:center;background:linear-gradient(180deg,rgba(40,26,14,.92),rgba(16,10,6,.96));box-shadow:inset 0 0 0 1px rgba(222,180,104,.45),0 2rem 4rem -1rem #000}"+
    "#rcap .rc-k{letter-spacing:.42em;text-transform:uppercase;font-size:.8rem;color:#d9b46a;margin-bottom:1.2rem}"+
    "#rcap .rc-champ small{display:block;font-size:.75rem;letter-spacing:.3em;text-transform:uppercase;color:#bfa070}#rcap .rc-champ b{display:block;font-family:var(--serif);font-size:3rem;color:#f3dca4;line-height:1.1;margin:.2rem 0}#rcap .rc-champ span{color:#d9b46a}"+
    "#rcap .rc-row{display:flex;justify-content:center;gap:2.4rem;margin:1.4rem 0 1rem}#rcap .rc-row b{display:block;font-family:var(--serif);font-size:2.2rem;color:#f3dca4}#rcap .rc-row span{font-size:.8rem;color:#bfa070;letter-spacing:.12em}"+
    "#rcap .rc-l{color:#e9dcc4;margin:.6rem 0;font-size:.98rem}#rcap .rc-l b{color:#f3dca4}"+
    "#rcap .rc-t{margin:1rem auto;max-width:26rem;text-align:left}#rcap .rc-t div{display:flex;align-items:center;gap:.8rem;padding:.42rem 0;border-bottom:1px solid rgba(222,180,104,.15)}#rcap .rc-t i{font-style:normal;width:1.6rem;height:1.6rem;border-radius:50%;display:grid;place-items:center;font-size:.8rem;background:rgba(222,180,104,.18);color:#f3dca4}#rcap .rc-t span{flex:1;font-family:var(--serif);font-size:1.15rem;color:#f0e2c8}#rcap .rc-t em{font-style:normal;color:#bfa070;font-size:.85rem}"+
    "#rcap .rc-f{margin-top:1.4rem;font-family:var(--serif);font-style:italic;color:#bfa070}";
  document.head.appendChild(css);
  /* "iyi geceler" (yavaş kapanış) özetle başlasın */
  if(typeof X.slowClose==="function"){var sc=X.slowClose;X.slowClose=function(){var r=sc.apply(this,arguments);try{if(isStage()||!X.role)X.nightRecap(false);}catch(e){}return r;};}

  /* ---------- 5) barmen: bağlam + geri al ---------- */
  var undoSnap=null;
  function snap(){
    var S=X.S,a=au();
    return {at:Date.now(),vol:a?Math.round(a.volume*100):null,playing:!!(S.juke&&S.juke.playing),src:S.juke&&S.juke.src,
      fire:!!(X.fireIsOn&&X.fireIsOn()),plugs:(X.tapoList?X.tapoList():[]).map(function(p){return p&&typeof p.on==="boolean"?p.on:null;})};
  }
  X.aiState=X.aiState||[];X.aiSys=X.aiSys||[];X.aiExt=X.aiExt||{};X.preCmds=X.preCmds||[];
  X.aiState.push(function(s){
    var d=recapData();
    s.guests_tonight=d.gs.map(function(n){var r=X.memOf?X.memOf(n):null,dk=r&&r.d||{},top=Object.keys(dk).sort(function(a,b){return dk[b]-dk[a];})[0]||null;
      return {name:n,wins_tonight:(d.rank.filter(function(x){return x.n===n;})[0]||{}).w||0,chips:X.chips?X.chips(n):null,visits:r&&r.v||1,favorite_drink:top,notes:r&&r.notes||[]};});
    s.games_played_tonight=d.played;s.most_played=d.topGame||null;
  });
  X.aiSys.push(function(){return "- undo: reverts the effect of the previous voice command (volume, music, fireplace, plugs). Use when the user says 'geri al', 'vazgeç', 'eski haline getir'.\n- recap: shows the night summary card (who won, games, drinks). Use for 'gecenin özeti', 'kim kazandı bu gece'.";});
  function undo(){
    var u=undoSnap;if(!u||Date.now()-u.at>15*60e3)return "Geri alınacak bir şey yok.";
    var S=X.S,cur=snap();
    if(u.vol!=null&&cur.vol!==u.vol&&X.setVol)X.setVol(u.vol);
    if(cur.playing!==u.playing&&X.jukeToggle)X.jukeToggle();
    if(cur.fire!==u.fire){if(u.fire&&X.fire)X.fire();else if(!u.fire&&X.fireOff)X.fireOff();}
    (u.plugs||[]).forEach(function(on,i){if(on!==null&&cur.plugs[i]!==null&&cur.plugs[i]!==on&&X.tapoSlot)X.tapoSlot(i,on);});
    undoSnap=null;return "Geri aldım.";
  }
  X.aiExt.undo=function(){var m=undo();if(X.toast)X.toast(m);};
  /* her komuttan önceki durum saklanır; "geri al" barmene sorulmadan hemen uygulanır */
  var ac=X.aiCommand;if(ac)X.aiCommand=function(t){var c=X.voiceClean?X.voiceClean(t):String(t||"").toLocaleLowerCase("tr");if(/^(geri al|eski haline|son komutu)/.test(c)){var m=undo(),v=document.getElementById("vstatus");if(v)v.textContent=m;if(X.toast)X.toast(m);return true;}undoSnap=snap();return ac.apply(this,arguments);};
  X.aiExt.recap=function(){X.nightRecap(true);};
  X.preCmds.push(function(t){
    if(/^(geri al|geri alır mısın|eski haline (getir|döndür)|son komutu (iptal|geri al))/.test(t))return undo();
    if(/gecenin özeti|gece özeti|bu gece kim kazandı|kim kazandı bu gece/.test(t)){X.nightRecap(true);return "Gecenin özeti ekranda.";}
    return "";
  });
})();
