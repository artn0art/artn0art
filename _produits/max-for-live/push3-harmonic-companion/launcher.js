/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
let maxApi;
try {
maxApi = require('max-api');
} catch (e) {
maxApi = {
post: (msg) => console.log(msg),
outlet: () => {},
addHandler: () => {}
};
}
const { execFile } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const BASE_PORT = 4848;
const PORT_STRIDE = 10;
let activePort = BASE_PORT;
const STATIC_FILES = {
'/': { file: 'push3_companion.html', mime: 'text/html; charset=utf-8' },
'/index.html': { file: 'push3_companion.html', mime: 'text/html; charset=utf-8' },
'/push3_companion.html': { file: 'push3_companion.html', mime: 'text/html; charset=utf-8' },
'/push3_companion.css': { file: 'push3_companion.css', mime: 'text/css; charset=utf-8' },
'/push3_companion.js': { file: 'push3_companion.js', mime: 'application/javascript; charset=utf-8' }
};
let lastLaunchTime = 0;
let liveState = {
rootNote: 0,
scaleName: "Major",
padMode: 0,
rowStride: 5,
startPitch: 36,
showSuggestions: 0,
pillar: "harmonie",
tempo: 120,
challenge: null,
activeNotes: {},
suggestedPcs: []
};
const VALID_PILLARS = ["rythme", "harmonie", "melodie"];
function normalizePillar(val) {
if (typeof val === "number") return VALID_PILLARS[val] || "harmonie";
const s = String(val || "").toLowerCase().trim();
if (s === "0" || s === "rythme" || s === "rythmique" || s === "r") return "rythme";
if (s === "2" || s === "melodie" || s === "mélodie" || s === "m") return "melodie";
if (s === "1" || s === "harmonie" || s === "h") return "harmonie";
return "harmonie";
}
const sseClients = new Set();
function broadcast(eventType, data) {
const payload = `event: ${eventType}\ndata: ${JSON.stringify(data)}\n\n`;
for (const res of sseClients) {
try {
res.write(payload);
} catch (e) {
sseClients.delete(res);
}
}
}
function openUrlCrossPlatform(targetUrl, winSize) {
if (typeof targetUrl !== 'string' || !/^https?:\/\/[^\s&|;<>^"'\r\n]+$/.test(targetUrl)) return;
const plat = process.platform;
if (plat === 'darwin') {
const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (fs.existsSync(chromePath)) {
execFile(chromePath, [`--app=${targetUrl}`, `--window-size=${winSize}`], (err) => {
if (err) execFile('open', [targetUrl], () => {});
});
} else {
execFile('open', [targetUrl], () => {});
}
} else if (plat === 'win32') {
execFile('rundll32.exe', ['url.dll,FileProtocolHandler', targetUrl], () => {});
} else {
execFile('xdg-open', [targetUrl], () => {});
}
}
function getAllowedOrigin(req) {
const o = req.headers && req.headers.origin;
if (o && /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(o)) return o;
return `http://127.0.0.1:${activePort}`;
}
const server = http.createServer((req, res) => {
const cleanPath = (req.url || '/').split('?')[0];
res.setHeader('Access-Control-Allow-Origin', getAllowedOrigin(req));
res.setHeader('Vary', 'Origin');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
if (req.method === 'OPTIONS') {
res.writeHead(204);
res.end();
return;
}
if (cleanPath === '/events') {
res.writeHead(200, {
'Content-Type': 'text/event-stream',
'Cache-Control': 'no-cache',
'Connection': 'keep-alive'
});
res.write(`event: sync\ndata: ${JSON.stringify(liveState)}\n\n`);
sseClients.add(res);
req.on('close', () => sseClients.delete(res));
return;
}
if (cleanPath === '/action' && req.method === 'POST') {
let body = '';
let tooLarge = false;
req.on('data', chunk => {
body += chunk;
if (body.length > 65536) { tooLarge = true; req.destroy(); }
});
req.on('end', () => {
if (tooLarge) return;
try {
const action = JSON.parse(body);
if (action.cmd === 'set_pillar') {
const p = normalizePillar(action.val);
liveState.pillar = p;
broadcast('pillar', { pillar: p });
broadcast('sync', liveState);
maxApi.outlet('set_pillar', p);
} else if (action.cmd === 'open_dwet' || action.cmd === 'open_theorie') {
const customUrl = process.env.THEORIE_URL;
openUrlCrossPlatform(customUrl || `http://127.0.0.1:${activePort}/`, '680,700');
} else {
maxApi.outlet(action.cmd, action.val);
}
res.writeHead(200, { 'Content-Type': 'application/json' });
res.end(JSON.stringify({ ok: true }));
} catch (e) {
res.writeHead(400);
res.end(e.message);
}
});
return;
}
if (req.method === 'GET' && STATIC_FILES[cleanPath]) {
const entry = STATIC_FILES[cleanPath];
fs.readFile(path.join(__dirname, entry.file), (err, data) => {
if (err) {
res.writeHead(404);
res.end('Introuvable: ' + entry.file);
return;
}
res.writeHead(200, { 'Content-Type': entry.mime, 'Cache-Control': 'no-cache' });
res.end(data);
});
return;
}
res.writeHead(404);
res.end();
});
server.on('error', (err) => {
if (err && err.code === 'EADDRINUSE') {
const nextPort = (activePort >= BASE_PORT && activePort < BASE_PORT + PORT_STRIDE * 15) ? activePort + PORT_STRIDE : 0;
activePort = nextPort;
maxApi.post("[Launcher] Port occupé, bascule sur :" + (nextPort || "auto") + "\n");
setTimeout(() => server.listen(nextPort, '127.0.0.1'), 80);
return;
}
maxApi.post("[Launcher] Erreur serveur HTTP: " + err.message + "\n");
});
server.listen(activePort, '127.0.0.1', () => {
const addr = server.address();
if (addr && typeof addr === 'object' && addr.port) activePort = addr.port;
maxApi.post("[Launcher] Serveur sync Live <-> Navigateur actif sur http://127.0.0.1:" + activePort + "/\n");
});
setInterval(() => {
for (const res of sseClients) {
try { res.write(': ping\n\n'); } catch (e) { sseClients.delete(res); }
}
}, 25000).unref();
maxApi.addHandler('open_browser', () => {
const now = Date.now();
if (now - lastLaunchTime < 1000) return;
lastLaunchTime = now;
openUrlCrossPlatform(`http://127.0.0.1:${activePort}/`, '680,700');
});
maxApi.addHandler('open_dwet', () => {
openUrlCrossPlatform(process.env.THEORIE_URL || `http://127.0.0.1:${activePort}/`, '680,700');
});
maxApi.addHandler('open_theorie', () => {
openUrlCrossPlatform(process.env.THEORIE_URL || `http://127.0.0.1:${activePort}/`, '680,700');
});
maxApi.addHandler('sync_pillar', (pillarArg) => {
const p = normalizePillar(pillarArg);
liveState.pillar = p;
broadcast('pillar', { pillar: p });
broadcast('sync', liveState);
});
maxApi.addHandler('sync_tempo', (bpm) => {
const parsed = Math.round(parseFloat(bpm) * 10) / 10;
if (!isNaN(parsed) && parsed > 0) {
liveState.tempo = parsed;
broadcast('sync', liveState);
}
});
maxApi.addHandler('sync_challenge', (...args) => {
const raw = args.join(' ');
const parts = raw.split('||').map(s => s.trim());
liveState.challenge = {
title: parts[0] || '',
tip: parts[1] || '',
min: parseInt(parts[2], 10) || 10
};
broadcast('challenge', liveState.challenge);
broadcast('sync', liveState);
});
maxApi.addHandler('sync_scale', (rootNote, scaleName, padMode, rowStride, startPitch, showSuggestions, pillar, tempo) => {
liveState.rootNote = parseInt(rootNote, 10) || 0;
liveState.scaleName = scaleName || "Major";
liveState.padMode = parseInt(padMode, 10) || 0;
liveState.rowStride = parseInt(rowStride, 10) || 5;
liveState.startPitch = parseInt(startPitch, 10) || 36;
liveState.showSuggestions = parseInt(showSuggestions, 10) ? 1 : 0;
if (pillar !== undefined && pillar !== null && pillar !== '') {
liveState.pillar = normalizePillar(pillar);
}
if (tempo !== undefined && tempo !== null && !isNaN(parseFloat(tempo))) {
liveState.tempo = Math.round(parseFloat(tempo) * 10) / 10;
}
broadcast('sync', liveState);
});
maxApi.addHandler('live_note_on', (pitch, vel) => {
liveState.activeNotes[pitch] = vel;
broadcast('note_on', { pitch: pitch, vel: vel });
});
maxApi.addHandler('live_note_off', (pitch) => {
delete liveState.activeNotes[pitch];
broadcast('note_off', { pitch: pitch });
});
maxApi.addHandler('live_clear', () => {
liveState.activeNotes = {};
broadcast('clear', {});
});
maxApi.addHandler('live_suggestions', (...args) => {
let pcs = [];
if (args.length > 0 && typeof args[0] === 'string') {
pcs = args[0].split(' ').map(x => parseInt(x, 10)).filter(x => !isNaN(x));
}
liveState.suggestedPcs = pcs;
broadcast('suggestions', { pcs: pcs });
});
