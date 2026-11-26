// E2E part: the login page and the mind map: editing, undo, style, layout, dragging and links.
// Run by tests/e2e.mjs with the other parts, or alone: node tests/e2e/map-basics.mjs
import { assert, BASE, clickNode, cmd, dlg, ev, finish, getMap, key, login, menu, mouse, rect, recursos, shown, sleep, status, tab, texts, typeText, unloadBlocked, visible } from './harness.mjs';

// login page: without a session the app sends you there; a wrong password warns; the right one gets in
await cmd('Page.navigate', { url: BASE + '/' }); await sleep(1200);
assert.equal(await ev(`location.pathname`), '/login.html', 'without a login, goes to the login page');
// if Chrome's options are not enough on this machine, the stored choice guarantees pt-BR
if (await ev(`navigator.language`) !== 'pt-BR') { await ev(`localStorage.setItem('brainstorm:lang', 'pt-BR')`); await cmd('Page.navigate', { url: BASE + '/login.html' }); await sleep(1200); }
assert.deepEqual(await ev(`[document.documentElement.lang, document.querySelector('#lang').value, document.querySelector('#lang').options.length, document.title]`),
  ['pt-BR', 'pt-BR', 9, 'Entrar · Brainstorm'], 'login page loads the texts and the language selector without a session');
assert.equal(await ev(`document.querySelector('.page-footer').textContent`), 'Kikuchi Software - todos os direitos reservados - 2026', 'the login page shows the footer');
const submitLogin = (u, p) => ev(`(() => { document.querySelector('#login-user').value = '${u}'; document.querySelector('#login-password').value = '${p}'; document.querySelector('#login-form').requestSubmit(); })()`);
await submitLogin('e2e', 'errada'); await sleep(1600);
assert.equal(await ev(`document.querySelector('#login-error').hidden ? '' : document.querySelector('#login-error').textContent`), 'Usuário ou senha incorretos.', 'wrong password warns');
await submitLogin('e2e', 'senha-e2e'); await sleep(1200);
assert.equal(await ev(`location.pathname`), '/', 'right password gets into the app');
await cmd('Page.navigate', { url: BASE + '/#/map/demo' });
await sleep(1500);
const v0 = (await getMap()).version;
assert.equal(await ev(`document.querySelector('#toolbar').hidden`), true, 'bar only appears after clicking the node');

// Tab creates a child of the root and opens the input; text + Enter confirms
await key('Tab');
assert.equal(await ev(`!document.querySelector('#editor').hidden`), true, 'input open');
await typeText('Nova ideia');
await key('Delete');  // Review Focus 5: Delete inside the input does not delete the node
await key('Enter');
assert.ok((await texts()).includes('Nova ideia'), 'nó criado: ' + (await texts()));
await sleep(900);
let s = await getMap();
assert.ok(JSON.stringify(s).includes('Nova ideia'), 'autosave saved');
assert.equal(s.version, v0 + 1);
assert.equal(await status(), 'Salvo');

// Enter creates a sibling; Esc on the new node discards it
await key('Enter'); await typeText('descartar'); await key('Escape');
assert.ok(!(await texts()).includes('descartar'), 'Esc discards the new node');

// typing over the node edits, replacing the text
await key('x'); await typeText('yz'); await key('Enter');
assert.ok((await texts()).includes('xyz'), 'edição por digitação: ' + (await texts()));

// Delete removes and Ctrl+Z undoes, Ctrl+Shift+Z redoes
await key('Delete');
assert.ok(!(await texts()).includes('xyz'), 'delete: ' + (await texts()) + ' sel=' + (await ev(`document.querySelector('.selected-ring')?.parentNode.textContent`)));
await key('z', 2);
assert.ok((await texts()).includes('xyz'), 'undo');
await key('z', 2 | 8);
assert.ok(!(await texts()).includes('xyz'), 'redo');
await key('z', 2);

