// Pure logic of the notes: conversions, Markdown, the wall (sort, search, tags) and reminders.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  newNote, newItem, normalizeNote, noteColor, toList, toText, progress, noteMarkdown, sortNotes, moveNote, filterNotes, highlight, allTags,
  stamp, isStamp, isDue, remindPresets, dueReminders, NOTE_COLORS,
} from '../static/note-model.js';

test('a new note is a text sticky, or a list with one empty item', () => {
  const n = newNote('n1', 'Ideas');
  assert.deepEqual({ ...n }, { id: 'n1', version: 0, type: 'note', title: 'Ideas', tags: [], mode: 'text', text: '', items: [], color: null, pinned: false, remind: null, image: null });
  const l = newNote('n2', '', true);
  assert.deepEqual([l.mode, l.items.length, l.items[0].text, l.items[0].done, typeof l.items[0].id], ['list', 1, '', false, 'string']);
  assert.notEqual(newItem().id, newItem().id);
});

test('normalizeNote fills what is missing and drops what is of the wrong kind', () => {
  const n = normalizeNote({ id: 'x', version: 3, type: 'note', title: 5, tags: ['a', 7], mode: 'grid', text: null,
    items: [{ id: 'i1', text: 'ok', done: 'yes' }, { text: 'no id' }, null, { id: 'i2', text: 'done', done: true }],
    color: 'red', pinned: 'true', remind: 'tomorrow', image: 'x' });
  assert.deepEqual(n, { id: 'x', version: 3, type: 'note', title: '', tags: ['a'], mode: 'text', text: '',
    items: [{ id: 'i1', text: 'ok', done: false }, { id: 'i2', text: 'done', done: true }], color: null, pinned: false, remind: null, image: null });
  assert.deepEqual(normalizeNote({ image: { id: 'abc', extra: 1 }, color: '#FFF3A3', remind: '2026-12-01T08:00', mode: 'list', pinned: true }).image, { id: 'abc' });
  assert.deepEqual([noteColor('#abc'), noteColor('#aabbcc'), noteColor('#aabbccdd'), noteColor('url(x)'), noteColor(null)], ['#abc', '#aabbcc', null, null, null]);
  assert.ok(NOTE_COLORS.every(noteColor), 'every colour of the palette is one the server accepts');
});

test('text becomes a list and back', () => {
  const n = newNote('n', 'Shop');
  n.text = 'milk\n\n  eggs  \nbread';
  toList(n);
  assert.deepEqual([n.mode, n.text, n.items.map(i => [i.text, i.done])], ['list', '', [['milk', false], ['eggs', false], ['bread', false]]]);
  n.items[1].done = true;
  n.items.push(newItem(''));
  assert.deepEqual(progress(n.items), { done: 1, total: 4 });
  toText(n);
  assert.deepEqual([n.mode, n.text, n.items], ['text', 'milk\neggs\nbread', []]);
  const empty = newNote('e');
  toList(empty);
  assert.equal(empty.items.length, 1, 'an empty note becomes a list with one empty item to type in');
});

test('noteMarkdown writes the title, the text or a task list, and the tags', () => {
  const n = newNote('n', 'Shop', true);
  n.items = [newItem('milk', true), newItem('eggs')];
  n.tags = ['home', 'this week'];
  assert.equal(noteMarkdown(n), '# Shop\n\n- [x] milk\n- [ ] eggs\n\n#home #this-week\n');
  const t = newNote('t');
  t.text = 'just a thought';
  assert.equal(noteMarkdown(t), 'just a thought\n');
});

test('the wall: pinned first, then the most recent; search and tag filter', () => {
  const cards = [
    { id: 'a', title: 'Compras', text: '', items: [{ text: 'pão' }, { text: 'café' }], tags: ['casa'], updated: '2026-11-01T10:00:00Z' },
    { id: 'b', title: 'Reunião', text: 'pauta e decisões', tags: ['trabalho'], pinned: true, updated: '2026-10-01T10:00:00Z' },
    { id: 'c', title: 'Ideias', text: 'Café com o time', tags: ['trabalho', 'casa'], updated: '2026-11-20T10:00:00Z' },
  ];
  assert.deepEqual(sortNotes(cards).map(c => c.id), ['b', 'c', 'a']);
  assert.deepEqual(filterNotes(cards, 'cafe').map(c => c.id), ['a', 'c'], 'accents and case do not matter; items count');
  assert.deepEqual(filterNotes(cards, 'CAFÉ time').map(c => c.id), ['c'], 'every word has to be there');
  assert.deepEqual(filterNotes(cards, '', 'casa').map(c => c.id), ['a', 'c']);
  assert.deepEqual(filterNotes(cards, 'trabalho').map(c => c.id), ['b', 'c'], 'a tag is searched too');
  assert.deepEqual(filterNotes(cards, 'nada').length, 0);
  assert.deepEqual(allTags(cards), ['casa', 'trabalho']);
});

