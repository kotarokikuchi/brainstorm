// Notes: a wall of stickies and the page where one of them is edited. Each note is a document like the others
// ({type: "note"}), so the list, the folders, the trash, the history and the backup already know it.
import { t, fmtDateTime } from './i18n.js';
import { History, FILE_ID } from './model.js';
import {
  NOTE_COLORS, NOTE_ITEMS, newItem, normalizeNote, noteColor, toList, toText, progress, noteMarkdown,
  sortNotes, moveNote, filterNotes, highlight, allTags, stamp, stampDate, isStamp, isDue, remindPresets, dueReminders,
} from './note-model.js';

let deps = null;    // {api, scheduleSave, flushSave, setStatus, resetSave, create, loadTree, order, saveOrder}
let note = null;    // the note being edited
let history = new History();
let cards = [];     // the notes of the wall, as the document list brings them
let wallTag = null; // tag the wall is filtered by
let typed = { field: null, at: 0 };  // last thing typed: one undo step per burst of typing in the same field

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const SVG = 'http://www.w3.org/2000/svg';
function icon(name) {  // one of the icons of the page (index.html), by name
  const svg = document.createElementNS(SVG, 'svg'), use = document.createElementNS(SVG, 'use');
  svg.setAttribute('viewBox', '0 0 24 24');
  use.setAttribute('href', `#i-${name}`);
  svg.append(use);
  return el('span', { className: 'ico' }, svg);
}
const fileUrl = (id, fileId) => `/api/maps/${id}/files/${fileId}`;

export const initNotes = (d) => { deps = d; };
export const currentNote = () => note;
export function closeNote() { note = null; for (const p of document.querySelectorAll('.note-pop')) p.hidden = true; }

// ---------- The wall ----------
export async function showWall() {
  document.body.dataset.view = 'notes';
  const [r] = await Promise.all([deps.api('GET'), deps.loadTree()]);  // the order of the wall is saved beside the folders
  if (document.body.dataset.view !== 'notes') return;  // left meanwhile
  cards = r.ok ? (await r.json()).filter(d => d.type === 'note') : [];
  if (wallTag && !allTags(cards).includes(wallTag)) wallTag = null;
  renderWall();
}

function remindBadge(remind) {
  const b = el('span', { className: 'note-remind' + (isDue(remind) ? ' due' : '') }, icon('bell'), fmtDateTime(stampDate(remind)).replace(/:\d\d(?=\D*$)/, ''));
  return b;
}

// the text as nodes, with what the search found inside <mark>
const marked = (text) => highlight(text, $('#notes-search').value).map(([piece, found]) => (found ? el('mark', { textContent: piece }) : piece));

function card(c) {
  const box = el('article', { className: 'note-card', tabIndex: 0, draggable: true });
  box.dataset.id = c.id;
  if (noteColor(c.color)) box.style.background = noteColor(c.color);
  if (c.image && FILE_ID.test(c.image.id ?? '')) box.append(el('img', { src: fileUrl(c.id, c.image.id), alt: '', loading: 'lazy', draggable: false }));
  const pin = el('button', { className: 'icon note-card-pin' + (c.pinned ? ' on' : ''), title: c.pinned ? t('note.unpin') : t('note.pin') }, icon('pin'));
  pin.dataset.pin = c.id;
  box.append(pin);
  if (c.title) box.append(el('strong', {}, ...marked(c.title)));
  if (c.mode === 'list') {
    const shown = c.items.slice(0, 8);
    box.append(el('ul', {}, ...shown.map((i) => {
      const check = el('input', { type: 'checkbox', checked: i.done });
      check.dataset.item = i.id;
      return el('li', { className: i.done ? 'done' : '' }, el('label', {}, check, el('span', {}, ...marked(i.text))));
    })));
    if (c.count > shown.length) box.append(el('small', { textContent: t('notes.moreItems', { n: c.count - shown.length }) }));
  } else if (c.text) box.append(el('p', {}, ...marked(c.text)));
  const foot = el('footer', {}, ...(isStamp(c.remind) ? [remindBadge(c.remind)] : []), ...(c.tags ?? []).map(tag => el('span', { className: 'tag' }, ...marked(tag))));
  if (foot.children.length) box.append(foot);
  return box;
}

