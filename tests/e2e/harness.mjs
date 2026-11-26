// Shared by the E2E parts (tests/e2e/*.mjs): own server and headless Chrome (DevTools Protocol over Node's native
// WebSocket, no dependencies), the helpers that drive the page, and a demo map already on the server.
// Each part is a process: ports come from E2E_PORT / E2E_CDP_PORT, so the parts run side by side.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
// the runner gives each part its own pair of ports
const PORT = Number(process.env.E2E_PORT ?? 8765), CDP = Number(process.env.E2E_CDP_PORT ?? 9333), BASE = `http://127.0.0.1:${PORT}`;
const tmp = mkdtempSync(join(tmpdir(), 'brainstorm-e2e-'));
const server = spawn('python3', ['-c',
  'import sys; from pathlib import Path; from app import make_server; make_server(Path(sys.argv[1]), int(sys.argv[2]), auth=("e2e", "senha-e2e")).serve_forever()',
  join(tmp, 'data'), String(PORT)], { cwd: new URL('../..', import.meta.url).pathname, stdio: 'ignore' });
// the test checks Portuguese texts: the browser runs in pt-BR, whatever the machine's language
const chrome = spawn('google-chrome', ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + CDP, '--lang=pt-BR', '--accept-lang=pt-BR',
  '--window-size=1400,800', '--user-data-dir=' + join(tmp, 'chrome'), 'about:blank'], { stdio: 'ignore', env: { ...process.env, LANGUAGE: 'pt_BR' } });