// arrows: from the root to the right, Space collapses
await sleep(900); await cmd('Page.reload'); await sleep(1500);
await key('ArrowRight');
const sel = await ev(`document.querySelector('.selected-ring').parentNode.dataset.id`);
assert.notEqual(sel, (await getMap()).root.id, 'arrow moved the selection');
// a node navigated to outside the canvas is brought into view
await ev(`document.querySelector('#canvas').dispatchEvent(new WheelEvent('wheel', { deltaY: -3000, clientX: 0, clientY: 0, bubbles: true, cancelable: true }))`);
// ...and the view glides there: the viewport passes through intermediate positions instead of jumping
await ev(`(() => { window.__steps = new Set(); new MutationObserver(() => window.__steps.add(document.querySelector('#viewport').getAttribute('transform'))).observe(document.querySelector('#viewport'), { attributeFilter: ['transform'] }); })()`);
await key('ArrowRight');
await sleep(700);
assert.ok(await ev(`window.__steps.size`) > 3, 'centring is animated: ' + await ev(`window.__steps.size`) + ' positions');
const onScreen = await ev(`(() => { const r = document.querySelector('.selected-ring').parentNode.getBoundingClientRect(), c = document.querySelector('#canvas').getBoundingClientRect(); return r.left >= c.left && r.right <= c.right && r.top >= c.top && r.bottom <= c.bottom; })()`);
assert.ok(onScreen, 'arrow navigation keeps the selected node on screen');
await ev(`document.querySelector('#zoom-fit').click()`);
const before = (await texts()).length;
await ev(`(() => { const g=[...document.querySelectorAll('.node')].find(g=>g.textContent.startsWith('Cronograma')); g.dispatchEvent(new MouseEvent('click',{bubbles:true})); })()`);
await key(' ');
assert.ok((await texts()).length < before, 'Space collapsed');
await key(' ');

// floating bar: colour and shape on the selected node
await clickNode('Recursos');
assert.equal(await ev(`!document.querySelector('#toolbar').hidden`), true, 'toolbar visible');
await ev(`document.querySelector('#style-btn').click()`);
await ev(`document.querySelector('#style-pop [data-prop="color"] [data-value="#14b8a6"]').click()`);
await ev(`document.querySelector('#style-pop [data-prop="shape"] [data-value="rect"]').click()`);
await sleep(900);
const rec = (await getMap()).root.children.find(c => c.text === 'Recursos');
assert.equal(rec.color, '#14b8a6');
assert.equal(rec.shape, 'rect');
assert.equal(await ev(`[...document.querySelectorAll('#viewport path')].filter(p => p.getAttribute('stroke') === '#14b8a6').length`), 3, 'descendants inherit the colour');

// style panel: Shape/Border/Line tabs, no fill, custom colour, cloud, branch outline
const recNode = async () => (await getMap()).root.children.find(c => c.text === 'Recursos');
const pick = (panel, prop, value) => ev(`document.querySelector('#style-pop [data-panel="${panel}"] [data-prop="${prop}"] [data-value="${value}"]').click()`);
const recG = `[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('Recursos'))`;
await pick('shape', 'shape', 'cloud');
assert.equal(await ev(`!!${recG}.querySelector('path.cloud')`), true, 'cloud shape');
await pick('shape', 'color', 'none');
await sleep(900);
assert.equal((await recNode()).fillNone, true, 'no fill');
// (the '+' opens the native colour picker, which does not run in headless: applies the colour directly through the input)
await ev(`(() => { const i = document.querySelector('#custom-color'); i.value = '#123456'; i.dispatchEvent(new Event('change')); })()`);
await sleep(900);
assert.equal((await recNode()).color, '#123456', 'custom colour');
assert.equal((await recNode()).fillNone, false, 'colour fills again');
assert.equal(await ev(`!!document.querySelector('#style-pop [data-panel="shape"] [data-prop="color"] [data-value="#123456"]')`), true, 'custom colour becomes a swatch');
await ev(`document.querySelector('#boundary').click()`);
await sleep(900);
assert.equal((await recNode()).boundary, true);
assert.equal(await ev(`!!document.querySelector('#viewport .boundary')`), true, 'branch outline');
await tab('border');
assert.equal(await shown('#style-pop [data-panel="border"]'), true, 'border tab');
assert.equal(await shown('#style-pop [data-panel="shape"]'), false);
await pick('border', 'borderColor', '#e5383b');
await pick('border', 'borderWidth', 'thick');
await pick('border', 'borderStyle', 'dashed');
await sleep(900);
let rn = await recNode();
assert.deepEqual([rn.borderColor, rn.borderWidth, rn.borderStyle], ['#e5383b', 'thick', 'dashed']);
assert.equal(await ev(`(() => { const p = ${recG}.querySelector('path.cloud'); return p.getAttribute('stroke') + ' ' + !!p.getAttribute('stroke-dasharray'); })()`), '#e5383b true', 'border drawn');
await tab('line');
await pick('line', 'lineColor', '#2f5bea');
await pick('line', 'lineStyle', 'dashed');
await sleep(900);
assert.equal(await ev(`[...document.querySelectorAll('#viewport path.edge')].filter(p => p.getAttribute('stroke') === '#2f5bea' && p.getAttribute('stroke-dasharray')).length`), 1, 'parent line styled');
await pick('line', 'lineStyle', 'dashed');  // clicking the active one returns to the default
await sleep(900);
assert.equal((await recNode()).lineStyle, null);
await tab('shape');