// columns filled across, one note in each in turn: the order reads from left to right, and each column packs its notes
const COLUMN = 240, GAP = 14;
const columnsOf = (wall) => Math.max(1, Math.floor((wall.clientWidth + GAP) / (COLUMN + GAP)));
function fill(wall, list) {
  const cols = Array.from({ length: columnsOf(wall) }, () => el('div', { className: 'notes-col' }));
  list.forEach((c, i) => cols[i % cols.length].append(card(c)));
  wall.dataset.cols = cols.length;
  wall.replaceChildren(...cols);
}

function renderWall() {
  const tags = allTags(cards);
  $('#notes-tags').replaceChildren(...(tags.length ? [null, ...tags] : []).map((tag) => {
    const b = el('button', { className: tag === wallTag ? 'active' : '', textContent: tag ?? t('notes.allTags') });
    b.onclick = () => { wallTag = tag; renderWall(); };
    return b;
  }));
  const shown = sortNotes(filterNotes(cards, $('#notes-search').value, wallTag), deps.order());
  const pinned = shown.filter(c => c.pinned), others = shown.filter(c => !c.pinned);
  fill($('#notes-pinned'), pinned);
  fill($('#notes-others'), others);
  $('#notes-pinned-title').hidden = !pinned.length;
  $('#notes-others-title').hidden = !pinned.length || !others.length;
  $('#notes-empty').hidden = shown.length > 0;
  $('#notes-empty').textContent = cards.length ? t('notes.noResults') : t('notes.empty');
}

// a change made on the card itself (tick an item, pin): the whole note is read, changed and saved
async function changeOnWall(id, change) {
  const r = await deps.api('GET', `/${id}`);
  if (!r.ok) return;
  const doc = normalizeNote(await r.json());
  change(doc);
  const saved = await deps.api('PUT', `/${id}`, doc);
  if (saved.ok && document.body.dataset.view === 'notes') showWall();
}

// ---------- One note ----------
const FIELDS = ['title', 'tags', 'mode', 'text', 'items', 'color', 'pinned', 'remind', 'image'];
const snapshot = () => JSON.stringify(Object.fromEntries(FIELDS.map(k => [k, note[k]])));

// a change that is one undo step: a tick, a colour, a new item...
function change(fn) {
  if (!note) return;
  const before = snapshot();
  fn();
  if (snapshot() === before) return;
  history.push(before);
  typed = { field: null, at: 0 };
  renderNote();
  deps.scheduleSave(note);
}

// typing: the field already shows the text, so nothing is drawn again; a burst in one field is one undo step
function typing(field, apply) {
  if (!note) return;
  const now = Date.now(), before = snapshot();
  apply();
  if (typed.field !== field || now - typed.at > 1500) history.push(before);
  typed = { field, at: now };
  deps.scheduleSave(note);
}

function restore(state) {
  if (state === null || !note) return;
  Object.assign(note, JSON.parse(state));
  typed = { field: null, at: 0 };
  renderNote();
  deps.scheduleSave(note);
}
export const noteUndo = () => restore(history.undo(snapshot()));
export const noteRedo = () => restore(history.redo(snapshot()));

// a version from the history becomes the note again, as a change that undo takes back
export function restoreNote(old) {
  const o = normalizeNote({ ...old });
  change(() => { for (const k of FIELDS) note[k] = o[k]; });
}

export function renameNote(title) { change(() => { note.title = title.slice(0, 200); }); }
export const noteExport = () => ({ text: noteMarkdown(note), name: note.title });

