// E2E part: notes: the wall of stickies, the page of a note, lists to tick, colour, pin, tags, image, reminder,
// undo, history, export, and notes as documents of the list.
// Run by tests/e2e.mjs with the other parts, or alone: node tests/e2e/notes.mjs
import { assert, BASE, dlg, ev, finish, key, login, sleep, status } from './harness.mjs';

await login();

const notes = async () => (await (await fetch(BASE + '/api/maps')).json()).filter(d => d.type === 'note');
const noteDoc = async (id) => (await fetch(BASE + '/api/maps/' + id)).json();
const view = () => ev(`document.body.dataset.view`);
const type = (sel, value) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.focus(); e.value = ${JSON.stringify(value)}; e.dispatchEvent(new Event('input', { bubbles: true })); })()`);
const click = (sel) => ev(`document.querySelector(${JSON.stringify(sel)}).click()`);
const shown = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); return !!e && e.getClientRects().length > 0; })()`);  // drawn: neither it nor an ancestor is hidden

// the link at the top opens the wall, which starts empty
await click('#notes-menu-btn'); await sleep(900);
assert.deepEqual([await ev(`location.hash`), await view(), await ev(`document.querySelector('#notes-empty').textContent`)], ['#/notes', 'notes', 'Nenhuma nota ainda. Crie a primeira.']);
assert.deepEqual(await Promise.all(['#title', '#status', '#undo', '#back-btn'].map(shown)), [false, false, false, false], 'the wall has no document in the top bar');

