// E2E: runs the parts in tests/e2e/ side by side, each with its own server, headless Chrome and ports.
// Usage: node tests/e2e.mjs            (all parts; needs google-chrome on PATH)
//        node tests/e2e.mjs skills-settings map-rich   (only these)
// Ports: E2E_PORT and E2E_CDP_PORT are the first of each range (one per part).
import { spawn } from 'node:child_process';

const PARTS = ['map-basics', 'map-rich', 'boards', 'folders-list', 'skills-settings', 'notes'];
const PORT = Number(process.env.E2E_PORT ?? 8765), CDP = Number(process.env.E2E_CDP_PORT ?? 9333);
const wanted = process.argv.slice(2);
const unknown = wanted.filter(p => !PARTS.includes(p));
if (unknown.length) { console.error(`unknown part: ${unknown.join(', ')} (parts: ${PARTS.join(', ')})`); process.exit(2); }

const run = (name) => new Promise((resolve) => {
  const i = PARTS.indexOf(name), started = Date.now();
  const child = spawn(process.execPath, [new URL(`e2e/${name}.mjs`, import.meta.url).pathname],
    { env: { ...process.env, E2E_PORT: String(PORT + i), E2E_CDP_PORT: String(CDP + i) } });
  let out = '';
  for (const stream of [child.stdout, child.stderr]) stream.on('data', (d) => { out += d; });
  child.on('close', (code) => resolve({ name, ok: code === 0, out, seconds: Math.round((Date.now() - started) / 1000) }));
});

const results = await Promise.all((wanted.length ? wanted : PARTS).map(run));
for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.name} (${r.seconds} s)`);
for (const r of results.filter(r => !r.ok)) console.log(`\n---- ${r.name} ----\n${r.out.trim()}`);
if (results.some(r => !r.ok)) process.exit(1);
console.log('E2E OK');