// "+" buttons create a child and a sibling
await ev(`document.querySelector('#add-child').click()`);
assert.equal(await ev(`!document.querySelector('#editor').hidden`), true, '+ child opens editing');
await typeText('Pelo mais'); await key('Enter');
assert.equal((await getMap()).root.children.length >= 2, true);
assert.ok((await texts()).includes('Pelo mais'));

// layout and zoom
await ev(`(() => { const s = document.querySelector('#layout-select'); s.value = 'org'; s.dispatchEvent(new Event('change')); })()`);
await sleep(900);
assert.equal((await getMap()).layout, 'org');
await ev(`document.querySelector('#zoom-in').click()`);
assert.notEqual(await ev(`document.querySelector('#zoom-reset').textContent`), '100%');
await ev(`document.querySelector('#zoom-reset').click()`);
assert.equal(await ev(`document.querySelector('#zoom-reset').textContent`), '100%');
await ev(`document.querySelector('#undo').click()`);
assert.equal(await ev(`document.querySelector('#layout-select').value`), 'map', 'undo via the button');
await sleep(900);

// review I2: collapsing the grandparent moves the selection to the collapsed node
await clickNode('Time');
const recBox = `[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('Recursos'))`;
await ev(`${recBox}.querySelector('.toggle').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
assert.match(await ev(`document.querySelector('.selected-ring').parentNode.textContent`), /^Recursos/, 'selection moves up on collapse');
assert.equal(await ev(`${recBox}.querySelector('.toggle text')?.textContent`), String((await getMap()).root.children.find(c => c.text.startsWith('Recursos')).children.length), 'collapsed shows the number of children');
await ev(`${recBox}.querySelector('.toggle').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
await sleep(900);
assert.equal(await ev(`${recBox}.querySelector('.toggle text')`), null, 'expanded: just the circle, no text');

// review M1: entering and leaving edit mode without changing anything does not save
const vBefore = (await getMap()).version;
await key('F2'); await key('Enter');
await sleep(900);
assert.equal((await getMap()).version, vBefore, 'an edit with no change does not save');

// review M5: text being typed protects closing and navigation ends the edit
await key('F2'); await ev(`document.querySelector('#editor').setSelectionRange(999, 999)`); await typeText(' rascunho');
assert.equal(await unloadBlocked(), true, 'beforeunload warns during editing');
await ev(`location.hash = '#/'`); await sleep(600);
await ev(`location.hash = '#/map/demo'`); await sleep(1200);
assert.equal(await ev(`document.querySelector('#editor').hidden`), true, 'editing ended on navigation');
assert.ok((await texts()).some(t => t.endsWith('rascunho')), 'typed text was confirmed');
await key('Tab');
assert.equal(await ev(`!document.querySelector('#editor').hidden`), true, 'keyboard works after going back');
await key('Escape');
await sleep(900);

// dragging a branch: Q1 becomes a child of Recursos (left side → drop on the left), placeholder appears, Ctrl+Z undoes

const q1 = await rect('Q1'), recR = await rect('Recursos');
await mouse('mousePressed', q1.x + q1.w / 2, q1.y + q1.h / 2);
for (let i = 1; i <= 5; i++) {
  await mouse('mouseMoved', q1.x + q1.w / 2 + (recR.x - 10 - q1.x - q1.w / 2) * i / 5, q1.y + q1.h / 2 + (recR.y + recR.h / 2 - q1.y - q1.h / 2) * i / 5);
  await sleep(30);
}
assert.equal(await ev(`!!document.querySelector('#viewport .drop-placeholder')`), true, 'placeholder visible');
await mouse('mouseReleased', recR.x - 10, recR.y + recR.h / 2);
await sleep(900);
assert.ok((await recursos()).children.some(c => c.text === 'Q1'), 'Q1 moved to Recursos');
assert.equal(await ev(`!!document.querySelector('#viewport .drop-placeholder')`), false, 'placeholder disappears on drop');
await key('z', 2);
await sleep(900);
assert.ok(!(await recursos()).children.some(c => c.text === 'Q1'), 'undo moves it back');

// linking nodes: "Ligar" button on Q2, move to Time shows the preview, clicking creates the arrow; clicking it + Del deletes; Ctrl+Z restores
const center = (r) => [r.x + r.w / 2, r.y + r.h / 2];
const clickAnchor = async (side) => {
  const [x, y] = await ev(`(() => { const r = document.querySelector('.link-anchor[data-side="${side}"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  await mouse('mousePressed', x, y); await mouse('mouseReleased', x, y);
};
await clickNode('Q2');
await ev(`document.querySelector('#link-btn').click()`);
const [tx, ty] = center(await rect('Time'));
// without choosing a side: no active side, no preview, and clicking the target does not link
assert.equal(await ev(`document.querySelectorAll('.link-anchor.active').length`), 0, 'no side preselected');
await mouse('mouseMoved', tx, ty);
assert.equal(await ev(`!!document.querySelector('#viewport .link-preview')`), false, 'no preview before choosing the side');
await mouse('mousePressed', tx, ty); await mouse('mouseReleased', tx, ty);
await sleep(300);
assert.equal((await getMap()).links?.length ?? 0, 0, 'clicking the target without a side does not link');
assert.equal(await ev(`document.querySelectorAll('.link-anchor:not([hidden])').length`), 4, 'stays in link mode');
await clickAnchor('left');
await mouse('mouseMoved', tx, ty);
assert.equal(await ev(`!!document.querySelector('#viewport .link-preview')`), true, 'preview after choosing the side');
await mouse('mousePressed', tx, ty);
await mouse('mouseReleased', tx, ty);
await sleep(900);
assert.equal((await getMap()).links.length, 1, 'link saved');
assert.equal(await ev(`document.querySelectorAll('#viewport .link').length`), 1, 'arrow drawn');
await ev(`document.querySelector('#viewport .link-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
await key('Delete');
await sleep(900);
assert.equal((await getMap()).links.length, 0, 'Del deletes the selected link');
assert.ok((await texts()).includes('Q2'), 'Del did not delete the node');
await key('z', 2);
await sleep(900);
assert.equal((await getMap()).links.length, 1, 'undo restores the link');
// "Ligar" button on the bar: then click the target node
await clickNode('Q2');
await ev(`document.querySelector('#link-btn').click()`);
await clickAnchor('left');
const [qx, qy] = center(await rect('Recursos'));  // far from Q2's "+"
await mouse('mousePressed', qx, qy);  // without moving first: direct click on the target
await mouse('mouseReleased', qx, qy);
await sleep(900);
assert.equal((await getMap()).links.length, 2, 'Ligar button creates a link');

// node "⋯" menu: items, copy/paste through the menu and Ctrl+C/Ctrl+V, new child, Esc closes
const menuOpen = () => ev(`!document.querySelector('#node-menu').hidden`);
await clickNode('Q2');
await ev(`document.querySelector('#more-btn').click()`);
assert.equal(await menuOpen(), true, 'menu opens');
assert.deepEqual(await ev(`[...document.querySelectorAll('#node-menu [data-action]')].map(b => b.dataset.action)`),
  ['child', 'sibling', 'collapse', 'focus', 'link', 'copy', 'cut', 'paste', 'delete']);
await menu('copy');
assert.equal(await menuOpen(), false, 'menu closes after an action');
await clickNode('Time');
await ev(`document.querySelector('#more-btn').click()`);
await menu('paste');
await sleep(900);
const timeKids = async () => (await recursos()).children.find(c => c.text === 'Time').children.map(c => c.text);
assert.deepEqual(await timeKids(), ['Q2'], 'paste via the menu');
await clickNode('Q1');
await key('c', 2);
await clickNode('Time');
await key('v', 2);
await sleep(900);
assert.deepEqual(await timeKids(), ['Q2', 'Q1'], 'Ctrl+C / Ctrl+V');
await ev(`document.querySelector('#more-btn').click()`);
await menu('child');
assert.equal(await ev(`!document.querySelector('#editor').hidden`), true, 'new child via the menu');
await key('Escape');
await ev(`document.querySelector('#more-btn').click()`);
await key('Escape');
assert.equal(await menuOpen(), false, 'Esc closes the menu');
await sleep(900);

// clicking outside: the map background closes menus and clears the selection; the header only closes menus; arrows select again
const emptyPoint = () => ev(`(() => { for (let y = 120; y < 700; y += 20) for (let x = 20; x < 1300; x += 20) if (document.elementFromPoint(x, y)?.id === 'canvas') return [x, y]; })()`);
// empty spot in the header (hits neither a button nor the name, which change width)
const headerPoint = () => ev(`(() => { for (let x = 400; x < 1300; x += 10) if (document.elementFromPoint(x, 25)?.classList.contains('topbar')) return [x, 25]; })()`);
await clickNode('Q2');
await ev(`document.querySelector('#more-btn').click()`);
assert.equal(await visible('#node-menu'), true);
const [hx, hy] = await headerPoint(); await mouse('mousePressed', hx, hy); await mouse('mouseReleased', hx, hy);  // header (empty space)
assert.equal(await visible('#node-menu'), false, 'clicking the header closes the menu');
assert.equal(await visible('#toolbar'), true, 'header keeps the selection');
await ev(`document.querySelector('#style-btn').click()`);
const [ex, ey] = await emptyPoint();
await mouse('mousePressed', ex, ey); await mouse('mouseReleased', ex, ey);
assert.equal(await visible('#style-pop'), false, 'background closes the style panel');
assert.equal(await visible('#toolbar'), false, 'background hides the bar');
assert.equal(await visible('#add-child'), false, 'background hides the +');
assert.equal(await ev(`!!document.querySelector('.selected-ring')`), false, 'nothing selected');
await key('Delete');  // no selection: does nothing and does not break
await key('ArrowRight');
assert.equal(await ev(`!!document.querySelector('.selected-ring')`), true, 'arrow selects again');
assert.equal(await ev(`document.querySelector('#toolbar').hidden`), true, 'keyboard navigation does not open the bar');
await sleep(900);

// bending a link: the selected arrow shows the control point; dragging bends; undo/redo; double click returns to automatic
await ev(`document.querySelector('#viewport .link-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
const bh = await ev(`(() => { const r = document.querySelector('#viewport .link-bend').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
const [bx0, by0] = center(bh);
await mouse('mousePressed', bx0, by0);
for (let i = 1; i <= 5; i++) { await mouse('mouseMoved', bx0 + 18 * i, by0 + 14 * i); await sleep(30); }
await mouse('mouseReleased', bx0 + 90, by0 + 70);
await sleep(900);
const bend = async () => (await getMap()).links[0].bend;
assert.ok(Array.isArray(await bend()), 'curve saved');
assert.match(await ev(`document.querySelector('#viewport .link').getAttribute('d')`), / Q/, 'arrow passes through the point');
await key('z', 2);
await sleep(900);
assert.equal(await bend(), undefined, 'undo the curve');
await key('z', 2 | 8);
await sleep(900);
assert.ok(await bend(), 'redo the curve');
await ev(`document.querySelector('#viewport .link-bend').dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))`);
await sleep(900);
assert.equal(await bend(), undefined, 'double click returns to the automatic curve');

// connection points: the 4 "+" on the origin node appear only in "Ligar" mode; choose the side and click the target
const hoverOn = async (prefix) => { const [x, y] = center(await rect(prefix)); await mouse('mouseMoved', x, y); await sleep(50); };
const anchorsShown = () => ev(`[...document.querySelectorAll('.link-anchor')].filter(b => !b.hidden).map(b => b.dataset.side).sort()`);
await clickNode('Cronograma');
assert.deepEqual(await anchorsShown(), [], 'no "+" outside link mode');
await hoverOn('Cronograma');
assert.deepEqual(await anchorsShown(), [], 'hover does not show "+"');
await ev(`document.querySelector('#more-btn').click()`);
await menu('link');
assert.deepEqual(await anchorsShown(), ['bottom', 'left', 'right', 'top'], '4 connection options');
const anchorTop = await ev(`(() => { const r = document.querySelector('.link-anchor[data-side="top"]').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
const [ax, ay] = center(anchorTop);
await mouse('mousePressed', ax, ay); await mouse('mouseReleased', ax, ay);  // chooses the top side
assert.equal(await ev(`document.querySelector('.link-anchor[data-side="top"]').classList.contains('active')`), true);
const recTop = await rect('Recursos');
const [rx, ry] = [recTop.x + recTop.w / 2, recTop.y + 2];  // near the top of Recursos
await mouse('mouseMoved', rx, ry);
assert.equal(await ev(`document.querySelectorAll('#viewport .anchor-dot').length`), 4, 'target shows the 4 points');
await mouse('mousePressed', rx, ry); await mouse('mouseReleased', rx, ry);
await sleep(900);
const newLink = (await getMap()).links.at(-1);
const cron = (await getMap()).root.children.find(c => c.text === 'Cronograma');
assert.equal(newLink.from, cron.id);
assert.deepEqual([newLink.fromSide, newLink.toSide], ['top', 'top'], 'sides saved');
assert.deepEqual(await anchorsShown(), [], '"+" disappear when finished');

// moving the link's target: drag the end of the selected arrow to another node; Ctrl+Z undoes
await ev(`document.querySelector('#viewport .link-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
const endTo = await ev(`(() => { const r = document.querySelector('#viewport .link-end[data-which="to"]').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
const [ex0, ey0] = center(endTo), [ox, oy] = center(await rect('Orçamento'));
await mouse('mousePressed', ex0, ey0);
for (let i = 1; i <= 5; i++) { await mouse('mouseMoved', ex0 + (ox - ex0) * i / 5, ey0 + (oy - ey0) * i / 5); await sleep(30); }
assert.equal(await ev(`!!document.querySelector('#viewport .link-target')`), true, 'new target highlighted');
await mouse('mouseReleased', ox, oy);
await sleep(900);
const orc = (await recursos()).children.find(c => c.text === 'Orçamento');
const first = (await getMap()).links[0];
assert.equal(first.to, orc.id, 'target moved');
assert.ok(first.toSide, 'arrival side saved');
await key('z', 2);
await sleep(900);
assert.notEqual((await getMap()).links[0].to, orc.id, 'undo goes back to the old target');

// link bar: colour, start/end ends, reverse, label and delete
const linkBar = (sel) => ev(`!document.querySelector('${sel}').hidden`);
const clickSel = (sel) => ev(`document.querySelector('${sel}').click()`);
const link0 = async () => (await getMap()).links[0];
await ev(`document.querySelector('#viewport .link-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
assert.equal(await linkBar('#link-toolbar'), true, 'link bar appears');
assert.equal(await visible('#toolbar'), false, 'node bar disappears');
await clickSel('#link-color-btn');
assert.equal(await linkBar('#link-colors'), true);
await clickSel('#link-colors [data-value="#e5383b"]');
await clickSel('#link-end-btn');
assert.equal(await linkBar('#link-markers'), true);
await clickSel('#link-markers [data-value="diamond"]');
await clickSel('#link-start-btn');
await clickSel('#link-markers [data-value="dot-open"]');
await sleep(900);
let l0 = await link0();
assert.deepEqual([l0.color, l0.startMarker, l0.endMarker], ['#e5383b', 'dot-open', 'diamond']);
assert.equal(await ev(`document.querySelector('#viewport path.link').getAttribute('stroke')`), '#e5383b', 'colour applied');
assert.match(await ev(`document.querySelector('#viewport path.link').getAttribute('marker-start')`), /dot-open/, 'start end drawn');
await clickSel('#link-swap');
await sleep(900);
l0 = await link0();
assert.deepEqual([l0.startMarker, l0.endMarker], ['diamond', 'dot-open'], 'reverse swaps the ends');
dlg.answer = 'depende de';
await clickSel('#link-more');
await clickSel('#link-menu [data-action="label"]');
await sleep(900);
assert.equal((await link0()).label, 'depende de', 'label saved');
assert.equal(await ev(`document.querySelector('#viewport .link-label')?.textContent`), 'depende de', 'label drawn');
const nLinks = (await getMap()).links.length;
await clickSel('#link-more');
await clickSel('#link-menu [data-action="delete"]');
await sleep(900);
assert.equal((await getMap()).links.length, nLinks - 1, 'delete the link via the menu');
assert.equal(await linkBar('#link-toolbar'), false, 'bar disappears on delete');

// style on any node: a border on an underlined node becomes an open box; a colour becomes a filled box
const timeG = `[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('Time'))`;
await clickNode('Time');
await ev(`document.querySelector('#style-btn').click()`);
await tab('border');
await pick('border', 'borderColor', '#8b3fd9');
assert.equal(await ev(`(() => { const r = ${timeG}.querySelector('rect[stroke]'); return r && r.getAttribute('stroke') + ' ' + r.getAttribute('fill'); })()`), '#8b3fd9 transparent', 'border on a plain node becomes a box');
await tab('shape');
await pick('shape', 'color', '#2f5bea');
assert.equal(await ev(`${timeG}.querySelector('rect[stroke]').getAttribute('fill')`), '#2f5bea', 'colour on a plain node fills it');
await key('Escape');
await sleep(900);

// resizing: the dot at the selected node's corner changes the width; text wraps; double click returns to automatic
const timeNode = async () => (await recursos()).children.find(c => c.text.startsWith('Equipe') || c.text === 'Time');
await clickNode('Time');
await key('F2'); await typeText('Equipe do projeto e responsabilidades'); await key('Enter');
await sleep(300);
await clickNode('Equipe');
const rh = await ev(`(() => { const r = document.querySelector('#viewport .resize-handle').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
const [rx0, ry0] = center(rh);
const wBefore = (await rect('Equipe')).w;
// Time is on the left side: the dot is at the outer corner (left) and dragging right narrows it
await mouse('mousePressed', rx0, ry0);
for (let i = 1; i <= 5; i++) { await mouse('mouseMoved', rx0 + 20 * i, ry0); await sleep(30); }
await mouse('mouseReleased', rx0 + 100, ry0);
await sleep(900);
const tn = await timeNode();
assert.ok(tn.width && tn.width < wBefore, `saved width is smaller (${tn.width} < ${wBefore})`);
assert.ok(await ev(`[...document.querySelectorAll('.node')].find(g => g.textContent.startsWith('Equipe')).querySelectorAll('tspan').length`) > 1, 'text wraps into lines');
await ev(`document.querySelector('#viewport .resize-handle').dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))`);
await sleep(900);
assert.equal((await timeNode()).width, undefined, 'double click returns to automatic');
await key('z', 2);
await sleep(900);
assert.ok((await timeNode()).width, 'undo restores the width');
assert.equal(await ev(`!!document.querySelector('#viewport .link-handle')`), false, 'dot no longer creates a link');

finish();