// a new note opens ready to be written; what is typed is saved
await click('#notes-new'); await sleep(1500);
assert.match(await ev(`location.hash`), /^#\/note\/[a-z0-9-]+$/, 'New note opens the note');
const id = (await ev(`location.hash`)).split('/').pop();
assert.deepEqual([await view(), await ev(`document.activeElement.id`), (await notes()).length], ['note', 'note-text', 1]);
await type('#note-title', 'Compras');
await type('#note-text', 'leite\novos\n\npão');
await sleep(1500);
assert.deepEqual([(await noteDoc(id)).title, (await noteDoc(id)).text, await status(), await ev(`document.querySelector('#title').textContent`)],
  ['Compras', 'leite\novos\n\npão', 'Salvo', 'Compras'], 'title and text are saved, and the top bar shows the title');
assert.deepEqual(await Promise.all(['#undo', '#redo', '#history-btn', '#export-btn', '#present-btn', '#back-btn'].map(shown)), [true, true, true, true, false, true],
  'a note has saved, undo, redo, history and export in the top bar; nothing to present');

// colour, pin and tag
await click('#note-color-btn');
assert.deepEqual([await shown('#note-colors'), await ev(`document.querySelectorAll('#note-colors button').length`)], [true, 12], 'the palette: no colour and eleven colours');
await ev(`document.querySelectorAll('#note-colors button')[3].click()`); await sleep(300);
assert.deepEqual([await shown('#note-colors'), await ev(`getComputedStyle(document.querySelector('#note-sheet')).backgroundColor`)], [false, 'rgb(255, 243, 163)'], 'the sheet takes the colour');
await click('#note-pin');
await ev(`(() => { const i = document.querySelector('#note-tag-input'); i.value = 'Casa'; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); })()`);
await sleep(1500);
let doc = await noteDoc(id);
assert.deepEqual([doc.color, doc.pinned, doc.tags], ['#fff3a3', true, ['casa']], 'colour, pin and tag are saved');

// text becomes a list to tick; Enter adds an item; a tick strikes the item
await click('#note-mode-btn'); await sleep(300);
assert.deepEqual(await ev(`[...document.querySelectorAll('#note-items input[type="text"]')].map(i => i.value)`), ['leite', 'ovos', 'pão'], 'each line became an item');
assert.deepEqual([await shown('#note-text'), await shown('#note-add-item'), await ev(`document.querySelector('#note-progress').textContent`)], [false, true, '0 / 3']);
await ev(`document.querySelectorAll('#note-items input[type="checkbox"]')[1].click()`); await sleep(200);
await ev(`document.querySelectorAll('#note-items input[type="text"]')[2].focus()`);
await key('Enter'); await sleep(200);
assert.equal(await ev(`[...document.querySelectorAll('#note-items input[type="text"]')].indexOf(document.activeElement)`), 3, 'Enter adds an item below and moves there');
await ev(`(() => { const e = document.activeElement; e.value = 'café'; e.dispatchEvent(new Event('input', { bubbles: true })); })()`);
await sleep(1500);
doc = await noteDoc(id);
assert.deepEqual([doc.mode, doc.text, doc.items.map(i => [i.text, i.done])], ['list', '', [['leite', false], ['ovos', true], ['pão', false], ['café', false]]]);
assert.deepEqual([await ev(`document.querySelectorAll('#note-items li')[1].className`), await ev(`document.querySelector('#note-progress').textContent`)], ['done', '1 / 4']);
// an empty item goes away with Backspace; the × removes one
await click('#note-add-item'); await sleep(200);
assert.equal(await ev(`document.querySelectorAll('#note-items li').length`), 5);
await key('Backspace'); await sleep(200);
assert.equal(await ev(`document.querySelectorAll('#note-items li').length`), 4, 'Backspace on an empty item removes it');
await ev(`document.querySelectorAll('#note-items .note-item-remove')[0].click()`); await sleep(200);
assert.deepEqual(await ev(`[...document.querySelectorAll('#note-items input[type="text"]')].map(i => i.value)`), ['ovos', 'pão', 'café']);
// undo and redo in the top bar
await click('#undo'); await sleep(300);
assert.equal(await ev(`document.querySelectorAll('#note-items li').length`), 4, 'Undo brings the removed item back');
await click('#redo'); await sleep(1500);
assert.deepEqual((await noteDoc(id)).items.map(i => i.text), ['ovos', 'pão', 'café'], 'Redo removes it again, and it is saved');

// reminder: quick choices; the badge shows it
await click('#note-remind-btn'); await sleep(200);
const quick = await ev(`[...document.querySelectorAll('#note-remind-quick button')].map(b => b.firstChild.textContent)`);
assert.deepEqual(quick.slice(-2), ['Amanhã', 'Próxima semana'], `quick choices: ${quick}`);
await ev(`[...document.querySelectorAll('#note-remind-quick button')].find(b => b.firstChild.textContent === 'Amanhã').click()`); await sleep(1500);
doc = await noteDoc(id);
assert.match(doc.remind, /^\d{4}-\d\d-\d\dT08:00$/, 'tomorrow at eight');
assert.deepEqual([await shown('#note-remind'), await shown('#note-remind-badge'), await ev(`document.querySelector('#note-remind-badge').classList.contains('due')`)], [false, true, false]);
// a chosen date and time: the Set button is a visible button (it was white on white), and it stores what was picked
await click('#note-remind-btn'); await sleep(200);
assert.deepEqual(await ev(`(() => { const s = getComputedStyle(document.querySelector('#note-remind-set')); return [s.backgroundColor !== 'rgba(0, 0, 0, 0)', s.backgroundColor !== s.color, document.querySelector('#note-remind-set').getClientRects().length > 0]; })()`), [true, true, true], 'the Set button can be seen');
await ev(`document.querySelector('#note-remind-when').value = '2030-01-02T09:30'`);
await click('#note-remind-set'); await sleep(1500);
assert.deepEqual([(await noteDoc(id)).remind, await shown('#note-remind')], ['2030-01-02T09:30', false], 'the chosen date and time are stored');

// image: uploaded to the note and shown at the top of the sheet
await ev(`(async () => {
  const c = document.createElement('canvas'); c.width = 40; c.height = 30;
  c.getContext('2d').fillRect(0, 0, 40, 30);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const dt = new DataTransfer(); dt.items.add(new File([blob], 'foto.png', { type: 'image/png' }));
  const input = document.querySelector('#note-image-input'); input.files = dt.files; input.dispatchEvent(new Event('change'));
})()`);
await sleep(2000);
doc = await noteDoc(id);
assert.match(doc.image?.id ?? '', /^[a-f0-9]{32}\.png$/, 'the image is a file of the note');
assert.deepEqual([await shown('#note-image'), await ev(`document.querySelector('#note-image img').naturalWidth`)], [true, 40], 'and it is drawn on the sheet');
// an image on the clipboard, pasted while the cursor is in the text, becomes the image of the note
const firstImage = doc.image.id;
await ev(`(async () => {
  const c = document.createElement('canvas'); c.width = 24; c.height = 24;
  c.getContext('2d').fillRect(0, 0, 24, 24);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const dt = new DataTransfer(); dt.items.add(new File([blob], 'image.png', { type: 'image/png' }));
  document.querySelector('#note-title').dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
})()`);
await sleep(2000);
doc = await noteDoc(id);
assert.deepEqual([/^[a-f0-9]{32}\.png$/.test(doc.image?.id ?? ''), doc.image?.id !== firstImage, await ev(`document.querySelector('#note-image img').naturalWidth`)], [true, true, 24], 'a pasted image replaces the image of the note');
assert.equal(await ev(`(() => { const dt = new DataTransfer(); dt.setData('text/plain', 'abc'); return document.querySelector('#note-title').dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); })()`), true, 'pasted text is left to the field');

// version history: a stored version is listed and restored; undo returns
await fetch(BASE + `/api/maps/${id}/history`, { method: 'POST', body: '{}' });
await type('#note-title', 'Feira'); await sleep(1500);
await click('#history-btn'); await sleep(800);
assert.ok((await ev(`[...document.querySelectorAll('#history-list li small')].map(s => s.textContent)`)).includes('Compras'), 'the history lists the versions of the note');
dlg.accept = true;
await ev(`[...document.querySelectorAll('#history-list li')].find(li => li.querySelector('small').textContent === 'Compras').querySelector('[data-restore]').click()`); await sleep(1500);
assert.deepEqual([(await noteDoc(id)).title, await ev(`document.querySelector('#note-title').value`)], ['Compras', 'Compras'], 'restoring brings that version back');
await ev(`document.querySelector('#note-pin').focus()`);
await key('z', 2); await sleep(1500);
assert.equal((await noteDoc(id)).title, 'Feira', 'and Ctrl+Z returns to the note from before the restore');
await type('#note-title', 'Compras'); await sleep(1200);
// export: Markdown only
await click('#export-btn'); await sleep(200);
assert.deepEqual(await ev(`[...document.querySelectorAll('#export-menu [data-export]')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.dataset.export)`), ['md'], 'a note exports as Markdown');
await click('#export-btn');

// back to the wall: the card shows what the note has
assert.equal(await ev(`document.querySelector('#back-btn').getAttribute('href')`), '#/notes');
await ev(`location.hash = '#/notes'`); await sleep(1200);
const card = await ev(`(() => { const c = document.querySelector('#notes-pinned .note-card'); return { title: c.querySelector('strong').textContent, items: [...c.querySelectorAll('li')].map(l => [l.textContent, l.className]),
  tags: [...c.querySelectorAll('.tag')].map(x => x.textContent), bg: getComputedStyle(c).backgroundColor, img: !!c.querySelector('img'), remind: !!c.querySelector('.note-remind'), pinOn: c.querySelector('.note-card-pin').classList.contains('on') }; })()`);
assert.deepEqual(card, { title: 'Compras', items: [['ovos', 'done'], ['pão', ''], ['café', '']], tags: ['casa'], bg: 'rgb(255, 243, 163)', img: true, remind: true, pinOn: true }, 'the card of the note on the wall');
assert.deepEqual([await shown('#notes-pinned-title'), await shown('#notes-others-title')], [true, false], 'a pinned note is under Pinned');
// ticking an item on the card saves it, without opening the note
await ev(`document.querySelector('#notes-pinned .note-card li:nth-child(2) input').click()`); await sleep(1500);
assert.deepEqual([await view(), (await noteDoc(id)).items.map(i => i.done)], ['notes', [true, true, false]], 'an item is ticked right on the card');
// a second note, turned into a list; search and the tag filter
assert.equal(await ev(`document.querySelector('#notes-new-list')`), null, 'the wall has one button to create: New note');
await click('#notes-new'); await sleep(1500);
const id2 = (await ev(`location.hash`)).split('/').pop();
await click('#note-mode-btn'); await sleep(1500);
assert.deepEqual([(await noteDoc(id2)).mode, await ev(`document.querySelectorAll('#note-items input[type="text"]').length`)], ['list', 1], 'an empty note turned into a list has one item to type in');
await type('#note-title', 'Ideias para o blog');
await ev(`(() => { const e = document.querySelector('#note-items input[type="text"]'); e.value = 'Entrevista com usuários'; e.dispatchEvent(new Event('input', { bubbles: true })); })()`);
await sleep(1500);
await ev(`location.hash = '#/notes'`); await sleep(1200);
assert.deepEqual([await ev(`[...document.querySelectorAll('#notes-pinned .note-card strong')].map(s => s.textContent)`), await ev(`[...document.querySelectorAll('#notes-others .note-card strong')].map(s => s.textContent)`), await shown('#notes-others-title')],
  [['Compras'], ['Ideias para o blog'], true], 'pinned first, the others after');
await type('#notes-search', 'usuarios'); await sleep(300);
assert.deepEqual(await ev(`[...document.querySelectorAll('.note-card strong')].map(s => s.textContent)`), ['Ideias para o blog'], 'the search looks into the items, without accents');
assert.deepEqual(await ev(`[...document.querySelectorAll('.note-card mark')].map(m => m.textContent)`), ['usuários'], 'what was found is marked on the card');
await type('#notes-search', 'nada disso'); await sleep(300);
assert.equal(await ev(`document.querySelector('#notes-empty').textContent`), 'Nenhuma nota encontrada.');
await type('#notes-search', ''); await sleep(300);
assert.deepEqual(await ev(`[...document.querySelectorAll('#notes-tags button')].map(b => b.textContent)`), ['Todas', 'casa']);
await ev(`document.querySelectorAll('#notes-tags button')[1].click()`); await sleep(300);
assert.deepEqual(await ev(`[...document.querySelectorAll('.note-card strong')].map(s => s.textContent)`), ['Compras'], 'the tag filters the wall');
// the pin on the card
await ev(`document.querySelector('.note-card-pin').click()`); await sleep(1500);
assert.equal((await noteDoc(id)).pinned, false, 'the pin of the card unpins the note');

// arranging the wall: a note dragged onto another takes its place, and the order is kept (saved beside the folders)
await ev(`document.querySelector('#notes-tags button').click()`); await sleep(300);  // back to every tag
const wallIds = () => ev(`[...document.querySelectorAll('#notes-others .note-card')].map(c => c.dataset.id)`);
const before = await wallIds();
assert.deepEqual([...before].sort(), [id, id2].sort(), 'two notes in the same group');
await ev(`(() => {
  const [a, b] = document.querySelectorAll('#notes-others .note-card'), dt = new DataTransfer();
  const fire = (el, type) => el.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt }));
  fire(a, 'dragstart'); fire(b, 'dragover');
  const bar = document.querySelector('#notes-drop'), r = b.getBoundingClientRect(), x = bar.getBoundingClientRect();
  window.dropBar = [bar.hidden, x.left > r.right, Math.round(x.height) === Math.round(r.height), x.width];
  fire(b, 'drop'); fire(a, 'dragend');
})()`); await sleep(1200);
assert.deepEqual(await ev(`[window.dropBar, document.querySelector('#notes-drop').hidden]`), [[false, true, true, 4], true], 'a vertical bar shows on which side the note lands, and goes away');
assert.deepEqual(await wallIds(), [before[1], before[0]], 'the dragged note took the place of the other');
assert.deepEqual((await (await fetch(BASE + '/api/folders')).json()).order, [before[1], before[0]], 'the order is saved on the server');
await ev(`location.reload()`); await sleep(2500);
assert.deepEqual(await wallIds(), [before[1], before[0]], 'and it is still there after a reload');
assert.equal(await ev(`document.querySelector('#notes-view').getBoundingClientRect().width >= innerWidth - 40`), true, 'the wall takes the whole width of the window');

// a click on the empty space around an open note goes back to the wall; a click on the note does not
await ev(`location.hash = '#/note/${id}'`); await sleep(1500);
const press = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); e.click(); })()`);
await press('#note-sheet'); await sleep(400);
assert.equal(await view(), 'note', 'a click on the note keeps it open');
await press('#note-view'); await sleep(1200);
assert.deepEqual([await ev(`location.hash`), await view()], ['#/notes', 'notes'], 'a click outside the note goes back to the wall');

// notes are documents: they show in the list, the search finds them, and the trash takes them
await ev(`location.hash = '#/'`); await sleep(1200);
assert.deepEqual(await ev(`[...document.querySelectorAll('#maps li.note a')].map(a => [a.getAttribute('href'), a.childNodes[1].textContent])`).then(l => l.sort()),
  [[`#/note/${id}`, 'Compras'], [`#/note/${id2}`, 'Ideias para o blog']].sort(), 'the notes are in the document list');
