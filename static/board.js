// Drawing board (Excalidraw-style whiteboard): document {type: "board", title, elements}.
// app.js handles routes and autosave; this module handles the board.

import {
  createElement, resizeTo, elementPaths, fillPath, elementBounds, DEFAULTS, elementAt, elementsInBox,
  moveElements, alignElements, resizeElement, selectionBounds, bringToFront, sendToBack, duplicateElements, elementsHitBy, paint, elementsInPolygon, forwardOne, backwardOne, okElement, sanitizeElement,
} from './board-model.js';
import { History, safeUrl, wrapLines, isHex, FILE_ID } from './model.js';
import { t, LANGS } from './i18n.js';
import { openAssistant, closeAssistant, costNotes } from './assistant.js';

const $ = (s) => document.querySelector(s);
const SVG = 'http://www.w3.org/2000/svg';
const svg = $('#board-canvas'), root = $('#board-root');
let deps = null;   // {api, scheduleSave, setStatus, resetSave}
let board = null;  // open board
let tool = 'select', history = new History();
let drawing = null, panning = null, spaceDown = false;
let selection = [], gesture = null, clipboard = null;  // gesture: move / resize / area selection
const TEXT_DEFAULTS = { textAlign: 'left', fontFamily: 'hand' };  // older texts do not have these fields
const style = { ...DEFAULTS, fontSize: 20, ...TEXT_DEFAULTS };  // style for the next elements (the panel changes it)
let editingText = null, erasing = null;
const FONTS = {
  hand: 'Kalam, "Segoe Print", "Comic Sans MS", cursive',  // Kalam ships with it (static/fonts)
  normal: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  code: 'ui-monospace, "Cascadia Code", Consolas, "DejaVu Sans Mono", monospace',
};
const fontOf = (e) => FONTS[e.fontFamily] ?? FONTS.hand;
const lineH = (fs) => fs * 1.25;
const mctx = document.createElement('canvas').getContext('2d');
const view = { x: 0, y: 0, k: 1 };
const SHAPES = new Set(['rectangle', 'diamond', 'ellipse', 'arrow', 'line', 'freedraw']);
const STYLED = new Set([...SHAPES, 'text', 'note', 'bucket']);
const HAS_TEXT = new Set(['text', 'note']);
const NOTE_PAD = 12, NOTE_SIZE = 200, NOTE_COLOR = '#ffec99';  // tools that show the style panel

export function initBoard(d) { deps = d; }
export const currentBoard = () => board;
export const boardPlace = () => ({ view: { ...view }, selection: [...selection] });
export function closeBoard() { stopBoardPresentation(); board = null; closeAssistant(); $('#board-ai-usage').hidden = true; }

export const newBoard = (id, title = 'Untitled board') => ({ id, version: 0, type: 'board', title, elements: [] });

export async function openBoard(id) {
  const r = await deps.api('GET', `/${id}`);
  if (location.hash !== `#/board/${id}`) return;  // the user already left while it was loading
  if (!r.ok) {
    if (r.status === 500) alert(t('board.openError'));
    location.hash = '#/';
    return;
  }
  const doc = await r.json();
  if (location.hash !== `#/board/${id}`) return;
  doc.id = id;  // the URL wins: a body with a different id does not redirect the API calls
  if (doc.type !== 'board') { location.hash = `#/map/${id}`; return; }
  await document.fonts.load('20px Kalam').catch(() => {});  // measure text only once the font is loaded
  board = doc;
  history = new History();
  const place = deps.loadPlace(id);  // back to where it left off (position, zoom, selection)
  Object.assign(view, place?.view ?? { x: 0, y: 0, k: 1 });
  setTool('select');
  selection = (Array.isArray(place?.selection) ? place.selection : []).filter(s => board.elements.some(x => x.id === s));
  deps.resetSave();
  document.body.dataset.view = 'board';
  deps.setStatus(t('status.saved'));
  $('#title').textContent = board.title;
  render();
}

const el = (tag, attrs, parent) => {
  const e = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  parent?.append(e);
  return e;
};
const ALIGN = { left: ['start', 0], center: ['middle', 0.5], right: ['end', 1] };  // anchor and point in the box
const DASH = { solid: null, dashed: '8 8', dotted: '1.5 6' };
const fileUrl = (id) => `/api/maps/${board.id}/files/${id}`;
// a colour from the file only goes into an id/attribute/style if it is hexadecimal
const strokeOf = (e) => (isHex(e.strokeColor) ? e.strokeColor : DEFAULTS.strokeColor);

// hatched: one diagonal <pattern> per colour
function hatch(color) {
  const id = `hatch-${color.slice(1)}`;
  if (!document.getElementById(id)) {
    const defs = svg.querySelector('defs') ?? el('defs', {}, svg);
    const pat = el('pattern', { id, patternUnits: 'userSpaceOnUse', width: 8, height: 8, patternTransform: 'rotate(-45)' }, defs);
    el('rect', { width: 1.6, height: 8, fill: color }, pat);
  }
  return `url(#${id})`;
}

// baseline equal to the edit box's (CSS rule): half the line-height leftover above,
// then the font ascent. With "text-before-edge" each font sat a few px above/below.
function baseline(e) {
  mctx.font = `${e.fontSize}px ${fontOf(e)}`;
  const m = mctx.measureText('Hg'), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent;
  return (lineH(e.fontSize) - (a + d)) / 2 + a;
}
function drawLines(g, e, lines, x, y, w) {
  const align = ALIGN[e.textAlign] ?? ALIGN.left, ax = x + w * align[1], b = baseline(e);
  const t = el('text', { x: ax, y: y + b, fill: strokeOf(e), 'font-size': e.fontSize, 'font-family': fontOf(e), 'text-anchor': align[0] }, g);
  lines.forEach((line, i) => { el('tspan', { x: ax, y: y + b + i * lineH(e.fontSize) }, t).textContent = line; });
}

// sticky note: the text wraps by words at the note's width; the note grows downward if space runs out
function noteLines(e, text = e.text) {
  mctx.font = `${e.fontSize}px ${fontOf(e)}`;
  return text.split('\n').flatMap(p => wrapLines(p, e.w - 2 * NOTE_PAD, s => mctx.measureText(s).width));
}
const fitNote = (e, text = e.text) => { e.h = Math.max(e.h, 2 * NOTE_PAD + noteLines(e, text).length * lineH(e.fontSize)); };

