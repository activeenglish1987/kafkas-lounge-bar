/* Kafkas Lounge Bar — bar menüsü: barın gerçek şişelerinden kokteyller, stok, siparişler, adım adım tarif.
   Görev paylaşımı: TV = sahne (vitrin, "hazır" anonsu, barda ne hazırlandığı), tablet = bar konsolu (sipariş sırası, stok, tarif),
   misafir telefonları = sipariş + "bana öner". İki ekran "menu" kaydıyla eşitlenir. */
(function(){
"use strict";
var X=window.KLBX;if(!X||!X.$||!X.S)return;
var $=X.$,$$=X.$$,mk=X.mk,esc=X.esc,load=X.load,save=X.save,toast=X.toast,modal=X.modal,closeM=X.closeM,say=X.say;
function sfx(n){if(X.sfx)X.sfx(n);}
var B=window.KLBTapo,APP=!!(B&&B.version),TV=X.role==="tv";

/* ================= barın şişeleri ================= */
/* k: tür · col: renk (kokteyl rengi buradan karışır) · a: sesli komutta anılma biçimleri · img: Wikimedia Commons fotoğrafı */
var INV=[
 {id:"jd",n:"Jack Daniel's Old No.7",k:"Tennessee viskisi",col:"#9a5a22",a:["jack daniels","jack","cek","ceki","jd","old no 7"],img:"b_jd"},
 {id:"jdh",n:"Jack Daniel's Tennessee Honey",k:"Ballı viski likörü",col:"#d39a2c",a:["honey","tennessee honey","balli jack","balli viski"],img:"b_jdh"},
 {id:"dimple",n:"Dimple Golden Selection",k:"Harman İskoç viskisi",col:"#b97d2e",a:["dimple","dimpil","iskoc"],img:"b_dimple"},
 {id:"pike",n:"Pike Creek 10",k:"Kanada viskisi · rom fıçısı",col:"#a2551f",a:["pike creek","pike","payk"]},
 {id:"jager",n:"Jägermeister",k:"Bitkisel likör",col:"#4a2a12",a:["jagermeister","jager","yeger","yegermayster","yagermeister"],img:"b_jager"},
 {id:"tanq",n:"Tanqueray No. Ten",k:"Narenciyeli gin",col:"#e8f1ea",a:["tanqueray","tankeray","gin","cin"],img:"b_tanq"},
 {id:"raki",n:"Sarı Zeybek",k:"Rakı",col:"#f3efe2",a:["sari zeybek","zeybek","raki"]},
 {id:"jpred",n:"J.P. Chenet Cabernet-Syrah",k:"Kırmızı şarap · dolgun, meyvemsi",col:"#6d1222",a:["chenet kirmizi","jp chenet kirmizi","cabernet","syrah","kirmizi sarap"],img:"b_jp"},
 {id:"kayra",n:"Kayra Allure Kalecik Karası",k:"Kırmızı şarap · hafif gövdeli",col:"#7a1a2a",a:["kayra","kalecik","kalecik karasi","allure"]},
 {id:"jpwhite",n:"J.P. Chenet Sauvignon Blanc",k:"Beyaz şarap · canlı, meyvemsi",col:"#efe2a0",a:["chenet beyaz","sauvignon","jp chenet beyaz"]},
 {id:"miracle",n:"El Miracle",k:"Beyaz şarap · Valencia",col:"#f1e4a6",a:["el miracle","miracle","mirakl"],img:"b_miracle"},
 {id:"rose",n:"Casal Mendes Rosé",k:"Roze şarap",col:"#ec9aa2",a:["casal mendes","roze","rose"]},
 {id:"brut",n:"Köpüklü şarap (brut)",k:"Köpüklü",col:"#ecd88e",a:["kopuklu","brut","sampanya","kopuklu sarap"]},
 {id:"pell",n:"S.Pellegrino",k:"Maden suyu",col:"#e8f2f0",mix:1,a:["pellegrino","san pellegrino","maden suyu","soda"],img:"b_pell"},
 {id:"soda",n:"Uludağ Soda Limon",k:"Limonlu maden suyu",col:"#eef4cf",mix:1,a:["uludag","soda limon","limonlu soda","uludag soda"]},
 {id:"tonic",n:"Tonik",k:"Tonik su",col:"#eef3f6",mix:1,a:["tonik","tonic","schweppes"]},
 {id:"salgam",n:"Şalgam suyu",k:"Adana usulü",col:"#7a1036",a:["salgam","salgam suyu"]},
 {id:"nane",n:"Rioba Nane",k:"Şurup",col:"#2fa84f",syr:1,a:["nane","nane surubu","mint"]},
 {id:"lime",n:"Rioba Misket Limonu",k:"Şurup",col:"#a8d43a",syr:1,a:["misket limonu","misket","lime","limon surubu"]},
 {id:"choc",n:"Rioba Çikolata",k:"Şurup",col:"#4a2614",syr:1,a:["cikolata","cikolata surubu"]},
 {id:"peach",n:"Fo Şeftali",k:"Şurup",col:"#f3a253",syr:1,a:["seftali","seftali surubu","peach"]},
 {id:"rasp",n:"Fo Ahududu",k:"Şurup",col:"#c5214a",syr:1,a:["ahududu","frambuaz","ahududu surubu"]},
 {id:"kahve",n:"Çekirdek kahve",k:"Siemens EQ makinede taze çekilir",col:"#3b2416",a:["kahve","cekirdek","espresso"]},
 {id:"sut",n:"Süt",k:"Makinenin süt sistemi",col:"#f3ede2",a:["sut"]},
 {id:"sotb",n:"Fo Sex on the Beach",k:"Kokteyl karışımı (alkolsüz)",col:"#f2683a",syr:1,a:["sex on the beach","seks on di bic","sotb"]}
];
var IV={};INV.forEach(function(v){IV[v.id]=v;});

/* ================= menü ================= */
var CATS=[["imza","İmza"],["sicak","Sıcak & Kahve"],["kk","Kahve Kokteylleri"],["klasik","Klasikler"],["sarapk","Şarap & Köpük"],["sarap","Şaraplar"],["sek","Sek & Buzlu"],["raki","Rakı"],["shot","Shotlar"],["alkolsuz","Alkolsüz"]];
var CN={};CATS.forEach(function(c){CN[c[0]]=c[1];});
/* Menü mimarisi (tek kaynak — TV, tablet ve telefonlar aynı yapıyı gösterir):
   5 büyük bölüm, her bölüm alt başlıklardan (p) oluşur. Alt başlık anahtarı tarifin kategorisidir;
   "kk0"/"kkA" = kahve kokteyllerinin alkolsüz / alkollü olanları. */
var GROUPS=[
  {id:"kokteyl",n:"Kokteyller",tg:"Alkollü",al:1,ic:"cocktail_glass",p:[["imza","İmza kokteyller"],["klasik","Klasik kokteyller"]]},
  {id:"alkolsuz",n:"Alkolsüz",tg:"Alkolsüz",al:0,ic:"tropical_drink",p:[["alkolsuz","Alkolsüz kokteyller ve soğuk içecekler"],["kk0","Buzlu kahveler"]]},
  {id:"kahve",n:"Sıcak Kahve",tg:"Alkolsüz",al:0,ic:"hot_beverage",p:[["sicak","Sıcak kahveler"]]},
  {id:"kk",n:"Kahve Kokteylleri",tg:"Alkollü + alkolsüz",al:2,ic:"bubble_tea",p:[["kkA","Alkollü kahve kokteylleri"],["kk0","Alkolsüz buzlu kahveler"]]},
  {id:"sarap",n:"Şarap · Rakı · Sek",tg:"Alkollü",al:1,ic:"wine_glass",p:[["sarapk","Şarap kokteylleri ve köpüklü"],["sarap","Şaraplar"],["raki","Rakı"],["sek","Sek ve buzlu"],["shot","Shotlar"]]}
];
var GV={};GROUPS.forEach(function(g){GV[g.id]=g;});
function inPart(r,k){return k==="kk0"?(r.c==="kk"&&r.s===0):k==="kkA"?(r.c==="kk"&&r.s>0):r.c===k;}
function inGroup(r,g){return GV[g].p.some(function(p){return inPart(r,p[0]);});}
function groupOf(r){for(var i=0;i<GROUPS.length;i++){var g=GROUPS[i];if(g.p.some(function(p){return inPart(r,p[0])&&p[0]!=="kk0";}))return g.id;}return "kokteyl";}
function inCat(r,c){return GV[c]?inGroup(r,c):r.c===c;}
var TAG={ferah:"ferah",tatli:"tatlı",eksi:"ekşi",sert:"sert",meyveli:"meyveli",hafif:"hafif",sicak:"sıcak",bitkisel:"bitkisel",paylasim:"paylaşımlık",kopuklu:"köpüklü",kahve:"kahveli"};
var GL={highball:"Uzun bardak",rocks:"Tumbler",wine:"Şarap kadehi",flute:"Flüt",coupe:"Coupe kadeh",shot:"Shot bardağı",raki:"Rakı kadehi",pitcher:"Sürahi",mug:"Isıya dayanıklı bardak",cup:"Fincan",demi:"Espresso fincanı",latte:"Latte bardağı"};
var SL=["Alkolsüz","Hafif","Orta","Sert"];
/* i: [şişe ("a|b" = hangisi varsa), ml] · x: stok dışı ek (su, buz…) · m: yöntem · st: özel adımlar */
var R=[
 /* --- imza --- */
 {id:"aksam",a:["akşamı"],n:"Kafkas Akşamı",c:"imza",g:"highball",m:"build",s:2,t:["meyveli","ferah"],i:[["tanq",50],["rasp",15],["lime",10],["soda",100]],gar:"Varsa ince limon kabuğu",
  d:"Tanqueray No. Ten'in narenciyesi, ahududu ve Uludağ limonlu soda. Barın imzası."},
 {id:"lynch",n:"Lynchburg Kafkas",c:"imza",g:"highball",m:"build",s:2,t:["ferah","eksi"],i:[["jd",40],["lime",15],["soda",120]],img:"c_collins",
  d:"Jack Daniel's, misket limonu ve limonlu soda: Tennessee usulü limonata."},
 {id:"bal",n:"Bal Arısı",c:"imza",g:"highball",m:"build",s:1,t:["tatli","ferah","hafif"],i:[["jdh",50],["pell",120]],img:"c_highball",
  d:"Tennessee Honey ve buz gibi S.Pellegrino. Ballı, yumuşak, köpüklü."},
 {id:"seftali",n:"Şeftali Bahçesi",c:"imza",g:"rocks",m:"shake",s:2,t:["meyveli","tatli"],i:[["pike",50],["peach",20],["lime",10],["nane",5]],
  d:"Rom fıçısında dinlenmiş Pike Creek 10, şeftali ve bir tutam nane."},
 {id:"cikof",n:"Çikolatalı Old Fashioned",c:"imza",g:"rocks",m:"stir",s:3,t:["sert","tatli"],i:[["dimple|jd",50],["choc",7]],gar:"Varsa portakal kabuğu",img:"c_oldf",
  d:"Dimple'a bir dokunuş Rioba çikolata. Yavaşça karıştırılır, büyük buzla gelir."},
 {id:"avci",n:"Yeşil Avcı",c:"imza",g:"highball",m:"build",s:2,t:["bitkisel","ferah"],i:[["jager",40],["lime",10],["soda",120]],
  d:"Jägermeister'in 56 bitkisi limonlu sodayla hafifler. Buz gibi."},
 {id:"beach",n:"Gin on the Beach",c:"imza",g:"highball",m:"build",s:2,t:["meyveli","tatli"],i:[["tanq",40],["sotb",40],["pell",80]],img:"c_sotb",
  d:"Sex on the Beach karışımı gin ile buluşur: tropik, pembe, ferah."},
 {id:"nane",n:"Nane Bahçesi",c:"imza",g:"coupe",m:"shake",s:2,t:["ferah","eksi"],i:[["tanq",50],["lime",20],["nane",10]],img:"c_southside",
  d:"Southside'dan ilham: gin, misket limonu ve nane. Çalkalanır, buz gibi süzülür."},
 /* --- sıcak & kahve: Siemens EQ (tuşlar: Espresso · Caffè Crema · Cappuccino · Latte Macchiato · 2 fincan; yalnızca bu tuşlar kullanılır; ekran menüsünde) --- */
 {id:"k_esp",n:"Espresso",c:"sicak",g:"demi",m:"machine",s:0,t:["sicak","kahve"],i:[["kahve","1 shot · 40 ml"]],a:["espresso"],
  d:"Taze çekilmiş, kaymaklı, kısa ve yoğun.",
  st:["Espresso fincanını ısıt (birkaç saniye sıcak suyla çalkala).","Makinede ilk tuşa, Espresso'ya bas.","Yanına küçük bir bardak su koy; hemen servis et."]},
 {id:"k_dop",n:"Double Espresso",c:"sicak",g:"demi",m:"machine",s:0,t:["sicak","kahve"],i:[["kahve","2 shot · 80 ml"]],a:["double espresso","duble espresso","duble"],
  d:"Uzun gecelerin kahvesi: iki shot espresso.",
  st:["Fincanı yerleştir.","Espresso tuşuna iki kez bas (makine iki shot ayrı çeker; ikinci shot için yeniden bas).","Yanına su, hemen servis."]},
 {id:"k_crema",n:"Caffè Crema",c:"sicak",g:"cup",m:"machine",s:0,t:["sicak","kahve","hafif"],i:[["kahve","125 ml"]],a:["caffe crema","kafe krema","crema","filtre kahve","sade kahve"],
  d:"Kremalı, yumuşak, uzun içimli kahve. Filtre kahve sevenlere.",
  st:["Fincanı yerleştir.","İkinci tuşa, Caffè Crema'ya bas.","Şeker ya da süt isteyene sor."]},
 {id:"k_capp",n:"Cappuccino",c:"sicak",g:"cup",m:"machine",s:0,t:["sicak","kahve"],i:[["kahve","1 shot"],["sut","100 ml köpük"]],a:["cappuccino","kapucino","kapicino","kapuccino"],
  d:"Espresso, sıcak süt ve kalın, ipeksi köpük.",
  st:["Süt hortumunu soğuk süte daldır (süt ne kadar soğuksa köpük o kadar iyi).","Fincanı çıkışın altına koy.","Üçüncü tuşa, Cappuccino'ya bas: önce süt köpüğü, sonra espresso gelir.","İstersen üstüne bir damla çikolata şurubuyla desen çiz.","Makine 'Süt sistemi temizlensin' derse onayla; hortumu suya daldır."]},
 {id:"k_latte",n:"Latte Macchiato",c:"sicak",g:"latte",m:"machine",s:0,t:["sicak","kahve","hafif"],i:[["kahve","1 shot"],["sut","200 ml"]],a:["latte macchiato","latte makyato","latte"],
  d:"Uzun bardakta üç kat: süt, espresso, köpük.",
  st:["Süt hortumunu soğuk süte daldır.","Uzun latte bardağını çıkışın altına koy (çıkışı yukarı kaldır).","Dördüncü tuşa, Latte Macchiato'ya bas; katlar kendiliğinden oluşur.","Karıştırmadan, uzun kaşıkla servis et.","Makine 'Süt sistemi temizlensin' derse onayla."]},
 {id:"k_mocha",n:"Kafkas Mocha",c:"sicak",g:"cup",m:"machine",s:0,t:["sicak","kahve","tatli"],i:[["choc",20],["kahve","1 shot"],["sut","100 ml köpük"]],a:["mocha","moka","cikolatali kahve"],
  d:"Rioba çikolata, espresso ve süt köpüğü. Tatlı sevenlerin kahvesi.",
  st:["Fincanın dibine 20 ml çikolata şurubu koy.","Süt hortumunu soğuk süte daldır, fincanı yerleştir.","Cappuccino tuşuna bas.","Kaşıkla bir kez karıştır; üstüne bir damla çikolata."]},
 {id:"k_nmocha",n:"Naneli Mocha",c:"sicak",g:"cup",m:"machine",s:0,t:["sicak","kahve","tatli","ferah"],i:[["choc",15],["nane",8],["kahve","1 shot"],["sut","100 ml köpük"]],a:["naneli mocha","nane mocha","naneli kahve"],
  d:"Çikolata ve nane: kışın en sevilen ikili, espressoyla.",
  st:["Fincana 15 ml çikolata ve 8 ml nane şurubu koy.","Süt hortumunu süte daldır, fincanı yerleştir.","Cappuccino tuşuna bas.","Bir kez karıştır, servis et."]},
 {id:"k_amocha",n:"Ahududulu Mocha",c:"sicak",g:"cup",m:"machine",s:0,t:["sicak","kahve","tatli","meyveli"],i:[["choc",15],["rasp",10],["kahve","1 shot"],["sut","100 ml köpük"]],a:["ahududulu mocha","ahududu mocha"],
  d:"Bitter çikolata ve ahududu, kadife gibi süt köpüğüyle.",
  st:["Fincana 15 ml çikolata ve 10 ml ahududu şurubu koy.","Süt hortumunu süte daldır, fincanı yerleştir.","Cappuccino tuşuna bas.","Bir kez karıştır, servis et."]},
 {id:"k_esoda",n:"Espresso Soda Limon",c:"kk",g:"highball",m:"machine",s:0,t:["ferah","kahve"],i:[["soda",120],["kahve","1 shot"]],a:["espresso soda","kahveli soda"],
  d:"Buz, Uludağ limonlu soda ve üstüne taze espresso. Soğuk ve ferah.",
  st:["Uzun bardağı buzla doldur, 120 ml Uludağ limonlu soda koy.","Espressoyu ayrı bir fincana çek (Espresso tuşu).","Espressoyu sodanın üstüne yavaşça dök; katlar ayrı dursun.","Karıştırmadan servis et."]},
 {id:"k_tenn",n:"Tennessee Kahvesi",c:"kk",g:"cup",m:"machine",s:2,t:["sicak","kahve","tatli"],i:[["jdh",40],["kahve","1 shot"],["sut","100 ml köpük"]],a:["tennessee kahvesi","balli kahve","viskili kahve"],
  d:"Jack Daniel's Honey ve cappuccino: Irish coffee'nin ballı Tennessee kuzeni.",
  st:["Isınmış fincana 40 ml Tennessee Honey koy.","Süt hortumunu soğuk süte daldır, fincanı yerleştir.","Cappuccino tuşuna bas: köpük ve espresso viskinin üstüne gelir.","Karıştırmadan servis et; köpüğün içinden içilir."]},
 {id:"k_jmocha",n:"Jack Mocha",c:"kk",g:"cup",m:"machine",s:2,t:["sicak","kahve","tatli","sert"],i:[["jd",30],["choc",15],["kahve","1 shot"],["sut","100 ml köpük"]],a:["jack mocha","viskili mocha"],
  d:"Old No.7, çikolata ve cappuccino. Gece yarısı tatlısı.",
  st:["Fincana 30 ml Jack Daniel's ve 15 ml çikolata şurubu koy.","Süt hortumunu süte daldır, fincanı yerleştir.","Cappuccino tuşuna bas.","Bir kez karıştır, servis et."]},
 {id:"k_jager",n:"Jäger Espresso",c:"kk",g:"demi",m:"machine",s:2,t:["kahve","bitkisel","sert"],i:[["jager",20],["kahve","1 shot"]],a:["jager espresso","jagerli espresso"],
  d:"Espressonun üstüne buz gibi Jägermeister. Sıcak-soğuk tek yudum.",
  st:["Espresso fincanına Espresso tuşuyla bir shot çek.","Üstüne dondurucudan 20 ml Jägermeister ekle.","Hemen servis: sıcakla soğuk karışmadan."]},
 /* --- kahve kokteylleri: alkollü --- */
 {id:"kk_jpm",n:"Jäger Espresso Martini",c:"kk",g:"coupe",m:"machine",s:2,t:["kahve","bitkisel","tatli"],i:[["jager",30],["kahve","1 shot"],["choc",10]],a:["espresso martini","jagerpresso","jager martini"],
  d:"Espresso Martini'nin Kafkas yorumu: Jäger, taze espresso, bir dokunuş çikolata. Köpüğü kadife gibi.",
  st:["Espressoyu çek (Espresso tuşu) ve 1 dakika soğumaya bırak.","Shaker'ı buzla doldur; 30 ml Jägermeister, espresso ve 10 ml çikolata şurubu ekle.","20 saniye çok sert çalkala; köpük böyle oluşur.","Soğutulmuş coupe kadehe süz.","Varsa üstüne üç kahve çekirdeği koy."]},
 {id:"kk_cof",n:"Kahveli Old Fashioned",c:"kk",g:"rocks",m:"machine",s:3,t:["kahve","sert","tatli"],i:[["pike|dimple|jd",45],["kahve","20 ml espresso"],["choc",5]],a:["kahveli old fashioned","coffee old fashioned"],
  d:"Pike Creek'in rom fıçısı tatlılığı, biraz espresso ve çikolata. Yavaş içilir.",
  st:["Espressoyu çek, yarım dakika soğut.","Karıştırma bardağına buz, 45 ml viski, 20 ml espresso, 5 ml çikolata şurubu koy.","30 saniye karıştır.","Tek büyük buzlu tumblera süz; varsa portakal kabuğu."]},
 {id:"kk_gael",n:"Dimple Kahvesi",c:"kk",g:"cup",m:"machine",s:2,t:["sicak","kahve","tatli"],i:[["dimple|jd",40],["choc",5],["kahve","1 shot"],["sut","100 ml köpük"]],a:["dimple kahvesi","irish coffee","viskili kahve","iskoc kahvesi"],
  d:"Irish coffee'nin İskoç kuzeni: Dimple, espresso ve kalın süt köpüğü.",
  st:["Isınmış fincana 40 ml Dimple (yoksa Jack Daniel's) ve 5 ml çikolata şurubu koy.","Süt hortumunu soğuk süte daldır, fincanı yerleştir.","Cappuccino tuşuna bas.","Karıştırma; köpüğün içinden yudumlanır."]},
 {id:"kk_bhl",n:"Bal Arısı Espresso",c:"kk",g:"highball",m:"machine",s:1,t:["kahve","ferah","tatli"],i:[["jdh",30],["pell",100],["kahve","1 shot"]],a:["balli espresso","espresso highball"],
  d:"Tennessee Honey ve köpüren maden suyu, üstünde süzülen espresso. Buz gibi ve ferah.",
  st:["Uzun bardağı buzla doldur; 30 ml Tennessee Honey ve 100 ml S.Pellegrino koy.","Espressoyu ayrı fincana çek.","Espressoyu bar kaşığının sırtından yavaşça üste dök; katlar ayrı dursun.","Karıştırmadan servis et."]},
 {id:"kk_sjl",n:"Şeftalili Jack Latte",c:"kk",g:"latte",m:"machine",s:1,t:["kahve","tatli","meyveli"],i:[["jd",30],["peach",15],["kahve","1 shot"],["sut","180 ml"]],a:["seftalili latte","jack latte"],
  d:"Jack Daniel's ve şeftali, latte macchiato katlarının altında. Buzlu ya da sıcak.",
  st:["Latte bardağına 30 ml Jack Daniel's ve 15 ml şeftali şurubu koy.","Buzlu isteyen için bardağa buz ekle.","Süt hortumunu süte daldır; Latte Macchiato tuşuna bas.","Uzun kaşıkla servis et; karıştırarak içilir."]},
 {id:"kk_gin",n:"Gin Espresso Tonik",c:"kk",g:"highball",m:"machine",s:2,t:["kahve","ferah","eksi"],i:[["tanq",40],["lime",5],["tonic|soda",100],["kahve","1 shot"]],a:["gin espresso","espresso gin","gin espresso tonik"],
  d:"Tanqueray, tonik ve üstte süzülen espresso: Avrupa barlarının yeni gözdesi.",
  st:["Uzun bardağı buzla doldur; 40 ml Tanqueray, 5 ml misket limonu ve 100 ml tonik (yoksa Uludağ limonlu soda) koy.","Espressoyu ayrı fincana çek.","Espressoyu yavaşça üste dök.","Karıştırmadan servis et."]},
 /* --- kahve kokteylleri: alkolsüz, buzlu --- */
 {id:"kk_et",n:"Espresso Tonik",c:"kk",g:"highball",m:"machine",s:0,t:["kahve","ferah"],i:[["tonic",130],["kahve","1 shot"]],a:["espresso tonik","espresso tonic"],
  d:"Buz gibi tonik, üstünde taze espresso. Acımsı, ferah, alkolsüz.",
  st:["Uzun bardağı buzla doldur, 130 ml tonik koy.","Espressoyu ayrı fincana çek.","Espressoyu yavaşça toniğin üstüne dök; köpürür ve katlanır.","Karıştırmadan servis et."]},
 {id:"kk_il",n:"Buzlu Latte",c:"kk",g:"latte",m:"machine",s:0,t:["kahve","ferah","hafif"],i:[["kahve","1 shot"],["sut","180 ml soğuk"]],a:["buzlu latte","ice latte","iced latte","soguk kahve"],
  d:"Buz, soğuk süt ve üstünde taze espresso. Sade ve ferah.",
  st:["Latte bardağını buzla doldur, 180 ml soğuk süt koy.","Espressoyu ayrı fincana çek.","Espressoyu sütün üstüne yavaşça dök; katlar oluşsun.","Pipetle servis et."]},
 {id:"kk_isl",n:"Buzlu Şeftali Latte",c:"kk",g:"latte",m:"machine",s:0,t:["kahve","meyveli","tatli"],i:[["peach",20],["kahve","1 shot"],["sut","180 ml soğuk"]],a:["seftali latte","buzlu seftali"],
  d:"Şeftali şurubu, soğuk süt ve espresso: yaz akşamı tadında.",
  st:["Latte bardağına 20 ml şeftali şurubu ve buz koy.","180 ml soğuk süt ekle, karıştır.","Espressoyu ayrı çekip üste dök.","Pipetle servis et."]},
 {id:"kk_inl",n:"Buzlu Naneli Mocha",c:"kk",g:"latte",m:"machine",s:0,t:["kahve","ferah","tatli"],i:[["choc",20],["nane",10],["kahve","1 shot"],["sut","160 ml soğuk"]],a:["buzlu mocha","naneli buzlu"],
  d:"Çikolata, nane, soğuk süt ve espresso. Buz gibi After Eight.",
  st:["Latte bardağına 20 ml çikolata ve 10 ml nane şurubu koy, buzla doldur.","160 ml soğuk süt ekle, iyice karıştır.","Espressoyu ayrı çekip üste dök.","Pipetle servis et."]},
 {id:"kk_ahl",n:"Ahududu Latte",c:"kk",g:"latte",m:"machine",s:0,t:["sicak","kahve","meyveli","tatli"],i:[["rasp",15],["kahve","1 shot"],["sut","200 ml"]],a:["ahududu latte","ahududulu latte"],
  d:"Ahududunun mayhoşluğu, sıcak süt ve espresso. Pembe köpüklü.",
  st:["Latte bardağına 15 ml ahududu şurubu koy.","Süt hortumunu süte daldır, bardağı yerleştir.","Latte Macchiato tuşuna bas.","Uzun kaşıkla servis et; karıştırarak içilir."]},
 {id:"kk_pfz",n:"Şeftali Espresso Fizz",c:"kk",g:"highball",m:"machine",s:0,t:["kahve","ferah","meyveli"],i:[["peach",20],["pell",130],["kahve","1 shot"]],a:["seftali fizz kahve","espresso fizz"],
  d:"Şeftali, köpüren S.Pellegrino ve üstte espresso. Alkolsüz kahve kokteyli.",
  st:["Uzun bardağı buzla doldur; 20 ml şeftali şurubu ve 130 ml S.Pellegrino koy.","Espressoyu ayrı fincana çek.","Espressoyu yavaşça üste dök.","Karıştırmadan servis et."]},
 {id:"kk_cft",n:"Kafkas Frappe",c:"kk",g:"latte",m:"machine",s:0,t:["kahve","tatli"],i:[["choc",15],["kahve","2 shot"],["sut","120 ml soğuk"]],a:["frappe","frape","kafkas frappe"],
  d:"Çift espresso, çikolata ve soğuk süt, kapaklı kavanozda köpürtülür.",
  st:["İki shot espresso çek (Espresso tuşuna iki kez bas).","Kapaklı kavanoza espresso, 15 ml çikolata, 120 ml soğuk süt ve bir avuç buz koy.","Kapağı kapat, 20 saniye sertçe çalkala.","Buzlu latte bardağına köpüğüyle birlikte dök."]},
 /* --- klasikler --- */
 {id:"hb",n:"Whisky Highball",c:"klasik",g:"highball",m:"build",s:1,t:["ferah","hafif"],i:[["dimple|jd",50],["pell",150]],img:"c_highball",
  d:"Japon usulü: bol buz, iyi viski, çok soğuk maden suyu."},
 {id:"sour",n:"Whiskey Sour",c:"klasik",g:"rocks",m:"shake",s:2,t:["eksi"],i:[["jd|dimple",50],["lime",25]],img:"c_sour",gar:"Varsa limon dilimi",
  d:"Yumurtasız sour. Misket limonu şurubu ekşiyle tatlıyı tek başına dengeler."},
 {id:"fizz",n:"Ahududu Gin Fizz",c:"klasik",g:"highball",m:"shake",s:2,t:["meyveli","ferah","eksi"],i:[["tanq",45],["rasp",15],["lime",15],["pell",60]],
  d:"Çalkalanmış gin, ahududu ve misket limonu; üstüne köpüren maden suyu."},
 {id:"gsl",n:"Gin & Soda Limon",c:"klasik",g:"highball",m:"build",s:1,t:["ferah","hafif"],i:[["tanq",50],["lime",5],["soda",150]],img:"c_collins",
  d:"Tonik yoksa en iyisi: gin, limonlu soda, bir damla misket."},
 {id:"gt",n:"Gin Tonik",c:"klasik",g:"highball",m:"build",s:2,t:["ferah","eksi"],i:[["tanq",50],["lime",5],["tonic",150]],a:["gin tonik","cin tonik","gin tonic"],
  d:"Tanqueray No. Ten ve tonik. Bol buz, bir damla misket. Klasiklerin klasiği."},
 {id:"agt",n:"Ahududu Gin Tonik",c:"klasik",g:"highball",m:"build",s:2,t:["meyveli","ferah"],i:[["tanq",45],["rasp",10],["tonic",150]],a:["ahududu gin tonik","pembe gin tonik"],
  d:"Gin tonik, ahududuyla pembeleşir; acı ile tatlı dengede."},
 {id:"jt",n:"Jäger Tonik",c:"klasik",g:"highball",m:"build",s:2,t:["bitkisel","ferah"],i:[["jager",40],["lime",5],["tonic",130]],a:["jager tonik","jager tonic"],
  d:"Jägermeister'in bitkileri tonikle açılır. Almanya'nın sevilen uzun içkisi."},
 {id:"st",n:"Şalgam Mary",c:"klasik",g:"highball",m:"build",s:2,t:["eksi","sert"],i:[["tanq",40],["lime",10],["salgam",130]],a:["salgam mary","salgamli kokteyl","salgamli gin"],
  d:"Bloody Mary'nin Adana'dan gelen kuzeni: gin, şalgam, misket limonu. Cesurlara.",
  st:["Uzun bardağı buzla doldur.","40 ml Tanqueray ve 10 ml misket limonu şurubu koy.","Üstünü 130 ml şalgamla tamamla, bir tur karıştır.","Varsa bir dilim turşu ya da limonla servis et."]},
 /* --- şarap & köpük --- */
 {id:"rspritz",n:"Roze Şeftali Spritz",c:"sarapk",g:"wine",m:"build",s:1,t:["meyveli","ferah","hafif"],i:[["rose",90],["peach",15],["pell",60]],img:"c_rose",
  d:"Casal Mendes roze, şeftali ve maden suyu. Akşamüstü kadehi."},
 {id:"sangria",n:"Sangria Kafkas",c:"sarapk",g:"pitcher",m:"batch",s:1,t:["meyveli","paylasim"],i:[["jpred",375],["rasp",40],["peach",40],["lime",20],["soda",250]],img:"c_sangria",srv:"4 kişilik sürahi",
  d:"J.P. Chenet kırmızı, ahududu, şeftali ve limonlu soda. Masaya sürahiyle gelir.",
  st:["Sürahiye yarım şişe (375 ml) J.P. Chenet Cabernet-Syrah koy.","40 ml ahududu, 40 ml şeftali, 20 ml misket limonu şurubu ekle ve karıştır.","Varsa elma ve portakal dilimleri at; 10 dakika buzdolabında dinlendir.","Servisten hemen önce bolca buz ve 250 ml Uludağ limonlu soda ekle.","Buzlu kadehlere paylaştır."]},
 {id:"wspritz",n:"Beyaz Spritzer",c:"sarapk",g:"wine",m:"build",s:1,t:["ferah","hafif"],i:[["jpwhite|miracle",100],["lime",5],["pell",60]],img:"c_spritzer",
  d:"Soğuk beyaz şarap ve köpüren maden suyu. Hafif ve uzun."},
 {id:"kir",n:"Kir Royal Kafkas",c:"sarapk",g:"flute",m:"flute",s:1,t:["kopuklu","meyveli"],i:[["rasp",10],["brut",120]],img:"c_kir",
  d:"Fransız klasiği, ahududuyla: flütte köpüren yakut renk."},
 {id:"bellini",n:"Bellini Kafkas",c:"sarapk",g:"flute",m:"flute",s:1,t:["kopuklu","meyveli","tatli"],i:[["peach",20],["brut",110]],img:"c_bellini",
  d:"Venedik'in Bellini'si, şeftali şurubu ve brut ile."},
 {id:"kis",n:"Kış Bahçesi",c:"sarapk",g:"mug",m:"warm",s:1,t:["sicak","meyveli"],i:[["jpred|kayra",150],["rasp",15],["peach",10]],srv:"sıcak",
  d:"Kırmızı şarap, ahududu ve şeftaliyle ısıtılır. Kış akşamının sıcak kadehi.",
  st:["Şarabı ve şurupları küçük bir cezveye ya da tencereye koy.","Kısık ateşte buğusu çıkana kadar ısıt; kaynatma, alkol uçar.","Varsa tarçın çubuğu, karanfil, portakal kabuğu ekle.","Isıya dayanıklı bardağa al, sıcak servis et."]},
 /* --- şaraplar --- */
 {id:"w_kayra",n:"Kayra Allure Kalecik Karası",c:"sarap",g:"wine",m:"pour",s:1,t:["hafif","meyveli"],i:[["kayra",150]],img:"c_red",tmp:"15–16 °C",pair:"Peynir tabağı, şarküteri, mantar",
  d:"Ankara'nın üzümü: hafif gövdeli, kiraz ve kırmızı meyve."},
 {id:"w_jpred",n:"J.P. Chenet Cabernet-Syrah",a:["kırmızı şarap","şarap"],c:"sarap",g:"wine",m:"pour",s:1,t:["meyveli"],i:[["jpred",150]],img:"b_jp",tmp:"16–17 °C",pair:"Kırmızı et, köfte, olgun peynir",
  d:"Dolgun ve meyvemsi: böğürtlen, erik, hafif baharat."},
 {id:"w_jpwhite",n:"J.P. Chenet Sauvignon Blanc",a:["beyaz şarap"],c:"sarap",g:"wine",m:"pour",s:1,t:["ferah","hafif"],i:[["jpwhite",150]],img:"c_white",tmp:"8–10 °C",pair:"Salata, deniz ürünü, keçi peyniri",
  d:"Canlı, çıtır ve meyvemsi: yeşil elma ve narenciye."},
 {id:"w_miracle",n:"El Miracle",c:"sarap",g:"wine",m:"pour",s:1,t:["ferah","meyveli"],i:[["miracle",150]],img:"b_miracle",tmp:"8–10 °C",pair:"Meze, tavuk, makarna",
  d:"Valencia'dan meyvemsi, yumuşak bir beyaz."},
 {id:"w_rose",n:"Casal Mendes Rosé",a:["roze şarap","pembe şarap"],c:"sarap",g:"wine",m:"pour",s:1,t:["meyveli","hafif","tatli"],i:[["rose",150]],img:"c_rose",tmp:"8–10 °C",pair:"Meze, pizza, meyve",
  d:"Portekiz rozesi: hafif tatlı, çilekli, hafif köpüklü."},
 {id:"w_brut",n:"Köpüklü (brut)",a:["köpüklü şarap","şampanya","brut"],c:"sarap",g:"flute",m:"pour",s:1,t:["kopuklu","ferah"],i:[["brut",120]],tmp:"6–8 °C",pair:"Kutlama, çerez, tatlı",
  d:"Kutlama kadehi: kuru, canlı, ince köpüklü."},
 /* --- sek & buzlu --- */
 {id:"s_jd",n:"Jack Daniel's Old No.7",c:"sek",g:"rocks",m:"neat",s:3,t:["sert"],i:[["jd",40]],img:"b_jd",d:"Akçaağaç kömüründen süzülmüş Tennessee viskisi: vanilya, karamel, meşe."},
 {id:"s_jdh",n:"Jack Daniel's Honey",c:"sek",g:"rocks",m:"neat",s:2,t:["tatli"],i:[["jdh",40]],img:"b_jdh",d:"Bal likörüyle yumuşamış Jack. Buzla çok iyi gider."},
 {id:"s_dimple",n:"Dimple Golden Selection",c:"sek",g:"rocks",m:"neat",s:3,t:["sert"],i:[["dimple",40]],img:"b_dimple",d:"Yumuşak harman İskoç viskisi: bal, meşe, kuru meyve."},
 {id:"s_pike",n:"Pike Creek 10",c:"sek",g:"rocks",m:"neat",s:3,t:["sert","tatli"],i:[["pike",40]],d:"Rom fıçısında bitirilmiş Kanada viskisi: tropik meyve, karamel, baharat."},
 {id:"s_tanq",n:"Tanqueray No. Ten (buz gibi)",c:"sek",g:"rocks",m:"neat",s:3,t:["sert","ferah"],i:[["tanq",40]],img:"b_tanq",d:"Taze greyfurt ve papatyayla damıtılmış gin. Dondurucudan, buzla."},
 /* --- rakı --- */
 {id:"raki",n:"Rakı (tek)",c:"raki",g:"raki",m:"raki",s:2,t:["sert"],i:[["raki",40]],x:[["Soğuk su",80],["Buz","2–3 küp"]],img:"c_raki",pair:"Beyaz peynir, kavun, meze",
  d:"Sarı Zeybek: kadehte beyazlaşan anason. Bir ölçü rakı, iki ölçü su."},
 {id:"rakid",a:["duble raki","raki duble"],n:"Rakı (duble)",c:"raki",g:"raki",m:"raki",s:3,t:["sert"],i:[["raki",80]],x:[["Soğuk su",120],["Buz","2–3 küp"]],img:"c_raki",pair:"Beyaz peynir, kavun, meze",
  d:"Uzun sohbetin kadehi."},
 {id:"raks",n:"Rakı & Şalgam",c:"raki",g:"raki",m:"raki",s:2,t:["sert"],i:[["raki",40],["salgam",200]],x:[["Soğuk su",80],["Buz","2–3 küp"]],img:"c_raki",pair:"Kebap, ezme, beyaz peynir",a:["raki salgam","rakinin yaninda salgam","adana usulu"],
  d:"Adana usulü: bir kadeh rakı, yanında buz gibi bir bardak şalgam.",
  st:["Rakı kadehine 4 cl Sarı Zeybek, üzerine 8 cl soğuk su; buzu en son at.","Ayrı uzun bardağa 200 ml soğuk şalgam koy (isteyene acılı).","İki bardağı yan yana servis et: bir yudum rakı, bir yudum şalgam.","Yanına: kebap, ezme, beyaz peynir."]},
 /* --- shotlar --- */
 {id:"sh_jager",n:"Jäger Shot",c:"shot",g:"shot",m:"neat",s:3,t:["bitkisel","sert"],i:[["jager",30]],img:"b_jager",d:"Dondurucudan çıkmış, -18 °C.",
  st:["Jägermeister'i dondurucuda tut; shot bardağını da soğut.","30 ml koy, hemen servis et."]},
 {id:"sh_choc",n:"Çikolatalı Bal",c:"shot",g:"shot",m:"layer",s:2,t:["tatli"],i:[["choc",10],["jdh",25]],d:"İki katlı shot: dipte çikolata, üstte Tennessee Honey.",
  st:["Shot bardağının dibine 10 ml çikolata şurubu koy.","Bar kaşığının sırtından 25 ml Tennessee Honey'i yavaşça akıt; iki kat ayrı dursun.","Tek seferde!"]},
 {id:"sh_rasp",n:"Ahududu Kurşunu",c:"shot",g:"shot",m:"shake",s:2,t:["meyveli","eksi"],i:[["tanq",20],["rasp",10],["lime",5]],d:"Gin, ahududu, misket limonu. Çalkala, süz, tek yudum."},
 /* --- alkolsüz --- */
 {id:"m_nane",n:"Nane Limon Soda",c:"alkolsuz",g:"highball",m:"build",s:0,t:["ferah"],i:[["nane",15],["lime",10],["soda",200]],img:"c_mint",d:"Nane, misket ve limonlu soda: alkolsüz mojito."},
 {id:"m_ahu",n:"Ahududu Limonata",c:"alkolsuz",g:"highball",m:"build",s:0,t:["meyveli","ferah"],i:[["rasp",20],["lime",15],["pell",180]],d:"Ahududu ve misket limonu, köpüren maden suyuyla."},
 {id:"m_seftali",n:"Şeftali Fizz",c:"alkolsuz",g:"highball",m:"build",s:0,t:["meyveli","tatli"],i:[["peach",25],["lime",10],["pell",180]],d:"Şeftali, bir damla misket, bol köpük."},
 {id:"m_sotb",n:"Sex on the Beach (alkolsüz)",c:"alkolsuz",g:"highball",m:"build",s:0,t:["meyveli","tatli"],i:[["sotb",50],["pell",150]],img:"c_sotb",d:"Fo'nun tropik karışımı, maden suyuyla."},
 {id:"m_ston",n:"Şeftali Tonik",c:"alkolsuz",g:"highball",m:"build",s:0,t:["meyveli","ferah"],i:[["peach",20],["lime",5],["tonic",160]],a:["seftali tonik"],
  d:"Şeftalinin tatlılığı toniğin acısıyla buluşur. Alkolsüz ama yetişkin işi."},
 {id:"m_salgam",n:"Buz Gibi Şalgam",c:"alkolsuz",g:"highball",m:"build",s:0,t:["eksi"],i:[["salgam",250]],a:["salgam","buzlu salgam"],
  d:"Bol buzlu şalgam suyu; isteyene acılı, yanında turşu.",
  st:["Uzun bardağı buzla doldur.","250 ml soğuk şalgam koy.","Varsa bir dilim turşu ya da limonla servis et."]},
 {id:"m_gun",n:"Gün Batımı",c:"alkolsuz",g:"highball",m:"layer",s:0,t:["meyveli","tatli"],i:[["peach",20],["soda",150],["rasp",15]],d:"Şeftali ve limonlu soda; ahududu dibe çöker, bardakta gün batımı.",
  st:["Bardağı buzla doldur, 20 ml şeftali şurubu koy.","150 ml Uludağ limonlu soda ekle ve hafifçe karıştır.","15 ml ahududuyu kenardan yavaşça dök; dibe çöküp gün batımı yapsın. Karıştırma!"]},
 {id:"m_rmoj",n:"Ahududu Mojito (alkolsüz)",c:"alkolsuz",g:"highball",m:"build",s:0,t:["ferah","meyveli"],i:[["nane",10],["rasp",15],["lime",10],["soda",180]],img:"c_mint",a:["ahududu mojito","alkolsuz mojito"],
  d:"Nane, ahududu ve misket limonu, bol buz ve limonlu soda."},
 {id:"m_mton",n:"Misket Tonik",c:"alkolsuz",g:"highball",m:"build",s:0,t:["ferah","eksi"],i:[["lime",15],["tonic",180]],a:["misket tonik","alkolsuz cin tonik"],
  d:"Cin-toniğin alkolsüz hâli: misket limonu ve buz gibi tonik."},
 {id:"m_nton",n:"Nane Tonik",c:"alkolsuz",g:"highball",m:"build",s:0,t:["ferah","bitkisel"],i:[["nane",15],["lime",5],["tonic",180]],a:["nane tonik"],
  d:"Nane şurubu ve tonik; serin, hafif acı, çok ferah."},
 {id:"m_aton",n:"Ahududu Tonik",c:"alkolsuz",g:"highball",m:"build",s:0,t:["meyveli","ferah"],i:[["rasp",20],["lime",5],["tonic",170]],a:["ahududu tonik"],
  d:"Pembe, köpüklü, tatlı-acı: ahududu ve tonik."},
 {id:"m_tton",n:"Tropik Tonik",c:"alkolsuz",g:"highball",m:"build",s:0,t:["meyveli","tatli"],i:[["sotb",40],["tonic",160]],a:["tropik tonik"],
  d:"Fo Sex on the Beach şurubu tonikle: meyveli ama şekerli değil."},
 {id:"m_sgaz",n:"Şalgam Gazoz",c:"alkolsuz",g:"highball",m:"build",s:0,t:["eksi","ferah"],i:[["salgam",150],["soda",100]],a:["salgam gazoz","salgam soda"],
  d:"Şalgam ve limonlu soda yarı yarıya: köpüklü, ekşi, kebabın yanına.",
  st:["Uzun bardağı buzla doldur.","150 ml soğuk şalgam koy.","100 ml limonlu sodayı yavaşça ekle, bir kez karıştır."]},
 {id:"m_csut",n:"Soğuk Çikolatalı Süt",c:"alkolsuz",g:"latte",m:"build",s:0,t:["tatli"],i:[["choc",25],["sut",200]],a:["cikolatali sut","soguk cikolata"],
  d:"Makine gerekmez: çikolata şurubu ve soğuk süt, kavanozda köpürtülür.",
  st:["Kapaklı kavanoza 25 ml çikolata şurubu ve 200 ml soğuk süt koy, bir avuç buz ekle.","Kapağı kapat, 15 saniye sertçe çalkala.","Latte bardağına köpüğüyle dök."]},
 {id:"m_psut",n:"Pembe Süt",c:"alkolsuz",g:"latte",m:"build",s:0,t:["tatli","meyveli"],i:[["rasp",25],["sut",200]],a:["pembe sut","ahududulu sut"],
  d:"Ahududu şurubu ve soğuk süt; çocukların da favorisi.",
  st:["Kapaklı kavanoza 25 ml ahududu şurubu ve 200 ml soğuk süt koy, bir avuç buz ekle.","Kapağı kapat, 15 saniye sertçe çalkala.","Latte bardağına köpüğüyle dök."]}
];
var RV={};R.forEach(function(r){RV[r.id]=r;});
var CR={b_jd:"Imalipusram · CC BY-SA 3.0",b_jdh:"Kevin Shine · CC BY-SA 3.0",b_dimple:"Algont · CC BY-SA 3.0",b_jager:"Uusijani · CC0",b_tanq:"Chris Corwin · CC BY-SA 2.0",
 b_jp:"Jafeluv · CC BY-SA 3.0",b_miracle:"Pacopac · CC BY-SA 4.0",b_pell:"Lysippos · CC BY-SA 3.0",c_collins:"Will Shenton · CC BY-SA 3.0",c_highball:"nakashi · CC BY-SA 2.0",
 c_sour:"Will Shenton · CC BY-SA 3.0",c_oldf:"Edcross · kamu malı",c_kir:"Martin Asche · CC BY-SA 3.0",c_bellini:"Charles Clavadetscher · kamu malı",c_sangria:"Andy Li · CC0",
 c_spritzer:"André Hofmeister · CC BY-SA 2.0",c_sotb:"RegionVisitor90 · CC0",c_raki:"Benreis · CC BY 3.0",c_mint:"Bernard Gagnon · CC BY-SA 3.0",c_clover:"Will Shenton · CC BY-SA 3.0",
 c_rose:"E. Dronkert · CC BY 2.0",c_southside:"davidgiesberg · CC BY 2.0",c_red:"André Karwath (Aka) · CC BY-SA 3.0",c_white:"André Karwath (Aka) · CC BY-SA 2.5"};
function imgUrl(k){return k?"menu/"+k+".jpg":"";}
X.MENU={inv:INV,recipes:R,cats:CATS,groups:GROUPS};

/* ================= stok ve siparişler (TV ↔ tablet eşit) ================= */
var ST=load("klb.menu",null);if(!ST||typeof ST!=="object")ST={};if(!ST.out)ST.out={};if(!Array.isArray(ST.ord))ST.ord=[];
if(!ST.ot||typeof ST.ot!=="object")ST.ot={}; /* stok değişim zamanları: şişe şişe birleşir (iki cihazın aynı anda işaretlediği kaybolmaz) */
var RANK={y:0,h:1,ok:2,x:3};
function prune(){var t=Date.now();ST.ord=ST.ord.filter(function(o){return o&&RV[o.r]&&t-(o.t||0)<(o.st==="y"||o.st==="h"?6:2)*3600e3;}).slice(-40);if(ST.prep&&t-(ST.prep.at||0)>5*60e3)ST.prep=null;}
var putT=null;
function commit(local){prune();save("klb.menu",ST);clearTimeout(putT);putT=setTimeout(function(){if(X.put)X.put("menu",ST);},250);touchG();paint();}
function touchG(){mcache=null;if(X.G)X.G.touch();}
function outOf(id){return !!ST.out[id];}
function pick(spec){var l=String(spec).split("|");for(var i=0;i<l.length;i++)if(!outOf(l[i]))return l[i];return null;}
function avail(r){return r.i.every(function(e){return !!pick(e[0]);});}
function missing(r){return r.i.filter(function(e){return !pick(e[0]);}).map(function(e){return IV[e[0].split("|")[0]].n;});}
function open(){return ST.ord.filter(function(o){return o.st==="y"||o.st==="h";});}
X.setMenuStore=function(v){
  if(!v||typeof v!=="object")return;
  var old={};ST.ord.forEach(function(o){old[o.k]=o.st;});
  var by={},theirs={};ST.ord.forEach(function(o){by[o.k]=o;});
  (Array.isArray(v.ord)?v.ord:[]).forEach(function(o){if(!o||!o.k)return;theirs[o.k]=o;var m=by[o.k],ou=o.u||o.t||0,mu=m?(m.u||m.t||0):-1;if(!m||ou>mu||(ou===mu&&RANK[o.st]>RANK[m.st]))by[o.k]=o;});
  var back=ST.ord.some(function(o){var x=theirs[o.k];return !x||(o.u||o.t||0)>(x.u||x.t||0);}); /* bizde olup onda olmayan (ya da daha yeni) var: tekrar gönder */
  ST.ord=Object.keys(by).map(function(k){return by[k];}).sort(function(a,b){return a.t-b.t;});
  /* stok: her şişe için en son işaretleyen kazanır (eski sürümden gelen zamansız liste: bizde kayıt yoksa alınır) */
  var vo=v.out&&typeof v.out==="object"?v.out:{},vt=v.ot&&typeof v.ot==="object"?v.ot:null,ids={};
  Object.keys(vo).concat(Object.keys(ST.out),Object.keys(ST.ot),vt?Object.keys(vt):[]).forEach(function(id){ids[id]=1;});
  Object.keys(ids).forEach(function(id){var m=ST.ot[id],t=vt?vt[id]:null,mt=m?+m[1]||0:-1,tt=t?+t[1]||0:(vt?-1:0);
    if(!vt&&!m){if(vo[id])ST.out[id]=1;else delete ST.out[id];return;}
    if(tt>mt){ST.ot[id]=t||[vo[id]?1:0,0];if(vo[id]||(t&&t[0]))ST.out[id]=1;else delete ST.out[id];}
    else if(mt>tt)back=true;});
  ST.prep=v.prep||null;
  prune();var js=JSON.stringify([ST.ord,ST.out,ST.ot]);if(js!==X._mjs){X._mjs=js;save("klb.menu",ST);}touchG();paint(); /* tarif adımı değişince diske yazma */
  if(back){clearTimeout(putT);putT=setTimeout(function(){if(X.put)X.put("menu",ST);},400);}
  /* yalnızca son 2 dakikadaki değişiklikler duyurulur (cihaz yeniden açılınca eski "hazır"lar tekrar okunmasın) */
  ST.ord.forEach(function(o){var was=old[o.k],fresh=Math.abs(Date.now()-(o.u||o.t||0))<120e3;if(was===undefined&&o.st==="y"&&fresh)newOrderNote(o,false);if(o.st==="ok"&&was!=="ok"&&fresh)readyNote(o);});
  paintPrepCard();
};

/* ================= renk ve bardak çizimi ================= */
function hex(c){c=c.replace("#","");return [parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function mixCol(r){
  var s=[0,0,0],w=0;r.i.forEach(function(e){var v=IV[pick(e[0])||e[0].split("|")[0]],ml=+e[1]||(v.id==="kahve"?45:v.id==="sut"?(/\d+/.test(e[1])?+String(e[1]).match(/\d+/)[0]:30):60),k=v.mix?.35:v.syr?2.2:v.id==="kahve"?3:1,c=hex(v.col);for(var j=0;j<3;j++)s[j]+=c[j]*ml*k;w+=ml*k;});
  if(r.x)r.x.forEach(function(e){if(+e[1]){var k=.25;[240,240,236].forEach(function(c,j){s[j]+=c*e[1]*k;});w+=e[1]*k;}});
  return "rgb("+s.map(function(x){return Math.round(x/w);}).join(",")+")";
}
var gid=0;
function shade(c,f){var m=c.match(/\d+/g).map(Number);return "rgb("+m.map(function(x){return Math.max(0,Math.min(255,Math.round(x*f)));}).join(",")+")";}
function glassSVG(r){
  var col=mixCol(r),g=r.g,id="mg"+(++gid),has=function(k){return r.i.some(function(e){return e[0].indexOf(k)>-1;});};
  var fizz=r.i.some(function(e){var v=IV[e[0].split("|")[0]];return v.mix||v.id==="brut";}),ice=/highball|rocks|raki|pitcher|latte/.test(g)&&r.m!=="pour"&&r.t.indexOf("sicak")<0,mint=has("nane"),lime=has("lime")||has("soda");
  var S={ /* [bardak yolu, sıvı yolu, sıvının üst y'si, kenar x1,x2] */
    highball:["M32 16 L36 110 Q50 114 64 110 L68 16","M34.5 40 L37.5 107 Q50 111 62.5 107 L65.5 40Z",40,34,66],
    rocks:["M26 52 L30 108 Q50 113 70 108 L74 52","M28 66 L31.5 105 Q50 110 68.5 105 L72 66Z",66,28,72],
    wine:["M30 18 Q28 62 50 70 Q72 62 70 18 M50 70 L50 104 M36 108 Q50 102 64 108","M30.6 40 Q31 61 50 67 Q69 61 69.4 40Z",40,31,69],
    flute:["M40 12 Q38 64 50 74 Q62 64 60 12 M50 74 L50 104 M38 108 Q50 102 62 108","M40.4 26 Q40 62 50 70 Q60 62 59.6 26Z",26,40,60],
    coupe:["M22 40 Q24 66 50 68 Q76 66 78 40 M50 68 L50 104 M36 108 Q50 102 64 108","M24 46 Q28 64 50 65 Q72 64 76 46Z",46,24,76],
    shot:["M36 64 L39 108 Q50 111 61 108 L64 64","M37.5 76 L40 106 Q50 109 60 106 L62.5 76Z",76,38,62],
    raki:["M39 12 L40 110 Q50 113 60 110 L61 12","M39.6 34 L40.6 107 Q50 110 59.4 107 L60.4 34Z",34,40,60],
    pitcher:["M28 22 L24 108 Q50 114 76 108 L72 22 L80 16 M76 40 Q92 44 90 64 Q88 80 74 84","M27.2 42 L25.6 105 Q50 111 74.4 105 L72.8 42Z",42,27,73],
    cup:["M24 62 L28 100 Q50 106 72 100 L76 62 M75 70 Q90 71 88 82 Q86 92 73 92 M14 106 Q50 114 86 106","M25.4 70 L28.6 98 Q50 103 71.4 98 L74.6 70Z",70,26,74],
    demi:["M32 72 L35 102 Q50 106 65 102 L68 72 M67 78 Q78 79 77 87 Q76 94 66 94 M22 108 Q50 114 78 108","M33.2 80 L35.6 100 Q50 104 64.4 100 L66.8 80Z",80,34,66],
    latte:["M36 10 L38 110 Q50 113 62 110 L64 10","M36.8 30 L38.6 107 Q50 110 61.4 107 L63.2 30Z",30,37,63],
    mug:["M28 34 L30 108 Q50 112 70 108 L72 34 M71 50 Q88 52 86 70 Q84 86 70 88","M29.2 50 L31 105 Q50 109 69 105 L70.8 50Z",50,29,71]
  }[g]||null;if(!S)S=["M32 16 L36 110 Q50 114 64 110 L68 16","M34.5 40 L37.5 107 Q50 111 62.5 107 L65.5 40Z",40,34,66];
  var o='<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="'+id+'" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="'+shade(col,1.12)+'" stop-opacity=".95"/><stop offset="1" stop-color="'+shade(col,.62)+'"/></linearGradient>'+
    '<radialGradient id="'+id+'h" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
    '<ellipse cx="50" cy="114" rx="30" ry="3.5" fill="#000" opacity=".35"/>';
  if(r.m==="layer"&&r.id==="m_gun")o+='<path d="'+S[1]+'" fill="url(#'+id+')"/><path d="M36.9 86 L37.5 107 Q50 111 62.5 107 L63.1 86Z" fill="#c5214a" opacity=".85"/>';
  else if(r.m==="layer")o+='<path d="'+S[1]+'" fill="#d39a2c"/><path d="M38.8 94 L40 106 Q50 109 60 106 L61.2 94Z" fill="#4a2614"/>';
  else o+='<path d="'+S[1]+'" fill="url(#'+id+')"/>';
  var top=S[2],x1=S[3],x2=S[4],w=x2-x1;
  o+='<path d="M'+(x1+1)+' '+top+' Q50 '+(top+2.5)+' '+(x2-1)+' '+top+'" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" fill="none"/>';
  if(ice){for(var k=0;k<(g==="rocks"?2:3);k++){var ix=x1+4+((k*13)%Math.max(8,w-16)),iy=top+4+k*(g==="rocks"?12:15);o+='<rect x="'+ix+'" y="'+iy+'" width="'+Math.min(13,w*.42)+'" height="'+Math.min(12,w*.38)+'" rx="2.5" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-opacity=".45" stroke-width=".8" transform="rotate('+(k%2?12:-9)+' '+(ix+6)+' '+(iy+6)+')"/>';}}
  if(fizz){for(var b=0;b<9;b++){var bx=x1+3+((b*37)%Math.max(6,w-6)),by=top+8+((b*23)%60);if(by<106)o+='<circle cx="'+bx+'" cy="'+by+'" r="'+(0.8+(b%3)*.45)+'" fill="#fff" opacity=".55"><animate attributeName="cy" values="'+by+';'+(top+2)+'" dur="'+(2.2+(b%4)*.6)+'s" repeatCount="indefinite"/></circle>';}}
  if(has("kahve")||has("sut")){if(has("sut")&&r.g!=="demi")o+='<path d="M'+(x1+1)+' '+top+' L'+(x2-1)+' '+top+' L'+(x2-1.4)+' '+(top+(g==="latte"?24:9))+' L'+(x1+1.4)+' '+(top+(g==="latte"?24:9))+'Z" fill="#f6efe2" opacity=".92"/>'+(g==="latte"&&has("kahve")?'<path d="M'+(x1+1.6)+' '+(top+46)+' L'+(x2-1.6)+' '+(top+46)+' L'+(x2-2)+' '+(top+62)+' L'+(x1+2)+' '+(top+62)+'Z" fill="#6b4226" opacity=".85"/>':"");
    else if(r.g!=="highball")o+='<ellipse cx="50" cy="'+(top+1)+'" rx="'+(w/2-1.5)+'" ry="2.6" fill="#c08a52" opacity=".9"/>';
    if(r.t.indexOf("sicak")>-1)o+='<path d="M44 '+(top-8)+' q-4 -7 0 -14 M52 '+(top-10)+' q-4 -7 0 -14" stroke="#f3d9a0" stroke-opacity=".5" stroke-width="1.6" fill="none" stroke-linecap="round"><animate attributeName="opacity" values=".2;.9;.2" dur="3s" repeatCount="indefinite"/></path>';}
  if(r.m==="warm")o+='<path d="M42 28 q-4 -7 0 -14 M50 26 q-4 -7 0 -14 M58 28 q-4 -7 0 -14" stroke="#f3d9a0" stroke-opacity=".5" stroke-width="1.6" fill="none" stroke-linecap="round"><animate attributeName="opacity" values=".2;.9;.2" dur="3s" repeatCount="indefinite"/></path>';
  if(lime&&/highball|rocks|wine|coupe|pitcher/.test(g)){var lx=x2-3,ly=top-6;o+='<circle cx="'+lx+'" cy="'+ly+'" r="8" fill="#c9dc4a" stroke="#eef6b0" stroke-width="1.2"/><path d="M'+lx+' '+(ly-7)+'V'+(ly+7)+'M'+(lx-7)+' '+ly+'H'+(lx+7)+'M'+(lx-5)+' '+(ly-5)+'L'+(lx+5)+' '+(ly+5)+'M'+(lx+5)+' '+(ly-5)+'L'+(lx-5)+' '+(ly+5)+'" stroke="#eef6b0" stroke-width=".7"/>';}
  if(mint)o+='<path d="M'+(x1+6)+' '+(top-2)+' q4 -12 12 -12 q-2 9 -12 12Z" fill="#3fae5a"/><path d="M'+(x1+9)+' '+(top-1)+' q-6 -9 -2 -16 q6 6 2 16Z" fill="#2c8c45"/>';
  o+='<path d="'+S[0]+'" fill="url(#'+id+'h)" stroke="#f3d9a0" stroke-opacity=".85" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return o;
}
function bottleSVG(v){
  var id="mb"+(++gid),c=v.col,syr=v.syr,mix=v.mix,body=syr?"M38 40 Q36 46 36 54 L36 108 Q50 112 64 108 L64 54 Q64 46 62 40 L58 32 L58 18 L42 18 L42 32Z":"M42 10 L42 34 Q30 42 30 56 L30 108 Q50 113 70 108 L70 56 Q70 42 58 34 L58 10Z";
  return '<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="'+id+'" x1="0" x2="1"><stop offset="0" stop-color="'+c+'" stop-opacity=".75"/><stop offset=".45" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity=".6"/></linearGradient></defs>'+
    '<ellipse cx="50" cy="113" rx="26" ry="3" fill="#000" opacity=".35"/><path d="'+body+'" fill="url(#'+id+')" stroke="#f3d9a0" stroke-opacity=".8" stroke-width="1.6"/>'+
    '<rect x="'+(syr?40:41)+'" y="'+(syr?12:5)+'" width="'+(syr?20:18)+'" height="'+(syr?8:8)+'" rx="2" fill="'+(mix?"#2b6f9e":"#2a1b10")+'" stroke="#f3d9a0" stroke-opacity=".6"/>'+
    '<rect x="'+(syr?38:33)+'" y="62" width="'+(syr?24:34)+'" height="30" rx="3" fill="#f6efe2" opacity=".92"/><text x="50" y="80" text-anchor="middle" font-family="Georgia,serif" font-size="'+(syr?5.5:6.5)+'" fill="#3a2614">'+esc(v.n.split(" ").slice(-1)[0].slice(0,11))+'</text>'+
    '<path d="M'+(syr?40:34)+' 50 L'+(syr?40:34)+' 104" stroke="#fff" stroke-opacity=".25" stroke-width="2.5"/></svg>';
}
/* Fotoğraf sırası: tarifin kendi fotoğrafı (menu/r_<id>.jpg) → eski temsili fotoğraf → barın çizimi */
var NOPH=load("klb.mnoph",{});
X.mimgErr=function(img){
  var a=img.getAttribute("data-alt"),p=img.parentNode,rid=p&&p.getAttribute("data-rid");
  if(rid&&img.src.indexOf("r_"+rid+".jpg")>-1&&!NOPH[rid]){NOPH[rid]=1;try{save("klb.mnoph",NOPH);}catch(e){}}
  if(a){img.removeAttribute("data-alt");img.src=a;return;}
  if(p){p.classList.add("svg");p.innerHTML=p.getAttribute("data-svg")||"";}
};
function picHTML(r,cls){
  var own=NOPH[r.id]?"":"menu/r_"+r.id+".jpg",alt=r.img?imgUrl(r.img):"",src=own||alt;
  if(!src)return '<div class="'+cls+' svg">'+glassSVG(r)+'</div>';
  return '<div class="'+cls+'" data-rid="'+r.id+'"><img loading="lazy" decoding="async" alt="" src="'+src+'"'+(own&&alt?' data-alt="'+alt+'"':"")+' onerror="KLBX.mimgErr(this)"></div>';
}
function pic(r,cls){var h=picHTML(r,cls);if(h.indexOf("<img")<0)return h;var d=mk("div");d.innerHTML=h;d.firstChild.setAttribute("data-svg",glassSVG(r));return d.innerHTML;}
var RC={};try{fetch("menu/r_credits.json",{cache:"no-cache"}).then(function(x){return x.ok?x.json():{};}).then(function(j){if(!j||typeof j!=="object")return;RC=j;var n={};R.forEach(function(r){if(!RC[r.id])n[r.id]=1;});var ch=JSON.stringify(n)!==JSON.stringify(NOPH);NOPH=n;if(ch)save("klb.mnoph",NOPH);if(ch&&typeof paint==="function")paint();}).catch(function(){});}catch(e){}
function invPic(v){if(!v.img)return '<div class="mipic svg">'+bottleSVG(v)+'</div>';var d=mk("div");d.innerHTML='<div class="mipic"><img loading="lazy" alt="" src="'+imgUrl(v.img)+'" onerror="this.parentNode.classList.add(\'svg\');this.parentNode.innerHTML=this.parentNode.getAttribute(\'data-svg\')"></div>';d.firstChild.setAttribute("data-svg",bottleSVG(v));return d.innerHTML;}

/* ================= tarif adımları ================= */
function qty(v){return typeof v==="number"?v+" ml":String(v);}
function ingLine(e){var v=IV[pick(e[0])||e[0].split("|")[0]];return {n:v.n,ml:e[1],v:v};}
function steps(r){
  if(r.st)return r.st.map(function(x){var m=x.match(/(\d+)\s*saniye/);return {x:x,tm:m&&/çalkala|karıştır/i.test(x)?+m[1]:0};});
  var ing=r.i.map(ingLine),base=ing.filter(function(e){return !e.v.mix;}),tops=ing.filter(function(e){return e.v.mix;}),L=[];
  function adds(list){list.forEach(function(e){L.push({x:e.ml+" ml "+e.n+" ekle."});});}
  if(r.m==="build"){L.push({x:({highball:"Uzun bardağı",rocks:"Tumbleri",wine:"Şarap kadehini",coupe:"Kadehi",latte:"Latte bardağını",cup:"Fincanı",mug:"Bardağı",pitcher:"Sürahiyi"}[r.g]||"Bardağı")+" buzla doldur."});adds(base);tops.forEach(function(e){L.push({x:"Üstünü "+e.ml+" ml "+e.n+" ile tamamla."});});L.push({x:"Bar kaşığıyla iki tur nazikçe karıştır; gazı kaçmasın."});}
  else if(r.m==="shake"){L.push({x:"Shaker'ı buzla doldur (shaker yoksa kapaklı kavanoz olur)."});adds(base);L.push({x:"15 saniye sertçe çalkala.",tm:15});L.push({x:{coupe:"Soğutulmuş coupe kadehe süz (buzsuz).",shot:"Soğutulmuş shot bardağına süz (buzsuz).",flute:"Soğutulmuş flüte süz.",rocks:"Buzlu tumblera süz.",highball:"Buzlu uzun bardağa süz.",wine:"Buzlu şarap kadehine süz.",latte:"Buzlu latte bardağına süz.",pitcher:"Buzlu sürahiye süz.",raki:"Rakı kadehine süz."}[r.g]||"Bardağa süz."});tops.forEach(function(e){L.push({x:"Üstüne "+e.ml+" ml "+e.n+" ekle."});});}
  else if(r.m==="stir"){L.push({x:"Karıştırma bardağına (ya da büyük bir bardağa) buz koy."});adds(base);L.push({x:"30 saniye bar kaşığıyla karıştır: soğusun, hafif sulansın.",tm:30});L.push({x:"Tek büyük buzlu tumblera süz."});}
  else if(r.m==="flute"){var sy=base.filter(function(e){return e.v.syr;});sy.forEach(function(e){L.push({x:"Soğuk flütün dibine "+e.ml+" ml "+e.n+" koy."});});base.filter(function(e){return !e.v.syr;}).forEach(function(e){L.push({x:"Flütü eğerek ~"+e.ml+" ml "+e.n.replace(/ \(.*\)$/,"").toLocaleLowerCase("tr")+" ile yavaşça doldur; köpük taşmasın."});});L.push({x:"Karıştırma; kabarcıklar kendisi karıştırır."});}
  else if(r.m==="pour"){L.push({x:"Şişeyi "+(r.tmp||"uygun")+" serinlikte aç."});L.push({x:"Kadehe "+ing[0].ml+" ml koy"+(r.g==="wine"?"; kadehi en fazla üçte bir doldur, şarap nefes alsın.":".")});if(r.pair)L.push({x:"Yanına: "+r.pair+"."});}
  else if(r.m==="neat"){L.push({x:"Tumblera tek büyük buz koy (ya da sek iç)."});L.push({x:ing[0].ml+" ml "+ing[0].n+" koy."});L.push({x:"İstersen birkaç damla su ekle; aromayı açar."});}
  else if(r.m==="raki"){var w=(r.x&&r.x[0]&&r.x[0][1])||80;L.push({x:"Rakı kadehine "+ing[0].ml/10+" cl "+ing[0].n+" koy."});L.push({x:"Üzerine "+w/10+" cl soğuk su ekle; beyazlaşmasını izle."});L.push({x:"Buzu en son at. Önce buz konursa rakı kristalleşir."});if(r.pair)L.push({x:"Yanına: "+r.pair+"."});}
  if(r.gar)L.push({x:r.gar+" ile süsle."});
  return L;
}

/* ================= öneri motoru ================= */
function memProfile(who){
  var m=who&&X.memOf?X.memOf(who):null,p={},fav=[];if(!m||!m.d)return {p:p,fav:fav};
  Object.keys(m.d).forEach(function(nm){var r=R.filter(function(x){return x.n===nm;})[0];if(!r)return;fav.push(r);r.t.forEach(function(t){p[t]=(p[t]||0)+m.d[nm];});});
  return {p:p,fav:fav,notes:(m.notes||[]).join(" ")};
}
function gen(n){n=String(n||"");var v=(n.toLocaleLowerCase("tr").match(/[aıoueiöü]/g)||["e"]).pop(),h={a:"ı","ı":"ı",o:"u",u:"u",e:"i",i:"i","ö":"ü","ü":"ü"}[v];return n+"'"+(/[aıoueiöü]$/i.test(n)?"n":"")+h+"n";}
function suggest(o){
  o=o||{};var tags=o.tags||[],hr=new Date().getHours(),mo=new Date().getMonth(),winter=mo>=10||mo<=1;
  var mp=memProfile(o.who),recent={};ST.ord.forEach(function(x){if(Date.now()-x.t<2*3600e3)recent[x.r]=1;});
  var cand=R.filter(function(r){return avail(r)&&(o.al===false?r.s===0:o.al===true?r.s>0:true)&&(!o.cat||inCat(r,o.cat));});
  var sc=cand.map(function(r){
    var s=Math.random()*.8,why=[];
    var hit=tags.filter(function(t){return r.t.indexOf(t)>-1;});
    if(tags.length){s+=hit.length*3;if(!hit.length)s-=6;else why.push(hit.map(function(t){return TAG[t];}).join(" ve "));}
    if(tags.indexOf("sert")<0&&tags.indexOf("hafif")>-1&&r.s>=3)s-=3;
    if(!tags.length){
      if(hr>=16&&hr<20&&r.s<=1){s+=1;why.push("akşamüstüne hafif");}
      if((hr>=23||hr<4)&&(r.c==="shot"||r.s>=3)){s+=1;why.push("gece yarısına");}
      if(winter&&r.t.indexOf("sicak")>-1){s+=1.5;why.push("kış akşamına sıcak");}
      if(r.c==="sicak"&&r.s===0&&r.t.indexOf("kahve")>-1){if(hr>=13&&hr<19){s+=1.2;why.push("öğleden sonra kahvesi");}else if(hr>=22||hr<5)s-=1.5;}
      if(r.c==="imza"){s+=1.2;if(!why.length)why.push("barın imzası");}
      if(r.c==="sarap"||r.c==="sek")s-=.6;
    }
    var mt=0;r.t.forEach(function(t){mt+=mp.p[t]||0;});if(mt){s+=Math.min(3,mt*.6);}
    var fv=mp.fav.filter(function(f){return f!==r&&f.t.some(function(t){return r.t.indexOf(t)>-1;});})[0];
    if(mp.fav.indexOf(r)>-1){s+=.5;why.push(gen(o.who)+" favorisi");}else if(fv&&mt)why.push(gen(o.who)+" sevdiği "+fv.n+" tadında");
    if(mp.notes&&r.i.some(function(e){return IV[e[0].split("|")[0]].a.some(function(a){return (" "+nrm(mp.notes)+" ").indexOf(" "+a)>-1&&new RegExp("(^|\\s)"+a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(\\s|$|[a-z]{0,3}\\s)").test(" "+nrm(mp.notes)+" ");});})){s+=2;why.push(o.who+" bunu sever");}
    if(recent[r.id]){s-=2;}
    return {r:r,s:s,why:why.slice(0,2).join(", ")};
  }).sort(function(a,b){return b.s-a.s;});
  return sc.slice(0,o.n||3);
}
X.menuSuggest=suggest;

/* ================= stil ================= */
var css=mk("style");css.textContent=[
".mtop{display:grid;gap:1rem;margin-bottom:.4rem}",
".mmood{border:1px solid var(--line2);border-radius:1.1rem;padding:.9rem 1rem;background:linear-gradient(165deg,#2a1a0e,#140d08)}.mmood .hd{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;margin-bottom:.6rem}.mmood .hd p{margin:0;flex:1;min-width:12rem;font-size:.8rem;color:var(--muted)}",
".mmood h4{margin:0;font-family:var(--serif);font-size:1.5rem;color:var(--gold1);font-weight:700}",
".mchips{display:flex;flex-wrap:wrap;gap:.45rem}.mchips button{padding:.45rem .85rem;border-radius:999px;border:1px solid var(--line);background:rgba(0,0,0,.25);color:var(--muted);font-size:.85rem;cursor:pointer}",
".mchips button.on{border-color:var(--gold2);color:#1a120b;background:linear-gradient(180deg,#f3d9a0,#cfa55c)}",
".mwho{margin-top:.6rem}.mwho .lbl{font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:var(--gold3);margin-right:.3rem}",
".msug{display:grid;grid-template-columns:repeat(auto-fit,minmax(13rem,1fr));gap:.7rem;margin-top:.8rem}",
".msug .sc{display:flex;gap:.7rem;align-items:center;padding:.6rem;border-radius:.9rem;border:1px solid var(--line2);background:rgba(0,0,0,.25);cursor:pointer;animation:pin .45s ease}",
".msug .sc .mpic{width:4.2rem;height:4.2rem;flex:0 0 auto;border-radius:.7rem}.msug .sc b{display:block;font-family:var(--serif);font-size:1.15rem;color:var(--gold1)}.msug .sc span{font-size:.75rem;color:var(--muted)}",
".mgrp{display:grid;grid-template-columns:repeat(auto-fit,minmax(10.5rem,1fr));gap:.7rem;margin:1rem 0 .4rem}",
".mgrp button{display:flex;flex-direction:column;align-items:center;gap:.3rem;padding:1rem .6rem .9rem;border-radius:1.1rem;border:1px solid var(--line);background:rgba(0,0,0,.32);color:#e9dcc2;cursor:pointer;font:inherit;text-align:center}",
".mgrp button b{font-family:var(--serif);font-size:1.25rem;font-weight:700;color:var(--gold1);line-height:1.15}.mgrp button i{font-style:normal;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;padding:.18rem .6rem;border-radius:999px;border:1px solid currentColor}",
".mgrp button em{font-style:normal;font-size:.75rem;opacity:.65}.mgrp .al0 i,.mtg.al0{color:#8fdca8}.mgrp .al1 i,.mtg.al1{color:#f0b56a}.mgrp .al2 i,.mtg.al2{color:#e8cf8e}",
".mgrp button.on{border-color:var(--gold2);background:linear-gradient(180deg,rgba(243,217,160,.22),rgba(207,165,92,.12));box-shadow:0 0 0 2px var(--gold2) inset,0 0 1.4rem -.4rem var(--gold-g)}",
".mgrp button:focus-visible{outline:3px solid var(--gold1);outline-offset:2px}",
".mtg{font-size:.78rem!important;letter-spacing:.12em;text-transform:uppercase;padding:.2rem .7rem;border-radius:999px;border:1px solid currentColor}",
".msub{display:flex;align-items:baseline;gap:.7rem;margin:1.3rem 0 .6rem;font-family:var(--serif);font-size:1.25rem;color:#e9dcc2;font-weight:600;border-bottom:1px solid var(--line);padding-bottom:.35rem}.msub span{font-family:Inter,sans-serif;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}",
".mcard .str.s0{color:#8fdca8}",
".mcats{display:flex;gap:.5rem;overflow-x:auto;padding:.5rem .1rem .7rem;scrollbar-width:none;position:sticky;top:0;z-index:5;background:linear-gradient(180deg,rgba(9,6,4,.97),rgba(9,6,4,.88) 75%,transparent)}",
".mcats::-webkit-scrollbar{display:none}.mcats button{flex:0 0 auto;display:flex;align-items:center;gap:.45rem;padding:.62rem 1.05rem;border-radius:999px;border:1px solid var(--line);background:rgba(0,0,0,.3);color:#d9c7a6;font-size:.95rem;cursor:pointer;letter-spacing:.02em}.mcats button i{font-style:normal;font-size:1.1rem}.mcats button em{font-style:normal;font-size:.72rem;color:var(--faint);margin-left:.1rem}",
".mcats button.on{color:#1a120b;border-color:var(--gold2);background:linear-gradient(180deg,#f3d9a0,#cfa55c);box-shadow:0 0 1.2rem -.4rem var(--gold-g)}.mcats button.on em{color:#4a3418}",
".mhead{display:flex;align-items:baseline;gap:.8rem;margin:1rem 0 .7rem}.mhead h3{margin:0;font-family:var(--serif);font-size:1.9rem;color:var(--gold1);font-weight:700;letter-spacing:.02em}.mhead span{font-size:.74rem;color:var(--muted);letter-spacing:.12em;text-transform:uppercase}",
".mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(13.5rem,1fr));gap:1rem}",
".mcard{position:relative;display:flex;flex-direction:column;padding:0;border-radius:1.15rem;overflow:hidden;border:1px solid var(--line);background:#120d09;cursor:pointer;text-align:left;color:inherit;font:inherit;transition:border-color .25s,box-shadow .25s,transform .25s}",
".mcard:hover,.mcard:focus{border-color:var(--gold2);box-shadow:0 0 1.8rem -.6rem var(--gold-g);outline:none}.mcard:active{transform:scale(.98)}.mcard.out{opacity:.4;filter:grayscale(.85)}",
".mpic{width:5.6rem;height:6.6rem;flex:0 0 auto;border-radius:.75rem;overflow:hidden;background:radial-gradient(circle at 50% 30%,#2a1c12,#0e0906)}.mpic img{width:100%;height:100%;object-fit:cover;display:block}.mpic.svg{padding:.25rem}.mpic svg{width:100%;height:100%;display:block}"+
".mcard .mpic{width:100%;height:auto;aspect-ratio:4/5;border-radius:0}.mcard .mpic.svg{padding:1.2rem 1.6rem .4rem}"+
".mcard .ph{position:relative}.mcard .ph::after{content:'';position:absolute;left:0;right:0;bottom:0;height:45%;background:linear-gradient(180deg,transparent,rgba(12,8,5,.92));pointer-events:none}"+
".mcard .str{position:absolute;top:.6rem;left:.6rem;z-index:1;padding:.22rem .6rem;border-radius:999px;font-size:.7rem;font-weight:600;letter-spacing:.06em;background:rgba(10,7,5,.78);border:1px solid currentColor}"+
".s0{color:#7fd39a}.s1{color:#f3d9a0}.s2{color:#f0a13c}.s3{color:#ff7b6b}"+
".mcard .nm{position:absolute;left:.8rem;right:.8rem;bottom:.55rem;z-index:1;font-family:var(--serif);font-size:1.45rem;line-height:1.02;color:#fff1d6;font-weight:700;text-shadow:0 2px 10px #000}",
".mcard .tx{min-width:0;display:flex;flex-direction:column;gap:.3rem;padding:.6rem .8rem .8rem}.mcard .gl{font-size:.68rem;color:var(--gold3);letter-spacing:.12em;text-transform:uppercase}",
".mcard .ds{font-size:.8rem;color:var(--muted);line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
".mcard .ig{display:none}.mcard .miss{font-size:.72rem;color:#e88}",
".mdots{display:inline-flex;gap:.18rem;vertical-align:middle}.mdots i{width:.42rem;height:.42rem;border-radius:50%;border:1px solid var(--gold2)}.mdots i.f{background:var(--gold2)}.mdots.z i{border-color:#5fb37a}.mdots.z i.f{background:#5fb37a}",
".mfoot{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;margin:1.6rem 0 .4rem}",
".mq{border:1px solid rgba(207,165,92,.55);border-radius:1.1rem;padding:.8rem 1rem;background:linear-gradient(165deg,#2a1a0e,#140d08)}",
".mq h4{margin:0 0 .5rem;display:flex;align-items:center;gap:.5rem;font-size:.66rem;letter-spacing:.24em;text-transform:uppercase;color:var(--gold3)}",
".mq .o{display:flex;align-items:center;gap:.6rem;padding:.5rem 0;border-top:1px solid var(--line)}.mq .o:first-of-type{border-top:0}.mq .o .mpic{width:2.8rem;height:3.2rem;border-radius:.5rem}",
".mq .o .w{flex:1;min-width:0}.mq .o b{display:block;color:var(--gold1);font-family:var(--serif);font-size:1.15rem}.mq .o span{font-size:.74rem;color:var(--muted)}.mq .o.h b::after{content:' · hazırlanıyor';font-family:inherit;font-size:.7rem;color:#e7b25a}",
".mbadge{position:absolute;top:-.2rem;right:1.1rem;min-width:1.15rem;height:1.15rem;padding:0 .3rem;border-radius:999px;background:#c5384a;color:#fff;font-size:.68rem;line-height:1.15rem;text-align:center;box-shadow:0 0 .6rem rgba(197,56,74,.7)}",
".sheet.wide{width:min(96vw,56rem);padding:0}"+
".mdet{display:grid;grid-template-columns:minmax(0,20rem) minmax(0,1fr);align-items:stretch}.mdet>.mpic{width:100%;height:100%;min-height:26rem;border-radius:0}.mdet .bd{padding:1.4rem 1.5rem 1.2rem;display:flex;flex-direction:column;gap:.2rem}",
"@media (max-width:700px){.mdet{grid-template-columns:1fr}.mdet>.mpic{height:auto;min-height:0;aspect-ratio:16/11}}",
".mdet h3{margin:0;font-family:var(--serif);font-size:2.3rem;line-height:1;color:var(--gold1)}.mdet .tags{display:flex;flex-wrap:wrap;gap:.4rem;margin:.6rem 0 .5rem}.mdet .tags span{padding:.25rem .65rem;border-radius:999px;border:1px solid var(--line2);font-size:.74rem;color:#d9c7a6}.mdet .tags span.str{border-color:currentColor;font-weight:600}"+
".mdet h5{margin:1rem 0 .35rem;font-size:.7rem;letter-spacing:.24em;text-transform:uppercase;color:var(--gold3);font-weight:600}",
".mdet ul{list-style:none;padding:0;margin:0}.mdet li{display:flex;align-items:center;gap:.7rem;padding:.42rem 0;border-bottom:1px dashed var(--line);font-size:1rem}.mdet li span{flex:1}.mdet li i{flex:0 0 .8rem;height:.8rem;border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.12)}.mdet li b{color:var(--gold1);font-weight:600;white-space:nowrap}.mdet li.no{color:#d77;text-decoration:line-through}",
".mdet ol{list-style:none;margin:0;padding:0;counter-reset:d}.mdet ol li{counter-increment:d;align-items:flex-start;border:0;padding:.35rem 0;font-size:.95rem;color:#e6d7bd;line-height:1.4}.mdet ol li::before{content:counter(d);flex:0 0 1.7rem;height:1.7rem;border-radius:50%;display:grid;place-items:center;background:rgba(207,165,92,.16);border:1px solid var(--gold3);color:var(--gold1);font-size:.85rem;font-weight:600}"+
".mdet .cta{position:sticky;bottom:-1.2rem;margin:1rem -1.5rem -1.2rem;padding:.9rem 1.5rem 1.1rem;background:linear-gradient(180deg,rgba(18,12,8,.6),#140d08 40%);display:flex;flex-wrap:wrap;gap:.6rem;border-top:1px solid var(--line)}.mdet .cta .b{flex:1 1 auto}.mcred{font-size:.62rem;color:var(--faint);margin-top:.5rem}",
".minv{display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:.55rem;max-height:62vh;overflow:auto;padding-right:.3rem}",
".minv .it{display:flex;align-items:center;gap:.6rem;padding:.45rem;border-radius:.8rem;border:1px solid var(--line);background:rgba(0,0,0,.25);cursor:pointer;text-align:left;color:inherit;font:inherit}",
".minv .it .mipic{width:2.8rem;height:3.4rem;flex:0 0 auto;border-radius:.5rem;overflow:hidden;background:#0e0906}.minv .it .mipic img{width:100%;height:100%;object-fit:cover}.minv .it .mipic svg{width:100%;height:100%}",
".minv .it b{display:block;font-size:.85rem;color:var(--gold1)}.minv .it span{font-size:.7rem;color:var(--muted)}.minv .it.out{border-color:#a33;background:rgba(160,40,40,.15)}.minv .it.out b{text-decoration:line-through;color:#e99}.minv .it em{margin-left:auto;font-style:normal;font-size:.7rem;color:#5fb37a}.minv .it.out em{color:#e77}",
/* adım adım hazırlık */
".mprep{position:fixed;inset:0;z-index:96;background:radial-gradient(ellipse at 30% 20%,#24160c,#080504 70%);display:none;padding:2.2rem 2.4rem calc(2rem + var(--safe-b,0px));overflow:auto}.mprep.on{display:block;animation:fin .4s ease}",
"@keyframes fin{from{opacity:0}to{opacity:1}}",
".mprep .in{max-width:70rem;margin:0 auto;display:grid;grid-template-columns:minmax(0,19rem) minmax(0,1fr);gap:2.2rem}@media (max-width:760px){.mprep .in{grid-template-columns:1fr}}",
".mprep .mpic{width:100%;height:22rem;border-radius:1.2rem}.mprep h2{margin:.8rem 0 .2rem;font-family:var(--serif);font-size:2.3rem;color:var(--gold1);line-height:1}.mprep .for{color:var(--gold3);letter-spacing:.16em;text-transform:uppercase;font-size:.75rem}",
".mprep ul{list-style:none;padding:0;margin:1rem 0 0}.mprep li{display:flex;justify-content:space-between;padding:.45rem 0;border-bottom:1px dashed var(--line);font-size:1.02rem}.mprep li b{color:var(--gold1)}",
".mprep .sts{display:flex;flex-direction:column;gap:.7rem;margin:0;padding:0;list-style:none;counter-reset:s}",
".mprep .sts li{counter-increment:s;display:flex;gap:1rem;align-items:flex-start;padding:1rem 1.2rem;border-radius:1rem;border:1px solid var(--line);font-size:1.25rem;line-height:1.35;color:var(--faint);transition:all .35s;justify-content:flex-start}",
".mprep .sts li::before{content:counter(s);flex:0 0 2.2rem;height:2.2rem;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line2);font-family:var(--serif);font-size:1.2rem;color:var(--gold2)}",
".mprep .sts li.cur{color:#fff4dc;border-color:var(--gold2);background:rgba(207,165,92,.1);font-size:1.6rem;box-shadow:0 0 2rem -.8rem var(--gold-g)}.mprep .sts li.cur::before{background:var(--gold2);color:#1a120b}.mprep .sts li.done{opacity:.5}.mprep .sts li.done::before{content:'✓'}",
".mprep .tmr{display:flex;align-items:center;gap:1rem;margin-top:1rem;font-family:var(--serif);font-size:2.6rem;color:var(--gold1)}.mprep .tmr svg{width:4.2rem;height:4.2rem}",
".mprep .brow{margin-top:1.4rem}",
/* TV: hazır anonsu ve "barda hazırlanıyor" kartı */
".mready{position:fixed;inset:0;z-index:97;display:flex;align-items:center;justify-content:center;background:rgba(5,4,3,.82);opacity:0;pointer-events:none;transition:opacity .8s}.mready.on{opacity:1;pointer-events:auto}",
".mready .bx{text-align:center;transform:scale(.9);transition:transform .8s cubic-bezier(.2,.9,.3,1.3)}.mready.on .bx{transform:none}.mready .mpic{width:15rem;height:18rem;margin:0 auto;border-radius:1.2rem;box-shadow:0 0 4rem -1rem var(--gold-g)}",
".mready .w{font-family:var(--serif);font-size:3.2rem;color:#f3d9a0;margin-top:1.2rem}.mready .d{font-size:1.4rem;color:var(--muted);margin-top:.3rem;letter-spacing:.08em}",
".mpcard{position:fixed;left:1.4rem;bottom:6.4rem;z-index:45;display:none;align-items:center;gap:.8rem;padding:.7rem 1rem .7rem .7rem;border-radius:1rem;border:1px solid var(--line2);background:rgba(14,9,6,.92);box-shadow:0 1rem 2.4rem rgba(0,0,0,.6);max-width:24rem}.mpcard.on{display:flex;animation:pin .5s ease}",
".mpcard .mpic{width:3.4rem;height:4rem;border-radius:.6rem}.mpcard .k{font-size:.6rem;letter-spacing:.22em;text-transform:uppercase;color:var(--gold3)}.mpcard b{display:block;font-family:var(--serif);font-size:1.2rem;color:var(--gold1)}.mpcard span{font-size:.75rem;color:var(--muted)}",
".mpcard .bar{height:.3rem;border-radius:1rem;background:rgba(207,165,92,.15);margin-top:.35rem;overflow:hidden}.mpcard .bar i{display:block;height:100%;background:var(--gold2);transition:width .5s}",
"body.tvmode .mgrid{grid-template-columns:repeat(auto-fill,minmax(12rem,1fr))}body.tvmode .sheet.wide{width:min(64vw,56rem)}"+
".mhow{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center;margin:.2rem 0 .2rem}.mhow span{display:flex;align-items:center;gap:.45rem;padding:.4rem .8rem .4rem .45rem;border-radius:999px;background:rgba(207,165,92,.08);border:1px solid var(--line);font-size:.85rem;color:#e6d7bd}.mhow b{width:1.5rem;height:1.5rem;border-radius:50%;display:grid;place-items:center;background:var(--gold2);color:#1a120b;font-size:.8rem}.mhow s{text-decoration:none;color:var(--gold3)}"+
".msrch{display:flex;align-items:center;gap:.6rem;padding:.55rem .9rem;border-radius:999px;border:1px solid var(--line2);background:rgba(0,0,0,.35)}.msrch input{flex:1;min-width:0;background:none;border:0;outline:none;color:#fff1d6;font:inherit;font-size:1rem}.msrch svg{width:1.2rem;height:1.2rem;color:var(--gold2);flex:0 0 auto}.msrch button{background:none;border:0;color:var(--muted);font-size:1.1rem;cursor:pointer}"+
".mprep .prog{display:flex;align-items:center;gap:.8rem;margin:0 0 1rem;font-size:.8rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold3)}.mprep .prog i{flex:1;height:.35rem;border-radius:1rem;background:rgba(207,165,92,.15);overflow:hidden}.mprep .prog i u{display:block;height:100%;background:var(--gold2);transition:width .4s}"
].join("\n");document.head.appendChild(css);

/* ================= Menü sekmesi ================= */
var V=$("#v-menu"),cat=load("klb.mcat2","kokteyl"),mood=[],who="",sugs=null;
function dots(s){var h='<span class="mdots'+(s?"":" z")+'" title="'+SL[s]+'">';for(var i=1;i<=3;i++)h+='<i class="'+(s>=i||!s&&i===1?"f":"")+'"></i>';return h+"</span>";}
function ingShort(r){return r.i.map(function(e){var v=IV[pick(e[0])||e[0].split("|")[0]];return v.syr||v.mix?v.n.replace(/^(Rioba|Fo) /,"").toLocaleLowerCase("tr"):v.n.replace(/ \(.*\)$/,"");}).join(" · ");}
var CI={imza:"glowing_star",sicak:"hot_beverage",kk:"bubble_tea",klasik:"cocktail_glass",sarapk:"champagne",sarap:"wine_glass",sek:"tumbler_glass",raki:"lion",shot:"high_voltage",alkolsuz:"tropical_drink",hepsi:"sparkles"};
/* ince altın çizgi simgeler (3D emoji yok) */
var LI={
 cocktail_glass:'<path d="M4 4h16l-8 9zM12 13v7M8 20h8M15.5 4l2-2"/><circle cx="17.6" cy="6.6" r="1.1"/>',
 tropical_drink:'<path d="M6 7h12l-1.6 12.2a2 2 0 0 1-2 1.8H9.6a2 2 0 0 1-2-1.8zM6.6 11.5h10.8M14 7l3-5"/><path d="M4.5 7a3 3 0 0 1 5-2.2"/>',
 hot_beverage:'<path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11.5h1.5a2.5 2.5 0 0 1 0 5H16.6M8 3.5c-.8 1 .8 2-0 3M12 3.5c-.8 1 .8 2 0 3"/>',
 bubble_tea:'<path d="M6 8h12l-1.5 12a1.5 1.5 0 0 1-1.5 1.3H9a1.5 1.5 0 0 1-1.5-1.3zM5.5 8h13M13 8l2-6"/><path d="M9.5 16.5h.01M12 18h.01M14.5 16.5h.01M7.2 12.5h9.6"/>',
 wine_glass:'<path d="M7 3h10c0 5-1.5 8.5-5 8.5S7 8 7 3zM12 11.5V20M8.5 21h7M7.4 6.5h9.2"/>',
 bellhop_bell:'<path d="M4 17h16M3 20h18M5.5 17a6.5 6.5 0 0 1 13 0M12 10.5V8.5M10.5 8.5h3"/>',
 magnifying_glass:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',
 mobile_phone:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
 package:'<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5zM3.5 7.5L12 12l8.5-4.5M12 12v9M7.7 5.3l8.6 4.5"/>'};
function ico(k,c){return '<svg class="'+(c||"fi")+' li" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(LI[k]||LI.cocktail_glass)+'</svg>';}
X.ico=ico;
if(!GV[cat])cat="kokteyl";
function card(r){
  var ok=avail(r);
  return '<button class="mcard'+(ok?"":" out")+'" data-r="'+r.id+'"><div class="ph">'+pic(r,"mpic")+'<span class="str s'+r.s+'">'+(r.s?"Alkollü · "+SL[r.s]:"Alkolsüz")+'</span><div class="nm">'+esc(r.n)+'</div></div><div class="tx"><div class="gl">'+esc(r.srv||GL[r.g])+'</div>'+(ok?'<div class="ds">'+esc(r.d)+'</div>':'<div class="miss">Stokta yok: '+esc(missing(r).join(", "))+'</div>')+'</div></button>';
}
var srch="";
function match(r,t){if(!t)return true;var h=nrm(r.n+" "+(r.a||[]).join(" ")+" "+ingShort(r)+" "+(CN[r.c]||"")+" "+r.t.map(function(x){return TAG[x]||x;}).join(" "));return t.trim().split(/\s+/).every(function(w){return h.indexOf(w)>-1;});}
function queueHTML(){
  var l=open();if(!l.length)return "";
  return '<div class="mq"><h4>🍸 Sipariş sırası · '+l.length+'</h4>'+l.map(function(o){var r=RV[o.r],m=Math.max(0,Math.round((Date.now()-o.t)/60000));
    return '<div class="o'+(o.st==="h"?" h":"")+'">'+pic(r,"mpic")+'<div class="w"><b>'+esc(r.n)+'</b><span>'+esc(o.w||"Misafir")+(o.src==="tel"?" · telefondan":"")+' · '+(m?m+" dk önce":"şimdi")+(o.not?' · “'+esc(o.not)+'”':"")+'</span></div>'+
      '<button class="b sm primary" data-prep="'+o.k+'">Hazırla</button><button class="b sm" data-ok="'+o.k+'">Hazır</button><button class="b sm" data-x="'+o.k+'" aria-label="İptal">✕</button></div>';}).join("")+'</div>';
}
function moodHTML(){
  var g=X.guests?X.guests():[];
  return '<div class="mmood"><div class="hd">'+ico("bellhop_bell","fi lg")+'<h4>Kararsız mısın?</h4><p>Canının çektiğini seç, barmen stokta olanlardan 3 öneri getirsin.</p></div><div class="mchips" id="mMood">'+Object.keys(TAG).map(function(t){return '<button data-t="'+t+'" class="'+(mood.indexOf(t)>-1?"on":"")+'">'+TAG[t]+'</button>';}).join("")+'<button data-t="al0" class="'+(mood.indexOf("al0")>-1?"on":"")+'">alkolsüz</button></div>'+
    (g.length?'<div class="mchips mwho" id="mWho"><span class="lbl">Kimin için</span>'+g.map(function(n){return '<button data-w="'+esc(n)+'" class="'+(who===n?"on":"")+'">'+esc(n)+'</button>';}).join("")+'</div>':"")+
    '<div class="brow" style="margin-top:.8rem;justify-content:flex-start"><button class="b primary sm" id="mSug">Barmen önersin</button></div>'+
    (sugs?'<div class="msug">'+(sugs.length?sugs.map(function(x){return '<div class="sc" data-r="'+x.r.id+'" tabindex="0">'+pic(x.r,"mpic")+'<div><b>'+esc(x.r.n)+'</b><span>'+esc(x.why||x.r.d)+'</span></div></div>';}).join(""):'<span class="fun">Bu tarife uyan, stokta olan bir şey bulamadım. Bir seçimi kaldır.</span>')+'</div>':"")+'</div>';
}
var mDirty=false;
function paint(){
  paintBadge();paintTonight();
  if(!V)return;
  if(X.curTab&&X.curTab()!=="menu"&&V.innerHTML){mDirty=true;return;}mDirty=false;
  var ae=document.activeElement,fk=ae&&V.contains(ae)?(ae.id?"#"+ae.id:ae.dataset&&ae.dataset.r?'[data-r="'+ae.dataset.r+'"]':ae.dataset&&ae.dataset.c?'[data-c="'+ae.dataset.c+'"]':""):"";
  var y=window.scrollY,q=queueHTML();
  var nOut=Object.keys(ST.out).filter(function(k){return ST.out[k];}).length;
  V.innerHTML='<div class="sech"><i></i>Bar<i></i></div>'+
    '<div class="mhow"><span><b>1</b>İçeceği seç</span><s>›</s><span><b>2</b>Malzeme ve tarife bak</span><s>›</s><span><b>3</b>“Adım adım hazırla”: barmen sesli anlatır</span></div>'+
    '<div class="mtop" style="margin-top:.8rem">'+q+moodHTML()+'</div>'+
    '<div class="msrch" style="margin-top:1rem">'+ico("magnifying_glass","fi")+'<input id="mQ" type="search" enterkeyhint="search" autocomplete="off" placeholder="Ara: mojito, gin, kahve, şeftali…" value="'+esc(srch)+'">'+(srch?'<button id="mQx" aria-label="Temizle">✕</button>':"")+'</div>'+
    '<div class="mgrp" id="mCats">'+GROUPS.map(function(g){var n=R.filter(function(r){return inGroup(r,g.id)&&avail(r);}).length;return '<button data-c="'+g.id+'" class="al'+g.al+(cat===g.id&&!srch?" on":"")+'">'+ico(g.ic,"fi lg")+'<b>'+g.n+'</b><i>'+g.tg+'</i><em>'+n+' çeşit</em></button>';}).join("")+'</div>'+
    '<div id="mList">'+listHTML()+'</div>'+
    '<div class="mfoot"><button class="b sm" id="mStock">'+ico("package","fi sm")+' Stok'+(nOut?" · "+nOut+" bitti":"")+'</button>'+(APP&&X.guestQR?'<button class="b sm" id="mQR">'+ico("mobile_phone","fi sm")+' Menüyü telefona aç</button>':"")+'<button class="b sm" id="mCred">Görsel kaynakları</button></div>';
  window.scrollTo(0,y);
  if(fk){var f=V.querySelector(fk);if(f)try{f.focus({preventScroll:true});}catch(e){}}
}
function srt(l){return l.slice().sort(function(a,b){return (avail(b)?1:0)-(avail(a)?1:0);});}
function listHTML(){
  var t=srch?nrm(srch):"";
  if(t){var list=srt(R.filter(function(r){return match(r,t);}));
    return '<div class="mhead">'+ico("magnifying_glass","fi lg")+'<h3>“'+esc(srch.trim())+'” için</h3><span>'+list.filter(avail).length+' çeşit hazır</span></div>'+
      (list.length?'<div class="mgrid">'+list.map(card).join("")+'</div>':'<p class="mnote">Bulamadım. Başka bir kelime dene ya da mikrofona “Barmen, ne önerirsin?” de.</p>');}
  var g=GV[cat]||GROUPS[0],h='<div class="mhead">'+ico(g.ic,"fi lg")+'<h3>'+g.n+'</h3><span class="mtg al'+g.al+'">'+g.tg+'</span></div>';
  g.p.forEach(function(p){var l=srt(R.filter(function(r){return inPart(r,p[0]);}));if(!l.length)return;
    h+='<h4 class="msub">'+p[1]+'<span>'+l.filter(avail).length+' hazır</span></h4><div class="mgrid">'+l.map(card).join("")+'</div>';});
  return h;
}
setInterval(function(){if(mDirty&&X.curTab&&X.curTab()==="menu")paint();},400);
if(V){
  V.addEventListener("click",function(e){
    var t=e.target.closest("button,[data-r]");if(!t)return;
    var d=t.dataset;
    if(d.c){cat=d.c;srch="";save("klb.mcat2",cat);paint();var mc=$("#mCats");if(mc&&mc.getBoundingClientRect().top<0)mc.scrollIntoView({block:"start"});return;}
    if(t.id==="mQx"){srch="";paint();return;}
    if(d.t){var i=mood.indexOf(d.t);if(i>-1)mood.splice(i,1);else mood.push(d.t);sugs=null;runSug();return;}
    if(d.w!==undefined){who=who===d.w?"":d.w;runSug();return;}
    if(d.prep){var o=byKey(d.prep);if(o)openPrep(RV[o.r],o.w,o.k);return;}
    if(d.ok){setSt(d.ok,"ok");return;}
    if(d.x){if(!t.dataset.sure){t.dataset.sure="1";t.textContent="Sil?";setTimeout(function(){delete t.dataset.sure;t.textContent="✕";},4000);return;}setSt(d.x,"x");return;}
    if(d.r){detail(RV[d.r]);return;}
    if(t.id==="mSug"){runSug(true);return;}
    if(t.id==="mStock"){stock();return;}
    if(t.id==="mQR"){X.guestQR();return;}
    if(t.id==="mCred"){credits();return;}
  });
  V.addEventListener("input",function(e){if(e.target.id!=="mQ")return;srch=e.target.value;var l=$("#mList");if(l)l.innerHTML=listHTML();$$("#mCats button").forEach(function(b){b.classList.toggle("on",!srch&&b.dataset.c===cat);});});
  V.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.r&&e.target.tagName!=="BUTTON")detail(RV[e.target.dataset.r]);});
}
function runSug(force){if(!force&&!sugs&&!mood.length&&!who){paint();return;}sugs=suggest({tags:mood.filter(function(t){return t!=="al0";}),al:mood.indexOf("al0")>-1?false:null,who:who,n:3});paint();if(force)sfx("ding");}
function byKey(k){return ST.ord.filter(function(o){return o.k===k;})[0];}
function paintBadge(){
  var tb=$('.tab[data-tab="menu"]');if(!tb)return;var n=open().length,b=$(".mbadge",tb);
  if(!n){if(b)b.remove();return;}if(!b){b=mk("span","mbadge");tb.appendChild(b);}b.textContent=n;
}

/* ---------- ayrıntı ---------- */
function detail(r){
  if(!r)return;var ok=avail(r),mis=missing(r),g=X.guests?X.guests():[];
  var ing=r.i.map(function(e){var p=pick(e[0]),v=IV[p||e[0].split("|")[0]];return '<li class="'+(p?"":"no")+'"><i style="background:'+v.col+'"></i><span>'+esc(v.n)+'</span><b>'+esc(qty(e[1]))+'</b></li>';}).join("")+(r.x||[]).map(function(e){return '<li><i style="background:#cfe3ef"></i><span>'+esc(e[0])+'</span><b>'+esc(String(e[1]))+(+e[1]?" ml":"")+'</b></li>';}).join("");
  var own=!NOPH[r.id]&&RC[r.id],cred=own?"Fotoğraf: "+RC[r.id]:(r.img&&CR[r.img]?"Temsili fotoğraf: "+CR[r.img]+", Wikimedia Commons":"");
  var ML={build:"Bardakta hazırlanır",shake:"Çalkalanır",stir:"Karıştırılır",flute:"Flütte hazırlanır",pour:"Servis edilir",neat:"Sek / tek buz",raki:"Rakı usulü",machine:"Kahve makinesi",batch:"Sürahide",warm:"Isıtılır",layer:"Katmanlı"};
  modal('<div class="mdet">'+pic(r,"mpic")+'<div class="bd"><h3>'+esc(r.n)+'</h3><div class="tags"><span class="str s'+r.s+'">'+(r.s?"Alkollü · "+SL[r.s]:"Alkolsüz")+'</span><span>'+esc(r.srv||GL[r.g])+'</span>'+(ML[r.m]?'<span>'+ML[r.m]+'</span>':"")+'<span>'+esc(CN[r.c])+'</span>'+(r.tmp?'<span>'+esc(r.tmp)+'</span>':"")+'</div><p class="mnote" style="margin:0;font-size:.95rem">'+esc(r.d)+'</p>'+
    '<h5>Malzemeler</h5><ul>'+ing+'</ul>'+(r.gar?'<div class="mnote" style="margin-top:.4rem">Süs: '+esc(r.gar)+'</div>':"")+(r.pair?'<div class="mnote">Yanına: '+esc(r.pair)+'</div>':"")+
    (ok?"":'<div class="mnote" style="color:#e88;margin-top:.4rem">Stokta yok: '+esc(mis.join(", "))+'</div>')+
    '<h5>Hazırlanışı</h5><ol>'+steps(r).map(function(s){return "<li><span>"+esc(s.x)+"</span></li>";}).join("")+'</ol>'+
    (ok?(g.length?'<div class="mchips mwho" id="mdW" style="margin-top:.9rem"><span class="lbl">Kime</span>'+g.map(function(n){return '<button data-w="'+esc(n)+'">'+esc(n)+'</button>';}).join("")+'</div>':""):"")+
    (cred?'<div class="mcred">'+esc(cred)+'</div>':"")+
    '<div class="cta">'+(ok?'<button class="b primary" id="mdPrep">▶ Adım adım hazırla</button><button class="b" id="mdOrd">+ Sıraya ekle</button>':"")+'<button class="b" id="mdClose">Kapat</button></div></div></div>');
  var sh=$("#sheet");sh.classList.add("wide");sh.scrollTop=0;X.onCloseM=function(){sh.classList.remove("wide");};
  var sel="";
  $$("#mdW button").forEach(function(b){b.onclick=function(){sel=sel===b.dataset.w?"":b.dataset.w;$$("#mdW button").forEach(function(x){x.classList.toggle("on",x.dataset.w===sel);});};});
  var p=$("#mdPrep");if(p){p.onclick=function(){closeM();var k=null;if(sel){k=addOrder(r.id,sel,"bar",null,null,"h");}openPrep(r,sel,k);};setTimeout(function(){try{p.focus();}catch(e){}},60);}
  var o=$("#mdOrd");if(o)o.onclick=function(){addOrder(r.id,sel||"",  "bar");closeM();toast(r.n+(sel?" · "+sel:"")+" sıraya eklendi.");};
  $("#mdClose").onclick=closeM;
}

/* ---------- stok ---------- */
function stock(){
  function row(v){var o=outOf(v.id),n=R.filter(function(r){return r.i.some(function(e){return e[0].split("|").indexOf(v.id)>-1;});}).length;
    return '<button class="it'+(o?" out":"")+'" data-i="'+v.id+'">'+invPic(v)+'<div><b>'+esc(v.n)+'</b><span>'+esc(v.k)+' · '+n+' tarif</span></div><em>'+(o?"bitti":"var")+'</em></button>';}
  modal('<h3>Barın stoğu</h3><p class="mnote">Biten şişeye dokun: ona bağlı kokteyller menüden kalkar, misafir telefonlarında da görünmez. Yeni şişe gelince tekrar dokun. Sesle de olur: “Barmen, Jäger bitti” / “Jäger aldım”.</p><div class="minv" id="mInv">'+INV.map(row).join("")+'</div><div class="brow" style="margin-top:1rem"><button class="b primary" id="mInvOk">Tamam</button></div>');
  $("#mInv").onclick=function(e){var b=e.target.closest("[data-i]");if(!b)return;setOut(b.dataset.i,!outOf(b.dataset.i));b.outerHTML=row(IV[b.dataset.i]);};
  $("#mInvOk").onclick=closeM;
}
function setOut(id,on){if(on)ST.out[id]=1;else delete ST.out[id];ST.ot[id]=[on?1:0,Date.now()];commit();}
function credits(){
  var used={};INV.forEach(function(v){if(v.img)used[v.img]=v.n;});R.forEach(function(r){if(r.img&&!used[r.img])used[r.img]=r.n;});
  modal('<h3>Görsel kaynakları</h3><p class="mnote">Kokteyl fotoğrafları Pexels’ten (ücretsiz Pexels lisansı) ve temsilidir. Şişe fotoğrafları Wikimedia Commons’tan, özgür lisanslarla. Bar içindeki küçük simgeler: Microsoft Fluent Emoji, MIT lisansı.</p><div class="mnote" style="line-height:1.7">'+
    R.filter(function(r){return RC[r.id]&&!NOPH[r.id];}).map(function(r){return "<b>"+esc(r.n)+"</b>: "+esc(RC[r.id]);}).join("<br>")+(Object.keys(used).length?"<br><br>":"")+
    Object.keys(used).map(function(k){return "<b>"+esc(used[k])+"</b>: "+esc(CR[k]||"");}).join("<br>")+'</div><div class="brow" style="margin-top:1rem"><button class="b" id="mcOk">Kapat</button></div>');
  $("#mcOk").onclick=closeM;
}

/* ================= siparişler ================= */
function rk(){return Date.now().toString(36).slice(-5)+Math.random().toString(36).slice(2,5);}
function addOrder(rid,w,src,pid,note,st){
  var r=RV[rid];if(!r)return null;
  var o={k:rk(),r:rid,w:String(w||""),t:Date.now(),u:Date.now(),st:st||"y",src:src||"bar"};if(pid)o.pid=pid;if(note)o.not=String(note).slice(0,60);
  ST.ord.push(o);if(o.w&&X.memDrink)X.memDrink(o.w,r.n);commit();if(o.st==="y")newOrderNote(o,true);return o.k;
}
function setSt(k,st){var o=byKey(k);if(!o||RANK[st]<RANK[o.st]&&st!=="y")return;var was=o.st;o.st=st;o.u=Date.now();commit();if(st==="ok"&&was!=="ok")readyNote(o);}
function peerTV(){if(!APP||TV)return false;try{var i=JSON.parse(B.info()||"{}");return !!(i.peerOnline&&i.peerRole==="tv"&&i.peerPage);}catch(e){return false;}}
function newOrderNote(o,local){
  var r=RV[o.r];if(!r)return;
  if(!TV){sfx("ding");if(!local||o.src==="tel")toast("🍸 Yeni sipariş: "+(o.w?o.w+" · ":"")+r.n);}
  else if(o.src==="tel")toast("🍸 "+(o.w||"Misafir")+" "+r.n+" istedi.");
}
var rdy=mk("div","mready",'<div class="bx"></div>');document.body.appendChild(rdy);var rdyT=null;
function readyNote(o){
  var r=RV[o.r];if(!r)return;
  if(TV||!peerTV()){
    $(".bx",rdy).innerHTML=pic(r,"mpic")+'<div class="w">'+esc(o.w?o.w+", "+r.n+" hazır!":r.n+" hazır!")+'</div><div class="d">Afiyet olsun</div>';
    rdy.classList.add("on");sfx("ding");clearTimeout(rdyT);rdyT=setTimeout(function(){rdy.classList.remove("on");},7000);
    say((o.w?o.w+", ":"")+r.n+" hazır. Afiyet olsun.");
  }else toast("✓ "+r.n+(o.w?" · "+o.w:"")+" hazır. TV'de anons edildi.");
}
rdy.onclick=function(){rdy.classList.remove("on");};

/* ================= adım adım hazırlık ================= */
var pv=mk("div","mprep");document.body.appendChild(pv);
var PR=null,tmI=null;
function openPrep(r,w,k){
  if(!r)return;closeM();
  PR={r:r,w:w||"",k:k||null,L:steps(r),i:0};
  if(r.i.some(function(e){return e[0]==="kahve"||e[0]==="sut";})&&X.tapoList&&X.tapoSlot&&X.tapoReady&&X.tapoReady()){try{var bp=X.tapoList()[1];if(bp&&!bp.on&&X.tapoSlot(1,true))toast("Kahve makinesi açılıyor (Bar prizi). Isınması ~1 dk.");}catch(e){}}
  if(k){var o=byKey(k);if(o&&o.st==="y"){o.st="h";o.u=Date.now();}}
  var ing=r.i.map(function(e){var x=ingLine(e);return '<li><span>'+esc(x.n)+'</span><b>'+esc(qty(e[1]))+'</b></li>';}).join("")+(r.x||[]).map(function(e){return '<li><span>'+esc(e[0])+'</span><b>'+esc(String(e[1]))+(+e[1]?" ml":"")+'</b></li>';}).join("");
  pv.innerHTML='<div class="in"><div>'+pic(r,"mpic")+'<h2>'+esc(r.n)+'</h2><div class="for">'+(PR.w?esc(PR.w)+" için · ":"")+esc(r.srv||GL[r.g])+'</div><ul>'+ing+'</ul></div>'+
    '<div><div class="prog"><span id="mpN"></span><i><u id="mpU"></u></i></div><ol class="sts">'+PR.L.map(function(s){return "<li>"+esc(s.x)+"</li>";}).join("")+'</ol><div class="tmr" id="mTmr" style="display:none"></div>'+
    '<div class="brow" style="justify-content:flex-start"><button class="b" id="mpPrev">Geri</button><button class="b primary lg" id="mpNext">Sonraki</button><button class="b" id="mpClose">Kapat</button></div></div></div>';
  pv.classList.add("on");
  $("#mpPrev").onclick=function(){go(-1);};$("#mpNext").onclick=function(){go(1);};$("#mpClose").onclick=function(){closePrep(false);};
  step();commit();
}
function go(d){if(!PR)return;if(d>0&&PR.i>=PR.L.length-1){closePrep(true);return;}PR.i=Math.max(0,Math.min(PR.L.length-1,PR.i+d));step();}
function step(){
  if(!PR)return;var li=$$(".sts li",pv);li.forEach(function(l,j){l.classList.toggle("cur",j===PR.i);l.classList.toggle("done",j<PR.i);});
  var pn=$("#mpN"),pu=$("#mpU");if(pn)pn.textContent="Adım "+(PR.i+1)+" / "+PR.L.length;if(pu)pu.style.width=Math.round((PR.i+1)/PR.L.length*100)+"%";var c=li[PR.i];if(c&&c.scrollIntoView)c.scrollIntoView({block:"center",behavior:"smooth"});
  var nx=$("#mpNext");nx.textContent=PR.i>=PR.L.length-1?"Hazır! ✓":"Sonraki";try{nx.focus();}catch(e){}
  var s=PR.L[PR.i];clearInterval(tmI);var tm=$("#mTmr");tm.style.display="none";
  if(s.tm){var left=s.tm,tot=s.tm;tm.style.display="flex";var draw=function(){var a=left/tot,C=2*Math.PI*26;tm.innerHTML='<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="none" stroke="rgba(207,165,92,.2)" stroke-width="5"/><circle cx="30" cy="30" r="26" fill="none" stroke="#cfa55c" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-a))+'" transform="rotate(-90 30 30)"/></svg>'+left+" sn";};
    draw();tmI=setInterval(function(){left--;draw();if(left<=0){clearInterval(tmI);tm.innerHTML="Tamam! ✓";sfx("ding");try{navigator.vibrate&&navigator.vibrate(300);}catch(e){}}},1000);}
  if(load("klb.mspeak",true))say(s.x);
  ST.prep={r:PR.r.id,w:PR.w,i:PR.i,n:PR.L.length,at:Date.now(),dev:X.role||"web"};clearTimeout(putT);putT=setTimeout(function(){if(X.put)X.put("menu",ST);},300);
}
function closePrep(done){
  clearInterval(tmI);pv.classList.remove("on");if(!PR)return;var p=PR;PR=null;ST.prep=null;
  if(done){if(p.k)setSt(p.k,"ok");else{var nk=addOrder(p.r.id,p.w,"bar",null,null,"ok");readyNote(byKey(nk)||{r:p.r.id,w:p.w});}}
  else{if(p.k){var o=byKey(p.k);if(o&&o.st==="h"){o.st="y";o.u=Date.now();}}commit();}
}
X.menuPrepOn=function(){return !!PR;};
X.menuPrepClose=function(){if(PR)closePrep(false);else if(ST.prep&&ST.prep.dev===(X.role||"web")){ST.prep=null;commit();}};
/* geri tuşu önce hazırlık ekranını kapatsın */
(function(){var ob=X.back;X.back=function(){if(rdy.classList.contains("on")){rdy.classList.remove("on");return true;}if(PR&&!$(".fireov.on")){closePrep(false);return true;}return ob?ob.apply(this,arguments):false;};})();

/* TV: barda ne hazırlanıyor */
var pc=mk("div","mpcard");document.body.appendChild(pc);
function paintPrepCard(){
  var p=ST.prep,r=p&&RV[p.r];
  if(!TV||!r||PR||p.dev==="tv"||Date.now()-(p.at||0)>5*60e3){pc.classList.remove("on");return;}
  pc.innerHTML=pic(r,"mpic")+'<div><div class="k">Barda hazırlanıyor</div><b>'+esc(r.n)+'</b><span>'+(p.w?esc(p.w)+" için · ":"")+'adım '+(p.i+1)+'/'+p.n+'</span><div class="bar"><i style="width:'+Math.round((p.i+1)/p.n*100)+'%"></i></div></div>';
  pc.classList.add("on");
}
setInterval(paintPrepCard,20000);

/* ================= Salon: "Bu gece" kartına barmen önerisi ================= */
var tcard=null,tpick=null,tAt=0;
function paintTonight(){
  var tw=$(".tonight");if(!tw)return;
  if(!tcard){tcard=mk("div","tcard");tcard.id="mTon";tw.appendChild(tcard);tcard.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.id==="mtR"&&tpick)detail(tpick);if(b.id==="mtN"){tAt=0;paintTonight();}if(b.id==="mtM")X.showTab("menu");});}
  if(!tpick||!avail(tpick)||Date.now()-tAt>12*60e3){var s=suggest({n:1});tpick=s[0]?s[0].r:null;tAt=Date.now();var why=s[0]?s[0].why:"";tcard.setAttribute("data-why",why||"");}
  if(!tpick){tcard.style.display="none";return;}tcard.style.display="";
  tcard.innerHTML='<div class="k">Barmenin önerisi</div><div class="t">'+esc(tpick.n)+'</div><div class="d">'+esc(tcard.getAttribute("data-why")?tcard.getAttribute("data-why").charAt(0).toLocaleUpperCase("tr")+tcard.getAttribute("data-why").slice(1)+". ":"")+esc(tpick.d)+'</div>'+
    '<div class="rw"><button class="b primary sm" id="mtR">Tarif</button><button class="b sm" id="mtN">Başka</button><button class="b sm" id="mtM">Menü</button></div>';
}
setInterval(function(){if(Date.now()-tAt>12*60e3)paintTonight();},60000);

/* ================= misafir telefonları ================= */
var mcache=null;
function menuPub(){
  if(mcache)return mcache;
  var base="";try{base=/^https?:/.test(location.protocol)?new URL("menu/",location.href).href:"";}catch(e){}
  mcache={cats:GROUPS.filter(function(g){return R.some(function(r){return inGroup(r,g.id)&&avail(r);});}).map(function(g){return {id:g.id,n:g.n,tg:g.tg,al:g.al};}),tags:TAG,
    groups:GROUPS.map(function(g){return {id:g.id,n:g.n,tg:g.tg,al:g.al,p:g.p.map(function(p){return {n:p[1],ids:R.filter(function(r){return inPart(r,p[0])&&avail(r);}).map(function(r){return r.id;})};}).filter(function(p){return p.ids.length;})};}).filter(function(g){return g.p.length;}),
    items:R.filter(avail).map(function(r){return {id:r.id,n:r.n,c:groupOf(r),sc:r.c,d:r.d,s:r.s,t:r.t,g:r.srv||GL[r.g],ing:ingShort(r),col:mixCol(r),img:!base?"":!NOPH[r.id]?base+"r_"+r.id+".jpg":r.img?base+r.img+".jpg":""};})};
  return mcache;
}
if(X.G){
  X.G.addPub(function(pub){pub.menu=menuPub();});
  X.G.addPriv(function(id,o){var l=ST.ord.filter(function(x){return x.pid===id&&Date.now()-x.t<3*3600e3&&x.st!=="x";}).slice(-5);if(l.length)o.ord=l.map(function(x){return {n:RV[x.r].n,st:x.st,k:x.k};});});
  X.G.on("order",function(p,c){
    var r=RV[String(c.r||"")];if(!r)return {ok:false,err:"Menüde yok."};
    if(!avail(r))return {ok:false,err:r.n+" şu an yok, başka bir şey seç."};
    if(ST.ord.filter(function(x){return x.pid===p.id&&(x.st==="y"||x.st==="h");}).length>=3)return {ok:false,err:"Önce gelenler hazırlansın. Biraz bekle."};
    addOrder(r.id,p.n,"tel",p.id,c.not);
    return {ok:true,msg:r.n+" sıraya girdi. Hazır olunca haber vereceğiz."};
  });
  X.G.on("unorder",function(p,c){var o=byKey(String(c.k||""));if(!o||o.pid!==p.id||o.st!=="y")return {ok:false,err:"Bu artık iptal edilemez."};setSt(o.k,"x");return {ok:true,msg:"İptal edildi."};});
  X.G.on("suggest",function(p,c){var tg=String(c.t||"").split(",").filter(function(t){return TAG[t];});var s=suggest({tags:tg,al:c.al==="0"?false:null,who:p.n,n:3});return {ok:true,sug:s.map(function(x){return {id:x.r.id,why:x.why};})};});
}

/* ================= sesli komut ================= */
function nrm(s){return " "+String(s||"").toLocaleLowerCase("tr").replace(/[çÇ]/g,"c").replace(/[ğĞ]/g,"g").replace(/[ıİ]/g,"i").replace(/[öÖ]/g,"o").replace(/[şŞ]/g,"s").replace(/[üÜ]/g,"u").replace(/[âä]/g,"a").replace(/[’'`]/g,"").replace(/[^a-z0-9]+/g," ").trim()+" ";}
function aliasesR(r){var a=[nrm(r.n).trim()].concat((r.a||[]).map(function(x){return nrm(x).trim();}));a.push(nrm(r.n.replace(/ Kafkas$/,"").replace(/ \(.*\)$/,"")).trim());return a;}
function best(t,list,al){var b=null,bl=0;list.forEach(function(x){al(x).forEach(function(a){a=a.trim();if(a.length>2&&a.length>bl&&new RegExp(" "+a.replace(/ /g," ")+"[a-z]{0,4} ").test(t)){b=x;bl=a.length;}});});return b;}
function findInv(t){return best(t,INV,function(v){return v.a.concat([nrm(v.n).trim()]);});}
function findRec(t){return best(t,R,aliasesR);}
function moodOf(t){var m=[];[["ferah","ferah|serin|hafif bir sey|ferahlat"],["tatli","tatli"],["eksi","eksi"],["sert","sert|guclu|kuvvetli"],["meyveli","meyveli|meyve"],["hafif","hafif|az alkol"],["sicak","sicak|isit|usudum"],["bitkisel","bitkisel"],["paylasim","paylas|surahi|hep beraber"],["kopuklu","kopuklu|kutlama"],["kahve","kahve|kafein|espresso|uyandir"]].forEach(function(p){if(new RegExp(" ("+p[1]+")").test(t))m.push(p[0]);});return m;}
function findGuest(t){var g=X.guests?X.guests():[];return g.filter(function(n){return t.indexOf(" "+nrm(n).trim())>-1;})[0]||"";}
function menuCmd(raw){
  var t=nrm(raw);
  if(/ (bitti|kalmadi|tukendi|bitmis) /.test(t)&&!/ (kahvem|cayim|rakim|sarabim|viskim|icecegim|ickim|kadehim|bardagim) /.test(t)){var v=findInv(t);if(v){setOut(v.id,true);var n=R.filter(function(r){return !avail(r);}).length;return v.n+" bitti olarak işaretlendi. Menüde "+n+" tarif gizli.";}}
  if(/ (aldim|aldik|geldi|yenilendi|stokta|doldurdum|var artik|eklendi) /.test(t)){var v2=findInv(t);if(v2&&outOf(v2.id)){setOut(v2.id,false);return v2.n+" yeniden stokta.";}if(v2&&/ (aldim|aldik|yenilendi|stokta) /.test(t))return v2.n+" zaten stokta.";}
  var r=findRec(t);
  if(r&&/ (nasil yapilir|nasil yapiyoruz|tarif|tarifi|hazirla|yapalim|yap|yapar misin|goster) /.test(t)){
    if(!avail(r))return r.n+" için eksik: "+missing(r).join(", ")+".";
    var w=findGuest(t),k=w?addOrder(r.id,w,"bar",null,null,"h"):null;openPrep(r,w,k);return r.n+(w?", "+w+" için":"")+". Adım adım gidiyoruz.";}
  if(r&&/ (icin|siparis|getir|ver|istiyor|ister|istiyorum|istiyoruz|isterim|alayim|alabilir miyim) /.test(t)){
    if(!avail(r))return r.n+" şu an yok: "+missing(r).join(", ")+" bitti.";
    var w2=findGuest(t);addOrder(r.id,w2,"bar");return r.n+(w2?", "+w2+" için":"")+" sıraya eklendi.";}
  if(/ (ne icsek|ne icelim|ne iceyim|ne icerim|ne yapabiliriz|ne yapabilirim|ne yapalim|kokteyl oner|icki oner|bir sey oner|birsey oner|ne onerirsin|oneri|oner|elimizde ne var|neler yapabiliriz) /.test(t)){
    var tg=moodOf(t),al=/ alkolsuz /.test(t)?false:null,w3=findGuest(t);mood=tg.slice();if(al===false)mood.push("al0");who=w3;
    sugs=suggest({tags:tg,al:al,who:w3,n:3});X.showTab("menu");paint();
    if(!sugs.length)return "Buna uyan, stokta olan bir şey bulamadım.";
    return (w3?w3+" için önerim: ":"Önerim: ")+""+sugs[0].r.n+(sugs[0].why?" ("+sugs[0].why+")":"")+"."+(sugs.length>1?" Ya da "+sugs.slice(1).map(function(x){return x.r.n;}).join(", ")+".":"");}
  if(/ (menu|menuyu|menusu|menusunu|menuye|menude|icki listesi|kokteyl listesi|kokteyller|kokteyl menusu) /.test(t)){X.showTab("menu");return "Bar menüsü açık. "+R.filter(avail).length+" çeşit hazır.";}
  if(/ (hazir|bitti|tamam)/.test(t)&&/ (siparis|kokteyl|icki)/.test(t)){var l0=open(),o=l0.filter(function(x){return x.st==="h";})[0]||l0[0];if(o){setSt(o.k,"ok");return RV[o.r].n+(o.w?" ("+o.w+")":"")+" hazır olarak işaretlendi.";}}
  if(/ (siparis|siparisler|siparis sirasi) /.test(t)){X.showTab("menu");var l=open();return l.length?l.length+" sipariş bekliyor: "+l.map(function(o){return RV[o.r].n+(o.w?" ("+o.w+")":"");}).join(", ")+".":"Bekleyen sipariş yok.";}
  return "";
}
X.preCmds=X.preCmds||[];X.preCmds.unshift(menuCmd);
X.menuCmd=menuCmd;

/* ================= yapay zekâ barmen: menüyü bilsin ================= */
X.aiSys=X.aiSys||[];X.aiState=X.aiState||[];X.aiExt=X.aiExt||{};
X.aiSys.push(function(){
  return ["- drink: the home bar menu. op = 'recipe' (open step-by-step recipe), 'order' (add to the order queue), 'suggest' (show 3 suggestions on the menu screen), 'out' (an ingredient bottle ran out), 'in' (bottle restocked), 'menu' (open the menu screen).",
  "  phrase: for recipe/order/suggest the drink id from the menu below (for order add the guest name after a '|': 'bellini|Ayşe'); for suggest you may instead give comma-separated taste tags ("+Object.keys(TAG).join(", ")+", al0 = alcohol-free) after the id slot like 'tags:ferah,meyveli|Ayşe'; for out/in the ingredient id.",
  "  Suggest drinks only from the menu; never invent drinks or ingredients the bar does not have. When asked what to drink, prefer a 'suggest' action and name your top pick in the reply.",
  "The bar also has a Siemens EQ bean-to-cup coffee machine (only its buttons: Espresso, Caffè Crema, Cappuccino, Latte Macchiato, 2 cups; no hot chocolate or hot-water program. Category sicak: espresso drinks, mochas made with syrup + Cappuccino button; kk: coffee cocktails. The Alkolsüz section lists every non-alcoholic drink incl. coffees). It is powered by plug 1 (Bar); starting a coffee recipe turns it on.",
  "Bar ingredients: "+INV.map(function(v){return v.id+"="+v.n+(outOf(v.id)?" (OUT)":"");}).join("; "),
  "Menu (available now): "+R.filter(avail).map(function(r){return r.id+"="+r.n+" ["+r.t.join("/")+", "+SL[r.s]+"]";}).join("; ")].join("\n");
});
X.aiState.push(function(s){var l=open();s.bar_orders=l.map(function(o){return {drink:RV[o.r].n,for:o.w||null,status:o.st==="h"?"preparing":"waiting"};});});
X.aiExt.drink=function(a){
  var op=a.op||"",ph=String(a.phrase||""),parts=ph.split("|"),id=parts[0].trim(),w=(parts[1]||"").trim();
  if(op==="menu"){X.showTab("menu");return;}
  if(op==="out"||op==="in"){if(IV[id])setOut(id,op==="out");return;}
  if(op==="suggest"){var tg=/^tags:/.test(id)?id.slice(5).split(",").map(function(x){return x.trim();}):[];mood=tg.slice();who=w;
    var r0=RV[id];sugs=suggest({tags:tg.filter(function(x){return TAG[x];}),al:tg.indexOf("al0")>-1?false:null,who:w,n:3});
    if(r0&&avail(r0))sugs=[{r:r0,why:""}].concat(sugs.filter(function(x){return x.r!==r0;})).slice(0,3);X.showTab("menu");paint();return;}
  var r=RV[id]||findRec(nrm(id));if(!r||!avail(r))return;
  if(op==="recipe"){var k=w?addOrder(r.id,w,"bar",null,null,"h"):null;openPrep(r,w,k);}
  else if(op==="order")addOrder(r.id,w,"bar");
};

/* ---------- ayarlar ---------- */
(function(){var o=X.settingsMore;X.settingsMore=function(box){if(o)o(box);if(!box)return;
  var d=mk("div","srow");d.innerHTML='<label style="display:flex;align-items:center;gap:.6rem;cursor:pointer"><input type="checkbox" id="mSpeak"'+(load("klb.mspeak",true)?" checked":"")+'> Tarif adımlarını sesli oku</label>';box.appendChild(d);
  $("#mSpeak",d).onchange=function(){save("klb.mspeak",this.checked);};};})();

if(ST.prep&&(!ST.prep.dev||ST.prep.dev===(X.role||"web"))){ST.prep=null;save("klb.menu",ST);setTimeout(function(){if(X.put)X.put("menu",ST);},1500);}
prune();paint();paintPrepCard();
setInterval(function(){if(open().length&&X.curTab&&X.curTab()==="menu"&&!$("#ov.on"))paint();},60000);
})();