await ev(`location.hash = '#/note/${id2}'`); await sleep(1500);
dlg.accept = true;
await click('#map-menu-btn');
await ev(`document.querySelector('#map-menu [data-map-action="trash"]').click()`); await sleep(1500);
assert.equal(dlg.last, 'Mover a nota "Ideias para o blog" para a lixeira?');
assert.deepEqual([(await notes()).map(n => n.title), (await (await fetch(BASE + '/api/trash')).json()).map(d => d.title)], [['Compras'], ['Ideias para o blog']], 'a note goes to the trash like any document');

// a reminder that came due shows a notice once, with a way to the note
await fetch(BASE + '/api/maps/' + id, { method: 'PUT', body: JSON.stringify({ ...(await noteDoc(id)), remind: '2020-01-01T08:00' }) });
await ev(`location.reload()`); await sleep(2500);
assert.deepEqual(await ev(`[...document.querySelectorAll('.note-toast')].map(x => [x.querySelector('span:not(.ico)').textContent, x.querySelector('a').getAttribute('href')])`), [['Lembrete: Compras', `#/note/${id}`]], 'the reminder shows while the app is open');
await ev(`location.reload()`); await sleep(2500);
assert.equal(await ev(`document.querySelectorAll('.note-toast').length`), 0, 'and it is shown only once');
await ev(`location.hash = '#/notes'`); await sleep(1200);
assert.equal(await ev(`document.querySelector('.note-card .note-remind').classList.contains('due')`), true, 'a reminder that passed is marked on the card');

finish();
