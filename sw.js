/* Kafkas Lounge Bar — internetsiz çalışma.
   Sayfa ve oyun verisi: önce ağ (güncelleme hemen gelsin), ağ yoksa önbellek.
   Yazı tipleri, görseller, videolar: önce önbellek.
   Kod değişince CACHE adını artır: yalnızca küçük kod dosyaları yeniden iner.
   Video, müzik, görsel, yazı tipi MCACHE'de kalır; adı DEĞİŞMEZ (her güncellemede yüzlerce MB'ı
   yeniden yazmak TV'nin dosya sistemini çökertiyordu). Bir medya dosyası değişirse adını değiştir. */
const CACHE = "klb-code-61";
const MCACHE = "klb-v17";
/* TV (sw.js?tv=1): video ve müzik diske hiç yazılmaz, ağdan oynar (TV yazma sırasında çöküyor). */
const TV = /[?&]tv=1/.test(self.location.search);
const CORE = [
  "./", "index.html", "games-data.js", "games2-data.js", "games3-data.js", "games4-data.js", "app2.js", "g2-core.js", "g2-quiz.js", "g2-casino.js", "g2-slots.js", "g2-poker.js", "g2-ledger.js", "g2-vip.js", "g2-tour.js", "g2-dealer.js", "g2-look.js", "g2-pro.js", "g2-sync.js", "sys.js", "brain.js", "casino/voice/v.json", "casino/tex/felt3.webp", "casino/dealer/r_idle.jpg", "casino/dealer/r_spin.jpg", "casino/dealer/r_collect.jpg", "casino/dealer/r_pay.jpg", "casino/dealer/c_idle.jpg", "casino/dealer/c_deal.jpg", "casino/dealer/c_shuffle.jpg", "casino/dealer/c_spread.jpg", "casino/lobby/hero.webp", "casino/lobby/rulet.webp", "casino/lobby/bj.webp", "casino/lobby/poker.webp", "casino/lobby/slot.webp", "casino/lobby/zar.webp", "casino/lobby/carkifelek.webp", "casino/lobby/hilo.webp", "casino/tex/felt.webp", "casino/tex/leather.webp", "casino/tex/wood.webp", "casino/tex/velvet.webp", "casino/cards/deck.webp", "casino/casino.mp3", "casino/chips/5.webp", "casino/chips/10.webp", "casino/chips/20.webp", "casino/chips/50.webp", "casino/chips/100.webp", "casino/chips/250.webp", "casino/chips/500.webp", "casino/chips/1000.webp", "casino/wheel/base.webp", "casino/wheel/rotor.webp", "casino/wheel/ball.webp", "manifest.webmanifest",
  "icon-192.png", "icon-512.png", "hero.jpg", "sc-poster.jpg", "fire-poster.jpg", "fire-tv-poster.jpg", "bg-bar.jpg", "bg-lounge.jpg",
  "fonts/cg-n.woff2", "fonts/cg-n-ext.woff2", "fonts/cg-i.woff2", "fonts/cg-i-ext.woff2",
  "fonts/inter.woff2", "fonts/inter-ext.woff2"
];
const MEDIA = ["fire-tv.mp4", "hero.mp4", "sc-10.mp4", "sc-12.mp4", "sc-13.mp4", "sc-14.mp4", "sc-15.mp4", "sc-16.mp4", "sc-17.mp4", "sc-18.mp4", "music/m1.mp3", "music/m2.mp3", "music/m3.mp3", "music/m4.mp3", "music/m5.mp3", "music/m6.mp3", "casino/dealer/r_idle.mp4", "casino/dealer/r_spin.mp4", "casino/dealer/r_collect.mp4", "casino/dealer/r_pay.mp4", "casino/dealer/c_idle.mp4", "casino/dealer/c_deal.mp4", "casino/dealer/c_shuffle.mp4", "casino/dealer/c_spread.mp4"];
const CODE = CORE.filter((u) => /^\.\/$|\.(html|js|json|webmanifest)$/.test(u));
const STATIC = CORE.filter((u) => CODE.indexOf(u) < 0);
const FRESH = /(\/|index\.html|games-data\.js|games2-data\.js|games3-data\.js|games4-data\.js|g2-[a-z]+\.js|app2\.js|guest\.js|life\.js|sys\.js|brain\.js|menu\.js|final\.js|final\.css|menu\/[a-z0-9_-]+\.json|asr\/asrfix\.json|manifest\.webmanifest)$/;

/* Dosyayı bir kez yaz: c.add() aynı dosyayı bir de tarayıcının kendi önbelleğine yazıyordu (çift yazma) ve 10 dakikalık eski kopyayı alabiliyordu. */
async function keep(c, u) {
  const r = await fetch(u, { cache: "no-store" });
  if (!r || r.status !== 200) throw new Error("inmedi: " + u);
  await c.put(u, r);
}

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(CODE.map((u) => keep(c, u)));
    const m = await caches.open(MCACHE);
    for (const u of STATIC) { if (!(await m.match(u))) await keep(m, u); }
    // Videolar kurulumu bekletmez: sayfa açılınca "fill" iletisiyle arkada, sırayla iner (bkz. fillAll).
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE && k !== MCACHE).map((k) => caches.delete(k)));
    // Eski, ağır şömine dosyası tablet önbelleğinde yer tutmasın.
    try { const cc = await caches.open(MCACHE); await cc.delete("fire2.mp4"); await cc.delete("fire3.mp4"); await cc.delete("fire5.mp4"); const ks = await cc.keys(); await Promise.all(ks.filter((r) => /\/sw\.js(\?|$)/.test(r.url)).map((r) => cc.delete(r))); } catch (err) {}
    await self.clients.claim();
  })());
});

