const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const el = (n, at = {}, p) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); p?.append(e); return e; };

/*
 * Five threads, one per service, leave the hub and run the whole page.
 * Lane order, left to right: 0 workflow, 1 custom apps, 2 dashboards, 3 CRM, 4 AI agents.
 * A path is a list of points [x, y, key, element]. "key" is the page height at which the thread should
 * have reached that point; it defaults to y, and is set by hand where a drawing runs sideways or upwards.
 */
const COL = ['#10b26c', '#2a6bff', '#7c4dff', '#ff5f45', '#ffb000'], order = { ai: 4, flow: 0, crm: 3, app: 1, dash: 2 };
/* Percent of the panel, measured from the side the threads arrive on: [across, down, key]. n = which drawn thing it switches on. */
const ART = {
  ai: { main: [[13, 46, 38, 1], [50, 46, 52, 3], [50, 96, 88]], out: 96, more: [[[13, 16, 26, 0], [27, 16, 32], [27, 46, 44], [50, 46, 52]], [[13, 76, 32, 2], [27, 76, 38], [27, 46, 46], [50, 46, 52]], [[50, 46, 54], [87, 46, 68, 5]], [[50, 46, 54], [73, 46, 60], [73, 16, 66], [87, 16, 72, 4]], [[50, 46, 54], [73, 46, 60], [73, 76, 70], [87, 76, 76, 6]]] },
  flow: { main: [[13, 26, 22, 0], [50, 26, 34, 1], [87, 26, 46, 2], [87, 74, 62, 3], [50, 74, 74, 4], [13, 74, 86, 5]], out: 74 },
  crm: { main: [[18, 74, 60, 6], [50, 74, 68, 7], [82, 74, 76, 8], [82, 95, 86]], out: 95, more: [[[18, 14, 18, 0], [18, 36, 34, 3], [18, 74, 58]], [[50, 14, 22, 1], [50, 36, 38, 4], [50, 74, 62]], [[82, 14, 26, 2], [82, 36, 42, 5], [82, 74, 66]]] },
  app: { main: [[25, 22, 24, 1], [50, 22, 32], [50, 50, 44, 3], [50, 78, 58], [25, 78, 68, 6]], out: 78, more: [[[50, 22, 32], [75, 22, 38, 0]], [[50, 50, 46], [13, 50, 54, 4]], [[50, 50, 46], [87, 50, 54, 2]], [[50, 78, 58], [75, 78, 66, 5]]] },
  dash: { main: [[4, 64, 20], [18, 51, 30, 0], [34, 39, 42, 1], [50, 44, 52, 2], [66, 25, 64, 3], [82, 9, 76, 4], [95, 9, 82], [95, 100, 92]], out: 100 },
};

