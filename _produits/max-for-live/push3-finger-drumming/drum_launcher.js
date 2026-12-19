/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
let maxApi;
try {
maxApi = require('max-api');
} catch (e) {
maxApi = { post: (m) => console.log(m), outlet: () => {}, addHandler: () => {} };
}
const { execFile } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const BASE_PORT = 4850;
const PORT_STRIDE = 10;
let activePort = BASE_PORT;
const HTML_PATH = path.join(__dirname, 'drum_companion.html');
let lastLaunch = 0;
let state = {
pillar: 'rythme',
tempo: 120,
challenge: null
};
const sseClients = new Set();
function broadcast(ev, data) {
const payload = `event: ${ev}\ndata: ${JSON.stringify(data)}\n\n`;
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
if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
if (cleanPath === '/events') {
res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'Connection': 'keep-alive' });
res.write(`event: sync\ndata: ${JSON.stringify(state)}\n\n`);
sseClients.add(res);
req.on('close', () => sseClients.delete(res));
return;
}
if (cleanPath === '/action' && req.method === 'POST') {
let body = '';
let tooLarge = false;
req.on('data', c => {
body += c;
if (body.length > 65536) { tooLarge = true; req.destroy(); }
});
req.on('end', () => {
if (tooLarge) return;
try {
const a = JSON.parse(body);
maxApi.outlet(a.cmd, a.val !== undefined ? a.val : 1);
res.writeHead(200, { 'Content-Type': 'application/json' });
res.end(JSON.stringify({ ok: true }));
} catch (e) { res.writeHead(400); res.end(e.message); }
});
return;
}
if (req.method === 'GET' && (cleanPath === '/' || cleanPath === '/index.html' || cleanPath === '/drum_companion.html')) {
fs.readFile(HTML_PATH, 'utf8', (err, html) => {
if (err) { res.writeHead(500); res.end('drum_companion.html introuvable'); return; }
res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
res.end(html);
});
return;
}
res.writeHead(404); res.end();
});
server.on('error', (err) => {
if (err && err.code === 'EADDRINUSE') {
const nextPort = (activePort >= BASE_PORT && activePort < BASE_PORT + PORT_STRIDE * 15) ? activePort + PORT_STRIDE : 0;
activePort = nextPort;
maxApi.post('[Drum] Port occupé, bascule sur :' + (nextPort || 'auto') + '\n');
setTimeout(() => server.listen(nextPort, '127.0.0.1'), 80);
return;
}
maxApi.post('[Drum] HTTP err: ' + err.message + '\n');
});
server.listen(activePort, '127.0.0.1', () => {
const addr = server.address();
if (addr && typeof addr === 'object' && addr.port) activePort = addr.port;
maxApi.post('[Drum] SSE actif sur http://127.0.0.1:' + activePort + '/\n');
});
setInterval(() => {
for (const res of sseClients) {
try { res.write(': ping\n\n'); } catch (e) { sseClients.delete(res); }
}
}, 25000).unref();
maxApi.addHandler('open_window', () => {
const now = Date.now();
if (now - lastLaunch < 1000) return;
lastLaunch = now;
openUrlCrossPlatform(`http://127.0.0.1:${activePort}/`, '740,700');
});
maxApi.addHandler('open_dwet', () => {
const customUrl = process.env.DWET_URL;
openUrlCrossPlatform(customUrl || `http://127.0.0.1:${activePort}/`, '740,700');
});
maxApi.addHandler('sync_tempo', (bpm) => {
const n = Math.round(parseFloat(bpm) * 10) / 10;
if (!isNaN(n) && n > 0) { state.tempo = n; broadcast('sync', state); }
});
maxApi.addHandler('live_note_on', (p, v) => broadcast('note_on', { pitch: p, vel: v }));
maxApi.addHandler('live_note_off', (p) => broadcast('note_off', { pitch: p }));
maxApi.addHandler('sync_challenge', (...args) => {
const parts = args.join(' ').split('||').map(s => s.trim());
state.challenge = { title: parts[0] || '', tip: parts[1] || '', min: parseInt(parts[2], 10) || 10 };
broadcast('challenge', state.challenge);
broadcast('sync', state);
});