const warned = new Set();  // invalid elements already reported in the console
// an invalid element in the file does not bring the board down: it stays empty (you can select all and delete)
function drawElement(e) {
  try { return drawOne(e); } catch (err) {
    if (!warned.has(e?.id)) { warned.add(e?.id); console.warn('Invalid element skipped while drawing:', e?.id, err); }
    return el('g', { class: 'el' });
  }
}
function drawOne(e) {
  const g = el('g', { class: 'el', 'data-id': e.id, opacity: (e.opacity ?? 100) / 100 });
  if (erasing?.ids.has(e.id)) g.classList.add('erasing');
  if (e.type === 'note') {
    el('rect', { class: 'note-bg', x: e.x, y: e.y, width: e.w, height: e.h, rx: 4, fill: isHex(e.backgroundColor) ? e.backgroundColor : NOTE_COLOR }, g);
    if (editingText?.el !== e) drawLines(g, e, noteLines(e), e.x + NOTE_PAD, e.y + NOTE_PAD, e.w - 2 * NOTE_PAD);
    return g;
  }
  if (e.type === 'text') {
    if (editingText?.el !== e) drawLines(g, e, e.text.split('\n'), e.x, e.y, e.w);
    return g;
  }
  if (e.type === 'image') {
    if (FILE_ID.test(e.fileId ?? '')) el('image', { href: fileUrl(e.fileId), x: e.x, y: e.y, width: e.w, height: e.h, preserveAspectRatio: 'none' }, g);
    return g;
  }
  const bg = isHex(e.backgroundColor) && fillPath(e);
  if (bg) el('path', { d: bg, fill: e.fillStyle === 'solid' ? e.backgroundColor : hatch(e.backgroundColor), stroke: 'none' }, g);
  for (const d of elementPaths(e)) {
    el('path', {
      d, fill: 'none', stroke: strokeOf(e), 'stroke-width': e.strokeWidth,
      'stroke-dasharray': e.type === 'freedraw' ? null : DASH[e.strokeStyle], 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    }, g);
  }
  return g;
}

// link icon in the element's corner (fixed on-screen size); clicking opens the address
function drawLinkBadge(e) {
  const b = elementBounds(e), k = view.k;
  const g = el('g', { class: 'link-badge', 'data-id': e.id, transform: `translate(${b.x + b.w + 4 / k} ${b.y - 26 / k}) scale(${1 / k})` }, root);
  el('title', {}, g).textContent = safeUrl(e.link);
  el('rect', { width: 22, height: 22, rx: 6 }, g);
  el('use', { href: '#i-link', x: 3, y: 3, width: 16, height: 16 }, g);
}

function render() {
  if (!board) return;
  $('#title').textContent = board.title;
  root.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.k})`);
  root.replaceChildren(...board.elements.map(drawElement));
  for (const e of board.elements) if (safeUrl(e.link)) drawLinkBadge(e);
  drawSelection();
  $('#board-zoom').textContent = `${Math.round(view.k * 100)}%`;
  renderProps();
}

// ---------- Tools, drawing, panning ----------
function setTool(t) {
  tool = t;
  if (t !== 'select') selection = [];
  svg.dataset.tool = t;
  for (const b of document.querySelectorAll('#board-tools [data-tool]')) b.classList.toggle('active', b.dataset.tool === t);
  // tool from the "more" menu: the ⋯ button becomes active and shows its icon
  const extra = more.querySelector(`[data-tool="${t}"] use`)?.getAttribute('href');
  moreBtn.classList.toggle('active', !!extra);
  moreBtn.querySelector('use').setAttribute('href', extra ?? '#i-dots');
  more.hidden = true;
  render();  // the style panel shows/hides depending on the tool
}
const more = $('#board-more'), moreBtn = $('#board-more-btn');
moreBtn.onclick = () => { more.hidden = !more.hidden; };
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#board-more, #board-more-btn')) more.hidden = true; }, true);
document.querySelector('#board-tools').addEventListener('click', (e) => {
  const t = e.target.closest('[data-tool]')?.dataset.tool;
  if (t === 'image') { more.hidden = true; imageInput.click(); }
  else if (t) setTool(t);
});

const snapshot = () => JSON.stringify(board.elements);
function changed(before) {
  try { render(); } catch (err) {
    // the change broke the drawing: roll back to the previous state (nothing is saved) and let the error surface
    board.elements = JSON.parse(before);
    selection = selection.filter(id => board.elements.some(x => x.id === id));
    render();
    throw err;
  }
  history.push(before);
  deps.scheduleSave(board);
}
function restore(state) {
  if (state === null) return;
  board.elements = JSON.parse(state);
  render();
  deps.scheduleSave(board);
}
const undo = () => restore(history.undo(snapshot()));
const redo = () => restore(history.redo(snapshot()));
export { undo as boardUndo, redo as boardRedo };  // the buttons of the top bar (app.js)

// A version from the history becomes the board again: a change like any other, so Ctrl+Z brings the current one back
export function restoreBoard(old) {
  if (!board) return;
  if (editingText) commitText();
  const before = snapshot();
  board.elements = Array.isArray(old?.elements) ? old.elements : [];
  selection = [];
  changed(before);
}

// ---------- Presentation: the whole drawing on a full screen, with nothing to edit and the laser pointer in hand ----------
let presenting = null;  // {view, tool, selection} to come back to

export function startBoardPresentation() {
  if (!board || presenting) return;
  if (editingText) commitText();
  presenting = { view: { ...view }, tool, selection: [...selection] };
  document.body.classList.add('presenting');
  $('#board-present-exit').hidden = false;
  document.documentElement.requestFullscreen?.().catch(() => {});  // no fullscreen, stay in the window
  setTool('laser');
  setTimeout(() => {  // once the layout without the bars has settled, the drawing is fitted to the screen
    if (!presenting) return;
    const box = selectionBounds(board.elements, board.elements.map(x => x.id));
    if (box) {
      view.k = Math.max(0.1, Math.min(2, (svg.clientWidth - 80) / Math.max(box.w, 1), (svg.clientHeight - 80) / Math.max(box.h, 1)));
      view.x = svg.clientWidth / 2 - (box.x + box.w / 2) * view.k;
      view.y = svg.clientHeight / 2 - (box.y + box.h / 2) * view.k;
    }
    render();
  }, 50);
}

export function stopBoardPresentation() {
  if (!presenting) return;
  const back = presenting;
  presenting = null;
  document.body.classList.remove('presenting');
  $('#board-present-exit').hidden = true;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (!board) return;
  Object.assign(view, back.view);
  setTool(back.tool);
  selection = back.selection.filter(id => board.elements.some(x => x.id === id));
  render();
}
$('#board-present-exit').onclick = stopBoardPresentation;
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) stopBoardPresentation(); });

const toWorld = (e) => {
  const r = svg.getBoundingClientRect();
  return [(e.clientX - r.left - view.x) / view.k, (e.clientY - r.top - view.y) / view.k];
};

svg.addEventListener('pointerdown', (e) => {
  if (!board) return;
  // editing text/note: the click only finishes the edit (with the Text or Note tool still active,
  // it would create another element and the current edit would be lost unsaved)
  if (editingText) { e.preventDefault(); commitText(); return; }
  const badge = e.target.closest?.('.link-badge');
  if (badge && e.button === 0) {
    const url = safeUrl(board.elements.find(x => x.id === badge.dataset.id)?.link);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  if (isDoubleClick(e) && tool === 'select' && e.button === 0 && onDoubleClick(e)) {
    e.preventDefault();  // without the mouse events afterwards, focus stays on the text field
    gesture = null;
    return;
  }
  if (tool === 'hand' || spaceDown || e.button === 1) {
    panning = { x: e.clientX - view.x, y: e.clientY - view.y };
    svg.classList.add('panning');
  } else if (SHAPES.has(tool) && e.button === 0) {
    drawing = { el: createElement(tool, toWorld(e), { ...style }), before: snapshot() };
    board.elements.push(drawing.el);
  } else if (tool === 'select' && e.button === 0) {
    selectDown(e);
  } else if (tool === 'laser' && e.button === 0) {
    laserDown = true;
    laser.push([...toWorld(e), performance.now(), true]);
    if (!laserRaf) drawLaser();
  } else if (tool === 'lasso' && e.button === 0) {
    gesture = { kind: 'lasso', pts: [toWorld(e)], keep: e.shiftKey ? [...selection] : [] };
  } else if (tool === 'note' && e.button === 0) {
    e.preventDefault();
    const [x, y] = toWorld(e), bg = isHex(style.backgroundColor) ? style.backgroundColor : NOTE_COLOR;
    startText(createElement('note', [x - NOTE_SIZE / 2, y - NOTE_SIZE / 2], { ...style, backgroundColor: bg, w: NOTE_SIZE, h: NOTE_SIZE, text: '' }), true);
    return;
  } else if (tool === 'text' && e.button === 0) {
    e.preventDefault();
    startText(createElement('text', toWorld(e), { ...style, text: '' }), true);
    return;
  } else if (tool === 'bucket' && e.button === 0) {
    const id = elementAt(board.elements, toWorld(e), 6 / view.k, true);
    if (id) { const before = snapshot(); paint(board.elements.find(x => x.id === id), style); changed(before); }
    return;
  } else if (tool === 'eraser' && e.button === 0) {
    const p = toWorld(e);
    erasing = { last: p, ids: new Set(elementsHitBy(board.elements, p, p, 4 / view.k)), before: snapshot() };
    render();
  } else return;
  svg.setPointerCapture(e.pointerId);
});
svg.addEventListener('pointermove', (e) => {
  if (panning) { view.x = e.clientX - panning.x; view.y = e.clientY - panning.y; render(); }
  else if (drawing) { resizeTo(drawing.el, toWorld(e)); render(); }
  else if (gesture) selectMove(e);
  else if (laserDown) laser.push([...toWorld(e), performance.now(), false]);
  else if (erasing) {
    const p = toWorld(e);
    for (const id of elementsHitBy(board.elements, erasing.last, p, 4 / view.k)) erasing.ids.add(id);
    erasing.last = p;
    render();
  }
});
svg.addEventListener('pointerup', (e) => {
  if (panning) { panning = null; svg.classList.remove('panning'); return; }
  if (gesture) { selectUp(e); return; }
  if (laserDown) { laserDown = false; return; }
  if (erasing) {
    const { ids, before } = erasing;
    erasing = null;
    if (ids.size) { board.elements = board.elements.filter(x => !ids.has(x.id)); changed(before); } else render();
    return;
  }
  if (!drawing) return;
  const { el: created, before } = drawing;
  drawing = null;
  resizeTo(created, toWorld(e));
  const b = elementBounds(created);
  if (b.w < 3 && b.h < 3) board.elements.pop();  // a click without dragging creates nothing
  else changed(before);
  setTool('select');  // as in Excalidraw: after drawing, go back to selection
  if (board.elements.includes(created)) selection = [created.id];
  render();
});

// laser pointer: red trail that fades in 1 s; kept out of board.elements (never saved)
let laser = [], laserDown = false, laserRaf = 0;  // points [x, y, time, starts a new stroke?]
function drawLaser() {
  const now = performance.now();
  laser = laser.filter(p => now - p[2] < 1000);
  root.querySelector('.laser')?.remove();
  const d = laser.map((p, i) => `${i === 0 || p[3] ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  if (laser.length) el('path', { class: 'laser', d, 'stroke-width': 4 / view.k }, root);
  laserRaf = laser.length || laserDown ? requestAnimationFrame(drawLaser) : 0;
}

