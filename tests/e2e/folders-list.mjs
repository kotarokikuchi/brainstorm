// E2E part: folders, the document list, search, trash, forged pastes, languages and the top menus.
// Run by tests/e2e.mjs with the other parts, or alone: node tests/e2e/folders-list.mjs
import { assert, BASE, clickNode, clipEvent, cmd, elBase, ev, finish, getMap, key, login, menu, n, shownSel, sleep, texts, typeText } from './harness.mjs';

await login();

// foot of the page: room under the last item, and whose software this is
assert.deepEqual(await ev(`(() => { const f = document.querySelector('#list-view .page-footer'), c = getComputedStyle(f); return [f.textContent, c.paddingTop, c.paddingBottom, f.getBoundingClientRect().top >= document.querySelector('#maps').getBoundingClientRect().bottom]; })()`),
  ['Kikuchi Software - todos os direitos reservados - 2026', '48px', '32px', true], 'the list ends with spacing and the footer');

// folders: create, enter, subfolder, a new document is created in the folder, going back lands in the folder, rename, delete (contents move up)
const tree = async () => (await fetch(BASE + '/api/folders')).json();
const listNames = () => ev(`[...document.querySelectorAll('#maps li > a')].map(a => a.textContent)`);
await ev(`location.hash = '#/'`); await sleep(800);
await ev(`window.prompt = () => 'Trabalho'; document.querySelector('#new-folder').click()`); await sleep(800);
const work = (await tree()).folders.find(f => f.name === 'Trabalho');
assert.ok(work && work.parent === null, 'folder created at Home');
assert.ok((await listNames()).includes('Trabalho'), 'folder appears in the list');
await ev(`document.querySelector('#maps li.folder a').click()`); await sleep(800);
assert.equal(await ev(`location.hash`), `#/folder/${work.id}`, 'enters the folder');
assert.equal(await ev(`document.querySelector('#empty').textContent`), 'Pasta vazia.');
await ev(`window.prompt = () => 'Clientes'; document.querySelector('#new-folder').click()`); await sleep(800);
const cli = (await tree()).folders.find(f => f.name === 'Clientes');
assert.equal(cli.parent, work.id, 'subfolder inside Trabalho');
await ev(`location.hash = '#/folder/${cli.id}'`); await sleep(800);
assert.equal(await ev(`document.querySelector('#list-title').textContent`), 'Meus documentos›Trabalho›Clientes', 'breadcrumb');
await ev(`document.querySelector('#new-map').click()`); await sleep(1200);
assert.deepEqual(await ev(`(() => { const b = document.querySelector('#back-btn'); return [b.offsetParent !== null, b.title, b.getAttribute('href')]; })()`), [true, 'Voltar', '#/maps'], 'an open map has a Back arrow to the list of maps');
const newMapId = await ev(`location.hash.match(/^#\\/map\\/(.+)$/)?.[1]`);
assert.equal((await tree()).place[newMapId], cli.id, 'new map is created in the open folder');
assert.equal(await ev(`document.querySelector('.brand').getAttribute('href')`), `#/folder/${cli.id}`, 'going back leads to the map folder');
await ev(`document.querySelector('.brand').click()`); await sleep(800);
assert.equal((await listNames()).length, 1, 'map listed inside the folder');
await ev(`location.hash = '#/folder/${work.id}'`); await sleep(800);
await ev(`window.prompt = () => 'Clientes VIP'; document.querySelector('#maps li.folder [data-rename-folder]').click()`); await sleep(800);
assert.equal((await tree()).folders.find(f => f.id === cli.id).name, 'Clientes VIP', 'renames');
await ev(`location.hash = '#/'`); await sleep(800);
const rootDocs = (await listNames()).length;
await ev(`window.confirm = () => true; [...document.querySelectorAll('#maps li.folder')].find(li => li.textContent.startsWith('Trabalho')).querySelector('[data-delete-folder]').click()`); await sleep(800);
const t2 = await tree();
assert.ok(!t2.folders.some(f => f.id === work.id), 'folder deleted');
assert.equal(t2.folders.find(f => f.id === cli.id).parent, null, 'subfolder moves up to Home');
assert.equal(t2.place[newMapId], cli.id, 'map stays in the subfolder');
assert.equal((await listNames()).length, rootDocs, 'Clientes VIP in place of Trabalho');

