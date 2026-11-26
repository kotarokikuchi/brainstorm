// The request to the LLM, shared by skills and boards: one dialog that shows the default LLM, takes a prompt and
// waits with a spinner. The caller says where the request goes and what to do with the answer.
import { t } from './i18n.js';
import { PROVIDERS } from './settings.js';

const $ = (s) => document.querySelector(s);
let asking = null;  // AbortController of the request in flight
let job = null;     // what the open request is for (see openAssistant)
let bound = false;

function setAsking(ctrl) {
  asking = ctrl;
  $('#ai-busy').hidden = !ctrl;
  $('#ai-prompt').disabled = !!ctrl;
  $('#ai-send').disabled = !!ctrl || !$('#ai').dataset.llm;
}

function fail(text) {
  $('#ai-error').textContent = text ?? '';
  $('#ai-error').hidden = !text;
}

function errorText(r, data) {
  if (!r) return t('ai.network');
  const known = { 'not-configured': t('ai.notConfigured'), 'no-model': t('ai.noModel', { settings: t('topbar.settingsLlm') }),
    refused: t('ai.refused'), truncated: t('ai.truncated'), network: t('ai.network'), busy: t('ai.busy'), 'no-drawing': t('ai.noDrawing') };
  return known[data?.error] ?? t('ai.error', { detail: data?.detail || data?.error || `HTTP ${r.status}` });
}

// job: {
//   placeholder, hint   texts of this kind of request
//   path                where the request is posted
//   body(prompt)        what is sent
//   valid(data)         the answer has what this kind of request expects
//   alive()             the document the request was made for is still the open one
//   start()             optional: the request is about to be sent
//   apply(data)         the answer arrived and the dialog is still open: changes that may fail or need a question;
//                       returns a text to show as an error, or nothing; may be async
//   done(data)          optional: after the dialog closed
// }
export async function openAssistant(next) {
  if (!bound) bind();
  job = next;
  const box = $('#ai'), line = $('#ai-llm span');
  box.dataset.llm = line.textContent = '';
  $('#ai-setup').hidden = true;
  $('#ai-prompt').placeholder = $('#ai-prompt').ariaLabel = job.placeholder;
  $('#ai-hint').textContent = job.hint;
  fail();
  setAsking(null);
  box.showModal();
  $('#ai-prompt').focus();
  const llm = await fetch('/api/llm').then((r) => r.json()).catch(() => null);
  if (!box.open || job !== next) return;
  // which LLM answers: the one marked as default in the settings, with its model
  box.dataset.llm = llm?.provider ?? '';
  line.textContent = !llm ? t('ai.network') : !llm.provider ? t('ai.notConfigured')
    : t('ai.using', { llm: [PROVIDERS[llm.provider] ?? t('settings.llm.custom'), llm.model].filter(Boolean).join(' · ') });
  $('#ai-setup').hidden = !llm || !!llm.provider;
  setAsking(asking);
}

// the document was closed: the request, if any, is given up
export function closeAssistant() { $('#ai').close(); }

async function ask() {
  const prompt = $('#ai-prompt').value.trim(), mine = job;
  if (!mine || !prompt || asking || !$('#ai').dataset.llm) return;
  const ctrl = new AbortController();
  const current = () => asking === ctrl && job === mine && mine.alive();  // not cancelled, same document
  setAsking(ctrl);
  fail();
  mine.start?.();
  let r = null, data = null;
  try {
    r = await fetch(mine.path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(mine.body(prompt)), signal: ctrl.signal });
    data = await r.json();
  } catch { /* no connection, or cancelled */ }
  if (!current()) return;  // cancelled meanwhile: the answer is dropped
  if (!r?.ok || !mine.valid(data)) { setAsking(null); fail(errorText(r, data)); return; }
  const problem = await mine.apply(data);
  if (!current()) return;
  setAsking(null);
  if (problem) { fail(problem); return; }
  $('#ai-prompt').value = '';
  $('#ai').close();
  mine.done?.(data);
}

// What the request cost and what the server took out of the answer, as short texts for the note beside the logo
export function costNotes(data) {
  const { input, output } = data.usage ?? {}, n = (v) => v.toLocaleString(document.documentElement.lang), notes = [];
  if (Number.isFinite(input) && Number.isFinite(output)) notes.push(t('ai.usage', { input: n(input), output: n(output) }));
  if (data.removed > 0) notes.push(t('ai.cleaned', { n: n(data.removed) }));
  return notes;
}

function bind() {
  bound = true;
  $('#ai-send').onclick = ask;
  $('#ai-cancel').onclick = () => $('#ai').close();
  $('#ai').addEventListener('close', () => { asking?.abort(); setAsking(null); });  // Esc and Cancel give up on the request
  $('#ai-prompt').addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ask(); } });
}
