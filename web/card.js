// <nz-card>: shows a design; used by the editor and by the page of the guest.
const style = `:host{display:block;position:relative;overflow:hidden;background:var(--paper,#fff)}
.box{position:absolute;inset:0;container-type:size;overflow:hidden}
.box>*{--u:min(1cqw,calc(1cqh*9/16));position:absolute;left:calc(50cqw + (var(--x) - 50)*var(--u));top:calc(50cqh + (var(--y) - 50)*var(--u)*16/9);width:calc(var(--w)*var(--u));transform:rotate(var(--r));opacity:var(--o)}
.box>.fill{left:0;top:0;width:100%;height:100%;transform:none}
.m{height:100%}.text .m{height:auto;white-space:pre-wrap;overflow-wrap:break-word;line-height:1.35;font-size:calc(var(--s)*var(--u))}
.text:lang(km) .m,.khmer .m{line-height:1.8}
img,video{display:block;width:100%;height:auto;-webkit-user-drag:none;user-select:none}.fill img,.fill video{height:100%;object-fit:cover}
.fade{animation:fade 1.4s ease-out both}.rise{animation:rise 1.2s cubic-bezier(.2,.8,.2,1) both}.grow{animation:grow 1s cubic-bezier(.3,1.4,.5,1) both}
.sway{animation:sway 3s ease-in-out infinite alternate;transform-origin:50% 0}.float{animation:float 3.4s ease-in-out infinite alternate}.spin{animation:spin 18s linear infinite}.beat{animation:beat 1.1s ease-in-out infinite alternate}
@keyframes fade{from{opacity:0}}@keyframes rise{from{opacity:0;transform:translateY(35%)}}@keyframes grow{from{opacity:0;transform:scale(.3)}}
@keyframes sway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}@keyframes float{from{transform:translateY(4%)}to{transform:translateY(-4%)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes beat{to{transform:scale(1.07)}}
:host([still]) :is(.fade,.rise,.grow){animation:none}
:host([wait]) .m{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.m{animation:none!important}}`;
const plain = /^(serif|sans-serif|system-ui|cursive)$/;

export class Card extends HTMLElement {
  connectedCallback() {
    const data = this.querySelector('script[type="application/json"]');
    if (!this.shadowRoot && data) { const { design, values } = JSON.parse(data.textContent); this.show(design, values); }
  }
  show(design, values = {}, again = false) {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    // The same picture stays, so its motion does not start again after every change.
    this.old = again ? [] : [...root.querySelectorAll('img,video')];
    this.design = design; this.values = values || {};
    const box = Object.assign(document.createElement('div'), { className: 'box' });
    box.append(...design.layers.map((layer, i) => this.layer(layer, i)));
    this.style.setProperty('--paper', design.color);
    root.replaceChildren(Object.assign(document.createElement('style'), { textContent: style }), box);
  }
  file(tag, url) {
    const at = this.old.findIndex(e => e.localName === tag && e.getAttribute('src') === url);
    return at < 0 ? document.createElement(tag) : this.old.splice(at, 1)[0];
  }
  layer(l, i) {
    const out = document.createElement('div'), move = document.createElement('div');
    out.dataset.i = i; out.className = (l.fill ? 'fill ' : '') + l.kind; move.className = 'm ' + (l.motion || '');
    for (const [name, value] of Object.entries({ '--x': l.x, '--y': l.y, '--w': l.w, '--r': (l.turn || 0) + 'deg', '--s': l.size || 5, '--o': 1 - (l.clear || 0) / 100 })) out.style.setProperty(name, value);
    move.style.animationDelay = (l.delay || 0) + 's';
    if (l.kind === 'text') {
      move.textContent = l.text.replace(/\{(\w+)\}/g, (all, name) => this.values[name] ?? all);
      if (/[\u1780-\u17ff]/.test(move.textContent)) out.classList.add('khmer');
      const font = l.font || 'system-ui';
      Object.assign(move.style, { color: l.color || '#222222', textAlign: l.align || 'center', fontFamily: (plain.test(font) ? font : `"${font}"`) + ',"Noto Sans Khmer",system-ui' });
    } else if (l.kind === 'video') {
      move.append(Object.assign(this.file('video', l.url), { muted: true, loop: true, autoplay: true, playsInline: true }));
      move.firstChild.setAttribute('playsinline', '');
      if (move.firstChild.getAttribute('src') !== l.url) move.firstChild.src = l.url;
    } else {
      const image = Object.assign(this.file('img', l.url), { alt: '', draggable: false });
      // Drawings that draw themselves start when the envelope is open.
      if (this.hasAttribute('wait') && l.url.includes('.svg')) image.dataset.src = l.url; else if (image.getAttribute('src') !== l.url) image.src = l.url;
      move.append(image);
    }
    out.append(move);
    return out;
  }
  play() {
    this.removeAttribute('wait');
    for (const image of this.shadowRoot?.querySelectorAll('[data-src]') || []) image.src = image.dataset.src;
    for (const video of this.shadowRoot?.querySelectorAll('video') || []) video.play().catch(() => {});
  }
}
customElements.define('nz-card', Card);