// folders: move via the menu and by dragging; a folder does not enter itself
const vip = (await tree()).folders.find(f => f.name === 'Clientes VIP');
const rootDocId = await ev(`document.querySelector('#maps li:not(.folder)').dataset.drag.split(':')[1]`);
await ev(`document.querySelector('#maps li:not(.folder) [data-move-doc]').click()`);
assert.equal(await shownSel('#move-menu'), true, 'Move to menu opens');
assert.equal(await ev(`document.querySelector('#move-menu [data-to=""]').disabled`), true, 'current folder disabled');
await ev(`document.querySelector('#move-menu [data-to="${vip.id}"]').click()`); await sleep(800);
assert.equal((await tree()).place[rootDocId], vip.id, 'menu moves the document');
assert.equal(await shownSel('#move-menu'), false);
await ev(`document.querySelector('#maps li.folder [data-move-folder]').click()`);
assert.equal(await ev(`document.querySelector('#move-menu [data-to="${vip.id}"]').disabled`), true, 'a folder cannot go into itself');
await key('Escape');
await ev(`window.prompt = () => 'Destino'; document.querySelector('#new-folder').click()`); await sleep(800);
const dest = (await tree()).folders.find(f => f.name === 'Destino');
await ev(`(() => { const dt = new DataTransfer();
  const src = [...document.querySelectorAll('#maps li.folder')].find(li => li.textContent.startsWith('Clientes VIP'));
  const dst = [...document.querySelectorAll('#maps li.folder')].find(li => li.textContent.startsWith('Destino'));
  src.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
  dst.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
  dst.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt })); })()`);
await sleep(800);
assert.equal((await tree()).folders.find(f => f.id === vip.id).parent, dest.id, 'dragging a folder onto a folder moves it');
await ev(`location.hash = '#/folder/${vip.id}'`); await sleep(800);
await ev(`(() => { const dt = new DataTransfer();
  document.querySelector('#maps li:not(.folder)').dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
  const home = document.querySelector('#list-title a[data-drop=""]');
  home.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
  home.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt })); })()`);
await sleep(800);
assert.equal(Object.values((await tree()).place).filter(v => v === vip.id).length, 1, 'dropping on the breadcrumb takes the document to Home');

// folders: clicking the open folder's name (title) edits it in place; Esc cancels, Enter saves
await ev(`location.hash = '#/folder/${dest.id}'`); await sleep(800);
await ev(`document.querySelector('#list-title .crumb-current').click()`);
assert.equal(await ev(`document.activeElement?.className`), 'inline-input', 'name becomes an edit field');
await typeText('Rascunho');
await key('Escape'); await sleep(800);
assert.equal((await tree()).folders.find(f => f.id === dest.id).name, 'Destino', 'Esc cancels');
await ev(`document.querySelector('#list-title .crumb-current').click()`);
await typeText('Projetos');
await key('Enter'); await sleep(800);
assert.equal((await tree()).folders.find(f => f.id === dest.id).name, 'Projetos', 'Enter saves the new name');
assert.equal(await ev(`document.querySelector('#list-title .crumb-current').textContent`), 'Projetos');

// map: clicking the name at the top edits it in place (it is the central node's text)
await ev(`location.hash = '#/map/demo'`); await sleep(800);
await ev(`document.querySelector('#title').click()`);
await typeText('Planejamento 2027');
await key('Enter'); await sleep(900);
assert.equal((await getMap()).root.text, 'Planejamento 2027', 'map name saved');
assert.equal(await ev(`document.querySelector('#title').textContent`), 'Planejamento 2027');

// system clipboard (copy/paste events): the map copies a branch as an indented list; pasted text becomes topics
await clickNode('Planejamento 2027');
const mcopy = await clipEvent('copy');
assert.ok(mcopy.prevented && mcopy.json && mcopy.text.startsWith('Planejamento 2027\n  '), 'copy branch: Brainstorm + indented list');
const kidsBefore = (await getMap()).root.children.length;
await clipEvent('paste', { 'text/plain': 'Ideia A\n  Detalhe A1\nIdeia B' });
await sleep(900);
const rootKids = (await getMap()).root.children;
assert.equal(rootKids.length, kidsBefore + 2, 'pasted text becomes topics');
assert.deepEqual(rootKids.find(c => c.text === 'Ideia A').children.map(c => c.text), ['Detalhe A1'], 'indent becomes child');
await clipEvent('paste', { 'application/x-brainstorm-branch': '{"text": 1}' });
await sleep(500);
assert.equal((await getMap()).root.children.length, kidsBefore + 2, 'invalid branch is ignored');

