// <nz-card>: shows a design; used by the editor and by the page of the guest.
const metal = '#a8741a,#f4dc8b 20%,#c8962f 40%,#fff1b8 55%,#b9842a 72%,#eccb72 88%,#a8741a';
const heart = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M50 98C18 72 1 52 1 29 1 12 14 2 27 2c10 0 18 5 23 14C55 7 63 2 73 2c13 0 26 10 26 27 0 23-17 43-49 69z'/%3E%3C/svg%3E")`;
const style = `:host{display:block;position:relative;overflow:hidden}
.roll{position:absolute;inset:0;overflow:hidden auto;scroll-snap-type:y proximity;scrollbar-width:none}.roll::-webkit-scrollbar{display:none}
.page{position:relative;height:100%;overflow:hidden;scroll-snap-align:start;background:var(--c)}
.back{position:absolute;inset:0}.fade>.back{background:linear-gradient(165deg,var(--c),var(--d))}.glow>.back{background:radial-gradient(circle at 50% 38%,var(--d),var(--c) 72%)}.gold>.back{background:linear-gradient(125deg,${metal})}
.moving>.back{inset:-60%;background:radial-gradient(circle at 33% 36%,var(--d),transparent 27%),radial-gradient(circle at 67% 62%,var(--d),transparent 30%),var(--c);will-change:transform;animation:spin 26s linear infinite}
.box{position:absolute;inset:0;container-type:size;overflow:hidden}
.box>*{--u:min(1cqw,calc(1cqh*9/16));position:absolute;left:calc(50cqw + (var(--x) - 50)*var(--u));top:calc(50cqh + (var(--y) - 50)*var(--u)*16/9);width:calc(var(--w)*var(--u));transform:rotate(var(--r));opacity:var(--o)}
.box>.fill{left:0;top:0;width:100%;height:100%;transform:none}
.m{height:100%}.text .m{height:auto}.t{display:block;white-space:pre-wrap;overflow-wrap:break-word;line-height:1.35;font-size:calc(var(--s)*var(--u));outline:0;min-height:1.35em}
.khmer .t{line-height:1.8}
.t.gold,.t.shine{color:transparent!important;background:linear-gradient(115deg,${metal}) 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;padding:.12em .1em;margin:-.12em -.1em}
.t.shine,.rim.shine{animation:shine 6s ease-in-out infinite}
img,video{display:block;width:100%;height:auto;-webkit-user-drag:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;object-position:calc(50% + var(--a)*1%) calc(50% + var(--b)*1%)}
.fill .m{overflow:hidden}.fill :is(img,video),.hole :is(img,video){width:calc(100%*var(--z));height:calc(100%*var(--z));object-fit:cover;transform:translate(calc((1 - var(--z))/var(--z)*(50% + var(--a)*1%)),calc((1 - var(--z))/var(--z)*(50% + var(--b)*1%)))}
.rim{aspect-ratio:3/4;padding:calc(var(--rim)*var(--u));background:var(--k)}.rim:is(.gold,.shine){background:linear-gradient(115deg,${metal}) 0 0/200% 100%}.hole{width:100%;height:100%;overflow:hidden}
.rim:is(.circle,.heart,.diamond){aspect-ratio:1}.soft{border-radius:7%/5.25%}.circle{border-radius:50%}.arch{border-radius:50% 50% 0 0/37.5% 37.5% 0 0}.leaf{border-radius:50% 0/37.5% 0}.diamond{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}.heart{-webkit-mask:${heart} 0 0/100% 100%;mask:${heart} 0 0/100% 100%}
.m.fade{animation:fade 1.4s ease-out both}.rise{animation:rise 1.2s cubic-bezier(.2,.8,.2,1) both}.grow{animation:grow 1s cubic-bezier(.3,1.4,.5,1) both}
.sway{animation:sway 3s ease-in-out infinite alternate;transform-origin:50% 0}.float{animation:float 3.4s ease-in-out infinite alternate}.spin{animation:spin 18s linear infinite}.beat{animation:beat 1.1s ease-in-out infinite alternate}
@keyframes fade{from{opacity:0}}@keyframes rise{from{opacity:0;transform:translateY(35%)}}@keyframes grow{from{opacity:0;transform:scale(.3)}}
@keyframes sway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}@keyframes float{from{transform:translateY(4%)}to{transform:translateY(-4%)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes beat{to{transform:scale(1.07)}}@keyframes shine{40%,to{background-position:200% 0}}
:host([still]) .m:is(.fade,.rise,.grow){animation:none}
:host([wait]) .m,.away *{animation-play-state:paused}
:host([stop]) *{animation:none!important}
.sound{position:absolute;z-index:2;right:.8rem;top:.8rem;width:2.75rem;height:2.75rem;padding:.7rem;border:0;border-radius:50%;background:rgb(0 0 0/.45);cursor:pointer}.sound svg{display:block;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.sound[aria-pressed=false] .on,.sound[aria-pressed=true] .off{display:none}
.here{outline:.2rem solid #ff2f7d;outline-offset:.2rem}
:host([still]) .roll{overflow:hidden;touch-action:none}
.t[contenteditable]{user-select:text;-webkit-user-select:text;cursor:text;caret-color:currentColor}
@media(prefers-reduced-motion:reduce){.m,.t,.rim,.back{animation:none!important}}`;
const speaker = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/><path class="off" d="M16 9.500l5 5M21 9.500l-5 5"/></svg>';
const plain = /^(serif|sans-serif|system-ui|cursive)$/, make = (name, ...inside) => { const e = document.createElement('div'); e.className = name; e.append(...inside); return e; };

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
    const pages = [design, ...(design.pages || [])].map((p, n) => {
      const page = make('page ' + (p.look || '') + (n ? ' away' : ''), make('back'), make('box', ...p.layers.map((l, i) => this.layer(l, i, n))));
      page.style.setProperty('--c', p.color); page.style.setProperty('--d', p.color2 || p.color);
      return page;
    });
    const roll = make('roll', ...pages);
    this.song?.pause(); this.song = null;
    root.replaceChildren(Object.assign(document.createElement('style'), { textContent: style }), roll);
    if (!this.hasAttribute('still') && !this.hasAttribute('stop') && !this.hasAttribute('draft')) this.sound(design, pages, root);
    // The motion of a page starts when the guest scrolls to it, and rests when it is off the screen.
    this.eye?.disconnect();
    if (pages.length > 1) {
      this.eye = new IntersectionObserver(seen => { for (const s of seen) { s.target.classList.toggle('away', !s.isIntersecting); if (s.isIntersecting && !this.hasAttribute('wait')) this.wake(s.target); } }, { root: roll, threshold: .2 });
      pages.forEach(page => this.eye.observe(page));
    }
  }
  // sound: music and loud videos; browsers want a tap first, so the first tap on the card starts it.
  sound(design, pages, root) {
    const loud = [design, ...(design.pages || [])].flatMap(p => p.layers).filter(l => l.loud).map(l => l.url);
    if (!design.song && !loud.length) return;
    if (design.song) this.song = Object.assign(new Audio(design.song.url), { loop: true, preload: 'none' });
    const button = document.createElement('button');
    button.className = 'sound'; button.type = 'button'; button.innerHTML = speaker; button.ariaLabel = 'Sound'; button.ariaPressed = 'false';
    this.hear = async on => {
      for (const video of root.querySelectorAll('video')) video.muted = !on || !loud.includes(video.getAttribute('src'));
      if (this.song) try { on ? await this.song.play() : this.song.pause(); } catch { on = false; }
      button.ariaPressed = String(on);
    };
    const first = () => { if (!this.hasAttribute('wait')) this.hear(true); };
    this.addEventListener('click', first, { once: true });
    button.onclick = event => { event.stopPropagation(); this.removeEventListener('click', first); this.hear(button.ariaPressed !== 'true'); };
    root.append(button);
  }
  disconnectedCallback() { this.song?.pause(); }
  file(tag, url) {
    const at = this.old.findIndex(e => e.localName === tag && e.getAttribute('src') === url);
    return at < 0 ? document.createElement(tag) : this.old.splice(at, 1)[0];
  }
  layer(l, i, page = 0) {
    // The library stands still in the editor, that saves the battery; it moves for guests and in Play.
    if ((this.hasAttribute('still') || this.hasAttribute('stop')) && l.url?.includes('.svg?c=')) l = { ...l, url: l.url + '&still' };
    const move = make('m ' + (l.motion || '')), out = make((l.fill ? 'fill ' : '') + l.kind, move);
    out.dataset.i = i;
    for (const [name, value] of Object.entries({ '--x': l.x, '--y': l.y, '--w': l.w, '--r': (l.turn || 0) + 'deg', '--s': l.size || 5, '--o': 1 - (l.clear || 0) / 100, '--a': l.aim || 0, '--b': l.aim_y ?? l.aim ?? 0, '--z': l.zoom || 1 })) out.style.setProperty(name, value);
    move.style.animationDelay = (l.delay || 0) + 's';
    if (l.kind === 'text') {
      const text = make('t ' + (l.look || ''));
      text.textContent = l.text.replace(/\{(\w+)\}/g, (all, name) => this.values[name] ?? all);
      if (/[\u1780-\u17ff]/.test(text.textContent)) out.classList.add('khmer');
      const font = l.font || 'system-ui';
      Object.assign(text.style, { color: l.color || '#222222', textAlign: l.align || 'center', fontFamily: (plain.test(font) ? font : `"${font}"`) + ',"Noto Sans Khmer",system-ui' });
      move.append(text);
      return out;
    }
    // An empty photo frame is only for the editor.
    if (l.url.endsWith('/art/photo.svg') && !this.hasAttribute('draft') && !this.hasAttribute('stop')) out.style.display = 'none';
    let file;
    if (l.kind === 'video') {
      file = Object.assign(this.file('video', l.url), { muted: true, loop: true, autoplay: true, playsInline: true });
      file.setAttribute('playsinline', '');
      if (file.getAttribute('src') !== l.url) file.src = l.url;
    } else {
      file = Object.assign(this.file('img', l.url), { alt: '', draggable: false });
      // Drawings that draw themselves start when the envelope is open and the page is on the screen.
      if ((this.hasAttribute('wait') || page) && l.url.includes('.svg')) file.dataset.src = l.url; else if (file.getAttribute('src') !== l.url) file.src = l.url;
    }
    if (l.shape && !l.fill) {
      const rim = make(`rim ${l.shape} ${l.look || ''}`, make('hole ' + l.shape, file));
      rim.style.setProperty('--rim', l.look || l.color ? 1.3 : 0); rim.style.setProperty('--k', l.color || 'none');
      move.append(rim);
    } else move.append(file);
    return out;
  }
  wake(page) { for (const image of page.querySelectorAll('[data-src]')) { image.src = image.dataset.src; delete image.dataset.src; } }
  play() {
    this.removeAttribute('wait');
    for (const page of this.shadowRoot?.querySelectorAll('.page:not(.away)') || []) this.wake(page);
    for (const video of this.shadowRoot?.querySelectorAll('video') || []) video.play().catch(() => {});
    this.hear?.(true);
  }
}
customElements.define('nz-card', Card);