function itemRow(i) {
  const check = el('input', { type: 'checkbox', checked: i.done });
  const text = el('input', { type: 'text', value: i.text, maxLength: 1000, placeholder: t('note.item') });
  text.setAttribute('aria-label', t('note.item'));
  const remove = el('button', { className: 'icon note-item-remove', title: t('note.removeItem'), textContent: '×' });
  const li = el('li', { className: i.done ? 'done' : '' }, check, text, remove);
  li.dataset.id = i.id;
  return li;
}

function renderNote() {
  if (!note) return;
  const sheet = $('#note-sheet'), list = note.mode === 'list';
  $('#title').textContent = note.title || t('doc.untitled');
  sheet.style.background = noteColor(note.color) ?? '';
  const img = note.image && FILE_ID.test(note.image.id) ? fileUrl(note.id, note.image.id) : null;
  $('#note-image').hidden = !img;
  if (img && $('#note-image img').getAttribute('src') !== img) $('#note-image img').src = img;
  if ($('#note-title').value !== note.title) $('#note-title').value = note.title;
  $('#note-pin').classList.toggle('on', note.pinned);
  $('#note-pin').title = note.pinned ? t('note.unpin') : t('note.pin');
  $('#note-text').hidden = list;
  $('#note-items').hidden = $('#note-add-item').hidden = !list;
  if (!list && $('#note-text').value !== note.text) $('#note-text').value = note.text;
  growText();
  if (list) $('#note-items').replaceChildren(...note.items.map(itemRow));
  const { done, total } = progress(note.items);
  $('#note-progress').hidden = !list || !total;
  $('#note-progress').textContent = `${done} / ${total}`;
  $('#note-mode-btn').classList.toggle('on', list);
  $('#note-mode-btn').title = list ? t('note.toText') : t('note.toList');
  $('#note-remind-badge').hidden = !note.remind;
  if (note.remind) $('#note-remind-badge').replaceChildren(...remindBadge(note.remind).childNodes);
  $('#note-remind-badge').classList.toggle('due', isDue(note.remind));
  $('#note-remind-btn').classList.toggle('on', !!note.remind);
  $('#note-tag-list').replaceChildren(...note.tags.map((tag) => {
    const x = el('button', { type: 'button', textContent: '×', title: t('skill.removeTag', { tag }) });
    x.onclick = () => change(() => { note.tags = note.tags.filter(g => g !== tag); });
    return el('span', { className: 'skill-tag' }, tag, x);
  }));
}

// the text box is as tall as its text
function growText() {
  const box = $('#note-text');
  if (box.hidden) return;
  box.style.height = 'auto';
  box.style.height = `${Math.max(120, box.scrollHeight)}px`;
}

const focusItem = (id, end = true) => {
  const input = $(`#note-items li[data-id="${id}"] input[type="text"]`);
  if (!input) return;
  input.focus();
  const at = end ? input.value.length : 0;
  input.setSelectionRange(at, at);
};

function addTag(raw) {
  const tag = raw.replace(/[\x00-\x1f\x7f]/g, '').trim().toLowerCase().slice(0, 40).trim();
  if (!tag || note.tags.includes(tag) || note.tags.length >= 30) return;
  change(() => { note.tags = [...note.tags, tag]; });
}

async function setImage(file) {
  if (!file || !note) return;
  if (!/^image\/(png|jpeg|gif|webp)$/.test(file.type)) { alert(t('common.imageTypeError')); return; }
  const doc = note;
  try {
    const r = await fetch(`/api/maps/${doc.id}/files`, { method: 'POST', headers: { 'X-Filename': encodeURIComponent(file.name || 'image.png') }, body: file });
    if (!r.ok) throw new Error(r.status === 413 ? t('error.fileTooLarge') : `HTTP ${r.status}`);
    const { id } = await r.json();
    if (note === doc) change(() => { note.image = { id }; });
  } catch (err) { alert(t('note.imageError', { error: err.message })); }
}

function openPop(pop, button) {
  const open = pop.hidden;
  for (const p of document.querySelectorAll('.note-pop')) p.hidden = true;
  if (!open) return;
  pop.hidden = false;
  pop.style.left = `${button.offsetLeft}px`;
}

