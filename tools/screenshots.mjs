// README screenshots: own server (temp data, login on) + headless Chrome in the chosen language.
// Usage (from the repo root): node tools/screenshots.mjs [lang] [out-dir]
//   lang: en (default) or any interface language with demo data in tools/screenshots-i18n/<lang>.mjs
//   out-dir: screenshots/ for en, screenshots/<lang>/ for the others
// Needs Node 22+ and google-chrome on the PATH. All data is fictional; nothing leaves this machine.
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const lang = process.argv[2] ?? 'en';
const { STRINGS = {}, SKILL } = await import(`./screenshots-i18n/${lang}.mjs`).catch(() => ({}));
if (!SKILL) { console.error(`unknown language: ${lang}`); process.exit(1); }
const outDir = process.argv[3] ?? (lang === 'en' ? 'screenshots' : join('screenshots', lang));
// demo text in the chosen language ("board:" marks a shorter variant for the board; falls back to English)
const tr = (s) => { const plain = s.replace(/^board:/, ''); return STRINGS[s] ?? STRINGS[plain] ?? plain; };
mkdirSync(outDir, { recursive: true });
const PORT = 8826, CDP = 9426, BASE = `http://127.0.0.1:${PORT}`, W = 1280, H = 800;
const tmp = mkdtempSync(join(tmpdir(), 'shots-'));
const server = spawn('python3', ['-c', 'import sys; from pathlib import Path; from app import make_server; make_server(Path(sys.argv[1]), int(sys.argv[2]), auth=("demo", "a-long-demo-password")).serve_forever()', join(tmp, 'data'), String(PORT)], { stdio: 'ignore' });
const chrome = spawn('google-chrome', ['--headless=new', '--disable-gpu', `--remote-debugging-port=${CDP}`, `--lang=${lang}`, `--accept-lang=${lang}`, `--window-size=${W},${H}`, '--hide-scrollbars', `--user-data-dir=${join(tmp, 'chrome')}`, 'about:blank'], { stdio: 'ignore', env: { ...process.env, LANGUAGE: lang.replace('-', '_') } });
process.on('exit', () => { chrome.kill(); server.kill(); rmSync(tmp, { recursive: true, force: true, maxRetries: 5 }); });
setTimeout(() => { console.error('timeout'); process.exit(1); }, 150000).unref();
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let targets;
for (let i = 0; i < 60; i++) { try { targets = await (await fetch(`http://127.0.0.1:${CDP}/json`)).json(); break; } catch { await sleep(200); } }
for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/login.html'); break; } catch { await sleep(100); } }
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let seq = 0; const waiting = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } };
const cmd = (method, params = {}) => new Promise(r => { const id = ++seq; waiting.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expr) => {
  const r = (await cmd('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result;
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
  return r.result?.value;
};
const shot = async (name) => { writeFileSync(join(outDir, name + '.png'), Buffer.from((await cmd('Page.captureScreenshot', { format: 'png' })).result.data, 'base64')); console.log('shot', name); };
const go = async (hash, ms = 1200) => { await ev(`location.hash = ${JSON.stringify(hash)}`); await sleep(ms); };
await cmd('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });

// ---------- login ----------
await cmd('Page.navigate', { url: BASE + '/' }); await sleep(1500);
// the stored choice sets the language even when Chrome does not know it (--lang is not enough for gn)
await ev(`localStorage.setItem('brainstorm:lang', ${JSON.stringify(lang)})`);
await cmd('Page.navigate', { url: BASE + '/' }); await sleep(1500);
await ev(`document.querySelector('#login-user').value = 'demo'; document.querySelector('#login-password').value = 'a-long-demo-password'; document.activeElement.blur()`);
await shot('login');
await ev(`document.querySelector('#login-form').requestSubmit()`); await sleep(1500);

// ---------- demo data (through the page, which holds the session) ----------
const put = (path, body) => ev(`fetch(${JSON.stringify('/api' + path)}, { method: 'PUT', body: ${JSON.stringify(JSON.stringify(body))} }).then(r => { if (!r.ok) throw new Error(${JSON.stringify(path)} + ' ' + r.status); return r.status; })`);
const post = (path, body) => ev(`fetch(${JSON.stringify('/api' + path)}, { method: 'POST', body: ${JSON.stringify(JSON.stringify(body))} }).then(r => r.status)`);
let n = 0; const id = () => 'n' + (++n);
const node = (text, children = [], extra = {}) => ({ id: id(), text: tr(text), children, ...extra });
const branch = (side, color, text, kids) => node(text, kids.map(k => (typeof k === 'string' ? node(k) : k)), { side, color });

const launch = { version: 0, layout: 'map', links: [], root: node('Product launch', [
  branch('right', '#2f5bea', 'Research', [node('User interviews', [], { icons: [{ ch: '✅', side: 'left' }] }), node('Competitors', [node('Pricing'), node('Positioning')]), 'Survey results']),
  branch('right', '#1e8e4e', 'Product', [node('MVP scope', [node('Must have', [], { icons: [{ ch: '1️⃣', side: 'left' }] }), node('Nice to have', [], { icons: [{ ch: '2️⃣', side: 'left' }] })]), 'Beta testers', node('Roadmap', [], { url: 'https://example.com/roadmap' })]),
  branch('right', '#c2410c', 'Risks', [node('Timeline', [], { icons: [{ ch: '⚠️', side: 'right' }] }), node('Budget', [], { icons: [{ ch: '💰', side: 'right' }] })]),
  branch('left', '#9333ea', 'Marketing', ['Landing page', node('Launch post', [], { comments: [{ id: 'c1', text: tr('Draft by Friday'), at: '2026-11-18T10:00:00Z' }] }), 'Newsletter', node('Demo video', [], { icons: [{ ch: '🚀', side: 'right' }] })]),
  branch('left', '#d97706', 'Team', ['Design', 'Engineering', 'Support']),
  branch('left', '#0891b2', 'Timeline', ['Private beta — March', 'Public launch — May']),
]) };
// two groups: one across branches, with its own colour, and one around two sibling topics
const idOf = (text) => { let hit; const walk = (n) => { if (n.text === tr(text)) hit ??= n.id; n.children.forEach(walk); }; walk(launch.root); return hit; };
launch.groups = [
  { id: 'g1', nodes: [idOf('Survey results'), idOf('MVP scope')], label: tr('Phase 1'), color: '#e5383b' },
  { id: 'g2', nodes: [idOf('Private beta — March'), idOf('Public launch — May')], label: tr('Milestones') },
];
await put('/maps/launch', launch);
await put('/maps/okrs', { version: 0, layout: 'org', links: [], root: node('Q1 goals', [branch(null, '#2f5bea', 'Growth', ['Sign-ups', 'Activation']), branch(null, '#1e8e4e', 'Quality', ['Bug backlog', 'Test coverage'])]) });
await put('/maps/reading', { version: 0, layout: 'list', links: [], root: node('Reading list', [node('Books'), node('Articles'), node('Talks')]) });

const base = { strokeColor: '#1e1e1e', backgroundColor: 'transparent', fillStyle: 'hachure', strokeWidth: 2, strokeStyle: 'solid', roughness: 1, opacity: 100 };
let seed = 100; const el = (type, x, y, w, h, extra = {}) => ({ id: 'e' + (++seed), type, x, y, w, h, ...base, seed: seed * 7919, ...extra });
// estimated text width: the hand font is narrow; Cyrillic and CJK fall back to wider fonts
const tw = (s, size = 20) => [...s].reduce((w, c) => { const p = c.codePointAt(0); return w + size * (p > 0x2e7f ? 1 : p >= 0x400 && p <= 0x4ff ? 0.6 : 0.47); }, 0);
const text = (x, y, s, extra = {}) => el('text', x, y, tw(tr(s)), 28, { text: tr(s), fontSize: 20, fontFamily: 'hand', textAlign: 'left', ...extra });
// text inside a shape that starts at x0 and is w wide: hand-placed (dx) in English, centred in the other languages
const label = (x0, w, dx, y, s, extra = {}) => text(lang === 'en' ? x0 + dx : x0 + (w - tw(tr(s))) / 2, y, s, extra);
const arrow = (x, y, dx, dy, extra = {}) => el('arrow', x, y, 0, 0, { points: [[0, 0], [dx, dy]], ...extra });
const OX = 290, OY = 230;
await put('/maps/flow', { version: 0, type: 'board', title: tr('Sign-up flow'), elements: [
  text(OX, OY - 70, 'Sign-up flow', { fontSize: 32, w: 220, h: 42 }),
  el('ellipse', OX, OY + 20, 150, 80, { backgroundColor: '#dbeafe', fillStyle: 'solid', strokeColor: '#2f5bea' }), label(OX, 150, 38, OY + 46, 'Visitor', { strokeColor: '#2f5bea' }),
  arrow(OX + 160, OY + 60, 80, 0),
  el('rectangle', OX + 250, OY + 20, 170, 80, { backgroundColor: '#dcfce7', strokeColor: '#1e8e4e' }), label(OX + 250, 170, 30, OY + 46, 'board:Landing page', { strokeColor: '#1e8e4e' }),
  arrow(OX + 430, OY + 60, 80, 0),
  el('diamond', OX + 520, OY - 5, 170, 130, { backgroundColor: '#fef3c7', fillStyle: 'cross-hatch', strokeColor: '#d97706' }), label(OX + 520, 170, 48, OY + 46, 'Sign up?', { strokeColor: '#b45309' }),
  arrow(OX + 605, OY + 135, 0, 90), text(OX + 618, OY + 165, 'yes', { fontSize: 16 }),
  el('rectangle', OX + 520, OY + 235, 170, 80, { backgroundColor: '#ede9fe', fillStyle: 'solid', strokeColor: '#7c3aed' }), label(OX + 520, 170, 36, OY + 261, 'Onboarding', { strokeColor: '#7c3aed' }),
  arrow(OX + 510, OY + 275, -80, 0),
  el('rectangle', OX + 250, OY + 235, 170, 80, { strokeStyle: 'dashed' }), label(OX + 250, 170, 32, OY + 261, 'First project'),
  arrow(OX + 700, OY + 60, 90, 0, { strokeStyle: 'dashed', strokeColor: '#c2410c' }), text(OX + 720, OY + 28, 'no', { fontSize: 16, strokeColor: '#c2410c' }),
  el('note', OX + 800, OY, 150, 120, { text: tr('Send a reminder e-mail after 3 days'), fontSize: 16, fontFamily: 'hand', textAlign: 'left', backgroundColor: '#fff3a3' }),
  el('note', OX, OY + 215, 190, 120, { text: tr('Measure: time from sign-up to first project'), fontSize: 16, fontFamily: 'hand', textAlign: 'left', backgroundColor: '#ffd8a8' }),
  el('freedraw', OX + 255, OY + 345, 0, 0, { strokeColor: '#c2410c', points: Array.from({ length: 34 }, (_, i) => [i * 5, Math.round(Math.sin(i / 2.2) * 5)]) }),
] });
await put('/maps/wire', { version: 0, type: 'board', title: tr('Home page wireframe'), elements: [el('rectangle', 300, 120, 400, 240)] });

const [skillV1, skillV2] = SKILL;
await put('/maps/review', { version: 0, type: 'skill', title: tr('Code review'), tags: ['review', 'engineering'].map(tr), content: skillV1 });
await post('/maps/review/history', { label: tr('v1 – first draft') });
await put('/maps/review', { version: 1, type: 'skill', title: tr('Code review'), tags: ['review', 'engineering', 'security'].map(tr), content: skillV2 });
await put('/maps/commit', { version: 0, type: 'skill', title: tr('Commit messages'), tags: ['git', 'writing'].map(tr), content: `# ${tr('Commit messages')}\n` });
await put('/maps/meeting', { version: 0, type: 'skill', title: tr('Meeting notes'), tags: ['writing'].map(tr), content: `# ${tr('Meeting notes')}\n` });

// notes: a wall of stickies (kept in a folder, so the home list stays as it was)
const tomorrow = new Date(Date.now() + 864e5), day = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
const item = (text, done = false) => ({ id: 'i' + Math.random().toString(36).slice(2), text, done });
const note = (id, title, more) => put(`/maps/${id}`, { version: 0, type: 'note', title, tags: [], mode: 'text', text: '', items: [], color: null, pinned: false, remind: null, image: null, ...more });
await note('note-post', tr('Launch post'), { mode: 'list', items: [item(tr('Draft by Friday'), true), item(tr('Demo video')), item(tr('Survey results'))], color: '#fff3a3', pinned: true, tags: [tr('writing')], remind: `${day}T08:00` });
await note('note-scope', tr('MVP scope'), { mode: 'list', items: [item(tr('Must have'), true), item(tr('Nice to have'))], color: '#e9d8f7', pinned: true, tags: [tr('engineering')] });
await note('note-goals', tr('Q1 goals'), { text: `${tr('Growth')}: ${tr('Sign-ups')}, ${tr('Activation')}\n${tr('Quality')}: ${tr('Bug backlog')}, ${tr('Test coverage')}`, color: '#e2f5c6', tags: [tr('engineering')] });
await note('note-reading', tr('Reading list'), { mode: 'list', items: [item(tr('Books'), true), item(tr('Articles')), item(tr('Talks'))], color: '#cfe9f7' });
await note('note-beta', tr('Beta testers'), { text: tr('Send a reminder e-mail after 3 days'), color: '#f8dae8', tags: [tr('review')] });
await note('note-dates', tr('Milestones'), { text: `${tr('Private beta — March')}\n${tr('Public launch — May')}` });

await put('/folders', { version: 0, folders: [{ id: 'work', name: tr('Work'), parent: null }, { id: 'clients', name: tr('Clients'), parent: 'work' }, { id: 'personal', name: tr('Personal'), parent: null }, { id: 'prompts', name: tr('Prompt library'), parent: null }],
  place: { okrs: 'work', wire: 'work', reading: 'personal', commit: 'prompts', meeting: 'prompts',
    'note-post': 'work', 'note-scope': 'work', 'note-goals': 'work', 'note-reading': 'personal', 'note-beta': 'work', 'note-dates': 'work' } });
for (const [pid, body] of [['anthropic', { key: 'sk-ant-demo-000000000000a9F2', model: 'claude-opus-5-5' }], ['deepseek', { key: 'sk-demo-00000000000077Q1', model: 'deepseek-chat' }], ['anthropic', { default: true }]]) await put('/settings/llm/' + pid, body);
await put('/settings/backup', { endpoint: 'https://s3.eu-central-2.wasabisys.com', region: 'eu-central-2', bucket: 'my-brainstorm-backups', prefix: 'brainstorm/', accessKey: 'DEMOACCESSKEY0000', secretKey: 'demo-secret-key-0000000000000000QRST', interval: 24, keep: 14, enabled: false });

// ---------- screens ----------
await cmd('Page.navigate', { url: BASE + '/' }); await sleep(1800);
await shot('list');

await go('#/map/launch', 1800);
await shot('map');
// the assistant of the maps: the same request, with a prompt typed in
await ev(`document.querySelector('#map-ai-btn').click()`); await sleep(800);
await ev(`document.querySelector('#ai-prompt').value = ${JSON.stringify(tr('Add a branch with the launch risks and what to do about each one.'))}`);
await shot('map-assistant');
await ev(`document.querySelector('#ai-cancel').click()`); await sleep(300);
await ev(`document.querySelector('#outline-btn').click()`); await sleep(600);
await shot('outline');
await ev(`document.querySelector('#outline-btn').click()`); await sleep(300);
// a selected topic and its bar, where the logo of the assistant asks the LLM about that topic alone
await ev(`[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith(${JSON.stringify(tr('Marketing'))})).dispatchEvent(new MouseEvent('click', { bubbles: true }))`); await sleep(600);
await shot('map-topic-bar');
await go('#/map/okrs', 1500);
await shot('map-org');

await go('#/board/flow', 2000);
// select one element so the style panel shows
for (const type of ['mousePressed', 'mouseReleased']) await cmd('Input.dispatchMouseEvent', { type, x: 290 + 522, y: 52 + 230 + 275, button: 'left', clickCount: 1 });
await sleep(600);
await shot('board');
// the assistant of the boards: the same request, with a prompt typed in
await ev(`document.querySelector('#board-ai-btn').click()`); await sleep(800);
await ev(`document.querySelector('#ai-prompt').value = ${JSON.stringify(tr('Draw the password recovery flow next to the sign-up.'))}`);
await shot('board-assistant');
await ev(`document.querySelector('#ai-cancel').click()`); await sleep(300);

await go('#/skill/review', 1500);
await shot('skill');
// the assistant: the floating logo opens the request, with the default LLM of the settings and a prompt typed in
await ev(`document.querySelector('#skill-ai-btn').click()`); await sleep(800);
await ev(`document.querySelector('#ai-prompt').value = ${JSON.stringify(tr('Add an examples section and make the instructions more direct.'))}`);
await shot('skill-assistant');
await ev(`document.querySelector('#ai-cancel').click()`); await sleep(300);
await ev(`document.querySelector('#skill-versions-btn').click()`); await sleep(800);
await ev(`document.querySelector('#skill-version-list [data-compare]').click()`); await sleep(800);
await shot('skill-versions');

await go('#/notes', 1500);
await shot('notes');
await go('#/note/note-post', 1500);
await shot('note');

await go('#/settings/llm', 1200);
await shot('settings-llm');
// demo: the bucket listing and the last-success time are stubbed in the page, so nothing leaves this machine
await ev(`(() => { const real = window.fetch.bind(window); window.fetch = async (url, opts = {}) => {
  const path = String(url), method = opts.method ?? 'GET';
  const json = (v) => new Response(JSON.stringify(v), { status: 200, headers: { 'Content-Type': 'application/json' } });
  if (path.endsWith('/api/backup/list')) return json(['2026-11-19-030000', '2026-11-18-030000', '2026-11-17-030000', '2026-11-16-030000'].map((d, i) => ({ name: 'brainstorm-' + d + '.tar.gz', size: 1482000 - i * 37000, modified: '2026-11-19T03:00:00Z' })));
  if (path.endsWith('/api/settings/backup') && method === 'GET') { const v = await (await real(url, opts)).json(); v.enabled = true; v.status = { ...v.status, lastSuccess: '2026-11-19T03:00:04Z' }; return json(v); }
  return real(url, opts);
}; })()`);
await go('#/settings/backup', 1500);
await shot('settings-backup');
process.exit(0);
