/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");
let maxApi = null;
try {
maxApi = require("max-api");
} catch (e) {
maxApi = { post: (m) => console.log(m), outlet: () => {}, addHandler: () => {} };
}
const BASE_PORT = 4851;
let activePort = BASE_PORT;
const HTML_PATH = path.join(__dirname, "chant_companion.html");
let latestState = JSON.stringify({
mode: "sovt",
modeIdx: 0,
modeLabel: "SOVT · ÉCHAUFFEMENT",
rule: "SOVT · Paille / sirène douce — zéro pression sur le larynx",
tessitureIdx: 1,
tessiture: "Médium La2–La3",
title: "Sirène paille (SOVT)",
body: "Souffle doux dans une paille ou lèvres vibrantes. Glisse du grave à l'aigu sans forcer.",
midi: 50,
noteName: "Ré3",
freq: 146.8,
noteLabel: "Note cible : Ré3 (146.8 Hz) · 120 BPM",
timerText: "00:00 / 05:00",
elapsedSec: 0,
targetMin: 5,
progress: 0,
breathActive: 0,
breathPhase: "INSPIRE",
breathSec: 4,
breathPct: 0.25,
bpm: 120
});
const sseClients = new Set();
function broadcast(eventName, dataStr) {
const msg = `event: ${eventName}\ndata: ${dataStr}\n\n`;
for (const res of sseClients) {
try {
res.write(msg);
} catch (e) {
sseClients.delete(res);
}
}
}
function openUrlCrossPlatform(targetUrl, winSize) {
const plat = process.platform;
if (plat === "darwin") {
const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (fs.existsSync(chromePath)) {
exec(`"${chromePath}" --app="${targetUrl}" --window-size=${winSize}`, (err) => {
if (err) exec(`open "${targetUrl}"`);
});
} else {
exec(`open "${targetUrl}"`);
}
} else if (plat === "win32") {
exec(`start "" "${targetUrl}"`);
} else {
exec(`xdg-open "${targetUrl}"`);
}
}
const server = http.createServer((req, res) => {
const url = new URL(req.url, `http://127.0.0.1:${activePort}`);
res.setHeader("Access-Control-Allow-Origin", "*");
res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
res.setHeader("Access-Control-Allow-Headers", "Content-Type");
if (req.method === "OPTIONS") {
res.writeHead(204);
res.end();
return;
}
if (url.pathname === "/events") {
res.writeHead(200, {
"Content-Type": "text/event-stream",
"Cache-Control": "no-cache",
"Connection": "keep-alive"
});
res.write(`event: state\ndata: ${latestState}\n\n`);
sseClients.add(res);
req.on("close", () => sseClients.delete(res));
return;
}
if (url.pathname === "/cmd") {
const cmd = url.searchParams.get("c") || "";
const arg = url.searchParams.get("a") || "0";
if (maxApi && cmd) {
maxApi.outlet("remote_cmd", cmd, isNaN(Number(arg)) ? arg : Number(arg));
}
res.writeHead(200, { "Content-Type": "application/json" });
res.end(JSON.stringify({ ok: true, cmd, arg }));
return;
}
if (url.pathname === "/" || url.pathname === "/index.html") {
fs.readFile(HTML_PATH, "utf8", (err, html) => {
if (err) {
res.writeHead(500);
res.end("chant_companion.html introuvable");
return;
}
res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
res.end(html);
});
return;
}
res.writeHead(404);
res.end("Not found");
});
server.on("error", (err) => {
if (err && err.code === "EADDRINUSE") {
const nextPort = (activePort >= BASE_PORT && activePort < BASE_PORT + 15) ? activePort + 1 : 0;
activePort = nextPort;
maxApi.post(`chant_launcher port occupé, bascule sur :${nextPort || "auto"}\n`);
setTimeout(() => server.listen(nextPort, "127.0.0.1"), 80);
return;
}
maxApi.post(`chant_launcher port ${activePort} error: ${err.message}\n`);
});
server.listen(activePort, "127.0.0.1", () => {
const addr = server.address();
if (addr && typeof addr === "object" && addr.port) activePort = addr.port;
maxApi.post(`Chant Companion server ready on http://127.0.0.1:${activePort}/\n`);
});
setInterval(() => {
for (const res of sseClients) {
try { res.write(": ping\n\n"); } catch (e) { sseClients.delete(res); }
}
}, 25000).unref();
maxApi.addHandler("state", (jsonStr) => {
latestState = String(jsonStr);
broadcast("state", latestState);
});
maxApi.addHandler("play_note", (jsonStr) => {
broadcast("play_note", String(jsonStr));
});
maxApi.addHandler("open_window", () => {
openUrlCrossPlatform(`http://127.0.0.1:${activePort}/`, "480,680");
});
maxApi.addHandler("open_chant_app", () => {
const customUrl = process.env.CHANT_APP_URL;
openUrlCrossPlatform(customUrl || `http://127.0.0.1:${activePort}/`, "480,680");
});