// list: search across all folders (accent/case-insensitive) and remembered sort order
await ev(`location.hash = '#/'`); await sleep(1000);
await ev(`document.querySelector('#search').focus()`);
await typeText('clientes vip');
await sleep(300);
assert.deepEqual(await ev(`[...document.querySelectorAll('#maps li')].map(li => [li.classList.contains('folder'), li.querySelector('a').firstChild.nextSibling.textContent, li.querySelector('.where')?.textContent])`),
  [[true, 'Clientes VIP', 'Meus documentos › Projetos']], 'search finds the subfolder and shows where it is');
await key('Escape');
assert.equal(await ev(`document.querySelector('#search').value`), '', 'Esc clears the search');
assert.equal(await ev(`document.querySelectorAll('#maps .where').length`), 0, 'without a search, goes back to the folder list');
const folderOrder = () => ev(`[...document.querySelectorAll('#maps li.folder > a')].map(a => a.textContent)`);
await ev(`(() => { const s = document.querySelector('#sort'); s.value = 'za'; s.dispatchEvent(new Event('change')); })()`);
const za = await folderOrder();
assert.deepEqual(za, [...za].sort((a, b) => b.localeCompare(a, 'pt-BR')), 'Nome (Z–A)');
await cmd('Page.reload'); await sleep(1500);
assert.equal(await ev(`document.querySelector('#sort').value`), 'za', 'sort order remembered after a reload');
await ev(`(() => { const s = document.querySelector('#sort'); s.value = 'recent'; s.dispatchEvent(new Event('change')); })()`);

// search also in the trash (by name), even inside a folder
await fetch(BASE + '/api/maps/lixo-teste', { method: 'PUT', body: JSON.stringify({ version: 0, type: 'board', title: 'Lixo de teste', elements: [] }) });
await fetch(BASE + '/api/maps/lixo-teste', { method: 'DELETE' });
await ev(`location.hash = '#/folder/${dest.id}'`); await sleep(1000);
await ev(`document.querySelector('#search').focus()`);
await typeText('lixo de');
await sleep(300);
assert.equal(await shownSel('#trash'), true, 'trash appears in the search');
assert.equal(await ev(`document.querySelector('#trash').open`), true, 'open');
assert.deepEqual(await ev(`[...document.querySelectorAll('#trash-list li span')].map(s => s.textContent)`), ['Lixo de teste'], 'only what matches the search');
assert.equal(await shownSel('#empty'), false, 'no "nothing found" when only the trash has results');
await key('Escape');
assert.equal(await shownSel('#trash'), false, 'without a search, inside the folder, the trash disappears');

// deleting a map/board asks first; cancelling does not delete
await fetch(BASE + '/api/maps/pergunta', { method: 'PUT', body: JSON.stringify({ version: 0, type: 'board', title: 'Pergunta', elements: [] }) });
await ev(`location.hash = '#/'`); await sleep(1000);
await ev(`window.__asked = []; window.confirm = (m) => { window.__asked.push(m); return false; }; document.querySelector('#maps [data-delete="pergunta"]').click()`); await sleep(600);
assert.match(await ev(`window.__asked[0]`), /^Apagar o quadro "Pergunta"\?/, 'prompt with the name');
assert.equal((await fetch(BASE + '/api/maps/pergunta')).status, 200, 'cancel does not delete');
await ev(`window.confirm = () => true; document.querySelector('#maps [data-delete="pergunta"]').click()`); await sleep(800);
assert.equal((await fetch(BASE + '/api/maps/pergunta')).status, 404, 'confirming deletes (goes to the trash)');

// forged pastes (another site can put anything on the clipboard): nothing breaks the drawing,
// nothing invalid is saved and the document stays editable
await fetch(BASE + '/api/maps/secb', { method: 'PUT', body: JSON.stringify({ version: 0, type: 'board', title: 'Seguro', elements: [{ ...elBase, id: 'ok1', type: 'rectangle', x: 300, y: 200, w: 80, h: 60 }] }) });
const secEls = async () => (await (await fetch(BASE + '/api/maps/secb')).json()).elements;
const secDom = () => ev(`document.querySelectorAll('#board-root .el').length`);
await ev(`location.hash = '#/board/secb'`); await sleep(1200);
for (const bad of ['[{"id":"1","type":"text","x":0,"y":0}]', '[{"id":"1","type":"arrow","x":0,"y":0}]', JSON.stringify([{ id: '1', type: 'text', x: 0, y: 0, text: 'a'.repeat(1000001) }])]) {
  await clipEvent('paste', { 'application/x-brainstorm-board': bad });
  await sleep(700);
  assert.deepEqual([(await secEls()).length, await secDom()], [1, 1], 'colagem forjada recusada: ' + bad.slice(0, 40));
}
await clipEvent('paste', { 'application/x-brainstorm-board': '[{"id":"1","type":"rectangle","x":0,"y":0,"link":5}]' });
await sleep(900);
const secPasted = (await secEls()).at(-1);
assert.deepEqual([(await secEls()).length, await secDom(), secPasted.type, 'link' in secPasted], [2, 2, 'rectangle', false], 'invalid link is dropped and the rest is pasted');
await key('ArrowRight');
await sleep(900);
assert.equal((await secEls()).at(-1).x, secPasted.x + 1, 'board keeps saving after the forged pastes');

