// Skill: a Markdown document used as an LLM skill (editor with preview, tags and versions)
import { t, fmtDateTime } from './i18n.js';
import { renderMarkdown, diffLines, lineKinds } from './markdown.js';
import { PROVIDERS } from './settings.js';

let deps = null;   // {api, scheduleSave, flushSave, setStatus, resetSave, loadPlace}
let skill = null;

const $ = (s) => document.querySelector(s);
const MODE = 'brainstorm:skillMode', MODES = ['edit', 'split', 'preview'];
let mode = 'split', raf = 0, bound = false, copied = 0;
let starts = [];  // first source line of each block of the preview, in the order of its elements

export const initSkill = (d) => { deps = d; };
export const currentSkill = () => skill;
export function closeSkill() { skill = null; $('#skill-ai').close(); $('#skill-ai-usage').hidden = true; }

export const newSkill = (id, title, content) => ({ id, version: 0, type: 'skill', title, tags: [], content });

export const skillPlace = () => ({ mode, scroll: $('#skill-text').scrollTop, cursor: $('#skill-text').selectionStart });

function setMode(m) {
  mode = m;
  $('#skill-view').dataset.mode = m;
  for (const b of document.querySelectorAll('.skill-modes button')) b.classList.toggle('active', b.dataset.mode === m);
  try { localStorage.setItem(MODE, m); } catch { /* storage blocked */ }
  if (m !== 'edit') renderPreview();
}

function renderPreview() {
  if (!skill) return;
  starts = [];
  $('#skill-preview').innerHTML = renderMarkdown(skill.content, starts);  // output already escaped by renderMarkdown
  followCursor();
}

