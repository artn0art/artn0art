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
const BASE_PORT = 4849;
const PORT_STRIDE = 10;
let activePort = BASE_PORT;
const STATIC_FILES = {
'/': { file: 'joker.html', mime: 'text/html; charset=utf-8' },
'/index.html': { file: 'joker.html', mime: 'text/html; charset=utf-8' },
'/joker.html': { file: 'joker.html', mime: 'text/html; charset=utf-8' },
'/joker.css': { file: 'joker.css', mime: 'text/css; charset=utf-8' },
'/joker.js': { file: 'joker.js', mime: 'application/javascript; charset=utf-8' }
};
const METHODE_DIR = process.env.JOKER_DOCS_DIR || path.join(__dirname, 'docs');
const ALLOWED_DOCS = [
'README.md',
'avant-session.md',
'antiseche-flow.md',
'modes.md',
'anti-page-blanche.md',
'antagonistes.md',
'guide-desantis-74-strategies.md',
'parcours-flow-creation.md',
'apres-session.md'
];
let lastLaunchTime = 0;
let jokerState = {
mode: 'explorer',
cardId: 'intro',
cardCategory: 'flow',
cardTitle: 'Mode Flow & Jeu',
cardBody: 'Choisis ton mode étanche, puis tire une carte Joker.',
cardAction: 'Zéro jugement · 1 contrainte = mouvement',
sprintActive: false,
sprintRemaining: 1200,
breathActive: false,
breathPhase: 'idle',
breathSec: 0,
sessionSec: 0,
breakAlert: false
};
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
res.write(`event: sync\ndata: ${JSON.stringify(jokerState)}\n\n`);
sseClients.add(res);
req.on('close', () => sseClients.delete(res));
return;
}
if (cleanPath === '/docs' && req.method === 'GET') {
const list = fs.existsSync(METHODE_DIR)
? ALLOWED_DOCS.filter(f => fs.existsSync(path.join(METHODE_DIR, f)))
: [];
res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
res.end(JSON.stringify({ ok: true, docs: list }));
return;
}
if (cleanPath.startsWith('/doc/') && req.method === 'GET') {
const name = decodeURIComponent(cleanPath.slice(5));
if (!ALLOWED_DOCS.includes(name)) {
res.writeHead(404);
res.end(JSON.stringify({ ok: false, error: 'Document inconnu' }));
return;
}
const full = path.join(METHODE_DIR, name);
fs.readFile(full, 'utf8', (err, content) => {
if (err) {
res.writeHead(404);
res.end(JSON.stringify({ ok: false, error: 'Document non installé localement' }));
return;
}
res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
res.end(JSON.stringify({ ok: true, name, content }));
});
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
if (action.cmd === 'sync_from_web' && action.val) {
Object.assign(jokerState, action.val);
broadcast('sync', jokerState);
} else {
maxApi.outlet(action.cmd, action.val !== undefined ? action.val : 1);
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
maxApi.post('[Joker] Port occupé, bascule sur :' + (nextPort || 'auto') + '\n');
setTimeout(() => server.listen(nextPort, '127.0.0.1'), 80);
return;
}
maxApi.post('[Joker] Erreur serveur HTTP :' + activePort + ' : ' + err.message + '\n');
});
server.listen(activePort, '127.0.0.1', () => {
const addr = server.address();
if (addr && typeof addr === 'object' && addr.port) activePort = addr.port;
maxApi.post('[Joker] Serveur Flow Live <-> Navigateur actif sur http://127.0.0.1:' + activePort + '/\n');
});
setInterval(() => {
for (const res of sseClients) {
try { res.write(': ping\n\n'); } catch (e) { sseClients.delete(res); }
}
}, 25000).unref();
maxApi.addHandler('open_window', () => {
const now = Date.now();
if (now - lastLaunchTime < 1000) return;
lastLaunchTime = now;
openUrlCrossPlatform(`http://127.0.0.1:${activePort}/`, '820,750');
});
maxApi.addHandler('sync_state', (jsonStr) => {
try {
const parsed = JSON.parse(String(jsonStr));
Object.assign(jokerState, parsed);
broadcast('sync', jokerState);
} catch (e) {
maxApi.post('[Joker] sync_state JSON err: ' + e.message + '\n');
}
});
