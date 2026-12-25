import './card.js';
const S = JSON.parse(document.getElementById('settings').textContent), $ = id => document.getElementById(id);
const t = text => S.texts[text] || text;
const icons = {
  back: 'M15 5l-7 7 7 7', undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', redo: 'M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3', grid: 'M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16', play: 'M7 4.5v15l12-7.5z',
  ground: 'M4 4h16v16H4zM4 15l5-5 4 4 3-3 4 4', words: 'M5 7V5h14v2M12 5v14M9 19h6', photo: 'M3 7h4l2-2h6l2 2h4v12H3zM12 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z', art: 'M12 12c-3-4-2.500-7 0-9 2.500 2 3 5 0 9zM12 12c4-3 7-2.500 9 0-2 2.500-5 3-9 0zM12 12c3 4 2.500 7 0 9-2.500-2-3-5 0-9zM12 12c-4 3-7 2.500-9 0 2-2.500 5-3 9 0z', pieces: 'M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5', code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  edit: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', names: 'M8 4c-3 0-1 6-4 8 3 2 1 8 4 8M16 4c3 0 1 6 4 8-3 2-1 8-4 8', font: 'M4 19l5-14 5 14M5.800 14h6.400M15 19l3-8 3 8M16 16h4', color: 'M12 3c4 5 6 7.500 6 11a6 6 0 0 1-12 0c0-3.500 2-6 6-11z', size: 'M4 14v6h6M20 10V4h-6M4 20l7-7M20 4l-7 7', motion: 'M3 8h9M3 12h6M3 16h9M15 6l6 6-6 6', order: 'M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4', copy: 'M8 8h12v12H8zM16 8V4H4v12h4', drop: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5', change: 'M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4', sound: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', crop: 'M12 3v18M3 12h18M12 3l-2.500 2.500M12 3l2.500 2.500M12 21l-2.500-2.500M12 21l2.500-2.500M3 12l2.500-2.500M3 12l2.500 2.500M21 12l-2.500-2.500M21 12l-2.500 2.500', shape: 'M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z', plus: 'M12 5v14M5 12h14', apart: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
};
const icon = name => { const box = document.createElement('i'); box.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`; return box.firstChild; };
for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.textContent);
for (const e of document.querySelectorAll('[data-i]')) { e.append(icon(e.dataset.i)); e.ariaLabel = e.title = t(e.dataset.name); }
const make = (tag, props = {}, ...children) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
const id = location.pathname.split('/').pop(), motions = { '': 'None', fade: 'Fade in', rise: 'Rise', grow: 'Grow', sway: 'Sway', float: 'Float', spin: 'Turn round', beat: 'Beat' };
const shapes = { '': 'No frame', soft: 'Soft', circle: 'Circle', arch: 'Arch', leaf: 'Leaf', heart: 'Heart', diamond: 'Diamond' }, metals = { gold: 'Gold', shine: 'Moving gold' };
const colors = ['#ffffff', '#1c1c1c', '#6e1836', '#b3261c', '#c06a1f', '#0f5c46', '#1d4f91', '#e6b985', '#f3dfe5'];
const grounds = [['#ffffff'], ['#fbf3e4'], ['#6e1836'], ['#10233f'], ['#0f3d33'], ['#1c1c1c'], ['#c8962f', '', 'gold'], ['#8a5a12', '#f3d67c', 'moving'], ['#6e1836', '#d98b5f', 'moving'], ['#1c2a5a', '#8a5fbf', 'moving'], ['#f3b6c4', '#ffe9c9', 'moving'], ['#fff6ec', '#f3c4c4', 'fade'], ['#2a0d1c', '#8c2344', 'fade'], ['#0b1d3a', '#3d6aa8', 'fade'], ['#f8edd2', '#d9a35b', 'fade'], ['#3a0a1c', '#a8324f', 'glow'], ['#08152b', '#30598f', 'glow'], ['#e3c78d', '#fffaf0', 'glow']].map(([color, color2 = '', look = '']) => ({ color, color2, look }));
const looks = { '': 'One color', fade: 'Fade', glow: 'Glow', moving: 'Moving', gold: 'Gold' };
let pages = [{ color: '#ffffff', layers: [] }], p = 0, code = '', values = {}, version = 0, designer = false, at = -1, open = '', saved = '', past = [], next = [], typing = false, hold = null, song;
const cur = () => pages[p], whole = () => { const { color, color2, look, layers } = pages[0]; return { color, color2, look, layers, pages: pages.slice(1), song: song || undefined }; };

const say = text => { const open = document.querySelector('dialog[open] .problem'); $('error').textContent = open ? '' : text && t(text); if (open) open.textContent = text ? t(text) : ''; };
$('error').onclick = () => say('');
let quiet;
const busy = text => { clearTimeout(quiet); $('state').textContent = t(text); }, tell = text => { busy(text); quiet = setTimeout(() => { $('state').textContent = ''; }, 2500); };
async function call(method, url, body) {
  const form = body instanceof FormData;
  let answer;
  try { answer = await fetch(url, { method, headers: form ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' }, body: form ? body : body && JSON.stringify(body) }); } catch { throw new Error('No connection, try again.'); }
  if (answer.status === 204) return null;
  const data = await answer.json().catch(() => ({}));
  if (!answer.ok) throw new Error(data.error || 'Something went wrong, try again.');
  return data;
}
const run = fn => async event => { try { say(''); $('state').textContent = ''; await fn(event); } catch (error) { $('state').textContent = ''; say(error.message); } };
const clone = value => JSON.parse(JSON.stringify(value)), now = () => JSON.stringify([pages, code, song || null]), clamp = (n, a, b) => Math.min(b, Math.max(a, n)), round = n => Math.round(n * 100) / 100;

// remember: call before a change, so Undo can go back.
let last = '', lastAt = 0;
function remember(what = '') {
  next = [];
  if (what && what === last && Date.now() - lastAt < 1200) { lastAt = Date.now(); return; }
  last = what; lastAt = Date.now(); past.push(now()); if (past.length > 100) past.shift();
}
const go = (from, to) => { if (typing) return document.activeElement.blur(); if (!from.length) return; to.push(now()); [pages, code, song] = JSON.parse(from.pop()); last = ''; at = -1; open = ''; p = Math.min(p, pages.length - 1); draw(true); strip(true); };
$('undo').onclick = () => go(past, next); $('redo').onclick = () => go(next, past);

function ownCode(into) {
  const frame = into.querySelector('iframe') || make('iframe', { title: t('Own code') });
  if (!frame.isConnected) { frame.setAttribute('sandbox', 'allow-scripts'); into.append(frame); }
  const safe = make('i'), page = code.replace(/\{\{(\w+)\}\}/g, (all, name) => { if (values[name] == null) return all; safe.textContent = values[name]; return safe.innerHTML.replaceAll('"', '&#34;').replaceAll("'", '&#39;'); });
  if (frame.srcdoc !== page) frame.srcdoc = page;
}
function draw(panel) {
  $('card').hidden = !!code; $('strip').hidden = !!code;
  if (code) { ownCode($('desk')); at = -1; } else { $('desk').querySelector('iframe')?.remove(); $('card').show(cur(), values); }
  if (at >= cur().layers.length) at = -1;
  $('undo').disabled = !past.length; $('redo').disabled = !next.length;
  place(); if (panel) tools(); strip();
}
const node = i => $('card').shadowRoot?.querySelector(`[data-i="${i}"]`);
const paint = (e, l) => { for (const [name, value] of [['--x', l.x], ['--y', l.y], ['--w', l.w], ['--r', (l.turn || 0) + 'deg'], ['--s', l.size || 5], ['--a', l.aim || 0], ['--b', l.aim_y ?? l.aim ?? 0], ['--z', l.zoom || 1]]) e.style.setProperty(name, value); };
function place() {
  const l = cur().layers[at], e = l && node(at);
  $('frame').hidden = !e || l.fill;
  $('mini').hidden = $('frame').hidden || typing || !!hold;
  if ($('frame').hidden) return;
  $('frame').className = (typing ? 'typing ' : '') + (l.kind === 'text' ? 'words' : '') + (open === 'crop' ? ' crop' : '');
  Object.assign($('frame').style, { left: l.x + '%', top: l.y + '%', width: l.w + '%', height: e.offsetHeight + 'px', transform: `rotate(${l.turn || 0}deg)` });
  if (!e.offsetHeight) e.querySelector('img,video')?.addEventListener(l.kind === 'video' ? 'loadedmetadata' : 'load', place, { once: true });
  if ($('mini').hidden) return;
  // The small bar stands above the piece, or below it when there is no room.
  const f = $('frame').getBoundingClientRect(), d = $('desk').getBoundingClientRect(), s = $('stage').getBoundingClientRect(), half = $('mini').offsetWidth / 2 + 4;
  const top = f.top - 56 > s.top ? f.top - 56 : f.bottom + 98 < s.bottom ? f.bottom + 46 : s.top + 6;
  Object.assign($('mini').style, { top: top - d.top + 'px', left: clamp(f.left + f.width / 2, s.left + half, s.right - half) - d.left + 'px' });
}
new ResizeObserver(place).observe($('desk'));
document.fonts?.ready.then(place);
function pick(i) { if (i !== at) { at = i; open = ''; } place(); tools(); }
function change(values, what, panel) { remember(what); Object.assign(cur().layers[at], values); draw(panel); }

// Pages: the guest scrolls down to the next one.
let later;
function strip(all) {
  clearTimeout(later);
  later = setTimeout(() => {
    const box = $('strip');
    if (all || box.childElementCount !== pages.length + 1) box.replaceChildren(...pages.map((page, i) => { const look = make('nz-card'); look.setAttribute('stop', ''); return make('button', { type: 'button', ariaLabel: `${t('Page')} ${i + 1}`, onclick: () => turnTo(i) }, look); }), make('button', { type: 'button', id: 'add_page', ariaLabel: t('+ Page'), title: t('+ Page'), onclick: () => addPage({ ...clone(cur()), layers: [] }) }, icon('plus')));
    pages.forEach((page, i) => { const b = box.children[i]; b.className = i === p ? 'on' : ''; b.ariaCurrent = i === p ? 'page' : null; if (all || i === p || !b.firstChild.shadowRoot) b.firstChild.show(page, values); });
  }, all ? 0 : 250);
}
function turnTo(i) { if (i === p) { at = -1; open = open === 'page' ? '' : 'page'; place(); return tools(); } p = i; at = -1; open = ''; draw(true); strip(true); $('strip').children[i]?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
function addPage(page) { if (pages.length > 9) return say('10 pages at most.'); remember(); pages.splice(p + 1, 0, page); p++; at = -1; open = ''; draw(true); strip(true); }

// The tools under the card, and the sheet that a tool opens.
const blank = S.assets + 'photo.svg', drawn = l => l.kind === 'picture' && l.url.startsWith(S.assets) && l.url !== blank, framed = l => l.kind !== 'text' && !drawn(l) && !!(l.shape || l.fill);
const show = name => { open = open === name ? '' : name; tools(); place(); };
function tools() {
  const l = cur().layers[at], art = l && drawn(l), empty = l?.url === blank;
  const list = code ? [['code', 'Own code']] : !l ? [['ground', 'Background'], ['words', 'Text', addText], ['photo', 'Photo'], ['art', 'Art', openShelf], ['sound', 'Music', openMusic], ['pieces', 'Layers'], designer && ['code', 'Own code']]
    : l.kind === 'text' ? [['edit', 'Edit', () => edit()], Object.keys(values).length && ['names', 'Names'], ['font', 'Font'], ['color', 'Color'], ['size', 'Size'], ['motion', 'Motion'], ['order', 'Position'], ['copy', 'Copy', copy], ['drop', 'Delete', drop]]
      : [!art && [empty ? 'photo' : 'change', empty ? 'Add photo' : 'Change', () => ask('change')], !empty && framed(l) && ['crop', 'Crop'], art && ['color', 'Color'], !art && ['shape', 'Frame'], ['size', 'Size'], ['motion', 'Motion'], ['order', 'Position'], l.kind === 'picture' && !art && !empty && ['apart', 'Ungroup', run(apart)], ['copy', 'Copy', copy], ['drop', 'Delete', drop]];
  if (!sheets[open]) open = '';
  const from = $('tools').dataset.at === String(at) ? $('tools').scrollLeft : 0;
  $('tools').replaceChildren(...list.filter(Boolean).map(([name, text, act]) => make('button', { type: 'button', className: name === open ? 'on' : name === 'drop' ? 'drop' : '', onclick: act || (() => show(name)) }, icon(name), t(text))));
  $('tools').dataset.at = at; $('tools').scrollLeft = from;
  const quick = !l || l.fill ? [] : [l.kind === 'text' ? ['edit', 'Edit', () => edit()] : empty ? ['photo', 'Add photo', () => ask('change')] : framed(l) && ['crop', 'Crop', () => show('crop')], ['copy', 'Copy', copy], ['drop', 'Delete', drop]].filter(Boolean);
  $('mini').replaceChildren(...quick.map(([name, text, onclick]) => make('button', { type: 'button', className: 'icon', ariaLabel: t(text), title: t(text), onclick }, icon(name))));
  $('park').append(library);
  $('sheet').hidden = !open;
  if (open) { $('sheet_title').textContent = t({ page: 'Page', ground: 'Background', photo: 'Photo', art: 'Art', crop: 'Crop', sound: 'Music', pieces: 'Layers', code: 'Own code', names: 'Names', font: 'Font', color: 'Color', size: 'Size', motion: 'Motion', order: 'Position', shape: 'Frame' }[open]); $('inside').replaceChildren(...sheets[open](l).filter(Boolean)); }
}
$('done').onclick = () => { open = ''; tools(); place(); };
const button = (text, onclick, on) => make('button', { type: 'button', textContent: t(text), onclick, className: on ? 'on' : '' });
const field = (text, input) => make('label', {}, make('span', { textContent: t(text) }), input);
const slide = (text, min, max, step, value, fn) => field(text, make('input', { type: 'range', min, max, step, value, oninput: e => fn(+e.target.value) }));
const row = (...children) => make('div', { className: 'row' }, ...children.filter(Boolean));
const swatches = (now, fn, metal) => make('div', { className: 'colors' }, ...metal ? Object.entries(metals).map(([look, text]) => make('button', { type: 'button', className: `color metal ${look === 'shine' ? 'move' : ''} ${now === look ? 'on' : ''}`, ariaLabel: t(text), title: t(text), onclick: () => fn(look) })) : [], ...colors.map(c => { const b = make('button', { type: 'button', className: 'color' + (now === c ? ' on' : ''), ariaLabel: c, onclick: () => fn(c) }); b.style.setProperty('--k', c); return b; }), make('input', { type: 'color', ariaLabel: t('Own color'), title: t('Own color'), value: /^#/.test(now) ? now : '#e6b985', oninput: e => fn(e.target.value, true) }));
const small = (design, mark = 'stop') => { const look = make('nz-card'); look.setAttribute(mark, ''); look.show(design, values); return look; };
const again = () => { $('card').toggleAttribute('still', false); $('card').show(cur(), values); place(); clearTimeout(again.end); again.end = setTimeout(() => $('card').setAttribute('still', ''), 2500); };
const photoBack = () => cur().layers.findIndex(l => l.fill && !l.url.startsWith(S.assets));
const sheets = {
  page: () => [row(button('+ Page', () => addPage({ ...clone(cur()), layers: [] })), button('Duplicate page', () => addPage(clone(cur()))), p > 0 && button('Move up', () => movePage(-1)), p < pages.length - 1 && button('Move down', () => movePage(1)), pages.length > 1 && button('Delete page', () => { remember(); pages.splice(p, 1); p = Math.max(0, p - 1); open = ''; draw(true); strip(true); })), make('p', { className: 'under', textContent: t('Guests scroll down from page to page.') })],
  ground: () => {
    const g = cur(), set = (values, what, panel = true) => { remember(what); Object.assign(g, values); draw(panel); }, i = photoBack(), l = g.layers[i];
    return [row(make('button', { type: 'button', onclick: () => ask('fill'), textContent: t(l ? 'Change photo' : '+ Background photo') }), l && button('Crop', () => { at = i; open = 'crop'; place(); tools(); }), l && button('Remove photo', () => { remember(); g.layers.splice(i, 1); draw(true); }),
      pages.length > 1 && button('Apply to all pages', () => {
        remember();
        for (const page of pages) if (page !== g) {
          Object.assign(page, { color: g.color, color2: g.color2, look: g.look });
          if (l) { page.layers = page.layers.filter(o => !o.fill || o.url.startsWith(S.assets)); page.layers.unshift(clone(l)); }
        }
        draw(true); strip(true); tell('Done');
      })),
      l && slide('Transparency', 0, 95, 5, l.clear || 0, clear => { remember('clear'); l.clear = clear; draw(); }),
      make('div', { className: 'scroll' }, ...grounds.map(c => make('button', { type: 'button', className: 'ground' + (c.color === g.color && c.look === (g.look || '') && c.color2 === (g.color2 || '') ? ' on' : ''), ariaLabel: `${t(looks[c.look])} ${c.color}`, onclick: () => set(c) }, small({ ...c, layers: [] })))),
      make('div', { className: 'scroll' }, (g.look || '') !== 'gold' && make('input', { type: 'color', value: g.color, ariaLabel: t('Color'), oninput: e => set({ color: e.target.value }, 'c1', false) }), g.look ? make('input', { type: 'color', value: g.color2 || g.color, ariaLabel: t('Second color'), oninput: e => set({ color2: e.target.value }, 'c2', false) }) : '', ...Object.entries(looks).map(([look, text]) => button(text, () => set({ look, color2: g.color2 || '#d98b5f' }), (g.look || '') === look)))];
  },
  photo: () => { const list = make('ul', { className: 'shelf' }); photos().then(files => { list.replaceChildren(...files.map(photoTile)); $('mine')?.toggleAttribute('hidden', !files.length); }, () => {});
    return [make('div', { className: 'scroll' }, ...Object.entries(shapes).map(([shape, text]) => dragged(make('button', { type: 'button', className: 'shape', onclick: () => addFrame(shape) }, frameOf(shape, 'gold'), t(text)), { frame: shape }))), make('p', { className: 'under', textContent: t('Pick a frame, or drop pictures and videos on the card.') }), make('h3', { id: 'mine', textContent: t('Your photos'), hidden: true }), list]; },
  art: () => [library],
  sound: () => [
    song ? [make('b', { textContent: song.name || t('Music') }), make('audio', { src: song.url, controls: true, loop: true }), row(button('Change song', () => ask('')), button('Remove song', () => { remember(); song = null; draw(true); }))] : [make('p', { className: 'under', textContent: t('Starts after the first tap of the guest.') }), row(button('+ Upload MP3', () => ask('')))],
    songs?.length && make('h3', { textContent: t('Your songs') }), songs?.length && row(...songs.map(f => button(f.name, () => { remember(); song = { url: f.url, name: f.name }; draw(true); }, song?.url === f.url))),
    make('h3', { textContent: t('Free songs to download') }), row(...Object.entries(freeSongs).map(([name, href]) => make('a', { className: 'button', href, target: '_blank', rel: 'noopener', textContent: name }))),
    make('p', { className: 'under', textContent: t('A famous song needs the permission of its owner.') }),
  ].flat(),
  crop: l => [make('p', { className: 'under', textContent: t('Drag to move, pinch to zoom.') }), slide('Zoom', 1, 5, .05, l.zoom || 1, zoom => change({ zoom }, 'zoom'))],
  pieces: () => [make('ol', { id: 'pieces' }, ...cur().layers.map((l, i) => make('li', {}, make('button', { type: 'button', onclick: () => pick(i) }, make('i', {}, l.kind === 'picture' ? make('img', { src: l.url, alt: '' }) : l.kind === 'video' ? '▶' : 'A'), make('b', { textContent: title(l) })))).reverse()), row(button('Earlier versions', older))],
  code: () => [make('p', { className: 'under', textContent: t('HTML, CSS and JavaScript. It runs in a closed frame and is shown instead of the pieces.') }), make('p', { className: 'under', id: 'names', textContent: Object.keys(values).map(name => `{{${name}}}`).join(' ') }), make('textarea', { id: 'code', rows: 12, spellcheck: false, ariaLabel: t('Own code'), value: code, oninput: e => { const was = !!code; remember('code'); code = e.target.value; draw(); if (was !== !!code) { open = 'code'; } } })],
  names: l => [row(...Object.keys(values).map(name => button(values[name].replace(/\s+/g, ' ').slice(0, 28) || name, () => change({ text: `${l.text}${/\S$/.test(l.text) ? ' ' : ''}{${name}}` }, '', true)))), make('p', { className: 'under', textContent: t('Every guest sees the own name here.') })],
  font: l => [row(...S.fonts.map(f => { const b = button(f, () => change({ font: f }, '', true), (l.font || S.fonts[0]) === f); b.style.fontFamily = /^(serif|sans-serif|system-ui|cursive)$/.test(f) ? f : `"${f}"`; return b; })), row(...[['left', 'Left'], ['center', 'Middle'], ['right', 'Right']].map(([align, text]) => button(text, () => change({ align }, '', true), (l.align || 'center') === align)))],
  color: l => l.kind === 'text' ? [swatches(l.look || l.color || '#222222', (c, own) => change(metals[c] ? { look: c } : { look: '', color: c }, 'color', !own), true)] : [swatches(metals[l.url.split('?c=')[1]] ? l.url.split('?c=')[1] : '#' + (l.url.split('?c=')[1] || 'c8321f'), (c, own) => change({ url: l.url.split('?')[0] + '?c=' + c.replace('#', '') }, 'color', !own), true)],
  size: l => [l.kind === 'video' && make('label', { className: 'line' }, make('span', { textContent: t('Video sound') }), make('input', { type: 'checkbox', checked: !!l.loud, onchange: e => change({ loud: e.target.checked }, '', true) })), l.kind === 'text' && slide('Letters', 1.5, 30, .1, l.size || 5, size => change({ size }, 'size')), !l.fill && slide(l.kind === 'text' ? 'Text width' : 'Size', 3, l.kind === 'text' ? 100 : 160, .5, l.w, w => change({ w, x: round(clamp(l.x + (l.w - w) / 2, -100, 100)) }, 'w')), !l.fill && slide('Turn', -180, 180, 1, l.turn || 0, turn => change({ turn }, 'turn')), slide('Transparency', 0, 95, 5, l.clear || 0, clear => change({ clear }, 'clear'))],
  motion: l => [row(...Object.entries(motions).map(([motion, text]) => button(text, () => { change({ motion }, '', true); again(); }, (l.motion || '') === motion))), slide('Delay in seconds', 0, 10, .1, l.delay || 0, delay => change({ delay }, 'delay'))],
  order: l => { const top = cur().layers.length - 1, to = i => () => { remember(); const [l] = cur().layers.splice(at, 1); at = clamp(i, 0, top); cur().layers.splice(at, 0, l); draw(true); }, high = () => node(at).offsetHeight / $('desk').offsetHeight * 100;
    return [row(button('To front', to(top)), button('Forward', to(at + 1)), button('Backward', to(at - 1)), button('To back', to(0))), !l.fill && row(button('Center across', () => change({ x: round(50 - l.w / 2) }, '', true)), button('Center down', () => change({ y: round(50 - high() / 2) }, '', true)))]; },
  shape: l => [make('label', { className: 'line' }, make('span', { textContent: t('Full page') }), make('input', { type: 'checkbox', checked: !!l.fill, onchange: e => change({ fill: e.target.checked }, '', true) })),
    !l.fill && make('div', { className: 'scroll' }, ...Object.entries(shapes).map(([shape, text]) => make('button', { type: 'button', className: 'shape' + ((l.shape || '') === shape ? ' on' : ''), onclick: () => change({ shape }, '', true) }, frameOf(shape, l.look, l.color), t(text)))),
    !l.fill && l.shape && row(button('No border', () => change({ look: '', color: '' }, '', true), !l.look && !l.color)), !l.fill && l.shape && swatches(l.look || l.color || '', (c, own) => change(metals[c] ? { look: c } : { look: '', color: c }, 'color', !own), true)],
};
const library = $('library'), freeSongs = { 'Pixabay': 'https://pixabay.com/music/', 'Openverse': 'https://openverse.org/search/audio?license=cc0', 'Free Music Archive': 'https://freemusicarchive.org/' };
const frameOf = (shape, look, color) => small({ color: '#ffffff', layers: [{ kind: 'picture', url: blank, x: -13, y: ['circle', 'heart', 'diamond'].includes(shape) ? 14.6 : 3, w: 126, shape, look, color }] });
const movePage = by => { remember(); const [page] = pages.splice(p, 1); p += by; pages.splice(p, 0, page); draw(true); strip(true); };
const title = l => l.kind === 'text' ? l.text.replace(/\{(\w+)\}/g, (all, n) => values[n] ?? all).replace(/\s+/g, ' ').slice(0, 60) || t('Text') : l.url === blank ? t('Empty frame') : l.url.startsWith(S.assets) ? t(label(l.url.slice(S.assets.length))) : t(l.kind === 'video' ? 'Video' : 'Photo');
const label = file => { const name = file.split('.')[0].replaceAll('-', ' '); return name[0].toUpperCase() + name.slice(1); };
function drop() { remember(); cur().layers.splice(at, 1); at = -1; open = ''; draw(true); }
function copy() { const l = cur().layers[at]; remember(); cur().layers.splice(at + 1, 0, { ...clone(l), x: clamp(l.x + 4, -100, 100), y: clamp(l.y + 3, -100, 100) }); at++; draw(true); }
const add = (...layers) => { if (cur().layers.length + layers.length > 60) throw new Error('60 pieces at most on one page.'); remember(); cur().layers.push(...layers); at = cur().layers.length - 1; open = ''; draw(true); };

// Text is written on the card itself.
const free = () => {
  const taken = cur().layers.flatMap((l, i) => wide(i) || l.kind !== 'text' && l.w >= 85 ? [] : [[l.y, l.y + node(i).offsetHeight / $('desk').offsetHeight * 100]]);
  const crowd = y => taken.reduce((sum, [from, to]) => sum + Math.max(0, Math.min(to, y + 9) - Math.max(from, y - 1)), 0);
  return [40, 50, 30, 60, 20, 45, 55, 35, 65, 25, 70, 80, 12, 86].sort((a, b) => crowd(a) - crowd(b))[0];
};
const addText = () => { add({ kind: 'text', text: t('Your text'), x: 10, y: free(), w: 80, size: 7, font: S.fonts[0], color: light() ? '#1c1c1c' : '#ffffff', align: 'center' }); edit(true); };
const light = () => { const n = parseInt(cur().color.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 140; };
function edit(all) {
  const l = cur().layers[at], e = node(at).querySelector('.t'), before = now();
  typing = true; open = ''; tools(); place();
  e.textContent = l.text; e.classList.remove('gold', 'shine'); e.contentEditable = 'true';
  try { e.contentEditable = 'plaintext-only'; } catch {}
  e.focus();
  const range = document.createRange(), select = e.getRootNode().getSelection?.() || getSelection();
  range.selectNodeContents(e); if (!all) range.collapse(false); select.removeAllRanges(); select.addRange(range);
  e.oninput = () => { l.text = e.innerText.replace(/\n$/, '').slice(0, 2000); place(); };
  e.onkeydown = event => { event.stopPropagation(); if (event.key === 'Escape') e.blur(); };
  e.onblur = () => {
    e.onblur = null; typing = false;
    if (now() !== before) { next = []; past.push(before); last = ''; }
    if (!l.text.trim()) { cur().layers.splice(cur().layers.indexOf(l), 1); at = -1; draw(true); } else draw();
  };
}

// One finger moves, two fingers resize and turn; the round handles do the same for a mouse.
const fingers = new Map();
const wide = i => { const l = cur().layers[i]; return l.fill || l.kind !== 'text' && l.w >= 85 && node(i).offsetHeight > $('desk').offsetHeight * .7; };
const under = event => [...new Set($('card').shadowRoot.elementsFromPoint(event.clientX, event.clientY).map(e => e.closest('[data-i]')).filter(Boolean).map(e => +e.dataset.i))];
function start(event, kind, more) {
  const l = cur().layers[at], f = $('frame').getBoundingClientRect(), desk = $('desk'), lines = { x: [0, 5, 50, 95, 100], y: [0, 5 * 9 / 16, 50, 100 - 5 * 9 / 16, 100] };
  if (kind === 'move') cur().layers.forEach((o, i) => { if (i !== at && !o.fill) { const h = node(i).offsetHeight / desk.offsetHeight * 100; lines.x.push(o.x, o.x + o.w / 2, o.x + o.w); lines.y.push(o.y, o.y + h / 2, o.y + h); } });
  hold = { kind, lines, box: desk.getBoundingClientRect(), from: clone(l), x: event.clientX, y: event.clientY, cx: f.x + f.width / 2, cy: f.y + f.height / 2, h: node(at).offsetHeight / desk.offsetHeight * 100, moved: false, ...more };
}
$('stage').addEventListener('pointerdown', event => {
  if (code || event.target.closest('#mini') || typing && event.composedPath().some(e => e.isContentEditable)) return;
  if (typing) return $('card').shadowRoot.activeElement?.blur();
  event.preventDefault(); $('stage').setPointerCapture(event.pointerId); fingers.set(event.pointerId, event);
  if (fingers.size === 2 && cur().layers[at] && (open === 'crop' || !cur().layers[at].fill)) { const [a, b] = fingers.values(); const was = hold?.moved; start(event, 'pinch', { far: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), angle: Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX), moved: was }); return; }
  if (fingers.size > 1) return;
  const h = event.target.dataset?.h;
  if (h) return start(event, h === 'turn' ? 'turn' : h.length > 1 ? 'size' : 'side', { sx: h.includes('e') ? 1 : -1, sy: h.includes('s') ? 1 : -1 });
  const hits = under(event), before = at;
  if (open === 'crop') return hits.includes(at) ? start(event, 'crop') : pick(-1);
  const best = hits.includes(at) && !cur().layers[at].fill ? at : hits.find(i => !wide(i)) ?? (at < 0 ? hits.find(i => !cur().layers[i].fill) : undefined);
  if (best === undefined) return pick(-1);
  if (best !== at) pick(best);
  start(event, 'move', { tap: best === before, other: hits.find(i => i !== best && !wide(i)) });
});
$('stage').addEventListener('pointermove', event => {
  if (fingers.has(event.pointerId)) fingers.set(event.pointerId, event);
  if (!hold) return;
  const { box, from, kind } = hold, l = cur().layers[at];
  if (!hold.moved && kind !== 'pinch' && Math.hypot(event.clientX - hold.x, event.clientY - hold.y) < 5) return;
  if (!hold.moved) { remember(); hold.moved = true; }
  const dx = event.clientX - hold.x, dy = event.clientY - hold.y, angle = (from.turn || 0) * Math.PI / 180, cos = Math.cos(angle), sin = Math.sin(angle);
  const grow = (k, turn) => { const w = clamp(from.w * k, 3, 200); l.w = round(w); l.x = round(clamp(from.x - (w - from.w) / 2, -100, 100)); l.y = round(clamp(from.y - hold.h * (w / from.w - 1) / 2, -100, 100)); if (l.kind === 'text') l.size = round(clamp((from.size || 5) * w / from.w, .5, 60)); if (turn !== undefined) l.turn = straight(turn); };
  const straight = turn => { turn = ((turn + 180) % 360 + 360) % 360 - 180; const near = Math.round(turn / 45) * 45; return Math.abs(turn - near) < 4 ? near : Math.round(turn); };
  if (kind === 'move') {
    $('lines').hidden = false;
    l.x = from.x + (event.clientX - hold.x) / box.width * 100; l.y = from.y + (event.clientY - hold.y) / box.height * 100;
    for (const [axis, size, near, step, mark, side] of [['x', l.w, 1.3, 5, $('gx'), 'left'], ['y', hold.h, .8, 5 * 9 / 16, $('gy'), 'top']]) {
      let best = near, line;
      for (const to of hold.lines[axis]) for (const part of [0, size / 2, size]) { const off = to - l[axis] - part; if (Math.abs(off) < Math.abs(best)) { best = off; line = to; } }
      if (line !== undefined) l[axis] += best; else if (snapping) l[axis] = Math.round(l[axis] / step) * step;
      mark.hidden = line === undefined; if (line !== undefined) mark.style[side] = line + '%';
      l[axis] = round(clamp(l[axis], -100, 100));
    }
  } else if (kind === 'pinch') {
    const [a, b] = fingers.values(); if (!b) return;
    const k = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / Math.max(1, hold.far);
    if (open === 'crop') l.zoom = round(clamp((from.zoom || 1) * k, 1, 5));
    else grow(k, (from.turn || 0) + (Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX) - hold.angle) * 180 / Math.PI);
  } else if (kind === 'size') {
    // The corner on the other side stays where it is.
    const w = from.w * box.width / 100, high = hold.h * box.height / 100, vx = (hold.sx * w * cos - hold.sy * high * sin) / 2, vy = (hold.sx * w * sin + hold.sy * high * cos) / 2;
    grow(1 + (dx * vx + dy * vy) / (2 * (vx * vx + vy * vy)));
    const k = l.w / from.w - 1;
    l.x = round(clamp(l.x + vx * k / box.width * 100, -100, 100)); l.y = round(clamp(l.y + vy * k / box.height * 100, -100, 100));
  } else if (kind === 'side') {
    l.w = round(clamp(from.w + hold.sx * (dx * cos + dy * sin) / box.width * 100, 8, 200));
    const more = (l.w - from.w) / 2, way = more * box.width / 100 * hold.sx;
    l.x = round(clamp(from.x - more + way * cos / box.width * 100, -100, 100)); l.y = round(clamp(from.y + way * sin / box.height * 100, -100, 100));
  } else if (kind === 'crop') {
    const file = node(at).querySelector('img,video'), hole = file.parentElement, zoom = l.zoom || 1, ratio = (file.naturalWidth || file.videoWidth) / (file.naturalHeight || file.videoHeight) || 1;
    const w = hole.clientWidth, high = hole.clientHeight, spareX = Math.max(w * zoom, high * zoom * ratio) - w, spareY = Math.max(high * zoom, w * zoom / ratio) - high;
    if (spareX > 1) l.aim = round(clamp((from.aim || 0) - (dx * cos + dy * sin) / spareX * 100, -50, 50));
    l.aim_y = spareY > 1 ? round(clamp((from.aim_y ?? from.aim ?? 0) - (dy * cos - dx * sin) / spareY * 100, -50, 50)) : from.aim_y ?? from.aim ?? 0;
  } else l.turn = straight(Math.atan2(event.clientY - hold.cy, event.clientX - hold.cx) * 180 / Math.PI + 90);
  paint(node(at), l); place();
});
const end = event => {
  fingers.delete(event.pointerId);
  if (!hold || hold.kind === 'pinch' && fingers.size) return;
  const { moved, tap, other } = hold; hold = null;
  $('gx').hidden = $('gy').hidden = true;
  showGrid(); place();
  if (moved) return draw(true);
  const l = cur().layers[at];
  if (!tap || event.type !== 'pointerup') return;
  if (l.kind === 'text') edit(); else if (l.url === blank) ask('change'); else if (framed(l)) show('crop'); else if (other !== undefined) pick(other);
};
$('stage').addEventListener('pointerup', end); $('stage').addEventListener('pointercancel', end);
let snapping = localStorage.getItem('card-grid') !== '';
const showGrid = () => { $('lines').hidden = !snapping; $('grid').ariaPressed = snapping; };
$('grid').onclick = () => { snapping = !snapping; localStorage.setItem('card-grid', snapping ? '1' : ''); showGrid(); tell(snapping ? 'Pieces snap to the grid' : 'Grid is off'); };
showGrid();
$('stage').addEventListener('wheel', event => { if (open !== 'crop') return; event.preventDefault(); change({ zoom: round(clamp((cur().layers[at].zoom || 1) * (event.deltaY < 0 ? 1.08 : .926), 1, 5)) }, 'zoom', true); }, { passive: false });
addEventListener('keydown', event => {
  if (typing || event.target.closest('input,textarea,select,dialog')) return;
  const key = event.key.toLowerCase();
  if ((event.ctrlKey || event.metaKey) && (key === 'z' || key === 'y')) { event.preventDefault(); return $(key === 'y' || event.shiftKey ? 'redo' : 'undo').click(); }
  if ((event.ctrlKey || event.metaKey) && key === 'd' && cur().layers[at]) { event.preventDefault(); return copy(); }
  const l = cur().layers[at], step = event.shiftKey ? 5 : 1, by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
  if (l && by && !l.fill) { event.preventDefault(); change({ x: clamp(l.x + by[0], -100, 100), y: clamp(l.y + by[1], -100, 100) }, 'keys'); }
  if (l && event.key === 'Enter' && l.kind === 'text' && event.target === $('frame')) { event.preventDefault(); edit(); }
  if (l && (event.key === 'Delete' || event.key === 'Backspace')) { event.preventDefault(); drop(); }
});

// lighter: a big photo gets smaller on the phone, so it uploads and opens fast.
async function lighter(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const picture = await createImageBitmap(file).catch(() => null);
  if (!picture) return file;
  const k = Math.min(1, 1800 / Math.max(picture.width, picture.height));
  if (k === 1 && file.size < 600000) return file;
  const canvas = make('canvas', { width: Math.round(picture.width * k), height: Math.round(picture.height * k) });
  canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  const kind = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp', small = await new Promise(done => canvas.toBlob(done, kind, .85));
  return small && small.size < file.size ? new File([small], file.name.replace(/\.\w+$/, '') + '.' + small.type.split('/')[1], { type: small.type }) : file;
}
async function upload(file) {
  const body = new FormData();
  body.append('file', await lighter(file));
  return call('POST', S.files + '?public=1', body);
}
const wideness = url => new Promise(done => { const video = make('video', { muted: true, preload: 'metadata' }); video.onloadedmetadata = () => done(video.videoWidth / video.videoHeight || 1); video.onerror = () => done(1); video.src = url; });
const shape = url => new Promise(done => { const image = new Image(); image.onload = () => done(image.naturalWidth / image.naturalHeight); image.onerror = () => done(1); image.src = url; });
// A part that was saved with the whole Illustrator artboard keeps its place.
async function layer(kind, url, point) {
  const ratio = kind === 'picture' ? await shape(url) : await wideness(url);
  if (kind === 'picture' && Math.abs(ratio - 9 / 16) < .01) return { kind, url, x: 0, y: 0, w: 100 };
  return point ? { kind, url, x: round(point.x - 25), y: round(point.y - 25 / ratio * 9 / 16), w: 50 } : { kind, url, ...spot(), w: 50 };
}
// spot: a place where no other piece starts.
function spot() { let x = 25, y = 30; for (let i = 1; i < 60 && cur().layers.some(l => l.x === x && l.y === y); i++) { x = 5 + (20 + i * 15) % 45; y = 6 + (24 + i * 11) % 60; } return { x, y }; }
const kindOf = file => file.type.startsWith('video/') ? 'video' : 'picture';
// ask: opens the files of the phone; use is "fill" for the background or "change" for the picture of this piece.
let use = '';
const ask = what => { use = what; $('files').multiple = what === ''; $('files').click(); };
$('files').onchange = event => { const files = [...event.target.files], to = use === 'change' ? cur().layers[at] : use; event.target.value = ''; run(() => bring(files, to))(); };
// bring: uploads files; to is a piece that gets the picture, "fill" for the background or "" for new pieces at this point.
async function bring(files, to, point) {
  const layers = [], here = cur();
  try {
    for (const [i, file] of files.entries()) {
      busy(files.length > 1 ? `${i + 1} / ${files.length} ${file.name}` : 'Uploading…');
      const saved = await upload(file), kind = kindOf(saved);
      mine = undefined;
      if (saved.type === 'audio/mpeg') { remember(); song = { url: saved.url, name: file.name.replace(/\.mp3$/i, '').slice(0, 90) }; at = -1; open = 'sound'; draw(true); continue; }
      if (to === 'fill') { remember(); const i = here.layers.findIndex(l => l.fill && !l.url.startsWith(S.assets)), l = { kind, url: saved.url, fill: true, x: 0, y: 0, w: 100, clear: 0 }; here.layers.splice(Math.max(i, 0), i < 0 ? 0 : 1, l); at = -1; draw(true); }
      else if (to?.kind && i === 0) swap(to, kind, saved.url);
      else layers.push(await layer(kind, saved.url, point));
    }
    $('state').textContent = '';
  } finally { if (layers.length) add(...layers); }
}
function swap(l, kind, url) { remember(); Object.assign(l, { kind, url, aim: 0, zoom: 1 }); delete l.aim_y; at = cur().layers.indexOf(l); open = ''; draw(true); }
const addFrame = (shape, point) => { add({ kind: 'picture', url: blank, x: point ? round(point.x - 28) : 22, y: point ? round(point.y - 21) : 22, w: 56, shape, look: shape ? 'gold' : '' }); if (!point) ask('change'); };

// Pictures that were uploaded before.
let mine;
let songs;
const openMusic = () => { show('sound'); if (open) run(async () => { songs = (await call('GET', S.files)).filter(f => f.public && f.type === 'audio/mpeg').slice(0, 30); if (open === 'sound') tools(); })(); };
const photos = async () => mine ??= (await call('GET', S.files)).filter(f => f.public && /^(image|video)\//.test(f.type)).slice(0, 60);
function photoTile(file) {
  const kind = kindOf(file), look = kind === 'video' ? make('video', { src: file.url, muted: true, preload: 'metadata' }) : make('img', { src: file.url + '?w=200', alt: '', loading: 'lazy', onerror: () => { look.onerror = null; look.src = file.url; } });
  // A tap fills the first empty frame.
  const put = run(async () => { const empty = cur().layers.find(l => l.url === blank); empty ? swap(empty, kind, file.url) : add(await layer(kind, file.url)); });
  return dragged(make('li', {}, make('button', { type: 'button', className: 'pick', ariaLabel: file.name, title: file.name, onclick: put }, look)), { kind, url: file.url, photo: true });
}

// Drag and drop: files of the computer, and everything in the panel.
let carry = null;
function dragged(e, what) {
  e.draggable = true;
  e.addEventListener('dragstart', event => { carry = what; event.dataTransfer.setData('text/plain', what.name || ''); event.dataTransfer.effectAllowed = 'copy'; });
  e.addEventListener('dragend', () => { carry = null; mark(); });
  return e;
}
const holds = event => event.dataTransfer.types.includes('Files') || !!carry;
// The photo frame under the mouse takes a photo.
const target = event => carry && !carry.photo ? undefined : cur().layers[under(event).find(i => { const l = cur().layers[i]; return l.shape && !l.fill && !drawn(l); })];
const mark = event => { const i = event ? cur().layers.indexOf(target(event)) : -1; document.body.classList.toggle('over', !!event); for (const e of $('card').shadowRoot?.querySelectorAll('[data-i]') || []) e.classList.toggle('here', +e.dataset.i === i); };
addEventListener('dragover', event => { if (!holds(event)) return; event.preventDefault(); event.dataTransfer.dropEffect = code ? 'none' : 'copy'; if (!code) mark(event); });
addEventListener('dragleave', event => { if (!event.relatedTarget) mark(); });
addEventListener('drop', event => {
  if (!holds(event)) return;
  event.preventDefault();
  if (code) return;
  const box = $('desk').getBoundingClientRect(), point = { x: clamp((event.clientX - box.left) / box.width * 100, 0, 100), y: clamp((event.clientY - box.top) / box.height * 100, 0, 100) };
  const to = target(event), files = [...event.dataTransfer.files], what = carry;
  carry = null; mark();
  run(async () => {
    if (files.length) await bring(files, to || '', point);
    else if (!what) return;
    else if (what.frame !== undefined) addFrame(what.frame, point);
    else if (to) swap(to, what.kind, what.url);
    else if (what.kind === 'template') await what.use();
    else add(what.fill ? { kind: 'picture', url: what.url, x: 0, y: 0, w: 100, fill: true } : await layer(what.kind, what.url, point));
  })();
});
// Ctrl+C and Ctrl+V: a piece of the card, or a picture from another program.
let kept = null;
const writes = event => typing || code || event.target.closest?.('input,textarea,select,dialog');
addEventListener('copy', event => { const l = cur().layers[at]; if (writes(event) || !l) return; kept = clone(l); event.preventDefault(); event.clipboardData.setData('text/plain', l.text || ''); });
addEventListener('paste', event => {
  if (writes(event)) return;
  const files = [...event.clipboardData.files];
  if (!files.length && !kept) return;
  event.preventDefault();
  run(async () => { if (files.length) await bring(files, ''); else add({ ...clone(kept), x: clamp(kept.x + 4, -100, 100), y: clamp(kept.y + 3, -100, 100) }); })();
});

// Every layer of an SVG becomes a piece of its own. The server has checked the file: it has no scripts.
async function apart() {
  const l = cur().layers[at], answer = await fetch(l.url);
  if (!(answer.headers.get('Content-Type') || '').includes('svg')) throw new Error('This is not an SVG.');
  const svg = new DOMParser().parseFromString(await answer.text(), 'image/svg+xml').documentElement;
  const help = ['defs', 'style', 'clipPath', 'mask', 'linearGradient', 'radialGradient', 'pattern', 'filter', 'symbol', 'marker', 'title', 'desc', 'metadata'], shapes = e => [...e.children].filter(c => !help.includes(c.localName));
  if (!svg.hasAttribute('viewBox')) svg.setAttribute('viewBox', `0 0 ${parseFloat(svg.getAttribute('width')) || 100} ${parseFloat(svg.getAttribute('height')) || 100}`);
  const all = svg.getAttribute('viewBox').trim().split(/[\s,]+/).map(Number), way = [];
  let from = svg;
  while (shapes(from).length === 1 && shapes(from)[0].localName === 'g') { from = shapes(from)[0]; way.push(from); }
  const found = shapes(from);
  if (found.length < 2) throw new Error('This SVG has only one layer.');
  if (found.length + cur().layers.length > 60) throw new Error('This SVG has too many layers, group them in Illustrator first.');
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
  remember(); cur().layers.splice(at, 1, ...layers); draw(true);
  tell(`${layers.length} ${t('pieces, move them one by one.')}`);
}

// The shelf of the designer.
const levels = { off: 'Only designers', premium: 'Premium', free: 'Everybody' };
const parts = { Frames: ['frame', 'frame-royal', 'frame-arch', 'frame-double', 'frame-flowers'], Flowers: ['lotus', 'jasmine', 'rose', 'branch', 'wreath'], Ornaments: ['mandala', 'divider', 'divider-leaves', 'ribbon', 'crown', 'temple', 'lanterns'], Moving: ['gold-dust', 'petals', 'confetti', 'stars', 'fireworks', 'rays', 'hearts'], Party: ['balloons', 'cake', 'rings'] };
let group = '';
async function shelf() {
  const items = await call('GET', `${S.api}/${id}/shelf`), groups = new Map();
  for (const item of items) { const name = item.kind === 'template' ? t('Templates') : item.group || t('Parts'); groups.set(name, [...groups.get(name) || [], item]); }
  const order = [...groups].sort((a, b) => (b[0] === t('Templates')) - (a[0] === t('Templates')));
  for (const [name, files] of Object.entries(parts)) order.push([t(name), files.filter(f => S.art.includes(f + '.svg')).map(f => ({ kind: 'picture', name: t(label(f)), url: S.assets + f + '.svg?c=gold', art: f }))]);
  order.unshift([t('All'), order.filter(([name]) => name !== t('Templates')).flatMap(([, list]) => list)]);
  if (!order.some(([name]) => name === group)) group = order[0][0];
  const show = () => { $('groups').replaceChildren(...order.map(([name]) => make('button', { type: 'button', className: name === group ? 'on' : '', textContent: name, onclick: () => { group = name; show(); } }))); $('items').replaceChildren(make('ul', { className: 'shelf' }, ...order.find(([name]) => name === group)[1].map(tile))); };
  show();
}
const moving = ['petals', 'confetti', 'gold-dust'];
function tile(item) {
  let look;
  if (item.kind === 'template') { look = make('nz-card'); if (item.card?.code || !item.card) look = make('span', { textContent: t('Own code') }); else { look.setAttribute('stop', ''); look.show({ ...item.card.design, pages: [] }, values); } }
  else look = item.kind === 'video' ? make('video', { src: item.url, muted: true, loop: true, autoplay: true, playsInline: true }) : make('img', { src: item.url + (item.art ? '&still' : ''), alt: '', loading: 'lazy' });
  const use = run(async () => {
    if (item.kind === 'template') {
      if (now() !== saved && !confirm(t('Changes that are not saved are lost. Go on?'))) return;
      take(await call('POST', `${S.api}/${id}/use/${item.id}`));
    } else {
      const fill = moving.includes(item.art), from = $('inside').scrollTop;
      add(fill ? { kind: 'picture', url: item.url, x: 0, y: 0, w: 100, fill } : await layer(item.kind, item.url));
      open = 'art'; tools(); place(); $('inside').scrollTop = from; // the list stays open for the next piece
    }
  });
  const li = dragged(make('li', { className: parts.Moving.includes(item.art) ? 'named' : '' }, make('button', { type: 'button', className: 'pick' + (item.kind === 'template' ? ' card' : ''), ariaLabel: item.name, onclick: use }, look), make('b', { textContent: item.name, title: item.name })), { kind: item.kind, url: item.url, name: item.name, fill: moving.includes(item.art), use });
  if (designer && !item.art) {
    const send = change => run(async () => { Object.assign(item, change()); await call('PUT', `${S.api}/${id}/shelf/${item.id}`, item); await shelf(); });
    li.append(make('select', { ariaLabel: t('Who sees it'), onchange: e => send(() => ({ level: e.target.value }))() }, ...Object.entries(levels).map(([value, text]) => make('option', { value, textContent: t(text), selected: item.level === value }))),
      make('div', { className: 'row' }, make('button', { type: 'button', className: 'drop', textContent: t('Rename'), onclick: () => { const name = prompt(t('Name of the part'), item.name); if (name) send(() => ({ name }))(); } }), make('button', { type: 'button', className: 'drop', textContent: t('Delete'), onclick: run(async () => { if (confirm(`${t('Delete')} ${item.name}? ${t('Cards that use it stay as they are.')}`)) { await call('DELETE', `${S.api}/${id}/shelf/${item.id}`); await shelf(); } }) })));
  }
  return li;
}
function openShelf() { show('art'); if (open) run(shelf)(); }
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


function older() { $('history').showModal(); run(async () => {
  const items = await call('GET', `${S.api}/${id}/versions`);
  $('versions').replaceChildren(...items.map(v => make('li', {}, make('span', { textContent: new Date(v.saved_at).toLocaleString(S.lang) }), make('button', { type: 'button', textContent: t('Open'), onclick: run(async () => { const old = await call('GET', `${S.api}/${id}/versions/${v.version}`); if (!designer && old.code !== code) throw new Error('Only the designer can change the code.'); remember(); unpack(old); $('history').close(); tell('Press Save to keep this version.'); }) }))));
  if (!items.length) $('versions').append(make('li', { textContent: t('Not saved yet.') }));
})(); }
$('play').onclick = () => { pick(-1); $('guest').replaceChildren(); $('show').showModal(); if (code) return ownCode($('guest')); const card = make('nz-card'); $('guest').append(card); card.show(clone(whole()), values, true); };
$('show').onclose = () => $('guest').replaceChildren();
$('save').onclick = run(async () => { if (typing) $('card').shadowRoot.activeElement?.blur(); busy('Saving…'); const sent = now(), card = await call('PUT', `${S.api}/${id}`, { version, design: whole(), code }); version = card.version; saved = sent; tell('Saved'); });
addEventListener('beforeunload', event => { if (now() !== saved) event.preventDefault(); });
function unpack(card) { const { pages: more = [], song: music, ...first } = card.design; song = music; pages = [first, ...more]; code = card.code; p = 0; at = -1; open = ''; draw(true); strip(true); }
function take(card) { version = card.version; past = []; next = []; unpack(card); saved = now(); }
await run(async () => {
  const data = await call('GET', `${S.api}/${id}`);
  values = data.values || {}; designer = data.designer; if (data.back) $('back').href = data.back;
  $('fill').hidden = !designer;
  take(data.card);
})();