function fillReminders() {
  const quick = remindPresets().map(({ key, at }) => {
    const label = { today: t('note.remind.today'), tomorrow: t('note.remind.tomorrow'), nextWeek: t('note.remind.nextWeek') }[key];
    const b = el('button', {}, el('span', { textContent: label }), el('small', { textContent: at.slice(11) }));
    b.onclick = () => setReminder(at);
    return b;
  });
  $('#note-remind-quick').replaceChildren(...quick);
  $('#note-remind-when').min = stamp(new Date());
  $('#note-remind-when').value = note.remind ?? '';
  $('#note-remind-remove').hidden = !note.remind;
}

function setReminder(at) {
  $('#note-remind').hidden = true;
  if (at !== null && !isStamp(at)) return;
  change(() => { note.remind = at; });
  // the reminder shows as a notice of the browser too, if the person allows it; without that, only inside the app
  if (at && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
}

let bound = false;
function bind() {
  bound = true;
  $('#note-title').addEventListener('input', (e) => typing('title', () => { note.title = e.target.value; $('#title').textContent = note.title || t('doc.untitled'); }));
  $('#note-text').addEventListener('input', (e) => { typing('text', () => { note.text = e.target.value; }); growText(); });
  $('#note-pin').onclick = () => change(() => { note.pinned = !note.pinned; });
  $('#note-mode-btn').onclick = () => change(() => (note.mode === 'list' ? toText(note) : toList(note)));
  $('#note-add-item').onclick = () => { if (note.items.length >= NOTE_ITEMS) return; const item = newItem(); change(() => { note.items.push(item); }); focusItem(item.id); };
  const items = $('#note-items');
  items.addEventListener('input', (e) => {
    const id = e.target.closest('li')?.dataset.id, item = note.items.find(i => i.id === id);
    if (item && e.target.type === 'text') typing(`item:${id}`, () => { item.text = e.target.value; });
  });
  items.addEventListener('change', (e) => {
    const item = note.items.find(i => i.id === e.target.closest('li')?.dataset.id);
    if (item && e.target.type === 'checkbox') change(() => { item.done = e.target.checked; });
  });
  items.addEventListener('click', (e) => {
    const id = e.target.closest('.note-item-remove')?.closest('li').dataset.id;
    if (id) change(() => { note.items = note.items.filter(i => i.id !== id); });
  });
  items.addEventListener('keydown', (e) => {
    if (e.target.type !== 'text' || e.isComposing) return;
    const at = note.items.findIndex(i => i.id === e.target.closest('li').dataset.id);
    if (e.key === 'Enter') {  // a new item right below
      e.preventDefault();
      if (note.items.length >= NOTE_ITEMS) return;
      const item = newItem();
      change(() => { note.items.splice(at + 1, 0, item); });
      focusItem(item.id);
    } else if (e.key === 'Backspace' && !e.target.value && note.items.length > 1) {  // an empty item goes away
      e.preventDefault();
      const prev = note.items[at - 1] ?? note.items[at + 1];
      change(() => { note.items.splice(at, 1); });
      focusItem(prev.id);
    }
  });
  const tagInput = $('#note-tag-input');
  tagInput.addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(tagInput.value); tagInput.value = ''; }
    else if (e.key === 'Backspace' && !tagInput.value && note.tags.length) change(() => { note.tags = note.tags.slice(0, -1); });
  });
  tagInput.addEventListener('blur', () => { addTag(tagInput.value); tagInput.value = ''; });
  // colour
  $('#note-colors').replaceChildren(...[null, ...NOTE_COLORS].map((c) => {
    const b = el('button', { title: c ?? t('note.noColor') });
    b.style.background = c ?? '#fff';
    if (!c) b.classList.add('none');
    b.onclick = () => { $('#note-colors').hidden = true; change(() => { note.color = c; }); };
    return b;
  }));
  $('#note-color-btn').onclick = (e) => openPop($('#note-colors'), e.currentTarget);
  // reminder
  $('#note-remind-btn').onclick = (e) => { fillReminders(); openPop($('#note-remind'), e.currentTarget); };
  $('#note-remind-set').onclick = () => setReminder($('#note-remind-when').value || null);
  $('#note-remind-remove').onclick = () => setReminder(null);
  // image
  $('#note-image-btn').onclick = () => $('#note-image-input').click();
  $('#note-image-input').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; setImage(f); });
  $('#note-image-remove').onclick = () => change(() => { note.image = null; });
  // an image on the clipboard (a screenshot, a copied picture) pasted anywhere on the page becomes the image of the note
  document.addEventListener('paste', (e) => {
    if (!note || document.body.dataset.view !== 'note') return;
    const file = [...(e.clipboardData?.files ?? [])].find(f => f.type.startsWith('image/'));
    if (file) { e.preventDefault(); setImage(file); }
  });
  // a click on the empty space around the note goes back to the wall (not a drag that began inside the note)
  let pressedOutside = false;
  $('#note-view').addEventListener('pointerdown', (e) => { pressedOutside = e.target === e.currentTarget; });
  $('#note-view').addEventListener('click', (e) => { if (pressedOutside && e.target === e.currentTarget) location.hash = '#/notes'; });
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.note-pop, #note-color-btn, #note-remind-btn')) for (const p of document.querySelectorAll('.note-pop')) p.hidden = true;
  }, true);
  document.addEventListener('keydown', (e) => {
    if (!note || document.body.dataset.view !== 'note') return;
    const ctrl = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (ctrl && k === 's') { e.preventDefault(); deps.flushSave(); }
    // outside a field, undo and redo are the note's own; inside one, the browser's undo of the typing comes first
    else if (ctrl && k === 'z' && !e.target.closest('input, textarea')) { e.preventDefault(); e.shiftKey ? noteRedo() : noteUndo(); }
    else if (e.key === 'Escape') for (const p of document.querySelectorAll('.note-pop')) p.hidden = true;
  });
}