// Marks in the preview the block under the cursor and brings it into view when it is outside
function followCursor() {
  const text = $('#skill-text'), page = $('.skill-page'), preview = $('#skill-preview');
  if (document.activeElement !== text || !page.clientHeight) return;
  const line = text.value.slice(0, text.selectionStart).split('\n').length - 1;
  const k = starts.findLastIndex((s) => s <= line), block = preview.children[k];
  preview.querySelector(':scope > .editing')?.classList.remove('editing');
  if (!block) return;
  block.classList.add('editing');
  // inside a long block (list, code), aims at the height of the line and not at the top of the block
  const box = block.getBoundingClientRect(), view = page.getBoundingClientRect();
  const end = starts[k + 1] ?? text.value.split('\n').length;
  const y = box.top + box.height * (line - starts[k]) / Math.max(1, end - starts[k]);
  if (y > view.top + 40 && y < view.bottom - 40) return;
  lead(text);  // this scroll must not pull the editor back
  page.scrollTo({ top: page.scrollTop + y - view.top - page.clientHeight / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

// The textarea only types (transparent text); the text seen is drawn behind it, one block per line,
// so each number sits beside its line even when the line wraps
// ponytail: redraws every line on each edit; draw only the visible ones if skills reach many thousands of lines
function drawLines() {
  const text = $('#skill-text'), kinds = lineKinds(text.value);
  $('#skill-lines').replaceChildren(...text.value.split('\n').map((l, i) => {
    const row = document.createElement('div');
    row.className = kinds[i];
    const marker = kinds[i] === 'li' && l.match(/^(\s*\S+)(.*)$/);
    if (marker) row.append(Object.assign(document.createElement('b'), { textContent: marker[1] }), marker[2]);
    else row.textContent = l || ' ';
    return row;
  }));
  placeLines();
}

// keeps the drawn text under the typed one (same width and scroll) and marks the line of the cursor
function placeLines() {
  const text = $('#skill-text'), lines = $('#skill-lines');
  lines.style.width = `${text.clientWidth}px`;  // without the scrollbar, so both wrap at the same column
  lines.scrollTop = text.scrollTop;
  const before = text.value.slice(0, text.selectionStart).split('\n');
  lines.querySelector('.cur')?.classList.remove('cur');
  lines.children[before.length - 1]?.classList.add('cur');
  $('#skill-pos').textContent = `${before.length}:${before.at(-1).length + 1}`;
}

// ---------- The editor and the pane beside it (preview or comparison) scroll together ----------
// Each diff row of a line that exists in the current text carries data-line; removed lines have none.
let driver = null, driverTimer = 0;  // pane being scrolled by the user; the scroll events of the other one are our own
let typed = 0;                       // time of the last key: scrolls caused by typing follow the cursor instead

function lead(pane) {
  driver = pane;
  clearTimeout(driverTimer);
  driverTimer = setTimeout(() => { driver = null; }, 150);
}

const sidePane = () => ($('#skill-diff').hidden ? $('.skill-page') : $('#skill-diff'));

// Matching heights as pairs [y in the editor, y in the side pane], each measured from its first line:
// one pair per preview block or per diff row of a line that still exists, plus the two ends
function anchors() {
  const lines = $('#skill-lines').children, diff = !$('#skill-diff').hidden;
  const box = diff ? $('#skill-diff-lines') : $('#skill-preview');
  const els = diff ? [...box.querySelectorAll('[data-line]')] : [...box.children];
  const first = box.firstElementChild, last = box.lastElementChild, end = lines[lines.length - 1];
  const pairs = [[0, 0]];
  if (!first || !end) return pairs;
  els.forEach((el, k) => {
    const line = lines[diff ? el.dataset.line : starts[k]];
    if (line) pairs.push([line.offsetTop - lines[0].offsetTop, el.offsetTop - first.offsetTop]);
  });
  pairs.push([end.offsetTop - lines[0].offsetTop + end.offsetHeight, last.offsetTop - first.offsetTop + last.offsetHeight]);
  return pairs;
}

// y of one pane taken to the other, in a straight line between the two nearest pairs (from: 0 editor, 1 side pane)
function across(pairs, y, from) {
  const j = pairs.findLastIndex((p) => p[from] <= y), p = pairs[Math.max(j, 0)], q = pairs[j + 1] ?? p;
  return p[1 - from] + (q[from] > p[from] ? (y - p[from]) / (q[from] - p[from]) : 0) * (q[1 - from] - p[1 - from]);
}

// Puts at the top of the other pane what is at the top of the pane that scrolled
function scrollTogether(from) {
  const text = $('#skill-text'), side = sidePane();
  if (driver && driver !== from) { lead(driver); return; }
  if (performance.now() - typed < 150 || !text.clientHeight || !side.clientHeight) return;
  lead(from);
  if (from === text) side.scrollTop = across(anchors(), text.scrollTop, 0);
  else text.scrollTop = across(anchors(), side.scrollTop, 1);
}

// Marks in the diff the line of the cursor and brings it into view when it is outside
function showInDiff() {
  const text = $('#skill-text'), diff = $('#skill-diff');
  if (diff.hidden || document.activeElement !== text) return;
  const row = $(`#skill-diff-lines [data-line="${text.value.slice(0, text.selectionStart).split('\n').length - 1}"]`);
  $('#skill-diff-lines .cur')?.classList.remove('cur');
  if (!row) return;
  row.classList.add('cur');
  const box = row.getBoundingClientRect(), view = diff.getBoundingClientRect();
  if (box.top > view.top + 40 && box.bottom < view.bottom - 40) return;
  lead(text);  // this scroll must not pull the editor back
  diff.scrollTop += box.top - view.top - diff.clientHeight / 2;
}

// ---------- Assistant: a request and the whole Markdown go to the default LLM; the answer becomes the text ----------
let asking = null;  // AbortController of the request in flight

function setAsking(ctrl) {
  asking = ctrl;
  $('#skill-ai-busy').hidden = !ctrl;
  $('#skill-ai-prompt').disabled = !!ctrl;
  $('#skill-ai-send').disabled = !!ctrl || !$('#skill-ai').dataset.llm;
}

function aiError(text) {
  $('#skill-ai-error').textContent = text ?? '';
  $('#skill-ai-error').hidden = !text;
}

async function openAssistant() {
  if (!skill) return;
  const box = $('#skill-ai'), line = $('#skill-ai-llm span');
  box.dataset.llm = line.textContent = '';
  $('#skill-ai-setup').hidden = true;
  aiError();
  setAsking(null);
  box.showModal();
  $('#skill-ai-prompt').focus();
  const llm = await fetch('/api/llm').then((r) => r.json()).catch(() => null);
  if (!box.open) return;
  // which LLM answers: the one marked as default in the settings, with its model
  box.dataset.llm = llm?.provider ?? '';
  line.textContent = !llm ? t('skill.ai.network') : !llm.provider ? t('skill.ai.notConfigured')
    : t('skill.ai.using', { llm: [PROVIDERS[llm.provider] ?? t('settings.llm.custom'), llm.model].filter(Boolean).join(' · ') });
  $('#skill-ai-setup').hidden = !llm || !!llm.provider;
  setAsking(asking);
}

async function askAssistant() {
  const prompt = $('#skill-ai-prompt').value.trim(), doc = skill, text = $('#skill-text');
  if (!doc || !prompt || asking || !$('#skill-ai').dataset.llm) return;
  const ctrl = new AbortController();
  setAsking(ctrl);
  aiError();
  $('#skill-ai-usage').hidden = true;
  let r = null, data = null;
  try {
    r = await fetch('/api/llm', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt, content: doc.content }), signal: ctrl.signal });
    data = await r.json();
  } catch { /* no connection, or cancelled */ }
  if (asking !== ctrl || skill !== doc) return;  // cancelled meanwhile: the answer is dropped
  if (!r?.ok || typeof data?.text !== 'string') {
    setAsking(null);
    const known = { 'not-configured': t('skill.ai.notConfigured'), 'no-model': t('skill.ai.noModel', { settings: t('topbar.settingsLlm') }),
      refused: t('skill.ai.refused'), truncated: t('skill.ai.truncated'), network: t('skill.ai.network') };
    aiError(!r ? t('skill.ai.network') : known[data?.error] ?? t('skill.ai.error', { detail: data?.detail || data?.error || `HTTP ${r.status}` }));
    return;
  }
  // as Restore does: the current text goes to the history before being replaced
  await deps.flushSave();
  const h = skill === doc && await deps.api('POST', `/${doc.id}/history`, {});
  if (asking !== ctrl || skill !== doc) return;
  setAsking(null);
  if (!h.ok) { aiError(t('skill.versionError')); return; }
  $('#skill-ai-prompt').value = '';
  $('#skill-ai').close();
  // typed in as one edit, so Ctrl+Z brings the previous text back; a hidden editor (Preview mode) takes the value directly
  text.focus();
  text.select();
  if (document.activeElement !== text || !document.execCommand('insertText', false, data.text)) {
    text.value = data.text;
    text.dispatchEvent(new Event('input'));
  }
  text.setSelectionRange(0, 0);
  text.scrollTop = 0;
  deps.setStatus(t('skill.ai.done'));
  // what the request cost, beside the logo until the next request (a click dismisses it)
  // and whether the server took hidden characters out of the answer
  const { input, output } = data.usage ?? {}, n = (v) => v.toLocaleString(document.documentElement.lang), notes = [];
  if (Number.isFinite(input) && Number.isFinite(output)) notes.push(t('skill.ai.usage', { input: n(input), output: n(output) }));
  if (data.removed > 0) notes.push(t('skill.ai.cleaned', { n: n(data.removed) }));
  $('#skill-ai-usage').hidden = !notes.length;
  $('#skill-ai-usage').textContent = notes.join(' · ');
}

