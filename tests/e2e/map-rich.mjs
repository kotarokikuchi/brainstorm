// E2E part: the mind map: image, attachments, comments, text style, icons, groups, focus, outline, export, history, presentation, trash.
// Run by tests/e2e.mjs with the other parts, or alone: node tests/e2e/map-rich.mjs
import { assert, BASE, fakeProvider, clickNode, cmd, dlg, ev, finish, getMap, key, login, menu, mouse, n, rect, recursos, shown, sleep, status, tab, texts, typeText, unloadBlocked, visible } from './harness.mjs';

await login('#/map/demo');

// node image: the bar button opens the panel; choosing a file uploads it to the server and shows it on the node; remove takes it off
const orcNode = async () => (await recursos()).children.find(c => c.text === 'Orçamento');
await clickNode('Orçamento');
await ev(`document.querySelector('#image-btn').click()`);
assert.equal(await ev(`!document.querySelector('#image-pop').hidden`), true, 'image panel opens');
await ev(`(async () => {
  const c = document.createElement('canvas'); c.width = 40; c.height = 30;
  c.getContext('2d').fillRect(0, 0, 40, 30);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const dt = new DataTransfer(); dt.items.add(new File([blob], 'quadro.png', { type: 'image/png' }));
  const input = document.querySelector('#image-input'); input.files = dt.files; input.dispatchEvent(new Event('change'));
})()`);
await sleep(1500);
const img = (await orcNode()).image;
assert.ok(img && /^[a-f0-9]{32}\.png$/.test(img.id), 'image saved on the node');
assert.deepEqual([img.w, img.h], [40, 30], 'natural size stored');
const href = await ev(`[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('Orçamento')).querySelector('image')?.getAttribute('href')`);
assert.ok(href?.endsWith(img.id), 'image drawn on the node');
assert.equal(await ev(`fetch('${href}').then(r => r.status)`), 200, 'server serves the image');
await ev(`document.querySelector('#image-btn').click()`);
await ev(`document.querySelector('#image-remove').click()`);
await sleep(900);
assert.equal((await orcNode()).image, undefined, 'remove the image');
await key('z', 2);
await sleep(900);
assert.ok((await orcNode()).image, 'undo brings the image back');