await fetch(BASE + '/api/maps/secm', { method: 'PUT', body: JSON.stringify({ version: 0, layout: 'map', root: { id: 'sr', text: 'Seguro', children: [] } }) });
const secMap = async () => (await (await fetch(BASE + '/api/maps/secm')).json()).root;
const secNodes = () => ev(`document.querySelectorAll('#viewport .node').length`);
await ev(`location.hash = '#/map/secm'`); await sleep(1200);
await clipEvent('paste', { 'application/x-brainstorm-branch': '{"text":"a","children":[{"text":"b","children":[],"shape":"rect","color":5}]}' });
await sleep(900);
const secA = (await secMap()).children[0];
assert.deepEqual([secA.text, secA.children[0].text, secA.children[0].shape, 'color' in secA.children[0]], ['a', 'b', 'rect', false], 'invalid colour is dropped from the pasted branch');
assert.equal(await secNodes(), 3, 'map is still drawn after the forged paste');
await clickNode('Seguro');
await clipEvent('paste', { 'application/x-brainstorm-branch': '{"text":"cor","children":[],"borderColor":"url(https://attacker.example/p.gif)","lineColor":"#e5383b"}' });
await sleep(900);
const secCor = (await secMap()).children.find(c => c.text === 'cor');
assert.deepEqual(['borderColor' in secCor, secCor.lineColor], [false, '#e5383b'], 'url(...) colour is not stored; the hexadecimal one stays');
await clickNode('cor');
await ev(`document.querySelector('#style-btn').click()`);
assert.equal(await ev(`document.querySelectorAll('#style-pop [style*="url("], #viewport [stroke*="url(h"], #viewport [fill*="url(h"]').length`), 0, 'no url(...) colour reaches the panel or the drawing');
await clipEvent('paste', { 'application/x-brainstorm-branch': JSON.stringify({ text: 'x'.repeat(1000001), children: [] }) });
await sleep(700);
assert.equal(await secNodes(), 4, 'branch too large is refused');
await key('Escape');
await key('Tab');
await typeText('depois');
await key('Enter');
await sleep(900);
assert.ok((await secMap()).children.find(c => c.text === 'cor').children.some(c => c.text === 'depois'), 'map keeps saving after the forged pastes');

// language selector: the choice is stored, the page reloads and the texts come from the language's dictionary
await ev(`location.hash = '#/'`); await sleep(800);
assert.deepEqual(await ev(`[...document.querySelectorAll('#lang option')].map(o => o.textContent)`), ['Português (Brasil)', 'English', 'Español', '日本語', 'Français', '简体中文', 'Русский', 'Deutsch', "Avañe'ẽ"]);
assert.equal(await ev(`document.querySelector('#lang').title`), 'Idioma');
const pickLang = async (code) => {
  await ev(`(() => { window.sameDocument = true; const s = document.querySelector('#lang'); s.value = '${code}'; s.dispatchEvent(new Event('change')); })()`);
  await sleep(1500);
  return ev(`[window.sameDocument ?? 'reloaded', localStorage.getItem('brainstorm:lang'), document.querySelector('#lang').value, document.documentElement.lang]`);
};
const uiTexts = () => ev(`[document.querySelector('#new-map').textContent, document.querySelector('#search').placeholder, document.querySelector('#logout-btn').title, document.querySelector('#trash summary').textContent.replace(/\\d+/, '{n}')]`);
for (const code of ['en', 'es', 'ja', 'fr', 'zh-CN', 'ru', 'de', 'gn']) {
  const d = (await import(new URL(`../../static/locales/${code}.js`, import.meta.url))).default;
  assert.deepEqual(await pickLang(code), ['reloaded', code, code, code], `choosing ${code} stores the choice and reloads`);
  assert.deepEqual(await uiTexts(), [d['list.newMap'], d['list.searchPlaceholder'], d['topbar.logout'], d['trash.title']], `interface in ${code} (HTML and JS-built texts)`);
}
assert.deepEqual(await pickLang('pt-BR'), ['reloaded', 'pt-BR', 'pt-BR', 'pt-BR'], 'back to Portuguese');

