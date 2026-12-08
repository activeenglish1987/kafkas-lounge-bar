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
".g2felt{border:1.15rem solid transparent;border-radius:2.4rem;padding:1.1rem 1rem;background:radial-gradient(70% 55% at 50% 28%,rgba(255,250,225,.20),rgba(255,250,225,.05) 55%,transparent 75%) padding-box,radial-gradient(120% 100% at 50% 40%,transparent 50%,rgba(0,0,0,.55) 100%) padding-box,url("+T+"felt3.webp) 0 0/360px padding-box,linear-gradient(180deg,rgba(255,235,210,.22),rgba(0,0,0,.05) 35%,rgba(0,0,0,.55)) border-box,url("+T+"leather.webp) 0 0/260px border-box,#1d3557;box-shadow:inset 0 0 0 1.5px rgba(214,178,105,.75),inset 0 .9rem 1.6rem -.4rem rgba(0,0,0,.65),0 0 0 1px #000,0 1.8rem 3.5rem -1rem #000,0 0 6rem -1rem rgba(255,190,110,.12)}",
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
".cz{background:center/100% 100% no-repeat;border-radius:0;box-shadow:none;filter:drop-shadow(0 .18rem .16rem rgba(0,0,0,.6))}",
".cz::before,.cz::after{display:none}",
".cz.v5{background-image:url(casino/chips/5.webp)}.cz.v10{background-image:url(casino/chips/10.webp)}.cz.v20{background-image:url(casino/chips/20.webp)}.cz.v50{background-image:url(casino/chips/50.webp)}.cz.v100{background-image:url(casino/chips/100.webp)}.cz.v250{background-image:url(casino/chips/250.webp)}.cz.v500{background-image:url(casino/chips/500.webp)}.cz.v1000{background-image:url(casino/chips/1000.webp)}",
".cz b{position:absolute;left:50%;top:47.9%;transform:translate(-50%,-50%);color:color-mix(in srgb,var(--c) 80%,#000);font-family:Georgia,serif;font-weight:900;font-size:.82em;letter-spacing:-.02em;text-shadow:0 1px 0 rgba(255,255,255,.6)}.cz.v1000 b{color:#7a0c14}",
".stk .cz.s{filter:drop-shadow(0 .08rem .06rem rgba(0,0,0,.55))}.stk{height:2.3rem}",
".rack{padding:.45rem .6rem;border-radius:1rem;background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,.2));box-shadow:inset 0 .2rem .5rem rgba(0,0,0,.6),inset 0 0 0 1px rgba(214,178,105,.3);width:fit-content;max-width:100%;margin-left:auto;margin-right:auto;flex-wrap:nowrap;gap:.25rem}.rack button{padding:.1rem}",
/* canlı kurpiyer bandı */
".g2live{position:relative;border-radius:2.4rem;box-shadow:0 1.4rem 3rem -1rem #000}",
".dlr{position:relative;overflow:hidden;border-radius:2.2rem 2.2rem 0 0;aspect-ratio:16/9;max-height:44vh;width:100%;background:#0b0705 url(casino/dealer/r_idle.jpg) center 30%/cover no-repeat}",
".dlr .dv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%;opacity:0;transition:opacity .6s}.dlr .dv.on{opacity:1}",
".dlr .dfade{position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(180deg,rgba(6,26,15,0),rgba(6,26,15,.92));pointer-events:none}",
".dlr .onair{position:absolute;left:1rem;top:.9rem;display:flex;align-items:center;gap:.5rem;padding:.32rem .8rem;border-radius:.45rem;background:rgba(0,0,0,.58);color:#fff;font:600 .72rem Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;pointer-events:none}.dlr .onair i{width:.55rem;height:.55rem;border-radius:50%;background:#ff3347;box-shadow:0 0 .5rem #ff3347}",
".dlr .crp{position:absolute;left:50%;bottom:.9rem;transform:translateX(-50%);margin:0;z-index:2;background:rgba(0,0,0,.66);max-width:calc(100% - 2rem)}",
".g2live .g2felt{border-top-width:0;border-radius:0 0 2.4rem 2.4rem}.g2live .g2felt::before{top:0;border-radius:0 0 2.4rem 2.4rem}.g2live .g2felt::after{top:0;border-top:0;border-radius:0 0 1.85rem 1.85rem}",
"@media (orientation:landscape){.g2live{display:grid;grid-template-columns:minmax(0,31%) minmax(0,1fr)}.dlr{aspect-ratio:auto;height:auto;min-height:100%;max-height:none;border-radius:2.2rem 0 0 2.2rem;background-position:50% 20%}.dlr .dv{object-position:50% 20%}.dlr .dfade{top:0;bottom:0;left:auto;right:0;width:22%;height:auto;background:linear-gradient(90deg,rgba(6,26,15,0),rgba(6,26,15,.85))}.dlr .crp{bottom:1.1rem;width:calc(100% - 1.6rem);max-width:none}.dlr .crp .tx{font-size:1.02rem}.g2live .g2felt{border-top-width:1.15rem;border-left-width:0;border-radius:0 2.4rem 2.4rem 0}.g2live .g2felt::before{top:-1.15rem;left:0;border-radius:0 2.4rem 2.4rem 0}.g2live .g2felt::after{top:-.6rem;left:0;border-top:1.5px dashed rgba(236,206,150,.3);border-left:0;border-radius:0 1.85rem 1.85rem 0}}",
"@media (orientation:landscape) and (max-height:900px){.bjd{min-height:5.4rem}.bjss{padding-bottom:1.4rem}.bjss .bjs .hd{min-height:5.2rem}.bjss .bjs .pk{width:2.9rem;height:4.1rem;margin-left:-1.9rem}.bjarc2{width:17rem;margin:-1rem auto -1.2rem}.g2live{grid-template-columns:minmax(0,27%) minmax(0,1fr)}.g2felt:has(>.btl)>.crp{margin:0 0 .4rem;min-height:0;padding:.2rem .6rem .2rem .3rem}.g2felt:has(>.btl)>.crp .av{flex-basis:2rem;height:2rem}.g2felt:has(>.btl)>.crp .tx{font-size:1rem}.btl .seats2,#sseats .seats2{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.3rem;margin:0}.btl .seat2,#sseats .seat2{min-width:0;padding:.2rem .3rem}.btl .rack .cz,#srack .rack .cz{width:2.3rem;height:2.3rem;font-size:.68rem}.btl .rack,#srack .rack{margin:.3rem auto;padding:.25rem .4rem;gap:.1rem}.btl .bbd button{min-height:2.4rem;padding:.15rem 0;min-width:0;overflow:hidden}.btl .g2ctl,#gbody:has(>#slot)>.g2ctl{gap:.35rem;margin:.35rem 0 0}.btl .g2ctl .b,#gbody:has(>#slot)>.g2ctl .b{min-height:2.3rem;padding:.3rem .75rem;font-size:.82rem}#gbody:has(>#slot){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,19rem);column-gap:1rem;align-items:start}#gbody:has(>#slot)>#slot{grid-column:1;grid-row:1/span 3;margin:0}#gbody:has(>#slot)>*{grid-column:2}#sseats .seats2{grid-template-columns:repeat(2,minmax(0,1fr))}#srack .rack{flex-wrap:wrap;justify-content:center;width:auto}#pkt{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:.7rem;row-gap:.15rem;align-items:center}#pkt>*{grid-column:1}#pkt>#pkc{grid-column:2;grid-row:1/span 3;margin:0;flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:.35rem;width:9.5rem}#pkc .b{min-height:2.3rem;padding:.3rem .6rem;font-size:.8rem;white-space:nowrap}#pkt .pkbd{padding:.3rem .4rem .25rem;gap:.2rem}#pkt .pkboard{min-height:4.4rem}#pkt .pkboard .pk,#pkt .pkboard .pkslot{width:3.1rem;height:4.4rem}.pks .pkst{padding:.1rem .2rem .2rem}#pkt .pks .hc{min-height:0;margin:.1rem 0 0}#pkt .pks .hc .pk{width:2.3rem;height:3.2rem}#pkt .pks .pkst{display:grid;grid-template-columns:auto auto;justify-content:center;align-content:start;align-items:center;column-gap:.35rem}#pkt .pks .pkst>.hc,#pkt .pks .pkst>.nm,#pkt .pks .pkst>.mn{grid-column:1/-1;justify-self:center}#pkt .pks .pkst>.sx,#pkt .pks .pkst>.bb{white-space:nowrap;font-size:.72rem}#pkt .pks .pkst>.bb .cz{width:1.3rem;height:1.3rem}#pkt .pkboard .pk,#pkt .pkboard .pkslot{width:3rem;height:4.2rem}#pkt .pkboard{min-height:4.2rem}#pkt .pks .hc .pk .ce{font-size:1.3rem}#pkt .pks .pkst .mn,#pkt .pks .pkst .sx,#pkt .pks .pkst .bb{line-height:1.15;margin-top:0}.rlay{grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);grid-template-areas:'wh bd' 'wh ct' 'hi ct' 'rk st' 'rs st';column-gap:1rem;row-gap:.35rem;align-items:start}.rlay .rtop,.rlay .rside,.rlay .rmain{display:contents}.rlay .rwheel{grid-area:wh;width:min(100%,44vh);justify-self:center}.rlay #rres{grid-area:rs;min-height:0;font-size:1.4rem}.rlay #rhist{grid-area:hi;justify-self:center}.rlay #rrack{grid-area:rk;justify-self:center}.rlay #rrack .rack{display:grid;grid-template-columns:repeat(4,auto);gap:.2rem .3rem;padding:.35rem .5rem;margin:0}.rlay .rmain>.g2ctl{gap:.35rem}.rlay .rmain>.g2ctl .b{min-height:2.3rem;padding:.3rem .8rem;font-size:.82rem}.rlay #rboard{grid-area:bd}.rlay .rmain>.g2ctl{grid-area:ct;margin:.2rem 0}.rlay #rseats{grid-area:st}.rlay #rseats .seats2{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.35rem;margin:0}.rlay #rseats .seat2{min-width:0;padding:.25rem .3rem}#bjt{gap:.35rem;display:grid!important;grid-template-columns:minmax(0,1fr) auto;column-gap:.8rem;align-items:start}#bjt>*{grid-column:1}#bjt>.bjd{grid-row:1}#bjt>svg{grid-row:2}#bjt>.bjss{grid-row:3}#bjt>#bjrack{grid-column:2;grid-row:1/span 2;margin:0;padding:.35rem;gap:.25rem .15rem;display:grid;grid-template-columns:repeat(2,auto);justify-self:end}#bjrack .cz{width:2.3rem;height:2.3rem;font-size:.68rem}#bjt>#bjc{grid-column:2;grid-row:3;margin:0;flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:.35rem;width:9.5rem}#bjc .b{min-height:2.3rem;padding:.3rem .75rem;font-size:.8rem;white-space:nowrap}#bjc .b.lg{font-size:.9rem}.bjss .bjs{transform:translateY(calc(var(--dy,0rem)*.4))}#bjt .bjd .pk{width:3.5rem;height:5rem}#bjt .bjd .pk .ce{font-size:2rem}.bjd{min-height:5.2rem}.bjd .lb{display:none}.g2live .g2felt{padding:.7rem .8rem}}",
/* rulet yerleşimi: çark + yan bilgi, altta tahta */
".rtop{display:grid;grid-template-columns:minmax(0,46%) minmax(0,1fr);gap:.8rem;align-items:center}.rtop .rwheel{width:100%;max-width:26rem}.rside{min-width:0}.rside .seats2{margin:.4rem 0}.rside .rack{flex-wrap:wrap;justify-content:center}",
"@media (orientation:landscape) and (min-width:800px){.rtop{grid-template-columns:1fr;justify-items:center}.rtop .rwheel{width:min(100%,40vh)}}",
".rres:empty{min-height:0}",
".rhist i{padding:0!important;min-height:0!important;min-width:0!important;border-radius:50%!important;line-height:1!important;box-shadow:none;font-family:Inter,sans-serif!important}",
"@media (orientation:portrait){.rbd button{min-height:1.62rem;font-size:.95rem}.rbd .stk{width:1.45rem;height:1.6rem}.rbd .stk .cz.s{width:1.45rem;height:1.45rem}.rbd .stk em{top:50%;left:100%;transform:translate(.15rem,-50%)}.rside .rack{flex-wrap:nowrap;gap:.1rem;padding:.3rem .35rem}.rside .rack .cz{width:2.05rem;height:2.05rem;font-size:.62rem}.rside .seats2 .seat2{min-width:4.6rem;padding:.3rem .5rem}.rbd button .lx{inset:auto;right:.35rem;top:50%;transform:translateY(-50%);font-size:.72rem}}",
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
/* blackjack: koltuklar gerçek masadaki gibi yay üstünde; kutu yok, basılı halka + isimlik */
".bjss{display:flex!important;justify-content:center;align-items:flex-start;gap:.3rem;flex-wrap:nowrap;padding:0 0 2.6rem;margin-top:.2rem}",
".bjss .bjs{flex:1 1 0;min-width:0;max-width:11.5rem;min-height:0;background:none!important;border:0!important;box-shadow:none!important;outline:0!important;padding:0;display:flex;flex-direction:column;align-items:center;transform:translateY(var(--dy,0));transition:transform .3s}",
".bjss .bjs .hd{order:1;margin:0;min-height:6.2rem;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;width:100%}",
".bjss .bjs .nm{order:2;margin-top:.35rem;padding:.12rem .75rem;border-radius:.45rem;font-size:1rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.55)),url(casino/tex/leather.webp) 0 0/160px;box-shadow:inset 0 0 0 1px rgba(214,178,105,.55),0 .2rem .4rem rgba(0,0,0,.5)}",
".bjss .bjs .mn{order:3;margin-top:.15rem;font-size:.72rem;color:#f1dfae;text-shadow:0 1px 2px #000}",
".bjss .bjs.act .nm{background:linear-gradient(180deg,#fff0c2,#d9ad5c 55%,#9a7029);color:#2a1806;text-shadow:none;box-shadow:0 0 1.2rem rgba(243,217,160,.75)}",
".bjss .bjs.act .hd{filter:drop-shadow(0 0 .9rem rgba(255,228,160,.55))}",
".bjss .bjs.sel .hd.bet::before{border-style:dashed;border-color:#f3d9a0;box-shadow:0 0 1rem rgba(243,217,160,.5)}",
".bjss .bjs .hd.bet::before{width:4.6rem;height:4.6rem;margin:-2.3rem 0 0 -2.3rem;top:55%}",
".bjss .bjs .hd>div{display:block;text-align:center;white-space:nowrap}.bjss .bjs .hd>div>div{white-space:normal}",
".bjss .bjs .pk{width:3.3rem;height:4.7rem;margin-left:-2.15rem}.bjss .bjs .pk:first-child{margin-left:0}",
".bjss .bjs .hd .tt{margin-top:.3rem}",
".bjss .bjs .rs{font-size:1rem;white-space:nowrap;text-shadow:0 1px 3px #000}",
".bjss .bjs .hd.sp{flex-direction:row;gap:.3rem;align-items:flex-end}",
"#bjt .shoe{display:none}",
/* poker: kutusuz koltuk, isimlik */
".pks .pkst{display:flex;flex-direction:column;align-items:center;background:none!important;border:0!important;box-shadow:none!important;padding:.25rem .2rem .55rem}",
".pks .pkst .hc{order:1}.pks .pkst .nm{order:2;margin-top:.2rem;padding:.1rem .7rem;border-radius:.45rem;max-width:100%;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.55)),url(casino/tex/leather.webp) 0 0/160px;box-shadow:inset 0 0 0 1px rgba(214,178,105,.55),0 .2rem .4rem rgba(0,0,0,.5)}.pks .pkst .mn{order:3;margin-top:.1rem;text-shadow:0 1px 2px #000}.pks .pkst .sx{order:4}.pks .pkst .bb{order:5}",
".pks .pkst.act .nm{background:linear-gradient(180deg,#fff0c2,#d9ad5c 55%,#9a7029);color:#2a1806;box-shadow:0 0 1.2rem rgba(243,217,160,.75)}.pks .pkst.act .hc{filter:drop-shadow(0 0 .8rem rgba(255,228,160,.55))}",
".pks .pkst.won .nm{background:linear-gradient(180deg,#bff5cf,#4fb377 55%,#226b40);color:#062512;box-shadow:0 0 1.2rem rgba(95,179,122,.8)}",
".pks .pkst .rl{top:.1rem;right:.4rem}.pks .pkst .eq{top:.1rem;left:.4rem}.pks .pkst .tb{bottom:.1rem;left:20%;right:20%}",
".bjss .bjs .hd.bet .stk{position:absolute!important;left:50%!important;top:55%!important;transform:translate(-50%,-62%)!important;margin:0!important;width:2.7rem;height:3rem}.bjss .bjs .hd.bet .stk .cz.s{width:2.7rem;height:2.7rem}.bjss .bjs .hd.bet .stk em{top:auto;bottom:-1.5rem;font-size:.7rem}",
".bjss .bjs .hd.bet>span:not(.stk){display:none}#bjdv:empty{display:none!important}",
".bjd{min-height:6.6rem}.bjd #bjdl .pk{margin-left:-1.6rem}.bjd #bjdl .pk:first-child{margin-left:0}",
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