function renderTags() {
  const chips = skill.tags.map((tag) => {
    const chip = document.createElement('span');
    chip.className = 'skill-tag';
    chip.append(tag);
    const x = document.createElement('button');
    x.type = 'button';
    x.textContent = '×';
    x.title = x.ariaLabel = t('skill.removeTag', { tag });
    x.onclick = () => { skill.tags = skill.tags.filter((g) => g !== tag); renderTags(); deps.scheduleSave(skill); };
    chip.append(x);
    return chip;
  });
  $('#skill-tag-list').replaceChildren(...chips);
}

function addTag(raw) {
  if (!skill) return;
  const tag = raw.replace(/[\x00-\x1f\x7f]/g, '').trim().toLowerCase().slice(0, 40).trim();
  if (!tag || skill.tags.includes(tag) || skill.tags.length >= 30) return;
  skill.tags.push(tag);
  renderTags();
  deps.scheduleSave(skill);
}

function closeCompare() {
  $('#skill-view').classList.remove('comparing');
  $('#skill-diff').hidden = true;
}

async function loadVersions() {
  const doc = skill;
  const r = await deps.api('GET', `/${doc.id}/history`);
  if (skill !== doc) return;
  const items = r.ok ? await r.json() : [];
  $('#skill-no-versions').hidden = items.length > 0;
  $('#skill-version-list').replaceChildren(...items.map((v) => {
    const li = document.createElement('li');
    const info = document.createElement('div');
    const when = document.createElement('strong');
    when.textContent = v.label || fmtDateTime(new Date(v.saved));
    const small = document.createElement('small');
    small.textContent = (v.label ? `${fmtDateTime(new Date(v.saved))} · ` : '') + t('skill.chars', { n: v.nodes });
    info.append(when, small);
    const cmp = document.createElement('button');
    cmp.dataset.compare = v.version;
    cmp.textContent = t('skill.compare');
    const res = document.createElement('button');
    res.dataset.restore = v.version;
    res.textContent = t('common.restore');
    li.append(info, cmp, res);
    return li;
  }));
}

async function versionBody(v) {
  const doc = skill;
  const r = await deps.api('GET', `/${doc.id}/history/${v}`);
  const body = r.ok ? await r.json() : null;
  return skill === doc ? body : null;
}

