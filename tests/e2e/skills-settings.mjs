// E2E part: skills, the LLM assistant, settings, save conflicts and log out.
// Run by tests/e2e.mjs with the other parts, or alone: node tests/e2e/skills-settings.mjs
import { createServer } from 'node:http';
import { assert, BASE, dlg, ev, finish, key, login, menu, n, shown, sleep, status, tab, typeText, unloadBlocked } from './harness.mjs';

await login();

// skills: create, type with preview, tag, search, named version, compare, restore, listing and stored mode
await ev(`location.hash = '#/'`); await sleep(800);
const skillDocs = async () => (await (await fetch(BASE + '/api/maps')).json()).filter(m => m.type === 'skill');
const nSkills0 = (await skillDocs()).length;
await ev(`document.querySelector('#skills-menu-btn').click(); document.querySelector('#new-skill').click()`); await sleep(1500);
assert.match(await ev(`location.hash`), /^#\/skill\/[a-z0-9-]+$/, 'New skill opens the skill');
assert.deepEqual(await ev(`(() => { const b = document.querySelector('#skill-back'); const a = document.querySelector('#back-btn'); return [b.offsetParent !== null, b.textContent, b.getAttribute('href'), a.offsetParent !== null, a.getAttribute('href')]; })()`), [true, 'Voltar', '#/skills', true, '#/skills'], 'an open skill has a Back button and the Back arrow of the top bar, both to the list of skills');
const skId = (await ev(`location.hash`)).split('/').pop();
assert.equal((await skillDocs()).length, nSkills0 + 1, 'skill created');
assert.equal(await ev(`document.querySelector('#skill-text').value`), '# Skill sem título\n\n## Quando usar\n\n## Instruções\n', 'skeleton is the pt-BR template');
const getSkill = async () => (await fetch(BASE + '/api/maps/' + skId)).json();
const skType = (v) => ev(`(() => { const t = document.querySelector('#skill-text'); t.value = ${JSON.stringify(v)}; t.dispatchEvent(new Event('input')); })()`);
await skType('**oi**'); await sleep(500);
assert.match(await ev(`document.querySelector('#skill-preview').innerHTML`), /<strong>oi<\/strong>/, 'preview renders bold');
await ev(`Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (v) => { window.__copied = v; } }, configurable: true }); document.querySelector('#skill-copy').click()`); await sleep(300);
assert.deepEqual(await ev(`[window.__copied, document.querySelector('#skill-copy').textContent]`), ['**oi**', 'Markdown copiado'], 'Copy puts the Markdown on the clipboard and says so on the button');
assert.deepEqual(await ev(`(async () => { const a = document.querySelector('#skill-download'); a.onclick({ currentTarget: a, preventDefault() {} }); return [a.download, await (await fetch(a.href)).text()]; })()`), ['Skill sem título.md', '**oi**'], 'Download offers the Markdown as <title>.md');
await sleep(1600);
assert.equal(await ev(`document.querySelector('#skill-copy').textContent`), 'Copiar', 'the Copy button goes back to its label');
// assistant: the floating logo opens a request to the default LLM (here, a fake OpenAI-compatible provider)
const llmSeen = []; let llmAnswer = [200, { choices: [{ finish_reason: 'stop', message: { content: '# FEITO\u202e\n\n**OI**\u{E0041}\n' } }], usage: { prompt_tokens: 1234, completion_tokens: 56 } }];
const fakeLlm = createServer((req, res) => { let raw = ''; req.on('data', c => raw += c); req.on('end', () => {
  llmSeen.push({ url: req.url, auth: req.headers.authorization, body: JSON.parse(raw) });
  setTimeout(() => { res.writeHead(llmAnswer[0], { 'Content-Type': 'application/json' }); res.end(JSON.stringify(llmAnswer[1])); }, 1200); }); });
await new Promise(r => fakeLlm.listen(0, '127.0.0.1', r));
fakeLlm.unref();
const llmPut = (body) => ev(`fetch('/api/settings/llm/custom', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: ${JSON.stringify(JSON.stringify(body))} }).then(r => r.status)`);
const aiState = () => ev(`(() => { const d = document.querySelector('#skill-ai'), q = s => d.querySelector(s); return { open: d.open, llm: q('#skill-ai-llm span').textContent, setup: !q('#skill-ai-setup').hidden, busy: !q('#skill-ai-busy').hidden, send: !q('#skill-ai-send').disabled, error: q('#skill-ai-error').hidden ? '' : q('#skill-ai-error').textContent }; })()`);
const aiAsk = (text) => ev(`(() => { document.querySelector('#skill-ai-prompt').value = ${JSON.stringify(text)}; document.querySelector('#skill-ai-send').click(); })()`);
assert.notEqual(await ev(`document.querySelector('#skill-ai-btn').offsetParent`), null, 'the assistant logo floats over the skill');
await ev(`document.querySelector('#skill-ai-btn').click()`); await sleep(600);
assert.deepEqual(await aiState(), { open: true, llm: 'Nenhuma LLM padrão configurada.', setup: true, busy: false, send: false, error: '' }, 'without a default LLM the request cannot be sent and points to the settings');
await ev(`document.querySelector('#skill-ai-cancel').click()`);
assert.equal(await llmPut({ key: 'sk-fake-e2e-0000', model: 'fake-1', baseUrl: `http://127.0.0.1:${fakeLlm.address().port}/v1` }), 200);
assert.equal(await llmPut({ default: true }), 200);
await ev(`document.querySelector('#skill-ai-btn').click()`); await sleep(600);
assert.deepEqual(await aiState(), { open: true, llm: 'Usando Personalizado (compatível com OpenAI) · fake-1', setup: false, busy: false, send: true, error: '' }, 'the request shows the selected LLM and its model');
await aiAsk('deixe em maiúsculas'); await sleep(500);
assert.deepEqual(await aiState(), { open: true, llm: 'Usando Personalizado (compatível com OpenAI) · fake-1', setup: false, busy: true, send: false, error: '' }, 'a spinner shows while the LLM works');
assert.equal(await ev(`getComputedStyle(document.querySelector('#skill-ai-busy .spinner')).animationName`), 'spin');
await sleep(2500);
assert.deepEqual(await ev(`[document.querySelector('#skill-ai').open, document.querySelector('#skill-text').value, document.querySelector('#skill-preview h1')?.textContent]`), [false, '# FEITO\n\n**OI**\n', 'FEITO'], 'the answer becomes the Markdown');
assert.deepEqual(await ev(`[document.querySelector('#skill-ai-usage').offsetParent !== null, document.querySelector('#skill-ai-usage').textContent]`), [true, 'Entrada: 1.234 tokens · Saída: 56 tokens · 2 caracteres ocultos removidos da resposta'], 'the cost of the request shows beside the logo, and so do the hidden characters taken out of the answer');
assert.deepEqual([llmSeen[0].url, llmSeen[0].auth, llmSeen[0].body.model], ['/v1/chat/completions', 'Bearer sk-fake-e2e-0000', 'fake-1']);
assert.match(llmSeen[0].body.messages[1].content, /<document-([0-9a-f]{16})>\n\*\*oi\*\*\n<\/document-\1>\n\n<request-\1>\ndeixe em maiúsculas\n<\/request-\1>$/, 'the whole Markdown goes with the request, between tags with a random id');
await sleep(1200);
const aiHist = await ev(`fetch('/api/maps/${skId}/history').then(r => r.json()).then(l => Promise.all(l.map(h => fetch('/api/maps/${skId}/history/' + h.version).then(r => r.json())))).then(l => l.map(b => b.content))`);
assert.ok(aiHist.includes('**oi**'), 'the text from before the answer went to the history');
assert.equal((await getSkill()).content, '# FEITO\n\n**OI**\n', 'the new text was saved');
llmAnswer = [500, { error: { message: 'modelo fora do ar' } }];
await ev(`document.querySelector('#skill-ai-btn').click()`); await sleep(600);
await aiAsk('de novo'); await sleep(2200);
assert.equal(await ev(`document.querySelector('#skill-ai-usage').offsetParent`), null, 'a new request clears the previous cost');
assert.deepEqual(await aiState(), { open: true, llm: 'Usando Personalizado (compatível com OpenAI) · fake-1', setup: false, busy: false, send: true, error: 'A LLM devolveu um erro: HTTP 500: modelo fora do ar' }, 'a provider error is shown and the request stays open');
assert.equal(await ev(`document.querySelector('#skill-text').value`), '# FEITO\n\n**OI**\n', 'an error leaves the text alone');
await aiAsk('e cancela'); await sleep(300);
await ev(`document.querySelector('#skill-ai-cancel').click()`); await sleep(1800);
assert.deepEqual(await ev(`[document.querySelector('#skill-ai').open, document.querySelector('#skill-text').value]`), [false, '# FEITO\n\n**OI**\n'], 'Cancel gives up on the request and drops its answer');
assert.equal(await ev(`fetch('/api/settings/llm/custom', { method: 'DELETE' }).then(r => r.status)`), 204);
await skType('**oi**'); await sleep(500);
await ev(`(() => { const i = document.querySelector('#skill-tag-input'); i.value = 'teste'; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); })()`);
assert.deepEqual(await ev(`[...document.querySelectorAll('#skill-tag-list .skill-tag')].map(c => c.firstChild.textContent)`), ['teste'], 'tag chip appears');
await sleep(1500);
assert.deepEqual((await (await fetch(BASE + '/api/maps')).json()).find(m => m.id === skId).tags, ['teste'], 'tag saved on the server');
dlg.answer = 'v1';
await ev(`document.querySelector('#skill-save-version').click()`); await sleep(1000);
await ev(`document.querySelector('#skill-versions-btn').click()`); await sleep(800);
assert.equal(await ev(`[...document.querySelectorAll('#skill-version-list li strong')].some(s => s.textContent === 'v1')`), true, 'named version appears in bold');
await skType('**oi**\n\nnovo parágrafo'); await sleep(1500);
assert.deepEqual(await ev(`[document.querySelectorAll('#skill-lines > div').length, document.querySelector('#skill-lines').textContent.replace(/\\s/g, ''), document.querySelector('#skill-lines').clientWidth === document.querySelector('#skill-text').clientWidth]`), [3, '**oi**novoparágrafo', true], 'the editor draws one numbered line per source line, as wide as the textarea');
await ev(`(() => { const i = document.querySelector('#skill-tag-input'); i.value = 'extra'; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); })()`); await sleep(1500);
assert.deepEqual((await getSkill()).tags, ['teste', 'extra'], 'current tags differ from v1');
const v1Btn = `[...document.querySelectorAll('#skill-version-list li')].find(li => li.querySelector('strong').textContent === 'v1')`;
await ev(`${v1Btn}.querySelector('[data-compare]').click()`); await sleep(800);
assert.ok(await ev(`document.querySelectorAll('#skill-diff-lines .diff-line.add').length`) > 0, 'compare shows an added line');
await ev(`document.querySelector('#skill-close-compare').click()`);
await ev(`(() => { const t = document.querySelector('#skill-text'); t.focus(); t.value = Array.from({ length: 80 }, (_, i) => 'parágrafo ' + i).join('\\n\\n'); t.setSelectionRange(t.value.length, t.value.length); t.dispatchEvent(new Event('input')); })()`); await sleep(1200);
assert.deepEqual(await ev(`(() => { const p = document.querySelector('.skill-page'), e = document.querySelector('#skill-preview > .editing'), b = e.getBoundingClientRect(), v = p.getBoundingClientRect(); return [e.textContent, p.scrollTop > 0, b.top >= v.top && b.bottom <= v.bottom]; })()`), ['parágrafo 79', true, true], 'the preview marks the block under the cursor and scrolls to it');
await ev(`(() => { const t = document.querySelector('#skill-text'); t.setSelectionRange(0, 0); document.dispatchEvent(new Event('selectionchange')); })()`); await sleep(1200);
assert.deepEqual(await ev(`[document.querySelector('#skill-preview > .editing').textContent, document.querySelector('.skill-page').scrollTop]`), ['parágrafo 0', 0], 'moving the cursor to the top brings the preview back');
// split: the editor and the preview scroll together, and a click on the preview shows its source
await ev(`document.querySelector('#skill-text').scrollTop = 1e6`); await sleep(500);
const tops = await ev(`(() => { const t = document.querySelector('#skill-text'), p = document.querySelector('.skill-page'), l = [...document.querySelector('#skill-lines').children], v = p.getBoundingClientRect().top;
  const src = l.find(r => r.offsetTop - l[0].offsetTop + r.offsetHeight > t.scrollTop && r.textContent.trim());
  const out = [...document.querySelector('#skill-preview').children].find(b => b.getBoundingClientRect().bottom > v);
  return [parseInt(src.textContent.split(' ')[1]), parseInt(out.textContent.split(' ')[1]), p.scrollTop > 500]; })()`);
// the sheet of the preview starts 50px lower than the first line of the editor, hence up to two paragraphs apart at the very top
assert.ok(tops[2] && Math.abs(tops[0] - tops[1]) <= 2, `scrolling the editor takes the preview to the same paragraph (${tops})`);
await ev(`document.querySelector('.skill-page').scrollTop = 0`); await sleep(500);
assert.equal(await ev(`document.querySelector('#skill-text').scrollTop`), 0, 'scrolling the preview to the top takes the editor along');
await ev(`document.activeElement.blur(); document.querySelector('#skill-preview').children[70].click()`); await sleep(500);  // a real click takes the focus out of the editor
assert.deepEqual(await ev(`(() => { const t = document.querySelector('#skill-text'), c = document.querySelector('#skill-lines .cur'), b = c.getBoundingClientRect(), v = t.getBoundingClientRect(); return [t.selectionStart === t.value.indexOf('parágrafo 70'), c.textContent, b.top >= v.top && b.bottom <= v.bottom, document.querySelector('#skill-preview > .editing').textContent, document.querySelector('.skill-page').scrollTop]; })()`), [true, 'parágrafo 70', true, 'parágrafo 70', 0], 'a click on a preview block puts the cursor on its source line, in view, without moving the preview');
// compare: the editor and the diff scroll together, and the cursor is shown in the diff
await ev(`${v1Btn}.querySelector('[data-compare]').click()`); await sleep(800);
const inDiff = (sel) => `(() => { const d = document.querySelector('#skill-diff'), r = document.querySelector(${JSON.stringify(sel)}); if (!r) return null; const b = r.getBoundingClientRect(), v = d.getBoundingClientRect(); return b.top >= v.top && b.bottom <= v.bottom; })()`;
await ev(`document.querySelector('#skill-text').scrollTop = 1e6`); await sleep(500);
assert.deepEqual(await ev(`[document.querySelector('#skill-diff').scrollTop > 500, ${inDiff('#skill-diff-lines [data-line="158"]')}]`), [true, true], 'scrolling the editor to the end takes the diff to the last line');
await ev(`document.querySelector('#skill-diff').scrollTop = 0`); await sleep(500);
assert.equal(await ev(`document.querySelector('#skill-text').scrollTop`), 0, 'scrolling the diff to the top takes the editor along');
await ev(`(() => { const t = document.querySelector('#skill-text'); t.focus(); const i = t.value.indexOf('parágrafo 60'); t.setSelectionRange(i, i); document.dispatchEvent(new Event('selectionchange')); })()`); await sleep(500);
assert.deepEqual(await ev(`[document.querySelector('#skill-diff-lines .cur code')?.textContent, ${inDiff('#skill-diff-lines .cur')}]`), ['parágrafo 60', true], 'placing the cursor on a line shows that line in the diff');
await ev(`document.querySelector('#skill-close-compare').click()`);
await skType('**oi**\n\nnovo parágrafo'); await sleep(1500);
dlg.accept = true;
await ev(`${v1Btn}.querySelector('[data-restore]').click()`); await sleep(1500);
assert.equal(await ev(`document.querySelector('#skill-text').value`), '**oi**', 'restore brings back the version text');
const restored = await getSkill();
assert.equal(restored.content, '**oi**', 'server received the restored text');
assert.deepEqual(restored.tags, ['teste'], 'server received the restored tags');
const hist = await (await fetch(BASE + '/api/maps/' + skId + '/history')).json();
assert.ok((await Promise.all(hist.map(h => fetch(BASE + '/api/maps/' + skId + '/history/' + h.version).then(r => r.json())))).some(b => b.content === '**oi**\n\nnovo parágrafo'), 'text from before the restore stayed in the history');
await ev(`document.querySelector('.skill-modes [data-mode="preview"]').click()`); await sleep(300);
assert.equal(await ev(`getComputedStyle(document.querySelector('#skill-text')).display`), 'none', 'Preview mode hides the textarea');
await ev(`location.hash = '#/'`); await sleep(500);
await ev(`location.reload()`); await sleep(2000);
await ev(`location.hash = '#/skill/${skId}'`); await sleep(1200);
assert.deepEqual(await ev(`[document.querySelector('#skill-view').dataset.mode, getComputedStyle(document.querySelector('#skill-text')).display]`), ['preview', 'none'], 'Preview mode persists after a reload');
await ev(`document.querySelector('.skill-modes [data-mode="split"]').click()`);
await ev(`location.hash = '#/skills'`); await sleep(1000);
assert.deepEqual(await ev(`(() => { const b = document.querySelector('#list-new'), sk = document.querySelector('#new-skill'), real = sk.onclick; let hit = false; sk.onclick = () => { hit = true; }; b.click(); sk.onclick = real; return [b.offsetParent !== null, b.textContent, hit, getComputedStyle(b).backgroundColor]; })()`), [true, 'Novo skill', true, 'rgb(26, 127, 55)'], 'List skills: green New skill button runs the New skill action');
await ev(`location.hash = '#/boards'`); await sleep(800);
assert.equal(await ev(`document.querySelector('#list-new').textContent`), 'Novo quadro', 'List boards: the button creates a board');
await ev(`location.hash = '#/'`); await sleep(800);
assert.equal(await ev(`document.querySelector('#list-new').offsetParent`), null, 'the mixed list has no typed New button');
assert.equal(await ev(`document.querySelector('#back-btn').offsetParent`), null, 'the lists have no Back link');
await ev(`location.hash = '#/skills'`); await sleep(1000);
const nSk = (await skillDocs()).length;
assert.deepEqual(await ev(`[document.querySelectorAll('#maps li').length, document.querySelectorAll('#maps li.skill').length]`), [nSk, nSk], 'List skills: only skills');
await ev(`(() => { const s = document.querySelector('#search'); s.value = 'teste'; s.dispatchEvent(new Event('input')); })()`); await sleep(600);
assert.ok(await ev(`document.querySelectorAll('#maps li.skill').length`) >= 1, 'searching the tag finds the skill');
assert.ok((await ev(`[...document.querySelectorAll('#maps li.skill a')].map(a => a.getAttribute('href'))`)).includes('#/skill/' + skId), 'the item found is the skill created');
await ev(`(() => { const s = document.querySelector('#search'); s.value = ''; s.dispatchEvent(new Event('input')); })()`);

// settings: the menu opens both screens; saving the key shows only the mask; the Wasabi region fills the endpoint;
// the storage secret does not come back (closed local endpoint: nothing goes out to the internet)
await ev(`location.hash = '#/'`); await sleep(500);
await ev(`document.querySelector('#settings-menu-btn').click(); document.querySelector('#settings-llm-btn').click()`); await sleep(1000);
assert.deepEqual(await ev(`[location.hash, document.body.dataset.view, document.querySelector('#settings-llm').hidden, document.querySelector('#settings-backup').hidden, document.querySelector('#settings-menu').hidden, document.querySelectorAll('#llm-list li').length]`),
  ['#/settings/llm', 'settings', false, true, true, 6], 'Configure LLM opens the screen with the providers');
const llmRow = `document.querySelector('#llm-list li[data-id="openai"]')`;
await ev(`(() => { const r = ${llmRow}; r.querySelector('input[type=password]').value = 'sk-e2e-segredo-WXYZ'; r.querySelector('button.primary').click(); })()`); await sleep(800);
assert.deepEqual(await ev(`(() => { const r = ${llmRow}, k = r.querySelector('input[type=password]'); return [k.value, k.placeholder.includes('…WXYZ'), r.querySelector('.settings-msg').textContent, r.querySelector('.settings-badge').textContent]; })()`),
  ['', true, 'Salvo.', 'Chave salva'], 'saving the key shows only the mask');
assert.equal(await ev(`document.documentElement.outerHTML.includes('segredo')`), false, 'the key does not stay on the page');
const llmApi = await (await fetch(BASE + '/api/settings/llm')).text();
// default LLM: the radio only applies to those with a key and marks just one
assert.deepEqual(await ev(`[...document.querySelectorAll('#llm-list input[name=llm-default]')].map(r => r.disabled)`),
  [true, false, true, true, true, true], 'only the provider with a key can be the default');
await ev(`${llmRow}.querySelector('input[name=llm-default]').click()`); await sleep(1000);
assert.deepEqual(await ev(`[[...document.querySelectorAll('#llm-list input[name=llm-default]:checked')].map(r => r.closest('li').dataset.id), document.querySelector('#llm-list li.is-default')?.dataset.id]`),
  [['openai'], 'openai'], 'choosing the default marks the card');
assert.equal((await (await fetch(BASE + '/api/settings/llm')).json()).find(p => p.default)?.id, 'openai', 'the default is saved on the server');
assert.ok(!llmApi.includes('segredo') && llmApi.includes('…WXYZ'), 'the API only returns the mask');
await ev(`document.querySelector('#settings-menu-btn').click(); document.querySelector('#settings-backup-btn').click()`); await sleep(1000);
assert.deepEqual(await ev(`[location.hash, document.querySelector('#settings-llm').hidden, document.querySelector('#settings-backup').hidden, document.querySelector('#backup-run').disabled]`),
  ['#/settings/backup', true, false, true], 'Configure backup opens the screen; without storage you cannot back up');
await ev(`(() => { const r = document.querySelector('#backup-region'); r.value = 'eu-central-2'; r.dispatchEvent(new Event('input', { bubbles: true })); })()`);
assert.equal(await ev(`document.querySelector('#backup-endpoint').value`), 'https://s3.eu-central-2.wasabisys.com', 'region fills the endpoint');
const fillBackup = (endpoint) => ev(`(() => { const v = { '#backup-endpoint': '${endpoint}', '#backup-bucket': 'e2e-bucket', '#backup-access': 'AKE2E', '#backup-secret': 'segredo-storage-QRST' };
  for (const [s, x] of Object.entries(v)) document.querySelector(s).value = x;
  document.querySelector('#backup-form').requestSubmit(); })()`);
await fillBackup('http://127.0.0.1:9'); await sleep(800);
assert.match(await ev(`document.querySelector('#backup-msg').textContent`), /https:\/\//, 'endpoint without https is refused');
await fillBackup('https://127.0.0.1:9'); await sleep(1500);
assert.deepEqual(await ev(`[document.querySelector('#backup-msg').textContent, document.querySelector('#backup-secret').value, document.querySelector('#backup-secret').placeholder.includes('…QRST'), document.querySelector('#backup-run').disabled]`),
  ['Configuração salva.', '', true, false], 'saving shows only the tail of the secret');
const backupApi = await (await fetch(BASE + '/api/settings/backup')).text();
assert.ok(!backupApi.includes('segredo-storage') && backupApi.includes('…QRST'), 'the backup API only returns the mask');
assert.match(await ev(`document.querySelector('#backup-list-msg').textContent`), /^Erro: network error/, 'storage down appears in the list');

// conflict (409) right on the first edit: the close-tab warning already applies, no need to edit again
const putDoc = (id, body) => fetch(BASE + '/api/maps/' + id, { method: 'PUT', body: JSON.stringify(body) });
await putDoc('cf1', { version: 0, layout: 'map', root: { id: 'cf1r', text: 'Conflito', children: [] } });
await ev(`location.hash = '#/map/cf1'`); await sleep(1000);
await putDoc('cf1', { version: 1, layout: 'map', root: { id: 'cf1r', text: 'Outra aba', children: [] } });  // the "other tab" saves first
await key('F2'); await typeText('Minha edição'); await key('Enter');
await sleep(900);
assert.match(await status(), /Documento alterado em outra aba/, 'conflict shows the document message');
assert.equal(await unloadBlocked(), true, 'beforeunload warns right after the conflict');
assert.equal((await (await fetch(BASE + '/api/maps/cf1')).json()).root.text, 'Outra aba', 'the other tab is not overwritten');

// 410: document moved to the trash in another tab — stops retrying, its own message, close-tab warning
await putDoc('cf2', { version: 0, layout: 'map', root: { id: 'cf2r', text: 'Lixeira', children: [] } });
await ev(`location.hash = '#/map/cf2'`); await sleep(1000);
await fetch(BASE + '/api/maps/cf2', { method: 'DELETE' });
await ev(`window.__puts = 0; window.__f = window.fetch; window.fetch = (u, o) => { if (o?.method === 'PUT') window.__puts++; return window.__f(u, o); }`);
await key('F2'); await typeText('Editei na lixeira'); await key('Enter');
await sleep(900);
assert.match(await status(), /movido para a lixeira em outra aba/, '410 shows its own message');
assert.equal(await unloadBlocked(), true, 'beforeunload warns with the document in the trash');
await sleep(5800);  // the retry would be every 5 s
assert.equal(await ev(`window.__puts`), 1, '410 is not repeated');
await ev(`window.fetch = window.__f`);

// race: opening a document and going back before the response leaves the list on screen, without opening the editor
await putDoc('cf3', { version: 0, layout: 'map', root: { id: 'cf3r', text: 'Corrida', children: [] } });
await ev(`location.hash = '#/'`); await sleep(800);
await ev(`window.__f = window.fetch; window.fetch = (u, o) => (String(u).endsWith('/api/maps/cf3') && !o?.method ? new Promise(r => setTimeout(r, 1200)).then(() => window.__f(u, o)) : window.__f(u, o))`);
await ev(`location.hash = '#/map/cf3'`); await sleep(300);
await ev(`location.hash = '#/'`); await sleep(2000);
assert.deepEqual(await ev(`[location.hash, document.body.dataset.view]`), ['#/', 'list'], 'going back before the response stays on the list');
await ev(`window.fetch = window.__f`);

// Log out: ends the session and goes back to the login page
await ev(`location.hash = '#/'`); await sleep(800);
assert.equal(await ev(`!document.querySelector('#logout-btn').hidden`), true, 'Sair button appears with login active');
await ev(`document.querySelector('#logout-btn').click()`); await sleep(1200);
assert.equal(await ev(`location.pathname`), '/login.html', 'Sair goes back to the login');
assert.equal(await ev(`fetch('/api/maps').then(r => r.status)`), 401, 'session ended');

finish();