function zoomAt(factor, cx, cy) {
  const k = Math.min(30, Math.max(0.1, view.k * factor));
  view.x = cx - (cx - view.x) * (k / view.k);
  view.y = cy - (cy - view.y) * (k / view.k);
  view.k = k;
  render();
}
const zoomCenter = (factor) => zoomAt(factor, svg.clientWidth / 2, svg.clientHeight / 2);
// wheel pans; Ctrl+wheel (or pinch) zooms at the pointer
svg.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (e.ctrlKey || e.metaKey) {
    const r = svg.getBoundingClientRect();
    zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
  } else {
    view.x -= e.deltaX;
    view.y -= e.deltaY;
    render();
  }
}, { passive: false });
$('#board-zoom-in').onclick = () => zoomCenter(1.1);
$('#board-zoom-out').onclick = () => zoomCenter(1 / 1.1);
$('#board-zoom').onclick = () => zoomCenter(1 / view.k);
$('#board-undo').onclick = undo;
$('#board-redo').onclick = redo;
for (const b of document.querySelectorAll('#board-view button')) b.addEventListener('mousedown', (e) => e.preventDefault());

// ---------- Keyboard ----------
const TOOL_KEYS = {
  h: 'hand', v: 'select', 1: 'select', r: 'rectangle', 2: 'rectangle', d: 'diamond', 3: 'diamond',
  o: 'ellipse', 4: 'ellipse', a: 'arrow', 5: 'arrow', l: 'line', 6: 'line', p: 'freedraw', 7: 'freedraw',
  t: 'text', 8: 'text', n: 'note', e: 'eraser', 0: 'eraser', b: 'bucket', q: 'lasso', k: 'laser',
};
document.addEventListener('keydown', (e) => {
  if (!board || document.body.dataset.view !== 'board' || e.target.closest?.('input, textarea, select')) return;
  const ctrl = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (presenting) {  // while presenting, nothing edits: Esc leaves, and only panning (Space) and zoom go on
    if (e.key === 'Escape') { e.preventDefault(); stopBoardPresentation(); return; }
    if (e.key !== ' ' && !(ctrl && ['=', '+', '-'].includes(k))) return;
  }
  if (ctrl && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
  else if (ctrl && k === 'y') { e.preventDefault(); redo(); }
  else if (ctrl && (k === '=' || k === '+')) { e.preventDefault(); zoomCenter(1.1); }
  else if (ctrl && k === '-') { e.preventDefault(); zoomCenter(1 / 1.1); }
  else if (ctrl && k === 'a') { e.preventDefault(); setTool('select'); selection = board.elements.map(x => x.id); render(); }
  else if (ctrl && k === 'd') { e.preventDefault(); act('duplicate'); }
  else if (ctrl && k === 'k') { e.preventDefault(); act('link'); }
  else if (ctrl && k === 'c') { if (selection.length) clipboard = clipJson(selected()); }
  // Ctrl+X: the (system) "cut" event comes after this key; if it never comes, cut only in the internal copy
  else if (ctrl && k === 'x') { if (selection.length) pendingCut = setTimeout(() => { clipboard = clipJson(selected()); act('delete'); }, 0); }
  // Ctrl+V: no preventDefault, so the "paste" event (which carries images) fires first; if there is no image, paste the elements
  else if (ctrl && k === 'v') { pendingPaste = setTimeout(paste, 0); }
  else if (ctrl && e.shiftKey && (e.key === ']' || e.key === '}')) { e.preventDefault(); act('front'); }
  else if (ctrl && e.shiftKey && (e.key === '[' || e.key === '{')) { e.preventDefault(); act('back'); }
  else if (ctrl && e.key === ']') { e.preventDefault(); act('forward'); }
  else if (ctrl && e.key === '[') { e.preventDefault(); act('backward'); }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && selection.length) { e.preventDefault(); act('delete'); }
  else if (e.key === '?') { help.hidden = !help.hidden; }
  else if (e.key === 'Escape') { help.hidden = true; more.hidden = true; selection = []; setTool('select'); render(); }
  else if (e.key.startsWith('Arrow') && selection.length) {
    e.preventDefault();
    const d = e.shiftKey ? 10 : 1, before = snapshot();
    const [dx, dy] = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[e.key];
    moveElements(board.elements, selection, dx, dy);
    changed(before);
  }
  else if (e.key === ' ') { e.preventDefault(); spaceDown = true; svg.classList.add('panning'); }
  else if (!ctrl && !e.altKey && e.key === '9') imageInput.click();
  else if (!ctrl && !e.altKey && TOOL_KEYS[k]) setTool(TOOL_KEYS[k]);
});
document.addEventListener('keyup', (e) => {
  if (e.key === ' ') { spaceDown = false; if (!panning) svg.classList.remove('panning'); }
});