function bind() {
  bound = true;
  const text = $('#skill-text');
  for (const b of document.querySelectorAll('.skill-modes button')) b.onclick = () => setMode(b.dataset.mode);
  text.addEventListener('input', () => {
    if (!skill) return;
    skill.content = text.value;
    drawLines();
    deps.scheduleSave(skill);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(renderPreview);
  });
  text.addEventListener('scroll', () => { $('#skill-lines').scrollTop = text.scrollTop; scrollTogether(text); });
  for (const pane of [$('#skill-diff'), $('.skill-page')]) pane.addEventListener('scroll', () => scrollTogether(pane));
  for (const ev of ['keydown', 'input']) text.addEventListener(ev, () => { typed = performance.now(); });
  // a click on the preview takes the editor to the source of that block
  $('#skill-preview').addEventListener('click', (e) => {
    const preview = e.currentTarget, k = [...preview.children].findIndex((b) => b.contains(e.target)), block = preview.children[k];
    if (!skill || !block || !text.clientHeight || !getSelection().isCollapsed) return;  // selecting text to copy is not a click
    const all = text.value.split('\n'), box = block.getBoundingClientRect();
    let end = starts[k + 1] ?? all.length;
    while (end > starts[k] + 1 && !all[end - 1].trim()) end--;  // without the blank lines after the block
    // inside a long block (list, code), the line at the height of the click
    const line = starts[k] + Math.floor(Math.min(.999, Math.max(0, (e.clientY - box.top) / box.height)) * (end - starts[k]));
    const pos = all.slice(0, line).join('\n').length + (line ? 1 : 0);
    text.setSelectionRange(pos, pos);
    placeLines();
    preview.querySelector(':scope > .editing')?.classList.remove('editing');
    block.classList.add('editing');
    const row = $('#skill-lines').children[line], y = row.offsetTop - text.scrollTop;
    if (y > 40 && y < text.clientHeight - 40) return;
    lead($('.skill-page'));  // this scroll must not pull the preview back
    text.scrollTop = row.offsetTop - text.clientHeight / 2;
  });
  document.addEventListener('selectionchange', () => { if (document.activeElement === text) { placeLines(); followCursor(); showInDiff(); } });
  new ResizeObserver(placeLines).observe(text);
  text.addEventListener('keydown', (e) => {
    if (!skill || e.key !== 'Tab' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    document.execCommand('insertText', false, '  ');  // keeps the field's native undo
  });
  document.addEventListener('keydown', (e) => {
    if (document.body.dataset.view === 'skill' && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      deps.flushSave();
    }
  });
  const input = $('#skill-tag-input');
  input.addEventListener('keydown', (e) => {
    if (!skill || e.isComposing || e.keyCode === 229) return;  // Enter that confirms an IME composition
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(input.value); input.value = ''; }
    else if (e.key === 'Backspace' && !input.value && skill.tags.length) { skill.tags.pop(); renderTags(); deps.scheduleSave(skill); }
  });
  input.addEventListener('blur', () => { addTag(input.value); input.value = ''; });
  $('#skill-ai-btn').onclick = openAssistant;
  $('#skill-ai-usage').onclick = (e) => { e.currentTarget.hidden = true; };
  $('#skill-ai-send').onclick = askAssistant;
  $('#skill-ai-cancel').onclick = () => $('#skill-ai').close();
  $('#skill-ai').addEventListener('close', () => { asking?.abort(); setAsking(null); });  // Esc and Cancel give up on the request
  $('#skill-ai-prompt').addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); askAssistant(); } });
  $('#skill-copy').onclick = async () => {
    if (!skill) return;
    try { await navigator.clipboard.writeText(skill.content); } catch {
      // no Clipboard API outside https/localhost: copies through a temporary field
      const tmp = Object.assign(document.createElement('textarea'), { value: skill.content });
      document.body.append(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }
    // said on the button: the status line is overwritten by the autosave
    const label = $('#skill-copy span');
    label.textContent = t('skill.copied');
    clearTimeout(copied);
    copied = setTimeout(() => { label.textContent = t('skill.copy'); }, 1500);
  };
  $('#skill-download').onclick = (e) => {
    if (!skill) { e.preventDefault(); return; }
    const a = e.currentTarget;
    URL.revokeObjectURL(a.href);  // the file of the previous click
    a.href = URL.createObjectURL(new Blob([skill.content], { type: 'text/markdown' }));
    a.download = `${skill.title.replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 60) || 'skill'}.md`;
  };
  $('#skill-save-version').onclick = async () => {
    if (!skill) return;
    const label = prompt(t('skill.versionLabelPrompt'))?.trim();
    if (label === undefined) return;
    const doc = skill;
    await deps.flushSave();
    if (skill !== doc) return;
    // on a conflict or write error the label would end up over another tab's text
    if (deps.isDirty() || [...label].length > 100) { deps.setStatus(t('skill.versionError'), true); return; }
    const r = await deps.api('POST', `/${skill.id}/history`, label ? { label } : {});
    if (skill !== doc) return;
    if (!r.ok) { deps.setStatus(t('skill.versionError'), true); return; }
    deps.setStatus(t('skill.versionSaved'));
    if (!$('#skill-versions').hidden) loadVersions();
  };
  $('#skill-versions-btn').onclick = async () => {
    const panel = $('#skill-versions');
    if (!skill) return;
    if (panel.hidden) await loadVersions();
    panel.hidden = !panel.hidden;
    $('#skill-versions-btn').classList.toggle('active', !panel.hidden);
  };
  $('#skill-close-compare').onclick = closeCompare;
  $('#skill-version-list').addEventListener('click', async (e) => {
    const v = e.target.closest('[data-compare], [data-restore]');
    if (!v || !skill) return;
    if (v.dataset.restore && !confirm(t('skill.restoreConfirm'))) return;
    const doc = skill;
    const old = await versionBody(v.dataset.compare ?? v.dataset.restore);
    if (!old || skill !== doc) return;
    if (v.dataset.restore) {
      // stores the current text in the history (ignoring the interval) before overwriting it
      await deps.flushSave();
      if (skill !== doc) return;
      const h = await deps.api('POST', `/${doc.id}/history`, {});
      if (!h.ok || skill !== doc) return;
      skill.content = old.content ?? '';
      skill.tags = old.tags ?? [];
      skill.title = old.title ?? skill.title;
      $('#title').textContent = skill.title;
      text.value = skill.content;
      drawLines();
      renderTags();
      renderPreview();
      closeCompare();
      deps.scheduleSave(skill);
      return;
    }
    const diff = diffLines(old.content ?? '', skill.content);
    const box = $('#skill-diff-lines');
    let line = 0;
    if (!diff) box.replaceChildren(Object.assign(document.createElement('p'), { textContent: t('skill.diffTooLarge'), className: 'skill-diff-msg' }));
    else box.replaceChildren(...diff.map((l) => {
      const row = document.createElement('div');
      row.className = `diff-line ${l.op}`;
      if (l.op !== 'del') row.dataset.line = line++;  // its line in the current text, for the synchronised scroll
      const gutter = document.createElement('span');
      gutter.textContent = { add: '+', del: '−', same: '' }[l.op];
      row.append(gutter, Object.assign(document.createElement('code'), { textContent: l.text || ' ' }));
      return row;
    }));
    $('#skill-view').classList.add('comparing');
    $('#skill-diff').hidden = false;
    scrollTogether(text);
  });
}