/** Draw the threads over the home page and keep them moving. Returns the way to take them off again. */
export function startThreads(main) {
  const $ = (q, r = main) => r.querySelector(q), $$ = (q, r = main) => [...r.querySelectorAll(q)];
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dead = false, frame = 0;
  main.classList.toggle('js', !still);
  const svg = el('svg', { class: 'threads', 'aria-hidden': 'true' }), gBase = el('g', {}, svg), gLit = el('g', {}, svg), gTip = el('g', {}, svg); main.prepend(svg);

  const things = {}; for (const k in ART) things[k] = $$('.tile,.chip,.bar,.mos>span', $('#' + k));

  let T = [], H = [], small, W, G;
  const at = (e) => { const r = e.getBoundingClientRect(), m = main.getBoundingClientRect(); return { l: r.left - m.left, t: r.top - m.top, w: r.width, h: r.height, r: r.right - m.left, b: r.bottom - m.top, cx: r.left - m.left + r.width / 2, cy: r.top - m.top + r.height / 2 }; };

  /* Round the corners and return a plain run of points with running length and key */
  function round(p, rad) {
    const o = []; let len = 0;
    const add = (x, y, k, n) => { const q = o.at(-1); if (q) len += Math.hypot(x - q.x, y - q.y); o.push({ x, y, k: Math.max(k, q ? q.k : -1e9), len, n }); };
    p.forEach((c, i) => {
      const k = c[2] ?? c[1], a = p[i - 1], b = p[i + 1];
      if (!a || !b) return add(c[0], c[1], k, c[3]);
      const l1 = Math.hypot(c[0] - a[0], c[1] - a[1]), l2 = Math.hypot(b[0] - c[0], b[1] - c[1]), r = Math.min(rad(i), l1 / 2, l2 / 2);
      if (r < 1 || !l1 || !l2) return add(c[0], c[1], k, c[3]);
      const s = [c[0] + (a[0] - c[0]) * r / l1, c[1] + (a[1] - c[1]) * r / l1], e = [c[0] + (b[0] - c[0]) * r / l2, c[1] + (b[1] - c[1]) * r / l2], ka = a[2] ?? a[1], kb = b[2] ?? b[1], ks = k - (k - ka) * r / l1, ke = k + (kb - k) * r / l2;
      for (let j = 0; j <= 12; j++) { const t = j / 12, u = 1 - t; add(u * u * s[0] + 2 * u * t * c[0] + t * t * e[0], u * u * s[1] + 2 * u * t * c[1] + t * t * e[1], mix(ks, ke, t), j === 6 ? c[3] : null); }
    });
    return o;
  }
  /* The leading end of a line: a round bead with a light in it, the shape the logo's own strokes end in */
  const bead = (c) => { const g = el('g', {}, gTip); el('circle', { r: small ? 0.95 : 1.12, fill: c }, g); el('circle', { r: small ? 0.42 : 0.46, fill: '#fff' }, g); return g; };
  /* Draw a run in short pieces, so only the piece being drawn has to repaint */
  function make(pts, colour, w, tip) {
    const parts = []; let a = 0;
    const d = (q) => 'M' + q.map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('L');
    el('path', { class: 'base', d: d(pts), 'stroke-width': w }, gBase);
    for (let i = 1; i < pts.length; i++) if (pts[i].len - pts[a].len > 420 || i === pts.length - 1) { const q = pts.slice(a, i + 1), l = q.at(-1).len - q[0].len; parts.push({ from: q[0].len, l, e: el('path', { d: d(q), stroke: colour, 'stroke-width': w, 'stroke-dasharray': `${l + 1} ${l + 40}`, visibility: 'hidden' }, gLit), s: -1 }); a = i; }
    return { pts, parts, len: pts.at(-1).len, cur: 0, keep: tip === 'keep', tip: tip && bead(colour), w, marks: pts.filter((p) => p.n) };
  }
  const find = (pts, f, v) => { let a = 0, b = pts.length - 1; while (b - a > 1) { const m = (a + b) >> 1; pts[m][f] <= v ? (a = m) : (b = m); } return [pts[a], pts[b], clamp((v - pts[a][f]) / (pts[b][f] - pts[a][f] || 1))]; };
  const reach = (t, key) => { if (key <= t.pts[0].k) return 0; const [a, b, u] = find(t.pts, 'k', key); return mix(a.len, b.len, u); };
  function show(t, len) {
    t.cur = len;
    for (const q of t.parts) { const s = clamp(len - q.from, 0, q.l); if (s === q.s) continue; q.s = s; q.e.setAttribute('visibility', s > 0.5 ? 'visible' : 'hidden'); q.e.setAttribute('stroke-dashoffset', q.l - s); }
    if (t.tip) { const [a, b, u] = find(t.pts, 'len', len); t.tip.setAttribute('transform', `translate(${mix(a.x, b.x, u)} ${mix(a.y, b.y, u)}) scale(${t.w})`); t.tip.setAttribute('opacity', len > 1 && (t.keep || len < t.len - 1) ? 1 : 0); }
    for (const m of t.marks) { const on = len >= m.len - 14; if (m.on !== on) { m.on = on; m.n.classList.toggle('on', on); if (on) count(m.n); } }
  }

  function lay() {
    const old = T.map((t) => t.cur / t.len); [gBase, gLit, gTip].forEach((g) => g.replaceChildren());
    small = innerWidth < 900; W = main.clientWidth; const Hh = main.offsetHeight; svg.setAttribute('width', W); svg.setAttribute('height', Hh); svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
    G = small ? 7.5 : 17; const w = small ? 4 : 7, inset = Math.max(0, (W - 1440) / 2), LL = small ? 11 : inset + 44, RR = small ? 11 : W - inset - 44 - 4 * G, R = small ? 17 : 36;
    const hub = at($('#hub')), turns = $$('[data-turn]').map((e) => ({ ...at(e), to: e.dataset.turn })), rail = at($('#rail')), inn = at($('#in')), card = at($('#card')), ends = $$('#ends a').map(at), fan = at($('#fan')), outs = $$('.pill.out').map(at);
    T = [];
    for (const i of [2, 1, 3, 0, 4]) {
      const L = LL + i * G, Rr = RR + i * G, HR = small ? W - 8 - (4 - i) * G : Rr, rs = {}, p = [], row = 4 - i, by = hub.cy + (row - 2) * G, py = outs[row].cy, rx = hub.r + (small ? 11 : 74 * clamp(W / 1440, 0.5, 1)) + (2 - Math.abs(row - 2)) * G, k0 = hub.t;
      /* Out of the logo, through the service it belongs to, and away down the page */
      p.push([hub.r - 1, by, k0]); if (row !== 2) { rs[1] = rs[2] = small ? 10 : 30; p.push([rx, by, k0 + 4], [rx, py, k0 + 8]); } p.push([HR, py, Math.max(py, k0 + 20)]);
      const turn = (x, y) => { const c = p.at(-1), right = x > c[0]; const yy = y + (right ? 2 - i : i - 2) * G; rs[p.length] = R + (right ? 4 - i : i) * G * 0.9; p.push([c[0], yy, y - 60]); rs[p.length] = R + (right ? i : 4 - i) * G * 0.9; p.push([x, yy, y + 40]); };
      const arts = Object.keys(ART).map((k) => ({ k, b: at($('#' + k)), s: ART[k] }));
      const stops = [...turns.map((t) => ({ y: t.cy, t })), ...arts.map((a) => ({ y: a.b.t, a }))].sort((a, b) => a.y - b.y);
      for (const s of stops) {
        if (s.t) { if (!small || s.t === turns[0]) if (!(small && s.t !== turns[0])) turn(s.t.to === 'L' ? L : Rr, s.t.cy); continue; }
        const { k, b, s: a } = s.a; if (order[k] !== i) continue;
        const right = !small && $('#' + k).parentElement.classList.contains('laneR'), X = (v) => right ? b.r - b.w * v / 100 : b.l + b.w * v / 100, Y = (v) => b.t + b.h * v / 100, lane = p.at(-1)[0], pt = ([x, y, key, n]) => [X(x), Y(y), Y(key), n != null ? things[k][n] : null];
        p.push([lane, Y(a.main[0][1]), Y(a.main[0][2] - 14)]); a.main.forEach((q) => p.push(pt(q))); p.push([lane, Y(a.out), Y(Math.max(96, a.main.at(-1)[2] + 4))]);
        (a.more || []).forEach((m) => T.push(make(round(m.map(pt), () => R * 0.8), COL[i], w)));
      }
      if (!small) { const y = rail.cy + (2 - i) * G; rs[p.length] = R + (4 - i) * G * 0.9; p.push([p.at(-1)[0], y, rail.t - 40]); rs[p.length] = R + i * G * 0.9; p.push([Rr, y, rail.b + 260]); }
      const cx = card.cx + (i - 2) * G * 1.5; turn(cx, inn.t + inn.h * 0.46); p.push([cx, card.t + 30]);
      T.push(make(round(p, (j) => rs[j] ?? R), COL[i], w, true));
      const e = ends[i], q = [];
      if (small) { const x = card.l + 26 + i * G; q.push([x, card.b - 20], [x, e.cy], [e.l - 4, e.cy]); }
      else { const y = fan.t + 50 + [0, 1, 2, 1, 0][i] * 34; q.push([cx, card.b - 20]); if (i !== 2) q.push([cx, y, y], [e.cx, y, y + 50]); q.push([e.cx, e.t - 7]); }
      T.push(make(round(q, () => R), COL[i], w, 'keep'));
    }
    /* Clients: a thread leaves the bundle, runs through the client's logo and into what they got */
    $$('.cl').forEach((c) => {
      const i = +c.dataset.lane, x = LL + i * G, who = $('.who', c), got = $('.got', c), a = at(who), b = at(got);
      const go = (q, tip) => T.push(make(round(q, () => (small ? 14 : 30)), COL[i], w, tip));
      if (small) { go([[x, a.cy - 40], [x, a.cy], [a.l + 14, a.cy, a.cy + 40, who]]); go([[x, b.t], [x, b.t + 60], [b.l + 14, b.t + 60, b.t + 120, got]]); }
      else go([[x, a.cy - 60], [x, a.cy, a.cy - 10], [a.cx, a.cy, a.cy + 60, who], [b.l + 24, a.cy, a.cy + 130, got]]);
    });
    T.forEach((t, i) => show(t, still ? t.len : (old[i] || 0) * t.len));
    hero(hub, outs, w);
  }

  /* Hero. Five tools go in on the left, turn into the Wrkmatic line, and come out of its arrow as five services.
     Inside the glass the lines are drawn with the logo, on the same level, so they join it instead of passing behind it. */
  function hero(hub, outs, w) {
    const core = $('#core'), g = $('#strands'), S = hub.w, mw = S * 0.7, k = mw / 564, mx = (S - mw) / 2, my = (S - 275 * k) / 2; g.replaceChildren(); H = [];
    core.setAttribute('viewBox', `0 0 ${S} ${S}`); $('#w').setAttribute('transform', `translate(${mx} ${my}) scale(${k})`);
    const line = (q) => 'M' + q.map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('L');
    /* one strand between the glass's edge and the logo, slimming so that five of them fit its stroke */
    const strand = (x0, y0, x1, y1, colour) => {
      const q = [], a = [], b = [], n = 18; for (let j = 0; j <= n; j++) { const t = j / n, u = 1 - t, m = (x0 + x1) / 2; q.push({ x: u * u * u * x0 + 3 * u * u * t * m + 3 * u * t * t * m + t * t * t * x1, y: u * u * u * y0 + 3 * u * u * t * y0 + 3 * u * t * t * y1 + t * t * t * y1 }); }
      q.forEach((p, j) => { const c = q[Math.max(0, j - 1)], d = q[Math.min(n, j + 1)], l = Math.hypot(d.x - c.x, d.y - c.y), h = mix(w, w * 0.8, j / n) / 2, nx = -(d.y - c.y) / l * h, ny = (d.x - c.x) / l * h; a.push([p.x + nx, p.y + ny]); b.unshift([p.x - nx, p.y - ny]); });
      el('path', { d: 'M' + [...a, ...b].map((p) => p.map((v) => v.toFixed(2)).join(' ')).join('L') + 'Z', fill: colour }, g);
      let len = 0; q.forEach((p, j) => { if (j) len += Math.hypot(p.x - q[j - 1].x, p.y - q[j - 1].y); }); return { q, len };
    };
    const light = (d, len, par) => el('path', { class: 'glow', d, 'stroke-width': w * 0.42, 'stroke-dasharray': `0 ${len * 3}` }, par);
    $$('.pill.in').forEach((e, r) => {
      const b = at(e), o = outs[r], c = e.dataset.c, off = r - 2, by = hub.cy + off * G, rise = (small ? 11 : 74 * clamp(W / 1440, 0.5, 1)) + (2 - Math.abs(off)) * G, rad = () => (small ? 10 : 30);
      const pin = round([[b.cx, b.cy], ...(off ? [[hub.l - rise, b.cy], [hub.l - rise, by]] : []), [hub.l + 1, by]], rad), pout = round([[hub.r - 1, by], ...(off ? [[hub.r + rise, by], [hub.r + rise, o.cy]] : []), [o.cx, o.cy]], rad);
      el('path', { d: line(pin), stroke: c, 'stroke-width': w }, gLit);
      const ty = (y) => my + (y + off * 23) * k, sin = strand(0, S / 2 + off * G, mx + 40 * k, ty(186), c), yo = 82 + off * 23, sout = strand(S, S / 2 + off * G, mx + (540 - (yo - 15) * 0.295) * k, ty(82), COL[4 - r]);
      if (still) return;
      H.push({ r, a: light(line(pin), pin.at(-1).len, gTip), al: pin.at(-1).len, b: light(line(sin.q), sin.len, g), bl: sin.len, c: light(line(sout.q.toReversed()), sout.len, g), cl: sout.len, d: light(line(pout), pout.at(-1).len, gTip), dl: pout.at(-1).len });
    });
  }
  /* Show the part of a path between two distances */
  const cut = (e, len, from, to) => { const a = clamp(from, 0, len), b = clamp(to, 0, len); e.setAttribute('visibility', b - a > 0.5 ? 'visible' : 'hidden'); e.setAttribute('stroke-dasharray', `${Math.max(0, b - a)} ${len * 4}`); e.setAttribute('stroke-dashoffset', -a); };
  const wl = $('#light'), WL = wl.getTotalLength(), LOOP = 3.6; let clock = 0;
  function beat(dt) {
    clock = (clock + dt) % LOOP; const run = small ? 26 : 84;
    for (const h of H) {
      const t = clock - Math.abs(h.r - 2) * 0.05, i = clamp(t / 1.15) * (h.al + h.bl + run), o = clamp((t - 2.15) / 1.15) * (h.cl + h.dl + run);
      cut(h.a, h.al, i - run, i); cut(h.b, h.bl, i - run - h.al, i - h.al); cut(h.c, h.cl, o - run, o); cut(h.d, h.dl, o - run - h.cl, o - h.cl);
    }
    const u = clamp((clock - 0.95) / 1.4), tail = WL * 0.42, p = u * (WL + tail); cut(wl, WL, p - tail, p);
  }
  /* A client's number runs up (or down) the first time its line gets there */
  function count(e) {
    const n = $('[data-count]', e); if (!n || n.done || still) return; n.done = 1; const o = { v: 0 }, money = n.dataset.count === 'money';
    const began = performance.now(), took = money ? 1500 : 1100;
    const step = (now) => { if (dead) return; const u = clamp((now - began) / took); o.v = 1 - (1 - u) ** 3; const v = Math.round(o.v * (money ? 1000 : 20)); n.textContent = money ? (v > 999 ? '$1M' : `$${v}K`) : `${v} hours`; if (u < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  const goal = () => { const s = scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh, top = main.getBoundingClientRect().top + s; return s - top + vh * (s < 0.5 * vh ? mix(1, 0.64, s / (0.5 * vh)) : mix(0.64, 1.1, clamp((s - (max - vh * 0.8)) / (vh * 0.8)))); };
  let born = 0;
  function tick(_, ms) {
    const dt = Math.min(ms, 60) / 1000, key = goal(); born += dt;
    if (born > 0.9) for (const t of T) { const to = reach(t, key), d = to - t.cur; if (Math.abs(d) > 0.3) show(t, Math.abs(d) < 1 ? to : t.cur + d * (1 - Math.exp(-dt * 7))); }
    if (scrollY < innerHeight * 1.2) beat(dt);
  }

  /* Glass bends what is behind it, evenly from every side. Chrome can do this for real: work out how far each pixel near
     the rim should bend, one map per size. Other browsers keep the plain clear glass from the stylesheet. */
  function lens() {
    if (!/Chrome\//.test(navigator.userAgent)) return;
    document.getElementById('lensbox')?.remove(); const box = el('svg', { id: 'lensbox', width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' }, document.body), done = {};
    for (const h of $$('.hub,.tile,.stop')) {
      const w = h.offsetWidth, t = h.offsetHeight; if (!w) continue; const r = parseFloat(getComputedStyle(h).borderTopLeftRadius), id = `g${w}x${t}`;
      if (!done[id]) {
        done[id] = 1; const S = 2, cw = w * S, ch = t * S, rim = Math.min(w, t) * 0.27, c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d'), im = g.createImageData(cw, ch);
        for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
          const px = (x + 0.5) / S - w / 2, py = (y + 0.5) / S - t / 2, qx = Math.abs(px) - w / 2 + r, qy = Math.abs(py) - t / 2 + r, ox = Math.max(qx, 0), oy = Math.max(qy, 0), out = Math.hypot(ox, oy), d = r - out - Math.min(Math.max(qx, qy), 0);
          const nx = out ? (ox / out) * Math.sign(px) : 0, ny = out ? (oy / out) * Math.sign(py) : 0, u = clamp(1 - d / rim), m = 1 - Math.sqrt(1 - u * u), k = (y * cw + x) * 4;
          im.data[k] = 127.5 - nx * m * 127; im.data[k + 1] = 127.5 - ny * m * 127; im.data[k + 2] = 128; im.data[k + 3] = 255;
        }
        g.putImageData(im, 0, 0);
        const f = el('filter', { id, x: 0, y: 0, width: w, height: t, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' }, box);
        el('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: w > 200 || h.id === 'hub' ? 0.6 : h.classList.contains('stop') ? 0.8 : 5, result: 'soft' }, f); el('feImage', { href: c.toDataURL(), x: 0, y: 0, width: w, height: t, result: 'map', preserveAspectRatio: 'none' }, f); el('feDisplacementMap', { in: 'soft', in2: 'map', scale: rim * 1.4, xChannelSelector: 'R', yChannelSelector: 'G' }, f);
      }
      h.style.backdropFilter = `url(#${id}) saturate(1.35)`;
    }
  }

  lens(); lay();
  document.fonts?.ready.then(() => { if (!dead) lay(); });
  window.addEventListener('load', lay);
  let wait, last = main.offsetHeight + innerWidth;
  const watch = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { const n = main.offsetHeight + innerWidth; if (n !== last) { last = n; lens(); lay(); } }, 60); });
  watch.observe(main);
  if (!still) {
    let before = performance.now();
    frame = requestAnimationFrame(function loop(now) { tick(now, now - before); before = now; frame = requestAnimationFrame(loop); });
  }

  return () => {
    dead = true;
    cancelAnimationFrame(frame);
    clearTimeout(wait);
    watch.disconnect();
    window.removeEventListener('load', lay);
    svg.remove();
    document.getElementById('lensbox')?.remove();
    $('#strands').replaceChildren();
  };
}