// maxRetries: Chrome may still be writing the profile when the process exits
process.on('exit', () => { chrome.kill(); server.kill(); rmSync(tmp, { recursive: true, force: true, maxRetries: 5 }); });
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(1));
setTimeout(() => { console.error('E2E timeout'); process.exit(1); }, 240000).unref();
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${CDP}/json`)).json(); break; } catch { await sleep(200); } }
const page = targets.find(t => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
// dlg: how the page's prompt() and confirm() are answered, and the text of the last one
let seq = 0; const dlg = { answer: '', accept: true }; const waiting = new Map(); const logs = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data);
  if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); }
  if (d.method === 'Runtime.exceptionThrown') logs.push(d.params.exceptionDetails.exception?.description);
  if (d.method === 'Page.javascriptDialogOpening') { dlg.last = d.params.message; cmd('Page.handleJavaScriptDialog', { accept: dlg.accept, promptText: dlg.answer }); };
  if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') logs.push(JSON.stringify(d.params.args)); };
const cmd = (method, params = {}) => new Promise(r => { const id = ++seq; waiting.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expr) => (await cmd('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;
const KEYS = { Tab: 9, Enter: 13, Escape: 27, Delete: 46, ' ': 32, ArrowRight: 39, ArrowLeft: 37, ArrowDown: 40, z: 90, c: 67, v: 86, b: 66, i: 73, '.': 190, Backspace: 8, ArrowUp: 38, d: 68, a: 65, ']': 221, F2: 113 };
async function key(k, mods = 0) { 
  const base = { key: k, code: k.length === 1 ? 'Key' + k.toUpperCase() : k, windowsVirtualKeyCode: KEYS[k], modifiers: mods };
  await cmd('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...base });
  if (k.length === 1 && !mods) await cmd('Input.dispatchKeyEvent', { type: 'char', text: k, ...base });
  await cmd('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
  await sleep(50);
}
const typeText = (t) => cmd('Input.insertText', { text: t });
const getMap = async () => (await fetch(BASE + '/api/maps/demo')).json();
const texts = () => ev(`[...document.querySelectorAll('#viewport .node text')].map(t => t.textContent)`);
const status = () => ev(`document.querySelector('#status').textContent`);

const n = (text, kids = [], side = null, color = null) => ({ id: 'n' + Math.random().toString(36).slice(2), text, color, shape: null, collapsed: false, side, children: kids });
for (let i = 0; i < 50; i++) { try { await fetch(BASE + '/api/maps'); break; } catch { await sleep(100); } }
// the e2e server requires login: Node's fetch calls use their own session (the browser's is made by the page)
const apiLogin = await fetch(BASE + '/api/login', { method: 'POST', body: JSON.stringify({ user: 'e2e', password: 'senha-e2e' }) });
assert.equal(apiLogin.status, 200, 'login via the API');
const sessionCookie = apiLogin.headers.get('set-cookie').split(';')[0];
const nodeFetch = globalThis.fetch;
globalThis.fetch = (url, opts = {}) => nodeFetch(url, String(url).startsWith(BASE) ? { ...opts, headers: { ...(opts.headers ?? {}), Cookie: sessionCookie } } : opts);
await fetch(BASE + '/api/maps/demo', { method: 'PUT', body: JSON.stringify({ version: 0, layout: 'map', root: n('Planejamento', [
  n('Recursos', [n('Time'), n('Orçamento')], 'left', '#2f5bea'),
  n('Cronograma', [n('Q1'), n('Q2')], 'right', '#e5383b'),
]) }) });
await cmd('Runtime.enable');
await cmd('Page.enable');

// ---- helpers shared by the parts ----
const clickNode = (prefix) => ev(`[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('${prefix}')).dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
const tab = (name) => ev(`document.querySelector('#style-pop [data-tab="${name}"]').click()`);
const shown = (sel) => ev(`!document.querySelector('${sel}').hidden`);
const unloadBlocked = () => ev(`(() => { const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; })()`);
const rect = (prefix) => ev(`(() => { const r = [...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('${prefix}')).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
const mouse = (type, x, y) => cmd('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
const recursos = () => getMap().then(m => m.root.children.find(c => c.text.startsWith('Recursos')));
const menu = (action) => ev(`document.querySelector('#node-menu [data-action="${action}"]').click()`);
const visible = shown, shownSel = shown;  // names the parts already used for the same check
const clipEvent = (type, data = {}) => ev(`(() => { const dt = new DataTransfer();
  for (const [k, v] of Object.entries(${JSON.stringify(data)})) dt.setData(k, v);
  const e = new ClipboardEvent('${type}', { clipboardData: dt, bubbles: true, cancelable: true });
  document.dispatchEvent(e);
  return { prevented: e.defaultPrevented, types: [...dt.types], text: dt.getData('text/plain'), json: dt.getData('application/x-brainstorm-board') || dt.getData('application/x-brainstorm-branch') }; })()`);
// defaults of a board element, for the boards the tests write straight to the server
const elBase = { strokeColor: '#1e1e1e', backgroundColor: 'transparent', fillStyle: 'hachure', strokeWidth: 2, strokeStyle: 'solid', roughness: 1, opacity: 100, seed: 1 };

// Opens the app already logged in, at the given address (the login page itself is tested in map-basics)
async function login(hash = '#/') {
  await cmd('Page.navigate', { url: BASE + '/login.html' }); await sleep(1000);
  if (await ev(`navigator.language`) !== 'pt-BR') await ev(`localStorage.setItem('brainstorm:lang', 'pt-BR')`);
  assert.equal(await ev(`fetch('/api/login', { method: 'POST', body: JSON.stringify({ user: 'e2e', password: 'senha-e2e' }) }).then(r => r.status)`), 200, 'page login');
  await cmd('Page.navigate', { url: BASE + '/' + hash }); await sleep(1500);
}

// A fake OpenAI-compatible provider for the LLM assistants: it records what it receives and, a moment later, answers
// what the test set. use() makes it the default LLM of the app, drop() removes it.
async function fakeProvider() {
  const fake = { seen: [], answer: [200, {}] };
  const server = createServer((req, res) => { let raw = ''; req.on('data', c => raw += c); req.on('end', () => {
    fake.seen.push({ url: req.url, auth: req.headers.authorization, body: JSON.parse(raw) });
    setTimeout(() => { res.writeHead(fake.answer[0], { 'Content-Type': 'application/json' }); res.end(JSON.stringify(fake.answer[1])); }, 1200); }); });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  server.unref();
  const put = (body) => ev(`fetch('/api/settings/llm/custom', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: ${JSON.stringify(JSON.stringify(body))} }).then(r => r.status)`);
  fake.use = async () => {
    assert.equal(await put({ key: 'sk-fake-e2e-0000', model: 'fake-1', baseUrl: `http://127.0.0.1:${server.address().port}/v1` }), 200);
    assert.equal(await put({ default: true }), 200);
  };
  fake.drop = async () => assert.equal(await ev(`fetch('/api/settings/llm/custom', { method: 'DELETE' }).then(r => r.status)`), 204);
  // the text a model would have answered, in the format of the provider
  fake.says = (content, usage) => { fake.answer = [200, { choices: [{ finish_reason: 'stop', message: { content } }], ...(usage ? { usage } : {}) }]; };
  return fake;
}

// End of a part: the page must not have logged any error
function finish() {
  assert.deepEqual(logs, [], 'no console errors');
  console.log('E2E OK');
  process.exit(0);
}

export { fakeProvider, BASE, assert, sleep, cmd, ev, key, typeText, getMap, texts, status, n, logs, dlg, login, finish, clickNode, menu, mouse, rect, recursos, shown, tab, unloadBlocked, visible, shownSel, clipEvent, elBase };
