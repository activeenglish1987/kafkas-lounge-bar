// Yayın öncesi duman testi: başsız Chrome ile her oyunu açar, düğmelere basar, hata toplar.
// Kullanım: node tests/smoke.mjs http://localhost:8099/   (CHROME ortam değişkeni Chrome yolunu verir)
// Herhangi bir JS hatası, açılmayan oyun ya da yüklenmeyen sayfa → çıkış kodu 1 (yayın durur).
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = process.argv[2] || "http://localhost:8099/";
const CH = process.env.CHROME || (process.platform === "win32" ? "C:/Program Files/Google/Chrome/Application/chrome.exe" : "google-chrome");
const port = 9300 + Math.floor(Math.random() * 400);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "klb-chrome-"));
const p = spawn(CH, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required",
  "--remote-debugging-port=" + port, "--user-data-dir=" + prof, "--window-size=1920,1080", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pend = new Map(); const logs = [];
const IGNORE = /favicon|net::ERR_|Failed to load resource|youtube|googlevideo|ytimg|somafm|ServiceWorker|NotAllowedError|play\(\) request|AbortError|speechSynthesis/i;

async function connect() {
  for (let i = 0; i < 100; i++) {
    try { const l = await (await fetch("http://127.0.0.1:" + port + "/json")).json(); const t = l.find((x) => x.type === "page"); if (t) return t.webSocketDebuggerUrl; } catch (e) {}
    await sleep(200);
  }
  throw new Error("Chrome açılmadı");
}
function send(method, params = {}) { return new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); }); }
async function js(expr) { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text).split("\n")[0]); return r.result && r.result.value; }

const CLICK = `(function(){var ov=document.getElementById('gameov');var bs=[].slice.call(ov.querySelectorAll('button')).filter(function(b){var r=b.getBoundingClientRect();return r.width>0&&r.height>0&&!b.disabled&&!/Masaya d|Nasıl/.test(b.textContent)&&b.textContent.trim();});
var p=bs.filter(function(b){return /Başla|Devam|Sonraki|Hazır|Çevir|Dağıt|Göster|Kart Çek|Oyna|Spin|Çek/.test(b.textContent);});
var b=(p.length&&Math.random()<.7)?p[0]:bs[Math.floor(Math.random()*bs.length)];if(!b)return 'yok';b.click();return b.textContent.trim().slice(0,24);})()`;

let fail = [];
try {
  ws = new WebSocket(await connect());
  await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { const q = pend.get(d.id); pend.delete(d.id); d.error ? q.rej(new Error(d.error.message)) : q.res(d.result); }
    else if (d.method === "Runtime.exceptionThrown") { const e = d.params.exceptionDetails; logs.push("HATA " + ((e.exception && e.exception.description) || e.text).split("\n")[0] + " @" + (e.url || "").split("/").pop() + ":" + e.lineNumber); }
    else if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") { const t = d.params.args.map((a) => a.value || a.description || "").join(" ").slice(0, 200); if (!IGNORE.test(t)) logs.push("KONSOL " + t); } };
  await send("Runtime.enable"); await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: BASE + "index.html?lite&ci=" + Date.now() });
  let ok = false;
  for (let i = 0; i < 60 && !ok; i++) { await sleep(500); try { ok = await js("!!(window.KLBX&&KLBX.GAMES&&KLBX.GAMES.length>15&&KLBX.openGame)"); } catch (e) {} }
  if (!ok) throw new Error("Sayfa yüklenmedi ya da oyun listesi eksik");
  const games = await js("KLBX.GAMES.map(function(g){return g.id})");
  await js("['Ali','Ayşe','Can','Deniz'].forEach(function(n){KLBX.addGuest(n)});1");
  for (const tab of [0, 1, 2, 3, 4, 5]) { await js(`(function(){var b=document.querySelectorAll('nav button')[${tab}];b&&b.click();return 1})()`); await sleep(500); }
  for (const g of games) {
    const opened = await js(`(function(){KLBX.closeGame&&KLBX.closeGame();KLBX.closeM&&KLBX.closeM();KLBX.openGame('${g}',true);return document.getElementById('gameov').classList.contains('on')})()`);
    if (!opened) fail.push(g + ": açılmadı");
    await sleep(700);
    for (let i = 0; i < 10; i++) { try { await js("KLBX.closeM&&KLBX.closeM();1"); await js(CLICK); } catch (e) { fail.push(g + ": " + e.message); } await sleep(i < 3 ? 600 : 1000); }
    console.log("✓ " + g);
  }
  await js("KLBX.closeGame();1");
} catch (e) { fail.push("Genel: " + e.message); }
finally { try { ws && ws.close(); } catch (e) {} p.kill(); }

const all = fail.concat(logs);
if (all.length) { console.log("BAŞARISIZ (" + all.length + "):\n" + all.join("\n")); process.exit(1); }
console.log("TAMAM: tüm oyunlar hatasız");
process.exit(0);