test('reminders: stamps, presets and what is due', () => {
  const thu = new Date(2026, 10, 26, 9, 30);  // Thursday, 26 Nov 2026, 09:30 local
  assert.equal(stamp(thu), '2026-11-26T09:30');
  assert.deepEqual([isStamp('2026-11-26T09:30'), isStamp('2026-11-26'), isStamp('2026-11-26T09:30:00'), isStamp(5)], [true, false, false, false]);
  assert.deepEqual(remindPresets(thu), [{ key: 'today', at: '2026-11-26T18:00' }, { key: 'tomorrow', at: '2026-11-27T08:00' }, { key: 'nextWeek', at: '2026-11-30T08:00' }]);
  assert.deepEqual(remindPresets(new Date(2026, 10, 26, 19, 0)).map(p => p.key), ['tomorrow', 'nextWeek'], 'no "later today" in the evening');
  assert.equal(remindPresets(new Date(2026, 10, 30, 9, 0))[2].at, '2026-12-07T08:00', 'on a Monday, next week is the following Monday');
  assert.deepEqual([isDue('2026-11-26T09:30', thu), isDue('2026-11-26T09:31', thu), isDue('2026-11-25T23:59', thu), isDue(null, thu), isDue('soon', thu)], [true, false, true, false, false]);
  const cards = [{ id: 'a', type: 'note', remind: '2026-11-26T08:00' }, { id: 'b', type: 'note', remind: '2026-11-27T08:00' }, { id: 'c', type: 'note', remind: '2026-11-20T08:00' },
    { id: 'd', type: 'skill', remind: '2026-11-20T08:00' }, { id: 'e', type: 'note' }];
  assert.deepEqual(dueReminders(cards, thu, { c: '2026-11-20T08:00' }).map(c => c.id), ['a'], 'due, of a note, and not shown yet');
  assert.deepEqual(dueReminders(cards, thu, { c: '2026-11-19T08:00' }).map(c => c.id), ['a', 'c'], 'a reminder that was changed is shown again');
});

test('the wall keeps the order the notes were arranged in', () => {
  const cards = [{ id: 'a', updated: '1' }, { id: 'b', updated: '3', pinned: true }, { id: 'c', updated: '2' }, { id: 'd', updated: '4' }];
  assert.deepEqual(sortNotes(cards, ['c', 'a', 'b']).map(c => c.id), ['b', 'd', 'c', 'a'], 'pinned first, then the never arranged, then the saved order');
  assert.deepEqual(moveNote(['a', 'b', 'c', 'd'], 'a', 'c'), ['b', 'c', 'a', 'd'], 'forward: lands where the target was');
  assert.deepEqual(moveNote(['a', 'b', 'c', 'd'], 'd', 'b'), ['a', 'd', 'b', 'c'], 'backward: lands where the target was');
  const same = ['a', 'b'];
  assert.equal(moveNote(same, 'a', 'a'), same);
  assert.equal(moveNote(same, 'a', 'x'), same, 'an unknown target changes nothing');
});

test('highlight: what the search found, in the original text', () => {
  assert.deepEqual(highlight('Entrevista com usuários', 'usuarios'), [['Entrevista com ', false], ['usuários', true]]);
  assert.deepEqual(highlight('O Dólar e o dólar', 'dólar o'), [['O', true], [' ', false], ['Dólar', true], [' e ', false], ['o', true], [' ', false], ['dólar', true]]);
  assert.deepEqual(highlight('aaa', 'aa'), [['aaa', true]], 'overlapping matches join');
  assert.deepEqual(highlight('cafe\u0301 bom', 'cafe'), [['cafe\u0301', true], [' bom', false]], 'a combining accent stays with its letter');
  assert.deepEqual(highlight('nada', ''), [['nada', false]]);
  assert.deepEqual(highlight('', 'x'), [['', false]]);
  assert.equal(highlight('😀 nota', 'nota').map(p => p[0]).join(''), '😀 nota');
});
