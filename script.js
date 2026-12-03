'use strict';
/* ==========================================================
   Portfólio · Isabella Radael
   O que você pode editar fica em CONFIG (links, e-mail e foto)
   e em PROJETOS (textos e links de cada projeto).
   ========================================================== */

const CONFIG = {
  email: 'isabellaradael04@gmail.com',
  github: 'https://github.com/isabellaR-a6',
  linkedin: 'https://www.linkedin.com/in/isabella-radael16',
  instagram: 'https://instagram.com/isaradael',
  foto: 'assets/isabella.jpg'   // para trocar a foto, salve outra em "assets/" e mude o nome aqui
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } }
};

/* ---------- aviso rápido ---------- */
const toastEl = $('#toast');
let toastT;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ---------- tema ---------- */
const themeIc = $('#themeIc');
const metaTheme = $('meta[name="theme-color"]');
function applyTheme(t, save) {
  root.dataset.theme = t;
  themeIc.setAttribute('href', t === 'dark' ? '#i-sun' : '#i-moon');
  metaTheme.content = t === 'dark' ? '#0b0a12' : '#f7f6fb';
  if (save) store.set('tema', t);
}
applyTheme(root.dataset.theme, false);
$('#themeBtn').addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

/* ---------- navegação, progresso e seção ativa ---------- */
const nav = $('#nav'), bar = $('#bar'), tl = $('#timeline');
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  nav.classList.toggle('scrolled', scrollY > 16);
  if (tl) { const r = tl.getBoundingClientRect(); tl.style.setProperty('--p', Math.max(0, Math.min(1, (innerHeight * .75 - r.top) / (r.height + 40))).toFixed(3)); }
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
const ind = $('#ind');
function moveInd() {
  const a = $('.links a.active'); if (!a) return;
  ind.style.width = a.offsetWidth + 'px';
  ind.style.transform = `translateX(${a.offsetLeft}px)`;
  ind.classList.add('ready');
}
const secIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { $$('.links a').forEach(a => a.classList.toggle('active', a.dataset.sec === e.target.id)); moveInd(); }
}), { rootMargin: '-45% 0px -50% 0px' });
addEventListener('resize', moveInd);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);
['inicio', 'projetos', 'sobre', 'codigo', 'contato'].forEach(id => secIO.observe($('#' + id)));
const burger = $('#burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('nav-open');
  burger.setAttribute('aria-expanded', open);
});
$$('.links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('nav-open'); burger.setAttribute('aria-expanded', 'false'); }));
$('#year').textContent = new Date().getFullYear();

/* ---------- revelar ao rolar + contadores ---------- */
const revIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); revIO.unobserve(e.target);
  $$('[data-count]', e.target).forEach(countUp);
}), { threshold: .12 });
function observeReveals(scope = document) {
  $$('.reveal:not([data-ob])', scope).forEach((el, i) => { el.dataset.ob = 1; el.style.setProperty('--d', (i % 4) * 80); revIO.observe(el); });
}
function countUp(el) {
  const end = +el.dataset.count; if (reduce) { el.textContent = end; return; }
  const t0 = performance.now();
  (function step(t) { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
}
observeReveals();

/* ---------- hero: digitação, foto e leve movimento ---------- */
(function hero() {
  const nm = $('#heroName'), nmTxt = nm.textContent.trim();
  nm.setAttribute('aria-label', nmTxt); nm.style.setProperty('--n', nmTxt.length);
  nm.innerHTML = [...nmTxt].map((ch, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${ch}</span>`).join('');
  /* onda suave nas letras: só transform (leve), calculada uma vez por quadro */
  const chs = $$('.ch', nm); let cx = [], cw = [], left0 = 0, px = null, busy = false;
  const calc = () => { const l0 = chs[0].offsetLeft; left0 = chs[0].getBoundingClientRect().left; cx = chs.map(c => c.offsetLeft - l0 + c.offsetWidth / 2); cw = chs.map(c => c.offsetWidth); };
  const paint = () => {
    busy = false;
    chs.forEach((c, i) => {
      let k = 0;
      if (px !== null) { k = Math.max(0, 1 - Math.abs(px - cx[i]) / (cw[i] * 2.4)); k *= k; }
      c.style.transform = k > .01 ? `translate3d(0,${(-k * .09).toFixed(3)}em,0) scale(${(1 + k * .05).toFixed(3)})` : '';
    });
  };
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(paint); } };
  nm.addEventListener('pointermove', e => { px = e.clientX - left0; ask(); });
  nm.addEventListener('pointerleave', () => { px = null; ask(); });
  calc(); addEventListener('resize', calc);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(calc);
  const el = $('#typed');
  const words = ['ideias em sistemas inteligentes.', 'dados em decisões.', 'interfaces em experiências.', 'café em funcionalidade.'];
  if (reduce) el.textContent = words[0];
  else {
    let w = 0, i = 0, del = false;
    (function tick() {
      const full = words[w];
      i += del ? -1 : 1; el.textContent = full.slice(0, i);
      let wait = del ? 26 : 62;
      if (!del && i === full.length) { del = true; wait = 1800; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 380; }
      setTimeout(tick, wait);
    })();
  }
  const portrait = $('#portrait'), frame = $('#frame');
  if (CONFIG.foto) {
    const img = new Image();
    img.alt = 'Foto de Isabella Radael';
    img.onload = () => { frame.append(img); portrait.classList.add('has-photo'); };
    img.src = CONFIG.foto;
  }
  /* paralaxe em camadas: cada elemento se move numa profundidade diferente */
  if (fine && !reduce) {
    const vis = $('#heroVisual'), layers = $$('[data-depth]', vis);
    vis.addEventListener('pointermove', e => {
      const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      layers.forEach(l => { const d = +l.dataset.depth; l.style.translate = `${x * d}px ${y * d}px`; });
    });
    vis.addEventListener('pointerleave', () => layers.forEach(l => { l.style.translate = ''; }));
  }
  /* cartão de código que se digita sozinho */
  const code = $('#code');
  const LINES = [
    [['const ', 'k'], ['isabella', 'v'], [' = {', 'p']],
    [['  papel', 'a'], [': ', 'p'], ['"Desenvolvedora de Sistemas"', 's'], [',', 'p']],
    [['  foco', 'a'], [': ', 'p'], ['"Inteligência Artificial"', 's'], [',', 'p']],
    [['  stack', 'a'], [': ', 'p'], ['"Python, web e jogos"', 's'], [',', 'p']],
    [['  local', 'a'], [': ', 'p'], ['"Santo André, SP"', 's'], [',', 'p']],
    [['};', 'p']]
  ];
  const cur = document.createElement('span'); cur.className = 'cur';
  if (reduce) {
    code.innerHTML = LINES.map(l => l.map(([t, c]) => `<span class="${c}">${t.replace(/</g, '&lt;')}</span>`).join('')).join('\n');
  } else {
    let li = 0, ti = 0, ci = 0, line = null, span = null;
    code.append(cur);
    (function type() {
      if (li >= LINES.length) return;
      if (ti === 0 && ci === 0) { line = document.createElement('span'); line.className = 'ln-c'; code.insertBefore(line, cur); if (li) code.insertBefore(document.createTextNode('\n'), line); }
      const [txt, cls] = LINES[li][ti];
      if (ci === 0) { span = document.createElement('span'); span.className = cls; line.append(span); }
      span.textContent += txt[ci++];
      let wait = 22 + Math.random() * 30;
      if (ci >= txt.length) { ci = 0; ti++; if (ti >= LINES[li].length) { ti = 0; li++; wait = 260; } }
      setTimeout(type, wait);
    })();
  }
})();

/* ---------- links de contato e redes ---------- */
$$('[data-social]').forEach(a => {
  const url = CONFIG[a.dataset.social];
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  else a.addEventListener('click', e => { e.preventDefault(); toast('Link em breve'); });
});
$$('[data-mail]').forEach(a => { a.href = 'mailto:' + CONFIG.email; });
$$('[data-mail-text]').forEach(s => { s.textContent = CONFIG.email; });

/* ---------- faixa de tecnologias ---------- */
(function marquee() {
  const items = [['IA', 'meu foco'], ['Python', 'base para IA e jogos'], ['Machine Learning', 'próximo passo'], ['HTML', 'Hobbit e VSC'], ['CSS', 'temas e animações'], ['JavaScript', 'interação nos projetos'], ['PHP', 'Lumière Décor'], ['Figma', 'protótipos e identidade'], ['SCRUM', 'TCC em equipe'], ['Git', 'GitHub e Netlify'], ['POO', 'PHP e JavaScript'], ['Acessibilidade', 'desde o começo']];
  const star = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-12Q1.6-1.6 12 0Q1.6 1.6 0 12Q-1.6 1.6-12 0Q-1.6-1.6 0-12Z"/></svg>';
  const set = () => items.map(([t, n]) => `<span class="mq-i"><b>${t}</b><em>${n}</em></span>${star}`).join('');
  $('#mq').innerHTML = set() + set();
})();

/* ---------- luz suave que segue o mouse ---------- */
if (fine && !reduce) {
  const g = $('#glow'); let tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; g.classList.add('on'); }, { passive: true });
  document.addEventListener('mouseleave', () => g.classList.remove('on'));
  (function loop() { x += (tx - x) * .12; y += (ty - y) * .12; g.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })();
}

/* ---------- rede neural viva: as bolinhas reagem ao mouse ---------- */
(function net() {
  const el = $('#nn'); if (!el) return;
  const card = el.closest('.b-focus'), NS = 'http://www.w3.org/2000/svg';
  const L = [3, 4, 4, 2], H = 150, px = [26, 88, 150, 212];
  const nodes = [];
  L.forEach((n, li) => { for (let i = 0; i < n; i++) { const y = H / (n + 1) * (i + 1); nodes.push({ l: li, bx: px[li], by: y, x: px[li], y, vx: 0, vy: 0, ph: Math.random() * 6.28, e: 0 }); } });
  const links = [];
  nodes.forEach(a => nodes.forEach(b => { if (b.l === a.l + 1) links.push({ a, b, e: 0 }); }));
  const gl = document.createElementNS(NS, 'g'), gn = document.createElementNS(NS, 'g');
  links.forEach((k, i) => { k.el = document.createElementNS(NS, 'line'); k.el.style.setProperty('--d', ((i * 7) % 11) * .2 + 's'); gl.append(k.el); });
  nodes.forEach(n => { n.el = document.createElementNS(NS, 'circle'); n.el.setAttribute('r', 5); gn.append(n.el); });
  el.append(gl, gn);
  const m = { x: -999, y: -999, on: false };
  card.addEventListener('pointermove', e => {
    const p = el.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const q = p.matrixTransform(el.getScreenCTM().inverse()); m.x = q.x; m.y = q.y; m.on = true;
  });
  card.addEventListener('pointerleave', () => { m.on = false; });
  let vis = true; const t0 = performance.now();
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(el);
  function frame(now) {
    requestAnimationFrame(frame); if (!vis) return;
    const t = (now - t0) / 1000;
    nodes.forEach(n => {
      let tx = n.bx + (reduce ? 0 : Math.sin(t * .9 + n.ph) * 2.4), ty = n.by + (reduce ? 0 : Math.cos(t * .8 + n.ph * 1.3) * 2.4), tg = 0;
      if (m.on) {
        const dx = m.x - n.x, dy = m.y - n.y, d = Math.hypot(dx, dy), R = 70;
        if (d < R) { const f = 1 - d / R; tx += dx * .5 * f; ty += dy * .5 * f; tg = f; }
      }
      n.vx += (tx - n.x) * .12; n.vy += (ty - n.y) * .12; n.vx *= .76; n.vy *= .76;
      n.x += n.vx; n.y += n.vy; n.e += (tg - n.e) * .16;
      n.el.setAttribute('cx', n.x.toFixed(2)); n.el.setAttribute('cy', n.y.toFixed(2));
      n.el.setAttribute('r', (5 + n.e * 4).toFixed(2));
      n.el.style.filter = n.e > .04 ? `drop-shadow(0 0 ${(n.e * 9).toFixed(1)}px var(--accent))` : '';
    });
    links.forEach(k => {
      k.e += (Math.max(k.a.e, k.b.e) - k.e) * .2;
      k.el.setAttribute('x1', k.a.x.toFixed(2)); k.el.setAttribute('y1', k.a.y.toFixed(2));
      k.el.setAttribute('x2', k.b.x.toFixed(2)); k.el.setAttribute('y2', k.b.y.toFixed(2));
      k.el.style.strokeWidth = (1 + k.e * 1.4).toFixed(2);
      k.el.style.stroke = k.e > .04 ? `color-mix(in srgb, var(--accent2) ${Math.round(k.e * 100)}%, var(--line2))` : '';
    });
  }
  requestAnimationFrame(frame);
})();

/* ---------- letras do rodapé que acendem perto do mouse ---------- */
(function watermark() {
  const wm = $('.watermark'); if (!wm) return;
  const txt = wm.textContent;
  wm.innerHTML = [...txt].map(ch => `<span class="wl">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
  const ls = $$('.wl', wm), foot = $('.foot');
  foot.addEventListener('pointermove', e => {
    ls.forEach(l => {
      const r = l.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = (e.clientY - (r.top + r.height / 2)) * .55;
      const k = Math.max(0, 1 - Math.hypot(dx, dy) / 170);
      l.style.setProperty('--k', (k * k).toFixed(3));
    });
  });
  foot.addEventListener('pointerleave', () => ls.forEach(l => l.style.setProperty('--k', 0)));
})();

/* ---------- botões com leve atração ---------- */
if (fine && !reduce) {
  $$('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .14}px,${(e.clientY - r.top - r.height / 2) * .22}px)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* ---------- títulos que sobem palavra por palavra ---------- */
$$('[data-split]').forEach(el => {
  const words = el.textContent.trim().split(/\s+/), grad = el.dataset.split === 'grad';
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map((w, i) => `<span class="sw" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
});

/* ==========================================================
   PROJETOS
   ========================================================== */
const flower = (x, i) => `<g transform="translate(${x} 86) scale(5)"><g class="g-sway" style="--i:${i}">
  <rect x="5" y="8" width="1" height="8" fill="#2f7d32"/><rect x="2" y="12" width="3" height="1" fill="#3fa34d"/><rect x="6" y="10" width="3" height="1" fill="#3fa34d"/>
  <rect x="3" y="1" width="5" height="7" fill="#ffd23f"/><rect x="2" y="2" width="7" height="5" fill="#ffd23f"/><rect x="4" y="3" width="3" height="3" fill="#6b3a1e"/><rect x="5" y="4" width="1" height="1" fill="#8a5028"/></g></g>`;
const SC = {
  lumiere: u => {
    const y = t => 78 - 96 * t * (1 - t);
    const strands = Array.from({ length: 7 }, (_, i) => { const t = i / 6, x = 96 + 128 * t, y0 = y(t), len = 22 + (i % 3) * 12 + (i === 3 ? 14 : 0), ye = y0 + len;
      return `<line x1="${x}" y1="${y0}" x2="${x}" y2="${ye}" stroke="#e8c85a" stroke-width="1.3" opacity=".8"/><polygon class="gem" style="--i:${i}" points="${x},${ye - 6} ${x + 5},${ye + 3} ${x},${ye + 12} ${x - 5},${ye + 3}" fill="${i % 2 ? '#fff6d6' : '#9ff5d1'}"/>`; }).join('');
    return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="chand"><line x1="160" y1="-4" x2="160" y2="38" stroke="#d4af37" stroke-width="2.5"/><circle cx="160" cy="42" r="5" fill="#d4af37"/>
        <path d="M96 78Q160 30 224 78" fill="none" stroke="#d4af37" stroke-width="4" stroke-linecap="round"/><path d="M122 96Q160 70 198 96" fill="none" stroke="#e8c85a" stroke-width="2.5" stroke-linecap="round"/>${strands}</g>
      <g fill="#fff6d6"><use class="tw" style="--i:0" href="#i-spark" x="40" y="50" width="16" height="16"/><use class="tw" style="--i:1" href="#i-spark" x="262" y="34" width="20" height="20"/><use class="tw" style="--i:2" href="#i-spark" x="238" y="116" width="12" height="12"/><use class="tw" style="--i:3" href="#i-spark" x="64" y="118" width="12" height="12"/></g>
      <rect y="170" width="320" height="30" fill="#ece8de"/><path d="M0 178q60-8 110 0t120-2 90 4" fill="none" stroke="#b9b2a3" stroke-width="1.2"/><path d="M40 170q-10-26 8-36h14q18 10 8 36z" fill="#0f6b4c"/><path d="M52 134q0-10 6-14M58 134q4-12 14-14" stroke="#3fa34d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  },
  prada: u => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><path id="pc${u}" d="M268 50m-24 0a24 24 0 1 1 48 0a24 24 0 1 1-48 0"/></defs>
      <rect x="14" y="14" width="292" height="172" fill="none" stroke="#f2ede4" stroke-opacity=".45"/><rect x="22" y="22" width="276" height="156" fill="none" stroke="#f2ede4" stroke-opacity=".18"/>
      <text class="p-word" x="160" y="112" text-anchor="middle" font-family="'Times New Roman',Georgia,serif" font-size="56" fill="#f2ede4">Prada</text>
      <rect class="p-red" x="96" y="126" width="128" height="3" fill="#d4202c"/>
      <text x="160" y="152" text-anchor="middle" font-family="Poppins,sans-serif" font-size="8" letter-spacing="4" fill="#f2ede4" opacity=".6">REPRODUÇÃO DA HOME</text>
      <g class="p-ring"><text font-family="Poppins,sans-serif" font-size="7.2" letter-spacing="2.2" fill="#f2ede4" opacity=".75"><textPath href="#pc${u}">HTML ✦ CSS ✦ FIGMA ✦ HTML ✦ CSS ✦ FIGMA ✦</textPath></text></g>
      <line x1="22" y1="60" x2="64" y2="22" stroke="#f2ede4" stroke-opacity=".3"/><line x1="256" y1="178" x2="298" y2="140" stroke="#f2ede4" stroke-opacity=".3"/></svg>`,
  hobbit: u => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="#ffe9a8" font-family="serif" font-size="13" opacity=".55"><text class="h-rune" x="40" y="34">ᚠᚢᚦ</text><text class="h-rune" x="236" y="26" style="animation-delay:-2s">ᚨᚱᚲ</text><text class="h-rune" x="150" y="18" style="animation-delay:-3.5s">ᛟᛞᛗ</text></g>
      <rect x="226" y="72" width="14" height="50" fill="#6b5a4a"/><rect x="223" y="68" width="20" height="6" fill="#80705e"/>
      <ellipse cx="160" cy="226" rx="250" ry="122" fill="#3f8a4a"/><ellipse cx="160" cy="236" rx="250" ry="118" fill="#47994f" opacity=".6"/>
      <circle class="h-smoke" style="--i:0" cx="233" cy="62" r="6" fill="#e9e4f7"/><circle class="h-smoke" style="--i:1" cx="233" cy="62" r="6" fill="#e9e4f7"/><circle class="h-smoke" style="--i:2" cx="233" cy="62" r="6" fill="#e9e4f7"/>
      <circle cx="160" cy="134" r="52" fill="#6b4a2b"/><circle cx="160" cy="134" r="52" fill="none" stroke="#8d6a43" stroke-width="3"/>
      <circle class="h-glow" cx="160" cy="134" r="45" fill="#ffcf6a"/><circle cx="160" cy="134" r="25" fill="#ffe9a8" opacity=".7"/>
      <g class="h-door"><circle cx="160" cy="134" r="45" fill="#2f8f46"/><g stroke="#1f6a33" stroke-width="2"><path d="M160 89v90M138 98v72M182 98v72"/></g><circle cx="160" cy="134" r="45" fill="none" stroke="#d4a843" stroke-width="3"/><circle cx="160" cy="134" r="6" fill="#e6bd57"/><circle cx="158" cy="132" r="2" fill="#fff6d6"/></g>
      <g fill="#fff3a6"><circle class="h-fly" style="--i:0" cx="60" cy="130" r="2.4"/><circle class="h-fly" style="--i:1" cx="270" cy="150" r="2.4"/><circle class="h-fly" style="--i:2" cx="95" cy="168" r="2"/><circle class="h-fly" style="--i:3" cx="224" cy="124" r="2"/></g></svg>`,
  vsc: u => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g stroke="#44c8f5" stroke-width="2" stroke-linecap="round" opacity=".7"><line class="v-speed" style="--i:0" x1="260" y1="60" x2="300" y2="60"/><line class="v-speed" style="--i:1" x1="240" y1="92" x2="290" y2="92"/><line class="v-speed" style="--i:2" x1="270" y1="120" x2="310" y2="120"/></g>
      <polygon class="v-beam" points="288,120 330,96 330,160" fill="#44c8f5" opacity=".38"/>
      <g class="v-car"><path d="M30 142V122q2-14 22-18l46-6q20-28 52-32h46q30 4 44 30l34 8q16 4 16 20v18z" fill="#f3f6ff"/><path d="M110 96q14-20 40-22h18v22z" fill="#2c388a" opacity=".9"/><path d="M176 74h20q18 4 28 22h-48z" fill="#2c388a" opacity=".9"/><rect x="284" y="116" width="10" height="8" rx="3" fill="#44c8f5"/><rect x="28" y="120" width="8" height="8" rx="3" fill="#ff5d6c"/></g>
      <g><circle cx="92" cy="144" r="25" fill="#0b0f33"/><g class="v-wheel"><circle cx="92" cy="144" r="14" fill="#c9d1ff"/><path d="M92 130v28M78 144h28M82 134l20 20M102 134 82 154" stroke="#2c388a" stroke-width="2.5"/></g><circle cx="234" cy="144" r="25" fill="#0b0f33"/><g class="v-wheel"><circle cx="234" cy="144" r="14" fill="#c9d1ff"/><path d="M234 130v28M220 144h28M224 134l20 20M244 134 224 154" stroke="#2c388a" stroke-width="2.5"/></g></g>
      <line class="v-road" x1="0" y1="176" x2="320" y2="176" stroke="#44c8f5" stroke-width="3" stroke-dasharray="16 12"/><rect y="182" width="320" height="18" fill="#0a0e30"/></svg>`,
  girassol: u => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
      <g class="g-sun"><rect x="236" y="22" width="40" height="40" fill="#fff3a6"/><rect x="228" y="30" width="56" height="24" fill="#fff3a6"/><rect x="244" y="14" width="24" height="56" fill="#fff3a6"/></g>
      <g class="g-cloud" fill="#fff"><rect x="30" y="34" width="44" height="12"/><rect x="40" y="26" width="24" height="10"/></g>
      <g class="g-cloud" fill="#fff" style="animation-delay:-7s;animation-duration:19s"><rect x="30" y="70" width="34" height="10"/><rect x="38" y="63" width="16" height="9"/></g>
      <rect y="150" width="320" height="50" fill="#5aa84a"/><rect y="150" width="320" height="6" fill="#7bc95f"/><rect y="176" width="320" height="24" fill="#8a5a33"/>
      ${flower(40, 0)}${flower(130, 1)}${flower(220, 2)}</svg>`
};

/*
  Campos de cada projeto:
  span = largura do card no mosaico (2, 3 ou 4 de 6)
  gh   = link do repositório no GitHub (vazio = não mostra botão)
  priv = true mostra o aviso "Repositório privado" no lugar do botão
*/
const PROJETOS = [
  { id: 'vsc', img: 'assets/projetos/vsc.jpg', bg: 'assets/projetos/bg_vsc.jpg', url: 'vscauto.com.br', scene: 'vsc', cls: 'sc-vsc', wide: true, title: 'VSC Serviços Automotivos', cats: ['web'], kind: 'Site institucional · cliente real',
    short: 'Site de uma oficina real de Santo André, com tema claro e escuro e Google Ads.',
    long: 'Reconstrução completa do site de uma oficina, em HTML, CSS e JavaScript puros, publicado no Netlify.',
    points: ['Paleta com contraste medido: azul a 10,3:1 sobre branco.', 'Animação letra a letra: quadros travados no celular caíram de 29 para 5.', 'Tema claro e escuro sem piscar, respeitando o sistema.', 'Google Ads e Analytics: cada clique no WhatsApp vira conversão.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify', 'Google Analytics', 'Acessibilidade'],
    stats: [{ n: '10,3:1', l: 'contraste do azul' }, { n: '29→5', l: 'quadros travados' }, { n: '2004', l: 'oficina desde' }],
    priv: true, site: 'https://vscauto.com.br' },
  { id: 'lumiere', img: 'assets/projetos/lumiere.jpg', bg: 'assets/projetos/bg_lumiere.jpg', url: 'lumiere-decor', scene: 'lumiere', cls: 'sc-lumiere', span: 4, title: 'Lumière Décor', cats: ['sistema', 'web'], kind: 'TCC SENAI · equipe de seis pessoas',
    short: 'Locadora de decorações de luxo: login, carrinho e pacotes temáticos.',
    long: 'TCC do curso técnico, feito em equipe com SCRUM, para uma locadora fictícia de decorações de luxo.',
    points: ['Login com dois níveis: administrador e usuário.', 'Cadastro, aluguel, devolução e exclusão de itens.', 'Previsão de aluguel por categoria e número de dias.', 'Três sprints: Figma e identidade, front-end, back-end em PHP e relatório ABNT.'],
    stack: ['Figma', 'HTML', 'CSS', 'JavaScript', 'PHP', 'SCRUM'],
    stats: [{ n: '6', l: 'pessoas na equipe' }, { n: '3', l: 'sprints de SCRUM' }, { n: '2', l: 'níveis de acesso' }],
    gh: 'https://github.com/isabellaR-a6/Lumiere_Decor' },
  { id: 'prada', img: 'assets/projetos/prada2.jpg', bg: 'assets/projetos/bg_prada2.jpg', url: 'atividade-prada.netlify.app', scene: 'prada', cls: 'sc-prada', span: 2, title: 'Prada', cats: ['web'], kind: 'Reprodução de layout · meu primeiro site',
    short: 'Reprodução da home da Prada, planejada no Figma.',
    long: 'Meu primeiro site: a home da Prada reproduzida para praticar HTML e CSS.',
    points: ['Planejada no Figma: header, menu, seção principal e footer.', 'Menu funcional e footer completo.', 'Só HTML e CSS, sem JavaScript.'],
    stack: ['HTML', 'CSS', 'Figma'],
    stats: [{ n: '1º', l: 'site que fiz' }, { n: 'Figma', l: 'antes do código' }, { n: '0', l: 'linhas de JS' }],
    gh: 'https://github.com/isabellaR-a6/Atividade_Prada' },
  { id: 'hobbit', img: 'assets/projetos/hobbit.jpg', bg: 'assets/projetos/bg_hobbit.jpg', url: 'toca-hobbit.netlify.app', scene: 'hobbit', cls: 'sc-hobbit', span: 2, title: 'A Toca do Hobbit', cats: ['web'], kind: 'Experiência temática · Programação Web',
    short: 'Uma toca em 3D com runas de Tolkien e um visitante especial.',
    long: 'Atividade de Programação Web transformada em uma pequena experiência narrativa em 3D.',
    points: ['Modelo 3D da toca via Sketchfab, com zoom e flash ao entrar.', 'Título que se decifra caractere a caractere.', 'Página dedicada ao Gandalf, também em 3D.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Sketchfab'],
    stats: [{ n: '3D', l: 'toca via Sketchfab' }, { n: '2', l: 'páginas' }],
    gh: 'https://github.com/isabellaR-a6/Atividade_Hobbit' },
  { id: 'girassol', img: 'assets/projetos/girassol.jpg', bg: 'assets/projetos/bg_girassol.jpg', url: 'vale-do-girassol', scene: 'girassol', cls: 'sc-girassol', span: 4, title: 'Vale do Girassol', cats: ['jogo'], kind: 'Jogo · Python e pygame',
    short: 'RPG numa fazenda, 100% em Python, com pixel art e trilhas em código.',
    long: 'RPG de escolhas numa fazenda. Sprites, fonte e sons são gerados pelo próprio jogo.',
    points: ['Quatro trilhas chiptune compostas em código.', 'Versão web com pygbag (Python em WebAssembly).', 'APK Android gerado pelo GitHub Actions.', 'Controles por mouse, toque ou teclado.'],
    stack: ['Python', 'pygame', 'pygbag', 'GitHub Actions'],
    stats: [{ n: '4', l: 'trilhas em código' }, { n: '0', l: 'arquivos externos' }, { n: '3', l: 'plataformas' }],
    gh: '' }
];

const sceneHTML = (p, uid, extra = '') => `<div class="scene ${p.cls}">${SC[p.scene](uid)}${extra}</div>`;
const LABEL = { web: 'Web', sistema: 'Sistema', jogo: 'Jogo' };
const ico = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const statsInner = p => (p.stats || []).map(x => `<div class="pstat"><b>${x.n}</b><span>${x.l}</span></div>`).join('');
const repoCard = p => p.priv
  ? `<span class="repo priv" title="O código deste projeto é privado">${ico('lock')}<span>Privado</span></span>`
  : p.gh ? `<a class="repo" href="${p.gh}" target="_blank" rel="noopener noreferrer" aria-label="Código de ${p.title} no GitHub">${ico('github')}<span>GitHub</span></a>` : '';

/* modal */
const modal = $('#modal');
let cur = 0;
function visibleList() { return PROJETOS; }
function openProject(id) {
  const list = visibleList(); const p = list.find(x => x.id === id) || PROJETOS.find(x => x.id === id);
  cur = Math.max(0, list.indexOf(p));
  $('#mScene').innerHTML = p.img ? `<img src="${p.img}" alt="Captura de tela de ${p.title}">` : sceneHTML(p, 'm');
  $('#mKind').textContent = p.kind;
  $('#mTitle').textContent = p.title;
  $('#mLong').textContent = p.long;
  $('#mStats').innerHTML = statsInner(p);
  $('#mList').innerHTML = p.points.map(t => `<li>${t}</li>`).join('');
  $('#mStack').innerHTML = p.stack.map(t => `<span class="tag">${t}</span>`).join('');
  $('#mLinks').innerHTML = (p.site ? `<a class="btn primary small" href="${p.site}" target="_blank" rel="noopener noreferrer"><span>Ver site real</span>${ico('arrow')}</a>` : '')
    + (p.priv ? `<p class="m-note">${ico('lock')}<span>O repositório deste projeto é privado.</span></p>`
      : p.gh ? `<a class="btn primary small" href="${p.gh}" target="_blank" rel="noopener noreferrer">${ico('github')}<span>Ver código no GitHub</span>${ico('arrow')}</a>` : '');
  $('#mCount').textContent = `${cur + 1} de ${list.length}`;
  $('#mPrev').disabled = $('#mNext').disabled = list.length < 2;
  modal.dataset.list = list.map(x => x.id).join(',');
  $('#modalCard').scrollTop = 0;
  if (!modal.open) { modal.showModal(); root.classList.add('lock'); }
}
$('#mPrev').addEventListener('click', () => { const ids = modal.dataset.list.split(','); openProject(ids[(cur - 1 + ids.length) % ids.length]); });
$('#mNext').addEventListener('click', () => { const ids = modal.dataset.list.split(','); openProject(ids[(cur + 1) % ids.length]); });
$('#mClose').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => root.classList.remove('lock'));
modal.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') $('#mNext').click();
  if (e.key === 'ArrowLeft') $('#mPrev').click();
});

/* ==========================================================
   VITRINE 3D: os projetos passam sozinhos, o fundo muda com eles
   ========================================================== */
(function showcase() {
  const deck = $('#deck'), stage = $('#stage'), N = PROJETOS.length, half = Math.floor(N / 2);
  const bgs = [$('#bgA'), $('#bgB')]; let front = 1;
  let ci = -1, timer = null, userPaused = false, inView = false;
  const DUR = 4000, prog = $('#scProg');
  prog.style.setProperty('--dur', DUR + 'ms');

  PROJETOS.forEach((p, i) => {
    const s = document.createElement('figure');
    s.className = 'slide'; s.dataset.i = i; s.dataset.o = 99;
    s.innerHTML = `<div class="win"><div class="win-bar"><i></i><i></i><i></i><span>${p.url}</span></div><div class="win-body"><img src="${p.img}" alt="Captura de tela do projeto ${p.title}" decoding="async" draggable="false"></div></div>`;
    deck.append(s);
  });
  const slides = $$('.slide', deck);
  const el = id => document.getElementById(id);
  const swaps = $$('.swap', stage);

  function setBg(src) {
    const nxt = bgs[front ^ 1], prv = bgs[front];
    nxt.style.backgroundImage = `url("${src}")`;
    nxt.classList.add('on'); prv.classList.remove('on'); front ^= 1;
  }
  function fill(p) {
    el('scKicker').textContent = `${String(ci + 1).padStart(2, '0')} · ${p.cats.map(c => LABEL[c]).join(' · ')}`;
    el('scLine').textContent = p.short;
    el('scTitle').textContent = p.title;
    el('scKind').textContent = p.kind;
    el('scStats').innerHTML = (p.stats || []).slice(0, 3).map(x => `<div class="sc-stat"><b>${x.n}</b><span>${x.l}</span></div>`).join('');
    el('scStack').innerHTML = p.stack.slice(0, 5).map(x => `<li>${x}</li>`).join('');
    el('scBtns').innerHTML = `<button class="btn primary small" type="button" id="scMore"><span>Ver detalhes</span>${ico('arrow')}</button>`
      + (p.site ? `<a class="btn ghost small" href="${p.site}" target="_blank" rel="noopener noreferrer"><span>Ver site real</span>${ico('arrow')}</a>` : '') + repoCard(p);
    const real = el('scReal'); real.hidden = !p.site;
    if (p.site) { real.href = p.site; $('span', real).textContent = p.url; }
    el('scMore').addEventListener('click', () => openProject(p.id));
    el('scCount').innerHTML = `<b>${ci + 1}</b> / ${N}`;
    swaps.forEach(e => { e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); });
  }
  let swapT = null, wrapT = [];
  function swapContent(p, first) {
    clearTimeout(swapT);
    if (first) { fill(p); return; }
    swaps.forEach(e => { e.classList.remove('go'); e.classList.add('leave'); });
    swapT = setTimeout(() => { fill(p); swaps.forEach(e => e.classList.remove('leave')); }, 160);
  }
  function go(i, restart = true) {
    const nu = ((i % N) + N) % N;
    if (nu === ci) return;
    const first = ci < 0; ci = nu;
    wrapT.forEach(clearTimeout); wrapT = [];
    slides.forEach((s, k) => {
      const o = ((k - ci + N + half) % N) - half, old = +s.dataset.o;
      const apply = () => { s.style.setProperty('--so', o); s.style.setProperty('--sa', Math.abs(o)); };
      s.style.zIndex = 10 - Math.abs(o);
      s.dataset.o = o; s.classList.toggle('on', o === 0); s.setAttribute('aria-hidden', o !== 0);
      if (!first && Math.abs(o - old) > 2) {
        /* quem volta de um lado ao outro some suave, troca de lugar escondido e reaparece */
        s.classList.add('out');
        wrapT.push(setTimeout(() => { s.classList.add('jump'); apply(); void s.offsetWidth; s.classList.remove('jump', 'out'); }, 260));
      } else { s.classList.remove('out'); apply(); }
    });
    setBg(PROJETOS[ci].bg); swapContent(PROJETOS[ci], first);
    if (restart) start();
  }
  function stop() { clearTimeout(timer); prog.classList.remove('run'); }
  function start() {
    stop();
    if (userPaused || !inView || document.hidden || modal.open) return;
    void prog.offsetWidth; prog.classList.add('run');
    timer = setTimeout(() => go(ci + 1), DUR);
  }
  $('#scPrev').addEventListener('click', () => go(ci - 1));
  $('#scNext').addEventListener('click', () => go(ci + 1));
  const pauseBtn = $('#scPause');
  pauseBtn.addEventListener('click', () => {
    userPaused = !userPaused;
    pauseBtn.setAttribute('aria-pressed', userPaused);
    pauseBtn.setAttribute('aria-label', userPaused ? 'Continuar a passagem automática' : 'Pausar a passagem automática');
    pauseBtn.title = userPaused ? 'Continuar' : 'Pausar';
    $('#scPauseIc').setAttribute('href', userPaused ? '#i-play' : '#i-pause');
    start();
  });
  stage.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(ci - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(ci + 1); }
    if (e.key === 'Enter' && e.target === stage) openProject(PROJETOS[ci].id);
  });
  /* arrastar / deslizar e clicar */
  let sx = null, moved = false;
  deck.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; deck.classList.add('drag'); });
  addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null; deck.classList.remove('drag');
    if (Math.abs(dx) > 50) { moved = true; go(ci + (dx < 0 ? 1 : -1)); }
  });
  deck.addEventListener('click', e => {
    if (moved) { moved = false; return; }
    const s = e.target.closest('.slide'); if (!s) return;
    const i = +s.dataset.i;
    if (i === ci) openProject(PROJETOS[i].id); else go(i);
  });
  document.addEventListener('visibilitychange', start);
  modal.addEventListener('close', start);
  new IntersectionObserver(es => { inView = es[0].isIntersecting; start(); }, { threshold: .25 }).observe(stage);
  go(0, false);
  window.showcaseGo = id => { const i = PROJETOS.findIndex(p => p.id === id); if (i >= 0) go(i); };
})();

/* ==========================================================
   SOBRE: tecnologias
   ========================================================== */
const SKILLS = [
  { n: 'HTML', g: 'front', r: 0, d: 'Páginas semânticas e acessíveis, do Hobbit à VSC.' },
  { n: 'CSS', g: 'front', r: 0, d: 'Animações, temas claro e escuro e grid.' },
  { n: 'JavaScript', g: 'front', r: 0, d: 'Interação e lógica no navegador.' },
  { n: 'IA', g: 'back', r: 0, d: 'Meu foco: Python, dados e machine learning.' },
  { n: 'PHP', g: 'back', r: 1, d: 'Back-end do Lumière Décor: login e aluguéis.' },
  { n: 'Python', g: 'back', r: 1, d: 'Jogos com pygame e a base para IA.' },
  { n: 'Figma', g: 'front', r: 1, d: 'Protótipos e identidade visual.' },
  { n: 'SCRUM', g: 'metodo', r: 2, d: 'Sprints e entrega em equipe de seis pessoas.' },
  { n: 'Git e GitHub', g: 'metodo', r: 2, d: 'Versionamento, branches e deploy no Netlify.' },
  { n: 'POO', g: 'metodo', r: 2, d: 'Classes, herança e encapsulamento.' }
];
const GROUPS = [{ k: 'front', t: 'Front-end e design' }, { k: 'back', t: 'Back-end, jogos e IA' }, { k: 'metodo', t: 'Método e boas práticas' }];
(function orbit() {
  const RF = [.27, .38, .49], DUR = [21000, 28500, 39000];
  const box = $('#orbit'), info = $('#skillInfo'), groupsEl = $('#techGroups');
  const anims = [];
  /* cada anel gira inteiro e cada chip gira ao contrário no mesmo ritmo: fica de pé e tudo roda na placa de vídeo */
  [0, 1, 2].forEach(r => {
    const arr = SKILLS.filter(s => s.r === r);
    const spin = document.createElement('div'); spin.className = 'spin'; box.append(spin);
    const opt = { duration: DUR[r], iterations: Infinity, direction: r === 1 ? 'reverse' : 'normal' };
    arr.forEach((s, i) => {
      const slot = document.createElement('div'); slot.className = 'slot';
      slot.style.setProperty('--a0', (i / arr.length * 360 + r * 40).toFixed(1) + 'deg'); slot.style.setProperty('--rf', RF[r]);
      const b = document.createElement('button'); b.className = 'sk'; b.textContent = s.n; b.type = 'button';
      slot.append(b); spin.append(slot); s.el = b;
      anims.push(b.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-360deg)' }], opt));
    });
    anims.push(spin.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], opt));
  });
  groupsEl.innerHTML = GROUPS.map(g => `<div class="tg"><h4>${g.t}</h4><div>${SKILLS.filter(s => s.g === g.k).map(s => `<button type="button" data-n="${s.n}">${s.n}</button>`).join('')}</div></div>`).join('');
  const tgBtn = n => $(`.tg button[data-n="${n}"]`, groupsEl);
  let sel = null, overChip = null, overOrbit = false, visible = true, rate = 1, shown = '', pt = null;
  const target = () => sel ? .18 : overChip ? .5 : overOrbit ? .75 : 1;   /* só desacelera de leve: nunca para de vez */
  const setR = () => box.style.setProperty('--R', box.clientWidth + 'px');
  const show = s => { if (shown === s.n) return; shown = s.n; info.innerHTML = `<b>${s.n}</b><span>${s.d}</span>`; };
  const mark = s => { $$('.sk.sel, .tg button.sel').forEach(e => e.classList.remove('sel')); if (s) { s.el.classList.add('sel'); tgBtn(s.n).classList.add('sel'); } };
  function select(s) {
    if (sel === s) { sel = null; mark(null); return; }
    sel = s; mark(s); show(s);
  }
  box.addEventListener('pointerenter', () => { overOrbit = true; });
  box.addEventListener('pointermove', e => { pt = [e.clientX, e.clientY]; });
  box.addEventListener('pointerleave', () => { overOrbit = false; overChip = null; if (sel) show(sel); });
  SKILLS.forEach(s => {
    s.el.addEventListener('pointerenter', () => { overChip = s; show(s); });
    s.el.addEventListener('pointerleave', () => { if (overChip === s) overChip = null; if (sel) show(sel); });
    s.el.addEventListener('focus', () => show(s));
    s.el.addEventListener('click', () => select(s));
    const g = tgBtn(s.n);
    g.addEventListener('click', () => select(s));
    g.addEventListener('pointerenter', () => { if (!sel) show(s); });
  });
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    if (overChip && pt) { const r = overChip.el.getBoundingClientRect(); if (pt[0] < r.left || pt[0] > r.right || pt[1] < r.top || pt[1] > r.bottom) { overChip = null; if (sel) show(sel); } }
    const tg = target();
    if (Math.abs(tg - rate) > .003) { rate += (tg - rate) * .12; anims.forEach(a => { a.playbackRate = rate; }); }
  })();
  new IntersectionObserver(es => { visible = es[0].isIntersecting; anims.forEach(a => (visible ? a.play() : a.pause())); }).observe(box);
  addEventListener('resize', setR);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setR);
  setR();
})();

/* ==========================================================
   CONTATO
   ========================================================== */
$('#copyMail').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(CONFIG.email); toast('E-mail copiado'); }
  catch (err) {
    const ta = document.createElement('textarea'); ta.value = CONFIG.email; document.body.append(ta); ta.select();
    try { document.execCommand('copy'); toast('E-mail copiado'); } catch (e2) { toast(CONFIG.email); } ta.remove();
  }
});
const form = $('#form'), err = $('#formErr');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form), nome = (d.get('nome') || '').trim(), mail = (d.get('email') || '').trim(), msg = (d.get('msg') || '').trim();
  $$('input,textarea', form).forEach(f => f.classList.remove('invalid'));
  let bad = null;
  if (!nome) bad = 'nome'; else if (!/^\S+@\S+\.\S+$/.test(mail)) bad = 'email'; else if (!msg) bad = 'msg';
  if (bad) {
    $(`[name="${bad}"]`, form).classList.add('invalid'); $(`[name="${bad}"]`, form).focus();
    err.textContent = bad === 'email' ? 'Confira o e-mail: ele parece incompleto.' : 'Preencha este campo para continuar.';
    return;
  }
  err.textContent = '';
  const body = `${msg}\n\n— ${nome} (${mail})`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Contato pelo portfólio — ' + nome)}&body=${encodeURIComponent(body)}`;
  toast('Abrindo o seu e-mail');
});

/* ==========================================================
   TERMINAL: o visitante conversa com o portfólio
   ========================================================== */
(function terminal() {
  const body = $('#termBody'), tform = $('#termForm'), input = $('#termInput'), chipsEl = $('#termChips');
  const hist = []; let hi = 0, busy = false, touched = false;
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  function print(html, cls = '') {
    const p = document.createElement('p'); p.className = 'ln ' + cls; p.innerHTML = html;
    body.append(p); body.scrollTop = body.scrollHeight;
  }
  const row = (k, v) => print(`<span class="t-k">${esc(k.padEnd(13))}</span><span class="t-m">${esc(v)}</span>`);
  const go = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  const SECOES = { inicio: 'inicio', home: 'inicio', projetos: 'projetos', sobre: 'sobre', codigo: 'codigo', terminal: 'codigo', contato: 'contato' };

  const CMDS = {
    help: { u: 'help', d: 'mostra esta lista de comandos', fn() {
      print('Comandos disponíveis:', 'dim');
      Object.values(CMDS).forEach(c => row(c.u, c.d));
    } },
    whoami: { u: 'whoami', d: 'quem é a Isabella?', fn() {
      print('<span class="t-p">Isabella Radael</span> — Desenvolvedora de Sistemas');
      print('Técnico em Desenvolvimento de Sistemas no SENAI A. Jacob Lafer, em Santo André (SP).', 'dim');
      print('Foco: Inteligência Artificial.', 'dim');
    } },
    foco: { u: 'foco', d: 'para onde estou indo', fn() {
      print('<span class="t-p">Inteligência Artificial</span>');
      print('Python como base, com dados e machine learning no caminho.', 'dim');
    } },
    skills: { u: 'skills', d: 'tecnologias que eu uso', fn() { SKILLS.forEach(s => row(s.n, s.d)); } },
    projetos: { u: 'projetos', d: 'lista os projetos', fn() {
      PROJETOS.forEach(p => row(p.id, `${p.title} — ${p.kind}`));
      print('Dica: <span class="t-s">abrir hobbit</span>', 'dim');
    } },
    abrir: { u: 'abrir <projeto>', d: 'abre um projeto (ex.: abrir vsc)', fn(arg) {
      const q = norm(arg);
      if (!q) return print('Qual projeto? Tente <span class="t-s">abrir vsc</span>. Veja a lista com <span class="t-s">projetos</span>.', 'err');
      const p = PROJETOS.find(x => norm(x.id).includes(q) || norm(x.title).includes(q));
      if (!p) return print(`projeto não encontrado: ${esc(arg)}`, 'err');
      print(`abrindo <span class="t-p">${esc(p.title)}</span>…`, 'dim');
      if (window.showcaseGo) showcaseGo(p.id); setTimeout(() => openProject(p.id), 350);
    } },
    ir: { u: 'ir <seção>', d: 'rola até uma seção (inicio, projetos, sobre, contato)', fn(arg) {
      const id = SECOES[norm(arg)];
      if (!id) return print('Seções: inicio, projetos, sobre, codigo, contato', 'err');
      print(`indo para ${id}…`, 'dim'); go(id);
    } },
    tema: { u: 'tema [claro|escuro]', d: 'troca o tema do site', fn(arg) {
      const a = norm(arg), t = a.startsWith('clar') ? 'light' : a.startsWith('escur') ? 'dark' : (root.dataset.theme === 'dark' ? 'light' : 'dark');
      applyTheme(t, true); print(`tema ${t === 'dark' ? 'escuro' : 'claro'} ativado`, 'dim');
    } },
    contato: { u: 'contato', d: 'como falar comigo', fn() {
      row('e-mail', CONFIG.email); row('linkedin', CONFIG.linkedin.replace('https://www.', '')); row('github', CONFIG.github.replace('https://', ''));
      print('Levando você ao formulário…', 'dim'); setTimeout(() => go('contato'), 500);
    } },
    github: { u: 'github', d: 'abre meu GitHub', fn() { print('abrindo github…', 'dim'); window.open(CONFIG.github, '_blank', 'noopener'); } },
    cafe: { u: 'cafe', d: 'preparar um café', fn() {
      print('<pre>   ) )\n  ( (\n ........\n |      |]\n \\      /\n  `----\'</pre>');
      print('produtividade +10', 'dim');
    } },
    date: { u: 'date', d: 'data e hora de agora', fn() { print(new Date().toLocaleString('pt-BR', { dateStyle: 'full', timeStyle: 'short' })); } },
    echo: { u: 'echo <texto>', d: 'repete o que você digitar', fn(arg) { print(esc(arg)); } },
    clear: { u: 'clear', d: 'limpa a tela', fn() { body.innerHTML = ''; } }
  };

  function run(raw) {
    const line = raw.trim(); if (!line) return;
    print(esc(line), 'cmd');
    hist.push(line); hi = hist.length;
    const [name, ...rest] = line.split(/\s+/), arg = rest.join(' '), n = norm(name);
    if (n === 'sudo') return print('isabella não está no arquivo sudoers. Este incidente não será reportado.', 'err');
    if (n === 'rm') return print('ei! o meu portfólio não 😱', 'err');
    const c = CMDS[n];
    if (!c) return print(`comando não encontrado: <span class="t-k">${esc(name)}</span>. Digite <span class="t-s">help</span>`, 'err');
    c.fn(arg);
  }
  function typeCmd(text) {
    if (busy) return; busy = true;
    if (reduce) { run(text); busy = false; return; }
    let i = 0; input.value = '';
    (function k() {
      input.value = text.slice(0, ++i);
      if (i < text.length) setTimeout(k, 45);
      else setTimeout(() => { input.value = ''; run(text); busy = false; }, 260);
    })();
  }

  tform.addEventListener('submit', e => { e.preventDefault(); touched = true; if (busy) return; const v = input.value; input.value = ''; run(v); });
  input.addEventListener('keydown', e => {
    touched = true;
    if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) input.value = hist[--hi]; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); input.value = hi < hist.length - 1 ? hist[++hi] : ''; hi = Math.min(hi, hist.length); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const v = norm(input.value); if (!v || v.includes(' ')) return;
      const m = Object.keys(CMDS).filter(k => k.startsWith(v));
      if (m.length === 1) input.value = m[0] + (CMDS[m[0]].u.includes('<') ? ' ' : '');
      else if (m.length > 1) print(m.join('   '), 'dim');
    }
  });
  ['help', 'whoami', 'foco', 'skills', 'projetos', 'abrir hobbit', 'tema'].forEach(t => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t;
    b.addEventListener('click', () => { touched = true; typeCmd(t); });
    chipsEl.append(b);
  });
  $('.term').addEventListener('click', e => { if (!e.target.closest('button') && !getSelection().toString()) input.focus({ preventScroll: true }); });

  print('<span class="t-p">Olá, visitante.</span> Este terminal conversa com o portfólio.');
  print('Digite <span class="t-s">help</span> para ver os comandos.', 'dim');
  new IntersectionObserver((es, ob) => {
    if (!es[0].isIntersecting) return; ob.disconnect();
    setTimeout(() => { if (!touched) typeCmd('whoami'); }, 700);
  }, { threshold: .6 }).observe($('.term'));
})();