let dragged = null;  // id of the note being dragged on the wall
const dropBar = el('div', { id: 'notes-drop', hidden: true });  // shows where the dragged note will land
function bindWall() {
  document.body.append(dropBar);
  // the number of columns follows the width of the window
  window.addEventListener('resize', () => {
    if (document.body.dataset.view === 'notes' && String(columnsOf($('#notes-others'))) !== $('#notes-others').dataset.cols) renderWall();
  });
  $('#notes-search').addEventListener('input', renderWall);
  const walls = [$('#notes-pinned'), $('#notes-others')];
  for (const wall of walls) {
    wall.addEventListener('click', (e) => {
      const box = e.target.closest('.note-card');
      if (!box) return;
      const pin = e.target.closest('[data-pin]'), check = e.target.closest('input[type="checkbox"]');
      if (pin) changeOnWall(box.dataset.id, (doc) => { doc.pinned = !doc.pinned; });
      else if (check) changeOnWall(box.dataset.id, (doc) => { const item = doc.items.find(i => i.id === check.dataset.item); if (item) item.done = check.checked; });
      else if (!e.target.closest('label')) location.hash = `#/note/${box.dataset.id}`;
    });
    wall.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.classList.contains('note-card')) location.hash = `#/note/${e.target.dataset.id}`;
    });
    // arranging: a note dragged onto another of the same group takes its place
    // ponytail: mouse drag only (HTML drag and drop); a touch screen needs pointer events
    const target = (e) => {
      const box = e.target.closest('.note-card');
      return dragged && box && box.dataset.id !== dragged && wall.querySelector('.note-card.dragging') ? box : null;
    };
    const order = () => sortNotes(cards, deps.order()).map(c => c.id);
    wall.addEventListener('dragstart', (e) => {
      const box = e.target.closest('.note-card');
      if (!box) return;
      dragged = box.dataset.id;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', dragged);
      box.classList.add('dragging');
    });
    wall.addEventListener('dragover', (e) => {
      const box = target(e);
      dropBar.hidden = !box;
      if (!box) return;
      e.preventDefault();
      // a vertical bar on the side where the note lands: after the target when it comes from before it, else before
      const ids = order(), after = ids.indexOf(dragged) < ids.indexOf(box.dataset.id), r = box.getBoundingClientRect();
      Object.assign(dropBar.style, { left: `${after ? r.right + 5 : r.left - 9}px`, top: `${r.top}px`, height: `${r.height}px` });
    });
    wall.addEventListener('drop', async (e) => {
      const box = target(e), id = dragged;
      if (!box) return;
      e.preventDefault();
      if (await deps.saveOrder(moveNote(order(), id, box.dataset.id))) renderWall();
    });
    wall.addEventListener('dragend', () => {
      dragged = null;
      dropBar.hidden = true;
      for (const c of wall.querySelectorAll('.dragging')) c.classList.remove('dragging');
    });
  }
  $('#notes-new').onclick = () => deps.create();
}
let wallBound = false;
export function initWall() { if (!wallBound) { wallBound = true; bindWall(); } }

