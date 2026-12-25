import './card.js';
const S = JSON.parse(document.getElementById('settings').textContent), $ = id => document.getElementById(id);
const t = text => S.texts[text] || text;
for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.textContent);
const make = (tag, props = {}, ...children) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
const id = location.pathname.split('/').pop(), motions = { '': 'None', fade: 'Fade in', rise: 'Rise', grow: 'Grow', sway: 'Sway', float: 'Float', spin: 'Turn round', beat: 'Beat' };
let design = { color: '#ffffff', layers: [] }, code = '', values = {}, version = 0, designer = false, at = -1, saved = '', past = [];

const say = text => { const open = document.querySelector('dialog[open] .problem'); $('error').textContent = open ? '' : text && t(text); if (open) open.textContent = text ? t(text) : ''; };
async function call(method, url, body) {
  const form = body instanceof FormData;
  let answer;
  try { answer = await fetch(url, { method, headers: form ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' }, body: form ? body : body && JSON.stringify(body) }); } catch { throw new Error('No connection, try again.'); }
  if (answer.status === 204) return null;
  const data = await answer.json().catch(() => ({}));
  if (!answer.ok) throw new Error(data.error || 'Something went wrong, try again.');
  return data;
}
const run = fn => async event => { try { say(''); await fn(event); } catch (error) { say(error.message); } finally { $('state').textContent = $('state').dataset.end || ''; $('state').dataset.end = ''; } };
const busy = text => { $('state').textContent = t(text); };
const clone = value => JSON.parse(JSON.stringify(value)), now = () => JSON.stringify([design, code]), clamp = (n, a, b) => Math.min(b, Math.max(a, n)), round = n => Math.round(n * 100) / 100;

// remember: call before a change, so Undo can go back.
let last = '', lastAt = 0;
function remember(what = '') {
  if (what && what === last && Date.now() - lastAt < 1200) { lastAt = Date.now(); return; }
  last = what; lastAt = Date.now(); past.push(now()); if (past.length > 100) past.shift();
}
$('undo').onclick = () => { if (past.length) { [design, code] = JSON.parse(past.pop()); last = ''; at = -1; draw(true); } };

function draw(panel) {
  let frame = document.querySelector('#desk iframe');
  $('card').hidden = !!code;
  if (code) {
    if (!frame) { frame = make('iframe', { title: t('Own code') }); frame.setAttribute('sandbox', 'allow-scripts'); $('card').after(frame); }
    const safe = make('i'), page = code.replace(/\{\{(\w+)\}\}/g, (all, name) => { if (values[name] == null) return all; safe.textContent = values[name]; return safe.innerHTML.replaceAll('"', '&#34;').replaceAll("'", '&#39;'); });
    if (frame.srcdoc !== page) frame.srcdoc = page;
  } else { frame?.remove(); $('card').setAttribute('still', ''); $('card').show(design, values); }
  if (at >= design.layers.length || code) at = -1;
  $('undo').disabled = !past.length; $('paper').value = design.color; $('all').hidden = !!code;
  $('add_text').disabled = $('files').disabled = !!code;
  if (document.activeElement !== $('code')) $('code').value = code;
  list(); place(); if (panel) piece();
}
const node = i => $('card').shadowRoot?.querySelector(`[data-i="${i}"]`);
function place() {
  const l = design.layers[at], e = l && node(at);
  $('frame').hidden = !l || l.fill;
  if (!l || l.fill) return;
  Object.assign($('frame').style, { left: l.x + '%', top: l.y + '%', width: l.w + '%', height: e.offsetHeight + 'px', transform: `rotate(${l.turn || 0}deg)` });
  if (!e.offsetHeight) e.querySelector('img,video')?.addEventListener(l.kind === 'video' ? 'loadedmetadata' : 'load', place, { once: true });
}
new ResizeObserver(place).observe($('desk'));
document.fonts?.ready.then(place);
const title = l => l.kind === 'text' ? l.text.replace(/\{(\w+)\}/g, (all, n) => values[n] ?? all).replace(/\s+/g, ' ').slice(0, 60) || t('Text') : l.url.startsWith(S.assets) ? l.url.slice(S.assets.length).split('.')[0] : t(l.kind === 'video' ? 'Video' : 'Picture');
function list() {
  $('pieces').replaceChildren(...design.layers.map((l, i) => make('li', {}, make('button', { type: 'button', className: i === at ? 'on' : '', ariaPressed: i === at, onclick: () => pick(i === at ? -1 : i) }, make('i', {}, l.kind === 'picture' ? make('img', { src: l.url, alt: '' }) : l.kind === 'video' ? '▶' : 'A'), title(l)))).reverse());
}
function pick(i) { at = i; list(); place(); piece(); }
function change(values, what, panel) { remember(what); Object.assign(design.layers[at], values); draw(panel); }

function piece() {
  const l = design.layers[at], box = $('piece');
  if (!l) return box.replaceChildren();
  const field = (text, input) => make('label', {}, make('span', { textContent: t(text) }), input);
  const range = (text, name, min, max, step, value) => field(text, make('input', { type: 'range', min, max, step, value: l[name] || value, oninput: e => change({ [name]: +e.target.value }, name) }));
  const pickOne = (text, name, options) => field(text, make('select', { onchange: e => { change({ [name]: e.target.value }); if (name === 'motion') { $('card').removeAttribute('still'); $('card').show(design, values); place(); } } }, ...options.map(([value, label]) => make('option', { value, textContent: t(label), selected: (l[name] || options[0][0]) === value }))));
  const button = (text, fn, props = {}) => make('button', { type: 'button', textContent: t(text), onclick: run(fn), ...props });
  const color = value => field('Color', make('input', { type: 'color', value: value || '#222222', oninput: e => change(l.kind === 'text' ? { color: e.target.value } : { url: l.url.split('?')[0] + '?c=' + e.target.value.slice(1) }, 'color') }));
  const art = l.kind === 'picture' && l.url.startsWith(S.assets), parts = [];
  if (l.kind === 'text') {
    const text = make('textarea', { value: l.text, rows: 3, maxLength: 2000, oninput: e => change({ text: e.target.value }, 'text') });
    parts.push(field('Text', text));
    if (Object.keys(values).length) parts.push(make('div', {}, make('p', { className: 'under', textContent: t('Fills in by itself:') }), make('div', { className: 'row' }, ...Object.keys(values).map(name => button(name, () => { text.setRangeText(`{${name}}`, text.selectionStart, text.selectionEnd, 'end'); change({ text: text.value }); text.focus(); })))));
    parts.push(make('div', { className: 'two' }, pickOne('Font', 'font', S.fonts.map(f => [f, f])), color(l.color)), range('Size', 'size', 1.5, 30, .1, 5), make('div', { className: 'row' }, ...[['left', 'Left'], ['center', 'Middle'], ['right', 'Right']].map(([align, text]) => button(text, () => change({ align }, '', true), { className: (l.align || 'center') === align ? 'on' : '' }))));
  } else {
    if (art) parts.push(color('#' + (l.url.split('?c=')[1] || 'c8321f')));
    parts.push(make('label', { className: 'line' }, make('span', { textContent: t('Covers the whole screen') }), make('input', { type: 'checkbox', checked: !!l.fill, onchange: e => change({ fill: e.target.checked }, '', true) })));
  }
  parts.push(range('See-through', 'clear', 0, 95, 5, 0), make('div', { className: 'two' }, pickOne('Motion', 'motion', Object.entries(motions)), field('Starts after seconds', make('input', { type: 'number', min: 0, max: 30, step: .1, value: l.delay || 0, oninput: e => change({ delay: clamp(+e.target.value || 0, 0, 30) }, 'delay') }))));
  const order = to => { remember(); const [l] = design.layers.splice(at, 1); at = clamp(to, 0, design.layers.length); design.layers.splice(at, 0, l); draw(true); };
  const row = make('div', { className: 'row' }, button('To the front', () => order(at + 1)), button('To the back', () => order(at - 1)), button('Copy', () => { remember(); design.layers.splice(at + 1, 0, { ...clone(l), x: clamp(l.x + 4, -100, 100), y: clamp(l.y + 3, -100, 100) }); at++; draw(true); }), button('Delete', drop));
  if (l.kind === 'picture' && !art) row.append(button('Take apart', apart, { title: t('Every layer of an SVG becomes a piece') }));
  if (designer && l.kind !== 'text' && !art) row.append(button('Put on the shelf', async () => { const name = prompt(t('Name of the part')); if (name) { await call('POST', `${S.api}/${id}/shelf`, { kind: l.kind, url: l.url, name, group: $('group').value }); $('state').dataset.end = t('It is on the shelf, only designers see it.'); } }));
  box.replaceChildren(...parts, row);
}
const drop = () => { remember(); design.layers.splice(at, 1); at = -1; draw(true); };
const add = (...layers) => { remember(); design.layers.push(...layers); at = design.layers.length - 1; draw(true); };

// Move, make bigger and turn with one finger or the mouse.
let hold = null;
const start = (event, kind) => { event.preventDefault(); const box = $('desk').getBoundingClientRect(), l = design.layers[at], f = $('frame').getBoundingClientRect(); hold = { kind, box, from: clone(l), x: event.clientX, y: event.clientY, cx: f.x + f.width / 2, cy: f.y + f.height / 2, moved: false }; $('desk').setPointerCapture(event.pointerId); };
$('card').addEventListener('pointerdown', event => {
  const hit = event.composedPath().find(e => e.dataset?.i != null);
  pick(hit ? +hit.dataset.i : -1);
  if (hit && !design.layers[at].fill) start(event, 'move');
});
$('size').addEventListener('pointerdown', event => start(event, 'size'));
$('turn').addEventListener('pointerdown', event => start(event, 'turn'));
$('desk').addEventListener('pointermove', event => {
  if (!hold) return;
  const { box, from, kind } = hold, dx = (event.clientX - hold.x) / box.width * 100, dy = (event.clientY - hold.y) / box.height * 100, l = design.layers[at];
  if (!hold.moved && Math.hypot(event.clientX - hold.x, event.clientY - hold.y) < 3) return;
  if (!hold.moved) { remember(); hold.moved = true; }
  if (kind === 'move') {
    l.x = round(clamp(from.x + dx, -100, 100)); l.y = round(clamp(from.y + dy, -100, 100));
    const middle = Math.abs(l.x + l.w / 2 - 50) < 1.2;
    if (middle) l.x = round(50 - l.w / 2);
    $('middle').hidden = !middle;
  } else if (kind === 'size') {
    const far = (x, y) => Math.hypot(x - hold.cx, y - hold.cy), k = far(event.clientX, event.clientY) / Math.max(1, far(hold.x, hold.y)), w = clamp(from.w * k, 3, 200);
    l.w = round(w); l.x = round(clamp(from.x - (w - from.w) / 2, -100, 100));
    if (l.kind === 'text') l.size = round(clamp((from.size || 5) * w / from.w, .5, 60));
  } else {
    let turn = Math.atan2(event.clientY - hold.cy, event.clientX - hold.cx) * 180 / Math.PI + 90;
    turn = ((turn + 180) % 360 + 360) % 360 - 180;
    l.turn = Math.abs(turn) < 3 ? 0 : Math.round(turn);
  }
  const e = node(at); e.style.setProperty('--x', l.x); e.style.setProperty('--y', l.y); e.style.setProperty('--w', l.w); e.style.setProperty('--r', (l.turn || 0) + 'deg'); e.style.setProperty('--s', l.size || 5);
  place();
});
const end = () => { $('middle').hidden = true; if (hold?.moved) draw(true); hold = null; };
$('desk').addEventListener('pointerup', end); $('desk').addEventListener('pointercancel', end);
addEventListener('keydown', event => {
  if (event.target.closest('input,textarea,select,dialog')) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') { event.preventDefault(); return $('undo').click(); }
  const l = design.layers[at], step = event.shiftKey ? 5 : 1, by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
  if (l && by && !l.fill) { event.preventDefault(); change({ x: clamp(l.x + by[0], -100, 100), y: clamp(l.y + by[1], -100, 100) }, 'keys'); }
  if (l && (event.key === 'Delete' || event.key === 'Backspace')) { event.preventDefault(); drop(); }
});

async function upload(file) {
  const body = new FormData();
  body.append('file', file);
  return call('POST', S.files + '?public=1', body);
}
const shape = url => new Promise(done => { const image = new Image(); image.onload = () => done(image.naturalWidth / image.naturalHeight); image.onerror = () => done(1); image.src = url; });
// A part that was saved with the whole Illustrator artboard keeps its place.
async function layer(kind, url) {
  if (kind === 'picture' && Math.abs(await shape(url) - 9 / 16) < .01) return { kind, url, x: 0, y: 0, w: 100 };
  return { kind, url, x: 25, y: 30, w: 50 };
}
const kindOf = file => file.type.startsWith('video/') ? 'video' : 'picture';
$('files').onchange = run(async event => {
  const files = [...event.target.files], layers = [];
  event.target.value = '';
  try { for (const [i, file] of files.entries()) { busy(`${i + 1} / ${files.length} ${file.name}`); const saved = await upload(file); layers.push(await layer(kindOf(saved), saved.url)); } }
  finally { if (layers.length) add(...layers); }
});
$('add_text').onclick = () => { add({ kind: 'text', text: t('Your text'), x: 10, y: 40, w: 80, size: 7, font: S.fonts[0], color: '#3a1319', align: 'center' }); $('piece').querySelector('textarea').select(); };
$('paper').oninput = event => { remember('paper'); design.color = event.target.value; draw(); };

// Every layer of an SVG becomes a piece of its own. The server has checked the file: it has no scripts.
async function apart() {
  const l = design.layers[at], answer = await fetch(l.url);
  if (!(answer.headers.get('Content-Type') || '').includes('svg')) throw new Error('This is not an SVG.');
  const svg = new DOMParser().parseFromString(await answer.text(), 'image/svg+xml').documentElement;
  const help = ['defs', 'style', 'clipPath', 'mask', 'linearGradient', 'radialGradient', 'pattern', 'filter', 'symbol', 'marker', 'title', 'desc', 'metadata'], shapes = e => [...e.children].filter(c => !help.includes(c.localName));
  if (!svg.hasAttribute('viewBox')) svg.setAttribute('viewBox', `0 0 ${parseFloat(svg.getAttribute('width')) || 100} ${parseFloat(svg.getAttribute('height')) || 100}`);
  const all = svg.getAttribute('viewBox').trim().split(/[\s,]+/).map(Number), way = [];
  let from = svg;
  while (shapes(from).length === 1 && shapes(from)[0].localName === 'g') { from = shapes(from)[0]; way.push(from); }
  const found = shapes(from);
  if (found.length < 2) throw new Error('This SVG has only one layer.');
  if (found.length + design.layers.length > 60) throw new Error('This SVG has too many layers, group them in Illustrator first.');
  // In a closed box, so the styles of the file do not change this page.
  const host = make('div'); Object.assign(host.style, { position: 'fixed', left: '-9999px', width: '900px' });
  const inside = host.attachShadow({ mode: 'open' }); inside.append(document.adoptNode(svg)); svg.setAttribute('width', 900); svg.removeAttribute('height'); document.body.append(host);
  const layers = [], high = l.w * all[3] / all[2] * 9 / 16;
  try {
    const zero = svg.getScreenCTM().inverse();
    for (const [i, e] of found.entries()) {
      busy(`${i + 1} / ${found.length}`);
      const box = e.getBBox(), m = zero.multiply(e.getScreenCTM()), points = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => new DOMPoint(box.x + a * box.width, box.y + b * box.height).matrixTransform(m)), edge = all[2] * .01;
      if (!box.width && !box.height) continue;
      const x = Math.max(all[0], Math.min(...points.map(p => p.x)) - edge), y = Math.max(all[1], Math.min(...points.map(p => p.y)) - edge), w = Math.min(all[0] + all[2], Math.max(...points.map(p => p.x)) + edge) - x, h = Math.min(all[1] + all[3], Math.max(...points.map(p => p.y)) + edge) - y;
      if (w <= 0 || h <= 0) continue;
      const out = svg.cloneNode(false); out.setAttribute('viewBox', [x, y, w, h].map(round).join(' ')); out.setAttribute('width', round(w)); out.setAttribute('height', round(h));
      for (const e of [svg, ...way]) out.append(...[...e.children].filter(c => help.includes(c.localName)).map(c => c.cloneNode(true)));
      let into = out;
      for (const g of way) { const copy = g.cloneNode(false); into.append(copy); into = copy; }
      into.append(e.cloneNode(true));
      const saved = await upload(new File([new XMLSerializer().serializeToString(out)], (e.id || 'layer-' + (i + 1)).slice(0, 80) + '.svg', { type: 'image/svg+xml' }));
      const { fill, ...rest } = l;
      layers.push({ ...rest, url: saved.url, x: round(l.x + (x - all[0]) / all[2] * l.w), y: round(l.y + (y - all[1]) / all[3] * high), w: round(clamp(w / all[2] * l.w, 1, 200)) });
    }
  } finally { host.remove(); }
  remember(); design.layers.splice(at, 1, ...layers); draw(true);
  $('state').dataset.end = `${layers.length} ${t('pieces, move them one by one.')}`;
}

// The shelf of the designer.
const levels = { off: 'Only designers', premium: 'Premium', free: 'Everybody' };
async function shelf() {
  const items = await call('GET', `${S.api}/${id}/shelf`), groups = new Map();
  for (const item of items) { const name = item.kind === 'template' ? t('Templates') : item.group || t('Parts'); groups.set(name, [...groups.get(name) || [], item]); }
  const order = [...groups].sort((a, b) => (b[0] === t('Templates')) - (a[0] === t('Templates')));
  order.push([t('Moving drawings'), S.art.map(name => ({ kind: 'picture', name: name.split('.')[0], url: S.assets + name, art: true }))]);
  $('items').replaceChildren(...order.flatMap(([name, items]) => [make('h2', { textContent: name }), make('ul', { className: 'shelf' }, ...items.map(tile))]));
}
function tile(item) {
  let look;
  if (item.kind === 'template') { look = make('nz-card'); if (item.card?.code || !item.card) look = make('span', { textContent: t('Own code') }); else look.show(item.card.design, values); }
  else look = item.kind === 'video' ? make('video', { src: item.url, muted: true, loop: true, autoplay: true, playsInline: true }) : make('img', { src: item.url, alt: '', loading: 'lazy' });
  const use = run(async () => {
    if (item.kind === 'template') {
      if (now() !== saved && !confirm(t('Changes that are not saved are lost. Go on?'))) return;
      take(await call('POST', `${S.api}/${id}/use/${item.id}`));
    } else {
      const wide = item.art && ['petals.svg', 'confetti.svg', 'frame.svg'].includes(item.url.split('/').pop());
      add(wide ? { kind: 'picture', url: item.url, x: 0, y: 0, w: 100, fill: item.name !== 'frame' } : await layer(item.kind, item.url));
    }
    $('shelf').close();
  });
  const li = make('li', {}, make('button', { type: 'button', className: 'pick' + (item.kind === 'template' ? ' card' : ''), ariaLabel: item.name, onclick: use }, look), make('b', { textContent: item.name, title: item.name }));
  if (designer && !item.art) {
    const send = change => run(async () => { Object.assign(item, change()); await call('PUT', `${S.api}/${id}/shelf/${item.id}`, item); await shelf(); });
    li.append(make('select', { ariaLabel: t('Who sees it'), onchange: e => send(() => ({ level: e.target.value }))() }, ...Object.entries(levels).map(([value, text]) => make('option', { value, textContent: t(text), selected: item.level === value }))),
      make('div', { className: 'row' }, make('button', { type: 'button', className: 'drop', textContent: t('Rename'), onclick: () => { const name = prompt(t('Name of the part'), item.name); if (name) send(() => ({ name }))(); } }), make('button', { type: 'button', className: 'drop', textContent: t('Delete'), onclick: run(async () => { if (confirm(`${t('Delete')} ${item.name}? ${t('Cards that use it stay as they are.')}`)) { await call('DELETE', `${S.api}/${id}/shelf/${item.id}`); await shelf(); } }) })));
  }
  return li;
}
$('open_shelf').onclick = () => { $('shelf').showModal(); say(''); run(shelf)(); };
$('parts').onchange = run(async event => {
  const files = [...event.target.files], problem = document.querySelector('#shelf .problem');
  event.target.value = '';
  try { for (const [i, file] of files.entries()) { problem.textContent = `${i + 1} / ${files.length} ${file.name}`; const saved = await upload(file); await call('POST', `${S.api}/${id}/shelf`, { kind: kindOf(saved), url: saved.url, name: file.name.replace(/\.\w+$/, '').slice(0, 100), group: $('group').value, level: $('level').value }); } problem.textContent = ''; }
  finally { await shelf(); }
});
$('keep').onclick = run(async () => {
  if (now() !== saved) throw new Error('Save the card first.');
  const name = prompt(t('Name of the template'));
  if (name) { await call('POST', `${S.api}/${id}/shelf`, { kind: 'template', name, level: $('level').value }); await shelf(); }
});
for (const button of document.querySelectorAll('.close')) button.onclick = () => button.closest('dialog').close();

$('older').onclick = () => { $('history').showModal(); say(''); run(async () => {
  const items = await call('GET', `${S.api}/${id}/versions`);
  $('versions').replaceChildren(...items.map(v => make('li', {}, make('span', { textContent: new Date(v.saved_at).toLocaleString(S.lang) }), make('button', { type: 'button', textContent: t('Open'), onclick: run(async () => { const old = await call('GET', `${S.api}/${id}/versions/${v.version}`); if (!designer && old.code !== code) throw new Error('Only the designer can change the code.'); remember(); design = old.design; code = old.code; at = -1; $('history').close(); draw(true); $('state').textContent = t('Press Save to keep this version.'); }) }))));
  if (!items.length) $('versions').append(make('li', { textContent: t('Not saved yet.') }));
})(); };
$('play').onclick = () => { pick(-1); if (!code) { $('card').removeAttribute('still'); $('card').show(design, values, true); } else { const frame = document.querySelector('#desk iframe'); frame.srcdoc = frame.srcdoc; } };
$('code').oninput = event => { remember('code'); code = event.target.value; draw(true); };
$('save').onclick = run(async () => { busy('Saving…'); const sent = now(), card = await call('PUT', `${S.api}/${id}`, { version, design, code }); version = card.version; saved = sent; $('state').dataset.end = t('Saved'); });
addEventListener('beforeunload', event => { if (now() !== saved) event.preventDefault(); });
function take(card) { ({ design, code, version } = card); past = []; at = -1; saved = now(); draw(true); }
await run(async () => {
  const data = await call('GET', `${S.api}/${id}`);
  values = data.values || {}; designer = data.designer; if (data.back) $('back').href = data.back;
  $('own').hidden = $('fill').hidden = !designer; $('names').textContent = Object.keys(values).map(name => `{{${name}}}`).join(' ');
  take(data.card);
})();
