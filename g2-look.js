/* Kafkas Lounge Bar — Kumarhane görünümü: gerçek dokular (CC0, Poly Haven), deri kol dayama, spot ışığı,
   salon ışıkları, pirinç düğmeler, kalın fişler, basılı masa, gerçek kart desenleri (CC0, Dmitry Fomin). */
(function(){
"use strict";
var X=window.KLBX;if(!X||!X.g2||!X.g2.cz)return;
var T="casino/tex/";
var css=document.createElement("style");css.id="g2look";css.textContent=[
/* salon: koyu kadife, uzakta sıcak ışık hareleri */
"body.g2casino .gameov{background:radial-gradient(1.6rem 1.6rem at 8% 14%,rgba(255,205,120,.55),transparent),radial-gradient(2.4rem 2.4rem at 17% 9%,rgba(255,170,80,.35),transparent),radial-gradient(1.2rem 1.2rem at 27% 16%,rgba(255,230,170,.5),transparent),radial-gradient(3rem 3rem at 84% 10%,rgba(255,180,90,.32),transparent),radial-gradient(1.5rem 1.5rem at 92% 19%,rgba(255,215,140,.5),transparent),radial-gradient(2rem 2rem at 73% 6%,rgba(255,120,90,.25),transparent),radial-gradient(4rem 3rem at 5% 88%,rgba(200,40,60,.22),transparent),radial-gradient(4rem 3rem at 96% 85%,rgba(200,40,60,.2),transparent),radial-gradient(120% 70% at 50% 0%,rgba(255,190,110,.16),transparent 60%),linear-gradient(rgba(8,3,4,.78),rgba(2,1,1,.93)),url("+T+"velvet.webp) 0 0/320px #12060a}",
"body.g2casino .gameov .ghead h2,body.g2casino .gameov .gtitle{text-shadow:0 0 1.2rem rgba(255,200,110,.45)}",
/* masa: çuha + deri kol dayama + spot ışığı */
".g2felt{border:1.15rem solid transparent;border-radius:2.4rem;padding:1.1rem 1rem;background:radial-gradient(70% 55% at 50% 28%,rgba(255,250,225,.20),rgba(255,250,225,.05) 55%,transparent 75%) padding-box,radial-gradient(120% 100% at 50% 40%,transparent 50%,rgba(0,0,0,.55) 100%) padding-box,url("+T+"felt.webp) 0 0/360px padding-box,linear-gradient(180deg,rgba(255,235,210,.22),rgba(0,0,0,.05) 35%,rgba(0,0,0,.55)) border-box,url("+T+"leather.webp) 0 0/260px border-box,#16502f;box-shadow:inset 0 0 0 1.5px rgba(214,178,105,.75),inset 0 .9rem 1.6rem -.4rem rgba(0,0,0,.65),0 0 0 1px #000,0 1.8rem 3.5rem -1rem #000,0 0 6rem -1rem rgba(255,190,110,.12)}",
".g2felt::before{content:'';position:absolute;inset:-1.15rem;border-radius:2.4rem;pointer-events:none;background:none;mix-blend-mode:normal;box-shadow:inset 0 .18rem .15rem rgba(255,240,220,.22),inset 0 -.3rem .6rem rgba(0,0,0,.7),inset 0 0 0 1px rgba(0,0,0,.9)}",
".g2felt::after{content:'';position:absolute;inset:-.6rem;border-radius:1.85rem;pointer-events:none;border:1.5px dashed rgba(236,206,150,.30)}",
"html.lite .g2felt::before{display:block}",
/* kurpiyer: pirinç isimlik */
".crp{padding:.35rem .7rem .35rem .4rem;border-radius:999px;background:linear-gradient(180deg,rgba(0,0,0,.42),rgba(0,0,0,.18));box-shadow:inset 0 0 0 1px rgba(214,178,105,.35);width:fit-content;max-width:100%;margin-left:auto;margin-right:auto}",
".crp .av{background:radial-gradient(circle at 35% 30%,#f9e7b5,#c99a45 45%,#6b4815);color:#2a1806;border:0;box-shadow:0 .15rem .4rem rgba(0,0,0,.6),inset 0 1px 1px rgba(255,255,255,.6)}",
".crp .tx{font-size:1.18rem}",
/* düğmeler: pirinç çerçeveli lake */
"body.g2casino .g2felt .b:not([data-sp]){background:linear-gradient(180deg,#3d2a18,#1d130a 60%,#120b05);border:1px solid #b8914a;color:#f5e6c2;text-shadow:0 1px 1px #000;box-shadow:inset 0 1px 0 rgba(255,230,180,.25),0 .2rem .45rem rgba(0,0,0,.55);border-radius:.7rem}",
"body.g2casino .g2felt .b:not([data-sp]):hover{border-color:#f3d9a0}",
"body.g2casino .g2felt .b.primary{background:linear-gradient(180deg,#fff0c2,#e8c172 40%,#b88a35 75%,#8a6322);color:#2a1806;border-color:#fff3cf;text-shadow:0 1px 0 rgba(255,255,255,.5);box-shadow:inset 0 1px 0 #fff,0 .25rem .6rem rgba(0,0,0,.6),0 0 1.2rem -.2rem rgba(243,217,160,.55)}",
"body.g2casino .g2felt .b.ok{background:linear-gradient(180deg,#2f9b5c,#17663a 60%,#0c3f23);border-color:#9fe0b5;color:#fff}",
"body.g2casino .g2felt .b.ox{background:linear-gradient(180deg,#c43a47,#8a1722 60%,#560b13);border-color:#ffb3ba;color:#fff}",
/* fişler: kalın, kenar şeritli, ortası basılı */
".cz{background:radial-gradient(circle,transparent 0 56%,rgba(0,0,0,.22) 57% 59%,transparent 60%),repeating-conic-gradient(from 7.5deg,#f6f1e6 0 15deg,var(--c) 15deg 45deg),var(--c);box-shadow:0 .1rem 0 rgba(0,0,0,.6),0 .19rem 0 color-mix(in srgb,var(--c) 55%,#000),0 .26rem 0 rgba(0,0,0,.55),0 .45rem .7rem rgba(0,0,0,.45),inset 0 0 0 .12rem rgba(0,0,0,.28)}",
".cz::before{content:'';position:absolute;inset:21%;border-radius:50%;background:radial-gradient(circle at 35% 28%,rgba(255,255,255,.45),transparent 55%),var(--c);border:1.5px dashed rgba(255,255,255,.75);box-shadow:inset 0 0 .3rem rgba(0,0,0,.35)}",
".cz::after{content:'';position:absolute;inset:0;border-radius:50%;background:linear-gradient(140deg,rgba(255,255,255,.35),transparent 40%,transparent 65%,rgba(0,0,0,.25));pointer-events:none}",
".cz b{font-family:Georgia,serif;font-weight:900;text-shadow:0 1px 1px rgba(0,0,0,.8)}",
".stk .cz.s::before{inset:24%}",
".rack{padding:.45rem .6rem;border-radius:1rem;background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,.2));box-shadow:inset 0 .2rem .5rem rgba(0,0,0,.6),inset 0 0 0 1px rgba(214,178,105,.3);width:fit-content;max-width:100%;margin-left:auto;margin-right:auto;flex-wrap:nowrap;gap:.25rem}.rack button{padding:.1rem}",
"@media (max-width:1400px) and (orientation:landscape){.rlay .rack .cz{width:2.3rem;height:2.3rem;font-size:.7rem}}",
/* oyuncu koltukları: deri plaket */
".seat2,.bjs,.pkst{background:linear-gradient(180deg,rgba(0,0,0,.18),rgba(0,0,0,.42)),url("+T+"leather.webp) 0 0/200px;border-color:rgba(214,178,105,.45);box-shadow:inset 0 1px 0 rgba(255,235,200,.15),0 .3rem .7rem rgba(0,0,0,.45)}",
".bjs,.pkst{background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.28));border:1.5px solid rgba(236,206,150,.38);box-shadow:inset 0 0 1.4rem rgba(0,0,0,.25)}",
".seat2.on,.bjs.act,.pkst.act{border-color:#f3d9a0;box-shadow:0 0 0 1px #f3d9a0,0 0 1.6rem -.2rem rgba(243,217,160,.75)}",
/* rulet tahtası: çuhaya basılmış */
".rbd{gap:0;border:2px solid rgba(250,236,205,.8);background:transparent;box-shadow:0 .4rem 1rem rgba(0,0,0,.25)}",
".rbd button{border:1px solid rgba(250,236,205,.72);border-radius:0;font-family:Georgia,serif;font-size:1.05rem;text-shadow:0 1px 1px rgba(0,0,0,.6);background:transparent}",
".rbd .r{background:linear-gradient(180deg,#cf2433,#9a111e)}.rbd .b{background:linear-gradient(180deg,#262626,#050505)}.rbd .g{background:linear-gradient(180deg,#1e9a57,#0f5c33)}",
".rbd .o{background:transparent;font-family:Georgia,serif;font-style:italic;font-size:.82rem;color:#fff6df}",
"@media (orientation:portrait){.rbd .r,.rbd .b{background:radial-gradient(ellipse 1.35rem .95rem at 50% 50%,var(--rc) 0 96%,transparent 100%)}.rbd .r{--rc:#c41f2d}.rbd .b{--rc:#0d0d0d}.rbd .g{background:radial-gradient(ellipse 1.35rem .95rem at 50% 50%,#1e9a57 0 96%,transparent 100%)}.rbd{background:rgba(0,0,0,.06)}}",
"@media (orientation:landscape) and (min-width:800px){#rboard{transform:perspective(1200px) rotateX(13deg);transform-origin:50% 100%}}",
".rwheel{filter:drop-shadow(0 1.2rem 1.4rem rgba(0,0,0,.6))}",
".rhist i.r{background:linear-gradient(180deg,#d02535,#8a0f1b)}.rhist i.b{background:linear-gradient(180deg,#2a2a2a,#050505)}.rhist i.g{background:linear-gradient(180deg,#22a35d,#0d5530)}",
/* ortak bahis tahtası (zar, çark, hi-lo) */
".bbd{gap:0;border:2px solid rgba(250,236,205,.75)}.bbd button{border-radius:0;border:1px solid rgba(250,236,205,.6);background:transparent;font-family:Georgia,serif}",
".bbd button.big{background:linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.25))}",
/* zar: kırmızı şeffaf kumarhane zarı, beyaz noktalı */
".die{background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.55),transparent 35%),linear-gradient(145deg,#e0303d,#a3101d 55%,#6a0710);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25),inset 0 -.3rem .5rem rgba(0,0,0,.35),0 .5rem .9rem rgba(0,0,0,.55)}",
".die i{background:radial-gradient(circle at 40% 35%,#fff,#dcdcdc 60%,#9a9a9a)!important}",
".dcup .lid{background:linear-gradient(90deg,rgba(0,0,0,.35),transparent 30%,transparent 70%,rgba(0,0,0,.45)),url("+T+"leather.webp) 0 0/180px #3a1d0e!important;box-shadow:inset 0 .4rem .6rem rgba(255,230,200,.18),inset 0 -.6rem 1rem rgba(0,0,0,.6),0 1rem 1.6rem rgba(0,0,0,.6)!important}",
/* slot: krom kabin, kadife gövde */
".slot{background:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.55)),url("+T+"velvet.webp) 0 0/260px #4a0c16;box-shadow:inset 0 0 0 .32rem #d8b56a,inset 0 0 0 .5rem #3a0c12,inset 0 0 0 .62rem #f3e2b0,0 1.6rem 3rem -1rem #000,0 0 4rem -1rem rgba(255,190,110,.25)}",
".swin{background:linear-gradient(180deg,#1b1b1b,#050505);box-shadow:inset 0 .5rem 1.2rem #000,0 0 0 .25rem #c7ccd2,0 0 0 .4rem #6b7078,0 0 0 .5rem #e9ecef}",
".sreel{background:linear-gradient(180deg,#bfb6a2,#fffdf6 16%,#fffdf6 84%,#bfb6a2)}",
".sreel::after{background:linear-gradient(180deg,rgba(0,0,0,.55),transparent 24%,transparent 76%,rgba(0,0,0,.55)),linear-gradient(90deg,rgba(0,0,0,.25),transparent 18%,transparent 82%,rgba(0,0,0,.25))}",
/* blackjack: kavisli baskı, bahis halkaları */
".bjarc2{display:block;width:min(100%,27rem);margin:-.5rem auto -.8rem;filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))}",
".bjs .hd.bet{position:relative;min-height:5.6rem}.bjs .hd.bet::before{content:'';position:absolute;left:50%;top:50%;width:4.4rem;height:4.4rem;margin:-2.2rem 0 0 -2.2rem;border:2px solid rgba(243,217,160,.5);border-radius:50%;box-shadow:inset 0 0 0 .35rem rgba(0,0,0,.08),inset 0 0 0 .45rem rgba(243,217,160,.18)}",
".bjs .hd.bet>*{position:relative;z-index:1}",
"@media (orientation:landscape) and (max-height:760px){.bjarc2{width:19rem;margin:-.9rem auto -1.1rem}.bjd #bjdl{min-height:4.8rem!important}}",
/* gerçek kart desenleri */
".pk.im{background:#fff var(--cu) var(--cx) var(--cy)/1300% 400% no-repeat;color:transparent}.pk.im>*{display:none}",
".pk{box-shadow:0 .08rem .1rem rgba(0,0,0,.4),0 .45rem 1rem rgba(0,0,0,.5)}",
".pk.bk{background:radial-gradient(circle at 50% 50%,#f3d9a0 0 .5rem,transparent .55rem),repeating-linear-gradient(45deg,#7d1422 0 .25rem,#5b0d18 .25rem .5rem),repeating-linear-gradient(-45deg,rgba(255,220,160,.12) 0 .25rem,transparent .25rem .5rem);background-blend-mode:normal;border:.24rem solid #fbf7ee;box-shadow:inset 0 0 0 .14rem #c9a25a,inset 0 0 0 .3rem #5b0d18,0 .45rem 1rem rgba(0,0,0,.55)}"
]
.concat((function(){var o=[],R=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],S=["S","H","D","C"];S.forEach(function(su,r){R.forEach(function(rk,c){o.push(".pk.k-"+rk+su+"{--cx:"+(c/12*100).toFixed(4)+"%;--cy:"+(r/3*100).toFixed(4)+"%}");});});return o;})())
.join("\n");document.head.appendChild(css);
document.documentElement.style.setProperty("--cu","url(casino/cards/deck.webp)");
/* deste yüklenince gerçek kartlara geç; yüklenemezse çizim kartlar kalır */
var dk=new Image();dk.onload=function(){X.g2.cz.deckOK=true;};dk.src="casino/cards/deck.webp";
})();