export async function openNote(id) {
  const r = await deps.api('GET', `/${id}`);
  if (location.hash !== `#/note/${id}`) return;  // the user already left while it was loading
  if (!r.ok) {
    if (r.status === 500) alert(t('map.openError'));
    location.hash = '#/notes';
    return;
  }
  const doc = await r.json();
  if (location.hash !== `#/note/${id}`) return;
  doc.id = id;  // the URL wins: a body with a different id does not redirect the API calls
  if (doc.type !== 'note') { location.hash = `#/${doc.type ?? 'map'}/${id}`; return; }
  if (!bound) bind();
  note = normalizeNote(doc);
  history = new History();
  typed = { field: null, at: 0 };
  deps.resetSave();
  document.body.dataset.view = 'note';
  deps.setStatus(t('status.saved'));
  $('#note-tag-input').value = '';
  $('#note-image img').removeAttribute('src');
  renderNote();
  // a note that was just created starts with the cursor where one writes
  if (!note.title && !note.text && note.items.every(i => !i.text)) (note.mode === 'list' && note.items[0] ? focusItem(note.items[0].id) : $('#note-text').focus());
}

// ---------- Reminders: shown while the app is open ----------
const SEEN = 'brainstorm:reminded';
const seen = () => { try { return JSON.parse(localStorage.getItem(SEEN) || '{}') || {}; } catch { return {}; } };

async function checkReminders() {
  let list;
  try {
    const r = await deps.api('GET');
    if (!r.ok) return;  // not logged in yet
    list = await r.json();
  } catch { return; }
  const shown = seen(), due = dueReminders(list, new Date(), shown);
  if (!due.length) return;
  for (const c of due) shown[c.id] = c.remind;
  for (const id of Object.keys(shown)) if (!list.some(c => c.id === id)) delete shown[id];  // notes that no longer exist
  try { localStorage.setItem(SEEN, JSON.stringify(shown)); } catch { /* storage blocked: it will show again */ }
  const box = $('#note-toasts');
  for (const c of due) {
    const title = c.title || t('doc.untitled');
    const open = el('a', { href: `#/note/${c.id}`, textContent: t('note.remind.open') });
    const close = el('button', { className: 'icon', textContent: '×', title: t('common.close') });
    const toast = el('div', { className: 'note-toast card' }, icon('bell'), el('span', { textContent: t('note.remind.toast', { title }) }), open, close);
    open.onclick = close.onclick = () => toast.remove();
    box.append(toast);
    if ('Notification' in window && Notification.permission === 'granted') {
      try { new Notification('Brainstorm', { body: t('note.remind.toast', { title }), tag: `note-${c.id}` }); } catch { /* some browsers only allow it from a service worker */ }
    }
  }
}

export function startReminders() {
  checkReminders();
  setInterval(checkReminders, 60000);
}