// ---------- Images: picker (9 / ⋯ menu), paste and file drop ----------
const imageInput = $('#board-image-input');
let pendingPaste = 0;
imageInput.addEventListener('change', () => { const f = imageInput.files[0]; imageInput.value = ''; insertImage(f); });
// system clipboard: works across tabs and after a reload (the clipboard variable is only the fallback)
const CLIP = 'application/x-brainstorm-board', MAX_CLIP = 1e6;
const boardKeys = (e) => board && !presenting && document.body.dataset.view === 'board' && !e.target.closest?.('input, textarea, select, dialog');
let pendingCut = 0;
const selected = () => board.elements.filter(x => selection.includes(x.id));
// images carry their source board: pasting into another board copies the file into it
const clipJson = (items) => JSON.stringify(items.map(x => (x.type === 'image' ? { ...x, fileSrc: board.id } : x)));
const DOC_ID = /^[a-z0-9-]{1,64}$/;
async function bringFiles(items) {
  const out = [];
  for (const x of items) {
    if (x.type !== 'image' || !x.fileSrc || x.fileSrc === board.id) { out.push(x); continue; }
    try {
      if (!DOC_ID.test(x.fileSrc) || !FILE_ID.test(x.fileId ?? '')) throw new Error('invalid file');
      const r = await fetch(`/api/maps/${x.fileSrc}/files/${x.fileId}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const up = await fetch(`/api/maps/${board.id}/files`, { method: 'POST', headers: { 'X-Filename': x.fileId }, body: await r.blob() });
      if (!up.ok) throw new Error(`HTTP ${up.status}`);
      out.push({ ...x, fileId: (await up.json()).id });
    } catch { /* source file is gone (e.g. board deleted): that image is left out */ }
  }
  return out;
}
function copyTo(e) {
  const items = selected();
  clipboard = clipJson(items);
  e.clipboardData.setData(CLIP, clipboard);
  e.clipboardData.setData('text/plain', items.map(x => x.text).filter(Boolean).join('\n'));  // text for other programs
  e.preventDefault();
}
document.addEventListener('copy', (e) => { if (boardKeys(e) && selection.length) copyTo(e); });
document.addEventListener('cut', (e) => {  // cut = copy and delete
  if (!boardKeys(e) || !selection.length) return;
  clearTimeout(pendingCut);
  copyTo(e);
  act('delete');
});
// paste: Brainstorm elements > image > text (becomes a text at the screen centre)
document.addEventListener('paste', (e) => {
  if (!boardKeys(e) || !e.clipboardData) return;
  const json = e.clipboardData.getData(CLIP);
  if (json.length > MAX_CLIP) { clearTimeout(pendingPaste); e.preventDefault(); return; }  // too big: refuse
  const f = [...e.clipboardData.files].find(x => x.type.startsWith('image/'));
  const text = e.clipboardData.getData('text/plain').replace(/\s+$/, '');
  if (!json && !f && !text) return;  // nothing usable: fall back to the internal copy
  clearTimeout(pendingPaste);
  e.preventDefault();
  if (json) { clipboard = json; paste(); } else if (f) insertImage(f); else pasteText(text);
});
function pasteText(text) {
  const before = snapshot(), [cx, cy] = [(svg.clientWidth / 2 - view.x) / view.k, (svg.clientHeight / 2 - view.y) / view.k];
  const item = createElement('text', [cx, cy], { ...style, text: text.slice(0, 10000) });
  measureText(item);
  Object.assign(item, { x: cx - item.w / 2, y: cy - item.h / 2 });
  board.elements.push(item);
  setTool('select');
  selection = [item.id];
  changed(before);
}
svg.addEventListener('dragover', (e) => e.preventDefault());
svg.addEventListener('drop', (e) => {
  const f = [...e.dataTransfer.files].find(x => x.type.startsWith('image/'));
  if (!f || presenting) return;
  e.preventDefault();
  insertImage(f, toWorld(e));
});

// uploads to the server (same attachments route as the maps) and places it at the screen centre, at most 400 px
async function insertImage(file, at = null) {
  if (!file || !board) return;
  if (!/^image\/(png|jpeg|gif|webp)$/.test(file.type)) { alert(t('common.imageTypeError')); return; }
  const id = board.id;
  try {
    const r = await fetch(`/api/maps/${id}/files`, { method: 'POST', headers: { 'X-Filename': encodeURIComponent(file.name || 'imagem.png') }, body: file });
    if (!r.ok) throw new Error(r.status === 413 ? t('error.fileTooLarge') : `HTTP ${r.status}`);
    const { id: fileId } = await r.json();
    const im = new Image();
    im.src = `/api/maps/${id}/files/${fileId}`;
    await im.decode();
    if (board?.id !== id) return;  // switched boards during the upload
    const k = Math.min(1, 400 / Math.max(im.naturalWidth, im.naturalHeight)), w = im.naturalWidth * k, h = im.naturalHeight * k;
    const [cx, cy] = at ?? [(svg.clientWidth / 2 - view.x) / view.k, (svg.clientHeight / 2 - view.y) / view.k];
    const before = snapshot(), item = { ...createElement('image', [cx - w / 2, cy - h / 2]), w, h, fileId };
    board.elements.push(item);
    setTool('select');
    selection = [item.id];
    changed(before);
  } catch (err) {
    alert(t('board.image.insertError', { error: err.message }));
  }
}

// board title (app.js handles editing at the top)
export function renameBoard(t) {
  if (!board || !t || t === board.title) return;
  board.title = t;
  render();
  deps.scheduleSave(board);
}

// ---------- Selection: click, Shift+click, area, move, handles ----------
const HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];

function drawSelection() {
  const pad = 4 / view.k;
  for (const id of selection) {
    const item = board.elements.find(x => x.id === id);
    if (!item) continue;
    const b = elementBounds(item);
    el('rect', { class: 'sel-item', x: b.x - pad, y: b.y - pad, width: b.w + 2 * pad, height: b.h + 2 * pad, 'stroke-width': 1 / view.k }, root);
  }
  if (selection.length === 1) {
    const b = elementBounds(board.elements.find(x => x.id === selection[0]) ?? { x: 0, y: 0, w: 0, h: 0 });
    const s = 8 / view.k, x1 = b.x - pad, y1 = b.y - pad, x2 = b.x + b.w + pad, y2 = b.y + b.h + pad;
    const pos = { nw: [x1, y1], n: [(x1 + x2) / 2, y1], ne: [x2, y1], e: [x2, (y1 + y2) / 2], se: [x2, y2], s: [(x1 + x2) / 2, y2], sw: [x1, y2], w: [x1, (y1 + y2) / 2] };
    for (const h of HANDLES) el('rect', { class: 'handle', 'data-handle': h, x: pos[h][0] - s / 2, y: pos[h][1] - s / 2, width: s, height: s, rx: 2 / view.k, 'stroke-width': 1 / view.k }, root);
  }
  if (gesture?.kind === 'lasso') {
    el('path', { class: 'marquee', d: 'M' + gesture.pts.map(q => q.join(',')).join(' L') + ' Z', 'stroke-width': 1 / view.k }, root);
  }
  if (gesture?.kind === 'marquee') {
    const m = marqueeBox(gesture);
    el('rect', { class: 'marquee', ...{ x: m.x, y: m.y, width: m.w, height: m.h }, 'stroke-width': 1 / view.k }, root);
  }
}

const marqueeBox = (g) => {
  const [a, b] = [g.start, g.cur];
  return { x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), w: Math.abs(b[0] - a[0]), h: Math.abs(b[1] - a[1]) };
};

function selectDown(e) {
  const p = toWorld(e), handle = e.target.closest?.('.handle')?.dataset.handle;
  if (handle && selection.length === 1) {
    const item = board.elements.find(x => x.id === selection[0]);
    gesture = { kind: 'resize', handle, item, start: structuredClone(item), before: snapshot() };
    return;
  }
  const hit = elementAt(board.elements, p, 6 / view.k);
  if (hit && e.shiftKey) {
    selection = selection.includes(hit) ? selection.filter(id => id !== hit) : [...selection, hit];
    render();
    return;
  }
  if (hit) {
    if (!selection.includes(hit)) selection = [hit];
    gesture = { kind: 'move', last: p, before: snapshot(), moved: false };
  } else {
    if (!e.shiftKey) selection = [];
    gesture = { kind: 'marquee', start: p, cur: p, keep: [...selection] };
  }
  render();
}

function selectMove(e) {
  const p = toWorld(e);
  if (gesture.kind === 'move') {
    moveElements(board.elements, selection, p[0] - gesture.last[0], p[1] - gesture.last[1]);
    gesture.last = p;
    gesture.moved = true;
  } else if (gesture.kind === 'resize') {
    resizeElement(gesture.item, gesture.handle, p, gesture.start);
    if (gesture.item.type === 'note') fitNote(gesture.item);
    gesture.moved = true;
  } else if (gesture.kind === 'lasso') gesture.pts.push(p);
  else gesture.cur = p;
  render();
}

function selectUp() {
  const g = gesture;
  gesture = null;
  if (g.kind === 'marquee') selection = [...new Set([...g.keep, ...elementsInBox(board.elements, marqueeBox(g))])];
  if (g.kind === 'lasso') {
    selection = [...new Set([...g.keep, ...elementsInPolygon(board.elements, g.pts)])];
    if (selection.length) setTool('select');  // after the lasso, the selection can already be dragged
  }
  if ((g.kind === 'move' || g.kind === 'resize') && g.moved) changed(g.before);
  render();
}

// ---------- Actions on the selection ----------
function act(name) {
  if (!selection.length) return;
  const before = snapshot();
  if (name === 'link') {
    const sel = board.elements.filter(x => selection.includes(x.id));
    const input = prompt(t('board.link.prompt'), sel[0].link ?? '');
    if (input === null) return;
    const url = safeUrl(input);
    if (input.trim() && !url) { alert(t('board.link.invalid')); return; }
    for (const x of sel) { if (url) x.link = url; else delete x.link; }
    return changed(before);
  }
  if (name === 'delete') {
    board.elements = board.elements.filter(x => !selection.includes(x.id));
    selection = [];
  } else if (name === 'duplicate') {
    const copies = duplicateElements(board.elements, selection, 10);
    board.elements.push(...copies);
    selection = copies.map(c => c.id);
  } else if (name === 'front') board.elements = bringToFront(board.elements, selection);
  else if (name === 'back') board.elements = sendToBack(board.elements, selection);
  else if (name === 'forward') board.elements = forwardOne(board.elements, selection);
  else if (name === 'backward') board.elements = backwardOne(board.elements, selection);
  else if (name === 'align-h' || name === 'align-v') alignElements(board.elements, selection, name.slice(6));
  changed(before);
}

// pasted elements may have come from another site: okElement refuses what cannot be drawn,
// sanitizeElement cleans the rest (board-model.js)
async function paste() {
  if (!clipboard) return;
  let items;
  try { items = JSON.parse(clipboard); } catch { return; }
  if (!Array.isArray(items) || !items.every(okElement)) return;
  const id = board.id;
  items = await bringFiles(items.map(sanitizeElement));
  if (board?.id !== id || !items.length) return;  // switched boards during the file copy
  const before = snapshot();
  const copies = duplicateElements(items, items.map(x => x.id), 20).map(({ fileSrc, ...c }) => c);
  board.elements.push(...copies);
  selection = copies.map(c => c.id);
  clipboard = clipJson(copies);  // pasting again offsets further
  changed(before);
}

// ---------- Style panel ----------
const props = $('#board-props');
const STROKES = ['#1e1e1e', '#e03131', '#2f9e44', '#1971c2', '#f08c00', '#6741d9'];
const FILLS = ['transparent', '#ffc9c9', '#b2f2bb', '#a5d8ff', '#ffec99', '#d0bfff'];
const NUMERIC = new Set(['strokeWidth', 'roughness', 'opacity', 'fontSize']);
for (const [prop, colors] of [['strokeColor', STROKES], ['backgroundColor', FILLS]]) {
  props.querySelector(`[data-prop="${prop}"]`).append(...colors.map((c) => {
    const b = document.createElement('button');
    b.dataset.value = c;
    b.title = c === 'transparent' ? t('board.props.noBackground') : c;
    if (c !== 'transparent') b.style.background = c;
    return b;
  }));
}

function renderProps() {
  const sel = board.elements.filter(x => selection.includes(x.id));
  props.hidden = !(sel.length || STYLED.has(tool));
  $('#board-font-row').hidden = !(sel.some(x => HAS_TEXT.has(x.type)) || HAS_TEXT.has(tool));
  $('#board-sel-actions').hidden = !sel.length;
  $('#board-align-row').hidden = sel.length < 2;  // aligning takes at least two elements
  if (props.hidden) return;
  const cur = sel[0] ?? style;
  for (const group of props.querySelectorAll('[data-prop]')) {
    const p = group.dataset.prop;
    for (const b of group.querySelectorAll('[data-value]')) b.classList.toggle('active', String(cur[p] ?? TEXT_DEFAULTS[p]) === b.dataset.value);
  }
  $('#board-opacity').value = cur.opacity ?? 100;
}

// changes the style of the selected elements (with undo) and of the next elements
function setProp(prop, value) {
  style[prop] = value;
  const sel = board.elements.filter(x => selection.includes(x.id));
  if (!sel.length) { renderProps(); return; }
  const before = snapshot();
  for (const item of sel) {
    item[prop] = value;
    if (item.type === 'text') measureText(item);
    if (item.type === 'note') fitNote(item);
  }
  changed(before);
}

props.addEventListener('mousedown', (e) => { if (e.target.closest('button')) e.preventDefault(); });
props.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.act) return act(btn.dataset.act);
  const prop = btn.parentElement.closest('[data-prop]')?.dataset.prop;
  if (prop) setProp(prop, NUMERIC.has(prop) ? Number(btn.dataset.value) : btn.dataset.value);
});
$('#board-opacity').addEventListener('change', (e) => { setProp('opacity', Number(e.target.value)); e.target.blur(); });

// ---------- Assistant: a request and a description of the board go to the default LLM, which answers with drawing operations ----------
// The server rebuilt every operation from a closed list of types, fields and ranges (llm_board.py). Here they become
// elements through the same checks as a paste from outside, with ids made here; and elements that already exist are
// only reached through the names they were given in the request.
const AI_SENT = 500, AI_LIMIT = 100000;
const AI_STYLE = ['strokeColor', 'backgroundColor', 'fillStyle', 'strokeWidth', 'strokeStyle', 'fontSize'];
const AI_SHAPES = new Set(['rectangle', 'diamond', 'ellipse']), AI_LINES = new Set(['arrow', 'line']);

// What the model is told: the visible area and, for each element, its type, box and text. Never an image, a link or an
// id: ids[i] is the element the model knows as e(i + 1).
function boardSummary() {
  const k = view.k, ids = [], elements = [];
  for (const e of board.elements) {
    const b = elementBounds(e), box = [b.x, b.y, b.w, b.h].map(Math.round);
    if (ids.length >= AI_SENT || !box.every(Number.isFinite) || box.some(n => Math.abs(n) > AI_LIMIT)) continue;
    ids.push(e.id);
    elements.push({ type: e.type, x: box[0], y: box[1], w: Math.max(0, box[2]), h: Math.max(0, box[3]),
      ...(typeof e.text === 'string' && e.text ? { text: e.text.slice(0, 300) } : {}) });
  }
  const within = (n) => Math.max(-AI_LIMIT, Math.min(AI_LIMIT, Math.round(n)));
  return { ids, board: { elements, view: { x: within(-view.x / k), y: within(-view.y / k), w: Math.max(1, within(svg.clientWidth / k)), h: Math.max(1, within(svg.clientHeight / k)) } } };
}

// the element of the board that the model called e1, e2..., if it was sent and still exists
const sentElement = (name, ids) => (/^e[1-9][0-9]{0,3}$/.test(name ?? '') ? board.elements.find(x => x.id === ids[Number(name.slice(1)) - 1]) : undefined);

// how many existing elements an answer would change and delete (asked about before anything is applied)
function boardChanges(ops, ids) {
  const hit = (kind) => new Set(ops.filter(o => o.op === kind).map(o => sentElement(o.id, ids)).filter(Boolean)).size;
  return { changed: hit('update'), deleted: hit('delete') };
}

// point on the border of box r (plus a small gap) on the way to [tx, ty]: where a line joining two shapes starts
function borderPoint(r, [tx, ty]) {
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2, dx = tx - cx, dy = ty - cy;
  if (!dx && !dy) return [cx, cy];
  const s = Math.min(dx ? (r.w / 2 + 6) / Math.abs(dx) : Infinity, dy ? (r.h / 2 + 6) / Math.abs(dy) : Infinity);
  return [cx + dx * s, cy + dy * s];
}

// Applies the operations as one undo step. Returns how many elements were added, changed and deleted, or null when
// nothing was done.
function drawOperations(ops, ids) {
  const before = snapshot(), named = new Map(), added = [];
  const styleOf = (op) => Object.fromEntries(AI_STYLE.filter(key => op[key] != null).map(key => [key, op[key]]));
  const make = (type, x, y, opts) => createElement(type, [x, y], { ...DEFAULTS, fontSize: 20, ...TEXT_DEFAULTS, ...opts });
  const keep = (e) => {  // same gate as a paste from another site
    if (!okElement(e)) return null;
    const clean = sanitizeElement(e);
    board.elements.push(clean);
    added.push(clean.id);
    return clean;
  };
  // shapes, notes and texts first, so that a line can join anything named in the same answer
  for (const op of ops) {
    if (op.op !== 'add') continue;
    if (AI_SHAPES.has(op.type)) {
      const shape = make(op.type, op.x, op.y, { ...styleOf(op), w: op.w, h: op.h });
      const label = typeof op.label === 'string' && op.label.trim()
        ? make('text', 0, 0, { text: op.label, textAlign: 'center', fontSize: op.fontSize ?? 20, strokeColor: op.strokeColor ?? DEFAULTS.strokeColor }) : null;
      if (label) {
        measureText(label);
        // a label that does not fit widens the shape around its centre
        const w = Math.max(shape.w, label.w + 24), h = Math.max(shape.h, label.h + 16);
        Object.assign(shape, { x: shape.x - (w - shape.w) / 2, y: shape.y - (h - shape.h) / 2, w, h });
        Object.assign(label, { x: shape.x + (w - label.w) / 2, y: shape.y + (h - label.h) / 2 });
      }
      const kept = keep(shape);
      if (kept && op.name) named.set(op.name, kept);
      if (kept && label) keep(label);
    } else if (op.type === 'note' && typeof op.text === 'string') {
      const note = make('note', op.x, op.y, { ...styleOf(op), backgroundColor: isHex(op.backgroundColor) ? op.backgroundColor : NOTE_COLOR, w: op.w, h: op.h, text: op.text });
      fitNote(note);
      keep(note);
    } else if (op.type === 'text' && typeof op.text === 'string') {
      const text = make('text', op.x, op.y, { ...styleOf(op), text: op.text });
      measureText(text);
      keep(text);
    }
  }
  for (const op of ops) {
    if (op.op !== 'add' || !AI_LINES.has(op.type)) continue;
    let pts = Array.isArray(op.points) ? op.points : null;
    if (!pts) {
      const a = named.get(op.from) ?? sentElement(op.from, ids), b = named.get(op.to) ?? sentElement(op.to, ids);
      if (!a || !b || a === b) continue;
      const ra = elementBounds(a), rb = elementBounds(b), mid = (r) => [r.x + r.w / 2, r.y + r.h / 2];
      pts = [borderPoint(ra, mid(rb)), borderPoint(rb, mid(ra))];
    }
    if (!pts.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite))) continue;
    const line = make(op.type, pts[0][0], pts[0][1], styleOf(op));
    line.points = pts.map(([x, y]) => [x - pts[0][0], y - pts[0][1]]);
    keep(line);
  }
  // then what already exists: only elements that were sent with the request
  const touched = new Set(), gone = new Set();
  for (const op of ops) {
    const e = op.op === 'update' || op.op === 'delete' ? sentElement(op.id, ids) : null;
    if (!e) continue;
    if (op.op === 'delete') { board.elements = board.elements.filter(x => x !== e); touched.delete(e.id); gone.add(e.id); continue; }
    const was = { ...e }, b = elementBounds(e), points = Array.isArray(e.points);
    if (Number.isFinite(op.x)) e.x += op.x - b.x;  // the model saw the box of the element, which for a line is not its origin
    if (Number.isFinite(op.y)) e.y += op.y - b.y;
    if (!points && e.type !== 'text') for (const key of ['w', 'h']) if (Number.isFinite(op[key]) && op[key] > 0) e[key] = op[key];
    if (HAS_TEXT.has(e.type) && typeof op.text === 'string' && op.text.trim()) e.text = op.text;
    if (e.type !== 'image') Object.assign(e, styleOf(op));
    if (e.type === 'text') measureText(e);
    if (e.type === 'note') fitNote(e);
    if (okElement(e)) touched.add(e.id);
    else { for (const key of Object.keys(e)) if (!(key in was)) delete e[key]; Object.assign(e, was); }  // a change that broke it is undone
  }
  if (!added.length && !touched.size && !gone.size) { board.elements = JSON.parse(before); return null; }
  setTool('select');
  selection = added;
  // the new elements come into view when they landed outside it
  const box = selectionBounds(board.elements, added), k = view.k;
  if (box && (box.x + box.w < -view.x / k || box.x > (svg.clientWidth - view.x) / k || box.y + box.h < -view.y / k || box.y > (svg.clientHeight - view.y) / k)) {
    view.x = svg.clientWidth / 2 - (box.x + box.w / 2) * k;
    view.y = svg.clientHeight / 2 - (box.y + box.h / 2) * k;
  }
  changed(before);
  return { added: added.length, changed: touched.size, deleted: gone.size };
}

// every name a new board is created with, one per language of the interface
let untitled = null;
const firstNames = async () => (untitled ??= new Set(['Untitled board', ...(await Promise.all(
  LANGS.map(({ code }) => import(`./locales/${code}.js`).then(m => m.default['doc.untitledBoard'], () => null)))).filter(Boolean)]));

function askAboutBoard() {
  const doc = board;
  if (!doc) return;
  if (editingText) commitText();
  let ids = [], did = null;
  openAssistant({
    placeholder: t('ai.boardPlaceholder'),
    hint: t('ai.boardHint'),
    path: '/api/llm/board',
    body: (prompt) => { const sum = boardSummary(); ids = sum.ids; return { prompt, board: sum.board }; },
    valid: (data) => Array.isArray(data?.operations),
    alive: () => board === doc,
    start: () => { $('#board-ai-usage').hidden = true; },
    apply: async (data) => {
      // an answer that touches what already exists is shown in numbers first: a text of the board may have talked
      // the model into it. And the board as it is goes to the version history before being changed.
      const { changed: c, deleted: d } = boardChanges(data.operations, ids);
      if (c || d) {
        if (!confirm(t('ai.boardConfirm', { changed: c, deleted: d }))) return t('ai.boardDeclined');
        await deps.flushSave();
        const h = board === doc && await deps.api('POST', `/${doc.id}/history`, {});
        if (board !== doc) return null;
        if (!h.ok) return t('skill.versionError');
      }
      did = drawOperations(data.operations, ids);
      if (!did) return t('ai.noDrawing');
      // a board that still has the name it was created with, in any language, takes the title the model gave to the
      // drawing, and the note beside the logo says so; a name somebody typed is never replaced
      const title = typeof data.title === 'string' ? data.title.trim().slice(0, 80) : '';
      if (title && (await firstNames()).has(board.title) && board === doc) { renameBoard(title); did.named = title; }
      return null;
    },
    done: (data) => {
      const notes = [t('ai.boardDone', did), ...(did.named ? [t('ai.boardNamed', { title: did.named })] : []),
        ...(data.rejected > 0 ? [t('ai.rejected', { n: data.rejected })] : []), ...costNotes(data)];
      $('#board-ai-usage').hidden = false;
      $('#board-ai-usage').textContent = notes.join(' · ');
    },
  });
}
$('#board-ai-btn').onclick = askAboutBoard;
$('#board-ai-usage').onclick = (e) => { e.currentTarget.hidden = true; };

// ---------- Text ----------
const textArea = $('#board-text');

// text width/height (lines × line height), stored on the element
function measureText(e, text = e.text) {
  mctx.font = `${e.fontSize}px ${fontOf(e)}`;
  const lines = text.split('\n');
  e.w = Math.max(4, ...lines.map(l => mctx.measureText(l).width));
  e.h = lines.length * lineH(e.fontSize);
}

function placeTextArea() {
  const e = editingText.el, k = view.k, note = e.type === 'note', pad = note ? NOTE_PAD : 0;
  const lines = note ? noteLines(e, textArea.value) : textArea.value.split('\n');
  mctx.font = `${e.fontSize}px ${fontOf(e)}`;
  Object.assign(textArea.style, {
    left: `${view.x + (e.x + pad) * k}px`, top: `${view.y + (e.y + pad) * k}px`, color: strokeOf(e), textAlign: e.textAlign ?? 'left',
    // separate properties: the "font" shorthand would reset the line height and clip the last lines
    fontFamily: fontOf(e), fontSize: `${e.fontSize * k}px`, lineHeight: `${lineH(e.fontSize) * k}px`,
    whiteSpace: note ? 'pre-wrap' : 'pre',  // in the note, the box wraps at its width
    width: note ? `${(e.w - 2 * pad) * k}px` : `${(Math.max(20, ...lines.map(l => mctx.measureText(l).width)) + 20) * k}px`,
    // proportional slack: Kalam's letters exceed the line height; without it the browser
    // scrolls the text up to show the caret (the text "jumps" on click)
    height: `${(lines.length * lineH(e.fontSize) + e.fontSize * 0.5) * k}px`,
  });
  textArea.scrollTop = 0;  // grows before scrolling: the first line does not disappear
}

function startText(e, isNew) {
  editingText = { el: e, isNew, before: snapshot(), old: e.text };
  if (isNew && e.type === 'note') board.elements.push(e);  // the note shows up already while typing
  textArea.value = e.text;
  textArea.hidden = false;
  placeTextArea();
  render();
  textArea.focus();
  textArea.setSelectionRange(textArea.value.length, textArea.value.length);
}

function commitText() {
  if (!editingText) return;
  const { el: e, isNew, before, old } = editingText;
  editingText = null;
  textArea.blur();  // blur before hiding: otherwise the next keys would go to the field
  textArea.hidden = true;
  const text = textArea.value.replace(/\s+$/, ''), note = e.type === 'note';  // an empty note stays (it is a shape)
  if (!text && !note) {
    if (!isNew) { board.elements = board.elements.filter(x => x !== e); changed(before); }  // all the text was deleted
  } else if (isNew || text !== old) {
    e.text = text;
    if (note) fitNote(e); else measureText(e);
    if (isNew && !note) board.elements.push(e);
    changed(before);
  }
  setTool('select');
  if (text || note) selection = [e.id];
  render();
}

// the box, the note and the selection frame follow the text (typing and Enter, which inserts the break in code)
function textChanged() {
  const e = editingText?.el;
  if (e?.type === 'note') { fitNote(e, textArea.value); render(); }
  if (e?.type === 'text') { measureText(e, textArea.value); render(); }
  placeTextArea();
}
textArea.addEventListener('input', textChanged);
// Enter breaks the line (the box grows first, so nothing scrolls out); Esc, Ctrl+Enter or clicking outside confirm
textArea.addEventListener('keydown', (e) => {
  e.stopPropagation();
  if (e.key === 'Escape' || (e.key === 'Enter' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); commitText(); }
  else if (e.key === 'Enter') {
    e.preventDefault();
    textArea.setRangeText('\n', textArea.selectionStart, textArea.selectionEnd, 'end');
    textChanged();
  }
});
textArea.addEventListener('blur', commitText);
textArea.addEventListener('scroll', () => { textArea.scrollTop = 0; });  // the box already fits everything: scrolling would only misalign it

// double click: edits the text under the pointer, or creates a new text on empty space.
// Detected on pointerdown: the board redraws on every touch, so the browser does not generate dblclick.
let lastDown = null;
function isDoubleClick(e) {
  const now = performance.now();
  const dbl = lastDown && now - lastDown.t < 400 && Math.hypot(e.clientX - lastDown.x, e.clientY - lastDown.y) < 6;
  lastDown = dbl ? null : { t: now, x: e.clientX, y: e.clientY };
  return dbl;
}
function onDoubleClick(e) {
  const p = toWorld(e), id = elementAt(board.elements, p, 6 / view.k);
  const hit = id && board.elements.find(x => x.id === id);
  if (HAS_TEXT.has(hit?.type)) startText(hit, false);
  else if (!hit) startText(createElement('text', p, { ...style, text: '' }), true);
  else return false;  // double click on a shape: proceeds as a normal click (select/drag)
  return true;
}

// ---------- Help ----------
const help = $('#board-help');
$('#board-help-btn').onclick = () => { help.hidden = !help.hidden; };

// ---------- Export (app.js calls it): standalone SVG of the board, no selection, white background ----------
// font embedded in the exported file (a standalone image cannot see the app's files)
const dataUrl = async (href) => {
  const blob = await (await fetch(href)).blob();
  return new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
};
async function fontCss() {
  const parts = await Promise.all(['latin', 'latin-ext'].map(async (sub) =>
    `@font-face{font-family:Kalam;src:url(${await dataUrl(`fonts/kalam-${sub}-400-normal.woff2`)}) format("woff2")}`));
  return parts.join('');
}

export async function boardSvg() {
  const pad = 30, bb = root.getBBox();
  const clone = svg.cloneNode(true);
  clone.removeAttribute('id');
  clone.removeAttribute('data-tool');
  clone.removeAttribute('class');
  const r = clone.querySelector('#board-root');
  r.removeAttribute('transform');
  for (const x of r.querySelectorAll('.sel-item, .handle, .marquee, .laser, .link-badge')) x.remove();
  const w = Math.max(1, bb.width) + 2 * pad, h = Math.max(1, bb.height) + 2 * pad;
  const bg = document.createElementNS(SVG, 'rect');
  Object.entries({ x: bb.x - pad, y: bb.y - pad, width: w, height: h, fill: '#ffffff' }).forEach(([k, v]) => bg.setAttribute(k, v));
  r.prepend(bg);
  // images embedded: the exported file cannot see the server
  await Promise.all([...r.querySelectorAll('image')].map(async (im) => im.setAttribute('href', await dataUrl(im.getAttribute('href')))));
  if (board.elements.some(x => HAS_TEXT.has(x.type) && fontOf(x) === FONTS.hand)) {
    const st = document.createElementNS(SVG, 'style');
    st.textContent = await fontCss();
    clone.prepend(st);
  }
  clone.setAttribute('xmlns', SVG);
  clone.setAttribute('viewBox', `${bb.x - pad} ${bb.y - pad} ${w} ${h}`);
  clone.setAttribute('width', w);
  clone.setAttribute('height', h);
  return { xml: new XMLSerializer().serializeToString(clone), w, h, title: board.title };
}