async function ranged(req, res) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
  // Blob dilimi: dosyanın tamamı belleğe okunmaz, yalnızca istenen parça verilir (video takılmasın).
  const buf = await res.blob();
  const size = buf.size;
  let start = 0, end = size - 1;
  if (m) {
    if (m[1] === "" && m[2] !== "") { start = Math.max(0, size - Number(m[2])); }
    else { if (m[1] !== "") start = Number(m[1]); if (m[2] !== "") end = Math.min(size - 1, Number(m[2])); }
  }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206, statusText: "Partial Content",
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "application/octet-stream",
      "Content-Range": "bytes " + start + "-" + end + "/" + size,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

function withTimeout(p, ms) {
  return new Promise((ok, fail) => {
    const t = setTimeout(() => fail(new Error("timeout")), ms);
    p.then((v) => { clearTimeout(t); ok(v); }, (err) => { clearTimeout(t); fail(err); });
  });
}

async function networkFirst(req) {
  const c = await caches.open(CACHE);
  try {
    const res = await withTimeout(fetch(req, { cache: "no-cache" }), 4000);
    if (res && res.status === 200) {
      // İçerik aynıysa diske yeniden yazma: TV'nin çekirdeğindeki f2fs hatası (CVE-2025-40054) yazma sırasında TV'yi yeniden başlatıyor.
      const id = (r) => r.headers.get("ETag") || r.headers.get("Last-Modified");
      const tag = id(res), was = tag && (await c.match(req, { ignoreSearch: true }));
      if (!was || id(was) !== tag) c.put(req, res.clone());
      return res;
    }
    // Sunucu hata döndürdüyse (yayın anı, geçici arıza) hata sayfası yerine elimizdeki kopya gösterilir.
    const old = (await c.match(req, { ignoreSearch: true })) || (await caches.match(req, { ignoreSearch: true })) || (req.mode === "navigate" ? await c.match("index.html") : null);
    return old || res;
  } catch (err) {
    const hit = (await c.match(req, { ignoreSearch: true })) || (await caches.match(req, { ignoreSearch: true })) || (req.mode === "navigate" ? await c.match("index.html") : null);
    if (hit) return hit;
    throw err;
  }
}

// Eksik video/müzik sırayla indirilir; zaten saklı olan yeniden inmez (oynayan videonun bağlantısını bölüşmesin).
// Yarıda kesilirse sonraki açılışta kaldığı yerden sürer.
let fillingAll = null;
async function fillOne() {
  if (TV || fillingAll || filling.size) return;
  const c = await caches.open(MCACHE);
  for (const u of MEDIA) if (!(await c.match(u))) { filling.add(u); try { await keep(c, u); } catch (err) {} filling.delete(u); return; }
}
function fillAll() {
  if (TV) return Promise.resolve();
  if (fillingAll) return fillingAll;
  fillingAll = (async () => {
    const c = await caches.open(MCACHE);
    for (const u of MEDIA) {
      try { if (!(await c.match(u))) await keep(c, u); } catch (err) {}
    }
  })().then(() => { fillingAll = null; });
  return fillingAll;
}
self.addEventListener("message", (e) => { if (e.data === "fill") e.waitUntil(fillAll()); else if (e.data === "fill1") e.waitUntil(fillOne()); });

// Kurulumda inememiş video/müzik: parça parça istenirken dosyanın tamamı arkada bir kez indirilip saklanır.
// Aynı anda yalnızca bir dosya iner; oynayan videonun bağlantısını bölüşmesin.
const filling = new Set();
function fill(c, url) {
  if (filling.size || fillingAll) return Promise.resolve();
  filling.add(url);
  return fetch(url, { cache: "no-store" }).then((r) => (r && r.status === 200 ? c.put(url, r) : null)).catch(() => {}).then(() => { filling.delete(url); });
}

async function cacheFirst(req, e) {
  const c = await caches.open(MCACHE);
  const hit = (await c.match(req.url, { ignoreSearch: true })) || (await caches.match(req.url, { ignoreSearch: true }));
  const range = req.headers.has("range");
  if (hit) return range ? ranged(req, hit) : hit;
  if (TV && /\.(mp4|mp3|webm)$/.test(new URL(req.url).pathname)) return fetch(req, { cache: "no-store" }); // TV: ağdan oynat, diske yazma
  if (range && MEDIA.some((m) => new URL(req.url).pathname.endsWith("/" + m))) {
    try { e.waitUntil(fill(c, req.url.split("?")[0])); } catch (err) {}
  }
  const res = await fetch(req, { cache: "no-store" }); // saklanacaksa yalnızca bizim önbelleğimize
  // Yalnızca tam (200) yanıtlar saklanır; parça (206) yanıt önbelleğe girmez.
  if (res && res.status === 200 && !range) c.put(req.url, res.clone());
  return res;
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\/(sw\.js|apk\.json)$/.test(url.pathname)) return; // sürüm denetimi hep ağdan (önbelleğe girmez)
  if (req.mode === "navigate" || FRESH.test(url.pathname)) e.respondWith(networkFirst(req));
  else e.respondWith(cacheFirst(req, e));
});
