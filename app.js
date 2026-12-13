'use strict';

const get = id => document.getElementById(id);
const techniqueSelect = get('technique');
const filter = get('filter');
const search = get('search');
const result = get('result');
const status = get('status');
const modes = document.querySelectorAll('[data-mode]');
const task = { id: 'task', label: 'Task', hint: 'What should the AI do?' };
const advancedFields = [
  { id: 'audience', label: 'Audience', hint: 'Who is the response for?', directive: 'Write for' },
  { id: 'details', label: 'Additional requirements', hint: 'Add any details the technique field does not cover.', directive: 'Also follow these requirements' },
  { id: 'checks', label: 'Success criteria', hint: 'How will you know the response is ready?', directive: 'Check the response against these criteria before finalizing' }
];
let mode = 'beginner';
let values = {};
let techniqueValues = {};
let revision = 0;
let fields = [];

function activeTechnique() {
  return catalog[Number(techniqueSelect.value)];
}

function valueOf(id) {
  return (id === 'method' ? techniqueValues[techniqueSelect.value] : values[id]) || '';
}

function updatePrompt() {
  revision++;
  status.textContent = '';
  const filled = fields.filter(field => valueOf(field.id).trim());
  result.value = filled.map(field => {
    const content = valueOf(field.id).trim();
    return field.id === 'task' ? content : field.directive + ':\n' + content;
  }).join('\n\n');
  const percent = Math.round(filled.length / fields.length * 100);
  get('score').value = percent + '%';
  get('progress').value = percent;
  const missing = fields.filter(field => !valueOf(field.id).trim()).map(field => field.label.toLowerCase());
  get('score-help').textContent = missing.length
    ? filled.length + ' of ' + fields.length + ' fields filled. Add ' + missing.join(', ') + '.'
    : 'All ' + fields.length + ' fields are filled. This score measures field coverage.';
  get('copy').disabled = !result.value;
}

function renderFields() {
  const active = activeTechnique();
  get('purpose').textContent = active.purpose;
  fields = [task, { id: 'method', label: active.field, directive: active.directive, hint: active.hint }];
  if (mode === 'advanced') fields.push(...advancedFields);
  get('fields').replaceChildren(...fields.map(field => {
    const wrapper = document.createElement('div');
    wrapper.className = 'field';
    const label = document.createElement('label');
    label.htmlFor = field.id;
    label.textContent = field.label;
    if (field.id !== 'task') {
      const optional = document.createElement('span');
      optional.className = 'optional';
      optional.textContent = ' · Optional';
      label.append(optional);
    }
    const input = document.createElement('textarea');
    input.id = field.id;
    input.rows = field.id === 'audience' ? 2 : 3;
    input.placeholder = field.hint;
    input.value = valueOf(field.id);
    input.addEventListener('input', () => {
      if (field.id === 'method') techniqueValues[techniqueSelect.value] = input.value;
      else values[field.id] = input.value;
      updatePrompt();
    });
    wrapper.append(label, input);
    return wrapper;
  }));
  modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
  updatePrompt();
}

function loadExample(index, example) {
  techniqueSelect.value = String(index);
  values = { task: example[1] };
  techniqueValues = { [index]: example[2] };
  renderFields();
  get('task').focus({ preventScroll: true });
  get('generator').scrollIntoView({ block: 'start' });
  status.textContent = 'Example loaded.';
}

function renderExamples() {
  const query = search.value.trim().toLowerCase();
  const cards = [];
  catalog.forEach((technique, index) => {
    if (filter.value !== '' && Number(filter.value) !== index) return;
    technique.examples.forEach(example => {
      if (![technique.name, ...example].join(' ').toLowerCase().includes(query)) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'example';
      const title = document.createElement('strong');
      title.textContent = example[0];
      const badge = document.createElement('span');
      badge.textContent = technique.name;
      button.append(title, badge);
      button.addEventListener('click', () => loadExample(index, example));
      cards.push(button);
    });
  });
  get('example-count').textContent = cards.length + (cards.length === 1 ? ' example' : ' examples');
  if (cards.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No matching examples. Try another keyword or technique.';
    cards.push(empty);
  }
  get('examples').replaceChildren(...cards);
}

function addRow(id, title, ...cells) {
  const row = get(id).insertRow();
  const header = document.createElement('th');
  header.scope = 'row';
  header.textContent = title;
  row.append(header);
  cells.forEach(value => { row.insertCell().textContent = value; });
}

catalog.forEach((technique, index) => {
  techniqueSelect.add(new Option(technique.name, index));
  filter.add(new Option(technique.name, index));
  addRow('purpose-table', technique.name, technique.purpose, technique.when);
  addRow('usage-table', technique.name, technique.usage);
});
modes.forEach(button => button.addEventListener('click', () => {
  mode = button.dataset.mode;
  renderFields();
}));
techniqueSelect.addEventListener('change', renderFields);
search.addEventListener('input', renderExamples);
filter.addEventListener('change', renderExamples);
get('reset').addEventListener('click', () => {
  mode = 'beginner';
  techniqueSelect.selectedIndex = 0;
  values = {};
  techniqueValues = {};
  renderFields();
  status.textContent = 'Builder reset.';
});
get('copy').addEventListener('click', async () => {
  const currentRevision = revision;
  try {
    await navigator.clipboard.writeText(result.value);
    if (revision === currentRevision) status.textContent = 'Prompt copied.';
  } catch {
    if (revision !== currentRevision) return;
    result.focus();
    result.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Keep the text selected. */ }
    status.textContent = copied ? 'Prompt copied.' : 'Prompt selected. Use your device’s Copy command.';
  }
});

renderFields();
renderExamples();