// the filter by type of document: only that type among the documents of the open folder; the folders stay
await ev(`location.hash = '#/'`); await sleep(800);
const pickKind = async (v) => { await ev(`(() => { const s = document.querySelector('#kind'); s.value = ${JSON.stringify(v)}; s.dispatchEvent(new Event('change')); })()`); await sleep(300); };
const rows = () => ev(`[document.querySelectorAll('#maps li.folder').length, document.querySelectorAll('#maps li:not(.folder)').length, document.querySelectorAll('#maps li.board').length]`);
assert.deepEqual(await ev(`[...document.querySelectorAll('#kind option')].map(o => o.textContent)`), ['Todos os tipos', 'Mapas', 'Quadros', 'Skills', 'Notas']);
const [nFolders, nDocs, nBoardsHere] = await rows();
await pickKind('board');
assert.deepEqual(await rows(), [nFolders, nBoardsHere, nBoardsHere], 'Boards: only the boards of the folder, and its subfolders');
await pickKind('');
assert.deepEqual(await rows(), [nFolders, nDocs, nBoardsHere], 'All types: everything again');
await ev(`location.hash = '#/boards'`); await sleep(800);
assert.equal(await shownSel('.list-tools .kind'), false, 'the list of one kind has no filter by type');
// Maps, Boards, Skills and Notes at the top are plain links: each goes to the list of its kind, with no submenu
await ev(`location.hash = '#/'`); await sleep(800);
assert.deepEqual(await ev(`['maps', 'boards', 'skills', 'notes'].map(k => { const a = document.querySelector('#' + k + '-menu-btn'); return [a.tagName, a.getAttribute('href'), a.querySelector('.chev'), document.querySelector('#' + k + '-menu')]; })`),
  [['A', '#/maps', null, null], ['A', '#/boards', null, null], ['A', '#/skills', null, null], ['A', '#/notes', null, null]], 'four links, no arrow and no submenu');
// the green button of a folder asks what to create; in the list of one kind it creates that kind
assert.deepEqual([await ev(`document.querySelector('#list-new').textContent.trim()`), await shownSel('#new-menu')], ['Novo', false]);
await ev(`document.querySelector('#list-new').click()`);
assert.deepEqual([await shownSel('#new-menu'), await ev(`[...document.querySelectorAll('#new-menu button')].map(b => b.textContent.trim())`)], [true, ['Novo mapa', 'Novo quadro', 'Novo skill', 'Nova nota']], 'New opens the four kinds');
await ev(`document.querySelector('#list-new').click()`);
assert.equal(await shownSel('#new-menu'), false, 'clicking again closes it');
const docsOf = async (board) => (await (await fetch(BASE + '/api/maps')).json()).filter(m => (m.type === 'board') === board).length;
await ev(`document.querySelector('#boards-menu-btn').click()`); await sleep(1000);
assert.equal(await ev(`location.hash`), '#/boards');
assert.equal(await ev(`document.querySelector('#list-new').textContent.trim()`), 'Novo quadro', 'the list of boards creates boards');
const nBoards = await docsOf(true);
assert.deepEqual(await ev(`[document.querySelectorAll('#maps li').length, document.querySelectorAll('#maps li.board').length, document.querySelectorAll('#maps li .where').length]`),
  [nBoards, nBoards, nBoards], 'List boards: only boards, from all folders, with the location of each');
assert.equal(await ev(`document.querySelector('#list-title').textContent`), 'Meus documentos›Quadros', 'breadcrumb shows the listed type');
await ev(`document.querySelector('#maps-menu-btn').click()`); await sleep(1000);
const nMaps = await docsOf(false);
assert.deepEqual(await ev(`[document.querySelectorAll('#maps li').length, document.querySelectorAll('#maps li.board').length]`), [nMaps, 0], 'List maps: only maps');
await ev(`location.hash = '#/map/demo'`); await sleep(1000);
assert.equal(await ev(`getComputedStyle(document.querySelector('#boards-menu-btn')).display !== 'none'`), true, 'menus in the editor too');
await ev(`document.querySelector('#maps-menu-btn').click()`); await sleep(1000);
await ev(`document.querySelector('#list-new').click()`); await sleep(1500);
assert.match(await ev(`location.hash`), /^#\/map\/[a-z0-9-]+$/, 'New map in the list of maps opens the new map');
assert.equal(await docsOf(false), nMaps + 1, 'map created');

finish();