export async function openSkill(id) {
  const r = await deps.api('GET', `/${id}`);
  if (location.hash !== `#/skill/${id}`) return;  // the user already left while it was loading
  if (!r.ok) {
    if (r.status === 500) alert(t('map.openError'));
    location.hash = '#/';
    return;
  }
  const doc = await r.json();
  if (location.hash !== `#/skill/${id}`) return;
  doc.id = id;  // the URL wins: a body with a different id does not redirect the API calls
  if (doc.type !== 'skill') { location.hash = `#/${doc.type ?? 'map'}/${id}`; return; }
  if (!bound) bind();
  skill = doc;
  skill.tags ??= [];
  deps.resetSave();
  document.body.dataset.view = 'skill';
  deps.setStatus(t('status.saved'));
  $('#title').textContent = skill.title;
  const place = deps.loadPlace(id);
  let saved = null;
  try { saved = localStorage.getItem(MODE); } catch { /* same */ }
  const text = $('#skill-text');
  text.value = skill.content ?? '';
  closeCompare();
  $('#skill-versions').hidden = true;
  $('#skill-versions-btn').classList.remove('active');
  $('#skill-tag-input').value = '';
  renderTags();
  setMode([saved].find((m) => MODES.includes(m)) ?? 'split');
  text.scrollTop = Number.isFinite(place?.scroll) ? place.scroll : 0;
  if (Number.isFinite(place?.cursor)) text.setSelectionRange(place.cursor, place.cursor);
  drawLines();
  scrollTogether(text);  // the preview starts at the place where the editor was left
}

export function renameSkill(title) {
  if (!skill || !title || title === skill.title) return;
  skill.title = title;
  document.querySelector('#title').textContent = title;
  deps.scheduleSave(skill);
}