// attachments: the 📎 button opens the list; add several; badge with a count on the node; download; remove; undo
await clickNode('Orçamento');
await ev(`document.querySelector('#attach-btn').click()`);
assert.equal(await ev(`!document.querySelector('#attach-pop').hidden`), true, 'attachments panel opens');
await ev(`(() => {
  const dt = new DataTransfer();
  dt.items.add(new File(['ata da reunião'], 'ata.txt', { type: 'text/plain' }));
  dt.items.add(new File([new Uint8Array([37, 80, 68, 70])], 'plano.pdf', { type: 'application/pdf' }));
  const input = document.querySelector('#attach-input'); input.files = dt.files; input.dispatchEvent(new Event('change'));
})()`);
await sleep(1500);
let atts = (await orcNode()).attachments;
assert.deepEqual(atts?.map(a => a.name), ['ata.txt', 'plano.pdf'], 'attachments saved');
const orcG = `[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('Orçamento'))`;
assert.equal(await ev(`document.querySelector('#viewport .attach-badge[data-id="' + ${orcG}.dataset.id + '"]')?.textContent`), '2', 'badge with the number of attachments');
const links = await ev(`[...document.querySelectorAll('#attach-list a[download]')].map(a => [a.getAttribute('download'), a.getAttribute('href')])`);
assert.equal(links.length, 2, 'list with download links');
assert.equal(links[0][0], 'ata.txt');
assert.equal(await ev(`fetch('${links[0][1]}').then(r => r.headers.get('content-disposition'))`), 'attachment', 'attachment downloads as a file');
await ev(`document.querySelector('#attach-list [data-remove]').click()`);
await sleep(900);
assert.deepEqual((await orcNode()).attachments.map(a => a.name), ['plano.pdf'], 'remove the attachment');
await key('z', 2);
await sleep(900);
assert.equal((await orcNode()).attachments.length, 2, 'undo brings the attachment back');
await key('Escape');
await clickNode('Q2');
await ev(`document.querySelector('#viewport .attach-badge').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
assert.equal(await ev(`!document.querySelector('#attach-pop').hidden`), true, 'clicking the badge opens the attachments');
assert.equal(await ev(`document.querySelectorAll('#attach-list li').length`), 2);
await key('Escape');

// comments: the 💬 button opens the panel; Enter sends; icon on the node; typing in the field does not fire shortcuts; delete; undo; Alt+Shift+C
await clickNode('Orçamento');
await ev(`document.querySelector('#comment-btn').click()`);
assert.equal(await ev(`!document.querySelector('#comment-pop').hidden`), true, 'comments panel opens');
assert.equal(await ev(`document.activeElement?.id`), 'comment-input', 'field gets focus');
await key('x');  // a letter in the field must not start editing the node
assert.equal(await ev(`document.querySelector('#editor').hidden`), true, 'map shortcuts do not fire in the field');
await ev(`document.querySelector('#comment-input').value = ''`);
await typeText('Revisar valores');
await key('Enter');
await sleep(900);
assert.deepEqual((await orcNode()).comments?.map(c => c.text), ['Revisar valores'], 'comment saved');
assert.ok((await orcNode()).comments[0].at, 'with date/time');
assert.equal(await ev(`document.querySelectorAll('#comment-list li').length`), 1, 'list shows the comment');
assert.equal(await ev(`!!${orcG}.querySelector('.comment-icon')`), true, 'comment icon on the node');
assert.equal(await ev(`document.querySelector('#comment-input').value`), '', 'field cleared after sending');
await ev(`document.querySelector('#comment-list [data-del]').click()`);
await sleep(900);
assert.equal((await orcNode()).comments, undefined, 'delete the comment');
await ev(`document.activeElement.blur()`);  // Ctrl+Z inside the field is the field's own undo
await key('z', 2);
await sleep(900);
assert.equal((await orcNode()).comments.length, 1, 'undo brings the comment back');
await ev(`document.activeElement.blur()`);
await key('Escape');
assert.equal(await ev(`document.querySelector('#comment-pop').hidden`), true);
await clickNode('Orçamento');
await key('c', 1 | 8);  // Alt+Shift+C
assert.equal(await ev(`!document.querySelector('#comment-pop').hidden`), true, 'Alt+Shift+C shortcut opens the comments');
await ev(`document.activeElement.blur()`);
await key('Escape');
await clickNode('Q2');
await ev(`${orcG}.querySelector('.comment-icon').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
assert.equal(await ev(`!document.querySelector('#comment-pop').hidden`), true, 'clicking the icon opens the comments');
await ev(`document.activeElement.blur()`);
await key('Escape');

// text style: bold, italic, size, colour; Ctrl+B toggles bold
const orcFont = () => ev(`${orcG}.querySelector('text').getAttribute('style')`);
await clickNode('Orçamento');
const wPlain = (await rect('Orçamento')).w;
await ev(`document.querySelector('#text-btn').click()`);
assert.equal(await ev(`!document.querySelector('#text-pop').hidden`), true, 'text panel opens');
await ev(`document.querySelector('#text-pop [data-toggle="textBold"]').click()`);
await ev(`document.querySelector('#text-pop [data-toggle="textItalic"]').click()`);
await ev(`document.querySelector('#text-pop [data-prop="textSize"] [data-value="large"]').click()`);
await ev(`document.querySelector('#text-pop [data-prop="textColor"] [data-value="#e5383b"]').click()`);
await sleep(900);
let on = await orcNode();
assert.deepEqual([on.textBold, on.textItalic, on.textSize, on.textColor], [true, true, 'large', '#e5383b']);
assert.match(await orcFont(), /italic 700 18px/, 'font applied');
assert.equal(await ev(`${orcG}.querySelector('text').getAttribute('fill')`), '#e5383b', 'text colour');
assert.ok((await rect('Orçamento')).w > wPlain, 'larger text widens the node');
await ev(`document.querySelector('#text-pop [data-prop="textSize"] [data-value=""]').click()`);
await sleep(900);
assert.equal((await orcNode()).textSize, null, 'Médio goes back to the default');
await key('Escape');
await clickNode('Orçamento');
await key('b', 2);
await sleep(900);
assert.equal((await orcNode()).textBold, null, 'Ctrl+B goes back to the default (not bold)');

// link (URL) on the node: http(s) only; the 🔗 icon on the node opens in a new tab; remove
await clickNode('Orçamento');
await ev(`document.querySelector('#url-btn').click()`);
assert.equal(await ev(`!document.querySelector('#url-pop').hidden`), true, 'link panel opens');
assert.equal(await ev(`document.activeElement?.id`), 'url-input', 'field gets focus');
await typeText('javascript:alert(1)');
await key('Enter');
await sleep(300);
assert.equal((await orcNode()).url, undefined, 'javascript: refused');
assert.equal(await ev(`!document.querySelector('#url-error').hidden`), true, 'shows the error');
await ev(`document.querySelector('#url-input').value = ''`);
await typeText('exemplo.com/docs');
await key('Enter');
await sleep(900);
assert.equal((await orcNode()).url, 'https://exemplo.com/docs', 'address normalised and saved');
assert.equal(await ev(`!!${orcG}.querySelector('.url-icon')`), true, 'link icon on the node');
await ev(`window.open = (u, t, f) => { window.__opened = [u, t, f]; }`);
await ev(`${orcG}.querySelector('.url-icon').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
assert.deepEqual(await ev(`window.__opened`), ['https://exemplo.com/docs', '_blank', 'noopener,noreferrer'], 'clicking opens in a new tab');
await clickNode('Orçamento');
await ev(`document.querySelector('#url-btn').click()`);
await ev(`document.querySelector('#url-remove').click()`);
await sleep(900);
assert.equal((await orcNode()).url, undefined, 'remove the link');
await ev(`document.activeElement.blur()`);
await key('Escape');

// emoji icons on the node: added on the right by default, on the left after choosing it; a second click removes; "remove" clears
await clickNode('Orçamento');
await ev(`document.querySelector('#icon-btn').click()`);
assert.equal(await ev(`!document.querySelector('#icon-pop').hidden`), true, 'icon panel opens');
await ev(`document.querySelector('#icon-grid button').click()`);
await sleep(900);
let icons = (await orcNode()).icons;
assert.equal(icons.length, 1); assert.equal(icons[0].side, 'right', 'first icon goes to the right');
assert.equal(await ev(`${orcG}.querySelectorAll('.node-icon').length`), 1, 'icon drawn on the node');
await ev(`document.querySelector('#outline-btn').click()`);
assert.equal(await ev(`document.querySelectorAll('#outline-view .row .node-icon').length`), 1, 'icon shown in the outline');
await ev(`document.querySelector('#outline-btn').click()`);
await clickNode('Orçamento');
await ev(`document.querySelector('#icon-btn').click()`);
await ev(`document.querySelector('#icon-side [data-value="left"]').click()`);
await ev(`document.querySelectorAll('#icon-grid button')[5].click()`);
await sleep(900);
icons = (await orcNode()).icons;
assert.deepEqual(icons.map(i => i.side), ['right', 'left'], 'second icon goes to the left');
await ev(`document.querySelector('#icon-grid button').click()`);
await sleep(900);
assert.equal((await orcNode()).icons.length, 1, 'clicking an applied icon removes it');
await ev(`document.querySelector('#icon-remove').click()`);
await sleep(900);
assert.equal((await orcNode()).icons, undefined, 'remove all icons');
await ev(`document.querySelector('#icon-side [data-value="right"]').click()`);
await key('Escape');

// several topics: Ctrl+click adds to the selection; style, delete and copy act on all; Ctrl+G puts a border around them
const ctrlClick = (prefix) => ev(`[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('${prefix}')).dispatchEvent(new MouseEvent('click', { bubbles: true, ctrlKey: true }))`);
const rings = () => ev(`document.querySelectorAll('.selected-ring').length`);
// displayed for real: a button hidden by CSS has no offsetParent
const vis = (sel) => ev(`!!document.querySelector('${sel}')?.offsetParent`);
await clickNode('Orçamento');
await key('Tab'); await typeText('multiA'); await key('Enter');
await key('Enter'); await typeText('multiB'); await key('Enter');
await sleep(900);
const multiKids = async () => (await orcNode()).children.filter(c => c.text.startsWith('multi'));
assert.equal((await multiKids()).length, 2, 'two topics to select');
await clickNode('multiA');
await ctrlClick('multiB');
assert.equal(await rings(), 2, 'Ctrl+click selects a second topic');
assert.deepEqual([await vis('#group-btn'), await vis('#image-btn'), await vis('#style-btn'), await vis('#delete-btn')], [true, false, true, true], 'the bar keeps only what applies to all');
await ctrlClick('multiB');
assert.equal(await rings(), 1, 'Ctrl+click again takes it out');
await ctrlClick('multiB');
await key('b', 2);
await sleep(900);
assert.deepEqual((await multiKids()).map(c => c.textBold), [true, true], 'Ctrl+B applies to every selected topic');
await key('z', 2);
await sleep(900);
assert.deepEqual((await multiKids()).map(c => c.textBold ?? null), [null, null], 'one undo step for all of them');
// group: Ctrl+G creates the border and selects it; name, colour; Delete removes only the border
await clickNode('multiA'); await ctrlClick('multiB');
await key('g', 2);
await sleep(900);
let groups = (await getMap()).groups;
assert.deepEqual(groups.map(g => g.nodes), [(await multiKids()).map(c => c.id)], 'the group holds the selected topics');
assert.deepEqual([await ev(`document.querySelectorAll('#viewport .group').length`), await vis('#group-toolbar'), await rings()], [1, true, 0], 'border drawn and selected');
await ev(`window.prompt = () => ' Fase 1 '`);
await ev(`document.querySelector('#group-name-btn').click()`);
await ev(`document.querySelector('#group-color-btn').click()`);
await ev(`document.querySelector('#group-colors [data-value="#e5383b"]').click()`);
await sleep(900);
groups = (await getMap()).groups;
assert.deepEqual([groups[0].label, groups[0].color, await ev(`document.querySelector('.group-label').textContent`)], ['Fase 1', '#e5383b', 'Fase 1'], 'name and colour of the group');
await key('Escape');
assert.equal(await vis('#group-toolbar'), false, 'Esc leaves the group');
await ev(`document.querySelector('.group-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
assert.equal(await vis('#group-toolbar'), true, 'clicking the border selects the group');
await key('Delete');
await sleep(900);
assert.deepEqual([(await getMap()).groups, (await multiKids()).length], [[], 2], 'Delete removes the border, not the topics');
await key('z', 2);
await sleep(900);
assert.equal((await getMap()).groups.length, 1, 'undo brings the group back');
// copy two topics and paste them under another one
await clickNode('multiA'); await ctrlClick('multiB');
await key('c', 2);
await clickNode('Cronograma');
const cronKids = async () => (await getMap()).root.children.find(c => c.text.startsWith('Cronograma')).children.map(c => c.text);
const cronBefore = await cronKids();
await key('v', 2);
await sleep(900);
assert.deepEqual((await cronKids()).slice(cronBefore.length), ['multiA', 'multiB'], 'both topics are pasted, in order');
await key('z', 2);
await sleep(900);
// dragging one of the selected topics moves them all, in one undo step
await clickNode('multiA'); await ctrlClick('multiB');
const ma = await rect('multiA'), cr = await rect('Cronograma');
const cronLeft = (await getMap()).root.children.find(c => c.text.startsWith('Cronograma')).side === 'left';
const [mx0, my0, mx1, my1] = [ma.x + ma.w / 2, ma.y + ma.h / 2, cronLeft ? cr.x + 3 : cr.x + cr.w - 3, cr.y + cr.h / 2];
await mouse('mousePressed', mx0, my0);
for (let i = 1; i <= 5; i++) { await mouse('mouseMoved', mx0 + (mx1 - mx0) * i / 5, my0 + (my1 - my0) * i / 5); await sleep(30); }
await mouse('mouseReleased', mx1, my1);
await sleep(900);
const moved = await cronKids(), at = moved.indexOf('multiA');
assert.deepEqual([moved.length, moved.slice(at, at + 2)], [cronBefore.length + 2, ['multiA', 'multiB']], 'dragging one selected topic moves them all, together and in order');
assert.equal(await rings(), 2, 'both stay selected after the move');
await key('z', 2);
await sleep(900);
assert.equal((await multiKids()).length, 2, 'one undo step brings both back');
// delete both; the group, left with no topics, goes with them
await clickNode('multiA'); await ctrlClick('multiB');
await key('Delete');
await sleep(900);
assert.deepEqual([(await multiKids()).length, (await getMap()).groups, await rings()], [0, [], 1], 'Delete removes every selected topic');
await key('Escape');

// focus mode: Ctrl+. shows only the branch; Esc leaves; "Focar neste ramo" menu; "Sair do foco" button
await clickNode('Cronograma');
await key('.', 2);
await sleep(300);
assert.equal(await ev(`!document.querySelector('#focus-bar').hidden`), true, 'focus bar appears');
const inFocus = await texts();
assert.ok(inFocus.some(t => t.startsWith('Cronograma')), 'focused branch appears');
assert.ok(!inFocus.some(t => t.startsWith('Recursos')), 'other branches disappear');
await key('Escape');
await sleep(300);
assert.equal(await ev(`document.querySelector('#focus-bar').hidden`), true, 'Esc leaves focus');
assert.ok((await texts()).some(t => t.startsWith('Recursos')), 'whole map is back');
await clickNode('Cronograma');
await ev(`document.querySelector('#more-btn').click()`);
await menu('focus');
await sleep(300);
assert.ok(!(await texts()).some(t => t.startsWith('Recursos')), '"Focar neste ramo" menu');
await key('Tab'); await typeText('Novo no foco'); await key('Enter');  // editing keeps working in focus
await sleep(900);
assert.ok((await getMap()).root.children.find(c => c.text.startsWith('Cronograma')).children.some(c => c.text === 'Novo no foco'));
await ev(`document.querySelector('#focus-exit').click()`);
await sleep(300);
assert.equal(await ev(`document.querySelector('#focus-bar').hidden`), true, 'button leaves focus');

// outline mode: editable list; Enter creates an item; Tab/Shift+Tab indents; Backspace on an empty item deletes; Esc returns to the map
const cronNode = async () => (await getMap()).root.children.find(c => c.text.startsWith('Cronograma'));
await ev(`document.querySelector('#outline-btn').click()`);
assert.equal(await ev(`!document.querySelector('#outline-view').hidden`), true, 'outline appears');
assert.equal(await ev(`getComputedStyle(document.querySelector('#canvas')).display`), 'none', 'map disappears');
const countVisible = (n) => 1 + (n.collapsed ? 0 : n.children.reduce((a, c) => a + countVisible(c), 0));
assert.equal(await ev(`document.querySelectorAll('#outline-view input').length`), countVisible((await getMap()).root), 'one line per visible node');
const q2 = (await cronNode()).children.find(c => c.text === 'Q2');
await ev(`(() => { const i = document.querySelector('#outline-view [data-id="${q2.id}"] > .row input'); i.focus(); i.setSelectionRange(99, 99); })()`);
await key('Enter');
assert.equal(await ev(`document.activeElement.value`), '', 'Enter creates an empty item with focus');
await typeText('Q3');
await key('Enter');
await key('Backspace');  // empty item: deletes and goes back to the previous one
await sleep(900);
assert.deepEqual((await cronNode()).children.map(c => c.text).filter(t => /^Q\d$/.test(t)), ['Q1', 'Q2', 'Q3'], 'Q3 created, empty one deleted');
assert.equal(await ev(`document.activeElement.value`), 'Q3', 'focus goes back to the previous item');
await key('Tab');
await sleep(900);
assert.deepEqual((await cronNode()).children.find(c => c.text === 'Q2').children.map(c => c.text), ['Q3'], 'Tab indents into Q2');
await key('Tab', 8);
await sleep(900);
assert.ok((await cronNode()).children.some(c => c.text === 'Q3'), 'Shift+Tab outdents');
await ev(`(() => { const i = document.activeElement; i.value = 'Q3 revisado'; })()`);
await key('ArrowUp');  // leaving the line confirms the text
await sleep(900);
assert.ok((await cronNode()).children.some(c => c.text === 'Q3 revisado'), 'text editing in the outline');
await key('Escape');
assert.equal(await ev(`document.querySelector('#outline-view').hidden`), true, 'Esc returns to the map');
assert.ok((await texts()).includes('Q3 revisado'), 'map shows the new item');

// export: Markdown, PNG (a real image) and PDF (browser print)
await ev(`(() => {
  window.__downloads = [];
  HTMLAnchorElement.prototype.click = function () { if (this.download) window.__downloads.push([this.download, this.href]); };
  window.print = () => { window.__printed = true; };
})()`);
await ev(`document.querySelector('#export-btn').click()`);
assert.equal(await ev(`!document.querySelector('#export-menu').hidden`), true, 'export menu opens');
await ev(`document.querySelector('#export-menu [data-export="md"]').click()`);
await sleep(300);
let dl = await ev(`window.__downloads.at(-1)`);
assert.match(dl[0], /\.md$/, '.md file');
const md = await ev(`fetch('${dl[1]}').then(r => r.text())`);
assert.match(md, /^# Planejamento/, 'title in the Markdown');
assert.match(md, /\n- Recursos/, 'branches in the Markdown');
await ev(`document.querySelector('#export-btn').click()`);
await ev(`document.querySelector('#export-menu [data-export="png"]').click()`);
await sleep(2500);
dl = await ev(`window.__downloads.at(-1)`);
assert.match(dl[0], /\.png$/, '.png file');
const png = await ev(`fetch('${dl[1]}').then(r => r.arrayBuffer()).then(b => [b.byteLength, [...new Uint8Array(b.slice(0, 4))]])`);
assert.ok(png[0] > 5000, `PNG has content (${png[0]} bytes)`);
assert.deepEqual(png[1], [137, 80, 78, 71], 'PNG signature');
await ev(`document.querySelector('#export-btn').click()`);
await ev(`document.querySelector('#export-menu [data-export="pdf"]').click()`);
await sleep(300);
assert.equal(await ev(`window.__printed`), true, 'PDF opens the print dialog');
assert.equal(await ev(`document.querySelector('#export-menu').hidden`), true, 'menu closes');

// review M4: Esc on a freshly created node leaves no empty undo step
const q1Text = async () => (await getMap()).root.children.find(c => c.text.startsWith('Cronograma')).children[0].text;
await clickNode('Q1');
await key('F2'); await typeText('Q1 editado'); await key('Enter');
await key('Tab'); await key('Escape');  // creates and discards a child
await key('z', 2);
await sleep(900);
assert.equal(await q1Text(), 'Q1', 'the first Ctrl+Z undoes the last real change');

// review M6: starting an edit with a dead key (accent) does not lose the accent
await clickNode('Q1');
await cmd('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Dead', code: 'Quote', windowsVirtualKeyCode: 222 });
await cmd('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Dead', code: 'Quote', windowsVirtualKeyCode: 222 });
await typeText('á');
assert.equal(await ev(`document.querySelector('#editor').value`), 'á', 'accent goes into the edit');
await key('Escape');

// review M2: with a save error, leaving the map asks; cancelling stays on the map with the change pending
await ev(`(() => { window.__realFetch = window.fetch; window.fetch = (u, o) => (o?.method === 'PUT' ? Promise.reject(new Error('offline')) : window.__realFetch(u, o)); })()`);
await clickNode('Q1');
await key('F2'); await typeText('Q1 offline'); await key('Enter');
await sleep(900);
assert.match(await ev(`document.querySelector('#status').textContent`), /Erro ao salvar/);
dlg.accept = false;
await ev(`location.hash = '#/'`);
await sleep(500);
dlg.accept = true;
assert.equal(await ev(`document.body.dataset.view`), 'editor', 'cancel stays on the map');
assert.match(await ev(`location.hash`), /^#\/map\//, 'address goes back to the map');
assert.ok((await texts()).includes('Q1 offline'), 'change stays on screen');
await ev(`window.fetch = window.__realFetch`);
await sleep(6000);  // retry every 5 s
assert.equal(await q1Text(), 'Q1 offline', 'change saved when the network returns');

// version history: the panel lists versions; restoring the oldest brings back the initial map; Ctrl+Z returns
const recKids = async () => (await recursos()).children.map(c => c.text);
const recBefore = await recKids();
await ev(`document.querySelector('#history-btn').click()`);
await sleep(500);
assert.equal(await ev(`!document.querySelector('#history-panel').hidden`), true, 'history panel opens');
assert.ok(await ev(`document.querySelectorAll('#history-list li').length`) >= 1, 'lists versions');
dlg.accept = true;
await ev(`[...document.querySelectorAll('#history-list [data-restore]')].at(-1).click()`);  // the oldest
await sleep(1200);
assert.deepEqual(await recKids(), ['Time', 'Orçamento'], 'old version restored');
assert.equal(await ev(`document.querySelector('#history-panel').hidden`), true, 'panel closes');
await key('z', 2);
await sleep(900);
assert.deepEqual(await recKids(), recBefore, 'Ctrl+Z undoes the restore');

// show this branch as: org chart / list / map via the node's ⋯ menu
const recNow = async () => (await getMap()).root.children.find(c => c.text.startsWith('Recursos'));
const branchAs = async (v) => {
  await clickNode('Recursos');
  await ev(`document.querySelector('#more-btn').click()`);
  assert.equal(await ev(`!document.querySelector('#branch-layout-row').hidden`), true, 'option in the menu');
  await ev(`document.querySelector('#branch-layout-row [data-value="${v}"]').click()`);
  await sleep(900);
};
await branchAs('org');
assert.equal((await recNow()).branchLayout, 'org');
const recR2 = await rect('Recursos'), orcR2 = await rect('Orçamento');
assert.ok(orcR2.y > recR2.y + recR2.h - 4, 'children below the branch (org chart)');
assert.ok(await ev(`[...document.querySelectorAll('#viewport path.edge')].some(p => / C/.test(p.getAttribute('d')) && p.getAttribute('d').split(' ').length > 2)`));
await branchAs('list');
assert.equal((await recNow()).branchLayout, 'list');
await branchAs('');
assert.equal((await recNow()).branchLayout, null, 'Mapa goes back to the default');
await clickNode('Planejamento');
await ev(`document.querySelector('#more-btn').click()`);
assert.equal(await ev(`document.querySelector('#branch-layout-row').hidden`), true, 'root does not have the option');
await key('Escape');

// conflict: another "tab" saves first
await sleep(900);
const cur = await getMap();
await fetch(BASE + '/api/maps/demo', { method: 'PUT', body: JSON.stringify(cur) });
await key('F2'); await typeText('Cronograma 2026'); await key('Enter');
await sleep(900);
assert.match(await status(), /outra aba/, 'conflict detected');

// review I1: editing after the conflict keeps the close-tab warning
await key('F2'); await typeText(' depois'); await key('Enter');
assert.equal(await unloadBlocked(), true, 'beforeunload warns after the conflict');

// presentation: ▶ enters; → advances to the branch; ← goes back; Esc leaves
const nSlides = (await getMap()).root.children.length + 1;
await ev(`document.querySelector('#present-btn').click()`);
await sleep(400);
assert.equal(await ev(`document.body.classList.contains('presenting')`), true, 'enters the presentation');
assert.equal(await ev(`document.querySelector('#present-count').textContent`), `1 / ${nSlides}`);
await key('ArrowRight');
await sleep(300);
assert.equal(await ev(`document.querySelector('#present-count').textContent`), `2 / ${nSlides}`, '→ advances');
const firstBranch = (await getMap()).root.children[0].text;
const onSlide = await texts();
assert.ok(onSlide.includes(firstBranch) && !onSlide.includes((await getMap()).root.text), 'slide shows only the branch');
assert.equal(await ev(`!!document.querySelector('.selected-ring')`), false, 'no selection in the presentation');
await key('ArrowLeft');
await sleep(300);
assert.equal(await ev(`document.querySelector('#present-count').textContent`), `1 / ${nSlides}`, '← goes back');
await key('Escape');
await sleep(300);
assert.equal(await ev(`document.body.classList.contains('presenting')`), false, 'Esc leaves');

// duplicate and trash: the map menu duplicates and opens the copy; move to trash; restore; duplicate/delete from the list; delete permanently
dlg.accept = true;
const mapIds = async () => (await (await fetch(BASE + '/api/maps')).json()).map(m => m.id);
const trashIds = async () => (await (await fetch(BASE + '/api/trash')).json()).map(m => m.id);
await ev(`document.querySelector('#map-menu-btn').click()`);
assert.equal(await ev(`!document.querySelector('#map-menu').hidden`), true, 'map menu opens');
await ev(`document.querySelector('#map-menu [data-map-action="duplicate"]').click()`);
await sleep(1500);
const copyId = await ev(`location.hash.split('/').pop()`);
assert.notEqual(copyId, 'demo', 'opens the copy');
assert.match(await ev(`document.querySelector('#title').textContent`), /\(cópia\)$/);
await ev(`document.querySelector('#map-menu-btn').click()`);
await ev(`document.querySelector('#map-menu [data-map-action="trash"]').click()`);
await sleep(1200);
assert.equal(await ev(`document.body.dataset.view`), 'list', 'goes back to the list');
assert.ok(!(await mapIds()).includes(copyId) && (await trashIds()).includes(copyId), 'copy in the trash');
assert.match(await ev(`document.querySelector('#trash summary').textContent`), /Lixeira \(1\)/);
await ev(`document.querySelector('#trash').open = true`);
await ev(`document.querySelector('#trash-list [data-restore="${copyId}"]').click()`);
await sleep(800);
assert.ok((await mapIds()).includes(copyId), 'restored');
await ev(`document.querySelector('#maps [data-duplicate="demo"]').click()`);
await sleep(800);
const extra = (await mapIds()).filter(id => id !== 'demo' && id !== copyId);
assert.equal(extra.length, 1, 'duplicate via the list');
await ev(`document.querySelector('#maps [data-delete="${extra[0]}"]').click()`);
await sleep(800);
assert.ok((await trashIds()).includes(extra[0]), 'delete via the list goes to the trash');
await ev(`document.querySelector('#trash').open = true`);
await ev(`document.querySelector('#trash-list [data-purge="${extra[0]}"]').click()`);
await sleep(800);
assert.ok(!(await trashIds()).includes(extra[0]), 'delete permanently');

// assistant: the same floating logo and request as in skills and boards; the answer is a list of operations on topics,
// and nothing outside the closed list of kinds and fields reaches the map
const fake = await fakeProvider();
await fake.use();
await fetch(BASE + '/api/maps/aimap', { method: 'PUT', body: JSON.stringify({ version: 0, layout: 'map', root: n('Mapa central', [
  n('Pesquisa', [n('Entrevistas')], 'left', '#2f5bea'),
  n('Produto', [], 'right', '#e5383b'),
]) }) });
await ev(`location.hash = '#/map/aimap'`); await sleep(1500);
const aiMap = async () => (await fetch(BASE + '/api/maps/aimap')).json();
const outline = (node) => [node.text, ...node.children.map(outline)];
const aiBox = () => ev(`(() => { const d = document.querySelector('#ai'), q = s => d.querySelector(s); return { open: d.open, llm: q('#ai-llm span').textContent, hint: q('#ai-hint').textContent.slice(0, 21), busy: !q('#ai-busy').hidden, error: q('#ai-error').hidden ? '' : q('#ai-error').textContent }; })()`);
const aiSend = (text) => ev(`(() => { document.querySelector('#ai-prompt').value = ${JSON.stringify(text)}; document.querySelector('#ai-send').click(); })()`);
const aiNote = () => ev(`document.querySelector('#map-ai-usage').hidden ? '' : document.querySelector('#map-ai-usage').textContent`);
assert.deepEqual(await ev(`(() => { const b = document.querySelector('#map-ai-btn').getBoundingClientRect(), d = document.querySelector('#dock').getBoundingClientRect(); return [b.width > 0, b.bottom <= d.top]; })()`), [true, true], 'the assistant logo floats over the map, above the zoom controls');
await ev(`document.querySelector('#map-ai-btn').click()`); await sleep(600);
assert.deepEqual(await aiBox(), { open: true, llm: 'Usando Personalizado (compatível com OpenAI) · fake-1', hint: 'Os textos dos tópicos', busy: false, error: '' }, 'the request shows the selected LLM and what a map sends');
fake.says(JSON.stringify({ operations: [
  { op: 'update', id: 't1', text: 'Lançamento', shape: 'rounded', icons: ['🎯'] },
  { op: 'add', parent: 't1', text: 'Riscos', name: 'n1', color: '#e5383b', shape: 'cloud', icons: ['⚠️', '🦄'] },
  { op: 'add', parent: 'n1', text: 'Orçamento' },
  { op: 'add', parent: 't3', text: 'Cinco usuários\u202e' },
  { op: 'link', from: 't4', to: 'n1', label: 'depende' },
  { op: 'add', parent: 't1', text: 'Limpo', id: 'evil', url: 'javascript:alert(1)', image: { id: 'f'.repeat(32) }, children: [{ text: 'aninhado' }], onclick: 'alert(1)', color: 'red' },
  { op: 'add', parent: 't99', text: 'sem pai' },
  { op: 'delete', id: 't1' },
  { op: 'eval', code: 'alert(1)' },
] }), { prompt_tokens: 500, completion_tokens: 80 });
await aiSend('acrescente os riscos'); await sleep(500);
assert.equal((await aiBox()).busy, true, 'a spinner shows while the LLM works');
await sleep(2500);
assert.equal((await aiBox()).open, false, 'an answer that only adds, and names a centre still called by its first name, is applied without a question');
assert.equal(await aiNote(), 'Tópicos: 4 criados, 1 alterados, 0 apagados · 3 operações inválidas descartadas · Entrada: 500 tokens · Saída: 80 tokens · 1 caracteres ocultos removidos da resposta', 'beside the logo: what was done, what was refused and what it cost');
const sentMap = fake.seen[0].body.messages[1].content;
assert.ok(/<map-([0-9a-f]{16})>\n\{"id": "t1", "text": "Mapa central", "children": \[\{"id": "t2", "text": "Pesquisa", "children": \[\{"id": "t3", "text": "Entrevistas"\}\]\}, \{"id": "t4", "text": "Produto"\}\]\}\n<\/map-\1>\n\n<request-\1>\nacrescente os riscos\n<\/request-\1>$/.test(sentMap), `the map goes as a tree of texts between tags with a random id: ${sentMap.slice(-400)}`);
await sleep(1500);
let grown = await aiMap();
assert.deepEqual(outline(grown.root), ['Lançamento', ['Pesquisa', ['Entrevistas', ['Cinco usuários']]], ['Produto'], ['Riscos', ['Orçamento']], ['Limpo']], 'the operations became topics');
const riscos = grown.root.children[2], limpo = grown.root.children[3];
assert.deepEqual([riscos.color, riscos.shape, riscos.icons], ['#e5383b', 'cloud', [{ ch: '⚠️', side: 'left' }]], 'colour, shape and only the icons the app offers');
assert.ok(limpo.id !== 'evil' && !('url' in limpo) && !('image' in limpo) && !('onclick' in limpo) && /^#[0-9a-f]{6}$/i.test(limpo.color), 'ids are made here, nothing outside the list of fields is stored, and an invalid colour is ignored');
assert.deepEqual(grown.links.map(k => [k.from, k.to, k.label]), [[grown.root.children[1].id, riscos.id, 'depende']], 'a relation arrow between an existing topic and a new one');
await key('z', 2); await sleep(1500);
assert.deepEqual(outline((await aiMap()).root), ['Mapa central', ['Pesquisa', ['Entrevistas']], ['Produto']], 'one Ctrl+Z takes the whole answer back');
// an answer that changes or deletes what exists asks first; a topic of the map cannot order that by itself
fake.says(JSON.stringify({ operations: [{ op: 'update', id: 't2', text: 'Descoberta' }, { op: 'delete', id: 't4' }] }));
dlg.accept = false;
await ev(`document.querySelector('#map-ai-btn').click()`); await sleep(600);
await aiSend('renomeie Pesquisa e apague Produto'); await sleep(2500);
assert.equal(dlg.last, 'A resposta altera 1 e apaga 1 tópicos que já existem. Aplicar?');
assert.deepEqual([(await aiBox()).error, outline((await aiMap()).root)], ['Nada foi aplicado.', ['Mapa central', ['Pesquisa', ['Entrevistas']], ['Produto']]], 'refusing the question leaves the map alone');
dlg.accept = true;
await aiSend('renomeie Pesquisa e apague Produto'); await sleep(4000);
assert.deepEqual([(await aiBox()).open, outline((await aiMap()).root)], [false, ['Mapa central', ['Descoberta', ['Entrevistas']]]], 'accepting it renames one topic and deletes the other');
assert.equal(await aiNote(), 'Tópicos: 0 criados, 1 alterados, 1 apagados', 'beside the logo: what changed');
const aiVersions = await (await fetch(BASE + '/api/maps/aimap/history')).json();
assert.ok((await Promise.all(aiVersions.map(h => fetch(BASE + '/api/maps/aimap/history/' + h.version).then(r => r.json())))).some(b => b.root.children.some(c => c.text === 'Produto')), 'the map from before the change went to the version history');
fake.says('Não sei fazer isso.');
await ev(`document.querySelector('#map-ai-btn').click()`); await sleep(600);
await aiSend('qualquer coisa'); await sleep(2500);
assert.equal((await aiBox()).error, 'A resposta não trouxe nenhum desenho válido. Nada foi alterado.', 'an answer that is not a set of operations changes nothing');
await ev(`document.querySelector('#ai-cancel').click()`);
// the same request from the bar of a selected topic: only that topic and its branch are sent, and nothing else can change
await clickNode('Descoberta'); await sleep(900);
assert.equal(await ev(`document.querySelector('#ai-node-btn').offsetParent !== null`), true, 'the bar of a selected topic has the assistant');
await ev(`document.querySelector('#ai-node-btn').click()`); await sleep(600);
assert.match(await ev(`document.querySelector('#ai-hint').textContent`), /^O pedido vale só para "Descoberta" e o que está abaixo dele\./, 'the request says which topic it is about');
fake.says(JSON.stringify({ operations: [
  { op: 'add', parent: 't1', text: 'Roteiro', name: 'n1' },
  { op: 'add', parent: 'n1', text: 'Perguntas' },
  { op: 'update', id: 't2', text: 'Conversas' },
  { op: 'delete', id: 't1' },
  { op: 'delete', id: 't3' },
] }));
dlg.accept = true;
const asked = fake.seen.length;
await aiSend('detalhe este tópico'); await sleep(4000);
const branchAsk = fake.seen[asked].body.messages;
assert.ok(branchAsk[0].content.includes('"t1" is that topic, not the centre of the map'), 'the model is told the request is about one topic');
assert.ok(/<map-([0-9a-f]{16})>\n\{"above": \["Mapa central"\], "topic": \{"id": "t1", "text": "Descoberta", "children": \[\{"id": "t2", "text": "Entrevistas"\}\]\}\}\n<\/map-\1>/.test(branchAsk[1].content), `only the branch goes, with the titles above it: ${branchAsk[1].content.slice(0, 300)}`);
assert.equal(dlg.last, 'A resposta altera 1 e apaga 0 tópicos que já existem. Aplicar?');
assert.deepEqual(outline((await aiMap()).root), ['Mapa central', ['Descoberta', ['Conversas'], ['Roteiro', ['Perguntas']]]], 'the topic keeps its place and only its branch changed');
assert.equal(await aiNote(), 'Tópicos: 2 criados, 1 alterados, 0 apagados · 2 operações inválidas descartadas', 'the topic asked about cannot be deleted by the answer');
await fake.drop();

finish();
