// Pure logic of the notes (no DOM). A note is a sticky: a title, free text or a list of items to tick, a colour,
// tags, one image and a reminder. On the server it is a document like the others ({type: "note"}).
import { uid } from './model.js';

// pale colours a sticky can have; null is the plain white one
export const NOTE_COLORS = ['#ffd9d9', '#ffe3c4', '#fff3a3', '#e2f5c6', '#c9f0e1', '#cfe9f7', '#d8ddfb', '#e9d8f7', '#f8dae8', '#efe7d9', '#e8e8ee'];
export const NOTE_TEXT = 20000, NOTE_ITEMS = 500, NOTE_ITEM = 1000;  // the limits the server enforces

export const newItem = (text = '', done = false) => ({ id: uid(), text, done });
export const newNote = (id, title = '', list = false) => ({
  id, version: 0, type: 'note', title, tags: [], mode: list ? 'list' : 'text', text: '', items: list ? [newItem()] : [],
  color: null, pinned: false, remind: null, image: null,
});

// a note as it came from the server, with every field present and of the right kind
export function normalizeNote(doc) {
  const items = (Array.isArray(doc.items) ? doc.items : []).filter(i => i && typeof i.id === 'string' && typeof i.text === 'string')
    .map(i => ({ id: i.id, text: i.text, done: i.done === true }));
  return Object.assign(doc, {
    title: typeof doc.title === 'string' ? doc.title : '', tags: Array.isArray(doc.tags) ? doc.tags.filter(t => typeof t === 'string') : [],
    mode: doc.mode === 'list' ? 'list' : 'text', text: typeof doc.text === 'string' ? doc.text : '', items,
    color: noteColor(doc.color), pinned: doc.pinned === true, remind: isStamp(doc.remind) ? doc.remind : null,
    image: doc.image && typeof doc.image.id === 'string' ? { id: doc.image.id } : null,
  });
}

export const noteColor = (c) => (typeof c === 'string' && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(c) ? c : null);

// text ↔ list: each non-empty line becomes an item to tick; back, each item becomes a line (ticked or not)
export function toList(note) {
  if (note.mode === 'list') return;
  const lines = note.text.split('\n').map(l => l.trim()).filter(Boolean).slice(0, NOTE_ITEMS);
  Object.assign(note, { mode: 'list', items: (lines.length ? lines : ['']).map(l => newItem(l.slice(0, NOTE_ITEM))), text: '' });
}
export function toText(note) {
  if (note.mode !== 'list') return;
  Object.assign(note, { mode: 'text', text: note.items.map(i => i.text).filter(Boolean).join('\n').slice(0, NOTE_TEXT), items: [] });
}

export const progress = (items) => ({ done: items.filter(i => i.done).length, total: items.length });

// the note as Markdown: the title, then the text or a task list
export function noteMarkdown(note) {
  const body = note.mode === 'list' ? note.items.map(i => `- [${i.done ? 'x' : ' '}] ${i.text}`).join('\n') : note.text;
  return [note.title && `# ${note.title}`, body, note.tags.length ? note.tags.map(t => `#${t.replace(/\s+/g, '-')}`).join(' ') : ''].filter(Boolean).join('\n\n') + '\n';
}

// ---- the wall: cards as the document list brings them ({id, title, updated, tags, text, items, pinned, ...}) ----
const fold = (s) => String(s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();  // accent-insensitive, case-insensitive

// pinned first; inside each group, the order the notes were arranged in (order: ids, as saved beside the folders).
// A note that was never arranged comes before the arranged ones, the most recently changed first.
export function sortNotes(cards, order = []) {
  const rank = new Map(order.map((id, i) => [id, i]));
  const at = (c) => rank.get(c.id) ?? -1;
  return [...cards].sort((a, b) => (b.pinned === true) - (a.pinned === true) || at(a) - at(b) || String(b.updated).localeCompare(String(a.updated)));
}

// ids with one note dropped on another: it takes the place of the target, which moves away from where the note came
export function moveNote(ids, id, target) {
  const from = ids.indexOf(id), to = ids.indexOf(target);
  if (from < 0 || to < 0 || from === to) return ids;
  const out = ids.filter(i => i !== id);
  out.splice(to, 0, id);
  return out;
}

// cards that have the tag (when one is chosen) and every word of the search, in the title, the text, an item or a tag
export function filterNotes(cards, query = '', tag = null) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return cards.filter((c) => {
    if (tag && !(c.tags ?? []).includes(tag)) return false;
    const hay = fold([c.title, c.text, ...(c.items ?? []).map(i => i.text), ...(c.tags ?? [])].join('\n'));
    return words.every(w => hay.includes(w));
  });
}

// the text cut in pieces, [piece, found], where found marks what the search matched (same folding as the filter).
// Each folded character remembers where it came from, so "usuarios" marks "usuários" in the original text.
export function highlight(text, query = '') {
  const words = fold(query).split(/\s+/).filter(Boolean);
  text = String(text ?? '');
  if (!words.length || !text) return [[text, false]];
  let folded = '';
  const at = [];  // at[i]: position in the text of the i-th folded character
  let pos = 0;
  for (const ch of text) {
    for (const f of fold(ch)) { folded += f; at.push(pos); }
    pos += ch.length;
  }
  at.push(text.length);
  const hit = new Array(text.length).fill(false);
  for (const w of words) {
    for (let i = folded.indexOf(w); i >= 0; i = folded.indexOf(w, i + 1)) hit.fill(true, at[i], at[i + w.length]);
  }
  const out = [];
  for (let i = 0, start = 0; i <= text.length; i++) {
    if (i === text.length || hit[i] !== hit[start]) { if (i > start) out.push([text.slice(start, i), hit[start]]); start = i; }
  }
  return out;
}

export const allTags = (cards) => [...new Set(cards.flatMap(c => c.tags ?? []))].sort((a, b) => a.localeCompare(b));

// ---- reminders: a local date and time to the minute, "2026-12-01T08:00" (what <input type="datetime-local"> gives) ----
const pad = (n) => String(n).padStart(2, '0');
export const isStamp = (s) => typeof s === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(s);
export const stamp = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
export const stampDate = (s) => new Date(`${s}:00`);  // local time
export const isDue = (remind, now = new Date()) => isStamp(remind) && remind <= stamp(now);  // the format sorts as text

// the quick choices: later today (while there is a later), tomorrow morning, next Monday morning
export function remindPresets(now = new Date()) {
  const at = (days, hour) => { const d = new Date(now); d.setDate(d.getDate() + days); d.setHours(hour, 0, 0, 0); return stamp(d); };
  const toMonday = (8 - now.getDay()) % 7 || 7;
  return [...(now.getHours() < 18 ? [{ key: 'today', at: at(0, 18) }] : []), { key: 'tomorrow', at: at(1, 8) }, { key: 'nextWeek', at: at(toMonday, 8) }];
}

// notes whose reminder has come and was not shown yet. seen: {id: the reminder already shown}
export const dueReminders = (cards, now = new Date(), seen = {}) => cards.filter(c => c.type === 'note' && isDue(c.remind, now) && seen[c.id] !== c.remind);
